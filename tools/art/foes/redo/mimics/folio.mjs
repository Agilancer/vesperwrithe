// The Flying Folio, remade: a great book on the wing. Two boards of blue calf, tooled and cornered in gilt, hinged at a ribbed spine;
// between them the leaves, in gatherings that lag the boards at every beat; a red marker for a tail. Open wide, it has a face: two
// eyes burnt through the leaves, and a torn mouth down the gutter. The boards are its wings, and they are what it shuts on him.
import { mul, ball, egg, bar, box, rope, slab, join, cut, clay, STUFF, PAL, INK, bakeTable, S, TAU, lerp, clamp, frame3, turn3, go } from '../small/_small.mjs';
const { ENV, FOES_BEASTS: B, FOES_DEAD: FD, PHOBOS: P } = PAL, BL = P.royal, GD = ENV.gold, PG = FD.parch, RD = ENV.carpet, EY = B.ember, DK = FD.marrow;
export const K = { w: 7, h: 18, back: -90, low: 10 };
const L = 15, W = 6.6;   // a board: as long out from the spine, and half as wide
const board = box([L / 2 + 0.6, 0, 0], [L / 2, 0.75, W], 0.35);
const tool = ({ x, y, z }) => { const u = x - 0.6, e = Math.min(u, L - u, W - Math.abs(z)), k = Math.hypot(L - u, W - Math.abs(z)), k2 = Math.hypot(u, W - Math.abs(z)); if (k < 3.6 || e < 1.15) return { R: GD, d: k < 3.6 ? 1 : 0 }; return Math.abs(u - L / 2) + Math.abs(z) * 0.9 < 2.7 ? { R: GD, d: 1 } : 0; };   // one border, four corners, one lozenge: nothing finer than a pixel
// a gathering of leaves: a thin blade, bowed, its edges toothed
const leaf = (len, bow, wd = W) => (x, y, z) => { const t = clamp(x / len), c = bow * Math.sin(t * 2.4) * 2.6; return Math.max(Math.abs(y - c) - 0.5, x - len + 0.5 * Math.abs(((z + 20) % 2.4) - 1.2), -x, Math.abs(z) - wd + 0.9) * 0.8; };
// p: y how high its spine is; a [near, far]: how high each board stands, degrees up from level; lv: the leaves' places between them (0..1), bow, sway; turn, lean, nod; face: 1 looks 2 blazing; tl: the marker's sway; lies: on the floor
const face = (k) => ({ x, z }) => {   // what is burnt into the two pages it shows: an eye on each, one torn mouth over the gutter
  const e = Math.hypot((x - 8) / 3.1, (z + 1.9 - (x - 8) * 0.34) / 1.9); if (e < 1) return { R: DK, d: -5 };
  const m = z - 3.2 - Math.abs(((x + 0.6) % 3.4) - 1.7) * 0.9 + (k > 1 ? 0.5 : 0); if (x < 10.6 && m > 0 && z < (k > 1 ? 6 : 5) - x * 0.1) return { R: DK, d: -5 }; return 0; };
export const paint = (st, f, p) => {
  const sho = p.show || 0, c = clay(st), a = p.a || [40, 40], T = frame3([p.x || 0, -(p.y ?? 7), 0], [p.turn ?? -40, p.nod || 0, p.lean ?? 12]), fc = p.face || 0, lo = 180 - a[1], hi = a[0], side = (deg) => T.on([0, -deg, 0]);
  if (p.tl !== null) { const w = p.tl || 0, R = []; for (let i = 0; i <= 5; i++) { const t = i / 5; R.push(p.lies ? [-3 - t * 9, 0.6 + S(t * 4) * -0.6, 7 + S(t * 5) * 1.4] : [-(2 + w * 3) * t * 1.6 + S(t * 5 + w * 3) * 1.1, t * 9, -2.4 + t]); } const q = R.map((v) => [T.at[0] + v[0], (p.lies ? -1.2 : T.at[1] + 1) + v[1], T.at[2] + v[2]]); c.body({ f: rope(q, [1.1, 1.2, 1.1, 1.2, 1, 0.5].map((v) => v * (p.lies ? 0.75 : 1))), at: [0, 0, 0], mid: q[2], r: 9, R: RD, lo: 1, id: 1, d: 0 }); }
  const cover = (deg, id) => { const b = side(deg); c.body({ f: board, at: b.at, M: b.M, mid: [L / 2, 0, 0], r: 11, R: BL, lo: 1, d: p.nod === 180 ? -1 : 2, th: STUFF.matte, id, ramps: [GD], tone: (q) => (q.y * (id === 2 ? -1 : 1) > 0.2 ? tool(q) : p.nod === 180 && !p.lies ? { R: PG, d: 1 } : Math.abs(q.y) <= 0.2 ? { R: GD, d: -1 } : sho && (q.x > L - 2.4 || W - Math.abs(q.z) < 1.9) ? (Math.hypot(L + 0.6 - q.x, W - Math.abs(q.z)) < 3.4 ? { R: GD, d: -1 } : { R: BL, d: -2 }) : { R: PG, d: -2 }) }); };
  cover(lo, 2);
  const lv = p.lv || [0.12, 0.32, 0.5, 0.68, 0.88]; lv.forEach((t, i) => { const deg = lerp(hi, lo, t), b = side(deg), top = fc && (i === 1 || i === lv.length - 2); c.body({ f: leaf(L - 1 - (i % 2) * 1.3 - sho * 2.9, top ? 0.1 : (p.bow ?? 0.4) * (t - 0.5) * 2 + (p.sway || 0), W - sho * 1.9), at: b.at, M: b.M, mid: [L / 2, 0, 0], r: 11.5, R: PG, lo: 2, th: STUFF.matte, id: 3 + i, d: p.nod === 180 ? 2 : 1, ramps: [DK], tone: top ? face(fc) : ({ x, z }) => (x < 2.4 ? -2 : x > 3.6 && x < L - 3.8 && Math.abs(z) < W - 2.2 && ((z + 30) % 2.6) < 0.8 ? -1 : 0) });
    if (top) { const q = b.p([8, i > 1 ? 1 : -1, -1.6]); eyes.push([q, i]); } });
  if (p.fan) for (const [i, t] of [-0.62, -0.24, 0.12, 0.5].entries()) { const M = T.on([0, 0, 0], [t * 7, -0.4 - i * 0.3, -W + 2.4]); c.body({ f: slab([[-2, 0], [2, 0], [2.3 + t * 5, -8.6 + (i & 1) * 1.6], [-1.7 + t * 5, -8 + (i & 1) * 1.6]], 0.3, 0.1), at: M.at, M: mul(M.M, turn3([0, 0, 90])), mid: [0, -4, 0], r: 8.6, R: PG, id: 30 + i, d: i & 1 ? 0 : -1 }); }
  // the roof of it, when it hangs over him: boards as deep as his hand, tooled along the edge
  if (p.roof) for (const deg of [lo, hi]) { const b = side(deg), s = deg === lo ? -1 : 1; c.body({ f: box([L / 2 + 0.6, s * 1.5, 0], [L / 2 + 0.8, 1.2, W + 0.5], 0.4), at: b.at, M: b.M, mid: [L / 2, s * 1.4, 0], r: 12, R: BL, lo: 1, d: 0, id: deg === lo ? 2 : 12, ramps: [GD], tone: ({ x, y, z }) => (y * s < 0.7 ? { R: PG, d: 1 } : x > L - 1.4 ? { R: GD, d: 0 } : 0) }); }
  cover(hi, 12);
  c.body({ f: join(0.3, bar([0, 0.4, -W], [0, 0.4, W], 1.5), ...[-4, 0, 4].map((z) => bar([0, 0.4, z - 0.4], [0, 0.4, z + 0.4], 2))), at: T.at, M: T.M, mid: [0, 0, 0], r: 8.4, R: BL, lo: 1, d: 0, id: 13, ramps: [GD], tone: ({ z }) => ([-4, 0, 4].some((k) => Math.abs(z - k) < 0.8) ? { R: GD, d: 0 } : 0) });
  if (p.clasp) { const b = side(hi); c.body({ f: join(0.2, box([L, -2.6, 0], [0.9, 3, 1.3], 0.3), box([L - 2.4, 0.6, 0], [2.6, 0.7, 1.3], 0.3)), at: b.at, M: b.M, mid: [L, -1, 0], r: 5, R: GD, id: 15, d: 1 }); }
  if (p.loose) for (const [x, y, w, h, id] of p.loose) c.body({ f: slab([[-w, -h * 0.4], [w, -h], [w * 0.9, h * 0.6], [-w * 0.8, h]], 0.4, 0.2), at: [x, y, 9], mid: [0, 0, 0], r: w + 2, R: PG, id: 16 + (id || 0), d: 0 });
  if (fc) st.lit = 1; const { box: bx } = c.bake({ gap: 7 });
  if (fc && !p.blind) st.part((G) => { for (const [q] of eyes) { const x = Math.round(q[0] + st.frame.ox), y = Math.round(q[1] + st.frame.oy); for (const [u, v, k] of fc > 1 ? [[0, 0, 5], [1, 0, 5], [0, 1, 4], [1, 1, 4], [-1, 0, 3], [2, 0, 3]] : [[0, 0, 4], [1, 0, 3]]) if (G.get ? true : true) G.px(x + u, y + v, EY[k]); } }); eyes.length = 0;
  return { body: p.body || bx, lies: p.lies, keep: (q) => q === EY[5] || q === EY[4] || q === EY[3] || q === GD[5] };
};
const eyes = [];
const beat = (i, n = 6, o = {}) => { const t = i / n, w = S(t * TAU + 0.6), v = S(t * TAU - 0.5); return { y: 8 - w * 1.8, a: [44 + w * 26, 34 + w * 34], sway: v * 0.4, lv: [0.16 - v * 0.05, 0.34, 0.5, 0.66, 0.84 + v * 0.05], tl: v * 0.6, ...o }; };
const wide = (o = {}) => ({ a: [10, 10], lv: [0.05, 0.13, 0.87, 0.95], turn: 16, lean: -76, y: 12, face: 1, bow: 0.2, show: 1, fan: 1, ...o });
const over = (o = {}) => ({ a: [6, 6], lv: [0.05, 0.13, 0.87, 0.95], turn: 8, nod: 180, lean: -55, y: 12, face: 2, tl: null, roof: 1, ...o });
const shut = (o = {}) => ({ a: [84, 86], lv: [0.2, 0.5, 0.8], turn: -46, lean: 4, y: 4, bow: 0, clasp: 1, tl: 0.2, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [4, beat(i)]) },
  walk: { loop: true, speed: 1, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, beat(i, 6, { nod: 14 })]) },
  // it throws itself open at him, all eyes, and shuts
  snap: { tell: [0, 'glint', 14, [-4, -20, 8, 6]], sfx: { 0: 'paper', 2: 'clap' }, hit: { 2: [-6, -24, 20, 20], 3: [-6, -24, 20, 20] }, keys: [[6, wide({ a: [26, 26] })], [10, wide({ a: [8, 8], face: 2, y: 12.6, x: -1 })], [3, { a: [66, 74], y: 6, x: 3, nod: 12, lv: [0.2, 0.5, 0.8] }], [4, shut({ x: 4, y: 5, nod: 16, clasp: 0 })], [8, beat(1)]] },
  // over his head: it lies open on the air, face down, burning; then it comes down flat, all its weight
  over: { tell: [1, 'heavy', 26, [-15, -14, 30, 12]], sfx: { 0: 'paper', 2: 'paper' }, keys: [[6, wide({ a: [30, 30], y: 11 })], ...[0, 1, 2, 3].map((i) => [[8, 7, 6, 5][i], over({ a: [6 + (i & 1) * 12, 6 + (i & 1) * 12], y: 12 + (i & 1) + i * 0.6 })])] },
  slab: { loop: true, hit: { 0: [-15, -14, 30, 14], 1: [-15, -14, 30, 14] }, keys: [[2, over({ a: [-4, -4], y: 9 })], [2, over({ a: [-9, -9], y: 9 })]] },
  // it lies where it fell, spine up, winded; and heaves itself off the floor
  flat: { sfx: { 0: 'thud', 5: 'paper' }, keys: [[3, over({ a: [-2, -2], y: 3.4, lean: 26, face: 0, lies: 1, roof: 0 })], [6, over({ a: [-16, -16], y: 5.4, lean: 26, face: 0, lies: 1, roof: 0 })], [16, over({ a: [-13, -13], y: 4.6, lean: 26, face: 0, lies: 1, roof: 0 })], [6, over({ a: [-20, -20], y: 6, lean: 26, face: 0, lies: 1, roof: 0 })], [5, over({ a: [-13, -13], y: 4.6, lean: 26, face: 0, lies: 1, roof: 0 })], [5, { a: [30, 20], y: 5, nod: -30, lean: 8 }], [5, beat(5)]] },
  // shut fast, its clasp home, the board to him
  guard: { sfx: { 0: 'clap' }, keys: [[3, shut({ a: [70, 74], clasp: 0 })], [12, shut()], [3, shut({ y: 4.6, x: 1 })], [12, shut()], [4, beat(1)]] },
  jolt: { keys: [[4, shut({ x: -3, nod: -20, y: 5 })], [5, shut({ x: -1, nod: 8, a: [74, 78], clasp: 0 })], [4, beat(1)]] },
  hurt: { keys: [[4, { a: [12, 4], y: 9, x: -2, nod: -24, lv: [0.12, 0.3, 0.46, 0.62, 0.8, 0.92], sway: 0.9, tl: 1.6 }], [6, beat(1, 6, { nod: -8, sway: -0.6, tl: 1 })]] },
  // its back broken: it drops, and lies open on the boards with its leaves spilt
  death: { sfx: { 2: 'thud', 3: 'paper' }, keys: [[4, { a: [8, -4], y: 10, x: -1, nod: -30, lv: [0.12, 0.28, 0.44, 0.6, 0.78, 0.92], sway: 1, tl: 1.6, loose: [[8, -24, 3, 2]] }], [5, { a: [-14, -10], y: 11, nod: -10, lv: [0.2, 0.36, 0.5, 0.64, 0.8], sway: -0.8, tl: 1.2, loose: [[12, -25, 3, 1.6], [-13, -20, 2.6, 1.8, 1]] }], [4, { a: [4, 4], y: 1.8, turn: 8, lean: -24, lies: 1, show: 1.3, lv: [0.2, 0.36, 0.52, 0.66, 0.8], bow: 1.4, loose: [[17, -15, 3, 1.5], [-16, -12, 2.8, 1.6, 1]] }], [5, { a: [2, 2], y: 1.6, turn: 8, lean: -24, lies: 1, show: 1.3, lv: [0.08, 0.16, 0.6, 0.84, 0.94], bow: 0.9, loose: [[20, -6, 3, 1.2], [-19, -4, 2.8, 1.2, 1]] }], [40, { a: [2, 2], y: 1.6, turn: 8, lean: -24, lies: 1, show: 1.3, lv: [0.05, 0.12, 0.88, 0.95], bow: 0.8, loose: [[21, -1.4, 3.4, 0.9], [-20, -1.2, 3, 0.9, 1]] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
