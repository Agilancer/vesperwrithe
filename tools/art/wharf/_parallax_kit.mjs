// The Drowned Wharf parallax kit: strips of 512 that wrap left-right (the Cv canvas wraps every write), a cold river-night sky (moon, a few stars, level
// stratus, low river mist), the wharf's architecture painted with the bgobj kit on transparent layers, each layer FOGGED toward the night's own blue (depth is
// VALUE: far = darker, cooler, closer to the sky), a wet moon rim on what meets the sky, still water at the foot that mirrors what stands over it in level broken
// dashes. Buildings stay near life size (storey 84..88, doorways 60..72 tall, never under 56), only dimmer; far lights are dim warm panes painted AFTER the fog.
// Silhouettes are masks coloured in up to three depth values (far lighter, near darker) with a cold rim on top and right edges, over alpha sky, standing in water.
import * as K from './_bgobj_kit.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, cl, hash, lit, pn, Dp, St, Cd, Sk, Mi, Wt, Mo, Ir, Bk, Ea, Wd, Lf, Sl, Rb, Hl, bayer, mix } = K;
export const W = 512;
export const Tx = (h) => new Cv(W, h, true);
export const fb = (x, seed = 0, y = 0) => pn(x, 128, seed, y) * 0.5 + pn(x, 32, seed + 3, y) * 0.3 + pn(x, 8, seed + 7, y) * 0.2;

// ---- sky ------------------------------------------------------------------------------------------------------------------------------------------------------------
// a night sky banded in the sky ramp (dithered between bands: sky is where dither belongs), level stratus, a moon with a two-step halo, sparse stars, low river mist
export function sky(T, H, o = {}) { const t0 = o.top ?? 0.9, t1 = o.bot ?? 4.3, y1 = o.y1 ?? H * 0.82;
  for (let y = 0; y < H; y++) { const q = Math.min(1, y / y1), v = t0 + (t1 - t0) * Math.pow(q, o.pow ?? 1.15), k = Math.floor(v), fr = v - k; const L = [16, 32][(y >> 1) & 1]; for (let x = 0; x < W; x++) { const up = fr > 0.6 && (y & 1) === 0 && hash(Math.floor((((x + (y * 29) % L) % W) + W) % W / L), y, 31) < (fr - 0.6) / 0.4 * 0.9; T.px(x, y, at(Sk, k + (up ? 1 : 0))); } }   /* flat bands, level wisps (no checker) */
  if (o.stars) stars(T, 2, o.stars[0], o.stars[1] ?? 24, o.ss ?? 2);
  /* no moon baked into a strip: the room hangs its own, once */
  for (const c of o.clouds ?? []) stratus(T, ...c, o.moon);
  for (const m of o.mist ?? []) mistBand(T, ...m); }
export function moon(T, cx, cy, r) { const halo = r * 2.4;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), c = T.get(x, y); if (!(c >>> 24) || d <= r || d >= halo) continue; const q = 1 - (d - r) / (halo - r), k = q > 0.72 ? 2 : q > 0.38 ? 1 : 0; if (k > 0) T.px(x, y, lit(c, k)); }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.hypot(x + 0.5, y + 0.5) > r) continue; const sh = (x - y * 0.5) / r; let t = 1.4 + sh * 1.1; if ([[-0.35, -0.25, 0.26], [0.22, 0.38, 0.2], [-0.1, 0.5, 0.14]].some(([a, b, c]) => Math.hypot(x / r - a, y / r - b) < c)) t -= 0.8; T.px(cx + x, cy + y, at(Mo, t)); } }
export function stars(T, y0, y1, n, seed = 1) { for (let i = 0; i < n; i++) { const x = Math.floor(hash(i, 1, seed) * W), y = y0 + Math.floor(hash(i, 2, seed) * (y1 - y0)); if (!(T.get(x, y) >>> 24)) continue;
    if (hash(i, 3, seed) > 0.8) { T.px(x, y, Mo[1]); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) T.px(x + dx, y + dy, Sk[6]); } else { T.px(x, y, Sk[6]); T.px(x + 1, y, Sk[5]); } } }
// a level bank of stratus: flat bottom at y, a ragged top up to `thick`, cloud tones, the edge toward the moon lit
export function stratus(T, y, thick, seed = 3, x0 = 0, len = W, mo) { for (let i = 0; i < len; i++) { const x = x0 + i, e = Math.min(i, len - i) / 18, h = Math.round(thick * Math.min(1, e) * (0.35 + 0.65 * fb(x, seed))); if (h < 1) continue;
    for (let j = 0; j < h; j++) { const yy = y - j; T.px(x, yy, j === h - 1 ? Cd[2] : j === 0 ? Cd[0] : at(Cd, 1 + (pn(x, 16, seed + 2) > 0.6 ? 0.6 : 0))); } } }
// a level band of river mist over everything already painted in [y - thick, y]: values lifted a step, dithered at the band's soft top only (haze)
export function mistBand(T, y, thick, seed = 4, k = 1) { for (let yy = y - thick; yy < y + 2; yy++) { const q = (yy - (y - thick)) / thick; for (let x = 0; x < W; x++) { const c = T.get(x, yy); if (!(c >>> 24)) continue; const top = y - thick + Math.round((fb(x, seed) - 0.5) * thick * 0.6);
      if (yy < top) continue; const s = yy - top < 3 ? ((yy & 1) === 0 && hash(Math.floor((((x + (yy * 23) % 16) % W) + W) % W / 16), yy, 43) < 0.5 ? 1 : 0) : 1;   /* its top drawn out in level wisps */ if (!s) continue; T.px(x, yy, lit(c, k)); } } }
// lift what lies in a band by up to k dithered steps (a mist between two depths)
export function haze(T, y0, y1, k = 1, seed = 4) { for (let y = y0; y < y1; y++) { const q = 1 - Math.abs((y - (y0 + y1) / 2) / ((y1 - y0) / 2)); for (let x = 0; x < W; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const v = q * k * (0.6 + fb(x, seed, y >> 3) * 0.8), f = v - Math.floor(v), L = [16, 32][(y >> 1) & 1], s = Math.floor(v) + (f > 0.55 && (y & 1) === 0 && hash(Math.floor((((x + (y * 23) % L) % W) + W) % W / L), y, seed) < (f - 0.55) / 0.45 * 0.9 ? 1 : 0); /* whole steps, level wisps */ if (s > 0) T.px(x, y, lit(c, s)); } } }

// ---- depth: fog a painted layer toward the night's blue, snapping to the master ramps -------------------------------------------------------------------------------------
const SET = []; for (const R of [Dp, St, Cd, Sk, Mi, Wt, Ir, Bk, Ea]) for (const c of R) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); const nearest = (c) => { let r = NN.get(c); if (r) return r; const R = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R) ** 2 * 0.8 + (b - G) ** 2 + (d - B) ** 2 * 0.9; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export const FOG = Cd[1];
export function fog(T, t, target = FOG) { const cache = new Map(); for (let y = 0; y < T.h; y++) for (let x = 0; x < W; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; let r = cache.get(c); if (r === undefined) { r = nearest(mix(c, target, t) | 0xff000000); cache.set(c, r); } T.px(x, y, r); } }
// lay a transparent layer over another (recording what is architecture in mask M)
export function comp(T, B, M) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) { T.d[i] = B.d[i]; if (M) M[i] = 1; } }
// the moon rim on what meets the sky in a layer: a cold line on tops (2 px thick or more), a dimmer cold edge on right faces
export function rimSky(B, top = Cd[3], right = Cd[2]) { const out = []; for (let y = 0; y < B.h; y++) for (let x = 0; x < W; x++) { if (!B.a(x, y)) continue; if (!B.a(x, y - 1) && B.a(x, y + 1)) out.push([x, y, top]); else if (!B.a(x + 1, y) && B.a(x - 1, y) && B.a(x, y - 1)) out.push([x, y, right]); } for (const [x, y, c] of out) B.px(x, y, c); }
// a dim lantern-lit pane (far light), painted after the fog: warm, two values, the glazing bar kept
export function ember(T, x, y, w = 6, h = 9, o = {}) { const dim = o.dim ?? 0.6; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Wd, (j > h * 0.55 ? 3 : 2.2) - dim)); if (w >= 5) for (let j = 0; j < h; j++) T.px(x + (w >> 1), y + j, Dp[1]); if (h >= 14) T.hline(x, x + w - 1, y + Math.round(h * 0.45), Dp[1]); }
// a window in a strip, its pane lit after the fog when `lit`
export const pwin = (B, cx, y0, w = 24, h = 32, o = {}) => { K.window(B, cx, y0, w, h, { shutter: o.shutter }); if (o.lit) B.L.push((T) => ember(T, Math.round(cx - w / 2), y0, w, h, { dim: o.dim })); };

// build a strip: the sky, then each layer far to near on its own transparent canvas (fogged by t, rimmed where it meets the sky), then still water that mirrors
// what stands over it; layers: { t, fn(B, H, T), rim?, rimT?, rimR? } | { water: { y, ... } } | { mist: [y, thick, seed, k] } | { haze: [y0, y1, k] }
export const strip = (H, so, layers) => () => { const T = Tx(H), M = new Uint8Array(W * H); sky(T, H, so);
  for (const Lr of layers) {
    if (Lr.water) { const w = Lr.water; K.water(T, 0, W, w.y, H, { moonX: -999, ...w }); K.reflect(T, 0, W, w.y, Math.min(H - w.y, w.depth ?? 60), { mask: (x, y) => y >= 0 && M[y * W + (((x % W) + W) % W)], seed: w.seed ?? 7 }); if (w.fn) w.fn(T, H); continue; }
    if (Lr.mist) { mistBand(T, ...Lr.mist); continue; }
    if (Lr.haze) { haze(T, ...Lr.haze); continue; }
    const B = Tx(H); B.L = []; Lr.fn(B, H, T); if (Lr.t && !globalThis.__NOFOG) fog(B, Lr.t, Lr.target ?? FOG); if (Lr.rim !== false) rimSky(B, Lr.rimT ?? (Lr.t > 0.4 ? Cd[2] : Cd[3]), Lr.rimR ?? (Lr.t > 0.4 ? Cd[1] : Cd[2])); comp(T, B, M); for (const f of B.L) f(T); }
  return T; };

// ---- silhouettes: wrapping masks coloured in depth values with a cold moon rim on top and right edges (value 9 = a thin line: no rim) -----------------------------------
export const SILPAL = { 1: [Dp[1], Cd[3], Cd[2]], 2: [Dp[2], Cd[3], Cd[2]], 3: [Dp[3], Cd[3], Cd[2]], 4: [Sk[4], Cd[2], 0], 5: [Dp[0], Cd[2], Cd[1]], 9: [Dp[1], 0, 0], 8: [Dp[2], 0, 0], 7: [Dp[3], 0, 0] };
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  ring(cx, cy, r0, r1, v = 1, a0 = -Math.PI, a1 = Math.PI) { for (let y = Math.floor(cy - r1); y <= Math.ceil(cy + r1); y++) for (let x = Math.floor(cx - r1); x <= Math.ceil(cx + r1); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx); if (d >= r0 && d < r1 && a >= a0 && a <= a1) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  line(x0, y0, x1, y1, v = 9) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) + 1; for (let i = 0; i <= n; i++) { const t = i / n; this.set(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), v); } }
  cat(x0, y0, x1, y1, sag, v = 9, w = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); for (let i = 0; i <= n; i++) { const t = i / n; for (let j = 0; j < w; j++) this.set(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t + 4 * sag * t * (1 - t)) + j, v); } }
  paint(T, pal = SILPAL) { for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; const P = pal[v] ?? pal[1]; let c = P[0];
      if (P[1] && !this.get(x, y - 1) && this.get(x, y + 1)) c = P[1]; else if (P[2] && !this.get(x + 1, y) && this.get(x - 1, y) && this.get(x, y - 1)) c = P[2]; T.px(x, y, c); } }
}
// a silhouette strip: alpha above; fn(S, T, H) draws the masks (and may return a late pass that paints dim panes); o.water = { y } puts an opaque still-water foot under it
export const silTx = (H, fn, o = {}) => () => { const T = Tx(H), S = new Sil(H), post = fn(S, T, H); S.paint(T, o.pal ?? SILPAL);
  if (o.water) { const y = o.water.y; K.water(T, 0, W, y, H, { moonX: -999, glint: 0.06, ...o.water }); K.reflect(T, 0, W, y, H - y, { mask: (x, yy) => S.get(x, yy) > 0, seed: o.water.seed ?? 5 }); }
  if (typeof post === 'function') post(T, H, S); return T; };
// THE GREAT WHEEL as a silhouette mask, the same design as K.gwWheel: drum, twelve spokes, felloes and tyre with the chain groove over the top (value vg),
// the nave and its ratchet teeth (vg); o.chain = the y the hauling chain hangs down to from both sides
export function gwSil(S, cx, cy, R, o = {}) { const { ty, rIn, hub, rat, drum } = K.gwR(R), v = o.v ?? 2, vg = o.vg ?? 5, n = K.GW.teeth;
  S.ell(cx, cy, drum, drum, v);
  for (let i = 0; i < K.GW.n; i++) { const a = K.gwAng(i), w = Math.max(3, Math.round(R * 0.055)); S.seg(cx + Math.cos(a) * rat, cy + Math.sin(a) * rat, cx + Math.cos(a) * (rIn + 1), cy + Math.sin(a) * (rIn + 1), w, v); }
  S.ring(cx, cy, rIn, R, v); S.ring(cx, cy, R - ty + 1.5, R - 1.5, vg, -Math.PI, 0);
  // the ratchet ring: a dark disc with its teeth shallow and only a step off the drum, so far off it reads as a toothed ring, never a saw blade
  const r1 = rat - Math.max(2, (rat - hub) * 0.25), vt = o.vt ?? v + 1; for (let t = 0; t < n; t++) { const a0 = t / n * Math.PI * 2 - Math.PI, a1 = (t + 1) / n * Math.PI * 2 - Math.PI; S.poly([[cx + Math.cos(a0) * r1, cy + Math.sin(a0) * r1], [cx + Math.cos(a1) * rat, cy + Math.sin(a1) * rat], [cx + Math.cos(a1) * r1, cy + Math.sin(a1) * r1]], vt); }
  S.ell(cx, cy, r1, r1, vg);
  S.ell(cx, cy, hub * 0.5, hub * 0.5, v);
  if (o.chain) for (const x of [cx - R + 3, cx + R - 4]) S.rect(x - 1, cy, x + 1, o.chain, vg); }

