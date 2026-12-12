// What the five bosses of the first stretch share (road, hall, cloister, undercroft, chapel): shading helpers, shapes
// laid out in a part's own frame and rasterised at the angle the pose needs (never a rotated bitmap), the animation
// baker (key poses -> unique frames in one atlas, with points the game reads per frame), angled missile sets, and a
// labelled contact sheet. Skipped by tools/bake_packs.mjs (the leading underscore): the five painters import it.
import { Img, C, grid, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, cyl, dir, add, sub, len, LIGHT } from '../rig.mjs';
import { INK, GORE } from '../palette.mjs';

export const WHITE = C('#ffffff');
export const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
export const lit = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
export const seg = (L, a, b, w0, w1, R, bias = 0) => ribbon(L, [a, b], [w0, w1], cyl(R, { bias }));
export const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
export const P = (L, q, c) => L.px(Math.round(q[0]), Math.round(q[1]), c);
// a hand-pixelled grid, cached per palette; stamp() lays it with its anchor on q, flip mirrors it about the anchor
const GC = new Map();
export const spr = (g, pal, key = '') => { const k = g + key; if (!GC.has(k)) GC.set(k, grid(g, pal)); return GC.get(k); };
export const stamp = (L, im, at, q, flip = false) => L.blit(im, Math.round(q[0]) - (flip ? im.w - 1 - at[0] : at[0]), Math.round(q[1]) - at[1], { flip });

// A part's own frame: origin o, its length axis at angle a (rig.dir: 0 = down, 90 = forward, 180 = up). at(s, t) is
// the point s along the axis and t across it; st(x, y) gives back (s, t) for a pixel, for shading in the part's frame.
export function axes(o, a, k = 1) {
  const u = dir(a), n = [-u[1], u[0]];
  return { o, u, n, k, at: (s, t = 0) => add(add(o, u, s * k), n, t * k), st: (x, y) => { const dx = x + 0.5 - o[0], dy = y + 0.5 - o[1]; return [(dx * u[0] + dy * u[1]) / k, (dx * n[0] + dy * n[1]) / k]; },
    // a line of pixels from (s0, t0) to (s1, t1), coloured by fn(i, n)
    line(L, s0, t0, s1, t1, c) { const a = this.at(s0, t0), b = this.at(s1, t1); L.line(a[0], a[1], b[0], b[1], c); },
    // a polygon given in (s, t), filled with fn(s, t, x, y) -> colour
    poly(L, pts, fn) { L.poly(pts.map((q) => this.at(q[0], q[1])), typeof fn === 'function' ? (x, y) => { const [s, t] = this.st(x, y); return fn(s, t, x, y); } : fn); } };
}
// how much a surface whose outward normal is (nx, ny) faces the one light (upper left in screen terms here: rig.LIGHT)
export const facing = (nx, ny) => clamp((nx * LIGHT[0] + ny * LIGHT[1]) * 0.5 + 0.5);
// a solid shaded as a lump: brightness from where a pixel lies on it relative to its centre (cx, cy, rx, ry)
export const lump = (R, cx, cy, rx, ry, bias = 0, d = 0) => (x, y) => { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, w = Math.max(0, 1 - u * u - v * v); return tone(R, 0.5 + (u * LIGHT[0] + v * LIGHT[1]) * 0.55 + Math.sqrt(w) * 0.2 - 0.1 + bias, d); };

// a smear: the light a swung thing leaves, bright at the leading end and breaking up into dither toward the tail
export function smear(L, pts, ws, R = GORE.flash) {
  let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += len(sub(pts[i + 1], pts[i]));
  ribbon(L, pts, ws, (s, u, x, y) => { const t = u / tot; if (t > 0.72) return Math.abs(s) < 0.55 ? WHITE : R[2]; return bayer(x, y) < t * 1.5 - 0.1 ? R[t > 0.42 ? 2 : 1] : 0; }, { flat: true });
}
// an arc of smear swept by a point at distance r from centre c, from angle a0 to a1 (rig.dir degrees)
export function arcSmear(L, c, r, a0, a1, w = 6, R) { const pts = [], n = Math.max(3, Math.ceil(Math.abs(a1 - a0) / 12)); for (let i = 0; i <= n; i++) pts.push(add(c, dir(lerp(a0, a1, i / n)), r)); smear(L, pts, pts.map((_, i) => lerp(1, w, i / n)), R); }
// erase everything at and under a row (things that rise out of, or sink into, the ground)
export const clipRow = (img, row) => { for (let y = Math.max(0, row); y < img.h; y++) for (let x = 0; x < img.w; x++) img.d[y * img.w + x] = 0; return img; };

// ---------------------------------------------------------------- baking animations
// anims: { name: { loop, frames: [{ dur, p }] } }. render(p, name) -> { img, ox, oy, pts: { name: [x, y] } } with pts in
// frame space relative to the origin (the feet), facing right. Frames with the same pose are drawn once.
// meta.kinds[id][name] = { frames, dur, loop, pt: { name: [[x, y] | 0 per frame] } }
export function bakeAnims(id, anims, render, atlas = new Atlas(1024), prefix = id) {
  const meta = { kinds: { [id]: {} } }, seen = new Map(), preview = []; let n = 0;
  for (const [name, an] of Object.entries(anims)) {
    const m = (meta.kinds[id][name] = { frames: [], dur: an.frames.map((f) => f.dur), loop: !!an.loop });
    const pts = {};
    an.frames.forEach((fr, i) => {
      const key = JSON.stringify(fr.p); let hit = seen.get(key);
      if (!hit) { const r = render(fr.p, name); const k = `${prefix}_${n++}`; atlas.add(k, r.img, { ox: r.ox, oy: r.oy }); hit = { key: k, img: r.img, ox: r.ox, oy: r.oy, pts: r.pts || {} }; seen.set(key, hit); }
      m.frames.push(hit.key); preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, anim: name, i });
      for (const [pn, q] of Object.entries(hit.pts)) { (pts[pn] || (pts[pn] = new Array(an.frames.length).fill(0)))[i] = [Math.round(q[0]), Math.round(q[1])]; }
    });
    if (Object.keys(pts).length) m.pt = pts;
    if (an.extra) Object.assign(m, an.extra);
  }
  return { atlas, meta, preview, count: n };
}
// one more still frame (props, missiles) with its preview entry
export function addStill(B, name, img, ox, oy, label = name) { B.atlas.add(name, img, { ox, oy }); B.preview.push({ img, ox, oy, anim: label, i: '' }); }
// a missile drawn at n angles: draw(L, a, c) paints it pointing along rig angle a about centre c. Names `${name}_${i}`,
// i = 0 pointing forward (x+) and counting clockwise on screen (y down) in steps of 360 / n.
export function angled(B, name, n, size, draw, o = {}) {
  for (let i = 0; i < n; i++) {
    const F = new Frame(size, size, size >> 1, size >> 1), a = 90 - (i * 360) / n;   // rig angle: 90 = forward, decreasing turns clockwise... (see dir())
    F.part((L) => draw(L, a, F.P([0, 0]), i));
    if (o.outline !== false) F.finish({ selout: o.selout ?? false, color: o.color });
    addStill(B, `${name}_${i}`, F.img, F.ox, F.oy, name);
  }
}

// ---------------------------------------------------------------- a contact sheet with labels
// a 3 x 5 pixel font for the labels
const GLYPH = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111',
  J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100', Q: '010101101110011', R: '110101110101101',
  S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010', Z: '111001010100111',
  0: '010101101101010', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001', 5: '111100110001110', 6: '011100110101010', 7: '111001010010010', 8: '010101010101010', 9: '010101011001110',
  _: '000000000000111', '-': '000000111000000', ' ': '000000000000000', '.': '000000000000010',
};
export function label(img, x, y, text, c = C('#f2e6c8')) { let cx = x; for (const ch of String(text).toUpperCase()) { const g = GLYPH[ch] || GLYPH[' ']; for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (g[j * 3 + i] === '1') img.px(cx + i, y + j, c); cx += 4; } }
export function contact(preview, { cols = 8, cell = [128, 128], origin = [64, 120], bg = ['#24223f', '#2c2848'], title = '' } = {}) {
  cols = Math.max(1, Math.min(cols, preview.length)); const top = title ? 10 : 0, rows = Math.ceil(preview.length / cols), img = new Img(cols * cell[0], rows * cell[1] + top), b0 = C(bg[0]), b1 = C(bg[1]), fl = C('#3a3650');
  if (title) { img.rect(0, 0, img.w, top, C('#140d1f')); label(img, 2, 2, title); }
  preview.forEach((f, i) => {
    const cx = (i % cols) * cell[0], cy = ((i / cols) | 0) * cell[1] + top;
    img.rect(cx, cy, cell[0], cell[1], ((i % cols) + ((i / cols) | 0)) & 1 ? b0 : b1);
    img.hline(cx, cx + cell[0] - 1, cy + origin[1], fl);
    img.blit(f.img, cx + origin[0] - (f.ox ?? 0), cy + origin[1] - (f.oy ?? 0));
    label(img, cx + 2, cy + 2, `${f.anim} ${f.i}`);
  });
  return img;
}
export { INK };
