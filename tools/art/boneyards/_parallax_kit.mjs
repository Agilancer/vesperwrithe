// The Bone Yards parallax kit: strips of 512 that wrap left-right (every Cv write wraps). A CLEAR cold night (no city smoke here: the sky ramp, thin cloud wisps, a
// low moon upper right, star clusters), the yards painted with the bgobj kit's own builders (one landmark, one design) on layers FOGGED toward the sky's tone (depth is
// VALUE: the farther, the nearer the sky), and the yards' signature: GROUND MIST lying in the hollows between the grave rows (haze: the one place dither is used).
// Silhouettes are wrapping masks in three depth values with a cold moon rim on tops and right edges, an opaque foot, sky left transparent.
// Far things stay near life size (a far doorway 60..72 tall, never under 56), only dimmer; far lights are dim warm panes painted AFTER the fog, never a flame.
import * as K from './_bgobj_kit.mjs';
import { mix, bayer } from '../px.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, hash, Dp, St, Lm, Ea, Gr, Lf, Bk, Wd, Ir, Sk, Cd, Mo, Mi, Hl, As, Bn, Dt, Gb, Ru } = K;
export const W = 512;
// the wavering edge of a haze or mist step: two incommensurate waves periodic in the 512 wrap (no scallop row, no noise)
export const hz = (x, sd) => 0.16 * Math.sin((x / W) * Math.PI * 6 + sd) + 0.12 * Math.sin((x / W) * Math.PI * 14 + 2.1 * sd);
export const R = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);

// periodic value noise over the 512 wrap (scale must divide 512)
export const pn = (x, scale, seed = 0, y = 0) => { const n = W / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = hash(((xi % n) + n) % n, y, seed), b = hash((((xi + 1) % n) + n) % n, y, seed); return a + (b - a) * s; };
export const fb = (x, seed = 0, y = 0) => pn(x, 128, seed, y) * 0.5 + pn(x, 32, seed + 3, y) * 0.3 + pn(x, 8, seed + 7, y) * 0.2;

// ---- the night ---------------------------------------------------------------------------------------------------------------------------------------------------
const skyV = (y, H, o) => { const t0 = o.top ?? 0.8, t1 = o.bot ?? 4.3, y1 = o.y1 ?? H * 0.85, q = Math.min(1, y / y1); return t0 + (t1 - t0) * Math.pow(q, o.pow ?? 1.1); };
export const skyTone = (y, H, o = {}) => { const v = skyV(y, H, o), k = Math.floor(v); return mix(Sk[Math.min(7, k)], Sk[Math.min(7, k + 1)], v - k); };
export function sky(T, H, o = {}) { for (let y = 0; y < H; y++) { const Y = y - (y & 1), v = skyV(Y, H, o), k = Math.floor(v), fr = v - k; for (let x = 0; x < W; x++) { const up = fr > 0.5 + 0.36 * Math.sin((x / W) * Math.PI * 4 + k * 1.7) * Math.sin((x / W) * Math.PI * 2 + k * 0.6); T.px(x, y, at(Sk, k + (up ? 1 : 0))); } }   /* flat bands, level wisps (no checker) */
  if (o.stars) stars(T, 2, o.starsY ?? Math.round(H * 0.45), o.stars, o.ss ?? 3);
  /* no moon baked into a strip: the room hangs its own, once */
  for (const [y, len, x, sd] of o.wisps || []) wisp(T, x, y, len, sd); }
export function moon(T, cx, cy, r) { const halo = r * 2.4;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r && d < halo) { const q = 1 - (d - r) / (halo - r), k = q > 0.72 ? 2 : q > 0.38 ? 1 : 0; if (k > 0) { const c = T.get(x, y), i = Sk.indexOf(c); if (i >= 0) T.px(x, y, Sk[Math.min(7, i + k)]); } } }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.hypot(x + 0.5, y + 0.5) > r) continue; const sh = (x - y * 0.4) / r; let t = 1.1 + sh * 0.7; if ([[r * 0.25, r * 0.35, r * 0.24], [-r * 0.2, -r * 0.4, r * 0.18], [-r * 0.5, r * 0.15, r * 0.14]].some(([a, b, c]) => Math.hypot(x - a, y - b) < c)) t -= 0.9; T.px(cx + x, cy + y, at(Mo, t)); } }
// star clusters: 2 px pairs and a few 2 x 2 bright ones (never single pixels)
export function stars(T, y0, y1, n, seed = 3) { for (let i = 0; i < n; i++) { const x = Math.floor(hash(i, 1, seed) * W), y = y0 + Math.floor(hash(i, 2, seed) * (y1 - y0)), k = hash(i, 3, seed); if (Sk.indexOf(T.get(x, y)) < 0) continue;
  if (k > 0.85) { T.px(x, y, Sk[7]); T.px(x + 1, y, Sk[6]); T.px(x, y + 1, Sk[6]); T.px(x + 1, y + 1, Sk[5]); } else { T.px(x, y, at(Sk, 5 + (k > 0.5 ? 1 : 0))); T.px(x + (k > 0.3 ? 1 : 0), y + (k > 0.3 ? 0 : 1), Sk[5]); } } }
// a thin cloud wisp: a long flat lens of cloud in two tones, its upper edge catching the moon, ends tapering by dither (haze)
export function wisp(T, x0, y, len, sd = 1) { for (let i = 0; i < len; i++) { const u = i / len, th = Math.max(0, Math.round(Math.sin(u * Math.PI) * (2 + 3 * pn(x0 + i, 32, sd)))); for (let j = 0; j < th; j++) { if (u < 0.12 || u > 0.88) { if (j >= Math.round(th * (u < 0.5 ? u : 1 - u) / 0.12)) continue;   /* the ends taper, not dithered */ }
  T.px(x0 + i, y - j, at(Cd, j === th - 1 ? 3 : 2)); } if (th > 0) T.px(x0 + i, y + 1, at(Cd, 1)); } }

// ---- depth: fog a painted layer toward the sky tone, snapping to master colours (the snap set keeps flint, lime, turf and yew in their own families) -------------------
const SET = []; for (const Rr of [Dp, St, Sk, Cd, Mi, Ir, Lm.slice(0, 3), Lf, Gr.slice(0, 4), Ea, As.slice(0, 4), Bn.slice(0, 3), Hl.slice(0, 5), Dt.slice(0, 4), Gb.slice(0, 3)]) for (const c of Rr) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); export const nearest = (c) => { let r = NN.get(c); if (r) return r; const R0 = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R0) ** 2 + (b - G) ** 2 + (d - B) ** 2; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export function fog(B, t, tone) { const cache = new Map(); for (let i = 0; i < B.d.length; i++) { const c = B.d[i]; if (!(c >>> 24)) continue; let r = cache.get(c); if (r === undefined) { r = nearest(mix(c, tone, t) | 0xff000000); cache.set(c, r); } B.d[i] = r; } }
// the moon's rim on tops and right edges of a fogged layer (itself fogged: far rims are faint)
export function rimL(B, t, tone) { const src = new Uint32Array(B.d), H = B.h; const A = (x, y) => y >= 0 && y < H ? src[y * W + (((x % W) + W) % W)] >>> 24 : 0; const rc = nearest(mix(St[5], tone, Math.min(0.85, t)) | 0xff000000), rr = nearest(mix(St[4], tone, Math.min(0.85, t)) | 0xff000000);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!A(x, y)) continue; if (!A(x, y - 1)) B.d[y * W + x] = rc; else if (!A(x + 1, y)) B.d[y * W + x] = rr; } }
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// GROUND MIST: lift what lies in a band toward the mist tone; strongest along `y` (where it lies), thinning upward over `h` rows with a slow wavy top, dithered (haze)
export function mist(T, y, h, o = {}) { const k = o.k ?? 0.55, sd = o.seed ?? 4, tone = o.tone ?? Mi[1], cache = new Map(), dn = o.down ?? 4;
  for (let x = 0; x < W; x++) { const hh = h * (0.55 + 0.45 * fb(x, sd)), top = y - hh; for (let yy = Math.floor(top); yy < y + dn; yy++) { const Yq = yy - (yy & 1), q = Yq < y ? (Yq - top) / hh : 1 - (Yq - y) / dn, s = k * Math.pow(Math.max(0, q), 1.4), lv = Math.floor(s * 3 + hz(x, sd)) / 3;   /* whole steps, edges wavering in 2 px steps */ if (lv <= 0) continue;
    const c = T.get(x, yy); if (!(c >>> 24)) continue; const key = c * 7 + Math.round(lv * 3); let r = cache.get(key); if (r === undefined) { r = nearest(mix(c, tone, lv) | 0xff000000); cache.set(key, r); } T.px(x, yy, r); } } }
// a strip: the sky, then ctx.layer(t, fn) paints fn(B, H) on a clear layer, fogs it by t toward the sky's tone, rims it, lays it over what is there and paints its lights (B.L)
export const strip = (H, so, fn) => () => { const T = new Cv(W, H, true); sky(T, H, so); const tone = so.fogTo ?? skyTone(H * 0.72, H, so);
  const ctx = { H, T, so, tone, layer(t, f, o = {}) { const B = new Cv(W, H, true); f(B, H); if (o.night) for (let i = 0; i < B.d.length; i++) B.d[i] = K.night(B.d[i]); if (t > 0 && !globalThis.__NOFOG) fog(B, t, o.tone ?? tone); if (o.rim !== false) rimL(B, t, o.tone ?? tone); comp(T, B); for (const l of B.L) l(T); return B; }, mist: (y, h, o) => mist(T, y, h, o) };
  fn(ctx, H, T); if (so.foot !== false) foot(T, so.ft ?? 6); return T; };
// an interior strip (no sky): fn(B, H) paints the whole band, then an optional fog toward a smoke tone
export const room = (H, o, fn) => () => { const T = new Cv(W, H, true); fn(T, H); if (o.t && !globalThis.__NOFOG) fog(T, o.t, o.tone ?? Dp[2]); if (o.foot !== false) foot(T, o.ft ?? 5); return T; };
// the strip's foot darkens a step (it reads as the ground line under a band)
export function foot(T, n = 6) { for (let y = T.h - n; y < T.h; y++) for (let x = 0; x < W; x++) { const c = T.get(x, y); if (c >>> 24 && hash(x >> 2, y, 3) < 0.4 + (y - (T.h - n)) / n) T.px(x, y, K.lit(c, -1)); } }
// a dim warm far pane, queued to paint after its layer's fog
export const far = (B, x, y, w = 4, h = 6, dim = 0.6) => B.L.push((T) => K.ember(T, x, y, w, h, { dim }));
// a grave row: mounds with grave boards, headstones and iron crosses of varied height, shape and lean, from x0 to x1 standing on yb (s scales the markers for depth)
export function graveRow(B, x0, x1, yb, o = {}) { const sd = o.seed ?? 3, s = o.s ?? 1; let x = x0 + Math.floor(hash(sd, 1, 7) * 10), i = 0;
  while (x < x1) { const k = hash(i, sd, 11), w = Math.round((26 + hash(i, sd, 12) * 22) * s); if (o.mounds !== false) K.mound(B, x + w / 2, yb, w, Math.max(2, Math.round((3 + hash(i, sd, 13) * 3) * s)), { fresh: hash(i, sd, 19) > 0.85 });
    if (k < 0.34) K.graveboard(B, x + 2, yb, Math.max(12, w - 6), { h: Math.round((14 + hash(i, sd, 14) * 6) * s), bh: Math.max(3, Math.round(5 * s)) });
    else if (k < 0.75) { const sh = ['round', 'shoulder', 'ogee', 'gothic', 'flat'][Math.floor(hash(i, sd, 15) * 5)]; K.headstone(B, x + Math.round(5 * s), yb, Math.round((12 + hash(i, sd, 16) * 8) * s), Math.round((22 + hash(i, sd, 17) * 16) * s), { shape: sh, R: hash(i, sd, 18) > 0.5 ? Ir : Lm, b: hash(i, sd, 18) > 0.5 ? 2.2 : 1.2, lean: Math.round((hash(i, sd, 20) - 0.5) * 8 * s) }); }
    else K.ironCross(B, x + Math.round(6 * s), yb, Math.round((26 + hash(i, sd, 21) * 12) * s), { lean: Math.round((hash(i, sd, 22) - 0.5) * 5), ring: hash(i, sd, 23) > 0.4 });
    x += w + Math.round((4 + hash(i, sd, 24) * 14) * s); i++; } }

// ---- silhouettes: a wrapping mask coloured in one pass, three depth values (2 far, 1 middle, 3 near), a moon rim on tops and right edges against anything farther -----------
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); this.lights = []; }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  // a ground ridge from the foot up to a rolling line (base + amp * noise)
  ridge(base, amp, v = 1, sd = 1, sc = 64) { for (let x = 0; x < W; x++) { const top = Math.round(base - amp * pn(x, sc, sd) - amp * 0.4 * pn(x, 16, sd + 1)); for (let y = top; y < this.h; y++) this.set(x, y, v); } }
  // grave markers on a ridge line at x: board, stone, cross (side-on, leaning)
  board(x, yb, len, h, v = 1, lean = 0) { this.rect(x, yb - h, x + 2, yb, v); this.rect(x + len - 2, yb - h + 3, x + len, yb, v); this.rect(x + 1, yb - h + 2, x + len - 1, yb - h + 6, v); }
  stone(cx, yb, w, h, v = 1, lean = 0, shape = 'round') { for (let j = 0; j < h; j++) { const q = j / h, top = h - j; let hw = w / 2; if (shape === 'round' && top < w / 2) hw = Math.sqrt(Math.max(0, (w / 2) ** 2 - (w / 2 - top) ** 2)); if (shape === 'gothic' && top < w * 0.7) hw = w / 2 * top / (w * 0.7); const ox = lean * j / h; this.rect(cx - hw + ox, yb - j - 1, cx + hw + ox, yb - j, v); } }
  cross(cx, yb, h, v = 1, lean = 0) { const L = (y) => lean * (yb - y) / h; for (let y = yb - h; y < yb; y++) this.rect(cx - 1 + L(y), y, cx + 1 + L(y), y + 1, v); const ay = yb - h + Math.round(h * 0.28); this.rect(cx - h * 0.28 + L(ay), ay, cx + h * 0.28 + L(ay), ay + 2, v); }
  paint(T, o = {}) { const B = { 1: o.base ?? Dp[2], 2: o.base2 ?? St[2], 3: o.base3 ?? Dp[1] }, RT = { 1: o.rimT ?? St[4], 2: o.rimT2 ?? St[3], 3: o.rimT3 ?? St[3] }, RR = { 1: o.rimR ?? St[3], 2: St[2], 3: St[2] }, rank = { 0: -1, 2: 0, 1: 1, 3: 2 };
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; let c = B[v]; if (rank[this.get(x, y - 1)] < rank[v]) c = RT[v]; else if (rank[this.get(x + 1, y)] < rank[v]) c = RR[v]; T.px(x, y, c); } }
}
export const silStrip = (H, fn, o = {}) => () => { const T = new Cv(W, H, true), S = new Sil(H), post = fn(S, T, H); S.paint(T, o); for (const l of S.lights) l(T); if (typeof post === 'function') post(T, H, S); return T; };
// a dim warm pane on a silhouette (two values), painted after the mask
export const slit = (S, x, y, w = 2, h = 4) => S.lights.push((T) => { T.rect(x, y, w, h, Wd[2]); T.rect(x, y + (h >> 1), w, h - (h >> 1), Wd[1]); });
