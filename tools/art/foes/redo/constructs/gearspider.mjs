// The Gear Spider, remade: a watchmaker's vermin. A great toothed wheel stands up for its abdomen, driven by a small one; a brass box of a
// body slung low before it, ruby lenses, a pair of calipers for jaws, and eight thin jointed legs that arch up over it and end in steel pins.
import { clay, egg, ball, bar, box, lathe3, join, cut, pair, STUFF, PAL, INK, bakeTable, S, TAU, lerp, clamp, frame3, limb, stride, at3, turn3, go, mul } from '../small/_small.mjs';
const G = PAL.FOES_GARRISON, { ENV, FOES_BEASTS: B, FOES_ELEMENTS: E } = PAL, BR = G.brass, CO = G.copper, IR = G.steel, GD = ENV.gold, RY = E.hellfire;
export const K = { w: 10, h: 20, back: -90 };
// a wheel in its own upright plane: n teeth on a rim of radius r, a hub, spokes with air between them
const wheel = (r, n, h) => { const T = []; for (let i = 0; i < n; i++) { const a = (i / n) * TAU; T.push(box([Math.cos(a) * (r + 0.5), S(a) * (r + 0.5), 0], [1.2, 1.05, h], 0.2, [0, (a * 180) / Math.PI, 0])); } return join(0.1, (x, y, z) => Math.max(Math.hypot(x, y) - r, Math.abs(z) - h) - 0.05, ...T); };
const BIG = wheel(7.6, 12, 1.5), SMALL = wheel(3, 7, 1.1);
const spokes = (r, n) => ({ x, y, z }) => { const d = Math.hypot(x, y), a = Math.atan2(y, x); if (d > r + 0.1) return 1; if (d > r - 1.9) return 0; if (d < r * 0.3) return { R: GD, d: 1 }; if (d < r * 0.42) return -2; return (((a / TAU) * n + 20) % 1) < 0.36 ? 0 : { c: CO[0] }; };
const HX = [6.4, 3.8, 1.2, -1.4], REST = [29, 10, -10, -21], FAR = [-11, -7, 4, 5], SET = [2.4, 2.4, 2.4, 2.4];
// p: x, h body's height; nod nose up is under 0, lean, yaw; spin the wheel (rad); wh [x, y] where the wheel stands from the body; jw calipers open 0..1; f(i, s) -> [x, y, z?] each foot; lit the lenses 0..2; hd [turn, nod]; dead; l1, l2 the bones
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 20, MY = turn3([yaw]), h = p.h ?? 9.4, Y = at3(yaw, p.x || 0), at = Y([0, -h, 0]), T = frame3(at, [yaw, p.nod || 0, p.lean ?? 8]), lit = p.lit ?? 1, sp = ((p.spin || 0) * 180) / Math.PI;
  const leg = (i, s) => { const v = (p.f && p.f(i, s)) || [REST[i], 0], in0 = s > 0 && !i && !p.dead, A = T.p([HX[i], -1.4, in0 ? -0.4 : s * 2.6]), FT = Y([v[0] + (s < 0 ? (p.fo || FAR)[i] : 0), v[1] - 0.5, in0 ? 0.4 : s * (v[2] ?? 9)]), n = p.up && !i ? go(MY, [1, 0.3, in0 ? -0.1 : s * 0.3]) : in0 ? go(MY, [p.out ?? 0.3, p.bend ?? -1, -0.1]) : go(MY, [Math.sign(REST[i]) * (i === 1 && !p.fo ? 0.1 : p.out ?? 0.3), p.bend ?? -1, s * 0.3]), q = limb(c, A, FT, [p.l1 ?? 12, p.l2 ?? 20], n, [1.15, 0.95, 0.5], { R: s < 0 ? CO : BR, d: s < 0 ? (p.up && !i ? 0 : -2) : i === 1 || i === 2 ? -1 : 0, th: STUFF.metal, id: s < 0 ? 1 + i : 20 + i, grow: 1 });
    if (s > 0 && (i === 0 || i === 3)) c.body({ f: ball([0, 0, 0], 1.55), at: q.J, mid: [0, 0, 0], r: 2, R: GD, d: s < 0 ? -2 : 0, th: STUFF.metal, id: (s < 0 ? 1 : 20) + i });
    const u = q.B.map((a, k) => a - q.J[k]), l = Math.hypot(...u) || 1, w = u.map((a) => (a / l) * (p.up && !i ? -6.4 : -3)); c.body({ f: bar(w, [0, 0, 0], 0.95, 0.35), at: q.B, mid: w.map((a) => a / 2), r: 4.4, R: IR, d: p.up && !i ? 1 : s < 0 ? -2 : 0, th: STUFF.metal, id: (s < 0 ? 1 : 20) + i }); };
  const order = [1, 2, 0, 3];
  for (const i of order) if (i !== 1 && (i !== 2 || p.fo)) leg(i, -1);   // the middle pair on the far side stand behind its body
  const wh = p.wh || [-7.6, -4.4], W = T.on([0, sp, 0], [wh[0], wh[1], p.wz ?? 9]), front = wh[0] > 0;
  const big = () => { c.body({ f: BIG, at: W.at, M: W.M, mid: [0, 0, 0], r: 10.4, R: BR, th: STUFF.stone, id: 12, d: p.wd ?? 0, tone: spokes(7.6, 5) }); c.body({ f: join(0.3, ball([0, 0, 2], 1.6), bar([0, 0, -2], [0, 0, 1.6], 1.2)), at: W.at, M: W.M, mid: [0, 0, 1], r: 4, R: GD, d: 0, th: STUFF.metal, id: 13 }); };
  if (!front) big();
  // the box of works before it, and the small wheel that drives the great one
  c.body({ f: join(1, egg([3, -0.8, 0], [7.4, 4.6, 4.6]), box([-1.6, 0.4, 0], [4.6, 2.2, 2.8], 0.8), bar([8, -0.4, 0], [11, 0, 0], 2.5, 2)), at: T.at, M: T.M, mid: [2.4, 0, 0], r: 11, R: BR, th: STUFF.stone, ao: 0.4, id: 14, d: 1, ramps: [GD, CO], lo: 3, tone: ({ x, y, ny }) => (y > 2.4 ? { R: BR, d: -1, lo: 1 } : Math.abs(x - 3.6) < 0.5 || Math.abs(x - 8.2) < 0.45 ? { R: CO, d: -1, lo: 0 } : ny < -0.62 ? { R: GD, d: 1 } : 0) });
  { const Q = T.on([0, -sp * 2.4 + 12, 0], [-0.4, -2.6, 3.6]); c.body({ f: SMALL, at: Q.at, M: Q.M, mid: [0, 0, 0], r: 5, R: BR, th: STUFF.stone, id: 15, d: 0, tone: ({ x, y }) => (Math.hypot(x, y) < 1.1 ? { R: IR, d: 0 } : Math.hypot(x, y) < 2 ? -2 : 0) }); }
  // the head: ruby lenses, calipers
  const hd = p.hd || [0, 0], HF = T.on([hd[0], hd[1], 0], [12.2, 0.8, 0]), jw = p.jw || 0;
  for (const s of [-1, 1]) { const J = HF.on([s * 6, 14 + s * jw * 34, 0], [3, 1.4, s * 1.2]); c.body({ f: join(0.3, bar([0, 0, 0], [3.2, 0.2 + s * 0.5, s * 0.6], 0.95, 0.85), bar([3.2, 0.2 + s * 0.5, s * 0.6], [5.6, 1 - s * 0.3, 0], 0.85, 0.4)), at: J.at, M: J.M, mid: [3, 0.6, 0], r: 5, R: IR, d: s < 0 ? 0 : 1, th: STUFF.metal, id: s < 0 ? 10 : 17 }); }
  const b = c.body({ f: egg([0.6, -0.4, 0], [3.8, 3.4, 3.5]), at: HF.at, M: HF.M, mid: [0.6, 0, 0], r: 4.8, R: BR, th: STUFF.metal, id: 16, d: 0, tone: ({ x }) => (x < -1.2 ? -2 : 0) });
  for (const [x, y, z, w] of [[2.6, -1.4, 2.4, 2], [4.4, -1.4, -0.6, 2]]) c.dot(b, [x, y, z], p.dead || lit <= 0 ? [[0, 0, CO[0]], [1, 0, CO[0]]] : w > 1 ? [[0, 0, RY[lit > 1 ? 5 : 4]], [1, 0, RY[3]], [0, 1, RY[2]], [1, 1, RY[2]], [-1, 0, CO[0]], [0, -1, CO[0]], [1, -1, CO[0]]] : [[0, 0, RY[lit > 1 ? 4 : 3]]], 2);
  if (front) big();
  for (const i of order) leg(i, 1);
  const { box: bx } = c.bake(); return { body: p.body || [Math.max(bx[0], -15 + (p.x || 0)), Math.max(bx[1], -26), 30, Math.min(26, bx[3])], keep: (q) => RY.includes(q) };
};
const gait = (t, R = 5.94, L = 5) => (i, s) => { const q = stride(t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5 + i * 0.04, R, L, 0.55); return [REST[i] + q[0], q[1]]; };
const all = (g) => (i, s) => g(i, s), sh = (dx, y = 0, k = 1) => (i) => [REST[i] * k + dx, y];
const p2 = (o) => o.vee;
// the fore pair up in the air, the rest braced
const threat = (a, b, o = {}) => ({ nod: -26, h: 12.4, x: -1, lean: 12, f: (i, s) => (i === 0 ? [a[0] + (s < 0 ? (p2(o) ? 13 : -6) : 0), a[1] - (s < 0 ? 1 : 0), s * 6] : i === 1 ? [b[0], b[1]] : [REST[i] * 0.92 - 1, 0]), jw: 1, lit: 2, up: 1, fo: SET, ...o });
const folded = (o = {}) => ({ h: 7.4, x: -3, wh: [11.4, -2.4], wd: 1, wz: 11, f: (i, s) => [[25, 5, -8, -15][i], 0, 8], l1: 10, l2: 14.4, out: 0.6, jw: 0, hd: [0, 20], fo: SET, ...o });
const TABLE = {
  idle: { loop: true, keys: [[16, { spin: 0 }], [6, { spin: 0.18, h: 10.4, jw: 0.5 }], [14, { spin: 0.18, h: 10, jw: 0, hd: [16, 0] }], [6, { spin: 0.36, h: 10.6, f: (i, s) => (i === 0 && s > 0 ? [17, -5] : [REST[i], 0]) }], [10, { spin: 0.36, hd: [8, 0] }]] },
  walk: { loop: true, speed: 1.13, sfx: { 0: 'tick', 3: 'tick' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, { spin: i * 0.09, h: 11 + (i % 3 === 1 ? 0.7 : 0), f: gait(i / 6), nod: i % 3 === 1 ? 2 : -1 }]) },
  // it sinks on its springs, and goes
  leap: { tell: [0, 'glint', 12, [6, -16, 10, 8]], ev: { 2: 'jump' }, hit: { 3: [-6, -20, 24, 18], 4: [-6, -20, 24, 18] }, keys: [[6, { h: 6.6, nod: 6, x: -1, f: (i, s) => [i ? REST[i] * 1.12 : 22, 0], jw: 0.5, spin: 0 }], [7, { h: 4.6, nod: 15, x: -3, wh: [-7, -6.4], hd: [0, -14], f: (i, s) => [i ? REST[i] * 1.24 : 15, 0], jw: 1, lit: 2, spin: 0.3 }], [3, { h: 14.6, nod: -22, f: sh(-3, 0, 0.72), jw: 1, lit: 2, spin: 0.7 }], [13, { h: 13, nod: -14, f: (i) => [[13, 6, -5, -13][i], [-4, -1, -2, -3][i]], jw: 1, lit: 2, spin: 1.2 }], [17, { h: 13.6, nod: -20, f: (i) => [[33, 12, -8, -19][i], [-15, -4, -3, -7][i]], jw: 1, lit: 2, spin: 1.5 }], [5, { h: 6.4, nod: 6, f: sh(0, 0, 1.14), jw: 0.4, spin: 1.4 }], [7, { h: 9.6, spin: 1.5 }]] },
  // up on its hind legs with its fore pins over its head, all rubies; and down with both
  rear: { tell: [1, 'heavy', 28, [6, -40, 14, 12]], sfx: { 0: 'tick', 2: 'tick', 4: 'tick' }, keys: [[5, threat([17, -11], [12, 0], { nod: -10, h: 11, jw: 0.5, lit: 1 })], ...[0, 1, 2, 3].map((i) => [7, threat([3.6 - i * 0.6 + (i & 1), -33 - i], [15, -8 - (i & 1) * 2], { vee: 1, hd: [0, 24], nod: -26 - i * 2, spin: i * i * 0.25 })])] },
  stab: { hit: { 0: [6, -30, 28, 30], 1: [8, -14, 28, 14] }, sfx: { 0: 'swing', 1: 'clang' }, go: { 0: 2 }, keys: [[3, threat([29, -14], [17, -2], { nod: -6, x: 2, h: 11 })], [5, threat([33, 0], [18, 0], { nod: 14, x: 3, h: 8.6 })], [12, threat([33, 0], [18, 0], { nod: 16, x: 3, h: 8, lit: 1, jw: 0.3 })], [6, threat([28, -5], [14, 0], { nod: 6, x: 1, h: 9.4, lit: 1, jw: 0 })], [6, {}]] },
  // flat to the floor with its legs folded over it: only the wheel
  guard: { sfx: { 0: 'tick' }, keys: [[3, { h: 8, lean: 14 }], [3, folded({ wh: [1.6, -13], wz: 6, spin: 0.05, h: 8 })], [11, folded({ spin: 0.1 })], [11, folded({ spin: 0.3, h: 6 })], [3, folded({ wh: [1.6, -13], wz: 6, spin: 0.4, h: 8 })], [3, { h: 9 }]] },
  jolt: { sfx: { 0: 'tick' }, keys: [[4, folded({ x: -2, spin: 1.1, h: 5.4, nod: -8 })], [5, folded({ x: -1, spin: 1.6, h: 6.4 })], [3, folded({ wh: [1.6, -13], wz: 6, spin: 1.8, h: 8 })], [3, { h: 9 }]] },
  hurt: { keys: [[4, { x: -1, h: 13, nod: -20, lean: 4, jw: 1, spin: 0.6, f: (i, s) => [REST[i] * 0.9, i === 0 ? -10 : i === 1 && s > 0 ? -5 : 0] }], [6, { h: 9, nod: 5, spin: 0.9, jw: 0.4 }]] },
  jump: { keys: [[4, { h: 7, f: sh(0, 0, 1.1) }], [6, { h: 14, nod: -16, f: sh(-3, 0, 0.72), spin: 0.4 }], [6, { h: 13, nod: 6, f: (i) => [REST[i], [-6, -3, -3, -5][i]], spin: 0.8 }]] },
  land: { sfx: { 0: 'tick' }, keys: [[4, { h: 6.4, nod: 4, f: sh(0, 0, 1.14) }], [6, { h: 9.6 }]] },
  // it goes over on its back, the legs draw in, and the wheel runs down
  death: { ev: { 1: 'burst' }, sfx: { 0: 'clang', 3: 'thud' }, keys: [[5, { h: 14, nod: -34, lean: 0, jw: 1, spin: 1, fo: SET, f: (i) => [REST[i] * 0.8, i < 2 ? -13 + i * 4 : 0] }], [5, { h: 15, nod: -96, lean: 0, jw: 1, spin: 2, lit: 1, bend: -0.2, fo: SET, f: (i, s) => [[14, 16, 2, -8][i], [-26, -14, -3, -2][i]] }], [4, { lies: 1, h: 8, nod: -172, lean: -8, jw: 0.6, dead: 1, spin: 2.6, bend: -0.6, fo: SET, f: (i, s) => [[-13, -5, 7, 14][i], [-19, -25, -25, -18][i]] }], [6, { lies: 1, h: 6.8, nod: -178, lean: -10, jw: 0.3, dead: 1, spin: 2.9, bend: -0.5, fo: SET, l1: 11, f: (i, s) => [[-8, -3, 4, 8][i], [-19, -22, -22, -19][i], s * 3 * s] }], [40, { lies: 1, h: 6.6, nod: -180, lean: -10, jw: 0.2, dead: 1, spin: 3, bend: -0.4, fo: SET, l1: 11, f: (i, s) => [[-6, -2, 3, 6][i], [-17, -20, -20, -17][i], s * 2 * s] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
