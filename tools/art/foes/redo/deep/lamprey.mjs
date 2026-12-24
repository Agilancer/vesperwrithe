// The Lamprey Thing, remade: a wet slate-blue tube of a creature as long as a man's leg, pale under, with one flat eye, a row of holes to breathe by,
// and in place of a face a round red sucker set with ring inside ring of teeth.
import { clay, egg, ball, bar, join, STUFF, PAL, INK, bakeTable, S, TAU, lerp } from '../small/_small.mjs';
import { eel, coil } from '../small/_eel.mjs';
import { swoosh } from '../small/_dead.mjs';
const { FOES_ELEMENTS: E, ENV } = PAL, EL = E.eel, BE = E.belly, FI = E.fin, TE = E.cream, K0 = INK, EY = ENV.gold[5], RM = [EL, BE, FI, TE];
export const K = { w: 12, h: 10, back: -90 };
const TH = [0.1, 0.28, 0.5, 0.74, 0.92];
// p: b [[x, up] ...] the line of him, tail to neck; hd [turn, nod] the sucker from the line of his neck; mo how wide it is, 0.6..1.3; z(t); gl the gills' pumping; ey; wet: a drop or two off him
export const paint = (st, f, p) => {
  const c = clay(st), g = p.gl || 0, fat = p.fat || 0, q = eel(c, p.b, { yaw: p.yaw ?? 8, x: p.x, n: p.n || 15, z: p.z, r: (t) => (0.5 + 4.4 * t ** 0.64) * (p.th || 1) + (t > 0.72 ? S((t - 0.72) * 11.2) * (0.35 + g * 0.5) : 0) + (fat && Math.exp(-(((t - fat) * 7) ** 2)) * 1.4), R: EL, th: TH, id: 10, ramps: RM, lo: 1,
    tone: ({ s, back: ba, nz, t }) => ((back) => (back < -0.42 ? { R: BE, d: -1, th: TH } : back < -0.2 ? -1 : back > 0.62 && back < 0.86 && nz > 0 && (s + 1) % 9 > 1.4 ? 1 : t > 0.1 && back > -0.1 && Math.abs(((s * 0.9 + S(s) + 60) % 5.6) - 2) < 0.9 + back * 0.6 ? -1 : 0))(p.lies ? -ba : ba) });
  const up = p.lies ? -1 : 1; if (!p.n) { q.fin(0.06, 0.4, up, (k) => S(k * Math.PI) ** 1.4 * 3.6,  { R: EL, id: 6, d: 0, lo: 1, ramps: RM, th: TH, tone: (k) => (((k * 3) % 1) < 0.4 ? -1 : 0) }); q.fin(0.05, 0.28, -up, (k) => S(k * Math.PI) ** 1.4 * 2.2, { R: EL, id: 7, d: -1, ramps: RM, th: TH }); q.fin(0.42, 0.66, up, (k) => S(k * Math.PI) * 3.8, { R: EL, id: 6, d: 0, lo: 1, ramps: RM, th: TH, tone: (k) => (((k * 3) % 1) < 0.4 ? -1 : 0) }); }
  const b = q.body(), hd = p.hd || [0, 0], w = p.mo ?? 1, H = q.head(hd[1] || 0, 24 + (hd[0] || 0));
  // the sucker: a bell of flesh, open end out; the lip is red, then teeth, then a throat
  const R0 = (x) => 4.7 + (x > 0 ? (x / 5.4) ** 1.5 * 2.3 * w : 0), D = 5.2, bell = (x, y, z) => { const r = Math.hypot(y, z), o = Math.max(r - R0(x), -x - 3, x - D); return Math.max(o, -Math.max(r - (R0(D) - 0.9), D - 0.4 - x + (r / R0(D)) ** 2 * 3 - 3)) * 0.8; };
  const m = c.body({ f: join(1, bell, egg([-2.4, 0, 0], [4, 4.9, 4.9])), at: H.at, M: H.M, mid: [1.4, 0, 0], r: 10, R: EL, th: TH, d: 0, lo: 1, id: 10, ramps: RM, gap: 9, tone: ({ x, y, z, nx }) => { const r = Math.hypot(y, z) / R0(D), a = (Math.atan2(z, y) / TAU + 1) % 1;
    if (x > 3.6 && r > 0.8) return { R: FI, d: r > 0.93 ? 0 : -1, lo: 2, th: STUFF.wet }; if (x > 1 && r * R0(D) < R0(x) - 0.5) return r > 0.56 ? (((a * 9) % 1) < 0.5 ? { c: TE[4] } : { c: FI[1] }) : r > 0.3 ? (((a * 5 + 0.3) % 1) < 0.42 ? { c: TE[3] } : { c: FI[0] }) : { c: K0 }; return y > 2.6 ? { R: BE, d: -1, th: TH } : y < -2.6 && x > -2 && x < 2.4 ? 1 : 0; } });
  // the throat: black, with a ring of teeth stood in it, every tooth set off by the dark between
  { const R1 = R0(D) - 1.3, V = 7; c.body({ f: egg([4.3, 0, 0], [0.9, R1, R1]), at: H.at, M: H.M, mid: [4.3, 0, 0], r: R1 + 1, R: FI, th: STUFF.matte, id: 10, ao: 0, shade: 0, ramps: RM, tone: ({ y, z }) => { const r = Math.hypot(y, z) / R1, a = (Math.atan2(z, y) / TAU + 1.07) % 1; return r > 0.58 && ((a * V) % 1) < 0.5 ? { c: TE[r > 0.8 ? 3 : 4] } : r > 0.84 || (r > 0.5 && y > 2) ? { c: FI[0] } : { c: K0 }; } }); }
  // one flat eye, and the holes behind it
  const e = H.p([-1.6, p.lies ? 2 : -2.4, 4.6]); c.dot(b, e, p.ey === 0 ? [[-1, 0, K0], [0, 0, K0], [1, 0, K0]] : [[-1, -1, K0], [0, -1, K0], [1, -1, K0], [-1, 0, EY], [0, 0, EY], [1, 0, K0], [-1, 1, K0], [0, 1, K0]], 12, [10]);
  for (let i = 0; i < 5; i++) { const t = 0.9 - i * 0.045 * (46 / q.len), v = q.on(t, 0.86 + i * 0.02); c.dot(b, v, g > 0.5 ? [[0, 0, FI[3]], [0, 1, K0]] : [[0, 0, K0]], 9, [10]); }
  if (p.cut) swoosh(c, [p.cut[0], p.cut[1], -12], p.cut[2], p.cut[3], p.cut[4], p.cut[5], [EL[5] || EL[4], EL[4], EL[3]], true);
  const { box: x } = c.bake(), X = p.x || 0; return { lies: p.lies, body: p.body || [Math.max(x[0], X - 20), Math.max(x[1], -36), Math.min(40, x[2]), Math.min(36, x[3])], keep: (v) => v === EY || v === TE[4] || v === TE[3] || v === K0 };
};
// how he lies at rest: a slack S along the flags, his head a little up
const rest = (o = 0, up = 0) => ({ b: [[-23, 3 + o * 0.6], [-16, 3.4 - o], [-8, 4], [0, 4.4 + o], [8, 5 + up * 0.4], [15, 7 + up]] });
// he goes like a leech: his neck runs out, his tail is drawn up under him, and the hump goes through him
const HUMP = [0, 0.25, 0.7, 1, 0.9, 0.55, 0.2, 0].map((h, i) => { const l = 1 - h * 0.34, u = i / 8, w = S(u * TAU) * 1.2; return { b: [[-21 * l - 1, 3], [-15 * l - 0.6, 3.6 + h * 3], [-8 * l, 4 + h * 10], [0, 4.4 + h * 13], [7 * l, 4.8 + h * 7], [14 * l + 1.4, 6.6 + w + h]], hd: [0, h * 10], gl: h > 0.5 ? 1 : 0 }; });
// reared up on the coil of his own tail
const rear = (o = 0) => ({ b: [[-17, 2.8], [-9, 3], [-1, 3.6], [4, 7], [2, 15 + o], [-2, 22 + o], [1, 28 + o], [6, 30 + o]] });
// stood on his mouth: sucker down on the flags, all the rest of him straight up in the air over it
const stood = (sw = 0) => ({ b: [[2 + sw * 2.4, 47], [3 + sw * 1.6, 40], [4 + sw, 31], [4.6 + sw * 0.4, 22], [4, 14], [4, 8]], hd: [-4, 0], mo: 1.3, body: [-7, -44, 20, 44] });
// wound up on the flags like a rope, his mouth shut down on top of it
const wound = (i, o = {}) => ({ ...coil(2, 12.6, 9, 3, 6 + i * 0.4), hd: [0, 24], mo: 0.4, gl: i, ey: 0, ...o }), half = () => ({ ...coil(1, 14, 8, 3, 5, { in: 0.1 }), hd: [0, 14], mo: 0.6 });
export const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [11, { ...rest(S((i / 4) * TAU) * 0.8, Math.cos((i / 4) * TAU) * 1.2), hd: [0, [0, -3, -5, -2][i]], gl: i % 2, mo: [1, 1.05, 1.1, 1.05][i] }]) },
  walk: { loop: true, speed: 0.9, sfx: { 0: 'squelch' }, keys: HUMP.map((k) => [5, k]) },
  jump: { keys: [[6, { ...HUMP[3], hd: [0, 0] }], [8, { b: [[-20, 2], [-12, 4], [-4, 9], [5, 14], [12, 17], [18, 18]], hd: [0, 6], gl: 1 }], [6, { b: [[-19, 12], [-12, 14], [-4, 14], [4, 12], [11, 9], [17, 6]], hd: [0, -14] }]] },
  land: { sfx: { 0: 'squelch' }, keys: [[4, { ...rest(1, -3), hd: [0, 6] }], [6, rest(0.4, 0)]] },
  // up on his tail with the mouth wide, and down with it
  attack: { wind: [1, 10], tell: [1, 'glint', 0, [2, -44, 8, 8]], sfx: { 1: 'hiss', 3: 'dash', 4: 'squelch' }, go: { 4: 1.6, 5: 0.8 }, hit: { 4: [6, -18, 24, 16], 5: [6, -14, 25, 13] }, keys: [[6, { b: [[-20, 2.8], [-12, 3], [-4, 4], [2, 8], [3, 14], [7, 19]], hd: [0, 0], gl: 1 }], [9, { ...rear(), hd: [0, 10], mo: 1.25, gl: 1 }], [4, { ...rear(1), hd: [6, 4], mo: 1.35 }], [3, { b: [[-18, 2.8], [-10, 3], [-2, 5], [3, 12], [8, 18], [15, 18]], hd: [0, 14], mo: 1.3 }], [3, { cut: [-1, -9, 29, -72, -8, 4], b: [[-19, 2.8], [-11, 3.4], [-3, 6], [6, 9], [15, 9.6], [23, 8.4]], hd: [0, 2], mo: 1.3, body: [-19, -15, 47, 15] }], [8, { b: [[-19, 2.8], [-11, 3.2], [-3, 5], [6, 7], [15, 7], [23, 6.6]], hd: [0, 0], mo: 1.1, gl: 1 }], [7, { b: [[-20, 2.8], [-13, 3.4], [-6, 6], [2, 8], [10, 6.4], [17, 6.4]], hd: [0, 2], gl: 1 }], [6, rest(0.4, 0)]] },
  // pressed out flat along the flags with his mouth at him; over them like water down a drain; and his mouth has taken hold of the floor
  flat: { tell: [0, 'glint', 26, [18, -16, 8, 8]], sfx: { 0: 'hiss' }, keys: [[6, { b: [[-16, 3], [-11, 4.6], [-5, 6], [1, 6], [7, 5.4], [12, 6]], hd: [0, 2], gl: 1 }], ...[0, 1].map((i) => [10, { x: i ? 1 : 0, b: [[-15, 2.8], [-14.6, 10], [-10, 16.6 + i], [-5.6, 9.6], [-1, 17 + i], [4.6, 15], [8, 7]], hd: [-2, 0], mo: 1.2, gl: i, body: [-19, -23, 33, 23] }])] },
  slither: { loop: true, sfx: { 0: 'squelch' }, hit: { 0: [0, -14, 26, 14], 1: [0, -14, 26, 14], 2: [0, -14, 26, 14], 3: [0, -14, 26, 14] }, keys: [0, 1, 2, 3].map((i) => [3, { b: [-29, -21, -13, -4, 6, 16].map((x, j) => [x, 3.4 + (j > 0 && j < 5 ? 1.6 * (1 + S((i / 4) * TAU + j * 1.6)) : j === 5 ? 2.6 : 0)]), hd: [0, 0], mo: 1.3, gl: i & 1, body: [-20, -14, 40, 14] }]) },
  stuck: { sfx: { 0: 'squelch', 1: 'creak', 3: 'creak' }, keys: [[4, { b: [[-24, 3], [-17, 3.6], [-9, 5], [-1, 9], [6, 11], [9, 8.4]], hd: [-4, 10], mo: 1.3 }], ...[0, 1, 2].map((i) => [10, { b: [[-15 + i, 3], [-11, 3.6], [-7, 9 + (i & 1) * 2], [-1, 15 + (i & 1) * 3], [6, 14 + (i & 1)], [8.6, 8.4]], hd: [-4, 6], mo: 1.3, gl: i & 1, ey: i === 1 ? 0 : 1 }])] },
  // new: he fastens his mouth to the flags, lifts the whole of himself up over it, and falls on you
  flail: { tell: [2, 'heavy', 36, [-2, -58, 10, 10]], sfx: { 0: 'squelch', 1: 'creak', 5: 'swingHeavy', 6: 'slam' }, hit: { 5: [2, -46, 34, 30], 6: [4, -16, 42, 16] }, dmg: 1.2, keys: [[7, { b: [[-20, 3], [-14, 5], [-8, 11], [-1, 13], [4, 11], [5, 8]], hd: [-4, 6], mo: 1.3, gl: 1 }], [7, { b: [[-14, 22], [-9, 23], [-3, 24], [2, 21], [4, 15], [4.4, 8.4]], hd: [-4, 0], mo: 1.3, gl: 1 }], [12, { ...stood(-1.6), gl: 1 }], [12, { ...stood(-2.4) }], [12, { ...stood(-3.2), gl: 1 }],
    [3, { b: [[30, 38], [25, 35], [17, 30], [10, 23], [5.6, 15], [4.6, 8.4]], hd: [-4, 0], mo: 1.3 }], [7, { cut: [4, -4, 42, -88, -4, 5], b: [[46, 3.4], [38, 3.6], [29, 5], [20, 9], [11, 12], [6, 8.8]], hd: [-4, -4], mo: 1.3, body: [0, -18, 46, 18] }], [14, { b: [[45, 3], [37, 3.2], [28, 4], [19, 6.6], [11, 9.4], [6, 8]], hd: [-4, -4], mo: 1.2, gl: 1, ey: 0, body: [0, -16, 46, 16] }], [7, { b: [[26, 3], [21, 3.4], [15, 8], [10, 12], [6, 11], [5.6, 8]], hd: [-4, 0], mo: 1.1, body: [-6, -18, 34, 18] }], [5, { b: [[12, 30], [8, 27], [3, 25], [2, 21], [4, 15], [4.4, 8.4]], hd: [-4, 0], mo: 1.1 }], [5, { b: [[-14, 20], [-10, 23], [-4, 23], [2, 20], [5, 14], [5, 8.4]], hd: [-4, 0], mo: 1 }], [7, { b: [[-17, 3], [-10, 4], [-3, 9], [3, 12], [8, 10], [11, 8]], hd: [0, 0], mo: 1 }]] },
  // round and round himself, the head shut away in the middle: he is all slime to hit
  guard: { sfx: { 0: 'squelch' }, keys: [[4, half()], ...[0, 1].map((i) => [14, wound(i)]), [4, half()]] },
  jolt: { sfx: { 0: 'squelch' }, keys: [[4, wound(0, { x: -4, ...coil(2, 15, 9, 3, 5.2), gl: 1 })], [5, wound(1, { x: -2 })], [4, half()]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[4, { x: -2, b: [[-20, 9], [-14, 3], [-6, 3], [1, 8], [0, 16], [-5, 22]], hd: [10, 10], mo: 1.3, ey: 0, gl: 1 }], [7, { x: -1, b: [[-21, 4], [-14, 5.6], [-7, 3.4], [1, 5], [7, 9], [12, 8]], hd: [0, 14], mo: 0.8, ey: 0 }]] },
  // he knots himself up, straightens, and lies along the floor belly out
  death: { sfx: { 0: 'squeal', 3: 'squelch' }, keys: [[5, { b: [[-18, 14], [-13, 6], [-6, 3], [2, 7], [2, 17], [-4, 25]], hd: [12, 10], mo: 1.35, ey: 0, gl: 1 }], [6, { b: [[-10, 18], [-14, 11], [-8, 4], [2, 5], [9, 12], [14, 17]], hd: [10, 10], mo: 1.3, ey: 0 }], [6, { b: [[-22, 10], [-16, 4], [-8, 3.6], [0, 8], [8, 9], [16, 5.6]], hd: [6, 10], mo: 1.2, ey: 0, lies: 1 }], [6, { b: [[-25, 5], [-18, 2], [-9, 4], [0, 5.4], [9, 4.6], [17, 5.4]], hd: [22, 4], mo: 1.1, ey: 0, lies: 1 }], [40, { b: [[-26, 1.6], [-18, 2.4], [-9, 3.6], [0, 4.2], [9, 4.6], [17, 5.4]], hd: [28, 4], mo: 1.1, ey: 0, lies: 1 }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
