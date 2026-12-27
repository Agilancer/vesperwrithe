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
  const bu = p.bu || [0, 0], N = p.co ? 0 : neck(c, p, { A: p.A || [-3, -12, 0], n: 22, r: (t) => (lerp(6, 4.6, t) + Math.max(0, S(t * 40)) * 0.6) * (1 - fl * (0.4 + 0.16 * Math.max(0, S(t * 19)))) + bu[1] * Math.exp(-(((t - bu[0]) / 0.13) ** 2)), R: SK, d: 0, lo: 0, cap: 5, th: STUFF.wet, id: 10, ramps: RM, tone: (t, s) => { const w = (t * 6.4) % 1, B = Math.exp(-(((t - bu[0]) / 0.13) ** 2)) * (bu[1] ? 1 : 0); if (s > 0.34 && s < 0.66) return { R: RD, d: w < 0.4 ? 0 : -1 }; return fl > 0.5 && (t * 9) % 1 < 0.22 ? -3 : w < 0.16 ? -2 : B > 0.6 ? 1 : ((t * 12.8 + (s > -0.2 ? 0.5 : 0)) % 1 < 0.24 && Math.abs(s + 0.2) > 0.18 && fl < 0.5) ? -1 : 0; } });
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
  for (const [x, l, s] of [[7, 7.4, 1], [13.4, 10, 1], [10.6, 5.4, -1]]) c.body({ f: rope([[x, 1.6, s * 4.2], [x + 1.6, -0.6, s * 6.2], [x + 3, -l * 0.42, s * 6.8], [x + 2.6, -l * 0.76, s * 6.4], [x + 0.6, -l, s * 5.6]], [2, 1.9, 1.5, 1, 0.3]), at: J.at, M: J.M, mid: [x + 2, -3, s * 6], r: 9, R: BO, d: s > 0 ? 1 : -2, lo: 1, id: 18 + x, ramps: RM });
  c.dot(hb, [4.4, -4.2, 6.6], ey === 0 ? [[-2, 0, K0], [-1, 1, K0], [0, 1, K0], [1, 1, K0], [2, 0, K0]] : [[-2, -1, K0], [-1, -1, K0], [0, -1, K0], [1, 0, K0], [2, 0, K0], [-2, 0, K0], [-1, 0, AM[4]], [0, 0, AM[5]], [-1, 1, AM[3]], [0, 1, AM[4]], [1, 1, AM[3]], [2, 1, K0], [-1, 2, K0], [0, 2, K0], [1, 2, K0], [-2, 1, K0], ...(ey > 1 ? [[1, 0, AM[5]], [1, -1, K0], [2, 0, K0]] : [])], 9, [12]);
  }
  c.bake(); void [ball, slab, clamp, turn3, go, mul, hang, aimed, round, N];
  // steam: out of its throat, down and along the floor. One heap of billows, great and small, each round in itself and shaded where it goes in behind the next; k 0 the first of it, 1 the whole of it, 2 and 3 what is left (rags, below); it rolls on by q
  if (p.steam) {
    const [k, q] = p.steam, M0 = T.p([10, 3, 0]), H = (i) => { const v = S(i * 127.1 + 3.7) * 43758.5; return v - Math.floor(v); }, D = [], L = sheet(st), end = k ? 87 : 54, n = k ? 10 : 7;
    if (k === 0) for (let i = 0; i < 8; i++) { const u = i / 7, r = 1.6 + u * 5; D.push([lerp(M0[0], end, u), lerp(M0[1], -24, u ** 0.86) + (i % 2 ? 1 : -1) * u * 2.4, r, i % 3, 0.55]); }
    // rows of round billows, the lower the nearer, from its lip down to the floor and out along it; they go on outward with q
    if (k === 1) {
      for (let i = 0; i < 6; i++) { const u = i / 5; D.push([lerp(M0[0], 42, u), lerp(M0[1], -28, u) + (i % 2 ? 0.8 : -0.8) * u, 1.8 + u * 5, -2, 0.5]); }
      for (let R = 0; R < 4; R++) { const st0 = [9.6, 10.4, 9.8, 11][R], x1 = [93, 97, 92, 84][R], n1 = Math.ceil((x1 - 38) / st0); for (let i = 0; i <= n1; i++) { const id = i - Math.floor(q / 3) + R * 20 + 60, x = 38 + (R % 2) * 3 + i * st0 + ((q % 3) / 3) * st0 - st0 * 0.4; if (x > x1 + 4 || x < 38 && R < 3) continue; const e0 = Math.min(1, (x - 34) / 12), r = (6 + H(id) * 2.6) * lerp(0.76, 1, e0) * (x > x1 - 4 ? 0.78 : 1); D.push([x, [-4, -12, -20.6, -28][R] + (H(id + 7) - 0.5) * (R > 2 ? 7 : 3), r, (3 - R) * 5, 0.42 + (3 - R) * 0.13]); } }
    }
    if (k < 2) { const x0 = Math.floor(Math.min(...D.map((d) => d[0] - d[2]))), x1 = Math.ceil(Math.max(...D.map((d) => d[0] + d[2]))), y0 = Math.floor(Math.min(...D.map((d) => d[1] - d[2])));
    for (let y = y0; y <= 0; y++) for (let x = x0; x <= x1; x++) { let z = -1e9, z2 = -1e9, b; for (const d of D) { const g = d[2] * d[2] - (x - d[0]) ** 2 - (y - d[1]) ** 2; if (g <= 0) continue; const h = Math.sqrt(g) + d[3]; if (h > z) { z2 = z; z = h; b = d; } else if (h > z2) z2 = h; } if (!b) continue; const nx = (x - b[0]) / b[2], ny = (y - b[1]) / b[2], s = nx * 0.4 - ny * 0.86; L.dot([x, y], SW[s > b[4] ? 5 : s > -0.2 ? 4 : 3]); } }
    L.under();
  }
  // what is left of it, without ink: wisps, two or three side by side, round at the foot, that curl up to a thin tip; higher and less of them the second time
  const rags = p.steam && p.steam[0] > 1 && ((I) => {
    const two = p.steam[0] > 2, A = new Map(); for (const [x, y, h, w, c] of two ? [[48, -20, 13, 2.2, 0], [53, -17, 17, 2.6, 1], [70, -24, 15, 2.6, 0], [75, -20, 11, 2, 1], [90, -22, 13, 2.2, 0]] : [[45, -6, 19, 4, 0], [51, -4, 25, 4.8, 1], [64, -5, 28, 5, 0], [71, -3, 21, 4.4, 1], [78, -6, 16, 3.4, 0], [90, -5, 24, 4.4, 1]])
      for (let m = 0; m <= h; m++) { const v = m / h, r = w * (v < 0.16 ? 0.4 + v * 3.7 : (1 - v) ** 0.8 * 1.14), X = x + S(v * 4.4 + c * 0.9) * (2 + v * 3.4) + v * 5, Y = Math.round(y - m); for (let a = Math.round(X - r); a <= Math.round(X + r - 0.6); a++) { const s = (a - X) / Math.max(1, r); A.set(a + ',' + Y, s > -0.2 ? SW[4] : SW[3]); } }
    for (const [q, col] of A) { const [u, v] = st.P(q.split(',').map(Number)).map(Math.floor); if (!I.a(u, v)) I.px(u, v, col); }
  });
  return { after: rags, lies: p.lies, body: p.body || [Math.min(-15, p.hx - 22), -Math.max(26, p.hy + 9), Math.max(30, p.hx - Math.min(-15, p.hx - 22) + 17), Math.max(26, p.hy + 9)], keep: (k) => AM.includes(k) || BO.includes(k) };
};
const { float, coil, lunge } = Q;
const GULP = (i, o = {}) => ({ hx: 7 - i * 1.4, hy: 49 + i * 1.4, b1: [-24, -12], b2: [-18, 8], pt: -16 - i * 5, jw: 0, bu: [0.1 + i * 0.22, 4.6 + i * 0.7], ey: i > 1 ? 2 : 1, ph: i, ...o });
const BELCH = (q, k = 1, o = {}) => ({ body: [-15, -53, 47, 53], hx: 15 + (q & 1), hy: 44 + (q & 1), b1: [-22, -18], b2: [-20, 2], pt: 26 + (q & 1) * 2, jw: 1, ey: 2, hn: 0.7, ph: q, steam: [k, q], ...o });
const SLACK = (i, o = {}) => { const t = (i / 6) * TAU; return { hx: 23 + S(t) * 1.4, hy: 17 + S(t * 2), b1: [-18, -34], b2: [-14, -20], pt: 52 + S(t) * 4, jw: 0.55, fl: 1, hn: 1, ey: 0, fe: 0.6, ph: i * 0.6, ...o }; };
const HEAP = (o = {}) => ({ hx: 0, hy: 20, co: [0, 0], fe: 0.2, ph: 1, body: [-19, -40, 38, 40], ...o });
const DEAD = (o = {}) => ({ lies: 1, hx: 38, hy: 13, b1: [10, -28], b2: [-20, -2], pt: 6, ro: -22, jw: 0.3, fl: 0.8, hn: 0.8, ey: 0, fe: 0.4, ph: 2, body: [-18, -24, 78, 24], ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, float(i, { jw: [0.1, 0.1, 0.2, 0.36, 0.42, 0.36, 0.2, 0.1][i], bu: [0.2 + i * 0.1, 0.7] })]) },
  cast: { tell: [2, 'heavy', 14, [22, -34]], sfx: { 0: 'growl', 3: 'swingHeavy', 4: 'smash' }, hit: { 4: [16, -36, 73, 18], 5: [16, -36, 73, 18] }, keys: [[5, coil(0.4)], [5, coil(0.8, { jw: 0.6 })], [18, coil(1.05, { jw: 1, ey: 2 })], [3, lunge(0.35, 68, { jw: 1, ey: 2, hn: 0.6 })], [4, lunge(1, 68, { jw: 0.8, ey: 2, hn: 1 })], [4, lunge(1, 70, { jw: 0, hy: 27, hn: 1 })], [5, lunge(0.6, 62, { hn: 0.6 })], [6, lunge(0.2, 62)], [8, float(3)]] },
  // out of its reach: a gobbet of itself, on a string of itself
  spit: { tell: [1, 'glint', 15, [10, -66]], sfx: { 0: 'gasp', 2: 'squelch' }, keys: [[6, { hx: 10, hy: 41, b1: [-26, -10], b2: [-20, 0], pt: 16, jw: 0.2, bu: [0.4, 3] }], [20, { hx: 0, hy: 47, b1: [-26, -8], b2: [-16, 14], pt: -34, jw: 0.2, ey: 2, bu: [0.9, 3.6] }], [4, { hx: 24, hy: 43, b1: [-16, -24], b2: [-22, -4], pt: 4, jw: 1, ey: 2, hn: 0.8, cast: ['toss', 40, 42] }], [32, { hx: 22, hy: 43, b1: [-18, -22], b2: [-22, -2], pt: 2, jw: 0.8, ey: 2, hn: 0.4 }], [11, float(2)]] },
  // new: a lump goes up the length of its neck; and what comes out is scalding
  gulp: { tell: [1, 'heavy', 40, [8, -70]], sfx: { 0: 'bubble', 1: 'bubble', 2: 'bubble', 3: 'hiss' }, keys: [[7, GULP(0)], [11, GULP(1)], [11, GULP(2)], [11, GULP(3)], [9, GULP(3.7, { jw: 0.06, bu: [0.86, 5.6], hx: 3, hy: 56, b2: [-12, 14], pt: -34, ph: 5 })]] },
  belch: { sfx: { 0: 'hiss', 2: 'hiss', 5: 'hiss' }, hit: { 1: [36, -40, 66, 40], 2: [36, -40, 66, 40], 3: [36, -40, 66, 40], 4: [36, -40, 66, 40], 5: [36, -40, 66, 40], 6: [36, -40, 66, 40] }, keys: [[4, BELCH(0, 0, { bu: [0.7, 3] })], ...[1, 2, 3, 4, 5, 6].map((q) => [5, BELCH(q, 1, { fl: q * 0.1 })]), [6, BELCH(7, 2, { fl: 0.7, jw: 0.7, ey: 1 })], [6, BELCH(8, 3, { fl: 0.85, jw: 0.5, ey: 1, hy: 38, pt: 32 })]] },
  // all of it out, it hangs over the side of its vat like a stocking
  slack: { loop: true, sfx: { 3: 'whine' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [7, SLACK(i)]) },
  fill: { sfx: { 0: 'gasp' }, keys: [[6, { hx: 16, hy: 30, b1: [-24, -20], b2: [-22, -8], pt: 24, fl: 0.6, jw: 0.8, hn: 0.6 }], [6, { hx: 8, hy: 44, b1: [-28, -8], b2: [-20, 8], pt: -14, fl: 0.1, jw: 0.5 }]] },
  // wound round its own head, coil on coil
  guard: { sfx: { 0: 'squelch' }, keys: [[4, { hx: 2, hy: 26, b1: [-20, -14], b2: [-10, -8], pt: 40, jw: 0, hn: -0.4, ey: 0, fe: 0.6 }], [14, HEAP()], [14, HEAP({ co: [0, 1.4], ph: 2 })], [5, { hx: 4, hy: 36, b1: [-26, -4], b2: [-18, 8], pt: -6, jw: 0, ey: 0 }]] },
  jolt: { sfx: { 0: 'knock' }, keys: [[4, HEAP({ co: [-7, 2], vk: -4, ph: 3 })], [5, HEAP({ co: [3, 0], vk: 2 })], [4, { hx: 4, hy: 36, b1: [-26, -4], b2: [-18, 8], pt: -6, jw: 0, ey: 0 }]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[5, { hx: -2, hy: 49, b1: [-28, -8], b2: [-16, 16], pt: -36, jw: 1, ey: 0, hn: -0.3, fe: 1.3, ph: 1 }], [6, { hx: 12, hy: 40, b1: [-26, -10], b2: [-20, 2], pt: 16, jw: 0.4, ey: 0, hn: 0.7, ph: 2 }]] },
  death: { sfx: { 0: 'squeal', 1: 'hiss', 3: 'squelch', 4: 'thud' }, keys: [[6, { hx: -3, hy: 55, b1: [-26, -12], b2: [-12, 22], pt: -56, jw: 1, ey: 0, hn: -0.3, fe: 1.4 }], [6, { hx: 10, hy: 52, b1: [-24, -20], b2: [-20, 4], pt: -4, jw: 1, ey: 0, fl: 0.3, ph: 1 }], [5, { hx: 32, hy: 32, b1: [-4, -36], b2: [-20, -16], pt: 42, jw: 0.8, ey: 0, fl: 0.6, hn: 0.6, ph: 2 }], [5, DEAD({ hy: 14, b1: [6, -34], hn: 0.3 })], [6, DEAD({ hy: 15, pt: 0 })], [40, DEAD({ b1: [12, -22] })]] },
};
const tripe = aimed('tripe', 2, (L, q, i) => { round(L, q, 0, 0, 3, SK[1]); round(L, q, -2.6, i ? 1 : -1, 2, SK[2]); round(L, q, 0.8, -0.4, 2, SK[3]); const [x, y] = q(1, 0); L.dot([x + 1, y - 2], SK[5]); L.dot([x + 2, y - 1], SK[5]); L.dot([x, y - 1], SK[4]); L.dot([x + 1, y + 2], RD[2]); L.dot([x, y + 1], RD[3]); });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { tripe } });
