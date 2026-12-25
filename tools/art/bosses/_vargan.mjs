// Vargan the Crownless, made again: the figure (tools/art/bosses/alpha.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: he was king of the Moonfang when he still walked home as a man in the mornings. He is old. The black has gone out of his coat and left
// iron and silver; the ruff has grown down over his breast like a beard; there is a scar over his nose he does not talk about. The Menagerie took him
// alive, put an iron collar on him, and, for the crowds, put his own crown back on his head: gilt, a little bent, too small for a wolf. He has let
// them. He still has the mantle he was taken in. At half his life he takes the crown off by himself.
//
// HOW HE IS MADE: the way his kin of the woods are (tools/art/foes/redo/lycans/_beast.mjs, which this only borrows from): solid masses on a skeleton,
// looked at once under the engine's one lamp, then the hair laid on lock by lock. The mantle is a cloth of its own, run as a cloth (_vargan_cloth.mjs)
// through every clip, laid over the shape of his back. Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. His own px are the den's.
import { V, C, clamp, lerp, hash, rad, frameOf, axes, ik3, crv, scaled, skinAt, ell, cone, Pic, rim, settle, ink, claws, INK, LIGHT } from '../foes/redo/lycans/_beast.mjs';
import * as PAL from '../palette.mjs';
import { drape } from './_vargan_cloth.mjs';
import { king } from './_vargan_man.mjs';
const { sin, cos, abs, max, min, PI, hypot, floor, round, ceil, pow } = Math;
const { FOES_BEASTS: BE, ENV, BOSSES_2: B2, PHOBOS: PH, FOES_GARRISON_RAW: FG } = PAL;
export const W = 500, H = 390, OX = 240, OY = 290;
export const COAT = ENV.marble, IRON = ENV.iron, GOLD = FG.brass, RED = PH.blood, LINING = PAL.BOSSES_2.oxblood, HORN = [B2.ossein[2], B2.ossein[4], B2.ossein[6], B2.ossein[8]], HORNF = [COAT[1], COAT[3], COAT[4], COAT[5]], EYE = BE.ember, MAW = [BE.petal[0], BE.petal[1], BE.petal[2], BE.petal[3]], NOSE = [BE.sting[0], BE.sting[1], COAT[1], COAT[3]], HIDE = PH.leather;
export const MANE = [COAT[0], COAT[1], COAT[2], COAT[4], COAT[5], COAT[6], COAT[7]];   // the ruff: the same hair with a step left out, for it is long and the light goes in between
const CUT = [0.0, 0.15, 0.31, 0.5, 0.72, 0.98, 1.24], CG = [0.08, 0.22, 0.38, 0.56, 0.76, 0.96], CI = [0.08, 0.24, 0.44, 0.66, 0.9];
const UPA = 38, FOA = 37, THI = 34, SHI = 34, MET = 25, HS = 1.62;

// ---------------------------------------------------------------- the pose
// b: the pelvis [x, height]; yaw: turned to the eye, cy: the chest more than the hips; pp, cp: how far hips and chest lean forward; ny, nk: the neck's turn, and how far above
// level; hd: the face below level, hy, hr: its turn and tilt; jaw: open; ear: 0 up .. 1 laid flat; br: breath
// fN fF: the ball of the foot [x, lift, slope of the long foot (90 upright), toes (0 flat), z]; kd: which way the knees go
// wN wF: the wrist [x, height, z]; eN eF: where the elbow goes; hN hF: the hand [slope below level, spread, curl, roll, turn]
// tl: the tail [slope at the root, bend, bend of its tip]; hack: the hackles up; sh: the far shoulder dropped
// crown: on his head; cwn [x, y] knocked awry; mant: 1 the mantle whole, 0.5 what is left of it, 0 none; cuff; col: the collar; shut: the jaws; lid: the eye (1 open .. 0 shut)
// cl, ch, bd: the cloth, the chain, the beard (never keyed: run through the clip)
export const BASE = { b: [-12, 72], yaw: 24, cy: 6, pp: 12, cp: 30, ny: 2, nk: 34, hd: 12, hy: -4, hr: 0, jaw: 12, ear: 0.25, br: 0, fN: [14, 0, 62, 0, 13], fF: [-20, 0, 58, 0, -13], kd: null,
  wN: [40, 52, 34], wF: [48, 66, -30], eN: [-0.9, -0.35, 0.5], eF: [-0.8, -0.3, -0.5], hN: [52, 1, 0.35, 0, 0], hF: [34, 1, 0.3, 0, 0], tl: [-50, -14, 46], hack: 0.2, sh: 0, crown: 1, cwn: [0, 0], mant: 1, cuff: 1, col: 1, lid: 1, cl: null, ch: null, bd: [0, 0], hs: 0, free: 0, bare: 0 };
export const P = (o) => ({ ...BASE, ...o });

export function solve(p) {
  const pel = frameOf([p.b[0], -p.b[1], 0], p.yaw, p.pp), waist = pel.at(1, 12, 0), che = frameOf(waist, p.yaw + p.cy, p.cp, [-3, -28, 0]), y1 = p.yaw + p.cy + p.ny;
  const neck = frameOf(che.at(12, 19, 0), y1, -p.nk), poll = neck.at(21, 3), head = scaled(frameOf(poll, y1 + p.hy, p.hd, [0, 0, 0], p.hr), HS), jaw = scaled(frameOf(head.at(4, -4.4), y1 + p.hy, p.hd + p.jaw, [4 * HS, -4.4 * HS, 0], p.hr), HS);
  const cy = cos(p.yaw * rad), sy = sin(p.yaw * rad), S = { p, pel, che, neck, poll, head, jaw, waist };
  const leg = (f, s) => { const top = pel.at(2, -2, 12 * s), ball = [f[0], -5 - f[1], f[4] ?? 13 * s], a = f[2] * rad, ho = V.add(ball, [-cos(a) * MET, -sin(a) * MET, -s * 1.5]), k = ik3(top, ho, THI, SHI, p.kd || [1, 0.12, sy * 0.4 + s * 0.22]); return { top, knee: k.mid, hock: k.end, ball, s, toe: f[3] || 0 }; };
  const arm = (w, e, h, s) => { const top = che.at(5, 12 - (s < 0 ? p.sh || 0 : 0), 23 * s), k = ik3(top, [w[0], -w[1], w[2]], UPA, FOA, [e[0], -e[1], e[2]]); return { top, elb: k.mid, wri: k.end, h, s }; };
  S.fN = leg(p.fN, 1); S.fF = leg(p.fF, -1); S.aN = arm(p.wN, p.eN, p.hN, 1); S.aF = arm(p.wF, p.eF, p.hF, -1); S.ring = neck.at(6, -25, 6);
  return S;
}

// ---------------------------------------------------------------- his masses
export function trunk(S) {
  const { pel, che, neck, p } = S, b = p.br, O = [], E = (fr, f, u, r, rs, k, o) => O.push(ell(fr.at(f, u, r), rs, fr, k, o));
  E(che, 0, 0, 0, [23 + b, 30, 22 + b], 0); E(che, 14, -1, 0, [14 + b, 23, 15], 8);                                  // the cage; the keel before it
  O.push(cone(che.at(-3, -18), pel.at(1, 3), 14.5, 13, 10)); O.push(cone(che.at(9, -17), pel.at(8, 4), 9, 7, 7));       // the loins, starved in
  E(pel, -2, 0, 0, [15.5, 16, 15.5], 7); E(che, -9, 15, 0, [17, 15.5, 20], 9);                                        // the croup; the withers
  for (const s of [1, -1]) { const d = s < 0 ? p.sh || 0 : 0; E(che, -10, -2, 12 * s, [11, 21, 10], 5); E(che, 3, 12 - d, 20 * s, [15.5, 17, 12.5], 4); E(che, 16, 6, 11 * s, [11, 14, 9.5], 3.5); }   // the flat of the back, the shoulders, the slabs of the breast
  O.push(cone(che.at(2, 16), neck.at(13, 0), 21, 15, 9)); O.push(cone(che.at(16, 12), neck.at(15, -6), 13, 9.5, 6));      // a bull's neck
  return O;
}
function leg(l, S, far) {
  const fw = S.p.kd ? V.unit([S.p.kd[0], S.p.kd[1], 0]) : S.pel.F, bk = V.mul(fw, -1), O = [], d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.hock, l.knee)), d3 = V.unit(V.sub(l.ball, l.hock)), k = far ? 0.98 : 1; let sg = 0;
  const T = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk, { sg }));
  T(V.add(V.mix(l.top, l.knee, 0.26), fw, 4), V.add(V.mix(l.top, l.knee, 0.66), fw, 3), 13.4, 9.4, 0); T(V.add(l.top, bk, 1.6), V.add(l.knee, d1, -6), 17, 9, 4); T(V.add(l.top, bk, 8), V.add(V.add(l.knee, bk, 6), d1, -5), 13, 7, 3.4);   // the thigh in its three masses
  T(V.add(l.knee, d1, -5), V.add(l.knee, d2, 3), 8.2, 7, 3); sg = 1; T(l.knee, V.add(l.hock, d2, -5), 7.2, 3.9, 4); T(V.add(V.add(l.knee, d2, 5), bk, 2.8), V.add(l.hock, d2, -10), 6.2, 3.2, 3);                  // the stifle, the gaskin
  T(V.add(l.hock, bk, 2), V.add(l.hock, bk, 1.4), 4.3, 4.3, 1.6); sg = 2; T(l.hock, V.add(l.ball, d3, -3), 3.7, 4.7, 2); T(V.add(V.add(l.hock, bk, 2.4), d3, 2), V.add(V.add(l.ball, d3, -5), bk, 2.6), 2, 2.2, 0.8);                                                    // the point of the hock, the long foot
  return O;
}
function paw(l, S) {
  const f = scaled(frameOf(l.ball, S.p.kd ? 0 : S.p.yaw * 0.7, l.toe), 1.7), O = [], N = []; O.push(ell(f.at(-0.4, 0.5, 0), [8, 5.6, 8.2], f, 0));
  for (const [r, a] of [[-3.6, 4.6], [-1.2, 6.6], [1.4, 6.9], [3.9, 5.2]]) { O.push(cone(f.at(1.2, 1, r), f.at(a - 1.2, 0.7, r * 1.3), 3.3, 3.3, 0.3)); O.push(cone(f.at(a - 1.2, 0.7, r * 1.3), f.at(a + 0.6, -0.7, r * 1.36), 3.3, 2.3, 0.5)); N.push([f.at(a + 1, 0.2, r * 1.36), f.at(a + 3.2, 0.2, r * 1.4), f.at(a + 5.4, -2.4, r * 1.44)]); }
  return { O, N };
}
function arm(a, S, far) {
  const k = far ? 1 : 1.04, O = [], d1 = V.unit(V.sub(a.elb, a.top)), d2 = V.unit(V.sub(a.wri, a.elb)), ob = V.unit(V.sub(V.mix(a.top, a.wri), a.elb)), o = V.mul(ob, -1); let sg = 0; const T = (p, q, r, s, kk) => O.push(cone(p, q, r * k, s * k, kk, { sg }));
  O.push(ell(V.add(a.top, d1, 1), [14, 15.5, 12.5], S.che, 0, { sg })); T(V.add(a.top, d1, 5), V.add(a.elb, d1, -5), 11.4, 8, 5); T(V.add(V.add(a.top, d1, 12), ob, 4.6), V.add(V.add(a.elb, d1, -9), ob, 3), 7.4, 5.4, 2.6); T(V.add(V.add(a.top, d1, 10), o, 4), V.add(V.add(a.elb, d1, -6), o, 2.4), 7.6, 5.4, 2.6);   // the ball of the shoulder; before the arm and behind it
  sg = 1; T(V.add(a.elb, d1, -3), V.add(a.elb, d2, 3), 7.6, 8, 3); T(V.add(a.elb, d2, 3), V.add(a.wri, d2, -2), 9.8, 5.6, 4); T(V.add(V.add(a.elb, d2, 2), o, 3), V.add(V.add(a.elb, d2, 22), o, 1.4), 7.2, 4, 2.6); T(V.add(V.add(a.elb, d2, 3), ob, 3), V.add(V.add(a.elb, d2, 20), ob, 1), 6.2, 3.6, 2.4);
  return O;
}
// the hand: a broad back, four fingers of two joints and a thumb, each with its claw
export function hand(a, S) {
  const [sl, sp, cu] = a.h, z = 1.5, f = frameOf(a.wri, S.p.yaw * 0.6 + (a.h[4] || 0), sl, [0, 0, 0], a.h[3] || 0), O = [], N = [];
  O.push(cone(a.wri, f.at(3 * z, 0, 0), 6, 5.6, 0)); O.push(ell(f.at(6 * z, 0, 0), [6.2 * z, 3.7 * z, 6.6 * z], f, 2.4));
  for (const [r, l, u, el] of [[-5.2, 0.92, 0.4, 13], [-1.8, 1.1, 0.6, 3], [1.8, 1.1, 0.4, -7], [5.2, 0.92, 0, -18]]) {
    const y = r * 6 * sp, c1 = cu * 40 + el * sp * -0.8, c2 = cu * 92 + el * sp * -0.8, D = (ang) => { const c = cos(ang * rad), s = sin(ang * rad), q = sin(y * rad); return V.unit(f.dirOf(c, -s, q)); };
    const hk = cu < -0.2 ? -1 : 1, k0 = f.at(9 * z, u * z, r * z), k1 = V.add(k0, D(c1 - 10), 5.2 * l * z), k2 = V.add(k1, D(c2), 4 * l * z), k3 = V.add(k2, D(c2 + 10 * hk), 3.6 * z), k4 = V.add(k3, D(c2 + 42 * hk), 4.4 * z);
    O.push(ell(k0, [2.7 * z, 2.7 * z, 2.7 * z], f, 1)); O.push(cone(k0, k1, 2.35 * z, 2.1 * z, 0.8)); O.push(cone(k1, k2, 2.2 * z, 1.75 * z, 0.4)); N.push([k2, k3, k4]);
  }
  { const k0 = f.at(2.2 * z, -1.4 * z, 3.8 * z * a.s), k1 = f.at(5.4 * z, -4.6 * z, 5.6 * z * a.s), k2 = f.at(8.6 * z, -7.4 * z, 5.8 * z * a.s); O.push(cone(k0, k1, 2.6 * z, 2 * z, 1)); N.push([k1, V.mix(k1, k2, 0.7), V.add(k2, f.U, -2.4)]); }
  return { O, N, f };
}
// the head, along the face from the poll (a), up off the brow line (b), out to the near side (r)
function skull(h) {
  const k0 = h.k, O = [], E = (a, b, r, rs, k, o) => O.push(ell(h.at(a, b, r), V.mul(rs, k0), h, k, o)), T = (a, b, ra, rb, k, o) => O.push(cone(h.at(...a), h.at(...b), ra * k0, rb * k0, k, o));
  E(4, 0.4, 0, [8.4, 6.8, 7], 0); T([-4, -1, 0], [4, 0, 0], 7.8, 7, 4); T([9.6, 1, 0], [27, -1.1, 0], 4.5, 2.7, 2.2); E(27.6, 0, 0, [2.3, 2.2, 2.5], 0.8);     // the brain-case, the bridge of the nose, the nose
  for (const s of [1, -1]) { E(9.6, 3.6, 3.7 * s, [5.4, 2.1, 2.7], 1); E(5.6, -3.2, 5.4 * s, [6.4, 4.8, 3], 2.6); T([12, -2.6, 2.9 * s], [26, -3, 1.7 * s], 3.4, 2.3, 1.6); E(14.6, 1.4, 2.9 * s, [3.4, 1.3, 1.5], 0.8); E(23.6, -2.2, 2.2 * s, [2.8, 2.2, 1.5], 0.8); }     // the shelf of the brow, the cheek, the lip, the bone under the eye, the pad the whiskers grow on
  return O;
}
const jawSolids = (j) => { const k = j.k; return [cone(j.at(4, -7, 3.2), j.at(22.6, -6.9, 1), 3 * k, 1.6 * k, 0), cone(j.at(4, -7, -3.2), j.at(22.6, -6.9, -1), 3 * k, 1.6 * k, 3), cone(j.at(0, -5.4, 0), j.at(9, -7.6, 0), 5 * k, 3.2 * k, 3)]; };
function ear(S, far) { const h = S.head, s = far ? -1 : 1, e = clamp(S.p.ear), f = far ? 3.4 : -1.4, a = h.at(f + 0.4, 4.4, 5 * s), b = h.at(f - 1.6 - e * 5, 10.6 - e * 4.6, 6.6 * s), c = h.at(f - 3 - e * 11, 19 - e * 13, 7 * s), k = HS; return { O: [cone(a, b, 4.6 * k, 3.3 * k, 0), cone(b, c, 3.3 * k, 0.5, 2)], cut: [cone(V.add(V.mix(a, b, 0.4), h.N, 3.6 * k), V.add(V.mix(b, c, 0.55), h.N, 1.8 * k), 2.5 * k, 0.5, 0)], a, b, c }; }
// the crown: a band of gilt with six points and a ball on each, one of them bent; it was cut for a man
export function crownOn(h, p, k = 0.88) {
  const [ox, oy] = p.cwn || [0, 0], c = h.at(3.2 + ox, 7.2 + oy, 0), tilt = -8 + ox * 4, fr = frameOf(c, 0, 0), F = h.dirOf(cos(tilt * rad), sin(tilt * rad), 0), U = h.dirOf(-sin(tilt * rad), cos(tilt * rad), 0), N = h.N, R = 9 * k, O = [], B = [], at = (a, u, r = R) => V.add(V.add(V.add(c, F, cos(a) * r), N, sin(a) * r), U, u); void fr;
  const n = 20; for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI; O.push(cone(at(a, 0), at(b, 0), 1.8 * k, 1.8 * k, 0)); O.push(cone(at(a, 2.8 * k), at(b, 2.8 * k), 1.3 * k, 1.3 * k, 0.5)); }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * PI + 0.42, bent = i === 1, t = at(a, bent ? 10 * k : 13.6 * k, R + (bent ? 6 : 1.8) * k); O.push(cone(at(a, 2.6 * k), t, 2.3 * k, 0.5 * k, 0.6)); B.push(ell(t, [1.7 * k, 1.7 * k, 1.7 * k], { F, U, N }, 0)); }
  return { O, B, top: at(0, 10, 0), c };
}

// ---------------------------------------------------------------- the hair on a limb: three planes, broken into one another in points that ride with the bone
function planes(bones, o = {}) {
  const B = bones.map(([a, b]) => { const l = hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; let f = [d[1], -d[0]]; if (f[0] * 0.48 - f[1] * 0.62 < 0) f = [-f[0], -f[1]]; return { a, d, f, l }; });
  return (q0, n, v, q) => { const g = q.sg || 0, m = g ? 1 : 0.3, { a, d, f, l } = B[g], al = (q0[0] - a[0]) * d[0] + (q0[1] - a[1]) * d[1], s = n[0] * f[0] + n[1] * f[1], pt = (len, ph) => 1 - ((((al + ph) % len) + len) % len) / len, L0 = o.len ?? 15;
    let i = s > 0.66 - 0.3 * m * pt(L0 * 0.8, 5 + g * 7) ? 5 : s > 0.24 - 0.44 * m * pt(L0, 3 + g * 4) ? 4 : s > -0.3 - 0.4 * m * pt(L0 + 2, g * 5) ? 3 : s > -0.86 ? 2 : 1; if (g === 1 && al < (o.under ?? 0) + s * 3) i -= 1; if (v < 0.17) i -= 1; if (v < 0) i -= 1; if (g === 0 && o.haunch && al < l * 0.72 - 5 * pt(L0, 8)) i += 1; void l; return { i: clamp(i - (o.dark || 0), 0, 6) }; };
}
// the tail: a brush, thin at the root, thick past the middle, white at the point
function tailRun(S, n = 13) { const [r, b, t] = S.p.tl, pts = [], q = S.pel.at(-13, 5, 0); let x = q[0], y = q[1], a = 180 - r; for (let i = 0; i < n; i++) { pts.push([x, S.p.free ? y : min(y, -6), q[2] - 2 - i * 0.9]); const st = 6.6; x += cos(a * rad) * st; y -= sin(a * rad) * st; a += i < 6 ? b / 6 : t / 6; } return pts; }
const tailW = (t) => (t < 0.6 ? 4.6 + 9 * Math.pow(sin((t / 0.6) * PI / 2), 1.7) : 13.6 * Math.pow(max(0, 1 - (t - 0.6) / 0.405), 0.82));
function brush(L, Q, S, tp) {
  const n = tp.length - 1, N = 110, C0 = [], lie = (t) => { const q = crv(tp, t * n), a = crv(tp, clamp(t - 0.03) * n), b = crv(tp, clamp(t + 0.03) * n), d = V.unit([b[0] - a[0], b[1] - a[1], 0]), u = -d[0] > 0 ? [-d[1], d[0]] : [d[1], -d[0]]; return { q, d, u: u[1] < 0 ? u : [-u[0], -u[1]] }; };
  for (let i = 0; i <= N; i++) C0.push(lie(i / N)); const xs = C0.map((c) => c.q[0] + OX), ys = C0.map((c) => c.q[1] + OY), zAt = (b) => C0[b].q[2], free = (j, b) => !Q.g[j] || Q.z[j] < zAt(b);
  for (let Y = max(0, floor(min(...ys) - 16)); Y <= min(S.p.free ? H - 1 : OY - 1, max(...ys) + 16); Y++) for (let X = max(0, floor(min(...xs) - 16)); X <= min(W - 1, max(...xs) + 16); X++) {
    const j = Y * W + X; let m = 1e9, b = 0; for (let i = 0; i <= N; i++) { const d = (X + 0.5 - xs[i]) ** 2 + (Y + 0.5 - ys[i]) ** 2; if (d < m) { m = d; b = i; } } if (!free(j, b)) continue;
    const t = b / N, c = C0[b], w = tailW(t), dx = X + 0.5 - xs[b], dy = Y + 0.5 - ys[b], s = (dx * c.u[0] + dy * c.u[1]) / (w || 1); if (abs(s) > 1 || Math.sqrt(m) > w + 0.6) continue;
    const L0 = t * 80, pt = (len, ph) => 1 - (((L0 + ph + s * 5) % len) + len) % len / len, tip = t > 0.8 + 0.08 * s - 0.3 * pt(12, 1) * (s > -0.6 ? 1 : 0.5); let i = s > 0.62 + 0.3 * pt(17, 9) ? 5 : s > 0.14 + 0.44 * pt(19, 2) ? 4 : s > -0.5 + 0.4 * pt(16, 6) ? 3 : 2; if (t < 0.1) i--; if (tip) i += 1;
    L.d[j] = COAT[clamp(i, 1, 6)]; Q.g[j] = -1; Q.z[j] = zAt(b) - 0.4;
  }
  const hang = (t, s, tilt, l, w, b) => { const c = lie(t), e = tailW(t); Q.lock(L, [c.q[0] + c.u[0] * s * e, c.q[1] + c.u[1] * s * e, c.q[2] - 1 - (s > 0 ? 2 : 0)], c.d[0] - c.u[0] * tilt, c.d[1] - c.u[1] * tilt, l, w, COAT, b, { root: 0, up: 3.2, noLine: true }); };
  for (const [t, l, w, b] of [[0.2, 12, 6, 2], [0.32, 16, 8, 2], [0.46, 18, 9, 3], [0.6, 16, 8, 3]]) hang(t, -0.62, 0.6, l, w, b);
  for (const [t, l, w, b] of [[0.24, 14, 7, 4], [0.42, 15, 7, 4], [0.6, 14, 7, 5]]) hang(t, 0.6, -0.36, l, w, b);
  hang(0.72, 0.5, -0.4, 17, 7, 5); hang(0.74, -0.5, 0.5, 17, 7.4, 4);
}

// ---------------------------------------------------------------- him
export function build(p) {
  const S = solve(p), h = S.head, G = [], add = (name, solids, o = {}) => G.push({ name, solids, R: COAT, cuts: CUT, ...o }), limb = (q) => axes([0, 0, 0], V.unit(V.cross([0, 0, 1], V.unit(q.t === 1 ? q.d : [0, 1, 0]))), V.mul(V.unit(q.t === 1 ? q.d : [0, 1, 0]), -1), [0, 0, 1]);
  const fc = (_, q) => (q.t === 1 ? limb(q) : S.che), SH = [19, 6.4, 0.1], FAR = -0.17;
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { const w = paw(l, S);
    add('leg' + far, leg(l, S, far), { dv: far ? FAR : 0.02, facet: fc, hard: 0.6, cast: far ? 0.17 : 0.06, ao: 0.46, mat: planes([[l.top, l.knee], [l.knee, l.hock], [l.hock, l.ball]], { under: 8, dark: far ? 2 : 1, haunch: far ? 0 : 1, len: 12 }) }); add('paw' + far, w.O, { dv: far ? FAR : 0.08, eps: 0.6, ao: 0.5, selfSeam: 1.1 }); l.nail = w.N; }
  add('trunk', trunk(S), { facet: () => S.che, hard: 0.5, fur: SH, selfSeam: 6, cast: 0.1, ao: 0.42, mat: (q) => { const c = S.che.inv(q), z = hash(floor(c[1] / 7), 3) * 5; return { dv: c[0] > 6 + z ? 0.1 : c[0] < -6 + z ? -0.16 : -0.04 }; } });
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) { const w = hand(a, S); a.hand = w;
    add('arm' + far, arm(a, S, far), { dv: far ? FAR : 0, facet: fc, hard: 0.45, mat: planes([[a.top, a.elb], [a.elb, a.wri]], { len: 16, dark: far ? 2 : 1 }) }); add('hand' + far, w.O, { dv: far ? FAR + 0.02 : 0.06, eps: 0.6, ao: 0.42, selfSeam: 1.6 });
    if (p.cuff && !far) { const d = V.unit(V.sub(a.wri, a.elb)), p0 = V.mix(a.elb, a.wri, 0.62), p1 = V.mix(a.elb, a.wri, 1.0), len = V.len(V.sub(p1, p0)); add('cuff', [cone(p0, p1, 9.8, 7.8, 0)], { R: GOLD, cuts: CG, dv: 0.02, eps: 0.5, ao: 0.3, cast: 0.1, keep: (q) => { const t = V.dot(V.sub(q, p0), d); return t > -0.4 && t < len + 0.4; }, mat: (q) => { const t = V.dot(V.sub(q, p0), d); return { dv: t < 2.6 || t > len - 2.6 ? 0.22 : t < 3.8 || t > len - 3.8 ? -0.34 : abs(t - len / 2) < 0.8 ? -0.22 : -0.04 }; } }); } }
  if (p.col) { const n = S.neck, c0 = n.at(4, -2.6, 0), c1 = n.at(11.4, -3.6, 0), d = n.F; add('collar', [cone(c0, c1, 21.4, 20.6, 0)], { R: IRON, cuts: CI, eps: 0.6, ao: 0.4, dv: 0.06, keep: (q) => { const t = V.dot(V.sub(q, c0), d); return t > -0.6 && t < 8; }, mat: (q) => { const t = V.dot(V.sub(q, c0), d); return { dv: t < 1.4 || t > 6.2 ? 0.2 : t < 2.4 || t > 5.2 ? -0.24 : 0 }; } }); }
  add('jaw', jawSolids(S.jaw), { dv: 0.02, eps: 0.6 });
  if (p.jaw > 2) add('gullet', [cone(V.mix(h.at(7, -5.4), S.jaw.at(7, -5.4)), V.mix(h.at(21, -5), S.jaw.at(21, -6)), (2.6 + p.jaw * 0.06) * HS, (1.5 + p.jaw * 0.06) * HS, 0)], { R: MAW, cuts: [0.3, 0.52, 0.8], noShadow: true, noSeam: true });
  add('head', skull(h), { facet: h, hard: 0.6, eps: 0.6, selfSeam: 4, mat: (q, n, v) => { const [a, b] = h.inv(q); if (a > 26 && b > -1.6) return { R: NOSE, v: v + 0.06, cuts: [0.34, 0.6, 0.9] }; return { dv: a > 14 && b > 1.1 ? 0.04 : a > 12 && b < 0.4 - (a - 12) * 0.05 ? 0.3 : b < -2 && a > 2 ? 0.22 : b > 3.4 && a > 5 ? 0.1 : a > 4 && b > -1 ? -0.16 : -0.06 }; } });
  for (const far of [1, 0]) { const e = ear(S, far); add('ear' + far, e.O, { dv: far ? -0.2 : 0.02, eps: 0.5, ao: 0.3 }); h['ear' + far] = e; if (!far && S.p.ear < 0.8) add('earin', e.cut, { R: [RED[0], RED[1], COAT[2], COAT[3]], cuts: [0.3, 0.55, 0.8], noShadow: true, keep: (q) => h.inv(q)[2] > 7.2 }); }
  if (p.held) { const a = S.aN.hand.f, b = S.aF.hand.f, q = p.held === 1 ? V.add(V.mix(a.at(17, -2), b.at(17, -2)), [0, 0, 6]) : a.at(17, -8); p.crown = 0; const c = crownOn(frameOf(V.add(q, [-2, 6, 0]), 0, p.held === 1 ? 0 : -20), { cwn: [0, 0] }); S.crown = c; add('crown', c.O, { R: GOLD, cuts: CG, eps: 0.4, ao: 0.4, cast: 0.1, dv: 0.06, selfSeam: 3 }); add('balls', c.B, { R: GOLD, cuts: CG, eps: 0.4, ao: 0.2, dv: 0.16 }); }
  if (p.crown) { const c = crownOn(h, p); S.crown = c; add('crown', c.O, { R: GOLD, cuts: CG, eps: 0.4, ao: 0.4, cast: 0.1, dv: 0.06, selfSeam: 3 }); add('balls', c.B, { R: GOLD, cuts: CG, eps: 0.4, ao: 0.2, dv: 0.16 }); }
  return { S, G };
}

// what the mantle may not go into, besides the trunk
// (bare: an arm swung up behind him is thrown clear of the rags, and they hang from the shoulder behind it)
const off = (S) => S.p.mant < 1 && S.p.bare > 0.3;
export const bodies = (S) => [...arm(S.aN, S, 0).slice(0, off(S) ? 1 : 5), ...arm(S.aF, S, 1).slice(0, 3), ...leg(S.fN, S, 0).slice(0, 4), ...leg(S.fF, S, 1).slice(0, 4)];
export function draw(p) {
  const { S, G } = build(p), h = S.head, Q = new Pic(W, H, OX, OY).cast(G); if (p.cl && p.mant) drape(Q, p.cl, p, { RED, LINING, CR: [0.12, 0.3, 0.5, 0.74, 1.0], GILT: [GOLD[1], GOLD[2], GOLD[3], GOLD[4], GOLD[5]], solids: [...trunk(S), ...bodies(S), ...(off(S) ? [] : arm(S.aN, S, 0).slice(5, 8)), ...leg(S.fN, S, 0).slice(4, 6)] });
  Q.shade().broad(1, 1).tidy(2).seams(1.8); const L = Q.bake(); Q.keep = new Set(); const tp = tailRun(S);
  const bare = p.cl && p.mant ? L.d.slice() : null; coat(L, Q, S, tp); if (bare) sheet(L, Q, bare); if (p.mant) brooch(L, Q, S); if (p.ch) chain(L, Q, p.ch); face(L, Q, S);
  rim(L, COAT[3], { floor: OY, max: 170, keep: Q.keep });
  if (!p.free) for (let k = OY * W; k < L.d.length; k++) L.d[k] = 0;
  settle(L, Q.keep); ink(L); if (!p.free) for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0;
  for (const m of p.smear || []) claws(L, Q, { R: SMEAR, ...m });
  return { L, S, Q, h };
}
// no tip of his fur pricks up through the mantle: hair with the red all round it goes back under
function sheet(L, Q, bare) {
  const red = (k) => Q.g[k] > 0 && Q.groups[Q.g[k]].name === 'mantle', on = new Set(); for (let k = 0; k < bare.length; k++) if (bare[k] !== L.d[k] && red(k)) on.add(k);
  for (const k0 of [...on]) { if (!on.has(k0)) continue; const isle = [k0], seen = new Set(isle); let whole = true; for (let i = 0; i < isle.length; i++) for (const m of [isle[i] - 1, isle[i] + 1, isle[i] - W, isle[i] + W]) if (on.has(m)) { if (!seen.has(m)) { seen.add(m); isle.push(m); } } else if (!red(m)) whole = false; for (const k of isle) { on.delete(k); if (whole) L.d[k] = bare[k]; } }
}
export const SMEAR = [COAT[3], COAT[5], COAT[6], COAT[7]];

// ---------------------------------------------------------------- the long hair
// a lock: a swept blade of hair that parts into two points near its end, its upper edge lit, its lower in shade, ink only under the points
function hair(L, Q, p, dx, dy, len, w, R, base, o = {}) {
  const x = p[0] + OX, y = p[1] + OY, z = p[2] + (o.up ?? 2), n = ceil(len * 1.6), cu = (o.curl || 0) / n, P = []; let a = Math.atan2(dy, dx), px = x, py = y;
  for (let i = 0; i <= n; i++) { P.push([px, py, cos(a), sin(a)]); px += cos(a) * len / n; py += sin(a) * len / n; a += cu; }
  const x0 = max(0, floor(min(...P.map((q) => q[0])) - w)), x1 = min(W - 1, ceil(max(...P.map((q) => q[0])) + w)), y0 = max(0, floor(min(...P.map((q) => q[1])) - w)), y1 = min(H - 1, ceil(max(...P.map((q) => q[1])) + w)), body = new Map(), up = -P[0][3] * LIGHT[0] + P[0][2] * LIGHT[1] > 0 ? 1 : -1;
  for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) {
    let m = 1e9, b = 0; for (let i = 0; i <= n; i++) { const d = (X + 0.5 - P[i][0]) ** 2 + (Y + 0.5 - P[i][1]) ** 2; if (d < m) { m = d; b = i; } }
    const t = b / n, q = P[b], hw = (w / 2) * (t < 0.34 ? 0.55 + t * 1.32 : 1 - 0.34 * ((t - 0.34) / 0.66)), s = (((X + 0.5 - q[0]) * -q[3] + (Y + 0.5 - q[1]) * q[2]) / hw) * up; if (abs(s) > 1.02 || m > (hw + 0.6) ** 2) continue;
    const e = (t - 0.52) / 0.48, r = s > -0.1 ? abs(s - 0.42) / 0.6 : abs(s + 0.55) / 0.5, far = s > -0.1 ? 1 : 0.76; if (e > 0 && r > pow(max(0, 1 - e / far), 0.8)) continue;   // two points, the upper one the longer
    body.set(Y * W + X, t < 0.16 ? -1 : s > 0.36 ? 1 : s < -0.42 ? -1 : 0);
  }
  const free = (k) => k >= 0 && k < Q.g.length && (!Q.g[k] || Q.z[k] < z) && (!o.on || (Q.g[k] > 0 && o.on.test(Q.groups[Q.g[k]].name))) && !(o.under && Q.g[k] > 0 && Q.groups[Q.g[k]].name === 'mantle'), D = R[max(0, base - 2)];
  if (o.ink !== 0) for (const [k] of body) { const X = k % W + 0.5 - x, Y = floor(k / W) + 0.5 - y; if (X * dx + Y * dy < len * (o.from ?? 0.6)) continue; for (const q of [k + W]) if (!body.has(q) && free(q) && L.d[q]) L.d[q] = D; }
  for (const [k, d] of body) if (free(k)) { L.d[k] = R[clamp(base + d, 0, R.length - 1)]; if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = z - 0.5; } }
}
function coat(L, Q, S, tp) {
  const { che, neck, head: h, pel, p, jaw } = S, J = (i, k) => hash(i, k, 7) - 0.5, wd = p.hs || 0, hk = p.hack || 0, grp = (n) => Q.groups.find((g) => g && g.name === n), tr = grp('trunk'), set = [];
  const lit = (n) => { const l = n[0] * 0.48 - n[1] * 0.62 + n[2] * 0.62; return l > 0.82 ? 1 : l > 0.2 ? 0 : -1; };
  const lay = (g, c, d, flow, len, w, R, base, o = {}) => { const { s, n } = skinAt(g, c, d); if (n[2] < (o.back ?? -0.25)) return; const f = V.unit(V.add(V.add(flow, n, -V.dot(flow, n) * (o.by ? 0.3 : 0.8)), o.by || n, o.lift ?? 0.12)); set.push({ P: s, d: f, len, w, R, b: base + (o.flat ? 0 : lit(n)), o }); };
  const free = (q, d, len, w, R, base, o = {}) => set.push({ P: q, d: V.unit(d), len, w, R, b: base, o });
  brush(L, Q, S, tp);
  const back = V.mul(neck.F, -1), down = [0, 1, 0], near = che.N, drag = V.mul([1, 0, 0], -wd);
  // the crest: from between his ears down the back of the neck to the withers, over the collar of the mantle: long silver blades that stand up when he is angry
  for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { if (p.mant && (i > 5 || (i === 5 && j > 0) || (i === 4 && j > 2) || (i === 3 && j > 4))) continue; const t = -8 + j * 21 + (i & 1) * 10, c = neck.at(17 - i * 5.4, -1), dr = V.add(V.mul(neck.U, cos(t * rad)), neck.N, sin(t * rad)); lay(tr, c, dr, V.add(V.add(V.mul(back, 1.4 - j * 0.2), down, 0.1 + j * 0.3), drag), 21 + J(i, j) * 9 - j + hk * (j < 2 ? 7 : 2) - (i === 0 ? 4 : 0), 7.4 + J(j, i) * 1.6, MANE, j === 0 ? 5 : j > 3 ? 3 : 4, { up: 8 - j, under: i > 3 || j > 2 ? 1 : 0, by: dr, lift: (j ? 0.12 : 0.3) + min(1, hk) * (j ? 0.34 : 0.62) }); }
  // the ruff of his breast: a king's beard of it, from under the jaw down over the collar to the keel
  for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { const t = 104 - j * 20 - (i & 1) * 10, n1 = i < 4, c = n1 ? neck.at(12 - i * 5.4, -3) : che.at(6, 13 - (i - 4) * 7.4), F0 = n1 ? V.mul(neck.U, -1) : che.F, dr = V.add(V.mul(F0, sin(t * rad)), near, cos(t * rad) + 0.12), k = max(0, i - 6); lay(tr, c, dr, V.add(V.add(V.mul(che.F, 0.2 - j * 0.1), down, 1), drag), 20 + J(i, j + 11) * 8 - k * 2.6, 7.2 + J(j, i + 5) * 1.6 - k * 0.8, MANE, 4 - (j === 0 && i > 3 ? 1 : 0) - (j > 4 || i > 6 ? 1 : 0), { up: n1 ? 4 : 3, under: 1, back: -0.35, lift: 0.08 }); }
  // the cheek, over the root of the crest, and the beard under the chin
  for (const [a, b, l, tilt, w] of [[5.4, -8, 13, 1.3, 6.4], [3.4, -5.6, 16, 0.9, 7], [1.4, -3, 18, 0.6, 7.4], [0, -0.2, 18, 0.36, 7.4], [-0.6, 2.6, 16, 0.14, 7], [0.4, 5.2, 13, -0.06, 6]]) free(h.at(a, b, 6.8), V.add(V.add(V.mul(h.F, -1), down, tilt), drag), l, w, MANE, 5, { up: 7 });
  const [bx, by] = p.bd || [0, 0]; for (const [a, l, w, r, b] of [[4, 19, 8.6, 3.4, 4], [9.4, 17, 8, 3, 4], [14.6, 14, 7, 2.4, 5], [19, 9.6, 5.6, 1.8, 5]]) free(jaw.at(a, -8.6, r), [-0.24 + bx * 0.05, 1, 0], l + by, w, MANE, b, { up: 3, curl: -0.4 + bx * 0.04 });
  for (const q of set.sort((a, b) => b.P[1] - a.P[1] || a.P[0] - b.P[0])) hair(L, Q, q.P, q.d[0], q.d[1], q.len, q.w, q.R, clamp(q.b, 2, 6), { curl: J(round(q.P[0]), round(q.P[1])) * 0.6, ...q.o });
  // the same hair, shorter, over the haunch and the shoulder
  { const fw = p.kd ? V.unit([p.kd[0], p.kd[1], 0]) : pel.F, l = S.fN, d1 = V.unit(V.sub(l.knee, l.top)), g = grp('leg0'), a = S.aN, u = V.unit(V.sub(a.elb, a.top)), o = V.unit(V.sub(a.elb, V.mix(a.top, a.wri))), ga = grp('arm0'), coatOf = (g, c, dr, flow, len, w, b) => { const { s, n } = skinAt(g, c, dr); if (n[2] < 0.05) return; const f = V.unit(V.add(V.add(flow, n, -V.dot(flow, n) * 0.8), n, 0.06)); fur.push([s, f, len, w, b + lit(n)]); }, fur = [];
    for (const [t, q, ln, w] of [[0.02, 62, 24, 8.4], [0.06, 14, 25, 8.6], [0.1, -38, 22, 8], [0.42, 44, 22, 7.6], [0.46, -8, 22, 7.6], [0.5, -56, 18, 7], [0.78, 20, 16, 6.4]]) coatOf(g, V.add(V.mix(l.top, l.knee, t), fw, -3), V.add(V.mul(fw, sin(q * rad)), [0, 0, 1], cos(q * rad)), V.add(d1, fw, -0.7), ln + J(round(t * 50), q + 60) * 5, w, 3);
    for (const [t, q, ln, w] of [[0, 50, 20, 7.6], [0.04, 0, 21, 7.8], [0.1, -46, 18, 7], [0.42, 26, 18, 7], [0.48, -22, 17, 6.6]]) coatOf(ga, V.mix(a.top, a.elb, t), V.add(V.mul(o, -sin(q * rad)), [0, 0, 1], cos(q * rad)), V.add(u, o, 0.5), ln + J(round(t * 50), q + 60) * 4, w, 3);
    for (const [s, f, len, w, b] of fur.sort((x, y) => (y[0][1] - x[0][1]) || (x[0][0] - y[0][0]))) hair(L, Q, s, f[0], f[1], len, w, COAT, clamp(b, 1, 5), { up: 1.4, curl: J(round(s[0]), round(s[1])) * 0.5, from: 0.78, on: /^(leg0|arm0|trunk)$/ });
    // the flank: the long hair of his side comes down over the top of the thigh, so that hips and ribs are one body
    for (const [e, b, ln, w] of [[-17, -15, 21, 8], [-9, -20, 24, 8.6], [0, -21, 24, 8.6], [8, -19, 21, 8]]) { const { s: q, n } = skinAt(tr, che.at(e * 0.5, b), V.add(che.N, che.F, e * 0.03)); if (n[2] < 0.1) continue; hair(L, Q, q, -0.34 - e * 0.012, 1, ln, w, COAT, clamp(3 + lit(n), 2, 5), { up: 7, under: 1, from: 0.6, curl: 0.2, on: /^(leg0|trunk)$/ }); } }
  // the limbs: feathers at the elbow, down the back of the forearm, behind the thigh, at the hock
  const tufts = (T) => { for (const [q, d, l, w, b, o] of T) hair(L, Q, q, d[0], d[1], l, w, COAT, b, { up: 1.8, under: 1, from: 0.3, ...(o || {}) }); }, bk = p.kd ? V.unit([-p.kd[0], -p.kd[1], 0]) : V.mul(pel.F, -1);
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) { const d1 = V.unit(V.sub(a.elb, a.top)), d = V.unit(V.sub(a.wri, a.elb)), o = V.unit(V.sub(a.elb, V.mix(a.top, a.wri))), s = far ? 1 : 3; tufts([[V.add(V.add(a.elb, o, 5), d, 14), V.add(d, o, 0.5), 13, 7, s], [V.add(V.add(a.elb, o, 6), d, 7), V.add(d, o, 0.66), 16, 8, s], [V.add(a.elb, o, 5), V.add(d, o, 1), 17, 9, s], ...(far || p.mant ? [] : [[V.add(V.add(a.top, d1, 16), o, 7), V.add(d1, o, 0.5), 14, 8, 3], [V.add(V.add(a.top, d1, 4), near, 9), V.add(d1, [0, 0, 0], 0), 17, 10, 4], [V.add(V.add(V.add(a.top, d1, 1), near, 9), o, 6), V.add(d1, o, 0.3), 17, 9, 3]])]); }
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { const d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.ball, l.hock)), s = far ? 1 : 3, q = (t, o) => V.add(V.mix(l.top, l.knee, t), bk, o); tufts([[q(0.9, 9), V.add(d1, bk, 0.5), 14, 9, s - (far ? 0 : 1)], [q(0.6, 13), V.add(d1, bk, 0.5), 16, 10, s], [q(0.28, 14), V.add(d1, bk, 0.5), 17, 10, s], [V.add(l.hock, bk, 3), V.add(d2, bk, 0.8), 11, 6, s]]); }
  // claws, last of all
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) for (const q of l.nail) Q.spike(L, q, 4.2, far ? HORNF : HORN, { base: 2, up: 3, noLine: true });
  for (const [a, far] of [[S.aF, 1], [S.aN, 0]]) for (const q of a.hand.N) { const [X, Y] = Q.at(q[0]), k = Y * W + X, g = Q.g[k] > 0 && Q.groups[Q.g[k]].name; if (g && g !== 'hand' + far && Q.z[k] > q[0][2] + 2) continue; Q.spike(L, q, 5, far ? HORNF : HORN, { base: 2, up: 3 }); }
}
// ---------------------------------------------------------------- the face
function face(L, Q, S) {
  const h = S.head, j = S.jaw, p = S.p, keep = Q.keep, zc = h.at(14, -2, 0)[2] + 1, px = (X, Y, c) => { const k = Y * W + X, g = Q.g[k] > 0 && Q.groups[Q.g[k]]; if (g && !/^(head|jaw|gullet|ear)/.test(g.name) && Q.z[k] > zc) return; L.d[k] = c; keep.add(k); if (!Q.g[k]) Q.g[k] = -1; };
  const run = (pts, c, w = 1) => { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], n = ceil(max(abs(a[0] - b[0]), abs(a[1] - b[1])) * 1.5) || 1; for (let t = 0; t <= n; t++) { const [X, Y] = Q.at(V.mix(a, b, t / n)); for (let y = 0; y < w; y++) px(X, Y + y, c); } } };
  const tooth = (q, w, l, f = 1) => { const [X, Y] = Q.at(q); for (let y = 0; y < l; y++) { const e = max(1, round(w * (1 - y / l) + 0.3)); for (let x = 0; x < e; x++) px(X + x, Y + y * f, x === 0 || e === 1 ? HORN[3] : x === e - 1 ? HORN[1] : HORN[2]); } };
  // the lip: lifted off the teeth, a dark fold turned up at the corner
  run([h.at(8.4, -7.6, 5.2), h.at(9.6, -6.6, 4.8), h.at(13, -6.2, 4.2), h.at(18, -5.4, 3.4), h.at(22, -4.6, 2.6), h.at(26, -5, 2)], INK);
  if (p.jaw > 3) { for (const [a, b, w, l] of [[11.6, -7, 3, 4], [14, -6.8, 3, 4], [16.4, -6.4, 3, 3], [23.6, -5.4, 2, 3], [25.4, -5.4, 2, 3]]) tooth(h.at(a, b, 3.4), w, l); tooth(h.at(20.4, -5.8, 3), 4, 9); for (const [a, b, w, l] of [[22.4, -5.2, 3, 7], [18.6, -5.4, 2, 3], [15.6, -5.4, 3, 3], [12.8, -5.4, 3, 3]]) tooth(j.at(a, b, 2.2), w, l, -1); }
  else tooth(h.at(20.6, -5.6, 3), 3, 5);
  run([h.at(17.6, 2.4, 2.6), h.at(19, -1.2, 3.2)], COAT[2]); run([h.at(20.6, 1.8, 2.2), h.at(22, -1.4, 2.8)], COAT[2]); run([h.at(23.4, 1.2, 2), h.at(24.4, -1, 2.4)], COAT[2]);       // the wrinkles over his nose
  run([h.at(13, 3.6, 1.6), h.at(15.6, 1.4, 3), h.at(16.6, -2.2, 3.8)], PAL.BOSSES_1.meat[2]);                                                                                    // the scar
  const [nx, ny] = Q.at(h.at(28.6, 0.7, 1.6)); px(nx, ny, NOSE[3]); px(nx + 1, ny, NOSE[3]); px(nx - 1, ny + 3, INK); px(nx, ny + 3, INK);
  // the eye, a coal under a heavy brow
  const [ex, ey] = Q.at(h.at(11.4, 0.4, 5.2)), put = (T) => { for (const [i, q, c] of T) px(ex + i, ey + q, c); }, bar = (y, x0, x1, c) => { for (let x = x0; x <= x1; x++) px(ex + x, ey + y, c); };
  if (p.lid < 0.4) { bar(0, -5, 4, COAT[4]); bar(1, -4, 3, INK); bar(-1, -4, 3, COAT[4]); }
  else {   // it slants down to the nose: the brow bears on it
    bar(-3, -7, -3, INK); bar(-2, -7, 0, INK); bar(-1, -7, 3, INK); bar(0, -6, 5, INK); bar(1, -5, 5, INK); bar(2, -3, 4, INK);
    bar(-1, -5, -1, EYE[4]); bar(0, -5, 2, EYE[3]); bar(1, -3, 3, EYE[2]); put([[-2, -1, EYE[5]], [-2, 0, EYE[5]], [-3, 0, EYE[4]], [0, 0, INK], [0, 1, INK], [-6, -2, EYE[1]]]);
  }
  bar(-4, -8, -4, COAT[6]); bar(-3, -2, 0, COAT[6]); bar(-4, -3, -2, COAT[7]); bar(-2, 1, 3, COAT[6]); bar(-3, 1, 3, COAT[5]); bar(-1, 4, 6, COAT[5]); bar(-5, -7, -4, COAT[5]); bar(3, -2, 3, COAT[5]);
}
// ---------------------------------------------------------------- what he wears: the brooch, and the chain they broke when they took him off the wall
function brooch(L, Q, S) { const q = S.brooch || S.che.at(16, 16, 21), cx = floor(q[0] + OX), cy = floor(q[1] + OY); disc(L, Q, cx, cy, 5, q[2] + 8, GOLD, RED); }
function disc(L, Q, cx, cy, r, z, R, G) { for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = hypot(x, y), k = (cy + y) * W + cx + x; if (d > r + 0.9 || (Q.g[k] && Q.z[k] > z)) continue; const l = (x * 0.6 - y * 0.8) / r; L.d[k] = d > r + 0.2 ? INK : d > r - 1.6 ? R[l > 0.35 ? 6 : l > -0.3 ? 5 : 3] : d > r - 2.4 ? R[1] : G[l > 0.1 ? 4 : l > -0.3 ? 3 : 2]; Q.keep.add(k); Q.g[k] = Q.g[k] || -1; Q.z[k] = z; } }
export function chain(L, Q, T) {
  const body = new Map(); for (let i = 0; i + 1 < T.length; i++) { const [a, b] = [T[i], T[i + 1]], cx = (a[0] + b[0]) / 2 + OX, cy = (a[1] + b[1]) / 2 + OY, l = hypot(b[0] - a[0], b[1] - a[1]) || 1, c = (b[0] - a[0]) / l, s = (b[1] - a[1]) / l, flat = !(i & 1), ru = flat ? 5.4 : 4.4, rv = flat ? 3.8 : 1.6;
    for (let Y = floor(cy - 7); Y <= cy + 7; Y++) for (let X = floor(cx - 7); X <= cx + 7; X++) { if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const dx = X + 0.5 - cx, dy = Y + 0.5 - cy, u = dx * c + dy * s, v = -dx * s + dy * c; if ((u / ru) ** 2 + (v / rv) ** 2 > 1 || (flat && (u / 3) ** 2 + (v / 1.7) ** 2 < 1)) continue; const g = (dx * 0.5 - dy * 0.86) / (flat ? 4.4 : 2.6); body.set(Y * W + X, IRON[g > 0.3 ? 5 : g > -0.3 ? 3 : 2]); } }
  const z = T[0][2] + 8; for (const k of body.keys()) for (const j of [k + 1, k - 1, k + W, k - W]) if (!body.has(j) && L.d[j] && Q.z[j] < z) { L.d[j] = INK; Q.keep.add(j); } for (const [k, c] of body) if (!Q.g[k] || Q.z[k] < z) { L.d[k] = c; Q.keep.add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = z; } }
}
export function paint(p) {
  if (p.king) { const { L, hand: q, head: r } = king(p, { W, H, OX, OY, COAT, MANE, RED, LINING, GOLD, IRON, draw, chain, crownOn }), o = (v) => [round(v[0]), round(v[1])]; return { layers: { body: L }, at: { hand: o(q), head: o(r), crown: o(r), hip: [-24, -8], chest: [-6, -9] } }; }
  const { L, S, h } = draw(p), at = {}, put = (n, q) => { at[n] = [round(q[0]), round(q[1])]; };
  put('head', h.at(8, 0)); put('eye', h.at(11.4, 0.4, 5.2)); put('mouth', h.at(20, -6)); put('jaw', V.mix(h.at(24, -5), S.jaw.at(24, -6))); put('crown', h.at(3, 12)); put('neck', S.neck.at(8, 0)); put('nape', S.che.at(-6, 24)); put('hip', S.pel.at(0, 0)); put('chest', S.che.at(8, 0)); put('hand', S.aN.hand.f.at(9, 0)); put('handF', S.aF.hand.f.at(9, 0));
  put('claw', S.aN.hand.N[1][2]); put('clawF', S.aF.hand.N[1][2]); put('footN', S.fN.ball); put('footF', S.fF.ball); put('tail', tailRun(S).at(-1)); return { layers: { body: L }, at };
}
void lerp; void HIDE; void LIGHT;
