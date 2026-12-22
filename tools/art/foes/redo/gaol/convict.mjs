// The Chained Convict (the Gaol), remade from scratch. A starved, hard prisoner: every rib showing on a bare scarred
// trunk, a shaven head with a brand on the brow, a riveted iron collar, manacles, a rag about his loins, bare feet,
// and the great iron ball he is chained to, which he has learnt to use as a flail. He faces right, soles on y = 0.
// The ball and its chain are painted and keyed (the blow is where it is drawn); the rag's tails, the broken chain off
// his collar and the links off his far wrist are cloth the game hangs on him (src/foes/redo/convict.js).
import { clip, joint, sculpt, smear, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 7, h: 50 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const SKIN = D.skin, RAGC = D.hemp, IRON = ENV.iron, RUST = G.copper, DUSTC = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const SKIN_F = dim(SKIN, 2), RAG_F = dim(RAGC, 2), IRON_F = dim(IRON, 1);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// his head (pivot: the top of the neck): shaven, scarred, a brand on the brow, a broken nose, the jaw set; v the eye
const HEADS = [0, 1, 2].map((v) => grid(`
  ...45554..
  ..4555555.
  .4455b555.
  .445bbb55.
  .3mmmmmm5.
  .34m${['mm', 'W5', 'WW'][v]}455.
  .3345554555
  ..3h4555s5.
  ..hHh5mmmh.
  ..hhHhhhHh.
  ...hhhHhh..
  ....hhhh...`, { 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], m: SKIN[0], b: RUST[2], s: SKIN[1], W: SKIN[5], h: PAL.FOES_GARRISON.black[1], H: PAL.FOES_GARRISON.black[3] }));
// the ball: iron, pitted, a rust bloom on its shadow side, the staple its chain is on
function ballImg() {
  const im = new Img(17, 18), c = [8, 9.5], r = 8.2;
  for (let y = 2; y < 18; y++) for (let x = 0; x < 17; x++) { const dx = x + 0.5 - c[0] - 0.5, dy = y + 0.5 - c[1] - 0.5, d = Math.hypot(dx, dy); if (d > r) continue; const l = (-dx * 0.6 - dy * 0.8) / r + (1 - d / r) * 0.35; im.px(x, y, IRON[l > 0.62 ? 4 : l > 0.3 ? 3 : l > -0.05 ? 2 : l > -0.5 ? 1 : 0]); }
  for (const [x, y] of [[10, 11], [11, 12], [12, 10], [6, 14], [7, 15], [12, 14], [9, 7]]) im.px(x, y, RUST[2]); for (const [x, y] of [[11, 11], [7, 14], [4, 10], [13, 8]]) im.px(x, y, IRON[0]);   // rust in its pits
  im.rect(4, 5, 2, 2, IRON[5]); im.px(6, 4, IRON[5]); im.px(3, 7, IRON[4]);   // a hard glint
  im.rect(7, 0, 3, 3, IRON[3]); im.px(8, 1, IRON[0]); im.px(7, 0, IRON[5]);   // the staple its chain is on
  return im;
}
const BALL = ballImg();

function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
// a chain from a to b (frame px) hanging by sag: links alternately broadside and edge-on
function chain(L, a, b, sag = 0) {
  const n = Math.max(2, R(hypot(b[0] - a[0], b[1] - a[1]) / 3));
  for (let i = 0; i <= n; i++) { const t = i / n, x = R(a[0] + (b[0] - a[0]) * t), y = R(a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * sag); if (i & 1) { L.rect(x - 1, y - 1, 3, 2, IRON[2]); L.px(x - 1, y - 1, IRON[4]); } else { L.rect(x, y - 1, 1, 3, IRON[3]); L.px(x, y - 1, IRON[5]); } }
}

const base = () => ({ hip: [-1, -25], lean: 30, nod: 0, near: [5, 13], far: [5, 10], ball: [-16, -5], sag: 1, eyes: 1, sway: 0, feet: [5, 0, -6, 0] });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  p.ball = [p.ball[0], p.ball[1] - 4];
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(18, 2), SF = wT(18.4, 4), TN = add(SN, p.near), TF = add(SF, p.far);
  const arm = (L, S, T, far) => {
    const el = ikp(S, T, 9.5, 9.5, 1).mid, Sk = far ? SKIN_F : SKIN;
    st.limb(L, S, el, 3.2, 2.4, Sk, { belly: 0.34, at: 0.3, bevel: 2, base: 0.6, contrast: 0.66 }); st.limb(L, el, T, 2.9, 1.9, Sk, { belly: 0.44, at: 0.24, bevel: 1.8, base: 0.6, contrast: 0.66 });
    { const c = P(S); sculpt(L, [add(c, [-3.6, -2]), add(c, [0, -4.4]), add(c, [3.8, -2.4]), add(c, [4, 2.4]), add(c, [0, 4]), add(c, [-3.6, 2])], Sk, { bevel: 2, base: 0.66, contrast: 0.6 }); }
    const J = joint(P(T), angOf(P(el), P(T)), 5); L.poly(J.pts([[-3.4, -2.4], [-1, -2.6], [-1, 2.6], [-3.4, 2.4]]), (x, y) => (J.st(x, y)[1] < 0 ? IRON[4] : IRON[2]));   // the manacle
    sculpt(L, J.pts([[-1, -2.4], [3.4, -2.9], [5, 0], [3.4, 2.9], [-1, 2.4]]), Sk, { bevel: 1, base: 0.66, contrast: 0.5 }); for (const t of [-1.2, 0.2, 1.6]) { const q = J.at(3, t).map(R); L.px(q[0], q[1], Sk[5]); }
    return J;
  };
  let wristF = TF;
  // ---- the far arm
  st.part((L) => { const J = arm(L, SF, TF, true); wristF = W(J.at(-3, 2.4)); });
  // ---- the ball, behind his legs when it lies; its chain to his near fist
  const ballBack = p.ball[0] < 4 && !p.fling;
  const drawBall = (L) => { const b = P(p.ball).map(R); chain(L, P(TN), [b[0], b[1] - 9], p.sag); if (p.wrap) for (let i = 0; i < 3; i++) { const q = P(add(TN, [i - 1, -1 + i])).map(R); L.rect(q[0] - 2, q[1] - 2, 5, 2, IRON[i & 1 ? 3 : 2]); } L.blit(BALL, b[0] - 8, b[1] - 10); };
  if (ballBack) st.part(drawBall, { sep: IRON[0] });
  // ---- wasted legs, a shackle on the near ankle, bare feet
  const leg = (L, h, fx, up, far) => {
    const A = [fx, -3 - up], Kn = ikp(h, A, 11.5, 11.5, -1).mid, Sk = far ? SKIN_F : SKIN;
    st.limb(L, h, Kn, 2.8, 2, Sk, { belly: 0.24, bevel: 1.8, base: 0.58, contrast: 0.6 }); st.limb(L, Kn, A, 2, 1.5, Sk, { belly: 0.3, at: 0.26, bevel: 1.4, base: 0.58, contrast: 0.6 });
    const q = P(A).map(R); L.rect(q[0] - 2, q[1], 7, 3, Sk[2]); L.rect(q[0] + 1, q[1], 4, 1, Sk[4]); L.px(q[0] + 5, q[1] + 1, Sk[3]); if (!far) { L.rect(q[0] - 2, q[1] - 3, 4, 2, IRON[3]); L.px(q[0] - 2, q[1] - 3, IRON[5]); }
  };
  st.part((L) => leg(L, add(p.hip, [2, 1]), p.feet[2], p.feet[3], true));
  st.part((L) => leg(L, add(p.hip, [0, 1]), p.feet[0], p.feet[1], false), { sep: SKIN[0] });
  // ---- the rag about his loins
  const tails = [[p.hip[0] - 5 + p.sway, p.hip[1] + 8], [p.hip[0] + 4 + p.sway * 0.6, p.hip[1] + 9]];
  st.part((L) => { sculpt(L, [JT.at(3, -5.4), JT.at(3, 5.4), P([p.hip[0] + 6, p.hip[1] + 7]), P(tails[1]), P([p.hip[0], p.hip[1] + 6]), P(tails[0]), P([p.hip[0] - 6, p.hip[1] + 5])], RAGC, { bevel: 2, base: 0.56, contrast: 0.6 }); const a = JT.at(2.4, -5.4), b = JT.at(2.4, 5.4); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), RAGC[1]); }, { sep: RAGC[0] });
  // ---- the trunk: the ribs counted, the belly fallen in, old stripes across the back
  st.part((L) => {
    const m = sculpt(L, JT.pts([[2, -4], [8, -4.8], [13, -7.6], [18.6, -7.4], [21.4, -3], [21, 3.2], [17, 6.6], [12.4, 5.6], [8, 2.2], [2, 3.6]]), SKIN, { bevel: 3, base: 0.56, contrast: 0.66 });
    for (const s of [9.6, 11.8, 14, 16]) { const a = JT.at(s, 5 - (16 - s) * 0.16).map(R), b = JT.at(s - 1.2, 0.6).map(R); for (let k = 0; k <= 5; k++) { const x = R(a[0] + ((b[0] - a[0]) * k) / 5), y = R(a[1] + ((b[1] - a[1]) * k) / 5); if (m.a(x, y)) { L.px(x, y, SKIN[1]); if (m.a(x, y - 1)) L.px(x, y - 1, SKIN[4]); } } }
    for (const s of [12, 15.4]) { const a = JT.at(s, -5).map(R), b = JT.at(s + 1.6, -1.6).map(R); L.line(a[0], a[1], b[0], b[1], RUST[1]); }
    const c0 = JT.at(19, 4), c1 = JT.at(16.6, 4.8); L.line(R(c0[0]), R(c0[1]), R(c1[0]), R(c1[1]), SKIN[1]);
  }, { sep: SKIN[0] });
  // ---- the head, the iron collar under it
  const N = add(wT(21.6, 1.8), [p.nod * 0.12, 0]);
  st.part((L) => { tube(L, [P(wT(19.4, 1.4)), P(add(N, [0, -1]))], 2.6, SKIN, 2, { flat: true }); st.stamp(L, HEADS[p.eyes], [4, 11], N); const c = P(add(N, [0, 0.6])); L.poly([add(c, [-4, -1.6]), add(c, [4.4, -2]), add(c, [4.6, 1.2]), add(c, [-4, 1.6])], (x, y) => (y < c[1] - 0.4 ? IRON[4] : IRON[2])); for (const dx of [-2, 1, 4]) L.px(R(c[0] + dx), R(c[1]), IRON[5]); }, { sep: SKIN[0] });
  // ---- the near arm; the ball when it is up or out
  st.part((L) => arm(L, SN, TN, false), { sep: SKIN[0] });
  if (p.taut) st.part((L) => chain(L, P(TN), P(TF), 0));
  if (!ballBack) st.part(drawBall, { sep: IRON[0] });
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), 8, [IRON[1], IRON[2], IRON[3], IRON[5]], { side: p.arcSide || -1 }));
  if (f.live) { st.hit(p.hitFrom ? p.hitFrom : mix(TN, p.ball, 0.5), p.ball, 7); st.hit(p.ball, p.ball, 8); }
  if (p.spark) st.part((L) => { const q = P(p.spark).map(R); for (const [dx, dy] of [[-3, -2], [2, -4], [4, -1], [-1, -5]]) { L.px(q[0] + dx, q[1] + dy, ENV.flame[4]); L.px(q[0] + dx * 2, q[1] + dy * 2, ENV.flame[3]); } });
  if (p.dust) st.part((L) => { puff(L, P(add(p.dustAt || [0, 0], [-6, -1])), 5, j, DUSTC); puff(L, P(add(p.dustAt || [0, 0], [6, -1])), 4, j + 3, DUSTC); });
  st.aim(p.ball);
  return st.done({ anch: { ragN: tails[1], ragF: tails[0], collar: add(N, [3, 1.6]), links: wristF } });
}
// fallen: face down beside the ball that held him, the chain slack between them
function heap(st, f, o) {
  const { P } = st;
  st.part((L) => { const b = P([-20, -5]).map(R); chain(L, P([-4, -3]), [b[0] + 6, b[1]], 1); L.blit(BALL, b[0] - 8, b[1] - 13); }, { sep: IRON[0] });
  st.part((L) => {
    st.limb(L, [-2, -4], [12, -3], 2.8, 2, SKIN, { belly: 0.2, bevel: 1.8, base: 0.58, contrast: 0.6 }); st.limb(L, [12, -3], [24, -2], 2, 1.5, SKIN, { bevel: 1.4, base: 0.58, contrast: 0.6 });
    sculpt(L, [[-8, -1], [-6, -7 - o.up], [2, -8 - o.up], [8, -6], [10, -1]].map(P), RAGC, { bevel: 2, base: 0.56, contrast: 0.6 });
    const m = sculpt(L, [[-26, -1], [-25, -7], [-16, -9 - o.up], [-6, -8 - o.up], [-5, -1]].map(P), SKIN, { bevel: 3, base: 0.56, contrast: 0.66 }); for (const x of [-21, -17, -13]) { const a = P([x, -8]).map(R); for (let k = 0; k < 4; k++) if (m.a(a[0] + (k >> 1), a[1] + k)) L.px(a[0] + (k >> 1), a[1] + k, SKIN[1]); }
    st.limb(L, [-24, -6], [-32, -2], 2.2, 1.6, SKIN, { bevel: 1.4, base: 0.6, contrast: 0.6 });
  }, { sep: SKIN[0] });
  st.part((L) => st.stamp(L, HEADS[0], [4, 11], [-28, -1 - o.up]), { sep: SKIN[0] });
  if (o.dust) st.part((L) => { puff(L, P([-34, -1]), 6, f.j, DUSTC); puff(L, P([26, -1]), 5, f.j + 4, DUSTC); });
  return st.done({ anch: { ragN: [6, -3], ragF: [-4, -3], collar: [-24, -3], links: [-32, -2] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2], STRIDE = 3;
const orbit = (c, a, r) => add(c, [Math.sin((a * Math.PI) / 180) * r, -Math.cos((a * Math.PI) / 180) * r * 0.26]);
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 8; b.ball = [12 - b.feet[0] * 0.4, -5]; b.sag = 4; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-1 + T([0, 1, 1, 0, 0, -1, -1, 0], j), -25 + b]; p.near = [5, 13 - b]; p.far = [5 + T([0, 0, 1, 1, 0, 0, -1, -1], j), 10]; p.eyes = j === 7 ? 0 : 1; p.nod = T([0, 4, 6, 4, 0, -4, -6, -4], j); }
  else if (name === 'walk') { const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-1, -25 - b]; p.lean = 38; p.sway = -STEP[(j + 7) % 8]; p.feet = [STRIDE * STEP[j], LIFT[j], STRIDE * STEP[q], LIFT[q]]; p.near = [5, 10]; p.far = [6 + STEP[j] * 2, 9]; p.ball = [T([-15, -17, -19, -21, -23, -24, -19, -16], j), -5]; p.sag = j >= 6 ? 3 : 0; p.near = [4, 14]; }
  else if (name === 'swing') {   // heaved up off the floor, round and round over his head, and flung out along it
    const c = [2, -68], A = T([0, 0, 0, 250, 340, 70, 160, 250, 340, 70], j);
    p.near = T([[6, 10], [4, 2], [2, -8], [1, -12], [3, -13], [4, -12], [2, -12], [1, -12], [3, -13], [8, -10], [16, -2], [16, 4], [12, 8], [8, 9]], j);
    p.ball = j < 3 ? T([[-14, -5], [-12, -18], [-12, -38]], j) : j < 10 ? orbit(c, A, 36) : T([[44, -8], [58, -5], [40, -5], [16, -5]], j - 10); p.sag = j < 2 ? 4 : j >= 12 ? 3 : 0;
    p.lean = T([16, 10, 4, 2, 4, 2, 4, 2, 4, 10, 30, 32, 24, 18], j); p.eyes = j >= 2 && j <= 11 ? 2 : 1; p.hip = [-1 + T([0, -1, -2, -2, -1, -2, -1, -2, -1, 0, 4, 4, 2, 0], j), -25]; p.feet = [5 + (j >= 10 && j <= 12 ? 5 : 0), 0, -6, 0]; p.far = j >= 2 && j <= 9 ? [3, -10] : [5, 10];
    if (j >= 4 && j <= 9) { p.arc = [0, 1, 2, 3].map((k) => orbit(c, A - 80 + k * 26, 36)); p.arcSide = 1; }
    if (j === 10) { p.arc = [[20, -40], [32, -28], [40, -16], [44, -8]]; p.fling = 1; } if (j === 11) { p.arc = [[44, -8], [50, -6], [54, -5], [58, -5]]; p.dust = 1; p.dustAt = [58, 0]; p.fling = 1; } if (j >= 10) p.fling = 1;
  } else if (name === 'punch') {   // the chain wound twice round his fist (held), a step in, and the fist with it
    p.wrap = j >= 1 && j <= 8; p.near = T([[6, 6], [2, 2], [-3, 0], [-4, 0], [-4, 0], [10, -2], [17, -3], [16, -1], [12, 4], [8, 9]], j); p.far = T([[5, 8], [8, 2], [10, -2], [10, -2], [10, -2], [2, 4], [-4, 6], [-2, 7], [3, 9], [5, 10]], j);
    p.lean = T([16, 12, 8, 6, 6, 22, 34, 30, 22, 16], j); p.hip = [-1 + T([0, -1, -3, -3, -3, 3, 7, 7, 4, 0], j), -25 + T([0, 0, 1, 2, 2, 1, 1, 1, 0, 0], j)]; p.feet = [5 + T([0, 0, 0, 0, 0, 5, 9, 9, 5, 0], j), 0, -6, 0]; p.eyes = j >= 1 && j <= 7 ? 2 : 1;
    p.ball = [T([-14, -13, -12, -12, -12, -8, -4, -4, -8, -14], j), -5]; p.sag = 2; p.hitFrom = j >= 5 && j <= 6 ? [p.hip[0] + 10, -42] : null; if (j === 6) { p.arc = [[2, -42], [10, -44], [18, -44], [26, -43]]; }
  } else if (name === 'brace') {   // both fists up and apart, the chain taut between them across his face
    p.near = T([[10, 0], [12, -10], [12, -11], [12, -11], [12, -10], [10, 0], [8, 9]], j); p.far = T([[7, 4], [9, 2], [9, 3], [9, 3], [9, 2], [7, 6], [5, 10]], j); p.taut = j >= 1 && j <= 4; p.lean = T([14, 8, 6, 6, 8, 14, 16], j); p.eyes = 2; p.hip = [-1 - T([0, 1, 2, 2, 1, 0, 0], j), -25 + T([0, 1, 2, 2, 1, 0, 0], j)]; p.spark = j === 2 ? [16, -44] : null;
  } else if (name === 'hurt') { p.hip = [-1 - T([1, 3, 3, 2, 0], j), -25]; p.lean = 16 - T([10, 24, 18, 9, 2], j); p.nod = -T([6, 14, 10, 4, 0], j); p.near = T([[8, -2], [3, -9], [6, -6], [8, 4], [8, 9]], j); p.far = T([[2, -4], [-3, -8], [0, -4], [4, 6], [5, 10]], j); p.eyes = 2; p.feet = [5 - T([0, 4, 4, 2, 0], j), T([0, 3, 0, 0, 0], j), -6 - T([0, 2, 2, 1, 0], j), 0]; }
  else if (name === 'death') { p.eyes = j < 3 ? 2 : 0; p.hip = T([[-3, -25], [-5, -22], [-8, -17], [-10, -11], [-10, -7]], j); p.lean = T([24, 40, 60, 78, 88], j); p.near = T([[9, 2], [10, 8], [10, 10], [8, 10], [6, 8]], j); p.far = T([[6, 4], [8, 8], [8, 10], [6, 10], [4, 8]], j); p.feet = T([[5, 0, -6, 0], [6, 0, -4, 0], [9, 0, 0, 0], [12, 0, 4, 0], [16, 0, 8, 0]], j); p.ball = [-20, -5]; p.sag = 2; }
  else if (name === 'jump') { p.hip = [-1, T([-19, -27, -25], j)]; p.lean = T([30, 10, 20], j); p.feet = T([[6, 0, -7, 0], [3, 6, -3, 2], [7, 3, -5, 7]], j); p.ball = T([[-14, -5], [-12, -12], [-13, -8]], j); p.sag = 1; p.eyes = 2; }
  else if (name === 'land') { p.hip = [-1, T([-18, -22], j)]; p.lean = T([32, 22], j); p.feet = [7, 0, -8, 0]; p.dust = j === 0; }
  return p;
}
const key = (st, f) => { const p = poseOf(f), d = paint(st, f, p); return d; };
// the chain taut between his fists (brace): drawn by the pose's own ball chain; here the bar of it across
function braced(st, f) { const p = poseOf(f); if (p.taut) { p.ball = [-14, -5]; } return paint(st, f, p); }
const HEAPS = [{ up: 3, dust: 1 }, { up: 1 }, { up: 0 }, { up: 0 }, { up: 0 }];
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 5, key, { loop: true }),
      back: clip(K, 'back', 8, 5, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      swing: clip(K, 'swing', 14, [3, 3, 4, 4, 4, 4, 4, 4, 4, 3, 3, 5, 6, 5], key, { live: [10, 11], ev: { 11: 'slam' } }),
      punch: clip(K, 'punch', 10, [3, 3, 4, 8, 8, 3, 4, 5, 5, 4], key, { live: [5, 6] }),
      brace: clip(K, 'brace', 7, [2, 3, 8, 8, 6, 4, 4], braced),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, HEAPS[f.j - 5]))),
    },
  };
}
