// The Unburied Giant's face: what is behind the wall (tools/art/bosses/procession_39.mjs bakes it; who he is, and his hand: _giant.mjs). Skipped by tools/bake_packs.mjs.
// He looks out of the hole at us, so his space is turned: P(x, h, f) is x to the right of the picture, h up from the floor, f out toward the eye.
import { Img, clamp, lerp } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, crack, settle, stepUp, rim } from './_figure.mjs';
import { inner, under, top, hole, MID, F0, SOFFIT } from '../phobos/giantwork.mjs';
import { SKIN, RAW, MOSS, IRON, GOLD, SMOCK, CM, CS, CR, CI, glint, num, mod, moss } from './_giant.mjs';

export const W = 460, H = 330, OX = 230, OY = 290;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round } = Math;
const B1 = PAL.BOSSES_1, B2 = PAL.BOSSES_2, B4 = PAL.BOSSES_4, AR = PAL.ARMS, EN = PAL.ENV, B3 = PAL.BOSSES_3;
export const HAIR = B4.velHair, TOOTH = B2.ossein, GUM = B2.homun, WHITE = AR.linen, EYE = B2.wisp, DARK = B2.nightcoat, TWIG = B3.root, STONE = EN.stone;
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
  const w0 = v; v = v * 0.88 - (h < 128 ? 0.07 : 0.03) - max(0, a - 40) * 0.0022; if (h > 118 && n[1] < 0.2) { const m = moss((e) => noise((x + 60) * 0.052 + 4, (h - e) * 0.052, 9), x + 100, 300 - h, 0.735, w0); if (m) return m; }
  // red: the end of his nose, his cheeks, the rims of his eyes, his ears
  const red = (a < 15 && h > 52 && h < 78 && f > 74 ? 1 : 0) || (hypot((a - 45) / 1.5, h - 68) < 5 + noise(x * 0.2, h * 0.2, 6) * 7 ? 2 : 0) || a > 86;
  { const u = v + d; if (u < 0.34) v += (0.34 - u) * 0.42; }   // (what light there is in the hollow comes back off the wall: his far side is dim, never gone)
  return red ? { R: RAW, v: v + d + (red === 2 ? -0.1 : 0.03), cuts: CR } : { R: SKIN, v: v + d, cuts: CS };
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
    add('lidB' + i, [ell(c, [R + 2.6, R + 2.6, R + 2.6], S.fr, 0)], (q, n, v) => { const k = V.unit(V.sub(q, c)), t = V.dot(k, S.fr.N), u = V.dot(k, S.fr.U); return { R: SKIN, v: v * 0.86 - 0.06 - (abs(u + 0.74 - t * t * 0.3) < 0.05 ? 0.2 : 0), cuts: CS }; }, { keep: lid(1), eps: 0.4, ao: 0.4 });
    add('lidT' + i, [ell(c, [R + 3.4, R + 3.4, R + 3.4], S.fr, 0)], (q, n, v) => { const k = V.unit(V.sub(q, c)), t = V.dot(k, S.fr.N), u = V.dot(k, S.fr.U) + t * t * 0.34, e = u - up; if (e < 0.1) return { R: DARK, v: 0, i: e < 0.05 ? 0 : 1, fix: 1 }; const fold = (z, w) => abs(e - z - noise(t * 3, z, 5) * 0.08) < w; return { R: SKIN, v: v * 0.86 - 0.05 + (e < 0.2 ? 0.1 : 0) - (fold(0.3, 0.045) ? 0.26 : fold(0.52, 0.04) ? 0.2 : fold(0.74, 0.035) && L > 0.5 ? 0.18 : 0), cuts: CS }; }, { keep: lid(0), eps: 0.4, ao: 0.4 }); mk['eye' + i] = c; }
}
// hair: locks of it, each a chain of cones; o: the way it goes, [x, h, f] at each knot
const lock = (S, K, r) => { const O = []; for (let i = 0; i + 1 < K.length; i++) { const a = r * (1 - 0.78 * (i / (K.length - 1)) ** 1.4), b = r * (1 - 0.78 * ((i + 1) / (K.length - 1)) ** 1.4); O.push(cone(S.P(...K[i]), S.P(...K[i + 1]), a, b, 2)); } return O; };
const hairMat = (seed, dv = 0) => (q, n, v) => { const g = noise(q[0] * 0.42 + seed, q[1] * 0.07, seed); const u = v * 0.92 - 0.05 + dv; return { R: HAIR, v: (u < 0.36 ? u + (0.36 - u) * 0.45 : u) + (g > 0.62 ? -0.18 : g < 0.34 ? 0.13 : 0), cuts: CH }; };
// his eyebrows: tufts, and no two of them alike; then his bare temple
const TUFT = [[13, 14, 7, 6.4], [21, 19, 12, 6.8], [28, 13, 4, 5.6], [35, 19, 11, 6.2], [42, 12, 3, 5], [47, 11, 8, 4]];
function brows(S, add) { const { p } = S; for (const s of [-1, 1]) TUFT.forEach(([x0, l, lift, r], i) => { const t = (x0 - 13) / 37, k = s < 0 ? 1 : 0.88 + 0.24 * noise(i * 3.1, 2, 4), x = s * x0, e = lerp(p.brow[0], p.brow[1], t) + (s * (p.bs || 1) > 0 ? p.bq : 0), h = 113 + e + sin(t * PI) * 4 - t * 2, f = 84 - t * t * 20, L = l * k; add('brow' + s + i, lock(S, [[x - s * 2, h - 2, f - 2], [x + s * L * 0.3, h + lift * 0.5, f + 4], [x + s * L * 0.7, h + lift * 0.45 - t * 3, f + 5], [x + s * L, h - 1 - t * 2 - (i & 1) * 2, f + 2]], r), hairMat(i * 5 + 3, 0.02), { eps: 0.5 }); }); }
function beard(S, add) {
  const { p } = S, m = p.m * 22, L = []; for (const rank of [0, 1]) { const N = rank ? 11 : 14; for (let k = 0; k < N; k++) { const t = k / (N - 1) * 2 - 1, a = abs(t), x = t * (rank ? 47 : 64), top = (rank ? 17 : 14) + a ** 1.6 * (rank ? 44 : 62) - m * (1 - a), f = (rank ? 72 : 52) - a * a * (rank ? 34 : 40) + (k & 1 ? 4 : 0), l = (rank ? 58 : 84) - a * (rank ? 16 : 26) + (mod(k * 7 + rank * 3, 5) - 2) * 5, sw = p.hang * (0.4 + 0.6 * (1 - a)) + sin(k * 2.1 + rank) * 4, dn = m * a * 0.7;
    L.push([rank * 20 + k, [[x, top, f], [x * 1.05 + sw * 0.2, top - l * 0.3, f + 9], [x * 0.98 + sw * 0.6, top - l * 0.66 - dn * 0.6, f + 8], [x * 0.86 + sw + (k & 1 ? 5 : -5), top - l * 0.9 - dn, f + 5], [x * 0.84 + sw + (k & 1 ? 1 : -1) * (12 - a * 3), top - l - dn, f + 3]], (rank ? 11.5 : 13) - a * 2]); } }
  for (const [k, K, r] of L) add('beard' + k, lock(S, K, r), hairMat(k + 20, p.dim ? 0.1 : -0.02), { eps: 0.6, cast: 0.24 });
  const w = 24 + p.mw * 6; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = s * (4 + i * 7.4), h = 51 - i * 1.2; add('tache' + s + i, lock(S, [[x, h, 91 - i * 5], [x + s * 7, h - 3 + p.ml * 2, 92 - i * 6], [x + s * (13 + w * 0.24), h - 9 - i * 3 + p.ml * 6, 87 - i * 7], [x + s * (17 + w * 0.36), h - 17 - i * 6 + p.ml * 9, 80 - i * 8]], 6.8), hairMat(i + 40, 0.05), { eps: 0.5 }); }
}
function mouth(S, add) {
  const { P, p } = S, m = p.m, w = 25 + p.mw * 8; if (m > 0.04) {
    add('maw', [box(P(0, 34 - m * 8, 40), [4, 30, 40], S.fr, 1, 0)], (q, n, v) => ({ R: DARK, v: 0, i: 0, fix: 1 }), { ao: 0, noShadow: true });
    // his teeth: gravestones, and not all there
    const T = []; for (const [x, l] of [[-19, 7], [-10, 9], [1, 10], [21, 7]]) if (abs(x) < w - 2) T.push(box(P(x, 41 - l * 0.4, 72 - abs(x) * 0.3), [3.5, l * 0.72, 4.4], S.fr, 1.4, 0)); for (const [x, l] of [[-14, 8], [9, 9], [17, 6]]) if (abs(x) < w - 3) T.push(box(P(x, 27 - m * 15 + l * 0.2, 73 - abs(x) * 0.3), [3.5, l * 0.66, 4.2], S.fr, 1.4, 0));
    if (m > 0.2) add('teeth', T, (q, n, v) => ({ R: TOOTH, v: max(v * 0.86, 0.2) + 0.16, cuts: CT }), { eps: 0.4 }); if (m > 0.4) add('tongue', [ell(P(0, 23 - m * 14, 66), [22, 6, 15], S.fr, 0)], (q, n, v) => ({ R: GUM, v: v + 0.02, cuts: CR }), {}); }
  const k = p.mw < -0.5 ? 0.45 : 1; const K = [-1, -0.5, 0, 0.5, 1].map((t) => [t * w * k, 33 - m * 22 * (1 - t * t * 0.7) + (abs(t) > 0.9 ? p.ml * 3 : 0), 84 - t * t * 17 + (p.mw < -0.5 ? 8 : 0)]), O = []; for (let i = 0; i < 4; i++) O.push(cone(P(...K[i]), P(...K[i + 1]), 4.4 - abs(i - 1.5) * 0.7, 4.4 - abs(i - 0.5) * 0.7, 3)); add('lip', O, (q, n, v) => ({ R: RAW, v: v - 0.04, cuts: CR }), { eps: 0.5 });
}
function ears(S, add) { const { P } = S; for (const s of [-1, 1]) add('ear' + s, [ell(P(s * 79, 92, -4), [9, 25, 15], S.fr, 0), ell(P(s * 75, 70, -2), [8, 11, 9], S.fr, 7)], (q, n, v) => { const [, u, r] = S.fr.inv(q), d = hypot((abs(r) - 80) / 0.6, (u - 9)); return { R: d < 13 ? RAW : SKIN, v: v - (d < 13 ? 0.34 : d < 17 ? -0.06 : 0), cuts: d < 13 ? CR : CS }; }, { selfSeam: 6 }); }
const STEP = stepUp([SKIN, RAW, MOSS, HAIR, SMOCK]);
// his shoulders, in what was a good smock, and the road's own stones lying on them; his arms go down from there into the dark
function shoulders(S, add) {
  const x0 = S.p.at[0] * 0.5, P = (x, h, f) => [x + x0, -h, f], fr = { o: [0, 0, 0], F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] };
  add('neck', [cone(P(0, 104, -30), P(0, 134, -30), 46, 48, 0), cone(P(-44, 128, -20), P(-86, 104, -30), 18, 22, 14), cone(P(44, 128, -20), P(86, 104, -30), 18, 22, 14)], (q, n, v) => { const x = q[0], h = -q[1], w = mod(h + abs(x) * 0.2 + noise(x * 0.06, 3, 7) * 6, 11); return { R: SKIN, v: v * 0.62 - 0.08 - (w < 1.3 ? 0.18 : 0), cuts: CS }; }, { ao: 0.7, cast: 0.3 });
  const O = [ell(P(0, 44, -40), [128, 70, 46], fr, 0), box(P(0, 10, -44), [168, 40, 34], fr, 14, 0)]; for (const s of [-1, 1]) O.push(ell(P(s * 112, 88, -34), [44, 38, 36], fr, 18), cone(P(s * 60, 112, -40), P(s * 112, 96, -36), 22, 34, 16), cone(P(s * 122, 84, -30), P(s * 146, 10, -14), 36, 30, 14));
  add('smock', O, (q, n, v) => { const x = q[0], h = -q[1], a = abs(x), m = !S.p.dim && n[1] < -0.15 && moss((e) => noise(x * 0.05 + h * 0.02 + 3, (h - e) * 0.05 - x * 0.016, 14) * 0.66 + noise(x * 0.13 - h * 0.05, (h - e) * 0.12 + x * 0.05, 6) * 0.34, x + 200, 300 - h, 0.68 + max(0, 70 - h) * 0.002, v * 0.8); if (m) return m; const k = noise(x * 0.03 + 5, h * 0.03, 11), f = mod((x * 0.9 + Math.sign(x) * h * 0.55) * 0.9 + k * 34, 23), sm = abs(a - 92 + (h - 60) * 0.12) < 1, pt = hypot((x - 104) / 14, (h - 62) / 11) < 1 && max(abs(x - 104) / 13, abs(h - 62) / 10) > 0.8; return { R: SMOCK, v: v * 0.74 - 0.08 - (f < 1.6 ? 0.2 : f < 4 ? -0.08 : 0) - (sm || pt ? 0.2 : 0) - max(0, 70 - h) * 0.0052, cuts: CM }; }, { ao: 0.7, cast: 0.3, selfSeam: 12 });
  const C = []; for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const u = i / 6; C.push(cone(P(s * lerp(92, 46, u), lerp(116, 104, u) + sin(u * PI) * 5, lerp(-22, 16, u)), P(s * lerp(84, 38, u), lerp(115, 101, u) + sin(u * PI) * 5, lerp(-15, 22, u)), 7, 7, 3)); } add('collar', C, (q, n, v) => ({ R: SMOCK, v: v * 0.8 + 0.02 - (noise(q[0] * 0.2, q[1] * 0.2, 3) > 0.66 ? 0.16 : 0), cuts: CM }), { ao: 0.6 });
  const T = []; for (const [x, h, w, r] of [[-126, 127, 9, 6], [-110, 131, 7, 5], [-98, 131, 5, 4], [104, 131, 8, 6], [120, 129, 10, 6], [135, 123, 6, 4]]) T.push(box(P(x, h, -26), [w, r, 7], frameOf([0, 0, 0], x * 3, x % 7), 1.6, 0)); add('cobbles', T, (q, n, v) => ({ R: STONE, v: v * 0.8 - 0.04, cuts: [0.14, 0.3, 0.46, 0.64, 0.84].slice(0, STONE.length - 1) }), { eps: 0.4 });
}
export function face(p) { const S = solve(p), G = [], mk = {}, add = (name, solids, mat, o = {}) => G.push({ name, solids, mat, eps: 0.8, ao: 0.5, cast: 0.2, ...o }); if (p.back !== 0) shoulders(S, add); if (p.head === 0) return { S, G, mk }; skull(S, add); eyes(S, add, mk); nose(S, add); mouth(S, add); ears(S, add); beard(S, add); brows(S, add); mk.brow = S.P(0, 112, 80); mk.mouth = S.P(0, 34, 84); mk.nose = S.P(0, 68, 110); return { S, G, mk }; }
export const KEYS = ['eye0', 'eye1', 'brow', 'mouth', 'nose'];
// cut: 0 the whole of him, inked round; 'wall' what is seen of him through the breach; 'hole' through the hole; 'arch' by the drain arch
const lap = (X, Y) => under(X, Y) && Y > top(X) + SOFFIT + 1 && abs(X + 0.5 - MID) < 213, CUT = { wall: (X, Y) => inner(X, Y) || lap(X, Y), hole, arch: (X, Y) => lap(X, Y) };
// the lamp is on the figure's right hand as it is painted (the sprites face it); the hall's own light is from the left. So he is painted as he is in a glass, and the picture is turned over
const glass = (p) => ({ ...p, at: [-p.at[0], p.at[1]], y: -p.y, r: -p.r, g: [-p.g[0], p.g[1]], lid: [p.lid[1], p.lid[0]], hang: -p.hang, bs: -1 });
const over = (d) => { for (let y = 0; y < H; y++) d.subarray(y * W, y * W + W).reverse(); };
export function paint(p0) {
  const B = face(glass({ ...BASE, ...p0 })), Q = new Pic().cast(B.G), cut = CUT[p0.cut]; Q.shade().tidy(2).seams(2); const L = new Img(W, H); Q.bake(L); if (!cut) rim(L, STEP); over(L.d); over(Q.g);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (y >= OY || (cut && !cut(x - OX + MID, y - OY + F0))) L.d[y * W + x] = 0; settle(L, new Set([num(WHITE[WHITE.length - 1])])); if (!cut) { L.outline(OUTLINE); for (let k = OY * W; k < L.d.length; k++) L.d[k] = 0; }
  if (p0.dim) { const D = p0.dim, M = new Map(), hair = Q.groups.map((g) => !!g && /^(beard|tache|smock|collar|neck|cobbles)/.test(g.name)); for (const R of [SKIN, RAW, MOSS, HAIR, WHITE, SMOCK]) R.forEach((c, i) => M.set(num(c), num(R[max(0, i - (R === SMOCK || (R === HAIR && i < 4) ? 1 : D))]))); for (let k = 0; k < L.d.length; k++) if (L.d[k] && Q.g[k] && !hair[Q.g[k]]) L.d[k] = num(HAIR[0]); else if (M.has(L.d[k])) L.d[k] = M.get(L.d[k]); }   // (all that there is to be seen of him under there is that there is hair)
  const at = {}; for (const k of KEYS) { const m = B.mk[k === 'eye0' ? 'eye1' : k === 'eye1' ? 'eye0' : k]; if (m) at[k] = [-round(m[0]), round(m[1])]; } return { layers: { body: L }, at };
}
// ---------------------------------------------------------------- his looks, by name (the fight asks for them: `face(name)` in src/bosses/giant.js)
const Q0 = (o) => ({ ...BASE, back: 0, ...o });
export const FACES = {
  calm_0: Q0({ hang: -3 }), calm_1: Q0({ hang: 0, nose: 0.05 }), calm_2: Q0({ hang: 3, nose: 0.1 }), calm_3: Q0({ hang: 0.5, nose: 0.05 }),
  squint: Q0({ lid: [0.86, 0.8], brow: [-7, -2], nose: 0.7, t: 10, g: [0, -0.4] }), awe: Q0({ lid: [-0.2, -0.2], brow: [12, 9], m: 0.3, t: 2, g: [0, 0.1] }), awe_1: Q0({ lid: [-0.12, -0.12], brow: [11, 8], m: 0.42, mw: 0.3, ml: 0.6, t: 0, g: [0, 0.5] }),
  glee: Q0({ m: 0.4, mw: 0.8, ml: 1, lid: [0.42, 0.42], brow: [6, 3], t: 2, g: [0, -0.5] }), glee_1: Q0({ m: 0.62, mw: 0.9, ml: 1, lid: [0.7, 0.7], brow: [8, 4], t: -4, g: [0, -0.3] }), glum: Q0({ lid: [0.52, 0.52], brow: [9, -6], ml: -1, t: 13, g: [0, -0.7] }), glum_1: Q0({ lid: [0.6, 0.6], brow: [10, -6], ml: -1, puff: 0.5, t: 14, g: [0, -0.8] }),
  hm: Q0({ lid: [0.4, 0.1], brow: [-1, 2], bq: 9, r: 5, mw: -0.7, g: [0, -0.6] }), wide: Q0({ lid: [-0.1, -0.1], brow: [8, 5], g: [0, -0.6], t: 9 }),
  ah: Q0({ m: 0.36, lid: [0.5, 0.5], brow: [9, 1], nose: 0.5, t: 0, g: [0, 0.5] }), ah_1: Q0({ m: 0.6, lid: [0.84, 0.84], brow: [12, 2], nose: 0.9, t: -7 }), ah_2: Q0({ m: 0.86, lid: [1, 1], brow: [14, 2], nose: 1, t: -13, at: [0, 66] }), choo: Q0({ m: 1, mw: -0.3, lid: [1, 1], brow: [-8, 0], nose: 1, t: 24, at: [0, 54], hang: 6 }), choo_1: Q0({ m: 0.5, mw: -0.3, lid: [1, 1], brow: [-7, 0], nose: 0.8, t: 26, at: [0, 52], hang: -5 }), sniff: Q0({ lid: [0.62, 0.5], brow: [8, -3], ml: -0.6, nose: 0.6, t: 10, g: [0, -0.5] }),
  near_r: Q0({ y: 26, t: 12, lid: [-0.05, -0.16], brow: [6, 4], bq: 4, g: [0.5, -0.5], m: 0.12, at: [-20, 63] }), near_l: Q0({ y: -26, t: 12, lid: [-0.16, -0.05], brow: [6, 4], bq: -4, g: [-0.5, -0.5], m: 0.12, at: [20, 63] }), bop: Q0({ lid: [1, 1], brow: [13, 0], nose: 1, m: 0.5, mw: 0.5, t: -9, at: [0, 66] }), wince: Q0({ lid: [1, 0.3], brow: [2, -4], bq: 6, nose: 0.8, ml: -0.5, m: 0.2, mw: 0.5, r: -5, g: [0, -0.6] }),
  boo: Q0({ lid: [-0.3, -0.3], brow: [15, 13], m: 1, mw: 0.5, t: 4, g: [0, -0.3] }), end: Q0({ lid: [0.46, 0.46], brow: [10, -3], ml: 0.4, t: 13, g: [0, -0.8] }), end_1: Q0({ lid: [0.74, 0.74], brow: [9, -4], ml: 0.6, mw: 0.2, t: 14, g: [0, -0.8] }), end_2: Q0({ lid: [1, 1], brow: [7, -4], ml: 0.8, mw: 0.3, t: 15 }),
};
// where he can look with nothing else of him moved: the pictures of his eyes alone, laid over a calm face
export const GX = [-1, -0.5, 0, 0.5, 1], GY = [-0.7, 0.1], EYES = Object.fromEntries([...GY.flatMap((b, j) => GX.map((a, i) => [`eyes_${j}${i}`, Q0({ g: [a, b], lid: j ? [0.14, 0.14] : [0.26, 0.26] })])), ['eyes_half', Q0({ lid: [0.66, 0.66] })], ['eyes_shut', Q0({ lid: [1, 1] })]]);
// and the one eye, behind the hole
const PP = (o) => ({ ...BASE, back: 0, cut: 'hole', at: [-32, 78], t: 0, ...o });
export const PEEPS = Object.fromEntries([...GY.flatMap((b, j) => GX.map((a, i) => [`peep_${j}${i}`, PP({ g: [a, b], lid: [0.1, j ? 0.04 : 0.14] })])), ['peep_half', PP({ lid: [0, 0.6], g: [0, -0.5] })], ['peep_shut', PP({ lid: [0, 1] })], ['peep_wide', PP({ lid: [0, -0.3], brow: [9, 7], g: [0, -0.6] })], ['peep_glad', PP({ lid: [0, 0.5], brow: [4, 3], g: [0, -0.6] })], ['peep_sore', PP({ lid: [0, 0.8], brow: [-6, 0], g: [0, -0.6], nose: 1 })]]);
export const BACK = { ...BASE, back: 1, head: 0, cut: 'wall' }, LAP = { ...BASE, back: 1, head: 0, cut: 'arch', dim: 2 }, HANG = [-3, 0, 3].map((h) => ({ ...BASE, back: 0, cut: 'arch', at: [-32, 78], hang: h, dim: 2 }));
void B1; void EN; void IRON; void GOLD; void CI; void glint; void TWIG; void min;
