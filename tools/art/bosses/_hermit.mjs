// The Slough Hermit, made again: the figure (tools/art/bosses/wharf.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHAT IT IS: a hermit crab. It was as small as any other when it crept into the mud under the wharf, and every time it outgrew a
// house it found a bigger one. The house it wears now is the after end of a sunk river barge: grey strakes, copper green with two
// hundred years of tide, her rudder still hung, her cuddy still dry, and somebody's lamp still burning at her stern. The crab
// itself is the colour of a brick kiln, with black ends to its claws and one claw as big as a man's bed. At half its life the
// barge breaks off it, and it does what any hermit crab does: it runs, soft and bare, for the next house (the old tide bell).
//
// HOW IT IS MADE: solid masses (_solid.mjs). p.house: 1 the barge, 2 the bell, 0 none.
//
// Space: x right, y down, z toward the eye, the floor on y = 0, facing +x. A part's own space is [f, u, r].
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
import { lantern } from './_warden.mjs';

export const W = 900, H = 460, OX = 430, OY = 420;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, atan2, sqrt } = Math, mod = (a, b) => ((a % b) + b) % b;
const FE = PAL.FOES_ELEMENTS_RAW, PH = PAL.PHOBOS, PB = PAL.PHOBOS_B2, E = PAL.ENV;
export const CRAB = FE.crab, PALE = FE.barn, TIP = [PH.black[0], PH.black[1], PH.black[2], PH.black[3], PH.black[4], PH.black[5]], HULL = PB.grave, BLUE = PH.drowned, VERD = [PB.hedge[1], E.verdigris[0], E.verdigris[1], E.verdigris[2], PAL.HERO.verdigris[1], PAL.HERO.verdigris[2]], IRON = E.iron, KELP = FE.kelp, ROPE = PH.rope, EYE = PB.cold, FIRE = E.flame, DARK = PH.black, SOFT = PB.pale, BZ = [E.bronze[0], E.bronze[1], E.bronze[2], E.bronze[3], E.bronze[4], E.bronze[5], E.bronze[6]], TAR = PH.char;
export const CC = [0.11, 0.27, 0.47, 0.68, 0.88], CP = [0.14, 0.34, 0.56, 0.78], CT = [0.2, 0.44, 0.66, 0.84, 0.95], CH = [0.1, 0.24, 0.4, 0.57, 0.75, 0.92], CV = [0.12, 0.28, 0.46, 0.66, 0.88], CI = [0.16, 0.36, 0.58, 0.78, 0.93], CK = [0.14, 0.32, 0.52, 0.74, 0.92], CR = [0.16, 0.36, 0.58, 0.82], CS = [0.1, 0.26, 0.46, 0.68, 0.88], CB = [0.12, 0.28, 0.44, 0.6, 0.78, 0.93];

// ---------------------------------------------------------------- the pose
// b: the body [x, height]; yaw, bp: its turn to the eye and its nose down; hy, hp, hr: the house's own turn, dip and roll upon it;
// hx, hh: the house slipped along and up; gN: the great claw's wrist [x, height, z], aN: where the claw points (0 ahead, 90 up),
// sN: how far it swings to the eye, oN: how far it is open (0 shut .. 1), rN: the claw turned about its own length; gF aF sF oF: the
// lesser one; f: the four feet [near fore, near hind, far fore, far hind], each [x, lift]; eN, eF: the eyes [leaning ahead, leaning
// out]; ey: how far they are out (0 drawn in); an, al: the feelers' rise and trail; mx: the mouth; ls: the lamp's swing; sw: what
// hangs, dragged back; hb: the house set down by itself [x, height, z, the way its back points (180 behind, 90 up), swing to the eye];
// tl: the tail between body and house, or bare: points [x, height, z]; lg, cl: 0 the legs, the claws drawn in; chain: 0 none on the bell; spin: all of it turned about its own middle
export const BASE = { b: [62, 72], yaw: 32, bp: 8, house: 1, hy: 0, hp: 15, hr: 9, hx: 0, hh: 0, gN: [136, 50, 62], aN: -20, sN: 6, oN: 0.24, rN: 0, kN: [0.3, 0.3, 1], gF: [150, 78, -14], aF: -24, sF: 4, oF: 0.3, kF: [0.3, 0.9, -0.3], f: [[106, 0], [-6, 0], [132, 0], [22, 0]], eN: [14, 12], eF: [6, -12], ey: 1, an: 20, al: 0, mx: 0, ls: 0, sw: 0, hb: null, tl: null, lg: 1, cl: 1, spin: 0, lit: 1, crack: 0, smear: null };
export const P = (o) => ({ ...BASE, ...o });

export function solve(p) {
  const B = frameOf([p.b[0], -p.b[1], p.b[2] || 0], p.yaw, p.bp), hw = (h) => [h[0], -h[1], h[2] || 0]; let hs = frameOf(B.at(-24 + p.hx, 8 + p.hh, 0), p.yaw + p.hy, p.hp, [0, 0, 0], p.hr);
  if (p.hb) { const [x, y, z, a, sw = 0] = p.hb, F = V.mul([cos(a * rad) * cos(sw * rad), -sin(a * rad), cos(a * rad) * sin(sw * rad)], -1); let N = V.unit(V.add([0, 0, 1], F, -F[2])), U = V.unit(V.cross(N, F)); if (U[1] > 0 && abs(F[1]) < 0.9) U = V.mul(U, -1); const c = cos(p.hr * rad), s = sin(p.hr * rad), U2 = V.add(V.mul(U, c), N, s), N2 = V.add(V.mul(N, c), U, -s), o = [x, -y, z]; hs = { o, F, U: U2, N: N2, rest: [0, 0, 0], at: (f, u, r = 0) => V.add(V.add(V.add(o, F, f), U2, u), N2, r), inv: (q) => { const d = V.sub(q, o); return [V.dot(d, F), V.dot(d, U2), V.dot(d, N2)]; } }; }
  const arm = (top, w, l1, l2, k) => { const q = ik3(top, w, l1, l2, [k[0], -k[1], k[2]]); return { top, el: q.mid, wr: q.end }; }, dirOf = (a, s) => [cos(a * rad) * cos(s * rad), -sin(a * rad), cos(a * rad) * sin(s * rad)];
  const claw = (a, d, r) => { let n = V.add([0, 0, 1], d, -d[2]); n = V.unit(V.len(n) < 0.1 ? [0, 1, 0] : n); let x = V.unit(V.cross(d, n)); if (x[1] > 0 && abs(d[1]) < 0.95) x = V.mul(x, -1); const c = cos(r * rad), s = sin(r * rad); return { D: d, X: V.unit(V.add(V.mul(x, c), n, s)), N: V.unit(V.add(V.mul(n, c), x, -s)), o: a.wr }; };
  const aN = arm(B.at(24, -4, 26), hw(p.gN), 46, 42, p.kN), aF = arm(B.at(26, -2, -24), hw(p.gF), 40, 34, p.kF), cN = claw(aN, dirOf(p.aN, p.sN), p.rN), cF = claw(aF, dirOf(p.aF, p.sF), 0);
  const leg = (r, f, z, out) => { const tip = [f[0], -f[1], z], ank = [f[0] - 9, -f[1] - 30, z - out * 5], q = ik3(r, ank, 58, 54, [0.3, -1, out * 0.5]); return { top: r, kn: q.mid, an: q.end, tip }; };
  const L = [leg(B.at(8, -8, 27), p.f[0], 58, 1), leg(B.at(-10, -8, 26), p.f[1], 50, 1), leg(B.at(10, -8, -27), p.f[2], -44, -1), leg(B.at(-10, -8, -26), p.f[3], -40, -1)];
  return { p, B, h: hs, aN, aF, cN, cF, L };
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
export const plain = (R, cuts, dv = 0, sp = 0) => (q, n, v) => ({ R, v: v + dv + (sp ? glint(n, 22) * sp : 0), cuts });
// the crab's shell: hard, wet, mottled; darker down its back and paler where it bends
export const shell = (dv = 0, sd = 1, s = 0.09) => (q, n, v) => { const g = noise(q[0] * s, q[1] * s + q[2] * s * 0.7, sd), g2 = noise(q[0] * 0.24, q[1] * 0.24 + q[2] * 0.12, sd + 5), g3 = noise(q[0] * 0.035 + 7, q[1] * 0.045 + q[2] * 0.03, sd + 2); return { R: CRAB, v: v * 0.9 + dv + (g - 0.5) * 0.18 + (g3 > 0.56 ? -0.13 : 0.02) + (g2 > 0.8 ? 0.13 : g2 < 0.2 ? -0.09 : 0) + glint(n, 30) * 0.26, cuts: CC }; };
export const pale = (dv = 0) => (q, n, v) => ({ R: PALE, v: v + dv + (noise(q[0] * 0.12, q[1] * 0.12, 3) - 0.5) * 0.14, cuts: CP });
const tip = (dv = 0) => (q, n, v) => ({ R: TIP, v: v * 0.9 + dv + glint(n, 16) * 0.42, cuts: CT });

// ---------------------------------------------------------------- the crab
function body(S, add, mk) {
  const { B, p } = S, a = B.at, e = (c, r, k) => ell(c, r, B, k), un = 0;
  void un;
  add('under', [e(a(8, -9), [30, 12, 27], 4), e(a(28, -8), [14, 9, 18], 5)], pale(-0.06));
  // (its back: a shield with a groove across it, the edge of it drawn out in points)
  add('back', [e(a(2, 4), [37, 17, 34], 0), e(a(25, 2), [19, 13, 25], 7), e(a(-20, 6), [18, 15, 28], 6)], (q, n, v) => { const [f, , r] = B.inv(q), m = shell(0.02, 3)(q, n, v), g = f - 6 + (r * r) / 60; return { ...m, v: m.v + (abs(r) > 24 ? 0.05 : 0), d: abs(g) < 1.3 || (abs(r) < 1.1 && f < 4) ? -1 : 0 }; }, { selfSeam: 3, ao: 0.34, cast: 0.05 });
  const T = []; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const t = i / 4, f = lerp(40, 2, t), r = s * lerp(12, 35, Math.pow(t, 0.7)); T.push(cone(a(f, 3, r), a(f + 7 - t * 3, 5, r + s * (2 + t * 4)), 3.6, 1, 1)); } T.push(cone(a(42, 5), a(53, 7), 4, 1.2, 1)); add('points', T, shell(0.12, 8));
  // the mouth: two pairs of small jointed limbs hung before it, never still
  const M = []; for (const s of [-1, 1]) { const w = p.mx * s; M.push(cone(a(36, -5, s * 9), a(45, -14, s * 8 + w), 4.4, 3.8, 1)); M.push(cone(a(45, -14, s * 8 + w), a(42, -27, s * 5 - w), 3.6, 2.4, 1)); M.push(cone(a(38, -6, s * 3), a(44, -20, s * 2.4 + w), 2.8, 1.8, 1)); } add('mouth', M, pale(0.02), { selfSeam: 1 });
  // the eyes, on stalks
  const ST = [], EY = [], CA = []; if (p.ey > 0.02) for (const [k, s] of [['eN', 1], ['eF', -1]]) { const b = a(34, 9, s * 9), [f, o] = p[k], D = V.unit(V.add(V.add(V.mul(B.U, cos(f * rad)), B.F, sin(f * rad)), B.N, sin(o * rad))), L = 30 * p.ey + 4, t = V.add(b, D, L); ST.push(cone(b, V.add(b, D, L * 0.5), 4.4, 3.3, 0)); ST.push(cone(V.add(b, D, L * 0.5), t, 3.3, 3.8, 0)); EY.push(ell(V.add(t, D, 3), [6.4, 7.4, 6.4], { F: B.F, U: D, N: B.N }, 0)); CA.push(ell(V.add(t, D, 6), [5.4, 5.6, 5.4], { F: V.mul(B.F, 1), U: D, N: B.N }, 0)); mk[k] = V.add(t, D, 3); }
  add('stalks', ST, (q, n, v) => { const u = B.inv(q)[1]; return mod(u, 9) < 3 ? { R: PALE, v, cuts: CP } : shell(0.1, 6)(q, n, v); }, { eps: 0.5 });
  void CA; add('eyes', EY, (q, n, v) => { const g = glint(n, 9); return { R: EYE, v, i: g > 0.86 ? 6 : g > 0.5 ? 4 : v > 0.5 ? 3 : v > 0.3 ? 2 : 1, fix: 1 }; }, { eps: 0.4, noShadow: true });
  // the feelers: two long ones that trail, two short that taste the air
  const F = []; for (const s of [1, -1]) { let q = a(38, 4, s * 15), an = p.an + (s > 0 ? 0 : 9); F.push(cone(q, V.add(q, B.F, 9), 3.4, 2.4, 0)); q = V.add(q, B.F, 9); for (let i = 0; i < 11; i++) { const t = i / 10, g = (an + 56 * sin(min(1, t * 1.6) * PI * 0.5) + (t * t) * (40 + p.al * 90)) * rad, d = V.unit([cos(g), -sin(g), s * 0.2 * (1 - t)]), e2 = V.add(q, d, 12); F.push(cone(q, e2, lerp(1.7, 0.8, t), lerp(1.6, 0.75, t), 0)); q = e2; } } for (const s of [1, -1]) { const q = a(40, 8, s * 4), m = V.add(q, V.unit([0.7, -0.7, s * 0.1]), 13); F.push(cone(q, m, 1.7, 1.4, 0)); F.push(cone(m, V.add(m, V.unit([0.95, 0.1, 0]), 11), 1.5, 0.8, 0)); } add('feelers', F, (q, n, v) => ({ R: CRAB, v: v * 0.5 + 0.44, cuts: CC }), { eps: 0.4, noShadow: true });
  mk.face = a(44, 2); mk.body = a(0, 0);
}
function legs(S, add, far) {
  const { L } = S, dv = far ? -0.2 : 0, nm = far ? 'F' : 'N'; (far ? [3, 2] : [1, 0]).forEach((i) => { const l = L[i], m = V.mix(l.top, l.kn, 0.5), dn = V.unit(V.sub(l.tip, l.an)), mid = V.add(V.mix(l.an, l.tip, 0.5), [3.4, 0, 0]);
    add('thigh' + nm + i, [cone(l.top, m, 8.6, 9.8, 2), cone(m, l.kn, 9.8, 7.4, 2)], shell(dv, 11 + i), { selfSeam: 2 });
    const d2 = V.unit(V.sub(l.an, l.kn)); add('shin' + nm + i, [cone(l.kn, V.add(l.kn, d2, 15), 7.6, 7, 0), cone(V.add(l.kn, d2, 17), l.an, 7.4, 5.2, 0)], (q, n, v) => { const t = V.dot(V.sub(q, l.kn), d2); return t > 11 && t < 18 || t > 40 ? pale(dv - 0.08)(q, n, v) : shell(dv + 0.02, 14 + i)(q, n, v); }, { selfSeam: 1.4 });
    const SP = []; for (const t of [24, 32]) SP.push(cone(V.add(l.kn, d2, t), V.add(V.add(l.kn, d2, t + 3), V.unit(V.cross(d2, [0, 0, 1])), 9.5), 2.4, 0.8, 0)); void SP; void dn;
    add('dart' + nm + i, [cone(l.an, mid, 5.4, 3.8, 1), cone(mid, l.tip, 3.8, 0.9, 1)], (q, n, v) => (q[1] < l.an[1] + 7 ? pale(dv - 0.04)(q, n, v) : tip(dv * 0.5 + 0.06)(q, n, v)), { selfSeam: 2 }); });
}
// a claw: the arm in two pieces, then the palm, a fixed finger under and a moving one over, black at the ends, toothed within
function pincer(S, add, mk, far) {
  const a = far ? S.aF : S.aN, c = far ? S.cF : S.cN, k = far ? 0.68 : 1.1, o = far ? S.p.oF : S.p.oN, nm = far ? 'F' : 'N', dv = far ? -0.16 : 0, fr = { F: c.D, U: c.X, N: c.N }, at = (d, x, n = 0) => V.add(V.add(V.add(c.o, c.D, d * k), c.X, x * k), c.N, n * k), un = (q) => { const e = V.sub(q, c.o); return [V.dot(e, c.D) / k, V.dot(e, c.X) / k, V.dot(e, c.N) / k]; };
  const w = far ? 0.82 : 1.1; add('arm' + nm, [cone(a.top, a.el, 9 * w, 14 * w, 3)], shell(dv - 0.04, 21), { selfSeam: 2 }); // (the last joint of the arm: the elbow under a collar of its own, a hinge of paler skin, then the plate that carries the claw, with a crease down it)
  const wd = V.unit(V.sub(a.wr, a.el)), wl = V.len(V.sub(a.wr, a.el)), wu = V.unit(V.cross(wd, [0, 0, 1])), wm = shell(dv + 0.02, 23), wp = pale(dv - 0.1), hin = (e) => V.dot(e, wd) / w - 5.2 * (V.dot(e, wu) / w / 14) ** 2 + 2; add('wrist' + nm, [ell(a.el, [15.6 * w, 15.6 * w, 14 * w], fr, 0), cone(V.add(a.el, wd, 14 * w), V.mix(a.el, a.wr, 0.8), 16.4 * w, 14.6 * w, 0), cone(a.el, V.mix(a.el, a.wr, 0.8), 12.6 * w, 13 * w, 0), ell(V.mix(a.el, a.wr, 0.88), [14.6 * w, 14.6 * w, 13 * w], fr, 4)], (q, n, v) => { const e = V.sub(q, a.el), u = V.dot(e, wu) / w, t = hin(e), m = wm(q, n, v); if (t > 5.6 && t < 8.2) { const o = wp(q, n, v); return t > 7.3 ? { ...o, d: -1 } : o; } const cr = abs(u - 4.6 * (wu[1] > 0 ? 1 : -1) - 1.6 * sin(t * 0.2)) < 0.8 && t > 13 && t < wl / w - 10; return { ...m, v: m.v + (t < 5.4 ? -0.06 : t < 11 ? 0.1 : 0), d: t >= 8.2 && t < 9.6 ? -2 : t > 4.4 && t <= 5.6 || cr ? -1 : 0 }; }, { selfSeam: 2, bump: (x, y, z) => { const t = hin([x - a.el[0], y - a.el[1], z - a.el[2]]); return t > 4.6 && t < 9.4 ? 1.9 * w * sin((t - 4.6) / 4.8 * PI) : 0; } });
  const WT = []; for (let i = 0; i < 4; i++) { const t = 0.2 + i * 0.22, q = V.mix(a.el, a.wr, t), up = V.unit(V.cross(V.sub(a.wr, a.el), [0, 0, 1])), s = up[1] > 0 ? -1 : 1; WT.push(cone(V.add(q, up, s * 11 * w), V.add(V.add(q, up, s * 18 * w), c.D, 3), 3.4 * w, 1 * w, 0)); } add('burrs' + nm, WT, shell(dv + 0.14, 25), {});
  // (the palm: swollen, its outer face knobbed in rows)
  add('palm' + nm, [ell(at(24, 0), [29 * k, 25 * k, 17 * k], fr, 0), ell(at(40, -9), [21 * k, 15 * k, 13 * k], fr, 6), ell(at(38, 11), [15 * k, 13 * k, 13.4 * k], fr, 5), ell(at(3, 0), [10 * k, 14 * k, 12 * k], fr, 4)], (q, n, v) => { const [d, x, z] = un(q), m = shell(dv + 0.03, 27, 0.075)(q, n, v); const g = hypot(mod(d + (floor((x + 60) / 8) % 2) * 4.5, 9) - 4.5, mod(x + 60, 8) - 4); if (v < 0.36) return m; if (z > 4 && g < 1.9 && d > 6 && d < 44 && abs(x) < 20) return { ...m, d: 1 }; if (z > 4 && g < 2.9 && d > 6 && d < 44 && abs(x) < 20) return { ...m, d: 0 }; return m; }, { selfSeam: 3 });
  const KN = []; for (let i = 0; i < 6; i++) { const t = i / 5, g = lerp(150, 44, t) * rad; KN.push(cone(at(24 + 27 * cos(g), 23 * sin(g)), at(24 + 34 * cos(g), 30 * sin(g)), 3.8 * k, 1.2 * k, 0)); } for (let i = 0; i < 4; i++) { const t = i / 3, g = lerp(-150, -80, t) * rad; KN.push(cone(at(24 + 26 * cos(g), 22 * sin(g)), at(24 + 32 * cos(g), 28 * sin(g)), 3.4 * k, 1.1 * k, 0)); } add('knobs' + nm, KN, shell(dv + 0.16, 28), {});
  const fix = [[44, -13, 12.4], [62, -17, 10.4], [80, -14, 7.6], [95, -5, 3.2]], piv = [40, 14], mv0 = [[4, 0, 12.6], [22, 6, 11], [40, 4, 7.8], [56, -7, 3]], ca = cos(o * 58 * rad), sa = sin(o * 58 * rad), mv = mv0.map(([d, x, r]) => [piv[0] + d * ca - x * sa, piv[1] + d * sa + x * ca, r]);
  const chainOf = (Q) => { const O = []; for (let i = 0; i < Q.length - 1; i++) O.push(cone(at(Q[i][0], Q[i][1]), at(Q[i + 1][0], Q[i + 1][1]), Q[i][2] * k * 0.9, Q[i + 1][2] * k * 0.9, 3)); return O; };
  const fingerMat = (org, ang) => (q, n, v) => { const [d, x] = un(q), t = (d - org[0]) * cos(ang) + (x - org[1]) * sin(ang), j = t - 22 - 4 * noise(x * 0.3, d * 0.2, 4); return j > 0 ? tip(dv * 0.6 + 0.04)(q, n, v) : shell(dv + 0.05, 31)(q, n, v); };
  add('fixed' + nm, chainOf(fix), fingerMat([40, -14], 0.06), { selfSeam: 2 }); add('mover' + nm, [ell(at(...piv), [11 * k, 11 * k, 12 * k], fr, 3), ...chainOf(mv)], fingerMat(piv, o * 58 * rad), { selfSeam: 2 });
  // the teeth: blunt, off white, set along the inner edges
  const TE = []; for (const [t, r] of [[0.16, 4.8], [0.38, 4], [0.6, 3.2]]) { const i = min(2, floor(t * 3)), u = t * 3 - i, q = fix[i].map((z, j) => lerp(z, fix[i + 1][j], u)), m = mv[i].map((z, j) => lerp(z, mv[i + 1][j], u)); TE.push(ell(at(q[0], q[1] + q[2] * 0.82), [r * 1.2 * k, r * k, r * k], fr, 0)); const nx = [sa, -ca]; TE.push(ell(at(m[0] + nx[0] * m[2] * 0.82, m[1] + nx[1] * m[2] * 0.82), [r * 1.2 * k, r * k, r * k], fr, 0)); } add('teeth' + nm, TE, pale(0.16), { eps: 0.4 });
  mk['tip' + nm] = V.mix(at(fix[3][0], fix[3][1]), at(mv[3][0], mv[3][1])); mk['palm' + nm] = at(28, 0); mk['bite' + nm] = V.mix(at(66, -8), V.mix(at(mv[1][0], mv[1][1]), at(mv[2][0], mv[2][1])));
}

// ---------------------------------------------------------------- the first house: the after end of a barge
// her own space: f back from the break (0) to the transom (-172), u up from her middle (the deck at 42), r out to the near side
const HC = [-58, 4], HR = [150, 68, 60], DECK = 42, STERN = -172;
const beam = (f, u) => HR[2] * sqrt(max(0, 1 - ((f - HC[0]) / HR[0]) ** 2 - ((u - HC[1]) / HR[1]) ** 2));
function barge(S, add, mk) {
  const { h, p } = S, a = h.at, girth = (u, r) => (atan2((u - HC[1]) / HR[1], abs(r) / HR[2]) / PI) * 200, brk = (g, r) => { const i = floor((g + 100) / 11) + (r < 0 ? 40 : 0); return -2 - 17 * hash(i, 77) + (i % 3 === 0 ? 9 : 0); };
  // (she is cut off square just beyond the break as well as raggedly at it: what there is not of her must throw no shade)
  const out = [ell(a(HC[0], HC[1]), HR, h, 0)], holes = [box(a(110, 0), [100, 120, 90], h, 0.6), box(a(-60, DECK + 60), [170, 60, 90], h, 0.6),  box(a(STERN - 40, 0), [40, 110, 90], h, 0.6), ell(a(-30, HC[1]), [92, HR[1] - 8, HR[2] - 8], h, 0)];
  const copper = (f, g, q, n, v) => { const row = floor((g + 100) / 10), col = floor((f + (row % 2) * 9 + 400) / 18), x = mod(f + (row % 2) * 9 + 400, 18), y = mod(g + 100, 10), id = hash(col, row + 9); if (id < 0.16) return null; const e = x < 1.1 || y < 1.1; return { R: VERD, v: v * 0.92 + (id - 0.5) * 0.22 + (e ? -0.2 : y > 8.6 ? 0.1 : 0) - 0.02, cuts: CV, d: x > 2.2 && x < 4 && y > 4 && y < 5.8 ? -1 : 0 }; };
  const side = (q, n, v) => { const [f, u, r] = h.inv(q); if (u > DECK - 0.9) { const s = mod(r + 60, 10), id = hash(floor((r + 60) / 10), 3); return { R: HULL, v: v * 0.86 + (id - 0.5) * 0.16 - 0.04, cuts: CH, d: s < 1.2 ? -2 : 0 }; }
    if (f < STERN + 1.2) { const s = mod(u + 100, 11), id = hash(floor((u + 100) / 11), 5), ln = s < 1.3, wn = abs(u - 20) < 9 && (abs(r - 14) < 8 || abs(r + 14) < 8); if (wn) { const bar = abs(mod(r + 60, 8) - 4) > 3.4 || abs(u - 20) < 0.7; return bar ? { R: TAR, v, i: 2, fix: 1 } : { R: FIRE, v, i: p.lit ? 2 + (u > 16 ? 1 : 0) : 0, fix: 1 }; } return { R: HULL, v: v * 0.9 + (id - 0.5) * 0.14, cuts: CH, d: ln ? -2 : 0, fix: ln }; }
    const g = girth(u, r), i = floor((g + 100) / 11), s = mod(g + 100, 11), j = mod(f + hash(i, 4) * 70 + 300, 74), id = hash(i, floor((f + hash(i, 4) * 70 + 300) / 74)), w = noise(f * 0.045, g * 0.5, 6);
    if (g < -34) { const c = copper(f, g, q, n, v); if (c) return c; return { R: TAR, v: v * 0.9 + (s < 1.2 ? -0.2 : 0), cuts: CC }; }
    const nail = (abs(j - 3) < 1.1 || abs(j - 71) < 1.1) && (abs(s - 3.4) < 0.9 || abs(s - 7.6) < 0.9), paint = i === 11 && noise(f * 0.09, g * 0.2, 9) > 0.3;
    return { R: paint ? BLUE : HULL, v: v * 0.92 + (id - 0.5) * 0.2 + (w > 0.68 ? 0.1 : w < 0.28 ? -0.12 : 0) + (s > 9.4 ? 0.1 : 0), cuts: paint ? CC : CH, d: s < 1.4 || j < 1 ? -2 : nail ? -1 : 0, fix: s < 1.4 }; };
  add('barge', out, side, { holes, keep: (x, y, z) => { const [f, u, r] = h.inv([x, y, z]); return f < brk(girth(u, r), r); }, ao: 0.4 });
  add('within', [ell(a(-40, 2), [34, HR[1] - 9, HR[2] - 9], h, 0)], (q, n, v) => ({ R: DARK, v, i: n[0] > 0.5 ? 1 : 0, fix: 1 }), { noShadow: true, keep: (x, y, z) => { const [f, u] = h.inv([x, y, z]); return f < -8 && u < DECK; } });
  // her ribs, bare where the planks have gone; the keel; the rail and what is left of its posts
  const RB = []; for (const [g, l] of [[-52, 10], [-24, 15], [2, 8], [26, 13]]) { const t = (g / 100) * PI * 0.5 * 1.0, u = HC[1] + (HR[1] - 7) * sin(t), r = (HR[2] - 7) * cos(t) * 0.92; RB.push(cone(a(-24, u, r), a(l - 4, u * 0.98, r * 0.97), 4.2, 3, 0)); } add('ribs', RB, (q, n, v) => ({ R: HULL, v: v * 0.84, cuts: CH }), {});
  add('keel', [box(a(-96, -64), [70, 4.6, 5], h, 1.2, 0), cone(a(-24, -62), a(6, -52), 5, 3.6, 2)], (q, n, v) => ({ R: TAR, v: v + 0.06, cuts: CC }), {});
  const RL = [], PO = []; for (const s of [1, -1]) { const at = (f, u) => a(f, u, s * (beam(f, DECK) - 2)); for (let f = STERN + 4; f < -26; f += 12) RL.push(cone(at(f, DECK + 1), at(min(-24, f + 12), DECK + 1), 3.6, 3.6, 0)); for (let f = STERN + 8, i = 0; f < -30; f += 23, i++) { if (i === 3 && s > 0) continue; const hgt = i === 4 && s > 0 ? 9 : 19; PO.push(cone(at(f, DECK), at(f, DECK + hgt), 2.6, 2.3, 0)); } for (let f = STERN + 8, i = 0; f < -76; f += 23, i++) if (!(s > 0 && i >= 2)) PO.push(cone(at(f, DECK + 19), at(f + 23, DECK + 19), 2.4, 2.4, 0)); }
  PO.push(cone(a(STERN + 54, DECK + 19, beam(STERN + 54, DECK) - 2), a(STERN + 70, DECK + 6, beam(STERN + 70, DECK) + 3), 2.4, 1.6, 0)); add('gunwale', RL, plain(BLUE, CC, 0.1), {}); add('rail', PO, (q, n, v) => ({ R: HULL, v: v + 0.06, cuts: CH }), { selfSeam: 1.4 });
  // the cuddy: four plank walls, a cambered roof, a window with somebody's light in it
  const c0 = [-138, DECK + 17]; add('cuddy', [box(a(c0[0], c0[1]), [27, 18, 25], h, 1, 0)], (q, n, v) => { const [f, u, r] = h.inv(q), x = f - c0[0], y = u - c0[1]; if (r > 23.6 && abs(x - 8) < 10 && abs(y - 1) < 9.4) { const fr = abs(x - 8) > 7.6 || abs(y - 1) > 7, bar = abs(x - 8) < 0.8 || abs(y - 1) < 0.8; if (fr) return { R: HULL, v, i: y > 0 ? 5 : 3, fix: 1 }; if (bar) return { R: TAR, v, i: 2, fix: 1 }; const k = hypot(x - 11, y + 2); return { R: FIRE, v, i: p.lit ? (k < 4 ? 4 : k < 8 ? 3 : 2) : 0, fix: 1 }; } const s = mod((abs(n[2]) > 0.5 ? f : r) + 90, 9), id = hash(floor(((abs(n[2]) > 0.5 ? f : r) + 90) / 9), 8); return { R: HULL, v: v * 0.86 + (id - 0.5) * 0.14 - 0.03, cuts: CH, d: s < 1.2 ? -2 : 0 }; }, {});
  add('roof', [box(a(c0[0], c0[1] + 20), [31, 2.6, 29], h, 1, 0), ell(a(c0[0], c0[1] + 20), [30, 7, 27], h, 3)], (q, n, v) => { const [f] = h.inv(q); return { R: BLUE, v: v + (hash(floor((f + 200) / 11), 2) - 0.5) * 0.14 - 0.02, cuts: CC, d: mod(f + 200, 11) < 1.1 ? -1 : 0 }; }, {});
  // the stump of her mast, and the stays that held it
  const m0 = a(-66, DECK - 2), m1 = a(-62, DECK + 58); add('mast', [cone(m0, m1, 7.4, 6.4, 0), cone(m1, a(-58, DECK + 68, 2), 4.4, 1.2, 0), cone(V.mix(m0, m1, 0.92), a(-66, DECK + 66, -2), 3.6, 0.8, 0)], (q, n, v) => ({ R: HULL, v: v * 0.94 + (noise(h.inv(q)[1] * 0.06, h.inv(q)[2] * 0.6, 2) - 0.5) * 0.24, cuts: CH }), {}); add('hoops', [0.16, 0.56, 0.84].map((t) => ell(V.mix(m0, m1, t), [8.2, 2.4, 8.2], h, 0)), plain(IRON, CI, 0.04), { eps: 0.5 });
  const RO = [], rope = (A, Z, sag, r = 1.5, n = 6) => { let q = A; for (let i = 1; i <= n; i++) { const t = i / n, e = V.add(V.mix(A, Z, t), [-p.sw * sin(t * PI) * 0.6, sin(t * PI) * sag, 0]); RO.push(cone(q, e, r, r, 0)); q = e; } }; rope(V.mix(m0, m1, 0.84), a(-112, DECK + 3, beam(-112, DECK) - 2), 4); rope(V.mix(m0, m1, 0.84), a(-30, DECK + 2, beam(-30, DECK) - 2), 5);
  for (const [f0, f1, g] of [[-30, -92, 24], [-92, -136, 15]]) { let q = a(f0, DECK, beam(f0, DECK) + 1); for (let i = 1; i <= 9; i++) { const t = i / 9, f = lerp(f0, f1, t), u = DECK - sin(t * PI) * g, e = a(f, u, beam(f, u) + 1.6); RO.push(cone(q, e, 2.1, 2.1, 0)); q = e; } } add('ropes', RO, plain(ROPE, CR, 0.1), { eps: 0.5, selfSeam: 1 });
  // the rudder on its irons, and the lamp at her stern
  add('rudder', [box(a(STERN - 13, -12, 0), [11, 46, 3.4], h, 1, 0), cone(a(STERN - 3, 20), a(STERN - 3, DECK + 12), 3.4, 3, 0)], (q, n, v) => { const [f, u] = h.inv(q); return u < -30 && hash(floor(f / 9), floor(u / 10)) > 0.2 ? { R: VERD, v, cuts: CV } : { R: HULL, v: v * 0.9, cuts: CH, d: mod(f, 7) < 1 ? -1 : 0 }; }, {}); add('irons', [box(a(STERN - 9, 14, 0), [15, 2.6, 4.6], h, 0.6, 0), box(a(STERN - 9, -26, 0), [15, 2.6, 4.6], h, 0.6, 0)], plain(IRON, CI, 0.06), {});
  const l0 = a(STERN + 6, DECK + 36, 0), l1 = a(STERN - 4, DECK + 66, 0), l2 = a(STERN - 22, DECK + 70, 0); add('davit', [cone(a(STERN + 6, DECK, 0), l0, 2.6, 2.4, 0), cone(l0, l1, 2.4, 2.2, 1), cone(l1, l2, 2.2, 1.8, 1)], plain(IRON, CI, 0.06), {}); mk.lamp = lantern(add, V.add(l2, [0, 1, 0]), [sin(p.ls * rad), cos(p.ls * rad), 0], p.lit ? 0 : 2, 0.86);
  // the river's share: weed from the rail and the keel, barnacles in families
  const KE = [], strand = (q, L, r, s) => { for (let i = 0; i < 4; i++) { const t = (i + 1) / 4, e = V.add(q, V.unit([-p.sw * 0.05 * t + 0.16 * sin(s + i * 1.7), 1, 0.05]), L / 4); KE.push(ell(V.mix(q, e, 0.5), [r * (1.1 - t * 0.6), L / 8 + 1.6, 1.6], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 1)); q = e; } };
  for (let i = 0; i < 9; i++) { const f = -26 - i * 15.6 - hash(i, 2) * 6, u = -40 - hash(i, 3) * 16; strand(a(f, u, beam(f, u) + 1), 18 + hash(i, 5) * 26, 3.4 + hash(i, 6) * 2, i * 2); } for (let i = 0; i < 4; i++) { const f = -44 - i * 31; strand(a(f, DECK - 2, beam(f, DECK - 2) + 1.6), 22 + hash(i, 8) * 22, 4, i * 3 + 1); } add('weed', KE, plain(KELP, CK, 0.04, 0.12), { eps: 0.5, selfSeam: 1.2 });
  const BA = [], fam = (f, u, n, s) => { for (let i = 0; i < n; i++) { const g = i * 2.4 + s, d = i ? 5.4 * sqrt(i) : 0, F = f + d * cos(g), U = u + d * sin(g), b = beam(F, U), q = a(F, U, b - 1), nn = V.unit(V.sub(q, a(HC[0] + (F - HC[0]) * 0.75, HC[1], 0))), r = 4.6 - (i % 3) * 0.9; BA.push([cone(q, V.add(q, nn, r * 0.9), r, r * 0.55, 0), V.add(q, nn, r * 1.2), r]); } }; fam(-112, -8, 7, 1); fam(-40, 14, 5, 2); fam(-74, -34, 6, 4); fam(-152, 14, 4, 5);
  add('barn', BA.map((q) => q[0]), pale(0.06), { eps: 0.4, selfSeam: 1 }); add('barnholes', BA.map(([, q, r]) => ell(q, [r * 0.42, r * 0.42, r * 0.42], h, 0)), (q, n, v) => ({ R: PALE, v, i: 0, fix: 1 }), { eps: 0.3, noShadow: true });
  mk.mast = m1; mk.stern = a(STERN, 0); mk.keel = a(-90, -64);
}

// ---------------------------------------------------------------- the second house: the tide bell of the Drowned Row
// f back from the lip (0) to the crown (-108)
const BP = [[0, 61], [-5, 58], [-14, 51], [-30, 45], [-56, 40.6], [-80, 37.4], [-93, 32], [-101, 22], [-105, 10]];
export function bell(S, add, mk) {
  const { h, p } = S, a = h.at, O = [];
  // (a surface of turning, as a stack of thin discs run together)
  const at = (f) => { let i = 0; while (i < BP.length - 2 && f < BP[i + 1][0]) i++; const [f0, r0] = BP[i], [f1, r1] = BP[i + 1]; return lerp(r0, r1, clamp((f - f0) / (f1 - f0))); };
  const ring = (f, r, w = 5) => ell(a(f, 0), [w, r, r], h, 3); for (let f = -2; f >= -100; f -= 2.6) O.push(ring(f, at(f), 8)); O.push(ell(a(-99, 0), [9, 22, 22], h, 5));
  const bz = (q, n, v) => { const [f, u, r] = h.inv(q), g = atan2(r, u), w = g * 44, run = (b, L, sd) => { const t = (f - b) / (L * (0.3 + 1.1 * noise(w * 0.09, sd, 41))); return t >= 0 && t < 1 && noise(w * 0.3 + 0.9 * sin(f * 0.13 + sd), sd * 3.1, 43) > 0.3 + 0.42 * t; }, gr = run(-94, 26, 1) || run(-62, 30, 2) || run(-14, 26, 3) || f < -99, let1 = f < -84 && f > -92, x = mod(w + 200, 7), band = [-8, -12.5, -62, -66, -83, -93].some((b) => abs(f - b) < 1), up = [-10, -64, -81.4].some((b) => abs(f - b) < 1.3), wave = abs(f + 40 - 3.4 * sin(w / 7)) < 1.2;
    let d = band ? -1 : up ? 1 : wave ? 1 : 0; if (let1 && x < 4.6) { const c = hash(floor((w + 200) / 7), 3), y = f + 88; if (abs(x - 1) < 1 || (c > 0.4 && abs(y - 2.4) < 0.9) || (c < 0.7 && abs(y + 2.4) < 0.9) || (c > 0.6 && abs(x - 3.6) < 0.9)) d = 1; }
    if (p.crack && abs(w - 6 - 5 * sin(f * 0.21) - 2 * sin(f * 0.7)) < 0.6 + p.crack * (1.6 + f * 0.012) && f > -84 * p.crack) return { R: DARK, v: 0, i: 0, fix: 1 };
    const green = gr; return { R: green ? VERD : BZ, v: v * 0.94 + (green ? -0.02 : 0.02) + glint(n, 24) * (green ? 0.1 : 0.34) + (noise(w * 0.12, f * 0.12, 5) - 0.5) * 0.1, cuts: green ? CV : CB, d }; };
  add('bell', O, bz, { holes: [ell(a(4, 0), [44, 54, 54], h, 0), ell(a(-30, 0), [58, 36, 36], h, 0)], selfSeam: 4, ao: 0.4 });
  add('throat', [ell(a(-22, 0), [6, 45, 45], h, 0)], (q, n, v) => ({ R: E.bronze, v, i: 0, fix: 1 }), { noShadow: true });
  // the loops it hung by, and what the chain left on them
  const CN = []; for (const s of [-1, 1]) { const L = [[-102, 5 * s], [-114, 14 * s], [-122, 8 * s], [-120, 0]]; for (let i = 0; i < 3; i++) CN.push(cone(a(L[i][0], L[i][1]), a(L[i + 1][0], L[i + 1][1]), 3.8, 3.8, 2)); } CN.push(cone(a(-102, 0, -6), a(-120, 0, 0), 4, 3.6, 2)); CN.push(cone(a(-102, 0, 7), a(-120, 0, 0), 4, 3.6, 2)); add('crown', CN, (q, n, v) => ({ R: BZ, v: v + 0.02, cuts: CB }), { selfSeam: 1.6 });
  const LK = []; let q = a(-121, 0, 0); for (let i = 0; i < 4; i++) { const d = V.unit([-p.sw * 0.06 * (i + 1) * 0.4 - 0.1, 1, 0.1]), e = V.add(q, d, 7.4); for (const s of [-1, 1]) { const x = i % 2 ? [0, 0, s * 2.4] : [s * 2.4, 0, 0]; LK.push(cone(V.add(q, x), V.add(e, x), 1.4, 1.4, 1)); } q = e; } if (p.chain !== 0) add('links', LK, plain(IRON, CI, 0.08), { eps: 0.4, selfSeam: 1 });
  const BA = [], fam = (f, g, n, s) => { for (let i = 0; i < n; i++) { const t = i * 2.4 + s, d = i ? 5 * sqrt(i) : 0, F = min(-3, f + d * cos(t)), G = g + (d * sin(t)) / 46, R = at(F), nn = V.unit(V.add(V.mul(h.U, cos(G)), h.N, sin(G))), Q = V.add(a(F, 0, 0), nn, R - 0.6), r = 4.4 - (i % 3) * 0.9; BA.push([cone(Q, V.add(Q, nn, r * 0.9), r, r * 0.55, 0), V.add(Q, nn, r * 1.2), r]); } }; fam(-12, 2.2, 8, 1); fam(-20, 0.7, 5, 2); fam(-58, 2.6, 6, 3); fam(-74, 1.2, 4, 5); add('barn', BA.map((x) => x[0]), pale(0.06), { eps: 0.4, selfSeam: 1 }); add('barnholes', BA.map(([, x, r]) => ell(x, [r * 0.42, r * 0.42, r * 0.42], h, 0)), (x, n, v) => ({ R: PALE, v, i: 0, fix: 1 }), { eps: 0.3, noShadow: true });
  const KE = []; for (let i = 0; i < 7; i++) { const g = 2.05 + i * 0.13, nn = V.add(V.mul(h.U, cos(g)), h.N, sin(g)), f = -6 - hash(i, 3) * 26; let z = V.add(a(f, 0, 0), nn, at(f)); const L = 14 + hash(i, 4) * 22; for (let j = 0; j < 4; j++) { const t = (j + 1) / 4, e = V.add(z, V.unit([-p.sw * 0.05 * t + 0.16 * sin(i * 2 + j * 1.7), 1, 0.05]), L / 4); KE.push(ell(V.mix(z, e, 0.5), [3.8 * (1.1 - t * 0.6), L / 8 + 1.6, 1.6], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 1)); z = e; } } add('weed', KE, plain(KELP, CK, 0.04, 0.12), { eps: 0.5, selfSeam: 1.2 });
  mk.crown = a(-104, 0); mk.lip = a(0, 0); mk.belly = a(-50, 0);
}
// ---------------------------------------------------------------- the soft part of it, that no one is meant to see
function tail(S, add, mk) {
  const { B, p, h } = S, A = [B.at(-24, 1), ...p.tl.map((q) => [q[0], -q[1], q[2] || 0])], n = A.length - 1, O = [], bare = p.house !== 2, w0 = bare ? 23 : 24, w1 = bare ? 6 : 13; if (!bare) A.push(h.at(-8, 0)); const m = A.length - 1; void n;
  const sp = (t) => { const f = min(m - 1e-6, t * m), i = floor(f), u = f - i, a = A[max(0, i - 1)], b = A[i], c = A[i + 1], d = A[min(m, i + 2)]; return [0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
  const N = bare ? 13 : 12, Q = []; for (let i = 0; i <= N; i++) { const t = i / N; Q.push([sp(t), lerp(w0, w1, Math.pow(t, bare ? 1.25 : 1)) * (1 + 0.05 * sin(i * 2.6))]); } for (let i = 0; i < N; i++) O.push(cone(Q[i][0], Q[i + 1][0], Q[i][1], Q[i + 1][1], 2));
  // (which way is its back: away from the hollow of the curve it makes)
  const axis = Q.map((_, i) => V.unit(V.sub(Q[min(N, i + 1)][0], Q[max(0, i - 1)][0]))), mid = [0, 1, 2].map((k) => (Q[0][0][k] + Q[N][0][k]) / 2), dome = V.sub(Q[N >> 1][0], mid), bent = V.len(dome) > 14, back = axis.map((d, i) => { let x = V.unit(V.cross(d, [0, 0, 1])); const o = bent ? V.dot(x, V.sub(Q[i][0], mid)) : -x[1]; if (o < 0) x = V.mul(x, -1); return V.unit(V.add(x, [0, 0, 1], 0.35)); });
  const PLN = bare ? 6 : 7, along = (q) => { let b = 0, bd = 1e9, bt = 0; for (let i = 0; i < N; i++) { const A2 = Q[i][0], e = V.sub(Q[i + 1][0], A2), l = V.dot(e, e), u = clamp(V.dot(V.sub(q, A2), e) / l), d = V.len(V.sub(q, V.add(A2, e, u))); if (d < bd) { bd = d; b = i; bt = u; } } return [b, b + bt]; };
  add('tail', O, (q, n2, v) => { const [i, t] = along(q), g = noise(q[0] * 0.09, q[1] * 0.09, 4), s = (t / N) * PLN, c = floor(s), y = s - c, w = V.dot(n2, back[i]), edge = 0.34 + 0.2 * abs(y - 0.45);
    if (w > edge && c < PLN) { const m = shell(0.02, 33)(q, n2, v); return { ...m, v: m.v + (y > 0.78 ? 0.12 : y < 0.2 ? -0.12 : 0), d: y > 0.93 || w < edge + 0.06 ? -1 : 0 }; }
    const fold = mod(t * 2.6 + 0.5 * w, 1) < 0.22 && w < 0.24; return { R: SOFT, v: v * 0.94 + (g - 0.5) * 0.12 + glint(n2, 24) * 0.16 - (w < -0.1 ? 0.12 : 0), cuts: CS, d: fold ? -1 : 0 }; }, { selfSeam: 1.6 });
  if (bare) { const e = Q[N][0], d = V.unit(V.sub(Q[N][0], Q[N - 2][0])), x = V.unit(V.cross(d, [0, 0, 1])); add('hook', [cone(e, V.add(V.add(e, d, 9), x, 7), 4, 1.4, 1), cone(e, V.add(V.add(e, d, 9), x, -6), 3.6, 1.2, 1)], shell(0.1, 9), {}); } mk.tail = Q[floor(N / 2)][0];
}

// ---------------------------------------------------------------- all of it
// (turned about the upright line through the middle of the floor under it)
function turned(G, mk, deg) {
  const c = cos(deg * rad), s = sin(deg * rad), T = (q) => [q[0] * c - q[2] * s, q[1], q[0] * s + q[2] * c], U = (q) => [q[0] * c + q[2] * s, q[1], -q[0] * s + q[2] * c], sol = (o) => { const n = { ...o, c: T(o.c) }; if (o.t === 1) { n.a = T(o.a); n.d = T(o.d); } else { n.A = T(o.A); n.B = T(o.B); n.D = T(o.D); } return n; };
  for (const g of G) { const m = g.mat, k = g.keep; g.solids = g.solids.map(sol); if (g.holes) g.holes = g.holes.map(sol); g.mat = (q, n, v) => m(U(q), n, v); if (k) g.keep = (x, y, z) => k(...U([x, y, z])); } for (const k in mk) if (mk[k]) mk[k] = T(mk[k]);
}
export function build(p) {
  const S = solve(p), mk = {}, G = [], add = (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });
  if (p.only === 'bell') { bell(S, add, mk); return { S, G, mk }; } if (p.only === 'barge') { barge(S, add, mk); return { S, G, mk }; }
  if (p.lg) legs(S, add, true); if (p.cl) pincer(S, add, mk, true); if (p.house === 1) barge(S, add, mk); if (p.house === 2) bell(S, add, mk);
  if (p.tl) tail(S, add, mk); else if (p.cl || p.ey > 0) add('waist', [ell(S.B.at(-26, 1), [20, 17, 25], S.B, 0), ell(S.B.at(-40, 0), [22, 20, 24], S.B, 5)], (q, n, v) => { const f = S.B.inv(q)[0]; return { R: SOFT, v: v * 0.86 - 0.08, cuts: CS, d: mod(f, 9) < 1.4 ? -1 : 0 }; }, {});
  if (p.cl || p.ey > 0) body(S, add, mk); if (p.lg) legs(S, add, false); if (p.cl) pincer(S, add, mk, false); if (p.spin) turned(G, mk, p.spin); return { S, G, mk };
}
export const STEP = stepUp([CRAB, PALE, HULL, BLUE, VERD, IRON, KELP, BZ]), KEEP = new Set([...FIRE.slice(2), ...EYE.slice(3)].map((c) => (typeof c === 'number' ? c : C(c))));
// the smear: a crescent along the way its claw (or its bell) has gone, thickest three quarters down, and run out to a point where that ends
function sweep(L, Q, tones, w0, from) {
  const n = Q.length - 1, at = (t) => { const f = min(n - 1e-6, max(0, t) * n), i = floor(f), u = f - i, a = Q[max(0, i - 1)], b = Q[i], c = Q[i + 1], d = Q[min(n, i + 2)]; return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); }, T = new Img(L.w, L.h);
  for (let i = 0; i <= 2400; i++) { const t = i / 2400, [x, h] = at(t), [x2, h2] = at(min(1, t + 0.004)), [x3, h3] = at(t - 0.004), l = hypot(x2 - x3, h2 - h3) || 1, nx = -(h2 - h3) / l, ny = (x2 - x3) / l, w = w0 * min((t / 0.76) ** 1.4, sqrt(max(0, (1 - t) / 0.24))); for (let s = 0; s <= w; s += 0.5) { const k = s / w0; if (t < from + k * 0.6) continue; const c = tones[k < 0.2 ? 0 : k < 0.5 ? 1 : 2]; T.px(Math.round(OX + x - nx * s), Math.round(OY - h + ny * s), typeof c === 'number' ? c : C(c)); } }
  for (let k = 0; k < T.d.length; k++) if (T.d[k] && !L.d[k]) L.d[k] = T.d[k];
}
export function paint(p) {
  const { G, mk } = build(p), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); clipBelow(L, OY + (p.deep ? 40 : 1)); F.finish(); settle(L, KEEP);
  for (const m of p.smear || []) sweep(L, m.q, [PALE[4], CRAB[5], CRAB[4]], m.w ?? 14, m.from ?? 0.25);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [Math.round(q[0]), Math.round(q[1])]; return { layers: { body: L }, at };
}
