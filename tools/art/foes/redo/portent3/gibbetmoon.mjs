import { ball, egg, bar, rope, join, cut, ring, box, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul } from '../small/_dead.mjs';
import { cord, sheet, learn, aimed, round, trace } from './_drift.mjs';
const { FOES_DEAD: FD, PHOBOS: P, HERO, ENV: E, FOES_BEASTS: FB } = PAL, IC = E.ice, GO = E.gold, SP = P.spark, PL = P.plate, AM = FB.ember, BL = P.blood, K0 = INK, RM = [IC, GO, SP, PL, AM, BL]; learn(IC, GO, PL);
export const K = { w: 18, h: 38, back: -90, low: 60, canvas: { w: 250, h: 180, ox: 125, oy: 120 } };
const G = Math.PI / 180;
// the crescent: a flat round loaf with a round bite out of it; its own face is on the edge of the bite, looking ahead
const DISC = egg([0, 0, 0], [17.6, 20, 7]), BITE = bar([11.6, -2, -20], [11.6, -2, 20], 15), HORN = [[6.6, -17.6], [14.4, 11.8]];
// p: h its middle over the floor line; x; yaw; pt how far it is tipped (degrees); dk 0 crescent, 1 its dark side; ch the two chains' ways [(k, i) -> degrees, ...]; sw their swing; dr the drop's swing; ey 0 1 2; jw its mouth open; nc no chains; nd no drop
export const paint = (st, fr, p) => {
  const c = clay(st), T = frame3([p.x || 0, -(p.h ?? 27), 0], [p.yaw ?? 12, p.pt || 0, p.ro || 0]), ey = p.ey ?? 1, jw = p.jw || 0, sw = p.sw || 0;
  // its irons: a chain from its belly and one from its lower horn, a lock at the end of each
  if (!p.nc) for (const [i, q] of [p.bh ? [-17.6, 3, -1] : [-8, 16, 2], p.bh ? [12.6, 12, -4] : [13.6, 11.6, 0]].entries()) { const A = T.p(q), w = p.ch ? p.ch[i] : (k) => 90 + (i ? -7 : 9) + sw * (0.4 + k * 0.6), n = (p.cl || [5, 6])[i], L = cord(A, n, 2.7, w).map((v) => (p.gr !== undefined && v[1] > p.gr ? [v[0], p.gr, v[2]] : v)), e = L[n], a = p.gr !== undefined && e[1] > p.gr - 4 ? -1.4 : (w(1, n) - 90) * G;
    L.slice(1).forEach((b, j) => { const m = mix2(L[j], b, 0.5), an = Math.atan2(b[1] - L[j][1], b[0] - L[j][0]) / G; c.body({ f: j & 1 ? bar([-1.5, 0, 0], [1.5, 0, 0], 0.75) : cut(0, egg([0, 0, 0], [2.3, 1.65, 0.8]), egg([0, 0, 0], [1.1, 0.6, 3])), at: m, turn: [0, an, 0], mid: [0, 0, 0], r: 2.6, R: PL, d: 0, lo: 1, cap: 5, th: STUFF.wet, id: 2 + i * 9 + (j & 1), ramps: RM }); });
    const Q = frame3([e[0] - S(a) * 1.4, e[1] + Math.cos(a) * 1.4, e[2] + 0.4], [18, a / G, 0]); c.body({ f: join(0, ring([0, 0.4, 0], 2.2, 0.75, [0, 0, 90])), at: Q.at, M: Q.M, mid: [0, 0, 0], r: 3.4, R: PL, d: 0, lo: 1, cap: 5, th: STUFF.wet, id: 5 + i * 9, ramps: RM });
    const lb = c.body({ f: join(0.4, egg([0, 5.2, 0], [4, 3.8, 2.2]), box([0, 3.4, 0], [3.2, 1.6, 1.7], 0.6)), at: Q.at, M: Q.M, mid: [0, 4.6, 0], r: 5.4, R: GO, d: 0, lo: 1, cap: 4, th: STUFF.wet, id: 6 + i * 9, ramps: RM }); c.dot(lb, [0, 4.4, 2.2], [[0, 0, K0], [1, 0, K0], [0, 1, K0], [1, 1, K0], [0, 2, K0]], 6, [6 + i * 9]); }
  // the moon
  const dk = p.dk || 0, crat = [[-11.6, -5.6, 2.4], [-8.4, 10.6, 2], [-2, 15.4, 1.5], [-3.4, -14.6, 1.7], [-13.4, 3.4, 1.3]];
  const face = join(0.7, bar([-3.2, -7.4, 3], [0.6, -5.6, 1.6], 2.1, 1.6), rope([[-1.4, -4.4, 1], [1.2, -1.4, 0.6], [4, 1.6, 0]], [1.7, 1.8, 1.5]), egg([-0.8, 5.4 - jw * 0.6, 0.4], [2.5, 1.25, 2.4]), egg([-0.2, 8.4 + jw * 1.8, 0.4], [2.4, 1.2, 2.2]), egg([2.2, 12.6 + jw * 1.4, 0], [2.7, 2.2, 2.4]), egg([-6.6, 3.4, 3.8], [3.4, 3, 2.6]));
  const mb = c.body({ f: dk ? DISC : cut(0.7, join(1, cut(0.5, DISC, BITE), face), egg([-3, -3, 7.4], [2.7, 1.9, 2.6])), at: T.at, M: T.M, mid: [0, 0, 0], r: 21, R: IC, d: 0, lo: dk ? 0 : 1, cap: dk ? 2 : 6, th: STUFF.stone, id: 20, ramps: RM, tone: ({ x, y, z, v }) => {
    const r = Math.hypot(x / 17.6, y / 20); if (dk) { if (z < -1) return -1; const u = (1 - r) * 18.6, k = clamp((10 - x) / 14) ** 0.8 * (1 - clamp((y - 8) / 22)); if (k > 0.08 && u < 2.3 * k) return { c: IC[y < 4 ? 5 : 4] }; if (k > 0.06 && u < 4.2 * k) return { c: IC[3] }; if (k > 0.04 && u < 6.4 * k) return { c: IC[2] };
      const ld = y + 3 - (x - 6) ** 2 * 0.09, mo = y - 7.6 + (x - 6) ** 2 * 0.055; if (Math.abs(x - 6) < 4.6 && ld > -1 && ld < 1) return { c: K0 }; if (Math.abs(x - 6) < 4.6 && ld >= 1 && ld < 2.1) return { c: IC[3] }; if (Math.abs(x - 6) < 4.4 && mo > -1 && mo < 0.9) return { c: K0 }; if (Math.abs(x - 6) < 3.6 && mo >= 0.9 && mo < 2) return { c: IC[3] };
      if (Math.abs(x - 12 - y * 0.08) < 0.8 && y > -2.4 && y < 4.6) return { c: IC[3] }; for (const [a, b, s] of crat) { const d = Math.hypot(x - a * 0.8, y - b) / (s + 0.7); if (d < 1) return { c: IC[d > 0.6 && y - b > 0.3 ? 3 : 0] }; } return { c: IC[r > 0.86 ? 0 : 1] }; }
    if (y > 5.8 && y < 8 + jw * 1.6 && x > -3.2 && x < 4 && z > -1.4) return { c: jw > 0.3 ? BL[0] : BL[2] }; if (y > 4 && y < 9.8 + jw * 1.8 && x > -2.6 && x < 3.6 && z > -1.6 && Math.hypot(x - 1, y - 7) < 3.6) return { R: BL, d: 1, lo: 2 };
    for (const [a, b, q] of crat) { const d = Math.hypot(x - a, y - b) / q; if (d < 1 && z > 0) return d > 0.72 && (x - a) - (y - b) < 0 ? 1 : -2; }
    const e = Math.hypot(x, y * 0.88); return z > 0 && x < -3 && Math.abs((e - 13.6 + 40) % 3.4 - 1.7) < 0.36 && (Math.atan2(y, x) * 9 + 60) % 3 < 2 ? -1 : 0; } });
  if (!dk) { c.dot(mb, [-2.6, -3, 5.4], ey === 0 ? [[-2, 0, IC[1]], [-1, 1, IC[0]], [0, 1, IC[0]], [1, 1, IC[0]], [2, 0, IC[1]]] : p.dz ? [[-2, -2, IC[0]], [2, -2, IC[0]], [-1, -1, IC[0]], [1, -1, IC[0]], [0, 0, IC[0]], [-1, 1, IC[0]], [1, 1, IC[0]], [-2, 2, IC[0]], [2, 2, IC[0]], [0, -1, AM[4]], [-1, 0, AM[3]], [1, 0, AM[3]], [0, 1, AM[3]]] : [[-2, -1, IC[0]], [-1, -1, IC[0]], [0, -1, IC[0]], [1, -1, IC[0]], [2, 0, IC[0]], [-2, 0, AM[3]], [-1, 0, AM[4]], [0, 0, K0], [1, 0, AM[4]], [-1, 1, AM[3]], [0, 1, ey > 1 ? AM[4] : AM[2]], [1, 1, AM[2]], [-1, 2, IC[1]], [0, 2, IC[1]], ...(ey > 1 ? [[-1, -1, AM[4]], [0, -1, AM[3]], [1, -1, AM[3]], [-1, -2, IC[0]], [0, -2, IC[0]]] : [])], 9, [20]);
    const g = T.p([-9, 4.4, 6.4]); c.body({ f: join(0.3, ball([0, 0, 0], 2.1), bar([0, 0, 1.4], [0, 0, 2.4], 1)), at: g, M: T.M, mid: [0, 0, 0.6], r: 3.4, R: GO, d: 1, lo: 2, cap: 5, th: STUFF.wet, id: 24, ramps: RM });
    // the drop of cold light at its upper horn
    const ds = p.ds ?? 1; if (!p.nd) { const A = T.p([HORN[0][0], HORN[0][1], 0]), a = (90 + (p.dr || 0)) * G, U = [Math.cos(a), S(a)], q = (d, w = 0) => [A[0] + U[0] * d - U[1] * w, A[1] + U[1] * d + U[0] * w, 0.6]; c.body({ f: bar(q(0), q(3), 0.6), at: [0, 0, 0], mid: q(1.5), r: 3, R: PL, d: 1, lo: 2, id: 25, ramps: RM }); c.body({ f: join(0, bar(q(4), q(4 + 3 * ds), 0.7, 2.7 * ds), bar(q(4 + 3 * ds), q(4 + 8.6 * ds), 2.7 * ds, 0.4)), at: [0, 0, 0], mid: q(8), r: 6.4, R: SP, d: 0, lo: 0, cap: 3, th: [0.1, 0.24, 0.4, 0.62, 0.86], id: 26, ramps: RM, tone: ({ x, y }) => { const w = (x - A[0]) * -U[1] + (y - A[1]) * U[0]; return w < -0.5 ? 1 : w > 0.9 ? -1 : 0; } }); } }
  const { box: b } = c.bake(); void [b, go, mul, turn3, clamp, HERO];
  // the air it has cut: a line of light behind each horn, and the gold of its locks in a ring within
  if (p.sp) { const L = sheet(st), C = T.p([0, 0, 0]), a = p.pt * G; for (const [r, w] of [[-1.32, 19.2], [0.62, 18.2]]) trace(L, C, [C[0] + Math.cos(a + r) * w, C[1] + S(a + r) * w], -84, [IC[2], IC[4], IC[6]], 1.6, 0); L.under(); }
  if (p.bits) { const L = sheet(st); for (const [x, y, k] of p.bits) { L.dot([x, y], SP[k]); L.dot([x + 1, y], SP[Math.max(0, k - 1)]); L.dot([x, y + 1], SP[Math.max(0, k - 1)]); L.dot([x + 1, y + 1], SP[Math.max(0, k - 2)]); } L.over(0); }
  return { lies: p.lies, body: p.body || [(p.x || 0) - 17, -(p.h ?? 27) - 18, 34, 36], keep: (k) => AM.includes(k) || SP.includes(k) || BL.includes(k) || k === K0 };
};
const mix2 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const float = (i, o = {}) => { const t = (i / 8) * TAU; return { h: 25 + S(t) * 1.2, pt: S(t + 0.6) * 2.4, sw: S(t - 0.7) * 9, dr: S(t - 0.4) * 10, ...o }; };
const DIZ = (i, o = {}) => { const t = (i / 6) * TAU; return { h: 25 + S(t) * 1.4, pt: 172 + S(t) * 13, dz: 1, bh: 1, ch: [(k) => 74 - S(t) * 6 - k * 4, (k) => 92 + S(t - 0.9) * 13 * (0.4 + k * 0.6)], cl: [5, 6], jw: 0.4, sw: S(t - 0.9) * 13, dr: S(t - 0.7) * 16, ...o }; };
const CRADLE = (o = {}) => ({ h: 18.4, pt: -88, ey: 0, jw: 0.2, nd: 1, gr: -4.2, lies: 1, bh: 1, ch: [(k) => 180, (k) => (k < 0.24 ? 48 + k * 175 : k < 0.7 ? 90 : 4)], cl: [10, 16], body: [-20, -36, 40, 36], ...o });
const DARK = (o = {}) => ({ h: 26, dk: 1, cl: [3, 3], sw: 0, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [4, float(i)]) },
  walk: { loop: true, speed: 0, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = (i / 8) * TAU; return [3, float(i, { pt: 9 + S(t) * 3, sw: 27 + S(t - 0.8) * 11, dr: 22 + S(t - 0.4) * 9 })]; }) },
  // the drop at its horn swells; it nods, and the drop is let go
  cast: { tell: [1, 'glint', 30, [6, -47]], sfx: { 0: 'tick', 2: 'cast' }, keys: [[6, float(1, { pt: 8, ds: 1.1 })], [15, { h: 27, pt: -5, ds: 1.4, dr: -12, sw: -12, ey: 2, jw: 0.3 }], [15, { h: 27.6, pt: -9, ds: 1.75, dr: -6, sw: -18, ey: 2, jw: 0.5 }], [4, { h: 24, pt: 24, nd: 1, sw: 26, ey: 2, jw: 1, cast: ['spit', 17, 34] }], [9, { h: 24.6, pt: 13, nd: 1, sw: 12, jw: 0.4 }], [8, float(2, { ds: 0.5 })], [7, float(3, { ds: 0.8 })]] },
  // new: its irons are wound in, it leans back on nothing, farther and farther
  wind: { tell: [1, 'heavy', 40, [2, -30]], sfx: { 0: 'chainrun', 2: 'creak', 4: 'creak' }, keys: [[7, float(1, { pt: -8, cl: [4, 4], ey: 2, bh: 1 })], [10, { h: 25, pt: -52, cl: [2, 2], sw: 20, ey: 2, jw: 0.4, dr: -30, ch: [(k) => 90, (k) => 22], ds: 0.8, bh: 1 }], [10, { h: 25.6, pt: -76, cl: [1, 1], sw: 24, ey: 2, jw: 0.6, nd: 1, ch: [(k) => 90, (k) => 22], bh: 1 }], [10, { h: 25, pt: -90, cl: [1, 1], sw: 24, ey: 2, jw: 0.8, nd: 1, ch: [(k) => 90, (k) => 22], bh: 1 }], [10, { h: 25.4, pt: -102, cl: [1, 1], sw: 30, ey: 2, jw: 1, nd: 1, ch: [(k) => 90, (k) => 22], bh: 1 }]] },
  // and goes round like a sickle let fly
  reap: { loop: true, sfx: { 0: 'swing', 4: 'swing' }, hit: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i, [-20, -45, 40, 38]])), keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [2, { h: 25, pt: i * 45, nc: 1, nd: 1, sp: 1, ey: 2, jw: 0.8, body: [-18, -44, 36, 36] }]) },
  dizzy: { loop: true, sfx: { 0: 'creak' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [7, DIZ(i)]) },
  right: { sfx: { 0: 'chainrun' }, keys: [[5, DIZ(1, { pt: 214, ch: [(k) => 60, (k) => 140 - k * 24] })], [5, DIZ(2, { pt: 286, dz: 0, ch: [(k) => 70, (k) => 16 + k * 54] })], [6, float(1, { pt: 372, sw: -16 })]] },
  guard: { sfx: { 0: 'chainrun' }, keys: [[4, { h: 26, pt: -12, cl: [4, 4], ey: 0 }], [14, DARK()], [14, DARK({ h: 27 })], [5, float(3, { ey: 0 })]] },
  jolt: { sfx: { 0: 'anvil' }, keys: [[4, DARK({ x: -4, sw: 24, body: [-21, -44, 34, 36] })], [5, DARK({ x: -2, sw: -14, body: [-19, -44, 34, 36] })], [4, float(3, { ey: 0 })]] },
  hurt: { sfx: { 0: 'clank' }, keys: [[4, { x: -4, h: 26, pt: -34, ey: 0, jw: 1, sw: 34, dr: 40 }], [6, { x: -2, h: 25, pt: 16, ey: 0, jw: 0.5, sw: -22, dr: -26 }]] },
  // on its back, horns to the sky, like a cradle: it rocks, and is still
  death: { sfx: { 0: 'clank', 3: 'anvil', 4: 'creak' }, keys: [[6, { x: -2, h: 27, pt: -30, ey: 0, jw: 1, sw: 36, dr: 44 }], [6, { h: 25, pt: -64, ey: 0, jw: 0.8, nd: 1, bh: 1, ch: [(k) => 60, (k) => 20 + k * 40], cl: [3, 5] }], [4, { h: 22, pt: -84, ey: 0, jw: 0.6, nd: 1, bh: 1, ch: [(k) => 100, (k) => -20 + k * 90], cl: [1, 8] }], [6, CRADLE({ pt: -106, bits: [[21, -3, 2], [25, -1, 1], [17, -1, 1], [28, -5, 2]] })], [7, CRADLE({ pt: -76, bits: [[22, -1, 2], [27, -1, 1], [18, -1, 1]] })], [7, CRADLE({ pt: -95 })], [40, CRADLE()]] },
};
// the drop as it flies: a thorn of cold light, broad in front
const drop = aimed('drop', 2, (L, q, i) => { L.line([q(-8 - i * 2, 0), q(-4, 0)], SP[1]); L.poly([q(-7, 0), q(-1, -2.6), q(3, -3), q(6, 0), q(3, 3), q(-1, 2.6)], SP[2]); L.poly([q(-4, 0.4), q(0, 2.6), q(3, 3), q(5, 0.6)], SP[1]); L.line([q(-4, -0.6), q(2, -1.6)], SP[3]); if (i) L.dot(q(4, -1), SP[3]); });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { drop } });
