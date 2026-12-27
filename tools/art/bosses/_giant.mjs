// The Unburied Giant: the figure (tools/art/bosses/procession_39.mjs bakes him). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: when the castle road was made there was a hollow under it, and a giant was sitting in the hollow, who was no trouble. They asked whether he would mind the road on his shoulders for
// a day or two, till the mortar went off. He said that he would not. Then they built the wall. He has not liked to move, because of the road. That was four hundred years ago. He has a hole to see
// out by, that he has drawn a sun round, with one finger, from memory; and a slot at the foot of the wall for his hands, and in four hundred years his hands have learnt to be all sorts of company:
// a little man, who has shoes; a goose; a game that he plays against himself, and loses. He hears footsteps go over him. He keeps the shoes that come down. Nobody has ever come by at the bottom.
//
// HOW HE IS MADE: solid masses on bones (_solid.mjs). This is his hand: a wrist, a palm, four fingers of three bones and a thumb, each a thing of its own. (His face is _giant_face.mjs.)
// Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. The hand's own space is [f, u, r]: the way the fingers point, the back of it, and out to the thumb's side, which is the
// eye's. (So it is his left hand that points to the right. It is his right that points to the left, and that one is this one's reflection.)
import { Img, clamp, lerp } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, crack, settle, stepUp, rim } from './_figure.mjs';

export const W = 400, H = 300, OX = 200, OY = 250;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round, atan2 } = Math;
const B2 = PAL.BOSSES_2, B3 = PAL.BOSSES_3, EN = PAL.ENV, AR = PAL.ARMS, PH = PAL.PHOBOS, FD = PAL.FOES_DEAD;
export const num = (c) => (typeof c === 'number' ? c : parseInt('ff' + c.slice(5, 7) + c.slice(3, 5) + c.slice(1, 3), 16) >>> 0);
export const SKIN = B2.vellum, RAW = FD.skinR, NAIL = B3.horn, MOSS = B3.briar, IRON = EN.iron, GOLD = EN.gold, HIDE = PH.leather, RED = AR.crimson, STONE = EN.stone, TRAIL = [B2.plate[3], B2.plate[4], B2.plate[5], B2.plate[6]];
export const CS = [0.12, 0.26, 0.42, 0.58, 0.76, 0.95], CR = [0.14, 0.3, 0.46, 0.64, 0.84], CI = [0.14, 0.32, 0.54, 0.76, 0.94], CL = [0.16, 0.34, 0.54, 0.78], CN = [0.1, 0.2, 0.32, 0.46, 0.6, 0.76, 0.92];
export const mod = (a, n) => ((a % n) + n) % n;

// ---------------------------------------------------------------- the pose
// w: the wrist [x, height, z]; y t r: the hand turned to the eye, its fingers tipped down, rolled (the back of it toward the eye +); el: where the elbow is [x, height, z]
// I M R L: the fingers, each [knuckle, second, last, spread] in degrees shut (spread + toward the thumb), or { to: [x, height, z], b } the end of it set down there, b how far the last bone is bent
// T: the thumb, [across the palm, out from it, second, last]
// neck: his arm is a goose's neck, and lit as far as this share of it; sI sM: 1 when that finger has its shoe on; loose: shoes that are off, [the lady's 1 | the carter's 0, x, height, tipped up]; tuck: how far the hand is sunk back in the dark (steps); wet
export const BASE = { w: [-4, 112, 0], y: 30, t: 80, r: 0, el: [-44, 66, -74], I: { to: [22, 12, 16], b: 8 }, M: { to: [-10, 12, 2], b: 8 }, R: [82, 96, 50, 0], L: [88, 100, 56, -4], T: [34, 20, 26, 22], sI: 1, sM: 1, loose: null, tuck: 0 };
export const FING = { I: { r: [49, 1.5, 17], L: [31, 21, 15], w: [8.4, 7.5, 6.9, 5.7] }, M: { r: [51, 2.4, 5.8], L: [34, 23, 15.5], w: [8.7, 7.7, 7.1, 5.9] }, R: { r: [49, 1.6, -5.8], L: [32, 22, 15], w: [8.3, 7.4, 6.8, 5.6] }, L: { r: [45, 0, -16.2], L: [25, 17, 13], w: [7.3, 6.5, 5.9, 4.9] } };
const ORDER = ['L', 'R', 'M', 'I'];
export function solve(p) {
  const o = [p.w[0], -p.w[1], p.w[2]], fr = frameOf(o, p.y, p.t, [0, 0, 0], p.r), S = { p, fr, F: {} }, w3 = (a) => [a[0], -a[1], a[2]];
  for (const k of ORDER) { const f = FING[k], q = p[k], a = fr.at(...f.r); let P; if (Array.isArray(q)) {
    const s = (q[3] || 0) * rad, dir = (g) => { const d = V.add(V.mul(fr.F, cos(g)), fr.U, -sin(g)); return V.unit(V.add(V.mul(d, cos(s)), fr.N, sin(s))); }, a1 = q[0] * rad, a2 = a1 + q[1] * rad, a3 = a2 + q[2] * rad, b = V.add(a, dir(a1), f.L[0]), c = V.add(b, dir(a2), f.L[1]); P = [a, b, c, V.add(c, dir(a3), f.L[2])]; }
  else { const e = w3(q.to), d0 = V.unit(V.sub(e, a)), pal = V.unit(V.add(V.mul(fr.U, -1), d0, V.dot(fr.U, d0))), g = (q.b || 0) * rad, dl = V.unit(V.add(V.mul(d0, cos(g)), pal, sin(g))), c0 = V.add(e, dl, -f.L[2]), k3 = ik3(a, c0, f.L[0], f.L[1], q.out ? w3(q.out) : fr.U); P = [a, k3.mid, k3.end, V.add(k3.end, dl, f.L[2])]; S.F[k + 'off'] = V.len(V.sub(P[3], e)); }
    S.F[k] = P; }
  { const [a, b, c, d] = p.T.map((v) => v * rad), base = fr.at(9, -5, 14), D = (g, h) => V.unit(V.add(V.add(V.mul(fr.F, cos(g) * cos(h)), fr.N, sin(h) * cos(g)), fr.U, -sin(g))), d1 = D(a, b), m = V.add(base, d1, 23), d2 = D(a + c, b - c * 0.35), n = V.add(m, d2, 17), d3 = D(a + c + d, b - (c + d) * 0.35), e = V.add(n, d3, 14); S.F.T = [base, m, n, e]; }
  S.el = w3(p.el); return S;
}

// ---------------------------------------------------------------- what he is made of
const HV = V.unit([-0.42, -0.62, 1.6]); export const glint = (n, k) => max(0, V.dot(n, HV)) ** k;
// old skin, that has had no sun: pale, dry, cracked like a river bed on the back of it, rubbed red where it is always on the floor; moss where nothing has touched it for a long time
const seg = (P, q) => { let best = 1e9, r = null; for (let i = 0; i + 1 < P.length; i++) { const d = V.sub(P[i + 1], P[i]), l = V.dot(d, d), t = clamp(V.dot(V.sub(q, P[i]), d) / l), c = V.add(P[i], d, t), e = V.len(V.sub(q, c)); if (e < best) { best = e; r = { i, t, c, d: V.unit(d), L: Math.sqrt(l) }; } } return r; };
// moss: cushions of it, lit along the top of each tuft and dark under. g(dy): how thick it lies that far down from here; q0: how thick it must be
export const moss = (g, x, y, q0, v) => { const t = (noise(x * 0.42, y * 0.42, 31) - 0.5) * 0.16, m = g(0) + t; if (m < q0) return null; const up = g(-2.4) + t < q0, dn = g(2.4) + t < q0, k = noise(x * 0.5, y * 0.7, 12); return { R: MOSS, v: v * 0.8 + (up ? 0.3 : dn ? -0.24 : 0.02) + (k > 0.66 ? 0.14 : k < 0.3 ? -0.12 : 0), cuts: CR }; };
const dim = (p, m) => (p.tuck || p.lit ? { ...m, v: (m.v ?? 0.4) - (p.tuck || 0) + (p.lit || 0) } : m);   // (lit: a hand that is held up in front of his own face)
const skin = (p, dv = 0) => (q, n, v) => dim(p, { R: SKIN, v: v + dv, cuts: CS });
// which way the back of a finger looks, at that bone: it folds toward the palm, so its back is on the outside of the fold
const dorsal = (P, i, fr, side) => { const n = P.length - 1, a = V.unit(V.sub(P[1], P[0])), b = V.unit(V.sub(P[2], P[1])), c = V.unit(V.sub(P[n], P[n - 1])), t = V.sub(i === 0 ? a : i === 1 ? a : b, i === 0 ? b : c); let w = V.dot(side, t); if (abs(w) < 0.12) w = V.dot(side, fr.U); return w < 0 ? -1 : 1; };
function fingerSkin(S, k) {
  const P = S.F[k], f = FING[k], fr = S.fr, th = k === 'T', W0 = th ? [11, 9, 8.4, 7] : f.w; return (q, n, v) => {
    const s = seg(P, q), side = V.cross(s.d, fr.N), ref = th ? V.add(V.mul(fr.U, 0.72), fr.N, 0.7) : null, dors = th ? V.unit(V.add(ref, s.d, -V.dot(ref, s.d))) : V.mul(V.unit(side), dorsal(P, s.i, fr, side)), up = V.dot(n, dors), lat = V.dot(n, V.cross(s.d, dors)), along = s.t * s.L, r = W0[s.i];
    if (s.i === P.length - 2) {   // the last bone: the nail, thick and ridged and split, and the pad under it
      if (along > s.L * 0.36 && up > 0.34 && abs(lat) < 0.8) { const edge = along < s.L * 0.36 + 1.3 || abs(lat) > 0.72; return dim(S.p, { R: NAIL, v: edge ? 0.1 : v + (along > s.L * 0.86 ? 0.16 : 0) + glint(n, 10) * 0.3 - (abs(lat - 0.2) < 0.07 && along > s.L * 0.66 ? 0.34 : 0), cuts: CR }); }
      if (up < -0.1 && along > s.L * 0.4) return dim(S.p, { R: RAW, v: v + 0.06, cuts: CR }); }
    const j = s.i > 0 ? along : 99, e = s.L - along; if (up > 0.2 && s.i < P.length - 2 && e < 6.5) { const w = abs(e - 1.2) < 0.7 || abs(e - 4.6) < 0.6; const raw = e < 5 && up > 0.5 && noise(q[0] * 0.3, q[1] * 0.3, 4) > 0.34; return dim(S.p, w && up < 0.96 ? { R: SKIN, v: v - 0.2, cuts: CS } : { R: raw ? RAW : SKIN, v: v + (raw ? 0.08 : 0.04), cuts: raw ? CR : CS }); }   // the knuckle: red, and in folds
    if (up > 0.2 && j < 3.2) return dim(S.p, { R: SKIN, v: v - (abs(j - 2) < 0.7 ? 0.22 : 0), cuts: CS });
    if (up < -0.2 && s.i > 0 && j < 1.2) return dim(S.p, { R: SKIN, v: v - 0.22, cuts: CS });
    void r; return dim(S.p, { R: SKIN, v: v + 0.02, cuts: CS }); };
}
function backSkin(S) { const fr = S.fr; return (q, n, v) => {
  const [f, u, r] = fr.inv(q), up = V.dot(n, fr.U);
  if (r > 9 && f > 26) { const d = hypot(f - 37, (u - 3) * 1.1); if (d < 5.4) return d < 2.4 ? { R: PH.black, v: 0, i: 0, fix: 1 } : dim(S.p, d < 4.2 ? { R: AR.linen, v: v + 0.3, cuts: CR } : { R: PH.black, v: 0.2, cuts: CR }); }   // an eye: drawn on, for the goose. On the little man it is a button
  if (up > 0.25) {
    { const g = (d) => { const a = f + d * 0.5, b = r + d; return noise(a * 0.09 + 3, b * 0.09 + 9, 5) * 0.65 + noise(a * 0.24, b * 0.24, 8) * 0.35 + 0.16 * clamp(1 - a / 22); }, m = f < 30 && moss(g, f + 60, r + 60, 0.71, v); if (m) return dim(S.p, m); }
    for (const [k, F] of Object.entries(FING)) { const [bf, , br] = F.r, t = (f - 6) / (bf - 6); if (t > 0.25 && t < 0.98) { const c = lerp(r * 0 + br * 0.45, br, t), d = r - c; if (abs(d) < 2.6) return dim(S.p, { R: SKIN, v: v + (d > 0.6 ? 0.1 : d < -1.2 ? -0.18 : 0.02), cuts: CS }); } void k; }   // the cords that work the fingers
    const [d, id] = crack(f + 40, r + 60 + u * 0.4, 15, 3); if (d < 0.8 && id > 0.3) return dim(S.p, { R: SKIN, v: v - 0.2, cuts: CS }); }
  else if (up < -0.35) { const a = abs(f - 20 - r * 0.4) < 0.9 || abs(f - 33 + r * 0.16) < 0.9 || (r > 4 && abs(hypot(f - 8, r - 20) - 17) < 0.9); const pink = hypot((f - 14) / 13, (r - 11) / 9) < 0.8 || hypot((f - 16) / 14, (r + 13) / 7) < 0.8; return dim(S.p, a ? { R: SKIN, v: v - 0.22, cuts: CS } : { R: pink && noise(f * 0.3, r * 0.3, 7) > 0.4 ? RAW : SKIN, v: v + 0.2, cuts: pink ? CR : CS }); }
  return dim(S.p, { R: SKIN, v: v - 0.03, cuts: CS }); }; }

// ---------------------------------------------------------------- his hand
function palm(S, add, mk) {
  const fr = S.fr, at = fr.at, O = [box(at(28, -0.5, 0), [23, 9.5, 20.5], fr, 8, 6), box(at(9, -1, 0), [12, 10, 14.5], fr, 8, 7), ell(at(18, -8, 13), [18, 8.5, 9.5], fr, 7), ell(at(20, -7, -13), [20, 7.5, 8.5], fr, 7)];
  { const T = S.F.T, m = V.add(T[0], V.sub(T[1], T[0]), 0.72), i = at(38, -3, 17); O.push(cone(at(14, -5, 14), V.add(m, V.sub(i, m), 0.3), 10, 6, 6), cone(m, i, 5.4, 6.4, 7), cone(at(22, -5, 15), V.add(m, V.sub(i, m), 0.55), 8, 5, 7)); }   // (the skin between the thumb and the first knuckle)
  for (const k of ORDER) { const [f, u, r] = FING[k].r; O.push(ell(at(f - 2, u + 1.6, r), [7.5, 7.6, 7.2], fr, 5)); O.push(cone(at(12, 5.4, r * 0.5), at(f - 6, u + 4.4, r), 2.6, 3.2, 4)); }
  add('palm', O, backSkin(S), { selfSeam: 7 }); mk.wrist = at(0, 0, 0); mk.palm = at(26, -9, 0); mk.back = at(26, 11, 0);
}
function digits(S, add, mk) {
  for (const k of ORDER) { const P = S.F[k], w = FING[k].w, O = [cone(P[0], P[1], w[0], w[1], 0), cone(P[1], P[2], w[1] * 0.98, w[2], 2.4), cone(P[2], P[3], w[2] * 0.98, w[3], 2.4), ell(P[1], [w[1] * 1.1, w[1] * 1.12, w[1] * 1.04], S.fr, 3), ell(P[2], [w[2] * 1.08, w[2] * 1.1, w[2] * 1.02], S.fr, 3)]; add('fing' + k, O, fingerSkin(S, k), { selfSeam: 5 }); mk['tip' + k] = P[3]; if (k === 'M') mk.kn = P[1]; }
  const P = S.F.T; add('thumb', [cone(P[0], P[1], 13, 9.6, 5), cone(P[1], P[2], 9.4, 8.2, 3), cone(P[2], P[3], 8.4, 6.8, 3), ell(P[1], [10, 10.2, 9.8], S.fr, 3), ell(P[2], [8.9, 8.9, 8.8], S.fr, 3)], fingerSkin(S, 'T'), { selfSeam: 6 }); mk.tipT = P[3];
}
// the arm goes back into the dark that he sits in; and what is left of the iron they put on it
const SK1 = SKIN.slice(1);
export const SMOCK = PAL.BOSSES_4.gaolHide.slice(1), CM = [0.16, 0.36, 0.58, 0.82];
const elbow = (S) => (S.p.neck ? S.el : V.add(S.fr.at(1, 0, 0), V.sub(S.el, S.fr.at(1, 0, 0)), 1.36));
function arm(S, add, mk) {
  const nk = S.p.neck, a = S.fr.at(1, 0, 0), b = elbow(S), D = V.unit(V.sub(b, a)), L = V.len(V.sub(b, a)), fr = { F: D, U: V.unit(V.cross(D, [0, 0, 1])), N: V.unit(V.cross(D, V.cross(D, [0, 0, 1]))) }, cut = nk ? max(0.42, 1 - 40 / L) : 0.5, pt = (t) => V.add(a, D, L * t), tw = (q) => atan2(V.dot(V.sub(q, a), fr.U), V.dot(V.sub(q, a), fr.N));
  add('arm', [cone(a, pt(0.3), 12.6, 15.4, 5), cone(pt(0.26), pt(cut + 0.04), 15.6, 15.8, 6)], (q, n, v) => { const t = V.dot(V.sub(q, a), D) / L, far = t * (nk ? 0.24 : 0.5), [d, id] = crack(t * L + 20, tw(q) * 15, 17, 6), cord = abs(tw(q) + 1.9 + t) < 0.05 && t < 0.5; const R = (S.p.tuck || 0) > 0.16 ? SKIN : SK1, cuts = R === SKIN ? CS : CR; if ((d < 0.8 && id > 0.5) || cord) return dim(S.p, { R, v: v - far - 0.2, cuts }); return dim(S.p, moss((e) => noise((q[0] + 9) * 0.1, (q[1] + e) * 0.1, 2) - (n[1] > 0.1 ? 1 : 0), q[0] + 200, q[1] + 300, 0.74, v - far) || { R, v: v - far + 0.02, cuts }); }, { selfSeam: 9 });
  // his sleeve, that he turned up to do it: it was a good smock once. (An arm that stands on the floor stands on its elbow; any other goes back in the dark)
  const wool = (q, n, v) => { const t = V.dot(V.sub(q, a), D) / L; const w = tw(q), k = noise(t * L * 0.16 + 3, w * 1.7 + 9, 8), f = abs(mod(t * L + w * 7 + k * 9, 15) - 4), hem = abs(t - cut) * L; return { R: SMOCK, v: v * 0.86 - (nk ? 0.06 : 0.02 + max(0, t - cut) * 0.3) - (f < 1.2 && hem > 5 ? 0.22 : 0) + (f > 2 && f < 4 && hem > 5 ? 0.12 : 0) - (S.p.tuck || 0), cuts: CM }; };
  const roll = []; for (const [d, r, w] of [[0, 17.6, 3.6], [6, 17.4, 3.4]]) for (let i = 0; i < 14; i++) { const g = i / 14 * 2 * PI, h = (i + 1) / 14 * 2 * PI, q = (x) => V.add(V.add(V.add(pt(cut), D, d), fr.U, cos(x) * r), fr.N, sin(x) * r); roll.push(cone(q(g), q(h), w, w, 1)); } add('hem', roll, wool, { eps: 0.5, selfSeam: 4 });
  add('sleeve', nk ? [cone(pt(cut + 0.03), b, 17, 17.5, 4), ell(b, [19, 17.4, 19], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 5), ...(S.p.up ? [cone(b, V.add(b, S.p.up, 0.5), 18.4, 20, 6), cone(V.add(b, S.p.up, 0.5), V.add(b, S.p.up), 20, 21, 4)] : [cone(b, V.add(b, [-10, -13, -46]), 18, 19, 6)])] : [cone(pt(cut + 0.03), b, 16.6, 15.4, 4), cone(b, V.add(b, [-15, -3, -46]), 15.4, 8, 6)], wool, { eps: 0.6, selfSeam: 9 });
  const c = V.add(a, D, 13), ring = []; for (let i = 0; i < 16; i++) { const g = i / 16 * 2 * PI, h = (i + 1) / 16 * 2 * PI, q = (x, d) => V.add(V.add(V.add(c, D, d), fr.U, cos(x) * 15.6), fr.N, sin(x) * 15.6); ring.push(cone(q(g, -3), q(h, -3), 2.5, 2.5, 0), cone(q(g, 3), q(h, 3), 2.5, 2.5, 0)); }
  add('iron', ring, (q, n, v) => ({ R: IRON, v: v * 0.9 + glint(n, 16) * 0.3 - S.p.tuck, cuts: CI }), { eps: 0.4 }); mk.cuff = V.add(c, [0, 1, 0], 17);
  for (let i = 0; i < 3; i++) { const o = [mk.cuff[0] - i * 0.8, mk.cuff[1] + 3 + i * 6.4, mk.cuff[2]], e = i & 1 ? [0.2, 0, 1] : [1, 0, 0.2], u = V.unit(e), K = []; for (let j = 0; j < 10; j++) { const g = j / 10 * 2 * PI, h = (j + 1) / 10 * 2 * PI, q = (x) => V.add(V.add(o, u, cos(x) * 2.9), [0, 1, 0], sin(x) * 4.4); K.push(cone(q(g), q(h), 1.15, 1.15, 0)); } add('link' + i, K, (q, n, v) => ({ R: IRON, v: v * 0.9 + 0.05 + glint(n, 12) * 0.3 - S.p.tuck, cuts: CI }), { eps: 0.3 }); }
}
// a king's crown, that came down one winter with nobody in it. It fits his finger, and he has worn the points off it
function crown(S, add) {
  const P = S.F.R, d = V.unit(V.sub(P[1], P[0])), o = V.add(P[0], d, 15), u = V.unit(V.cross(d, S.fr.N)), n0 = V.cross(d, u), O = [], pt = (g, r, h) => V.add(V.add(V.add(o, d, h), u, cos(g) * r), n0, sin(g) * r); for (let i = 0; i < 14; i++) { const g = i / 14 * 2 * PI, h = (i + 1) / 14 * 2 * PI; O.push(cone(pt(g, 9.4, 0), pt(h, 9.4, 0), 2.3, 2.3, 0)); }
  add('crown', O, (q, n, v) => ({ R: GOLD, v: v * 0.96 + 0.04 + glint(n, 14) * 0.3 - (S.p.tuck || 0) * 1.3, cuts: CI }), { eps: 0.35 });
}
// the little man's shoes: they are not a pair. One is a carter's boot; the other is a lady's, and red
export function shoeAt(add, lady, sole, dn, ahead, dim = 0, id = lady) {
  const sd = V.cross(dn, ahead), fr = { F: ahead, U: V.mul(dn, -1), N: sd }, at = (f, u, r = 0) => V.add(V.add(V.add(sole, ahead, f), dn, -u), sd, r);
  const R = lady ? RED : HIDE, m0 = (q, n, v) => { const x = V.dot(V.sub(q, sole), ahead), y = -V.dot(V.sub(q, sole), dn); if (y < 2.6) return { R: lady ? RED : PH.black, v: 0.12, i: lady ? 0 : 1 }; if (!lady && y > 15.5) return { R: HIDE, v: v + 0.14, cuts: CR }; if (!lady && y > 6 && x > 1 && x < 7 && mod(y, 3.2) < 1) return { R: B2.vellum, v: v + 0.1, cuts: CS }; return { R, v: v + (lady ? 0.06 : 0) + glint(n, 9) * (lady ? 0.4 : 0.22), cuts: lady ? CL : CR }; }, m = dim ? (...a) => { const c = m0(...a); return { ...c, v: c.v - dim }; } : m0;
  add('shoe' + id, lady ? [cone(at(-1, 7), at(-1.4, 13.5), 8.2, 9, 2), ell(at(9, 4.6), [10, 5, 6.2], fr, 4), box(at(3, 1.4), [12, 1.4, 5.4], fr, 1, 0), box(at(-6, 1.6), [2.6, 3.4, 3.2], fr, 1, 1)] : [cone(at(-1, 8), at(-1.4, 21), 8.4, 10, 2), ell(at(8, 5), [12, 6, 7.6], fr, 4), box(at(2, 1.6), [14, 1.6, 7.4], fr, 1, 0)], m, { eps: 0.4, selfSeam: 4 });
  if (lady) add('buckle', [box(at(8, 8.6, 0), [3, 1.4, 3], fr, 0.6, 0)], (q, n, v) => ({ R: GOLD, v: v + 0.2 - dim, cuts: CI }), { eps: 0.3 });
}
function shoes(S, add) {
  const p = S.p; for (const [k, lady, on] of [['M', 1, p.sM], ['I', 0, p.sI]]) if (on) { const P = S.F[k], dn = V.unit(V.sub(P[3], P[2])); shoeAt(add, lady, V.add(P[3], dn, 6), dn, V.unit(V.sub(S.fr.U, V.mul(dn, V.dot(S.fr.U, dn)))), p.tuck || 0); }
  for (const [lady, x, h, a = 0, z = 10] of p.loose || []) { const c = cos(a * rad), q = sin(a * rad); shoeAt(add, lady, [x, -h, z], [q, c, 0], V.unit([c * 0.95, -q * 0.95, 0.3]), 0, 'L' + lady); }   // (one that has come off: a, how far it is tipped up at the toe)
}

// ---------------------------------------------------------------- painted
const STEP = stepUp([SKIN, RAW, NAIL, MOSS, IRON, GOLD, HIDE, RED, SMOCK]);
export const KEYS = ['wrist', 'palm', 'back', 'kn', 'tipI', 'tipM', 'tipR', 'tipL', 'tipT'];
export function giant(p) { const S = solve(p), G = [], mk = {}, add = (name, solids, mat, o = {}) => G.push({ name, solids, mat, eps: 0.5, ao: 0.46, cast: 0.18, ...o }); arm(S, add, mk); palm(S, add, mk); digits(S, add, mk); if (p.crown !== 0) crown(S, add); shoes(S, add); return { S, G, mk }; }
export const tipOf = (p) => giant({ ...BASE, ...p }).mk;
export const spl = (P, t) => { const n = P.length - 1, i = clamp(floor(t), 0, n - 1), k = t - i, g = (j) => P[clamp(j, 0, n)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return [0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k * k + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k * k * k)); };
export function crescent(L, P, w, side, cv = { W, H, OX, OY }) { const n = P.length - 1, N = 900, T = TRAIL; for (let i = 0; i <= N; i++) { const t = i / N, q = spl(P, t * n), q2 = spl(P, min(1, t + 0.01) * n), q1 = spl(P, max(0, t - 0.01) * n), tx = q2[0] - q1[0], ty = q2[1] - q1[1], l = hypot(tx, ty) || 1, h = w * sin(PI * t ** 1.7) ** 0.8; for (let d = 0; d < h; d += 0.6) { const X = round(q[0] - ty / l * d * side) + cv.OX, Y = round(-(q[1] + tx / l * d * side)) + cv.OY, u = d / h, z = Y * cv.W + X; if (X < 0 || Y < 0 || X >= cv.W || Y >= cv.OY || L.d[z]) continue; if (u > 0.55 && ((i >> 4) + round(d)) % 5 === 0) continue; L.d[z] = num(T[u < 0.22 ? 3 : u < 0.5 ? 2 : u < 0.78 ? 1 : 0]); } } }
// how fast it went: a few straight lines behind it, thick in the middle, in hard tones, only where the picture is empty
export function streaks(L, S, cv = { W, H, OX, OY }) { for (const [x0, h0, x1, h1, w] of S) { const n = round(abs(x1 - x0)); for (let i = 0; i <= n; i++) { const t = i / n, r = w * sin(PI * t ** 1.5) ** 0.8, x = round(lerp(x0, x1, t)) + cv.OX, y = lerp(-h0, -h1, t) + cv.OY; for (let d = -r / 2; d < r / 2; d++) { const Y = round(y + d), z = Y * cv.W + x; if (x < 0 || Y < 0 || x >= cv.W || Y >= cv.OY || L.d[z]) continue; if (t < 0.3 && (i >> 2) % 3 === 0) continue; L.d[z] = num(TRAIL[t > 0.78 ? 3 : t > 0.5 ? 2 : t > 0.24 ? 1 : 0]); } } } }
export function finish(B, o = {}) {
  const Q = new Pic().cast(B.G); Q.shade().tidy(2).seams(1.8); const L = new Img(W, H); Q.bake(L); rim(L, STEP); for (let k = OY * W; k < L.d.length; k++) L.d[k] = 0; settle(L); { const D = num(SKIN[0]), O = L.d.slice(); L.outline(OUTLINE); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (O[k] || !L.d[k]) continue; let lit = 0; for (const q of [1, -1, W, -W, W + 1, W - 1, -W + 1, -W - 1]) if (O[k + q] && O[k + q] !== D) lit = 1; if (!lit) L.d[k] = 0; } }   // (where the arm has gone into the dark it has no edge)
  for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0; for (const [pts, w, side] of o.smear || []) crescent(L, pts, w, side); if (o.streak) streaks(L, o.streak); return { L, Q };
}
// bits of no more than n pixels that are joined to nothing
function islands(I, n) { const seen = new Uint8Array(W * H), out = []; for (let k = W; k < I.d.length - W; k++) { if (!I.d[k] || seen[k]) continue; const c = [k]; seen[k] = 1; for (let i = 0; i < c.length; i++) for (const q of [1, -1, W, -W, W + 1, W - 1, -W + 1, -W - 1]) { const m = c[i] + q; if (m >= 0 && m < I.d.length && I.d[m] && !seen[m]) { seen[m] = 1; c.push(m); } } if (c.length <= n) out.push(c); } return out; }
// the arm is a picture of its own, laid under the hand: under his beard, too, once he has a face. (But what of it is inside the iron stays with the hand.) What of it has gone into the dark is not painted
// his sleeve goes into the dark in three steps, and ragged: no end to it is ever seen
function fade(arm, B, sleeve) {
  const a = B.S.fr.at(1, 0, 0), b = elbow(B.S), l = hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], INK = num(OUTLINE), T3 = [num(PAL.BOSSES_4.gaolHide[2]), num(PAL.BOSSES_4.gaolHide[1])];
  for (let k = 0; k < arm.d.length; k++) { if (!arm.d[k]) continue; const x = k % W + 0.5 - OX - b[0], y = floor(k / W) + 0.5 - OY - b[1], s = x * u[0] + y * u[1], r = -x * u[1] + y * u[0], n = noise(r * 0.24 + 7, 2, 5) * 9 + noise(r * 0.7, 4, 3) * 2; if (s > 1 + n) arm.d[k] = 0; else if (arm.d[k] !== INK && sleeve(k)) { if (s > n - 7) arm.d[k] = T3[1]; else if (s > n - 15) arm.d[k] = T3[0]; } else if (arm.d[k] === INK && s > n - 15) arm.d[k] = T3[1]; }
}
export function paint(p) {
  const B = giant({ ...BASE, ...p }), { L, Q } = finish(B, { smear: p.smear, streak: p.streak }), at = {}; for (const k of KEYS) if (B.mk[k]) at[k] = [round(B.mk[k][0]), round(B.mk[k][1])];
  const id = Q.groups.map((g) => !!g && /^(arm|hem|sleeve)$/.test(g.name)), D = num(SKIN[0]), arm = new Img(W, H), a = B.S.fr.at(1, 0, 0), R = V.unit(V.sub(elbow(B.S), a)), mine = (k) => id[Q.g[k]] && V.dot(V.sub([k % W + 0.5 - OX, floor(k / W) + 0.5 - OY, Q.z[k]], a), R) > 16, INK = num(OUTLINE), N = [1, -1, W, -W, W + 1, W - 1, -W + 1, -W - 1];
  for (let k = W; k < L.d.length - W; k++) { if (!L.d[k]) continue; if (Q.g[k] ? !mine(k) : L.d[k] !== INK || N.some((q) => Q.g[k + q] && !mine(k + q)) || !N.some((q) => mine(k + q))) continue; if (p.neck || (p.tuck || 0) > 0.16 || L.d[k] !== D) arm.d[k] = L.d[k]; L.d[k] = 0; }
  for (let k = W; k < L.d.length - W; k++) if (arm.d[k] === INK && !N.some((q) => arm.d[k + q] && arm.d[k + q] !== INK)) arm.d[k] = 0;
  if (!p.neck) { const lit = (k) => arm.d[k] && arm.d[k] !== INK, core = new Uint8Array(W * H); for (let k = W; k < L.d.length - W; k++) if (lit(k) && N.filter((q) => lit(k + q)).length > 6) core[k] = 1; for (let k = W * 3; k < L.d.length - W * 3; k++) if (arm.d[k]) { let near = 0; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (core[k + y * W + x]) near = 1; if (!near) arm.d[k] = 0; } }   // (an edge that is left with nothing beside it but the dark goes too)
  if (!p.neck) { const sl = Q.groups.map((g) => !!g && g.name === 'sleeve'); fade(arm, B, (k) => sl[Q.g[k]]); }
  if (p.up) { const b = V.add(elbow(B.S), p.up), l = hypot(p.up[0], p.up[1]), u = [p.up[0] / l, p.up[1] / l], INK = num(OUTLINE), D = num(SMOCK[0]); for (let k = 0; k < arm.d.length; k++) { if (!arm.d[k]) continue; const x = k % W + 0.5 - OX - b[0], y = floor(k / W) + 0.5 - OY - b[1], s = x * u[0] + y * u[1], r = -x * u[1] + y * u[0], n = noise(r * 0.24 + 7, 2, 5) * 14 - 8; if (hypot(x, y) > 70 || abs(r) > 26) continue; if (s > n) arm.d[k] = 0; else if (arm.d[k] === INK && s > n - 34) arm.d[k] = D; } }   // (his upper arm: up into his own smock, and nobody sees where)
  for (const I of [L, arm]) for (const c of islands(I, I === L ? 9 : 60)) for (const k of c) I.d[k] = 0;
  return { layers: { body: L, arm }, at };
}
void atan2; void STONE; void ik3;
