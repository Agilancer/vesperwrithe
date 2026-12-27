// The Sump Glutton, remade: whatever the Undercroft washes down goes into it, and it is never full. A mountain of drain-green fat on two short legs, the gilded grille it was walled up behind torn out and worn for a ruff, and let into the middle of it an iron drain through which one sees how high it stands in there today.
import { ball, egg, bar, rope, join, slab, cut, ring, lathe3, box, grown, figure, rag, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul, learn, stride, all, HERO_SMEAR, streaks, crescent, G, cos, sin, over, still, reach, thing } from '../wake/_work.mjs';
import { along } from '../small/_dead.mjs';
const { ENV: E, PHOBOS: P0, FOES_DEAD: FD, FOES_ELEMENTS: FE, FOES_BEASTS: FB } = PAL, SK = FD.snake, SK1 = [SK[0], SK[0], SK[1], SK[2], SK[3], SK[4]], BE = FE.belly, GO = E.gold, IR = E.iron, BN = P0.bone, LE = P0.leather, BL = P0.blood, AC = FB.acid, FL = E.flame, RM = [SK, BE, GO, IR, BN, LE, BL, AC, FL]; learn(...RM);
export const K = { k: 1.5, w: 32, h: 105, back: -90, canvas: { w: 480, h: 240, ox: 200, oy: 206 } };
const B = { hip: 18.4, waist: 10, sh: 21.4, sw: 17, neck: 18.6, nx: 8, look: 10, yaw: 32, lean: 2, bend: 12, hw: 8, st: 8.4, R: SK1, th: STUFF.skin, ramps: RM, nk: 0, far: -1,
  legs: { len: [9, 9.4], r: [9, 7.4, 6], tone: 0 }, foot: ({ x }) => (x > 9 ? { R: BN, d: 0, th: STUFF.bone } : x > 8.4 ? -1 : 0), fs: [1.9, 2.1],
  torso: { hip: [14, 10, 15], bx: 5.4, belly: [22, 17.4, 21], chest: [14, 12, 16], R: SK1, low: ({ x, y, z, v }) => (Math.hypot(x - 19, (y + 4) * 0.8, z * 0.66) < 14 ? { R: BE, d: v > 0.6 ? 0 : 1, th: STUFF.skin } : 0),
    high: ({ x, y, z }) => (y > -8 && x > 9.6 && Math.abs(z) < 11 ? { R: BE, d: 0, th: STUFF.skin } : Math.abs(z) < 0.9 && x > 0 && y < -9 ? -1 : 0) },
  arms: { len: [15, 14], r: [8.2, 7, 5.6], R: SK1, H: SK1, hand: 2.3, nail: 0.8, tone: ({ u }) => (u > 1.5 && u < 1.86 ? { R: IR, d: Math.abs(u - 1.68) > 0.12 ? 2 : 0, th: STUFF.metal } : 0) } };
const FS = 0.92, FLEUR = [[-1.5, 0], [-1.7, -3], [-4, -4.6], [-3.4, -7], [-1.4, -5.8], [0, -11.6], [1.4, -5.8], [3.4, -7], [4, -4.6], [1.7, -3], [1.5, 0]];
// p: figure()'s own, and: mo how far its mouth is open; ey 0 shut; sl how high it stands in the drain (-1..1); gr the ruff's nod; ch the broken chain's swing
export const paint = (st, fr, p) => {
  const k = K.k, c = grown(st, k), F = figure(c, p, B), { T, C, H } = F, X = p.x || 0, [, na] = F.arms, mo = p.mo || 0;
  // the ruff: half a hoop of gilt iron behind its head, bars down to its shoulders, a lily on each
  { const M = mul(turn3([F.yaw - 46, (p.gr || 0) - 4]), turn3([0, 0, 0])), at = C.p([-6.4, -B.sh + 2, 0]), R0 = 17; c.body({ f: (x, y, z) => { const r = Math.hypot(x, y), a = Math.atan2(y, x) / G; let d = Math.max(Math.hypot(r - R0, z) - 1.9, y - 7); for (const q of [-156, -123, -90, -57, -24]) { const u = x * cos(q * G) + y * sin(q * G), v = -x * sin(q * G) + y * cos(q * G); d = Math.min(d, Math.max(Math.hypot(v, z) - 1.15, u - R0, 6 - u)); } void a; return d; }, at, M, mid: [0, -4, 0], r: 24, R: GO, d: -1, lo: 0, th: STUFF.metal, id: 2, ramps: RM });
    for (const q of [-156, -123, -90, -57, -24]) c.body({ f: slab(FLEUR.map(([x, y]) => [x * FS, y * FS]), 1, 0.3), at: go(M, [cos(q * G) * (R0 + 1), sin(q * G) * (R0 + 1), 0], at), M: mul(M, turn3([0, q + 90])), mid: [0, -5, 0], r: 8, R: GO, d: q > -80 ? 0 : -1, lo: 0, th: STUFF.metal, id: 3 + q / 1000, ramps: RM }); }
  // the drain in its belly: a hoop, four bars, and what is in there
  { const a = 34, M = mul(T.M, turn3([a, -4])), at = go(T.M, [5.6 + cos(a * G) * 19.4, -4.8, sin(a * G) * 18.8], T.at), lv = (p.sl ?? 0) * 3; c.body({ f: (x, y, z) => Math.max(Math.hypot(y, z) - 7.8, Math.abs(x) - 2.4) * 0.9, at, M, mid: [0, 0, 0], r: 10, R: IR, d: 1, lo: 1, th: STUFF.metal, id: 12, ramps: RM, tone: ({ x, y, z }) => { const r = Math.hypot(y, z); if (r > 6.1 || x < 1) return 0; if (Math.abs(((z + 40.2) % 3.5) - 1.75) < 0.75) return { R: IR, d: 2, th: STUFF.metal }; return y > lv + 0.6 * S(z) ? { R: AC, d: y < lv + 1.6 ? 1 : -1, lo: 1 } : { c: INK }; } }); }
  // the head: no neck, all jaw
  { const M = H.M, A = H.at, J = go(M, [1, 1, 0], A), JM = mul(M, turn3([0, mo * 34]));
    c.body({ f: join(1.6, egg([0, -4, 0], [7.4, 6.4, 7.6]), egg([4.6, 0.6, 0], [6, 4.2, 7.4]), bar([5.4, -5.2, 5], [6.8, -5, 0], 1.9), bar([5.4, -5.2, -5], [6.8, -5, 0], 1.9)), at: A, M, mid: [1, -2, 0], r: 14, R: SK1, d: 0, lo: 1, th: STUFF.skin, id: 60, ramps: RM, tone: ({ x, y, z }) => (y > 2.2 && x > 3 ? { R: BL, d: -1 } : x > 9 && Math.hypot(Math.abs(z) - 1.6, y + 0.4) < 0.7 ? { c: SK[0] } : y < -8 && Math.abs(z) < 3 ? 1 : 0) });
    if (mo > 0.08) c.body({ f: egg([4.4, 3 + mo * 2.6, 0], [5, 1.6 + mo * 4, 6.2]), at: A, M, mid: [4, 4, 0], r: 11, R: BL, d: -3, lo: 0, cap: 1, id: 61, ramps: RM });
    c.body({ f: join(1, egg([3.6, 4.4, 0], [7.4, 3.8, 8.2]), egg([-1, 4, 0], [5, 4, 8])), at: J, M: JM, mid: [3, 4, 0], r: 12, R: SK1, d: 0, lo: 1, th: STUFF.skin, id: 62, ramps: RM, tone: ({ x, y }) => (y < 1.6 && x > 2 ? { R: BL, d: 0 } : y > 6 ? { R: BE, d: -1, th: STUFF.skin } : 0) });
    // teeth: up from the jaw, two of them tusks; a short row down
    for (const [z, h, x] of [[6.4, 4.2, 7.4], [3.6, 2.2, 9.8], [0.6, 2, 10.6], [-2.6, 2.2, 10.2], [-5.6, 4, 8.2]]) c.body({ f: bar([0, 0, 0], [0.5, -h, 0], 1.3, 0.4), at: go(JM, [x - 0.4, 1.4, z], J), M: JM, mid: [0, -2, 0], r: 4.6, R: BN, d: 0, lo: 2, th: STUFF.bone, id: 63, ramps: RM });
    if (mo > 0.3) for (const z of [5, 2, -1, -4]) c.body({ f: bar([0, 0, 0], [0, 2, 0], 1.1, 0.3), at: go(M, [9.4 - Math.abs(z) * 0.3, 2.4, z], A), M, mid: [0, 1, 0], r: 4, R: BN, d: 0, lo: 2, th: STUFF.bone, id: 64, ramps: RM });
    for (const z of [4, -3.4]) c.body({ f: egg([0, 0, 0], [1.5, 1.35, 1.7]), at: go(M, [7.2, -3, z], A), M, mid: [0, 0, 0], r: 2.4, R: FL, d: 1, lo: p.ey === 0 ? 0 : 2, cap: 4, id: 65, ramps: RM, ao: 0, shade: 0, tone: ({ y, z: q }) => (p.ey === 0 ? { c: SK[0] } : Math.abs(q - 0.4) < 0.42 ? { c: INK } : 0) });
  }
  // a rag, a rope, and the end of a gold chain at its wrist
  { const [o = 0, w = 0] = p.ap || []; c.body({ f: rag({ r0: 15, r1: 17.4, L: 9, tr: o, w, pl: 8, dp: 0.7, up: 2, k: 1.08, rag: 5, n: 5 }), at: go(T.M, [1.6, 1.4, 0], T.at), M: F.MY, mid: [0, 5, 0], r: 22, R: LE, d: -1, lo: 0, id: 27, ramps: RM }); }
  { const h = na.J.map((v, i) => lerp(v, na.B[i], 0.68)), P = []; for (let i = 0; i < 4; i++) P.push([h[0] - 2 - sin((p.ch || 0) * G) * i * 3, h[1] + 5 + i * 3.6, h[2] + 4]); c.body({ f: join(0, ...P.map((q, i) => ring(q, 1.9, 0.85, i & 1 ? [0, 90, 0] : [0, 0, 90]))), at: [0, 0, 0], mid: P[1], r: 14, R: GO, d: 0, lo: 1, th: STUFF.metal, id: 41, ramps: RM }); }
  c.bake();
  void [slab, box, streaks, stride, over, all, rope, frame3, cut, HERO_SMEAR, crescent, lathe3, thing, still, reach, along, X];
  return { lies: p.lies, body: p.body || [X * k - 32, -((p.hy ?? 18) + 51) * k, 64, ((p.hy ?? 18) + 51) * k], keep: (v) => FL.includes(v) || GO.includes(v) || v === INK || BN.includes(v) };
};
const ST0 = (o = {}) => ({ hy: 16.6, ln: [12, 0], lf: [-12, 0], hn: [0, 22, 20], hf: [18, 20, -14], en: [-0.8, 0.5, 0.8], ef: [-0.2, 0.8, -1], cn: 0.4, cf: 0.4, mo: 0.12, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * TAU, q = S(a); return [8, ST0({ hy: 16.6 + q * 0.7, sl: S(a - 1) * 0.8, mo: 0.12 + 0.1 * Math.max(0, q), hn: [0, 22 - q, 20], hf: [18, 20 - q, -14], ch: S(a - 1) * 8, ap: [S(a - 1) * 0.6, a] })]; }) },
  spit: { keys: [[8, ST0({ mo: 1, hd: [0, -6, 0] })]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {} });
