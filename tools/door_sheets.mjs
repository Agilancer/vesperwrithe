// Every door of a room, as it stands in the game:  node tools/door_sheets.mjs <out dir> <room id> [<room id> ...]
// (serve first: python tools/serve.py 8410). One picture a room, a row a doorway: the door shut with Straker beside it
// for scale, part open (the 3D slab), open, and Straker in the doorway itself. The game draws every cell, so what is
// seen is what is played. SWING=1 films the swing instead: six angles of it, three times as big, nobody in the way. `all` takes every room that has a door; `theme:<name>` every room of that theme.
import { createRequire } from 'node:module';
import { existsSync, writeFileSync, mkdirSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const [out = '/tmp/doors', ...want] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }), page = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = [];
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e)));
const base = `http://127.0.0.1:${process.env.PORT || 8410}/index.html?play=new&abil=all`;
let ids = want;
if (want.some((w) => w === 'all' || w.startsWith('theme:'))) {
  await page.goto(base); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 });
  ids = await page.evaluate(async (want) => { const { ROOMS } = await import('/src/rooms.js'); const o = [];
    for (const r of Object.values(ROOMS)) { if (!r.doors.length) continue; if (want.includes('all') || want.includes('theme:' + r.theme) || want.includes(r.id)) o.push(r.id); } return o; }, want);
}
for (const id of ids) {
  await page.goto(`${base}&room=${id}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 });
  await page.evaluate(() => window.__game.stop());
  for (let i = 0; i < 40; i++) { await page.evaluate(() => window.__game.step(2)); await page.waitForTimeout(60); if (await page.evaluate(() => !window.__game.G.art.kitWait)) break; }
  await page.waitForTimeout(250); await page.evaluate(() => window.__game.step(2));
  const url = await page.evaluate(async (swing) => {
    const { G } = window.__game, r = G.room, W = document.getElementById('world'), CW = swing ? 84 : 176, CH = 136, S = swing ? 3 : 2, N = swing ? 6 : 4, L = G.leaves || [];
    const rows = r.doors.map((d) => ({ d, l: L.find((k) => k.d === d) || null }));
    const c = document.createElement('canvas'); c.width = CW * N * S; c.height = Math.max(1, rows.length) * (CH + 10) * S; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.fillStyle = '#202028'; x.fillRect(0, 0, c.width, c.height);
    G.ents = G.ents.filter((e) => e.type !== 'foe'); G.slots = []; G.enemies = []; G.fade = 0; G.banner = null; G.get = null; G.gets = []; G.msg = null; G.note = null;
    rows.forEach(({ d, l }, n) => {
      const side = d.x + d.w / 2 > G.rw / 2 ? 1 : -1, bot = d.y + d.h, hx = l ? l.hinge : (side > 0 ? d.x : d.x + d.w), p = G.player;
      for (let k = 0; k < N; k++) {
        if (l) { l.a = (swing ? [0, 14, 30, 48, 68, 90] : [0, 48, 90, 90])[k]; l.v = 0; }
        const was = [p.x, p.y]; p.x = swing ? hx - side * 200 : k === 3 ? hx - side * 2 : hx - side * (k === 2 ? 52 : 46); p.y = bot; p.vx = p.vy = 0; p.face = side; p.state = 'idle'; p.anim = 'idle'; p.onGround = true; p.dead = false; for (const n of [...p.scarf, ...p.scarf2]) { n.x += p.x - was[0]; n.px += p.x - was[0]; n.y += p.y - was[1]; n.py += p.y - was[1]; }   // (his scarf comes with him)
        G.cam.x = Math.max(0, Math.min(G.rw - G.ww, Math.round(hx - side * 40 - G.ww / 2))); G.cam.y = Math.max(0, Math.min(G.rh - G.wh, Math.round(bot - 60 - G.wh / 2)));
        window.__game.render ? window.__game.render() : window.__game.step(0);
        const sx = Math.round(hx - side * (swing ? 12 : 40) - CW / 2 - G.cam.x), sy = Math.round(bot - CH + 22 - G.cam.y);
        x.drawImage(W, sx, sy, CW, CH, k * CW * S, n * (CH + 10) * S + 10 * S, CW * S, CH * S);
      }
      x.fillStyle = '#fff'; x.font = '14px monospace';
      x.fillText(`${r.id} (${r.theme}) -> ${d.to}  ${l ? `${l.key}${l.frame ? ' frame:' + l.frame : ''} hinge ${l.hinge} top ${l.top} side ${l.side}` : d.bare ? 'bare' : 'no leaf'}`, 4, n * (CH + 10) * S + 14);
    });
    return c.toDataURL('image/png');
  }, !!process.env.SWING);
  writeFileSync(`${out}/${id}.png`, Buffer.from(url.split(',')[1], 'base64')); console.log('wrote', `${out}/${id}.png`);
}
if (errs.length) console.log('ERRORS:\n' + [...new Set(errs)].join('\n')); else console.log('no console errors');
await b.close();
