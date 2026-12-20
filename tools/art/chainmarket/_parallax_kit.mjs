// Chainmarket parallax kit: strips of 512 that wrap left-right (the Cv canvas wraps every write), a dusk sky, the market quarter's far architecture (the bgobj
// painters with a darkening `d`, depth is VALUE: the farther, the nearer the sky's own tone), and silhouettes as masks with a cold moon rim on right and top edges.
// Buildings stay at Straker's scale (a doorway 72 x 42, a storey 92 / 84), only dimmer; lit panes are dim, never a flame.
import * as K from './_bgobj_parts.mjs';
import { shell } from './_bgobj_a.mjs';
import { bayer } from '../px.mjs';
export * from './_bgobj_parts.mjs';
export { bayer };
export const W = 512;
export const Tx = (h) => new K.Cv(W, h, true);
const { at, lit, hash, Sk, Cd, Dp, St, Mo, Gd, Wd, Ir, Wx, Cv, ashlar, wall, belt, doorway, win, crowGable, chimney, parapet, hipRoof, slateBand, quoins, plinth, slab, cornice, lsc, LS } = K;

// periodic value noise over the 512 wrap; scale must divide 512
export const tn = (x, scale, seed = 0, y = 0) => { const n = W / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = hash(((xi % n) + n) % n, y, seed), b = hash((((xi + 1) % n) + n) % n, y, seed); return a + (b - a) * s; };
export const fb = (x, seed = 0, y = 0) => tn(x, 128, seed, y) * 0.5 + tn(x, 32, seed + 3, y) * 0.3 + tn(x, 8, seed + 7, y) * 0.2;

// ---- sky ---------------------------------------------------------------------------------------------------------------------
export function sky(T, H, o = {}) { const t0 = o.top ?? 0.8, t1 = o.bot ?? 5.0, pw = o.pow ?? 1, y1 = o.y1 ?? H * 0.78;
  for (let y = 0; y < H; y++) { const q = Math.min(1, y / y1), v = t0 + (t1 - t0) * Math.pow(q, pw), k = Math.floor(v), fr = v - k; const L = [16, 32][(y >> 1) & 1]; for (let x = 0; x < W; x++) { const up = fr > 0.6 && (y & 1) === 0 && hash(Math.floor((((x + (y * 29) % L) % W) + W) % W / L), y, 31) < (fr - 0.6) / 0.4 * 0.9; T.px(x, y, at(Sk, k + (up ? 1 : 0))); } } }   // flat bands, level wisps at their edges (no checker)
export function moon(T, cx, cy, r) { const halo = r * 2.4;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), c = T.get(x, y); if (!(c >>> 24)) continue; if (d > r && d < halo) { const q = 1 - (d - r) / (halo - r), k = q > 0.72 ? 2 : q > 0.38 ? 1 : 0; if (k > 0) T.px(x, y, lit(c, k)); } }   // the halo in two flat rings
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d <= r) { const sh = (x - y * 0.4) / r; let t = 1.7 + sh * 0.7 - (d / r) * 0.4; const cr = [[-r * 0.3, -r * 0.2, r * 0.22], [r * 0.2, r * 0.35, r * 0.17]].some(([a, b, c]) => Math.hypot(x - a, y - b) < c); if (cr) t -= 0.8; T.px(cx + x, cy + y, at(Mo, t)); } } }
export function stars(T, y0, y1, n, seed = 1) { for (let i = 0; i < n; i++) { const x = Math.floor(hash(i, 1, seed) * W), y = y0 + Math.floor(hash(i, 2, seed) * (y1 - y0)); const R = hash(i, 3, seed) > 0.7 ? Mo : Sk; const c = hash(i, 3, seed) > 0.7 ? Mo[0] : Sk[7]; if (!(T.get(x, y) >>> 24)) continue; T.px(x, y, c); T.px(x + 1, y, c); T.px(x, y + 1, c); T.px(x + 1, y + 1, c); } }
// a banded cloud: a flat-bottomed ridge of dusk cloud, `thick` tall, lit on the upper right; only over what is already painted (sky) unless o.alpha
export function cloudBand(T, y, thick, o = {}) { const sd = o.seed ?? 3, b = o.base ?? 2;
  for (let x = 0; x < W; x++) { const h = Math.round(thick * (0.25 + 0.75 * fb(x, sd))), top = y - h; for (let yy = top; yy < y; yy++) { const t = (yy - top) / Math.max(1, h); if (!o.alpha && !(T.get(x, yy) >>> 24)) continue; const lt = b + (1 - t) * 1.2 - t * 0.4 + (tn(x, 16, sd + 1) - 0.5); T.px(x, yy, at(Cd, Math.floor(lt + 0.5))); } } }   // flat steps
// a mist band: lifts what lies under it by a dithered step or two (value, not blur)
export function haze(T, y0, y1, o = {}) { const k = o.k ?? 1.6; for (let y = y0; y < y1; y++) { const q = 1 - Math.abs((y - (y0 + y1) / 2) / ((y1 - y0) / 2)); for (let x = 0; x < W; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const v = q * k * (0.6 + fb(x, o.seed ?? 4, y >> 3) * 0.8), f = v - Math.floor(v), L = [16, 32][(y >> 1) & 1], s = Math.floor(v) + (f > 0.55 && (y & 1) === 0 && hash(Math.floor((((x + (y * 23) % L) % W) + W) % W / L), y, o.seed ?? 4) < (f - 0.55) / 0.45 * 0.9 ? 1 : 0); if (s > 0) T.px(x, y, lit(c, s)); } } }   // whole steps, level wisps (no checker)
export function foot(T, n = 8, d = 1) { for (let y = T.h - n; y < T.h; y++) for (let x = 0; x < W; x++) { const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, -(((y - (T.h - n)) / n) > 0.5 ? d + 0.4 : d))); } }
// darken everything painted inside a box by d ramp steps (a layer's depth tone, or a cast shadow)
export const tone = (T, x0, y0, x1, y1, d) => T.map(x0, y0, x1, y1, (c) => lit(c, -d));
export const dusk = (T, H, o = {}) => { sky(T, H, o); if (o.cloud) cloudBand(T, o.cloud, o.ct ?? 22, { seed: o.cs ?? 3, base: o.cb ?? 2 }); if (o.stars) stars(T, 2, o.stars, 22, o.ss ?? 2); if (o.moon) moon(T, o.moon[0], o.moon[1], o.moon[2] ?? 9); };

// ---- far architecture (the bgobj painters, dimmed by d; every piece at life size) -----------------------------------------------
// a limestone front: ground storey (92) and n-1 upper storeys (84) from yb, windows in rows, optional door, a roof kind. o: x0 x1 yb d n roof steps ph h door doorHead lit[] bars[] shut chim
export function bldg(T, o) { const { x0, x1, yb } = o, d = o.d ?? 1.4, n = o.n ?? 2, sd = o.seed ?? 3, g = 92; wall(T, x0, x1, yb - g, yb, { ref: yb, seed: sd, d }); belt(T, x0, x1, yb - g - 4, 4, d);
  const fl = [yb - g - 4]; for (let i = 1; i < n; i++) { const t2 = yb - g - 4 - 80 * i - 4 * (i - 1); wall(T, x0, x1, t2, fl[i - 1], { ref: yb, seed: sd + i, d }); belt(T, x0, x1, t2 - 3, 3, d); fl.push(t2 - 3); } const top = fl[fl.length - 1], w = x1 - x0, xc = (x0 + x1) / 2;
  let apex = top;
  if (o.chim) { const cx = o.chim[0], rise = o.chim[1]; chimney(T, cx, top - rise - (o.roof === 'crow' ? 24 : (o.h ?? 30)), rise + 60, { w: 14, d }); }
  if (o.roof === 'crow' || !o.roof) apex = crowGable(T, x0 + 1, x1 - 1, top, o.steps ?? Math.max(2, Math.floor(w / 36)), { ref: yb, sh: 9, d });
  else if (o.roof === 'hip') { hipRoof(T, x0, x1, top, o.h ?? 36, { d }); apex = top - (o.h ?? 36); }
  else if (o.roof === 'parapet') { parapet(T, x0, x1, top, o.ph ?? 14, { ref: yb, d }); apex = top - (o.ph ?? 14) - 4; }
  if (o.door != null) { const hv = sd % 4, hd = o.doorHead ?? (hv === 0 || hv === 2 ? 'seg' : 'flat'); doorway(T, o.door, yb, { d, stoop: false, head: hd, R: hv === 3 && !o.doorHead ? 'wood' : undefined, rise: hv === 2 ? 12 : 8, vous: 5 + (sd % 3) * 2 }); }
  const dr = o.door != null ? [o.door - 28 - 4, o.door + 28 + 4] : [1e9, 1e9];
  // upper windows
  const ws = o.wins ?? Math.max(1, Math.floor((w - 20) / 52)); for (let s = 1; s < n; s++) for (let i = 0; i < ws; i++) { const cx = Math.round(x0 + (w / ws) * (i + 0.5)); const k = (i + s * 2 + (o.wo ?? 0)) % 5; win(T, cx, fl[s - 1] - 40 - 34, 26, 34, { d: d - 0.4, far: true, lit: (o.lit ?? []).includes(k), ld: 1.5, bars: (o.bars ?? [0, 1, 2, 4]).includes(k), shut: o.shut ? 'closed' : undefined, lintel: false }); }
  // ground windows
  if (o.gw !== false) { const gws = o.gwins ?? Math.max(0, Math.floor((w - 20) / 70)); for (let i = 0; i < gws; i++) { const cx = Math.round(x0 + (w / gws) * (i + 0.5)); if (cx + 22 > dr[0] && cx - 22 < dr[1]) continue; win(T, cx, yb - 76, 26, 36, { d: d - 0.4, bars: true, far: true, lit: (o.glit ?? []).includes(i), ld: 1.5 }); } }
  plinth(T, x0, x1, yb, 7, o.door != null ? [dr] : [], { d });
  return { top, apex, fl }; }
// a dim lamp: a 3 x 4 patch of warm glass on a bracket stub (far lights are dim, never a flame)
export const PIT = [72, 58, 66, 60, 70, 58, 68, 60];
export const bays = (pw) => { let c = 0; return PIT.map((p) => { const o = { pc: c, bc: c + p / 2, bw: p - pw }; c += p; return o; }); };
export const dot = (T, x, y, o = {}) => { for (let j = 0; j < (o.h ?? 4); j++) for (let i = 0; i < (o.w ?? 3); i++) T.px(x + i, y + j, at(Gd, (o.t ?? 1.4) + (j === 0 ? 0.3 : 0))); };
// an arch-headed opening cut in a mass with a dark void (round head), cx centre, yb floor
export function archOpen(T, cx, yb, w, h, o = {}) { const hw = w / 2, spring = yb - (h - hw); for (let y = yb - h; y < yb; y++) for (let x = cx - hw; x < cx + hw; x++) { const dy = spring - y; if (dy > 0 && Math.hypot(x + 0.5 - cx, dy) > hw) continue; T.px(x, y, at(Dp, 0.3 + (yb - y) / h * 0.5 + (x > cx + hw - 4 ? 0.5 : 0))); }
  for (let x = Math.floor(cx - hw - 6); x < cx + hw + 6; x++) for (let y = yb - h - 8; y < spring; y++) { const dx = x + 0.5 - cx, dy = spring - y, r = Math.hypot(dx, dy); if (r > hw && r <= hw + 6) { const ang = Math.atan2(dy, dx), seam = Math.abs(ang * 9 / Math.PI - Math.round(ang * 9 / Math.PI)) < 0.1; T.px(x, y, lsc(3.8 - (o.d ?? 0) - (seam ? 1.4 : 0) - (r < hw + 1.5 ? 1 : 0) + (dx > 0 ? 0.4 : 0), (Math.round(ang * 9 / Math.PI) & 1))); } } }

// ---- silhouettes: a wrapping mask coloured in one pass: a dark mass with a cold moon rim on its right and top edges -----------------------
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  // a crow-stepped gable mass: base y, left x, width w, n steps of sh
  crow(x0, w, yb, yTop, n, sh = 9, v = 1) { const half = w / 2, xc = x0 + half, sw = Math.floor((half - 4) / n); for (let x = x0; x < x0 + w; x++) { const dx = Math.abs(x + 0.5 - xc), k = Math.min(n, Math.max(0, Math.floor((half - dx) / sw))); for (let y = yTop - sh * k; y < yb; y++) this.set(x, y, v); } }
  // a catenary of dots between two points sagging `sag`, drawn 1 px thick
  cat(x0, y0, x1, y1, sag, w = 1, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); for (let i = 0; i <= n; i++) { const t = i / n; for (let j = 0; j < w; j++) this.set(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * sag * t * (1 - t) + j, v); } }
  paint(T, o = {}) { const base = o.base ?? St[1], base2 = o.base2 ?? Dp[2], rimT = o.rimT ?? Cd[4], rimR = o.rimR ?? Cd[3];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; let c = v === 2 ? base2 : v === 3 ? Dp[1] : base; if (!this.get(x, y - 1)) c = rimT; else if (!this.get(x + 1, y)) c = rimR; T.px(x, y, c); } }
}
export const silTx = (H, fn, o = {}) => { const T = Tx(H), S = new Sil(H), post = fn(S, T, H); S.paint(T, o); if (typeof post === 'function') post(T, H, S); return T; };
// a flat haze for the strips that stand against the room's own night: lifts what is painted by whole steps toward the band's middle, its edges
// drawn out in level wisps (no checker to shimmer as the strip slides)
export function flatHaze(T, y0, y1, o = {}) { const k = o.k ?? 1.2, sd = o.seed ?? 4;
  for (let y = y0; y < y1; y++) { const q = 1 - Math.abs((y - (y0 + y1) / 2) / ((y1 - y0) / 2)), L = [16, 32][(y >> 1) & 1];
    for (let x = 0; x < W; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const v = q * k, s = Math.floor(v), fr = v - s;
      const up = fr > 0.55 && (y & 1) === 0 && hash(Math.floor((((x + (y * 31) % L) % W) + W) % W / L), y, sd) < (fr - 0.55) / 0.45 * 0.9, d = s + (up ? 1 : 0); if (d > 0) T.px(x, y, lit(c, d)); } } }
