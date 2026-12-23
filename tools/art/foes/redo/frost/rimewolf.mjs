// The Rime Wolf, remade: a wolf of the high snows, long and low, blue as a shadow on a drift, with the snow lying along its back and a hedge of
// ice standing up out of it. The same long muzzle smoking with cold, the same green eye.
import { stage, clay, egg, ball, bar, rope, slab, join, STUFF, PAL, INK, bakeTable, S, TAU, lerp, turn3, go, mul } from '../small/_small.mjs';
import { dog, hair, trot, rnd } from '../small/_dog.mjs';
import { crys } from '../small/_ice.mjs';
const C1 = Math.cos;
const { FOES_ELEMENTS: FE, FOES_BEASTS: BE, PHOBOS: P } = PAL, WO = FE.wolf, SN = FE.snow, CR = FE.crys, PT = BE.petal, TK = BE.tusk, WH = SN[4], G1 = FE.lure[3], G0 = FE.lure[2], K0 = INK;
export const K = { w: 12, h: 26, back: -90 };
const COAT = [0.08, 0.24, 0.45, 0.68, 0.9], RIME = [0.02, 0.1, 0.26, 0.52], X0 = [14, -14], HK = 1.12, snow = (d = 0) => ({ R: SN, d, lo: 1, th: RIME });
const D = {
  R: WO, th: COAT, h: 18.6, cx: 9, back: 11, hk: HK, neck: 8.4, jaw: [1.6, 2.2, 0], tl: [-32, 6, 0.5], hz: 4.4, fz: 3.8, sw: 4, paw: 1.95, meta: 6, past: 3,
  hind: [8, 8], hr: [4.6, 2.5, 1.6], fore: [6.8, 7], fr: [3.2, 2.2, 1.6], claw: TK,
  tail: { n: 7, l: 2.7, r: (t) => (t < 0.15 ? 1.8 : t > 0.86 ? 1.2 : 2.7), tone: (d, q) => { const h = hair(d * 0.9, q.x * 0.55 - q.y * 0.35 + q.z * 0.2, 6, 1.5, 0.24); return d > 14.6 ? snow(h - 1) : Math.max(0, h); } },
  leg: ({ x, y }, i, s) => { const h = hair(y, x * 1.2, 4, 1.4, 0.2); return y > -4.6 && s > 0 ? snow(h - 1) : h; },
  trunk(c, { T, B, b, L, N, p }) {
    const sp = p.sp ?? 0.55, o = { at: T.at, M: T.M, R: WO, th: COAT, lo: 0 }, nl = (q) => { const d = q.map((v, i) => v - T.at[i]), M = T.M; return [0, 1, 2].map((j) => M[0][j] * d[0] + M[1][j] * d[1] + M[2][j] * d[2]); }, n0 = [5.6, -2, 0], NE = nl(N.p([L - 0.6, 0.4, 0])), pel = nl(B.p([-9, -0.6, 0])), rmp = nl(B.p([-13, 0.4, 0])), lo = nl(B.p([0, 0, 0]));
    c.body({ ...o, f: join(1.8, egg([0, 0.6, 0], [9.6, 6.8, 5.4]), egg([5, 0, 0], [5.4, 6.6, 5]), egg([2, -4.6, 0], [5.6, 2.8, 3]), bar([-5, -1.6, 0], lo, 5.2, 4.6), bar(lo, pel, 4.6, 5.2), egg(rmp, [4.6, 4.6, 4.4]), bar(n0, NE, 6, 4.6), egg([lerp(n0[0], NE[0], 0.4), lerp(n0[1], NE[1], 0.4) + 3.6, 0], [4.4, 4.6, 3.4])), mid: [-5, -1, 0], r: 31, id: 10, tone: ({ x, y, z, v, ny }) => {
      const u = -x, nk = x > 3.4, h = nk ? hair(u + y * 1.1, y - u * 0.6, 5, 1.6, 0.34) : hair(u + y * 0.5, y - u * 0.2, 5.4, 1.6, 0.28), top = (nk ? lerp(-3, NE[1], (x - 3.4) / (NE[0] - 3.4)) : lerp(-1.6, lo[1] - 0.6, Math.min(1, u / 12))) - 1.6 + S(Math.floor(x / 2.2) * 2.4) * 1.5;
      return y < top ? snow(h) : h; } });
    // the hedge along its back: seven blades of ice, laid back, or stood on end
    const P0 = [[lerp(5.6, NE[0], 0.62), lerp(-2, NE[1], 0.62) - 3.4, 5.4], [6, -6, 7], [2.4, -6.6, 8.4], [-1.6, -5.8, 7.4], [-5.6, -5 - (p.ar || 0) * 0.5, 6.4], [lo[0] - 1.6, lo[1] - 3.6, 5.6], [lo[0] - 5.6, lo[1] - 3.6, 4.4]];
    for (const [i, [x, y, l]] of P0.entries()) { const a = (lerp(156, 94 + i * 3, sp)) / 57.3, g = l * (0.86 + sp * 0.56), z = (i & 1 ? 1 : -0.8) * 1.2; c.body({ at: T.at, M: T.M, f: crys([x, y + 1.6, z], [x + Math.cos(a) * g, y - S(a) * g, z * 1.8], 1.2, 0.1, 4, { w: 1.55, t: 0.3, rot: i * 0.5 }), mid: [x, y - g * 0.4, 0], r: g + 3, R: i & 1 ? CR : SN, ramps: [CR, SN], th: [0.1, 0.3, 0.5, 0.7, 0.86], d: i & 1 ? 0 : -1, lo: 2, id: 16 + (i & 1), tone: ({ y: v }) => (v < y - S(a) * g + 2 ? { c: i & 1 ? CR[5] : WH } : 0) }); }
  },
  head(c, { H, J, N, p }) {
    const jw = p.jw || 0, er = p.er || 0, o = { at: H.at, M: H.M, k: HK, R: WO, th: COAT, lo: 1 }, hp = (q) => H.p(q.map((v) => v * HK));
    const ear = (s) => { const a = lerp(4, 62, er); c.body({ at: hp([-1.4 + (s < 0 ? 3.6 : 0), -3.4, s * 2.6]), k: HK, M: mul(H.M, turn3([s * 14, -a - 4, s * 8])), f: slab([[-2.4, 1.6], [-1.4, -2.4], [0.3, -5.4], [1.7, -2.2], [2.4, 1.6]], 1.1, 0.6), mid: [0, -2, 0], r: 6, R: WO, d: s < 0 ? -1 : 0, lo: s < 0 ? 0 : 1, th: COAT, id: s < 0 ? 8 : 32, tone: ({ x, y }) => (y < -3.6 ? snow(s < 0 ? -1 : 0) : s > 0 && x > 0.1 && x < 1.3 && y < 0.8 ? -2 : 0) }); };
    ear(-1);
    const jb = c.body({ at: J.at, M: J.M, k: HK, R: WO, th: COAT, lo: 0, d: -1, f: join(0.5, bar([-1.4, 0.4, 0], [4, 1.2, 0], 2.1, 1.5), bar([4, 1.2, 0], [9.4, 0.6, 0], 1.5, 1.1)), mid: [4, 1, 0], r: 8, id: 28, tone: ({ y, x }) => (y < 0.4 && x > 2 ? { c: PT[3] } : 0) });
    if (jw > 0.25) c.body({ at: H.at, M: H.M, k: HK, f: bar([1, 1.6, 0], [6, 2.4 + jw * 2, 0], 1.5, 1), mid: [4, 2, 0], r: 6, R: PT, id: 27, d: 0, tone: () => ({ c: PT[1] }) });
    // a broad skull with the ruff behind the jaw, the snow on its brow and down its muzzle
    const h = c.body({ ...o, f: join(1, egg([0, -0.6, 0], [4.9, 4.2, 4.2]), egg([-2, 1.6, 0], [3.8, 3.8, 4]), bar([3.2, -0.2, 0], [10.6, 0.8, 0], 2.9, 1.9), bar([2.6, -2.4, 2.1], [4.4, -1.7, 1.8], 1, 0.7)), mid: [4, 0, 0], r: 10.4, id: 30, tone: ({ x, y, z, ny, nz }) => (y > 1.7 && x > 2.6 ? { c: PT[1] } : y < -2 + (x > 4 ? (x - 4) * 0.16 + 0.5 : -0.4) ? snow(x < 1 ? hair(-x + y, y, 4, 1.4, 0.3) : 0) : x < 1.4 ? hair(-x + y * 0.6, y, 4, 1.4, 0.34) : 0) });
    c.body({ at: H.at, M: H.M, k: HK, f: ball([11.8, 0, 0], 1.4), mid: [11.8, 0, 0], r: 3, R: BE.sting, d: 1, th: STUFF.wet || STUFF.matte, id: 31 });
    const T0 = TK[3], T1 = TK[2]; for (const [x, l] of [[10, 3], [8.1, 1], [6.3, 2], [4.6, 1]]) c.dot(h, [x, 1.6, 1.2], Array.from({ length: l }, (_, i) => [0, i + 1, i ? T1 : T0]), 9);
    if (jw > 0.15) for (const [x, l] of [[8.8, 2], [5.8, 1]]) c.dot(jb, [x, -0.6, 1], Array.from({ length: l }, (_, i) => [0, -i, i ? T0 : T1]), 9);
    c.dot(h, p.rl ? [3, -1, 3] : [3.4, -1.1, 2.6], p.ey === 0 ? [[-1, 0, K0], [0, 0, K0], [1, 0, K0]] : [[-1, -1, K0], [0, -1, K0], [1, -1, K0], [-1, 0, K0], [0, 0, G1], [1, 0, G0], [0, 1, WO[1]], [1, 1, WO[1]]], 6, [30]);
    ear(1);
    // the cold coming off its breath, a rag of it that tears away from his mouth
    if (p.fg) { const q = (x, y) => J.p([(x - 1.6) * HK, (y - 2) * HK, 0]), g = p.fg; for (const [i, [x, y, r]] of [[12.6, 3.2, 0.9], [15 + g, 2.6 - g * 0.5, 1.3 + g * 0.35], [18.4 + g * 2, 1 - g * 1.4, 0.9 + g * 0.3]].entries()) if (g > i * 0.45) c.body({ at: [0, 0, 0], f: bar(q(x - r, y + 0.3), q(x + r * 1.6, y - r * 0.4), r * 0.8, r * 0.4), mid: q(x, y), r: r * 3 + 2, R: SN, th: RIME, d: -i, lo: 2, id: 60, ao: 0, ghost: true, tone: () => ({ c: SN[4 - i] }) }); }
  },
};
export const paint = (st, f, p) => { const c = clay(st), q = dog(c, p, D), { box: b } = c.bake(), x = p.x || 0; return { lies: p.lies, body: p.body || [Math.max(b[0], x - 19), Math.max(b[1], -30), 40, Math.min(30, b[3])], keep: (v) => v === G1 || v === G0 || v === TK[3] || v === TK[2] }; };
const feet = (a, b, y = 0) => (i, s) => [(i ? b : a) + (s < 0 ? (i ? 5 : 3.6) : i ? -1.6 : -1), y];
const stand = (o = {}) => ({ h: 18.6, nod: 1, nk: [0, 14, 0], hd: [0, 12, 0], jw: 0.3, f: feet(X0[0], X0[1]), ...o });
const crouch = (o = {}) => stand({ h: 13.6, nod: 6, hb: -10, nk: [0, 0, 0], hd: [0, 2, 0], jw: 0.8, er: 1, sp: 0.95, tl: [6, -4, 0.4], f: feet(18, -13), ...o });
const RUN = [
  { h: 18.4, nod: -3, ar: 1.8, hb: 14, f: (i, s) => (i ? [-3 + s * 2, 0, 52] : [16 + s * 3, -9, 20]), nk: [0, 14, 0] },
  { h: 19.4, nod: -8, ar: 0, hb: 2, f: (i, s) => (i ? [-15 + s * 2, 0, 78] : [26 + s * 3, -9, 12]), nk: [0, 12, 1] },
  { h: 20, nod: -2, ar: -1.2, hb: -8, f: (i, s) => (i ? [-28 + s * 2, -3, 120] : [27 + s * 3, -4, 34]), nk: [0, 6, 2] },
  { h: 19, nod: 5, ar: -0.8, hb: -6, f: (i, s) => (i ? [-28 + s * 2, -10, 124] : [22 + s * 4, 0, 74]), nk: [0, 4, 2] },
  { h: 17.6, nod: 7, ar: 0.6, hb: 6, f: (i, s) => (i ? [-17 + s * 2, -9, 84] : [11 + s * 4, 0, 100]), nk: [0, 8, 0.6] },
  { h: 17.4, nod: 3, ar: 2.2, hb: 16, f: (i, s) => (i ? [-6 + s * 2, -5, 50] : [5 + s * 4, -5, 112]), nk: [0, 12, 0] }].map((k, i) => ({ hd: [0, 6 - (i % 3), 0], jw: 0.5, er: 0.8, sp: 0.35, tl: [[-14, 2, 1], [-4, 1, 1], [6, -2, 1], [12, -4, 1], [4, -2, 1], [-10, 2, 1]][i], ...k }));
// up on its hind legs, both forepaws over the ice
const rear = (i, o = {}) => stand({ x: -10, h: 33 + i * 0.6, nod: -52 - i * 3, hb: 6, nk: [0, -26, 0], hd: [0, 40, 0], jw: 0.6 + i * 0.2, er: 0.8, sp: 1, tl: [-10 - i * 4, 4, 0.5], f: (k, s) => (k ? [-14 + (s < 0 ? 5 : -2), 0, 60] : [s > 0 ? 20 + i * 0.6 : 25, (s > 0 ? -24 : -31) - i, -40]), ...o });
const curl = (i, o = {}) => stand({ h: 14.2 - i * 0.5, nod: 12, ar: 3.4, hb: 16, nk: [26, -22, -3], hd: [18, 22, 0], jw: 0.2, er: 1, sp: 1.25, tl: [-64, -5, 0.4], f: feet(14, -11), ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [9, stand([{}, { h: 18.2, tl: [-34, 5, 0.6] }, { h: 17.9, jw: 0.16, tl: [-35, 4, 0.7] }, { h: 18.2, jw: 0.24, tl: [-34, 5, 0.6] }][i])]) },
  walk: { loop: true, speed: 0.8, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, stand({ h: 18.4 - (i % 4 === 0 ? 0.6 : i % 4 === 2 ? -0.4 : 0), nk: [0, 8 + S((i / 4) * TAU) * 2, 0], hd: [0, 10, 0], f: trot(i / 8, 7.4, 4, [14, -14]), tl: [-30 + S((i / 8) * TAU) * 5, 5, 0.8]})]) },
  move: { loop: true, speed: 2.2, keys: RUN.map((k) => [4, stand(k)]) },
  jump: { keys: [[6, crouch({ jw: 0.2, sp: 0.5 })], [6, stand({ ...RUN[1], nod: -20, h: 20, f: (i, s) => (i ? [-24 + s * 2, -2, 96] : [21 + s * 3, -13, 10]) })], [6, stand({ ...RUN[3], nod: 14, h: 21, f: (i, s) => (i ? [-28 + s * 2, -13, 110] : [24 + s * 3, -5, 60]) })]] },
  land: { sfx: { 0: 'land' }, keys: [[4, stand({ h: 13.4, nod: 10, hb: -10, ar: 1, nk: [0, 6, 0], er: 0.6, tl: [10, -3, 1] })], [6, stand({ h: 16.6, nod: 4, tl: [-14, 2, 1] })]] },
  // close to: down, and a snap that carries the whole of it forward
  attack: { sfx: { 0: 'groan', 3: 'stab' }, hit: { 3: [16, -26, 24, 22], 4: [16, -26, 24, 22] }, keys: [[8, crouch({ h: 15.6, jw: 0.4, sp: 0.8 })], [8, crouch({ x: -2 })], [3, stand({ x: 1, h: 17, nod: -4, hb: -4, nk: [0, 6, 1], hd: [0, 4, 0], jw: 1, er: 1, sp: 0.8, f: (i, s) => (i ? [-15 + s * 2, 0, 80] : [19 + s * 3, -5, 30]) })], [5, stand({ x: 4, h: 17.4, nod: 2, hb: -4, nk: [0, 6, 3.4], hd: [0, 6, 0], jw: 0.9, er: 1, sp: 0.7, tl: [4, 2, 0.4], f: (i, s) => (i ? [-20 + s * 2, 0, 92] : [20 + s * 3, 0, 74]) })], [4, stand({ x: 4, h: 16.8, nod: 4, nk: [0, 0, 3], hd: [6, 14, 0], jw: 0, er: 1, sp: 0.6, tl: [0, 2, 0.4], f: (i, s) => (i ? [-20 + s * 2, 0, 90] : [20 + s * 3, 0, 74]) })], [12, stand({ h: 17.4, nod: 4, nk: [0, 4, 0], hd: [-6, 14, 0], jw: 0.2, er: 0.5 })]] },
  // the head goes back for breath, and the breath comes out along the floor
  breath: { sfx: { 0: 'groan', 2: 'cast' }, ev: { 2: 'frost', 3: 'frost', 4: 'frost', 5: 'frost' }, pt: { 2: [40, -11], 3: [40, -11], 4: [40, -11], 5: [40, -11] }, keys: [[12, stand({ h: 18.8, nod: -8, hb: 6, nk: [0, 38, -0.6], hd: [0, -14, 0], jw: 0.1, er: 0.5, sp: 0.7 })], [12, stand({ x: -1, h: 19.4, nod: -15, hb: 11, nk: [0, 54, -1], hd: [0, -34, 0], jw: 0, er: 0.7, sp: 0.9, tl: [-50, 2, 0.5] })], ...[0, 1, 2, 3].map((i) => [5, stand({ x: 1, h: 15.6 - (i & 1) * 0.4, nod: 9, hb: -9, nk: [0, -14 - (i & 1) * 2, 1.4], hd: [0, 16 + (i & 1) * 2, 0], jw: 1, er: 1, sp: 0.8, tl: [4 + i * 2, 2, 0.5], f: feet(17, -14) })]), [12, stand({ h: 17.6, nod: 3, nk: [0, 4, 0], hd: [0, 14, 0], jw: 0.4, er: 0.4})]] },
  // new: up on its hind legs, and down with both forepaws; a line of ice breaks up out of the floor and runs at him
  stamp: { tell: [1, 'heavy', 36, [16, -60, 12, 12]], ev: { 5: 'teeth' }, pt: { 5: [24, 0] }, sfx: { 0: 'groan', 4: 'swingHeavy', 5: 'grind' }, hit: { 5: [8, -18, 26, 18] }, keys: [[7, crouch({ x: -3, h: 15, nod: -14, hb: 10, nk: [0, 12, 0], hd: [0, 8, 0], jw: 0.2 })], ...[0, 1, 2].map((i) => [12, rear(i)]), [4, stand({ x: -2, h: 25, nod: -14, hb: 0, nk: [0, -10, 1], hd: [0, 26, 0], jw: 1, er: 1, sp: 1, tl: [10, 2, 0.4], f: (i, s) => (i ? [-15 + s * 2, 0, 74] : [23 + s * 2, -14, 10]) })], [6, stand({ x: 3, h: 13, nod: 16, hb: -16, nk: [0, 8, 0], hd: [0, 12, 0], jw: 1, er: 1, sp: 1.2, tl: [30, -4, 0.4], f: feet(20, -15) })], [16, stand({ x: 2, h: 14.4, nod: 12, hb: -12, nk: [0, 8, 0], hd: [0, 14, 0], jw: 0.6, er: 0.8, sp: 0.9, tl: [14, -2, 0.4], f: feet(20, -15) })], [6, stand({ h: 17 })]] },
  guard: { sfx: { 0: 'glint' }, keys: [[4, stand({ h: 16.4, nod: 6, ar: 1.8, hb: 8, nk: [12, -6, -1.4], hd: [8, 18, 0], er: 0.6, sp: 0.9 })], [14, curl(0)], [14, curl(1)], [4, stand({ h: 16.4, nod: 6, ar: 1.8, hb: 8, nk: [12, -6, -1.4], hd: [8, 18, 0], er: 0.6, sp: 0.9 })]] },
  jolt: { sfx: {}, keys: [[4, curl(0, { x: -4, nod: 5, h: 13.4, sp: 1 })], [5, curl(1, { x: -2, nod: 14, sp: 1.3 })], [3, stand({ h: 16.4, ar: 1.6, sp: 0.9 })]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[3, stand({ x: -3, h: 18.4, nod: -14, ar: 1, nk: [0, 40, 0], hd: [0, -10, 14], jw: 1, er: 1, ey: 0, sp: 0.2, tl: [-60, -6, 0.4], f: (i, s) => (i ? [-13 + s * 2, 0, 60] : [17 + s * 3, -5, 40]) })], [8, stand({ x: -1, h: 16, nod: 6, nk: [0, 0, 0], hd: [0, 24, 0], jw: 0.3, er: 1, sp: 0.4, tl: [-60, -4, 0.4] })]] },
  // its forelegs go; it rolls over on its side, and lies in its own snow
  death: { sfx: { 0: 'squeal', 2: 'thud', 3: 'glint' }, keys: [[5, stand({ x: -2, h: 19, nod: -17, nk: [0, 44, 0], hd: [0, -14, 16], jw: 1, er: 1, ey: 0, sp: 0.2, f: (i, s) => (i ? [-13 + s * 2, 0, 60] : [18 + s * 3, -8, 30]) })], [6, stand({ h: 12.6, nod: 16, hb: -6, rl: -14, nk: [0, 8, 0], hd: [0, 20, 0], jw: 0.6, er: 1, ey: 0, sp: 0.4, tl: [6, 4, 0.4], f: (i, s) => (i ? [-15 + s * 2, 0, 58] : [24 + s * 2, 0, 24]) })], [5, stand({ lies: 1, h: 8.4, nod: 5, rl: -40, nk: [0, 6, 0], hd: [0, 8, 34], jw: 0.6, er: 1, ey: 0, sp: 0.3, tl: [6, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-24 - 3, -9, 30, 4] : [-10, -0.8, 22, 10]) : [23 + s * 2, s < 0 ? -8 : -1, 10, s * 3 + 6]) })], [5, stand({ lies: 1, h: 6.8, nod: 1, hb: -7, rl: -58, nk: [0, 2, 0], hd: [0, 3, 54], jw: 0.5, er: 0.9, ey: 0, sp: 0.2, tl: [2, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-30, -3, 14, 6] : [-9, -0.6, 8, 11]) : [21 + s * 5, s < 0 ? -5 : -1, 4, 9]) })], [40, stand({ lies: 1, h: 6.4, nod: 0, hb: -9, rl: -62, nk: [0, 0, 0], hd: [0, 1, 60], jw: 0.4, er: 0.9, ey: 0, sp: 0.2, tl: [0, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-31, -1.6, 6, 6] : [-9, -0.6, 4, 11]) : [21 + s * 5, s < 0 ? -4.4 : -1, 2, 9]) })]] },
};
// the frost it breathes: a cloud with torn edges that opens as it goes, thins and is gone; and the ice that runs along the floor
const puff = [0, 1, 2, 3].map((j) => { const s = stage({ w: 24, h: 24, n: 10 }, { name: 'frost', j }), c = clay(s), at = [0, -20, 0], g = [0.7, 1, 1.15, 0.9][j], P0 = [[-4, 1, 3.6], [1, -2.4, 4.4], [5, 1.4, 3.4], [0.4, 3, 3.4], [8.6, -1.6, 2]];
  c.body({ f: join(1.2, ...P0.map(([x, y, r], i) => ball([x * g + j * 0.6, y * g - j * 0.5, (i & 1) * 2], r * (j === 3 ? 0.62 : 0.6 + g * 0.4)))), at, mid: [0, 0, 0], r: 15, R: SN, th: [0.04, 0.16, 0.34, 0.6], d: 0, lo: 2, id: 1, tone: ({ x, y }) => (S(x * 0.9 + j * 2 + y * 0.5) > 0.7 ? 1 : 0) });
  c.bake(); const L = s.frame.img, o = s.P([0, -20]).map(Math.round); L.outline(SN[1]); return { img: L, ox: o[0], oy: o[1] }; });
const teeth = [0, 1, 2, 3].map((j) => { const s = stage({ w: 34, h: 26, n: 6 }, { name: 'teeth', j }), c = clay(s), B = [[[-7, 5], [-2, 8], [4, 11], [9, 5]], [[-8, 7], [-3, 11], [3, 14], [8, 8]], [[-8, 5], [-3, 9], [2.6, 15], [7.6, 11]], [[-7, 3], [-2, 5], [3, 7], [8, 4]]][j];
  B.forEach(([x, l], i) => c.body({ f: crys([x, 1, (i & 1) * 2], [x + l * 0.34, -l, (i & 1) * 2], 1.8, 0.1, 5, { w: 2.5, t: 0.25, rot: i }), at: [0, 0, 0], mid: [x, -l / 2, 0], r: l / 2 + 4, R: i & 1 ? CR : SN, ramps: [CR, SN], th: [0.08, 0.26, 0.46, 0.66, 0.84], d: i & 1 ? 0 : -1, lo: 1, id: 1 + (i & 1), tone: ({ y }) => (y < -l + 3 ? { c: i & 1 ? CR[5] : WH } : 0) }));
  c.bake(); const L = s.frame.img, o = s.P([0, 0]).map(Math.round); L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { frost: puff, teeth } });
