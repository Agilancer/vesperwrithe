// Every stair in the game, cut out of its room as the game paints it, with Straker at its foot for scale:
//   node tools/stair_sheets.mjs <out dir> [area | room,room,... | all] [pad tiles=3]
// (serve first: python tools/serve.py 8410). A stair is the flights that stand together (a switchback, a dog-leg, one
// long flight); each is cropped from the whole room (back, tiles, front: what the room's painter and craft.js lay down,
// not the foes or the lights) and the crops are packed into <out dir>/<area>_<n>.png at 1x, labelled with the room, the
// flights (foot column, row, steps, direction) and how the room was made (kit: laid by hand; gen: grown; new: a stair
// unladder() built where a ladder of ledges stood). <out dir>/stairs.json lists every stair for a later pass.
import { createRequire } from 'node:module';
import { existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { ROOMS, T } from '../src/rooms.js';
import '../src/castle.js'; import '../src/phobos.js'; import '../src/woods.js'; import '../src/town.js';
const [dir = '/tmp/stairs', what = 'all', padArg = '3'] = process.argv.slice(2), PAD = +padArg;
const pick = what === 'all' ? Object.values(ROOMS) : what.includes(',') || ROOMS[what] ? what.split(',').map((id) => ROOMS[id]) : Object.values(ROOMS).filter((r) => (r.area || r.theme) === what || (what === 'woods' && /^woods_/.test(r.id)));
mkdirSync(dir, { recursive: true });

// the flights of a room, and the stairs they make (flights whose boxes, grown by four tiles, touch)
function stairsOf(r) {
  r.at(0, 0); const W = r.w, H = r.h, fl = [];
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const t = r.g[j * W + i]; if (t !== T.UP && t !== T.DOWN) continue; const d = t === T.UP ? 1 : -1;
    if (r.at(i - d, j + 1) === t) continue; let n = 0; while (r.at(i + d * n, j - n) === t) n++;
    if (n < 2) continue;
    const xs = [i, i + d * (n - 1)];
    fl.push({ i, j, d, n, x0: Math.min(...xs), x1: Math.max(...xs), y0: j - n + 1, y1: j, nu: (r.newFlights || []).some((f) => f.x === i && f.y === j) });
  }
  const groups = []; for (const f of fl) { const g = groups.find((g) => g.some((h) => f.x0 <= h.x1 + 4 && f.x1 >= h.x0 - 4 && f.y0 <= h.y1 + 4 && f.y1 >= h.y0 - 4)); if (g) g.push(f); else groups.push([f]); }
  for (let k = 0; k < groups.length; k++) for (let m = k + 1; m < groups.length; m++) if (groups[k].some((f) => groups[m].some((h) => f.x0 <= h.x1 + 4 && f.x1 >= h.x0 - 4 && f.y0 <= h.y1 + 4 && f.y1 >= h.y0 - 4))) { groups[k].push(...groups[m]); groups.splice(m, 1); m = k; }
  return groups.map((g) => {
    const x0 = Math.max(0, Math.min(...g.map((f) => f.x0)) - PAD), x1 = Math.min(W - 1, Math.max(...g.map((f) => f.x1)) + PAD);
    const y0 = Math.max(0, Math.min(...g.map((f) => f.y0)) - PAD - 3), y1 = Math.min(H - 1, Math.max(...g.map((f) => f.y1)) + 2);
    const low = g.reduce((a, f) => (f.j > a.j ? f : a)), foot = { x: (low.i - low.d * 2) * 16 + 8, y: (low.j + 1) * 16 };   // he stands two tiles off the foot of the lowest flight
    return { x0, y0, x1, y1, foot, face: low.d, flights: g.map(({ i, j, d, n, nu }) => ({ i, j, d, n, nu })) };
  });
}
const todo = [];
for (const r of pick) { if (!r) continue; const st = stairsOf(r); if (st.length) todo.push({ id: r.id, area: r.area || r.theme, how: r.kit ? 'kit' : r.gen ? 'gen' : 'hand', stairs: st }); }
writeFileSync(`${dir}/stairs.json`, JSON.stringify(todo));
console.log(todo.reduce((a, t) => a + t.stairs.length, 0), 'stairs in', todo.length, 'rooms');

const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox'] });
const crops = {}, errs = [];
async function shoot(page, t) {
  await page.goto(`http://127.0.0.1:${process.env.PORT || 8410}/index.html?play=new&abil=all&room=${t.id}`);
  await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 });
  await page.evaluate(() => window.__game.stop());
  for (let i = 0; i < 50; i++) { await page.evaluate(() => window.__game.step(3)); await page.waitForTimeout(50); if (await page.evaluate(() => !window.__game.G.art.kitWait)) break; }
  await page.evaluate(() => window.__game.step(3));
  return page.evaluate(async (t) => {
    const { draw } = await import('/src/assets.js'), { kitPic } = await import('/src/areakit.js');
    const { G, ART } = window.__game, r = G.room, a = G.art, out = [];
    const c = document.createElement('canvas'); c.width = a.w; c.height = a.h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
    x.fillStyle = '#141a3a'; x.fillRect(0, 0, a.w, a.h); const N = ART.sky.woods_night || ART.sky.night;
    if (r.fog) { x.fillStyle = r.fog; x.fillRect(0, 0, a.w, a.h); } else if (r.par && r.par.length && N) for (let X = 0; X < a.w; X += N.w) x.drawImage(N.img, X, 0);
    for (const L of r.par || []) { const im = kitPic('parallax/' + L.k, r.theme, L.dim || 0); if (!im) continue; const y = a.h - 40 - L.y - im.height; for (let X = 0; X < a.w; X += im.width) x.drawImage(im, X, y); if (L.ground) { x.fillStyle = L.ground; x.fillRect(0, y + im.height, a.w, a.h); } }
    const lay = (k) => (a.img[k] || []).forEach((im, i) => { if (!im) return; const R = a.layers[k][i].runs; if (R) for (const [X, Y, w, h, u, v] of R) x.drawImage(im, u, v, w, h, X, Y, w, h); else x.drawImage(im, i * 1024, 0); });
    lay('back'); lay('tiles');
    for (const s of t.stairs) draw(x, 'hero', 'idle_0', s.foot.x, s.foot.y, s.face < 0);
    lay('front');
    for (const s of t.stairs) { const w = (s.x1 - s.x0 + 1) * 16, h = (s.y1 - s.y0 + 1) * 16, k = document.createElement('canvas'); k.width = w; k.height = h; k.getContext('2d').drawImage(c, s.x0 * 16, s.y0 * 16, w, h, 0, 0, w, h); out.push(k.toDataURL('image/png')); }
    return out;
  }, t);
}
const pages = await Promise.all([0, 1, 2, 3].map(() => b.newPage({ viewport: { width: 960, height: 540 } })));
pages.forEach((p) => { p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|accounts\.google|agent-proxy/.test(m.text())) errs.push(m.text()); }); });
let next = 0;
await Promise.all(pages.map(async (p) => { while (next < todo.length) { const t = todo[next++]; try { crops[t.id] = await shoot(p, t); } catch (e) { errs.push(t.id + ': ' + e.message.split('\n')[0]); } } }));
// pack each area's crops into sheets at 1x, a label over each
const areas = [...new Set(todo.map((t) => t.area))]; let sheets = 0;
for (const area of areas) {
  const items = []; for (const t of todo.filter((t) => t.area === area)) (crops[t.id] || []).forEach((url, k) => { const s = t.stairs[k]; items.push({ url, label: `${t.id} ${t.how} ` + s.flights.map((f) => `${f.i},${f.j}${f.d > 0 ? '/' : '\\'}${f.n}${f.nu ? '*' : ''}`).join(' '), w: (s.x1 - s.x0 + 1) * 16, h: (s.y1 - s.y0 + 1) * 16 }); });
  const MAXW = 1800, MAXH = 1400; let pageN = 0;
  while (items.length) {
    const take = []; let X = 0, Y = 0, rowH = 0, W = 0;
    while (items.length) { const it = items[0], w = Math.max(it.w, 120), h = it.h + 14; if (X + w > MAXW && X > 0) { X = 0; Y += rowH + 6; rowH = 0; } if (Y + h > MAXH && take.length) break; it.X = X; it.Y = Y; take.push(items.shift()); X += w + 6; rowH = Math.max(rowH, h); W = Math.max(W, X); }
    const url = await pages[0].evaluate(async ([take, W, H]) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.fillStyle = '#26262e'; x.fillRect(0, 0, W, H); x.imageSmoothingEnabled = false;
      for (const it of take) { const im = new Image(); im.src = it.url; await im.decode(); x.drawImage(im, it.X, it.Y + 14); x.font = '10px monospace'; x.fillStyle = '#ffe14a'; x.fillText(it.label, it.X + 1, it.Y + 10); }
      return c.toDataURL('image/png'); }, [take, W, Y + rowH]);
    writeFileSync(`${dir}/${area}_${pageN++}.png`, Buffer.from(url.split(',')[1], 'base64')); sheets++;
  }
}
await b.close();
console.log(`${sheets} sheets in ${dir}`); console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no console errors');
