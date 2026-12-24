// The Last Archivist, made again: the figure (tools/art/bosses/stacks.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the Long Library's keeper of records, so long at it that there is nothing under his robe any more but what he has written. He has no legs:
// from the waist down he is a robe of old vellum, and out of the hem of it, tier under tier like a bird's tail, LEAVES, written close on both sides. He
// hangs in the air on them, bent like a heron over his page. A cowl of ink-blue with a long tail to it, a hooked nose, a great pair of round brass
// spectacles, a white beard to his belt. On his back a frame of ledgers strapped one on another, and out of the top of it an iron crook that comes
// forward over his head with a reading lamp hung on it, green-shaded, as on every desk in the house. In the near hand the quill, a swan's pinion as long
// as a man, with a brass nib to it like a boar spear's; on the far one the Ledger, oxblood boards with brass corners and Velscour's mark.
// AT HALF HIS LIFE he tears the Ledger's leaves out: they go round him in the air (the game's own), the empty boards swing on their chain at his belt, his
// cowl is thrown back off a bald crown and wild white hair, and the spectacles blaze.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs). What hangs on him (the robe and its leaves, the beard, the cowl's tail, the lamp, the sleeves,
// the boards) takes its hang from p.ck, which _archivist_cloth.mjs works out, a tick at a time, from what he does. None of it is keyed.
//
// Space: x right, y down, z toward the eye; y = 0 is where his lowest leaves hang at rest; he faces +x.
import { C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
import { bonehand, crescent } from './_warden.mjs';
import { veeAt } from '../heraldry.mjs';

export const W = 440, H = 280, OX = 210, OY = 240;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, atan2 } = Math;
const B2 = PAL.BOSSES_2, E = PAL.ENV;
export const VEL = B2.vellum, INK = [...B2.ink, PAL.FOES_GARRISON.star[5]], SKIN = [...B2.ashen, B2.vellum[6]], HAIR = [B2.ink[2], ...PAL.BOSSES_1.wimple], GOLD = E.gold, RED = E.carpet, LENS = B2.lens, IRON = E.iron, WOOD = E.wood, LEA = PAL.PHOBOS.leather, GREEN = E.grass, FIRE = E.flame, BLUE = E.glass, STONE = E.stone;
const CV = [0.1, 0.22, 0.36, 0.52, 0.7, 0.9], CI = [0.12, 0.28, 0.46, 0.66, 0.86], CS = [0.12, 0.27, 0.45, 0.66, 0.86], CH = [0.06, 0.2, 0.42, 0.7], CG = [0.12, 0.28, 0.46, 0.66, 0.88], CR = [0.14, 0.3, 0.5, 0.72, 0.92], CF = [0.15, 0.36, 0.57, 0.76, 0.92], CL = [0.12, 0.28, 0.46, 0.66, 0.86];
export const SKIRT = 60, LEV = [0, 0.32, 0.66, 1], RING = [11, 18.5, 24.5, 26], NR = 20, TAIL = 5, BEARD = 4;

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw, lean, bend, twist; hy hd hr the head's turn, dip and roll
// the quill: S its grip [x, height, z], sa which way the nib points (0 ahead, -90 down), cs that way swung to the eye, ct turned round its own length; gN gF how
// far toward the nib from S a hand has hold of it; else free: hN, hF [x, height, z], pN dN a palm and a hand's own way, cN cF how far shut
// L the Ledger: { o [x, height, z] its spine's middle, y p r how it is turned, w how far shut (0 flat open, 90 shut), rf its leaves riffling }; it lies on the far hand unless hF is given
// lamp 0 1; lens 0 1 2; mouth how far open; bare: the cowl off and the Ledger torn; rfl: the leaves of his robe lifting in turn; ck: what hangs
export const REST = { r: [[0, 0, 0, 1, 0], [0, 0, 0, 1, 0], [0, 0, 0, 1, 0]], v: Array.from({ length: TAIL }, () => [0, 0, 0]), b: Array.from({ length: BEARD }, () => [0, 0]), lp: 0, sl: [0, 0], bk: 0 };
// a Ledger: bk(where its spine is, turned, tipped, rolled, how far shut, its leaves riffling); jaw(where, how far shut, tipped, lifted): held out spine to his palm, to snap
export const bk = (o, y, p, r = 0, w = 20, rf = 0) => { const f = frameOf([0, 0, 0], y, p, [0, 0, 0], r); return { o, F: f.F.map((v) => +v.toFixed(3)), N: f.N.map((v) => +v.toFixed(3)), w, rf }; };
export const jaw = (o, w, a = 0, z = 0.34) => ({ o, F: [-sin(a * rad), -cos(a * rad), z], N: [cos(a * rad), -sin(a * rad), 0.12], w, rf: 0 });
const L0 = bk([45, 53, 8], 30, -34, 0, 20);
export const BASE = { hip: [-6, 64], yaw: 34, lean: 10, bend: 30, twist: 0, hy: -8, hd: -20, hr: 0, S: [50, 73, 24], sa: 251, cs: 8, ct: 0, q: 1, gN: 0, gF: null, hN: [10, 60, 34], hF: null, pN: [-0.3, -0.6, -0.8], dN: [0.9, -0.5, 0.2], pF: null, dF: null, cN: 1, cF: 0.35, eN: [-0.7, -1, 0.35], eF: [-0.2, -0.9, -0.5], L: L0, lamp: 1, lens: 1, mouth: 0, bare: 0, len: 1, tk: 1, rfl: 0, pack: 1, breath: 0, hm: 0, sp: 1, sx: [60, 3, 24], sg: 0, fN: 0, fF: 0, lf: 0, nh: 0, ck: REST };
export const P = (o) => ({ ...BASE, ...o });
const UPA = 26, FOA = 25, TR = 40;
const hw = (h) => [h[0], -h[1], h[2]];
const book = (o, F, N) => { F = V.unit(F); N = V.unit(V.add(N, F, -V.dot(N, F))); const U = V.unit(V.cross(N, F)); return { o, F, U, N, at: (f, u, r) => V.add(V.add(V.add(o, F, f), U, u), N, r) }; };
export const bookOf = (L) => book(hw(L.o), L.F, L.N);
// where it hangs when his hands are full: shut, on its chain at his belt
export function hung(p, pel) { const g = clamp(p.ck.bk, -50, 50) * rad, d = V.unit([sin(g), cos(g), 0.1]), w = p.hs || 0, o = pel.at(7 + 3 * w, 3, 11 - 23 * w), e = V.add(V.add(o, d, 8), [0, -max(0, 50 - p.hip[1]), 14]), Z = [0.3, 0, 0.95], F = V.unit(V.add(Z, d, -V.dot(Z, d))); return { o, d, e, B: book(V.add(V.add(e, d, BH / 2 - 2), F, 0), F, V.cross(F, d)) }; }
export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean * 0.5), ch = frameOf(pel.at(0, 4, 0), p.yaw + p.twist, p.lean + p.bend * 0.6), T = TR * p.tk, hd = frameOf(ch.at(13, T + 8 * min(1, 0.3 + 0.7 * p.tk), 0), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd, [0, 0, 0], p.hr);
  const a = p.sa * rad, s = p.cs * rad, u = [cos(a) * cos(s), -sin(a), cos(a) * sin(s)], O = hw(p.S), on = (t) => V.add(O, u, t);
  let n = V.add([0, 0, 1], u, -u[2]); if (V.len(n) < 0.1) n = [0, 1, 0]; n = V.unit(n); const m = V.unit(V.cross(n, u)), c = p.ct * rad, cE = V.add(V.mul(m, cos(c)), n, sin(c)), cN = V.unit(V.cross(u, cE));
  const sN = ch.at(3, 27 * p.tk, 15), sF = ch.at(3, 27 * p.tk, -15), arm = (top, w, e, loose) => { if (loose) { const v = V.sub(w, top), l = V.len(v); if (l > 45) w = V.add(top, v, 45 / l); } const k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: w, d: V.unit(V.sub(w, k.mid)), end: k.end }; };
  const oN = p.q && p.gN !== null && p.gN !== undefined ? on(p.gN) : null, oF = p.q && p.gF !== null && p.gF !== undefined ? on(p.gF) : null, Hg = hung(p, pel), A = bookOf(p.L), hm = p.hm, Bk = hm <= 0 ? A : hm >= 1 ? Hg.B : book(V.add(V.mul(A.o, 1 - hm), Hg.B.o, hm), V.add(V.mul(A.F, 1 - hm), Hg.B.F, hm), V.add(V.mul(A.N, 1 - hm), Hg.B.N, hm));
  const S = { p, pel, ch, hd, T, u, cE, cN, O, on, sN, sF, arm, oN, oF, Bk, Hg, bw: lerp(p.L.w, 80, clamp(hm)) };
  // the far hand under the Ledger's spine, unless it is told otherwise
  if (!p.hF && !oF && hm < 0.01) { const D = V.unit(V.add(V.mul(Bk.U, 0.9), Bk.F, -0.3)); S.under = { D, N: Bk.N, w: V.add(V.add(Bk.at(0, -5, -4), D, -9), Bk.N, -1) }; }
  S.aN = arm(sN, oN || hw(p.hN || [30, 70, 32]), p.eN, !oN); S.aF = arm(sF, S.under ? S.under.w : oF || hw(p.hF || [34, 66, -24]), p.eF, !S.under && !oF); return S;
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
export const plain = (R, cuts, dv = 0, sp = 0) => (q, n, v) => ({ R, v: v + dv + (sp ? glint(n, 18) * sp : 0), cuts });
export const gilt = (dv = 0) => (q, n, v) => ({ R: GOLD, v: v * 0.84 + dv + glint(n, 14) * 0.36, cuts: CG });
const cloth = (R, cuts, dv = 0, sd = 1, worn = 0.1) => (q, n, v) => ({ R, v: v + dv + (noise(q[0] * 0.05 + q[2] * 0.05, q[1] * 0.035, sd) - 0.5) * worn, cuts });
const robe = (dv = 0, sd = 1) => cloth(VEL.slice(0, 6), [0.12, 0.26, 0.42, 0.62, 0.84], dv - 0.02, sd), blue = (dv = 0, sd = 2) => cloth(INK, [0.14, 0.3, 0.52, 0.74, 0.93], dv + 0.02, sd, 0.08);
const nearest = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; }, along = (c, q) => V.dot(V.sub(q, c.a), c.d) / c.l2;
export const ringOf = (o, A, B, r, w, n = 18, r2 = r) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, b = ((i + 1) / n) * 2 * PI, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r2 * sin(g)); return cone(q(a), q(b), w, w, 0); });
const lev = (v, cuts) => { let i = 0; while (i < cuts.length && v > cuts[i]) i++; return i; }, leaf = (v, line) => (line ? { R: VEL, v: 0, i: max(1, lev(v, CV) - 1), fix: 1 } : { R: VEL, v, cuts: CV });   // the edges of a book's leaves: a line every third pixel
const lines = (y, x, sd, half) => { const j = floor(y / 3); return y - j * 3 > 1 && y - j * 3 < 2.05 && x > -half && x < half - 5 * hash(j + 40, sd); };   // a page's writing: lines a pixel deep, the last word of each where it falls

// ---------------------------------------------------------------- the robe, and the leaves under it
export function rings(S) {
  const { p, pel } = S, F = [cos(p.yaw * rad), 0, sin(p.yaw * rad)], R = [-F[2], 0, F[0]], O = pel.at(0, 4), k = p.ck, L = SKIRT * p.len + 4;
  const C0 = [0, 1, 2, 3].map((j) => { const q = j ? k.r[j - 1] : [0, 0, 0, 1, 0]; return [O[0] + q[0], O[1] + LEV[j] * L + q[4], O[2] + q[1]]; }), wide = (j) => RING[j] * (j ? k.r[j - 1][3] * (1 + max(0, 1 - p.len) * 0.3 * j) : 1), turn = (j) => (j ? k.r[j - 1][2] * rad : 0);
  const at = (l, g, out = 0) => { const j = clamp(floor(l), 0, 2), t = l - j, c = V.add(V.mul(C0[j], 1 - t), C0[j + 1], t), a = g + lerp(turn(j), turn(j + 1), t), f = cos(a), s = sin(a), r = lerp(wide(j), wide(j + 1), t) + out; return [c[0] + (F[0] * f + R[0] * s) * r, c[1], c[2] + (F[2] * f + R[2] * s) * r]; };
  return { F, R, C: C0, wide, turn, at, L, O };
}
function skirt(S, add) {
  const p = S.p, G = rings(S), { at } = G, T = [], w = robe(0, 3); S.G = G;
  // the leaves: three tiers, each lapped over the one below; they lift in turn as he breathes (rfl) and lie as the rings lie
  for (let t = 2; t >= 0; t--) { const n = [13, 14, 15][t], O = []; for (let i = 0; i < n; i++) { const g = ((i + (t & 1) * 0.5) / n) * 2 * PI + 0.2, h1 = hash(i, t, 3), h2 = hash(i, t, 8), lf = 0.5 + 0.5 * sin(p.rfl + i * 1.7 + t * 2.1), l0 = [1.94, 2.24, 2.54][t], a = at(l0, g, -6.4 - t * 0.6), b = at(l0 + 0.62, g + (h1 - 0.5) * 0.16, 0.6 + h2 * 2.6 + lf * 1.8 - t * 0.8), d = V.unit(V.sub(b, a)), m = at(l0, g, 9), out = V.unit(V.sub(m, at(l0, g, -9))), N = V.unit(V.add(out, d, -V.dot(out, d))), X = V.cross(d, N), len = 9.4 + h1 * 2.6, c = V.add(V.add(a, d, len * 0.86), N, h2 * 1.2);
      const q = box(c, [4.5, len, 0.75], { F: X, U: V.mul(d, -1), N }, 0.5, 0); q.i = i; q.sd = i * 7 + t * 31; q.fr = { o: c, F: X, U: V.mul(d, -1), N }; q.len = len; O.push(q); }
    add('leaf' + t, O, (q, n1, v) => { const c = nearest(O, q), e = V.sub(q, c.fr.o), x = V.dot(e, c.fr.F), y = V.dot(e, c.fr.U), inn = V.dot(n1, c.fr.N) < -0.2; if (inn) return { R: VEL, v: v * 0.62 + 0.04, cuts: CV }; const ink = abs(V.dot(n1, c.fr.N)) > 0.5 && y < c.len - 7 && y > -c.len + 2 && lines(y + 60, x, c.sd, 3.6); if (ink) return { R: INK, v: 0, i: v > 0.42 ? 3 : 2, fix: 1 }; return { R: VEL, v: v * 0.92 + 0.26 - (y > c.len - 8 ? 0.2 : 0) - 0.05 * t, cuts: CV }; }, { eps: 0.35, selfSeam: 0.9, ao: 0.6 }); }
  // the robe over them: pleats from the belt to a band of ink-blue between two gold lines
  const ang = (i) => (i / NR) * 2 * PI; for (let i = 0; i < NR; i++) for (let j = 0; j < 2; j++) { const o = (l) => at(l, ang(i), (i % 2 ? -4.2 : 0) * (l / 2) - 4), c = cone(o(j), o(j + 1 + (j ? 0.14 : 0)), 4 + j * 0.4, 4.4 + j * 0.2, 2); c.i = i; c.j = j; T.push(c); }
  const hem = G.C[2][1] + 0.12 * (G.C[3][1] - G.C[2][1]), slope = G.C[2]; void slope;
  add('robe', T, (q, n, v) => { const c = nearest(T, q), e = hem + 3 - q[1]; const o = w(q, n, v - (c.i % 2 ? 0.2 : -0.04)); if (e < 9.6) return e < 2.8 || e > 8 ? { ...gilt(-0.1)(q, n, v), d: -1 } : { ...blue(0)(q, n, v), d: 0 }; return o; }, { selfSeam: 3, keep: (x, y) => y < hem + 2.4 });
}

// ---------------------------------------------------------------- the trunk, the belt and what is on it, the short cape
function trunk(S, add) {
  const { ch, pel, p } = S, b = p.breath * 0.6, k = p.tk, w = robe(0.24, 5);
  add('trunk', [ell(ch.at(-2, 22 * k), [12 + b, 19 * k, 15 + b], ch, 0), cone(ch.at(0, 12 * k), pel.at(0, 1), 11.5, 10, 7), ell(ch.at(1, 33 * k), [10, 8, 16], ch, 6)], (q, n, v) => { const [f, , r] = ch.inv(q), pl = abs(((r + 40) % 6) - 3); void f; return w(q, n, v - (pl < 0.9 ? 0.14 : 0)); });
  const r0 = pel.at(0, 5); add('belt', ringOf(r0, pel.F, pel.N, 11.4, 2.5, 18, 12), (q, n, v) => ({ R: LEA, v: v * 0.95 + 0.04, cuts: CL }), { eps: 0.4 });
  const bk = pel.at(11.9, 5, 3); add('buckle', [box(bk, [1.6, 3.4, 3.4], pel, 0.8)], (q, n, v) => { const [, u, r] = pel.inv(q); return abs(u - 5) < 1.4 && abs(r - 3) < 1.4 ? { R: LEA, v: 0, i: 0, fix: 1 } : gilt(0.08)(q, n, v); }, { eps: 0.3 });
  // on it at his near side: the keys of the presses on their ring, and an ink bottle
  const sw = clamp(p.ck.bk * 0.02, -0.8, 0.8), dn = V.unit([sin(sw), cos(sw), 0.14]), k0 = V.add(pel.at(5, 4), pel.N, 13), kr = V.add(k0, dn, 5), K = []; add('keyring', ringOf(kr, V.unit([1, 0, 0.3]), dn, 3.4, 0.9, 10), gilt(0.05), { eps: 0.3 });
  for (const [a, l] of [[-0.52, 10], [0.02, 13], [0.54, 9]]) { const d = V.unit([sin(sw * 1.2 + a), cos(sw * 1.2 + a), 0.1]), o = V.add(kr, d, 3.4), e = V.add(o, d, l); K.push(cone(o, e, 1, 1, 0), ell(V.add(e, [1.7, -0.6, 0]), [1.7, 1.5, 0.9], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 0)); } add('keys', K, gilt(0), { eps: 0.3, selfSeam: 0.5 });
  const i0 = V.add(pel.at(-5.5, 3), pel.N, 12.6), i1 = V.add(i0, dn, 8); add('strap', [cone(i0, V.add(i0, dn, 4), 0.9, 0.9, 0)], plain(LEA, CL), { eps: 0.3 }); add('bottle', [ell(i1, [4, 4.4, 4], pel, 0), cone(V.add(i1, dn, -3), V.add(i1, dn, -6), 2, 1.8, 1)], (q, n, v) => (V.dot(V.sub(q, i1), dn) < -4.2 ? gilt(0.05)(q, n, v) : { R: INK, v: v * 0.8 + glint(n, 16) * 0.7, cuts: CI }), { eps: 0.35 });
  for (const [i, u, r] of [[0, 20, 13]]) { const o = ch.at(8.4 - i * 1.4, u * k, r), N = V.unit(V.add(V.mul(ch.N, 0.8), ch.F, 0.6)), X = V.unit(V.cross(V.mul(ch.U, -1), N)), fr = { F: X, U: ch.U, N }; add('slip' + i, [box(V.add(V.add(o, ch.U, -5), N, 0.4), [2.8, 5.4, 0.6], fr, 0.4)], (q, n, v) => { const y = V.dot(V.sub(q, o), ch.U) + 5; return y < 2 && y > -4 && abs((y + 40) % 2.4) < 1 ? { R: INK, v: 0, i: 3, fix: 1 } : { R: VEL, v: v * 0.8 + 0.34, cuts: CV }; }, { eps: 0.3 }); add('seal' + i, [ell(V.add(o, N, 1), [2.7, 2.7, 1.2], fr, 0)], (q, n, v) => ({ R: RED, v: v * 0.9 + 0.12 + glint(n, 10) * 0.3, cuts: CR }), { eps: 0.3 }); }
  // the cape: ink-blue, over the shoulders, its edge worked in gold
  const wide = (q) => { const [, u, r] = ch.inv(q); return hypot(r / 22, (u - 36 * k) / (20 * k)); };
  add('cape', [ell(ch.at(0, 30 * k), [18 + b, 17 * k, 22.5 + b], ch, 0)], (q, n, v) => { const m = wide(q), [, u, r] = ch.inv(q), g = atan2(r, 46 * k - u); if (m > 0.9) return { ...gilt(-0.02)(q, n, v), d: m > 0.965 || m < 0.925 ? 0 : -1 }; return blue(abs(((g * 3.2 + 40.5) % 1) - 0.5) < 0.17 ? -0.16 : 0)(q, n, v); }, { keep: (x, y, z) => { const q = [x, y, z]; return wide(q) < 1 && ch.inv(q)[1] > 14 * k; }, eps: 0.6 });
}
// the two tails of his stole, ink-blue edged in gold, down the front of the robe
function stole(S, add) {
  const { ch } = S, G = S.G, k = S.p.tk; for (const s of [-1, 1]) { const g0 = s > 0 ? 0.42 : -0.62, PT = [ch.at(11, 31 * k, s * 8), ch.at(12.6, 12 * k, s * 6), G.at(0.5, g0, 1), G.at(1.2, g0 * 0.9, 1), G.at(1.86, g0 * 0.84, 1.4)], T = []; let run = 0; for (let i = 0; i < 4; i++) { const l = V.len(V.sub(PT[i + 1], PT[i])); for (let m = -3; m <= 3; m++) { const c = cone(V.add(PT[i], G.R, m * 1.5), V.add(PT[i + 1], G.R, m * 1.75), 1.3, 1.4, 1); c.m = m; c.t0 = run; c.l = l; T.push(c); } run += l; }
    add('stole' + s, T, (q, n, v) => { const c = nearest(T, q), t = c.t0 + clamp(along(c, q)) * c.l; return (abs(c.m) === 3 && s > 0) || run - t < 2 || abs(run - t - 6) < 0.8 ? { ...gilt(-0.06)(q, n, v), d: -1 } : blue(s < 0 ? -0.06 : 0.02)(q, n, v); }, { selfSeam: 3, eps: 0.5 }); }
}

// ---------------------------------------------------------------- the frame on his back: ledgers strapped one on another, a roll of charters across the top, the crook and its lamp
const PACK = [[-2, 12, 15.4, 9.4, RED], [10.6, 9.6, 14, 8.6, BLUE], [20.8, 11, 15, 9.2, LEA], [32.4, 8.4, 13, 8, GREEN]];   // how high it lies, how thick, how wide, how deep, bound in what
function pack(S, add, mk) {
  const { ch, p } = S; if (!p.pack) return; const f0 = -22, a = (f, u, r = 0) => ch.at(f, u * p.tk, r);
  PACK.forEach(([u, t, w, d, R], i) => { const c = [f0 - (i & 1) * 0.8, u + 1 + t / 2, (i % 3) - 1]; add('tome' + i, [box(a(...c), [d, (t / 2) * p.tk, w], ch, 1)], (q, n, v) => { const e = ch.inv(q), f = e[0] - c[0], y = e[1] / p.tk - c[1], r = e[2] - c[2], lid = abs(y) > t / 2 - 1.5, back = f < -d + 1.6; const sg = n[2] > 0.5 || !back; if (abs(f - 0.6) < 1.6 && sg) return abs(y) < 1.6 ? gilt(0.06)(q, n, v) : { R: LEA, v: v + 0.02, cuts: CL };
      if (lid || back) return back && (abs(y) < t / 2 - 2 && abs(abs(y) - t / 4) < 0.7) ? { ...gilt(-0.04)(q, n, v), d: -1 } : { R, v: v * 0.95 + 0.02, cuts: R === RED ? CR : R === BLUE ? [0.12, 0.34, 0.6, 0.82] : R === GREEN ? [0.08, 0.2, 0.4, 0.62, 0.84] : CL }; return leaf(v * 0.86 + 0.2, (y + 40) % 2.6 < 0.95); }, { eps: 0.4 }); });
  add('posts', [-9.5, 9.5].map((r) => cone(a(f0 + 8, -3, r), a(f0 + 8.6, 45, r), 1.6, 1.5, 0)), plain(WOOD, CL, 0.06), { eps: 0.4 }); const y1 = 46; add('roll', [cone(a(f0 - 1, y1, -13), a(f0 - 1, y1, 15), 4.6, 4.6, 0)], (q, n, v) => { const [f, u, r] = ch.inv(q); if (r > 14.4) { const m = hypot(f - f0 + 1, u - y1 * p.tk); return { R: VEL, v: 0, i: m < 1.2 ? 1 : (m % 2.2) < 0.9 ? 3 : 5, fix: 1 }; } return abs(r - 4) < 1.4 ? { R: RED, v, cuts: CR } : { R: VEL, v: v * 0.86 + 0.14, cuts: CV }; }, { eps: 0.4 });
  // the crook, and the lamp hung plumb from it
  const Q = [[f0 + 5, 40, -7], [f0, 60, -7], [f0 - 1, 76, -5], [f0 + 5, 88, -3], [f0 + 16, 95, 0], [f0 + 28, 96, 2], [f0 + 36, 91, 3], [f0 + 38, 86, 3]].map((q) => a(...q)), IR = []; for (let i = 0; i + 1 < Q.length; i++) IR.push(cone(Q[i], Q[i + 1], 1.9 - i * 0.1, 1.8 - i * 0.1, 0)); add('crook', IR, plain(IRON, CF, 0.16, 0.3), { eps: 0.4, noShadow: true });   // (no shadow of it on the cowl: it only pocks it)
  const tip = Q[Q.length - 1], g = p.ck.lp * rad, d = V.unit([sin(g), cos(g), 0]), X = [d[1], -d[0], 0], Z = [0, 0, 1], fr = { F: X, U: V.mul(d, -1), N: Z }, o = V.add(tip, d, 4.6), t = (q) => V.dot(V.sub(q, o), d); add('link', [...ringOf(V.add(tip, d, 1.6), X, d, 1.7, 0.8, 8)], plain(IRON, CF, 0.2, 0.3), { eps: 0.3, noShadow: true });
  add('shade', [cone(V.add(o, d, 1), V.add(o, d, 6.4), 2.6, 7.4, 0), ell(V.add(o, d, 7.2), [8.8, 1.5, 8.8], fr, 1), ell(V.add(o, d, 0), [2, 1.8, 2], fr, 0)], (q, n, v) => { const s = t(q); return s < 1.4 || s > 7.4 ? { ...gilt(0.04)(q, n, v) } : { R: GREEN, v: v * 0.9 + 0.16 + glint(n, 10) * 0.4, cuts: [0.06, 0.16, 0.32, 0.5, 0.78] }; }, { eps: 0.4, noShadow: true, keep: (x, y, z) => t([x, y, z]) < 8.8 });
  if (p.lamp) add('wick', [ell(V.add(o, d, 10), [2.7, 3.3, 2.7], fr, 0)], (q) => { const s = t(q) - 10, r = abs(V.dot(V.sub(q, o), X)); return { R: FIRE, v: 0, i: r < 1.3 && s > -1.6 && s < 2 ? 4 : 3, fix: 1 }; }, { noShadow: true, eps: 0.3 }); else add('wick', [ell(V.add(o, d, 9), [1.6, 1.8, 1.6], fr, 0)], () => ({ R: IRON, v: 0, i: 3, fix: 1 }), { noShadow: true });
  mk.lamp = V.add(o, d, 10); mk.pack = a(f0, 22, 4);
}

// ---------------------------------------------------------------- the sleeves, turned back in blue, and the long hands
function arms(S, a, far, add, c, D, N) {
  const p = S.p, nm = far ? 'F' : 'N', dv = far ? -0.08 : 0.03, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, mouth = V.add(a.wr, d2, -4), back = V.len(V.sub(mouth, a.el)), w = robe(dv, far ? 6 : 7), bs = V.unit(V.sub(d1, V.mul(d2, 0.999))), lag = p.ck.sl[far ? 1 : 0];
  add('sleeve' + nm, [ell(a.top, [7.8, 7.8, 7.6], S.ch, 0), cone(V.add(a.top, d1, 2), a.el, 7.4, 6, 4), cone(a.el, mouth, 6, 9, 4), cone(V.add(a.top, [0, 3.4, 0]), V.add(a.el, [0, 3, 0]), 5.6, 5.4, 4)], (q, n, v) => { const e = V.sub(q, a.el), t = V.dot(e, d2), s = V.dot(e, bs), z = t - s * 0.8; if (V.dot(n, d2) > 0.3 && t > back - 3 && V.len(V.sub(e, V.mul(d2, t))) < 8) return { R: INK, v: 0.2 * v, cuts: CI }; if (t > back - 5) return t > back - 1.4 || t < back - 4 ? gilt(0)(q, n, max(0.36, v)) : blue(dv)(q, n, max(0.24, v)); return { ...w(q, n, v), d: ([-12, -5, 4, 11].some((j) => abs(z - j - s * 0.24) < 0.9 && (j & 1 || j === 4 ? s < 4 : s > -3)) && t < back - 8 && t > -24 ? -1 : 0) }; }, { holes: [cone(V.add(a.el, d2, back * 0.5), V.add(mouth, d2, 6), 2, 8.6, 0)], keep: (x, y, z) => V.dot(V.sub([x, y, z], a.el), d2) < back + 0.6 });
  const fall = V.unit([-lag * 0.03, 1, 0.1]), sx = V.unit(V.cross(d2, abs(d2[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), up = clamp(abs(d2[1])), L = 15 - 8 * up, T = []; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const x = lerp(back * 0.45, back - 1, i / 4), o = V.add(V.add(a.el, d2, x), sx, s * 4.6), l = L * (0.4 + 0.6 * (i / 4)), e = V.add(V.add(o, fall, l + 4), sx, s * -2.6), cc = cone(V.add(o, fall, 4), e, 3.4, 2.3, 4.6); cc.i = i; T.push(cc); }
  add('cuff' + nm, T, (q, n, v) => { const x = V.dot(V.sub(q, a.el), d2), c2 = nearest(T, q), t = along(c2, q); if (V.dot(n, d2) > 0.55 && x > back - 3) return { R: INK, v: v * 0.5, cuts: CI }; if (t > 0.9 || x > back + 0.6) return gilt(-0.04)(q, n, max(0.36, v)); if (t > 0.72) return blue(dv - 0.04)(q, n, v); return { ...w(q, n, v), d: c2.i % 2 ? -1 : 0 }; }, { selfSeam: 3 });
  if (p.nh) return; const FG = []; if (far ? p.fF : p.fN) { const X = V.unit(V.cross(D, N)), b = V.add(V.add(a.wr, D, 10), X, -3.4), m = V.add(b, D, 7.4); FG.push(cone(b, m, 1.7, 1.6, 0), ell(m, [1.9, 1.8, 1.9], { F: D, U: X, N }, 0), cone(m, V.add(V.add(m, D, 6.4), N, 0.6), 1.6, 1.1, 0)); }
  const HX = V.unit(V.cross(D, N)), HK = 1.06;   // an old man's hand: tendons down the back of it, four knuckles, a dark line between finger and finger
  add('hand' + nm, [...bonehand(a.wr, D, N, c, HK, 1.42), cone(V.add(a.wr, d2, -7), V.add(a.wr, D, 2), 2.6, 3, 1), ...FG], (q, n, v) => { const e = V.sub(q, a.wr), t = V.dot(e, D) / HK, s = V.dot(e, HX) / HK, g = abs(((s + 33) % 3.3) - 1.65) > 1.16 && abs(s) < 4.6, v2 = (t < 2.4 ? max(0.4, v * 0.92 + 0.12) : v * 0.92 + 0.1 + (far ? 0.02 : 0)) - (t > 2 && t < 8.4 ? 0.1 : 0);
    return { R: SKIN, v: v2, cuts: CS, d: g && t > 8.6 ? -2 : g && t > 4.4 ? -1 : !g && t > 8.6 && t < 11.4 ? 1 : 0 }; }, { eps: 0.4, selfSeam: 0.9, ao: far ? 0.4 : 0.62 });
}

// ---------------------------------------------------------------- the head: the cowl (or none), a hooked nose, the spectacles, the beard
function head(S, add, mk) {
  const h = S.hd, p = S.p, a = (f, u, r = 0) => h.at(f, u, r), cw = blue(0.02, 9), face = (q, n, v) => { const [f, u, r] = h.inv(q); let d = 0; if (p.bare ? u > 8 && abs((u * 1.1 + 0.06 * r * r + 40) % 3.4 - 1.7) < 0.5 && f > 4 : 0) d = -1; if (u < -1 && u > -9 && abs(abs(r) - 5.8 + (u + 5) * 0.2) < 0.9 && f > 3) d = -1; if (abs(u + 7.4) < 1 + p.mouth * 2.2 && abs(r) < 3.4 && f > 7) return { R: p.mouth ? RED : SKIN, v: 0, i: p.mouth ? 0 : 1, fix: 1 }; return { R: SKIN, v: v * 0.94 + 0.1 + (p.bare ? 0 : u > 5 ? (p.lamp ? 0.14 : 0.06) : 0), cuts: CS, d }; };
  mk.head = a(2, 2); mk.eye = a(12, 3, 0); mk.face = a(10, 0); mk.crown = a(-2, 18);
  if (!p.nh) {
  add('face', [ell(a(0.4, 1.6), [10.4, 12.4, 10.4], h, 0), ell(a(6.6, -5.4), [5, 5.6, 6.6], h, 4), ell(a(7.6, 6.4), [3.4, 2.6, 8], h, 2), ell(a(3.6, 9.4), [9, 7, 9.6], h, 4), cone(a(9.6, 3), a(18.6, -1.2), 1.8, 2.7, 2), cone(a(18.6, -1.2), a(18, -5.4), 2.6, 1.1, 1.5)], face, { eps: 0.5, selfSeam: 2.4 });
  // the great round spectacles, low on the nose: brass, and lit from within (lens: 0 dark, 1 lit, 2 ablaze)
  if (!p.sp) { for (const s of [1, -1]) add('peep' + s, [ell(a(10.6, 3.4, s * 4.6), [1.6, 1.7, 2], h, 0)], (q) => { const [, u, r] = h.inv(q), x = r - s * 4.6, y = u - 3.4; return abs(x) < 0.8 && abs(y) < 1 ? { R: INK, v: 0, i: 0, fix: 1 } : { R: VEL, v: 0, i: 6, fix: 1 }; }, { noShadow: true, eps: 0.3 }); } else
  for (const s of [1, -1]) { const o = a(12.4, 3, s * 6.6), t = 0.42 * s, F = V.unit(V.add(h.F, h.N, t)), N = V.unit(V.add(h.N, h.F, -t)), fr = { F, U: h.U, N }; add('lens' + s, [ell(o, [1.5, 5.6, 5.6], fr, 0)], (q) => { const e = V.sub(q, o), y = V.dot(e, h.U), x = V.dot(e, N), r = hypot(x, y), gl = hypot(x + 1.6, y - 1.8) < 1.7; if (p.lens === 3) return { R: VEL, v: 0, i: r < 3.4 && x + y < 2 ? 5 : 4, fix: 1 }; return p.lens === 0 ? { R: BLUE, v: 0, i: gl ? 4 : r < 3 ? 1 : 2, fix: 1 } : { R: LENS, v: 0, i: p.lens > 1 ? (r < 3.4 ? 4 : 3) : gl ? 4 : r < 3.6 ? 3 : 2, fix: 1 }; }, { noShadow: true, eps: 0.3 }); add('rim' + s, ringOf(V.add(o, F, 0.5), h.U, N, 6, 1.25, 16), gilt(-0.1), { eps: 0.3 }); }
  if (p.sp) add('bridge', [cone(a(13.4, 4, 1.2), a(13.4, 4, -1.2), 1, 1, 0), cone(a(11, 3.6, 11.4), a(0, 3, 11.6), 0.8, 0.8, 0)], gilt(0.06), { eps: 0.3 });
  // brows, a moustache in two wings, and the beard: locks run together, on the springs of p.ck.b
  const hr = plain(HAIR, CH, 0.22), BW = []; for (const s of [1, -1]) { BW.push(cone(a(12.6, 8, s * 2.4), a(12, 9.4, s * 8), 2, 1.6, 0), cone(a(12, 9.4, s * 8), a(8.4, 8, s * 13), 1.6, 0.7, 0)); } add('brows', BW, hr, { eps: 0.35 });
  const nd = [a(8.6, -8.4)], wd = [6.8, 7.6, 6.4, 4.4, 1.5]; for (let j = 0; j < BEARD; j++) { const q = p.ck.b[j], b = nd[0]; nd.push([b[0] + q[0] - 0.8 * (j + 1) * h.F[0], min(b[1] + 9.6 * (j + 1) + q[1], b[1] + 60), b[2] + 1.2 * (j + 1) - 0.8 * (j + 1) * h.F[2] + [15, 23, 27, 29][j]]); }
  let tz = 0; if (p.bd !== null && p.bd !== undefined) for (let j = 1; j <= BEARD; j++) nd[j] = [nd[0][0] - [3, 10, 19, 27][j - 1], nd[0][1] + [6, 5, -1 - p.bd * 2, -10 - p.bd * 4][j - 1], nd[0][2] + 14 + 4 * j];   // (falling, it streams up over his shoulder)
  if (S.aN && S.aN.el) { let up = 0, u0 = 0; for (let j = 0; j <= BEARD; j++) for (const [a0, b0] of [[S.aN.top, S.aN.el], [S.aN.el, S.aN.wr]]) { const q = nd[j], d = V.sub(b0, a0), l = d[0] * d[0] + d[1] * d[1] || 1, t = clamp(((q[0] - a0[0]) * d[0] + (q[1] - a0[1]) * d[1]) / l), z = a0[2] + d[2] * t; if (hypot(q[0] - a0[0] - d[0] * t, q[1] - a0[1] - d[1] * t) < 17) { if (j) up = max(up, z + 11 - q[2]); else u0 = max(u0, z + 9 - q[2]); } }
    if (u0 > 0 || up > 0) { tz = max(u0, up * 0.8); nd[0][2] += tz; for (let j = 1; j <= BEARD; j++) nd[j][2] += up; } }   // it lies over a sleeve that comes across it, whole from his lip to its point
  const LK = [], sx = V.unit([h.N[0], 0, h.N[2]]), mid = (y) => { let k = 0; while (k < BEARD - 1 && y > nd[k + 1][1]) k++; const u = clamp((y - nd[k][1]) / max(0.5, nd[k + 1][1] - nd[k][1])); return [lerp(nd[k][0], nd[k + 1][0], u), lerp(wd[k], wd[k + 1], u) * 1.15, k + u]; };
  for (let j = 0; j < BEARD; j++) for (const m of [-1, 0, 1]) { const x = (i) => V.add(nd[i], sx, m * wd[i] * 0.6), last = j === BEARD - 1 && m, e = last ? V.add(V.mul(x(j), 1 - (m < 0 ? 0.62 : 0.34)), x(j + 1), m < 0 ? 0.62 : 0.34) : x(j + 1); LK.push(cone(x(j), e, wd[j] * 0.56, last ? 0.8 : wd[j + 1] * 0.56, 2)); }
  add('beard', LK, (q, n, v) => { if (p.bd !== null && p.bd !== undefined) { const st = ((q[1] - 0.45 * q[0] + 400) % 4.2) < 0.95 && hash(floor((q[1] - 0.45 * q[0] + 400) / 4.2), floor(q[0] / 8)) > 0.2; return { R: HAIR, v: 0, i: clamp((n[1] < 0.15 ? 5 : n[1] > 0.75 ? 3 : 4) - (st ? 1 : 0), 1, 5), fix: 1 }; } const [cx, hw2, t] = mid(q[1]), z = (q[0] - cx) / max(1.4, hw2), y = q[1] - nd[0][1], g = z * 1.9 + 0.34 * sin(y * 0.19 + 0.6) + 0.12 * sin(y * 0.5), k = floor(g + 40), f = g + 40 - k, st = f < 0.24 && hash(k, floor((y + k * 5) / 9)) > 0.24; return { R: HAIR, v: 0, i: clamp((z > 0.62 ? 3 : z < -0.72 ? 4 : z < 0.05 ? 5 : 4) - (st ? 1 : 0) - (t < 0.34 ? 1 : 0), 1, 5), fix: 1 }; }, { selfSeam: 6, eps: 0.5 });
  const b = (...q) => V.add(a(...q), [0, 0, tz]); add('tash', [1, -1].flatMap((s) => [cone(b(12.8, -5.4, s * 1.6), b(10, -8.6, s * 7), 2.1, 1.7, 1), cone(b(10, -8.6, s * 7), b(8, -14, s * 9), 1.6, 0.5, 1)]), plain(HAIR, CH, 0.3), { eps: 0.4, selfSeam: 1 }); mk.beard = nd[2];
  }
  if (!p.bare && !p.nh) {   // the cowl: deep, its mouth bound in gold, the long tail of it down his back
    add('cowl', [ell(a(-4.4, 5), [17.4, 19, 17.6], h, 0), cone(a(-3, -6), S.ch.at(-1, S.T - 5), 13.4, 17, 7), cone(a(-10, 15), a(-20, 15.6), 10, 5.4, 6)], (q, n, v) => { const [f, u, r] = h.inv(q), w0 = (hypot(f + 22, u - 13, r * 0.8) + 0.6 * sin(u * 0.4)) % 7.4, fd = w0 < 2, hi = w0 > 3.4 && w0 < 5.4; return cw(q, n, v - (fd ? 0.17 : hi ? -0.08 : 0)); }, { holes: [ell(a(14, 1), [18.5, 16.6, 14], h, 0)], selfSeam: 4 });
    const RM = []; for (let i = 0; i < 20; i++) { const g0 = (g) => a(4.6 + 1.6 * sin(g) - 0.5 * cos(g) ** 2, 1.6 + 17 * sin(g), 14.6 * cos(g)); RM.push(cone(g0((i / 20) * 2 * PI), g0(((i + 1) / 20) * 2 * PI), 1.7, 1.7, 0)); } add('band', RM, gilt(-0.02), { eps: 0.4 });
    const q0 = a(-23, 14, 4); let q = q0, T = []; const o = V.unit([-h.F[0], 0, -h.F[2]]); for (let j = 0; j < TAIL; j++) { const k = p.ck.v[j], n = [q0[0] + k[0] + o[0] * (4 + j * 1.2), q0[1] + (j + 1) * 13 - 4 + k[1], q0[2] + k[2] + 15 * min(1, (j + 1) / 2)], c = cone(q, n, 4.8 - j * 0.7, 4.1 - j * 0.7, 1.4); c.j = j; T.push(c); q = n; } add('tail', T, (z, n, v) => (nearest(T, z).j === TAIL - 1 && along(T[TAIL - 1], z) > 0.62 ? gilt(0.04)(z, n, v) : cw(z, n, v)), { selfSeam: 2 });
  } else {   // thrown back: the cloth of it in rolls about his neck, a bald crown, and hair that has not been combed in two hundred years
    const o = S.ch.at(1, S.T - 1), R = []; for (let i = 0; i < 16; i++) { const g0 = (g) => V.add(V.add(o, S.ch.F, 13 * cos(g) - 3), S.ch.N, 15 * sin(g)), g = (i / 16) * 2 * PI, e = (t) => V.add(g0(t), S.ch.U, -3.4 * cos(t) + 1.4 * sin(t * 3)); R.push(cone(e(g), e(((i + 1) / 16) * 2 * PI), 5 + 1.4 * sin(g * 2.5), 5 + 1.4 * sin((g + 0.39) * 2.5), 2)); } add('rolls', R, cw, { selfSeam: 2 });
    if (p.nh) return; const HR = []; for (let i = 0; i < 9; i++) for (const s of [1, -1]) { const t = i / 8, b = a(3 - 13 * t, -1 + 9 * t, s * (10.6 - 5 * t * t)), w = p.ck.b[1][0] * -0.35, e = V.add(b, V.add(V.add(V.mul(h.F, -7 - 3 * hash(i, s + 3)), h.N, s * (6 - 3 * t)), h.U, -3 + 9 * hash(i, s + 9)), 1), c = cone(b, [e[0] - w * 0.5, e[1], e[2]], 2.9, 0.7, 1.6); HR.push(c); } add('hair', HR, plain(HAIR, CH, 0.24), { eps: 0.5, selfSeam: 1.4 });
  }
}

// the spectacles where they fell: on the boards (sx, turned by sg), still lit
function loose(S, add) { const p = S.p, g = p.sg * rad, F = [sin(g), -0.3, cos(g)], fr = frameOf(hw(p.sx), 90 - p.sg, 24); void F; for (const s of [1, -1]) { const o = fr.at(0, 5.4, s * 6.4), f2 = { F: fr.F, U: fr.U, N: fr.N }; add('lens' + s, [ell(o, [1.3, 5.6, 5.6], f2, 0)], (q) => { const e = V.sub(q, o), y = V.dot(e, fr.U), x = V.dot(e, fr.N), r = hypot(x, y); return { R: BLUE, v: 0, i: hypot(x + 1.6, y - 1.8) < 1.8 ? 5 : r < 3 ? 1 : 2, fix: 1 }; }, { noShadow: true, eps: 0.3 }); add('rim' + s, ringOf(V.add(o, fr.F, 0.5), fr.U, fr.N, 6, 1.25, 16), gilt(-0.1), { eps: 0.3 }); } add('bridge', [cone(fr.at(0.6, 6.4, 1.2), fr.at(0.6, 6.4, -1.2), 1, 1, 0), cone(fr.at(0, 6, 12), fr.at(-12, 2, 12.4), 0.8, 0.8, 0), cone(fr.at(0, 6, -12), fr.at(-12, 2, -12.4), 0.8, 0.8, 0)], gilt(0.04), { eps: 0.3 }); }

// ---------------------------------------------------------------- the Ledger
export const BW = 25, BH = 33; const V11 = veeAt(11, 0, 0);
export function ledger(add, B, w, o = {}) {
  const c = cos(w * rad), s = sin(w * rad), th = 3.4 * (w / 90), nm = o.nm || '', dr = (k) => V.add(V.mul(B.F, k * c), B.N, s), nn = (k) => V.add(V.mul(B.N, c), B.F, -k * s), pt = (k, d, u, n = 0) => V.add(V.add(V.add(V.add(B.o, B.F, k * th), dr(k), d), B.U, u), nn(k), n);
  for (const k of [-1, 1]) { const fr = { F: dr(k), U: B.U, N: nn(k) }, m = pt(k, BW / 2, 0), flat = fr.N[2] < -0.5; const LC = (q) => { const e = V.sub(q, m); return [V.dot(e, fr.F), V.dot(e, fr.U), V.dot(e, fr.N)]; };
    add('board' + nm + k, [box(m, [BW / 2, BH / 2, 1.3], fr, 0.5)], (q, n, v) => { const [x, y] = LC(q), cx = BW / 2 - abs(x), cy = BH / 2 - abs(y); if (V.dot(n, fr.N) > 0.6) return { R: RED, v: v * 0.7, cuts: CR }; if (cx + cy < 7.4 || (cx < 1.4 && abs(y) < 4 && x > 0)) return gilt(0.04)(q, n, v); if (flat && V11(floor(q[0] - m[0] + 0.5), floor(q[1] - m[1] + 5.5))) { const g = V11(floor(q[0] - m[0] + 0.5), floor(q[1] - m[1] + 5.5)); return { R: GOLD, v: 0, i: q[0] < m[0] ? 4 : 3, fix: 1, g }; } if (min(cx, cy) > 2.4 && min(cx, cy) < 3.4) return { R: RED, v: v - 0.1, cuts: CR, d: -1 }; return { R: RED, v: v * 0.86, cuts: CR }; }, { eps: 0.4 });
    if (!o.torn) { const pm = pt(k, BW / 2 - 0.8, 0, 3.4); add('leaves' + nm + k, [box(pm, [BW / 2 - 1.6, BH / 2 - 1.6, 2.2], fr, 0.6)], (q, n, v) => { const [x, y] = LC(q); if (V.dot(n, fr.N) > 0.6) { if (lines(y + 60, x * 1, k * 5 + 9, 8.6) && abs(y) < BH / 2 - 4) return { R: INK, v: 0, i: 3, fix: 1 }; if (k > 0 && y > BH / 2 - 9 && y < BH / 2 - 4 && x > -9 && x < -4) return { R: RED, v: 0, i: 3, fix: 1 }; return { R: VEL, v: v * 0.8 + 0.34, cuts: CV }; } return leaf(v * 0.8 + 0.3, (V.dot(V.sub(q, pm), fr.N) + 20.5) % 2.2 < 0.95); }, { eps: 0.4 }); }
    else add('stub' + nm + k, [box(pt(k, 3, 0, 1.8), [3.4, BH / 2 - 3, 1], fr, 0.4)], (q, n, v) => ({ R: VEL, v: v * 0.8 + 0.24, cuts: CV }), { eps: 0.4, keep: (x, y, z) => { const [a, b] = LC([x, y, z]); return a + BW / 2 < 3 + 3.6 * hash(floor(b / 2.4) + 30, k + 5); } }); }
  add('spine' + nm, [box(V.add(B.o, B.N, -0.6), [th + 1.4, BH / 2, 1.8], { F: B.F, U: B.U, N: B.N }, 0.8)], (q, n, v) => { const y = V.dot(V.sub(q, B.o), B.U); return abs(abs(y) - 9) < 1 || abs(y) < 1 ? gilt(-0.02)(q, n, v) : { R: RED, v: v * 0.94, cuts: CR }; }, { eps: 0.4 });
  // leaves on their way over, from one board to the other
  if (o.rf) for (let i = 0; i < 4; i++) { const g = ((((o.rf + i * 0.25) % 1) + 1) % 1), a = lerp(w + 8, 172 - w, g) * rad, d = V.add(V.mul(B.F, cos(a)), B.N, sin(a)), N = V.add(V.mul(B.F, -sin(a)), B.N, cos(a)), m = V.add(V.add(B.o, B.N, 2), d, BW / 2 - 1); add('fly' + nm + i, [box(m, [BW / 2 - 2, BH / 2 - 2.4, 0.6], { F: d, U: B.U, N }, 0.4)], (q, n, v) => ({ R: VEL, v: v * 0.7 + 0.36, cuts: CV, d: lines(V.dot(V.sub(q, m), B.U) + 60, V.dot(V.sub(q, m), d), i, 8) ? -1 : 0 }), { eps: 0.4 }); }
}

// ---------------------------------------------------------------- the quill
export const NIB = 36, FEATHER = [-14, -74];
export function quill(add, S, mk) {
  const { u, cE, cN, on } = S, at = (t, e = 0, n = 0) => V.add(V.add(on(t), cE, e), cN, n), bow = (t) => (t < 0 ? 0.0022 * t * t : 0), T = (q) => V.dot(V.sub(q, S.O), u), Q = (q) => V.dot(V.sub(q, S.O), cE), fr = { F: u, U: cE, N: cN };
  const sh = []; for (let t = -72; t < 18; t += 15) sh.push(cone(at(t, bow(t)), at(t + 15, bow(t + 15)), 0.9 + (t + 72) * 0.012, 1.05 + (t + 72) * 0.012, 0)); add('shaft', sh, plain(VEL, CV, 0.2), { eps: 0.35 });
  const L = FEATHER[0] - FEATHER[1], wd = (k) => (k < 0.2 ? 2.4 + k * 28 : k < 0.5 ? 8 + (k - 0.2) * 3 : 8.9 * max(0, 1 - ((k - 0.5) / 0.52) ** 2.2)), VN = []; for (let i = 0; i < 13; i++) { const k = (i + 0.4) / 12.6, t = FEATHER[0] - k * L; VN.push(ell(at(t, bow(t) - 0.8), [4.6, max(1.4, wd(k)), 1.1], fr, 1.4)); }
  const lit = V.dot(cE, LIGHT) >= 0 ? 1 : -1, barb = (t, e) => t + abs(e) * 1.25, half = (t) => wd(clamp((FEATHER[0] - t) / L, 0, 1)), slit = (t, e) => { const b = barb(t, e); return abs(e) > 2.6 && ((e > 0 && abs(b + 30) < 1.3) || (e < 0 && abs(b + 47) < 1.3) || (e > 0 && abs(b + 61) < 1)); };
  add('vane', VN, (q, n, v) => { const t = T(q), e = Q(q) - bow(t); if (abs(e) < 0.8) return { R: VEL, v: 0, i: 6, fix: 1 }; const b = barb(t, e), on1 = e * lit > 0, line = ((b + 200) % 5) < 1, edge = abs(e) > half(t) - 1.6, tip = t > FEATHER[0] - 9 - 3 * hash(floor(b / 3), 4); if (tip) return { ...blue(on1 ? 0.2 : 0)(q, n, v), d: line ? -1 : 0 };
    return { R: VEL, v: 0, i: clamp((on1 ? 6 : 4) - (line ? 1 : 0) - (edge && !on1 ? 1 : 0) - (abs(e) < 2 ? 1 : 0) - (v < 0.16 ? 1 : 0), 1, 6), fix: 1 }; }, { eps: 0.4, keep: (x, y, z) => { const q = [x, y, z], t = T(q), e = Q(q) - bow(t), g = floor((barb(t, e) + 200) / 5); return !slit(t, e) && abs(e) < half(t) - 0.2 - 1.3 * hash(g, e > 0 ? 11 : 12); } });
  add('nib', [cone(at(14), at(20), 2.4, 3, 0), ell(at(23), [5.4, 4, 2], fr, 1), cone(at(25), at(NIB), 3, 0.5, 1)], (q, n, v) => { const t = T(q), e = Q(q); return t > 23.6 && t < 33 && abs(e) < 0.6 ? { R: INK, v: 0, i: 0, fix: 1 } : t > 32.6 ? { R: INK, v: 0, i: 1, fix: 1 } : abs(t - 18) < 0.7 ? { ...gilt(0.05)(q, n, v), d: -2 } : gilt(0.08)(q, n, v); }, { eps: 0.4 });
  mk.nib = on(NIB); mk.plume = at(FEATHER[1], bow(FEATHER[1]));
}

// ---------------------------------------------------------------- all of him
export const STEP = stepUp([VEL, INK, SKIN, HAIR, GOLD, RED, IRON, GREEN, LEA]);
export function build(p) {
  const S = solve(p), mk = {}, G = [], add = (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });
  const hold = (a, far) => { const u = S.u, x = V.unit(V.add(a.d, u, -V.dot(a.d, u))), D = V.unit(V.add(x, [0, 0, far ? 0.1 : -0.5])), m = V.unit(V.cross(u, D)); return { D, N: (m[2] > 0) === far ? m : V.mul(m, -1) }; }, free = (d) => V.unit([d[0], -d[1], d[2]]);
  const hs = {}; for (const [k, s, o, e, far] of [['aN', 'sN', S.oN, p.eN, false], ['aF', 'sF', S.oF, p.eF, true]]) if (o) { const h = hold(S[k], far); hs[k] = h; S[k] = S.arm(S[s], V.add(V.add(o, h.D, -7.8), h.N, -3), e); } if (S.under) hs.aF = S.under;
  const own = (h, d, n, df) => { if (h) return [h.D, h.N]; const D = d ? free(d) : df, q = free(n); return [D, V.unit(V.add(q, D, -V.dot(q, D)))]; }, [dN, nN] = own(hs.aN, p.dN, p.pN || [0, 0.2, -1], S.aN.d), [dF, nF] = own(hs.aF, p.dF, p.pF || [0, 0.2, 1], S.aF.d);
  skirt(S, add); pack(S, add, mk); arms(S, S.aF, true, add, S.oF ? 1 : S.under ? 0.3 : p.cF, dF, nF); trunk(S, add); stole(S, add); arms(S, S.aN, false, add, p.cN, dN, nN); head(S, add, mk); if (!p.sp) loose(S, add);
  ledger(add, S.Bk, S.bw, { rf: p.L.rf, torn: p.bare }); mk.book = V.add(S.Bk.o, S.Bk.N, 12);
  if (p.hm > 0.9) { const { o, d } = S.Hg; add('chain', [0, 1, 2].map((i) => ell(V.add(o, d, i * 3.4 + 0.6), i & 1 ? [0.9, 2.1, 1.7] : [1.7, 2.1, 0.9], { F: [1, 0, 0], U: V.mul(d, -1), N: [0, 0, 1] }, 0)), gilt(0.02), { eps: 0.3, selfSeam: 0.4 }); }
  // torn, he goes on writing, on a leaf held in his palm
  if (p.lf) { const f = book(V.add(V.add(S.aF.wr, dF, 12), nF, 4), [0.88, 0.2, 0.42], [-0.4, -0.3, 0.87]), c = V.add(f.o, f.U, 5); add('leaf', [box(c, [8, 10, 0.6], f, 0.4)], (q, n, v) => { const e = V.sub(q, c), x = V.dot(e, f.F), y = V.dot(e, f.U); return abs(y) < 8 && lines(y + 60, x, 3, 6.6) ? { R: INK, v: 0, i: 3, fix: 1 } : { R: VEL, v: v * 0.8 + 0.36, cuts: CV }; }, { eps: 0.4 }); }
  if (p.q) quill(add, S, mk);
  mk.waist = S.pel.at(0, 5); mk.chest = S.ch.at(6, 26); mk.hand = V.add(S.aN.wr, dN, 9); mk.handF = V.add(S.aF.wr, dF, 9); mk.hem = S.G.C[3];
  return { S, G, mk };
}
export function crumbs(L, k = 40) { const { w, d } = L, seen = new Uint8Array(d.length), st = []; for (let i = 0; i < d.length; i++) { if (!d[i] || seen[i]) continue; const c = [i]; seen[i] = 1; st.push(i); while (st.length) { const j = st.pop(), x = j % w; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const q = j + dy * w + dx; if (q < 0 || q >= d.length || x + dx < 0 || x + dx >= w || seen[q] || !d[q]) continue; seen[q] = 1; c.push(q); st.push(q); } } if (c.length < k) for (const j of c) d[j] = 0; } }
const num = (c) => (typeof c === 'number' ? c : C(c)); export const KEEP = new Set([...LENS.slice(2), ...FIRE.slice(2), GOLD[3], GOLD[4]].map(num));
export function paint(p) {
  const { G, mk } = build(p), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); if (p.floor !== undefined) clipBelow(L, OY + p.floor + 1); F.finish(); settle(L, KEEP); crumbs(L);
  if (p.smear) crescent(L, p.smear, [GOLD[5], GOLD[4], GOLD[3]], p.smw ?? 10, p.tail ?? 0.2, OX, OY);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [Math.round(q[0]), Math.round(q[1])]; return { layers: { body: L }, at };
}
void STONE;
