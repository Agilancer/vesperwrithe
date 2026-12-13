// The Undercroft's backdrop kit: what the ten paintings in undercroft_bg.mjs are made of. Everything is drawn flat and 2D
// at the game's 640 x 360, in bands: far things sit in the night-blue sky ramp, middle things in the dark earth ramp, near
// things in the warm hall stone, so depth is hue as much as value (the art bible's "backgrounds lean cool"). Light is
// laid as hard-edged bands that lift each pixel up its own ramp (the warm ones carry it across into hall stone), never a
// smooth gradient; the only dither is on the rim of a glow.
import { Img, bayer, hash, clamp } from './px.mjs';
import { ENV as E, ZOMBIE as Z } from './palette.mjs';
import { idx, archD } from './env.mjs';
import { Shape, render, outline, up, dn, sphere, flame, chainV } from './deco/_brush.mjs';

export { Img, Shape, render, outline, up, dn, sphere, flame, chainV, hash, clamp, idx, E, Z };
export const W = 640, H = 360;
export const Ea = E.earth, Hh = E.hall, Wd = E.wood, I = E.iron, Sk = E.sky, GL = E.glass, Lf = E.leaf, Gr = E.grass, CP = E.carpet, Bz = E.bronze, WX = E.wax, Rg = Z.ragB, Bn = Z.bone;
export const smooth = (t) => t * t * (3 - 2 * t);

// ---- ramp lookup: which ramp is this colour in, and where
const RAMPS = [Ea, Hh, Wd, I, Sk, GL, Lf, Gr, CP, Bz, WX, Rg, Bn, E.marble, E.verdigris, E.stone].filter(Boolean);
const WHERE = new Map(); for (const R of RAMPS) R.forEach((c, i) => { if (!WHERE.has(c)) WHERE.set(c, [R, i]); });
export const where = (c) => WHERE.get(c);
// carry a colour up (or down) its ramp; the earth ramp crosses to hall stone as it warms, so torchlight reads orange-brown
export function lift(c, d) { const w = WHERE.get(c); if (!w) return c; const [R, i] = w;
  if (R === Ea && d > 0) return Hh[clamp(i + d + 1, 0, Hh.length - 1)];
  if (R === Sk && d > 0) return d > 2 ? Ea[clamp(d + 1, 0, 5)] : R[clamp(i + d, 0, R.length - 1)];
  return R[clamp(i + d, 0, R.length - 1)]; }
export const cool = (c, d) => { const w = WHERE.get(c); if (!w) return c; return w[0][clamp(w[1] + d, 0, w[0].length - 1)]; };

// ---- pointers
export class Scene {
  constructor(seed = 1) { this.img = new Img(W, H); this.seed = seed; }
  px(x, y, c) { this.img.px(x, y, c); }
  rect(x, y, w, h, c) { this.img.rect(x, y, w, h, c); }
  get(x, y) { return this.img.get(x, y); }
  // alter pixels in a rect by fn(c, x, y) -> c
  map(x0, y0, x1, y1, fn) { const im = this.img; for (let y = Math.max(0, y0 | 0); y < Math.min(H, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x < Math.min(W, x1 | 0); x++) { const c = im.d[y * W + x]; if (c >>> 24) im.d[y * W + x] = fn(c, x, y); } }
}

// ---- masonry
// a field of bricks: courses `bh` tall, bricks `bw` wide, every second course offset half a brick. tone(i) is its ramp index
export function bricks(S, x0, y0, x1, y1, R, base, o = {}) {
  const bw = o.bw ?? 14, bh = o.bh ?? 7, seed = o.seed ?? 1, v = o.vary ?? 1, mort = o.mortar ?? 1.4;
  for (let y = y0; y < y1; y++) { const r = Math.floor((y - y0) / bh), ry = (y - y0) % bh;
    for (let x = x0; x < x1; x++) { const off = (r % 2) * (bw >> 1) + ((r * 5) % 3) * 2, bx = Math.floor((x - x0 + off) / bw), rx = (x - x0 + off) % bw;
      const hv = hash(bx, r, seed); let t = base + (hv < 0.14 * v ? -1 : hv > 0.88 ? 1 : 0);
      if (ry === bh - 1 || rx === bw - 1) t = base - mort;                                      // mortar: the dark joint under and east of a brick
      else if (ry === 0) t = base + 1;                                                           // the lit upper arris
      else if (rx === 0) t = base - 0 + (o.warmEdge ? 1 : 0);
      else if (hv > 0.5 && ((x * 3 + y * 5 + bx) % 11 === 0)) t = base - 1;                      // a pit in the face
      S.px(x, y, idx(R, t)); } } }
// big ashlar: blocks `bw` x `bh` with a visible lit top edge and shadowed foot
export function ashlar(S, x0, y0, x1, y1, R, base, o = {}) { bricks(S, x0, y0, x1, y1, R, base, { bw: 30, bh: 14, mortar: 2, ...o }); }

// ---- light
// a pool of light on whatever is painted: bands step the colour up its ramp, a dithered rim softens the last band
export function pool(S, cx, cy, rx, ry, steps = 3, o = {}) {
  const x0 = Math.floor(cx - rx), x1 = Math.ceil(cx + rx), y0 = Math.floor(cy - ry), y1 = Math.ceil(cy + ry), top = o.up ?? 1;
  S.map(x0, y0, x1, y1, (c, x, y) => { let d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (o.under && y > cy) d *= 1 + (y - cy) / ry * 0.35;
    if (d >= 1) return c; const t = (1 - d) * steps + (bayer(x, y) - 0.5) * (o.dither ?? 0.9), k = Math.floor(t + 0.001); return k <= 0 ? c : lift(c, Math.min(steps, k) * top); }); }
// the same thing cut by a mask: lit only where fn(x, y) is true (a shaft of light through a grating)
export function shaft(S, pts, steps, o = {}) { const im = new Img(W, H); im.poly(pts, 1);
  const bb = pts.reduce((a, p) => [Math.min(a[0], p[0]), Math.min(a[1], p[1]), Math.max(a[2], p[0]), Math.max(a[3], p[1])], [1e9, 1e9, -1e9, -1e9]);
  S.map(bb[0], bb[1], bb[2] + 1, bb[3] + 1, (c, x, y) => { if (!im.d[y * W + x]) return c; const t = o.fall ? o.fall(x, y) : 1; if (t <= 0) return c; const k = Math.floor(t * steps + (bayer(x, y) - 0.5) * 0.9); return k <= 0 ? c : (o.fn ? o.fn(c, k) : lift(c, k)); }); }
// shade: darken a rect (a cast shadow, the far dark)
export function darken(S, x0, y0, x1, y1, d = 1, o = {}) { S.map(x0, y0, x1, y1, (c, x, y) => (o.mask && !o.mask(x, y) ? c : cool(c, -d))); }
// vignette of the whole picture: step down the ramp near the edges so the middle holds the eye
export function vignette(S, amount = 2) { S.map(0, 0, W, H, (c, x, y) => { const dx = Math.abs(x - W / 2) / (W / 2), dy = Math.abs(y - H * 0.46) / (H * 0.62), d = Math.max(dx * 1.0, dy * 0.9, Math.hypot(dx, dy) * 0.78); const k = d > 0.94 ? amount : d > 0.8 ? amount - 1 : 0; return k > 0 && (d > 0.86 || bayer(x, y) < 0.5) ? cool(c, -k) : c; }); }

// ---- the bits
// a round arch opening: the dark inside (fn gives its colour), the voussoirs round it. cx centre, yb the springing line (the arch's straight sides run down to y1)
export function archHole(S, cx, yb, hw, y1, fill, o = {}) { const rise = o.rise ?? hw;
  for (let y = Math.floor(yb - rise - 2); y < y1; y++) for (let x = Math.floor(cx - hw - 1); x <= Math.ceil(cx + hw); x++) { const dx = x + 0.5 - cx; let inside;
    if (y >= yb) inside = Math.abs(dx) < hw; else { const e = (yb - y - 0.5) / rise, pointed = o.pointed ? Math.abs(dx) < hw * (1 - Math.pow(e, 1.7)) * (1 + 0.0) : Math.abs(dx) < hw * Math.sqrt(Math.max(0, 1 - e * e)); inside = pointed && e <= 1; }
    if (inside) S.px(x, y, fill(x, y)); } }
// the ring of stones round an arch (drawn after archHole): a band `t` wide, voussoirs alternating, the lit side to the upper right
export function archRing(S, cx, yb, hw, t, R, base, o = {}) { const rise = o.rise ?? hw, n = o.n ?? 11;
  for (let y = Math.floor(yb - rise - t - 2); y < yb + (o.legs ?? 0); y++) for (let x = Math.floor(cx - hw - t - 1); x <= Math.ceil(cx + hw + t); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - yb;
    let d0, d1; if (dy >= 0) { d0 = Math.abs(dx) - hw; d1 = d0 - t; } else { const e = -dy / rise, r0 = Math.hypot(dx, -dy * hw / rise), a = r0; d0 = a - hw; d1 = d0 - t; }
    if (d0 > 0 || d1 < -t * 2) continue; if (d0 < -t) continue;
    const ang = Math.atan2(-dy, dx), k = Math.floor(((ang + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / n)), lit = ang > 0.2 && ang < 2.0 || dx > 0 && dy > 0;
    let tn = base + (lit ? 1 : 0) + (k % 2 ? -1 : 0); if (d0 > -1.2) tn -= 1; if (d0 < -t + 1.2) tn += 0; if ((o.seam ?? true) && (((ang * 57.3) % (180 / n)) < 2.4)) tn = base - 2;
    S.px(x, y, idx(R, tn)); } }
// a column: shaft shaded in bands across its width (lit on the right), a capital and a base
export function column(S, cx, y0, y1, w, R, base, o = {}) { const x0 = Math.round(cx - w / 2), cap = o.cap ?? 8, bs = o.base ?? 9, flute = o.flute;
  for (let y = y0; y < y1; y++) for (let x = 0; x < w; x++) { const u = (x + 0.5) / w; let t = base + (u < 0.14 ? -1 : u < 0.34 ? 0 : u < 0.62 ? 1 : u < 0.84 ? 2 : u < 0.94 ? 1 : 0);
    if (flute && x % flute === flute - 1 && x > 1 && x < w - 2) t -= 1;
    if (o.rings && (y - y0) % o.rings === 0) t -= 1;
    S.px(x0 + x, y, idx(R, t)); }
  const mould = (ya, h, grow, tn) => { for (let j = 0; j < h; j++) for (let x = -grow; x < w + grow; x++) { const u = (x + grow) / (w + grow * 2); S.px(x0 + x, ya + j, idx(R, base + tn + (j === 0 ? 1 : 0) + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j === h - 1 ? 1 : 0))); } };
  if (cap) { mould(y0, 2, 2, 1); mould(y0 + 2, 2, 3, 0); mould(y0 + 4, cap - 4, 4, 1); }
  if (bs) { mould(y1 - bs, 2, 3, 1); mould(y1 - bs + 2, bs - 4, 4, 0); mould(y1 - 2, 2, 5, 0); } }
// a cask seen end-on: the head with its planks, an iron chime hoop, a stave ring
export function caskEnd(S, cx, cy, r, base, o = {}) { const R = o.R || Wd;
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue;
    const ang = Math.atan2(-dy, dx), lit = ang > -0.5 && ang < 2.4; let c;
    if (d > r - 1.3) c = idx(I, base + (lit ? 2 : 0)); else if (d > r - 3.2) c = idx(R, base + (lit ? 1 : -1)); else { const pl = Math.floor((dx + r) / 4); c = idx(R, base + (Math.abs(dx + r - pl * 4) < 0.9 ? -2 : lit && d > r * 0.5 ? 1 : 0) + (hash(pl, 1, o.seed || 0) < 0.2 ? -1 : 0)); }
    S.px(x, y, c); }
  S.px(Math.round(cx), Math.round(cy), idx(I, base - 1)); S.px(Math.round(cx + 1), Math.round(cy), idx(I, base + 1)); }
// a cask on its side seen from the front: staves banded, hoops, a crowned profile
export function caskSide(S, x0, y0, w, h, base, o = {}) { const R = o.R || Wd;
  for (let y = 0; y < h; y++) { const v = y / (h - 1), bulge = Math.round(Math.sin(v * Math.PI) * (o.bulge ?? 1.6));
    for (let x = -bulge; x < w + bulge; x++) { const u = (x + bulge) / (w + bulge * 2); const hoop = Math.abs(x - w * 0.18) < 1.2 || Math.abs(x - w * 0.82) < 1.2 || (w > 40 && Math.abs(x - w * 0.5) < 1.2) || Math.abs(x - 1) < 0.7 || Math.abs(x - w + 1) < 0.7;
      let t = base + (v < 0.12 ? 2 : v < 0.38 ? 1 : v < 0.7 ? 0 : v < 0.88 ? -1 : -2); if (u > 0.9) t -= 1; if (y > 0 && (y * 5 + 3) % 8 === 0) t -= 1;
      S.px(x0 + x, y0 + y, hoop ? idx(I, base - 1 + (v < 0.4 ? 2 : v < 0.7 ? 1 : 0)) : idx(R, t)); } } }
// a torch / cresset on the wall: a bracket, a basket, a standing flame (baked), and its pool
export function cresset(S, x, y, o = {}) { const sc = o.s ?? 1;
  for (let j = 0; j < 7 * sc; j++) { S.px(x, y + 6 + j, idx(I, 3)); S.px(x + 1, y + 6 + j, idx(I, 2)); }
  for (let j = 0; j < 5; j++) for (let i = -4 - Math.floor(j / 2); i <= 4 + Math.floor(j / 2); i++) S.px(x + i, y + j, idx(I, i > 1 ? 4 : i < -2 ? 1 : 2));
  for (let i = -5; i <= 5; i++) S.px(x + i, y - 1, idx(I, i > 0 ? 5 : 3));
  const fl = new Img(24, 34); flame(fl, 12, 34, o.h ?? 18); S.img.blit(fl, x - 12, y - 1 - 34); }
// a hanging chain
export function chain(S, x, y0, y1, R = I) { const im = new Img(5, y1 - y0 + 4); chainV(im, 2, 0, y1 - y0, R); S.img.blit(im, x - 2, y0); }
// water: reflect what is painted above `yw` down into the band [yw, y1), quieter and bluer, with ripple rows
export function water(S, yw, y1, o = {}) { const sd = o.seed ?? 3, src = new Uint32Array(S.img.d);
  for (let y = yw; y < y1; y++) { const dy = y - yw, sy = yw - 1 - Math.round(dy * (o.squash ?? 1)); const rip = Math.round(Math.sin(dy * 0.7 + sd) * (1 + dy / 24) + (hash(dy, sd, 2) < 0.2 ? 1 : 0));
    for (let x = 0; x < W; x++) { const sx = clamp(x + rip, 0, W - 1); const c = sy >= 0 ? src[sy * W + sx] : 0; let out;
      if (!(c >>> 24)) out = GL[0]; else { const w = where(c); const lum = w ? w[1] / (w[0].length - 1) : 0.3; out = GL[clamp(Math.round(lum * (o.gain ?? 3.2)) - (dy > 20 ? 1 : 0), 0, 3)]; }
      if (dy < 2) out = GL[Math.min(5, 3 + (hash(x >> 2, dy, sd) < 0.5 ? 1 : 0))]; S.px(x, y, out); }
    if (dy > 2 && hash(dy, sd, 5) < 0.3 && dy % 3 === 0) for (let x = Math.floor(hash(dy, 9, sd) * W); x < W; x += 31 + (dy % 7) * 9) for (let i = 0; i < 5 + (dy % 4); i++) S.px(x + i, y, GL[3 + (i % 3 === 0 ? 1 : 0)]); } }
// moss: a cluster hanging or lying on a surface
export function moss(S, x, y, w, len, seed = 1, up_ = false) { for (let i = 0; i < w; i++) { const l = Math.round(len * (0.4 + 0.6 * hash(i >> 1, seed, 3)) * Math.sin(((i + 0.5) / w) * Math.PI)); for (let j = 0; j < l; j++) S.px(x + i, up_ ? y - j : y + j, j === l - 1 ? Lf[2] : idx(Gr, 2 + (hash(i, j >> 1, seed) < 0.3 ? 1 : 0) - (j > l * 0.6 ? 1 : 0) + (i > w * 0.6 ? 1 : 0))); } }
// a hanging root: wanders down, thick at the top
export function root(S, x, y0, len, seed = 1, w0 = 2) { let x_ = x; for (let j = 0; j < len; j++) { if (hash(j, seed, 5) < 0.3) x_ += hash(j, seed, 9) < 0.5 ? -1 : 1; const w = j < len * 0.4 ? w0 : 1; for (let i = 0; i < w; i++) S.px(x_ + i, y0 + j, Wd[i ? 3 : 1 + (j % 5 === 0 ? 1 : 0)]); if (j % 9 === 6) { S.px(x_ + w, y0 + j, Wd[2]); S.px(x_ + w + 1, y0 + j + 1, Wd[1]); } } }
// a stone flag floor in a band: slabs with a lit upper edge, joints, a few chips
export function flags(S, y0, y1, R, base, o = {}) { const sd = o.seed ?? 5, bw = o.bw ?? 40, bh = o.bh ?? 9;
  for (let y = y0; y < y1; y++) { const r = Math.floor((y - y0) / bh), ry = (y - y0) % bh, f = 1 + (y - y0) / Math.max(1, y1 - y0);
    for (let x = 0; x < W; x++) { const off = (r * 17 + 9) % bw, bx = Math.floor((x + off) / Math.max(8, Math.round(bw * (0.8 + 0.4 * (r % 3) * 0.3)))), hv = hash(bx, r, sd);
      let t = base + (hv < 0.2 ? -1 : hv > 0.82 ? 1 : 0); if (ry === 0) t = base + 1; else if (ry === bh - 1) t = base - 1.5; if ((x + off) % Math.max(8, Math.round(bw * (0.8 + 0.4 * (r % 3) * 0.3))) === 0) t = base - 1.5; S.px(x, y, idx(R, t)); } } }
