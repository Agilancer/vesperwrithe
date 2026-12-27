// The Pall Choir, remade: a pallbearer of the Bone Yards, so big that he bore the whole coffin by himself, and he has never set it down. It stands open on his back with the choir in it, all six of them singing, and the one at the bottom still reaches out.
import { ball, egg, bar, rope, join, slab, cut, ring, lathe3, box, grown, figure, rag, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul, learn, stride, all, HERO_SMEAR, streaks, crescent, G, cos, sin, over, looks, stamp, visage, eyes, still, reach, trail } from '../wake/_work.mjs';
import { hand } from '../small/_dead.mjs';
const { ENV: E, PHOBOS: P0, FOES_DEAD: FD, FOES_BEASTS: FB, FOLK, HERO, ZOMBIE: ZO } = PAL, SK = [FB.leaf[0], ...ZO.flesh], GO = E.gold, IR = E.iron, BN = P0.bone, LE = P0.leather, WD = FOLK.apron, VI = P0.violet, BK = P0.black, FL = E.flame, RM = [SK, GO, IR, BN, LE, WD, VI, BK, FL]; learn(...RM);
export const K = { k: 1.42, w: 27, h: 105, back: -80, canvas: { w: 440, h: 240, ox: 190, oy: 210 } };
const CROWN = `
  ....T....T....T..
  ....TT..TTT..TT..
  ....TTtTTTTTtTT..
  ....TTTTTTTTTTT..
  ....tttttttttttt.`, BARE = `
  .................
  .................
  .................
  .....ssmmmlll....
  ...assmmmllllLl..`, FACE = `
  ..assmmmlllLLLLl.
  ..aassmmmllLLLLL.
  ..aassmmmmllLLLL.
  ..aassmmmmarrrrr.
  ..aaslLmmmsaweaL.
  ..aaslsmmmmaaaLLL
  ..aaasmmsmLLLsLl.
  ..aaasmmsaNNNNl..
  ...aassmsmmlllLl.
  ...aaassmmmlllL..
  ....aaassmmmml...`, INKS = { skin: [SK[1], SK[2], SK[3], SK[4], SK[5]], trim: [GO[4], GO[2]], brow: INK, lip: SK[0] };
const V = visage('pallchoir', { rise: 4, px: CROWN + FACE }, INKS), HD = looks(V), LAID = looks(visage('pallchoir_laid', { rise: 4, px: BARE + FACE }, INKS)).back;   // (dead, he has lost his crown)
// a sewn-up cut: q how far off it, y along it
const seam = (q, y) => (Math.abs(q) < 0.55 ? -2 : Math.abs(q) < 1.9 && ((y + 60) % 3.2) < 1.1 ? { R: IR, d: 1, th: STUFF.matte } : 0);
const B = { hip: 25, waist: 7.4, sh: 20, sw: 14.8, neck: 20, nx: 4, look: 12, yaw: 30, lean: 8, bend: 14, hw: 6, st: 6.6, R: SK, th: STUFF.skin, ramps: RM, nk: 0, far: -1,
  legs: { len: [13.4, 12.8], r: [7.8, 5.6, 3.5], tone: ({ x, y }) => 0 }, foot: ({ x }) => (x > 7 ? 1 : 0), fs: [1.7, 1.9],
  torso: { hip: [9, 7, 10], bx: 2.8, belly: [13.8, 11.4, 14], chest: [11, 10.8, 14], R: SK, low: ({ x, y, z }) => (Math.hypot(z - 1, (y + 4) * 1.2) < 1.4 && x > 6 ? -2 : x > 0 ? seam(z - 7 + y * 0.35, y) : 0),
    high: ({ x, y, z }) => { const p = Math.hypot((Math.abs(z) - 5.8) * 0.8, y + 12); return x < 1 ? 0 : x > 2 && Math.abs(z - 9.4 - (y + 12) * 0.2) < 1.9 ? seam(z - 9.4 - (y + 12) * 0.2, y) : p < 4.6 ? 0 : p < 6 && y > -12 ? -1 : Math.abs(z) < 0.8 && y < -5 ? -1 : 0; } },
  arms: { len: [15.4, 14.4], r: [7.8, 6.6, 5.2], R: SK, H: SK, hand: 2.2, tone: ({ u }) => (u > 1.46 && u < 1.8 ? { R: IR, d: Math.abs(u - 1.63) > 0.12 ? 2 : 0, th: STUFF.metal } : 0) } };
// the coffin, its head up: an outline cut from a deep board and hollowed; its open side is +z. Middle at the middle of it
const CO = [[-9, -33], [9, -33], [16, -14], [9, 33], [-9, 33], [-16, -14]], CI = [[-7, -30.6], [7, -30.6], [13.4, -13.8], [7, 30.6], [-7, 30.6], [-13.4, -13.8]];
const near = (P, x, y) => { let d = 1e9; for (let i = 0; i < P.length; i++) { const A = P[i], Q = P[(i + 1) % P.length], e = [Q[0] - A[0], Q[1] - A[1]], t = clamp(((x - A[0]) * e[0] + (y - A[1]) * e[1]) / (e[0] ** 2 + e[1] ** 2)); d = Math.min(d, Math.hypot(x - A[0] - e[0] * t, y - A[1] - e[1] * t)); } return d; };
export const coffin = (c, at, M, o = {}) => {
  c.body({ f: cut(0.1, slab(CO, 6.4, 0.5), slab(CI, 5.6, 0.2, 2.4)), at, M, mid: [0, 0, 0], r: 36, R: WD, d: -1, lo: 0, th: STUFF.matte, id: 44, gap: 9, ramps: RM, tone: ({ x, y, z, nz }) => { const e = near(CO, x, y);
    if (z > 4.6 && e < 2.8) return { R: GO, d: e < 0.9 ? 0 : -1, th: STUFF.metal };                                                                  // the gilt lip of it
    if (z < -5) return e < 2.2 ? { R: GO, d: -1, th: STUFF.metal } : (Math.abs(x) < 1.7 && y > -25 && y < 22) || (Math.abs(y + 13) < 1.7 && Math.abs(x) < 7.4) ? { R: GO, d: 0, th: STUFF.metal } : e > 3.8 && e < 5 ? -1 : 1;   // its bottom, that he turns to a blow
    if (nz > 0.5 && z < 0) return { R: VI, d: -2 + (((Math.abs(x) * 0.7 + y + 80) % 9) < 1 ? 1 : 0), lo: 0 };                                           // the quilting inside
    return Math.abs(y + 14) < 1.4 || Math.abs(y - 16) < 1.4 ? { R: GO, d: 0, th: STUFF.metal } : ((y + 60) % 7) < 0.8 ? -1 : 0; } });
};
const HEAD = [[-0.6, -25, 0], [-8, -16.6, 1], [5.6, -16, 2], [-1.4, -8, 3], [-8.6, -2.4, 4], [7.6, -4, 5], [-4, 7, 6]];
// one of the choir; mo how wide it sings
export const singer = (c, at, M, mo, id, hot = 0) => { const J = go(M, [0.2, 1.2, 0], at); c.body({ f: join(0.8, egg([0, -1.6, 0], [4.1, 3.9, 3.8]), egg([1.8, 0.8, 0], [2.4, 1.7, 2.4])), at, M, mid: [1, 0, 0], r: 7, R: BN, d: 0, lo: 1, th: STUFF.bone, id, ramps: RM, tone: ({ x, y, z }) => (x > 1.2 && Math.hypot((Math.abs(z) - 1.8) * 1.05, y + 0.7) < 1.5 ? { c: Math.abs(Math.abs(z) - 1.8) < 0.95 && Math.abs(y + 0.5) < 0.5 ? FL[hot ? 3 : 2] : INK } : x > 3 && Math.hypot(z * 1.3, y - 1) < 0.7 ? { c: INK } : 0) });
  c.body({ f: join(0.6, egg([2.2, 1.9, 0], [2.6, 1.3, 2.4])), at: J, M: mul(M, turn3([0, mo * 34])), mid: [2, 2, 0], r: 4, R: BN, d: -1, lo: 1, th: STUFF.bone, id: id + 0.5, ramps: RM });
  if (mo > 0.2) c.body({ f: egg([2.4, 3 + mo * 0.6, 0], [1.6, 0.8 + mo * 1.5, 1.7]), at, M, mid: [2.6, 3.4, 0], r: 3.4, R: BK, d: -2, cap: 0, id: id + 0.7, ramps: RM }); };
// its hand spread like a spider: four long fingers out, and in again to their points
const CLAW = join(0.5, egg([2.4, 0, 0], [3.4, 3.4, 2]), ...[-40, -14, 13, 40].flatMap((a, i) => { const K = [2.6 + cos(a * G) * 7, sin(a * G) * 8.4, i & 1 ? 1 : 0], T = [K[0] + 6.4 - Math.abs(a) * 0.02, K[1] * 1.12, K[2]]; return [bar([2.4, sin(a * G) * 3, 0], K, 1.25, 1.2), ball(K, 1.6), bar(K, T, 1.15, 0.5)]; }));
// an arm of the one inside: [elbow, wrist] in clay's own space, bone, and long
const boneArm = (c, A, [J, W], q, id, d = 0) => { const D = W.map((n, i) => n - J[i]), an = Math.atan2(D[1], D[0]) / G; for (const [a, b, r0, r1, i] of [[A, J, 2.3, 2, 0], [J, W, 2, 1.6, 1]]) c.body({ f: join(0.8, bar(a, b, r0, r1), ball(a, r0 + 1), ball(b, r1 + 1.1)), at: [0, 0, 0], mid: a.map((n, k) => (n + b[k]) / 2), r: Math.hypot(...a.map((n, k) => n - b[k])) / 2 + 4, R: BN, d, lo: 1, th: STUFF.bone, id: id + i, ramps: RM }); c.body({ f: q < 0.6 ? CLAW : hand(q, 2, 3.4), at: W, M: turn3([0, an, q < 0.6 ? 0 : 55]), mid: [7, 0, 0], r: 15, R: BN, d, lo: 1, th: STUFF.bone, id: id + 2, ramps: RM }); };
// p: figure()'s own, and: cf0 [x, up, yaw, nod, z] the coffin off his back; cn its nod on his back; sg how far each sings (0..5); ar [[elbow][wrist] near, the same far], q how shut their claws; ap the pall's sway
export const paint = (st, fr, p) => {
  if (p.gn || p.gf) { const F0 = still(p, B), x = p.x || 0; p = { ...p }; for (const [g, h] of [['gn', 'hn'], ['gf', 'hf']]) if (p[g]) p[h] = reach(F0, [p[g][0] + x, -p[g][1], p[g][2]]); }
  const k = K.k, c = grown(st, k), F = figure(c, p, B), { T, C, H } = F, X = p.x || 0;
  const cw = p.cf0, tilt = (p.lean ?? B.lean) + (p.bend ?? B.bend) - 24 + (p.cn || 0), M = cw ? turn3([cw[2], cw[3], 0]) : turn3([-34 + (F.yaw - 30), tilt, 0]), at = cw ? [X + cw[0], -cw[1], cw[4] || 0] : go(turn3([F.yaw - 30, tilt]), [-9.6, -10, -9], C.p([0, -B.sh + 2, 0])), q = (v) => go(M, v, at);
  coffin(c, at, M);
  HEAD.forEach(([x, y, i]) => singer(c, q([x, y, 0.6]), mul(M, turn3([90 - 26, 0])), Math.max(0, p.sg ? p.sg(i) : 0.4), 60 + i * 2, p.hot));
  // the cross at the head of it
  c.body({ f: join(0.2, bar([0, -31, 0], [0, -42, 0], 1.25), bar([-3.4, -38.4, 0], [3.4, -38.4, 0], 1.2)), at: q([0, 0, -1]), M, mid: [0, -37, 0], r: 9, R: GO, d: 1, lo: 1, th: STUFF.metal, id: 46, ramps: RM });
  if (p.ar) p.ar.forEach((a, s) => boneArm(c, q([s ? 9 : -9, -20, 5]), a.map((v) => [X + v[0], -v[1], v[2]]), p.q ?? 0.3, s ? 90 : 94, s ? -1 : 0));
  else if (!p.nofing) for (const [x, y, a] of [[-15, -18, 160], [13.4, -21, 24]]) c.body({ f: hand(0.9, 1.1, 1.6), at: q([x * 0.8, y, 4.6]), M: mul(M, turn3([0, a])), mid: [3, 0, 0], r: 8, R: BN, d: 0, lo: 1, th: STUFF.bone, id: 80 + (a > 90 ? 1 : 0), ramps: RM });
  // the calves of him
  for (const [i, l] of F.legs.entries()) { const m = l.J.map((v, j) => lerp(v, l.B[j], 0.36)); c.body({ f: egg([-2.4, 0, 0], [4.4, 6.4, 4.6]), at: m, M: F.MY, mid: [-2, 0, 0], r: 9, R: SK, d: i ? 0 : -1, lo: i ? 1 : 0, th: STUFF.skin, id: i ? 24 : 4, ramps: RM }); }
  // the harness it hangs from; the pall round his hips, fringed with gold
  { const A = C.p([0.2, -B.sh * 0.54, 0]); c.body({ f: (x, y, z) => Math.max(egg([0.2, -B.sh * 0.54, 0], [11.4, 11.4, 13.6])(x, y, z), Math.min(Math.abs(z - 7.4 - (y + 8) * 0.24) - 1.5, Math.abs(z + 7.4 + (y + 8) * 0.24) - 1.5) * 0.9), at: C.at, M: C.M, mid: [0, -B.sh * 0.54, 0], r: 15, R: LE, d: 1, lo: 1, id: 36, ramps: RM, tone: ({ x, y }) => (x > 4 && Math.abs(y + 9) < 1.6 ? { R: GO, d: 0, th: STUFF.metal } : 0) }); void A; }
  { const [o = 0, w = 0] = p.ap || [], A = T.at; c.body({ f: rag({ r0: 12.4, r1: 15.6, L: 12, tr: o, w, pl: 7, dp: 0.9, up: 2, k: 1.1 }), at: go(T.M, [0.6, -2.4, 0], A), M: F.MY, mid: [0, 7, 0], r: 23, R: VI, d: -1, lo: 0, id: 27, ramps: RM, tone: ({ y }) => (y > 9.6 ? { R: GO, d: 0, th: STUFF.metal } : 0) }); c.body({ f: ring([0, 0, 0], 10.4, 2), at: go(T.M, [0.8, -4.6, 0], A), M: mul(T.M, turn3([0, 0, 6])), mid: [0, 0, 0], r: 14, R: LE, d: 1, lo: 1, id: 28, ramps: RM, tone: ({ x, z }) => (x > 9.4 && Math.abs(z - 2) < 2.2 ? { R: GO, d: 1, th: STUFF.metal } : 0) }); }
  // his crown, where it rolled
  if (p.crown) { const [x, u, a] = p.crown; c.body({ f: join(0.1, (x, y, z) => Math.max(Math.abs(Math.hypot(x, z) - 4.4) - 0.7, Math.abs(y) - 1.4), ...[0, 1, 2, 3, 4, 5].map((i) => { const b = i * TAU / 6; return bar([cos(b) * 4.4, -1, S(b) * 4.4], [cos(b) * 4.9, -4.6, S(b) * 4.9], 1.1, 0.4); })), at: [X + x, -u, 26], M: turn3([0, a, 20]), mid: [0, -1.4, 0], r: 8, R: GO, d: 1, lo: 2, th: STUFF.metal, id: 48, ramps: RM }); }
  c.bake();
  const N = C.p([5, -B.sh - 1, 0]); { const [a, b] = p.nd || [0, 0]; stamp(st, p.look === 'back' ? LAID : HD[p.look || 'level'], [(N[0] + a) * k, (N[1] - b) * k]); }
  void [slab, box, streaks, cos, sin, S, TAU, stride, crescent, clamp, egg, over, all, lathe3, rope, frame3, lerp, H, HERO];
  return { lies: p.lies, body: p.body || [X * k - 27, -((p.hy ?? 25) + 46) * k, 54, ((p.hy ?? 25) + 46) * k], keep: (v) => eyes(v) || GO.includes(v) || v === BN[0] || FL.includes(v), after: p.sm ? trail(st, [(X + 8) * k, -52 * k], p.ar ? [(X + p.ar[1][1][0] + 9) * k, -(p.ar[1][1][1] - 5) * k] : ((e) => e.map((v) => v * k))([q([0, -33, 0]), q([0, 33, 0])].sort((a, b) => b[0] - a[0])[0]), ...p.sm, [HERO_SMEAR[3], HERO_SMEAR[2], HERO_SMEAR[1]]) : undefined };
};
const ST0 = (o = {}) => ({ hy: 24.4, ln: [11, 0], lf: [-11, 0], hn: [2, 22, 20], hf: [15, 21, -10], en: [-1, 0.5, 0.5], ef: [-0.4, 0.9, -0.8], wn: [0, -80], cn: 0.5, cf: 0.5, ...o });
const SING = (a, m = 0.5) => (j) => m + 0.5 * S(a + j * 2.1), ALL = () => 1;
// the coffin up over his head, its mouth to the man
const HIGH = (o = {}) => ST0({ x: -2, hy: 24, lean: -4, bend: 2, ln: [13, 0], lf: [-13, 0], cf0: [12, 88, -64, 12, 0], gn: [2, 62, 17], gf: [16, 63, -12], en: [-1, 0.2, 0.8], ef: [0.9, 0.3, -0.8], cn: 0.8, cf: 0.8, hd: [0, -14, 0], sg: ALL, nofing: 1, ...o });
// down on the floor over him, and he on top of it
const CLAP = (o = {}) => ST0({ x: 3, hy: 19, lean: 40, bend: 22, ln: [17, 0], lf: [-14, 0, 14], cf0: [57, 7.4, -78, 90, 2], gn: [31, 17, 14], gf: [38, 17, -8], en: [-0.4, -0.3, 1], ef: [-0.2, -0.3, -1], cn: 0.1, cf: 0.1, look: 'bow', nd: [1, -3], nofing: 1, ap: [1.4, 0], body: [-24, -72, 66, 72], ...o });
const PEEK = (i, o = {}) => { const a = (i / 3) * TAU, u = Math.max(0, S(a)); return CLAP({ hy: 19 - u, cf0: [57 + S(a) * 1.4, 7.8 + u * 2.4, -78, 90 - u * 5, 2], ar: [[[82, 12 + u * 4, 15], [95 + S(a) * 3, 5 + u * 3, 17]], [[46, 14 + u * 3, 17], [38 - S(a) * 2, 5, 21]]], q: 0.2 + 0.5 * u, gn: [31 + S(a), 17 + u * 2, 14], gf: [38 + S(a), 17 + u * 2, -8], look: u > 0.5 ? 'down' : 'bow', nd: [1 + u * 2, -2 - u * 5], ...o }); };
const BEHIND = (o = {}) => ST0({ x: -3, hy: 19, lean: 20, bend: 20, ln: [10, 0], lf: [-13, 0], cf0: [23, 33.6, 126, 0, 4], gn: [12, 40, 22], gf: [26, 47, -14], en: [-0.8, 0.5, 0.9], cn: 0.9, cf: 0.9, nofing: 1, sg: () => 0, ...o });
const LIE = (d, o = {}) => { const a = d * G; return ST0({ lies: 1, look: 'back', crown: [-14, 3, 40], hy: Math.max(11, cos(a) * 25), hx: S(a) * 22 + 8, lean: d, bend: 0, ln: [24, 0, d * 0.9, 5], lf: [18, 0, d * 0.9, -5], hn: [5, 22, 18], hf: [-4, 18, -12], en: [0.3, 0.4, 1], cn: 0.2, cf: 0.2, nofing: 1, sg: () => 0, body: [-82, -26, 116, 26], ...o }); };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * TAU, q = S(a); return [8, ST0({ hy: 24.4 + q * 0.6, sg: SING(a), hf: [15, 21 - q * 0.8, -10], ap: [S(a - 1) * 0.6, a], cn0: 0 })]; }) },
  walk: { loop: true, speed: 0.6, sfx: { 0: 'thud', 4: 'thud' }, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = i / 8, a = t * TAU, L = (u, x) => { const q = stride(u, 6.8, 4.4, 0.56); return [x + q[0], -q[1], q[2]]; }; return [6, ST0({ hy: 22 + Math.abs(S(a)) * 3, lean: 12, side: cos(a) * 2, ln: L(t, 1), lf: L(t + 0.5, 0), hn: [1 - cos(a) * 6, 23.4, 20], hf: [12 + cos(a) * 7, 21, -10], cn: 0.8 + S(a * 2 - 0.9) * 2.4, sg: SING(a, 0.4), ap: [S(a * 2) * 1.2, a] })]; }) },
  jump: { keys: [[6, ST0({ hy: 17.4, lean: 22, bend: 20, sg: () => 0, hn: [-13, 16, 14] })], [8, ST0({ hy: 27, lean: 6, ln: [10, 7, 20], lf: [-9, 3, 40], hn: [-10, 12, 15], hf: [16, 8, -11], cn: -5, sg: ALL })], [8, ST0({ hy: 27, lean: 2, ln: [9, 3, -6], lf: [-3, 6, 10], hn: [-12, 4, 16], hf: [18, 2, -11], cn: 7, sg: ALL, ap: [0, 2] })]] },
  land: { sfx: { 0: 'slam' }, keys: [[4, ST0({ hy: 16.6, lean: 24, bend: 20, ln: [13, 0], lf: [-13, 0], cn: 9, sg: () => 0, hn: [-4, 22, 18] })], [6, ST0({ hy: 21, lean: 14, bend: 16, cn: -3, sg: () => 0.3 })]] },
  // as he did: the one inside puts out both its arms over his shoulders, and stabs down
  attack: { tell: [2, 'glint', 0, [44, -158]], sfx: { 0: 'creak', 1: 'rattle', 3: 'swingHeavy', 4: 'slam' }, hit: { 4: [34, -96, 72, 94] }, keys: [[9, ST0({ x: -1, hy: 23, lean: 14, sg: () => 0, cn: 3 })], [13, ST0({ x: -2, hy: 22, lean: 16, bend: 18, hot: 1, sg: SING(1, 0.6), ar: [[[-4, 98, 12], [8, 86, 16]], [[8, 100, -6], [20, 90, -4]]], q: 0.9 })], [20, ST0({ x: -3, hy: 21, lean: 18, bend: 18, hot: 1, sg: ALL, hn: [-13, 16, 15], hf: [6, 18, -12], cn: -4, ar: [[[-12, 108, 14], [15, 106, 16]], [[6, 112, -6], [32, 112, -6]]], q: -0.1 })],
      [4, ST0({ x: 1, hy: 22, lean: 24, bend: 20, hot: 1, look: 'down', sg: ALL, ar: [[[26, 98, 14], [54, 76, 15]], [[34, 100, -6], [62, 82, -6]]], q: 0.1, ln: [14, 0], lf: [-13, 0, 10], sm: [66, 9] })], [7, ST0({ x: 3, hy: 20, lean: 30, bend: 22, hot: 1, look: 'bow', nd: [0, -2], sg: ALL, cn: 5, ar: [[[33, 66, 15], [44, 17, 16]], [[45, 68, -5], [63, 19, -6]]], q: 0, ln: [16, 0], lf: [-13, 0, 14], hn: [-6, 20, 16], hf: [8, 21, -11] })], [7, ST0({ x: 3, hy: 20.6, lean: 28, bend: 22, look: 'bow', nd: [0, -2], sg: SING(2, 0.6), ar: [[[32, 66, 15], [44, 15.4, 16]], [[44, 68, -5], [63, 17, -6]]], q: 0.4, ln: [16, 0], lf: [-13, 0, 14] })], [10, ST0({ x: 1, hy: 22.6, lean: 16, sg: SING(3, 0.4), ar: [[[10, 96, 14], [34, 84, 15]], [[20, 98, -6], [42, 88, -5]]], q: 1 })], [9, ST0({ hy: 23.6, sg: () => 0.3, cn: 2 })]] },
  // new: he takes it off his back at last, and claps it down over the man, mouth under
  clap: { tell: [2, 'heavy', 30, [40, -150]], sfx: { 0: 'creak', 1: 'groan', 3: 'swingHeavy', 4: 'slam' }, hit: { 3: [34, -118, 74, 58], 4: [34, -34, 94, 34] }, keys: [[9, ST0({ x: -1, hy: 19, lean: 26, bend: 20, hn: [-14, 0, 16], hf: [-8, -4, -12], en: [-1, -0.4, 0.8], ef: [0.6, -0.6, -0.9], sg: () => 0, cn: 4 })], [11, HIGH({ x: -3, hy: 25, lean: -10, look: 'up', cf0: [-10, 84, -46, -8, -4], gn: [-10, 58, 17], gf: [4, 60, -12], sg: () => 0.4 })], [30, HIGH()],
      [4, HIGH({ x: 2, hy: 23, lean: 18, bend: 14, cf0: [44, 66, -72, 50, 0], gn: [20, 48, 16], gf: [30, 48, -11], ln: [16, 0], lf: [-12, 0, 12], look: 'down', sm: [44, 34] })], [6, CLAP()], [6, CLAP({ hy: 20, cf0: [57, 9.4, -78, 87, 2], gn: [31, 19, 14], gf: [38, 19, -8] })], [6, CLAP()]] },
  // and there it sticks, with the choir trying to get out from under; then up on his back with it again
  spent: { sfx: { 0: 'rattle', 2: 'candle', 6: 'groan', 8: 'thud' }, keys: [...[0, 1, 2, 3, 4, 5].map((i) => [10, PEEK(i)]), [9, CLAP({ hy: 22, lean: 24, cf0: [44, 34, -76, 60, 0], gn: [24, 34, 15], gf: [30, 36, -10] })], [9, HIGH({ x: -3, hy: 25, lean: -8, cf0: [-8, 84, -46, -8, -4], gn: [-8, 58, 17], gf: [6, 60, -12], sg: SING(0) })], [8, ST0({ hy: 20, lean: 22, bend: 18, cn: 6, sg: ALL })]] },
  // the coffin stood up between them, its back to the blow
  guard: { sfx: { 0: 'creak', 1: 'thud' }, keys: [[4, ST0({ hy: 21, lean: 6, bend: 10, cf0: [10, 52, 80, -16, 14], gn: [8, 50, 22], gf: [20, 56, -14], nofing: 1, sg: () => 0 })], [14, BEHIND()], [14, BEHIND({ hy: 18.6 })], [5, ST0({ hy: 21, lean: 6, bend: 10, cf0: [10, 52, 80, -16, 14], gn: [8, 50, 22], gf: [20, 56, -14], nofing: 1, sg: () => 0 })]] },
  jolt: { sfx: { 0: 'thud' }, keys: [[4, BEHIND({ x: -6, lean: 8, cf0: [20, 34.6, 126, -11, 4], gn: [8, 42, 22], gf: [21, 49, -14] })], [5, BEHIND({ x: -5, cf0: [24, 34, 126, 5, 4], gn: [14, 40, 22], gf: [28, 47, -14] })], [5, BEHIND({ x: -4 })]] },
  hurt: { sfx: { 0: 'groan' }, keys: [[5, ST0({ x: -4, hy: 24.4, lean: -14, bend: -6, hn: [-14, 6, 16], hf: [14, 0, -11], ln: [11, 3, -10], lf: [-8, 0], cn: -9, sg: ALL, hd: [0, -16, 0], look: 'up' })], [6, ST0({ x: -2, hy: 20.6, lean: 24, bend: 22, hn: [10, 14, 14], hf: [14, 12, -9], cn: 9, sg: () => 0.2, look: 'down' })]] },
  // he goes over backwards, into his own box; it fits
  death: { sfx: { 0: 'groan', 2: 'creak', 4: 'slam' }, keys: [[6, ST0({ x: -4, hy: 24.4, lean: -14, bend: -6, hn: [-14, 4, 16], hf: [14, -4, -11], ln: [11, 3, -10], lf: [-8, 0], cn: -9, sg: ALL, look: 'gape' })], [9, ST0({ x: -5, look: 'out', hy: 22, lean: -26, bend: -6, hn: [-6, -12, 16], hf: [14, -12, -11], ln: [14, 0], lf: [-7, 0, 10], cn: -4, sg: ALL })], [6, LIE(-52, { hy: 17, look: 'out', crown: null, cf0: [-26, 26, -66, -54, -4], ln: [24, 4, -40, 5], lf: [18, 0, -30, -5], hn: [6, -8, 17] })], [6, LIE(-84, { hy: 12, cf0: [-24, 7.4, -66, -88, -4], ln: [24, 7, -70, 6], lf: [20, 5, -70, -5], hn: [20, 2, 20], hf: [6, -8, -12], en: [0.2, -1, 1] })], [48, LIE(-88, { cf0: [-24, 7.4, -66, -90, -4], hn: [22, 5, 20], hf: [2, 12, -6], en: [0.2, -1, 1] })]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {} });
