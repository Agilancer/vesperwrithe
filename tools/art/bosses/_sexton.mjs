// The Sexton of the Vesper Road, made again: the figure (tools/art/bosses/road.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the man who digs for Castle Velscour. He dug every grave on the road, and the last one he dug was his own, and he has not
// let that stop him. A long man bent like a question mark by a lifetime over a spade; a coat of brown hide, patched, its tails in rags;
// a short green oilskin cape that keeps nothing off him any more; a slouch hat with his candles stuck along the brim of it in their own
// wax, because a man needs both hands; a long dead face, a hook of a nose, a jaw that hangs, white hair and a root of white beard;
// sleeves rolled up on arms all sinew; shins bound in sacking; boots that are half road. At his belt the ropes he lets coffins down with
// and the bell he rings for each of them. The spade is as long as he would be if he stood up straight.
// At half his life he rings the bell for himself: every candle burns grave-light, and so do his eyes (the light is laid on in play).
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs). Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. A part's
// own space is [f, u, r]. He is keyed at one size and stood in the road at SC of it: a pose's numbers times SC are the road's own px.
import { C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
import { bonehand } from './_warden.mjs';

export const W = 800, H = 540, OX = 390, OY = 480, SC = 0.88;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round } = Math;
const FD = PAL.FOES_DEAD_RAW, FG = PAL.FOES_GARRISON_RAW, B1 = PAL.BOSSES_1, EN = PAL.ENV;
export const COAT = FG.hide, CAPE = FG.moss, HAT = B1.sexHat, SKIN = B1.sexSkin, HAIR = FD.boneAsh, SHIRT = FD.sack, WRAP = FD.hemp, BOOT = FG.clay, BRASS = FG.brass, STEEL = [...FG.steel], WOOD = EN.wood, RUST = PAL.ZOMBIE.rust, WAX = PAL.ARMS.ivory, DIRT = EN.earth, ROPE = FD.hemp, INKY = FG.black, FLAME = EN.flame;
const CC = [0.13, 0.29, 0.47, 0.68, 0.9], CM = [0.16, 0.36, 0.58, 0.82], CK = [0.1, 0.24, 0.42, 0.62, 0.84], CB = [0.12, 0.28, 0.46, 0.66, 0.85, 0.96], CL = [0.08, 0.2, 0.36, 0.56, 0.8];

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw; lean: how far his loins tip forward; bend: how much further his shoulders do (both of them from upright); twist; hy, hd, hr:
// his face's turn, dip and roll, its own and not his back's; breath; jaw: how far it hangs, in degrees; look; ang
// fN fF: the feet [x, lift, z]; tN tF: toes turned out; kN kF: the foot tipped (toes down); knee: how far the knees are thrown out
// the spade (sp 1): S [x, height, z] the middle of its haft; sa: which way the blade points (90 up); cs: that way swung to the eye; sr: turned round its
// own length. A hand on it: gN, gF: px along the haft from the middle, toward the blade; else free: hN, hF [x, height, z]
// eN eF: where the elbows go; cN cF: how far shut; pN dN pF dF: a palm, a hand's own way
// hat: on his head; peg: hung on the spade's crutch; load: a spit of earth on the blade; bell: at his belt; coil: at his hip; have, haveF: what is in the free hand (bell, hat)
// sunk: how far down in the earth all of him is; sag, cp, hs, sw: what hangs, dragged back (tails, cape, hair; the bell and the coil)
export const BASE = { hip: [-14, 87], yaw: 30, lean: 16, bend: 33, twist: 6, hy: -8, hd: 3, hr: 0, breath: 0, fN: [16, 0, 15], fF: [-24, 0, -13], tN: 12, tF: -22, kN: 0, kF: 0, knee: 0.3,
  sp: 1, S: [6, 124, -26], sa: 118, cs: 0, sr: 20, gN: null, gF: -46, hN: [34, 66, 40], hF: null, eN: [-1, -0.1, 0.6], eF: [-0.8, -0.6, -0.8], cN: 0.35, cF: 1, pN: null, dN: null, pF: null, dF: null,
  hat: 1, peg: 0, load: 0, bell: 1, coil: 1, have: null, haveF: null, jaw: 5, look: 0.7, ang: 0.3, sunk: 0, sag: 0, cp: 0, hs: 0, sw: 0 };
export const P = (o) => ({ ...BASE, ...o });
const UPA = 43, FOA = 45, THI = 47, SHI = 45, AH = 12, HS = 1.4, BACK = 62;
export const GRIP = 74, NECK = 46, TIP = 96;   // the spade: how far the crutch, the blade's shoulders and its point are from the middle of the haft

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], p.zz || 0], p.yaw, p.lean), ch = frameOf(pel.at(0, 9, 0), p.yaw + p.twist, p.lean + p.bend);
  const hf = frameOf(ch.at(11, BACK + 13, 0), p.yaw + p.twist * 0.5 + p.hy, p.hd, [0, 0, 0], p.hr), hd = { ...hf, at: (f, u, r = 0) => hf.at(f * HS, u * HS, r * HS), inv: (q) => V.mul(hf.inv(q), 1 / HS) };
  const a = p.sa * rad, s = p.cs * rad, u = [cos(a) * cos(s), -sin(a), cos(a) * sin(s)], mid = [p.S[0], -p.S[1], p.S[2]];
  let n = V.add([0, 0, 1], u, -u[2]); if (V.len(n) < 0.1) n = [0, 1, 0]; n = V.unit(n); const m = V.unit(V.cross(u, n)), r = p.sr * rad, BN = V.unit(V.add(V.mul(n, cos(r)), m, sin(r))), BE = V.unit(V.cross(u, BN)), on = (t) => ({ at: V.add(mid, u, t), d: u });
  const b = p.breath * 0.7, sN = ch.at(-3, BACK - 6 + b, 23), sF = ch.at(-3, BACK - 6 + b, -23), arm = (top, w, e) => { const k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)) }; }, hw = (h) => [h[0], -h[1], h[2]];
  const has = (g) => g !== null && g !== undefined && p.sp, oN = has(p.gN) && on(p.gN), oF = has(p.gF) && on(p.gF), aN = arm(sN, oN ? oN.at : hw(p.hN || BASE.hN), p.eN), aF = arm(sF, oF ? oF.at : hw(p.hF || [40, 90, -34]), p.eF);
  const leg = (f, s, t, k) => { const top = pel.at(0, -2, s * 10), an = [f[0], -(AH + f[1]), f[2]], q = ik3(top, an, THI, SHI, [1, 0.1, s * p.knee]); return { top, kn: q.mid, an: q.end, fr: frameOf(q.end, p.yaw + t, k) }; };
  return { p, pel, ch, hd, arm, sN, sF, aN, aF, oN, oF, u, BN, BE, mid, lN: leg(p.fN, 1, p.tN, p.kN), lF: leg(p.fF, -1, p.tF, p.kF) };
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k, mod = (a, b) => ((a % b) + b) % b;
export const plain = (R, cuts, dv = 0, sp = 0) => (q, n, v) => ({ R, v: v + dv + (sp ? glint(n, 20) * sp : 0), cuts });
export const brass = (dv = 0) => (q, n, v) => ({ R: BRASS, v: v * 0.86 + dv + 0.02 + glint(n, 12) * 0.36, cuts: CB });
const hide = (dv = 0, sd = 1) => (q, n, v) => { const g = noise(q[0] * 0.07 + q[2] * 0.05, q[1] * 0.06, sd); return { R: COAT, v: v * 1.02 + dv + (g - 0.5) * 0.16, cuts: CC }; };
const hang = (A, B, n, r0, r1, k = 5) => Array.from({ length: n }, (_, i) => { const c = cone(A(i), B(i), typeof r0 === 'function' ? r0(i) : r0, typeof r1 === 'function' ? r1(i) : r1, k); c.i = i; return c; });
const nearest = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; };
const along = (c, q) => V.dot(V.sub(q, c.a), c.d) / c.l2;
export const ringOf = (o, A, B, r, w, n = 18, r2 = r) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r2 * sin(g)); const c = cone(q(a), q(b), w, w, 0); c.i = i; return c; });
const axes = (d) => { const x = V.unit(V.cross(d, abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])); return [x, V.unit(V.cross(x, d))]; };

// ---------------------------------------------------------------- the trunk: a narrow chest, a hump; the shirt, and the hide coat open over it; belt, bell, ropes
function trunk(S, add) {
  const { ch, pel, p } = S, b = p.breath, c = (f, u, r = 0) => ch.at(f, u, r), G = [ell(c(2, 38), [15.4 + b, 21, 19 + b], ch, 0), ell(c(-1, 12), [10.4, 14, 13], ch, 10), ell(c(-9, 50), [15, 17, 20], ch, 10), cone(c(-3, BACK - 6, -17), c(-3, BACK - 6, 17), 9, 9, 8), ell(pel.at(0, 0), [13, 12, 16], pel, 8)], w = hide(0, 4);
  // what the belt gathers of it: it hangs over the leather in uneven folds
  add('blouse', Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * 2 * PI + 0.2; return ell(pel.at(cos(a) * 11.6 + 1, 17.6 + 2.6 * hash(i, 31) - 2.4 * max(0, sin(a)), sin(a) * 14), [5.4, 5.4 + 2 * hash(i, 32), 5.4], pel, 2.4); }), (q, n, v) => ({ ...hide(0.03, 8)(q, n, v), d: 0 }), { selfSeam: 2 });
  add('body', G, (q, n, v) => { const [f, u, r] = ch.inv(q), e = abs(r - 1) - (3 + max(0, u) * 0.11);
    if (f > 2 && e < 0) { const rb = mod(u, 8) - 4; return { R: SHIRT, v: v * 0.92 + 0.02, cuts: CK, d: abs(rb) < 0.8 ? -1 : abs(r - 1) < 0.7 ? -1 : 0 }; }
    if (f > 0 && e < 5) return { ...hide(0.08, 4)(q, n, v), d: e < 0.9 ? -2 : e > 4 ? -1 : 0 };
    if (r > 0 && abs(f + 9 - u * 0.42) < 1 && u > 14 && u < 44) return { ...w(q, n, v), d: -2 }; if (r > 0 && abs(f - 1 - u * 0.3 + 6) < 0.9 && u > 12 && u < 34) return { ...w(q, n, v), d: -1 };
    // a patch he has put on it himself
    if (abs(u - 24 + (f + 11) * 0.2) < 7 && abs(f + 11 - (u - 24) * 0.15) < 6 && r > 0) { const x = max(abs(u - 24 + (f + 11) * 0.2), abs(f + 11 - (u - 24) * 0.15) + 1); return x > 5.6 ? { R: SHIRT, v: 0, i: mod(floor((u + f) * 0.55), 2) ? 3 : 1, fix: 1 } : { ...hide(0.12, 9)(q, n, v) }; }
    return w(q, n, v); }, { selfSeam: 3 });
  // the belt, and what is on it
  { const o = pel.at(1, 12), B = ringOf(o, pel.F, pel.N, 15.6, 2.8, 20, 18.4); add('belt', B, (q, n, v) => { const [f, u, r] = pel.inv(q); if (f > 10 && abs(r - 2) < 5) return abs(r - 2) < 2.4 && abs(u - 12) < 1.4 ? { R: COAT, v: 0, i: 0, fix: 1 } : brass(0.1)(q, n, v); return { R: BOOT, v: v * 0.8, cuts: CK, d: abs(u - 12) < 0.6 ? -1 : 0 }; }, { eps: 0.4 }); }
  tails(S, add); const g = p.sw * rad, dn = V.unit([sin(g), cos(g), 0.06]);
  if (p.bell) bell(add, pel.at(11, 8, 25), dn, 1.15, 'B');
  if (p.coil) { const o = pel.at(-6, 9, 30), X = V.unit(V.cross(dn, [0, 0, 1])), T = []; [[17, 13, 0], [15, 11, 2], [18.6, 11.6, 3.4], [14, 14, 4.6]].forEach(([rx, ry, z], j) => { const m = V.add(V.add(o, dn, rx - 2 + j * 0.6), [0.1, 0, 1], z - 1); for (const q of ringOf(m, dn, X, rx, 2.1, 22, ry * 0.8)) { q.j = j; T.push(q); } }); T.push(cone(V.add(o, dn, -3), V.add(V.add(o, dn, 8), [0, 0, 1], 3), 2.6, 2.6, 0));
    add('coil', T, (q, n, v) => { const t = nearest(T, q), k = (t.i ?? 0) * 5 + along(t, q) * 5; return { R: ROPE, v: v * 0.96 + 0.05, cuts: CK, d: mod(k, 3) < 0.9 ? -1 : 0 }; }, { eps: 0.4, selfSeam: 0.9 }); }
}
// the grave-bell: o where it hangs from, d the way it hangs
export function bell(add, o, d, k = 1, nm = '') {
  const [X, Y] = axes(d), at = (t) => V.add(o, d, t * k); add('bellgrip' + nm, [cone(at(-1), at(9), 2.1 * k, 1.8 * k, 0)], plain(WOOD, CK, 0.05), { eps: 0.4 });
  add('bell' + nm, [cone(at(11), at(15), 3.4 * k, 6 * k, 2), cone(at(15), at(23), 6 * k, 7.4 * k, 2), ...ringOf(at(26), X, Y, 7.6 * k, 1.9 * k, 14), cone(at(23), at(26), 7.4 * k, 8 * k, 1)], (q, n, v) => { const t = V.dot(V.sub(q, o), d) / k; return { ...brass(0.04)(q, n, v), d: abs(t - 14.5) < 0.7 || abs(t - 23.4) < 0.7 ? -2 : 0 }; }, { eps: 0.4, holes: [cone(at(20), at(34), 4 * k, 6.4 * k, 0)] }); add('clapper' + nm, [cone(at(18), at(28.4), 0.9 * k, 2 * k, 0)], plain(STEEL, CB, -0.1), { eps: 0.4 });
}
// the tails of the coat: ten strips of it, in rags at the hem, and a knee coming forward takes them with it
function tails(S, add) {
  const { pel, p } = S, N = 15, A0 = 44, ang = (i) => (A0 + ((360 - 2 * A0) * i) / (N - 1)) * rad, L = 45, O = pel.at(0, 0), F = [cos(p.yaw * rad), 0, sin(p.yaw * rad)], R = [-F[2], 0, F[0]], w = hide(-0.02, 7), odd = (i) => i % 2, is = Array.from({ length: N }, (_, i) => i), D = (a) => V.add(V.mul(F, cos(a)), R, sin(a));
  const A = is.map((i) => pel.at(cos(ang(i)) * 14, 9, sin(ang(i)) * 17)), B = is.map((i) => { const a = ang(i), f = cos(a), bk = clamp(0.5 - f * 0.6), len = L + 6 * bk; return [O[0] + F[0] * f * 25 + R[0] * sin(a) * 27 * (1 - odd(i) * 0.12) - p.sag * (0.55 + 0.75 * bk), min(-3, O[1] + len - abs(p.sag) * 0.22 * bk), O[2] + F[2] * f * 25 + R[2] * sin(a) * 27 * (1 - odd(i) * 0.12)]; });
  const over = (A, B, a, m) => { let go = 0; for (const l of [S.lN, S.lF]) { const k = l.kn[1] > B[1] ? V.mix(l.top, l.kn, clamp((B[1] - l.top[1]) / ((l.kn[1] - l.top[1]) || 1))) : l.kn, t = clamp((k[1] - A[1]) / ((B[1] - A[1]) || 1), 0.45, 1); go = max(go, (V.dot(V.sub(k, V.mix(A, B, t)), D(a)) + m) / t); } return min(go, 34); };
  const g = B.map((b, i) => max(0, over(A[i], b, ang(i), 9 - odd(i) * 3))); for (let k = 0; k < 4; k++) for (let i = 0; i < N; i++) g[i] = max(g[i], 0.48 * ((g[i - 1] ?? g[i]) + (g[i + 1] ?? g[i]))); const E = B.map((b, i) => (g[i] > 0 ? V.add(V.add(b, D(ang(i)), g[i]), [0, -1, 0], g[i] * 0.3) : b));
  const T = hang((i) => A[i], (i) => E[i], N, 5, 6.2, 5);
  add('tails', T, (q, n, v) => { const c = nearest(T, q), t = along(c, q), s = V.dot(V.sub(q, V.mix(c.a, V.add(c.a, c.d), clamp(t))), R); if (V.dot(n, V.sub(q, O)) < -3) return { R: COAT, v: v * 0.5, cuts: CC, d: -1 }; if (abs(t - 0.86) < 0.03) return { ...w(q, n, v), d: -1 }; if (c.i === 11 && t > 0.4 && t < 0.7) return { ...hide(0.12, 9)(q, n, v), d: abs(t - 0.42) < 0.03 || abs(t - 0.68) < 0.03 ? -2 : 0 }; void s; return w(q, n, v - odd(c.i) * 0.12 - max(0, t - 0.86) * 0.7); },
    { selfSeam: 2.6, keep: (x, y, z) => { const c = nearest(T, [x, y, z]), t = along(c, [x, y, z]); return t < 1.08 - 0.13 * hash(c.i, 3) - 0.05 * mod(floor(x * 0.5) + c.i, 3); } });
}

// ---------------------------------------------------------------- the cape: short, green, stitched along the edge, in rags where it ends
function capeOf(S) {
  const { ch, p } = S, N = 17, A0 = 44, ang = (i) => (A0 + ((360 - 2 * A0) * i) / (N - 1)) * rad, odd = (i) => i % 2, top = (i) => { const a = ang(i); return ch.at(cos(a) * 8 + 1, BACK + 8, sin(a) * 10); }, sh = (i) => { const a = ang(i), f = cos(a), r = sin(a); const k = 1 - odd(i) * 0.13; return ch.at(f * (f < 0 ? 24 : 17) * k - 3, BACK - 5 - 7 * abs(r), r * 37 * k); };
  const lift = [S.aN, S.aF].map((a) => clamp((S.sN[1] - a.el[1] + 14) / 50)), foot = (i) => { const a = ang(i), r = sin(a), f = cos(a), q = sh(i), up = r > 0.35 ? lift[0] : r < -0.35 ? lift[1] : 0, L = (f < -0.3 ? 27 : 20) * (1 - 0.45 * up); return [q[0] - p.cp * (0.5 + 0.3 * abs(f)) + ch.F[0] * f * 3 + ch.N[0] * r * (3 + up * 13), q[1] + L * (1 - odd(i) * 0.06), q[2] + ch.F[2] * f * 3 + ch.N[2] * r * (3 + up * 13)]; };
  const T = [...hang(top, sh, N, 5, 6.4, 4), ...hang(sh, foot, N, 6.4, 4.6, 2.4)]; T.forEach((c, k) => { c.lo = k >= N; });
  return T;
}
// does it hang over the near arm there (seen from where we stand)? The sleeve comes out from under its hem, never through it
const under = (T, x, y) => T.some((c) => { if (c.a[2] < -4 && c.d[2] < 8) return false; const h = clamp(((x - c.a[0]) * c.d[0] + (y - c.a[1]) * c.d[1]) / (c.d[0] ** 2 + c.d[1] ** 2 || 1)), r = c.ra + (c.rb - c.ra) * h; return (!c.lo || h < 0.94) && hypot(x - c.a[0] - c.d[0] * h, y - c.a[1] - c.d[1] * h) < r - 0.6; });
function cape(S, add) {
  const { ch } = S, T = S.capeT, odd = (i) => i % 2;
  add('cape', T, (q, n, v) => { const c = nearest(T, q), t = c.lo ? along(c, q) : -1, g = noise(q[0] * 0.07, q[1] * 0.08 + q[2] * 0.05, 3), w = { R: CAPE, v: v * 1.0 + 0.03 + (g - 0.5) * 0.1 - odd(c.i) * 0.24, cuts: CM }; if (t > 0.72 && t < 0.8) return mod(floor(q[0] * 0.5 + q[2] * 0.4), 3) ? { ...w, d: -1 } : { R: ROPE, v: 0, i: 4, fix: 1 }; return w; },
    { selfSeam: 1.8, keep: (x, y, z) => { const c = nearest(T, [x, y, z]); return !c.lo || along(c, [x, y, z]) < 1.06 - 0.16 * hash(c.i, 8) - 0.07 * mod(floor(x * 0.5) + c.i, 3); } });
  add('cord', [cone(ch.at(17, BACK - 1, -5), ch.at(18, BACK - 3, 5), 1.8, 1.8, 0), cone(ch.at(18, BACK - 3, 2), ch.at(18, BACK - 14, 4), 1.5, 1.7, 0), cone(ch.at(18, BACK - 3, 0), ch.at(18, BACK - 12, -3), 1.5, 1.7, 0)], plain(ROPE, CK, 0.1), { eps: 0.4 });
}

// ---------------------------------------------------------------- the legs: baggy to the knee, bound in sacking under it, and a boot that is half road
function legs(S, l, far, add) {
  const nm = far ? 'F' : 'N', dv = far ? -0.14 : 0, d1 = V.unit(V.sub(l.kn, l.top)), d2 = V.unit(V.sub(l.an, l.kn)), fr = l.fr, [X, Y] = axes(d2);
  add('breech' + nm, [cone(l.top, V.add(l.kn, d1, -8), 13, 11.4, 0), cone(V.add(l.kn, d1, -9), V.add(l.kn, d2, 2), 11.6, 9.6, 4), ell(V.add(l.kn, d2, 4), [9.6, 5.4, 9.6], { F: X, U: V.mul(d2, -1), N: Y }, 3)], (q, n, v) => { const t = V.dot(V.sub(q, l.kn), d1), g = noise(t * 0.09, q[2] * 0.1 + q[0] * 0.05, far ? 5 : 6), k = V.sub(q, l.kn), pt = V.dot(k, fr.N) * (far ? -1 : 1); if (hypot(V.dot(k, d2) + 2, pt - 2) < 7.4 && V.dot(k, fr.F) > 1) { const m = hypot(V.dot(k, d2) + 2, pt - 2); return m > 6 ? { R: SHIRT, v: 0, i: far ? 2 : 3, fix: 1 } : { ...hide(dv + 0.05, 9)(q, n, v) }; } return { R: SHIRT, v: v * 0.86 + dv + (g - 0.5) * 0.24 - 0.04, cuts: CK, d: [-22, -13, -5].some((j) => abs(t - j - pt * 0.2) < 0.9) ? -1 : 0 }; });
  add('shin' + nm, [cone(V.add(l.kn, d2, 4), V.add(l.kn, d2, 18), 7.6, 7.8, 0), cone(V.add(l.kn, d2, 18), V.add(l.an, d2, -3), 7.8, 5.6, 3)], (q, n, v) => { const e = V.sub(q, l.kn), t = V.dot(e, d2), g = Math.atan2(V.dot(e, X), V.dot(e, Y)), a = mod(t + g * 1.9, 8.4), b = mod(t - g * 1.9 + 2, 16.8); return { R: WRAP, v: v * 0.92 + dv - 0.02 + (a > 1.4 && a < 4 ? 0.07 : 0), cuts: CK, d: a < 1.2 ? -2 : b < 1.5 ? -1 : 0 }; }, { eps: 0.5 });
  const a = (f, u, r = 0) => fr.at(f, u, r); add('boot' + nm, [cone(V.add(l.an, d2, -9), a(-1, -2), 8.2, 7, 2), ell(a(-2, -4), [9, 6.6, 7], fr, 3), cone(a(2, -5), a(14, -6.6), 6.6, 5.6, 4), ell(a(17, -6.4), [6.6, 5.4, 6.2], fr, 4), ...ringOf(V.add(l.an, d2, -10), X, Y, 7.4, 2.6, 12)], (q, n, v) => { const [f, u, r] = fr.inv(q), g = noise(f * 0.2 + r * 0.1, u * 0.25, far ? 2 : 1); if (u < -8.2) return { R: DIRT, v: v * 0.8 + 0.06 + dv, cuts: CL, d: u < -10.6 ? -2 : 0 }; if (u < -4.6 + (g - 0.5) * 9) return { R: DIRT, v: v * 0.9 + 0.2 + dv, cuts: CL }; return { R: BOOT, v: v * 0.94 + dv + (g - 0.5) * 0.12, cuts: CK, d: abs(f - 6 + u * 0.3) < 0.8 && u > -5 ? -1 : 0 }; }, { eps: 0.5, selfSeam: 2, keep: (x, y, z) => { const u = fr.inv([x, y, z])[1]; return u > -AH + 0.4; } });
}

// ---------------------------------------------------------------- the arms: the sleeve rolled to the elbow, an arm all sinew, a hand all knuckle
function arms(S, a, far, add, c, N, dirH, on) {
  const nm = far ? 'F' : 'N', dv = far ? -0.14 : 0, k = far ? 0.96 : 1, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, w = hide(dv, far ? 5 : 6), [X, Y] = axes(d2), bs = V.unit(V.sub(d1, d2));
  add('sleeve' + nm, [ell(a.top, [6 * k, 6 * k, 6 * k], S.ch, 0), cone(V.add(a.top, d1, 7), V.add(a.top, d1, 22), 10 * k, 8.8 * k, 5), cone(V.add(a.top, d1, 22), V.add(a.el, d1, 1), 8.8 * k, 6.6 * k, 3), cone(V.add(a.el, d1, 1), V.add(a.el, d2, 5), 6.6 * k, 6.8 * k, 3)], (q, n, v) => { const t = V.dot(V.sub(q, a.top), d1); const s = V.dot(V.sub(q, a.top), bs), z = V.dot(V.sub(q, a.top), V.cross(d1, bs)); return { ...w(q, n, v), d: (abs(t - 19 - s * 0.9 - z * 0.3) < 0.9 && s > -5) || (abs(t - 33 + s * 0.8 - z * 0.4) < 0.9 && s < 5) ? -2 : abs(t - 37 - s * 0.6) < 0.8 && s > 0 ? -1 : 0 }; }, far || d1[1] < -0.35 ? {} : { keep: (x, y) => !under(S.capeT, x, y) });
  add('roll' + nm, [...ringOf(V.add(a.el, d2, 7), X, Y, 6 * k, 3 * k, 14), ...ringOf(V.add(a.el, d2, 11.5), X, Y, 5 * k, 2.4 * k, 14)], plain(SHIRT, CK, dv + 0.02), { eps: 0.5, selfSeam: 1.4 });
  add('fore' + nm, [cone(V.add(a.el, d2, 8), V.add(a.el, d2, 20), 5.6 * k, 6 * k, 0), cone(V.add(a.el, d2, 20), V.add(a.wr, d2, -2), 6 * k, 4 * k, 3)], (q, n, v) => { const e = V.sub(q, a.el), g = Math.atan2(V.dot(e, X), V.dot(e, Y)), t = V.dot(e, d2); return { R: SKIN, v: v * 0.9 + dv + 0.06, cuts: CK, d: abs(mod(g * 1.6 + t * 0.012, 1) - 0.5) < 0.09 && t > 14 && t < 38 ? -1 : 0 }; }, { eps: 0.4 });
  add('wrap' + nm, [cone(V.add(a.wr, d2, -10), V.add(a.wr, d2, -1), 5.2 * k, 4.7 * k, 0)], (q, n, v) => ({ R: WRAP, v: v * 0.92 + dv + 0.04, cuts: CK, d: abs(mod(V.dot(V.sub(q, a.wr), d2), 4) - 2) < 0.7 ? -1 : 0 }), { eps: 0.4 });
  const D = dirH || V.unit(V.add(d2, N, 0.16)), Nn = V.unit(V.add(N, D, -V.dot(N, D))); add('hand' + nm, bonehand(V.add(a.wr, D, on ? 0 : c > 0.8 ? -4 : 1), D, Nn, c, 1.5 * k, 1.35), (q, n, v) => ({ R: SKIN, v: max(0.24, v * 0.9 + dv * 0.8 + 0.12), cuts: CK }), { eps: 0.4, selfSeam: 0.8, ao: 0.6 });
}

// ---------------------------------------------------------------- the hat. h: the head it sits on (or whatever holds it)
export function hat(add, h, mk, nm = '') {
  const a = (f, u, r = 0) => h.at(f, u + 2, r), fr = frameLike(h, 5), E = (c, r, k = 0, f = h) => ell(c, r.map((q) => q * HS), f, k * HS), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS), wool = (dv = 0) => (q, n, v) => { const g = noise(q[0] * 0.1 + q[2] * 0.07, q[1] * 0.1, 11); return { R: HAT, v: v * 1.04 + 0.05 + dv + (g - 0.5) * 0.18, cuts: CM }; };
  // the crown: soft, knocked in along the top, and falling back
  add('crown' + nm, [E(a(-1, 19), [12.6, 8.6, 11.8]), E(a(-3, 27), [10.8, 9, 9.8], 5), E(a(-10, 32), [7.6, 6.4, 7.4], 5)], (q, n, v) => { const [f, u, r] = h.inv(q); return { ...wool(0.02)(q, n, v), d: abs(r - 2 + f * 0.1) < 1 && u > 29 ? -1 : 0 }; }, { selfSeam: 2, holes: [E(a(0, 39, 1), [11, 6.4, 3.4])] });
  add('band' + nm, ringOf(a(-1, 17.6), h.F, h.N, 12.8 * HS, 1.8 * HS, 20, 12.2 * HS), (q, n, v) => ({ R: ROPE, v: v * 0.9 + 0.02, cuts: CK, d: mod(Math.atan2(h.inv(q)[2], h.inv(q)[0]) * 7, 1) < 0.3 ? -1 : 0 }), { eps: 0.4 });
  // the brim: as wide as his shoulders, down before and behind, bitten
  const B = [E(a(1.6, 15), [27, 2.3, 23], 0, frameLike(h, 8)), E(a(-17, 12.4), [11, 1.9, 15], 6, frameLike(h, -16))];
  add('brim' + nm, B, (q, n, v) => { const [f, , r] = h.inv(q), up = V.dot(n, h.U), m = hypot(f / 26, r / 23); if (up < -0.2) return { R: HAT, v: 0, i: 1, fix: 1 }; void m; return up < 0.5 ? { R: HAT, v: 0, i: 2, fix: 1 } : wool(0.04)(q, n, v); }, { eps: 0.6, keep: (x, y, z) => { const [f, , r] = h.inv([x, y, z]), g = Math.atan2(r, f); return !(hypot(f / 26, r / 23) > 0.93 && (abs(g - 1.9) < 0.12 || abs(g - 2.5) < 0.08)); }, noShadow: true });
  // his candles, in what has run off them for forty years: over the brim before, and down off the edge of it
  const wax = (q, n, v) => ({ R: WAX, v: v * 0.86, cuts: [0.14, 0.36, 0.62, 0.86] }), st = [[18, 16.6, 3, 10.4, 2.5], [8, 17.2, 15.4, 5.6, 2.4], [-9, 16.6, 16.6, 8.4, 2.3]], X = [];
  for (const [f, u, r, l, w] of st) { X.push(E(a(f, u - 0.6, r), [w * 2, 1.9, w * 1.9], 2), K(a(f, u, r), a(f - 0.4, u + l, r), w, w * 0.86, 1.4), K(a(f + w * 0.9, u + l * 0.55, r + 1), a(f + w, u - 0.4, r + 1.4), 1, 1.6, 1.2)); } for (const [f, r, l] of [[21.6, 11, 3], [-1, 22, 5.4], [10, 20.4, 3.4], [-10, 20.6, 4.6]]) X.push(K(a(f, 15, r), a(f + 0.4, 14 - l, r + 0.3), 1.4, 1.1, 1.6));
  add('wax' + nm, X, wax, { eps: 0.4, selfSeam: 1.2, noShadow: true }); st.forEach(([f, u, r, l], i) => { const t = a(f - 0.4, u + l + 2.6, r); add('wick' + nm + i, [cone(a(f - 0.4, u + l, r), t, 0.8, 0.7, 0)], () => ({ R: INKY, v: 0, i: 1, fix: 1 }), { eps: 0.3 }); mk['wick' + ['', '2', '3'][i]] = t; });
  mk.hat = a(-4, 34);
}
const frameLike = (h, dg) => { const c = cos(dg * rad), s = sin(dg * rad); return { F: V.add(V.mul(h.F, c), h.U, -s), U: V.add(V.mul(h.U, c), h.F, s), N: h.N }; };
// ---------------------------------------------------------------- the head: long, hollow, a hook of a nose, a jaw that hangs
function head(S, add, mk) {
  const h = S.hd, p = S.p, a = (f, u, r = 0) => h.at(f, u, r), E = (c, r, k = 0, fr = h) => ell(c, r.map((q) => q * HS), fr, k * HS), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS), sk = (dv = 0) => (q, n, v) => ({ R: SKIN, v: v * 0.96 + 0.07 + dv, cuts: CK }), dn = [0, 1, 0], jr = p.jaw * rad;
  add('neck', [cone(S.ch.at(4, BACK - 2), a(-4, 0), 8.4, 7, 0), cone(S.ch.at(9, BACK + 2, 5), a(-1, 0, 4), 2.2, 2, 3)], (q, n, v) => ({ ...sk(-0.1)(q, n, v), d: abs(mod(q[0] + q[2] * 0.6, 6) - 3) < 0.7 ? -1 : 0 }));
  // a temple, a brow like a shelf, a cheekbone with nothing under it, a long upper lip
  const eye = (r) => { let b = 9; for (const s of [6, -5.4]) b = min(b, hypot((r[2] - s) / 3.7, (r[1] - 8) / 3)); return b; };
  add('skull', [E(a(-1, 11), [12, 11, 10.4]), K(a(9.4, 11.6, -6), a(9.4, 11.6, 6), 2.7, 2.7, 3), E(a(7.4, 4.6, 7), [4.6, 2.6, 3], 3), E(a(7.4, 4.6, -7), [4.6, 2.6, 3], 3), E(a(5.6, 0), [5.6, 6, 5.8], 4)], (q, n, v) => { const z = h.inv(q), m = eye(z); if (z[0] > 3 && m < 1) { const e = m < 0.42; return e && p.look > 0.15 ? { R: FLAME, v: 0, i: 4, fix: 1 } : { R: SKIN, v: 0, i: 0, fix: 1 }; } if (abs(z[2]) > 5 && z[1] < 3 && z[1] > -6 && z[0] < 9) return { ...sk(-0.16)(q, n, v) }; return { ...sk()(q, n, v), d: z[1] > 13.4 && abs(mod(z[1], 2.6) - 1.3) < 0.5 && z[0] > 5 ? -1 : 0 }; }, { selfSeam: 2 });
  add('nose', [K(a(10.4, 8.8), a(17, 5.6), 1.8, 2.5, 0), K(a(17, 5.6), a(18.4, 0.6), 2.5, 1.4, 1), E(a(12.8, 1.8), [3.4, 1.9, 3], 1.6)], sk(0.06), { eps: 0.4 });
  // the jaw: hung from under the ear, a few long teeth either side of a dark mouth, and the beard rooted in the end of it
  const J0 = (f, u, r = 0) => { const x = f + 1, y = u + 1; return a(-1 + x * cos(jr) + y * sin(jr), -1 - x * sin(jr) + y * cos(jr), r); };
  // (a sleeve held up level under his chin goes behind jaw and beard, not across them: they are brought forward of it)
  const nd = V.unit(V.sub(S.aN.el, S.aN.top)), jz = nd[1] > -0.4 && nd[1] < 0.6 && nd[0] > 0.3 && abs(S.aN.el[1] - J0(11, -14)[1]) < 34 ? 22 : 0, J = (f, u, r = 0) => { const q = J0(f, u, r); return r < 0 ? q : [q[0], q[1], q[2] + jz * clamp((f + 1.6) / 8)]; };
  add('gum', [E(a(5, -3), [6.4, 4.4, 5]), E(J0(5, -6), [6, 2.6, 4.6], 2)], () => ({ R: SKIN, v: 0, i: 0, fix: 1 }), { eps: 0.4, noShadow: true });
  add('teeth', [K(a(7.4, -4, 5.4), a(7.6, -7, 5.4), 0.8, 0.6), K(a(10.8, -4, 3), a(11, -7.4, 3), 0.8, 0.6), K(J(9, -6.8, 4.6), J(9.2, -4.6, 4.6), 0.8, 0.6)], () => ({ R: HAIR, v: 0, i: 4, fix: 1 }), { eps: 0.3 });
  add('jaw', [K(J(-1, 0, 8), J(2, -7, 7), 2.8, 2.8, 1), K(J(2, -7, 7), J(9.4, -9, 4), 2.8, 2.6, 2), K(J(-1, 0, -8), J(2, -7, -7), 2.8, 2.8, 1), K(J(2, -7, -7), J(9.4, -9, -4), 2.8, 2.6, 2), E(J(11, -9.4), [3.8, 3.6, 4.6], 3), E(J(4, -9), [6, 2.4, 6], 2)], sk(-0.02), { eps: 0.5, selfSeam: 2 });
  add('cheek', [K(a(4, 3.4, 6.6), J(2.6, -6, 6.4), 3, 2.6), K(a(0.4, 3, 7.4), J(0, -4, 7), 3, 2.6, 2), K(a(4, 3.4, -6.6), J(2.6, -6, -6.4), 3, 2.6)], (q, n, v) => { const z = h.inv(q); return { R: SKIN, v: v * 0.7 + 0.04, cuts: CK, d: abs(mod(z[0] - z[1] * 0.3, 3.4) - 1.7) < 0.4 ? -1 : 0 }; }, { eps: 0.4 });
  const hairM = (T, dv = 0) => (q, n, v) => { const c = nearest(T, q), e = V.sub(q, c.a); return { R: HAIR, v: v * 0.9 + 0.1 + dv - (c.i % 2) * 0.12, cuts: CK, d: abs(mod(e[0] * 0.8 + e[2] * 0.9 + c.i, 3) - 1.5) < 0.4 ? -1 : 0 }; }, sw = p.hs;
  { const T = hang((i) => J([12, 10.4, 8, 5.4, 2.8, 11, 7][i], [-10, -10.6, -10.4, -9.8, -8.6, -10.4, -10.4][i], [1, 3.4, 5, 6.2, 7, -3, -5][i]), (i) => V.add(V.add(J([11.4, 10.4, 8.6, 6.4, 4, 10, 7][i], -12, [1, 3, 4.2, 5.2, 6.2, -2, -4][i]), dn, [13, 19, 15, 10, 5, 15, 12][i]), [-sw * 0.5, 0, 0]), 7, 2.7, 1, 2.2); add('beard', T, hairM(T, 0.02), { eps: 0.5, selfSeam: 1.4 }); }
  // what hair he has, from under the hat: down past his collar, thin
  { const g = [[-3, 11.6], [-6.4, 11], [-9.6, 9.4], [-12, 6.6], [-13, 3], [-13, -1.4], [-12.4, -5.4], [-9.6, -9.4], [-6.4, -11]], T = hang((i) => a(g[i][0], 12, g[i][1]), (i) => V.add(V.add(a(g[i][0] * 1.2 - 2, 1, g[i][1] * 1.14), dn, 20 + 9 * hash(i, 2)), [-sw * (0.8 + 0.3 * hash(i, 5)) - 2, 0, 0]), 9, 3.8, 1.5, 3); add('hair', T, hairM(T), { eps: 0.5, selfSeam: 1.6 }); }
  add('ear', [E(a(-1.4, 5, 10.8), [2.4, 4.6, 1.6])], sk(-0.04), { eps: 0.4 });
  if (p.hat) hat(add, h, mk); mk.head = a(0, 8); mk.eye = a(11, 8, 6); mk.mouth = a(12, -5); mk.crown = a(-4, p.hat ? 36 : 23); mk.neck = S.ch.at(8, BACK);
}

// ---------------------------------------------------------------- the spade: a crutch grip, a long haft bound in rag where his hands go, langets, a pointed blade
export function spade(add, O, d, E, N, mk = {}, dv = 0) {
  const at = (t, s = 0, n = 0) => V.add(V.add(V.add(O, d, t), E, s), N, n), fr = { F: d, U: E, N }, loc = (q) => { const e = V.sub(q, O); return [V.dot(e, d), V.dot(e, E), V.dot(e, N)]; };
  add('haft', [cone(at(-GRIP), at(NECK - 4), 2.9, 2.7, 0)], (q, n, v) => { const t = loc(q)[0]; if (t > -40 && t < -14) return { R: WRAP, v: v * 0.92 + dv, cuts: CK, d: mod(t + q[2] * 0.6, 4.6) < 1.2 ? -2 : 0 }; return { R: WOOD, v: v * 1.02 + dv + 0.08 + glint(n, 9) * 0.16, cuts: CL, d: mod(t * 0.19 + 0.2, 1) < 0.08 ? -1 : 0 }; }, { eps: 0.4 });
  add('crutch', [cone(at(-GRIP - 2, -10), at(-GRIP - 2, 10), 3.2, 3.2, 0), cone(at(-GRIP + 6), at(-GRIP), 3.6, 3.4, 1)], plain(WOOD, CL, dv + 0.1, 0.16), { eps: 0.4 });
  const wide = (t) => (t < NECK ? 0 : t < NECK + 4 ? 10 + (t - NECK) * 1.6 : t < NECK + 22 ? 16.4 - (t - NECK - 4) * 0.02 : 16 * Math.sqrt(max(0, 1 - ((t - NECK - 22) / (TIP - NECK - 22)) ** 1.7)));
  add('blade', [box(at((NECK + TIP) / 2, 0), [(TIP - NECK) / 2 + 1, 17.6, 2.1], fr, 0.8, 0)], (q, n, v) => { const [t, s, k] = loc(q), w = wide(t), rib = t < TIP - 14 && abs(s) < 2.6 * (1 - (t - NECK) / (TIP - NECK)) + 0.8, rs = noise(t * 0.13, s * 0.15, 21), dk = dv < -0.05 || v < 0.16 ? 1 : 0; void k; void n;
    if (t < NECK + 4.4) return { R: STEEL, v: 0, i: t < NECK + 1.4 ? 5 - dk : 2, fix: 1 }; if (w - abs(s) < 2.2 && t > NECK + 12) return { R: STEEL, v: 0, i: s < 0 ? 6 - dk : 2, fix: 1 }; if (rib) return { R: STEEL, v: 0, i: s < 0 ? 5 - dk : 1, fix: 1 };
    if (rs > 0.64 && t < NECK + 34) return { R: RUST, v: 0, i: rs > 0.74 ? 2 : 1, fix: 1 }; return { R: STEEL, v: 0, i: (s < 0 ? 4 : 3) - dk - (t < NECK + 9 ? 1 : 0), fix: 1 }; }, { eps: 0.4, keep: (x, y, z) => { const [t, s] = loc([x, y, z]); return abs(s) < wide(t) && !(t > 70 && abs(t - 76) < 1.6 && s < -11); } });
  add('socket', [cone(at(NECK - 20), at(NECK + 4), 3.6, 4.6, 0)], (q, n, v) => { const t = loc(q)[0]; return { R: STEEL, v: v * 0.8 + dv + glint(n, 14) * 0.3, cuts: CB, d: abs(t - NECK + 14) < 1 || abs(t - NECK + 4) < 1 ? -2 : 0 }; }, { eps: 0.4 });
  mk.tip = at(TIP); mk.blade = at((NECK + TIP) / 2); mk.crutch = at(-GRIP - 3);
}

// ---------------------------------------------------------------- all of him
export const STEP = stepUp([COAT, CAPE, HAT, SKIN, HAIR, SHIRT, WRAP, BOOT, BRASS, WAX, WOOD]);
export function build(p) {
  const S = solve(p), mk = {}, G = [], add = (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });
  trunk(S, add); legs(S, S.lF, true, add); legs(S, S.lN, false, add);
  // a hand shut on a haft that runs along d: the way its knuckles go, and its palm
  const hold = (a, d, far0) => { const x = V.cross(d, a.d), n0 = V.unit(V.len(x) < 0.2 ? [0, 0, 1] : x); let n = V.unit(V.cross(d, n0)); if (V.dot(n, a.d) < 0) n = V.mul(n, -1); let D = n; if (abs(d[2]) < 0.6) { const q = V.unit([-d[1], d[0], 0]); D = V.unit(V.add(V.mul(q, V.dot(q, a.d) < 0 ? -1 : 1), n, 0.35)); } const m = V.unit(V.cross(d, D)); return { D, N: (m[2] > 0) === far0 ? m : V.mul(m, -1) }; }, free = (d) => V.unit([d[0], -d[1], d[2]]), W2 = {};
  for (const [a, o, t, e, far0] of [['aN', 'oN', 'sN', p.eN, false], ['aF', 'oF', 'sF', p.eF, true]]) if (S[o]) { const h = hold(S[a], S[o].d, far0); W2[a] = h; S[a] = S.arm(S[t], V.add(V.add(S[o].at, h.D, -11), h.N, -4.5), e); }
  const hN = W2.aN, hF = W2.aF, DN = hN ? hN.D : p.dN && free(p.dN), DF = hF ? hF.D : p.dF && free(p.dF), NN = hN ? hN.N : p.pN ? free(p.pN) : V.unit([-0.4, 0.3, -1]), NF = hF ? hF.N : p.pF ? free(p.pF) : V.unit([-0.4, 0.3, 1]);
  S.capeT = capeOf(S); arms(S, S.aF, true, add, p.cF, NF, DF, !!hF); arms(S, S.aN, false, add, p.cN, NN, DN, !!hN); cape(S, add); head(S, add, mk);
  for (const [w, a, D, N, nm] of [[p.have, S.aN, DN || S.aN.d, NN, 'N'], [p.haveF, S.aF, DF || S.aF.d, NF, 'F']]) { if (!w) continue; const o = V.add(V.add(a.wr, D, 12), N, 4); if (w === 'bell') { const d = V.unit([sin(p.sw * rad), cos(p.sw * rad), 0.05]); bell(add, V.add(o, d, -4), d, 1.35, nm); mk.bell = V.add(o, d, 24); } if (w === 'hat') { const f = frameOf(V.add(o, D, 6), p.yaw, 20 + p.sw), g = { ...f, at: (x, u, r = 0) => f.at((x - 24) * HS, (u - 15) * HS, r * HS), inv: (q) => V.add(V.mul(f.inv(q), 1 / HS), [24, 15, 0]) }; hat(add, g, mk, nm); } }
  if (p.sp) spade(add, S.mid, S.u, S.BE, S.BN, mk);
  if (p.load) { const at = (t, s, n) => V.add(V.add(V.add(S.mid, S.u, t), S.BE, s), S.BN, n), fr = { F: S.u, U: S.BE, N: S.BN }; add('load', [ell(at(70, 0, 5), [20, 14, 8], fr, 0), ell(at(62, -5, 8), [9, 8, 7], fr, 5), ell(at(78, 4, 8), [9, 8, 6], fr, 5), ell(at(68, 6, 11), [6, 6, 5], fr, 4)], (q, n, v) => ({ R: DIRT, v: v + 0.1 + (noise(q[0] * 0.2, q[1] * 0.2, 4) - 0.5) * 0.3, cuts: CL })); }
  if (p.peg) pegged(add, V.add(S.mid, S.u, -GRIP - 2), p.yaw, mk);
  mk.hip = S.pel.at(0, 0); mk.chest = S.ch.at(8, 36); mk.hand = V.add(S.aN.wr, S.aN.d, 10); mk.handF = V.add(S.aF.wr, S.aF.d, 10); mk.footN = S.lN.an; mk.footF = S.lF.an; return { S, G, mk };
}
// his hat, hung on the top of the spade as it stands (o: its crutch)
export function pegged(add, o, yaw, mk) { const f = frameOf(V.add(o, [0, -1, 0], 2), yaw, 4), g = { ...f, at: (x, u, r = 0) => f.at((x + 2) * HS, (u - 24) * HS, r * HS), inv: (q) => V.add(V.mul(f.inv(q), 1 / HS), [-2, 24, 0]) }; hat(add, g, mk, 'P'); }
function crumbs(L, k = 130) { const { w, d } = L, seen = new Uint8Array(d.length), st = []; for (let i = 0; i < d.length; i++) { if (!d[i] || seen[i]) continue; const c = [i]; seen[i] = 1; st.push(i); while (st.length) { const j = st.pop(), x = j % w; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const q = j + dy * w + dx; if (q < 0 || q >= d.length || x + dx < 0 || x + dx >= w || seen[q] || !d[q]) continue; seen[q] = 1; c.push(q); st.push(q); } } if (c.length < k) for (const j of c) d[j] = 0; } }
// where the blade has been: broadest a third of the way back, frayed into three behind. Q: [x, height] ...
function sweep(L, Q, w0, from) {
  const n = Q.length - 1, at = (t) => { const f = min(n - 1e-6, max(0, t) * n), i = floor(f), u = f - i, a = Q[max(0, i - 1)], b = Q[i], c = Q[i + 1], d = Q[min(n, i + 2)]; return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
  const m = at(0.5), a0 = at(0), a1 = at(1), sg = (a1[0] - a0[0]) * (m[1] - a0[1]) - (a1[1] - a0[1]) * (m[0] - a0[0]) > 0 ? -1 : 1, TN = [STEEL[6], STEEL[5], STEEL[4]].map(num), ST = [[0.16, 0, 0.17], [0.52, 0.17, 0.2], [0.86, 0.08, 0.15]];
  for (let i = 0; i <= 2400; i++) { const t = i / 2400; if (t < from) continue; const [x, h] = at(t), [x2, h2] = at(min(1, t + 0.004)), [x3, h3] = at(t - 0.004), l = hypot(x2 - x3, h2 - h3) || 1, nx = (-(h2 - h3) / l) * sg, ny = ((x2 - x3) / l) * sg, g = (t - from) / (1 - from), w = w0 * (g < 0.66 ? 0.3 + 0.7 * sin((g / 0.66) * PI * 0.5) : max(0.12, cos(((g - 0.66) / 0.34) * PI * 0.47)));
    for (let s = 0; s <= w; s += 0.5) { const k = s / w; if (!ST.some(([c, a, r]) => abs(k - c) < r * min(1.15, (g - a) * 4.2) && g > a)) continue; const X = OX + round(x + nx * s), Y = OY - round(h + ny * s); if (X >= 0 && Y >= 0 && X < L.w && Y <= OY && !L.d[Y * L.w + X]) L.d[Y * L.w + X] = TN[k < 0.24 ? 0 : k < 0.6 ? 1 : 2]; } }
}
// the whole of him, SC as big: every mass drawn in toward his feet, and what it is made of asked for where it was
const small = (q) => (q.t === 1 ? { ...q, a: V.mul(q.a, SC), d: V.mul(q.d, SC), l2: q.l2 * SC * SC, ra: q.ra * SC, rb: q.rb * SC, k: q.k * SC, c: V.mul(q.c, SC), R: q.R * SC } : { ...q, c: V.mul(q.c, SC), ra: q.ra * SC, rb: q.rb * SC, rc: q.rc * SC, k: q.k * SC, R: q.R * SC, ...(q.t === 2 ? { e: q.e * SC } : {}) });
const shrink = (g) => ({ ...g, solids: g.solids.map(small), ...(g.holes ? { holes: g.holes.map(small) } : {}), mat: (q, n, v) => g.mat(V.mul(q, 1 / SC), n, v), ...(g.keep ? { keep: (x, y, z) => g.keep(x / SC, y / SC, z / SC) } : {}) });
const num = (c) => (typeof c === 'number' ? c : C(c)); export const KEEP = new Set([STEEL[6], STEEL[5], INKY[0], FLAME[4], HAIR[4]].map(num));
export function paint(p) {
  const { G, mk } = build(p), Q = new Pic().cast(G.map(shrink)); for (const k in mk) mk[k] = V.mul(mk[k], SC); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); if (!p.sunk) clipBelow(L, OY + 1); F.finish(); settle(L, KEEP); crumbs(L);
  if (p.smear) sweep(L, [...p.smear.slice(0, -1).map((q) => [q[0] * SC, q[1] * SC]), [mk.tip[0], -mk.tip[1]]], p.smw ?? 14, p.tail ?? 0.25);
  const dn = round((p.sunk || 0) * SC); if (dn) { for (let y = H - 1; y >= 0; y--) for (let x = 0; x < W; x++) L.d[y * W + x] = y >= dn && y <= OY ? L.d[(y - dn) * W + x] : 0; }
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [Math.round(q[0]), Math.round(q[1]) + dn]; return { layers: { body: L }, at };
}
void lerp;
