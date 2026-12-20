// Every flag that waves in a room, filmed in the game:  node tools/flag_sheets.mjs <out dir> <room id> ... [all]
// (serve first: python tools/serve.py 8410; PORT=<n> for another). For each flag of each room (src/flags.js) it writes
//   <room>_<n>_frames.png  the room around the flag as baked (still, first cell), then each of its frames in turn: the
//                          calm ones, and under them (after a blank cell) the ones it takes in a gust
//   <room>_<n>_play.png    the game itself around it, one cell every TICKS ticks (default 5) for CELLS cells (default 24)
// at x3, and prints what a frame took to draw with the flags waving and with them baked still (ms, the median of five
// runs of 300 frames each, taken in turn).
// `all` films every room that has a waving flag; `pieces` lays out every piece of an area library that waves where it
// stands out of doors (src/flags.js SPECS), as drawn and then each of its frames over its bare picture
// (pieces_<area>_<key>.png), placed in a room or not.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const [dir = '/tmp/flags', ...want] = process.argv.slice(2), S = 3, TICKS = +(process.env.TICKS || 5), CELLS = +(process.env.CELLS || 24);
mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox'] }), page = await b.newPage({ viewport: { width: 960, height: 540 } }); const errs = [];
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e)));
const base = `http://127.0.0.1:${process.env.PORT || 8410}/index.html?play=new&abil=all`;
const save = (name, url) => writeFileSync(`${dir}/${name}`, Buffer.from(url.split(',')[1], 'base64'));
let ids = want.filter((w) => w !== 'all' && w !== 'pieces');
if (want.includes('pieces')) {
  await page.goto(base); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 });
  const shots = await page.evaluate(async (S) => {
    const F = await import('/src/flags.js'), out = [];
    for (const key of F.flagKeys().filter((k) => !k.startsWith('deco_'))) {
      const [area, ref] = key.split(':'), im = new Image(); im.src = `assets/${area}/${ref}.png`; await new Promise((r) => { im.onload = r; im.onerror = r; }); if (!im.naturalWidth) continue;
      const Fr = F.framesOf(key, im), n = Math.max(...Fr.cloths.map((q) => q.n)), w = im.width + 8, c = document.createElement('canvas'); c.width = (n + 1) * w * S; c.height = (im.height + 8) * S;
      const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.fillStyle = '#2b2840'; x.fillRect(0, 0, c.width, c.height); x.scale(S, S);
      x.drawImage(im, 4, 4);
      for (let k = 0; k < n; k++) { const X = (k + 1) * w + 4; x.drawImage(Fr.bare, X, 4); for (const q of Fr.cloths) x.drawImage(q.c, (k % q.n) * q.fw, 0, q.fw, q.fh, X + q.ox, 4 + q.oy, q.fw, q.fh); }
      out.push([key, c.toDataURL('image/png')]);
    }
    return out;
  }, S);
  for (const [key, url] of shots) { save(`pieces_${key.replace(/[:/]/g, '_')}.png`, url); console.log('piece', key); }
}
if (want.includes('all')) {
  await page.goto(base); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 });
  ids = await page.evaluate(async () => { const { ROOMS } = await import('/src/rooms.js'), { rooms } = await import('/src/flags.js'); return rooms(ROOMS); });
}
for (const id of ids) {
  await page.goto(`${base}&room=${id}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 20000 });
  // the world held still (he would walk or fall out of the room), the room painted again as its pictures come in
  await page.evaluate(() => { window.__game.stop(); window.__game.G.freeze = 1e9; });
  for (let i = 0; i < 60; i++) { await page.evaluate(async () => { const { decoReady } = await import('/src/world.js'); decoReady(); window.__game.step(2); }); await page.waitForTimeout(60); if (await page.evaluate(() => { const a = window.__game.G.art; return !a.kitWait && !a.decoWait && !a.plateWait && (!a.cloth || a.flags); })) break; }
  await page.waitForTimeout(200); await page.evaluate(() => window.__game.step(2));
  const res = await page.evaluate(async ([S, TICKS, CELLS]) => {
    const { G } = window.__game, W = document.getElementById('world'), { composeRoom } = await import('/src/world.js'), { WAVE } = await import('/src/flags.js');
    G.ents = G.ents.filter((e) => e.type !== 'foe'); G.slots = []; G.enemies = []; G.fade = 0; G.banner = null; G.msg = null; G.note = null; G.scen = null;
    // a room composed when he enters is painted again with its cloth baked in; a room baked whole hangs its cloth still
    const { buildAll } = await import('/src/flags.js'); buildAll();
    const p = G.player, flags = (G.art.flags || []).slice(), out = [], again = () => { if (G.room.gen) G.art = composeRoom(G.room); buildAll(); };
    // he stays where he came in (walked about he might drop through a hatch) and is left out of the pictures
    const look = (f) => { for (let i = 0; i < 30; i++) window.__game.step(1); G.cam.x = Math.max(0, Math.min(G.rw - G.ww, Math.round(f.x + f.fw / 2 - G.ww / 2))); G.cam.y = Math.max(0, Math.min(G.rh - G.wh, Math.round(f.y + f.fh / 2 - G.wh / 2))); };
    const box = (f) => { const m = 10, x = Math.round(f.x - G.cam.x) - m, y = Math.round(f.y - G.cam.y) - m; return [x, y, f.fw + 2 * m, f.fh + 2 * m]; };
    // cells in rows of at most 7 (so a long strip still reads), each the crop at x S with a 4 px gutter
    const sheet = (cells, w, h, per = Math.min(7, cells)) => { const c = document.createElement('canvas'); c.width = per * (w * S + 4); c.height = Math.ceil(cells / per) * (h * S + 4); const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.fillStyle = '#202028'; x.fillRect(0, 0, c.width, c.height);
      return [c, x, (k) => [(k % per) * (w * S + 4), Math.floor(k / per) * (h * S + 4)]]; };
    const hold = () => { const c = G.cam, x = c.x, y = c.y; return () => { c.x = x; c.y = y; p.gone = true; }; }, shown = () => { p.gone = false; };
    for (let n = 0; n < flags.length; n++) {
      const f = flags[n]; look(f); const back = hold(), [bx, by, bw, bh] = box(f);
      // the still room (the cloth baked), then each frame of the cloth in its place
      const rows = f.q.rows, [c1, x1, at1] = sheet(rows * (f.n + 1), bw, bh, f.n + 1); const ph = f.ph;
      WAVE.on = false; again(); back(); window.__game.step(0); x1.drawImage(W, bx, by, bw, bh, 0, 0, bw * S, bh * S);
      WAVE.on = true; again(); const g = G.art.flags[n];
      for (let r = 0; r < rows; r++) for (let k = 0; k < g.n; k++) { g.ph = k; g.cell = k; g.row = r; g.t = G.tick; back(); window.__game.step(0); x1.drawImage(W, bx, by, bw, bh, ...at1(r * (f.n + 1) + k + 1), bw * S, bh * S); }
      g.ph = ph;
      // the game: a cell every TICKS ticks
      const [c2, x2, at2] = sheet(CELLS, bw, bh);
      for (let k = 0; k < CELLS; k++) { shown(); for (let i = 0; i < TICKS; i++) window.__game.step(1); back(); window.__game.step(0); x2.drawImage(W, bx, by, bw, bh, ...at2(k), bw * S, bh * S); }
      shown();
      const lk = g.q.look || {}, folds = g.k === 'string' ? '' : !lk.tones ? '; no tone of its own to shade with' : lk.pleated ? '; painted in pleats (no fold laid across)' : `; a frame tones at most ${(100 * lk.most).toFixed(1)}% of its field (${lk.field} px)`;
      out.push({ frames: c1.toDataURL('image/png'), play: c2.toDataURL('image/png'), kind: g.k, at: [Math.round(f.x), Math.round(f.y)], layer: f.layer, folds });
    }
    // what a frame costs: with the flags waving, and with them baked still, five runs of each in turn
    const time = (n) => { const t0 = performance.now(); for (let i = 0; i < n; i++) window.__game.step(0); return (performance.now() - t0) / n; };
    if (flags.length) look(flags[0]);
    const ons = [], offs = [], med = (v) => v.slice().sort((a, b) => a - b)[v.length >> 1];
    for (let k = 0; k < 5; k++) { WAVE.on = true; again(); time(50); ons.push(time(300)); WAVE.on = false; again(); time(50); offs.push(time(300)); }
    WAVE.on = true; again();
    return { out, on: med(ons), off: med(offs) };
  }, [S, TICKS, CELLS]);
  res.out.forEach((o, n) => { save(`${id}_${n}_frames.png`, o.frames); save(`${id}_${n}_play.png`, o.play); console.log(id, n, o.kind, 'at', o.at.join(','), o.layer + o.folds); });
  console.log(id, `${res.out.length} flag(s); a frame drawn in ${res.on.toFixed(3)} ms waving, ${res.off.toFixed(3)} ms still`);
}
if (errs.length) console.log('ERRORS:\n' + errs.join('\n')); else console.log('no console errors');
await b.close();
