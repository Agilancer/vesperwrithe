// The Ember Cultist's figure: the tall narrow zealot of the old atlas, drawn again. A deep crimson hood with nothing in it but the
// dark and one pale slit of an eye; an iron claw closed on his near shoulder that holds the cape there; a narrow crimson robe
// with a white cord down it, a belt with a pale clasp, and a ragged ash-white hem with the soot climbing out of it into the
// red; a long cape hemmed in white; bare hands, and a small flame over one of them. No staff, no torch, no mask.
//   rig(p, P)  the joints of a pose; paint(st, f, pose) one key
// Built on the robbers' body (../rogues/_men.mjs) by way of ../magi/_robes.mjs. The light is upper front.
import { lay, face, shape, leg, finish, stamp, mk, key, down, add, sub, lerp, R, Img, INK, PAL, at, puff, walkKey } from '../rogues/_men.mjs';
import { rigOf, sleeve, sprung } from '../magi/_robes.mjs';
const { PHOBOS: PH, ENV, FOES_DEAD: FD } = PAL;
export const K = { w: 8, h: 52 }, B = { TH: 15.8, SH: 14.2, UA: 10.8, FA: 10.8 }, D = { sn: [-2.4, 12], sf: [4.8, 12.2], nk: [0.8, 14.6], sl: 30, hem: 2.6 };
export const ROBE = PH.blood, CAPE = PH.blood, ASH = PH.bone, IRON = PH.plate, SKIN = FD.skin, BELT = PH.leather, SHOE = PH.leather, FIRE = ENV.flame;
const HP = { k: PH.black[0], K: PH.black[2], ...key({ abcdef: [PH.blood, 0] }), Y: FIRE[4], y: FIRE[3], o: PH.blood[1], O: FIRE[0] };
export const HEAD = {
  level: mk(`
    .....cdde......
    ...bacddeee....
    ..bbaccddddee..
    .abbacddddddeef
    .abbacddoooodde
    aabbacdokkkkkoe
    aabbacokkkkkkk.
    aabbacokkkYYYe.
    aabbacokkkkkke.
    .aabbadokkkkoe.
    .aaabbcdokkOo..
    ..aaabbcdoood..
    ..kkaaabbccdk..
    ...kkkkkkkkk...`, HP, [5, 12]),
  // tipped back a little to look up at what is between his hands: the same opening, the same slit
  up: mk(`
    ....ddeee.......
    ..baccddeeef....
    .bbaccddooodee..
    .bbacddokkkkkoe.
    abbacdokkkkkkke.
    abbacdokkkkYYYe.
    aabbacokkkkkke..
    aabbacdokkkkkoe.
    .aabbacdokkkoe..
    .aabbbacdoOood..
    ..aaabbbacddd...
    ..kkaaabbbccdk..
    ...kkkkkkkkkk...`, HP, [6, 11]),
  // hung forward: the peak comes over, the opening looks at the ground before him
  down: mk(`
    ......bcdde.....
    ....bbaccdddee..
    ...bbaccdddddee.
    ..abbacdddddddef
    .aabbacddddooode
    .aabbacdddokkkoe
    aabbaccddokkkkk.
    aabbacddokkkkkk.
    aabbbacdokkYYYe.
    .aabbbacdokkkkoe
    .aaabbbacdokkoe.
    ..kaaabbbacdood.
    ..kkkaaabbbccd..
    ...kkkkkkkkkk...`, HP, [5, 11]),
  // on his back: the cloth fallen in, the opening a dark sliver turned to the sky
  laid: mk(`
    .........ddee.......
    .......cddkkkoe.....
    .....ccddekkkkkoe...
    ...bccdddeokkkkkoe..
    ..bbccddddeokkkkkoe.
    .abbbccddddeokkkkode
    .aabbaccddddeookkodd
    aaabbbaabcccddeooddc
    aaaabbbbbaabbccddccb
    .aaaaabbbbbbaaabbbbb
    ..aaaaaaabbbbbbbaaa.
    ....aaaaaaaaaaaaa...`, HP, [17, 5]),
};
const blind = (h) => { const img = Img.from(h.img), Y = HP.Y; for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (img.get(x, y) === Y) img.px(x, y, HP.k); return { ...h, img }; };
const lit = (h) => { const img = Img.from(h.img); for (let y = 7; y < 10; y++) for (let x = 0; x < img.w; x++) if (img.get(x, y) === HP.k) img.px(x, y, FIRE[y > 7 ? 1 : 0]); return { ...h, img }; };   // lit low down, the slit left in the dark
HEAD.hot = lit(HEAD.up); HEAD.wince = blind(HEAD.up); HEAD.spent = blind(HEAD.down); HEAD.out = blind(HEAD.level);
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
    .3445......
    234455.44..
    2344554.454
    23k44k45k45`, HD, [1, 1]),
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
// ---- the iron claw: the back of it behind his shoulder, a thumb down the back and three fingers of unlike length over the front, each bent at its knuckle and pointed
export const CLAW = mk(`
    .....455........
    ...34566555.....
    ..3445333445....
    .234332222k45...
    .23333kkkk.k34..
    12334566555.k3..
    1233453333445.k.
    122332222222k4..
    .12233kkkkkk.k3.
    .1233456655...k.
    ..12344333345...
    ..1122322222k4..
    .331122kkkkk.k3.
    .4k34566555...k.
    34k.3443333k....
    3k...222kk.34...
    k.....kk....k...`, { k: INK, ...key({ 1234: [PH.black, 1] }), 5: PH.black[5], 6: IRON[4] }, [6, 7]);
// ---- many fires at once, laid tone by tone so that neighbours run together: [x, y, h, w, bend], q in frame px at their feet
export function fires(L, list) {
  // a tongue: a round foot, a belly low down, then a waist and a point that lean two ways
  const half = (v) => (v < 0.16 ? 0.62 + 0.38 * Math.sin((v / 0.16) * 1.57) : Math.pow(1 - (v - 0.16) / 0.84, 1.15)), lean = (v, w, b) => b * v * v - Math.sign(b || 1) * w * 0.34 * Math.sin(v * 5);
  for (const [k, c, m] of [[1, 1, 0], [0.74, 2, 0], [0.48, 3, 2.6], [0.24, 4, 4.6]]) for (const [x, y, h, w, b = 0] of list) if (w >= m) { const H = h * (0.3 + 0.7 * k); for (let r = 0; r < H; r++) { const v = r / H, W = w * k * half(v), X = x + lean((r / h) * 0.98, w, b); L.rect(R(X - W), R(y) - 1 - r, Math.max(1, R(X + W) - R(X - W)), 1, FIRE[c]); } }
}
// ---- smoke: a thin wisp that wavers as it climbs and leans back, 3 px at its foot, 1 at its end, broken once; no ink
const wisp = (L, x, y, h, n) => { for (let r = 0; r < h; r++) { const v = r / h, w = v < 0.4 ? 3 : v < 0.88 ? 2 : 1, X = R(x + Math.sin(r * 0.36 + n * 2) * (1 + v * 1.4) - v * 3); L.rect(X, R(y) - r, w, 1, PH.ash[v < 0.66 ? 4 : 3]); if (w > 2) L.px(X, R(y) - r, PH.ash[3]); } };
// ---- a line of fire from one point to another, bowed by b px, w0 px thick thinning to 1
export const lick = (L, p, q, b, w0, c) => { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) * 1.6), d = sub(q, p), l = Math.hypot(...d) || 1; for (let i = 0; i <= n; i++) { const v = i / n, o = Math.sin(v * Math.PI) * b, w = v < 0.55 ? w0 : Math.max(1, w0 - 1); L.rect(R(p[0] + d[0] * v + (d[1] / l) * o), R(p[1] + d[1] * v - (d[0] / l) * o), w, w, FIRE[c]); } };
const coal = (L, q, n) => { flame(L, [q[0], q[1] + 1], 8 + (n & 1) * 2, 3, n & 1 ? 1.4 : -1); const X = R(q[0]), Y = R(q[1]); L.rect(X - 2, Y - 2, 4, 4, FIRE[1]); L.rect(X - 1, Y - 2, 3, 3, FIRE[3]); L.rect(X, Y - 2, 1, 2, FIRE[4]); };
const DUST = [PH.ash[1], PH.ash[2], PH.ash[3]], DARK = { sep: INK };
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, sk, cp, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], tw = p.tw, F0 = (a, b) => [ox + a, oy - b], hx = p.hip[0], hy = p.hip[1], j = f.j || 0, flat = p.sa < -40, dead = flat && p.lie, wicks = [];
  // the fire on him. Key 2 is the catching: the near hand and both shoulders. Keys 3 to 6 go round and round (the controller loops
  // them): small licks on both cuffs, the shoulder, the cape's edge and the hems in all four, and one bright band that comes down him,
  // shoulders, belt, knees, hem; as it leaves the hem the next is lit at the shoulder. `back` lies behind him
  const run = (back) => lay(st, (L) => { const a = (q, dx = 0, dy = 0) => add(q, [dx, dy]), n = p.run, up = (i) => 3 + [0, 2, 1, 2][(n + i) % 4];
    const small = n < 3 ? [] : [[0, a(aN.wr, 1, 5), up(0), 2, -1.6], [1, a(aF.wr, -5, 3), up(2), 2, -1.6], [n === 6 ? 0 : 1, a(aN.sh, -6, 0), n === 6 ? 8 : up(1) + 1, n === 6 ? 3 : 2.2, -2.4], [1, cp(-10, 16), up(3), 2, -2], [1, cp(-11, 25), up(1), 2.2, -2], [0, cp(-10.6, 35), up(0) + 1, 2.2, -2], [0, cp(-5, 36), up(2), 2, -1.6], [0, sk(-3, -29), up(3), 2, -1.4], [0, sk(4.6, -29), up(1), 2, -1.4]];
    const band = { 2: [[1, a(aN.sh, -5, -1), 9, 3.4, -4], [1, a(aF.sh, 1, 0), 7, 2.8, -3], [0, a(aN.wr, 0, -2), 10, 3.4, -3], [0, a(aN.wr, 3, 4), 6, 2.4, -2]],
      3: [[0, F0(hx - 13.4, 43.6), 9, 3.4, -3], [0, F0(hx - 7, 41.6), 10, 3.8, -3], [0, F0(hx - 1, 40), 7, 3, -2], [1, F0(hx + 12, 41), 8, 3.2, -2.4]],
      4: [[1, F0(hx - 12.6, 30), 10, 3.6, -3], [0, F0(hx - 6.6, 29), 10, 3.6, -3], [0, F0(hx - 0.6, 30.6), 12, 4.6, -3], [0, F0(hx + 5, 28.6), 8, 3, -2]],
      5: [[0, F0(hx - 16.4, 18.6), 11, 3.6, -3], [0, F0(hx - 10, 17), 9, 3.2, -3], [0, F0(hx - 3.4, 18), 12, 4.6, -3], [0, F0(hx + 2.8, 16.4), 9, 3.4, -2], [0, F0(hx + 7.4, 18.4), 7, 2.8, -2]],
      6: [[0, F0(hx - 20.6, 8.4), 10, 3.4, -3], [0, F0(hx - 14.6, 6.6), 9, 3.4, -3], [0, F0(hx - 7, 3), 10, 3.6, -3], [0, F0(hx - 0.6, 2), 12, 4.6, -3], [0, F0(hx + 6, 3), 8, 3, -2]] }[n];
    fires(L, [...small, ...band].filter((t) => t[0] === back).map(([, q, h, w, b]) => [q[0], Math.min(oy, q[1]), h, w, b])); }, DARK);
  if (p.run) run(1);
  if (flat) lay(st, (L) => { const Q = (x, y) => [hx + 10 + (x < -30 ? -30 + (x + 30) * (p.spread ?? 1) : x), y]; shape(L, F0, [[-49, 0, 1], [-46, 1.6, 1], [-48.4, 2.8, 1], [-42, 3.8], [-30, 4.6], [-12, 4], [-2, 2.8, 1], [-5, 1.4, 1], [1, 0, 1]].map(([x, y, c]) => [...Q(x, y), c]), CAPE, 2, { planes: [[1, [[-52, 1.4], [-30, 1.6], [4, 1.2], [4, -1], [-54, -1]].map(([x, y]) => Q(x, y))]], lines: [[4, [[-48, 0.4], [-45.6, 1.6], [-47.6, 2.6]].map(([x, y]) => Q(x, y)), ASH]], top: 1, under: 0 }); }, DARK);
  const cape = () => lay(st, (L) => shape(L, cp, [[1, 0], [-5.4, 0.6], [-7.6, 6], [-8.2, 13], [-9.4, 22], [-11.8, 34.4, 1], [-8.4, 35.8], [-4.8, 34.6], [-0.4, 36, 1], [1.6, 18]], CAPE, 2, {
    planes: [[1, [[-9.4, 14], [-8.2, 14], [-8.6, 26], [-9, 37], [-12, 37]]], [3, [[-7.4, 4], [-5.8, 3], [-6.4, 14], [-6.8, 25], [-7.6, 37], [-9, 37], [-8, 22]]], [1, [[-4.4, 8], [-3.4, 8], [-4.2, 20], [-3.8, 37], [-6, 37], [-5.4, 22]]], [0, [[-2, 6], [2, 6], [2, 37], [-1.6, 37]]]],
    lines: [[1, [[-11.8, 32.2], [-8.4, 33.6], [-4.8, 32.4], [-0.4, 33.8]]], [4, [[-12, 33.4], [-8.4, 34.8], [-4.8, 33.6]], ASH], [3, [[-4.8, 33.6], [-0.4, 35.2]], ASH]], top: 1, back: 0, under: 0, front: 0 }));
  if (!flat && !p.co) cape();
  const SL = { trim: [ROBE, 5], skin: SKIN, in: 0, w: 0.86, bare: p.bare }, far = () => { lay(st, (L) => sleeve(L, aF, down(ROBE, 1), 3, { ...SL, trim: [ROBE, 3] }), DARK); lay(st, (L) => stamp(L, FAR[p.fh], aF.wr), DARK); };
  if (!p.farOver) far();
  lay(st, (L) => leg(L, g.lF, LEG, 1), DARK); lay(st, (L) => leg(L, g.lN, LEG, 0), DARK);
  const cord = (L, M, l, t) => { for (let i = 0; i + 1 < l.length; i++) { const a = M(...l[i]), b = M(...l[i + 1]), n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 1.4); for (let j = 0; j <= n; j++) { const x = Math.floor(lerp(a[0], b[0], j / n)), y = Math.floor(lerp(a[1], b[1], j / n)); L.px(x, y, ASH[t]); } } };
  const tassel = (L, k) => { const x = Math.floor(k[0]), y = R(k[1]); L.rect(x - 1, y, 3, 1, ASH[5]); L.rect(x - 1, y + 1, 3, 3, ASH[4]); L.rect(x - 1, y + 2, 1, 3, ASH[3]); L.px(x + 1, y + 4, ASH[3]); };
  if (dead) lay(st, (L) => { const kx = g.lN.kn[0] - ox, ky = oy - g.lN.kn[1];
    // on his back, a knee up: the robe goes over the knee in one lit fold, its torn hem slants from there to the floor
    shape(L, F0, [[hx - 2, 1, 1], [hx - 2, hy + 5, 1], [hx + 4, hy + 4.4], [kx - 3, ky + 1.8], [kx, ky + 3], [kx + 2.6, ky + 1.6, 1], [kx + 5, ky - 3], [kx + 7.4, 0.6, 1], [kx + 4, 0, 1]], ROBE, 2, { planes: [[3, [[hx - 3, hy + 5.6], [hx + 4, hy + 5], [kx, ky + 3.6], [kx + 1, ky - 1], [hx + 4, hy + 0.6], [hx - 3, hy + 1.6]]], [4, [[hx + 2, hy + 5.2], [kx - 2, ky + 3], [kx + 2.4, ky + 2], [kx + 0.4, ky + 0.4], [kx - 3, ky], [hx + 3, hy + 3]]], [1, [[hx + 3, hy - 2.4], [kx - 2, ky - 5], [kx + 1, 0], [hx + 1, 0]]]], lines: [[1, [[kx - 1.6, ky - 1], [kx + 0.6, ky - 7], [kx + 1.6, 0]]]], top: 1, front: 0, back: 0, under: 0 });
    // the hem's teeth, as at rest: row by row, 2 to 5 px of ash out over the shin, as unevenly in to the red, soot behind them
    { const y0 = R(ky + 1), OUT = [1, 3, 5, 3, 1, 2, 5, 4, 2, 1, 4, 5, 2], IN = [2, 3, 4, 2, 3, 5, 3, 2, 4, 3, 2, 4, 3]; for (let r = 0; r <= y0; r++) { const b = R(ox + kx + 2.6 + (4.8 * r) / Math.max(1, y0)), y = oy - y0 + r - 1, o = OUT[r % 13], n = IN[r % 13]; if (y >= oy) break; L.rect(b - n - 2, y, 2, 1, ROBE[1]); L.rect(b - n, y, n + o, 1, ASH[4]); L.rect(b - n, y, 1, 1, ASH[3]); L.rect(b + o - 1, y, 1, 1, ASH[r % 3 ? 3 : 2]); } }
    cord(L, F0, [[hx + 2, hy + 3], [hx + 5, hy - 1], [hx + 6, hy - 5]], 4); }, DARK);
  else if (p.kneel) lay(st, (L) => {
    // down on both knees: the robe goes back over his heels and lies round him, its torn hem along the floor
    shape(L, F0, [[hx + 5.4, hy + 3, 1], [hx - 4.6, hy + 4.4, 1], [hx - 9, hy], [hx - 12, 8], [hx - 17, 3.4], [hx - 18, 0.6, 1], [hx - 6, 0], [hx + 2, 0.6, 1], [hx + 3, 4], [hx + 3.4, 9.6]], ROBE, 3, { planes: [[2, [[hx - 6, hy + 5], [hx - 2.6, hy + 4], [hx - 4, 8], [hx - 7, 0], [hx - 19, 0], [hx - 13, 9]]], [1, [[hx - 9.4, hy - 1], [hx - 8, hy - 3], [hx - 11, 0], [hx - 19, 0]]], [4, [[hx + 1, hy + 3], [hx + 6, hy + 2], [hx + 4.4, 5], [hx + 3.4, 0], [hx + 1.4, 3], [hx + 2, 9]]], [2, [[hx - 3, hy - 1], [hx - 1.6, hy - 1], [hx - 0.6, 0], [hx - 4, 0]]], [1, [[hx - 2.4, hy - 5], [hx - 1.6, hy - 5], [hx - 1.2, 0], [hx - 2.8, 0]]]], top: 1, front: 1, under: 0, back: -1 });
    ashen(L, g.hip[0], oy - hy); cord(L, F0, [[hx + 4, hy + 1], [hx + 2.4, hy - 3], [hx + 1.6, hy - 5]], 4); tassel(L, F0(hx + 1.6, hy - 5));
  }, DARK);
  else if (p.knee) lay(st, (L) => {
    // down on one knee: the robe slopes over the front thigh, falls from the knee to the shin, and runs back to the knee and the boot on the floor
    const kx = hx + 14.4, ky = hy - 6.2, fx = p.fn[0], bx = p.ff[0];
    shape(L, F0, [[hx + 5.4, hy + 3, 1], [hx - 5, hy + 4.4, 1], [hx - 7.6, hy - 2], [hx - 10.4, 7], [bx + 3, 4], [bx + 1, 0.6, 1], [hx - 3, 0.2], [hx + 1.4, 1.4, 1], [hx + 4, 7], [hx + 7, 8.4], [fx - 1.6, 4, 1], [fx + 5, 4.4, 1], [kx + 1.6, ky - 4], [kx + 0.6, ky + 1.6], [kx - 3, ky + 3]], ROBE, 3, { planes: [[2, [[hx - 6, hy + 5], [hx - 2.6, hy + 4], [hx - 3.6, 8], [hx - 5, 0], [bx, 0], [hx - 10, 9]]], [1, [[hx - 8.6, hy - 2], [hx - 7, hy - 4], [hx - 9, 0], [bx - 1, 0]]], [4, [[hx + 2, hy + 3], [kx - 3, ky + 4], [kx + 2, ky + 2], [kx, ky - 1], [hx + 4, hy - 1]]], [2, [[hx + 1, hy - 4], [kx - 4, ky - 4], [fx, 3], [hx + 3, 0], [hx - 1, 0]]], [1, [[hx + 2.6, hy - 6], [kx - 6, ky - 6], [hx + 5, 0], [hx + 1.4, 0]]]], top: 1, front: 1, under: 0, back: -1 });
    ashen(L, g.hip[0], oy - hy + 3); cord(L, F0, [[hx + 5, hy + 1], [hx + 8, hy - 1], [hx + 9, hy - 4]], 4); tassel(L, F0(hx + 9, hy - 4));
  }, DARK);
  else lay(st, (L) => {
    shape(L, sk, [[1, 2, 1], [5, 2, 1], [6.6, -8], [7.2, -18], [7.6, -30, 1], [3, -30.2, 1], [1, -29.6, 1]], ROBE, 3, { planes: [[4, [[4.6, 3], [6, 2], [7.4, -8], [8.6, -18], [8.6, -32], [6.2, -32], [6, -12]]], [2, [[1.4, -8], [3.4, -10], [4.4, -30], [1, -30]]]], top: 0, front: 1, under: 0, back: 0 });
    shape(L, sk, [[-5.4, 2.4, 1], [2.6, 2.4, 1], [3, -10], [3.4, -30.2, 1], [-1, -30.4], [-6.6, -30.2, 1], [-6, -14]], ROBE, 3, { planes: [[2, [[-7, 3], [-3.6, 3], [-4.4, -8], [-3.2, -18], [-4, -30], [-9, -30]]], [1, [[-6, -6], [-5, -6], [-5.2, -30], [-9, -30]]], [4, [[-2.2, 1.6], [0.6, 1.8], [0.2, -7], [-1.6, -17], [-2.4, -9]]], [2, [[1.2, -9], [1.8, -9], [2.2, -30], [-0.8, -30], [0.6, -18]]], [1, [[1.2, -16], [1.6, -16], [1.6, -30], [0.2, -30]]]], top: 0, front: 0, under: 0 });
    ashen(L, g.hip[0], R(g.hip[1]) + 6);
    // the cord, down the front from the clasp to its tassel
    { cord(L, sk, [[3.4, 0], [4, -8], [4.6, -15.6]], 4); tassel(L, sk(4.6, -15.6)); }
  }, DARK);
  lay(st, (L) => { shape(L, m, [[-4.8, 13], [0, 14.6], [5, 13], [6.4 + (p.chest || 0), 9], [6 + (p.chest || 0) * 0.8, 5], [5.4, 1, 1], [-5.2, 1, 1], [-5.6, 7]], ROBE, 3, { planes: [[2, [[-8, 15], [-2.4, 15], [-2.6, 0], [-8, 0]]], [4, [[4.2, 13], [7 + (p.chest || 0), 9], [6.6, 0], [4.8, 0], [5, 7]]]] }); cord(L, m, [[3.4, 13], [3.6 + (p.chest || 0) * 0.6, 7], [3.4, 2]], 4); }, DARK);
  lay(st, (L) => { shape(L, m, [[-6.6, 3.2, 1], [6, 2.6, 1], [6.2, -0.2, 1], [-6.6, 0.4, 1]], BELT, 2, { sharp: 1, top: 1, under: -1 }); const b = m(3.6, 1.3), x = R(b[0]) - 2, y = R(b[1]) - 2; L.rect(x, y, 4, 4, ASH[4]); L.hline(x, x + 3, y, ASH[5]); L.hline(x, x + 3, y + 3, ASH[2]); L.rect(x + 1, y + 1, 2, 2, BELT[1]); }, DARK);
  if (p.co) cape();
  if (p.farOver) far();
  const near = () => { lay(st, (L) => sleeve(L, aN, ROBE, 3, SL), DARK); if (p.coal) lay(st, (L) => coal(L, add(aN.wr, [2, -4]), j), DARK); lay(st, (L) => stamp(L, HAND[p.nh], aN.wr), DARK); };
  if (!p.up) near();
  // the cape's neck: it goes over the near shoulder, gathered up under the claw
  lay(st, (L) => shape(L, m, [[-3.6, 15.6], [0, 16.8], [4, 16], [6.4, 12.8], [6.8, 10, 1], [3.6, 10.4], [0, 8], [-3.6, 5.6], [-8.2, 4.8, 1], [-8.2, 8.4], [-6.8, 12.4]], ROBE, 3, { planes: [[4, [[-4, 16], [2, 17], [6, 13.4], [3, 12.6], [-2, 13], [-6.4, 11.6]]], [2, [[-8.6, 7], [-4, 7.6], [0, 9.6], [4, 11.6], [7, 10.4], [4, 9.6], [-4, 4]]]], top: 1, back: -1, under: -1 }), DARK);
  if (p.hq) face(st, HEAD.laid, g.nk, DARK); else face(st, HEAD[p.head], g.nk, DARK);
  if (p.up) near();
  lay(st, (L) => stamp(L, CLAW, m(-3.4 + tw, 12.2)), DARK);
  // ---- fire: on his palm, between his hands, on the floor, on his cloak, out of the dark of the hood
  if (p.wick) { const q = add(aF.wr, [3, -4]); lay(st, (L) => stamp(L, WICK[j & 1], q)); wicks.push(W(q)); }
  if (p.coal) wicks.push(W(add(aN.wr, [2, -5])));
  if (p.blaze) { const [x, y, h, w, b] = p.blaze; lay(st, (L) => flame(L, P([x, -y]), h, w, b), DARK); wicks.push([x, -y - 3]); }
  if (p.hem) lay(st, (L) => { const q = cp(-9, 34); fires(L, [[q[0], Math.min(oy, q[1] + 1), p.hem, p.hem > 5 ? 2.8 : 1.8, -1.4]]); }, DARK);
  if (p.licks) { lay(st, (L) => fires(L, p.licks.map(([x, h, w, b, y = 0]) => [...F0(x, y), h, w, b])), DARK); for (const [x, , , , y = 0] of p.licks.slice(0, 1)) wicks.push([x, -y - 3]); }
  if (p.run) { run(0); for (const [x, y] of { 2: [[-20, -54], [-6, -46], [3, -44]], 3: [[-13, -46], [-7, -44], [12, -44]], 4: [[-12, -33], [-6, -32], [1, -34]], 5: [[-16, -21], [-3, -21], [5, -20]], 6: [[-20, -11], [-1, -6], [-9, -47]] }[p.run]) wicks.push([x + hx, y]); }
  if (p.kneel) { lay(st, (L) => stamp(L, FAR[p.fh], aF.wr), DARK); lay(st, (L) => stamp(L, HAND[p.nh], aN.wr), DARK); }
  // drawn out of his palms into the dark of the hood
  if (p.draw) { const q = add(aF.wr, [0, -3]); lay(st, (L) => fires(L, [[q[0] + 2, q[1], p.draw + 2, 2.4, -3], [q[0] - 2, q[1] + 1, p.draw + 1, 2, -3]]), DARK); wicks.push(W(add(q, [0, -3]))); }
  if (p.sheet) {
    const mouth = add(R2(g.nk), [8, -0.6]), [len, k, x0 = 38, jet = 1] = p.sheet, a = W(mouth);
    // out of the dark of the hood one straight stream of dark fire, 3 px deep there and 6 at the floor, its upper edge torn; it has no
    // heart till the sheet takes light at x0. Half out, it ends in two ragged points with a lick loose ahead of them
    lay(st, (L) => { const X1 = x0 + 2, y0 = -a[1], N = X1 - a[0], TEAR = [0, 0, 1, 2, 1, 0, 0, 1, 0, 2, 3, 1, 0], n = Math.round(N * jet), mid = (i) => lerp(y0, 3, i / N), dp = (i) => lerp(3, 6, i / N), px = (x, y, w, h, c) => L.rect(R(ox + x), R(oy - y - h), w, h, FIRE[c]);
      for (let i = 0; i <= n; i++) { const h = R(dp(i)), y = Math.max(0, R(mid(i) - h / 2)), t = i < 2 ? 0 : Math.min(TEAR[(i + j * 4) % 13], 1 + R(2 * i / N)); px(a[0] + i, y, 1, h + t, 1); if ((i + j * 2) % 6 < 4) px(a[0] + i, y + 1, 1, h > 4 ? 2 : 1, 2); }
      if (jet < 1) { const x = a[0] + n + 1, y = mid(n), d = (y0 - 3) / N; for (let i = 0; i < 5; i++) px(x + i, y + 2 - i * d * 0.5, 1, i < 3 ? 2 : 1, 1); for (let i = 0; i < 6; i++) px(x + i, y - 2 - i * d, 1, i < 3 ? 2 : 1, i < 3 ? 2 : 1); px(x + 9, y - 9 * d - 1, 3, 1, 2); px(x + 10, y - 9 * d - 2, 2, 1, 1); } }, DARK);
    lay(st, (L) => {
      if (len) { const list = [], H = [11, 15, 10, 14, 12, 15, 9, 13]; for (let x = x0 + 6, i = 0; x < x0 + len - 4; x += 9, i++) { const e = (x - x0) / len; list.push([...F0(x, 0), H[(i + j * 3) % 8] * k * (e > 0.86 ? 0.7 : 1), 6, 4]); } list.push([...F0(x0 + len - 6.4, 0), 8 * k, 4.6, 1.6]); fires(L, list); if (k > 0.7) { L.rect(ox + x0 + 2, oy - 2, len - 8, 2, FIRE[2]); L.rect(ox + x0 + 4, oy - 1, R(len * 0.6), 1, FIRE[3]); } }
    }, DARK);
    wicks.push([len ? x0 + 6 : a[0] + 6, len ? -4 : a[1]]);
  }
  for (const q of p.fl || []) wicks.push(q);
  const GL = new Set([...FIRE.slice(1)]);
  const tip = p.blaze ? [p.blaze[0], -p.blaze[1] - p.blaze[2] * 0.6] : p.coal ? W(add(aN.wr, [2, -10])) : W(add(aF.wr, [3, -8]));
  return { ...finish(st, { foot: 60, body: [-K.w, -K.h, 2 * K.w, K.h], keep: (c) => GL.has(c), tip, anch: { cowl: W(add(g.nk, [-5, 1])), scapF: W(m(5.4, 0)), scapB: W(flat ? F0(hx - 34, 2) : cp(-7.6, 34)), rope: W(m(4, 0.4)) }, air: p.dust || p.smoke || p.fall ? (L) => { if (p.fall) { const [x0, y0, x1, y1, b] = p.fall; lick(L, [ox + x1, oy - y1], [ox + x0, oy - y0], b, 2, 2); } for (const [x, y, h] of p.smoke || []) wisp(L, ox + hx + x, oy - y, h, x & 3); for (const [x, r] of p.dust || []) puff(L, [ox + x, oy], r, DUST); } : 0 }), fl: wicks.map(([x, y]) => [R(x), R(y)]) };
}
const R2 = (q) => [R(q[0]), R(q[1])];
// ---------------------------------------------------------------- every clip, key by key
const spring = sprung(rig, IDLE, { cape: [-17, -15, -13, -11] }), k = (dur, p) => ({ dur, p }), EIGHT = [0, 1, 2, 3, 4, 5, 6, 7], WK = [2, 1, 0, -1, -2, -1.5, 0.1, 1.6];
// both hands over his head and the fire gathering between them; down on his heels with both palms on the floor; a coal held back
// over his head, the other hand out at his man; down on one knee with his chest filled and his hands before the hood; both arms
// out and his cape alight; on his back
const LIFT = { hip: [-1, 31.8], lean: -3, curl: 2, head: 'up', an: [-12, 64], nh: 'up', bn: -1, af: [17, 63.4], fh: 'thumb', bf: 1, up: 1, bare: 0.62, fn: [6, 0, 0], ff: [-5, 0, 0], ca: 4, wick: 0 };
const SLAP = { hip: [-1, 15.4], lean: 42, curl: 14, tw: 2, head: 'down', hx: 0.4, hy: 2.4, an: [15, 2.6], nh: 'flat', bn: 1, af: [20, 3], fh: 'flat', bf: 1, fn: [-14, 0, 70], ff: [-10, 0, 70], kneel: 1, co: 1, cape: [-82, -65, -47, -6], wick: 0 };
const HURL = { hip: [-2.8, 31.4], lean: -9, curl: 2, head: 'level', an: [-15, 57], nh: 'cup', bn: -1, af: [23, 44], fh: 'thumb', fn: [6.4, 0, 0], ff: [-6.4, 0, 0], ca: 6, wick: 0, coal: 1 };
const FILL = { hip: [-5, 17], lean: -13, curl: -6, head: 'up', hy: -2.6, hx: 0.6, an: [8, 30.2], nh: 'cup', bn: 1, af: [11.4, 31.6], fh: 'cup', fn: [11, 0, 0], ff: [-18, 0, 70], knee: 1, wick: 0 };
const BLOW = { hip: [-6, 16], lean: 72, curl: 14, head: 'down', hx: 1.6, hy: 2.4, an: [14, 3], nh: 'flat', bn: 1, af: [20, 3.4], bf: 1, fh: 'flat', fn: [6, 0, 0], ff: [-18, 0, 70], co: 1, cape: [-86, -87, -62, -6], wick: 0 };
const FLAME = { hip: [-1, 32], lean: -3, curl: 1, head: 'level', an: [-20, 53], nh: 'up', bn: -1, af: [23, 52], fh: 'thumb', bf: 1, bare: 0.3, fn: [7, 0, 0], ff: [-6, 0, 0], ca: -6, wick: 1 };
const BOW = { hip: [-2.6, 26.6], lean: 24, curl: 20, head: 'spent', an: [6, 13], nh: 'rest', af: [13, 14], fh: 'rest', fn: [5.6, 0, 0], ff: [-6.4, 0, 6], wick: 0 };
const DEAD = { lean: -88, curl: 0, head: 'out', hq: 3, sa: -86, bn: 1, bf: 1, lie: 1, nh: 'rest', fh: 'rest', hx: -1.4, cape: [0, 0, 0, 0], fn: [12.6, 0, 0], ff: [21, 0, -74], wick: 0 };
export const clips = {
  idle: { loop: 1, keys: spring(EIGHT.map((j) => { const b = [0, 0.3, 0.7, 1, 1, 0.6, 0.2, 0][j]; return k(7, { hip: [0, 32.6 - b * 0.7], curl: 5 + b * 1.6, tw: b * 0.4, hy: [0, 0, -0.3, -0.6, -0.6, -0.2, 0.1, 0][j], an: [b * 0.5, 26.4 - b * 0.6], af: [18.4 + b * 0.3, 38.6 + [0, 0.2, 0.6, 1, 1.2, 0.8, 0.3, 0][j]] }); }), true) },
  walk: { loop: 1, keys: spring(EIGHT.map((j) => { const c = WK[j] / 2; return k(5, { ...walkKey(j, 3, 0.8, -0.6, 0.85), hip: [0, 32.4 + [-0.8, 0, 0.7, 0.4, -0.8, 0, 0.7, 0.4][j]], lean: 5, curl: 6, tw: -c * 1.2, hx: [0.4, 0.2, -0.3, 0, 0.4, 0.2, -0.3, 0][j], hy: [0, -0.8, -0.4, 0, 0, -0.8, -0.4, 0][j], an: [1 - c * 4.4, 26.6 + Math.abs(c) * 0.8], af: [18.6 + c * 1.6, 38 + Math.abs(c) * 0.6] }); }), true, { ca: -12 }) },
  cast: { ev: { 6: 'crawl' }, keys: spring([
    k(3, { hip: [-0.4, 32], lean: 4, an: [10, 33], nh: 'cup', af: [16, 37] }), k(3, { hip: [-0.8, 32], lean: -1, curl: 3, an: [-11, 44], nh: 'up', bn: -1, af: [21, 46], fh: 'thumb', wick: 1, fn: [5.6, 1, -6] }),
    k(4, { ...LIFT, an: [-13.4, 60], af: [18.4, 60], blaze: [2.4, 65, 9, 3.6, 1] }), k(9, { ...LIFT, blaze: [2.4, 64.6, 15, 5.4, 1.6] }), k(9, { ...LIFT, hip: [-1.4, 31.2], lean: -5, an: [-11.4, 64], af: [16, 63.4], blaze: [2, 64.6, 19, 6.4, -2] }),
    k(3, { hip: [1.6, 24.6], lean: 22, curl: 12, head: 'level', an: [23, 53], nh: 'up', bn: 1, af: [30, 49], fh: 'thumb', fn: [8, 0, 0], ff: [-11, 0, 34], wick: 0, blaze: [27.4, 54, 14, 5, -4] }),
    k(3, { ...SLAP, licks: [[31, 14, 5, 4], [25, 9, 3.4, -2], [38, 8, 3.4, 3]], dust: [[8, 2.6]] }), k(3, { ...SLAP, hip: [-1, 14.8], licks: [[33, 9, 3.6, 3], [27, 5, 2.4, 1]] }), k(4, { ...SLAP, hip: [-1, 15], head: 'spent', hy: 1.6, licks: [[29, 5, 2.2, 1]] }),
    k(4, { hip: [-3, 18.4], lean: 30, curl: 16, head: 'down', an: [11, 13], nh: 'rest', af: [17, 12], fh: 'rest', fn: [7, 0, 0], ff: [-17, 0, 60], knee: 1, co: 1, cape: [-66, -53, -38, -6], licks: [[27, 3.4, 2, 1]], wick: 0 }), k(4, { hip: [-2, 27], lean: 13, curl: 10, an: [5, 22], af: [17, 29], fh: 'cup', fn: [7, 0, 0], ff: [-9, 0, 24], wick: 1 }), k(4, { hip: [-0.4, 31.8], lean: 4, curl: 6, an: [1, 26], af: [18, 36.4], fn: [5.4, 0, 0], ff: [-4.4, 0, 0] }),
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
    k(3, { hip: [-1, 27.4], lean: 12, curl: 9, head: 'down', an: [9, 27], nh: 'cup', af: [16, 30], fn: [6, 0, 0], ff: [-8, 0, 20] }), k(3, { hip: [-3.6, 19.4], lean: 12, curl: 12, head: 'down', an: [8, 23], nh: 'cup', af: [13, 25], fn: [8, 0, 0], ff: [-16, 0, 56], knee: 1, dust: [[-22, 2.6]] }),
    k(4, { ...FILL, hip: [-4.6, 17.6], lean: -2, curl: 0, head: 'level', hy: -1, an: [7, 28], af: [11, 30], wick: 1 }), k(9, { ...FILL, draw: 2 }), k(10, { ...FILL, hip: [-5.4, 17.4], lean: -17, curl: -7, chest: 2, head: 'hot', an: [6, 30.6], af: [9.4, 32], draw: 3 }),
    k(3, { ...BLOW, hip: [-5, 17.4], lean: 52, curl: 12, cape: [-79, -63, -46, -6], an: [13, 5], af: [19, 6], sheet: [0, 1, 38, 0.5] }), k(3, { ...BLOW, sheet: [70, 1] }), k(4, { ...BLOW, hip: [-5.6, 15.6], lean: 74, sheet: [106, 1] }), k(4, { ...BLOW, hip: [-5.6, 15.6], lean: 74, curl: 15, sheet: [106, 0.78] }),
    k(4, { ...BLOW, hip: [-6, 16.2], lean: 66, curl: 18, cape: [-86, -80, -58, -6], licks: [[66, 8, 4, 3], [52, 5, 3, 1], [84, 6, 3, 2], [100, 4, 2.4, 1]] }), k(5, { ...BLOW, hip: [-5.4, 17], lean: 46, curl: 22, cape: [-82, -65, -47, -6], head: 'spent', hx: 0, hy: 0, an: [9, 7], nh: 'rest', af: [14, 9], fh: 'rest', licks: [[66, 4, 2.4, 1]] }),
    k(5, { hip: [-2.8, 21.6], lean: 20, curl: 14, head: 'down', an: [7, 18], af: [16, 22], fh: 'cup', fn: [8, 0, 0], ff: [-14, 0, 48], knee: 1 }), k(4, { hip: [-1.2, 28.4], lean: 10, curl: 9, an: [3, 23], af: [17.4, 32], fn: [6.6, 0, 0], ff: [-6.6, 0, 12] }), k(4, { hip: [-0.2, 32], lean: 3, an: [0.6, 26], af: [18.2, 37], fn: [5, 0, 0], ff: [-4, 0, 0] }),
  ]) },
  mantle: { keys: spring([
    k(3, { hip: [-0.6, 31.4], lean: 7, curl: 10, head: 'down', an: [-5, 27], af: [18, 32], fn: [5.4, 0, 0], ff: [-4.6, 0, 0] }), k(4, { ...FLAME, hip: [-0.8, 32], lean: 0, an: [-17, 40], af: [22.4, 43], fn: [6.4, 1, -6] }),
    k(5, { ...FLAME, run: 2 }), k(6, { ...FLAME, cape: [-18, -18, -19, -18], run: 3 }), k(6, { ...FLAME, hip: [-1, 31.7], an: [-20.3, 53.3], cape: [-18, -19, -21, -21], run: 4 }), k(6, { ...FLAME, hip: [-1, 31.5], an: [-20.4, 53.4], cape: [-18, -19, -22, -23], run: 5 }), k(6, { ...FLAME, hip: [-1, 31.8], an: [-20.2, 53.2], cape: [-18, -18, -20, -20], run: 6 }),
    k(8, { hip: [-1.8, 29.8], lean: 9, curl: 12, head: 'down', an: [-16, 29], bn: -1, nh: 'rest', af: [20, 29], fh: 'rest', fn: [6, 0, 0], ff: [-6, 0, 0], wick: 0, licks: [[-19, 8, 3.2, -3], [-9, 6, 2.6, -2], [10, 7, 3, -2]], smoke: [[-14, 27, 14], [-6, 49, 15]] }),
    k(10, { ...BOW, smoke: [[-12, 30, 17], [-3, 44, 18], [14, 20, 12]] }), k(8, { hip: [-1.4, 30], lean: 13, curl: 11, head: 'down', an: [3, 22], af: [17, 30], fn: [5.4, 0, 0], ff: [-5, 0, 0], smoke: [[-11, 40, 15], [-3, 53, 12]] }),
  ]) },
  hurt: { keys: spring([
    k(3, { hip: [-3, 32], lean: -12, curl: -4, tw: -2, head: 'wince', an: [9, 38], nh: 'up', af: [18, 45], fh: 'thumb', wick: 1, fn: [5.4, 3, -16], ff: [-7, 0, 0], ca: -4 }), k(4, { hip: [-5, 30.6], lean: -19, curl: -6, head: 'wince', an: [8, 42], nh: 'up', af: [14, 50], fh: 'thumb', fn: [3, 5, -24], ff: [-10, 0, 0] }),
    k(5, { hip: [-4.4, 28], lean: 12, curl: 16, head: 'down', an: [9, 31], nh: 'hold', af: [15, 28], fh: 'cup', fn: [3.6, 0, 0], ff: [-10, 0, 4] }), k(5, { hip: [-1.8, 30.6], lean: 9, curl: 11, head: 'down', an: [5, 27], af: [17, 33], fn: [4.6, 0, 0], ff: [-6, 0, 0] }),
  ]) },
  // struck through: the fire falls out of his hand on to his own cloak; he sits down backwards and is laid at his length on it, a
  // knee up, the dark of the hood shut, and it burns out on him
  death: { keys: spring([
    k(4, { hip: [-3, 32], lean: -13, curl: -4, tw: -2, head: 'wince', an: [9, 38], nh: 'up', af: [18, 44], fh: 'thumb', fn: [5.4, 2, -12], ff: [-7, 0, 0] }), k(4, { hip: [-4, 29.4], lean: 10, curl: 16, head: 'down', an: [9, 32], nh: 'hold', af: [18, 33], fh: 'cup', fn: [5, 0, 0], ff: [-8, 0, 4] }),
    k(4, { hip: [-5, 23.4], lean: 16, curl: 20, head: 'spent', an: [8, 24], nh: 'hold', af: [16, 18], fh: 'rest', wick: 0, fn: [6, 0, 0], ff: [-9, 0, 20], licks: [[24, 7, 3, -1]], hem: 4 }),
    k(5, { hip: [-8, 17.4], lean: 0, curl: 14, head: 'spent', an: [4, 20], nh: 'hold', af: [13, 16], fh: 'rest', wick: 0, fn: [8, 0, 0], ff: [-4, 0, 20], licks: [[25, 5, 2.6, 1]], hem: 7, fl: [[-9, -14], [2, -20], [-22, -6]] }),
    k(5, { hip: [-10, 11.6], lean: -34, curl: 2, head: 'wince', wick: 0, af: [-2, 28], fh: 'up', an: [-24, 6], bn: -1, nh: 'rest', fn: [9, 0, 0], ff: [4, 2, -20], sa: -30, cape: [-14, -22, -62, -90], licks: [[-36, 17, 5, -2], [-29, 11, 4, 2], [25, 3, 2.2, 0]], fl: [[-9, -12], [2, -16], [-26, -3]] }),
    k(5, { ...DEAD, hip: [-12, 8.2], lean: -62, sa: -72, an: [-6, 16], af: [-12, 26], fh: 'up', fn: [11, 0, 0], ff: [16, 3, -40], spread: 0.7, licks: [[-41, 13, 4.4, 2], [-34, 9, 3.4, -1]], fl: [[-26, -3], [-6, -10], [4, -12]] }),
    k(5, { ...DEAD, hip: [-12, 7.4], an: [-6, 13], af: [-14, 18], fh: 'up', spread: 0.9, licks: [[-45, 10, 4, -2], [-39, 6, 2.8, 1]], dust: [[-54, 3.4]], fl: [[-38, -4], [2, -12]] }), k(6, { ...DEAD, hip: [-12, 8.6], lean: -87, an: [-6, 12.4], af: [-20, 14.6], licks: [[-45, 6, 3, 1]], fl: [[-40, -3]] }),
    k(7, { ...DEAD, hip: [-12, 7.9], an: [-6, 11.4], af: [-20, 13.8], smoke: [[-30, 8, 15], [-22, 11, 10]] }), k(17, { ...DEAD, hip: [-12, 7.6], an: [-6, 11], af: [-20, 13.4] }),
  ]) },
  jump: { keys: spring([
    k(6, { hip: [-0.6, 26], lean: 17, curl: 11, head: 'down', an: [2, 20], af: [17, 28], fn: [6, 0, 0], ff: [-6, 0, 12] }), k(8, { hip: [0, 34.4], lean: 2, curl: 2, head: 'up', an: [-6, 26], bn: -1, af: [18, 45], fn: [5, 6, 12], ff: [-5, 3, 38], ca: 8 }), k(8, { hip: [0, 33.6], lean: 3, curl: 5, an: [-15, 42], bn: -1, nh: 'up', af: [20, 42], fn: [7, 4, -10], ff: [-4, 8, 18], ca: -28 }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [-1, 24], lean: 24, curl: 14, head: 'down', an: [6, 15], af: [17, 24], fn: [8, 0, 0], ff: [-8, 0, 12], ca: -24, dust: [[-15, 3], [16, 3]] }), k(6, { hip: [-0.4, 30], lean: 9, curl: 9, an: [2, 23.4], af: [17.6, 34], fn: [6, 0, 0], ff: [-5, 0, 0], ca: -6 }),
  ]) },
};
export const POSES = { IDLE: {}, TELL: { ...LIFT, blaze: [2.4, 64.6, 16, 5.6, 1.6] }, SLAP: { ...SLAP, licks: [[31, 14, 5, 4], [25, 9, 3.4, -2], [38, 8, 3.4, 3]] }, HURL, FILL: { ...FILL, draw: 3 }, FLAME: { ...FLAME, run: 3 }, BOW, DEAD: { ...DEAD, hip: [-12, 7.6], an: [-6, 11], af: [-20, 13.4] } };
