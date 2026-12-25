// The Blowfly, remade: what comes out of a carrion grub. Fat, bottle green, bristled; two great red eyes with hardly a face between them, a sponge of a mouth on a stalk, clear wings held back
// over a banded belly that shines, and legs that hang when it flies and are never done rubbing when it does not.
import { fire, stage, egg, bar, ball, join, slab, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul, limb } from '../small/_small.mjs';
const { FOES_BEASTS: FB, HERO, PHOBOS: P0 } = PAL, FL = [FB.fly[0], FB.fly[1], FB.fly[2], FB.fly[3], FB.beetle[4], FB.beetle[5], FB.beetle[6]], EY = P0.blood, LG = FB.sting, GL = FB.wingGlass, BI = FB.bile, BR = FB.boar, LN = FB.wolf, K0 = INK, RM = [LN, FL, EY, LG, GL, BI, BR];
export const K = { w: 9, h: 20, back: -90, low: 60 };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// a clear wing on a body's frame T: root, side (1 near), lift (degrees over level), sw swept back, hang: how far its hem is let down; P its outline [u out, v back], V its veins; cols dark to light
export const pane = (c, T, { root, s, lift, sw = 0, hang = 0, P, V, len, cols = GL, id, far = s < 0, ramps }) => {
  const a = lift / 57.3, w = sw / 57.3, u0 = [0, -S(a), s * Math.cos(a)], v0 = [-1, 0, 0], u = u0.map((q, i) => q * Math.cos(w) + v0[i] * S(w)), v1 = v0.map((q, i) => q * Math.cos(w) - u0[i] * S(w)), n1 = cross(u, v1), t = hang / 57.3, g = n1[1] < 0 ? -1 : 1, v = v1.map((q, i) => q * Math.cos(t) + n1[i] * g * S(t)), n = cross(u, v), M = mul(T.M, [0, 1, 2].map((i) => [u[i], v[i], n[i]])), vein = V.map(([p, q]) => bar([...p, 0], [...q, 0], 0.1));
  return c.body({ f: slab(P, 0.75, 0.6), at: T.p(root), M, mid: [len / 2, 1.4, 0], r: len * 0.62 + 2, R: cols, d: 0, id, ghost: 1, ramps, tone: ({ x, y }) => { let d = 9; for (const f of vein) d = Math.min(d, f(x, y, 0)); return { c: cols[clamp((d < 0.42 ? 1 : x > len * 0.72 ? 4 : 3) - (far ? 1 : 0), 0, 4)] }; } });
};
const WP = [[-0.6, -0.8], [5, -2.2], [11, -2.4], [15, -1], [16, 1.4], [14, 4.2], [9.6, 5.8], [4.6, 5], [0.4, 2.2]], WV = [[[0, -0.4], [14, -0.4]], [[1, 0.6], [12.6, 3]], [[7.4, -1.6], [8.6, 5]]];
// p: h its middle over the floor; pt pitch (nose down over 0); hd [turn, nod]; wg [near, far] lift, sw swept back, hang; lg how its legs are: 'hang' | 'up' | 'fore' | 'rub' | 'face' | 'splay' | 'curl', lp their phase; bl belly 1 (swells); mo its mouth let down 0..1; ey 0 dull; glob what hangs from its mouth; drip
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 30, T = frame3([p.x || 0, -(p.h ?? 12), 0], [yaw, p.pt ?? 0, p.roll || 0]), bl = p.bl ?? 1, wa = p.wg || [40, 52], wing = (s, id) => pane(c, T, { root: [1, -4, s * 2.6], s, lift: s > 0 ? wa[0] : wa[1], sw: p.sw ?? 34, hang: p.hang ?? 16, P: WP, V: WV, len: 16, id, ramps: RM });
  if (!p.nw) wing(-1, 1);
  // legs: three a side, a thigh, a shin, a hook
  const L0 = { hang: [[-9.6, 9.8, 1.4], [-2.4, 12.6, 2.2], [5, 11.6, 2]], up: [[-4.6, 7.4, 3], [0, 8.4, 3.4], [4.4, 8.4, 3]], fore: [[-7, 9, 2], [-1, 12, 2.6], [17, 13, 3]], rub: [[-9.6, 9.4, 1.4], [-0.6, 12.6, 2.2], [9.4, 8, 0.4]], face: [[-8, 9.6, 1.6], [-1, 11.6, 2.4], [11.6, 0.2, 1.4]], splay: [[-11, 8, 4], [-6, 11.4, 5], [0.6, 12.4, 4]], flung: [[-12, 6, 2], [-10.6, 9.6, 3], [-8, 12, 3]], curl: [[-1.4, 7.6, 1], [0.6, 8.2, 1.2], [3, 7.4, 1]] }[p.lg || 'hang'], ph = p.lp || 0;
  const legs = (s) => L0.forEach(([x, y, z], i) => { if (i === 2 && p.lg === 'face') return; const F9 = i === 2 && p.lg === 'fore'; const r = i === 2 && (p.lg === 'rub' || p.lg === 'face') ? S(ph + (s > 0 ? 0 : Math.PI)) * 1.3 : S(ph + i * 1.3) * 0.7, A = T.p([[-2.2, 0.8, 3.4][i], 3.6, s * 2.4]), B = T.p([x + r + (s < 0 ? (F9 ? -3 : p.lies ? 0 : 2.4) : 0), y + (s < 0 ? (F9 ? 4.4 : -0.6) : 0), s * z]); limb(c, A, B, F9 ? [8.4, 9] : [5.4, 6], go(T.M, F9 ? [0, 1, 0] : [[-1, -0.3, 1][i], p.lg === 'curl' ? 0.6 : -0.5, s * 0.6]), [0.95, 0.75, 0.55], { more: F9 ? ({ J, B: b }) => [-1, 1].map((k) => bar(b, [b[0] + 2, b[1] + k * 1.5 - 0.4, b[2]], 0.5, 0.3)) : undefined, grow: 2, R: LN, d: s < 0 ? -1 : 1, lo: 1, cap: s < 0 ? 2 : 5, gap: 9, th: STUFF.wet, id: 30 + i + (s < 0 ? 5 : 0), ramps: RM }); });
  legs(-1);
  // the belly: banded, wet with light
  { const b = T.on([0, p.bp ?? 10, 0], [-3.4, 0.4, 0]); c.body({ f: join(1, egg([-5.4, 0.6 + (bl - 1) * 1.6, 0], [7.4 * (0.6 + bl * 0.4), 5.6 * bl, 5.6 * bl]), egg([-1, 0, 0], [3, 4, 4])), at: b.at, M: b.M, mid: [-5, 0.6, 0], r: 10 * bl, R: FL, d: 1, lo: 1, th: STUFF.wet, id: 3, ramps: RM, tone: ({ x, y }) => { const k = ((x + y * 0.16 + 40) % 3.5); return k < 0.8 ? -2 : k > 2.7 ? 1 : 0; } }); if (bl > 1.15) c.dot(c.body({ f: egg([-5.4, 3.4 * bl, 0], [4, 2, 3]), at: b.at, M: b.M, mid: [-5.4, 3.4 * bl, 0], r: 4.6, R: BI, d: 0, lo: 1, cap: 4, th: STUFF.wet, id: 3, ramps: RM }), [-6, 4, 3], [], 1); }
  // the breast, bristled
  c.body({ f: join(0.4, egg([0.6, 0, 0], [4.9, 4.9, 4.7]), ...[[-1.8, -4.2], [0.6, -4.8], [3, -4.2]].map(([x, y]) => bar([x, y, 1.4], [x - 1.7, y - 2.2, 1.9], 0.4, 0.2))), at: T.at, M: T.M, mid: [0.4, -0.6, 0], r: 7, R: FL, d: 0, lo: 1, th: STUFF.wet, id: 4, ramps: RM, tone: ({ y, z }) => (y < -1 && Math.abs(Math.abs(z) - 1.5) < 0.5 ? -2 : 0) });
  // the head: two eyes, and a sponge on a stalk
  const hd = p.hd || [0, 0], H = T.on([hd[0], hd[1], 0], [5.6, -0.8, 0]), mo = p.mo ?? 0.2;
  { const a = H.p([3, 2.4, 0]), b = go(turn3([yaw]), [1.6 + (p.mx || 0), 1.4 + mo * 5.4, 0], a), o = b.map((v, i) => (i === 1 && p.lies ? Math.min(v, -1.4) : v)); c.body({ f: join(0.3, bar(a, o, 1, 0.75), egg([o[0], o[1] + 0.6, o[2]], [1.9, 1.15, 1.7])), at: [0, 0, 0], mid: a, r: 10, R: BR, d: 1, lo: 1, th: STUFF.wet, id: 6, ramps: RM }); if (p.glob) c.body({ f: join(0.6, egg([0, p.glob * 0.9, 0], [p.glob * 0.8, p.glob, p.glob * 0.8]), egg([0, 0, 0], [0.9, 1, 0.9])), at: [o[0], o[1] + 1.4, o[2] + 1], mid: [0, p.glob * 0.8, 0], r: p.glob * 1.4 + 1.4, R: BI, d: 1, lo: 2, th: STUFF.wet, id: 9, gap: 9, ramps: RM }); }
  c.body({ f: join(0.8, egg([2.4, 0.4, 0], [3.2, 3.4, 3]), bar([4.6, -1.4, 0.7], [7, -2.4, 1.2], 0.45, 0.3)), at: H.at, M: H.M, mid: [2.6, 0, 0], r: 5.6, R: FL, d: 1, lo: 1, th: STUFF.wet, id: 7, ramps: RM });
  const E9 = p.ey === 0 ? -2 : 0; for (const s of [-1, 1]) { const b = c.body({ f: egg([2.8, -0.5, s * 2.6], [3.5, 3.9, 2.4]), at: H.at, M: H.M, mid: [2.8, -0.5, s * 2.6], r: 4.6, R: EY, d: 1 + E9, lo: 1, cap: EY.length - 1, th: STUFF.wet, id: 10 + (s > 0 ? 1 : 0), gap: 3, ramps: RM, tone: ({ x, y }) => ((Math.round(x * 1.1) + Math.round(y * 1.1)) & 1 ? 0 : -1) }); if (s > 0 && E9 === 0) c.dot(b, [3.4, -2.2, 4.6], [[0, 0, GL[4]], [1, 0, EY[EY.length - 1]]], 5, [11]); }
  legs(1);
  // its forelegs, before its eyes: x crossed over them; or one, wiping
  if (p.lg === 'face') for (const [i, [A, J, B]] of (p.xx ? [[[3, 4.4], [14.4, 6], [5, -5.6]], [[1, 5], [3, 4], [13.6, -5]]] : [[[3, 4.4], [14, 6.4], [S(ph) > 0 ? 6.4 : 11, S(ph) > 0 ? -4 : 0]]]).entries()) { const P = [A, J, B].map(([x, y], n) => T.p([x + (n ? 4 : 0), y, 6.6 + (n ? 1.6 : 0) + i])); c.body({ f: join(0.3, bar(P[0], P[1], 1, 0.9), bar(P[1], P[2], 1, 0.7)), at: [0, 0, 0], mid: P[1], r: 16, R: LN, d: 2, lo: 3, th: STUFF.wet, id: 45 + i, ramps: RM }); }
  if (!p.nw) wing(1, 20);
  const { box: q } = c.bake(); return { lies: p.lies, body: p.body || [(p.x || 0) - 10, Math.max(q[1], -(p.h ?? 12) - 9), 21, 19], keep: (k) => k === GL[4] };
  void K0; void lerp; void ball; void HERO;
};
// its wings beat too fast to follow: up, and down, two ticks each
const buzz = (i, o = {}) => ({ h: 12 + [0, 1, 1, 0, -1, -1][i % 6], pt: 2, wg: i & 1 ? [6, 12] : [64, 74], sw: i & 1 ? 48 : 26, lp: i, ...o });
const DOWN = (i, o = {}) => buzz(i, { pt: -12, hd: [0, 30], bl: 1.1, mo: 0.8, lg: 'up', bp: 24, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, buzz(i, { lg: 'rub' })]) },
  walk: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [2, buzz(i, { pt: 16, bp: -4 })]) },
  // it rears in the air, every leg out before it, and its eyes on him; and comes down on him so
  attack: { tell: [1, 'glint', 24, [9, -16]], sfx: { 0: 'hiss' }, keys: [[4, buzz(1, { pt: -16, lg: 'splay' })], ...[0, 1, 2, 3, 4, 5].map((i) => [4, buzz(i, { h: 14, pt: -38 - (i & 1) * 3, hd: [0, 24], lg: 'fore', bp: -10, wg: i & 1 ? [30, 38] : [80, 88], sw: i & 1 ? 30 : 6 })])] },
  dive: { loop: true, sfx: {}, hit: { 0: [-6, -20, 20, 18], 1: [-6, -20, 20, 18] }, keys: [0, 1].map((i) => [2, { h: 11, pt: 26, hd: [0, -8], lg: 'fore', lp: i, bp: -8, wg: i ? [20, 28] : [44, 52], sw: 60 }]) },
  skid: { sfx: {}, keys: [0, 1, 2].map((i) => [5, buzz(i, { h: 13, pt: -30 + i * 10, lg: 'splay' })]) },
  // new: it hangs over him, its belly swelling and its mouth coming down on its stalk, with something on the end of it
  retch: { tell: [1, 'heavy', 36, [6, 0]], sfx: { 0: 'hiss', 1: 'groan', 7: 'squelch' }, ev: { 7: 'gob' }, pt: { 7: [7, 1] }, keys: [[4, DOWN(0, { bl: 1 })], ...[0, 1, 2, 3, 4, 5].map((i) => [6, DOWN(i, { h: 14 + (i & 1), bl: 1.12 + i * 0.05, glob: 0.9 + i * 0.32, hd: [0, 34 + (i & 1) * 5], pt: -14 - i })]), [5, DOWN(1, { h: 15, bl: 0.9, mo: 1, pt: -20, hd: [0, 40] })], [7, DOWN(0, { h: 14, bl: 0.88, mo: 0.6, pt: -6, hd: [0, 20] })]] },
  // what it had is gone: it hangs low, and wipes its mouth
  spent: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [5, buzz(i, { h: 9 + (i & 1), pt: -14, bl: 0.84, lg: 'face', lp: i * 1.6, hd: [0, 26], ey: 0, mo: 0.4, bp: 26, wg: i & 1 ? [-8, 4] : [36, 44] })]) },
  guard: { sfx: { 0: 'tick' }, keys: [[3, buzz(0, { lg: 'face' })], ...[0, 1].map((i) => [13, { h: 11 - i, pt: -26, hd: [0, 36], lg: 'face', xx: 1, lp: i, wg: [14, 20], sw: 76, hang: 40, bp: 26 }]), [4, buzz(1, { lg: 'rub' })]] },
  jolt: { sfx: { 0: 'tick' }, keys: [[4, { x: -4, h: 13, pt: -44, hd: [0, 46], lg: 'face', xx: 1, lp: 1.5, wg: [20, 26], sw: 70, hang: 40, bp: 10 }], [5, buzz(1, { x: -2, pt: -20, lg: 'splay' })], [3, buzz(0)]] },
  hurt: { sfx: { 0: 'squelch' }, keys: [[4, { x: -3, h: 14, pt: -48, hd: [20, -20], lg: 'flung', wg: [84, -20], sw: 10, mo: 0.9, bp: 30, ey: 0 }], [6, buzz(1, { x: -1, h: 12, pt: 18, lg: 'hang' })]] },
  // over on its back; and the legs shut, one side after the other
  death: { sfx: { 0: 'hiss', 2: 'squelch' }, keys: [[4, { h: 14, pt: -52, hd: [10, -10], lg: 'flung', wg: [86, -14], sw: 8, ey: 0 }], [5, { h: 12, pt: 62, roll: 40, hd: [0, 10], lg: 'splay', wg: [60, 40], sw: 40, ey: 0 }],
    ...[['splay', 0], ['up', 1], ['curl', 0], ['curl', 0.4]].map(([lg, lp], i) => [[5, 6, 7, 36][i], { lies: 1, h: 5.6, pt: 4, roll: 164, hd: [0, 6], lg, lp, wg: [-4, 8], sw: 20 + i * 4, hang: 8, ey: 0, bl: i > 1 ? 0.94 : 1.04, mo: 0.5 }])] },
};
const SHOTS = { gob: [3, (st, i) => { const c = clay(st); c.body({ f: join(0.8, egg([0, 0, 0], [2.6 + (i === 1 ? 0.5 : 0), 3.4 - (i === 1 ? 0.6 : 0), 2.6]), egg([[0.4, -0.4, 0][i], -3.6, 0], [1, 1.6, 1])), at: [0, 0, 0], mid: [0, -1, 0], r: 6, R: BI, d: 1, lo: 1, th: STUFF.wet, id: 1, ramps: RM }); c.bake(); }],
  pool: [4, (st, i) => { const c = clay(st), k = [1, 1, 0.8, 0.5][i], b = [[-6, 1.4], [0, 2.1], [5, 1.5]]; c.body({ f: join(0.6, ...b.map(([x, r], n) => egg([x * k, 0, 0], [r * 2.4 * k, r * k * (n === i % 3 ? 1.3 : 0.9), 2]))), at: [0, -0.6, 0], mid: [0, 0, 0], r: 13, R: BI, d: 0, lo: 1, th: STUFF.wet, id: 1, ramps: RM }); c.bake(); const o = st.P([0, 0]).map(Math.round), k2 = [1, 1, 0.8, 0.4][i]; fire(st.frame.img, [[-6, [5, 7, 4][i % 3], -0.1], [0, [7, 5, 6.4][i % 3], 0.14], [5.4, [4.4, 6, 5][i % 3], -0.12]].map(([x, l, ln], n) => [o[0] + x * k, o[1] - 1.6, ln, l * k2 + 1, 1.9, i * 2 + n]), PAL.ENV.flame.slice(1), { hot: 1.3 }); }] };
const shot = (n, [m, fn]) => Array.from({ length: m }, (_, i) => { const st = stage({ w: 30, h: 20, ox: 15 }, { name: n, j: i }); fn(st, i); const L = st.frame.img, o = st.P([0, 0]).map(Math.round); L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: Object.fromEntries(Object.entries(SHOTS).map(([n, q]) => [n, shot(n, q)])) });
