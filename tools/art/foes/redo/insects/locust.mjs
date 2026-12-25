// The Plague Locust, remade: as long as his hand; a horse's long face with a dark eye, a saddle on its neck, wing-cases like dead leaves, clear wings under them, and two great hind legs, barred,
// that it carries folded like a pair of shears. It comes in a cloud.
import { egg, bar, join, slab, clay, STUFF, PAL, INK, bakeTable, casts, S, frame3, go, limb } from '../small/_small.mjs';
import { pane } from './blowfly.mjs';
const { FOES_BEASTS: FB, HERO } = PAL, G = FB.bile, LG = FB.scorp, CS = FB.moth, GL = FB.wingGlass, RD = FB.petal, K0 = INK, RM = [G, LG, CS, GL, RD];
export const K = { w: 6, h: 12, back: -90, low: 60 };
const WP = [[-0.4, -0.6], [5, -1.8], [11, -1.7], [14, -0.4], [14.4, 1.4], [11.6, 4.6], [6.6, 6], [2, 4]], WV = [[[0, -0.2], [13, -0.2]], [[0.6, 0.4], [12, 2.8]], [[0.6, 0.6], [8, 5]]];
// p: h its middle over the floor, pt pitch, hd nod; wg [near, far] the clear wings' lift, sw; cs the cases' lift (0 shut along its back); hl the hind legs: [knee-foot target x, y] from the body, foot: on the floor; lg small legs; ant; ey
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 26, T = frame3([p.x || 0, -(p.h ?? 8), 0], [yaw, p.pt ?? 0, p.roll || 0]), cs = p.cs ?? 0, fly = !!p.wg;
  const wing = (s, id) => fly && pane(c, T, { root: [1.4, -2, s * 1.6], s, lift: s > 0 ? p.wg[0] : p.wg[1], sw: p.sw ?? 24, hang: 14, P: WP, V: WV, len: 14, id, ramps: RM });
  const kase = (s, id) => { const q = T.on([s * -cs * 0.5, cs * 0.34, 0], [2.4, -2.2, s * 1.7]); c.body({ f: slab([[0.6, -0.8], [-4, -1.5], [-12, -1.2], [-14.4, 0.2], [-11, 1.4], [-3, 1.7], [0.4, 1]], 0.8, 0.7), at: q.at, M: q.M, mid: [-7, 0, 0], r: 8.6, R: CS, d: s < 0 ? -1 : 0, lo: 1, cap: 4, id, ramps: RM, tone: ({ x, y }) => (S(x * 1.5 + y * 2.4) > 0.55 ? -1 : 0) }); };
  const hind = (s, id) => { if (s < 0 && !p.foot && !p.lies && !p.both) return null; const [hx, hy] = p.hl || [-2, 6.6], A = T.p([-0.6, 1, s * 2]), B = p.foot ? go(frame3([0, 0, 0], [yaw]).M, [hx + (s < 0 ? 2.4 : 0), 0, s * 3.6], [p.x || 0, -0.6, 0]) : T.p([hx, hy, s * 3]), q = limb(c, A, B, [10.4, 11], go(p.foot ? frame3([0, 0, 0], [yaw]).M : T.M, p.kn || [-0.4, -1, s * 0.3]), [1.75, 0.8, 0.55], { R: LG, d: s < 0 ? 0 : 1, lo: 1, th: STUFF.wet, id, ramps: RM, more: ({ J, B: b }) => [bar(b, [b[0] + 2, b[1] + (p.foot ? 0.2 : 0.8), b[2]], 0.5, 0.3), bar(J, J, 1.1)], tone: ({ x, y }) => (S((x + y) * 1.7) > 0.72 ? -2 : 0) }); return q; };
  const small = (s) => (s > 0 || p.foot || p.lies) && [1, 3.8].forEach((x, i) => { const A = T.p([x, 1.6, s * 1.4]), B = p.foot && !p.tuck ? go(frame3([0, 0, 0], [yaw]).M, [x + 0.8 + i * 2, 0, s * 2.6], [p.x || 0, -0.4, 0]) : T.p([x - 2.6 - i * 0.6, 4.2, s * 1.8]); limb(c, A, B, [2.8, 3.4], go(T.M, [i ? 1 : -1, -0.4, s]), [0.6, 0.5, 0.4], { R: LG, d: s < 0 ? -1 : 1, lo: s < 0 ? 0 : 1, id: 30 + i + (s < 0 ? 4 : 0), gap: 0, ramps: RM }); });
  wing(-1, 1); if (cs) kase(-1, 2); hind(-1, 3); small(-1);
  // the long belly in rings, and the saddle over its neck
  c.body({ f: join(0.6, bar([-2, 0.2, 0], [-16.4, 0.7 + (p.tb || 0), 0], 2.5, 1.2), egg([1.6, 0, 0], [3.8, 2.7, 2.5])), at: T.at, M: T.M, mid: [-7, 0.4, 0], r: 13, R: G, d: 1, lo: 1, th: STUFF.wet, id: 5, ramps: RM, tone: ({ x, y }) => (x < -2.6 && ((-x + 0.4) % 3) < 0.8 ? -2 : y > 1.3 ? -1 : 0) });
  if (!cs) kase(-1, 2); kase(1, 7);
  c.body({ f: join(0.4, egg([2.6, -0.9, 0], [2.9, 2.5, 2.7]), egg([1, -1.9, 0], [2.6, 1.2, 1.8])), at: T.at, M: T.M, mid: [2, -1, 0], r: 4.6, R: G, d: 1, lo: 2, th: STUFF.wet, id: 8, ramps: RM, tone: ({ x }) => (x < 0.2 ? -1 : 0) });
  // the head: long, straight down in front
  const H = T.on([0, p.hd || 0, 0], [5, -1.2, 0]), h = c.body({ f: join(0.7, egg([1.4, -0.6, 0], [2.7, 2.7, 2.4]), egg([2, 2.5, 0], [1.8, 2.7, 1.8])), at: H.at, M: H.M, mid: [1.6, 0.8, 0], r: 5.6, R: G, d: 1, lo: 2, th: STUFF.wet, id: 9, ramps: RM, tone: ({ x, y }) => (y > 3.4 ? { R: LG, d: 0 } : 0) });
  c.dot(h, [1.6, -0.9, 2.4], p.ey === 0 ? [[0, 0, LG[1]], [1, 0, LG[1]], [-1, 0, LG[1]]] : [...((p.ant ?? 0) > 0.6 && !p.foot ? [] : [[0, -2, K0], [0, 1, K0]]), [0, -1, p.ey ? RD[4] : GL[4]], [1, -1, K0], [0, 0, p.ey ? RD[3] : K0], [1, 0, K0], [-1, 0, K0], [-1, -1, K0]], 5, [9]);
  { const a = p.ant ?? 0, m = H.p([2, -2.2, 0.8]), e = H.p([6.6 - a * 5, -5.4 - Math.abs(a) * 1.6, 1.4]), k = H.p([4.2 - a * 3, -4.8, 1]); c.body({ f: join(0, bar(m, k, 0.45, 0.4), bar(k, e, 0.4, 0.35)), at: [0, 0, 0], mid: k, r: 6, R: LG, d: 2, lo: 2, id: 12, gap: 0, ramps: RM }); }
  small(1); hind(1, 14); wing(1, 20);
  const { box: q } = c.bake(); return { lies: p.lies, body: p.body || [(p.x || 0) - 8, Math.max(q[1], -(p.h ?? 8) - 6), 17, 13], keep: (k) => k === RD[4] || k === GL[4] };
  void HERO;
};
const air = (i, o = {}) => ({ h: 9 + (i & 1), pt: -4, wg: i & 1 ? [4, 12] : [66, 76], sw: i & 1 ? 34 : 10, cs: 120, hl: [-11.4, 4], ...o });
const sit = (o = {}) => ({ foot: 1, h: 6, pt: -6, hl: [-7, 0], ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [2, air(i)]) }, walk: { loop: true, keys: [0, 1, 2, 3].map((i) => [2, air(i, { pt: 6 })]) },
  // it hangs there and draws its shears up; and goes
  attack: { tell: [0, 'glint', 22, [8, -8]], sfx: { 0: 'tick' }, keys: [0, 1, 2, 3, 4, 5, 6].map((i) => [i ? 3 : 4, air(i, { h: 11, pt: i ? 34 : 14, hl: [-3, 6], hd: i ? -30 : -10, ey: 1, ant: 1, cs: i ? 100 : 130, wg: i & 1 ? [48, 58] : [84, 92], sw: i & 1 ? 14 : 0 })]) },
  dart: { loop: true, sfx: {}, hit: { 0: [-2, -12, 11, 11], 1: [-2, -12, 11, 11] }, keys: [0, 1].map((i) => [2, { h: 7, pt: 4, hl: [-17, 2.6], tuck: 1, wg: i ? [16, 24] : [40, 50], sw: 52, cs: 34, ant: 0.75, hd: -10 }]) },
  // new: down onto the floor; it draws its hind legs right up, sinks between them, and shakes; and springs
  crouch: { tell: [1, 'glint', 34, [7, -9]], sfx: { 0: 'step', 1: 'tick' }, keys: [[4, sit({ h: 7.4 })], ...[0, 1, 2, 3, 4, 5].map((i) => [i === 5 ? 9 : 5, sit({ x: -(i & 1) * 0.8 - 1, h: 4.4 + (i & 1) * 0.5, pt: 0, hl: [-5 + (i & 1) * 0.8, 0], kn: [-0.2, -1, 0.2], hd: -16, ey: 1, ant: 1.3 + (i & 1) * 0.2 })])] },
  spring: { loop: true, sfx: {}, hit: { 0: [-3, -14, 12, 12], 1: [-3, -14, 12, 12] }, keys: [0, 1].map((i) => [3, { h: 8, pt: -14, hl: [-16, 6], tuck: 1, wg: i ? [10, 18] : [30, 40], sw: 44, cs: 24, ant: 0.75 }]) },
  // it has come down all anyhow
  spent: { sfx: { 0: 'step' }, keys: [[5, { foot: 1, h: 4, pt: 10, hl: [-17, 0], ey: 0, ant: -0.4, cs: 60, both: 1 }], ...[0, 1, 2].map((i) => [10, { foot: 1, h: 3.4 + (i & 1) * 0.5, pt: 3 - (i & 1) * 3, hl: [-17.4, 0], ey: 0, ant: -0.6 + (i & 1) * 0.4, hd: 16, cs: 30 + 16 * (i & 1) }]), [5, sit()]] },
  // it shuts everything and drops out of the way of it
  guard: { sfx: { 0: 'tick' }, keys: [[3, air(0, { hl: [-9, 3], tuck: 1 })], [8, { h: 7, pt: 40, hl: [-14, 1.6], tuck: 1, hd: 26, ant: 1.6, ey: 0 }], [6, { h: 6.6, pt: 46, hl: [-14, 1.6], tuck: 1, hd: 30, ant: 1.6, ey: 0 }], [4, air(1)]] },
  jolt: { sfx: { 0: 'tick' }, keys: [[4, { x: -3, h: 8, pt: 70, hl: [-14, 1.6], tuck: 1, hd: 30, ant: 1.6, ey: 0 }], [4, air(0, { x: -1, pt: -16 })], [3, air(1)]] },
  hurt: { sfx: { 0: 'squelch' }, keys: [[4, { x: -2, h: 10, pt: 16, both: 1, hl: [-14, 9], wg: [70, 58], sw: 6, cs: 150, ey: 0, ant: -0.6, hd: -26 }], [5, air(1, { pt: 14 })]] },
  death: { sfx: { 0: 'tick', 2: 'squelch' }, keys: [[4, { h: 11, pt: 14, both: 1, hl: [-14, 9], wg: [84, 70], sw: 6, cs: 160, ey: 0, hd: -30 }], [4, { h: 9, pt: 40, hl: [-16, 6], wg: [70, 40], cs: 120, ey: 0 }], ...[0, 1, 2].map((i) => [[5, 7, 34][i], { lies: 1, h: 3.4, pt: 2, roll: [70, 84, 88][i], hl: [[-6, 5], [-3, 4], [-1.6, 3.4]][i], tuck: i > 0, cs: [40, 20, 14][i], ey: 0, ant: -0.4 }])] },
};
export const bakeKind = (only) => bakeTable(K, paint, casts(TABLE), only);
