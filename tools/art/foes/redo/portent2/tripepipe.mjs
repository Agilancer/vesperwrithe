import { ball, egg, bar, rope, join, cut, ring, slab, lathe3, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul } from '../small/_dead.mjs';
import { neck, poses, arm, hang, sheet, learn, aimed, round } from './_stalk.mjs';
const { ENV: E, FOES_BEASTS: FB, FOES_DEAD: FD, PHOBOS: P } = PAL, SK = FD.skinR, HO = FD.hood, MV = FB.harpySkin, GO = E.gold, ST = E.iron, BO = P.bone, RD = P.blood, AM = FB.ember, SM = E.marble, SW = FB.mercury, K0 = INK, RM = [SK, HO, MV, GO, ST, BO, RD, AM, SM, SW]; learn(...RM);
export const K = { w: 15, h: 55, back: -60, low: 0, canvas: { w: 290, h: 170, ox: 100, oy: 146 } };
const Q = poses(47, 13), G = Math.PI / 180, RIM = 15;
// p: hx hy b1 b2; pt yaw; jw; ey; bu [where along its neck the swelling is 0..1, how big]; fl how far it is let down like an empty stocking 0..1; hn how far its horns are laid back 0..1; ph; fe how long the ends of gut in the vat stand up
export const paint = (st, fr, p) => {
  const VT = frame3([0, p.vy ?? -3.4, 0], [0, p.vk || 0, -14]), c = clay(st), ph = p.ph || 0, jw = p.jw ?? 0.2, ey = p.ey ?? 1, fl = p.fl || 0, hn = p.hn || 0;
  // the vat it was thrown in: gold staves, steel hoops
  {
    c.body({ f: cut(0, lathe3([[-RIM, 16], [-RIM * 0.5, 15], [0, 13.6]]), lathe3([[-RIM - 1, 14], [-3, 12], [-2.6, 0.1]])), at: VT.at, M: VT.M, mid: [0, -7, 0], r: 20, R: GO, d: -1, lo: 0, cap: 4, th: STUFF.wet, id: 40, ramps: RM, tone: ({ x, z }) => (Math.abs((Math.atan2(z, x) / TAU * 18 + 40) % 1 - 0.5) < 0.09 ? -2 : 0) });
    for (const [y, r, w] of [[-RIM + 0.4, 16.4, 1.6], [-2, 14.6, 1.6]]) c.body({ f: ring([0, y, 0], r, w), at: VT.at, M: VT.M, mid: [0, y, 0], r: r + 2.4, R: ST, d: 1, lo: 0, cap: 5, th: STUFF.wet, id: 42, ramps: RM });
    c.body({ f: egg([0, 0, 0], [14, 3.4, 14]), at: VT.p([0, -RIM + 2, 0]), M: VT.M, mid: [0, 0, 0], r: 15, R: HO, d: -1, lo: 0, cap: 3, th: STUFF.wet, id: 41, ramps: RM });
    [[-10, -4, 150, 6], [-6, 8, 120, 7], [2, 10, 84, 6], [9, 7, 50, 7], [12, -2, 20, 5], [5, -8, 70, 8]].forEach(([x, z, a, n], i) => arm(c, VT.p([x, -RIM + 1, z]), { n, l: 2.2 * (p.fe ?? 1), a: (k) => -a + (p.vk || 0) + S(ph * 1 + i * 1.6 - k * 3) * 26 * k + (i & 1 ? 50 : -40) * k * k, r: [1.9, 0.7], tp: 1, R: SK, d: z < 0 ? -2 : -1, lo: 0, cap: z < 0 ? 2 : 4, id: 46 + i, ramps: RM, tone: (t) => ((t * 6) % 1 < 0.3 ? -1 : 0) }));
  }
  // its neck: a length of gut, in folds; what it has swallowed goes up it as a lump
  const bu = p.bu || [0, 0], N = p.co ? 0 : neck(c, p, { A: p.A || [-3, -12, 0], n: 22, r: (t) => (lerp(6, 4.6, t) + Math.max(0, S(t * 40)) * 0.6) * (1 - fl * 0.46) + bu[1] * Math.exp(-(((t - bu[0]) / 0.13) ** 2)), R: SK, d: 0, lo: 0, cap: 5, th: STUFF.wet, id: 10, ramps: RM, tone: (t, s) => { const w = (t * 6.4) % 1, B = Math.exp(-(((t - bu[0]) / 0.13) ** 2)) * (bu[1] ? 1 : 0); if (s > 0.34 && s < 0.66) return { R: RD, d: w < 0.4 ? 0 : -1 }; return w < 0.16 ? -2 : B > 0.6 ? 1 : ((t * 12.8 + (s > -0.2 ? 0.5 : 0)) % 1 < 0.24 && Math.abs(s + 0.2) > 0.18 && fl < 0.5) ? -1 : 0; } });
  if (p.co) { const [ox, sq] = p.co, C = VT.on([0, ox * 1.4, 0], [0, -RIM + 1, 0]); const hb = c.body({ f: join(2, egg([0, -7 + sq, 0], [12, 10 - sq, 12]), egg([-3, -13 + sq, 1], [7, 5, 7])), at: C.at, M: C.M, mid: [0, -7, 0], r: 18, R: SK, d: -2, lo: 0, cap: 3, th: STUFF.wet, id: 60, ramps: RM, tone: ({ x, y }) => ((Math.hypot(x + 3, y + 12) * 0.24) % 1 < 0.22 ? -1 : 0) });
    for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.35, X = Math.cos(a), Z = S(a), h = 1 - (i % 2) * 0.12; c.body({ f: rope([[X * 13.4, 1, Z * 13.4], [X * 15.6, -8 * h, Z * 15.6], [X * 12.6, -17 * h + sq, Z * 12.6], [X * 5.4, -23 * h + sq, Z * 5.4], [X * 0.6, -24.6 * h + sq, Z * 0.6]], [2.6, 2.4, 2, 1.4, 0.5]), at: C.at, M: C.M, mid: [X * 9, -12, Z * 9], r: 19, R: MV, d: Z > 0 ? 1 : -2, lo: 0, cap: Z > 0 ? 5 : 2, id: 70 + i, ramps: RM, tone: ({ y }) => ((-y * 0.17 + 9) % 1 < 0.16 ? -1 : 0) }); }
    for (const x of [-3.6, 3.6]) c.dot(hb, [x + 1, -9 + sq, 12], [[0, 0, AM[4]], [1, 0, AM[5]], [0, 1, AM[3]], [1, 1, AM[4]], [-1, 0, K0], [2, 0, K0], [0, -1, K0], [1, -1, K0], [0, 2, K0], [1, 2, K0]], 9, [60]); }
  // its head: a boar's, or a dragon's: a long snout, tusks, a mane of horn swept back
  const T = frame3([p.hx, -p.hy, 0], [p.yaw ?? 24, p.pt || 0, p.ro || 0]), U = T.on([0, -jw * 14, 0], [-2, 0, 0]), J = T.on([0, 4 + jw * 30, 0], [-2, 2, 0]);
  if (!p.co) {
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const a = (lerp(-128, -172, hn) - i * lerp(17, 7, hn) + S(ph + i) * 3) * G, x = -3 - i * 0.6, y = -6 + i * 3, l = [15, 17, 15, 11][i]; c.body({ f: rope([[x + 3, y, s * 5], [x + Math.cos(a) * l * 0.55, y + S(a) * l * 0.55, s * 7.4], [x + Math.cos(a + 0.24) * l, y + S(a + 0.24) * l, s * 8]], [2.1, 1.6, 0.4]), at: T.at, M: T.M, mid: [x, y, s * 6], r: l + 3, R: MV, d: s > 0 ? 1 : -1, lo: 0, id: 24 + i, ramps: RM }); }
  const hb = c.body({ f: join(1.4, egg([0, -2.4, 0], [9.4, 7, 7.6]), egg([10, -1.4, 0], [9, 4.4, 5]), egg([17, -2, 0], [3.8, 4, 4.4]), bar([3, -7.4, 4], [9, -5, 4], 1.7, 0.9), bar([3, -7.4, -4], [9, -5, -4], 1.7, 0.9)), at: U.at, M: U.M, mid: [6, -2, 0], r: 18, R: SK, d: 0, lo: 0, cap: 5, th: STUFF.wet, id: 12, ramps: RM, tone: ({ x, y, z }) => (y > 1.4 ? { R: RD, d: -1 } : x > 8 && x < 15 && ((x * 0.4) % 1) < 0.24 && y < -2 ? -1 : 0) });
  c.dot(hb, [19.6, -2.6, 2.6], [[0, 0, K0], [0, 1, K0], [-1, 1, RD[1]]], 9, [12]);
  c.body({ f: join(1, egg([6, 2.4, 0], [12, 3.4, 4.8]), egg([-1, 1, 0], [6, 4.4, 6.4])), at: J.at, M: J.M, mid: [5, 2, 0], r: 16, R: SK, d: -1, lo: 0, cap: 4, th: STUFF.wet, id: 14, ramps: RM, tone: ({ y }) => (y < 0.4 ? { R: RD, d: -1 } : 0) });
  if (jw > 0.25) c.body({ f: egg([3, 0.6, 0], [6, 2.4 + jw * 3, 4.6]), at: T.at, M: T.M, mid: [3, 0, 0], r: 9, R: RD, d: -3, lo: 0, cap: 0, id: 13, ao: 0, shade: 0, ramps: RM });
  for (const s of [1, -1]) { for (const [x, y, l, k] of [[8, 1, 9, -0.5], [14, 1, 10, -0.7]]) c.body({ f: rope([[x, y, s * 4.6], [x + 2.4, y + 1 - l * 0.2, s * 6.6], [x + 3.2, y - l * 0.62, s * 6.6], [x + 2, y - l, s * 5.8]], [1.7, 1.6, 1.1, 0.3]), at: J.at, M: J.M, mid: [x + 2, y - 3, s * 6], r: 9, R: BO, d: s > 0 ? 1 : -1, lo: 1, id: 18 + (s > 0 ? 1 : 0) + x, ramps: RM }); }
  c.dot(hb, [4.4, -4.2, 6.6], ey === 0 ? [[-2, 0, K0], [-1, 1, K0], [0, 1, K0], [1, 1, K0], [2, 0, K0]] : [[-2, -1, K0], [-1, -1, K0], [0, -1, K0], [1, 0, K0], [2, 0, K0], [-2, 0, K0], [-1, 0, AM[4]], [0, 0, AM[5]], [-1, 1, AM[3]], [0, 1, AM[4]], [1, 1, AM[3]], [2, 1, K0], [-1, 2, K0], [0, 2, K0], [1, 2, K0], [-2, 1, K0], ...(ey > 1 ? [[1, 0, AM[5]], [1, -1, K0], [2, 0, K0]] : [])], 9, [12]);
  }
  // steam: from its mouth down along the floor, one soft mass of lobes. k 0 the first of it, 1 the whole of it, 2 what is left; it rolls on by q
  if (p.steam) {
    const [k, q] = p.steam, M0 = T.p([17, 3, 0]), D = [], X = (u) => lerp(M0[0] + 3, k ? 90 : 58, u), Y = (u) => lerp(M0[1], k ? -19 : -24, u ** 0.8), n = k ? 9 : 5;
    for (let i = 0; i < n; i++) { const u = (i + (q % 3) / 3) / n; if (k === 2 && (u < 0.42 || (i + q) % 3 === 0)) continue; const r = lerp(1.8, k ? 11 : 6.6, u ** 0.7) * (k === 2 ? 0.6 : 1), w = S(i * 2.3 + q * 1.3); D.push([X(u), Y(u) + w * r * 0.3, w * 2, r]); if (k && u > 0.24) D.push([X(u) + 3 + w * 3, Y(u) - r * (0.8 + 0.24 * S(i * 4 + q)), 3 + w * 3, r * (k === 2 ? 0.4 : 0.56)], [X(u) - 2 - w * 2, Y(u) + r * 0.3, r * 0.7, r * 0.6]); }
    if (k === 1) for (let i = 0; i < 14; i++) { const r = 4.4 + ((i * 5 + q) % 4) * 1.4; D.push([44 + i * 3.9 + ((q * 3) % 7), -r * 0.7 - (i % 2) * 7, 6 - (i % 2) * 5, r]); }
    for (let i = 0; i < D.length; i += 7) { const E1 = D.slice(i, i + 7), m = [0, 1, 2].map((j) => E1.reduce((v, d) => v + d[j], 0) / E1.length); c.body({ f: join(1.2, ...E1.map(([x, y, z, r]) => egg([x - m[0], y - m[1], z - m[2]], [r, r * 0.94, r]))), at: m, mid: [0, 0, 0], r: Math.max(...E1.map(([x, y, z, r]) => Math.hypot(x - m[0], y - m[1], z - m[2]) + r)) + 1, R: SW, d: -1, lo: 2, cap: 5, id: 40, ao: 0, ramps: RM }); }
  }
  c.bake(); void [ball, slab, clamp, turn3, go, mul, hang, aimed, round, N];
  return { lies: p.lies, body: p.body || [Math.min(-15, p.hx - 22), -Math.max(26, p.hy + 9), Math.max(30, p.hx - Math.min(-15, p.hx - 22) + 17), Math.max(26, p.hy + 9)], keep: (k) => AM.includes(k) || BO.includes(k) };
};
const { float, coil, lunge } = Q;
const GULP = (i, o = {}) => ({ hx: 7 - i * 1.4, hy: 49 + i * 1.4, b1: [-24, -12], b2: [-18, 8], pt: -16 - i * 5, jw: 0, bu: [0.1 + i * 0.22, 4.6 + i * 0.7], ey: i > 1 ? 2 : 1, ph: i, ...o });
const BELCH = (q, k = 1, o = {}) => ({ hx: 15 + (q & 1), hy: 44 + (q & 1), b1: [-22, -18], b2: [-20, 2], pt: 26 + (q & 1) * 2, jw: 1, ey: 2, hn: 0.7, ph: q, steam: [k, q], ...o });
const SLACK = (i, o = {}) => { const t = (i / 6) * TAU; return { hx: 23 + S(t) * 1.4, hy: 17 + S(t * 2), b1: [-18, -34], b2: [-14, -20], pt: 52 + S(t) * 4, jw: 0.55, fl: 1, hn: 1, ey: 0, fe: 0.6, ph: i * 0.6, ...o }; };
const HEAP = (o = {}) => ({ hx: 0, hy: 20, co: [0, 0], fe: 0.2, ph: 1, body: [-19, -40, 38, 40], ...o });
const DEAD = (o = {}) => ({ lies: 1, hx: 38, hy: 8, b1: [10, -26], b2: [-20, -2], pt: 12, ro: -22, jw: 0.7, fl: 0.8, hn: 0.8, ey: 0, fe: 0.4, ph: 2, body: [-18, -24, 78, 24], ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, float(i, { jw: [0.1, 0.1, 0.2, 0.36, 0.42, 0.36, 0.2, 0.1][i], bu: [0.2 + i * 0.1, 0.7] })]) },
  cast: { tell: [2, 'heavy', 14, [22, -34]], sfx: { 0: 'growl', 3: 'swingHeavy', 4: 'smash' }, hit: { 4: [16, -36, 73, 18], 5: [16, -36, 73, 18] }, keys: [[5, coil(0.4)], [5, coil(0.8, { jw: 0.6 })], [18, coil(1.05, { jw: 1, ey: 2 })], [3, lunge(0.35, 68, { jw: 1, ey: 2, hn: 0.6 })], [4, lunge(1, 68, { jw: 0.8, ey: 2, hn: 1 })], [4, lunge(1, 70, { jw: 0, hy: 27, hn: 1 })], [5, lunge(0.6, 62, { hn: 0.6 })], [6, lunge(0.2, 62)], [8, float(3)]] },
  // out of its reach: a gobbet of itself, on a string of itself
  spit: { tell: [1, 'glint', 15, [10, -66]], sfx: { 0: 'gasp', 2: 'squelch' }, keys: [[6, { hx: 10, hy: 41, b1: [-26, -10], b2: [-20, 0], pt: 16, jw: 0.2, bu: [0.4, 3] }], [20, { hx: 0, hy: 47, b1: [-26, -8], b2: [-16, 14], pt: -34, jw: 0.2, ey: 2, bu: [0.9, 3.6] }], [4, { hx: 24, hy: 43, b1: [-16, -24], b2: [-22, -4], pt: 4, jw: 1, ey: 2, hn: 0.8, cast: ['toss', 40, 42] }], [32, { hx: 22, hy: 43, b1: [-18, -22], b2: [-22, -2], pt: 2, jw: 0.8, ey: 2, hn: 0.4 }], [11, float(2)]] },
  // new: a lump goes up the length of its neck; and what comes out is scalding
  gulp: { tell: [1, 'heavy', 40, [8, -70]], sfx: { 0: 'bubble', 1: 'bubble', 2: 'bubble', 3: 'hiss' }, keys: [[7, GULP(0)], [11, GULP(1)], [11, GULP(2)], [11, GULP(3)], [9, GULP(3.7, { jw: 0.1, bu: [0.98, 7.6], ph: 5 })]] },
  belch: { sfx: { 0: 'hiss', 2: 'hiss', 5: 'hiss' }, hit: { 1: [36, -40, 66, 40], 2: [36, -40, 66, 40], 3: [36, -40, 66, 40], 4: [36, -40, 66, 40], 5: [36, -40, 66, 40], 6: [36, -40, 66, 40] }, keys: [[4, BELCH(0, 0, { bu: [0.7, 3] })], ...[1, 2, 3, 4, 5, 6].map((q) => [5, BELCH(q, 1, { fl: q * 0.1 })]), [6, BELCH(7, 2, { fl: 0.8, jw: 0.6, ey: 1 })]] },
  // all of it out, it hangs over the side of its vat like a stocking
  slack: { loop: true, sfx: { 3: 'whine' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [7, SLACK(i)]) },
  fill: { sfx: { 0: 'gasp' }, keys: [[6, { hx: 16, hy: 30, b1: [-24, -20], b2: [-22, -8], pt: 24, fl: 0.6, jw: 0.8, hn: 0.6 }], [6, { hx: 8, hy: 44, b1: [-28, -8], b2: [-20, 8], pt: -14, fl: 0.1, jw: 0.5 }]] },
  // wound round its own head, coil on coil
  guard: { sfx: { 0: 'squelch' }, keys: [[4, { hx: 2, hy: 26, b1: [-20, -14], b2: [-10, -8], pt: 40, jw: 0, hn: -0.4, ey: 0, fe: 0.6 }], [14, HEAP()], [14, HEAP({ co: [0, 1.4], ph: 2 })], [5, { hx: 4, hy: 36, b1: [-26, -4], b2: [-18, 8], pt: -6, jw: 0, ey: 0 }]] },
  jolt: { sfx: { 0: 'knock' }, keys: [[4, HEAP({ co: [-7, 2], vk: -4, ph: 3 })], [5, HEAP({ co: [3, 0], vk: 2 })], [4, { hx: 4, hy: 36, b1: [-26, -4], b2: [-18, 8], pt: -6, jw: 0, ey: 0 }]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[5, { hx: -2, hy: 49, b1: [-28, -8], b2: [-16, 16], pt: -36, jw: 1, ey: 0, hn: -0.3, fe: 1.3, ph: 1 }], [6, { hx: 12, hy: 40, b1: [-26, -10], b2: [-20, 2], pt: 16, jw: 0.4, ey: 0, hn: 0.7, ph: 2 }]] },
  death: { sfx: { 0: 'squeal', 1: 'hiss', 3: 'squelch', 4: 'thud' }, keys: [[6, { hx: -3, hy: 55, b1: [-26, -12], b2: [-12, 22], pt: -56, jw: 1, ey: 0, hn: -0.3, fe: 1.4 }], [6, { hx: 10, hy: 52, b1: [-24, -20], b2: [-20, 4], pt: -4, jw: 1, ey: 0, fl: 0.3, ph: 1 }], [5, { hx: 32, hy: 32, b1: [-4, -36], b2: [-20, -16], pt: 42, jw: 0.8, ey: 0, fl: 0.6, hn: 0.6, ph: 2 }], [5, DEAD({ hy: 9, b1: [6, -32], hn: 0.3 })], [6, DEAD({ hy: 10, pt: 4 })], [40, DEAD({ b1: [12, -22] })]] },
};
const tripe = aimed('tripe', 2, (L, q, i) => { round(L, q, 0, 0, 3, SK[1]); round(L, q, -2.6, i ? 1 : -1, 2, SK[2]); round(L, q, 0.8, -0.4, 2, SK[3]); const [x, y] = q(1, 0); L.dot([x + 1, y - 2], SK[5]); L.dot([x + 2, y - 1], SK[5]); L.dot([x, y - 1], SK[4]); L.dot([x + 1, y + 2], RD[2]); L.dot([x, y + 1], RD[3]); });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { tripe } });
