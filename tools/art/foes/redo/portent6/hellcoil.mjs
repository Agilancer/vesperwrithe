// The Hellcoil, remade: the crypt under the chapel got up one night and walked. Eleven bays of iron vaulting, each lapped over the one behind, a brass ridge along the top that a man can walk on, lancets and a rose window with the fire of the place behind them; two bays are chapels, and in each of those hangs a gall. A hundred years of legs. At the
// front of it, what it was that the crypt was built to keep in.
// It is drawn a piece at a time by its controller (src/foes/redo/hellcoil.js): the eleven bays stand 24 px apart, `plate` or `heat` (alight) 0 to 3 or `sac` 0 to 3 (a gall, shut to empty), `legs` 0 to 15 under each (a planted foot keeps to the floor, a pixel a phase), `hook` 0 to 3 behind, and the head, which is the kind's own clips, 130 px ahead of the
// middle. The top of every bay is the road, 44 px up: nothing stands proud of it.
import { ball, egg, bar, rope, box, join, slab, cut, pair, set, limb, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul, stage, learn, all, bit, chips, sparks, crescent, streaks, G, cos, sin } from '../vigil/_base.mjs';
const { ENV: E, FOES_BEASTS: FB, FOES_GARRISON: FG, PHOBOS: P0, HERO } = PAL, IR = FG.black, BR = FG.brass, HT = E.flame, EM = FB.ember, BN = FB.tusk, BD = FB.vamp, HX = FG.hex, WN = FG.wine, SM = [HERO.smear[3], HERO.smear[2], HERO.smear[1]], RM = [IR, BR, HT, BN, BD, HX, WN], K0 = INK; learn(...RM);
export const K = { w: 151, h: 44, back: -150, canvas: { w: 190, h: 140, ox: 70, oy: 112 } };
const YAW = 14, MY = turn3([YAW]);
// ---- a bay
const hem = (x) => -21.6 + 5 * (1 - Math.min(1, Math.abs(x + 3) / 11)), heel = (y) => -14.6 + 4.6 * ((y + 33) / 14) ** 2;   // (its lower edge comes to a point; its hinder one bellies back)
const vault = (x, y, z) => { const u = Math.abs(y + 25) / 19, w = Math.abs(z) / 14, q = Math.pow(u ** 2.3 + w ** 2.3, 1 / 2.3), k = x > 6 ? 0.92 : 1 + 0.05 * Math.max(0, -8 - x) / 5; return Math.max((q - k) * 13, x - 13, heel(y) - x, y - hem(x), y < -26 ? -44 - y : -99) * 0.75; };
const lancet = (x, y, cx) => { const w = 2.1, top = -37 + ((x - cx) / w) ** 2 * 2.6; return Math.abs(x - cx) < w && y > top && y < -26.4; };
const window = (kind, x, y, z, lit) => {   // -> 0 no window, else the colour there
  if (z < 0) return 0; const f = (v) => (lit ? HT[clamp(3 + v, 2, 5)] : HT[clamp(v, 0, 2)]);
  if (kind === 0) { for (const k of [-6.4, -2, 2.4]) { const u = x - k + (y + 31) * 0.42; if (y > -36 && y < -26) { if (Math.abs(u) < 1.15) return f(u > 0 ? 1 : 0); if (Math.abs(u) < 2) return IR[0]; } } return 0; }
  if (kind === 1) { for (const k of [-5, 1]) { if (lancet(x, y, k)) return f(y > -30 ? 2 : y > -33.4 ? 1 : 0); if (lancet((x - k) * 0.6 + k, y + (y > -30 ? -1.2 : 1.2), k)) return BR[lit ? 5 : 3]; } return 0; }
  if (kind === 2) { const u = x + 2, v = y + 31, r = Math.hypot(u, v), a = ((Math.atan2(v, u) / TAU) * 6 + 6) % 1; if (r < 7 && r > 5.7) return BR[lit ? 5 : v < 0 ? 5 : 3]; if (r >= 7 && r < 7.8) return IR[0]; if (r > 5.7) return 0; if (r < 1.5) return BR[4]; return Math.abs(a - 0.5) < 0.36 && r > 1.9 ? f(r < 3.6 ? 2 : 1) : IR[0]; }
  const r = Math.hypot(x + 2, y + 31); return r < 2.6 ? BR[y < -31 ? 6 : 4] : r < 3.4 ? IR[0] : 0;
};
const bay = (st, fr, p) => {
  const c = clay(st), T = frame3([p.x || 0, p.dy || 0, 0], null, mul(turn3([0, p.rl || 0, 0]), MY)), o = { at: T.at, M: T.M, ramps: RM }, lit = p.lit, k = p.kind;
  // what is under the vault
  c.body({ ...o, f: egg([-1, -24, 0], [15, 8.6, 10]), mid: [-1, -24, 0], r: 16, R: WN, d: lit ? 1 : 0, lo: 0, th: STUFF.matte, id: 1, tone: ({ x }) => (((x + 40) % 5) < 1.2 ? -1 : 0) });
  c.body({ ...o, f: vault, mid: [-1, -29, 0], r: 24, R: IR, d: 0, lo: 1, th: STUFF.metal, id: 4, tone: ({ x, y, z }) => {
    if (y < -42.2) return { R: BR, d: ((x + 41) % 8) < 1.3 ? -2 : 1 }; if (y < -40.8) return { c: IR[0] };
    const e = hem(x) - y, b = x - heel(y); if (b < 2.1) return { R: BR, d: 1, th: STUFF.wet }; if (b < 3.2) return -2; if (e < 1.5) return { R: BR, d: 1, th: STUFF.wet }; if (e < 2.4) return -1; if (b < 4.4) return 1;
    if (k < 4) { const q = window(k, x, y, z, lit); if (q) return { c: q }; if (lit && Math.hypot(x + 2, y + 31) < 10) return 1; }
    return 0; } });
  if (k >= 4) { const n = k - 4, A = T.on([0, 0, 0], [-2, -30.4, 12.4]); // a gall, in three claws; and the claws let go
    if (n < 3) c.body({ f: egg([0, 0, 0], [7.6, 8.4, 5]), at: A.at, M: A.M, mid: [0, 0, 0], r: 9, R: HX, d: n, lo: 1, th: STUFF.wet, id: 6, ramps: RM, tone: ({ x, y }) => { const a = Math.abs(x + Math.sin(y * 0.5) * 0.8); return n && a < [0, 0.9, 2.6][n] ? { c: n > 1 ? HX[5] : HX[4] } : Math.abs(((x * 1.2 + y * 0.35 + 40) % 3.4) - 1.7) < 0.42 ? { R: IR, d: 0 } : 0; } });
    else c.body({ f: cut(0.3, egg([0, 0, 0], [7.6, 8.4, 4]), egg([0, -1, 3], [6, 7, 5])), at: A.at, M: A.M, mid: [0, 0, 0], r: 9, R: HX, d: -1, lo: 0, th: STUFF.wet, id: 6, ramps: RM, tone: ({ z }) => (z < 1 ? { c: HX[0] } : 1) });
    for (const [i, a] of [-38, 62, 142, 218].entries()) { const q = [cos(a * G), S(a * G)], w = 1 + n * 0.16; c.body({ f: rope([[q[0] * 9.6 * w, q[1] * 10 * w, 0], [q[0] * 8.6 * w, q[1] * 9 * w, 3 + n], [q[0] * (5.4 + n * 1.6), q[1] * (6 + n * 1.6), 5 + n]], [1.7, 1.4, 0.4]), at: A.at, M: A.M, mid: [q[0] * 7, q[1] * 7, 3], r: 7, R: BR, d: 1, lo: 1, th: STUFF.wet, id: 7 + i, ramps: RM }); } }
  c.bake(); return { body: [-12, -44, 24, 44], after: chips(st, p.ch, IR) };
};
// ---- its legs: sixteen phases; the near pair and the far, and a planted claw goes back a pixel a phase
const legs = (st, fr, p) => {
  const c = clay(st), t = p.t;
  for (const far of [true, false]) for (const j of [0, 1]) { const k = (t + j * 2 + (far ? 8 : 0)) % 16, x = Math.abs(8 - k) - 4, z = k <= 8 ? 0 : Math.round(6 * S(((k - 8) * Math.PI) / 8)), X = -6 + j * 12 + (far ? 5 : 0), s = far ? -1 : 1, A = [X + 2, -21, s * 7], B = [X + x + (p.sp || 0) * (j ? 1 : -1), -1.7 - z, s * 13];
    const Q = []; limb(c, A, B, [11.6, 15], [-1, -0.3, s * 0.5], [4, 3, 1.2], { R: IR, d: far ? -2 : 1, lo: far ? 0 : 1, cap: far ? 2 : 9, th: STUFF.wet, id: far ? 1 + j : 11 + j, ramps: RM, grow: 1.4, more: (q) => { Q.push(q); return [ball(q.J, 3.3)]; }, tone: ({ x, y, z }) => { const v = Q[0].J, d = Math.hypot(x - v[0], y - v[1], z - v[2]), up = Math.hypot(x - A[0], y - A[1], z - A[2]) < 11; return far ? 0 : up || d < 3.6 ? { R: BR, d: d < 3.6 ? 1 : 0, th: STUFF.wet } : 0; } });
    c.body({ f: join(0, bar([-0.8, 0, 0], [3, 0.7, 0], 1.7, 0.6)), at: B, mid: [1, 0, 0], r: 4.2, R: BN, d: far ? -2 : 1, lo: far ? 0 : 2, th: STUFF.bone, id: far ? 3 : 13, ramps: RM }); }
  c.bake(); return { body: [-12, -20, 24, 20] };
};
// ---- its hinder end: the last bay drawn in, and a pair of shears
const hook = (st, fr, p) => {
  const c = clay(st), q = S((p.t / 4) * TAU), T = frame3([0, 0, 0], null, MY), o = { at: T.at, M: T.M, ramps: RM };
  c.body({ ...o, f: (x, y, z) => { const t = clamp((x + 14) / 26), k = lerp(0.42, 0.94, Math.sqrt(t)), u = Math.abs(y + 28) / (16 * k), w = Math.abs(z) / (12 * k); return Math.max((Math.pow(u ** 2.6 + w ** 2.6, 1 / 2.6) - 1) * 10 * k, Math.abs(x + 1) - 13.4) * 0.8; }, mid: [-1, -28, 0], r: 22, R: IR, d: -1, lo: 1, th: STUFF.metal, id: 5, tone: ({ x }) => (Math.abs(x + 1) < 1.1 || Math.abs(x + 9) < 0.9 ? { R: BR, d: 0, th: STUFF.wet } : 0) });
  for (const s of [-1, 1]) c.body({ ...o, f: rope([[-11, -28, s * 3], [-20, -29 + s * 2, s * 7], [-30, -33 + s * 2 + q * s, s * 7], [-37, -42 + s * 3 + q * 1.6 * s, s * 4.4], [-37, -51 + s * 5 + q * 2 * s, s * 2]], [4.4, 4, 3.3, 2.4, 0.5]), mid: [-25, -36, 0], r: 24, R: BR, d: s < 0 ? -2 : 0, lo: s < 0 ? 0 : 1, th: STUFF.wet, id: s < 0 ? 2 : 6, tone: ({ x, y }) => (y < -41 ? { R: BN, d: s < 0 ? -1 : 1 } : ((x + 90) % 6) < 1.2 ? -1 : 0) });
  c.bake(); return { body: [-40, -44, 40, 44] };
};
// ---- its head.  p: x how far it is thrust out; dy down; nod; jw 0..1; ey 0 shut 1 2; ht 0..2 the fire in its throat; an the antennae; tuck 0..1 drawn in under its first plate; lies
export const paint = (st, fr, p) => {
  const c = clay(st), X = p.x || 0, jw = p.jw ?? 0.1, ey = p.ey ?? 1, ht = p.ht ?? 1, tk = p.tuck || 0, H = frame3([X + 3 - tk * 5, -28 + (p.dy || 0) + tk * 2, 0], [YAW + 10 + (p.tw || 0), (p.nod || 0) + tk * 74, p.ln || 0]), U = H.on([0, -jw * 9, 0]), J = H.on([0, jw * 27, 0], [1.2, 8.6, 0]), an = p.an || 0;
  // the neck, ring by ring, as far as it is out
  { const a = [-6, -27, 0], b = H.p([0, 2, 0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; c.body({ f: bar(a, b, 12, 10.6), at: [0, 0, 0], mid: a.map((v, i) => (v + b[i]) / 2), r: L / 2 + 13, R: IR, d: -1, lo: 0, th: STUFF.metal, id: 1, ramps: RM, tone: ({ x, y }) => { const t = (((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / L + 60) % 7; return t < 1.5 ? { R: BR, d: 0, th: STUFF.wet } : t < 2.4 ? -1 : y > -20 ? { R: BD, d: 0 } : 0; } }); }
  // jaw below: iron, the teeth of a portcullis, and one great tusk to a side
  if (ht) c.body({ f: egg([9, 3 + jw * 3, 0], [9, 4 + jw * 6, 6]), at: H.at, M: H.M, k: KH, mid: [9, 4, 0], r: 14, R: HT, id: 9, ao: 0, shade: 0, lo: 0, tone: ({ x, y }) => ({ c: HT[clamp((ht > 1 ? 4 : 2) - (x > 12 ? 1 : 0) - (y < 1 ? 1 : 0), 0, 5)] }) });
  c.body({ f: join(1.4, box([9, 2.4, 0], [12, 3.4, 7.4], 2.4), pair(bar([-3, -2, 7.4], [6, 2.4, 7.4], 3, 2.6))), at: J.at, M: J.M, k: KH, mid: [8, 1, 0], r: 17, R: IR, d: 0, lo: 1, th: STUFF.metal, id: 10, ramps: RM, tone: ({ x, y, z }) => (y > 3.8 ? { R: BR, d: 0, th: STUFF.wet } : y < 0 && Math.abs(z) < 5.6 ? { R: BD, d: 0 } : 0) });
  c.body({ f: join(0, ...[4, 8.4, 12.8].map((x, i) => pair(bar([x, 0, 6], [x + 0.6, -5.4 + (i === 1 ? -1 : 0), 6], 1.6, 0.35)))), at: J.at, M: J.M, k: KH, mid: [8, -2, 0], r: 10.6, R: BN, d: 0, lo: 2, th: STUFF.bone, id: 11, ramps: RM });
  for (const s of [-1, 1]) c.body({ f: rope([[17, 2, s * 6], [24, 2.4, s * 8], [30, -3, s * 8], [32.4, -12, s * 6]], [3.4, 3.5, 2.7, 0.5]), at: J.at, M: J.M, k: KH, mid: [25, -3, s * 6], r: 14, R: BN, d: s < 0 ? -2 : 0, lo: s < 0 ? 0 : 1, th: STUFF.bone, id: s < 0 ? 3 : 14, ramps: RM, tone: ({ x }) => (x < 18.6 ? { R: BR, d: 0, th: STUFF.wet } : 0) });
  // above: a brass mask over iron
  c.body({ f: join(0, ...[8, 12.6, 17].map((x) => pair(bar([x, 3, 6], [x + 0.4, 8.4, 6], 1.6, 0.35)))), at: U.at, M: U.M, k: KH, mid: [12, 5, 0], r: 10.6, R: BN, d: 0, lo: 2, th: STUFF.bone, id: 12, ramps: RM });
  const hb = c.body({ f: join(1.8, egg([1, -1.6, 0], [12, 10.6, 10.4]), box([13, -0.4, 0], [10, 5.4, 7.8], 3), pair(bar([1, -8.4, 5.6], [12, -6.6, 6.6], 2.6, 1.8)), bar([21, -3, 0], [25.4, -7.4, 0], 3, 0.8)), at: U.at, M: U.M, k: KH, mid: [7, -1, 0], r: 20, R: BR, d: -1, lo: 1, th: STUFF.wet, id: 13, ramps: RM, tone: ({ x, y, z }) => { const s = Math.abs(z); return x < -3.4 - y * 0.24 ? { R: IR, d: 0, th: STUFF.metal } : x < -2 - y * 0.24 ? -2 : y > 3.6 ? { R: IR, d: 0 } : y > 2.4 ? { R: BR, d: 1 } : s > 3 && Math.hypot((x - 8) / 9, (y + 2) / 4) < 1 ? { R: IR, d: -1 } : s < 1.1 && y < -3 ? -2 : x > 19.4 && y > -3 && y < -0.6 && s > 1.6 ? { c: K0 } : 0; } });
  // the horns, laid back; ringed
  for (const s of [-1, 1]) c.body({ f: rope([[-2.6, -7.4, s * 6.4], [-9.4, -13, s * 9], [-14.6, -20.4, s * 9.4], [-14.6, -28.4, s * 7.6]], [4.5, 3.9, 2.5, 0.5]), at: U.at, M: U.M, k: KH, mid: [-6, -18, s * 8], r: 20, R: BR, d: s < 0 ? -2 : 0, lo: s < 0 ? 0 : 1, th: STUFF.bone, id: s < 0 ? 2 : 15, ramps: RM, tone: ({ x, y }) => (y < -20 ? { R: BN, d: s < 0 ? -1 : 1 } : ((x * 0.7 - y + 60) % 5) < 1.2 ? -2 : 0) });
  for (const s of [-1, 1]) c.body({ f: rope([[14, -5, s * 3], [20, -14 - an, s * 4], [28, -18 - an * 1.6, s * 5], [36, -16 - an, s * 6]].map((q) => (tk ? [q[0] - tk * 6, q[1] + tk * 4, q[2]] : q)), [1.1, 0.8, 0.62, 0.56]), at: U.at, M: U.M, k: KH, mid: [25, -12, 0], r: 16, R: BR, d: s < 0 ? 0 : 2, lo: s < 0 ? 1 : 3, th: STUFF.wet, id: s < 0 ? 4 : 16, ramps: RM });
  // four eyes in two rows
  if (ey) for (const [x, y, w] of [[3.6, -3.8, 2], [10.8, -3.2, 2], [7.2, 0.4, 1], [13.6, 0.4, 1]]) c.dot(hb, [x, y, 9.6], w > 1 ? [[-2, -1, HT[2]], [-1, -1, HT[ey > 1 ? 4 : 3]], [0, -1, HT[1]], [-2, 0, HT[1]], [-1, 0, HT[ey > 1 ? 5 : 4]], [0, 0, HT[ey > 1 ? 5 : 4]], [1, 0, HT[ey > 1 ? 4 : 3]], [2, 0, HT[2]], [0, 1, HT[2]], [1, 1, HT[ey > 1 ? 3 : 2]], [2, 1, HT[1]], [-1, 1, HT[1]]] : [[-1, 0, HT[2]], [0, 0, HT[ey > 1 ? 4 : 3]], [1, 0, HT[2]]], 9, [13]);
  else for (const [x, y] of [[3.6, -3.8], [10.8, -3.2]]) c.dot(hb, [x, y, 9.6], [[-1, 0, K0], [0, 0, K0], [1, 0, K0], [2, 0, K0]], 9, [13]);
  c.bake(); void [set, bit, slab, EM];
  return { lies: p.lies, body: p.body || [-138, -44, 306 + X, 44], keep: (v) => HT.includes(v), after: all(p.cuts && p.cuts.map((q) => crescent(st, [q[0], -q[1]], q[2], q[3], q[4], q[5] || 5, SM, q[6] || 1)), p.rush && streaks(st, p.rush, SM), p.grit && p.grit.map(([x, u, n, a, b1, r, k]) => sparks(st, [x, -u], n, a, b1, 3, r, HT, k)), chips(st, p.ch, IR)) };
};
const KH = 1.24, BITE = { ey: 2, ht: 2 };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4].map((i) => { const q = S((i / 5) * TAU); return [7, { nod: q * 1.6, jw: 0.12 + Math.max(0, q) * 0.1, an: q * 1.6, ey: i === 4 ? 0 : 1 }]; }) },
  // as it did: drawn back, held there (or held longer), and out to the end of its neck
  bite: { sfx: { 0: 'growl', 3: 'swingHeavy', 4: 'snap' }, hit: { 4: [137, -40, 58, 30], 5: [137, -40, 58, 30] }, keys: [[6, { x: -2, nod: -3, jw: 0.4, ey: 2 }], [7, { x: -6, nod: -8, jw: 0.8, an: 2, ...BITE }], [14, { x: -8, nod: -12, jw: 1, an: 3, ...BITE }], [2, { x: 10, nod: -4, jw: 1, an: -3, ...BITE, rush: [[-6, 44, 16], [0, 14, 20]] }], [4, { x: 27, nod: 5, jw: 0.02, an: -6, ey: 2, cuts: [[24, 24, 40, -64, 58, 7]], rush: [[6, 42, 18], [12, 10, 16]] }], [4, { x: 28, nod: 8, jw: 0.02, an: -4, ey: 2, grit: [[60, 18, 6, 220, 330, 14, 1]] }], [6, { x: 16, nod: 3, jw: 0.1 }], [8, { x: 5, jw: 0.12 }]] },
  // the fire is under its own plates: it looks back at him along them
  brood: { loop: true, keys: [0, 1].map((i) => [8, { nod: -14 - i, tw: -6, jw: 0.5 + i * 0.12, ey: 2, ht: 2, an: 3 - i * 2 }]) },
  // new: down with its jaw to the flags, and all of it at him at once, like a train
  stoke: { tell: [1, 'heavy', 42, [172, -26]], sfx: { 0: 'growl', 1: 'charge', 3: 'growl', 4: 'charge' }, keys: [[8, { x: -3, dy: 3, nod: 4, jw: 0.4, ey: 2 }], ...[0, 1, 2, 3, 4].map((i) => [8 + (i === 4 ? 2 : 0), { x: -8 - (i & 1) * 2, dy: 7, nod: -10 - i, jw: 0.82 + (i & 1) * 0.12, an: 4 + (i & 1) * 2, ...BITE, grit: i ? [[24, 6, 3 + i, 180, 250, 12 + i * 2, i]] : null }])] },
  gore: { loop: true, sfx: { 0: 'step', 1: 'grind' }, hit: { 0: [134, -42, 54, 42], 1: [134, -42, 54, 42] }, keys: [0, 1].map((i) => [3, { x: 10, dy: 7 + i, nod: -6 + i * 3, jw: 0.95, an: -6 - i * 2, ...BITE, grit: [[40, 2, 7, 185, 235, 26, i]], rush: [[-4, 50, 20], [2, 44 - i * 4, 26]] }]) },
  pant: { loop: true, sfx: { 0: 'sigh' }, keys: [0, 1, 2, 3].map((i) => { const q = S((i / 4) * TAU); return [9, { x: 8, dy: 12 + q, nod: 12 + q * 3, jw: 0.5 + q * 0.2, ey: 0, ht: 1, an: -8 + q * 2 }]; }) },
  rouse: { sfx: { 0: 'growl' }, keys: [[8, { x: 3, dy: 6, nod: -6, jw: 0.7, ey: 1, tw: 8 }], [8, { dy: 1, nod: -2, jw: 0.2, ey: 1 }]] },
  // new: its forehead put down before it, and the horns with it
  guard: { sfx: { 0: 'clank' }, keys: [[4, { tuck: 0.4, jw: 0.1, ey: 2 }], [14, { tuck: 1, jw: 0, ey: 2 }], [14, { tuck: 1, dy: 1, jw: 0, ey: 2 }], [5, { tuck: 0.4, jw: 0.1, ey: 2 }]] },
  jolt: { sfx: { 0: 'clang' }, keys: [[4, { x: -6, tuck: 0.86, jw: 0, ey: 0 }], [5, { x: -2, tuck: 1.05, jw: 0, ey: 0 }], [4, { tuck: 0.4, jw: 0.1, ey: 2 }]] },
  hurt: { sfx: { 0: 'howl' }, keys: [[5, { x: -8, nod: -30, tw: 14, ln: 10, jw: 1, ey: 0, ht: 2, an: 4 }], [6, { x: 2, dy: 5, nod: 16, tw: -10, jw: 0.2, ey: 0, an: -6 }]] },
  death: { sfx: { 0: 'howl', 1: 'slam' }, keys: [[8, { x: -2, dy: -6, nod: -44, tw: 12, ln: 12, jw: 1, ey: 0, ht: 2, an: 6 }], [7, { x: 8, dy: 4, nod: 10, ln: -10, jw: 0.8, ey: 0, ht: 1, an: -8, ch: [[-10, 40, 0], [-20, 52, 1], [30, 30, 2]] }], [46, { x: 8, dy: 13, nod: 8, ln: 24, jw: 0.62, ey: 0, ht: 0, an: -12, lies: 1 }]] },
};
const PIECES = casts({ plate: { keys: [0, 1, 2, 3].map((k) => [1, { kind: k }]) }, heat: { keys: [0, 1, 2, 3].map((k) => [1, { kind: k, lit: 1 }]) }, sac: { keys: [4, 5, 6, 7].map((k) => [1, { kind: k }]) } });
const pieces = () => { const g = (f, T) => bakeTable(K, f, casts(T)).clips, a = bakeTable(K, bay, PIECES).clips; return { plate: a.plate.frames, heat: a.heat.frames, sac: a.sac.frames, legs: g(legs, { legs: { keys: Array.from({ length: 16 }, (_, t) => [1, { t }]) } }).legs.frames, hook: g(hook, { hook: { keys: [0, 1, 2, 3].map((t) => [1, { t }]) } }).hook.frames, ruin: g(bay, { ruin: { keys: [[1, { kind: 0, rl: 8, dy: 3 }], [1, { kind: 0, rl: 26, dy: 9 }], [1, { kind: 0, rl: 50, dy: 14 }]] } }).ruin.frames }; };
// what it spits: a gob of the gall, going over
const gob = [0, 1, 2].map((k) => { const s = stage({ w: 24, h: 18, n: 1 }, { name: 's', j: 0 }), I = s.frame.img, [ox, oy] = s.P([0, 0]).map(Math.round); for (let y = -6; y <= 6; y++) for (let x = -10; x <= 6; x++) { const w = x > -2 ? Math.sqrt(Math.max(0, 25 - (x - 0.5) ** 2)) : 4.8 * (1 - (-2 - x) / (6 + ((k + (y > 0 ? 1 : 2)) % 3) * 1.4)); if (w > 0 && Math.abs(y) <= w) I.px(ox + x, oy + y, HX[x - y > 3 ? 5 : x - y > -2 ? 4 : x - y > -7 ? 3 : 2]); } for (const [x, y] of [[1, -2], [2, -2], [1, -1]]) I.px(ox + x, oy + y, HX[HX.length - 1]); I.outline(INK); return { img: I, ox, oy }; });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { ...pieces(), gob } });
void [go];
