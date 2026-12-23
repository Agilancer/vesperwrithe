// The Shardling, remade: a hedgehog that has lived so long under the cold stars that its quills have turned to ice. A round pale back stuck all
// over with violet and white shards, a small blue face with one bright eye and a wet black nose, and four short legs that never stop.
import { stage, clay, egg, ball, bar, join, STUFF, PAL, INK, bakeTable, S, TAU, lerp, turn3, go, mul, at3, stride } from '../small/_small.mjs';
import { hair, rnd } from '../small/_dog.mjs';
import { crys, C1 } from '../small/_ice.mjs';
const { FOES_ELEMENTS: FE, FOES_BEASTS: BE, ENV: E } = PAL, WO = FE.wolf, SN = FE.snow, CR = FE.crys, GO = E.gold, WH = SN[5] ?? SN[4], K0 = INK, G5 = GO[5];
export const K = { w: 8, h: 14, back: -90 };
const COAT = [0.06, 0.22, 0.42, 0.66, 0.9], ICE = [0.1, 0.28, 0.48, 0.68, 0.86];
// the quills, row by row over the back: [how far round from the tail (0) to the brow (180), how far down the side, length]
const Q = []; for (const [n, z, l, o] of [[6, -8, 9.4, 4], [5, -38, 8.4, 16], [5, 34, 7.6, 14]]) for (let i = 0; i < n; i++) Q.push([o + 2 + (i / (n - 1)) * (136 - o * 2), z, l * (0.86 + rnd(i, z) * 0.3)]);
// p: x, h, nod; br how far the quills stand up; ln their length; ball: rolled up, and roll how far round (deg); sq squashed; hd [turn, nod], hx how far the head is out; f(i, s) the feet; ey; dead
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 24, B = !!p.ball, h = p.h ?? 9, Y = at3(yaw, p.x || 0), MY = turn3([yaw]), sq = p.sq || 0, at = Y([0, -h, 0]), M = turn3([yaw, B ? p.roll || 0 : p.nod || 0, p.lean || 0]), P = (v) => go(M, v, at), br = p.br ?? 0.46, ln = p.ln || 1;
  const R = B ? [6.4 * (1 + sq * 0.24), 6.4 * (1 - sq * 0.3), 6.2] : [8.4 + sq * 1.2, 6.4 - sq * 1.6, 6.2];
  const leg = (i, s) => { if (B) return; const v = (p.f && p.f(i, s)) || [i ? -4.6 : 5, 0], T = Y([v[0] + (s < 0 ? 1.6 : 0), -(v[1] || 0) - 0.9, s * 3.6]), A = P([i ? -4.4 : 4.4, 2.6, s * 3.4]); c.body({ f: join(0.4, bar(A, T, 1.9, 1.25), bar(T, go(MY, [1.9, 0.2, 0], T), 1.25, 0.9)), at: [0, 0, 0], mid: T.map((q, k) => (q + A[k]) / 2), r: 7, R: WO, d: s < 0 ? -2 : 1, lo: s < 0 ? 0 : 1, th: COAT, id: (s < 0 ? 2 : 20) + i, ao: s < 0 ? undefined : 0 }); };
  leg(1, -1); leg(0, -1);
  // the back
  const bk = c.body({ f: B ? egg([0, 0, 0], R) : join(1.6, egg([0, 0, 0], R), egg([4.6, 1.2, 0], [4.6, 4.8, 5])), at, M, mid: [1, 0, 0], r: 11, R: WO, th: COAT, d: 0, lo: 0, id: 10, tone: ({ x, y, ny }) => (!B && y > 1.8 ? hair(-x + y, x, 3.4, 1.2, 0.26) : ny < -0.3 ? 1 : 0) });
  // the head: out in front, or tucked away
  if (!B && !p.tuck) { const hd = p.hd || [0, 0], hM = mul(M, turn3([hd[0], hd[1] - (p.nod || 0) * 0.6, p.hr || 0])), hP = P([7.4 + (p.hx || 0), 1.2, 0]);
    const b = c.body({ f: join(1, egg([0, 0, 0], [4, 3.6, 3.6]), bar([2.4, 0.9, 0], [7.2, 1.9, 0], 2.1, 1.1)), at: hP, M: hM, mid: [2.4, 0.4, 0], r: 8.4, R: WO, d: 1, lo: 1, th: COAT, id: 14, tone: ({ x, y }) => (x > 1.6 ? 1 : hair(-x + y * 0.5, y, 3, 1.1, 0.26)) });
    for (const s of [-1, 1]) c.body({ f: egg([0, 0, 0], [1.2, 1.7, 0.8]), at: go(hM, [-1.4, -3, s * 2.4], hP), M: hM, mid: [0, 0, 0], r: 2.6, R: WO, d: s < 0 ? -1 : 1, lo: 1, th: COAT, id: 15 + s });
    c.body({ f: ball([7.6, 1.2, 0], 1.35), at: hP, M: hM, mid: [7.6, 1.2, 0], r: 2, R: BE.sting, d: 0, lo: 0, th: STUFF.wet, id: 17 });
    c.dot(b, [1.9, -0.7, 2.4], p.ey === 0 ? [[-1, 0, K0], [0, 0, K0], [1, 0, K0]] : [[0, 0, K0], [1, 0, G5], [0, 1, K0], [1, 1, K0]], 6, [14]);
    if (p.jw) c.dot(b, [4.4, 2.6, 1], [[-1, 0, BE.petal[1]], [0, 0, BE.petal[3]], [1, 0, BE.petal[3]]], 6, [14]); }
  // the quills
  const quill = (a, z, l, i) => { const am = p.aim ? lerp(66, 2, a / 136) / 57.3 : 0, t = (p.aim ? lerp(74, 172, a / 136) : a) / 57.3, n0 = [-C1(t) * C1(z / 57.3), -S(t) * C1(z / 57.3), S(z / 57.3)], A = [n0[0] * R[0] * 0.86, n0[1] * R[1] * 0.86, n0[2] * R[2] * 0.86], lay = B ? 0 : (1 - br) * (a > 110 ? 1.5 : a > 80 ? 1.1 : 0.8), fl = B ? Math.max(0.3, 1 - Math.max(0, sq) * 0.36) : 1, d = p.aim ? [C1(am), -S(am), n0[2] * 0.5] : [n0[0] - lay * 0.9, (n0[1] + lay * 0.25) * fl, n0[2] * 0.8], m = Math.hypot(...d), g = l * ln * (B ? 0.78 : 0.66 + br * 0.5), T = A.map((v, k) => v + (d[k] / m) * g), dark = i % 2 === 1;
    c.body({ f: crys(A, T, 1.6, 0.1, 4, { w: 1.9, t: 0.3, rot: i }), at, M, mid: A.map((v, k) => (v + T[k]) / 2), r: g / 2 + 2, R: dark ? CR : SN, ramps: [CR, SN], th: ICE, d: n0[2] < -0.2 ? -1 : dark ? 1 : 0, lo: dark ? 1 : 2, id: 30 + (i % 5), ghost: true, tone: ({ x, y, z: w }) => (Math.hypot(x - T[0], y - T[1], w - T[2]) < 1.6 ? { c: dark ? CR[5] : WH } : 0) }); };
  if (B) { let i = 0; for (let a = 0; a < 360; a += 45) quill(a, -24, i & 1 ? 8.6 : 10, i++); for (const [a, z] of [[70, 40], [190, 46], [310, 40]]) quill(a, z, 4.6, i++); if (p.eg) c.dot(bk, [5, -1, 4], [[-1, -1, K0], [0, -1, K0], [1, 0, K0], [-1, 0, G5], [0, 0, G5]], 12, [10]); } else [...Q].sort((a, b) => a[1] - b[1]).forEach(([a, z, l], i) => quill(a * (p.fan ?? 1) + (p.to || 0), z, l, i));
  leg(1, 1); leg(0, 1);
  const { box: b } = c.bake(), x = p.x || 0; return { lies: p.lies, body: p.body || [Math.max(b[0] + 1, x - 11), Math.max(b[1] + 2, -20), 22, Math.min(20, b[3] - 2)], keep: (v) => v === G5 || v === WH || v === CR[5] };
};
const gait = (t) => (i, s) => { const q = stride(t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5, 4.4, 2.2, 0.55); return [(i ? -4.6 : 5) + q[0], q[1]]; };
const curled = (o = {}) => ({ ball: 1, h: 8.4, ...o });
const TABLE = {
  idle: { loop: true, keys: [[16, {}], [6, { h: 8.8, hd: [0, 5], br: 0.5 }], [14, { h: 8.6, br: 0.56, hd: [0, 9], hx: 0.5 }], [6, { h: 8.8, hd: [6, -6], br: 0.52 }]] },
  walk: { loop: true, speed: 0.9, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, { h: 9 + (i % 3 === 1 ? 0.6 : 0), f: gait(i / 6), hd: [0, S((i / 3) * TAU) * 5], br: 0.46 + (i % 3 === 1 ? 0.08 : 0) }]) },
  jump: { keys: [[6, { h: 7.4, br: 0.6, hd: [0, 6] }], [6, curled({ h: 9 })], [6, curled({ h: 9, roll: 24 })]] },
  land: { sfx: { 0: 'knock' }, keys: [[4, curled({ h: 7, sq: 0.6, roll: 20 })], [6, { h: 7.8, br: 0.5 }]] },
  // it rolls itself up, and comes; and where it stops it opens, and lets its quills go up and out
  curl: { sfx: { 0: 'tick' }, keys: [[8, { h: 7.6, br: 0.6, nod: 12, hd: [0, 40], hx: -1.6 }], [11, curled({ h: 7.6, sq: 0.3 })]] },
  roll: { loop: true, hit: { 0: [-8, -16, 16, 16], 1: [-8, -16, 16, 16], 2: [-8, -16, 16, 16], 3: [-8, -16, 16, 16] }, keys: [0, 1, 2, 3].map((i) => [3, curled({ roll: 10 + i * 30, ln: 1 + (i & 1) * 0.06 })]) },
  uncurl: { keys: [[6, curled({ h: 7.6, sq: 0.3, roll: 10 })], [6, { h: 7.6, br: 0.6, nod: 10, hd: [0, 30], hx: -1 }]] },
  attack: { tell: [1, 'glint', 14, [-4, -34, 8, 8]], ev: { 2: 'spines' }, pt: { 2: [-1, -18] }, sfx: { 0: 'creak', 2: 'shot' }, keys: [[11, { h: 7.4, br: 0.75, ln: 1.05, hd: [0, 14] }], [22, { h: 6.6, br: 1.1, ln: 1.3, hd: [0, 20], hx: -1, ey: 0, sq: 0.2 }], [4, { h: 10, br: 1, ln: 0.5, hd: [0, -14], hx: 1, jw: 1 }], [16, { h: 8.6, br: 0.7, ln: 0.62, hd: [0, 4] }], [8, { h: 8.8, br: 0.4, ln: 0.85 }]] },
  // new: curled up small and flat, quivering; then it goes up like a ball off a wall, and comes down where he was
  bounce: { tell: [1, 'heavy', 36, [-6, -30, 12, 12]], sfx: { 0: 'tick', 1: 'creak', 4: 'jump' }, keys: [[6, curled({ h: 7.4, sq: 0.4 })], [12, curled({ h: 5.6, sq: 1.2, ln: 0.95, roll: 0, eg: 1 })], [12, curled({ h: 5.2, sq: 1.5, ln: 1, roll: 2, eg: 1 })], [12, curled({ h: 4.9, sq: 1.7, ln: 1.05, roll: -2, eg: 1 })], [3, curled({ h: 10, sq: -0.9, ln: 1.1, roll: 10 })]] },
  drop: { loop: true, hit: { 0: [-9, -18, 18, 18], 1: [-9, -18, 18, 18], 2: [-9, -18, 18, 18], 3: [-9, -18, 18, 18] }, keys: [0, 1, 2, 3].map((i) => [3, curled({ h: 9, roll: 20 + i * 30, ln: 1.2 })]) },
  splat: { sfx: { 0: 'knock' }, keys: [[4, curled({ h: 5.2, sq: 1.7, ln: 1, roll: 10 })], [6, curled({ h: 8.4, sq: -0.3, roll: 16 })], [8, { h: 7.4, sq: 0.4, br: 0.7, hd: [10, 20], hr: 16, ey: 0 }], [16, { h: 8.2, br: 0.4, hd: [-8, 14], hr: -14, ey: 0 }], [6, { h: 8.8 }]] },
  // its nose goes under, and every quill it has goes up at him
  guard: { sfx: { 0: 'tick' }, keys: [[4, { h: 7.4, br: 0.7, nod: 8, hd: [0, 26], hx: -1, to: 12 }], [14, { h: 5, sq: 0.8, tuck: 1, br: 1.1, aim: 1, ln: 1.16 }], [14, { h: 4.8, sq: 0.9, tuck: 1, br: 1.1, aim: 1, ln: 1.22 }], [4, { h: 7.4, br: 0.7, nod: 8, hd: [0, 26], hx: -1, to: 12 }]] },
  jolt: { sfx: {}, keys: [[4, { x: -3, h: 4.6, sq: 1, tuck: 1, br: 0.7, aim: 1, ln: 0.96 }], [5, { x: -1, h: 5, sq: 0.8, tuck: 1, br: 1.2, aim: 1, ln: 1.2 }], [3, { h: 7.4, br: 0.7, hd: [0, 26], hx: -1, to: 12 }]] },
  hurt: { sfx: { 0: 'squeal' }, keys: [[3, { x: -2, h: 10, nod: -22, br: 1, ln: 1.1, hd: [0, -16], ey: 0, jw: 1, f: (i, s) => (i ? [-5, 0] : [6 + s, 4]) }], [6, { x: -1, h: 7.6, nod: 4, br: 0.4, hd: [0, 18], ey: 0 }]] },
  // over on its back; the cold goes out of it, and its quills lie down
  death: { sfx: { 0: 'squeal', 1: 'glint', 2: 'knock' }, keys: [[5, { x: -2, h: 11, nod: -40, br: 1, hd: [0, -20], ey: 0, jw: 1, f: (i, s) => (i ? [-5, 1] : [4 + s, 9]) }], [6, { x: -4, h: 9, nod: -110, br: 0.8, hd: [0, -10], ey: 0, jw: 1, f: (i, s) => (i ? [4 + s, 6] : [-10, 14 + s * 2]) }], [6, { x: -2, h: 6.8, lies: 1, nod: -14, lean: -40, br: 0.8, ln: 0.95, hd: [0, 6], ey: 0, jw: 1, f: (i, s) => (i ? [-3 + s * 2, 1] : [8 + s * 1.4, 2]) }], [40, { x: -2, h: 5.8, lies: 1, nod: -4, lean: -58, br: 0.55, ln: 0.9, hd: [0, 10], ey: 0, f: (i, s) => (i ? [-2 + s * 2, 0.4] : [8.6 + s * 1.4, 0.8]) }]] },
};
// a quill in flight, laid along its way: eight ways round
const spine = Array.from({ length: 16 }, (_, i) => { const s = stage({ w: 16, h: 16, n: 2 }, { name: 'spine', j: i }), c = clay(s), g = (i / 16) * TAU, X = C1(g), Y = S(g), v = i & 1; c.body({ f: crys([-X * 5, -Y * 5, 0], [X * 6, Y * 6, 0], 0.6, 0.1, 4, { w: 1.7, t: 0.35 }), at: [0, -20, 0], mid: [0, 0, 0], r: 8, R: CR, ramps: [CR, SN], th: ICE, d: 1, lo: 2, id: 1, tone: ({ x, y }) => (x * X + y * Y > 2.4 ? { c: WH } : 0) }); c.bake(); const L = s.frame.img, o = s.P([0, -20]).map(Math.round); L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { spine } });
