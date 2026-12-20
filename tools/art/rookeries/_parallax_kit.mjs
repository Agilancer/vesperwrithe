// Rookeries parallax kit: strips of 512 that wrap left-right (every Cv write wraps), a dusk sky of the master `sky` ramp with a low large moon upper right, the slum painted with the
// bgobj kit and then FOGGED toward the sky's own tone row by row (depth is VALUE: the farther the layer, the nearer the sky), silhouettes as wrapping masks with a moon rim on
// tops and right edges. Far buildings use the `far` metrics (storey 84 / 70, windows 22 x 28, doorway 70 x 40: a little smaller than life, never under 68). Far lights are dim, painted AFTER the fog.
import * as K from './_bgobj_kit.mjs';
import { mix, bayer } from '../px.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, hash, Bk, St, Dp, Wd, Ir, Ea, Hl, Sk, Cd, Ms, Lf, Gm, Rg, Gr, Rp, FAM } = K;
export const W = 512;

// periodic value noise over the 512 wrap (scale must divide 512)
export const pn = (x, scale, seed = 0, y = 0) => { const n = W / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = hash(((xi % n) + n) % n, y, seed), b = hash((((xi + 1) % n) + n) % n, y, seed); return a + (b - a) * s; };
export const fb = (x, seed = 0, y = 0) => pn(x, 128, seed, y) * 0.5 + pn(x, 32, seed + 3, y) * 0.3 + pn(x, 8, seed + 7, y) * 0.2;

// ---- sky ----------------------------------------------------------------------------------------------------------------------------------------------------------
const skyV = (y, H, o) => { const t0 = o.top ?? 1.0, t1 = o.bot ?? 4.4, y1 = o.y1 ?? H * 0.85, q = Math.min(1, y / y1); return t0 + (t1 - t0) * Math.pow(q, o.pow ?? 1); };
export const skyTone = (y, H, o = {}) => { const v = skyV(y, H, o), k = Math.floor(v); return mix(Sk[Math.min(7, k)], Sk[Math.min(7, k + 1)], v - k); };
export function sky(T, H, o = {}) { for (let y = 0; y < H; y++) { const v = skyV(y, H, o), k = Math.floor(v), fr = v - k; const L = [16, 32][(y >> 1) & 1]; for (let x = 0; x < W; x++) { const up = fr > 0.6 && (y & 1) === 0 && hash(Math.floor((((x + (y * 29) % L) % W) + W) % W / L), y, 31) < (fr - 0.6) / 0.4 * 0.9; T.px(x, y, at(Sk, k + (up ? 1 : 0))); } }   /* flat bands, level wisps (no checker) */
  for (const [y, th, sd, base] of o.clouds || []) cloudBand(T, y, th, sd, base);
  /* no moon baked into a strip: the room hangs its own, once */ if (o.stars) for (let i = 0; i < o.stars; i++) { const x = Math.floor(hash(i, 1, 5) * W), y = 2 + Math.floor(hash(i, 2, 5) * (o.starsY ?? 60)); T.rect(x, y, 2, 2, Sk[6]); } }
// a flat-bottomed bank of cloud or smoke: tops ragged by noise, three flat tones, the lit tone on the upper right side
export function cloudBand(T, y, th, sd = 3, base = 1.2) { for (let x = 0; x < W; x++) { const h = Math.round(th * (0.2 + 0.8 * fb(x, sd))), top = y - h; for (let yy = top; yy < y; yy++) { const t = (yy - top) / Math.max(1, h), lt = base + (1 - t) * 1.2 + (pn(x, 16, sd + 1) - 0.5) * 0.9; T.px(x, yy, at(Cd, Math.floor(lt + 0.5)));   /* flat steps */ } } }
export function moon(T, cx, cy, r) { const halo = r * 2.3;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r && d < halo) { const q = 1 - (d - r) / (halo - r), k = q > 0.72 ? 2 : q > 0.38 ? 1 : 0; if (k > 0) { const c = T.get(x, y); for (let i = 0; i < Sk.length; i++) if (Sk[i] === c) { T.px(x, y, Sk[Math.min(7, i + k)]); break; } } } }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.hypot(x + 0.5, y + 0.5) > r) continue; const sh = (x - y * 0.4) / r; let t = 1.0 + sh * 0.6; if ([[r * 0.25, r * 0.4, r * 0.2], [-r * 0.1, -r * 0.45, r * 0.16], [-r * 0.5, r * 0.1, r * 0.12]].some(([a, b, c]) => Math.hypot(x - a, y - b) < c)) t -= 0.9; T.px(cx + x, cy + y, at(K.Mo, t)); } }

// ---- depth: fog a painted layer toward the sky tone of each row, snapped to the master ramps ------------------------------------------------------------------------
const SET = []; for (const R of [St, Dp, Bk, Ir, Ea.slice(0, 4), Sk, Cd, Ms, Hl, Gm.slice(0, 2), Rg.slice(0, 3)]) for (const c of R) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); const nearest = (c) => { let r = NN.get(c); if (r) return r; const R = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R) ** 2 + (b - G) ** 2 + (d - B) ** 2; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export function fog(B, t, H, so) { const cache = new Map(); const tone = so.fogTo ?? skyTone(H * 0.7, H, so); for (let y = 0; y < H; y++) { for (let x = 0; x < W; x++) { const c = B.d[y * W + x]; if (!(c >>> 24)) continue; const key = c; let r = cache.get(key); if (r === undefined) { r = nearest(mix(c, tone, t) | 0xff000000); cache.set(key, r); } B.d[y * W + x] = r; } } }
// the moon's rim on tops and right edges of a fogged layer (itself fogged: far rims are faint)
export function rim(B, t, H, so) { const src = new Uint32Array(B.d); const A = (x, y) => y >= 0 && y < H ? src[y * W + (((x % W) + W) % W)] >>> 24 : 0;
  for (let y = 0; y < H; y++) { const tn = skyTone(y, H, so), rc = nearest(mix(St[5], tn, Math.min(0.85, t * 1.05)) | 0xff000000), rr = nearest(mix(St[4], tn, Math.min(0.85, t * 1.05)) | 0xff000000);
    for (let x = 0; x < W; x++) { if (!A(x, y)) continue; if (!A(x, y - 1)) B.d[y * W + x] = rc; else if (!A(x + 1, y)) B.d[y * W + x] = rr; } } }
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// a strip: the sky, then layers: ctx.layer(t, fn) paints fn(B, H) on a clear layer, fogs it by t, rims it and lays it over what is there
export const strip = (H, so, fn) => () => { const T = new Cv(W, H, true); sky(T, H, so);
  const ctx = { H, T, so, layer(t, f, o = {}) { const B = new Cv(W, H, true); f(B, H); for (const d of B.doors) { const m = K.measureDoor(B, d); m.cx = d.cx; m.yb = d.yb; (T.meas = T.meas || []).push(m); } if (t > 0 && !globalThis.__NOFOG) fog(B, t, H, so); if (o.rim !== false) rim(B, t, H, so); comp(T, B); for (const l of B.L) l(T); return B; } };
  fn(ctx, H, T); return T; };

// ---- ground and smoke ---------------------------------------------------------------------------------------------------------------------------------------------
// gutter-mud along the foot of a strip, h tall, with 2 px puddle sheens in short runs
export function ground(T, h, o = {}) { const sd = o.seed ?? 5, H = T.h; for (let x = 0; x < W; x++) { const hh = h + Math.round(pn(x, 16, sd) * 3 - 1.5); for (let y = H - hh; y < H; y++) { const t = (y - (H - hh)) / hh; T.px(x, y, y === H - hh ? Ea[3] : at(Ea, 2.4 - t * 1.4)); } }
  for (let n = 0; n < 9; n++) { const x = Math.floor(hash(n, 4, sd) * W), y = H - 2 - (n % 2), l = 6 + (n % 4) * 3; T.hline(x, x + l, y, Ir[3]); } }
// a smoke plume: a column of overlapping puffs drifting `drift` px per row, three cloud tones, hazy edges
export function smoke(T, x, y, h, o = {}) { const dr = o.drift ?? 0.4, r0 = o.r0 ?? 3, r1 = o.r1 ?? 9, sd = o.seed ?? 1, R = o.R || Cd;
  for (let j = 0; j < h; j++) { const t = j / h, cy = y - j, cx = x + j * dr + Math.sin(j * 0.18 + sd) * 2, r = r0 + (r1 - r0) * t; for (let dx = -Math.ceil(r); dx <= Math.ceil(r); dx++) { const q = Math.abs(dx) / r; if (q > 1) continue; const fade = t * 0.9 + q * 0.5; if (fade > 0.8 + (hash(Math.floor((cx + dx) / 4), cy, 13) - 0.5) * 0.4) continue;   /* breaks in short level runs, not a checker */ T.px(Math.round(cx + dx), cy, at(R, 2.3 - t * 1.1 + (dx > r * 0.3 ? 0.5 : 0))); } } }

// ---- silhouettes: a wrapping mask coloured in one pass: a dark mass with a moon rim on tops and right edges --------------------------------------------------------------------
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); this.lights = []; }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  clear(x0, y0, x1, y1) { this.rect(x0, y0, x1, y1, 0); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  cat(x0, y0, x1, y1, sag, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); for (let i = 0; i <= n; i++) { const t = i / n; for (let j = 0; j < w; j++) this.set(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * sag * t * (1 - t) + j, v); } }
  // a small mass of a house end: a flat box and a roof (flat, shed, gable), doors and windows are cut as value 3 (a darker hole) or lit by `light`
  house(x0, x1, yb, top, roof = 'flat', rise = 8, v = 1) { this.rect(x0, top, x1, yb, v); if (roof === 'gable') this.poly([[x0 - 2, top], [(x0 + x1) / 2, top - rise], [x1 + 2, top]], v); else if (roof === 'shed') this.poly([[x0 - 1, top], [x0 - 1, top - rise], [x1 + 1, top]], v); else if (roof === 'shedR') this.poly([[x1 + 1, top], [x1 + 1, top - rise], [x0 - 1, top]], v); else if (roof === 'eave') this.rect(x0 - 3, top - 3, x1 + 3, top, v); }
  // depth values: 2 far (lighter), 1 middle, 3 nearest (darkest); a rim of moon light on a top or right edge that borders empty sky or a farther value
  paint(T, o = {}) { const B = { 1: o.base ?? Dp[1], 2: o.base2 ?? Dp[2], 3: o.base3 ?? Dp[0] }, RT = { 1: St[3], 2: St[2], 3: St[3] }, RR = { 1: St[2], 2: St[1], 3: St[2] }, rank = { 0: -1, 2: 0, 1: 1, 3: 2 };
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; let c = B[v]; if (rank[this.get(x, y - 1)] < rank[v]) c = o.rimT ?? RT[v]; else if (rank[this.get(x + 1, y)] < rank[v]) c = o.rimR ?? RR[v]; T.px(x, y, c); } }
}
export const silStrip = (H, fn, o = {}) => () => { const T = new Cv(W, H, true), S = new Sil(H), post = fn(S, T, H); S.paint(T, o); for (const l of S.lights) l(T); if (typeof post === 'function') post(T, H, S); return T; };
// a dim warm pane on a silhouette (two values), painted after the mask
export const slit = (S, x, y, w = 4, h = 6) => S.lights.push((T) => { T.rect(x, y, w, h, Wd[2]); T.rect(x, y + (h >> 1) + 1, w, h - (h >> 1) - 1, Wd[1]); });

// a flight of outside stair seen side-on: from (x0, y0) at the foot to (x1, y1) at the top landing, risers `rise` high; tread boards on a stringer, lashed posts and a rope rail (all stepped runs)
export function flight(T, x0, y0, x1, y1, F = FAM.silv, o = {}) { const rise = o.rise ?? 14, n = Math.round(Math.abs(y0 - y1) / rise), dx = (x1 - x0) / n, dy = (y1 - y0) / n, dir = Math.sign(dx) || 1;
  for (let i = 0; i < n; i++) { const x = Math.round(x0 + dx * i), y = Math.round(y0 + dy * (i + 1)); for (let j = 0; j < Math.abs(dx) + 1; j++) { const xx = dir > 0 ? x + j : x - j; for (let k = 0; k < 10; k++) T.px(xx, y + 3 + k, k === 9 ? F[0] : F[1]); } }
  for (let i = 0; i < n; i++) { const x = Math.round(x0 + dx * i), y = Math.round(y0 + dy * (i + 1)); for (let j = 0; j < Math.abs(dx) + 2; j++) { const xx = dir > 0 ? x + j : x - j; T.px(xx, y, F[3]); T.px(xx, y + 1, F[2]); T.px(xx, y + 2, F[0]); } }
  if (o.rail !== false) { for (let i = 0; i <= n; i += Math.max(1, o.every ?? 3)) { const x = Math.round(x0 + dx * i), y = Math.round(y0 + dy * i); K.post(T, x - 1, y - 32, y + 2, 3, FAM.drift); } for (let i = 0; i <= n * 4; i++) { const t = i / (n * 4); T.px(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t - 32), Rp[3]); } } }
