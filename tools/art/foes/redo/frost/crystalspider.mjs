// The Crystal Spider, remade: its hind body is one great cut amethyst with a cluster of points grown out of the back of it, and it walks on eight
// legs of glass that end in needles. Two white fangs and a row of cold eyes; a light in the stone that wakes before it does anything with it.
import { clay, egg, bar, rope, join, joint, STUFF, PAL, INK, bakeTable, casts, stage, S, TAU, lerp, stride, at3, turn3, go, frame3 } from '../small/_small.mjs';
import { crys, C1 } from '../small/_ice.mjs';
const { FOES_ELEMENTS: FE } = PAL, CR = FE.crys, SR = FE.star, SN = FE.snow, WH = SN[5], RM = [CR, SR, SN], ICE = [0.08, 0.26, 0.48, 0.7, 0.88];
export const K = { w: 16, h: 20, back: -90, fore: 1 };
const REST = [29, 20, -10, -21];
// p: x; h; yaw, nod, lean; ab the stone's lift; sp its points 0..1.4; gl the light in it 0..1; f(i, s) -> a foot [x, up, z]; tk legs drawn in 0..1; jw; ey; hang: on its thread; ray [length]; lies
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 26, X = p.x || 0, Y = at3(yaw, X), MY = turn3([yaw]), T = frame3([X, -(p.h ?? 10), 0], [yaw, p.nod || 0, p.lean || 0]), gl = p.gl || 0;
  const leg = (i, s) => { const far = s < 0, A = T.p([4.8 - i * 2.2, i > 1 ? 1.8 : -0.4, s * (i > 1 ? 3.6 : 2.6)]), v = (p.f && p.f(i, s)) || [REST[i], 0], F = v.o ? T.p([v[0], v[1], s * (v[2] ?? 5)]) : Y([v[0] + (far ? [-3.4, -2, 2.4, 3.4][i] : 0), v[1] - 0.4, s * (v[2] ?? 8.4)]), n = v.o ? T.on([0, 0, 0], v.o === 1 ? [0.2, -1, s * 0.4] : v.o).at.map((q, j) => q - T.at[j]) : go(MY, [[1, 0.7, -0.5, -0.9][i], -1, s * 0.1]), J = joint(A, F, p.l1 ?? 13.4, p.l2 ?? 17.6, n), m = J.J || J.K || J.M, e = J.B;
    const id = (far ? 1 : 24) + i * 2, near = (w, q, r) => Math.hypot(w.x - q[0], w.y - q[1], w.z - q[2]) < r;
    c.body({ f: crys(A, m, 1, 1.1, 4, { w: 1.35, t: 0.6, rot: 0.4 }), at: [0, 0, 0], mid: A.map((q, k) => (q + m[k]) / 2), r: 9, R: CR, d: far ? -3 : -1, lo: far ? 0 : 1, cap: far ? 2 : 4, th: ICE, id, ghost: true, ramps: RM });
    c.body({ f: crys(m, e, 1.3, 0.3, 4, { w: 1.2, t: 0.15, rot: 0.4 }), at: [0, 0, 0], mid: m.map((q, k) => (q + e[k]) / 2), r: 10.4, R: CR, d: far ? -2 : 0, lo: far ? 0 : 1, cap: far ? 3 : 4, th: ICE, id: id + 1, ghost: true, ramps: RM, tone: (w) => (near(w, m, 1.7) ? (far ? 1 : 2) : near(w, e, 3) ? 1 : 0) }); };
  for (const i of [3, 0, 2, 1]) leg(i, -1);
  // the stone: one cut amethyst, its table to the front and its point behind; and the cluster on its back
  const up = p.up ?? 1, B = T.on([0, (p.ab || 0) + up * 17, 0], [-4, -0.6 - up * 2.4, 0]), glow = ({ x, y, z }) => { const d = Math.hypot(x + 9.6, (y + 1.4) * 1.1, z); return gl && d < 4 + gl * 4.6 ? (d < 1.4 + gl * 2.6 ? 3 : 1 + (gl > 0.7 ? 1 : 0)) : 0; };
  const pt = (a, z, l, w, i) => { const g = a / 57.3, A = [-9.4 - C1(g) * 5, -1.4 - S(g) * 4.6, z * 0.6], n = [-C1(g) * 0.9, -S(g), z * 0.1], L = l * (p.sp ?? 1), Q = A.map((v, k) => v + n[k] * L); c.body({ f: crys(A, Q, w * 0.8, 0.2, 5, { w, t: 0.55, rot: i }), at: B.at, M: B.M, mid: A.map((v, k) => (v + Q[k]) / 2), r: L / 2 + 3, R: CR, d: z < 0 ? -1 : 0, lo: z < 0 ? 0 : 1, th: ICE, id: 50 + i, ramps: RM, tone: ({ x, y, z: w9 }) => (Math.hypot(x - Q[0], y - Q[1], w9 - Q[2]) < 1.5 ? 2 : gl > 0.6 ? 1 : 0) }); };
  pt(58, -5, 9, 2.6, 0); pt(118, -4, 7.4, 2.2, 1); pt(18, -3, 7, 2.2, 2);
  c.body({ f: crys([1.4, 0.8, 0], [-19.6, -2.4, 0], 2.4, 2, 7, { w: 8.4, t: 0.52, rot: 0.3 }), at: B.at, M: B.M, mid: [-9.4, -1, 0], r: 13.6, R: CR, d: 0, lo: 1, th: ICE, id: 12, ramps: RM, tone: glow });
  pt(84, 2.6, 8.6, 2.6, 3); pt(38, 3.4, 7.6, 2.4, 4); pt(136, 3, 6, 2, 5);
  // the fore body, small and dark, with its eyes and fangs
  const hb = c.body({ f: join(0.9, egg([1, 0, 0], [5, 3.7, 3.9]), egg([8, 0.8, 0], [3.8, 3.4, 3.4])), at: T.at, M: T.M, mid: [4.6, 0, 0], r: 10, R: CR, d: -1, lo: 0, th: STUFF.wet, id: 20, ramps: RM, tone: ({ x, y }) => (y < -2.2 && x < 3 ? 1 : 0) });
  for (const s of [-1, 1]) { const o = p.jw || 0; c.body({ f: rope([[9.6, 2, s * 1.4], [11.6 + o, 3.2, s * 1.8], [11 + o * 2.4, 6.8 - o * 0.8, s * 1.1]], [1.4, 1.2, 0.3]), at: T.at, M: T.M, mid: [10.8, 4, s], r: 5.4, R: SN, d: s < 0 ? -2 : 0, lo: 2, th: STUFF.wet, id: 21 + (s > 0), ramps: RM }); }
  c.dot(hb, [10.2, -0.6, 2], p.ey === 0 ? [[-1, 0, INK], [1, 0, INK]] : [[-3, 0, INK], [-2, 0, WH], [-1, 0, SR[3]], [0, 0, INK], [1, 0, WH], [2, 0, INK], [-2, -1, INK], [-1, -1, INK], [1, -1, INK], [-1, 1, WH], [0, 1, INK]], 8, [20]);
  for (const i of [3, 0, 2, 1]) leg(i, 1);
  const { box: b } = c.bake(), hh = p.h ?? 10; return { lies: p.lies, body: p.body || [X - 13, -Math.min(24, hh + 12), 28, Math.min(24, hh + 12)], keep: (k) => k === WH || k === SR[4], ...(b ? {} : {}) };
};
const gait = (t, R = 5, L = 5) => (i, s) => { const q = stride(t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5 + i * 0.03, R, L, 0.55); return [REST[i] + q[0], q[1]]; }, sp = (dx = 0, k = 1, y = 0) => (i) => [REST[i] * k + dx, y];
const O = (v, o = 1) => Object.assign(v, { o });
// legs folded down round it as it hangs, or shut round it like the halves of a geode
const hung = (d = 0) => (i, s) => O([[12, 9, 5, 1][i] + d, 9 + (i & 1) * 2, 3.4], 1), shut = (k = 0) => (i, s) => O([[11.6, 6.4, 1, -4][i] + k, [4.6, 7.4, 8, 7][i], 7.4], 1);
const TABLE = {
  // on its thread: the stone up under the vault, fore body tipped down, eight needles gathered
  hang: { loop: true, sfx: {}, keys: [[18, { h: 11, up: 0, nod: 14, ab: 12, f: hung(0) }], [18, { h: 10.4, up: 0, nod: 17, ab: 11, f: hung(0.8) }]] },
  drop: { sfx: {}, keys: [[6, { h: 13, nod: 6, ab: 10, jw: 0.8, f: (i, s) => [REST[i] * 1.12, -3 - (i & 1) * 3] }]] },
  idle: { loop: true, keys: [[11, {}], [10, { h: 10.6, ab: 2, f: (i, s) => (i === 0 && s > 0 ? [REST[0] + 1, -3] : [REST[i], 0]) }], [11, { h: 10.8, ab: 3 }], [10, { h: 10.4, ab: 2, jw: 0.4 }]] },
  walk: { loop: true, speed: 1.1, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, { h: 10 + (i % 3 === 1 ? 0.7 : 0), ab: S((i / 6) * TAU) * 3, f: gait(i / 6) }]) },
  jump: { keys: [[4, { h: 7.4, f: sp(0, 1.14) }], [6, { h: 13, nod: -14, ab: -6, f: (i) => [REST[i] * 0.86 - 3, i < 2 ? 5 - i * 2 : 0] }], [6, { h: 13, nod: 8, f: (i) => [REST[i], [-6, -4, -4, -6][i]] }]] },
  land: { sfx: { 0: 'glint' }, keys: [[4, { h: 7, f: sp(0, 1.16) }], [6, { h: 9 }]] },
  // the two fore needles go up either side of its face, fangs wide; then they and it come down on him together
  attack: { tell: [1, 'glint', 18, [12, -34, 8, 8]], sfx: { 0: 'tick', 2: 'swing', 3: 'stab' }, hit: { 3: [6, -22, 30, 22], 4: [6, -20, 28, 20] }, keys: [[7, { h: 11, nod: -10, ab: -4, f: (i, s) => (i === 0 ? [29, -12 - (s < 0 ? 3 : 0), 5] : [REST[i], 0]) }], [16, { x: -2, h: 12, nod: -20, ab: -8, jw: 0.8, f: (i, s) => (i === 0 ? [28, -33 - (s < 0 ? 3 : 0), 5] : i === 1 ? [25, -15, 7] : [REST[i] + 2, 0]) }], [3, { x: 3, h: 12, nod: -4, jw: 1, f: (i, s) => (i === 0 ? [28, -24, 4] : i === 1 ? [19, -9, 7] : [REST[i] - 3, 0]) }], [4, { x: 7, h: 9.4, nod: 12, ab: 6, jw: 1, f: (i, s) => (i === 0 ? [25 + (s < 0 ? 2 : 0), -3, 4] : i === 1 ? [16, 0, 8] : [REST[i] - 7, 0]) }], [6, { x: 7, h: 9, nod: 14, ab: 5, jw: 0.2, f: (i, s) => (i === 0 ? [24, 0, 5] : i === 1 ? [15, 0, 8] : [REST[i] - 7, 0]) }], [7, { x: 3, h: 9.8, nod: 4, f: (i, s) => (i < 2 ? [REST[i], i === 0 ? -4 : 0] : [REST[i] - 3, 0]) }]] },
  // up on its points, thin as a table; then flat to the floor and at him
  points: { wind: [1, 8], sfx: { 0: 'glint' }, keys: [[6, { h: 14, f: sp(0, 0.8) }], [11, { h: 20, nod: 4, ab: 6, gl: 0.3, jw: 0.6, f: sp(0, 0.6) }], [11, { h: 20.6, nod: 4, ab: 8, gl: 0.5, jw: 0.8, f: sp(0, 0.58) }]] },
  skitter: { loop: true, sfx: {}, hit: Object.fromEntries([0, 1, 2, 3].map((i) => [i, [2, -17, 24, 17]])), keys: [0, 1, 2, 3].map((i) => [2, { h: 6.4, nod: 3, ab: -3, jw: 1, gl: 0.3, f: (j, s) => { const q = stride(i / 4 + ((j + (s > 0 ? 1 : 0)) % 2) * 0.5, 7, 6, 0.5); return [REST[j] * 1.12 + q[0], q[1], 9.4]; } }]) },
  spent: { loop: true, sfx: {}, keys: [[10, { h: 7.4, nod: 8, ab: -4, f: sp(0, 1.12), ey: 0 }], [10, { h: 8.2, nod: 6, ab: -3, f: sp(0, 1.12), ey: 0 }]] },
  // its thread cut: on its back on the flags with its needles in the air
  stuck: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [6, { h: 8.4, up: 0, lean: 180, nod: S(i * 1.57) * 5, ab: -4, body: [-14, -20, 28, 20], f: (j, s) => O([[13, 7, 0, -6][j] + S(i * 1.57 + j * 2 + s) * 2.4, 9 + (j & 1) * 2, 6 + S(i * 1.57 + j) * 1.4], 1) }]) },
  // new: it sets its needles wide, brings the stone up over its head point first, and the light in it wakes; then it lets it go in one straight ray
  prism: { wind: [1, 4], sfx: { 0: 'tick', 1: 'glint', 4: 'shot' }, keys: [[6, { h: 9, up: 0, ab: 40, nod: 4, f: sp(0, 1.06), gl: 0.2 }], [12, { x: -2, h: 8, up: 0, ab: 108, nod: 6, f: sp(2, 1.12), gl: 0.4 }], [12, { x: -2, h: 7.8, up: 0, ab: 118, nod: 7, f: sp(2, 1.12), gl: 0.7, jw: 0.4 }], [12, { x: -2, h: 7.6, up: 0, ab: 124, nod: 8, f: sp(2, 1.12), gl: 1, jw: 0.8 }], [4, { x: -4, h: 8, up: 0, ab: 138, nod: 2, f: sp(4, 1.12), gl: 1, jw: 1, cast: ['ray', 18, 23] }], [8, { x: -4, h: 8, up: 0, ab: 132, nod: 3, f: sp(4, 1.12), gl: 0.5 }], [8, { x: -2, h: 8.6, up: 0, ab: 60, f: sp(2, 1.06) }]] },
  guard: { sfx: { 0: 'glint' }, keys: [[4, { h: 9, ab: 10, tk: 0.5, f: sp(0, 0.7) }], [14, { h: 9.4, up: 0.2, ab: 24, nod: 16, f: shut(0), ey: 0, body: [-13, -24, 28, 24] }], [14, { h: 9, up: 0.2, ab: 26, nod: 17, f: shut(-0.5), ey: 0, body: [-13, -24, 28, 24] }], [4, { h: 9, ab: 10, f: sp(0, 0.7) }]] },
  jolt: { sfx: {}, keys: [[4, { x: -4, h: 9.4, up: 0.2, ab: 30, nod: 8, f: shut(0), ey: 0, gl: 0.5, body: [-15, -24, 28, 24] }], [5, { x: -2, h: 9, up: 0.2, ab: 26, nod: 16, f: shut(0), ey: 0, body: [-14, -24, 28, 24] }], [4, { h: 9.4, ab: 8, f: sp(0, 0.8) }]] },
  hurt: { sfx: { 0: 'glint' }, keys: [[4, { x: -4, h: 12.4, nod: -20, ab: -12, jw: 1, ey: 0, f: (i, s) => (i < 2 ? [REST[i] * 0.9 + 1, -9 + i * 5] : [REST[i] + 3, 0]) }], [6, { x: -2, h: 8.6, nod: 6, f: sp(2, 1.04) }]] },
  // the light goes out of it; over it falls, and the needles come in one after another
  death: { sfx: { 0: 'squelch', 2: 'glint', 3: 'thud' }, keys: [[5, { x: -3, h: 13, nod: -26, ab: -14, jw: 1, gl: 0.8, f: (i, s) => (i < 2 ? [REST[i] * 0.86, -13 + i * 6] : [REST[i] + 3, 0]) }], [5, { x: -4, h: 14, nod: -8, up: 0, lean: 100, gl: 0.3, ey: 0, f: (i, s) => O([[14, 8, -1, -8][i], 10, 7], 1) }], [5, { x: -4, h: 8.4, up: 0, lean: 180, nod: 8, ab: -4, ey: 0, f: (i, s) => O([[13, 7, 0, -6][i], 11 - (i & 1) * 2, 7], 1), lies: 1 }], [6, { x: -4, h: 8, up: 0, lean: 180, nod: 2, ab: -5, ey: 0, f: (i, s) => O([[10, 6, 1, -4][i], 9 - (i & 1) * 2, 4], 1), lies: 1 }], [40, { x: -4, h: 8, up: 0, lean: 180, nod: 0, ab: -5, ey: 0, sp: 0.8, f: (i, s) => O([[7.4, 4.6, 1, -2][i], 7.6 - (i & 1) * 1.6, 2.4], 1), lies: 1 }]] },
};
const thread = () => { const s = stage({ w: 6, h: 32, n: 1 }, { name: 'thread', j: 0 }), L = s.frame.img, [x] = s.P([0, 0]).map(Math.round), y1 = L.h; void y1; const [, y0] = s.P([0, -32]).map(Math.round); for (let y = 0; y < 32; y++) L.px(x, y0 + y, y % 16 === 5 ? SR[3] : y % 16 > 3 && y % 16 < 8 ? SR[2] : SR[1]); return { img: L, ox: x, oy: y0 }; };
// the light it lets go: a splinter of itself, white at the heart, and what it leaves behind it on the way
const ray = (n) => { const g = [-24, -12, 0, 12, 24][n >> 1] / 57.3, s = stage({ w: 8, h: 26, n: 10, back: -30 }, { name: 'ray', j: n }), c = clay(s), o = s.P([0, -20]).map(Math.round), P = (t) => [C1(g) * t, S(g) * t, 0], b = n & 1; c.body({ f: crys(P(-5), P(6), 1, 0.2, 4, { w: 2.6, t: 0.5, rot: b * 0.8 }), at: [0, -20, 0], mid: P(0.5), r: 7, R: SR, d: 1, lo: 2, th: ICE, id: 1 }); for (const [t, l, r] of [[-7, 5, 1.4], [-14, 5 - b, 1], [-21, 4 + b, 0.7]]) c.body({ f: crys(P(t - l), P(t), 0.2, r * 0.6, 4, { w: r, t: 0.7 }), at: [0, -20, 0], mid: P(t - l / 2), r: l, R: SR, d: 0, lo: 1, th: ICE, id: 2 + Math.round(-t / 7) }); c.bake(); const L = s.frame.img; L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { thread: [thread()], ray: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(ray) } });
void [bar, lerp];
