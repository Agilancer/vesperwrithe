// A still picture of a generated room without a browser: runs the game's own room composer (src/world.js composeRoom,
// placeDeco) over a canvas stand-in and writes what it paints.   node tools/room_view.mjs <room id> <out.png> [scale]
//   env: X0, X1 (tile columns to keep), Y0, Y1 (tile rows), HERO="x,y" (tile he stands on; default the first floor found)
// It shows the back wall, furnishings, props, masonry, ledges, candles, the hero for scale and the front layer.
// No foes, no light pools, no sky: for looking at the art in place, not for testing play (tools/shot.mjs does that).
import fs from 'node:fs';
import { Img } from './art/px.mjs';
import { readPng } from './art/arealib/png.mjs';   // (RGBA or indexed)

// ---- the little of a canvas that composeRoom and draw() use
const hexc = (s) => { const h = s.replace('#', ''); return (0xff000000 | (parseInt(h.slice(4, 6), 16) << 16) | (parseInt(h.slice(2, 4), 16) << 8) | parseInt(h.slice(0, 2), 16)) >>> 0; };
class Ctx {
  constructor(c) { this.c = c; this.fillStyle = '#000000'; }
  get im() { return this.c.im; }
  fillRect(x, y, w, h) { const s = this.fillStyle, im = this.im; if (typeof s === 'string') im.rect(x, y, w, h, hexc(s)); else for (let j = Math.max(0, y); j < Math.min(im.h, y + h); j++) for (let i = Math.max(0, x); i < Math.min(im.w, x + w); i++) { const c = s.im.d[(j % s.im.h) * s.im.w + (i % s.im.w)]; if (c >>> 24) im.d[j * im.w + i] = c; } }
  clearRect(x, y, w, h) { this.im.rect(x, y, w, h, 0); }
  drawImage(src, ...a) { const s = src.im || src; let [sx, sy, sw, sh, dx, dy] = a.length <= 2 ? [0, 0, s.w, s.h, a[0], a[1]] : a; const im = this.im;
    for (let j = 0; j < sh; j++) for (let i = 0; i < sw; i++) { const c = s.get(sx + i, sy + j); if (c >>> 24 && im.in(dx + i, dy + j)) im.d[(dy + j) * im.w + dx + i] = c; } }
  createPattern(c) { return { im: Img.from(c.im) }; }
}
class Canvas { constructor() { this._w = 1; this._h = 1; this.im = new Img(1, 1); } getContext() { return (this.x = this.x || new Ctx(this)); }
  set width(v) { this._w = v; this.im = new Img(this._w, this._h); } get width() { return this._w; } set height(v) { this._h = v; this.im = new Img(this._w, this._h); } get height() { return this._h; } }
globalThis.document = { createElement: () => new Canvas() };

const [id, out = '/tmp/room.png', scale = '2'] = process.argv.slice(2);
if (!id) { console.log('node tools/room_view.mjs <room id> <out.png> [scale]'); process.exit(1); }
const root = new URL('../', import.meta.url), data = JSON.parse(fs.readFileSync(new URL('assets/art.json', root), 'utf8'));
const { ART, draw } = await import('../src/assets.js'), { ROOMS, TILE, T } = await import('../src/rooms.js'); await import('../src/castle.js');
const { chestLook } = await import('../src/chests.js');
const { composeRoom, themeMeta } = await import('../src/world.js'), { G } = await import('../src/state.js');
const r = ROOMS[id]; if (!r || !r.gen) { console.log('no generated room called', id); process.exit(1); }
r.at(0, 0);
for (const n of ['hero', 'props', 'gates', 'tiles_' + r.theme, 'deco_' + r.theme]) { const a = data.atlases[n]; if (!a) continue; a.img = readPng(new URL('assets/' + a.src, root)); a.img.width = a.img.w; a.tints = {}; ART.atlases[n] = a; }
G.save = { abil: {}, broken: {} }; G.room = r;
const art = composeRoom(r), W = r.w * TILE, H = r.h * TILE, pic = new Img(W, H), x = new Ctx({ im: pic });
pic.rect(0, 0, W, H, hexc(themeMeta(r.theme).fog || '#04030c'));
const layer = (k) => art.img[k].forEach((c, i) => { if (c) x.drawImage(c, i * 1024, 0); });
layer('back'); layer('tiles');
for (const e of r.ents) { if (e.type === 'candle') { draw(x, 'props', 'candlestand', e.x, e.y); draw(x, 'props', 'flame_0', e.x, e.y - 29); } else if (e.type === 'chest') draw(x, 'props', `chest_${chestLook(e, id)}_0`, e.x, e.y); }
for (const l of art.lights) draw(x, 'props', 'flame_0', l.x, l.y + 8);
// the hero, for scale
let [hx, hy] = (process.env.HERO || '').split(',').map(Number);
if (!hy) { hy = 0; for (let c = 8; c < r.w && !hy; c++) for (let y = r.h - 1; y > 3; y--) if (r.at(c, y) === T.SOLID && r.at(c, y - 1) === T.AIR && r.at(c, y - 3) === T.AIR) { hx = c; hy = y; break; } }
draw(x, 'hero', 'idle_0', hx * TILE + 8, hy * TILE);
layer('front');
const X0 = +(process.env.X0 || 0) * TILE, X1 = Math.min(W, +(process.env.X1 || r.w) * TILE), Y0 = +(process.env.Y0 || 0) * TILE, Y1 = Math.min(H, +(process.env.Y1 || r.h) * TILE);
pic.crop(X0, Y0, X1 - X0, Y1 - Y0).save(out, +scale);
console.log('wrote', out, (X1 - X0) + ' x ' + (Y1 - Y0), 'x' + scale, '-', r.deco ? r.deco.length : 0, 'props placed');
