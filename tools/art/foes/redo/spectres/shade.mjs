// The Drifting Shade, remade: a hood with nothing in it but one pale line of light, a ribbed blue mantle over its shoulders, great blue hands in
// gold cuffs too big for it, and under that only violet rags trailing off into the air.
import { clay, egg, ball, bar, ring, join, cut, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, clamp, at3, turn3, go, mul, figure, rag, hand, tatters, swoosh } from '../small/_dead.mjs';
const { PHOBOS: P, ENV: E, FOES_DEAD: D } = PAL, FR = P.frost, VI = P.violet, GO = P.ochre, W = D.boneOld[5], PALE = [D.boneAsh[5], FR[5], FR[4]];
export const K = { w: 7, h: 44, back: -90, fore: 22 };
const H0 = 20, B = { yaw: 30, hip: H0, waist: 6.4, sh: 9.6, sw: 5.4, neck: 12.4, nx: 4.4, lean: 12, bend: 22, look: 26, ht: 14, R: VI, th: STUFF.matte, ramps: [FR, VI, GO], far: -1, nk: 2.4,
  torso: { hip: [4.6, 5, 4.8], belly: [4.2, 5, 4.4], chest: [5, 6.4, 5.4], bx: 0.4, low: () => -2, high: () => -2 },
  arms: { len: [9.6, 9.2], r: [2.8, 2.7, 2.5], hand: 1.8, nail: 1, R: FR, H: FR, hd: 0, tone: ({ u }) => (u > 1.72 ? { R: GO, d: 1, lo: 2, th: STUFF.metal } : ((u * 5) % 1) < 0.24 ? -2 : -1) } };
// p.w the rags' ripple, tr their trail; ey 0 no light; cut: the claws' mark [x, y, r, a0, a1, w]; nhn 1: the near hand is gone from its cuff
export const paint = (st, f, p) => {
  const c = clay(st), F = figure(c, p, B), { T, C, H } = F, w = p.w || 0, tr = p.tr ?? 6;
  tatters(c, F, p, { R: FR, k: p.lies ? 0.8 : 0.98, up: -10, d: [-2, -1], tr: p.lies ? -6 : tr + 2, out: p.lies ? 2 : 10, id: 60, n: 5, zk: 1.8 });
  tatters(c, F, p, { R: VI, k: 0.86, up: -5, d: [0, -1, 1], tr, out: 7, w: w + 1, r: 1.1 });
  c.body({ f: rag({ r0: 5.4, r1: 6.4, L: 15, tr: tr * 0.7, w, rag: 7, n: 7, pl: 9, up: 1.6, k: 1.06 }), at: T.p([0, -1, 0]), M: mul(T.M, turn3([0, -(p.lean ?? B.lean) + (p.kl || 0)])), mid: [-tr * 0.2, 6, 0], r: 13, R: VI, d: 0, lo: 1, th: STUFF.matte, id: 14, tone: ({ y }) => (y > 9 ? -1 : 0) });
  // the mantle: bands of it, one over another, over both shoulders
  const band = ({ x, y, z }) => { const q = (y * 0.94 + x * 0.42 + 40) % 2.5; return q < 0.7 ? -2 : q > 1.9 ? 1 : 0; };
  c.body({ f: join(1, egg([-0.8, -B.sh + 3.4, 4.6], [5.8, 6.4, 3.8], [0, 14, 14]), egg([-1.6, -B.sh + 0.6, 0], [4.6, 3, 6.4], [0, 14, 0])), at: C.at, M: C.M, mid: [-0.6, -B.sh + 2.6, 1], r: 11, R: FR, d: 1, lo: 1, th: STUFF.matte, id: 16, tone: band });
  c.body({ f: egg([1.6, -B.sh + 2.6, -4.6], [3.8, 4.4, 2.8]), at: C.at, M: C.M, mid: [1.6, -B.sh + 2.6, -4.6], r: 6, R: FR, d: -1, th: STUFF.matte, id: 7, tone: band });
  c.body({ f: join(0.8, egg([2, -B.sh - 0.4, 0], [4.4, 2.2, 4.8], [0, 14, 0]), egg([3.6, -B.sh + 2.6, 0.4], [2.6, 3, 3])), at: C.at, M: C.M, mid: [2.4, -B.sh + 1, 0], r: 7, R: VI, d: 1, th: STUFF.matte, id: 15, tone: ({ x, y, z }) => (S(y * 1.5 + z) > 0.6 ? -2 : 0) });
  // the hood, and the nothing in it
  const deep = cut(0.4, join(1.6, egg([-0.6, -5.2, 0], [6.6, 6.6, 6]), egg([-4.6, -4, 0], [3.2, 4.4, 4]), egg([-1.6, 1.2, 0], [4.2, 3.2, 4.8])), egg([5.2, -3.8, 0.4], [4.6, 4.9, 4.4]));
  c.body({ f: deep, at: H.at, M: H.M, mid: [-1.4, -3.8, 0], r: 10.4, R: VI, d: 0, lo: 1, th: STUFF.matte, id: 41, tone: ({ x, y, z }) => (Math.hypot((x - 5.2) / 4.9, (y + 3.8) / 5.2, (z - 0.4) / 4.7) < 1.02 ? { c: VI[0] } : S(Math.atan2(y + 3, x - 4) * 7) > 0.72 ? -1 : 0) });
  const v = c.body({ f: egg([1.6, -3.6, 0.2], [3, 3.6, 3.2]), at: H.at, M: H.M, mid: [1.6, -3.6, 0], r: 4, R: VI, id: 41, tone: () => ({ c: VI[0] }) });
  if (p.ey !== 0) c.dot(v, [4.4, -4.2, 0.6], p.ey === 2 ? [[-2, 0, W], [-1, 0, W], [0, 0, W], [1, 0, W], [-1, -1, W], [0, -1, W]] : [[-2, 0, W], [-1, 0, W], [0, 0, W], [1, 0, W]], 6, [40, 41]);
  if (p.cut) { const [x, y, r, a, b, q] = p.cut; for (const d of [0, 4]) swoosh(c, [x, y, 14 + d], r - d, a, b - d * 2, q - d * 0.3, PALE); }
  const { box: q } = c.bake(), x = p.x || 0; return { lies: p.lies, body: p.body || [Math.max(-11 + x, q[0]), Math.max(q[1], -54), 22, Math.min(54, q[3])], keep: (v) => v === W || v === PALE[0] };
};
const st0 = (o = {}) => ({ hn: [13, 9, 6], hf: [15, 7, -4], cn: 0.14, cf: 0.12, wn: [26], wf: [30], en: [-0.3, 1, 0.6], ef: [-0.3, 1, -0.6], hd: [0, 0, 0], ...o });
const fall = (o) => st0({ lies: 1, ey: 0, wn: [0], wf: [0], tr: 1, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [8, st0({ hy: H0 + [0, 0.8, 1.4, 0.7][i], hd: [0, [0, 1, 3, 1][i], 0], hn: [13, 9 + [0, 0.6, 1, 0.5][i], 6], hf: [15, 7 + [0.5, 0, 0.5, 1][i], -4], w: i * 1.5 })]) },
  walk: { loop: true, keys: [0, 1, 2, 3].map((i) => [6, st0({ hy: H0 + [0, 0.7, 1.2, 0.6][i], lean: 28, bend: 18, hd: [0, -12, 0], hn: [14, 6 + (i & 1), 6], hf: [16, 4 - (i & 1), -4], tr: 11, w: i * 1.5 })]) },
  // one great hand goes up, and comes down over him
  grasp: { wind: [1, 8], tell: [1, 'glint', 0, [4, -58, 8, 8]], sfx: { 0: 'groan', 3: 'swing' }, hit: { 3: [2, -50, 28, 36], 4: [2, -40, 24, 28] }, keys: [[5, st0({ lean: 4, bend: 14, hn: [11, -5, 6], wn: [-10], hf: [9, 11, -4], tr: 4 })], [10, st0({ hy: 21.4, lean: -8, bend: 4, hd: [0, -4, 0], hn: [4, -14, 6], wn: [-6], cn: 0, en: [0.4, 0, 1], hf: [8, 11, -4], tr: 2, ey: 2 })], [3, st0({ hy: 21, lean: 6, bend: 10, hn: [11, -12, 6], wn: [20], cn: 0, en: [0, 0, 1], tr: 7, w: 1 })], [2, st0({ hy: 19.4, lean: 26, bend: 22, hn: [17, 1, 6], wn: [40], cn: 0.2, hf: [6, 10, -4], cut: [9, -31, 23, -86, 26, 4.4], tr: 12, ey: 2 })], [4, st0({ hy: 18.6, lean: 30, bend: 24, hn: [14, 9, 6], wn: [50], cn: 0.5, hf: [6, 11, -4], tr: 12, ey: 2 })], [10, st0({ hy: 18.6, lean: 26, bend: 24, hn: [12, 12, 6], wn: [44], cn: 0.5, hf: [9, 11, -4], tr: 9, w: 1 })], [6, st0({ hy: 19.4, lean: 18, bend: 22, hn: [12, 11, 6], w: 2 })]] },
  // it draws one hand back behind it, the other pointing at you, and flings the hand itself: out it goes, and back
  hurl: { tell: [1, 'heavy', 36, [-26, -44, 12, 12]], sfx: { 0: 'groan', 1: 'creak', 5: 'swing' }, ev: { 5: 'hurl' }, pt: { 5: [23, -42] }, keys: [[6, st0({ lean: 4, bend: 16, hn: [2, 8, 8], hf: [15, 1, -4], wf: [0], tr: 4 })], ...[0, 1, 2, 3].map((i) => [9, st0({ hy: 20.6 + (i & 1) * 0.5, lean: -16 - i, bend: 8, hd: [0, 0, 0], hn: [-15 - (i & 1), -1 + (i & 1), 8], wn: [0], cn: 0, en: [0, 0.2, 1], hf: [17, -4, -4], wf: [-4], cf: 0, tr: 0, ey: 2, w: i })]), [4, st0({ hy: 23, lean: 10, bend: 14, hd: [0, -4, 0], hn: [19, -1, 8], nhn: 1, hf: [-3, 8, -5], tr: 13, ey: 2 })]] },
  // the empty cuff held out for it to come home to
  empty: { loop: true, keys: [0, 1].map((i) => [8, st0({ hy: 20 + i * 0.6, lean: 22, bend: 20, hd: [0, -8, 0], hn: [18, 5 + i * 0.6, 8], nhn: 1, hf: [5, 11, -5], tr: 8 - i, w: i * 2 })]) },
  caught: { sfx: { 0: 'step' }, keys: [[4, st0({ lean: 4, bend: 16, hn: [9, 2, 6], wn: [-10], cn: 0.6, hf: [8, 10, -5], tr: 2 })], [10, st0({ lean: 12, bend: 22, hn: [11, 8, 6], w: 1 })]] },
  // both palms set up before its hood
  guard: { sfx: { 0: 'step' }, keys: [[3, st0({ lean: 10, bend: 20, hn: [12, 0, 6], hf: [14, -2, -4], wn: [-50], wf: [-50], cn: 0 })], ...[0, 1].map((i) => [14, st0({ hy: 18.8 - i * 0.6, lean: 14, bend: 30, hd: [0, 10, 0], hn: [15.4, 5, 5], hf: [18, 1.4, -2.4], wn: [-84], wf: [-84], cn: 0, cf: 0, en: [-0.2, 1, 0.8], ef: [-0.2, 1, -0.8], tr: 3, w: i * 1.6 })]), [4, st0({ lean: 10, bend: 20, hn: [12, 2, 6], hf: [14, 0, -4], wn: [-40], wf: [-40] })]] },
  jolt: { sfx: {}, keys: [[4, st0({ x: -3, lean: 0, bend: 26, hd: [0, 6, 6], hn: [13, 3.8, 5], hf: [16, 0.4, -2.4], wn: [-90], wf: [-90], cn: 0, cf: 0, tr: 0, w: 2 })], [5, st0({ x: -2, lean: 10, bend: 28, hd: [0, 8, 0], hn: [14.6, 4.6, 5], hf: [17.4, 1, -2.4], wn: [-86], wf: [-86], cn: 0, cf: 0, tr: 2, w: 1 })], [4, st0({ lean: 10, bend: 20, hn: [12, 2, 6], hf: [14, 0, -4], wn: [-40], wf: [-40] })]] },
  hurt: { keys: [[3, st0({ x: -3, lean: -20, bend: -4, hd: [10, -14, 12], hn: [10, -4, 9], hf: [8, 0, -8], wn: [0], wf: [0], cn: 0, cf: 0, tr: -2, ey: 2 })], [6, st0({ x: -2, lean: 4, bend: 20, hd: [-6, 16, -6], hn: [6, 11, 7], hf: [8, 11, -5], tr: 4, w: 1 })], [4, st0({ hd: [0, 6, 0], w: 2 })]] },
  // whatever filled it goes out of it: it comes down empty, a heap of hood and rags, the hands lying before it
  death: { sfx: { 0: 'groan', 2: 'hiss' }, keys: [[6, st0({ lean: -18, bend: -6, hd: [8, -30, 10], hn: [8, -9, 9], hf: [9, -6, -8], wn: [-10], wf: [-10], cn: 0, cf: 0, tr: -2, ey: 2 })], [7, st0({ hy: 14, lean: 10, bend: 34, hd: [0, 30, 6], ey: 0, hn: [7, 14, 7], hf: [10, 13, -5], tr: 4, w: 1, kl: 20 })], [6, fall({ x: -4, hy: 7, lean: 46, bend: 30, hd: [0, 14, 6], hn: [10, 9, 8], hf: [15, 7, -6], kl: 60, w: 1 })], [5, fall({ x: -9, hy: 4.6, lean: 82, bend: 10, hd: [16, -16, 10], hn: [3, 6, 9], hf: [17, 1.6, -5], kl: 88 })], [40, fall({ x: -9, hy: 4.2, lean: 84, bend: 9, hd: [18, -14, 12], hn: [3, 6.6, 9], hf: [17, 2.4, -5], kl: 88 })]] },
};
// the hand that is thrown, turning over as it goes, its cuff behind it
const flung = (i) => { const s = stage({ w: 8, h: 8, n: 7 }, { name: 'hand', j: i }), c = clay(s), a = [0, 90, 180, 270][i % 4]; c.body({ f: join(0.6, hand(i % 2 ? 0.3 : 0.05, 1.9, 1.2), bar([-3.4, 0, 0], [0, 0, 0], 2.4, 2.4)), at: [0, -40, 0], M: mul(turn3([0, a, 0]), turn3([i % 2 ? 60 : 24, 0, 60])), mid: [2, 0, 0], r: 13, R: FR, d: 1, lo: 1, th: STUFF.matte, id: 1, tone: ({ x }) => (x < -2.2 ? { R: GO, d: 1, lo: 2, th: STUFF.metal } : 0) }); c.bake(); const L = s.frame.img, o = s.P([0, -40]); L.outline(INK); return { img: L, ox: Math.round(o[0]), oy: Math.round(o[1]) }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { hand: [0, 1, 2, 3].map(flung) } });
