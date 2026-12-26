// The Last Procession, made again: the king himself (tools/art/bosses/procession_19.mjs bakes him; the men and the bier are _cortege.mjs). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: a very big old man who was buried with everything done properly: his jaw tied up in a linen band, a gold piece on each eye, his arms and shins wound, his hands
// folded. He has pushed the lid off. He has got the pall round his shoulders for a mantle, because it was there, and the lid on his arm for a shield, and he does not see
// that anything has happened. The crown will not sit straight over the knot of the band. He is on his way to his vault, and he will walk.
//
// A pose is in his own pixels: x ahead, height up from the floor. Space as in _solid.mjs: x right, y down, z toward the eye, facing +x.
import { Img, clamp, lerp } from '../px.mjs';
import { LIGHT } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone as cone0, box, rad } from './_solid.mjs';
import { noise, hand } from './_figure.mjs';
import { sheet } from './_seer_cloth.mjs';
import { W, H, OX, OY, Pic, BONE, GOLD, IRON, PALL, BRASS, OAK, INK, num, finish, crownAt, lidS, LONG, stamp, WAX, useArm, crownS, cutHand, paint as others } from './_cortege.mjs';
const { sin, cos, abs, max, min, PI, hypot, floor, round, atan2 } = Math;
const { ARMS: AR, BOSSES_2: B2, PHOBOS: PH, ENV: EN, FOLK: FK, ZOMBIE: ZB } = PAL;
export const SKIN = [...FK.skinP, B2.ossein[6]], LINEN = AR.linen, HAIR = AR.ray, NAIL = B2.ossein;
const CS = [0.1, 0.26, 0.46, 0.68, 0.92], CL = [0.1, 0.26, 0.48, 0.76], CG = [0.12, 0.3, 0.52, 0.76, 0.98], CP = [0.06, 0.16, 0.3, 0.5, 0.74, 1.0], CH = [0.14, 0.32, 0.54, 0.78], CB = [0.08, 0.2, 0.34, 0.5, 0.68, 0.86, 1.02];

// hip [x, h]; yaw; lean: his back, fore + ; bend: his breast more than that; twist: his breast turned to the eye more than his hips; bow, turn, tip: his head; jaw: how far it has got the band to give
// fN fF: a foot [x, lift, slope, z]; hN hF: a hand [x, h, z] or null; cN cF: how far it is shut; sc: the sceptre, [which way it points (0 ahead, 90 up), how far down it he has it, out to the eye] in his near hand
// lid: his shield: [x and h of its middle, pitch (90: on its foot), yaw]; mt: the mantle's line from his shoulders down, [x, h] of each joint; bd: his beard's, the same; coin: 1 they shine
const cone = cone0;
export const KING = { w: 'king', hip: [0, 62], yaw: 30, lean: 8, bend: 8, twist: 0, bow: 12, turn: 0, tip: 0, jaw: 0, fN: [10, 0, 0], fF: [-12, 0, 0], hN: null, hF: null, cN: 0.9, cF: 0.9, sc: null, lid: null, mt: null, bd: null, coin: 0, crown: 1, cr: [0, 0], br: 0, low: 1, ang: 0, piv: -4, cloak: 1 };
const TH = 31, SH = 29, UA = 28, FA = 28;
export function solveKing(p) {
  const o = [p.hip[0], -p.hip[1], 0], pel = frameOf(o, p.yaw, p.lean * 0.5), wa = pel.at(-1, 14, 0), che = frameOf(wa, p.yaw + p.twist, p.lean + p.bend), cc = che.at(1, 16, 0), nk = che.at(4, 33, 0), hd = frameOf(V.add(nk, V.add(V.mul(che.U, 7), che.F, 4)), p.yaw + p.twist * 0.6 + p.turn * 0.9 - 32, p.bow, [0, 0, 0], p.tip);
  const leg = (f, z) => { const top = pel.at(0, -2, z), a = [f[0], -(5 + f[1]), z * 1.1 + (f[3] || 0)], q = ik3(top, a, TH, SH, [1, -0.05, 0.25]); return { top, knee: q.mid, ank: q.end, F: frameOf(q.end, p.yaw * 0.8, f[2] || 0) }; };
  const arm = (h, z, c) => { const s = Math.sign(z), top = che.at(0, 27, z), g = h ? [h[0], -h[1], h[2] ?? z * 1.2] : V.add(top, [4, UA + FA - 4, s * 4]), q = ik3(top, g, UA, FA, [-0.6, 0.7, s * 0.6]); return { top, elb: q.mid, wr: q.end, s, c }; };
  return { p, pel, che, cc, nk, hd, lN: leg(p.fN, 7.5), lF: leg(p.fF, -7.5), aN: arm(p.hN, 17, p.cN), aF: arm(p.hF, -17, p.cF) };
}
// a wound limb: linen going round it from a to b in bands, the skin above
const wound = (a, b, from, dv) => { const d = V.unit(V.sub(b, a)), L = V.len(V.sub(b, a)); return (q, n, v) => { const t = V.dot(V.sub(q, a), d), w = t + (q[0] - a[0]) * 0.34 - (q[2] - a[2]) * 0.2; if (t < L * from + sin(q[0] * 0.9) * 1.4) return { R: SKIN, v: v + dv, cuts: CS }; return { R: LINEN, v: v + dv + (((w % 5) + 5) % 5 < 1.1 ? -0.26 : 0.02), cuts: CL }; }; };
// between finger and finger, from the knuckles to the ends of them: three dark lines, drawn by hand when the rest is done
export const cutsOf = (w, D, N, c, k) => { const X = V.unit(V.cross(D, N)), at = (d, s, n) => V.add(V.add(V.add(w, D, d * k), X, s * k), N, n * k), a1 = (12 + 76 * c) * rad, a2 = (22 + 165 * c) * rad; return [-3, 0, 3].map((s) => { const b = at(9.4, s, 0), d1 = V.add(V.mul(D, cos(a1)), N, sin(a1)), d2 = V.add(V.mul(D, cos(a2)), N, sin(a2)), m = V.add(b, d1, 7.4 * k), e = V.add(m, d2, 5.4 * k); return [b, m, e]; }); };
const chainPts = (P, n) => { const O = []; for (let i = 0; i <= n; i++) { const t = (i / n) * (P.length - 1), k = min(P.length - 2, floor(t)), u = t - k, g = (j) => P[clamp(j, 0, P.length - 1)], a = g(k - 1), b = g(k), c = g(k + 1), d = g(k + 2); O.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u))); } return O; };
export function king(p) {
  const S = solveKing(p), { pel, che, cc, hd } = S, G = [], mk = {}, add = (name, solids, R, cuts, o = {}) => G.push({ name, solids, eps: 0.6, ao: 0.46, cast: 0.16, ...o, mat: o.mat || ((q, n, v) => ({ R, v: v + (o.dv || 0), cuts })) });
  const leg = (l, f) => { const dv = f ? -0.07 : 0.03, d2 = V.unit(V.sub(l.ank, l.knee)); add('thigh' + f, [cone(l.top, V.mix(l.top, l.knee, 0.5), 8.6, 7, 0), cone(V.mix(l.top, l.knee, 0.5), l.knee, 7, 5, 3), ell(V.add(l.knee, [1, 0, 0.6]), [5.6, 5.4, 5], che, 1.5)], SKIN, CS, { dv }); add('shin' + f, [cone(V.add(l.knee, d2, 3), V.add(V.mix(l.knee, l.ank, 0.34), [-1.8, 0, 0]), 4.6, 5.2, 0), cone(V.add(V.mix(l.knee, l.ank, 0.34), [-1.4, 0, 0]), l.ank, 5, 3.3, 3)], SKIN, CS, { mat: wound(l.knee, l.ank, 0.34, dv) });
    const F = l.F; add('foot' + f, [ell(F.at(0, 0, 0), [4, 3.8, 3.6], F, 0), cone(F.at(1, -1, 0), F.at(10, -3, 0), 3.4, 2.3, 2), ell(F.at(-3, -2.4, 0), [3, 2.6, 2.8], F, 1.4)], SKIN, CS, { dv }); const T = []; for (let i = 0; i < 4; i++) T.push(cone(F.at(10, -3, (i - 1.5) * 1.9), F.at(15.6 - abs(i - 1) * 0.8, -3.6, (i - 1.5) * 2.2), 1.3, 1.1, 0)); add('toe' + f, T, SKIN, CS, { dv: dv + 0.04 }); };
  leg(S.lF, 1);
  // the trunk: ribs, and under them nothing much
  const ribs = (q, n, v) => { const [f, u, r] = che.inv(q); if (u > 4 && u < 26 && abs(r) < 15) { const w = (((u + abs(r) * 0.36 - f * 0.1) % 5.2) + 5.2) % 5.2; if (w < 1.3 && !(f > 4 && abs(r) < 2.4)) return { R: SKIN, v: v - 0.24, cuts: CS }; } if (f > 4 && abs(r) < 1 && u > 4) return { R: SKIN, v: v - 0.12, cuts: CS }; return { R: SKIN, v: v + 0.02, cuts: CS }; };
  add('belly', [cone(pel.at(0, 0), che.at(0, 2), 9.6, 9, 0)], SKIN, CS, { dv: -0.08 });
  add('chest', [ell(cc, [11.5, 14.5 + p.br, 14], che, 0), ell(che.at(-1, 25, 0), [9, 8, 17], che, 5), cone(che.at(2, 28, 0), S.nk, 6, 4.4, 4)], SKIN, CS, { mat: ribs, selfSeam: 5 });
  // the winding sheet, about his hips
  { const a = pel.at(0, 2, 0), kn = V.mix(S.lN.knee, S.lF.knee), b = V.add(V.mix(a, kn, 1.15), [-2, 0, 0]), sk = [cone(a, b, 11, 12.4, 0)]; for (const l of [S.lN, S.lF]) sk.push(cone(l.top, V.mix(l.top, l.knee, 0.98), 9.4, 8.2, 6)); add('sheet', sk, LINEN, CL, { selfSeam: 3, bump: (x, y, z) => { const t = clamp((y - a[1]) / 24), k = clamp((y - a[1]) / 34); return -1.5 * t * sin(atan2(z, x - lerp(a[0], b[0], k)) * 7 + 0.6) - 0.6 * t; }, keep: (x, y, z) => { const h = kn[1] + 5 + 2 * sin(x * 0.42) + 2.6 * noise(x * 0.3, 3, 2) + (z > 0 ? 3 : 0); return y < h; }, mat: (q, n, v) => { const [f, u] = pel.inv(q); const w = u - 3 + f * 0.12; return { R: LINEN, v: v + (abs(w) < 1 || abs(w - 4) < 0.8 ? -0.24 : 0.02), cuts: CL }; } }); }
  leg(S.lN, 0);
  const arm = (a, f) => { const dv = f ? -0.06 : 0.04, H0 = V.unit(V.sub(a.wr, a.elb)); add('uarm' + f, [ell(a.top, [6.4, 6, 6], che, 0), cone(a.top, V.mix(a.top, a.elb, 0.5), 5.4, 4.8, 3), cone(V.mix(a.top, a.elb, 0.5), a.elb, 4.8, 3.9, 3)], SKIN, CS, { dv }); add('farm' + f, [cone(a.elb, V.mix(a.elb, a.wr, 0.35), 4, 4.5, 0), cone(V.mix(a.elb, a.wr, 0.35), a.wr, 4.5, 3, 2)], SKIN, CS, { mat: wound(a.elb, a.wr, 0.24, dv) }); const D = p['d' + (f ? 'F' : 'N')] ? V.unit(p['d' + (f ? 'F' : 'N')]) : H0, Nn = V.unit(V.cross(D, V.unit(V.cross([0, 0, 1], D)))); add('hand' + f, hand(a.wr, D, p['n' + (f ? 'F' : 'N')] ? V.unit(p['n' + (f ? 'F' : 'N')]) : [Nn[0], Nn[1], -abs(Nn[2]) - 0.01], a.c, 0.92, { thin: 0.86, long: 1.15 }), SKIN, CS, { dv: dv + 0.06, eps: 0.45, selfSeam: 1.4 }); if (!(p.sc && !f)) (mk.cuts ||= []).push(...cutsOf(a.wr, D, p['n' + (f ? 'F' : 'N')] ? V.unit(p['n' + (f ? 'F' : 'N')]) : [Nn[0], Nn[1], -abs(Nn[2]) - 0.01], a.c, 0.92)); mk['hand' + (f ? 'F' : 'N')] = V.add(a.wr, D, 7); };
  arm(S.aF, 1);
  if (p.lid) { const [x, h, pit, yw = 48] = p.lid, X = LONG.b - LONG.a, l0 = frameOf([x, -h, p.lid[4] ?? -14], yw, pit, [X / 2, 0, 0]); lidS(l0, (n, s, R, c, o) => add(n, s, R, c, { ...o, eps: 0.5 }), X, { face: 1 }); if (p.hF) { const f0 = X / 2 - clamp((p.hF[1] - h) / max(0.3, sin(pit * rad)), -60, 60), w = LONG.w + 2, sd = p.grip ?? 1; grip(add, l0, f0, w, sd); if (p.grip2) grip(add, l0, f0 + p.grip2, w, -sd); } mk.lidA = l0.at(0, 5); mk.lidB = l0.at(X, 5); }
  { // his head: the long bones of it, the band, the gold on his eyes
  const K = 1.24, h = { ...hd, at: (a, b, c = 0) => hd.at(a * K, b * K, c * K), inv: (q) => V.mul(hd.inv(q), 1 / K) }, E = (f, u, r, rs, k) => ell(h.at(f, u, r), V.mul(rs, K), h, k), J = p.jaw, cone = (a, b, x, y, z) => cone0(a, b, x * K, y * K, z);
  add('jaw', [cone(h.at(0, -5 - J * 0.3, 0), h.at(7.4, -9.6 - J, 0), 4, 2.6, 0), E(8, -9.6 - J, 0, [2.4, 2.4, 2.8], 1)], SKIN, CS, { dv: -0.04 });
  if (J > 1.4) add('maw', [cone(h.at(3, -5, 0), h.at(8, -5.4 - J * 0.4, 0), 3, 2.2 + J * 0.2, 0)], [INK, INK], [9], { mat: () => ({ R: [INK, INK], i: 0 }), noShadow: true });
  // (his face in Straker's columns: a brow that hangs over, the eye deep in under it, a long bony nose that breaks the outline, the cheekbone, and nothing under that)
  add('head', [E(-1, 3.2, 0, [9, 8.6, 7.4], 0), cone(h.at(6.6, 4.2, -4), h.at(6.6, 4.2, 4), 2.6, 2.6, 1.2), cone(h.at(6, 1, 0), h.at(7.4, -4.4, 0), 3.2, 2.8, 2.2), E(4.4, -1.8, 4.6, [3.4, 1.9, 1.9], 1), E(4.4, -1.8, -4.6, [3.4, 1.9, 1.9], 1), cone(h.at(8.2, 3.2, 0), h.at(12.4, -1.4, 0), 1.2, 1.5, 0.8), cone(h.at(12.4, -1.4, 0), h.at(9.6, -3, 0), 1.5, 1.5, 0.6)], SKIN, CS, { holes: [E(7.4, 0.9, 4, [2.8, 2, 2.6], 0), E(7.4, 0.9, -4, [2.8, 2, 2.6], 0), E(1.6, -4.4, 8.6, [3.6, 3, 3.2], 0)], selfSeam: 2, ao: 0.6, mat: (q, n, v) => { const [f, u, r] = h.inv(q), a = abs(r); if (f > 4 && a > 1.7 && a < 6.6 && u < 2.5 && u > -0.9 && f < 9.6) return { R: SKIN, v, i: 0, fix: 1 }; if (f > 5 && u > 2.4 && u < 4.4) return { R: SKIN, v: v + 0.2, cuts: CS }; if (f > 9 && u > -2.6) return { R: SKIN, v: v + 0.16, cuts: CS }; if (f > 1 && u < -3 && u > -7 && a > 3) return { R: SKIN, v: v - 0.3, cuts: CS }; return { R: SKIN, v: v + 0.02, cuts: CS }; } });
  add('band', [E(0.6, -1, 0, [5.2, 12.2 + J * 0.5, 8.6], 0)], LINEN, CL, { keep: (x, y, z) => { const [f, u] = h.inv([x, y, z]); return abs(f - 0.4 - u * 0.05) < 2.7 && u < 9; }, dv: 0.1 });
  add('hair', [cone(h.at(-6, 2, 4), V.add(h.at(-9, -10, 6), [0, 0, 0]), 3.6, 3, 0), cone(h.at(-9, -10, 6), V.add(h.at(-10, -18, 7), [-1, 4, 0]), 3, 0.8, 2), cone(h.at(-7, 2, -2), h.at(-10, -14, -1), 4, 1.4, 2)], HAIR, CH, { mat: (q, n, v) => { const [f, u] = h.inv(q); return { R: HAIR, v: v - 0.06 + ((((f + u * 0.16) % 2.6) + 2.6) % 2.6 < 0.9 ? -0.2 : 0.04), cuts: CH }; } });
  { const B0 = h.at(7, -9 - J, 0), P = p.bd || [[0, 0], [2, -10], [1, -21], [-1, -31]], Q = chainPts(P, 6).map(([x, y]) => V.add(B0, [x, -y, 1.6])), O = [cone(h.at(5, -7 - J, 3.6), V.add(Q[1], [0, 0, 1.6]), 2.6, 3, 0), cone(h.at(5, -7 - J, -3.6), Q[1], 2.6, 3, 1), cone(h.at(9.6, -4.6, 2.4), h.at(7.6, -8 - J * 0.6, 5), 1.5, 1.2, 0.4)]; for (let i = 0; i < 6; i++) O.push(cone(Q[i], Q[i + 1], [4.4, 5, 4.8, 4, 2.8, 1.7][i], [5, 4.8, 4, 2.8, 1.7, 0.6][i], 1.6)); add('beard', O, HAIR, CH, { selfSeam: 2, mat: (q, n, v) => { const d = q[0] - B0[0], w = (((d + sin((q[1] - B0[1]) * 0.18) * 2.4) % 3.2) + 3.2) % 3.2; return { R: HAIR, v: v + (w < 1 ? -0.26 : 0.03), cuts: CH }; } }); }
  mk.crown = h.at(-1.4, 9.6, 0); S.h = h; }
  if (p.sc) { const [a, back = 26, z = 0, len = 92] = p.sc, cz = cos(z * rad), D = [cos(a * rad) * cz, -sin(a * rad) * cz, sin(z * rad)], g = V.add(S.aN.wr, V.unit(V.sub(S.aN.wr, S.aN.elb)), 6); [mk.butt, mk.mace] = sceptre(add, V.add(g, D, -back), D, len);
    // four fingers and a thumb, shut round it: they are what is seen of the hand
    const Z = V.unit(V.sub([0, 0, 1], V.mul(D, D[2]))), X = V.unit(V.cross(Z, D)), sd = V.dot(X, V.sub(g, S.aN.wr)) >= 0 ? 1 : -1, at = (i, x, y) => V.add(V.add(V.add(g, D, i), X, x * sd), Z, y), O = []; for (let i = 0; i < 4; i++) { const u = (i - 1.5) * 3.3, k = [1.55, 1.75, 1.75, 1.5][i]; O.push(cone(at(u, -3.6, 3.4), at(u + 0.3, 1.6, 4.4), k, k, 0), cone(at(u + 0.3, 1.6, 4.4), at(u + 0.3, 3.4, 1.8), k, k * 0.86, 0)); } (mk.cuts ||= []).push(...[-3.3, 0, 3.3].map((u) => [at(u, -3, 5), at(u + 0.3, 1.6, 6), at(u + 0.3, 4, 3)])); add('fist', O, SKIN, CS, { dv: 0.14, eps: 0.3, selfSeam: 0.9, ao: 0.24 }); S.fist = 1; }
  arm(S.aN, 0);
  if (p.cloak) add('yoke', [ell(che.at(-3, 27, 0), [10, 9, 19], che, 0), cone(che.at(-2, 27, 15), che.at(-4, 13, 19), 7.4, 6.6, 4), cone(che.at(-2, 27, -15), che.at(-4, 13, -19), 7.4, 6.6, 4)], PALL, CP, { bump: (x, y, z) => { const [a, , c] = che.inv([x, y, z]); return -0.8 * sin(atan2(c, a) * 7); }, keep: (x, y, z) => { const [a, u, c] = che.inv([x, y, z]); return a < 6.4 - abs(c) * 0.2 && u > 12 - a * 0.7; }, mat: (q, n, v) => { const [a, u, c] = che.inv(q); return a > 4.4 - abs(c) * 0.2 || u < 14.4 - a * 0.7 ? { R: GOLD, v: v - 0.06, cuts: CG } : { R: PALL, v: v + 0.05, cuts: CP }; } });
  // the chain of the mantle, across his breast
  { const a = che.at(5, 29, 13), b = che.at(9, 29, -11), m = che.at(14, 21, 1), O = []; for (let i = 0; i < 8; i++) { const t = i / 8, u = (i + 1) / 8, g = (k) => V.add(V.mix(V.mix(a, m, k), V.mix(m, b, k), k), [0, 0, 0]); O.push(cone(g(t), g(u), i % 2 ? 1.5 : 1.1, 1.3, 0)); } O.push(ell(a, [3.4, 3.4, 2.4], che, 0)); if (p.cloak) add('clasp', O, GOLD, CG, { dv: 0.06 }); }
  mk.head = hd.o; mk.chest = cc; return { S, G, mk };
}
const grip = (add, l, f0, w, sd) => { const O = []; for (let i = 0; i < 4; i++) { const f = f0 - 5 + i * 3.4, u = LONG.lh; O.push(cone(l.at(f, 2, sd * (w + 1.6)), l.at(f, u + 0.6, sd * (w + 0.6)), 1.6, 1.6, 0), cone(l.at(f, u + 0.6, sd * (w + 0.6)), l.at(f - 0.4, u + 1, sd * (w - 6 + (i === 0 || i === 3 ? 1.4 : 0))), 1.6, 1.3, 0)); } add('grip' + sd, O, SKIN, CS, { dv: 0.12, eps: 0.4, selfSeam: 0.9, ao: 0.2 }); };
// the pall, for a mantle: a sheet hung from the yoke of his shoulders, its line down his back given by p.mt; a gold fringe at the foot of it
// the sceptre: iron wound with gold, and the head of it a crowned ball with six flanges. A its butt, D the way it points
function sceptre(add, A, D, len = 92) {
  const B = V.add(A, D, len), fr = { F: D, U: V.unit(V.cross(D, [0.01, 0.02, 1])), N: [0, 0, 1] }; fr.N = V.cross(fr.F, fr.U); fr.o = B; const af = { ...fr, at: (f, u, r) => V.add(V.add(V.add(B, fr.F, f), fr.U, u), fr.N, r) };
    add('shaft', [cone(A, B, 2, 2, 0), ell(A, [3.4, 3, 3], af, 0)], IRON, CG, { mat: (q, n, v) => { const t = V.dot(V.sub(q, A), D); return t < 1 || abs(t - 14) < 1.6 || abs(t - 40) < 1.6 || t > len - 16 ? { R: GOLD, v, cuts: CG } : { R: IRON, v: v + 0.12 + ((((t + (q[0] - A[0]) * D[1] * 0.6) % 6) + 6) % 6 < 1.6 ? -0.2 : 0), cuts: CG }; } });
    const O = [ell(B, [7, 6, 6], af, 0)]; for (let i = 0; i < 6; i++) { const w = i * 60 * rad + 0.3; O.push(cone(af.at(-6, cos(w) * 4, sin(w) * 4), af.at(0, cos(w) * 10, sin(w) * 10), 1.5, 1.9, 0.6), cone(af.at(0, cos(w) * 10, sin(w) * 10), af.at(8, cos(w) * 3, sin(w) * 3), 1.9, 1, 0.6)); } O.push(cone(af.at(6, 0, 0), af.at(14, 0, 0), 2.4, 0.8, 0.6)); add('mace', O, GOLD, CG, { ao: 0.3, dv: 0.05, mat: (q, n, v) => (V.len(V.sub(q, B)) < 6.6 ? { R: PH.blood, v: v + 0.1, cuts: CP } : { R: GOLD, v: v + 0.04, cuts: CG }) }); return [A, B];
}
export const sceptreS = (add, m, a) => { const D = [cos(a * rad), -sin(a * rad), 0]; sceptre(add, V.add(m, D, -48), D); };
function mantle(Q, S, to) {
  const p = S.p, { che } = S, M = 40, N = 34, L = chainPts(p.mt || [[-14, 92], [-22, 66], [-28, 40], [-34, 14], [-48, 2]], N), D = [];
  for (let a = 0; a <= M; a++) { const g = (a / M) * 2 - 1, col = [], sh = che.at(-3 - 5 * cos(g * 1.4) + 3 * abs(g) ** 3, 30 - 2.4 * abs(g), -g * 17.5), w0 = sh; for (let b = 0; b <= N; b++) { const t = b / N, [x, h] = L[b], wide = 17.5 + 11 * t ** 0.7, fold = sin(g * 11 + t * 1.6) * (0.8 + 3.2 * t) + sin(g * 5 + 2) * 2 * t, z = -g * wide, top = L[0], X = w0[0] + (x - top[0]) + 5 * t - (cos(g * 1.5) - 0.3) * (5 + 11 * t) + fold * 0.9, Y = -(h) + (w0[1] + top[1]) * (1 - t) ** 2; const q = [X, min(-0.5 - (g + 1) * 0.4, Y), z + fold * 0.5]; col.push(to ? to(q) : q); } D.push(col); }
  sheet(Q, 'mantle', D, (s, v) => { const e = min(1 - s.v, 1), side = min(s.u, 1 - s.u); if (s.in) return { R: CUSHL, v: v - 0.1, cuts: CP }; if (e < 0.035) return { R: GOLD, v: v - 0.06 + (floor(s.u * 90) % 2 ? -0.16 : 0.04), cuts: CG }; if (e < 0.055 || side < 0.02) return { R: GOLD, v: v - 0.12, cuts: CG }; return { R: PALL, v: v + 0.04, cuts: CP }; }, { W, H, OX, OY, ao: 0.3 });
}
// the whole of him turned about his heels, stiff as a board: every mass, and the stuff on it, goes round with him
function turned(G, a, px) {
  const c = cos(a * rad), k = sin(a * rad), to = (q) => [px + (q[0] - px) * c - q[1] * k, (q[0] - px) * k + q[1] * c, q[2]], back = (q) => [px + (q[0] - px) * c + q[1] * k, -(q[0] - px) * k + q[1] * c, q[2]], d1 = (q) => [q[0] * c - q[1] * k, q[0] * k + q[1] * c, q[2]], d0 = (q) => [q[0] * c + q[1] * k, -q[0] * k + q[1] * c, q[2]];
  const sol = (q) => { const o = { ...q, c: to(q.c) }; if (q.a) { o.a = to(q.a); o.d = d1(q.d); } for (const n of ['A', 'B', 'D']) if (q[n]) o[n] = d1(q[n]); return o; };
  return { to, G: G.map((g) => ({ ...g, solids: g.solids.map(sol), holes: g.holes && g.holes.map(sol), mat: (q, n, v) => g.mat(back(q), d0(n), v), keep: g.keep && ((x, y, z) => g.keep(...back([x, y, z]))), bump: g.bump && ((x, y, z) => g.bump(...back([x, y, z]))) })) };
}
export const CUSHL = [PH.blood[0], PH.blood[1], PH.blood[2], PH.blood[3], PH.blood[4], PH.blood[5]];
const COIN = ['ghg', 'ggo', '.o.'], COINC = { g: GOLD[3], h: GOLD[5], o: GOLD[2], k: GOLD[1] }, COINB = { g: GOLD[4], h: GOLD[5], o: GOLD[4], k: GOLD[3] };
export function draw(p) {
  let { S, G, mk } = king(p), to = null; if (p.crown === 2) { const O = []; crownS({ ...S.h, at: (f, u, r) => S.h.at(f, u, r) }, -1, 6.4, 0.86).forEach((q) => O.push(q)); G.push({ name: 'crown', solids: O, eps: 0.5, ao: 0.3, cast: 0.1, mat: (q, n, v) => ({ R: GOLD, v: v + 0.1, cuts: CG }) }); }
  if (p.ang) { const T = turned(G, p.ang, p.piv); G = T.G; to = T.to; for (const k in mk) if (mk[k]) mk[k] = k === 'cuts' ? mk[k].map((c) => c.map(to)) : to(mk[k]); }
  const hands = (L, Q) => { const h = S.h, sd = S.hd.N[2] >= 0 ? 1 : -1; for (const r of [-3.9, 3.9]) { const q0 = h.at(7.4, 0.8, r), q = to ? to(q0) : q0, [x, y] = [round(q[0]) + OX, round(q[1]) + OY], k = y * W + x; if (r * sd < 0 && S.hd.N[2] * sd > 0.86) continue; if (Q.g[k] && Q.z[k] > q[2] + 5) continue; stamp(L, x - 1, y - 1, r * sd < 0 ? ['g', 'o'] : COIN, p.coin ? COINB : COINC); }
    if (mk.cuts) cutHand(L, Q, mk.cuts); if (p.crown === 1) crownAt(L, mk.crown[0] + p.cr[0], mk.crown[1] - p.cr[1]); if (p.crown === 3) crownAt(L, mk.handF[0] + 1, mk.handF[1] - 1); };
  const { L } = finish(G, { hand: hands, cut: p.low ? 0 : undefined, sheets: p.cloak ? (Q) => mantle(Q, S, to) : undefined, smear: p.smear }); return { L, S, mk };
}
// what comes out of the bier when the lid is up: his arm, and it is a long one. p.arm: { wr: [x, height] of the wrist, d: the way the hand points [x, down], c: how far it is shut, up: which way the elbow goes }
useArm((p, c, l, add, mk) => {
  const a = p.arm, top = c.at(LONG.b - 20, LONG.uh - 5, 8), g = [a.wr[0], -a.wr[1], a.wr[2] ?? 10], q = ik3(top, g, 41, 41, a.up || [-0.4, -1, 0.3]), D = V.unit([a.d[0], a.d[1], 0]), N = V.unit([D[1] * (a.n || -1), -D[0] * (a.n || -1), -0.2]);
  add('uarm', [ell(top, [7, 6, 6], c, 0), cone(top, q.mid, 5.6, 4.2, 3)], SKIN, CS, { dv: 0.04 }); add('farm', [cone(q.mid, V.mix(q.mid, q.end, 0.35), 4.4, 4.8, 0), cone(V.mix(q.mid, q.end, 0.35), q.end, 4.8, 3.2, 2)], SKIN, CS, { mat: wound(q.mid, q.end, 0.3, 0.05) });
  add('hand', hand(q.end, D, N, a.c ?? 0.2, 1, { thin: 0.86, long: 1.2 }), SKIN, CS, { dv: 0.1, eps: 0.45, selfSeam: 1.4 }); mk.cuts = cutsOf(q.end, D, N, a.c ?? 0.2, 1); mk.palm = V.add(q.end, D, 10);
});
export function paint(p) { if (p.w !== 'king') return others(p); const { L, mk } = draw(p), at = {}; for (const [k, q] of Object.entries(mk)) if (q && k !== 'cuts') at[k] = [round(q[0]), round(q[1])]; return { layers: { body: L }, at }; }
void Img; void Pic; void BONE; void OAK; void num; void WAX; void EN; void FK; void NAIL; void BRASS; void LIGHT; void PI; void hypot; void box; void max; void CB; void ZB;
