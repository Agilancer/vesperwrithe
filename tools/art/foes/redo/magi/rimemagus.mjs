// The Rime Magus (the magi of Phobos): the old ice wizard of the first atlas, drawn again. A crown of ice grown as horns grow, a
// frost-white beard to his breast, a mantle of winter wolf clasped by a silver medallion with a gold eye, a robe of deep blue
// that goes to icicles at its hems, a pale close sleeve in the wide one, and a driftwood staff as tall as he is with a spear of
// ice for a head. The bones and the cloth are _magister.mjs; the fight is src/foes/redo/rimemagus.js.
import { ramped } from './_ramps.mjs';
import { robed, hands, disc, hoop, along, poly, staffSpace, splinters, skirtOf, downFront, capeOf, skirtDownOf, capeDownOf, tipped, patched, recolour, k, lay, shape, stamp, mk, key, add, sub, dir, clamp, lerp, R, Img, INK, PAL, puff } from './_magister.mjs';
import { lock } from '../rogues/_men.mjs';
const { PHOBOS: PH, HERO, ENV, FOES_GARRISON: FG } = PAL;
export const ICE = ENV.ice, FROST = FG.frost, ROBE = PH.frost, FUR = PH.plate, DRIFT = PH.rag, SILVER = PH.plate, SLV = PH.bone, GILT = HERO.gold;
const GLOW = new Set([ICE[6], FROST[5], FROST[4], GILT[3]]);
// ---- his head: hair behind, the beard before it in its own locks, one cold light in the crown's shadow
const HP = { k: INK, ...key({ abcdef: [ICE, 1] }), ...key({ 12345: [PH.plate, 2] }), ...key({ stuv: [HERO.skin, 0] }), W: FROST[5], w: FROST[4], Y: GILT[3], y: GILT[2] };
const LEVEL = mk(`
    .........f..........
    .........cf.........
    .....f...cf.........
    .....cf..cef...f....
    ..f..cf..cef..cf....
    ..cf.cef.ccef.cf..f.
    ..cf.cef.ccef.cef.cf
    ..cceccefcceeccefcef
    ...ccecceccceecceced
    ...bccccdddddeeeeef.
    ...aabbbbYybbbbbcc..
    ...22355555554tu....
    ..1223445kkkkkkuv...
    ..122344stukwWuuv...
    .1223341sttuuuuuvv..
    .1223341sttuuuutu...
    .1223341455554tt....
    ..12234124545555....
    ..122341234554kkk...
    ...12231234545554...
    .....122412345545...
    .....1.23123454554..
    ........1223454454..
    ........1.23345454..
    ..........1234545...
    ...........123.45...
    ...........1.3444...
    ..............344...
    ...............3....`, HP, [8, 19]);
const shut = (h) => recolour(h, new Map([[FROST[5], HERO.skin[0]]]), 0);
const UP = tipped(LEVEL, -15), DOWN = tipped(LEVEL, 17);
export const HEAD = { level: LEVEL, up: UP, down: DOWN, wince: shut(UP), spent: shut(DOWN), out: shut(LEVEL) };
const MEDAL = mk(`
    ..344..
    .35b54.
    35bcb53
    4bcYeb4
    3bceyb3
    .3bbb3.
    ..233..`, { ...HP, 2: SILVER[3], 3: SILVER[4], 4: SILVER[5], 5: SILVER[6], b: ICE[2], c: ICE[3], e: ICE[4] }, [3, 3]);

// ---- the staff: 54 px of driftwood, a silver collar, the ice. charge: how bright it is
export function spear(L, m, s0, ch = 0) {
  const l = m.lit; poly(L, m, [[s0 - 1, -2.6], [s0 + 4.6, -4.8], [s0 + 4, -2.4]], ICE[l > 0 ? 2 : 5]); poly(L, m, [[s0 - 1, 2.6], [s0 + 7.4, 7.6], [s0 + 4.6, 2.4]], ICE[l > 0 ? 5 : 3]);
  poly(L, m, [[s0 - 1.6, -2.4], [s0 + 6, -3.6], [s0 + 18.6, 0], [s0 + 6, 3.6], [s0 - 1.6, 2.4]], ICE[l > 0 ? 2 : 5]); if (l > 0) along(L, m, s0 + 1, s0 + 15, 3.2, (s, t) => (t < -0.4 && t > -1.6 - (s - s0) * 0.02 ? ICE[3] : 0)); poly(L, m, [[s0 - 1.6, 0], [s0 + 18.6, 0], [s0 + 6, 3.6], [s0 - 1.6, 2.4]], ICE[l > 0 ? 5 : 2]);
  along(L, m, s0 - 1, s0 + 16, 1, (s, t) => (Math.abs(t) < 0.55 ? ICE[s > s0 + 9 || ch ? 6 : 4] : 0)); if (ch) poly(L, m, [[s0 + 2, -1.4], [s0 + 7, -1.8], [s0 + 13, 0], [s0 + 7, 1.8], [s0 + 2, 1.4]], FROST[5]);
}
const POLE = 54;
export function staff(L, m, p) {
  along(L, m, 0, POLE, 1.05, (s, t) => { const n = Math.floor(s); if (n < 2) return SILVER[t * m.lit > 0 ? 4 : 2]; return DRIFT[(t * m.lit > 0 ? 5 : 3) - (n % 13 === 7 ? 1 : 0)]; });
  for (const [s, t] of [[17, 1], [31, -1]]) along(L, m, s, s + 2, 2, (_, q) => (q * t > 0.9 ? DRIFT[4] : 0));   // knots in it
  if (p.bare) return; const ch = p.dull ? -1 : p.ch || 0; along(L, m, POLE - 3, POLE + 0.4, 2.1, (s, t) => SILVER[t * m.lit > 0.6 ? 6 : t * m.lit > -0.6 ? 4 : 3]); spear(L, m, POLE + 1, Math.max(0, ch)); if (ch < 0) along(L, m, POLE, POLE + 20, 8, (s, t) => { const q = m(s, t), v = L.get(Math.floor(q[0]), Math.floor(q[1])), n = ICE.indexOf(v); return n > 2 ? ICE[n - 2] : 0; });
}
// ---- the light in it: a star of frost, six arms, branched, a disc of cold behind it
export function flake(L, q, r, turn = 0, o = {}) {
  const T = [ICE[4], ICE[5], FROST[5]];
  for (let a = 0; a < 6; a++) { const th = turn + a * 60, u = dir(th), n = r; for (let s = 2; s <= n; s += 0.5) { const e = add(q, u, s); L.px(Math.floor(e[0]), Math.floor(e[1]), T[s > n * 0.75 ? 0 : s > n * 0.4 ? 1 : 2]); } for (const [s, b] of [[0.5, 0.36], [0.78, 0.22]]) for (const g of [-60, 60]) { const c = add(q, u, n * s), v = dir(th + g); for (let z = 0; z <= n * b; z += 0.5) { const e = add(c, v, z); L.px(Math.floor(e[0]), Math.floor(e[1]), T[s > 0.6 ? 0 : 1]); } } }
  if (o.heart !== 0) disc(L, q, o.heart || 3, [[1, 0, 0, ICE[5]], [0.7, 0, 0, FROST[5]]]);
}

const S = {
  K: { w: 8, h: 54 }, len: 26.4, neck: 0.4, ri: 3, si: 4, ti: 5, bell: 10, stiff: 0.15, foot: 62,
  ROBE, CAPE: ROBE, SLEEVE: SLV, TRIM: ICE, HANDS: hands(PH.plate, 1), HANDSF: hands(PH.plate, 0), HEAD, BOOT: PH.leather,
  IDLE: { hip: [0, 30.4], lean: 2, curl: 5, an: [17.6, 32.6], tw: 2.4, rn: 1.03, nh: 'fist', af: [11.6, 24.6], bf: 1, fh: 'limp', fn: [7, 0, 0], ff: [-4.6, 0, 0], st: 177, ch: 0 },
  keep: (c) => GLOW.has(c),
  // icicles: long and short, the frost white on their points
  hem(x, b, u, L) { const n = [0, 2, 4, 3, 1, 0, 1, 3, 1][((Math.round(u) % 9) + 9) % 9]; for (let j = 0; j < 4 - n; j++) L.d[(b - j) * L.w + x] = 0; const y = b - Math.max(0, 4 - n); if (!L.a(x, y)) return; L.px(x, y, ICE[n > 2 ? 6 : 5]); L.px(x, y - 1, ICE[n > 1 ? 5 : 4]); L.px(x, y - 2, ICE[4]); if (n > 2) L.px(x, y - 3, ICE[4]); },
  skirt: (c) => skirtOf(c, { w: 1.4, F: ROBE, n: 3, hem: S.hem,
    // the join: a band of pale ice-blue, frost ferns stitched up it in silver
    split: (L) => downFront(L, c, 5, 6.6, 26, (_, [x, y], s) => { for (let d = -2; d <= 2; d++) L.px(x + d, y, ICE[d === -2 ? 2 : d === 2 ? 4 : 3]); const z = s % 5; if (s < 23) { if (z !== 4) L.px(x, y, SILVER[z === 2 ? 6 : 5]); if (z === 2) { L.px(x - 1, y, SILVER[6]); L.px(x + 1, y, SILVER[6]); } if (z === 1) { L.px(x - 2, y, SILVER[4]); L.px(x + 2, y, SILVER[5]); } } }, -1) }),
  breast(L, { m }) { shape(L, m, [[-5.4, 13.4], [0, 15], [5.8, 13.4], [7.6, 9], [7.4, 5], [6.6, 1, 1], [-6, 1, 1], [-6.4, 7]], ROBE, 3, { planes: [[2, [[-8, 15], [-2, 15], [-2.4, 0], [-8, 0]]], [4, [[5, 13], [8, 9], [7.6, 0], [5.4, 0], [5.6, 7]]]] }); },
  belt(L, { m, sk }) { shape(L, m, [[-6.2, 3, 1], [7.2, 2.6, 1], [7.4, -0.6, 1], [-6.2, -0.2, 1]], PH.leather, 3, { sharp: 1, top: 1, under: -1 }); const b = m(4.6, 1), x = R(b[0]) - 2, y = R(b[1]) - 2; L.rect(x, y, 5, 4, SILVER[5]); L.hline(x, x + 4, y, SILVER[6]); L.hline(x, x + 4, y + 3, SILVER[3]); L.rect(x + 1, y + 1, 3, 2, ICE[3]); L.px(x + 3, y + 1, ICE[6]); },
  cape: (c) => capeOf(c, { n: 2, LIN: ROBE, ln: 1, hem: S.hem, out: [[1, 0], [-5.4, 0.6], [-9, 6], [-10.4, 13], [-12.4, 22], [-15.4, 31], [-18, 38, 1], [-9, 38.6, 1], [-2, 37.4, 1], [-1, 26], [0, 12]],
    planes: [[1, [[-10, 2], [-8, 3], [-9.4, 13], [-12.6, 25], [-16.4, 40], [-22, 40], [-13, 21]]], [3, [[-7.6, 3], [-6.4, 3], [-8.4, 15], [-11.4, 27], [-14.2, 40], [-16, 40], [-12.4, 26], [-9, 14]]], [1, [[-5.4, 6], [-4.4, 6], [-7, 21], [-9.6, 40], [-12, 40], [-8.6, 22]]], [3, [[-4, 8], [-2.8, 8], [-4.6, 22], [-6, 40], [-8.4, 40], [-6.4, 22]]], [0, [[-1.6, 8], [0.4, 8], [-0.8, 24], [-1, 40], [-4, 40], [-3.4, 24]]]] }),
  // the wolf: two rows of long locks over both shoulders, the under row darker, a ruff standing behind the neck
  mantle(c) { const { st, m, p } = c, tw = p.tw * 0.5, o = p.armOut ? 3.4 : 0, T = m.tilt, put = (L, l, i) => { for (const [x, y, a, n, w] of l) lock(L, m(x + tw, y), a - T, n, w, FUR, i, { bend: x < 0 ? -12 : 12 }); };
    lay(st, (L) => {
      put(L, [[8.8, 11, 26, 6, 2], [5.8, 9.6, 14, 6.2, 2.1], [2, 8.8, 4, 6.2, 2.2], [-2.2, 8.4 + o, -4, 7, 2.3], [-6, 8 + o, -12, 8.6, 2.3], [-8.8, 10.4 + o * 0.4, -26, 8, 2.2]], 3);
      put(L, [[7.6, 12.4, 40, 6, 2], [5, 11.2, 20, 6.4, 2.2], [1.4, 10.6, 6, 6.4, 2.2], [-2.2, 11, -8, 7, 2.3], [-5.6, 11.8, -22, 7.4, 2.3], [-8, 13.6, -44, 6.4, 2.1]], 4);
      put(L, [[-6, 15.4, -78, 5.6, 1.9], [-4, 15.6, -40, 5.4, 2], [-0.4, 14.6, -8, 5, 2], [3.6, 14.4, 20, 5, 2]], 5); }, { sep: INK, cast: 2 }); },
  over(c) { lay(c.st, (L) => stamp(L, MEDAL, c.m(-2.4 + c.p.tw * 0.5, 8.4)), { sep: INK }); },
  edge: [ICE[6], ICE[5], ICE[4], ICE[4]], capeDown: (c) => capeDownOf(c), skirtDown: (c) => skirtDownOf(c, { front: (L, at) => { for (let t = 0; t <= 1; t += 0.06) { const q = at(t), x = R(q[0]), y = R(q[1]), z = Math.round(t / 0.06) % 4; L.px(x, y, SILVER[z === 2 ? 6 : 5]); L.px(x, y + 1, ICE[4]); if (z === 2) { L.px(x, y - 1, SILVER[6]); L.px(x, y + 2, SILVER[5]); } } } }),
  staff, tip: (c) => c.g.staff(POLE + 12), anch: (c) => ({ tailN: c.cp(-14, 37), tailF: c.cp(-8, 37), rope: c.m(0.6, -0.4), scarf: c.m(-5, 13) }),
};
const M = robed(S), { spring } = M, EIGHT = [0, 1, 2, 3, 4, 5, 6, 7];
export const { rig, paint, K } = M;
const top = (c, n = 9) => c.g.staff(POLE + n), ox = (c, x, y) => [c.ox + x, c.oy - y];
// ---- his breath, white on the air: q the mouth, n how old it is (1 to 3)
const breath = (n) => (c) => lay(c.st, (L) => { const q = add(c.g.nk, [11, -3]); for (const [x, y, w, h, v] of [null, [[1, 0, 3, 2, 5]], [[3, -1, 4, 2, 5], [1, 1, 2, 1, 4]], [[7, -3, 3, 2, 4], [5, 0, 3, 1, 4]]][n]) { L.rect(R(q[0] + x), R(q[1] + y), w, h, ICE[v]); L.rect(R(q[0] + x) + 1, R(q[1] + y) - 1, w - 1, 1, ICE[Math.min(6, v + 1)]); } });
// ---- ice that stands up out of the floor: prisms in two broad planes, their points cut slantwise, frost at the root of them.
// l: [[x, height, lean, half its width], ...], back ones first
export function prism(L, x, y, h, ln, w, crack) {
  const a = [x - w, y], b = [x + w, y], c = [x + w + ln * 0.8, y - h * 0.8], t = [x + ln + w * 0.1, y - h], d = [x - w + ln * 0.74, y - h * 0.7], e = [x + w * 0.1 + ln * 0.7, y - h * 0.66];
  L.poly([a, b, c, t, d], ICE[3]); L.poly([[x + w * 0.1, y], b, c, e], ICE[4]); L.poly([d, e, c, t], ICE[5]); L.poly([a, [x - w * 0.36, y], [x - w * 0.36 + ln * 0.7, y - h * 0.7], d], ICE[2]);
  L.line(R(x + w * 0.1), R(y - 1), R(e[0]), R(e[1]), ICE[5]); if (h > 12) { L.line(R(c[0]) - 1, R(c[1] + 1), R(lerp(c[0], b[0], 0.55)) - 1, R(lerp(c[1], b[1], 0.55)), ICE[6]); L.px(R(t[0]), R(t[1]) + 1, FROST[5]); L.line(R(e[0]) + 1, R(e[1]) - 1, R(c[0]) - 1, R(c[1]), ICE[6]); }
  if (crack) { const q = (u, v) => [R(x + u * w + ln * v), R(y - h * v)]; const go = (pts) => { for (let i = 0; i + 1 < pts.length; i++) { const m = q(...pts[i]), n = q(...pts[i + 1]); L.line(m[0], m[1], n[0], n[1], INK); L.line(m[0] + 1, m[1], n[0] + 1, n[1], FROST[5]); } }; go([[-0.9, 0.52], [-0.1, 0.44], [0.2, 0.3], [0.9, 0.24]]); if (crack > 1) { go([[0.1, 0.8], [0.3, 0.6], [-0.1, 0.44]]); go([[0.2, 0.3], [-0.4, 0.16], [0, 0.02]]); } }
}
export function crust(L, x, y, r, s = 0) { for (let i = -r; i <= r; i++) { const e = 1 - Math.abs(i) / (r + 1), h = 1 + Math.round(e * 2 * (0.5 + 0.5 * Math.sin(i * 1.7 + s))); L.rect(R(x + i), R(y - h), 1, h, ICE[i % 3 ? 5 : 6]); } }
// his ward: a stand of sea-ice as tall as himself. w: 1 rising, 2 and 3 whole, 4 chipped, 5 cracked through
const wall = (w) => (c) => { const x = c.ox + 30, y = c.oy, k = w === 1 ? 0.46 : 1; lay(c.st, (L) => { prism(L, x + 8, y, 34 * k, 5, 4); prism(L, x - 7, y, 26 * k, -4, 3.6); }); lay(c.st, (L) => prism(L, x + 3.4, y, 60 * k, 3, 5.6, w > 4 ? 2 : 0), { sep: INK }); lay(c.st, (L) => { prism(L, x - 3, y, 48 * k, -2, 4.6, w > 3 ? 1 : 0); }, { sep: INK }); lay(c.st, (L) => { prism(L, x + 10.6, y, 15 * k, 5, 2.8); prism(L, x - 9, y, 11 * k, -3, 2.6); crust(L, x + 1, y, 17, w); }, { sep: INK });
  if (w === 4 || w === 5) lay(c.st, (L) => splinters(L, [x - 4, y - 34], w === 4 ? [[290, 6, 5, 1.6], [250, 7, 4, 1.4]] : [[300, 7, 5, 1.6], [262, 9, 5, 1.6], [236, 6, 4, 1.4]], [ICE[3], ICE[5], ICE[6]])); };
const burst = (c) => { lay(c.st, (L) => { const x = c.ox + 32, y = c.oy; prism(L, x - 6, y, 9, -2, 3.4); prism(L, x + 5, y, 13, 3, 4); crust(L, x, y, 16, 2); }); lay(c.st, (L) => { splinters(L, ox(c, 32, 30), [[96, 6, 11, 2.6], [128, 10, 9, 2.4], [160, 9, 12, 2.8], [196, 13, 9, 2.2], [232, 9, 8, 2], [60, 9, 9, 2.4], [30, 13, 7, 2], [146, 24, 6, 1.6], [82, 23, 6, 1.6], [204, 25, 6, 1.6]], [ICE[3], ICE[5], FROST[5]]); }); };
const star = (r, turn, h = 4) => (c) => lay(c.st, (L) => flake(L, top(c), r, turn, { heart: h }));
const rooted = (r, s, l = []) => (c) => lay(c.st, (L) => { const q = c.g.staff(0); for (const [x, h, ln, w] of l) prism(L, q[0] + x, c.oy, h, ln, w); crust(L, q[0], c.oy, r, s); });
const UPN = { fn: [7, 0, 0], ff: [-6, 0, 0] }, LUNGE = { fn: [10.4, 0, 0], ff: [-6.4, 0, 16] };
const HOLD = { hip: [-1.6, 30.8], lean: -5, curl: 0, head: 'up', tw: 2, stF: 1, an: [15.4, 28.6], nh: 'claw', af: [19, 55.4], low: 4, reach: 1.12, bf: -1, fh: 'fist', st: 177, gr: 25, ch: 1, ...UPN };
const DRIVE = { hip: [3, 25.2], lean: 19, curl: 9, head: 'down', an: [25, 22.6], rn: 1.06, af: [25.4, 31.6], reach: 1.04, stF: 1, nh: 'fist', fh: 'fist', st: 178, ch: 1, ...LUNGE };
const COUCH = { hip: [-4, 27.6], lean: -6, curl: 2, tw: -3, an: [-11.4, 31.6], bn: -1, armOut: 1, st: 91, gr: 26, af: [15, 29.4], fh: 'palm', fhOver: 1, ch: 1, fn: [8, 0, 0], ff: [-10, 0, 0] };
const KNEEL = { hip: [-6, 17], lean: 27, curl: 17, head: 'spent', an: [18, 25], rn: 1.12, af: [18.4, 32], reach: 1.06, fh: 'fist', fhOver: 1, st: 180, dull: 1, fn: [6, 0, 0], ff: [-15, 0, 40], toe: 1 };
// the slack of the cord, hung in a loop from the hand that has drawn it (n: which hand, 1 the far one)
const slack = (n, h) => (c) => lay(c.st, (L) => { const q = add(n ? c.g.aF.wr : c.g.aN.wr, [1, 1]), e = add(n ? c.g.aN.wr : c.g.aF.wr, [1, 0]); for (let t = 0; t <= 1; t += 0.02) { const x = lerp(q[0], e[0], t), y = lerp(q[1], e[1], t) + 2 * Math.sin(Math.PI * t); L.px(R(x), R(y), ICE[Math.floor(t * 22) & 1 ? 6 : 4]); L.px(R(x), R(y) + 1, ICE[Math.floor(t * 22) & 1 ? 4 : 3]); } for (let t = 0; t <= 1; t += 0.02) { const a = Math.PI * 2 * t, x = q[0] - 1 + Math.sin(a) * 3.4, y = q[1] + h * 0.5 - Math.cos(a) * h * 0.5; L.px(R(x), R(y), ICE[Math.floor(t * 22) & 1 ? 5 : 3]); } });
const HAUL = { hip: [3.4, 26.8], lean: 15, curl: 7, nost: 1, ...LUNGE, fn: [11.4, 0, 0] };
const BARED = { hip: [0.4, 28.4], lean: 7, curl: 6, stF: 0, an: [15, 31], af: [20.6, 40], fh: 'halt', st: 176, ch: 1, fn: [7.4, 0, 0], ff: [-6.6, 0, 6] };
export const clips = {
  // he stands like a post in the ice: a slow breath that smokes on the air, the staff never stirring
  idle: { loop: 1, keys: spring(EIGHT.map((j) => { const b = [0, 0.3, 0.7, 1, 1, 0.6, 0.2, 0][j]; return k(7, { hip: [0, 30.4 - b * 0.8], curl: 5 + b * 1.8, tw: 2.4 + b * 0.5, hy: [0, 0, -0.3, -0.6, -0.6, -0.2, 0.1, 0][j], an: [17.6, 32.6 - b * 0.6], af: [11.6 + b * 0.5, 24.6 - b * 0.4], stt: [16.6, 0.6], light: j > 3 && j < 7 ? breath(j - 3) : 0 }); }), true) },
  // a heavy walk; the staff goes down with the far foot and stays where it is set
  walk: { loop: 1, keys: spring(EIGHT.map((j) => { const q = M.step(j, 3); return k(5, { ...q, lean: 6, curl: 6, an: [18 + q.c * -1.4, 33.6 + Math.abs(q.c) * 0.5 + q.sy0 * 0.4], af: [9.6 + q.c * 2.6, 24.6], stt: [17.6 + q.sx0, 0.6 + q.sy0] }); }), true, { ca: -12 }) },
  jump: { keys: spring([
    k(6, { hip: [0, 24.4], lean: 15, curl: 9, head: 'down', an: [19, 27.6], af: [13, 24], fn: [6.4, 0, 0], ff: [-6, 0, 10], cape: [-26, -20, -14, -12] }), k(8, { hip: [0, 32], lean: 2, curl: 1, head: 'up', an: [15, 41], st: 172, gr: 32, af: [13, 38], fh: 'open', fn: [5, 6, 12], ff: [-5, 3, 38], cape: [-5, -3, -1, 0] }),
    k(8, { hip: [0, 31], lean: 3, curl: 6, an: [16, 43], st: 176, gr: 34, af: [-6, 44], bf: -1, fh: 'open', fn: [7, 4, -10], ff: [-4, 8, 18], ca: -40 })]) },
  land: { keys: spring([k(4, { hip: [0, 22], lean: 19, curl: 11, head: 'down', an: [21, 24], af: [14, 19], fn: [8, 0, 0], ff: [-8, 0, 10], ca: -34, dust: [[-15, 3], [16, 3]] }), k(6, { hip: [0, 27.4], lean: 8, curl: 8, an: [15.6, 30], af: [12, 24], fn: [6.8, 0, 0], ff: [-5.6, 0, 0], ca: -8 })]) },
  // the staff goes up in the far hand and the frost opens on the head of it, a star with six arms, while the other hand feels
  // for him along the floor (held); then the foot of it is driven down with both, and the ice stands up where the ring lay
  cast: { ev: { 1: 'lay', 4: 'set', 6: 'ice' }, pt: { 1: [49, -2], 4: [18, -100], 6: [18, -2] }, keys: spring([
    k(3, { hip: [-0.4, 30], lean: 3, curl: 6, af: [16.6, 40], fh: 'fist', fhOver: 1 }), k(4, { ...HOLD, hip: [-0.8, 30.2], lean: -1, curl: 3, head: 'level', an: [14.4, 29], af: [19, 46], gr: 26, st: 178, ch: 0 }),
    k(5, { ...HOLD, hip: [-1.2, 30.6], lean: -4, af: [19.2, 52.4], gr: 25.5, before: star(8, 30, 3) }), k(9, { ...HOLD, before: star(15, 0, 5) }), k(9, { ...HOLD, hip: [-1.9, 30.7], lean: -6, af: [18.6, 56], an: [15.8, 28], before: star(16.4, 30, 5) }),
    k(4, { hip: [2, 28.6], lean: 12, curl: 5, stF: 1, an: [21, 31.4], nh: 'fist', af: [22, 42], fh: 'fist', st: 178, gr: 35, ch: 1, fn: [9.4, 2.6, -8], ff: [-6.2, 0, 10], ca: 6, before: star(10, 14, 4) }),
    k(3, { ...DRIVE, light: rooted(9, 0, [[-7, 9, -3, 2.4], [8, 12, 4, 2.6]]), dust: [[14, 3]] }), k(3, { ...DRIVE, hip: [3.2, 24.6], an: [25, 21.6], af: [25.4, 30.6], light: rooted(13, 1, [[-10, 13, -4, 2.8], [11, 17, 5, 3], [16, 8, 4, 2.2]]) }),
    k(4, { ...DRIVE, hip: [3, 25], ch: 0, light: rooted(14, 2, [[-10, 10, -4, 2.8], [11, 13, 5, 3], [16, 6, 4, 2.2]]) }), k(4, { ...DRIVE, hip: [2.4, 26.4], lean: 15, ch: 0, an: [23.4, 25.4], af: [24, 34], light: rooted(12, 3) }),
    k(4, { hip: [1.6, 28], lean: 11, curl: 8, an: [19.4, 29], af: [19.6, 37], fh: 'fist', fhOver: 1, st: 178, fn: [8.4, 1.6, -8], ff: [-5.6, 0, 4] }), k(4, { hip: [0.6, 29.6], lean: 5, curl: 6, an: [15.8, 31.6], af: [14.6, 31], st: 177 }), k(4, { hip: [0.2, 30.2], lean: 3, curl: 5, an: [15.2, 32.4], af: [12.4, 26], st: 177 })]) },
  // the whole staff couched back over his shoulder like a spear, the other hand laid along the way it is to go (held); thrown.
  // It is out of his hands then, on a cord of frost, and he draws it home hand over hand
  throw: { ev: { 3: 'sight', 6: 'harpoon' }, pt: { 3: [34, -32], 6: [38, -42] }, keys: spring([
    k(3, { hip: [-0.6, 30], lean: 0, curl: 4, an: [11, 40], st: 140, gr: 28, af: [15, 36] }), k(3, { ...COUCH, hip: [-2, 29.6], lean: -4, tw: -1, an: [3, 35], bn: 1, armOut: 0, st: 118, gr: 27, af: [15, 38], fh: 'open', fhOver: 0, ch: 0, fn: [6.6, 2, -8], ff: [-6, 0, 0] }),
    k(4, { ...COUCH, hip: [-3.2, 29], lean: -4, an: [-7, 32.6], st: 97, gr: 26, af: [14.6, 31.4] }), k(9, COUCH), k(9, { ...COUCH, hip: [-4.6, 28.2], lean: -8, an: [-13, 31.4], st: 91, gr: 26, af: [14.4, 29.4] }),
    k(3, { hip: [1, 27.6], lean: 9, curl: 3, tw: 1, an: [-3, 34], bn: -1, armOut: 1, st: 90, gr: 26, af: [19, 28], fh: 'open', ch: 1, fn: [11, 3, -10], ff: [-9, 0, 14], cape: [-20, -14, -8, -6] }),
    k(3, { ...HAUL, hip: [5.4, 26], lean: 27, curl: 4, tw: 4, head: 'up', an: [29.4, 37], nh: 'open', armOut: 1, af: [-9, 28], bf: -1, fh: 'open', ff: [-8, 0, 28], cape: [-52, -46, -34, -26] }),
    k(8, { ...HAUL, hip: [5, 26.4], lean: 10, curl: 5, an: [17.4, 37], af: [6, 31], fh: 'fist', farOver: 1, cape: [-44, -36, -26, -18], light: slack(1, 7) }), k(8, { ...HAUL, hip: [1.6, 26.6], lean: 6, an: [1, 30], af: [15.6, 38], fh: 'fist', light: slack(0, 10) }), k(8, { ...HAUL, hip: [4.4, 26.6], lean: 10, curl: 5, an: [17, 37], af: [5, 31], fh: 'fist', farOver: 1, light: slack(1, 12) }), k(8, { ...HAUL, hip: [-1.6, 25.6], lean: -9, curl: 4, head: 'up', an: [-4, 29.6], bn: -1, af: [14.8, 38], fh: 'fist', fn: [11.4, 0, -6], ff: [-8, 0, 0], light: slack(0, 14) }),
    k(5, { hip: [1.4, 28.4], lean: 6, curl: 5, an: [18, 38], st: 118, gr: 33, af: [13, 33], fh: 'fist', fn: [9, 1.6, -8], ff: [-6, 0, 6] }), k(4, { hip: [0.4, 29.8], lean: 3, curl: 5, an: [16.4, 35], st: 158, gr: 35, af: [12, 28] }), k(4, { hip: [0, 30.2], an: [15.2, 32.8], af: [11.8, 25], st: 176 })]) },
  // the foot of the staff struck on the floor, and sea-ice stands up before him, his palm to the back of it; when it goes he is
  // thrown back off it, and hangs on the staff with his head down: open
  wall: { keys: spring([
    k(3, { hip: [-0.6, 30.8], lean: -3, curl: 2, tw: 2, an: [14.4, 41.6], st: 178, gr: 37, af: [15.4, 50], fh: 'fist', fhOver: 1, head: 'up' }), k(4, { hip: [1, 26.6], lean: 17, curl: 9, head: 'down', an: [21, 26.4], rn: 1.04, af: [21.4, 35.6], fh: 'fist', fhOver: 1, st: 178, ch: 1, fn: [7.4, 0, 0], ff: [-6.6, 0, 10], light: wall(1), dust: [[16, 3]] }),
    k(4, { ...BARED, light: wall(2) }), k(6, { ...BARED, light: wall(3) }), k(6, { ...BARED, hip: [-0.2, 27.8], lean: 4, curl: 8, light: wall(4) }), k(6, { ...BARED, hip: [-0.8, 27], lean: 2, curl: 10, head: 'down', light: wall(5) }),
    k(5, { hip: [-4, 28], lean: -17, curl: -5, tw: -2, head: 'wince', an: [13, 40], st: 190, gr: 36, af: [9, 55], bf: -1, fh: 'open', fn: [4, 4, -20], ff: [-9.6, 0, 0], light: burst }), k(9, KNEEL),
    k(9, { ...KNEEL, hip: [-6, 16.4], lean: 30, an: [18, 24], af: [18.4, 30.6] }), k(5, { hip: [-3.4, 22.4], lean: 17, curl: 13, head: 'down', an: [18, 29], rn: 1.06, st: 180, af: [18.2, 36], fh: 'fist', fhOver: 1, fn: [6, 0, 0], ff: [-10, 0, 22], cape: [-30, -24, -16, -10] })]) },
  hurt: { keys: spring([
    k(3, { hip: [-2, 30], lean: -13, curl: -6, tw: -1, head: 'wince', an: [13, 38], st: 188, gr: 36, af: [15, 44], fh: 'open', fn: [5.6, 3, -16], ff: [-7, 0, 0] }), k(4, { hip: [-4.6, 28.4], lean: -19, curl: -6, head: 'wince', an: [11, 38], st: 194, gr: 36, af: [12, 49], fh: 'open', fn: [3.4, 5, -24], ff: [-10, 0, 0], cape: [-2, -8, -14, -10] }),
    k(5, { hip: [-4, 26.6], lean: 11, curl: 11, head: 'spent', an: [16.4, 28.6], rn: 1.04, st: 181, af: [8, 32], fh: 'fist', farOver: 1, fn: [3.4, 0, 0], ff: [-10.6, 0, 4], cape: [-32, -24, -16, -12] }), k(5, { hip: [-1.4, 29], lean: 7, curl: 8, an: [14.4, 31.6], st: 180, af: [11, 27], fn: [5, 0, 0], ff: [-6, 0, 0], cape: [-14, -9, -5, -3] })]) },
  // he slides down the staff to his knees and is laid on his back; the ice on it goes dull where it falls
  death: { keys: M.fall([4, 5, 5, 5, 5, 5, 5, 6, 7, 17], [{ an: [13, 38], st: 188, gr: 36 }, { an: [15.4, 31], st: 180, af: [15.8, 39], fhOver: 1 }, { hip: [-7, 20], lean: -6, curl: 9, an: [12, 24], stt: [14.6, 0.6], af: [12.4, 31], fh: 'fist', fhOver: 1 }, { lost: [16, 1, 158] }, { lost: [18, 1, 128] }, { lost: [20, 1.6, 101], dust: [[-50, 4], [-56, 2.6], [84, 3]] }, { lost: [20, 1.8, 91] }]) },
};
// ---- what he calls up. mark: the ring of frost under him, a star of it lying flat; ice: the prisms standing up out of it and
// going to water; harp: the staff in the air, its head to the right
const flat = (v) => { const im = new Img(42, 18), q = [21, 14]; for (let a = 0; a < 6; a++) { const th = ((a * 60 + (v ? 30 : 0)) * Math.PI) / 180, u = [Math.sin(th) * 16, Math.cos(th) * 3.6]; im.line(q[0], q[1], R(q[0] + u[0]), R(q[1] + u[1]), ICE[v ? 5 : 4]); const e = [q[0] + u[0] * 0.62, q[1] + u[1] * 0.62]; for (const g of [-0.5, 0.5]) im.line(R(e[0]), R(e[1]), R(e[0] + Math.sin(th + g) * 6), R(e[1] + Math.cos(th + g) * 1.8), ICE[v ? 6 : 5]); } hoop(im, q, 17.6, 3.6, [ICE[6], ICE[5], ICE[4]], { w: 1.5 }); im.rect(q[0] - 2, q[1] - 1, 4, 2, FROST[5]); if (v) for (const [x, h] of [[-15, 4], [-8, 6], [0, 7], [9, 6], [15, 4]]) im.rect(q[0] + x, q[1] + 2 - h, 1, h - 3, ICE[6]); im.outline(INK); return { img: im, ox: 21, oy: 14 }; };
const STAND = [[-10, 24, -4, 3.6], [11, 30, 5, 3.8], [-3.4, 40, -2, 4.6], [5, 34, 2, 4], [-14, 11, -4, 2.6], [15, 13, 4, 2.6]];
const stand = (h, i) => { const im = new Img(46, 54), x = 23, y = 50; STAND.forEach(([dx, H, ln, w], n) => { const L = new Img(46, 54), z = H * h * (0.9 + ((n + i) % 2) * 0.12); if (z < 4) return; prism(L, x + dx, y, z, ln * h, Math.max(2, w * (0.7 + 0.3 * h))); L.outline(INK); im.blit(L, 0, 0); }); const L = new Img(46, 54); crust(L, x, y, 17, i); L.outline(INK); im.blit(L, 0, 0); return { img: im, ox: 23, oy: y }; };
const thrown = () => { const im = new Img(84, 22), m = staffSpace([5, 11], 90); staff(im, m, { ch: 1 }); im.outline(INK); return { img: im, ox: 74, oy: 11 }; };
// where he can be struck, key by key: the boxes the fight has always had (one box: the same in every key)
const BODY = {idle: [-8, -54, 16, 54], walk: [-7, -54, 16, 54], cast: [[-8, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54], [-9, -54, 16, 54], [-9, -54, 16, 54], [-8, -54, 16, 54], [-6, -54, 16, 54], [-6, -54, 16, 54], [-6, -54, 16, 54], [-7, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54]], throw: [[-8, -54, 16, 54], [-9, -54, 16, 54], [-11, -54, 16, 54], [-12, -54, 16, 54], [-12, -54, 16, 54], [-7, -54, 16, 54], [-3, -54, 16, 54], [-4, -54, 16, 54], [-5, -54, 16, 54], [-5, -54, 16, 54], [-5, -54, 16, 54], [-7, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54]], wall: [[-8, -54, 16, 54], [-7, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54], [-8, -54, 16, 54], [-11, -54, 16, 54], [-12, -54, 16, 54], [-10, -54, 16, 54], [-8, -54, 16, 54]], hurt: [[-10, -54, 16, 54], [-12, -54, 16, 54], [-11, -54, 16, 54], [-9, -54, 16, 54]], death: [[-11, -54, 16, 54], [-10, -54, 16, 54], [-9, -54, 16, 54], [-8, -44, 16, 44], [-7, -44, 16, 44], [-8, -44, 16, 44], [-12, -12, 24, 12], [-12, -12, 24, 12], [-12, -12, 24, 12], [-12, -12, 24, 12]], jump: [-8, -54, 16, 54], land: [-8, -54, 16, 54]};
for (const [n, b] of Object.entries(BODY)) clips[n].body = typeof b[0] === 'number' ? clips[n].keys.map(() => b) : b;
export function bakeKind() { return ramped({ clips: M.bake(clips), shots: { mark: [flat(0), flat(1)], ice: [stand(0.26, 0), stand(0.72, 1), stand(0.94, 0), stand(1.06, 1), stand(0.5, 0)], harp: [thrown()] } }); }
