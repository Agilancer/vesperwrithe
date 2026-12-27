// Maestro Malrec, the first half of him: the king he works (tools/art/bosses/procession_40.mjs bakes them both; the Maestro is _malrec.mjs). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: when the last king died the court's theatre was half way through its winter season, and nobody had told the audience. The Maestro had a king in the property room: limewood, life and a
// quarter, made for the end of a tragedy, where the king comes back. He strung it and sent it on. It opened the council. It danced with the ambassadors' wives. It signed things. Its lips move when
// it is spoken to. It has a very good crown on, because that one is real.
// It weighs nothing, and it does nothing by itself: a string goes tight, and then the hand on the end of it goes up. Let go of, it is a heap of turned wood with a beard.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs): turned limbs with a brass pin at every joint, painted, and the paint is coming off; a real mantle (a sheet) hung from the pins of his shoulders.
// Space: x right, y down, z toward the eye, the floor at y = 0, facing +x. A part's own space is [f, u, r]: ahead, up, out to his near side. The strings themselves are drawn by the game.
import { Img, clamp, lerp } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';
import { sheet } from './_seer_cloth.mjs';

export const W = 300, H = 240, OX = 140, OY = 206;
const Pic = stage(W, H, OX, OY), { sign, sqrt, sin, cos, abs, max, min, PI, hypot, floor, round, atan2 } = Math, EN = PAL.ENV, AR = PAL.ARMS, PH = PAL.PHOBOS, FK = PAL.FOLK;
export const num = (c) => (typeof c === 'number' ? c : parseInt('ff' + c.slice(5, 7) + c.slice(3, 5) + c.slice(1, 3), 16) >>> 0);
export const RED = PH.blood, GOLD = EN.gold, ERM = AR.ivory, WOOD = EN.wood, LIME = FK.cream, FACE = PAL.BOSSES_2.homun, HOSE = FK.cream, SHOE = PH.black, STEEL = PH.plate, VIO = PH.violet, BRASS = EN.bronze, DARK = PH.black, WAX = EN.wax;
export const C6 = [0.14, 0.3, 0.48, 0.66, 0.86], C5 = [0.16, 0.36, 0.58, 0.82], CG = [0.13, 0.3, 0.5, 0.72, 0.94], CB = [0.13, 0.28, 0.44, 0.6, 0.76, 0.93];
export const mod = (a, n) => ((a % n) + n) % n, HV = V.unit([-0.42, -0.62, 1.6]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;

// ---------------------------------------------------------------- the pose
// hip [x, height, z]; yaw; lean, bend (how much further his breast goes), twist, roll; hy hn hr: his head's turn, nod and roll; jaw: how far it has dropped (0..1); neck: how far it is drawn up out of his collar
// fN fF: the feet [x, lift, z]; kN kF how far the toes hang; hN hF: his hands [x, height, z]; eN eF where the elbows go; sw: the sabre [degrees up from ahead, out to the eye]; head: 0 he has none
// mt: the mantle, [how far its foot is blown back, how far it has swung]; low: things lie on the floor (a heap)
export const BASE = { hip: [0, 47, 0], yaw: 38, lean: 5, bend: 8, twist: 0, roll: 0, hy: -10, hn: 10, hr: 5, jaw: 0.15, neck: 1, fN: [-6, 0, 8], fF: [9, 2, -7], kN: 14, kF: 30, hN: [28, 68, 27], hF: [-37, 86, -25], eN: [-0.5, -1, 0.7], eF: [-0.4, -1, -0.5], sw: [40, 0.15], head: 1, crown: 1, mt: [0, 0], low: 0, sword: 1, smear: null };
export const UPA = 20, FOA = 19, THI = 22, SHI = 22, AH = 5, KH = 1.2;
export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], p.hip[2] || 0], p.yaw, p.lean, [0, 0, 0], p.roll), ch = frameOf(pel.at(0, 12, 0), p.yaw + p.twist, p.lean + p.bend, [0, 0, 0], p.roll), nk = ch.at(1, 25 + p.neck, 0), hd = frameOf(nk, p.yaw + p.twist * 0.5 + p.hy, p.lean * 0.4 + p.hn, [0, -13 * KH, 0], p.roll + p.hr);
  const arm = (s, h, e) => { const top = ch.at(0, 19, s * 15), k = ik3(top, [h[0], -h[1], h[2]], UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)) }; };
  const leg = (s, f, k) => { const top = pel.at(0, -3, s * 7.5), q = ik3(top, [f[0], -(AH + f[1]), f[2]], THI, SHI, [1, -0.05, s * 0.3]); return { top, kn: q.mid, an: q.end, fr: frameOf(q.end, p.yaw + s * 6, k) }; };
  return { p, pel, ch, nk, hd, aN: arm(1, p.hN, p.eN), aF: arm(-1, p.hF, p.eF), lN: leg(1, p.fN, p.kN), lF: leg(-1, p.fF, p.kF) };
}
// ---------------------------------------------------------------- what he is made of
// paint on wood: where it has come off, the wood; the edge of that a step darker. a, b: along and round it, px
const chip = (a, b, sd, lim = 0.7) => { const w = noise(a * 0.2 + sd * 3, b * 0.24 + 7, sd) * 0.7 + noise(a * 0.5, b * 0.6 + sd, sd + 5) * 0.3; return w > lim ? 2 : w > lim - 0.035 ? 1 : 0; };
const painted = (R, cuts, o, dv, sd, lim, f = null) => (q, n, v) => { const d = V.sub(q, o), c = chip(d[1], d[0] + d[2] * 0.6, sd, lim), m = f && f(q, n, v); if (m) return m; if (c === 2) return { R: WOOD, v: v + dv + 0.12 - (mod(d[1] + d[0] * 0.2, 3.4) < 0.9 ? 0.16 : 0), cuts: C6 }; return { R, v: v + dv + glint(n, 16) * 0.24 - (c ? 0.2 : 0), cuts }; };
const gold = (dv = 0) => (q, n, v) => ({ R: GOLD, v: v * 0.92 + dv + 0.04 + glint(n, 10) * 0.34, cuts: CG });

// the curtain, come down on top of him: what is under it can be made out, and the crown comes through
function veiled(p) {
  const S = solve(p), { ch, hd, pel } = S, G = [], mk = {}, add = (name, solids, mat, o = {}) => G.push({ name, solids, mat, eps: 0.8, ao: 0.6, cast: 0.16, ...o }), K = KH, h = (f, u, r = 0) => hd.at(f * K, u * K, r * K), fl = (q, k = 1) => [pel.o[0] + (q[0] - pel.o[0]) * k, -9, q[2] * k];
  for (const L of [S.lF, S.lN]) { const f = L.fr; add('shoe' + (L === S.lN ? 'N' : 'F'), [ell(f.at(1, -0.6), [5, 3.8, 4], f, 0), cone(f.at(4, -1.4), f.at(11, -2.6), 3.6, 2.4, 2), cone(f.at(11, -2.6), f.at(13.6, -0.6), 2, 1, 1), box(f.at(-2.4, -4), [2.4, 1.6, 2.8], f, 0.6, 0)], (q, n, v) => ({ R: f.inv(q)[0] > 3 && f.inv(q)[0] < 6 ? GOLD : RED, v: v + 0.1, cuts: C6 }), { eps: 0.4 }); }
  const sol = [ell(h(-0.6, 15), [13 * K, 7 * K, 13 * K], hd, 0), ell(h(0, 3), [13.4 * K, 14 * K, 12.6 * K], hd, 6), cone(h(8, 1), h(14.6, -3), 4 * K, 3 * K, 4), ell(ch.at(-1, 17), [15, 10, 20], ch, 9), cone(ch.at(0, 12), [pel.o[0], -14, 0], 17, 24, 8)], tops = []; for (let i = 0; i < 6; i++) { const g = i / 6 * 2 * PI + 0.35; sol.push(cone(h(cos(g) * 9 - 0.6, 15, sin(g) * 9), h(cos(g) * 11.6 - 0.6, 25, sin(g) * 11.6), 4 * K, 1.5 * K, 3)); tops.push(h(cos(g) * 12 - 0.6, 26, sin(g) * 12)); }
  for (const A of [S.aN, S.aF]) { const w = V.add(A.wr, A.d, 5); sol.push(cone(A.top, A.el, 9, 8, 7), cone(A.el, w, 8, 6.4, 5), cone(w, fl(w, 0.92), 5, 7, 6)); for (const [a, b, t] of [[A.top, A.el, 0.6], [A.el, w, 0.05], [A.el, w, 0.36], [A.el, w, 0.68]]) { const c = V.mix(a, b, t); sol.push(cone(c, fl(c, 1.04), 4.6, 6.4, 7)); } }
  const o = pel.o; add('veil', sol, (q, n, v) => { const y = -q[1]; if (y < 10.6) return { R: GOLD, v: v + (mod(q[0] + q[2] * 0.5, 2.6) < 1 ? -0.24 : 0.08), cuts: CG }; if (y < 14 && y > 12) return { R: GOLD, v, cuts: CG }; const a = atan2(q[2], q[0] - o[0]) * 11 / PI, m = mod(a + y * 0.012, 1), u = (m < 0.24 ? -0.17 : m < 0.4 ? -0.06 : m > 0.62 && m < 0.8 ? 0.09 : 0) * (y < -o[1] + 30 ? 1 : 0.35); return { R: RED, v: v + 0.02 + u, cuts: C6 }; }, { selfSeam: 4, holes: [ell(h(12, 1, 5), [5, 4.2, 4.6], hd, 0), ell(h(12, 1, -5), [5, 4.2, 4.6], hd, 0), ell(h(13, -10, 0), [4.6, 3 + p.jaw * 4, 5], hd, 0)],
    bump: (x, y, z) => { const t = clamp((o[1] - 30 - y) / -60), a = atan2(z, x - o[0]); return (sin(a * 8 + y * 0.03) * 1.7 + sin(a * 3 + 1) * 1) * t; }, keep: (x, y, z) => y < -7.4 + 1.6 * sin(atan2(z, x - o[0]) * 6) }); mk.crown = h(0, 26); mk.head = h(4, 3); mk.chest = ch.at(8, 8); mk.back = ch.at(-8, 18); mk.hN = S.aN.wr; mk.hF = S.aF.wr; mk.temple = mk.head; mk.knN = S.lN.kn; mk.knF = S.lF.kn; void tops;
  return { S, G, mk, post: () => {}, sheets: () => {} };
}
export function puppet(p) {
  if (p.veil) return veiled(p);
  const S = solve(p), { pel, ch, hd } = S, G = [], mk = {}, add = (name, solids, mat, o = {}) => G.push({ name, solids, mat, eps: 0.5, ao: 0.5, cast: 0.16, ...o });
  // his legs: white hose on turned wood, a brass ball for a knee, garters, court shoes with a red heel
  for (const [L, id, far] of [[S.lF, 'F', 1], [S.lN, 'N', 0]]) { const dv = far ? -0.17 : 0.04, u = V.unit(V.sub(L.kn, L.top)), d = V.unit(V.sub(L.an, L.kn)), f = L.fr;
    add('thigh' + id, [cone(V.add(L.top, u, 6), V.add(L.kn, u, -3), 4.4, 3.4, 0)], painted(HOSE, C5, L.top, dv, 3 + far, 0.74));
    add('knee' + id, [ell(L.kn, [4.1, 4.1, 4.1], pel, 0)], gold(dv)); 
    add('shin' + id, [cone(V.add(L.kn, d, 3.4), V.add(L.kn, d, 9), 3.2, 4.7, 0), cone(V.add(L.kn, d, 9), L.an, 4.7, 2.6, 2)], painted(HOSE, C5, L.kn, dv, 5 + far, 0.72, (q, n, v) => (V.dot(V.sub(q, L.kn), d) < 5.4 && V.dot(V.sub(q, L.kn), d) > 3.6 ? { R: RED, v: v + dv + 0.1, cuts: C6 } : null)), { selfSeam: 3 });
    add('shoe' + id, [ell(f.at(1, -0.6), [5, 3.8, 4], f, 0), cone(f.at(4, -1.4), f.at(11, -2.6), 3.6, 2.4, 2), cone(f.at(11, -2.6), f.at(13.6, -0.6), 2, 1, 1), box(f.at(-2.4, -4), [2.4, 1.6, 2.8], f, 0.6, 0)], (q, n, v) => { const [a, h, r] = f.inv(q); if (a < 1 && h < -2.6) return { R: GOLD, v: v + dv, cuts: CG }; if (a > 3 && a < 6.4 && h > 0.4 && abs(r) < 3) return { R: GOLD, v: v + dv + 0.2 - (abs(a - 4.7) < 0.7 && abs(r) < 1.4 ? 0.5 : 0), cuts: CG }; return { R: RED, v: v + dv + 0.08 + glint(n, 9) * 0.3, cuts: C6 }; }, { eps: 0.4 }); mk['kn' + id] = L.kn; mk['ft' + id] = f.at(4, -2); }
  // his trunk hose: panes of red over gold, puffed
  for (const [L, id, far] of [[S.lF, 'F', 1], [S.lN, 'N', 0]]) { const c = V.add(L.top, V.unit(V.sub(L.kn, L.top)), 4.6), dv = far ? -0.14 : 0.03, u = V.unit(V.sub(L.kn, L.top)); add('hose' + id, [ell(c, [10, 10.4, 9.6], pel, 0)], (q, n, v) => { const d = V.sub(q, c), a = atan2(V.dot(d, pel.N), V.dot(d, pel.F)), t = V.dot(d, u); if (t > 7.6) return { R: GOLD, v: v + dv + 0.06, cuts: CG }; return mod(a * 4.2 / PI + 0.2, 1) < 0.36 ? { R: GOLD, v: v + dv - 0.12, cuts: CG } : { R: RED, v: v + dv + 0.04, cuts: C6 }; }, { selfSeam: 4 }); }
  // the trunk of him: a carved doublet, peascod, gold frogs down the front, a belt
  { const c = (f, u, r = 0) => ch.at(f, u, r); add('trunk', [ell(pel.at(0, 4), [9.6, 8, 10.4], pel, 0), ell(c(1.4, 5), [11.4, 11, 12], ch, 4), ell(c(0, 14), [9.6, 8.6, 14.4], ch, 5)], (q, n, v) => { const [f, u, r] = ch.inv(q), d = V.sub(q, ch.o), c2 = chip(d[1], d[0], 11, 0.76); if (f > 3 && abs(r) < 5.2 && u > -2 && u < 19) { const b = mod(u + 30, 5.4); if (abs(r) < 1.5 && b < 2.6) return { R: GOLD, v: v + 0.22, cuts: CG }; if (b > 0.7 && b < 2) return { R: GOLD, v: v + 0.02, cuts: CG }; } if (c2 === 2) return { R: WOOD, v: v + 0.12, cuts: C6 }; return { R: RED, v: v + 0.02 + glint(n, 14) * 0.24 - (c2 ? 0.16 : 0), cuts: C6 }; }, { selfSeam: 4 });
    add('belt', [ell(pel.at(0, 6.6), [10.8, 2.4, 11.6], pel, 0)], (q, n, v) => { const [f, , r] = pel.inv(q); return f > 6 && abs(r) < 3 ? { R: GOLD, v: v + 0.2 - (abs(r) < 1 ? 0.5 : 0), cuts: CG } : { R: SHOE, v: v + 0.2, cuts: C6 }; }, { eps: 0.4 });
    // the ermine about his shoulders
    const O = []; for (let i = 0; i < 18; i++) { const a = (t) => { const w = t / 18 * 2 * PI; return c(cos(w) * 9.6 + 0.6, 20.4 - 3.4 * abs(sin(w)) - max(0, cos(w)) * 3.4, sin(w) * 14.4); }; O.push(cone(a(i), a(i + 1), 5, 5, 2)); } const fur = (q, n, v) => { const [f, u, r] = ch.inv(q), w = atan2(r, f), a = w * 17, k = floor((a + 60) / 7.2), x = mod(a + 60, 7.2) - 3.6, y = u - 16.4 + 2.8 * abs(sin(w)) + max(0, cos(w)) * 2.6 + (k % 2 ? 2.6 : -1.6); if (abs(x) < 1.1 && y < 1.4 && y > -2.6) return { R: SHOE, v: 0.2, cuts: C6 }; return { R: ERM, v: v + 0.1 - (noise(a * 0.5, u * 0.3, 3) > 0.64 ? 0.14 : 0), cuts: C5 }; }; add('ermine', O, fur, { selfSeam: 4, eps: 0.8 }); }
  // his arms: the coat's sleeve on a turned limb, a ball at the elbow, a gold cuff, a carved hand
  for (const [A, id, far] of [[S.aF, 'F', 1], [S.aN, 'N', 0]]) { const dv = far ? -0.16 : 0.05, u = V.unit(V.sub(A.el, A.top)), d = A.d;
    add('uarm' + id, [ell(V.add(A.top, u, 1), [6.8, 6.8, 6.8], ch, 0), cone(V.add(A.top, u, 3), V.add(A.el, u, -3.4), 6, 3.8, 3)], painted(RED, C6, A.top, dv, 21 + far, 0.74, (q, n, v) => { const t = V.dot(V.sub(q, A.top), u); return t > UPA - 6.4 && t < UPA - 4.4 ? { R: GOLD, v: v + dv + 0.1, cuts: CG } : null; }), { selfSeam: 4 }); add('elb' + id, [ell(A.el, [3.7, 3.7, 3.7], ch, 0)], gold(dv));
    add('farm' + id, [cone(V.add(A.el, d, 3), V.add(A.el, d, FOA - 6), 3.6, 4.6, 0)], painted(RED, C6, A.el, dv, 31 + far, 0.74), { selfSeam: 4 }); add('cuff' + id, [cone(V.add(A.el, d, FOA - 7.4), V.add(A.el, d, FOA - 3), 5, 6.4, 0)], (q, n, v) => { const t = V.dot(V.sub(q, A.el), d) - FOA + 7.4; return t > 2.6 ? { R: ERM, v: v + dv + 0.1, cuts: C5 } : { R: GOLD, v: v + dv + 0.06, cuts: CG }; }, { eps: 0.4 });
    const sw = p.sword && !far, a = sw ? p.sw : null, D = a ? V.unit([cos(a[0] * rad), -sin(a[0] * rad), a[1] || 0]) : d, hh = V.add(A.wr, d, 3.6), fr = { F: D, U: V.unit(V.cross(D, V.unit(V.cross([0, 0, 1], D)))), N: [0, 0, 1] }; fr.N = V.unit(V.cross(fr.F, fr.U)); const at = (x, y, z = 0) => V.add(V.add(V.add(hh, fr.F, x), fr.U, y), fr.N, z);
    if (sw) { // the sabre of the theatre: wood, silvered, and it has been used
      const B = [], n = 8, cv = (t) => [6 + t * 47, 5.4 * t * t]; for (let i = 0; i < n; i++) { const [x0, y0] = cv(i / n), [x1, y1] = cv((i + 1) / n), t = i / n; B.push(cone(at(x0, -y0), at(x1, -y1), lerp(2.7, 2.2, t) * (i === n - 1 ? 1 : 1), i === n - 1 ? 0.5 : lerp(2.7, 2.2, t + 1 / n), 0.6)); } mk.tip = at(53, -5.4); mk.mid = at(30, -2);
      add('blade', B, (q, n2, v) => { const e = V.dot(V.sub(q, hh), fr.U) + 5.4 * clamp((V.dot(V.sub(q, hh), fr.F) - 6) / 47) ** 2; return { R: STEEL, v: v + 0.16 + (e < -0.6 ? 0.3 : e > 1 ? -0.22 : 0), cuts: [0.1, 0.22, 0.36, 0.52, 0.7, 0.9] }; }, { eps: 0.35, noShadow: true });
      const O = [cone(at(4.6, -5), at(4.6, 5), 1.6, 1.6, 0), cone(at(4.6, -5), at(-4.6, -5.6), 1.3, 1.1, 0.6), ell(at(-6.4, -0.4), [2.4, 2.4, 2.4], fr, 0), cone(at(-5, 0), at(5, 0), 1.6, 1.6, 0)]; add('hilt', O, gold(0.08), { eps: 0.35 }); }
    // the hand: four fingers carved in one, and a thumb
    const O = sw ? [ell(hh, [3.6, 4.4, 4], fr, 0), ...[-2.4, 0, 2.4].map((x) => cone(at(x, 3, 2), at(x, -3, 3.2), 1.5, 1.4, 0.4))] : [ell(V.add(hh, d, 0.6), [4.2, 3.6, 3], frameOf(hh, 0, 0), 0)]; if (!sw) { const X = V.unit(V.cross(d, [0, 0, 1])), c0 = V.add(hh, d, 2); for (let i = 0; i < 4; i++) { const s = (i - 1.5) * 1.9, e = V.add(V.add(V.add(c0, d, 6.4 - abs(i - 1.2) * 0.7), X, s * 1.1 + 0.6), [0, 1.4, 0]); O.push(cone(V.add(c0, X, s), e, 1.5, 1.2, 0.4)); } O.push(cone(V.add(hh, X, -3), V.add(V.add(hh, X, -5.4), d, 4.4), 1.5, 1.1, 0.6)); }
    add('hand' + id, O, (q, n, v) => ({ R: FACE, v: v + dv + 0.14, cuts: C6 }), { eps: 0.35, selfSeam: 1.4 }); mk['h' + id] = V.add(hh, [0, -4, 0]); mk['el' + id] = A.el; mk['sh' + id] = A.top; }
  // his neck is a peg in a hole
  add('peg', [cone(ch.at(0.4, 20), V.add(S.nk, ch.U, 3), 3.4, 3.2, 0)], (q, n, v) => ({ R: WOOD, v: v + 0.1 - (mod(ch.inv(q)[1], 3) < 0.9 ? 0.2 : 0), cuts: C6 })); mk.peg = S.nk; mk.chest = ch.at(8, 8); mk.back = ch.at(-8, 18);
  if (p.head) head(S.hd, p, add, mk);
  return { S, G, mk, post: (L, Q) => p.head && face(L, Q, S.hd, p), sheets: (Q) => p.low < 2 && mantle(Q, S) };
}
// ---------------------------------------------------------------- his head: limewood, white lead and two spots of rouge; glass eyes; the jaw is a separate piece and runs in two slots
export function head(hd0, p, add, mk) {
  const K = KH, h = { ...hd0, at: (a, b, c = 0) => hd0.at(a * K, b * K, c * K), inv: (q) => V.mul(hd0.inv(q), 1 / K) }, E = (f, u, r, rs, k) => ell(h.at(f, u, r), V.mul(rs, K), hd0, k), J = p.jaw * 5.4, C = (a, b, x, y, z) => cone(a, b, x * K, y * K, z);
  const skin = (q, n, v) => { const [f, u, r] = h.inv(q), a = abs(r), ck = hypot(f - 5.2, (u + 2.4) * 1.05, (a - 6.6) * 0.7); if (ck < 3) return { R: RED, v: 0.7, i: ck < 2 ? 4 : 5, fix: 1 }; const c = chip(u * 1.2, f + r, 41, 0.74); if (c === 2 && u > 3) return { R: WOOD, v: v + 0.16, cuts: C6 }; if (abs(a - 5.2) < 0.55 && u < -4.6 && f > 2) return { R: FACE, v: 0.2, cuts: C6 }; return { R: FACE, v: v + 0.16 + glint(n, 9) * 0.2 - (c ? 0.1 : 0), cuts: C6 }; };
  add('skull', [E(-0.6, 3, 0, [10.4, 10.8, 9.4], 0), C(h.at(7, 3.6, -4.4), h.at(7, 3.6, 4.4), 2.6, 2.6, 1.4), E(5.6, -2.4, 5, [4, 3, 2.8], 1.6), E(5.6, -2.4, -5, [4, 3, 2.8], 1.6), C(h.at(5, -4, 0), h.at(7.4, -5, 0), 4.4, 3.4, 2), C(h.at(9, 2.4, 0), h.at(14.6, -2.6, 0), 1.5, 2.3, 1), C(h.at(14.6, -2.6, 0), h.at(10, -3.6, 0), 2.2, 1.6, 0.8)], skin, { selfSeam: 2.4, ao: 0.5, holes: [E(8.4, 0.6, 4.2, [2.8, 2.5, 2.9], 0), E(8.4, 0.6, -4.2, [2.8, 2.5, 2.9], 0)] });
  if (J > 0.8) add('maw', [C(h.at(3, -7, 0), h.at(7.6, -7.4, 0), 4, 3.4, 0)], () => ({ R: SHOE, v: 0, i: 0, fix: 1 }), { noShadow: true });
  // the jaw, and the false beard glued to it; the moustaches on the lip
  const wool = (w0) => (q, n, v) => { const [f, u, r] = h.inv(q); return { R: WAXW, v: v + 0.12 + (mod(f * 0.9 + r * 0.7 + sin(u * 0.6 + w0) * 1.4, 3) < 0.95 ? -0.28 : 0.04), cuts: C5 }; };
  add('jaw', [box(h.at(4.6, -9 - J, 0), [5.6, 2.4, 5.4], hd0, 1.6, 0)], skin, {});
  { const O = []; for (const [f, u, r, a] of [[6, -12, 3.4, 3.6], [6, -12, -3.4, 3.6], [8.6, -11.6, 0, 3.6], [2, -11, 6, 3], [2, -11, -6, 3], [7, -16, 1.6, 3.4], [7.4, -16.4, -1.8, 3], [8, -20, 0.4, 2.4], [8.8, -23, 0.6, 1.4]]) O.push(E(f, u - J, r, [a, a, a], 1.2)); add('beard', O, wool(0), { selfSeam: 1.6, eps: 0.4 }); }
  { const O = []; for (const s of [-1, 1]) O.push(C(h.at(11.4, -5.2, s * 0.6), h.at(9.6, -6.6, s * 5), 1.8, 1.9, 0), C(h.at(9.6, -6.6, s * 5), h.at(7.6, -4.4, s * 9), 1.7, 0.9, 0.6), C(h.at(7.6, -4.4, s * 9), h.at(8.4, -1.6, s * 9.6), 0.9, 0.7, 0.4)); add('lip', O, wool(2), { eps: 0.35, selfSeam: 1.4 }); }
  { const O = []; for (const s of [-1, 1]) for (const [f, u, r, a] of [[-3, 2, 9.4, 3.6], [-5, -3, 9.6, 3.6], [-6, -8, 9.2, 3.4], [-8.4, -1, 6, 4], [-9, -7, 5, 3.8]]) O.push(E(f, u, s * r, [a, a, a], 1.2)); O.push(E(-9.6, 0, 0, [4, 5, 5], 1), E(-10, -7, 0, [3.6, 4.4, 5], 1)); add('curls', O, wool(4), { selfSeam: 1.6, eps: 0.4 }); }
  if (p.crown) crown(h, K, add, 11.6); mk.crown = h.at(0, 24); mk.temple = h.at(0, 10, 9); mk.head = h.at(2, 0);
}
const WAXW = [AR.linen[1], AR.linen[2], AR.linen[3], AR.ray[3], AR.ray[4]];
// the crown: a deep band with stones, five leaves on it, and a red velvet cap that shows between them. h: a head's own space; u: how high it sits
export function crown(h, K, add, u0 = 11.6, R = 10.6) {
  const O = [], at = (g, r, u) => h.at(cos(g) * r - 0.6, u0 + u, sin(g) * r), N = 20; for (let i = 0; i < N; i++) for (const u of [0, 3]) O.push(cone(at(i / N * 2 * PI, R, u), at((i + 1) / N * 2 * PI, R, u), 1.9 * K, 1.9 * K, 0.8));
  for (let i = 0; i < 6; i++) { const g = i / 6 * 2 * PI + 0.35, b = at(g, R + 0.4, 4), t = at(g, R + 2, 11.4); O.push(cone(b, t, 2.6 * K, 0.9 * K, 0.4), ell(at(g, R + 2.2, 13), [1.9 * K, 1.9 * K, 1.9 * K], h, 0)); for (const s of [-1, 1]) O.push(cone(at(g, R + 0.6, 6), at(g + s * 0.3, R + 1.2, 8.6), 1.3 * K, 1.1 * K, 0.4)); }
  add('cap', [ell(h.at(-0.6, u0 + 3, 0), [9.4 * K, 6.6 * K, 9.4 * K], h, 0)], (q, n, v) => ({ R: RED, v: v - 0.06, cuts: C6 })); add('crown', O, (q, n, v) => { const [f, u, r] = h.inv(q), g = atan2(r, f + 0.6), w = mod(g * 6 / (2 * PI) + 0.5 - 0.35 * 6 / (2 * PI), 1) - 0.5, y = u - u0 - 1.4; if (hypot(w * 11, y) < 1.9 && hypot(f + 0.6, r) > R) return { R: mod(round(g * 6 / (2 * PI)), 2) ? AR.jade : RED, v: v + 0.24, cuts: C6 }; return { R: GOLD, v: v * 0.94 + 0.1 + glint(n, 8) * 0.34 - (abs(y + 0) > 2.1 && abs(y) < 2.8 && u < u0 + 5 ? 0.24 : 0), cuts: CG }; }, { eps: 0.35, ao: 0.34 });
}
// his eyes are of glass, and look where he was last pointed; his brows are painted on, and surprised
function face(L, Q, hd0, p) {
  const h = (a, b, c) => hd0.at(a * KH, b * KH, c * KH), sd = hd0.N[2] >= 0 ? 1 : -1, put = (q, c, sl = 4) => { const X = floor(q[0] + OX), Y = floor(q[1] + OY), k = Y * W + X; if (X < 1 || Y < 1 || X >= W - 1 || Y >= H - 1 || !Q.g[k] || Q.z[k] > q[2] + sl) return; const nm = Q.groups[Q.g[k]].name; if (nm !== 'skull') return; L.d[k] = num(c); };
  for (const s of [1, -1]) { const c = h(8, 0.7, s * 4.3), vis = V.dot(hd0.N, [0, 0, s]) > -0.72 || s === sd; if (!vis) continue; const wide = s === sd ? 2 : 1.4; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (abs(x) <= wide && hypot(x / 1.1, y) < 2.4) put([c[0] + x, c[1] + y, c[2]], x > 0 && abs(y) < 1.4 ? DARK[0] : y < -1 ? ERM[2] : ERM[4], 6);
    for (let i = 0; i <= 8; i++) { const t = i / 8, a = h(9.4 - 2.2 * t, 5.6 + 2.2 * sin(t * PI) , s * (1.8 + 6 * t)); put(a, SHOE[1], 5); put([a[0], a[1] + 1, a[2]], SHOE[1], 5); } }
}
// ---------------------------------------------------------------- the mantle: red velvet, an ermine edge, hung from his shoulders and never quite touching his back
function mantle(Q, S) {
  const { ch, p } = S, M = 34, N = 26, D = [], len = p.low ? 44 : 62, [bk, sw] = p.mt; for (let a = 0; a <= M; a++) { const g = (a / M) * 2 - 1, col = [], t0 = ch.at(-3.4 - 4 * cos(g * 1.5), 21.5 - 3.4 * abs(g), -g * 16); for (let b = 0; b <= N; b++) { const t = b / N, fold = sin(g * 9.5 + t * 1.4) * (0.6 + 3 * t) + sin(g * 4 + 1) * 1.6 * t, wide = 1 + 0.5 * t ** 0.8; let x = t0[0] - (0.25 + cos(g * 1.4)) * 15 * t ** 0.7 - bk * t ** 1.5 - 2 * t + fold * 0.8, y = t0[1] + len * t - abs(bk) * 0.3 * t * t, z = t0[2] * wide + fold * 0.4 + sw * t; if (y > -0.6) { x -= (y + 0.6) * 0.8; y = -0.6 - (g + 1) * 0.6; } col.push([x, y, z]); } D.push(col); }
  sheet(Q, 'mantle', D, (s, v) => { const e = 1 - s.v, side = min(s.u, 1 - s.u), k = e * len; if (s.in) return { R: VIO, v: v - 0.02, cuts: C6 }; if (k < 7 || side < 0.045) { const a = s.u * 64, r = floor(k / 3.4); return k < 7 && mod(a + (r % 2) * 3.4, 6.8) < 1.6 && k > 1.6 && k < 5.6 ? { R: SHOE, v: 0.3, cuts: C6 } : { R: ERM, v: v + 0.08, cuts: C5 }; } if (k < 8.6) return { R: GOLD, v: v, cuts: CG }; return { R: RED, v: v + 0.02, cuts: C6 }; }, { W, H, OX, OY, ao: 0.3 });
}
// ---------------------------------------------------------------- the picture
export const STEP = stepUp([RED, GOLD, ERM, WOOD, LIME, FACE, STEEL, VIO, SHOE, WAXW]), TRAIL = [PH.plate[3], PH.plate[4], PH.plate[6]];
// the way his blade came: a crescent, hard tones, only where the picture is empty
export function sweep(L, pts, w, T, ox = OX, oy = OY) { const n = pts.length - 1, R = new Img(L.w, L.h); for (let i = 0; i <= 600; i++) { const t = i / 600, f = t * n, a = min(n - 1, floor(f)), u = f - a, x = lerp(pts[a][0], pts[a + 1][0], u), y = lerp(pts[a][1], pts[a + 1][1], u), r = w * t ** 1.3, c = num(T[t > 0.8 ? 2 : t > 0.45 ? 1 : 0]); for (let j = -ceil(r); j <= ceil(r); j++) for (let k = -ceil(r); k <= ceil(r); k++) if (k * k + j * j <= r * r) R.px(round(ox + x + k), round(oy + y + j), c); } for (let k = 0; k < R.d.length; k++) if (R.d[k] && !L.d[k]) L.d[k] = R.d[k]; }
const ceil = Math.ceil;
export const KEYS = ['crown', 'temple', 'head', 'peg', 'hN', 'hF', 'knN', 'knF', 'ftN', 'ftF', 'back', 'chest', 'tip'];
// the head by itself, turned over: a: how far (degrees). It has its peg on
export function headAlone(a, o = {}) {
  const Q = new Pic(), G = [], mk = {}, add = (name, solids, mat, q = {}) => G.push({ name, solids, mat, eps: 0.5, ao: 0.5, cast: 0.16, ...q }), hd = frameOf([0, -40, 0], o.yaw ?? 24, a, [0, 5, 0]), p = { jaw: o.jaw ?? 0.3, crown: 1 }; add('peg', [cone(hd.at(0, -8), hd.at(0, -18), 3.4, 3, 0)], (q, n, v) => ({ R: WOOD, v: v + 0.1, cuts: C6 })); head(hd, p, add, mk); Q.cast(G).shade().tidy(2).seams(1.8); const L = new Img(W, H); Q.bake(L); rim(L, STEP); settle(L); face(L, Q, hd, p); L.outline(OUTLINE); return { L, ox: OX, oy: OY - 40, crown: mk.crown };
}
// him behind the curtain: the lie of a cloth that is drawn over whatever is there, and pleated everywhere else. reach: how high it is looked at
export const PLT = 17, TILE = 51, PLEAT = [0, 1, 2, 3, 4, 4, 5, 4, 4, 3, 3, 2, 2, 1, 1, 0, 0], FOLDS = [0, 14, 22, 38, 51];   // (a pleat's tones, from its left edge; and where the four pleats of three strips begin, for no two of them are of a width)
export function pleatAt(x, up) {   // up: px over the floor. A pleat leans a little as it comes down, each in its own way, and goes the whole way to the foot
  const X = mod(x, TILE), at = (k) => FOLDS[k] + sin(up * 0.017 + (k % 4) * 2.3) * 1.5; for (let k = -1; k < 5; k++) { const a = k < 0 ? at(3) - TILE : k > 3 ? at(0) + TILE : at(k), b = k < 0 ? at(0) : k > 3 ? at(1) + TILE : k === 3 ? at(0) + TILE : at(k + 1); if (X + 0.5 >= a && X + 0.5 < b) return PLEAT[clamp(floor((X + 0.5 - a) / (b - a) * PLEAT.length), 0, PLEAT.length - 1)]; } return 0;
}
export function behindCloth(p0, phase = 0, reach = 168) {
  const p = { ...BASE, ...p0, sword: 0 }, B0 = puppet(p), Q = new Pic().cast(B0.G), hx = B0.mk.head[0], hy = B0.mk.head[1], HX = PLT * 4, w = HX * 2, h = reach, S = new Float32Array(w * h), I = new Img(w, h), BOT = 8;
  // how far each bit of him comes toward us; and a cloth let down over that: it is held off by what pushes it, falls straight from there, and gives a little to either side
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = x - HX + OX, Y = y - h + OY, k = Y * W + X; S[y * w + x] = X >= 0 && Y >= 0 && X < W && Y < H && Q.g[k] ? max(0, 12 + Q.z[k] * 0.8) * clamp(0.62 + (h - y) / 170, 0, 1) : 0;
    // (his nose is the most of him that there is, and it gets to a cloth before he does)
    const nx = x - HX - hx - 7, ny = y - h - hy - 1, nr = 1 - hypot(nx / (4 + max(0, ny + 8) * 0.24), ny / 9); if (nr > 0) S[y * w + x] += 15 * sqrt(nr) * clamp((ny + 12) / 14, 0.4, 1); }
  let Z = S.slice(); for (let t = 0; t < 420; t++) { const N = new Float32Array(w * h); for (let y = 1; y < h; y++) for (let x = 1; x < w - 1; x++) { const k = y * w + x, dn = y < h - 1 ? Z[k + w] : Z[k - w]; N[k] = max(S[k], 0.5 * Z[k - w] + 0.07 * dn + 0.213 * (Z[k - 1] + Z[k + 1]) - 0.03); } Z = N; }
  for (let t = 0; t < 2; t++) { const N = Z.slice(); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { let s = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) s += Z[(y + j) * w + x + i]; N[y * w + x] = s / 9; } Z = N; }
  const z = (x, y) => Z[clamp(y, 0, h - 1) * w + clamp(x, 0, w - 1)];
  // every pleat goes on down through him: he pulls it flat where he pushes, and what light there is falls on the shape of him
  const T = new Int8Array(w * h).fill(-1); for (let y = 0; y < h - BOT; y++) for (let x = 0; x < w; x++) {
    const up = h - y, d = z(x, y), gx = (z(x + 2, y) - z(x - 2, y)) / 4, gy = (z(x, y + 2) - z(x, y - 2)) / 4, f = clamp((d - 1.5) / 9), t0 = pleatAt(round(x - HX - (x - HX) * 0.34 * f + gx * 1.6 * f) + phase, up), n = V.unit([-gx, -gy, 0.9]), l = clamp(0.52 + 0.62 * (n[0] * -0.5 + n[1] * -0.62 + (n[2] - 0.72) * 0.5)), t = lerp(t0, l * 5.6 - 0.75 + (t0 - 2.4) * (up < 70 ? 0.62 : 0.36), f), i = clamp(round(t), 0, 5); T[y * w + x] = d < 0.9 ? -1 : i; }
  // (hard steps, in patches: nothing by itself)
  for (let q = 0; q < 2; q++) { const N = T.slice(); for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const k = y * w + x; if (T[k] < 0) continue; const c = {}; let b = T[k], m = 0; for (const o of [-w - 1, -w, -w + 1, -1, 1, w - 1, w, w + 1]) { const v = T[k + o]; if (v < 0) continue; c[v] = (c[v] || 0) + 1; if (c[v] > m) { m = c[v]; b = v; } } if ((c[T[k]] || 0) < 3 && m >= 4) N[k] = b; } T.set(N); }
  // (and no fringe to it: what is thinner than three px at the edge of him is the curtain's own)
  { const ok = new Uint8Array(w * h), M = new Uint8Array(w * h); for (let k = 0; k < w * h; k++) ok[k] = T[k] >= 0 && Z[k] >= 2.4 ? 1 : 0; for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { let n = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) n += ok[(y + j) * w + x + i]; if (n === 9 || (y > h - BOT - 3 && n >= 6)) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) M[(y + j) * w + x + i] = 1; } for (let k = 0; k < w * h; k++) if (!M[k]) T[k] = -1; }
  // the three points of his crown, that the cloth is hung up on: one leaf lit, one not, dark between, and a fold run down from each
  { const cx = round(B0.mk.crown[0]) + HX; let cy = 0; while (cy < h - 20 && T[cy * w + cx] < 0) cy++; for (let y = cy - 6; y < cy + 13; y++) for (let x = cx - 18; x <= cx + 18; x++) { const v0 = y - (cy - 6) - round((x - cx) ** 2 / 150); let t = -1; if (v0 >= 11 && v0 < 14) t = x < cx - 6 ? 5 : x < cx + 8 ? 4 : 2; else if (v0 === 14) t = 1; else if (v0 < 11) { for (const q of [-12, 0, 12]) { const u = x - cx - q, v = v0 - (q ? 1 : 0), r = 0.8 + v * 0.5; if (v >= 0 && abs(u) <= r) t = u < -r + 1.6 ? 5 : u < r * 0.1 ? 4 : u < r * 0.6 ? 2 : 1; } if (t < 0 && abs(x - cx) < 13 && v0 > 4) t = 0; else if (t < 0 && T[y * w + x] >= 0) t = 6; } if (t === 6) T[y * w + x] = -1; else if (t >= 0) T[y * w + x] = t; } }
  // and the pleats to either side go round him: put out where he is, and home again within a hand's breadth
  { const D = 15, L = new Float32Array(h).fill(NaN), E = new Float32Array(h).fill(NaN); let top = -1; for (let y = 0; y < h - BOT; y++) for (let x = 0; x < w; x++) if (T[y * w + x] >= 0) { if (top < 0) top = y; if (!(L[y] <= x)) L[y] = x; E[y] = x; }
    for (let y = top - 1; y >= max(0, top - 24); y--) { L[y] = L[top]; E[y] = E[top]; } const mean = (A, y) => { let q = 0, n = 0; for (let k = -7; k <= 7; k++) if (A[y + k] >= 0) { q += A[y + k]; n++; } return n ? q / n : NaN; };
    for (let y = max(0, top - 24); y < h - BOT; y++) { const a = mean(L, y), b = mean(E, y), k = y < top ? (1 - (top - y) / 25) ** 1.6 : 1; for (let x = 0; x < w; x++) { if (T[y * w + x] >= 0) continue; const m = x < (a + b) / 2 ? a - x : x - b, o = x < (a + b) / 2 ? -1 : 1; if (m > D) continue; const s = o * 6 * k * (1 - max(0, m) / D) * (y < top ? min(1, abs(x - (a + b) / 2) / 12) : 1), t = pleatAt(round(x - HX - s) + phase, h - y); T[y * w + x] = clamp(t - (o > 0 && m < 3 && y >= top ? 1 : 0), 0, 5); } } }
  // (nothing alone where he meets them: a tone that has fewer than two of its own beside it takes its neighbours')
  { const full = (x, y) => { const t = T[y * w + x]; return t < 0 ? pleatAt(x - HX + phase, h - y) : t; }; for (let q = 0; q < 3; q++) { const N = T.slice(); for (let y = 1; y < h - BOT - 1; y++) for (let x = 1; x < w - 1; x++) { if (T[y * w + x] < 0) continue; const c = [0, 0, 0, 0, 0, 0], me = full(x, y); for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if (i || j) c[full(x + i, y + j)]++; if (c[me] < 2) N[y * w + x] = c.indexOf(max(...c)); } T.set(N); } }
  for (let y = 0; y < h - BOT; y++) for (let x = 0; x < w; x++) { const i = T[y * w + x]; if (i < 0 || (z(x, y) < 2.4 && i === pleatAt(x - HX + phase, h - y))) continue;
    const e = h - BOT - 1 - y, g = e < 5 || (e > 7 && e < 10); I.d[y * w + x] = num(g ? GOLD[clamp(i - (e < 5 && x % 3 === 0 ? 2 : 0), 0, 4)] : RED[i]); }
  return { img: I, ox: HX, oy: h };
}
// and what is to be seen of him under it
export function feetOnly(p0) { const { layers } = paint({ ...p0, sword: 0 }), L = layers.body, I = new Img(W, 12); for (let y = 0; y < 12; y++) for (let x = 0; x < W; x++) I.d[y * W + x] = L.d[(OY - 11 + y) * W + x]; return { img: I, ox: OX, oy: 11 }; }
export function paint(p0) {
  const p = { ...BASE, ...p0 }, B = puppet(p), Q = new Pic().cast(B.G); B.sheets(Q); Q.shade().tidy(2).seams(1.8); const L = new Img(W, H); Q.bake(L); rim(L, STEP); settle(L); B.post(L, Q); L.outline(OUTLINE); for (let k = (OY + 1) * W; k < L.d.length; k++) L.d[k] = 0; for (const [pts, w, T] of p.smear || []) sweep(L, pts, w, T || TRAIL);
  const at = {}; for (const k of KEYS) if (B.mk[k]) at[k] = [round(B.mk[k][0]), round(B.mk[k][1])]; return { layers: { body: L }, at };
}
void BRASS; void WAX;
