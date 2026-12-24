// The Haunted Chair, remade: a tall hall chair that has got up. Oak and gilt nails, a buttoned red back, a red cushion, a carved crest
// with something looking out through the slot in it, and four bowed legs with a carved paw to each. The seat is the hip of it: the
// legs are jointed under it and set down where they stand, so it walks, rears, and gallops as a beast would.
import { ball, egg, bar, box, rope, slab, join, cut, pair, clay, STUFF, PAL, INK, bakeTable, S, TAU, lerp, clamp, frame3, limb, stride, at3, turn3, go } from '../small/_small.mjs';
const { ENV, FOES_BEASTS: B, FOES_DEAD: FD } = PAL, WD = ENV.wood, RD = ENV.carpet, GD = ENV.gold, EY = B.ember, DK = FD.marrow;
export const K = { w: 9, h: 44, back: -90 };
const OAK = [0.08, 0.22, 0.4, 0.62, 0.84];
// plain planed oak: the light does the work, and the only lines are its seams
const grain = () => 0;
const seat = join(0.6, box([0, 0, 0], [8.4, 2.4, 8], 0.7), box([7.6, 2, 0], [0.9, 1.7, 5], 0.8), pair(box([0, 2, 7.4], [5, 1.7, 0.7], 0.7)));
const cushion = egg([0.4, 0, 0], [8.8, 3.6, 8.6]);
const posts = join(0.5, pair(bar([0, 2, 7.4], [-1, -29, 7.4], 1.7, 1.5)), box([-0.6, -15, 0], [0.9, 14.6, 6.8], 0.5), box([-1, -29.6, 0], [1.4, 1.3, 7.4], 0.6));
const panel = box([0.9, -16, 0], [0.8, 10.4, 4.7], 0.7), crest = cut(0.2, join(1, slab([[-8.6, 1.4], [8.6, 1.4], [8.2, -2.4], [5.4, -4], [4, -7.4], [0, -9.4], [-4, -7.4], [-5.4, -4], [-8.2, -2.4]], 1.5, 0.7), ball([-8.8, -0.6, 0], 2), ball([8.8, -0.6, 0], 2)), box([0, -3, 1.9], [5, 1.75, 1.4], 0.4));
// its back end rides on the post, wherever the back leans
const ARMS = {}, arm = (bk) => { const k = Math.round(bk), u = -7.4 + 12.4 * S((k + 4) / 57.3), w = -7.6 + 4.6 * S((k + 4) / 57.3); return (ARMS[k] ??= join(0.6, rope([[u, -12.6, 0], [0, -13, 0], [7.4, -12, 0]], [1.25, 1.2, 1.35]), ball([8.6, -11.7, 0], 2.05), rope([[5, -11.4, 0], [Math.max(0.6, u + 3), -9.4, 0], [Math.max(-4.4, w + 1.4), -7.8, 0], [w, -4.6, 0]], [0.9, 1.05, 1.15, 1.3]))); };   // borne on a bracket from the back, so the seat runs clear
// p: x, h where the seat stands; pt its pitch (- reared), yaw, roll; bk: how far the back leans of itself; fn ff hn hf: the paws [x, y]; ey: 0 shut 1 open 2 blazing; sg: the cushion's sag
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 34, h = p.h ?? 19, Y = at3(yaw, p.x || 0), T = frame3(Y([0, -h, 0]), [yaw, p.pt || 0, p.roll || 0]), ye = (v) => go(turn3([yaw]), v), ey = p.ey ?? 1, Q = T.on([0, p.bk ?? -4, 0], [-7.4, -1, 0]);
  const leg = (hind, s, v, id) => { const A = T.p([hind ? -6.6 : 6.4, 4.4, s * 5.6]), q = Y([v[0], v[1] - 1.8, s * 6.6]), far = s < 0; limb(c, A, q, [7.6, 8], ye(hind ? [-1, 0.1, s * 0.05] : [1, 0.1, s * 0.05]), [2.1, 1.75, 1.35], { R: WD, th: OAK, d: far ? -2 : 0, id, k: 1.2, size: 1.2, grow: 4, more: (w) => { const o = (n) => { const r = ye(n); return w.B.map((a, i) => a + r[i]); }; return [egg(o([0.7, 0.5, 0]), [2.7, 1.5, 2]), ball(o([2.6, 0.9, -1]), 0.9), ball(o([2.8, 0.9, 1]), 0.9)]; } }); };
  leg(1, -1, p.hf || [-7.4, 0], 1); leg(0, -1, p.ff || [7.4, 0], 2);
  c.body({ f: arm(p.bk ?? -4), at: T.p([0, 0, -8]), M: T.M, mid: [0, -6, 0], r: 14, R: WD, th: OAK, d: -2, id: 3 });
  const bk = c.body({ f: posts, at: Q.at, M: Q.M, mid: [-0.6, -14, 0], r: 20, R: WD, th: OAK, id: 4, tone: ({ x, y, z }) => (Math.abs(z) > 6 ? grain(y, z) : x < -1 ? (Math.abs(Math.abs(z) - 2.3) < 0.8 ? { c: WD[0] } : grain(y, z * 1.3)) : -1) });
  const pn = c.body({ f: panel, at: Q.at, M: Q.M, mid: [0.9, -16, 0], r: 12, R: RD, id: 5, th: [0.08, 0.26, 0.5, 0.86, 0.97], tone: ({ y, z }) => (Math.abs(z) > 3.7 || y < -25.2 || y > -6.8 ? -1 : 0) });
  for (const y of [-22, -16, -10]) c.dot(pn, [1.7, y, 0], [[0, 0, RD[0]], [1, 0, RD[0]]], 2.4);
  const C = Q.on([-90, 0, 0], [-0.8, -30.4, 0]), cr = c.body({ f: crest, at: C.at, M: C.M, mid: [0, -3, 0], r: 13, R: WD, th: OAK, id: 6, tone: ({ x, y, z }) => (Math.abs(x) < 4.9 && y > -4.7 && y < -1.3 && z < 1.3 && z > -1 ? { R: DK, d: -5 } : y < -5.4 && Math.abs(Math.abs(x) - (y + 9.4) * 0.8) < 0.7 ? -1 : 0) });
  if (ey) for (const s of [-1, 1]) c.dot(cr, [s * 2.9 - 0.5, -3, 1.2], ey > 1 ? [[0, 0, EY[5]], [1, 0, EY[4]], [0, -1, EY[3]], [1, -1, EY[3]]] : [[0, 0, EY[4]], [1, 0, EY[3]]], 3); else for (const s of [-1, 1]) c.dot(cr, [s * 2.9 - 0.5, -3, 1.2], [[0, 0, RD[2]], [1, 0, RD[1]]], 3);
  c.body({ f: join(0.3, ball([0, -11.4, 0], 1.7), bar([0, -12, 0], [0, -14.4, 0], 0.9, 0.4), ball([0, -9.6, 0], 1.2)), at: C.at, M: C.M, mid: [0, -11.6, 0], r: 3.6, R: GD, th: STUFF.metal, id: 7 });
  const se = c.body({ f: seat, at: T.at, M: T.M, mid: [0, 1, 0], r: 13.4, R: WD, th: OAK, id: 8, tone: ({ x, y, z }) => (y > 1.8 ? -1 : grain(x + z, y * 1.4)) });
  for (const [x, z] of [[-5.4, 8.2], [0, 8.2], [5.4, 8.2]]) c.dot(se, [x, 0.2, z], [[0, 0, GD[4]]], 1.4); for (const z of [-5.4, 0, 5.4]) c.dot(se, [8.6, 0.2, z], [[0, 0, GD[4]]], 1.4);
  c.body({ f: cushion, at: T.p([0, -3.2 + (p.sg || 0), 0]), M: T.M, mid: [0.4, 0, 0], r: 9.4, R: RD, th: [0.06, 0.22, 0.46, 0.74, 0.92], id: 9, tone: ({ x, y, z }) => (Math.abs(y - 0.8) < 0.5 ? -1 : 0) });
  leg(1, 1, p.hn || [-6.6, 0], 10); leg(0, 1, p.fn || [6.6, 0], 11);
  c.body({ f: arm(p.bk ?? -4), at: T.p([0, 0, 8]), M: T.M, mid: [0, -6, 0], r: 14, R: WD, th: OAK, id: 12, tone: ({ x, y }) => (x > 6.6 && y < -8 ? 0 : grain(x, y * 2)) });
  const { box: bx } = c.bake({ gap: 5 }); return { body: p.body || bx, keep: (q) => q === EY[5] || q === EY[4] || q === EY[3] || q === GD[4] };
};
// a walk on four legs: each pair crosswise, the back nodding after them
const step = (i, n = 8) => { const t = i / n, F = (a, x) => { const q = stride(t + a, 5.04, 4, 0.6); return [x + q[0], q[1]]; }, w = S(t * TAU * 2); return { h: 19 + w * 0.7, pt: S(t * TAU * 2 + 1) * 2.4, bk: -4 - w * 1.6, roll: S(t * TAU) * 2, fn: F(0, 6.6), hf: F(0.06, -7.4), hn: F(0.5, -6.6), ff: F(0.56, 7.4) }; };
// a gallop: the crest down like a ram's, the hind paws thrown up under the fore
const gallop = (i, n = 5) => { const t = i / n, F = (a, x, R) => { const q = stride(t + a, R, 6, 0.4); return [x + q[0], q[1]]; }, w = S(t * TAU); return { h: 16.6 + w * 1.4, pt: 22 - w * 6, bk: 27 - w * 5, x: 2, ey: 2, fn: F(0.5, 8.6, 6.4), ff: F(0.6, 9.4, 6.4), hn: F(0, -5, 6.4), hf: F(0.1, -6, 6.4) }; };
const scrape = (i) => ({ h: 15.6 - i * 0.2, pt: 18 + i * 1.2, bk: 27 + (i & 1) * 2, x: -2 - i * 0.4, ey: 2, fn: [6, 0], ff: [7, 0], hn: i & 1 ? [-11, 0] : [-5.4, -3], hf: [-8.4, 0], sg: 0.2 });
const TABLE = {
  idle: { loop: true, keys: [[26, {}], [5, { ey: 0, h: 18.8 }], [14, { bk: -3 }], [8, { bk: -5.4, h: 18.6, sg: 0.3 }]] },
  walk: { loop: true, speed: 0.58, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [3, step(i)]) },
  // the same steps taken backward, and in a hurry
  back: { loop: true, speed: 1.39, keys: [7, 5, 3, 1].map((i) => [i % 4 === 3 ? 2 : 3, step(i)]) },
  // it rears, and its fore paws go in the air; then the whole weight of it comes down on them
  buck: { tell: [1, 'glint', 14, [-6, -52, 8, 8]], sfx: { 0: 'door' }, ev: { 3: 'stamp' }, go: { 1: 0.2, 2: 0.4, 3: 1 }, hit: { 3: [2, -30, 22, 30], 4: [2, -30, 22, 30] }, keys: [[6, { pt: 6, h: 17, x: -1, bk: -2 }], [9, { pt: -20, h: 20, x: -2, fn: [9.6, -9], ff: [11, -7], ey: 2, bk: -6 }], [7, { pt: -29, h: 21, x: -3, fn: [11.6, -15], ff: [13.6, -11.6], ey: 2, bk: -8 }], [3, { pt: 10, h: 18, x: 5, fn: [12, 0], ff: [13, 0], ey: 2, bk: 9, hn: [-6, -1.6], hf: [-7, -2.4], sg: -0.8 }], [5, { pt: 13, h: 16.6, x: 5, fn: [12.6, 0], ff: [13.6, 0], bk: 11, sg: 0.9 }], [10, { pt: 4, h: 18, x: 2.6, fn: [9.6, 0], ff: [10.6, 0], bk: 0 }], [5, {}]] },
  // its crest goes down, and one hind paw rakes the floor, twice, three times; then it comes at a gallop, crest first, and cannot stop
  scrape: { tell: [0, 'heavy', 30, [16, -44, 12, 10]], sfx: { 1: 'knock', 3: 'knock', 5: 'knock' }, keys: [[6, { pt: 10, h: 17.4, bk: 12, ey: 2, x: -1 }], ...[0, 1, 2, 3, 4].map((i) => [i & 1 ? 5 : 6, scrape(i)])] },
  gallop: { loop: true, speed: 3.2, hit: { 0: [2, -38, 22, 34], 1: [2, -38, 22, 34], 2: [2, -38, 22, 34], 3: [2, -38, 22, 34], 4: [2, -38, 22, 34] }, keys: [0, 1, 2, 3, 4].map((i) => [3, gallop(i)]) },
  skid: { sfx: { 0: 'door' }, keys: [[6, { pt: -16, h: 17, x: 2, fn: [13, 0], ff: [14, 0], hn: [2, 0], hf: [0, 0], bk: -12, ey: 1 }], [7, { pt: 12, h: 15, x: 3, fn: [13, 0], ff: [14, 0], hn: [-6, 0], hf: [-8, 0], bk: 12, ey: 0, sg: 0.8 }], [16, { pt: 3, h: 14.6, x: 2, fn: [11, 0], ff: [12, 0], hn: [-7, 0], hf: [-9, 0], bk: 5, ey: 0, sg: 0.6 }], [8, { h: 17, bk: -6 }]] },
  // round it goes, and shows him its back: solid oak
  guard: { sfx: { 0: 'knock' }, keys: [[4, { yaw: -58, h: 18 }], [30, { yaw: -140, h: 16, pt: -7, bk: 0, ey: 2, fn: [9, 0], ff: [8, 0], hn: [-9, 0], hf: [-8, 0] }], [5, { yaw: -50, h: 18 }]] },
  jolt: { sfx: { 0: 'knock' }, keys: [[4, { yaw: -140, h: 15, pt: 6, bk: 9, x: -4, fn: [6, 0], ff: [5, 0], hn: [-11, 0], hf: [-10, 0], ey: 2 }], [6, { yaw: -140, h: 16, pt: -2, bk: -3, x: -2 }], [5, { yaw: -50, h: 18 }]] },
  hurt: { keys: [[4, { pt: -15, h: 19, x: -4, bk: -13, fn: [8, -5], ff: [9, -3.4], ey: 0, sg: -0.7 }], [7, { pt: 5, h: 17.4, x: -2, bk: 5, ey: 0 }], [4, { x: -1 }]] },
  jump: { keys: [[4, { h: 14.6, pt: 6, bk: 4 }], [7, { h: 22, pt: -14, bk: -8, fn: [9, -10], ff: [10, -8], hn: [-10, -3], hf: [-11, -2] }], [7, { h: 21, pt: 10, bk: 2, fn: [9, -2], ff: [10, -1], hn: [-9, -7], hf: [-10, -6] }]] },
  land: { sfx: { 0: 'knock' }, keys: [[4, { h: 14, pt: 7, bk: 9, sg: 1 }], [6, { h: 17, bk: -6 }]] },
  // over on its back, all four in the air; they fold, and the eyes go out
  death: { sfx: { 0: 'door', 3: 'thud' }, keys: [[5, { pt: -24, h: 20, x: -4, bk: -12, fn: [8, -9], ff: [10, -7], ey: 2 }], [4, { pt: -52, h: 17, x: -8, bk: -8, fn: [6, -21], ff: [8, -18], hn: [-2, 0], hf: [-4, 0], ey: 2 }], [3, { pt: -78, h: 13, x: -8, bk: -4, fn: [8, -25], ff: [9, -22], hn: [7, -6], hf: [7, -4], ey: 1 }], [5, { pt: -89, h: 10.4, x: -6, bk: -1, fn: [15, -23], ff: [16, -20], hn: [14, -5], hf: [15, -4], ey: 1, sg: -1.6 }], [5, { pt: -90, h: 9.4, x: -6, bk: 0, fn: [13, -17], ff: [14, -15], hn: [13, -3], hf: [14, -2.6], ey: 0, sg: 0.4 }], [40, { pt: -90, h: 9.2, x: -6, bk: 0, fn: [11.6, -15], ff: [13, -13.6], hn: [12, -2.6], hf: [13, -2.2], ey: 0 }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
