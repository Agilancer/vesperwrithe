// The Lich Priest (the Coven), remade from scratch. A mummified prelate in rotted pontificals: a bare skull with
// soul-light in its sockets under a tall mitre-crown, a crimson cope bordered in gold over a stained alb, a gold stole
// set with soul-stones, finger bones heavy with rings, and a crozier held out before him whose crook cradles a hard
// flame of soul-fire. He faces right, soles on y = 0. The stole's ends, the cope's tails and the mitre's lappets are
// cloth the game hangs on him (src/foes/redo/lichpriest.js): this painter gives their hoists (anch).
import { clip, joint, sculpt, drape, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 8, h: 56 };
const { FOES_DEAD: D, ENV } = PAL;
const COPE = ENV.carpet, LINEN = D.parch, ALB = dim(D.parch, 1), GOLD = ENV.gold, BONE = D.bone, SOUL = D.soul, MAR = D.marrow, IRON = ENV.iron, DUSTC = [ENV.bark[3], ENV.bark[4], D.parch[2]];
const LINEN_F = dim(LINEN, 2), BONE_F = dim(BONE, 2);
const GLOW = new Set([SOUL[3], SOUL[4], SOUL[5]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// ---------------------------------------------------------------- grids
// the skull (pivot: the top of the neck): v 0 the sockets dark, 1 the soul-light in them, 2 blazing
const SKULLS = [0, 1, 2].map((v) => grid(`
  ..4555544.
  .455555554
  .455555555
  .45mmm5mm5
  .45mSm5mSm
  .445mm5mm4
  ..44554m4.
  ..3445555.
  ..3t5t5t5.
  ...344554.
  ....3344..`, { 3: BONE[2], 4: BONE[3], 5: BONE[4], m: MAR[0], t: MAR[1], S: [MAR[1], SOUL[4], SOUL[5]][v] }));
const WP = { a: SOUL[2], b: SOUL[3], c: SOUL[4], d: SOUL[5], m: SOUL[0] };
const WISPS = [`
  ..............
  .......bccb...
  ..a...bcdddb..
  .aab.bcdmdmc..
  aabbbbcdddddc.
  .aab.bcdmmdc..
  ..a...bcddcb..
  .......bccb...`, `
  ..............
  .a.....bccb...
  aab...bcdddb..
  .abb.bcdmdmc..
  ..abbbcdddddc.
  .aabbbcdmmdc..
  aab...bcddcb..
  .a.....bccb...`, `
  ..............
  .......bccb...
  .aa...bcdddb..
  ..abbbcdmdmc..
  aabbbbcdddddc.
  ..abbbcdmmdc..
  .aa...bcddcb..
  .......bccb...`];
const LINK = grid(`
  .ccc.
  d...b
  .bbb.`, WP), CHEAD = grid(`
  ....cc.c.
  ..ccddc.c
  cddddddc.
  ..ccddc.c
  ....cc.c.`, WP);
const RELIQ = [0, 1].map((v) => grid(`
  ....G....
  ...gGg...
  ..gGGGg..
  .gggGggg.
  .gsSSSsg.
  .gSWWWSg.
  .gSWWWSg.
  .gsSSSsg.
  .ggggggg.
  ..hgggh..
  ...hhh...`, { g: GOLD[3], G: GOLD[5], h: GOLD[1], s: SOUL[2], S: SOUL[v ? 2 : 3], W: SOUL[v ? 4 : 5] }));

// ---------------------------------------------------------------- parts
function soulFlame(L, q, h, w, wob) {
  const [x, y] = q, shape = (k, c) => L.poly([[x - w * k, y], [x - w * 0.8 * k, y - h * 0.3 * k], [x - w * 0.3 * k + wob * 0.5, y - h * 0.65 * k], [x + wob, y - h * k], [x + w * 0.4 * k + wob * 0.5, y - h * 0.6 * k], [x + w * 0.9 * k, y - h * 0.28 * k], [x + w * k, y], [x + w * 0.5 * k, y + w * 0.6 * k], [x - w * 0.5 * k, y + w * 0.6 * k]], c);
  shape(1, SOUL[2]); shape(0.74, SOUL[3]); shape(0.46, SOUL[4]); if (w > 3) L.rect(R(x - 1), R(y - h * 0.16), 2, 2, SOUL[5]);
}
function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
// a hand of bare bone, a gold ring on it
function hand(L, q, ang, kind, S) {
  const J = joint(q, ang, 5);
  sculpt(L, J.pts([[-1, -1.7], [2.6, -2.1], [3.6, 0], [2.6, 2.1], [-1, 1.7]]), S, { bevel: 1, base: 0.68, contrast: 0.4 });
  const fan = kind === 'claw' ? [[-56, 6, 40], [-20, 7, 30], [14, 7, 26], [48, 6, 28]] : kind === 'point' ? [[-6, 9, 0], [34, 4, 80], [58, 4, 80]] : [[-20, 5, 70], [6, 5, 76], [30, 5, 80]];
  fan.forEach(([a0, l, bend], n) => { const b = J.at(3.4, a0 / 24), k1 = add(b, dir(J.a + a0), l * 0.55), tip = add(k1, dir(J.a + a0 + bend), l * 0.6); L.line(b[0], b[1], k1[0], k1[1], S[4]); L.line(k1[0], k1[1], tip[0], tip[1], S[3]); L.px(R(k1[0] - 0.5), R(k1[1] - 0.5), n === 1 ? GOLD[4] : S[5]); });
  const g = J.at(1.4, 0).map(R); L.px(g[0], g[1], GOLD[4]); L.px(g[0], g[1] - 1, GOLD[5]);
  return kind === 'point' ? add(J.at(3.4, -0.25), dir(J.a - 6), 10) : J.at(8, 0);
}
// the crozier: an iron staff with gold knops, a gold crook, the soul-flame in its curl (fl 0 out .. 3 swollen)
function crozier(L, J, foot, fl, j) {
  const top = foot + 60;
  tube(L, [J.at(foot, 0), J.at(foot + 30, 0.4), J.at(top, 0)], [2.2, 2.4, 2.4], IRON, 4);
  for (const s of [foot + 1, foot + 34, top - 1]) tube(L, [J.at(s, -2.4), J.at(s, 2.4)], 1.6, GOLD, 3, { flat: true });
  tube(L, [J.at(top, 0), J.at(top + 5, 0.4), J.at(top + 9, 2.8), J.at(top + 10, 6.2), J.at(top + 8, 9.2), J.at(top + 5, 9.6), J.at(top + 3.4, 7.4)], [2.6, 2.6, 2.4, 2.4, 2.2, 2, 1.4], GOLD, 3);
  if (fl) soulFlame(L, J.at(top + 3.6, 5.2), [0, 6, 9, 13][fl], [0, 2, 3, 4.4][fl], [1, -1, 1.6, -1.4][j & 3]);
  else { const c = J.at(top + 5, 5.2).map(R); L.px(c[0], c[1], MAR[1]); }
  return J.at(top + 5, 5.2);
}
// the mitre-crown (s up, t to the front): two horns of stained linen, a gold circlet with points, a soul-stone
function mitre(L, J) {
  const m = sculpt(L, J.pts([[0, -5.6], [0, 5.6], [6, 6.8], [12, 5.2], [17.6, 1.4], [19.4, 0], [17.6, -1.4], [12, -5.2], [6, -6.8]]), LINEN, { bevel: 2.4, base: 0.6, contrast: 0.6 });
  L.poly(J.pts([[2, -1.2], [2, 1.2], [17, 0.8], [17, -0.8]]), (x, y) => (m.a(x, y) ? (J.st(x, y)[1] < 0 ? GOLD[2] : GOLD[4]) : 0));
  L.poly(J.pts([[-0.6, -6.2], [-0.6, 6.2], [2.8, 6.6], [2.8, -6.6]]), (x, y) => (J.st(x, y)[0] > 1.6 ? GOLD[4] : GOLD[2]));
  for (const t of [-5, 0, 5]) L.poly(J.pts([[2.6, t - 1.4], [5.4, t], [2.6, t + 1.4]]), GOLD[5]);
  const g = J.at(9, 0).map(R); L.rect(g[0] - 1, g[1] - 1, 2, 3, SOUL[3]); L.px(g[0], g[1], SOUL[5]);
}

// ---------------------------------------------------------------- the pose of a key
const base = () => ({ hip: [-1, -33], lean: 6, nod: 0, near: [7, 13], nk: 'curl', grip: [20, -44], tip: [22, 0], glow: 1, eyes: 1, sway: 0, toes: [3, 0, -4, 0], d: 0, coil: 0, lash: 0, sparks: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(21.5, 2), SF = wT(22, 4), TN = add(SN, p.near);
  const free = p.staffFree, tip = free ? free.tip : p.tip, grip = free ? add(tip, dir(free.a), 40) : p.grip, JS = joint(P(grip), angOf(P(tip), P(grip)), 2), foot = -hypot(grip[0] - tip[0], grip[1] - tip[1]);
  const arm = (L, S, T, kind, far) => {
    const el = ikp(S, T, 10, 10, 1).mid, Rb = far ? LINEN_F : LINEN, Sk = far ? BONE_F : BONE;
    tube(L, [P(el), P(T)], 1.6, Sk, 3, { flat: true });
    st.limb(L, S, mix(S, el, 1.05), 3, 2.8, Rb, { belly: 0.08, bevel: 2, base: 0.56, contrast: 0.6 });
    const A = P(el), B = P(mix(el, T, 0.6)), M = mix(A, B, 0.55);   // a bell sleeve: it hangs from the elbow to a drooping point, its mouth a curve with the wrist bone inside
    sculpt(L, [add(A, [-2, -2.6]), add(B, [0, -2.8]), add(B, [1.6, 0.6]), add(B, [1, 4]), add(M, [1.6, 9]), add(M, [-1.4, 12]), add(A, [-3, 4])], Rb, { bevel: 2, base: 0.6, contrast: 0.62 });
    L.line(M[0] - 1, M[1] + 1, M[0] - 1, M[1] + 10, Rb[1]); L.line(A[0] + 1, A[1] + 2, A[0], A[1] + 7, Rb[1]);
    L.poly([add(B, [0.6, -1.6]), add(B, [1.8, 1]), add(B, [1.2, 4]), add(M, [2, 8]), add(B, [-0.6, 3]), add(B, [-0.8, 0])], MAR[0]); L.line(B[0] + 1, B[1] - 2, M[0] + 2, M[1] + 8, far ? GOLD[2] : GOLD[4]);
    tube(L, [B, P(T)], 1.6, Sk, 3, { flat: true });
    return hand(L, P(T), angOf(P(el), P(T)), kind, Sk);
  };
  // ---- the crozier and the far arm
  let flameAt = tip, ft = TN;
  st.part((L) => { flameAt = W(crozier(L, JS, foot, p.glow, j)); if (!free) arm(L, SF, grip, 'curl', true); }, { sep: IRON[0] });
  // ---- the alb: stained linen in long folds, rotted at the hem
  const toe = (L, x, up, far) => { const q = P([x, -up]).map(R); L.rect(q[0] - 1, q[1] - 3, 6, 3, COPE[far ? 1 : 2]); L.rect(q[0] + 1, q[1] - 3, 4, 1, far ? COPE[2] : GOLD[3]); L.rect(q[0] - 1, q[1] - 1, 7, 1, COPE[0]); };
  st.part((L) => { toe(L, p.toes[2], p.toes[3], true); if (!p.toeFront) toe(L, p.toes[0], p.toes[1], false); });
  st.part((L) => {
    const hu = p.hemUp || 0, top = [JT.at(2, -7), JT.at(1, -2.4), JT.at(1, 2.4), JT.at(2, 7)], hw = [[-12 - p.d + p.sway, -1 - hu], [-5 + p.sway * 0.6, -hu * 0.7], [2 + p.sway * 0.6, -hu * 0.6], [9 + p.d + p.sway, -2 - hu * 0.4]], hem = hw.map(P);
    drape(L, top, hem, ALB, { folds: 4, depth: 0.2, base: 0.56, lean: 0.12, phase: p.sway * 0.2 });
    for (const [u, n] of [[0.16, 5], [0.42, 3], [0.6, 6], [0.86, 4]]) { const q = P(mix(hw[0], hw[3], u)); L.poly([[q[0] - 1.6, q[1] + 2], [q[0], q[1] - n], [q[0] + 1.6, q[1] + 2]], 0); }   // rents in the hem
    if (p.knee) { const q = P([p.knee[0], -18]); sculpt(L, [[q[0] - 2.5, q[1] - 6], [q[0] + 2, q[1] - 5], [q[0] + 3.2, q[1] + 1], [q[0] + 1.5, q[1] + 8], [q[0] - 2, q[1] + 7]], ALB, { bevel: 2, base: p.knee[1] ? 0.76 : 0.64, contrast: 0.5 }); }
    if (p.toeFront) toe(L, p.toes[0], p.toes[1], false);
  }, { sep: ALB[0] });
  // ---- the breast of the alb, the cope over his back and shoulders, the stole
  st.part((L) => { sculpt(L, JT.pts([[0, -6], [10, -6], [20, -5], [24, -1.5], [23.4, 3.4], [18, 6], [10, 6.6], [0, 7]]), ALB, { bevel: 3.4, base: 0.6, contrast: 0.6 }); }, { sep: ALB[0] });
  const tails = [[-14 - p.d * 0.6 + p.sway, -10], [-9 + p.sway * 0.6, -15]];
  st.part((L) => {
    const edge = [JT.at(19.4, 6.8), JT.at(15, 3.4), JT.at(8, 0), JT.at(1, -2.4), P([-5 + p.sway * 0.5, -17])];
    const m = sculpt(L, [JT.at(24.4, -3), JT.at(23.6, 3.6), ...edge, P(tails[0]), P([-13 + p.sway * 0.3, -26]), JT.at(8, -8.8), JT.at(18, -7.8)], COPE, { bevel: 4, base: 0.54, contrast: 0.68, dome: 0.1 });
    for (let i = 0; i + 1 < edge.length; i++) { L.line(edge[i][0], edge[i][1], edge[i + 1][0], edge[i + 1][1], GOLD[3]); L.line(edge[i][0] - 1, edge[i][1], edge[i + 1][0] - 1, edge[i + 1][1], GOLD[1]); }
    const h0 = edge[4], h1 = P(tails[0]); L.line(h0[0], h0[1], h1[0], h1[1], GOLD[2]);
    for (const [s, t] of [[14, -5], [7, -5.6]]) { const q = JT.at(s, t).map(R); if (m.a(q[0], q[1]) && m.a(q[0] + 2, q[1] + 2)) { L.rect(q[0], q[1] - 1, 1, 4, GOLD[2]); L.rect(q[0] - 1, q[1], 3, 1, GOLD[2]); } }   // crosses worked in the cloth, worn dull
    const c = JT.at(19.8, 5).map(R); L.rect(c[0] - 1, c[1] - 1, 4, 4, GOLD[4]); L.rect(c[0], c[1], 2, 2, SOUL[4]);   // the morse
    tube(L, [JT.at(18, 6.2), JT.at(10, 6.4), JT.at(2.4, 6)], 2.4, GOLD, 3, { flat: true });
    for (const s of [6, 11, 15]) { const q = JT.at(s, 6).map(R); L.rect(q[0], q[1], 2, 2, SOUL[s === 11 ? 5 : 3]); }
  }, { sep: COPE[0] });
  // ---- the skull and the mitre
  const N = add(wT(24.6, 2.4), [p.nod * 0.12, 0]), JH = joint(P(add(N, [0.6, -10.4])), 182 - p.nod * 0.5, 3);
  st.part((L) => { tube(L, [P(wT(23, 2)), P(add(N, [0, -1]))], 2, BONE, 2, { flat: true }); st.stamp(L, SKULLS[p.eyes], [4, 10], N); }, { sep: BONE[0] });
  st.part((L) => mitre(L, JH), { sep: LINEN[0] });
  // ---- the near arm; soul-links coiled on it, or run out from the fist
  st.part((L) => { ft = W(arm(L, SN, TN, p.nk, false)); }, { sep: LINEN[0] });
  if (p.coil) st.part((L) => { for (let i = 0; i < p.coil; i++) st.stamp(L, LINK, [2, 1], add(TN, [-1 + (i & 1), 3 + i * 3])); });
  if (p.lash) st.part((L) => { for (let i = 0; i < p.lash; i++) st.stamp(L, LINK, [2, 1], add(TN, [5 + i * 5, (i & 1) - 1])); });
  if (p.sparks) st.part((L) => { soulFlame(L, P(add(TN, [1, -5])), 4 + p.sparks * 2, 1.6 + p.sparks * 0.6, j & 1 ? 1 : -1); if (p.sparks > 1) soulFlame(L, P(add(TN, [6, -9])), 5, 1.8, j & 1 ? -1 : 1); });
  if (p.dust) st.part((L) => { puff(L, P([-12, -1]), 6, j, DUSTC); puff(L, P([12, -1]), 5, j + 3, DUSTC); });
  st.aim(f.name === 'cast' ? flameAt : add(TN, [4, 0]));
  return st.done({ keep: (c) => GLOW.has(c), anch: { stoleN: wT(2.4, 6), stoleF: wT(2.4, 3), copeN: tails[0], copeF: tails[1], lapN: W(JH.at(1, -5.4)), lapF: W(JH.at(1.6, -3.6)), ward: [15, -44] } });
}
// he goes into soul-fire from the feet up: v 1 the hem gone, 2 only head and shoulders left, and those all light
function sink(d, v) {
  const fr = d.F, im = fr.img.d ? fr.img : fr.img.img, w = im.w, h = im.h, src = im.d.slice(), cut = fr.oy - (v > 1 ? 44 : 20), at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : src[y * w + x]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = at(x, y); if (!c) continue; const line = cut + (((x >> 1) * 13) % 7) - 3, edge = !at(x - 1, y) || !at(x + 1, y) || !at(x, y - 1) || !at(x, y + 1);
    const yb = cut - [1, 3, 6, 4, 2, 0, 2, 5, 8, 5, 3, 1][x % 12] - (((x / 12) | 0) & 1) * 2 + (line - cut) * 0;   // small tongues of soul-fire eating upward
    im.d[y * w + x] = y > yb ? 0 : y > yb - 2 ? SOUL[5] : y > yb - 4 ? SOUL[4] : y > yb - 6 ? SOUL[3] : v > 1 ? (edge ? SOUL[4] : SOUL[1]) : c;
  }
  return d;
}
function wisps(st, f, v) {
  const { P } = st;
  st.part((L) => { for (const [x, y, h, w] of [[[-4, -8, 22, 5], [5, -30, 18, 4], [-2, -52, 12, 3]], [[-5, -20, 16, 4], [4, -44, 12, 3], [-1, -64, 8, 2]], [[-4, -36, 10, 2.6], [3, -58, 7, 2], [0, -74, 5, 1.4]]][v]) soulFlame(L, P([x, y]), h, w, (v + x) & 1 ? 2 : -2); });
  const off = [0, -300]; return st.done({ keep: (c) => GLOW.has(c), anch: { stoleN: off, stoleF: off, copeN: off, copeF: off, lapN: off, lapF: off, ward: [0, -40] } });
}
// fallen: the cope in a heap, its gold border about it; the skull against it, the mitre rolled off, the crozier down
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => crozier(L, joint(P([-26, -2]), 92, 2), 0, 0, 0), { sep: IRON[0] });
  st.part((L) => {
    const top = [[x0, -h * 0.5], [x0 + w * 0.24, -h], [x0 + w * 0.52, -h * 0.84], [x0 + w * 0.78, -h * 0.66], [x0 + w + 2, -h * 0.3]].map(P), hem = [[x0 - 3, 0], [x0 + w * 0.2, 0], [x0 + w * 0.5, 0], [x0 + w * 0.78, 0], [x0 + w + 4, 0]].map(P);
    drape(L, top, hem, COPE, { folds: 4, depth: 0.4, base: 0.54, trim: GOLD, trimW: 2 });
    sculpt(L, [[x0 + w * 0.56, -h * 0.5], [x0 + w * 0.8, -h * 0.5], [x0 + w + 8, -2], [x0 + w + 8, 0], [x0 + w * 0.6, 0]].map(P), ALB, { bevel: 2, base: 0.6, contrast: 0.5 });
    hand(L, P([x0 + w * 0.34, -1.6]), 98, 'claw', BONE);
  }, { sep: COPE[0] });
  st.part((L) => st.stamp(L, SKULLS[o.eyes || 0], [4, 10], o.skull), { sep: BONE[0] });
  st.part((L) => mitre(L, joint(P(o.mitre.at), o.mitre.a, 3)), { sep: LINEN[0] });
  if (o.soul) st.part((L) => soulFlame(L, P([o.skull[0] + 1, -h - 6 - o.soul * 10]), [0, 14, 13, 9, 5][o.soul], [0, 4.4, 3.4, 2.4, 1.6][o.soul], o.soul & 1 ? 2 : -2));
  if (o.dust) st.part((L) => { puff(L, P([x0 - 6, -1]), 7, f.j, DUSTC); puff(L, P([x0 + w + 12, -1]), 6, f.j + 4, DUSTC); });
  return st.done({ keep: (c) => GLOW.has(c), anch: { stoleN: [x0 + w * 0.4, -2], stoleF: [x0 + w * 0.5, -2], copeN: [x0 + 1, -3], copeF: [x0 + 4, -2], lapN: add(o.mitre.at, [-2, -1]), lapF: add(o.mitre.at, [-1, -2]), ward: [0, -8] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1], STRIDE = 3;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 2; return b; }   // the walk run backward, upright
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-1, -33 + b]; p.near = [7 + T([0, 0, 1, 1, 1, 0, 0, 0], j), 13 - b]; p.nk = j >= 4 && j <= 6 ? 'claw' : 'curl'; p.grip = [20, -44 + b]; p.eyes = j === 3 ? 2 : 1; p.nod = T([0, 0, 2, 4, 4, 2, 0, 0], j); p.glow = j & 2 ? 2 : 1; }
  else if (name === 'walk') {
    const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-1, -33 - b]; p.lean = 10; p.nod = 6; p.sway = STEP[(j + 7) % 8] * 0.9; p.toeFront = STEP[j] >= 1;
    p.knee = STEP[j] >= 1 ? [3 + STRIDE * STEP[j] * 0.5, 1] : STEP[q] >= 1 ? [1 + STRIDE * STEP[q] * 0.5, 0] : null; p.toes = [2 + STRIDE * STEP[j], LIFT[j], -3 + STRIDE * STEP[q], LIFT[q]];
    p.tip = [22 + STRIDE * STEP[q], -LIFT[q] * 1.6]; p.grip = [20 + STRIDE * STEP[q] * 0.3, -44 - b - LIFT[q]]; p.near = [6 - STEP[j], 13];
  } else if (name === 'cast') {   // the crozier lifted, its flame swollen; two wisps let go of it
    p.tip = T([[22, 0], [22, -3], [21, -8], [20, -11], [20, -11], [22, -6], [24, 0], [24, 0], [23, 0], [22, 0], [22, 0], [22, 0]], j); p.grip = T([[20, -44], [20, -47], [19, -51], [18, -53], [18, -53], [20, -49], [22, -42], [22, -42], [21, -43], [20, -44], [20, -44], [20, -44]], j);
    p.near = T([[8, 10], [10, 4], [11, -3], [11, -7], [11, -7.6], [12, -2], [12, 8], [11, 10], [9, 12], [8, 13], [7, 13], [7, 13]], j); p.nk = j >= 1 && j <= 6 ? 'claw' : 'curl'; p.sparks = T([0, 0, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0], j);
    p.glow = T([1, 2, 2, 3, 3, 3, 1, 1, 1, 1, 1, 1], j); p.lean = T([6, 3, -1, -4, -5, 2, 14, 15, 12, 9, 7, 6], j); p.nod = T([0, -4, -8, -12, -12, 0, 12, 12, 8, 4, 2, 0], j); p.eyes = j >= 2 && j <= 7 ? 2 : 1; p.dust = j === 6;
  } else if (name === 'chain') {   // the fist drawn back to the hip, links coiling on it; then thrown out low, and hauled on
    p.near = T([[8, 10], [3, 9], [-3, 8], [-6, 7], [-6.6, 6.6], [6, 8], [17, 7], [18, 7.4], [16, 8], [12, 9], [9, 11], [8, 12], [7, 13]], j); p.nk = j >= 6 && j <= 8 ? 'claw' : 'curl';
    p.coil = T([0, 1, 2, 3, 3, 2, 0, 0, 0, 0, 0, 0, 0], j); p.lash = T([0, 0, 0, 0, 0, 1, 3, 3, 3, 2, 0, 0, 0], j); p.lean = T([6, 2, -4, -8, -9, 6, 22, 18, 8, 0, 3, 5, 6], j); p.nod = T([0, 2, 6, 10, 10, 6, 16, 12, 4, -4, 0, 0, 0], j);
    const hx = T([0, -1, -2, -3, -3, 0, 3, 3, 1, -1, 0, 0, 0], j); p.hip = [-1 + hx, -33 + T([0, 0, 1, 2, 2, 1, 3, 2, 1, 0, 0, 0, 0], j)]; p.grip = [20 + hx * 0.5, -44]; p.eyes = j >= 2 && j <= 9 ? 2 : 1; p.glow = j >= 3 && j <= 8 ? 2 : 1; p.toes = [3 + (j >= 6 && j <= 8 ? 4 : 0), 0, -4, 0];
  } else if (name === 'ward') {   // his open hand lifted, soul-fire on the palm: the reliquary is called
    p.near = T([[8, 8], [10, 0], [11, -7], [11, -9], [11, -9], [11, -8], [10, 2], [8, 11]], j); p.nk = j >= 1 && j <= 6 ? 'claw' : 'curl'; p.sparks = T([0, 1, 2, 2, 1, 0, 0, 0], j);
    p.lean = T([6, 4, 2, 1, 1, 2, 4, 6], j); p.nod = T([0, 4, 8, 10, 10, 8, 4, 0], j); p.eyes = j >= 1 && j <= 5 ? 2 : 1; p.glow = j >= 1 && j <= 5 ? 3 : 1;
  } else if (name === 'vanish') { p.near = [4, 2]; p.lean = 10; p.nod = 12; p.eyes = 2; p.glow = 3; }
  else if (name === 'hurt') {
    p.hip = [-1 - T([1, 3, 3, 2, 0], j), -33]; p.lean = 6 - T([8, 18, 15, 8, 2], j); p.nod = -T([6, 16, 12, 6, 0], j); p.near = T([[10, -4], [5, -13], [8, -9], [8, 4], [7, 11]], j); p.nk = j < 3 ? 'claw' : 'curl';
    p.grip = [20 - T([1, 4, 4, 2, 0], j), -44]; p.eyes = 2; p.glow = j < 3 ? 0 : 1; p.sway = -T([1, 2, 2, 1, 0], j); p.toes = [3 - T([0, 3, 3, 1, 0], j), T([0, 2, 0, 0, 0], j), -4, 0];
  } else if (name === 'death') {
    p.eyes = j < 2 ? 2 : j < 4 ? 1 : 0; p.glow = j < 2 ? 1 : 0; p.nk = 'claw'; p.hip = T([[-4, -33], [-4, -32], [-2, -22], [-1, -14], [0, -10]], j); p.lean = T([-10, -5, 20, 48, 74], j); p.nod = T([-14, -6, 10, 14, 16], j); p.d = T([0, 0, 3, 6, 8], j);
    p.near = T([[5, -13], [6, 5], [12, 12], [13, 12], [12, 8]], j); if (j < 2) { p.grip = T([[17, -44], [18, -43]], j); p.tip = [24, 0]; } else p.staffFree = { tip: [26, 0], a: T([0, 0, 158, 128, 102], j) };
  } else if (name === 'jump') { p.hip = [-1, T([-27, -35, -33], j)]; p.lean = T([22, 2, 12], j); p.nod = T([12, -6, 8], j); p.d = T([3, -1, 3], j); p.hemUp = T([0, 3, 8], j); p.sway = T([0, -2, 0], j); p.tip = T([[22, 0], [20, -9], [21, -5]], j); p.grip = T([[20, -40], [19, -50], [19, -48]], j); p.near = T([[8, 12], [10, 6], [8, -5]], j); p.nk = j ? 'claw' : 'curl'; p.eyes = 2; }
  else if (name === 'land') { p.hip = [-1, T([-26, -30], j)]; p.lean = T([24, 14], j); p.nod = T([14, 8], j); p.d = T([4, 2], j); p.grip = [20, T([-38, -41], j)]; p.near = T([[10, 13], [8, 13]], j); p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const gone = (st, f, j) => (j < 3 ? (j ? sink(key(st, { ...f, name: 'vanish' }), j) : key(st, { ...f, name: 'vanish' })) : wisps(st, f, j - 3));
const HEAPS = [[34, 17, { dust: 1, eyes: 1, skull: [20, -8], mitre: { at: [26, -20], a: 150 } }], [38, 13, { soul: 1, skull: [22, -1], mitre: { at: [32, -8], a: 112 } }], [36, 14, { soul: 2, skull: [22, 0], mitre: { at: [34, -5], a: 96 } }], [36, 14, { soul: 3, skull: [22, 0], mitre: { at: [34, -5], a: 96 } }], [36, 14, { soul: 4, skull: [22, 0], mitre: { at: [34, -5], a: 96 } }]];

const shot = (g, ox, oy) => { const im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(INK); return { img: im, ox, oy }; };
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 6, key, { loop: true }),
      back: clip(K, 'back', 8, 6, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      cast: clip(K, 'cast', 12, [3, 3, 4, 9, 9, 3, 4, 4, 4, 4, 4, 4], key, { ev: { 6: 'wisps' } }),
      chain: clip(K, 'chain', 13, [3, 3, 4, 9, 9, 3, 4, 6, 6, 6, 4, 4, 4], key, { ev: { 6: 'lash' } }),
      ward: clip(K, 'ward', 8, [3, 4, 5, 6, 6, 4, 4, 4], key, { ev: { 3: 'reliq' } }),
      vanish: clip(K, 'vanish', 6, [4, 4, 4, 4, 4, 4], (st, f) => gone(st, f, f.j)),
      appear: clip(K, 'appear', 6, [4, 4, 4, 4, 4, 5], (st, f) => gone(st, f, 5 - f.j)),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { wisp: WISPS.map((t) => shot(grid(t, WP), 9, 5)), link: [shot(LINK, 3, 2)], chead: [shot(CHEAD, 5, 3)], reliq: RELIQ.map((g) => shot(g, 5, 6)) },
  };
}
