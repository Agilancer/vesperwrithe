// Plays a room's gins with him on them and films it: node tools/gin_room.mjs <room id> <out.png> "<route>" [w=640 h=360]   (serve first)
// route: steps with spaces: at:<col>,<row> (set down there) wait:<ticks> left:<ticks> right:<ticks> jump:<ticks held> jl:<ticks> jr:<ticks> (a jump held that way)
// on:<gin>[,<deck>] (set down on its deck) until:<col>,<row> (wait till he is within 3 tiles, 600 ticks at most) shot. Every shot is a picture in the strip; it prints where he is at each,
// his life lost, and any console error.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync), [room, out, route = 'wait:60 shot', w = '960', h = '540'] = process.argv.slice(2);
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox'] }), page = await b.newPage({ viewport: { width: +w, height: +h } }), errs = [];
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e.stack || e)));
await page.goto(`http://127.0.0.1:${process.env.PORT || 8410}/index.html?play=new&${process.env.QUERY || 'abil=none'}&room=${room}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 }); await page.evaluate(() => window.__game.stop());
for (let i = 0; i < 40; i++) { await page.evaluate(() => window.__game.step(2)); await page.waitForTimeout(50); if (await page.evaluate(() => !window.__game.G.art.kitWait && window.__game.G.tick > 20)) break; }
const KEY = { left: 'ArrowLeft', right: 'ArrowRight', jump: 'Space' }, step = (n) => page.evaluate((n) => window.__game.step(n), n), pics = [], say = async (t) => console.log(t.padEnd(14), await page.evaluate(() => { const { player: p, save: s, gins } = window.__game.G; return `at ${(p.x / 16).toFixed(1)},${(p.y / 16).toFixed(1)} ${p.onGround ? 'on his feet' : 'in the air'}${p.gin ? ' on gin ' + p.gin.g.i : ''}  life ${s.hp}/${s.hpMax}`; }));
for (const st of route.split(/\s+/)) {
  const [c, a = ''] = st.split(':'), n = +a || 0;
  if (c === 'at') await page.evaluate(([x, y]) => { const p = window.__game.G.player; p.x = x * 16 + 8; p.y = y * 16; p.vx = p.vy = 0; p.onGround = true; p.gin = null; }, a.split(',').map(Number)).then(() => step(1));
  else if (c === 'on') await page.evaluate(([i, k]) => { const G = window.__game.G, p = G.player, d = G.gins[i].decks[k || 0]; p.x = (d.x0 + d.x1) / 2; p.y = d.y - 3; p.vx = 0; p.vy = 1; p.onGround = false; }, a.split(',').map(Number)).then(() => step(3));
  else if (c === 'wait') await step(n);
  else if (c === 'until') { const [x, y] = a.split(',').map(Number); await page.evaluate(([x, y]) => { const g = window.__game; for (let i = 0; i < 600; i++) { const p = g.G.player; if (Math.abs(p.x / 16 - x) < 3 && Math.abs(p.y / 16 - y) < 1) break; g.step(1); } }, [x, y]); }
  else if (c === 'shot') { pics.push((await page.screenshot()).toString('base64')); await say('shot ' + pics.length); }
  else { const ks = c === 'jl' ? ['jump', 'left'] : c === 'jr' ? ['jump', 'right'] : [c]; for (const k of ks) await page.keyboard.down(KEY[k]); await step(n); for (const k of ks) await page.keyboard.up(KEY[k]); await step(1); if (process.env.SAY) await say(st); }
}
const p2 = await b.newPage({ viewport: { width: Math.min(3, pics.length) * 644, height: 400 } }); await p2.setContent(`<body style="margin:0;background:#111">${pics.map((q) => `<img src="data:image/png;base64,${q}" style="width:640px;margin:1px">`).join('')}</body>`); await p2.screenshot({ path: out, fullPage: true });
console.log(errs.length ? 'ERRORS:\n' + [...new Set(errs)].slice(0, 5).join('\n') : 'no console errors'); await b.close();
