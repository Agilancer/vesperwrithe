// The Gallery of Mirrors parallax kit: strips of 512 that wrap left-right (every Cv write wraps, every texture is keyed on x modulo 512). It re-exports the bgobj kit,
// so a landmark is one design in a strip and as a background object (the plate mirror, the pier glass, the chandelier, the dome, the bridge arch, the veil).
// DEPTH IS VALUE: a far layer is painted whole, then fogged toward the gallery's dark and snapped back onto the master ramps (`fog`): farther = darker, cooler,
// flatter, finer. Opaque strips fill the band (bottom row and top-left corner opaque: r.par far layers and r.bands back walls; a back wall keeps its mean at 65 or
// under, its p90 at 110 or under). Silhouettes are alpha above an opaque foot, with a cold rim on tops and right edges (the moon is up and right). The MOON shows in one
// strip only (par_sil_gallery_front), VELSCOUR's towers in one far strip only (par_sil_castle). Far doorways stay 56 px or more.
import * as K from './_bgobj_kit.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, W, at, hash, hx, pn, pmod, lit, SV, LQ, MG, CR, VV, ST, WB, FX, NI, Dp, Ms, Po, Hm, Ir, Hi, Mb, St, Sk, Gv, Hr, Mo, mix } = K;

// ---- depth: fog a painted layer toward a far tone, snapping every colour back onto the wing's ramps (silver stays steel, lacquer stays deep, glass stays mist)
const SET = []; for (const R of [SV.slice(0, 7), LQ, MG.slice(0, 8), CR, VV, ST.slice(0, 7), WB.slice(0, 5), FX, NI, Ms, Po.slice(0, 5), Ir.slice(0, 4), Hi.slice(0, 3)]) for (const c of R) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); export const nearest = (c) => { let r = NN.get(c); if (r) return r; const R0 = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = 0.3 * (a - R0) ** 2 + 0.59 * (b - G) ** 2 + 0.11 * (d - B) ** 2 + 0.2 * ((a - b) - (R0 - G)) ** 2 + 0.2 * ((d - b) - (B - G)) ** 2; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export function fog(B, t, tone = Dp[1], keep = null) { const cache = new Map(); for (let i = 0; i < B.d.length; i++) { const c = B.d[i]; if (!(c >>> 24)) continue; if (keep && keep.has(c)) continue; let r = cache.get(c); if (r === undefined) { r = nearest((mix(c, tone, t) | 0xff000000) >>> 0); cache.set(c, r); } B.d[i] = r; } return B; }
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// an opaque strip: ctx.layer(t, fn) paints fn(B, H) on a clear wrapping layer, fogs it by t and lays it over what is there
export const room = (H, fn, o = {}) => () => { const T = new Cv(W, H, true); T.rect(0, 0, W, H, o.bg ?? Dp[1]);
  const ctx = { H, T, layer(t, f, tone) { const B = new Cv(W, H, true); f(B, H); if (t > 0) fog(B, t, tone ?? o.tone ?? Dp[1]); comp(T, B); for (const l of B.L) l(T); return B; } };
  fn(ctx, H, T); for (let x = 0; x < W; x++) { if (!T.a(x, H - 1)) T.px(x, H - 1, Dp[0]); if (!T.a(x, 0)) T.px(x, 0, Dp[0]); } return T; };
// a silhouette strip: painted whole on alpha, fogged by o.fog toward o.tone, then a cold rim on its tops and right edges against the air
export const sil = (H, fn, o = {}) => () => { const T = new Cv(W, H, true); const post = fn(T, H); if (o.fog) fog(T, o.fog, o.tone ?? Dp[1], o.keep); if (o.rim !== false && !T._rimmed) litRim(T, o.rimStep ?? 1, o.rimOnly);
  if (typeof post === 'function') post(T, H); for (let x = 0; x < W; x++) if (!T.a(x, H - 1)) T.px(x, H - 1, Dp[0]); return T; };
// lay a painted canvas onto T (alpha kept)
export const over = comp;

// ---- the gallery's own bands ------------------------------------------------------------------------------------------------------------------------------------
// the COVED CEILING at the top of a strip (0..yb): a cove of black lacquer with silver ribs at irregular places, the ribs' bosses, the cove's lit lower lip
export function cove(T, yb, o = {}) { const ribs = o.ribs ?? [20, 92, 150, 236, 300, 371, 440]; for (let y = 0; y < yb; y++) for (let x = 0; x < W; x++) { const q = y / yb; let v = q < 0.3 ? 0 : q < 0.7 ? 1 : 2; if (pn(x, y, 64, 8, o.seed ?? 3) > 0.7 && q > 0.3) v += 1; T.px(x, y, at(LQ, v)); }
  for (const rx of ribs) for (let y = 0; y < yb; y++) { const sp = Math.round((1 - y / yb) * 3); for (let k = -1; k <= 1; k++) T.px(rx + k + sp * 0, y, k === 1 ? at(SV, y > yb * 0.5 ? 5 : 4) : k === 0 ? at(SV, 3) : at(SV, 2)); }
  for (const rx of ribs) { const y = yb - 4; for (const [dx, dy, c] of [[-1, 0, SV[3]], [0, -1, SV[5]], [1, 0, SV[6]], [0, 1, SV[2]], [0, 0, SV[5]], [1, -1, SV[6]]]) T.px(rx + dx, y + dy, c); }
  for (let x = 0; x < W; x++) { T.px(x, yb - 1, at(SV, 5)); T.px(x, yb, at(LQ, 0)); } }
// a SKIRTING and the floor's edge at the foot (y0..H): a lacquer plinth with a silver fillet, the black-and-pewter floor's lit lip under it
export function skirting(T, y0, H, o = {}) { for (let y = y0; y < H; y++) for (let x = 0; x < W; x++) { const j = y - y0; T.px(x, y, j === 0 ? at(SV, 5) : j === 1 ? at(SV, 3) : y === H - 1 ? at(LQ, 0) : at(LQ, 1 + (j === 2 ? 1 : 0))); } }
// a field of silver-studded black VELVET (the veiled chamber, the Reflection's room): pile in long soft vertical crush marks, studs in a lozenge net (2 px each)
export function velvet(T, x0, y0, x1, y1, o = {}) { const p = o.pitch ?? 16; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const crush = pn(x, y, 8, 64, o.seed ?? 4); let v = 1 + (crush > 0.66 ? 1 : 0) + (crush > 0.86 ? 1 : 0); T.px(x, y, at(VV, v)); }
  if (o.studs !== false) for (let y = y0 + 4; y < y1 - 2; y += p / 2) for (let x = x0 + ((Math.floor((y - y0) / (p / 2)) % 2) ? p / 2 : 0); x < x1; x += p) { T.px(x, y, at(SV, 5)); T.px(x + 1, y, at(SV, 6)); T.px(x, y + 1, at(SV, 3)); T.px(x + 1, y + 1, at(SV, 4)); } }

// the cold rim of a silhouette: every opaque pixel with air above it or to its right steps up its own ramp (one continuous line along the upper-right edges)
export function litRim(T, d = 1, only = null) { const src = new Uint32Array(T.d), w = T.w, h = T.h, A = (x, y) => (y < 0 || y >= h ? (y < 0 ? 0 : 1) : src[y * w + pmod(x, w)] >>> 24);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!A(x, y) || (only && !only(x, y))) continue; if (!A(x, y - 1) || !A(x + 1, y) || (!A(x + 1, y - 1) && !A(x, y - 1))) T.d[y * w + x] = lit(src[y * w + x], d); } }
// a silhouette's value in three depths: paint fn's shapes, then flatten them onto a ramp by value bands (fl: the ramp, keeping hollows a step down)
export function flatten(T, R, cut = [30, 55, 80], rim = true) { const kk = new Int8Array(T.d.length).fill(-1); for (let i = 0; i < T.d.length; i++) { const c = T.d[i]; if (!(c >>> 24)) continue; const l = K.lum(c); let k = 0; for (const q of cut) if (l > q) k++; kk[i] = k; T.d[i] = at(R, k); }
  if (!rim) return; T._rimmed = true; const w = T.w, h = T.h, A = (x, y) => (y < 0 ? false : y >= h ? true : kk[y * w + pmod(x, w)] >= 0);
  // the rim: every pixel with air above or to its right (or up-right past a corner) one step up the SAME ramp; a continuous 1 px line along the upper-right edges
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (kk[i] < 0) continue; if (!A(x, y - 1) || !A(x + 1, y) || !A(x + 1, y - 1)) T.d[i] = at(R, Math.min(R.length - 1, kk[i] + 1)); } }
