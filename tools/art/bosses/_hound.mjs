// The Cathedral Hound, made again: the figure (tools/art/bosses/procession_18.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHAT IT IS: there was a fire in a village, and the people ran, and their chapel, which had been fond of them, got up and went after them. It has been the size of a
// house and the shape of a dog ever since: an old bloodhound, black and tan and gone white at the muzzle, all loose skin and sorrow, with the chapel grown out of
// his spine. The tower stands on his withers, the nave runs down his back, and its stone comes down his sides in ribs with the lit windows between them. The bell
// has come down out of the tower, and he wears it on his collar as another dog wears a tag. He has found where they went. He is waiting for them to come in.
//
// HOW IT IS MADE: solid masses on a skeleton (_solid.mjs), lit once. The chapel is built of squared blocks in a space of its own (chapel(), [along the spine, up,
// out to the eye]) and rides on the line from his hips to his chest. A short coat: planes, folds and creases, no locks. Space: x right, y down, z toward the
// eye, the floor at y = 0, facing +x. A part's own space is [f, u, r].
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { LIGHT, OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, rad, stage, gdist } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';

export const W = 520, H = 330, OX = 250, OY = 290;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round, atan2, sqrt } = Math;
const num = (c) => (typeof c === 'number' ? c : C(c)), INKN = OUTLINE;
const { ENV: EN, PHOBOS: PH, BOSSES_2: B2, BOSSES_1: B1, FOES_BEASTS: BE, FOES_GARRISON: FG, PACK: PK } = PAL;
export const TAN = [...BE.bear.slice(0, 5), BE.cat[4], B2.ossein[5]], SOOT = PAL.BOSSES_4.sable, STONE = B2.ossein, SLATE = B1.plate, GOLD = EN.gold, BRASS = EN.bronze, RED = PH.blood, MAW = BE.petal, NAIL = [B2.ossein[1], B2.ossein[3], B2.ossein[4], B2.ossein[5]], WHITE = [BE.bear[1], BE.bear[2], ...[3, 4, 5, 6].map((i) => B2.ossein[i])],
  BLUE = EN.glass, ROSE = EN.glassR, AMB = EN.glassG, FIRE = EN.flame, IRON = EN.iron;
const CT = [0.08, 0.22, 0.4, 0.62, 0.84, 1.1], CS = [0.16, 0.38, 0.62, 0.86, 1.08], CST = [0.06, 0.17, 0.3, 0.44, 0.6, 0.78, 0.98], CSL = [0.08, 0.2, 0.36, 0.55, 0.78, 1.0], CB = [0.1, 0.26, 0.44, 0.62, 0.84], CR = [0.12, 0.3, 0.52, 0.8], CW = [0.1, 0.24, 0.4, 0.58, 0.82];

// ---------------------------------------------------------------- the pose
// b: the breast [x, height]; yaw: turned to the eye, cy: the breast more than the hips; cp: the breast's pitch, fore end down; sl: how far the back falls to the hips; pp: the hips' own pitch; br: breath
// nk ny: the neck above level, and its turn; hd hy hr: the face below level, its turn, its tilt; jaw: open; lid: the eye 1 .. 0; eN eF: an ear, which way it hangs at its root, middle and tip (0 plumb, + forward)
// tl: the tail, which way it goes at five stations from the root (0 ahead, 90 up, 180 behind); tz: how far it stands out to the eye at the root and the tip
// fN fF: a forepaw [x, lift, the paw's slope, z]; kN kF: which way the elbow goes; bN bF: a hind paw [x, lift, slope of the cannon, slope of the paw, z]; kd: which way both knees go
// bl: the bell, how far it is swung (0 plumb, + forward), its clapper, and how much rope it has; nob: 1 the bell is off him
// lit: how bright the windows are 0 .. 1 (2: the rose blazing); wr: 1 the chapel broken; rl: the chapel rocked over, to the eye +; stk: the steeple in his jaws, [which way it points (0 ahead, 90 up), how far out to the eye]
// free: 1 nothing of him is on the ground; smear: the ways his teeth, the bell or the steeple have come: [[points], how thick]
export const BASE = { b: [34, 76], yaw: 20, cy: 3, cp: 4, sl: 4, pp: 4, br: 0, nk: 34, ny: -2, hd: 24, hy: -4, hr: 0, jaw: 0, lid: 1, eN: [-4, 2, 8], eF: [0, 4, 8],
  tl: [196, 176, 150, 122, 100], tz: [-4, -10], fN: [28, 0, 0, 16], fF: [46, 0, 0, -15], kN: null, kF: null, bN: [-54, 0, 74, 0, 15], bF: [-34, 0, 74, 0, -14], kd: null, bl: [0, 0], nob: 0, lit: 1, wr: 0, sl0: 4, rl: 0, stk: null, free: 0, smear: null };
export const P = (o) => ({ ...BASE, ...o });
export const HS = 1.86, UPA = 29, FOA = 34, THI = 33, SHI = 32, CAN = 22, SPINE = 84, TAIL = 84;
export const crv = (Q, t) => { const n = Q.length - 1, i = clamp(floor(t), 0, n - 1), k = t - i, g = (j) => Q[clamp(j, 0, n)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), f = (a, b, c, d) => 0.5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k); return Array.isArray(b) ? b.map((_, j) => f(a[j], b[j], c[j], d[j])) : f(a, b, c, d); };
const scaled = (f, k) => ({ ...f, k, at: (a, b, r = 0) => f.at(a * k, b * k, r * k), inv: (p) => V.mul(f.inv(p), 1 / k) });
const axes = (o, F, U, N) => ({ o, F, U, N, at: (f, u, r = 0) => V.add(V.add(V.add(o, F, f), U, u), N, r), inv: (p) => { const d = V.sub(p, o); return [V.dot(d, F), V.dot(d, U), V.dot(d, N)]; } });

export function solve(p) {
  const che = frameOf([p.b[0], -p.b[1], 0], p.yaw + p.cy, p.cp), a = p.sl * rad, yw = (p.yaw + p.cy * 0.4) * rad, hip = V.add(che.at(-4, 0, 0), [-cos(a) * cos(yw), sin(a), -cos(a) * sin(yw)], SPINE - 4), pel = frameOf(hip, p.yaw, p.pp), y1 = p.yaw + p.cy + p.ny;
  const neck = frameOf(che.at(16, 13, 0), y1, -p.nk), poll = neck.at(27, 3), head = scaled(frameOf(poll, y1 + p.hy, p.hd, [0, 0, 0], p.hr), HS), jaw = scaled(frameOf(head.at(3, -4), y1 + p.hy, p.hd + p.jaw, [3 * HS, -4 * HS, 0], p.hr), HS), S = { p, che, pel, neck, poll, head, jaw, open: clamp((p.jaw - 6) / 22) }, sy = sin(p.yaw * rad);
  // the line his chapel rides on: from over the hips to over the breast
  { const A = pel.at(0, 17, 0), B = che.at(0, 24, 0), F = V.unit(V.sub(che.o, pel.o)), N = V.unit([-sin(yw), 0, cos(yw)]), U = V.unit(V.cross(F, N)), Up = U[1] < 0 ? U : V.mul(U, -1); S.mid = axes(V.mix(pel.o, che.o), F, Up, N); let t = -Math.asin(F[1]) / rad - p.sl0; if (abs(t) < 1.6) t = 0; S.cha = frameOf(V.mix(A, B), p.yaw + p.cy * 0.4, -t, [0, 0, 0], p.rl); }
  const fore = (f, s, k) => { const top = che.at(7, -2, 15 * s), pf = frameOf([f[0], -5.4 - f[1], f[3] ?? 16 * s], p.yaw * 0.7, f[2]), wr = pf.at(-9.5, 12, 0), q = ik3(top, wr, UPA, FOA, k || [-1, 0.2, -sy * 0.3 + s * 0.12]); return { top, elb: q.mid, wri: q.end, pf, s }; };
  const hind = (f, s) => { const top = pel.at(-1, -3, 11 * s), pf = frameOf([f[0], -5.4 - f[1], f[4] ?? 14 * s], p.yaw * 0.7, f[3] || 0), c = f[2] * rad, ho = V.add(pf.at(-6, 6, 0), [-cos(c) * CAN, -sin(c) * CAN, -s * 1.2]), k = ik3(top, ho, THI, SHI, p.kd || [1, 0.1, sy * 0.4 + s * 0.2]); return { top, knee: k.mid, hock: k.end, cof: pf.at(-6, 6, 0), pf, s }; };
  S.fN = fore(p.fN, 1, p.kN); S.fF = fore(p.fF, -1, p.kF); S.bN = hind(p.bN, 1); S.bF = hind(p.bF, -1);
  { const n = 14, st = TAIL / n, T = [], r = pel.at(-17, 8, 0); let x = r[0], y = r[1]; for (let i = 0; i <= n; i++) { const t = i / n, g = crv(p.tl, t * (p.tl.length - 1)) * rad; T.push([x, min(y, -4), r[2] + lerp(p.tz[0], p.tz[1], t * t * (3 - 2 * t))]); x += cos(g) * st; y -= sin(g) * st; } S.tail = T; }
  // the bell on its strap, under the collar
  { const r = neck.at(5, -18, 3), g = p.bl[0] * rad, D = [sin(g), cos(g), 0.06], F = [cos(g), -sin(g), 0]; S.ring = r; S.bell = axes(V.add(r, D, 6 + (p.bl[2] || 0)), V.unit(F), V.unit(V.mul(D, -1)), [0, 0, 1]); }
  return S;
}
// the skin of some solids, going out from a point inside them
function skin(solids, c, d) { const g = { solids }, u = V.unit(d); let t = 0; for (let i = 0; i < 80; i++) { const e = gdist(g, c[0] + u[0] * t, c[1] + u[1] * t, c[2] + u[2] * t); if (e > -0.1) break; t += max(0.3, -e * 0.8); } return V.add(c, u, t); }

// ---------------------------------------------------------------- the dog
function trunkS(S) {
  const { pel, che, p } = S, b = p.br, O = [], E = (fr, f, u, r, rs, k) => O.push(ell(fr.at(f, u, r), rs, fr, k));
  E(che, 0, 0, 0, [31, 27 + b, 20.5 + b * 0.8], 0); E(che, 17, -7, 0, [17, 20, 14], 8); O.push(cone(che.at(-12, 1), pel.at(18, 1), 24.5 + b, 18, 14)); O.push(cone(che.at(-8, -9 - b), pel.at(25, 1.5), 17, 9.5, 9)); E(pel, 0, 0, 0, [23, 19, 16.5], 8);
  for (const s of [1, -1]) { E(che, 5, 5, 13 * s, [15, 20, 10], 6); E(che, 13, -5, 12 * s, [11, 14, 9], 4); }
  return O;
}
const flank = (S) => [cone(V.add(S.bN.knee, [-4, -9, -7]), S.pel.at(25, -7, 5), 6, 4.6, 0), cone(S.pel.at(25, -7, 5), S.che.at(-22, -13, 5), 4.6, 4, 3)];
const neckS = (S) => [cone(S.che.at(9, 10), S.neck.at(12, 0), 21, 16.5, 0), cone(S.neck.at(10, 0), S.neck.at(27, 0), 16, 13, 6), cone(S.che.at(24, -4), S.neck.at(20, -12), 11, 8, 9), cone(S.neck.at(16, -13), S.head.at(5, -9), 6.5, 6, 6), cone(S.neck.at(17, 2), S.head.at(-3, 1.5), 13, 10.5, 6), cone(S.neck.at(20, -15, 3), S.head.at(9, -12, 1.6), 5, 3.6, 3)];
function foreS(l, S, far) {
  const k = far ? 0.97 : 1, O = [], d1 = V.unit(V.sub(l.elb, l.top)), d2 = V.unit(V.sub(l.wri, l.elb)), bk = V.unit(V.sub(l.elb, V.mix(l.top, l.wri))), T = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk));
  O.push(ell(V.add(l.top, d1, 1), [13.5, 16, 10], S.che, 0)); T(V.add(l.top, d1, 6), V.add(l.elb, d1, -4), 11.8, 9, 6); T(V.add(V.add(l.top, d1, 9), bk, 5), V.add(l.elb, d1, -2), 8.6, 6.6, 4);
  O.push(ell(V.add(V.add(l.elb, bk, 8), d1, -2), [4.8 * k, 7.4 * k, 5.4 * k], S.che, 2)); T(V.add(l.elb, d1, -2), V.add(l.elb, d2, 7), 8.6, 10.4, 4); T(V.add(l.elb, d2, 7), V.add(l.wri, d2, -7), 10.4, 5.2, 4); T(V.add(V.add(l.elb, d2, 4), bk, -4), V.add(V.add(l.elb, d2, 16), bk, -2), 7, 4.4, 3); O.push(ell(V.add(l.wri, bk, -1.6), [6.9 * k, 6 * k, 6.8 * k], S.che, 1.4)); O.push(ell(V.add(l.wri, bk, 5), [2.8 * k, 3.2 * k, 3 * k], S.che, 1.4)); T(l.wri, l.pf.at(-3, 4), 4.7, 5.8, 2);
  return O;
}
function pawS(f, far) {
  const k = far ? 0.96 : 1.04, F2 = scaled(f, k), O = [ell(F2.at(-2, 2, 0), [9, 7, 9.4], f, 2)], N = [];
  for (const [r, a] of [[-7.6, 4.6], [-2.6, 8.4], [2.6, 8.6], [7.6, 5.4]]) { O.push(ell(F2.at(a, 0.2, r), [5.4 * k, 5.4 * k, 3.4 * k], f, 0.6)); N.push([F2.at(a + 4.2, 0.4, r * 1.04), F2.at(a + 7.4, -2.6, r * 1.06)]); }
  return { O, N };
}
function hindS(l, S, far) {
  const fw = S.p.kd ? V.unit([S.p.kd[0], S.p.kd[1], 0]) : S.pel.F, bk = V.mul(fw, -1), O = [], d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.hock, l.knee)), d3 = V.unit(V.sub(l.cof, l.hock)), k = far ? 0.96 : 1, T = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk));
  T(V.add(l.top, bk, 1), V.add(l.knee, d1, -4), 16.4, 10, 0); T(V.add(l.top, bk, 8), V.add(V.add(l.knee, bk, 6), d1, -4), 12, 7.6, 5); T(V.add(l.top, fw, 5), V.add(V.add(l.knee, fw, 1), d1, -8), 12, 8.4, 5);
  T(V.add(l.knee, d1, -4), V.add(l.knee, d2, 4), 9, 8.2, 4); T(V.add(l.knee, d2, 2), V.add(l.hock, d2, -4), 8.4, 5.2, 4); T(V.add(V.add(l.knee, d2, 6), bk, 3), V.add(l.hock, d2, -8), 6, 4, 3);
  T(V.add(l.hock, bk, 2), V.add(l.hock, bk, 1), 5.2, 5, 1.6); T(l.hock, V.add(l.cof, d3, -2), 5, 5.4, 2); T(V.add(l.cof, d3, -2), l.pf.at(-3, 3), 5.4, 6.4, 2); return O;
}
// the head: long and high in the skull, a deep square muzzle, the lips hanging well below the jaw
function skullS(h, open = 0, cur = 0) {
  const k0 = h.k, O = [], E = (a, b, r, rs, k) => O.push(ell(h.at(a, b, r), V.mul(rs, k0), h, k)), T = (a, b, ra, rb, k) => O.push(cone(h.at(...a), h.at(...b), ra * k0, rb * k0, k));
  E(1.2, 2.2, 0, [8.6, 8.3, 7.2], 0); E(-4, 5.8, 0, [4.6, 4, 3.8], 4); T([8, 0.3, 0], [22.4, -0.4, 0], 5.2, 5.2, 2.6); E(24, 0.6, 0, [2.6, 3.4, 3.8], 1.6); E(25.4, 2.4, 0, [2.2, 2.3, 2.9], 0.6);
  for (const s of [1, -1]) { E(8.8, 6.6, 3 * s, [2.4, 1.9, 2.2], 1.8); E(3, -3, 5.4 * s, [6.6, 6.4, 3.2], 3); E(19.4, -7 + open * 4, 2.9 * s, [5.2, 7.6 - open * 3.8, 2.5], 1.4); E(11.8 - open * 1.4, -8.8 + open * 4.2, 4.2 * s, [5, 8.4 - open * 4, 2.6], 1.8); }
  if (cur) { for (const s of [1, -1]) E(15.4, -7.6, 4.6 * s, [7.4, 7.2, 2.4], 3); E(20.6, -6.6, 0, [4.4, 6.8, 4.6], 3); E(26, 1.4, 0, [2.6, 3.4, 4.4], 0.8); }   // (seen from before: his two lips are one, and his nose broad)
  return O;
}
const jawS = (j) => { const k = j.k; return [cone(j.at(2, -6.6, 2.6), j.at(19.6, -7, 1.2), 2.9 * k, 2.4 * k, 0), cone(j.at(2, -6.6, -2.6), j.at(19.6, -7, -1.2), 2.9 * k, 2.4 * k, 3), ell(j.at(20.6, -7, 0), [2.8 * k, 2.5 * k, 2.8 * k], j, 2)]; };
// an ear: a long leaf of skin, hung low on the skull, each length of it its own way
function earS(S, s) { const h = S.head, A = s > 0 ? S.p.eN : S.p.eF, k = HS, O = [], T = []; let q = h.at(-0.8, 2.4, 6.2 * s), z = 1.5 * s; T.push(q); for (let i = 0; i < 6; i++) { const g = (crv(A, i / 5 * 2) + 0) * rad, L = [2.4, 3.5, 4.3, 4.5, 4.2, 3.2][i] * k; q = [q[0] + sin(g) * L, q[1] + cos(g) * L, q[2] + z * (i < 2 ? 1.4 : -0.1)]; T.push(q); }
  const w = [1.6, 2.8, 4.2, 5.4, 6, 5, 2.6]; for (let i = 0; i < 6; i++) { const a = T[i], b = T[i + 1], d = V.unit(V.sub(b, a)), fr = { F: V.unit([d[1], -d[0], 0]), U: V.mul(d, -1), N: [0, 0, 1] }, c = V.mix(a, b), r = (w[i] + w[i + 1]) / 2 * k * 0.92; O.push(ell(c, [r, V.len(V.sub(b, a)) * 0.5 + 1.6 * k, 1.8 * k], fr, i ? 2.4 : 0)); } return { O, T }; }

// ---------------------------------------------------------------- the chapel, in its own space
const slab = (c, [f0, f1], [u0, u1], [r0, r1], e = 0.4) => box(c.at((f0 + f1) / 2, (u0 + u1) / 2, (r0 + r1) / 2), [(f1 - f0) / 2, (u1 - u0) / 2, (r1 - r0) / 2], c, e, 0);
// what is cut off a block to make a roof of it: the slope from the eave [x, u] to the ridge [0, u]; along: which way the ridge runs
const slope = (c, x0, u0, x1, u1, s, along, at = 0) => { const X = along === 'F' ? c.N : c.F, L = along === 'F' ? c.F : c.N, dx = x1 - x0, du = u1 - u0, l = hypot(dx, du), n = V.unit(V.add(V.mul(X, s * du / l), c.U, -dx / l)), o = V.add(V.add(V.add(c.o, X, s * x0 + (along === 'F' ? 0 : at)), c.U, u0), n, 40); return box(o, [90, 40, 90], { F: L, U: n, N: V.cross(L, n) }, 0.3, 0); };
export const NAVE = { f: [-40, 27], w: 12.5, u: 17, ridge: 40 }, GAB = { f: -7, h: 13.5, r: 17.5, u: 21, ridge: 46, rose: 21, rr: 9.6 }, TOW = { f: 37, h: 10.5, u: 60, sp: 104 };
const arched = (x, y, w, h) => { const a = abs(x); if (y < 0 || a > w) return false; const s = h - w * 1.5; return y <= s ? true : (y - s) / (w * 1.5) < sqrt(max(0, 1 - (a / w) ** 1.5)); };
// a lit window: from its middle x, its foot y; w half as wide, h high -> [ramp, step] or null. k: its number, for its colours
function pane(x, y, w, h, lit, k = 0) { if (!arched(x, y, w, h)) return null; const e = !arched(x + Math.sign(x), y + 0.9, w, h) || y < 0.9; if (clamp(lit) < 0.3) return [BLUE, e ? 0 : 1];
  if (w < 2.4) return e && w > 1.9 ? [AMB, 1] : [AMB, y > h * 0.62 ? 3 : 4]; if (e) return [k % 2 ? ROSE : BLUE, 2]; const d = hypot(x, y - h * 0.62), g = hypot(x, y - h * 0.24);   // (a wide one: a border, and two roundels of the other colour in the amber)
  if (w > 3.4) { if (d < 2.6) return [k % 2 ? BLUE : ROSE, d < 1.3 ? 4 : 2]; if (g < 2.2) return [k % 2 ? BLUE : ROSE, g < 1 ? 3 : 2]; if (abs(y - h * 0.43) < 0.5) return [AMB, 1]; } return [AMB, abs(x) < w * 0.5 ? 4 : 3]; }
// the long lights between his ribs: deep blue in a thin gold edge, ruby roundels up the middle of it with an amber eye to each, all of it in black lead
function quarries(x, y, w, h, lit, k) { if (!arched(x, y, w, h)) return null; if (!arched(x + Math.sign(x) * 1.1, y + 1, w, h) || y < 1) return [IRON, 0]; const on = clamp(lit) >= 0.3 ? 1 : 0, P = 9, q = (((y - 3 + (k & 1) * 4) % P) + P) % P - 4.5, d = hypot(x, q); if (d < 1.1) return [AMB, 2 + on]; if (d < 2.9) return [ROSE, 1 + on + (q > 0.6 ? 1 : 0)]; if (d < 3.7) return [IRON, 0]; return [BLUE, 1 + on]; }
// smoke has been out of every window he has, and up the wall over it
const smoke = (x, y, w, h) => { const t = (y - h + 2) / 11; return t > 0 && t < 1 && abs(x) < w * (1.15 - t * 0.5) + (noise(x * 0.5, y * 0.3, 11) - 0.5) * 3 ? -0.3 * (1 - t * 0.8) : 0; };
const course = (a, u, v, o = {}) => { const h = o.h || 5, w = o.w || 9, j = floor(u / h), y = ((u % h) + h) % h, x = (((a + (j & 1) * w * 0.5) % w) + w) % w; return (y < 0.9 ? -0.13 : 0) + (x < 0.9 && y >= 0.9 ? -0.09 : 0) + (hash(j, floor((a + (j & 1) * w * 0.5) / w), 7) - 0.5) * 0.11; };
function chapel(S, add) {
  const c = S.cha, p = S.p, lit = p.lit, wr = p.wr, st = (o) => ({ R: STONE, cuts: CST, eps: 0.45, ao: 0.42, cast: 0.2, selfSeam: 3, ...o }), side = (n) => V.dot(n, c.N), front = (n) => V.dot(n, c.F), up = (n) => V.dot(n, c.U), base = -9;
  const wallMat = (win) => (q, n, v) => { const [f, u, r] = c.inv(q), s = side(n), g = front(n); if (s > 0.6) { const w = win && win(f, u); if (w) return { R: w[0], v, i: w[1], fix: 1 }; return { R: STONE, v: v + course(f, u, v) + (win ? smoke(((f + 40) % 9) - 4.5, u - 3, 3, 11) : 0) }; } if (g > 0.6) return { R: STONE, v: v + course(r, u, v) }; return { R: STONE, v: v + 0.06 }; };
  // the apse, round, at the rump end
  add('apse', [cone(c.at(NAVE.f[0], base), c.at(NAVE.f[0], 12), 10.4, 10.4, 0)], st({ mat: (q, n, v) => { const [f, u, r] = c.inv(q), a = atan2(r, -(f - NAVE.f[0])) * 10.4, w = pane(((a + 60) % 8.2) - 4.1, u - 0, 1.9, 9.5, lit, 1); if (u < 12 && w && n[2] > 0.1) return { R: w[0], v, i: max(0, w[1] - (n[2] < 0.5 ? 1 : 0)), fix: 1 }; return { R: STONE, v: v + course(a, u, v) }; }, keep: (x, y, z) => c.inv([x, y, z])[1] < 13 }));
  add('apseroof', [cone(c.at(NAVE.f[0], 12), c.at(NAVE.f[0] + 4, 31), 12, 1.4, 0)], { R: SLATE, cuts: CSL, eps: 0.5, ao: 0.4, mat: slates(c), keep: (x, y, z) => c.inv([x, y, z])[1] > 11.4 });
  // the nave: a wall with its small high windows, the long slope of slates over it
  add('nave', [slab(c, NAVE.f, [base, NAVE.u], [-NAVE.w, NAVE.w])], st({ mat: wallMat((f, u) => { const k = floor((f + 40) / 9), x = ((f + 40) % 9) - 4.5; return pane(x, u - 3, 2.1, 11, lit, k); }) }));
  add('roof', [slab(c, [NAVE.f[0] - 1.5, NAVE.f[1]], [NAVE.u - 1, NAVE.ridge], [-NAVE.w - 2.5, NAVE.w + 2.5])], { R: SLATE, cuts: CSL, eps: 0.5, ao: 0.4, cast: 0.2, holes: [slope(c, NAVE.w + 2.5, NAVE.u, 0, NAVE.ridge, 1, 'F'), slope(c, NAVE.w + 2.5, NAVE.u, 0, NAVE.ridge, -1, 'F'), ...(wr ? BITES.map(([f, u, a, b]) => ell(c.at(f, u, 0), [a, b, 30], c, 0)) : [])], mat: slates(c, wr) });
  if (wr) wreck(S, add);
  add('ridge', wr ? [cone(c.at(NAVE.f[0], NAVE.ridge - 0.4), c.at(-33, NAVE.ridge - 0.4), 1.1, 1.1, 0)] : [cone(c.at(NAVE.f[0], NAVE.ridge - 0.4), c.at(NAVE.f[1], NAVE.ridge - 0.4), 1.1, 1.1, 0)], { R: BRASS, cuts: [0.1, 0.24, 0.4, 0.58, 0.82], eps: 0.5, ao: 0.2 });
  // the buttresses between the windows, each with its little spire
  for (const f of [-31, -22, 14, 22.5]) { if (wr && f === 14) continue; add('butt' + f, [slab(c, [f - 1.7, f + 1.7], [base, 15], [NAVE.w - 1, NAVE.w + 4.6])], st({ dv: 0.06, mat: (q, n, v) => ({ R: STONE, v: v + (((c.inv(q)[1] % 6) + 6) % 6 < 0.9 ? -0.12 : 0.04) }) })); add('pin' + f, [cone(c.at(f, 15, NAVE.w + 2.4), c.at(f, 26, NAVE.w + 2.4), 2.3, 0.5, 0)], st({ dv: 0.08 })); }
  // the great window of the south side in its gable
  const G = GAB, A = G.f - G.h, B = G.f + G.h;
  add('gable', [slab(c, [A, B], [base, G.ridge], [0, G.r])], st({ holes: [...(wr ? [ell(c.at(G.f + 5, G.ridge + 3, G.r), [8, 13, 30], c, 0)] : []), slope(c, G.h, G.u, 0, G.ridge, 1, 'N', G.f), slope(c, G.h, G.u, 0, G.ridge, -1, 'N', G.f)], mat: (q, n, v) => { const [f, u] = c.inv(q), x = f - G.f, y = u - G.rose; if (side(n) > 0.6) { const w = roseAt(x, y, lit, wr) || (abs(x) < 9 ? pane(abs(x) - 5, u + 5, 2.6, 13.5, lit, 0) : null); if (w) return { R: w[0], v, i: w[1], fix: 1 }; const d = hypot(x, y); return { R: STONE, v: v + (d < G.rr + 2.4 ? 0.14 : course(x, u, v)) + smoke(x, y + 5, 8, 14.6 + 5) + (d > G.rr + 1 ? smoke(abs(x) - 5, u + 5, 3, 13.5) : 0) }; } return { R: STONE, v: v + 0.02 }; } }));
  add('coping', wr ? [cone(c.at(A - 0.6, G.u - 1, G.r), c.at(G.f - 3, G.ridge - 5, G.r), 1.7, 1.5, 0), cone(c.at(B + 0.6, G.u - 1, G.r), c.at(G.f + 8, G.u + 9, G.r), 1.7, 1.5, 0)] : [cone(c.at(A - 0.6, G.u - 1, G.r), c.at(G.f, G.ridge + 1, G.r), 1.7, 1.5, 0), cone(c.at(B + 0.6, G.u - 1, G.r), c.at(G.f, G.ridge + 1, G.r), 1.7, 1.5, 0), ell(c.at(G.f, G.ridge + 4, G.r), [1.9, 2.8, 1.9], c, 0)], { R: STONE, cuts: CST, eps: 0.5, ao: 0.2, dv: 0.14 });
  if (!wr) add('gabroof', [slab(c, [A - 1, B + 1], [G.u, G.ridge + 1], [-6, G.r - 1.4])], { R: SLATE, cuts: CSL, eps: 0.5, ao: 0.4, holes: [slope(c, G.h + 1, G.u, 0, G.ridge + 1, 1, 'N', G.f), slope(c, G.h + 1, G.u, 0, G.ridge + 1, -1, 'N', G.f)], mat: slates(c) });
  // the tower on his withers, and the spire of it
  const T = TOW, a0 = T.f - T.h, a1 = T.f + T.h;
  add('tower', [slab(c, [a0, a1], [base, T.u], [-T.h, T.h])], st({ holes: wr ? [ell(c.at(a1, 62, 4), [13, 21, 30], c, 0), ell(c.at(a0 + 3, 64, 0), [12, 12, 30], c, 0), slab(c, [a0 + 3, a1 - 3], [28, 80], [-T.h + 3, T.h - 3])] : undefined, mat: (q, n, v) => { const [f, u, r] = c.inv(q), s = side(n), g = front(n), x = s > 0.6 ? f - T.f : g > 0.6 ? r : 99; if (x > 50) return { R: STONE, v }; const w = pane(abs(x) - 4.4, u - 38, 2.5, 16, lit * 0, 0); if (w) return { R: SLATE, v, i: ((u % 3) + 3) % 3 < 1.2 ? 2 : 0, fix: 1 }; const z = pane(x, u - 12, 2.6, 15, lit, 0); if (z) return { R: z[0], v, i: z[1], fix: 1 };
    if ((u > 33 && u < 35.4) || u > T.u - 3) return { R: STONE, v: v + 0.16 }; if (u > 32 && u <= 33) return { R: STONE, v: v - 0.2 }; return { R: STONE, v: v + course(x, u, v) + (abs(x) > T.h - 2.4 ? 0.09 : 0) + smoke(x, u - 12, 3.4, 15) }; } }));
  if (wr) return;
  for (const [x, z] of [[a0 + 1.6, 1], [a1 - 1.6, 1], [a1 - 1.6, -1], [a0 + 1.6, -1]]) add('pinn' + x + z, [cone(c.at(x, T.u - 1, z * (T.h - 1.6)), c.at(x, T.u + 11, z * (T.h - 1.6)), 2.5, 0.5, 0)], st({ dv: z > 0 ? 0.08 : -0.12 }));
  add('spire', [cone(c.at(T.f, T.u - 3), c.at(T.f, T.sp), 10.4, 0.7, 0)], { R: SLATE, cuts: CSL, eps: 0.5, ao: 0.4, keep: (x, y, z) => c.inv([x, y, z])[1] > T.u - 0.6, mat: (q, n, v) => { const [f, u, r] = c.inv(q), a = (atan2(r, f - T.f) / rad + 360 + 22.5) % 45, k = floor((atan2(r, f - T.f) / rad + 382.5) / 45) * 45 * rad, nn = V.unit(V.add(V.add(V.mul(c.F, cos(k)), c.N, sin(k)), c.U, 0.2)), l = 0.3 + 0.62 * max(-0.35, V.dot(nn, LIGHT)), row = ((u % 5) + 5) % 5; void a; if (u > T.u + 9 && u < T.u + 18 && abs(r) < 99 && side(n) > 0.4) { const w = pane(f - T.f, u - T.u - 9.4, 1.8, 7.6, lit, 1); if (w) return { R: w[0], v, i: w[1], fix: 1 }; } return { R: SLATE, v: l + (row < 1 ? -0.12 : 0.02) }; } });
}
const BITES = [[-23, 43, 9, 14], [12, 44, 14, 17], [22, 34, 9, 12]];
// what the fire has left of it: black rafters over a nave with the fire in it
function wreck(S, add) {
  const c = S.cha, F0 = NAVE.f[0], F1 = NAVE.f[1];
  add('fire', [slab(c, [F0 + 2, F1 - 1], [4, NAVE.u + 3], [-NAVE.w + 1.5, NAVE.w - 1.5])], { eps: 0.5, ao: 0, cast: 0, noShadow: true, mat: (q) => { const [f, u, r] = c.inv(q), n = noise(f * 0.24, r * 0.3 + u * 0.2, 4); if (S.p.lit < 0.3) return { R: CHAR, v: 0.5, i: n > 0.6 ? 1 : 0 }; return { R: FIRE, v: 0.5, i: n > 0.68 ? 3 : n > 0.44 ? 2 : n > 0.26 ? 1 : 0 }; } });
  const O = []; for (const f of [-28, -20, 3, 11, 19]) for (const s of [1, -1]) O.push(cone(c.at(f, NAVE.u, s * (NAVE.w + 1)), c.at(f + (f === 11 ? 1.6 : 0), f === 11 && s > 0 ? 30 : NAVE.ridge - 2, s * (f === 11 && s > 0 ? 5.5 : 0.4)), 1.5, 1.2, 0)); O.push(cone(c.at(-31, NAVE.ridge - 2), c.at(-15, NAVE.ridge - 2.6), 1.5, 1.3, 0));
  add('rafters', O, { R: CHAR, cuts: [0.24, 0.48, 0.74, 0.96], eps: 0.5, ao: 0.3, cast: 0.1 });
}
const CHAR = [PH.char[0], PH.char[1], PH.char[2], PH.char[3], PH.char[4]];
const slates = (c, wr) => (q, n, v) => { const [f, u] = c.inv(q), h = 4; if (wr) for (const [a, b, ra, rb] of BITES) if (hypot((f - a) / (ra + 3), (u - b) / (rb + 3)) < 1) return { R: CHAR, v: v + 0.1, cuts: [0.24, 0.48, 0.74, 0.96] }; const j = floor(u / h), y = ((u % h) + h) % h, x = (((f + (j & 1) * 3) % 6) + 6) % 6; return { R: SLATE, v: v + (y < 0.9 ? -0.17 : 0) + (x < 0.9 && y > 0.9 ? -0.08 : 0) + (hash(j, floor((f + (j & 1) * 3) / 6), 3) - 0.5) * 0.16 }; };
// the rose: a boss, eight petals, and an eye between every two
function roseAt(x, y, lit, wr) { const d = hypot(x, y), R = GAB.rr; if (d > R) return null; if (wr) { if (d > R - 1) return [STONE, 1]; const a = atan2(y, x), t = R - 1 - d, k = floor((a / PI + 1) * 6.5), T = [4, 1.4, 5.6, 2, 3, 6, 1, 4.4, 2.4, 5, 1.6, 3.4, 2][k], w = abs(((a / PI + 1) * 6.5) % 1 - 0.5) * 2; if (t < T * (1 - w)) return [k % 3 ? BLUE : ROSE, 3]; return lit < 0.3 ? [CHAR, y < -3 ? 1 : 0] : [FIRE, y < -4 ? 2 : y < 0 ? 1 : 0]; }
  const hot = lit > 1.5, a = (atan2(y, x) / rad + 360 + 22.5) % 45 - 22.5, k = floor(((atan2(y, x) / rad + 382.5) % 360) / 45), L = clamp(lit); if (d > R - 1) return hot ? [FIRE, 5] : [STONE, 1]; if (d < 1.3) return hot ? [FIRE, 5] : [AMB, L ? 4 : 1]; if (d < 2.4) return [STONE, hot ? 1 : 2];
  const w = d * abs(sin(a * rad)); if (w < 0.55 + (d > 6.2 ? 9 : 0) && d <= 6.2 && false) return null; const spoke = d * sin((22.5 - abs(a)) * rad); if (spoke < 0.55) return [STONE, hot ? 1 : 2]; if (d > 6 && d < 6.9) return [STONE, hot ? 1 : 2]; if (hot) return d <= 6 ? [FIRE, d < 4.4 ? 5 : 4] : [FIRE, 5]; if (d <= 6) return L ? [k % 2 ? ROSE : AMB, d > 3.6 ? 3 : 4] : [k % 2 ? ROSE : BLUE, 1]; return L ? [BLUE, 3] : [BLUE, 1]; }

// ---------------------------------------------------------------- all of it
// hair lies back along him in locks: how far a lock w wide comes down at f, up to h
const tuft = (f, u, w, h) => { const x = (f + u * 0.42) / w, i = floor(x), t = x - i; return h * (0.45 + 0.55 * hash(i, 5)) * (t < 0.72 ? t / 0.72 : (1 - t) / 0.28); };
export function build(p) {
  const S = solve(p), h = S.head, G = [], add = (name, solids, o = {}) => { G.push({ name, solids, R: TAN, cuts: CT, ...o, mat: o.mat || ((q, n, v) => ({ R: o.R || TAN, v: v + (o.dv || 0) })) }); return G[G.length - 1]; }, FAR = -0.17;
  const wrink = (l, fore) => { const J = fore ? l.elb : l.hock, w = fore ? l.wri : l.cof, a = V.unit(V.sub(fore ? w : V.sub(l.hock, V.sub(l.knee, l.hock)), J)); return (q) => { const d = V.sub(q, J), t = V.dot(d, V.unit(V.sub(w, J))), k = V.dot(V.sub(q, w), V.unit(V.sub(w, J))); void a; void t; return fore ? 0 : abs(k + 3) < 0.7 || abs(k + 7) < 0.6 ? -0.15 : 0; }; };
  const limbFr = () => S.che, tr = trunkS(S), M = S.mid, c = S.cha;
  // black over the back and the top of the neck, tan below, the edge of it ragged
  const coat = (dv = 0, o = {}) => (q, n, v) => { const [f, u] = M.inv(q), e = (o.at ?? 3) + (noise(f * 0.11, 4, 3) - 0.5) * 10 + (o.tilt || 0) * f - tuft(f, u, 6.4, 6), d = u - e; if (d < 0) return { R: TAN, v: v + dv, cuts: CT }; const l = tuft(f + 3, u, 8.2, 1), up = max(0, V.dot(n, M.U)); return { R: SOOT, v: v + dv + 0.02 + (up > 0.5 ? 0.16 * min(1, d / 9) : 0) + (d < 2.2 ? -0.16 : 0) + (d > 4 + 6 * hash(floor((f + u * 0.42) / 7.4), 8) && d < 13 + 12 * hash(floor((f + u * 0.42) / 7.4), 9) && (((f + u * 0.42) / 7.4 + 100) % 1) > 0.76 && hash(floor((f + u * 0.42) / 7.4), 3) > 0.3 ? -0.17 : 0), cuts: CS }; };
  for (const [l, far] of [[S.bF, 1], [S.bN, 0]]) { const w = pawS(l.pf, far); l.nail = w.N; add('leg' + far, hindS(l, S, far), { facet: () => S.pel, ao: 0.44, cast: 0.1, mat: ((c0, w0) => (q, n, v) => c0(q, n, v + w0(q)))(coat(far ? FAR : 0.02, { at: 2, tilt: -0.1 }), wrink(l, 0)) }); add('paw' + far, w.O, { dv: far ? FAR : 0.05, eps: 0.6, ao: 0.46, selfSeam: 1.4 }); }
  { const T = S.tail, n = T.length - 1, O = []; for (let i = 0; i < n; i++) { const r = (t) => lerp(7.4, 1.5, t ** 0.8); O.push(cone(T[i], T[i + 1], r(i / n), r((i + 1) / n), i ? 1.2 : 0)); } add('tail', O, { ao: 0.36, cast: 0.1, mat: (q, n, v) => (n[1] < 0.25 ? { R: SOOT, v: v + 0.02, cuts: CS } : { R: TAN, v, cuts: CT }) }); }
  if (!p.kd) add('flank', flank(S), { eps: 0.6, ao: 0.4, mat: (q, n, v) => ({ R: TAN, v: v - 0.03 }) });
  add('trunk', tr, { ao: 0.34, cast: 0.14, selfSeam: 8, mat: (q, n, v) => { const [f, u] = M.inv(q); if (n[2] > 0.05) for (let i = 0; i < 4; i++) { const w = quarries(f - RIB[i] - 6.7, u + 13, 4.3, 27, p.lit, i); if (w) return { R: w[0], v, i: w[1], fix: 1 }; } return coat(0.02)(q, n, v); } });
  // its ribs are the chapel's stone, come down out of the wall over them
  { const O = []; for (const f of [...RIB, RIB[3] + 13.4]) { const c0 = M.at(f, 0, 0), Q = [20, 46, 70, 92, 112, 128].map((t) => skin(tr, c0, V.add(V.mul(M.U, cos(t * rad)), M.N, sin(t * rad)))); for (let i = 0; i < 5; i++) O.push(cone(Q[i], Q[i + 1], [2.9, 2.7, 2.5, 2.3, 1.9][i], [2.7, 2.5, 2.3, 1.9, 1.1][i], i ? 0.8 : 0)); } add('ribs', O, { R: STONE, cuts: CST, eps: 0.5, ao: 0.4, cast: 0.1, mat: (q, n, v) => ({ R: STONE, v: v + (((M.inv(q)[1] % 7) + 7) % 7 < 0.9 ? -0.16 : 0.02) }) }); }
  chapel(S, add);
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { const w = pawS(l.pf, far); l.nail = w.N; add('arm' + far, foreS(l, S, far), { facet: limbFr, ao: 0.42, cast: far ? 0.17 : 0.1, mat: ((c0, w0) => (q, n, v) => c0(q, n, v + w0(q)))(coat(far ? FAR : 0.03, { at: 4, tilt: 0.3 }), wrink(l, 1)) }); add('fpaw' + far, w.O, { dv: far ? FAR : 0.07, eps: 0.6, ao: 0.46, selfSeam: 1.4 }); }
  // the neck; the collar on it; the bell on that
  const nk = neckS(S); add('neck', nk, { facet: () => S.neck, ao: 0.42, cast: 0.14, selfSeam: 5, mat: (q, n, v) => { const [f, u, r] = S.neck.inv(q), e = 3 + (noise(f * 0.18, r * 0.1, 5) - 0.5) * 7 - tuft(f, u, 6, 4), fold = u < 2 ? ((((f + u * 0.5) % 8) + 8) % 8 < 1.5 ? -0.17 : 0.03) : 0; return u > e ? { R: SOOT, v: v + 0.02, cuts: CS } : { R: TAN, v: v + fold, cuts: CT }; } });
  { const big = nk.map((q) => ({ ...q, ra: q.ra + 1.8, rb: q.rb + 1.8, R: q.R + 1.8 })); add('collar', big, { R: RED, eps: 0.5, ao: 0.3, cast: 0.14, keep: (x, y, z) => { const [f, u] = S.neck.inv([x, y, z]); return abs(f - 7 - u * 0.16) < 4.6 && (abs(S.p.ny) < 60 || z > S.neck.at(7, 0)[2] - 4); }, mat: (q, n, v) => { const [f, u, r] = S.neck.inv(q), t = f - 7 - u * 0.16; if (abs(t) > 3.4) return { R: GOLD, v: v + 0.02, cuts: CB }; const a = atan2(u, r) * 17, s = ((a % 9) + 9) % 9 - 4.5; if (hypot(s, t) < 1.7) return { R: GOLD, v: v + 0.24, cuts: CB }; return { R: RED, v: v + 0.06, cuts: CR }; } }); }
  if (!p.nob) bellS(S, add);
  // the head
  for (const s of [-1]) { const e = earS(S, s); add('earF', e.O, { ao: 0.3, eps: 0.6, mat: (q, n, v) => ({ R: SOOT, v: v - 0.12, cuts: CS }) }); S.earF = e.T; }
  add('jaw', jawS(S.jaw), { eps: 0.6, mat: (q, n, v) => ({ R: WHITE, v: v - 0.12, cuts: CW }) });
  if (p.jaw > 4) add('gullet', [cone(V.mix(h.at(5, -5), S.jaw.at(5, -6)), V.mix(h.at(19, -4), S.jaw.at(18, -6)), (2.4 + p.jaw * 0.06) * HS, (1.4 + p.jaw * 0.05) * HS, 0)], { noShadow: true, mat: (q, n, v) => ({ R: MAW, i: n[2] > 0.8 && h.inv(q)[0] > 9 ? 1 : 0 }) });
  if (p.jaw > 14) { const j = S.jaw, k = HS, o = p.jaw * 0.045; add('tongue', [cone(j.at(5, -4.6, 0), j.at(12, -4 + o, 0.4), 2.6 * k, 2.7 * k, 0), cone(j.at(12, -4 + o, 0.4), j.at(18.6, -4.6 + o * 0.6, 0.8), 2.7 * k, 2 * k, 2)], { noShadow: true, eps: 0.5, mat: (q, n, v) => ({ R: MAW, v: v + 0.1, cuts: [0.12, 0.26, 0.44, 0.64, 0.86] }) }); }
  add('head', skullS(h, S.open, p.cur), { facet: () => h, eps: 0.6, ao: 0.42, selfSeam: 4, mat: (q, n, v) => { const [a, b, r] = h.inv(q); if (a > 24 && b > -0.6) return { R: SOOT, v, i: b > 3.4 && b < 4.6 && a < 26.4 ? 3 : b > 2.6 ? 1 : 0 }; const g = noise(a * 0.3, b * 0.34, 9) * 4; if (a > 15 - clamp((-1 - b) / 5) * 6 + g) return { R: WHITE, v: v + 0.06, cuts: CW }; if (b > 5.6 - max(0, -a) * 0.6 + g * 0.3 && a < 6) return { R: SOOT, v: v + 0.04, cuts: CS }; const fd = (a < 9 && b < 0 && b > -9) ? (abs(((a + b * 0.35 + 20) % 3.4) - 1.7) < 0.34 ? -0.18 : 0.02) : 0; return { R: TAN, v: v + 0.05 + fd, cuts: CT }; } });
  if (p.stk) stickS(S, add);
  { const e = earS(S, 1); add('earN', e.O, { ao: 0.34, eps: 0.6, mat: (q, n, v) => { let m = 1e9, bi = 0; e.T.forEach((t, i) => { const d = hypot(q[0] - t[0], q[1] - t[1]); if (d < m) { m = d; bi = i; } }); const a = e.T[max(0, bi - 1)], b = e.T[min(6, bi + 1)], l = hypot(b[0] - a[0], b[1] - a[1]) || 1, x = ((q[0] - e.T[bi][0]) * (b[1] - a[1]) - (q[1] - e.T[bi][1]) * (b[0] - a[0])) / l; return { R: SOOT, v: v + (x > 3 ? 0.12 : x > -3.4 && x < -1.4 && bi > 1 ? -0.16 : 0.02), cuts: CS }; } }); S.earN = e.T; }
  void c; return { S, G };
}
const RIB = [-31, -17.6, -4.2, 9.2];
// the steeple, as a dog has a stick: by its stump, the point of it out before him. o: where he has hold of it, a: which way it points, z: how far that is out to the eye
export const STICK = { len: 78, stump: 16 };
export function steeple(o, a, z, add, nm = 'stk') {
  const c = cos(z * rad), F = [cos(a * rad) * c, -sin(a * rad) * c, sin(z * rad)], N0 = V.unit(V.cross(F, abs(F[1]) > 0.9 && abs(F[2]) < 0.3 ? [1, 0, 0] : [0, 1, 0])), N = N0[2] < 0 ? V.mul(N0, -1) : N0, U = V.unit(V.cross(F, N)), X = axes(o, U, F, N), st = { R: STONE, cuts: CST, eps: 0.45, ao: 0.36, cast: 0.14 };   // (its own up is the way it points)
  add(nm + 'base', [slab(X, [-10, 10], [-STICK.stump, 6], [-10, 10])], { ...st, holes: [ell(X.at(-7, -STICK.stump - 2, 0), [10, 9, 30], X, 0), ell(X.at(8, -STICK.stump - 1, 0), [6, 5, 30], X, 0)], mat: (q, n, v) => { const [f, u, r] = X.inv(q), x = abs(V.dot(n, X.N)) > 0.6 ? f : r, w = pane(x, u + 9, 3, 13, 0, 0); if (w) return { R: SLATE, v, i: ((u % 3) + 3) % 3 < 1.2 ? 2 : 0 }; if (u > 3.4 || u < 3.4 - STICK.stump + 1) return { R: STONE, v: v - 0.12 }; return { R: SLATE, v: v - 0.06 + (((u % 5) + 5) % 5 < 1 ? -0.14 : 0), cuts: CSL }; } });
  add(nm + 'spire', [cone(X.at(0, 5), X.at(0, STICK.len - STICK.stump), 10, 0.8, 0)], { R: SLATE, cuts: CSL, eps: 0.5, ao: 0.3, mat: (q, n, v) => { const [, u] = X.inv(q), row = ((u % 5) + 5) % 5; return { R: SLATE, v: v + (row < 1 ? -0.14 : 0.02) }; } });
  for (const s of [1, -1]) add(nm + 'pin' + s, [cone(X.at(s * 8.4, 5, 8.4), X.at(s * 8.4, 15, 8.4), 2.3, 0.5, 0)], { ...st, dv: 0.06 });
  return X;
}
// p.stk: the way its point goes and how far that is out to the eye; how much of it is past his teeth; and how far in behind his near lip it lies
export const grip = (S) => { const [a, z, sh = 14, zo = 0] = S.p.stk, c = cos(z * rad), d = [cos(a * rad) * c, -sin(a * rad) * c, sin(z * rad)]; return { d, o: V.add(V.add(V.mix(S.head.at(14.5, -8.5), S.jaw.at(13.5, -4), 0.5), [0, 0, zo]), d, sh) }; };
function stickS(S, add) { S.stick = steeple(grip(S).o, S.p.stk[0], S.p.stk[1], add); S.tip = S.stick.at(0, STICK.len - STICK.stump); }
export function bellS(S, add) {
  const b = S.bell, e0 = b.at(0, 1), ln = V.len(V.sub(e0, S.ring)), sag = V.add(V.mix(S.ring, e0), [0, 1, 0], S.p.bl[2] ? 2.5 : 0), L = [cone(S.ring, sag, 1.6, 1.6, 0), cone(sag, e0, 1.6, 1.6, 0.6)];
  // (the bell-rope out of the tower, with the red and white wool still on it for the ringer's hands)
  add('strap', L, { eps: 0.5, mat: (q, n, v) => { const t = V.len(V.sub(q, S.ring)); return ln < 12 || t % 9 < 5 ? { R: RED, v: v + 0.06, cuts: CR } : { R: STONE, v: v + 0.1, cuts: CST }; } });
  add('bell', [ell(b.at(0, -4, 0), [6.8, 5, 6.8], b, 0), cone(b.at(0, -6), b.at(0, -14), 7.2, 8.6, 2), cone(b.at(0, -14), b.at(0, -21), 8.6, 11.6, 3), cone(b.at(0, -21), b.at(0, -23), 11.9, 11.9, 1)], { eps: 0.5, ao: 0.3, cast: 0.1, holes: [ell(b.at(0, -26, 0), [9.8, 5, 9.8], b, 0)], keep: (x, y, z) => b.inv([x, y, z])[1] > -24.4, mat: (q, n, v) => { const u = -b.inv(q)[1], h2 = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), sp = max(0, V.dot(n, h2)) ** 14 * 0.34; return { R: BRASS, v: v - 0.12 + sp + (abs(u - 9.5) < 0.6 || abs(u - 17) < 0.6 ? -0.24 : abs(u - 10.6) < 0.6 || abs(u - 18.2) < 0.6 ? 0.1 : u > 20.4 ? 0.3 : 0), cuts: [0.04, 0.14, 0.28, 0.48, 0.7, 0.96] }; } });
  const k = S.p.bl[1] || 0, e = V.add(b.at(0, -27), b.F, k); add('clap', [ell(e, [3.4, 3.4, 3.4], b, 0)], { R: IRON, eps: 0.5, mat: (q, n, v) => ({ R: IRON, v: v + 0.1, cuts: [0.14, 0.3, 0.5, 0.74, 0.96] }) });
}

const STEP = () => stepUp([TAN, SOOT, STONE, SLATE, GOLD, BRASS, RED, WHITE]);
export function draw(p) {
  const { S, G } = build(p), Q = new Pic().cast(G); Q.shade().broad(1, 1).tidy(2).seams(1.8); const L = new Img(W, H); Q.bake(L); S.keep = new Set();
  nails(L, Q, S); vane(L, Q, S); only(Q, () => face(L, Q, S)); rim(L, STEP());
  if (!p.free) for (let k = OY * W; k < L.d.length; k++) L.d[k] = 0;
  settle(L); L.outline(OUTLINE); if (!p.free) for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0;
  for (const [pts, w = 3, T = TEETH] of p.smear || []) sweep(L, pts, w, T);
  return { L, S, Q };
}
export const TEETH = [STONE[4], STONE[5], STONE[6], STONE[7]], BELLT = [BRASS[3], BRASS[4], BRASS[5], BRASS[6]], STEEP = [SLATE[3], SLATE[4], SLATE[5], SLATE[6]];
// the way a thing came: thin at its beginning, w at its head, hard tones, only where the picture is empty
function sweep(L, pts, w, T) { const n = pts.length - 1, D = new Map(), m = 160; for (let i = 0; i <= m; i++) { const t = i / m, [x, y] = crv(pts, t * n), r = w / 2 * t ** 0.8 * min(1, (1 - t) * 12 + 0.5); for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) if (hypot(a, b) <= max(0.5, r)) D.set((floor(y + OY) + b) * W + floor(x + OX) + a, t > 0.74 ? 3 : t > 0.48 ? 2 : t > 0.2 ? 1 : 0); } for (const [k, i] of D) if (!L.d[k]) L.d[k] = num(T[i]); }
const put = (L, x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H && (!MASK || MASK(y * W + x))) L.d[y * W + x] = num(c); };
const at = (q) => [floor(q[0] + OX), floor(q[1] + OY)];
let MASK = null; const HEADS = new Set(['head', 'jaw', 'gullet', 'tongue', 'neck']), only = (Q, f) => { MASK = (k) => !Q.g[k] || HEADS.has(Q.groups[Q.g[k]].name); f(); MASK = null; };
function run(L, pts, c, w = 1) { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [at(pts[i]), at(pts[i + 1])], n = max(1, abs(a[0] - b[0]), abs(a[1] - b[1])); for (let j = 0; j <= n; j++) for (let k = 0; k < w; k++) put(L, round(lerp(a[0], b[0], j / n)), round(lerp(a[1], b[1], j / n)) + k, c); } }
function nails(L, Q, S) { for (const [l, far] of [[S.bF, 1], [S.fF, 1], [S.bN, 0], [S.fN, 0]]) for (const [a, b] of l.nail) { const s = Q.seen(V.mix(a, b, 0.4), 4), [x0, y0] = at(a), [x1, y1] = at(b); if (!s && Q.has(x1, y1)) continue; const n = max(2, abs(x1 - x0), abs(y1 - y0)); for (let i = 0; i <= n; i++) { const x = round(lerp(x0, x1, i / n)), y = round(lerp(y0, y1, i / n)); put(L, x, y, NAIL[far ? 1 : i < n * 0.6 ? 3 : 2]); if (i < n * 0.7) put(L, x, y + 1, NAIL[far ? 0 : 1]); } } }
// the weathercock
const COCK = ['.....gg....', 'g...gggr...', 'gg.ggggg...', 'gggggggy...', '.gggggg....', '..gggg.....', '....g......'];
function vane(L, Q, S) { if (S.stick) { const [x, y] = at(S.tip), d = S.stick.U; for (let i = 0; i < 7; i++) put(L, round(x + d[0] * i), round(y + d[1] * i), i < 3 ? IRON[4] : GOLD[4]); const n = [-d[1], d[0]]; for (let i = 3; i < 7; i++) for (const w of i < 5 ? [-2, -1, 1, 2] : [-1, 1]) put(L, round(x + d[0] * i + n[0] * w), round(y + d[1] * i + n[1] * w), GOLD[w < 0 ? 5 : 3]); return; } if (S.p.wr) return; const [x, y] = at(S.cha.at(TOW.f, TOW.sp - 2)); for (let i = 0; i < 9; i++) put(L, x, y - i, IRON[4]); for (let j = 0; j < 7; j++) for (let i = 0; i < 11; i++) { const c = COCK[j][i]; if (c !== '.') put(L, x - 4 + i, y - 15 + j, c === 'r' ? RED[4] : c === 'y' ? GOLD[2] : GOLD[j < 2 ? 5 : j < 4 ? 4 : 3]); } }
function tooth(L, Q, q, w, l, d = 1) { const [x, y] = at(q); for (let i = 0; i < l; i++) { const h = max(0.5, (w / 2) * (1 - (i / l) ** 1.3)); for (let a = Math.ceil(-h); a <= Math.floor(h - 0.01); a++) { const X = x + a, Y = y + d * i, k = Y * W + X; if (X < 0 || X >= W || Y < 0 || Y >= H || (Q.g[k] && Q.z[k] > q[2] + 3)) continue; put(L, X, Y, STONE[i < l * 0.3 ? 5 : a < 0 ? 6 : 7]); } } }
function face(L, Q, S) {
  const sd = S.head.N[2] >= 0 ? 1 : -1, mir = (f) => ({ ...f, at: (a, b, r = 0) => f.at(a, b, r * sd) }), h = mir(S.head), j = mir(S.jaw), p = S.p, o = S.open, fx = S.head.F[0] < 0 ? -1 : 1, lift = (a, b, r) => h.at(a, b + o * 4.4, r), on = (q) => { const [x, y] = at(q), k = y * W + x; return !(Q.g[k] && Q.z[k] > q[2] + 7); };
  if (!on(h.at(12, -2, 6))) return;   // (his face is turned away, or behind something)
  // the hem of the lip, drawn up off the teeth as he opens; the nose; the folds of his brow and his cheek; and the eye with the red of its lid hanging
  if (p.jaw > 14) { for (const [a, b, w, l] of [[21.6, -3.6, 3, 5], [15.4, -5, 3, 4], [12.6, -5.6, 3, 4]]) tooth(L, Q, h.at(a, b - 1, 3.4), w, l); tooth(L, Q, h.at(18.8, -4.4, 3.6), 5, 11); for (const [a, b, w, l] of [[19.4, -4.6, 4, 9], [16, -4.6, 2, 4], [13, -4.6, 3, 4]]) tooth(L, Q, j.at(a, b, 3), w, l, -1); }
  run(L, [lift(7 - o, -11 + o * 1.6, 6), lift(8.8 - o, -15.6 + o * 3.4, 6), lift(12, -16.6 + o * 4.6, 6), lift(14.6, -13.2 + o * 2.2, 5), lift(17.4, -14 + o * 3.4, 5), lift(20.8, -14.2 + o * 3.6, 4), lift(23.6, -11 + o * 2, 4), h.at(24.4, -5.6 + o * 2, 3.4)], INKN); if (!stk(p)) run(L, [h.at(23.4, -1.6, 3.6), h.at(22.2, -4.6 + o, 4)], WHITE[1]);
  { const [x, y] = at(h.at(26, 1.8, 2.8)); put(L, x, y, INKN); put(L, x - fx, y, INKN); put(L, x - fx, y + 1, INKN); }
for (const [a, b, c, d] of [[1.6, 4.6, 8.4, 8.4], [0.4, 6.6, 6, 9.6]]) run(L, [h.at(a, b, 5), h.at((a + c) / 2, (b + d) / 2 + 0.7, 5), h.at(c, d, 4.4)], TAN[2]); run(L, [h.at(7.4, -0.6, 6.6), h.at(8.4, -3, 7), h.at(8, -5.4, 7.4)], TAN[2]); run(L, [h.at(12, -0.8, 5.4), h.at(12.2, -3, 6.4)], TAN[2]);
  const [x, y] = at(h.at(9.2, 2.4, 6)); EYE[p.lid < 0.4 ? 'shut' : p.lid > 1.5 ? 'wide' : 'sad'].forEach((l, b) => [...l].forEach((c, a) => { if (c !== '.') put(L, x + (a - 5) * fx, y + b - 5, EYEC[c]); }));
}
// his eye, by hand; the inner corner of it, by his nose, at the right. A sad one: the lid falls away to the ear, and the red of the under lid hangs
const EYEC = { w: WHITE[2], n: TAN[1], c: WHITE[4], b: BRASS[1], h: TAN[5], t: TAN[4], d: TAN[2], k: INKN, y: FIRE[5], o: BRASS[4], f: FIRE[3], r: RED[3], R: RED[2] };
const EYE = {
  sad: ['......hhh.', '....hhkkkh', '..hhkkkkk.', '.hkkwnnkk.', 'hkkwwncck.', '.dkwwnnnk.', '..kRwnnk..', '...RRRR...', '...ddddd..'],
  wide: ['.....hhhh.', '...hhkkkk.', '..kkkyyook', '.kkyyokkok', '.kkooofffk', '..kRfffrk.', '...kRrrk..', '....ddd...'],
  shut: ['....hhhh..', '..hhtttth.', '.httttttth', '.kttttttk.', '.kkttttkk.', '..kkkkkk..', '...dkkd...', '....dd....'] };
const stk = (p) => !!p.stk;
export function paint(p) { const { L, S } = draw(p), at = {}; for (const [n, q] of [['head', S.head.at(8, 0)], ['mouth', S.head.at(20, -7)], ['bell', S.bell.at(0, -14)], ['crown', S.bell.at(0, 2)], ['ring', S.ring], ['rose', S.cha.at(GAB.f, GAB.rose, GAB.r)], ['tower', S.cha.at(TOW.f, S.p.wr ? 34 : TOW.u)], ['roofA', S.cha.at(-23, 26)], ['roofB', S.cha.at(12, 26)], ...(S.tip ? [['tip', S.tip]] : [])]) at[n] = [round(q[0]), round(q[1])]; at.throat = throatOf(L, at.ring); return { layers: { body: L }, at }; }
// where a rope tied to his collar is seen to come from: the lowest of the collar's own red (broader than any rope) near its ring in the finished picture, and nothing where his ear or his chin is before all of it
let BAND = null;
function throatOf(I, r) { BAND = BAND || new Set(RED.map((c) => (typeof c === 'number' ? c : C(c)) >>> 0)); const X = OX + r[0], Y = OY + r[1]; for (let y = Y + 17; y > Y - 16; y--) { let n = 0, m = 0; for (let x = X - 16; x < X + 13; x++) if (BAND.has(I.get(x, y) >>> 0) && [-1, -2, -3].some((d) => BAND.has(I.get(x, y + d) >>> 0))) { n++; m += x; } if (n > 3) { const q = [round(m / n) - OX, y + 1 - OY]; return q[1] < r[1] - 4 || abs(q[0] - r[0]) > 7 ? null : q; } } return null; }
