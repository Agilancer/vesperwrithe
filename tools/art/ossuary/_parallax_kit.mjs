// The Ossuary Catacombs parallax kit: strips of 512 that wrap left-right (every Cv write wraps, every texture is keyed on x modulo 512). UNDERGROUND: there is no sky
// and no moon disc. The far layers are DEEPER GALLERIES: what lies farther is darker and cooler (fogged toward the catacomb's own dark, snapping to master colours),
// and the only moonlight is the thin cold shafts dropping from the lucernaria (`shaft`, always under the shaft's mouth in the vault). The galleries are painted with the
// bgobj kit's own builders (one landmark, one design: the arcosolium, the loculus, the chandelier, the arms in bone, the bell-cote, the ossuary are the same in both).
// Opaque strips fill the whole band (vault at the top, floor at the foot: usable as r.par far layers and r.bands back walls). Silhouettes are wrapping masks in three
// depth values (the FAR one nearest the dust-lit dark) with a cold rim on tops and right edges, an opaque foot and alpha above, for laying over a farther strip.
// Far doorways and gallery mouths stay near life size (60..80 tall, never under 56); far lamps are a dim wick, never a glow.
import * as K from './_bgobj_kit.mjs';
import { mix, bayer } from '../px.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, hash, hx, pn, L, Dp, St, Lp, Lm, Hl, Mo, Mi, Wd, Ir, Bz, Fl, Cp, Fs, Mb, Wt, Po, Ea, Fc, Dt, Bn, Gb, Rb, Ru, Bt, TU, BN, PL, TL, OS, W } = K;
export const R = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);

// ---- depth: fog a painted layer toward the catacomb dark, snapping to master colours (warm tufa keeps its family, bone its plum, stone its blue) ---------------------
const SET = []; for (const Rr of [Dp, St, Lp, Hl, Dt, Fc, Ea, TU, BN, PL.slice(0, 4), OS, Mb.slice(0, 5), Wd.slice(0, 4), Ir.slice(0, 4), Mi, Ru.slice(0, 3), Fs.slice(0, 4), Bt.slice(0, 4), Rb, Wt, Po.slice(0, 5)]) for (const c of Rr) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); export const nearest = (c) => { let r = NN.get(c); if (r) return r; const R0 = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R0) ** 2 + (b - G) ** 2 + (d - B) ** 2; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export const DARK = Dp[1], DUST = Hl[1];
export function fog(B, t, tone = DARK) { const cache = new Map(); for (let i = 0; i < B.d.length; i++) { const c = B.d[i]; if (!(c >>> 24)) continue; const w = K.lit(c, 0); let r = cache.get(c); if (r === undefined) { r = isFlame(c) ? c : nearest(mix(c, tone, t) | 0xff000000); cache.set(c, r); } B.d[i] = r; } }
const FL = new Set(Fl); const isFlame = (c) => FL.has(c);
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// an opaque strip: ctx.layer(t, fn) paints fn(B, H) on a clear wrapping layer, fogs it by t toward the dark and lays it over what is there (B.L lights after the fog)
export const room = (H, fn, o = {}) => () => { const T = new Cv(W, H, true); T.rect(0, 0, W, H, o.bg ?? Dp[0]);
  const ctx = { H, T, layer(t, f) { const B = new Cv(W, H, true); f(B, H); if (t > 0) fog(B, t, o.tone ?? DARK); comp(T, B); for (const l of B.L) l(T); return B; } };
  fn(ctx, H, T); if (o.foot !== false) foot(T, o.ft ?? 4); return T; };
// the floor line at the strip's foot: a step darker, worn
export function foot(T, n = 4) { for (let y = T.h - n; y < T.h; y++) for (let x = 0; x < W; x++) { const c = T.get(x, y); if (c >>> 24 && hx(x >> 2, y, 3) < 0.45 + (y - (T.h - n)) / n) T.px(x, y, K.lit(c, -1)); } }
// a gallery floor band (yTop..H): trodden tufa grit, the lit top edge where the shaft light or the lamps fall, a foot-worn channel
export function floor(T, yTop, H, o = {}) { const b = o.b ?? 3; for (let y = yTop; y < H; y++) for (let x = 0; x < W; x++) { const d = y - yTop; let t = d === 0 ? b + 1 : d === 1 ? b : b - 1 - (d > 4 ? 0.6 : 0); if (d > 1 && pn(x, y, 16, 4, 61) > 0.66) t += 0.6; if (d > 1 && hx(x >> 1, y >> 1, 62) > 0.92) t -= 1; T.px(x, y, at(TU, t)); } }
// the vault at the top (0..yb): the tufa soffit seen from below, its lower edge a soft arris; o.luc: lucernaria mouths [[cx, w]] cut up through it
export function vaultBand(T, yb, o = {}) { const b = o.b ?? 2; K.tufa(T, 0, 0, W, yb, { b, seed: o.seed ?? 71, ref: yb, picks: 0.6 }); for (let x = 0; x < W; x++) { T.px(x, yb - 1, at(TU, b - 1)); T.px(x, yb, at(TU, b - 2)); }
  for (const [cx, w] of o.luc || []) K.lucMouth(T, cx, 0, yb, w); }
// a gallery seen deep through a mouth: the far wall at depth (dimmer, finer), its loculi, the floor, maybe a farther mouth; painted on the mouth's own canvas
export const deepGallery = (o = {}) => (B, w, h) => { const b = o.b ?? 1.6; K.tufa(B, 0, 0, w, h, { b, seed: o.seed ?? 5, picks: 0.6, ref: h });
  if (o.loc !== false) K.loculi(B, 2, w - 2, Math.round(h * 0.18), h - 14, { h: 12, gap: 4, wmin: 28, wmax: 40, sep: 5, child: 0, b, v: -1.5, seed: o.seed ?? 5 });
  if (o.far) K.mouth(B, w / 2 + (o.farX ?? 0), h - 4, Math.round(w * 0.42), Math.round(h * 0.6), { b: b - 0.6, kind: o.farKind ?? 'round' });
  for (let x = 0; x < w; x++) { B.px(x, h - 4, at(TU, b)); for (let y = h - 3; y < h; y++) B.px(x, y, at(TU, b - 1)); }
  fog(B, o.fog ?? 0.4); };

// ---- silhouettes: a wrapping mask coloured in one pass; values 1 middle, 2 far, 3 near, 4 a hollow (sockets, niches: darker than the mass), a cold rim on tops and
// right edges against anything farther; `lights` are painted after (a dim wick); `shafts` are laid over the alpha as cold haze in thin bands
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); this.lights = []; }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  // an arch opening cut back out of a mass: the hole set to `v` (0 = alpha), round head
  arch(cx, ys, hw, yb, v = 0) { for (let y = Math.floor(ys - hw); y < yb; y++) for (let x = Math.floor(cx - hw); x <= Math.ceil(cx + hw); x++) { const dx = Math.abs(x + 0.5 - cx); if (dx > hw) continue; if (y < ys && dx * dx + (ys - y - 0.5) ** 2 > hw * hw) continue; this.set(x, y, v); } }
  // a rough rock line from the foot up to base - amp * noise (a talus, a rubble bank)
  ridge(base, amp, v = 1, sd = 1, sc = 64) { for (let x = 0; x < W; x++) { const top = Math.round(base - amp * pn(x, 0, sc, 1, sd) - amp * 0.4 * pn(x, 0, 16, 1, sd + 1)); for (let y = top; y < this.h; y++) this.set(x, y, v); } }
  paint(T, o = {}) { const B = { 1: o.base ?? Dt[1], 2: o.base2 ?? Lp[2], 3: o.base3 ?? Dp[1], 4: o.hollow ?? Dp[0] }, RT = { 1: o.rimT ?? St[3], 2: o.rimT2 ?? Fc[1], 3: o.rimT3 ?? St[2], 4: Dp[0] }, RR = { 1: o.rimR ?? Hl[3], 2: Lp[3], 3: Dt[1], 4: Dp[0] }, rank = { 0: -1, 2: 0, 1: 1, 3: 2, 4: 3 };
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; let c = B[v]; if (v !== 4) { if (rank[this.get(x, y - 1)] < rank[v] && this.get(x, y - 1) !== 4) c = RT[v]; else if (rank[this.get(x + 1, y)] < rank[v] && this.get(x + 1, y) !== 4) c = RR[v]; } T.px(x, y, c); } }
}
export const silStrip = (H, fn, o = {}) => () => { const T = new Cv(W, H, true), S = new Sil(H), post = fn(S, T, H); S.paint(T, o); for (const l of S.lights) l(T); if (typeof post === 'function') post(T, H, S); return T; };
// a shaft of moonlight over ALPHA (a silhouette strip): thin cold bands of opaque haze, falling toward the lower left from (xm, ym), edges dithered, densest at the mouth
export function airShaft(T, xm, ym, yEnd, w, o = {}) { const sl = o.slant ?? 0.22, sd = o.seed ?? 4, len = Math.max(1, yEnd - ym);
  // TWO HARD BANDS of cold haze over the alpha: a core (Mi[1]) inside the beam (Mi[0]); dither only along their edges and where each dies away; dust in 2 px clusters
  for (let y = ym; y < yEnd; y++) { const q = (y - ym) / len, cx = xm - (y - ym) * sl, hw = w / 2 * (1 + q * 0.3), cw = hw * 0.42, fade = q > 0.7 ? (q - 0.7) / 0.3 : 0;
    for (let x = Math.floor(cx - hw - 1); x <= cx + hw + 1; x++) { if (T.a(x, y)) continue; const dx = x + 0.5 - cx; let n = Math.abs(dx - hw * 0.12) < cw && q < 0.6 ? 2 : Math.abs(dx) < hw ? 1 : 0;
      if (n === 2 && Math.abs(Math.abs(dx - hw * 0.12) - cw) < 1 && bayer(x, y) > 0.5) n = 1; if (n === 2 && q > 0.48 && bayer(x, y) < (q - 0.48) / 0.12) n = 1; if (n === 1 && Math.abs(dx) > hw - 1.5 && bayer(x, y) > 0.5) n = 0; if (n && fade && bayer(x + 1, y) < fade) n = 0;
      if (n) T.px(x, y, n === 2 ? Mi[1] : Mi[0]); } }
  for (let i = 0; i < (o.motes ?? 5); i++) { const y = ym + 8 + Math.floor(hash(i, 1, sd) * len * 0.7), xx = Math.round(xm - (y - ym) * sl + (hash(i, 2, sd) - 0.5) * w * 0.7); if (T.a(xx, y)) continue; T.px(xx, y, Mi[2]); T.px(xx + 1, y, Mi[2]); } }
// a skull pyramid as a mask: rows of skull outlines (7 wide) stepping in, each skull's sockets left as a hollow
export function silSkulls(S, cx, yb, n0, o = {}) { const v = o.v ?? 1, rows = o.rows ?? n0; for (let r = 0; r < rows; r++) { const n = n0 - r; if (n <= 0) break; const y = yb - (r + 1) * 6, x0 = Math.round(cx - n * 4);
  for (let i = 0; i < n; i++) { const x = x0 + i * 8; S.rect(x + 1, y, x + 6, y + 1, v); S.rect(x, y + 1, x + 7, y + 5, v); S.rect(x + 2, y + 5, x + 5, y + 6, v); S.set(x + 1, y + 2, 4); S.set(x + 2, y + 2, 4); S.set(x + 4, y + 2, 4); S.set(x + 5, y + 2, 4); S.set(x + 1, y + 3, 4); S.set(x + 4, y + 3, 4); } } }
