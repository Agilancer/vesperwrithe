// The Menagerie Leopard, remade: a snow-grey leopard out of a broken cage. Bones first, as a great cat has them: shoulder blades that ride up
// through the back as it creeps, a deep soft belly, heavy paws, a short square muzzle in a white ruff, and a tail as long as the rest of it.
// Its rosettes are laid on the hide in rows, open rings on the flank and plain spots on the legs and face.
import { stage, clay, egg, ball, bar, slab, join, PAL, INK, bakeTable, S, TAU, lerp, turn3, mul } from '../small/_small.mjs';
import { dog, trot, rnd } from '../small/_dog.mjs';
import { whip, streaks } from '../small/_dead.mjs';
const { FOES_BEASTS: BE, FOES_ELEMENTS: FE, PACK, HERO } = PAL, DU = PACK.dun.slice(0, 7), PT = BE.petal, IV = BE.tusk, EY = FE.gaze, K0 = INK, WH = BE.tusk;
export const K = { w: 16, h: 28, back: -90, fore: 44 };
const COAT = [0.1, 0.27, 0.47, 0.7, 0.93], X0 = [15, -16], HK = 1.12, SM = [IV[3], IV[2], IV[1]];
// a rosette: a ring with a gap in it, rows staggered; -1 the ring, +1 its middle, 0 between
const rosette = (u, v, c = 5.4, r = 1.75) => { const j = Math.floor(v / (c * 0.82) + 100), uu = u + (j & 1 ? c / 2 : 0), i = Math.floor(uu / c + 100), k = rnd(i, j), du = uu - (i - 100 + 0.5 + (k - 0.5) * 0.24) * c, dv = v - (j - 100 + 0.5 + (rnd(j, i) - 0.5) * 0.2) * c * 0.82, d = Math.hypot(du, dv * 1.1); if (d > r + 0.75) return 0; if (d < r - 0.45) return 1; const a = Math.atan2(dv, du) + k * TAU; return S(a) > 0.82 ? 0 : -1; };
const spot = (u, v, c = 3.4, r = 0.85) => { const j = Math.floor(v / c + 100), uu = u + (j & 1 ? c / 2 : 0), i = Math.floor(uu / c + 100); return Math.hypot(uu - (i - 99.5) * c, v - (j - 99.5) * c) < r + rnd(i, j) * 0.3; };
const D = {
  R: DU, th: COAT, h: 22.4, cx: 9, back: 11, hk: HK, neck: 7.4, jaw: [1.2, 2.4, 0], tl: [-20, -5, 0.6], hz: 4.8, fz: 4.4, sw: 4.4, paw: 2.3, meta: 6.4, past: 2.8,
  hind: [9.4, 9.2], hr: [5.4, 3.4, 2.1], fore: [8, 8.4], fr: [4.2, 3, 2.3],
  tail: { n: 13, l: 3, r: (t) => (t > 0.8 ? 1.75 : lerp(2, 1.6, t)), tone: (d) => (d > 30 ? { c: DU[1] } : ((d + 0.6) % 5) < 1.7 && d > 6 ? { c: DU[1] } : 0) },
  leg: ({ x, y, z, ny }, i, s) => (y > -2.4 ? (ny < -0.3 ? 1 : 0) : spot(x + z * 0.5, y) ? { c: DU[s < 0 ? 0 : 1] } : ny < -0.4 ? 1 : 0),
  trunk(c, { T, B, L, N, p }) {
    const o = { at: T.at, M: T.M, R: DU, th: COAT, lo: 0 }, M = T.M, nl = (q) => { const d = q.map((v, i) => v - T.at[i]); return [0, 1, 2].map((j) => M[0][j] * d[0] + M[1][j] * d[1] + M[2][j] * d[2]); }, NE = nl(N.p([L - 0.4, 0.6, 0])), n0 = [5.4, -2, 0], pel = nl(B.p([-9, -0.6, 0])), rmp = nl(B.p([-12.4, 0.4, 0])), lo = nl(B.p([0, 0.4, 0])), sb = p.sb ?? 0;
    c.body({ ...o, f: join(1.8, egg([0, 1, 0], [9.4, 8.2, 6.4], [0, 6, 0]), egg([5.4, 0, 0], [5.4, 6.8, 5.6]), bar([-5, 0.4, 0], lo, 6, 5.4), bar(lo, pel, 5.4, 6), egg(rmp, [5.2, 5.6, 5.4]), bar(n0, NE, 6, 4.6), egg([2.4, -7 - sb, 2.6], [3.2, 2.2, 1.7])), mid: [-6, 0, 0], r: 31, id: 10, ramps: [WH], tone: ({ x, y, z, nz, ny }) => {
      if (p.up && y > 1.6 && x < 7) return ((x * 0.9 + y * 0.5 + 40) % 3.4) < 0.9 ? 0 : y > 4.6 ? 3 : 2;
      if (ny > 0.62 && y > 3) return 1;                                     // the pale belly
      if (x > NE[0] - 7 && y > NE[1] + 1.4 && x > 6) return p.up ? (((x * 0.5 + y + 40) % 2.8) < 0.9 ? 0 : 2) : 1;              // the bib
      const up = ny < -0.5 ? 1 : 0, q = x > 6 ? (spot(x, y, 3.6, 0.9) ? -1 : 0) : rosette(x * 0.98 + 30, y + 30 - x * 0.05);
      return q < 0 ? { c: DU[nz < -0.2 || ny > 0.4 ? 0 : 1] } : q > 0 ? (up ? 0 : -1) : up; } });
  },
  head(c, { H, J, p }) {
    const jw = p.jw || 0, er = p.er || 0, o = { at: H.at, M: H.M, k: HK, R: DU, th: COAT, lo: 1, ramps: [WH, PT] }, hp = (q) => H.p(q.map((v) => v * HK));
    const ear = (s) => c.body({ at: hp([-2.2 + (s < 0 ? 3 : 0) - er * 1.2, -3.6 + er * 1.1, s * 2.6]), k: HK, M: mul(H.M, turn3([s * 14, -er * 52, s * 10])), f: join(0.3, slab([[-1.9, 1.2], [-1.6, -1.6], [-0.4, -2.7], [0.9, -2.3], [1.7, 0.2], [1.7, 1.4]], 0.9, 0.6)), mid: [0, -0.6, 0], r: 4, R: DU, d: s < 0 ? -2 : 0, lo: 0, th: COAT, id: s < 0 ? 8 : 33, tone: ({ x, y }) => (s > 0 && x > -0.4 && x < 1.1 && y > -1.6 ? { c: DU[1] } : s > 0 ? 1 : 0) });
    ear(-1);
    if (jw > 0.2) c.body({ at: H.at, M: H.M, k: HK, f: bar([1.4, 1.8, 0], [5, 2.4 + jw * 1.6, 0], 1.9, 1.5), mid: [3, 2, 0], r: 6, R: PT, id: 27, tone: () => ({ c: PT[jw > 0.6 ? 2 : 1] }) });
    const jb = c.body({ at: J.at, M: J.M, k: HK, R: DU, th: COAT, lo: 1, d: 1, f: join(0.5, bar([-1.8, -0.4, 0], [3, 1, 0], 2.2, 1.9), egg([4.4, 0.8, 0], [1.8, 1.4, 1.8])), mid: [2.4, 0.6, 0], r: 6.6, id: 28, ramps: [PT], tone: ({ y }) => (y < -0.4 && jw > 0.2 ? { c: PT[3] } : 0) });
    // the skull: broad and round, a short square muzzle with the whisker pads on it, a ruff of white hair behind the jaw
    const h = c.body({ ...o, f: join(1, egg([-0.4, -1, 0], [4.8, 4.4, 4.4]), egg([-1.6, 1.8, 0], [3.8, 3.4, 4.4]), bar([2.6, 0, 0], [6.4, 0.6, 0], 2.7, 2.1), egg([6, 1.2, 1], [1.7, 1.4, 1.5]), bar([-3, 3, 3], [-4.6, 5.4, 2.6], 1.6, 0.4)), mid: [1.6, 0, 0], r: 8.6, id: 30, tone: ({ x, y, z, ny }) => (y > 0.9 && x > 3 ? { R: WH, d: 1 } : y > 2 + (x > 0 ? 0.6 : 0) ? 2 : x > 4.4 && y < -0.2 ? 1 : x > -4 && x < 2 && y < -1.4 && spot(x + 0.6, y, 2.9, 0.6) ? { c: DU[1] } : ny < -0.4 ? 1 : 0) });
    c.body({ at: H.at, M: H.M, k: HK, f: egg([8.2, -0.7, 0], [1.1, 1, 1.3]), mid: [8.2, -0.7, 0], r: 2.6, R: BE.sting, d: 1, id: 31 });
    c.dot(h, [7.4, 1.5, 1.6], jw > 0.2 ? [[-3, 0, K0], [-2, 0, K0], [-1, 0, K0], [0, 0, K0]] : [[-4, 1, K0], [-3, 1, K0], [-2, 0, K0], [-1, 0, K0], [0, 0, K0]], 14, [28, 30, 27]);
    if (jw > 0.2) { c.dot(h, [7, 1.9, 1.4], [[0, 0, IV[3]], [0, 1, IV[3]], [0, 2, IV[2]], [-3, 0, IV[2]]], 20, [27, 28, 30]); if (jw > 0.5) c.dot(jb, [4.4, -0.6, 1.2], [[0, 0, IV[3]], [0, -1, IV[3]]], 20, [27, 28, 30]); }
    // the eye in its black tear line
    c.dot(h, p.rl ? [2.4, -1.2, 4] : [2.9, -1.2, 3.4], p.ey === 0 ? [[-1, 0, K0], [0, 0, K0], [1, 1, K0]] : [[-2, -1, K0], [-1, -1, K0], [0, -1, K0], [-1, 0, EY[3]], [0, 0, EY[2]], [1, 0, K0], [1, 1, K0], [-2, 0, K0], [2, 2, K0]], 14, [30, 28]);
    ear(1);
  },
};
// what the claws leave: three thin bone-pale lines, each 2 px at its head
const track = (st, q, r, a0, a1) => (L) => { const [x, y] = st.P(q), g = Math.PI / 180, n = Math.ceil((Math.abs(a1 - a0) * g * r) * 2); for (let i = 0; i <= n; i++) { const t = i / n, a = lerp(a0, a1, t) * g; for (const d of t > 0.72 ? [0, -1] : [0]) { const u = Math.floor(x + Math.cos(a) * (r + d)), v = Math.floor(y + S(a) * (r + d)); if (!L.a(u, v)) L.px(u, v, t > 0.6 ? IV[3] : t > 0.28 ? IV[2] : IV[1]); } } };
export const paint = (st, f, p) => { const c = clay(st); dog(c, p, p.cl ? { ...D, claw: IV.slice(1), clawn: 3 } : D); const { box: b } = c.bake(), x = p.x || 0, cuts = p.cut ? (p.cut[0].length ? p.cut : [p.cut]) : [];
  return { after: cuts.length || p.air ? (L) => { for (const q of cuts) for (const k of [0, 1, 2]) track(st, [q[0], -q[1]], q[2] - k * 4, q[3] + k * 5, q[4] - k * 2)(L); if (p.air) streaks(st, p.air, SM)(L); } : undefined, lies: p.lies, body: p.body || [Math.max(b[0], x - 21), Math.max(b[1], p.up ? -56 : -34), 42, Math.min(p.up ? 56 : 34, b[3])], keep: (v) => v === EY[3] || v === EY[2] || v === IV[3] }; };
const feet = (a, b, y = 0) => (i, s) => [(i ? b : a) + (s < 0 ? (i ? 6 : 4) : i ? -2 : -1), y];
const stand = (o = {}) => ({ h: 22.4, nod: 1, hb: -2, nk: [0, 10, 0], hd: [0, 4, 0], jw: 0, f: feet(X0[0], X0[1]), ...o });
// the creep: long, low and slow, a shoulder blade standing up over whichever foot is planted
const creep = (i, n, o = {}) => { const t = i / n, s = S(t * TAU * 2); return stand({ h: 19.4 + s * 0.3, nk: [0, -4, 1.4], hd: [0, 2, 0], er: 0.2, sb: 0.8 + Math.abs(S(t * TAU)) * 1.4, f: trot(t, 7.6, 3.6, [15, -16], 0.58), tl: [-22 + S(t * TAU) * 4, 4 + s, 0.8], ...o }); };
// the bound: hind feet past the fore, then thrown out long
const RUN = [
  { h: 20.4, nod: -6, ar: 2.4, hb: 18, f: (i, s) => (i ? [-3 + s * 2, -1, 52] : [10 + s * 3, -9, 20]), nk: [0, 12, 0] },
  { h: 22, nod: -10, ar: 0.8, hb: 6, f: (i, s) => (i ? [-10 + s * 2, 0, 66] : [21 + s * 3, -11, 14]), nk: [0, 12, 1] },
  { h: 23.4, nod: -5, ar: -1, hb: -8, f: (i, s) => (i ? [-24 + s * 2, 0, 100] : [28 + s * 3, -9, 20]), nk: [0, 8, 2] },
  { h: 23.6, nod: 2, ar: -1.6, hb: -14, f: (i, s) => (i ? [-34 + s * 2, -6, 130] : [28 + s * 3, -4, 40]), nk: [0, 4, 2.4] },
  { h: 22, nod: 6, ar: -0.8, hb: -7, f: (i, s) => (i ? [-32 + s * 2, -11, 120] : [22 + s * 4, 0, 74]), nk: [0, 4, 1.6] },
  { h: 20.6, nod: 7, ar: 0.6, hb: 4, f: (i, s) => (i ? [-20 + s * 2, -10, 84] : [12 + s * 4, 0, 96]), nk: [0, 6, 0.6] },
  { h: 19.6, nod: 4, ar: 2.2, hb: 18, f: (i, s) => (i ? [-9 + s * 2, -7, 56] : [3 + s * 4, -1, 120]), nk: [0, 8, 0] },
  { h: 19.6, nod: -1, ar: 2.8, hb: 22, f: (i, s) => (i ? [-1 + s * 2, -4, 46] : [3 + s * 4, -6, 100]), nk: [0, 10, 0] }].map((k, i) => ({ hd: [0, 3 - (i % 3), 0], er: 0.6, tl: [[-10, 4, 1], [-4, 2, 1], [6, -2, 1], [14, -5, 1], [12, -5, 1], [4, -1, 1], [-6, 3, 1], [-12, 5, 1]][i], ...k }));
// down on its elbows, haunches up and wriggling, the tail lashing: it is going to spring
const crouch = (o = {}) => stand({ h: 13.4, nod: -3, hb: -13, ar: 0.4, nk: [0, 4, -1.4], hd: [0, 2, 0], er: 1, jw: 0.5, tl: [30, -12, 0.6], sb: 2, f: feet(19, -11), ...o });
// up on its hind legs, as tall as he is, both forepaws spread over him
const rear = (o = {}) => stand({ up: 1, x: -6, h: 34, nod: -58, hb: 34, ar: 0, nk: [0, 24, 1.4], hd: [0, 2, 0], jw: 1, er: 1, cl: 1, tl: [-26, -6, 0.6], f: (i, s) => (i ? [-3 + (s < 0 ? 6 : -4), 0, 46] : s > 0 ? [29, -31, 10] : [27, -52, -40]), ...o });
// sat back on its haunches with a paw up before its face
const bat = (o = {}) => stand({ x: -5, h: 21.6, nod: -26, hb: 6, ar: 1, nk: [0, 18, -1], hd: [0, 14, 0], jw: 0.7, er: 1, tl: [10, -12, 0.5], f: (i, s) => (i ? [-9 + (s < 0 ? 6 : -2), 0, 40] : s < 0 ? [16, 0, 82] : [29, -21, -30]), ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [[9, 8, 9, 8, 9, 8][i], stand({ h: 22.4 - [0, 0.3, 0.7, 0.9, 0.6, 0.2][i], tl: [[-20, -5, 0.6], [-18, -7, 0.7], [-16, -9, 0.8], [-18, -8, 0.7], [-22, -6, 0.6], [-22, -4, 0.6]][i], hd: [0, [4, 4, 5, 6, 5, 4][i], 0], er: i === 3 ? 0.5 : 0 })]) },
  walk: { loop: true, speed: 0.65, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, creep(i, 8)]) },
  run: { loop: true, speed: 2.6, sfx: { 4: 'step' }, keys: RUN.map((k) => [3, stand(k)]) },
  jump: { sfx: { 0: 'jump' }, keys: [[5, crouch({ jw: 0 })], [7, stand({ ...RUN[1], nod: -22, h: 24, f: (i, s) => (i ? [-22 + s * 2, -3, 96] : [20 + s * 3, -17, 10]) })], [7, stand({ ...RUN[4], nod: 14, h: 24, f: (i, s) => (i ? [-28 + s * 2, -15, 110] : [22 + s * 3, -5, 60]) })]] },
  land: { sfx: { 0: 'land' }, keys: [[4, stand({ h: 15, nod: 10, hb: -12, ar: 1, nk: [0, 4, 0], er: 0.6, sb: 2.4, tl: [26, -6, 1], f: feet(17, -13) })], [6, stand({ h: 19, nod: 4, sb: 1, tl: [-4, -4, 1] })]] },
  // creeps in, wriggles its haunches, and springs the whole gap
  gather: { tell: [1, 'glint', 10, [18, -26, 8, 8]], sfx: { 0: 'groan', 5: 'dash' }, keys: [[4, stand({ h: 18, nod: 0, hb: -6, er: 0.6, tl: [6, -8, 0.6] })], [5, crouch()], [4, crouch({ x: -1, h: 13, tl: [40, -10, -0.6] })], [4, crouch({ x: 0, tl: [24, -14, 0.8] })], [4, crouch({ x: -2, h: 12.6, jw: 0.8, tl: [44, -8, -0.6] })], [3, stand({ ...RUN[1], h: 20, nod: -20, jw: 1, er: 1, f: (i, s) => (i ? [-18 + s * 2, 0, 88] : [23 + s * 3, -13, 10]) })]] },
  leap: { keys: [[14, stand({ ...RUN[2], h: 24, jw: 0.7, nod: -14, hb: -2, tl: [-14, -4, 0.8], f: (i, s) => (i ? [-28 + s * 2, -3, 124] : s > 0 ? [17, -15, -20] : [20, -19, -34]) })], [12, stand({ ...RUN[2], h: 23.4, jw: 1, nod: -3, tl: [-4, -3, 0.8], f: (i, s) => (i ? [-34 + s * 2, -9, 134] : s > 0 ? [27, -12, 16] : [34, -18, -8]) })], [30, stand({ ...RUN[3], h: 22.6, jw: 1, nod: 13, hb: -6, cl: 1, tl: [10, -5, 0.8], f: (i, s) => (i ? [-30 + s * 2, -16, 140] : s > 0 ? [29, -3, 40] : [34, -8, 26]) })]] },
  // a paw back past its ear and round
  swipe: { tell: [1, 'glint', 14, [14, -44, 8, 8]], sfx: { 2: 'swing' }, hit: { 2: [8, -36, 34, 34], 3: [10, -26, 26, 24] }, go: { 2: 2.4 }, keys: [[5, stand({ h: 22, nod: -10, jw: 0.4, er: 0.8, tl: [-10, -8, 0.6], f: (i, s) => (i ? feet(0, -14)(i, s) : s < 0 ? [18, 0] : [20, -12, 20]) })], [11, stand({ x: -4, h: 23.4, nod: -26, hb: 14, nk: [0, -34, -1], hd: [0, 6, 0], jw: 0.9, er: 1, cl: 1, tl: [12, -10, 0.6], f: (i, s) => (i ? feet(0, -11)(i, s) : s < 0 ? [15, 0, 50] : [28, -36, 14, 9, [1, 0.3, 0.6]]) })], [3, stand({ x: 2, h: 19.4, nod: 4, jw: 1, er: 1, nk: [0, 2, 1], tl: [-14, 4, 0.6], f: (i, s) => (i ? feet(0, -13)(i, s) : s < 0 ? [17, 0] : [34, -11, 4]), cl: 1, cut: [18, 24, 25, -34, 16] })], [4, stand({ x: 3, h: 18.4, nod: 8, jw: 1, er: 1, nk: [0, 0, 1], tl: [-20, 6, 0.6], f: (i, s) => (i ? feet(0, -13)(i, s) : s < 0 ? [17, 0] : [30, 0, 60]) })], [9, stand({ x: 2, h: 19.4, nod: 5, jw: 0.5, er: 0.8, f: (i, s) => (i ? feet(0, -13)(i, s) : s < 0 ? [17, 0] : [26, 0, 74]) })], [5, stand({ h: 21.6 })]] },
  // new: up on its hind legs with both paws over him, and down on him with the whole weight of it
  rear: { tell: [2, 'heavy', 30, [20, -60, 10, 10]], sfx: { 0: 'groan', 5: 'swingHeavy', 6: 'thud' }, hit: { 5: [6, -52, 36, 50], 6: [12, -26, 27, 26] }, go: { 5: 5 }, keys: [[5, crouch({ h: 15, tl: [10, -8, 0.6] })], [5, rear({ x: -3, h: 27, nod: -40, hb: 22, f: (i, s) => (i ? [-6 + (s < 0 ? 6 : -4), 0, 44] : s > 0 ? [17, -22, 10] : [22, -26, 0]) })], [10, rear()], [10, rear({ h: 32.8, f: (i, s) => (i ? [-3 + (s < 0 ? 6 : -4), 0, 46] : s > 0 ? [28.4, -33, 4] : [27, -50, -36]), tl: [-22, -9, 0.6] })], [10, rear({ x: -8, h: 34.6, nod: -64, f: (i, s) => (i ? [-1 + (s < 0 ? 6 : -4), 0, 46] : s > 0 ? [28.6, -35, 0] : [26, -55, -56]), tl: [-30, -4, 0.6] })], [3, stand({ up: 1, x: 2, h: 26, nod: -20, hb: 6, jw: 1, er: 1, nk: [0, 2, 1], tl: [-20, 8, 0.8], f: (i, s) => (i ? [-20 + s * 3, -6, 118] : s > 0 ? [32, -16, 10] : [37, -22, 0]), cl: 1, cut: [16, 30, 33, -34, 14] })], [5, stand({ x: 6, h: 15.4, nod: 10, hb: -12, jw: 1, er: 1, nk: [0, 0, 1], sb: 2.4, tl: [30, -4, 0.8], f: feet(24, -14) })], [26, stand({ x: 5, h: 14.4, nod: 8, hb: -8, jw: 0.6, er: 0.6, nk: [0, -6, 1], hd: [0, 16, 0], sb: 2.6, tl: [-16, 0, 0.6], f: feet(24, -14) })], [7, stand({ x: 2, h: 19, nod: 4, sb: 1 })]] },
  // sat back, a paw before its face: it bats one light blow aside
  guard: { sfx: { 0: 'hiss' }, keys: [[4, stand({ x: -2, h: 22, nod: -12, er: 0.7, jw: 0.4, f: (i, s) => (i ? feet(0, -13)(i, s) : s < 0 ? [17, 0] : [22, -10, 10]) })], [14, bat()], [14, bat({ h: 21.2, tl: [22, -14, -0.4], f: (i, s) => (i ? [-9 + (s < 0 ? 6 : -2), 0, 40] : s < 0 ? [16, 0, 82] : [28, -23, -40]) })], [4, stand({ x: -2, h: 22, nod: -12, er: 0.7, f: (i, s) => (i ? feet(0, -13)(i, s) : s < 0 ? [17, 0] : [22, -10, 10]) })]] },
  jolt: { sfx: {}, keys: [[4, bat({ x: -9, h: 20.4, nod: -34, hd: [0, 4, 8], jw: 1, f: (i, s) => (i ? [-9 + (s < 0 ? 6 : -2), 0, 40] : s < 0 ? [14, 0, 82] : [18, -31, -80]) })], [5, bat({ x: -7, nod: -30 })], [3, stand({ x: -3, h: 21.6, nod: -8 })]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[4, stand({ x: -3, h: 23, nod: -14, ar: 1.6, nk: [0, 34, 0], hd: [0, -10, 14], jw: 1, er: 1, ey: 0, tl: [34, -16, 0.6], f: (i, s) => (i ? [-13 + s * 2, 0, 60] : [16 + s * 3, -6, 40]) })], [7, stand({ x: -1, h: 18.6, nod: 8, ar: 1, nk: [0, -4, 0], hd: [0, 22, 0], jw: 0.4, er: 1, tl: [-26, 2, 0.6] })]] },
  // the forelegs go; it comes down on its side at full length, and its tail last of all
  death: { sfx: { 0: 'squeal', 2: 'thud', 4: 'land' }, keys: [[5, stand({ x: -2, h: 24, nod: -18, nk: [0, 40, 0], hd: [0, -16, 16], jw: 1, er: 1, ey: 0, tl: [30, -14, 0.6], f: (i, s) => (i ? [-13 + s * 2, 0, 60] : [17 + s * 3, -9, 30]) })], [5, stand({ h: 14, nod: 16, hb: -8, rl: -14, nk: [0, 2, 0], hd: [0, 20, 0], jw: 0.6, er: 1, ey: 0, tl: [10, -6, 0.4], f: (i, s) => (i ? [-15 + s * 2, 0, 58] : [24 + s * 2, 0, 24]) })], [5, stand({ lies: 1, h: 9, nod: 4, hb: -14, rl: -40, nk: [0, 6, 0], hd: [0, 4, 24], jw: 0.6, er: 1, ey: 0, tl: [6, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-31, -5, 20, 4] : [-26, -0.8, 16, 11]) : [17 + s * 2, s < 0 ? -5 : -1, 20, s * 3 + 9]) })], [5, stand({ lies: 1, h: 7.6, nod: 1, hb: -12, rl: -58, nk: [0, 4, 0], hd: [0, 2, 36], jw: 0.5, er: 0.9, ey: 0, tl: [0, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-39, -3, 4, 6] : [-36, -0.6, 4, 12]) : [15 + s * 3, s < 0 ? -4 : -1, 14, 12]) })], [42, stand({ lies: 1, h: 7.2, nod: 0, hb: -12, rl: -62, nk: [0, 2, 0], hd: [0, 2, 38], jw: 0.42, er: 0.9, ey: 0, tl: [0, 0, 0.6], f: (i, s) => (i ? (s < 0 ? [-41, -1.6, 2, 6] : [-38, -0.6, 2, 12]) : [15 + s * 3, s < 0 ? -3 : -1, 10, 12]) })]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
void stage; void ball;
