// The Gaunt Hound, remade: a starved coursing hound the colour of old slate, all ribs and hocks, a broken chain at its iron collar. The same
// long wolfish head, the red gums, the one hot eye; now with a dog's bones in it, and hair along its spine that stands up when it means it.
import { stage, clay, egg, ball, bar, rope, slab, join, cut, ring, STUFF, PAL, INK, bakeTable, S, TAU, lerp, turn3, go, mul } from '../small/_small.mjs';
import { dog, hair, trot, rnd } from '../small/_dog.mjs';
const { FOES_BEASTS: BE, ENV: E } = PAL, HO = BE.hound, IR = E.iron, PT = BE.petal, TK = BE.tusk, EM = BE.ember, K0 = INK;
export const K = { w: 14, h: 28, back: -90, fore: 35 };
const COAT = [0.1, 0.27, 0.47, 0.68, 0.9], X0 = [13, -15], HK = 1.18;
const D = {
  R: HO, th: COAT, h: 23.6, cx: 8, back: 9.6, hk: HK, neck: 8, jaw: [1.6, 2.2, 0], tl: [-34, 5, 0.6], hz: 4.4, fz: 3.6, sw: 3.8, paw: 1.75, meta: 7.4, past: 3.4,
  hind: [9.6, 9.6], hr: [4.4, 2.5, 1.45], fore: [8.4, 9], fr: [3, 2, 1.35], claw: BE.claw,
  tail: { n: 8, l: 2.6, r: (t) => lerp(1.5, 0.7, t), tone: (d) => ((d % 3.6) < 0.9 ? -1 : 0) },
  leg: ({ x, y, z, ny, nx }, i, s) => (s < 0 ? 0 : ny < -0.4 || (i && nx > 0.5 && y < -13) ? 1 : S(y * 0.9 + x * 0.6) > 0.86 ? -1 : 0),
  trunk(c, { T, B, b, L, N, p }) {
    const h = p.hk || 0, o = { at: T.at, M: T.M, R: HO, th: COAT, lo: 0 }, n0 = [5.6, -3, 0], n1 = N.p([L - 0.6, 0.4, 0]), nl = ((q) => { const d = q.map((v, i) => v - T.at[i]), M = T.M; return [0, 1, 2].map((j) => M[0][j] * d[0] + M[1][j] * d[1] + M[2][j] * d[2]); }), NE = nl(n1), pel = nl(B.p([-9.4, -0.6, 0])), rmp = nl(B.p([-13.4, 0.6, 0])), lo = nl(B.p([0, 0, 0])), hip = nl(B.p([-7, -4.4, 0]));
    // the barrel: deep keel, tucked loin, the croup falling to the tail; the withers and the points of the hips stand up through it
    const ch = c.body({ ...o, f: join(1.6, egg([0, 1, 0], [9.6, 8.2, 5.2], [0, 8, 0]), egg([5, -1.4, 0], [5, 6.4, 4.4]), egg([1.6, -6.2, 0], [5, 2.6, 2.4]), bar([-5, -2.4, 0], lo, 5, 4), bar(lo, pel, 4, 5), egg(rmp, [4.4, 4.6, 4.2]), ball(hip, 2.2), bar(n0, NE, 5.4, 4)), mid: [-5, -1, 0], r: 31, id: 10, tone: ({ x, y, z, v, nz, ny }) => {
      const bx = x > NE[0] - 9 && y < -4 && x > 4, u = -x, fl = hair(u + y * 0.7, y - u * 0.24, 5.4, 1.5, 0.26);
      if (x > -9.4 && x < 2.6 && y > -2.2 && y < 5.4 - Math.max(0, -x - 4) * 0.7 && nz > 0.1) { const k = (x + 40 + y * 0.34) % 2.9; return k < 1.15 ? { c: HO[1] } : k < 2.3 ? 2 : 0; }   // ribs
      return ny < -0.55 ? Math.max(1, fl) : fl; } });
    // the collar, and the end of its chain
    const cM = mul(N.M, turn3([0, 90, 0])), col = c.body({ at: N.p([2.6, 0.2, 0]), M: N.M, f: (x, y, z) => { const r = Math.hypot(y, z); return Math.max(Math.abs(r - 5.4) - 0.8, Math.abs(x) - 1.7); }, mid: [0, 0, 0], r: 7.4, R: IR, d: 0, lo: 1, th: STUFF.metal, id: 12, tone: ({ x }) => (Math.abs(x) > 1.1 ? -1 : 0) });
    for (const a of [-60, 10, 80, 150]) { const q = [2.6, S(a / 57.3) * 6, Math.cos(a / 57.3) * 6], e = [2.6, S(a / 57.3) * 8.2, Math.cos(a / 57.3) * 8.2]; c.body({ at: N.at, M: N.M, f: bar(q, e, 1.1, 0.3), mid: q, r: 4, R: IR, d: 1, lo: 2, th: STUFF.metal, id: 13 }); }
    { let q = N.p([2.8, 6.6, 1.6]); const sw = p.ch || 0; for (let i = 0; i < 4; i++) { const a = (90 + sw * (i + 1) * 9) / 57.3, e = [q[0] + Math.cos(a) * 2.3, Math.min(-0.8, q[1] + S(a) * 2.3), q[2] + 0.2]; c.body({ at: [0, 0, 0], f: i & 1 ? bar(q, e, 0.7) : join(0, bar([q[0] - 0.7, q[1], q[2]], [e[0] - 0.7, e[1], e[2]], 0.5), bar([q[0] + 0.7, q[1], q[2]], [e[0] + 0.7, e[1], e[2]], 0.5)), mid: q, r: 4, R: IR, d: 1 - (i & 1), lo: 2, th: STUFF.metal, id: 14 + (i & 1), ghost: true }); q = e; } }
    // the hackles: locks along the spine, laid back, or up
    const sp = [NE[0] - 3, NE[1] - 3.6], P = [[lerp(5.6, NE[0], 0.5), lerp(-3, NE[1], 0.5) - 4.6], [4.4, -8.2], [1, -8.6], [-2.6, -7.8], [-6, -6.6 - (p.ar || 0) * 0.5], [lo[0] - 1, lo[1] - 4], [lo[0] - 4.6, lo[1] - 4.2]];
    for (const [i, [x, y]] of P.entries()) { const l = (2.4 + h * 3.4) * [0.8, 1, 1.1, 1, 0.9, 0.7, 0.6][i], a = (168 + h * 46 + (i & 1) * 8) / 57.3; c.body({ ...o, f: bar([x + 0.8, y + 1.2, 0], [x + Math.cos(a) * (l + 1.4), y + S(a) * l * 1.0 - 0.2, 0], 1.6, 0.3), mid: [x, y, 0], r: l + 3, d: -1 + (h > 0.5 ? 0 : 0), id: 16 + (i & 1), tone: () => 0 }); }
  },
  head(c, { H, J, N, T, p }) {
    const jw = p.jw || 0, er = p.er || 0, o = { at: H.at, M: H.M, k: HK, R: HO, th: COAT, lo: 1 }, hp = (q) => H.p(q.map((v) => v * HK));
    const ear = (s) => { const a = lerp(0, 64, er); c.body({ at: hp([-1.6 + (s < 0 ? 3.4 : 0), -3.4, s * 2.3]), k: HK, M: mul(H.M, turn3([s * 16, -a - 6, s * 8])), f: slab([[-2, 1.4], [-0.9, -3.4], [0.5, -6.4], [1.7, -2.6], [2.2, 1.4]], 0.95, 0.6), mid: [0, -2, 0], r: 6, R: HO, d: s < 0 ? -1 : 0, lo: s < 0 ? 0 : 1, th: COAT, id: s < 0 ? 8 : 32, tone: ({ x, y }) => (s > 0 && x > 0.2 - y * 0.02 && y > -4 && y < 0.6 && x < 1.3 ? -2 : 0) }); };
    ear(-1);
    // the lower jaw, gums and teeth
    const jb = c.body({ at: J.at, M: J.M, k: HK, R: HO, th: COAT, lo: 0, d: -1, f: join(0.5, bar([-1.4, 0.4, 0], [4, 1.2, 0], 1.9, 1.4), bar([4, 1.2, 0], [10.2, 0.6, 0], 1.4, 1)), mid: [4, 1, 0], r: 8, id: 28, tone: ({ y, x }) => (y < 0.5 - x * 0.02 && x > 2 ? { c: PT[3] } : 0) });
    if (jw > 0.25) c.body({ at: H.at, M: H.M, k: HK, f: bar([1, 1.6, 0], [6, 2.4 + jw * 2, 0], 1.5, 1), mid: [4, 2, 0], r: 6, R: PT, id: 27, d: 0, tone: () => ({ c: PT[1] }) });
    // the long skull
    const h = c.body({ ...o, f: join(1, egg([0, -0.8, 0], [4.5, 4, 3.7]), egg([-1, 1.4, 0], [3.4, 3.2, 3.2]), bar([3.4, -0.4, 0], [11.4, 0.8, 0], 2.7, 1.75), bar([2.6, -2.4, 1.9], [4.4, -1.7, 1.7], 0.95, 0.7)), mid: [4, 0, 0], r: 10.4, id: 30, tone: ({ x, y, z, ny, nz }) => (y > 1.5 + (x > 4 ? 0 : 0.4) && x > 2.6 ? { c: PT[1] } : x < 1.6 ? hair(-x + y * 0.6, y, 4, 1.4, 0.28) : x > 5 && ny > 0.35 ? -1 : x > 6 && x < 10.6 && Math.abs(y - 0.1 - (x & 1) * 0.5) < 0.5 && nz > 0.7 ? -1 : 0) });
    c.body({ at: H.at, M: H.M, k: HK, f: ball([12.6, 0.1, 0], 1.35), mid: [12.6, 0, 0], r: 3, R: BE.sting, d: 1, th: STUFF.wet || STUFF.matte, id: 31 });
    // teeth: a fang and four more above, two below, each its own two pixels
    const T0 = TK[3], T1 = TK[2]; for (const [x, l] of [[10.9, 3], [8.9, 1], [7.1, 2], [5.4, 1], [3.9, 1]]) c.dot(h, [x, 1.5, 1.2], Array.from({ length: l }, (_, i) => [0, i + 1, i ? T1 : T0]), 9);
    if (jw > 0.15) for (const [x, l] of [[9.6, 2], [6.4, 1]]) c.dot(jb, [x, -0.6, 1], Array.from({ length: l }, (_, i) => [0, -i, i ? T0 : T1]), 9);
    c.dot(h, p.rl ? [3, -1, 3] : [3.4, -1.1, 2.6], p.ey === 0 ? [[-1, 0, K0], [0, 0, K0], [1, 0, K0]] : [[-1, -1, K0], [0, -1, K0], [1, -1, K0], [-1, 0, K0], [0, 0, EM[5]], [1, 0, EM[3]], [0, 1, HO[1]], [1, 1, HO[1]]], 6, [30]);
    ear(1);
  },
};
export const paint = (st, f, p) => { const c = clay(st), q = dog(c, p, D), { box: b } = c.bake(), x = p.x || 0; return { lies: p.lies, body: p.body || [Math.max(b[0], x - 20), Math.max(b[1], -34), 40, Math.min(34, b[3])], keep: (v) => v === EM[5] || v === EM[3] || v === TK[3] || v === TK[2] }; };
const feet = (a, b, y = 0) => (i, s) => [(i ? b : a) + (s < 0 ? (i ? 5 : 3.4) : i ? -1.6 : -1), y];
const stand = (o = {}) => ({ h: 23.6, nod: 1, nk: [0, 18, 0], hd: [0, 14, 0], jw: 0.42, f: feet(X0[0], X0[1]), ...o });
// the run: gathered under itself, thrown open; hind pair, then fore pair
const RUN = [
  { h: 23, nod: -4, ar: 1.6, hb: 14, f: (i, s) => (i ? [-6 + s * 2, -1, 52] : [9 + s * 3, -9, 20]), nk: [0, 24, 0] },
  { h: 24, nod: -8, ar: 0.6, hb: 4, f: (i, s) => (i ? [-12 + s * 2, 0, 66] : [18 + s * 3, -11, 14]), nk: [0, 22, 1] },
  { h: 25, nod: -4, ar: -1, hb: -8, f: (i, s) => (i ? [-24 + s * 2, 0, 100] : [25 + s * 3, -9, 20]), nk: [0, 14, 2] },
  { h: 25, nod: 2, ar: -1.4, hb: -12, f: (i, s) => (i ? [-32 + s * 2, -6, 130] : [26 + s * 3, -4, 40]), nk: [0, 8, 2.4] },
  { h: 24, nod: 5, ar: -0.8, hb: -6, f: (i, s) => (i ? [-30 + s * 2, -11, 120] : [21 + s * 4, 0, 74]), nk: [0, 8, 1.6] },
  { h: 23, nod: 6, ar: 0.4, hb: 4, f: (i, s) => (i ? [-20 + s * 2, -11, 84] : [12 + s * 4, 0, 96]), nk: [0, 14, 0.6] },
  { h: 22.4, nod: 4, ar: 1.6, hb: 14, f: (i, s) => (i ? [-10 + s * 2, -8, 56] : [3 + s * 4, -1, 120]), nk: [0, 20, 0] },
  { h: 22.4, nod: 0, ar: 2.2, hb: 18, f: (i, s) => (i ? [-3 + s * 2, -4, 46] : [2 + s * 4, -6, 100]), nk: [0, 24, 0] }].map((k, i) => ({ hd: [0, 6 - (i % 3), 0], jw: 0.6, er: 0.8, tl: [[-6, 2, 1], [0, 1, 1], [8, -3, 1], [14, -5, 1], [10, -4, 1], [2, 0, 1], [-6, 2, 1], [-10, 3, 1]][i], ch: -3, ...k }));
// flat to the ground before it springs: chest down, haunches up, the lips drawn back
const crouch = (o = {}) => stand({ h: 15.4, nod: 5, hb: -8, ar: 0.6, nk: [0, 4, 0], hd: [0, 4, 0], jw: 0.8, er: 1, tl: [12, 6, 0.4], f: feet(17, -13), hk: 0.5, ...o });
// down on its belly like a creeping cat, the tail straight up behind it
const creep = (i, o = {}) => stand({ h: 9.6 + (i & 1) * 0.5, nod: 1, hb: 3, ar: -0.4, nk: [0, -8, 1 + (i & 1)], hd: [0, -2, 0], jw: 0.5 + (i & 1) * 0.4, er: 1, tl: [82 + (i & 1) * 8, -4, 0.4], f: (k, s) => (k ? [-15 + (s < 0 ? 5 : -1), 0, 34] : [18 + (s < 0 ? 3.4 : -1), 0, 40]), hk: 0.8, ch: 4, ...o });
const dash = (i) => stand({ h: 12, nod: 1, hb: [6, -8, 4][i], ar: [1, -1, 0.4][i], nk: [0, -3, 2.6], hd: [0, -2, 0], jw: 1, er: 1, tl: [[20, -2, 1], [8, 2, 1], [16, 0, 1]][i], ch: -7, hk: 0.6, f: (k, s) => (k ? [[-10, -30, -20][i] + s * 2, [0, -3, -5][i], [50, 128, 90][i]] : [[17, 14, 6][i] + s * 4, [-2, 0, -2][i], [40, 66, 100][i]]) });
// its head goes down behind the iron, its back goes up, and every hair on it
const bristle = (i, o = {}) => stand({ h: 20.4, nod: 13, ar: 3.4, hb: 16, nk: [0, -34, -3], hd: [0, 40, 0], jw: 0.2, er: 1, tl: [-62, -4, 0.4], hk: 1, f: feet(13, -11), ch: 1, ...(i ? { h: 20 } : {}), ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [[7, 7, 7, 7, 12, 8][i], stand([{}, { h: 23.2 }, { h: 22.9, ch: 1 }, { h: 23.2 }, { h: 23.2, nk: [0, 30, 0], hd: [0, 4, 0], jw: 0, er: -0.1, tl: [-20, 4, 0.6] }, { h: 23.4, nk: [0, 24, 0], hd: [0, 8, 0], jw: 0.2 }][i])]) },
  walk: { loop: true, speed: 0.8, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, stand({ h: 23.4 - (i % 4 === 0 ? 0.7 : i % 4 === 2 ? -0.4 : 0), nk: [0, 12 + S((i / 4) * TAU) * 2, 0], hd: [0, 12, 0], f: trot(i / 8, 8.3, 4.6, [13, -15]), tl: [-28 + S((i / 8) * TAU) * 5, 4, 0.8], ch: S((i / 4) * TAU) * 2 })]) },
  run: { loop: true, speed: 2.667, keys: RUN.map((k) => [3, stand(k)]) },
  jump: { keys: [[6, crouch({ jw: 0.2, hk: 0 })], [6, stand({ ...RUN[1], nod: -20, h: 25, f: (i, s) => (i ? [-24 + s * 2, -3, 96] : [17 + s * 3, -16, 10]) })], [6, stand({ ...RUN[4], nod: 14, h: 26, f: (i, s) => (i ? [-28 + s * 2, -16, 110] : [20 + s * 3, -5, 60]) })]] },
  land: { sfx: { 0: 'land' }, keys: [[4, stand({ h: 16, nod: 12, hb: -10, ar: 1, nk: [0, 10, 0], er: 0.6, tl: [14, -3, 1] })], [8, stand({ h: 20.4, nod: 5, tl: [-10, 2, 1] })]] },
  // it flattens itself, and springs
  attack: { tell: [1, 'glint', 14, [16, -24, 10, 10]], sfx: { 0: 'groan' }, keys: [[4, crouch({ h: 19, jw: 0.4 })], [18, crouch({ x: -4, h: 15, nod: -3, hb: -15, nk: [0, 8, -2], hd: [0, 2, 0], tl: [-22, -9, 0.6], f: feet(19, -9), hk: 0.8 })], [4, crouch({ x: -5, h: 14, nod: -4, hb: -16, nk: [0, 6, -2.4], hd: [0, 2, 0], tl: [-10, -9, 0.6], f: feet(19, -9), hk: 1 })], [3, stand({ ...RUN[1], h: 21, nod: -18, jw: 0.9, f: (i, s) => (i ? [-20 + s * 2, 0, 88] : [20 + s * 3, -11, 10]) })]] },
  pounce: { loop: true, keys: [[4, stand({ ...RUN[2], h: 24, jw: 1, hk: 0.6, nod: -6, f: (i, s) => (i ? [-34 + s * 2, -8, 134] : s > 0 ? [23, -10, 26] : [31, -18, -6]) })], [4, stand({ ...RUN[3], h: 24, jw: 0.8, hk: 0.6, nod: 0, f: (i, s) => (i ? [-35 + s * 2, -11, 146] : s > 0 ? [24, -5, 46] : [32, -12, 8]) })]] },
  // and the other way it comes at a man: under his guard, along the floor, for the heels of him
  heel: { tell: [1, 'heavy', 36, [-24, -34, 12, 12]], sfx: { 0: 'groan', 3: 'groan', 5: 'dash' }, hit: Object.fromEntries([5, 6, 7, 8, 9, 10, 11, 12, 13].map((i) => [i, [6, -15, 32, 15]])), go: { 5: 4.2, 6: 4.2, 7: 4.2, 8: 4.2, 9: 4.2, 10: 4.2, 11: 4.2, 12: 4, 13: 2.6 }, keys: [[6, crouch({ jw: 0.4, tl: [40, 2, 0.4] })], ...[0, 1, 2, 3].map((i) => [9, creep(i)]), ...[0, 1, 2, 0, 1, 2, 0, 1].map((i) => [4, dash(i)]), [4, stand({ h: 14, nod: 6, nk: [0, 0, 1], hd: [0, 0, 0], jw: 0, er: 0.8, f: feet(17, -13), tl: [10, 0, 1] })], [18, stand({ h: 18, nod: 6, hd: [0, 14, 0], nk: [0, 6, 0], jw: 0.7, er: 0.4 })], [6, stand({ h: 22 })]] },
  guard: { sfx: { 0: 'groan' }, keys: [[4, stand({ h: 22, ar: 1.6, nk: [0, 0, -1], hd: [0, 26, 0], er: 0.6, hk: 0.5 })], [14, bristle(0)], [14, bristle(1)], [4, stand({ h: 22, ar: 1.6, nk: [0, 0, -1], hd: [0, 26, 0], er: 0.6, hk: 0.5 })]] },
  jolt: { sfx: {}, keys: [[4, bristle(0, { x: -4, nod: 5, h: 19.4, nk: [0, -26, -4], ch: 6 })], [5, bristle(1, { x: -2, nod: 15, ch: 3 })], [3, stand({ h: 22, ar: 1 })]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[3, stand({ x: -3, h: 23.4, nod: -13, ar: 1, nk: [0, 44, 0], hd: [0, -8, 14], jw: 1, er: 1, ey: 0, tl: [-60, -6, 0.4], f: (i, s) => (i ? [-13 + s * 2, 0, 60] : [15 + s * 3, -5, 40]), ch: -8 })], [6, stand({ x: -1, h: 20, nod: 7, nk: [0, 4, 0], hd: [0, 24, 0], jw: 0.3, er: 1, tl: [-60, -4, 0.4] })]] },
  // its forelegs go from under it; it rolls on its side with its legs out, and its head comes down last
  death: { sfx: { 0: 'squeal', 2: 'thud' }, keys: [[4, stand({ x: -2, h: 24, nod: -16, nk: [0, 46, 0], hd: [0, -14, 16], jw: 1, er: 1, ey: 0, f: (i, s) => (i ? [-13 + s * 2, 0, 60] : [16 + s * 3, -8, 30]), ch: -8 })], [5, stand({ h: 15, nod: 18, hb: -6, rl: -14, nk: [0, 8, 0], hd: [0, 22, 0], jw: 0.6, er: 1, ey: 0, tl: [6, 4, 0.4], f: (i, s) => (i ? [-15 + s * 2, 0, 58] : [22 + s * 2, 0, 24]) })], [5, stand({ lies: 1, h: 8.4, nod: 5, rl: -40, nk: [0, 6, 0], hd: [0, 8, 34], jw: 0.6, er: 1, ey: 0, tl: [6, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-25 - 3, -10, 30, 4] : [-10, -0.8, 22, 10]) : [22 + s * 2, s < 0 ? -9 : -1, 10, s * 3 + 6]) })], [5, stand({ lies: 1, h: 6.8, nod: 1, hb: -7, rl: -58, nk: [0, 2, 0], hd: [0, 3, 54], jw: 0.5, er: 0.9, ey: 0, tl: [2, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-31, -3, 14, 6] : [-9, -0.6, 8, 11]) : [20 + s * 5, s < 0 ? -6 : -1, 4, 9]) })], [40, stand({ lies: 1, h: 6.4, nod: 0, hb: -9, rl: -62, nk: [0, 0, 0], hd: [0, 2, 58], jw: 0.42, er: 0.9, ey: 0, tl: [0, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-32, -1.6, 6, 6] : [-9, -0.6, 4, 11]) : [21 + s * 5, s < 0 ? -4.6 : -1, 0, 9]) })]] },
};
export const bakeKind = (only) => bakeTable(K, paint, TABLE, only);
