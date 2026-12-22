// The Ember Cultist's figure: the tall narrow zealot of the old atlas, drawn again. A deep crimson hood with nothing in it but the
// dark and one pale slit of an eye; an iron claw closed on his near shoulder that holds the cape there; a narrow crimson robe
// with a white cord down it, a belt with a pale clasp, and a ragged ash-white hem with the soot climbing out of it into the
// red; a long cape hemmed in white; bare hands, and a small flame over one of them. No staff, no torch, no mask.
//   rig(p, P)  the joints of a pose; paint(st, f, pose) one key
// Built on the robbers' body (../rogues/_men.mjs) by way of ../magi/_robes.mjs. The light is upper front.
import { lay, face, shape, tube, leg, finish, stamp, mk, key, down, add, sub, dir, clamp, lerp, R, Img, INK, PAL, at, puff } from '../rogues/_men.mjs';
import { rigOf, sleeve } from '../magi/_robes.mjs';
const { PHOBOS: PH, ENV, FOES_DEAD: FD } = PAL;
export const K = { w: 8, h: 52 }, B = { TH: 15.8, SH: 14.2, UA: 10.8, FA: 10.8 }, D = { sn: [-2.4, 12], sf: [4.8, 12.2], nk: [0.8, 14.6], sl: 30, hem: 2.6 };
export const ROBE = PH.blood, CAPE = PH.blood, ASH = PH.bone, IRON = PH.plate, SKIN = FD.skin, BELT = PH.leather, SHOE = PH.leather, FIRE = ENV.flame;
const HP = { k: PH.black[0], K: PH.black[2], ...key({ abcdef: [PH.blood, 0] }), Y: FIRE[4], y: FIRE[3], o: PH.blood[1], O: FIRE[0] };
export const HEAD = {
  level: mk(`
    .....ddee.....
    ...ccdddeee...
    ..bccddddeee..
    ..bccdddddeef.
    .abbccddooode.
    .abbccdokkkkoe
    .abbcdokkkkkof
    aabbcdokkkkkke
    aabbcdokkkYYYe
    aabbcdokkkkkke
    aabbccdokkkkoe
    aaabbcdokkkkoe
    .aabbccdokkOd.
    .aabbbccdoOode
    ..aaabbccdddd.
    ..aaaabbbccdd.
    ...aaaabbbcd..`, HP, [5, 15]),
  // thrown back to look up at what is between his hands
  up: mk(`
    .....cdeee....
    ...bccddoooee.
    ..bccddokkkkoe
    .bbccdokkkkYYe
    .abbcdokkkYYke
    aabbcdokkkkkke
    aabbccdokkkkoe
    aabbbcdokkkkoe
    .aabbccdokkOoe
    .aabbbccdoOode
    ..aabbbccdddde
    ..aaabbbccddd.
    ...aaabbbccd..
    ...aaaabbbcc..`, HP, [5, 12]),
};
const HD = { k: INK, ...key({ 12345: [SKIN, 1] }) };
export const HAND = {
  cup: mk(`
    ......45
    .4..4445
    344.3454
    23444443
    .233433.
    ..122...`, HD, [2, 3]),
  hold: mk(`
    .3445.
    234455
    234344
    234455
    .2344.
    ..12..`, HD, [2, 2]),
  up: mk(`
    ..4....
    ..45.4.
    4.4545.
    4534545
    3454445
    .23445.
    .2344..
    ..23...`, HD, [3, 6]),
  rest: mk(`
    .344.
    23445
    23444
    .3435
    .2434
    ..3.4
    ..2..`, HD, [2, 0]),
  flat: mk(`
    .344......
    .34454....
    2344454454
    12k33k33k4`, HD, [1, 1]),
};
const deep = (h) => { const img = Img.from(h.img); for (let i = 0; i < img.d.length; i++) { const t = SKIN.indexOf(img.d[i]); if (t > 1) img.d[i] = SKIN[t - 1]; } return { img, piv: h.piv }; }, FAR = Object.fromEntries(Object.entries(HAND).map(([n, h]) => [n, deep(h)]));
// ---- fire: one mass, hard-edged, its heart low; q its foot, h tall, w half as wide, bend where its point leans
export function flame(L, q, h, w, bend = 0) {
  const T = (k, dy) => { const W = w * k, H = h * k, x = q[0], y = q[1] + dy; return [[x - W * 0.3, y], [x - W * 0.8, y - H * 0.1], [x - W, y - H * 0.28], [x - W * 0.86, y - H * 0.46], [x - W * 1.1 + bend * 0.4, y - H * 0.72], [x - W * 0.4 + bend * 0.2, y - H * 0.56], [x + bend, y - H], [x + W * 0.36 + bend * 0.4, y - H * 0.54], [x + W * 0.9 + bend * 0.6, y - H * 0.84], [x + W * 0.96, y - H * 0.34], [x + W * 0.8, y - H * 0.1], [x + W * 0.3, y]]; };
  L.poly(T(1, 0), FIRE[1]); L.poly(T(0.74, -0.6), FIRE[2]); L.poly(T(0.48, -1), FIRE[3]); if (h > 7) L.poly(T(0.26, -1.4), FIRE[4]);
}
export const WICK = [0, 1].map((n) => mk(n ? `
    ...1..
    ..11..
    ..21.1
    .1221.
    .12321
    123431
    123432
    .1332.` : `
    ..1...
    ..11..
    1.12..
    .1221.
    .12321
    123431
    123432
    .1332.`, key({ 1234: [FIRE, 1] }), [3, 7]));
const LEG = { cloth: ROBE, ci: 2, thigh: [[0, 3.6, 3.6], [1, 3, 3]], calf: [[0, 3, 3], [1, 2.4, 2.4]], boot: SHOE, bi: 3, top: 0.4, shaft: [[0, 2.9, 2.7], [1, 2.5, 2.4]], cuff: 0 };
export const rig = rigOf(B, D);
export const IDLE = { hip: [0, 32.6], lean: 1, curl: 5, head: 'level', an: [0, 26.4], nh: 'rest', af: [18.4, 38.6], fh: 'cup', fn: [4.6, 0, 0], ff: [-3.4, 0, 0], sa: 0, cape: [-17, -15, -13, -11], sw: 0, tw: 0, wick: 1 };
// ---- the hem: ash torn in uneven teeth, and over it the soot that has climbed into the red; both ride with the skirts
const TEETH = [2, 3, 4, 5, 3, 2, 2, 3, 5, 4, 2, 3, 4, 6, 4, 3, 2, 3, 4, 2], SOOT = [5, 6, 4, 3, 6, 9, 7, 4, 3, 5, 8, 6, 4, 3, 5, 7, 10, 6, 4, 6], CUT = [0, 0, 1, 1, 0, 0, 2, 0, 0, 1, 0, 0, 0, 1, 0, 2, 1, 0, 0, 1];
function ashen(L, x0, y0) {
  for (let x = 0; x < L.w; x++) { let b = -1; for (let y = L.h - 1; y > y0; y--) if (L.a(x, y)) { b = y; break; } if (b < 0) continue; const i = (((x - R(x0) + 63) % 20) + 20) % 20;
    for (let j = 0; j < CUT[i]; j++) L.d[(b - j) * L.w + x] = 0;
    for (let j = CUT[i]; j < TEETH[i] + SOOT[i]; j++) { const y = b - j; if (y <= y0 || !L.a(x, y)) break; if (j < TEETH[i] + 1) L.px(x, y, ASH[j === CUT[i] ? 2 : j >= TEETH[i] ? 3 : (i * 7) % 5 < 2 ? 3 : 4]); else { const t = ROBE.indexOf(L.get(x, y)); if (t > 0) L.px(x, y, ROBE[Math.max(0, t - (j < TEETH[i] + SOOT[i] * 0.5 ? 2 : 1))]); } } }
}
// ---- the iron claw: the back of it behind his shoulder, four jointed fingers come over it one under the other and hook into the cloth
export const CLAW = mk(`
    ....3445.......
    ..33445554.....
    .2334444k4554..
    .2333kkk3344k5.
    23kkk4455k..k54
    23k334444k45..4
    2kkkkk333k3445.
    23k4455kkkk.k4.
    .2k33444k45..3.
    .2kkkk333k344..
    ..2k445kkk.k4..
    ..2k3344k44.3..
    ...kk233k.34...
    .....kkk...3...`, { k: INK, ...key({ 1234: [PH.black, 2] }), 5: IRON[4] }, [6, 5]);
const DUST = [PH.ash[1], PH.ash[2], PH.ash[3]];
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, sk, cp, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], tw = p.tw, F0 = (a, b) => [ox + a, oy - b], hx = p.hip[0], hy = p.hip[1];
  lay(st, (L) => shape(L, cp, [[1, 0], [-5.4, 0.6], [-7.6, 6], [-8, 13], [-8.8, 22], [-10.4, 34.6, 1], [-7.6, 35.8], [-4.4, 34.8], [-1.6, 36, 1], [1.6, 18]], CAPE, 2, {
    planes: [[1, [[-9.4, 14], [-8.2, 14], [-8.6, 26], [-9, 37], [-12, 37]]], [3, [[-7.4, 4], [-5.8, 3], [-6.4, 14], [-6.8, 25], [-7.6, 37], [-9, 37], [-8, 22]]], [1, [[-4.4, 8], [-3.4, 8], [-4.2, 20], [-3.8, 37], [-6, 37], [-5.4, 22]]], [0, [[-2, 6], [2, 6], [2, 37], [-1.6, 37]]]],
    lines: [[1, [[-10.4, 32.4], [-7.6, 33.4], [-4.4, 32.6], [-1.6, 33.6]]], [4, [[-10.6, 33.6], [-7.6, 34.8], [-4.4, 33.8]], ASH], [3, [[-4.4, 33.8], [-1.6, 35]], ASH]], top: 1, back: 0, under: 0, front: 0 }));
  const SL = { trim: [ROBE, 5], skin: SKIN, in: 0, w: 0.86 }, far = () => { lay(st, (L) => sleeve(L, aF, down(ROBE, 1), 3, { ...SL, trim: [ROBE, 3] }), { sep: INK }); lay(st, (L) => stamp(L, FAR[p.fh], aF.wr), { sep: INK }); };
  if (!p.farOver) far();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK }); lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  const cord = (L, M, l, t) => { for (let i = 0; i + 1 < l.length; i++) { const a = M(...l[i]), b = M(...l[i + 1]), n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 1.4); for (let j = 0; j <= n; j++) { const x = Math.floor(lerp(a[0], b[0], j / n)), y = Math.floor(lerp(a[1], b[1], j / n)); L.px(x, y, ASH[t]); } } };
  if (p.kneel) lay(st, (L) => {
    // down on both knees: the robe goes back over his heels and lies round him, its torn hem along the floor
    shape(L, F0, [[hx + 6, hy + 2.4, 1], [hx - 5, hy + 4.6, 1], [hx - 9.6, hy + 1], [hx - 13, 7], [hx - 17, 0.6, 1], [hx - 4, 0], [hx + 13, 0.6, 1], [hx + 13.6, 5], [hx + 11, 9.6]], ROBE, 3, { planes: [[2, [[hx - 6, hy + 5], [hx - 3, hy + 4], [hx - 5, 8], [hx - 9, 0], [hx - 19, 0], [hx - 13, 9]]], [1, [[hx - 9, hy - 1], [hx - 8, hy - 2], [hx - 12, 0], [hx - 18, 0]]], [4, [[hx + 3, hy + 2], [hx + 7, hy + 1], [hx + 12.6, 8], [hx + 14, 3], [hx + 11, 4], [hx + 8, hy - 3]]], [2, [[hx + 1, hy - 2], [hx + 2, hy - 2], [hx + 6, 0], [hx, 0]]], [1, [[hx + 2, hy - 5], [hx + 2.8, hy - 5], [hx + 5, 0], [hx + 2, 0]]]], top: 1, front: 0, under: 0, back: -1 });
    ashen(L, g.hip[0], oy - hy);
  }, { sep: INK });
  else lay(st, (L) => {
    shape(L, sk, [[1, 2, 1], [5, 2, 1], [6.6, -8], [7.2, -18], [7.6, -30, 1], [3, -30.2, 1], [1, -29.6, 1]], ROBE, 3, { planes: [[4, [[4.6, 3], [6, 2], [7.4, -8], [8.6, -18], [8.6, -32], [6.2, -32], [6, -12]]], [2, [[1.4, -8], [3.4, -10], [4.4, -30], [1, -30]]]], top: 0, front: 1, under: 0, back: 0 });
    shape(L, sk, [[-5.4, 2.4, 1], [2.6, 2.4, 1], [3, -10], [3.4, -30.2, 1], [-1, -30.4], [-6.6, -30.2, 1], [-6, -14]], ROBE, 3, { planes: [[2, [[-7, 3], [-3.6, 3], [-4.4, -8], [-3.2, -18], [-4, -30], [-9, -30]]], [1, [[-6, -6], [-5, -6], [-5.2, -30], [-9, -30]]], [4, [[-2.2, 1.6], [0.6, 1.8], [0.2, -7], [-1.6, -17], [-2.4, -9]]], [2, [[1.2, -9], [1.8, -9], [2.2, -30], [-0.8, -30], [0.6, -18]]], [1, [[1.2, -16], [1.6, -16], [1.6, -30], [0.2, -30]]]], top: 0, front: 0, under: 0 });
    ashen(L, g.hip[0], R(g.hip[1]) + 8);
    // the cord, down the front from the clasp to its tassel
    { cord(L, sk, [[3.4, 0], [4, -8], [4.6, -15.6]], 4); const k = sk(4.6, -15.6), x = Math.floor(k[0]), y = R(k[1]); L.rect(x - 1, y, 3, 1, ASH[5]); L.rect(x - 1, y + 1, 3, 3, ASH[4]); L.rect(x - 1, y + 2, 1, 3, ASH[3]); L.px(x + 1, y + 4, ASH[3]); }
  }, { sep: INK });
  lay(st, (L) => { shape(L, m, [[-4.8, 13], [0, 14.6], [5, 13], [6.4, 9], [6, 5], [5.4, 1, 1], [-5.2, 1, 1], [-5.6, 7]], ROBE, 3, { planes: [[2, [[-8, 15], [-2.4, 15], [-2.6, 0], [-8, 0]]], [4, [[4.2, 13], [7, 9], [6.6, 0], [4.8, 0], [5, 7]]]] }); cord(L, m, [[3.4, 13], [3.6, 7], [3.4, 2]], 4); }, { sep: INK });
  lay(st, (L) => { shape(L, m, [[-5.4, 3, 1], [6, 2.6, 1], [6.2, -0.2, 1], [-5.4, 0.2, 1]], BELT, 3, { sharp: 1, top: 1, under: -1 }); const b = m(3.6, 1.3), x = R(b[0]) - 2, y = R(b[1]) - 2; L.rect(x, y, 4, 4, ASH[4]); L.hline(x, x + 3, y, ASH[5]); L.hline(x, x + 3, y + 3, ASH[2]); L.rect(x + 1, y + 1, 2, 2, BELT[1]); }, { sep: INK });
  if (p.farOver) far();
  const near = () => { lay(st, (L) => sleeve(L, aN, ROBE, 3, SL), { sep: INK }); lay(st, (L) => stamp(L, HAND[p.nh], aN.wr), { sep: INK }); };
  if (!p.up) near();
  // the cape's neck: it goes over the near shoulder, gathered up under the claw
  lay(st, (L) => shape(L, m, [[-3.6, 15.6], [0, 16.8], [4, 16], [6.4, 12.8], [6.8, 10, 1], [3.6, 10.4], [0, 8], [-3.6, 5.6], [-8.2, 4.8, 1], [-8.2, 8.4], [-6.8, 12.4]], ROBE, 3, { planes: [[4, [[-4, 16], [2, 17], [6, 13.4], [3, 12.6], [-2, 13], [-6.4, 11.6]]], [2, [[-8.6, 7], [-4, 7.6], [0, 9.6], [4, 11.6], [7, 10.4], [4, 9.6], [-4, 4]]]], top: 1, back: -1, under: -1 }), { sep: INK });
  face(st, HEAD[p.head], g.nk, { sep: INK });
  if (p.up) near();
  lay(st, (L) => stamp(L, CLAW, m(-3.4 + tw, 12.2)), { sep: INK });
  if (p.wick) lay(st, (L) => stamp(L, WICK[(f.j || 0) & 1], add(aF.wr, [3, -4])));
  if (p.blaze) lay(st, (L) => { const [x, y, h, w, b] = p.blaze; flame(L, P([x, -y]), h, w, b); }, { sep: INK });
  if (p.licks) lay(st, (L) => { for (const [x, h, w, b] of p.licks) flame(L, F0(x, 0), h, w, b); });
  const GL = new Set([...FIRE.slice(1)]);
  return finish(st, { foot: 60, body: [-K.w, -K.h, 2 * K.w, K.h], keep: (c) => GL.has(c), tip: W(aF.wr), anch: {}, air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 });
}
export const POSES = {
  IDLE: {},
  // both hands over his head, the fire gathering between them: held
  TELL: { hip: [-1, 32], lean: -5, curl: -4, head: 'up', an: [-8, 60.4], nh: 'up', bn: -1, af: [14.6, 60.8], fh: 'up', bf: 1, up: 1, fn: [6, 0, 0], ff: [-5, 0, 0], cape: [-8, -8, -8, -7], wick: 0, blaze: [2.6, 61.6, 17, 6.2, 1.6] },
  // down on his knees, both palms on the floor, and the fire goes out from under them
  SLAP: { hip: [-6, 12.6], lean: 48, curl: 14, head: 'level', an: [13.4, 3], nh: 'flat', bn: 1, af: [25, 3.6], fh: 'flat', bf: 1, fn: [-17, 0, 70], ff: [-13, 0, 70], kneel: 1, cape: [-62, -52, -24, -8], wick: 0, licks: [[41.6, 12, 4.4, 2.4], [35.4, 5, 2.4, 1]] },
};
