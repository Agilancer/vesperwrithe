// Duke Ormolu, made again: the figure (tools/art/bosses/dukesrow.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the richest man in Phobos, and the best fed. He keeps his garden for Velscour while the city goes hungry, and he clips it himself,
// because nobody else gets the hounds right. (Ormolu is gilt that is not gold.) A great belly in a gilt waistcoat, going before him like a prow;
// a plum coat stiff with lace, its skirts boned; silk stockings on a very good pair of calves, and he knows it; red heels; three chins on a fall
// of lace, a rouged cheek, a small wet mouth, a gilt half-mask; and over it all a full-bottomed periwig like a thunderhead. He stands as if he
// were being painted: one toe out, one hand on his hip, and the elbow stuck out. (His son has the elbow from him.)
// What he carries is the shears he clips his box with, as long as a man is tall, gilt at the bolts.
// At half his life the wig goes, and he pulls the shears in two.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs). Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. A part's own
// space is [f, u, r].
import { C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
import { bonehand } from './_warden.mjs';

export const W = 900, H = 600, OX = 430, OY = 540;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round } = Math;
const FD = PAL.FOES_DEAD_RAW, FG = PAL.FOES_GARRISON_RAW, PH = PAL.PHOBOS;
export const COAT = PAL.ARMS.plum, GILT = PAL.ENV.gold, BRASS = FG.brass, SKIN = FD.rosy, WIG = PAL.ARMS.ivory, LACE = FD.porcelain, STEEL = [...FG.steel], WOOD = PAL.ARMS.ebony, RED = PH.blood, ROUGE = FG.rose, INKY = FG.black, LINING = FG.rose, SILK = FD.porcelain;
const CP = [0.15, 0.34, 0.58, 0.83], CG = [0.13, 0.28, 0.46, 0.68, 0.9], CB = [0.12, 0.28, 0.46, 0.66, 0.85, 0.96], CK = [0.1, 0.24, 0.42, 0.62, 0.84], CW = [0.16, 0.36, 0.58, 0.82], CL = [0.08, 0.2, 0.36, 0.56, 0.8], CS = [0.1, 0.24, 0.42, 0.62, 0.8, 0.94], CE = [0.16, 0.38, 0.62, 0.84], CR = [0.14, 0.3, 0.5, 0.72, 0.9];

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw, lean, bend, twist; hy hd hr the head's turn, dip and roll; belly [forward, up]: how his belly has been thrown; breath
// fN fF: the feet [x, lift, z]; tN tF: toes turned out; kN kF: the foot tipped (toes down); knee: how far the knees are thrown out
// the shears (sh 1): H the rivet [x, height, z]; sa: which way the blades point (90 up); cs: that way swung to the eye; sr: turned round their own
// length; op: how far each blade stands off the middle. A hand on them: gN, gF [t, k]: t px down the handle of half k (1 or -1) from the rivet;
// else free: hN, hF [x, height, z]. two: the shears in two; bN bF [angle, swing]: the way the blade in that hand points (null: he has not got it)
// pl [x, z, angle]: a blade of the two stood in the turf before him
// eN eF: where the elbows go; cN cF: how far shut; pN dN: a palm, a hand's own way
// wig; ang: 1 angry, -1 in pain or fright; look: how far his eyes are open; jaw; puff: his cheeks; red: his face
// have: what is in the free hand (purse coin snuff hanky cup); sag: what hangs, dragged back; tug: the wig, hauled at from behind; wg: the wig's own swing; sw: the purse's
export const BASE = { hip: [-4, 86], yaw: 34, lean: -4, bend: -3, twist: 4, hy: -6, hd: -5, hr: 0, belly: [0, 0], breath: 0, fN: [20, 0, 15], fF: [-22, 0, -13], tN: 16, tF: -26, kN: 0, kF: 0, knee: 0.25,
  sh: 1, H: [-24, 176, -34], sa: 112, cs: 0, sr: 0, op: 1.2, gN: null, gF: [40, 1], hN: [-14, 104, 44], hF: null, eN: [-1, 0.1, 0.9], eF: [-0.2, -1, -0.8], cN: 0.5, cF: 1, pN: null, dN: [1, -0.3, -0.5], pF: null, dF: null,
  two: 0, bN: null, bF: null, pl: null, wig: 1, ang: 0.2, look: 0.7, jaw: 0, puff: 0, red: 0, have: null, haveF: null, purse: 1, ptN: 0, ptF: 0, chair: 0, sag: 0, tug: 0, wg: 0, sw: 0, ph: 0, fan: 0 };
export const P = (o) => ({ ...BASE, ...o });
const UPA = 44, FOA = 42, THI = 42, SHI = 40, HS = 1.26, AH = 14;
export const BLADE = 128, GRIP = 62;

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], p.zz || 0], p.yaw, p.lean * 0.5), ch = frameOf(pel.at(0, 10, 0), p.yaw + p.twist, p.lean + p.bend);
  const hf = frameOf(ch.at(7, 84, 0), p.yaw + p.twist + p.hy, p.lean * 0.6 + p.bend * 0.5 + p.hd, [0, 0, 0], p.hr), hd = { ...hf, at: (f, u, r = 0) => hf.at(f * HS, u * HS, r * HS), inv: (q) => V.mul(hf.inv(q), 1 / HS) };
  // the shears
  const a = p.sa * rad, s = p.cs * rad, u = [cos(a) * cos(s), -sin(a), cos(a) * sin(s)], hinge = [p.H[0], -p.H[1], p.H[2]];
  let n = V.add([0, 0, 1], u, -u[2]); if (V.len(n) < 0.1) n = [0, 1, 0]; n = V.unit(n); const m = V.unit(V.cross(u, n)), r = p.sr * rad, BN = V.add(V.mul(n, cos(r)), m, sin(r)), BE = V.unit(V.cross(u, BN));
  const bl = (k) => V.unit(V.add(V.mul(u, cos(p.op * rad)), BE, k * sin(p.op * rad))), on = (g) => { const d = V.mul(bl(g[1]), -1); return { at: V.add(hinge, d, g[0]), d }; };
  // the arms
  const b = p.breath * 0.7, sN = ch.at(-5, 62 + b, 31), sF = ch.at(-5, 62 + b, -31), arm = (top, w, e) => { const k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)) }; }, hw = (h) => [h[0], -h[1], h[2]];
  const oN = p.gN && p.sh && !p.two && on(p.gN), oF = p.gF && p.sh && !p.two && on(p.gF), aN = arm(sN, oN ? oN.at : hw(p.hN || BASE.hN), p.eN), aF = arm(sF, oF ? oF.at : hw(p.hF || [40, 110, -34]), p.eF);
  const leg = (f, s, t, k) => { const top = pel.at(0, -3, s * 13), an = [f[0], -(AH + f[1]), f[2]], q = ik3(top, an, THI, SHI, [1, 0.1, s * p.knee]); return { top, kn: q.mid, an: q.end, fr: frameOf(q.end, p.yaw + t, k) }; };
  return { p, pel, ch, hd, arm, sN, sF, aN, aF, oN, oF, u, BN, BE, hinge, bl, lN: leg(p.fN, 1, p.tN, p.kN), lF: leg(p.fF, -1, p.tF, p.kF) };
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k, mod = (a, b) => ((a % b) + b) % b;
export const plain = (R, cuts, dv = 0, sp = 0) => (q, n, v) => ({ R, v: v + dv + (sp ? glint(n, 22) * sp : 0), cuts });
export const gilt = (dv = 0) => (q, n, v) => ({ R: BRASS, v: v * 0.88 + dv + 0.06 + glint(n, 12) * 0.36, cuts: CB });
const velvet = (dv = 0, sd = 1) => (q, n, v) => { const g = noise(q[0] * 0.06 + q[2] * 0.05, q[1] * 0.05, sd); return { R: COAT, v: v * 1.02 + dv + (g - 0.5) * 0.1, cuts: CP }; };
const hang = (A, B, n, r0, r1, k = 5) => Array.from({ length: n }, (_, i) => { const c = cone(A(i), B(i), typeof r0 === 'function' ? r0(i) : r0, typeof r1 === 'function' ? r1(i) : r1, k); c.i = i; return c; });
const nearest = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; };
const along = (c, q) => V.dot(V.sub(q, c.a), c.d) / c.l2;
export const ringOf = (o, A, B, r, w, n = 18, r2 = r) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r2 * sin(g)); return cone(q(a), q(b), w, w, 0); });
const fat = (q, d) => (q.t === 0 ? { ...q, ra: q.ra + d, rb: q.rb + d, rc: q.rc + d, R: q.R + d } : { ...q, ra: q.ra + d, rb: q.rb + d, R: q.R + d });

// ---------------------------------------------------------------- the trunk of him: the waistcoat, and the coat standing open over it
function trunk(S, add) {
  const { ch, pel, p } = S, b = p.breath, c = (f, u, r = 0) => ch.at(f, u, r), [bx, by] = p.belly, G = [ell(c(17 + bx * 0.6, 17 + by, 0), [35 + b + bx * 0.4, 30, 36 + b * 0.6], ch, 0), ell(c(2, 48 + by * 0.3), [22 + b, 27, 28 + b], ch, 18), ell(c(-3, 8), [26, 20, 29], ch, 12), cone(c(-7, 62, -18), c(-7, 62, 18), 14, 14, 10)];
  const open = (u) => (u > 58 ? 7 : u > 18 ? 7 + 20 * sin(((58 - u) / 40) * PI / 2) : 27 - (18 - u) * 0.12);
  // satin with a fine stripe in it, cut double: the stripes go round him as a barrel's staves do, and the garnet buttons pull
  add('vest', G, (q, n, v) => { const [f, u, r] = ch.inv(q), y = u - by, g = Math.atan2(r, f + 4) / rad, row = (abs(g - 2) - 15) * 0.78, k = mod(y, 11) - 5.5;
    if (u > -10 && u < 56) { const m = hypot(k, row); if (m < 2.7) return { R: RED, v: 0, i: k > 0.4 && row > -1.4 ? 5 : k < -1.4 ? 2 : 3, fix: 1 }; if (m < 3.8) return { R: GILT, v: v - 0.42, cuts: CG }; if (abs(k) < 0.7 && abs(row) < 9 && y > 0 && y < 42) return { R: GILT, v: v * 0.86 + 0.06, cuts: CG, d: -1 }; }
    return { R: GILT, v: v * 0.9 + 0.13 + glint(n, 7) * 0.2, cuts: CG, d: mod(g + 1, 10) < 1.7 ? -1 : 0 }; });
  const w = velvet(0, 4), CTS = G.map((q) => fat(q, 3)), star = c(0, 0);
  add('coat', CTS, (q, n, v) => { const [f, u, r] = ch.inv(q), e = abs(r) - open(u); void star;
    if (f > -4 && e < 4) return { ...gilt(0.02)(q, n, v), d: e > 3 ? -2 : abs(e - 1.8) < 0.6 ? -1 : 0 };                                    // lace down both fronts
    if (f > -8 && e < 17 - (u > 40 ? 6 : 0) && u > 4 && u < 60) { const k = mod(u, 11.4) - 5.7; if (abs(k) < 1.5) return { ...gilt(0)(q, n, v), d: k < -0.7 ? -2 : 0 }; }   // frogs
    if (abs(f + 13 + (u - 40) * 0.12) < 0.9 && u < 56) return { ...w(q, n, v), d: -1 };                                                       // the side seam
    return w(q, n, v); }, { keep: (x, y, z) => { const [f, u, r] = ch.inv([x, y, z]); return !(f > 0 && abs(r) < open(u)) && u < 78; }, selfSeam: 3 });
  skirts(S, add);
  // the badge: his falcon stooping, garnet and gilt. (He bought it.)
  { const o = c(24 + bx * 0.3 + b * 0.8, 37 + by * 0.6, 31 + b * 0.8), N = V.unit(V.add(V.add(V.mul(ch.N, 1), ch.F, 0.55), ch.U, 0.3)), X = V.unit(V.cross(N, ch.U)), Y = V.unit(V.cross(X, N)), sg = X[0] > 0 ? 1 : -1; add('badge', [ell(o, [8.6, 9.6, 2.6], { F: X, U: Y, N }, 0)], (q, n, v) => { const e = V.sub(q, o), x = V.dot(e, X) * sg, y = V.dot(e, Y), m = hypot(x * 1.1, y); if (m > 6.6) return { ...gilt(0.16)(q, n, v), d: m < 7.4 ? -2 : 0 }; const bird = (abs(x) < 1.3 && y > -5.4 && y < 3) || (y > -1 - abs(x) * 0.1 && y < 3.6 && abs(abs(x) - (y + 1.4) * 0.95) < 1.5); return { R: bird ? GILT : RED, v: 0, i: bird ? 4 : 2, fix: 1 }; }, { eps: 0.5 }); }
  // the fall of lace at his throat, and the chins that rest on it
  const T = []; for (const [f, u, wd, h] of [[19, 66, 6, 6], [23, 57, 8.4, 7], [27, 47, 9.6, 8]]) for (let i = 0; i < 5; i++) { const k = (i - 2) / 2; const q = cone(c(f - 3 * k * k, u + 3, k * wd * 0.7), c(f + 2 - 4 * k * k + p.sag * -0.04, u - h + 2 * k * k, k * wd), 2.2, 3.2, 1.6); q.i = i; T.push(q); }
  add('jabot', T, (q, n, v) => { const t = nearest(T, q), k = along(t, q); return { R: LACE, v: v * 0.9 + 0.16, cuts: CL, d: k > 0.86 && mod(q[0] + q[1], 3) < 1.2 ? -2 : t.i % 2 ? 0 : k < 0.2 ? -1 : 0 }; }, { eps: 0.5, selfSeam: 1.4 });
  if (p.purse) { const o = pel.at(22, 4, 37), g = p.sw * rad, d = V.unit([sin(g), cos(g), 0.1]), e = V.add(o, d, 15), fr = { F: pel.F, U: V.mul(d, -1), N: pel.N }; add('pursecord', [cone(o, V.add(o, d, 7), 1.1, 1.1, 0)], gilt(0.06), { eps: 0.3 }); add('purse', [ell(V.add(e, d, 6), [9, 9.4, 8.4], fr, 0), cone(V.add(e, d, -2), V.add(e, d, 2), 4, 6, 5), cone(V.add(e, d, -5), V.add(e, d, -2), 5.4, 2.6, 0)], (q, n, v) => { const t = V.dot(V.sub(q, e), d); return abs(t + 2.4) < 1.3 ? gilt(0.1)(q, n, v) : { R: RED, v: v + 0.05, cuts: CR, d: abs(mod(Math.atan2(q[0] - e[0], q[2] - e[2]) * 3, 1) - 0.5) < 0.14 ? -1 : 0 }; }, { eps: 0.5 }); }
}
// the skirts of the coat, boned out like a bell, and the waistcoat's own under them where the coat stands open
function skirts(S, add) {
  const { pel, p } = S, N = 17, A0 = 30, ang = (i) => (A0 + ((360 - 2 * A0) * i) / (N - 1)) * rad, L = 43, O = pel.at(0, 0), F = [cos(p.yaw * rad), 0, sin(p.yaw * rad)], R = [-F[2], 0, F[0]], w = velvet(0, 7), floorY = -3;
  const top = (i, k = 1) => { const a = ang(i); return pel.at(cos(a) * 26 * k + 2, 11, sin(a) * 29 * k); }, foot = (a, out, len) => { const f = cos(a), r = sin(a), bk = clamp(0.5 - f * 0.6), o = 1 + p.fan * 0.4; return [O[0] + F[0] * (f * 44 + 2) * out * o + R[0] * r * 48 * out * o - p.sag * (0.6 + 0.7 * bk), min(floorY, O[1] + len - p.fan * 12 - 2 * bk), O[2] + F[2] * (f * 44 + 2) * out * o + R[2] * r * 48 * out * o]; };
  // a knee coming forward takes the cloth with it: a pleat in its way is pushed out in front of it, and its hem comes up a little
  const over = (A, B, a, m) => { const D = V.add(V.mul(F, cos(a)), R, sin(a)); let go = 0; for (const l of [S.lN, S.lF]) { const k = l.kn[1] > B[1] ? V.mix(l.top, l.kn, (B[1] - l.top[1]) / (l.kn[1] - l.top[1])) : l.kn, t = clamp((k[1] - A[1]) / (B[1] - A[1]), 0.45, 1); go = max(go, (V.dot(V.sub(k, V.mix(A, B, t)), D) + m) / t); } return min(go, 40); }, D = (a) => V.add(V.mul(F, cos(a)), R, sin(a));
  // (and its neighbours with it, less and less: a hem is one line, whatever is under it)
  const drape = (A, B, a, m, n) => { const g = B.map((b, i) => max(0, over(A[i], b, a(i), m(i)))); for (let k = 0; k < 4; k++) for (let i = 0; i < n; i++) g[i] = max(g[i], 0.48 * ((g[i - 1] ?? g[i]) + (g[i + 1] ?? g[i]))); return B.map((b, i) => (g[i] > 0 ? V.add(V.add(b, D(a(i)), g[i]), [0, -1, 0], g[i] * 0.16) : b)); };
  const odd = (i) => (i % 2 ? 1 : 0), is = Array.from({ length: N }, (_, i) => i), A1 = is.map((i) => top(i)), B1 = drape(A1, is.map((i) => foot(ang(i), 1 - odd(i) * 0.13, L)), ang, (i) => 7 - odd(i) * 4, N), T = hang((i) => A1[i], (i) => B1[i], N, 6.4, 8.4, 6), down = (c, q) => (q[1] - c.a[1]) / c.d[1];
  add('skirt', T, (q, n, v) => { const c0 = nearest(T, q), t = down(c0, q), d = V.sub(q, V.mix(O, [O[0] - p.sag * 0.7, O[1] + L, O[2]], clamp(t))), rr = V.dot(d, R), ff = V.dot(d, F), g = Math.atan2(rr, ff) / rad; if (V.dot(n, d) < -3) return { R: LINING, v: v * 0.6, cuts: CR, d: -1 };
    if (t > 0.94) return { ...gilt(0.02)(q, n, v), d: t > 1.03 ? -1 : 0 }; if (t > 0.9) return { ...w(q, n, v), d: -2 }; if (c0.i === 0 || c0.i === N - 1) return { ...gilt(-0.02)(q, n, v) };
    // the pocket: a flap with three buttons
    if (abs(abs(g) - 68) < 21 && t > 0.24 && t < 0.52) { const x = (abs(g) - 68) / 21, y = (t - 0.24) / 0.28, sc = 0.72 + 0.2 * abs(sin(x * PI * 1.5)); if (y < sc) return y > sc - 0.2 || abs(x) > 0.86 || y < 0.14 ? gilt(0.05)(q, n, v) : { ...w(q, n, v), d: 0 }; if (y < sc + 0.14) return { ...w(q, n, v), d: -2 }; }
    return { ...w(q, n, v - odd(c0.i) * 0.1) }; }, { selfSeam: 3, keep: (x, y, z) => down(nearest(T, [x, y, z]), [x, y, z]) < 1.05 });
  // the waistcoat's: three deep folds of it, and a hem that dips in the middle
  const NV = 13, av = (i) => (-46 + (92 / (NV - 1)) * i) * rad, dp = (i) => 0.5 - 0.5 * cos(((i - 6) / 4) * 2 * PI), iv = Array.from({ length: NV }, (_, i) => i), A2 = iv.map((i) => pel.at(cos(av(i)) * 30, 8, sin(av(i)) * 30)), B2 = drape(A2, iv.map((i) => foot(av(i), 0.84 - dp(i) * 0.13, 29.5 + 3.5 * cos(av(i) * 1.7))), av, (i) => 8 - dp(i) * 4, NV), T2 = hang((i) => A2[i], (i) => B2[i], NV, 5, 6.6, 6);
  add('vestskirt', T2, (q, n, v) => { const c0 = nearest(T2, q), t = down(c0, q); return t > 0.88 ? { ...gilt(0.04)(q, n, v - dp(c0.i) * 0.08), d: t < 0.94 ? -2 : 0 } : { R: GILT, v: v * 0.94 - dp(c0.i) * 0.2 * min(1, 0.3 + t), cuts: CG }; }, { selfSeam: 3, keep: (x, y, z) => down(nearest(T2, [x, y, z]), [x, y, z]) < 1.06 });
}

// ---------------------------------------------------------------- the legs: a very good calf, and it knows
function legs(S, l, far, add) {
  const nm = far ? 'F' : 'N', dv = far ? -0.12 : 0, d1 = V.unit(V.sub(l.kn, l.top)), d2 = V.unit(V.sub(l.an, l.kn)), back = V.unit(V.cross(V.cross(d2, l.fr.F), d2)), at = (t, b = 0) => V.add(V.add(l.kn, d2, t), back, -b), fr = l.fr;
  add('breech' + nm, [cone(l.top, V.add(l.kn, d1, -3), 15, 11, 0), ell(l.kn, [10, 10, 10], fr, 5)], (q, n, v) => ({ ...velvet(dv - 0.08, 9)(q, n, v) }));
  add('stock' + nm, [cone(at(2), at(12, 1.4), 8.6, 9.8, 0), cone(at(12, 1.6), at(26, 0.6), 9.8, 6.4, 3), cone(at(26, 0.4), at(SHI - 2), 6.2, 4.9, 3)], (q, n, v) => { const t = V.dot(V.sub(q, l.kn), d2); return { R: SILK, v: v * 0.94 + dv + 0.1, cuts: CL, d: abs(V.dot(V.sub(q, l.kn), fr.N)) < 0.7 && t > 24 ? -1 : 0 }; });
  add('garter' + nm, [...ringOf(at(1), V.unit(V.cross(d2, [0, 0, 1])), V.unit(V.cross(d2, V.unit(V.cross(d2, [0, 0, 1])))), 8.8, 2, 14)], gilt(dv + 0.04), { eps: 0.4 });
  { const o = V.add(at(1), fr.N, far ? -9 : 9.6), y = V.unit(V.add(fr.F, d2, -V.dot(fr.F, d2))); add('bow' + nm, [ell(V.add(o, y, 4.4), [4, 2.6, 2], { F: y, U: V.mul(d2, -1), N: fr.N }, 0), ell(V.add(o, y, -4.4), [4, 2.6, 2], { F: y, U: V.mul(d2, -1), N: fr.N }, 0), cone(o, V.add(V.add(o, d2, 8), y, 3), 1.6, 1.9, 1), cone(o, V.add(V.add(o, d2, 8), y, -3), 1.6, 1.9, 1)], gilt(dv + 0.12), { eps: 0.4 }); }
  // the shoe: black, a red heel, a buckle with stones in it
  const a = (f, u, r = 0) => fr.at(f, u, r); add('heel' + nm, [cone(a(-6.4, -8), a(-6.6, -11.4), 4, 3, 0)], (q, n, v) => ({ R: RED, v: v + 0.16 + dv, cuts: CR }), { eps: 0.4, keep: (x, y, z) => fr.inv([x, y, z])[1] > -14 }); add('shoe' + nm, [ell(a(-3, -4.6), [8, 5.4, 5.4], fr, 0), cone(a(0, -7), a(11, -9.4), 5, 4.2, 5), ell(a(14, -10.2), [6, 3.4, 5], fr, 4), ell(a(5, -2.4), [2, 5, 4.2], fr, 2)], (q, n, v) => { const u = fr.inv(q)[1]; return { R: INKY, v: v * 0.92 + dv + 0.06 + glint(n, 16) * 0.4, cuts: CS, d: u < -12.4 ? -1 : 0 }; }, { eps: 0.5, keep: (x, y, z) => fr.inv([x, y, z])[1] > -13.8 });
  add('buckle' + nm, [box(a(6.6, -3.2), [2, 3.4, 4], fr, 1, 0)], (q, n, v) => { const [, u, r] = fr.inv(q); return hypot(u + 3.2, r) < 1.5 ? { R: INKY, v: 0, i: 1, fix: 1 } : gilt(dv + 0.14)(q, n, v); }, { eps: 0.4 });
}

// ---------------------------------------------------------------- the arms: a tight sleeve, a cuff you could keep a chicken in, lace, and a plump hand with rings on it
function arms(S, a, far, add, c, N, dirH, on) {
  const nm = far ? 'F' : 'N', dv = far ? -0.12 : 0, k = far ? 0.96 : 1, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, bs = V.unit(V.sub(d1, d2)), w = velvet(dv, far ? 5 : 6);
  add('sleeve' + nm, [ell(a.top, [14 * k, 14 * k, 14 * k], S.ch, 0), cone(V.add(a.top, d1, 3), a.el, 13 * k, 11.6 * k, 5), cone(a.el, V.add(a.el, d2, FOA * 0.4), 11.4 * k, 11 * k, 4)], (q, n, v) => { const e = V.sub(q, a.el), t = V.dot(e, d2), s = V.dot(e, bs), t1 = V.dot(V.sub(q, a.top), d1); if (abs(t1 - 6) < 1 && t1 < 12) return { ...w(q, n, v), d: -1 }; return { ...w(q, n, v + ([-9, 3].some((j) => t > j + 1 && t < j + 5 && s < 3) ? 0.08 : 0)), d: [-9, 3, 11].some((j) => abs(t - j - s * 0.2) < 1.1 && s < 4) ? -1 : 0 }; });
  const o = V.add(a.el, d2, FOA * 0.42), e = V.add(a.el, d2, FOA * 0.84), ax = V.unit(V.cross(d2, abs(d2[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), ay = V.unit(V.cross(ax, d2)), cf = { F: d2, U: ay, N: ax }, loc = (q) => { const z = V.sub(q, a.el); return [V.dot(z, d2), Math.atan2(V.dot(z, ax), V.dot(z, ay))]; };
  add('cuff' + nm, [cone(o, e, 14.6 * k, 16.4 * k, 0)], (q, n, v) => { const [t, g] = loc(q), x = t - FOA * 0.42; if (V.dot(n, d2) > 0.8) return { R: LINING, v: v * 0.6, cuts: CR, d: -1 }; if (x < 2.6 || x > FOA * 0.42 - 2.4) return { ...gilt(dv)(q, n, v), d: x < 0 || x > FOA * 0.42 + 1 ? -1 : 0 }; if (x < 3.8 || x > FOA * 0.42 - 3.6) return { ...w(q, n, v), d: -2 }; const m = mod(g * 1.9, 1) - 0.5; if (hypot(m * 8, x - 9) < 2.4) return gilt(dv + 0.12)(q, n, v); if (hypot(m * 8, x - 9) < 3.6) return { ...w(q, n, v), d: -1 }; return w(q, n, v + 0.05); }, { keep: (X, Y, Z) => { const t = V.dot(V.sub([X, Y, Z], a.el), d2); return t > FOA * 0.38 && t < FOA * 0.9; } });
  const R = 11, LC = Array.from({ length: 12 }, (_, i) => { const g = (i / 12) * 2 * PI, r = V.add(V.mul(ax, cos(g)), ay, sin(g)), s = V.add(V.add(a.el, d2, FOA * 0.76), r, 6 * k), z = V.add(V.add(V.add(a.el, d2, FOA * 0.98 + (i % 2) * 2), r, R * k), [0, 1, 0], 3); const q = cone(s, z, 3, 3.6 * k, 2); q.i = i; return q; });
  add('lace' + nm, LC, (q, n, v) => { const t = nearest(LC, q), m = along(t, q); return { R: LACE, v: v * 0.88 + dv + 0.17, cuts: CL, d: (t.i % 2 ? 0 : -1) - (m > 0.9 && mod(q[0] * 0.9 + q[1] * 0.7, 3) < 1.1 ? 1 : 0) }; }, { eps: 0.5, selfSeam: 1.4 });
  void cf; const D = dirH || V.unit(V.add(d2, N, 0.16)), Nn = V.unit(V.add(N, D, -V.dot(N, D))), HN = bonehand(V.add(a.wr, D, on ? 0 : c > 0.8 ? -4 : 1), D, Nn, c, 1.42 * k, 1.8), sk = (q, n, v) => ({ R: SKIN, v: max(0.27, v * 0.86 + dv * 0.8 + 0.18), cuts: CK });
  if (S.p[far ? 'ptF' : 'ptN']) { const X = V.unit(V.cross(D, Nn)), h = 1.42 * k, b0 = V.add(V.add(V.add(a.wr, D, (c > 0.8 ? -4 : 1) + 9.6 * h), X, 4.6 * h * (far ? 1 : -1)), Nn, 0.4), t = V.unit(V.add(D, Nn, 0.12)); HN.push(cone(b0, V.add(b0, t, 9 * h), 2.1, 1.9, 0), cone(V.add(b0, t, 9 * h), V.add(V.add(b0, t, 16 * h), Nn, 1), 1.9, 1.5, 0)); }
  add('hand' + nm, HN, sk, { eps: 0.4, selfSeam: 0.9, ao: 0.6 });
}

// ---------------------------------------------------------------- the wig: curl on curl, two horns of it over the brow, and three great falls
// a: a place on his head; sh: a place on his chest (what the falls lie on); wg: swung; o.mat to repaint it
export function periwig(add, a, sh, k, wg = 0, name = 'wig') {
  const T = [], put = (q, i) => { q.i = i; T.push(q); }, roll = (c, d, L, r, i) => put(cone(V.add(c, d, -L), V.add(c, d, L), r * k, r * k, 0.8), i);
  // the body of it, in rows of rolled curls: how wide it is at each height (u), and how much of the front of it is left for his face
  const rows = [[46, 4, 8.4, 0, 5], [38, 9.4, 12.4, 0, 7], [29, 13, 15.4, 0, 9], [20, 14, 18, 52, 7], [11, 12.6, 19.4, 76, 6], [2, 12, 19.6, 84, 6]]; let id = 0;
  rows.forEach(([u, rf, rr, gap, n], j) => { for (let i = 0; i < n; i++) { const g = (gap ? gap + ((360 - 2 * gap) * i) / (n - 1) : ((i + (j % 2) * 0.5) / n) * 360) * rad, horn = gap ? 0 : -3.2 * cos(2 * g) * (u > 42 ? 2 : 1.1), c = a(cos(g) * rf - 4 - wg * 0.02 * (u - 10), u + horn, sin(g) * rr), e = a(cos(g + 0.16) * rf - 4 - wg * 0.02 * (u - 10), u + horn, sin(g + 0.16) * rr); roll(c, V.unit(V.sub(e, c)), (2.6 + hash(i, j) * 1.4) * k, 6 + hash(i, j, 3) * 1.4, id++); } });
  const core = [ell(a(-4, 24), [12 * k, 21 * k, 12.6 * k], { F: V.unit(V.sub(a(1, 0), a(0, 0))), U: V.unit(V.sub(a(0, 1), a(0, 0))), N: V.unit(V.sub(a(0, 0, 1), a(0, 0))) }, 0), ell(a(-7, 6), [12 * k, 14 * k, 15 * k], { F: V.unit(V.sub(a(1, 0), a(0, 0))), U: V.unit(V.sub(a(0, 1), a(0, 0))), N: V.unit(V.sub(a(0, 0, 1), a(0, 0))) }, 0)];
  // the falls: one over each shoulder to the front of him, and the great one down his back; ringlets hang off the ends
  const fall = (A, B, r0, r1, n, sw) => { for (let i = 0; i < n; i++) { const t = (i + 0.3) / n, q = V.mix(A, B, t), d = V.unit(V.sub(B, A)), side = V.unit(V.cross(d, [0, 0, 1])), s = i % 2 ? 1 : -1, r = lerp(r0, r1, t); roll(V.add(V.add(q, side, s * r * 0.42), [sw * wg * 0.05 * t * t * 8, 0, 0]), V.unit(V.add(side, d, 0.5 * s)), r * 0.42 * k, r * 0.62, id++); } };
  for (const s of [1, -1]) { fall(a(-1, 2, s * 17), sh(13, 46, s * 24), 9, 7, 7, 1); fall(a(-6, -2, s * 18), sh(-3, 50, s * 27), 10, 8, 6, 1); fall(a(-14, 0, s * 12), sh(-20, 40, s * 15), 11, 8.4, 8, 1.2); } fall(a(-18, 2, 0), sh(-26, 36, 0), 11, 8.4, 8, 1.2);
  add(name, [...core, ...T], (q, n, v) => { const t = nearest(T, q), e = V.sub(q, t.c), d = V.unit(t.d), x = V.dot(e, d), y = V.cross(d, [0, 0, 1]), g = Math.atan2(V.dot(e, y), e[2] - d[2] * x), st = mod(g * 1.6 + x * 0.34 + t.i * 0.37, 1); return { R: WIG, v: v * 1.02 + 0.03 + (hash(t.i, 5) - 0.5) * 0.08, cuts: CW, d: k < 0.8 ? (V.dot(e, [0, 1, 0]) > t.ra * 0.42 ? -1 : 0) : st < 0.15 ? -1 : 0 }; }, { eps: 0.6, selfSeam: k < 0.8 ? 1.2 : 1.7, ao: 1 });
}

// ---------------------------------------------------------------- the head
function head(S, add, mk) {
  const h = S.hd, p = S.p, a = (f, u, r = 0) => h.at(f, u, r), E = (c, r, k = 0, fr = h) => ell(c, r.map((q) => q * HS), fr, k * HS), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS), pf = p.puff, br = p.ang;
  const skin = (q, n, v) => { const [f, u, r] = h.inv(q), ck = hypot((abs(r) - 8) / 4.6, (u - 0.6) / 3.8); if (f > 1 && ck < 1) return { R: ROUGE, v: v * 0.7 + 0.32, cuts: [0.1, 0.2, 0.4, 0.62, 0.84], d: 0 }; return { R: SKIN, v: v * 0.94 + 0.09 - p.red * 0.16, cuts: CK }; };
  // the chins
  add('chins', [ell(S.ch.at(9, 77), [15, 8, 15], S.ch, 0), E(a(5.6, -10), [11, 5, 11.4], 2.4), E(a(7.4, -5.6), [8.4, 4.6, 8.4], 2)], (q, n, v) => skin(q, n, v), { selfSeam: 2 });
  add('face', [E(a(-1, 8), [13.6, 14.6, 12]), E(a(5.6, 0.4, 6.6), [7 + pf * 1.6, 6 + pf, 6 + pf * 2.6], 4), E(a(5.6, 0.4, -6.6), [7 + pf * 1.6, 6 + pf, 6 + pf * 2.6], 4), E(a(9, -4.4 - p.jaw * 0.12), [4.8, 3.6, 4.6], 3)], skin);
  add('nose', [K(a(12, 7), a(17.6, 3.6, 0.2), 1.9, 2.5, 0), E(a(17.4, 4, 0.2), [2.9, 2.6, 3], 1.6)], (q, n, v) => ({ ...skin(q, n, v + 0.04), R: SKIN }), { eps: 0.4 });
  // a small wet mouth
  { const o = p.jaw / 24; add('mouth', [E(a(12.6, -1.6 - o * 1.4), [2, 1.4 + o * 2.4, 2.8])], (q) => { const u = h.inv(q)[1]; return o > 0.25 && abs(u + 1.6 + o * 1.4) < o * 2.2 ? { R: RED, v: 0, i: 0, fix: 1 } : { R: RED, v: 0, i: u > -1.7 - o ? 3 : 4, fix: 1 }; }, { eps: 0.3, noShadow: true }); }
  // the half-mask: gilt, winged up at the corners; and what looks out of it
  const eye = (r) => { let b = 9; for (const s of [5.4, -5]) { const x = (r[2] - s) / 3.3, y = (r[1] - 7.4) / (2.3 * max(0.2, p.look)); b = min(b, x * x + y * y); } return b; };
  add('mask', [E(a(1, 8.4), [14.6, 7.6, 13.4]), K(a(13, 7), a(15.4, 6.4), 2.8, 2.6, 2), ...[1, -1].flatMap((s) => [K(a(7, 11, s * 11.6), a(2, 18, s * 15.4), 3, 0.8, 2)])], (q, n, v) => { const z = h.inv(q), m = eye(z); if (z[0] > 3) { if (m < 1 && abs(z[2] - (z[2] > 0 ? 5.9 : -4.4)) < 1.2) return { R: INKY, v: 0, i: 0, fix: 1 }; if (m < 1) return { R: LACE, v: 0, i: p.red > 0.5 ? 3 : 4, fix: 1 }; if (m < 2.2 && z[1] > 7) return { R: INKY, v: 0, i: 0, fix: 1 }; } const g = Math.atan2(z[1] - 8, abs(z[2]) - 5); return { ...gilt(0.14)(q, n, v), d: mod(g * 3, 1) < 0.16 && m > 5 ? -1 : 0 }; }, { eps: 0.5, keep: (x, y, z) => { const [f, u, r] = h.inv([x, y, z]); return f > -2 && u > 3.6 + (abs(r) < 3 ? 1 : 0) - abs(r) * 0.06 && u < 13 + abs(r) * 0.45; } });
  // his brows, painted on over the top of it
  for (const s of [1, -1]) add('brow' + s, [K(a(14.4, 13.4 - br * 2, s * 2), a(10.6, 14 + br * 2.4, s * 10), 1.5, 1)], () => ({ R: p.wig ? PAL.ARMS.horn : PAL.ARMS.horn, v: 0, i: 1, fix: 1 }), { eps: 0.3, noShadow: true });
  add('spot', [E(a(8.6, -4.6, 9.4), [1.3, 1.3, 1.3])], () => ({ R: INKY, v: 0, i: 0, fix: 1 }), { eps: 0.3, noShadow: true });
  if (p.wig) periwig(add, p.tug ? (f, u, r = 0) => a(f - p.tug * (0.5 + u * 0.022), u + p.tug * 0.3, r) : a, (f, u, r) => S.ch.at(f, u, r), HS, p.wg);
  else {
    add('pate', [E(a(-3, 11.6), [13.8, 13.4, 12.6])], (q, n, v) => { const [f, u, r] = h.inv(q); void f; void r; return { R: SKIN, v: v * 0.94 + 0.09 + glint(n, 26) * 0.4 - p.red * 0.12, cuts: CK, d: abs(u - 12 + r * 0.02) < 0.6 && f < 4 ? -1 : 0 }; });
    for (const s of [1, -1]) add('ear' + s, [E(a(-3, 4, s * 13), [3.6, 5.6, 2])], (q, n, v) => ({ R: SKIN, v: v * 0.9, cuts: CK, d: hypot(h.inv(q)[0] + 3, h.inv(q)[1] - 4) < 2 ? -2 : 0 }), { eps: 0.4 });
    // all the hair he has of his own: one curl of it, with a ribbon
    const T = []; for (let i = 0; i < 9; i++) { const g = i * 0.72, r = 5.4 - i * 0.42, q = (j) => { const gg = j * 0.72, rr = 5.4 - j * 0.42; return a(-2 + sin(gg) * rr - p.wg * 0.06, 28 + 4 - cos(gg) * rr + 1, 0); }; void g; void r; T.push(K(q(i), q(i + 1), 1.5 - i * 0.08, 1.4 - i * 0.08)); } add('curl', [K(a(-2, 23), a(-2, 27.4), 1.6, 1.5), ...T], plain(PAL.ARMS.horn, CE, 0.16), { eps: 0.4 });
  }
  mk.crown = a(-3 - p.tug * 1.6, p.wig ? 50 : 26); mk.face = a(13, 2); mk.mouth = a(15, -2); mk.neck = S.ch.at(8, 74); mk.head = a(0, 8); mk.eye = a(13, 8, 5.4);
}

// ---------------------------------------------------------------- the shears
// one half of them: O the rivet, d the way its blade goes, E the way its edge looks, N out of the plane of them
export function half(add, nm, O, d, E, N, dv = 0, o = {}) {
  const at = (t, s = 0, n = 0) => V.add(V.add(V.add(O, d, t), E, s), N, n), fr = { F: d, U: E, N }, loc = (q) => { const e = V.sub(q, O); return [V.dot(e, d), V.dot(e, E), V.dot(e, N)]; };
  add('blade' + nm, [ell(at(BLADE * 0.5 + 1, -1.6), [BLADE * 0.5, 9.6, 2.3], fr, 0), ell(at(26, -1.6), [30, 7.4, 2.8], fr, 3)], (q, n, v) => { const [t, s] = loc(q); void n; const w = 9.6 * Math.sqrt(max(0, 1 - ((t - BLADE * 0.5 - 1) / (BLADE * 0.5)) ** 2)); if (s > w * 0.5 - 2.4) return { R: STEEL, v: 0, i: far(v, dv, 5), fix: 1 }; if (abs(s + 2.2) < 0.8 && t > 16 && t < BLADE * 0.78) return { R: STEEL, v: 0, i: 1, fix: 1 }; return { R: STEEL, v: 0, i: far(v, dv, s > -2.2 ? 4 : 2), fix: 1 }; }, { eps: 0.4 });
  add('bolt' + nm, [ell(at(3), [9, 8, 4], fr, 0), cone(at(-2), at(-16, -1), 4.2, 3.2, 2), ell(at(12, 1), [5, 6.6, 3.6], fr, 2)], (q, n, v) => { const [t, s] = loc(q); return { ...gilt(dv + 0.04)(q, n, v), d: abs(hypot(t - 3, s) - 5.4) < 0.8 || n[2] < 0.36 ? -2 : 0 }; }, { eps: 0.4 });
  add('haft' + nm, [cone(at(-14, -1), at(-GRIP + 4, -1), 3.5, 4.1, 0)], (q, n, v) => { const t = loc(q)[0]; return { R: WOOD, v: v * 0.94 + dv + 0.12 + glint(n, 10) * 0.2, cuts: CE, d: abs(mod(t, 8) - 4) < 0.8 ? -1 : 0 }; }, { eps: 0.4 });
  add('ferr' + nm, [ell(at(-17, -1), [2.4, 4.8, 4.8], fr, 0), ell(at(-GRIP + 3, -1), [2.6, 5.2, 5.2], fr, 0), ell(at(-GRIP - 2, -1), [4.4, 5, 5], fr, 2)], gilt(dv + 0.1), { eps: 0.4 }); void o;
  return at(BLADE + 1, -1.4);
}
const far = (v, dv, i) => (dv < -0.05 ? max(1, i - 1) : v < 0.16 ? max(1, i - 1) : i);
function shears(S, add, mk) {
  const O = S.hinge; for (const k of [1, -1]) { const d = S.bl(k), e = V.unit(V.add(V.mul(S.BE, -k), d, -V.dot(V.mul(S.BE, -k), d))); mk[k > 0 ? 'tipQ' : 'tipP'] = half(add, k > 0 ? 'P' : 'M', V.add(O, S.BN, k * 2.2), d, e, S.BN, k > 0 ? 0 : -0.08); }
  add('rivet', [ell(V.add(O, S.BN, 5), [4, 4, 2.6], { F: S.u, U: S.BE, N: S.BN }, 0)], (q, n, v) => ({ ...gilt(0.2)(q, n, v) }), { eps: 0.4 }); mk.hinge = O; mk.top = V.add(O, S.u, BLADE);
}
// what else he may have in a hand
function held(S, add, a, D, N, what, far0) {
  const nm = far0 ? 'F' : 'N', o = V.add(V.add(a.wr, D, 12), N, 5), up = [0, -1, 0], fr = { F: V.unit(V.cross(up, N)), U: up, N: V.unit(N) }, dn = [0, 1, 0];
  if (what === 'snuff') add('snuff' + nm, [box(V.add(o, up, 2), [7, 3, 5], fr, 1, 0)], (q, n, v) => ({ ...gilt(0.14)(q, n, v), d: abs(q[1] - o[1] + 2.4) < 0.8 ? -2 : 0 }), { eps: 0.4 });
  if (what === 'coin') add('coin' + nm, [ell(V.add(V.add(a.wr, D, 20), N, 3), [6, 6, 1.4], S.ch, 0)], gilt(0.2), { eps: 0.4 });
  if (what === 'purse') { const e = V.add(o, dn, 12); add('pouch' + nm, [ell(e, [9, 9.4, 8.4], fr, 0), cone(V.add(e, up, 7), V.add(e, up, 11), 4, 2.6, 4), cone(V.add(e, up, 11), V.add(e, up, 15), 2.6, 5.4, 0)], (q, n, v) => (abs(q[1] - e[1] + 11) < 1.4 ? gilt(0.1)(q, n, v) : { R: RED, v: v + 0.05, cuts: CR }), { eps: 0.4 }); }
  if (what === 'cup') { const c = V.add(o, up, 5); add('cup' + nm, [cone(c, V.add(c, up, 8), 5, 6.2, 0), ...ringOf(V.add(V.add(c, up, 4), [1, 0, 0], 8), [1, 0, 0], up, 3, 1.1, 8)], (q, n, v) => { const u = c[1] - q[1]; return u > 5.6 || (u > 1 && u < 2.4) ? gilt(0.2)(q, n, v) : { R: LACE, v: v * 0.9 + 0.2, cuts: CL }; }, { eps: 0.4 }); }
  if (what === 'hanky') { const h = V.add(V.add(a.wr, D, 13), [2, 0, 9]), X = [1, 0, 0], T = Array.from({ length: 7 }, (_, i) => { const k = (i - 3) / 3, q = cone(V.add(h, X, k * 4), V.add(V.add(V.add(h, dn, 27 - 7 * abs(k) + (i % 2) * 4), X, k * 12 - S.p.sag * 0.6), [0, 0, 1], (i % 2) * 2.4), 2.6, 3.8, 2); q.i = i; return q; }); add('hanky' + nm, T, (q, n, v) => { const t = nearest(T, q); return { R: LACE, v: v * 0.88 + 0.18, cuts: CL, d: (t.i % 2 ? -1 : 0) - (along(t, q) > 0.92 && mod(q[0] + q[1], 3) < 1.1 ? 1 : 0) }; }, { eps: 0.4, selfSeam: 1.2 }); }
}

// his own chair. (He told Ansgar Pike what it cost.) x: the middle of the seat, before or behind his feet. It is gilt, but it stands back in
// the dusk behind him: two steps under his own gold, and nothing on it shines
export function chair(add, x = -16) {
  const fr = frameOf([x, 0, 0], 34, 0), at = (f, u, r) => fr.at(f, u, r), lo = (R, n, dv = 0) => (q, m, v) => ({ R, v: v * n + dv, cuts: CB }), g = lo(BRASS, 0.5), g2 = lo(BRASS, 0.42, -0.02), CU = [0.2, 0.46, 0.8, 1.2];
  const red = (q, n, v) => { const [f, u, r] = fr.inv(q), tall = u > 60, a = mod((tall ? u : f) + 6, 12) - 6, b = mod(r + 6, 12) - 6; return { R: RED, v: v * 0.5, cuts: CU, d: hypot(a, b) < 1.4 ? -1 : 0 }; };
  // four legs with a knee and a scrolled foot, each cut square at the rail
  add('chairlegs', [1, -1].flatMap((s) => [cone(at(21, 40, s * 26), at(26, 27, s * 29), 4.6, 4.2, 2), cone(at(26, 27, s * 29), at(20, 8, s * 27), 4.2, 2, 2), cone(at(20, 8, s * 27), at(25, 2.4, s * 28), 2, 2.8, 2), cone(at(-25, 40, s * 24), at(-28, 22, s * 25), 3.8, 2.8, 2), cone(at(-28, 22, s * 25), at(-33, 2.4, s * 26), 2.8, 2.4, 1)]), g2, { eps: 0.4 });
  // the rail, hollowed under, with a shell in the middle of it
  add('chairrail', [box(at(0, 42, 0), [27, 3.4, 29], fr, 1.4, 0)], (q, n, v) => { const [, u] = fr.inv(q); return { ...g(q, n, v), d: abs(u - 40) < 0.7 ? -2 : 0 }; }, { eps: 0.4 }); add('chairapron', [box(at(24, 37, 0), [1.6, 3, 24], fr, 1, 0), ell(at(26, 35.6, 0), [2, 5.4, 7], fr, 1), box(at(0, 37.4, 27), [22, 2.6, 1.4], fr, 1, 0), ell(at(0, 35.6, 28), [6.4, 4.4, 1.8], fr, 1)], g, { eps: 0.4 });
  add('chaircush', [box(at(1, 47, 0), [21, 1.6, 23], fr, 3.4, 0)], red, { eps: 0.4 });
  // two posts out of the back rail, which bow and meet over the pad; a splat between the pad and the seat; and a crest
  const pt = (k, s) => [-26 - 7 * k, 44 + 128 * k, s * (24 + 9 * sin(k * PI * 0.62) - 20 * max(0, k - 0.72) ** 1.2 * 3.2)], post = (s) => Array.from({ length: 8 }, (_, i) => cone(at(...pt(i / 8, s)), at(...pt((i + 1) / 8, s)), 3.2, 3.2, 1.4));
  add('chairback', [...post(1), ...post(-1), cone(at(-28, 72, -27), at(-28, 72, 27), 2.6, 2.6, 1), cone(at(-33, 172, -14), at(-33, 172, 14), 3, 3, 2), ell(at(-33, 179, 0), [3, 8, 11], fr, 3), ell(at(-33, 176, 13), [2.6, 4.6, 5], fr, 2), ell(at(-33, 176, -13), [2.6, 4.6, 5], fr, 2)], g, { eps: 0.4, selfSeam: 1.6 });
  add('chairsplat', [cone(at(-27, 46, 0), at(-28, 71, 0), 5.4, 3, 1), ell(at(-27, 60, 0), [2, 5, 9], fr, 2)], g2, { eps: 0.4 }); add('chairpad', [ell(at(-30, 121, 0), [3.4, 47, 24], fr, 0)], red, { eps: 0.4 });
  for (const s of [1, -1]) add('chairarm' + s, [cone(at(-28, 78, s * 30), at(-6, 73, s * 32), 3, 2.6, 1), cone(at(-6, 73, s * 32), at(13, 75, s * 32), 2.6, 3.2, 1), ell(at(16, 73, s * 32), [4.6, 4.8, 3.6], fr, 1), cone(at(12, 70, s * 31), at(8, 58, s * 30), 2.6, 2.2, 1), cone(at(8, 58, s * 30), at(17, 44, s * 28), 2.2, 3.4, 1)], g, { eps: 0.4 });
}

// ---------------------------------------------------------------- all of him
export const STEP = stepUp([COAT, GILT, BRASS, SKIN, WIG, LACE, WOOD, INKY, ROUGE, RED]);
export function build(p) {
  const S = solve(p), mk = {}, G = [], add = (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });
  if (p.chair) chair(add); trunk(S, add); legs(S, S.lF, true, add); legs(S, S.lN, false, add);
  // a hand shut on a haft that runs along d: the way its knuckles go, and its palm
  const hold = (a, d, far0) => { const x = V.cross(d, a.d), n0 = V.unit(V.len(x) < 0.2 ? [0, 0, 1] : x); let n = V.unit(V.cross(d, n0)); if (V.dot(n, a.d) < 0) n = V.mul(n, -1); let D = n; if (abs(d[2]) < 0.6) { const q = V.unit([-d[1], d[0], 0]); D = V.unit(V.add(V.mul(q, V.dot(q, a.d) < 0 ? -1 : 1), n, 0.35)); } const m = V.unit(V.cross(d, D)); return { D, N: (m[2] > 0) === far0 ? m : V.mul(m, -1) }; };
  const free = (d) => V.unit([d[0], -d[1], d[2]]), way = (b) => { const g = b[0] * rad, s = (b[1] || 0) * rad; return [cos(g) * cos(s), -sin(g), cos(g) * sin(s)]; }, W2 = {};
  for (const [a, o, t, e, far0, b] of [['aN', 'oN', 'sN', p.eN, false, p.bN], ['aF', 'oF', 'sF', p.eF, true, p.bF]]) {
    if (S[o]) { const h = hold(S[a], S[o].d, far0); W2[a] = h; S[a] = S.arm(S[t], V.add(V.add(S[o].at, h.D, -11), h.N, -4.5), e); }
    else if (p.two && b) { const d = way(b), h = hold(S[a], d, far0), at = V.add(V.add(S[a].wr, h.D, 11), h.N, 4.5), O = V.add(at, d, 40); W2[a] = h; let n = V.unit(V.cross(d, [0, 0, 1])); if (n[1] < 0) n = V.mul(n, -1); const N = V.unit(V.cross(d, n)); mk[far0 ? 'tipF' : 'tipN'] = half(add, far0 ? 'F' : 'N', O, d, n, N[2] < 0 ? V.mul(N, -1) : N, far0 ? -0.1 : 0); mk[far0 ? 'boltF' : 'boltN'] = O; }
  }
  if (p.pl) { const d = way([p.pl[2] ?? -86, 0]), O = [p.pl[0] - d[0] * (BLADE - 14), -(BLADE - 14) * d[1], p.pl[1]], n = V.unit(V.cross(d, [0, 0, 1])); mk.pl = half(add, 'P', O, d, n, [0, 0, 1]); }
  const hN = W2.aN, hF = W2.aF, DN = hN ? hN.D : p.dN && free(p.dN), DF = hF ? hF.D : p.dF && free(p.dF), NN = hN ? hN.N : p.pN ? free(p.pN) : V.unit([0.1, 0.3, -1]), NF = hF ? hF.N : p.pF ? free(p.pF) : V.unit([0.1, 0.3, 1]);
  arms(S, S.aF, true, add, p.cF, NF, DF, !!hF); arms(S, S.aN, false, add, p.cN, NN, DN, !!hN); if (p.have) held(S, add, S.aN, DN || S.aN.d, NN, p.have, false); if (p.haveF) held(S, add, S.aF, DF || S.aF.d, NF, p.haveF, true);
  head(S, add, mk); if (p.sh && !p.two) shears(S, add, mk);
  mk.hip = S.pel.at(0, 0); mk.chest = S.ch.at(8, 40); mk.handN = V.add(S.aN.wr, S.aN.d, 10); mk.handF = V.add(S.aF.wr, S.aF.d, 10); mk.footN = S.lN.an; mk.footF = S.lF.an; mk.belly = S.ch.at(42, 18); return { S, G, mk };
}
function crumbs(L, k = 60) { const { w, d } = L, seen = new Uint8Array(d.length), st = []; for (let i = 0; i < d.length; i++) { if (!d[i] || seen[i]) continue; const c = [i]; seen[i] = 1; st.push(i); while (st.length) { const j = st.pop(), x = j % w; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const q = j + dy * w + dx; if (q < 0 || q >= d.length || x + dx < 0 || x + dx >= w || seen[q] || !d[q]) continue; seen[q] = 1; c.push(q); st.push(q); } } if (c.length < k) for (const j of c) d[j] = 0; } }
// where a blade has been: it runs out of the point of it, is broadest a third of the way back, and frays into three behind. Q: [x, height] ...
function sweep(L, Q, w0, from) {
  const n = Q.length - 1, at = (t) => { const f = min(n - 1e-6, max(0, t) * n), i = floor(f), u = f - i, a = Q[max(0, i - 1)], b = Q[i], c = Q[i + 1], d = Q[min(n, i + 2)]; return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
  const m = at(0.5), a0 = at(0), a1 = at(1), sg = (a1[0] - a0[0]) * (m[1] - a0[1]) - (a1[1] - a0[1]) * (m[0] - a0[0]) > 0 ? -1 : 1, TN = [STEEL[6], STEEL[5], STEEL[4]].map(num), ST = [[0.16, 0, 0.17], [0.52, 0.17, 0.2], [0.86, 0.08, 0.15]];
  for (let i = 0; i <= 2400; i++) { const t = i / 2400; if (t < from) continue; const [x, h] = at(t), [x2, h2] = at(min(1, t + 0.004)), [x3, h3] = at(t - 0.004), l = hypot(x2 - x3, h2 - h3) || 1, nx = (-(h2 - h3) / l) * sg, ny = ((x2 - x3) / l) * sg, g = (t - from) / (1 - from), w = w0 * (g < 0.66 ? 0.3 + 0.7 * sin((g / 0.66) * PI * 0.5) : max(0.12, cos(((g - 0.66) / 0.34) * PI * 0.47)));
    for (let s = 0; s <= w; s += 0.5) { const k = s / w; if (!ST.some(([c, a, r]) => abs(k - c) < r * min(1.15, (g - a) * 4.2) && g > a)) continue; const X = OX + round(x + nx * s), Y = OY - round(h + ny * s); if (X >= 0 && Y >= 0 && X < L.w && Y <= OY && !L.d[Y * L.w + X]) L.d[Y * L.w + X] = TN[k < 0.24 ? 0 : k < 0.6 ? 1 : 2]; } }
}
const num = (c) => (typeof c === 'number' ? c : C(c)); export const KEEP = new Set([STEEL[5], INKY[0], LACE[4]].map(num));
export function paint(p) {
  const { G, mk } = build(p), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); clipBelow(L, OY + 1); F.finish(); settle(L, KEEP); crumbs(L);
  if (p.smear) { const e = mk.top || mk[p.smt || 'tipN']; sweep(L, e ? [...p.smear.slice(0, -1), [e[0], -e[1]]] : p.smear, p.smw ?? 15, p.tail ?? 0.25); }
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [Math.round(q[0]), Math.round(q[1])]; return { layers: { body: L }, at };
}
