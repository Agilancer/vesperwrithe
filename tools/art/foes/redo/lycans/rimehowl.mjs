// The Rimehowl, made again (27 December 2026): the wolf of the frozen Requiem, steel-blue, with the winter in his coat: hackles of rime, icicles for a
// beard, ice at his fingers' ends, a blue stone on his breast. He is cold, he is always cold, and he stands like it, with his shoulders up round his
// ears. The wolf is _pack.mjs's, on the Gorehide's bones.
import { pack, V, C, clamp, lerp, hash, rad, skinAt, cone, mix, INK } from './_pack.mjs';
import { Img, ink } from './_beast.mjs';
import * as PAL from '../../../palette.mjs';
const { FOES_BEASTS: BE, FOES_GARRISON: FG, ENV } = PAL;
const FR = FG.frost, COAT = FG.steel.slice(0, 6), LEATHER = [FG.nightblue[0], FG.nightblue[1], FG.nightblue[2], FG.nightblue[3], FG.nightblue[4], FG.nightblue[4]], ICE = [FR[2], FR[3], FR[4], FR[5]], GEM = [FG.oath[0], FG.oath[1], FG.oath[2], FG.oath[3], FG.oath[4]];
const IDLE = { b: [-13.4, 37.6], yaw: 29, cy: 8, pp: 7, cp: 31, nk: 6, ny: -6, hd: 15, hy: -8, hr: 0, jaw: 12, ear: 0.2, br: 0.3,
  fN: [-22, 0, 56], fF: [12.4, 0, 47], aN: [20, -25, 11], aF: [28, -14, -5], hN: [30, 1.3, 0.5], hF: [6, 1.3, 0.5], tl: [-34, -46, 40], wind: 0 };

const put = (L, Q, P, rows, z = 5) => { const [X, Y] = Q.at(P); rows.forEach((r, y) => r.forEach(([x, c]) => { const k = (Y + y) * Q.W + X + x; if (Q.g[k] && Q.z[k] > P[2] + z) return; L.d[k] = c; (Q.keep ??= new Set()).add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = P[2]; } })); };
function stone(L, Q, S) { const P = S.neck.at(-1, -13.4, 5), [z, a, b, c, d] = GEM;   // the blue stone, on a thong
  put(L, Q, [P[0], P[1] - 1, P[2]], [[[-3, INK], [-2, INK], [-1, INK], [0, INK], [1, INK], [2, INK], [3, INK]], [[-3, INK], [-2, b], [-1, c], [0, d], [1, c], [2, b], [3, INK]], [[-3, INK], [-2, a], [-1, d], [0, c], [1, b], [2, a], [3, INK]], [[-2, INK], [-1, c], [0, b], [1, a], [2, INK]], [[-2, INK], [-1, b], [0, b], [1, a], [2, INK]], [[-1, INK], [0, a], [1, INK]], [[0, INK]]], 7); }
// the beard: icicles off the chin and along the jaw; bd how long; past 2 it goes down to the floor and stands there
function beard(L, Q, S) {
  const { p, jaw: j } = S, bd = p.bd ?? 1, stuck = bd > 2, one = (a, r, l, w, z = 0) => { const P = j.at(a, -8.2, r), q = [P[0], stuck && l > 6 ? -1 : P[1] + l * bd, P[2] + z]; Q.spike(L, [V.add(P, [0, -1.5, 0]), [P[0], (P[1] + q[1]) / 2, q[2]], q], w, ICE, { base: 2, up: 5 }); };
  one(8, 3.4, 5, 3.2); one(11.6, 3.2, 8.4, 3.6); one(20.6, 1.6, 5.6, 3); one(15.6, 3, stuck ? 9 : 11.4, 4.2); one(18, 2.6, 7.6, 3.2, 1);
  if (stuck) { const P = j.at(16, -8, 2), n = Math.round(-P[1]); for (let i = 0; i < 5; i++) { const x = P[0] + [-7, 7, -3, 4, 0][i], h = [5, 6, 9, 10, 13][i]; Q.spike(L, [[x, -0.5, P[2] + 2 + i], [x + (x - P[0]) * -0.12, -h, P[2] + 2 + i]], [5, 5, 6, 6, 7][i], ICE, { base: 2, up: 6 }); } }
}
// what he breathes: a low bank of frost that goes along the floor from under his chin, and what it leaves standing on the flags behind it
function frost(L, Q, S) {
  const { W, OX, OY } = Q, m = S.head.at(22, -5, 0), fr = S.p.fr, fk = S.p.fk || 0, x0 = m[0] + 2, x1 = 128, X = lerp(x0 + 10, x1, fr), was = L.d.slice(), set = (x, y, c) => { const i = Math.floor(x + OX), j = Math.floor(y + OY); if (i < 0 || j < 0 || i >= W || j >= OY) return; const k = j * W + i; if (!was[k]) L.d[k] = c; };
  // splinters of ice, thickest where it was first; each a wedge with a lit side
  for (let i = 0; i < 17; i++) { const x = x0 - 2 + i * 6.4 + hash(i, 3, 5) * 3; if (x > X - 6) break; const h = 4 + hash(i, 1, 9) * 7 + (i % 3 === 0 ? 3 : 0), w = 2 + hash(i, 2, 4) * 1.4, ln = (hash(i, 7, 2) - 0.3) * 3; for (let y = 0; y < h; y++) { const q = 1 - y / h, c = x + ln * (y / h); for (let a = -Math.ceil(w * q); a <= Math.ceil(w * q); a++) if (Math.abs(a) <= w * q + 0.3) set(c + a, -1 - y, a > 0.4 ? FR[5] : a < -w * q * 0.4 ? FR[2] : FR[4]); } }
  if (fk > 0.7) return;
  // the breath itself: tongues of it laid one over another, all going one way, the foremost curling up where they meet the still air
  const T = Math.round(fr * 9), B = [], RR = FR.slice(1), len = X - x0; for (let i = 0; i < 3 + len / 6; i++) { const t = hash(i, T, 3), lv = i % 3, y0 = lerp(m[1] + 1, [-5, -11, -17][lv], Math.min(1, t * 2.4)), l = (16 + hash(i, T, 5) * 18) * (1 - fk * (0.4 + hash(i, 5, 5) * 0.5)); B.push([x0 - 3 + t * Math.max(2, len - l * 0.7), y0 + hash(i, T, 8) * 3, l, (lv ? 8.5 : 11) * (0.45 + 0.55 * Math.min(1, t * 2.2)) * (1 - fk * 0.55), lv === 2 ? -0.22 : lv ? -0.05 : 0.04, lv === 2 ? -0.7 : -0.2, 1 + lv, lv]); }
  for (let i = 0; i < 3; i++) B.push([x0 + len * (0.1 + i * 0.24), -4.5 - i, len * 0.42 + 6, 10.5 * (1 - fk * 0.5), 0.03, -0.1, 2, -1 + i * 0.1]);
  if (fk < 0.3) for (const [dx, y, l, w, a, c, b] of [[-15, -16, 20, 11, -0.35, -1.3, 3], [-13, -10, 22, 12, -0.1, -1.1, 2], [-12, -4, 20, 10, 0, -0.5, 2]]) B.push([X + dx, y, l, w, a, c, b, 4]);
  for (const [x, y, l, w, a, c, b] of B.sort((p, q) => p[7] - q[7])) if (w > 3) Q.lock(L, [x, Math.min(y, -w * 0.36), -40], Math.cos(a), Math.sin(a), l, w, RR, clamp(b, 1, 3), { curl: c, root: 0.05, noLine: true, up: 0 });
  for (let k = OY * W; k < W * Q.H; k++) L.d[k] = 0;
}
// a dart of ice, at one of sixteen angles: a hard long splinter, lit down one side, three flakes of rime behind it
function dart(a) {
  const L = new Img(34, 34), c = Math.cos(a), s = Math.sin(a), lx = 0.5, ly = -0.86, sd = (-s * lx + c * ly) > 0 ? 1 : -1;
  for (let y = 0; y < 34; y++) for (let x = 0; x < 34; x++) { const dx = x + 0.5 - 17, dy = y + 0.5 - 17, u = dx * c + dy * s, v = (-dx * s + dy * c) * sd, w = u > 0 ? 3.1 * (1 - u / 11.5) : 3.1 * (1 + u / 9); if (u > 11 || u < -9 || Math.abs(v) > w) continue; L.d[y * 34 + x] = v > w * 0.25 ? FR[5] : v > -w * 0.4 ? FR[4] : FR[3]; }
  for (const [u, v] of [[-11, 1.6], [-13.4, -1.4]]) for (const [i, j] of [[0, 0], [1, 0], [0, 1]]) { const x = Math.floor(17 + u * c - v * s) + i, y = Math.floor(17 + u * s + v * c) + j; L.d[y * 34 + x] = i || j ? FR[3] : FR[5]; }
  ink(L); return { img: L, ox: 17, oy: 17 };
}
const K = {
  COAT, MANE: [FR[1], FR[2], FR[3], FR[4], FR[4], FR[5]], BIB: [FR[0], FR[1], FR[2], FR[3], FR[4], FR[5]], CLAW: [FR[2], FR[3], FR[4], FR[5]], CLAWF: [FR[1], FR[2], FR[3], FR[4]], EYE: [GEM[2], GEM[4], GEM[4]], HIDE: LEATHER, IRON: FG.steel.slice(1),
  CUT: [0.02, 0.23, 0.48, 0.8, 1.03], m: 0.9, girth: 0.98, limb: 0.97, head: 1.14, hair: 0.96, stand: 1.1, ears: 0.96, brush: 1.1, rim: FG.steel[3], smear: [GEM[1], GEM[1], GEM[2], GEM[3]], idle: IDLE,
  cuff(add, a, far) { const d = V.unit(V.sub(a.wri, a.elb)), p0 = V.mix(a.elb, a.wri, 0.6), p1 = V.mix(a.elb, a.wri, 0.96), len = V.len(V.sub(p1, p0)); add('guard' + far, [cone(p0, p1, 6.2, 5.3, 0)], { R: LEATHER, cuts: [0.04, 0.24, 0.46, 0.74, 1], dv: far ? -0.1 : 0.06, eps: 0.4, ao: 0.3, keep: (P) => { const t = V.dot(V.sub(P, p0), d); return t > -0.4 && t < len + 0.4; }, mat: (P) => { const t = V.dot(V.sub(P, p0), d); return Math.abs(t - len * 0.5) < 0.9 ? { R: FR, v: 0.7, cuts: [0, 0.1, 0.2, 0.5, 0.9] } : { dv: t < 1.5 || t > len - 1.5 ? 0.18 : 0 }; } }); },
  gear(L, Q, S, A) { const tr = Q.groups.find((q) => q && q.name === 'trunk'), { pel, che, neck } = S; A.band(L, Q, tr, pel.at(0.2, 7), pel.F, pel.N, -150, 150, 3.8, LEATHER);
    // the rime on his shoulder: a few hard splinters of it, standing out of the hair
    for (const [f, u, r, dx, dy, l, w] of [[-3, 17, 9, -0.5, -0.85, 11, 5], [-8, 13, 9, -0.8, -0.6, 10, 5], [-11, 7, 9, -0.95, -0.3, 9, 4.4], [2, 18, 8, -0.2, -1, 8, 4]]) { const { s, n } = skinAt(tr, che.at(-2, 4, 0), V.sub(che.at(f, u, r), che.at(-2, 4, 0))); if (n[2] < -0.3) continue; const hk = 1 + (S.p.hack || 0) * 0.4; Q.spike(L, [V.add(s, [-dx, -dy, 0], 2), V.add(s, [dx, dy, 0], l * hk)], w, ICE, { base: 2, up: 6 }); } },
  after(L, Q, S) { stone(L, Q, S); beard(L, Q, S); },
  gait: { pp: 1, cp: 4, nk: -5 }, fx: (L, Q, S, A) => { if (S.p.fr) frost(L, Q, S); }, shots: () => ({ dart: Array.from({ length: 16 }, (_, i) => dart(i * Math.PI / 8)) }),
  clips: ({ P, I, mix2, off }) => {
    const IN = P({ b: [-18, 38], yaw: 34, cy: 6, pp: -8, cp: -6, nk: 44, hd: -26, jaw: 14, ear: 0.9, br: 3, fN: [-27, 0, 56], fF: [9, 0, 50], aN: [-14, -22, 14, -0.8, 0.2, 0.8], aF: [20, -20, -12, -0.3, 0.9], hN: [80, 1.7, 0.3], hF: [40, 1.7, 0.3], tl: [-34, -44, 20], hack: 1 });
    const OUT = P({ b: [-16, 26], yaw: 24, cy: 0, pp: 34, cp: 66, nk: -8, hd: 24, jaw: 34, ear: 0.9, br: 0.2, fN: [-34, 0, 56], fF: [0, 0, 42], gN: [18, 0, 3], gF: [28, 0, -3], hN: [6, 1.5, 0.16], hF: [4, 1.5, 0.16], tl: [-10, -20, -30] });
    const STUCK = P({ bd: 3, b: [-21, 30], yaw: 26, cy: 2, pp: 26, cp: 58, nk: -14, hd: 18, jaw: 5, ear: 0.9, br: 0.6, fN: [-32, 0, 52], fF: [0, 0, 40], gN: [10, 0, 4], gF: [22, 0, -4], hN: [4, 1.3, 0.2], hF: [4, 1.3, 0.2], tl: [-20, -20, -30] });
    const CURL = P({ wrap: 1, shut: 1, flat: 1, b: [-16, 15], yaw: 22, cy: 6, pp: 50, cp: 78, nk: -26, hd: 6, jaw: 2, ear: 0.5, br: 0.8, fN: [-8, 0, 10], fF: [2, 0, 10], gN: [8, 0, 4], gF: [14, 0, -4], hN: [4, 0.8, 0.5], hF: [4, 0.8, 0.5], tl: [10, 0, 0], hack: 1 });
    const CHILL = P({ b: [-15, 36.6], cp: 27, nk: 24, hd: -8, jaw: 6, br: 2.4, ear: 0.7, aN: [6, -27, 14, -0.8, 0.3], aF: [24, -18, -8], hN: [60, 1.6, 0.4], hF: [20, 1.6, 0.4], tl: [-36, -44, 10] });
    return {
      // he breathes quick and shallow, his shoulders up, and every so often a shudder goes through him
      idle: { loop: 1, keys: () => [[6, I], [6, off({ b: [0.2, 0.7], br: 0.9, cp: -1.2, nk: 1, aN: [0.8, 1.6, 0], aF: [-0.6, 1.4, 0], tl: [2, 8, -30] })], [7, off({ b: [0.3, 1], br: 1.5, cp: -2, nk: 2, hd: -1, jaw: 3, aN: [1.2, 2.2, 0], aF: [-1, 2, 0], hN: [-5, 0.1, 0], hF: [5, 0.1, 0], tl: [4, 14, -54] })], [6, off({ b: [0.1, 0.3], br: 0.5, cp: 0.4, nk: 0.4, jaw: 5, aN: [0.6, 0.6, 0], aF: [-0.4, 0.4, 0], tl: [3, 8, -60] })], [6, off({ b: [-0.2, -0.5], br: 0, cp: 1.6, nk: -1.6, hd: 1.4, jaw: 2, aN: [0.6, -0.8, 0], aF: [-0.6, -1.2, 0], hN: [4, -0.1, 0.1], tl: [0, 0, -34] })], [7, off({ b: [-0.2, -0.7], br: -0.4, cp: 2, nk: -2.4, hd: 2, aN: [0.4, -1.4, 0], aF: [-0.6, -1.6, 0], hN: [5, -0.1, 0.1], hF: [-3, -0.1, 0.1], tl: [-2, -6, -10] })]] },
      // two darts of ice off his breath, as he always had them
      volley: { keys: () => [[6, mix2(I, CHILL, 0.55)], [7, CHILL], [18, P({ b: [-16, 36], nk: 30, hd: -14, br: 3, cp: 23, jaw: 18, tl: [-40, -40, 0] }, CHILL)], [6, P({ b: [-8, 35], cp: 38, pp: 14, nk: 8, hd: 4, jaw: 38, ear: 1, br: 0, fN: [-24, 0, 70], fF: [15, 0, 46], aN: [-6, -26, 14, -0.9, 0.2], aF: [8, -26, -8], hN: [90, 1.6, 0.3], hF: [70, 1.6, 0.3], tl: [-14, -10, -10] })], [7, P({ b: [-10, 35], cp: 37, nk: 6, hd: 9, jaw: 24, aN: [4, -28, 13], aF: [16, -23, -7], hN: [60, 1.4, 0.4], hF: [40, 1.4, 0.4] })], [9, mix2(P({ b: [-12, 36] }), I, 0.4)]] },
      // new: a breath as long as he is, and then all of it along the floor
      inhale: { keys: () => [[5, mix2(I, IN, 0.5)], [7, P({ br: 1.6, cp: -2, nk: 38, hd: -18 }, IN)], [8, IN], [11, P({ b: [-19.4, 37.4], br: 4.4, cp: -10, nk: 48, hd: -30, jaw: 20, aN: [-17, -20, 15, -0.8, 0.2, 0.8], tl: [-40, -50, 0] }, IN)]] },
      breath: { keys: () => [[4, P({ fr: 0.24 }, OUT)], [4, P({ fr: 0.5, b: [-15.6, 25.6] }, OUT)], [4, P({ fr: 0.78, jaw: 36 }, OUT)], [6, P({ fr: 1, b: [-15.6, 25.6], jaw: 36 }, OUT)], [5, P({ fr: 1, fk: 0.45, jaw: 26 }, OUT)], [5, P({ fr: 1, fk: 0.8, jaw: 12, bd: 1.6 }, OUT)]], hit: { 0: [26, -20, 32, 20], 1: [26, -24, 58, 24], 2: [30, -26, 80, 26], 3: [40, -26, 90, 26] } },
      // and what comes of it: his beard has frozen to the flags. He puts his back into it
      spent: { loop: 1, keys: () => [[9, STUCK], [6, P({ b: [-24, 32], cp: 54, nk: -8, hd: 14, fN: [-36, 0, 60], jaw: 2, ear: 1 }, STUCK)], [6, P({ b: [-26, 32.6], cp: 52, nk: -5, hd: 12, hr: 6, fN: [-37, 0, 62], jaw: 2, ear: 1, br: 1.2, tl: [-34, -10, 10] }, STUCK)], [6, P({ b: [-25, 32.2], cp: 53, nk: -6, hd: 12, hr: -6, fN: [-36, 0, 60], jaw: 2, ear: 1, br: 1.4, tl: [-30, -14, 16] }, STUCK)], [9, P({ b: [-20, 29], cp: 60, nk: -15, hd: 19, br: 0, jaw: 8, ear: 0.7 }, STUCK)]] },
      // it goes, and he with it
      snap: { keys: () => [[4, P({ bd: 0.5, b: [-28, 28], pp: -20, cp: -20, nk: 34, hd: -20, jaw: 26, ear: 1, br: 1, fN: [-10, 9, 20], fF: [6, 14, 10], aN: [18, 6, 14, -0.4, 0.9], aF: [26, 14, -8], hN: [-30, 1.7, 0.3], hF: [-40, 1.6, 0.3], tl: [-8, 10, 10] }), -3], [9, P({ bd: 0.5, shut: 1, flat: 1, b: [-20, 17], yaw: 38, cy: 2, pp: -8, cp: 6, nk: 8, hd: 26, hr: 8, jaw: 14, ear: 1, fN: [-2, 0, 12], fF: [16, 0, 14], aN: [10, -32, 12, -0.9, 0.1, 0.5], aF: [14, -30, -5], hN: [76, 0.9, 0.5], hF: [70, 0.9, 0.5], tl: [6, -14, -14] })], [6, P({ bd: 0.7, b: [-18, 28], cp: 36, pp: 14, nk: 2, hd: 20, jaw: 8, fN: [-24, 0, 44], fF: [6, 0, 42] })]] },
      // sat down hard, and seeing two of everything
      daze: { loop: 1, keys: () => { const D = P({ bd: 0.7, shut: 1, flat: 1, b: [-20, 17], yaw: 38, cy: 2, pp: -8, cp: 6, nk: 8, hd: 26, hr: 14, jaw: 16, ear: 1, fN: [-2, 0, 12], fF: [16, 0, 14], aN: [10, -32, 12, -0.9, 0.1, 0.5], aF: [14, -30, -5], hN: [76, 0.9, 0.5], hF: [70, 0.9, 0.5], tl: [6, -14, -14] }); return [[9, D], [8, P({ hr: 4, cp: 10, hd: 36, b: [-20.4, 16.6] }, D)], [9, P({ hr: -14, cp: 3, hd: 28, hy: -6, br: 1 }, D)], [8, P({ hr: -4, cp: -3, hd: 12, nk: 16, br: 1.4, jaw: 26 }, D)]]; } },
      // the guard: tail over his nose, the rime on end, and he will wait for the weather to pass
      curlin: { keys: () => [[4, P({ b: [-18, 26], cp: 60, pp: 26, nk: -14, hd: 24, jaw: 4, ear: 0.7, fN: [-24, 0, 36], fF: [2, 0, 34], gN: [12, 0], gF: [22, 0], hN: [4, 1.2, 0.2], hF: [4, 1.2, 0.2], tl: [10, 20, 20] })], [5, P({ b: [-16, 13.4], cp: 82 }, CURL)]] },
      curl: { loop: 1, keys: () => [[10, CURL], [9, P({ b: [-16, 15.6], br: 1.8, cp: 76.4 }, CURL)], [10, P({ b: [-16, 16], br: 2.6, cp: 75.4, nk: -25 }, CURL)], [9, P({ b: [-16, 15.4], br: 1.6, cp: 77 }, CURL)]] },
      curlhit: { keys: () => [[4, P({ b: [-17.4, 14], br: 0, cp: 80, shut: 0 }, CURL), -1], [8, P({ b: [-16.4, 15.4], br: 1.4, shut: 0, hack: 1.6 }, CURL)]] },
    };
  },
};
const W = pack(K);
export const { solve, draw, clipOf, NAMES, bakeKind } = W; export { IDLE };
