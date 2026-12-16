// The Castle Approach parallax kit (PAR builder): strips of 512 that wrap left-right (every Cv write wraps), a STORM sky of the master `sky` ramp with heavy cloud heads
// built of hard-banded puffs whose upper-right sides take the moon, a cold moon upper right; the road's architecture painted with the bgobj kit on clear layers that are
// FOGGED toward the sky's own tone (depth is VALUE: the farther the layer, the nearer the sky) and rimmed by the moon on tops and right edges; silhouettes as wrapping masks.
// CASTLE VELSCOUR is one geometry (`castleParts`) painted either shaded (`castle`) or as a mask (`castleSil`): it looms in the far layers wherever the road climbs.
// Near buildings keep Straker's scale (doorways 64..72 x 40..42, never under 56); far lights are dim panes and brazier coals painted AFTER the fog, never a baked glow.
import * as K from './_bgobj_kit.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, hash, lit, mix, bayer, vnoise, Dp, St, Sk, Cd, Mo, Ir, Bk, Wd, Cp, Bl, Br, Fl, Mi, BS, CY, Lf, Gl, Mb } = K;
export const W = 512;

// periodic value noise over the 512 wrap (scale must divide 512)
export const pn = (x, scale, seed = 0, y = 0) => { const n = W / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = hash(((xi % n) + n) % n, y, seed), b = hash((((xi + 1) % n) + n) % n, y, seed); return a + (b - a) * s; };
export const fb = (x, seed = 0, y = 0) => pn(x, 128, seed, y) * 0.5 + pn(x, 32, seed + 3, y) * 0.3 + pn(x, 8, seed + 7, y) * 0.2;
export const wrapd = (a, b) => { let d = (((a - b) % W) + W) % W; return d > W / 2 ? d - W : d; };

// ---- the storm sky ---------------------------------------------------------------------------------------------------------------------------------------------------
const skyV = (y, H, o) => { const t0 = o.top ?? 0.6, t1 = o.bot ?? 4.2, y1 = o.y1 ?? H * 0.9, q = Math.min(1, y / y1); return t0 + (t1 - t0) * Math.pow(q, o.pow ?? 1.2); };
export const skyTone = (y, H, o = {}) => { const v = skyV(y, H, o), k = Math.floor(v); return mix(Sk[Math.min(7, k)], Sk[Math.min(7, k + 1)], v - k); };
export function sky(T, H, o = {}) { for (let y = 0; y < H; y++) { const v = skyV(y, H, o), k = Math.floor(v), fr = v - k; for (let x = 0; x < W; x++) T.px(x, y, at(Sk, k + (fr > bayer(x, y) ? 1 : 0))); }
  if (o.stars) for (let i = 0; i < o.stars; i++) { const x = Math.floor(hash(i, 1, 5) * W), y = 2 + Math.floor(hash(i, 2, 5) * (o.starsY ?? 50)); T.rect(x, y, 2, 1, Sk[6]); }
  if (o.moon) moon(T, o.moon[0], o.moon[1], o.moon[2] ?? 10); for (const c of o.clouds || []) clouds(T, c); }
export function moon(T, cx, cy, r) { const halo = r * 2.6;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r && d < halo) { const q = 1 - (d - r) / (halo - r), k = Math.floor(q * 2.2 + (bayer(x, y) - 0.5) * 0.9); if (k > 0) { const c = T.get(x, y), i = Sk.indexOf(c); if (i >= 0) T.px(x, y, Sk[Math.min(7, i + k)]); } } }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.hypot(x + 0.5, y + 0.5) > r) continue; const sh = (x - y * 0.4) / r; let t = 1.1 + sh * 0.7; if ([[r * 0.25, r * 0.35, r * 0.24], [-r * 0.2, -r * 0.4, r * 0.18], [-r * 0.5, r * 0.15, r * 0.14]].some(([a, b, c]) => Math.hypot(x - a, y - b) < c)) t -= 0.9; T.px(cx + x, cy + y, at(Mo, t)); } }
// storm clouds: a bank of puffs (cauliflower heads) laid back to front; each puff in hard bands: the moon side (upper right) lit, the underside dark; flat dark bases.
// c = { y (base line), h (height of the heads), seed, base (tone 0..3), x0, x1 (default the whole ring), step, lit (how bright the rims), anvil }
export function clouds(T, c) { const sd = c.seed ?? 1, x0 = c.x0 ?? 0, x1 = c.x1 ?? W, step = c.step ?? 12, puffs = [];
  for (let x = x0, i = 0; x < x1; x += step * (0.6 + hash(i, 1, sd) * 0.8), i++) { const env = c.env ? c.env(x) : 1, hh = c.h * env * (0.35 + 0.65 * fb(x, sd)), r = Math.max(4, hh * (0.45 + hash(i, 2, sd) * 0.3));
    puffs.push({ cx: x, cy: c.y - hh + r * 0.9, r, z: hash(i, 3, sd) }); if (hh > 14) puffs.push({ cx: x + (hash(i, 4, sd) - 0.5) * r, cy: c.y - hh * 0.55 + r * 0.6, r: r * 0.85, z: hash(i, 5, sd) + 1 }); }
  puffsDraw(T, puffs, c); }
// a shelf of cloud (an anvil top, a wrack): a flat-bottomed lens x0..x1 whose top bulges th over its base y, ragged by noise; a lit top band, a dark lip under
export function shelf(T, x0, x1, y, th, c = {}) { const sd = c.seed ?? 1, base = c.base ?? 1, R = c.R ?? Cd, span = x1 - x0;
  for (let x = Math.floor(x0); x < x1; x++) { const u = (x - x0) / span, bulge = Math.pow(Math.sin(Math.PI * Math.min(1, u * (c.taper ? 1 : 1))), 0.55), h = Math.round(th * bulge * (0.7 + 0.5 * pn(x, 16, sd)) + 2 * (pn(x, 8, sd + 2) - 0.5));
    const top = Math.round(y - h), bot = Math.round(y + th * 0.25 * bulge); for (let yy = top; yy <= bot; yy++) { const d = yy - top; let v = base + (d < 2 ? 1.8 * (c.lit ?? 1) * (u > 0.25 ? 1 : 0.6) : d < 4 ? 0.8 : 0) - (yy >= bot - 1 ? 0.9 : 0); T.px(x, yy, at(R, v)); } } }
// a towering storm head: a column of puffs narrowing upward from a flat dark base at `base`, h tall, w wide, its top spread into an anvil sheared downwind (o.shear)
export function stormHead(T, cx, base, h, w, c = {}) { const sd = c.seed ?? 1, puffs = []; let i = 0;
  for (let y = base - w * 0.2; y > base - h; y -= w * 0.16, i++) { const q = (base - y) / h, r = w * (0.34 - q * 0.12) * (0.8 + hash(i, 1, sd) * 0.4), n = q < 0.5 ? 3 : 2;
    for (let k = 0; k < n; k++) puffs.push({ cx: cx + (k - (n - 1) / 2) * r * 0.9 + (hash(i, k + 2, sd) - 0.5) * r * 0.8 + q * q * (c.shear ?? 0), cy: y, r: r * (0.75 + hash(i, k + 5, sd) * 0.4), z: q + hash(i, k, sd) * 0.2 }); }
  if (c.anvil !== false) { const aw = w * (c.aw ?? 1.6), ax = cx + (c.shear ?? 0) - aw * 0.5 + w * 0.1, ay = base - h + w * 0.12; shelf(T, ax, ax + aw, ay + w * 0.06, w * 0.16, { ...c, seed: sd + 3, taper: 0.7 }); }
  puffsDraw(T, puffs, { ...c, y: base }); }
export function puffsDraw(T, puffs, c) { const base = c.base ?? 1.2, R = c.R ?? Cd, yMax = c.y ?? 1e9, L = c.lit ?? 1; puffs.sort((a, b) => a.z - b.z); if (!puffs.length) return;
  // the puffs into an id buffer first (the front one wins), then shaded as ONE mass: the strong moon rim only where the mass meets the sky toward the moon (upper right), a
  // weaker rim where a front puff stands over one behind, a shadow under and left of each front puff, the mass's lower left edge dark: cauliflower, never a pile of beads
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of puffs) { x0 = Math.min(x0, Math.floor(p.cx - p.r)); x1 = Math.max(x1, Math.ceil(p.cx + p.r)); y0 = Math.min(y0, Math.floor(p.cy - p.r)); y1 = Math.max(y1, Math.ceil(p.cy + p.r)); }
  y1 = Math.min(y1, yMax - 1); x0 -= 5; y0 -= 5; x1 += 5; y1 += 5; const w = x1 - x0 + 1, h = y1 - y0 + 1, id = new Int32Array(w * h).fill(-1);
  puffs.forEach((p, k) => { for (let y = Math.floor(p.cy - p.r); y <= Math.min(yMax - 1, p.cy + p.r); y++) for (let dx = -Math.ceil(p.r); dx <= Math.ceil(p.r); dx++) { const dy = y + 0.5 - p.cy; if (dx * dx + dy * dy > p.r * p.r) continue; id[(y - y0) * w + (Math.round(p.cx) + dx - x0)] = k; } });
  const I = (x, y) => (x < x0 || y < y0 || x > x1 || y > y1 ? -1 : id[(y - y0) * w + (x - x0)]), OFF = [[1, -1], [1, -2], [2, -2], [2, -3], [3, -4]], OFFD = [[-1, 1], [-1, 2], [-2, 2]];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const k = I(x, y); if (k < 0) continue; const r = puffs[k].r; let v = base + ((y + 0.5 - puffs[k].cy) / r < -0.45 ? 0.35 : 0), done = false;
    for (let i = 0; i < OFF.length && !done; i++) { const j = I(x + OFF[i][0], y + OFF[i][1]); if (j < 0) { v += i < 2 ? 1.9 * L : i < 4 ? 0.9 * L : 0.4 * L; done = true; } else if (j < k && i < 2 && r > 7 && puffs[j].cy > puffs[k].cy - r * 0.2) { v += 0.7 * L; done = true; } else if (j > k) done = true; }
    if (!done) for (const [ox, oy] of OFFD) if (I(x + ox, y + oy) < 0) { v -= 0.8; break; }
    if (y >= yMax - 6) v -= 0.8; T.px(x, y, at(R, v)); }
  if (c.under !== false && c.x0 !== undefined) for (let x = c.x0; x < c.x1; x++) for (let y = c.y; y < c.y + 2; y++) if (fb(x, (c.seed ?? 1) + 5) > 0.55) T.px(x, y, at(R, base - 0.8)); }
// the crag in masses: each mass a buttress of columnar basalt { x0, x1, top(x) } laid back to front, its right third lit by the moon and its left side in shadow, the heads
// of its prisms stepping in groups of two to four, a dark cleft between masses; o.t value, o.w prism widths
export function cragMasses(B, masses, H, o = {}) { const [wmin, wmax] = o.w ?? [4, 7];
  masses.forEach((m, k) => { const span = m.x1 - m.x0, inside = (x) => { const d = ((x - m.x0) % W + W) % W; return d < span; }, ux = (x) => (((x - m.x0) % W + W) % W) / span;
    // tiers: each lava flow its own colonnade; a ledge of rubble between flows (lit lip, dark undercut)
    const tiers = m.tiers ?? [], bands = [0, ...tiers, H + 1];
    for (let t = 0; t + 1 < bands.length; t++) { const ya = bands[t], yb2 = bands[t + 1];
      K.basalt(B, m.x0, 0, m.x1, H, { period: W, soft: o.soft, seed: (o.seed ?? 3) + k * 7 + t * 31, wmin: wmin + (t & 1), wmax: wmax + (t & 1) * 2, t: (o.t ?? 0) + (m.t ?? 0) - t * 0.15, jmin: o.jmin ?? 5, jmax: o.jmax ?? 14,
        mask: (x, y) => inside(x) && y >= m.top(x) && y >= ya && y < yb2,
        top: (i, x, c) => Math.max(ya, m.top(x) + Math.floor(hash(Math.floor(i / (2 + (i % 3))), 7, k + t + (o.seed ?? 3)) * (m.step ?? 8))), lean: m.lean, vol: (x, y) => { const u = ux(x); return (u > 0.7 ? 1 : u > 0.45 ? 0.3 : u < 0.15 ? -1 : -0.3) - (y > H - 30 ? 0.5 : 0); } });
      if (t > 0) for (let x = m.x0; x < m.x1; x++) { const ty = ya + Math.round(2 * (pn(x, 16, k + t) - 0.5)); if (ty < m.top(x) + 3) continue; B.px(x, ty - 1, at(BS, o.soft ? 3.6 : 4.4)); B.px(x, ty, Dp[0]); if (!o.soft) B.px(x, ty + 1, Dp[1]); } }
    if (m.cleft !== false) for (let y = 0; y < H; y++) { const x = m.x0; if (y >= m.top(x) + 4) { B.px(x, y, Dp[0]); B.px(x + 1, y, Dp[1]); } } }); }

// a haze band: lift what is under it by a dithered step (mist, value not blur)
export function mist(T, y0, y1, o = {}) { const k = o.k ?? 1.2, R = o.R ?? null; for (let y = y0; y < y1; y++) { const q = 1 - Math.abs((y - (y0 + y1) / 2) / ((y1 - y0) / 2)); for (let x = 0; x < W; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const v = q * k * (0.55 + fb(x, o.seed ?? 4, y >> 3) * 0.9), s = Math.floor(v + bayer(x, y) * 0.9); if (s > 0) T.px(x, y, R ? at(R, s - 1 + (o.r0 ?? 0)) : lit(c, s)); } } }

// ---- depth: fog a painted layer toward the sky tone of its rows, snapped to the master ramps -------------------------------------------------------------------------------
const SET = []; for (const R of [Dp, St, Sk, Cd, Mi, BS, CY, Cp.slice(0, 4), Bl.slice(0, 3), Wd.slice(0, 4), Ir, Bk, Br.slice(0, 4), Lf]) for (const c of R) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); export const nearest = (c) => { let r = NN.get(c); if (r) return r; const R = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R) ** 2 + (b - G) ** 2 + (d - B) ** 2; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export function fog(B, t, H, so) { const tone = so.fogTo ?? skyTone(H * 0.72, H, so), cache = new Map(); for (let i = 0; i < B.d.length; i++) { const c = B.d[i]; if (!(c >>> 24)) continue; let r = cache.get(c); if (r === undefined) { r = nearest(mix(c, tone, t) | 0xff000000); cache.set(c, r); } B.d[i] = r; } }
export function rimF(B, t, H, so) { const src = new Uint32Array(B.d), A = (x, y) => (y >= 0 && y < H ? src[y * W + (((x % W) + W) % W)] >>> 24 : 0), tone = so.fogTo ?? skyTone(H * 0.72, H, so);
  const rc = nearest(mix(St[5], tone, Math.min(0.85, t * 1.1)) | 0xff000000), rr = nearest(mix(St[4], tone, Math.min(0.85, t * 1.1)) | 0xff000000);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!A(x, y)) continue; if (!A(x, y - 1)) B.d[y * W + x] = rc; else if (!A(x + 1, y)) B.d[y * W + x] = rr; } }
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// a strip: the sky, then layers: ctx.layer(t, fn, o) paints fn(B, H) on a clear wrapping layer, fogs it by t, rims it, lays it on, then its lights (B.L) over the fog
export const strip = (H, so, fn) => () => { const T = new Cv(W, H, true); sky(T, H, so);
  const ctx = { H, T, so, layer(t, f, o = {}) { const B = new Cv(W, H, true); f(B, H); for (const d of B.doors) (T.doors = T.doors || []).push(d); if (t > 0 && !globalThis.__NOFOG) fog(B, t, H, so); if (o.rim !== false) rimF(B, t, H, so); comp(T, B); for (const l of B.L) l(T); return B; } };
  fn(ctx, H, T); return T; };

// ---- silhouettes: a wrapping mask in depth values (2 far, 1 middle, 3 near), a moon rim on tops and right edges; inner lines and lights laid after ---------------------------
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); this.after = []; }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  cat(x0, y0, x1, y1, sag, w = 1, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); for (let i = 0; i <= n; i++) { const t = i / n; for (let j = 0; j < w; j++) this.set(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * sag * t * (1 - t) + j, v); } }
  // a canvas-like proxy so kit painters (thorn, ...) can draw into the mask with value v
  as(v) { const S = this; return { px: (x, y) => S.set(x, y, v), seg: (x0, y0, x1, y1, w) => S.seg(x0, y0, x1, y1, w, v), rect: (x, y, w, h) => S.rect(x, y, x + w, y + h, v), poly: (p) => S.poly(p, v), hline: (a, b, y) => S.rect(a, y, b + 1, y + 1, v), vline: (x, a, b) => S.rect(x, a, x + 1, b + 1, v), get: () => 0, a: () => 0, X: (x) => x, L: [], flames: [], doors: [] }; }
  paint(T, o = {}) { const B = { 1: o.base ?? Dp[1], 2: o.base2 ?? Dp[2], 3: o.base3 ?? Dp[0], 4: o.base4 ?? Dp[3] }, RT = { 1: o.rimT ?? St[3], 2: o.rimT2 ?? St[3], 3: o.rimT3 ?? St[2], 4: St[4] }, RR = { 1: o.rimR ?? St[2], 2: o.rimR2 ?? St[2], 3: o.rimR3 ?? Dp[3], 4: St[3] }, rank = { 0: -1, 4: 0, 2: 1, 1: 2, 3: 3 };
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; let c = B[v]; if (rank[this.get(x, y - 1)] < rank[v]) c = RT[v]; else if (rank[this.get(x + 1, y)] < rank[v]) c = RR[v]; T.px(x, y, c); } }
}
export const silStrip = (H, fn, o = {}) => () => { const T = new Cv(W, H, true), S = new Sil(H), post = fn(S, T, H); S.paint(T, o); for (const l of S.after) l(T); if (typeof post === 'function') post(T, H, S); return T; };
// a dim warm pane (a far window lit from within): two values, at least 2 x 2
export const pane = (T, x, y, w = 2, h = 3, k = 0) => { T.rect(x, y, w, h, Wd[2 + k]); if (h > 2) T.rect(x, y + h - 1, w, 1, Wd[1 + k]); };
// brazier coals far off: a dim red-orange cluster of 3 x 2 on a dark basket (no glow baked)
export const coals = (T, x, y) => { T.rect(x - 2, y, 5, 2, Dp[0]); T.rect(x - 1, y - 1, 3, 1, Fl[0]); T.px(x, y - 2, Cp[3]); T.px(x, y - 1, Fl[1]); };

// ---- CASTLE VELSCOUR: one geometry, painted shaded or as a mask ------------------------------------------------------------------------------------------------------------
// parts in back-to-front order, scaled by s about (cx, yb) (yb: the line of the crag top under it). kinds: tower (square or round, a cap: cone | pyr | needle | dome | flat),
// wall (a curtain with spikes), hall (a gabled hall), arcade (a bridge on arches). Openings: wins [[dy, n]] slits; bel (an open belfry with its bell: sky shows through);
// clock (a dim face). lit: indices of slits lit from within (a few, dim); red: the throne-room window high in the spire.
export function castleParts(s = 1) { const P = [];
  const tw = (x, w, h, cap, ch, o = {}) => P.push({ k: 'tower', x: x * s, w: Math.max(3, Math.round(w * s)), h: h * s, cap, ch: ch * s, ...o });
  // back rank (seen over the walls): two far drums, the high block of the old keep, the great hall and the glass house
  tw(-150, 14, 70, 'cone', 24, { round: true, back: true }); tw(122, 16, 84, 'cone', 28, { round: true, back: true, wins: [[30, 1]] }); tw(-16, 34, 112, 'pyr', 16, { back: true, wins: [[20, 2]] });
  P.push({ k: 'hall', x0: -132 * s, x1: -64 * s, h: 50 * s, rise: 30 * s, wins: 5 });
  P.push({ k: 'hall', x0: 40 * s, x1: 98 * s, h: 40 * s, rise: 16 * s, glass: true });
  // the keep and the Throne Spire over it (the throne-room window a dull red)
  tw(8, 56, 92, 'flat', 0, { wins: [[22, 3], [50, 3], [74, 2]], turrets: true });
  tw(12, 18, 150, 'needle', 44, { wins: [[34, 1], [64, 1]], red: 136, finial: 'horns' });
  // the bell tower (the castle's device: its bell hangs in the open belfry, a bell finial) and the clock tower; the observatory drum with its dome
  tw(-50, 24, 120, 'pyr', 26, { bel: [98, 20], wins: [[40, 1], [66, 1]], finial: 'bell' });
  tw(70, 18, 104, 'cone', 24, { clock: [82, 6], wins: [[40, 1]] });
  tw(106, 26, 62, 'dome', 13, { round: true, slit: true });
  P.push({ k: 'arcade', x0: 36 * s, x1: 61 * s, y: 62 * s, h: 14 * s, n: 2 });
  // the curtain on the crag edge, spiked, and its drum towers
  P.push({ k: 'wall', x0: -192 * s, x1: 182 * s, h: 24 * s });
  tw(-188, 22, 50, 'cone', 26, { round: true, wins: [[20, 1]] }); tw(-104, 18, 38, 'cone', 20, { round: true }); tw(40, 20, 42, 'cone', 22, { round: true, wins: [[16, 1]] }); tw(178, 22, 54, 'cone', 28, { round: true, wins: [[22, 1]] });
  return P; }
// the cap of a tower as a flat shape: returns the polygon over the tower top (y up negative from top yt)
const capPoly = (p, cx, yt) => { const hw = p.w / 2, ov = Math.max(1, Math.round(p.w * 0.12)); if (p.cap === 'cone' || p.cap === 'pyr') return [[cx - hw - ov, yt], [cx, yt - p.ch], [cx + hw + ov, yt]]; if (p.cap === 'needle') return [[cx - hw - 1, yt], [cx - 1, yt - p.ch], [cx + 1, yt - p.ch], [cx + hw + 1, yt]]; return null; };
export function castleSil(S, cx, yb, s = 1, o = {}) { const v = o.v ?? 1, vb = o.vb ?? 2; for (const p of castleParts(s)) { const val = p.back ? vb : v;
    if (p.k === 'tower') { const x0 = Math.round(cx + p.x - p.w / 2), yt = Math.round(yb - p.h); S.rect(x0, yt, x0 + p.w, yb + 4, val); const cp = capPoly(p, cx + p.x, yt); if (cp) S.poly(cp, val); if (p.cap === 'dome') S.ell(cx + p.x, yt, p.w / 2, p.ch, val);
      if (p.cap === 'flat') { for (let x = x0 - 1; x < x0 + p.w + 1; x += Math.max(3, Math.round(4 * s))) S.rect(x, yt - Math.round(3 * s), x + Math.max(1, Math.round(2 * s)), yt, val); if (p.turrets) for (const tx of [x0 + 1, x0 + p.w - 1]) { S.rect(tx - 3 * s, yt - 10 * s, tx + 3 * s, yt, val); S.poly([[tx - 4 * s, yt - 10 * s], [tx, yt - 22 * s], [tx + 4 * s, yt - 10 * s]], val); } }
      if (p.bel) { const by = Math.round(yb - p.bel[0]), bh = Math.round(p.bel[1]), bw = Math.round(p.w * 0.5); S.rect(cx + p.x - bw / 2, by - bh, cx + p.x + bw / 2, by, 0); S.ell(cx + p.x, by - bh, bw / 2, bw / 2, 0); S.rect(cx + p.x - bw / 2, by - bh + 1, cx + p.x + bw / 2, by - bh + 1 + Math.round(2 * s), val); const bl = Math.round(bh * 0.55); S.poly([[cx + p.x - bl * 0.45, by - bh + 3 * s + bl], [cx + p.x - bl * 0.25, by - bh + 3 * s], [cx + p.x + bl * 0.25, by - bh + 3 * s], [cx + p.x + bl * 0.45, by - bh + 3 * s + bl]], val); }
      if (p.finial) S.rect(cx + p.x - 0.5, yt - p.ch - 6 * s, cx + p.x + 1, yt - p.ch, val); }
    else if (p.k === 'wall') { S.rect(cx + p.x0, yb - p.h, cx + p.x1, yb + 4, val); for (let x = cx + p.x0; x < cx + p.x1; x += Math.max(3, Math.round(4 * s))) S.rect(x, yb - p.h - Math.round(3 * s), x + 1, yb - p.h, val); }
    else if (p.k === 'hall') { S.rect(cx + p.x0, yb - p.h, cx + p.x1, yb + 4, val); S.poly([[cx + p.x0 - 1, yb - p.h], [cx + (p.x0 + p.x1) / 2, yb - p.h - p.rise], [cx + p.x1 + 1, yb - p.h]], val); }
    else if (p.k === 'arcade') { S.rect(cx + p.x0, yb - p.y - 3 * s, cx + p.x1, yb - p.y, val); } } }
// shaded: each part in its own value bands (round drums by column, flat fronts with a lit right edge, caps lit on the right half), string courses, slits, the belfry open
export function castle(B, cx, yb, s = 1, o = {}) { const R = o.R ?? BS, t0 = o.t ?? 2.2, lights = [], dark = Dp[0];
  // the crag it stands on (default on): a basalt massif under the curtain falling away steeply at both ends, so the castle never sits on a cloud
  if (o.crag !== false) { const hw0 = 196 * s + 6, J = (x) => Math.round(3 * (pn(x, 16, (o.seed ?? 1) + 40) - 0.5));
    cragMasses(B, [{ x0: Math.round(cx - hw0 - 60), x1: Math.round(cx + hw0 + 60), top: (x) => yb - 3 + Math.round(Math.max(0, Math.abs(wrapd(x, cx)) - hw0 + 14) * 1.3) + J(x), step: 4, cleft: false, t: -0.5 }], B.h, { seed: (o.seed ?? 1) + 50, w: [Math.max(3, Math.round(9 * s)), Math.max(5, Math.round(15 * s))], soft: true, jmin: 5, jmax: 14 }); }
  for (const p of castleParts(s)) { const tb = t0 - (p.back ? 0.8 : 0);
    if (p.k === 'tower') { const x0 = Math.round(cx + p.x - p.w / 2), yt = Math.round(yb - p.h), xc = cx + p.x;
      for (let y = yt; y < yb + 4; y++) for (let x = x0; x < x0 + p.w; x++) { const u = (x - x0 + 0.5) / p.w; let v = p.round ? tb + (u < 0.22 ? -1 : u < 0.55 ? 0 : u < 0.84 ? 0.9 : 1.6) : tb + (x >= x0 + p.w - Math.max(2, Math.round(2 * s)) ? 1.1 : x === x0 ? -1 : 0);
        if (((yb - y) % Math.max(6, Math.round(18 * s))) === 0) v -= 0.9; B.px(x, y, at(R, v)); }
      const cp = capPoly(p, xc, yt); if (cp) B.poly(cp, (x) => at(R, tb + (x >= xc ? (p.cap === 'pyr' ? 1.2 : x - xc > p.w * 0.25 ? 1.7 : 0.8) : -0.6)));
      if (p.cap === 'dome') for (let y = Math.floor(yt - p.ch); y < yt; y++) for (let x = Math.floor(xc - p.w / 2); x < xc + p.w / 2; x++) { const u = (x + 0.5 - xc) / (p.w / 2), w = (y + 0.5 - yt) / p.ch; if (u * u + w * w > 1) continue; B.px(x, y, at(R, tb + (u * 0.7 - w * 0.7 > 0.45 ? 1.8 : u > -0.2 ? 0.7 : -0.6))); }
      if (p.cap === 'flat') { for (let x = x0 - 1; x < x0 + p.w + 1; x += Math.max(3, Math.round(4 * s))) B.rect(x, yt - Math.round(3 * s), Math.max(1, Math.round(2 * s)), Math.round(3 * s), at(R, tb + 0.8)); B.hline(x0 - 1, x0 + p.w, yt, at(R, tb + 1.2));
        if (p.turrets) for (const tx of [x0 + 1, x0 + p.w - 1]) { B.rect(tx - 3 * s, yt - 10 * s, 6 * s, 10 * s, (x) => at(R, tb + (x > tx + 1 ? 1 : 0))); B.poly([[tx - 4 * s, yt - 10 * s], [tx, yt - 22 * s], [tx + 4 * s, yt - 10 * s]], (x) => at(R, tb + (x >= tx ? 1.5 : -0.5))); } }
      if (p.finial === 'bell') { B.rect(xc - 0.5, yt - p.ch - 6 * s, 1, 6 * s, Ir[2]); K.bell(B, xc, Math.round(yt - p.ch - 6 * s - 4 * s), Math.max(3, Math.round(5 * s)), { dull: 1.5 }); }
      else if (p.finial) B.rect(xc - 0.5, yt - p.ch - 7 * s, 1, 7 * s, Ir[2]);
      for (const [dy, n] of p.wins || []) for (let i = 0; i < n; i++) { const wx = Math.round(xc + (i - (n - 1) / 2) * Math.max(4, 9 * s)), wy = Math.round(yt + dy * s); B.rect(wx - 1, wy, Math.max(2, Math.round(2 * s)), Math.max(4, Math.round(8 * s)), dark); if (hash(wx, wy, o.seed ?? 3) > (o.litP ?? 0.72)) lights.push([wx - 1, wy + 1, Math.max(2, Math.round(2 * s)), Math.max(3, Math.round(6 * s))]); }
      if (p.slit) B.rect(Math.round(xc - s), Math.round(yt - p.ch * 0.8), Math.max(1, Math.round(2 * s)), Math.round(p.ch * 0.8 + 6 * s), dark);
      if (p.red) { const ry = Math.round(yb - p.red * s); B.rect(Math.round(xc - 2 * s), ry, Math.max(2, Math.round(4 * s)), Math.max(4, Math.round(9 * s)), dark); lights.push([Math.round(xc - 2 * s) + 0, ry + 1, Math.max(2, Math.round(4 * s)), Math.max(3, Math.round(7 * s)), 'red']); }
      if (p.clock) { const ccy = Math.round(yb - p.clock[0] * s), r = Math.max(3, Math.round(p.clock[1] * s)); for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r) continue; B.px(Math.round(xc) + x, ccy + y, d > r - 1.2 ? at(R, tb + 2) : at(Mb, 2 + (x > 0 ? 0.5 : 0))); } B.vline(Math.round(xc), ccy - r + 2, ccy, Dp[0]); B.hline(Math.round(xc), Math.round(xc) + r - 2, ccy, Dp[0]); }
      if (p.bel) { const by = Math.round(yb - p.bel[0] * s), bh = Math.round(p.bel[1] * s), bw = Math.round(p.w * 0.5), bx = Math.round(xc - bw / 2);
        for (let y = by - bh - Math.ceil(bw / 2); y < by; y++) for (let x = bx; x < bx + bw; x++) { const dy = (by - bh) - y; if (dy > 0 && Math.hypot(x + 0.5 - xc, dy) > bw / 2) continue; B.px(x, y, 0); }
        B.hline(bx, bx + bw - 1, by - bh + 1, Ir[1]); B.hline(bx, bx + bw - 1, by, at(R, tb + 1.4)); K.bell(B, xc, by - bh + 2, Math.max(4, Math.round(bh * 0.6)), { dull: 1 }); } }
    else if (p.k === 'wall') { const yt = Math.round(yb - p.h); for (let y = yt; y < yb + 4; y++) for (let x = Math.round(cx + p.x0); x < cx + p.x1; x++) B.px(x, y, at(R, t0 - 0.2 + (((yb - y) % Math.max(5, Math.round(12 * s))) === 0 ? -0.8 : 0))); B.hline(Math.round(cx + p.x0), Math.round(cx + p.x1), yt, at(R, t0 + 1.4)); K.spikes(B, Math.round(cx + p.x0), Math.round(cx + p.x1), yt, { pitch: Math.max(3, Math.round(5 * s)), h: Math.max(2, Math.round(5 * s)) }); }
    else if (p.k === 'hall') { const x0 = Math.round(cx + p.x0), x1 = Math.round(cx + p.x1), yt = Math.round(yb - p.h), mid = (x0 + x1) / 2; for (let y = yt; y < yb + 4; y++) for (let x = x0; x < x1; x++) B.px(x, y, at(R, tb + (x >= x1 - 2 ? 1 : 0)));
      B.poly([[x0 - 1, yt], [mid, yt - p.rise], [x1 + 1, yt]], (x, y) => p.glass ? ((Math.round(x - x0) % Math.max(4, Math.round(7 * s)) === 0 || (yt - y) % Math.max(3, Math.round(6 * s)) === 0) ? Ir[1] : at(Gl, x > mid ? 1.4 : 0.6)) : at(R, tb + (x >= mid ? 1.3 : -0.5)));
      if (p.wins) for (let i = 0; i < p.wins; i++) { const wx = Math.round(x0 + (i + 0.7) * (x1 - x0) / (p.wins + 0.4)), wy = Math.round(yt + 10 * s); B.rect(wx, wy, Math.max(2, Math.round(2 * s)), Math.max(5, Math.round(22 * s)), dark); B.px(wx, wy - 1, dark); if (i === 1 || i === 3) lights.push([wx, wy + 2, Math.max(2, Math.round(2 * s)), Math.max(3, Math.round(18 * s))]); } }
    else if (p.k === 'arcade') { const y = Math.round(yb - p.y); B.rect(Math.round(cx + p.x0), y - Math.round(3 * s), Math.round(p.x1 - p.x0), Math.round(3 * s), at(R, t0 + 0.6)); } }
  return lights; }
// the lights of the castle, laid after the fog: dim warm slits; the throne window a dull red
export const castleLights = (T, lights) => { for (const [x, y, w, h, kd] of lights) { if (kd === 'red') { T.rect(x, y, w, h, Cp[1]); T.rect(x, y + 1, w, Math.max(1, h - 3), Cp[2]); } else pane(T, x, y, w, h); } };

// ---- the road and the crag ------------------------------------------------------------------------------------------------------------------------------------------------
// the switchback road at the foot of a near strip: a kerb line lit along its top, ribbed setts (stone ribs across the way for hooves), a rubble bed under it
export function road(T, h, o = {}) { const H = T.h, sd = o.seed ?? 5; for (let x = 0; x < W; x++) for (let y = H - h; y < H; y++) { const ly = y - (H - h), rib = ((x + (o.off ?? 0)) % 7) < 2; let v;
    if (ly === 0) v = 4; else if (ly === 1) v = 3; else if (ly < 5) v = rib ? 3 : 1.6; else v = 1.4 + (vnoise(x / 4, y / 3, sd) > 0.6 ? 0.8 : 0) - (ly > h - 3 ? 0.6 : 0); T.px(x, y, at(o.R ?? BS, v)); } }
// a crag profile line: hills that wrap
export const crag = (x, base, amp, sd = 1) => Math.round(base - amp * fb(x, sd));

// ---- the lower halves: each strip its own construction from the area's families (never one stamp under all of them) ------------------------------------------------
// a ROCK-CUT FACE: the living rock dressed by the pick in beds of 20..34, each bed's tool marks slanting one way (the next bed the other), short parallel grooves in
// staggered rows; a few wavy natural fissures (ink, a lit right lip); a bedding line between beds (ink, a lit lip under). Wraps at W.
export function rockcut(B, y0, y1, o = {}) { const sd = o.seed ?? 3, R = o.R ?? BS, t0 = o.t ?? 2.4, beds = []; let y = y0, k = 0; while (y < y1) { const h = 20 + Math.floor(hash(k, 1, sd) * 15); beds.push([y, Math.min(y1, y + h), k]); y += h; k++; }
  const fis = [0, 1, 2, 3, 4].map((i) => [Math.floor(hash(i, 7, sd) * W), hash(i, 8, sd) * 6]);
  for (const [ya, yb, kb] of beds) { const dir = kb & 1 ? 1 : -1, ph = Math.floor(hash(kb, 3, sd) * 8);
    for (let yy = ya; yy < yb; yy++) for (let x = 0; x < W; x++) { const pl = pn(x, 64, sd + kb, 0), u = pl > 0.62 ? 0.5 : pl < 0.34 ? -0.5 : 0; let v = t0 + u + (o.vol ? o.vol(x, yy) : 0);
        if (yy === ya) { B.px(x, yy, Dp[0]); continue; } if (yy === ya + 1) v += 1.4;
        const cx = (((x + ph + dir * (yy - ya)) % 8) + 8) % 8, row = Math.floor((yy - ya - 2) / 5), cy = (yy - ya - 2) % 5; if (o.tool !== false && yy > ya + 2 && yy < yb - 1 && hash(Math.floor((((x + dir * (yy - ya) + ph) % W) + W) % W / 8), row, sd + kb) > 0.3 && cy < 4) { if (cx === 0) v -= 1.6; else if (cx === 1) v += 0.9; }
        B.px(x, yy, at(R, v)); } }
  // fissures: jagged (a random walk of short straight runs), each across one or two beds, ink with a lit right lip and a dark shadow left
  fis.forEach(([fx], i) => { const bi = Math.floor(hash(i, 9, sd) * Math.max(1, beds.length - 1)), ya = beds[bi][0] + 1, yz = beds[Math.min(beds.length - 1, bi + (hash(i, 10, sd) > 0.5 ? 1 : 0))][1] - 1; let x = fx;
    for (let yy = ya; yy < yz; yy++) { if (hash(i, yy, sd + 2) > 0.62) x += hash(i, yy, sd + 3) > 0.5 ? 1 : -1; B.px(x - 1, yy, at(R, t0 - 1)); B.px(x, yy, Dp[0]); B.px(x + 1, yy, at(R, t0 + 1.4)); } }); }
// COURSED stone: courses of uneven height (o.ch .. o.ch + 5), stones of uneven length (o.bw +- 40%), each with a lit top row and right arris, a dark foot; small pinning
// stones in some vertical joints; o.boss: rock-faced bosses (the gate-stone) instead of a dressed face. Wraps at W.
export function coursed(B, y0, y1, o = {}) { const sd = o.seed ?? 5, R = o.R ?? CY, t0 = o.t ?? 2.3, ch0 = o.ch ?? 11, bw0 = o.bw ?? 30; let y = y1, r = 0;
  while (y > y0) { const ch = ch0 + Math.floor(hash(r, 1, sd) * 6), ya = Math.max(y0, y - ch), ph = Math.floor(hash(r, 2, sd) * bw0), cuts = []; let x = 0, k = 0;
    while (x < W) { let bw = Math.round(bw0 * (0.6 + hash(r, k + 3, sd) * 0.8)); if (W - (x + bw) < bw0 * 0.5) bw = W - x; cuts.push([x, x + bw, k]); x += bw; k++; }
    for (const [a, b, kk] of cuts) { const tv = (hash(r, kk + 40, sd) - 0.5) * 0.9, pin = hash(r, kk + 60, sd) > 0.6;
      for (let yy = ya; yy < y; yy++) for (let xx = a; xx < b; xx++) { const lx = xx - a, ly = yy - ya, X = xx + ph; let v = t0 + tv;
        if (o.mask && !o.mask(((X % W) + W) % W, yy)) continue; if (lx === 0 || ly === 0) { B.px(X, yy, Dp[0]); continue; } if (pin && lx < 4 && ly > 2 && ly < 5) { B.px(X, yy, at(R, t0 + (ly === 3 ? 1 : -0.5))); continue; }
        if (o.boss) { const m = 2; if (ly <= m || lx <= m || lx >= b - a - m || ly >= ch - m) v -= 0.5; else { const n = vnoise(X / 6, yy / 5, sd + r); v += 0.3 + (n > 0.64 ? 0.7 : n < 0.3 ? -0.7 : 0); if (ly - m - 1 < 2) v += 1.2; else if (y - 1 - yy - m < 2) v -= 1.2; } }
        else { if (ly === 1) v += 1.5; else if (lx >= b - a - 2) v += 0.7; else if (yy === y - 1) v -= 0.8; if (vnoise(X / 7, yy / 4, sd + 5) > 0.76) v -= 0.6; }
        B.px(X, yy, at(R, v)); } }
    y = ya; r++; } }
// a STEPPED FOOTING: n courses of great long slabs, each course standing proud of the one above (a lit lip along its top, the shadow of the course above on it)
export function footing(B, ys, yb, o = {}) { const n = o.n ?? 3, sd = o.seed ?? 7, h = (yb - ys) / n, R = o.R ?? CY;
  for (let i = 0; i < n; i++) { const ya = Math.round(ys + i * h), yz = Math.round(ys + (i + 1) * h), ph = Math.floor(hash(i, 1, sd) * 60); let x = 0, k = 0; const cuts = [];
    while (x < W) { let bw = 46 + Math.floor(hash(i, k + 2, sd) * 50); if (W - (x + bw) < 30) bw = W - x; cuts.push([x, x + bw, k]); x += bw; k++; }
    for (const [a, b, kk] of cuts) for (let yy = ya; yy < yz; yy++) for (let xx = a; xx < b; xx++) { const X = xx + ph, ly = yy - ya, lx = xx - a; let v = (o.t ?? 2.2) + 0.25 * i + (hash(i, kk + 30, sd) - 0.5) * 0.7;
      if (lx === 0) { B.px(X, yy, Dp[0]); continue; } if (ly === 0) { B.px(X, yy, St[4]); continue; } if (ly === 1) v += 1.2; else if (ly < 4 && i > 0) v += 0; if (ly >= yz - ya - 1) { B.px(X, yy, Dp[0]); continue; }
      if (lx >= b - a - 2) v += 0.6; if (vnoise(X / 8, yy / 3, sd + i) > 0.74) v -= 0.7; B.px(X, yy, at(R, v)); } } }
// a RETAINING KERB at the foot of a talus: long low kerb stones on the road's back edge, lit along the top, a dark foot
export function kerb(B, y, h = 10, o = {}) { const sd = o.seed ?? 9; let x = Math.floor(hash(1, 1, sd) * 20), k = 0; const x0 = x;
  while (x < x0 + W) { let bw = 28 + Math.floor(hash(k, 2, sd) * 26); if (x0 + W - (x + bw) < 20) bw = x0 + W - x; for (let yy = y - h; yy < y; yy++) for (let xx = x; xx < x + bw; xx++) { const lx = xx - x, ly = yy - (y - h);
      B.px(xx, yy, lx === 0 || yy === y - 1 ? Dp[0] : ly === 0 ? St[4] : at(CY, 2.4 + (ly === 1 ? 1.2 : 0) + (lx >= bw - 2 ? 0.6 : 0) + (hash(k, 5, sd) - 0.5) * 0.6 - (ly > h - 3 ? 0.6 : 0))); } x += bw; k++; } }
