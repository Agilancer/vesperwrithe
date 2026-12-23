// A whole designed room in one picture, with its foes' places marked:  node tools/overview.mjs <room id> <out.png> [scale=1] [marks=1]
// (serve first: python tools/serve.py 8410). The parallax layers are shown where they rest with the camera at the room's foot.
import { createRequire } from 'node:module';
import { existsSync, writeFileSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const [room, out = '/tmp/room.png', scale = '1', marks = '1'] = process.argv.slice(2);
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox'] }), page = await b.newPage({ viewport: { width: 960, height: 540 } }); const errs = [];
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e)));
await page.goto(`http://127.0.0.1:${process.env.PORT || 8410}/index.html?play=new&abil=all&room=${room}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 15000 });
await page.evaluate(() => window.__game.stop());
for (let i = 0; i < 40; i++) { await page.evaluate(() => window.__game.step(3)); await page.waitForTimeout(60); if (await page.evaluate(() => !window.__game.G.art.kitWait)) break; }
await page.evaluate(() => window.__game.step(3));
const url = await page.evaluate(async ([S, marks]) => {
  const { kitPic } = await import('/src/areakit.js'), { paintFlags } = await import('/src/flags.js');
  const { G, ART } = window.__game, r = G.room, a = G.art, c = document.createElement('canvas'); c.width = a.w * S; c.height = a.h * S; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.scale(S, S);
  x.fillStyle = '#141a3a'; x.fillRect(0, 0, a.w, a.h); const N = ART.sky.woods_night || ART.sky.night, M = ART.sky.woods_moonS; if (r.fog) { x.fillStyle = r.fog; x.fillRect(0, 0, a.w, a.h); } else if (r.par && r.par.length) { for (let X = 0; X < a.w; X += N.w) x.drawImage(N.img, X, 0); if (M) x.drawImage(M.img, Math.min(a.w, 640) * 0.72 - 29, 30); }
  for (const L of r.par || []) { const im = kitPic('parallax/' + L.k, r.theme, L.dim || 0); if (!im) continue; const y = a.h - 40 - L.y - im.height; for (let X = 0; X < a.w; X += im.width) x.drawImage(im, X, y); if (L.ground) { x.fillStyle = L.ground; x.fillRect(0, y + im.height, a.w, a.h); } }
  const lay = (k) => { a.img[k].forEach((im, i) => { if (!im) return; const R = a.layers?.[k]?.[i]?.runs; if (R) for (const [X, Y, w, h, u, v] of R) x.drawImage(im, u, v, w, h, X, Y, w, h); else x.drawImage(im, i * 1024, 0); }); paintFlags(x, k); };   // (with the flags that wave out of doors: src/flags.js)
  lay('back');
  { const { drawFire } = await import('/src/hearths.js'), [ww, wh] = [G.ww, G.wh]; G.ww = a.w; G.wh = a.h; for (const f of a.hearths || []) drawFire(x, f, 0, 0); G.ww = ww; G.wh = wh; }   // the live fires (src/hearths.js), as they burn on the room's first tick
  lay('tiles');
  for (const e of G.ents) { if (e.type === 'candle') { x.fillStyle = '#ffd84a'; x.fillRect(e.x - 1, e.y - 34, 3, 6); x.fillStyle = '#888'; x.fillRect(e.x, e.y - 28, 1, 28); } else if (marks) { x.strokeStyle = '#4af'; x.strokeRect(e.x - 8, e.y - 24, 16, 24); x.fillStyle = '#4af'; x.font = '8px monospace'; x.fillText(e.type + (e.kind ? ':' + e.kind : ''), e.x - 12, e.y - 27); } }
  for (const l of a.lights || []) { x.fillStyle = '#ffb35a'; x.fillRect(l.x - 1, l.y + 4, 3, 6); }
  window.__game.step(0);
  if (marks) { for (const s of G.slots || []) { x.strokeStyle = '#f44'; x.strokeRect(s.x - 8, s.y - 40, 16, 40); x.fillStyle = '#f66'; x.font = '8px monospace'; x.fillText(s.kind, s.x - 14, s.y - 43); }
    for (const e of r.ents) if (e.type === 'foe') { x.strokeStyle = '#f84'; x.strokeRect(e.x - 8, e.y - 40, 16, 40); x.fillStyle = '#f84'; x.font = '8px monospace'; x.fillText(e.kind, e.x - 14, e.y - 43); }
    for (const d of r.doors) { x.strokeStyle = '#4f4'; x.strokeRect(d.x + .5, d.y + .5, d.w - 1, d.h - 1); }
    x.strokeStyle = 'rgba(255,255,255,.25)'; for (let X = 640; X < a.w; X += 640) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, a.h); x.stroke(); } for (let Y = 400; Y < a.h; Y += 400) { x.beginPath(); x.moveTo(0, Y); x.lineTo(a.w, Y); x.stroke(); }
    // the hero, for scale, at the room's start
    x.fillStyle = '#c8f'; x.fillRect(G.player.x - 6, G.player.y - 54, 12, 54); }
  lay('front');
  return c.toDataURL('image/png');
}, [+scale, +marks]);
writeFileSync(out, Buffer.from(url.split(',')[1], 'base64'));
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no console errors'); await b.close();
