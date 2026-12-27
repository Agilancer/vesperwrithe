// Maestro Malrec, the second half of him: the man on the other end of the strings (the king he works is _puppet.mjs, and lends this file its stuffs). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the court's master of the revels. He is all length: a heron in a tail coat, stooped from thirty years of leaning over the rail of the flies, with hands that learnt to do everything and a
// face that nobody ever asked to see. He has a white mask on, for the house. It smiles, because it is the one that smiles; there is one that weeps, and he puts that on when he has not been clapped.
// He kept the court in its seats another winter. He is quite sure they would not have wanted to miss the end. There is a ring of thread on every finger, and all the threads are cut.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs), the tails of his coat two sheets hung from his waist, the horns of his cap chains of cones that swing. The mask is painted on its own shell.
// Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. A part's own space is [f, u, r]: ahead, up, out to his near side.
import { Img, clamp, lerp } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
import { sheet } from './_seer_cloth.mjs';
import { RED, GOLD, ERM, DARK, C6, C5, CG, mod, glint, num, sweep } from './_puppet.mjs';

export const W = 420, H = 270, OX = 200, OY = 226;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot, floor, round, atan2 } = Math, AR = PAL.ARMS, PH = PAL.PHOBOS;
export const COAT = [AR.plum[0], AR.plum[1], AR.plum[2], AR.plum[3], PAL.PHOBOS.violet[4]], VIO = PH.violet, MASK = PH.bone, GLOVE = PH.bone, INK = PH.black, THREAD = AR.linen;
export const CM = [0.08, 0.2, 0.36, 0.56, 0.8];

// ---------------------------------------------------------------- the pose
// hip [x, height, z]; yaw; lean, bend (his back above that), twist, roll; hy hn hr: his head's turn, nod and roll; nk: how far his neck is out
// fN fF: the feet [x, lift, z]; kN kF toes down; hN hF: his hands [x, height, z]; eN eF where the elbows go; dN dF: the way a hand points [ahead, up, out]; nN nF: the way its palm looks; cN cF: how far shut (0..1), or five numbers, a finger each (thumb last)
// mk: the mask: 'smile' 'weep' 'oh' or 0 (off, and the cap pulled down); cp: the horns of his cap, how far each has swung (degrees); mt: the tails [blown back, swung out]; th: how the ends of thread hang (degrees)
// bar: the wooden cross he works them by, in his near hand: [degrees up from ahead, turned to the eye]
export const BASE = { hip: [0, 72, 0], yaw: 34, lean: 14, bend: 20, twist: 0, roll: 0, hy: 10, hn: 2, hr: 0, nk: 0, fN: [-12, 0, 9], fF: [14, 0, -8], kN: 0, kF: 0, hN: [48, 88, 26], hF: [58, 126, -18], eN: [-0.7, -0.5, 0.7], eF: [-0.5, -0.8, -0.6],
  dN: [0.8, -0.5, 0.2], nN: [-0.4, -0.8, 0.3], dF: [0.6, 0.8, 0], nF: [0.8, -0.5, 0.3], cN: 0.3, cF: [0.1, 0.3, 0.6, 0.7, 0.3], mk: 'smile', cp: [0, 0], mt: [0, 0], th: 0, bar: null, held: null, coil: 0, br: 0, smear: null };
export const UPA = 33, FOA = 33, THI = 37, SHI = 37, AH = 5, HK = 1.22, HANDK = 1.2;
export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], p.hip[2] || 0], p.yaw, p.lean, [0, 0, 0], p.roll), ch = frameOf(pel.at(0, 13, 0), p.yaw + p.twist, p.lean + p.bend, [0, 0, 0], p.roll), nk = ch.at(2, 30, 0), hd = frameOf(V.add(V.add(nk, ch.U, 9 + p.nk), ch.F, 11 + p.nk * 0.6), p.yaw + p.twist * 0.5 + p.hy, p.hn, [0, 0, 0], p.roll * 0.6 + p.hr);
  const arm = (s, h, e) => { const top = ch.at(-1, 24, s * 14), k = ik3(top, [h[0], -h[1], h[2]], UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)) }; };
  const leg = (s, f, k) => { const top = pel.at(0, -3, s * 6.4), q = ik3(top, [f[0], -(AH + f[1]), f[2]], THI, SHI, [1, -0.05, s * 0.25]); return { top, kn: q.mid, an: q.end, fr: frameOf(q.end, p.yaw + s * 8, k) }; };
  return { p, pel, ch, nk, hd, aN: arm(1, p.hN, p.eN), aF: arm(-1, p.hF, p.eF), lN: leg(1, p.fN, p.kN), lF: leg(-1, p.fF, p.kF) };
}
const gold = (dv = 0) => (q, n, v) => ({ R: GOLD, v: v * 0.92 + dv + 0.04 + glint(n, 10) * 0.34, cuts: CG });
const cloth = (R, dv = 0) => (q, n, v) => ({ R, v: v + dv, cuts: R.length > 5 ? C6 : C5 });
const jingle = (add, name, o, r = 2.7) => add(name, [ell(o, [r, r, r], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 0)], (q, n, v) => (abs(q[1] - o[1] - 0.6) < 0.6 ? { R: GOLD, v: 0.14, cuts: CG } : gold(0.1)(q, n, v)), { eps: 0.35 });

// a gloved hand with very long fingers. w the wrist, D the way it points, N the way its palm looks, c: how far shut, one number or five (four fingers from the first, and the thumb)
export function longHand(w, D, N, c, k = 1) {
  N = V.unit(V.sub(N, V.mul(D, V.dot(N, D)))); const X = V.unit(V.cross(D, N)), at = (d, s, n) => V.add(V.add(V.add(w, D, d * k), X, s * k), N, n * k), O = [cone(at(1, 0, 0), at(8, 0, 0.4), 3.4 * k, 4.4 * k, 0), ell(at(8, 0, 0.4), [4.4 * k, 5.4 * k, 2.8 * k], { F: D, U: X, N }, 2)], C = Array.isArray(c) ? c : [c, c, c, c, c * 0.8], tips = [], rings = [];
  for (let i = 0; i < 4; i++) { const s = (i - 1.5) * 2.7, L = [8.4, 9.6, 9, 7.2][i] * k, q = C[i], a = [6 + 62 * q, 14 + 140 * q, 20 + 200 * q].map((x) => x * rad), fan = (i - 1.5) * 0.12 * (1 - q); let b = at(11, s, 0.4); const dir = (t) => V.unit(V.add(V.add(V.mul(D, cos(t)), N, sin(t)), X, fan)); const P = [b]; for (let j = 0; j < 3; j++) { b = V.add(b, dir(a[j]), L * [0.94, 0.8, 0.62][j]); P.push(b); } O.push(cone(P[0], P[1], 1.7 * k, 1.5 * k, 0.6), cone(P[1], P[2], 1.6 * k, 1.3 * k, 0.2), cone(P[2], P[3], 1.3 * k, 0.8 * k, 0.2)); tips.push(P[3]); rings.push(V.mix(P[1], P[2], 0.5)); }
  { const q = C[4], b = at(4, -4.6, 1), m = V.add(V.add(b, V.unit(V.add(V.add(D, X, -0.9), N, 0.5)), 7 * k), N, q * 2 * k), e = V.add(V.add(m, V.unit(V.add(V.mul(D, 1), N, 0.3 + q)), 6.6 * k), X, q * 4 * k); O.push(cone(b, m, 2 * k, 1.6 * k, 0.6), cone(m, e, 1.5 * k, 0.9 * k, 0.2)); tips.push(e); rings.push(V.mix(m, e, 0.3)); }
  return { O, tips, rings, palm: at(9, 0, 3) };
}
export function man(p) {
  const S = solve(p), { pel, ch } = S, G = [], mk = {}, add = (name, solids, mat, o = {}) => G.push({ name, solids, mat, eps: 0.5, ao: 0.5, cast: 0.16, ...o });
  // his legs: one hose red, the other violet; a garter; a shoe with a long toe and a bell on it
  for (const [L, id, far] of [[S.lF, 'F', 1], [S.lN, 'N', 0]]) { const dv = far ? -0.12 : 0.05, d = V.unit(V.sub(L.an, L.kn)), f = L.fr, R = far ? VIO : RED;
    add('leg' + id, [cone(L.top, V.mix(L.top, L.kn, 0.5), 7.4, 6, 0), cone(V.mix(L.top, L.kn, 0.5), L.kn, 6, 4.2, 3), ell(V.add(L.kn, [0.6, 0, 0.6]), [4.6, 4.8, 4.4], pel, 1.6), cone(L.kn, V.add(L.kn, d, 11), 3.8, 4.8, 2), cone(V.add(L.kn, d, 11), L.an, 4.8, 2.5, 2)], (q, n, v) => { const t = V.dot(V.sub(q, L.kn), d); if (t > 4 && t < 6.6) return { R: GOLD, v: v + dv + 0.1, cuts: CG }; return { R, v: v + dv + (t > 7 && abs(mod(t, 8) - 4) < 0.5 && t < 0 ? 0 : 0), cuts: C6 }; }, { selfSeam: 4 });
    add('shoe' + id, [ell(f.at(1, -0.6), [5.4, 3.8, 4], f, 0), cone(f.at(4, -1.6), f.at(14, -3), 3.6, 2, 2), cone(f.at(14, -3), f.at(20, -0.6), 2, 1.4, 1), cone(f.at(20, -0.6), f.at(21.4, 4), 1.4, 0.9, 1), box(f.at(-2.6, -4), [2.4, 1.6, 2.8], f, 0.6, 0)], (q, n, v) => { const [a, h] = f.inv(q); if (h > 1.4 && a < 5) return { R: GOLD, v: v + dv + 0.1, cuts: CG }; return { R: INK, v: v + dv + 0.24 + glint(n, 9) * 0.4, cuts: C6 }; }, { eps: 0.4 }); jingle(add, 'toe' + id, f.at(20.6, 6.6), 2.3); mk['ft' + id] = f.at(4, -2); mk['kn' + id] = L.kn; }
  // his trunk: a narrow waistcoat with gold buttons, the coat over it, cut away in front
  { const c = (f, u, r = 0) => ch.at(f, u, r); add('trunk', [ell(pel.at(0, 2), [8.6, 9, 9.6], pel, 0), cone(pel.at(0, 6), c(0, 6), 7.8, 9.4, 4), ell(c(0.4, 13), [10.4 + p.br, 12, 12.6], ch, 5), ell(c(-2.6, 22), [9.4, 8.6, 14], ch, 5)], (q, n, v) => { const [f, u, r] = ch.inv(q), a = atan2(r, f + 2), w = 0.5 - clamp(u / 60) * 0.5, e = abs(a) - (0.42 + clamp((20 - u) / 40) * 0.8); if (e < 0) { if (abs(r) < 1.3 && mod(u + 40, 5.4) < 2.5) return { R: GOLD, v: v + 0.26, cuts: CG }; return { R: RED, v: v - 0.02 - (mod(u + 40 + abs(r) * 0.8, 8) < 1 ? 0.12 : 0), cuts: C6 }; } if (e < 0.16) return { R: GOLD, v: v + 0.06, cuts: CG }; void w; return { R: COAT, v: v + 0.08, cuts: C5 }; }, { selfSeam: 4 });
    // the coat's lapel, turned out, and its collar
    // a ruff, pleated, that his head sits on like something on a plate
    const O = [], N = 40, rf = (t) => { const g = t / N * 2 * PI, z = (t % 2 ? 1 : -1) * 1.5; return V.add(V.add(V.add(S.nk, ch.U, 2.4 + z), ch.F, 3 + cos(g) * 11.6), ch.N, sin(g) * 12.4); }; for (let i = 0; i < N; i++) O.push(cone(rf(i), rf(i + 1), 1.8, 1.8, 0.3)); O.push(ell(V.add(V.add(S.nk, ch.U, 2.4), ch.F, 3), [10.6, 2.4, 11.2], ch, 1)); add('ruff', O, (q, n, v) => { const d = V.sub(q, V.add(S.nk, ch.F, 3)), a = atan2(V.dot(d, ch.N), V.dot(d, ch.F)), r = hypot(V.dot(d, ch.N), V.dot(d, ch.F)); return { R: ERM, v: v + 0.14 - (mod(a * N / (4 * PI), 1) < 0.42 && r > 6 ? 0.26 : 0), cuts: C5 }; }, { eps: 0.4, selfSeam: 2.6 }); mk.chest = c(8, 14); mk.waist = pel.at(-6, 6); }
  // his arms, in the coat's narrow sleeves, puffed at the shoulder; a cuff turned back, with lace; the glove
  for (const [A, id, far] of [[S.aF, 'F', 1], [S.aN, 'N', 0]]) { const dv = far ? -0.1 : 0.1, u = V.unit(V.sub(A.el, A.top)), d = A.d;
    add('sleeve' + id, [ell(V.add(A.top, u, 2), [7.8, 7.8, 7.8], ch, 0), cone(V.add(A.top, u, 4), V.add(A.top, u, 13), 7.4, 5, 3), cone(V.add(A.top, u, 13), A.el, 5, 4.2, 2), cone(A.el, V.add(A.el, d, FOA - 8), 4.4, 4, 1.4)], (q, n, v) => { const t = V.dot(V.sub(q, A.top), u), w = V.sub(q, A.top), g = atan2(V.dot(w, [0, 0, 1]), V.dot(w, V.unit(V.cross(u, [0, 0, 1])))); if (t < 11 && mod(g * 5 / PI + 0.3, 1) < 0.32) return { R: RED, v: v + dv, cuts: C6 }; if (t > 11 && t < 13.4 && V.dot(V.sub(q, A.el), u) < 0) return { R: GOLD, v: v + dv, cuts: CG }; return { R: COAT, v: v + dv, cuts: C5 }; }, { selfSeam: 4 });
    add('cuff' + id, [cone(V.add(A.el, d, FOA - 12), V.add(A.el, d, FOA - 5), 5.4, 7, 0)], (q, n, v) => { const t = V.dot(V.sub(q, A.el), d) - FOA + 12; return { R: t > 6.4 || t < 1.2 ? GOLD : RED, v: v + dv, cuts: t > 6.4 || t < 1.2 ? CG : C6 }; }, { eps: 0.4 }); { const O = [], X = V.unit(V.cross(d, [0.1, 0.2, 1])), Y = V.cross(d, X), at = (t) => { const g = t / 14 * 2 * PI; return V.add(V.add(V.add(A.wr, d, -3 + (t % 2 ? 1.6 : -0.6)), X, cos(g) * 6), Y, sin(g) * 6); }; for (let i = 0; i < 14; i++) O.push(cone(at(i), at(i + 1), 1.7, 1.7, 0.4)); O.push(cone(V.add(A.wr, d, -5), V.add(A.wr, d, -2), 4.4, 5.6, 0.6)); add('lace' + id, O, (q, n, v) => ({ R: ERM, v: v + dv + 0.1, cuts: C5 }), { eps: 0.4, selfSeam: 2 }); }
    const D = p['d' + id] ? V.unit([p['d' + id][0], -p['d' + id][1], p['d' + id][2]]) : d, N = p['n' + id] ? V.unit([p['n' + id][0], -p['n' + id][1], p['n' + id][2]]) : [0, 1, 0], hh = longHand(A.wr, D, N, p['c' + id], HANDK); add('hand' + id, hh.O, (q, n, v) => ({ R: GLOVE, v: v + dv + 0.12, cuts: C6 }), { eps: 0.35, selfSeam: 1.3, ao: 0.4 }); add('rings' + id, hh.rings.map((r) => ell(r, [2, 2, 2], ch, 0)), (q, n, v) => ({ R: GOLD, v: v + 0.2, cuts: CG }), { eps: 0.3, noShadow: true }); mk['h' + id] = hh.palm; mk['f' + id] = hh.tips[0]; (mk.tips ||= {})[id] = hh.tips; mk['el' + id] = A.el; if (p.held && id === 'N') { const o = V.add(hh.palm, [6, 8, 6]), f = frameOf(o, p.held[0], p.held[1], [0, 0, 0], p.held[2] || 0); maskOf(add, { ...f, at: (x, y, z = 0) => f.at(x * HK, y * HK, z * HK), inv: (q) => V.mul(f.inv(q), 1 / HK) }, 'smile'); } if (p.bar && id === 'N') bar(add, V.add(hh.palm, N, 1), p.bar, mk); }
  if (p.coil) { const O = [], N = 9; for (let j = 0; j < p.coil; j++) { const c = V.mix(pel.at(0, -4), ch.at(0, 21), j / 6), t = (j % 2 ? 1 : -1) * 2.4, at = (i) => { const g = i / N * 2 * PI; return V.add(V.add(V.add(c, ch.F, cos(g) * 15.6), [0, 0, 1], sin(g) * 21), [0, 1, 0], cos(g + 0.6) * t); }; for (let i = 0; i < N; i++) O.push(cone(at(i), at(i + 1), 1.2, 1.2, 0)); } add('coil', O, (q, n, v) => ({ R: AR.linen, v: v + 0.24, cuts: C5 }), { eps: 0.3 }); }
  add('neck', [cone(ch.at(1, 26), V.add(S.hd.o, S.hd.U, -4), 4.6, 4, 0)], cloth(INK, 0.1)); headM(S, p, add, mk);
  return { S, G, mk };
}
// the cross that the strings are tied to: a long bar and two short ones, gilt at the ends
export function bar(add, o, [a, z = 0], mk = {}, k = 1) { const D = V.unit([cos(a * rad), -sin(a * rad), z]), X = V.unit(V.cross(D, [0.06, 1, 0.1])), at = (d, x) => V.add(V.add(o, D, d * k), X, x * k), B = (P, Q, r) => cone(P, Q, r, r, 0); add('bar', [B(at(-34, 0), at(34, 0), 2.7), B(at(-20, -13), at(-20, 13), 2.2), B(at(20, -13), at(20, 13), 2.2)], (q, n, v) => { const t = V.dot(V.sub(q, o), D), x = V.dot(V.sub(q, o), X); return abs(t) > 30 * k || abs(x) > 10 * k ? { R: GOLD, v: v + 0.1, cuts: CG } : { R: PAL.ENV.wood, v: v + 0.16 - (mod(t, 7) < 1 ? 0.12 : 0), cuts: C6 }; }, { eps: 0.4 }); mk.barA = at(-34, 0); mk.barB = at(34, 0); mk.bar = o; }

// the mask, on the shell of it: h, the space of the head that it is on, or was
export function maskOf(add, h, kind) {
  const K = HK, E = (f, u, r, rs, k) => ell(h.at(f, u, r), V.mul(rs, K), h, k), C = (a, b, x, y, z) => cone(h.at(...a), h.at(...b), x * K, y * K, z), weep = kind === 'weep', oh = kind === 'oh';
    // (his face in Straker's columns: brow, eye, nose, mouth, jaw; a nose and a chin that would like to meet)
    add('mask', [E(4.4, 1.6, 0, [7, 12, 9.8], 0), C([9.4, 4.6, -4.4], [9.4, 4.6, 4.4], 2.2, 2.2, 1.6), C([10.4, 2, 0], [16.4, -2.8, 0], 1.7, 2, 1.2), C([16.4, -2.8, 0], [17.4, -5.6, 0], 1.9, 0.9, 0.6), C([6.4, -8, 0], [10.6, -14, 0], 4.6, 1.9, 2.4), E(7.4, -3, 5, [3, 2.8, 2.8], 1.6), E(7.4, -3, -5, [3, 2.8, 2.8], 1.6)], (q, n, v) => { const [f, u, r] = h.inv(q), a = abs(r); const V0 = { R: MASK, v: v + 0.16 + glint(n, 9) * 0.26, cuts: C6 }, hole = { R: DARK, v: 0, i: 0, fix: 1 };
      if (f < -0.6) return { R: INK, v, cuts: C6 }; const ex = a - 4.5, eu = weep ? 1 - ex * 0.42 : 1.4 + (oh ? 0 : 1.2 - ex * ex * 0.22); if (abs(ex) < (oh ? 2 : 2.7) && abs(u - eu) < (oh ? 2.3 : 1.35)) return hole; if (abs(ex) < 3.6 && abs(u - (weep ? 5.4 - ex * 0.8 : 6.4 - ex * ex * 0.16 + (oh ? 1.4 : 0))) < 0.8) return { R: weep ? VIO : RED, v: 0.4, i: 2, fix: 1 };
      const my = oh ? -8.4 : weep ? -7.2 - a * a * 0.12 : -9.4 + a * a * 0.14; if (f > 3 && (oh ? hypot(a / 0.9, u - my) < 2.8 : a < 6.6 && abs(u - my) < 1.5 - a * 0.1)) return hole; if (f > 3 && a < 7.2 && abs(u - my) < 2.4 - a * 0.1 && !oh) return { R: RED, v: v + 0.1, cuts: C6 };
      if (r > 0 && abs(a - 4.6) * 1.4 + abs(u + 3) < 2.4) return { R: weep ? VIO : RED, v: v + 0.2, cuts: C6 }; if (r > 1 && abs(r - 7.4 - sin(u * 1.4) * 0.8) < 0.5 && u > 3.4 && u < 11) return { R: MASK, v: 0.16, cuts: C6 }; return V0; }, { selfSeam: 2.2, ao: 0.4, eps: 0.45 });
}
// ---------------------------------------------------------------- his head: a black hood, the cap over it, and the mask before it
function headM(S, p, add, mk) {
  const K = HK, h = { ...S.hd, at: (a, b, c = 0) => S.hd.at(a * K, b * K, c * K), inv: (q) => V.mul(S.hd.inv(q), 1 / K) }, E = (f, u, r, rs, k) => ell(h.at(f, u, r), V.mul(rs, K), h, k), C = (a, b, x, y, z) => cone(h.at(...a), h.at(...b), x * K, y * K, z);
  add('hood', [E(-3, 1, 0, [9.6, 11, 10], 0)], cloth(INK, 0.06));
  if (p.mk) maskOf(add, h, p.mk);
  // the cap: red before and violet behind, two long horns, a bell at the end of each, and a band of points over the brow
  const cp = (q, n, v) => { const [f, u, r] = h.inv(q); if (u < 8.6 - abs(r) * 0.1 + (mod(atan2(r, f) * 3.4, 1) < 0.5 ? 0 : 1.6)) return { R: GOLD, v: v + 0.06, cuts: CG }; return { R: f + r * 0.2 > -1 ? RED : VIO, v: v + 0.06, cuts: C6 }; }; add('cap', [E(-2, 9, 0, [10.6, 7.6, 11], 0), C([4, 12, 1], [7, 16, 1], 6, 5.4, 3), C([-6, 12, -1], [-9.6, 15, -1], 6, 5.4, 3)], cp, { selfSeam: 4, keep: (x, y, z) => h.inv([x, y, z])[1] > 6.4 });
  for (const [i, s, R] of [[0, 1, RED], [1, -1, VIO]]) { const O = [], P = [h.at(s * 7.6 - (i ? 2 : 0), 15, s)], sw = p.cp[i] * rad; let a = (i ? 128 : 52) * rad; for (let j = 0; j < 7; j++) { a += (i ? 1 : -1) * (20 + j * 5.4) * rad + sw * 0.3; P.push(V.add(P[j], [cos(a) * (6.6 - j * 0.28), -sin(a) * (6.6 - j * 0.28), s * 0.9])); } for (let j = 0; j < 7; j++) O.push(cone(P[j], P[j + 1], 6.2 - j * 0.72, 5.5 - j * 0.72, 1)); add('horn' + i, O, (q, n, v) => { let m = 1e9, jj = 0; for (let j = 0; j < 8; j++) { const e = V.len(V.sub(q, P[j])); if (e < m) { m = e; jj = j; } } return { R, v: v + 0.08 - (jj % 2 ? 0.1 : 0), cuts: C6 }; }, { selfSeam: 4 }); jingle(add, 'bell' + i, V.add(P[7], [0, 2.8, 0]), 3.4); mk['jing' + i] = P[7]; }
  mk.head = h.at(3, 0); mk.crown = h.at(-2, 18);
}
// ---------------------------------------------------------------- the tails of his coat: two, long, lined with red, a gold bead at each point
function tails(Q, S, mk) {
  const { pel, p } = S, [bk, sw] = p.mt, M = 14, N = 22, LEN = 50; for (const s of [-1, 1]) { const D = []; for (let a = 0; a <= M; a++) { const g = a / M, col = [], w = (0.5 + 1.9 * g) , t0 = pel.at(-8.4 * cos(w * 0.86) + 0.6, 7, s * 10.2 * sin(w * 0.86)); for (let b = 0; b <= N; b++) { const t = b / N, l = LEN * (1 - 0.46 * g ** 1.5), fold = sin(g * 8 + t * 2) * (0.3 + 2 * t); let x = t0[0] - (8 + 6 * (1 - g)) * t ** 0.8 - bk * t ** 1.4 + fold * 0.6, y = t0[1] + l * t - abs(bk) * 0.34 * t * t, z = t0[2] * (1 + 0.5 * t) + s * 1.6 + fold * 0.5 + sw * t; const lim = p.low ? -1 : -4; if (y > lim) { x -= (y - lim) * 0.8; y = lim; } col.push([x, y, z]); } D.push(col); }
    sheet(Q, 'tail' + s, D, (q, v) => { const e = min(q.u, 1 - q.u), k = 1 - q.v; if (q.in) return { R: RED, v: v - 0.06, cuts: C6 }; if (k < 0.05 || e < 0.05) return { R: GOLD, v: v + 0.04, cuts: CG }; return { R: COAT, v: v + 0.1, cuts: C5 }; }, { W, H, OX, OY, ao: 0.3, flip: s > 0 }); const e = D[0][N]; mk['tail' + s] = e; }
}
export const STEP = stepUp([RED, GOLD, ERM, COAT, VIO, MASK, INK]), TRAIL = [PH.violet[2], PH.violet[4], PH.bone[4]];
export const KEYS = ['hN', 'hF', 'fN', 'fF', 'head', 'crown', 'chest', 'waist', 'ftN', 'ftF', 'bar', 'barA', 'barB', 'jing0', 'jing1'];
// the ends of thread at his fingers: cut, and they hang
function threads(L, mk, p) { for (const id of ['F', 'N']) (mk.tips?.[id] || []).forEach((t, i) => { const n = [9, 13, 7, 11, 6][i], s = tan((p.th || 0) * rad); for (let j = 1; j <= n; j++) { const x = round(t[0] + s * j + (j > n - 3 ? 1 : 0)) + OX, y = round(t[1] + j) + OY; if (x > 0 && y > 0 && x < W && y < OY && !L.d[y * W + x]) L.d[y * W + x] = num(THREAD[j > n - 2 ? 1 : id === 'F' ? 2 : 3]); } }); }
const tan = Math.tan;
export function paint(p0) {
  const p = { ...BASE, ...p0 }, B = man(p), Q = new Pic().cast(B.G); tails(Q, B.S, B.mk); Q.shade().tidy(2).seams(1.8); const L = new Img(W, H); Q.bake(L); rim(L, STEP); settle(L); L.outline(OUTLINE); for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0; if (!p.noth) threads(L, B.mk, p); for (const [pts, w, T] of p.smear || []) sweep(L, pts, w, T || TRAIL, OX, OY);
  const at = {}; for (const k of KEYS) if (B.mk[k]) at[k] = [round(B.mk[k][0]), round(B.mk[k][1])]; return { layers: { body: L }, at };
}
void lerp; void noise;
