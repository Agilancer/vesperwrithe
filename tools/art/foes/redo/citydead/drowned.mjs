// The Drowned, remade: a man the harbour gave back. His hair hangs straight down with the wet to his shoulders about a blue slack face, the
// mouth fallen open, two pale lines for eyes; weed trails over his shoulder and round his arm, and what he wore hangs in teal strips.
import { clay, egg, ball, bar, rope, join, cut, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, clamp, at3, turn3, go, mul, figure, rag, drag, tatters, pouch, plankOf, common, claws } from '../small/_dead.mjs';
const { PHOBOS: P, HERO: HE, FOES_DEAD: D } = PAL, FR = P.frost, WE = P.forest, TE = HE.coat, LE = P.leather, W = D.boneAsh[5], K0 = FR[0];
export const K = { w: 7, h: 50, back: -90 };
const H0 = 25, B = { yaw: 30, hip: H0, waist: 7.2, sh: 11, sw: 5.2, neck: 14.4, nx: 4, hw: 2.8, lean: 8, bend: 16, look: 20, ht: 16, R: FR, th: STUFF.wet, ramps: [FR, WE, TE, LE], far: -1, nk: 2,
  legs: { len: [12.4, 12.2], r: [3, 2.3, 1.7], tone: () => 0 }, foot: () => 1,
  torso: { hip: [4.2, 3.8, 4.6], belly: [3.7, 5, 4.2], chest: [5, 7, 5.6], bx: 0.6, low: () => -2, high: ({ x, y, z }) => (y > -8.4 ? (((y + 40) % 2.5) < 1 ? -2 : 0) : 0) },
  arms: { len: [10.6, 10], r: [2.1, 1.9, 1.6], hand: 1.26, nail: 0.8, tone: ({ u, v }) => (u > 1.06 && u < 1.72 ? { R: WE, d: ((u * 9) % 1) < 0.3 ? 0 : 1, lo: 1 } : 0) } };
// p.mo the mouth; w the rags' and the weed's ripple; ey 0 shut; hang: the weed drawn round before him, 0..1
export const paint = (st, f, p) => {
  const c = clay(st), F = figure(c, p, B), { T, C, H } = F, w = p.w || 0, mo = p.mo ?? 0.45, tr = p.tr ?? 4;
  tatters(c, F, p, { R: TE, k: 0.94, up: -5, d: [-1, 1, 0], tr });
  c.body({ f: rag({ r0: 5.4, r1: 7.4, L: 15.6, w, rag: 6, n: 8, pl: 8, up: 1.6, k: 1.12 }), at: T.p([0, -1, 0]), M: mul(T.M, turn3([0, -(p.lean ?? B.lean) + (p.kl || 0)])), mid: [0, 6, 0], r: 12.4, R: TE, d: -1, th: STUFF.matte, id: 14, ramps: [LE], tone: ({ y }) => (y < 0 ? { R: LE, d: 1 } : 0) });
  // a torn collar, and the weed: over the near shoulder and down the back
  c.body({ f: join(0.8, egg([0.4, -B.sh, 0], [4.6, 2.2, 5.6], [0, 12, 0]), egg([2.8, -B.sh + 2.4, 1.6], [2.8, 2.6, 3.4], [0, 20, 10])), at: C.at, M: C.M, mid: [1, -B.sh + 1, 0], r: 8, R: TE, d: 0, th: STUFF.matte, id: 15, tone: ({ x, y, z }) => (S(z * 1.1 + x) > 0.66 ? -2 : 0) });
  const kelp = (a, b, q, n, id, d = 1) => { const V = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return a.map((v, j) => lerp(v, b[j], t) + (j === 0 ? q * S(t * Math.PI) + S(w + t * 5) * 0.7 * t : 0)); }); c.body({ f: join(0.4, ...V.slice(1).map((v, i) => bar(V[i], v, 1.7 * (1 - i / n * 0.3), i % 2 ? 1.15 : 1.8))), at: [0, 0, 0], mid: a.map((v, j) => (v + b[j]) / 2 + (j ? 0 : q * 0.6)), r: Math.hypot(...a.map((v, j) => v - b[j])) / 2 + Math.abs(q) + 4, R: WE, d, lo: 1, th: STUFF.wet, id }); };
  const down = (a, x, y, z) => { const o = go(F.MY, turn3([0, p.kl || 0]) && [x, y, z]); return a.map((v, i) => v + o[i]); }, n0 = C.p([1.4, -B.sh - 0.6, 5]), bk = C.p([-4.4, -B.sh + 2.6, 4.6]);
  c.body({ f: join(0.8, bar(n0, bk, 1.5, 1.9)), at: [0, 0, 0], mid: C.p([-1.4, -B.sh + 1, 5]), r: 7, R: WE, d: 1, lo: 1, th: STUFF.wet, id: 45 });
  if (!p.lies) { kelp(bk, down(T.p([-4, 0, 4]), -3.4 - tr * 0.4, 9, 0.6), -1.6, 6, 45); kelp(C.p([-4.6, -B.sh + 3, -2]), down(T.p([-4, 0, -2]), -5 - tr * 0.6, 4, 0), -2, 5, 46, -1); }
  pouch(c, F, LE, [-2.4, -0.4, 6.4]);
  // the head: a blue drowned face, the hair straight down round it
  const h = c.body({ f: cut(0.3, join(0.8, egg([0.4, -5.4, 0], [4.7, 5, 4.4]), egg([2.5, -1.7 + mo * 0.6, 0], [2.6, 2.6 + mo * 0.7, 2.6]), bar([4.2, -5, 0], [5.7, -3.4, 0], 0.7, 0.9)), egg([5.4, -0.9 + mo * 0.6, 0], [2.4, 0.5 + mo * 1.6, 1.5])), at: H.at, M: H.M, mid: [1.2, -3.8, 0], r: 8, R: FR, d: 2, lo: 2, th: STUFF.wet, id: 40, tone: ({ x, y, z }) => (x > 2.6 && Math.hypot((y + 0.9 - mo * 0.6) / (0.7 + mo * 1.6), z / 1.8) < 1 ? { c: K0 } : 0) });
  if (p.ey !== 0) c.dot(h, [5, -5.4, 0.4], [[-4, 0, W], [-3, 0, W], [-2, 0, W], [0, -1, W], [1, -1, W], [-3, 1, K0], [-2, 1, K0], [0, 0, K0], [1, 0, K0]], 5); else c.dot(h, [5, -5.4, 0.4], [[-3, 1, K0], [-2, 1, K0], [0, 0, K0], [1, 0, K0]], 5);
  const wet = (x, y, z) => S(Math.atan2(z * 1.1, x - 1) * 9 + 0.6);
  c.body({ f: cut(0.3, join(1.2, egg([-0.8, -6.6, 0], [6.2, 6, 5.9]), egg([-2, -1, 0], [4.7, 7, 5.9]), egg([-2.6, 3.4, 0], [3.6, 5, 5.3])), egg([5.6, -2, 0.6], [6.4, 7.6, 7.4])), at: H.at, M: H.M, mid: [-1.4, -3, 0], r: 11, R: FR, d: 0, lo: 1, th: STUFF.wet, id: 41, tone: ({ x, y, z }) => (wet(x, y, z) > 0.35 ? -2 : wet(x, y, z) < -0.75 ? 0 : -1) });
  // drawn in: the weed brought round before him in a curtain
  if (p.hang) for (let i = 0; i < 5; i++) { const t = i / 4, a = H.p([3 + (i % 2), -7.4 + (i % 2), 5.4 - t * 9]), b = F.Y([10 + (i % 2) * 2 - t * 1.4, -(7 + (i % 3) * 3) + (1 - p.hang) * -20, 7.4 - t * 12]); kelp(a, b, 4 + (i % 2), 6, 60 + i, [1, 0, 2][i % 3]); }
  const { box: q } = c.bake(), x = p.x || 0; return { lies: p.lies, body: p.body || [Math.max(-11 + x, q[0]), Math.max(q[1], -62), 22, Math.min(62, q[3])], keep: (v) => v === W };
};
const st0 = (o = {}) => ({ ln: [7, 0], lf: [-6.4, 0], hn: [11, 6, 5], hf: [13.4, 5, -3], cn: 0.12, cf: 0.1, wn: [30], wf: [34], en: [-0.2, 1, 0.5], ef: [-0.2, 1, -0.5], hd: [0, 0, 0], ...o }), plank = plankOf(st0, H0);
const step = (i) => { const d = drag(i, 8, 5.6, 3.4); return st0({ ln: d.ln, lf: d.lf, hy: H0 - 0.6 + d.bob, lean: 9 + d.sw * 2, side: d.sw * 2.6, hd: [0, 1 - d.sw * 3, -d.sw * 5], hn: [11 - d.sw * 1.6, 6.4, 5], hf: [13.4 + d.sw * 1.6, 5.4, -3], w: i * 0.8, tr: 5 }); };
const swim = (i, o = {}) => st0({ hy: 14.6 + (i & 1) * 0.5, hx: -3, lean: 50, bend: 14, ln: [6, 0], lf: [-8, 0, 20], hd: [0, -46, 0], hn: [-17, -3 - (i & 1), 6], hf: [-15, -6 + (i & 1), -5], cn: 0, cf: 0, wn: [-10], wf: [-10], en: [0, 0.4, 1], ef: [0, 0.4, -1], mo: 0.9, tr: 1, kl: 20, w: i, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [[12, 8, 12, 8][i], st0({ hy: H0 - [0, 0.5, 0.9, 0.5][i], hd: [0, [0, 1, 2, 1][i], [-2, 0, 3, 0][i]], hn: [11, 6 + [0, 0.5, 0.9, 0.4][i], 5], hf: [13.4, 5 + [0, 0.3, 0.8, 0.5][i], -3], w: i * 0.8, mo: [0.4, 0.45, 0.6, 0.5][i] })]) },
  walk: { loop: true, speed: 0.2813, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [8, step(i)]) },
  attack: claws(st0, H0),
  // down like a swimmer on the edge, both arms back: then he throws the water at you along the floor
  wave: { tell: [1, 'heavy', 36, [-24, -34, 12, 12]], sfx: { 0: 'groan', 1: 'hiss', 5: 'swingHeavy' }, ev: { 6: 'surf' }, pt: { 6: [22, -7] }, hit: { 6: [6, -24, 22, 22] }, keys: [[6, st0({ hy: 20, lean: 26, bend: 20, hn: [-4, 10, 6], hf: [-2, 9, -5], hd: [0, -16, 0], tr: 3 })], ...[0, 1, 2, 3].map((i) => [9, swim(i)]), [3, swim(0, { hx: 2, lean: 58, hn: [-2, 16, 8], hf: [2, 15, -7], ln: [9, 0], hd: [0, -40, 0], wn: [0], wf: [0] })], [4, swim(0, { hx: 5, hy: 15, lean: 56, ln: [11, 0], hn: [15, 8, 6], hf: [17, 7, -5], hd: [0, -40, 0], wn: [-30], wf: [-30], mo: 1.2, tr: 8 })], [14, swim(1, { hx: 5, hy: 14.4, lean: 58, ln: [11, 0], hn: [14, 12, 6], hf: [16, 11, -5], hd: [0, -28, 0], wn: [10], wf: [10], mo: 0.6, tr: 6 })], [9, st0({ hx: 2, hy: 19, lean: 36, bend: 24, ln: [9, 0], hn: [9, 14, 6], hf: [11, 13, -4], hd: [0, -6, 0] })], [6, st0({ hy: 23, lean: 18, bend: 20, ln: [6, 0] })]] },
  guard: { sfx: { 0: 'squelch' }, keys: [[4, st0({ hang: 0.5, lean: 14, bend: 22, hy: 23.4, hn: [8, -4, 5], hf: [10, -4, -4], cn: 0.9, cf: 0.9 })], ...[0, 1].map((i) => [14, st0({ hang: 1, lean: 16, bend: 28, hy: 21.6 - i * 0.5, hd: [0, 12, 0], hn: [6, 4, 3], hf: [7, 3, -3], cn: 0.95, cf: 0.95, wn: [-40], wf: [-40], tr: 1, w: i * 1.2 })]), [4, st0({ hang: 0.5, lean: 14, bend: 22, hy: 23.4 })]] },
  jolt: { sfx: {}, keys: [[4, st0({ x: -3, hang: 1, lean: 4, bend: 24, hy: 22, hd: [0, 10, 6], hn: [5, 3, 3], hf: [6, 2, -3], cn: 0.95, cf: 0.95, wn: [-40], wf: [-40], ln: [7, 0], lf: [-1, 0], w: 2 })], [5, st0({ x: -2, hang: 1, lean: 14, bend: 26, hy: 21.8, hd: [0, 12, 0], hn: [6, 4, 3], hf: [7, 3, -3], cn: 0.95, cf: 0.95, wn: [-40], wf: [-40], w: 1 })], [4, st0({ hang: 0.5, lean: 14, bend: 22, hy: 23.4 })]] },
  ...common(st0, H0),
  // he turns to water at the knees, and goes down on his face
  death: { sfx: { 0: 'groan', 2: 'thud', 3: 'squelch' }, keys: [[6, st0({ x: -2, lean: -12, bend: -8, hd: [8, -26, 10], mo: 1.3, hn: [7, 4, 9], hf: [8, 6, -8], cn: 0, cf: 0, ln: [6, 0], lf: [-1, 0] })], [7, st0({ x: -2, hy: 13, hx: -2, lean: 14, bend: 24, hd: [0, 20, 8], ln: [6, 0], lf: [-11, 0, 70], hn: [5, 15, 6], hf: [8, 15, -5], wn: [10], wf: [10], tr: 3 })], [5, st0({ lies: 1, x: -6, hy: 8, hx: 0, lean: 58, bend: 14, hd: [0, -10, 6], ln: [-9, 0.6, 80], lf: [-14, 0, 80], hn: [9, 13, 8], hf: [13, 11, -6], ey: 0, kl: 60, tr: 0 })], [5, plank(90, { lies: 1, x: -10, low: 4.2, hn: [9, 2, 10], hf: [14, 1, -6], hd: [24, -12, 0], ey: 0, wn: [0], wf: [0] })], [40, plank(90, { lies: 1, x: -10, low: 3.8, hn: [8, 2.2, 10.6], hf: [14, 1.6, -7], hd: [30, -6, 0], ey: 0, wn: [0], wf: [0], mo: 0.3 })]] },
};
// the water he throws: a low crest, its lip curling over, that runs along the floor and falls away
const R = Math.round, surf = (i) => { const s = stage({ w: 8, h: 8, n: 7 }, { name: 'surf', j: i }), L = s.frame.img, [x, y] = s.P([0, -40]).map(R), h = [7, 11, 13, 13, 9, 5][i], w = [9, 12, 14, 14, 15, 15][i], foot = y + 7;
  for (let u = -w; u <= 7; u++) { const t = (u + w) / (w + 7), top = u < 3 ? h * Math.pow(clamp(t * 1.36), 1.5) : h * (1 - (u - 3) * 0.05), bot = u > 1 ? Math.max(0, h * (0.24 + (u - 1) * 0.1)) * (i > 0 && i < 4 ? 1 : 0) : 0; for (let v = 0; v < top; v++) { if (u > 1 && v > bot * 0.2 && v < bot + 1 && i > 0 && i < 4) continue; const e = top - v; L.px(x + u, foot - 1 - v, e < 1.4 ? W : e < 2.8 ? FR[5] : (v + R(t * 5) + i) % 4 === 0 ? FR[4] : v < 2 ? FR[2] : FR[3]); } }
  for (const [a, b] of [[[8, 9], [5, 12]], [[9, 11], [4, 14]], [[10, 10], [5, 16]], [[10, 8], [2, 16]], [[8, 6], [-2, 12]], [[7, 4], [-5, 8]]][i]) { L.px(x + a, foot - b, W); L.px(x + a + 1, foot - b, FR[5]); L.px(x + a, foot - b + 1, FR[4]); }
  L.outline(INK); return { img: L, ox: x, oy: y }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { surf: [0, 1, 2, 3, 4, 5].map(surf) } });
