// The Hollow Abbess, made again: the figure (tools/art/bosses/chapel.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO SHE IS: the last abbess of the Royal Chapel, who turned it to Velscour's worship and emptied herself to make room. So there is
// nobody in the habit. It is a BELL: a roped waist, and from it a great black skirt in organ pipes out to a hem worn to tatters that hangs
// a hand off the floor. A black veil over white linen that goes close round a porcelain face, seven gold pins along the edge of it for a
// crown; the face has its eyes shut, and was broken once and mended in gold; a round cape on her shoulders with his seal on it; his stole
// down the front of her, gold on blood red; beads on a rope; porcelain hands afloat an inch out of the mouths of the sleeves; a gilt
// crozier with a bell in its crook.
// HOLLOW (half her life): the face has gone to pieces along its gold. In the linen there is a violet dark, and a bronze bell on a cord in
// it; the front of the habit has fallen open like a curtain, and there is nothing behind the curtain.
//
// HOW SHE IS MADE: solid masses on a skeleton (_solid.mjs). The skirt is a shell of ribs hung on four rings, with a hole down the middle of
// it, so that wherever it opens it is seen to be empty. The rings, the veil, the stole, the sleeves, the beads and the bells
// take their hang from p.ck, which _abbess_cloth.mjs works out, a tick at a time, from what she does. None of it is keyed.
//
// Space: x right, y down, z toward the eye; y = 0 is where her hem hangs at rest (the floor is HOVER under it); she faces +x.
import { C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, dist, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
import { bonehand, crescent } from './_warden.mjs';
import { veeAt } from '../heraldry.mjs';

export const W = 760, H = 560, OX = 360, OY = 420;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, atan2 } = Math;
const B1 = PAL.BOSSES_1, E = PAL.ENV;
export const WOOL = [...B1.habit, B1.wimple[1]], LINEN = ['#24243a', ...B1.wimple].map((c, i) => (i ? c : B1.habit[3])), PORC = B1.porcelain, DARK = B1.hollow, GOLD = E.gold, BRONZE = E.bronze, STOLE = E.carpet, IRON = [...E.iron, PAL.HERO.steel[3]], BEAD = E.hall, FIRE = E.flame;
const CW = [0.16, 0.3, 0.43, 0.57, 0.71, 0.86], CL = [0.08, 0.22, 0.4, 0.6, 0.8], CP = [0.1, 0.26, 0.46, 0.7], CG = [0.12, 0.28, 0.46, 0.66, 0.88], CB = [0.1, 0.22, 0.36, 0.52, 0.7, 0.88], CS = [0.12, 0.28, 0.48, 0.7, 0.9], CI = [0.15, 0.36, 0.57, 0.76, 0.89, 0.975], CH = [0.2, 0.38, 0.56, 0.74, 0.9];
export const HOVER = 14, SKIRT = 80, LEV = [0, 0.3, 0.64, 1], RING = [10.5, 19.5, 26, 39], NR = 22, VEIL = 5, VL = 92;

// ---------------------------------------------------------------- the pose
// hip [x, height] (the hem's rest is 0); yaw, lean, bend, twist; hy hd hr the head's turn, dip and roll
// the crozier: S a point of its haft [x, height, z], sa which way its crook points (90 up), cs that way swung to the eye, ct turned round its own
// length; gN, gF: how far up the haft from S a hand holds it; else free: hN, hF [x, height, z], pN dN a palm and a hand's own way, cN cF how far shut
// len: the skirt's length; under: how far one sees up into it; slit: how far the front of it is open; shut: how far the veil is drawn down before her face
// hollow 0 1; crack 0 to 1; flame: a votive over her palm; ck: what hangs (see _abbess_cloth.mjs)
export const REST = { r: [[0, 0, 0, 1, 0], [0, 0, 0, 1, 0], [0, 0, 0, 1, 0]], v: Array.from({ length: VEIL }, () => [0, 0, 0]), st: [0, 0, 0], sl: [0, 0], bd: [0, 0], cb: 0, bl: 0, ph: 0 };
export const BASE = { nh: 0, hip: [-4, 80], yaw: 34, lean: 1, bend: 3, twist: 0, hy: 14, hd: 6, hr: 0, S: [50, 84, -12], sa: 88, cs: 0, ct: 0, cro: 1, gN: null, gF: 12, hN: [10, 78, 37], hF: null, pN: [-0.3, -0.6, -0.8], dN: [0.9, -0.5, 0.2], pF: null, dF: null, cN: 0.3, cF: 1, eN: [-0.7, -0.8, 0.5], eF: [-0.2, -0.9, -0.5], len: 1, under: 0, slit: 0, shut: 0, hollow: 0, crack: 0, mask: 1, bell: 1, tk: 1, breath: 0, ck: REST };
export const P = (o) => ({ ...BASE, ...o });
const UPA = 27, FOA = 26;
export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean * 0.5), ch = frameOf(pel.at(0, 5, 0), p.yaw + p.twist, p.lean + p.bend * 0.6), T = 41 * p.tk, hd = frameOf(ch.at(2, T + 19 * min(1, 0.3 + 0.7 * p.tk), 0), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd, [0, 0, 0], p.hr);
  const a = p.sa * rad, s = p.cs * rad, u = [cos(a) * cos(s), -sin(a), cos(a) * sin(s)], O = [p.S[0], -p.S[1], p.S[2]], on = (t) => V.add(O, u, t);
  let n = V.add([0, 0, 1], u, -u[2]); if (V.len(n) < 0.1) n = [0, 1, 0]; n = V.unit(n); const m = V.unit(V.cross(n, u)), c = p.ct * rad, cE = V.add(V.mul(m, cos(c)), n, sin(c)), cN = V.unit(V.cross(u, cE));
  const sN = ch.at(0, 36 * p.tk, 16.5), sF = ch.at(0, 36 * p.tk, -16.5), arm = (top, w, e) => { const k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: w, d: V.unit(V.sub(w, k.mid)), end: k.end }; }, hw = (h) => [h[0], -h[1], h[2]];
  const oN = p.cro && p.gN !== null && p.gN !== undefined ? on(p.gN) : null, oF = p.cro && p.gF !== null && p.gF !== undefined ? on(p.gF) : null;
  return { p, pel, ch, hd, T, u, cE, cN, O, on, sN, sF, arm, oN, oF, aN: arm(sN, oN || hw(p.hN || [30, 80, 34]), p.eN), aF: arm(sF, oF || hw(p.hF || [30, 80, -24]), p.eF) };
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
export const plain = (R, cuts, dv = 0, sp = 0) => (q, n, v) => ({ R, v: v + dv + (sp ? glint(n, 18) * sp : 0), cuts });
export const gilt = (dv = 0) => (q, n, v) => ({ R: GOLD, v: v * 0.84 + dv + glint(n, 14) * 0.36, cuts: CG });
export const wool = (dv = 0, sd = 1, worn = 0.12) => (q, n, v) => ({ R: WOOL, v: v * 1.04 + dv + 0.03 + (noise(q[0] * 0.05 + q[2] * 0.05, q[1] * 0.035, sd) - 0.5) * worn, cuts: CW });
const linen = (dv = 0) => (q, n, v) => ({ R: LINEN, v: v * 0.92 + dv + 0.16, cuts: CL }), dark = (i) => () => ({ R: DARK, v: 0, i, fix: 1 });
const nearest = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; }, nearestO = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = V.len(V.sub(q, c.o)); if (d < b) { b = d; w = c; } } return w; }, along = (c, q) => V.dot(V.sub(q, c.a), c.d) / c.l2;
export const ringOf = (o, A, B, r, w, n = 18, r2 = r) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r2 * sin(g)); return cone(q(a), q(b), w, w, 0); });

// ---------------------------------------------------------------- the skirt: ribs on four rings, and a hole down the middle
// where each ring is, how wide, how far wound round; and a point on it at angle g (0: before her)
export function rings(S) {
  const { p, pel } = S, F = [cos(p.yaw * rad), 0, sin(p.yaw * rad)], R = [-F[2], 0, F[0]], O = pel.at(0, 5), k = p.ck, L = SKIRT * p.len + 5;
  const C0 = [0, 1, 2, 3].map((j) => { const q = j ? k.r[j - 1] : [0, 0, 0, 1, 0]; return [O[0] + q[0], O[1] + LEV[j] * L + q[4], O[2] + q[1]]; }), wide = (j) => RING[j] * (j ? k.r[j - 1][3] * (1 + max(0, 1 - p.len) * 0.16 * j) : 1), turn = (j) => (j ? k.r[j - 1][2] * rad : 0);
  const at = (j, g, out = 0) => { const a = g + turn(j), f = cos(a), s = sin(a), r = wide(j) + out, z = F[2] * f * r + R[2] * s * r; return [C0[j][0] + (F[0] * f + R[0] * s) * r, C0[j][1] - (j ? p.under * z * (j / 3) : 0), C0[j][2] + z]; };
  return { F, R, C: C0, wide, turn, at, L, O };
}
const tooth = (g) => { const n = 26, x = ((g / (2 * PI)) * n + 260) % n, i = floor(x), t = x - i, a = 3 + 10 * hash(i, 7) ** 1.5, b = 3 + 10 * hash((i + 1) % n, 7) ** 1.5, c = 1.5 * hash(i, 9); return t < 0.5 ? lerp(a, c, t * 2) : lerp(c, b, t * 2 - 1); };
function skirt(S, add) {
  const p = S.p, G = rings(S), { C: Q, at, F, R } = G, T = [], sl = p.slit * 0.95, ang = (i) => (i / NR) * 2 * PI, pin = (i) => (i % 2 ? 5.4 : 0);
  S.G = G;
  for (let i = 0; i < NR; i++) { let g = ang(i); const w = ((g + PI) % (2 * PI)) - PI; for (let j = 0; j < 3; j++) { const o = (jj) => { const k = jj / 3, s = sl * k ** 0.7, a = p.slit && abs(w) < 1.7 ? (w >= 0 ? s + (w * (1.7 - s)) / 1.7 : -s + (w * (1.7 - s)) / 1.7) : g; return at(jj, a, -pin(i) * k - 5 - k * 1.5); }, c = cone(o(j), o(j + 1), 4.2 + j * 0.7, 4.9 + j * 0.7, 3.4); c.i = i; c.j = j; T.push(c); } if (i % NR === 0 && p.slit) { for (let j = 0; j < 3; j++) { const o = (jj) => { const k = jj / 3; return at(jj, -sl * k ** 0.7 - 0.02, -5 - k * 1.5); }, c = cone(o(j), o(j + 1), 5 + j * 0.6, 5.6 + j * 0.6, 4.5); c.i = NR; c.j = j; T.push(c); } } }
  const mid = (y) => { for (let j = 0; j < 3; j++) if (y < Q[j + 1][1] || j === 2) { const t = clamp((y - Q[j][1]) / max(1, Q[j + 1][1] - Q[j][1]), 0, 1.4), tn = lerp(G.turn(j), G.turn(j + 1), t); return [lerp(Q[j][0], Q[j + 1][0], t), lerp(Q[j][2], Q[j + 1][2], t), tn, j + t]; } };
  const hole = (d) => { const c = [0, 1, 2, 3].map((j) => max(1, G.wide(j) - 11 - (j ? 0 : 3) - d)); return [0, 1, 2].map((j) => cone(Q[j], j === 2 ? V.add(Q[3], V.sub(Q[3], Q[2]), 0.3) : Q[j + 1], c[j], c[j + 1] + (j === 2 ? 1.5 : 0), 0)); };
  const loc = (q) => { const m = mid(q[1]), z = [q[0] - m[0], 0, q[2] - m[1]], f = V.dot(z, F), r = V.dot(z, R); return { z, g: atan2(r, f) - m[2], t: m[3] / 3, m: hypot(f, r) }; };
  const w = wool(0, 3, 0.07), hem = (q, l) => Q[3][1] - p.under * (q[2] - Q[3][2]) - q[1];   // how far over the hem's lowest
  add('skirt', T, (q, n, v) => { const l = loc(q), z = V.unit(l.z), e = hem(q, l); if (V.dot(n, z) < -0.05) { const t = l.t; return { R: DARK, v: clamp(0.1 + 0.95 * (t - 0.42) + 0.2 * v), cuts: CH }; }
    const c = nearest(T, q), o = w(q, n, v - (c.i % 2 ? 0.16 : -0.02)); const x = ((l.g * NR) / PI + 400) % 4; if (c.i % 2 === 0 && ((e > 15 && e < 17.2) || (e > 18.4 && abs(x - 2) + abs(e - 21) * 0.5 < 1.3)) && hash(c.i, 4) > 0.16) return { ...gilt(-0.12)(q, n, v), d: -1 }; return o; }, { holes: hole(0), selfSeam: 3.4, through: 1, keep: (x, y, z) => { const q = [x, y, z], l = loc(q); return hem(q, l) > tooth(l.g) * (p.len < 0.4 ? 0.3 : 1) - 5; } });
  // up inside it, when one sees up inside it: the lining, drawn in folds to the dark at the waist
  if (p.under > 0.1) { const c = V.add(Q[3], [0, -7, 0]), N = V.unit([0, -p.under, 1]), r = G.wide(3) - 7, rz = V.len([0, p.under, 1]) * r; add('lining', [ell(c, [r, 1.6, rz], { F: [1, 0, 0], U: V.cross(N, [1, 0, 0]), N }, 0)], (q) => { const x = (q[0] - c[0]) / r, z = (q[2] - c[2]) / r, m = hypot(x, z), g = atan2(z, x), f = ((g * 7) / PI + 14.3) % 1; return { R: DARK, v: 0, i: m < 0.34 ? 0 : m < 0.6 ? 1 : f < 0.42 ? 1 : m > 0.84 ? 3 : 2, fix: 1 }; }, { noShadow: true }); }
}
// his stole: two tails of it, down from her neck over the bib and the front of the skirt; gold along the edges, a fringe, and the V
const V7 = veeAt(7, 0, 0);
function stole(S, add) {
  const { ch, p } = S, G = S.G, k = p.ck.st, dx = [0, k[0] * 0.3, k[0] * 0.7, k[0]];
  for (const s of [-1, 1]) { const x0 = s * 6.4, lift = (j, g) => { const q = G.at(j, g, 3 - (j === 3 ? 1 : 0)); return q; }, g0 = s * (0.42 + p.slit * 0.42), PT = [[ch.at(5, 43 * p.tk, s * 7.5), 3.6], [ch.at(14, 28 * p.tk, s * 6.8), 4], [ch.at(11.6, 8, s * 6), 4], [V.add(lift(1, g0 * 0.86), [dx[1], 0, 0]), 4.4], [V.add(lift(2, g0 * 0.8), [dx[2], 0, 0]), 4.8], [V.add(V.mix(lift(2, g0 * 0.76), lift(3, g0 * 0.72), 0.62), [dx[3], -abs(dx[3]) * 0.16, 0]), 5.2]]; void x0;
    const T = [], tip = []; let run = 0; for (let i = 0; i < PT.length - 1; i++) { const [a, wa] = PT[i], [b, wb] = PT[i + 1], l = V.len(V.sub(b, a)); for (let m = -2; m <= 2; m++) { const c = cone(V.add(a, G.R, m * 0.5 * wa * 0.94), V.add(b, G.R, m * 0.5 * wb * 0.94), 1.5, 1.6, 1); c.m = m; c.t0 = run; c.l = l; T.push(c); } run += l; }
    const E0 = PT[5][0], way = V.unit(V.sub(E0, PT[4][0])), end = run, tail = V.unit([way[0] * 0.7, 1, way[2] * 0.5]);
    add('stole' + s, T, (q, n, v) => { const c = nearest(T, q), t = c.t0 + clamp(along(c, q)) * c.l, x = V.dot(V.sub(q, V.mix(c.a, V.add(c.a, c.d), clamp(along(c, q)))), G.R) + c.m * 2.35, X = abs(x), e = end - t; if (X > 4.4) return { ...gilt(-0.02)(q, n, v), d: -1 }; const y = floor(18 - e); if (e < 18.5 && e > 7 && V7(floor(x + 0.5), y)) return { R: GOLD, v: 0, i: x < 0 ? 4 : 3, fix: 1 }; if (abs(e - 3.4) < 1 || abs(e - 21.5) < 0.8) return { ...gilt(0)(q, n, v), d: -1 }; return { R: STOLE, v: v * 0.82 + 0.05 + (s < 0 ? -0.06 : 0), cuts: CS }; }, { selfSeam: 3, eps: 0.5, keep: (x, y, z) => ch.inv([x, y, z])[1] < 32 * p.tk || p.tk < 0.7 });
    for (let i = -2; i <= 2; i++) tip.push(cone(V.add(E0, G.R, i * 2.1), V.add(V.add(E0, G.R, i * 2.3), tail, 6.5), 1.1, 0.8, 0)); add('fringe' + s, tip, gilt(-0.02), { eps: 0.3, selfSeam: 0.8 }); }
}

// ---------------------------------------------------------------- the trunk, the rope about it, the beads on the rope, the bib
function trunk(S, add) {
  const { ch, pel, p } = S, b = p.breath * 0.6, k = p.tk, w = wool(0.02, 5, 0.1); if (p.gone) return;
  add('trunk', [ell(ch.at(-1, 26 * k), [12 + b, 19 * k, 16 + b], ch, 0), cone(ch.at(0, 14 * k), pel.at(0, 2), 12, 10, 7), ell(ch.at(0, 38 * k), [9, 7, 17], ch, 6)], (q, n, v) => w(q, n, v));
  const r0 = pel.at(0, 7), tw = (q) => { const e = V.sub(q, r0), g = atan2(V.dot(e, pel.N), V.dot(e, pel.F)); return ((g * 5 + V.dot(e, pel.U) * 0.9 + 60) % 1.6) < 0.5; };
  add('rope', [...ringOf(r0, pel.F, pel.N, 11.6, 2.3, 18, 12.6), ...ringOf(V.add(r0, pel.U, 3.6), pel.F, pel.N, 11.6, 2, 18, 12.6)], (q, n, v) => ({ ...linen(-0.06)(q, n, v), d: tw(q) ? -1 : 0 }), { eps: 0.4, selfSeam: 1 });
  // the beads: from the rope on her near side, down the skirt, a little bell at the foot of them
  const d = p.ck.bd, a0 = V.add(pel.at(5, 6), pel.N, 12.4), B = [], n = 12; let q = a0, e = null; for (let i = 0; i < n; i++) { const t = (i + 1) / n, g = clamp((d[0] * (0.4 + 0.6 * t) + d[1] * t * t) * 0.02, -1.2, 1.2), way = V.unit([sin(g), cos(g), 0.3 * (1 - t) + 0.12]); q = V.add(q, way, 4.6); B.push(ell(q, i % 4 === 3 ? [2.9, 2.9, 2.9] : [2.1, 2.1, 2.1], pel, 0)); B[B.length - 1].i = i; e = way; }
  add('beads', B, (z, m, v) => { const i = nearest(B, z).i; return i % 4 === 3 ? gilt(0.04)(z, m, v) : { R: BEAD, v: v * 0.9 + 0.1 + glint(m, 12) * 0.3, cuts: [0.14, 0.26, 0.38, 0.5, 0.64, 0.8, 0.94] }; }, { eps: 0.35, selfSeam: 0.8 }); smallbell(add, V.add(q, e, 2), e, 1, 'bead');
  // the collar of the habit, a round cape of the same wool over the breast and shoulders, its hem worked in gold, and his seal hung on it
  const bb = ell(ch.at(-0.5, 28 * k), [19.4 + b, 17.4, 21 + b], ch, 0), cw0 = wool(-0.03, 5, 0.1), cw = (q, n, v) => { const [f, u, r] = ch.inv(q), g = atan2(r, 52 * k - u); void f; return { ...cw0(q, n, v - (abs(((g * 3.6 + 40.5) % 1) - 0.5) < 0.16 ? 0.16 : 0)) }; }, wide = (q) => { const [f, u, r] = ch.inv(q); void f; return hypot(r / 19.5, (u - 34.5 * k) / 17.5); };
  add('bib', [bb], (q, n, v) => { const [f, u, r] = ch.inv(q), m = wide(q); void f; if (m > 0.8) return m < 0.85 ? { ...cw(q, n, v), d: -2 } : m > 0.96 ? { ...cw(q, n, v), d: -1 } : { ...gilt(0.02)(q, n, v), d: ((atan2(r, 41 * k - u) * 9 + 30) % 1) < 0.3 ? -1 : 0 }; return cw(q, n, v); }, { keep: (x, y, z) => { const q = [x, y, z], [f, u] = ch.inv(q); return wide(q) < 1 && u > 13 * k && f > -12; }, eps: 0.6 });
  { const o = ch.at(18.8 + b, 23.5 * k, 0); add('seal', [ell(o, [2.2, 5.8, 5.8], ch, 0)], (q, n, v) => (V7(floor(q[0] - o[0] + 0.5), floor(q[1] - o[1] + 4)) ? { R: STOLE, v: 0, i: 2, fix: 1 } : gilt(0.1)(q, n, v)), { eps: 0.3 }); }
}
export function smallbell(add, O, d, k = 1, nm = '', R = GOLD) { const x = V.unit(V.cross(d, [0.1, 0.1, 1])), z = V.cross(d, x), fr = { F: x, U: V.mul(d, -1), N: z }; add('sb' + nm, [ell(O, [1.6 * k, 1.8 * k, 1.6 * k], fr, 0), cone(V.add(O, d, 2.4 * k), V.add(O, d, 6.4 * k), 2.2 * k, 3.3 * k, 1), ell(V.add(O, d, 7.4 * k), [4.6 * k, 1.5 * k, 4.6 * k], fr, 1.5), ell(V.add(O, d, 9.6 * k), [1.4 * k, 1.6 * k, 1.4 * k], fr, 0)], R === GOLD ? gilt(0.04) : (q, n, v) => ({ R, v: v * 0.86 + glint(n, 14) * 0.34, cuts: CB }), { eps: 0.35 }); }

// ---------------------------------------------------------------- the veil down her back
function veil(S, add) {
  const { hd, ch, p } = S, k = p.ck.v, T = [], n = 9, out = V.unit(V.mul([cos(p.yaw * rad), 0, sin(p.yaw * rad)], -1)), side = [-out[2], 0, out[0]]; if (p.gone) return;
  const N0 = (m) => { const s = (m - (n - 1) / 2) / ((n - 1) / 2); return s; }, node = (m, j) => { const s = N0(m); if (j === 0) return hd.at(-9 + 3 * abs(s), 11 - 6 * abs(s), s * 10); const t = j / VEIL, q = k[j - 1], sh = ch.at(-13 + 5 * abs(s) - 3 * t, 30 * p.tk - t * (VL - 24), s * (17 + 7 * t)), fold = (m % 2 ? 1 : -1) * 2.2 * t; return [sh[0] + q[0] + out[0] * (fold + 5 * t), max(-300, ch.at(-10, 40 * p.tk)[1] + t * VL - 16 + q[1] - 3 * abs(s)), sh[2] + q[2] + out[2] * (fold + 5 * t) + side[2] * 0]; };
  for (let m = 0; m < n; m++) for (let j = 0; j < VEIL; j++) { const c = cone(node(m, j), node(m, j + 1), j ? 3 : 3.4, 3.1, 3.6); c.m = m; c.j = j; T.push(c); }
  const w = wool(-0.05, 9, 0.12); add('veil', T, (q, nn, v) => { const c = nearest(T, q), t = (c.j + clamp(along(c, q))) / VEIL, inn = V.dot(nn, out) < -0.35 && t > 0.3; if ((c.m === 0 || c.m === n - 1) && t > 0.2 && V.dot(nn, side) * (c.m ? 1 : -1) > 0.5) return { ...gilt(-0.12)(q, nn, v), d: -1 }; if (inn) return { R: DARK, v: v * 0.5 + 0.12, cuts: CH }; if (t > 0.955) return { ...gilt(-0.14)(q, nn, v), d: -1 }; return { ...w(q, nn, v), d: c.m % 2 ? -1 : 0 }; }, { selfSeam: 4 });
}

// ---------------------------------------------------------------- the sleeves, and a hand's breadth out of each a hand with nothing between
function arms(S, a, far, add, c, D, N) {
  const p = S.p, nm = far ? 'F' : 'N', dv = far ? -0.07 : 0.03, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, mouth = V.add(a.wr, d2, -5.5), back = V.len(V.sub(mouth, a.el)), w = wool(dv, far ? 6 : 7, 0.1), bs = V.unit(V.sub(d1, V.mul(d2, 0.999))), lag = p.ck.sl[far ? 1 : 0];
  add('sleeve' + nm, [ell(a.top, [9, 9, 8.6], S.ch, 0), cone(V.add(a.top, d1, 2), a.el, 8.6, 7.8, 4), cone(a.el, mouth, 7.8, 11.4, 4)], (q, n, v) => { const e = V.sub(q, a.el), t = V.dot(e, d2), s = V.dot(e, bs), z = t - s * 0.8; if (V.dot(n, d2) > 0.3 && t > back - 3 && V.len(V.sub(V.sub(q, a.el), V.mul(d2, t))) < 9.6) return { R: DARK, v: 0.3 * v + 0.05, cuts: CH }; if (t > back - 2.6) return { ...gilt(-0.06)(q, n, v), d: -1 }; return { ...w(q, n, v), d: [-5, 4, 13].some((j) => abs(z - j) < 0.9 && s < 4) && abs(t) < 22 ? -1 : 0 }; }, { holes: [cone(V.add(a.el, d2, back * 0.5), V.add(mouth, d2, 7), 2, 10.4, 0)], keep: (x, y, z) => V.dot(V.sub([x, y, z], a.el), d2) < back + 0.6 });
  // the cuff's long under side, that hangs off the mouth
  const fall = V.unit([-lag * 0.03, 1, 0.1]), sx = V.unit(V.cross(d2, abs(d2[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), up = clamp(abs(d2[1])), L = 25 - 13 * up, T = []; for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const x = lerp(back * 0.35, back - 0.5, i / 5), o = V.add(V.add(a.el, d2, x), sx, s * 6), l = L * (0.35 + 0.65 * (i / 5)), e = V.add(V.add(o, fall, l + 5), sx, s * -3.4); const cc = cone(V.add(o, fall, 5), e, 3.8, 2.6, 5); cc.i = i; cc.s = s; T.push(cc); }
  add('cuff' + nm, T, (q, n, v) => { const x = V.dot(V.sub(q, a.el), d2), c2 = nearest(T, q), t = along(c2, q); if (V.dot(n, d2) > 0.55 && x > back - 3) return { R: DARK, v: v * 0.4 + 0.1, cuts: CH }; if (t > 0.94 || x > back + 1.4) return { ...gilt(-0.08)(q, n, v), d: -1 }; return { ...w(q, n, v), d: c2.i % 2 ? -1 : 0 }; }, { selfSeam: 3 });
  const skin = (q, n, v) => { const e = V.sub(q, a.wr), t = V.dot(e, D); if (abs(t - 7.4 - 1.4 * sin(V.dot(e, N) * 1.2 + e[2] * 0.6)) < 0.62) return { R: GOLD, v: 0, i: 3, fix: 1 }; return { R: PORC, v: v * 0.86 + 0.14 + (far ? -0.08 : 0), cuts: CP }; };
  if (!p.nh) add('hand' + nm, bonehand(a.wr, D, N, c, 1.14, 1.3), skin, { eps: 0.4, selfSeam: 0.9, ao: 0.62 });
}

// ---------------------------------------------------------------- the head: the linen, the veil and its pins, and what is or is not between them
function head(S, add, mk) {
  const h = S.hd, p = S.p, a = (f, u, r = 0) => h.at(f, u, r), l = linen(0.04), WV = wool(-0.04, 9, 0.1); if (p.gone) return;
  add('coif', [ell(a(-2.6, 3), p.hollow ? [14.6, 17.4, 16] : [14.4, 16.4, 14.8], h, 0), cone(a(-1, -6), S.ch.at(1, S.T - 1), 10.5, 11.5, 5)], (q, n, v) => { const [f, u, r] = h.inv(q); const fold = abs(u + 7 - 0.3 * f + 0.02 * r * r) < 0.7 || abs(u + 11.5 - 0.34 * f + 0.02 * r * r) < 0.7; if (f < (p.hollow ? -1.5 : 0.5) - 0.12 * (u + 6) && u > -15) return WV(q, n, v);   // the black of her veil, close over the white
    const c = l(q, n, v); return { ...c, v: max(c.v, 0.3) + (u < -12 ? -0.12 : 0.06), d: fold ? -1 : 0 }; }, { holes: [ell(a(10, p.hollow ? -2 : 0), p.hollow ? [17, 18.4, 14.4] : [12, 15, 12.4], h, 0)], selfSeam: 4 });
  const RM = []; for (let i = 0; i < 20; i++) { const q = (g) => a((p.hollow ? 2.4 : 4.4) + 1.8 * sin(g), (p.hollow ? -2 : 0) + (p.hollow ? 17.6 : 15.4) * sin(g), (p.hollow ? 14.4 : 13) * cos(g)); RM.push(cone(q((i / 20) * 2 * PI), q(((i + 1) / 20) * 2 * PI), 2.3, 2.3, 0)); } add('band', RM, linen(0.16), { eps: 0.4 });
  // the pins that hold the veil to the linen, seven of them, gold, the middle one set with his garnet: all the crown an abbess has
  { const A = p.hollow ? [16, 17.4] : [14.8, 16.4], pin = (i) => { const g = (i - 3) * 25 * rad, c = i === 3 ? 1 : 0; return [a(-1.4 - 0.4 * abs(i - 3) + c, 3 + (A[1] + 0.6) * cos(g), (A[0] + 0.4) * sin(g)), 1.8 + c]; }, L = [0, 1, 2, 3, 4, 5, 6].map((i) => { const [o, r] = pin(i), e = ell(o, [r, r, r], h, 0); e.o = o; e.i = i; return e; });
    add('pins', L, (q, n, v) => { const c = nearestO(L, q); return c.i === 3 && V.len(V.sub(q, V.add(c.o, h.F, 1.6))) < 2 ? { R: STOLE, v: 0, i: 3, fix: 1 } : gilt(0.12)(q, n, v); }, { eps: 0.3, selfSeam: 0.6 }); }
  // the veil drawn down before her face (her guard), hanging straight from under the pins; shut is how far
  if (p.shut) { const T = [], n = 11, R = p.hollow ? 16.4 : 15, L = 34 * p.shut; for (let i = 0; i < n; i++) { const g = (i - (n - 1) / 2) * 17 * rad, cg = cos(g), sg = sin(g), out = i % 2 ? 0.9 : -0.7, full = p.shut > 0.6, mid = i === 5 && full, w = V.add(V.mul(h.F, cg), h.N, sg);
      // from under its own pin, over the brow, and down before her face to the chin, a little narrower there; the middle fold goes out over her nose
      const top = a(1.2, 3 + 17.6 * cg, 16.4 * sg), brow = V.add(a(-0.6 + R * cg, 9.4 - 6 * abs(sg) ** 1.6, (R + 0.6) * sg), w, out * 0.4), hem = V.add(V.add(brow, V.add(V.mul(h.F, -3.4 * cg), h.N, -5.4 * sg), 1), V.add(V.mul(w, out * 0.8), [0, L * (full ? 0.6 + 0.2 * max(0, cg) ** 2 : 0.36 + 0.62 * clamp((i - 1) / 8) ** 1.4 + (i % 2) * 0.1), 0]), 1), nose = V.add(V.add(V.mul(brow, 0.5), V.mul(hem, 0.5)), w, 3), Q = mid ? [top, brow, nose, hem] : [top, brow, hem];
      for (let j = 0; j + 1 < Q.length; j++) { const c = cone(Q[j], Q[j + 1], j ? 2.6 : 2.3, 2.7, 1.8); c.i = i; c.b = j + 2 === Q.length; c.j = j; T.push(c); } }
    add('shade', T, (q, nn, v) => { const c = nearest(T, q), x = c.b && along(c, q) > (c.i === 5 && p.shut > 0.6 ? 0.78 : 0.88); return x ? { ...gilt(0.02)(q, nn, v), d: -1 } : { ...WV(q, nn, v + 0.12 - (c.i % 2 ? 0 : 0.14)), d: 0 }; }, { eps: 0.6, selfSeam: 3.4 }); }
  add('inside', [ell(a(-3, p.hollow ? -1 : 0.5), [5, p.hollow ? 17 : 13, p.hollow ? 14 : 11], h, 0)], (q) => { const [, u, r] = h.inv(q); return { R: DARK, v: 0, i: p.hollow ? (hypot(r / 14, (u + 1) / 17) < 0.62 ? 1 : hypot(r / 14, (u + 1) / 17) < 0.8 ? 2 : 3) : 0, fix: 1 }; }, { noShadow: true });
  if (p.mask) porcelain(add, h, p, mk); else if (p.bell && p.hollow && !(p.shut > 0.6)) { const g = max(p.ck.bl, -0.5 * (p.lean + p.bend + p.hd) - 12) * rad, o = a(10, 13), d = V.unit([sin(g), cos(g), -0.36]); hoodbell(add, V.add(o, d, 5), d, 0.88); add('cord', [cone(o, V.add(o, d, 5), 0.9, 0.9, 0)], plain(LINEN, CL, -0.1), { eps: 0.3 }); mk.bell = V.add(o, d, 15); }
  mk.head = a(4, 1); mk.hood = a(9, 6); mk.crown = a(-2, 18); mk.face = a(12, -1); mk.eye = a(13, 2, 4);
}
// the bell: a lathe's work, a cord's length under the linen; its lip lit violet from inside
export function hoodbell(add, O, d, k = 1, nm = '') {
  const x = V.unit(V.cross(d, [0.1, 0.1, 1])), z = V.unit(V.cross(d, x)), fr = { F: x, U: V.mul(d, -1), N: z }, at = (t) => V.add(O, d, t * k), T = (q) => V.dot(V.sub(q, O), d) / k;
  add('bell' + nm, [...ringOf(at(-1.4), x, d, 2.4 * k, 1.1 * k, 8), ell(at(4.4), [6.8 * k, 4.6 * k, 6.8 * k], fr, 0), cone(at(5), at(10), 6.4 * k, 6.2 * k, 1.4), cone(at(10), at(14), 6.2 * k, 8 * k, 2), ...ringOf(at(15.2), x, z, 9.2 * k, 1.7 * k, 16)], (q, n, v) => { const t = T(q); return { R: BRONZE, v: max(v * 0.86 + 0.08, t > 14.4 ? 0.58 : t > 12.4 ? 0.42 : 0.24) + glint(n, 16) * 0.5, cuts: CB, d: abs(t - 6.4) < 0.6 || abs(t - 11.6) < 0.6 ? -2 : t > 14 ? 1 : 0 }; }, { eps: 0.45 });
  add('throat' + nm, [ell(at(15), [8.6 * k, 0.9 * k, 8.6 * k], fr, 0)], () => ({ R: DARK, v: 0, i: 1, fix: 1 }), { noShadow: true });
  add('clapper' + nm, [cone(at(14), at(20), 1.2 * k, 1.2 * k, 0), ell(at(20.6), [3 * k, 3 * k, 3 * k], fr, 0)], plain(IRON, CI, 0.42, 0.3), { eps: 0.4 });
}
// the face: calm, the eyes shut, the lips red; gold in the breaks of it. crack: how far it has come open again
export function porcelain(add, h, p, mk, o = {}) {
  const a = (f, u, r = 0) => h.at(f, u, r), open = p.crack > 0;
  // three breaks, mended with gold: down the brow, out over the cheekbone, and up from the jaw on the other side. At rest they keep clear of her eyes and mouth
  const seam = (u, r) => { const s1 = abs(r - 3.6 - 1.4 * sin(u * 0.8 + 1) - 0.34 * (u - 2)) < 0.62 && u > (open ? -1.4 : 6), s2 = abs(u + 2.8 - 0.62 * (r - 4) - 0.9 * sin(r * 1.1)) < 0.6 && r > (open ? 3 : 6) && r < 12, s3 = abs(r + 6 + 1 * sin(u * 0.9) - 0.4 * (u + 6)) < 0.6 && u < -4.5; return s1 || s2 || s3; };
  add('mask', [ell(a(5.8, 1), [7.4, 13.8, 10.8], h, 0), cone(a(6.6, -4), a(9.2, -11.4), 7.4, 4, 4), cone(a(12.8, 3.8), a(15.6, -2.2), 1.1, 1.7, 1.4)], (q, n, v) => { const [f, u, r] = h.inv(q); if (f > 3) {
      for (const s of [1, -1]) { const x = r - s * 5.2, y = u - 1.8; if (abs(x) < 3.7 && abs(y + 1.4 - 0.12 * x * x) < 0.7) return { R: PORC, v: 0, i: 0, fix: 1 }; if (abs(x) < 3.3 && y > -0.7 && y < 1.7 - 0.15 * x * x) return { R: PORC, v: 0, i: 2 }; if (abs(x) < 4.3 && abs(y - 5.2 + 0.09 * (x - s) ** 2) < 0.6) return { R: PORC, v: 0, i: 1, fix: 1 }; }
      if (seam(u, r)) return open ? { R: DARK, v: 0, i: p.crack > 0.5 ? 5 : 1, fix: 1 } : { R: GOLD, v: 0, i: n[2] > 0.5 ? 3 : 2, fix: 1 };
      if (abs(r) < 3 - abs(u + 6.6) * 1 && abs(u + 6.6) < 1.8) return { R: STOLE, v: 0, i: u > -6.6 ? 3 : 4, fix: 1 }; }
    return { R: PORC, v: v * 0.66 + 0.36 - (u > 9.5 ? 0.3 : 0), cuts: CP }; }, { eps: 0.6, ...o });
}

// ---------------------------------------------------------------- the crozier: a gilt haft, a spike for a foot, a knop, and the crook curled over a bell
export const HAFT = [-76, 52], SPIKE = -90;
export function crozier(add, S, mk) {
  const { u, cE, cN, on, p } = S, at = (t, e = 0, n = 0) => V.add(V.add(on(t), cE, e), cN, n), T = (q) => V.dot(V.sub(q, S.O), u), fr = { F: cE, U: u, N: cN };
  add('haft', [cone(at(HAFT[0]), at(HAFT[1]), 2.5, 2.3, 0)], (q, n, v) => { const t = T(q), g = atan2(V.dot(V.sub(q, S.O), cN), V.dot(V.sub(q, S.O), cE)); return { ...gilt(0)(q, n, v), d: ((t * 0.062 + g / (2 * PI) + 60) % 1) < 0.24 ? -2 : 0 }; }, { eps: 0.4 });
  add('collars', [-74, -40, 26, 50].map((t) => ell(at(t), [4.2, 1.6, 4.2], fr, 0)), gilt(0.06), { eps: 0.4 }); add('spike', [cone(at(-77), at(SPIKE), 3, 0.5, 0)], plain(IRON, CI, 0.08, 0.3), { eps: 0.4 });
  add('knop', [ell(at(58), [6.6, 5.4, 6.6], fr, 0), ell(at(64.6), [4, 1.6, 4], fr, 1), ell(at(52.6), [4.4, 1.5, 4.4], fr, 1)], (q, n, v) => { const t = T(q), g = atan2(V.dot(V.sub(q, S.O), cN), V.dot(V.sub(q, S.O), cE)); return { ...gilt(0.04)(q, n, v), d: abs(((g / (2 * PI)) * 8 + 8.5) % 1 - 0.5) < 0.1 && abs(t - 58) < 4 ? -2 : 0 }; }, { eps: 0.45 });
  // the crook: up out of the knop, over forward, and round upon itself
  const c = [84, 3.4], sp = (i) => { const g = (214 - 21 * i) * rad, r = 17.4 * (1 - i / 38); return at(c[0] + r * sin(g), c[1] + r * cos(g)); }, n = 26, K = [cone(at(65), sp(0), 3, 3.1, 1)], bud = []; for (let i = 0; i < n; i++) K.push(cone(sp(i), sp(i + 1), 3.1 - i * 0.055, 3.05 - i * 0.055, 0.6));
  for (const i of [1, 4, 7, 10]) { const g = (214 - 21 * i) * rad, r = 17.4 * (1 - i / 38) + 4.2; bud.push(ell(at(c[0] + r * sin(g), c[1] + r * cos(g)), [2.4, 2.4, 2.2], fr, 0)); }
  add('crook', K, (q, m, v) => ({ ...gilt(0.05)(q, m, v) }), { eps: 0.4, selfSeam: 1.2 }); add('crockets', bud, gilt(0.1), { eps: 0.4 }); const g = p.ck.cb * rad, o = sp(n - 5); smallbell(add, V.add(o, [0, 1.6, 0]), V.unit([sin(g), cos(g), 0]), 1.05, 'crook');
  mk.crook = at(c[0], c[1]); mk.top = at(c[0] + 18, 0); mk.foot = at(SPIKE); mk.lip = at(c[0], c[1] + 17);
}

// ---------------------------------------------------------------- all of her
export const STEP = stepUp([WOOL, LINEN, PORC, GOLD, BRONZE, STOLE, IRON]);
export function build(p) {
  const S = solve(p), mk = {}, G = [], add = (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });
  // a hand on the haft: across it, the fingers round it; a free one goes as it is told
  const hold = (a, far) => { const u = S.u, x = V.unit(V.add(a.d, u, -V.dot(a.d, u))), D = V.unit(V.add(x, [0, 0, far ? 0.1 : -0.5])), m = V.unit(V.cross(u, D)); return { D, N: (m[2] > 0) === far ? m : V.mul(m, -1) }; }, free = (d) => V.unit([d[0], -d[1], d[2]]);
  const hs = {}; for (const [k, s, o, e, far] of [['aN', 'sN', S.oN, p.eN, false], ['aF', 'sF', S.oF, p.eF, true]]) if (o) { const h = hold(S[k], far); hs[k] = h; S[k] = S.arm(S[s], V.add(V.add(o, h.D, -9.3), h.N, -3.1), e); }
  const dN = hs.aN ? hs.aN.D : p.dN ? free(p.dN) : S.aN.d, dF = hs.aF ? hs.aF.D : p.dF ? free(p.dF) : S.aF.d;
  veil(S, add); skirt(S, add); if (!p.gone) arms(S, S.aF, true, add, p.cF, dF, hs.aF ? hs.aF.N : V.unit(V.add(free(p.pF || [0, 0.2, 1]), dF, -V.dot(free(p.pF || [0, 0.2, 1]), dF)))); trunk(S, add); if (!p.gone) stole(S, add); if (!p.gone) arms(S, S.aN, false, add, p.cN, dN, hs.aN ? hs.aN.N : V.unit(V.add(free(p.pN || [0, 0.2, -1]), dN, -V.dot(free(p.pN || [0, 0.2, -1]), dN))));
  head(S, add, mk); if (p.cro) crozier(add, S, mk);
  mk.waist = S.pel.at(0, 6); mk.chest = S.ch.at(6, 28); mk.hand = V.add(S.aN.wr, dN, 9); mk.handF = V.add(S.aF.wr, dF, 9); mk.hem = S.G.C[3];
  return { S, G, mk };
}
export function crumbs(L, k = 40) { const { w, d } = L, seen = new Uint8Array(d.length), st = []; for (let i = 0; i < d.length; i++) { if (!d[i] || seen[i]) continue; const c = [i]; seen[i] = 1; st.push(i); while (st.length) { const j = st.pop(), x = j % w; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const q = j + dy * w + dx; if (q < 0 || q >= d.length || x + dx < 0 || x + dx >= w || seen[q] || !d[q]) continue; seen[q] = 1; c.push(q); st.push(q); } } if (c.length < k) for (const j of c) d[j] = 0; } }
const num = (c) => (typeof c === 'number' ? c : C(c)); export const KEEP = new Set([...DARK.slice(3), ...FIRE.slice(1), GOLD[3], GOLD[4]].map(num));
export function paint(p) {
  const { G, mk } = build(p), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); if (p.floor !== undefined) clipBelow(L, OY + p.floor + 1); F.finish(); settle(L, KEEP); crumbs(L);
  if (p.smear) crescent(L, p.smear, [GOLD[5], GOLD[4], GOLD[3]], p.smw ?? 13, p.tail ?? 0.2, OX, OY);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [Math.round(q[0]), Math.round(q[1])]; return { layers: { body: L }, at };
}
