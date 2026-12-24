// The Bone Serpent, remade: a spine that swims in the air behind a long horned skull with a coal in each socket. It is not drawn whole: the skull and
// every bone are painted at nine tilts, straight up to straight down, each lit where it lies, and src/foes/redo/boneserpent.js strings them.
import { clay, egg, ball, bar, box, slab, rope, join, cut, pair, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, turn3, go, mul } from '../small/_small.mjs';
const { FOES_DEAD: FD, FOES_BEASTS: FB, ENV, HERO } = PAL, BN = FD.boneOld, HN = FD.hood, FL = ENV.flame, RM = [BN, HN, FL], UP = 30;
export const K = { w: 24, h: 66, back: -90 };
const at2 = (M, o, q) => go(M, q, o);
// the skull, about the middle of it: x ahead along the snout, y down. jw the jaw 0..1, ey the coals 0..2, broken: it is off its jaw
export const skull = (c, o, M, { jw = 0, ey = 1, id = 40, d = 0 } = {}) => {
  // horns, laid back and ringed
  for (const s of [-1, 1]) c.body({ f: rope([[-4.6, -3.4, s * 3], [-9, -7.2, s * 4.4], [-14.4, -8.6, s * 5], [-19.4, -6.4, s * 4.8]], [2.2, 1.9, 1.3, 0.4]), at: o, M, mid: [-12, -6, s * 4], r: 11, R: HN, d: s < 0 ? -1 : 0, lo: 1, th: STUFF.bone, id: id + (s < 0 ? -2 : 6), ramps: RM, tone: ({ x }) => (((x + 40) % 2.7) < 0.75 ? -2 : 0) });
  // the jaw, on its hinge
  const J = mul(M, turn3([0, 6 + jw * 32, 0])), jo = at2(M, o, [-4.4, 2.6, 0]);
  c.body({ f: join(0.4, bar([0, 0.4, -2.6], [13.6, 1.6, -1], 1.35, 1), bar([0, 0.4, 2.6], [13.6, 1.6, 1], 1.35, 1), ball([14, 1.3, 0], 1.3)), at: jo, M: J, mid: [7, 1, 0], r: 9.6, R: BN, d: d - 1, lo: 1, th: STUFF.bone, id: id + 1, ramps: RM });
  for (const [x, l] of [[13.4, 3.2], [10.4, 2], [7.6, 1.8], [5, 1.5]]) c.body({ f: pair(bar([x, 1, 1.4], [x + 0.5, 1 - l, 1.5], 0.7, 0.3)), at: jo, M: J, mid: [x, 0, 0], r: l + 2.4, R: BN, d: 2, lo: 3, th: STUFF.bone, id: id + 1.2, ramps: RM });
  // the brain-case, the long snout, the ridge over the eye, the holes in it
  c.body({ f: cut(0.4, join(1.6, egg([-4, -1.4, 0], [6, 4.7, 4.8]), bar([0, -0.8, 0], [12.4, 0.9, 0], 3.7, 2), pair(bar([-1.4, -4.4, 2.8], [5, -2.6, 2.4], 1.25, 0.8)), pair(bar([-4.4, 1.6, 3.6], [3, 1.6, 3], 1.1, 0.8)), ball([13, 0.8, 0], 1.9)), pair(egg([1.7, -1.7, 3.9], [2.1, 1.7, 2])), pair(egg([-3, 0.2, 4.7], [1.8, 1.1, 1.2])), pair(egg([12.2, -1.2, 1.3], [1.3, 0.75, 1]))), at: o, M, mid: [3, -0.6, 0], r: 13.4, R: BN, d, lo: 1, th: STUFF.bone, id, ramps: RM, tone: ({ x, y }) => (Math.abs(S(x * 0.62 + S(y * 0.9) * 0.9)) < 0.1 && x > 3 && y < 1.6 ? -1 : y < -4.8 ? 1 : 0) });
  for (const [x, l] of [[12.4, 3.8], [9.6, 2.4], [7, 2.2], [4.4, 1.8]]) c.body({ f: pair(bar([x, 1.8, 1.6], [x + 0.3, 2 + l, 1.6], 0.85, 0.3)), at: o, M, mid: [x, 3, 0], r: l + 2.6, R: BN, d: 2, lo: 3, th: STUFF.bone, id: id + 0.2, ramps: RM });
  if (ey > 0) c.body({ f: pair(ball([1.9, -1.7, 2.7], ey > 1 ? 1.55 : 1.15)), at: o, M, mid: [1.9, -1.7, 0], r: 5, R: FL, d: ey > 1 ? 1 : 0, lo: 2, id: id + 3, ramps: RM, tone: () => ({ c: ey > 1 ? FL[4] : FL[3] }) });
};
// one bone of the spine: k its size; hood: its ribs thrown out to either side instead of hanging
export const vert = (c, o, M, k, { hood = 0, id = 10, d = 0, flat = 0 } = {}) => {
  // (come to rest on its side: the body of it down on the stones, and its ribs flat beside it, before and behind)
  if (flat) { const fl = (L) => rope(L.map(([x, y, z]) => [x * k * flat, y * k, z]), [1.15 * k, 1.05 * k, 0.9 * k, 0.4]); c.body({ f: join(0.6, egg([0, 0, 0], [3.4 * k, 2.6 * k, 2.6 * k]), ball([2.8 * k * flat, 0.2, 0.6], 1.9 * k), slab([[-1.6 * k * flat, 1.2 * k], [-6.6 * k * flat, -0.6 * k], [-6 * k * flat, -2.4 * k], [-0.6 * k * flat, -1.8 * k]], 0.8, 0.3)), at: o, mid: [0, 0, 0], r: 8 * k + 1, R: BN, d, lo: 1, th: STUFF.bone, id, ramps: RM, tone: ({ x }) => (Math.abs(x * flat - 1.6 * k) < 0.45 ? -2 : 0) }); c.body({ f: fl([[1.4, 0.6, 2], [6, 1.5, 3], [10, 0.6, 3], [12.4, -1.8, 2.6]]), at: o, mid: [6 * k * flat, 0, 2], r: 8 * k + 1, R: BN, d: 0, lo: 1, th: STUFF.bone, id: id + 0.4, ramps: RM }); return; }
  const rib = (s) => hood ? rope([[0.6, 0, -2], [1.4, s * hood * 0.36, -2.6], [0.2, s * hood * 0.72, -2.8], [-3.2, s * hood * 0.96, -2.8], [-6.4, s * hood, -2.8]], [1.5, 1.35, 1.2, 1, 0.5]) : rope([[-0.4, 1, s * 1.8 * k], [-2 * k, 4 * k, s * 4.6 * k], [-2 * k, 7.6 * k, s * 4.4 * k], [0.4 * k, 9.8 * k, s * 2.6 * k]], [1.15 * k, 1.05 * k, 0.9 * k, 0.4]);
  if (hood !== 1) for (const s of [-1, 1]) c.body({ f: rib(s), at: o, M, mid: [-2 * k, hood ? s * hood * 0.5 : 5 * k, 0], r: hood ? hood * 0.62 + 4 : 9.4 * k + 1, R: BN, d: d + (hood ? -1 : s < 0 ? -2 : 0), lo: hood ? 0 : s < 0 ? 0 : 1, th: STUFF.bone, id: id + (s < 0 ? -0.4 : 0.4), ramps: RM });
  if (!hood || hood === 1) c.body({ f: join(0.7, egg([0, 0, 0], [3.2 * k, 2.5 * k, 2.6 * k]), ball([2.8 * k, 0, 0], 1.9 * k), hood ? bar([-3.4, 0, 0], [3.4, 0, 0], 1.9) : slab([[-1.8 * k, -1.4 * k], [-4.2 * k, -6 * k], [-2.6 * k, -6.2 * k], [1.4 * k, -1.6 * k]], 0.8, 0.3)), at: o, M, mid: [-0.6, -1.6 * k, 0], r: 6.4 * k + 1, R: BN, d, lo: 1, th: STUFF.bone, id, ramps: RM, tone: ({ x }) => (Math.abs(x - 1.7 * k) < 0.45 ? -2 : 0) });
};
export const tail = (c, o, M, { id = 4, d = 0 } = {}) => c.body({ f: join(0.5, bar([2, 0, 0], [-11, 0, 0], 1.9, 0.35), ...[[0, 3.4], [-3.4, 3], [-6.4, 2.2]].flatMap(([x, l]) => [bar([x, 0, 0], [x - l, -l, 0], 0.9, 0.3), bar([x, 0, 0], [x - l, l, 0], 0.9, 0.3)])), at: o, M, mid: [-4, 0, 0], r: 8.6, R: BN, d, lo: 1, th: STUFF.bone, id, ramps: RM });
const face = (a, rl = 0) => turn3([14, a, rl]);
const GUST = [[-13, -12.6, 17], [-19, -9.4, 10], [-3, 9.8, 17], [-9, 12.6, 9]], gust = (st, a) => (L) => { const [ox, oy] = st.P([0, -UP]), g = (a * Math.PI) / 180, C = Math.cos(g), D = S(g); for (const [x, y, l] of GUST) for (let i = 0; i < l; i++) { const u = x - i; L.px(Math.floor(ox + u * C - y * D), Math.floor(oy + u * D + y * C), HERO.smear[i < l * 0.34 ? 3 : i < l * 0.7 ? 2 : 1]); } };
// p: t what is painted ('skull' 'v' 'tail', or a whole of them: parts [[t, x, up, tilt, o] ...]); a its tilt; k size; or a list of parts
export const paint = (st, f, p) => {
  const c = clay(st), one = (t, x, up, a, o = {}, i = 0) => (t === 'skull' ? skull(c, [x, -up, 6], face(a, o.rl), o) : t === 'tail' ? tail(c, [x, -up, 0], face(a), { id: 4 }) : vert(c, [x, -up, 0], face(a, o.rl), o.k ?? 1, { ...o, id: 10 + i * 2 }));
  if (p.parts) p.parts.forEach((q, i) => one(...q, i)); else if (p.t !== 'gust') one(p.t, 0, UP, p.a, p);
  if (p.t === 'gust') { return { after: gust(st, p.a), body: [0, 0, 1, 1], keep: () => true }; }
  const { box: b } = c.bake(); return { lies: p.lies, body: [Math.max(-20, b[0]), Math.max(-60, b[1]), Math.min(40, b[2]), Math.min(60, b[3])], keep: (q) => FL.includes(q) || q === BN[5] };
};
const NINE = [-90, -67.5, -45, -22.5, 0, 22.5, 45, 67.5, 90], all = (o) => ({ sfx: {}, keys: NINE.map((a) => [4, { a, ...o }]) }), size = (k) => 1.12 - k * 0.075;
// the whole of it, for a picture: swimming in place
const swim = (w) => { const P = []; for (let k = 9; k >= 1; k--) { const u = k * 6.6, x = 10 - u, up = 30 + S((k / 9) * 5.4 + w) * 7 * Math.min(1, k / 3), n = 30 + S(((k - 1) / 9) * 5.4 + w) * 7 * Math.min(1, (k - 1) / 3); P.push([k === 9 ? 'tail' : 'v', x, up, (Math.atan2(-(n - up), 6.6) * 180) / Math.PI, { k: size(k) }]); } P.push(['skull', 18, 31 + S(w) * 1, S(w) * 5, {}]); return { parts: P }; };
const TABLE = {
  idle: { loop: true, sfx: {}, keys: [0, 1, 2, 3, 4, 5].map((i) => [8, swim((i / 6) * TAU)]) },
  head: all({ t: 'skull' }), bite: all({ t: 'skull', jw: 1, ey: 2 }), rap: all({ t: 'skull', jw: 0.45, ey: 2 }), dead: all({ t: 'skull', jw: 0.24, ey: 0, rl: 30 }),
  va: all({ t: 'v', k: 1.06 }), vb: all({ t: 'v', k: 0.86 }), vc: all({ t: 'v', k: 0.64 }), ha: all({ t: 'v', k: 1, hood: 9.6 }), hb: all({ t: 'v', k: 1, hood: 13.4 }), hc: all({ t: 'v', k: 0.96, hood: 11.4 }), hd: all({ t: 'v', k: 0.92, hood: 8 }),
  hs: all({ t: 'v', k: 1, hood: 1 }),   // (the spine alone, to go over the ribs)
  // the air it leaves: from the horn, the ridge and the jaw of it. And bones as they lie: tipped on a side, or on their backs, in three sizes
  gust: all({ t: 'gust' }), lay: { sfx: {}, keys: [1.06, 0.86, 0.64].flatMap((k) => [64, 184, -58].map((rl) => [4, rl === 184 ? { t: 'v', a: 6, k, rl } : { t: 'v', a: 0, k, flat: rl > 0 ? 1 : -1 }])) }, tail: all({ t: 'tail' }),
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
void box; void lerp; void INK; void stage; void FB;
