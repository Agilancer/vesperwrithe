// The Gallwing, remade: what hatches out of the Hellcoil's galls. Blue steel in the body, two pairs of wings like old window glass, a face the colour of amber with green eyes in it, and behind, on a hinge of seven rings, a hook of horn with green fire in the point.
import { ball, egg, bar, rope, join, slab, cut, limb, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul, learn, sheet, aimed, round, all, bit, sparks, trailed, G, cos, sin } from './_parade.mjs';
import { hinge, pane, on } from '../portent1/_sails.mjs';
const { ENV: E, FOES_BEASTS: FB, FOES_GARRISON: FG, PHOBOS: P0 } = PAL, BS = FG.steel, AM = FB.wasp, HX = FG.hex, HN = FB.moth, DU = P0.grey, RM = [BS, AM, HX, HN, DU], K0 = INK, WG = [BS[1], ...FB.wingGlass, FB.wingGlass[4]]; learn(...RM, WG);
export const K = { w: 13, h: 20, back: -60, low: 34, canvas: { w: 190, h: 170, ox: 90, oy: 100 } };
// p: h the thorax over its feet; x; pt pitch; yaw; w1, w2 lift of the fore wing and the hind (degrees over level); sw how far they are swept back; ab [degrees where the tail leaves (0 behind, 90 down), curl of it, length k]; hd [turn, nod]; jw; ey; glow 0..2 the fire in the sting; lg how the legs hang; seed 0..1 its wings shut round it; an antennae
export const paint = (st, fr, p) => {
  const c = clay(st), h = p.h ?? 21, yaw = p.yaw ?? 24, T = frame3([p.x || 0, -h, 0], [yaw, p.pt ?? 6, p.rl || 0]), o = { at: T.at, M: T.M, ramps: RM }, sd = p.seed || 0, ey = p.ey ?? 1, gl = p.glow || 0;
  const wing = (s, k) => { const [root, len, w, lift] = k ? [[-5.4, -3.4, 2], 20, 6.2, p.w2 ?? 40] : [[-0.6, -4.4, 2.2], 27, 8, p.w1 ?? 56], [A] = hinge(T, root, s, [{ len, lift, sw: (p.sw ?? 24) + (k ? 16 : 0), hang: p.hang ?? 58 }], turn3([p.wy ?? 66, p.wp ?? (p.pt ?? 6) * 0.4])), L = sheet(st); pane(L, A, { len, w, flex: p.fx || 0, far: s < 0, R: WG, vein: s < 0 ? BS[1] : WG[1] }); return L; };
  // the tail: seven rings and a hook
  const [a0, cu, k = 1] = p.ab || [40, 60], n = 7, P = [T.p([-7, 0.8, 0])], An = []; for (let i = 0; i < n; i++) { const a = 180 - a0 - cu * (i / (n - 1)), q = P[i]; An.push(a); P.push([q[0] + cos(a * G) * 3.1 * k, q[1] + sin(a * G) * 3.1 * k, q[2]]); }
  const near = (x, y) => { let m = 1e9, t = 0; for (let i = 0; i < n; i++) { const dx = P[i + 1][0] - P[i][0], dy = P[i + 1][1] - P[i][1], l = dx * dx + dy * dy, u = clamp(((x - P[i][0]) * dx + (y - P[i][1]) * dy) / l), d = Math.hypot(x - P[i][0] - dx * u, y - P[i][1] - dy * u); if (d < m) { m = d; t = i + u; } } return t; };
  const tail = () => { c.body({ f: join(0.3, ...P.slice(0, n).map((q, i) => egg([lerp(q[0], P[i + 1][0], 0.5), lerp(q[1], P[i + 1][1], 0.5), q[2]], [3 * k, [2.8, 3.9, 4.3, 4.2, 3.7, 3, 2.2][i], [2.8, 3.8, 4.2, 4.1, 3.6, 2.9, 2.2][i]], [0, An[i], 0]))), at: [0, 0, 0], mid: P[4], r: 17, R: BS, d: 0, lo: 0, cap: 5, th: STUFF.wet, id: 20, ramps: RM, tone: ({ x, y }) => { const t = near(x, y), e = t % 1; return e < 0.22 && t > 0.3 ? -2 : e > 0.62 && t > 1 ? { R: AM, d: 1 } : 0; } });
    const a = 180 - a0 - cu * 1.12, q = P[n], b = [q[0] + cos(a * G) * 5, q[1] + sin(a * G) * 5, q[2]], e = [b[0] + cos((a - cu * 0.18 - 8) * G) * 5, b[1] + sin((a - cu * 0.18 - 8) * G) * 5, q[2]]; c.body({ f: rope([q, b, e], [2, 1.4, 0.3]), at: [0, 0, 0], mid: b, r: 9, R: HN, d: 1, lo: 2, th: STUFF.bone, id: 21, ramps: RM, tone: ({ x, y }) => (gl > 0 && Math.hypot(x - e[0], y - e[1]) < 2.4 + gl * 1.6 ? { R: HX, d: 1 } : 0) }); return e; };
  if (sd < 0.6) { wing(-1, 1).under(); wing(-1, 0).under(); }
  const E0 = tail();
  // legs: thin, and it carries them like a thing that never lands
  for (const s of [-1, 1]) for (const [i, x] of [3.4, 0.6, -2.2].entries()) { const L = p.lg || 0, A = T.p([x, 3, s * 2.4]), Q = T.p([x + 2.4 - i * 2.6 + L * 1.4, 10.4 - i * 0.6 - Math.abs(L) * 1.6, s * 3.4]); limb(c, A, Q, [4.8, 5.4], go(T.M, [-0.8 + i * 0.1, -0.5, s * 0.6]), [1.05, 0.9, 0.5], { R: HN, d: s < 0 ? -1 : 1, lo: 1, id: s < 0 ? 5 + i : 25 + i, ramps: RM }); }
  // thorax: plates, riveted
  c.body({ ...o, f: join(1.2, egg([0, 0, 0], [6.6, 5.6, 5]), egg([-4.6, 0.2, 0], [4.4, 4.4, 4])), mid: [-1.4, 0, 0], r: 10, R: BS, d: 0, lo: 0, cap: 5, th: STUFF.wet, id: 22, tone: ({ x, y }) => (y > -3.4 && [-6.4, -3.4, -0.4, 2.6].some((k) => Math.abs(x - k - y * 0.24) < 0.55) ? { R: AM, d: 1 } : y > 3.2 ? -1 : 0) });
  // head
  const hd = sd > 0.6 ? [0, 30] : p.hd || [0, 0], H = T.on([hd[0], hd[1], 0], sd > 0.6 ? [3.4, -5.4, 0] : [8.2, -0.2, 0]), ho = { at: H.at, M: H.M, ramps: RM }, jw = p.jw || 0;
  for (const s of [-1, 1]) { const A = H.p([2, -3, s * 1.4]), w = p.an || 0, q = [A[0] + 2.6, A[1] - 4.4 - w * 0.4, A[2]], e = [A[0] + 8, A[1] - 6.4 - w + (s < 0 ? -1.6 : 0), A[2]]; c.body({ f: rope([A, q, e], [0.95, 0.8, 0.8]), at: [0, 0, 0], mid: q, r: 9, R: AM, d: s < 0 ? 0 : 1, lo: 2, id: s < 0 ? 4 : 34, ramps: RM }); }
  for (const s of [-1, 1]) c.body({ ...ho, f: rope([[2.4, 2.6, s * 1.6], [4.8 + jw, 4.4 + jw, s * (2 + jw * 1.4)], [5.4 - jw * 0.6, 6.8, s * (0.6 + jw * 1.6)]], [1.4, 1.1, 0.4]), mid: [4, 4, s], r: 6, R: HN, d: s < 0 ? 0 : 2, lo: 2, th: STUFF.bone, id: s < 0 ? 29 : 33 });
  c.body({ ...ho, f: join(0.8, egg([0.6, 0, 0], [4, 4.4, 4]), egg([2.8, 1.8, 0], [2.4, 2.2, 2.4])), mid: [1, 0, 0], r: 6.4, R: AM, d: 0, lo: 1, th: STUFF.wet, id: 30, tone: ({ x, y }) => (y > 1.6 && x > 2 ? 1 : 0) });
  for (const s of [-1, 1]) { const eb = c.body({ ...ho, f: egg([1.4, -1.2, s * 2.6], [3, 2.6, 2.1], [s * 18, 24, 0]), mid: [1.4, -1.2, s * 2.6], r: 3.6, R: HX, d: ey === 0 ? 0 : 0, lo: ey === 0 ? 0 : 2, cap: 4, th: STUFF.wet, id: s < 0 ? 28 : 31, tone: ey === 0 ? () => ({ R: AM, d: -1 }) : undefined }); if (s > 0) { if (ey) c.dot(eb, [1.4, -1.2, 4.6], [[0, -1, HX[5]], [1, -1, HX[5]], ...(ey > 1 ? [[0, 0, HX[5]], [1, 0, HX[5]], [2, 0, HX[4]]] : [])], 4, [31]); else c.dot(eb, [1.4, -1.2, 4.6], [[-2, -1, K0], [-1, 0, K0], [0, 0, K0], [1, 1, K0]], 4, [31]); } }
  if (sd > 0.6) { // shut in its own wings: a pod of glass, ribbed, that hangs by nothing
    const W = T.on([0, 0, 0], [-0.6, 0, 0]); c.body({ at: W.at, M: W.M, ramps: RM, f: (x, y, z) => { const t = clamp((y + 15) / 32), R = 12 * Math.pow(S(Math.pow(t, 0.72) * Math.PI), 0.8) + 0.3; return Math.max(Math.hypot(x, z) - R, -15 - y, y - 17) * 0.66; }, mid: [0, 2, 0], r: 18, R: WG, d: 0, lo: 1, th: STUFF.wet, id: 60, tone: ({ x, y, z }) => { const a = Math.atan2(z, x), u = (a / TAU) * 10 + 20 + y * 0.03; return Math.abs((u % 1) - 0.5) < 0.09 ? { c: BS[1] } : Math.abs(a - 1.25 - y * 0.02) < 0.1 ? { c: BS[0] } : S(y * 0.5 + Math.floor(u) * 2) > 0.86 ? -1 : 0; } }); }
  c.bake();
  if (sd < 0.6) { wing(1, 1).over(2); wing(1, 0).over(2); }
  void [slab, cut, ball, mul, turn3, sparks, on, E, TAU];
  return { lies: p.lies, body: p.body, keep: (v) => HX.includes(v) || AM.includes(v), after: all(gl > 1 && bit(st, E0, [[0, 0, HX[5]], [1, 0, HX[5]], [0, 1, HX[5]], [1, 1, HX[5]], [0, -1, HX[4]], [1, -1, HX[4]], [0, 2, HX[4]], [1, 2, HX[4]], [-1, 0, HX[4]], [-1, 1, HX[4]], [2, 0, HX[4]], [2, 1, HX[4]], [0, -3, HX[3]], [0, -2, HX[3]], [1, 3, HX[3]], [1, 4, HX[3]], [-3, 0, HX[3]], [-2, 0, HX[3]], [3, 1, HX[3]], [4, 1, HX[3]]], 1), p.tr && trailed(st, p.tr, 2, 5)) };
};
const FLAP = [[64, 46], [40, 24], [6, -4], [-26, -34], [-4, -18], [36, 14]], fl = (i) => ({ w1: FLAP[i % 6][0], w2: FLAP[i % 6][1] });
const DOWN = { lies: 1, h: 34, pt: -16, hd: [0, 34], ab: [91, 2], lg: 1 };
// down, with its sting in the floor to the last ring, and all four wings going
const HELD = (i, o = {}) => { const a = (i / 6) * TAU; return { ...DOWN, ...fl(i * 2), h: 28.6 + (i % 2) * 0.8, x: S(a) * 2.4, pt: -8 + S(a) * 9, ab: [91 - S(a) * 9, S(a) * 18], hd: [cos(a) * 20, 24], ey: 1, jw: 0.7, lg: S(a) * 0.9, an: S(a * 2) * 1.6, body: [-13, -44, 30, 44], ...o }; };
const POD = (o = {}) => ({ h: 21, seed: 1, ab: [88, 14, 0.62], body: [-12, -38, 25, 38], ...o });
const BACK = (o = {}) => ({ lies: 1, h: 6.4, pt: 176, hd: [0, -20], ey: 0, w1: 3, w2: 9, sw: 6, hang: 30, wp: 0, ab: [-8, -70, 0.94], lg: -1.2, jw: 0.6, body: [-24, -16, 44, 16], ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * TAU; return [2, { ...fl(i), h: 21 + S(a) * 0.8, an: S(a), lg: S(a) * 0.3, ab: [48 + S(a) * 3, 56] }]; }) },
  // its tail comes round under it, and the green goes up into the point
  shoot: { tell: [1, 'glint', 0, [15, -9]], sfx: { 0: 'rattle', 5: 'squelch' }, keys: [[4, { ...fl(0), pt: 2, ab: [54, 92], ey: 1 }], [4, { ...fl(2), pt: -4, ab: [56, 116], glow: 1, jw: 0.4, ey: 2 }], [5, { ...fl(4), pt: -8, ab: [58, 124, 0.94], glow: 1, jw: 0.7, ey: 2 }], [6, { ...fl(0), pt: -12, ab: [58, 128, 0.88], glow: 2, jw: 1, ey: 2, x: -1 }], [6, { ...fl(2), pt: -14, ab: [58, 130, 0.86], glow: 2, jw: 1, ey: 2, x: -2 }],
    [3, { ...fl(3), pt: 8, ab: [66, 112, 1.14], glow: 0, jw: 1, ey: 2, x: 2, cast: ['sting', 21, 10] }], [4, { ...fl(4), pt: 4, ab: [64, 112, 1.08], jw: 0.6, x: 1 }], [5, { ...fl(5), pt: 4, ab: [54, 88] }], [5, { ...fl(1), pt: 5, ab: [50, 66] }]] },
  // new: up over him, and it stands on its own tail in the air
  poise: { tell: [1, 'heavy', 28, [-4, 0]], sfx: { 0: 'rattle', 2: 'rattle', 4: 'rattle' }, keys: [[6, { ...fl(0), h: 26, pt: -8, ab: [74, 26], hd: [0, 16], ey: 2 }], ...[0, 1, 2, 3, 4].map((i) => [i === 4 ? 6 : 5, { ...DOWN, ...fl(i * 2 + 1), lies: 0, h: 35 + i * 0.5, glow: 2, jw: 0.4 + i * 0.1, ey: 2, an: i & 1 }])] },
  stoop: { loop: true, hit: { 0: [-11, -30, 14, 32], 1: [-11, -30, 14, 32] }, keys: [0, 1].map((i) => [3, { ...DOWN, w1: 82 + i * 4, w2: 74 + i * 6, sw: 44, glow: 2, jw: 1, ey: 2, an: 2 + i, tr: Array.from({ length: 34 + i * 6 }, (_, k) => [-6, -80 - i * 6 + k]) }]) },
  stuck: { loop: true, sfx: { 0: 'rattle', 3: 'squeal' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [4, HELD(i)]) },
  pull: { sfx: { 0: 'jump' }, keys: [[4, HELD(1, { h: 31, pt: -20 })], [5, { ...fl(0), h: 30, pt: -14, ab: [84, 16], hd: [0, 10], jw: 0.6 }], [5, { ...fl(2), h: 25, pt: 0, ab: [62, 40] }]] },
  // back into the gall: shut up in its own four wings, with the hook of it for a stalk
  guard: { sfx: { 0: 'flap' }, keys: [[3, { h: 21, w1: 78, w2: 70, sw: 40, hd: [0, 40], ab: [80, 40, 0.8], lg: 1 }], [14, POD()], [14, POD({ h: 21.6 })], [4, { h: 21, w1: 60, w2: 40, sw: 34, hd: [0, 24], ab: [66, 50, 0.9] }]] },
  jolt: { sfx: { 0: 'knock' }, keys: [[4, POD({ x: -4, pt: -26 })], [5, POD({ x: -2, pt: 16 })], [4, { h: 21, w1: 60, w2: 40, sw: 34, hd: [0, 24], ab: [66, 50, 0.9] }]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[5, { h: 23, x: -3, pt: -44, w1: 84, w2: -40, hd: [0, -26], ab: [18, -30], ey: 0, jw: 1, lg: 2, an: -3 }], [6, { h: 19, x: -1, pt: 24, w1: -34, w2: -44, hd: [0, 20], ab: [66, 80], ey: 0, jw: 0.5, lg: -1 }]] },
  // it comes down like a leaf, and folds up
  death: { sfx: { 0: 'squeal', 5: 'rattle' }, keys: [[5, { h: 23, x: -3, pt: -50, w1: 84, w2: -40, hd: [0, -26], ab: [18, -30], ey: 0, jw: 1, lg: 2, an: -3 }], [5, { h: 20, pt: -104, w1: 60, w2: 30, hd: [0, -20], ab: [10, -50], ey: 0, jw: 1, lg: 1 }], [6, { h: 16, pt: -150, w1: 30, w2: 50, hd: [0, -20], ab: [0, -60], ey: 0, jw: 1, lg: 0.6 }], [4, BACK({ h: 5.4, lg: 1.4, ab: [6, -20, 1], w1: 26, w2: 44 })], [6, BACK({ h: 6.8, lg: 0.4, ab: [-4, -60, 1], w1: 10, w2: 20 })], [6, BACK({ lg: -0.8, ab: [-10, -86, 0.96] })], [44, BACK()]] },
};
// what it lets go: a thorn of horn, wet
const venom = aimed('venom', 2, (L, q, i) => { L.poly([q(-7 - i, 0), q(-1, -2.4), q(3, -1.8), q(3, 2), q(-1, 2.6)], HX[2]); round(L, q, 0.6, 0, 2.4, HX[3]); L.poly([q(1, -1.8), q(8, 0), q(1, 1.8)], HN[5]); L.line([q(3, 1), q(7, 0.4)], HN[3]); round(L, q, -0.4, -0.6, 1, HX[5]); if (i) L.dot(q(-9.5, 0.4), HX[4]).dot(q(-10.5, 0.4), HX[4]); });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { venom } });
