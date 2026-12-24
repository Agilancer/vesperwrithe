// The Thornling, remade: a spider no longer than a hand, hatched out of the Vaultweaver's silk. Legs like bright needles, dark at the
// joints and pale at the points; a silver head with one row of ember eyes and two hooked fangs; and a fat rose-red body set with thorns.
import { INK, clay, egg, ball, bar, rope, join, joint, STUFF, PAL, bakeTable, S, TAU, lerp, stride, at3, turn3, go, mul, stage } from '../small/_small.mjs';
const G = PAL.FOES_GARRISON, B = PAL.FOES_BEASTS, ST = G.steel, RO = G.rose, TU = B.tusk, EM = B.ember;
export const K = { w: 7, h: 11, back: -90 };
const REST = [17.8, 13.8, -11.4, -16.4], L1 = [10.6, 10, 9, 9.6], L2 = [14, 13, 13, 14];
// p: h how high the body is; nod; ab the red body's lift; bg its size; f(i, s) -> [x, up, z] a foot; jw the fangs 0..1; lit 0 1 2; ball 0..1 shut up in its own legs; dead
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 24, h = p.h ?? 7.6, Y = at3(yaw, p.x || 0), MY = turn3([yaw]), at = Y([0, -h, 0]), M = turn3([yaw, p.nod || 0, p.lean ?? 4]), P = (v) => go(M, v, at), lit = p.lit ?? 1, bg = (p.bg || 1) * 0.92;
  const leg = (i, s) => { const A = P([[2.6, 1.4, 0, -1.4][i], [-2.4, -2, -1.8, -1.8][i], s * [1.8, 2, 0.2, 0][i]]), v = (p.f && p.f(i, s)) || [REST[i], 0], T = Y([v[0] + (s < 0 ? [2.6, 2.6, 0.6, 0.6][i] : 0), -(v[1] || 0) - 0.5, s * (v[2] ?? [3.4, 5, 5, 3.4][i])]), n = go(MY, p.dead ? [i < 2 ? -0.9 : 0.9, -0.6, s * 0.3] : [p.out ?? [1, 0.8, -0.3, -0.5][i], p.bend ?? (i > 1 ? -1.5 : -1), s * (i > 1 ? 0 : 0.3)]), q = joint(A, T, L1[i], L2[i], n), id = (s > 0 ? 30 : 4) + i, far = s < 0;
    const t = (a, b) => a.map((w, k) => (w + b[k]) / 2), m1 = t(A, q.J), m2 = t(q.J, q.B);
    c.body({ f: bar(A, q.J, 0.95, 0.85), at: [0, 0, 0], mid: m1, r: L1[i] / 2 + 2, R: ST, d: far ? -2 : 0, lo: far ? 1 : 2, id, th: STUFF.metal, ghost: true });
    c.body({ f: bar(q.J, q.B, 0.9, 0.42), at: [0, 0, 0], mid: m2, r: L2[i] / 2 + 2, R: ST, d: 0, id, th: STUFF.metal, ghost: true, tone: ({ x, y, z }) => { const u = Math.hypot(x - q.J[0], y - q.J[1], z - q.J[2]) / L2[i]; return u > 0.84 ? { c: far ? ST[2] : TU[3] } : u < 0.12 ? { c: ST[far ? 1 : 2] } : { c: far ? ST[1] : ST[u > 0.45 && u < 0.58 ? 4 : 6] }; } }); };
  if (!p.dead) for (const i of [2, 1, 3, 0]) leg(i, -1);
  // the red body, and its thorns
  const aM = mul(M, turn3([0, p.ab ?? 14, 0])), aP = P([-1.6, -0.4, 0]), b = c.body({ f: join(1.4, egg([-5 * bg, -1 * bg, 0], [5 * bg, 4.6 * bg, 5 * bg]), ball([-9.4 * bg, 0.4, 0], 1.1)), at: aP, M: aM, mid: [-5.4 * bg, -1 * bg, 0], r: 7.4 * bg, R: RO, d: 0, lo: 0, th: STUFF.wet, id: 12, tone: ({ x, y, z }) => (Math.abs(((x + 40) % 3.2) - 1.6) < 0.32 && y > -1 ? -1 : 0) });
  for (const [x, y, z, l] of [[-2.4, -4.6, 1.6, 1.7], [-5.8, -5.4, 0.6, 2.2], [-9, -3.4, 1, 1.9], [-6, -2, 4.6, 1.2]].map((q) => [q[0], q[1], q[2], q[3] * (p.th || 1)])) { const n = [x + 5, y + 1, z], u = Math.hypot(...n), A = [x * bg, y * bg, z * bg], T = [A[0] + (n[0] / u) * l - 1.2, A[1] + (n[1] / u) * l, A[2] + (n[2] / u) * l]; c.body({ f: bar(A, T, 1.15, 0.2), at: aP, M: aM, mid: A.map((v, k) => (v + T[k]) / 2), r: l / 2 + 1.6, R: TU, d: z < 0 ? 1 : 2, lo: 1, th: STUFF.matte, id: 13, ghost: true, tone: ({ x: q, y: w, z: e }) => (Math.hypot(q - A[0], w - A[1], e - A[2]) < 1.6 ? { c: TU[1] } : { c: TU[3] }) }); }
  // the head
  const hM = mul(M, turn3([0, p.hn || 0, 0])), hP = P([1, 0.2, 0]), hb = c.body({ f: join(1, egg([1.4, 0, 0], [3, 2.6, 2.8]), egg([6, 0.2, 0], [3.5, 3, 3.2])), at: hP, M: hM, mid: [2.8, 0.2, 0], r: 6, R: ST, d: 2, lo: 3, th: STUFF.metal, id: 14, tone: ({ x, y }) => (x > 2.4 && x < 3.1 ? -3 : x > 3 ? { c: y > 1.9 ? ST[4] : ST[6] } : 0) });
  const jw = p.jw || 0; for (const s of [-1, 1]) { const a = [7.6, 1.8, s * 1.4], m = [8.6 + jw, 3.6 - jw * 0.4, s * (1.5 + jw)], e = [8 + jw * 2.4, 6 - jw * 1.2, s * (1.1 + jw)]; c.body({ f: join(0.2, bar(a, m, 0.9, 0.8), bar(m, e, 0.75, 0.25)), at: hP, M: hM, mid: m, r: 4, R: TU, d: s < 0 ? 0 : 1, lo: 1, th: STUFF.matte, id: 15 + (s > 0 ? 1 : 0), ghost: true }); }
  const e = p.dead || !lit ? [ST[1], ST[1]] : lit > 1 ? [EM[5], EM[5]] : [EM[5], EM[4]]; c.dot(hb, [7, -0.4, 2.4], [[0, 0, e[0]], [2, 0, e[0]], [0, 1, e[1]], [2, 1, e[1]], [-1, 0, ST[0]], [1, 0, ST[0]], [-1, 1, ST[0]], [1, 1, ST[0]], [-1, -1, ST[0]], [0, -1, ST[0]], [1, -1, ST[0]], [2, -1, ST[0]]], 9, [14]);
  if (p.dead) for (const i of [2, 1, 3, 0]) leg(i, -1);
  for (const i of [2, 1, 3, 0]) leg(i, 1);
  const { box: bx } = c.bake(); return { lies: p.lies, body: p.body || [Math.max(-13, bx[0]), Math.max(bx[1], -15), 26, Math.min(15, bx[3])], keep: (v) => v === EM[5] || v === EM[4] || v === TU[3] || v === ST[6] };
};
const gait = (t, R = 3.4, L = 3) => (i, s) => { const q = stride(t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5, R, L, 0.55); return [REST[i] + q[0], q[1]]; };
const put = (xs, up = 0, zs) => (i, s) => [xs[i], Array.isArray(up) ? up[i] : up, zs ? s * zs[i] * s : undefined];
const TABLE = {
  idle: { loop: true, keys: [[14, { ab: 2 }], [8, { h: 7.2, ab: 4 }], [14, { h: 7, ab: 6, jw: 0.3 }], [8, { h: 7.4, ab: 4, f: (i, s) => [REST[i] + (i === 0 && s > 0 ? 1.4 : 0), i === 0 && s > 0 ? 3 : 0] }]] },
  walk: { loop: true, speed: 0.914, keys: Array.from({ length: 8 }, (_, i) => [2, { h: 7.6 + (i % 4 === 1 ? 0.8 : i % 4 === 3 ? -0.3 : 0), ab: 3 + S((i / 4) * TAU) * 2, f: gait(i / 8, 4.4, 3.4) }]) },
  // it sinks between its knees, and jumps with its fangs before it
  coil: { sfx: { 0: 'tick' }, keys: [[6, { h: 5, nod: -4, ab: 14, f: put([17.4, 13.4, -10.4, -15]) }], [9, { h: 3.8, nod: -10, ab: 18, jw: 0.7, lit: 2, f: put([17, 13, -10, -14.6]) }]] },
  leap: { loop: false, sfx: { 0: 'squeal' }, hit: { 0: [-6, -12, 15, 12], 1: [-6, -12, 15, 12], 2: [-6, -12, 15, 12] }, keys: [[8, { h: 6.8, nod: -16, ab: 4, jw: 1, lit: 2, f: put([18, 14, -12.4, -17], [8, 5, 0, 0]) }], [8, { h: 7, nod: -2, ab: 2, jw: 1, lit: 2, f: put([18, 13.4, -14.4, -19], [6, 2, 3, 5]) }], [8, { h: 6.6, nod: 12, ab: 6, jw: 1, lit: 2, f: put([17, 13, -11.4, -16], [0, 0, 4, 8]) }]] },
  // it goes up on its hind legs with its belly to him, and blows a thorn at his knees
  spit: { tell: [1, 'glint', 34, [10, -26, 8, 8]], ev: { 4: 'thorn' }, pt: { 4: [12, -9] }, sfx: { 0: 'tick', 1: 'creak' }, keys: [[5, { h: 8.4, nod: -22, ab: 10, f: put([13, 8.4, -7.4, -12], [8, 0, 0, 0]) }], ...[0, 1, 2].map((i) => [i === 2 ? 14 : 10, { h: 10.4 + i * 0.4, nod: -50 - i * 3, ab: 30, bg: 1.06 + i * 0.08, jw: 0.5 + i * 0.25, lit: 2, f: (k, s) => [[10 + (i & 1) * (s > 0 ? 1.6 : -1), 12.6 - (i & 1) * (s > 0 ? 1 : -1), -5, -11][k], [19 - (i & 1) * 2 + (s > 0 ? 0 : 3), 13 + (i & 1) * 2, 0, 0][k]] }]), [5, { x: -3, h: 5.4, nod: 16, ab: -8, bg: 0.78, jw: 1, lit: 2, f: put([24, 19.4, -8.4, -13]) }], [12, { x: -1, h: 6.2, nod: 4, ab: 6, bg: 0.9, jw: 0.6, f: put([19, 14.4, -9.4, -14]) }], [5, { h: 7.2, ab: 12 }]] },
  // every leg folded over its head: a ball of thorns
  guard: { sfx: { 0: 'tick' }, keys: [[4, { h: 6, nod: 14, ab: 24, f: put([16.6, 12.6, -8.4, -13]) }], [14, { h: 4.8, nod: 30, ab: 66, bg: 1.16, th: 1.5, lit: 0, f: put([14.6, 10.6, -7, -11]) }], [14, { h: 4.6, nod: 32, ab: 68, bg: 1.16, th: 1.5, lit: 0, f: put([14.4, 10.4, -7, -11]) }], [4, { h: 6, nod: 14, ab: 24, f: put([16.6, 12.6, -8.4, -13]) }]] },
  jolt: { sfx: {}, keys: [[4, { x: -3, h: 4.6, nod: 22, ab: 74, bg: 1.16, th: 1.5, lit: 0, f: put([12, 8.6, -8, -12]) }], [5, { x: -1, h: 4.6, nod: 34, ab: 66, bg: 1.16, th: 1.5, lit: 0, f: put([12.6, 9, -7, -11]) }], [3, { h: 6, nod: 14, ab: 24, f: put([16.6, 12.6, -8.4, -13]) }]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[4, { x: -2, h: 10, nod: -34, ab: 10, jw: 1, lit: 0, f: put([12, 7.4, -9.4, -14], [15, 6, 0, 0]) }], [5, { x: -1, h: 6, nod: 6, ab: 10, f: put([18, 14, -10.4, -15]) }]] },
  // over on its back, and its legs draw in
  death: { sfx: { 0: 'squeal', 1: 'knock' }, keys: [[4, { x: -2, h: 11, nod: -60, ab: 6, jw: 1, lit: 0, f: put([6, 1.4, -7.4, -12], [20, 12, 3, 5]) }], [5, { dead: 1, x: -2, h: 7, nod: 172, ab: -6, yaw: 24, lean: 0, jw: 1, bend: 0.2, out: 0, f: put([-12, -5, 6, 13], [14, 16, 16, 13]) }], [6, { dead: 1, lies: 1, x: -2, h: 6.6, nod: 180, ab: -8, lean: 0, jw: 0.6, out: 0, bend: -1, f: put([-10, -4, 4, 9], [11, 13, 13, 11]) }], [40, { dead: 1, lies: 1, x: -2, h: 6.4, nod: 182, ab: -8, lean: 0, jw: 0.3, out: 0, bend: -1, f: put([-5, -1.6, 1, 4], [11, 12, 12, 11]) }]] },
};
// a thorn, end on to where it goes
const thorn = [0, 1].map((j) => { const s = stage({ w: 10, h: 8, n: 2 }, { name: 'thorn', j }), L = s.frame.img, [x, y] = s.P([0, -20]).map(Math.round); for (let u = -5; u <= 4; u++) for (let v = -1; v <= 1; v++) { if (Math.abs(v) > (u < -2 ? 1 : u < 1 ? 1 : 0)) continue; L.px(x + u, y + v, u > 2 ? 0xffffff & TU[3] : v < 0 ? TU[3] : v > 0 ? TU[1] : u < -3 ? RO[j ? 4 : 3] : TU[2]); } L.outline(INK); return { img: L, ox: x, oy: y }; });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { thorn } });
