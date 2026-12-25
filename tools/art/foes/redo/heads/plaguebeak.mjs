// The Plague Beak, remade: a plague doctor's mask with nobody in it, in the hat it was buried in. Wine-dark leather sewn in panels, red glass eyes in brass, a beak of old bone as long again as the
// head, bound to it with a strap; a tall hat with a wide brim; and what is left of the hood hanging in rags under it. It can swing itself round any way like the needle of a compass.
import { go, turn3, egg, bar, rope, join, both, cut, slab, clay, STUFF, PAL, INK, stage, bakeTable, casts, S, TAU, lerp, clamp, frame3 } from '../small/_small.mjs';
import { streaks } from '../small/_dead.mjs';
const { FOES_BEASTS: FB, FOES_DEAD: FD, HERO, PHOBOS: P0, ENV: E } = PAL, LT = FB.batFur, HT = FB.hound, BN = FB.quill, GO = E.gold, RD = FB.vamp, RG = FB.batSkin, K0 = INK, RM = [LT, HT, BN, GO, RD, RG];
export const K = { w: 7, h: 24, back: -90, low: 60, canvas: { w: 170, h: 150, ox: 80 } };
const hatForm = join(0.5, both(0.3, egg([0, 0, 0], [10.4, 10.4, 10.4]), slab([[-11, -0.9], [11, -0.9], [11, 0.7], [-11, 0.7]], 11)), (x, y, z) => { const r = Math.hypot(x, z), R = 5.6 + (y + 5) * -0.12; return Math.max(r - R, -y - 9.4, y - 0.4) * 0.95; });
const hatTone = ({ x, y, z, ny }) => (y < -1 && y > -3.2 ? { R: RD, d: -1 } : y > -1 && Math.hypot(x, z) > 9.4 && ny < 0 ? 1 : 0);
export const hat = (c, T, id = 40, d = 0) => c.body({ f: hatForm, at: T.at, M: T.M, mid: [0, -3, 0], r: 13.4, R: HT, d: 1 + d, lo: 1, th: STUFF.matte, id, ramps: RM, tone: hatTone });
// p: h its middle over the floor; pt the way it points (down over 0); yaw; roll; gape its beak 0..1; ey 0 dark 1 2 lit; w the rags' phase, rb how far they blow back; ht: undefined on its head | null none | [x, y (up), nod, lean]; hp the hat pulled down 0..1; lies
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 24, H = frame3([p.x || 0, -(p.h ?? 15), 0], [yaw, p.pt ?? 8, p.roll || 0]), g = p.gape || 0, up9 = 1;
  // rags of the hood, always down
  for (const [i, [x, y, z, l]] of [[-5.6, 4, -4, 9], [-6.6, 3, 1, 12], [-3, 6, 3.6, 10], [0.4, 6.6, 1, 7]].entries()) { const a = H.p([x, y, z]), b = p.rb ?? 0.3, w = S((p.w || 0) + i * 1.9) * 1.2, q = p.coil ? (() => { const u = [-Math.cos(p.a / 57.3), -S(p.a / 57.3)], n = [-u[1], u[0]], k = (i - 1.5) * 3.2; return [[0, 0, 0], [u[0] * 4 + n[0] * k * 0.6, u[1] * 4 + n[1] * k * 0.6, 0], [u[0] * 9 + n[0] * k + w * 0.5, u[1] * 9 + n[1] * k + w * 0.5, 0]]; })() : p.lies ? [[0, 0, 0], [-2 - i, Math.min(2, -a[1] - 1), 0], [-5 - i, -a[1] - 0.8, 0]] : [[0, 0, 0], [-l * 0.32 * b + w * 0.4, l * 0.5, 0], [-l * 0.9 * b + w, l * (1 - b * 0.3), 0]]; c.body({ f: rope(q, [2.5, 1.9, 0.35]), at: a, mid: [-2 * b, l * 0.5, 0], r: l * 0.7 + 3, R: RG, d: i % 2 ? 0 : -1, lo: 0, cap: 3, th: STUFF.matte, id: 1 + i, ramps: RM, tone: ({ x: X, y: Y }) => (S(X * 2.2 + i) > 0.7 && Y > 1 ? -1 : 0) }); }
  // the head: a sewn bag of leather
  c.body({ f: join(1.6, egg([-1, -0.6, 0], [7.6, 7.4, 6.8]), egg([2.8, 1.6, 0], [4.6, 4.6, 4.4])), at: H.at, M: H.M, mid: [0, 0, 0], r: 10, R: LT, d: 1, lo: 1, th: STUFF.matte, id: 10, ramps: RM, tone: ({ x, y, z }) => (Math.abs(x + 2.4 + y * 0.12) < 0.45 && z > 0 ? -2 : Math.abs(y - 4.2) < 0.45 && x < 2 ? -1 : x < -3 && ((y + 20) % 2.4) < 0.7 && Math.abs(x + 3.4) < 0.7 ? 1 : 0) });
  // the beak, two halves of it, and the band that holds it on
  const nib = (s) => { const q = H.on([0, s < 0 ? -g * 7 : g * 20, 0], [4.8, 1.8, 0]); c.body({ f: both(0.2, rope([[0, 0, 0], [6, 0.3, 0], [12, 1.6, 0], [17.4, 4.2, 0]], [3.7, 2.7, 1.6, 0.4]), (x, y) => Math.max(s * -(y - x * 0.08 - (x > 8 ? (x - 8) * 0.16 : 0)), p.snap ? x - 10 - S(y * 2.6 + 1) * 0.8 : -9)), at: q.at, M: q.M, mid: [8, 1, 0], r: 11.4, R: BN, d: s < 0 ? 0 : -1, lo: 1, cap: s < 0 ? 5 : 3, th: STUFF.bone, id: 11 + (s > 0 ? 1 : 0), ramps: RM, tone: ({ x, y, z }) => (s < 0 && y < -0.6 && Math.abs(((x + 1) % 4) - 2) < 0.4 && x < 11 && z > 0 ? -2 : x < 1 ? -1 : 0) }); };
  if (g > 0.15) { const q = H.on([0, g * 7, 0], [4.8, 1.8, 0]); c.body({ f: rope([[0, 0, 0], [8, 1, 0]], [2.4, 1]), at: q.at, M: q.M, mid: [4, 0, 0], r: 7, R: RD, d: -1, lo: 0, cap: 2, id: 13, ramps: RM }); }
  nib(1); nib(-1);
  { const q = H.on([0, 0, 0], [5.6, 1.6, 0]); c.body({ f: (x, y, z) => Math.max(Math.abs(Math.hypot(y / 1.04, z) - 4) - 0.55, Math.abs(x) - 0.95), at: q.at, M: q.M, mid: [0, 0, 0], r: 5.4, R: GO, d: -1, lo: 0, th: STUFF.metal, id: 14, ramps: RM }); }
  // the eyes: glass in brass
  if ((p.hp || 0) < 0.9) for (const s of [-1, 1]) { const q = H.p([2.6, -1.8, s * 5.2]), M = H.on([s * -14, 0, 0], [0, 0, 0]).M; c.body({ f: (x, y, z) => Math.max(Math.hypot(x, y) - 2.9, Math.abs(z) - 0.9), at: q, M, mid: [0, 0, 0], r: 3.6, R: GO, d: 0, lo: 1, th: STUFF.metal, id: 20 + s, ramps: RM }); const e = c.body({ f: egg([0, 0, s * 0.7], [2.1, 2.1, 0.9]), at: q, M, mid: [0, 0, s * 0.7], r: 2.8, R: RD, d: p.ey === 0 ? -2 : p.ey > 1 ? 1 : 0, lo: p.ey === 0 ? 0 : p.ey > 1 ? 3 : 2, th: STUFF.wet, id: 24 + s, gap: 0, ramps: RM }); if (s > 0 && p.ey !== 0) c.dot(e, [-0.5, -0.8, 1.6], [[0, 0, BN[5]], ...(p.ey > 1 ? [[1, 0, BN[5]]] : [])], 5, [25]); }
  // the hat
  const hp = p.hp || 0; if (p.ht === undefined) hat(c, H.on([0, -4 + hp * 22, 0], [-0.8 + hp * 3.4, -5.2 + hp * 4.4, 0])); else {
    c.body({ f: both(0.3, egg([-1, -0.8, 0], [7.9, 7.9, 7.1]), (x, y) => y + 3.6), at: H.at, M: H.M, mid: [-1, -5, 0], r: 9, R: LT, d: 0, lo: 0, cap: 3, th: STUFF.wet, id: 41, ramps: RM, tone: ({ x, z }) => (Math.abs(z - 0.4) < 0.5 ? -2 : Math.abs(((x + 20) % 2.6) - 1.3) < 0.4 && Math.abs(z - 0.4) < 1.7 ? 2 : 0) });
    if (p.ht) hat(c, frame3([(p.x || 0) + p.ht[0], -p.ht[1], 6], [yaw + (p.ht[4] || 0), p.ht[2] || 0, p.ht[3] || 0]), 44); }
  if (p.snap === 2) { const o = H.p([15.6, 3.6, 0]), fl = p.pt > 10; for (const [x, y, r] of fl ? [[-5.6, -1.4, 1.5], [5, -1.6, 1.7], [8.4, -1, 1.1]] : [[-1.6, -6, 1.5], [-1.4, 5.4, 1.7], [-2.4, 9, 1.1]]) c.body({ f: slab([[-r, -r * 0.6], [r * 0.4, -r], [r, 0.2], [r * 0.3, r], [-r * 0.8, r * 0.7]], r, 0.2), at: [o[0] + x, o[1] + y, 0], mid: [0, 0, 0], r: r * 2, R: P0.grey, d: 1, lo: 2, th: STUFF.stone, id: 60, ramps: RM }); }
  const { box: q } = c.bake(); return { after: p.air && streaks(st, p.air, [HERO.smear[3], HERO.smear[2], HERO.smear[1]]), lies: p.lies, body: p.body || [(p.x || 0) - 8, Math.max(q[1], -(p.h ?? 15) - 12), 18, 22], keep: (k) => k === BN[5] };
  void up9; void K0; void lerp; void clamp; void cut; void FD; void P0;
};
const drift = (i, n, o = {}) => { const a = (i / n) * TAU; return { h: 15 + S(a) * 1.4, pt: 10 + S(a + 1) * 3, w: a, ...o }; };
// the needle: which way it points, by a step of twenty-two degrees, from straight up to straight down
export const LV = [-66, -44, -22, 0, 22, 44, 66];
const bite = (a) => { const q = go(turn3([24, a]), [16, 4, 0]); return [Math.round(q[0]) - 6, Math.round(q[1]) - 20, 12, 12]; };   // on the beak, whichever way it points
const turned = (a, o = {}) => ({ h: 14, pt: a, rb: 0.5, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [8, drift(i, 6)]) }, walk: { loop: true, keys: [0, 1, 2, 3].map((i) => [7, drift(i, 4, { pt: 16, rb: 0.9 })]) },
  ...Object.fromEntries(LV.flatMap((a, l) => [
    ['aim' + l, { loop: true, sfx: {}, keys: [0, 1].map((i) => [4, turned(a, { x: Math.cos(a / 57.3) * -(4.4 + i), h: 14 + S(a / 57.3) * (4.4 + i), ey: 2, w: i * 2, gape: 0.5, hp: 0.55, coil: 1, a })]) }],
    ['dive' + l, { loop: true, sfx: {}, hit: { 0: bite(a), 1: bite(a) }, keys: [0, 1].map((i) => [3, turned(a, { ey: 2, rb: 1.6 * Math.cos(a / 57.3), w: i * 3 })]) }],
    ['stuck' + l, { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [5, turned(a, { roll: [0, 16, 0, -16][i], h: 14 + [0, 1, 0, -1][i], ey: i & 1 ? 0 : 1, w: i * 1.6, rb: 0.2, snap: 1 })]) }]])),
  // new: it takes its hat off to him. It lifts, and turns, and goes round over its head; and is thrown, and goes out level at the height of his, and comes back
  doff: { tell: [1, 'heavy', 36, [2, -36, 12, 8]], sfx: { 0: 'swing', 1: 'tick', 7: 'swingHeavy' }, ev: { 7: 'hat' }, pt: { 7: [12, -34] }, keys: [[5, { h: 14, pt: 18, ht: [2, 23, 6, 0] }], ...[0, 1, 2, 3, 4, 5].map((i) => [6, { x: -1 - (i & 1), h: 13, pt: 26, ey: 2, w: i, ht: [-2 + (i & 1), 33 + Math.min(i, 2), 8, S(i * 1.1) * 14, i * 60] }]), [6, { x: 3, h: 14, pt: -10, ey: 2, rb: 0.8, ht: null, gape: 0.6 }], [8, { x: 2, h: 14.4, pt: -4, ht: null, w: 1 }]] },
  bare: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [7, drift(i, 4, { ht: null, pt: 4, ey: 1 })]) },
  don: { sfx: { 0: 'step' }, keys: [[4, { h: 14, pt: 16, ht: [1, 25, -8, 0] }], [5, { h: 13, pt: 20 }], [5, { h: 14.6, pt: 6 }]] },
  // somebody has struck its hat down: it does not know which way to look
  spent: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [7, { h: 12 + (i & 1), pt: [34, 34, 34, 26][i], yaw: [24, -16, 24, 48][i], ht: null, ey: 0, w: i * 1.5, gape: i === 3 ? 0 : 0.4 }]) },
  guard: { sfx: { 0: 'swing' }, keys: [[4, { h: 14, pt: 10, hp: 0.5 }], ...[0, 1].map((i) => [14, { h: 13 - i, pt: 22, hp: 1, ey: 0, w: i * 2 }]), [4, { h: 14.6, pt: 10, hp: 0.4 }]] },
  jolt: { sfx: { 0: 'knock' }, keys: [[4, { x: -4, h: 14, pt: 2, hp: 1, ey: 0, roll: -10, rb: -0.6 }], [5, { x: -2, h: 13.6, pt: 18, hp: 1, ey: 0, rb: 0 }], [3, { h: 15, pt: 10, hp: 0.3 }]] },
  hurt: { sfx: { 0: 'knock' }, keys: [[4, { x: -4, h: 16, pt: -40, roll: 12, ey: 0, gape: 0.9, rb: -0.7, ht: [-9, 29, -40, 10] }], [6, { x: -2, h: 14, pt: 24, ey: 0, ht: [-2, 22, 0, 0], w: 2 }]] },
  // the hat goes up; the mask goes down on its cheek; and the hat comes down over it, and rolls off
  death: { sfx: { 0: 'knock', 2: 'thud', 4: 'step' }, keys: [[5, { h: 17, pt: -50, roll: 16, ey: 0, gape: 1, rb: -0.7, ht: [-6, 34, -30, 12] }], [5, { h: 11, pt: 40, ey: 0, gape: 0.4, rb: 0.3, ht: [-8, 38, 40, 20] }], ...[[-13, 30, 60], [-20, 19, 76], [-25, 10, 94]].map(([x, y, n], i) => [[5, 5, 38][i], { lies: 1, x: 3, h: 8, pt: 12, roll: 26, ey: 0, gape: 0.3, ht: [x - 3, y, n, 0] }])] },
};
const flying = (st, x, y) => { const L = st.frame.img, o = st.P([x, y]).map(Math.round); L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
const spin = (i) => { const st = stage({ w: 40, h: 30, ox: 20 }, { name: 'hat', j: i }), c = clay(st); hat(c, frame3([0, -10, 0], [i * 45, 8, [16, 8, -10, 4][i]])); c.bake(); return flying(st, 0, -13); };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { hat: [0, 1, 2, 3].map(spin) } });
