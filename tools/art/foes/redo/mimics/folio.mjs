// The Flying Folio, remade: a great book on the wing. Two boards of blue calf, tooled and cornered in gilt, hinged at a ribbed spine;
// between them the leaves, in gatherings that lag the boards at every beat; a red marker for a tail. Open wide, it has a face: two
// eyes burnt through the leaves, and a torn mouth down the gutter. The boards are its wings, and they are what it shuts on him.
import { ball, egg, bar, box, rope, slab, join, cut, clay, STUFF, PAL, INK, bakeTable, S, TAU, lerp, clamp, frame3, turn3, go } from '../small/_small.mjs';
const { ENV, FOES_BEASTS: B, FOES_DEAD: FD, PHOBOS: P } = PAL, BL = P.royal, GD = ENV.gold, PG = FD.parch, RD = ENV.carpet, EY = B.ember, DK = FD.marrow;
export const K = { w: 7, h: 18, back: -90 };
const L = 15, W = 6.6;   // a board: as long out from the spine, and half as wide
const board = box([L / 2 + 0.6, 0, 0], [L / 2, 0.75, W], 0.35);
const tool = ({ x, y, z }) => { const u = x - 0.6, e = Math.min(u, L - u, W - Math.abs(z)), k = Math.hypot(L - u, W - Math.abs(z)), k2 = Math.hypot(u, W - Math.abs(z)); if (k < 3.4 || k2 < 2.6) return { R: GD, d: 0 }; if (e > 1.5 && e < 2.3) return { R: GD, d: -1 }; const q = Math.abs(u - L / 2) + Math.abs(z); return (q > 1.9 && q < 2.9) || q < 0.8 ? { R: GD, d: 0 } : 0; };
// a gathering of leaves: a thin blade, bowed, its edges toothed
const leaf = (len, bow) => (x, y, z) => { const t = clamp(x / len), c = bow * Math.sin(t * 2.4) * 2.6; return Math.max(Math.abs(y - c) - 0.5, x - len + 0.5 * Math.abs(((z + 20) % 2.4) - 1.2), -x, Math.abs(z) - W + 0.9) * 0.8; };
// p: y how high its spine is; a [near, far]: how high each board stands, degrees up from level; lv: the leaves' places between them (0..1), bow; turn, lean, nod; face: 0 none 1 looks 2 blazing; tl: the marker's sway
export const paint = (st, f, p) => {
  const c = clay(st), a = p.a || [40, 40], T = frame3([p.x || 0, -(p.y ?? 7), 0], [p.turn ?? 38, p.nod || 0, p.lean ?? -24]), face = p.face || 0, n = p.n ?? 5, lo = 180 - a[1], hi = a[0];
  const side = (deg, fn) => { const b = T.on([0, -deg, 0]); return fn(b); };
  { const w = p.tl || 0, R = []; for (let i = 0; i <= 5; i++) { const t = i / 5; R.push([-(2 + w * 3) * t * 1.6 + S(t * 5 + w * 3) * 1.1, t * 9, 2.4 - t * 2]); } const q = R.map((v) => [T.at[0] + v[0], T.at[1] + 1 + v[1], T.at[2] + v[2]]); c.body({ f: rope(q, [1.1, 1.2, 1.1, 1.2, 1, 0.5]), at: [0, 0, 0], mid: q[2], r: 9, R: RD, id: 1, d: 0 }); }
  side(lo, (b) => c.body({ f: board, at: b.at, M: b.M, mid: [L / 2, 0, 0], r: 11, R: BL, th: STUFF.matte, id: 2, ramps: [GD], tone: (q) => (q.y > 0 ? tool(q) : { R: PG, d: -2 }) }));   // the far board, seen on its inside or its out
  const lv = p.lv || [0.12, 0.3, 0.5, 0.7, 0.88]; lv.slice(0, n).forEach((t, i) => { const deg = lerp(hi, lo, t), b = side(deg, (q) => q), big = i === 0 || i === lv.length - 1; c.body({ f: leaf(L - 1.4 - (i % 2) * 0.9, (p.bow ?? 0.4) * (t - 0.5) * 2 + (p.sway || 0)), at: b.at, M: b.M, mid: [L / 2, 0, 0], r: 11.5, R: PG, th: STUFF.skin, id: 3 + i, d: 0, tone: ({ x, z }) => (x < 2 ? -2 : x > 3.5 && x < L - 3.6 && Math.abs(z) < W - 2.2 && ((z + 30) % 1.9) < 0.6 && ((x * 0.7 + z * 2 + 30) % 5) > 0.9 ? -1 : 0) }); });
  side(hi, (b) => c.body({ f: board, at: b.at, M: b.M, mid: [L / 2, 0, 0], r: 11, R: BL, th: STUFF.matte, id: 12, ramps: [GD], tone: (q) => (q.y > 0 ? tool({ ...q }) : { R: PG, d: -1 }) }));
  c.body({ f: join(0.3, bar([0, 0.4, -W], [0, 0.4, W], 1.5), ...[-4, 0, 4].map((z) => bar([0, 0.4, z - 0.4], [0, 0.4, z + 0.4], 2))), at: T.at, M: T.M, mid: [0, 0, 0], r: 8.4, R: BL, d: -1, id: 13, ramps: [GD], tone: ({ z }) => ([-4, 0, 4].some((k) => Math.abs(z - k) < 0.8) ? { R: GD, d: -1 } : 0) });
  if (face) for (const s of [0, 1]) { const b = side(s ? lo : hi, (q) => q), h = c.body({ f: egg([8, -1.2, 0], [3.2, 0.7, 2.7]), at: b.at, M: b.M, mid: [8, -1.2, 0], r: 3.6, R: DK, d: -5, id: 14, ghost: 1 }); c.dot(h, [8, -2, 0], face > 1 ? [[0, 0, EY[5]], [1, 0, EY[4]], [0, 1, EY[4]], [1, 1, EY[3]]] : [[0, 0, EY[4]], [1, 0, EY[3]]], 6); }
  const { box: bx } = c.bake({ gap: 5 }); return { body: p.body || bx, keep: (q) => q === EY[5] || q === EY[4] || q === EY[3] || q === GD[5] };
};
const beat = (i, n = 6) => { const t = i / n, w = S(t * TAU + 0.6), v = S(t * TAU - 0.5); return { y: 8 - w * 1.8, a: [34 + w * 34, 34 + w * 34], sway: v * 0.5, lv: [0.14 - v * 0.05, 0.32, 0.5, 0.68, 0.86 + v * 0.05], tl: v * 0.6 }; };
const wide = (o = {}) => ({ a: [8, 8], lv: [0.03, 0.4, 0.5, 0.6, 0.97], lean: -52, face: 1, bow: 0.2, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [4, beat(i)]) },
  walk: { loop: true, speed: 1, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, { ...beat(i), nod: 8 }]) },
  // it throws itself open at him, all eyes, and shuts
  snap: { tell: [0, 'glint', 14, [-4, -20, 8, 6]], sfx: { 0: 'paper', 2: 'clap' }, hit: { 2: [-4, -22, 22, 22], 3: [-4, -22, 22, 22] }, keys: [[6, wide({ a: [20, 20], y: 9 })], [10, wide({ a: [4, 4], face: 2, y: 9, turn: 30 })], [3, { a: [70, 78], y: 7, x: 5, nod: 14, lv: [0.2, 0.35, 0.5, 0.65, 0.8] }], [4, { a: [86, 88], y: 7, x: 6, nod: 20, n: 3, lv: [0.2, 0.5, 0.8] }], [8, beat(1)]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
