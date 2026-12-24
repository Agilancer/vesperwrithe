// The Mire Ghoul, made again (24 December 2026). What the bog keeps when it keeps a man too long: a toad's belly and a toad's mouth on a
// drowned man's bones, moss for hair, reeds rooted in the hump of his back, his arms hung to his shins and his feet spread to stand on mud.
import { ghoul, V, ell, cone, crv, clamp, hash, rad, INK, mix, stepOf, PAL } from './_ghoul.mjs';
const { FOES_BEASTS: BE, FOES_DEAD: FD, ENV } = PAL;
export const HIDE = BE.mold, BELLY = [BE.mold[0], BE.quill[1], BE.grub[1], BE.grub[2], BE.grub[3], BE.grub[4]], MOSS = BE.leaf, NAIL = [BE.mold[2], BE.tusk[0], BE.tusk[1], BE.tusk[2]], NAILF = [BE.mold[1], BE.mold[2], BE.mold[4], BE.mold[5]], MAW = [BE.petal[0], BE.petal[1], BE.petal[2], BE.petal[3]], EYE = [FD.bile[2], FD.bile[4], FD.bile[5]], REED = [BE.stem[1], BE.stem[2], BE.stem[3], BE.stem[4], BE.stem[5]], CAT = [BE.root[1], BE.root[2], BE.root[3], BE.root[4]], MUD = [ENV.earth[1], ENV.earth[2], ENV.earth[3], ENV.earth[4], ENV.earth[5], BE.bark[5]];
const E = (S, fr, f, u, r, rs, k, o) => ell(fr.at(f, u, r), rs, fr, k, o);
const B = {
  pic: { W: 230, H: 150, OX: 104, OY: 130 }, d: { hs: 6, ah: 4.4, fl: 6.5, wl: 4, cu: [1, 13], neckAt: [7, 6], poll: 6, sa: [2, 5.6], sw: 11 },
  leg: [13.5, 13], legR: [6.8, 5, 4.6, 2.9], foot: 1.28, arm: [17, 17.5], armR: [5, 3.9, 4.3, 2.9], hand: 1.42, finger: 1.02, claw: 0.9, clawW: 2.6, head: 1.12, hinge: [1, -3.4], muz: 13, fat: 15,
  skin: HIDE, cuts: [0.0, 0.16, 0.34, 0.54, 0.76, 0.96], clawN: NAIL, clawF: NAILF, rim: BE.crow[4], smear: [BE.mold[2], BE.mold[4], BE.mold[6], BE.grub[5]],
  trunk(S) {
    const { pel, che, neck, p } = S, b = p.br, sag = p.sag || 0, O = [E(S, che, -1, 0, 0, [11, 13, 12.4], 0), E(S, pel, 0, 0, 0, [8.4, 7.4, 9.6], 4)];
    O.push(ell(V.add(che.at(5.4 + b * 0.5, -10.4, 0), [0, sag, 0]), [12.6 + b, 11.6 + b * 0.5, 12.8 + b * 0.6], che, 3.5, { sg: 'belly' }));   // the belly, with all he has eaten in it
    O.push(E(S, che, -7.4, 5, 0, [8.6, 9, 11], 4, { sg: 'hump' })); for (const s of [1, -1]) O.push(E(S, che, 1.6, 6 - (s < 0 ? p.sh || 0 : 0), 9.4 * s, [6.6, 6.2, 6], 2.5));
    O.push(cone(che.at(2, 6), neck.at(6, 0), 8.4, 7, 4)); for (let i = 0; i < 5; i++) O.push(E(S, che, -12 + Math.abs(i - 1) * 1.1, 9 - i * 5, 0, [2.6, 1.9, 2.4], 1.2, { sg: 'spine' }));
    return O;
  },
  tone: {
    trunk: (S, [f, u, r], q) => { const low = q.sg === 'belly' || f > 7; if (low && f + u * 0.18 > 3.4) { const y = u + f * 0.12; return { R: BELLY, dv: 0.06 + (((y * 0.29) % 1 + 1) % 1 < 0.16 ? -0.24 : 0) + (u < -17 ? -0.1 : 0) }; } if (f > -2 && u > -7 && u < 5 && Math.abs(r) > 5) return { dv: ((u * 0.31 + f * 0.07) % 1 + 1) % 1 < 0.3 ? -0.2 : 0.05 }; return { dv: f < -4 ? -0.05 : 0 }; },   // the ribs show where he is not belly
    leg: (S, l, P, q, n, far) => ({ dv: (q.sg ? -0.03 : 0.02) - (P[1] > -6.5 ? 0.12 : 0) }),   // wet mud to the ankle
    arm: (S, a, P, q) => { const t = q.sg ? clamp(V.dot(V.sub(P, a.elb), V.unit(V.sub(a.wri, a.elb))) / 17) : 0; return { dv: 0.03 - (t > 0.7 ? (t - 0.7) * 0.5 : 0) }; }, hand: () => ({ dv: -0.07 }),
  },
  // a toad's: broad, flat, all mouth, an eye like a boiled egg set up on the corner of it
  skull(S, add) {
    const h = S.head, k = h.k, j = S.jaw, e = (a, b, r, rs, kk, o) => ell(h.at(a, b, r), V.mul(rs, k), h, kk, o), c = (a, b, ra, rb, kk, f = h) => cone(f.at(...a), f.at(...b), ra * k, rb * k, kk);
    add('jaw', [c([1, -5, 5.4], [10.6, -6, 2.6], 2.5, 2, 0, j), c([1, -5, -5.4], [10.6, -6, -2.6], 2.5, 2, 2, j), c([1, -5.4, 0], [9, -6.6, 0], 4, 3, 2.4, j)], { dv: -0.02, eps: 0.5, mat: (P) => ({ R: BELLY, dv: 0.06 }) });
    if (S.p.jaw > 3) add('gullet', [cone(V.mix(h.at(3, -3), j.at(3, -4.6)), V.mix(h.at(9.6, -3), j.at(9.6, -4.6)), (3.4 + S.p.jaw * 0.05) * k, (2.6 + S.p.jaw * 0.05) * k, 0)], { R: MAW, cuts: [0.26, 0.5, 0.78], noShadow: true, noSeam: true });
    add('head', [e(2.4, 1, 0, [7.6, 5, 7.6], 0), c([3, -1.4, 4.6], [12, -1.6, 2.6], 3, 2.3, 2), c([3, -1.4, -4.6], [12, -1.6, -2.6], 3, 2.3, 2), c([5, 0.4, 0], [12.6, -0.6, 0], 4, 2.6, 2), e(12.6, 0.2, 1.4, [1.4, 1.1, 1.2], 0.6), e(0.6, -2.2, 5.6, [4, 4, 2.8], 1.4)], { facet: h, hard: 0.5, eps: 0.5, selfSeam: 3, mat: (P) => { const [a, b] = h.inv(P); return { dv: b > 2 ? 0.08 : b < -2.2 ? 0.05 : 0 }; } });
    for (const s of [-1, 1]) add('orb' + s, [e(4.6, 4, 4.7 * s, [3.3, 3.2, 3], 0), c([1.6, 7.8, 4.9 * s], [8.2, 5, 4.4 * s], 1.5, 1.9, 0.5)], { dv: s < 0 ? -0.2 : 0.06, eps: 0.4, ao: 0.3, noSeam: s > 0 });
  },
  wear({ S, L, Q, J, grp }) {
    const { che, neck, head: h, p } = S, wd = p.wind || 0, T = grp('trunk'), down = [0, 1, 0], back = V.mul(che.F, -1);
    // the reeds in his back: they stand, and they bend the way he does not go
    const root = (f, u, r) => che.at(f, u, r); const R0 = [[-10, 11, 2, 25, -0.42, 0], [-12.4, 7, 4, 21, -0.78, 1], [-8, 13, -1, 19, -0.12, 0], [-13, 2, 5, 15, -1.1, 0], [-11, 9.4, -3, 27, -0.6, 1]];
    for (const [f, u, r, l, a, cat] of R0) { const A = root(f, u, r), x = a - wd * 0.5 + (p.sway || 0) * 0.08, d = V.unit([x, -1, 0]), M = V.add(A, d, l * 0.55), Z = V.add(M, V.unit([x * 1.7 - 0.12, -0.9, 0]), l * 0.5); Q.spike(L, [A, M, Z], cat ? 1.9 : 2.7, REED, { base: 3, up: 0, noLine: r < 0 }); if (cat) Q.lock(L, V.add(M, V.unit([x * 1.7 - 0.12, -0.9, 0]), l * 0.08), x * 1.7 - 0.12, -0.9, 7.6, 4.2, CAT, 2, { root: 0, up: 3, blunt: 1, noLine: true }); }
    // moss: a mantle over the hump and the shoulder, wet, hanging straight
    const set = [], lay = (c, d, flow, len, w, b, up = 3) => { const { s, n } = (() => { const q = skin(T, c, d); return q; })(); if (n[2] < -0.5) return; set.push([s, V.unit(V.add(flow, n, 0.1)), len, w, b, up]); };
    for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) { const t = -8 + k * 27 + (i & 1) * 12, dr = V.add(V.mul(V.add(V.mul(che.U, 1), che.F, -0.55), Math.cos(t * rad)), che.N, Math.sin(t * rad)); if (i > 2 && k > 2) continue; lay(che.at(3 - i * 4.6, 2 - i * 1.4, 0), dr, V.add(V.add(down, back, 0.35 + wd * 0.7), [0, 0, 0.1]), 9 + J(i, k) * 5 + (k === 3 ? 3 : 0), 5.4, 3 + (k === 1 ? 1 : 0) - (i > 2 ? 1 : 0), 3); }
    for (const q of set.sort((a, b) => b[0][1] - a[0][1])) Q.lock(L, q[0], q[1][0], q[1][1], q[2], q[3], MOSS, q[4], { up: q[5], curl: J(Math.round(q[0][0]), 3) * 0.4, root: 0.1 });
    // and what is left of the hair of his head
    for (const [a, b, r, l, w] of [[-2.4, 3.8, 5.4, 11, 4], [-4.4, 1.4, 6, 13, 4.4], [0.4, 5.6, 4.4, 9, 3.6]]) Q.lock(L, h.at(a, b, r), -0.35 - wd * 0.6, 1, l, w, MOSS, 3, { up: 3 });
    // weed off the elbow of either arm
    for (const [a, s] of [[S.aF, 1], [S.aN, 3]]) for (const [t, l] of [[0.05, 9], [0.3, 7]]) Q.lock(L, V.add(V.mix(a.elb, a.wri, t), [0, 2, 0]), -0.2 - wd * 0.5, 1, l, 3.2, MOSS, s, { up: 1 });
  },
  // the mire he lifts, and the mire he lies in
  more(S, add) { const g = S.p.glob; if (!g) return; const a = S.aN.hand.f.at(6, -5, 0), b = S.aF.hand.f.at(6, -5, 0), c = V.mix(a, b), fr = S.che; add('glob', [ell(c, [g, g * 0.86, g], fr, 0), ell(V.add(c, [-g * 0.5, g * 0.3, 1]), [g * 0.6, g * 0.6, g * 0.6], fr, 2), ell(V.add(c, [g * 0.55, -g * 0.24, 2]), [g * 0.55, g * 0.5, g * 0.6], fr, 2)], { R: MUD, cuts: [0.06, 0.24, 0.44, 0.68, 0.94], eps: 0.6, hard: 0 }); },
  last({ S, L, Q, px }) {
    const { pool: w, poolX: x0 = 0 } = S.p, { W, OX, OY } = Q; if (!w) return;
    for (let X = -Math.round(w); X <= w; X++) { const t = X / (w + 0.5), h = Math.max(1, Math.round((S.p.poolH || 4) * Math.sqrt(1 - t * t) + Math.sin(X * 0.55 + (S.p.lap || 0)) * 0.8)); for (let y = 1; y <= h; y++) px(OX + Math.round(x0) + X, OY - y, y === h ? (Math.sin(X * 0.4 + (S.p.lap || 0) * 1.3) > 0.1 ? MUD[4] : MUD[3]) : y === h - 1 ? MUD[2] : MUD[1]); }
  },
  face({ S, L, Q, px, run }) {
    const h = S.head, j = S.jaw, p = S.p, at = (a, b, r) => h.at(a, b, r);
    run([at(-0.6, -4, 6.2), at(3, -3.6, 6), at(8, -3.4, 4.6), at(12.6, -3.6, 3)], INK);   // the long lip
    for (const [a, n] of p.jaw > 8 ? [[3.4, 2], [6, 1], [8.4, 2], [11.2, 3]] : [[4, 2], [8.4, 3], [11.2, 3]]) { const [X, Y] = Q.at(at(a, -4.2, 4.8 - a * 0.14)); for (let i = 0; i < n; i++) px(X, Y + i, NAIL[3]); if (n > 1) px(X + 1, Y, NAIL[2]); }
    if (p.jaw > 8) for (const a of [5, 9.8]) { const [X, Y] = Q.at(j.at(a, -3.8, 4.6 - a * 0.14)); px(X, Y, NAIL[3]); px(X, Y - 1, NAIL[3]); }
    const [ex, ey] = Q.at(h.at(5, 4, 7.4)), put = (T) => { for (const [x, y, c] of T) px(ex + x, ey + y, c); };
    if (p.shut) put([[-2, 1, HIDE[1]], [-1, 1, HIDE[0]], [0, 1, HIDE[0]], [1, 1, HIDE[0]], [2, 0, HIDE[1]]]);
    else put([[-3, -2, HIDE[0]], [-2, -2, HIDE[0]], [-1, -2, HIDE[0]], [0, -2, HIDE[1]], [-2, -1, EYE[0]], [-1, -1, EYE[1]], [0, -1, HIDE[0]], [1, -1, HIDE[0]], [2, -1, HIDE[0]], [-2, 0, HIDE[0]], [-1, 0, EYE[2]], [0, 0, EYE[2]], [1, 0, INK], [2, 0, HIDE[0]], [3, 0, HIDE[0]], [-1, 1, EYE[0]], [0, 1, EYE[1]], [1, 1, EYE[1]], [-1, 2, HIDE[1]], [0, 2, HIDE[1]], [1, 2, HIDE[1]]]);
    { const [X, Y] = Q.at(h.at(12.8, 0.4, 2.6)); px(X, Y, HIDE[0]); px(X - 1, Y, HIDE[0]); }
  },
};
const skin = (g, c, d) => skinAt2(g, c, d); import { skinAt as skinAt2 } from '../lycans/_beast.mjs';
export const G = ghoul(B), { mix2 } = G;
export const IDLE = { b: [-7, 24], yaw: 28, cy: 6, pp: 12, cp: 32, nk: 13, ny: -4, hd: 9, hy: -8, hr: 0, jaw: 5, br: 0.3, fN: [-14, 0, 0], fF: [7, 0, 0], aN: [5, -29, 9, -0.9, 0.2, 0.5], aF: [21, -21, -3], hN: [74, 0.8, 0.5], hF: [40, 1, 0.45], wind: 0, sway: 0 };
const I = IDLE, P = (o, b = I) => ({ ...b, ...o }), M = (a, b, t) => mix2(a, b, t);
const SPEED = 0.556;
// it rolls from foot to foot, the belly going over after the hips, and puts down the knuckles of one hand with each step
const palm = (j, n, ph, x, lift, st, out) => { const q = stepOf(j, n, ph, x, lift, st, 0); return [q[0], q[1], out]; };
function waddle(n = 12, d = 7) {
  const st = SPEED * d, K = []; for (let j = 0; j < n; j++) { const a = (j / n) * 2 * Math.PI, s = Math.cos(a), lo = Math.cos(2 * a - 0.5);
    K.push([d, P({ b: [-6 + Math.sin(2 * a) * 0.7, 23 - lo * 1.3], yaw: 28 + s * 6, cy: 6 - s * 14, cp: 36 + Math.sin(2 * a) * 2, nk: 12 - Math.sin(2 * a - 0.7) * 3, hd: 9 + Math.sin(2 * a - 0.7) * 3, jaw: 6 + lo * 2, sag: lo * 1.4, sway: s * 2, hr: s * 3,
      fN: stepOf(j, n, 0, -5, 7, st, 5), fF: stepOf(j, n, 0.5, 1, 7, st, 5), gN: palm(j, n, 0.55, 9, 6, st, 6), gF: palm(j, n, 0.05, 13, 6, st, -2), hN: [18 + palm(j, n, 0.55, 9, 6, st, 6)[1] * 7, 1, 0.4], hF: [18 + palm(j, n, 0.05, 13, 6, st, -2)[1] * 7, 1, 0.4] }), st]); }
  return K;
}
const CR = P({ b: [-11, 15], pp: 26, cp: 56, nk: 24, hd: 0, jaw: 10, br: 1, sag: 1.4, fN: [-16, 0, 0], fF: [5, 0, 0], gN: [10, 0, 5], gF: [22, 0, -2], hN: [8, 1.3, 0.16], hF: [6, 1.3, 0.16], sway: -1 }); delete CR.aN; delete CR.aF; CR.aN = I.aN; CR.aF = I.aF;
const REAR = P({ b: [-9, 25], yaw: 30, cy: 14, pp: 0, cp: 8, nk: 14, hd: 10, jaw: 26, br: 1.6, fN: [-14, 0, 0], fF: [8, 0, 0], aN: [-14, 21, 12, -0.8, -0.1, 0.6], aF: [10, 27, -8, 0.3, 0.9], hN: [-96, 1.5, 0.45], hF: [-60, 1.5, 0.45], sag: 1.2, sway: 2 });
const RAKED = P({ b: [0, 20], yaw: 20, cy: -16, pp: 26, cp: 62, nk: 26, hd: 6, jaw: 24, br: 0, fN: [-14, 0, 24, -20], fF: [14, 0, 0], aN: [27, -18, -2, -0.3, 0.9], aF: [20, -24, -7, -0.4, 0.9], hN: [36, 1.2, 0.4], hF: [50, 1.2, 0.45], sag: -1.4, sway: -2 });
const DUG = P({ b: [-9, 14], pp: 34, cp: 74, nk: 34, hd: 2, jaw: 5, br: 0.2, fN: [-17, 0, 0], fF: [3, 0, 0], gN: [16, -3, 3], gF: [22, -3, -2], hN: [64, 0.7, 0.8], hF: [58, 0.7, 0.8], pool: 13, poolX: 23, poolH: 4 });
const LOFT = P({ b: [-8, 25.4], yaw: 27, cy: 8, pp: -2, cp: 0, nk: 6, hd: 18, jaw: 22, br: 1.8, fN: [-15, 0, 0], fF: [8, 0, 0], aN: [-9, 26, 6, -0.7, 0, 0.8], aF: [13, 27, -2, 0.8, 0.3], hN: [-62, 0.9, 0.7, 0], hF: [-122, 0.9, 0.7, 180], glob: 8.4, sag: 1.6, sway: 2 });
// down in his own mire with nothing out of it but the hump, the reeds and the eyes
const FLAT = P({ b: [-20, -5], pp: 66, cp: 66, nk: 84, hd: -2, jaw: 3, br: 0.4, fN: [-16, -30, 0], fF: [-10, -30, 0], gN: [23, -3, 10], gF: [27, -3, -6], hN: [4, 1.3, 0.2], hF: [4, 1.3, 0.2], pool: 34, poolX: 3, poolH: 5 });
const CLIPS = {
  idle: { loop: 1, keys: () => [[10, P({})], [9, P({ b: [-7, 24.4], br: 0.9, cp: 30.6, nk: 14, aN: [5, -29.6, 9, -0.9, 0.2, 0.5], sway: 0.5 })], [10, P({ b: [-6.8, 24.8], br: 1.5, cp: 29.4, nk: 16, jaw: 9, sag: -0.6, sway: 1 })], [10, P({ b: [-6.9, 24.6], br: 1.2, cp: 30, nk: 15, jaw: 7, sway: 0.4 })], [9, P({ b: [-7.1, 24], br: 0.5, cp: 31.4, nk: 13, sag: 0.4, sway: -0.4 })], [10, P({ b: [-7.2, 23.5], br: 0, cp: 33, nk: 11, jaw: 4, sag: 0.8, sway: -0.6 })]] },
  move: { loop: 1, speed: SPEED, keys: () => waddle() },
  attack: { keys: () => [[5, M(I, REAR, 0.45)], [7, REAR], [9, P({ b: [-10, 25.6], cp: 4, nk: 16, jaw: 30, br: 2, aN: [-16, 20, 12, -0.8, -0.1, 0.6], aF: [7, 28, -8, 0.3, 0.9], sway: 3 }, REAR)], [3, P({ b: [-3, 23], cp: 40, pp: 14, cy: -4, aN: [18, 14, 5, -0.2, 0.9], aF: [24, 6, -6, -0.2, 0.9], hN: [-10, 1.4, 0.35], hF: [10, 1.4, 0.35], jaw: 32 }, RAKED), 0, { sm: [['aN', 0.05, 8, 4]] }], [4, RAKED, 0, { sm: [['aN', 0, 6, 4]] }], [8, P({ b: [-1, 19.4], aN: [20, -22, -3, -0.3, 0.9], aF: [13, -26, -8, -0.4, 0.9], hN: [58, 1, 0.5], jaw: 15, sag: 1.2 }, RAKED)], [6, M(RAKED, I, 0.45)], [6, M(RAKED, I, 0.8)]], hit: { 3: [2, -62, 54, 40], 4: [4, -44, 58, 44] }, ev: { 3: 'swing' } },
  // new: a double armful of the bog, dug up and thrown
  heave: { keys: () => [[6, M(I, DUG, 0.6)], [8, DUG], [5, P({ b: [-10, 17], cp: 60, gN: [18, 3, 3], gF: [23, 3, -2], glob: 6.5, jaw: 9 }, DUG)], [5, P({ b: [-9, 23], pp: 8, cp: 26, nk: 14, hd: 10, aN: [22, 4, 4, -0.2, 0.9], aF: [24, 6, -4, -0.2, 0.9], hN: [-60, 0.9, 0.4], hF: [-56, 0.9, 0.4], glob: 8, pool: 0 }, LOFT)], [9, LOFT], [8, P({ b: [-9, 26], cp: -6, nk: 4, jaw: 28, br: 2.2, aN: [-13, 25, 6, -0.7, 0, 0.8], aF: [9, 27, -2, 0.8, 0.3], sway: 3 }, LOFT)], [3, P({ b: [-3, 23], cp: 34, aN: [23, 12, 3, -0.2, 0.9], aF: [25, 10, -5, -0.2, 0.9], hN: [-20, 1.3, 0.3], hF: [-16, 1.3, 0.3], jaw: 30 }, RAKED)], [6, P({ b: [-1, 20.6], cp: 54, aN: [26, -10, 0, -0.3, 0.9], aF: [24, -14, -6, -0.4, 0.9], hN: [14, 1.2, 0.3], hF: [20, 1.2, 0.3], jaw: 16 }, RAKED)], [7, M(RAKED, I, 0.45)], [6, M(RAKED, I, 0.8)]], ev: { 6: 'throw' }, pt: { 6: [30, -46] } },
  wallowin: { keys: () => [[3, P({ pool: 14, poolX: 0, poolH: 2 }, CR)], [4, P({ b: [-13, 6], cp: 70, nk: 44, pp: 44, fN: [-20, -9, 0], fF: [-6, -9, 0], pool: 28, poolX: 2, poolH: 5 }, CR)], [4, P({ b: [-17, -10], nk: 54, shut: 1, pool: 37, poolH: 6 }, FLAT)]] },
  wallow: { loop: 1, keys: () => [[9, FLAT], [9, P({ b: [-20, -4.4], br: 0.9, lap: 1.6, sway: 1 }, FLAT)], [9, P({ b: [-20, -4], br: 1.2, lap: 3.2, nk: 86, sway: 1.4 }, FLAT)], [9, P({ b: [-20, -4.6], br: 0.8, lap: 4.8, sway: 0.4 }, FLAT)]] },
  crouch: { keys: () => [[5, M(I, CR, 0.55)], [6, CR], [7, P({ b: [-12, 14], nk: 26, jaw: 14, br: 1.4, sag: 1.8, sway: -1.6 }, CR)]] },
  air: { loop: 1, spring: { from: 2 }, keys: () => [[6, P({ b: [-14, 33], yaw: 22, pp: 34, cp: 52, nk: 32, hd: 2, jaw: 22, br: 1, sag: 1.6, fN: [-32, 13, 40, 30], fF: [-25, 17, 40, 30], aN: [15, 13, 9, -0.6, 0.6], aF: [24, 14, -6, -0.6, 0.6], hN: [-26, 1.6, 0.3], hF: [-32, 1.6, 0.3], sway: -3 })], [6, P({ b: [-15, 34], yaw: 22, pp: 44, cp: 64, nk: 42, hd: 0, jaw: 30, br: 0.8, sag: 0.4, fN: [-31, 18, 36, 26], fF: [-22, 21, 34, 26], aN: [24, 6, 8, -0.6, 0.7], aF: [29, 7, -6, -0.6, 0.7], hN: [-10, 1.7, 0.3], hF: [-16, 1.7, 0.3], sway: -2 })], [6, P({ b: [-15, 33], yaw: 22, pp: 46, cp: 72, nk: 46, hd: 0, jaw: 34, br: 0.4, sag: -1, fN: [-20, 14, 14, 6], fF: [-8, 16, 12, 6], aN: [28, -7, 7, -0.6, 0.8], aF: [31, -5, -6, -0.6, 0.8], hN: [12, 1.7, 0.3], hF: [8, 1.7, 0.3], sway: 2 })]], hit: { 0: [-4, -56, 42, 46], 1: [-2, -52, 44, 48], 2: [-2, -48, 44, 48] } },
  pland: { spring: { from: 1.8 }, keys: () => [[4, P({ b: [-9, 11], cp: 78, nk: 40, jaw: 6, sag: 3, br: 1 }, CR)], [6, P({ b: [-10, 13], cp: 68, nk: 30, sag: 0.4 }, CR)], [5, M(CR, I, 0.45)], [5, M(CR, I, 0.8)]] },
  jump: { keys: () => [[6, P({ b: [-9, 17], pp: 20, cp: 44, nk: 16, sag: 1.2, aN: [-8, -24, 9, -0.9, 0.2], aF: [4, -26, -5, -0.9, 0.2], hN: [96, 0.9, 0.5], hF: [80, 0.9, 0.5] })], [6, P({ b: [-8, 28], pp: 8, cp: 22, nk: 18, sag: 1.4, fN: [-18, 7, 34, 20], fF: [-6, 11, 34, 20], aN: [12, 4, 9, -0.7, 0.6], aF: [22, 6, -5, -0.7, 0.6], hN: [-10, 1.3, 0.4], hF: [-20, 1.3, 0.4], jaw: 14 })], [6, P({ b: [-7, 26], pp: 12, cp: 30, nk: 14, sag: -1.2, fN: [-14, 9, 10, 0], fF: [6, 11, 8, 0], aN: [10, 10, 10, -0.7, 0.6], aF: [23, 8, -5, -0.7, 0.6], hN: [-24, 1.4, 0.35], hF: [-24, 1.4, 0.35] })]] },
  land: { keys: () => [[4, P({ b: [-8, 17], pp: 20, cp: 46, nk: 14, sag: 2.4, aN: [10, -25, 9], aF: [22, -24, -4] })], [6, P({ b: [-7, 21.6], pp: 14, cp: 37, nk: 13, sag: 0.4 })]] },
  hurt: { keys: () => [[3, P({ b: [-10, 24], yaw: 30, cy: -6, pp: -2, cp: 6, nk: 30, hd: -16, hr: 8, jaw: 26, br: 0.6, sag: -1.6, aN: [12, -14, 11, -0.5, 0.8], aF: [23, -4, -5], hN: [10, 1.5, 0.35], hF: [-6, 1.5, 0.35], sway: 3 }), -3], [5, P({ b: [-11, 22], pp: 4, cp: 18, nk: 18, hd: 4, hr: 4, jaw: 16, sag: 1.6, aN: [9, -23, 10], aF: [22, -14, -4], sway: 1 }), -2], [5, M(P({ b: [-9, 22], cp: 36, sag: 0.8 }), I, 0.5)]] },
  // he sits down, the bog in him goes out of him, and he goes back into it: last of all the reeds
  death: { hold: 1, keys: () => [[4, P({ b: [-10, 24], pp: -4, cp: 2, nk: 34, hd: -22, hr: 8, jaw: 32, br: 1.6, sag: -2, aN: [14, -8, 11, -0.5, 0.8], aF: [23, 4, -6], hN: [-4, 1.6, 0.3], hF: [-20, 1.6, 0.3], sway: 3 }), -3], [5, P({ b: [-13, 18], pp: -2, cp: 12, nk: 16, hd: 6, hr: 6, jaw: 20, sag: 2, fN: [-12, 0, 0], fF: [10, 0, 0], aN: [4, -25, 11], aF: [18, -20, -5], sway: 0, pool: 14, poolX: -8, poolH: 3 })],
    [7, P({ b: [-15, 9], pp: 0, cp: 26, nk: 2, hd: 26, jaw: 10, sag: 3, fN: [-4, -2, 0], fF: [14, -1, 0], aN: [-2, -17, 13], aF: [14, -20, -5], hN: [60, 1.1, 0.4], hF: [60, 1.1, 0.4], pool: 24, poolX: -6, poolH: 5 })], [8, P({ b: [-15, 2], pp: 6, cp: 34, nk: 8, hd: 20, jaw: 12, shut: 1, sag: 2.6, fN: [2, -6, 0], fF: [16, -4, 0], aN: [4, -12, 13], aF: [18, -13, -5], hN: [20, 1.2, 0.3], hF: [24, 1.2, 0.3], pool: 33, poolX: -4, poolH: 6, lap: 1 })],
    [7, P({ b: [-15, -8], pp: 12, cp: 40, nk: 20, hd: 0, jaw: 8, shut: 1, sag: 1, fN: [2, -16, 0], fF: [16, -14, 0], aN: [12, 6, 13], aF: [22, 4, -5], hN: [-30, 1.3, 0.3], hF: [-20, 1.3, 0.3], pool: 38, poolX: -2, poolH: 6, lap: 2.4 })], [7, P({ b: [-15, -18], pp: 14, cp: 42, nk: 30, hd: -10, jaw: 6, shut: 1, fN: [2, -26, 0], fF: [16, -24, 0], aN: [12, 14, 13], aF: [22, -8, -5], hN: [-70, 1.2, 0.5], hF: [10, 1.2, 0.5], pool: 38, poolX: -2, poolH: 5, lap: 3.8 })],
    [7, P({ b: [-15, -31], pp: 14, cp: 42, nk: 30, hd: -10, jaw: 4, shut: 1, fN: [2, -40, 0], fF: [16, -40, 0], aN: [6, -6, 13], aF: [18, -20, -5], pool: 34, poolX: -2, poolH: 4, lap: 5 })], [8, P({ b: [-15, -42], pp: 14, cp: 42, nk: 20, jaw: 4, shut: 1, fN: [2, -50, 0], fF: [16, -50, 0], aN: [6, -10, 13], aF: [18, -20, -5], pool: 26, poolX: -2, poolH: 3, lap: 6.4 })], [22, P({ b: [-15, -52], pp: 14, cp: 42, nk: 20, jaw: 4, shut: 1, fN: [2, -60, 0], fF: [16, -60, 0], aN: [6, -10, 13], aF: [18, -20, -5], pool: 17, poolX: -2, poolH: 2, lap: 8 })]] },
  // up out of the ground: a hand, two hands, the reeds and the eyes, and then all the rest of him
  rise: { keys: () => { const U = (y, o) => P({ b: [-8, y], fN: [-14, y - 23, 0], fF: [7, y - 23, 0], pool: 24, poolX: 3, poolH: 5, ...o }); return [[7, U(-46, { cp: 20, aN: [12, 26, 6, -0.6, 0.4], aF: [18, 10, -4], hN: [-70, 1.4, 0.4], pool: 15, poolH: 3 })], [7, U(-33, { cp: 26, aN: [18, 22, 6, -0.6, 0.4], aF: [22, 20, -4], hN: [-24, 1.4, 0.35], hF: [-84, 1.5, 0.4], pool: 20, poolH: 4, lap: 1 })], [6, U(-22, { cp: 40, nk: 26, hd: -6, gN: [20, 0, 6], gF: [25, 0, -3], hN: [10, 1.3, 0.2], hF: [8, 1.3, 0.2], lap: 2 })], [6, U(-10, { cp: 48, nk: 30, hd: -4, jaw: 14, gN: [19, 0, 6], gF: [25, 0, -3], hN: [10, 1.3, 0.2], hF: [8, 1.3, 0.2], lap: 3.2, sag: 2 })], [6, U(3, { cp: 54, nk: 28, jaw: 10, gN: [17, 0, 6], gF: [24, 0, -3], hN: [10, 1.3, 0.2], hF: [8, 1.3, 0.2], lap: 4.4, sag: 2.4 })], [6, P({ b: [-9, 14], cp: 54, pp: 20, nk: 24, jaw: 8, gN: [15, 0, 6], gF: [23, 0, -3], hN: [10, 1.3, 0.2], hF: [8, 1.3, 0.2], fN: [-14, 0, 0], fF: [6, 0, 0], pool: 20, poolX: 1, poolH: 3, lap: 5.6, sag: 2 })], [6, P({ b: [-7, 20], cp: 40, pool: 12, poolH: 2, sag: 1 })]]; } },
  turn: { keys: () => [[5, P({ sh: 3, b: [-4, 22.6], yaw: 74, cy: 10, cp: 28, ny: 0, hy: -8, nk: 16, fN: [-6, 0, 0], fF: [3, 0, 0], aN: [1, -28, 9], aF: [8, -27, -6], hN: [80, 1, 0.5], hF: [74, 1, 0.5], sag: 1 })], [5, P({ b: [-6, 23.4], yaw: 50, cy: 8, cp: 31, fN: [-10, 0, 0], fF: [5, 0, 0], aN: [4, -28, 9], aF: [15, -24, -5] })]] },
};
export const NAMES = Object.keys(CLIPS);
// the clod in the air, turning over; and what it leaves
import { Img } from '../lycans/_beast.mjs'; import { ink } from '../lycans/_beast.mjs';
function clod(i) { const N = 28, L = new Img(N, N), a = i * 1.7; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = x - 13.5, dy = y - 13.5, t = Math.atan2(dy, dx) - a, r = 6.4 + Math.sin(t * 3) * 1 + Math.sin(t * 2 + 1) * 0.8, d = Math.hypot(dx, dy); if (d > r) continue; const l = (dx * 0.5 - dy * 0.85) / r + (Math.sin(t * 3) > 0.6 ? 0.15 : 0); L.d[y * N + x] = d > r - 1.7 && l > 0.3 ? MOSS[6] : MUD[l > 0.5 ? 5 : l > 0.1 ? 4 : l > -0.35 ? 3 : 2]; }
  for (const [t, l] of [[0.3, 4], [0.75, 5], [1.3, 4], [3.6, 4], [4.1, 3]]) for (let q = 0; q < l; q++) { const x = Math.round(13.5 + Math.cos(t + a) * (6.4 + q) + (q > 2 ? 1 : 0)), y = Math.round(13.5 + Math.sin(t + a) * (6.4 + q)); if (x >= 0 && y >= 0 && x < N && y < N) L.d[y * N + x] = MOSS[q > 1 ? 6 : 5]; }
  ink(L); return { img: L, ox: 14, oy: 14 }; }
export const bakeKind = () => G.bakeKind(CLIPS, { clod: [0, 1, 2, 3].map(clod) });
