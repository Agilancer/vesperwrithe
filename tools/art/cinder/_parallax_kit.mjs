// Cinder Quarter parallax kit: strips of 512 that wrap left-right (the Cv canvas wraps every write), a smoked dusk sky, the quarter's far architecture painted with the
// bgobj kit and then FOGGED toward the sky's own smoke tone (depth is VALUE: the farther the layer, the nearer the sky), silhouettes as masks with a cold moon rim on top and
// right edges. Buildings stay near life size (storey 88, doorways 68..72 tall), only dimmer; far lights are dim embers painted AFTER the fog, never a flame.
import * as K from './_bgobj_kit.mjs';
import { mix, bayer } from '../px.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, cl, hash, lit, Dp, Ea, Bk, Ir, St, Cd, Sk, Wd, Mi, Mo, Fl, Hl, Cp } = K;
export const W = 512;
// the wavering edge of a haze or mist step: two incommensurate waves periodic in the 512 wrap (no scallop row, no noise)
export const hz = (x, sd) => 0.16 * Math.sin((x / W) * Math.PI * 6 + sd) + 0.12 * Math.sin((x / W) * Math.PI * 14 + 2.1 * sd);
export const Tx = (h) => new Cv(W, h, true);

// periodic value noise over the 512 wrap (scale must divide 512)
export const pn = (x, scale, seed = 0, y = 0) => { const n = W / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = hash(((xi % n) + n) % n, y, seed), b = hash((((xi + 1) % n) + n) % n, y, seed); return a + (b - a) * s; };
export const fb = (x, seed = 0, y = 0) => pn(x, 128, seed, y) * 0.5 + pn(x, 32, seed + 3, y) * 0.3 + pn(x, 8, seed + 7, y) * 0.2;

// ---- sky ------------------------------------------------------------------------------------------------------------------------------------------------------
export function sky(T, H, o = {}) { const t0 = o.top ?? 1.0, t1 = o.bot ?? 4.2, y1 = o.y1 ?? H * 0.8;
  for (let y = 0; y < H; y++) { const Y = y - (y & 1), q = Math.min(1, Y / y1), v = t0 + (t1 - t0) * Math.pow(q, o.pow ?? 1), k = Math.floor(v), fr = v - k; for (let x = 0; x < W; x++) { const up = fr > 0.5 + 0.36 * Math.sin((x / W) * Math.PI * 4 + k * 1.7) * Math.sin((x / W) * Math.PI * 2 + k * 0.6); T.px(x, y, at(Sk, k + (up ? 1 : 0))); } }   // flat bands, level wisps (no checker)
  if (o.smoke) for (const [y, th, sd] of o.smoke) smokeBand(T, y, th, { seed: sd }); if (o.moon) moon(T, o.moon[0], o.moon[1], o.moon[2] ?? 9); if (o.stars) stars(T, 2, o.stars, 26, o.ss ?? 2); }
export function moon(T, cx, cy, r) { const halo = r * 2.3;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), c = T.get(x, y); if (!(c >>> 24)) continue; if (d > r && d < halo) { const q = 1 - (d - r) / (halo - r), k = q > 0.72 ? 2 : q > 0.38 ? 1 : 0;   /* the halo in two flat rings */ if (k > 0) T.px(x, y, lit(c, k)); } }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.hypot(x + 0.5, y + 0.5) > r) continue; const sh = (x - y * 0.4) / r; let t = 0.9 + sh * 0.6; if ([[-r * 0.3, -r * 0.2, r * 0.22], [r * 0.2, r * 0.35, r * 0.17]].some(([a, b, c]) => Math.hypot(x - a, y - b) < c)) t -= 0.7; T.px(cx + x, cy + y, at(Mo, t)); } }
export function stars(T, y0, y1, n, seed = 1) { for (let i = 0; i < n; i++) { const x = Math.floor(hash(i, 1, seed) * W), y = y0 + Math.floor(hash(i, 2, seed) * (y1 - y0)); if (!(T.get(x, y) >>> 24)) continue; for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) T.px(x + dx, y + dy, Sk[6]); } }
// a flat-bottomed ridge of smoke, `thick` tall, ash-violet in three flat tones (dither only at the tone edges: haze)
export function smokeBand(T, y, thick, o = {}) { const sd = o.seed ?? 3, R = o.R ?? Cd, b = o.base ?? 1;
  for (let x = 0; x < W; x++) { const h = Math.round(thick * (0.25 + 0.75 * fb(x, sd))), top = y - h; for (let yy = top; yy < y; yy++) { const t = (yy - top) / Math.max(1, h), lt = b + (1 - t) * 1.3 - t * 0.2 + (pn(x, 16, sd + 1) - 0.5) * 0.8; if (!o.alpha && !(T.get(x, yy) >>> 24)) continue; T.px(x, yy, at(R, Math.floor(lt + 0.5))); } } }
// lift what lies under a band by a dithered step (mist, value not blur)
export function haze(T, y0, y1, o = {}) { const k = o.k ?? 1.2; for (let y = y0; y < y1; y++) { const q = 1 - Math.abs(((y - (y & 1)) - (y0 + y1) / 2) / ((y1 - y0) / 2)); for (let x = 0; x < W; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const s = Math.floor(q * k + 0.3 + hz(x, (o.seed ?? 4) * 1.3)); if (s > 0) T.px(x, y, lit(c, s)); } } }   // whole steps, level wisps (no checker)

// ---- depth: fog a painted layer toward a smoke tone, snapping to the master ramps ------------------------------------------------------------------------------------
const SET = []; for (const R of [Dp, Ir, St, Cd, Sk]) for (const c of R) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); const nearest = (c) => { let r = NN.get(c); if (r) return r; const R = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R) ** 2 + (b - G) ** 2 + (d - B) ** 2; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export function fog(T, t, target = Cd[2], x0 = 0, y0 = 0, x1 = W, y1 = T.h) { const cache = new Map(); for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; let r = cache.get(c); if (r === undefined) { r = nearest(mix(c, target, t) | 0xff000000); cache.set(c, r); } T.px(x, y, r); } }
// lay a transparent layer over the sky
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// a dim ember pane (far light): warm, small, two values; a mullion cross when it is big enough
export function ember(T, x, y, w = 6, h = 9, o = {}) { const dim = o.dim ?? 0.5; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Wd, (j > h * 0.55 ? 2.9 : 2.0) - dim)); if (w >= 9) { for (let j = 0; j < h; j++) T.px(x + (w >> 1), y + j, Dp[1]); T.hline(x, x + w - 1, y + (h >> 1) - 1, Dp[1]); } else if (w >= 5) for (let j = 0; j < h; j++) T.px(x + (w >> 1), y + j, Dp[1]); }
// a far furnace mouth glow: a dull red-brown inside and one ember group (kept dim)
export function glowMouth(T, cx, yb, w = 30, h = 36) { const hw = w / 2, spring = yb - (h - hw); for (let y = yb - h; y < yb; y++) for (let x = Math.round(cx - hw); x < cx + hw; x++) { const dy = spring - y; if (dy > 0 && Math.hypot(x + 0.5 - cx, dy) > hw) continue; const q = (yb - y) / h; T.px(x, y, at(Cp, 0.1 + (q < 0.4 ? (0.4 - q) * 2.2 : 0))); } T.rect(Math.round(cx - 4), yb - 5, 5, 2, at(Fl, 1)); T.rect(Math.round(cx + 3), yb - 9, 3, 2, at(Fl, 0)); T.rect(Math.round(cx - 7), yb - 11, 2, 2, at(Fl, 0)); }
// build a strip: the sky, then the architecture on a transparent layer B (fogged by `t` toward `target`), then B over the sky, then its lights (B.L) and a moon rim
export const strip = (H, so, fo, fn) => () => { const T = Tx(H); sky(T, H, so); const B = Tx(H); B.L = []; fn(B, H, T); T.doors = B.doors; if (fo.t && !globalThis.__NOFOG) fog(B, fo.t, fo.target ?? Cd[3]); if (fo.rim !== false) { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!B.a(x, y)) continue; if (!B.a(x, y - 1)) B.px(x, y, St[4]); else if (!B.a(x + 1, y)) B.px(x, y, Cd[4]); } } comp(T, B); for (const f of B.L) f(T); if (fo.foot !== false) foot(T, fo.ft ?? 7); return T; };
export const pwin = (B, cx, y0, w, h, o = {}) => { K.win(B, cx, y0, w, h, { kind: o.kind ?? 'bars', soot: o.soot }); if (o.lit) B.L.push((T) => ember(T, Math.round(cx - w / 2) + 1, y0 + 1, w - 2, h - 2, { dim: o.dim })); };
export function foot(T, n = 7) { for (let y = T.h - n; y < T.h; y++) for (let x = 0; x < W; x++) { const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, -(((y - (T.h - n)) / n) > 0.5 ? 1 : 0.6))); } }
// ground: ash and clinker along the foot of a strip, h tall (fills what is not painted)
export function ground(T, h, o = {}) { const sd = o.seed ?? 5; for (let x = 0; x < W; x++) { const hh = h + Math.round(pn(x, 16, sd) * 4 - 2); for (let y = T.h - hh; y < T.h; y++) { const t = (y - (T.h - hh)) / hh; T.px(x, y, y === T.h - hh ? Bk[4] : at(Bk, 2.6 - t * 1.6 - (hash(x >> 2, y >> 1, sd) > 0.8 ? 0.6 : 0))); } } }

// ---- silhouettes: a wrapping mask coloured in one pass: a dark mass with a cold moon rim on its top and right edges ------------------------------------------------------
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  // a catenary / sagging line (a chain or a cable)
  cat(x0, y0, x1, y1, sag, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); for (let i = 0; i <= n; i++) { const t = i / n; for (let j = 0; j < w; j++) this.set(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * sag * t * (1 - t) + j, v); } }
  paint(T, o = {}) { const base = o.base ?? Dp[1], base2 = o.base2 ?? Dp[2], base3 = o.base3 ?? Dp[0], rimT = o.rimT ?? Cd[3], rimR = o.rimR ?? Cd[2];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; let c = v === 2 ? base2 : v === 3 ? base3 : base; if (!this.get(x, y - 1)) c = rimT; else if (!this.get(x + 1, y)) c = rimR; T.px(x, y, c); } }
}
export const silTx = (H, fn, o = {}) => () => { const T = Tx(H), S = new Sil(H), post = fn(S, T, H); S.paint(T, o); if (typeof post === 'function') post(T, H, S); return T; };
