// The Dead King's Head, remade: grey as wet slate and sunk about the eyes, with a great white beard that hangs where the rest of him was; on
// his brow the crown, which he will throw at a man sooner than bow to him.
import { INK, clay, egg, ball, bar, rope, go, mul, turn3, join, pair, STUFF, PAL, stage, bakeTable, S, TAU, lerp, frame3 } from '../small/_small.mjs';
const { FOES_DEAD: FD, PHOBOS: P, ENV: E, ZOMBIE: Z } = PAL, SK = Z.fleshB, WH = FD.porcelain, GO = E.gold, BL = P.blood, GR = P.frost, K0 = P.black[0], BO = P.bone;
export const K = { w: 8, h: 30, back: -90, low: 34 };
const RM = [SK, WH, GO, BL], C0 = Math.cos, D = Math.PI / 180;
// the crown about its own middle, its band 1.6 down and its points up
const crownF = (x, y, z) => { const r = Math.hypot(x, z * 1.06), a = Math.atan2(z, x), k = Math.abs(((((a + 0.2) / TAU) * 8 + 40) % 1) - 0.5) * 2; return Math.max(Math.abs(r - 6.9 + y * 0.09) - 0.75, y - 1.9, -1.4 - 5 * Math.pow(1 - k, 0.8) - y) * 0.55; };
const crown = (c, at, M, id = 50) => c.body({ f: join(0, crownF, ...Array.from({ length: 8 }, (_, i) => { const a = ((i + 0.5) / 8) * TAU - 0.2; return ball([C0(a) * 7.5, -6.6, S(a) * 7.1], 0.8); })), at, M, mid: [0, -2, 0], r: 10.6, R: GO, d: 1, lo: 1, th: STUFF.metal, id, ramps: RM, tone: ({ x, y, z, nx, nz }) => { const r = Math.hypot(x, z * 1.06), a = Math.atan2(z, x) / TAU * 8, j = Math.round(a), q = Math.abs(a - j); if (nx * x + nz * z < -1.6) return { c: GO[y > 0 ? 0 : 1] }; if (r > 7 && y > -0.9 && y < 1 && q < 0.17) return { c: j & 1 ? BL[4] : GR[4] }; return Math.abs(y + 1.4) < 0.4 || y > 1.3 ? -2 : y < -5.6 ? 1 : 0; } });
// p: x, y the middle of the face above the feet; nod, yaw, tilt; mo 0..1; ey 0 shut 1 open 2 ablaze; w the beard's phase; cr 1 on his brow, 0 gone, [x, y, nod] off it;
//    bd how the beard goes: { to: the way it hangs (90 down), len, wag, fan } or { wrap: 1 }; crlie [x, up, nod] the crown on the floor
export const paint = (st, f, p) => {
  const c = clay(st), H = frame3([p.x || 0, -(p.y ?? 22), 0], [p.yaw ?? 34, p.nod || 0, p.tilt || 0]), w = p.w || 0, mo = p.mo || 0, bd = p.bd || {}, to = bd.to ?? 112, L0 = bd.len ?? 17, o = { at: H.at, M: H.M, ramps: RM };
  const hair = ({ x, y, z, nx }) => (S(x * 1.5 + z * 1.9 + y * 0.35) > 0.45 ? -2 : 0);
  // the skull of him: a long head, cheeks fallen in, a heavy brow
  const h = c.body({ ...o, f: join(1.3, egg([-0.8, -2.6, 0], [6.9, 7.4, 6.4]), egg([1.6, 2.6, 0], [5, 5, 4.8]), bar([5.2, -2.4, -3.2], [5.2, -2.4, 3.2], 1.6), pair(egg([3.6, 1.2, 3], [2.2, 1.4, 1.6]))), mid: [0.4, 0, 0], r: 11.6, R: SK, d: 0, lo: 1, th: STUFF.skin, id: 10, tone: ({ x, y, z }) => (y > 2.4 && Math.abs(z) > 3 && x > 0 ? -2 : y < -5 && x < 3 ? 1 : 0) });
  c.body({ ...o, f: join(0.5, bar([5.8, -2.4, 0], [9.8, 1.8, 0], 1, 1.5), pair(ball([8, 2.4, 1.3], 0.9))), mid: [7.4, 0.2, 0], r: 5.4, R: SK, d: 1, lo: 1, th: STUFF.skin, id: 10 });
  c.body({ ...o, f: join(0.4, egg([-1.6, 0.4, 5.8], [1.7, 2.6, 0.9]), egg([-1.6, 0.4, -5.8], [1.7, 2.6, 0.9])), mid: [-1.6, 0.4, 0], r: 8, R: SK, d: -1, lo: 1, th: STUFF.skin, id: 13, tone: ({ x, y }) => (Math.hypot(x + 1.2, y - 0.4) < 0.9 ? -2 : 0) });
  // the beard
  const root = [[0.6, 6.4, -3.6], [1.6, 7.4, -2.8], [0.4, 6.8, 3.8], [3.4, 8, -1.6], [1.6, 7.6, 3.2], [5, 7.6, 0.2], [3.4, 8.2, 1.8]], strand = (i) => { const [x, y, z] = root[i], a0 = (to + (i - 3) * (bd.fan ?? 3)) * D, l = (L0 * [0.72, 0.9, 0.62, 1, 0.8, 0.86, 1.04][i]) / 5, P9 = [H.p([x, y, z])]; let a = a0; for (let k = 1; k <= 5; k++) { a = a0 + S(w * 1.05 + i * 1.7 + k * 0.9) * (bd.wag ?? 9) * D * (0.4 + k * 0.22); const q = P9[k - 1]; P9.push([q[0] + C0(a) * l, Math.min(q[1] + S(a) * l, p.air ? 99 : -1 - (1 - k / 5) * 1.6), q[2] * 0.95]); } c.body({ f: rope(P9, [2.5, 2.6, 2.3, 1.8, 1.1, 0.3]), at: [0, 0, 0], mid: P9[2], r: L0 * 0.62 + 4, R: WH, d: [-2, -1, -1, 0, 0, 0, 1][i], lo: 1, th: STUFF.matte, id: 20 + i, ramps: RM, tone: ({ x, y }) => (S(x * 1.7 + y * 0.4 + i) > 0.72 ? -1 : 0) }); };
  if (!bd.wrap) { for (let i = 0; i < 7; i++) strand(i);
    c.body({ ...o, f: join(1, bar([-0.6, 3.6, -5], [2.6, 7.4, -3.2], 1, 1.8), bar([-0.6, 3.6, 5], [2.6, 7.4, 3.2], 1, 1.8), egg([4.4, 8.4 + mo * 1.8, 0], [2.4, 1.8, 3.2])), mid: [1, 5, 0], r: 9.4, R: WH, d: 0, lo: 1, th: STUFF.matte, id: 14, tone: hair }); }
  else { for (let i = 2; i >= 0; i--) { const y0 = [4.4, 8.6, 12.4][i], r = [8.8, 7.8, 5.4][i], n = 9, q = Array.from({ length: n + 1 }, (_, k) => { const a = lerp(200, -60, k / n) * D; return H.p([C0(a) * r + 0.6, y0 + S(k * 0.8 + i * 1.3 + w * 0.5) * 0.7 - C0(a) * 1.2, S(a) * r * 0.96]); }); c.body({ f: rope(q, q.map((_, k) => [2.2, 3.1, 2][i] + 0.35 * S(k + i))), at: [0, 0, 0], mid: H.p([0.6, y0, 0]), r: r + 5.4, R: WH, d: 0, lo: 1, th: STUFF.matte, id: 20 + i, ramps: RM, tone: ({ x, y }) => (S(x * 0.8 + y * 2.1 + i) > 0.86 ? -1 : 0) }); }
    const e = [0, 1, 2, 3].map((k) => H.p([-6.6 - k * 2.4, 4 - k * 1.6 + S(w + k), 3])); c.body({ f: rope(e, [2, 1.7, 1.2, 0.3]), at: [0, 0, 0], mid: e[1], r: 7, R: WH, d: -1, lo: 1, th: STUFF.matte, id: 16, ramps: RM }); }
  // the moustache, over the mouth of him
  if (!bd.wrap) for (const s of [-1, 1]) c.body({ ...o, f: rope([[7.6, 4, s * 0.6], [6, 4.8, s * 3], [3.6, 7 + mo, s * 4.6], [2.6, 9.4 + mo, s * 5]], [1, 1.3, 1, 0.3]), mid: [4.4, 6.4, s * 3], r: 6.6, R: WH, d: 1, lo: 2, th: STUFF.matte, id: 17 + (s > 0 ? 1 : 0) });
  const e = p.ey ?? 1; { const G = GO[e > 1 ? 5 : 4]; c.dot(h, [5.8, -1.4, 2.4], [[-6, -3, WH[4]], [-5, -3, WH[5]], [-4, -2, WH[4]], [-6, -2, K0], [-5, -2, K0], [-4, -1, K0], [-3, -1, K0], [-2, -1, K0], [-5, -1, SK[0]], [-1, 0, K0], [2, -1, K0], [3, -1, K0], [3, -2, WH[4]], ...(e === 0 ? [[-4, 0, SK[1]], [-3, 0, K0], [-2, 0, K0], [2, 0, K0]] : [[-5, 0, SK[0]], [-4, 0, G], [-3, 0, G], [-2, 0, K0], [2, 0, G], [3, 0, K0], [-4, 1, K0], [-3, 1, K0]]), [-5, 1, SK[1]], [-2, 1, SK[1]], [-4, 2, SK[2]], [-3, 2, SK[2]]], 9, [10]); }
  if (mo > 0.35 && !bd.wrap) c.dot(h, [6.4, 6.6, 0.6], [[-2, 0, K0], [-1, 0, BO[5]], [0, 0, BO[5]], [1, 0, BO[4]], [2, 0, K0], ...[1, 2, ...(mo > 0.8 ? [3] : [])].flatMap((y) => [-2, -1, 0, 1, 2].map((x) => [x, y, y === 2 && x > -2 && x < 1 ? BL[1] : K0]))], 99, [14, 17, 18, 10, 19, 20, 21, 22, 23, 24, 25, 26]);
  if (mo <= 0.35 && !bd.wrap) c.dot(h, [6, 5.6, 0.6], [[-2, 0, K0], [-1, 0, K0], [0, 0, K0], [1, 0, K0]], 99, [14, 17, 18, 10]);
  if (mo > 0.15 && !bd.wrap) c.body({ ...o, f: egg([6, 6, 0], [1.4, 0.8 + mo * 1.6, 2.2]), mid: [6, 6, 0], r: 4, R: BL, d: -2, id: 19, gap: 9, tone: ({ y }) => ({ c: y < 5.4 && mo > 0.6 ? BO[5] : y > 6.6 ? BL[1] : K0 }) });
  const cr = p.cr ?? 1; if (cr) { const [a, b, t] = cr === 1 ? [0, 0, 0] : cr; crown(c, H.p([-0.8 + a, -8.6 + b, 0]), mul(H.M, turn3([0, -6 + t, 0]))); }
  if (p.crlie) crown(c, [p.crlie[0], -p.crlie[1], 8], turn3([20, p.crlie[2], 0]), 51);
  const { box: q } = c.bake(), x = p.x || 0; return { lies: p.lies, body: p.body || [x - 10, Math.max(q[1], -(p.y ?? 22) - 16), 20, Math.min(30, q[3])], keep: (v) => v === GO[5] || v === GO[4] };
};
const fly = (i, n, o = {}) => ({ w: (i / n) * TAU / 1.05, y: 22 + S((i / n) * TAU) * 0.8, nod: S((i / n) * TAU) * 2.4, ...o });
const low = (i, o = {}) => ({ w: i * 1.6, x: -3 - (i & 1), y: 15 + (i & 1) * 0.6, nod: -36 - (i & 1) * 3, ey: 2, mo: 0.5, bd: { to: 24, len: 20, wag: 9, fan: 2.4 }, ...o });
const run = (i) => ({ w: i * 2, x: 2, y: 9 + (i & 1) * 0.6, nod: 84 + (i & 1) * 3, ey: 2, bd: { to: 196, len: 22, wag: 7, fan: 2.4 } });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [6, fly(i, 6)]) },
  walk: { loop: true, keys: [0, 1, 2, 3].map((i) => [6, fly(i, 4, { nod: 7 + S((i / 4) * TAU) * 2, bd: { to: 136, len: 18, wag: 11 } })]) },
  // his head goes back, and the crown goes off it
  throw: { tell: [1, 'glint', 0, [-8, -44, 8, 8]], sfx: { 3: 'swing' }, ev: { 3: 'crown' }, pt: { 3: [4, -32] }, keys: [[6, fly(0, 6, { nod: -8, mo: 0.2, bd: { to: 104 } })], [12, fly(1, 6, { x: -3, nod: -32, mo: 0.4, ey: 2, bd: { to: 70, wag: 6 } })], [3, fly(2, 6, { x: 3, nod: 26, mo: 0.6, ey: 2, cr: [1, -1, 6], bd: { to: 150 } })], [4, fly(3, 6, { x: 4, nod: 30, mo: 0.6, ey: 2, cr: 0, bd: { to: 160, len: 18 } })], [8, fly(4, 6, { x: 1, nod: 12, cr: 0, bd: { to: 128 } })]] },
  bare: { loop: true, keys: [[10, fly(0, 4, { cr: 0, nod: -8 })], [10, fly(2, 4, { cr: 0, nod: -4 })]] },
  catch: { sfx: { 0: 'clank' }, keys: [[3, fly(0, 6, { y: 20.6, nod: 6, cr: [0.6, -3.4, 8], ey: 0 })], [8, fly(1, 6, { y: 21, nod: 4, cr: [0, 0, -5], ey: 0 })], [4, fly(2, 6)]] },
  // he comes down to the stones and leans right back from them; and then the crown goes before him along the floor like a harrow
  bow: { tell: [1, 'heavy', 36, [-20, -30, 12, 12]], sfx: { 0: 'creak', 1: 'groan', 3: 'grind' }, keys: [[6, { x: -1, y: 18, nod: -24, ey: 1, mo: 0.2, bd: { to: 60, len: 18, wag: 10 } }], ...[0, 1, 2, 3].map((i) => [9, low(i)]), [4, { w: 5, x: 0, y: 17, nod: 14, ey: 2, mo: 0.6, bd: { to: 128, len: 18, wag: 16 } }]] },
  harrow: { loop: true, sfx: { 0: 'grind' }, hit: { 0: [2, -20, 17, 19], 1: [2, -20, 17, 19] }, keys: [0, 1].map((i) => [4, run(i)]) },
  rise: { sfx: { 0: 'clank' }, keys: [[14, { w: 1, x: 1, y: 13, nod: 58, ey: 0, cr: [0.6, 0.6, 12], bd: { to: 118, len: 15, wag: 16 } }], [12, { w: 2.4, x: 0, y: 14.4, nod: 40, ey: 0, cr: [0.4, 0.4, 10], bd: { to: 104, len: 15 } }], [8, fly(2, 6, { nod: 8 })]] },
  // the beard goes round him like a muffler, up to the eyes
  guard: { sfx: { 0: 'swing' }, keys: [[4, fly(0, 6, { nod: 8, bd: { to: 150, len: 13, wag: 18 } })], [14, { y: 21, nod: 8, w: 0, bd: { wrap: 1 } }], [14, { y: 20.6, nod: 9, w: 1.2, bd: { wrap: 1 } }], [4, fly(2, 6, { nod: 6, bd: { to: 140, len: 14 } })]] },
  jolt: { sfx: {}, keys: [[4, { x: -4, y: 21, nod: -10, tilt: 9, w: 2, ey: 0, cr: [0, -1.4, -8], bd: { wrap: 1 } }], [5, { x: -2, y: 21, nod: 5, tilt: -4, w: 3, bd: { wrap: 1 } }], [3, fly(1, 6, { nod: 3, bd: { to: 134, len: 14 } })]] },
  hurt: { sfx: { 0: 'groan' }, keys: [[3, { x: -6, y: 18, yaw: 8, w: 1, nod: 30, tilt: -16, ey: 0, mo: 1, cr: [-1, -4.6, -20], bd: { to: 30, wag: 24, fan: 8 } }], [6, { x: -1, y: 22, w: 3, nod: 12, tilt: -5, mo: 0.3, bd: { to: 128, wag: 12 } }]] },
  hurtB: { sfx: { 0: 'groan' }, keys: [[3, { x: -6, y: 18, yaw: 8, w: 1, nod: 30, tilt: -16, ey: 0, mo: 1, cr: 0, bd: { to: 30, wag: 24, fan: 8 } }], [6, { x: -1, y: 22, w: 3, nod: 12, tilt: -5, mo: 0.4, cr: 0, bd: { to: 128, wag: 12 } }]] },
  // the crown falls off, and rolls; and the head lies down in its own beard
  death: { sfx: { 0: 'groan', 2: 'thud', 3: 'clank' }, keys: [[5, { x: -2, y: 21, w: 1, nod: -30, ey: 2, mo: 1, cr: [-2, -4, -26], bd: { to: 60, wag: 18 } }], [6, { x: -2, y: 17, w: 2, nod: -44, ey: 0, mo: 1, cr: 0, crlie: [-14, 20, -70], bd: { to: 40, wag: 16 } }], [5, { lies: 1, x: 0, y: 10, w: 2, nod: -70, ey: 0, mo: 0.7, cr: 0, crlie: [-19, 7.6, -96], bd: { to: 14, len: 20, wag: 5, fan: 6 } }], [5, { lies: 1, x: 0, y: 8.6, w: 2.4, nod: -80, ey: 0, mo: 0.6, cr: 0, crlie: [-25, 7.6, -84], bd: { to: 12, len: 21, wag: 3, fan: 4 } }], [36, { lies: 1, x: 0, y: 8.4, w: 2.4, nod: -82, ey: 0, mo: 0.6, cr: 0, crlie: [-27, 7.4, -96], bd: { to: 13, len: 21, wag: 3, fan: 4 } }]] },
};
const spun = (i) => { const s = stage({ w: 14, h: 12, n: 6 }, { name: 'crown', j: i }), c = clay(s), o = s.P([0, -20]).map(Math.round); crown(c, [0, -18, 0], turn3([i * 7.5, 16, 12])); c.bake(); const L = s.frame.img; L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { crown: [0, 1, 2, 3, 4, 5].map(spun) } });
