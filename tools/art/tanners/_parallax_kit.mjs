// Tanners' Steps parallax kit: strips 512 wide that wrap left-right (every Cv write wraps), a moonlit dusk sky (the master `sky` ramp, a cold moon upper right,
// banks of boiler steam rather than smoke), the Steps painted with the bgobj kit layer by layer and each layer FOGGED toward the sky's own tone row by row (depth is
// VALUE: the higher and farther the terrace, the nearer the sky), with a moon rim on its tops and right edges. Far terraces use doorways 60..64 (never under 56);
// the nearest layer keeps the game's 72 x 42. Far lights (a pane, a lantern, a firebox) are dim and painted AFTER the fog. Silhouettes are wrapping masks in three
// depth values with a cold rim, alpha sky above an opaque foot.
import * as K from './_bgobj_kit.mjs';
import { mix, bayer } from '../px.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, hash, St, Ls, Dp, Ea, Bk, Ir, Sk, Cd, Mi, Mo, Wd, Hl, Fs, Cp, Gl, Po, CPo, Rb, Fc, Gb, Lm, Gr, Cu, Vg, Gd, Lt, Fl } = K;
export const W = 512;

// periodic value noise over the 512 wrap (scale must divide 512)
export const pn = (x, scale, seed = 0, y = 0) => { const n = W / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = hash(((xi % n) + n) % n, y, seed), b = hash((((xi + 1) % n) + n) % n, y, seed); return a + (b - a) * s; };
export const fb = (x, seed = 0, y = 0) => pn(x, 128, seed, y) * 0.5 + pn(x, 32, seed + 3, y) * 0.3 + pn(x, 8, seed + 7, y) * 0.2;

// ---- sky ---------------------------------------------------------------------------------------------------------------------------------------------------------
const skyV = (y, H, o) => { const t0 = o.top ?? 0.9, t1 = o.bot ?? 4.3, y1 = o.y1 ?? H * 0.85, q = Math.min(1, y / y1); return t0 + (t1 - t0) * Math.pow(q, o.pow ?? 1.1); };
export const skyTone = (y, H, o = {}) => { const v = skyV(y, H, o), k = Math.floor(v); return mix(Sk[Math.min(7, k)], Sk[Math.min(7, k + 1)], v - k); };
export function sky(T, H, o = {}) { for (let y = 0; y < H; y++) { const v = skyV(y, H, o), k = Math.floor(v), fr = v - k; const L = [16, 32][(y >> 1) & 1]; for (let x = 0; x < W; x++) { const up = fr > 0.6 && (y & 1) === 0 && hash(Math.floor((((x + (y * 29) % L) % W) + W) % W / L), y, 31) < (fr - 0.6) / 0.4 * 0.9; T.px(x, y, at(Sk, k + (up ? 1 : 0))); } }   /* flat bands, level wisps (no checker) */
  if (o.stars) for (let i = 0; i < o.stars; i++) { const x = Math.floor(hash(i, 1, 5) * W), y = 2 + Math.floor(hash(i, 2, 5) * (o.starsY ?? 50)); T.rect(x, y, 2, hash(i, 3, 5) > 0.6 ? 2 : 1, Sk[6]); }
  for (const [y, th, sd, base] of o.clouds || []) cloudBand(T, y, th, sd, base); /* no moon baked into a strip: the room hangs its own, once */ }
// a flat-bottomed bank of cloud: ragged top by noise, three flat tones, the lit tone on the upper right of each swell
export function cloudBand(T, y, th, sd = 3, base = 1.2) { for (let x = 0; x < W; x++) { const h = Math.round(th * (0.2 + 0.8 * fb(x, sd))), top = y - h; for (let yy = top; yy < y; yy++) { const t = (yy - top) / Math.max(1, h), lt = base + (1 - t) * 1.3 + (pn(x, 16, sd + 1) - 0.5) * 0.9; T.px(x, yy, at(Cd, Math.floor(lt + 0.5)));   /* flat steps */ } } }
export function moon(T, cx, cy, r) { const halo = r * 2.4;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r && d < halo) { const q = 1 - (d - r) / (halo - r), k = q > 0.72 ? 2 : q > 0.38 ? 1 : 0; if (k > 0) { const c = T.get(x, y); for (const R of [Sk, Cd]) { const i = R.indexOf(c); if (i >= 0) { T.px(x, y, R[Math.min(R.length - 1, i + k)]); break; } } } } }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.hypot(x + 0.5, y + 0.5) > r) continue; const sh = (x - y * 0.4) / r; let t = 1.0 + sh * 0.6; if ([[r * 0.25, r * 0.35, r * 0.22], [-r * 0.2, -r * 0.4, r * 0.18], [-r * 0.5, r * 0.15, r * 0.13]].some(([a, b, c]) => Math.hypot(x - a, y - b) < c)) t -= 0.9; T.px(cx + x, cy + y, at(Mo, t)); } }

// ---- depth: fog a layer toward the sky tone of each row, snapped to the master ramps; then the moon's rim on its tops and right edges (itself fogged) -------------
const SET = []; for (const R of [St, Ls, Dp, Ea, Bk, Ir, Sk, Cd, Mi, Wd, Hl, Fs.slice(0, 4), Cp.slice(0, 3), Gl.slice(0, 3), Po.slice(0, 3), Rb, Fc.slice(0, 4), Gb.slice(0, 3), Lm.slice(0, 3), Gr.slice(0, 4), Cu.slice(0, 2), Vg.slice(0, 2)]) for (const c of R) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); export const nearest = (c) => { let r = NN.get(c); if (r) return r; const R = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R) ** 2 * 0.3 + (b - G) ** 2 * 0.59 + (d - B) ** 2 * 0.11 + Math.abs((a - R) - (d - B)) * 0; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export const HAZE = mix(Cd[2], Cd[3], 0.75);
export function fog(B, t, H, so) { const cache = new Map(); for (let y = 0; y < H; y++) { const tone = so.fogTo ?? HAZE, key0 = y >> 3; for (let x = 0; x < W; x++) { const c = B.d[y * W + x]; if (!(c >>> 24)) continue; const key = c + ':' + key0; let r = cache.get(key); if (r === undefined) { r = nearest(mix(c, tone, t) | 0xff000000); cache.set(key, r); } B.d[y * W + x] = r; } } }
export function rimL(B, t, H, so) { const src = new Uint32Array(B.d); const A = (x, y) => (y >= 0 && y < H ? src[y * W + (((x % W) + W) % W)] >>> 24 : 0);
  for (let y = 0; y < H; y++) { const tn = so.fogTo ?? HAZE, rc = nearest(mix(St[5], tn, Math.min(0.75, t * 0.75)) | 0xff000000), rr = nearest(mix(St[4], tn, Math.min(0.75, t * 0.85)) | 0xff000000);
    for (let x = 0; x < W; x++) { if (!A(x, y)) continue; if (!A(x, y - 1)) B.d[y * W + x] = rc; else if (!A(x + 1, y)) B.d[y * W + x] = rr; } } }
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// a strip: the sky (or an interior's back wall: so.interior = fn(T, H)), then layers: ctx.layer(t, fn) paints fn(B, H) on a clear layer, fogs it by t, rims it, lays it over
export const strip = (H, so, fn) => () => { const T = new Cv(W, H, true); if (so.interior) so.interior(T, H); else sky(T, H, so);
  const ctx = { H, T, so, layer(t, f, o = {}) { const B = new Cv(W, H, true); f(B, H); if (t > 0 && !globalThis.__NOFOG) fog(B, t, H, so); if (o.rim !== false && !so.interior) rimL(B, t, H, so); comp(T, B); for (const l of B.L) l(T); T.flames.push(...B.flames); T.doors.push(...B.doors); return B; } };
  fn(ctx, H, T); if (so.foot !== false) foot(T, so.ft ?? 5); return so.shift ? rotate(T, so.shift) : T; };
// turn a torus strip so that column `sh` becomes column 0 (lossless; puts the wrap point in a calm stretch of wall)
export function rotate(T, sh) { const O = new Cv(W, T.h, true); for (let y = 0; y < T.h; y++) for (let x = 0; x < W; x++) O.d[y * W + x] = T.d[y * W + (((x + sh) % W) + W) % W]; O.flames = T.flames.map(([x, y]) => [(((x - sh) % W) + W) % W, y]); O.doors = T.doors; return O; }
// darken the last rows a step: the strip's foot sits on the floor line
export function foot(T, n = 5) { for (let y = T.h - n; y < T.h; y++) for (let x = 0; x < W; x++) { const c = T.get(x, y); if (c >>> 24 && (y - (T.h - n)) / n > 0.4) T.px(x, y, K.lit(c, -1)); } }
// the lane at the foot of a strip: worn setts in rows 5 tall (lit tops), a dye stain in the joints where the gutter runs, h tall
export function lane(T, h = 6, o = {}) { const sd = o.seed ?? 5, H = T.h; for (let x = 0; x < W; x++) { for (let y = H - h; y < H; y++) { const r = (y - (H - h)) >> 2, ry = (y - (H - h)) % 4, xs = (x + r * 4) & 511, s = xs >> 3, lx = xs & 7;
      let c = y === H - h ? Ls[4] : ry === 0 || lx === 0 ? Ls[1] : at(Ls, 2.6 + (hash(s, y >> 2, sd) > 0.7 ? 0.6 : 0) - (y > H - 3 ? 0.8 : 0)); if ((ry === 0 || lx === 0) && y > H - h && pn(x, 32, sd + 2) > 0.62) c = o.dye ?? Cp[0]; T.px(x, y, c); } } }
// a dim warm pane painted after the fog (far light): two values and a glazing cross when big enough
export function ember(T, x, y, w = 6, h = 9, o = {}) { const d = o.dim ?? 0.6; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Wd, (j > h * 0.55 ? 3 : 2.2) - d)); if (w >= 8) { for (let j = 0; j < h; j++) T.px(x + (w >> 1), y + j, Dp[1]); T.hline(x, x + w - 1, y + (h >> 1), Dp[1]); } else if (w >= 5) for (let j = 0; j < h; j++) T.px(x + (w >> 1), y + j, Dp[1]); }
// a window for a far strip with its light laid after the fog when lit
export const pwin = (B, cx, y0, w, h, o = {}) => { K.win(B, cx, y0, w, h, { kind: o.lit ? 'dark' : o.kind ?? 'dark', stone: o.stone }); if (o.lit) B.L.push((T) => ember(T, Math.round(cx - w / 2), y0 + 1, w, h - 2, { dim: o.dim ?? 0.4 })); };

// ---- silhouettes: a wrapping mask coloured in one pass; depth values 2 far (lighter), 1 middle, 3 nearest (darkest); a cold rim on a top or right edge that borders
// the sky or a farther value; S.lights are dim panes laid after
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); this.lights = []; }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  cat(x0, y0, x1, y1, sag, w = 1, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); for (let i = 0; i <= n; i++) { const t = i / n; for (let j = 0; j < w; j++) this.set(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * sag * t * (1 - t) + j, v); } }
  // a flight seen side-on as a stepped edge from (xa, ya) up to (xb, yb), filled down to `base`
  steps(xa, ya, xb, yb, rise, base, v = 1) { const n = Math.max(1, Math.round((ya - yb) / rise)), go = (xb - xa) / n; for (let i = 0; i < n; i++) { const x0 = xa + go * i, x1 = xa + go * (i + 1), ty = ya - (ya - yb) * (i + 1) / n; this.rect(Math.min(x0, x1), ty, Math.max(x0, x1), base, v); } }
  paint(T, o = {}) { const B = { 1: o.base ?? Dp[1], 2: o.base2 ?? Dp[2], 3: o.base3 ?? Dp[0], 4: o.base4 ?? Dp[3] }, RT = { 1: St[3], 2: St[3], 3: St[2], 4: St[4] }, RR = { 1: St[2], 2: Dp[4], 3: St[1], 4: St[3] }, rank = { 0: -1, 4: 0, 2: 1, 1: 2, 3: 3 };
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; let c = B[v]; if (rank[this.get(x, y - 1)] < rank[v]) c = o.rimT ?? RT[v]; else if (rank[this.get(x + 1, y)] < rank[v]) c = o.rimR ?? RR[v]; T.px(x, y, c); } }
}
export const silStrip = (H, fn, o = {}) => () => { const T = new Cv(W, H, true), S = new Sil(H), post = fn(S, T, H); S.paint(T, o); for (const l of S.lights) l(T); if (typeof post === 'function') post(T, H, S); return o.shift ? rotate(T, o.shift) : T; };
// a dim warm pane on a silhouette (two values), laid after the mask
export const slit = (S, x, y, w = 3, h = 5) => S.lights.push((T) => { T.rect(x, y, w, h, Wd[2]); T.rect(x, y + (h >> 1) + 1, w, h - (h >> 1) - 1, Wd[1]); });
