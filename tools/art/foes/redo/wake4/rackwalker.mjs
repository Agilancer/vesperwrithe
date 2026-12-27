// The Rackwalker, remade: he was master of the rack in the Tanners' yards, and one night it had him. Long and stretched and dry; his head in the scold's cage he kept for others, his hands two great flesher's hooks on chain wound round his forearms, and he goes about on them as another man goes on two sticks.
import { ball, egg, bar, rope, join, slab, cut, ring, lathe3, box, grown, figure, rag, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul, learn, stride, all, HERO_SMEAR, streaks, crescent, G, cos, sin, over, still, reach, thing } from '../wake/_work.mjs';
const { ENV: E, PHOBOS: P0, FOES_DEAD: FD, FOLK, FOES_GARRISON: FG } = PAL, SK = FD.skin, JK = P0.leather, IR = E.iron, ST = P0.plate.slice(1, 7), GO = E.gold, BN = FD.boneOld, FL = E.flame, BK = P0.black, RG = P0.rag, RM = [SK, JK, IR, ST, GO, BN, FL, BK, RG]; learn(...RM);
export const K = { k: 1.36, w: 16, h: 99, back: -80, canvas: { w: 440, h: 230, ox: 180, oy: 200 } };
const B = { hip: 29, waist: 7, sh: 18.6, sw: 8.6, neck: 19.4, nx: 4.4, look: 10, yaw: 30, lean: 10, bend: 16, hw: 3.4, st: 4.2, R: SK, th: STUFF.skin, ramps: RM, nk: 2.4, far: -1,
  legs: { len: [15.4, 15], r: [4.4, 3.2, 2.5], tone: 0 }, foot: 0, fs: [1.1, 1.1],
  torso: { hip: [5.2, 5, 6], bx: 0.4, belly: [5, 6, 6], chest: [6.6, 8, 8.4], R: JK, low: ({ y }) => (Math.abs(y + 1) < 1 ? -2 : 0),
    high: ({ x, y, z }) => (Math.abs(z) < 0.7 && x > 0 ? -2 : x > 1 && Math.abs(((y + 60) % 4.4) - 2.2) < 0.6 && Math.abs(z) < 2.4 ? { R: GO, d: -1, th: STUFF.metal } : Math.abs(z) > 6.6 && y < -12 ? 1 : 0) },
  arms: { len: [13.6, 13], r: [3.4, 3, 2.7], R: JK, H: IR, hand: 1, tone: ({ u }) => (u < 0.86 ? 0 : u < 1.06 ? { R: IR, d: 1, th: STUFF.metal } : ((u * 13) % 1.9) < 0.72 ? { R: IR, d: -1, th: STUFF.metal } : { R: IR, d: 1, th: STUFF.metal }) } };
// a hook: from its socket along +x, 31 long, bowed (its tip dips by 9), a flat bright edge on the inner side of the bow
const HK = (() => { const U = [], D = [], n = 18; for (let i = 0; i <= n; i++) { const t = i / n, x = 32 * sin(t * 1.38) / sin(1.38), y = 13 * (1 - cos(t * 1.38)) - 2.2 * S(t * Math.PI), w = 3.5 * Math.pow(1 - t, 0.62) + 0.35, a = Math.atan2(13 * sin(t * 1.38) * 1.38, 44 * cos(t * 1.38)); U.push([x + sin(a) * w, y - cos(a) * w]); D.push([x - sin(a) * w * 0.86, y + cos(a) * w * 0.86]); } return [...U, ...D.reverse()]; })();
export const TIP = [32, 10.6];
const side = (x, y) => { const t = clamp(x / 32), a = Math.asin(clamp(t * sin(1.38))) / 1.38, c = 13 * (1 - cos(a * 1.38)) - 2.2 * S(a * Math.PI), w = 3.5 * Math.pow(1 - a, 0.62) + 0.35; return (y - c) / w; };   // -1 at its back, 1 at its edge
export const hook = (c, at, M, o = {}) => { c.body({ f: slab(HK, 1.1, 0.5), at, M, mid: [16, 4, 0], r: 22, R: ST, d: o.d ?? 0, lo: 1, th: STUFF.metal, id: o.id || 40, ramps: RM, tone: ({ x, y }) => { const s = side(x, y); return s > 0.34 ? { R: ST, d: 2, th: STUFF.metal } : s > 0.02 ? -1 : s < -0.62 ? 1 : 0; } });
  c.body({ f: join(0.3, bar([-3, 0, 0], [3.4, 0.2, 0], 3, 2.7), ring([3, 0, 0], 2.8, 0.8, [0, 90, 0])), at, M, mid: [0, 0, 0], r: 8, R: GO, d: -1, lo: 0, th: STUFF.metal, id: (o.id || 40) + 1, ramps: RM }); };
// where his wrist must be for the point of a hook lying at angle a to be at [x, up]
const wrist = ([x, u, a, z]) => { const m = go(turn3([0, a]), [TIP[0], TIP[1], 0]); return [x - m[0], -u - m[1], z]; };
// p: figure()'s own, and: kn, kf the hooks [x, up, a, z]: where the point is, which way it lies (0 ahead, 90 down); nk, fk 1: that one is gone from him; hd his head's; gl how the thing in the cage glows
export const paint = (st, fr, p) => {
  const X = p.x || 0; p = { ...p, nhn: 1, nhf: 1 }; const F0 = still(p, B), W = {}; for (const [g, h] of [['kn', 'hn'], ['kf', 'hf']]) if (p[g]) { const v = p[g], w = wrist([v[0] + X, v[1], v[2], v[3] ?? (g === 'kn' ? 12 : -9)]); p[h] = reach(F0, w); W[g] = v[2]; }
  const k = K.k, c = grown(st, k), F = figure(c, p, B), { T, C, H } = F, [fa, na] = F.arms;
  // iron at his knees, and round his ankles
  for (const [i, l] of F.legs.entries()) { const d = i ? 0 : -1; c.body({ f: join(0.6, egg([1.6, 0, 0], [2.6, 3.6, 3.4]), ball([3.4, 0, 0], 1.5)), at: l.J, M: F.MY, mid: [1, 0, 0], r: 6, R: IR, d: d + 1, lo: 1, th: STUFF.metal, id: i ? 25 : 5, ramps: RM }); const m = l.J.map((v, j) => lerp(v, l.B[j], 0.86)); c.body({ f: bar([0, -1.4, 0], [0, 1.4, 0], 3.1), at: m, M: F.MY, mid: [0, 0, 0], r: 5, R: IR, d, lo: 1, th: STUFF.metal, id: i ? 26 : 6, ramps: RM }); }
  for (const [a, g, id, d] of [[fa, 'kf', 8, -1], [na, 'kn', 38, 0]]) if (!(g === 'kn' ? p.nk : p.fk)) hook(c, a.B, W[g] !== undefined ? turn3([0, W[g]]) : a.M, { id, d });
  // the cage: a hoop at his collar and one at his brow, eight bars, a flat crown, six spikes; and what is left of him in it
  const A = H.at, M = H.M, at = (v) => go(M, v, A), g = p.gl ?? 0;
  c.body({ f: join(1, egg([0, -10, 0], [5.4, 5.6, 4.8]), egg([2.8, -5.8, 0], [3.2, 3, 3])), at: A, M, mid: [1, -8, 0], r: 9.4, R: BN, d: g, lo: 1, th: STUFF.bone, id: 14, ramps: RM, ao: 0.4, tone: ({ x, y, z }) => (x > 1.6 && Math.hypot((Math.abs(z) - 2.3) * 1.05, y + 9) < 1.7 ? { c: FL[g > 0 ? 4 : 3] } : x > 3 && Math.hypot(z * 1.2, y + 7) < 0.9 ? { c: INK } : x > 2 && Math.abs(y + 4.8) < 0.9 ? { c: Math.abs(((z + 20) % 1.6) - 0.8) < 0.5 ? BN[5] : INK } : 0) });
  c.body({ f: join(0, ring([0, -0.6, 0], 7.6, 0.9), ring([0, -17.4, 0], 7.8, 0.8), ...[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (i + 0.35) * TAU / 7; return bar([cos(a) * 7.7, -0.6, S(a) * 7.7], [cos(a) * 7.7, -17.4, S(a) * 7.7], 0.44); })), at: A, M, mid: [0, -9, 0], r: 14, R: IR, d: 2, lo: 3, th: STUFF.metal, id: 15, gap: 99, ramps: RM });
  c.body({ f: join(0.4, set2([0, -18, 0], 8, 0.8), ...[[-7.4, -6, 0.2], [-4, -9.6, 1], [0.4, -11.4, 0], [4.6, -9.6, -1], [7.8, -6, 0.2]].map(([x, y, z]) => bar([x * 0.7, -18.4, z], [x * 1.8, -18.4 + y * 1.1, z * 2], 1.5, 0.3))), at: A, M, mid: [0, -21, 0], r: 18, R: BN, d: 1, lo: 1, th: STUFF.bone, id: 16, ramps: RM, tone: ({ y }) => (y > -19.4 ? { R: IR, d: 1, th: STUFF.metal } : 0) });
  // the apron of his trade, and a chain at his belt
  { const [o = 0, w = 0] = p.ap || []; c.body({ f: rag({ r0: 6.2, r1: 8, L: 12, tr: o, w, pl: 6, dp: 0.6, up: 2.4, k: 1.1, rag: 5, n: 4 }), at: go(T.M, [0.2, -2, 0], T.at), M: F.MY, mid: [0, 5, 0], r: 16, R: BK, d: 1, lo: 0, id: 27, ramps: RM }); c.body({ f: ring([0, 0, 0], 5.8, 1.5), at: go(T.M, [0.3, -3.4, 0], T.at), M: mul(T.M, turn3([0, 0, 6])), mid: [0, 0, 0], r: 9, R: IR, d: 2, lo: 1, th: STUFF.metal, id: 28, ramps: RM, tone: ({ x, z }) => (x > 4.8 && Math.abs(z - 1) < 1.8 ? { R: GO, d: 1, th: STUFF.metal } : 0) }); }
  c.bake();
  void [box, streaks, TAU, stride, over, all, rope, frame3, cut, C, FOLK, FG, HERO_SMEAR, crescent, G, lathe3, thing];
  return { lies: p.lies, body: p.body || [X * k - 16, -((p.hy ?? 28) + 44) * k, 34, ((p.hy ?? 28) + 44) * k], keep: (v) => FL.includes(v) || GO.includes(v) || v === ST[5] };
};
const set2 = (at, r, h) => (x, y, z) => { const d = Math.hypot(x - at[0], z - at[2]) - r, e = Math.abs(y - at[1]) - h; return Math.min(Math.max(d, e), 0) + Math.hypot(Math.max(d, 0), Math.max(e, 0)) - 0.2; };
const ST0 = (o = {}) => ({ hy: 28.4, ln: [6, 0], lf: [-7, 0], kn: [15, 0.6, 66, 15], kf: [44, 5, 42, -11], en: [-0.9, 0.3, 0.7], ef: [-0.6, 0.4, -0.9], ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * TAU, q = S(a); return [8, ST0({ hy: 28.4 + q * 0.6, kf: [44, 5 + q, 42, -11], hd: [0, S(a - 1) * 3, 0], ap: [S(a - 1) * 0.6, a] })]; }) },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {} });
