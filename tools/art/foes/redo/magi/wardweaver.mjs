// The Ward-weaver (the magi of Phobos): the blindfolded warden of the first atlas, drawn again. A tiara cut like a kite with a
// green stone in its heart, her eyes bound in blue, a close teal hood; three long ivory blades of a wing laid over her shoulder
// and standing behind her head; a teal gown bordered in blue water, chevrons of magenta falling down the front of it, a cape
// striped in ivory. She carries nothing: what she works with is the thread of violet light strung between her hands.
// The bones and the cloth are _magister.mjs; the fight is src/foes/redo/wardweaver.js.
import { ramped } from './_ramps.mjs';
import { frameAt, robed, hands, disc, hoop, along, poly, stroke, splinters, skirtOf, downFront, capeOf, skirtDownOf, capeDownOf, tipped, recolour, k, lay, shape, stamp, mk, key, add, sub, dir, clamp, lerp, R, Img, INK, PAL, puff } from './_magister.mjs';
const { PHOBOS: PH, HERO } = PAL;
export const ROBE = HERO.coat, WATER = PH.frost, IVORY = PH.bone, RUNE = PH.rune, LEAD = PH.plate;
const GLOW = new Set([RUNE[2], RUNE[3], RUNE[4]]);
const HP = { k: INK, ...key({ abcdef: [WATER, 0] }), G: ROBE[3], J: ROBE[5], ...key({ 12345: [ROBE, 0] }), ...key({ stuv: [HERO.skin, 0] }), R: PH.blood[3] };
const LEVEL = mk(`
    .........f..........
    ........eff.........
    ........dff.........
    .......cdeef........
    ......bcdGeff.......
    .....bbcGJGeff......
    ....abbGJJJGeef.....
    .....abcGJGdde......
    ......abcGcdd.......
    ....23.abccd........
    ...2334kabcvv.......
    ..12334kkauuvv......
    ..12234bccddeef.....
    ..12234abccddee.....
    ..12234kstuuuvv.....
    ..12234ktuuuuuvv....
    ..12234kttuuuuv.....
    ..112234ktuuRR......
    ...12234kstuuuv.....
    ...112234ksttu......
    ....1122344k........
    ......1122..........`, HP, [7, 20]);
const UP = tipped(LEVEL, -13, [[-8, -1]]), DOWN = tipped(LEVEL, 15, [[-8, -1]]);
export const HEAD = { level: LEVEL, up: UP, down: DOWN, wince: UP, spent: DOWN, out: LEVEL };

// ---- her thread: a sagging line of light with beads on it, no two gaps alike. a, b frame px; sag px down (minus: up); hot 0..2
export function thread(L, a, b, sag = 3, hot = 0, beads = [0.18, 0.4, 0.66, 0.86]) {
  const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.abs(sag)) * 2, at = (t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + sag * 4 * t * (1 - t)];
  for (let i = 0; i <= n; i++) { const q = at(i / n); L.px(R(q[0]), R(q[1]), RUNE[hot > 1 ? 3 : 2]); }
  for (const t of beads) { const q = at(t), x = R(q[0]), y = R(q[1]); L.rect(x, y, 2, 2, RUNE[hot ? 3 : 2]); L.px(x + 1, y, RUNE[4]); if (hot > 1) { L.px(x - 1, y, RUNE[2]); L.px(x + 2, y + 1, RUNE[2]); } }
}
const blade = (L, m, pts, i) => shape(L, m, pts, IVORY, i, { top: 1, back: 0, under: -1, front: 0 });
const S = {
  K: { w: 8, h: 54 }, len: 26.4, neck: 0.8, ri: 3, si: 1, ti: 4, bell: 9, stiff: 0.13, foot: 62, B: { TH: 14.6, SH: 13, UA: 9.6, FA: 9.4 },
  ROBE, CAPE: ROBE, SLEEVE: RUNE, TRIM: WATER, HANDS: hands(HERO.skin, 0), HANDSF: hands([HERO.skin[0], HERO.skin[1], HERO.skin[1], HERO.skin[2], HERO.skin[3]], 0), HEAD, BOOT: PH.leather,
  cuff: (edge, kk, D) => [IVORY, (edge ? 4 : 3) - D, 0],
  IDLE: { hip: [0, 30.4], lean: 3, curl: 4, an: [12, 29], tw: 1, nh: 'pinch', af: [20.4, 46], bf: 1, fh: 'over', fn: [6.4, 0, 0], ff: [-3.6, 0, 0], th: [2, 0] },
  keep: (c) => GLOW.has(c),
  // blue water at her feet: a lit line running in waves over two darker bands
  hem(x, b, u, L) { const v = ((Math.round(u) % 7) + 7) % 7, h = [5, 5, 6, 7, 7, 6, 5][v]; for (let j = 0; j < h; j++) L.px(x, b - j, WATER[j === h - 1 ? 5 : j === h - 2 ? 4 : j > 2 ? 3 : j === 1 ? 4 : 2]); },
  chem(x, b, u, L) { const v = ((Math.round(u) % 5) + 5) % 5; L.px(x, b, WATER[4]); L.px(x, b - 1, WATER[v < 3 ? 5 : 4]); L.px(x, b - 2, WATER[2]); },
  skirt: (c) => skirtOf(c, { w: 0.6, n: 2, hem: S.hem,
    split: (L) => downFront(L, c, 5, 6.4, 20, (_, [x, y], s) => { const z = s % 6, n = [3, 2, 1, 0][z]; if (s < 1 || n === undefined) return; if (z < 4) { L.px(x - n, y, RUNE[2]); L.px(x + n, y, RUNE[3]); if (z < 3) { L.px(x - n + 1, y, RUNE[1]); L.px(x + n - 1, y, RUNE[n > 1 ? 2 : 3]); } } }, -1) }),
  breast(L, { m }) { shape(L, m, [[-4.8, 13.4], [0, 14.8], [5.2, 13.4], [7.2, 9.6], [6.4, 5], [5.4, 1, 1], [-5, 1, 1], [-5.4, 7]], ROBE, 2, { planes: [[1, [[-8, 15], [-2, 15], [-2.4, 0], [-8, 0]]], [3, [[4.6, 13], [8, 9], [7, 0], [4.4, 0], [4.8, 7]]]] }); },
  belt(L, { m }) { shape(L, m, [[-5.2, 2.8, 1], [6, 2.4, 1], [6.2, -0.4, 1], [-5.2, 0, 1]], PH.leather, 3, { sharp: 1, top: 1, under: -1 }); const b = m(4.4, 1.2), x = R(b[0]), y = R(b[1]); L.rect(x - 2, y - 1, 5, 3, WATER[4]); L.rect(x - 1, y - 2, 3, 5, WATER[4]); L.hline(x - 1, x + 1, y - 2, WATER[5]); L.rect(x, y - 1, 1, 3, ROBE[5]); L.px(x - 1, y, ROBE[4]); L.px(x + 1, y, ROBE[4]); },
  cape: (c) => capeOf(c, { n: 2, LIN: ROBE, ln: 0, hem: S.chem, out: [[1, 0], [-5, 0.4], [-7.8, 6], [-9.4, 14], [-11.8, 23], [-14.8, 31], [-17.6, 37.4, 1], [-8.4, 38, 1], [-2, 37, 1], [-1, 26], [0, 12]],
    planes: [[1, [[-9, 2], [-7, 3], [-8.4, 14], [-11.8, 26], [-15.8, 39], [-22, 39], [-12, 22]]], [3, [[-6.8, 3], [-5.6, 3], [-7.6, 15], [-10.6, 27], [-13.6, 39], [-15.2, 39], [-11.6, 26], [-8.2, 14]]], [4, [[-7.4, 2], [-5, 2], [-7.2, 16], [-9.4, 27], [-13, 26], [-10.4, 15]], IVORY], [2, [[-7.4, 2], [-6.6, 2], [-9, 15], [-11.6, 26.6], [-13, 26], [-10.4, 15]], IVORY], [3, [[-4, 6], [-2.4, 6], [-4.4, 20], [-6, 33], [-9, 32.4], [-6.6, 20]], IVORY], [0, [[-1, 8], [0.4, 8], [-0.8, 24], [-1, 39], [-2.8, 39], [-2.2, 24]]]] }),
  // the collar: a roll of ivory cloth hugging the back of the hood, no higher than her blindfold
  // (it goes with the head, whichever way the head goes)
  before(c) { const { st, p, g } = c; if (c.flat) return; const h = frameAt(g.nk, { up: -13, wince: -13, down: 15, spent: 15 }[p.head] || 0); lay(st, (L) => { shape(L, h, [[-1, -4, 1], [-5, -3.6], [-7.6, -1], [-8.6, 2.6], [-8.2, 6], [-6.4, 8.8, 1], [-4, 8.4], [-4.6, 6], [-4.8, 3.2], [-3.6, 0.6]], IVORY, 3, { planes: [[2, [[-10.6, -3], [-7.2, -1.4], [-7.4, 3.4], [-6.6, 7.6], [-10.6, 9.4]]]], top: 1, back: -1, under: -1, front: 0 }); }, { sep: INK }); },
  mantle(c) { const { st, m, p } = c, tw = p.tw * 0.5, T = (l) => l.map(([x, y, q]) => [x + tw, y, q]);
    lay(st, (L) => { blade(L, m, T([[7.4, 6.4, 1], [2, 4.6], [-4, 4.6], [-8.6, 6.4], [-10, 9.4], [-8.6, 11], [-6, 10.6], [-1, 9.4], [5, 9.6]]), 3); }, { sep: INK });
    lay(st, (L) => { blade(L, m, T([[8, 9.6, 1], [3, 8.4], [-3.4, 8.8], [-8.4, 11], [-9.4, 14], [-7.6, 15.6], [-4.4, 14.6], [-1, 13.4], [5, 13]]), 4); }, { sep: INK });
    lay(st, (L) => { for (const [x0, y0, x1, y1] of [[-7.4, 13, 3, 10], [-7.6, 8.8, 2, 6.2]]) { const a = m(x0 + tw, y0), b = m(x1 + tw, y1); for (let t = 0; t <= 1; t += 0.05) { const s = Math.sin(t * Math.PI) * 0.9, q = [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + s]; L.px(R(q[0]), R(q[1]), RUNE[t > 0.7 ? 3 : 2]); } } });
    lay(st, (L) => { shape(L, m, T([[-3.6, 14.4], [0, 15.8], [5, 14.6], [7.6, 11.6], [4.4, 10.8], [0.4, 11.6], [-3, 12.4]]), ROBE, 3, { planes: [[2, T([[-5, 13], [2, 12], [8, 11.8], [8, 9], [-5, 9]])], [4, T([[1, 15.4], [5, 14.4], [7, 12.4], [3, 13.4]])]], top: 0, under: -1 }); }, { sep: INK }); },
  over(c) { const { st, m, p } = c; lay(st, (L) => { const q = m(4.4 + p.tw * 0.5, 11), x = R(q[0]), y = R(q[1]); L.rect(x - 1, y - 1, 3, 3, RUNE[2]); L.px(x + 1, y - 1, RUNE[4]); L.px(x, y, RUNE[3]); L.px(x, y + 2, RUNE[1]); }, { sep: INK }); },
  edge: [WATER[4], WATER[5], WATER[3], WATER[2]], capeDown: (c) => { capeDownOf(c); }, skirtDown: (c) => skirtDownOf(c, { n: 2, front: (L, at) => { for (const t of [0.1, 0.36, 0.62, 0.86]) { const q = at(t), x = R(q[0]), y = R(q[1]); for (let d = 0; d < 3; d++) { L.px(x + 2 - d, y - d, RUNE[d ? 2 : 3]); L.px(x + 2 - d, y + d + 1, RUNE[2]); } } } }),
  anch: (c) => ({ tailN: c.cp(-13, 36), tailF: c.cp(-8, 36), sash: c.m(-4, 1), thread: add(c.g.aN.wr, [2, 2]), loom: add(c.g.aF.wr, [2, 3]) }),
  light(c) { const { st, p, g } = c; if (!p.th) return; const [sag, hot] = p.th, a = add(g.aN.wr, [5, -2]), b = add(g.aF.wr, [4, 3]); lay(st, (L) => { thread(L, a, b, sag + 1, hot); }); },
};
const M = robed(S), { spring } = M, EIGHT = [0, 1, 2, 3, 4, 5, 6, 7];
export const { rig, paint, K } = M;
const ox = (c, x, y) => [c.ox + x, c.oy - y];
// the ward about her: an oval of light with the runes of it standing on the line. half: -1 the upper of it, 1 the lower
const RUNES = [`
    ..6..
    .6.6.
    6...6
    .6.6.
    ..6..`, `
    6.6.6
    .666.
    ..6..
    ..6..
    ..6..`, `
    6...6
    .6.6.
    ..6..
    .6.6.
    6...6`, `
    ..6..
    .666.
    6.6.6
    ..6..
    ..6..`].map((g) => mk(g, { 6: RUNE[4] }, [2, 2]));
export function oval(L, q, rx, ry, turn, half, n = 8) { hoop(L, q, rx, ry, [RUNE[1], RUNE[2], RUNE[3]], { half, w: 2.6 }); hoop(L, q, rx - 0.4, ry - 0.4, [RUNE[2], RUNE[3], RUNE[4]], { half, w: 1 }); for (let i = 0; i < n; i++) { const a = (((i * 360) / n + turn) * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a); if (half && Math.sign(c) !== half) continue; const p = [q[0] + s * rx, q[1] + c * ry]; disc(L, p, 4.4, [[1, 0, 0, RUNE[1]], [0.8, 0, 0, RUNE[0]]]); stamp(L, RUNES[i % 4], [Math.floor(p[0]), Math.floor(p[1])]); } }
const ward = (rx, ry, y, turn, n) => ({ before: (c) => lay(c.st, (L) => oval(L, ox(c, 1, y), rx, ry, turn, -1, n)), light: (c) => lay(c.st, (L) => oval(L, ox(c, 1, y), rx, ry, turn, 1, n)) });
// the ring of runes let down round her feet: the far half behind her, the near before
const glyph = (L, x, y, h, hot) => { L.rect(R(x) - 1, R(y - h), 3, h, RUNE[hot ? 2 : 1]); L.rect(R(x), R(y - h), 1, h, RUNE[hot ? 4 : 3]); L.rect(R(x) - 1, R(y - h * 0.5), 3, 1, RUNE[hot ? 4 : 3]); };
const laid = (r, turn, hot) => { const half = (g) => (c) => lay(c.st, (L) => { const q = ox(c, 1, 3); hoop(L, q, r, 3.4, [RUNE[3], RUNE[2], RUNE[1]], { half: g, w: 1.4 }); for (let i = 0; i < 10; i++) { const a = ((i * 36 + turn) * Math.PI) / 180, s = Math.sin(a), k = Math.cos(a); if (Math.sign(k) === g) glyph(L, q[0] + s * r, q[1] + k * 3.4, hot ? 7 : 5, g > 0 && hot); } }); return { before: half(-1), light: half(1) }; };
// ---- the bow: light bent between two points about her far hand, the thread of it drawn to her near one, the rune laid on it
export const KNOT = (L, q, r, turn = 0) => { disc(L, q, r, [[1, 0, 0, RUNE[1]], [0.72, 0, 0, RUNE[2]]]); for (let i = 0; i < 4; i++) { const a = turn + i * 90, e = add(q, dir(a), r + 2.4), b = add(q, dir(a + 40), r * 0.5); L.line(R(b[0]), R(b[1]), R(e[0]), R(e[1]), RUNE[3]); } disc(L, q, r * 0.5, [[1, 0, 0, RUNE[3]], [0.6, 0, 0, RUNE[4]]]); };
const bow = (h, hot, drawn) => (c) => lay(c.st, (L) => { const f = add(c.g.aF.wr, [3, 0]), n = c.g.aN.wr, A = add(f, [-5, -h]), B = add(f, [-5, h]), pts = []; for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([lerp(A[0], B[0], t) + 6.4 * Math.sin(Math.PI * t), lerp(A[1], B[1], t)]); }
  stroke(L, pts, pts.map((_, i) => 0.6 + 0.9 * Math.sin((Math.PI * i) / 10)), [RUNE[2], RUNE[hot ? 4 : 3]]); const m = drawn ? add(n, [2, -1]) : [A[0] - 1, f[1]]; for (const e of [A, B]) { L.line(R(e[0]), R(e[1]), R(m[0]), R(m[1]), RUNE[3]); L.rect(R(e[0]) - 1, R(e[1]) - 1, 2, 2, RUNE[4]); } });
const nocked = (r, turn) => (c) => { lay(c.st, (L) => { const a = add(c.g.aN.wr, [5, -1]), b = add(c.g.aF.wr, [5, 0]); for (let x = R(a[0]); x < b[0]; x++) { const y = R(lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0]))); L.px(x, y, RUNE[4]); L.px(x, y + 1, RUNE[3]); } }); lay(c.st, (L) => KNOT(L, add(c.g.aN.wr, [5, -1]), r, turn)); };
// ---- the web: threads drawn out between her two hands over her head, sagging one under another, joined where they cross
const web = (n, hot) => (c) => lay(c.st, (L) => { const a = add(c.g.aN.wr, [2, -6]), b = add(c.g.aF.wr, [2, -6]), Q = []; for (let i = 0; i < n; i++) { const h = [22, 14, 7, 1][i], row = []; for (let t = 0; t <= 6; t++) { const u = t / 6; row.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) - h * 4 * u * (1 - u)]); } Q.push(row); for (let t = 0; t < 6; t++) L.line(R(row[t][0]), R(row[t][1]), R(row[t + 1][0]), R(row[t + 1][1]), RUNE[i === 0 || hot ? 3 : 2]); } for (let i = 0; i + 1 < n; i++) for (let t = 1; t < 6; t++) L.line(R(Q[i][t][0]), R(Q[i][t][1]), R(Q[i + 1][t][0]), R(Q[i + 1][t][1]), RUNE[2]); for (const r of Q) for (let t = 1; t < 6; t += 1) { L.rect(R(r[t][0]), R(r[t][1]), 2, 2, RUNE[hot ? 4 : 3]); } });
// ---- the lattice: a tall leaf of woven light standing on the floor before her. k: how much of it is woven; v turns its shimmer
const lattice = (k, v) => (c) => { const x = c.ox + 31, y = c.oy, H = 62 * k, W = 15, side = (t) => W * Math.pow(Math.sin(Math.PI * clamp(0.12 + t * 0.88)), 0.7); lay(c.st, (L) => {
  for (let i = -5; i <= 9; i++) for (const g of [-1, 1]) { let p = null; for (let t = 0; t <= 1.001; t += 0.04) { const X = g * (-W + ((t * H) / 1.25 + i * 9 - 18)), w = side(t); const q = Math.abs(X) <= w ? [x + X, y - 1 - t * H] : null; if (p && q) L.line(R(p[0]), R(p[1]), R(q[0]), R(q[1]), RUNE[g > 0 ? 2 : 1]); p = q; } }
  for (const g of [-1, 1]) { const pts = [], ws = []; for (let t = 0; t <= 1.001; t += 0.1) { pts.push([x + g * side(t), y - 1 - t * H]); ws.push(1.15); } stroke(L, pts, ws, [RUNE[2], RUNE[3]]); for (let i = 1; i < pts.length - 1; i += 2) { const q = pts[i]; L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, RUNE[3]); L.px(R(q[0]), R(q[1]), RUNE[4]); } } });
  if (k > 0.7) lay(c.st, (L) => { for (let i = 0; i < 3; i++) { const q = [x + [0, 5, -5][i], y - H * [0.72, 0.48, 0.26][i]]; disc(L, q, 4.4, [[1, 0, 0, RUNE[1]], [0.8, 0, 0, RUNE[0]]]); stamp(L, RUNES[(i + v) % 4], [Math.floor(q[0]), Math.floor(q[1])]); } }); };
const frayed = (c) => lay(c.st, (L) => { for (const [x, y, dx, dy, s] of [[22, 52, 7, -6, 1], [31, 58, -6, -5, 0], [38, 46, 6, -8, 1], [26, 38, -7, -5, 0], [35, 33, 8, 4, 1], [24, 23, 6, -6, 1], [37, 19, -5, -7, 0], [29, 11, 8, -3, 1], [41, 30, 5, 6, 0]]) { const a = ox(c, x, y), b = add(a, [dx, dy]); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), RUNE[s ? 3 : 2]); L.rect(R(b[0]), R(b[1]), 2, 2, RUNE[4]); } });
const LIFT = { hip: [-0.6, 30.6], lean: 0, curl: 7, head: 'down', an: [-19, 35], rn: 1.04, bn: -1, armOut: 1, nh: 'small', af: [21, 35], reach: 1.02, fh: 'small', fn: [5, 0, 0], ff: [-4.4, 0, 0], th: 0 };
const DRAW = { hip: [-2.6, 29.6], lean: -9, curl: -1, tw: -2, an: [-15.4, 39.4], bn: -1, armOut: 1, nh: 'fist', af: [22.6, 45], reach: 1.06, fh: 'small', fn: [7.6, 0, 0], ff: [-7.6, 0, 0], th: 0 };
const WIDE = { hip: [-1, 31], lean: -8, curl: -3, head: 'up', an: [-21, 50], rn: 1.08, bn: -1, armOut: 1, nh: 'small', af: [22.4, 52], reach: 1.06, bf: -1, fh: 'small', fn: [6.6, 0, 0], ff: [-6, 0, 0], th: 0 };
const PRESS = { hip: [1.6, 28.6], lean: 9, curl: 5, an: [19, 33], nh: 'small', af: [21, 45], fh: 'small', fn: [8.6, 0, 0], ff: [-6.6, 0, 10], th: 0 };
const SPENT = { hip: [-3.6, 17], lean: 30, curl: 18, head: 'spent', an: [14.4, 3.4], rn: 1.08, nh: 'over', af: [12, 13], fh: 'limp', th: 0, fn: [6, 0, 0], ff: [-13, 0, 40], toe: 1, bell: 0.7 };
const CAST = { hip: [4, 27], lean: 20, curl: 6, tw: 1, an: [21, 30], nh: 'over', af: [27, 34], fh: 'over', fn: [11, 0, 0], ff: [-7, 0, 22], th: 0 };
export const clips = {
  // the thread goes over and under between her hands, the beads running on it; she does not need to look
  idle: { loop: 1, keys: spring(EIGHT.map((j) => { const b = [0, 0.3, 0.7, 1, 1, 0.6, 0.2, 0][j], q = [0, 1, 1.6, 1, 0, -0.8, -1.2, -0.8][j]; return k(7, { hip: [0, 30.4 - b * 0.6], curl: 4 + b * 1.4, hy: [0, 0, -0.3, -0.6, -0.6, -0.2, 0.1, 0][j], an: [12 + q * 0.9, 29 + q * 0.6], af: [20.4 - q * 0.9, 46 - q * 0.9], th: [2 + q, 0] }); }), true) },
  walk: { loop: 1, keys: spring(EIGHT.map((j) => { const q = M.step(j, 3); return k(5, { ...q, lean: 5, curl: 5, an: [12.4 - q.c * 1.4, 29.4 + Math.abs(q.c) * 0.5], af: [20 + q.c * 1.2, 44.6], th: [2.4 + [0.6, 1.8, 1.2, 0, -0.8, -1.6, -1, 0][j], 0] }); }), true, { ca: -13 }) },
  jump: { keys: spring([
    k(6, { hip: [0, 24.4], lean: 14, curl: 8, head: 'down', an: [11, 23], af: [18, 32], fn: [6.2, 0, 0], ff: [-5.6, 0, 10], cape: [-26, -20, -14, -12] }), k(8, { hip: [0, 32], lean: 2, curl: 0, head: 'up', an: [8, 27], nh: 'open', af: [15, 46], fh: 'open', th: 0, fn: [4.6, 6, 12], ff: [-4.6, 3, 38], cape: [-5, -3, -1, 0] }),
    k(8, { hip: [0, 31], lean: 3, curl: 5, an: [-12, 42], bn: -1, armOut: 1, nh: 'open', af: [16, 46], fh: 'open', th: 0, fn: [6.6, 4, -10], ff: [-4, 8, 18], ca: -40 })]) },
  land: { keys: spring([k(4, { hip: [0, 22], lean: 18, curl: 10, head: 'down', an: [11, 19], af: [18, 24], th: [1, 0], fn: [7.6, 0, 0], ff: [-7.6, 0, 10], ca: -34, dust: [[-15, 3], [16, 3]] }), k(6, { hip: [0, 27.4], lean: 7, curl: 7, an: [11.6, 26.4], af: [19.4, 38], fn: [6.4, 0, 0], ff: [-5.4, 0, 0], ca: -8 })]) },
  // she bends the thread into a bow in the far hand and draws it to her ear with a rune knotted on it (held); lets go
  cast: { ev: { 6: 'rune' }, pt: { 3: [-10, -40], 6: [26, -50] }, keys: spring([
    k(3, { hip: [-0.4, 30.2], lean: 2, an: [16, 40], nh: 'fist', af: [18.6, 43], fh: 'fist', th: 0 }), k(3, { ...DRAW, hip: [-1, 30], lean: -2, tw: 0, an: [9, 37], armOut: 0, bn: 1, af: [21.6, 44.4], fn: [6.4, 2, -8], ff: [-5, 0, 0], before: bow(9, 0, 1) }),
    k(4, { ...DRAW, hip: [-1.8, 29.8], lean: -6, tw: -1, an: [-9, 38], fn: [7.6, 0, 0], ff: [-6.4, 0, 0], before: bow(13, 0, 1), light: nocked(2, 20) }), k(9, { ...DRAW, before: bow(16, 0, 1), light: nocked(3.4, 45) }), k(9, { ...DRAW, hip: [-3, 29.4], lean: -10, an: [-16.4, 39.6], before: bow(16.6, 1, 1), light: nocked(4.2, 80) }),
    k(3, { ...DRAW, hip: [-0.6, 29.6], lean: -2, tw: 1, an: [9, 39.4], armOut: 0, bn: 1, nh: 'open', before: bow(16, 1, 1), light: (c) => lay(c.st, (L) => KNOT(L, add(c.g.aN.wr, [11, -5]), 4, 110)) }), k(3, { ...DRAW, hip: [2, 29], lean: 6, tw: 2, an: [-17, 40], nh: 'open', af: [24.4, 44], fn: [9, 0, 0], ff: [-7, 0, 14], before: bow(17, 1, 0) }), k(3, { ...DRAW, hip: [2.2, 28.8], lean: 7, tw: 2, an: [-17.6, 37], nh: 'open', af: [24.4, 42.6], fn: [9, 0, 0], ff: [-7, 0, 14], before: bow(15.6, 0, 0) }),
    k(4, { hip: [2, 28.8], lean: 9, curl: 5, tw: 1, an: [-10, 28], bn: -1, armOut: 1, nh: 'limp', af: [22, 38], fh: 'limp', th: 0, fn: [9, 0, 0], ff: [-6.6, 0, 8] }), k(4, { hip: [1.4, 29.2], lean: 8, curl: 6, an: [4, 25], nh: 'limp', af: [18, 34], fh: 'limp', th: 0, fn: [8, 1.6, -8], ff: [-5.6, 0, 4] }), k(4, { hip: [0.8, 29.8], lean: 5, curl: 5, an: [10, 27], af: [19, 41], th: [1, 0] }), k(4, { hip: [0.2, 30.2], an: [11.6, 28.6], af: [20.2, 45], th: [1.6, 0] })]) },
  // both arms flung as wide as they go, and the web hung between them over her head (held); then thrown down on him
  castSnare: { ev: { 6: 'snare' }, pt: { 3: [2, -80], 6: [10, -66] }, keys: spring([
    k(3, { hip: [-0.4, 30.2], lean: 2, an: [10, 40], nh: 'fist', af: [16, 44], fh: 'fist', th: 0 }), k(3, { ...WIDE, hip: [-0.6, 30.6], lean: -3, head: 'level', an: [-9, 45], rn: 1, af: [19, 49], reach: 1, before: web(1, 0) }), k(4, { ...WIDE, lean: -6, an: [-17, 49], af: [21.4, 51], before: web(2, 0) }),
    k(9, { ...WIDE, before: web(4, 0) }), k(9, { ...WIDE, hip: [-1.3, 30.9], lean: -9, an: [-21.6, 51], af: [22, 53], before: web(4, 1) }), k(3, { ...WIDE, hip: [1.4, 30.4], lean: 4, curl: 0, head: 'level', an: [-6, 60], rn: 1, af: [21, 57], fn: [9, 3, -10], ff: [-6.4, 0, 8], before: web(3, 1), ca: 4 }),
    k(3, { ...CAST, light: (c) => lay(c.st, (L) => { for (const [x, y, l] of [[24, 27, 9], [29, 30, 13], [34, 32, 10]]) { const a = ox(c, x, y); L.line(R(a[0]), R(a[1]), R(a[0] + l), R(a[1] + l * 0.5), RUNE[3]); L.rect(R(a[0] + l), R(a[1] + l * 0.5), 2, 2, RUNE[4]); } }) }), k(3, { ...CAST, hip: [4.2, 26.6], an: [20.6, 27], af: [26.4, 30] }), k(4, { ...CAST, hip: [4, 26.6], lean: 19, an: [19, 23], nh: 'limp', af: [24, 26], fh: 'limp' }),
    k(4, { hip: [3, 27.6], lean: 15, curl: 8, head: 'down', an: [15, 22], nh: 'limp', af: [20, 26], fh: 'limp', th: 0, fn: [10, 0, 0], ff: [-6.6, 0, 8] }), k(4, { hip: [1.8, 28.8], lean: 9, curl: 7, an: [11, 25], nh: 'limp', af: [18, 32], fh: 'limp', th: 0, fn: [8, 1.6, -8], ff: [-5.6, 0, 4] }), k(4, { hip: [0.8, 29.8], lean: 5, curl: 5, an: [10.6, 27.4], af: [19, 41], th: [1, 0] }), k(4, { hip: [0.2, 30.2], an: [11.6, 28.6], af: [20.2, 45], th: [1.6, 0] })]) },
  // the ward: her hands go up, and an oval of light goes up with them all about her, its runes turning (held); let down, it
  // falls to the floor and runs out from her
  ward: { ev: { 5: 'ward' }, pt: { 3: [1, -72], 5: [28, -60] }, keys: spring([
    k(3, { hip: [-0.2, 29.8], lean: 3, curl: 6, an: [12, 34], nh: 'palm', af: [16, 37], fh: 'palm', th: 0, ...laid(18, 0, 0) }), k(4, { ...LIFT, hip: [-0.4, 30.4], lean: 2, curl: 5, head: 'level', an: [-13, 27], af: [18, 27], ...ward(20, 15, 17, 0, 6) }), k(5, { ...LIFT, hip: [-0.5, 30.8], an: [-17, 32], af: [20, 32], ...ward(21.4, 27, 28, 12, 8) }),
    k(8, { ...LIFT, ...ward(22, 34.4, 35.6, 24, 8) }), k(8, { ...LIFT, hip: [-0.7, 31], lean: 1, curl: 9, an: [-19.4, 36], af: [21.4, 36], ...ward(22.6, 34.8, 36, 40, 8) }), k(3, { hip: [0.4, 28.4], lean: 5, curl: 3, an: [-16, 34], bn: -1, armOut: 1, nh: 'over', af: [23, 34], fh: 'over', th: 0, fn: [6.4, 0, 0], ff: [-5.4, 0, 0], ...ward(24, 13, 14, 60, 6) }),
    k(5, { hip: [0.6, 26.6], lean: 11, curl: 8, head: 'down', an: [-15, 23], bn: -1, armOut: 1, nh: 'over', af: [22, 23], fh: 'over', th: 0, fn: [6.8, 0, 0], ff: [-6, 0, 6], ...laid(26, 10, 1) }), k(5, { hip: [0.6, 27.6], lean: 9, curl: 7, head: 'down', an: [-12, 24], bn: -1, armOut: 1, nh: 'over', af: [21, 26], fh: 'over', th: 0, fn: [6.8, 0, 0], ff: [-6, 0, 4], ...laid(33, 26, 0) }),
    k(4, { hip: [0.4, 29], lean: 6, curl: 6, an: [6, 26], nh: 'limp', af: [18, 34], fh: 'limp', th: 0, fn: [6, 0, 0], ff: [-5, 0, 0] }), k(4, { hip: [0.1, 30], an: [11, 28], af: [20, 43], th: [1.4, 0] })]) },
  // she draws the thread up off the floor in both hands and it stands before her, woven, her palms to the back of it; when it
  // frays she is left bent and catching her breath
  lattice: { keys: spring([
    k(3, { hip: [0, 28.6], lean: 10, curl: 7, head: 'down', an: [16, 23], nh: 'fist', af: [21, 25], fh: 'fist', th: 0, fn: [6.4, 0, 0], ff: [-5.4, 0, 0] }), k(4, { ...PRESS, hip: [1, 28.8], lean: 6, an: [18, 33], nh: 'open', af: [21, 42], fh: 'open', light: lattice(0.46, 0) }), k(4, { ...PRESS, light: lattice(0.86, 0) }), k(6, { ...PRESS, light: lattice(1, 1) }),
    k(6, { ...PRESS, hip: [1.4, 28.4], an: [18.6, 32.4], af: [20.8, 45.6], light: lattice(1, 2) }), k(6, { ...PRESS, hip: [1.2, 28.7], an: [18.8, 33.6], af: [20.6, 44.4], light: lattice(1, 3) }), k(5, { hip: [-1, 29], lean: -7, curl: 0, head: 'wince', an: [13, 38], nh: 'open', af: [17, 48], fh: 'open', th: 0, fn: [6.6, 0, 0], ff: [-7, 0, 0], light: frayed }),
    k(9, SPENT), k(9, { ...SPENT, hip: [-3.6, 16.4], lean: 33, curl: 20 }), k(5, { hip: [-2.4, 22.4], lean: 20, curl: 13, head: 'down', an: [12, 19.6], nh: 'over', af: [15, 24], fh: 'limp', th: 0, fn: [6, 0, 0], ff: [-9, 0, 22], cape: [-30, -24, -16, -10] })]) },
  hurt: { keys: spring([
    k(3, { hip: [-2, 29.8], lean: -14, curl: -7, tw: -1, head: 'wince', an: [8, 34], nh: 'open', af: [15, 46], fh: 'open', th: 0, fn: [5.4, 3, -16], ff: [-6.8, 0, 0] }), k(4, { hip: [-4.6, 28.2], lean: -21, curl: -8, head: 'wince', an: [-14, 38], bn: -1, armOut: 1, nh: 'open', af: [11, 51], fh: 'open', th: 0, fn: [3.2, 5, -24], ff: [-9.8, 0, 0], cape: [-2, -8, -14, -10] }),
    k(5, { hip: [-4, 26.2], lean: 12, curl: 14, head: 'spent', an: [8, 25], nh: 'fist', af: [8, 32], fh: 'fist', farOver: 1, th: 0, fn: [3.2, 0, 0], ff: [-10.2, 0, 4], cape: [-32, -24, -16, -12] }), k(5, { hip: [-1.4, 28.8], lean: 7, curl: 8, an: [10, 27], af: [17.6, 38], th: [3, 0], fn: [4.8, 0, 0], ff: [-5.8, 0, 0], cape: [-14, -9, -5, -3] })]) },
  // the thread parts in her hands and the beads run off it; she sits down where she stood and is laid on her back
  death: { keys: M.fall([4, 5, 5, 5, 5, 5, 5, 6, 7, 17], Object.assign([{ an: [9, 32], nh: 'open', th: 0, light: (c) => lay(c.st, (L) => { for (const [x, y, u, v] of [[14, 36, 6, 5], [20, 43, 7, -4], [17, 30, 8, 7]]) { const a = ox(c, x, y); L.line(R(a[0]), R(a[1]), R(a[0] + u), R(a[1] + v), RUNE[3]); L.rect(R(a[0] + u), R(a[1] + v), 2, 2, RUNE[4]); } }) },
    { an: [8, 28], nh: 'fist', af: [8, 35], farOver: 1, th: 0, light: (c) => lay(c.st, (L) => { for (const [x, y] of [[17, 22], [23, 17], [20, 10], [27, 26]]) { const a = ox(c, x, y); L.rect(R(a[0]), R(a[1]), 2, 2, RUNE[3]); L.px(R(a[0]) + 1, R(a[1]), RUNE[4]); } }) }, { an: [6, 23], nh: 'fist', af: [5, 32], farOver: 1, fh: 'fist', th: 0 }, { th: 0 }, { th: 0 }, { th: 0 }, { th: 0 }], { way: 1 })) },
};
for (const c of Object.values(clips.death.keys)) c.p.th = 0; for (const q of clips.death.keys.slice(3)) q.p.nowing = 1;
// ---- what she lets go. rune: the knot of light, turning; ring: the runes that stand about the warded; snare: the web come
// down over him, drawn tight, shut, and gone to threads
const knot = (i) => { const im = new Img(17, 17); KNOT(im, [8.5, 8.5], 3.8, i * 22.5); im.outline(INK); return { img: im, ox: 8, oy: 8 }; };
const ring = (v) => { const im = new Img(48, 20), q = [24, 13]; hoop(im, q, 20, 3.6, [RUNE[3], RUNE[2], RUNE[1]], { w: 1.4 }); const l = []; for (let i = 0; i < 10; i++) { const a = ((i * 36 + v * 9) * Math.PI) / 180; l.push([Math.cos(a), q[0] + Math.sin(a) * 20, q[1] + Math.cos(a) * 3.6]); } l.sort((a, b) => a[0] - b[0]); for (const [z, x, y] of l) glyph(im, x, y, z > 0 ? 7 : 5, z > 0); im.outline(INK); return { img: im, ox: 24, oy: 14 }; };
const snare = (i) => { const im = new Img(52, 62), x = 26, y = 58, w = [20, 18.6, 14.6, 8][i] ?? 0, h = [48, 46, 40, 34][i] ?? 0; if (i < 4) {
  const P = (u, t) => [x + Math.sin((u * Math.PI) / 2) * w * (1 - Math.pow(Math.max(0, 1 - t), 2.4)), y - h * (1 - t) + (i < 2 ? (1 - u * u) * 2 : 0)]; for (const u of [-1, -0.62, -0.24, 0.24, 0.62, 1]) for (let t = 0; t < 1; t += 0.05) { const a = P(u, t), b = P(u, Math.min(1, t + 0.05)); im.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), RUNE[Math.abs(u) > 0.9 ? 3 : 2]); } for (const t of [0.24, 0.5, 0.76, 1]) for (let u = -1; u < 1; u += 0.1) { const a = P(u, t), b = P(Math.min(1, u + 0.1), t); im.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), RUNE[i > 1 ? 3 : 2]); } for (const t of [0.24, 0.5, 0.76, 1]) for (const u of [-0.62, 0.24, 1, -1]) { const a = P(u, t); im.rect(R(a[0]) - 1, R(a[1]) - 1, 2, 2, RUNE[4]); } im.rect(x - 1, y - h - 2, 3, 3, RUNE[4]); if (i === 3) for (const a of [40, 100, 150, 210, 260, 320]) { const u = dir(a), b = add([x, y - 20], u, 11), e = add([x, y - 20], u, 17); im.line(R(b[0]), R(b[1]), R(e[0]), R(e[1]), RUNE[3]); } }
  else for (const [a, b, u, v] of [[-13, 30, 7, -5], [-4, 34, 6, 5], [9, 31, 6, -4], [-15, 18, 6, 6], [2, 20, 7, -6], [13, 16, -6, -5], [-6, 8, 8, -3], [9, 5, 6, -3]]) { im.line(x + a, y - b, x + a + u, y - b + v, RUNE[2]); im.rect(x + a + u, y - b + v, 2, 2, RUNE[3]); } im.outline(INK); return { img: im, ox: 26, oy: y }; };
// where he can be struck, key by key: the boxes the fight has always had (one box: the same in every key)
const BODY = {idle: [-8, -54, 16, 54], walk: [-7, -54, 16, 54], cast: [[-8, -54, 16, 54], [-8, -54, 16, 54], [-9, -54, 16, 54], [-10, -54, 16, 54], [-10, -54, 16, 54], [-8, -54, 16, 54], [-6, -54, 16, 54], [-6, -54, 16, 54], [-7, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54]], castSnare: [[-8, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54], [-9, -54, 16, 54], [-9, -54, 16, 54], [-7, -54, 16, 54], [-5, -54, 16, 54], [-5, -54, 16, 54], [-6, -54, 16, 54], [-7, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54]], ward: [-8, -54, 16, 54], lattice: [[-8, -54, 16, 54], [-7, -54, 16, 54], [-7, -54, 16, 54], [-7, -54, 16, 54], [-7, -54, 16, 54], [-7, -54, 16, 54], [-8, -54, 16, 54], [-9, -54, 16, 54], [-9, -54, 16, 54], [-8, -54, 16, 54]], hurt: [[-10, -54, 16, 54], [-12, -54, 16, 54], [-11, -54, 16, 54], [-9, -54, 16, 54]], death: [[-11, -54, 16, 54], [-11, -54, 16, 54], [-10, -54, 16, 54], [-10, -44, 16, 44], [-9, -44, 16, 44], [-10, -44, 16, 44], [-12, -12, 24, 12], [-12, -12, 24, 12], [-12, -12, 24, 12], [-12, -12, 24, 12]], jump: [-8, -54, 16, 54], land: [-8, -54, 16, 54]};
for (const [n, b] of Object.entries(BODY)) clips[n].body = typeof b[0] === 'number' ? clips[n].keys.map(() => b) : b;
export function bakeKind() { return ramped({ clips: M.bake(clips), shots: { rune: [0, 1, 2, 3].map(knot), ring: [0, 1, 2, 3].map(ring), snare: [0, 1, 2, 3, 4].map(snare) } }); }
