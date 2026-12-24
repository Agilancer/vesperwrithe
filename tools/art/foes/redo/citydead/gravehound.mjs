// The Grave-hound, remade: somebody's dog, and it was buried. A bare skull with its two dried ears still on, green dead flesh worn through
// to the ribs, what is left of a black pelt down its back, and its own backbone standing up through that. One green light in the skull.
import { clay, egg, ball, bar, rope, slab, join, STUFF, PAL, INK, bakeTable, stage, S, TAU, lerp, turn3, go, mul } from '../small/_small.mjs';
import { dog, hair, trot, rnd } from '../small/_dog.mjs';
const { PHOBOS: P, ZOMBIE: Z } = PAL, FL = Z.flesh, BO = P.bone, PE = P.black, EA = Z.dirt, NE0 = Object.values(PAL).find((g) => g && g.necro).necro, G1 = NE0[2], G2 = NE0[5], K0 = INK, [E0, E1, E2, E3] = [EA[0], EA[1], EA[2], EA[4]];
export const K = { w: 12, h: 30, back: -90, fore: 28 };
const FLESH = [0.12, 0.34, 0.58, 0.8, 1.02], BONE = [0.06, 0.2, 0.42, 0.66, 0.9], PELT = [-0.3, 0.1, 0.46, 0.76, 1.0], HK = 1.16;
const D = {
  R: FL, th: FLESH, h: 21.6, cx: 7, back: 8.4, hk: HK, neck: 6.4, jaw: [1, 2.2, 0], tl: [-14, 8, 0.4], hz: 4.6, fz: 4, sw: 4, paw: 1.9, meta: 6.6, past: 3.2,
  hind: [8.8, 8.6], hr: [4.2, 2.3, 1.45], fore: [7.6, 8], fr: [3, 2, 1.4], claw: BO,
  tail: { n: 6, l: 2.2, R: PE, r: (t) => lerp(1.7, 0.5, t) },
  leg: ({ x, y }, i, s) => (s > 0 ? hair(y, x, 5, 1.8, 0.2) : 0),
  trunk(c, { T, B, L, N, p }) {
    const o = { at: T.at, M: T.M, R: FL, th: FLESH, lo: 0, ramps: [FL, BO, PE, P.blood] }, nl = (q) => { const d = q.map((v, i) => v - T.at[i]), M = T.M; return [0, 1, 2].map((j) => M[0][j] * d[0] + M[1][j] * d[1] + M[2][j] * d[2]); };
    const n0 = [5, -3, 0], NE = nl(N.p([L - 0.8, 0.4, 0])), pel = nl(B.p([-8.4, -0.4, 0])), rmp = nl(B.p([-12, 0.6, 0])), lo = nl(B.p([0, 0, 0])), hip = nl(B.p([-6.4, -4, 0])), top = (x) => (x > -4 ? -4.4 : lerp(-4.4, lo[1] - 2.2, Math.min(1, (-4 - x) / 7)));
    c.body({ ...o, f: join(1.6, egg([0, 0.6, 0], [9, 7.8, 5.3], [0, 6, 0]), egg([4.6, -1.4, 0], [4.8, 6, 4.5]), bar([-5, -2.2, 0], lo, 4.7, 3.7), bar(lo, pel, 3.7, 4.6), egg(rmp, [4, 4.2, 4]), ball(hip, 2.2), bar(n0, NE, 5, 3.6)), mid: [-4, -1, 0], r: 29, id: 10, tone: ({ x, y, z, nz, ny }) => {
      const edge = top(x) + S(x * 1.35) * 1.1 + S(x * 0.53) * 0.9;
      if (x > NE[0] - 5.4 || y < edge) return { R: PE, th: PELT, d: hair(-x + y * 0.6, y, 4.6, 1.5, 0.34) };          // what is left of the pelt
      if (x > -8 && x < 3.4 && y < 4.6 - Math.max(0, -x - 3) * 0.6 && nz > 0.12) { const k = (x + 40 + y * 0.34) % 3.8; return k < 1.7 ? { c: k < 0.4 ? PE[2] : PE[1] } : { R: BO, th: BONE, d: y > 2.6 ? -1 : 0 }; }   // the cage of it, and the dark in that
      return hair(-x + y, y, 5, 1.7, 0.2); } });
    // the backbone: a row of thorns from the withers to the loin
    const P0 = [[7.2, -7.2], [4.2, -8], [1.2, -8], [-1.8, -7.6], [-4.8, -6.6 - (p.ar || 0) * 0.4], [lerp(-4.8, lo[0], 0.7), lerp(-6.6, lo[1] - 3.4, 0.7)], [lo[0] - 3.2, lo[1] - 3.6]];
    for (const [i, [x, y]] of P0.entries()) { const l = [3.6, 5, 5.4, 5.2, 4.6, 3.6, 2.6][i], a = (112 + i * 4 + (p.hk || 0) * -14) / 57.3; c.body({ ...o, f: join(0.4, bar([x, y + 1.6, 0], [x + Math.cos(a) * l, y - S(a) * l, 0], 1.45, 0.45), ball([x, y + 1, 0], 1.7)), mid: [x, y - 1, 0], r: l + 3, R: BO, th: BONE, d: 1, lo: 1, id: 14 + (i & 1) }); }
  },
  head(c, { H, J, p }) {
    const o = { at: H.at, M: H.M, k: HK, R: BO, th: BONE, lo: 1, ramps: [BO, PE] }, hp = (q) => H.p(q.map((v) => v * HK)), jw = p.jw || 0, er = p.er || 0;
    const ear = (s) => c.body({ at: hp([-1.8 + (s < 0 ? 3.6 : 0), -3, s * 2.4]), k: HK, M: mul(H.M, turn3([s * 14, -er * 56 - 8, s * 10])), f: slab([[-1.9, 1.2], [-1.2, -2.6], [-0.2, -5.2], [0.8, -3.2], [1.9, -2.2], [2, 1.2]], 0.95, 0.5), mid: [0, -2, 0], r: 5.4, R: PE, d: s < 0 ? -1 : 0, lo: s < 0 ? 0 : 1, th: PELT, id: s < 0 ? 8 : 32, tone: ({ x, y }) => (s > 0 && Math.abs(x - 0.4) < 0.6 && y > -2.6 && y < 0.6 ? -2 : 1) });
    ear(-1);
    const jb = c.body({ at: J.at, M: J.M, k: HK, R: BO, th: BONE, lo: 1, d: -1, f: join(0.5, bar([-0.8, -1, 1.6], [0.4, 0.8, 1.4], 0.9), bar([0.2, 0.9, 0], [7, 0.6, 0], 1.35, 1.15)), mid: [4, 0.6, 0], r: 7, id: 28, tone: () => -1 });
    if (jw > 0.2) c.body({ at: H.at, M: H.M, k: HK, f: bar([1.4, 1.8, 0], [6.4, 2 + jw * 1.8, 0], 1.2, 0.8), mid: [4, 2, 0], r: 6, R: PE, id: 27, d: -1, tone: () => ({ c: PE[0] }) });
    const h = c.body({ ...o, f: join(0.8, egg([-0.2, -0.8, 0], [4.5, 4.1, 3.7]), bar([3, 0, 0], [7.6, 0.4, 0], 2.8, 2.3), bar([3.4, -2.2, 2], [1.6, 0.9, 3.2], 0.8), bar([1.6, 0.9, 3.2], [-1.6, 1.4, 2.8], 0.7)), mid: [3.4, 0, 0], r: 9, id: 30, tone: ({ y, x }) => (y > 1.7 && x > 1 ? -1 : 0) });
    c.dot(h, [9, -0.6, 1], [[0, 0, K0], [-1, 0, K0], [0, 1, K0], [-1, 1, K0]], 7, [30]);
    // the socket and the light in it, the hole at the cheek, the teeth
    c.dot(h, [2.8, -1.2, 2.6], p.ey === 0 ? [[-1, -1, K0], [0, -1, K0], [1, -1, K0], [-1, 0, K0], [0, 0, K0], [1, 0, K0], [0, 1, K0]] : [[-2, -1, K0], [-1, -1, K0], [0, -1, K0], [1, -1, K0], [-1, -2, K0], [0, -2, K0], [-2, 0, K0], [-1, 0, G1], [0, 0, G2], [1, 0, K0], [-1, 1, K0], [0, 1, K0]], 6, [30]);
    c.dot(h, [5.2, 1.9, 1.6], [[-4, 0, BO[0]], [-3, 0, BO[0]], [-2, 0, BO[0]], [-1, 0, BO[5]], [0, 0, BO[0]], [1, 0, BO[5]], [2, 0, BO[0]], [3, 0, BO[5]], [4, 0, BO[0]], ...(jw > 0.15 ? [[-1, 1, BO[5]], [1, 1, BO[5]], [3, 1, BO[5]]] : [[-2, 1, BO[0]], [0, 1, BO[0]], [2, 1, BO[0]]])], 9, [30, 28, 27]);
    if (jw > 0.15) for (const x of [4.4, 6.6]) c.dot(jb, [x, -0.7, 1], [[0, 0, BO[5]]], 6);
    ear(1);
  },
};
export const paint = (st, f, p) => { const c = clay(st); dog(c, p, D); const { box: b } = c.bake(), x = p.x || 0;
  const [ox, oy] = st.P([0, 0]).map(Math.round), after = p.earth ? (L) => { for (let y = oy; y < L.h; y++) for (let i = 0; i < L.w; i++) L.d[y * L.w + i] = 0; for (const [X, W, H, d] of p.earth) for (let q = 0; q < W; q++) { const u = (q + 0.5) / W * 2 - 1, t = Math.max(1, Math.round(H * Math.sqrt(1 - u * u) + (rnd(q, d) - 0.5) * 1.2)); for (let v = 0; v < t; v++) L.d[(oy - 1 - v) * L.w + ox + X + q] = v === t - 1 ? (rnd(q, d + 3) > 0.4 ? E3 : E2) : rnd(q >> 1, v + d) > 0.62 ? E1 : v < 1 ? E0 : E2; } } : undefined;
  return { lies: p.lies, body: p.body || [Math.max(b[0], x - 18), Math.max(b[1], -36), 36, Math.min(36, b[3])], after, keep: (v) => v === G1 || v === G2 || v === BO[0] || v === BO[5] }; };
const feet = (a, b) => (i, s) => [(i ? b : a) + (s < 0 ? (i ? 5 : 3.4) : i ? -1.6 : -1), 0];
const stand = (o = {}) => ({ h: 21.6, nod: 1, nk: [0, 26, 0], hd: [0, 8, 0], jw: 0, f: feet(12, -12), ...o });
const RUN = [
  { h: 19.6, nod: -2, ar: 1.4, hb: 2, f: (i, s) => (i ? [-9 - s * 2.4, 0, 58] : [9 + s * 3, -8, 20]), nk: [0, 26, 0] },
  { h: 22.4, nod: -8, ar: -0.6, hb: -6, f: (i, s) => (i ? [-20 + s * 2, 0, 100] : [19 - s * 3, -9 + s * 2, 30]), nk: [0, 20, 1.4] },
  { h: 22.6, nod: 3, ar: -1.2, hb: -12, f: (i, s) => (i ? [-27 + s * 2, -8, 130] : [16 - s * 3.4, -1.4 + s * 1.4, 54]), nk: [0, 10, 1.8] },
  { h: 20.6, nod: 5, ar: 1.2, hb: 10, f: (i, s) => (i ? [-12 + s * 2, -9, 70] : [4 + s * 4, 0, 106]), nk: [0, 20, 0.4] }].map((k, i) => ({ hd: [0, 4, 0], jw: 0.35, er: 0.8, tl: [[-4, 6, 1], [10, -4, 1], [14, -4, 1], [-6, 6, 1]][i], ...k }));
const crouch = (o = {}) => stand({ h: 14.6, nod: 4, hb: -6, ar: 0.6, nk: [0, 10, 0], hd: [0, 6, 0], jw: 0.7, er: 1, tl: [16, 4, 0.4], f: feet(16, -11), ...o });
// its back to him, its rump in the air, and its forepaws going in the earth under it: i says which; HO the hole, and what comes out of it
const HO = (n) => [[12, 11, 1.4 + n * 0.2, 1], [-9, 8 + n, 1.6 + n * 0.7, 2]].map((q) => [q[0], Math.round(q[1]), q[2], q[3]]);
const dig = (i, o = {}) => stand({ h: 15.4, nod: 25, hb: 2, ar: -0.6, nk: [0, 8, 0], hd: [0, 18, 0], jw: 0.3, er: 0.8, tl: [62 + (i & 1) * 12, 4, 0.4], hk: 0.5, earth: HO(Math.min(4, i)), f: (k, s) => (k ? [-14 + (s < 0 ? 5 : -1.6), 0] : (s > 0) === !(i & 1) ? [17, 0, 66] : [7, -4, 128]), ...o });
const fling = (i) => dig(i, { ...(i & 1 ? { h: 16.4, nod: 21, hb: -4, tl: [58, 9, 0.4], hd: [0, 14, 0] } : { h: 13.6, nod: 27, hb: 6, tl: [88, -5, 0.4], hd: [0, 24, 0], x: 1 }), f: (k, s) => (k ? [-15 + (s < 0 ? 5 : -1.6), 0] : (s > 0) === !(i & 1) ? [3, -3, 140] : [16, -2, 60]) });
// down behind its own skull: the crown of it to him, the light looking up from under the brow
const butt = (i, o = {}) => stand({ h: 15.4 - i * 0.4, nod: 8, hb: 4, ar: 1.8, nk: [16, -10, -1], hd: [22, 58, 0], jw: 0, er: 1, tl: [-34, -4, 0.4], hk: 1, f: (k, s) => (k ? [-12 + (s < 0 ? 6 : -2.4), 0] : [17 + (s < 0 ? 4 : -4), 0, 60]), ...o });
const TABLE = {
  idle: { loop: true, keys: [[14, stand()], [10, stand({ h: 21.1, hd: [0, 10, 0] })], [14, stand({ h: 20.8, hd: [0, 11, 0], tl: [-10, 8, 0.4] })], [10, stand({ h: 21.2, hd: [0, 9, 0] })]] },
  walk: { loop: true, speed: 2.6, keys: RUN.map((k) => [4, stand(k)]) },
  // the earth heaves; the skull is through it; it hauls itself out by the forepaws and shakes
  rise: { sfx: { 0: 'grind', 2: 'groan' }, keys: [[8, stand({ h: -2, nod: -22, nk: [0, 30, 0], hd: [0, 4, 0], er: 1, jw: 0.3, tl: [-60, 0, 0], sunk: 20, f: () => [-6, 20], earth: [[-14, 34, 4, 1], [-2, 14, 5, 5]] })], [8, stand({ h: 6.4, nod: -30, hb: -8, nk: [0, 40, 0], hd: [0, -4, 0], er: 0.8, jw: 0.7, tl: [-60, 0, 0], sunk: 14, f: (i, s) => (i ? [-12, 14] : [16 + s * 2, 0, 60]), earth: [[-22, 24, 5, 1], [0, 10, 3, 5]] })], [8, stand({ h: 15, nod: -12, hb: -10, nk: [0, 30, 0], hd: [0, 4, 0], er: 0.4, jw: 0.4, f: (i, s) => (i ? [-16 + s * 2, 0, 40] : [15 + s * 2, 0]), earth: [[-24, 18, 4, 1], [-4, 8, 2, 5]] })], [6, stand({ h: 20, hd: [0, 14, 8], earth: [[-22, 12, 2, 1]] })]] },
  attack: { tell: [0, 'glint', 14, [18, -26, 10, 10]], sfx: { 0: 'groan', 2: 'gore' }, hit: { 2: [8, -30, 26, 22], 3: [8, -30, 26, 22] }, keys: [[16, crouch()], [5, stand({ ...RUN[1], nod: -14, h: 22, jw: 1, f: (i, s) => (i ? [-20 + s * 2, -3, 96] : [20 + s * 3, -12, 10]) })], [3, stand({ ...RUN[2], h: 22, nod: 0, jw: 1, nk: [0, 12, 2.6], f: (i, s) => (i ? [-27 + s * 2, -9, 130] : [23 + s * 3, -8, 24]) })], [8, stand({ h: 17, nod: 9, hb: -8, nk: [0, 8, 2], hd: [0, 10, 0], jw: 0.1, er: 0.8, tl: [14, -2, 1], f: feet(17, -13) })], [8, stand({ h: 20, nod: 4, hd: [0, 12, 0] })]] },
  dig: { tell: [1, 'heavy', 36, [-26, -34, 12, 12]], sfx: { 0: 'groan', 1: 'grind', 2: 'step', 3: 'grind', 4: 'step', 5: 'swing', 6: 'swing', 7: 'swing' }, ev: { 5: 'clod', 6: 'clod', 7: 'clod' }, pt: { 5: [-22, -13], 6: [-22, -13], 7: [-22, -13] }, keys: [[6, stand({ h: 19, nod: 12, nk: [0, 14, 0], hd: [0, 20, 0], er: 0.6, tl: [30, 6, 0.4] })], ...[0, 1, 2, 3].map((i) => [9, dig(i)]), ...[4, 5, 6].map((i) => [7, fling(i)]), [16, dig(3, { h: 17, nod: 14, tl: [20, 4, 0.4], hd: [0, 16, 0], jw: 0.6, f: feet(13, -13) })], [6, stand({ h: 20 })]] },
  guard: { sfx: { 0: 'knock' }, keys: [[4, stand({ h: 18.6, nod: 4, ar: 1, nk: [6, 6, 0], hd: [10, 32, 0], er: 0.7, hk: 0.5, f: feet(15, -12) })], [14, butt(0)], [14, butt(1)], [4, stand({ h: 18.6, nod: 4, ar: 1, nk: [6, 6, 0], hd: [10, 32, 0], er: 0.7, hk: 0.5, f: feet(15, -12) })]] },
  jolt: { sfx: {}, keys: [[4, butt(0, { x: -4, nod: 2, hd: [22, 44, 8], jw: 0.3 })], [5, butt(1, { x: -2 })], [3, stand({ h: 19 })]] },
  jump: { keys: [[6, crouch({ jw: 0.1 })], [6, stand({ ...RUN[1], nod: -18, f: (i, s) => (i ? [-19 + s * 2, -4, 96] : [15 + s * 3, -14, 10]) })], [6, stand({ ...RUN[2], nod: 12, h: 23, f: (i, s) => (i ? [-23 + s * 2, -14, 110] : [17 + s * 3, -5, 60]) })]] },
  land: { sfx: { 0: 'land' }, keys: [[4, stand({ h: 14.6, nod: 11, hb: -8, nk: [0, 12, 0], er: 0.6, tl: [14, -3, 1], f: feet(15, -13) })], [8, stand({ h: 19, nod: 4 })]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[4, stand({ x: -3, h: 21.4, nod: -13, nk: [0, 44, 0], hd: [0, -14, 14], jw: 1, er: 1, tl: [-50, -6, 0.4], f: (i, s) => (i ? [-11 + s * 2, 0, 60] : [14 + s * 3, -5, 40]) })], [8, stand({ x: -1, h: 18.4, nod: 7, nk: [0, 12, 0], hd: [0, 18, 0], jw: 0.3, er: 1, tl: [-50, -4, 0.4] })]] },
  death: { sfx: { 0: 'squeal', 2: 'thud', 3: 'knock' }, keys: [[4, stand({ x: -2, h: 22, nod: -16, nk: [0, 46, 0], hd: [0, -16, 16], jw: 1, er: 1, ey: 0, f: (i, s) => (i ? [-11 + s * 2, 0, 60] : [14 + s * 3, -8, 30]) })], [5, stand({ h: 13.6, nod: 18, hb: -6, rl: -14, nk: [0, 8, 0], hd: [0, 20, 0], jw: 0.6, er: 1, ey: 0, tl: [6, 4, 0.4], f: (i, s) => (i ? [-13 + s * 2, 0, 58] : [20 + s * 2, 0, 24]) })], [5, stand({ lies: 1, h: 8, nod: 4, rl: -36, nk: [0, 6, 0], hd: [0, 8, 30], jw: 0.6, er: 1, ey: 0, tl: [6, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-22 - 3, -9, 30, 4] : [-10, -0.8, 22, 10]) : [19 + s * 2, s < 0 ? -8 : -1, 10, s * 3 + 6]) })], [5, stand({ lies: 1, h: 6.6, nod: 1, hb: -7, rl: -52, nk: [0, 2, 0], hd: [0, 3, 48], jw: 0.7, er: 0.9, ey: 0, tl: [2, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-27, -3, 14, 6] : [-7, -0.6, 8, 11]) : [17 + s * 4, s < 0 ? -5 : -1, 4, 9]) })], [40, stand({ lies: 1, h: 6.2, nod: 0, hb: -9, rl: -56, nk: [0, 0, 0], hd: [0, 2, 52], jw: 0.6, er: 0.9, ey: 0, tl: [0, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-28, -1.6, 6, 6] : [-7, -0.6, 4, 11]) : [18 + s * 4, s < 0 ? -3.8 : -1, 0, 9]) })]] },
};
// a clod of somebody's grave, turning over
const clod = (i) => { const st = stage({ w: 13, h: 13, n: 4 }, { name: 'clod', j: i }), c = clay(st), o = st.P([0, -20]).map(Math.round), M = turn3([20, i * 90, 0]); c.body({ f: join(0.8, egg([-0.4, 0, 0], [3.4, 2.8, 2.8]), ball([1.8, -1.2, 0], 2)), at: [0, -20, 0], M, mid: [0, 0, 0], r: 6, R: EA, d: 1, lo: 2, th: STUFF.matte, id: 1 }); c.body({ f: bar([1, 0.6, 1.6], [4.2, 1.8, 1], 0.9, 0.7), at: [0, -20, 0], M, mid: [2, 1, 1], r: 4, R: BO, d: 2, lo: 2, th: BONE, id: 2 }); c.bake(); const L = st.frame.img; L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { clod: [0, 1, 2, 3].map(clod) } });
