// The Unburied Giant's face: what is behind the wall (tools/art/bosses/procession_39.mjs bakes it; who he is, and his hand: _giant.mjs). Skipped by tools/bake_packs.mjs.
// He looks out of the hole at us, so his space is turned: P(x, h, f) is x to the right of the picture, h up from the floor, f out toward the eye.
import { Img, clamp, lerp } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, crack, settle, stepUp, rim } from './_figure.mjs';
import { gone, under, top, hole, MID, F0 } from '../phobos/giantwork.mjs';
import { SKIN, RAW, MOSS, IRON, GOLD, CS, CR, CI, glint, num, mod } from './_giant.mjs';

export const W = 460, H = 330, OX = 230, OY = 290;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round } = Math;
const B1 = PAL.BOSSES_1, B2 = PAL.BOSSES_2, B4 = PAL.BOSSES_4, AR = PAL.ARMS, EN = PAL.ENV, B3 = PAL.BOSSES_3;
export const HAIR = B4.velHair, TOOTH = B2.ossein, GUM = B2.homun, WHITE = AR.linen, EYE = B2.wisp, DARK = B2.nightcoat, TWIG = B3.root;
const CH = [0.16, 0.36, 0.56, 0.8], CT = [0.1, 0.22, 0.34, 0.48, 0.62, 0.78, 0.94];

// ---------------------------------------------------------------- the pose
// at: his chin [x, height]; y t r: his face turned (to the right of the picture +), nodded (down +), tipped (to the right +)
// g: where he looks [right, up], -1..1 each; lid: how far each eye is shut [left of the picture, right], 0 open, 1 shut, under 0 wide; brow: [inner end, outer end] up, px (both eyes), bq: one eyebrow up by itself
// m: how far his mouth is open (0..1), mw: how wide it is (-1 pursed .. 1 grinning), ml: the corners up (+) or down (-); puff: his cheeks blown out (0..1); nose: wrinkled up (0..1)
export const BASE = { at: [0, 62], y: 0, t: 6, r: 0, g: [0, -0.2], lid: [0.24, 0.24], brow: [0, 0], bq: 0, m: 0, mw: 0, ml: 0, puff: 0, nose: 0, hang: 0 };
export function solve(p) { const o = [p.at[0], -(p.at[1] + 84), 0], fr = frameOf(o, 90 - p.y, p.t, [0, 0, 0], p.r), P = (x, h, f = 0) => fr.at(f, h - 84, -x); return { p, fr, P }; }   // (h from his chin up: his eyes are at 98, the top of his brow at 132)

const skin = (S) => (q, n, v) => {
  const [f, u0, r] = S.fr.inv(q), x = -r, h = u0 + 84, a = abs(x), m = S.p.m; let d = 0;
  if (m > 0.04 && f < 81 && hypot(x / (25 + S.p.mw * 8 + 0.6), (h - 36 + m * 6) / (2.8 + m * 17)) < 1) return { R: DARK, v: 0, i: 0, fix: 1 };   // (in at his mouth)
  // the lines that four hundred years of listening put in a forehead; the creases from his nose to the corners of his mouth; the bags under his eyes; crow's feet
  if (h > 116) { const w = h - 119 - 5 * cos(a / 44) - noise(x * 0.06, 1, 3) * 3, k = mod(w, 7.4); if (k < 1.3 && w > 0 && w < 26 && a < 52 - w * 0.6 && noise(x * 0.12, floor(w / 7.4) * 5, 7) > 0.26) d -= 0.26; else if (k < 3 && w > 0 && w < 26) d += 0.05; }
  { const w = a - (17 + (62 - h) * 0.46); if (h > 30 && h < 64 && w > -0.9 && w < 1) d -= 0.28; }
  { const c = hypot((a - 32) / 1.25, h - 97); if (h < 90 && (abs(c - 17.5) < 0.8 || (abs(c - 22.5) < 0.7 && a > 26)) && a > 16 && a < 50) d -= 0.22; }
  if (a > 50 && a < 68 && abs(h - 96) < 12) { const k = mod((h - 96) - (a - 50) * 0.5 * Math.sign(h - 96), 5.4); if (k < 1) d -= 0.18; }
  if (d > -0.1) { const [c, id] = crack(x + 90, h + 30, 19, 11); if (c < 0.7 && id > 0.55) d -= 0.16; }
  const g = noise(x * 0.07 + 4, h * 0.07, 9); if (h > 112 && g > 0.7 && n[1] < 0.2) return { R: MOSS, v: v * 0.9 - 0.04, cuts: CR };
  // red: the end of his nose, his cheeks, the rims of his eyes, his ears
  const red = (a < 15 && h > 52 && h < 78 && f > 74 ? 1 : 0) || (hypot((a - 44) / 1.5, h - 67) < 9.5 + noise(x * 0.16, h * 0.16, 6) * 4) || a > 86;
  return red ? { R: RAW, v: v + d + 0.02, cuts: CR } : { R: SKIN, v: v + d, cuts: CS };
};
function skull(S, add) {
  const { P, p } = S, ax = S.fr, O = [ell(P(0, 100, 10), [62, 62, 66], ax, 8), ell(P(0, 58, 22), [52, 44, 56], ax, 16), cone(P(-46, 112, 58), P(0, 108, 74), 12, 12, 10), cone(P(46, 112, 58), P(0, 108, 74), 12, 12, 10)], b = p.puff * 11;
  for (const s of [-1, 1]) O.push(ell(P(s * 41, 68 - p.m * 3, 50 + b * 0.5), [20 + b, 17 + b * 0.8, 21 + b], ax, 11), cone(P(s * 40, 40 - p.m * 8, 40), P(0, 16 - p.m * 13, 64), 14, 15, 12), cone(P(s * 58, 84, 30), P(s * 40, 40 - p.m * 8, 40), 13, 14, 14));
  O.push(ell(P(0, 13 - p.m * 14, 66), [15, 13, 19], ax, 10));
  const holes = []; for (const s of [-1, 1]) holes.push(ell(P(s * 32, 97, 76), [18, 13.5, 19], ax, 0));
  const w = 25 + p.mw * 8, o = 2.2 + p.m * 17; holes.push(ell(P(0, 36 - p.m * 6, 84), [30, o, w * (p.mw < -0.5 ? 0.42 : 1)], ax, 0));
  add('skull', O, skin(S), { holes, selfSeam: 9, ao: 0.62 });
}
function nose(S, add) { const { P, p } = S, k = p.nose * 5; add('nose', [cone(P(0, 106, 72), P(0, 80 + k, 91), 9.5, 12, 6), ell(P(0, 68 + k, 97), [16, 14.5, 16.5], S.fr, 8), ell(P(-14, 63 + k, 86), [11, 10, 10], S.fr, 6), ell(P(14, 63 + k, 86), [11, 10, 10], S.fr, 6)], skin(S), { holes: [-1, 1].map((s) => ell(P(s * 8.5, 55 + k, 96), [8, 5, 5], S.fr, 0)), selfSeam: 5 }); }
function eyes(S, add, mk) {
  const { P, p } = S; for (const [i, s] of [[0, -1], [1, 1]]) {
    const c = P(s * 32, 96, 57), R = 17.5, look = V.unit(V.add(V.add(V.mul(S.fr.F, 1), S.fr.N, -p.g[0] * 0.62), S.fr.U, p.g[1] * 0.5)), L = p.lid[i], up = 0.72 - L * 1.32;
    add('eye' + i, [ell(c, [R, R, R], S.fr, 0)], (q, n) => { const d = V.sub(q, c), k = V.unit(d), a = Math.acos(clamp(V.dot(k, look), -1, 1)) / rad, hl = V.dot(k, V.unit(V.add(look, [-0.24, -0.3, 0]))); if (hl > 0.985) return { R: WHITE, v: 1, i: WHITE.length - 1, fix: 1 }; if (a < 11) return { R: DARK, v: 0, i: 0, fix: 1 }; if (a < 27) return { R: EYE, v: 0.5, i: a > 23.5 ? 0 : mod(floor(Math.atan2(V.dot(k, S.fr.U), V.dot(k, S.fr.N)) * 5), 3) === 0 ? 1 : V.dot(k, S.fr.U) < V.dot(look, S.fr.U) - 0.1 ? 3 : 2, fix: 1 }; void n; const sh = V.dot(k, S.fr.U); return { R: WHITE, v: 0.78 - max(0, sh + 0.02) * 1.3 - max(0, abs(V.dot(k, S.fr.N)) - 0.5) * 0.8, cuts: CH }; }, { eps: 0.4, ao: 0.3, cast: 0.2 });
    // the lids: the top one is most of what he says
    const lid = (lo) => (x, y, z) => { const d = V.unit(V.sub([x, y, z], c)), u = V.dot(d, S.fr.U), t = abs(V.dot(d, S.fr.N)); return lo ? u < -0.5 + t * t * 0.22 - max(0, L) * 0.1 : u > up - t * t * 0.34 - (L > 0.9 ? 0.06 : 0); };
    add('lidB' + i, [ell(c, [R + 2.6, R + 2.6, R + 2.6], S.fr, 0)], (q, n, v) => ({ R: SKIN, v: v - 0.04, cuts: CS }), { keep: lid(1), eps: 0.4, ao: 0.4 });
    add('lidT' + i, [ell(c, [R + 3.4, R + 3.4, R + 3.4], S.fr, 0)], (q, n, v) => { const u = V.dot(V.unit(V.sub(q, c)), S.fr.U); return { R: SKIN, v: v + 0.06 - (abs(u - up - 0.2) < 0.035 || abs(u - up - 0.42) < 0.03 ? 0.22 : 0), cuts: CS }; }, { keep: lid(0), eps: 0.4, ao: 0.4 }); mk['eye' + i] = c; }
}
// hair: locks of it, each a chain of cones; o: the way it goes, [x, h, f] at each knot
const lock = (S, K, r) => { const O = []; for (let i = 0; i + 1 < K.length; i++) { const a = r * (1 - 0.78 * (i / (K.length - 1)) ** 1.4), b = r * (1 - 0.78 * ((i + 1) / (K.length - 1)) ** 1.4); O.push(cone(S.P(...K[i]), S.P(...K[i + 1]), a, b, 2)); } return O; };
const hairMat = (seed, dv = 0) => (q, n, v) => { const g = noise(q[0] * 0.42 + seed, q[1] * 0.07, seed); return { R: HAIR, v: v + dv + (g > 0.62 ? -0.18 : g < 0.3 ? 0.1 : 0), cuts: CH }; };
function brows(S, add) { const { p } = S; for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const t = i / 5, x = s * (14 + t * 40), e = lerp(p.brow[0], p.brow[1], t) + (s > 0 ? p.bq : 0), h = 113 + e + sin(t * PI) * 5, f = 84 - t * t * 22; add('brow' + s + i, lock(S, [[x, h, f], [x + s * (5 + t * 4), h + 4 - t * 5, f + 3], [x + s * (11 + t * 7), h - 1 - t * 9, f + 2], [x + s * (15 + t * 8), h - 6 - t * 12, f]], 6.2 - t * 1.2), hairMat(i + 3, 0.04), { eps: 0.5 }); } }
function beard(S, add) {
  const { p } = S, m = p.m * 22, L = []; for (const rank of [0, 1]) { const N = rank ? 11 : 14; for (let k = 0; k < N; k++) { const t = k / (N - 1) * 2 - 1, a = abs(t), x = t * (rank ? 47 : 64), top = (rank ? 17 : 14) + a ** 1.6 * (rank ? 44 : 74) - m * (1 - a), f = (rank ? 72 : 52) - a * a * (rank ? 34 : 40) + (k & 1 ? 4 : 0), l = (rank ? 58 : 84) - a * (rank ? 16 : 26) + (mod(k * 7 + rank * 3, 5) - 2) * 5, sw = p.hang * (0.4 + 0.6 * (1 - a)) + sin(k * 2.1 + rank) * 4, dn = m * a * 0.7;
    L.push([rank * 20 + k, [[x, top, f], [x * 1.05 + sw * 0.2, top - l * 0.3, f + 9], [x * 0.98 + sw * 0.6, top - l * 0.66 - dn * 0.6, f + 8], [x * 0.84 + sw, top - l - dn, f + 3]], (rank ? 11 : 12.5) - a * 2]); } }
  for (const [k, K, r] of L) add('beard' + k, lock(S, K, r), hairMat(k + 20, -0.02), { eps: 0.6, cast: 0.24 });
  const w = 24 + p.mw * 6; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = s * (4 + i * 7.4), h = 51 - i * 1.2; add('tache' + s + i, lock(S, [[x, h, 91 - i * 5], [x + s * 7, h - 3 + p.ml * 2, 92 - i * 6], [x + s * (13 + w * 0.24), h - 9 - i * 3 + p.ml * 6, 87 - i * 7], [x + s * (17 + w * 0.36), h - 17 - i * 6 + p.ml * 9, 80 - i * 8]], 6.8), hairMat(i + 40, 0.05), { eps: 0.5 }); }
}
function mouth(S, add) {
  const { P, p } = S, m = p.m, w = 25 + p.mw * 8; if (m > 0.04) {
    add('maw', [box(P(0, 34 - m * 8, 40), [4, 30, 40], S.fr, 1, 0)], (q, n, v) => ({ R: DARK, v: 0, i: 0, fix: 1 }), { ao: 0, noShadow: true });
    // his teeth: gravestones, and not all there
    const T = []; for (const [x, l] of [[-19, 7], [-10, 9], [1, 10], [21, 7]]) if (abs(x) < w - 2) T.push(box(P(x, 41 - l * 0.4, 72 - abs(x) * 0.3), [3.5, l * 0.72, 4.4], S.fr, 1.4, 0)); for (const [x, l] of [[-14, 8], [9, 9], [17, 6]]) if (abs(x) < w - 3) T.push(box(P(x, 27 - m * 15 + l * 0.2, 73 - abs(x) * 0.3), [3.5, l * 0.66, 4.2], S.fr, 1.4, 0));
    if (m > 0.2) add('teeth', T, (q, n, v) => ({ R: TOOTH, v: v * 0.86 - 0.02, cuts: CT }), { eps: 0.4 }); if (m > 0.4) add('tongue', [ell(P(0, 23 - m * 14, 66), [22, 6, 15], S.fr, 0)], (q, n, v) => ({ R: GUM, v: v + 0.02, cuts: CR }), {}); }
  const k = p.mw < -0.5 ? 0.45 : 1; const K = [-1, -0.5, 0, 0.5, 1].map((t) => [t * w * k, 33 - m * 22 * (1 - t * t * 0.7) + (abs(t) > 0.9 ? p.ml * 3 : 0), 84 - t * t * 17 + (p.mw < -0.5 ? 8 : 0)]), O = []; for (let i = 0; i < 4; i++) O.push(cone(P(...K[i]), P(...K[i + 1]), 4.4 - abs(i - 1.5) * 0.7, 4.4 - abs(i - 0.5) * 0.7, 3)); add('lip', O, (q, n, v) => ({ R: RAW, v: v - 0.04, cuts: CR }), { eps: 0.5 });
}
function ears(S, add) { const { P } = S; for (const s of [-1, 1]) add('ear' + s, [ell(P(s * 79, 92, -4), [9, 25, 15], S.fr, 0), ell(P(s * 75, 70, -2), [8, 11, 9], S.fr, 7)], (q, n, v) => { const [, u, r] = S.fr.inv(q), d = hypot((abs(r) - 80) / 0.6, (u - 9)); return { R: d < 13 ? RAW : SKIN, v: v - (d < 13 ? 0.34 : d < 17 ? -0.06 : 0), cuts: d < 13 ? CR : CS }; }, { selfSeam: 6 }); }
const STEP = stepUp([SKIN, RAW, MOSS, HAIR]);
// his back, that has the road on it: up against the vault, and grown over
function shoulders(S, add) {
  const x0 = S.p.at[0] * 0.5, P = (x, h, f) => [x + x0, -h, f], fr = { o: [0, 0, 0], F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, O = [ell(P(0, 176, -70), [150, 74, 46], fr, 0), ell(P(-118, 150, -52), [58, 66, 44], fr, 14), ell(P(118, 150, -52), [58, 66, 44], fr, 14), ell(P(0, 214, -62), [74, 34, 40], fr, 16), cone(P(-132, 150, -40), P(-150, 40, -30), 40, 34, 10), cone(P(132, 150, -40), P(150, 40, -30), 40, 34, 10)];
  add('back', O, (q, n, v) => { const x = q[0], h = -q[1], g = noise(x * 0.05 + 3, h * 0.05, 14), [d, id] = crack(x + 200, h + 40, 26, 21), m = g > 0.62 && n[1] < 0; return { R: m ? MOSS : SKIN, v: v * 0.62 - 0.16 - (d < 1 && id > 0.35 ? 0.16 : 0) - max(0, 90 - h) * 0.004, cuts: m ? CR : CS }; }, { ao: 0.7, cast: 0.3 });
}
export function face(p) { const S = solve(p), G = [], mk = {}, add = (name, solids, mat, o = {}) => G.push({ name, solids, mat, eps: 0.8, ao: 0.5, cast: 0.2, ...o }); if (p.back !== 0) shoulders(S, add); if (p.head === 0) return { S, G, mk }; skull(S, add); eyes(S, add, mk); nose(S, add); mouth(S, add); ears(S, add); beard(S, add); brows(S, add); mk.brow = S.P(0, 112, 80); mk.mouth = S.P(0, 34, 84); mk.nose = S.P(0, 68, 110); return { S, G, mk }; }
export const KEYS = ['eye0', 'eye1', 'brow', 'mouth', 'nose'];
// cut: 0 the whole of him, inked round; 'wall' what is seen of him through the breach; 'hole' through the hole; 'arch' by the drain arch
const CUT = { wall: (X, Y) => gone(X, Y, 0) || (under(X, Y) && Y > top(X) + 1), hole, arch: (X, Y) => under(X, Y) && Y > top(X) + 1 };
export function paint(p0) {
  const B = face({ ...BASE, ...p0 }), Q = new Pic().cast(B.G), cut = CUT[p0.cut]; Q.shade().tidy(2).seams(2); const L = new Img(W, H); Q.bake(L); if (!cut) rim(L, STEP);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (y >= OY || (cut && !cut(x - OX + MID, y - OY + F0))) L.d[y * W + x] = 0; settle(L, new Set([num(WHITE[WHITE.length - 1])])); if (!cut) { L.outline(OUTLINE); for (let k = OY * W; k < L.d.length; k++) L.d[k] = 0; }
  if (p0.dim) { const D = p0.dim, M = new Map(), hair = Q.groups.map((g) => !!g && /^(beard|tache)/.test(g.name)); for (const R of [SKIN, RAW, MOSS, HAIR, WHITE]) R.forEach((c, i) => M.set(num(c), num(R[max(0, Math.ceil((i - D) * 0.6))]))); for (let k = 0; k < L.d.length; k++) if (L.d[k] && Q.g[k] && !hair[Q.g[k]]) L.d[k] = num(HAIR[0]); else if (M.has(L.d[k])) L.d[k] = M.get(L.d[k]); }   // (all that there is to be seen of him under there is that there is hair)
  const at = {}; for (const k of KEYS) if (B.mk[k]) at[k] = [round(B.mk[k][0]), round(B.mk[k][1])]; return { layers: { body: L }, at };
}
// ---------------------------------------------------------------- his looks, by name (the fight asks for them: `face(name)` in src/bosses/giant.js)
const Q0 = (o) => ({ ...BASE, back: 0, ...o });
export const FACES = {
  calm_0: Q0({ hang: -3 }), calm_1: Q0({ hang: 0, nose: 0.05 }), calm_2: Q0({ hang: 3, nose: 0.1 }), calm_3: Q0({ hang: 0.5, nose: 0.05 }),
  squint: Q0({ lid: [0.86, 0.8], brow: [-7, -2], nose: 0.7, t: 10, g: [0, -0.4] }), awe: Q0({ lid: [-0.2, -0.2], brow: [12, 9], m: 0.3, t: 2, g: [0, 0.1] }), awe_1: Q0({ lid: [-0.12, -0.12], brow: [11, 8], m: 0.42, mw: 0.3, ml: 0.6, t: 0, g: [0, 0.5] }),
  glee: Q0({ m: 0.4, mw: 0.8, ml: 1, lid: [0.42, 0.42], brow: [6, 3], t: 2, g: [0, -0.5] }), glee_1: Q0({ m: 0.62, mw: 0.9, ml: 1, lid: [0.7, 0.7], brow: [8, 4], t: -4, g: [0, -0.3] }), glum: Q0({ lid: [0.52, 0.52], brow: [9, -6], ml: -1, t: 13, g: [0, -0.7] }), glum_1: Q0({ lid: [0.6, 0.6], brow: [10, -6], ml: -1, puff: 0.5, t: 14, g: [0, -0.8] }),
  hm: Q0({ lid: [0.4, 0.1], brow: [-1, 2], bq: 9, r: 5, mw: -0.7, g: [0, -0.6] }), wide: Q0({ lid: [-0.1, -0.1], brow: [8, 5], g: [0, -0.6], t: 9 }),
  ah: Q0({ m: 0.36, lid: [0.5, 0.5], brow: [9, 1], nose: 0.5, t: 0, g: [0, 0.5] }), ah_1: Q0({ m: 0.6, lid: [0.84, 0.84], brow: [12, 2], nose: 0.9, t: -7 }), ah_2: Q0({ m: 0.86, lid: [1, 1], brow: [14, 2], nose: 1, t: -13, at: [0, 66] }), choo: Q0({ m: 1, mw: -0.3, lid: [1, 1], brow: [-8, 0], nose: 1, t: 24, at: [0, 54], hang: 6 }), choo_1: Q0({ m: 0.5, mw: -0.3, lid: [1, 1], brow: [-7, 0], nose: 0.8, t: 26, at: [0, 52], hang: -5 }), sniff: Q0({ lid: [0.62, 0.5], brow: [8, -3], ml: -0.6, nose: 0.6, t: 10, g: [0, -0.5] }),
  near_r: Q0({ y: 26, t: 12, lid: [-0.05, -0.16], brow: [6, 4], bq: 4, g: [0.5, -0.5], m: 0.12, at: [6, 58] }), near_l: Q0({ y: -26, t: 12, lid: [-0.16, -0.05], brow: [6, 4], bq: -4, g: [-0.5, -0.5], m: 0.12, at: [-6, 58] }), bop: Q0({ lid: [1, 1], brow: [13, 0], nose: 1, m: 0.5, mw: 0.5, t: -9, at: [0, 66] }), wince: Q0({ lid: [1, 0.3], brow: [2, -4], bq: 6, nose: 0.8, ml: -0.5, m: 0.2, mw: 0.5, r: -5, g: [0, -0.6] }),
  boo: Q0({ lid: [-0.3, -0.3], brow: [15, 13], m: 1, mw: 0.5, t: 4, g: [0, -0.3] }), end: Q0({ lid: [0.46, 0.46], brow: [10, -3], ml: 0.4, t: 13, g: [0, -0.8] }), end_1: Q0({ lid: [0.74, 0.74], brow: [9, -4], ml: 0.6, mw: 0.2, t: 14, g: [0, -0.8] }), end_2: Q0({ lid: [1, 1], brow: [7, -4], ml: 0.8, mw: 0.3, t: 15 }),
};
// where he can look with nothing else of him moved: the pictures of his eyes alone, laid over a calm face
export const GX = [-1, -0.5, 0, 0.5, 1], GY = [-0.7, 0.1], EYES = Object.fromEntries([...GY.flatMap((b, j) => GX.map((a, i) => [`eyes_${j}${i}`, Q0({ g: [a, b], lid: j ? [0.14, 0.14] : [0.26, 0.26] })])), ['eyes_half', Q0({ lid: [0.66, 0.66] })], ['eyes_shut', Q0({ lid: [1, 1] })]]);
// and the one eye, behind the hole
const PP = (o) => ({ ...BASE, back: 0, cut: 'hole', at: [-32, 78], t: 0, ...o });
export const PEEPS = Object.fromEntries([...GY.flatMap((b, j) => GX.map((a, i) => [`peep_${j}${i}`, PP({ g: [a, b], lid: [0.1, j ? 0.04 : 0.14] })])), ['peep_half', PP({ lid: [0, 0.6], g: [0, -0.5] })], ['peep_shut', PP({ lid: [0, 1] })], ['peep_wide', PP({ lid: [0, -0.3], brow: [9, 7], g: [0, -0.6] })], ['peep_glad', PP({ lid: [0, 0.5], brow: [4, 3], g: [0, -0.6] })], ['peep_sore', PP({ lid: [0, 0.8], brow: [-6, 0], g: [0, -0.6], nose: 1 })]]);
export const BACK = { ...BASE, back: 1, head: 0, cut: 'wall' }, HANG = [-3, 0, 3].map((h) => ({ ...BASE, back: 0, cut: 'arch', at: [-32, 78], hang: h, dim: 2 }));
void B1; void EN; void IRON; void GOLD; void CI; void glint; void TWIG; void min;
