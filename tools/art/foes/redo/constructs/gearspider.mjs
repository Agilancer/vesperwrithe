// The Gear Spider, remade: a watchmaker's vermin. A toothed wheel for a back with a glass boss on it, a fat brass abdomen, a small head
// with a cluster of ruby lenses and a pair of calipers for jaws, and eight jointed legs that end in steel pins.
import { clay, egg, ball, bar, box, lathe3, join, cut, pair, STUFF, PAL, INK, bakeTable, S, TAU, lerp, clamp, frame3, limb, stride, at3, turn3, go, mul } from '../small/_small.mjs';
const G = PAL.FOES_GARRISON, { ENV, FOES_BEASTS: B, FOES_ELEMENTS: E } = PAL, BR = G.brass, CO = G.copper, IR = G.steel, GD = ENV.gold, RY = E.hellfire;
export const K = { w: 10, h: 20, back: -90 };
const WHEEL = (() => { const T = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; T.push(box([Math.cos(a) * 9.6, 0, S(a) * 9.6], [1.4, 1.15, 1.2], 0.3, [(-a * 180) / Math.PI, 0, 0])); } return join(0.2, (x, y, z) => Math.max(Math.hypot(x, z) - 8.8, Math.abs(y) - 1.2) - 0.1, ...T); })();
const HX = [5.4, 2, -1.6, -5], REST = [19.5, 9.5, -8.5, -19];
// p: x, h body's height; nod nose down, lean its back to the eye, yaw; spin the wheel (rad); jw calipers open 0..1; f(i, s) -> [x, y, z?] each foot; lit the lenses 0..2; hd [turn, nod]; dead; fold: legs drawn over
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 24, MY = turn3([yaw]), h = p.h ?? 11, Y = at3(yaw, p.x || 0), at = Y([0, -h, 0]), T = frame3(at, [yaw + (p.tw || 0), p.nod || 0, p.lean ?? 16]), up = p.dead ? -1 : 1, lit = p.lit ?? 1, sp = p.spin || 0;
  const leg = (i, s) => { const v = (p.f && p.f(i, s)) || [REST[i], 0], A = T.p([HX[i], 0.4, s * 4.2]), FT = Y([v[0], v[1] - 0.6, s * (v[2] ?? 8 - Math.abs(i - 1.5) * 1.2)]), n = go(MY, [Math.sign(REST[i]) * 0.35, p.bend ?? -1, s * 0.4]), q = limb(c, A, FT, [p.l1 ?? 12.4, p.l2 ?? 15.6], n, [1.45, 1.15, 0.5], { R: i & 1 ? CO : BR, d: s < 0 ? -2 : (i & 1 ? 0 : -1), th: STUFF.metal, id: s < 0 ? 1 + i : 10 + i, grow: 1, tone: undefined });
    c.body({ f: ball([0, 0, 0], 1.7), at: q.J, mid: [0, 0, 0], r: 2.2, R: GD, d: s < 0 ? -2 : 0, th: STUFF.metal, id: (s < 0 ? 1 : 10) + i });
    const u = q.B.map((a, k) => a - q.J[k]), l = Math.hypot(...u) || 1; c.body({ f: bar([-u[0] / l * 4.4, -u[1] / l * 4.4, -u[2] / l * 4.4], [0, 0, 0], 0.95, 0.35), at: q.B, mid: [-u[0] / l * 2, -u[1] / l * 2, 0], r: 3.6, R: IR, d: s < 0 ? -1 : 0, th: STUFF.metal, id: (s < 0 ? 1 : 10) + i }); };
  const order = p.fold ? [1, 2, 0, 3] : [1, 2, 3, 0];
  for (const i of order) leg(i, -1);
  // the belly, the abdomen behind, ringed; the wheel over all
  c.body({ f: join(1, egg([1.6, 0.8, 0], [6.4, 3.8, 5]), egg([-6.4, 0.2, 0], [5.6, 4.6, 5])), at: T.at, M: T.M, mid: [-2, 0.4, 0], r: 11.4, R: CO, th: STUFF.metal, id: 6, d: -1, tone: ({ x, y, z }) => (x < -4 && ((x + 40) % 2.6) < 0.8 ? -2 : y > 2.6 ? -1 : 0) });
  { const W = T.on([(sp * 180) / Math.PI, 0, 0], [-1.6, -3.6, 0]), D = T.on([0, 0, 0], [-1.6, -3.6, 0]); c.body({ f: WHEEL, at: W.at, M: W.M, mid: [0, 0, 0], r: 12, R: BR, th: STUFF.metal, id: 7, d: 0, tone: ({ x, y, z }) => { const d = Math.hypot(x, z), a = Math.atan2(z, x); if (Math.abs(y) > 0.9 && d < 8.6) { if (d > 7.2) return -1; if (d > 4.6) return ((a / TAU) * 5 + 10) % 1 < 0.36 ? 0 : { c: CO[0] }; } return d > 9.4 ? 1 : 0; } });
    c.body({ f: join(0.4, egg([0, -1.2, 0], [3.4, 3.1, 3.4]), lathe3([[-1.6, 4], [0, 4.3]])), at: D.at, M: D.M, mid: [0, -1, 0], r: 5, R: IR, th: STUFF.wet, id: 8, d: 0, ramps: [GD], tone: ({ x, y, z }) => (y > -1.9 && Math.hypot(x, z) > 3.3 ? { R: GD, d: 0 } : 0) }); }
  // the head: ruby lenses, calipers
  const hd = p.hd || [0, 0], HF = T.on([hd[0], hd[1], 0], [7.4, 0.6, 0]), jw = p.jw || 0;
  for (const s of [-1, 1]) { const J = HF.on([s * (8 + jw * 30), 10 - jw * 8, 0], [3.4, 1.6, s * 1.5]); c.body({ f: join(0.3, bar([0, 0, 0], [3, 0.4, s * 1.1], 0.95, 0.8), bar([3, 0.4, s * 1.1], [6.2, 1.6, s * -0.7], 0.8, 0.35)), at: J.at, M: J.M, mid: [3, 0.6, 0], r: 4.6, R: IR, d: s < 0 ? -1 : 1, th: STUFF.metal, id: s < 0 ? 5 : 20 }); }
  const b = c.body({ f: egg([0.8, -0.2, 0], [4, 3.4, 3.6]), at: HF.at, M: HF.M, mid: [0.8, 0, 0], r: 4.8, R: BR, th: STUFF.metal, id: 9, d: 0, tone: ({ x }) => (x < -1 ? -2 : 0) });
  for (const [x, y, z, w] of [[3.6, -1.6, 1.5, 2], [3.6, -1.5, -1.6, 1], [4.4, 0, 0.8, 1], [2.4, -2.8, 2, 1]]) c.dot(b, [x, y, z], p.dead || lit <= 0 ? [[0, 0, CO[0]]] : w > 1 ? [[0, 0, RY[lit > 1 ? 5 : 4]], [1, 0, RY[3]], [0, 1, RY[2]], [1, 1, RY[2]]] : [[0, 0, RY[lit > 1 ? 4 : 3]]], 2);
  for (const i of order) leg(i, 1);
  const { box: bx } = c.bake(); return { body: p.body || [Math.max(bx[0], -15 + (p.x || 0)), Math.max(bx[1], -24), 30, Math.min(24, bx[3])], keep: (q) => RY.includes(q) };
};
const gait = (t, R = 5.4, L = 5) => (i, s) => { const q = stride(t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5 + i * 0.04, R, L, 0.55); return [REST[i] + q[0], q[1]]; };
const all = (g) => (i, s) => g(i, s), sh = (dx, y = 0, k = 1) => (i) => [REST[i] * k + dx, y];
// the fore pair up in the air, the rest braced
const threat = (a, b, o = {}) => ({ nod: -26, h: 12.4, x: -1, lean: 12, f: (i, s) => (i === 0 ? [a[0] + (s < 0 ? 3 : 0), a[1] - (s < 0 ? 2 : 0), s * 5 * (s < 0 ? -1 : 1)] : i === 1 ? [b[0], b[1]] : [REST[i] * 0.92 - 1, 0]), jw: 1, lit: 2, ...o });
const folded = (o = {}) => ({ h: 6.4, lean: 30, fold: 1, f: (i, s) => [[12.4, 6.4, -7, -13][i], 0, 9.6], l1: 9.4, l2: 11, jw: 0, hd: [0, 24], ...o });
const TABLE = {
  idle: { loop: true, keys: [[16, { spin: 0 }], [6, { spin: 0.18, h: 10.4, jw: 0.5 }], [14, { spin: 0.18, h: 10, jw: 0, hd: [16, 0] }], [6, { spin: 0.36, h: 10.6, f: (i, s) => (i === 0 && s > 0 ? [17, -5] : [REST[i], 0]) }], [10, { spin: 0.36, hd: [8, 0] }]] },
  walk: { loop: true, speed: 1.2, sfx: { 0: 'tick', 3: 'tick' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, { spin: i * 0.09, h: 11 + (i % 3 === 1 ? 0.7 : 0), f: gait(i / 6), nod: i % 3 === 1 ? 2 : -1 }]) },
  // it sinks on its springs, and goes
  leap: { tell: [0, 'glint', 12, [6, -16, 10, 8]], ev: { 2: 'jump' }, hit: { 3: [-6, -20, 24, 18] }, keys: [[6, { h: 8, nod: -6, f: sh(0, 0, 1.06), jw: 0.5, spin: 0 }], [7, { h: 6, nod: -12, f: sh(0, 0, 1.12), jw: 1, lit: 2, spin: 0.3 }], [3, { h: 14.6, nod: -22, f: sh(-3, 0, 0.72), jw: 1, lit: 2, spin: 0.7 }], [30, { h: 13, nod: 4, f: (i) => [REST[i] * 1 + 1, [-7, -3, -3, -6][i]], jw: 1, lit: 2, spin: 1.2 }], [5, { h: 6.4, nod: 6, f: sh(0, 0, 1.14), jw: 0.4, spin: 1.4 }], [7, { h: 9.6, spin: 1.5 }]] },
  // up on its hind legs with its fore pins over its head, all rubies; and down with both
  rear: { tell: [1, 'heavy', 28, [6, -40, 14, 12]], sfx: { 0: 'tick', 2: 'tick', 4: 'tick' }, keys: [[5, threat([17, -11], [12, 0], { nod: -10, h: 11, jw: 0.5, lit: 1 })], ...[0, 1, 2, 3].map((i) => [7, threat([13 - i * 0.6 + (i & 1), -28 - i * 1.2], [15, -8 - (i & 1) * 2], { nod: -28 - i * 2, spin: i * i * 0.25 })])] },
  stab: { hit: { 0: [6, -30, 28, 30], 1: [8, -14, 28, 14] }, sfx: { 0: 'swing', 1: 'clang' }, go: { 0: 2 }, keys: [[3, threat([29, -14], [17, -2], { nod: -6, x: 2, h: 11 })], [5, threat([33, 0], [18, 0], { nod: 14, x: 3, h: 8.6 })], [12, threat([33, 0], [18, 0], { nod: 16, x: 3, h: 8, lit: 1, jw: 0.3 })], [6, threat([28, -5], [14, 0], { nod: 6, x: 1, h: 9.4, lit: 1, jw: 0 })], [6, {}]] },
  // flat to the floor with its legs folded over it: only the wheel
  guard: { sfx: { 0: 'tick' }, keys: [[4, { h: 8, lean: 22 }], [12, folded({ spin: 0.1 })], [12, folded({ spin: 0.3, h: 6 })], [4, { h: 9, lean: 20 }]] },
  jolt: { sfx: { 0: 'tick' }, keys: [[4, folded({ x: -2, spin: 1.1, h: 5.4, nod: -8 })], [5, folded({ x: -1, spin: 1.6, h: 6.4 })], [4, { h: 9 }]] },
  hurt: { keys: [[4, { x: -1, h: 13, nod: -20, lean: 4, jw: 1, spin: 0.6, f: (i, s) => [REST[i] * 0.9, i === 0 ? -10 : i === 1 && s > 0 ? -5 : 0] }], [6, { h: 9, nod: 5, spin: 0.9, jw: 0.4 }]] },
  jump: { keys: [[4, { h: 7, f: sh(0, 0, 1.1) }], [6, { h: 14, nod: -16, f: sh(-3, 0, 0.72), spin: 0.4 }], [6, { h: 13, nod: 6, f: (i) => [REST[i], [-6, -3, -3, -5][i]], spin: 0.8 }]] },
  land: { sfx: { 0: 'tick' }, keys: [[4, { h: 6.4, nod: 4, f: sh(0, 0, 1.14) }], [6, { h: 9.6 }]] },
  // it goes over on its back, the legs draw in, and the wheel runs down
  death: { ev: { 1: 'burst' }, sfx: { 0: 'clang', 3: 'thud' }, keys: [[5, { h: 14, nod: -34, lean: 0, jw: 1, spin: 1, f: (i) => [REST[i] * 0.8, i < 2 ? -13 + i * 4 : 0] }], [5, { h: 15, nod: -96, lean: 0, jw: 1, spin: 2, lit: 1, bend: -0.2, f: (i, s) => [[14, 16, 2, -8][i], [-26, -14, -3, -2][i]] }], [4, { lies: 1, h: 8, nod: -172, lean: -8, jw: 0.6, dead: 1, spin: 2.6, bend: -0.6, f: (i, s) => [[-13, -5, 7, 14][i], [-19, -25, -25, -18][i]] }], [6, { lies: 1, h: 6.8, nod: -178, lean: -10, jw: 0.3, dead: 1, spin: 2.9, bend: -0.5, l1: 11, f: (i, s) => [[-8, -3, 4, 8][i], [-19, -22, -22, -19][i], s * 3 * s] }], [40, { lies: 1, h: 6.6, nod: -180, lean: -10, jw: 0.2, dead: 1, spin: 3, bend: -0.4, l1: 11, f: (i, s) => [[-6, -2, 3, 6][i], [-17, -20, -20, -17][i], s * 2 * s] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
