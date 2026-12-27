// The Rimeback, remade: the ape of the high rookeries, that sat out one winter too many up there and never thawed. Cream fur, a face as blue as a plum, tufts at its ears, dark iron on its arms, and a ridge of clear ice down its back that it breaks bits off.
//   curl    it breaks a block out of the ridge and sends it along the floor like a curling stone: jump it. Then it steps on its own ice
//   guard   it hauls a slab of ice up out of the floor before it
import { painter, head, eye, clips, AP, K, Z, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, join, egg, ball, bar, rope, slab, cut, go, stones, turn3, mul, cos, G, thing, lock } from './_knife.mjs';
const { ENV: E, PHOBOS: P0, FOES_BEASTS: FB, FOES_GARRISON: GA, FOES_DEAD: FD } = PAL;
const FU = FD.parch, SK = GA.nightblue, IC = E.ice, ST = GA.black, KN = GA.steel, BL = P0.blood;
export const LOOK = { ROCK: IC, FU, SK, LG: SK, shaggy: 1, MAIL: ST, FT: SK, FI: ST, KN, PL: ST, toe: IC, eye: [IC[5], IC[6]], RM: [FU, SK, IC, ST, KN, BL],
  cuff: (t, a) => (t < 0.12 || t > 0.9 ? 2 : Math.abs(a + 0.1) < 0.12 ? 2 : Math.abs(t - 0.52) < 0.05 ? -2 : 0),
  breast: ({ x, y, z }) => (y > 2.4 + Math.abs(x - 8) * 0.12 && x > -6 && x < 21 && Math.abs(z) < 10.4 ? x < 11 + S(z * 1.7) * 1.4 ? { R: SK, d: lock(-x, y + z * 0.6) - 1, th: STUFF.skin } : { R: SK, d: Math.abs(x - 13.6 - S(z * 1.3) * 0.5) < 0.6 && y > 8 && Math.abs(z) < 6 ? -2 : y > 10 ? 1 : 0, th: STUFF.skin } : false),
  // the ridge: clear blades of ice, each a flat lit face and a dark one
  crest(c, T, p) { [[23, -9, 13, 44, 2.6], [18.4, -11, 20, 30, 3.2], [13, -11.6, 16, 14, 3], [8, -11, 20, 0, 3.2], [2.6, -9.6, 13, -20, 2.7]].forEach(([x, y, l, a, w], i) => { if (p.no === i) return; const M = mul(T.M, turn3([0, a + (p.br || 0) * (i - 2) * 6])); c.body({ f: slab([[-w, 3], [-w * 1.1, -l * 0.62], [-0.4, -l], [w, -l * 0.7], [w, 3]], 1.5, 0.3), at: T.p([x, y + 2, 1.6 - (i & 1) * 3]), M, mid: [0, -l / 2, 0], r: l / 2 + 5, R: IC, d: 1, lo: 2, th: STUFF.wet, id: 20 + i, tone: ({ x, y }) => (x > w * 0.1 + (y / l) * 0.8 ? 1 : x > -w * 0.25 + (y / l) * 0.8 ? 0 : -2) }); }); },
  gear() {},
  boss(c, B, p) { const M = mul(B.M, turn3([0, p.bt || 0])); for (const [i, y, w, h] of [[2, 8.4, 6.8, 3], [1, 5.4, 8.6, 3.4], [0, -1, 10, 8]]) c.body({ f: egg([0, y, -2 - i * 0.6], [w, h, 6 - i * 0.6]), at: B.at, M, mid: [0, y, 0], r: 12, R: ST, d: 0, lo: 0, th: STUFF.metal, id: 47 + i, tone: ({ x, y: v }) => { const u = (v - y) / h, q = Math.sqrt(Math.max(0, 1 - (x / w) ** 2)); return u > q * 0.98 - 0.3 ? 2 : i === 0 && v < -3.6 + Math.abs(((x + 40) % 4) - 2) * 0.9 ? { R: FD.parch, d: 1, th: STUFF.matte } : 0; } }); },
  face(c, H, JM, p, { shag }) { const hb = head(c, H, JM, p, { R: SK, fur: FU, d: 0, ear: 0, jaw: { R: SK } });
    // a ruff of it round its face, and an ear like a feather
    shag(H.p([-1, -5, 6]), H.p([0, 6, 6]), 4, 4.6, 2, go(H.M, [-1, 0.5, 0.4]), 14);
    if (p.er !== 0) c.body({ f: join(0.5, bar([-2, -2, 7], [-9, -13, 8.4], 3, 0.4), bar([-2, 0, 7], [-10.4, -7.4, 8.4], 2.4, 0.4)), at: H.at, M: H.M, mid: [-6, -6, 7.4], r: 12, R: FU, d: 1, lo: 1, th: STUFF.matte, id: 17, tone: ({ x, y }) => (Math.abs(y - x * 1.5 - 1) < 1.1 && x < -2.4 && x > -7 ? { R: SK, d: 1, th: STUFF.skin } : 0) });
    if (p.mo > 0.12) c.body({ f: join(0, ...[-1, 1].map((s) => bar([6.8, 4.6, s * 3.8], [7.4, 1.4, s * 4], 1, 0.35))), at: H.at, M: JM, mid: [7, 3, 0], r: 6, R: P0.bone, d: 0, lo: 2, th: STUFF.bone, id: 13 });
    eye(c, hb, [IC[3], IC[5], IC[6]], p.ey === 0); },
};
// a block of the ridge, squared off, its handle still the point of it; and the slab it hides behind, cr: how it is cracked
export const block = (c, at, M, k = 1, id = 55) => c.body({ f: slab([[-8 * k, 4.4 * k], [-8.6 * k, -2 * k], [-5 * k, -5.4 * k], [3 * k, -5.8 * k], [8.4 * k, -2.4 * k], [8 * k, 4.4 * k]], 5 * k, 0.6), at, M, mid: [0, 0, 0], r: 12 * k, R: IC, d: 0, lo: 1, th: STUFF.wet, id, tone: ({ x, y, z, ny }) => ny < -0.5 || y < -3.4 * k + Math.abs(x) * 0.16 ? 2 : z > 4.2 * k ? (Math.abs(x + 1.6 + y * 0.5 + (y > 0 ? 1.4 : 0)) < 0.34 && y < 3 * k ? -3 : x > 4.4 * k + y * 0.2 ? -2 : 0) : -2 });
LOOK.over = (c, { p, X, MY }) => {
  if (p.ice) { const [x, u, a, z = 14] = p.ice; block(c, [X + x, -u, z], turn3([0, a])); }
  if (p.wall) { const h = p.wall; c.body({ f: slab([[-5, 3], [-5.8, -h * 0.62], [-3.4, -h * 0.9], [-1.6, -h * 0.8], [0.6, -h], [2.2, -h * 0.84], [3.8, -h * 0.9], [5.6, -h * 0.54], [5, 3]], 9, 0.8), at: [X + 33, 0, 4], M: MY, mid: [0, -h / 2, 0], r: h / 2 + 11, R: IC, d: 0, lo: 1, th: STUFF.wet, id: 58, tone: ({ x, y, z, ny }) => { const u = z - 1 + S(y * 0.5) * 1.2 + (y < -h * 0.5 ? 1.6 : 0); return ny < -0.4 || y < -h * 0.86 ? 2 : z > 8 ? (x > 1 ? 1 : 0) : Math.abs(u) < 0.45 && y < -h * 0.2 ? -3 : z < -3 ? -2 : y > -h * 0.12 ? -1 : 0; } }); }
  // the ice that it slipped on
  if (p.pool) c.body({ f: egg([0, 0, 0], [17 * p.pool, 1.3, 9]), at: [5, 0.2, 6], mid: [0, 0, 0], r: 18, R: IC, d: 1, lo: 3, th: STUFF.wet, id: 59 }); };
const HELD = (o = {}) => AP({ x: -2, hy: 14, sp: 54, hd: [0, 2, 0], mo: 0.8, hn: [-18, 20.6, 17], pn: 100, kl: 0.62, fan: 1.1, en: [-0.6, -0.8, 0.8], no: 1, ice: [-22, 10, -8, 11], f: (s) => [s > 0 ? -12 : 6, 0, s > 0 ? 14 : 0], ...o });
// sat on it; its hands down and its hips up off it; its feet away from under it once more; and down
const SEAT = (o = {}) => AP({ x: -4, hy: 10.4, sp: 74, hd: [8, 10, 0], mo: 0.4, no: 1, pool: 1, f: (s) => [s > 0 ? 13 : 10, 1.4, -44], hn: [2, 0, 14], hf: [20, 0, 13], kl: 0.8, br: -0.3, ...o });
const PUSH = (o = {}) => SEAT({ x: -3, hy: 17, sp: 38, hd: [0, 24, 0], mo: 0.2, bw: 0.5, hn: [12, 0, 14], hf: [22, 0, 11], f: (s) => [s > 0 ? -2 : 4, 0, 0], ...o });
const OFF = (o = {}) => SEAT({ x: -4, hy: 16, sp: 88, hd: [0, -26, 0], mo: 1, hn: [-16, 26, 15], hf: [24, 32, 12], pn: -140, pf: -40, en: [-1, 0, 1], ef: [1, 0.3, -1], f: (s) => [s > 0 ? 17 : 11, s > 0 ? 7 : 4, -44], ...o });
const BUMP = () => [6, SEAT({ hy: 9.4, sp: 84, hd: [0, -14, 0], mo: 1, ey: 0, hn: [-6, 3, 16], hf: [22, 4, 13], cast: ['bump', -6, 1] })];
const WALL = (h, o = {}) => AP({ x: -5, hy: 13, sp: 50, hd: [0, 12, 0], hn: [22, 10, 10], hf: [26, 20, 6], pn: -30, pf: -50, kl: 0.3, en: [0, 1, 0.8], ef: [0.4, 1, -0.6], wall: h, ...o });
const TABLE = { ...clips(),
  curl: { keys: [[9, AP({ x: -1, hy: 16, sp: 58, mo: 0.4, hn: [-14, 38, 5], pn: 200, kl: 0.6, en: [-0.6, -1, 0.9] })], [8, AP({ x: 0, hy: 15, sp: 54, hd: [0, 10, 0], mo: 0.5, hn: [-17, 40, 8], pn: 200, kl: 0.5, en: [-0.6, -1, 0.9], no: 1, ice: [-20, 46, 30, 12], cast: ['crack', -30, 80] })], [8, HELD({ hn: [-18, 29.6, 17], ice: [-23, 19, -24, 11], cast: ['windup', -24, 40] })], [20, HELD()], [3, AP({ x: 2, hy: 13, sp: 36, hd: [0, -4, 0], mo: 1, hn: [14, 4, 14], pn: 10, kl: 0.5, no: 1, ice: [18, 5, 0, 17], f: (s) => [s > 0 ? -16 : 6, 0, s > 0 ? 24 : 0] })], [5, AP({ x: 6, hy: 12.4, sp: 30, hd: [0, -8, 0], hu: 3, mo: 0.8, hn: [32, 8, 12], pn: -10, no: 1, en: [0, 0.8, 1], f: (s) => [s > 0 ? -20 : 8, 0, s > 0 ? 30 : 0], cast: ['block', 66, 9] })], [16, AP({ x: 6, hy: 14, sp: 50, hd: [0, -14, 0], hu: -1, mo: 0.4, hn: [31, 13, 12], pn: -10, no: 1, en: [-0.2, 1, 0.6], f: (s) => [s > 0 ? -20 : 8, 0, s > 0 ? 24 : 0] })]] },
  // up off it, and both its feet go on without it
  spent: { keys: [[8, AP({ x: 0, hy: 17, sp: 62, hd: [0, 4, 0], mo: 0.2, no: 1, pool: 0.5, hn: [18, 8, 12], hf: [26, 8, 9], f: (s) => [s > 0 ? 6 : -4, s > 0 ? 2 : 0, -10], cast: ['slip', 20, 2] })], [7, AP({ x: -4, hy: 17, sp: 92, hd: [0, -30, 0], mo: 1, no: 1, pool: 0.9, hn: [-18, 34, 14], hf: [22, 40, 12], pn: -120, pf: -50, en: [-1, 0, 1], ef: [1, 0.3, -1], f: (s) => [s > 0 ? 15 : 8, s > 0 ? 11 : 5, -50] })], BUMP(), [9, SEAT()], [9, PUSH()], [5, OFF()], BUMP(), [8, SEAT({ hd: [14, 14, 0], mo: 0.2 })], [9, PUSH({ x: -5, hd: [0, 16, 0] })], [5, OFF({ x: -5 })], BUMP(), [14, SEAT({ hd: [20, 20, 6], ey: 0 })], [8, AP({ hy: 14, sp: 50, hd: [0, 10, 0], no: 1, pool: 0.6 })]] },
  guard: { shut: [1, 2], keys: [[5, WALL(16, { hn: [24, 2, 11], hf: [30, 3, 7], pn: 20, pf: 20, sp: 40, cast: ['rise', 54, 1] })], [20, WALL(37)], [20, WALL(37, { hd: [0, 6, 0], sp: 53 })], [9, WALL(14, { hy: 15, sp: 46, hn: [20, 6, 11], hf: [27, 8, 9], cast: ['melt', 54, 10] })]] },
};
// the block on its way over the floor, four turns of the light in it
const STONE = [0, 1, 2, 3];
export const shotsOf = () => ({ stone: stones(IC), block: thing(STONE, (c, i) => { block({ body: (o) => c.body({ ...o, k: Z }) }, [0, 0, 0], turn3([[0, 14, 0, -14][i], [0, -3, 0, 3][i]]), 0.98, 10); }, { w: 56, h: 44, low: 20 }) });
export const bakeKind = (only) => ({ ...bakeTable(K, painter(LOOK), casts(TABLE), only), shots: shotsOf() });
void [INK, lerp, clamp, ball, rope, cut, cos, G];
