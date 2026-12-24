// The Grindylow, made again (24 December 2026). What mothers by the river say will have you if you go too near: long wet arms, webbed
// to the nails, an underjaw like a gin trap, eyes that show before the rest of it does, and a coral sail that it puts up when it is angry.
import { ghoul, V, ell, cone, clamp, INK, mix, stepOf, PAL } from '../ghouls/_ghoul.mjs';
import { fan, spinesOf, tailOf, tailSolids, tailFin, webs, toes, ring, splash, FIN } from './_river.mjs';
const { FOES_BEASTS: BE, FOES_ELEMENTS: EL } = PAL;
const HIDE = EL.gill, BELLY = [EL.belly[0], EL.belly[0], EL.belly[1], EL.belly[2], EL.belly[3], EL.belly[4]], TOOTH = BE.tusk, MAW = [BE.petal[0], BE.petal[1], BE.petal[2], BE.petal[3]], EYE = [EL.gaze[1], EL.gaze[2], EL.gaze[3], EL.gaze[4]], NAIL = [FIN[1], BE.tusk[0], BE.tusk[1], BE.tusk[2]], NAILF = [HIDE[0], HIDE[1], HIDE[3], HIDE[4]];
const E = (S, fr, f, u, r, rs, k, o) => ell(fr.at(f, u, r), rs, fr, k, o), wrap = (v) => ((v % 1) + 1) % 1;
const B = {
  pic: { W: 230, H: 140, OX: 108, OY: 122 }, d: { hs: 4.8, ah: 3.8, fl: 6, wl: 5, cu: [1, 11], neckAt: [4.6, 9], poll: 6, sa: [1.6, 6.6], sw: 8.2 },
  leg: [13, 13.5], legR: [5.6, 3.8, 3.7, 2.3], foot: 1.28, nail: 0.8, toeW: 1.6, arm: [14.5, 16], armR: [3.9, 2.8, 3.4, 2.1], hand: 1.24, finger: 1.12, claw: 0.85, clawW: 1.9, flat: 1, wet: 1, head: 1.16, hinge: [0.4, -2.6], muz: 11, fat: 10, kn: 0.3,
  skin: HIDE, cuts: [0.02, 0.22, 0.44, 0.68, 0.94], clawN: NAIL, clawF: NAILF, rim: BE.crow[5], smear: [EL.water[1], EL.water[2], EL.water[3], EL.water[4]],
  trunk(S) {
    const { pel, che, neck, p } = S, b = p.br, O = [E(S, che, 0, 1, 0, [7.4, 10.4, 9.2], 0), E(S, pel, 0, 0, 0, [6.4, 6, 7.4], 4), E(S, che, 2.4 + b * 0.4, -8, 0, [6.4 + b * 0.5, 8, 7.4 + b * 0.3], 3.5, { sg: 'belly' }), E(S, che, -4.4, 6, 0, [5.4, 6.4, 7.4], 3)];
    for (const s of [1, -1]) O.push(E(S, che, 2.4, 4.4, 5 * s, [5, 4.6, 5], 2.5)); O.push(cone(che.at(1.4, 7), neck.at(5, 0), 6.6, 5.2, 4));
    S.tail = tailOf(pel.at(-4.6, 2.4, 0), p.ta ?? 14, p.tc ?? 46, 31, -0.12); O.push(...tailSolids(S.tail, 5, 1.2)); return O;
  },
  tone: {
    // scales in rows down the flank and the tail, broad plates across the belly
    trunk: (S, [f, u, r], q, n, P) => { if (q.sg === 'tail') return { dv: wrap(P[0] * 0.24 + P[1] * 0.1) < 0.2 ? -0.18 : 0.02 }; if (f + u * 0.1 > 3.6) return { R: BELLY, dv: 0.2 + (wrap(u * 0.27 + f * 0.05) < 0.18 ? -0.24 : 0) }; const row = Math.floor(u / 3.4), v = wrap(u / 3.4), h = wrap((f + r * 0.5) / 4.2 + (row & 1) * 0.5); return { dv: (v < 0.26 && Math.abs(h - 0.5) < 0.36 ? -0.17 : 0.03) - (f < -4 ? 0.05 : 0) }; },
    leg: (S, l, P, q, n) => { const k = V.dot(V.sub(P, l.top), V.unit(V.sub(l.knee, l.top))); return { dv: q.sg ? -0.04 : wrap(k / 3.6) < 0.24 ? -0.14 : 0.03 }; }, foot: () => ({ dv: -0.05 }),
    arm: (S, a, P, q) => { const k = V.dot(V.sub(P, a.top), V.unit(V.sub(a.elb, a.top))); return { dv: q.sg ? 0 : wrap(k / 3.6) < 0.24 ? -0.12 : 0.04 }; }, hand: () => ({ dv: -0.04 }),
  },
  // short and deep, the underjaw longer than the upper and heavier: it shuts from below
  skull(S, add) {
    const h = S.head, k = h.k, j = S.jaw, e = (a, b, r, rs, kk, o, f = h) => ell(f.at(a, b, r), V.mul(rs, k), h, kk, o), c = (a, b, ra, rb, kk, f = h) => cone(f.at(...a), f.at(...b), ra * k, rb * k, kk);
    add('jaw', [c([-0.4, -4.6, 4], [10.4, -5.2, 2], 2.7, 2.2, 0, j), c([-0.4, -4.6, -4], [10.4, -5.2, -2], 2.7, 2.2, 2, j), e(10.6, -5, 0, [2.6, 2.4, 3.2], 1.6, {}, j), c([1, -6.4, 0], [9, -6.8, 0], 2.6, 2, 2, j)], { dv: 0, eps: 0.5, mat: (P) => { const [a, b] = j.inv(P); return b < -5.4 ? { R: BELLY, dv: 0.02 } : { dv: 0.02 }; } });
    if (S.p.jaw > 3) add('gullet', [cone(V.mix(h.at(1.6, -2), j.at(1.6, -4)), V.mix(h.at(7.4, -2.4), j.at(8, -4)), (2.8 + S.p.jaw * 0.05) * k, (2.2 + S.p.jaw * 0.05) * k, 0)], { R: MAW, cuts: [0.26, 0.5, 0.78], noShadow: true, noSeam: true });
    add('head', [e(0.6, 1.4, 0, [6.6, 5.8, 5.8], 0), c([2.6, 0.2, 2.6], [8, -1.4, 1.6], 3.2, 2, 2), c([2.6, 0.2, -2.6], [8, -1.4, -1.6], 3.2, 2, 2), e(-0.6, -1.8, 4, [3.8, 3.6, 2.6], 1.4), c([2, 5, 3.6], [5.6, 3.6, 3.4], 1.4, 0.9, 0.7), e(-3.4, 1, 0, [4.4, 5, 5.2], 2)], { facet: h, hard: 0.5, eps: 0.5, selfSeam: 3, mat: (P) => { const [a, b] = h.inv(P); return { dv: b > 3 ? 0.1 : 0 }; } });
  },
  last(K) {
    const { S, L, Q } = K, { head: h, che, neck, pel, p } = S, up = p.crest ?? 0.35, wd = p.wind || 0, ln = (a, b) => mix(a, b, up), back = V.mul(h.F, -1);
    if (S.tail) tailFin(L, Q, S.tail, 14, { up: 2, spread: 0.7 + up * 0.3 });
    // the sail: from the brow over the nape, and down the back to the hips; laid down when it is easy, straight up when it is not
    fan(L, Q, spinesOf(5, (t) => h.at(4 - t * 9, 6.4 - t * t * 4, 0), (t) => V.add(V.add(V.mul(h.U, ln(0.35, 1.1)), back, ln(1.1, 0.25) + t * 0.9 + wd * 0.4), h.N, (0.5 - t) * (p.splay || 0)), (t) => ln(8, 12) * (p.big || 1) * (0.72 + Math.sin(t * Math.PI) * 0.45)), { in: 0.34, up: 0.6 });
    fan(L, Q, spinesOf(7, (t) => (t < 0.55 ? che.at(-5 - Math.sin(t * 3) * 3.4, 11 - t * 22, 0) : V.mix(che.at(-8.2, -2, 0), pel.at(-6, 2, 0), (t - 0.55) / 0.45)), (t) => V.add(V.mul(che.F, -1), che.U, ln(0.1, 0.9) - t * 0.9 - wd * 0.3), (t) => ln(6, 13) * (p.big || 1) * (0.55 + Math.sin(Math.min(1, t * 1.1 + 0.12) * Math.PI) * 0.6)), { in: 0.32, up: 0.6 });
    // the fins it has for ears, and one on either forearm
    fan(L, Q, spinesOf(4, (t) => h.at(-2.6 - t * 0.8, 1.8 - t * 4, 5), (t) => V.add(V.mul(back, 1), h.U, mix(0.9, -0.7, t) + up * 0.4), (t) => ln(8, 11) * (0.8 + Math.sin(t * Math.PI) * 0.35)), { in: 0.3, up: 3.4, b: 3 });
    for (const [a, dk] of [[S.aF, 1], [S.aN, 0]]) { const d = V.unit(V.sub(a.wri, a.elb)), n2 = V.unit([d[1], -d[0], 0]), o = n2[0] > 0.2 ? V.mul(n2, -1) : n2; fan(L, Q, spinesOf(4, (t) => V.add(V.add(a.elb, d, t * 10 - 1.4), o, 1.4), (t) => V.add(o, d, -0.8 + t * 0.4), (t) => 8.6 - t * 3.8), { in: 0.3, up: 0.6, dk }); }
  },
  wear(K) { const { S, L, Q } = K; for (const [l, dk] of [[S.fF, 1], [S.fN, 0]]) toes(L, Q, l, FIN, dk); for (const [a, dk] of [[S.aF, 1], [S.aN, 0]]) webs(L, Q, a, FIN, dk, B.hand); },
  face(K) {
    const { S, L, Q, px, run } = K, h = S.head, j = S.jaw, p = S.p, open = p.jaw > 8;
    if (!open) run([h.at(-1, -3.4, 5.4), h.at(3, -3.2, 4.6), h.at(8.8, -3.2, 2.6)], INK);
    // needles: from below, over the lip; a few from above when it gapes
    for (const [a, n] of [[2.6, 2], [4.8, 3], [7, 3], [9, 4], [11, 3]]) { const [X, Y] = Q.at(j.at(a, -3.3, 4.8 - a * 0.24)); for (let i = 0; i < n; i++) px(X, Y - i, TOOTH[i < n - 1 ? 3 : 2]); px(X + 1, Y, TOOTH[1]); }
    if (open) for (const [a, n] of [[3.4, 2], [5.8, 3], [8, 3]]) { const [X, Y] = Q.at(h.at(a, -3, 4.4 - a * 0.24)); for (let i = 0; i < n; i++) px(X, Y + i, TOOTH[i < n - 1 ? 3 : 2]); }
    const [ex, ey] = Q.at(h.at(3.6, 1.8, 5.6)), put = (T) => { for (const [x, y, c] of T) px(ex + x, ey + y, c); };
    if (p.shut) put([[-2, 0, INK], [-1, 1, INK], [0, 1, INK], [1, 1, INK], [2, 0, INK]]);
    else put([[-2, -2, INK], [-1, -2, INK], [0, -1, INK], [1, -1, INK], [2, 0, INK], [-3, -1, INK], [-2, -1, EYE[2]], [-1, -1, EYE[2]], [-3, 0, INK], [-2, 0, EYE[1]], [-1, 0, EYE[3]], [0, 0, INK], [1, 0, EYE[2]], [-2, 1, EYE[0]], [-1, 1, EYE[1]], [0, 1, EYE[1]], [1, 1, EYE[0]], [2, 1, INK]]);
    { const [X, Y] = Q.at(h.at(9.2, 0, 1.4)); px(X, Y, INK); px(X - 1, Y, HIDE[1]); }
    for (let i = 0; i < 3; i++) run([S.neck.at(3.4 - i * 2.5, 2.4, 6), S.neck.at(2.6 - i * 2.5, -2, 6.4)], i ? FIN[1] : FIN[2], 1);   // gills
    ring(K, p.poolX || 0, p.pool || 0, p.lap || 0, p.poolH ?? 3);
  },
};
export const G = ghoul(B), { mix2 } = G;
export const IDLE = { b: [-6, 20], yaw: 26, cy: 8, pp: 26, cp: 46, nk: 26, ny: -4, hd: 6, hy: -8, hr: 0, jaw: 3, br: 0.3, fN: [-13, 0, 0], fF: [6, 0, 0], aN: [11, -21, 8, -0.8, 0.4, 0.5], aF: [21, -13, -4, -0.6, 0.7], hN: [50, 1.1, 0.5], hF: [22, 1.2, 0.5], wind: 0, crest: 0.35, ta: 14, tc: 46 };
const I = IDLE, P = (o, b = I) => ({ ...b, ...o }), M = (a, b, t) => mix2(a, b, t);
const SPEED = 0.9;
const palm = (j, n, ph, x, lift, st, out) => { const q = stepOf(j, n, ph, x, lift, st, 0); return [q[0], q[1], out]; };
// it goes low and quick, a hand put down with each step, its tail going the other way from its hips
function scuttle(n = 10, d = 5) { const st = SPEED * d, K = []; for (let j = 0; j < n; j++) { const a = (j / n) * 2 * Math.PI, s = Math.cos(a), lo = Math.cos(2 * a - 0.5); K.push([d, P({ b: [-6 + Math.sin(2 * a) * 0.6, 18 - lo * 1.4], yaw: 26 + s * 6, cy: 8 - s * 14, cp: 56 + Math.sin(2 * a) * 2, nk: 36 - Math.sin(2 * a - 0.7) * 3, hd: 5, jaw: 5 + lo * 2, ta: 16 + s * 8, tc: 42 - s * 26, crest: 0.3 + lo * 0.08, fN: stepOf(j, n, 0, -5, 6, st, 7), fF: stepOf(j, n, 0.5, 0, 6, st, 7), gN: palm(j, n, 0.52, 13, 6, st, 5), gF: palm(j, n, 0.02, 17, 6, st, -3), hN: [12 + palm(j, n, 0.52, 13, 6, st, 5)[1] * 6, 1.2, 0.3], hF: [12 + palm(j, n, 0.02, 17, 6, st, -3)[1] * 6, 1.2, 0.3] }), st]); } return K; }
const REAR = P({ b: [-11, 21], yaw: 32, cy: 18, pp: 6, cp: 16, nk: 34, hd: -6, jaw: 44, br: 1.6, crest: 1, fN: [-15, 0, 0], fF: [4, 0, 0], aN: [-13, 15, 12, -0.8, -0.1, 0.7], aF: [16, 19, -7, 0.3, 0.9], hN: [-84, 1.6, 0.4], hF: [-50, 1.6, 0.4], ta: 4, tc: 74 });
const BIT = P({ b: [2, 17], yaw: 18, cy: -16, pp: 40, cp: 70, nk: 56, hd: -4, jaw: 6, br: 0, crest: 0.6, fN: [-15, 0, 26, -20], fF: [14, 0, 0], aN: [25, -10, 0, -0.3, 0.9], aF: [17, -17, -6, -0.4, 0.9], hN: [24, 1.3, 0.4], hF: [44, 1.2, 0.45], ta: 30, tc: -8, wind: 0.6 });
const CR = P({ b: [-11, 11], pp: 46, cp: 76, nk: 50, hd: 2, jaw: 8, br: 1, crest: 0.7, fN: [-17, 0, 0], fF: [2, 0, 0], gN: [15, 0, 5], gF: [23, 0, -3], hN: [8, 1.4, 0.16], hF: [6, 1.4, 0.16], ta: 40, tc: 30 }); delete CR.aN; delete CR.aF; CR.aN = I.aN; CR.aF = I.aF;
// down on its belly, the arms laid back along its sides, everything streaming off behind: a thing made for mud
const SLID = P({ b: [-14, 6.4], yaw: 18, cy: 0, pp: 82, cp: 90, nk: 84, hd: 0, jaw: 34, br: 0.4, crest: 0, fN: [-38, 2, 70, 20], fF: [-33, 3, 70, 20], aN: [-19, -1, 6, -0.3, 1, 0.4], aF: [-15, 0, -5, -0.3, 1], hN: [172, 0.8, 0.2], hF: [172, 0.8, 0.2], ta: 24, tc: -16, wind: 1.4 });
// everything it has, up on end, and its face kept behind it
const BRIS = P({ b: [-9, 11], yaw: 30, cy: 6, pp: 52, cp: 98, nk: 6, hd: 44, jaw: 16, br: 1.6, crest: 1.25, big: 1.45, fN: [-17, 0, 0], fF: [3, 0, 0], gN: [9, 0, 8], gF: [19, 0, -3], hN: [10, 1.5, 0.2], hF: [8, 1.5, 0.2], ta: 74, tc: 30 }); delete BRIS.aN; delete BRIS.aF; BRIS.aN = I.aN; BRIS.aF = I.aF;
// in the river to the eyes
const LURK = P({ b: [-10, -13], pp: 36, cp: 50, nk: 34, hd: 2, jaw: 3, crest: 0.6, fN: [-12, -34, 0], fF: [4, -34, 0], aN: [6, -28, 9], aF: [10, -27, -5], hN: [90, 1, 0.5], hF: [90, 1, 0.5], ta: 6, tc: 20, pool: 15, poolX: 6, poolH: 3 });
const CLIPS = {
  idle: { loop: 1, keys: () => [[8, P({})], [8, P({ b: [-6, 20.4], br: 0.8, cp: 45, ta: 17, tc: 40, crest: 0.4 })], [9, P({ b: [-5.8, 20.8], br: 1.3, cp: 44, nk: 28, jaw: 7, ta: 20, tc: 30, crest: 0.46 })], [8, P({ b: [-6, 20.5], br: 1, cp: 45, nk: 27, jaw: 5, ta: 18, tc: 38, crest: 0.4 })], [8, P({ b: [-6.1, 20], br: 0.4, ta: 14, tc: 50 })], [9, P({ b: [-6.2, 19.5], br: 0, cp: 47, nk: 25, jaw: 2, ta: 11, tc: 56, crest: 0.3 })]] },
  move: { loop: 1, speed: SPEED, keys: () => scuttle() },
  // the sail first, then the eyes, and there it stays and looks
  lurkin: { keys: () => [[6, P({ b: [-10, -27], pool: 7, poolH: 2 }, LURK)], [6, P({ b: [-10, -19], pool: 12, lap: 1, crest: 0.9 }, LURK)]] },
  lurk: { loop: 1, keys: () => [[8, LURK], [8, P({ b: [-10, -12.4], lap: 1.5, crest: 0.7 }, LURK)], [8, P({ b: [-10, -12], lap: 3, crest: 0.8 }, LURK)], [8, P({ b: [-10, -12.6], lap: 4.5, crest: 0.7 }, LURK)]] },
  attack: { keys: () => [[4, M(I, REAR, 0.5)], [6, REAR], [8, P({ b: [-12.4, 21.6], cp: 11, nk: 38, jaw: 50, br: 2, aN: [-15, 14, 12, -0.8, -0.1, 0.7], tc: 84 }, REAR)], [3, P({ b: [-3, 20], pp: 24, cp: 44, nk: 48, cy: 0, aN: [19, 13, 6, -0.2, 0.9], aF: [23, 6, -6, -0.2, 0.9], hN: [-10, 1.5, 0.35], hF: [10, 1.5, 0.35], jaw: 48, wind: 0.4 }, BIT), 0, { sm: [['aN', 0.05, 7, 4]] }], [4, BIT, 0, { sm: [['aN', 0, 5, 4]] }], [8, P({ b: [1, 16.4], aN: [18, -16, -2, -0.3, 0.9], hN: [54, 1.1, 0.5], jaw: 3, crest: 0.4, ta: 20, tc: 20 }, BIT)], [6, M(BIT, I, 0.5)], [5, M(BIT, I, 0.82)]], hit: { 3: [2, -52, 48, 38], 4: [4, -40, 54, 38] }, ev: { 3: 'swing' } },
  // new: down on its belly and along the ground
  slidein: { keys: () => [[5, M(I, CR, 0.6)], [7, P({ b: [-14, 11], ta: 66, tc: 40, crest: 1, jaw: 14 }, CR)], [8, P({ b: [-16.4, 10], cp: 80, ta: 80, tc: 62, crest: 1, jaw: 22, br: 1.6, gN: [13, 0, 5], gF: [21, 0, -3] }, CR)], [3, P({ b: [-8, 13], yaw: 20, pp: 66, cp: 80, nk: 70, hd: -2, jaw: 32, crest: 0.3, fN: [-28, 0, 50, -10], fF: [-22, 0, 50, -10], aN: [10, -12, 7, -0.6, 0.6], aF: [16, -11, -5, -0.6, 0.6], hN: [60, 1.1, 0.4], hF: [50, 1.1, 0.4], ta: 30, tc: -10, wind: 1 })]] },
  slide: { loop: 1, keys: () => [[4, SLID], [4, P({ b: [-14, 6.8], ta: 30, tc: -30, hr: 4, jaw: 38 }, SLID)], [4, P({ b: [-14, 6.2], ta: 22, tc: 6, hr: -4 }, SLID)]], hit: { 0: [0, -20, 32, 19], 1: [0, -20, 32, 19], 2: [0, -20, 32, 19] } },
  slideout: { keys: () => [[6, P({ b: [-13, 7], pp: 72, cp: 86, nk: 62, jaw: 14, fN: [-28, 0, 40, 0], fF: [-22, 0, 40, 0], aN: [8, -8, 9, -0.7, 0.5], aF: [18, -6, -5, -0.7, 0.5], hN: [20, 1.4, 0.3], hF: [10, 1.4, 0.3], ta: 40, tc: 10, crest: 0.2, wind: 0 })], [7, P({ b: [-12, 9.4], jaw: 5, crest: 0.3, ta: 26, tc: 30 }, CR)], [6, M(CR, I, 0.5)]] },
  // new: up go the spines
  bristlein: { keys: () => [[3, M(I, BRIS, 0.6)], [4, P({ big: 1.6, b: [-10, 10] }, BRIS)]] },
  bristle: { loop: 1, keys: () => [[5, BRIS], [5, P({ b: [-9, 11.6], big: 1.52, ta: 78 }, BRIS)], [5, P({ b: [-9, 11.2], big: 1.4, ta: 70 }, BRIS)]] },
  bristlehit: { keys: () => [[4, P({ b: [-12, 9.6], cp: 102, big: 1.25, br: 0, ta: 60 }, BRIS), -2], [5, P({ b: [-10.4, 10.4], big: 1.5 }, BRIS)]] },
  crouch: { keys: () => [[4, M(I, CR, 0.55)], [5, CR], [6, P({ b: [-12, 10], jaw: 12, ta: 50, crest: 0.9 }, CR)]] },
  air: { loop: 1, spring: { from: 2 }, keys: () => [[6, P({ b: [-13, 26], yaw: 22, pp: 40, cp: 52, nk: 44, hd: -4, jaw: 34, br: 1, crest: 0.8, fN: [-32, 8, 50, 30], fF: [-26, 11, 50, 30], aN: [15, 14, 9, -0.6, 0.6], aF: [22, 14, -6, -0.6, 0.6], hN: [-24, 1.7, 0.3], hF: [-30, 1.7, 0.3], ta: -16, tc: 10, wind: 0.8 })], [6, P({ b: [-13, 27], yaw: 22, pp: 50, cp: 64, nk: 54, hd: -4, jaw: 44, br: 0.8, crest: 0.9, fN: [-30, 14, 40, 26], fF: [-22, 17, 40, 26], aN: [21, 7, 8, -0.6, 0.7], aF: [26, 7, -6, -0.6, 0.7], hN: [-8, 1.8, 0.3], hF: [-14, 1.8, 0.3], ta: 4, tc: 10, wind: 0.5 })], [6, P({ b: [-13, 26], yaw: 22, pp: 52, cp: 72, nk: 58, hd: -2, jaw: 48, br: 0.4, crest: 1, fN: [-20, 11, 16, 6], fF: [-8, 13, 14, 6], aN: [25, -5, 7, -0.6, 0.8], aF: [28, -4, -6, -0.6, 0.8], hN: [12, 1.8, 0.3], hF: [8, 1.8, 0.3], ta: 30, tc: 0, wind: 0.2 })]], hit: { 0: [-4, -58, 52, 50], 1: [-2, -48, 58, 44], 2: [-2, -40, 60, 40] } },
  pland: { spring: { from: 1.8 }, keys: () => [[4, P({ b: [-9, 9], cp: 86, jaw: 4, ta: 60, tc: 10, crest: 0.4 }, CR)], [6, P({ b: [-10, 10.6], cp: 78, ta: 30, tc: 40, crest: 0.6 }, CR)], [5, M(CR, I, 0.5)], [4, M(CR, I, 0.82)]] },
  jump: { keys: () => [[6, P({ b: [-8, 13], pp: 36, cp: 60, nk: 34, aN: [-3, -20, 9, -0.9, 0.3], aF: [8, -20, -5, -0.9, 0.3], hN: [80, 1, 0.5], hF: [70, 1, 0.5], ta: 34 })], [6, P({ b: [-8, 24], pp: 24, cp: 40, nk: 36, crest: 0.7, fN: [-20, 7, 44, 24], fF: [-10, 11, 44, 24], aN: [13, -4, 9, -0.7, 0.6], aF: [20, 0, -5, -0.7, 0.6], hN: [16, 1.4, 0.35], hF: [0, 1.4, 0.35], jaw: 12, ta: -10, tc: 20 })], [6, P({ b: [-7, 22.4], pp: 28, cp: 48, nk: 34, crest: 0.8, fN: [-14, 8, 12, 0], fF: [4, 10, 10, 0], aN: [12, 1, 10, -0.7, 0.6], aF: [21, 3, -5, -0.7, 0.6], hN: [0, 1.5, 0.3], hF: [-8, 1.5, 0.3], ta: 30, tc: 10 })]] },
  land: { keys: () => [[4, P({ b: [-8, 13], pp: 36, cp: 62, nk: 30, aN: [12, -17, 9], aF: [21, -15, -4], ta: 44, tc: 10 })], [6, P({ b: [-6.6, 18], pp: 28, cp: 50, ta: 22 })]] },
  hurt: { keys: () => [[3, P({ b: [-10, 20], yaw: 32, cy: -6, pp: 8, cp: 14, nk: 58, hd: -30, hr: 10, jaw: 40, br: 0.6, crest: 1, aN: [12, -9, 11, -0.5, 0.8], aF: [21, 2, -6], hN: [10, 1.6, 0.35], hF: [-20, 1.6, 0.35], ta: -8, tc: 70 }), -3], [5, P({ b: [-11, 17], pp: 20, cp: 34, nk: 34, hd: 2, hr: 4, jaw: 18, aN: [10, -18, 10], aF: [21, -9, -4], ta: 24, tc: 30 }), -2], [5, M(P({ b: [-9, 18], cp: 50 }), I, 0.5)]] },
  // over on its back like a fish on a bank: the tail slaps the ground twice, and does not a third time
  death: { hold: 1, spring: { from: 2 }, keys: () => [[4, P({ b: [-11, 21], yaw: 32, pp: -4, cp: -6, nk: 78, hd: -50, hr: 10, jaw: 46, br: 1.4, crest: 1, aN: [12, 2, 12, -0.5, 0.8], aF: [18, 12, -7], hN: [-20, 1.7, 0.3], hF: [-50, 1.7, 0.3], ta: -20, tc: 60 }), -4], [5, P({ b: [-16, 11], yaw: 26, pp: -48, cp: -62, nk: 112, hd: -80, jaw: 40, br: 1.6, crest: 0.6, fN: [2, 3, -30, 0], fF: [10, 6, -30, 0], aN: [2, 17, 12, 0.6, 0.4], aF: [10, 17, -7, 0.6, 0.4], hN: [-70, 1.6, 0.4], hF: [-60, 1.6, 0.4], ta: -38, tc: 30 }), -3],
    [5, P({ b: [-14, 6.4], yaw: 22, pp: -82, cp: -88, nk: 166, hd: -160, jaw: 34, br: 1, crest: 0.1, fN: [8, 6, -50, -20], fF: [15, 9, -50, -20], aN: [6, 13, 13, 0.6, 0.3], aF: [12, 13, -7, 0.6, 0.3], hN: [-50, 1.5, 0.5], hF: [-40, 1.5, 0.5], ta: 160, tc: -30 })], [5, P({ b: [-14, 6.4], yaw: 22, pp: -82, cp: -90, nk: 170, hd: -164, jaw: 28, br: 1.4, crest: 0.1, fN: [10, 2, -40, -20], fF: [16, 5, -40, -20], aN: [8, 9, 14, 0.6, 0.3], aF: [14, 9, -7, 0.6, 0.3], hN: [-20, 1.4, 0.5], hF: [-10, 1.4, 0.5], ta: 186, tc: -8 })],
    [5, P({ b: [-14, 6.4], yaw: 22, pp: -82, cp: -90, nk: 172, hd: -166, jaw: 32, br: 1.2, crest: 0.1, fN: [10, 1, -34, -20], fF: [17, 3, -34, -20], aN: [8, 6, 15, 0.6, 0.3], aF: [14, 6, -7, 0.6, 0.3], hN: [0, 1.3, 0.5], hF: [10, 1.3, 0.5], ta: 158, tc: -26 })], [9, P({ b: [-14, 6], yaw: 22, pp: -82, cp: -91, nk: 174, hd: -170, jaw: 22, shut: 1, br: 0, crest: 0, fN: [12, 0, -20, -10], fF: [18, 0, -20, -10], aN: [6, 1, 16, 0.6, 0.3], aF: [14, 1, -7, 0.6, 0.3], hN: [20, 1.1, 0.6], hF: [30, 1.1, 0.6], ta: 184, tc: -4 })]] },
  // struck in the river: over it goes, white belly up, and the river has it
  drown: { hold: 1, keys: () => [[5, P({ b: [-10, -4], cp: 10, pp: 10, nk: 70, hd: -40, jaw: 44, crest: 1, aN: [10, 12, 12, -0.5, 0.8], aF: [18, 16, -6], hN: [-50, 1.7, 0.3], hF: [-60, 1.7, 0.3], pool: 17, poolX: 2 }, LURK)], [6, P({ b: [-10, -9], cp: -30, pp: -20, nk: 100, hd: -70, jaw: 34, aN: [6, 18, 12, 0.4, 0.5], aF: [14, 20, -6, 0.4, 0.5], hN: [-70, 1.6, 0.4], hF: [-70, 1.6, 0.4], pool: 20, poolX: -4, lap: 1.4 }, LURK)], [7, P({ b: [-8, -18], cp: -40, pp: -20, nk: 110, hd: -80, jaw: 20, shut: 1, aN: [6, 22, 10, 0.4, 0.5], aF: [12, 23, -6, 0.4, 0.5], hN: [-84, 1.4, 0.5], hF: [-80, 1.4, 0.5], pool: 17, poolX: -4, lap: 3 }, LURK)], [7, P({ b: [-8, -31], cp: -40, pp: -20, nk: 110, hd: -80, shut: 1, aN: [6, 23, 10, 0.4, 0.5], aF: [12, 16, -6, 0.4, 0.5], hN: [-86, 1.2, 0.6], hF: [-80, 1.3, 0.6], pool: 12, poolX: -3, lap: 4.4 }, LURK)], [8, P({ b: [-8, -60], pool: 9, poolX: -2, poolH: 2, lap: 6 }, LURK)]] },
  turn: { keys: () => [[4, P({ sh: 3, splay: 2.6, crest: 0.8, b: [-4, 18.6], yaw: 74, cy: 10, cp: 44, ny: 0, hy: -8, nk: 26, fN: [-6, 0, 0], fF: [3, 0, 0], aN: [2, -20, 9], aF: [8, -20, -6], hN: [70, 1, 0.5], hF: [64, 1, 0.5], ta: 20, tc: 60 })], [4, P({ b: [-6, 19.4], yaw: 50, cy: 8, cp: 45, fN: [-10, 0, 0], fF: [5, 0, 0], aN: [8, -21, 9], aF: [15, -17, -5], ta: 18, tc: 60 })]] },
};
export const NAMES = Object.keys(CLIPS);
export const bakeKind = () => G.bakeKind(CLIPS, { splash: [0, 1, 2, 3, 4].map((i) => splash(i)) });
