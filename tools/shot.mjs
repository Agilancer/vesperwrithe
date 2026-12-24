// Headless playtest: node tools/shot.mjs "<query>" <out-prefix> "<script>" [w] [h]   (PORT=<n> for a server other than 8410)
// DPR=3 in the environment renders at a phone's device-pixel ratio (the game's scales follow it).
// script steps, space separated: wait:N (ticks) down:Action up:Action tap:Action key:Code (KeyE, PageUp) shot eval:<js>   (actions: left right up down jump attack dash menu spell potion)
// real fingers (with touch=1 in the query): tdown:Button tup:Button ttap:Button (jump attack attack2 dash spell potion menu), dpad:way
// (left right up down upleft upright downleft downright) dpad:off, stick:dx,dy (CSS px from the pad's middle) stick:off,
// tapat:x,y (logical pixels, for the pause book), drag:x,y>x,y (a finger carried across, logical pixels: the touch
// controls' editor). Several fingers can be down at once.
// spawn:kind@dx,kind@dx sets foes (any family, or the risen dead) on his floor dx px from him, awake; their art is waited for.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
// Playwright and Chrome are looked for where Claude's cloud workspaces keep them, then wherever `playwright` resolves.
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const [query = '', out = '/tmp/out/shot', script = 'wait:60 shot', w = '960', h = '540'] = process.argv.slice(2);
const KEY = { attack2: 'KeyU', left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', jump: 'Space', attack: 'KeyJ', dash: 'ShiftLeft', menu: 'Enter', spell: 'KeyI', potion: 'KeyQ' };
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--disable-background-networking', '--disable-sync', '--disable-component-update', '--no-first-run'] });
const page = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +process.env.DPR || 1, hasTouch: /touch=1/.test(query) }); const errs = [];
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e))); page.on('response', (r) => { if (r.status() >= 400 && !/favicon/.test(r.url())) errs.push(r.status() + ' ' + r.url()); });
await page.goto(`http://127.0.0.1:${process.env.PORT || 8410}/index.html?play=new&${query}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 60000 }).catch(() => {});
await page.evaluate(() => window.__game.stop()); let n = 0;
// touch: every finger is a CDP touch point; each event carries all the fingers still on the glass
const cdp = await page.context().newCDPSession(page), fingers = new Map(); let stick0 = null;
const touch = async (type) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: [...fingers.entries()].map(([k, p], i) => ({ x: p.x, y: p.y, id: p.id })) });
let fid = 0; const put = async (k, x, y) => { const had = fingers.has(k); fingers.set(k, { x: Math.round(x), y: Math.round(y), id: had ? fingers.get(k).id : ++fid }); await touch(had ? 'touchMove' : 'touchStart'); };
const lift = async (k) => { if (!fingers.delete(k)) return; await touch(fingers.size ? 'touchMove' : 'touchEnd'); };   // lifting one of several: the fingers still down are the whole of the next event
// the middle of a touch control (the pad, or a key by its action), in CSS pixels
const centre = (k) => page.evaluate(async (k) => { const { touchUI } = await import('/src/input.js'), v = window.__game.G.view, c = k === 'dpad' ? touchUI.dpad : touchUI.btn[k]; return [v.left + c.cx * v.css, v.top + c.cy * v.css, c.r * v.css]; }, k);
const WAY = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1], upleft: [-1, -1], upright: [1, -1], downleft: [-1, 1], downright: [1, 1] };
const tick = (k) => page.evaluate((j) => window.__game.step(j), k);
for (const st of script.split(/\s+/).filter(Boolean)) {
  const [cmd, ...rest] = st.split(':'), arg = rest.join(':');
  if (cmd === 'wait') await page.evaluate((k) => window.__game.step(k), +arg);
  else if (cmd === 'down') await page.keyboard.down(KEY[arg]); else if (cmd === 'up') await page.keyboard.up(KEY[arg]);
  else if (cmd === 'key') { await page.keyboard.down(arg); await tick(2); await page.keyboard.up(arg); await tick(1); }   // any key by its code: key:KeyE
  else if (cmd === 'tap') { await page.keyboard.down(KEY[arg]); await page.evaluate(() => window.__game.step(2)); await page.keyboard.up(KEY[arg]); await page.evaluate(() => window.__game.step(1)); }
  else if (cmd === 'tdown') { const [x, y] = await centre(arg); await put(arg, x, y); }
  else if (cmd === 'tup') await lift(arg);
  else if (cmd === 'ttap') { const [x, y] = await centre(arg); await put(arg, x, y); await tick(2); await lift(arg); await tick(1); }
  else if (cmd === 'stick' || cmd === 'dpad') {
    if (arg === 'off') { await lift('dpad'); stick0 = null; }
    else { if (!stick0) stick0 = await centre('dpad'); const [x, y, r] = stick0, [dx, dy] = cmd === 'dpad' ? WAY[arg].map((d) => d * r * 0.7) : arg.split(',').map(Number); await put('dpad', x + dx, y + dy); }
  }
  else if (cmd === 'drag') { const v = await page.evaluate(() => window.__game.G.view), [a, b] = arg.split('>').map((q) => q.split(',').map(Number)), at = (p) => [v.left + p[0] * v.css, v.top + p[1] * v.css];
    await put('drag', ...at(a)); for (let i = 1; i <= 6; i++) await put('drag', ...at([a[0] + ((b[0] - a[0]) * i) / 6, a[1] + ((b[1] - a[1]) * i) / 6])); await lift('drag'); await tick(1); }
  else if (cmd === 'tapat') { const [lx, ly] = arg.split(',').map(Number), v = await page.evaluate(() => window.__game.G.view); await page.touchscreen.tap(v.left + lx * v.css, v.top + ly * v.css); }
  else if (cmd === 'eval') await page.evaluate(arg);
  else if (cmd === 'spawn') await page.evaluate(async (list) => {
    const { spawnAt } = await import('/src/enemies.js'), { floorAt } = await import('/src/world.js'), { need } = await import('/src/assets.js'), { KINDS } = await import('/src/foes.js'), G = window.__game.G, p = G.player;
    for (const it of list.split(',')) { const [k, d] = it.split('@'), x = p.x + +(d || 100), y = floorAt(x, p.y - 40, p.y + 40, false) ?? p.y, K = KINDS[k]; if (K) need('foe_' + K.family); spawnAt(k, x, K && K.fly ? y - 60 : y, 1, { awake: true }); }
    await new Promise((r) => setTimeout(r, 1200));
  }, arg);
  else if (cmd === 'pause') await page.waitForTimeout(+arg);   // real time, for art that loads as the room wants it (the game is stopped: no tick runs and nothing is drawn, so a shot taken before any wait: is the room's opening fade, its dither veil)
  else if (cmd === 'shot') await page.screenshot({ path: `${out}${n++}.png` });
}
if (process.env.DUMP) console.log(await page.evaluate(process.env.DUMP));
if (errs.length) console.log('ERRORS:\n' + errs.join('\n')); else console.log('no console errors');
await b.close();
