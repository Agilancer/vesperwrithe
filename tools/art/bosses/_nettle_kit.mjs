// MOTHER NETTLE's stuffs and small parts: cane, bark, straw, linen, iron, leaf and rose. See _nettle.mjs. Skipped by tools/bake_packs.mjs (the leading
// underscore). Space: x right, y down, z toward the eye; she faces right, a little to the eye.
import { C } from '../px.mjs';
import { Frame } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, stage, rad } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
const { sin, cos, abs, max, min, PI, hypot, floor, atan2 } = Math, TAU = PI * 2;
const F = PAL.FOES_BEASTS, B2 = PAL.BOSSES_2, B3 = PAL.BOSSES_3, E = PAL.ENV;
export const CANE = F.stem, WOOD = F.root, ASH = B2.vellum, LEAF = F.leaf, PETAL = F.petal, WHITE = B2.vellum, STRAW = (Object.values(PAL).find((g) => g && g.hemp && g.sack) || {}).hemp, MOSS = F.mold, EARTH = E.earth, RED = E.carpet, LINEN = PAL.FOES_BEASTS.quill, IRON = E.iron, SPORE = F.spore, BARK = F.bark, RUST = F.boar;
const RAMPS = [CANE, WOOD, ASH, LEAF, PETAL, STRAW, LINEN, IRON, SPORE, BARK, RUST, MOSS, EARTH, RED];
export const num = (c) => (typeof c === 'number' ? c : C(c)), STEP = stepUp(RAMPS), KEEP = new Set(SPORE.slice(3).map(num));
export const CUT = { 4: [0.2, 0.46, 0.76], 5: [0.16, 0.36, 0.6, 0.86], 6: [0.12, 0.28, 0.46, 0.66, 0.9], 7: [0.1, 0.22, 0.37, 0.54, 0.73, 0.94], 8: [0.07, 0.17, 0.29, 0.43, 0.59, 0.76, 0.93] };
const HV = V.unit([0.4, -0.52, 1.1]); export const glint = (n, k) => max(0, V.dot(n, HV)) ** k;
export const h1 = (i, s = 0) => { let n = Math.imul((i | 0) + 17, 374761393) ^ Math.imul((s | 0) + 5, 668265263); n = Math.imul(n ^ (n >>> 13), 1103515245); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
export const ID = frameOf([0, 0, 0], 0, 0);
export function cast(W, H, OX, OY, G, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(G).shade(); for (const q of o.plots || []) Q.plot(...q); Q.tidy(o.tidy ?? 2).seams(o.seam ?? 1.8); const T = new Frame(W, H, OX, OY); Q.bake(T.img); if (!o.dull) rim(T.img, STEP); T.finish(); settle(T.img, KEEP); T.pic = Q; return T; }
export const into = (G) => (name, solids, mat, x = {}) => { if (solids.length) G.push({ name, solids, mat, eps: 0.5, ao: 0.4, cast: 0.12, ...x }); };
export const tube = (Q, R, k = 3) => Q.slice(1).map((q, i) => cone(Q[i], q, R[i], R[i + 1], k));
export const spline = (P, n) => Array.from({ length: n + 1 }, (_, i) => { const f = (i / n) * (P.length - 1), j = min(P.length - 2, floor(f)), u = f - j, a = P[max(0, j - 1)], b = P[j], c = P[j + 1], d = P[min(P.length - 1, j + 2)]; return [0, 1, 2].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * u + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * u * u + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * u * u * u)); });
const plain = (R, sp, pw) => (dv = 0) => (q, n, v) => ({ R, v: v * 0.94 + dv + glint(n, pw) * sp, cuts: CUT[R.length] });
export const cane = plain(CANE, 0.24, 14), wood = plain(WOOD, 0.2, 14), bark = plain(BARK, 0.14, 12), linen = plain(LINEN, 0.06, 8), iron = plain(IRON, 0.5, 18);
export const dusk = (m, d = 0.24) => (q, n, v) => { const o = m(q, n, v - d); return o.fix ? { ...o, i: max(0, o.i - 1) } : o; };

// a nettle leaf from p, its rib along d for L, its face toward n; sawn at the edge, its veins running out to the teeth. curl: how far its tip hangs
export function leaf(G, p, d, n, L, w, { dv = 0, curl = 0.3, R = LEAF, z = 0 } = {}) {
  const A = V.unit(d), N0 = V.unit(V.sub(n, V.mul(A, V.dot(n, A)))), S = V.cross(A, N0), Q = [], rr = [];
  for (let i = 0; i <= 6; i++) { const t = i / 6; Q.push(V.add(V.add(p, A, L * t), [0, 1, 0], curl * L * t * t * 0.5)); rr.push(max(0.8, w * (sin(min(1, t * 1.12 + 0.1) * PI) ** 0.8) * (1 - t * 0.25))); }
  const at = (q) => { let b = 1e9, k = 0; for (let i = 0; i < 6; i++) { const a = Q[i], e = V.sub(Q[i + 1], a), t = max(0, min(1, V.dot(V.sub(q, a), e) / V.dot(e, e))), c = V.len(V.sub(q, V.add(a, e, t))); if (c < b) { b = c; k = (i + t) / 6; } } const c = Q[min(5, floor(k * 6))], f = k * 6 - min(5, floor(k * 6)), m = V.mix(c, Q[min(6, min(5, floor(k * 6)) + 1)], f); return [k * L, V.dot(V.sub(q, m), S)]; };
  const half = (u) => { const t = u / L, W = w * (sin(min(1, t * 1.05 + 0.08) * PI) ** 0.75) * (1 - t * 0.2), s = ((u + 40) % 3.6) / 3.6; return W * (0.74 + 0.32 * s); };
  const solids = Q.slice(1).map((q, i) => { const c = V.mix(Q[i], q), a = V.unit(V.sub(q, Q[i])), s = S, m = V.unit(V.cross(s, a)); return ell(V.add(c, m, z), [L / 6 * 0.95, 1.5, max(1, (rr[i] + rr[i + 1]) * 0.62)], { F: a, U: m, N: s }, 2); });
  G.push({ name: 'leaf', solids, eps: 0.5, ao: 0.42, cast: 0.14, keep: (x, y, zz) => { const [u, s] = at([x, y, zz]); return abs(s) < half(u); }, mat: (q, nn, v) => { const [u, s] = at(q); if (abs(s) < 0.62 && u < L * 0.86) return { R, v: v * 0.9 + dv + 0.24, cuts: CUT[8] }; const vein = (u - abs(s) * 0.9 + 40) % 4.4; return { R, v: v * 0.95 + dv + (s > 0 ? 0.05 : -0.09) - (vein < 1 ? 0.13 : 0) + glint(nn, 9) * 0.12, cuts: CUT[8] }; } });
}
// a blown rose at p facing d, r across its half: a ring of petals rolled back, and inside them the cup, wound round and round. R: its ramp
export function rose(G, p, d, r, { R = RED, dv = 0, seed = 0, turns = 2.2, lit = 0 } = {}) {   // lit 0..1: light in its folds, its heart bare
  const A = V.unit(d), S = V.unit(V.cross(A, [0.05, 1, 0.1])), U = V.cross(S, A), rd = (a, l, f = 0) => V.add(V.add(V.add(p, U, cos(a) * l), S, sin(a) * l), A, f), fr = { F: A, U, N: S }, C = CUT[R.length];
  const ab = (q) => { const e = V.sub(q, p), a = V.dot(e, U), b = V.dot(e, S); return [hypot(a, b) / r, atan2(b, a) - seed]; };
  for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + seed; G.push({ name: 'petal', solids: [ell(rd(a, r * 0.56, -r * 0.24), [r * 0.26, r * 0.5, r * 0.5], fr, 0)], eps: 0.4, ao: 0.4, cast: 0.1, mat: (q, n, v) => { const [l] = ab(q); return { R, v: v * 0.92 + dv - 0.1 + (l > 0.88 ? 0.2 : 0), cuts: C }; } }); }
  G.push({ name: 'cup', solids: [ell(rd(0, 0, r * 0.02), [r * 0.42, r * 0.66, r * 0.66], fr, 0)], eps: 0.4, ao: 0.2, cast: 0.1, mat: (q, n, v) => { const [l, a] = ab(q), w = (l / 0.66 * turns - a / TAU + 9) % 1; if (lit && (l < 0.14 + lit * 0.12 || (w < 0.2 + lit * 0.16 && l < 0.6))) return { R: SPORE, v: 0, i: l < 0.1 + lit * 0.12 ? 6 : l < 0.36 ? 5 : 4, fix: 1 }; return { R, v: v * 0.96 + dv + 0.05 + (w < 0.34 ? -0.4 : w > 0.78 ? 0.14 : 0), cuts: C }; } });
}
// a thorn at p along d
export const thorn = (p, d, l = 4, r = 1.7) => cone(p, V.add(p, V.unit(d), l), r, 0.4, 1.2);
export { V, frameOf, ell, cone, rad, noise };
// the thorns of the briar: red, as the ones on the great briar behind her are
export const spine = (dv = 0) => (q, n, v) => ({ R: RED, v: min(0.62, v * 0.8 + 0.02 + dv), cuts: CUT[RED.length] });
// a picture without its outline, and the outline by itself: the vine is drawn in two passes, all its outlines first, so its joints never show
export function bare(W, H, OX, OY, G) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(G).shade().tidy(1), T = new Frame(W, H, OX, OY); Q.bake(T.img); settle(T.img, KEEP); return T; }
export function shadeOf(img) { const O = new Frame(img.w, img.h, 0, 0).img, A = (x, y) => x >= 0 && y >= 0 && x < img.w && y < img.h && img.d[y * img.w + x] >>> 24; for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (A(x, y) || A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1)) O.d[y * img.w + x] = num('#140d1f'); return O; }
