// A film looked at whole: plays it and lays out a picture for every line as it has been said, and one for every long silence.
//   node tools/film_sheets.mjs <out.png> "<query>" [w] [h] [cols]     (serve first: python tools/serve.py 8410; PORT=<n> for another)
//   e.g.  node tools/film_sheets.mjs /tmp/p.png "prologue" ;  ... "prologue&touch=1" 844 390 ;  ... "scene=r_met" (&from=-1: he comes from the east)
// DPR=3 a phone's own pixels (its view is wider for them); GAP=<ticks> how long a silence before it is pictured (70); MAX=<n> pictures at most (90); SKIP=1 presses MENU all the way instead
// (every ['do'] of the film still runs) and says how the world was left. It prints each line with its tick, how long the film ran, and any error.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const [out = '/tmp/film.png', query = 'prologue', w = '960', h = '540', cols = '3'] = process.argv.slice(2), GAP = +process.env.GAP || 70, MAX = +process.env.MAX || 90;
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] }), errs = [];
const page = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +process.env.DPR || 1, hasTouch: /touch=1/.test(query) });
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e.stack || e)));
await page.goto(`http://127.0.0.1:${process.env.PORT || 8410}/index.html?play=new&${query}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 }); await page.evaluate(() => window.__game.stop());
const shots = [], log = []; let last = '', quiet = 0, n = 0, began = false, idle = 0, late = 0;
const walk = /scene=/.test(query) ? await page.evaluate(() => (window.__game.G.player.face < 0 ? 'ArrowLeft' : 'ArrowRight')) : null; if (walk) await page.keyboard.down(walk);   // (one of the castle's scenes: he walks up to it)
for (let i = 0; i < 6000 && shots.length < MAX; i++) {
  if (process.env.SKIP && began) { await page.keyboard.down('Enter'); await page.evaluate(() => window.__game.step(2)); await page.keyboard.up('Enter'); await page.evaluate(() => window.__game.step(2)); n += 4; }
  // on to the next thing worth a picture: a line said to its end, or a silence GAP long
  const s = await page.evaluate(([q, gap, skip]) => { const { G } = window.__game; let k = 0; const say = () => (G.cine && G.cine.say) || null, key = () => { const S = say(); return S && S.n >= S.full.length ? S.who + '|' + S.full + '|' + G.cine.i : ''; }; while (k < (skip ? 1 : 40)) { window.__game.step(1); k++; if (!G.cine) break; const c = key(); if (c && c !== q) break; } const S = say(); return { k, on: !!G.cine, key: key(), typing: !!S, name: S ? (G.cine.cast[S.who] || {}).name : '', text: S ? S.full : '', ready: true }; }, [last, GAP, !!process.env.SKIP]);
  n += s.k; if (s.on) { if (!began && walk) await page.keyboard.up(walk); began = true; } else { if (began || (await page.evaluate(() => !(window.__game.G.fade > 0.1))  && ++idle > (walk ? 160 : 40)) || ++late > 900) break; if (await page.evaluate(() => window.__game.G.got && window.__game.G.got.t > 30)) { await page.keyboard.down('Space'); await page.evaluate(() => window.__game.step(2)); await page.keyboard.up('Space'); await page.evaluate(() => window.__game.step(20)); }   // (a relic taken on the way: its panel is put by)
    await page.waitForTimeout(60); continue; }
  if (s.key && s.key !== last) { last = s.key; quiet = 0; log.push(`${String(n).padStart(6)}  ${s.name}: ${s.text}`); shots.push(await page.screenshot({ type: 'png' })); }
  else if (!s.typing) { quiet += s.k; if (quiet >= GAP) { quiet = 0; shots.push(await page.screenshot({ type: 'png' })); } if (s.k >= 40 && i % 6 === 0) await page.waitForTimeout(15); }
  else quiet = 0;
}
for (let i = 0; i < 3; i++) await page.evaluate(() => window.__game.step(20)); shots.push(await page.screenshot({ type: 'png' }));
const left = await page.evaluate(() => { const { G } = window.__game, p = G.player; return `room ${G.roomId || G.room.id}, him at ${Math.round(p.x)},${Math.round(p.y)} hp ${G.save.hp ?? p.hp}, foes ${G.enemies.length}, film ${G.cine ? 'STILL ON' : 'over'}`; });
// the sheet, laid out by the browser
const sheet = await b.newPage({ viewport: { width: 100, height: 100 } }), C = +cols, k = Math.min(1, 1920 / (C * +w)), W = Math.round(+w * k), H = Math.round(+h * k), PER = Math.max(1, Math.floor(1900 / (H + 6))) * C;
for (let p = 0; p * PER < shots.length; p++) { const some = shots.slice(p * PER, (p + 1) * PER); await sheet.setViewportSize({ width: C * (W + 6), height: Math.ceil(some.length / C) * (H + 6) }); await sheet.setContent(`<body style="margin:0;background:#3a3a4c;display:grid;grid-template-columns:repeat(${C},${W}px);gap:6px">${some.map((q) => `<img width=${W} height=${H} src="data:image/png;base64,${q.toString('base64')}">`).join('')}</body>`); await sheet.waitForTimeout(80); const f = shots.length > PER ? out.replace(/\.png$/, `_${p}.png`) : out; await sheet.screenshot({ path: f }); console.log(f); }
console.log(log.join('\n')); console.log(`${n} ticks (${(n / 60).toFixed(1)} s), ${log.length} lines; ${left}`); console.log(errs.length ? 'ERRORS\n' + [...new Set(errs)].slice(0, 8).join('\n') : 'no console errors'); await b.close();
