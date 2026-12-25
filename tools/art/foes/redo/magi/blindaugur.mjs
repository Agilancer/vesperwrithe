// The Blind Augur (the magi of Phobos), remade from scratch. A stately blind seer of Dukes' Row, tall and very still:
// a long pale gown with hanging sleeves, a stole worked in gold, his eyes bound with a red silk band and a third eye
// of light open on his brow, bare feet, one hand always reaching ahead of him, and a staff that bears a great eye in
// a gold ring. He faces right, soles on y = 0. The sleeves' ends, the blindfold's long tails and the stole are cloth
// the game hangs on him (src/foes/redo/blindaugur.js): this painter gives their hoists (anch).
import { BLIND, over, eyes } from '../_visages3.mjs';
import { clip, joint, sculpt, drape, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 8, h: 56 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const GOWN = G.linen, GOLD = ENV.gold, HOLY = G.holy, SILK = G.motley, SKIN = D.skin, DUSTC = [ENV.bark[3], ENV.bark[4], G.linen[2]];
const GOWN_F = dim(GOWN, 1), SKIN_F = dim(SKIN, 2);
const GLOW = new Set([HOLY[3], HOLY[4]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// his head, on Lord Straker's skull (../_visages3.mjs): shaven, the eyes bound over, the third eye on his brow; v its light
const HEADS = [0, 1, 2].map((v) => over(BLIND(SKIN)('level', 'n'), 3, 1, `
  .........o..
  ........oTo.
  .........o..
  .............
  .rRRRRRRRRRRRR
  rrRRRRRRRRRRRr`, { r: SILK[1], R: SILK[3], o: v ? SKIN[2] : SKIN[3], T: [SKIN[1], HOLY[3], HOLY[4]][v] }).g);
// the great eye on the staff: v 0 its lid down, 1 open, 2 blazing
// (9 x 13, larger than his hand: it is the whole of him), looking back, ahead and on
function eyeImg(v, look) {
  const im = new Img(13, 9);
  for (let y = 0; y < 9; y++) for (let x = 0; x < 13; x++) {
    const d = ((x - 6) / 6.5) ** 2 + ((y - 4) / 4.5) ** 2; if (d > 1) continue;
    const ring = d > 0.6, ix = x - 6 - look * 2, iy = y - 4, iris = Math.abs(ix) <= 2 && Math.abs(iy) <= 2 && Math.abs(ix) + Math.abs(iy) < 4, pup = (ix === 0 || ix === -1) && (iy === 0 || iy === -1);
    im.px(x, y, ring ? (y < 4 ? GOLD[4] : GOLD[3]) : v === 0 ? (y < 5 ? GOLD[4] : y === 5 ? GOLD[1] : GOWN[4]) : pup ? (v > 1 ? HOLY[4] : GOLD[0]) : iris ? HOLY[v > 1 ? 3 : 2] : v > 1 ? HOLY[4] : GOWN[4]);
  }
  return im;
}
const EYES = [0, 1, 2].map((v) => [-1, 0, 1].map((l) => eyeImg(v, l)));

function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
function staff(L, J, foot, v, j) {
  const top = foot + 58; tube(L, [J.at(foot, 0), J.at(top, 0)], [2, 2.2], dim(GOLD, 1), 3); for (const s of [foot + 2, foot + 30, top - 2]) tube(L, [J.at(s, -2.2), J.at(s, 2.2)], 1.4, GOLD, 4, { flat: true });
  const c = J.at(top + 6, 0).map(R); L.blit(EYES[v][[1, 2, 2, 1, 0, 0, 1, 1][j & 7]], c[0] - 6, c[1] - 4);
  if (v > 1) for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.28 + (j & 1) * 0.5, r0 = 9, r1 = 12 + (i & 1) * 3; L.line(R(c[0] + Math.cos(a) * r0), R(c[1] + Math.sin(a) * r0 * 0.8), R(c[0] + Math.cos(a) * r1), R(c[1] + Math.sin(a) * r1 * 0.8), i & 1 ? HOLY[3] : HOLY[4]); }
  return J.at(top + 5, 0);
}

const base = () => ({ hip: [-1, -34], lean: 2, nod: 0, near: [13, 9], grip: [16, -44], tip: [17, 0], eye: 1, third: 1, sway: 0, toes: [3, 0, -4, 0], d: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(22, 2), SF = wT(22.4, 4), TN = add(SN, p.near);
  const free = p.staffFree, tip = free ? free.tip : p.tip, grip = free ? add(tip, dir(free.a), 44) : p.grip, JS = joint(P(grip), angOf(P(tip), P(grip)), 2), foot = -hypot(grip[0] - tip[0], grip[1] - tip[1]);
  let wN = TN, eyeAt = tip;
  const arm = (L, S, T, far) => {
    const el = ikp(S, T, 10, 10, 1).mid, Rb = far ? GOWN_F : GOWN, Sk = far ? SKIN_F : SKIN;
    st.limb(L, el, T, 1.7, 1.3, Sk, { bevel: 1.1, base: 0.64, contrast: 0.5 }); st.limb(L, S, mix(S, el, 1.05), 3, 2.6, Rb, { belly: 0.08, bevel: 2, base: 0.6, contrast: 0.56 });
    const A = P(el), B = P(mix(el, T, 0.6)), M = mix(A, B, 0.55);   // a long sleeve, hanging in folds from the elbow to a point
    sculpt(L, [add(A, [-2, -2.6]), add(B, [0, -2.6]), add(B, [1.4, 1]), add(B, [0.6, 5]), add(M, [1, 12]), add(M, [-2, 15]), add(A, [-3, 4])], Rb, { bevel: 2, base: 0.6, contrast: 0.56 });
    L.line(M[0] - 1, M[1] + 1, M[0] - 1, M[1] + 12, Rb[1]); L.line(A[0] + 1, A[1] + 2, A[0], A[1] + 8, Rb[1]); L.line(B[0] + 1, B[1] - 2, M[0] + 1, M[1] + 11, far ? GOLD[2] : GOLD[4]);
    const J = joint(P(T), angOf(P(el), P(T)), 5); sculpt(L, J.pts([[-1, -1.6], [2.6, -2], [3.6, 0], [2.6, 2], [-1, 1.6]]), Sk, { bevel: 1, base: 0.7, contrast: 0.4 });
    if (!far) for (const [a0, l] of [[-30, 6], [-8, 7], [14, 7], [36, 5]]) { const b = J.at(3.2, a0 / 24), t = add(b, dir(J.a + a0), l); L.line(R(b[0]), R(b[1]), R(t[0]), R(t[1]), Sk[4]); L.px(R(t[0]), R(t[1]), Sk[5]); }   // the fingers spread, feeling the air
    return W(add(M, [-1, 14]));
  };
  st.part((L) => { eyeAt = W(staff(L, JS, foot, p.eye, j)); if (!free) arm(L, SF, grip, true); }, { sep: GOLD[0] });
  // ---- the gown: pale, in long still folds to his bare feet
  const toe = (L, x, up, far) => { const q = P([x, -up]).map(R), S = far ? SKIN_F : SKIN; L.rect(q[0] - 1, q[1] - 2, 6, 2, S[3]); L.rect(q[0] + 2, q[1] - 3, 3, 1, S[4]); L.px(q[0] + 5, q[1] - 1, S[4]); L.rect(q[0] - 1, q[1] - 1, 5, 1, S[2]); };
  st.part((L) => { toe(L, p.toes[2], p.toes[3], true); if (!p.toeFront) toe(L, p.toes[0], p.toes[1], false); });
  st.part((L) => {
    const top = [JT.at(2, -6.4), JT.at(1, -2.2), JT.at(1, 2.2), JT.at(2, 6.4)], hem = [[-11 - p.d + p.sway, -2], [-5 + p.sway * 0.6, -1], [2 + p.sway * 0.6, -1], [8 + p.d + p.sway, -3]].map(P);
    const dm = drape(L, top, hem, GOWN, { folds: 3, depth: 0.3, base: 0.62, lean: 0.1, trim: dim(GOLD, 1), trimW: 2, phase: p.sway * 0.2 }), on = (x, y) => !dm || !dm.a || dm.a(x, y);
    L.poly([JT.at(2, -6.4), JT.at(1, -3.4), add(hem[0], [5, -3]), add(hem[0], [0, -3])], (x, y) => (on(x, y) ? GOWN[2] : 0));
    for (const [t, k, dx] of [[-1, 1, 0], [3.4, 2, 1]]) { const a = JT.at(0, t), b = add(hem[k], [dx, -3]); for (const o of [0, 1]) L.line(R(a[0]) + o, R(a[1]), R(b[0]) + o, R(b[1]), GOWN[o ? 2 : 1]); }
    if (p.knee) { const q = P([p.knee[0], -18]); sculpt(L, [[q[0] - 2.5, q[1] - 6], [q[0] + 2, q[1] - 5], [q[0] + 3.2, q[1] + 1], [q[0] + 1.5, q[1] + 8], [q[0] - 2, q[1] + 7]], GOWN, { bevel: 2, base: p.knee[1] ? 0.8 : 0.68, contrast: 0.4 }); }
    if (p.toeFront) toe(L, p.toes[0], p.toes[1], false);
  }, { sep: GOWN[0] });
  st.part((L) => {
    sculpt(L, JT.pts([[0, -6.4], [10, -6], [20, -5.2], [25, -1.5], [24.2, 3.2], [19, 5.6], [10, 6.2], [0, 6.6]]), GOWN, { bevel: 3.4, base: 0.64, contrast: 0.56 });
    L.poly(JT.pts([[0.6, -6.6], [2.6, -6.4], [2.2, 6.4], [0.4, 6.8]]), GOLD[3]);
    // the stole: gold on dark silk, down from the shoulder
    tube(L, [JT.at(24, 3.6), JT.at(14, 5.4), JT.at(2.4, 5.2)], [3, 3.4, 3.4], SILK, 2, { flat: true }); for (const s of [5, 9, 13, 17, 21]) { const q = JT.at(s, 5 - (s > 15 ? (s - 15) * 0.16 : 0)).map(R); L.rect(q[0] - 1, q[1], 3, 1, GOLD[4]); L.px(q[0], q[1] - 1, GOLD[5]); L.px(q[0], q[1] + 1, GOLD[3]); }
    tube(L, [JT.at(24, -1), JT.at(15, -4.6), JT.at(6, -5.6)], [2.4, 2.6, 2.4], dim(SILK, 1), 2, { flat: true });
  }, { sep: GOWN[0] });
  // ---- the head
  const N = add(wT(25.4, 2.2), [p.nod * 0.12, 0]);
  st.part((L) => { tube(L, [P(wT(24, 2)), P(add(N, [0, -1]))], 2.4, SKIN, 2, { flat: true }); st.stamp(L, HEADS[p.third], [11, 11], N); }, { sep: SKIN[0] });
  // ---- the hand that reaches ahead
  st.part((L) => { wN = arm(L, SN, TN, false); }, { sep: GOWN[0] });
  if (p.dust) st.part((L) => { puff(L, P([-12, -1]), 6, j, DUSTC); puff(L, P([12, -1]), 5, j + 3, DUSTC); });
  st.aim(eyeAt);
  return st.done({ keep: (c) => GLOW.has(c) || eyes(c), anch: { sleeve: wN, band: add(N, [-8, -7]), band2: add(N, [-8, -6]), stole: wT(2.4, 5.2) } });
}
// fallen: the pale gown in a long heap, the silk band come loose across it, the staff down, its eye shut
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => staff(L, joint(P([-26, -2]), 92, 2), 0, 0, 0), { sep: GOLD[0] });
  st.part((L) => {
    const top = [[x0, -h * 0.5], [x0 + w * 0.24, -h], [x0 + w * 0.52, -h * 0.84], [x0 + w * 0.78, -h * 0.66], [x0 + w + 2, -h * 0.3]].map(P), hem = [[x0 - 3, 0], [x0 + w * 0.2, 0], [x0 + w * 0.5, 0], [x0 + w * 0.78, 0], [x0 + w + 4, 0]].map(P);
    drape(L, top, hem, GOWN, { folds: 4, depth: 0.26, base: 0.6, trim: dim(GOLD, 1), trimW: 2 });
    tube(L, [P([x0 + w * 0.2, -h * 0.9]), P([x0 + w * 0.36, -h * 0.5]), P([x0 + w * 0.3, -1])], 3, SILK, 2, { flat: true }); for (const v of [0.8, 0.5, 0.2]) { const q = P([x0 + w * 0.3, -h * v]).map(R); L.rect(q[0], q[1], 3, 1, GOLD[4]); }
    tube(L, [P([x0 + w * 0.6, -h * 0.8]), P([x0 + w * 0.8, -h * 0.5]), P([x0 + w + 8, -2])], [2, 2, 1], dim(SILK, -1), 3, { flat: true });
  }, { sep: GOWN[0] });
  st.part((L) => st.stamp(L, HEADS[0], [11, 11], o.head), { sep: SKIN[0] });
  if (o.dust) st.part((L) => { puff(L, P([x0 - 6, -1]), 7, f.j, DUSTC); puff(L, P([x0 + w + 12, -1]), 6, f.j + 4, DUSTC); });
  return st.done({ keep: (c) => GLOW.has(c) || eyes(c), anch: { sleeve: [x0 + w * 0.5, -2], band: add(o.head, [-8, -7]), band2: add(o.head, [-7, -6]), stole: [x0 + w * 0.3, -2] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1], STRIDE = 2.5;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 0; return b; }
  if (name === 'idle') { const b = T([0, 0, 0, 1, 1, 1, 0, 0], j); p.hip = [-1, -34 + b]; p.grip = [16, -44 + b]; p.near = [13 + T([0, 0, 1, 2, 2, 1, 0, 0], j), 9 - b + T([0, -1, -1, 0, 0, 1, 1, 0], j)]; p.third = j >= 3 && j <= 5 ? 2 : 1; p.eye = j === 7 ? 0 : 1; p.nod = T([0, 0, -2, -3, -3, -2, 0, 0], j); }
  else if (name === 'walk') {
    const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j) * 0.5; p.hip = [-1, -34 - R(b)]; p.lean = 4; p.sway = STEP[(j + 7) % 8] * 0.8; p.toeFront = STEP[j] >= 1;
    p.knee = STEP[j] >= 1 ? [3 + STRIDE * STEP[j] * 0.5, 1] : STEP[q] >= 1 ? [1 + STRIDE * STEP[q] * 0.5, 0] : null; p.toes = [2 + STRIDE * STEP[j], LIFT[j], -3 + STRIDE * STEP[q], LIFT[q]];
    p.tip = [17 + STRIDE * STEP[q], -LIFT[q] * 1.4]; p.grip = [16 + STRIDE * STEP[q] * 0.3, -44 - LIFT[q]]; p.near = [13, 9 + T([0, 1, 0, -1], j & 3)];
  } else if (name === 'cast') {   // the staff lifted high, its eye blazing; his open hand follows him as the mark does; then it closes
    p.tip = T([[17, 0], [16, -5], [15, -11], [14, -14], [14, -14], [15, -12], [17, -2], [17, 0], [17, 0], [17, 0], [17, 0], [17, 0]], j); p.grip = T([[16, -44], [15, -49], [14, -55], [13, -58], [13, -58], [14, -56], [16, -46], [16, -44], [16, -44], [16, -44], [16, -44], [16, -44]], j);
    p.near = T([[12, 0], [13, 2], [14, 5], [14, 7], [14, 7], [13, 6], [10, 8], [10, 6], [11, 3], [12, 1], [12, 0], [12, 0]], j); p.eye = T([1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1], j); p.third = j >= 1 && j <= 7 ? 2 : 1; p.lean = T([2, 0, -3, -5, -5, -3, 6, 6, 4, 3, 2, 2], j); p.nod = T([0, -4, -8, -10, -10, -6, 6, 6, 3, 1, 0, 0], j);
  } else if (name === 'gaze') {   // the staff brought down level before him, its eye turned on the floor: the look that walks
    p.tip = T([[17, 0], [12, -8], [4, -20], [-4, -29], [-4, -30], [-4, -30], [-4, -30], [-4, -30], [-4, -30], [2, -22], [10, -10], [16, -2], [17, 0]], j); p.grip = T([[16, -44], [15, -42], [14, -39], [13, -36], [13, -36], [13, -36], [13, -36], [13, -36], [13, -36], [14, -39], [15, -42], [16, -44], [16, -44]], j);
    p.near = T([[12, 0], [10, 4], [8, 8], [7, 10], [7, 10], [8, 10], [9, 9], [10, 8], [11, 7], [12, 4], [12, 1], [12, 0], [12, 0]], j); p.eye = j >= 3 && j <= 8 ? 2 : 1; p.third = j >= 2 && j <= 9 ? 2 : 1; p.lean = T([2, 4, 8, 10, 10, 9, 8, 7, 6, 4, 3, 2, 2], j); p.nod = T([0, 4, 8, 12, 12, 10, 8, 6, 4, 2, 0, 0, 0], j);
  } else if (name === 'step') {   // he is not where the blow lands: one calm pace back and aside
    p.hip = [-1 - T([0, 3, 5, 5, 3, 0], j), -34]; p.lean = T([2, -4, -6, -5, -2, 2], j); p.sway = T([0, 3, 5, 4, 2, 0], j); p.toes = [3 - T([0, 4, 6, 6, 3, 0], j), T([0, 2, 0, 0, 0, 0], j), -4 - T([0, 2, 5, 5, 2, 0], j), T([0, 0, 2, 0, 0, 0], j)];
    p.grip = [16 - T([0, 2, 3, 3, 2, 0], j), -44]; p.near = T([[12, 0], [13, -3], [14, -4], [14, -4], [13, -2], [12, 0]], j); p.third = 2; p.nod = T([0, -4, -6, -6, -3, 0], j);
  } else if (name === 'hurt') { p.hip = [-1 - T([1, 3, 3, 2, 0], j), -34]; p.lean = 2 - T([8, 18, 15, 8, 2], j); p.nod = -T([6, 16, 12, 6, 0], j); p.near = T([[10, -6], [5, -13], [8, -9], [11, -2], [12, 0]], j); p.grip = [16 - T([1, 4, 4, 2, 0], j), -44]; p.third = 0; p.eye = 0; p.sway = -T([1, 2, 2, 1, 0], j); p.toes = [3 - T([0, 3, 3, 1, 0], j), T([0, 2, 0, 0, 0], j), -4, 0]; }
  else if (name === 'death') {
    p.third = j < 2 ? 2 : 0; p.eye = j < 2 ? 1 : 0; p.hip = T([[-4, -34], [-4, -33], [-2, -24], [-1, -15], [0, -10]], j); p.lean = T([-10, -5, 20, 48, 74], j); p.nod = T([-12, -6, 10, 14, 16], j); p.d = T([0, 0, 3, 6, 8], j);
    p.near = T([[8, -12], [11, -4], [13, 8], [13, 12], [12, 8]], j); if (j < 2) { p.grip = T([[13, -44], [14, -43]], j); p.tip = [19, 0]; } else p.staffFree = { tip: [21, 0], a: T([0, 0, 158, 128, 102], j) };
  } else if (name === 'jump') { p.hip = [-1, T([-28, -36, -34], j)]; p.lean = T([16, 0, 8], j); p.d = T([3, -1, 3], j); p.sway = T([0, -2, 0], j); p.tip = T([[17, 0], [15, -9], [16, -5]], j); p.grip = T([[16, -40], [15, -50], [15, -48]], j); p.near = T([[12, 2], [13, -4], [12, -8]], j); p.third = 2; }
  else if (name === 'land') { p.hip = [-1, T([-27, -31], j)]; p.lean = T([18, 10], j); p.d = T([4, 2], j); p.grip = [16, T([-38, -41], j)]; p.near = T([[13, 6], [12, 2]], j); p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [[34, 16, { dust: 1, head: [26, -6] }], [40, 11, { head: [28, -1] }], [38, 12, { head: [28, 0] }], [38, 12, { head: [28, 0] }], [38, 12, { head: [28, 0] }]];

// a dim copy of a key: every colour brought onto three pale tones by its lightness, the outline kept
function pale(d, T) { const im = d.F.img.d ? d.F.img : d.F.img.img; for (let i = 0; i < im.d.length; i++) { const c = im.d[i]; if (!c || c === INK) continue; const l = ((c & 255) * 3 + ((c >> 8) & 255) * 6 + ((c >> 16) & 255)) / 10; im.d[i] = T[l < 70 ? 0 : l < 135 ? 1 : 2]; } return d; }
// ---------------------------------------------------------------- his sight: the eye on the floor, the light that comes down on it
function mark(v) { const im = new Img(30, 12); for (let x = -12; x <= 12; x++) { const yb = R(Math.sqrt(1 - (x / 12) ** 2) * 3); if ((x + v * 3 + 24) % 5 !== 4) { im.px(15 + x, 6 - yb, HOLY[2]); im.px(15 + x, 6 + yb, HOLY[3]); } } im.rect(12, 5, 6, 3, HOLY[v ? 4 : 3]); im.rect(14, 5, 2, 3, GOLD[1]); for (const x of [3, 26]) im.rect(x, 6, 2, 1, HOLY[4]); im.outline(INK); return { img: im, ox: 15, oy: 9 }; }
function beam(v) {   // v 0 a thread, 1 the shaft, 2 the shaft at its widest, 3 breaking up
  const im = new Img(30, 158), w = [2, 8, 12, 6][v];
  for (let y = 2; y < 156; y++) { if (v === 3 && ((y >> 3) & 1)) continue; const wob = v > 0 ? ((y >> 4) & 1) : 0, x0 = 15 - (w >> 1) + wob; im.rect(x0, y, w, 1, HOLY[4]); if (w > 4) { im.rect(x0, y, 2, 1, HOLY[2]); im.rect(x0 + w - 2, y, 2, 1, HOLY[3]); } }
  if (v > 0 && v < 3) for (let i = 0; i < 6; i++) { const a = Math.PI * (1.05 + i * 0.18); im.line(R(15 + Math.cos(a) * 8), R(155 + Math.sin(a) * 3), R(15 + Math.cos(a) * (13 + (i & 1) * 3)), R(155 + Math.sin(a) * 7), HOLY[3]); }
  im.outline(INK); return { img: im, ox: 15, oy: 155 };
}
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 8, key, { loop: true }),
      walk: clip(K, 'walk', 8, 6, key, { loop: true }),
      back: clip(K, 'back', 8, 6, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      cast: clip(K, 'cast', 12, [3, 5, 6, 9, 9, 3, 4, 4, 4, 4, 4, 4], key, { ev: { 1: 'mark', 6: 'beam' } }),
      gaze: clip(K, 'gaze', 13, [3, 4, 6, 10, 14, 14, 14, 14, 14, 5, 5, 4, 4], key, { ev: { 3: 'tell', 4: 'sweep' } }),
      step: clip(K, 'step', 6, [2, 3, 4, 4, 3, 3], key),
      image: clip(K, 'image', 1, 8, (st, f) => pale(key(st, { ...f, name: 'idle', j: 0 }), [GOWN[1], GOWN[2], GOWN[3]])),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { mark: [0, 1].map(mark), beam: [0, 1, 2, 3].map(beam) },
  };
}
