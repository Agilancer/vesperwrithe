// The Wardwright, made again: the figure (tools/art/bosses/magesrise.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the Magister of the Rise, and a wright before he is anything else: a draughtsman, who rules the lines the city's magic
// has to keep to. Very tall, very thin, very sure of his own hand. A peaked hood, and in it a porcelain face with one eye open and the
// other only painted; a collar like a fan; a short mantle in points; violet to the ground, or rather to a foot above it, for he does not
// care to touch the floor: under the hem two slippers point at it. Sleeves you could lose a cat in. Rolled plans in a quiver on his back.
// He has sold his wards to the Chain Duke, so he wears the Duke's ochre sash and the Duke's chain with a padlock on it.
// What he carries is a pair of compasses as tall as a door, brass and black wood, with an armillary for a head: shut, a staff.
// At half his life the porcelain cracks. Hood, chain and padlock go, and under them is a bald old man who has drawn on his own head the
// construction of a third eye, and then opened it.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs), two bodies on the one skeleton: p.two 0 masked, 1 not.
//
// Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. A part's own space is [f, u, r].
import { C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
import { bonehand, crescent } from './_warden.mjs';

export const W = 900, H = 600, OX = 430, OY = 540;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot } = Math;
const FD = PAL.FOES_DEAD_RAW, FG = PAL.FOES_GARRISON_RAW, PH = PAL.PHOBOS, B2 = PAL.PHOBOS_B2;
export const ROBE = PH.violet, PLUM = FG.witch, BRASS = FG.brass, OCHRE = PH.ochre, PALE = B2.pale, PORC = FD.porcelain, EBONY = PAL.ARMS.ebony, STEEL = [...FG.steel], IRON = [...PAL.ENV.iron, PAL.HERO.steel[3]], PARCH = FD.parch, HIDE = PH.leather, FIRE = { c: B2.cold, r: [B2.cold[0], PH.rune[0], PH.violet[2], ...PH.rune.slice(1)] };
const CV = [0.13, 0.28, 0.46, 0.66, 0.87], CP = [0.12, 0.27, 0.45, 0.66, 0.87], CK = [0.12, 0.28, 0.46, 0.66, 0.85, 0.96], CO = [0.12, 0.28, 0.47, 0.68, 0.88], CF = [0.12, 0.26, 0.44, 0.64, 0.86], CM = [0.08, 0.2, 0.36, 0.56, 0.8], CE = [0.16, 0.38, 0.62, 0.84], CS = [0.1, 0.24, 0.42, 0.62, 0.8, 0.94], CI = [0.15, 0.36, 0.57, 0.76, 0.89, 0.975], CL = [0.1, 0.26, 0.46, 0.68, 0.88];

// ---------------------------------------------------------------- the pose
// hip [x, height]; hov: how far the hem hangs off the floor; yaw, lean, bend, twist; hy hd hr the head's turn, dip and roll
// the compasses: H the hinge [x, height, z]; sa: which way the head of them points (90 up); cs: that way swung to the eye; sr: turned
// round their own length; op: how far each leg stands off the middle (degrees); div 0: gone. A hand on them: gN, gF [t, s]: t px from the
// hinge toward the points (below 0: on the neck over the hinge), s: 0 the pair of them, 1 or -1 that leg; else free: hN, hF [x, height, z]
// eN, eF: where the elbows go; cN, cF: how far shut; pN, dN: a palm, a hand's own way; two; hood; chain; crack 0 to 1; look: the slit;
// brow: the third eye (0 shut, 1 open, 2 wide); jaw; ang: 1 angry, -1 in pain; gem: 0 out, 1, 2; pb: a plumb line in the near hand
// sag: what hangs, dragged back; sw: the bob's own swing; fan: the skirt thrown out; toe: how far the slippers point down; breath
export const BASE = { hip: [-4, 142], hov: 20, yaw: 32, lean: -2, bend: 3, twist: 2, hy: -4, hd: 6, hr: 0, H: [52, 186, -18], sa: 88, cs: 0, sr: 0, op: 1.4, div: 1, gN: null, gF: [34, 0], hN: [20, 166, 44], hF: null, eN: [-0.7, -0.8, 0.6], eF: [0, -0.9, -0.5], cN: 0.12, cF: 1, pN: [-0.2, 1, 0.2], pF: null, dN: [1, 0.12, 0.3], dF: null, two: 0, hood: 1, chain: 1, plans: 1, crack: 0, look: 1, brow: 1, jaw: 0, ang: 0.3, gem: 1, pb: 0, sag: 0, sw: 0, fan: 0, toe: 46, breath: 0, ph: 0, flat: 0 };
export const P = (o) => ({ ...BASE, ...o });
const UPA = 47, FOA = 48, HS = 1.12;
export const LEG = 172, NECK = 13, GLOBE = 17;

// how far his face is tipped down. The old man's is never let go so far that the eye on his brow comes round to where his own should be
const pit = (p) => { const t = p.lean + p.bend + p.hd; return p.two && t > 24 ? 24 + (t - 24) * min(1, p.flat * 2) : t; };
export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], p.zz || 0], p.yaw, p.lean * 0.6), ch = frameOf(pel.at(0, 10, 0), p.yaw + p.twist, p.lean + p.bend);
  const hf = frameOf(ch.at(3, 80, 0), p.yaw + p.twist + p.hy, pit(p), [0, 0, 0], p.hr), hd = { ...hf, at: (f, u, r = 0) => hf.at(f * HS, u * HS, r * HS), inv: (q) => V.mul(hf.inv(q), 1 / HS) };
  const a = p.sa * rad, s = p.cs * rad, u = [cos(a) * cos(s), -sin(a), cos(a) * sin(s)], hinge = [p.H[0], -p.H[1], p.H[2]];
  let n = V.add([0, 0, 1], u, -u[2]); if (V.len(n) < 0.1) n = [0, 1, 0]; n = V.unit(n); const m = V.unit(V.cross(u, n)), r = p.sr * rad, BN = V.add(V.mul(n, cos(r)), m, sin(r)), BE = V.unit(V.cross(u, BN));
  const legd = (k) => V.unit(V.add(V.mul(u, -cos(p.op * rad)), BE, k * sin(p.op * rad))), on = (g) => { const d = g[1] ? legd(g[1]) : V.mul(u, -1); return { at: V.add(hinge, d, g[0]), d }; };
  const b = p.breath * 0.6, sN = ch.at(0, 53 + b, 25), sF = ch.at(0, 53 + b, -25), arm = (top, w, e) => { const k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)), off: V.len(V.sub(k.end, w)) }; }, hw = (h) => [h[0], -h[1], h[2]];
  const oN = p.gN && p.div && on(p.gN), oF = p.gF && p.div && on(p.gF), aN = arm(sN, oN ? oN.at : hw(p.hN || BASE.hN), p.eN), aF = arm(sF, oF ? oF.at : hw(p.hF || [40, 146, -30]), p.eF);
  return { p, pel, ch, hd, arm, sN, sF, aN, aF, oN, oF, u, BN, BE, hinge, legd };
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
export const plain = (R, cuts, dv = 0, sp = 0) => (q, n, v) => ({ R, v: v + dv + (sp ? glint(n, 22) * sp : 0), cuts });
export const brass = (dv = 0) => (q, n, v) => ({ R: BRASS, v: v * 0.86 + dv + glint(n, 14) * 0.34, cuts: CK });
const silk = (R, cuts, dv = 0, sd = 1, worn = 0.12) => (q, n, v) => { const g = noise(q[0] * 0.06 + q[2] * 0.05, q[1] * 0.04, sd); return { R, v: v * 1.02 + dv + (g - 0.5) * worn, cuts }; };
const lit = (k, i) => () => ({ R: FIRE[k], v: 0, i, fix: 1 });
const hang = (A, B, n, r0, r1, k = 5) => Array.from({ length: n }, (_, i) => { const c = cone(A(i), B(i), typeof r0 === 'function' ? r0(i) : r0, typeof r1 === 'function' ? r1(i) : r1, k); c.i = i; return c; });
const nearest = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; };
const along = (c, q) => V.dot(V.sub(q, c.a), c.d) / c.l2;
export const ringOf = (o, A, B, r, w, n = 18, r2 = r) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r2 * sin(g)); return cone(q(a), q(b), w, w, 0); });

// ---------------------------------------------------------------- the robe
function robe(S, add) {
  const { ch, pel, p } = S, b = p.breath * 0.7, w = silk(ROBE, CV, 0, 4), c = (f, u, r = 0) => ch.at(f, u, r);
  // a narrow chest, a waist. The orphrey down the front of him: brass, a hand wide, the Rise's letters cut in it. The Duke's sash over it
  const glyph = (s) => { const k = ((s % 13) + 13) % 13; return k > 3 && k < 9; };
  add('body', [ell(c(-3, 40), [15 + b, 24, 23 + b], ch, 0), cone(c(-1, 26), pel.at(0, 2), 15, 14, 8), ell(c(3, 44), [13 + b, 17, 18], ch, 6)], (q, n, v) => {
    const [f, u, r] = ch.inv(q), d = (u - 30) * 0.68 + r * 0.73, x = r; if (abs(d) < 6.4) return { R: OCHRE, v: v * 0.98 + 0.1 + 0.05 * sin(d * 1.6 + u * 0.1), cuts: CO, d: abs(d) > 5.3 ? -2 : abs(d - 1.4) < 0.7 ? -1 : 0 };
    if (f > 2 && abs(x) < 4.6) return abs(x) > 3.4 ? { ...brass(0.02)(q, n, v), d: -2 } : abs(x) < 1.2 && glyph(u) ? { ...brass(0)(q, n, v), i: 1 } : brass(0.06)(q, n, v); return w(q, n, v); });
  // the skirt: from the waist to a hem that does not touch the ground; deep pleats; kneeling, it goes out over the floor instead
  const N = 21, ang = (i) => (i / N) * 2 * PI, L0 = 124, y1 = -max(1, p.hov), F = [cos(p.yaw * rad), 0, sin(p.yaw * rad)], R = [-F[2], 0, F[0]], O = pel.at(0, 4), len = max(12, y1 - O[1]), short = max(0, L0 - len), dx = -p.sag;
  const top = (i) => { const a = ang(i); return pel.at(cos(a) * 9, 9, sin(a) * 10.4); }, odd = (i) => (i % 2 ? 1 : 0);
  const hem = (i) => { const a = ang(i), f = cos(a), r = sin(a), out = 1 + p.fan * 0.5 - odd(i) * 0.2, back = clamp(0.5 - f * 0.5), h = hash(i, 3); return [O[0] + F[0] * f * (25 + short * 0.42) * out + R[0] * r * (30 + short * 0.44) * out + dx * (0.6 + back * 0.6) - back * 5 * F[0], y1 - (short > 4 ? 0 : 1.5 * sin(a * 3 + p.ph) + h * 2) - 7 + min(6, short * 0.1) - p.fan * 7 * (0.5 + 0.5 * h), O[2] + F[2] * f * (25 + short * 0.42) * out + R[2] * r * (30 + short * 0.44) * out]; };
  const T = hang(top, hem, N, 5.4, 7.6, 5), rd = silk(ROBE, CV, 0, 5, 0.1), dk = silk(PLUM, CP, -0.06, 5, 0.1), ctr = (q) => V.mix(O, [O[0] + dx * 0.8, y1, O[2]], clamp((q[1] - O[1]) / len));
  add('skirt', T, (q, n, v) => { const c0 = nearest(T, q), e = y1 - q[1] - (short > 4 ? 0 : 1.5 * sin(ang(c0.i) * 3 + p.ph)), z = V.sub(q, ctr(q)), rr = V.dot(z, R), ff = V.dot(z, F); if (V.dot(n, z) < -2) return { ...dk(q, n, v * 0.5), d: -1 }; const t = clamp((q[1] - O[1]) / len);
    if (short < 40) { if (e < 3) return brass(0.02)(q, n, v); if (e < 4.4) return { ...rd(q, n, v), d: -2 }; if (e > 12.4 && e < 14) return { ...brass(-0.06)(q, n, v), d: -1 }; }
    if (ff > 0 && abs(rr) < 4.8 + t * 1.4) return abs(rr) > 3.5 + t * 1.4 ? { ...brass(0)(q, n, v), d: -2 } : abs(rr) < 1.3 && glyph(q[1]) ? { ...brass(0)(q, n, v), i: 1 } : brass(0.05)(q, n, v);
    { const g = Math.atan2(rr, ff) - 1.02, x = g * lerp(14, 31, t), y = q[1] - lerp(O[1], y1, 0.66), m = hypot(x, y), ln = (a) => abs(x * sin(a) - y * cos(a)) < 0.55; if (short < 60 && (abs(m - 17) < 0.7 || abs(m - 10) < 0.6 || (m < 17 && m > 3 && (ln(0.52) || ln(-0.52) || ln(PI / 2))) || m < 1.6)) return { R: BRASS, v, i: clamp(2 + Math.floor(v * 3.2), 2, 4), fix: 1 }; } return rd(q, n, v - odd(c0.i) * 0.09); }, { selfSeam: 3, keep: (x, y, z) => y < y1 + (short > 4 ? 0.5 : 1.6 * sin(Math.atan2(z - O[2], x - O[0]) * 3 + p.ph)) });
  // his slippers, pointing at the floor he does not use
  if (p.hov > 7) for (const s of [1, -1]) { const o = V.add([O[0] + dx * 0.95, y1 - 4, O[2]], R, s * 8), fr = frameOf(V.add(o, F, s > 0 ? 3 : -4), p.yaw, p.toe); add('slipper' + s, [ell(fr.at(0, 0), [10, 5, 4.8], fr, 0), cone(fr.at(4, -1), fr.at(17, 1), 4, 1, 3)], (q, n, v) => ({ R: PLUM, v: v + 0.06 - (s < 0 ? 0.12 : 0), cuts: CP }), { eps: 0.5 }); }
  sash(S, add); if (p.plans) quiver(S, add);
}
// the end of the Duke's sash: a knot on his near hip, two tails with a brass fringe
function sash(S, add) {
  const { pel, p } = S, rd = silk(OCHRE, CO, 0.04, 8, 0.16), k = pel.at(8, 9, 13.6); add('knot', [ell(k, [5, 4.8, 4.2], pel, 0), ell(V.add(k, [0, -2.2, 0]), [3, 6, 3.4], pel, 3)], (q, n, v) => rd(q, n, v + 0.1), { eps: 0.5 });
  const T = [], tip = []; [[0, 40, 3.6], [1, 54, 4]].forEach(([j, L, w]) => { let was = [1, 0, 0], a = V.add(k, [j ? -3 : 3, 2, 3]); const n = 6; for (let i = 0; i < n; i++) { const g = (i + 1) / n, sg = clamp(-p.sag * 0.024, -1.1, 1.1) * g, fl = clamp((-a[1] - 6) / 14), d = V.unit([sg + (j ? -0.1 : 0.12) + 0.1 * sin(i * 1.7 + j * 2 + p.ph) + (1 - fl) * 0.9, fl, 0.36]), e = V.add(a, d, L / n), x = V.unit([d[1], -d[0], 0]), y = (g) => (0.5 + 0.6 * g) * w; const tw = 0.9 * sin(i * 0.9 + j * 2.2), xa = V.unit(V.add(x, [0, 0, 1], tw)); for (let m = -2; m <= 2; m++) { const c = cone(V.add(a, was, m * 0.66 * y(i / n)), V.add(e, xa, m * 0.66 * y(g)), 1.25, 1.35, 1); c.i = j * 5 + m + 2; T.push(c); } was = xa; a = e; } for (let i = 0; i < 5; i++) tip.push(cone(V.add(a, [(i - 2) * 1.8, 0, 0]), V.add(a, [(i - 2) * 2 - p.sag * 0.06, min(6, max(1, -a[1] - 1)), 0]), 1.1, 0.8, 0)); });
  add('tails', T, (q, n, v) => rd(q, n, v + [-0.16, 0.08, 0.02, -0.2, 0.06][nearest(T, q).i % 5]), { selfSeam: 1.2 }); add('fringe', tip, brass(-0.04), { eps: 0.3, selfSeam: 0.8 });
}
// the plans: five of them, rolled, in a leather quiver behind his far shoulder
function quiver(S, add) {
  const { ch } = S, o = ch.at(-19, 32, 2), d = V.unit(V.add(V.add(V.mul(ch.U, 1), ch.F, -0.42), ch.N, 0.1)), at = (t, x = 0, y = 0) => V.add(V.add(V.add(o, d, t), ch.F, x), ch.N, y);
  add('quiver', [cone(at(-14), at(38), 8.4, 10.4, 0)], (q, n, v) => { const t = V.dot(V.sub(q, o), d); return { R: HIDE, v: v + 0.04, cuts: CL, d: t > 34 || abs(t - 6) < 1.6 ? 1 : abs(t - 32.6) < 0.9 || abs(t - 3.6) < 0.8 ? -1 : 0 }; }, { keep: (x, y, z) => V.dot(V.sub([x, y, z], o), d) < 38 });
  [[-6, 4, 58, 3.6], [3, 5, 50, 4], [0, -4, 68, 4.2], [-7, -3, 47, 3.4], [6, -3, 76, 3]].forEach(([x, y, L, r], i) => { const a = at(26, x * 0.8, y), e = at(L, x * 1.5, y), D = V.unit(V.sub(e, a)); add('plan' + i, [cone(a, e, r, r, 0)], (q, n, v) => { const s = V.sub(q, e), t = V.dot(s, D), m = hypot(...V.sub(s, V.mul(D, t))); return t > -0.8 ? { R: PARCH, v, i: m < 1.1 ? 0 : m < r * 0.6 ? 3 : m < r * 0.8 ? 1 : 4 } : { R: PARCH, v: v * 0.86 + 0.06 - i * 0.02, cuts: CF, d: abs(t + 8) < 1.1 ? -2 : 0 }; }, { eps: 0.5, keep: (X, Y, Z) => V.dot(V.sub([X, Y, Z], e), D) < 0 }); });
}

// ---------------------------------------------------------------- the mantle, short and in points, over both shoulders as one cloth; the collar like a fan; the Duke's chain
function mantle(S, add) {
  const { ch, p, aN, aF } = S, m = 19, dn = (a) => { const d = V.unit(V.sub(a.el, a.top)); return V.unit([d[0] * (d[1] < 0 ? 0.5 : 1), max(d[1], 0.5), d[2]]); }, eN = dn(aN), eF = dn(aF), A0 = 50, ang = (i) => (A0 + ((360 - 2 * A0) * i) / (m - 1)) * rad, L = 27;
  const T = hang((i) => { const a = ang(i); return ch.at(cos(a) * 9 - 2, 62, sin(a) * 10); }, (i) => { const a = ang(i), f = cos(a), r = sin(a), side = clamp((abs(r) - 0.35) / 0.5), d = r > 0 ? eN : eF, out = V.unit(V.add(V.mul(ch.F, f * 0.8), ch.N, r)), base = ch.at(f * 12.6 - 3, 55, r * 17), fall = V.unit(V.add(V.add([0, 1, 0], out, 0.4 + p.fan * 0.3), [-p.sag * 0.02, 0, 0])), way = V.unit(V.add(V.mul(fall, 1 - side * 0.85), V.add(d, out, 0.36), side * 0.85)); return V.add(base, way, L); }, m, 5.8, 6.8, 6);
  const w = silk(PLUM, CP, 0.04, 11, 0.1), br = brass(0), cut = (i) => (i % 2 ? 0.8 : 1.08);
  const Y = [aN, aF].map((a, i) => { const sg = i ? -1 : 1, d0 = V.unit(V.sub(a.el, a.top)), hi = clamp(0.3 - d0[1] * 1.6), d1 = V.unit(V.mix(d0, V.unit([d0[0] * 0.3, 1, ch.N[2] * sg * 0.5]), hi)), o = V.add(a.top, d1, 0), U = V.unit(V.sub(ch.at(0, 64), a.top)), B = V.unit(V.cross(d1, U)), A2 = V.unit(V.cross(B, d1)), R = i ? 9.4 : 10, k = 9, o1 = V.add(V.add(o, d1, 1.5), ch.N, -sg * 1.5), G = [cone(ch.at(3, 52, sg * 12), o1, 4.6, R * 0.86, k), cone(ch.at(-1, 71, sg * 6.4), o1, 5, R * 0.9, k), cone(ch.at(-9, 40, sg * 16), o1, 7, R * 0.9, k), cone(o1, V.add(o, d1, 12), R * 0.94, R * 1.16, k)]; return { G, loc: (q) => { const e = V.sub(q, o), g = Math.atan2(V.dot(e, B), V.dot(e, A2)), pt = abs(((g / 0.62 + 40) % 1) - 0.5) * 2; return [V.dot(e, d1), g, 8 + 8 * pt - 5 * hi]; }, dv: i ? -0.08 : 0 }; });
  const yo = (q) => { const c = nearest(T, q), dT = dist(c, ...q); for (const y of Y) if (Math.min(...y.G.map((l) => dist(l, ...q))) < dT - 0.4) return y; return null; };
  add('mantle', [...T, ...Y.flatMap((y) => y.G)], (q, n, v) => { const y = yo(q); if (y) { const [t, g, h] = y.loc(q); return t > h - 2.6 ? br(q, n, v) : t > h - 3.9 ? { ...w(q, n, v), d: -2 } : { ...w(q, n, v * 0.74 + 0.1 + y.dv + 0.11 * sin(g * 5 + 0.6) * clamp((t + 8) / 10)), d: t > 0 && sin(g * 5 + 0.6) < -0.93 ? -1 : 0 }; } const c = nearest(T, q), t = along(c, q) * L, e = cut(c.i) * L; return t > e - 2.8 ? br(q, n, v) : t > e - 4.1 ? { ...w(q, n, v), d: -2 } : w(q, n, v); }, { selfSeam: 4, keep: (x, y, z) => { const q = [x, y, z], k = yo(q); if (k) { const [t, , h] = k.loc(q); return t < h; } const c = nearest(T, q); return along(c, q) < cut(c.i); } });
  if (p.hood) { if (p.chain) chain(S, add); return; }
  // the collar, once the hood is off it: a fan of stiff cloth from one side of his neck round to the other, brass along its edge
  const CO1 = [], n1 = 23, sh = (g) => 0.5 - 0.5 * cos(((g - 62) / 236) * 2 * PI); for (let i = 0; i < n1; i++) { const g = 62 + (236 * i) / (n1 - 1), a = g * rad, s = sh(g), fl = p.flat, c = cone(ch.at(cos(a) * 9.6 - 3 - 4 * fl, 58 - 2 * fl, sin(a) * 11.4), ch.at(cos(a) * (13 + 17 * s - 14 * s * fl) - 5, 70 + 32 * s - fl * (14 + 30 * s), sin(a) * (15 + 15 * s - 10 * s * fl)), 2.6, 2.1, 2.4); c.i = i; CO1.push(c); }
  add('collar', CO1, (q, n, v) => { const c = nearest(CO1, q), t = along(c, q), [f, , r] = ch.inv(q), inn = V.dot(n, ch.F) * (f + 3) + V.dot(n, ch.N) * r < 0; return t > 0.94 ? brass(0.04)(q, n, v) : inn ? { ...silk(PLUM, CP, -0.04, 3)(q, n, v), d: c.i % 3 === 1 ? -1 : 0 } : { ...silk(ROBE, CV, 0, 3)(q, n, v), d: c.i % 3 === 1 ? -1 : 0 }; }, { eps: 0.6 });
  if (p.chain) chain(S, add);
}
function chain(S, add) {
  const { ch } = S, n = 15, A = [], pt = (k) => { const g = (k / n) * 2 - 1, a = g * 1.7; return ch.at(17.6 - 13 * abs(g) ** 1.6, 38 + 24 * abs(g) ** 1.5, 17.6 * sin(a * 0.86) * (1 + 0.1 * abs(g))); };
  for (let k = 0; k < n; k++) { const a = pt(k), b = pt(k + 1), d = V.unit(V.sub(b, a)), o = V.mix(a, b), z = V.unit(V.sub(o, ch.at(0, V.dot(V.sub(o, ch.o), ch.U), 0))), s = V.unit(V.cross(d, z)); if (k % 2) A.push(ell(o, [3.6, 1.7, 1.4], { F: d, U: z, N: s }, 0)); else A.push(...ringOf(V.add(o, z, 0.6), d, s, 3.3, 1.15, 8, 2.4)); }
  add('chain', A, (q, n2, v) => ({ R: IRON, v: v * 0.86 + glint(n2, 16) * 0.3 + 0.1, cuts: CI }), { eps: 0.35, selfSeam: 1 });
  const o = ch.at(20.4, 29, 0); add('shackle', ringOf(ch.at(20, 35.6, 0), ch.N, ch.U, 3.8, 1.4, 10, 4.4), plain(IRON, CI, 0.12, 0.3), { eps: 0.4 }); add('lock', [box(o, [2.8, 6.2, 6.4], ch, 1.4, 0)], (q, n2, v) => { const [f, u, r] = ch.inv(q); return f > 20.4 && ((hypot(u - 30, r) < 1.5) || (abs(r) < 0.8 && u < 30 && u > 26.4)) ? { R: IRON, v: 0, i: 0, fix: 1 } : { ...brass(0.06)(q, n2, v), d: abs(u - 29) > 5 || abs(r) > 5.2 ? -1 : 0 }; }, { eps: 0.5 });
}

// ---------------------------------------------------------------- the arms: a sleeve to the elbow and a bell of cloth hung from the forearm, that slides down it when it is raised
function arms(S, a, far, add, c, N, dirH, on) {
  const p = S.p, nm = far ? 'F' : 'N', dv = far ? -0.12 : 0, k = far ? 0.95 : 1, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, bs = V.unit(V.sub(d1, d2)), w = silk(ROBE, CV, dv, far ? 5 : 6, 0.1), dk = silk(PLUM, CP, dv - 0.12, 6, 0.1), up = clamp((-d2[1] - 0.1) / 0.75), dn = clamp((d2[1] - 0.35) / 0.4), end = lerp(0.8, 0.34, up) - 0.16 * dn * (on ? 1 : 0), skin = (q, n, v) => ({ R: PALE, v: v * 0.96 + dv * 0.8 + 0.02, cuts: CF });
  add('fore' + nm, [cone(a.el, a.wr, 5.6 * k, 3.7 * k, 0)], skin);
  add('sleeve' + nm, [ell(a.top, [10.6 * k, 10.6 * k, 10.6 * k], S.ch, 0), cone(V.add(a.top, d1, 3), a.el, 10 * k, 9 * k, 4), cone(a.el, V.add(a.el, d2, FOA * end * 0.7), 9 * k, 9.6 * k, 4)], (q, n, v) => { const e = V.sub(q, a.el), t = V.dot(e, d2), s = V.dot(e, bs), z = t - s * 0.9; return { ...w(q, n, v + ([-7, 4].some((j) => z > j + 1 && z < j + 4 && s < 4) ? 0.08 : 0)), d: [-7, 4].some((j) => abs(z - j - s * 0.12) < 1.1 && s < 5) && abs(t) < 26 ? -1 : 0 }; });
  // the bell: sheets off the underside of the forearm, longest at the wrist; its mouth shows the lining
  const fall = V.unit([-p.sag * 0.026 - 0.05, 1, 0.12]), sx = V.unit(V.cross(d2, abs(d2[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), fy = V.unit(V.add(fall, d2, -V.dot(fall, d2))), sl = V.dot(fall, d2) / max(0.3, V.dot(fall, fy)), x0 = -0.1 * FOA, x1 = end * FOA, room = max(6, -max(a.el[1], a.wr[1]) - 4), Lat = (x) => min(room, lerp(10, 40 - 16 * up - 22 * dn, clamp((x - x0) / (x1 - x0)) ** 1.3)) * k, B = [];
  const loc = (q) => { const e = V.sub(q, a.el), y = V.dot(e, fy), x = V.dot(e, d2) - y * sl; return [x, y, V.dot(e, sx)]; }, steep = V.dot(fall, fy);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const x = lerp(x0, x1, i / 8), o = V.add(V.add(a.el, d2, x), sx, s * 5 * k), l = Lat(x) + 3, e = V.add(V.add(o, fall, l), sx, s * (2 + 0.3 * i + (i % 2) * 1.6)); B.push(cone(o, e, 5 * k, 3.6 * k, 6)); }
  add('bell' + nm, B, (q, m, v) => { const [x, y, z] = loc(q), e = Lat(x) * steep - y, f = sin((x - x0) * 0.42 + 0.6); if (V.dot(m, d2) > 0.5 && x > x1 - 4) return { ...dk(q, m, v * 0.7), d: abs(z) < 2 ? -1 : 0 }; if (e < 2.4) return brass(dv)(q, m, v); if (e < 3.8) return { ...w(q, m, v), d: -2 }; if (e > 7.4 && e < 8.8) return { ...brass(dv - 0.04)(q, m, v), d: -1 }; return w(q, m, v + 0.09 * f * clamp(y / 10)); }, { selfSeam: 5, keep: (X, Y, Z) => { const [x, y] = loc([X, Y, Z]); return y < Lat(x) * steep; } });
  const D = dirH || V.unit(V.add(d2, N, 0.16)), Nn = V.unit(V.add(N, D, -V.dot(N, D))); add('hand' + nm, bonehand(V.add(a.wr, D, on ? 0 : c > 0.8 ? -6 : -3), D, Nn, c, (on ? 1.4 : 1.5) * k, 1.42), skin, { eps: 0.4, selfSeam: 0.9, ao: 0.7 });
  if (!far && p.pb) { const g = p.sw * rad, o = V.add(a.wr, D, 10), d = [sin(g), cos(g), 0], e = V.add(o, d, 38); add('plumbline', [cone(o, e, 0.8, 0.8, 0)], () => ({ R: PARCH, v: 0, i: 4, fix: 1 }), { eps: 0.3, noShadow: true }); add('bob', [ell(e, [2, 2, 2], S.ch, 0), cone(V.add(e, d, 3), V.add(e, d, 9), 4.4, 3.8, 0), cone(V.add(e, d, 9), V.add(e, d, 17), 3.8, 0.5, 0)], brass(0.08), { eps: 0.4 }); }
}

// ---------------------------------------------------------------- the head
function head(S, add, mk) {
  const h = S.hd, p = S.p, a = (f, u, r = 0) => h.at(f, u, r), E = (c, r, k = 0, fr = h) => ell(c, r.map((q) => q * HS), fr, k * HS), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS);
  add('neck', [cone(S.ch.at(0, 54), a(-3, -6), 8, 7, 0)], plain(p.two ? PALE : PLUM, CF, -0.16));
  if (p.hood) {
    // the hood: deep, its peak fallen back; and in the mouth of it the porcelain
    const sh = S.ch, dr = []; for (let i = 0; i < 13; i++) { const g = (34 + (292 * i) / 12) * rad; dr.push(cone(a(cos(g) * 11 - 4, -5, sin(g) * 12.6), sh.at(cos(g) * 17 - 3, 56, sin(g) * 18.6), 5 * HS, 5.4, 5)); }
    const w = silk(ROBE, CV, 0.05, 13, 0.1); add('hood', [E(a(-3, 3), [17.6, 19, 17]), K(a(-8, 14), a(-23, 21.6), 9, 3.2, 9), K(a(-23, 21.6), a(-30, 15), 3.2, 1.2, 3), ...dr], (q, n, v) => { const [f, u, r] = h.inv(q), z = f * 0.7 + u; return { ...w(q, n, v), d: (abs(z + 4 - abs(r) * 0.3) < 0.9 && f < 2 && f > -16) || (abs(z - 12 + r * 0.2) < 0.8 && f < -6) ? -1 : 0 }; }, { holes: [E(a(15, -1), [13, 17, 13.4])], selfSeam: 4 });
    const RM = []; for (let i = 0; i < 20; i++) { const q = (g) => a(8 + 1.4 * sin(g), -1 + 15 * sin(g), 13 * cos(g)), g = (i / 20) * 2 * PI, g2 = ((i + 1) / 20) * 2 * PI; RM.push(K(q(g), q(g2), 1.7, 1.7, 0)); } add('hoodrim', RM, brass(0.04), { eps: 0.4 });
    add('dark', [E(a(1, -1), [6, 14, 12])], () => ({ R: PLUM, v: 0, i: 0, fix: 1 }), { noShadow: true }); mask(add, h, HS, p, mk);
  } else bare(S, add, mk);
  mk.crown = a(-2, p.hood ? 24 : 21); mk.face = a(13, -4); mk.neck = S.ch.at(0, 60); mk.head = a(0, 0);
}
// the porcelain: a calm face, one eye open on the light behind it, the other only drawn on; a small red mouth
export function mask(add, h, HS1, p, mk) {
  const a = (f, u, r = 0) => (HS1 ? h.at(f, u, r) : h.at(f, u, r)), k = HS1 || 1, E = (c, r, kk = 0) => ell(c, r.map((q) => q * k), h, kk * k), K = (x, y, ra, rb, kk = 0) => cone(x, y, ra * k, rb * k, kk * k), fire = FIRE[p.two ? 'r' : 'c'];
  add('mask', [E(a(6.6, 1), [6.8, 13.4, 10.2]), K(a(7, -4), a(9.4, -12), 7, 3.8, 4), K(a(12.6, 4.4), a(15.4, -2.4), 1.2, 1.9, 1.4)], (q, n, v) => {
    const [f, u, r] = h.inv(q); if (f > 4) {
      const e = (r - 4.9) / 3.5, l = (u - 1.8 - 0.16 * (r - 4.9)) / (2.7 * max(0.12, p.look)), m = e * e + l * l; if (m < 1) return { R: fire, v: 0, i: abs(r - 5.4) < 0.9 ? 1 : m < 0.5 ? 6 : 4, fix: 1 }; if (e * e + ((u - 1.8 - 0.16 * (r - 4.9)) / 4.2) ** 2 < 1.6 && m < 4.4) return { R: PLUM, v: 0, i: 1, fix: 1 };
      if (r < -1.4 && r > -8 && abs(u - 1.2 + 0.09 * (r + 4.6) ** 2) < 0.75) return { R: PLUM, v: 0, i: 1, fix: 1 };                              // the shut one, drawn
      if (!p.shard && abs(r) > 1.6 && abs(r) < 8.6 && abs(u - 8 + 0.07 * (abs(r) - 5) ** 2) < 0.6) return { R: PLUM, v: 0, i: 2, fix: 1 };                      // brows, drawn
      if (abs(r) < 2.6 - abs(u + 7.2) * 0.9 && abs(u + 7.2) < 1.7) return { R: PH.blood, v: 0, i: u > -7.2 ? 2 : 3, fix: 1 };
      if (p.crack) { const c = abs(r - 1.2 - 1.8 * sin(u * 0.7) - 0.24 * u) < 0.62 && u > 14 - 30 * p.crack, d = p.crack > 0.5 && !p.shard && abs(u - 3.4 - 0.5 * (r - 2) - 1.2 * sin(r * 1.3)) < 0.6 && r > 1.6; if (c || d) return { R: PLUM, v: 0, i: 0, fix: 1 }; }
    }
    return { R: PORC, v: v * 0.82 + 0.17, cuts: CM }; }, { eps: 0.6 });
  mk.eye = a(12, 1.8, 4.9);
}
// himself: bald as an egg and as pale, his cheeks fallen in, a nose like the gnomon of a dial; and on his brow, ruled and stepped off, the drawing of an eye, open
function bare(S, add, mk) {
  const h = S.hd, p = S.p, a = (f, u, r = 0) => h.at(f, u, r), E = (c, r, k = 0, fr = h) => ell(c, r.map((q) => q * HS), fr, k * HS), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS), br = p.ang, bx = 15.4, wide = p.brow, B = [9.4, bx, 2.2], fire = FIRE.r;
  const ink = (q) => { const [f, u, r] = h.inv(q); if (f < -9 || u < 7.6) return false; const x = r - B[2], y = u - bx, m = hypot(x * 1, y * 1.05); return abs(m - 7.6) < 0.6 || (abs(m - 12.4) < 0.55 && y > 1) || (m > 7 && m < 15 && y > 0 && abs(x + 0.4 * y) < 0.6); };
  const skin = (q, n, v) => { const [f, u, r] = h.inv(q); void f; if (ink(q)) return { R: PALE, v: 0, i: v > 0.5 ? 2 : 1, fix: 1 }; return { R: PALE, v: v * 0.98 + 0.05 - (u < -2 && abs(r) > 6 ? 0.08 : 0) - (f > 4 && hypot((abs(r) - 5.2) / 4.8, (u - 2.2) / 3.6) < 1 ? 0.3 : 0), cuts: CF }; };
  const eyes = [E(a(11.4, 2.6, 5.2), [4.2, 3, 3.6]), E(a(11.4, 2.6, -5), [4.2, 3, 3.6])], jf = frameOf(h.at(-1, -3), p.yaw + p.twist + p.hy, pit(p) + p.jaw, [0, 0, 0], p.hr), J = (f, u, r = 0) => jf.at((f + 1) * HS, (u + 3) * HS, r * HS);
  add('face', [E(a(-2.4, 7.4), [13.8, 14.4, 11.4]), E(a(4.4, 1), [8.4, 9.4, 9.4], 4), E(a(7, -1.6, 6.6), [3.6, 3, 2.8], 3), E(a(7, -1.6, -6.6), [3.6, 3, 2.8], 3), K(a(6.4, -3), a(8, -7), 6, 5, 3)], skin, { holes: [...eyes, E(a(8.4, -5.4, 9), [4.6, 4, 2.6]), E(a(8.4, -5.4, -9), [4.6, 4, 2.6])] });
  for (const s of [1, -1]) add('brow' + s, [K(a(12, 5.8 + br * -1.4, s * 1.8), a(8.6, 5.6 + br * 1.6, s * 9), 2.4, 1.8)], (q, n, v) => skin(q, n, v - 0.12), { eps: 0.5 });
  add('nose', [K(a(11.6, 5), a(17, -1.8, 0.4), 1.6, 2.1, 0), E(a(15.6, -2.6, 0.4), [3, 1.8, 2.6], 2)], (q, n, v) => skin(q, n, v + 0.05), { eps: 0.4 });
  add('sock', [E(a(6.6, 2.6), [4, 3.4, 8.2])], () => ({ R: PLUM, v: 0, i: 0, fix: 1 }), { noShadow: true });
  for (const r of [5.2, -4.8]) add('eye' + r, [E(a(10, 2.4, r), [1.7, 1.3, 1.9])], (q) => { const [, u, z] = h.inv(q); return { R: PORC, v: 0, i: hypot(u - 2.2, z - r - 0.4) < 0.9 ? 0 : 4, fix: 1 }; }, { noShadow: true, eps: 0.3 });
  // the third: a lozenge laid over, the light standing in it
  if (wide > 0.05) { const eh = 3.1 * min(1.5, wide), er = 4.9; let f0 = 16; while (f0 > 4 && !S._sk(a(f0, B[1], B[2]))) f0 -= 0.4; add('third', [E(a(f0 - 1.6, B[1], B[2]), [2.8, eh + 0.9, er + 1.2])], (q) => { const [, u, z] = h.inv(q), m = abs(z - B[2]) / er + abs(u - B[1]) / eh; return { R: fire, v: 0, i: abs(z - B[2]) < 0.8 && m < 0.9 ? 1 : m < 0.5 ? 6 : m < 0.95 ? 5 : m < 1.25 ? 3 : 1, fix: 1 }; }, { noShadow: true, eps: 0.3 }); }
  mk.eye = a(12, B[1], B[2]);
  add('ear', [E(a(-3.4, 1.4, 11), [3, 5.4, 1.7]), E(a(-3.4, 1.4, -11), [3, 5.4, 1.7])], (q, n, v) => skin(q, n, v), { eps: 0.4 });
  add('maw', [E(a(7, -8), [6, 3 + p.jaw * 0.16, 5])], () => ({ R: PH.blood, v: 0, i: 0, fix: 1 }), { noShadow: true }); add('lip', [K(a(12, -6.6, -3.4), a(12, -6.6, 3.6), 1.2, 1.2, 0)], (q, n, v) => ({ R: PALE, v: v - 0.2, cuts: CF }), { eps: 0.3 });
  add('jaw', [E(J(3.6, -10), [8, 4, 7.4], 0, jf), K(J(6, -10.4), J(11.6, -13.8), 4.4, 2.8, 3), K(J(-3, -4, 8.8), J(3, -9.6, 6.4), 2.8, 3.2, 3), K(J(-3, -4, -8.8), J(3, -9.6, -6.4), 2.8, 3.2, 3)], skin);
}

// ---------------------------------------------------------------- the compasses
// H: the hinge; u: up to their head; E: across, in the plane they open in; N: out of it; legd(k): the way each leg goes
export function compasses(add, O, u, E, N, legd, op, gem, fire, mk, o = {}) {
  const fr = { F: E, U: u, N }, at = (t, s = 0, n = 0) => V.add(V.add(V.add(O, u, t), E, s), N, n);
  for (const s of [1, -1]) {
    const d = legd(s), x = V.unit(V.add(V.mul(E, s), d, -V.dot(V.mul(E, s), d))), q0 = V.add(O, N, s * 0.4), on = (t, k = 0, n = 0) => V.add(V.add(V.add(q0, d, t), x, k), N, n), f2 = { F: x, U: V.mul(d, -1), N }, T = (q) => V.dot(V.sub(q, q0), d);
    add('cwood' + s, [cone(on(2, 1.4), on(66, 1.4), 3.7, 3.4, 0)], (q, n, v) => { const t = T(q), g = noise(t * 0.06, (q[0] - q[2]) * 0.6, 3 + s); return { R: EBONY, v: v * 0.94 + 0.1 + (g > 0.7 ? 0.1 : 0) + glint(n, 12) * 0.2, cuts: CE }; }, { eps: 0.5 });
    add('cleg' + s, [cone(on(64, 1.4), on(118, 1.2), 3.3, 2.4, 0), ell(on(10, 1.4), [4.7, 2, 4.7], f2, 0), ell(on(63, 1.4), [4.7, 2.6, 4.7], f2, 0), ell(on(72, 1.4), [4.1, 1.4, 4.1], f2, 0), ell(on(116, 1.2), [3.6, 2.4, 3.6], f2, 0)], (q, n, v) => { const t = T(q); return { ...brass(0.02)(q, n, v), d: (t > 76 && t < 112 && abs(((t + 40) % 9) - 4.5) < 0.7) || abs(t - 60) < 0.8 || abs(t - 67) < 0.8 ? -2 : 0 }; }, { eps: 0.4 });
    add('cpoint' + s, [cone(on(116, 1), on(LEG, 0.2), 2.4, 0.5, 0)], (q, n, v) => ({ R: STEEL, v: v * 0.9 + 0.16 + glint(n, 10) * 0.3, cuts: CS }), { eps: 0.4 });
    if (mk) mk[s > 0 ? 'tipQ' : 'tipP'] = on(LEG);
  }
  // the wing: a quadrant of brass from the one leg through the other, with a screw to hold it
  if (op > 5) { const n = 12, A = [], r = 50, w = (g) => V.add(V.add(O, u, -r * cos(g)), E, r * sin(g)), g0 = -(op + 7) * rad, g1 = op * rad; for (let i = 0; i < n; i++) A.push(cone(w(lerp(g0, g1, i / n)), w(lerp(g0, g1, (i + 1) / n)), 1.9, 1.9, 0)); add('wing', A, brass(0.02), { eps: 0.4 }); add('screw', [cone(V.add(w(-op * rad), N, 3), V.add(w(-op * rad), N, 8), 2.4, 3, 0)], brass(0.1), { eps: 0.4 }); }
  add('hinge', [ell(O, [7, 7, 4.2], fr, 0), cone(at(4), at(NECK), 3, 2.6, 2), ell(at(NECK), [4.4, 1.8, 4.4], fr, 0)], (q, n, v) => { const e = V.sub(q, O), m = hypot(V.dot(e, u), V.dot(e, E)); return { ...brass(0.04)(q, n, v), d: m > 5 && m < 6.2 ? -2 : m < 1.8 ? -2 : 0 }; }, { eps: 0.4 });
  // the armillary: a meridian in the plane of the legs, an equator, a slant ring; the light in the middle; a spike
  const c = at(NECK + GLOBE); add('globe', [...ringOf(c, u, E, GLOBE - 1.4, 1.7, 20), ...ringOf(c, E, N, GLOBE - 2.8, 1.4, 18), ...ringOf(c, u, V.unit(V.add(N, E, 0.5)), GLOBE - 3, 1.2, 18), cone(at(NECK + GLOBE * 2 - 2), at(NECK + GLOBE * 2 + 11), 2.4, 0.5, 0)], brass(0.06), { eps: 0.35, selfSeam: 1.4 });
  const R = gem ? (gem > 1 ? 7.4 : 5.6) : 4.4; add('gem', [ell(c, [R, R * 1.25, R], fr, 0)], (q) => { if (!gem) return { R: EBONY, v: 0, i: 3, fix: 1 }; const e = V.sub(q, c), m = hypot(V.dot(e, u) * 0.8, e[0] * abs(u[1]) + e[1] * abs(u[0])); return { R: fire, v: 0, i: m < R * 0.34 ? 6 : m < R * 0.66 ? 5 : 4, fix: 1 }; }, { noShadow: true, eps: 0.4 });
  if (mk) { mk.gem = c; mk.hinge = O; mk.top = at(NECK + GLOBE * 2 + 10); }
  void o;
}

// ---------------------------------------------------------------- all of him
export const STEP = stepUp([ROBE, PLUM, OCHRE, PALE, PORC, EBONY, IRON, HIDE, PARCH, BRASS]);
export function build(p) {
  const S = solve(p), mk = {}, G = [], add = (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x }), fire = FIRE[p.two ? 'r' : 'c'];
  { const h = S.hd, q = [ell(h.at(-2.4, 7.4), [13.8 * HS, 14.4 * HS, 11.4 * HS], h, 0)]; S._sk = (x) => dist(q[0], ...x) < 0.4; }
  robe(S, add);
  const axis = (g) => g.d, hold = (a, g, far) => { const u = axis(g), x = V.cross(u, a.d), n0 = V.unit(V.len(x) < 0.2 ? [0, 0, 1] : x); let n = V.unit(V.cross(u, n0)); if (V.dot(n, a.d) < 0) n = V.mul(n, -1); let D = n; if (abs(u[2]) < 0.6) { const q = V.unit([-u[1], u[0], 0]); D = V.unit(V.add(V.mul(q, V.dot(q, a.d) < 0 ? -1 : 1), n, 0.35)); } const m = V.unit(V.cross(u, D)); return { D, N: (m[2] > 0) === far ? m : V.mul(m, -1) }; };
  const hF = S.oF ? hold(S.aF, S.oF, true) : null, hN = S.oN ? hold(S.aN, S.oN, false) : null, free = (d) => V.unit([d[0], -d[1], d[2]]);
  // (the wrist stands back of the wood, so that the wood is in the fist)
  for (const [h, a, t, e] of [[hN, 'aN', 'sN', p.eN], [hF, 'aF', 'sF', p.eF]]) if (h) { const o = S[a === 'aN' ? 'oN' : 'oF'].at; S[a] = S.arm(S[t], V.add(V.add(o, h.D, -12.5), h.N, -4.5), e); }
  arms(S, S.aF, true, add, p.cF, hF ? hF.N : p.pF ? free(p.pF) : V.unit([0.1, 0.3, 1]), hF ? hF.D : p.dF && free(p.dF), !!hF); mantle(S, add); arms(S, S.aN, false, add, p.cN, hN ? hN.N : p.pN ? free(p.pN) : V.unit([0.1, 0.3, -1]), hN ? hN.D : p.dN && free(p.dN), !!hN);
  head(S, add, mk); if (p.div) compasses(add, S.hinge, S.u, S.BE, S.BN, S.legd, p.op, p.gem, fire, mk);
  mk.hip = S.pel.at(0, 0); mk.chest = S.ch.at(4, 40); mk.handN = S.aN.wr; mk.handF = S.aF.wr; mk.lock = S.ch.at(22, 30); mk.hem = [p.hip[0] - p.sag * 0.8, -p.hov, 0];
  return { S, G, mk };
}
function crumbs(L, k = 60) { const { w, d } = L, seen = new Uint8Array(d.length), st = []; for (let i = 0; i < d.length; i++) { if (!d[i] || seen[i]) continue; const c = [i]; seen[i] = 1; st.push(i); while (st.length) { const j = st.pop(), x = j % w; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const q = j + dy * w + dx; if (q < 0 || q >= d.length || x + dx < 0 || x + dx >= w || seen[q] || !d[q]) continue; seen[q] = 1; c.push(q); st.push(q); } } if (c.length < k) for (const j of c) d[j] = 0; } }
const num = (c) => (typeof c === 'number' ? c : C(c)); export const KEEP = new Set([...FIRE.c.slice(2), ...FIRE.r.slice(2)].map(num));
export function paint(p) {
  const { G, mk } = build(p), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); clipBelow(L, OY + 1); F.finish(); settle(L, KEEP); crumbs(L);
  // (the upper of the two comes down on the lower: one crescent over it, closing on the points)
  if (p.smear === 'snip') { const S = solve(p), a0 = Math.atan2(-S.u[1], -S.u[0]); crescent(L, [0.62, 0.42, 0.2, 0.02].map((g) => [S.hinge[0] - 36 * g + cos(a0 - g) * (LEG + 1), -(S.hinge[1] + sin(a0 - g) * (LEG + 1))]), [STEEL[6], FIRE[p.two ? 'r' : 'c'][5], FIRE[p.two ? 'r' : 'c'][4]], 19, 0.05, OX, OY); } else if (p.smear) crescent(L, p.smear, [STEEL[6], BRASS[5], BRASS[4]], p.smw ?? 13, p.tail ?? 0.25, OX, OY);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [Math.round(q[0]), Math.round(q[1])]; return { layers: { body: L }, at };
}
