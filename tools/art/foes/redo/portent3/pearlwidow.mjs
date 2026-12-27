import { ball, egg, bar, rope, join, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul } from '../small/_dead.mjs';
import { arm, hang, sheet, learn, aimed, round } from './_drift.mjs';
const { FOES_DEAD: FD, PHOBOS: P, HERO } = PAL, GN = FD.gown, BN = FD.bone, RU = P.rune, BL = P.blood, VI = HERO.scarf, K0 = INK, RM = [GN, BN, RU, BL, VI]; learn(GN, BN);
export const K = { w: 16, h: 33, back: -90, low: 60, canvas: { w: 250, h: 180, ox: 125, oy: 120 } };
const G = Math.PI / 180, NL = 8;
// one valve of a scallop: a fan of ribs out of the hinge, bowed, its rim in lobes and rolled over. a: how far it is swung about the hinge, 0 straight up, 90 toward the eye; wide: half its fan (radians); dip: how much shorter it is in the middle
const valve = (c, T, a, { len, bow, wide = 1.42, dip = 0, side = 1, d = 0, id, beads, lo = 0, cap = 5, lit }) => {
  const M = mul(T.M, turn3([0, 0, 0])), ca = Math.cos(a * G), sa = S(a * G), R3 = [[1, 0, 0], [0, ca, sa], [0, -sa, ca]], H = { at: T.p([0, 0, 0]), M: mul(M, R3) };   // (a turn about the hinge)
  const rib = (w) => Math.cos((w / wide) * NL * Math.PI), rim = (w) => len * (1 - dip * Math.cos(clamp(Math.abs(w) / wide) * Math.PI * 0.5) ** 2 - (dip ? 0 : 0.16 * (1 - Math.cos(w)))) + rib(w) * 0.9, Z = (q, w) => bow * S(clamp(q, 0, 1.1) * Math.PI * 0.62) + rib(w) * 0.75 * q * side;
  const f = (x, y, z) => { const r = Math.hypot(x, y), w = Math.atan2(x, -y), e = rim(clamp(w, -wide, wide)), q = r / e; return Math.max(r - e, Math.abs(z - Z(q, w)) - 1 - (q > 0.86 ? 0.55 : 0), (Math.abs(w) - wide) * Math.min(r, 14)) * 0.66; };
  const b = c.body({ f, at: H.at, M: H.M, mid: [0, -len * 0.42, 0], r: len * 1.06 + 2, R: GN, d, lo, cap, th: STUFF.matte, id, ramps: RM, tone: ({ x, y, z, v }) => { const r = Math.hypot(x, y), w = clamp(Math.atan2(x, -y), -wide, wide), q = r / rim(w), g = rib(w); return lit && q > 0.9 ? (z - Z(q, w) > 0.2 && g > -0.35 ? { c: GN[5] } : -1) : q < 0.93 && g < -0.62 ? -2 : q > 0.9 ? 1 : ((q * 3.4 + 0.2) % 1 < 0.2 ? -1 : 0) + (v > 0.8 && g > 0.3 ? 1 : 0); } });
  if (beads) for (let i = 1; i < NL; i++) { const w = lerp(-wide, wide, i / NL), q = 0.7; c.dot(b, [S(w) * rim(w) * q, -Math.cos(w) * rim(w) * q, Z(q, w) + side], [[0, 0, BN[5]], [1, 0, BN[4]], [0, 1, BN[4]], [1, 1, BN[2]]], 9, [id]); }
};
// p: h its hinge over the floor line; x; yaw; pt nod; ro roll; op how far it is open (0 shut, 1 as it goes about, 1.5 agape); ph the swing of its arms; dg how far its going leaves them behind; ey 0 1 2; mo mouth
export const paint = (st, fr, p) => {
  const c = clay(st), T = frame3([p.x || 0, -(p.h ?? 13), 0], [p.yaw ?? -24, p.pt || 0, p.ro || 0]), op = p.op ?? 1, ph = p.ph || 0, dg = p.dg || 0, tk = p.tk || 0;
  for (const [i, [x, z, lead, len]] of [[-6, -2, -40, 7], [5, -2, 36, 7], [-11, 1, -96, 9], [-5, 3, -52, 8], [0, 4, 6, 7], [5, 3, 54, 8], [11, 1, 96, 9]].entries()) arm(c, T.p([x * (1 - tk * 0.5), 1, z]), { n: Math.round(len * (1 - tk * 0.55)), l: 2.3, a: hang(ph + i * 1.7, { lead: lead * (1 - tk) , amp: 24, curl: lead * 0.34 + tk * lead * 2, drag: dg }), floor: p.gr, r: [1.75, 0.5], R: GN, d: i < 2 ? -2 : -1, lo: i < 2 ? 0 : 1, cap: i < 2 ? 1 : 3, id: 2 + i, ramps: RM, tone: (t, s) => (t > 0.86 ? 1 : (t * 7) % 1 < 0.3 ? -1 : 0) });
  const shut = op <= 0.25, back = p.bv ?? (shut ? 4 : lerp(11, -14, clamp(op, 0, 2))), front = lerp(9, 40, clamp(op, 0, 2));
  valve(c, T, back, { len: op > 0.25 ? 27 : 25, bow: -3.6, wide: shut ? 1.36 : 1.6, side: 1, d: 0, id: 10, lit: shut });
  const PR = p.pr || T.p([0, -11.6, 3]);
  if (op > 0.25 && !p.gone) { const Q = p.pr ? frame3(p.pr, [p.yaw ?? -24, p.pn || 0, p.prl || 0]) : frame3(PR, [p.yaw ?? -24, (p.pn || 0) + (p.pt || 0), 0]), b = c.body({ f: ball([0, 0, 0], 9.2), at: Q.at, M: Q.M, mid: [0, 0, 0], r: 11, R: BN, d: 0, lo: 2, cap: 5, th: STUFF.wet, id: 20, ramps: RM, tone: ({ v, nx, ny }) => (v < 0.24 ? { R: GN, d: 2 } : nx < -0.72 && ny > -0.2 && v < 0.5 ? { R: GN, d: 2 } : 0) }), ey = p.ey ?? 1;
    for (const s of [-1, 1]) c.dot(b, [1.2 + s * 3.2, -0.6, 7], p.dz || ey === 0 ? [[-2, -1, BN[2]], [-1, -1, BN[2]], [0, -1, BN[2]], [1, -1, BN[2]], [2, -1, BN[2]], [-2, 0, VI[1]], [2, 0, VI[1]], [-2, 1, VI[0]], [-1, 1, VI[0]], [0, 1, VI[0]], [1, 1, VI[0]], [2, 1, VI[0]], [-1, 0, BN[3]], [0, 0, BN[3]], [1, 0, BN[3]], [-1, 2, VI[1]], [0, 2, VI[1]], [1, 2, VI[1]]] : ey === 0 ? [[-1, 0, K0], [0, 1, K0], [1, 0, K0]] : [[-2, -1, VI[0]], [-1, -2, VI[0]], [0, -2, VI[0]], [1, -2, VI[0]], [2, -1, VI[0]], [-1, -1, RU[1]], [0, -1, RU[0]], [1, -1, RU[1]], [-1, 0, BN[5]], [0, 0, RU[2]], [1, 0, K0], ...(ey > 1 ? [[0, 1, RU[3]], [-1, 1, K0], [1, 1, K0]] : [])], 9, [20]);
    c.dot(b, [1.4, 3.4, 7], p.mo ? [[-1, 0, BL[3]], [0, -1, BL[3]], [1, 0, BL[3]], [0, 0, K0], [0, 1, K0], [-1, 1, BL[2]], [1, 1, BL[2]], [0, 2, BL[3]]] : [[-1, 0, BL[2]], [0, 0, BL[3]], [1, 0, BL[2]], [0, 1, BL[3]]], 9, [20]); }
  // the thread it hangs on, once it is out of its shell: silk, and silk hangs a little unless it is pulled
  if (p.pr) { const A = T.p([1, -6, 6]), B = p.pr, sl = p.sl ?? 0; c.body({ f: rope([0, 0.25, 0.5, 0.75, 1].map((t) => [lerp(A[0], B[0], t), Math.min(p.gr ?? 90, lerp(A[1], B[1], t) + sl * 4 * t * (1 - t)), lerp(A[2], 6, t)]), [0.62, 0.62, 0.62, 0.62, 0.62]), at: [0, 0, 0], mid: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + sl / 2, 4], r: Math.hypot(A[0] - B[0], A[1] - B[1]) / 2 + sl + 3, R: BN, d: 1, lo: 3, cap: 5, id: 21, ramps: RM }); }
  if (op > 0.25) valve(c, T, front, { len: 24, bow: 4.4, wide: 1.2, dip: 0.6, side: 1, d: 0, id: 12, beads: 1 }); else { const wv = (x) => -3.4 + Math.cos(x * 0.86) * 1.3 - Math.abs(x) * 0.12, rb = (x) => Math.cos(x * 0.86);
    c.body({ f: (x, y, z) => Math.max(egg([0, -3.6, 3], [20.4, 8.6, 9.4])(x, y, z) - rb(x) * 0.5, wv(x) - y), at: T.at, M: T.M, mid: [0, 0, 3], r: 22, R: GN, d: 0, lo: 0, cap: 5, th: STUFF.matte, id: 12, ramps: RM, tone: ({ x, y }) => { const e = y - wv(x); return e < 1.2 ? { c: GN[4] } : e < 2 ? { c: GN[1] } : rb(x) < -0.6 ? -2 : (e * 0.4) % 1 < 0.2 ? -1 : 0; } });
    c.body({ f: (x, y, z) => Math.max(egg([0, -4, 2.4], [19.6, 8.6, 9.6])(x, y, z), Math.abs(y - wv(x) + 0.5) - 0.62), at: T.at, M: T.M, mid: [0, -3, 3], r: 21, R: GN, d: 0, lo: 0, shade: 0, id: 13, ramps: RM, tone: () => ({ c: K0 }) }); }
  // the small pearl on her lip, that she is about to spit
  if (p.lp) { const q = p.lp; c.body({ f: ball([0, 0, 0], q[2]), at: [q[0], q[1], 24], mid: [0, 0, 0], r: q[2] + 1, R: BN, d: 1, lo: 3, cap: 5, th: STUFF.wet, id: 22, ramps: RM, tone: ({ v }) => (v < 0.3 ? { R: GN, d: 3 } : 0) }); }
  const { box: b } = c.bake(); void [b, egg, bar, go, sheet, turn3];
  // the way it has come along the floor, white going to rose
  if (p.str) { const L = sheet(st), [x, y] = p.pr, n = p.str; L.poly([[x, y - 8], [x - 8, y - 6.6], [x - n, y - 0.6], [x - n - 2, y + 2], [x - n, y + 3], [x - 8, y + 7], [x, y + 8]], GN[4]); L.poly([[x, y - 7], [x - 7, y - 5], [x - n * 0.62, y], [x - 7, y + 4], [x, y + 6]], BN[3]); L.poly([[x, y - 6], [x - 6, y - 3.6], [x - n * 0.45, y - 1], [x - 6, y + 1], [x, y + 2]], BN[4]); L.under(); }
  return { lies: p.lies, body: p.body || [(p.x || 0) - 19, -(p.h ?? 13) - 25, 38, 36], keep: (k) => RU.includes(k) || BL.includes(k) };
};
const float = (i, o = {}) => { const t = (i / 8) * TAU; return { h: 13 + S(t) * 1.1, ph: t, op: 1 + S(t + 1) * 0.06, ...o }; };
const FALL = (o = {}) => ({ x: -4, h: 4.6, op: 1.9, pt: -5, ph: 1.4, gr: -1, ey: 0, sl: 9, lies: 1, body: [-20, -24, 40, 24], ...o });
const SHUT = (o = {}) => ({ h: 11, op: 0, tk: 0.45, ph: 0, ...o });
// the shell held up out of the way, and its pearl at the end of the silk
const FLING = (x, y, o = {}) => ({ h: 27, op: 1.1, ph: 1, pr: [x, y, 6], ey: 2, mo: 1, ...o });
const OUT = (i, o = {}) => { const t = (i / 6) * TAU; return { h: 15 + S(t) * 0.8, op: 0.9 + S(t) * 0.08, ph: t, gr: -1, pr: [35 + S(t) * 2.4, -9.4, 6], pn: S(t) * 15 + 6, sl: 7, dz: 1, mo: 1, lies: 1, body: [-15, -36, 59, 36], ...o }; };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [4, float(i)]) },
  // it goes as a scallop goes: a clap of the shell, and a skip
  walk: { loop: true, speed: 0, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = (i / 8) * TAU; return [3, float(i, { h: [12, 12.6, 14, 15.4, 15.6, 14.6, 13, 12][i], op: [1.1, 0.8, 0.56, 0.7, 0.9, 1.05, 1.15, 1.15][i], bv: [2, 20, 35, 38, 18, -6, -14, -8][i], pt: 8 + S(t) * 3, dg: 22 + S(t - 0.8) * 16 })]; }) },
  // the shell stands wide, the pearls along its lip shine; and one of them is spat
  cast: { tell: [1, 'glint', 30, [21, -23]], sfx: { 0: 'creak', 2: 'coin' }, keys: [[6, float(1, { op: 0.7 })], [15, { h: 16, op: 1.8, pt: -9, ph: 1.4, ey: 2, pn: 8, dg: -10, lp: [17, -20, 2.2] }], [15, { h: 17, op: 2, pt: -13, ph: 2, ey: 2, pn: 12, dg: -16, lp: [18, -23, 3.9] }], [4, { h: 12.4, op: 0.7, pt: 14, ph: 2.8, ey: 1, mo: 1, dg: 22, cast: ['spit', 22, 25] }], [9, { h: 12.6, op: 0.9, pt: 8, ph: 3.4, mo: 1, dg: 12 }], [14, float(3)]] },
  // new: it takes its pearl out of its shell on a thread of silk, and draws it back, higher and higher
  wind: { tell: [1, 'heavy', 40, [-20, -52]], sfx: { 0: 'creak', 2: 'whine', 4: 'whine' }, keys: [[7, { h: 20, op: 1.3, ph: 0.6, pr: [2, -38, 6], ey: 2 }], [10, FLING(-13, -51, { pn: -14, pt: -4 })], [10, FLING(-22, -49, { pn: -26, pt: -8, ph: 1.8 })], [10, FLING(-20, -53, { pn: -22, pt: -8, ph: 2.6 })], [10, FLING(-27, -50, { pn: -34, pt: -13, ph: 3.4 })]] },
  // and it goes by under it, along the floor, to the end of the silk
  fling: { sfx: { 0: 'swingHeavy', 2: 'grind', 4: 'ting' }, hit: { 1: [-26, -19, 36, 19], 2: [2, -19, 36, 19], 3: [30, -19, 36, 19], 4: [52, -19, 32, 19] }, keys: [[2, FLING(-28, -24, { pn: 20, pt: 4, str: 0 })], [2, FLING(1, -9.6, { pn: 100, pt: 8, str: 22, lies: 1 })], [2, FLING(28, -9.6, { pn: 200, pt: 12, str: 26, lies: 1 })], [2, FLING(56, -9.6, { pn: 300, pt: 14, str: 26, lies: 1 })], [4, FLING(74, -9.8, { pn: 372, pt: 16, str: 20, lies: 1 })], [5, FLING(70, -9.6, { h: 24, pn: 356, pt: 10, sl: 4, dz: 1, lies: 1 })], [5, FLING(58, -9.6, { h: 21, pn: 320, pt: 5, sl: 7, dz: 1, lies: 1 })], [6, FLING(45, -9.5, { h: 18, pn: 376, pt: 2, sl: 8, dz: 1, lies: 1, gr: -1 })]] },
  out: { loop: true, sfx: { 0: 'tick' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [6, OUT(i)]) },
  reel: { sfx: { 0: 'ting', 2: 'knock' }, keys: [[5, { h: 16, op: 1.2, ph: 1, pr: [24, -13, 6], pn: -20, sl: 1, ey: 2, mo: 1 }], [5, { h: 16, op: 1.3, ph: 1.6, pr: [12, -24, 6], pn: -40, ey: 2, mo: 1 }], [6, float(1, { op: 0.8, ey: 0 })]] },
  guard: { sfx: { 0: 'slam' }, keys: [[4, float(1, { op: 0.5 })], [14, SHUT()], [14, SHUT({ h: 10.4 })], [5, float(3, { op: 0.6 })]] },
  jolt: { sfx: { 0: 'knock' }, keys: [[4, SHUT({ x: -4, pt: -13, body: [-20, -34, 34, 34] })], [5, SHUT({ x: -2, pt: 8, body: [-18, -34, 34, 34] })], [4, float(3, { op: 0.6 })]] },
  hurt: { sfx: { 0: 'gasp' }, keys: [[4, { x: -4, h: 14, op: 1.5, pt: -26, ph: 1, dg: -34, ey: 0, mo: 1, pn: -12 }], [6, { x: -2, h: 13, op: 0.7, pt: 14, ph: 2, dg: 18, ey: 0, pn: 8 }]] },
  // the shell falls open for good, and what was in it rolls away
  death: { sfx: { 0: 'gasp', 2: 'knock', 4: 'grind' }, keys: [[6, { x: -3, h: 16, op: 1.5, pt: -34, ph: 1, dg: -40, ey: 2, mo: 1, pn: -16 }], [6, { x: -1, h: 14, op: 1.2, pt: -12, ph: 2, dg: -16, ey: 0, mo: 1, pr: [9, -30, 6], pn: 30, sl: 3 }], [5, { h: 9, op: 1.5, pt: 0, ph: 3, gr: -1, ey: 0, mo: 1, pr: [17, -14, 6], pn: 90, sl: 5, lies: 1 }], [6, FALL({ pr: [27, -9.4, 6], pn: 170 })], [8, FALL({ pr: [38, -9.4, 6], pn: 280 })], [40, FALL({ pr: [42, -9.4, 6], pn: 296 })]] },
};
// one of the pearls from its lip
const pearl = aimed('pearl', 1, (L, q) => { L.poly([q(-10, 0), q(-1, -2.6), q(-1, 2.6)], GN[3]); L.poly([q(-8, -0.4), q(-1, -1.6), q(-1, 1)], GN[5]); round(L, q, 1, 0, 3, BN[3]); round(L, q, 1, 0.6, 2, BN[4]); L.dot([q(1, 0)[0] + 1, q(1, 0)[1] - 1], BN[5]); L.dot([q(1, 0)[0], q(1, 0)[1] - 1], BN[5]); L.dot([q(1, 0)[0] - 2, q(1, 0)[1] + 2], RU[2]); });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { pearl } });
