// The Ember Cultist's figure: the tall narrow zealot of the old atlas, drawn again. A deep crimson hood with nothing in it but the
// dark and one pale slit of an eye; an iron claw closed on his near shoulder that holds the cape there; a narrow crimson robe
// with a white cord down it, a belt with a pale clasp, and a ragged ash-white hem with the soot climbing out of it into the
// red; a long cape hemmed in white; bare hands, and a small flame over one of them. No staff, no torch, no mask.
//   rig(p, P)  the joints of a pose; paint(st, f, pose) one key
// Built on the robbers' body (../rogues/_men.mjs) by way of ../magi/_robes.mjs. The light is upper front.
import { lay, face, shape, tube, leg, finish, stamp, mk, key, down, add, sub, dir, clamp, lerp, R, Img, INK, PAL, at, puff, quarter, walkKey } from '../rogues/_men.mjs';
import { rigOf, sleeve, sprung } from '../magi/_robes.mjs';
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
  // tipped back a little to look up at what is between his hands: the same opening, the same slit
  up: mk(`
    ...cdddee.......
    ..bccdddeeee....
    .bbccddoooodf...
    .abbcdokkkkkoe..
    .abbcdokkkkkkoe.
    aabbcdokkkkkkke.
    aabbcdokkkkYYYe.
    aabbccdokkkkkke.
    .aabbcdokkkkkoe.
    .aabbccdokkkkod.
    ..aabbccdokkOode
    ..aaabbccdoOodd.
    ...aabbbccddddd.
    ...aaaabbbccdd..
    ....aaaabbbcd...`, HP, [6, 13]),
  // hung forward: the peak comes over, the opening looks at the ground before him
  down: mk(`
    ........cddde...
    .....bccddddeee.
    ...bbccddddddeef
    ..abbccddddooode
    .aabbccdddokkkoe
    .aabbccddokkkkke
    aaabbccddokkkkke
    aaabbccdokkkYYYe
    .aabbbcdokkkkkoe
    .aaabbcddokkkod.
    ..aaabbccdokOde.
    ...aaabbccdoode.
    ....aaabbbcddd..
    .....aaabbbcc...`, HP, [5, 12]),
};
const blind = (h) => { const img = Img.from(h.img), Y = HP.Y; for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (img.get(x, y) === Y) img.px(x, y, HP.k); return { ...h, img }; };
HEAD.wince = blind(HEAD.up); HEAD.spent = blind(HEAD.down); HEAD.out = blind(HEAD.level);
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
  // the far hand held up: its thumb toward the middle of him
  thumb: mk(`
    ...4...
    .4.45..
    .4544.4
    4544454
    5444543
    .544432
    ..4432.
    ...32..`, HD, [3, 6]),
  rest: mk(`
    .344...
    234454.
    2454545
    23k4k44
    .3k3k.4
    .2.3...`, HD, [2, 0]),
  flat: mk(`
    .344......
    .344554...
    2345454554
    23k34k44k5`, HD, [1, 1]),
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
    ...34455.....
    ..233k44555..
    .23kkkkkk45..
    .234455kkk4k.
    2233k44555k4.
    23kkkkkk45k..
    234455kkk4k..
    .233k44555k..
    ..kkkkkk45...
    ........k4...
    .........k...`, { k: INK, ...key({ 1234: [PH.black, 2] }), 5: IRON[4] }, [5, 4]);
// ---- many fires at once, laid tone by tone so that neighbours run together: [x, y, h, w, bend], q in frame px at their feet
export function fires(L, list) {
  // a tongue: a round foot, a belly low down, then a waist and a point that lean two ways
  const half = (v) => (v < 0.16 ? 0.62 + 0.38 * Math.sin((v / 0.16) * 1.57) : Math.pow(1 - (v - 0.16) / 0.84, 1.15)), lean = (v, w, b) => b * v * v - Math.sign(b || 1) * w * 0.34 * Math.sin(v * 5);
  for (const [k, c, m] of [[1, 1, 0], [0.74, 2, 0], [0.48, 3, 2.6], [0.24, 4, 4.6]]) for (const [x, y, h, w, b = 0] of list) if (w >= m) { const H = h * (0.3 + 0.7 * k); for (let r = 0; r < H; r++) { const v = r / H, W = w * k * half(v), X = x + lean((r / h) * 0.98, w, b); L.rect(R(X - W), R(y) - 1 - r, Math.max(1, R(X + W) - R(X - W)), 1, FIRE[c]); } }
}
// ---- smoke: one mass, thin where it leaves him and billowing as it climbs back; a big one and a small one
const SM = key({ 234: [PH.ash, 1] }), SMOKE = [mk(`
    ...344.....
    ..23344....
    ..223344...
    .22233344..
    222223334..
    22222233.4.
    .2222333...
    ..2222334..
    ...22233...
    ....2223...
    .....223...
    .....22....
    ......22...
    ......222..
    .......22..
    .......2...`, SM, [7, 15]), mk(`
    ..34...
    .2334..
    222334.
    .22233.
    ..2223.
    ...22..
    ...2...
    ...22..
    ....2..`, SM, [4, 8])];
const coal = (L, q, n) => { flame(L, [q[0], q[1] + 1], 8 + (n & 1) * 2, 3, n & 1 ? 1.4 : -1); const X = R(q[0]), Y = R(q[1]); L.rect(X - 2, Y - 2, 4, 4, FIRE[1]); L.rect(X - 1, Y - 2, 3, 3, FIRE[3]); L.rect(X, Y - 2, 1, 2, FIRE[4]); };
const DUST = [PH.ash[1], PH.ash[2], PH.ash[3]], DARK = { sep: INK };
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, sk, cp, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], tw = p.tw, F0 = (a, b) => [ox + a, oy - b], hx = p.hip[0], hy = p.hip[1], j = f.j || 0, flat = p.sa < -40, dead = flat && p.lie, wicks = [];
  if (p.burn) lay(st, (L) => { const v = (i) => [0, 5, -4, 3, -5, 4][(j * 2 + i) % 6], s = j & 1 ? -1 : 1; fires(L, [[-16, 9, 19, 5, -4], [-13, 19, 20, 5, -5], [-9, 31, 21, 5, -4], [-8, 40, 27, 6.4, -4], [-1, 44, 36, 8, -2], [6, 42, 27, 6.4, 3]].map(([x, y, h, w, b], i) => [...F0(hx + x, y), (h + v(i) * 0.8) * p.burn, w * (0.6 + 0.4 * p.burn), b + s])); }, DARK);
  if (flat) lay(st, (L) => { const Q = (x, y) => [hx + 10 + (x < -30 ? -30 + (x + 30) * (p.spread ?? 1) : x), y]; shape(L, F0, [[-49, 0, 1], [-46, 1.6, 1], [-48.4, 2.8, 1], [-42, 3.8], [-30, 4.6], [-12, 4], [-2, 2.8, 1], [-5, 1.4, 1], [1, 0, 1]].map(([x, y, c]) => [...Q(x, y), c]), CAPE, 2, { planes: [[1, [[-52, 1.4], [-30, 1.6], [4, 1.2], [4, -1], [-54, -1]].map(([x, y]) => Q(x, y))]], lines: [[4, [[-48, 0.4], [-45.6, 1.6], [-47.6, 2.6]].map(([x, y]) => Q(x, y)), ASH]], top: 1, under: 0 }); }, DARK);
  else lay(st, (L) => shape(L, cp, [[1, 0], [-5.4, 0.6], [-7.6, 6], [-8, 13], [-8.8, 22], [-10.4, 34.6, 1], [-7.6, 35.8], [-4.4, 34.8], [-1.6, 36, 1], [1.6, 18]], CAPE, 2, {
    planes: [[1, [[-9.4, 14], [-8.2, 14], [-8.6, 26], [-9, 37], [-12, 37]]], [3, [[-7.4, 4], [-5.8, 3], [-6.4, 14], [-6.8, 25], [-7.6, 37], [-9, 37], [-8, 22]]], [1, [[-4.4, 8], [-3.4, 8], [-4.2, 20], [-3.8, 37], [-6, 37], [-5.4, 22]]], [0, [[-2, 6], [2, 6], [2, 37], [-1.6, 37]]]],
    lines: [[1, [[-10.4, 32.4], [-7.6, 33.4], [-4.4, 32.6], [-1.6, 33.6]]], [4, [[-10.6, 33.6], [-7.6, 34.8], [-4.4, 33.8]], ASH], [3, [[-4.4, 33.8], [-1.6, 35]], ASH]], top: 1, back: 0, under: 0, front: 0 }));
  const SL = { trim: [ROBE, 5], skin: SKIN, in: 0, w: 0.86, bare: p.bare }, far = () => { lay(st, (L) => sleeve(L, aF, down(ROBE, 1), 3, { ...SL, trim: [ROBE, 3] }), DARK); lay(st, (L) => stamp(L, FAR[p.fh], aF.wr), DARK); };
  if (!p.farOver) far();
  lay(st, (L) => leg(L, g.lF, LEG, 1), DARK); lay(st, (L) => leg(L, g.lN, LEG, 0), DARK);
  const cord = (L, M, l, t) => { for (let i = 0; i + 1 < l.length; i++) { const a = M(...l[i]), b = M(...l[i + 1]), n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 1.4); for (let j = 0; j <= n; j++) { const x = Math.floor(lerp(a[0], b[0], j / n)), y = Math.floor(lerp(a[1], b[1], j / n)); L.px(x, y, ASH[t]); } } };
  const tassel = (L, k) => { const x = Math.floor(k[0]), y = R(k[1]); L.rect(x - 1, y, 3, 1, ASH[5]); L.rect(x - 1, y + 1, 3, 3, ASH[4]); L.rect(x - 1, y + 2, 1, 3, ASH[3]); L.px(x + 1, y + 4, ASH[3]); };
  if (dead) lay(st, (L) => { const kx = g.lN.kn[0] - ox, ky = oy - g.lN.kn[1];
    // on his back, a knee up: the robe goes over the knee in one lit fold, its torn hem slants from there to the floor
    shape(L, F0, [[hx - 2, 1, 1], [hx - 2, hy + 5, 1], [hx + 4, hy + 4.4], [kx - 3, ky + 1.8], [kx, ky + 3], [kx + 2.6, ky + 1.6, 1], [kx + 5, ky - 4], [kx + 9, 0.6, 1], [kx + 4, 0, 1]], ROBE, 2, { planes: [[3, [[hx - 3, hy + 5.6], [hx + 4, hy + 5], [kx, ky + 3.6], [kx + 1, ky - 1], [hx + 4, hy + 0.6], [hx - 3, hy + 1.6]]], [4, [[hx + 2, hy + 5.2], [kx - 2, ky + 3], [kx + 2.4, ky + 2], [kx + 0.4, ky + 0.4], [kx - 3, ky], [hx + 3, hy + 3]]], [1, [[hx + 3, hy - 2.4], [kx - 2, ky - 5], [kx + 1, 0], [hx + 1, 0]]], [3, [[kx + 1.6, ky + 2], [kx + 5, ky - 3], [kx + 10, 0], [kx + 6, 0], [kx + 2, ky - 5]], ASH], [2, [[kx + 1, ky - 1], [kx + 2.4, ky - 5], [kx + 6, 0], [kx + 4, 0]], ASH]], lines: [[1, [[kx - 1.6, ky - 1], [kx + 0.6, ky - 7], [kx + 1.6, 0]]]], top: 1, front: 0, back: 0, under: 0 });
    cord(L, F0, [[hx + 2, hy + 3], [hx + 5, hy - 1], [hx + 6, hy - 5]], 4); }, DARK);
  else if (p.kneel) lay(st, (L) => {
    // down on both knees: the robe goes back over his heels and lies round him, its torn hem along the floor
    shape(L, F0, [[hx + 6, hy + 2.4, 1], [hx - 5, hy + 4.6, 1], [hx - 9.6, hy + 1], [hx - 13, 7], [hx - 17, 0.6, 1], [hx - 4, 0], [hx + 13, 0.6, 1], [hx + 13.6, 5], [hx + 11, 9.6]], ROBE, 3, { planes: [[2, [[hx - 6, hy + 5], [hx - 3, hy + 4], [hx - 5, 8], [hx - 9, 0], [hx - 19, 0], [hx - 13, 9]]], [1, [[hx - 9, hy - 1], [hx - 8, hy - 2], [hx - 12, 0], [hx - 18, 0]]], [4, [[hx + 3, hy + 2], [hx + 7, hy + 1], [hx + 12.6, 8], [hx + 14, 3], [hx + 11, 4], [hx + 8, hy - 3]]], [2, [[hx + 1, hy - 2], [hx + 2, hy - 2], [hx + 6, 0], [hx, 0]]], [1, [[hx + 2, hy - 5], [hx + 2.8, hy - 5], [hx + 5, 0], [hx + 2, 0]]]], top: 1, front: 0, under: 0, back: -1 });
    ashen(L, g.hip[0], oy - hy); cord(L, F0, [[hx + 6, hy + 1], [hx + 8.4, hy - 2], [hx + 9.4, hy - 6]], 4); tassel(L, F0(hx + 9.4, hy - 6));
  }, DARK);
  else lay(st, (L) => {
    shape(L, sk, [[1, 2, 1], [5, 2, 1], [6.6, -8], [7.2, -18], [7.6, -30, 1], [3, -30.2, 1], [1, -29.6, 1]], ROBE, 3, { planes: [[4, [[4.6, 3], [6, 2], [7.4, -8], [8.6, -18], [8.6, -32], [6.2, -32], [6, -12]]], [2, [[1.4, -8], [3.4, -10], [4.4, -30], [1, -30]]]], top: 0, front: 1, under: 0, back: 0 });
    shape(L, sk, [[-5.4, 2.4, 1], [2.6, 2.4, 1], [3, -10], [3.4, -30.2, 1], [-1, -30.4], [-6.6, -30.2, 1], [-6, -14]], ROBE, 3, { planes: [[2, [[-7, 3], [-3.6, 3], [-4.4, -8], [-3.2, -18], [-4, -30], [-9, -30]]], [1, [[-6, -6], [-5, -6], [-5.2, -30], [-9, -30]]], [4, [[-2.2, 1.6], [0.6, 1.8], [0.2, -7], [-1.6, -17], [-2.4, -9]]], [2, [[1.2, -9], [1.8, -9], [2.2, -30], [-0.8, -30], [0.6, -18]]], [1, [[1.2, -16], [1.6, -16], [1.6, -30], [0.2, -30]]]], top: 0, front: 0, under: 0 });
    ashen(L, g.hip[0], R(g.hip[1]) + 6);
    // the cord, down the front from the clasp to its tassel
    { cord(L, sk, [[3.4, 0], [4, -8], [4.6, -15.6]], 4); tassel(L, sk(4.6, -15.6)); }
  }, DARK);
  lay(st, (L) => { shape(L, m, [[-4.8, 13], [0, 14.6], [5, 13], [6.4, 9], [6, 5], [5.4, 1, 1], [-5.2, 1, 1], [-5.6, 7]], ROBE, 3, { planes: [[2, [[-8, 15], [-2.4, 15], [-2.6, 0], [-8, 0]]], [4, [[4.2, 13], [7, 9], [6.6, 0], [4.8, 0], [5, 7]]]] }); cord(L, m, [[3.4, 13], [3.6, 7], [3.4, 2]], 4); }, DARK);
  lay(st, (L) => { shape(L, m, [[-6.6, 3.2, 1], [6, 2.6, 1], [6.2, -0.2, 1], [-6.6, 0.4, 1]], BELT, 2, { sharp: 1, top: 1, under: -1 }); const b = m(3.6, 1.3), x = R(b[0]) - 2, y = R(b[1]) - 2; L.rect(x, y, 4, 4, ASH[4]); L.hline(x, x + 3, y, ASH[5]); L.hline(x, x + 3, y + 3, ASH[2]); L.rect(x + 1, y + 1, 2, 2, BELT[1]); }, DARK);
  if (p.farOver) far();
  const near = () => { lay(st, (L) => sleeve(L, aN, ROBE, 3, SL), DARK); if (p.coal) lay(st, (L) => coal(L, add(aN.wr, [2, -4]), j), DARK); lay(st, (L) => stamp(L, HAND[p.nh], aN.wr), DARK); };
  if (!p.up) near();
  // the cape's neck: it goes over the near shoulder, gathered up under the claw
  lay(st, (L) => shape(L, m, [[-3.6, 15.6], [0, 16.8], [4, 16], [6.4, 12.8], [6.8, 10, 1], [3.6, 10.4], [0, 8], [-3.6, 5.6], [-8.2, 4.8, 1], [-8.2, 8.4], [-6.8, 12.4]], ROBE, 3, { planes: [[4, [[-4, 16], [2, 17], [6, 13.4], [3, 12.6], [-2, 13], [-6.4, 11.6]]], [2, [[-8.6, 7], [-4, 7.6], [0, 9.6], [4, 11.6], [7, 10.4], [4, 9.6], [-4, 4]]]], top: 1, back: -1, under: -1 }), DARK);
  if (p.hq) lay(st, (L) => stamp(L, quarter(HEAD[p.head], p.hq), g.nk), DARK); else face(st, HEAD[p.head], g.nk, DARK);
  if (p.up) near();
  lay(st, (L) => stamp(L, CLAW, m(-3.4 + tw, 12.2)), DARK);
  // ---- fire: on his palm, between his hands, on the floor, on his cloak, out of the dark of the hood
  if (p.wick) { const q = add(aF.wr, [3, -4]); lay(st, (L) => stamp(L, WICK[j & 1], q)); wicks.push(W(q)); }
  if (p.coal) wicks.push(W(add(aN.wr, [2, -5])));
  if (p.blaze) { const [x, y, h, w, b] = p.blaze; lay(st, (L) => flame(L, P([x, -y]), h, w, b), DARK); wicks.push([x, -y - 3]); }
  if (p.licks) { lay(st, (L) => fires(L, p.licks.map(([x, h, w, b, y = 0]) => [...F0(x, y), h, w, b])), DARK); for (const [x, , , , y = 0] of p.licks.slice(0, 1)) wicks.push([x, -y - 3]); }
  if (p.burn) { lay(st, (L) => { const s = j & 1 ? 1 : -1; fires(L, [[...cp(-9, 33), 11, 3.4, -s], [...add(sk(-4, -29), [0, 0]), 9, 3, s * 1.4], [...sk(5, -29), 7, 2.6, s], [...add(aN.el, [0, 1]), 8 + s, 2.6, -s]].map(([x, y, h, w, b]) => [x, Math.min(oy, y), h * p.burn, w, b])); }, DARK); for (const [x, y] of [[-7, -14], [4, -30], [-1, -50]]) wicks.push([x + hx, y]); }
  if (p.sheet) {
    const mouth = add(R2(g.nk), [10, p.head === 'down' ? -1 : -3]), [len, k, x0 = 38, jet = 1] = p.sheet, a = W(mouth);
    lay(st, (L) => {
      // out of the dark of the hood in one ragged burst, small at the mouth, as deep as the sheet where it meets the floor
      if (jet) { const [mx, my] = [a[0], -a[1]], X1 = mx + (x0 + 9 - mx) * jet, Y1 = lerp(my - 2, 0, jet), T1 = lerp(my + 4, 15, jet), s = j & 1 ? 1 : 0;
        for (const [k, c] of [[1, 1], [0.76, 2], [0.5, 3], [0.26, 4]]) { const e = 0.35 + 0.65 * k, U = (t, d) => { const x = lerp(mx, X1, t * e), mid = lerp(my, (Y1 + T1) / 2, Math.pow(t * e, 0.8)), h = lerp(3.4, (T1 - Y1) / 2, t * e) * k; return F0(x, Math.max(0, mid + d * h)); };
          L.poly([U(0, 1), U(0.24, 1.1), U(0.2, 1.9 + s * 0.3), U(0.42, 1.1), U(0.52, 1.75 - s * 0.3), U(0.68, 1), U(0.84, 1.5), U(1, 0.6), U(1.16, 0.1), U(1, -0.6), U(0.8, -1), U(0.45, -1), U(0, -1)], FIRE[c]); } }
      if (len) { const list = [], H = [11, 15, 10, 14, 12, 15, 9, 13]; for (let x = x0 + 6, i = 0; x < x0 + len - 4; x += 9, i++) { const e = (x - x0) / len; list.push([...F0(x, 0), H[(i + j * 3) % 8] * k * (e > 0.86 ? 0.7 : 1), 6, 4]); } fires(L, list); if (k > 0.7) { L.rect(ox + x0 + 2, oy - 2, len - 8, 2, FIRE[2]); L.rect(ox + x0 + 4, oy - 1, R(len * 0.6), 1, FIRE[3]); } }
    }, DARK);
    wicks.push([len ? x0 + 6 : a[0] + 6, len ? -4 : a[1]]);
  }
  if (p.smoke) lay(st, (L) => { for (const [x, y, n] of p.smoke) stamp(L, SMOKE[n], F0(hx + x, y)); }, { sep: PH.ash[0] });
  for (const q of p.fl || []) wicks.push(q);
  const GL = new Set([...FIRE.slice(1)]);
  const tip = p.blaze ? [p.blaze[0], -p.blaze[1] - p.blaze[2] * 0.6] : p.coal ? W(add(aN.wr, [2, -10])) : W(add(aF.wr, [3, -8]));
  return { ...finish(st, { foot: 60, body: [-K.w, -K.h, 2 * K.w, K.h], keep: (c) => GL.has(c), tip, anch: { cowl: W(add(g.nk, [-5, 1])), scapF: W(m(5.4, 0)), scapB: W(flat ? F0(hx - 34, 2) : cp(-7.6, 34)), rope: W(m(4, 0.4)) }, air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 }), fl: wicks.map(([x, y]) => [R(x), R(y)]) };
}
const R2 = (q) => [R(q[0]), R(q[1])];
// ---------------------------------------------------------------- every clip, key by key
const spring = sprung(rig, IDLE, { cape: [-17, -15, -13, -11] }), k = (dur, p) => ({ dur, p }), EIGHT = [0, 1, 2, 3, 4, 5, 6, 7], WK = [2, 1, 0, -1, -2, -1.5, 0.1, 1.6];
// both hands over his head and the fire gathering between them; down on his heels with both palms on the floor; a coal held back
// over his head, the other hand out at his man; down on one knee with his chest filled and his hands before the hood; both arms
// out and his cape alight; on his back
const LIFT = { hip: [-1, 31.8], lean: -3, curl: 2, head: 'up', an: [-12, 64], nh: 'up', bn: -1, af: [17, 63.4], fh: 'thumb', bf: 1, up: 1, bare: 0.62, fn: [6, 0, 0], ff: [-5, 0, 0], ca: 4, wick: 0 };
const SLAP = { hip: [-8, 14], lean: 40, curl: 22, head: 'down', hx: 1, hy: -4.4, an: [13, 2.6], nh: 'flat', bn: 1, af: [19, 3], fh: 'flat', bf: 1, fn: [-19, 0, 70], ff: [-15, 0, 70], kneel: 1, cape: [-58, -58, -30, -10], wick: 0 };
const HURL = { hip: [-2.8, 31.4], lean: -9, curl: 2, head: 'level', an: [-15, 57], nh: 'cup', bn: -1, af: [23, 44], fh: 'thumb', fn: [6.4, 0, 0], ff: [-6.4, 0, 0], ca: 6, wick: 0, coal: 1 };
const FILL = { hip: [-5, 20.6], lean: -13, curl: -6, head: 'up', an: [4, 33.4], nh: 'cup', bn: 1, af: [9, 35], fh: 'cup', fn: [8.6, 0, 0], ff: [-19, 0, 64], ca: 4, wick: 1 };
const BLOW = { hip: [-10, 17.4], lean: 74, curl: 14, head: 'down', an: [9, 3], nh: 'flat', bn: 1, af: [-4, 22], bf: -1, fh: 'rest', fn: [7, 0, 0], ff: [-20, 0, 64], wick: 0, ca: -10 };
const FLAME = { hip: [-1, 32], lean: -3, curl: 1, head: 'level', an: [-20, 53], nh: 'up', bn: -1, af: [23, 52], fh: 'thumb', bf: 1, bare: 0.3, fn: [7, 0, 0], ff: [-6, 0, 0], ca: -6, burn: 1, wick: 1 };
const BOW = { hip: [-2.6, 26.6], lean: 24, curl: 20, head: 'spent', an: [6, 13], nh: 'rest', af: [13, 14], fh: 'rest', fn: [5.6, 0, 0], ff: [-6.4, 0, 6], wick: 0 };
const DEAD = { lean: -88, curl: 0, head: 'out', hq: 3, sa: -86, bn: 1, bf: 1, lie: 1, nh: 'hold', fh: 'hold', hx: -1.4, cape: [0, 0, 0, 0], fn: [8.4, 0, 0], ff: [20, 0, -74], wick: 0 };
export const clips = {
  idle: { loop: 1, keys: spring(EIGHT.map((j) => { const b = [0, 0.3, 0.7, 1, 1, 0.6, 0.2, 0][j]; return k(7, { hip: [0, 32.6 - b * 0.7], curl: 5 + b * 1.6, tw: b * 0.4, hy: [0, 0, -0.3, -0.6, -0.6, -0.2, 0.1, 0][j], an: [b * 0.5, 26.4 - b * 0.6], af: [18.4 + b * 0.3, 38.6 + [0, 0.2, 0.6, 1, 1.2, 0.8, 0.3, 0][j]] }); }), true) },
  walk: { loop: 1, keys: spring(EIGHT.map((j) => { const c = WK[j] / 2; return k(5, { ...walkKey(j, 3, 0.8, -0.6, 0.85), hip: [0, 32.4 + [-0.8, 0, 0.7, 0.4, -0.8, 0, 0.7, 0.4][j]], lean: 5, curl: 6, tw: -c * 1.2, hx: [0.4, 0.2, -0.3, 0, 0.4, 0.2, -0.3, 0][j], hy: [0, -0.8, -0.4, 0, 0, -0.8, -0.4, 0][j], an: [1 - c * 4.4, 26.6 + Math.abs(c) * 0.8], af: [18.6 + c * 1.6, 38 + Math.abs(c) * 0.6] }); }), true, { ca: -12 }) },
  cast: { ev: { 6: 'crawl' }, keys: spring([
    k(3, { hip: [-0.4, 32], lean: 4, an: [10, 33], nh: 'cup', af: [16, 37] }), k(3, { hip: [-0.8, 32], lean: -1, curl: 3, an: [-11, 44], nh: 'up', bn: -1, af: [21, 46], fh: 'thumb', wick: 1, fn: [5.6, 1, -6] }),
    k(4, { ...LIFT, an: [-13.4, 60], af: [18.4, 60], blaze: [2.4, 65, 9, 3.6, 1] }), k(9, { ...LIFT, blaze: [2.4, 64.6, 15, 5.4, 1.6] }), k(9, { ...LIFT, hip: [-1.4, 31.2], lean: -5, an: [-11.4, 64], af: [16, 63.4], blaze: [2, 64.6, 19, 6.4, -2] }),
    k(3, { hip: [1.6, 24.6], lean: 22, curl: 12, head: 'level', an: [23, 53], nh: 'up', bn: 1, af: [30, 49], fh: 'thumb', fn: [8, 0, 0], ff: [-11, 0, 34], ca: -20, wick: 0, blaze: [27.4, 54, 14, 5, -4] }),
    k(3, { ...SLAP, licks: [[27, 15, 5, 5], [21, 9, 3.4, -2], [35, 8, 3.6, 4]], dust: [[7, 2.6]] }), k(3, { ...SLAP, hip: [-8, 13.4], licks: [[31, 9, 3.6, 3], [24, 5, 2.4, 1]] }), k(4, { ...SLAP, hip: [-8, 13.8], head: 'spent', hy: -5, licks: [[25, 5, 2.2, 1]] }),
    k(4, { hip: [-6, 17], lean: 28, curl: 18, head: 'down', an: [11, 13], nh: 'rest', af: [17, 12], fh: 'rest', fn: [7, 0, 0], ff: [-19, 0, 60], ca: -6, licks: [[25, 3.4, 2, 1]], wick: 0 }), k(4, { hip: [-2, 27], lean: 13, curl: 10, an: [5, 22], af: [17, 29], fh: 'cup', fn: [7, 0, 0], ff: [-9, 0, 24], wick: 1 }), k(4, { hip: [-0.4, 31.8], lean: 4, curl: 6, an: [1, 26], af: [18, 36.4], fn: [5.4, 0, 0], ff: [-4.4, 0, 0] }),
  ]) },
  lob: { ev: { 6: 'ember' }, keys: spring([
    k(3, { hip: [-0.4, 32], lean: 4, an: [12, 35], nh: 'cup', af: [16, 37] }), k(3, { hip: [-1, 32], lean: 0, curl: 3, an: [-7, 37], nh: 'cup', bn: -1, coal: 1, af: [19, 39], wick: 0 }),
    k(4, { ...HURL, hip: [-1.8, 31.8], lean: -5, an: [-15.6, 48] }), k(9, HURL), k(9, { ...HURL, hip: [-3.4, 30.8], lean: -11, an: [-15.6, 57.6], af: [22.6, 46] }),
    k(3, { hip: [2.4, 31], lean: 5, curl: 3, an: [-2, 65], nh: 'cup', bn: -1, up: 1, coal: 1, af: [16, 31], fh: 'rest', wick: 0, fn: [11, 2, -12], ff: [-6.6, 0, 8] }),
    k(3, { hip: [4.6, 29.8], lean: 15, curl: 6, an: [27, 46], nh: 'cup', bn: 1, af: [6, 26], fh: 'rest', wick: 0, fn: [13.4, 0, 0], ff: [-8.4, 0, 22], ca: -16, fl: [[29, -55]] }), k(3, { hip: [4.8, 29.2], lean: 20, curl: 8, an: [27, 34], nh: 'rest', bn: 1, af: [5, 25], fh: 'rest', wick: 0, fn: [13.4, 0, 0], ff: [-8.4, 0, 24], ca: -10, fl: [[27, -36]] }),
    k(4, { hip: [4, 28.4], lean: 24, curl: 14, head: 'down', an: [17, 18], nh: 'rest', af: [13, 25], fh: 'rest', wick: 0, fn: [13, 0, 0], ff: [-8, 0, 16], fl: [[17, -18]] }), k(4, { hip: [2.6, 29.6], lean: 18, curl: 12, head: 'down', an: [9, 20], af: [17, 28], fh: 'cup', wick: 0, fn: [11, 0, 0], ff: [-6.6, 0, 8], fl: [[18, -32]] }),
    k(4, { hip: [1, 31.4], lean: 8, curl: 8, an: [3, 24], af: [18, 34], fn: [8, 1.6, -8], ff: [-5.4, 0, 0] }), k(4, { hip: [0.4, 32.2], lean: 4, an: [1, 26], af: [18.2, 37], fn: [5.4, 0, 0], ff: [-4, 0, 0] }),
  ]) },
  breath: { ev: { 5: 'blow' }, keys: spring([
    k(3, { hip: [-1, 27.4], lean: 12, curl: 9, head: 'down', an: [9, 27], nh: 'cup', af: [16, 30], fn: [6, 0, 0], ff: [-8, 0, 20] }), k(3, { hip: [-4, 19.6], lean: 12, curl: 12, head: 'down', an: [8, 23], nh: 'cup', af: [14, 25], fn: [7, 0, 0], ff: [-17, 0, 56], dust: [[-22, 2.6]] }),
    k(4, { ...FILL, hip: [-4.6, 20], lean: 0, curl: 2, head: 'level', an: [7, 29], af: [12, 31] }), k(9, FILL), k(10, { ...FILL, hip: [-5.4, 21], lean: -17, curl: -7, an: [3, 34.4], af: [8, 36] }),
    k(3, { ...BLOW, hip: [-8, 18.4], lean: 56, curl: 12, sheet: [0, 1, 38, 0.5] }), k(3, { ...BLOW, sheet: [70, 1] }), k(4, { ...BLOW, hip: [-9.6, 17], lean: 76, sheet: [106, 1] }), k(4, { ...BLOW, hip: [-9.6, 17], lean: 76, curl: 15, sheet: [106, 0.78] }),
    k(4, { ...BLOW, hip: [-9, 17], lean: 68, curl: 18, licks: [[66, 8, 4, 3], [52, 5, 3, 1], [84, 6, 3, 2], [100, 4, 2.4, 1]] }), k(5, { ...BLOW, hip: [-7, 17.4], lean: 48, curl: 22, head: 'spent', an: [8, 6], nh: 'rest', af: [12, 10], bf: 1, licks: [[66, 4, 2.4, 1]] }),
    k(5, { hip: [-2.8, 21.6], lean: 20, curl: 14, head: 'down', an: [7, 18], af: [16, 22], fh: 'cup', fn: [8, 0, 0], ff: [-12, 0, 44] }), k(4, { hip: [-1.2, 28.4], lean: 10, curl: 9, an: [3, 23], af: [17.4, 32], fn: [6.6, 0, 0], ff: [-6.6, 0, 12] }), k(4, { hip: [-0.2, 32], lean: 3, an: [0.6, 26], af: [18.2, 37], fn: [5, 0, 0], ff: [-4, 0, 0] }),
  ]) },
  mantle: { keys: spring([
    k(3, { hip: [-0.6, 31.4], lean: 7, curl: 10, head: 'down', an: [-5, 27], af: [18, 32], fn: [5.4, 0, 0], ff: [-4.6, 0, 0] }), k(4, { ...FLAME, burn: 0, hip: [-0.8, 32], lean: 0, an: [-17, 40], af: [22.4, 43], fn: [6.4, 1, -6] }),
    k(5, { ...FLAME, burn: 0.62 }), k(6, FLAME), k(6, { ...FLAME, hip: [-1, 31.6], an: [-20.4, 53.6] }), k(6, FLAME), k(6, { ...FLAME, hip: [-1, 31.6], an: [-20.4, 53.6] }),
    k(8, { hip: [-1.8, 29.6], lean: 11, curl: 14, head: 'down', an: [-9, 24], bn: -1, af: [18, 25], fh: 'rest', fn: [6, 0, 0], ff: [-6, 0, 0], wick: 0, licks: [[-14, 9, 3.4, -1, 5], [-8, 7, 3, 1], [8, 6, 2.6, 1]], smoke: [[-10, 36, 1]] }),
    k(10, { ...BOW, smoke: [[-7, 38, 0], [4, 47, 1]] }), k(8, { hip: [-1.4, 30], lean: 13, curl: 11, head: 'down', an: [3, 22], af: [17, 30], fn: [5.4, 0, 0], ff: [-5, 0, 0], smoke: [[-9, 47, 1]] }),
  ]) },
  hurt: { keys: spring([
    k(3, { hip: [-3, 32], lean: -12, curl: -4, tw: -2, head: 'wince', an: [9, 38], nh: 'up', af: [18, 45], fh: 'thumb', wick: 1, fn: [5.4, 3, -16], ff: [-7, 0, 0], ca: -4 }), k(4, { hip: [-5, 30.6], lean: -19, curl: -6, head: 'wince', an: [8, 42], nh: 'up', af: [14, 50], fh: 'thumb', fn: [3, 5, -24], ff: [-10, 0, 0] }),
    k(5, { hip: [-4.4, 28], lean: 12, curl: 16, head: 'down', an: [9, 31], nh: 'hold', af: [15, 28], fh: 'cup', fn: [3.6, 0, 0], ff: [-10, 0, 4] }), k(5, { hip: [-1.8, 30.6], lean: 9, curl: 11, head: 'down', an: [5, 27], af: [17, 33], fn: [4.6, 0, 0], ff: [-6, 0, 0] }),
  ]) },
  // struck through: the fire falls out of his hand on to his own cloak; he sits down backwards and is laid at his length on it, a
  // knee up, the dark of the hood shut, and it burns out on him
  death: { keys: spring([
    k(4, { hip: [-3, 32], lean: -13, curl: -4, tw: -2, head: 'wince', an: [9, 38], nh: 'up', af: [18, 44], fh: 'thumb', fn: [5.4, 2, -12], ff: [-7, 0, 0] }), k(4, { hip: [-4, 29.4], lean: 10, curl: 16, head: 'down', an: [9, 32], nh: 'hold', af: [18, 33], fh: 'cup', fn: [5, 0, 0], ff: [-8, 0, 4] }),
    k(4, { hip: [-5, 23.4], lean: 16, curl: 20, head: 'spent', an: [8, 24], nh: 'hold', af: [16, 18], fh: 'rest', wick: 0, fn: [6, 0, 0], ff: [-9, 0, 20], licks: [[22, 6, 3, 1]] }),
    k(5, { hip: [-8, 17.4], lean: 0, curl: 14, head: 'spent', an: [4, 20], nh: 'hold', af: [13, 16], fh: 'rest', wick: 0, fn: [8, 0, 0], ff: [-4, 0, 20], licks: [[-20, 13, 4, -2], [-13, 9, 3.4, 1]], fl: [[-9, -14], [2, -20], [18, -3]] }),
    k(5, { hip: [-10, 11.6], lean: -34, curl: 2, head: 'wince', wick: 0, af: [-2, 28], fh: 'up', an: [-24, 6], bn: -1, nh: 'rest', fn: [9, 0, 0], ff: [4, 2, -20], sa: -30, cape: [-14, -22, -62, -90], licks: [[-36, 17, 5, -2], [-29, 11, 4, 2]], fl: [[-9, -12], [2, -16], [-26, -3]] }),
    k(5, { ...DEAD, hip: [-12, 8.2], lean: -62, sa: -72, an: [-6, 16], af: [-12, 26], fh: 'up', fn: [9.4, 0, 0], ff: [16, 3, -40], spread: 0.7, licks: [[-41, 13, 4.4, 2], [-34, 9, 3.4, -1]], fl: [[-26, -3], [-6, -10], [4, -12]] }),
    k(5, { ...DEAD, hip: [-12, 7.4], an: [-6, 13], af: [-14, 18], fh: 'up', spread: 0.9, licks: [[-45, 10, 4, -2], [-39, 6, 2.8, 1]], dust: [[-54, 3.4]], fl: [[-38, -4], [2, -12]] }), k(6, { ...DEAD, hip: [-12, 8.6], lean: -87, an: [-6, 12.4], af: [-20, 14.6], licks: [[-45, 6, 3, 1]], fl: [[-40, -3]] }),
    k(7, { ...DEAD, hip: [-12, 7.9], an: [-6, 11.4], af: [-20, 13.8], smoke: [[-33, 7, 1]] }), k(17, { ...DEAD, hip: [-12, 7.6], an: [-6, 11], af: [-20, 13.4] }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-0.6, 26], lean: 17, curl: 11, head: 'down', an: [2, 20], af: [17, 28], fn: [6, 0, 0], ff: [-6, 0, 12] }), k(8, { hip: [0, 34.4], lean: 2, curl: 2, head: 'up', an: [-6, 26], bn: -1, af: [18, 45], fn: [5, 6, 12], ff: [-5, 3, 38], ca: 8 }), k(8, { hip: [0, 33.6], lean: 3, curl: 5, an: [-15, 42], bn: -1, nh: 'up', af: [20, 42], fn: [7, 4, -10], ff: [-4, 8, 18], ca: -28 }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-1, 24], lean: 24, curl: 14, head: 'down', an: [6, 15], af: [17, 24], fn: [8, 0, 0], ff: [-8, 0, 12], ca: -24, dust: [[-15, 3], [16, 3]] }), k(6, { hip: [-0.4, 30], lean: 9, curl: 9, an: [2, 23.4], af: [17.6, 34], fn: [6, 0, 0], ff: [-5, 0, 0], ca: -6 }),
  ]) },
};
export const POSES = { IDLE: {}, TELL: { ...LIFT, blaze: [2.4, 64.6, 16, 5.6, 1.6], cape: [-12, -12, -12, -11] }, SLAP: { ...SLAP, licks: [[27, 15, 5, 5], [21, 9, 3.4, -2], [35, 8, 3.6, 4]] }, HURL: { ...HURL, cape: [-12, -12, -12, -11] }, FILL: { ...FILL, cape: [-12, -16, -20, -24] }, FLAME: { ...FLAME, cape: [-24, -22, -20, -17] }, BOW: { ...BOW, cape: [-36, -20, -12, -10] }, DEAD: { ...DEAD, hip: [-12, 7.6], an: [-6, 11], af: [-20, 13.4] } };
