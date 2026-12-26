// The Strangler Creeper, remade: a knot of ivy that hangs out of the vault on one vine. Dark at the heart, shingled over with leaves cut in
// five points, two great pale ones out at its ends; and rolled up under it, five long runners with a leaf at every joint. Its origin is the foot
// of the knot: the knot is above the line, and what it lets down is under it.
import { INK, clay, egg, ball, bar, rope, slab, join, STUFF, PAL, bakeTable, S, TAU, lerp, along } from '../small/_dead.mjs';
const LF = PAL.FOES_BEASTS.leaf, TH = PAL.FOES_BEASTS.thorn, STEM = PAL.FOES_BEASTS.stem;
export const K = { w: 14, h: 16, back: -90 }, DROP = 64;   // it is painted that much above the floor, so that its runners have room, and set back when it is baked
const IVY = (() => { const h = [[0, -0.6], [-1.6, -3.4], [1.6, -5.4], [3.6, -3.2], [6.4, -4], [6.8, -1.8], [10, 0]]; return [...h, ...h.slice(0, -1).reverse().map(([x, y]) => [x, -y])]; })();
const rad = Math.PI / 180, LEAFY = [0.2, 0.44, 0.64, 0.8, 0.95];
// the knot's leaves, back to front: [x, y, z, which way it points (0 ahead, 90 down), size, tone]
const LEAF = [[-8, -13, -3, 200, 0.8, -3], [8, -13.4, -3, -18, 0.8, -3], [-6, -5, -2, 128, 0.85, -3], [6, -5, -2, 52, 0.85, -3],
  [-6.4, -13.4, 3, 176, 1, -2], [6.4, -13.6, 3, 6, 1, -1], [-1, -7, 3, 100, 0.9, -2], [5, -7, 4, 58, 0.86, -2],
  [-9.4, -8.6, 5, 160, 1.2, 1], [9.8, -8.8, 5, 22, 1.1, 0], [-3.4, -13, 5, 132, 1.12, -1], [3, -14, 6, 58, 1.12, 0]];
// the leaves that shut down over it: [x, y, z, way, size, tone]
const BUD = (() => { const h = [[0, -1.4], [2.4, -4.6], [6.6, -5.4], [11, -3.6], [15, -1.4], [18, 0]]; return [...h, ...h.slice(0, -1).reverse().map(([x, y]) => [x, -y])]; })();
const SHUT = [[-6, -19, -3, 84, 1.1, -3], [6, -19, -3, 96, 1.1, -3], [-12, -16.4, 2, 68, 1.18, -2], [12.6, -16.4, 3, 113, 1.18, -1], [-0.6, -15.4, 6, 88, 0.94, 1]];
const REST = [[-9, 1, -4, 5], [-5, 3, 2, 6], [0.6, 4, -4, 5], [5, 3, 0, 6], [9.6, 1, 4, 5]];
// p: t the five runners' [tip x, tip y (down), bend x, bend y]; w the rustle; fold 0..1 its leaves shut down over it; flare how far they stand up; sq squashed; x, tilt; vine how much of its own is left on it; dead
export const paint = (st, f, p) => {
  const c0 = clay(st), OFF = p.lies ? 0 : -DROP, c = { ...c0, body: (b) => c0.body({ ...b, at: [b.at[0], b.at[1] + OFF, b.at[2]] }) }, w = p.w || 0, F = p.fold || 0, X = p.x || 0, sq = p.sq || 0, ti = (p.tilt || 0) * rad, o = { ramps: [LF, STEM, TH], lo: 0 };
  const at = (x, y, z) => { const a = x * (1 - F * 0.36) * (1 + sq * 0.22), b = (y + 8) * (1 + F * 0.2) * (1 - sq * 0.4) - 8 + sq * 3; return [X + a * Math.cos(ti) - (b + 8) * S(ti), -8 + a * S(ti) + (b + 8) * Math.cos(ti), z]; };
  const leaf = (P, a, k, d, id, n = [0, -0.5, 1], q = {}) => { const g = a * rad; c.body({ ...o, f: slab(IVY, 0.55, 0.2), at: P, M: along([Math.cos(g), S(g), q.dip ?? 0.25], n), k, mid: [4, 0, 0], r: 7.4, R: LF, d, th: LEAFY, id, tone: ({ x, y }) => (Math.abs(y) < 0.5 / k && x < 8.4 ? (d > 1 ? -2 : 1) : (Math.abs(Math.cos(g)) < 0.3 ? y * Math.sign(S(g)) < 0 : y * Math.sign(Math.cos(g)) > 0) ? -2 : 0), ...q.o }); };
  // a runner from under the knot to its tip, a leaf at each joint
  const T = p.t || REST, run = (i) => { const [tx, ty, bx, by] = T[i], A = at([-7, -3.6, 0, 3.8, 7][i], -4, [0, 2.6, -2, 3, 0][i]), z = [1, 5, -2, 6, 1][i], B = [X + tx, ty, z], C = [A[0] + bx, A[1] + by, z], Q = Array.from({ length: 9 }, (_, k) => { const t = k / 8; return A.map((v, m) => (1 - t) * (1 - t) * v + 2 * t * (1 - t) * C[m] + t * t * B[m]); }), L = Q.slice(1).reduce((s, q, k) => s + Math.hypot(q[0] - Q[k][0], q[1] - Q[k][1]), 0);
    const mid = [0, 1, 2].map((k) => (Math.min(...Q.map((v) => v[k])) + Math.max(...Q.map((v) => v[k]))) / 2), id = 60 + i * 4;
    c.body({ ...o, f: rope(Q, Q.map((_, k) => lerp(1.5, 0.7, k / 8))), at: [0, 0, 0], mid, r: Math.max(...Q.map((v) => Math.hypot(...v.map((n, k) => n - mid[k])))) + 2.4, R: STEM, d: z < 0 ? 0 : 1, lo: 1, th: STUFF.matte, id, ghost: true, tone: ({ ny }) => (ny > 0.3 ? -2 : 0) });
    const dir = (k) => Math.atan2(Q[k][1] - Q[k - 1][1], Q[k][0] - Q[k - 1][0]) / rad;
    if (L > 14) for (const [k, s] of L > 34 ? [[[2, 1], [4, -1], [6, 1], [7, -1]], [[1, -1], [3, 1], [5, -1], [7, 1]], [[2, -1], [3, 1], [5, 1], [6, -1]], [[1, 1], [4, -1], [5, 1], [7, -1]], [[2, 1], [3, -1], [5, 1], [6, -1]]][i] : [[3, 1], [6, -1]]) leaf(Q[k].map((v, m) => (m === 2 ? v + 1.4 : v)), dir(k) + s * 58, 0.46, z < 0 ? -2 : (k & 2 ? -1 : 0), id + 1, [0, -0.4, 1], { o: { ghost: true } });
    leaf([Q[8][0], Q[8][1], Q[8][2] + 1], dir(8), L > 14 ? 0.62 : 0.54, z < 0 ? -1 : 0, id + 2, [0, -0.4, 1], { dip: 0, o: { ghost: true } }); };
  const shut = F > 0.9;
  if (p.over) for (const i of [0, 4]) run(i); if (!shut) for (const i of p.over ? [2] : [2, 0, 4]) run(i);
  // the vine it hangs by, or the end of it
  if (p.vine) c.body({ ...o, f: rope(p.vine.map(([x, y]) => [X + x, y, 1]), 1.7), at: [0, 0, 0], mid: [X + p.vine[1][0], p.vine[1][1], 1], r: 18, R: TH, d: 0, lo: 0, th: STUFF.matte, id: 90, tone: ({ x, y }) => ((((y - x) + 90) % 5) < 1.4 ? { R: LF, d: 1 } : 0) });
  // the heart of it, and the leaves over that
  { const q = at(0, -9, 0); c.body({ ...o, f: egg([0, 0, 0], [10 * (1 - F * 0.36) * (1 + sq * 0.2), 6.4 * (1 + F * 0.3) * (1 - sq * 0.4), 5]), at: q, mid: [0, 0, 0], r: 13, R: LF, d: -2, id: 8 }); }
  if (shut) SHUT.forEach(([x, y, z, a, k, d], i) => { const g = (a + (p.tilt || 0) * 0.6 + S(w + i * 2) * 1.2) * rad; c.body({ ...o, f: slab(BUD, 0.9, 0.5), at: at(x, y + (p.sink || 0), z), M: along([Math.cos(g), S(g), 0.1], [x * 0.09, -0.3, 1]), k, mid: [9, 0, 0], r: 12, R: LF, d, th: LEAFY, id: 10 + i, tone: ({ x: u, y: v }) => (Math.abs(v) < 0.55 && u < 15 ? 1 : i === 2 && v > 3.4 ? { c: LF[2] } : (u * 0.7 + Math.abs(v) * 1.1 + 40) % 4.6 < 0.9 && Math.abs(v) > 1 ? -1 : v > 0 ? -1 : 0) }); });
  if (!shut) LEAF.forEach(([x, y, z, a, k, d], i) => { const s = S(w + i * 1.9) * (p.rs ?? 3), up = (p.flare || 0) * (Math.cos(a * rad) > 0 ? -1 : 1) * (a > 200 || a < -20 ? 0 : 1), to = 90 + (x > 0 ? 1 : -1) * 16, g = lerp(a, a > 200 ? 90 : a < -20 ? 90 : to, F * 0.9) + s + up + (p.tilt || 0), y2 = F ? lerp(y, y - 2 - (z > 4 ? 2 : 0), F) : y; leaf(at(x, y2, z), g, k * (1 + F * 0.12), d, 10 + i, [Math.cos(a * rad) * 0.35, -0.6, 1], { dip: 0.3 - F * 0.2 }); });
  if (!shut) for (const i of [1, 3]) run(i);
  const { box: bx } = c.bake(), r = p.r || 0; return { lies: p.lies, body: p.body || (p.lies ? undefined : [-14, -16, 28, 16 + r * 52]), keep: () => false };
};
const breathe = (i, a = 1) => REST.map(([x, y, bx, by], k) => [x + S((i / 4) * TAU + k) * a, y + Math.cos((i / 4) * TAU + k * 1.7) * a * 0.8, bx, by]);
// groping for him: how far down, how wide
const grope = (y, wd, g = 0) => [[-1, 0.76], [-0.5, 1], [0.12, 0.84], [0.54, 1.02], [1, 0.72]].map(([x, d], k) => [x * wd + S(g + k * 2) * 3, y * d + Math.cos(g + k) * 2, y > 34 ? x * wd * [1.05, 0.3, 1.6, 1, 1][k] + [-4, -3, 4, 3, 4][k] : x * wd * 0.9, y * (y > 34 ? [0.3, 0.62, 0.5, 0.56, 0.3][k] : 0.16)]);
// all five drawn to one side, a the way they lie (90 straight down, 180 back), L how long
const drawn = (a, L, g = 0, lag = 0) => [-9, -4, 1, 5, 9].map((d, k) => { const q = (a + d * 1.5 + S(g + k) * 3) * rad, b = (a + d - lag) * rad, l = L * [0.86, 0.97, 1, 0.95, 0.88][k]; return [Math.cos(q) * l + (k - 2) * 1.6, S(q) * l, Math.cos(b) * l * 0.55, S(b) * l * 0.55]; });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [10, { w: (i / 4) * TAU, t: breathe(i) }]) },
  attack: { sfx: { 0: 'creak', 1: 'swing', 2: 'squelch' }, hit: { 1: [-18, 0, 36, 34], 2: [-18, 0, 36, 56], 3: [-18, 0, 36, 56], 4: [-18, 0, 36, 34] }, keys: [[6, { flare: 26, r: 0.1, t: [[-29, -11, -15, 10], [-24, 8, -13, 12], [1, 13, 4, 6], [24, 8, 13, 12], [30, -11, 15, 10]] }], [4, { w: 1, flare: 24, r: 0.6, t: grope(24, 20) }], [4, { w: 2, flare: 10, r: 1, t: grope(52, 16) }], [10, { w: 3, flare: 6, r: 1, t: grope(50, 19, 2) }], [6, { w: 4, flare: 10, r: 0.6, t: grope(24, 20, 3) }], [6, { w: 5, flare: 8, r: 0.25, t: grope(11, 19, 4) }], [6, { w: 6 }]] },
  // it draws them all to one side of it, and lets go
  sweep: { tell: [1, 'heavy', 36, [-34, -6, 12, 12]], sfx: { 0: 'creak', 1: 'creak', 3: 'creak', 4: 'swingHeavy' }, hit: { 4: [-30, 8, 26, 33], 5: [-8, 8, 25, 33], 6: [6, 4, 42, 28] }, keys: [[8, { flare: 10, r: 0.3, tilt: 4, t: drawn(130, 22) }], ...[0, 1, 2].map((i) => [12, { w: i * 2, flare: 14, rs: 5, r: 0.4, tilt: 9 + i * 2, x: -1 - i * 0.5, t: drawn(166 + i * 5, 41 - i * 2, i * 2, 26) }]), [3, { w: 7, r: 0.8, tilt: 6, x: -1, t: drawn(126, 45, 0, -14) }], [3, { w: 8, r: 0.9, tilt: 0, t: drawn(84, 41, 1, -20) }], [4, { w: 9, r: 0.7, tilt: -9, x: 1, t: drawn(30, 46, 2, -26) }], [9, { w: 10, r: 0.4, tilt: -11, x: 2, t: drawn(8, 42, 3, -20) }], [8, { w: 11, r: 0.5, tilt: 4, t: drawn(100, 34, 4, 12) }], [6, { w: 12, r: 0.2, t: grope(12, 16, 4) }], [5, {}]] },
  guard: { sfx: { 0: 'step' }, keys: [[4, { fold: 0.5, rs: 1, t: breathe(0, 0).map(([x, y, a, b]) => [x * 0.7, y - 1, a, b]) }], [14, { fold: 1, rs: 0.6, t: REST.map(([x, y]) => [x * 0.4, y + 1, 0, 3]) }], [14, { fold: 1, rs: 0.6, w: 1.6, t: REST.map(([x, y]) => [x * 0.4, y + 1.6, 0, 3]) }], [4, { fold: 0.5, rs: 1, t: breathe(0, 0).map(([x, y, a, b]) => [x * 0.7, y - 1, a, b]) }]] },
  jolt: { sfx: {}, keys: [[4, { fold: 0.96, x: -3, tilt: 13, rs: 0.6, t: REST.map(([x, y]) => [x * 0.4 + 2, y + 1, 3, 3]) }], [5, { fold: 1, x: -1, tilt: -5, rs: 0.6, t: REST.map(([x, y]) => [x * 0.4 - 1, y + 1, -1, 3]) }], [4, { fold: 0.5, rs: 1 }]] },
  hurt: { sfx: { 0: 'squelch' }, keys: [[4, { x: -2, tilt: 15, flare: 34, rs: 9, r: 0.25, t: grope(13, 25, 1) }], [6, { x: 1, tilt: -7, flare: 14, w: 2, rs: 6, r: 0.2, t: grope(11, 19, 2) }], [4, { w: 3, flare: 4 }]] },
  // the vine parts; it comes down with its runners streaming over it, and lies in a heap with them flung out round it
  death: { sfx: { 0: 'creak', 1: 'swing' }, keys: [[6, { tilt: 12, flare: 36, rs: 10, t: grope(16, 26, 1), vine: [[0, -14], [-1, -21], [2, -28]] }], [8, { tilt: -14, flare: 60, rs: 10, w: 2, t: [[-19, -26, -12, -4], [-9, -33, -6, -10], [3, -35, 6, -12], [12, -31, 8, -8], [21, -23, 14, -2]], over: 1, vine: [[0, -14], [3, -22], [-2, -31]] }], [5, { lies: 1, sq: 1, tilt: 0, flare: 30, rs: 8, w: 3, t: [[-31, -6, -16, -10], [-22, -1, -10, 1], [4, -2, 2, 2], [23, -1, 10, 2], [32, -8, 16, -12]], over: 1, vine: [[3, -9], [10, -16], [17, -8]] }], [40, { lies: 1, sq: 0.9, tilt: 0, flare: 8, rs: 8, w: 4, t: [[-34, -1.6, -18, -3], [-23, -1, -10, 2], [5, -1.4, 2, 2], [25, -1, 12, 2], [35, -1.8, 18, -2]], over: 1, vine: [[3, -8], [12, -7], [20, -2]] }]] },
};
export const bakeKind = (only) => { const b = bakeTable(K, paint, TABLE, only); for (const [n, c] of Object.entries(b.clips)) c.frames = c.frames.map((q, i) => (TABLE[n].keys[i][1].lies ? q : { ...q, oy: q.oy - DROP })); return { ...b, shots: {} }; };
