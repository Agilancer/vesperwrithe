// What the game holds as he walks: node tools/mem_walk.mjs [<area>,<area>... | all] [<rooms an area>] [<checkout to serve>]
// (a checkout with no assets of its own takes this one's)
// (needs no server: it serves the checkout itself). A console gives a web page little (an app on an Xbox has 1 GB for
// everything, the browser with it), so this counts the pixels and the sound the page keeps alive: every canvas, every
// picture and every decoded track, after a collection, in each room of a journey through the areas. FAIL=<n> refuses the
// first request for every nth picture, as a browser short of memory or a dropped connection does, and reports the rooms
// still unpainted afterwards. WHAT=1 lists what
// weighs most in the last room. (He is moved by being killed, and gets up where his last rest was: the walk writes that first.)
// JSON=1 prints the rows, each with a sum of its
// painted layers (paint), the same for the same picture: two checkouts, or a run with FAIL and one without, can be set side by side.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const HOME = fileURLToPath(new URL('..', import.meta.url)), [which = 'all', per = '3', root = HOME] = process.argv.slice(2), ROOT = resolve(root), FAIL = +process.env.FAIL || 0;
const TYPE = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg' };
let pics = 0, refused = 0, armed = false; const seen = new Set();
const srv = createServer(async (q, s) => {
  const p = decodeURIComponent(q.url.split('?')[0]);
  if (FAIL && armed && p.endsWith('.png') && !seen.has(p)) { seen.add(p); if (++pics % FAIL === 0) { refused++; s.writeHead(503); return s.end(); } }
  try { const f = p === '/' ? 'index.html' : p, b = await readFile(join(ROOT, f)).catch(() => readFile(join(HOME, f))); s.writeHead(200, { 'content-type': TYPE[extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' }); s.end(b); } catch { s.writeHead(404); s.end(); }
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--js-flags=--expose-gc'] });
const page = await b.newPage({ viewport: { width: 1920, height: 1080 } }), errs = [];
page.on('pageerror', (e) => errs.push(String(e)));
await page.addInitScript(() => {
  const C = [], I = [], A = [], mk = document.createElement.bind(document), Im = window.Image;
  document.createElement = (t, o) => { const e = mk(t, o); if (/^canvas$/i.test(t)) C.push(new WeakRef(e)); return e; };
  window.Image = function (w, h) { const e = new Im(w, h); I.push(new WeakRef(e)); return e; };
  const cb = window.createImageBitmap; window.createImageBitmap = (q, ...a) => cb.call(window, q, ...a).then((e) => { e.src = q.src || ''; I.push(new WeakRef(e)); return e; });   // (Chromium's pictures are bitmaps: askPic)
  const D = BaseAudioContext.prototype.decodeAudioData;
  BaseAudioContext.prototype.decodeAudioData = function (buf, ok, no) { return D.call(this, buf, (a) => { A.push(new WeakRef(a)); ok && ok(a); }, no); };
  const sum = (L, f) => { let n = 0; for (const r of L) { const e = r.deref(); if (e) n += f(e); } return Math.round(n / 1e5) / 10; };
  window.__what = () => { const o = {}; for (const r of I) { const e = r.deref(); if (e) { const k = 'pic ' + e.src.split('/assets/')[1]?.split('/').slice(0, 2).join('/').replace(/_?\d+\.png$/, ''); o[k] = (o[k] || 0) + (e.naturalWidth ?? e.width) * (e.naturalHeight ?? e.height) * 4e-6; } }
    for (const r of C) { const e = r.deref(); if (e) { const k = 'canvas ' + (e.width * e.height > 40000 ? e.width + 'x' + e.height : 'small'); o[k] = (o[k] || 0) + e.width * e.height * 4e-6; } }
    return Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 24).map(([k, v]) => v.toFixed(1).padStart(7) + ' MB  ' + k).join('\n'); };
  window.__mem = async () => { for (let i = 0; i < 3; i++) { gc(); await new Promise((r) => setTimeout(r, 15)); }
    return { canvas: sum(C, (c) => c.width * c.height * 4), image: sum(I, (c) => (c.naturalWidth ?? c.width) * (c.naturalHeight ?? c.height) * 4), sound: sum(A, (a) => a.length * a.numberOfChannels * 4) }; };
});
await page.goto(`http://127.0.0.1:${srv.address().port}/index.html?play=new&abil=all${process.env.QUERY ? '&' + process.env.QUERY : ''}`); await page.waitForFunction(() => window.__game && window.__game.G.player, null, { timeout: 60000 });
await page.evaluate(() => window.__game.stop()); await page.mouse.click(5, 5); armed = true;
const list = await page.evaluate(async ([which, per]) => {
  const { ROOMS } = await import('/src/rooms.js'), by = {}; for (const r of Object.values(ROOMS)) (by[r.area || r.id] ||= []).push(r);
  const out = []; for (const a of which === 'all' ? Object.keys(by) : which.split(',')) { const L = by[a] || [], boss = L.filter((r) => r.kind === 'boss'); out.push(...[...L.filter((r) => r.kind !== 'boss').slice(0, Math.max(0, per - boss.length)), ...boss].map((r) => r.id)); } return out;
}, [which, +per]);
const rows = [];
for (const id of list) {
  const r = await page.evaluate(async (id) => {
    const { G, step } = window.__game, wait = (n) => new Promise((r) => setTimeout(r, n));
    G.save.room = id; G.save.px = G.save.py = undefined; if (G.save.checkpoint) Object.assign(G.save.checkpoint, { room: id, px: undefined, py: undefined }), delete G.save.checkpoint.heart, delete G.save.heart; G.lock = null; G.menu = G.shop = G.cine = G.got = G.cut = null; G.player.dead = 500; step(1);
    let k = 0; const waiting = () => !G.art || G.art.kitWait || G.art.plateWait || G.art.decoWait;
    for (; k < 60 && (k < 12 || waiting()); k++) { G.player.hp = G.save.hp = G.save.hpMax; if (G.menu || G.shop) G.menu = G.shop = null; step(4); await wait(25); }
    let paint = 0; if (G.art && G.art.gen) for (const L of ['back', 'tiles', 'front']) for (const c of G.art.img[L]) if (c) { const d = new Uint32Array(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.buffer); for (let i = 0; i < d.length; i++) paint = (Math.imul(paint, 31) + d[i]) | 0; }
    return { paint, id: G.roomId, asked: id, waiting: !!waiting(), ...(await window.__mem()) };
  }, id);
  r.all = Math.round(r.canvas + r.image + r.sound); rows.push(r);
  if (!process.env.JSON) console.log(`${r.id.padEnd(22)} canvas ${String(r.canvas).padStart(6)}  pictures ${String(r.image).padStart(6)}  sound ${String(r.sound).padStart(6)}  all ${String(r.all).padStart(5)} MB${r.waiting ? '  STILL WAITING FOR ITS ART' : ''}${r.id !== r.asked ? '  (not entered: ' + r.asked + ')' : ''}`);
}
if (process.env.WHAT) console.log(await page.evaluate(() => window.__what()));
const top = rows.reduce((a, r) => (r.all > a.all ? r : a), rows[0]);
if (process.env.JSON) console.log(JSON.stringify(rows)); else console.log(`${rows.length} rooms, the most held ${top.all} MB in ${top.id}; ${rows.filter((r) => r.waiting).length} never got their art${FAIL ? `; ${refused} pictures refused once` : ''}`);
console.log(errs.length ? 'ERRORS:\n' + [...new Set(errs)].slice(0, 8).join('\n') : 'no page errors');
await b.close(); srv.close();
