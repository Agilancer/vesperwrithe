// The Chest Mimic, remade: asleep it is an oak chest like any other, square to the room, its lock towards whoever is greedy (and once in a while something looks out
// of the keyhole). Awake, the four feet of it are paws, the rim of it is teeth, and what lies in it is not gold but a tongue, and two eyes up under the lid.
import { INK, stage, clay, egg, ball, bar, box, rope, join, cut, both, STUFF, PAL, bakeTable, casts, S, TAU, lerp, clamp, frame3, limb, turn3, go, at3, stride } from '../small/_small.mjs';
import { streaks } from '../small/_dead.mjs';
const { ENV, FOES_BEASTS: F, FOES_DEAD: FD, HERO } = PAL, WD = ENV.wood, IR = ENV.iron, BO = F.tusk, PK = F.pink, FL = FD.marrow, AU = ENV.gold, EY = ENV.flame, SM = [HERO.smear[3], HERO.smear[2], HERO.smear[1]], RM = [WD, IR, PK, AU, F.tusk];
export const K = { w: 11, h: 18, back: -90, canvas: { w: 250, h: 110, ox: 100 } };
const DX = 8, WZ = 13, HB = 10.4;                                                // half its depth, half its width, how high the box of it
const iron = (v, d = 0) => IR[clamp((v > 0.82 ? 5 : v > 0.56 ? 4 : v > 0.32 ? 3 : 2) + d, 1, 5)];
const oak = (x, y, z, v, d = 0) => { const n = S(z * 0.9 + Math.floor(y / 2.7) * 2.3) + S(z * 0.37 + x * 0.6 + Math.floor(y / 2.7) * 4); return WD[clamp((v > 0.8 ? 4 : v > 0.5 ? 3 : 2) + (n > 1.25 ? 1 : n < -1.3 ? -1 : 0) + d, 1, 5)]; };
const band = (z) => Math.abs(Math.abs(z) - 9) < 1.45;
const tooth = (x, y, z, l, up) => bar([x, y, z], [x + (up ? 0.5 : 0.9), y + (up ? -l : l), z], 1.05, 0.25);
const FEET = [[-5, -9.4], [5.4, -9.4], [-5, 9.4], [5.4, 9.4]];                   // far back, far front, near back, near front
const REST = FEET.map(([x, z]) => [x * 1.15, z * 1.08, 0]);
// p: x; up how high it stands off the floor; yaw (88 square to the room); nod; op the lid, degrees; ey 0 1 2; tg its tongue [[x, up] ...], or 'lap' lolling, or none; ft its feet [ahead, across, up] x4; key: something looks out of the keyhole;
//    split: the lid is off, [x, up, nod, yaw] where it lies; coin [[x, up] ...]; lies; wind
export const paint = (st, f, p) => {
  const c = clay(st), X = p.x || 0, yaw = p.yaw ?? 46, up = p.up ?? 5.4, op = p.op ?? 14, B = frame3([X, -up, 0], [yaw, p.nod || 0, 0]), A3 = at3(yaw, X), ft = p.ft || REST, shut = op < 3;
  // paws
  FEET.forEach(([hx, hz], i) => { const near = i > 1, [fx, fz, fu] = ft[i]; if (up < 2) { c.body({ f: box([0, -0.6, 0], [1.7, 1.2, 1.7], 0.5), at: B.p([hx * 1.16, -0.4, hz * 1.14]), M: B.M, mid: [0, 0, 0], r: 3.2, R: IR, d: near ? 0 : -1, th: STUFF.metal, id: 1 + i, ramps: RM }); return; }
    const a = B.p([hx, -1.6, hz]), b = p.air ? B.p([fx, 4 + fu, fz]) : A3([fx, -1.5 - fu, fz]), M = turn3([yaw, 0, 0]); limb(c, a, b, [4.6, 4.4], go(M, [i & 1 ? 1 : -1, -0.2, near ? 0.8 : -0.8]), [2.6, 2, 1.7], { R: WD, d: near ? 1 : 0, lo: 1, th: STUFF.matte, id: 1 + i, grow: 5, ramps: RM, tone: ({ x, y }) => (S(x * 1.6 + y * 1.1) > 0.8 ? -1 : 0) });
    c.body({ f: join(0, egg([0.6, 0, 0], [2.5, 1.5, 2.2]), ...[-1.3, 0, 1.3].map((k) => bar([2, 0.3, k], [4, 1.1, k * 1.2], 0.7, 0.35))), at: b, M, mid: [1, 0, 0], r: 5, R: IR, d: near ? 1 : 0, th: STUFF.metal, id: 10 + i, ramps: RM }); });
  // the box
  const bx = box([0, -HB / 2, 0], [DX, HB / 2, WZ], 0.7), hol = box([0, -HB - 1, 0], [DX - 1.7, 5, WZ - 1.8], 0.5);
  const b = c.body({ f: cut(0, join(0, bx, box([DX + 0.1, -HB * 0.6, 0], [1, 3, 2.5], 0.3)), hol), at: B.at, M: B.M, mid: [0, -HB / 2, 0], r: 17, R: WD, id: 20, ramps: RM, tone: ({ x, y, z, v, ny }) => {
    if (hol(x, y, z) < 0.5 && y < -HB + 5.4) return { c: y > -HB + 1.6 ? FL[v > 0.4 ? 3 : 2] : FL[1] };
    if (x > DX + 0.35 && Math.abs(z) < 2.7) { if (Math.abs(z) < 0.8 && y > -7.2 && y < -5) return { c: p.key ? EY[p.key > 1 ? 4 : 3] : INK }; return { c: iron(v, 1) }; }
    if (ny < -0.6) return { c: iron(v) }; if (y > -1.9 || y < -HB + 1.7 || band(z) || (Math.abs(z) > WZ - 0.4 && Math.abs(Math.abs(x) - DX) < 1.6)) return { c: iron(v, y > -1.9 ? -1 : 0) };
    return { c: oak(x, y, z, v) }; } });
  // the lid, on its hinge
  const LF = p.split ? frame3([X + p.split[0], -p.split[1], p.split[4] ?? 4], [p.split[3] ?? yaw, p.split[2], 0]) : B.on([0, -op, 0], [-DX, -HB - 0.2, 0]), OX = DX, dome = (rx, ry, wz) => (x, y, z) => Math.max((Math.hypot((x - OX) / rx, y / ry) - 1) * Math.min(rx, ry), y - 0.2, Math.abs(z) - wz);
  const out = dome(DX + 0.5, 7.4, WZ + 0.4), inn = dome(DX - 1.3, 5.8, WZ - 1.4), lid = (x, y, z) => Math.max(out(x, y, z), -inn(x, y + 0.6, z));
  c.body({ f: lid, at: LF.at, M: LF.M, mid: [OX, -3, 0], r: 17.4, R: WD, id: 21, ramps: RM, gap: 5, tone: ({ x, y, z, v, ny }) => { if (inn(x, y, z) < 0.6 && ny > -0.4) return { c: FL[y < -4.4 ? 0 : v > 0.3 ? 2 : 1] }; if (y > -1.5 || band(z) || Math.abs(z) > WZ - 0.4 && y > -2.4) return { c: iron(v) }; return { c: oak(x, y * 1.1, z, v, 0) }; } });
  // teeth: along the front rim and down the sides, over and under, set between one another
  if (!shut) { const zs = [-10.4, -6.2, -2, 2.2, 6.4, 10.6]; c.body({ f: join(0, ...zs.map((z, i) => tooth(OX + 7.3, 0, z, i % 5 ? 3 : 4.2, 0)), ...[-1, 1].flatMap((s) => [2.6, 6.4, 10.4].map((x) => tooth(x + 1, 0, s * (WZ - 1), 2.8, 0)))), at: LF.at, M: LF.M, mid: [OX, 1, 0], r: 16.6, R: BO, d: 0, lo: 1, th: STUFF.bone, id: 22, ramps: RM });
    if (!p.split || p.teeth) c.body({ f: join(0, ...[-8.4, -4, 0.2, 4.4, 8.6].map((z, i) => tooth(DX - 1, -HB, z, i & 1 ? 2.6 : 3.4, 1)), ...[-1, 1].flatMap((s) => [-3.4, 0.4, 4.2].map((x) => tooth(x, -HB, s * (WZ - 1.2), 2.6, 1)))), at: B.at, M: B.M, mid: [0, -HB, 0], r: 15.6, R: BO, d: 0, lo: 1, th: STUFF.bone, id: 23, ramps: RM });
    // two eyes far back under the lid
    const e = p.ey ?? 1; if (e && op > 6) for (const s of [-1, 1]) { const E9 = p.eo ? B.p([p.eo[0], -HB - p.eo[1], s * 5]) : B.p([lerp(-1.6, -4.4, clamp(op / 60)), -HB - lerp(1.4, 6.4, clamp(op / 50)), s * 5]); c.body({ f: ball([0, 0, 0], e > 1 ? 2.1 : 1.75), at: E9, mid: [0, 0, 0], r: 3, R: EY, id: 24 + s, ghost: 1, shade: 0, ao: 0, gap: 30, tone: ({ x, y, nz }) => ({ c: Math.abs(x - 0.5) < 0.55 && Math.abs(y) < 1.3 ? INK : EY[e > 1 ? (nz > 0.8 ? 4 : 3) : nz > 0.8 ? 3 : 2] }) }); } }
  // its tongue
  const T0 = p.tb ? B.p([2, -HB + 0.4, WZ - 6]) : B.p([1, -HB + 0.6, 1]), T1 = p.tb ? B.p([-0.6, -HB - 0.6, WZ + 1]) : B.p([DX - 0.4, -HB - 1.4, 1]), TG = p.tg === 'lap' ? [T0, T1, B.p([DX + 3.6, -HB + 1 + (p.wg || 0) * 0.5, 1]), B.p([DX + 4.6, -HB + 5.4 + (p.wg || 0), 1.4])] : p.tg ? [T0, T1, ...p.tg.map(([x, u, z = p.tb ? 22 : 8]) => [X + x, -u, z])] : null;
  if (TG) { const n = TG.length, m = TG[n >> 1]; c.body({ f: rope(TG, TG.map((_, i) => (p.tg === 'lap' ? [2.6, 2.6, 2.2, 1.5][i] : i < 2 ? 2.6 : i === n - 1 ? (p.tip ?? 2.7) : i === n - 2 ? 1.9 : 1.7))), at: [0, 0, 0], mid: m, r: Math.max(...TG.map((q) => Math.hypot(q[0] - m[0], q[1] - m[1], q[2] - m[2]))) + 4, R: PK, d: 0, lo: 1, th: STUFF.wet, id: 30, ramps: RM, tone: ({ ny, nz }) => (Math.abs(ny + 0.35) < 0.16 && nz > 0.3 ? -1 : 0) }); }
  // money, and splinters: [x, up]
  for (const [i, [x, u]] of (p.coin || []).entries()) c.body({ f: egg([0, 0, 0], [1.7, u > 1 && i & 1 ? 1.7 : 1, 1.3]), at: [X + x, -u - 1, 12 + (i & 1)], mid: [0, 0, 0], r: 2.4, R: AU, d: 1, lo: 2, th: STUFF.metal, id: 40 + i, ramps: RM });
  for (const [i, [x, u, r, t]] of (p.bits || []).entries()) c.body({ f: box([0, 0, 0], [r * 1.8, r * 0.6, r], 0.2), at: [X + x, -u - 0.8, 11], turn: [20, t, 0], mid: [0, 0, 0], r: r * 2.2 + 1, R: WD, d: 1, lo: 1, id: 60 + i, ramps: RM });
  const { box: q } = c.bake(); void b;
  return { after: p.wind ? streaks(st, p.wind, SM) : undefined, lies: p.lies, body: p.body || [Math.max(q[0], X - 15), Math.max(q[1], -46), Math.min(q[2], 34), Math.min(46, q[3])], keep: (v) => v === EY[3] || v === EY[4] || v === AU[5] || v === AU[4] };
};
const st4 = (t, R = 4.4, l = 3.4) => FEET.map(([x, z], i) => { const u = stride(t + (i === 0 || i === 3 ? 0 : 0.5), R, l, 0.5); return [x * 1.1 + u[0], z * 1.06, -u[1]]; });
const sw = (i, n = 4) => S((i / n) * TAU), SQ = { yaw: 88, up: 0, op: 0 };
const TABLE = {
  sleep: { loop: true, keys: [[120, { ...SQ }], [70, { ...SQ }], [4, { ...SQ, key: 1 }], [9, { ...SQ, key: 2 }], [4, { ...SQ, key: 1 }]] },
  // a crack, and two eyes in it; and up it gets on its paws, and round to him
  wake: { sfx: { 0: 'creak', 2: 'groan', 4: 'knock' }, keys: [[7, { yaw: 86, up: 0, op: 9, ey: 1 }], [9, { yaw: 78, up: 0.4, op: 16, ey: 2 }], [5, { yaw: 66, up: 3, op: 6 }], [6, { yaw: 54, up: 8, op: 52, ey: 2, nod: -8, tg: 'lap', wg: -2 }], [6, { op: 12, up: 5 }]] },
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [9, { up: 5.4 - sw(i) * 0.8, op: 15 + sw(i) * 5, tg: 'lap', wg: sw(i) * 1.4, nod: sw(i) * 1.4 }]) },
  walk: { loop: true, speed: 0.9, sfx: { 1: 'step', 4: 'step' }, keys: [0, 1, 2, 3, 4, 5].map((i) => { const t = i / 6; return [5, { up: 5.6 + Math.abs(S(t * TAU)) * 1.6, op: 14 + S(t * TAU * 2) * 8, nod: S(t * TAU * 2 + 1) * 3, ft: st4(t), tg: 'lap', wg: S(t * TAU * 2 + 2) * 2 }]; }) },
  jump: { keys: [[5, { up: 3, op: 4, nod: 6 }], [7, { air: 1, up: 6, op: 30, nod: -14, ey: 2, tg: 'lap', wg: 2 }], [7, { air: 1, up: 6, op: 36, nod: 10, ey: 2, tg: 'lap', wg: -4 }]] },
  land: { sfx: { 0: 'thud' }, keys: [[4, { up: 2.4, op: 2 }], [5, { up: 4.4, op: 14 }]] },
  // it rocks back with everything open, and comes down shut
  bite: { tell: [1, 'glint', 0, [10, -36, 12, 12]], sfx: { 0: 'creak', 3: 'swing', 4: 'slam' }, go: { 3: 2.4 }, hit: { 3: [4, -32, 28, 30], 4: [6, -26, 26, 24] }, keys: [[6, { x: -1, up: 5, op: 34, nod: -6, ey: 2 }], ...[0, 1].map((i) => [9, { x: -4 - i, up: 6.4 + i * 0.6, op: 78 + i * 6, nod: -20 - i * 2, ey: 2, yaw: 40, tg: [[9, 20 + i], [14, 25 + i, 9]], tip: 1.6 }]), [4, { x: 13.6, up: 9.4, op: 46, nod: 16, ey: 2, yaw: 40, air: 1, ft: [[-12, -9.4, 1], [8, -9.4, 2], [-13, 9.4, 1], [9, 9.4, 2]], wind: [[-14, 24, 12], [-19, 16, 15], [-15, 9, 9]] }], [5, { x: 14.4, up: 4.6, op: 0, nod: 9, yaw: 40, ft: [[-12, -10, 0], [6, -10, 0], [-12, 10, 0], [6, 10, 0]] }], [7, { x: 9, up: 5.4, op: 8, nod: 5, yaw: 42, ft: [[-7, -10, 0], [7, -10, 2], [-7, 10, 0], [7, 10, 2]] }], [7, { x: 3, up: 5, op: 14, nod: 2 }]] },
  // it goes down on its elbows, shut, shaking; and throws itself on him teeth first
  gather: { tell: [1, 'heavy', 0, [0, -30, 14, 12]], sfx: { 0: 'creak', 1: 'groan' }, keys: [[6, { x: -1, up: 3.6, op: 6, nod: -4 }], ...[0, 1, 2].map((i) => [7, { x: -3 + (i & 1), up: 6.6 + i * 0.4, op: 30 + (i & 1) * 5, nod: 21 + i, ey: 2, eo: [4.4, 3.4], yaw: 46, ft: FEET.map(([x, z], j) => [x * 1.1 + (j & 1 ? 5 : -2), z * 1.1, 0]) }])] },
  leap: { loop: true, keys: [0, 1].map((i) => [6, { air: 1, x: 2, up: 7, op: 44 + i * 8, nod: -6 + i * 8, ey: 2, yaw: 44, ft: FEET.map(([x, z], j) => [x - 5 - i, z, j & 1 ? -2 : 0]), tb: 1, tg: [[-13, 13 + i], [-19, 14 + i * 2], [-25, 12 + i * 5], [-30, 15 + i * 2]], tip: 1.6 }]) },
  fall: { loop: true, hit: { 0: [-6, -30, 32, 32], 1: [-6, -30, 32, 32] }, keys: [0, 1].map((i) => [6, { air: 1, x: 5, up: 7, op: 44 - i * 6, nod: 46, ey: 2, eo: [3, 5], yaw: 42, ft: FEET.map(([x, z], j) => [x - 4, z, j & 1 ? -3 : -1 - i]), tb: 1, tg: [[-9, 19 + i], [-15, 24 + i], [-21, 27 - i], [-27, 31 - i * 3]], tip: 1.6 }]) },
  // its teeth are in the boards
  stuck: { sfx: { 0: 'slam' }, keys: [[4, { x: 3, up: 0.4, op: 2, nod: 34, ey: 0, yaw: 42, bits: [[22, 9, 1.3, 30], [27, 5, 1, -20]], ft: FEET.map(([x, z], j) => [x * 1.2 - (j & 1 ? 2 : 4), z * 1.2, j & 1 ? 0 : 5]) }], ...[0, 1, 2].map((i) => [11, { x: 3 - (i & 1) * 2, up: 1 + (i & 1), op: 8 + (i & 1) * 12, nod: 28 - (i & 1) * 8, ey: 1, yaw: 42, bits: [[23, 0, 1.3, 8], [29, 0, 1, -8]], ft: FEET.map(([x, z], j) => [x * 1.2 - (j & 1 ? 2 : 3 + (i & 1)), z * 1.2, 0]) }]), [8, { up: 5, op: 18, nod: -6, ey: 1 }]] },
  // new: it drinks its tongue in, cheeks and all, lid tipped back; and out it goes along the floor, all of it, quick as a whip
  lash: { tell: [1, 'heavy', 36, [16, -30, 12, 12]], sfx: { 0: 'creak', 1: 'groan', 5: 'swingHeavy', 6: 'knock' }, hit: { 5: [14, -11, 48, 10], 6: [14, -11, 58, 10] }, keys: [[6, { x: -1, up: 4, op: 24, nod: 4, ey: 2 }], ...[0, 1, 2, 3].map((i) => [9, { x: -3 - i * 0.7, up: 3.4, op: 46 + (i & 1) * 6, nod: -8 - i, ey: 2, yaw: 36, tg: [[8 - i, 23 + (i & 1), 8], [2 - i, 26 + (i & 1), 8], [-2 - i, 21, 9]], tip: 2 + i * 0.5, ft: FEET.map(([x, z], j) => [x * 1.2 + (j & 1 ? 3 : -2), z * 1.1, 0]) }]), [3, { x: 3, up: 4, op: 50, nod: 12, ey: 2, yaw: 34, tg: [[18, 9], [30, 5], [44, 5.4], [54, 4]] }], [4, { x: 4, up: 4, op: 52, nod: 14, ey: 2, yaw: 34, tg: [[18, 8], [32, 3.4], [48, 5], [64, 3.4]], tip: 3.1 }], [6, { x: 3, up: 4, op: 48, nod: 12, ey: 2, yaw: 34, tg: [[18, 8], [30, 2.4], [44, 2.2], [58, 2.6]], tip: 3 }], [10, { x: 2, up: 4, op: 40, nod: 8, ey: 1, yaw: 38, tg: [[17, 7], [25, 2.2], [36, 2], [44, 2.2]] }], [10, { x: 1, up: 4.4, op: 30, nod: 4, ey: 1, tg: [[15, 7], [21, 2.6], [28, 2.2]] }], [7, { op: 18, tg: 'lap' }]] },
  // shut, and down on the boards: only a chest
  guard: { sfx: { 0: 'slam' }, keys: [[4, { yaw: 50, up: 2, op: 0 }], [15, { yaw: 54, up: 0, op: 0 }], [15, { yaw: 54, up: 0, op: 0, key: 1 }], [4, { yaw: 50, up: 3, op: 9 }]] },
  jolt: { sfx: { 0: 'clang' }, keys: [[4, { x: -4, yaw: 54, up: 0, nod: -7, op: 4, ey: 0, bits: [[17, 17, 1, 30], [20, 11, 0.8, -30]] }], [5, { x: -3, yaw: 54, up: 0, op: 0 }], [3, { yaw: 50, up: 3, op: 8 }]] },
  hurt: { sfx: { 0: 'knock' }, keys: [[4, { x: -4, up: 6, op: 44, nod: -20, ey: 0, ft: FEET.map(([x, z], j) => [x * 1.1 + (j & 1 ? 2 : 0), z, j & 1 ? 4 : 0]), tg: [[12, 23], [19, 27, 9]], tip: 1.6, coin: [[17, 30], [22, 22]] }], [7, { x: -2, up: 4, op: 10, nod: 6, ey: 0 }]] },
  // the lid flies off it, the money it never spent goes everywhere, and it is a broken box with a tongue in it
  death: { sfx: { 0: 'groan', 2: 'slam', 3: 'coin' }, keys: [[6, { x: -3, up: 7, op: 90, nod: -26, ey: 0, tg: [[6, 26], [10, 32, 9], [16, 35, 9]], tip: 1.8, coin: [[13, 32], [20, 24], [2, 38]], ft: FEET.map(([x, z], j) => [x * 1.1 + (j & 1 ? 4 : 0), z, j & 1 ? 7 : 0]) }], [6, { up: 3, op: 40, nod: 8, ey: 0, split: [-14, 26, -60, 40], teeth: 1, tg: 'lap', wg: 2, coin: [[16, 22], [23, 13], [-2, 34], [9, 30], [-18, 16]] }], [5, { up: 0, yaw: 52, op: 40, nod: 6, ey: 0, split: [-34, 11, -30, 40], teeth: 1, tg: [[13, 8], [18, 3]], tip: 1.6, coin: [[19, 8], [27, 3], [-6, 16], [12, 17], [-22, 6], [24, 14]], bits: [[-8, 22, 1.2, 40]] }], [6, { lies: 1, up: 0, yaw: 52, nod: 0, op: 40, ey: 0, split: [-36, 1.4, 8, 40], teeth: 1, tg: [[14, 7], [18, 2]], tip: 1.5, coin: [[21, 0], [28, 1], [-17, 0], [16, 0], [-22, 0], [25, 0], [33, 0]], bits: [[-14, 0, 1.2, 6]] }], [40, { lies: 1, up: 0, yaw: 52, nod: 0, op: 40, ey: 0, split: [-36, 0.6, 6, 40], teeth: 1, tg: [[14, 6.6], [18.6, 1.4], [22, 1.4]], tip: 1.5, coin: [[26, 0], [30, 0], [-17, 0], [18, 0], [-13, 0], [35, 0], [-41, 0]], bits: [[-14, 0, 1.2, 6]] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: {} });
void [stage, both, TAU];
