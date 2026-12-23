// The Storm Magus (the magi of Phobos): the gold-masked weather-lord of the first atlas, drawn again. A calm gold face with two
// lit slits for eyes, a crest of storm-grey plumes swept back off its brow, a hood of royal blue, a polished steel crescent at
// his throat over a teal scarf, a royal robe bordered in gold with the lightning stitched white down the front of it, and a
// staff that ends in a claw of black iron, where the lightning comes when he calls. He stands very straight.
// The bones and the cloth are _magister.mjs; the fight is src/foes/redo/stormmagus.js.
import { ramped } from './_ramps.mjs';
import { robed, hands, disc, along, poly, stroke, splinters, skirtOf, downFront, hemOf, capeOf, skirtDownOf, capeDownOf, tipped, recolour, k, lay, shape, stamp, mk, key, add, sub, dir, clamp, lerp, R, Img, INK, PAL, puff } from './_magister.mjs';
const { PHOBOS: PH, HERO, ENV, FOES_ELEMENTS: FE } = PAL;
export const ROBE = PH.royal, GOLD = ENV.gold, BOLT = PH.spark, TEAL = HERO.coat, IRON = ENV.iron, STEEL = HERO.steel, WOOD = ENV.wood, PLUME = FE.gale;
const GLOW = new Set([BOLT[3], BOLT[4], BOLT[2], GOLD[4], GOLD[5], STEEL[4]]);
const HP = { k: INK, ...key({ abcde: [PLUME, 0] }), f: BOLT[3], ...key({ 1234: [PH.royal, 0] }), ...key({ pqrstu: [GOLD, 0] }), W: BOLT[4], w: BOLT[2] };
const LEVEL = mk(`
    ...........f........
    ...........ef.......
    .......f...def......
    .......ef..cdef.....
    ....f..def.bcdef....
    ....ef.cdef.cdeef...
    .f..def.cdeebcdde...
    .ef.bcdeabcddbcdd...
    ..def.bcdeabcdabcd..
    ...cdeabbcdabccbcd..
    ....bbcdabbcaabbcc..
    .....2aakqrsssttt...
    ....223kqrsssttttu..
    ...1223kqrssttttuu..
    ...1223kqkkkkkkstt..
    ...1233kqqkwWWkst...
    ..12233kqrsssssttu..
    ..12234kpqrssttttuu.
    ..12234kpqrrsstrst..
    ..112234kpqrskkktt..
    ...112234kpqrrssst..
    ....1122334kpqrst...
    .....112223344kk....
`, HP, [8, 20]);
// the light in the slit turned low (struck), and out
const low = (h) => recolour(h, new Map([[BOLT[4], BOLT[1]], [BOLT[2], BOLT[0]]])), dark = (h) => recolour(h, new Map([[BOLT[4], PH.royal[1]], [BOLT[2], INK]]));
const UP = tipped(LEVEL, -13, [[-8, -4], [-3, 1]]), DOWN = tipped(LEVEL, 15, [[-8, -4], [-3, 1]]);
export const HEAD = { level: LEVEL, up: UP, down: DOWN, wince: low(UP), spent: low(DOWN), out: dark(LEVEL), gone: dark(UP), sunk: dark(DOWN) };
// the steel cap on his near shoulder
const CAP = mk(`
    ...34455..
    .23345554.
    2234455543
    1223344433
    .112233321
    ..1111122.`, key({ 12345: [HERO.steel, 0] }), [5, 3]);

// ---- the staff: 56 px of oak bound in gold, and the claw: a spike between two hooked tines and two short ones
const POLE = 56;
export function claw(L, m, s0, hot = 0) {
  const T = hot ? [IRON[3], IRON[5], BOLT[2]] : [IRON[2], IRON[4], IRON[5]], l = m.lit;
  for (const g of [-1, 1]) { const A = T[g * l > 0 ? 1 : 0]; poly(L, m, [[s0, 0], [s0 + 1, g * 3], [s0 + 5, g * 5.8], [s0 + 10.4, g * 4.8], [s0 + 13, g * 2.8], [s0 + 9.6, g * 3.4], [s0 + 5.4, g * 3.8], [s0 + 2.8, g * 1.2]], A); poly(L, m, [[s0 + 4, g * 5], [s0 + 6.4, g * 8.4], [s0 + 6.6, g * 5.2]], A); }
  poly(L, m, [[s0 - 1, -1.6], [s0 + 6, -1.3], [s0 + 16, 0], [s0 + 6, 1.3], [s0 - 1, 1.6]], T[1]); along(L, m, s0, s0 + 14, 0.6, (s) => (s > s0 + 8 ? T[2] : 0));
}
export function staff(L, m, p) {
  along(L, m, 0, POLE, 1.05, (s, t) => (s < 2 ? GOLD[t * m.lit > 0 ? 4 : 2] : WOOD[(t * m.lit > 0 ? 4 : 2)]));
  for (const s of [20, 38]) along(L, m, s, s + 2, 1.6, (_, t) => GOLD[t * m.lit > 0 ? 4 : 2]);
  if (p.bare) return; along(L, m, POLE - 4, POLE + 0.6, 2, (s, t) => GOLD[t * m.lit > 0.5 ? 4 : t * m.lit > -0.6 ? 3 : 2]); claw(L, m, POLE + 1, p.ch || 0);
}
// ---- lightning: a broken path of straight runs, two px through its heart, one px of violet about it, forks where it turns
const H = (i, s, t = 0) => { const x = Math.sin(i * 127.1 + s * 311.7 + t * 74.7) * 43758.5453; return x - Math.floor(x); };
export function zig(L, a, b, seed, amp = 3, o = {}) {
  const d = sub(b, a), n = Math.max(2, R(Math.hypot(...d) / (o.run || 6))), l = Math.hypot(...d) || 1, w = [-d[1] / l, d[0] / l], P = [a]; for (let i = 1; i < n; i++) { const s = (i & 1 ? 1 : -1) * amp * (0.5 + 0.8 * H(i, seed)), t = i / n + (H(i, seed, 2) - 0.5) * 0.3 / n; P.push([a[0] + d[0] * t + w[0] * s, a[1] + d[1] * t + w[1] * s]); } P.push(b);
  const line = (p, q, c, dx = 0, dy = 0) => L.line(R(p[0]) + dx, R(p[1]) + dy, R(q[0]) + dx, R(q[1]) + dy, c), v = Math.abs(d[1]) >= Math.abs(d[0]) ? [1, 0] : [0, 1];
  if (o.thin !== 1) for (let i = 0; i + 1 < P.length; i++) { line(P[i], P[i + 1], BOLT[1], -v[0], -v[1]); line(P[i], P[i + 1], BOLT[1], 2 * v[0], 2 * v[1]); }
  if (o.fork !== 0) for (let i = 1; i + 1 < P.length; i++) if (H(i, seed, 5) < 0.42) { const s = i & 1 ? 1 : -1, e = [P[i][0] + w[0] * s * (4 + amp) + (d[0] / l) * 4, P[i][1] + w[1] * s * (4 + amp) + (d[1] / l) * 4]; line(P[i], e, BOLT[2]); }
  for (let i = 0; i + 1 < P.length; i++) { line(P[i], P[i + 1], BOLT[3], v[0], v[1]); line(P[i], P[i + 1], BOLT[4]); }
}
// the lightning gathered in the claw: a torn white heart between the tines, short arcs from tine to tine, and long forked strokes
// leaping off it, most of them the way he faces. r its size, j its turn; strokes: [[angle, length], ...]
const HEART = [[1, 0.72, 1.14, 0.8, 1.06, 0.66, 1, 0.76, 1.18, 0.7, 0.96, 0.8], [0.78, 1.12, 0.7, 1.02, 0.76, 1.16, 0.72, 1, 0.68, 1.08, 0.8, 1.04]];
export function heart(L, q, r, j = 0) { const H0 = HEART[j & 1]; for (const [k, c] of [[1, BOLT[1]], [0.78, BOLT[2]], [0.52, BOLT[3]], [0.3, BOLT[4]]]) L.poly(H0.map((h, i) => { const u = dir(i * 30 + j * 11); return add(q, u, Math.max(1, r * k * h)); }), c); }
export function strokes(L, q, l, j = 0) { l.forEach(([a, n], i) => { const u = dir(a), m = add(add(q, u, n * 0.55), [u[1], -u[0]], (i & 1 ? 1 : -1) * 2.4), e = add(q, u, n); zig(L, add(q, u, 3), m, i * 3 + j, 1.6, { run: 4, fork: 0 }); zig(L, m, e, i * 5 + j + 1, 1.8, { run: 4, fork: 0, thin: 1 }); if (n > 9) zig(L, m, add(m, dir(a + (i & 1 ? 46 : -46)), n * 0.42), i + j, 1, { run: 4, fork: 0, thin: 1 }); }); }

const S = {
  K: { w: 8, h: 54 }, len: 27.2, neck: 0.8, ri: 3, si: 2, ti: 4, trimW: 1, bell: 11, stiff: 0.15, foot: 62, B: { TH: 15, SH: 13.4, UA: 10, FA: 9.8 },
  ROBE, CAPE: ROBE, SLEEVE: BOLT, TRIM: GOLD, HANDS: hands(TEAL, 0), HANDSF: hands([TEAL[0], ...TEAL.slice(0, 4)], 0), HEAD, BOOT: PH.leather,
  cuff: (edge, kk, D) => [GOLD, (kk > 0 ? 4 : 3) - D, 0],
  IDLE: { hip: [0, 31.6], lean: -1, curl: 0, an: [17, 34], tw: 2, nh: 'fist', af: [10, 27], bf: 1, fh: 'limp', fn: [6.6, 0, 0], ff: [-3.4, 0, 0], st: 179, ch: 0 },
  keep: (c) => GLOW.has(c),
  // the border: a gold thread at the edge, and over it a gold line that runs in lightning's own points
  hem(x, b, u, L) { const v = (((Math.round(u) + 40) % 9) + 9) % 9, h = [2, 3, 4, 5, 6, 5, 4, 3, 2][v]; L.px(x, b, GOLD[v > 2 && v < 7 ? 4 : 3]); for (let j = 1; j < h - 1; j++) L.px(x, b - j, ROBE[v < 5 ? 1 : 2]); L.px(x, b - h + 1, GOLD[v < 5 ? 4 : 3]); if (v !== 4) L.px(x, b - h, GOLD[v < 4 ? 3 : 2]); },
  chem(x, b, u, L) { L.px(x, b, GOLD[((Math.round(u) % 5) + 5) % 5 < 3 ? 4 : 3]); L.px(x, b - 1, GOLD[2]); L.px(x, b - 2, ROBE[0]); },
  skirt: (c) => skirtOf(c, { w: 0.4, n: 3, hem: S.hem,
    split: (L) => downFront(L, c, 5, 6.2, 27, (_, [x, y], s) => { const z = s % 8, d = [-2, -1, 0, 1, 2, 1, 0, -1][z]; for (let q = -3; q <= 3; q++) L.px(x + q, y, q === -3 ? GOLD[2] : q === 3 ? GOLD[4] : ROBE[1]); if (s > 1 && s < 24) { L.px(x + d, y, BOLT[4]); L.px(x + d + (z < 4 ? -1 : 1), y, BOLT[3]); if (z === 4 || z === 0) L.px(x + d + (z ? -1 : 1), y + 1, BOLT[2]); } }, -1) }),
  breast(L, { m }) { shape(L, m, [[-5, 13.6], [0, 15], [5.6, 13.6], [7.4, 9], [7, 5], [6, 1, 1], [-5.4, 1, 1], [-6, 7]], ROBE, 3, { planes: [[2, [[-8, 15], [-2, 15], [-2.4, 0], [-8, 0]]], [4, [[5, 13], [8, 9], [7.6, 0], [5.2, 0], [5.4, 7]]]], lines: [[2, [[1, 10], [1.4, 2]]]] }); for (let y = 1.6; y < 9; y += 1) { const q = m(4, y); L.px(R(q[0]) - 2, R(q[1]), GOLD[2]); L.px(R(q[0]) + 2, R(q[1]), GOLD[4]); } },
  belt(L, { m }) { shape(L, m, [[-5.6, 3, 1], [6.6, 2.6, 1], [6.8, -0.6, 1], [-5.6, -0.2, 1]], GOLD, 3, { sharp: 1, top: 1, under: -2, planes: [[2, [[-7, 4], [-2, 4], [-2, -2], [-7, -2]]]] }); const b = m(4.2, 1), x = R(b[0]) - 2, y = R(b[1]) - 2; L.rect(x, y, 4, 5, GOLD[4]); L.hline(x, x + 3, y, GOLD[5]); L.rect(x + 1, y + 1, 2, 3, BOLT[1]); L.px(x + 2, y + 1, BOLT[3]); },
  cape: (c) => c.p.wing ? S.wing(c) : capeOf(c, { n: 2, LIN: ROBE, ln: 1, hem: S.chem, out: [[1, 0], [-5.6, 0.4], [-8, 6], [-9, 14], [-10.6, 23], [-13, 32], [-15.6, 39.4, 1], [-7.6, 40, 1], [-1.6, 39, 1], [-1, 26], [0, 12]],
    planes: [[1, [[-9, 2], [-7, 3], [-8.2, 14], [-10.8, 26], [-14, 41], [-20, 41], [-11, 22]]], [3, [[-6.6, 3], [-5.4, 3], [-7.4, 15], [-9.6, 27], [-12.2, 41], [-13.8, 41], [-10.6, 26], [-8, 14]]], [1, [[-4.6, 6], [-3.8, 6], [-6, 22], [-8.4, 41], [-10.4, 41], [-7.4, 22]]], [3, [[-3, 8], [-2, 8], [-3.8, 22], [-5, 41], [-7, 41], [-5.2, 22]]], [0, [[-1.2, 8], [0.4, 8], [-0.6, 24], [-0.8, 41], [-3.2, 41], [-2.8, 24]]]] }),
  wing(c) { const { st, p, g } = c, a = g.m(-3, 12), b = add(g.aN.wr, [0, 1]), h = 15 * p.wing + 4, w = (t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + 3 * Math.sin(Math.PI * t)], F = [[0, 33], [0.2, 32], [0.44, 28.4], [0.7, 24.6], [0.88, 21.4], [1.04, h]]; lay(st, (L) => { const o = (x, y) => [x, y];
    shape(L, o, [w(0), w(0.3), w(0.6), w(0.86), [b[0] - 1, b[1], 1], [b[0] - 3, b[1] + F[5][1], 1], ...F.slice(0, 5).reverse().map(([t, y]) => { const q = w(t); return [q[0] - 1.4, q[1] + y]; })], ROBE, 2, { planes: [[1, [w(0.1), [w(0.1)[0] - 1, w(0.1)[1] + 34], [w(0.34)[0] - 2, w(0.34)[1] + 34], w(0.36)]], [3, [w(0.4), [w(0.4)[0] - 3, w(0.4)[1] + 32], [w(0.56)[0] - 3, w(0.56)[1] + 32], w(0.52)]], [1, [w(0.6), [w(0.6)[0] - 3, w(0.6)[1] + 30], [w(0.78)[0] - 4, w(0.78)[1] + 30], w(0.72)]], [3, [w(0.84), [w(0.84)[0] - 3, w(0.84)[1] + 28], [b[0] - 4, b[1] + 26], [b[0] - 1, b[1]]]]], top: 1, back: 0, under: 0, front: 0 }); hemOf(L, R(b[1]) + 5, 0, (x, y, u) => S.chem(x, y, u, L)); }, { sep: INK }); },
  // the scarf in two rolls over both shoulders, its end down the back; the crescent hung over it
  mantle(c) { const { st, m, p } = c, tw = p.tw * 0.5, T = (l) => l.map(([x, y, q]) => [x + tw, y, q]);
    lay(st, (L) => { shape(L, m, T([[-5, 15.4], [0, 16], [5, 15], [8.4, 11], [9.6, 7], [6, 5.4], [1, 5], [-4, 5.6], [-9.4, 5], [-9.8, 9], [-8, 13.4]]), ROBE, 3, { planes: [[2, T([[-12, 12], [-6, 12], [-5, 4], [-12, 4]])], [4, T([[-8, 14], [-5, 15.4], [-6, 9], [-8, 6], [-9, 9]])], [4, T([[6, 13], [9, 10], [10, 6], [8, 6]])]], lines: [[1, T([[-3, 10], [-4, 5]])], [1, T([[3, 9], [4.6, 5]])]], top: 1, back: -1, under: 0 }); }, { sep: INK });
    lay(st, (L) => { shape(L, m, T([[-5.4, 16.4], [0, 14], [6.4, 12], [8, 8.6], [5, 7], [0, 8], [-5, 10.6], [-8, 13.6]]), TEAL, 3, { planes: [[2, T([[-9, 13], [-4, 10.4], [2, 8], [8, 7.4], [8, 5], [-9, 8]])], [4, T([[-5, 15.6], [0, 13.6], [6, 11.6], [7, 10], [0, 12], [-6, 14.2]])]], lines: [[1, T([[-6.6, 13.2], [-1, 10.8], [6, 9.2]])]], top: 0, back: 0, under: -1 }); }, { sep: INK }); },
  over(c) { const { st, m, p } = c, tw = p.tw * 0.5; if (!p.armOut) S.cap(c); lay(st, (L) => { const J = (x, y) => m(1.8 + tw + x, 8.6 + y);
    shape(L, J, [[-7.4, 5, 1], [-6.4, 0.6], [-3.4, -3], [0.4, -4.2], [4, -3], [6.4, 0], [7.4, 4, 1], [4.6, 1.8], [1.2, 0.2], [-2.4, 0.8], [-5, 2.6]], STEEL, 2, { planes: [[1, [[-8, 5], [-7, 0], [-3.6, -4], [-1, -5], [-3, -1.4], [-5.4, 1.4]]], [3, [[0, -0.2], [4.4, 1.6], [7.6, 4.4], [6.6, 0.2], [4, -2.2], [0.8, -2.8]]], [4, [[1.4, -1], [3.6, -0.4], [3.8, -1.6], [1.6, -2.2]]]], top: 1, back: 0, under: 0, front: 0 });
    for (let t = 0; t <= 1.001; t += 0.03) { const x = lerp(-6.6, 6.6, t), y = -4.3 + 0.105 * x * x, q = J(x, y); L.px(R(q[0]), R(q[1]), GOLD[t < 0.3 ? 2 : t < 0.55 ? 3 : 4]); } }, { sep: INK }); },
  edge: [GOLD[4], GOLD[3], ROBE[1], GOLD[3]], cedge: [GOLD[4], GOLD[2]], capeDown: (c) => capeDownOf(c),
  skirtDown: (c) => skirtDownOf(c, { front: (L, at) => { for (let t = 0; t <= 1; t += 0.05) { const q = at(t), x = R(q[0]), y = R(q[1]), z = Math.round(t / 0.05) % 6, d = [0, 1, 2, 2, 1, 0][z]; L.rect(x, y - 1, 1, 5, ROBE[1]); L.px(x, y - 2, GOLD[4]); L.px(x, y + 4, GOLD[2]); L.px(x, y + d, BOLT[4]); L.px(x, y + d + 1, BOLT[3]); } } }),
  cap(c) { const e = sub(c.g.aN.el, c.g.SN), n = Math.hypot(...e) || 1, q = c.p.armOut ? add(c.g.SN, [e[0] / n, e[1] / n], 3.4) : add(c.g.SN, [-2.2, -0.6]); lay(c.st, (L) => stamp(L, CAP, q), { sep: INK }); },
  staff, tip: (c) => c.g.staff(POLE + 14), anch: (c) => ({ tailN: c.cp(-12, 38), tailF: c.cp(-7, 38), flap: c.m(-6.4, 12), ktail: c.m(-4, 2) }),
};
const M = robed(S), { spring } = M, EIGHT = [0, 1, 2, 3, 4, 5, 6, 7];
export const { rig, paint, K } = M;
const top = (c, n = 9) => c.g.staff(POLE + n), ox = (c, x, y) => [c.ox + x, c.oy - y];
// the charge: the strokes and the heart behind the tines, the arcs between them before
const WILD = [[[122, 13], [78, 10], [196, 9]], [[104, 15], [150, 11], [58, 9], [232, 8]], [[132, 12], [88, 14], [170, 9]]];
const charge = (r, j, wild = 1) => ({ before: (c) => lay(c.st, (L) => { const q = top(c, 8); if (wild) strokes(L, q, WILD[j % 3].map(([a, n]) => [a, n * wild]), j); heart(L, q, r, j); }), light: (c) => lay(c.st, (L) => { const m = c.g.staff, P = POLE + 1; for (const [s0, t0, s1, t1] of j & 1 ? [[12, -3, 13, 3], [6, 5, 14, 0]] : [[13, -3, 9, 4], [7, -5, 15, 0]]) zig(L, m(P + s0, t0), m(P + s1, t1), j * 7 + s0, 1.6, { run: 3, fork: 0, thin: 1 }); }) });
// lightning running between the claw and his lifted hand: from the thumb's root to the ball
const leap = (j, r) => (c) => { lay(c.st, (L) => { const a = add(c.g.aN.wr, [2, -6]), b = top(c, 12), m = [lerp(a[0], b[0], 0.46), Math.min(a[1], b[1]) - 13]; zig(L, a, m, j * 3 + 1, 3, { run: 6 }); zig(L, m, b, j * 5 + 2, 3, { run: 6 }); }); if (r) lay(c.st, (L) => { heart(L, top(c, 12), r, j); }); };
const crackle = (j, n, r = 9, a0 = 150) => (c) => lay(c.st, (L) => { const a = add(c.g.aN.wr, [2, -3]); for (let i = 0; i < n; i++) zig(L, a, add(a, dir(a0 + i * 38 + ((j * 23) % 40)), r + (i & 1) * 4), i * 5 + j, 2.4, { run: 4, fork: 0, thin: 1 }); });
// ---- the wind off him: broken streaks running out past his palm, thinning, with no ink about them (they are laid on the finished
// key); they only ever go out, and a curl breaks off two of them. j: how far they have gone
const WIND = [[45, 17, 0, 0], [40, 22, 9, 1], [32, 14, 3, 0], [27, 24, 12, 0], [20, 16, 1, 1], [14, 21, 8, 0], [7, 18, 4, 0]];
const gale = (j) => (I, c) => { const x0 = [24, 32, 42, 54][j]; for (const [i, [y, n, d, cu]] of WIND.entries()) { const a = x0 + d, e = Math.min(86, a + n * [1, 1.1, 0.9, 0.6][j]); if (e - a < 5) continue; let py = null; for (let x = a; x < e; x++) { const t = (x - a) / (e - a), gap = ((x + i * 5) % 13) > 10 && t > 0.3; if (gap) continue; const Y = c.oy - y - R(Math.sin(x * 0.11 + i * 1.7) * 1.4), X = c.ox + x; I.px(X, Y, t < 0.14 ? PLUME[3] : t < 0.7 ? BOLT[3] : PLUME[4]); if (t > 0.16 && t < 0.72) I.px(X, Y + 1, PLUME[3]); py = Y; }
  if (cu && j < 3 && py !== null) for (const [x, y, n] of [[0, -1, 2], [2, -2, 1], [2, -3, 1]]) I.rect(c.ox + R(e) + x, py + y, n, 1, y > -3 ? PLUME[4] : PLUME[3]); } for (let i = 0; i < 4; i++) { const x = x0 + 8 + ((i * 13) % 26), y = 10 + ((i * 11 + j * 3) % 30); I.rect(c.ox + x, c.oy - y, 2, 1, PLUME[2]); I.px(c.ox + x + 1, c.oy - y - 1, PLUME[3]); } };
const HOLD = { hip: [-1.4, 32], lean: -7, curl: -3, head: 'up', stF: 1, an: [-14.6, 44], bn: -1, armOut: 1, nh: 'open', af: [19.6, 55.6], low: 4, reach: 1.12, bf: -1, fh: 'fist', st: 177, gr: 25, fn: [7.6, 0, 0], ff: [-5.4, 0, 0], ch: 1 };
const LEVELLED = { hip: [4, 29], lean: 17, curl: 3, stF: 1, af: [27, 39], fh: 'fist', st: 98, gr: 25, ch: 1, an: [-13, 34], bn: -1, armOut: 1, nh: 'open', fn: [11, 0, 0], ff: [-7.4, 0, 20] };
const CALL = { hip: [-1, 31.6], lean: -8, curl: -4, head: 'up', stF: 1, stt: [22, 0.6], af: [21.4, 38], reach: 1.04, fh: 'fist', an: [-18, 54.6], bn: -1, armOut: 1, nh: 'claw', fn: [6.4, 0, 0], ff: [-6, 0, 0], ch: 1 };
const SEND = { hip: [2.4, 30.4], lean: 7, curl: 1, stF: 1, stt: [22, 0.6], af: [22.4, 33], fh: 'fist', an: [30, 41], rn: 1.26, bn: -1, armOut: 1, nh: 'halt', fn: [9.4, 0, 0], ff: [-6.6, 0, 12], ch: 1 };
const SWEPT = { hip: [2.6, 30], lean: 8, curl: 2, stF: 1, stt: [22, 0.6], af: [22.4, 32], fh: 'fist', an: [30, 40.6], rn: 1.26, bn: -1, armOut: 1, nh: 'halt', fn: [9.8, 0, 0], ff: [-8, 0, 12] };
export const clips = {
  // he hardly stirs: his chin is up, his chest fills, and now and then a thread of light runs round the claw
  idle: { loop: 1, keys: spring(EIGHT.map((j) => { const b = [0, 0.3, 0.7, 1, 1, 0.6, 0.2, 0][j]; return k(7, { hip: [0, 31.6 - b * 0.6], curl: b * 1.4, tw: 2 + b * 0.4, hy: [0, 0, -0.3, -0.6, -0.6, -0.2, 0.1, 0][j], an: [17, 34 - b * 0.6], af: [10 + b * 0.4, 27 - b * 0.4], stt: [16.4, 0.6], light: j === 3 || j === 4 ? (c) => lay(c.st, (L) => { const q = top(c, 6); zig(L, add(q, [-5, j === 3 ? 2 : -3]), add(q, [6, j === 3 ? -5 : 3]), j + 2, 2, { run: 4, fork: 0, thin: 1 }); }) : 0 }); }), true) },
  walk: { loop: 1, keys: spring(EIGHT.map((j) => { const q = M.step(j, 3.5); return k(5, { ...q, lean: 3, curl: 1, an: [17.6 - q.c * 1.4, 34.6 + Math.abs(q.c) * 0.5 + q.sy0 * 0.4], af: [8.4 + q.c * 3, 27], stt: [17.4 + q.sx0, 0.6 + q.sy0] }); }), true, { ca: -13 }) },
  back: { loop: 1, keys: spring([0, 7, 6, 5, 4, 3, 2, 1].map((j) => { const q = M.step(j, 3.5); return k(5, { ...q, lean: -5, curl: 1, an: [17 - q.c, 35 + q.sy0 * 0.4], af: [20 + q.c, 42], fh: 'halt', stt: [16.6 + q.sx0, 0.6 + q.sy0] }); }), true, { ca: -4 }) },
  jump: { keys: spring([
    k(4, { hip: [0, 25.4], lean: 13, curl: 6, head: 'down', an: [18.6, 29], af: [12, 24], fn: [6.4, 0, 0], ff: [-6, 0, 10], cape: [-26, -20, -14, -12] }), k(4, { hip: [0, 33], lean: 1, curl: -1, head: 'up', an: [15, 43], st: 172, gr: 33, af: [12, 38], fh: 'open', fn: [5, 6, 12], ff: [-5, 3, 38], cape: [-5, -3, -1, 0] }),
    k(4, { hip: [0, 32], lean: 2, curl: 3, an: [16, 45], st: 176, gr: 35, af: [-7, 45], bf: -1, fh: 'open', fn: [7, 4, -10], ff: [-4, 8, 18], ca: -40 })]) },
  land: { keys: spring([k(4, { hip: [0, 23], lean: 16, curl: 8, head: 'down', an: [20, 26], af: [13, 20], fn: [8, 0, 0], ff: [-8, 0, 10], ca: -34, dust: [[-15, 3], [16, 3]] }), k(5, { hip: [0, 28.6], lean: 6, curl: 4, an: [16.4, 32], af: [11, 26], fn: [6.8, 0, 0], ff: [-5.6, 0, 0], ca: -8 })]) },
  // the staff goes up in the far hand and the storm comes into the claw of it, his other arm thrown out behind him to the sky
  // (held); then the claw is brought down level at the man, and the bolt falls where the mark was
  cast: { ev: { 1: 'mark', 4: 'lock', 6: 'bolt' }, pt: { 1: [19, -86], 4: [20, -92], 6: [58, -44] }, keys: spring([
    k(3, { hip: [-0.4, 31.4], lean: 1, curl: 1, af: [16.4, 41], fh: 'fist', fhOver: 1 }), k(5, { ...HOLD, hip: [-0.6, 31.6], lean: -3, curl: -1, head: 'level', an: [-6, 32], af: [19, 47], gr: 26, st: 178, ...charge(3, 1, 0) }),
    k(6, { ...HOLD, hip: [-1, 31.9], lean: -5, an: [-12.6, 38], af: [19.6, 52.6], ...charge(5, 2, 0.6) }), k(9, { ...HOLD, ...charge(9, 0, 1.5) }), k(9, { ...HOLD, hip: [-1.7, 31.9], lean: -8, an: [-15.6, 46], af: [19.4, 56.2], ...charge(10, 1, 1.6) }),
    k(3, { ...HOLD, hip: [1.6, 31], lean: 5, curl: 0, head: 'level', an: [-13, 40], af: [23.4, 51], st: 142, gr: 25, fn: [10, 3, -10], ff: [-6.4, 0, 8], ...charge(8.4, 2, 1.2), ca: 4 }), k(4, { ...LEVELLED, ...charge(10, 3, 1.6) }), k(4, { ...LEVELLED, hip: [4.2, 28.6], af: [27, 38], ...charge(7, 4, 1) }),
    k(4, { ...LEVELLED, hip: [3.8, 28.8], af: [26, 36.6], st: 100, an: [-10, 30], ...charge(3, 5, 0) }), k(4, { hip: [2.4, 29.6], lean: 10, curl: 3, stF: 1, af: [21, 36], fh: 'fist', st: 136, gr: 30, an: [4, 30], nh: 'limp', fn: [10, 0, 0], ff: [-6.6, 0, 8] }), k(4, { hip: [1.2, 30.8], lean: 4, curl: 1, an: [16, 33], af: [17, 40], fh: 'fist', fhOver: 1, st: 172, fn: [7.4, 1.6, -8], ff: [-4.6, 0, 0] }), k(4, { hip: [0.4, 31.4], lean: 0, an: [15.6, 33.8], af: [11.6, 29], st: 178 })]) },
  // the staff planted, his near hand clawed at the sky, and the lightning going from it to the claw and back while a
  // thunderhead comes together over him (held); then the hand is thrown forward and the storm goes where it points
  kite: { ev: { 2: 'up', 5: 'live' }, pt: { 2: [-4, -72], 5: [33, -43] }, keys: spring([
    k(3, { hip: [-0.4, 31.4], lean: 1, an: [8, 33], nh: 'fist', stF: 1, stt: [18.6, 2], af: [18, 38], fh: 'fist' }), k(3, { ...CALL, hip: [-0.8, 31.6], lean: -4, curl: -2, head: 'level', an: [-13, 44], nh: 'open', ch: 0, stt: [21, 0.6] }), k(4, { ...CALL, an: [-17, 50], light: crackle(0, 2) }),
    k(10, { ...CALL, light: leap(0, 4) }), k(10, { ...CALL, hip: [-1.4, 31.5], lean: -9, an: [-18.6, 55.2], light: leap(1, 5) }), k(8, { ...SEND, light: crackle(1, 3, 10, 60) }), k(8, { ...SEND, hip: [2.6, 30], an: [30.4, 40.4], light: crackle(2, 3, 9, 60) }), k(8, { ...SEND, hip: [2.2, 30.3], an: [29.6, 41.4], light: crackle(3, 2, 9, 60) }), k(8, { ...SEND, hip: [2, 30.4], an: [29, 40.6], light: crackle(4, 2, 9, 60) }),
    k(6, { ...SEND, hip: [1.6, 30.6], lean: 4, an: [25, 38], nh: 'open', rn: 1.1, ch: 0, light: crackle(5, 1, 6, 90) }), k(5, { hip: [1, 31], lean: 3, an: [16.6, 35], nh: 'palm', stF: 1, stt: [22, 0.6], af: [21.6, 36], fh: 'fist', fn: [7.4, 1.6, -8], ff: [-4.6, 0, 0] }), k(4, { hip: [0.4, 31.4], an: [15.8, 34], stt: [18.4, 2], af: [17.4, 41], fh: 'fist', fhOver: 1 }), k(4, { an: [17, 34], stt: [16.4, 0.6], af: [11.6, 30] })]) },
  // the cape gathered behind him in his fist; then the arm swept across, and the wind goes out from under it
  gust: { ev: { 2: 'blow' }, pt: { 2: [30, -44] }, keys: spring([
    k(3, { hip: [-1, 31.2], lean: -5, curl: 1, tw: -2, an: [-11, 36], nh: 'fist', armOut: 1, bn: -1, stF: 1, stt: [20, 1.6], af: [19, 37], fh: 'fist', wing: 0.6 }), k(4, { hip: [-3, 29.4], lean: -14, curl: 0, tw: -3, head: 'up', an: [-21, 41], rn: 1.04, nh: 'fist', armOut: 1, bn: -1, stF: 1, stt: [22, 0.6], af: [16.6, 36], reach: 1.08, fh: 'fist', fn: [7.4, 2, -10], ff: [-8.4, 0, 0], wing: 1 }),
    k(3, { ...SWEPT, tw: 3, cape: [-64, -72, -76, -70], after: gale(0) }), k(5, { ...SWEPT, cape: [-58, -70, -80, -84], after: gale(1) }), k(5, { ...SWEPT, hip: [2.4, 30.2], an: [29.6, 41.4], cape: [-56, -64, -74, -84], after: gale(2) }), k(5, { ...SWEPT, hip: [2.2, 30.2], lean: 6, an: [28.4, 39.4], cape: [-46, -52, -58, -66], after: gale(3) }),
    k(4, { hip: [1.2, 30.8], lean: 3, an: [17, 36], nh: 'open', stF: 1, stt: [22, 0.6], af: [21.4, 34], fh: 'fist', fn: [7.4, 1.6, -8], ff: [-5, 0, 0], cape: [-30, -30, -28, -30] }), k(4, { hip: [0.4, 31.4], an: [15.4, 34], stt: [17, 2], af: [16, 40], fh: 'fist', fhOver: 1, cape: [-14, -12, -9, -8] })]) },
  hurt: { keys: spring([
    k(4, { hip: [-2, 31], lean: -14, curl: -6, tw: -1, head: 'wince', an: [12.6, 38], st: 188, gr: 37, af: [15, 45], fh: 'open', fn: [5.6, 3, -16], ff: [-7, 0, 0] }), k(4, { hip: [-4.6, 29.4], lean: -20, curl: -6, head: 'wince', an: [10.6, 38], st: 195, gr: 37, af: [11, 50], fh: 'open', fn: [3.4, 5, -24], ff: [-10, 0, 0], cape: [-2, -8, -14, -10] }),
    k(4, { hip: [-4.4, 27.8], lean: 4, curl: 9, head: 'spent', an: [13, 31], st: 184, af: [8, 34], fh: 'fist', farOver: 1, fn: [3.4, 0, 0], ff: [-10.6, 0, 4], cape: [-26, -20, -14, -11] }), k(4, { hip: [-3, 28], lean: 11, curl: 9, head: 'down', an: [16, 30], st: 181, af: [8, 32], fh: 'fist', farOver: 1, fn: [4, 0, 0], ff: [-9, 0, 4], cape: [-30, -22, -15, -11] }),
    k(4, { hip: [-1, 30.4], lean: 4, curl: 4, an: [15, 33], st: 180, af: [10.4, 28], fn: [5, 0, 0], ff: [-6, 0, 0], cape: [-13, -9, -5, -3] })]) },
  // the light goes out of the mask; the staff goes one way and he the other
  death: { keys: M.fall([4, 4, 5, 5, 5, 5, 5, 6, 7, 17], [{ an: [12.6, 38], st: 188, gr: 37, light: (c) => lay(c.st, (L) => { const q = top(c, 6); strokes(L, q, [[112, 13], [70, 10]], 3); }) }, { an: [15.4, 32], st: 181, af: [9, 36], farOver: 1, head: 'spent' }, { head: 'sunk', an: [12, 27], nh: 'open', lost: [17, 0.8, 166], af: [6, 33], farOver: 1, fh: 'fist' }, { lost: [19, 0.8, 142], head: 'gone' }, { lost: [20, 1, 114] }, { lost: [20, 1.6, 95], dust: [[-50, 4], [-56, 2.6], [84, 3]] }, { lost: [20, 1.8, 91] }]) },
};
// ---- what he calls down. mark: a crackling ring under him; bolt: the stroke itself, two frames whole and one going out;
// kite: the thunderhead, its belly lit, that drags the lightning along the street
const mark = (v) => { const im = new Img(32, 18), q = [15, 14]; for (let x = -12; x <= 12; x++) { const y = Math.sqrt(1 - (x / 12.5) ** 2) * 3; if ((x + 24 + v * 3) % 7 < 5) { im.px(q[0] + x, R(q[1] + y - 1), BOLT[3]); im.px(q[0] + x, R(q[1] - y), BOLT[1]); } } for (const [x, h, s] of v ? [[-10, 7, 1], [-2, 10, 4], [7, 8, 9]] : [[-7, 9, 2], [2, 7, 6], [10, 9, 3]]) zig(im, [q[0] + x, q[1]], [q[0] + x + 1, q[1] - h], s, 2, { run: 3, fork: 0 }); im.rect(q[0] - 3, q[1], 6, 1, BOLT[4]); im.outline(INK); return { img: im, ox: 15, oy: 14 }; };
const bolt = (v) => { const im = new Img(40, 164), x = 20; if (v < 2) { const A = [x + [6, -7][v], 2], B = [x + [-5, 6][v], 54], C = [x + [6, -4][v], 104]; zig(im, B, [x + [-15, 16][v], 86], 7 + v, 3, { run: 8, thin: 1, fork: 0 }); zig(im, C, [x + [15, -13][v], 128], 3 + v, 3, { run: 8, thin: 1, fork: 0 }); for (const [a, b, s] of [[A, B, 2], [B, C, 5], [C, [x, 159], 8]]) { zig(im, a, b, s + v * 11, 5, { run: 11, fork: 0 }); zig(im, add(a, [1, 0]), add(b, [1, 0]), s + v * 11, 5, { run: 11, fork: 0 }); } for (const [a, r] of [[-68, 13], [-40, 9], [-88, 15], [68, 14], [38, 9], [88, 15]]) { const u = [Math.sin((a * Math.PI) / 180) * r, -Math.cos((a * Math.PI) / 180) * r]; zig(im, [x, 158], [x + u[0], 158 + Math.min(0, u[1])], R(a + v * 7), 2, { run: 4, fork: 0, thin: 1 }); } disc(im, [x + 0.5, 157], 4, [[1, 0, 0, BOLT[3]], [0.6, 0, 0, BOLT[4]]]); }
  else { let p = [x + 5, 4]; for (let i = 0; i < 13; i++) { const q = [x + (i & 1 ? -1 : 1) * (3 + H(i, 4) * 6), 4 + (i + 1) * 11.7]; if (i % 3 !== 1) { im.line(R(p[0]), R(p[1]), R(q[0]), R(q[1]), BOLT[i % 3 ? 1 : 2]); im.line(R(p[0]) + 1, R(p[1]), R(q[0]) + 1, R(q[1]), BOLT[1]); } p = q; } im.rect(x - 7, 158, 15, 1, BOLT[2]); }
  im.outline(INK); return { img: im, ox: 20, oy: 159 }; };
const cloud = (v) => { const im = new Img(34, 26), L = new Img(34, 26), T = [PH.storm[1], PH.storm[2], PH.storm[3], PH.storm[4], PH.storm[5]], P = v ? [[8, 14, 5], [14, 9.6, 6], [21, 9, 6.6], [27, 13.6, 4.8], [17.4, 14, 6]] : [[7.4, 13.4, 4.8], [13, 9, 6], [20.4, 9.6, 6.6], [26.4, 14, 5], [17, 14, 6]];
  for (const [x, y, r] of P) disc(L, [x, y], r, [[1, 0, 0, T[1]]]); const up = (d, c, k) => { const K = new Img(34, 26); for (const [x, y, r] of P) disc(K, [x + d * 0.5, y - d], r * k, [[1, 0, 0, c]]); for (let i = 0; i < K.d.length; i++) if (K.d[i] && L.d[i]) L.d[i] = K.d[i]; }; up(1.6, T[2], 0.96); up(4, T[3], 0.72); up(5.4, T[4], 0.42);
  for (let x = 4; x < 30; x++) { let b = -1; for (let y = 25; y > 8; y--) if (L.a(x, y)) { b = y; break; } if (b > 0) { L.px(x, b, BOLT[(x + v * 3) % 5 < 2 ? 2 : 1]); L.px(x, b - 1, T[0]); } } zig(L, [v ? 12 : 22, 13], [v ? 23 : 11, 16], 4 + v, 2, { run: 4, fork: 0, thin: 1 }); L.outline(INK); im.blit(L, 0, 0); return { img: im, ox: 17, oy: 13 }; };
// where he can be struck, key by key: the boxes the fight has always had (one box: the same in every key)
const BODY = {idle: [-8, -54, 16, 54], walk: [-8, -54, 16, 54], back: [-8, -54, 16, 54], jump: [-8, -54, 16, 54], land: [-8, -54, 16, 54], cast: [-8, -54, 16, 54], kite: [-8, -54, 16, 54], gust: [-8, -54, 16, 54], hurt: [-8, -54, 16, 54], death: [-8, -54, 16, 54]};
for (const [n, b] of Object.entries(BODY)) clips[n].body = typeof b[0] === 'number' ? clips[n].keys.map(() => b) : b;
export function bakeKind() { return ramped({ clips: M.bake(clips), shots: { mark: [mark(0), mark(1)], bolt: [bolt(0), bolt(1), bolt(2)], kite: [cloud(0), cloud(1)] } }); }
