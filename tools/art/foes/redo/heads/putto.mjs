// The Gilded Putto, remade: a cherub's head off some gallery's cornice, gilt curls, a painted child's face with its eyes shut, a red ribbon under the chin, and two white
// wings folded beneath with gold at their tips. The eyes open when it means it. The gilding goes with its life: it falls as grey marble, and cracks.
import { clay, R, egg, ball, bar, box, slab, ring, join, cut, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, clamp, frame3, at3, turn3, go, mul } from '../small/_small.mjs';
import { crescent } from '../demons/_pit.mjs';
const { ENV, PHOBOS: PH, HERO, FOES_BEASTS: FB } = PAL, MA = ENV.marble, WH = PH.bone, GD = ENV.gold, PK = FB.petal, SK = HERO.skin, D = MA[0];
export const K = { w: 8, h: 22, back: -90, low: 10 };
const blade = (x, y, deg, len, w) => { const a = deg / 57.3, u = [Math.cos(a), S(a)], n = [-u[1], u[0]], q = (t, k) => [x + u[0] * t + n[0] * k, y + u[1] * t + n[1] * k]; return slab([q(0, -w * 0.7), q(len * 0.7, -w), q(len * 0.93, -w * 0.7), q(len, 0), q(len * 0.93, w * 0.7), q(len * 0.7, w), q(0, w * 0.7)], 0.5, 0.25); };
// a short round wing: three little feathers at the root, four long at the end
const plan = (o) => { const P = []; for (let i = 0; i < 3; i++) P.push([0.6 + i * 2, 0.8, lerp(66, 100 - i * 9, o), 6 + i * 1.2, 1.5]); for (let i = 0; i < 4; i++) P.push([6.2 - i * 0.2, 0.2 + i * 0.6, lerp(12 + i * 8, 2 + i * 17, o), 12.6 - i * 1.4, 1.6]); return P; };
const cache = {}, made = (o) => { const k = Math.round(o * 20); if (cache[k]) return cache[k]; const F = plan(k / 20).map((q) => blade(...q)); return (cache[k] = { F, all: join(0, ...F), cov: slab([[-1.6, -1.4], [4, -2.3], [8.4, -1.4], [9.6, 0.4], [6.6, 2.6], [2.6, 4], [-1.2, 3.2]], 1.2, 0.7) }); };
// its faces: d dark, w white, p cheek, m wine, t teeth, g the gold that shines in its eyes; the fifth column is the nose's
const FACES = {
  shut: ['.........', 'd..d.....', '.dd..n.dd', 'pp......p', '.....mm..'],
  open: ['ddd....dd', 'dgd...dgd', '.w....w..', 'pp...n..p', '....mm...', '....mm...'],
  glee: ['ddd....dd', 'dgd...dgd', 'pp...n..p', '...mttm..', '....mm...'],
  sing: ['d..d...dd', '.dd..n...', 'pp......p', '....mmm..', '....mmm..', '.....m...'],
  puff: ['.........', '.ddd.n.dd', 'ppp....pp', 'ppp.m..pp', 'ppp....p.'],
  woe: ['.dd....d.', 'd..d..dd.', 'pp...n..p', '....mm...', '...m..m..'],
};
const COL = { d: D, w: WH[6] ?? WH[5], p: PK[5], m: PK[1], t: WH[5], g: GD[6] ?? GD[5], n: PK[5] }, GREY = { d: D, w: MA[6], p: MA[4], m: D, t: MA[6], g: MA[3], n: MA[3] };
// p: h its middle over the floor; x; hd [turn, nod, tilt]; wg [near, far] each wing's lift; op how open; sw swept back; fc its face; pf cheeks puffed; veil 0..1 both wings before its face; stone; crack; half: it lies in two; cut: smears; lines
export const paint = (st, f, p) => {
  const c = clay(st), yaw = 30 + (p.by || 0), hd = p.hd || [0, 0, 0], T = frame3([p.x || 0, -(p.h ?? 14), 0], [yaw + hd[0], hd[1], hd[2]]), g = p.stone, SKN = g ? MA : SK, GL = g ? MA : GD, W9 = g ? MA : WH, op = p.op ?? 1, pf = p.pf || 0;
  const wing = (s, A, id) => { const a = A / 57.3, far = s < 0, u = [-Math.cos(a), -S(a), 0], v = [-S(a), Math.cos(a), 0], M = mul([0, 1, 2].map((i) => [u[i], v[i], i === 2 ? -1 : 0]), turn3([p.sw || 0])), dn = p.vee ? 0 : clamp((22 - A) / 40), B = frame3(T.p([(s < 0 ? -3.4 : -0.6) - dn * (s < 0 ? 1 : 5.6), 5 - (p.vee ? 5 : dn * (s < 0 ? 3 : 1.4)), s * 3]), [yaw * 0.6, hd[1] * 0.5, 0]), at = p.veil ? T.at.map((q, i) => q + [lerp(-2, 1, p.veil) + s * 1.3, 9.6, s < 0 ? 9 : 10.4][i]) : B.at, W = made(op), tv = ((hd[1] || 0) + s * -9) / 57.3, M2 = p.veil ? [0, 1, 2].map((i) => [[S(tv), -Math.cos(tv), 0][i], [Math.cos(tv) * -s, S(tv) * -s, 0][i], i === 2 ? -s : 0]) : M;
    c.body({ f: W.all, at, M: M2, mid: [9, 4, 0], r: 16, R: W9, d: far && !p.veil ? 0 : 1, lo: far ? 2 : 1, th: STUFF.matte, id, ramps: [GL], tone: ({ x, y, z }) => { let a1 = 9, a2 = 9, k = 0; W.F.forEach((q, i) => { const d = q(x, y, z); if (d < a1) { a2 = a1; a1 = d; k = i; } else if (d < a2) a2 = d; }); const tip = k > 2 ? Math.hypot(x - 6, y) > 9.4 - (k - 3) * 1.2 : y > 6; return a2 - a1 < 0.42 ? -3 : tip ? { R: GL, d: far ? 0 : 1 } : k & 1 ? -1 : 0; } });
    c.body({ f: W.cov, at, M: M2, mid: [4, 1, 0], r: 8, R: W9, d: far ? -1 : 1, lo: 1, th: STUFF.matte, id: id + 1, tone: ({ x, y }) => (y > 0.8 + S(x * 1.7) * 0.7 && y < 1.6 + S(x * 1.7) * 0.7 ? -2 : 0) }); };
  if (p.wg && p.wg[1] != null) wing(-1, p.wg[1], 2);
  if (p.wg && p.wg[0] != null && p.under) wing(1, p.wg[0], 17);
  // a red ribbon tied under the chin: the band, its knot, the two ends of it
  const RB = g ? MA : PH.blood; c.body({ f: join(0.3, egg([0.2, 5.2, 0], [3.8, 1.2, 4.2]), ball([2.6, 6.2, 2.8], 1.25), slab([[2, 6], [3, 6], [2.6, 10.4], [1, 9.6]], 0.5, 0.3), slab([[2.6, 6], [3.6, 6], [6, 9.4], [4.4, 9.8]], 0.5, 0.3)), at: T.at, M: T.M, mid: [1.4, 6.6, 1], r: 7, R: RB, d: 1, lo: 1, th: STUFF.matte, id: 12, tone: ({ x, y }) => (y > 7.2 && Math.abs(x - 3) < 0.4 ? -2 : 0) });
  // the head: round, wide in the cheeks, a small chin
  const side = p.half ? (x, y, z) => x * 0.2 + z - 0.4 + S(y * 1.3) * 0.7 : null, skull = join(0.9, egg([0, -0.4, 0], [5.8, 5.6, 5.7]), egg([1.6, 2.2, 0], [4 + pf, 3 + pf * 0.4, 4.6 + pf * 1.1]), ball([3.2, 4.2, 0], 1.6), ball([5.9, 1.1, 0], 0.95)), h = c.body({ f: skull, at: T.at, M: T.M, mid: [0.6, 0.6, 0], r: 8.4 + pf, R: SKN, d: 1, lo: 2, cap: g ? 9 : 6, th: STUFF.matte, id: 14, ramps: [PK] });
  // one face, a stamp: it holds from key to key
  if (!p.veil) { const F = FACES[p.fc || 'shut'], q = [], C = g ? GREY : COL; F.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') q.push([i - 5, j - 1, C[r[i]]]); }); c.dot(h, [5.4, -0.4, 0.3], q, 7); if (p.crack) c.dot(h, [5.4, -0.4, 0.3], [[-1, -5, D], [-1, -4, D], [-2, -3, D], [-1, -2, D], [-1, -1, D], [-2, 0, D], [-2, 1, D]], 7); }
  // the curls: big, gilt, three rows of them, and one that falls on the brow
  const Q = []; for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU + 0.35; Q.push(ball([-0.5 + Math.cos(a) * 4.7, -4.5 + (i & 1) * 0.9, S(a) * 5.1], 1.75)); } for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; Q.push(ball([-0.8 + Math.cos(a) * 2.4, -7 + (i & 1) * 0.4, S(a) * 2.6], 1.8)); } Q.push(ball([4, -4.9, 0.6], 1.5), ball([-5, -1.6, 2.8], 1.8), ball([-5.1, -1.6, -2.8], 1.8), ball([-4.8, 1.2, 1.6], 1.7), ball([-4.8, 1.2, -1.6], 1.7), ball([-2.4, -1.4, 5.2], 1.6), ball([-3.2, 1.4, 4.5], 1.5), ball([-2.4, -1.4, -5.2], 1.6));
  const hr = c.body({ f: join(0.5, ...Q), at: T.at, M: T.M, mid: [-1, -3.6, 0], r: 9.4, R: GL, d: 0, lo: 1, th: STUFF.metal, id: 15 });
  // each curl one round pattern, moved whole from key to key
  { const t = GL.length - 1, C = { a: GL[t], b: GL[t - 1], c: GL[t - 2], d: GL[Math.max(1, t - 4)], e: GL[Math.max(1, t - 5)] }, CU = ['.aab.', 'abbbc', 'abecd', 'bcccd', '.dde.']; for (const [x, y, z] of [[-5, 1.4, 2.6], [-5.6, -3.4, 2.6], [-2.6, 0.6, 5], [-2.8, -3.8, 4.8], [-3.6, -7.4, 1.8], [0.4, -8.4, 1.4], [1.4, -5.2, 4.6], [4, -6.4, 1.2]]) c.dot(hr, [x, y, z], CU.flatMap((r, j) => [...r].flatMap((q, i) => (q === '.' ? [] : [[i - 2, j - 2, C[q]]]))), 9, [15]); }
  if (p.wg && p.wg[0] != null && !p.under) wing(1, p.wg[0], 20);
  // broken off, on the floor
  if (p.off) for (const [x, y, deg, lie] of p.off) { const M = turn3([0, deg, 0]), W = made(0.3); c.body({ f: join(0.2, W.all, W.cov), at: [x, -y, 5], M: mul(M, turn3([0, 0, lie || 0])), mid: [7, 3, 0], r: 15, R: MA, d: 0, lo: 1, th: STUFF.stone, id: 28 + x, tone: ({ x: a, y: b, z }) => { let a1 = 9, a2 = 9; W.F.forEach((q) => { const d = q(a, b, z); if (d < a1) { a2 = a1; a1 = d; } else if (d < a2) a2 = d; }); return a2 - a1 < 0.4 ? -2 : 0; } }); }
  const { box: b } = c.bake(), ox = R(st.frame.ox), oy = R(st.frame.oy), W7 = HERO.smear;
  const after = p.cut || p.air || p.crumb ? (L) => {
    if (p.cut) for (const q of p.cut) crescent(st, q, q[6], W7)(L);
    if (p.air) for (const [x, y, n] of p.air) for (let i = 0; i < n; i++) if (!L.a(ox + x - i, oy - y)) L.px(ox + x - i, oy - y, W7[i < n * 0.4 ? W7.length - 1 : i < n * 0.75 ? W7.length - 2 : 1]);
    if (p.crumb) for (const [x, y, w, k] of p.crumb) for (let i = 0; i < w; i++) for (let j = 0; j < Math.max(1, w - 1); j++) L.px(ox + x + i, oy - 1 - y - j, MA[clamp(k + (j ? 1 : 0) - (i === w - 1 ? 2 : 0), 1, 7)]);
  } : undefined;
  return { after, lies: p.lies, body: p.body || [Math.max(-9 + (p.x || 0), b[0]), Math.max(b[1], -(p.h ?? 14) - 9), 18, Math.min(17, b[3])], keep: (q) => PK.includes(q) || q === GD[5] || q === GD[6] };
};
const WB = [[30, 1, 0], [50, 1, 10], [4, 0.95, 4], [-22, 0.9, -8]], beat = (i, o = {}) => { const [a, op, sw] = WB[i % 4]; return { h: 13 + [-0.4, 0.4, 0.8, 0][i % 4], wg: [a, a + 14 + clamp((22 - a) / 40) * 22], op, sw, ...o }; };
const up = (i, o = {}) => ({ h: 15 + (i & 1) * 0.4, wg: [58 + (i & 1) * 4, 80 + (i & 1) * 4], op: 1, sw: 0, hd: [0, -10, 0], fc: 'glee', ...o }), veil = (v, o = {}) => ({ h: 13, wg: [90, 90], op: 0.35, veil: v, fc: 'shut', ...o }), sag = (i, o = {}) => ({ h: 11.6 - i * 0.5, wg: [-34 - i * 3, 4 - i * 3], op: 0.85, hd: [0, 18 + i * 2, 5], fc: 'woe', ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [6, beat(i)]) },
  walk: { loop: true, keys: [0, 1, 2, 3].map((i) => [4, beat(i, { hd: [0, 9, 0] })]) },
  // the eyes open, and the wings go straight up over it
  rear: { tell: [1, 'glint', 22, [2, -30, 8, 8]], sfx: { 0: 'candle', 1: 'swing' }, keys: [[5, beat(1, { fc: 'open', h: 14 })], [8, up(0)], [8, up(1)], [7, up(0, { h: 15.6, hd: [0, -14, 0] })]] },
  swoop: { loop: true, sfx: {}, keys: [[4, { h: 12, wg: [6, 30], op: 0.5, sw: -10, hd: [0, 16, 0], fc: 'glee', air: [[-13, 15, 13], [-14, 9, 10]] }], [4, { h: 12, wg: [-4, 20], op: 0.45, sw: -12, hd: [0, 19, 0], fc: 'glee', air: [[-15, 16, 9], [-12, 8, 14]] }]] },
  // its cheeks fill, its wings are laid back flat; and then it sings, three notes
  sing: { tell: [1, 'glint', 34, [8, -18, 8, 8]], sfx: { 0: 'rise' }, ev: { 5: 'note', 7: 'note', 9: 'note' }, pt: { 5: [10, -11], 7: [10, -11], 9: [10, -11] }, keys: [[6, beat(3, { hd: [0, -8, 0], h: 13.6 })], ...[0, 1, 2, 3].map((i) => [8, { h: 14 + i * 0.4, vee: 1, wg: [50 + (i & 1) * 3, 122 - (i & 1) * 3], op: 0.8, hd: [0, -22 - i * 2, i & 1 ? 2 : -2], pf: 0.5 + i * 0.22, fc: 'puff' }]), ...[0, 1, 2].flatMap((i) => [[4, { h: 13, wg: [26, 50], op: 1, hd: [0, 6, i - 1], fc: 'sing' }], [i < 2 ? 5 : 14, { h: 13.4, wg: [12, 36], op: 0.9, hd: [0, -2, 1 - i], fc: 'sing' }]])] },
  spent: { loop: true, sfx: {}, keys: [[8, sag(0)], [8, sag(1)], [8, sag(2)], [8, sag(1)]] },
  guard: { sfx: { 0: 'swing' }, keys: [[4, veil(0.5)], [14, veil(1)], [14, veil(1, { h: 12.6 })], [4, beat(1)]] },
  jolt: { sfx: {}, keys: [[4, veil(1, { x: -2, hd: [0, -8, -8], h: 13.6 })], [5, veil(1, { x: -1, hd: [0, 3, 4] })], [4, beat(1)]] },
  hurt: { sfx: {}, keys: [[4, { h: 14, x: -2, wg: [-24, 74], op: 0.9, sw: 8, hd: [14, -24, 16], fc: 'woe' }], [7, beat(2, { hd: [-6, 8, -6], fc: 'woe' })]] },
  // the colour goes out of it on the air; it drops, and lies cracked with a wing broken off
  death: { sfx: { 1: 'grind', 2: 'slam' }, keys: [[4, { h: 14, x: -1, wg: [-20, 80], op: 0.9, hd: [16, -28, 20], fc: 'woe' }], [9, { h: 13, wg: [-50, -30], op: 0.6, hd: [6, -8, 24], fc: 'woe', stone: 1 }],
    [5, { lies: 1, h: 6.4, wg: [null, 28], op: 0.8, hd: [6, -8, 30], fc: 'woe', stone: 1, crack: 1, off: [[9, 5, -24, 30]], crumb: [[-15, 4, 2, 5], [13, 8, 2, 5], [18, 3, 3, 4]] }], [40, { lies: 1, h: 6, wg: [null, 24], op: 0.8, hd: [6, -10, 36], fc: 'shut', stone: 1, crack: 1, off: [[11, 4, -14, 36]], crumb: [[-16, 0, 3, 4], [-20, 0, 2, 5], [24, 0, 2, 4], [28, 0, 1, 5]] }]] },
};
// a gilt note: its head, its stem, and the flag that waves
const at0 = (n, j) => { const st = stage({ w: 8, h: 8, n: 4 }, { name: n, j }); return { st, o: st.P([0, -40]) }; };
const note = (i) => { const { st, o } = at0('note', i), L = st.frame.img, X = Math.round(o[0]), Y = Math.round(o[1]), PIC = [['...aa....', '...abb...', '...a.bb..', '...a..b..', '...a.b...', '.bba.....', 'baac.....', 'bacc.....', '.cc......'], ['...aa....', '...abbb..', '...a..bb.', '...a...b.', '...a.....', '.bba.....', 'baac.....', 'bacc.....', '.cc......'], ['...aab...', '...a.bb..', '...a..b..', '...a.bb..', '...a.....', '.bba.....', 'baac.....', 'bacc.....', '.cc......'], ['...aa....', '...abbb..', '...a...b.', '...a..b..', '...a.....', '.bba.....', 'baac.....', 'bacc.....', '.cc......']][i], C = { a: GD[GD.length - 1], b: GD[GD.length - 3], c: GD[GD.length - 5] }; PIC.forEach((r, j) => { for (let x = 0; x < r.length; x++) if (C[r[x]]) L.px(X - 4 + x, Y - 4 + j, C[r[x]]); }); L.outline(INK); return { img: L, ox: X, oy: Y }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { note: [0, 1, 2, 3].map(note) } });
