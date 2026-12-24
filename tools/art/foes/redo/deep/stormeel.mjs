// The Storm Eel, remade: a slate-blue eel that swims the damp air, broad in the head and thin as a whip behind, a ribbon of fin rippling all
// along under it, and two rows of lights down its side that are violet when it is quiet and white when it is not.
import { stage, clay, egg, ball, bar, join, STUFF, PAL, INK, bakeTable, S, TAU, lerp } from '../small/_small.mjs';
import { eel, coil } from '../small/_eel.mjs';
import { rnd } from '../small/_dog.mjs';
const { FOES_ELEMENTS: E, ENV, PHOBOS: P } = PAL, EL = E.eel, BE = E.belly, B = E.bolt, WH = P.plate[6], K0 = INK, EY = ENV.gold[5], RM = [EL, BE], TH = [0.1, 0.28, 0.5, 0.74, 0.92];
export const K = { w: 10, h: 20, back: -60, low: 60 };
// a stroke of lightning from A to B on the finished picture: a jagged white line in a blue edge, with a spur or two off it
export const stroke = (L, A, C, seed, o = {}) => {
  const n = o.n || 5, P0 = [A], d = [C[0] - A[0], C[1] - A[1]], l = Math.hypot(...d) || 1, w = o.w ?? 0.2; for (let i = 1; i < n; i++) { const k = i / n, q = (rnd(seed, i) - 0.5) * 2 * w * l; P0.push([A[0] + d[0] * k - (d[1] / l) * q, A[1] + d[1] * k + (d[0] / l) * q]); } P0.push(C);
  const line = (a, b, c, e) => { const m = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]))) || 1; for (let i = 0; i <= m; i++) { const x = Math.round(lerp(a[0], b[0], i / m)), y = Math.round(lerp(a[1], b[1], i / m)); if (e) for (const [u, v] of [[1, 0], [0, 1]]) L.px(x + u, y + v, e); L.px(x, y, c); } };
  for (let i = 0; i < n; i++) line(P0[i], P0[i + 1], B[2], B[1]); for (let i = 0; i < n; i++) line(P0[i], P0[i + 1], i < n - 1 ? WH : B[2]);
  if (o.fork) { const q = P0[n - 1], a = Math.atan2(d[1], d[0]) + (rnd(seed, 9) > 0.5 ? 0.9 : -0.9); line(q, [q[0] + Math.cos(a) * l * 0.26, q[1] + S(a) * l * 0.26], B[2]); }
};
// p: b the line of it, tail to neck; hd [turn, nod]; jw 0..1; lit 0..1 the lights along it; bo [[x0, up0, x1, up1, seed] ...] lightning about it; orb [x, up, r]; w the fin's ripple; ey 0; lies
export const paint = (st, f, p) => {
  const c = clay(st), w = p.w || 0, lit = p.lit || 0, up = p.lies ? -1 : 1, q = eel(c, p.b, { yaw: p.yaw ?? 8, x: p.x, n: p.n || 16, z: p.z, r: (t) => (t < 0.76 ? 0.7 + 4.2 * t ** 0.66 : 4.2 - (t - 0.76) * 2), R: EL, th: TH, id: 10, ramps: RM, lo: 1,
    tone: ({ back: ba, nz, t, s }) => { const back = p.lies ? -ba : ba; if (back < -0.5) return { R: BE, d: 0, th: TH }; if (t > 0.9 && t < 0.955) return -3; for (const [b0, o] of [[0.28, 0], [-0.24, 2.4]]) if (Math.abs(back - b0) < 0.17 && nz > 0 && (s + o) % 4.8 < 2 && t > 0.12 && t < 0.88) return { c: lit > (((s * 0.37) % 1) * 0.7) ? (lit > 0.7 ? WH : B[2]) : lit > 0.1 ? B[1] : B[0] }; return back > 0.7 ? 1 : 0; } });
  const rip = (k) => 3 + S(k * 13 - w * 1.4) * 1.1;
  if (!p.n) { q.fin(0.05, 0.84, -up, (k) => rip(k) * Math.min(1, k * 6, (1 - k) * 5), { R: BE, id: 6, d: 0, lo: 1, ramps: RM, th: TH, lay: 0.8, tone: (k) => (((k * 1.25) % 1) < 0.36 ? -1 : 0) }); q.fin(0.0, 0.3, up, (k) => 0.4 + S(k * Math.PI) * 2, { R: EL, id: 7, d: 0, lo: 1, ramps: RM, th: TH }); }
  const b = q.body(), hd = p.hd || [0, 0], jw = p.jw || 0, H = q.head(hd[1] || 0, 12 + (hd[0] || 0)), y0 = p.lies ? -1 : 1;
  // a broad flat head, lipped like a cod's, and the jaw under it
  const J = H.on([0, jw * 30 * y0, 0], [-1, 1.2 * y0, 0]);
  c.body({ f: join(0.6, egg([2.4, 1 * y0, 0], [4.6, 1.8, 3.6]), bar([4.6, 0.8 * y0, 0], [7.8, 0.4 * y0, 0], 1.6, 1.1)), at: J.at, M: J.M, mid: [3, 1 * y0, 0], r: 7, R: BE, th: TH, d: 1, lo: 2, id: 11, ramps: RM, tone: ({ y }) => (y * y0 < -0.2 && jw > 0.2 ? { c: E.fin[1] } : 0) });
  const h = c.body({ f: join(1, egg([0.4, -0.6 * y0, 0], [5.4, 3.7, 4.2]), bar([3, -0.4 * y0, 0], [7.8, 0.2 * y0, 0], 2.7, 1.8), bar([1.6, -3 * y0, 2.2], [4.2, -2.2 * y0, 2], 1.2, 0.9)), at: H.at, M: H.M, mid: [2.4, -0.6, 0], r: 9, R: EL, th: TH, d: 1, lo: 1, id: 12, ramps: RM, tone: ({ x, y, z }) => (y * y0 > 1.2 && x > 2 ? { c: K0 } : y * y0 < -2.6 ? 1 : 0) });
  c.dot(h, [3.6, -1.6 * y0, 3], p.ey === 0 ? [[-1, 0, K0], [0, 0, K0], [1, 0, K0]] : [[-1, -1, K0], [0, -1, K0], [1, -1, K0], [-1, 0, K0], [0, 0, EY], [1, 0, EY], [0, 1, EL[1]], [1, 1, EL[1]]], 9, [12]);
  if (jw > 0.3 && !p.lies) c.dot(h, [6.8, 1.8, 1.4], [[0, 0, WH], [0, 1, WH], [-3, 0, WH]], 9, [12, 11]);
  const { box: x } = c.bake(), L = st.frame.img, X = p.x || 0, at = (u, v) => st.P([u + X, -v]);
  if (p.orb) { const [ox, oy, r] = p.orb, [a, e] = at(ox, oy).map(Math.round); for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) { const d = Math.hypot(u, v); if (d <= r + 0.3) L.px(a + u, e + v, d > r - 0.8 ? B[1] : d > r - 1.8 ? B[2] : WH); } }
  for (const [x0, y1, x2, y3, s, o] of p.bo || []) stroke(L, at(x0, y1), at(x2, y3), s, o);
  return { lies: p.lies, body: p.body || [Math.max(x[0] + 3, X - 24), Math.max(x[1], -30), Math.min(48, x[2] - 3), Math.min(30, x[3])], keep: (v) => v === EY || v === WH || v === B[2] || v === B[1] || v === K0 };
};
// a wave that runs down it from the neck and grows on its way to the tail
const swim = (i, n = 8, A = 1, o = {}) => ({ b: [-27, -20, -13, -6, 1, 8, 14].map((x, j) => [x, 12 + S((i / n) * TAU + x * 0.13) * A * lerp(4.4, 1, j / 6)]), w: (i / n) * 9, hd: [0, S((i / n) * TAU + 2.6) * 4 * A], ...o });
const RAY = (a, r, s, x = 0, y = 12, r0 = 4) => [x + Math.cos(a) * r0 * 2, y + S(a) * r0, x + Math.cos(a) * r, y + S(a) * (S(a) > 0 ? 21 : 13), s, { fork: 0, w: 0.18, n: 4 }];
const burst = (k) => [0, 1, 2, 3, 4, 5, 6].map((i) => RAY((i / 7) * TAU + k * 0.5, 25 + rnd(i, k) * 4, i + k * 11, -4 + (i % 3) * 3));
// k 0..1: its back going up in a hoop over its own head and tail
const hump = (k, o) => ({ b: [-27, -20, -13, -6, 1, 8, 14].map((x, j) => [x * (1 - k * 0.42), 12 - k * 5 + S((j / 6) * Math.PI) * 15 * k]), hd: [0, k * 26], w: k * 6, ...o });
const spring = (k, i) => ({ b: [[-20, 10], [-18, 18], [-12, 22], [-7.4, 16], [-7, 7], [-2, 3.4], [3, 8], [10.4, 11]].map(([x, y], j) => [lerp([-27, -21, -15, -9, -3, 3, 8, 13][j], x, k), lerp(12, y, k) + (k === 1 ? S(i * 2 + j) * 0.5 : 0)]), hd: [0, 0], jw: 0.2 + i * 0.25, lit: 0.2 + i * 0.4, w: i * 2, bo: k < 1 ? [] : [[-12, 25, -13 - i, 31 + i, i + 31, { n: 3 }], [1, 0, 2, -5, i + 41, { n: 3 }], [2, 12, 3 + i, 20 + i, i + 51, { n: 3 }]] });
// straight as a rod, slanted down (1), up (-1) or level; the light torn off it behind
function rod(q) { const g = (q * 32) / 57.3, C = Math.cos(g), N = S(g); return { loop: true, sfx: {}, hit: { 0: [-12, -20, 26, 18], 1: [-12, -20, 26, 18] }, keys: [0, 1].map((i) => [3, { b: [-28, -21, -14, -7, 0, 7, 13].map((x, j) => [x * C, 12 - x * N + (i ? 0.5 : -0.5) * (j & 1)]), hd: [0, 0], jw: 0.9, lit: 1, w: i * 3, body: [-16, -21, 32, 19], bo: [[-28, 13, -40 - i * 4, 18 - i * 3, i + 1, { n: 3 }], [-28, 11.6, -38 + i * 2, 8 - i * 2, i + 11, { n: 3 }]].map(([a, b, d, e, ...z]) => { const T = (x, y) => [x * C + (y - 12) * N, 12 - x * N + (y - 12) * C]; return [...T(a, b), ...T(d, e), ...z]; }) }]) }; }
// tail brought up before its own jaws, the rest of it a hoop
const HOOP = [[15, 9], [10, 2.6], [1, 0], [-8, 2.6], [-13, 10], [-11, 18.6], [-3, 24], [6, 24.6], [12, 20.6]], hoop = (i, o = {}) => ({ b: HOOP.map(([x, y], j) => [x, y + (j < 3 ? S(i * 2 + j) * 0.7 : 0)]), hd: [0, 6], jw: 0.8, lit: 0.45 + i * 0.27, w: i, orb: [19, 12, 1 + i], bo: [[16, 9.6, 20, 15, i * 3 + 1, { n: 3 }], [18, 7 - i, 21, 14, i * 3 + 2, { n: 3, w: 0.4 }], ...(i ? [[-12, 14, -19 - i * 2, 18 + i * 2, i + 20, { n: 3 }]] : [])], body: [-17, -30, 34, 30], ...o });
const wound = (i, o = {}) => ({ ...coil(2, 15, 10, 4.4, 10 + i * 0.4, { in: 0.42 }), hd: [0, 16], lit: 0.85, ey: 0, w: i, ...o }), half = () => ({ ...coil(1, 16, 8, 8, 7, { in: 0.1 }), hd: [0, 8], lit: 0.4 });
export const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [8, swim(i, 6, 0.72)]) },
  walk: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, swim(i, 8, 1.1)]) },
  // it stiffens out straight, its lights come on one after another, and little sparks stand up on it; then it lets the whole of it go
  charge: { tell: [0, 'glint', 30, [-4, -40, 8, 8]], sfx: { 0: 'creak', 3: 'tick' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [5, hump((i + 1) / 6, { lit: i / 5, jw: i > 3 ? 0.4 : 0, x: i > 3 ? (i & 1) - 0.5 : 0, bo: i < 2 ? [] : [[-11, 10, -16 - i, 14 + i, i, { n: 3 }], [0, 27, 3, 28 + i * 1.4, i + 5, { n: 3 }], [10, 14, 14 + i, 19 + i, i + 9, { n: 3 }]] })]) },
  // it draws itself up in the folds of a spring, nose to him, and hums; and it goes, straight as a rod; and then there is no light left in it
  hum: { tell: [0, 'heavy', 34, [18, -22, 10, 10]], sfx: { 0: 'creak', 1: 'tick', 2: 'tick', 3: 'tick' }, keys: [[7, spring(0.5, 0)], ...[0, 1, 2].map((i) => [9, spring(1, i)])] },
  bolt: rod(0), boltlow: rod(1), bolthigh: rod(-1),
  spent: { sfx: { 0: 'squeal' }, keys: [0, 1, 2, 3].map((i) => [11, { b: [[-24, 17 + S(i * 1.5)], [-19, 10], [-12, 4.6], [-4, 2 + S(i) * 0.6], [4, 3.6], [9, 7], [13, 5 - S(i * 1.4)]], hd: [8, 30], jw: 0.5, ey: 0, lit: 0, w: i, bo: i === 1 ? [[-6, 7, -9, 14, 71, { n: 3 }]] : [] }]) },
  attack: { sfx: { 0: 'cast' }, hit: { 0: [-28, -36, 54, 40], 1: [-28, -36, 54, 40], 2: [-28, -36, 54, 40] }, keys: [...[0, 1, 2].map((i) => [3, swim(3 + i * 2, 8, 0.5, { lit: 1, jw: 0.9, bo: burst(i) })]), [6, swim(4, 8, 0.7, { lit: 0.4, jw: 0.3, bo: [[-12, 15, -15, 22, 41, { n: 3 }], [8, 15, 11, 23, 42, { n: 3 }]] })]] },
  // new: it lies in a hoop with its tail before its jaws, and the spark that jumps between them grows round; then it lets go of that
  orb: { tell: [1, 'heavy', 36, [14, -18, 12, 12]], sfx: { 0: 'creak', 1: 'tick', 2: 'tick', 3: 'tick', 4: 'cast' }, ev: { 4: 'ball' }, pt: { 4: [26, -12] }, keys: [[7, { b: [[2, 2], [-6, 0.6], [-14, 3], [-17, 10], [-12, 16], [-3, 18], [6, 16], [12, 13.6]], hd: [0, 2], lit: 0.2, jw: 0.2 }], ...[0, 1, 2].map((i) => [12, hoop(i)]), [4, { b: [[-6, -3], [-14, -1], [-18, 6], [-12, 13], [-4, 15], [4, 13.6], [12, 12]], hd: [0, 0], jw: 1, lit: 0.7, orb: [26, 12, 5] }], [12, { ...swim(5, 8, 0.9), lit: 0.2, jw: 0.5 }], [8, swim(6, 8, 0.9)]] },
  guard: { sfx: { 0: 'tick' }, keys: [[4, half()], ...[0, 1].map((i) => [14, wound(i, { bo: i ? [[-10, 20, -14, 25, 81, { n: 3 }]] : [[10, 20, 15, 24, 82, { n: 3 }]] })]), [4, half()]] },
  jolt: { sfx: {}, keys: [[4, wound(0, { x: -4, ...coil(2, 17, 9, 6, 6, { in: 0.24 }), lit: 1, bo: [[14, 14, 22, 18, 91, { n: 3 }], [14, 8, 21, 4, 92, { n: 3 }]] })], [5, wound(1, { x: -2 })], [3, half()]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[4, { x: -3, b: [[-18, 24], [-20, 16], [-14, 8], [-6, 7], [0, 13], [6, 19], [11, 21]], hd: [8, -8], jw: 1, ey: 0, lit: 0.6 }], [7, { x: -1, ...swim(3, 8, 1.5), hd: [0, 14], ey: 0, jw: 0.3 }]] },
  // the light runs off it into the air, it goes slack, and lies along the flags pale side up
  death: { sfx: { 0: 'squeal', 1: 'cast', 3: 'squelch' }, keys: [[5, { x: -2, b: [[-16, 26], [-20, 18], [-14, 9], [-6, 7], [0, 13], [6, 20], [10, 24]], hd: [8, -10], jw: 1, ey: 0, lit: 1, bo: [[-18, 20, -26, 26, 61, { n: 4 }], [2, 16, 5, 32, 62, { n: 4 }], [-6, 6, -9, -6, 63, { n: 4 }]] }], [6, { b: [[-22, 20], [-18, 12], [-11, 8], [-4, 10], [3, 12], [9, 8], [13, 3.6]], hd: [6, 10], jw: 0.6, ey: 0, lit: 0.3 }], [6, { lies: 1, b: [[-27, 9], [-20, 4], [-12, 3.6], [-4, 6.4], [4, 6], [11, 4.6], [15, 4.4]], hd: [10, 0], jw: 0.7, ey: 0 }], [6, { lies: 1, b: [[-29, 2], [-21, 2.6], [-13, 3.4], [-4, 4], [4, 4.4], [11, 4.4], [15, 4.4]], hd: [12, 0], jw: 0.5, ey: 0 }], [40, { lies: 1, b: [[-29, 1.4], [-21, 2.4], [-13, 3.4], [-4, 4], [4, 4.2], [11, 4.2], [15, 4.2]], hd: [14, 0], jw: 0.6, ey: 0 }]] },
};
// the ball it lets go of: it creeps along, spitting
const orb = [0, 1, 2, 3].map((i) => { const s = stage({ w: 26, h: 26, n: 10 }, { name: 'orb', j: i }), L = s.frame.img, [a, e] = s.P([0, -20]).map(Math.round), r = i & 1 ? 5 : 6; for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) { const d = Math.hypot(u, v); if (d <= r + 0.2) L.px(a + u, e + v, d > r - 0.9 ? B[0] : d > r - 1.9 ? B[1] : d > r - 3.4 - (rnd(u + i, v) > 0.6 ? 0.8 : 0) ? B[2] : WH); } for (let k = 0; k < 3; k++) { const g = (k / 3) * TAU + i * 0.9; stroke(L, [a + Math.cos(g) * r, e + S(g) * r], [a + Math.cos(g + 0.4) * (r + 5), e + S(g + 0.4) * (r + 5)], k + i * 4, { n: 3 }); } return { img: L, ox: a, oy: e }; });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { orb } });
