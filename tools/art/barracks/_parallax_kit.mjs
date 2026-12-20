// Barracks Ward parallax kit: strips of 512 that wrap left-right (the Cv canvas wraps every write), a cold dusk sky of the master `sky` ramp with a moon upper right, the ward painted
// with the bgobj kit (buildings a little under life: storey 84..88, doorways 68..70 x 38..40) and then FOGGED toward the sky's own tone (depth is VALUE: the farther the layer, the nearer
// the sky), silhouettes as wrapping masks with a cold moon rim on tops and right edges. Far lights are dim 2 x 2 embers laid AFTER the fog, never a flame.
import * as K from './_bgobj_kit.mjs';
import { mix, bayer } from '../px.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { FB, Cv, at, cl, hash, lit, Dp, St, Ir, Cd, Sk, Mo, Mi, Lm, Dl, Ea, Bk, Wd, Ru, Dt, Gc, Tb, Hs, Rg, Bn, Br, vnoise, ember } = K;
export const W = 512;
// the wavering edge of a haze or mist step: two incommensurate waves periodic in the 512 wrap (no scallop row, no noise)
export const hz = (x, sd) => 0.16 * Math.sin((x / W) * Math.PI * 6 + sd) + 0.12 * Math.sin((x / W) * Math.PI * 14 + 2.1 * sd);
export const Tx = (h) => new Cv(W, h, true);

// periodic value noise over the 512 wrap (scale must divide 512)
export const pn = (x, scale, seed = 0, y = 0) => { const n = W / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = hash(((xi % n) + n) % n, y, seed), b = hash((((xi + 1) % n) + n) % n, y, seed); return a + (b - a) * s; };
export const fb = (x, seed = 0, y = 0) => pn(x, 128, seed, y) * 0.5 + pn(x, 32, seed + 3, y) * 0.3 + pn(x, 8, seed + 7, y) * 0.2;

// ---- sky ----------------------------------------------------------------------------------------------------------------------------------------------------
export function sky(T, H, o = {}) { const t0 = o.top ?? 1.0, t1 = o.bot ?? 4.3, y1 = o.y1 ?? H * 0.85;
  for (let y = 0; y < H; y++) { const Y = y - (y & 1), q = Math.min(1, Y / y1), v = t0 + (t1 - t0) * Math.pow(q, o.pow ?? 1), k = Math.floor(v), fr = v - k; for (let x = 0; x < W; x++) { const up = fr > 0.5 + 0.36 * Math.sin((x / W) * Math.PI * 4 + k * 1.7) * Math.sin((x / W) * Math.PI * 2 + k * 0.6); T.px(x, y, at(Sk, k + (up ? 1 : 0))); } }   /* flat bands, level wisps (no checker) */
  for (const [y, th, sd] of o.clouds ?? []) cloud(T, y, th, sd); /* no moon baked into a strip: the room hangs its own, once */ if (o.stars) stars(T, 2, o.starY ?? H * 0.5, o.stars, o.ss ?? 2); }
export function moon(T, cx, cy, r) { const halo = r * 2.4;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), c = T.get(x, y); if (!(c >>> 24)) continue; if (d > r && d < halo) { const q = 1 - (d - r) / (halo - r), k = q > 0.72 ? 2 : q > 0.38 ? 1 : 0; if (k > 0) T.px(x, y, lit(c, k)); } }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.hypot(x + 0.5, y + 0.5) > r) continue; const sh = (x - y * 0.4) / r; let t = 1.1 + sh * 0.7; if ([[-r * 0.3, -r * 0.2, r * 0.24], [r * 0.25, r * 0.35, r * 0.18]].some(([a, b, c]) => Math.hypot(x - a, y - b) < c)) t -= 0.8; T.px(cx + x, cy + y, at(Mo, t)); } }
export function stars(T, y0, y1, n, seed = 1) { for (let i = 0; i < n; i++) { const x = Math.floor(hash(i, 1, seed) * W), y = y0 + Math.floor(hash(i, 2, seed) * (y1 - y0)); if (!(T.get(x, y) >>> 24)) continue; for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) T.px(x + dx, y + dy, Sk[6]); } }
// a flat-bottomed cloud ridge, `thick` tall, three tones (the top rim catches the moon)
export function cloud(T, y, thick, seed = 3, R = Cd) { for (let x = 0; x < W; x++) { const h = Math.round(thick * (0.25 + 0.75 * fb(x, seed))), top = y - h; for (let yy = top; yy < y; yy++) { const t = (yy - top) / Math.max(1, h), lt = 1 + (1 - t) * 1.2 - t * 0.2 + (pn(x, 16, seed + 1) - 0.5) * 0.8; T.px(x, yy, at(R, Math.floor(lt + 0.5))); } } }
// mist: lift what lies under a band by one dithered step
export function haze(T, y0, y1, o = {}) { const k = o.k ?? 1.1; for (let y = y0; y < y1; y++) { const q = 1 - Math.abs(((y - (y & 1)) - (y0 + y1) / 2) / ((y1 - y0) / 2)); for (let x = 0; x < W; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const s = Math.floor(q * k + 0.3 + hz(x, (o.seed ?? 4) * 1.3)); /* whole steps, level wisps */ if (s > 0) T.px(x, y, lit(c, s)); } } }

// ---- depth: fog a painted layer toward a tone, snapping to the master ramps -------------------------------------------------------------------------------------
const SET = []; for (const R of [Dp, Ir, St, Cd, Sk, Mi, Lm.slice(0, 4), FB.slice(1, 4), Bn.slice(1, 3), Dl, Ea, Bk, Wd]) for (const c of R) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); const nearest = (c) => { let r = NN.get(c); if (r) return r; const R = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R) ** 2 + (b - G) ** 2 + (d - B) ** 2; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export function fog(T, t, target = Cd[2]) { const cache = new Map(); for (let y = 0; y < T.h; y++) for (let x = 0; x < T.w; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; let r = cache.get(c); if (r === undefined) { r = nearest(mix(c, target, t) | 0xff000000); cache.set(c, r); } T.px(x, y, r); } }
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// the foot of a strip: the last rows a step darker
export function foot(T, n = 6) { for (let y = T.h - n; y < T.h; y++) for (let x = 0; x < W; x++) { const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, -(((y - (T.h - n)) / n) > 0.5 ? 1 : 0.6))); } }
// ground along the foot: gravel (3 close earth tones in 2 x 2 clumps) h tall, chalk-ish lighter streaks
export function ground(T, h, o = {}) { const sd = o.seed ?? 5, F = o.R ?? Dt; for (let x = 0; x < W; x++) { const hh = h + Math.round(pn(x, 16, sd) * 3 - 1); for (let y = T.h - hh; y < T.h; y++) { const t = (y - (T.h - hh)) / hh; T.px(x, y, y === T.h - hh ? F[3] : at(F, 2.4 - t * 1.4 - (hash(x >> 2, y >> 1, sd) > 0.82 ? 0.6 : 0))); } } }
// a strip: the sky, then the ward on a transparent layer B (fogged by fo.t toward fo.target), B over the sky, then its lights (B.L closures: dim embers) after the fog
export const strip = (H, so, fo, fn) => () => { const T = Tx(H); sky(T, H, so); const B = Tx(H); fn(B, H, T); T.doors = B.doors; T.wins = B.wins; if (fo.t) fog(B, fo.t, fo.target ?? Cd[2]);
  if (fo.rim !== false) { const snap = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!B.a(x, y)) continue; const c = B.get(x, y); if (!B.a(x, y - 1)) snap.push([x, y, lit(c, 1)]); else if (!B.a(x + 1, y)) snap.push([x, y, lit(c, 0.6)]); } for (const [x, y, c] of snap) B.px(x, y, c); }
  comp(T, B); for (const f of B.L) f(T); if (fo.foot !== false) foot(T, fo.ft ?? 6); return T; };
// a far lit pane: a dim 2 x 2 ember laid after the fog
export const glow = (B, x, y) => B.L.push((T) => ember(T, x, y, 1));

// ---- far buildings: one call lays a front (material, storeys, top, doors, windows) -----------------------------------------------------------------------------------------
// o.st: storey heights from the ground up (84..88; upper 78..84) | o.mat ash|lime|deal|brick|rub|gate|plank | o.top cop|eave|gable|none | o.doors [[cx, kind, w?, stoop?]] | o.wins [[cx, storey, kind, lit?]]
// o.stacks [[cx, w, h]] | o.ga gable apex | returns { yt, fy: floor lines from the ground up }
export function bl(B, x0, x1, yb, o = {}) { const st = o.st ?? [86], sd = o.seed ?? 1, mat = o.mat ?? 'ash', tot = st.reduce((a, b) => a + b, 0) + 3 * (st.length - 1), yt = yb - tot, fy = [yb]; for (let i = 0; i < st.length - 1; i++) fy.push(fy[i] - st[i] - 3);
  const paint = { ash: () => K.ashlar(B, x0, yt, x1, yb, { seed: sd, ref: yb, base: o.base ?? 3.7 }), lime: () => K.lime(B, x0, yt, x1, yb, { seed: sd, ref: yb, pl: o.pl ?? 12 }), deal: () => K.deal(B, x0, yt, x1, yb, { seed: sd, ref: yb, rail: o.rail ?? 30, kick: o.kick ?? 10 }), brick: () => K.brickw(B, x0, yt, x1, yb, { seed: sd, ref: yb }), rub: () => K.rubble(B, x0, yt, x1, yb, { seed: sd, ref: yb }), gate: () => K.gateblocks(B, x0, yt, x1, yb, { seed: sd, ref: yb }), plank: () => K.planks(B, x0, yt, x1, yb, { seed: sd, ref: yb }) }[mat]; 
  if (o.top === 'gable') K.gable(B, x0, x1, yt, o.ga ?? 44, (T, a, b, c, d) => paint2(T, mat, a, b, c, d, sd, yb), { tim: mat === 'deal' || mat === 'plank' }); paint(); if (mat === 'lime') B.map(x0, yt - (o.top === 'gable' ? (o.ga ?? 44) : 0), x1, yb, (c) => lit(c, -1));
  for (let i = 1; i < st.length; i++) (mat === 'deal' || mat === 'plank') ? K.tband(B, x0 - 1, x1 + 1, fy[i] + 0, 3) : K.course(B, x0 - 1, x1 + 1, fy[i], 3);
  if (o.top === 'cop' || (o.top === undefined)) K.coping(B, x0 - 2, x1 + 2, yt - 4, 4); else if (o.top === 'eave') K.eave(B, x0, x1, yt - 5, 5);
  for (const [cx, w, h] of o.stacks ?? []) K.stack(B, cx, yt - (o.top === 'gable' ? (o.ga ?? 44) - 4 : 4), w, h, { seed: cx });
  for (const [cx, kind, w, stp] of o.doors ?? []) pdoor(B, cx, yb, kind, { w, stoop: stp });
  for (const [cx, s, kind, lt] of o.wins ?? []) pwin(B, cx, fy[s] - 74, kind, lt); return { yt, fy }; }
function paint2(T, mat, a, b, c, d, sd, ref) { if (mat === 'deal') K.deal(T, a, b, c, d, { seed: sd, ref, rail: -1, kick: 0 }); else if (mat === 'plank') K.planks(T, a, b, c, d, { seed: sd, ref }); else if (mat === 'lime') K.lime(T, a, b, c, d, { seed: sd, ref, pl: 0 }); else if (mat === 'brick') K.brickw(T, a, b, c, d, { seed: sd, ref }); else if (mat === 'rub') K.rubble(T, a, b, c, d, { seed: sd, ref }); else K.ashlar(T, a, b, c, d, { seed: sd, ref }); }
// a far doorway: 68..70 tall, 38..42 wide inside the jambs (never under 68)
export function pdoor(B, cx, yb, kind = 'lintel', o = {}) { K.door(B, cx, yb, { kind, h: o.h ?? 70, w: o.w ?? 40, jw: o.jw ?? 6, stoop: o.stoop === true ? { h: 5, d: 9 } : o.stoop || undefined }); }
// a far window 24 x 32 (opening 20 x 28); lit = a dim ember laid after the fog
export function pwin(B, cx, y0, kind = 'pane', lt = false) { K.win(B, cx, y0, { w: 24, h: 32, kind }); if (lt) glow(B, Math.round(cx - 12) + 5, y0 + 2 + 28 - 8); }

// ---- silhouettes: a wrapping mask coloured in one pass: a dark mass with a cold moon rim on its top and right edges ---------------------------------------------------------
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x, y, w, h, v = 1) { for (let j = Math.floor(y); j < Math.ceil(y + h); j++) for (let i = Math.floor(x); i < Math.ceil(x + w); i++) this.set(i, j, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  cat(x0, y0, x1, y1, sag, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); for (let i = 0; i <= n; i++) { const t = i / n; for (let j = 0; j < w; j++) this.set(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * sag * t * (1 - t) + j, v); } }
  paint(T, o = {}) { const base = o.base ?? Dp[1], base2 = o.base2 ?? Dp[2], base3 = o.base3 ?? Dp[0], rimT = o.rimT ?? Cd[3], rimR = o.rimR ?? Cd[2];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; let c = v === 2 ? base2 : v === 3 ? base3 : base; if (!this.get(x, y - 1)) c = rimT; else if (!this.get(x + 1, y)) c = rimR; T.px(x, y, c); } }
}
export const silTx = (H, fn, o = {}) => () => { const T = Tx(H), S = new Sil(H), post = fn(S, T, H); S.paint(T, o); if (typeof post === 'function') post(T, H, S); return T; };
// a far lit pane on a silhouette: a dim 2 x 2 ember (silhouettes carry at most a couple)
export const dim = (T, x, y) => ember(T, x, y, 1);
export const R_ = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
// smoke: a column of soft puffs (Cd values dithered), widening as it rises and leaning with the wind; painted on B so the fog takes it
export function smoke(B, cx, y, h, o = {}) { const n = Math.ceil(h / 6), d = o.drift ?? 0.6, sd = o.seed ?? 1; for (let i = 0; i < n; i++) { const t = i / n, r = (o.r0 ?? 3) + t * (o.r1 ?? 10), xx = cx + d * t * h * 0.5 + Math.sin(i * 1.7 + sd) * 2, yy = y - i * 6;
  B.ellipse(xx, yy, r, r * 0.8, (x, py) => at(Cd, 1.5 + ((x - xx) / r) * 0.5 - ((py - yy) / r) * 0.7 - t * 0.3));   /* flat steps in the puff */ } }

// a heap (muck, straw, hay): a smooth mound, tones of ramp R in 2 x 2 clumps, a lit upper right
export function heap(B, cx, yb, w, h, o = {}) { const R = o.R ?? Dt, sd = o.seed ?? 1; for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { const q = (x + 0.5 - cx) / (w / 2), hh = Math.round(h * Math.pow(Math.max(0, 1 - q * q), 0.7)); for (let y = yb - hh; y < yb; y++) { const t = (y - (yb - hh)) / Math.max(1, hh); B.px(x, y, y === yb - hh ? at(R, 3.4) : at(R, 2.2 - t * 0.9 + q * 0.7 + (hash(x >> 1, y >> 1, sd) > 0.76 ? 0.8 : 0))); } } }
