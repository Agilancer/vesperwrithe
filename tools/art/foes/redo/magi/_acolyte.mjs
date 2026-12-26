// The Blood Acolyte's figure: the neat cold cultist of the old atlas, drawn again. A crimson hood with a small point over a
// steel-blue coif, a lean face with a close dark beard; a blue-grey mantle clasped at the shoulder by a crimson rosette with a
// gold eye; a crimson robe laced in black down the front, hemmed in linen; a brown belt with a pale clasp; dark gloves, brown
// boots, one narrow crimson cape down his back; a slim silver dagger. His blood is clean: drops, a ball of it, a thin ring.
//   rig(p, P)  the joints of a pose; paint(st, f, pose) one key; clips: every key of every clip, his cape and skirts on springs
// Built on the robbers' body (../rogues/_men.mjs), as the Fire Adept is (_firepriest.mjs). The light is upper front.
import { lay, face, bodyOf, shape, tube, leg, legOf, armTo, finish, stamp, mk, key, down, add, sub, dir, clamp, lerp, R, Img, INK, PAL, at, quarter, walkKey, puff } from '../rogues/_men.mjs';
import { whip } from '../servants/_springs.mjs';
const { PHOBOS: PH, HERO, ARMS } = PAL;
export const K = { w: 8, h: 54 }, B = { TH: 14.4, SH: 12.8, UA: 9.6, FA: 9.4 };
export const BLOOD = PH.blood, ROBE = PH.blood, CAPE = ARMS.crimson, MANTLE = PH.plate, LINEN = PH.bone, GLOVE = PH.plate, BELT = PH.leather, BOOT = PH.leather, STEEL = HERO.steel, GILT = HERO.gold;
const HP = { k: INK, ...key({ abcdef: [PH.blood, 0] }), ...key({ 12345: [PH.plate, 1] }), ...key({ stuvw: [HERO.skin, 0] }), h: HERO.hair[0], H: HERO.hair[1], i: HERO.hair[2], o: HERO.stubble[0], O: HERO.stubble[1], W: HERO.shirt[3] };
export const HEAD = {
  level: mk(`
    ....e..............
    ...cde.............
    ...bcdee...........
    ....ccdeeeee.......
    ...bccdddeeeef.....
    ..bbccdddde3445....
    ..bbcccdde234455...
    .abbccdde2334445...
    .abbccdde23sttt....
    .abbccdde23kkkkk...
    .abbcccde23ttWku...
    .abbcccde234uuvv...
    .abbbccde234uuuvw..
    ..abbccdde23tuuvv..
    ..abbbccde2ohstu...
    ..aabbccdde2hHtst..
    ...aabbccdee2hHHs..
    ....aabbccdde2hHH..
    .....aabbbccdd3h...`, HP, [7, 18]),
  up: mk(`
    ..ee...............
    .cdee..............
    .bcdeeeee..........
    ..bcdddeeeef.......
    .bbccddddde345.....
    .bbcccddde23445....
    abbbccdde2344sst...
    abbcccdde233kkkk...
    abbcccdde23ttWkuv..
    abbbccdde234tuuvv..
    abbbcccdde23uuuvvw.
    .abbbccdde23tuuvv..
    .abbbccdde2ohsttu..
    .aabbbccdde2hHHst..
    ..aabbccddee2hHHs..
    ...aabbbccdde23hH..
    ....aabbbccddd.....
    .....aabbbccd......`, HP, [8, 17]),
  // the same hood, tipped: its point goes to the back of the crown, the coif still two px about the face, the beard at his breast
  down: mk(`
    ......ee.............
    .....cde.............
    .....bcdeee..........
    ....bbccdeeee........
    ....abbccddeeef......
    ...abbccdddde344.....
    ...abbccddde23445....
    ...abbbccdde233445...
    ...abbbccdde23444....
    ...abbbccdde23stt....
    ...abbbccdde2kkkkk...
    ...aabbccdde23tWku...
    ...aabbbccde234uuv...
    ...aabbbccdde23uuuvw.
    ....aabbbccd2otuuvv..
    ....aabbbccde2hstu...
    .....aabbbccd2hHtst..
    .....aaabbbcc2hHHs...
    ......aaabbbc.hHHh...
    ........aabbb..hh....`, HP, [7, 18]),
};
// the same heads with the eyes shut
const shut = (h) => { const img = Img.from(h.img); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (img.get(x, y) === HERO.shirt[3]) { img.px(x, y, HERO.skin[0]); if (img.get(x + 1, y) === INK) img.px(x + 1, y, HERO.skin[0]); } return { img, piv: h.piv }; };
HEAD.wince = shut(HEAD.up); HEAD.spent = shut(HEAD.down); HEAD.out = shut(HEAD.level);
// ---- hands, gloved: a fist, a palm held up
const GP = { k: INK, ...key({ 12345: [GLOVE, 0] }) };
const HAND = {
  fist: mk(`
    .4554.
    345453
    345453
    234342
    .1221.`, GP, [2, 2]),
  palm: mk(`
    .......5
    45...455
    .4555555
    .2344443
    ..12233.`, GP, [2, 3]),
  halt: mk(`
    ..5.5..
    5.5.5.5
    5.5.5.5
    4545454
    3455554
    2344443
    .23443.
    ..222..`, GP, [2, 6]),
  open: mk(`
    ....5.5.
    .5..5.55
    .55.4545
    ..454554
    .3455455
    .234443.
    ..222...`, GP, [2, 5]),
  limp: mk(`
    .3454..
    345555.
    2344454
    .233.45
    ..22..4`, GP, [1, 1]),
};
const deep = (h) => { const img = Img.from(h.img); for (let i = 0; i < img.d.length; i++) { const t = GLOVE.indexOf(img.d[i]); if (t > 0) img.d[i] = GLOVE[t - 1]; } return { img, piv: h.piv }; }, FARHAND = Object.fromEntries(Object.entries(HAND).map(([n, h]) => [n, deep(h)]));
export const ROSE = mk(`
    ..ee..ee..
    .eeebbeed.
    eeddbbdddd
    eddccccddd
    .bbcYycbb.
    .bbcyOcbb.
    dddccccddc
    ddddbbddcc
    .dddbbdcc.
    ..dd..cc..`, { ...HP, Y: GILT[3], y: GILT[2], O: GILT[1] }, [4, 5]);
const LEG = { cloth: PH.black, ci: 2, thigh: [[0, 3.6, 3.6], [1, 3, 3]], calf: [[0, 3, 3], [1, 2.4, 2.4]], boot: BOOT, bi: 3, top: 0.2, shaft: [[0, 3.1, 2.9], [1, 2.6, 2.5]], cuff: 2, cuffW: 0.5 };
export const IDLE = { hip: [0, 29.4], lean: 1, curl: 3, head: 'level', an: [10.8, 27], nh: 'fist', kn: 27, af: [15.6, 35.4], fh: 'limp', fn: [5.2, 0, 0], ff: [-3.8, 0, 0], sa: 0, cape: [0, 0, 0, 0], sw: 0, tw: 0 };
export function rig(p, P = (q) => q) {
  const m = bodyOf(P, p), hip = P([p.hip[0], -p.hip[1]]), SN = m(-2.6 + p.tw, 11.8), SF = m(5 - p.tw * 0.8, 12.2), H = hip, r = (p.sa * Math.PI) / 180, ca = Math.cos(r), sa = Math.sin(r), fy = H[1] + p.hip[1];
  const aN = armTo(SN, P([p.an[0], -p.an[1]]), B, p.bn ?? 1), aF = armTo(SF, P([p.af[0], -p.af[1]]), p.reach ? { UA: B.UA * p.reach, FA: B.FA * p.reach } : B, p.bf ?? 1), nk = m(0.6 + p.tw * 0.3 + (p.hx || 0), 14.6 + (p.hy || 0));
  const lN = legOf(P, hip, 0.8, p.fn, B), lF = legOf(P, hip, -0.8, p.ff, B), top = m(0, 12.6);
  const kf = p.sa ? 0 : Math.max(0, Math.max(lN.kn[0], lF.kn[0]) + 3.6 - H[0] - 9), ft = p.sa ? 0 : Math.max(0, Math.max(lN.an[0], lF.an[0]) + 2.4 - H[0] - 10), kb = p.sa ? 0 : Math.max(0, H[0] - Math.min(lN.an[0], lF.an[0]) - 5.4), sw = Math.tan((clamp(p.sw, -28, 28) * Math.PI) / 180), len0 = p.sa ? 1 : clamp((p.hip[1] - 8) / 20.6, 0.4, 1), up = p.sa < -40 ? Math.max(0, H[1] - Math.min(lN.kn[1], lF.kn[1]) - 5) : 0;
  const sk = (x, y) => { const d = clamp(-y / 20); let X = x + (x > 3 ? (d < 0.6 ? lerp(0, kf, d / 0.6) : lerp(kf, Math.max(ft, kf * 0.6), (d - 0.6) / 0.4)) : x < -2 ? -kb * d : 0) + sw * Math.max(0, -y); const Y = y < 0 ? y * len0 : y; if (!p.sa) return [H[0] + X, H[1] - Y];
    X *= 1 - (p.sa > 0 ? 0.32 : X > 0 ? 0.24 : 0.1) * d; if (up && x > 0) X += up * Math.min(1, x / 6) * (d < 0.6 ? d / 0.6 : Math.max(0, 1 - (d - 0.6) / 0.62)); return [H[0] + X * ca + Y * sa, Math.min(H[1] + X * sa - Y * ca, fy - 1)]; };
  // the cape's own space: x forward, y DOWN its length from the shoulders. It hangs in four lengths, each swung by its spring;
  // what lies on his back lies on his back, what meets the floor lies along it, and it is never longer nor shorter for it
  const tilt = m.tilt, bow = p.sa ? 1 : clamp((Math.abs(tilt) - 12) / 16), RD = Math.PI / 180, A = p.cape.map((a) => clamp(a, -300, 10));
  const cp = (x, y) => { if (y <= 0) return m(x, 12.6 - y); const f = lerp(clamp((4 - x) / 12, 0.12, 1), 1, bow); let q = [top[0], top[1]], a = 0;
    for (let s = 0; s < y; s++) { const d = Math.min(1, y - s); a = A[Math.min(3, Math.floor(s / 9))] * f; if (s < 13 && tilt > 6) a = Math.min(a, -tilt + 3); if (q[1] >= fy - 2.4 && Math.abs(a) < 88) a = -90; q = [q[0] + Math.sin(a * RD) * d, q[1] + Math.cos(a * RD) * d]; }
    const k = Math.max(bow, 1 - y / 5), t = (y < 5 ? -tilt * (1 - y / 5) + a * (y / 5) : a) * RD; let n = [Math.cos(t * k), -Math.sin(t * k)]; if (q[1] >= fy - 6 && a < -50) n = [n[0], n[1] * 0.3]; return [q[0] + x * n[0], Math.min(q[1] + x * n[1], fy - 1)]; };   // on the floor it lies flat
  return { m, hip, SN, SF, aN, aF, nk, lN, lF, sk, cp, top };
}
// ---- the dagger: q the fist, a its way (180 up, 90 forward), a slim straight blade with a ridge, short quillons, a round pommel
export function dagger(L, q, a) {
  const u = dir(a), w = [u[1], -u[0]], up = w[1] < 0 || (w[1] === 0 && w[0] > 0) ? 1 : -1;
  for (let y = Math.floor(q[1] - 18); y < q[1] + 18; y++) for (let x = Math.floor(q[0] - 18); x < q[0] + 18; x++) {
    const e = [x + 0.5 - q[0], y + 0.5 - q[1]], s = e[0] * u[0] + e[1] * u[1], t = (e[0] * w[0] + e[1] * w[1]) * up;
    if (s > -3.4 && s <= 2.4 && Math.abs(t) < 1) L.px(x, y, BELT[t > 0 ? 3 : 2]); else if (Math.hypot(s + 4.4, t) < 1.5) L.px(x, y, STEEL[t > 0 ? 3 : 2]);
    else if (s > 2.4 && s < 4.4 && Math.abs(t) < 3) L.px(x, y, STEEL[t > 0.4 ? 3 : 1]);
    else if (s >= 4.4 && s < 16.4 && Math.abs(t) < 1.15 * Math.min(1, (17 - s) / 4)) L.px(x, y, STEEL[t > 0 ? 4 : s < 12 ? 2 : 3]);
  }
}
// ---- his blood gathered: a dark ball lit from above before, and a thin ring about it, broken twice
export function orb(L, q, r) { const disc = (k, dx, dy, c) => { for (let y = Math.floor(q[1] - r - 2); y <= q[1] + r + 2; y++) for (let x = Math.floor(q[0] - r - 2); x <= q[0] + r + 2; x++) if (Math.hypot(x + 0.5 - q[0] - dx * r, y + 0.5 - q[1] - dy * r) <= r * k) L.px(x, y, c); }; disc(1, 0, 0, BLOOD[1]); disc(0.84, 0.12, -0.12, BLOOD[2]); disc(0.6, 0.2, -0.22, BLOOD[3]); disc(0.32, 0.3, -0.34, BLOOD[4]); L.rect(R(q[0] + r * 0.2), R(q[1] - r * 0.6), 2, 1, BLOOD[5]); }
export function ring(L, q, r, turn = 0, gap = [[0, 42], [148, 186], [318, 360]]) { for (let y = Math.floor(q[1] - r - 1); y <= q[1] + r + 1; y++) for (let x = Math.floor(q[0] - r - 1); x <= q[0] + r + 1; x++) { const dx = x + 0.5 - q[0], dy = y + 0.5 - q[1], d = Math.hypot(dx, dy); if (Math.abs(d - r) > 0.55) continue; const a = (((Math.atan2(dx, dy) * 180) / Math.PI + 720 - turn) % 360); if (gap.some(([p, z]) => a > p && a < z)) continue; L.px(x, y, dy < 0 ? BLOOD[4] : BLOOD[3]); } }
export function drop(L, q, n = 3) { const x = R(q[0]), y = R(q[1]); n = Math.max(2, n); L.rect(x, y - n, 1, n, BLOOD[3]); L.rect(x - 1, y, 3, 2, BLOOD[3]); L.px(x + 1, y, BLOOD[4]); L.px(x, y + 2, BLOOD[2]); }

const DUST = [PH.ash[1], PH.ash[2], PH.ash[3]];
export function paint(st, f, pose) {
  const p = { ...IDLE, ...pose }, P = st.P, g = rig(p, P), { m, sk, cp, aN, aF } = g, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], out = p.armOut, flat = p.sa < -40, tw = p.tw;
  // the cape: one length of cloth from under the mantle, narrowing as it falls, its end cut in two uneven tails
  const dead = flat && p.lie, F0 = (a, b) => [ox + a, oy - b], hx0 = p.hip[0], hy0 = p.hip[1], KN = [g.lN.kn[0] - ox, oy - g.lN.kn[1]];
  if (flat) lay(st, (L) => shape(L, F0, [[-50, 0, 1], [-47, 1.6, 1], [-49.4, 2.8, 1], [-44, 3.6], [-30, 4.4], [-12, 4], [-2, 2.8, 1], [-5, 1.4, 1], [1, 0, 1]].map(([x, y, c]) => [hx0 + 10 + (x < -30 ? -30 + (x + 30) * (p.spread ?? 1) : x), y, c]), CAPE, 2, { planes: [[1, [[-50, 1.4], [-30, 1.6], [4, 1.2], [4, -1], [-52, -1]]], [3, [[-46, 3.6], [-40, 3.4], [-40, 2.4], [-46, 2.2]]]].map(([t, l]) => [t, l.map(([x, y]) => [hx0 + 10 + x, y])]), top: 1, under: 0 }), { sep: INK });
  // stopped dead out of the leap, it rides up off his shoulders in one low arch behind the neck, rolls over and droops, its dark side showing
  else if (p.over) {
    lay(st, (L) => shape(L, F0, [[13, 34], [6, 35.4], [-2, 34.6], [-8, 32], [-12.6, 27, 1], [-9.6, 27.4], [-5, 30.2], [1, 31.4], [7, 31], [12, 29.6]], CAPE, 1, { planes: [[1, [[13, 32.6], [6, 32.8], [-2, 32.2], [-8, 29.6], [-13, 26], [-5, 28], [1, 30], [12, 28]]]], top: 0, back: 0, under: 0, front: 0 }), { sep: INK });
    lay(st, (L) => shape(L, F0, [[14.4, 36.4], [10, 40], [5, 42], [-1, 42], [-7.6, 40], [-13.4, 36.4], [-17.6, 32], [-20.8, 26.4, 1], [-16.8, 28.6, 1], [-15, 24.6, 1], [-12.2, 29.4, 1], [-9, 29.8, 1], [-5.6, 32.6], [-1, 34], [4, 34.4], [9, 34], [13, 32.4]], CAPE, 2, { planes: [[3, [[14, 38], [10, 41], [5, 43], [-1, 43], [-8, 41], [-14, 37.4], [-12.6, 35.2], [-7, 38.2], [-1, 40], [5, 40], [9.4, 38], [13, 35.4]]], [1, [[13, 34.4], [8, 37.2], [3, 38.4], [-2, 38], [-7.4, 35.8], [-12.4, 31.4], [-15.4, 26], [-14.4, 25.6], [-11.4, 30.4], [-7, 34.4], [-2, 36.6], [3, 37], [8, 35.8], [13, 33]]]], top: 1, back: 0, under: 0, front: 0 }), { sep: INK });
  }
  else lay(st, (L) => shape(L, cp, [[-1, 1], [-6.4, 1.6], [-8.6, 7], [-9.6, 14], [-11.6, 22], [-14.6, 30], [-17.6, 36.4, 1], [-13, 33.6, 1], [-11.4, 37, 1], [-8, 31.6, 1], [-5, 32], [-3, 20]], CAPE, 2, {
    planes: [[1, [[-9, 2], [-7.4, 2], [-8.8, 12], [-12, 24], [-17, 37], [-20, 37], [-12.6, 21]]], [3, [[-7, 4], [-6, 4], [-8.4, 16], [-11.4, 26], [-14.6, 34.6], [-16, 34.6], [-12.4, 24], [-9, 12]]], [1, [[-4, 6], [-3, 6], [-6.4, 22], [-9, 32], [-11, 32], [-8, 22]]]], top: 0, back: 0, under: 0, front: 0 }));
  const sleeve = (L, a, far) => { const M = far ? down(ROBE, 1) : ROBE; tube(L, a.sh, a.el, [[0, 3.7, 3.6], [0.6, 3.4, 3.4], [1, 3, 3]], M, 3, { cap0: 2, cap1: 2.6, map: ['.....', '.....', '..-..', '.-...', '.....'] }); tube(L, a.el, a.wr, [[0, 3, 2.9], [0.35, 3.1, 3], [1, 2.3, 2.2]], M, 3, { cap0: 2.8, cap1: 0.4, map: ['.-...', '..-..', '.....', '.....', '.....'], mark: far ? ({ s }) => (s > 0.86 ? [ROBE, 1, 0] : 0) : ({ s, k }) => (s > 0.64 ? [GLOVE, 2, s < 0.76 ? (k > 0.2 ? 2 : k > -0.5 ? 1 : 0) : undefined] : 0) }); };
  const farArm = () => lay(st, (L) => { sleeve(L, aF, 1); stamp(L, FARHAND[p.fh], aF.wr); }, { sep: INK });
  if (!p.farOver) farArm();
  lay(st, (L) => leg(L, g.lF, LEG, 1), { sep: INK });
  if (!flat) lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  if (flat) lay(st, (L) => leg(L, g.lN, LEG, 0), { sep: INK });
  // the skirts: the near half in long folds, no two alike, the laced join, the far half turned to the light; a linen hem on both
  if (dead) lay(st, (L) => {
    // on his back, a knee up: the robe goes up the thigh, over the knee in one hard lit fold, and its hem slants from there to the floor
    const [kx, ky] = KN, out0 = [[hx0 - 2, 1, 1], [hx0 - 2, hy0 + 5.6, 1], [hx0 + 4, hy0 + 5], [kx - 3, ky + 1.8], [kx, ky + 3], [kx + 2.6, ky + 1.6, 1], [kx + 4.4, ky - 4], [kx + 6, 0.6, 1], [kx + 2, 0, 1]];
    shape(L, F0, out0, ROBE, 2, { planes: [[3, [[hx0 - 3, hy0 + 6], [hx0 + 4, hy0 + 5.6], [kx, ky + 3.6], [kx + 1, ky - 1], [hx0 + 4, hy0 + 1], [hx0 - 3, hy0 + 2]]], [4, [[hx0 + 2, hy0 + 5.8], [kx - 2, ky + 3], [kx + 2.4, ky + 2], [kx + 0.4, ky + 0.4], [kx - 3, ky], [hx0 + 3, hy0 + 3.6]]], [3, [[kx, ky + 1], [kx + 3, ky], [kx + 8.4, 0], [kx + 4, 0]]], [1, [[hx0 + 3, hy0 - 2.4], [kx - 2, ky - 5], [kx + 0.4, 0], [hx0 + 1, 0]]]], lines: [[1, [[kx - 1.6, ky - 1], [kx + 0.6, ky - 7], [kx + 1.4, 0]]]], top: 1, front: 0, back: 0, under: 0 });
    for (let i = 0; i <= 9; i++) { const t = i / 9, x = R(lerp(hx0 + 3.4, kx - 3.4, t)), y = R(lerp(hy0 + 3, ky - 0.6, t)), q = i % 4; for (const d of [[-1, 1], [0], [-1, 1], [0]][q]) L.px(ox + x, oy - y + d, PH.black[0]); }
    for (let y = 0; y < ky + 1.4; y++) { let e = -1; for (let x = L.w - 1; x > ox + kx; x--) if (L.a(x, oy - 1 - y)) { e = x; break; } if (e >= 0) { L.px(e, oy - 1 - y, LINEN[y < 3 ? 2 : 4]); L.px(e - 1, oy - 1 - y, LINEN[y < 2 ? 1 : 3]); L.px(e - 2, oy - 1 - y, ROBE[1]); } }
  }, { sep: INK });
  if (!dead) lay(st, (L) => {
    shape(L, sk, [[1, 2, 1], [6, 2, 1], [8.4, -20, 1], [1, -20, 1]], ROBE, 2, { sharp: 1, top: 0, under: 0, back: 0 });
    shape(L, sk, [[5.4, 2.4, 1], [6.8, 2, 1], [8.4, -5], [9.6, -12], [10, -20.4, 1], [7.4, -20.6, 1], [6.8, -8]], ROBE, 4, { planes: [[3, [[4, 3], [6, 3], [7.4, -8], [8.2, -14], [8.4, -22], [6, -22]]]], top: 0, front: 1, under: 0, back: -1 });
    shape(L, sk, [[-5.8, 2.4, 1], [2.6, 2.4, 1], [2.8, -8], [3.2, -20.4, 1], [-1, -21], [-5, -20.4], [-9, -20.8, 1], [-7.4, -9]], ROBE, 3, { planes: [[2, [[-7, 3], [-4.8, 3], [-5.2, -5], [-6.2, -12], [-6.4, -22], [-11, -22]]], [1, [[-7.4, -9], [-6.6, -9], [-7.4, -22], [-9.6, -22]]], [4, [[-4, 1.6], [-2.6, 1.6], [-3.4, -7], [-4.2, -13], [-5, -12], [-4.6, -5]]], [2, [[-1.6, -7], [-0.8, -7], [-0.6, -14], [0.6, -22], [-3.4, -22], [-2, -13]]], [1, [[-1.2, -11], [-0.8, -11], [-0.6, -22], [-2, -22]]], [4, [[1.4, 2], [2.8, 2], [3.2, -8], [3.6, -22], [1.8, -22], [1.6, -14], [2, -7]]]], top: 0, front: 0, under: 0 });
    { const a = sk(4.2, 0), b = sk(5.4, -18.4), n = flat ? Math.abs(R(b[0]) - R(a[0])) : Math.floor(b[1]) - Math.floor(a[1]); for (let i = 0; i <= n; i++) { const c = sk(lerp(4.2, 5.4, i / n), lerp(0, -18.4, i / n)), q = i % 5; for (const d of [[-2, 2], [-1, 1], [0], [-1, 1], [-2, 2]][q]) { if (flat) L.px(R(c[0]), R(c[1]) + d, PH.black[0]); else L.px(R(lerp(a[0], b[0], i / n)) + d, Math.floor(a[1]) + i, PH.black[0]); } } }
    // the linen hem: along the foot of the skirts, whichever way they hang
    const hemAt = (x, y, v, nx, ny) => { const c = v < -5 ? 2 : v > 8 ? 5 : v > 3 && v < 7 ? 2 : 4; L.px(x, y, LINEN[Math.max(1, c - 1)]); L.px(x + nx, y + ny, LINEN[c]); L.px(x + 2 * nx, y + 2 * ny, ROBE[1]); };
    if (Math.abs(p.sa) < 40) for (let x = 0; x < L.w; x++) { let b = -1; for (let y = L.h - 1; y > R(g.hip[1]) + 6; y--) if (L.a(x, y)) { b = y; break; } if (b >= 0) hemAt(x, b, x - g.hip[0] + Math.tan((p.sa * Math.PI) / 180) * 18, 0, -1); }
    else { const sg = p.sa < 0 ? 1 : -1; for (let y = 0; y < L.h; y++) { let e = -1; for (let x = sg > 0 ? L.w - 1 : 0; sg > 0 ? x > g.hip[0] + 4 : x < g.hip[0] - 4; x -= sg) if (L.a(x, y)) { e = x; break; } if (e >= 0) hemAt(e, y, (g.hip[1] - y) * sg, -sg, 0); } }
  }, { sep: INK });
  // the breast of the robe, the lacing going up under the mantle
  lay(st, (L) => { shape(L, m, [[-5, 13], [0, 14.6], [5.4, 13], [7, 9], [6.8, 5], [6.2, 1, 1], [-5.6, 1, 1], [-6, 7]], ROBE, 3, { planes: [[2, [[-8, 15], [-2, 15], [-2.4, 0], [-8, 0]]], [4, [[4.6, 13], [7.6, 9], [7, 0], [5, 0], [5.4, 7]]]] }); for (let i = 1.6; i < 6; i += 1) { const q = m(3.4, i), k = Math.floor(i) % 2; for (const d of k ? [-1, 1] : [0]) L.px(R(q[0]) + d, R(q[1]), PH.black[0]); } }, { sep: INK });
  lay(st, (L) => { shape(L, m, [[-5.8, 3, 1], [6.8, 2.6, 1], [7, -0.4, 1], [-5.8, 0, 1]], BELT, 3, { sharp: 1, top: 1, under: -1 }); const b = m(4.2, 1.2), x = R(b[0]) - 2, y = R(b[1]) - 2; L.rect(x, y, 4, 4, LINEN[4]); L.hline(x, x + 3, y, LINEN[5]); L.hline(x, x + 3, y + 3, LINEN[2]); L.rect(x + 1, y + 1, 2, 2, BELT[1]); }, { sep: INK });
  if (p.farOver) farArm();
  const near = () => lay(st, (L) => sleeve(L, aN, 0), { sep: INK });
  if (!out) near();
  // the mantle: blue-grey cloth from the neck over both shoulders, wider at its foot than at its head, creased from the rosette
  // down to a turned hem that hangs in uneven dips
  { const T = (l) => l.map(([x, y, c]) => [x + tw * 0.5, y, c]), Q = (l) => l.map(([t, q]) => [t, T(q)]);
    lay(st, (L) => shape(L, m, T([[-4, 14.8], [-1.6, 16], [3, 15.6], [6.4, 13.2], [8.6, 9.6], [9.8, 5, 1], [7.2, 4.2], [5, 5.4, 1], [2, 3.4], [-0.4, 4.4, 1], ...(out ? [[-3, 5.6], [-5.4, 6.4, 1], [-8, 4.4], [-10.2, 5.2, 1], [-9.6, 8]] : [[-3, 1.6], [-5.4, 2.6, 1], [-8, 0.6], [-10.6, 1.4, 1], [-9.8, 6]]), [-7.4, 11.4]]), MANTLE, 2, {
      planes: Q([[3, [[-4, 15], [2, 16], [6, 13], [3, 9], [-1, 10], [-3, 11.6], [-6.4, 11.6]]], [3, [[-6.4, 12], [-4.6, 12], [-5.8, 7], [-6.4, 1], [-8.4, 0.6], [-7.6, 7]]], [4, [[-5.6, 12.6], [-4.8, 12.6], [-6.4, 7], [-7, 2], [-7.8, 2], [-7, 7.6]]], [1, [[-3.6, 9.6], [-3, 9.6], [-3.4, 5], [-3.4, 1], [-5, 1.6], [-4.6, 6]]], [3, [[-1.6, 8.6], [-0.8, 8.6], [-0.4, 3], [-2.4, 2.4], [-2.2, 6]]], [1, [[1.6, 6.8], [2.4, 6.8], [3.4, 3], [1.4, 3]]], [4, [[6, 12.6], [9, 9.6], [10.4, 4], [8.4, 4], [7.6, 8.6]]], [4, [[-3.6, 14.4], [0, 15.4], [2, 14.4], [-2, 13]]]]),
      lines: out ? [] : Q([[4, [[-10.4, 1.6], [-8, 0.9], [-5.4, 2.8], [-3, 1.8], [-0.4, 4.6], [2, 3.7], [5, 5.6], [7.2, 4.5], [9.4, 5.2]]], [1, [[-10, 2.8], [-8, 2], [-5.4, 3.9], [-3, 3], [-0.4, 5.7], [2, 4.8], [5, 6.7], [7.2, 5.6], [9.4, 6.4]]]]), top: 1, back: -1, under: 0 }), { sep: INK }); }
  if (out) { near(); if (!flat) lay(st, (L) => { const v = sub(aN.el, aN.sh), n = Math.hypot(...v) || 1, u = [v[0] / n, v[1] / n]; tube(L, add(aN.sh, u, -2.4), add(aN.sh, u, 4), [[0, 4, 4.2], [1, 4.7, 4.5]], MANTLE, 2, { cap0: 3, cap1: 0.6, mark: ({ p: q, n: N, k, v }) => (q < 2.4 && k < 0 ? [MANTLE, 3, 0] : 0) || (q > N - 0.6 ? [MANTLE, 1, 0] : q > N - 1.8 ? [MANTLE, k > -0.4 ? 4 : 3, 0] : Math.abs(k + 0.2) < 0.14 && q > 1 ? -1 : 0) }); }, { sep: INK }); }
  if (p.hq) lay(st, (L) => stamp(L, quarter(HEAD[p.head], p.hq), g.nk), { sep: INK }); else face(st, HEAD[p.head], g.nk, { sep: INK });
  lay(st, (L) => stamp(L, ROSE, m(2.2 + tw * 0.6, 10.8)), { sep: INK });
  // the hand and the dagger in it (or where it has fallen)
  if (p.lost) lay(st, (L) => { const q = P([p.lost[0], -p.lost[1]]); dagger(L, q, p.lost[2]); }, { sep: INK }); else lay(st, (L) => dagger(L, add(aN.wr, [0.6, 0]), p.kn), { sep: INK });
  lay(st, (L) => { stamp(L, HAND[p.lost ? p.nh === 'fist' ? 'limp' : p.nh : 'fist'], aN.wr); }, { sep: INK });
  if (p.fhOver) lay(st, (L) => stamp(L, FARHAND[p.fh], aF.wr), { sep: INK });
  const oq = p.orb ? (p.orbTo ? P([p.orbTo[0], -p.orbTo[1]]) : add(aF.wr, p.orbAt || [2.6, -12])) : null; if (oq) lay(st, (L) => orb(L, oq, p.orb));
  if (p.drops) lay(st, (L) => { for (const [x, y, n] of p.drops) drop(L, P([x, -y]), n || 0); });
  const tip = add(add(aN.wr, [0.6, 0]), dir(p.kn), 16.2);
  return { ...finish(st, { foot: 60, body: [-K.w, -K.h, 2 * K.w, K.h], keep: (c) => c === GILT[3] || c === GILT[2] || c === GILT[1] || c === STEEL[4] || c === STEEL[3] || c === STEEL[2], tip: W(oq || tip), after: oq && p.ring ? (I) => ring(I, oq, p.orb + 3.6, p.turn || 0, p.gap) : 0, anch: { tailN: W(cp(-14, 34)), tailF: W(cp(-9, 32)), scA: W(m(4.6, -0.6)), scB: W(m(5.4, -0.6)), sash: W(m(2, 0.4)) }, air: p.dust ? (L) => { for (const [x, r] of p.dust) puff(L, [ox + x, oy], r, DUST); } : 0 }), point: W(tip), palm: W(aF.wr) };
}

// ---------------------------------------------------------------- the springs, and every clip key by key
const spring = (cl, loop, o = {}) => {
  const gs = cl.map(({ p }) => rig({ ...IDLE, ...p })), dur = cl.map((c) => c.dur), rt = (n, a) => gs.map((g, j) => ({ p: g[n], a: a(cl[j].p) })), wave = (k, w, u) => (j, i) => k * Math.sin(j * w + i * u);
  const a = whip(rt('top', (p) => (p.ca || 0) + (o.ca || 0)), dur, { rest: [0, 0, 0, 0], k: 0.13, g: 0.14, c: 0.2, l: 11, loop, wind: loop ? wave(0.006, (2 * Math.PI) / cl.length, -0.8) : null });
  const b = whip(rt('hip', (p) => p.sx || 0), dur, { rest: [0, 0], k: 0.16, g: 0.2, c: 0.24, l: 9, loop });
  return cl.map((k, j) => ({ ...k, p: { cape: a[j], sw: b[j][1] * 0.7, ...k.p } }));
};
const k = (dur, p) => ({ dur, p }), WK = [2, 1, 0, -1, -2, -1.5, 0.1, 1.6], EIGHT = [0, 1, 2, 3, 4, 5, 6, 7];
const step = (j, x) => { const c = WK[j] / 2; return { ...walkKey(j, 3.5, 0.8, -0.6, 0.85), tw: -c * 1.2, hip: [0, 28.6 + [-0.6, 0, 0.7, 0.5, -0.6, 0, 0.7, 0.5][j]], hx: [0.4, 0.2, -0.3, 0, 0.4, 0.2, -0.3, 0][j], hy: [0, -0.9, -0.5, 0, 0, -0.9, -0.5, 0][j], ...x(c, j) }; };
// the set before the leap, the flight, and the held palm with his blood over it
const SET = { hip: [-6, 17.6], lean: 42, curl: 12, head: 'level', hx: 1, an: [-15.4, 26.4], bn: -1, kn: 194, armOut: 1, af: [15.6, 5], fh: 'limp', fn: [5, 0, 0], ff: [-19, 0, 34], sa: 18, ca: -6 };
const FLY = { hip: [11.6, 24.4], lean: 60, curl: 6, head: 'up', hx: 0.6, tw: 3, an: [40, 34.6], kn: 90, armOut: 1, af: [-3, 23], bf: -1, fh: 'open', fn: [-6, 8, 50], ff: [-18, 11, 74], sa: 50 };
const HOLD = { hip: [-1.4, 28.6], lean: -5, curl: 2, an: [-16.4, 53.4], bn: -1, armOut: 1, kn: 163, af: [19.4, 34], fh: 'palm', fn: [7.4, 0, 0], ff: [-6.2, 0, 0], orb: 5, ring: 1, ca: -8 };
const DEAD = { lean: -88, curl: 0, head: 'out', hq: 3, sa: -86, lost: [35, 1.6, 90], nh: 'limp', bn: 1, bf: 1, ca: 0, lie: 1, hx: 1.6 };
export const clips = {
  // he stands very still: a slow breath, the open palm rising with it, his eyes going down to the blade once
  idle: { loop: 1, keys: spring(EIGHT.map((j) => { const b = [0, 0.3, 0.7, 1, 1, 0.6, 0.2, 0][j]; return k(6, { hip: [0, 29.4 - b * 0.7], curl: 3 + b * 1.8, tw: b * 0.5, hy: [0, 0, -0.3, -0.6, -0.6, -0.2, 0.1, 0][j], an: [10.8 + b * 0.3, 27 - b * 0.7], kn: 27 + [0, 1, 3, 5, 4, 2, 0, -1][j], af: [15.6 + b * 0.4, 35.4 + [0, 0, 0.3, 0.6, 0.9, 0.6, 0.2, 0][j]] }); }), true) },
  walk: { loop: 1, keys: spring(EIGHT.map((j) => k(5, step(j, (c) => ({ lean: 5, curl: 4, an: [10 - c * 2.4, 27 + Math.abs(c) * 0.5], kn: 30 - c * 5, af: [15 + c * 2.4, 34.8 + Math.abs(c) * 0.6] })))), true, { ca: -14 }) },
  back: { loop: 1, keys: spring([0, 7, 6, 5, 4, 3, 2, 1].map((j) => k(5, step(j, (c) => ({ lean: -3, curl: 5, an: [10 - c * 1.6, 28.6], kn: 40 - c * 4, af: [16.4 + c, 38.6], fh: 'halt' })))), true, { ca: -5 }) },
  jump: { keys: spring([
    k(4, { hip: [0, 23.4], lean: 15, curl: 9, head: 'down', an: [9, 21], kn: 50, af: [15, 26], fh: 'open', fn: [6, 0, 0], ff: [-6, 0, 10], cape: [-26, -20, -14, -12] }), k(4, { hip: [0, 31.4], lean: 3, curl: 1, head: 'up', an: [8, 24], kn: 20, af: [15, 45], fh: 'open', fn: [5, 6, 12], ff: [-5, 3, 38], cape: [-5, -3, -1, 0] }),
    k(4, { hip: [0, 30.6], lean: 2, curl: 6, an: [-10, 36], bn: -1, armOut: 1, kn: -40, af: [16, 42], fh: 'open', fn: [7, 4, -10], ff: [-4, 8, 18], ca: -40 }),
  ]) },
  land: { keys: spring([
    k(4, { hip: [0, 21.4], lean: 19, curl: 11, head: 'down', an: [9, 17], kn: 62, af: [16, 19], fh: 'open', fn: [8, 0, 0], ff: [-8, 0, 10], ca: -34, dust: [[-15, 3], [16, 3]] }), k(5, { hip: [0, 26.6], lean: 8, curl: 7, an: [10.2, 23.4], kn: 40, af: [15.8, 32], fn: [6.6, 0, 0], ff: [-5.6, 0, 0], ca: -8 }),
  ]) },
  // the dagger goes up behind him and his blood is drawn up out of the other palm into a ball (held); the blade comes down past
  // it, he takes it back to his breast, and flings the hand out at him with all of it; then he hangs over the empty hand
  cast: { ev: { 6: 'drops' }, pt: { 6: [36, -50] }, keys: spring([
    k(3, { hip: [-0.4, 28.8], lean: 2, curl: 6, an: [4, 26], kn: 40, af: [17, 35] }),
    k(3, { hip: [-0.8, 28.8], lean: -1, curl: 3, tw: -1.4, an: [-13, 33], bn: -1, kn: 10, armOut: 1, af: [18.4, 34], fn: [6.4, 0, 0], ff: [-5, 0, 0], orb: 1.8, orbAt: [2.6, -7] }),
    k(4, { ...HOLD, hip: [-1.2, 28.7], lean: -4, tw: -2, an: [-18.6, 45], kn: 150, orb: 3.6, orbAt: [2.6, -9.6], ring: 0 }),
    k(9, { ...HOLD, tw: -2, turn: 0 }),
    k(6, { ...HOLD, hip: [-1.8, 28.2], lean: -4, curl: 5, tw: 1, hy: -0.4, an: [8.4, 34.6], bn: 1, armOut: 0, kn: 91, af: [19, 31.6], orb: 6, orbAt: [2.8, -14], turn: 0, gap: [[0, 66], [150, 184], [294, 360]] }),
    k(5, { hip: [-3.4, 27.4], lean: -9, curl: 3, tw: -3, an: [-9, 30], bn: -1, armOut: 0, kn: -30, af: [12.6, 37.4], fh: 'palm', fn: [6.6, 2, -12], ff: [-7.6, 0, 0], orb: 5, orbAt: [3.4, -7.4], ca: -4 }),
    k(3, { hip: [5, 27], lean: 16, curl: 5, tw: -4, head: 'up', an: [-10, 27], bn: -1, armOut: 1, kn: -64, af: [32, 46.4], fh: 'open', fn: [12.4, 0, 0], ff: [-7.6, 0, 26], ca: -12 }),
    k(4, { hip: [5.6, 26.4], lean: 20, curl: 6, tw: -4, an: [-11, 28.6], bn: -1, armOut: 1, kn: -70, af: [33, 42], fh: 'open', fn: [12.4, 0, 0], ff: [-7.6, 0, 28], ca: -10 }),
    k(4, { hip: [5, 25.4], lean: 25, curl: 12, tw: -2, head: 'down', an: [-3, 21], kn: -10, af: [26, 24], fh: 'limp', fn: [12.4, 0, 0], ff: [-7.6, 0, 20], cape: [-42, -36, -30, -24] }),
    k(4, { hip: [3.6, 26], lean: 22, curl: 12, head: 'down', an: [5, 18.6], kn: 8, af: [20, 20], fh: 'limp', fn: [11, 0, 0], ff: [-6.8, 0, 10], cape: [-38, -28, -18, -13] }),
    k(4, { hip: [1.8, 28], lean: 10, curl: 7, an: [9.2, 24.2], kn: 20, af: [17, 31], fn: [8, 1.6, -8], ff: [-5.4, 0, 0], cape: [-18, -12, -7, -4] }), k(4, { hip: [0.6, 29.2], lean: 3, curl: 4, an: [10.6, 26.8], kn: 26, af: [15.8, 35], fn: [5.8, 0, 0], ff: [-4.2, 0, 0] }),
  ]) },
  // down on the front foot like a runner at his mark, the fingers of one hand on the stones, the knife drawn back level at his
  // hip (held); then along the floor behind its point, the cape one long tail; and he pitches on over his front foot,
  // the cape riding up behind his neck, the empty hand back for balance, and hangs there bowed with the knife's point on the stones: open
  leap: { ev: { 3: 'line', 6: 'go' }, hit: { 6: [15, -54, 44, 31], 7: [15, -54, 44, 31], 8: [14, -53, 44, 30] }, pt: { 3: [8, -41], 6: [47, -46], 7: [47, -46], 8: [46, -45] }, keys: spring([
    k(3, { hip: [-1.4, 26.4], lean: 12, curl: 8, an: [4, 25], kn: 50, af: [15, 27], fh: 'limp', fn: [5, 0, 0], ff: [-6, 0, 8] }), k(3, { hip: [-3.6, 22], lean: 28, curl: 10, an: [-10, 26], bn: -1, armOut: 1, kn: 150, af: [16, 14], fh: 'limp', fn: [5, 0, 0], ff: [-13, 3, 26], sa: 8 }),
    k(4, { ...SET, hip: [-5.4, 18.6], lean: 38 }), k(10, SET), k(10, { ...SET, hip: [-7.4, 16.8], lean: 44, an: [-17, 26], kn: 190, hy: -0.3 }),
    k(3, { hip: [2, 22], lean: 54, curl: 8, head: 'up', tw: 1, an: [14, 26], kn: 88, armOut: 1, af: [8, 18], fh: 'open', fn: [3, 3, 24], ff: [-19, 0, 52], sa: 40, cape: [-52, -58, -64, -66], dust: [[-24, 4], [-31, 2.6]] }),
    k(4, { ...FLY, cape: [-70, -78, -80, -74] }), k(4, { ...FLY, hip: [12, 24], ff: [-18, 10, 70], cape: [-72, -74, -82, -88] }), k(4, { ...FLY, hip: [11.4, 24.2], cape: [-70, -80, -76, -68], an: [39.8, 34.2], fn: [-5, 7, 46] }),
    k(6, { hip: [8.6, 19.8], lean: 40, curl: 12, head: 'down', tw: 1, an: [22, 17], kn: 39, af: [-8.4, 20.6], reach: 1.48, bf: -1, fh: 'open', fn: [20, 0, -14], ff: [-13, 2, 62], sa: 16, cape: [-98, -110, -128, -148], over: 1, dust: [[31, 4.4], [37, 2.8]] }),
    k(7, { hip: [4.6, 16.8], lean: 47, curl: 18, head: 'spent', an: [17.6, 14.6], kn: 16, af: [23, 7], fh: 'limp', fn: [19, 0, 0], ff: [-12, 0, 48], cape: [-82, -76, -38, -30], dust: [[33, 2.6]] }),
    k(6, { hip: [1.4, 23], lean: 27, curl: 13, head: 'down', an: [11, 14.6], kn: 12, af: [18, 17], fh: 'limp', fn: [13, 0, 0], ff: [-8.4, 0, 24], cape: [-44, -30, -22, -16] }), k(4, { hip: [0.2, 28.2], lean: 8, curl: 6, an: [10.6, 25], kn: 28, af: [16, 32.6], fn: [6.8, 0, 0], ff: [-5, 0, 6], cape: [-12, -8, -5, -3] }),
  ]) },
  // the blade laid across his gloved palm and drawn off it; then the cut hand is shown him, and the drops hang where they flew
  ward: { ev: { 3: 'ward' }, pt: { 3: [11, -59] }, keys: spring([
    k(3, { hip: [-0.6, 29], lean: 0, curl: 7, hy: -0.4, an: [8.6, 37], kn: 86, af: [16.4, 34.4] }), k(4, { hip: [-0.8, 28.8], lean: 0, curl: 9, hy: -0.6, head: 'down', an: [9.6, 37.6], kn: 92, af: [18, 35], drops: [[21, 31]] }),
    k(4, { hip: [-1.2, 28.8], lean: -4, curl: 4, tw: -2, an: [-8, 34], bn: -1, armOut: 1, kn: 80, af: [19, 38], drops: [[21, 34, 1]] }),
    k(6, { hip: [-1.6, 29.2], lean: -7, curl: -1, tw: -2.4, head: 'up', an: [-15.6, 27], bn: -1, armOut: 1, kn: -34, af: [18.6, 50], fh: 'halt', fn: [6.6, 0, 0], ff: [-5.6, 0, 0], ca: -10 }),
    k(6, { hip: [-1.8, 29], lean: -8, curl: 0, tw: -2.4, head: 'up', an: [-16, 26.4], bn: -1, armOut: 1, kn: -36, af: [18.2, 50.8], fh: 'halt', fn: [6.6, 0, 0], ff: [-5.6, 0, 0], ca: -6 }),
    k(5, { hip: [-0.8, 28.4], lean: 2, curl: 7, an: [-7, 25], bn: -1, armOut: 1, kn: -14, af: [18, 41], fh: 'halt', fn: [6, 0, 0], ff: [-5, 0, 0] }), k(4, { hip: [0, 27.8], lean: 9, curl: 9, head: 'down', an: [5.6, 24], kn: 14, af: [17, 32], fn: [5.6, 0, 0], ff: [-4.4, 0, 0] }), k(4, { hip: [0, 29], lean: 3, curl: 4, an: [10.4, 26.8], kn: 24, af: [15.8, 35] }),
  ]) },
  hurt: { keys: spring([
    k(4, { hip: [-2, 28.8], lean: -13, curl: -8, tw: -2, head: 'wince', an: [9.6, 29.6], kn: 50, af: [16, 42], fh: 'open', fn: [5.4, 3, -16], ff: [-7, 0, 0], ca: -6 }), k(4, { hip: [-4.6, 27], lean: -20, curl: -9, tw: 0.6, head: 'wince', an: [8.6, 28.4], kn: 40, af: [14, 46], fh: 'open', fn: [3, 6, -26], ff: [-10, 0, 0], cape: [-4, -10, -16, -12] }),
    k(4, { hip: [-4.4, 25.6], lean: 6, curl: 14, head: 'spent', an: [9, 23.4], kn: 34, af: [8, 33], fh: 'fist', farOver: 1, fn: [3, 0, 0], ff: [-11, 0, 0], cape: [-26, -20, -16, -14] }), k(4, { hip: [-2.8, 25.8], lean: 20, curl: 15, head: 'spent', an: [8, 19], kn: 30, af: [9, 30], fh: 'fist', farOver: 1, fn: [4, 0, 0], ff: [-9, 0, 6], cape: [-37, -27, -18, -13] }),
    k(4, { hip: [-1, 28.2], lean: 8, curl: 7, an: [10.2, 24.6], kn: 28, af: [15.4, 33.6], fn: [4.8, 0, 0], ff: [-5.6, 0, 0], cape: [-14, -9, -5, -3] }),
  ]) },
  // struck through: the dagger leaves his hand, his knees go, and he sits down backwards and is laid at his length on his own
  // cape, one knee up, the hood on him, his eyes shut
  death: { keys: spring([
    k(4, { hip: [-2, 28.8], lean: -14, curl: -6, tw: -2, head: 'wince', an: [9.6, 31], kn: 54, af: [16, 42], fh: 'open', fn: [5.4, 2, -12], ff: [-7, 0, 0] }),
    k(4, { hip: [-4, 26.6], lean: -8, curl: 6, head: 'down', an: [8.6, 30], nh: 'open', lost: [18, 25, 34], af: [7, 36], fh: 'fist', farOver: 1, fn: [5, 0, 0], ff: [-8, 0, 0], ca: -4 }),
    k(5, { hip: [-6.4, 20.4], lean: -16, curl: 4, head: 'spent', an: [5, 24], nh: 'open', lost: [24, 8, 70], af: [4, 33], fh: 'fist', farOver: 1, fn: [6, 0, 0], ff: [-6, 0, 24], ca: -8 }),
    k(5, { hip: [-9, 12.4], lean: -34, curl: -2, head: 'wince', an: [3, 17], nh: 'open', lost: [30, 1.6, 90], af: [-20, 5], bf: -1, fh: 'limp', fn: [9, 0, 0], ff: [3, 2, -20], sa: -30, cape: [-14, -22, -62, -90] }),
    k(5, { ...DEAD, hip: [-10, 8], lean: -62, sa: -72, an: [-7, 14], nh: 'open', af: [-9, 24], fh: 'open', farOver: 1, fn: [9.4, 0, 0], ff: [14, 3, -40], hx: 1, spread: 0.7 }),
    k(5, { ...DEAD, hip: [-10, 7.4], an: [-5, 11], nh: 'open', af: [-11, 17], farOver: 1, fh: 'open', fn: [8.4, 0, 0], ff: [18.4, 0, -74], dust: [[-50, 4], [-56, 2.6]], spread: 0.9 }),
    k(5, { ...DEAD, hip: [-10, 8.6], lean: -87, an: [-4, 6], af: [-19, 14.6], fh: 'fist', farOver: 1, fn: [8.4, 0, 0], ff: [18.4, 0, -74] }), k(6, { ...DEAD, hip: [-10, 8], an: [-3.4, 4], af: [-18.6, 13.8], fh: 'fist', farOver: 1, fn: [8.4, 0, 0], ff: [18.4, 0, -76] }),
    k(7, { ...DEAD, hip: [-10, 7.7], an: [-3.4, 3.6], af: [-18.6, 13.4], fh: 'fist', farOver: 1, fn: [8.4, 0, 0], ff: [18.4, 0, -76] }), k(17, { ...DEAD, hip: [-10, 7.4], an: [-3.4, 3.4], af: [-18.6, 13.2], fh: 'fist', farOver: 1, fn: [8.4, 0, 0], ff: [18.4, 0, -76] }),
  ]) },
};
