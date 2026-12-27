// The Ossuarch, remade: the ape that the chapel buried with its saints, and that came up again wearing some of them. A face of bone with two coals a long way back in it, ribs standing out of its back like a cock's comb, a shoulder of skull, its forearms wound in brown grave cloth.
//   wheel   it tucks its head in and comes over the floor as a wheel, ribs and all: jump it. Then the chapel goes on going round
//   guard   both forearms up before its face, like a boxer
import { painter, head, eye, clips, AP, K, Z, lock, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, join, egg, ball, bar, rope, slab, cut, go, stones, turn3, mul, cos, G } from './_knife.mjs';
const { ENV: E, PHOBOS: P0, FOES_DEAD: FD, FOES_BEASTS: FB, FOES_GARRISON: GA } = PAL;
const FU = P0.ash, BN = P0.bone, LN = P0.leather, GR = GA.moss, RD = GA.wine, EM = FB.ember, GO = E.gold;
export const LOOK = { ROCK: E.stone, FU, SK: LN, FT: GR, FI: LN, KN: BN, PL: LN, toe: BN, cloth: 1, eye: [EM[3], EM[5]], RM: [FU, BN, LN, GR, RD, EM, GO],
  // brown cloth wound round and round, a pale thread at the edge of each turn
  cuff: (t, a) => { const q = ((t * 5 + a * 0.5 + 20) % 1); return q < 0.16 ? { R: BN, d: -1, th: STUFF.matte } : q < 0.34 ? -1 : 1; },
  breast: ({ x, y, z }) => (y > 5.6 && x > 6 && x < 20 && Math.abs(z) < 9 ? { R: GR, d: ((x * 0.72 + Math.abs(z) * 0.3 + 40) % 3) < 0.7 ? -2 : ((x * 0.72 + Math.abs(z) * 0.3 + 40) % 3) > 2.1 ? 1 : 0, th: STUFF.skin } : false),
  // the ribs: five of them out of the spine, each a sabre of bone laid back
  crest(c, T, p) { [[24, -8.6, 12, 40], [19.6, -11, 16, 26], [14.4, -11.8, 17, 10], [9, -11.4, 15, -8], [3.8, -10, 11.4, -26]].forEach(([x, y, l, a], i) => { const M = mul(T.M, turn3([0, a + (p.br || 0) * (i - 2) * 6])); c.body({ f: rope([[0, 2, 0], [-1.6, -l * 0.36, 0], [-4.4, -l * 0.74, 0], [-9, -l, 0]], [2.3, 2.2, 1.7, 0.5]), at: T.p([x, y + 2, 1.6 - (i & 1) * 3]), M, mid: [-4, -l / 2, 0], r: l / 2 + 7, R: BN, d: i & 1 ? -1 : 0, lo: 1, th: STUFF.bone, id: 20 + i, tone: ({ x, y }) => (x < -1.9 - (-y / l) * 5.6 ? -1 : 0) }); }); },
  // a green strap of scales from the shoulder to the hip, as it always wore
  gear(c, T) { c.body({ f: (x, y, z) => { const r = join(3, egg([1.4, 1.2, 0], [10.4, 11.8, 10.8]), egg([12.2, -0.4, 0], [11.8, 13.2, 13.2]))(x, y, z), u = (x - 11) * 0.7 - (y - 2) * 0.72; return Math.max(r, Math.abs(u) - 3); }, at: T.at, M: T.M, mid: [9, 0, 0], r: 21, R: GR, d: 0, lo: 0, th: STUFF.metal, id: 11, tone: ({ x, y }) => { const v = (x - 11) * 0.72 + (y - 2) * 0.7, q = ((v / 3.2) + 20) % 1; return q < 0.2 ? -2 : q > 0.72 ? 1 : 0; } }); },
  // the shoulder: the brow of some bigger beast, with its sockets, and a rag of red behind it
  boss(c, B, p) {
    c.body({ f: slab([[-13, -4], [-4, -9], [3, -8], [2, 1], [-9, 5], [-15, 2]], 1, 0.6), at: go(B.M, [-1, -1, -3], B.at), M: mul(B.M, turn3([0, p.bt || 0])), mid: [-6, -2, 0], r: 12, R: RD, d: 0, lo: 0, th: STUFF.matte, id: 46, tone: ({ x, y }) => (Math.abs(((x * 0.8 + y * 0.3 + 40) % 4) - 2) < 0.6 ? -1 : 0) });
    c.body({ f: cut(0.5, join(1, egg([0, -1, -2], [9.4, 8, 5.6]), bar([-6, 5, -1], [6, 5.4, -1], 2.6)), ball([-3.2, 0.8, 4], 2.1), ball([3.4, 0.8, 4], 2.1)), at: B.at, M: B.M, mid: [0, 0, 0], r: 11, R: BN, d: 0, lo: 1, th: STUFF.bone, id: 47, tone: ({ x, y, z }) => (Math.hypot(x + 3, y - 0.6) < 1.8 || Math.hypot(x - 3.2, y - 0.6) < 1.8 ? { c: BN[0] } : y > 3.4 && Math.abs(((x + 40) % 2.6) - 1.3) < 0.4 ? -2 : Math.abs(y + 3.4 + Math.abs(x) * 0.12) < 0.5 ? -1 : 0) }); },
  face(c, H, JM, p) { const hb = head(c, H, JM, p, { R: BN, fur: FU, d: 0, th: STUFF.bone, jaw: { R: BN, th: STUFF.bone },
    tone: ({ x, y, z }) => { const s = Math.hypot((x - 7) * 0.7, (y + 1) * 0.95, (Math.abs(z) - 3.2) * 0.95); return x > 3 && s < 2.2 ? { c: INK } : x > 8 && y > 0.8 && y < 3 && Math.abs(z) < 1.5 - (y - 0.8) * -0.2 ? { c: INK } : y > 3 && x > 4 && p.mo <= 0.12 && y < 6 ? (Math.abs(y - 4.4) < 0.35 ? { c: INK } : Math.abs(((Math.atan2(z, x - 2) * 6.6 + 40) % 2) - 1) > 0.74 ? -3 : 1) : Math.abs(z - 1 - y * 0.3) < 0.3 && y < -3.4 ? -2 : y < -3.4 ? 1 : 0; } });
    c.dot(hb, [7, -1, 3.4], p.ey === 0 ? [] : [[0, 0, EM[3]], [1, 0, EM[5]], [0, 1, EM[2]], [1, 1, EM[3]]], 6, [15]); },
};
// rolled up: a ball of fur with the ribs all round it, its brow in the middle and its knives folded over its feet. a: how far round it has gone
LOOK.roll = (c, p, X) => { const M = turn3([0, p.roll]), at = [X, -14.6, 0], r = 13.4;
  for (let i = 0; i < 9; i++) { const a = -150 + i * 30, l = [7, 8.6, 9.4, 9.8, 9.8, 9.4, 8.6, 7.4, 6][i], m = mul(M, turn3([0, a + 90])); c.body({ f: rope([[0, 1, 0], [-1, -l * 0.4, 0], [-3.4, -l * 0.76, 0], [-6.6, -l, 0]], [2.3, 2, 1.5, 0.45]), at: go(m, [0, -r + 1, (i & 1) * 3 - 1], at), M: m, mid: [-3, -l / 2, 0], r: l / 2 + 6, R: BN, d: i & 1 ? -1 : 0, lo: 1, th: STUFF.bone, id: 20 + i }); }
  c.body({ f: egg([0, 0, 0], [r, r, 11.4]), at, M, mid: [0, 0, 0], r: r + 1, R: FU, d: 0, lo: 1, th: [0.08, 0.24, 0.42, 0.64, 0.92], id: 10, tone: ({ x, y, z }) => lock(Math.atan2(y, x) * 11, Math.hypot(x, y) + z * 0.5) });
  c.body({ f: join(0.8, egg([7, 3, 7], [4.6, 5, 3.4]), bar([5.4, -0.6, 8], [10, -0.2, 6.6], 1.8)), at, M, mid: [7, 3, 7], r: 7, R: BN, d: 0, lo: 1, th: STUFF.bone, id: 15, tone: ({ x, y }) => (Math.hypot(x - 7.4, y - 1.8) < 1.5 ? { c: Math.hypot(x - 7.6, y - 1.8) < 0.7 ? EM[4] : INK } : 0) });
  c.body({ f: rope([[-9, 4, 7.6], [-4, 8.6, 9], [3, 9.6, 8.6]], [3.6, 3.9, 3.4]), at, M, mid: [-3, 7, 8], r: 11, R: LN, d: 0, lo: 0, th: STUFF.matte, id: 40, tone: ({ x, y }) => { const q = ((x * 0.3 + y * 0.12 + 20) % 1); return q < 0.2 ? { R: BN, d: -1, th: STUFF.matte } : q < 0.4 ? -1 : 0; } });
  for (const i of [0, 1, 2]) c.body({ f: rope([[4, 7.6 + i * 1.7, 9.4], [8, 6.6 + i * 1.9, 8.4], [11.4, 3.6 + i * 2.1, 7]], [1.2, 1.2, 0.3]), at, M, mid: [8, 8, 8], r: 8, R: BN, d: 1, lo: 1, th: STUFF.bone, id: 45 + i, gap: 0.3 }); };
const ON = (a, o = {}) => ({ roll: a, ...o });
const SAT = (i, o = {}) => { const a = (i / 6) * TAU, q = S(a), w = cos(a); return AP({ x: -3 + q, hy: 10.4, sp: 72 + q * 7, hd: [q * 16, 6 + w * 10, q * 9], mo: 0.6, ey: 0, f: (s) => [s > 0 ? 13 : 10, 1.4, -44], hn: [2 + q * 2, 0, 14], hf: [20, 0, 13], kl: 0.8, st: a, br: -0.3, ...o }); };
const BOX = (o = {}) => AP({ x: -2, hy: 17, sp: 70, hd: [0, 22, 0], hu: 2, hn: [22, 34, 9], hf: [29, 31, 7], pn: -84, pf: -88, kl: 0.8, fan: 0.5, en: [0.3, 1, 0.8], ef: [0.6, 1, -0.6], ...o });
const TABLE = { ...clips(),
  // over the floor like a wheel, ribs and all; the last of it is only the going round
  wheel: { go: { 3: 4.4, 4: 4.4, 5: 4.4, 6: 4.4, 7: 4.4, 8: 4.4, 9: 4.4, 10: 4.4, 11: 4.2, 12: 3.2, 13: 1.8 }, hit: Object.fromEntries([3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => [i, [-24, -46, 48, 44]])), keys: [[9, AP({ hy: 14, sp: 40, hd: [0, 30, 0], hn: [14, 4, 12], mo: 0.4, cast: ['windup', 0, 60] })], [11, AP({ x: -2, hy: 12, sp: 60, hd: [0, 54, 0], nk: -4, hn: [16, 14, 11], hf: [22, 13, 9], pn: 60, pf: 60, kl: 0.6, en: [0.4, 1, 0.8], ef: [0.6, 1, -0.6], br: 0.6 })], [18, ON(-14, { cast: ['grind', -20, 2] })], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [4, ON(26 + i * 45, i === 0 ? { cast: ['off', -10, 2] } : i % 4 === 0 ? { cast: ['over', 0, 2] } : {})]), [5, ON(70)], [6, ON(110)]] },
  spent: { keys: [[6, AP({ x: -2, hy: 13, sp: 60, hd: [0, -20, 0], mo: 1, ey: 0, hn: [-8, 14, 16], hf: [27, 14, 13], f: (s) => [s > 0 ? 8 : 6, 3, -30] })], ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => [8, SAT(i)]), [7, AP({ hy: 14, sp: 50, hd: [0, 10, 0], hn: [10, 0], hf: [22, 0] })]] },
  guard: { shut: [1, 2], keys: [[5, BOX({ x: -1, sp: 58, hn: [18, 22, 11], hf: [26, 20, 9] })], [20, BOX()], [20, BOX({ x: -3, sp: 73, hd: [0, 18, 0], hn: [21, 36, 9], hf: [28, 33, 7] })], [9, AP({ hy: 16, sp: 52, hn: [16, 12, 11], hf: [25, 10, 9], pn: 0, pf: 0 })]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, painter(LOOK), casts(TABLE), only), shots: { stone: stones(E.stone) } });
void [eye, Z, lerp, clamp, G];
