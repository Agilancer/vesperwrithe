// The Skinwalker (Black Procession 2), made again from the first one (22 December 2026): a gaunt grey man going on all fours
// under a whole wolf's pelt, its head for his hood, his own pale jaw and one cold eye under the wolf's teeth. Out of it he is
// a bald, bony grey man, all in his skin. He goes on his fingertips and the balls of his feet, his back never quite as a
// wolf's is; the pelt is only cloth: it hangs off his shoulders, its empty face nods a beat after his.
//
// Made as a solid under the engine's one lamp (_p12_beast.mjs says how); the pelt's hair laid on it in locks.
import { V, clamp, lerp, hash, rad, frameOf, axes, ik3, crv, scaled, skinAt, ell, cone, Pic, rim, settle, ink, INK, swipe } from './_p12_beast.mjs';
import * as PAL from '../../../palette.mjs';
const { ZOMBIE, FOES_BEASTS: BE, FOES_DEAD: DE, FOES_GARRISON: GA } = PAL;
export const SKIN = ZOMBIE.fleshB, FUR = BE.wolf, IVORY = [DE.bone[1], DE.bone[3], DE.bone[4], DE.bone[5]], COLD = GA.oath, EYE = BE.ember, NOSE = [BE.sting[0], BE.sting[1], BE.wolf[1], BE.wolf[2]];
const HIDE = GA.hide, W = 250, H = 160, OX = 116, OY = 142, CS = [0.1, 0.3, 0.54, 0.8], CF = [0.05, 0.22, 0.44, 0.7, 0.92, 1.2], LAMP = V.unit([0.48, -0.62, 0.62]);
// b: the hips [x, height]; yaw, cy: the hips' turn to the eye, the chest's more; pp, cp: how far hips and chest lean on; nk: the neck forward of the
// spine's line; hd: his face below level; hy, hr: its turn and tilt; jaw: his mouth; gN gF: the hand set down [x of the wrist, lift, reach of the fingers];
// aN aF in their place: the wrist from the shoulder [forward, up, out, the elbow's side], hN hF: the hand [slope below level, spread, curl]; fN fF: [x of the
// ball, lift, slope of the foot]. The pelt: hw: its head's nod against his, + down; op: 0 closed over him .. 1 fallen open to his back; sw: its sway back.
// st: how far the strip of hide at his hips swings back; nl: how far his neck stands out of his shoulders; fs: how much shorter its front hangs, so that his own bent leg is seen under it; tu: its tail stood up, 0 .. 1; loose: the pelt off him (coatLoose); man: 0 the pelt alone
export const IDLE = { b: [-12, 23], yaw: 24, cy: 6, pp: 50, cp: 64, nk: 22, hd: 12, hy: 2, hr: 0, jaw: 0, br: 0.2, gN: [13, 0, 1], gF: [30, 0, 1.1], fN: [-2, 0, 50], fF: [-22, 0, 44], hw: 4, op: 0, sw: 0.1, pelt: 1, st: 0, nl: 8, fs: 7.5, tu: 0 };
export const BARE = { ...IDLE, pelt: 0, hd: 6, nk: 30 };
// the claw: he comes up off his hands as a man, all of him open, the near one hauled back over his shoulder, and the wolf's face a beat behind his
export const MAUL = { ...IDLE, b: [-8, 30.5], yaw: 26, cy: 16, pp: 0, cp: 44, nk: 6, nl: 5.6, hd: 8, hy: -4, jaw: 6, br: 1, gN: null, gF: null, aN: [-15, 17, 5, [-0.7, 0.7, 0.4]], aF: [21, -11, -2, [-0.3, 1, 0]], hN: [-118, 1.8, 0.85], hF: [-30, 1.7, 0.8], fN: [-17, 0, 26], fF: [9, 0, 40], hw: -12, op: 1, sw: 0.3 };
const A1 = 14.5, A2 = 17, T1 = 16.5, T2 = 16.5, FT = 8.4;

export function solve(p) {
  const pel = frameOf([p.b[0], -p.b[1], 0], p.yaw, p.pp), waist = pel.at(0.4, 5.5, 0), che = frameOf(waist, p.yaw + p.cy, p.cp, [-1.4, -9, 0]), nb = che.at(-0.6, 8.6, 0), ny = p.yaw + p.cy + p.hy;
  const neck = frameOf(nb, ny, p.cp - p.nk), poll = neck.at(1.4, p.nl ?? 8, 0), head = frameOf(poll, ny, p.hd, [-1, -2.4, 0], p.hr), wolf = scaled(frameOf(head.at(-2.4, 6.6), ny - 2, p.hd * 0.6 + p.hw, [0, 0, 0], p.hr), 1.04);
  const cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad);
  const leg = (f, s) => { const top = pel.at(0.6, -1, 4.6 * s), ball = [f[0], -2 - f[1], 5 * s * cy + (f[0] - p.b[0]) * sy * 0.3], an = V.add(ball, [-Math.cos(f[2] * rad) * FT * cy, -Math.sin(f[2] * rad) * FT, -Math.cos(f[2] * rad) * FT * sy * 0.4]), k = ik3(top, an, T1, T2, [1, 0.25, sy * 0.6 + s * 0.3]); return { top, knee: k.mid, ank: k.end, ball: V.add(k.end, V.sub(ball, an)), s }; };
  const arm = (g, a, h, s) => { const top = che.at(0.6, 5.6, 8.6 * s), w = g ? [g[0], -6 - g[1], top[2] * 0.7 + 3 * s] : V.add(top, [a[0], -a[1], a[2]]), k = ik3(top, w, A1, A2, g ? [-1, 0.2, 0.3 * s] : a[3]); return { top, elb: k.mid, wri: k.end, s, g, h }; };
  const S = { p, pel, che, waist, neck, poll, head, wolf, fN: leg(p.fN, 1), fF: leg(p.fF, -1), aN: arm(p.gN, p.aN, p.hN, 1), aF: arm(p.gF, p.aF, p.hF, -1) };
  S.coat = p.loose ? coatLoose(typeof p.loose === 'function' ? p.loose(S) : p.loose) : p.pelt ? coatWorn(S) : null; return S;
}

// ---------------------------------------------------------------- the man
function trunk(S) {
  const { pel, che, neck, p } = S, b = p.br, O = [], E = (fr, f, u, r, rs, k, o) => O.push(ell(fr.at(f, u, r), rs, fr, k, o));
  E(che, 0.4, -0.6, 0, [6.2 + b, 9, 7.2 + b * 0.6], 0); E(che, -1, 4.6, 0, [5.2, 4.6, 8.6], 3); O.push(cone(che.at(-0.6, -6), pel.at(0, 2), 4.6, 5, 4));      // the ribs, the yoke of the shoulders, the loins, thin
  E(pel, -0.4, 0, 0, [5.4, 5.4, 6], 3); for (const s of [1, -1]) { E(pel, -2.6, -1.6, 3 * s, [4.2, 4.6, 3.4], 2); E(che, -4.4, 3, 4.4 * s, [2.2, 4.8, 3], 1.6, { v: 0.05 }); }   // the pelvis, the seat, the blades of the shoulder
  for (let i = 0; i < 6; i++) { const q = V.mix(che.at(-5.8, 7.4, 0), pel.at(-4.6, 3, 0), i / 5); O.push(ell(V.add(q, che.F, -0.5 + Math.sin((i / 5) * Math.PI) * -0.9), [1.5, 1.5, 1.6], che, 0.7, { v: 0.08 })); }        // the knuckles of the spine
  O.push(cone(neck.at(-0.4, -1), neck.at(0.6, 6), 3.6, 3, 2.4)); O.push(cone(che.at(3, 6.4, 2), S.head.at(1, -3.4, 2.4), 1.2, 1, 1)); return O;                                          // the neck and its cord
}
function leg(l, S, far) {
  const O = [], k = far ? 1 : 1.04, d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.ank, l.knee)), bk = V.unit(V.sub(V.mix(l.top, l.ank), l.knee)), c = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk));
  c(l.top, V.add(l.knee, d1, -3), 4.9, 2.6, 0); c(V.add(V.add(l.top, d1, 3), bk, 1.8), V.add(V.add(l.knee, d1, -5), bk, 1), 3.2, 1.9, 1.6);            // the thigh: hardly more than its bone
  c(V.add(l.knee, d1, -1.4), V.add(l.knee, d2, 1.4), 2.9, 2.7, 1); c(V.add(l.knee, d2, 1), V.add(l.ank, d2, -2), 2.5, 1.7, 1.2); c(V.add(V.add(l.knee, d2, 3.4), bk, 1.3), V.add(V.add(l.knee, d2, 8), bk, 0.8), 2.3, 1.6, 1.4);   // the knee, the shin, the calf
  c(l.ank, l.ank, 2.1, 2.1, 1); const d3 = V.unit(V.sub(l.ball, l.ank)); c(l.ank, V.add(l.ball, d3, -1), 2, 2.4, 1.2); c(V.add(l.ank, [-1.4, 0.4, 0]), V.add(l.ank, [-1.6, 0.6, 0]), 1.8, 1.8, 0.8); return O;                   // the ankle, the long foot, the heel off the ground
}
function toes(l, S) { const f = frameOf(l.ball, S.p.yaw * 0.7, 0), O = [ell(f.at(0, 0.3, 0), [3, 2, 3.4], f, 0)], N = []; for (const [r, a] of [[-2.4, 3.4], [-0.4, 4.6], [1.6, 4.8], [3.4, 4]]) { const t = f.at(a, -0.7, r); O.push(cone(f.at(1, 0, r * 0.9), t, 1.4, 1.15, 0.4)); N.push(V.add(t, [1.3, -0.1, 0.4])); } l.nail = N; return O; }
function arm(a, S, far) {
  const O = [], k = far ? 0.98 : 1.02, d1 = V.unit(V.sub(a.elb, a.top)), d2 = V.unit(V.sub(a.wri, a.elb)), ob = V.unit(V.sub(V.mix(a.top, a.wri), a.elb)), c = (p, q, r, s, kk) => O.push(cone(p, q, r * k, s * k, kk));
  O.push(ell(a.top, [3.8, 3.9, 3.4], S.che, 0)); c(V.add(a.top, d1, 1), V.add(a.elb, d1, -2), 3, 2, 2); c(V.add(V.add(a.top, d1, 4), ob, 1), V.add(V.add(a.elb, d1, -4), ob, 0.6), 2, 1.4, 1);
  c(V.add(a.elb, d1, -0.8), V.add(a.elb, d2, 0.8), 2.3, 2.3, 0.8); c(V.add(a.elb, d2, 1), V.add(a.wri, d2, -1), 2.6, 1.6, 1.4); c(a.wri, a.wri, 1.8, 1.8, 0.8); return O;
}
// the hand, long: four fingers of two joints and a thumb. Set down, it stands on its fingertips, each arched and reaching past the last
function hand(a, S) {
  const O = [], N = [], z = a.s; if (a.g) {
    const [gx, up, re] = a.g, w = a.wri, k0 = V.add(w, [3.6, 2, 0]); O.push(cone(w, k0, 1.9, 2.1, 0)); O.push(ell(V.add(w, [2.4, 1.4, 0]), [2.8, 1.8, 3], frameOf(w, S.p.yaw, 30), 1));
    for (const [i, r, kx, ky, tx] of [[0, -2.8, 6.4, -5.6, 14.2], [1, -0.9, 5, -6, 10.8], [2, 1, 3.4, -5.2, 7.2], [3, 2.8, 1.2, -4, 3.8]]) { const q = V.add(k0, [0.2 - i * 0.5, -0.2 + i * 0.3, r * z]), m = [w[0] + (kx + 2.4) * re, -up + ky - 1.2 + i * 0.3, q[2] + r * 0.4 * z], t = [w[0] + tx * re + 1, -up - 0.8, q[2] + r * 0.8 * z]; O.push(cone(q, m, 1.3, 1.15, 0.4)); O.push(cone(m, t, 1.1, 0.8, 0.2)); N.push([V.add(t, [0, -0.3, 0]), V.add(t, [1.8, 0.5, 0])]); }
    { const q = V.add(w, [0.6, 1.4, 2.4 * z]), m = V.add(q, [-0.2, 2.2, 1.4 * z]), t = [m[0] + 1.6, -up - 0.7, m[2]]; O.push(cone(q, m, 1.3, 1.1, 0.5)); O.push(cone(m, t, 1.1, 0.9, 0.3)); }
  } else {
    const [sl, sp, cu] = a.h, f = frameOf(a.wri, S.p.yaw * 0.7, sl); O.push(cone(a.wri, f.at(2.4, 0), 1.9, 2.3, 0)); O.push(ell(f.at(3.4, 0, 0), [3, 2, 3.4], f, 1));
    for (const [r, l, el] of [[-2.8, 1.16, 20], [-1, 1.4, 7], [1, 1.4, -7], [2.8, 1.12, -22]]) { const D = (g) => f.dirOf(Math.cos(g * rad), -Math.sin(g * rad), r * 0.09 * sp), k0 = f.at(5.2, -r * 0.35 * sp, r * z), g = -el * sp * z + cu * 14, k1 = V.add(k0, D(g), 4.4 * l), k2 = V.add(k1, D(g + cu * 58), 4 * l); O.push(cone(k0, k1, 1.25, 1.05, 0.3)); O.push(cone(k1, k2, 1.05, 0.8, 0.2)); N.push([V.mix(k1, k2, 1), V.add(k2, D(g + cu * 88), 3)]); }
    { const q = f.at(1.4, -1, 2 * z), m = f.at(3.4, -3.8, 3 * z), t = f.at(6, -5, 3 * z); O.push(cone(q, m, 1.4, 1.2, 0.5)); O.push(cone(m, t, 1.2, 0.9, 0.3)); N.push([V.mix(m, t, 0.85), V.add(t, V.sub(t, m), 0.5)]); }
  } a.nail = N; return O;
}
// his head: a long bald skull, hollow at the temple and the cheek, the jaw heavy under it
function skull(h) { const O = [], E = (a, b, r, rs, k, o) => O.push(ell(h.at(a, b, r), rs, h, k, o)), T = (a, b, ra, rb, k) => O.push(cone(h.at(...a), h.at(...b), ra, rb, k)); E(-1.2, 1.9, 0, [5.6, 4.7, 4.4], 0); E(1.4, 0, 0, [3.7, 4.4, 3.7], 2);
  for (const s of [1, -1]) { T([3.4, 1.4, 1 * s], [2.4, 1.6, 3.2 * s], 1.25, 1, 0.8); T([3.4, -1.7, 2.4 * s], [0, -1.2, 3.8 * s], 1.2, 0.9, 1); T([-1, -2.2, 3.4 * s], [0.2, -5.4, 2.8 * s], 1.4, 1.2, 1); T([0.2, -5.4, 2.8 * s], [3.8, -6.6, 1 * s], 1.2, 1.35, 1); E(-1.6, -0.6, 4.3 * s, [1.2, 1.8, 0.8], 0.4); }      // the brow, the cheekbone, the corner of the jaw, the jaw, the ear
  T([4.7, 0.8, 0], [6.8, -2, 0], 0.9, 1.1, 0.5); T([4, -3.6, 0], [4, -6.2, 0], 1.8, 1.6, 1.2); return O; }                                                        // the nose, the mouth's own swell, the chin

// ---------------------------------------------------------------- the pelt
// the wolf's face, skinned and stiff: the cap, the brow, the muzzle with no jaw under it, the cheeks hanging as flaps, the ears
const mask = (h) => { const k = h.k, O = [], E = (a, b, r, rs, q) => O.push(ell(h.at(a, b, r), V.mul(rs, k), h, q)), T = (a, b, ra, rb, q) => O.push(cone(h.at(...a), h.at(...b), ra * k, rb * k, q)); E(-1, 0.6, 0, [6.6, 4.6, 6], 0); T([5, 0.4, 0], [19, -1.4, 0], 3.6, 1.6, 2.4); E(19.8, -0.6, 0, [1.6, 1.3, 1.6], 0.5);
  for (const s of [1, -1]) { E(5.8, 2.6, 3 * s, [4.4, 1.6, 2], 0.7); T([7, -1.8, 2.8 * s], [18.6, -2.4, 1.2 * s], 1.8, 1.2, 1); E(-1.4, -3.4, 5.2 * s, [4.2, 4.8, 1.5], 1.6); } return O; };
const ears = (C, s) => { const h = C.wolf, d = C.back ? 1.4 : 0, a = h.at(-1.4, 3, 4 * s), b = h.at(-3 - d, 8.6, 5 * s), c = h.at(-3.6 - d * 2, s > 0 ? 14 : 12.6, 5.2 * s); return { O: [cone(a, b, 3.4, 2.3, 0), cone(b, c, 2.3, 0.45, 0.8)], a, b, c }; };
// a coat: P, the line of its back from the head to the rump, R its breadth there; wolf, the head's own axes; flap: what hangs from its edge [from, to, how
// long]; paw and tail: the lines of a foreleg and of the tail; sw: how it streams
function coatWorn(S) {
  const { che, pel, neck, wolf: h, p } = S, o = p.op, flap = []; for (let i = 0; i < 5; i++) { const t = i / 4, top = V.mix(che.at(-1 - o * 4, 6.4 - o, 7 - o * 1.4), pel.at(-3.4 - o, 0.4, 6 - o), t), l = [12, 13.4, 14, 13, 9][i] - (p.fs || 0) * [1, 1, 0.95, 0.35, 0][i] * (1 - o) + o * [16, 13, 9, 5, 3][i]; const b = V.add(top, [-p.sw * l - 1.4 - t * 1.6, l, 1.6 - o * 2]); flap.push([top, [b[0], Math.min(-4, b[1]), b[2]], l]); }
  const a = V.add(neck.at(0, 3.4, 0), [3.4 - o * 5, 1.4, 5.4]), q = pel.at(-7.6, -3, 0), s = p.sw;
  return { worn: 1, che, sw: s, open: o, back: p.hw < -8, wolf: h, P: [h.at(-3, 0, 0), neck.at(-3.6, 3, 0), che.at(-4.6, 5.6, 0), che.at(-4.4, -2, 0), pel.at(-4, 3.6, 0), pel.at(-4.6, -2.6, 0)], R: [5, 5.4, 7.4, 7.4, 6.6, 4.6], flap,
    paw: [0, 1, 2, 3].map((i) => { const c = V.add(a, [i * (0.9 - s * 2.6), i * 4.2, 0.6 * i]); return [c[0], Math.min(-3.6, c[1]), c[2]]; }), tu: p.tu || 0, tail: [0, 1, 2, 3, 4, 5].map((i) => { const u = p.tu || 0; return [q[0] - lerp(i * (3.4 - o * 2.4) + s * i * 1.6, [0, 2.8, 6, 9.6, 13.4, 16.8][i], u), Math.min(-3, q[1] + lerp(i * (2.2 + i * 0.18 + o * 1.6), -[0, 3.8, 7.4, 10.2, 11, 8.6][i], u)), q[2] - 1]; }) };
}
// ... and off him. pts: six points of its back; head: [turn, pitch, roll]; fl: how long each of its five flaps hangs, fd: which way; thick: how full it is;
// pawd, taild: the way a foreleg and the tail lie, a px of them at a time; dead: its eye out
export function coatLoose(o) {
  const P = o.pts.map((q) => [q[0], q[1], q[2] || 0]), k = o.thick ?? 1, [yaw, pit, roll] = o.head, wolf = scaled(frameOf(V.add(P[0], frameOf([0, 0, 0], yaw, pit, [0, 0, 0], roll || 0).dirOf(3, 0)), yaw, pit, [0, 0, 0], roll || 0), 1.04), fd = o.fd || [-0.1, 1, 0.1], pd = o.pawd || [0, 1], td = o.taild || [-0.8, 0.6], che = frameOf(P[2], 20, 40), low = (q, r) => [q[0], Math.min(-r, q[1]), q[2]];
  const flap = (o.fl || [9, 10, 10, 9, 7]).map((l, i) => { const t = crv(P, 1.4 + i * 0.85), a = [t[0], t[1] + 1, t[2] + 4 * k]; return [a, low(V.add(a, fd, l), 3), l]; }), a = V.add(V.mix(P[1], P[2], 0.6), [...(o.pawAt || [1, 2]), 6 * k]);
  return { che, fr: o.fr, sw: o.sw ?? -fd[0], open: 0, wolf, P, R: (o.r || [4.6, 5, 6.6, 6.6, 5.6, 4]).map((r) => r * k), fine: o.fine, flap, dead: o.dead, paw: [0, 1, 2, 3].map((i) => low(V.add(a, [pd[0], pd[1], 0.15], i * 4), 3.4)), paw2: o.paw2 ? [0, 1, 2, 3].map((i) => low(V.add(V.add(P[1], [o.paw2[3] ?? 3, 2, -4]), [o.paw2[0], o.paw2[1], 0], i * o.paw2[2]), 3.4)) : null, tail: [0, 1, 2, 3, 4, 5].map((i) => low(V.add(P[5], [td[0], td[1], 0], i * (o.tstep ? o.tstep(P[5][1]) : 3.6) + 1), 3)) };
}
const hide = (C) => { const O = []; for (let i = 0; i + 1 < C.P.length; i++) O.push(cone(C.P[i], C.P[i + 1], C.R[i], C.R[i + 1], i ? 3 : 0)); if (C.worn && !C.open) for (const s of [1, -1]) O.push(ell(C.che.at(-0.6, 5.6, 7.6 * s), [5.4, 5, 4.4], C.che, 3)); for (const [a, b] of C.flap) O.push(cone(a, b, 4.8 * (C.fr || 1), 2.6 * (C.fr || 1), 4)); return O; };

export function draw(p) {
  const S = solve(p), C = S.coat, man_ = p.man !== 0, G = [], add = (name, solids, o = {}) => G.push({ name, solids, R: SKIN, cuts: CS, eps: 0.5, ...o }), limb = (q) => { const d = V.unit(q.t === 1 ? q.d : [0, 1, 0]); return axes([0, 0, 0], V.unit(V.cross([0, 0, 1], d)), V.mul(d, -1), [0, 0, 1]); }, fc = (P, q) => (q.t === 1 && V.len(q.d) > 1 ? limb(q) : S.che);
  if (man_) for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { add('leg' + far, leg(l, S, far), { dv: far ? (C ? -0.24 : -0.06) : C?.worn && !p.op ? 0.2 : 0.02, facet: fc, hard: 0.4, ao: 0.42 }); add('toes' + far, toes(l, S), { dv: far ? (C ? -0.2 : -0.06) : C?.worn && !p.op ? 0.16 : 0.06, ao: 0.3, selfSeam: 1.2 }); }
  if (man_) add('trunk', trunk(S), { facet: S.che, hard: 0.35, ao: 0.42, selfSeam: 4, });
  if (man_) for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) { add('arm' + far, arm(a, S, far), { dv: far ? -0.22 : 0.04, facet: fc, hard: 0.4 }); add('hand' + far, hand(a, S), { dv: far ? -0.14 : 0.1, ao: 0.3, selfSeam: 1, cast: 0.1 }); }
  if (man_) add('head', skull(S.head), { facet: S.head, hard: 0.4, eps: 0.4, dv: C?.worn ? 0.02 : 0.04, ao: C?.worn ? 0.24 : 0.36, cast: C?.worn ? 0.06 : 0.1 });
  if (C) {
    add('hide', hide(C), { R: FUR, cuts: CF, dv: -0.12, facet: C.che, hard: 0.3, eps: 0.8, fur: [9, 3.4, 0.08], mat: (P, n) => ({ dv: C.worn && n[0] > 0.35 && P[1] > S.aN.top[1] - 3 ? -0.3 : 0 }) });
    { const P = C.paw; add('paw', [cone(P[0], P[1], 2.9, 2.1, 0), cone(P[1], P[2], 2.1, 1.7, 0.8), cone(P[2], P[3], 1.7, 1.8, 0.8), ell(V.add(P[3], [0.5, 1.4, 0]), [2.3, 2.1, 2.2], C.che, 1)], { R: FUR, cuts: CF, dv: -0.14, eps: 0.5, ao: 0.3, fur: [6, 2.6, 0.1] }); }
    if (C.paw2) { const P = C.paw2; add('paw2', [cone(P[0], P[1], 2.5, 1.8, 0), cone(P[1], P[2], 1.8, 1.5, 0.8), cone(P[2], P[3], 1.5, 1.6, 0.8), ell(V.add(P[3], [0.5, 1.2, 0]), [2, 1.9, 2], C.che, 1)], { R: FUR, cuts: CF, dv: -0.3, eps: 0.5, ao: 0.3 }); }
    add('mask', mask(C.wolf), { R: FUR, cuts: CF, dv: 0.02, facet: C.wolf, hard: 0.55, eps: 0.4, ao: 0.36, mat: (P, n, v) => { const [a, b] = C.wolf.inv(P); if (a > 19.2 && b > -1.6) return { R: NOSE, v: v + 0.06, cuts: [0.34, 0.6, 0.9] }; return { dv: a > 7 && b > 0.6 ? -0.1 : a > 7 && b < -1.2 ? 0.14 : b < -2 ? -0.08 : 0 }; } });
    for (const s of [-1, 1]) { const e = ears(C, s); C['ear' + s] = e; add('ear' + s, e.O, { R: FUR, cuts: CF, dv: s < 0 ? -0.18 : 0, eps: 0.5, ao: 0.3 }); }
  }
  const Q = new Pic(W, H, OX, OY).cast(G).shade().broad(1, 1).tidy(2).seams(1.4), L = Q.bake(); Q.keep ??= new Set();
  if (man_) { bones(L, Q, S); nails(L, Q, S); man(L, Q, S); girdle(L, Q, S); } if (C) { hair(L, Q, C); wolfFace(L, Q, C); }
  if (C) moon(L, Q, FUR, 5); moon(L, Q, SKIN, 3); rim(L, C ? FUR[4] : SKIN[2], { floor: OY, max: 170, keep: Q.keep }); for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0; settle(L, Q.keep); for (const w of p.way || []) swipe(L, Q, w); ink(L); L.d.fill(0, OY * W);
  return { F: { img: L, ox: OX, oy: OY }, S, Q };
}
// a mark on his skin one tone down from what is there: a rib, a tendon, the line of a blade
function mark(L, Q, S, name, P, n = 1) { const id = Q.groups.find((g) => g && g.name === name).id, done = new Set(); for (let i = 0; i + 1 < P.length; i++) for (let t = 0; t <= 10; t++) { const c = V.mix(P[i], P[i + 1], t / 10), [X, Y] = Q.at(c), k = Y * W + X; if (Q.g[k] !== id || done.has(k) || Q.z[k] - c[2] > 3) continue; done.add(k); const j = SKIN.indexOf(L.d[k]); if (j > 0) { L.d[k] = SKIN[Math.max(0, j - n)]; Q.keep.add(k); } } }
function bones(L, Q, S) {
  const { che, p } = S, g = Q.groups.find((q) => q && q.name === 'trunk'), on = (u, a) => skinAt(g, che.at(0, u, 0), V.add(V.mul(che.F, Math.cos(a * rad)), che.N, Math.sin(a * rad))).s;
  for (let i = 0; i < 4; i++) { const u = 2.8 - i * 3.1, P = []; for (let a = 28; a <= 150; a += 12) P.push(on(u - Math.sin((a - 28) / 122 * Math.PI) * 1.4 + (a > 90 ? (a - 90) * 0.03 : 0), a)); mark(L, Q, S, 'trunk', P); }
  mark(L, Q, S, 'trunk', [on(6.4, 40), on(6.8, 70)]); { const l = S.fN, bk = V.unit(V.sub(V.mix(l.top, l.ank), l.knee)), o = V.mul(bk, -1), N = [0, 0, 4.4]; mark(L, Q, S, 'leg0', [V.add(V.add(V.mix(l.top, l.knee, 0.25), bk, 0.6), N), V.add(V.add(V.mix(l.top, l.knee, 0.8), bk, 0.4), N)]); mark(L, Q, S, 'leg0', [V.add(V.add(l.knee, o, 0.6), [-0.4, 2.2, 2.6]), V.add(V.add(l.knee, bk, 1.6), [0, 1, 2.6])]); mark(L, Q, S, 'leg0', [V.add(V.add(V.mix(l.knee, l.ank, 0.3), bk, 0.6), [0, 0, 2.4]), V.add(V.mix(l.knee, l.ank, 0.8), [0, 0, 1.8])]);
    const a = S.aN, ob = V.unit(V.sub(V.mix(a.top, a.wri), a.elb)); mark(L, Q, S, 'arm0', [V.add(V.add(V.mix(a.top, a.elb, 0.3), ob, 0.3), [0, 0, 2.6]), V.add(V.mix(a.top, a.elb, 0.8), [0, 0, 2])]); mark(L, Q, S, 'arm0', [V.add(V.mix(a.elb, a.wri, 0.12), [0, 0, 2.4]), V.add(V.mix(a.elb, a.wri, 0.8), [0, 0, 1.6])]); }
  if (S.coat?.worn) return; mark(L, Q, S, 'trunk', [che.at(-5, 6, 5.4), che.at(-6, 0, 5), che.at(-3, -1.6, 6.6)]);
}
function moon(L, Q, R, hi) { const ok = new Set(R), D = L.d.slice(); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (!ok.has(D[k]) || Q.keep.has(k) || D[k - W] || y > OY - 12) continue; const i = R.indexOf(D[k]); L.d[k] = R[Math.min(R.length - 1, Math.max(i + 1, hi))]; } }
function nails(L, Q, S) {
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) for (const q of l.nail) { const [X, Y] = Q.at(q), k = Y * W + X; if (Y < OY && !(Q.g[k] > 0 && Q.z[k] > q[2] + 2)) { L.d[k] = IVORY[far ? 1 : 2]; Q.keep.add(k); if (!Q.g[k]) Q.g[k] = -1; } }
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) for (const q of a.nail) Q.spike(L, q, 1.3, far ? [DE.bone[1], DE.bone[2], DE.bone[2], DE.bone[3]] : IVORY, { base: 2, up: 3, noLine: true });
}
function man(L, Q, S) {
  const h = S.head, id = Q.groups.find((g) => g && g.name === 'head').id, bare = !S.p.pelt || !!S.p.loose, px = (P, dx, dy, c, z = 1.5) => { const [X, Y] = Q.at(P), k = (Y + dy) * W + X + dx; if (Q.g[k] !== id) return; L.d[k] = c; Q.keep.add(k); };
  const e = h.at(3.3, 0.3, 2.7); for (const [x, y, c] of [[-2, 0, COLD[1]], [-1, 0, COLD[3]], [0, 0, COLD[4]], [1, 0, COLD[2]], [-2, -1, SKIN[0]], [-1, -1, SKIN[0]], [0, -1, SKIN[0]], [1, -1, SKIN[0]], [-1, 1, SKIN[1]], [0, 1, SKIN[1]], [-2, 1, SKIN[1]]]) px(e, x, y, c);          // the eye, deep in
  const m = h.at(4.6, -3.7, 1.4); for (let i = 0; i < 5; i++) px(m, -i, i > 3 ? 1 : 0, INK); if (S.p.jaw > 2) for (let i = 0; i < 3; i++) { px(m, -i, 1, INK); if (S.p.jaw > 6) px(m, -i, 2, INK); } if (S.p.jaw > 2) { px(m, 0, 0, IVORY[1]); px(m, -2, 0, IVORY[1]); }      // the mouth
  if (S.p.jaw > 6) { const r = 1.3 + S.p.jaw * 0.13; for (let v = -r; v <= r; v += 0.4) for (let u = -1.7; u <= 1.9; u += 0.4) { const d = Math.hypot(u / 1.9, v / r); if (d < 1) px(h.at(5 + u, -4 + v, 1.6), 0, 0, INK); } for (const u of [-0.8, 0.8]) { px(h.at(5.4 + u * 0.6, -4 + r * 0.8, 1.6), 0, 0, IVORY[2]); } }
  const n = h.at(5.6, -2.2, 0.8); px(n, 0, 0, SKIN[1]); const q = h.at(0.8, -2.6, 3.6); for (const [x, y] of [[0, 0], [1, 1], [0, 1]]) px(q, x, y, SKIN[1]);                                                                                                           // the nostril, the hollow of the cheek
  if (bare) { const r = h.at(-1.8, -0.6, 4.8); for (const [x, y, c] of [[0, -1, 4], [-1, 0, 3], [0, 0, 0], [0, 1, 1], [-1, 1, 3], [0, 2, 3], [1, 0, 1], [1, -1, 1]]) px(r, x, y, SKIN[c]); for (const [x, y] of [[-3, -2], [-2, -2], [-1, -2], [0, -2], [1, -2]]) px(e, x, y, SKIN[4]); const t = h.at(0.6, 2.4, 4.2); for (const [x, y] of [[0, 0], [0, 1], [-1, 1]]) px(t, x, y, SKIN[2]); }
}
// what he has about his hips in either state: a cord, and a ragged strip of hide hung from it before and behind
function girdle(L, Q, S) {
  const { pel, p } = S, tr = Q.groups.find((g) => g && g.name === 'trunk'), own = new Set([tr.id, ...Q.groups.filter((g) => g && /^leg/.test(g.name)).map((g) => g.id)]), set = (X, Y, z, c, on) => { if (X < 1 || X > W - 2 || Y < 1 || Y >= OY) return; const k = Y * W + X; if (on ? !own.has(Q.g[k]) : Q.g[k] > 0 && !own.has(Q.g[k]) && Q.z[k] > z) return; L.d[k] = c; Q.keep.add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = z; } };
  const strip = (o, len, w, dark) => { const n = len * 2, a0 = (p.st || 0) * rad, body = new Map(); for (let c = 0; c < w; c++) { const own_ = len + [0, -2, 1, -3, 0, -1, 2, -2][c % 8]; let x = o[0] + c - w / 2, y = o[1] + (c - w / 2) * 0.12; for (let i = 0; i <= n; i++) { const t = i / 2; if (t > own_) break; const a = a0 * (0.35 + 0.9 * (t / len)) + (c - w / 2) * 0.012; body.set((Math.round(y + OY)) * W + Math.round(x + OX), [c, t, own_]); x -= Math.sin(a) / 2; y += Math.cos(a) / 2; } }
    for (const k of body.keys()) for (const q of [k - 1, k + 1, k + W]) if (!body.has(q)) set(q % W, Math.floor(q / W), o[2], INK);
    for (const [k, [c, t, l]] of body) { const u = c / (w - 1), i = (u > 0.8 ? 4 : u > 0.5 ? 3 : u > 0.32 ? 1 : 2) - (t < 2 ? 1 : 0) + (t > l - 2 ? 1 : 0) - dark - (u > 0.8 ? 1 : 0); set(k % W, Math.floor(k / W), o[2], HIDE[clamp(i, 0, 5)]); } };
  strip(V.add(pel.at(-4.4, 1.6, 3), [0, 0, 3]), 9, 5, 1); 
  for (let a = -20; a <= 200; a += 4) { const { s, n } = skinAt(tr, pel.at(0, 2.6, 0), V.add(V.mul(pel.F, Math.cos(a * rad)), pel.N, Math.sin(a * rad))); if (n[2] < -0.05) continue; const [X, Y] = Q.at(s); set(X, Y, s[2] + 1, HIDE[a % 16 === 0 ? 2 : 4], 1); set(X, Y + 1, s[2] + 1, HIDE[2], 1); }
  strip(V.add(pel.at(3, 1.4, 5.6), [0, 0, 4]), 13, 7, 0);
}
// the pelt's hair: long locks laid like shingles from the hem up, the light along the crest of it
function hair(L, Q, C) {
  Q.keep ??= new Set(); { const T = C.tail, w = [3.4, 4.6, 5.4, 5.4, 4.4, 2.6]; for (let i = 5; i >= 0; i--) { const a = T[Math.max(0, i - 1)], b = T[Math.min(5, i + 1)], d = V.unit([b[0] - a[0], b[1] - a[1], 0]); for (const [q, l, c] of i === 5 ? [[0, 8, 4]] : [[-0.6, 9, 4 - (i & 1)], [0.6, 9, 2], [0, 10, 3]]) Q.lock(L, [T[i][0] - d[1] * -q * w[i] * 0.5, T[i][1] - d[0] * q * w[i] * 0.5 * -1, -30], d[0] + (C.tu || 0) * d[1] * q * (i & 1 ? 1.7 : 0.9), d[1] - (C.tu || 0) * d[0] * q * (i & 1 ? 1.7 : 0.9), l, 4.6, FUR, c + (i > 3 ? 1 : 0), { root: 0, line: 1 }); } }
  { const e = V.add(C.paw[3], [0.5, 3, 1]); for (const x of [-1.6, 0.2, 2]) Q.spike(L, [V.add(e, [x, 0, 1]), V.add(e, [x + 0.7, 2, 1])], 1.2, IVORY, { base: 1, up: 3, noLine: true }); }
  const g = Q.groups.find((g) => g && g.name === 'hide'), P = C.P, J = (i, k) => hash(i, k, 23) - 0.5, set = [], sw = -0.35 - C.sw * 0.9, lit = (n) => { const l = V.dot(n, LAMP); return l > 0.74 ? 2 : l > 0.42 ? 1 : l > 0.05 ? 0 : -1; };
  let id_ = 0; const lay = (c, d, flow, len, w, b, o = {}) => { id_++; len *= C.fine ?? 1; w *= C.fine ? 0.5 + C.fine * 0.5 : 1; const { s, n } = skinAt(g, c, d); if (n[2] < (o.back ?? -0.3)) return; set.push([s, V.unit(V.add(V.add(flow, n, -V.dot(flow, n) * 0.7), n, o.lift ?? 0.12)), len, w, b + Math.min(o.max ?? 2, lit(n)), o, id_]); };
  for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const t = 0.35 + (i / 8) * 4.4, c = crv(P, t), dn = V.unit(V.sub(crv(P, Math.min(5, t + 0.3)), crv(P, Math.max(0, t - 0.3)))), up = V.unit(V.cross([0, 0, 1], dn)), a = (j * 29 + (i & 1) * 14) * rad, u = up[1] < 0 || up[0] < 0 ? up : V.mul(up, -1); lay(c, V.add(V.mul(u, Math.cos(a)), [0, 0, 1], Math.sin(a)), V.add(V.mul(dn, 1.15 - j * 0.2), [sw * 0.5, 1, 0], 0.25 + j * 0.25), 13.5 + J(i, j) * 5, 4.8, C.worn && j < 2 ? 4 : 3, { up: 4 - j, line: j < 2 ? 2 : 1, back: j ? -0.3 : -0.8, lift: j ? 0.1 : 0.32 }); }
  C.flap.forEach(([a, b, l], i) => { for (let j = 0; j < 3; j++) { const c = V.mix(a, b, 0.2 + j * 0.34); lay(c, [0.1 + J(i, j) * 0.5, 0, 1], [sw + J(i, j + 3) * 0.3, 1, 0], 11 + J(i, j + 5) * 4, 4.8, i ? 2 : 1, { up: 2, line: 1, max: i ? 1 : 0 }); }
    for (const [q, w] of [[-3, 4], [0, 4.4], [2.4, 3.8]]) set.push([V.add(b, [q, -2.4, 2]), V.unit([sw - 0.1 + J(i, q) * 0.3, 1, 0]), 9.5 + J(i, 40 + q) * 8, w, 2 + (q > 0 ? 1 : 0), { up: 1, line: 0, root: 0 }, 200 + i * 5 + q]); });
  for (const q of set.sort((a, b) => b[0][1] - a[0][1])) Q.lock(L, q[0], q[1][0], q[1][1], q[2], q[3], FUR, clamp(q[4], 1, 5), { curl: J(q[6], 71) * 0.7, ...q[5] });
  // the ruff of the hood: over the mask's edge, back on to his neck
  const h = C.wolf; for (const [a, b, l, t, c] of [[1.6, -7, 8, 1.3, 3], [-1.4, -4.4, 9.5, 0.95, 4], [-3.4, -1, 10, 0.6, 3], [-4, 1.6, 10, 0.4, 4]]) Q.lock(L, h.at(a, b, 5.6), ...[-1, t].map((v) => v / Math.hypot(1, t)), l, 5, FUR, c, { up: 6, line: 1, curl: -0.3 });
}
function wolfFace(L, Q, C) {
  const h = C.wolf, E = C.dead ? [INK, INK, FUR[1], FUR[1], FUR[2]] : EYE, px = (X, Y, c) => { const k = Y * W + X; L.d[k] = c; Q.keep.add(k); if (!Q.g[k]) Q.g[k] = -1; }, run = (pts, c) => { for (let i = 0; i + 1 < pts.length; i++) for (let t = 0; t <= 14; t++) px(...Q.at(V.mix(pts[i], pts[i + 1], t / 14)), c); };
  run([h.at(5, -4.4, 4), h.at(7, -3.6, 3.6), h.at(12, -3.7, 2.8), h.at(19, -3.4, 1.4)], INK);                                                                                            // the lip
  const tooth = (P, n) => { const [X, Y] = Q.at(P); for (let y = 0; y < n; y++) { px(X, Y + y, IVORY[y === n - 1 ? 2 : 3]); if (n > 3 && y < n - 2) px(X + 1, Y + y, IVORY[1]); } }; for (const [a, n] of [[7.4, 2], [9.4, 3], [11.4, 2], [13.6, 3], [16.4, 5], [18.8, 2]]) tooth(h.at(a, -4, 2.4), n);
  const [X, Y] = Q.at(h.at(7.6, 0.7, 4.2)); for (const [x, y, c] of [[-2, 0, INK], [-1, 0, E[2]], [0, 0, E[4]], [1, 0, E[2]], [2, 0, INK], [-2, -1, INK], [-1, -1, INK], [0, -1, INK], [1, -1, INK], [-1, 1, INK], [0, 1, INK], [1, 1, FUR[1]], [-3, -2, FUR[5]], [-2, -2, FUR[6]], [-1, -2, FUR[6]], [0, -2, FUR[6]], [1, -2, FUR[5]]]) px(X + x, Y + y, c);
  { const e = C.ear1, m = V.mix(e.a, e.c, 0.42); for (let t = 0; t <= 8; t++) { const q = Q.at(V.add(V.mix(V.mix(e.a, e.c, 0.2), V.mix(e.a, e.c, 0.74), t / 8), [0.6, 0, 3])); px(q[0], q[1], BE.pink[1]); if (t < 5) px(q[0] + 1, q[1], BE.pink[0]); } }                                                                           // inside the ear
  run([h.at(13, 1.6, 1.8), h.at(14, -0.8, 2.6)], FUR[2]); run([h.at(15.6, 1, 1.6), h.at(16.6, -1, 2.2)], FUR[2]);
}
