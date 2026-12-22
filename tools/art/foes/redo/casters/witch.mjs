// The Broom Witch (the Coven), remade from scratch. A crone astride a gnarled broom whose twigs smoulder: a humped
// back under a patched moss travelling cloak, a hooked nose and a chin that nearly meet, lank white hair, a great
// crooked hat with a fixed brim, striped stockings and curled boots. She faces right; the broom's seat rides about
// 15 px over y = 0 (the foot of her box). The cloak's two tails and the hat's ribbon are cloth the game hangs on her
// (src/foes/redo/witch.js): this painter gives their hoists (anch) and the smouldering twigs' wicks (fl).
import { clip, joint, sculpt, smear, angOf, ikp, add, dir, mix, dim, grid, Img, R, sin, PI, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 10, h: 40 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV, FOES_BEASTS: Z } = PAL;
const DRESS = G.witch, CLOAK = G.moss, STRAW = G.mustard, WINE = G.wine, SKIN = D.skin, HAIR = D.bone, SOCK = G.linen, BOOT = G.hide, WOOD = ENV.wood, FIRE = ENV.flame, HEX = G.hex, CROW = Z.crow, GOLD = ENV.gold, BARK = ENV.bark;
const DRESS_F = dim(DRESS, 2), SKIN_F = dim(SKIN, 2), SOCK_F = dim(SOCK, 2), BOOT_F = dim(BOOT, 2), STRAW_D = dim(STRAW, 2), HAIR_D = dim(HAIR, 1);
const GLOW = new Set([HEX[3], HEX[4], HEX[5], FIRE[2], FIRE[3], FIRE[4], FIRE[5]]);

const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);
function knuckle(L, c, r, Rp, i = 4) {
  const x = R(c[0] - r), y = R(c[1] - r), n = R(r * 2), m = Rp.length - 1;
  for (let v = 0; v < n; v++) for (let u = 0; u < n; u++) { if (n > 2 && (u === 0 || u === n - 1) && (v === 0 || v === n - 1)) continue; L.px(x + u, y + v, Rp[Math.min(m, Math.max(0, i + (v === 0 && u >= n >> 1 ? 1 : v === n - 1 || u === 0 ? -1 : 0)))]); }
}

// ---------------------------------------------------------------- her head, pixelled by hand (pivot: the nape)
// 1-5 skin, h H g hair, m the dark of socket and mouth, e the hex-light in her eye, w a wart, t a tooth
const HP = { 1: SKIN[1], 2: SKIN[2], 3: SKIN[3], 4: SKIN[4], 5: SKIN[5], h: HAIR[3], H: HAIR[4], g: HAIR[2], m: SKIN[0], e: HEX[4], E: HEX[5], w: D.skinR[2], t: HAIR[5] };
const HEADS = [grid(`
  .....34444443....
  ....3444444443...
  ...g344mmmm443...
  ..Hg3mmEEm4444...
  ..hg33mmm33455...
  .Hhg3334432345543
  .hgg2334432.23455
  .Hhg223m33...234.
  ..hg2233443......
  ..Hhg22mmm3......
  ...hg2233344.....
  ...hg22233w45....
  ....g22223345....
  .....g2223344....
  .......2233......`, HP), grid(`
  .....34444443....
  ....3444444443...
  ...g34mmmm4443...
  ..Hg3mmEEm4444...
  ..hg33mmm33455...
  .Hhg3334432345543
  .hgg2334432.23455
  .Hhg223m33...234.
  ..hg22334t3......
  ..Hhg22mmmm......
  ...hg22mmmm......
  ...hg222mmt4.....
  ....g2223344.....
  ....g22233w45....
  .....g2223345....
  .......22334.....`, HP)];
const CP = { c: CROW[3], d: CROW[5], y: STRAW[4], k: CROW[1] };
const CROWS = [grid(`
  dd.........dd
  cddd.....dddc
  .cdddd.ddddc.
  ..ccdddddcc..
  ....cdddddky.
  .....cddc....
  ......cc.....`, CP), grid(`
  .............
  ....cdddc.y..
  ..cdddddddk..
  .cdddddddddc.
  cddc.cdc.cddc
  cc...cc....cc
  .............`, CP), grid(`
  ddd.............ddd
  cdddd.........ddddc
  .cddddd.....dddddc.
  ..ccddddd.dddddcc..
  ....ccdddddddcc....
  ......cddddddkyy...
  .......cdddc.......
  ........ckc........`, CP), grid(`
  ...................
  ......cddddc..yy...
  ...cdddddddddk.....
  .cdddddddddddddc...
  cdddc..cddc..cdddc.
  cdc.....cc.....cdc.
  cc..............cc.
  ...................`, CP)];
// her hex: an evil eye of green fire, its lash streaming behind (it flies to the right)
const XP = { a: HEX[2], b: HEX[3], c: HEX[4], d: HEX[5], m: HEX[1], k: HEX[0] };
const HEXES = [`
  ..............
  .......bccb...
  ..a...bcddcb..
  .aab.bcdmmdcb.
  aabbbbcdmkmdc.
  .aab.bcdmmdcb.
  ..a...bcddcb..
  .......bccb...
  ..............`, `
  ..............
  .a.....bccb...
  aab...bcddcb..
  .abb.bcdmmdcb.
  ..abbbcdkmmdc.
  .aabbbcdmmdcb.
  aab...bcddcb..
  .......bccb...
  ..............`, `
  ..............
  .......bccb...
  ......bcddcb..
  .aabbbcdmmdcb.
  ..abbbcdmmkdc.
  .abb.bcdmmdcb.
  aab...bcddcb..
  .a.....bccb...
  ..............`, `
  ..............
  .......bccb...
  .aa...bcddcb..
  ..abbbcdmmdcb.
  aabbbbcdmkmdc.
  ..abbbcdmmdcb.
  .aa...bcddcb..
  .......bccb...
  ..............`];

// ---------------------------------------------------------------- parts
// a tongue of hex-fire standing on q (frame px)
function hexFlame(L, q, h, w, wob) {
  const [x, y] = q, shape = (k, c) => L.poly([[x - w * k, y], [x - w * 0.8 * k, y - h * 0.3 * k], [x - w * 0.3 * k + wob * 0.5, y - h * 0.65 * k], [x + wob, y - h * k], [x + w * 0.4 * k + wob * 0.5, y - h * 0.6 * k], [x + w * 0.9 * k, y - h * 0.28 * k], [x + w * k, y], [x + w * 0.5 * k, y + w * 0.6 * k], [x - w * 0.5 * k, y + w * 0.6 * k]], c);
  shape(1, HEX[2]); shape(0.74, HEX[3]); shape(0.46, HEX[4]); if (w > 3) L.rect(R(x - 1), R(y - h * 0.16), 2, 2, HEX[5]);
}
// a puff of smoke or dust (frame px): hard clusters, pale on top
function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 3 + ((hash(i, seed, 3) * 3.4) | 0); L.rect(x - (s >> 1), y - s, s + 1, s, Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); L.px(x - (s >> 1), y - 1, Rp[0]); }
}
// a bony hand at the end of an arm (frame px, the arm's rig angle)
function hand(L, q, ang, kind, S) {
  const J = joint(q, ang, 5);
  sculpt(L, J.pts([[-1, -1.7], [2.6, -2.1], [3.6, 0], [2.6, 2.1], [-1, 1.7]]), S, { bevel: 1, base: 0.66, contrast: 0.4 });
  if (kind === 'grip') { for (const t of [-1.5, 0, 1.5]) { const a = J.at(3, t); L.px(R(a[0] - 0.5), R(a[1] - 0.5), S[5]); } return; }
  const fan = kind === 'claw' ? [[-58, 4, 50], [-22, 5, 40], [14, 5, 34], [50, 4, 30]] : [[-16, 5, 6], [0, 6, 4], [16, 5, -4]];
  for (const [a0, l, bend] of fan) { const b = J.at(3, a0 / 22), k1 = add(b, dir(J.a + a0), l * 0.55), tip = add(k1, dir(J.a + a0 + bend), l * 0.6); L.line(b[0], b[1], k1[0], k1[1], S[4]); L.line(k1[0], k1[1], tip[0], tip[1], S[4]); L.px(R(k1[0] - 0.5), R(k1[1] - 0.5), S[5]); L.px(R(tip[0] - 0.5), R(tip[1] - 0.5), S[2]); }
}
// a curled boot on the end of a shin (rig angle a): the toe forward
function boot(L, q, a, B) {
  const J = joint(q, a, 5);
  const m = sculpt(L, J.pts([[-3, 2.7], [-3, -2.7], [1.5, -3.2], [3.4, -6.5], [2.2, -9.5], [1.2, -11.5], [3.4, -11], [5, -8.5], [6, -5], [6.2, -1], [6.2, 0.6], [7.6, 0.8], [7.6, 3], [4.4, 3], [2, 2.8]]), B, { bevel: 1.6, base: 0.56, contrast: 0.6 });
  for (const t of [-2, -1, 0, 1, 2]) { const c = J.at(-2.4, t); if (m.a(R(c[0] - 0.5), R(c[1] - 0.5))) L.px(R(c[0] - 0.5), R(c[1] - 0.5), B[t < 0 ? 5 : 4]); }
  const g = J.at(1.2, -2.2); L.rect(R(g[0] - 1), R(g[1] - 1), 2, 2, GOLD[4]);
}
// the great crooked hat in a frame of its own (s up the crown, t to the front): fixed brim, band, buckle, a patch
function hat(L, J) {
  const brim = sculpt(L, J.pts([[-0.4, -14], [1.6, -12.5], [2.6, -6], [2.8, 0], [2.6, 7], [1.6, 13], [-0.4, 15.5], [-2, 11], [-1.8, 0], [-2, -10]]), DRESS, { bevel: 1.4, base: 0.62, contrast: 0.6 });
  const cone = sculpt(L, J.pts([[1.6, -6.6], [1.6, 6.4], [8, 4.6], [14, 3], [19, 1.2], [22.4, -2], [24, -6.4], [23.4, -11], [21, -13.6], [20.6, -10], [19.4, -6.4], [16.4, -3.8], [10, -5]]), DRESS, { bevel: 3, base: 0.56, contrast: 0.66, dome: 0.1 });
  // the band and its buckle, a mustard patch stitched on the crown, a crease where it crooks
  L.poly(J.pts([[2.6, -6.4], [2.6, 6.2], [5.4, 5.4], [5.4, -5.8]]), (x, y) => (cone.a(x, y) || brim.a(x, y) ? (J.st(x, y)[1] < -2 ? WINE[1] : J.st(x, y)[0] > 4.4 ? WINE[3] : WINE[2]) : 0));
  const bk = J.pts([[2.4, 1.6], [2.4, 5], [5.6, 4.6], [5.6, 1.6]]); L.poly(bk, GOLD[3]); const bc = J.at(4, 3.2); L.rect(R(bc[0] - 1), R(bc[1] - 1), 2, 2, WINE[1]); const bh = J.at(5.4, 2); L.px(R(bh[0] - 0.5), R(bh[1] - 0.5), GOLD[5]);
  L.poly(J.pts([[9.4, -1], [9, 2.6], [12.6, 2], [13, -1.4]]), (x, y) => (cone.a(x, y) ? STRAW[2] : 0)); for (const [s, t] of [[9, 0], [9, 2], [13, 0], [11, -1.6]]) { const c = J.at(s, t); if (cone.a(R(c[0]), R(c[1]))) L.px(R(c[0]), R(c[1]), STRAW[4]); }
  const c0 = J.at(18.6, -4.4), c1 = J.at(20.4, 0); L.line(c0[0], c0[1], c1[0], c1[1], DRESS[1]);
}

// ---------------------------------------------------------------- the pose of a key
const base = () => ({ x: 0, y: 0, pitch: 6, lean: 0, head: 0, hat: 0, near: null, far: null, nk: 'claw', kick: 0, wave: 0, flut: 0, stream: 0, flare: 1, orb: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], wicks = [];
  if (p.burst !== undefined) return burst(st, f, p);
  const root = [p.x, -23 - p.y], bq = p.broom === undefined ? { at: root, pitch: p.pitch } : p.broom;
  const JB = bq ? joint(P(bq.at), 90 + bq.pitch, 3) : null, seat = joint(P(root), 90 + p.pitch, 3);
  const hip = p.hip || W(seat.at(-3, -3)), JT = joint(P(hip), p.ta ?? 160 - p.lean + p.pitch * 0.5, 3), wT = (s, t) => W(JT.at(s, t));
  const wv = (i, k = 1.5) => sin((p.wave * PI) / 4 + i * 1.3) * k;
  const hd = add(wT(17, 2), [2, -1]), SN = wT(13.5, 2), SF = wT(14, 3.5);
  const gripN = JB && !p.hip ? W(JB.at(15, -2)) : add(SN, [6, 9]), gripF = JB && !p.hip ? W(JB.at(9, -2)) : add(SF, [8, 6]);
  const TN = p.near ? add(SN, p.near) : gripN, TF = p.far ? add(SF, p.far) : gripF;
  const hipN = add(hip, [3, 2]), th = p.th ?? 62 + p.kick, sh = p.sh ?? -8 + p.kick * 0.5;
  const leg = (L, h, th1, sh1, far) => {
    const Kn = add(h, dir(th1), 9), A = add(Kn, dir(sh1), 10), S = far ? SOCK_F : SOCK, a = P(mix(Kn, A, 0.05)), b = P(A);
    tube(L, [a, b], [3, 2.6], S, 3, { flat: true });
    for (const d of [0.22, 0.58]) tube(L, [mix(a, b, d), mix(a, b, d + 0.18)], [3, 2.8], far ? dim(WINE, 1) : WINE, 2, { flat: true });   // the stocking's stripes
    boot(L, b, sh1, far ? BOOT_F : BOOT); return [Kn, A];
  };
  const arm = (L, S, T, kind, far) => {
    const el = ikp(S, T, 8, 8.5, 1).mid, Dr = far ? DRESS_F : DRESS, Sk = far ? SKIN_F : SKIN;
    st.limb(L, el, T, 1.9, 1.5, Sk, { bevel: 1.2, base: 0.62, contrast: 0.5 });
    const up = st.limb(L, S, mix(S, el, 1.15), 3, 4, Dr, { belly: 0.1, bevel: 2.2, base: 0.56, contrast: 0.6 });
    for (const t of [-2.6, 0.2, 2.8]) L.poly(up.J.pts([[up.n - 1.5, t - 1.4], [up.n + 2.6, t + 0.3], [up.n - 1.5, t + 1.4]]), Dr[1]);   // the sleeve's ragged mouth
    hand(L, P(T), angOf(P(el), P(T)), kind, Sk);
  };
  // ---- the far arm and leg
  st.part((L) => { leg(L, add(hipN, [3, 0]), th + 14, sh + 8, true); arm(L, SF, TF, p.far ? 'claw' : 'grip', true); });
  // ---- the broom: a smouldering besom bound to a gnarled stick
  if (JB) st.part((L) => {
    const A = (s, t) => JB.at(s, t);
    sculpt(L, JB.pts([[-17, -2.4], [-24, -4.8], [-33, -6.6], [-39, -5.6], [-41, -2], [-39.5, 1.5], [-41, 4.6], [-36, 6.8], [-27, 5.2], [-19, 2.6]]), STRAW_D, { bevel: 2, base: 0.46, contrast: 0.5 });
    for (let i = 0; i < 7; i++) {
      const u = (i / 6) * 2 - 1, w = sin((p.wave * PI) / 4 + i * 1.9) * (1.2 + p.flut), e = A(-41 - (i % 3) * 2.5 - p.flut, u * 8.5 + w);
      tube(L, [A(-19, u * 2), A(-30, u * 5 + w * 0.4), e], [2, 2, 1], STRAW, i % 2 ? 2 : 3, { flat: true });
      const ex = R(e[0]), ey = R(e[1]); L.rect(ex - 1, ey - 1, 2, 2, i % 2 ? BARK[3] : FIRE[1]);
      if (i % 2 === 0 && p.flare) { L.px(ex - 1, ey - 1, FIRE[2 + Math.min(2, p.flare)]); wicks.push(W(e)); if (p.flare > 1) { L.rect(ex - 2 - p.flare, ey - 2, p.flare + 1, 2, FIRE[3]); L.px(ex - 2, ey - 2, FIRE[4]); } if (p.flare > 2) L.rect(ex - 8, ey - 3, 3, 1, FIRE[2]); }
    }
    for (const s of [-17, -20.4]) tube(L, [A(s, -3.2), A(s, 3.2)], 2, WINE, 2, { flat: true });
    tube(L, [A(-17, 0), A(-6, 0.8), A(5, -0.5), A(15, 0.6), A(25, -0.6), A(30, -1.8)], [3.4, 3, 3, 2.8, 2.4, 2], WOOD, 3);
    knuckle(L, A(5, -0.5), 2, WOOD, 4); knuckle(L, A(-7, 1), 1.5, WOOD, 4); const k = A(19, 0.6); L.px(R(k[0]), R(k[1]), WOOD[1]);
  }, { sep: WOOD[0] });
  // ---- the trunk: a hunched back in a worn gown, the skirt over her thigh
  st.part((L) => {
    sculpt(L, JT.pts([[-2, -4.5], [4, -6.5], [10, -7.5], [15, -5], [17.5, -1], [16.5, 3.6], [11, 4.6], [5, 4], [0, 5], [-3, 2]]), DRESS, { bevel: 4, base: 0.5, contrast: 0.62 });
    const b0 = JT.at(9, 4), b1 = JT.at(4, 3.6); L.line(b0[0], b0[1], b1[0], b1[1], WINE[2]);   // a cord at her waist
  }, { sep: DRESS[0] });
  let ank = null;
  st.part((L) => {
    const [Kn, A] = leg(L, hipN, th, sh, false); ank = A;
    const hem = [add(Kn, [3, -3]), add(Kn, [3.6, 3.4]), add(mix(Kn, A, 0.38), [-0.6, 2]), add(mix(Kn, A, 0.26), [-4, 1.2])];
    sculpt(L, [wT(1, -5), wT(2.4, 5.6), ...hem, add(hipN, [-8, 5]), add(hipN, [-9, 0])].map(P), DRESS, { bevel: 3.4, base: 0.6, contrast: 0.6 });
    for (const [u, l] of [[0.2, 3.4], [0.55, 2.6], [0.9, 3.8]]) { const q = P(mix(hem[1], hem[3], u)); L.poly([[q[0] - 1.6, q[1] - 1], [q[0] + 1.6, q[1] - 1], [q[0] - 0.4, q[1] + l]], DRESS[1]); }
  }, { sep: DRESS[0] });
  // ---- her hair, streaming from under the brim
  st.part((L) => { for (let i = 0; i < 3; i++) { const a = add(hd, [-3 + i * 0.5, -9 + i * 2.6]), b = add(a, [-6 - p.stream, 1 + i + wv(i) - p.stream * 0.4]), c = add(b, [-6 - i - p.stream * 1.6, 2 + wv(i + 1, 2.2) - p.stream * 0.5 - (p.hairUp || 0)]); tube(L, [a, b, c].map(P), [2.6, 2, 1], i === 1 ? HAIR : HAIR_D, 3, { flat: true }); } });
  // ---- the travelling cloak over the hump, patched; its tails are the game's cloth
  st.part((L) => {
    const m = sculpt(L, JT.pts([[18, -2.4], [18.6, 3], [15.6, 3.4], [12.6, 0.4], [8, -2], [2, -3], [-5, -2.4], [-6.4, -7.4], [-2, -9.4], [3, -10.4], [9, -11], [14, -9]]), CLOAK, { bevel: 3.6, base: 0.56, contrast: 0.7, dome: 0.1 });
    const patch = (pts, Rp, i) => L.poly(JT.pts(pts), (x, y) => (m.a(x, y) ? Rp[i] : 0));
    patch([[5, -9.4], [5.4, -5.6], [9.2, -6], [9, -9.8]], STRAW, 2); patch([[-2, -7.6], [-1.6, -4.6], [1.2, -4.8], [1, -8]], WINE, 2);
    for (const [s, t, c] of [[4.4, -8], [4.6, -6.4], [9.8, -8.6], [7, -5.2], [-2.6, -6], [1.8, -6.4]].map((q) => [...q, CLOAK[4]])) { const q = JT.at(s, t); if (m.a(R(q[0]), R(q[1]))) L.px(R(q[0]), R(q[1]), c); }
    const g = JT.at(16.6, 2); L.rect(R(g[0] - 1), R(g[1] - 1), 2, 2, GOLD[4]);   // the clasp at her throat
  }, { sep: CLOAK[0] });
  // ---- the head and the hat
  const crown = p.hatAt || add(hd, [1.6, -12.6]), JH = joint(P(crown), p.hatA ?? 192 + p.hat, 3);
  st.part((L) => { tube(L, [P(wT(16, 1.6)), P(add(hd, [1, -2]))], 3, SKIN, 2, { flat: true }); st.stamp(L, HEADS[p.head], [5, 12], hd); }, { sep: SKIN[0] });
  st.part((L) => hat(L, JH), { sep: DRESS[0] });
  // ---- the near arm
  st.part((L) => arm(L, SN, TN, p.near ? p.nk : 'grip', false), { sep: DRESS[0] });
  if (p.orb) st.part((L) => { const q = P(add(TN, [1, -3])); hexFlame(L, q, [0, 5, 9, 13][p.orb], [0, 2, 3.4, 4.6][p.orb], [0, 1, -1.4, 1.6][(f.j + p.orb) & 3]); });
  // ---- the dive: a streak off the stick's nose and the twigs' fire, the blow along stick and brim
  if (f.name === 'dive' && JB) {
    if (f.j >= 6 && f.j <= 8) st.under((L) => { for (const [s, t, l, w] of [[30, -2, 30, 6], [-42, 0, 26, 7], [8, -26, 22, 5]]) { const q = W(JB.at(s, t)), v = dir(90 + bq.pitch); smear(L, [add(q, v, -l), add(q, v, -l * 0.66), add(q, v, -l * 0.33), q].map(P), w, s < 0 ? [FIRE[1], FIRE[2], FIRE[3], FIRE[4]] : [DRESS[2], DRESS[3], DRESS[4], HAIR[4]], { side: -1 }); } });
    st.hit(W(JB.at(2, 0)), W(JB.at(31, -1)), 7); st.hit(add(hd, [-4, -2]), add(hd, [9, -2]), 7); st.aim(W(JB.at(30, -1)));
  } else st.aim(p.orb || f.name === 'cast' ? add(TN, [2, -2]) : hd);
  return st.done({ keep: (c) => GLOW.has(c), fl: wicks, anch: { cloakN: wT(-4, -7.4), cloakF: wT(-3.4, -4.6), ribbon: W(JH.at(4, -6.4)), mid: wT(8, 0) } });
}
// gone into crows: smoke where she sat, the birds beating outward, feathers coming down (p.burst: 0 the first of it)
function burst(st, f, p) {
  const { P } = st, b = p.burst, c = [0, -30], SM = [DRESS[1], DRESS[2], DRESS[4]];
  st.part((L) => {
    for (let i = 0; i < 10 - b * 2; i++) {   // scraps of her gown and cloak, torn and turning
      const a = i * 2.4 + 0.5, r = 4 + b * 5 + hash(i, 7, 1) * 6, q = P(add(c, [Math.cos(a) * r * 1.2, Math.sin(a) * r + b * 3])), s = 3 + hash(i, 7, 2) * 3, t = hash(i, 7, 3) * 6.28 + b, Rp = i % 3 ? DRESS : CLOAK;
      L.poly([0, 2.2, 3.6, 4.6].map((d, n) => [q[0] + Math.cos(t + d) * s * (n === 2 ? 0.5 : 1), q[1] + Math.sin(t + d) * s * (n === 2 ? 0.5 : 1)]), Rp[2]); L.px(R(q[0]), R(q[1] - 1), Rp[4]);
    }
    for (let i = 0; i < 4; i++) { const q = add(c, [sin(i * 2.1 + 0.6) * (5 + b * 2.5), 14 + b * 5 + i * 3 - (i & 1) * 9]); if (q[1] < -2) { const [x, y] = P(q).map(R); L.rect(x, y, 2, 1, CROW[3]); L.px(x + ((b + i) & 1 ? 2 : -1), y + 1, CROW[2]); L.px(x + 1, y, CROW[4]); } }
  });
  if (b === 0) st.part((L) => hat(L, joint(P([4, -53]), 206, 3)), { sep: DRESS[0] });   // her hat, a moment longer than she
  st.part((L) => { for (let i = 0; i < 8; i++) { const a = -1.3 + i * 0.44, r = 10 + b * 8 + (i % 3) * 5, q = add(c, [Math.cos(a) * r * (i & 1 ? -1 : 1), -Math.abs(sin(a)) * r * 0.7 - b * 2 + (i - 4) * 3]), big = i < 3; st.stamp(L, CROWS[(big ? 2 : 0) + ((b + i) & 1)], big ? [9, 4] : [6, 4], q, q[0] < 0); } });
  return st.done({ keep: (c2) => GLOW.has(c2), anch: { cloakN: [0, -300], cloakF: [0, -300], ribbon: [0, -300], mid: c } });
}
// brought down: a heap of cloak on the floor, her boots out of it, the hat come to rest on top, the besom beside
function heap(st, f, w, h, o) {
  const { P } = st, wicks = [];
  if (o.broom) st.part((L) => {
    const J = joint(P(o.broom.at), 90 + o.broom.pitch, 3), A = (s, t) => J.at(s, t);
    sculpt(L, J.pts([[-17, -2.4], [-26, -4.6], [-36, -5.6], [-40, -1], [-37, 5], [-27, 4.6], [-19, 2.6]]), STRAW_D, { bevel: 2, base: 0.46, contrast: 0.5 });
    for (let i = 0; i < 5; i++) { const u = (i / 4) * 2 - 1, e = A(-40 - (i % 3) * 2, u * 6); tube(L, [A(-19, u * 2), e], [2, 1], STRAW, i % 2 ? 2 : 3, { flat: true }); L.rect(R(e[0]) - 1, R(e[1]) - 1, 2, 2, o.ember && i === 2 ? FIRE[2] : BARK[3]); if (o.smoke && i === 2) L.rect(R(e[0]) - 1 + (o.smoke & 1), R(e[1]) - 3 - o.smoke * 3, 1, 3, HAIR_D[2]); }
    tube(L, [A(-17, -3.2), A(-17, 3.2)], 2, WINE, 2, { flat: true }); tube(L, [A(-17, 0), A(-4, 0.8), A(8, -0.4)], [3.4, 3, 3], WOOD, 3); tube(L, [A(11, 2), A(24, 0.6)], [2.8, 2.2], WOOD, 3);
  }, { sep: WOOD[0] });
  st.part((L) => { for (const [x, a] of [[w / 2 + 4, 118], [w / 2 - 1, 104]]) { const q = P([x, -4]); tube(L, [P([x - 9, -3]), q], [3, 2.6], SOCK, 3, { flat: true }); tube(L, [P([x - 6, -3]), P([x - 4, -3.4])], 3, WINE, 2, { flat: true }); boot(L, q, a, BOOT); } });
  st.part((L) => {
    const x0 = -w / 2, m = sculpt(L, [[x0 - 2, 0], [x0, -h * 0.5], [x0 + w * 0.2, -h], [x0 + w * 0.42, -h * 0.82], [x0 + w * 0.62, -h * 0.94], [x0 + w * 0.86, -h * 0.5], [x0 + w + 3, 0]].map(P), CLOAK, { bevel: 3.4, base: 0.56, contrast: 0.7 });
    const pa = [[x0 + w * 0.26, -h * 0.72], [x0 + w * 0.42, -h * 0.66], [x0 + w * 0.4, -h * 0.3], [x0 + w * 0.24, -h * 0.34]].map(P); L.poly(pa, (x, y) => (m.a(x, y) ? STRAW[2] : 0));
    L.poly([[x0 + w * 0.6, 0], [x0 + w * 0.7, -h * 0.4], [x0 + w + 2, -h * 0.2], [x0 + w + 3, 0]].map(P), (x, y) => (m.a(x, y) ? DRESS[2] : 0));
    for (let i = 0; i < 3; i++) tube(L, [P([x0 + 2, -2 - i]), P([x0 - 5 - i * 2, -1.4])], [2, 1], i === 1 ? HAIR : HAIR_D, 3, { flat: true });
    hand(L, P([x0 + w * 0.5, -1.6]), 96, 'claw', SKIN);
  }, { sep: CLOAK[0] });
  let rb = [0, -h];
  if (o.hat) { const J = joint(P(o.hat.at), o.hat.a, 3); st.part((L) => hat(L, J), { sep: DRESS[0] }); rb = [o.hat.at[0] - 4, o.hat.at[1] - 3]; }
  if (o.dust) st.part((L) => { puff(L, P([-w / 2 - 6, -1]), 8, f.j, [BARK[3], BARK[4], HAIR_D[2]]); puff(L, P([w / 2 + 8, -1]), 7, f.j + 4, [BARK[3], BARK[4], HAIR_D[2]]); });
  return st.done({ keep: (c) => GLOW.has(c), fl: wicks, anch: { cloakN: [-w / 2 + 1, -3], cloakF: [-w / 2 + 3, -2], ribbon: rb, mid: [0, -h / 2] } });
}

const T = (v, j) => v[j];
function poseOf(f) {
  const p = base(), { name, j } = f; p.wave = j;
  if (name === 'idle') { p.y = T([0, 1, 2, 2, 1, 0, -1, -1], j); p.pitch = T([6, 6, 7, 9, 9, 8, 6, 5], j); p.kick = T([0, 2, 5, 6, 4, 0, -3, -2], j); p.lean = T([0, 0, -2, -3, -2, 0, 1, 1], j); p.hat = T([0, 0, 1, 2, 2, 1, 0, 0], j); p.head = j === 6 ? 1 : 0; }
  else if (name === 'fly') { p.y = T([0, 1, 1, 0, -1, -1, 0, 0], j); p.pitch = 2 + T([0, 1, 2, 1, 0, -1, -2, -1], j); p.lean = 16; p.kick = -14 + T([0, 2, 3, 2, 0, -2, -3, -2], j); p.hat = 12 + T([0, 1, 2, 1, 0, -1, 0, 0], j); p.stream = 3; p.flut = 1.5; p.flare = 2; }
  else if (name === 'cast') {
    p.near = T([[8, 2], [-3, -1], [-10, -6], [-13, -9], [-13.6, -10], [3, -14], [14, 1], [13.6, 4], [12, 6], [9, 7], null, null], j); p.nk = j >= 6 ? 'point' : 'claw';
    p.orb = T([1, 1, 2, 3, 3, 3, 0, 0, 0, 0, 0, 0], j); p.lean = T([0, -4, -9, -13, -14, -2, 12, 14, 10, 6, 2, 0], j); p.pitch = T([6, 8, 11, 14, 15, 8, 0, -1, 2, 4, 5, 6], j);
    p.head = j >= 2 && j <= 5 ? 1 : 0; p.hat = T([0, -2, -5, -7, -7, 0, 8, 9, 6, 3, 1, 0], j); p.kick = T([0, 4, 9, 12, 13, 4, -8, -10, -6, -3, 0, 0], j); p.y = T([0, 1, 2, 3, 3, 2, 0, -1, 0, 0, 0, 0], j);
  } else if (name === 'dive') {
    p.pitch = T([10, 20, 32, 42, 44, -14, -27, -27, -27, -6, 12, 9, 4, 6], j); p.lean = T([-4, -10, -16, -20, -21, 18, 34, 35, 34, 14, -8, -4, 3, 0], j); p.y = T([1, 3, 5, 7, 7, 4, 0, 0, 0, 0, 1, 1, 0, 0], j); p.x = T([0, -2, -4, -6, -6, 0, 3, 3, 3, 1, 0, 0, 0, 0], j);
    p.head = j >= 2 && j <= 8 ? 1 : 0; p.hat = T([0, -3, -6, -8, -8, 8, 24, 26, 24, 10, -6, -2, 4, 0], j); p.kick = T([4, 10, 18, 22, 24, -10, -34, -36, -34, -12, 12, 6, -4, 0], j);
    p.far = j >= 2 && j <= 4 ? T([0, 0, [4, -12], [2, -15], [1, -15.6]], j) : null; p.flare = T([1, 2, 2, 3, 3, 3, 3, 3, 3, 2, 1, 1, 1, 1], j); p.stream = j >= 5 && j <= 8 ? 4 : j < 5 ? -1 : 0; p.flut = j >= 5 && j <= 9 ? 2.5 : j >= 3 ? 1.5 : 0;
    p.hairUp = j >= 9 && j <= 10 ? 4 : 0;
  } else if (name === 'hurt') { p.x = -T([2, 5, 5, 3, 1], j); p.y = T([1, 3, 3, 1, 0], j); p.pitch = T([16, 28, 24, 14, 8], j); p.lean = -T([14, 28, 24, 12, 4], j); p.head = j < 4 ? 1 : 0; p.hat = -T([8, 18, 14, 6, 0], j); p.kick = T([14, 32, 28, 12, 2], j); p.near = j < 3 ? T([[2, -11], [-3, -14], [0, -12]], j) : null; p.hairUp = T([2, 5, 3, 1, 0], j); p.flare = 2; }
  else if (name === 'death') {
    p.head = 1; p.flare = j < 2 ? 3 : 0;
    if (j === 0) { p.x = -3; p.y = 3; p.pitch = 30; p.lean = -30; p.hat = -20; p.kick = 36; p.near = [-3, -14]; p.hairUp = 4; }
    else { // off the stick: she goes over backward, the hat after her, the besom away up and gone
      const q = j - 1; p.hip = T([[-5, -23], [-8, -21], [-7, -17], [-7, -16]], q); p.ta = T([204, 226, 242, 248], q); p.th = T([96, 112, 126, 138], q); p.sh = T([30, 52, 66, 44], q);
      p.near = T([[-5, -13], [3, -14.5], [-3, -14], [5, -13]], q); p.far = T([[6, -12], [-2, -14], [7, -12], [-3, -14]], q); p.hairUp = 6;
      p.hatAt = T([[4, -50], [7, -56], [6, -52], [5, -48]], q); p.hatA = T([200, 226, 250, 276], q); p.broom = q < 2 ? { at: T([[12, -36], [22, -48]], q), pitch: T([52, 96], q) } : null;
    }
  }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const vanish = (st, f, j) => (j < 2 ? paint(st, f, { ...base(), wave: j, lean: 14 + j * 12, near: [5 - j * 2, 3], nk: 'grip', kick: 10 + j * 8, hat: 6, y: j, flare: 2 }) : burst(st, f, { burst: j - 2 }));
const HEAPS = [[38, 9, { dust: 1, hat: { at: [-12, -32], a: 290 } }], [32, 15, { hat: { at: [-22, -17], a: 236 }, broom: { at: [36, -20], pitch: -38 } }], [35, 12, { hat: { at: [-28, -3], a: 200 }, broom: { at: [40, -3], pitch: 1 }, dust: 1, ember: 1 }], [34, 13, { hat: { at: [-28, -2], a: 182 }, broom: { at: [40, -3], pitch: 1 }, ember: 1, smoke: 1 }], [34, 13, { hat: { at: [-28, -2], a: 186 }, broom: { at: [40, -3], pitch: 1 }, smoke: 2 }]];

export function bakeKind() {
  const hexes = HEXES.map((px) => { const g = grid(px, XP), im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(INK); return { img: im, ox: 9, oy: 5 }; });
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      fly: clip(K, 'fly', 8, 5, key, { loop: true }),
      cast: clip(K, 'cast', 12, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4], key, { ev: { 6: 'hex' } }),
      dive: clip(K, 'dive', 14, [3, 3, 4, 10, 10, 3, 4, 4, 4, 5, 6, 6, 5, 4], key, { live: [6, 7, 8] }),
      vanish: clip(K, 'vanish', 6, [3, 3, 3, 4, 4, 5], (st, f) => vanish(st, f, f.j)),
      appear: clip(K, 'appear', 6, [5, 4, 4, 3, 3, 3], (st, f) => vanish(st, f, 5 - f.j)),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 4, 5, 5, 4, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { hex: hexes },
  };
}
