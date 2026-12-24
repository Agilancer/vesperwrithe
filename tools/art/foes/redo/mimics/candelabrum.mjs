// The Walking Candelabrum, remade: a church candlestick of cold black iron that has got up on its three clawed feet and walks. A brass mask is
// cast in the middle of its stem, two arms of scrolled iron stand out from the head of it, and the three candles burn.
import { clay, egg, ball, bar, box, ring, rope, lathe3, join, cut, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, clamp, frame3, at3, turn3, go, mul, limb, stride } from '../small/_small.mjs';
import { swoosh } from '../small/_dead.mjs';
const { ENV: E, PHOBOS: P } = PAL, IR = E.iron, BR = E.bronze, WX = E.wax, FL = E.flame, K0 = P.black[0], AS = P.ash, HOT = FL.slice(1, 5);
export const K = { w: 8, h: 58, back: -90 };
const HUB = 15, YAW = 16, SETS = [[9, 0, 4], [1, 0, -8], [-9, 0, 3]];
// p: x; hub [x, height]; lean the stem; bend the head of it on the stem, side; q1 q2 the front and back arm turned; feet three of [x, up, z]; rig: the legs go with the stem as they stand
//    slip, round: the front arm let down the stem so far and swung so far toward the eye, its candle before the mask; fl how the flames trail; lit [front, middle, back] 0 out .. 1 .. 2 flaring; i the flicker; face [turn, nod] the mask; ey 0 dull; smoke; roll [x ...] candles on the floor
export const paint = (st, f, p) => {
  const c = clay(st), Y = at3(YAW, p.x || 0), MY = turn3([YAW]), hub = p.hub || [0, HUB], T = frame3(Y([hub[0], -hub[1], 0]), [YAW, p.lean || 0, p.side || 0]), N = T.on([0, p.bend || 0, 0], [0, -13, 0]), H = N.on([0, p.nod || 0, 0], [0, -16.6, 0]), RM = [IR, BR, WX], lit = p.lit || [1, 1, 1], I = p.i || 0;
  const metal = { R: IR, lo: 1, th: STUFF.metal, ramps: RM };
  // three cabriole legs to three claws
  const feet = p.feet || SETS;
  for (const [k, F0] of [[1, feet[1]], [2, feet[2]], [0, feet[0]]]) {
    const far = k === 1, g = T.p([SETS[k][0] * 0.2, 0.4, SETS[k][2] * 0.3]), B = p.rig ? T.p([F0[0], HUB - 1.6 - F0[1], F0[2]]) : Y([F0[0], -F0[1] - 1.6, F0[2]]), out = p.rig ? go(T.M, [Math.sign(F0[0]) || 0.3, -0.9, F0[2] * 0.12]) : go(MY, [Math.sign(SETS[k][0]) * (k === 1 ? 0.2 : 1), -0.9, SETS[k][2] * 0.12]);
    const side = p.rig ? [B[0] - g[0], B[1] - g[1], B[2] - g[2]] : 0, bow = (a, b) => g.map((v, i) => v + (B[i] - v) * (side ? (a + b) / 2 : i === 1 ? b : a) + (side ? 0 : out[i] * S(Math.PI * b) * 1.7)), L4 = [g, bow(0.34, 0.03), bow(0.72, 0.2), bow(0.94, 0.52), bow(0.98, 0.8), B], q = { B };
    c.body({ ...metal, f: rope(L4, [1.75, 1.6, 1.4, 1.25, 1.05, 0.95]), at: [0, 0, 0], mid: g.map((v, i) => (v + B[i]) / 2), r: 13, d: far ? -2 : 0, id: far ? 5 : 30 + k, k: 1 });
    c.body({ ...metal, f: join(0.5, ball([0, 0, 0], 1.7), ...[-1, 0, 1].map((s) => bar([0.4, 0, s * 0.8], [3, 1.2, s * 2], 1, 0.55)), bar([-0.4, 0, 0], [-2, 1.2, 0], 0.9, 0.5)), at: q.B, M: p.rig ? T.M : turn3([YAW + (SETS[k][0] < 0 ? 150 : 0), F0[3] || 0]), mid: [0.6, 0.4, 0], r: 4.6, d: far ? -2 : 0, id: far ? 5 : 30 + k });
  }
  // the foot of the stem, its collars and rings
  c.body({ ...metal, f: join(0.3, lathe3([[-6.4, 1.2], [-4.6, 1.5], [-2.4, 2.5], [0.4, 2.9], [2.2, 2.2], [3.2, 0.8]]), lathe3([[-14, 1.2], [-6, 1.3]]), lathe3([[-8.4, 2.2], [-7.2, 2.2]])), at: T.at, M: T.M, mid: [0, -5, 0], r: 11, id: 12 });
  // the mask in the brass knop: a brow, a broad nose, a snarl; its eyes take the candlelight
  const fc = p.face || [0, 0], FM = mul(N.M, turn3([48 + fc[0], fc[1], 0]));
  const m = c.body({ f: cut(0.3, join(0.5, egg([0, 0, 0], [4.9, 6, 4.9]), bar([3.7, -2.4, -2.4], [3.7, -2.4, 2.4], 1.1), bar([4.4, -1.8, 0], [5.5, 0.7, 0], 0.7, 1.05), bar([3.7, 4.4, 0], [4.2, 4.2, 0], 1.3)), egg([6.4, 2.9, 0], [0.6, 0.4, 1.9])), at: N.at, M: FM, mid: [0.8, 0, 0], r: 8, R: BR, d: 1, lo: 1, th: STUFF.metal, id: 14, ramps: RM, tone: ({ x, z }) => (Math.abs(z) > 4.2 || x < -1 ? -1 : 0) });
  { const D = BR[1], G = BR[2], hot = p.ey === 0 ? K0 : FL[4]; c.dot(m, [4.6, 0, 0], [[-4, -2, D], [-3, -2, D], [-2, -2, D], [-1, -2, G], [0, -2, G], [1, -2, D], [2, -2, D], [3, -2, D], [-3, -1, K0], [-2, -1, K0], [-3, 0, K0], [-2, 0, hot], [1, -1, K0], [2, -1, K0], [1, 0, hot], [2, 0, K0], [-1, 1, BR[6]], [0, 1, G], [0, 0, BR[5]], [-1, 0, BR[6]], [-3, 3, K0], [-2, 3, K0], [-1, 3, K0], [0, 3, K0], [1, 3, K0], [2, 3, K0], [-1, 4, K0], [0, 4, K0]], 9, [14]); }
  c.body({ ...metal, f: join(0.2, lathe3([[-7.4, 1.5], [-6.6, 2.8], [-5.4, 2.8], [-5, 1.5]]), lathe3([[5, 1.5], [5.4, 2.6], [6.4, 2.6], [7, 1.5]]), lathe3([[-12.4, 1.3], [-7, 1.4]]), lathe3([[-16.6, 1.6], [-14.6, 2.8], [-12.6, 2.4], [-11.6, 1.2]])), at: N.at, M: N.M, mid: [0, -5, 0], r: 13, id: 12 });
  // the arms, their scrolls, their pans, their candles
  const cup = (F, x, y, n, id, d = 0) => {
    c.body({ f: lathe3([[y - 1.2, 3.6], [y, 3.3], [y + 1.4, 1.3]]), at: F.at, M: F.M, mid: [0, y, 0], r: 0.1, id, ...{} , R: BR, th: STUFF.metal, ramps: RM, d, mid: [0, y, 0], r: 4.2, ...(x ? { f: (a, b, e) => lathe3([[y - 1.2, 3.6], [y, 3.3], [y + 1.4, 1.3]])(a - x, b, e), mid: [x, y, 0] } : {}) });
    const L = lit[n] ?? 1, h = p.ch ?? 8; if (p.bare) return;
    c.body({ f: join(0.4, bar([x, y - 1.6, 0], [x, y - h, 0], 1.75, 1.6), bar([x + 1.6, y - 2, 0.8], [x + 1.5, y - 4.6 + n, 0.8], 0.75, 0.6)), at: F.at, M: F.M, mid: [x, y - h / 2, 0], r: h / 2 + 2.4, R: WX, d: d < 0 ? -1 : 0, lo: 1, th: STUFF.matte, id: id + 1, ramps: RM });
    const tip = F.p([x, y - h - 1, 0]), k = L > 1 ? 1.35 : L; if (L <= 0) { c.body({ f: bar([0, 0, 0], [0, -1.6, 0], 0.5), at: tip, M: MY, mid: [0, -0.8, 0], r: 1.8, R: IR, d: -2, id: id + 2, ghost: true }); return; }
    const w = S(I * 1.9 + n * 2.1) * 0.7 + (p.fl || 0), hgt = (7.4 + S(I * 2.3 + n) * 0.8) * k * (p.fs || 1);
    c.body({ f: join(0.9, ball([0, -1.6 * k, 0], 1.6 * k), bar([0, -1.8 * k, 0], [w * 0.5, -hgt * 0.6, 0], 1.45 * k, 0.95 * k), bar([w * 0.5, -hgt * 0.6, 0], [w * 1.3, -hgt, 0], 0.9 * k, 0.15)), at: tip, M: MY, mid: [w * 0.5, -hgt / 2, 0], r: hgt / 2 + 3 + Math.abs(w), R: HOT, id: id + 2, ghost: true, ao: 0, shade: 0, tone: ({ x, y }) => { const t = -y / hgt, e = Math.abs(x - w * t) / (1.6 * k); return { c: HOT[t < 0.3 && e < 0.6 ? 3 : t < 0.5 ? 2 : t < 0.74 ? 1 : 0] }; } });
  };
  cup(H, 0, 0.4, 1, 40);
  for (const s of [-1, 1]) { const A = H.on([(s > 0 && p.round) || 0, (s > 0 ? p.q1 : p.q2) || 0, 0], [0, 0.6 + ((s > 0 && p.slip) || 0), 0]), id = s > 0 ? 50 : 44; c.body({ ...metal, f: join(0.4, rope([[0, 1.4, 0], [s * 3.4, 3, 0], [s * 7.4, 2.2, 0], [s * 10.2, -0.6, 0], [s * 10.6, -4.6, 0]], [1.5, 1.4, 1.35, 1.25, 1.1]), ring([s * 5.4, 5.6, 0], 2, 0.62, [0, 0, 90])), at: A.at, M: A.M, mid: [s * 6, 1, 0], r: 8.8, id }); cup(A, s * 10.6, -5.4, s > 0 ? 0 : 2, id + 1); }
  if (p.smoke) for (const [x, y, r] of p.smoke) c.body({ f: join(0.6, ball([0, 0, 0], r), ball([r, -r * 0.8, 0], r * 0.7)), at: Y([x, -y, 6]), mid: [0, 0, 0], r: r * 2.2, R: AS, d: -1, id: 80, ghost: true, ao: 0, shade: 0 });
  if (p.roll) p.roll.forEach((x, i) => c.body({ f: bar([-3, 0, 0], [3, 0, 0], 1.6, 1.5), at: Y([x, -1.8, 12 - i * 5]), M: turn3([YAW + [-14, 62, 20][i]]), mid: [0, 0, 0], r: 5, R: WX, d: 0, lo: 1, id: 84 + i, ramps: RM }));
  if (p.cut) { const [x, y, r, a, b, q] = p.cut; swoosh(c, [x, y, 14], r, a, b, q, [FL[5], HOT[3], HOT[2]]); }
  const { box: q } = c.bake(), x = p.x || 0; return { lies: p.lies, body: p.body || [Math.max(-10 + x, q[0]), Math.max(q[1], -60), 20, Math.min(60, q[3])], keep: (v) => HOT.includes(v) };
};
const st0 = (o = {}) => o, shift = (o) => SETS.map((s, i) => [s[0] + (o[i]?.[0] || 0), o[i]?.[1] || 0, s[2], o[i]?.[2] || 0]);
const walk3 = (i, n) => SETS.map((s, k) => { const q = stride(i / n + [0, 1 / 3, 2 / 3][k], 6.67, 4.6, 2 / 3); return [s[0] + q[0], -q[1], s[2], 0]; });
const low = (i, o = {}) => st0({ hub: [-7, 14.4 + (i & 1) * 0.6], lean: 68, bend: 10, nod: 6 + (i & 1) * 3, face: [0, -30], feet: shift([[-4 - (i & 1) * 5, (i & 1) * 2.4], [-7], [-10]]), fl: -0.6, fs: 0.7, lit: [2, 2, 2], i, ...o });
const run = (i) => st0({ body: [-16, -30, 32, 30], hub: [-5, 14.6 + [0, 1.4, 0.4, 1.2][i]], lean: 70 + [0, 3, 0, -2][i], bend: 8, nod: 6, face: [0, -30], feet: [[[6, 0], [0, 3], [-6, 0], [1, 5]][i], [[-3, 4], [6, 1], [1, 0], [-7, 1]][i], [[-14, 1], [-7, 5], [0, 1], [-9, 0]][i]].map((v, k) => [v[0], v[1], SETS[k][2]]), fl: -3, fs: 0.62, lit: [2, 2, 2], i: i * 1.7 });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const s = S((i / 8) * TAU); return [5, st0({ lean: s * 1.6, bend: -s * 2.4, q1: s * 3, q2: -s * 3, face: [s * 5, 0], fl: -s * 0.8, i })]; }) },
  walk: { loop: true, speed: 0.5, sfx: { 1: 'step', 6: 'step' }, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const s = S((i / 8) * TAU * 2); return [5, st0({ hub: [0, HUB - 0.4 + s * 0.5], lean: 5 + S((i / 8) * TAU) * 3, side: S((i / 8) * TAU) * 3, bend: -3, q1: s * 3, q2: s * 3, feet: walk3(i, 8), fl: -1.8, i })]; }) },
  // it rears, its flames lying back, and whips forward; they fly off it
  fling: { tell: [1, 'glint', 0, [-14, -72, 8, 8]], sfx: { 0: 'creak', 2: 'swing', 4: 'tick' }, ev: { 3: 'fling' }, pt: { 3: [10, -54] }, keys: [[6, { lean: -8, bend: -8, fl: 1, face: [0, -8], i: 1, hub: [-1, 14.4] }], [12, { hub: [-3, 14], lean: -18, bend: -16, nod: -6, q1: -14, q2: -8, face: [0, -20], fl: -2.4, lit: [2, 2, 2], i: 2 }], [3, { hub: [-1, 14.6], lean: 4, bend: -14, nod: -10, fl: -4, lit: [2, 2, 2], i: 3 }], [3, { hub: [3, 14], lean: 24, bend: 20, nod: 8, q1: 10, q2: 6, lit: [0, 0, 0], face: [0, 10], feet: shift([[2], [0], [0, 2, 20]]), i: 4 }], [12, { hub: [2, 13.8], lean: 20, bend: 16, nod: 6, lit: [0, 0, 0], face: [0, 12], smoke: [[23, 50, 1.4], [30, 42, 1.1]], i: 5 }], [6, { lean: 6, bend: 4, lit: [0.55, 0.55, 0.55], i: 6 }]] },
  // it goes down till its three candles stand out before it like a fork, and rakes the floor with a claw; then it runs with them
  lower: { tell: [1, 'heavy', 36, [30, -34, 12, 12]], sfx: { 0: 'creak', 1: 'grind', 3: 'grind' }, keys: [[7, { hub: [-3, 14.4], lean: 26, bend: 12, face: [0, -10], feet: shift([[-1], [-3], [-6]]), i: 1 }], ...[0, 1, 2, 3].map((i) => [9, low(i)]), [4, low(0, { hub: [-10, 13.6], lean: 66, fl: 1.6, feet: shift([[-3], [-8], [-12]]) })]] },
  charge: { loop: true, sfx: { 0: 'clank', 2: 'clank' }, hit: { 0: [16, -34, 26, 26], 1: [16, -34, 26, 26], 2: [16, -34, 26, 26], 3: [16, -34, 26, 26] }, keys: [0, 1, 2, 3].map((i) => [4, run(i)]) },
  spent: { sfx: { 0: 'grind', 2: 'hiss' }, keys: [[5, { hub: [-8, 13], lean: 58, bend: 14, nod: 8, face: [0, -20], feet: [[8, 0, 4], [2, 0, -8], [-13, 0, 3]], fl: 5, lit: [1, 1, 1], i: 1 }], [6, { hub: [-4, 13.4], lean: 44, bend: 34, nod: 16, face: [0, 6], feet: [[9, 0, 4], [3, 0, -8], [-12, 0, 3]], lit: [0.5, 0.4, 0.5], fl: 1, i: 2 }], ...[0, 1, 2].map((i) => [11, { hub: [-3, 13.4 - (i & 1) * 0.5], lean: 38, bend: 40, nod: 18, q1: 8, q2: -6, face: [0, 14 + (i & 1) * 3], ey: 0, feet: [[9, 0, 4], [3, 0, -8], [-11, 0, 3]], lit: [0, 0, 0], smoke: [[26, 26 + i * 5, 1.6 - i * 0.3], [17, 32 + i * 6, 1.3 - i * 0.2], [32, 18 + i * 7, 1.1]], i }]), [7, { hub: [-1, 14.4], lean: 16, bend: 14, lit: [0.5, 0.6, 0.5], i: 3 }], [6, { lean: 4, lit: [0.8, 0.9, 0.8], i: 4 }]] },
  // both arms brought round before the mask, one over the other
  guard: { sfx: { 0: 'clank' }, keys: [[4, { hub: [-1, 13.6], lean: 2, bend: 2, q1: 8, slip: 9, round: 30, q2: -8, face: [0, 4], i: 1 }], ...[0, 1].map((i) => [14, { hub: [-3, 11.6 - i * 0.4], lean: -6, bend: 4 + i, nod: 0, q1: 0, slip: 21, round: 46, q2: -16, face: [0, 8], fl: 0.6, i: i * 2 }]), [4, { hub: [-1, 13.6], lean: 2, bend: 2, q1: 8, slip: 9, round: 30, q2: -8, face: [0, 4], i: 3 }]] },
  jolt: { sfx: {}, keys: [[4, { x: -3, hub: [-4, 11.6], lean: -18, bend: 0, nod: 0, q1: 10, slip: 20, round: 34, q2: -8, face: [0, 0], fl: 3, i: 1 }], [5, { x: -2, hub: [-3, 11.6], lean: -10, bend: 4, nod: 0, q1: -4, slip: 21, round: 50, q2: -20, face: [0, 6], fl: -2, i: 2 }], [4, { hub: [-1, 13.6], lean: 2, bend: 2, q1: 8, slip: 9, round: 30, q2: -8, i: 3 }]] },
  hurt: { keys: [[3, { x: -2, hub: [-3, 14.4], lean: -22, bend: -12, nod: -8, q1: -18, q2: 14, face: [8, -10], fl: 4, lit: [0.6, 0.6, 0.6], i: 1, feet: shift([[2, 3], [0], [-2]]) }], [6, { x: -1, lean: 10, bend: 12, q1: 10, q2: -8, face: [0, 10], fl: -2.6, i: 3 }]] },
  jump: { keys: [[6, { hub: [-1, 11], lean: 10, bend: 6, fl: 1, i: 1 }], [8, { hub: [0, 17], lean: 4, bend: -4, feet: shift([[-2, 3], [-1, 2], [3, 4]]), fl: -0.6, i: 2 }], [8, { hub: [0, 17], lean: -4, bend: 4, feet: shift([[1, 4], [0, 3], [-1, 5]]), lit: [1.4, 1.4, 1.4], i: 3 }]] },
  land: { sfx: { 0: 'clank' }, keys: [[4, { hub: [0, 11], lean: 8, bend: 8, q1: 8, q2: -8, face: [0, 8], i: 1 }], [6, { hub: [0, 13.6], lean: 4, i: 2 }]] },
  // it goes over backward, all of one piece, and its candles roll away
  death: { sfx: { 0: 'creak', 2: 'clang', 3: 'clank' }, keys: [[6, { hub: [-3, 14.4], lean: -26, bend: -8, nod: -6, q1: -16, q2: 12, face: [0, -14], lit: [2, 1, 2], fl: 5, feet: shift([[2, 5, -20], [0, 1], [-1]]), i: 1 }], [5, { hub: [-7, 13], lean: -58, bend: -4, rig: 1, face: [0, -10], lit: [0.6, 0.6, 0.6], fl: 6, i: 2 }], [5, { lies: 1, hub: [-2, 6.4], lean: -84, rig: 1, face: [0, 0], ey: 0, bare: 1, roll: [-42, -30, -21], i: 3 }], [5, { lies: 1, hub: [-2, 6.8], lean: -80, bend: -6, rig: 1, q1: 6, q2: -6, ey: 0, bare: 1, roll: [-45, -31, -18], i: 3 }], [34, { lies: 1, hub: [-2, 6], lean: -86, bend: -2, rig: 1, q1: 4, q2: -4, ey: 0, bare: 1, roll: [-47, -32, -16], i: 3 }]] },
};
// a flame in the air, and the flame on the floor where it lands
const flame = (i) => {
  const s = stage({ w: 8, h: 8, n: 10 }, { name: 'flame', j: i }), [x, y] = s.P([0, -30]).map(Math.round), L = s.frame.img, low = i > 3, tongues = low ? [[-6, 6 + S(i * 2) * 1.6], [0, 11 + S(i * 2.7) * 2], [6, 7 + S(i * 1.9 + 2) * 1.8]] : [[0, 12]];
  if (low && i === 9) tongues.forEach((t) => { t[1] *= 0.55; });
  for (const [cx, h] of tongues) for (let v = 0; v < h; v++) { const t = v / h, r = (low ? 3 : 3.3) * (t < 0.24 ? 0.72 + t * 1.2 : Math.pow(1 - (t - 0.24) / 0.76, 0.85)), m = S(i * 1.7 + t * 3 + cx) * 1.1 * t; for (let u = -5; u <= 5; u++) { const e = Math.abs(u - m) / Math.max(0.5, r); if (e > 1) continue; L.px(x + cx + u, y + (low ? 7 : 5) - v, HOT[t < 0.4 && e < 0.6 ? 3 : t < 0.62 && e < 0.86 ? 2 : t < 0.84 ? 1 : 0]); } }
  L.outline(INK); return { img: L, ox: x, oy: y };
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { flame: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(flame) } });
