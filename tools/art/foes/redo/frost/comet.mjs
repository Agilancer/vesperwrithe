// The Comet Head, remade: a lump of old ice off the edge of everything, with a face that has worn into it on the way here: one heavy brow, a blunt nose, a jaw of square teeth. It has been
// falling since before there was a floor, and all of its mane is behind it, burning cold.
import { clay, egg, ball, bar, box, rope, join, cut, pair, STUFF, PAL, INK, bakeTable, S, TAU, lerp, frame3 } from '../small/_small.mjs';
import { swoosh, streaks } from '../small/_dead.mjs';
const { FOES_ELEMENTS: FE, HERO } = PAL, SR = FE.star, SN = FE.snow, RM = [SR, SN], SM = [HERO.smear[3], HERO.smear[2], HERO.smear[1]], W = SR[4], CV = [0.08, 0.22, 0.4, 0.6, 0.82];
export const K = { w: 8, h: 16, back: -80, low: 46 };
// p: x y (its middle, up) t [yaw, nod, roll]; mo jaw; ey 0 shut 1 2 alight; m: the mane { L length, n how many, sp spread, wv how much it waves, ph, up lifts it, all: right round the head like rays, wrap: about it }; dim; cr its crest
export const paint = (st, f, p) => {
  const c = clay(st), T = frame3([p.x || 0, -(p.y ?? 9), 0], p.t || [0, 0, 0]), dim = p.dim || 0, m = { L: 30, n: 7, sp: 1, wv: 2.4, ph: 0, up: 0, ...(p.m || {}) }, q0 = { at: T.at, M: T.M, ramps: RM };
  const lick = (pts, r, id, z0, len) => { const cl = dim ? [SR[2], SR[1], SR[1], SR[0]] : [W, SR[3], SR[2], SR[1]]; c.body({ ...q0, f: rope(pts, r), mid: pts[Math.floor(pts.length / 2)], r: len * 0.62 + 5, R: SR, th: STUFF.matte, id, gap: 3, ao: 0, tone: ({ x, y, z, ny }) => { const d = Math.hypot(x - pts[0][0], y - pts[0][1], z - pts[0][2]) / len + Math.abs(ny) * 0.17 + ((id % 4) - 1.5) * 0.07; return { c: d < 0.3 ? cl[0] : d < 0.62 ? (ny > 0.5 ? cl[2] : cl[1]) : d < 0.86 ? (ny > 0.5 ? cl[3] : cl[2]) : cl[3] }; } }); };
  // the mane
  if (m.all) for (let i = 0; i < 11; i++) { const a = (i / 11) * TAU + m.ph * 0.5, L = m.L * [1, 0.7, 0.86, 0.62][i % 4] * (0.9 + 0.1 * S(m.ph * 3 + i)), C = (r, da) => [Math.cos(a + da) * r - 1, S(a + da) * r, -5]; lick([C(m.wrap ? 9 : 6, 0), C(7 + L * 0.4, 0.06), C(7 + L * 0.75, 0.2), C(7 + L, 0.42)], [2.8, 2.4, 1.4, 0.4], 40 + i, 0, L); }
  else if (!m.wrap && !p.ring && m.L > 2) for (let i = 0; i < m.n; i++) { const u = m.n > 1 ? i / (m.n - 1) * 2 - 1 : 0, L = m.L * [0.72, 1, 0.8, 1.06, 0.84, 0.96, 0.66][i % 7], w = (k) => S(m.ph - k * 2.6 + i * 1.7) * m.wv * k, z = -3 - (i % 3) * 2.4; lick([[-4, u * 5.4, z], [-6 - L * 0.3, u * (6.4 + 3 * m.sp) + w(0.35) - m.up * 0.3, z], [-6 - L * 0.66, u * (6 + 6 * m.sp) + w(0.75) - m.up * 0.8, z], [-6 - L, u * (4 + 9 * m.sp) + w(1.1) - m.up * 1.5, z]], [3.1, 2.7, 1.5, 0.4], 40 + i, z, L); }
  // what has come off it and is still going the same way
  for (const [x, y, r] of p.bits || []) c.body({ ...q0, f: ball([x, -y, -4], r), mid: [x, -y, -4], r: r + 2, R: SR, d: dim ? -1 : 0, lo: 1, th: STUFF.matte, id: 60, ghost: true, ao: 0 });
  // the jaw, then the skull of it: faceted, cratered, with one brow right across
  const mo = p.mo || 0, J = T.on([0, mo * 26, 0], [1, 3, 0]), dd = dim ? -1 : 0;
  c.body({ at: J.at, M: J.M, ramps: RM, f: join(0.6, box([4.4, 2.2, 0], [3.8, 1.7, 3.6], 1), bar([-1, 0.8, 0], [3, 2.4, 0], 2.6, 2.2)), mid: [3.6, 2, 0], r: 6.4, R: SN, d: dd - 1, lo: 0, th: CV, id: 12, tone: ({ x, y }) => (mo > 0.15 && y < 1 && x > 1.6 ? { R: SR, d: -1 } : 0) });
  const hd = c.body({ ...q0, f: join(0.7, cut(0.3, join(1.2, egg([-0.6, -1.2, 0], [7.2, 7, 6]), box([5, 0.6, 0], [3.6, 2.6, 3.4], 1.4)), pair(egg([4.6, -1.9, 4.2], [1.9, 1.4, 2]))), box([3.4, -4.2, 0], [3.9, 1.3, 4.9], 0.8, [0, 0, 0.16]), bar([7, -1, 0], [9.6, 1.6, 0], 1.6, 1.3)), mid: [1, -0.6, 0], r: 11.6, R: SN, d: dd, lo: 0, th: CV, id: 10, tone: ({ x, y, z }) => { for (const [a, b, r] of [[-3.4, -3.6, 1.7], [-4, 1.4, 1.2], [0, 2.6, 1]]) { const d = Math.hypot(x - a, y - b); if (z > 1 && d < r) return y < b - r * 0.2 ? -2 : -1; if (z > 1 && d < r + 0.7 && y > b) return 1; } return Math.abs(S(x * 0.7 + y * 0.5) * 2 + x * 0.3 - y * 0.6 - 0.6) < 0.2 && x < 2 ? -1 : 0; } });
  // teeth: square ones, set into the upper lip
  for (const [x, z] of [[3.2, 3.9], [5.8, 3.9], [8.2, 2.8]]) c.body({ ...q0, f: pair(box([x, 3.5, z], [1.05, 1.5, 0.8], 0.4)), mid: [x, 3.7, 0], r: 5, R: SN, d: dd + 1, lo: 3, th: STUFF.matte, id: 14 + Math.round(x), ao: 0 });
  // its crest: broken plates of ice, standing off the back of the skull
  (p.cr === 0 ? [] : [[-1, -7.4, 3.4, 60], [-4, -6.6, 4.6, 24], [-6.6, -4.4, 4.2, 2], [2, -7, 2.6, 78]]).forEach(([x, y, l, a], i) => { const g = a / 57.3; c.body({ ...q0, f: join(0.2, bar([x, y, 0], [x - Math.cos(g) * l, y - S(g) * l, 0], 1.7, 0.3)), mid: [x, y, 0], r: l + 3, R: SR, d: dd - (i & 1), lo: 0, th: STUFF.wet, id: 20 + i }); });
  // the eye: a light a long way in
  const ey = p.ey ?? 1; c.dot(hd, [4.5, -1.8, 2.2], ey === 0 ? [[-1, 0, INK], [0, 0, INK], [1, 0, INK]] : [[-2, -1, INK], [-1, -1, INK], [0, -1, INK], [1, -1, INK], [2, 0, INK], [-1, 0, INK], [0, 0, ey > 1 ? W : SR[3]], [1, 0, W], [-1, 1, INK], [0, 1, INK]], 6, [10]);
  // wound up in its own mane: broad locks of it laid slantwise one over another, their points let out behind; in the crack between two of them, one eye. wrap 1 dull and hard, 2 alight
  if (m.wrap) for (let i = 0; i < 5; i++) { const lit = m.wrap > 1, o = [-8.6, -4.9, -0.2, 4, 8][i], g = -0.5 + (i - 2) * 0.05, R = 10.8, at = (t, r = R) => { const x = Math.cos(g) * -t - S(g) * o * -1, y = S(g) * t + Math.cos(g) * o, q = r * r - x * x - y * y; return [x, y, q > 0 ? Math.sqrt(q) * 0.8 : 0]; }, W0 = Math.sqrt(Math.max(4, R * R - o * o)), E = 6 + ((i * 3) % 5) + S(m.ph + i * 2) * 1.2; void at;
    const pts = [-W0, -W0 * 0.5, W0 * 0.1, W0 * 0.72, W0 + E].map((t, k) => { const x = Math.cos(g) * -t, y = S(g) * -t * -1 + o, q = R * R - x * x - y * y; return [x, y - (k === 4 ? 1.5 : 0), q > 0 ? Math.sqrt(q) * 0.8 : 1]; }), cl = lit ? [W, W, SR[3], SR[2]] : [SR[2], SR[2], SR[1], SR[0]];
    const lk = c.body({ ...q0, f: rope(pts, [1.2, 2.5, 2.7, 2.3, 0.4]), mid: [-2, o, 4], r: 22, R: SR, d: 0, lo: 0, th: STUFF.wet, id: 70 + i, ao: 0.4, tone: ({ x, ny }) => { const t = (R - x) / (2 * R + E) + ny * 0.2 + ((i * 2) % 3 - 1) * 0.06; return { c: t < 0.3 ? (lit ? cl[0] : SR[3]) : t < 0.56 ? cl[1] : t < 0.8 ? cl[2] : cl[3] }; } }); if (i === 2 && !lit) c.dot(lk, [5.4, -2.4, 9.4], [[-3, 0, INK], [-2, 0, INK], [-1, 0, INK], [0, 0, W], [1, 0, W], [2, 0, INK], [-2, -1, INK], [-1, -1, INK], [0, -1, INK], [1, -1, INK], [2, -1, INK], [3, -1, INK], [-1, 1, INK], [0, 1, INK]], 9, [70, 71, 72, 73, 74]); }
  // let go all round: a flat wheel of it, the bright end running on ahead. ring: where that end is (degrees, 0 before it, 90 toward the eye)
  if (p.ring !== undefined) { const n = 13, RR = 41, pt = (a, r) => [Math.cos(a) * r, -6 + S(a) * 8.4, S(a) * 24]; for (let i = 0; i < n; i++) { const a0 = (p.ring - i * 26) / 57.3, l = 0.72, r = RR - (i % 3) * 3.2, u = i / n, cl = u < 0.24 ? [W, W, SR[3]] : u < 0.5 ? [SR[3], SR[3], SR[2]] : u < 0.76 ? [SR[2], SR[2], SR[1]] : [SR[1], SR[1], SR[0]], P = [1, 0.66, 0.33, 0].map((t, k) => pt(a0 - l * t, r + [-5, 0, 3, 5.4][k])); c.body({ ...q0, M: undefined, f: rope(P, [0.5, 2, 2.5, 0.5].map((v) => v * (1 + 0.24 * S(a0 - 0.3)))), mid: P[1], r: 26, R: SR, th: STUFF.matte, id: 90 + i, gap: 2, ao: 0, tone: ({ ny }) => ({ c: cl[ny > 0.45 ? 2 : ny > -0.2 ? 1 : 0] }) }); } }
  if (p.cut) swoosh(c, [p.cut[0], p.cut[1], 26], p.cut[2], p.cut[3], p.cut[4], p.cut[5] || 5, SM, true, p.cut[6] || 1);
  c.bake(); const X = p.x || 0, y = p.y ?? 9; return { lies: p.lies, body: p.body || [X - 10, -Math.round(y + 9), 20, 18], keep: (v) => SR.includes(v) || SN.includes(v), after: p.streak ? streaks(st, p.streak, SM) : undefined };
};
const fly = (i, o = {}) => ({ y: 9 + S((i / 6) * TAU) * 0.6, mo: 0.3, m: { ph: (i / 6) * TAU, ...(o.m || {}) }, bits: [[-34 - (i % 3) * 3, 2 + (i % 3) * 3, 1.2], [-40 + (i % 2) * 5, 14 - (i % 3) * 4, 0.9]], ...Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'm')) });
// down its road, at three slants
const FALL = (deg) => ({ loop: true, sfx: {}, hit: { 0: [-10, -19, 21, 19], 1: [-10, -19, 21, 19], 2: [-10, -19, 21, 19] }, keys: [0, 1, 2].map((i) => [2, { y: 9, t: [0, deg, 0], mo: 1, ey: 2, m: { L: 44 + (i % 2) * 4, n: 5, sp: 0.1, wv: 1.1, ph: i * 2.1 } }]) });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [6, fly(i)]) },
  walk: { loop: true, sfx: {}, keys: [0, 1, 2, 3, 4, 5].map((i) => [5, fly(i, { m: { L: 34, sp: 0.8 } })]) },
  // it stands in the air, and all its mane goes out from it like a sun
  bright: { tell: [1, 'heavy', 32, [-4, -44, 8, 8]], sfx: { 0: 'glint', 1: 'groan' }, keys: [[5, { mo: 0.6, m: { L: 18, sp: 1.8, up: 4 } }], ...[0, 1, 2].map((i) => [9, { x: -i * 0.6, mo: 1, ey: 2, m: { all: 1, L: 18 + (i & 1) * 3, ph: i * 0.7 } }])] },
  fall: FALL(4), falllow: FALL(38), falldown: FALL(68),
  dim: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [8, { y: 9 - [0, 1, 1.6, 0.6][i], dim: 1, ey: 0.5, mo: 0.4, m: { L: 14 + (i & 1) * 2, n: 5, sp: 0.6, up: -5, ph: i * 1.5 } }]) },
  // new: it winds itself up in its own mane till there is no face to be seen, and lets it all go at once
  furl: { tell: [2, 'heavy', 36, [-4, -32, 8, 8]], sfx: { 0: 'tick', 1: 'groan', 4: 'creak' }, keys: [[5, { mo: 0, t: [30, 0, 0], m: { L: 20, sp: 0.3, up: 8 } }], [5, { mo: 0, t: [-20, 0, 0], m: { wrap: 2, ph: 1 }, cr: 0 }], ...[0, 1, 2].map((i) => [12, { y: 9 + i * 0.5, t: [-20, 0, -12 - i * 6], m: { wrap: 2, all: 1, L: 9 + i * 3, ph: 3 + i * 1.4 }, cr: 0 }])] },
  lash: { sfx: { 0: 'swingHeavy' }, hit: { 0: [-46, -24, 92, 18], 1: [-46, -24, 92, 18] }, keys: [[4, { mo: 1, ey: 2, ring: 30 }], [4, { mo: 1, ey: 2, ring: 210 }], [12, { t: [0, 0, 0], mo: 0.5, m: { L: 26, sp: 1.2, ph: 2 } }]] },
  // new: its face turned in, the mane wrapped over it and gone hard
  guard: { sfx: { 0: 'glint' }, keys: [[4, { t: [-30, 0, 0], mo: 0, m: { L: 14, sp: 0.3 } }], [14, { m: { wrap: 1, ph: 0 }, t: [-10, 0, 0], ey: 1 }], [14, { y: 9.6, m: { wrap: 1, ph: 0.6 }, t: [-10, 0, 0], ey: 1 }], [4, { t: [-20, 0, 0], mo: 0, m: { L: 16, sp: 0.4 } }]] },
  jolt: { sfx: {}, keys: [[4, { x: -4, m: { wrap: 1, ph: 2 }, t: [-10, -16, -10] }], [5, { x: -2, m: { wrap: 1, ph: 1 }, t: [-10, 6, 4] }], [3, { mo: 0, m: { L: 14, sp: 0.4 } }]] },
  hurt: { sfx: { 0: 'glint' }, keys: [[5, { x: -4, t: [0, -26, 0], mo: 1, ey: 0, m: { L: 20, sp: 1.6, wv: 4, ph: 1 }, bits: [[8, 12, 1.6], [12, 4, 1.1]] }], [6, { x: -2, t: [0, 10, 0], mo: 0.5, ey: 0.5, m: { L: 20, sp: 1.3, ph: 2 } }]] },
  // the light goes out of it before the ice does; and it finds out about floors
  death: { sfx: { 0: 'glint', 2: 'candle', 3: 'knock' }, keys: [[5, { y: 11, t: [0, -30, 0], mo: 1, ey: 0, m: { all: 1, L: 20 } }], [6, { y: 12, t: [0, 20, 0], mo: 1, ey: 0, dim: 1, m: { L: 17, n: 7, sp: 1.3, up: 5 }, bits: [[-10, 12, 1.4], [6, 14, 1]] }], [5, { y: 10, t: [0, 60, 0], mo: 0.8, ey: 0, dim: 1, m: { L: 9, n: 6, sp: 1.1, up: 4 } }], [6, { lies: 1, y: 7.6, t: [0, 24, 0], mo: 0.5, ey: 0, dim: 1, m: { L: 0 } }], [40, { lies: 1, y: 7.4, t: [10, 10, 0], mo: 0.4, ey: 0, dim: 1, m: { L: 0 } }], [6, { lies: 1, y: 7.4, t: [10, 10, 0], mo: 0.4, ey: 0, dim: 1, m: { L: 0 } }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
void lerp;
