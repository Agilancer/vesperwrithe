// The Vault Spider, remade: a fat plum-dark spider with a death's head on its back, orange eyes and long pale fangs, that lives on one
// thread out of the vault. Clips whose names end in H are on the thread, head down, its back to us; the others are afoot.
import { clay, egg, ball, bar, join, STUFF, PAL, INK, bakeTable, S, TAU, lerp, clamp, frame3, limb, stride, at3, turn3, go, mul } from '../small/_small.mjs';
const B = PAL.FOES_BEASTS, SP = B.spider, SI = B.silk, EY = PAL.FOES_ELEMENTS.hellfire, BO = PAL.FOES_DEAD.bone;
export const K = { w: 9, h: 22, back: -90, low: 14 };
// the death's head, dot by dot: 0 dark, 1 to 3 silk
const MARK = ['.23332.', '2333332', '3003003', '3003003', '.33133.', '.21212.'];
const DOWN = [[0, 0, -1], [1, 0, 0], [0, -1, 0]];
const REST = [25, 14, 0, -8], TIPS = [[14, 15], [4.6, 20], [-5, 19.4], [-15.6, 15]];
// p: x; h the thorax's height; hang; sw how far round its thread it leans (deg); tw turned on the thread; nod, lean, yaw; ab the abdomen's lift; bg its size; f(i, s) -> a foot [x, up, z] afoot, or a tip [down, out, toward us] on the thread; jw fangs 0..1; lit the eyes; l1 l2 the legs' bones; dead
export const paint = (st, f, p) => {
  const c = clay(st), hang = !!p.hang, yaw = hang ? 0 : p.yaw ?? 26, h = p.h ?? (hang ? 9 : 10), Y = at3(yaw, p.x || 0), MY = turn3([yaw]), at = [p.x || 0, -h, 0], M = hang ? mul(turn3([p.tw || 0, p.sw || 0, 0]), DOWN) : turn3([yaw, p.nod || 0, p.lean ?? 6]), P = (v) => go(M, v, at), lit = p.lit ?? 1, bg = p.bg || 1;
  const leg = (i, s) => { const A = P([3.4 - i * 1.7, 0.2, s * 2.6]), id = (s < 0 ? 1 : 24) + i; let T, n, L = [p.l1 ?? 11, p.l2 ?? 17];
    if (hang) { const v = (p.f && p.f(i, s)) || TIPS[i]; T = P([v[0], v[2] ?? 1.6, s * v[1]]); n = go(M, [v[0] > 0 ? -0.5 : v[0] < -8 ? 0.6 : -0.2, -0.7, s * (p.out ?? 0.9)]); L = [p.l1 ?? 10, p.l2 ?? 12.4]; }
    else { const v = (p.f && p.f(i, s)) || [REST[i], 0]; T = Y([v[0] + (s < 0 ? [-6, -6, -4, -12][i] : 0), v[1] - 0.6, s * (v[2] ?? 8)]); n = go(MY, [i < 2 ? (p.out ?? [0.4, 0.8][i]) : -0.3, p.bend ?? -1, s * 0.3]); }
    limb(c, A, T, L, n, [1.5, 1.15, 0.5], { R: SP, d: hang ? (i & 1 ? 0 : 1) : s < 0 ? -1 : i & 1 ? 0 : 1, lo: 1, th: STUFF.matte, id, grow: 1 }); };
  const order = [1, 2, 0, 3];
  if (!hang) { for (const i of order) if (i !== 2 || p.dead) leg(i, -1); } else for (const s of [-1, 1]) for (const i of order) leg(i, s);
  // the abdomen, and what is on it
  const aM = mul(M, turn3([0, hang ? 0 : p.ab ?? 12, 0])), aP = P([-3, -0.6, 0]), q = (v) => go(aM, v, aP), b = c.body({ f: join(1.2, egg([-7.4 * bg, -1.6 * bg, 0], [7.4 * bg, 7 * bg, 7.2 * bg]), ball([-14 * bg, -0.4, 0], 1.2)), at: aP, M: aM, mid: [-7.4 * bg, -1.6 * bg, 0], r: 9 * bg, R: SP, th: STUFF.wet, id: 12, d: 0, lo: 1, tone: ({ x, y, z }) => (Math.abs(((x + 40) % 3.6) - 1.8) < 0.3 && y > -2 ? -1 : 0) });
  { const m = hang ? [-7.6 * bg, -8.4 * bg, 0] : p.yaw > 90 ? [-9.4 * bg, -1.6 * bg, -7 * bg] : [-4.8 * bg, -3 * bg, 6.6 * bg], D = []; MARK.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') D.push([x - 3, y - 3, ch === '0' ? SP[0] : SI[+ch]]); })); c.dot(b, m, D, 9); }
  // the thorax, the eyes, the fangs
  const tb = c.body({ f: join(1, egg([1, 0, 0], [5, 3.6, 4.2]), egg([4.4, 0.4, 0], [2.6, 2.6, 2.8])), at, M, mid: [2, 0, 0], r: 6.8, R: SP, th: STUFF.wet, id: 14, d: 1, lo: 1, tone: ({ x }) => (x > 2.4 && x < 3 ? -2 : 0) });
  for (const s of [-1, 1]) { const o = (p.jw || 0), a = [5.6, 1.6, s * 1.5], e = hang ? [9.4 + o, 0.6, s * (1.1 + o * 1.6)] : [7.4 + o * 1.6, 5.4 - o * 1.4, s * (1 + o)]; c.body({ f: join(0.4, bar(a, [(a[0] + e[0]) / 2 + 0.4, (a[1] + e[1]) / 2, (a[2] + e[2]) / 2 + s * 0.4], 1.3, 1.1), bar([(a[0] + e[0]) / 2 + 0.4, (a[1] + e[1]) / 2, (a[2] + e[2]) / 2 + s * 0.4], e, 1, 0.35)), at, M, mid: [6.6, 2.4, s], r: 5, R: BO, d: s < 0 && !hang ? -1 : 0, th: STUFF.matte, id: 15 + (s > 0), tone: ({ x, y }) => (hang ? x < 6.6 : y < 2.4) ? { c: SP[3] } : 0 }); }
  const col = p.dead || lit <= 0 ? [SP[0], SP[0]] : lit > 1 ? [EY[5], EY[4]] : [EY[4], EY[3]];
  if (hang) for (const s of [-1, 1]) c.dot(tb, [5, -2, s * 1.6], [[0, 0, col[0]], [s, -1, col[1]], [-s, 0, SP[0]]], 3);
  else { c.dot(tb, [5.4, -1.8, 1.9], [[0, 0, col[0]], [-1, -1, col[1]], [0, -1, SP[0]]], 6); c.dot(tb, [6.6, -0.6, 0.4], [[0, 0, col[0]]], 6); }
  if (!hang) for (const i of order) leg(i, 1);
  const { box: bx } = c.bake(); return { lies: p.lies, body: p.body || (hang ? [-11, Math.max(bx[1], -26), 22, Math.min(26, -Math.max(bx[1], -26))] : [Math.max(-15, bx[0]), Math.max(bx[1], -24), 30, Math.min(24, bx[3])]), keep: (k) => k === EY[5] || k === EY[4] || k === EY[3] };
};
const H = (o = {}) => ({ hang: 1, ...o }), tips = (g) => (i, s) => { const [a, b, z] = TIPS[i], v = g(i, s); return [a * (v[0] ?? 1) + (v[2] || 0), b * (v[1] ?? 1), z ?? v[3]]; };
const reel = (k) => H({ h: 9.6, f: tips((i, s) => { const up = (i + (s > 0 ? 1 : 0) + k) & 1; return [i === 3 ? 1.1 : 0.94, i > 1 ? (up ? 0.6 : 0.9) : 0.86, i > 1 ? (up ? -5 : 2) : 0]; }) });
const bunch = (o = {}) => H({ h: 10.4, f: (i, s) => [[8, 2, -3, -9][i], [6, 9.4, 10, 8][i], -4], ...o });
const gait = (t, R = 6, L = 5) => (i, s) => { const q = stride(t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5 + i * 0.05, R, L, 0.55); return [REST[i] + q[0], q[1]]; };
const sh = (dx, k = 1, y = 0) => (i) => [REST[i] * k + dx, y];
const TABLE = {
  idleH: { loop: true, keys: [[12, H()], [12, H({ h: 9.5, f: tips((i) => [1, i > 1 ? 0.95 : 1.03, i === 3 ? -1 : 0]), jw: 0.3 })], [12, H({ h: 9, f: tips((i, s) => [1, 1, s > 0 && i === 0 ? -3 : 0]) })]] },
  dropH: { loop: true, sfx: { 0: 'tick' }, keys: [[4, H({ h: 9, lit: 2, jw: 1, f: tips((i) => [i < 2 ? 0.3 : 1.2, 0.86, -5]) })], [4, H({ h: 9, lit: 2, jw: 0.7, f: tips((i) => [i < 2 ? 0.4 : 1.2, 0.8, -6]) })]] },
  // it gathers itself on the thread, and shuts on him with everything it has
  biteH: { tell: [0, 'glint', 12, [-4, -6, 8, 8]], hit: { 3: [-10, -16, 20, 20] }, sfx: { 3: 'bite' }, keys: [[6, bunch({ h: 13, lit: 2, jw: 0.6 })], [6, bunch({ h: 14.6, lit: 2, jw: 1 })], [4, H({ h: 7, lit: 2, jw: 1, f: tips((i) => [i < 2 ? 1.1 : 0.8, i < 2 ? 0.7 : 0.9, 3]) })], [4, H({ h: 4.4, lit: 2, jw: 0, f: (i) => [[13, 9, 1, -10][i], [4, 9, 14, 13][i], [5, 5, 3, 1][i]] })], [8, H({ h: 6, jw: 0.3, f: (i) => [[14, 9, 0, -11][i], [7, 12, 16, 13][i], [4, 4, 3, 1][i]] })], [6, H({ h: 9 })]] },
  climbH: { loop: true, keys: [[4, reel(0)], [4, reel(1)]] },
  // legs drawn in, it is hauled back on its thread, turning; then it comes down and through like the bob of a clock
  swayH: { tell: [1, 'heavy', 34, [-4, -4, 10, 8]], sfx: { 0: 'tick', 2: 'tick', 4: 'tick' }, keys: [[6, bunch({ lit: 1 })], ...[0, 1, 2, 3].map((i) => [9, bunch({ h: 10.4 + (i & 1) * 0.6, lit: 2, jw: 0.4 + i * 0.2, tw: (i & 1 ? 10 : -10), sw: -6 - i * 3 })])] },
  swingH: { loop: true, hit: { 0: [-11, -15, 22, 17], 1: [-11, -15, 22, 17] }, keys: [[5, H({ h: 9, sw: 14, lit: 2, jw: 1, f: (i, s) => [[14, 10, -1, -11][i], s > 0 ? [7, 10, 12, 10][i] : [15, 19, 18, 13][i], [5, 4, 2, 1][i]] })], [5, H({ h: 9, sw: 18, lit: 2, jw: 0.7, f: (i, s) => [[15, 9, -2, -11][i], s > 0 ? [8, 11, 12, 10][i] : [14, 18, 17, 13][i], [5, 4, 2, 1][i]] })]] },
  hurtH: { keys: [[4, H({ h: 10.6, tw: 24, sw: -12, lit: 0.5, jw: 1, f: tips((i, s) => [0.7, 0.8, s * 3, -5]) })], [6, H({ h: 9.4, tw: -12, f: tips((i) => [0.9, 0.9, 0]) })]] },
  fall: { loop: true, keys: [[4, H({ h: 11, tw: 30, sw: 40, jw: 1, f: tips((i, s) => [0.7, 0.7, s * 4, -7]) })], [4, H({ h: 11, tw: 60, sw: 70, jw: 0.6, f: tips((i, s) => [0.8, 0.6, s * -4, -7]) })]] },
  idle: { loop: true, keys: [[12, {}], [10, { h: 10.8, ab: 14, jw: 0.4 }], [12, { h: 10.4, ab: 13, f: (i, s) => (i === 0 && s > 0 ? [19, -7] : [REST[i], 0]) }]] },
  walk: { loop: true, speed: 1.1, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, { h: 10.6 + (i % 3 === 1 ? 0.7 : 0), ab: 11 + (i % 3) * 1.4, f: gait(i / 6) }]) },
  bite: { tell: [0, 'glint', 10, [8, -20, 8, 8]], hit: { 2: [0, -14, 22, 14] }, sfx: { 2: 'bite' }, keys: [[6, { x: -2, h: 12, nod: -20, jw: 1, lit: 2, f: (i, s) => (i === 0 ? [14, -20, s * 6] : [REST[i] * 1.05, 0]) }], [5, { x: -3, h: 11, nod: -26, jw: 1, lit: 2, f: (i, s) => (i === 0 ? [11, -23, s * 7] : [REST[i] * 1.08, 0]) }], [4, { x: 3, h: 8, nod: 16, jw: 0, lit: 2, ab: 20, f: (i, s) => (i === 0 ? [27, -2] : [REST[i] + 1, 0]) }], [8, { x: 2, h: 8.6, nod: 10, jw: 0.2, ab: 18, f: (i, s) => (i === 0 ? [26, 0] : [REST[i] + 1, 0]) }]] },
  // it turns the death's head on him, legs folded in behind it
  guard: { sfx: { 0: 'tick' }, keys: [[4, { h: 8, ab: 40, nod: 8 }], [14, { h: 5, yaw: 206, x: -2, ab: 26, bg: 1.14, nod: 6, f: (i, s) => [[13, 10, 6, -2][i], -1, s * (s > 0 ? 7 : 9)] }], [14, { h: 4.6, yaw: 206, x: -2, ab: 28, bg: 1.16, nod: 6, f: (i, s) => [[13, 10, 6, -2][i], -1, s * (s > 0 ? 7 : 9)] }], [4, { h: 8, ab: 34 }]] },
  jolt: { sfx: {}, keys: [[4, { h: 5, yaw: 206, x: -4, ab: 34, bg: 1.1, nod: 2, f: (i, s) => [[13, 10, 6, -2][i], -1, s * 8] }], [5, { h: 4.8, yaw: 206, x: -3, ab: 26, bg: 1.15, nod: 6, f: (i, s) => [[13, 10, 6, -2][i], -1, s * 8] }], [4, { h: 8, ab: 34 }]] },
  hurt: { keys: [[4, { x: -2, h: 12.6, nod: -24, jw: 1, lit: 0.5, f: (i, s) => (i < 2 ? [REST[i] * 0.8, -12 + i * 6 - s * 2] : [REST[i] * 0.94, 0]) }], [6, { h: 9, nod: 6, jw: 0.4 }]] },
  jump: { keys: [[4, { h: 7, f: sh(0, 1.1) }], [6, { h: 14, nod: -18, f: sh(-3, 0.72) }], [6, { h: 13, nod: 6, f: (i) => [REST[i], [-7, -3, -3, -5][i]] }]] },
  land: { sfx: { 0: 'tick' }, keys: [[4, { h: 6.6, nod: 4, f: sh(0, 1.14) }], [6, { h: 9.6 }]] },
  // over on its back, and the legs come in one after another
  death: { sfx: { 0: 'squelch', 2: 'thud' }, keys: [[4, { h: 13, nod: -40, lean: 0, jw: 1, lit: 2, f: (i, s) => [REST[i] * 0.8, i < 2 ? -14 : -3] }], [5, { h: 13, nod: -100, lean: 0, jw: 1, ab: -20, bend: -0.2, f: (i) => [[14, 17, 4, -7][i], [-28, -15, -4, -3][i]] }], [5, { lies: 1, h: 6.4, nod: -174, lean: -8, dead: 1, jw: 0.5, ab: -8, bend: -0.6, l1: 9, l2: 13, f: (i, s) => [[-15, -8, 6, 14][i], [-15, -22, -22, -15][i]] }], [6, { lies: 1, h: 6, nod: -178, lean: -8, dead: 1, jw: 0.3, ab: -8, bend: -0.4, l1: 9, l2: 12, f: (i, s) => [[-8, -4, 3, 7][i], [-15, -19, -19, -16][i], s * 4] }], [40, { lies: 1, h: 6, nod: -178, lean: -8, dead: 1, jw: 0.2, ab: -8, bend: -0.3, l1: 9, l2: 12, f: (i, s) => [[-5, -2, 1, 4][i], [-13, -17, -17, -14][i], s * 2.4] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
