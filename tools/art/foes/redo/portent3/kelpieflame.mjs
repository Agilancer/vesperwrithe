import { ball, egg, bar, rope, join, cut, both, ring, box, lathe3, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul } from '../small/_dead.mjs';
import { arm, hang, sheet, learn, aimed, round } from './_drift.mjs';
const { FOES_DEAD: FD, ENV: E, HERO, FOES_BEASTS: FB } = PAL, CO = HERO.coat, SL = FD.soul, GO = E.gold, AM = FB.ember, K0 = INK, RM = [CO, SL, GO, AM]; learn(CO, SL, GO);
export const K = { w: 12, h: 35, back: -90, low: 60, canvas: { w: 250, h: 180, ox: 125, oy: 120 } };
const G = Math.PI / 180;
// p: h the middle of its bell over the floor line; x; yaw pt ro; sq how far it is drawn in (its beat); ph the swing of its arms; dg; lit 0 its glass dark, 1 as it goes, 2 white; sh its shutter down 0..1; st the way of its stalk [first, last] degrees; fl its flame 0 out, 1, 2 high; in its arms drawn up; ey 0 1 2
export const paint = (st, fr, p) => {
  const c = clay(st), T = frame3([p.x || 0, -(p.h ?? 26), 0], [p.yaw ?? -18, p.pt || 0, p.ro || 0]), ph = p.ph || 0, dg = p.dg || 0, sq = p.sq || 0, lit = p.lit ?? 1, U = p.in || 0, sh = p.sh || 0, ey = p.ey ?? 1;
  // what hangs under it: round arms, and between them flat straps of kelp with a frill to them
  const AR = [[-5, -4, -34, 8], [4, -4, 30, 8], [-9, 0, -76, 9], [-3.4, 3, -30, 9], [3, 4, 20, 8], [9, 0, 74, 9]], w = 1 - sq * 0.12;
  AR.forEach(([x, z, lead, n], i) => { const near = i > 1; arm(c, T.p([x * w * (1 - U * 0.4), 8, z]), { n: Math.max(3, Math.round(n * (1 - U * 0.6))), l: 2.5, a: p.gr !== undefined && p.lies ? (k) => 74 + i * 5 - k * (78 + i * 5) : hang(ph + i * 1.4, { lead: lead * (1 - U), amp: 22, curl: lead * 0.4 * (1 - U * 2), drag: dg + (p.gr === undefined ? 0 : (p.sp || 0)) }), floor: p.gr, r: [1.9, 0.5], R: near ? CO : CO, d: near ? 1 : -1, lo: near ? 2 : 0, cap: near ? 5 : 2, id: 2 + i, ramps: RM, tone: (t, s) => (near ? (s < -0.25 ? 1 : 0) - ((t * 6) % 1 < 0.22 ? 1 : 0) : 0) }); });
  if (U < 0.5) for (const [i, [x, lead, n]] of [[-6.4, -20, 8], [0.4, 4, 10], [6.2, 26, 7]].entries()) arm(c, T.p([x * w, 8, 1]), { n, l: 2.6, a: p.gr !== undefined && p.lies ? (k) => 84 + i * 6 - k * (90 + i * 6) : hang(ph * 1 + 2 + i * 2, { lead, amp: 15, curl: -lead, drag: dg * 1.2 + (p.gr === undefined ? 0 : (p.sp || 0)), lag: 3.6 }), floor: p.gr, r: [2.7, 0.7], tp: 1.4, R: GO, d: -2, lo: 0, cap: 2, id: 9 + i, ramps: RM, tone: (t, s) => (Math.abs(s) < 0.22 ? 1 : Math.abs(s) > 0.55 && (t * 9 + (s > 0 ? 0.5 : 0)) % 1 < 0.4 ? -1 : 0) });
  // the bell: a diver's bell of old green copper, six ribs down it and a gold hem let down in scallops
  const R0 = 13.8 * (1 - sq * 0.1), rib = (x, z) => Math.cos(Math.atan2(z, x) * 7), hemY = (x, z) => 8.4 + Math.abs(rib(x, z)) * -1.9 + sq * 0.6, prof = lathe3([[-13.6 - sq, 1.4], [-12.8 - sq, 5.4], [-10 - sq, 9], [-5.4, 11.4], [1.4, 12.4], [6, R0], [10.5, R0 + 1.6]]);
  const bell = (x, y, z) => { const r = Math.hypot(x, z) || 1; return Math.max(prof(x, y, z) - (rib(x, z) > 0.86 && y > -9 ? 0.5 : 0), y - hemY(x, z)) * 0.8 + 0 * r; };
  const bb = c.body({ f: bell, at: T.at, M: T.M, mid: [0, -1, 0], r: 17.5, R: CO, d: 0, lo: 1, cap: 5, th: STUFF.metal, id: 20, ramps: RM, tone: ({ x, y, z, ny }) => { const e = hemY(x, z) - y, k = rib(x, z); if (ny > 0.75 && e < 0.6) return { c: lit ? CO[1] : CO[0] }; if (e < 1.7) return { R: GO, d: 1, lo: 2 }; if (e < 2.6) return -2; if (y < -12.2 - sq) return { R: GO, d: 0, lo: 1, cap: 4 }; return k > 0.9 ? 1 : k > 0.72 ? -1 : (y > 1.6 && y < 2.8 ? -1 : 0) - ((x * 3.1 + y * 1.7 + 80) % 7.3 < 1 && k < 0 ? 1 : 0); } });
  // its glass: a round lamp set in the front of it in a gold ring, a lid of brass over it; and under the brim, two eyes
  const W = frame3(T.p([0, -2.6, 11.4]), [(p.yaw ?? -18) * 0.8, p.pt || 0, 0]);
  c.body({ f: join(0, both(0, ring([0, 0, 0], 7.3, 1.15, [0, 0, 90]), (x, y) => y - 3.4), rope([[-6.8, 3, 1], [-4.2, 6.6, 2], [4.2, 6.6, 2], [6.8, 3, 1]], [1, 0.9, 1])), at: W.at, M: W.M, mid: [0, 0, 0], r: 8, R: GO, d: 0, lo: 1, cap: 5, th: STUFF.wet, id: 22, ramps: RM });
  c.body({ f: both(0, egg([0, 0, -0.6], [7.2, 7.2, 4.2]), (x, y) => y - 1.4), at: W.at, M: W.M, mid: [0, 0, 0], r: 7, R: SL, d: lit > 1 ? 3 : lit ? 1 : -2, lo: lit > 1 ? 4 : lit ? 2 : 0, cap: lit > 1 ? 5 : lit ? 5 : 1, th: STUFF.wet, shade: 0, id: 23, ramps: RM, tone: ({ x, y }) => (Math.abs(((x + y * 0.6 + 30) % 5.4) - 2.7) < 0.5 ? (lit ? -1 : 1) : 0) });
  const db = c.body({ f: both(0, egg([0, 0, -1.4], [7, 6.6, 3.6]), (x, y) => 1.6 - y), at: W.at, M: W.M, mid: [0, 2, 0], r: 7, R: CO, d: -2, lo: 0, cap: 0, id: 24, ramps: RM });
  c.body({ f: box([0, 1.5, 2.4], [7.2, 0.8, 1.4], 0.4), at: W.at, M: W.M, mid: [0, 2, 2], r: 7, R: GO, d: 1, lo: 1, cap: 5, th: STUFF.wet, id: 25, ramps: RM });
  if (sh) { const k = 6.2 * sh; for (let i = 0; i < Math.round(4 * sh); i++) c.body({ f: box([0, -5.6 + i * 2.9, 5 - Math.abs(i - 1.8) * 0.4], [[4.4, 6.4, 7, 6.2][i], 1.5, 0.7], 0.4, [0, 0, -16]), at: W.at, M: W.M, mid: [0, -5.6 + i * 2.9, 3], r: 8, R: CO, d: 0, lo: 1, cap: 5, th: STUFF.wet, id: 27 + (i & 1), ramps: RM }); void k; }
  else for (const s of [-1, 1]) c.dot(db, [s * 3, 3.7, 2], ey === 0 ? [[-1, 0, K0], [0, 1, K0], [1, 0, K0]] : [[-2, 0, K0], [2, 0, K0], [-2, 1, K0], [2, 1, K0], [-1, -1, K0], [0, -1, K0], [1, -1, K0], [-1, 0, AM[3]], [0, 0, AM[5]], [1, 0, AM[4]], [-1, 1, AM[2]], [0, 1, AM[3]], [1, 1, AM[2]], ...(ey > 1 ? [[-1, -1, AM[3]], [0, -1, AM[5]], [1, -1, AM[3]], [-1, 1, AM[3]], [1, 1, AM[3]]] : [])], 9, [24]);
  // the stalk, and the flame it bears
  const [s0, s1] = p.st || [-112 + S(ph) * 8, -58 + S(ph - 1) * 26], ST = arm(c, T.p([0, -13.6 - sq, 0]), { n: 6, l: p.sl || 2.6, a: (k) => lerp(s0, s1, k) + S(k * 3.4 + ph) * 12, r: [1.3, 0.8], R: GO, d: 0, lo: 1, cap: 4, th: STUFF.wet, id: 30, floor: p.gr, ramps: RM, tone: (t) => ((t * 6) % 1 < 0.3 ? -1 : 0) }), e = ST[6], fl = p.fl ?? 1;
  c.body({ f: join(0.2, egg([0, 0, 0], [2.3, 1.2, 2.3]), ring([0, -0.4, 0], 1.9, 0.5)), at: e, turn: [0, 0, 12], mid: [0, 0, 0], r: 3, R: GO, d: 0, lo: 1, cap: 5, th: STUFF.wet, id: 31, ramps: RM });
  if (fl) { const w1 = S(ph * 2) * 1.6 - dg * 0.05, H = fl > 1 ? 1.4 : 1; c.body({ f: join(1, egg([0, -3, 0], [3.1, 3.3 * H, 2.6]), bar([0, -5, 0], [w1, -11 * H, 0], 2, 0.3), bar([-1.8, -3.4, 0], [-3 + w1 * 0.6, -8 * H, 0], 1.1, 0.2)), at: e, mid: [0, -4, 0], r: 8, R: SL, d: 0, lo: 2, cap: 5, shade: 0, id: 32, ramps: RM, tone: ({ x, y }) => { const d = Math.hypot(x, (y + 2.4) * 0.8); return { c: SL[d < 1.4 ? 5 : d < 2.6 ? 4 : y < -7.4 ? 2 : 3] }; } }); }
  const { box: b } = c.bake(); void [b, go, mul, turn3, clamp, G, ball, cut, E];
  if (p.gl) { const L = sheet(st); for (const [x, y, q] of p.gl) { L.dot([x, y], SL[q]); L.dot([x + 1, y], SL[Math.max(1, q - 1)]); L.dot([x, y - 1], SL[Math.max(1, q - 1)]); } L.over(0); }
  return { lies: p.lies, body: p.body || [(p.x || 0) - 13, -(p.h ?? 26) - 13, 26, 34], keep: (k) => AM.includes(k) || SL.indexOf(k) > 2 };
};
const float = (i, o = {}) => { const t = (i / 8) * TAU; return { h: 25 + S(t) * 1.3, sq: S(t + 1.4) * 0.8, ph: t, ...o }; };
const SHUT = (o = {}) => ({ h: 22, sq: 1.4, in: 1, sh: 1, fl: 0, st: [-140, -330], lit: 0, ...o });
const OUT = (i, o = {}) => { const t = (i / 4) * TAU; return { h: 24.4 + S(t) * 1, sq: -0.8 + S(t + 1) * 0.5, ph: t, lit: 0, fl: 0, ey: 0, pt: 9 + S(t) * 2, st: [-64, 74 + S(t) * 8], ...o }; };
const LAID = (o = {}) => ({ h: 13, pt: -66, x: 2, lit: 0, fl: 0, ey: 0, sq: -0.4, ph: 1.2, st: [172, 92], gr: -1.4, sp: -60, lies: 1, body: [-18, -28, 44, 28], ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [4, float(i)]) },
  // it goes as a jellyfish goes: a clench of the bell, and a glide
  walk: { loop: true, speed: 0, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = (i / 8) * TAU; return [3, float(i, { pt: 13 + S(t) * 4, sq: [1.6, 2, 1.2, 0.2, -0.6, -1, -0.6, 0.6][i], dg: 26 + S(t - 0.6) * 12, st: [-122 + S(t) * 6, -96 + S(t - 1) * 16] })]; }) },
  // the stalk goes back like a man's arm with a lamp in it; and the flame leaves it
  cast: { tell: [1, 'glint', 30, [-9, -55]], sfx: { 0: 'tick', 2: 'cast' }, keys: [[6, float(1, { st: [-116, -120], fl: 1 })], [15, { h: 26, pt: -10, sq: 1, ph: 1.4, fl: 2, ey: 2, st: [-122, -112], dg: -8 }], [15, { h: 26.6, pt: -14, sq: 1.6, ph: 2, fl: 2, ey: 2, st: [-128, -116], dg: -12 }], [4, { h: 24, pt: 16, sq: -0.8, ph: 3, fl: 0, ey: 2, st: [-72, 14], dg: 24, cast: ['spit', 25, 38] }], [9, { h: 24.4, pt: 9, sq: -0.4, ph: 3.6, fl: 0, st: [-78, 24], dg: 14 }], [15, float(3, { fl: 1 })]] },
  // new: the lid comes half down over its glass, and behind it the light grows
  trim: { tell: [1, 'heavy', 40, [9, -31]], sfx: { 0: 'grind', 3: 'grind' }, keys: [[7, float(1, { sq: 1.6, sh: 0.5, lit: 0, fl: 1, st: [-128, -190] })], [10, { h: 25, sq: 2, sh: 0.75, lit: 0, fl: 0, ph: 1.6, pt: 10, st: [-134, -250] }], [10, { h: 25.6, sq: 1.6, sh: 0.5, lit: 2, fl: 0, ph: 2.2, pt: 18, st: [-134, -280] }], [10, { h: 25, sq: 2, sh: 0.25, lit: 2, fl: 0, ph: 2.8, pt: 26, st: [-134, -300], ey: 2 }], [10, { h: 25.8, sq: 1.6, sh: 0, lit: 2, fl: 0, ph: 3.4, pt: 33, st: [-134, -310], ey: 2 }]] },
  beam: { sfx: { 0: 'shot' }, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [6, { h: 25 + S(i) * 0.6, sq: 0.4 - i * 0.12, ph: 3.4 + i * 0.7, lit: 2, fl: 0, ey: 2, pt: 34 - i * 5, dg: -6 + i * 2, st: [-134 + i * 2, -310 + i * 10] }]) },
  // it has no light left: the glass dark, the stalk hung down before it
  dark: { loop: true, sfx: { 0: 'sigh' }, keys: [0, 1, 2, 3].map((i) => [9, OUT(i)]) },
  kindle: { sfx: { 1: 'cast' }, keys: [[6, OUT(1, { sq: 1.6, st: [-90, 10], ey: 1 })], [6, float(1, { sq: -0.8, lit: 2, fl: 2, ey: 2 })]] },
  guard: { sfx: { 0: 'slam' }, keys: [[4, float(1, { sq: 1.4, in: 0.5, sh: 0.5, fl: 0, st: [-130, -250] })], [14, SHUT()], [14, SHUT({ h: 21.4 })], [5, float(3, { sh: 0.5, sq: 1 })]] },
  jolt: { sfx: { 0: 'clank' }, keys: [[4, SHUT({ x: -4, pt: -14, body: [-18, -36, 28, 30] })], [5, SHUT({ x: -2, pt: 9, body: [-16, -36, 28, 30] })], [4, float(3, { sh: 0.5, sq: 1 })]] },
  hurt: { sfx: { 0: 'clank' }, keys: [[4, { x: -4, h: 26, pt: -30, sq: 2, ph: 1, dg: -34, ey: 0, lit: 0, fl: 1, st: [-150, -210] }], [6, { x: -2, h: 25, pt: 17, sq: -0.6, ph: 2, dg: 20, ey: 0, lit: 1, fl: 1, st: [-60, 0] }]] },
  // the light goes out of it, and it comes down on its side like any other old lamp
  death: { sfx: { 0: 'clank', 3: 'clang', 4: 'hiss' }, keys: [[6, { x: -3, h: 27, pt: -34, sq: 2, ph: 1, dg: -40, ey: 0, lit: 2, fl: 2, st: [-150, -220] }], [6, { x: -1, h: 24, pt: -16, sq: -1, ph: 2.4, dg: -20, ey: 0, lit: 1, fl: 0, st: [-120, -240] }], [5, { h: 20, pt: -40, sq: -1, ph: 3, dg: -26, ey: 0, lit: 0, fl: 0, st: [-150, -220], gr: -1 }], [6, LAID({ h: 14, pt: -50, st: [160, 150], gl: [[-22, -4, 4], [-27, -8, 3], [-18, -9, 2]] })], [7, LAID({ pt: -72, gl: [[-24, -9, 3], [-29, -13, 2]] })], [40, LAID()]] },
};
// its flame, let go: a round heart and two tails that change places
const flame = aimed('flame', 2, (L, q, i) => { round(L, q, 1.5, 0, 2, SL[3]); for (const [y, l] of i ? [[-1.4, -9], [1.2, -6]] : [[-1.4, -6], [1.2, -9]]) { L.line([q(0, y), q(l, y * 1.4)], SL[2]); L.line([q(0, y * 0.5), q(l * 0.6, y)], SL[3]); } round(L, q, 2, 0, 1, SL[5]); });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { flame } });
