// The Lank Ghast, made again (24 December 2026). Long hunger: a tall thing folded under its own shoulder blades, every rib of it to be
// counted, arms that reach the ground from there, black hair hung wet before a face that is mostly mouth, and a scrap of the sheet it was
// buried in. It does not walk if it can help it: it bounds.
import { ghoul, V, ell, cone, crv, clamp, hash, rad, INK, mix, stepOf, clamp2, PAL } from './_ghoul.mjs';
import { skinAt } from '../lycans/_beast.mjs';
const { FOES_BEASTS: BE, FOES_DEAD: FD, ENV } = PAL;
export const HIDE = BE.grot, HAIR = [BE.crow[0], BE.crow[1], BE.crow[2], BE.crow[3], BE.crow[4]], LINEN = [BE.quill[1], BE.quill[2], BE.quill[3], BE.quill[4], BE.quill[5]], NAIL = [BE.grot[1], BE.wolf[2], BE.wolf[3], BE.wolf[4]], NAILF = [BE.grot[0], BE.grot[1], BE.grot[3], BE.grot[4]], MAW = [BE.petal[0], BE.petal[1], BE.petal[2], BE.petal[3]], EYE = [FD.gaze[2], FD.gaze[4], FD.gaze[5]], TEETH = [BE.wolf[3], BE.tusk[2], BE.tusk[3]], MUD = [ENV.earth[1], ENV.earth[2], ENV.earth[3], ENV.earth[4], ENV.earth[5]];
const E = (S, fr, f, u, r, rs, k, o) => ell(fr.at(f, u, r), rs, fr, k, o);
const B = {
  pic: { W: 320, H: 190, OX: 150, OY: 172 }, d: { hs: 4.4, ah: 4, fl: 7.4, wl: 6, cu: [1.4, 17], neckAt: [5, 10], poll: 12, sa: [2, 8.6], sw: 9.4 },
  leg: [21, 21.5], legR: [4.6, 3.1, 3, 2], foot: 1.22, arm: [25, 27], armR: [3.7, 2.7, 3, 2.1], hand: 1.3, finger: 1.45, knuckle: 0.95, claw: 1.4, clawW: 2.6, head: 1.1, hinge: [1.4, -3.6], muz: 12, fat: 10,
  skin: HIDE, cuts: [-0.04, 0.08, 0.2, 0.36, 0.56, 0.78, 1.0], clawN: NAIL, clawF: NAILF, rim: BE.crow[4], rimMax: 230, smear: [BE.grot[2], BE.grot[4], BE.grot[6], BE.wolf[6]], far: -0.27,
  trunk(S) {
    const { pel, che, neck, p } = S, b = p.br, O = [E(S, che, 0, 0, 0, [8.6 + b * 0.6, 12, 8.4 + b * 0.5], 0), E(S, pel, 0, 0.4, 0, [5.8, 5.6, 7.4], 2)];
    O.push(cone(che.at(-3.4, -8), pel.at(-1, 2), 4.4, 4.2, 3, { sg: 'loin' })); O.push(cone(che.at(3, -9), pel.at(2.4, 1), 3.2, 3.4, 3, { sg: 'loin' }));
    for (const s of [1, -1]) { O.push(E(S, che, 1, 8.8 - (s < 0 ? p.sh || 0 : 0), 7.4 * s, [5, 4.6, 4.6], 2)); O.push(ell(che.at(-7.4, 5.4, 4.6 * s), [2.6, 6.4, 3.4], che, 1.2, { sg: 'blade' })); O.push(cone(che.at(4, 10, 1.4 * s), che.at(2, 10, 8 * s), 1.5, 1.5, 1.4)); }
    O.push(cone(che.at(3, 9), neck.at(9, 0), 4.2, 3.4, 3)); for (let i = 0; i < 7; i++) { const q = V.mix(che.at(-7, 12, 0), pel.at(-4.6, 2, 0), i / 6), w = V.add(q, che.F, -Math.sin((i / 6) * Math.PI) * 1.6); O.push(ell(w, [2, 1.7, 2], che, 0.9, { sg: 'spine' })); }
    return O;
  },
  tone: {
    trunk: (S, [f, u, r], q) => { if (q.sg === 'loin') return { dv: 0 }; if (q.sg === 'spine' || q.sg === 'blade') return { dv: 0.06 }; if (u < 5.6 && u > -12 && f > -6) { const y = u + f * 0.26, k = ((y / 3.3) % 1 + 1) % 1; return { dv: k < 0.38 ? -0.22 : 0.16 }; } return { dv: 0.08 }; },
    leg: (S, l, P, q) => ({ dv: (q.sg ? -0.04 : -0.02) - (P[1] > -5 ? 0.08 : 0) }), arm: (S, a, P, q) => { const t = q.sg ? clamp(V.dot(V.sub(P, a.elb), V.unit(V.sub(a.wri, a.elb))) / 27) : 0; return { dv: 0.05 - (t > 0.75 ? (t - 0.75) * 0.7 : 0) }; }, hand: () => ({ dv: 0.05 }),
  },
  skull(S, add) {
    const h = S.head, k = h.k, j = S.jaw, e = (a, b, r, rs, kk, o) => ell(h.at(a, b, r), V.mul(rs, k), h, kk, o), c = (a, b, ra, rb, kk, f = h) => cone(f.at(...a), f.at(...b), ra * k, rb * k, kk);
    add('jaw', [c([1, -5, 3.4], [10, -6.4, 1.4], 1.7, 1.5, 0, j), c([1, -5, -3.4], [10, -6.4, -1.4], 1.7, 1.5, 1.4, j), c([8.6, -6.8, 0], [10.4, -7.6, 0], 1.9, 1.5, 1.4, j)], { dv: -0.02, eps: 0.5 });
    if (S.p.jaw > 3) add('gullet', [cone(V.mix(h.at(2.4, -3.4), j.at(2.4, -4.6)), V.mix(h.at(9, -3.4), j.at(9, -5)), (2.2 + S.p.jaw * 0.055) * k, (1.5 + S.p.jaw * 0.05) * k, 0)], { R: MAW, cuts: [0.28, 0.54, 0.84], noShadow: true, noSeam: true });
    add('head', [e(0.6, 2.4, 0, [6.6, 6.2, 5.6], 0), c([3, 0, 2.6], [9.6, -2.2, 1.6], 2.6, 1.8, 1.6), c([3, 0, -2.6], [9.6, -2.2, -1.6], 2.6, 1.8, 1.6), e(5.8, 3, 0, [2, 1.7, 4.4], 1), e(5.6, -0.6, 3.6, [2.2, 1.4, 1.5], 0.7), c([6.6, 1.4, 0], [9.6, -0.4, 0], 1.3, 1, 0.8)], { facet: h, hard: 0.5, eps: 0.5, selfSeam: 3, holes: [ell(h.at(6.8, 1, 3.5), [1.9, 1.5, 2], h, 0)], mat: (P) => { const [a, b, r] = h.inv(P); return { dv: b > 5 ? 0.06 : b < -1 && a < 5 ? -0.14 : 0.04 }; } });
  },
  wear({ S, L, Q, J, grp }) {
    const { che, neck, head: h, pel, p } = S, wd = p.wind || 0, down = [0, 1, 0], T = grp('trunk'), bk = V.mul(pel.F, -1);
    // the sheet: what is left of it about his loins, and a strip that has caught on his wrist
    for (const [f, r, l, w, b, d] of [[-3.4, -2, 17, 6, 1, 0.3], [2.6, -2, 15, 6, 1, -0.05], [-3, 5, 21, 6.4, 2, 0.24], [0.6, 6.6, 17, 6.4, 3, 0.08], [3.6, 4.6, 19, 6, 2, -0.1]]) Q.lock(L, pel.at(f, 2.4, r), -(d + wd * 0.3), 1, l + (p.b[1] < 20 ? -4 : 0), w, LINEN, b, { up: 2, root: 0, curl: wd * 0.12, line: 0 });
    Q.lock(L, pel.at(-5, 3.4, 5.6), 1, 0.16, 11.6, 3.6, LINEN, 2, { up: 4, blunt: 1, root: 0, line: 0 });
    { const a = S.aN, q = V.mix(a.elb, a.wri, 0.86), d = V.unit(V.sub(a.wri, a.elb)); Q.lock(L, V.add(q, [0, 1.6, 2]), -0.3 - wd * 1.4, 1, 15, 3.4, LINEN, 2, { up: 3, root: 0, curl: 0.3 + wd * 0.5 }); Q.lock(L, V.add(q, d, -2.4), d[1] > 0 ? 0.5 : -0.5, 1, 5.4, 3.2, LINEN, 3, { up: 4, blunt: 1, root: 0 }); }
  },
  // hair, laid over the head and hung where it falls
  last({ S, L, Q, px, J }) {
    const h = S.head, p = S.p, wd = clamp2(p.hd < -6 ? Math.max(0.25, p.wind || 0) : (p.wind || 0), -0.08, 0.75), ex = h.at(7, 1.2, 4), side = p.yaw + p.cy < 62;
    // it hangs behind the eye and never before it: what would fall across the face is parted from it
    const fall = (a, b, r, l, w, i, lean = 0, u = 3) => { const q = h.at(a, b, r), lim = ex[0] - 3.4 - w * 0.5 - Math.max(0, lean) * 6; if (side && q[1] < ex[1] + 2 && q[0] > lim) q[0] = Math.max(lim, q[0] - 6); Q.lock(L, q, lean - wd * 0.9, 1, l, w, HAIR, i, { up: u, root: 0, curl: Math.max(0, wd) * 0.5 }); };
    for (const [a, b, r, l, w, i, lean] of [[-6, 3.6, 2, 22, 5.4, 1, -0.3], [-4.6, 6, 3.4, 25, 5.8, 2, -0.24], [-3, 1.6, 5, 24, 5.4, 2, -0.1], [-1.6, 5.4, 4.8, 21, 5, 3, -0.1], [1, 6.6, 4.2, 19, 4.2, 2, 0.02], [3.2, 7.4, 3, 11, 3.2, 3, 0.1]]) fall(a, b, r, l + (p.long || 0), w, i, lean);
    const { pool: w0, poolX: x0 = 0 } = p, { W, OX, OY } = Q; if (w0) for (let X = -Math.round(w0); X <= w0; X++) { const t = X / (w0 + 0.5), hh = Math.max(1, Math.round((p.poolH || 4) * Math.sqrt(1 - t * t) + Math.sin(X * 0.7 + (p.lap || 0)) * 0.9)); for (let y = 1; y <= hh; y++) px(OX + Math.round(x0) + X, OY - y, y === hh ? (Math.sin(X * 0.5 + (p.lap || 0)) > 0.1 ? MUD[4] : MUD[3]) : y === hh - 1 ? MUD[2] : MUD[1]); }
  },
  face({ S, L, Q, px }) {
    const h = S.head, j = S.jaw, p = S.p, put = (P, T) => { const [ex, ey] = Q.at(P); for (const [x, y, c] of T) px(ex + x, ey + y, c); };
    if (p.shut) put(h.at(7, 1.2, 4), [[-1, 0, HIDE[1]], [0, 1, HIDE[0]], [1, 1, HIDE[0]], [-1, 1, HIDE[0]]]); else put(h.at(7, 1.2, 4), [[-1, -1, HIDE[0]], [0, -1, HIDE[0]], [1, -1, HIDE[0]], [-2, 0, HIDE[0]], [-1, 0, INK], [0, 0, EYE[1]], [1, 0, EYE[2]], [2, 0, HIDE[0]], [-1, 1, INK], [0, 1, EYE[0]], [1, 1, HIDE[0]]]);
    put(h.at(10, -0.8, 1.6), [[0, 0, INK], [0, 1, HIDE[1]]]);
    // needles, above and below
    for (const [a, n] of [[3.6, 2], [5.4, 2], [7.2, 3], [9.2, 3]]) { const [X, Y] = Q.at(h.at(a, -3.4, 3 - a * 0.12)); for (let i = 0; i < (p.jaw > 9 ? n + 1 : n); i++) px(X, Y + i, TEETH[i ? 1 : 2]); }
    if (p.jaw > 9) for (const [a, n] of [[4.6, 2], [6.6, 2], [8.8, 3]]) { const [X, Y] = Q.at(j.at(a, -4.6, 2.8 - a * 0.12)); for (let i = 0; i < n; i++) px(X, Y - i, TEETH[i ? 1 : 0]); }
  },
};
export const G = ghoul(B), { mix2 } = G;
export const IDLE = { b: [-9, 36], yaw: 27, cy: 5, pp: 20, cp: 50, nk: 10, ny: -4, hd: 20, hy: -8, hr: 0, jaw: 8, br: 0.3, fN: [-18, 0, 0], fF: [6, 0, 0], aN: [5, -41, 10, -0.9, 0.1, 0.5], aF: [23, -34, -4, -0.7, 0.6], hN: [66, 1.35, 0.35], hF: [44, 1.35, 0.35], wind: 0 };
const I = IDLE, P = (o, b = I) => ({ ...b, ...o }), M = (a, b, t) => mix2(a, b, t), SPEED = 0.694;
// long, slow steps with the knees coming up to its elbows, a hand put to the ground before each
function stalk(n = 10, d = 8) {
  const st = SPEED * d, K = []; for (let j = 0; j < n; j++) { const a = (j / n) * 2 * Math.PI, s = Math.cos(a), lo = Math.cos(2 * a - 0.5);
    K.push([d, P({ b: [-9 + Math.sin(2 * a) * 0.8, 35 - lo * 1.6], yaw: 27 + s * 6, cy: 5 - s * 13, cp: 53 + Math.sin(2 * a) * 2.4, nk: 9 - Math.sin(2 * a - 0.7) * 4, hd: 20 + Math.sin(2 * a - 0.7) * 4, jaw: 8 + lo * 3, hr: s * 4,
      fN: stepOf(j, n, 0, -7, 11, st, 9), fF: stepOf(j, n, 0.5, -1, 11, st, 9), aN: [9 - s * 14, -38 - Math.abs(s) * 1.4, 10, -0.9, 0.2, 0.5], aF: [18 + s * 12, -36 + s * 3, -4, -0.8, 0.5], hN: [68 - s * 24, 1.2, 0.45], hF: [56 + s * 22, 1.2, 0.45] }), st]); }
  return K;
}
const CR = P({ b: [-13, 21], pp: 34, cp: 74, nk: 40, hd: 2, jaw: 12, br: 1, fN: [-19, 0, 0], fF: [4, 0, 0], gN: [13, 0, 6], gF: [28, 0, -3], hN: [8, 1.4, 0.16], hF: [6, 1.4, 0.16] });
const REAR = P({ b: [-12, 39], yaw: 30, cy: 14, pp: 2, cp: 8, nk: 20, hd: 14, jaw: 34, br: 1.6, fN: [-19, 0, 0], fF: [8, 0, 0], aN: [-22, 34, 14, -0.8, -0.2, 0.7], aF: [16, 42, -9, 0.6, 0.6], hN: [-100, 1.6, 0.4], hF: [-58, 1.6, 0.4] });
const RAKED = P({ b: [1, 30], yaw: 20, cy: -16, pp: 32, cp: 72, nk: 34, hd: 4, jaw: 30, br: 0, fN: [-17, 0, 24, -20], fF: [17, 0, 0], aN: [38, -26, -2, -0.3, 0.9], aF: [26, -34, -8, -0.4, 0.9], hN: [34, 1.4, 0.35], hF: [52, 1.3, 0.4] });
// the long arm: drawn back behind the shoulder till the elbow stands up over the spine, and then all of it at once
const NOCK = P({ b: [-16, 30], yaw: 38, cy: 26, pp: 22, cp: 40, nk: 22, ny: -14, hd: 10, hy: -20, jaw: 6, br: 1.4, fN: [-26, 0, 0], fF: [4, 0, 0], aN: [-33, 13, 14, -0.1, 1, 0.3], gF: [25, 0, -3], hN: [-158, 1.5, 0.35], hF: [8, 1.4, 0.16] });
const SHOT = P({ b: [5, 29], yaw: 14, cy: -26, pp: 30, cp: 62, nk: 36, hd: 0, jaw: 30, br: 0, fN: [-20, 0, 30, -24], fF: [20, 0, 0], aN: [51, 0, -3, 0, 1], aF: [-16, -24, -10, -0.8, 0.5], hN: [2, 1.3, 0.12], hF: [120, 1, 0.5], wind: 0.8 });
// bent back out of the way of it, hands trailing: the blade goes by before its face
const BENT = P({ b: [-9, 33], yaw: 30, cy: 4, pp: -26, cp: -52, nk: 78, hd: -34, hy: -4, jaw: 14, br: 1.6, fN: [-14, 0, 0], fF: [9, 0, 0], aN: [-22, -34, 12, -0.7, -0.6, 0.6], aF: [-20, -35, -8, -0.6, -0.6], hN: [60, 1.6, 0.3], hF: [40, 1.7, 0.25], wind: 0.2 });
const LIE = { cp: 84, pp: 78, nk: 82, shut: 1, jaw: 12 };
const CLIPS = {
  idle: { loop: 1, keys: () => [[10, P({})], [9, P({ b: [-9, 36.5], br: 0.8, cp: 48.6, nk: 12, hr: 2 })], [10, P({ b: [-8.8, 36.9], br: 1.3, cp: 47.4, nk: 14, hr: 6, jaw: 12, aF: [22, -34.6, -4, -0.7, 0.6] })], [10, P({ b: [-8.9, 36.7], br: 1, cp: 48, nk: 13, hr: 8, jaw: 10 })], [9, P({ b: [-9.1, 36.1], br: 0.4, cp: 49.4, nk: 11, hr: 4, hF: [50, 1.4, 0.4] })], [10, P({ b: [-9.2, 35.6], br: 0, cp: 51, nk: 9, hr: 0, jaw: 6 })]] },
  move: { loop: 1, speed: SPEED, keys: () => stalk() },
  attack: { keys: () => [[5, M(I, REAR, 0.45)], [7, REAR], [10, P({ b: [-13, 39.6], cp: 4, nk: 22, jaw: 38, br: 2, aN: [-25, 32, 14, -0.8, -0.2, 0.7], aF: [13, 43, -9, 0.6, 0.6] }, REAR)], [3, P({ b: [-4, 35], pp: 18, cp: 46, cy: -4, aN: [28, 18, 6, -0.2, 0.9], aF: [32, 12, -7, -0.2, 0.9], hN: [-14, 1.5, 0.3], hF: [8, 1.5, 0.3], jaw: 40 }, RAKED), 0, { sm: [['aN', 0.05, 11, 4]] }], [4, RAKED, 0, { sm: [['aN', 0, 8, 4]] }], [8, P({ b: [0, 29.4], aN: [30, -32, -3, -0.3, 0.9], aF: [18, -38, -9, -0.4, 0.9], hN: [58, 1.1, 0.5], jaw: 16 }, RAKED)], [6, M(RAKED, I, 0.45)], [6, M(RAKED, I, 0.8)]], hit: { 3: [4, -78, 72, 52], 4: [8, -56, 78, 56] }, ev: { 3: 'swing' } },
  // new: it shoots one arm out at the height of his chest
  reach: { keys: () => [[6, M(I, NOCK, 0.5)], [8, NOCK], [12, P({ b: [-18, 29], cy: 30, cp: 36, jaw: 4, br: 1.8, aN: [-37, 15, 14, -0.1, 1, 0.3], hN: [-164, 1.6, 0.3] }, NOCK)], [2, P({ b: [-4, 29], cy: 0, cp: 54, yaw: 24, aN: [24, 5, 7, -0.3, 0.9], jaw: 20 }, SHOT)], [4, SHOT, 0, { sm: [['aN', 0, 0, 3, 3]] }], [9, P({ b: [4, 28.6], aN: [49, -4, -3, 0, 1], hN: [22, 1.1, 0.5], jaw: 20, wind: 0.2 }, SHOT)], [7, M(SHOT, I, 0.4)], [7, M(SHOT, I, 0.78)]], hit: { 3: [10, -54, 54, 14], 4: [14, -52, 94, 14] }, ev: { 4: 'swing' } },
  bend: { keys: () => [[3, M(I, BENT, 0.55)], [6, BENT, -4], [8, P({ b: [-10, 32], cp: -56, nk: 82, hr: 6 }, BENT)], [5, M(BENT, I, 0.5)]] },
  crouch: { keys: () => [[5, M(I, CR, 0.55)], [6, CR], [8, P({ b: [-14, 19.6], cp: 78, nk: 44, jaw: 18, br: 1.4 }, CR)]] },
  air: { loop: 1, spring: { from: 2 }, keys: () => [[6, P({ b: [-16, 46], yaw: 22, pp: 34, cp: 48, nk: 34, hd: 4, jaw: 26, br: 1, fN: [-40, 17, 44, 30], fF: [-30, 22, 44, 30], aN: [4, 38, 11, -0.7, 0.5], aF: [24, 36, -8, -0.6, 0.6], hN: [-58, 1.6, 0.35], hF: [-50, 1.6, 0.35] })], [6, P({ b: [-17, 46], yaw: 22, pp: 46, cp: 62, nk: 44, hd: 2, jaw: 34, br: 0.8, fN: [-38, 24, 40, 26], fF: [-26, 28, 38, 26], aN: [28, 26, 10, -0.6, 0.7], aF: [38, 24, -7, -0.6, 0.7], hN: [-22, 1.7, 0.3], hF: [-24, 1.7, 0.3] })], [6, P({ b: [-17, 45], yaw: 22, pp: 50, cp: 74, nk: 52, hd: 0, jaw: 38, br: 0.4, fN: [-24, 20, 16, 6], fF: [-9, 22, 14, 6], aN: [43, 4, 8, -0.6, 0.8], aF: [46, 6, -6, -0.6, 0.8], hN: [8, 1.7, 0.3], hF: [4, 1.7, 0.3] })]], hit: { 0: [0, -92, 46, 50], 1: [6, -80, 52, 56], 2: [8, -66, 58, 60] } },
  pland: { spring: { from: 1.8 }, keys: () => [[4, P({ b: [-11, 16], cp: 90, nk: 56, jaw: 8, br: 1 }, CR)], [6, P({ b: [-12, 19], cp: 82, nk: 46 }, CR)], [5, M(CR, I, 0.45)], [5, M(CR, I, 0.8)]] },
  jump: { keys: () => [[6, P({ b: [-11, 24], pp: 30, cp: 62, nk: 30, aN: [-12, -34, 10, -0.9, 0.2], aF: [4, -36, -6, -0.9, 0.2], hN: [100, 1, 0.5], hF: [84, 1, 0.5] })], [6, P({ b: [-11, 41], pp: 14, cp: 34, nk: 22, fN: [-24, 10, 40, 24], fF: [-10, 15, 40, 24], aN: [14, 12, 10, -0.7, 0.6], aF: [28, 14, -6, -0.7, 0.6], hN: [-10, 1.4, 0.35], hF: [-20, 1.4, 0.35], jaw: 18 })], [6, P({ b: [-10, 39], pp: 20, cp: 44, nk: 16, fN: [-18, 12, 12, 0], fF: [6, 15, 10, 0], aN: [10, 22, 12, -0.7, 0.6], aF: [26, 20, -6, -0.7, 0.6], hN: [-34, 1.5, 0.35], hF: [-34, 1.5, 0.35] })]] },
  land: { keys: () => [[4, P({ b: [-11, 26], pp: 28, cp: 62, nk: 26, aN: [12, -36, 10], aF: [26, -34, -5] })], [6, P({ b: [-10, 32.4], pp: 23, cp: 55, nk: 14 })]] },
  hurt: { keys: () => [[3, P({ b: [-14, 35], yaw: 30, cy: -8, pp: -4, cp: 2, nk: 44, hd: -26, hr: 12, jaw: 34, br: 0.6, aN: [16, -24, 13, -0.5, 0.8], aF: [30, -10, -7], hN: [6, 1.6, 0.35], hF: [-10, 1.6, 0.35] }), -4], [5, P({ b: [-15, 32], pp: 10, cp: 26, nk: 24, hd: 6, hr: 6, jaw: 20, aN: [10, -34, 12], aF: [26, -22, -5] }), -2], [5, M(P({ b: [-12, 33], cp: 56 }), I, 0.5)]] },
  // struck, it goes up to all its height for once; then the string is cut, and it folds joint by joint under its own hair
  death: { hold: 1, spring: { from: 2 }, keys: () => [[5, P({ b: [-14, 40], yaw: 32, pp: -8, cp: -12, nk: 62, hd: -46, hr: 10, jaw: 40, br: 1.8, fN: [-20, 0, 0], fF: [2, 0, 0], aN: [18, -14, 14, -0.5, 0.8], aF: [28, 4, -8], hN: [-20, 1.7, 0.3], hF: [-40, 1.7, 0.3] }), -4], [8, P({ b: [-15, 41], yaw: 32, pp: -10, cp: -16, nk: 70, hd: -50, hr: 14, jaw: 44, br: 2, fN: [-20, 0, 0], fF: [2, 0, 0], aN: [10, -30, 14, -0.6, 0.6], aF: [24, -20, -8], hN: [60, 1.4, 0.4], hF: [30, 1.5, 0.35] })], [5, P({ b: [-16, 30], pp: 10, cp: 30, nk: 10, hd: 44, jaw: 18, shut: 1, aN: [2, -42, 12], aF: [16, -40, -6], hN: [86, 0.8, 0.5], hF: [80, 0.8, 0.5] })], [5, P({ b: [-16, 17], pp: 26, cp: 62, nk: -20, hd: 74, jaw: 14, shut: 1, fN: [-10, 0, 0], fF: [8, 0, 0], gN: [2, 0, 9], gF: [20, 0, -4], hN: [10, 1, 0.3], hF: [10, 1, 0.3] })], [5, P({ b: [-20, 9], ...LIE, nk: 40, hd: 26, fN: [-34, 0, 44, 0], fF: [2, 0, 0], gN: [16, 0, 10], gF: [30, 0, -5], hN: [6, 1.3, 0.2], hF: [6, 1.3, 0.2] })], [6, P({ b: [-24, 7.4], ...LIE, cp: 92, nk: 88, hd: 6, fN: [-56, 0, 64, 10], fF: [-12, 0, 20, -10], gN: [20, 0, 11], gF: [36, 0, -5], hN: [4, 1.4, 0.16], hF: [4, 1.4, 0.16] })], [8, P({ b: [-24, 6.6], ...LIE, cp: 93, nk: 90, hd: 4, hr: 16, fN: [-61, 0, 72, 10], fF: [-46, 0, 66, 10], gN: [22, 0, 12], gF: [38, 0, -5], hN: [4, 1.1, 0.34], hF: [4, 1.1, 0.34] })]] },
  // a hand; the other; the hair, wet with earth, and the face in it; and then more and more of it, till one would think there was no end
  rise: { keys: () => { const U = (y, o) => P({ b: [-9, y], fN: [-18, y - 36, 0], fF: [6, y - 36, 0], pool: 22, poolX: 3, poolH: 5, ...o }); return [[7, U(-52, { cp: 20, aN: [16, 38, 8, -0.6, 0.4], aF: [18, 12, -4], hN: [-74, 1.5, 0.35], pool: 13, poolH: 3 })], [7, U(-40, { cp: 24, aN: [22, 28, 8, -0.6, 0.4], aF: [24, 30, -5], hN: [-20, 1.5, 0.3], hF: [-88, 1.6, 0.35], pool: 18, poolH: 4, lap: 1 })], [6, U(-26, { cp: 40, nk: 20, hd: 30, shut: 1, gN: [21, 0, 7], gF: [28, 0, -4], hN: [10, 1.4, 0.18], hF: [8, 1.4, 0.18], lap: 2 })], [6, U(-10, { cp: 44, nk: 40, hd: -10, jaw: 22, gN: [21, 0, 7], gF: [28, 0, -4], hN: [10, 1.4, 0.18], hF: [8, 1.4, 0.18], lap: 3.2 })], [6, U(8, { cp: 50, nk: 34, hd: 0, jaw: 16, gN: [20, 0, 7], gF: [27, 0, -4], hN: [10, 1.4, 0.18], hF: [8, 1.4, 0.18], lap: 4.4 })], [6, P({ b: [-11, 23], cp: 62, pp: 28, nk: 30, jaw: 10, gN: [17, 0, 7], gF: [26, 0, -4], hN: [10, 1.4, 0.18], hF: [8, 1.4, 0.18], pool: 18, poolX: 1, poolH: 3, lap: 5.6 })], [6, P({ b: [-10, 31], cp: 56, pool: 11, poolH: 2 })]]; } },
  turn: { keys: () => [[5, P({ sh: 3, b: [-5, 34], yaw: 74, cy: 10, pp: 14, cp: 38, ny: 0, hy: -8, nk: 16, fN: [-8, 0, 0], fF: [3, 0, 0], aN: [0, -41, 10], aF: [8, -40, -7], hN: [80, 1.2, 0.45], hF: [74, 1.2, 0.45] })], [5, P({ b: [-8, 35], yaw: 50, cy: 8, cp: 45, fN: [-13, 0, 0], fF: [4, 0, 0], aN: [3, -41, 10], aF: [16, -38, -6] })]] },
};
export const NAMES = Object.keys(CLIPS);
export const bakeKind = () => G.bakeKind(CLIPS);
