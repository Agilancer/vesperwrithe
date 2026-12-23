// The Plague-dead, remade: a big stooped man in the linen he was laid out in, a coif hanging to his shoulders about a white starved face, a green
// winding scarf over his breast, green rags for a coat, his belly blown, orange sores on his shoulder and his arms.
import { clay, egg, ball, bar, box, slab, lathe3, join, cut, both, STUFF, PAL, stage, bakeTable, S, TAU, lerp, clamp, frame3, at3, turn3, go, mul, figure, rag, drag } from '../small/_dead.mjs';
const { PHOBOS: P, FOES_DEAD: D } = PAL, LN = P.bone, GR = P.forest, SO = P.boil, LE = P.leather, BI = D.ecto;
export const K = { w: 10, h: 54, back: -90 };
const wrap = (y, k = 1.7) => (((y + 40) % k) < 0.42 ? -2 : 0);
const B = { yaw: 30, hip: 24.4, waist: 7, sh: 10.6, sw: 5.6, neck: 13.4, nx: 3.6, hw: 2.8, lean: 10, bend: 20, look: 24, R: LN, th: STUFF.matte, ramps: [LN, GR, SO, LE], far: -1,
  legs: { len: [12, 11.6], r: [3, 2.5, 1.9], tone: ({ x, y, z }) => (y > -11.4 ? wrap(y + x * 0.4) : 0) },
  torso: { hip: [4.8, 4.2, 5.4], belly: [5.8, 5.6, 5.8], chest: [5.4, 7.2, 6.4], bx: 1.8, R: GR, low: ({ y }) => (y > -1 ? -1 : 0) },
  arms: { len: [10.4, 10], r: [2.6, 2.3, 1.8], hand: 1.06, H: LN } };
// p.bl how far the belly is blown; mo the mouth; ey 0 dark, 1 lit, 2 bile rising; w the rags' ripple, tr their trail; hood: the rags pulled over his head; gob [x, y] bile at the lips
export const paint = (st, f, p) => {
  const c = clay(st), bl = p.bl || 0, b = { ...B, torso: { ...B.torso, belly: B.torso.belly.map((v, i) => v + bl * [3.4, 1.8, 2.6][i]), bx: 1.8 + bl * 1.8 } };
  b.arms = { ...B.arms, tone: (t, s) => { const q = F0(t, s); return q; } }; const ends = {}; b.arms.more = (j, s) => { ends[s] = j; return [ball(j.J, 2.75)]; };
  const F0 = ({ x, y, z }, s) => { const j = ends[s]; if (!j) return 0; const d = [0, 1, 2].map((i) => j.B[i] - j.J[i]), l = d[0] ** 2 + d[1] ** 2 + d[2] ** 2, t = ((x - j.J[0]) * d[0] + (y - j.J[1]) * d[1] + (z - j.J[2]) * d[2]) / l; return t > 0.78 ? { R: LN, d: 0 } : t > -0.1 ? { R: SO, d: 1, lo: 1 } : { R: GR, d: 0 }; };
  const F = figure(c, p, b), { T, C, H } = F, w = p.w || 0, tr = p.tr ?? 5;
  // the coat's rags: a ragged kilt, long behind
  c.body({ f: rag({ r0: 5.4 + bl * 0.6, r1: 7.6, L: 13, tr: tr * 0.5, w, rag: 5, n: 7, pl: 8, up: 2, k: 1.06 }), at: T.p([0, -1.4, 0]), M: mul(T.M, turn3([0, -(p.lean ?? B.lean) + (p.kl || 0)])), mid: [-tr * 0.2, 5.5, 0], r: 13, R: GR, d: -1, th: STUFF.matte, id: 14, ramps: [LE], tone: ({ y, v }) => (y < 0.4 ? { R: LE, d: 1 } : y > 9 ? -1 : 0) });
  c.body({ f: both(0.2, rag({ r0: 6.2, r1: 8.6, L: 27, tr: tr + 4, w: w + 1, rag: 9, n: 6, pl: 9, up: 1, k: 0.96, dp: 0.8 }), (x, y, z) => x + 1.6 + y * 0.06), at: C.p([-0.4, -B.sh + 1, 0]), M: mul(C.M, turn3([0, -((p.lean ?? B.lean) + (p.bend ?? B.bend)) * 0.86 + (p.kl || 0)])), mid: [-5 - tr * 0.4, 12, 0], r: 17, R: GR, d: 1, th: STUFF.matte, id: 3, lo: 1 });
  // the pouch on his hip, the scarf wound over the breast, the sore on his shoulder
  c.body({ f: join(0.5, box([0, 0, 0], [2.4, 2.6, 1.5], 0.9), box([0, -1.4, 0.5], [2.7, 1.2, 1.5], 0.6)), at: T.p([-2.6, 0.6, 5.6 + bl]), M: T.M, mid: [0, 0, 0], r: 4.4, R: LE, d: 2, lo: 1, th: STUFF.matte, id: 26 });
  c.body({ f: join(1, egg([0.6, -B.sh - 0.4, 0], [5.6, 2.9, 6.2], [0, 10, 0]), egg([1.6, -B.sh + 2.6, 0.6], [5.4, 2.6, 6], [0, 16, 14])), at: C.at, M: C.M, mid: [0.8, -B.sh + 1, 0], r: 9, R: GR, d: 1, th: STUFF.matte, id: 15, tone: ({ x, y, z }) => (S((y + B.sh) * 1.9 + z * 0.35 + x * 0.3) > 0.72 ? -2 : 0) });
  c.body({ f: join(0.8, ball([0, 0, 0], 3), ball([1.7, 1.5, 0.9], 1.5), ball([-1.9, 1.2, 0.8], 1.3)), at: C.p([-0.6, -B.sh + 1.6, 6]), M: C.M, mid: [0, 0, 0], r: 4.6, R: SO, d: 1, lo: 1, th: STUFF.wet, id: 32 });
  // the head: a starved white face, its jaw long; the coif over it
  const mo = p.mo || 0, h = c.body({ f: cut(0.3, join(0.8, egg([0, -5.6, 0], [4.6, 4.9, 4.2]), egg([2.6, -2 + mo * 0.5, 0], [2.5, 2.7 + mo * 0.5, 2.6]), bar([3.8, -5, 0], [5.4, -3.4, 0], 0.8, 1), bar([3.1, -6.9, -2.4], [3.1, -6.9, 2.4], 0.9)), egg([4.6, -5.6, 1.9], [1.5, 1.2, 1.15]), egg([4.6, -5.6, -1.9], [1.5, 1.2, 1.15]), egg([5.6, -1 + mo * 0.4, 0], [2.3, 0.4 + mo * 1.7, 1.5 + mo * 0.3])), at: H.at, M: H.M, mid: [1, -4, 0], r: 7.4, R: LN, d: 1, lo: 1, th: STUFF.bone, id: 40, ramps: [BI], tone: ({ x, y, z }) => (x > 2.6 && Math.hypot(y + 5.6, (Math.abs(z) - 1.9)) < 1.15 ? { c: LN[0] } : x > 3 && Math.hypot((y + 1 - mo * 0.4) / (0.6 + mo * 1.7), z / 1.7) < 1 ? (mo > 0.4 || p.bile ? { c: p.bile ? BI[3] : LN[0] } : { c: LN[0] }) : y > -2 && Math.abs(z) > 1.2 ? -1 : 0) });
  for (const s of [-1, 1]) if ((p.ey ?? 1) > 0) c.dot(h, [4, -5.5, s * 1.9], [[0, 0, p.ey > 1 ? BI[4] : LN[5]]], 2.4);
  if (p.hood) c.body({ f: cut(0.4, egg([-0.6, -4.6, 0], [7.2, 7.6, 6.6]), egg([6.4, -2.4, 0], [4.4, 4.8, 4.2])), at: H.at, M: H.M, mid: [-0.4, -4.4, 0], r: 8.8, R: GR, d: 1, th: STUFF.matte, id: 42, tone: ({ x, y, z }) => (S(Math.atan2(y + 4, x) * 6) > 0.8 ? -2 : 0) });
  else c.body({ f: cut(0.3, join(1.2, egg([-0.6, -6.2, 0], [5.7, 5.6, 5.3]), egg([-2.6, -1.2, 0], [3.6, 5.8, 5.2])), egg([4.4, -3.4, 0], [4.6, 6, 3.9])), at: H.at, M: H.M, mid: [-1, -4, 0], r: 8.8, R: LN, d: 0, th: STUFF.matte, id: 41, tone: ({ x, y, z }) => (S(Math.atan2(y + 3, x - 3) * 9) > 0.62 && x < 1.6 ? -1 : y > 2 ? -1 : 0) });
  if (p.gob) for (const [x, y, r] of p.gob) c.body({ f: ball([0, 0, 0], r), at: H.p([x, y, 0]), mid: [0, 0, 0], r: r + 0.5, R: BI, d: 1, lo: 1, th: STUFF.wet, id: 44, ghost: true });
  const { box: q } = c.bake(), x = p.x || 0; return { lies: p.lies, body: p.body || [Math.max(-13 + x, q[0]), Math.max(q[1], -64), 26, Math.min(64, q[3])], keep: (v) => BI.slice(3).includes(v) };
};
const st0 = (o = {}) => ({ ln: [4.6, 0], lf: [-4, 0], hn: [7.6, 9.6, 5], hf: [9, 7, -4], cn: 0.4, cf: 0.3, hd: [0, 0, 0], ...o });
const step = (i) => { const d = drag(i, 8, 5.6, 3); return st0({ ln: d.ln, lf: d.lf, hy: 24 + d.bob, lean: 12 + d.sw * 2, side: d.sw * 2.4, hd: [0, 2 - d.sw * 3, -d.sw * 4], hn: [7.6 - d.sw * 2, 9.6, 5], hf: [9 + d.sw * 2, 7, -4], w: i * 0.8, tr: 6 }); };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [[16, 10, 16, 10][i], st0({ hy: 24.4 - [0, 0.5, 0.9, 0.5][i], bl: [0, 0.12, 0.2, 0.1][i], hd: [0, [0, 1, 2, 1][i], [0, 0, 2, 2][i]], hn: [7.6, 9.6 + [0, 0.4, 0.8, 0.4][i], 5], hf: [9, 7 + [0, 0.3, 0.8, 0.5][i], -4], w: i * 0.7 })]) },
  walk: { loop: true, speed: 0.2813, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [8, step(i)]) },
};
export const bakeKind = (only) => bakeTable(K, paint, TABLE, only);
