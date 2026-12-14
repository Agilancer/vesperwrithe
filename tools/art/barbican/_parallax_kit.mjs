// Barbican parallax kit: strips of 512 that wrap left-right (every painter writes through the wrapping canvas Tx), a dusk sky, far walls and towers in the cold
// deep ramp (depth is VALUE: the further, the nearer the sky's own tone), silhouettes as masks with a moon rim on the right and top edges. Light from the upper right.
// The near layers reuse the large objects' painters (merlons, slits, corbels, doorway frames) with the same geometry, a little under life size (doorway >= 68).
import { Img, hash, bayer } from '../px.mjs';
import { ENV as E } from '../palette.mjs';
import { St, Dp, Ir, Wd, Bk, Ea, Fl, Gd, Cp, Sk, Mi, Wx, Mo, Cl, cl, at, lit, vnoise } from './_bgobj_kit.mjs';
export * from './_bgobj_kit.mjs';
export { bayer };
export const W = 512;
export class Tx extends Img {
  constructor(h) { super(W, h); }
  px(x, y, c) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.d[y * W + x] = c; return this; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.d[y * W + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function' ? c : null;
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.px(x, y, f ? f(x, y) : c); } return this; }
  fill(x0, y0, x1, y1, fn) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = fn(x, y); if (c) this.px(x, y, c); } return this; }
}
// periodic value noise over the 512 wrap: scale must divide 512
export const tn = (x, scale, seed = 0, y = 0) => { const n = W / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = hash(((xi % n) + n) % n, y, seed), b = hash((((xi + 1) % n) + n) % n, y, seed); return a + (b - a) * s; };
export const fb = (x, seed = 0, y = 0) => (tn(x, 128, seed, y) * 0.5 + tn(x, 32, seed + 3, y) * 0.3 + tn(x, 8, seed + 7, y) * 0.2);

// ---- sky -------------------------------------------------------------------------------------------------------------------------------
export function sky(T, H, o = {}) { const t0 = o.top ?? 0.6, t1 = o.bot ?? 5.2, pw = o.pow ?? 1, y1 = o.y1 ?? H, R = o.R ?? Sk;
  for (let y = 0; y < H; y++) { const q = Math.min(1, y / y1), v = t0 + (t1 - t0) * Math.pow(q, pw), k = Math.floor(v), fr = v - k; for (let x = 0; x < W; x++) T.px(x, y, at(R, k + (fr > bayer(x, y) ? 1 : 0))); } }
export function moon(T, cx, cy, r, o = {}) { const halo = o.halo ?? r * 2.6;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), c = T.get(x, y); if (!(c >>> 24)) continue; if (d > r && d < halo) { const q = 1 - (d - r) / (halo - r), k = Math.floor(q * 2.4 + (bayer(x, y) - 0.5) * 0.9); if (k > 0) T.px(x, y, lit(c, k)); } }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d <= r) { const sh = (x - y * 0.4) / r; let t = 2.4 + sh * 0.9 - d / r * 0.5; const cr = [[-r * 0.3, -r * 0.2, r * 0.22], [r * 0.2, r * 0.35, r * 0.17], [-r * 0.1, r * 0.5, r * 0.13]].some(([a, b, c]) => Math.hypot(x - a, y - b) < c); if (cr) t -= 0.9; T.px(cx + x, cy + y, at(Mo, t)); } } }
// stars: 2 x 2 chips (a few with a cross), none under y1 / over structures
export function stars(T, y0, y1, n, seed = 1, o = {}) { for (let i = 0; i < n; i++) { const x = Math.floor(hash(i, 1, seed) * W), y = y0 + Math.floor(hash(i, 2, seed) * (y1 - y0)); const c = T.get(x, y); if (o.onlySky && !(c >>> 24)) {} const R = hash(i, 3, seed) > 0.7 ? Mo[0] : Sk[7]; if (o.alpha || (c >>> 24)) { T.px(x, y, R); T.px(x + 1, y, R); T.px(x, y + 1, R); T.px(x + 1, y + 1, R); if (hash(i, 4, seed) > 0.8) { T.px(x - 1, y, Sk[6]); T.px(x + 2, y, Sk[6]); } } } }
// a banded cloud: a flat-bottomed ridge of dusk cloud, `thick` tall, lit on the upper right
export function cloudBand(T, y, thick, o = {}) { const R = o.R ?? Cl, sd = o.seed ?? 3, b = o.base ?? 2.2;
  for (let x = 0; x < W; x++) { const h = Math.round(thick * (0.25 + 0.75 * fb(x, sd))), top = y - h; for (let yy = top; yy < y; yy++) { const t = (yy - top) / Math.max(1, h), c = T.get(x, yy); if (!(c >>> 24) && !o.alpha) continue; const lt = b + (1 - t) * 1.2 - t * 0.4 + (tn(x, 16, sd + 1) - 0.5); const k = Math.floor(lt + (bayer(x, yy) - 0.5) * 0.6 + 0.5); T.px(x, yy, at(R, k)); } } }

// ---- far masonry -----------------------------------------------------------------------------------------------------------------------
// far wall tone: faint courses ch apart, joints bw apart (half-lapped), a lit top row and a lit right edge on every mass (o.rim), a sink at the foot
export function farColor(x, y, y1, o) { const R = o.R ?? Dp, b = o.base ?? 3.4, ch = o.ch ?? 12, bw = (o.bw ?? 24) <= 24 ? 16 : 32, row = Math.floor((y1 - 1 - y) / ch), ry = (y1 - 1 - y) - row * ch, off = ((row * 11) % bw), lx = (((x + off) % bw) + bw) % bw;
  let t = b + (fb(x, o.seed ?? 2, row) - 0.5) * (o.vary ?? 0.9); if (ry === 0) t -= o.line ?? 0.9; else if (lx === 0 && o.joints !== false) t -= 0.6; else if (ry === ch - 1) t += 0.4; return at(R, t); }
export function farWall(T, x0, x1, y0, y1, o = {}) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { let c = farColor(x, y, y1, o); if (o.rim !== false) { if (y === y0) c = lit(c, 1); if (!(x0 <= 0 && x1 >= W)) { if (x >= x1 - 1) c = lit(c, 1); else if (x === x0) c = lit(c, -1); } } if (o.fog && y > y1 - o.fog) c = lit(c, -1); T.px(x, y, c); } }
// a merlon line on a far wall: lit caps; width/height a touch under life
export function farMerlons(T, x0, x1, y, o = {}) { const mw = o.mw ?? 18, cw = o.cw ?? 11, mh = o.mh ?? 13, R = o.R ?? Dp, b = o.base ?? 3.4;
  for (let x = x0 + (o.off ?? 0); x < x1; x += mw + cw) for (let i = 0; i < mw; i++) for (let j = 0; j < mh; j++) { let t = b + (j === 0 ? 1 : 0) + (i >= mw - 1 ? 1 : i === 0 ? -0.8 : 0) + (j === 6 ? -0.6 : 0); T.px(x + i, y - mh + j, at(R, t)); } }
// a slab tower between x0 and x1 rising from yb to ytop, with a parapet course and a merlon row; slits in rows
export function slab(T, x0, x1, ytop, yb, o = {}) { const R = o.R ?? Dp, b = o.base ?? 3.4; farWall(T, x0, x1, ytop, yb, { R, base: b, seed: o.seed ?? 5, ch: o.ch ?? 12, bw: o.bw ?? 22 });
  for (let x = x0 - 2; x < x1 + 2; x++) for (let j = 0; j < 4; j++) T.px(x, ytop + j, at(R, b + (j === 0 ? 1.4 : j === 3 ? -1.3 : 0.2) + (x >= x1 + 1 ? 0.6 : 0)));
  farMerlons(T, x0 - 1, x1 + 1, ytop, { R, base: b + 0.1, mw: o.mw ?? 14, cw: o.cw ?? 9, mh: o.mh ?? 11, off: 2 });
  for (const [sx, sy, sh] of o.slits ?? []) farSlit(T, sx, sy, sh ?? 24, { R, lit: false }); }
export function farSlit(T, cx, yb, h, o = {}) { for (let y = yb - h; y < yb; y++) for (let x = cx - 2; x <= cx + 1; x++) T.px(x, y, o.lit ? at(Gd, 2.8 - (y - yb + h) / h * 0.4) : at(Dp, x === cx - 2 ? 0 : 0.4)); for (let x = cx - 3; x <= cx + 2; x++) { T.px(x, yb - h - 1, at(o.R ?? Dp, 4.6)); } T.px(cx + 2, yb - 1, at(Dp, 4)); }
// a far drum: cylinder shading in 3 bands; crown a little wider
export function drum(T, cx, r, ytop, yb, o = {}) { const R = o.R ?? Dp, b = o.base ?? 3.2; for (let y = ytop; y < yb; y++) for (let x = cx - r; x < cx + r; x++) { const u = (x + 0.5 - cx) / r, ch = o.ch ?? 12, row = Math.floor((yb - 1 - y) / ch), ry = yb - 1 - y - row * ch; let t = b + Math.round((u * 1.5 - 0.3) * 2) / 2 + (ry === 0 ? -0.8 : 0) + (fb(x, 4, row) - 0.5) * 0.6; if (Math.abs(u) > 0.62 && ry === 0) t += 0.3; T.px(x, y, at(R, t)); }
  for (let x = cx - r - 3; x < cx + r + 3; x++) for (let j = 0; j < 4; j++) T.px(x, ytop + j, at(R, b + (j === 0 ? 1.4 : j === 3 ? -1.4 : 0.2) + (x > cx + r * 0.4 ? 0.7 : 0)));
  farMerlons(T, cx - r - 2, cx + r + 2, ytop, { R, base: b, mw: 13, cw: 9, mh: 11, off: 1 }); }
// a pennant on a pole (tiny): cloth in the carpet ramp, flying left
export function farPennant(T, x, ytop, len = 14, hgt = 7, o = {}) { for (let y = ytop; y < ytop + (o.pole ?? 36); y++) T.px(x, y, at(Wd, 1.4)); for (let i = 1; i <= len; i++) { const wv = Math.round(Math.sin(i * 0.5 + (o.ph ?? 0)) * 1.2), hh = Math.round(hgt * (1 - i / len * 0.7)); for (let j = 0; j < hh; j++) T.px(x - i, ytop + 2 + wv + j, at(o.R ?? Cp, (o.base ?? 1.8) + (j === 0 ? 0.7 : 0))); } }
// a lamp pane: warm, dim (never a flame): w x h of gold with a dark bar
export function pane(T, x, y, w, h, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Gd, (o.t ?? 2.6) - j / h * 0.8 + (i === (w >> 1) && w > 3 ? -1.2 : 0))); }
// banded smoke: a column of soft grey stepped puffs rising, drifting right; lit on the upper right
export function smoke(T, x, y, h, o = {}) { const R = o.R ?? Cl, sd = o.seed ?? 1; for (let j = 0; j < h; j++) { const q = j / h, rw = 3 + q * 12, cx = x + q * (o.drift ?? 16) + Math.sin(j * 0.2 + sd) * 3; for (let i = -rw; i < rw; i++) { const t = 1 - Math.abs(i) / rw; if (t * (1 - q * 0.6) < 0.35 + (hash(i >> 1, j >> 1, sd) - 0.5) * 0.3) continue; const c = T.get(cx + i, y - j); if (!(c >>> 24) && !o.alpha) continue; T.px(cx + i, y - j, at(R, (o.base ?? 1.6) + (i > rw * 0.3 ? 0.9 : i < -rw * 0.4 ? -0.6 : 0.1) + q * 0.4)); } } }
// water: a dark band with horizontal dashes of pale glints
export function water(T, y0, y1, o = {}) { for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const q = (y - y0) / Math.max(1, y1 - y0), g = ((x * 3 + y * 17) % 61) < 6 && ((y - y0) % 4 === 1); T.px(x, y, at(o.R ?? Dp, (o.base ?? 1.6) - q * 0.4 + (g ? (o.glint ?? 1.5) : 0))); } }
// a lamp glint on the water: a short stack of 2 px dashes below x
export function glint(T, x, y, n = 4, c = Gd) { for (let k = 0; k < n; k++) { const w = 6 - k; for (let i = 0; i < w; i++) T.px(x - (w >> 1) + i, y + k * 3, at(c, 2 - k * 0.3)); } }
// a mist band: lifts what lies under it by a dithered step or two (value, not blur)
export function mist(T, y0, y1, o = {}) { const k = o.k ?? 2; for (let y = y0; y < y1; y++) { const q = 1 - Math.abs((y - (y0 + y1) / 2) / ((y1 - y0) / 2)); for (let x = 0; x < W; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const v = q * k * (0.6 + fb(x, o.seed ?? 4, y >> 3) * 0.8), s = Math.floor(v + bayer(x, y) * 0.9); if (s > 0) T.px(x, y, lit(c, s)); } } }
// the dark foot: sink the last n rows
export function foot(T, n = 8, d = 1) { for (let y = T.h - n; y < T.h; y++) for (let x = 0; x < W; x++) { const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, -(((y - (T.h - n)) / n) > 0.5 ? d + 0.4 : d))); } }
// a stack of arrow slits in a wall
export const slitRows = (T, xs, ys, h = 22, o = {}) => { for (const y of ys) for (const x of xs) farSlit(T, x, y, h, o); };

// ---- silhouettes: a wrapping mask coloured in one pass: a dark mass with a cold rim on its right and top edges --------------------------------
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  // a thick line from a to b, w wide
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  merlons(x0, x1, y, mw = 20, cw = 12, mh = 14, off = 0) { for (let x = x0 + off; x < x1; x += mw + cw) this.rect(x, y - mh, x + mw, y); }
  paint(T, o = {}) { const base = o.base ?? Dp[0], base2 = o.base2 ?? Dp[1], rim = o.rim ?? St[3], rimTop = o.rimTop ?? St[4];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { if (!this.m[y * W + x]) continue; const R = !this.get(x + 1, y), U = !this.get(x, y - 1), R2 = !this.get(x + 2, y); let c = (x + y) % 9 === 0 && false ? base2 : base; if (this.m[y * W + x] === 2) c = base2; else if (this.m[y * W + x] === 3) c = o.base3 ?? base2; if (U) c = rimTop; else if (R) c = rim; else if (R2 && o.rim2 !== false) c = St[1]; T.px(x, y, c); } }
}
export const silTx = (H, fn, o = {}) => { const T = new Tx(H), S = new Sil(H), post = fn(S, T, H); S.paint(T, o); if (typeof post === 'function') post(T, H, S); return T; };
