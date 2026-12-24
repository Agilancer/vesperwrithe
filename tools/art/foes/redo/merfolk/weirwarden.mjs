// The Weir Warden, made again (24 December 2026). He kept the eel-weirs under the Sallow Run and nobody has told him to stop: a pike as big as
// a door, stood up on end in the deep water, long flat jaw, copper comb, a net's corks slung across him, and the eel-spear of the trade.
import { ghoul, V, ell, cone, clamp, rad, INK, mix, PAL } from '../ghouls/_ghoul.mjs';
import { fan, spinesOf, webs, ring, splash, rod, leister, WATER } from './_river.mjs';
import { Img, ink } from '../lycans/_beast.mjs';
const { FOES_BEASTS: BE, FOES_ELEMENTS: EL, FOES_GARRISON: GA, PHOBOS: PH } = PAL;
const HIDE = EL.merrow, BELLY = [EL.merrow[0], EL.belly[0], EL.belly[1], EL.belly[2], EL.belly[3], EL.belly[4]], COMB = GA.copper, TOOTH = BE.tusk, MAW = [BE.petal[0], BE.petal[1], BE.petal[2], BE.petal[3]], EYE = [EL.gaze[1], EL.gaze[2], EL.gaze[3], EL.gaze[4]], NAIL = [HIDE[0], BE.tusk[0], BE.tusk[1], BE.tusk[2]], NAILF = [HIDE[0], HIDE[1], HIDE[2], HIDE[3]], ROPE = PH.rope, CORK = [ROPE[1], ROPE[2], ROPE[3], ROPE[4], BE.tusk[2]];
const E = (S, fr, f, u, r, rs, k, o) => ell(fr.at(f, u, r), rs, fr, k, o), wrap = (v) => ((v % 1) + 1) % 1;
const palm = (a, z) => a.hand.f.at(5 * z, -2.4 * z, 0);
const B = {
  pic: { W: 300, H: 190, OX: 130, OY: 160 }, d: { hs: 5, ah: 3, fl: 5, wl: 9, cu: [0.8, 12], neckAt: [3.4, 11.4], poll: 7, sa: [0.8, 8.6], sw: 11.6 },
  leg: [10, 10], legR: [4, 3, 3, 2], foot: 1, arm: [18, 18.5], armR: [5.8, 4.1, 5, 2.9], hand: 1.34, finger: 0.94, knuckle: 1.1, claw: 0.7, clawW: 2.2, fist: 1, wet: 1, head: 1.3, hinge: [-0.6, -2.4], muz: 16, fat: 11,
  skin: HIDE, cuts: [0.02, 0.2, 0.42, 0.66, 0.92], clawN: NAIL, clawF: NAILF, rim: BE.crow[5], smear: [WATER[1], WATER[2], WATER[3], WATER[4]],
  tips: (S) => V.add(grip(S), S.way, 92 - (S.p.back ?? 40)),
  // the other hand comes to the shaft: p.two how far along it from the first
  hold(S, far) { const p = S.p; S.way = dirOf(p); if (p.two === undefined) return; const g = grip(S), t = V.add(g, S.way, p.two); far([t[0] - 5.5, t[1] - 2, t[2] - 2], p.hF, p.eF || [-0.3, 0.7, -0.4]); },
  trunk(S) {
    const { pel, che, neck, p } = S, b = p.br, O = [E(S, che, 0, 1.6, 0, [10 + b * 0.4, 12, 12.4 + b * 0.4], 0), E(S, che, 0.6, -9, 0, [9.4, 9, 10.4], 4), cone(che.at(0, -12), pel.at(0, 0), 9.4, 10.6, 4), E(S, pel, 0, -4, 0, [11, 12, 11.4], 4), E(S, che, -4.6, 7.6, 0, [6.4, 6.6, 9], 4)];
    for (const s of [1, -1]) { O.push(E(S, che, 1, 9, 9 * s, [5.8, 5, 5.4], 2.4)); O.push(E(S, che, 5.4, 4.4, 5.4 * s, [5.4, 4.8, 5.4], 2.4, { sg: 'pec' })); }
    O.push(cone(che.at(1.6, 8.6), neck.at(6.4, 0), 8.2, 6.8, 5)); return O;
  },
  tone: {
    trunk: (S, [f, u, r], q) => { if (f - Math.abs(r) * 0.12 > 4.4) return { R: BELLY, dv: 0.02 + (wrap(u * 0.24 + f * 0.04) < 0.18 ? -0.2 : 0) }; const row = Math.floor(u / 4), v = wrap(u / 4), h = wrap((f + r * 0.5) / 5 + (row & 1) * 0.5); return { dv: (v < 0.26 && Math.abs(h - 0.5) < 0.36 ? -0.17 : 0.04) - (f < -5 ? 0.06 : 0) }; },
    arm: (S, a, P, q) => { const k = V.dot(V.sub(P, a.top), V.unit(V.sub(a.elb, a.top))); return { dv: q.sg ? 0.02 : wrap(k / 4.2) < 0.22 ? -0.13 : 0.05 }; }, hand: () => ({ dv: -0.02 }),
  },
  // a pike's: flat above, long, the underjaw out past the upper
  skull(S, add) {
    const h = S.head, k = h.k, j = S.jaw, e = (a, b, r, rs, kk, o, f = h) => ell(f.at(a, b, r), V.mul(rs, k), h, kk, o), c = (a, b, ra, rb, kk, f = h) => cone(f.at(...a), f.at(...b), ra * k, rb * k, kk);
    add('jaw', [c([-0.6, -4, 3.2], [13, -4.2, 1.5], 2.2, 1.7, 0, j), c([-0.6, -4, -3.2], [13, -4.2, -1.5], 2.2, 1.7, 2, j), e(14, -3.8, 0, [2.2, 1.9, 2.6], 1.6, {}, j), c([1, -5.4, 0], [10, -5.6, 0], 2.4, 1.6, 2, j)], { dv: -0.02, eps: 0.5, mat: (P) => { const [, b] = j.inv(P); return b < -4.4 ? { R: BELLY, dv: 0.02 } : { dv: 0 }; } });
    if (S.p.jaw > 3) add('gullet', [cone(V.mix(h.at(1, -1.8), j.at(1, -3.4)), V.mix(h.at(9, -2), j.at(10, -3.4)), (2.2 + S.p.jaw * 0.05) * k, (1.5 + S.p.jaw * 0.05) * k, 0)], { R: MAW, cuts: [0.26, 0.5, 0.78], noShadow: true, noSeam: true });
    add('head', [e(-0.4, 1, 0, [6.4, 4.8, 5.4], 0), c([2.4, 0.2, 2.2], [11, -1.4, 1.6], 2.9, 1.5, 2), c([2.4, 0.2, -2.2], [11, -1.4, -1.6], 2.9, 1.5, 2), e(12, -1.5, 0, [1.8, 1.3, 2.4], 1.2), e(-3.4, -1.8, 3.4, [3.6, 4, 2.6], 1.4), c([0.6, 4, 3.4], [4.6, 2.6, 3], 1.3, 0.8, 0.7)], { facet: h, hard: 0.5, eps: 0.5, selfSeam: 3, mat: (P) => { const [a, b] = h.inv(P); return { dv: b > 2 ? 0.1 : a > 4 ? 0.04 : 0 }; } });
  },
  last(K) {
    const { S, L, Q, px } = K, { head: h, che, p } = S, up = p.crest ?? 0.5, ln = (a, b) => mix(a, b, up), back = V.mul(h.F, -1);
    // the comb, from the brow over and down between the shoulders
    fan(L, Q, spinesOf(7, (t) => h.at(3 - t * 9, 4 + Math.sin(t * 2.6) * 1.4 - t * 4, 0), (t) => V.add(V.add(back, h.U, mix(1.5, 0.1, t) + (p.splay ? 0.8 : 0)), h.N, (0.5 - t) * (p.splay || 0)), (t) => ln(9, 17) * (0.62 + Math.sin(t * Math.PI) * 0.5)), { R: COMB, in: 0.36, up: 3, b: 2 });
    fan(L, Q, spinesOf(6, (t) => che.at(-8.6 - Math.sin(t * 3) * 1.6, 9 - t * 27, 0), (t) => V.add(V.mul(che.F, -1), che.U, 0.8 - t * 1.2), (t) => ln(7, 12) * (0.7 + Math.sin(t * Math.PI) * 0.5)), { R: COMB, in: 0.36, up: 0.6, b: 1 });
    fan(L, Q, spinesOf(4, (t) => h.at(-3.4 - t * 0.8, 0.6 - t * 5, 5.6), (t) => V.add(back, h.U, mix(0.7, -1, t)), (t) => ln(6, 10)), { R: COMB, in: 0.3, up: 5, b: 2 });
    for (const [a, dk] of [[S.aF, 1], [S.aN, 0]]) { const d = V.unit(V.sub(a.wri, a.elb)), n2 = V.unit([d[1], -d[0], 0]), o = n2[0] > 0.2 ? V.mul(n2, -1) : n2; fan(L, Q, spinesOf(4, (t) => V.add(V.add(a.elb, d, t * 11 - 1), o, 3), (t) => V.add(o, d, -0.9 + t * 0.4), (t) => 9.6 - t * 4), { R: COMB, in: 0.34, up: 0.6, dk, b: 2 }); }
    // the net's head-rope over his shoulder, and its corks
    const P = Array.from({ length: 13 }, (_, i) => { const t = i / 12, r = mix(8.6, -7.4, t), u = mix(9.6, -13.4, t); return che.at(Math.sqrt(Math.max(0.1, 1 - (r / 13.6) ** 2)) * (9.6 - Math.abs(u + 2) * 0.04) + 1.4, u, r); }); for (let i = 0; i < 12; i++) rod(L, Q, P[i], P[i + 1], 1.8, 1.8, ROPE, { b: 2, up: 3, at: () => (i & 1) - 1 });
    for (const i of [2, 5, 8, 11]) { const [X, Y] = Q.at(P[i]); if (Q.z[(Y + Q.OY) * Q.W + X + Q.OX] > P[i][2] + 4) continue; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (Math.abs(x) + Math.abs(y) < 4) px(X + x, Y + y, CORK[clamp(3 - Math.round((x + y * 1.5) * 0.5) - (Math.abs(x) + Math.abs(y) === 3 && y > 0 ? 1 : 0), 0, 4)]); }
    if (!p.bare) leister(L, Q, grip(S), S.way, p.back ?? 40, 78 - (p.back ?? 40), p.lay ?? 0);
    ring(K, p.poolX || 0, p.pool || 0, p.lap || 0, p.poolH ?? 3);
  },
  wear(K) { const { S, L, Q } = K; if (S.p.bare) for (const [a, dk] of [[S.aF, 1], [S.aN, 0]]) webs(L, Q, a, COMB, dk, B.hand); },
  face(K) {
    const { S, Q, px, run } = K, h = S.head, j = S.jaw, p = S.p, open = p.jaw > 9;
    if (!open) run([h.at(-1, -2.4, 4.6), h.at(3.4, -3, 3.8), h.at(12, -3, 2)], INK);
    for (const [a, n] of [[2.6, 2], [4.6, 3], [6.6, 2], [8.6, 3], [10.6, 2]]) { const [X, Y] = Q.at(h.at(a, -2.8, 3.8 - a * 0.2)); for (let i = 0; i < n + (open ? 1 : 0); i++) px(X, Y + i, TOOTH[i ? 2 : 3]); }
    for (const [a, n] of [[3.6, 2], [7.6, 3], [12.4, 3]]) { const [X, Y] = Q.at(j.at(a, -2.8, 3.4 - a * 0.16)); for (let i = 0; i < n; i++) px(X, Y - i, TOOTH[i ? 3 : 2]); }
    const [ex, ey] = Q.at(h.at(2.6, 1.4, 5)); for (const [x, y, c] of p.shut ? [[-1, 0, INK], [0, 1, INK], [1, 1, INK], [2, 0, INK]] : [[-2, -1, INK], [-1, -2, INK], [0, -2, INK], [1, -1, INK], [2, 0, INK], [-1, -1, INK], [0, -1, EYE[1]], [-2, 0, INK], [-1, 0, EYE[2]], [0, 0, EYE[3]], [1, 0, INK], [-1, 1, EYE[0]], [0, 1, EYE[1]], [1, 1, INK]]) px(ex + x, ey + y, c);
    const [nx, ny] = Q.at(h.at(11.6, -0.6, 1.6)); px(nx, ny, INK);
  },
};
// p.wa which way the leister points, degrees above level; p.wz how much of it at the eye
function dirOf(p) { return V.unit([Math.cos((p.wa ?? 70) * rad), -Math.sin((p.wa ?? 70) * rad), p.wz ?? 0]); }
const grip = (S) => { if (S.p.left) return [S.p.left[0], -S.p.left[1], 6]; const a = S.aN, d = V.unit(V.sub(a.wri, a.elb)); return V.add(V.add(a.wri, d, 5.4), [0, 0, 1.4]); };
export const G = ghoul(B), { mix2 } = G;
export const IDLE = { b: [-3, 7], yaw: 28, cy: 4, pp: 4, cp: 12, nk: 48, ny: -4, hd: 4, hy: -6, hr: 0, jaw: 3, br: 0.3, fN: [-6, -24, 0], fF: [4, -24, 0], aN: [4, -22, 13, -0.9, 0.3, 0.6], aF: [23, -27, -5, -0.6, 0.8], hN: [10, 0.3, 1.7], hF: [-6, 1.4, 0.16], wa: 104, back: 30, wind: 0, crest: 0.5, pool: 20, poolX: -2, poolH: 3 };
const I = IDLE, P = (o, b = I) => ({ ...b, ...o }), M = (a, b, t) => mix2(a, b, t);
const at = (x, y) => [x, y];
// the spear laid back past his ear, the other hand out at the mark
const COCK = P({ b: [-5, 9], yaw: 38, cy: 10, pp: -2, cp: -6, nk: 62, hd: 8, hy: -14, hr: -4, jaw: 10, br: 1.6, crest: 1, aN: [-8, 18, 12, -0.8, -0.5, 0.5], hN: [-20, 0.3, 1.7], aF: [28, 3, -4, -0.4, 0.8], hF: [-10, 1.3, 0.3], wa: 5, back: 30 });
const LOOSE = P({ b: [3, 5], yaw: 14, cy: -6, pp: 14, cp: 34, nk: 44, hd: -4, jaw: 32, br: 0, crest: 0.7, aN: [28, -8, 9, -0.6, 0.6], hN: [10, 1.5, 0.5], aF: [4, -26, -8, -0.8, 0.2], hF: [60, 1, 0.5], bare: 1 });
// both hands on it, up over his head
const HIGH = P({ b: [-4, 12], yaw: 36, cy: 4, pp: -4, cp: -12, nk: 66, hd: 6, jaw: 22, br: 2, crest: 1, aN: [6, 23, 10, -0.5, -0.6], hN: [-60, 0.3, 1.7], hF: [-60, 0.3, 1.7], eF: [0.4, -0.6, -0.3], wa: 138, back: 34, two: -15 });
// and down flat on the river
const SLAM = P({ b: [2, 0], yaw: 18, cy: 0, pp: 20, cp: 50, nk: 22, hd: -8, jaw: 36, br: 0, crest: 0.6, aN: [27, -12, 9, -0.6, 0.6], hN: [20, 0.3, 1.7], hF: [20, 0.3, 1.7], wa: 3, back: 34, two: -15, wind: 0.6 });
const DRAWN = P({ b: [-7, 6], yaw: 36, cy: 6, pp: 4, cp: 6, nk: 52, hd: 4, jaw: 12, br: 1.4, crest: 1, aN: [-13, -13, 13, -0.9, 0.2, 0.5], hN: [0, 0.3, 1.7], hF: [-6, 0.3, 1.7], wa: 14, back: 30, two: 27 });
const THRUST = P({ b: [6, 5], yaw: 14, cy: -8, pp: 16, cp: 36, nk: 56, hd: -2, jaw: 28, br: 0, crest: 0.6, aN: [24, -15, 10, -0.7, 0.6], hN: [0, 0.3, 1.7], hF: [0, 0.3, 1.7], wa: 36, back: 34, two: 7, eF: [-0.2, 0.9, -0.3], wind: 0.5 });
// the shaft held across him in both hands, his face down behind it
const BAR = P({ b: [-4, 3], yaw: 34, cy: 0, pp: 10, cp: 26, nk: 26, hd: 10, hy: -2, jaw: 2, br: 0.2, crest: 1, aN: [19, -14, 13, -0.6, 0.7, 0.3], hN: [-30, 0.3, 1.8], hF: [-40, 0.3, 1.8], wa: 74, back: 26, two: 31, wz: -0.12, lay: 9 });
const DEEP = P({ b: [-6, -37], cp: 40, nk: 30, hd: 0, pool: 13, poolH: 2, crest: 1, bare: 1, aN: [2, -20, 12], aF: [10, -20, -5] });
const CLIPS = {
  idle: { loop: 1, keys: () => [[10, P({})], [10, P({ b: [-3, 7.6], br: 0.9, cp: 11, lap: 1.4, wa: 104.6 })], [10, P({ b: [-2.8, 8], br: 1.3, cp: 10, lap: 2.8, jaw: 6, crest: 0.6, hr: 3 })], [10, P({ b: [-2.8, 7.6], br: 0.9, cp: 11, lap: 4.2, crest: 0.55, hr: 2 })], [10, P({ b: [-3, 7], br: 0.3, cp: 12.6, lap: 5.6, wa: 103.4 })], [10, P({ b: [-3.2, 6.4], br: 0, cp: 13, lap: 7, wa: 103.4 })]] },
  // the comb first, cutting the water like a saw, then the jaw, then all of him and the spear with him
  rise: { spring: { from: 2 }, keys: () => [[6, DEEP], [6, P({ b: [-5, -29], cp: 34, nk: 34, jaw: 12, pool: 19, poolX: 2, lap: 1.4, crest: 1 }, DEEP)], [6, P({ b: [-4, -8], cp: 20, nk: 46, jaw: 26, hd: -10, pool: 22, lap: 2.8, crest: 1, aN: [2, -14, 13, -0.9, 0.3, 0.6], aF: [22, -4, -5, -0.4, 0.8], hF: [-20, 1.4, 0.3], wa: 98 })], [7, P({ b: [-4, 11], cp: 2, nk: 58, hd: -4, jaw: 30, br: 1.4, pool: 21, lap: 4.2, crest: 1, aN: [2, -16, 13, -0.9, 0.3, 0.6], aF: [24, 0, -5, -0.4, 0.8], hF: [-20, 1.4, 0.3], wa: 108 })], [6, M(P({ b: [-3, 9], crest: 0.8 }), I, 0.6)]] },
  sink: { keys: () => [[5, P({ b: [-3, 8], cp: 18, nk: 40, crest: 0.9, wa: 100 })], [5, P({ b: [-4, -12], cp: 28, nk: 34, crest: 1, aN: [4, -16, 13, -0.9, 0.3, 0.6], aF: [22, -4, -5, -0.4, 0.8], wa: 92, pool: 22, lap: 1.4 })], [5, P({ b: [-5, -31], cp: 36, nk: 30, crest: 1, aN: [6, -14, 13, -0.9, 0.3, 0.6], aF: [20, -8, -5], wa: 84, pool: 18, lap: 2.8 })], [5, P({ b: [-6, -50], crest: 0.8, pool: 12, lap: 4.2 }, DEEP)]] },
  // thrown; and he feels about under him for another
  attack: { keys: () => [[5, M(I, COCK, 0.5)], [8, COCK], [10, P({ b: [-6.6, 9.4], cp: -11, br: 2.1, aN: [-12, 17, 12, -0.8, -0.5, 0.5], wa: 4 }, COCK)], [3, LOOSE], [6, P({ b: [4, 4.4], cp: 39, jaw: 24, aN: [23, -19, 6, -0.6, 0.6], hN: [40, 1.3, 0.6] }, LOOSE)], [8, P({ b: [-1, 5], yaw: 26, cy: 4, cp: 26, nk: 38, bare: 1, jaw: 4, crest: 0.3, aN: [2, -32, 12, -0.8, 0.4], hN: [60, 0.8, 1], aF: [20, -14, -5] })], [7, P({ b: [-2, 6], cp: 18, nk: 44, crest: 0.4, aN: [2, -26, 12, -0.9, 0.4], back: 14, wa: 98 })], [6, M(P({ cp: 16, back: 22, wa: 100 }), I, 0.6)]], pt: { 3: at(48, -52) } },
  // new: flat of it on the water, and the water goes where it is sent
  wave: { keys: () => [[6, M(I, HIGH, 0.5)], [8, HIGH], [12, P({ b: [-5.6, 13], cp: -17, br: 2.6, jaw: 30, wa: 146 }, HIGH)], [3, SLAM, 0, { sm: [['aN', 0.1, 10, 9, 1]] }], [7, P({ b: [3, -1], cp: 53, jaw: 28, wa: 1, wind: 0.2 }, SLAM)], [8, M(SLAM, P({ two: -15, back: 32 }), 0.5)], [6, M(P({ cp: 18 }), I, 0.6)]], pt: { 3: at(74, 0) } },
  // new: straight out with it at whatever stands on the bank
  thrust: { keys: () => [[5, M(I, DRAWN, 0.5)], [9, DRAWN], [6, P({ b: [-9, 6.4], cp: 2, br: 2, jaw: 16, aN: [-16, -8, 13, -0.9, 0.2, 0.5] }, DRAWN)], [3, THRUST], [5, P({ b: [7, 4.6], cp: 41 }, THRUST)], [8, M(THRUST, P({ two: 20, back: 30, wa: 30 }), 0.5)], [6, M(P({ cp: 16, wa: 80 }), I, 0.6)]], hit: { 3: [14, -54, 85, 34], 4: [14, -53, 87, 33] } },
  // new: the shaft across him
  barin: { keys: () => [[3, M(I, P({ two: 31, eF: undefined }, BAR), 0.6)], [4, P({ b: [-5, 2.4], cp: 29 }, BAR)]] },
  bar: { loop: 1, keys: () => [[8, BAR], [8, P({ b: [-4, 3.6], cp: 25, br: 0.8, lap: 1.6 }, BAR)], [8, P({ b: [-3.8, 4], cp: 24.4, br: 1, lap: 3.2 }, BAR)], [8, P({ b: [-4, 3.4], cp: 25.4, br: 0.5, lap: 4.8 }, BAR)]] },
  barhit: { keys: () => [[4, P({ b: [-9, 1.6], cp: 18, nk: 34, wa: 82, shut: 1, lap: 2 }, BAR), -2], [5, P({ b: [-6, 2.6], cp: 23, wa: 77, lap: 3 }, BAR)]] },
  hurt: { keys: () => [[3, P({ b: [-10, 7], yaw: 40, cp: -16, pp: -4, nk: 70, hd: -24, hr: 10, jaw: 36, crest: 1, aN: [-2, -12, 14, -0.9, 0.2, 0.6], aF: [20, 6, -7, -0.4, 0.7], hF: [-40, 1.6, 0.3], wa: 122, wind: 0.3 }), -3], [6, P({ b: [-8, 5], cp: 0, nk: 58, hd: -8, hr: 5, jaw: 16, crest: 0.7, aF: [22, -6, -6, -0.4, 0.8], wa: 114 }), -2], [5, M(P({ b: [-6, 6], cp: 6 }), I, 0.5)]] },
  // over he goes like a felled post, and the spear stands in the water by itself a while, and then does not
  death: { hold: 1, keys: () => [[4, P({ b: [-9, 9], yaw: 40, cp: -20, pp: -6, nk: 78, hd: -34, hr: 12, jaw: 44, crest: 1, aN: [2, -6, 14, -0.8, 0.4, 0.6], hN: [-30, 1.4, 0.4], aF: [18, 12, -7, -0.4, 0.6], hF: [-60, 1.6, 0.3], left: [10, 30], wa: 96, back: 30, wind: 0.3 }), -4], [7, P({ b: [-11, 4], yaw: 40, cp: -44, pp: -20, nk: 100, hd: -56, jaw: 40, shut: 1, crest: 0.9, aN: [4, 12, 14, 0.3, 0.6], hN: [-70, 1.6, 0.35], aF: [12, 18, -7, 0.3, 0.6], hF: [-80, 1.6, 0.35], left: [14, 26], wa: 92, back: 30, pool: 24, poolX: -6, lap: 1.4 }), -2], [7, P({ b: [-12, -12], yaw: 36, cp: -64, pp: -34, nk: 124, hd: -76, jaw: 28, shut: 1, crest: 0.6, aN: [4, 18, 13, 0.3, 0.6], hN: [-84, 1.4, 0.5], aF: [10, 21, -7, 0.3, 0.6], hF: [-84, 1.4, 0.5], left: [16, 21], wa: 88, back: 30, pool: 28, poolX: -10, lap: 2.8 })], [8, P({ b: [-12, -30], yaw: 36, cp: -70, pp: -34, nk: 130, hd: -80, shut: 1, crest: 0.4, aN: [4, 22, 13, 0.3, 0.6], hN: [-86, 1.2, 0.6], aF: [9, 24, -7, 0.3, 0.6], hF: [-86, 1.2, 0.6], left: [17, 14], wa: 86, back: 30, pool: 24, poolX: -8, lap: 4.2 })], [9, P({ b: [-12, -80], left: [18, 2], wa: 84, back: 30, pool: 9, poolX: 17, poolH: 2, lap: 5.6 })], [9, P({ b: [-12, -80], left: [18, -18], wa: 82, back: 30, pool: 8, poolX: 18, poolH: 2, lap: 7 })], [10, P({ b: [-12, -80], left: [19, -44], wa: 80, back: 30, pool: 6, poolX: 19, poolH: 1, lap: 8.4 })]] },
  turn: { keys: () => [[4, P({ splay: 3, crest: 0.8, yaw: 74, cy: 8, hy: -8, aN: [2, -22, 13], aF: [8, -20, -9], wa: 98 })], [4, P({ yaw: 52, cy: 6, aN: [4, -22, 13], aF: [15, -18, -7], wa: 101 })]] },
};
// the water he sends: a comber as high as a man's belt, its lip coming over; the last two frames of it are it falling down
function comber(i) {
  const W = 92, H = 60, OX = 48, OY = 54, L = new Img(W, H), set = (x, y, c) => { x = Math.round(x) + OX; y = Math.round(y) + OY; if (x >= 0 && y >= 0 && x < W && y < H) L.d[y * W + x] = c; }, k = [1, 1.04, 0.98, 0.64, 0.32][i], top = 43 * k, ph = [0, 2.1, 4.2, 1, 3][i], curl = [1, 1.12, 1.2, 0.9, 0.3][i];
  const back = (u) => -42 + 40 * Math.pow(u, 0.62), face = (u) => 5 + 17 * Math.pow(1 - u, 2.4) + 15 * curl * Math.pow(Math.max(0, (u - 0.5) / 0.5), 1.7);
  for (let y = 0; y <= top; y++) { const u = y / top, a = back(u) + Math.pow(Math.max(0, (u - 0.8) / 0.2), 2.6) * 12, b = face(u) - Math.pow(Math.max(0, (u - 0.8) / 0.2), 3) * 12; for (let x = Math.ceil(a); x <= b; x++) { const v = (x - a) / Math.max(1, b - a), in_ = b - x, run = Math.sin(v * 13 - u * 3.4 + ph);   // the streaks of it run up its back and over
      set(x, -y, u > 0.86 ? WATER[in_ < 3 && u < 0.92 ? 3 : 4] : in_ < 2.4 && u > 0.46 ? WATER[4] : in_ < 9 ? WATER[u > 0.3 && Math.sin(u * 16 + ph) > 0.55 ? 2 : 1] : x - a < 2.2 && u > 0.12 ? WATER[3] : run > 0.66 ? WATER[3] : u < 0.16 ? WATER[1] : WATER[2]); } }
  // the lip coming over, torn into three
  if (i < 4) for (const [dx, len, w0] of [[-1, 13, 4], [-5.4, 9, 3.4], [-9, 5.4, 3]]) { const x0 = face(0.9) + dx, y0 = -top * 0.88; for (let t = 0; t <= 1; t += 0.03) { const w = w0 * (1 - t) + 0.6, x = x0 + Math.sin(t * 1.9) * 4 * curl, y = y0 + t * len * k * curl; for (let q = -w / 2; q <= w / 2; q += 0.5) set(x + q, y, q > 0.2 ? WATER[4] : WATER[3]); } }
  for (const [x, y, s] of [[29, 0.5, 2], [33, 0.86, 2], [21, 1.1, 2], [6, 1.12, 2], [27, 0.22, 2]]) { const X = x * (0.7 + k * 0.3) + Math.sin(ph + y * 9) * 1.6, Y = -top * y + Math.cos(ph + x) * 1.4; for (let b = 0; b < s; b++) for (let a = 0; a < s; a++) set(Math.round(X) + a, Math.round(Y) + b, WATER[a + b ? 3 : 4]); }
  for (let x = -42; x <= 30; x++) { const h = 1 + Math.round(1.6 + Math.sin(x * 0.62 + ph) * 1.5); for (let y = 0; y < h; y++) set(x, -y, y === h - 1 ? WATER[4] : WATER[3]); }
  ink(L); return { img: L, ox: OX, oy: OY };
}
// the leister in the air, at sixteen angles
const flying = (a) => { const W = 124, H = 124, L = new Img(W, H), Q = { W, H, OX: 62, OY: 62, g: new Int16Array(W * H), z: new Float32Array(W * H).fill(-1e9), keep: new Set() }, u = [Math.cos(a), Math.sin(a), 0]; leister(L, Q, V.mul(u, -20), u, 26, 34); ink(L); return { img: L, ox: 62, oy: 62 }; };
export const NAMES = Object.keys(CLIPS);
export const bakeKind = () => G.bakeKind(CLIPS, { splash: [0, 1, 2, 3, 4].map((i) => splash(i)), comber: [0, 1, 2, 3, 4].map(comber), spear: Array.from({ length: 32 }, (_, i) => flying(i * Math.PI / 16)) });
