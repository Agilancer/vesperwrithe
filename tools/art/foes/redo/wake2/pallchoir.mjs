// The Pall Choir, remade: a pallbearer of the Bone Yards, so big that he bore the whole coffin by himself, and he has never set it down. It stands open on his back with the choir in it, all six of them singing, and the one at the bottom still reaches out.
import { ball, egg, bar, rope, join, slab, cut, ring, lathe3, box, grown, figure, rag, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul, learn, stride, all, HERO_SMEAR, streaks, crescent, G, cos, sin, over, looks, stamp, visage, eyes, still, reach, fist } from '../wake/_work.mjs';
import { hand } from '../small/_dead.mjs';
const { ENV: E, PHOBOS: P0, FOES_DEAD: FD, FOES_BEASTS: FB, FOLK, HERO } = PAL, SK = FB.leaf.slice(0, 6), GO = E.gold, IR = E.iron, BN = P0.bone, LE = P0.leather, WD = FOLK.apron, VI = P0.violet, BK = P0.black, RM = [SK, GO, IR, BN, LE, WD, VI, BK]; learn(...RM);
export const K = { k: 1.42, w: 27, h: 105, back: -80, canvas: { w: 440, h: 240, ox: 190, oy: 210 } };
const V = visage('pallchoir', { rise: 4, px: `
  ....T....T....T..
  ....TT..TTT..TT..
  ....TTtTTTTTtTT..
  ....TTTTTTTTTTT..
  ....tttttttttttt.
  ..assmmmmlllllLl.
  ..aassmmmmmmmlll.
  ..aassmmmmmmmmll.
  ..aassmmmmmrrrrr.
  ..aaslLmmmmmweLl.
  ..aaslsmmmmmllLLl
  ..aaasmmsmmmllLl.
  ..aaasmmmNNNNNl..
  ...aassmmmllllLl.
  ...aaassmmmmmlll.
  ....aaassmmmml...` }, { skin: [SK[1], SK[2], SK[3], SK[4], SK[5]], trim: [GO[4], GO[2]], brow: INK, lip: SK[0] });
const HD = looks(V);
const B = { hip: 25, waist: 7.4, sh: 20, sw: 14.8, neck: 20, nx: 4, look: 12, yaw: 30, lean: 8, bend: 14, hw: 6, st: 6.6, R: SK, th: STUFF.skin, ramps: RM, nk: 0, far: -1,
  legs: { len: [13.4, 12.8], r: [7.6, 5.8, 4.4], tone: 0 }, foot: ({ x }) => (x > 7 ? 1 : 0), fs: [1.7, 1.9],
  torso: { hip: [9, 7, 10], bx: 2.8, belly: [13.8, 11.4, 14], chest: [11, 10.8, 14], R: SK, low: ({ x, y, z }) => (Math.hypot(z - 1, (y + 4) * 1.2) < 1.4 && x > 6 ? -2 : 0),
    high: ({ x, y, z }) => { const p = Math.hypot((Math.abs(z) - 5.8) * 0.8, y + 12); return x < 1 ? 0 : p < 4.6 ? 1 : p < 6 && y > -12 ? -1 : Math.abs(z) < 0.8 && y < -5 ? -1 : 0; } },
  arms: { len: [15.4, 14.4], r: [7.8, 6.6, 5.2], R: SK, H: SK, hand: 2, tone: ({ u }) => (u > 1.46 && u < 1.8 ? { R: IR, d: Math.abs(u - 1.63) > 0.12 ? 2 : 0, th: STUFF.metal } : 0) } };
// the coffin, its head up: an outline cut from a deep board and hollowed; its open side is +z. Middle at the middle of it
const CO = [[-9, -33], [9, -33], [16, -14], [9, 33], [-9, 33], [-16, -14]], CI = [[-7, -30.6], [7, -30.6], [13.4, -13.8], [7, 30.6], [-7, 30.6], [-13.4, -13.8]];
const near = (P, x, y) => { let d = 1e9; for (let i = 0; i < P.length; i++) { const A = P[i], Q = P[(i + 1) % P.length], e = [Q[0] - A[0], Q[1] - A[1]], t = clamp(((x - A[0]) * e[0] + (y - A[1]) * e[1]) / (e[0] ** 2 + e[1] ** 2)); d = Math.min(d, Math.hypot(x - A[0] - e[0] * t, y - A[1] - e[1] * t)); } return d; };
export const coffin = (c, at, M, o = {}) => {
  c.body({ f: cut(0.1, slab(CO, 6.4, 0.5), slab(CI, 5.6, 0.2, 2.4)), at, M, mid: [0, 0, 0], r: 36, R: WD, d: -1, lo: 0, th: STUFF.matte, id: 44, gap: 9, ramps: RM, tone: ({ x, y, z, nz }) => { const e = near(CO, x, y);
    if (z > 4.6 && e < 2.8) return { R: GO, d: e < 0.9 ? 0 : -1, th: STUFF.metal };                                                                  // the gilt lip of it
    if (z < -5.4 && nz < -0.6) return e < 2 ? { R: GO, d: -1, th: STUFF.metal } : e > 4 && e < 5.4 ? -1 : Math.abs(x) < 1.4 && y > -24 && y < 18 ? { R: GO, d: 0, th: STUFF.metal } : 0;   // its bottom, that he turns to a blow
    if (nz > 0.5 && z < 0) return { R: VI, d: -2 + (((Math.abs(x) * 0.7 + y + 80) % 9) < 1 ? 1 : 0), lo: 0 };                                           // the quilting inside
    return Math.abs(y + 14) < 1.4 || Math.abs(y - 16) < 1.4 ? { R: GO, d: 0, th: STUFF.metal } : ((y + 60) % 7) < 0.8 ? -1 : 0; } });
};
const HEAD = [[-0.6, -25, 0], [-8, -16.6, 1], [5.6, -16, 2], [-1.4, -8, 3], [-8.6, -2.4, 4], [7.6, -4, 5], [-4, 7, 6]];
// one of the choir; mo how wide it sings
export const singer = (c, at, M, mo, id) => { const J = go(M, [0.2, 1.2, 0], at); c.body({ f: join(0.8, egg([0, -1.6, 0], [4.1, 3.9, 3.8]), egg([1.8, 0.8, 0], [2.4, 1.7, 2.4])), at, M, mid: [1, 0, 0], r: 7, R: BN, d: 0, lo: 1, th: STUFF.bone, id, ramps: RM, tone: ({ x, y, z }) => (x > 1.2 && Math.hypot((Math.abs(z) - 1.8) * 1.05, y + 0.7) < 1.4 ? { c: INK } : x > 3 && Math.hypot(z * 1.3, y - 1) < 0.7 ? { c: INK } : 0) });
  c.body({ f: join(0.6, egg([2.2, 1.9, 0], [2.6, 1.3, 2.4])), at: J, M: mul(M, turn3([0, mo * 34])), mid: [2, 2, 0], r: 4, R: BN, d: -1, lo: 1, th: STUFF.bone, id: id + 0.5, ramps: RM });
  if (mo > 0.2) c.body({ f: egg([2.4, 3 + mo * 0.6, 0], [1.6, 0.8 + mo * 1.5, 1.7]), at, M, mid: [2.6, 3.4, 0], r: 3.4, R: BK, d: -2, cap: 0, id: id + 0.7, ramps: RM }); };
// an arm of the one inside: [elbow, wrist] in clay's own space, bone, and long
const boneArm = (c, A, [J, W], q, id, d = 0) => { const D = W.map((n, i) => n - J[i]), an = Math.atan2(D[1], D[0]) / G; for (const [a, b, r0, r1, i] of [[A, J, 1.7, 1.5, 0], [J, W, 1.5, 1.2, 1]]) c.body({ f: join(0.8, bar(a, b, r0, r1), ball(a, r0 + 1), ball(b, r1 + 1.1)), at: [0, 0, 0], mid: a.map((n, k) => (n + b[k]) / 2), r: Math.hypot(...a.map((n, k) => n - b[k])) / 2 + 4, R: BN, d, lo: 1, th: STUFF.bone, id: id + i, ramps: RM }); c.body({ f: hand(q, 1.7, 3), at: W, M: turn3([0, an]), mid: [6, 0, 0], r: 13, R: BN, d, lo: 1, th: STUFF.bone, id: id + 2, ramps: RM }); };
// p: figure()'s own, and: cf0 [x, up, yaw, nod, z] the coffin off his back; cn its nod on his back; sg how far each sings (0..5); ar [[elbow][wrist] near, the same far], q how shut their claws; ap the pall's sway
export const paint = (st, fr, p) => {
  if (p.gn || p.gf) { const F0 = still(p, B), x = p.x || 0; p = { ...p }; for (const [g, h] of [['gn', 'hn'], ['gf', 'hf']]) if (p[g]) p[h] = reach(F0, [p[g][0] + x, -p[g][1], p[g][2]]); }
  const k = K.k, c = grown(st, k), F = figure(c, p, B), { T, C, H } = F, X = p.x || 0;
  const cw = p.cf0, tilt = (p.lean ?? B.lean) + (p.bend ?? B.bend) - 24 + (p.cn || 0), M = cw ? turn3([cw[2], cw[3], 0]) : turn3([-34 + (F.yaw - 30), tilt, 0]), at = cw ? [X + cw[0], -cw[1], cw[4] || 0] : go(turn3([F.yaw - 30, tilt]), [-9.6, -10, -9], C.p([0, -B.sh + 2, 0])), q = (v) => go(M, v, at);
  coffin(c, at, M);
  HEAD.forEach(([x, y, i]) => singer(c, q([x, y, 0.6]), mul(M, turn3([90 - 26, 0])), Math.max(0, p.sg ? p.sg(i) : 0.4), 60 + i * 2));
  if (p.ar) p.ar.forEach((a, s) => boneArm(c, q([s ? 9 : -9, -20, 5]), a.map((v) => [X + v[0], -v[1], v[2]]), p.q ?? 0.3, s ? 90 : 94, s ? -1 : 0));
  else if (!p.nofing) for (const [x, y, a] of [[-15, -18, 160], [13.4, -21, 24]]) c.body({ f: hand(0.9, 1.1, 1.6), at: q([x * 0.8, y, 4.6]), M: mul(M, turn3([0, a])), mid: [3, 0, 0], r: 8, R: BN, d: 0, lo: 1, th: STUFF.bone, id: 80 + (a > 90 ? 1 : 0), ramps: RM });
  // the harness it hangs from; the pall round his hips, fringed with gold
  { const A = C.p([0.2, -B.sh * 0.54, 0]); c.body({ f: (x, y, z) => Math.max(egg([0.2, -B.sh * 0.54, 0], [11.4, 11.4, 13.6])(x, y, z), Math.min(Math.abs(z - 7.4 - (y + 8) * 0.24) - 1.5, Math.abs(z + 7.4 + (y + 8) * 0.24) - 1.5) * 0.9), at: C.at, M: C.M, mid: [0, -B.sh * 0.54, 0], r: 15, R: LE, d: 1, lo: 1, id: 36, ramps: RM, tone: ({ x, y }) => (x > 4 && Math.abs(y + 9) < 1.6 ? { R: GO, d: 0, th: STUFF.metal } : 0) }); void A; }
  { const [o = 0, w = 0] = p.ap || [], A = T.at; c.body({ f: rag({ r0: 12.4, r1: 15.6, L: 12, tr: o, w, pl: 7, dp: 0.9, up: 2, k: 1.1 }), at: go(T.M, [0.6, -2.4, 0], A), M: F.MY, mid: [0, 7, 0], r: 23, R: VI, d: -1, lo: 0, id: 27, ramps: RM, tone: ({ y }) => (y > 9.6 ? { R: GO, d: 0, th: STUFF.metal } : 0) }); c.body({ f: ring([0, 0, 0], 10.4, 2), at: go(T.M, [0.8, -4.6, 0], A), M: mul(T.M, turn3([0, 0, 6])), mid: [0, 0, 0], r: 14, R: LE, d: 1, lo: 1, id: 28, ramps: RM, tone: ({ x, z }) => (x > 9.4 && Math.abs(z - 2) < 2.2 ? { R: GO, d: 1, th: STUFF.metal } : 0) }); }
  c.bake();
  const N = C.p([5, -B.sh - 1, 0]); if (!p.nohead) stamp(st, HD[p.look || 'level'], p.at0 ? [(X + p.at0[0]) * k, -p.at0[1] * k] : [N[0] * k, N[1] * k]);
  void [slab, box, streaks, cos, sin, S, TAU, stride, crescent, clamp, egg, over, all, lathe3, rope, frame3, lerp, fist, H, HERO];
  return { lies: p.lies, body: p.body || [X * k - 27, -((p.hy ?? 25) + 46) * k, 54, ((p.hy ?? 25) + 46) * k], keep: (v) => eyes(v) || GO.includes(v) || v === BN[0], after: p.sw ? crescent(st, ...p.sw, [HERO_SMEAR[3], HERO_SMEAR[2], HERO_SMEAR[1]]) : undefined };
};
const ST0 = (o = {}) => ({ hy: 24.4, ln: [11, 0], lf: [-11, 0], hn: [-8, 21, 15], hf: [15, 21, -10], en: [-1, 0.2, 0.6], ef: [-0.4, 0.9, -0.8], cn: 1, cf: 0.5, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * TAU, q = S(a); return [8, ST0({ hy: 24.4 + q * 0.6, sg: (j) => 0.5 + 0.5 * S(a + j * 2.1), hf: [15, 21 - q * 0.8, -10], ap: [S(a - 1) * 0.6, a] })]; }) },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {} });
