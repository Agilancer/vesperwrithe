// The Chimera, made again: the figure (tools/art/bosses/menagerie.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHAT IT IS: three beasts that hated one another, made one for the king's ring by keepers who had never been told no. Before, an old Barbary lion with a mane
// gone black to the belly. Out of his back, behind the withers, a billy goat as old as he is, in a fleece that has run down over the lion's
// spine and made the whole hind end its own, hooves and all; it had the fire, and kept it. And for a tail a hooded viper as thick as a man's thigh, that looks the other way. None of the
// three has forgiven the other two. The harness is the ring's: a crimson girth with gilt edges and dagged ends, laced on over the seam where the lion stops,
// and an iron collar on the lion with a length of its chain.
//
// It is built as Vargan is (_vargan.mjs), with ../foes/redo/lycans/_beast.mjs: bones and muscles set as solids in three dimensions, lit once, every pixel a step of a master
// ramp; then the hair, lock by lock, the upper over the lower. x ahead of its middle, y down, z to the eye; feet on y = 0; it looks right.
import { Img, V, clamp, lerp, hash, rad, frameOf, axes, scaled, ik3, crv, ell, cone, skinAt, Pic, rim, settle, ink, claws, INK, LIGHT, C } from '../foes/redo/lycans/_beast.mjs';
import * as PAL from '../palette.mjs';
const { sin, cos, abs, max, min, PI, hypot, floor, round, ceil, pow } = Math;
const { ENV, PHOBOS: PH, BOSSES_2: B2, BOSSES_3: B3, FOES_BEASTS: BE, FOES_GARRISON_RAW: FG, FOES_BEASTS_RAW: FR } = PAL;
export const W = 640, H = 350, OX = 320, OY = 310;
export const TAWNY = ENV.lampstone, MANE = ENV.firestone, WOOL = [B2.ossein[1], PH.bone[1], PH.bone[2], PH.bone[3], PH.bone[4], PH.bone[5]], IRON = ENV.iron, GOLD = FG.brass, RED = PH.blood, SCALE = FR.leaf, BELLY = B3.belly, HOOF = [TAWNY[0], TAWNY[1], TAWNY[2], TAWNY[3], TAWNY[5]],
  HORNG = [FR.quill[0], FR.quill[1], FR.quill[2], FR.quill[3], FR.quill[4], FR.quill[5] ?? FR.quill[4]], CLAW = [B2.ossein[2], B2.ossein[4], B2.ossein[6], B2.ossein[7]], CLAWF = [B2.ossein[1], B2.ossein[3], B2.ossein[4], B2.ossein[5]], EYE = BE.ember, MAW = [BE.petal[0], BE.petal[1], BE.petal[2], BE.petal[3]], NOSE = [BE.sting[0], BE.sting[1], TAWNY[1], TAWNY[3]], BILE = FG.mustard, CREAM = [TAWNY[3], TAWNY[5], TAWNY[6], TAWNY[7], B2.ossein[6]];
const CT = [0.0, 0.14, 0.29, 0.46, 0.65, 0.88, 1.14], CW = [0.06, 0.24, 0.44, 0.7, 1.0], CG = [0.08, 0.22, 0.38, 0.56, 0.76, 0.96], CI = [0.08, 0.24, 0.44, 0.66, 0.9], CS = [0.02, 0.14, 0.28, 0.44, 0.62, 0.84, 1.1], CM = [0.04, 0.2, 0.38, 0.58, 0.82, 1.06], CR = [0.12, 0.3, 0.5, 0.74, 1.0];
const UPA = 30, FOA = 32, THI = 33, SHI = 33, CAN = 25, SPINE = 98, HS = 1.84, GS = 1.5, VS = 1.62, TAIL = 160;

// ---------------------------------------------------------------- the pose
// b: the lion's chest [x, height]; yaw: turned to the eye, cy: the chest more than the hips; cp: the chest pitched down; sl: how far the back falls to the croup; pp: the croup's own pitch
// nk ny: the lion's neck above level, and its turn; hd hy hr: the face below level, its turn, its tilt; jaw: open; ear: 0 up .. 1 flat; lid; br: breath; hk: the mane up
// gn: the goat's neck, its two lengths above level; gy; gh: its face below level; gj: its jaw; gr: its tilt; gl: its eye; gf: fire in its throat 0 .. 1
// tl: the viper, which way it goes at seven stations from root to neck (0 ahead, 90 up, 180 behind); tz: how far it stands out to the eye at the root and at the neck
// vh: which way the snake looks; vj: its jaws; vo: its hood spread
// fN fF: the lion's paw [x, lift, the paw's slope, z]; kN kF: which way the elbow goes; cl: claws out; bN bF: the goat's hoof [x, lift, slope of the cannon, slope of the hoof, z]
export const BASE = { b: [48, 67], yaw: 20, cy: 4, cp: 4, sl: 2, pp: 8, nk: 26, ny: -2, hd: 14, hy: -6, hr: 0, jaw: 8, ear: 0.1, lid: 1, br: 0, hk: 0,
  gn: [72, 58], gy: -4, gh: 14, gj: 2, gr: 0, gl: 1, gf: 0, tl: [194, 182, 138, 82, 40, 70, 44], tz: [-6, 4], vh: 4, vj: 4, vo: 0.7,
  fN: [56, 0, 0, 16], fF: [78, 0, 0, -15], kN: null, kF: null, cl: 0, bN: [-60, 0, 78, 0, 14], bF: [-40, 0, 76, 0, -13], kd: null, hs: 0, ch: null, tb: null, free: 0, bd: [0, 0] };
export const P = (o) => ({ ...BASE, ...o });

export function solve(p) {
  const che = frameOf([p.b[0], -p.b[1], 0], p.yaw + p.cy, p.cp), a = p.sl * rad, yw = (p.yaw + p.cy * 0.4) * rad, hip = V.add(che.at(-4, 0, 0), [-cos(a) * cos(yw), sin(a), -cos(a) * sin(yw)], SPINE - 4), pel = frameOf(hip, p.yaw, p.pp), y1 = p.yaw + p.cy + p.ny;
  const neck = frameOf(che.at(17, 13, 0), y1, -p.nk), poll = neck.at(22, 3), head = scaled(frameOf(poll, y1 + p.hy, p.hd, [0, 0, 0], p.hr), HS), jaw = scaled(frameOf(head.at(4, -5), y1 + p.hy, p.hd + p.jaw, [4 * HS, -5 * HS, 0], p.hr), HS);
  const yg = p.yaw + p.gy, g0 = V.mix(che.at(-30, 18, 0), pel.at(34, 14, 0), 0.66), gA = frameOf(g0, yg, -p.gn[0]), gm = gA.at(30, 0), gB = frameOf(gm, yg, -p.gn[1]), gp = gB.at(25, 0), gh = scaled(frameOf(gp, yg, p.gh, [0, 0, 0], p.gr), GS), gj = scaled(frameOf(gh.at(2, -4), yg, p.gh + p.gj, [2 * GS, -4 * GS, 0], p.gr), GS);
  const sy = sin(p.yaw * rad), S = { p, che, pel, neck, poll, head, jaw, g0, gA, gB, gm, gp, gh, gj };
  const fore = (f, s, k) => { const top = che.at(7, 0, 17 * s), pf = scaled(frameOf([f[0], -5.6 - f[1], f[3] ?? 16 * s], p.yaw * 0.6 + (p.cl && f[1] > 20 ? 36 * s : 0), f[2]), 1), wr = pf.at(-8.5, 8.5, 0), q = ik3(top, wr, UPA, FOA, k || [-1, 0.25, -sy * 0.3 + s * 0.14]); return { top, elb: q.mid, wri: q.end, pf, s }; };
  const hind = (f, s) => { const top = pel.at(-1, -3, 11 * s), cof = [f[0], -9 - f[1], f[4] ?? 13 * s], c = f[2] * rad, ho = V.add(cof, [-cos(c) * CAN, -sin(c) * CAN, -s * 1.2]), k = ik3(top, ho, THI, SHI, p.kd || [1, 0.1, sy * 0.4 + s * 0.2]); return { top, knee: k.mid, hock: k.end, cof, s, toe: f[3] || 0 }; };
  S.fN = fore(p.fN, 1, p.kN); S.fF = fore(p.fF, -1, p.kF); S.bN = hind(p.bN, 1); S.bF = hind(p.bF, -1);
  // the viper: a run of points from the croup
  const n = 26, st = TAIL / n, T = [], r = pel.at(-13, 6, 0); let x = r[0], y = r[1]; for (let i = 0; i <= n; i++) { const t = i / n, g = crv(p.tl, t * 6) * rad; T.push([x, p.free ? y : min(y, -7), r[2] + lerp(p.tz[0], p.tz[1], t * t * (3 - 2 * t))]); x += cos(g) * st; y -= sin(g) * st; } S.tail = T;
  const e = T[n], d = V.unit(V.sub(e, T[n - 1])), va = p.vh * rad, F = [cos(va), -sin(va), 0.0001], flip = cos(va) < 0 ? -1 : 1, U = [sin(va) * -flip * -1 * 1, -cos(va) * flip * 1, 0], N = [0, 0, 1]; void d;
  S.vip = scaled(axes(e, V.unit(F), V.unit([-sin(va) * flip, -cos(va) * flip, 0]), N), VS); S.vflip = flip; void U; S.ring = neck.at(3, -30, 10); S.belt = [-7, 0, 7].map((e, i) => { const c = V.mix(che.at(-30, 0), pel.at(26, 0), 0.62), d = V.unit(V.sub(che.at(-10, 0), pel.at(8, 0))); return [c[0] - che.U[0] * 17 + d[0] * e, c[1] - che.U[1] * 17 + d[1] * e, c[2] + 13 + (i === 1 ? 1 : 0)]; });
  return S;
}

// ---------------------------------------------------------------- the masses
export function trunk(S) {   // the lion's: the cage, the keel, the loins as far as the seam
  const { pel, che, p } = S, b = p.br, O = [], E = (fr, f, u, r, rs, k) => O.push(ell(fr.at(f, u, r), rs, fr, k));
  E(che, 0, 0, 0, [31, 27 + b, 21 + b * 0.8], 0); E(che, 16, -6, 0, [17, 21, 14], 8); O.push(cone(che.at(-14, 2), pel.at(26, 1), 24 + b, 18.5, 12)); O.push(cone(che.at(-12, -9 - b), pel.at(28, -5), 17, 12, 10));
  E(che, -4, 17, 0, [17, 12, 13], 8);
  for (const s of [1, -1]) { E(che, 3, 6, 15 * s, [15, 20, 9.5], 5); E(che, 12, -4, 13 * s, [11, 14, 9], 4); }
  return O;
}
export function croup(S) { const { pel, che } = S, O = []; O.push(ell(pel.at(-1, -1, 0), [18.5, 17.5, 15.5], pel, 0)); O.push(cone(pel.at(4, 1), pel.at(30, 1), 18, 18.6, 8)); return O; }
const neckS = (S) => [cone(S.che.at(10, 12), S.neck.at(20, 0), 21, 15, 0), cone(S.che.at(20, 4), S.neck.at(18, -6), 15, 11, 7)];
// the mane has a body of its own: what the locks are laid on
export function maneS(S) { const { neck, che } = S; return [ell(neck.at(9, -1, 0), [17, 29, 24], neck, 0), ell(che.at(17, 2, 0), [19, 25, 21], che, 9), ell(neck.at(18, 0, 0), [9, 23, 19.5], neck, 6), ell(che.at(2, 17, 0), [18, 12, 15], che, 8)]; }
const goatS = (S) => [cone(V.add(S.g0, S.gA.F, -8), S.gA.at(14, 0), 15.5, 11, 0), cone(S.gA.at(10, 0), S.gB.at(2, 0), 11, 9.4, 5), cone(S.gm, S.gB.at(17, 0), 9.4, 7.6, 4), ell(S.g0, [19, 9, 15], S.pel, 7)];
function foreS(l, S, far) {
  const k = far ? 0.97 : 1, O = [], d1 = V.unit(V.sub(l.elb, l.top)), d2 = V.unit(V.sub(l.wri, l.elb)), bk = V.unit(V.sub(l.elb, V.mix(l.top, l.wri))), fw = V.mul(bk, -1); let sg = 0; const T = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk, { sg }));
  O.push(ell(V.add(l.top, d1, 2), [14, 16, 10.5], S.che, 0, { sg })); T(V.add(l.top, d1, 6), V.add(l.elb, d1, -5), 12, 9, 6); T(V.add(V.add(l.top, d1, 10), bk, 5), V.add(l.elb, d1, -3), 8.6, 6.4, 4);
  sg = 1; T(V.add(l.elb, d1, -2), V.add(l.elb, d2, 3), 7.8, 8.6, 4); T(V.add(l.elb, d2, 3), V.add(l.wri, d2, -2), 9.2, 5.9, 4); T(V.add(V.add(l.elb, d2, 3), fw, 3), V.add(V.add(l.elb, d2, 20), fw, 1), 6.4, 4, 3); T(V.add(V.add(l.elb, d2, 2), bk, 3), V.add(V.add(l.elb, d2, 16), bk, 1.4), 5.6, 3.6, 2.4); O.push(ell(l.wri, [6.4 * k, 6 * k, 6 * k], S.che, 2, { sg }));
  return O;
}
function pawS(l, S, far) {
  const f = l.pf, k = far ? 1.5 : 1.7, F2 = scaled(f, k), O = [cone(l.wri, F2.at(-1.8, 1.9, 0), 6.2, 7, 0), ell(F2.at(0, 0.8, 0), [6.4 * k, 4.6 * k, 6.6 * k], f, 2)], N = [], D = [], cl = S.p.cl, up = f.F[1] < -0.3;
  for (const [r, a] of [[-5, 4.4], [-1.7, 6.4], [1.8, 6.6], [5.1, 4.8]]) { O.push(ell(F2.at(a - 0.5, -0.3, r * 1.1), [3.1 * k, 3.3 * k, 2.2 * k], f, 0.4)); if (up) D.push(ell(F2.at(a + 0.5, -2.7, r * 1.1), [1.9 * k, 1.5 * k, 1.5 * k], f, 0)); N.push([F2.at(a + 1.6, 1 + cl * 0.4, r * 1.12), F2.at(a + 2.7 + cl * 0.5, 0.4 + cl * 0.4, r * 1.16), F2.at(a + 2.7 + cl * 0.9, -1.5 - cl * 0.9, r * 1.2)]); }
  if (up) D.push(ell(F2.at(-0.4, -3.2, 0), [3.6 * k, 1.8 * k, 4.2 * k], f, 0));
  return { O, N, D };
}
function hindS(l, S, far) {
  const fw = S.p.kd ? V.unit([S.p.kd[0], S.p.kd[1], 0]) : S.pel.F, bk = V.mul(fw, -1), O = [], d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.hock, l.knee)), d3 = V.unit(V.sub(l.cof, l.hock)), k = far ? 0.96 : 1; let sg = 0; const T = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk, { sg }));
  T(V.add(l.top, bk, 1), V.add(l.knee, d1, -4), 16.4, 9.6, 0); T(V.add(l.top, bk, 8), V.add(V.add(l.knee, bk, 6), d1, -4), 12, 7.4, 4); T(V.add(l.top, fw, 5), V.add(V.add(l.knee, fw, 1), d1, -8), 12, 8, 4);
  sg = 1; T(V.add(l.knee, d1, -4), V.add(l.knee, d2, 4), 8.8, 8, 4); T(V.add(l.knee, d2, 2), V.add(l.hock, d2, -4), 8.2, 4.6, 4); T(V.add(V.add(l.knee, d2, 6), bk, 3), V.add(l.hock, d2, -9), 6, 3.8, 3);
  sg = 2; T(V.add(l.hock, bk, 2), V.add(l.hock, bk, 1), 4.6, 4.2, 1.4); T(l.hock, V.add(l.cof, d3, -4), 4, 3.5, 2); T(V.add(l.cof, d3, -4), l.cof, 4.2, 4.6, 1);
  return O;
}
// the hoof: two toes, a cleft between, the sole flat
function hoofS(l, S) { const f = frameOf(l.cof, S.p.yaw * 0.7, l.toe), O = [], cut = []; for (const r of [-2.5, 2.5]) { O.push(cone(f.at(-0.6, 0.4, r), f.at(4.6, -7.2, r * 1.2), 4.1, 3.5, 0.2)); O.push(cone(f.at(-2.4, -1.4, r), f.at(-0.4, -7.2, r * 1.1), 3.6, 3.7, 0.6)); } cut.push(ell(f.at(2, -17, 0), [24, 8.2, 24], f, 0)); return { O, cut }; }

// ---------------------------------------------------------------- the three heads
function lionS(h) {
  const k0 = h.k, O = [], E = (a, b, r, rs, k) => O.push(ell(h.at(a, b, r), V.mul(rs, k0), h, k)), T = (a, b, ra, rb, k) => O.push(cone(h.at(...a), h.at(...b), ra * k0, rb * k0, k));
  E(3, 0.6, 0, [9.6, 8.4, 8.4], 0); T([7, 3.2, 0], [20.6, 1.4, 0], 5.8, 4.2, 4); E(21, -0.8, 0, [4.6, 4.8, 4.4], 2.4); E(24.8, 1.3, 0, [2, 2.2, 3.2], 1);
  for (const s of [1, -1]) { E(9.4, 5, 4.4 * s, [5, 2.2, 2.8], 1.4); E(6, -3.6, 6.2 * s, [7, 6, 3.4], 3); E(19.4, -3.6, 3.3 * s, [5.6, 4.7, 3.1], 1.6); E(13.6, -0.4, 4.4 * s, [4.4, 2.4, 2], 1.2); }
  return O;
}
const lionJaw = (j) => { const k = j.k; return [cone(j.at(3, -7.4, 3.6), j.at(17.6, -8.6, 1.8), 3.4 * k, 2.8 * k, 0), cone(j.at(3, -7.4, -3.6), j.at(17.6, -8.6, -1.8), 3.4 * k, 2.8 * k, 3), ell(j.at(19.2, -8.8, 0), [3.8 * k, 3.4 * k, 3.6 * k], j, 2.4), cone(j.at(0, -6, 0), j.at(9, -8.6, 0), 5 * k, 4 * k, 3)]; };
function lionEar(S, far) { const h = S.head, s = far ? -1 : 1, e = clamp(S.p.ear), a = h.at(1.6 - e * 3, 7 - e, 6.6 * s), b = h.at(-0.6 - e * 5, 12.4 - e * 5, 8.4 * s), k = HS; return { O: [ell(b, [4.1 * k, 4.3 * k, 2.4 * k], h, 0), cone(a, b, 4 * k, 3.4 * k, 2)], cut: [ell(V.add(b, h.dirOf(0.8 * k, -0.2 * k, 2.6 * k)), [2.6 * k, 2.8 * k, 2 * k], h, 0)] }; }
function goatHead(h) {
  const k0 = h.k, O = [], E = (a, b, r, rs, k) => O.push(ell(h.at(a, b, r), V.mul(rs, k0), h, k)), T = (a, b, ra, rb, k) => O.push(cone(h.at(...a), h.at(...b), ra * k0, rb * k0, k));
  E(2, 0.6, 0, [7, 6, 5.4], 0); T([6, 2, 0], [20, -1.4, 0], 4.4, 3.1, 3); E(22, -2.4, 0, [3.6, 3.3, 3], 1.6); for (const s of [1, -1]) { E(8, 2.8, 3.4 * s, [3.4, 1.7, 1.8], 1); E(5, -3, 3.6 * s, [6.4, 4.4, 2.4], 2.4); }
  return O;
}
const goatJaw = (j) => { const k = j.k; return [cone(j.at(2, -5.2, 0), j.at(19.6, -6, 0), 3.4 * k, 2.1 * k, 0), ell(j.at(20.4, -6.1, 0), [2.6 * k, 2 * k, 2.2 * k], j, 1.4)]; };
// a horn: the ibex's, up off the brow and back in one long sweep, a ridge every few pixels
function hornS(h, s) { const O = [], P0 = []; let a = s < 0 ? 90 : 105, x = 2.4, y = 4.6, r = 2.4 * s; for (let i = 0; i <= 17; i++) { P0.push(h.at(x, y, r)); const st = 3.05; x += cos(a * rad) * st; y += sin(a * rad) * st; r += s * (i < 5 ? 0.35 : 0.2); a += 8.8 - i * 0.12; } for (let i = 0; i < 17; i++) { const w = (t) => 4.3 * pow(1 - t, 0.72) + 0.7; O.push(cone(P0[i], P0[i + 1], w(i / 17) * h.k, w((i + 1) / 17) * h.k, 0, { ix: i })); } return { O, pts: P0 }; }
function goatEar(S, s) { const h = S.gh, k = GS, a = h.at(-1, 2.4, 5 * s), b = h.at(-6, 0.4, 9 * s), c = h.at(-11.4, -4.6, 10 * s); return [cone(a, b, 1.7 * k, 2.7 * k, 0), cone(b, c, 2.7 * k, 0.6 * k, 1)]; }
// the snake: the body in links, the hood, the wedge of a head with a horn over each eye
const vw = (t) => (t < 0.12 ? 9.6 : t < 0.7 ? lerp(9.6, 8.2, (t - 0.12) / 0.58) : lerp(8.2, 6.4, (t - 0.7) / 0.3));
function snakeS(S) { const T = S.tail, n = T.length - 1, O = []; for (let i = 0; i < n; i++) O.push(cone(T[i], T[i + 1], vw(i / n), vw((i + 1) / n), 1.5, { ix: i })); return O; }
function hoodS(S) { const T = S.tail, n = T.length - 1, o = S.p.vo, c = T[n - 3], d = V.unit(V.sub(T[n], T[n - 6])), fr = axes(c, d, [d[1], -d[0], 0], [0, 0, 1]); return { O: [ell(c, [17, 7 + 9.5 * o, 5.4], fr, 0), ell(V.add(c, d, 7), [11, 6 + 7 * o, 5], fr, 3)], fr }; }
function viperS(S) { const h = S.vip, j = S.vjaw, k = h.k; const O = [ell(h.at(3, 0.8, 0), [7 * k, 4.4 * k, 5.6 * k], h, 0), cone(h.at(6, 1.2, 0), h.at(16, 0.2, 0), 4 * k, 2.5 * k, 2)]; for (const s of [1, -1]) { O.push(ell(h.at(1.4, -0.6, 4 * s), [5 * k, 3.2 * k, 2.8 * k], h, 2)); O.push(ell(h.at(8.4, 3.6, 3 * s), [3 * k, 1.3 * k, 1.5 * k], h, 0.8)); } void j; return O; }

// ---------------------------------------------------------------- the short hair on a limb: three planes broken into one another in points
function planes(bones, o = {}) {
  const B = bones.map(([a, b]) => { const l = hypot(b[0] - a[0], b[1] - a[1]) || 1, d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; let f = [d[1], -d[0]]; if (f[0] * 0.48 - f[1] * 0.62 < 0) f = [-f[0], -f[1]]; return { a, d, f, l }; });
  return (q0, n, v, q) => { const g = min(q.sg || 0, B.length - 1), m = g ? 1 : 0.5, { a, d, f } = B[g], al = (q0[0] - a[0]) * d[0] + (q0[1] - a[1]) * d[1], s = n[0] * f[0] + n[1] * f[1], pt = (len, ph) => 1 - ((((al + ph) % len) + len) % len) / len, L0 = o.len ?? 15;
    let i = s > 0.62 - 0.3 * m * pt(L0 * 0.8, 5 + g * 7) ? 5 : s > 0.2 - 0.44 * m * pt(L0, 3 + g * 4) ? 4 : s > -0.3 - 0.4 * m * pt(L0 + 2, g * 5) ? 3 : s > -0.84 ? 2 : 1; if (g === 1 && al < (o.under ?? 0) + s * 3) i -= 1; if (v < 0.16) i -= 1; if (v < 0) i -= 1; return { i: clamp(i - (o.dark || 0), 0, o.top ?? 6) }; };
}

// ---------------------------------------------------------------- all of it
export function build(p) {
  const S = solve(p), h = S.head, G = [], add = (name, solids, o = {}) => { G.push({ name, solids, R: TAWNY, cuts: CT, ...o }); return G[G.length - 1]; }, limb = (q) => axes([0, 0, 0], V.unit(V.cross([0, 0, 1], V.unit(q.t === 1 ? q.d : [0, 1, 0]))), V.mul(V.unit(q.t === 1 ? q.d : [0, 1, 0]), -1), [0, 0, 1]);
  const fc = (_, q) => (q.t === 1 ? limb(q) : S.che), FAR = -0.18;
  S.vjaw = scaled(axes(S.vip.at(2, -1.6, 0), S.vip.F, S.vip.U, S.vip.N), VS); { const a = p.vj * rad, F = V.unit(V.add(V.mul(S.vip.F, cos(a)), S.vip.U, -sin(a))), U = V.unit(V.add(V.mul(S.vip.U, cos(a)), S.vip.F, sin(a))); S.vjaw = scaled(axes(S.vip.at(2, -1.6, 0), F, U, S.vip.N), VS); }
  // the goat's hind end
  for (const [l, far] of [[S.bF, 1], [S.bN, 0]]) { const w = hoofS(l, S);
    add('leg' + far, hindS(l, S, far), { R: WOOL, cuts: CW, dv: far ? FAR : 0, facet: fc, hard: 0.5, ao: 0.46, cast: 0.1, mat: planes([[l.top, l.knee], [l.knee, l.hock], [l.hock, l.cof]], { dark: far ? 2 : 1, len: 13, top: 5 }) });
    add('hoof' + far, w.O, { R: HOOF, cuts: [0.1, 0.32, 0.56, 0.84], holes: w.cut, dv: far ? -0.14 : 0.04, eps: 0.5, ao: 0.4 }); }
  add('croup', croup(S), { R: WOOL, cuts: CW, facet: () => S.pel, hard: 0.4, fur: [17, 6, 0.1], ao: 0.42, dv: -0.06, noSeam: true });
  // the lion's body
  add('trunk', trunk(S), { facet: () => S.che, hard: 0.4, fur: [17, 7, 0.03], selfSeam: 7, cast: 0.06, ao: 0.3, mat: (q) => { const c = S.che.inv(q), rib = c[0] < -8 && c[0] > -42 && c[1] < 10 && c[1] > -16 ? (((c[0] + c[1] * 0.35) % 9 + 9) % 9 < 2 ? -0.13 : 0) : 0; return { dv: 0.2 + (c[1] < -16 ? -0.14 : c[1] > 9 ? 0.06 : 0) + rib }; } });
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { const w = pawS(l, S, far); l.nail = w.N;
    add('arm' + far, foreS(l, S, far), { dv: far ? FAR : 0.02, facet: fc, hard: 0.5, cast: far ? 0.17 : 0.1, ao: 0.42, mat: planes([[l.top, l.elb], [l.elb, l.wri]], { under: 5, dark: far ? 2 : 0, len: 15 }) }); add('paw' + far, w.O, { dv: far ? FAR : 0.08, eps: 0.6, ao: 0.46, selfSeam: 1 }); if (w.D.length) add('pad' + far, w.D, { R: [MANE[0], MANE[1], MANE[2]], cuts: [0.3, 0.7], noShadow: true, dv: far ? FAR : 0 }); }
  // the girth the ring's harness-makers laced on over the seam
  { const c0 = V.mix(S.che.at(-30, 0), S.pel.at(26, 0), 0.62), d = V.unit(V.sub(S.che.at(-10, 0), S.pel.at(8, 0))), big = [...trunk(S).slice(0, 4), ...croup(S)].map((q) => (q.t === 1 ? { ...q, ra: q.ra + 2, rb: q.rb + 2, R: q.R + 2 } : { ...q, ra: q.ra + 2, rb: q.rb + 2, rc: q.rc + 2, R: q.R + 2 })), at = (q) => V.dot(V.sub(q, c0), d) + (S.che.inv(q)[1]) * 0.12;
    add('girth', big, { R: RED, cuts: CR, eps: 0.6, ao: 0.34, cast: 0.12, dv: 0.06, keep: (q) => abs(at(q)) < 7.6, mat: (q) => { const t = abs(at(q)); return t > 5.4 ? { R: GOLD, cuts: CG, dv: t > 6.8 ? -0.12 : 0.1 } : t > 4.4 ? { dv: -0.4 } : { dv: 0.02 }; } }); S.girth = { c0, d }; }
  // the mane, and what it is on
  add('mane', [...neckS(S), ...maneS(S)], { R: MANE, cuts: CM, dv: -0.3, fur: [18, 7, 0.12], ao: 0.5, noSeam: true });
  // the lion's head
  add('jaw', lionJaw(S.jaw), { dv: 0.08, eps: 0.6, mat: (q, n, v) => { const [a, b] = S.jaw.inv(q); return a > 13 + hash(floor(b), 9) * 1.5 ? { R: CREAM, v: v + (p.jaw > 14 ? 0.1 : -0.16), cuts: [0.12, 0.34, 0.58, 0.86] } : { dv: 0 }; } });
  if (p.jaw > 3) add('gullet', [cone(V.mix(h.at(7, -6), S.jaw.at(7, -6)), V.mix(h.at(20, -6), S.jaw.at(19, -7)), (3 + p.jaw * 0.06) * HS, (1.6 + p.jaw * 0.06) * HS, 0)], { R: [MAW[0], MAW[1]], cuts: [0.62], noShadow: true, noSeam: true });
  if (p.jaw > 14) { const j = S.jaw, t = j.at(17, -4.6 + p.jaw * 0.02, 1.4), m = j.at(11, -4.4 + p.jaw * 0.05, 1.4), k = HS; add('tongue', [cone(j.at(5, -5, 1), m, 2.8 * k, 2.6 * k, 0), cone(m, t, 2.6 * k, 1.9 * k, 2)], { R: MAW, cuts: [0.2, 0.44, 0.76], noShadow: true, noSeam: true }); }
  add('head', lionS(h), { facet: h, hard: 0.55, eps: 0.6, selfSeam: 4, mat: (q, n, v) => { const [a, b] = h.inv(q); if (a > 23.6 && b > -0.8) return { R: NOSE, v: v + 0.04, cuts: [0.34, 0.6, 0.9] }; if (a > 14.4 + hash(floor(b), 4) * 1.4 && b < -1.6) return { R: CREAM, v: v + 0.1, cuts: [0.12, 0.34, 0.58, 0.86] }; return { dv: b < -2.6 && a > 3 ? 0.1 : a > 10 && b > 2.6 ? 0.1 : b > 5 ? 0.04 : -0.03 }; } });
  for (const far of [1, 0]) { const e = lionEar(S, far); add('ear' + far, e.O, { dv: far ? -0.2 : 0.04, eps: 0.5, ao: 0.3 }); if (!far && p.ear < 0.8) add('earin', e.cut, { R: [MANE[0], MANE[1], MANE[2]], cuts: [0.4, 0.8], noShadow: true, keep: (q) => h.inv(q)[2] > 9.4 }); }
  // the goat
  add('goat', goatS(S), { R: WOOL, cuts: CW, facet: () => S.gA, hard: 0.4, fur: [15, 5.6, 0.12], ao: 0.42, dv: -0.02, noSeam: false });
  add('gjaw', goatJaw(S.gj), { R: WOOL, cuts: CW, eps: 0.6, dv: 0 }); if (p.gj > 3) add('gthroat', [cone(V.mix(S.gh.at(5, -4), S.gj.at(5, -5)), V.mix(S.gh.at(19.6, -4.6), S.gj.at(18.6, -5)), (1.8 + p.gj * 0.05) * GS, (1.4 + p.gj * 0.05) * GS, 0)], p.gf > 0.3 ? { R: [MAW[0], MAW[2], EYE[1], EYE[2], EYE[3], EYE[4]], cuts: [0.42, 0.64, 0.78, 0.89, 0.965], noShadow: true, noSeam: true, mat: (q, n) => ({ v: n[2] * (S.gh.inv(q)[0] > 17 ? 0.86 : 1), cuts: [0.42, 0.64, 0.78, 0.89, 0.965] }) } : { R: MAW, cuts: [0.3, 0.52, 0.8], noShadow: true, noSeam: true });   // (lit: a dark mouth with the fire deep in it, not a painted wedge)
  add('ghead', goatHead(S.gh), { R: WOOL, cuts: CW, facet: S.gh, hard: 0.5, eps: 0.6, selfSeam: 4, mat: (q, n, v) => { const [a, b] = S.gh.inv(q); return { dv: a > 21 ? -0.2 : b > 2 && a > 6 ? 0.12 : b < -2 ? -0.1 : 0.02 }; } });
  for (const s of [-1, 1]) { const q = hornS(S.gh, s); S['horn' + (s < 0 ? 'F' : 'N')] = q.pts; add(s < 0 ? 'hornF' : 'hornN', q.O, { R: HORNG, cuts: [0.06, 0.24, 0.46, 0.7, 0.96], dv: s < 0 ? -0.2 : -0.02, eps: 0.5, ao: 0.3, cast: 0.1, mat: (w, n, v, e) => { const a = q.pts[e.ix], b = q.pts[e.ix + 1], d = V.sub(b, a), t = e.ix + clamp(V.dot(V.sub(w, a), d) / V.dot(d, d)), r = (t * 1.0) % 1.5; return { dv: t > 14 ? 0.1 : r < 0.42 ? -0.24 : r < 0.8 ? 0.16 : 0 }; } }); add(s < 0 ? 'gearF' : 'gearN', goatEar(S, s), { R: WOOL, cuts: CW, dv: s < 0 ? -0.2 : 0.02, eps: 0.5, ao: 0.3 }); }
  // the viper: its back in lozenges, its belly in plates
  { const T = S.tail, n = T.length - 1, side = (i) => { const a = T[max(0, i - 1)], b = T[min(n, i + 1)], d = V.unit(V.sub(b, a)); return [d[1], -d[0], 0]; };
    const pat = (w, nn, v, q) => { const i = q.ix ?? n - 3, a = T[i], b = T[i + 1], d = V.sub(b, a), t = i + clamp(V.dot(V.sub(w, a), d) / V.dot(d, d)), u = V.dot(nn, side(i)), L = (t * TAIL) / n, m = ((L % 17) + 17) % 17 / 17, loz = abs(m - 0.5) * 2 + abs(u - 0.16) * 1.55, sc = ((floor(L / 3) + floor((u + 2) * 4)) & 1) * 0.07; if (u < -0.5) return { R: BELLY, v: v + 0.16 - (((L % 4) + 4) % 4 < 1 ? 0.26 : 0), cuts: [0.2, 0.44, 0.74] }; return { dv: (loz < 0.62 ? -0.34 : loz < 0.86 ? 0.22 : -0.02) + sc }; };
    add('snake', snakeS(S), { R: SCALE, cuts: CS, eps: 0.6, ao: 0.36, cast: 0.14, dv: 0.02, mat: pat });
    if (p.vo > 0.15) { const w = hoodS(S); S.hood = w; add('hood', w.O, { R: SCALE, cuts: CS, eps: 0.6, ao: 0.3, cast: 0.1, mat: (q, nn, v) => { const c = w.fr.inv(q), u = c[1] / (7 + 9.5 * p.vo); if (abs(u) < 0.36) return { R: BELLY, v: v + 0.02 - (((c[0] % 4) + 4) % 4 < 1.1 ? 0.24 : 0), cuts: [0.2, 0.44, 0.74] }; return { dv: abs(u) > 0.74 ? 0.12 : abs(u) < 0.5 ? -0.3 : ((c[0] % 5) + 5) % 5 < 1.6 ? -0.18 : 0.02 }; } }); }
    const j = S.vjaw, k = j.k; add('vjaw', [cone(j.at(0, -1.6, 0), j.at(13.6, -1.8, 0), 2.9 * k, 1.7 * k, 0)], { R: SCALE, cuts: CS, eps: 0.5, mat: (q, nn, v) => (nn[0] * S.vip.U[0] + nn[1] * S.vip.U[1] < -0.1 ? { R: BELLY, v: v + 0.1, cuts: [0.2, 0.44, 0.74] } : {}) }); if (p.vj > 12) add('vmaw', [cone(V.mix(S.vip.at(3, -1, 0), j.at(3, -1, 0)), V.mix(S.vip.at(13, -1, 0), j.at(12, -1, 0)), (1.6 + p.vj * 0.04) * k, (1 + p.vj * 0.03) * k, 0)], { R: MAW, cuts: [0.2, 0.42, 0.7], noShadow: true, noSeam: true });
    add('viper', viperS(S), { R: SCALE, cuts: CS, eps: 0.5, ao: 0.3, dv: 0.08, mat: (q) => { const c = S.vip.inv(q); return { dv: c[1] > 2.2 ? 0.08 : c[1] < -1.4 ? 0.2 : abs(c[0] - 2 - c[1] * 2) < 1.4 ? -0.26 : 0 }; } }); }
  return { S, G };
}

export function draw(p) {
  const { S, G } = build(p), Q = new Pic(W, H, OX, OY).cast(G); Q.shade().broad(1, 1).tidy(2).seams(1.8); const L = Q.bake(); Q.keep = new Set();
  coat(L, Q, S); boss(L, Q, S); if (p.tb) dags(L, Q, p.tb); if (p.ch) chain(L, Q, p.ch); nails(L, Q, S); lionFace(L, Q, S); goatFace(L, Q, S); viperFace(L, Q, S);
  rim(L, ENV.marble[3], { floor: OY, max: 110, keep: Q.keep });
  if (!p.free) for (let k = OY * W; k < L.d.length; k++) L.d[k] = 0;
  settle(L, Q.keep); ink(L); if (!p.free) for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0;
  for (const m of p.smear || []) claws(L, Q, { ...m, R: m.R === 'S' ? [SCALE[2], SCALE[4], SCALE[5], SCALE[6]] : SMEAR });
  return { L, S, Q };
}
export const SMEAR = [TAWNY[3], TAWNY[5], TAWNY[6], TAWNY[7]];

// ---------------------------------------------------------------- the long hair
// a lock: a swept blade that parts into two points near its end, its upper edge lit, its lower in shade, dark only under the points
export function hair(L, Q, p, dx, dy, len, w, R, base, o = {}) {
  const x = p[0] + OX, y = p[1] + OY, z = p[2] + (o.up ?? 2), n = ceil(len * 1.6), cu = (o.curl || 0) / n, P = []; let a = Math.atan2(dy, dx), px = x, py = y;
  for (let i = 0; i <= n; i++) { P.push([px, py, cos(a), sin(a)]); px += cos(a) * len / n; py += sin(a) * len / n; a += cu; }
  const x0 = max(0, floor(min(...P.map((q) => q[0])) - w)), x1 = min(W - 1, ceil(max(...P.map((q) => q[0])) + w)), y0 = max(0, floor(min(...P.map((q) => q[1])) - w)), y1 = min(H - 1, ceil(max(...P.map((q) => q[1])) + w)), body = new Map(), up = -P[0][3] * LIGHT[0] + P[0][2] * LIGHT[1] > 0 ? 1 : -1;
  for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) {
    let m = 1e9, b = 0; for (let i = 0; i <= n; i++) { const d = (X + 0.5 - P[i][0]) ** 2 + (Y + 0.5 - P[i][1]) ** 2; if (d < m) { m = d; b = i; } }
    const t = b / n, q = P[b], hw = (w / 2) * (t < 0.34 ? 0.55 + t * 1.32 : 1 - 0.34 * ((t - 0.34) / 0.66)), s = (((X + 0.5 - q[0]) * -q[3] + (Y + 0.5 - q[1]) * q[2]) / hw) * up; if (abs(s) > 1.02 || m > (hw + 0.6) ** 2) continue;
    const e = (t - 0.52) / 0.48, r = s > -0.1 ? abs(s - 0.42) / 0.6 : abs(s + 0.55) / 0.5, far = s > -0.1 ? 1 : 0.76; if (e > 0 && r > pow(max(0, 1 - e / far), 0.8)) continue;
    body.set(Y * W + X, t < 0.16 ? -1 : s > 0.36 ? 1 : s < -0.42 ? -1 : 0);
  }
  const free = (k) => k >= 0 && k < Q.g.length && !(o.not && o.not.has(k)) && (!Q.g[k] || Q.z[k] < z) && (!o.on || (Q.g[k] > 0 && o.on.test(Q.groups[Q.g[k]].name))), D = R[max(0, base - 2)];
  if (o.ink !== 0) for (const [k] of body) { const X = k % W + 0.5 - x, Y = floor(k / W) + 0.5 - y; if (X * dx + Y * dy < len * (o.from ?? 0.6)) continue; const q = k + W; if (!body.has(q) && free(q) && L.d[q]) L.d[q] = D; }
  for (const [k, d] of body) if (free(k)) { L.d[k] = R[clamp(base + d, 0, R.length - 1)]; if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = z - 0.5; } }
}
function coat(L, Q, S) {
  const { che, pel, neck, head: h, jaw, p, gA, gB, gh, gj } = S, J = (i, k) => hash(i, k, 5) - 0.5, hk = p.hk || 0, wd = p.hs || 0, grp = (n) => Q.groups.find((g) => g && g.name === n), set = [], down = [0, 1, 0], drag = [-wd, 0, 0];
  const lit = (n) => { const l = n[0] * 0.48 - n[1] * 0.62 + n[2] * 0.62; return l > 0.82 ? 1 : l > 0.2 ? 0 : -1; };
  const lay = (g, c, d, flow, len, w, R, base, o = {}) => { const { s, n } = skinAt(g, c, d); if (n[2] < (o.back ?? -0.25)) return; const f = V.unit(V.add(V.add(flow, n, -V.dot(flow, n) * (o.by ? 0.3 : 0.8)), o.by || n, o.lift ?? 0.12)); set.push({ P: s, d: f, len, w, R, b: base + (o.flat ? 0 : lit(n)), o }); };
  const free = (q, d, len, w, R, base, o = {}) => set.push({ P: q, d: V.unit(d), len, w, R, b: base, o }), flush = (key) => { for (const q of set.sort(key)) hair(L, Q, q.P, q.d[0], q.d[1], q.len, q.w, q.R, clamp(q.b, 1, q.R.length - 1), { curl: J(round(q.P[0]), round(q.P[1])) * 0.6, ...q.o }); set.length = 0; }, low = (a, b) => b.P[1] - a.P[1] || a.P[0] - b.P[0];
  // the dark fringe under the lion's belly, from the breast to the girth
  { const tr = grp('trunk'); for (let i = 0; i < 8; i++) lay(tr, che.at(10 - i * 6.4, -6), V.add(V.mul(che.U, -1), che.N, 0.5 + (i & 1) * 0.3), V.add(V.add(down, che.F, -0.4), drag), 15 + J(i, 3) * 6, 7, MANE, 2, { up: 2, back: -0.6 }); flush(low); }
  // the fleece: down off the goat's spine over the haunch, and its ragged hem over the lion's flank
  { const cr = grp('croup'), lg = grp('leg0'), l = S.bN, d1 = V.unit(V.sub(l.knee, l.top)), fw = p.kd ? V.unit([p.kd[0], p.kd[1], 0]) : pel.F, bk = V.mul(fw, -1);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const t = 4 + j * 24 + (i & 1) * 10, dr = V.add(V.mul(pel.U, cos(t * rad)), pel.N, sin(t * rad)); lay(cr, pel.at(22 - i * 8.2, 0), dr, V.add(V.add(V.mul(pel.F, -0.5), down, 0.9), drag), 21 + J(i, j) * 8, 8 + J(j, i) * 1.6, WOOL, 3, { up: 9 - j, by: dr, lift: 0.1 }); }
    for (const [t, q, ln, w] of [[0.02, 62, 23, 8.6], [0.06, 14, 24, 8.8], [0.1, -38, 22, 8.4], [0.4, 48, 21, 8], [0.44, 0, 22, 8], [0.5, -50, 19, 7.6], [0.78, 30, 17, 7], [0.82, -24, 17, 7]]) lay(lg, V.add(V.mix(l.top, l.knee, t), fw, -3), V.add(V.mul(fw, sin(q * rad)), [0, 0, 1], cos(q * rad)), V.add(d1, fw, -0.7), ln + J(round(t * 50), q + 60) * 5, w, WOOL, 3, { up: 3 });
    const d2 = V.unit(V.sub(l.hock, l.knee)); for (const [t, q, ln, w] of [[0.1, 40, 19, 7.4], [0.16, -16, 19, 7.4], [0.24, -60, 18, 7], [0.5, 20, 16, 6.6], [0.56, -36, 17, 6.6], [0.76, -10, 13, 6]]) lay(lg, V.mix(l.knee, l.hock, t), V.add(V.mul(fw, sin(q * rad)), [0, 0, 1], cos(q * rad)), V.add(d2, bk, 0.24), ln + J(round(t * 60), q + 70) * 4, w, WOOL, 3, { up: 3 });
    for (const [m, far] of [[S.bF, 1], [l, 0]]) { const e1 = V.unit(V.sub(m.knee, m.top)), e2 = V.unit(V.sub(m.hock, m.knee)), q = (t, o) => V.add(V.mix(m.top, m.knee, t), bk, o), s = far ? 1 : 3; free(q(0.4, 15), V.add(e1, bk, 0.4), 17, 8.6, WOOL, s, { up: 1 }); free(q(0.8, 11), V.add(e1, bk, 0.3), 16, 8, WOOL, s, { up: 1 }); free(V.add(V.mix(m.knee, m.hock, 0.45), bk, 6), V.add(e2, bk, 0.3), 14, 7, WOOL, s, { up: 1 }); free(V.add(m.hock, bk, 3.4), V.add(V.unit(V.sub(m.cof, m.hock)), bk, 0.6), 11, 6, WOOL, s, { up: 1.6 }); free(V.add(V.mix(m.hock, m.cof, 0.74), bk, 2), V.add(down, bk, 0.5), 8, 5, WOOL, s, { up: 1.4 }); }
    flush(low); }
  // the lion's mane (bow: with his head down it lies over on his shoulders, and does not stand up behind his ears): three rings back from the face, then down the neck, over the shoulder and the withers, and the beard of it on his breast
  { const mn = grp('mane'), F = neck.F, bow = max(0, min(0.7, F[1] * 1.3 - 0.1)), ring = (c, r0, n, len, w, b, flow, o = {}) => { for (let j = 0; j < n; j++) { const t = -100 + (j + (o.off || 0)) * (208 / (n - 1)), dr = V.add(V.mul(neck.U, cos(t * rad)), neck.N, sin(t * rad)), dn = t > 60 ? 1 : t > 0 ? t / 60 : 0; if (t < -34 && !o.far) continue; const dirn = V.add(V.add(V.add(V.mul(F, -(flow - dn * 0.4)), V.mul(neck.U, cos(t * rad) * (0.66 + hk * 0.7) * (t < 40 ? 1 - bow : 1))), down, 0.3 + dn * 0.6), [drag[0] - (t < 40 ? bow * 0.9 : 0), 0, 0]); lay(mn, c, dr, dirn, len + J(j, round(len)) * 8 - dn * 1 + hk * 5, w, MANE, b + (abs(t) < 26 ? 1 : 0), { up: o.up ?? 5, by: dr, lift: 0.16 + hk * 0.4, back: -0.3 }); } };
    const DK = MANE.slice(0, 5);
    // the breast and the shoulder first, the face's own ring last
    for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { const t = 96 - j * 24 - (i & 1) * 12, dr = V.add(V.mul(che.F, sin(t * rad)), che.N, cos(t * rad) + 0.1); lay(mn, che.at(12 - i * 1.5, 12 - i * 9), dr, V.add(V.add(V.mul(che.F, 0.1 - j * 0.12), down, 1), drag), 22 + J(i, j + 9) * 8 - i * 1.5, 8 + J(j, i + 5) * 1.6, MANE, 2 + (i === 0 ? 1 : 0), { up: 4, back: -0.35 }); }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const t = -6 + j * 27 + (i & 1) * 12, dr = V.add(V.mul(che.U, cos(t * rad)), che.N, sin(t * rad)); lay(mn, che.at(4 - i * 8, 9), dr, V.add(V.add(V.mul(che.F, -1), down, 0.4 + j * 0.3), drag), 23 + J(i, j + 21) * 8, 8.4, MANE, 2 + (j === 0 ? 1 : 0), { up: 4 - i, by: dr, lift: 0.08 + hk * 0.3 }); }
    ring(neck.at(4, -2), 0, 10, 25, 9, 3, 0.9, { up: 6 }); ring(neck.at(12, -1), 0, 10, 24, 8.8, 3, 0.8, { up: 8, off: 0.5 }); flush((a, b) => V.dot(a.P, F) - V.dot(b.P, F));
    // (the nape: with his head thrown up there would be daylight between the crown's hair and the neck's; locks from the one down to the other fill it, under both)
    const cq = min(0.85, max(0, (h.F[1] - neck.F[1]) * 1.3)), cv = V.mix(h.F, neck.F, cq);
    for (let i = 0; i < 6; i++) { const u = i / 5, v = V.mix(h.F, neck.F, 0.3 + u * 0.7); free(V.mix(h.at(-3, 6.6, 2), neck.at(17, 11, 2), u), V.add(V.add(V.mul(v, -1), down, 0.1 + u * 0.12), drag), 19 + J(i, 77) * 5, 8.4, MANE, 2 + (i & 1), { up: -3 }); } flush((a, b) => 0);
    for (const [a, b, l, tilt, w, c] of [[-7.4, 9.6, 15, 0.42, 7, 4], [-3.6, 9.4, 13, 0.36, 6.4, 4], [-2.4, 7, 17, -0.06, 7.4, 4], [-2.6, 3, 18, 0.12, 8, 4], [-2, -1.4, 19, 0.42, 8, 4], [-1, -5.4, 19, 0.8, 8, 3], [1.4, -8.6, 18, 1.4, 7.6, 3], [5, -10.6, 16, 2.6, 7, 3]]) free(h.at(a, b, 8), V.add(V.add(V.mul(cv, -1), down, tilt), drag), l + hk * 4, w, MANE, c, { up: 9 });
    for (const [a, b, z, l, u, w, c, up] of [[4.4, 9, -5, 12, 0.5, 6.6, 3, 2], [6, 8.8, 0, 14, 0.42, 7, 4, 8], [5, 8.4, 5, 15, 0.2, 7.4, 4, 13], [1.6, 8.6, 8, 14, 0.04, 7, 4, 14]]) free(h.at(a, b, z), V.add(V.add(V.mul(cv, -1), h.U, u * (1 - cq)), drag), l, w, MANE, c, { up, curl: cq > 0.2 ? -0.3 : 0.24 });
    if (abs(h.F[0]) < 0.8) for (const [a, b, l, u, o, w, c] of [[1, 8, 15, 0.7, 1, 7.4, 2], [0, 4, 17, 0.2, 1, 8, 2], [0, -1, 18, -0.2, 1, 8, 2], [1, -6, 18, -0.7, 0.9, 8, 2], [3, -10, 16, -1.2, 0.6, 7, 2]]) free(h.at(a, b, -8.6), V.add(V.add(V.mul(h.N, -o), h.F, -0.5), h.U, u), l, w, MANE, c, { up: -6 });
    const [bx, by] = p.bd || [0, 0]; for (const [a, l, w, r, b] of [[7, 17, 7.6, 3, 3], [12, 15, 7, 2.4, 3], [17, 13, 6.4, 1.6, 4], [20.6, 10, 5.4, 0.8, 4]]) free(jaw.at(a, -10.4, r), [-0.2 + bx * 0.05, 1, 0], l + by, w, MANE, b, { up: 4, curl: -0.3 }); flush(low); }
  // tufts at the lion's elbow
  for (const [a, far] of [[S.fF, 1], [S.fN, 0]]) { const d = V.unit(V.sub(a.wri, a.elb)), o = V.unit(V.sub(a.elb, V.mix(a.top, a.wri))), s = far ? 1 : 2; for (const [q, e, l, w] of [[V.add(V.add(a.elb, o, 5), d, 9), V.add(d, o, 0.4), 12, 6.4], [V.add(a.elb, o, 6), V.add(d, o, 0.8), 14, 7.4]]) hair(L, Q, q, e[0], e[1], l, w, MANE, s, { up: 1.6, from: 0.3 }); }
  // the goat: its neck in long hanks, the mantle of it over the lion's back, and its beard
  // the goat's muzzle behind the mane goes behind one whole edge of it: no chips of it between the locks
  { const MS = new Set(MANE), mi = Q.groups.findIndex((g) => g && g.name === 'mane'), goat = (k) => Q.g[k] > 0 && /^(ghead|gjaw|gthroat)$/.test(Q.groups[Q.g[k]].name) && !MS.has(L.d[k]), fill = (k) => { let c = 0, m = 1e9; for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const q = k + y * W + x; if (MS.has(L.d[q]) && x * x + y * y < m) { m = x * x + y * y; c = L.d[q]; } } if (c) { L.d[k] = c; Q.g[k] = mi; Q.z[k] = 60; } };
    for (let n = 0; n < 5; n++) { const out = []; for (let k = 6 * W; k < L.d.length - 6 * W; k++) if (goat(k)) { let m = 0; for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (MS.has(L.d[k + y * W + x])) m++; if (m > 44) out.push(k); } if (!out.length) break; out.forEach(fill); }
    const seen = new Set(), parts = []; for (let k = 0; k < L.d.length; k++) if (goat(k) && !seen.has(k)) { const P = [k]; seen.add(k); for (let i = 0; i < P.length; i++) for (const d of [1, -1, W, -W]) { const q = P[i] + d; if (goat(q) && !seen.has(q)) { seen.add(q); P.push(q); } } parts.push(P); }
    parts.sort((x, y) => y.length - x.length); for (const P of parts.slice(1)) if (P.length < 60 && P.some((k) => [1, -1, W, -W].some((d) => MS.has(L.d[k + d])))) P.forEach(fill); }
  { const MS = new Set(MANE), not = new Set(); for (let k = 0; k < L.d.length; k++) if (L.d[k] && (MS.has(L.d[k]) || (Q.g[k] > 0 && /^(mane|head|ear|jaw)/.test(Q.groups[Q.g[k]].name)))) not.add(k);   // (what hangs from the goat goes behind the lion's mane whole, never in slivers through it)
    const g = grp('goat'), hang = (fr, a, n, len, w, up) => { for (let j = 0; j < n; j++) { const t = -58 + j * (150 / (n - 1)) + (round(a) & 1) * 9, dr = V.add(V.mul(fr.U, -sin(t * rad)), fr.N, cos(t * rad)); lay(g, fr.at(a, 0), dr, V.add(V.add(V.mul(fr.F, -1), down, 0.7), drag), len + J(j, round(a) + 3) * 7, w, WOOL, 3, { up, back: -0.2, lift: 0.06, not }); } };
    for (let j = 0; j < 9; j++) { const u = j / 8, c = V.mix(che.at(-10, 12), pel.at(20, 8), u), dr = V.add(V.add([0, -1, 0], pel.N, 0.7 + (j & 1) * 0.5), pel.F, 0.1); lay(g, V.add(S.g0, pel.F, (0.5 - u) * 24), V.add(dr, pel.F, (0.5 - u) * 1.6), V.add(V.add(down, pel.F, (0.5 - u) * 1.3), drag), 22 + J(j, 31) * 9, 9, WOOL, 3, { up: 5, not }); void c; }
    hang(gA, 4, 5, 24, 10, 4); hang(gA, 17, 5, 22, 9.4, 4); hang(gB, 2, 4, 20, 9, 4); hang(gB, 14, 4, 17, 8, 4); flush(low);
    const [bx, by] = p.bd || [0, 0], [gx, gy] = Q.at(gj.at(15, -5, 1)); if (!not.has(gy * W + gx)) for (const [a, l, w, r, b] of [[12, 14, 6, 1.6, 3], [16, 21, 6.6, 1.2, 4], [19.4, 25, 6.4, 0.4, 4]]) free(gj.at(a, -7.4, r), [-0.22 + bx * 0.06, 1, 0], l + by, w, WOOL, b, { up: 4, curl: -0.3 + bx * 0.04, not }); free(gh.at(3, 6.4, 1.6), V.add(V.mul(gh.F, 1), gh.U, 0.2), 10, 5.6, WOOL, 4, { up: 5, curl: 0.6 }); flush(low); }
}
function nails(L, Q, S) { for (const [a, far] of [[S.fF, 1], [S.fN, 0]]) for (const q of a.nail) Q.spike(L, q, S.p.cl > 0.4 ? 4 : 3.4, far ? CLAWF : CLAW, { base: 2, up: 3, noLine: S.p.cl < 0.4 }); }

// ---------------------------------------------------------------- the faces
const pen = (L, Q, z, mine, off) => { const px = (X, Y, c) => { const k = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= H || (off && off.includes(L.d[k]))) return; const g = Q.g[k] > 0 && Q.groups[Q.g[k]]; if (g && !mine.test(g.name) && Q.z[k] > z) return; L.d[k] = c; Q.keep.add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = z; } }, run = (pts, c, w = 1) => { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], n = ceil(max(abs(a[0] - b[0]), abs(a[1] - b[1])) * 1.5) || 1; for (let t = 0; t <= n; t++) { const [X, Y] = Q.at(V.mix(a, b, t / n)); for (let y = 0; y < w; y++) px(X, Y + y, c); } } }, tooth = (q, w, l, f = 1) => { const [X, Y] = Q.at(q); for (let y = 0; y < l; y++) { const e = max(1, round(w * (1 - y / l) + 0.3)); for (let x = 0; x < e; x++) px(X + x, Y + y * f, x === 0 || e === 1 ? CLAW[3] : x === e - 1 ? CLAW[1] : CLAW[2]); } }; return { px, run, tooth }; };
function lionFace(L, Q, S) {
  const h = S.head, j = S.jaw, p = S.p, { px, run, tooth } = pen(L, Q, h.at(14, -2, 0)[2] + 1, /^(head|jaw|gullet|tongue|ear)/);
  run([h.at(8, -9, 5.4), h.at(9.6, -7.8, 5.4), h.at(13, -7.2, 5), h.at(16.6, -7.4, 4.8), h.at(20.6, -6.6, 4), h.at(23.6, -4.8, 3)], INK, p.jaw > 14 ? 1 : 2);                            // the lip, turned up at its corner
  if (p.jaw > 14) { for (const [a, b, w, l] of [[12, -7.6, 3, 4], [14.4, -7.6, 3, 4], [21.4, -6.4, 2, 3]]) tooth(h.at(a, b, 3.6), w, l); tooth(h.at(17.8, -7.4, 3.6), 5, 11); for (const [a, b, w, l] of [[19, -6.8, 4, 9], [15.4, -6.8, 2, 3], [12.8, -6.6, 3, 4]]) tooth(j.at(a, b, 2.6), w, l, -1); }
  else tooth(h.at(17.4, -7, 3.6), p.jaw > 6 ? 4 : 3, p.jaw > 6 ? 8 : 4);   // (shut, or nearly: the one tusk of a tooth over a dark lip)
  run([h.at(24.6, -1, 2), h.at(23.4, -4, 2.6)], INK); { const [nx, ny] = Q.at(h.at(25.2, 0.3, 2.4)); px(nx, ny, INK); px(nx - 1, ny, INK); const [tx, ty] = Q.at(h.at(25.2, 2.6, 1.4)); px(tx, ty, NOSE[3]); px(tx - 1, ty, NOSE[3]); }
  for (const [a, b] of [[17.8, -2.8], [20.4, -2.4], [17.2, -5], [19.8, -4.6]]) { const [x, y] = Q.at(h.at(a, b, 6)); px(x, y, TAWNY[3]); px(x + 1, y, TAWNY[3]); }                              // where the whiskers grow
  run([h.at(16, 4.8, 2), h.at(17.2, 1.4, 4)], TAWNY[3]); run([h.at(18.6, 4.2, 2), h.at(19.4, 1.4, 3.8)], TAWNY[3]);
  run([h.at(5, 8.6, 5), h.at(9, 3.6, 6), h.at(12.6, -3.6, 6.4)], PAL.BOSSES_1.meat[2]); run([h.at(15, 5.4, 2.6), h.at(17.6, -1, 4.8)], PAL.BOSSES_1.meat[2]);                                     // old scars of the ring
  const [ex, ey] = Q.at(h.at(11.8, 1.6, 6)), bar = (y, x0, x1, c) => { for (let x = x0; x <= x1; x++) px(ex + x, ey + y, c); };
  if (p.lid < 0.4) { bar(0, -5, 4, INK); bar(1, -4, 3, TAWNY[3]); bar(-1, -4, 3, TAWNY[4]); return; }
  bar(-3, -6, -2, INK); bar(-2, -6, 1, INK); bar(-1, -6, 4, INK); bar(0, -5, 5, INK); bar(1, -5, 6, INK); bar(2, -2, 4, INK); bar(3, 3, 5, INK);
  bar(-1, -4, 0, EYE[4]); bar(0, -4, 2, EYE[3]); bar(1, -2, 3, EYE[2]); px(ex - 1, ey - 1, EYE[5] ?? EYE[4]); px(ex - 2, ey - 1, EYE[5] ?? EYE[4]); px(ex, ey - 1, INK); px(ex, ey, INK); px(ex, ey + 1, INK);
  if (h.F[0] < 0.55 && h.F[2] > 0) { const [fx, fy] = Q.at(h.at(12.4, 1.6, -5.4)), b2 = (y, x0, x1, c) => { for (let x = x0; x <= x1; x++) px(fx + x, fy + y, c); }; b2(-3, 1, 3, INK); b2(-2, -1, 3, INK); b2(-1, -2, 2, INK); b2(0, -2, 2, INK); b2(1, -2, 1, INK); b2(2, -2, 0, INK); b2(-1, 0, 1, EYE[4]); b2(0, -1, 1, EYE[3]); b2(1, -1, 0, EYE[2]); px(fx, fy, INK); px(fx, fy - 1, INK); b2(-4, 1, 3, TAWNY[6]); b2(-3, -1, 0, TAWNY[6]); b2(3, -1, 1, TAWNY[5]); }   // his face toward us: the far eye, foreshortened
  bar(-4, -7, -3, TAWNY[6]); bar(-3, -1, 1, TAWNY[6]); bar(-2, 2, 4, TAWNY[6]); bar(-4, -2, 0, TAWNY[7]); bar(3, -3, 2, TAWNY[6]); bar(4, -1, 3, TAWNY[5]);
}
function goatFace(L, Q, S) {
  const h = S.gh, j = S.gj, p = S.p, { px, run, tooth } = pen(L, Q, h.at(12, 0, 0)[2] + 0.5, /^(ghead|gjaw|gthroat|gear)/, MANE); void tooth;
  run([h.at(11, -5.2, 3.4), h.at(15, -4.8, 3), h.at(20, -4.6, 2.4), h.at(24, -4.4, 1.6)], INK); const [nx, ny] = Q.at(h.at(24, -1.6, 2)); px(nx, ny, INK); px(nx - 1, ny, INK); px(nx, ny - 1, WOOL[2]);
  if (p.gj > 10) for (const a of [18.6, 20.6]) { const [x, y] = Q.at(j.at(a, -4, 1)); px(x, y, WOOL[5]); px(x, y - 1, WOOL[4]); }
  const [ex, ey] = Q.at(h.at(9, 1.2, 4)), bar = (y, x0, x1, c) => { for (let x = x0; x <= x1; x++) px(ex + x, ey + y, c); };
  if (p.gl < 0.4) { bar(0, -3, 3, INK); bar(-1, -3, 2, WOOL[4]); return; }
  bar(-2, -4, 2, INK); bar(-1, -4, 3, INK); bar(0, -3, 3, INK); bar(1, -2, 2, INK); bar(-1, -2, 2, BILE[4]); bar(0, -2, 2, BILE[3]); bar(0, -1, 1, INK); bar(-3, -4, 1, WOOL[5]); bar(2, -2, 2, WOOL[2]);
}
function viperFace(L, Q, S) {
  const h = S.vip, j = S.vjaw, p = S.p, f = S.vflip, { px, run } = pen(L, Q, h.at(8, 0, 0)[2] + 3, /^(viper|vjaw|vmaw|hood|snake)/);
  if (p.vj < 12) run([h.at(4, -2.6, 5), h.at(9, -1.8, 4), h.at(17, -1.6, 2)], INK);
  else { for (const [a, l] of [[13.6, 9], [11, 4]]) { const [x, y] = Q.at(h.at(a, -1.4, 2)), d = h.dirOf(-0.24, -1, 0), n = V.len(d); for (let i = 0; i < l; i++) { const X = round(x + (d[0] / n) * i), Y = round(y + (d[1] / n) * i); px(X, Y, CLAW[3]); if (i < l * 0.5) px(X - f, Y, CLAW[2]); } } const b = j.at(13, 0, 0); const [x, y] = Q.at(b), dd = j.dirOf(0, 1, 0), n = V.len(dd); for (let i = 0; i < 4; i++) px(round(x + (dd[0] / n) * i), round(y + (dd[1] / n) * i), CLAW[2]); }
  const [ex, ey] = Q.at(h.at(8.6, 1.8, 4.4)), ux = h.U[1] < 0 ? -1 : 1; void ux; for (const [x, y, c] of [[-2, -1, INK], [-1, -1, INK], [0, -1, INK], [1, -1, INK], [2, 0, INK], [-2, 0, INK], [-1, 0, BILE[4]], [0, 0, INK], [1, 0, BILE[5] ?? BILE[4]], [-1, 1, BILE[3]], [0, 1, INK], [1, 1, BILE[4]], [-1, 2, INK], [0, 2, INK], [1, 2, INK], [-2, 1, INK], [2, 1, INK]]) px(ex + x * f, ey + y, c);
  Q.spike(L, [h.at(8, 4.2, 3.4), h.at(6.4, 6.2, 3.8), h.at(3.6, 7.4, 4)], 4, [SCALE[1], SCALE[3], SCALE[5], SCALE[6]], { base: 2, up: 5 });
  { const [x, y] = Q.at(h.at(16.4, 1, 1.4)); px(x, y, INK); }
}
// ---------------------------------------------------------------- the harness
function disc(L, Q, cx, cy, r, z, R, inner) { for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = hypot(x, y), X = cx + x, Y = cy + y, k = Y * W + X; if (d > r + 0.9 || (Q.g[k] > 0 && Q.z[k] > z)) continue; if (d > r + 0.1) { L.d[k] = INK; Q.keep.add(k); continue; } const l = (x * 0.48 - y * 0.62) / r; L.d[k] = d > r - 2 ? R[l > 0.25 ? 5 : l > -0.25 ? 4 : 2] : inner ? inner[l > 0.2 ? 4 : l > -0.3 ? 3 : 2] : R[l > 0 ? 4 : 3]; Q.keep.add(k); } }
function boss(L, Q, S) { const g = Q.groups.find((q) => q && q.name === 'girth'), { s } = skinAt(g, S.girth.c0, V.add([0, 0, 1], [0, -1, 0], 0.1)); disc(L, Q, floor(s[0] + OX), floor(s[1] + OY), 6, s[2] + 9, GOLD, RED); }
function chain(L, Q, C0) {
  for (let i = 0; i + 1 < C0.length; i++) { const a = C0[i], b = C0[i + 1], m = V.mix(a, b), d = [b[0] - a[0], b[1] - a[1]], l = hypot(...d) || 1, u = [d[0] / l, d[1] / l], side = i & 1; for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const X = floor(m[0] + OX) + x, Y = floor(m[1] + OY) + y, k = Y * W + X; if (Q.g[k] > 0 && Q.z[k] > m[2] + 14) continue; const s = x * u[0] + y * u[1], t = -x * u[1] + y * u[0], e = side ? hypot(s / 4.4, t / 1.7) : hypot(s / 4.4, t / 3.1), hole = !side && hypot(s / 2.2, t / 1.1) < 1; if (e > 1.28 || hole) continue; L.d[k] = e > 1 ? INK : IRON[(x * 0.48 - y * 0.62) > 0.8 ? 5 : (x * 0.48 - y * 0.62) > -0.8 ? 4 : 2]; Q.keep.add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = m[2]; } } }
}
// the dagged ends of the girth: strips of crimson with a gilt point, each hung by its head: [[x, y, z] ... ] down each
function dags(L, Q, T) {
  for (const D of T) { const n = D.length - 1, z = D[0][2] + 6, body = new Map(); for (let i = 0; i < n; i++) { const a = D[i], b = D[i + 1], m = ceil(hypot(b[0] - a[0], b[1] - a[1]) * 2); for (let q = 0; q <= m; q++) { const t = (i + q / m) / n, c = V.mix(a, b, q / m), d = V.unit([b[0] - a[0], b[1] - a[1], 0]), w = t < 0.66 ? 3.2 : 3.2 * (1 - (t - 0.66) / 0.36); for (let s = -w; s <= w; s += 0.5) { const X = floor(c[0] - d[1] * s + OX), Y = floor(c[1] + d[0] * s + OY); body.set(Y * W + X, t > 0.7 ? GOLD[s < -0.6 ? 5 : s < 1.2 ? 4 : 2] : RED[s < -1.4 ? 4 : s < 1.2 ? 3 : 2]); } } }
    const ok = (k) => !(Q.g[k] > 0 && Q.z[k] > z); for (const k of body.keys()) for (const j of [k - 1, k + 1, k + W]) if (!body.has(j) && ok(j) && L.d[j]) { L.d[j] = INK; Q.keep.add(j); } for (const [k, c] of body) if (ok(k)) { L.d[k] = c; Q.keep.add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = z; } } }
}

// ---------------------------------------------------------------- what the painter asks for
const MANED = new Set(MANE.map((c) => (typeof c === 'number' ? c : C(c))));
export function paint(p) {
  const { L, S } = draw(p), at = {}, put = (n, q) => { at[n] = [round(q[0]), round(q[1])]; }, h = S.head;
  put('head', h.at(8, 0)); put('mouth', h.at(22, -6)); put('mane', S.neck.at(8, 24)); put('nape', S.che.at(0, 28)); put('chest', S.che.at(0, 0)); put('hip', S.pel.at(0, 0)); put('gm', V.mix(S.gh.at(23, -4), S.gj.at(21, -5))); put('gn', S.gB.at(6, 0)); put('gh', S.gh.at(8, 0)); put('ge', S.gh.at(9, 1.2)); put('horn', S.hornN[8]); put('sh', S.vip.at(12, -1)); put('sn', S.tail[20]); put('st', S.tail[0]); put('sa', S.tail[floor(S.tail.length / 3)]); put('sb', S.tail[floor(S.tail.length * 2 / 3)]); put('pawN', S.fN.pf.at(8, -4)); put('pawF', S.fF.pf.at(8, -4)); put('hoofN', S.bN.cof); put('hoofF', S.bF.cof); put('eye', h.at(11.8, 1.6, 6));
  const d = S.gh.F, l = hypot(d[0], d[1]) || 1; at.gd = [round(d[0] / l * 100), round(d[1] / l * 100)];   // (which way its fire goes, in hundredths)
  // five places along the top of the mane, on the mane itself: where the fire stands in its second half
  [['ma', h.at(-5, 12)], ['mb', S.neck.at(15, 25)], ['mc', S.neck.at(5, 27)], ['md', S.che.at(11, 25)], ['me', S.che.at(0, 26)]].forEach(([n, q]) => { const x = round(OX + q[0]); let y = round(OY + q[1]) - 12; const end = y + 30; while (y < end && !MANED.has(L.d[y * W + x])) y++; at[n] = [x - OX, (y < end ? y + 3 : round(OY + q[1])) - OY]; });
  return { layers: { body: L }, at };
}
void Img; void C; void B3;
