// The Rampart Wyvern, made again: the figure (tools/art/bosses/ramparts.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHAT IT IS: the war-mount of Velscour's young days, turned out on the walls when it grew too old to carry anybody and too bad-tempered to be told so. Nobody has
// been found to take the saddle off it. It has nested on the wall-walk since, it is not fed, and it goes about the castle as a gull goes about a harbour. Black-green
// scale with a verdigris sheen, belly plates the yellow of old teeth, oxblood wings that have been torn and have healed torn; one horn broken off
// short. The fire is behind its breastbone, and shows between the plates as it climbs the throat.
//
// HOW IT IS MADE: solid masses on a skeleton (_solid.mjs), and its wings as the skins they are, stretched between long finger bones, slack or bellied out with
// the air they push (membrane(), drawn by sheet() of _seer_cloth.mjs). It has no fore legs: on the ground it walks on the knuckles of its wings, the fingers folded
// up behind the elbow, as the old flying reptiles did. Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. A part's own space is [f, u, r].
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
import { crumbs } from './_abbess.mjs';
import { sheet } from './_seer_cloth.mjs';
import { grid, NU, NV } from './_wyvern_rag.mjs';

export const W = 700, H = 360, OX = 350, OY = 310;
const Pic = stage(W, H, OX, OY), DIM = { W, H, OX, OY }, { sin, cos, abs, max, min, PI, hypot, floor, round, atan2, sqrt, ceil } = Math;
const num = (c) => (typeof c === 'number' ? c : C(c)), INKN = C('#140d1f') | 0;
const B4 = PAL.BOSSES_4, FE = PAL.FOES_ELEMENTS, EN = PAL.ENV, PH = PAL.PHOBOS, B2 = PAL.BOSSES_2, FG = PAL.FOES_GARRISON_RAW || PAL.FOES_GARRISON;
export const HIDE = B4.wyvHide, BELLY = B4.wyvBelly, SKIN = B4.wyvWing, HORN = FE.horn, BONE = B2.ossein, FIRE = EN.flame, IRON = EN.iron, LEATH = B4.gaolHide, GOLD = EN.gold, RED = EN.carpet, MAW = PAL.FOES_BEASTS.petal, WOOD = PAL.FOES_BEASTS.root;
const CHD = [0.05, 0.17, 0.32, 0.5, 0.71, 0.9, 1.06], CB = [0.1, 0.26, 0.44, 0.64, 0.86], CSK = [0.1, 0.26, 0.44, 0.64, 0.86], CHN = [0.14, 0.36, 0.6, 0.84], CI = [0.1, 0.24, 0.42, 0.62, 0.84], CL = [0.12, 0.28, 0.46, 0.66, 0.88], CG = [0.14, 0.32, 0.54, 0.76, 0.94];

// ---------------------------------------------------------------- the pose
// b: the breast [x, height]; yaw: turned to the eye; cp: the breast's pitch, fore end down; sl: how far the back falls to the hips; pp: the hips' own pitch; br: breath
// nk: the neck, which way it goes at four stations from root to skull (0 ahead, 90 up, 180 back); nz: how far it comes out to the eye; ns: how far it sways to that side at a few stations; hd: the face below level; hy: turned to the eye more than the breast is; hr: tilted
// jaw: open, in degrees; gl: the fire (0 none .. 3), gu: how far up its throat it has got (0 the breast, 1 the jaws); gd: how far down its belly it shows (none: all of it); sac: the throat puffed; lid: the eye (1 open, 0 shut)
// tl: the tail, which way it goes at seven stations from root to barb; tz: how far it stands out to the eye at the root and at the barb
// fN fF: a hind foot [x, lift, slope of the shank over it, the toes' slope, z]; cl: the claws open (0 .. 1)
// wN wF: a wing's wrist [x, height, z]; kN kF: the way its elbow goes; gN gF: the four fingers, which way each goes, then how far the outer joints are bent; oN oF: how far the fingers stand out to the eye, in degrees;
// bN bF: in place of all those, a wing on the beat, as it goes in the round: [how high it is lifted, its twist, how far it is reached out (0 .. 1), the first and the last finger's angle off the span, how the tips lag, how far it is swept, how far its skin is turned to the eye (0 .. 1)]
// xN xF: or a wing set point by point (what two such are mixed by: reach())
// aN aF: the skin bellied with air (+ down and back, - up); tN tF: 1 a fist on the ground, 0 loose; dN dF: 1 the wing folded, its skin in pleats, 0 spread
// tn: the whole of it turned about where it stands, so many degrees to the eye (90: it looks straight out); only: 'F' the head, neck, breast and arms above the crowns of the wall, and the hands on them; 'B' all that is behind those and shows between the crowns, down to the sill of the wall (it climbs over the wall: the wall is drawn between the two)
// sm: the ways its beak, its hook or its barb has come: [[points], how thick, from]
// rag: the net of the saddle-cloth, a tick's worth (_wyvern_rag.mjs); st: the stirrup's swing
export const BASE = { b: [22, 88], yaw: 20, cp: -14, sl: 12, pp: 10, br: 0, nk: [52, 74, 40, 8], nz: 6, nq: null, hd: 16, hy: 4, hr: 0, jaw: 5, gl: 0, gu: 0, sac: 0, lid: 1,
  tl: [196, 190, 184, 172, 158, 150, 146], tz: [-4, -14], fN: [-46, 0, 62, 0, 17], fF: [-22, 0, 66, 0, -15], cl: 0,
  wN: [68, 0, 34], wF: [92, 0, -30], kN: null, kF: null, gN: [137, 144, 151, 159, 9], gF: [135, 142, 149, 157, 9], oN: -5, oF: 5, aN: 0.2, aF: 0.2, tN: 1, tF: 1, dN: 1, dF: 1, rag: null, st: 0, tn: 0, sm: null, bN: null, bF: null, xN: null, xF: null, only: null };
export const P = (o) => ({ ...BASE, ...o });
// ZM: the figure is measured in a build of its own and looked at from a little way off (never a scaled bitmap: the solids are smaller, the pixels are not)
export const ZM = 0.82, HS = 1.86, HUM = 51, FOR = 69, THI = 42, SHI = 43, CAN = 27, SPINE = 72, NECK = 104, TAIL = 176, FL = [148, 142, 126, 98];
export const crv = (Q, t) => { const n = Q.length - 1, i = clamp(floor(t), 0, n - 1), k = t - i, g = (j) => Q[clamp(j, 0, n)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), f = (a, b, c, d) => 0.5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k); return Array.isArray(b) ? b.map((_, j) => f(a[j], b[j], c[j], d[j])) : f(a, b, c, d); };
const scaled = (f, k) => ({ ...f, k, at: (a, b, r = 0) => f.at(a * k, b * k, r * k), inv: (p) => V.mul(f.inv(p), 1 / k) });
const way = (a, o = 0) => [cos(a * rad) * cos(o * rad), -sin(a * rad) * cos(o * rad), sin(o * rad)];

export function solve(p) {
  const ch = frameOf([p.b[0], -p.b[1], 0], p.yaw, p.cp), a = p.sl * rad, yw = p.yaw * rad, hip = V.add(ch.at(-6, 0, 0), [-cos(a) * cos(yw), sin(a), -cos(a) * sin(yw)], SPINE - 6), pel = frameOf(hip, p.yaw, p.pp), S = { p, ch, pel };
  // the neck and the tail: runs of points
  const run = (o, A, n, len, z0, z1, floorAt) => { const T = [], st = len / n; let x = o[0], y = o[1]; for (let i = 0; i <= n; i++) { const t = i / n, g = crv(A, t * (A.length - 1)) * rad; T.push([x, floorAt === undefined ? y : min(y, floorAt), o[2] + lerp(z0, z1, t * t * (3 - 2 * t))]); x += cos(g) * st; y -= sin(g) * st; } return T; };
  { const o = ch.at(24, 9, 0), T = [], U = [], st = NECK / 12; let q = o; for (let i = 0; i <= 12; i++) { const t = i / 12, g = crv(p.nk, t * (p.nk.length - 1)) * rad, z = p.nq ? crv(p.nq, t * (p.nq.length - 1)) * rad : 0; T.push(p.nq ? q : [q[0], q[1], o[2] + lerp(0, p.nz + 14 * sin(yw), t * t * (3 - 2 * t)) + (p.ns ? crv(p.ns, t * (p.ns.length - 1)) : 0)]); U.push([-sin(g) * cos(z), -cos(g), -sin(g) * sin(z)]); q = [q[0] + cos(g) * cos(z) * st, q[1] - sin(g) * st, q[2] + cos(g) * sin(z) * st]; } S.neck = T; S.nape = U; } S.tail = run(pel.at(-16, 3, 0), p.tl, 22, TAIL, p.tz[0], p.tz[1], p.free ? undefined : -5);
  const e = S.neck[12]; S.head = scaled(frameOf(e, p.yaw + p.hy, p.hd, [1 * HS, -1 * HS, 0], p.hr), HS); const h = S.head, j = p.jaw * rad;
  { const F = V.unit(V.add(V.mul(h.F, cos(j)), h.U, -sin(j))), U = V.unit(V.add(V.mul(h.U, cos(j)), h.F, sin(j))), o = h.at(1, -3.4, 0); S.jaw = { o, F, U, N: h.N, k: HS, at: (f, u, r = 0) => V.add(V.add(V.add(o, F, (f - 1) * HS), U, (u + 3.4) * HS), h.N, r * HS), inv: (q) => { const d = V.sub(q, o); return [V.dot(d, F) / HS + 1, V.dot(d, U) / HS - 3.4, V.dot(d, h.N) / HS]; } }; }
  const hind = (f, s) => { const top = pel.at(-3, -3, 13 * s), cof = [f[0], -7 - f[1], f[4] ?? 16 * s], c = f[2] * rad, ho = V.add(cof, [-cos(c) * CAN, -sin(c) * CAN, -s * 1.5]), k = ik3(top, ho, THI, SHI, p.kd || [1, 0.12, sin(yw) * 0.4 + s * 0.24]); return { top, knee: k.mid, hock: k.end, cof, s, toe: f[3] || 0, off: V.len(V.sub(k.end, ho)) }; };
  S.lN = hind(p.fN, 1); S.lF = hind(p.fF, -1);
  const wing = (w, k, g, o, s, bt, xp) => {
    const top = ch.at(13, 15, 17 * s); let wr, kd = k || [-1, -0.25, 0.42 * s], D1, D2;
    if (xp) { wr = xp.slice(0, 3); kd = xp.slice(3, 6); D1 = [0, 1, 2, 3].map((i) => V.unit(xp.slice(6 + i * 3, 9 + i * 3))); D2 = [0, 1, 2, 3].map((i) => V.unit(xp.slice(18 + i * 3, 21 + i * 3))); }
    else if (bt) { const [th, tw, ext, a0, a1, lag, sw, fc = 0] = bt, up = [0, -1, 0], side = V.unit([ch.N[0] * s, 0, ch.N[2] * s]), fw = V.unit([ch.F[0], ch.F[1] * 0.5, ch.F[2]]), sp = V.unit(V.add(V.add(V.mul(up, sin(th * rad)), side, cos(th * rad) * (1 - fc * 0.75)), fw, -sw)), nm = V.unit(V.cross(fw, sp).map((v) => v * s)), c0 = V.unit(V.add(V.mul(fw, -1), sp, V.dot(fw, sp))), cq = V.unit(V.add(V.mul(c0, cos(tw * rad)), nm, sin(tw * rad) * -s)), cf = V.unit([-sp[1], sp[0], 0]), cg = V.dot(cf, fw) > 0 ? V.mul(cf, -1) : cf, cd = fc ? V.unit(V.add(V.mul(cq, 1 - fc), cg, fc)) : cq;
      wr = V.add(V.add(top, sp, (HUM + FOR) * 0.93 * ext), cd, -10 - 16 * (1 - ext)); kd = V.add(cd, nm, 0.1); D1 = [0, 1, 2, 3].map((i) => { const a = lerp(a0, a1, i / 3) * rad; return V.add(V.mul(sp, cos(a)), cd, sin(a)); }); D2 = D1.map((d, i) => { const a = (lerp(a0, a1, i / 3) + 13) * rad; return V.unit(V.add(V.add(V.mul(sp, cos(a)), cd, sin(a)), nm, lag * -s)); }); }
    else { wr = [w[0], -w[1] - (p[s > 0 ? 'tN' : 'tF'] ? 6 : 0), w[2]]; D1 = [0, 1, 2, 3].map((i) => way(g[i], o * (1 - i * 0.12))); D2 = [0, 1, 2, 3].map((i) => way(g[i] + (g[4] || 0), o * (1 - i * 0.12) * 0.7)); }
    const q = ik3(top, wr, HUM, FOR, kd), B = D1.map((d, i) => { const m = V.add(q.end, d, FL[i] * 0.48); return [q.end, m, V.add(m, D2[i], FL[i] * 0.52)]; }); return { top, elb: q.mid, wri: q.end, B, s, off: V.len(V.sub(q.end, wr)), x: [...wr, ...V.unit(kd), ...D1.flat(), ...D2.flat()].map((v) => +v.toFixed(3)) }; };
  S.gN = wing(p.wN, p.kN, p.gN, p.oN, 1, p.bN, p.xN); S.gF = wing(p.wF, p.kF, p.gF, p.oF, -1, p.bF, p.xF); return S;
}

// ---------------------------------------------------------------- what it is covered in
// overlapping scales: al along the body (toward the tail), ac round it, in px. -1 the dark under a lip, 1 the lip that takes the light, 0 the rest
function scale(al, ac, L, w, seed = 0) { const c0 = ac / w, col = floor(c0), s = (c0 - col - 0.5) * 2, r0 = al / L + (col & 1) * 0.5 + (hash(col, seed) - 0.5) * 0.16, row = floor(r0), t = r0 - row, e = 0.42 + 0.58 * sqrt(max(0, 1 - s * s)), d = (t - e) * L; return { e: d > -1 && d < 0.5 ? -1 : d <= -1 && d > -2.6 && abs(s) < 0.7 ? 1 : 0, id: hash(row + (d > 0.5 ? 1 : 0), col, seed) }; }
const glint = (n, k = 14) => { const h = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]); return max(0, V.dot(n, h)) ** k; };
// hide: o.f(q) -> [along, round] in px, or null for bare skin; o.L, o.w: a scale's length and width
const hide = (o = {}) => (q, n, v) => { const w = v + (o.dv || 0) + glint(n, 18) * 0.12, a = o.f && o.f(q); let i = 0; while (i < CHD.length && w > CHD[i]) i++; if (!a || i < 2) return { R: HIDE, v: w, cuts: CHD };
  const s = scale(a[0], a[1], (o.L || 9) / ZM, (o.w || 8) / ZM, o.seed || 0), show = noise(a[0] * 0.045, a[1] * 0.06, 3 + (o.seed || 0)) > (o.bare ?? 0.36); if (!show) return { R: HIDE, v: w, cuts: CHD };   // (in fields, with smooth hide between: not over all of it)
  if (s.e < 0) return { R: HIDE, v: w, i: max(1, i - 1), fix: 1 }; if (s.e > 0 && i > 2) return { R: HIDE, v: w, i: min(7, i + 1), fix: 1 }; return { R: HIDE, v: w, cuts: CHD }; };
const plain = (R, cuts, dv = 0, k = 0) => (q, n, v) => ({ R, v: v + dv + (k ? glint(n, 16) * k : 0), cuts });
// the belly: broad plates, one over the next; the fire behind them shows in the joints first and then through the horn itself
const plates = (S, al, off, o = {}) => (q, n, v) => { const p = S.p, a = al(q) + (o.sh || 0), L = o.L || 9, t = (((a / L) % 1) + 1) % 1, id = floor(a / L), y = off(q), at = o.up ? o.up(a) : 0, lo = o.low && p.gd ? clamp((a - p.gd) / 9) : 0, f = p.gl ? clamp((p.gu * 1.25 + 0.12 - at) * 5) * p.gl * (1 - lo) : 0;
  if (f > 0.3) { const c = clamp(n[2] * 1.3 - 0.25) - abs(y) * 0.3, m = noise(a * 0.12, y * 2 + 4, 5); if (t < 0.24) return { R: FIRE, v: 0, i: clamp(round(f * 1.25 + c * 1.6 - 0.2), 1, 5), fix: 1 };   // (the joints)
    if (f > 1.4) return { R: FIRE, v: 0, i: clamp(round((f - 1) * 0.9 + c * 1.9 + (m - 0.5) * 1.2 - (t - 0.24) * 1.5), 0, 4) }; if (t < 0.5 && f > 0.8) return { R: FIRE, v: 0, i: c > 0.5 ? 1 : 0 }; }
  return { R: BELLY, v: v * 0.94 + 0.08 + (t > 0.72 ? 0.12 : t < 0.16 ? -0.24 : 0) + (hash(id, 3) - 0.5) * 0.05 - 0.3 * lo, cuts: CB }; };

// ---------------------------------------------------------------- the masses
const tube = (T, R, k = 2) => { const O = []; for (let i = 0; i + 1 < T.length; i++) O.push(cone(T[i], T[i + 1], R[i], R[i + 1], i ? k : 0)); return O; };
const nr = (t) => lerp(19, 9.4, min(1, t * 1.25)) + 2.4 * clamp((t - 0.8) * 5), tr = (t) => max(1.6, 15.5 * (1 - t) ** 0.86 + 1.8 * (1 - t));
export function trunkS(S) {
  const { ch, pel, p } = S, b = p.br, O = [], E = (fr, f, u, r, rs, k) => O.push(ell(fr.at(f, u, r), rs, fr, k));
  E(ch, 0, 0, 0, [35, 30 + b, 23.5 + b * 0.8], 0); O.push(cone(ch.at(16, -9 - b * 0.4), ch.at(-22, -15 - b), 19, 14, 10)); O.push(cone(ch.at(-16, 1), pel.at(12, 1), 25 + b * 0.5, 17, 12)); E(pel, 0, 0, 0, [23, 17.5, 15.5], 8); E(ch, 21, 3, 0, [17, 22, 18], 10);
  for (const s of [1, -1]) { E(ch, 9, 13, 15 * s, [18, 15, 10], 6); E(ch, 17, -4, 11 * s, [14, 16, 9], 6); E(ch, -14, 14, 9 * s, [22, 13, 9], 7); }
  return O;
}
// what the saddle-cloth lies on
export const lie = (S) => [...trunkS(S), ...hindS(S.lN, S, 0).slice(0, 4), ...hindS(S.lF, S, 1).slice(0, 4)];
function hindS(l, S, far) {
  const fw = S.p.kd ? V.unit([S.p.kd[0], S.p.kd[1], 0]) : S.pel.F, bk = V.mul(fw, -1), O = [], d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.hock, l.knee)), d3 = V.unit(V.sub(l.cof, l.hock)), k = far ? 0.96 : 1, T = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk));
  if (S.p.free && S.p.tn < 45) { T(V.add(l.top, d1, -8), V.add(l.knee, d1, -4), 11.4, 7.6, 0); const Z = S.tail, n = Z.length - 1, g = (i, z) => [Z[i][0], Z[i][1] + 1, Z[i][2] + z * l.s], a = round(n * 0.12), b = round(n * 0.3); O.push(cone(V.add(l.top, d1, 4), g(a, 9), 12 * k, 9.4 * k, 6), cone(g(a, 9), g(b, 5.4), 9.4 * k, 4.6 * k, 5), cone(S.pel.at(8, 7, 7 * l.s), V.add(l.top, d1, 12), 8 * k, 11 * k, 6));   // (the great muscle of the thigh goes back into the root of the tail, as a lizard's does)
    T(V.add(V.add(l.top, bk, 4), d1, 2), V.add(V.add(l.knee, bk, 5), d1, -9), 9.6, 7, 6); T(V.add(V.add(l.top, fw, 3), d1, 2), V.add(V.add(l.knee, fw, 1), d1, -7), 10, 8, 6); }   // (hung in the air there is no weight on it: one long taper out of the flank)
  else { T(V.add(l.top, bk, 1), V.add(l.knee, d1, -5), 15.6, 9.6, 0); O.push(cone(S.pel.at(-9, 9, 6 * l.s), V.add(l.top, d1, 15), 12.5, 13.6, 7)); T(V.add(V.add(l.top, bk, 9), d1, 3), V.add(V.add(l.knee, bk, 6), d1, -8), 12.5, 7.6, 5); T(V.add(V.add(l.top, fw, 6), d1, 4), V.add(V.add(l.knee, fw, 1), d1, -7), 13, 8.6, 5); }
  O.push(ell(V.add(l.knee, V.sub(d1, d2), 1.6), [8.6 * k, 8.6 * k, 8 * k], S.pel, 3)); T(V.add(l.knee, d2, 2), V.add(l.hock, d2, -4), 8.6, 4.9, 4); T(V.add(V.add(l.knee, d2, 6), bk, 4), V.add(V.add(l.hock, d2, -15), bk, 1), 7, 4, 4);
  T(l.hock, V.add(l.cof, d3, -3), 5, 4.4, 2); O.push(cone(V.add(l.hock, bk, 1.6), V.add(l.hock, bk, 4.2), 4, 2.6, 2)); return O;
}
// a hind foot: three toes before and one behind, each two bones and a claw; the toes gripping (cl 0) or thrown open (1)
function footS(l, S, far) {
  const c = S.p.cl, f = scaled(frameOf(l.cof, S.p.yaw * 0.5, l.toe), far ? 0.96 : 1), O = [ell(f.at(1, 0, 0), [8, 5.6, 7.4], f, 2)], N = [], low = l.cof[1] > -7.6 && abs(l.toe) < 4 && !c;
  for (const [r, a, L] of [[-7, -26, 17], [0, 0, 20], [7, 24, 17]]) { const d = [cos(a * rad), sin(a * rad)], b = f.at(4 * d[0], -1, 4 * d[1] + r * 0.3), m = f.at((5 + L * 0.5) * d[0], (low ? 0.4 : -1) + c * 5, (5 + L * 0.5) * d[1] + r * 0.3), e = f.at((5 + L) * d[0], low ? -3.4 : -4 + c * 7, (5 + L) * d[1] + r * 0.3), t = f.at((13 + L) * d[0], low ? -6.6 : -12 + c * 8, (13 + L) * d[1] + r * 0.3), u = f.at((9.5 + L) * d[0], low ? -2 : -3 + c * 8, (9.5 + L) * d[1] + r * 0.3); O.push(cone(b, m, 4.4, 3.8, 1), cone(m, e, 3.8, 3.4, 0.6), ell(m, [4, 3.6, 3.8], f, 0.6)); N.push(cone(e, u, 2.9, 2.2, 0), cone(u, t, 2.2, 0.5, 0.6)); }
  { const b = f.at(-4, 0, 0), e = f.at(-11, low ? -1.4 : -2, 0), t = f.at(-17, low ? -6.4 : -10 + c * 3, 0); O.push(cone(b, e, 3.8, 2.9, 1)); N.push(cone(e, t, 2.5, 0.5, 0)); }
  return { O, N };
}
function armS(g, S, far) {
  const k = far ? 0.96 : 1, O = [], d1 = V.unit(V.sub(g.elb, g.top)), d2 = V.unit(V.sub(g.wri, g.elb)), bk = V.unit(V.sub(g.elb, V.mix(g.top, g.wri))), fw = V.mul(bk, -1), T = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk));
  if (S.p.tn > 45) {   // seen from before: a great shoulder running down to a lean elbow with a spur of bone on it, a corded forearm, and a wrist gone thin above the hand
    O.push(ell(V.add(g.top, d1, 2), [15, 15, 12], S.ch, 0)); T(V.add(g.top, d1, 5), V.add(g.elb, d1, -3), 12.4, 5.8, 5); T(V.add(V.add(g.top, d1, 8), fw, 4), V.add(V.add(g.elb, d1, -22), fw, 1), 9.4, 4.6, 5);
    T(V.add(g.elb, d2, 1), V.add(g.wri, d2, -3), 6.2, 3.6, 2); T(V.add(V.add(g.elb, d2, 8), bk, 2.4), V.add(V.add(g.elb, d2, 34), bk, 0.4), 6.4, 3, 5); T(V.add(V.add(g.elb, d2, 5), fw, 1.6), V.add(V.add(g.elb, d2, 24), fw, 0.6), 5, 3, 4); O.push(ell(g.wri, [8.4, 7.4, 7.4], S.ch, 2)); return O; }
  O.push(ell(V.add(g.top, d1, 2), [14.5, 14.5, 11], S.ch, 0)); T(V.add(g.top, d1, 6), V.add(g.elb, d1, -5), 11.4, 7.2, 5); T(V.add(V.add(g.top, d1, 10), bk, 5), V.add(g.elb, d1, -6), 8.4, 5.6, 4); T(V.add(V.add(g.top, d1, 12), fw, 4.6), V.add(V.add(g.elb, d1, -14), fw, 2.6), 7.6, 4.6, 4); T(V.add(g.elb, bk, -1), V.add(V.add(g.elb, bk, 7), d1, 3), 7.4, 3.4, 3);
  T(V.add(g.elb, d2, 2), V.add(g.wri, d2, -4), 7.4, 4, 3); T(V.add(V.add(g.elb, d2, 3), fw, 3.4), V.add(V.add(g.elb, d2, 31), fw, 1), 6.8, 3.2, 4); T(V.add(V.add(g.elb, d2, 5), bk, 2), V.add(V.add(g.elb, d2, 24), bk, 1), 4.8, 3, 3);
  O.push(ell(g.wri, [8 * k, 7.2 * k, 7.2 * k], S.ch, 2.4)); return O;
}
// the hand of the wing: the knuckles it goes on, two hooked claws, and the roots of the four long fingers
function fistS(g, S, far, down) {
  const O = [], N = [], d2 = V.unit(V.sub(g.wri, g.elb)), f = scaled(frameOf(g.wri, S.p.yaw * 0.6, down ? 0 : atan2(d2[1], d2[0]) / rad), far ? 0.96 : 1);
  if (S.p.tn > 45) { const ba = V.unit(V.sub(g.elb, V.mix(g.top, g.wri))); N.push(cone(V.add(g.elb, ba, 3), V.add(g.elb, ba, 9), 3.4, 2.4, 0), cone(V.add(g.elb, ba, 9), V.add(V.add(g.elb, ba, 16), d2, -5), 2.4, 0.5, 0.6)); }
  if (down) { O.push(ell(f.at(2.4, 0, 0), S.p.tn > 45 ? [11, 8, 10.4] : [10, 6.4, 8.8], f, 2)); for (const r of [-5.4, 0.4, 6]) { O.push(cone(f.at(5, 1.8, r), f.at(12.4, -1.8, r * 1.2), 4.5, 3.8, 0.8), ell(f.at(6.4, 3.4, r), [3.8, 2.8, 3.2], f, 0.8)); } for (const r of [-5.4, 6.2]) N.push(cone(f.at(12, 0.6, r * 1.2), f.at(18, 1.2, r * 1.3), 3, 2.2, 0), cone(f.at(18, 1.2, r * 1.3), f.at(23.4, -4.4, r * 1.35), 2.2, 0.5, 0.6)); }
  else { for (const [a, r] of [[34, 4], [8, -3]]) { const d = V.unit([d2[0] * cos(a * rad) + d2[1] * sin(a * rad), d2[1] * cos(a * rad) - d2[0] * sin(a * rad), 0.2 * g.s]), e = V.add(g.wri, d, 10); O.push(cone(g.wri, e, 4.2, 3, 1)); const m = V.add(e, d, 6), t = V.add(m, V.unit(V.add(V.mul(d, 0.5), [d[1] * -0.6, d[0] * 0.6 + 0.4, 0])), 8); N.push(cone(e, m, 2.7, 2, 0), cone(m, t, 2, 0.5, 0.6)); void r; } }
  for (const [w, m] of g.B) O.push(cone(w, V.mix(w, m, 0.12), 4, 3, 1)); return { O, N };
}
const fingerS = (g, far) => g.B.flatMap(([w, m, e], i) => { const k = (far ? 0.94 : 1) * (1 - i * 0.07); return [cone(w, m, 3.5 * k, 2.5 * k, 0), ell(m, [3.1 * k, 3.1 * k, 3.1 * k], { F: [1, 0, 0], U: [0, 1, 0], N: [0, 0, 1] }, 1), cone(m, e, 2.4 * k, 0.9, 0.5)]; });

// ---------------------------------------------------------------- the head: a long skull, heavy in the brow and the jaw, beaked at the tip
function skullS(h) {
  const k = h.k, O = [], E = (a, b, r, rs, kk) => O.push(ell(h.at(a, b, r), V.mul(rs, k), h, kk)), T = (a, b, ra, rb, kk) => O.push(cone(h.at(...a), h.at(...b), ra * k, rb * k, kk));
  E(0, 0.8, 0, [9, 7.2, 7.6], 0); T([5, 1.8, 0], [23, 0.4, 0], 5.8, 3.9, 4); E(25.6, 0.4, 0, [4.4, 3.8, 3.4], 2.2); T([28.4, -0.4, 0], [30.4, -5.8, 0], 2.3, 0.6, 1.6);
  for (const s of [1, -1]) { T([-1, 7, 4.8 * s], [13.4, 4.2, 4.7 * s], 2.7, 1.5, 1); E(1.4, -3.6, 5.8 * s, [7.6, 5.6, 3], 2.4); T([8, -2, 4.4 * s], [25, -2.2, 2.4 * s], 2.3, 1.6, 1.6); E(25, 3.4, 2 * s, [2.6, 1.5, 1.5], 0.8); T([15, 4, 2.2 * s], [22, 3.2, 1.8 * s], 1.3, 1, 0.8); }
  T([16.4, 4, 0], [18.6, 8.2, 0], 2, 0.4, 1); T([21, 3.4, 0], [22.8, 6, 0], 1.5, 0.4, 1); return O;
}
const jawS = (j) => { const k = j.k; return [cone(j.at(-1, -5.4, 0), j.at(11, -7.4, 0), 5.4 * k, 4 * k, 0), cone(j.at(2, -6.4, 3.4), j.at(23, -6, 1.6), 3 * k, 2.2 * k, 2), cone(j.at(2, -6.4, -3.4), j.at(23, -6, -1.6), 3 * k, 2.2 * k, 2), ell(j.at(24.4, -5.8, 0), [3 * k, 2.5 * k, 2.6 * k], j, 1.6), cone(j.at(20, -7.6, 0), j.at(16.6, -12.6, 0), 2 * k, 0.4 * k, 1), cone(j.at(13, -8, 0), j.at(9.6, -12, 0), 1.7 * k, 0.4 * k, 1)]; };
// a horn, ringed: out of the skull at P going back at angle a, bending by c a step; n steps
function hornS(h, o, a, c, n, w, out, cut = 0) { const O = [], Q = []; let [x, y, r] = o; for (let i = 0; i <= n; i++) { Q.push(h.at(x, y, r)); x += cos(a * rad) * 2.5; y += sin(a * rad) * 2.5; r += out; a += c; } const m = cut ? cut : n; for (let i = 0; i < m; i++) { const f = (t) => w * (1 - t) ** 0.7 + 0.24; O.push(cone(Q[i], Q[i + 1], f(i / n) * h.k, f((i + 1) / n) * h.k, 0)); } return { O, Q, n: m, step: 2.5 * h.k }; }

// ---------------------------------------------------------------- the wing's skin
// G: a sheet of it between two edges A(t) and B(t) (t from the wrist out), its hem scalloped by dip, bellied by air along nrm
function leaf(A, B, air, dip, o = {}) { if (o.fold) { const G = []; for (let a = 0; a <= 14; a++) { const s = a / 14, col = []; for (let b = 0; b <= 16; b++) { const t = (b / 16) * (1 - 0.1 * sin(s * PI)), q = V.mix(A(t), B(t), s), k = sin(s * PI) * min(1, t * 2.4); col.push([q[0] - 3 * k, q[1] + (o.sag ?? 5) * k, q[2] - o.fold * 4 * k]); } G.push(col); } return G; } const nu = 14, nv = 16, G = []; for (let a = 0; a <= nu; a++) { const s = a / nu, col = [], sc = 1 - dip * sin(s * PI) ** 0.86; for (let b = 0; b <= nv; b++) { const t = (b / nv) * sc, q = V.mix(A(t), B(t), s), n = V.unit(V.cross(V.sub(A(1), A(0)), V.sub(B(1), A(0)))), k = air * sin(s * PI) * sin(min(1, t * 1.1) * PI * 0.62) * (o.deep ?? 13); col.push(V.add(q, n[1] < 0 ? V.mul(n, -1) : n, k)); } G.push(col); } return G; }
const along = ([a, m, e], t) => (t < 0.48 ? V.mix(a, m, t / 0.48) : V.mix(m, e, (t - 0.48) / 0.52));
// tears: [which skin, from s, t, how far across, how far up from the hem]
const TEARS = [[0, 0.62, 0.16, 0.3], [1, 0.3, 0.2, 0.42], [2, 0.66, 0.15, 0.26], [3, 0.4, 0.12, 0.2]], HOLES = [[1, 0.7, 0.62, 0.05, 0.05], [2, 0.34, 0.55, 0.06, 0.045], [0, 0.4, 0.7, 0.035, 0.035]];
function wing(Q, S, g, far, T) {
  const p = S.p, air = far ? p.aF : p.aN, s = g.s, out = [], L = [], edge = [S.ch.at(-14, 9, 21 * s), S.ch.at(-34, 5, 18 * s), S.pel.at(8, 2, 16 * s)], K = (t) => crv([g.wri, V.mix(g.wri, g.elb, 0.55), V.add(g.elb, [0, 0, 0]), edge[0], edge[1], edge[2]], t * 5);
  for (let i = 0; i < 3; i++) L.push([(t) => along(g.B[i], t), (t) => along(g.B[i + 1], t), i]); L.push([(t) => along(g.B[3], t), K, 3]); L.push([(t) => V.mix(g.wri, V.add(g.top, S.ch.F, 8), t), (t) => crv([g.wri, g.elb, V.add(g.top, S.ch.F, 2)], t * 2), 4]);
  for (const [A, B, i] of L) {
    const fold = far ? p.dF : p.dN, G = leaf(A, B, i === 4 ? 0 : air, i === 4 ? 0 : [0.2, 0.22, 0.2, 0.16][i], fold > 0.5 && i < 4 ? { fold: s, sag: i === 3 ? 10 : 5 } : {}), wd = V.len(V.sub(G[0][12], G[14][12])) * ZM, len = V.len(V.sub(G[0][16], G[0][0])) * ZM;
    const cut = i > 3 || fold > 0.5 ? null : (u, v) => { for (const [k, a, w, d] of TEARS) if (k === i) { const e = 1 - d * (1 - abs(u - a) / (w * 0.5)) ; if (abs(u - a) < w * 0.5 && v > e + 0.02 * sin(u * 60)) return true; } for (const [k, a, b, r, q] of HOLES) if (k === i && !(p.whole) && hypot((u - a) / r, (v - b) / q) < 1) return true; return false; };
    // the skin: dark where it is gathered at the wrist and beside each bone, bright toward the hem, veins that branch from the bone it is hung on
    out.push(sheet(Q, 'web' + i + (far ? 'F' : 'N'), G.map((c) => c.map((q) => V.mul(T.to(q), ZM))), (z, v, n) => {
      const e = min(z.u, 1 - z.u) * wd, hem = (1 - z.v) * len, face = abs(V.dot(n, LIGHT)), under = z.in !== (s < 0); let w = 0.16 + face * 0.5 + (z.v - 0.3) * 0.3 - (v < 0.2 ? 0.08 : 0); if (fold > 0.5 && i < 4) w = 0.2 + (z.u > 0.5 ? 0.02 : 0.3) * (i === 3 ? 0.6 : 1) + z.v * 0.2 - (e < 1.6 ? 0.16 : 0);
      if (i < 4) { const vein = abs(((z.u + sin(z.v * 5 + i) * 0.05) * 3 + (z.v > 0.55 ? abs(z.u - 0.5) * 0.8 : 0)) % 1 - 0.5) * wd / 3; if (vein < 0.7 && z.v > 0.24 && wd > 24 && e > 4) w -= 0.17; if (e < 3.4 && wd > 14) w -= 0.14 * (1 - e / 3.4) + 0.05; }
      if (far) w -= 0.12; if (under) w -= 0.03; if (hem < 2 && i < 4) w += 0.2; if (p.gl && !far) w += 0.03 * p.gl; return { R: SKIN, v: w, cuts: CSK }; }, { ...DIM, cut, selfSeam: 4, ao: 0, cast: 0 })); }
  return out;
}

// ---------------------------------------------------------------- all of it
export function build(p) {
  const S = solve(p), { ch, pel, head: h, jaw: j } = S, G = [], mk = {}, add = (name, solids, mat, o = {}) => G.push({ name, solids, mat, ao: 0.42, cast: 0.14, ...o }), FAR = -0.17, INK0 = (R) => (q, n, v) => ({ R, v: 0, i: 0, fix: 1 });
  // far leg, far arm
  const body = (q) => { const c = ch.inv(q); return [-c[0] + 100, atan2(c[1] + 4, abs(c[2]) + 0.01) * 26 + 60]; }, limbOf = (a, b, r) => { const d = V.unit(V.sub(b, a)), e1 = V.unit(V.cross(d, [0.02, 0.05, 1])), e2 = V.cross(d, e1); return (q) => { const w = V.sub(q, a); return [V.dot(w, d) + 60, atan2(V.dot(w, e2), V.dot(w, e1)) * r + 60]; }; };
  for (const [l, far] of [[S.lF, 1], [S.lN, 0]]) { const f = footS(l, S, far), th = limbOf(l.top, l.knee, 13), sh = limbOf(l.knee, l.hock, 8), d1 = V.unit(V.sub(l.knee, l.top));
    add('leg' + (far ? 'F' : 'N'), hindS(l, S, far), hide({ dv: far ? FAR : 0.02, L: 9, w: 8, seed: 4, f: (q) => (V.dot(V.sub(q, l.top), d1) < THI - 3 ? th(q) : sh(q)) })); add('foot' + (far ? 'F' : 'N'), f.O, hide({ dv: far ? FAR : 0.05 }), { eps: 0.5, selfSeam: 1.4 }); add('claw' + (far ? 'F' : 'N'), f.N, plain(HORN, CHN, far ? -0.16 : 0.08, 0.2), { eps: 0.35 }); mk['foot' + (far ? 'F' : 'N')] = [l.cof[0] + 12, l.cof[1] + 7, l.cof[2]]; }
  for (const [g, far] of [[S.gF, 1], [S.gN, 0]]) { const n = far ? 'F' : 'N', f = fistS(g, S, far, p['t' + n]), a = limbOf(g.top, g.elb, 11), b = limbOf(g.elb, g.wri, 7), d1 = V.unit(V.sub(g.elb, g.top));
    add('arm' + n, armS(g, S, far), hide({ dv: far ? FAR : 0.03, L: 9, w: 7.6, seed: 9, f: (q) => (V.dot(V.sub(q, g.top), d1) < HUM - 4 && V.len(V.sub(q, g.top)) < HUM ? a(q) : b(q)) })); add('fist' + n, f.O, hide({ dv: far ? FAR : 0.06 }), { eps: 0.5, selfSeam: 1.4 }); add('hook' + n, f.N, plain(HORN, CHN, far ? -0.16 : 0.1, 0.2), { eps: 0.35 });
    add('finger' + n, fingerS(g, far), plain(HIDE, CHD, far ? FAR - 0.06 : 0.02, 0.2), { eps: 0.4, ao: 0.1, cast: 0 }); mk['wrist' + n] = g.wri; }
  // the tail, its spines and its barb
  { const T = S.tail, n = T.length - 1, R = T.map((_, i) => tr(i / n)), near = (q) => { let b = 0, m = 1e9; for (let i = 0; i < n; i++) { const d = V.sub(T[i + 1], T[i]), l = V.dot(d, d), t = clamp(V.dot(V.sub(q, T[i]), d) / l), e = V.len(V.sub(V.sub(q, T[i]), V.mul(d, t))); if (e < m) { m = e; b = i + t; } } return b; }, st = TAIL / n;
    const tan = (i) => V.unit(V.sub(T[min(n, i + 1)], T[max(0, i - 1)])), up = (i) => { const d = tan(i); return V.unit([d[1] < 0 ? d[1] : d[1], -d[0], 0].map((v, k) => (k === 1 ? -abs(d[0]) - 0.001 : d[1] * (d[0] < 0 ? 1 : -1) * -1))); }; S.up = up;
    add('tail', tube(T, R, 1), (q, n0, v) => { const b = near(q), i = floor(b), u = up(i), w = V.sub(q, T[i]), y = V.dot(w, u) / R[i], r = R[i]; if (y < -0.42) { const a = b * st, t = (a / 7) % 1; return { R: BELLY, v: v * 0.9 + 0.04 + (t > 0.7 ? 0.1 : t < 0.2 ? -0.2 : 0), cuts: CB }; } return hide({ L: 7.5, w: 7, seed: 2, f: r > 5 ? () => [b * st, y * r * 1.3 + 40] : null })(q, n0, v); }, { eps: 0.6 });
    const sp = []; for (let i = 1; i < n - 2; i += 2) { const u = up(i), d = tan(i), a = V.add(T[i], u, R[i] - 1.4), l = 7.6 * (1 - i / n) + 3; sp.push(cone(V.add(a, d, -2.6), V.add(V.add(a, u, l), d, 5), 2.9 * (1 - i / n * 0.5), 0.4, 0)); } add('spineT', sp, plain(HORN, CHN, -0.02), { eps: 0.4 });
    const e = T[n], d = tan(n), u = up(n), sd = V.cross(d, u), fb = { F: d, U: u, N: sd }, B = (f, s, z = 0) => V.add(V.add(V.add(e, d, f), u, s), sd, z);   // (a halberd's head of horn: a blade with a ridge down it, two hooks laid back)
    add('barb', [ell(B(11, 0), [19, 9.6, 3.4], fb, 0), cone(B(14, 0), B(37, 0), 6, 0.5, 5), cone(B(2, 5), B(-9, 14), 3.4, 0.6, 3), cone(B(2, -5), B(-9, -14), 3.4, 0.6, 3)], (q, n1, v) => { const w = V.sub(q, e), y = V.dot(w, u), x = V.dot(w, d); return { R: HORN, v: v * 0.6 + (abs(y) < 1.3 ? 0.42 : (y > 0) === (u[1] < 0) ? 0.3 : 0.04) - (x < -2 ? 0.1 : 0), cuts: CHN }; }, { eps: 0.45, cast: 0 }); mk.barb = B(18, 0); mk.tail = T[round(n * 0.62)]; }
  // the trunk, the breast's plates let into it
  { const off = (q) => { const c = ch.inv(q); return [c[1] + 8 + c[0] * 0.14, c[2]]; }, sk = hide({ L: 10, w: 9, seed: 1, dv: 0.02, f: body }), pl = plates(S, (q) => ch.inv(q)[0] * -1 + 60, (q) => clamp(off(q)[1] / 20, -1, 1), { L: 9.5, low: 1, up: (a) => clamp((a - 30) / 60) * 0.3 - 0.2 });
    add('trunk', trunkS(S), (q, n, v) => { const c = ch.inv(q), e = -13 + c[0] * -0.02 + (c[0] < -30 ? (c[0] + 30) * -0.12 : 0) + (c[0] > 16 ? (c[0] - 16) * 0.95 : 0); if (p.tn > 45 && abs(c[2]) > 15.5 + (c[0] < 0 ? c[0] * 0.05 : 0)) return abs(c[2]) < 17 + (c[0] < 0 ? c[0] * 0.05 : 0) && c[1] < e ? { R: HIDE, v: 0, i: 1 } : sk(q, n, v); if (c[1] < e - 1.2) return pl(q, n, v); if (c[1] < e + 0.4) return { R: HIDE, v: 0, i: 1 }; const rib = c[0] < -6 && c[0] > -44 && c[1] < 9 && c[1] > -12 ? (((c[0] + c[1] * 0.3) % 11 + 11) % 11 < 2.4 ? -0.1 : 0) : 0; return sk(q, n, v + rib); }, { eps: 0.9, cast: 0.1, selfSeam: 8 }); }
  // the neck: scales down its back, plates down its throat, a row of spines
  { const T = S.neck, n = T.length - 1, st = NECK / n, R = T.map((_, i) => nr(i / n) + (i > n * 0.55 ? p.sac * 5 * sin(((i / n - 0.55) / 0.45) * PI) : 0)), near = (q) => { let b = 0, m = 1e9; for (let i = 0; i < n; i++) { const d = V.sub(T[i + 1], T[i]), l = V.dot(d, d), t = clamp(V.dot(V.sub(q, T[i]), d) / l), e = V.len(V.sub(V.sub(q, T[i]), V.mul(d, t))); if (e < m) { m = e; b = i + t; } } return b; }, tan = (i) => V.unit(V.sub(T[min(n, i + 1)], T[max(0, i - 1)])), bk = (i) => S.nape[i];   // (its nape)
    const pl = plates(S, (q) => near(q) * st, () => 0, { L: 8.6, up: (a) => 0.24 + 0.72 * (a / NECK) });
    add('neck', tube(T, R, 3), (q, n0, v) => { const b = near(q), i = min(n - 1, floor(b)), u = bk(i), w = V.sub(q, T[i]), y = V.dot(w, u) / R[i]; if (y < (p.tn > 45 ? -0.7 : -0.36)) return pl(q, n0, v); if (y < (p.tn > 45 ? -0.6 : -0.24)) return { R: HIDE, v: 0, i: 1 }; return hide({ L: 11.5, w: 10, seed: 6, dv: 0.02, f: () => [200 - b * st, y * R[i] * 1.35 + 40] })(q, n0, v); }, { eps: 0.7, cast: 0.1 });
    const sp = []; for (let i = 1; i <= n - 1; i++) { const u = bk(i), d = tan(i), a = V.add(T[i], u, R[i] - 1.6), l = 6.5 + 3.5 * sin((i / n) * PI); sp.push(cone(V.add(a, d, 2.4), V.add(V.add(a, u, l), d, -5.4), 3, 0.4, 0)); } add('spineN', sp, plain(HORN, CHN, -0.02), { eps: 0.4 }); mk.throat = T[round(n * 0.7)]; }
  // the spines of its back, behind the saddle
  { const sp = []; for (let i = 0; i < 5; i++) { const t = i / 4, a = V.mix(ch.at(-36, 21), pel.at(-12, 15), t); sp.push(cone(a, V.add(V.add(a, ch.U, 9 - i * 0.8), ch.F, -6), 3.4, 0.4, 0)); } add('spineB', sp, plain(HORN, CHN, -0.02), { eps: 0.4 }); }
  // the head
  add('jaw', jawS(j), (q, n, v) => { const [a, b] = j.inv(q); return b < -6.4 && a < 20 ? { R: BELLY, v: v * 0.94 + 0.06, cuts: CB } : { R: HIDE, v: v + 0.02, cuts: CHD }; }, { eps: 0.6 });
  if (p.jaw > 3) { const mid = (a, b) => V.mix(h.at(a, -3 + b), j.at(a, -4 + b), 0.5), gp = p.jaw * 0.05; add('gullet', [cone(mid(4, 0), mid(17, 0), (2.4 + gp) * HS, (1 + gp * 0.6) * HS, 0)], (q, n, v) => (p.gl > 1.4 ? { R: FIRE, v: 0, i: 1, fix: 1 } : { R: MAW, v: 0, i: v > 0.5 ? 1 : 0, fix: 1 }), { noShadow: true });
    if (p.gl > 1.4) add('blaze', [ell(mid(8.6, 0.2), [4 * HS, (1.9 + gp * 0.8) * HS, 3 * HS], h, 0), cone(mid(9, 0.6 + gp * 0.4), mid(17.5, 1.4 + gp * 0.9), (1.5 + gp * 0.3) * HS, 0.4, 2), cone(mid(9, -0.8 - gp * 0.4), mid(15.5, -1.6 - gp * 0.6), (1.4 + gp * 0.3) * HS, 0.4, 2)], (q, n, v) => { const a = h.inv(q)[0]; return { R: FIRE, v: 0, i: n[2] > 0.72 && a < 11.5 ? 5 : n[2] > 0.5 ? 4 : 3, fix: 1 }; }, { noShadow: true, eps: 0.4 });
    if (p.jaw > 12) add('tongue', [cone(j.at(4, -3.4, 1), j.at(13, -3 + p.jaw * 0.03, 1), 2 * HS, 1.8 * HS, 0), cone(j.at(13, -3 + p.jaw * 0.03, 1), j.at(21, -2.6 + p.jaw * 0.06, 1), 1.8 * HS, 0.8 * HS, 1)], plain(MAW, [0.14, 0.3, 0.5, 0.72, 0.9], 0.02), { noShadow: true, eps: 0.5 });
    const up = [[27.5, -2.8, 2.1, 5.6], [23, -3.2, 2.5, 4], [18.6, -3, 3.1, 5], [14.6, -2.8, 3.8, 3.4], [11, -2.6, 4.4, 3]], lo = [[25.4, -4, 1.8, 4.8], [20.8, -4.4, 2.2, 3.2], [16.6, -4.6, 2.8, 4], [12.4, -4.6, 3.2, 2.8]], open = min(1, p.jaw / 14) * 0.6 + 0.4;
    add('teeth', [...up.flatMap(([a, b, r, l]) => [cone(h.at(a, b, r), h.at(a - 0.6, b - l * open, r), 0.95 * HS, 0.2, 0)]), ...lo.flatMap(([a, b, r, l]) => [cone(j.at(a, b, r), j.at(a + 0.2, b + l * open, r), 0.85 * HS, 0.2, 0)])], plain(BONE, [0.06, 0.14, 0.24, 0.36, 0.5, 0.66, 0.84], 0.2), { eps: 0.3, ao: 0.2 }); }
  add('skull', skullS(h), (q, n, v) => { const [a, b] = h.inv(q); if (b < -2.4 && a > 8) return { R: BELLY, v: v * 0.9 + 0.06, cuts: CB }; if (a > 24.4 && a > 24.4 + b * 0.5) return { R: HORN, v: v * 0.8 + 0.06, cuts: CHN }; { const c = h.inv(q)[2]; if (abs(a - 23.4) < 0.75 && abs(b - 1.5) < 0.5 && abs(c) > 1.4) return { R: HIDE, v: 0, i: 0, fix: 1 }; } return hide({ L: 9, w: 8, seed: 8, dv: 0.04, bare: 0.2, f: a < 1.5 && b > -5 ? () => [80 - a * HS, b * HS + 40] : null })(q, n, v); }, { eps: 0.6, selfSeam: 3 });
  // horns: the far one whole, the near one broken short and shod in iron; under each two lesser ones
  const HR = (nm, H2, dv) => add(nm, H2.O, (q, n, v) => { const t = V.len(V.sub(q, H2.Q[0])), r = (t / 4.6) % 1; if (p.tn > 45) { const b = r < 0.26 ? -0.16 : 0, x = n[0]; return { R: HORN, v: 0, i: max(1, (x > 0.42 ? 5 : x > -0.1 ? 4 : x > -0.6 ? 3 : 2) + (b ? -1 : 0)), fix: 1 }; } return { R: HORN, v: v + dv + (r < 0.3 ? -0.18 : 0.02), cuts: CHN }; }, { eps: 0.4 });
  const hf = hornS(h, [-1, 5.4, -4.4], 170, -2.5, 15, 3.7, -0.24), hn = hornS(h, [-1, 5.4, 4.6], 172, -2.4, 15, 3.8, 0.3, 6); HR('hornF', hf, -0.1); HR('hornN', hn, 0.04); add('shoe', [cone(V.mix(hn.Q[4], hn.Q[5], 0.3), V.mix(hn.Q[5], hn.Q[6], 0.9), 3.9 * HS, 3.6 * HS, 0)], (q, n, v) => { const t = V.len(V.sub(q, hn.Q[4])); return { R: IRON, v: v + 0.06 + glint(n, 16) * 0.3 - (t < 3.4 && t > 2 ? 0.2 : 0), cuts: CI }; }, { eps: 0.4 });
  for (const s of p.tn > 45 ? [1] : [-1, 1]) { HR('hornb' + s, hornS(h, [-3.6, 0.6, 6 * s], 172, 2, 5, 1.9, 0.3 * s), s < 0 ? -0.14 : 0); HR('hornc' + s, hornS(h, [-2.6, -4.4, 5.8 * s], 196, -3, 4, 1.6, 0.2 * s), s < 0 ? -0.14 : 0); }
  mk.head = h.at(8, 0, 0); mk.mouth = V.mix(h.at(27, -3), j.at(26, -4)); mk.eye = h.at(9.2, 2.9, 5.2); mk.breast = ch.at(10, -14); mk.back = ch.at(-10, 26); mk.hip = pel.at(0, 0);
  saddle(S, add, mk); return { S, G, mk };
}
// ---------------------------------------------------------------- the saddle nobody has dared to take off: a high war-seat of cracked leather studded in gilt, its girth, the stirrup
function saddle(S, add, mk) {
  const { ch, p } = S, at = (f, u, r = 0) => ch.at(f - 8, u, r), leather = (dv = 0) => (q, n, v) => ({ R: LEATH, v: v + dv + glint(n, 10) * 0.24, cuts: CL }), tilt = (a) => ({ F: V.add(V.mul(ch.F, cos(a * rad)), ch.U, sin(a * rad)), U: V.add(V.mul(ch.U, cos(a * rad)), ch.F, -sin(a * rad)), N: ch.N });
  add('flap', [box(at(-5, 17, 19.5), [15, 14, 2.4], tilt(0), 2, 0), box(at(-5, 17, -19.5), [15, 14, 2.4], tilt(0), 2, 0)], (q, n, v) => { const c = ch.inv(q), x = c[0] + 13, y = c[1] - 17, e = min(15 - abs(x), 14 - abs(y)); return e < 2 ? { R: GOLD, v: v * 0.7, cuts: CG } : { ...leather(-0.02)(q, n, v), d: e < 4 ? -1 : 0 }; }, { eps: 0.5 });
  { const o = at(-4, 16, 22), e = at(-4, 16, -22); add('boss', [box(o, [5.6, 5.6, 1.2], tilt(0), 5.4, 0), box(e, [5.6, 5.6, 1.2], tilt(0), 5.4, 0)], (q, n, v) => { const c = ch.inv(q), x = Math.round((c[0] + 12) * ZM), y = Math.round((16 - c[1]) * ZM), r = Math.hypot(x, y); if (r > 3.6) return { R: GOLD, v: v * 0.8, cuts: CG }; return y >= -2 && y <= 2 && (abs(x) === (y < 0 ? 2 : y < 2 ? 1 : 0)) ? { R: GOLD, v: 0, i: 6, fix: 1 } : { R: RED, v: 0, i: 2, fix: 1 }; }, { eps: 0.4 }); mk.boss = o; }
  add('seat', [cone(at(-16, 29), at(8, 28.6), 6, 5.6, 0), cone(at(-16, 27, 8), at(8, 27, 8), 6, 5.4, 4), cone(at(-16, 27, -8), at(8, 27, -8), 6, 5.4, 4)], leather(0.02), { eps: 0.6 });
  // the cantle: a high back, broken off at its far corner, bound in gilt; the pommel: a horn he held to
  { const fr = tilt(22), o = at(-23, 41); add('cantle', [box(o, [3, 14, 13], fr, 2.4, 0), cone(at(-18, 29), at(-21, 34), 6, 4, 3)], (q, n, v) => { const w = V.sub(q, o), y = V.dot(w, fr.U), z = V.dot(w, fr.N), e = min(14 - y, 13 - abs(z)); return e < 2.8 ? { R: GOLD, v: v * 0.82 + 0.04, cuts: CG } : leather(0.06)(q, n, v); }, { eps: 0.5, holes: [ell(V.add(V.add(o, fr.U, 15), fr.N, 15), [9, 7, 8], fr, 0)] });
    add('pommel', [cone(at(8, 29), at(13, 40), 6, 3.6, 0), cone(at(13, 40), at(17, 47), 3.6, 3, 2)], leather(0.04), { eps: 0.5 }); add('knob', [ell(at(17.4, 48.4), [4.6, 3.8, 4.6], ch, 0)], plain(GOLD, CG, 0.02, 0.3), { eps: 0.4 }); }
  const g = (a) => [cos(a * rad) * 27.5, sin(a * rad) * 33.5], GT = []; for (let a = 10; a >= -100; a -= 11) { const [r, u] = g(a); GT.push(at(-5, u - 1, r * 0.96)); } add('girth', tube(GT, GT.map(() => 3.2), 0), (q, n, v) => { const c = ch.inv(q); return { ...leather(0.04)(q, n, v), d: abs(((c[1] + 80) % 8) - 4) < 0.8 ? 1 : 0 }; }, { eps: 0.4 });
  const a = p.st * rad, o = at(-1, 14, 23), dn = [sin(a), cos(a), 0.05], e = V.add(o, dn, 26); add('strap', [cone(o, e, 1.7, 1.5, 0)], leather(0.08), { eps: 0.35 }); const X = [cos(a), -sin(a), 0], q = (x, y) => V.add(V.add(e, X, x), dn, y); add('iron', [cone(q(0, 0), q(-5, 6), 1.3, 1.3, 0), cone(q(0, 0), q(5, 6), 1.3, 1.3, 0), cone(q(-5, 6), q(-5.6, 11), 1.3, 1.3, 0), cone(q(5, 6), q(5.6, 11), 1.3, 1.3, 0), cone(q(-6, 11.4), q(6, 11.4), 1.7, 1.7, 0)], plain(IRON, CI, 0.12, 0.4), { eps: 0.35 }); mk.seat = at(-6, 34, 0);
}
const STEP = stepUp([HIDE, SKIN, HORN, IRON, LEATH, GOLD, RED, BELLY]), KEEP = new Set([FIRE[4], FIRE[5], FIRE[3]].map(num));
// looked at: turned about by tn, and from a little way off (ZM)
const about = (tn) => { const c = cos(tn * rad), n = sin(tn * rad); return { to: (q) => [q[0] * c - q[2] * n, q[1], q[0] * n + q[2] * c], from: (q) => [q[0] * c + q[2] * n, q[1], -q[0] * n + q[2] * c] }; };
const small = (T) => (q) => (q.t === 1 ? { ...q, a: V.mul(T.to(q.a), ZM), d: V.mul(T.to(q.d), ZM), l2: q.l2 * ZM * ZM, ra: q.ra * ZM, rb: q.rb * ZM, k: q.k * ZM, c: V.mul(T.to(q.c), ZM), R: q.R * ZM } : { ...q, c: V.mul(T.to(q.c), ZM), A: T.to(q.A), B: T.to(q.B), D: T.to(q.D), ra: q.ra * ZM, rb: q.rb * ZM, rc: q.rc * ZM, e: (q.e || 0) * ZM, k: q.k * ZM, R: q.R * ZM });
const FORE = /^(neck|spineN|jaw|gullet|blaze|tongue|teeth|skull|horn|shoe|fist|hook|arm|trunk)/, CROWN = 58, SILL = 26;
export function paint(p) {
  const T = about(p.tn), sml = small(T), { S, G, mk } = build(p), GG = p.only === 'F' ? G.filter((g) => FORE.test(g.name)) : p.only === 'B' ? G.filter((g) => !/^(fist|hook)/.test(g.name)) : G, Q = new Pic().cast(GG.map((g) => ({ ...g, solids: g.solids.map(sml), holes: g.holes && g.holes.map(sml), mat: (q, n, v) => g.mat(T.from(V.mul(q, 1 / ZM)), n, v) })));
  const WB = p.only === 'F' ? [] : [...wing(Q, S, S.gF, 1, T), ...wing(Q, S, S.gN, 0, T), ...cloth(Q, S, p, T)];
  Q.shade(); for (const w of WB) w.flat(); Q.tidy(2).seams(1.8); soften(Q); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP);
  if (p.lid !== null && p.only !== 'B') for (const s of [1, -1]) eye(L, Q, S, p, T, s); F.finish(); settle(L, KEEP); crumbs(L, 30); if (!p.free || p.cut) clipBelow(L, OY + 1); if (p.only === 'B') for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = y * W + x, g = Q.g[k] || Q.g[k - 1] || Q.g[k + 1] || Q.g[k - W] || Q.g[k + W]; if (y > OY - SILL || (g && y < OY - CROWN - 1 && FORE.test(Q.groups[g].name))) L.d[k] = 0; } if (p.only === 'F') for (let y = OY - CROWN; y < H; y++) for (let x = 0; x < W; x++) { const k = y * W + x, g = Q.g[k] || Q.g[k - 1] || Q.g[k + 1] || Q.g[k - W] || Q.g[k + W]; if (!g || !/^(fist|hook)/.test(Q.groups[g].name)) L.d[k] = 0; }
  if (p.sm) for (const [pts, w, from, over] of p.sm) swoosh(L, pts, w, from, over && ((k) => !Q.g[k] || !/^(fistN|hookN|skull|horn|jaw|teeth)/.test(Q.groups[Q.g[k]].name)));
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) { const w = T.to(q); at[k] = [round(w[0] * ZM), round(w[1] * ZM)]; }; return { layers: { body: L }, at };
}
// where one part of its own hide stands before another the line between them is a deep green, not ink: it is one beast, and not a doll in pieces
function soften(Q) { for (let k = 0; k < Q.g.length; k++) if (Q.g[k] && Q.R[k] === HIDE && Q.i[k] === 0 && Q.v[k] > 0.2) { Q.i[k] = Q.v[k] > 0.62 ? 3 : Q.v[k] > 0.4 ? 2 : 1; } }
// the saddle-cloth: blood red, a gilt border gone to threads, its hem torn
function cloth(Q, S, p, T) { const out = []; if (!p.rag) return out; for (const s of [1, 0]) { const g = grid(p.rag[s]), M = 4, col = g.map((c) => Array.from({ length: (NV - 1) * M + 1 }, (_, b) => crv(c, b / M))), D = Array.from({ length: (NU - 1) * M + 1 }, (_, a) => col[0].map((_, b) => V.mul(T.to(crv(col.map((c) => c[b]), a / M)), ZM)));
  out.push(sheet(Q, 'rag' + s, D, (z, v, n) => { const f = sin(z.u * 21 + z.v * 2.2 + sin(z.v * 4) * 0.8), low = z.v > 0.86, line = z.v > 0.76 && z.v < 0.82; if ((low && z.v > 0.93) || line || z.u < 0.05 || z.u > 0.95) return { R: GOLD, v: v * 0.66 + (f > 0 ? 0.06 : -0.08) - (s ? 0.18 : 0), cuts: CG }; return { R: RED, v: v * 0.86 + (f > 0.55 ? 0.14 : f < -0.45 ? -0.2 : 0) - (s ? 0.2 : 0) + 0.02, cuts: [0.12, 0.3, 0.52, 0.76, 1.1] }; }, { ...DIM, selfSeam: 4, ao: 0, cast: 0, cut: (u, v) => v > 0.9 + 0.1 * abs(sin(u * PI * 5)) || (v > 0.55 && abs(u - 0.34) < 0.05 * (v - 0.55) * 4) })); } return out; }
// the way a beak, a hook or a barb has come: a thin blade of light, fullest three parts along, laid only where there is nothing else
function swoosh(L, pts, w, from = 0.2, over = null) { const A = pts.map((q) => [q[0] * ZM, q[1] * ZM]), n = 240, P2 = Array.from({ length: n + 1 }, (_, i) => crv(A, (i / n) * (A.length - 1))), T = new Map(), R = [BONE[4], BONE[6], BONE[7]]; for (let i = 0; i <= n; i++) { const t = i / n; if (t < from) continue; const u = (t - from) / (1 - from), r = max(over ? 0.6 : 0, w * 0.5 * u ** (over ? 0.5 : 0.8) * min(1, (1 - u) * 5 + 0.2)), [x, h] = P2[i]; for (let b = -ceil(r); b <= r; b++) for (let a = -ceil(r); a <= r; a++) if (a * a + b * b <= r * r) { const X = round(x + a) + OX, Y = round(-h + b) + OY; if (X > 0 && Y > 0 && X < W && Y < H) T.set(Y * W + X, num(u > 0.7 ? R[2] : u > 0.36 ? R[1] : R[0])); } } for (const [k, c] of T) if (!(L.d[k] >>> 24) || (over && over(k))) L.d[k] = c; }
// the eye: an ember in a dark socket under the brow, a slit in it
// (either of them, where the eye that looks can see it: and turned the way the head is)
function eye(L, Q, S, p, T, s) { const h = S.head, n = T.to(h.N)[2] * s, f = T.to(h.F)[0], q = V.mul(T.to(h.at(9.4, 1.9, 5 * s)), ZM); if (n < 0.12) return; const m = f < 0 ? -1 : 1, thin = n < 0.6, cx = round(q[0]) + OX, cy = round(q[1]) + OY, put = (x, y, c) => { if (thin && (x < -2 || x > 2)) return; const k = (cy + y) * W + cx + x * m; if (Q.g[k] && Q.z[k] < q[2] + 7) L.d[k] = num(c); };
  for (const [y, a, b] of [[-2, -4, 2], [-1, -4, 4], [0, -3, 4], [1, -2, 3]]) for (let x = a; x <= b; x++) put(x, y, HIDE[y < 0 ? 0 : 1]);
  if (p.lid > 0.6) { for (const [x, y, c] of [[-2, 0, 2], [-1, 0, 3], [0, 0, 4], [2, 0, 4], [3, 0, 3], [-1, 1, 1], [0, 1, 3], [1, 1, 3], [2, 1, 2], [-2, -1, 2], [-1, -1, 3]]) put(x, y, FIRE[c]); put(1, 0, INKN); } else if (p.lid > 0.1) for (const [x, c] of [[-1, 1], [0, 3], [1, 3], [2, 2]]) put(x, 0, FIRE[c]); }
void Img; void box; void PH; void FG; void WOOD; void RED; void atan2;
