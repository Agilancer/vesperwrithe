// The Blind Augur (the magi of Phobos): the old seer of the first atlas, drawn again. A gold crown over an ochre hood, his eyes
// bound in a band of gold, a hooked nose and a sunken cheek; a grey collar clasped by a bone medallion with a gold eye; an ochre
// robe with a chain of silver rings let down the front of it and gold scales at the hem; and a staff that ends in a gold ring
// about a violet stone, which does his seeing. He is very old, and leans on it.
// The bones and the cloth are _magister.mjs; the fight is src/foes/redo/blindaugur.js.
import { ramped } from './_ramps.mjs';
import { robed, hands, disc, hoop, along, poly, stroke, skirtOf, downFront, capeOf, skirtDownOf, capeDownOf, tipped, recolour, k, lay, shape, stamp, mk, key, add, sub, dir, clamp, lerp, R, Img, INK, PAL, puff, down } from './_magister.mjs';
const { PHOBOS: PH, HERO, ENV, FOES_GARRISON: FG } = PAL;
export const ROBE = PH.ochre, GOLD = ENV.gold, LIGHT = FG.holy, STONE = PH.rune, GREY = PH.plate, BONE = PH.bone, WOOD = ENV.wood;
const GLOW = new Set([LIGHT[3], LIGHT[4], GOLD[4], GOLD[5], STONE[2], STONE[3], BONE[5]]);
const HP = { k: INK, ...key({ 123456: [ROBE, 0] }), ...key({ pqrstu: [GOLD, 0] }), ...key({ abcde: [HERO.skin, 0] }), m: STONE[2], M: STONE[3], g: BONE[2], h: BONE[3], H: BONE[4], I: BONE[5] };
const LEVEL = mk(`
    .......u............
    ..t....tu....u......
    ..st...stu..tu......
    ..rst..rstu.tt......
    ...rst.rstusst......
    ...qrsrrsttsss......
    ....qqrrsmMtts......
    ..45pqqrrmmsss......
    .3456ppppqqqrr......
    .3456kkbbbccdd......
    gghhhhhHHHHHIIII....
    .gghhhhhHHHHHIIII...
    ..gghhhhhHHHHHII....
    .334556kkkkkkkkcd...
    .2345566kabbbccddd..
    ..2345566kabbbccd...
    ..1234556kkabbcc....
    ...1234556kakkkk....
    ....1234556kbbcd....
    .....1233445kkbc....
    ......11223..kk.....`, HP, [7, 18]);
const UP = tipped(LEVEL, -13, [[-9, -1]]), DOWN = tipped(LEVEL, 15, [[-9, -1]]);
export const HEAD = { level: LEVEL, up: UP, down: DOWN, wince: UP, spent: DOWN, out: LEVEL };
const MEDAL = mk(`
    ...45...
    ..4sq5..
    .4srrq5.
    4srttrq5
    3qrttrs4
    .3qrrs4.
    ..3qs4..
    ...34...`, { ...HP, 3: BONE[2], 4: BONE[3], 5: BONE[4] }, [4, 4]);

// ---- the staff: 58 px of old wood shod in gold, and the ring with the stone hung in it. see: 0 asleep, 1 awake, 2 blazing
const POLE = 57, EYE = POLE + 7;
export function ring(L, m, see = 0, r = 5.6) {
  const q = m(EYE), T = see > 1 ? [GOLD[3], GOLD[4], GOLD[5]] : [GOLD[2], GOLD[3], GOLD[4]]; disc(L, q, r - 1, [[1, 0, 0, see ? LIGHT[see > 1 ? 3 : 1] : INK]]); hoop(L, q, r, r, T, { w: 2.4 });
  for (const a of [180, 105, 255]) { const e = add(q, dir(a + (180 - m.a) * -1), r + 1.4); L.rect(R(e[0]) - 1, R(e[1]) - 1, 2, 2, T[2]); }
  disc(L, q, 2.6, see > 1 ? [[1, 0, 0, LIGHT[4]], [0.5, 0, 0, STONE[3]]] : [[1, 0, 0, STONE[see ? 2 : 1]], [0.66, 0.16, -0.2, STONE[see ? 3 : 2]]]); if (see < 2) { L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 2, see ? STONE[0] : INK); L.px(R(q[0]) + 1, R(q[1]) - 2, STONE[4]); }
}
export function staff(L, m, p) {
  along(L, m, 0, POLE, 1.05, (s, t) => (s < 2.4 ? GOLD[t * m.lit > 0 ? 4 : 2] : WOOD[(t * m.lit > 0 ? 5 : 3) - (Math.floor(s) % 17 === 9 ? 1 : 0)]));
  if (p.bare) return; along(L, m, POLE - 5, POLE + 1.6, 1.9, (s, t) => (Math.abs(t) > 1.1 && (s < POLE - 3.6 || s > POLE - 2) ? 0 : GOLD[t * m.lit > 0.4 ? 4 : t * m.lit > -0.6 ? 3 : 2])); ring(L, m, p.see || 0);
}
// ---- the light of it: rays standing round the ring, long and short, hard-edged
export function rays(L, q, r0, n, turn = 0, l = [9, 5]) { for (let i = 0; i < n; i++) { const a = turn + (i * 360) / n, u = dir(a), w = [u[1], -u[0]], z = l[i % l.length], b = 1.5 + (i % 2 ? 0 : 0.5); L.poly([add(add(q, u, r0), w, b), add(q, u, r0 + z), add(add(q, u, r0), w, -b)], LIGHT[i % 2 ? 2 : 3]); if (z > 6) { const a0 = add(q, u, r0), a1 = add(q, u, r0 + z * 0.6); L.line(R(a0[0] - 0.5), R(a0[1] - 0.5), R(a1[0] - 0.5), R(a1[1] - 0.5), LIGHT[4]); } } }
const link = (L, x, y, v) => { if (v) { L.rect(x, y - 2, 1, 4, GREY[4]); L.px(x, y - 2, GREY[6]); L.rect(x + 1, y - 1, 1, 2, GREY[3]); return; } L.hline(x - 1, x + 1, y - 2, GREY[6]); L.hline(x - 1, x + 1, y + 2, GREY[3]); L.rect(x - 2, y - 1, 1, 3, GREY[4]); L.rect(x + 2, y - 1, 1, 3, GREY[5]); };
const S = {
  K: { w: 8, h: 56 }, len: 25.4, toeUp: 1.8, neck: 2, ri: 3, si: 3, ti: 4, bell: 5, stiff: 0.14, foot: 60, B: { TH: 14.4, SH: 12.8, UA: 9.8, FA: 9.6 },
  ROBE, CAPE: ROBE, SLEEVE: BONE, TRIM: GOLD, NEAR: down(ROBE, 1), HANDS: hands(GREY, 0), HANDSF: hands([GREY[0], GREY[0], GREY[1], GREY[2], GREY[3]], 0), HEAD, BOOT: PH.leather,
  IDLE: { hip: [-1, 28.6], lean: 9, curl: 15, hx: 0.6, an: [18, 31], tw: -0.6, nh: 'fist', af: [15, 27], bf: 1, fh: 'limp', fn: [6.4, 0, 0], ff: [-5, 0, 0], st: 178, see: 0, bell: 0 },
  keep: (c) => GLOW.has(c),
  // gold scales, two rows, the lower half a scale along
  hem(x, b, u, L) { const v = ((Math.round(u) % 6) + 6) % 6, w = (v + 3) % 6, C = (q, j) => [[2, 3, 4], [3, 4, 5], [3, 4, 4], [2, 3, 4], [1, 2, 3], [0, 0, 1]][q][j]; for (let j = 0; j < 3; j++) { const c = C(v, 2 - j); L.px(x, b - j, c ? GOLD[c] : ROBE[1]); const d = C(w, 2 - j); L.px(x, b - 3 - j, d ? GOLD[Math.max(1, d - 1)] : ROBE[1]); } },
  chem(x, b, u, L) { const v = ((Math.round(u) % 5) + 5) % 5; L.px(x, b, GOLD[v < 3 ? 4 : 3]); L.px(x, b - 1, GOLD[2]); if (v === 1) { L.px(x, b - 4, GOLD[4]); L.px(x, b - 5, GOLD[3]); } },
  skirt: (c) => skirtOf(c, { w: 1.2, n: 3, hem: S.hem,
    split: (L) => { downFront(L, c, 5, 6.6, 26, (_, [x, y]) => { for (let q = -3; q <= 3; q++) L.px(x + q, y, q === -3 ? GOLD[1] : q === 3 ? GOLD[3] : ROBE[1]); }, -1); [[4, 0], [8, 1], [12, 0], [16, 1], [20, 0]].forEach(([s, v]) => { const q = c.sk(5 + (1.6 * s) / 26, -s); link(L, R(q[0]), R(q[1]), v); }); } }),
  breast(L, { m }) { shape(L, m, [[-5.4, 13.4], [0, 15], [5.6, 13.4], [7.4, 9], [7.2, 5], [6.4, 1, 1], [-6, 1, 1], [-6.4, 7]], ROBE, 3, { planes: [[2, [[-8, 15], [-2, 15], [-2.4, 0], [-8, 0]]], [4, [[5, 13], [8, 9], [7.6, 0], [5.2, 0], [5.4, 7]]]] }); },
  belt(L, { m }) { shape(L, m, [[-6, 3, 1], [7, 2.6, 1], [7.2, -0.4, 1], [-6, 0, 1]], PH.leather, 3, { sharp: 1, top: 1, under: -1 }); const b = m(4.6, 1.2), x = R(b[0]) - 2, y = R(b[1]) - 2; L.rect(x, y, 4, 4, GOLD[3]); L.hline(x, x + 3, y, GOLD[4]); L.rect(x + 1, y + 1, 2, 2, STONE[1]); L.px(x + 2, y + 1, STONE[3]); },
  cape: (c) => capeOf(c, { n: 2, LIN: ROBE, ln: 1, hem: S.chem, out: [[1, 0], [-5.6, 0.6], [-9, 6], [-10.6, 14], [-13, 22], [-16, 30], [-18.4, 36.4, 1], [-9.4, 37, 1], [-2, 36, 1], [-1, 25], [0, 12]],
    planes: [[1, [[-10, 2], [-8, 3], [-9.4, 13], [-12.8, 25], [-16.8, 38], [-23, 38], [-13, 21]]], [3, [[-7.6, 3], [-6.4, 3], [-8.4, 15], [-11.6, 26], [-14.6, 38], [-16.2, 38], [-12.6, 25], [-9, 14]]], [1, [[-5.4, 6], [-4.4, 6], [-7, 21], [-9.8, 38], [-12.4, 38], [-8.8, 22]]], [3, [[-4, 8], [-2.8, 8], [-4.6, 22], [-6, 38], [-8.6, 38], [-6.4, 22]]], [0, [[-1.6, 8], [0.4, 8], [-0.8, 24], [-1, 38], [-4, 38], [-3.4, 24]]]] }),
  // the collar: grey cloth in three heavy folds from behind the neck round to the breast, a pale edge to it; the hood's own
  // peak lying on his back
  mantle(c) { const { st, m, p } = c, tw = p.tw * 0.5, T = (l) => l.map(([x, y, q]) => [x + tw, y, q]);
    lay(st, (L) => { shape(L, m, T([[-3, 17], [-7, 16.4], [-10.4, 13], [-12.6, 7.6, 1], [-8, 6.4], [-5, 8]]), ROBE, 3, { planes: [[2, T([[-13, 7], [-9, 6], [-6, 9], [-9, 12]])], [4, T([[-6, 16.6], [-9.6, 13], [-11, 10], [-8, 12]])]], top: 1, under: -1 }); }, { sep: INK });
    lay(st, (L) => { shape(L, m, T([[-5.6, 16], [-1, 16.4], [4, 14.4], [7.6, 11.6], [9.4, 7.4], [6.4, 4.6], [1.6, 3.4], [-4, 4], [-8.6, 6], [-9.6, 10], [-8, 14]]), GREY, 3, { planes: [[2, T([[-10, 10], [-6, 11], [0, 7.6], [7, 6.6], [10, 4], [0, 2], [-10, 3]])], [4, T([[-7.4, 14], [-4, 14.6], [2, 11.6], [7.4, 9.4], [6.6, 11.6], [1, 14.4], [-5, 16]])], [1, T([[-8.6, 7.4], [-3, 7], [3, 5.4], [6, 5.6], [2, 4], [-5, 5]])]], lines: [[1, T([[-7.6, 12], [-2, 11], [5, 8]])], [5, T([[-8.4, 6.2], [-4, 4.4], [1.6, 3.8], [6.2, 5], [9, 7.4]])]], top: 1, back: -1, under: 0 }); }, { sep: INK }); },
  over(c) { lay(c.st, (L) => stamp(L, MEDAL, c.m(1.4 + c.p.tw * 0.5, 7.4)), { sep: INK }); },
  edge: [GOLD[4], GOLD[3], GOLD[2], ROBE[1]], cedge: [GOLD[4], GOLD[2]], capeDown: (c) => capeDownOf(c),
  skirtDown: (c) => skirtDownOf(c, { front: (L, at) => { for (let i = 0; i < 5; i++) { const q = at(0.12 + i * 0.19), x = R(q[0]), y = R(q[1]); if (i % 2) { L.rect(x - 1, y, 3, 2, GREY[4]); L.px(x, y, GREY[6]); } else { L.hline(x - 1, x + 2, y - 1, GREY[6]); L.hline(x - 1, x + 2, y + 2, GREY[3]); L.rect(x - 2, y, 1, 2, GREY[4]); L.rect(x + 3, y, 1, 2, GREY[5]); L.rect(x - 1, y, 4, 2, ROBE[0]); } } } }),
  staff, tip: (c) => c.g.staff(EYE), anch: (c) => ({ sleeve: add(c.g.aF.wr, [-3, 4]), band: add(c.g.nk, [-7, -7]), band2: add(c.g.nk, [-7, -6]), stole: c.m(0.4, -0.2) }),
};
const M = robed(S), { spring } = M, EIGHT = [0, 1, 2, 3, 4, 5, 6, 7];
export const { rig, paint, K } = M;
const eye = (c) => c.g.staff(EYE), ox = (c, x, y) => [c.ox + x, c.oy - y];
const sun = (r0, n, turn, l) => (c) => lay(c.st, (L) => rays(L, eye(c), r0, n, turn, l));
// the light let down his staff to the floor, and a low glory standing where it lands
const poured = (n) => (c) => lay(c.st, (L) => { const q = c.g.staff(1), y = c.oy; for (const [x, h, w] of [[-13, 5, 2.4], [-7, 9, 2.8], [0, 7, 2.6], [7, 10, 2.8], [13, 5, 2.4]]) { const z = h * n; L.poly([[q[0] + x - w, y], [q[0] + x * 1.24, y - z], [q[0] + x + w, y]], LIGHT[x % 2 ? 3 : 2]); if (z > 5) L.line(R(q[0] + x), y - 1, R(q[0] + x * 1.14), R(y - z * 0.6), LIGHT[4]); } });
const UPR = { hip: [-0.6, 30], lean: -3, curl: 2, head: 'up', stF: 1, an: [15.6, 30], nh: 'fist', af: [19.4, 54], low: 4.4, reach: 1.16, bf: -1, fh: 'fist', st: 171, gr: 27, fn: [6, 0, 0], ff: [-5.4, 0, 0], see: 2 };
const SET = { hip: [1.6, 26.6], lean: 12, curl: 12, stF: 1, stt: [22, 0.6], af: [22.6, 33], fh: 'fist', an: [16, 25], nh: 'fist', fn: [8, 0, 0], ff: [-6, 0, 8], see: 1 };
const LOOK = { hip: [0.6, 27.6], lean: 6, curl: 9, tw: 2, an: [13.6, 34.4], nh: 'fist', st: 113, gr: 21, af: [24, 38.6], reach: 1.05, fh: 'fist', fhOver: 1, fn: [8.6, 0, 0], ff: [-7.6, 0, 6], see: 2 };
export const clips = {
  // he leans on it and breathes; now and then the stone in the ring wakes, and looks about for him
  idle: { loop: 1, keys: spring(EIGHT.map((j) => { const b = [0, 0.3, 0.7, 1, 1, 0.6, 0.2, 0][j]; return k(8, { hip: [-1, 28.6 - b * 0.7], curl: 15 + b * 1.8, tw: -0.6 + b * 0.4, hy: [0, 0, -0.3, -0.6, -0.6, -0.2, 0.1, 0][j], an: [18, 31 - b * 0.6], af: [15, 27 - b * 0.4], stt: [17.4, 0.6], see: j > 3 && j < 7 ? 1 : 0 }); }), true) },
  walk: { loop: 1, keys: spring(EIGHT.map((j) => { const q = M.step(j, 2.52, 3, 1.4, 0.75); return k(6, { ...q, hip: [-1, q.hip[1]], lean: 11, curl: 15, hx: 0.6 + q.hx, an: [19 - q.c, 30.6 + Math.abs(q.c) * 0.4 + q.sy0 * 0.4], af: [12.6 + q.c * 2, 26], stt: [19 + q.sx0, 0.6 + q.sy0 * 0.8], see: 1 }); }), true, { ca: -12 }) },
  back: { loop: 1, keys: spring([0, 7, 6, 5, 4, 3, 2, 1].map((j) => { const q = M.step(j, 2.52, 3, 1.4, 0.75); return k(6, { ...q, hip: [-1, q.hip[1]], lean: 3, curl: 13, hx: 0.6 + q.hx, an: [17.8 - q.c * 0.6, 31.4 + q.sy0 * 0.4], af: [21 + q.c, 41], bell: 0, fh: 'halt', stt: [17.4 + q.sx0, 0.6 + q.sy0 * 0.8], see: 1 }); }), true, { ca: -4 }) },
  jump: { keys: spring([
    k(4, { hip: [-1, 23.4], lean: 17, curl: 13, an: [21, 28], af: [15, 21], fn: [6.2, 0, 0], ff: [-6, 0, 10], cape: [-26, -20, -14, -12] }), k(4, { hip: [-1, 30.4], lean: 3, curl: 6, head: 'up', an: [17, 41], st: 172, gr: 33, af: [13, 36], fh: 'open', fn: [4.6, 6, 12], ff: [-5, 3, 38], cape: [-5, -3, -1, 0] }),
    k(4, { hip: [-1, 29.6], lean: 5, curl: 10, an: [18, 43], st: 176, gr: 35, af: [16, 44], fh: 'open', fn: [6.6, 4, -10], ff: [-4.4, 8, 18], ca: -40 })]) },
  land: { keys: spring([k(4, { hip: [-1, 21.4], lean: 19, curl: 13, an: [23, 25], af: [15, 18], fn: [7.6, 0, 0], ff: [-8, 0, 10], ca: -34, dust: [[-15, 3], [16, 3]] }), k(5, { hip: [-1, 26], lean: 12, curl: 15, an: [19.6, 32], af: [15, 24], fn: [6.4, 0, 0], ff: [-6, 0, 0], ca: -8 })]) },
  // he straightens as he has not in years, and the ring goes up over him and is a sun; his other palm feels after the man
  // (held); then the staff is set down, his head goes down with it, and the light comes where he looked
  cast: { ev: { 1: 'mark', 6: 'beam' }, pt: { 1: [22, -83], 3: [22, -91], 6: [24, -65] }, keys: spring([
    k(3, { hip: [-0.8, 29], lean: 6, curl: 11, an: [17.6, 36], af: [18.4, 43], fh: 'fist', fhOver: 1, see: 1 }), k(5, { ...UPR, hip: [-0.7, 29.4], lean: 1, curl: 7, head: 'level', an: [16.6, 31], af: [19, 45.4], gr: 27, st: 172, see: 1 }),
    k(6, { ...UPR, hip: [-0.6, 29.8], lean: -1, curl: 4, af: [19.2, 50.6], before: sun(5.6, 12, 0, [5, 3]) }), k(9, { ...UPR, before: sun(6, 12, 0, [11, 6]) }), k(9, { ...UPR, hip: [-0.9, 29.9], lean: -4, af: [19, 54.8], an: [15, 30.4], before: sun(6, 12, 15, [12.6, 6.6]) }),
    k(3, { ...UPR, hip: [0.4, 29], lean: 3, curl: 7, head: 'level', af: [21, 44], st: 176, gr: 36, an: [19.8, 29], nh: 'fist', fn: [7.6, 2, -8], ff: [-5.4, 0, 4], before: sun(6, 12, 6, [8, 5]) }), k(4, { ...SET, see: 2, before: sun(5.8, 12, 0, [6, 3]), light: poured(1) }), k(4, { ...SET, hip: [1.8, 26], lean: 14, af: [22.6, 32], an: [16.4, 24], see: 2, light: poured(1.3) }),
    k(4, { ...SET, hip: [1.7, 26], lean: 14, af: [22.6, 32], an: [16.4, 24], light: poured(0.8) }), k(4, { ...SET, hip: [1, 26.8], lean: 12, an: [17, 26], af: [22.2, 34] }), k(4, { hip: [0, 27.8], lean: 10, curl: 14, an: [19.4, 34], stt: [20, 0.6], af: [18, 41], fh: 'fist', fhOver: 1, fn: [6.6, 1.4, -8], ff: [-5.4, 0, 0], see: 1 }), k(4, { hip: [-0.6, 28.4], lean: 9, curl: 15, an: [18.8, 34.8], stt: [18.4, 0.6], af: [15.8, 29] })]) },
  // the staff let down before him in both hands till the ring stands level with his own bound eyes, and it looks (held); the
  // look goes out along the street as long as he can hold it up
  gaze: { ev: { 3: 'tell', 4: 'sweep' }, pt: { 3: [54, -53], 4: [55, -51] }, keys: spring([
    k(3, { hip: [-0.6, 28.4], lean: 9, curl: 14, an: [18, 36], st: 166, gr: 34, af: [17, 28], see: 1 }), k(4, { ...LOOK, hip: [0, 28], lean: 7, curl: 12, an: [16, 36], st: 146, gr: 30, af: [20, 41.6], fn: [7.6, 2, -8], ff: [-6, 0, 0], see: 1 }), k(6, { ...LOOK, hip: [0.4, 27.8], an: [14.6, 35], st: 124, gr: 24, af: [22.6, 40.4], see: 1 }),
    k(10, { ...LOOK, before: sun(6, 8, 22, [6, 4]) }),
    ...[{ hip: [-2.4, 27.8], lean: -3, curl: 6, head: 'up', fn: [8.6, 0, -8], cape: [-30, -34, -36, -38] }, { hip: [2.4, 27.2], lean: 9, curl: 9, fn: [12, 0, 0], ff: [-7.6, 0, 14], cape: [-26, -26, -26, -24] }, { hip: [3.4, 26.6], lean: 12, curl: 9, fn: [12, 0, 0], ff: [-7.6, 0, 18], cape: [-22, -18, -14, -12] }, { hip: [2.6, 25.6], lean: 12, curl: 14, head: 'down', fn: [12, 0, 0], ff: [-7.6, 0, 16], cape: [-22, -16, -10, -6] }, { hip: [1.6, 24.6], lean: 13, curl: 18, head: 'down', fn: [12, 0, 0], ff: [-7.6, 0, 14], cape: [-20, -13, -7, -4] }].map((q, i) => k(14, { ...LOOK, ...q, ring: [55, 51], before: sun(6, 8, i * 22, [8, 5]) })),
    k(5, { ...LOOK, hip: [0, 26.2], lean: 10, curl: 14, an: [15, 32], st: 118, gr: 25, af: [23.4, 36.4], see: 1 }), k(5, { ...LOOK, hip: [-0.4, 26.8], lean: 11, curl: 15, an: [17, 33], st: 140, gr: 30, af: [21, 38], fn: [7.6, 1.6, -8], ff: [-6.4, 0, 0], see: 1 }), k(4, { hip: [-0.8, 28], lean: 10, curl: 15, an: [18.6, 34.4], st: 166, gr: 35, af: [16.6, 30] }), k(4, { hip: [-1, 28.4], an: [18.6, 34.8], stt: [18, 0.6], af: [15.4, 28] })]) },
  // one calm pace back, very upright, and the blow has nobody to land on
  step: { keys: spring([
    k(2, { bell: 0, hip: [-2, 29.4], lean: 0, curl: 8, an: [17, 37], stt: [17, 2], af: [16, 34], fh: 'open', fn: [4, 0, 0], ff: [-7, 2, -8], see: 1 }), k(3, { bell: 0, hip: [-3.6, 29.6], lean: -6, curl: 4, head: 'up', an: [14.6, 39], stt: [15.6, 4], af: [17, 41], fh: 'halt', fn: [5, 2, 0], ff: [-10, 0, 0], ca: 5, see: 2 }),
    k(4, { bell: 0, hip: [-4, 29.2], lean: -7, curl: 4, head: 'up', an: [14, 38.6], stt: [14.6, 3], af: [16.6, 43], fh: 'halt', fn: [2, 1.4, 0], ff: [-9.6, 0, 0], ca: 6, see: 2 }), k(4, { bell: 0, hip: [-3.4, 28.8], lean: -3, curl: 7, an: [15, 37.4], stt: [15.4, 1], af: [16.8, 41.6], fh: 'halt', fn: [2.6, 0, 0], ff: [-8.6, 0, 0], see: 1 }),
    k(3, { bell: 0, hip: [-2.4, 28.6], lean: 3, curl: 11, an: [16.6, 36], stt: [16.4, 0.6], af: [16, 35], fn: [4, 0, 0], ff: [-7, 0, 0], see: 1 }), k(3, { bell: 0, hip: [-1.4, 28.6], lean: 7, curl: 14, an: [18, 35.2], stt: [17.2, 0.6], af: [15.4, 29], fn: [4.8, 0, 0], ff: [-5.6, 0, 0] })]) },
  image: { keys: spring([k(8, {})]) },
  hurt: { keys: spring([
    k(4, { bell: 0, hip: [-3, 28.6], lean: -8, curl: 2, tw: -1, head: 'wince', an: [12.6, 37], st: 188, gr: 36, af: [15, 42], fh: 'open', fn: [4.6, 3, -16], ff: [-8, 0, 0] }), k(4, { bell: 0, hip: [-5.4, 27.2], lean: -14, curl: 0, head: 'wince', an: [10.4, 37], st: 195, gr: 36, af: [11, 47], fh: 'open', fn: [2.6, 5, -24], ff: [-11, 0, 0], cape: [-2, -8, -14, -10] }),
    k(4, { bell: 0, hip: [-5, 25], lean: 10, curl: 16, an: [15.6, 30], st: 181, af: [8, 30], fh: 'fist', farOver: 1, fn: [2.6, 0, 0], ff: [-11, 0, 4], cape: [-30, -24, -16, -12] }), k(4, { bell: 0, hip: [-3.6, 25.4], lean: 13, curl: 16, an: [17.4, 30], st: 180, af: [9, 28], fh: 'fist', farOver: 1, fn: [3.4, 0, 0], ff: [-9.6, 0, 4], cape: [-34, -25, -17, -12] }),
    k(4, { bell: 0, hip: [-1.8, 27.8], lean: 10, curl: 15, an: [18, 33.6], st: 179, af: [13.6, 27], fn: [4.4, 0, 0], ff: [-6.4, 0, 0], cape: [-18, -12, -7, -4] })]) },
  // the stone goes dark first; then he lets himself down beside it
  death: { keys: M.fall([4, 4, 5, 5, 5, 5, 5, 6, 7, 17], Object.assign([{ an: [12.6, 37], st: 188, gr: 36, see: 1 }, { an: [17, 31], st: 180, af: [17.6, 39], fhOver: 1 }, { hip: [-5.4, 19.6], lean: -5, curl: 11, an: [11, 24], nh: 'open', lost: [17, 0.8, 171], af: [9, 31], fh: 'open' }, { lost: [17, 0.8, 160] }, { lost: [19, 1, 130] }, { lost: [20, 1.6, 100], dust: [[-50, 4], [-56, 2.6], [78, 3]] }, { lost: [20, 1.8, 91] }], { way: 2 })) },
};
// what he leaves of himself where he stood: the same figure in three pale tones of light
const pale = (f) => { const I = f.img.d ? f.img : f.img.img, T = [LIGHT[1], LIGHT[2], LIGHT[3]]; for (let i = 0; i < I.d.length; i++) { const c = I.d[i]; if (!c || c === INK) continue; const l = ((c & 255) * 3 + ((c >> 8) & 255) * 6 + ((c >> 16) & 255)) / 10; I.d[i] = T[l < 64 ? 0 : l < 140 ? 1 : 2]; } return f; };
// ---- his sight. mark: a gold eye lying open on the floor; beam: a thread, the shaft of it, the shaft at its widest with a glory at
// its foot, and the last bars of it going up
const gem = (v) => { const im = new Img(32, 15), x0 = 15, y0 = 9; for (let x = -12; x <= 12; x++) { const h = Math.sqrt(1 - (x / 12.6) ** 2) * 4; im.px(x0 + x, R(y0 - h), LIGHT[3]); im.px(x0 + x, R(y0 + h * 0.8), LIGHT[2]); if (h > 2) for (let y = R(y0 - h) + 1; y < R(y0 + h * 0.8); y++) im.px(x0 + x, y, GOLD[1]); } const s = v ? 1 : -1; disc(im, [x0 + s + 0.5, y0], 3, [[1, 0, 0, STONE[1]], [0.7, 0, 0, STONE[2]], [0.34, 0.1, -0.1, STONE[4]]]); for (const [x, h] of [[-8, 2], [-3, 3], [3, 3], [8, 2]]) im.line(x0 + x, y0 - 5, R(x0 + x * 1.2), y0 - 5 - h + (v ? 0 : 1), LIGHT[x % 2 ? 4 : 3]); im.outline(INK); return { img: im, ox: 15, oy: 11 }; };
const beam = (v) => { const im = new Img(40, 162), x = 20, by = 157, W = [1, 5, 7, 4][v]; for (let y = 2; y < by; y++) { if (v === 3 && ((y * 7) % 41) > 22) continue; const w = W - (v === 1 || v === 2 ? (y < 10 ? 2 : 0) : 0), e = v && v < 3 ? ((y * 5 + v * 9) % 23 < 7 ? 1 : 0) : 0; if (!v) { im.rect(x - 1, y, 2, 1, LIGHT[y % 9 < 6 ? 4 : 3]); continue; } im.rect(x - w - e, y, 2 * w + 2 * e, 1, LIGHT[2]); im.rect(x - w + 2, y, 2 * w - 4, 1, LIGHT[3]); if (w > 3 && v < 3) im.rect(x - w + 4, y, 2 * w - 8 || 1, 1, LIGHT[4]); if (v < 3) im.rect(x + 1, y, 1, 1, LIGHT[4]); }
  if (v && v < 3) for (const [a, l] of [[-82, 14], [-58, 11], [-34, 8], [34, 8], [58, 11], [82, 14]]) { const u = [Math.sin((a * Math.PI) / 180), -Math.cos((a * Math.PI) / 180)], z = l * (v > 1 ? 1.1 : 0.8), w = [u[1], -u[0]]; im.poly([[x + u[0] * 4 + w[0] * 1.6, by - 1 + u[1] * 3 + w[1] * 1.6], [x + u[0] * (4 + z), by - 1 + u[1] * (3 + z)], [x + u[0] * 4 - w[0] * 1.6, by - 1 + u[1] * 3 - w[1] * 1.6]], LIGHT[Math.abs(a) > 70 ? 3 : 2]); } im.outline(INK); return { img: im, ox: 20, oy: by }; };
// where he can be struck, key by key: the boxes the fight has always had (one box: the same in every key)
const BODY = {idle: [-8, -56, 16, 56], walk: [-8, -56, 16, 56], back: [-8, -56, 16, 56], jump: [-8, -56, 16, 56], land: [-8, -56, 16, 56], cast: [-8, -56, 16, 56], gaze: [-8, -56, 16, 56], step: [-8, -56, 16, 56], image: [-8, -56, 16, 56], hurt: [-8, -56, 16, 56], death: [-8, -56, 16, 56]};
for (const [n, b] of Object.entries(BODY)) clips[n].body = typeof b[0] === 'number' ? clips[n].keys.map(() => b) : b;
export function bakeKind() { const c = M.bake(clips); c.image.frames.forEach(pale); return ramped({ clips: c, shots: { mark: [gem(0), gem(1)], beam: [beam(0), beam(1), beam(2), beam(3)] } }); }
