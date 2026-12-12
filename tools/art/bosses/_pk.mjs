// What the five bosses of the second Phobos batch share (the Bone Yards, the Barracks Ward, the Mages' Rise, Dukes'
// Row, the Castle Approach): shading from the one light, shapes laid out in a part's own frame and rasterised at the
// angle the pose needs (never a rotated or scaled bitmap), smears, the animation baker (key poses and in-betweens ->
// unique frames, with points the game reads per frame) and labelled contact sheets. The leading underscore keeps
// tools/bake_packs.mjs from baking it on its own; the five painters import it.
import fs from 'node:fs';
import { Img, C, grid, clamp, lerp, Atlas, hash, bayer } from '../px.mjs';
import { Frame, ribbon, cyl, dir, add, sub, len, ang, ikp, LIGHT, blend, ease, OUTLINE } from '../rig.mjs';
import { INK, GORE, ENV, HERO, ZOMBIE, PHOBOS_B2 as P2 } from '../palette.mjs';

export { Img, C, grid, clamp, lerp, Atlas, hash, bayer, Frame, ribbon, cyl, dir, add, sub, len, ang, ikp, LIGHT, blend, ease, OUTLINE, INK, GORE, ENV, HERO, ZOMBIE, P2 };
export const WHITE = C('#ffffff');

// ---------------------------------------------------------------- light
// a ramp entry for v in 0..1, d steps darker (-) or lighter (+)
export const tone = (R, v, d = 0) => R[clamp(Math.floor(clamp(v) * (R.length - 0.001)) + d, 0, R.length - 1)];
// how much a surface with normal (nx, ny, nz) (nz out of the picture) takes the one light, 0..1
export const lit = (nx, ny, nz) => clamp((nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2] + 0.3) / 1.22);
// an ellipsoid lump about (cx, cy), radii rx, ry: its shading as fn(x, y) -> colour (bias lifts or sinks it)
export const lump = (R, cx, cy, rx, ry, bias = 0, d = 0) => (x, y) => {
  const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, w = Math.max(0, 1 - u * u - v * v);
  return tone(R, lit(u, v, Math.sqrt(w)) + bias, d);
};
// a strip's shading across its width: s in -1..1 across, normal (nx, ny) of the strip's +s side
export const across = (R, bias = 0) => (s, u, x, y, nx, ny) => { const k = Math.min(1, Math.abs(s)); return tone(R, lit(nx * s, ny * s, Math.sqrt(1 - k * k * 0.92)) + bias); };
export const P = (L, q, c) => L.px(Math.round(q[0]), Math.round(q[1]), c);
export const dot2 = (L, q, c) => L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, c);
export const seg = (L, a, b, w0, w1, R, bias = 0) => ribbon(L, [a, b], [w0, w1], across(R, bias));
export const unit = (a, b) => { const d = sub(b, a), l = len(d) || 1; return [d[0] / l, d[1] / l]; };
export const mid = (a, b, t = 0.5) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// A part's own frame: origin o, its length axis at rig angle a (dir(): 0 = down, 90 = forward, 180 = up), k = scale.
// at(s, t) is the point s along the axis and t across it; st(x, y) gives back (s, t) for a pixel.
export function axes(o, a, k = 1) {
  const u = dir(a), n = [-u[1], u[0]];
  return { o, u, n, k, at: (s, t = 0) => add(add(o, u, s * k), n, t * k), st: (x, y) => { const dx = x + 0.5 - o[0], dy = y + 0.5 - o[1]; return [(dx * u[0] + dy * u[1]) / k, (dx * n[0] + dy * n[1]) / k]; },
    line(L, s0, t0, s1, t1, c) { const a = this.at(s0, t0), b = this.at(s1, t1); L.line(a[0], a[1], b[0], b[1], c); },
    poly(L, pts, fn) { L.poly(pts.map((q) => this.at(q[0], q[1])), typeof fn === 'function' ? (x, y) => { const [s, t] = this.st(x, y); return fn(s, t, x, y); } : fn); },
    // a solid in the part's frame, shaded as a rounded slab: s0..s1 long, half-widths w(s), bias by fn
    slab(L, s0, s1, w0, w1, R, o = {}) {
      const n = 8, pts = []; for (let i = 0; i <= n; i++) { const s = lerp(s0, s1, i / n), w = lerp(w0, w1, i / n) * (o.bulge ? 1 + o.bulge * Math.sin((i / n) * Math.PI) : 1); pts.push([s, -w]); }
      for (let i = n; i >= 0; i--) { const s = lerp(s0, s1, i / n), w = lerp(w0, w1, i / n) * (o.bulge ? 1 + o.bulge * Math.sin((i / n) * Math.PI) : 1); pts.push([s, w]); }
      const u = this.u, nn = this.n;
      this.poly(L, pts, (s, t) => { const w = lerp(w0, w1, clamp((s - s0) / (s1 - s0 || 1))) * (o.bulge ? 1 + o.bulge * Math.sin(clamp((s - s0) / (s1 - s0 || 1)) * Math.PI) : 1), q = clamp(t / (w || 1), -1, 1), ends = o.round ? clamp(1 - Math.abs((s - (s0 + s1) / 2) / ((s1 - s0) / 2 || 1)), 0, 1) : 1;
        const nz = Math.sqrt(Math.max(0, 1 - q * q * 0.9)) * (0.6 + 0.4 * ends); return tone(R, lit(nn[0] * q - u[0] * (1 - ends) * 0.3, nn[1] * q - u[1] * (1 - ends) * 0.3, nz) + (o.bias || 0), 0); });
    } };
}

// ---------------------------------------------------------------- smears
// the light a swung thing leaves: bright at the leading end, breaking into dither toward the tail
export function smear(L, pts, ws, R = GORE.flash) {
  let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += len(sub(pts[i + 1], pts[i]));
  ribbon(L, pts, ws, (s, u, x, y) => { const t = u / (tot || 1); if (t > 0.74) return Math.abs(s) < 0.5 ? WHITE : R[2]; return bayer(x, y) < t * 1.5 - 0.12 ? R[t > 0.42 ? 2 : 1] : 0; }, { flat: true });
}
// an arc of smear swept by a point at distance r about c, from rig angle a0 to a1 (the leading end at a1)
export function arcSmear(L, c, r, a0, a1, w = 8, R) { const pts = [], n = Math.max(3, Math.ceil(Math.abs(a1 - a0) / 10)); for (let i = 0; i <= n; i++) pts.push(add(c, dir(lerp(a0, a1, i / n)), r)); smear(L, pts, pts.map((_, i) => lerp(2, w, i / n)), R); }
// a band of smear between two radii (a great blade's whole length sweeping): r0..r1 about c
export function bladeSmear(L, c, r0, r1, a0, a1, R = GORE.flash) {
  const n = Math.max(4, Math.ceil(Math.abs(a1 - a0) / 6));
  for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, A = lerp(a0, a1, t0), B = lerp(a0, a1, t1), k = t1;
    const pts = [add(c, dir(A), r0 + (r1 - r0) * (1 - k) * 0.55), add(c, dir(A), r1), add(c, dir(B), r1), add(c, dir(B), r0 + (r1 - r0) * (1 - k) * 0.45)];
    L.poly(pts, (x, y) => { if (k > 0.8) return x % 1 === 0 ? (bayer(x, y) < 0.85 ? R[3] : R[2]) : 0; return bayer(x, y) < k * 1.25 - 0.15 ? R[k > 0.5 ? 2 : 1] : 0; }); }
}

// the sweep a blade leaves between where it was (grip g0 at rig angle a0) and where it is (g1, a1), from r0 to r1 along
// it: the blade's own path, bright at the leading edge and breaking into dither toward the trailing one
export function sweepSmear(L, g0, a0, g1, a1, r0, r1, R = GORE.flash) {
  const n = Math.max(4, Math.ceil(Math.abs(a1 - a0) / 7)), at = (t, r) => add([lerp(g0[0], g1[0], t), lerp(g0[1], g1[1], t)], dir(lerp(a0, a1, t)), r);
  for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, k = t1, w = r0 + (r1 - r0) * (1 - k) * 0.6;
    L.poly([at(t0, w), at(t0, r1), at(t1, r1), at(t1, w)], (x, y) => { if (k > 0.8) return bayer(x, y) < 0.85 ? R[3] : R[2]; return bayer(x, y) < k * 1.25 - 0.15 ? R[k > 0.5 ? 2 : 1] : 0; }); }
}

// ---------------------------------------------------------------- baking animations
const round = (p) => (typeof p === 'number' ? Math.round(p * 2) / 2 : Array.isArray(p) ? p.map(round) : p && typeof p === 'object' ? Object.fromEntries(Object.entries(p).map(([k, v]) => [k, round(v)])) : p);
// key poses with in-betweens: list of [pose, dur, inbetweens = 0, ease = 'io', inbetween dur]: the in-betweens are
// blended from the previous key and drawn before this one
export function keys(list) {
  const out = []; let prev = null;
  for (const [p, d, n = 0, e = 'io', nd] of list) {
    if (prev && n) for (let i = 1; i <= n; i++) out.push({ p: blend(prev, p, ease[e](i / (n + 1))), d: nd ?? Math.max(1, Math.round(d / 2)) });
    out.push({ p, d }); prev = p;
  }
  return out;
}
// render(p, name) -> { img, ox, oy, pts: { name: [x, y] } } with pts relative to the origin (the feet), facing right.
// Frames with the same pose are drawn once. meta.kinds[id][name] = { frames, dur, loop, pt: { name: [[x, y] | 0 ...] } }
export class Bake {
  constructor(id, render, maxW = 2048) { this.id = id; this.render = render; this.atlas = new Atlas(maxW); this.meta = { kinds: { [id]: {} } }; this.seen = new Map(); this.preview = []; this.n = 0; }
  anim(name, frames, o = {}) {
    const m = (this.meta.kinds[this.id][name] = { frames: [], dur: frames.map((f) => f.d), loop: !!o.loop }), pts = {};
    frames.forEach((fr, i) => {
      const p = round(fr.p), key = JSON.stringify(p); let hit = this.seen.get(key);
      if (!hit) { const r = this.render(p, name); const k = `${this.id}_${this.n++}`; this.atlas.add(k, r.img, { ox: r.ox, oy: r.oy }); const bb = r.img.bounds() || { x: 0, y: 0, w: 1, h: 1 }; hit = { key: k, img: r.img.crop(bb.x, bb.y, bb.w, bb.h), ox: r.ox - bb.x, oy: r.oy - bb.y, pts: r.pts || {} }; this.seen.set(key, hit); }
      m.frames.push(hit.key); this.preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, anim: name, i, d: fr.d });
      for (const [pn, q] of Object.entries(hit.pts)) (pts[pn] || (pts[pn] = new Array(frames.length).fill(0)))[i] = [Math.round(q[0]), Math.round(q[1])];
    });
    if (Object.keys(pts).length) m.pt = pts;
    if (o.extra) Object.assign(m, o.extra);
    return m;
  }
  still(name, img, ox, oy, label = name) { this.atlas.add(name, img, { ox, oy }); this.preview.push({ img, ox, oy, anim: label, i: '' }); }
  build() { return { atlas: this.atlas, meta: this.meta }; }
}

// ---------------------------------------------------------------- contact sheets
const GLYPH = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111',
  J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100', Q: '010101101110011', R: '110101110101101',
  S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010', Z: '111001010100111',
  0: '010101101101010', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001', 5: '111100110001110', 6: '011100110101010', 7: '111001010010010', 8: '010101010101010', 9: '010101011001110',
  _: '000000000000111', '-': '000000111000000', ' ': '000000000000000', '.': '000000000000010',
};
export function label(img, x, y, text, c = C('#f2e6c8')) { let cx = x; for (const ch of String(text).toUpperCase()) { const g = GLYPH[ch] || GLYPH[' ']; for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (g[j * 3 + i] === '1') img.px(cx + i, y + j, c); cx += 4; } }
// every frame of the anims named (all if none), in rows of `cols`, each cell big enough for the biggest frame
export function contact(preview, { cols = 8, names = null, pad = 8, floor = true } = {}) {
  const list = names ? preview.filter((f) => names.includes(f.anim)) : preview; if (!list.length) return new Img(8, 8);
  let L = 0, R = 0, U = 0, D = 0; for (const f of list) { L = Math.max(L, f.ox); R = Math.max(R, f.img.w - f.ox); U = Math.max(U, f.oy); D = Math.max(D, f.img.h - f.oy); }
  const cw = L + R + pad * 2, ch = U + D + pad * 2 + 8, rows = Math.ceil(list.length / cols), img = new Img(Math.min(cols, list.length) * cw, rows * ch);
  const b0 = C('#24223f'), b1 = C('#2c2848'), fl = C('#4a4466');
  list.forEach((f, i) => { const cx = (i % cols) * cw, cy = ((i / cols) | 0) * ch; img.rect(cx, cy, cw, ch, ((i % cols) + ((i / cols) | 0)) & 1 ? b0 : b1);
    if (floor) img.hline(cx, cx + cw - 1, cy + 8 + pad + U, fl); img.blit(f.img, cx + pad + L - f.ox, cy + 8 + pad + U - f.oy); label(img, cx + 2, cy + 2, `${f.anim} ${f.i}${f.d ? ' ' + f.d : ''}`); });
  return img;
}
export function saveSheets(B, dir, groups, scale = 2) {
  fs.mkdirSync(dir, { recursive: true });
  for (const [file, names, cols] of groups) contact(B.preview, { names, cols }).save(`${dir}/${file}.png`, scale);
}
// erase everything at and under a row (things that rise out of, or sink into, the ground)
export const clipRow = (img, row) => { for (let y = Math.max(0, row); y < img.h; y++) for (let x = 0; x < img.w; x++) img.d[y * img.w + x] = 0; return img; };
// one ramp step down for every lit pixel of a layer (a part in shadow behind another)
export const shade = (img, R, k = 1) => img.recolor((c) => { const i = R.indexOf(c); return i < 0 ? c : R[Math.max(0, i - k)]; });
