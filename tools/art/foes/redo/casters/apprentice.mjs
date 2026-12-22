// The Apprentice (the Coven), remade from scratch. A gangling boy-wizard, more character than menace: a robe two
// sizes too big pooling at his boots, its sleeves rolled to the elbow on thin arms, a floppy hat that slips over one
// wide eye, ink on his nose, a satchel of scrolls at his hip and a wand that sparks when he does not mean it to. He
// faces right, soles on y = 0. The hat's tip, the robe's trailing hem and a scroll that has come unrolled are cloth
// the game hangs on him (src/foes/redo/apprentice.js): this painter gives their hoists (anch).
import { clip, joint, sculpt, drape, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 7, h: 46 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const ROBE = G.frock, LINEN = G.linen, SKIN = D.skin, HAIR = G.birch, BAG = G.apron, STARC = G.mustard, FIRE = ENV.flame, DUSTC = [ENV.bark[3], ENV.bark[4], G.frock[3]];
const ROBE_F = dim(ROBE, 2), SKIN_F = dim(SKIN, 2);
const GLOW = new Set([FIRE[3], FIRE[4], STARC[5]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// his head (pivot: the top of the neck): a fringe, one wide eye turned on him, ink on his nose; v 0 shut, 1 open, 2 startled
const HEADS = [0, 1, 2].map((v) => grid(`
  ....hh.......
  ...hHhhhh....
  ..hH4555555..
  ..h455555555.
  ..h45${['555', 'WWW', 'WWW'][v]}5555.
  .hh45${['5555', 'WmmW', 'WWmW'][v]}5nn.
  .hh45${['mmmm', 'WmmW', 'WmWW'][v]}5nin
  ..h45${['555', 'WWW', 'WWW'][v]}55nn.
  ..h455555555.
  ..34555${v === 2 ? 'rr' : 'r5'}55..
  ...3455555...
  ....34444....
  .....333.....`, { n: SKIN[5], h: HAIR[2], H: HAIR[4], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], m: SKIN[0], W: LINEN[4], i: ROBE[0], r: SKIN[1] }));

// ---------------------------------------------------------------- parts
function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
// sparks off a point (frame px): short crooked jags, k of them
function sparks(L, q, k, seed, r = 6) {
  for (let i = 0; i < k; i++) { const a = hash(i, seed, 1) * 6.28, m = [q[0] + Math.cos(a) * r * 0.5 + (hash(i, seed, 2) - 0.5) * 3, q[1] + Math.sin(a) * r * 0.5], t = [q[0] + Math.cos(a) * r, q[1] + Math.sin(a) * r]; L.line(R(q[0]), R(q[1]), R(m[0]), R(m[1]), FIRE[4]); L.line(R(m[0]), R(m[1]), R(t[0]), R(t[1]), FIRE[3]); L.px(R(t[0]), R(t[1]), STARC[5]); }
}
function hand(L, q, ang, kind, S) {
  const J = joint(q, ang, 5);
  sculpt(L, J.pts([[-1, -1.5], [2.2, -1.8], [3, 0], [2.2, 1.8], [-1, 1.5]]), S, { bevel: 1, base: 0.7, contrast: 0.4 });
  if (kind === 'open') for (const a0 of [-44, -12, 20, 50]) { const b = J.at(2.8, a0 / 26), t = add(b, dir(J.a + a0), 4); L.line(b[0], b[1], t[0], t[1], S[4]); }
  return J;
}
// the floppy hat (s up the crown, t to the front): its tip is the game's cloth
function hat(L, J0) {
  const J = { pts: (a) => J0.pts(a.map(([s, t]) => [s * 1.35, t * 1.35])), at: (s, t) => J0.at(s * 1.35, t * 1.35) };   // (a hat cut for a grown man)
  sculpt(L, J.pts([[-0.6, -8], [1.4, -7], [1.8, 0], [1.4, 7.6], [-0.6, 9.4], [-2, 0]]), ROBE, { bevel: 1.4, base: 0.66, contrast: 0.6 });
  const m = sculpt(L, J.pts([[1.2, -5.2], [1.2, 5], [6, 3.8], [10, 2], [11.4, -1.4], [9, -3.8], [5, -4.6]]), ROBE, { bevel: 2.4, base: 0.6, contrast: 0.64 });
  L.poly(J.pts([[1.6, -5.2], [1.6, 5], [3.4, 4.6], [3.4, -5]]), (x, y) => (m.a(x, y) ? STARC[3] : 0));
  const s = J.at(7, 0.4).map(R); if (m.a(s[0], s[1])) { L.rect(s[0] - 1, s[1], 3, 1, STARC[4]); L.rect(s[0], s[1] - 1, 1, 3, STARC[4]); }
}

// ---------------------------------------------------------------- the pose of a key
const base = () => ({ hip: [-1, -24], lean: 8, nod: 0, near: [8, 6], far: [6, 8], fk: 'curl', wand: 100, hat: 0, hatDown: 0, spark: 0, eyes: 1, sway: 0, toes: [3, 0, -4, 0], d: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P([p.hip[0], p.hip[1] * 0.8]), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(11.4, 1.6), SF = wT(11.8, 3), TN = add(SN, [p.near[0] * 0.8, p.near[1] * 0.8]), TF = add(SF, [p.far[0] * 0.8, p.far[1] * 0.8]);   // (a boy: short in the leg and the arm)
  let wF = TF, tipW = TN;
  const arm = (L, S, T, kind, far) => {
    const el = ikp(S, T, 6, 6, 1).mid, Rb = far ? ROBE_F : ROBE, Sk = far ? SKIN_F : SKIN, A = P(el), B = P(T), u = [(B[0] - A[0]) / 6, (B[1] - A[1]) / 6];
    const J = hand(L, B, angOf(A, B), kind, Sk);
    st.limb(L, S, el, 2.6, 3, Rb, { belly: 0.1, bevel: 2, base: 0.6, contrast: 0.6 });
    sculpt(L, [add(A, [-1, -3]), add(B, [u[0] * 2, u[1] * 2 - 3]), add(B, [u[0] * 4, u[1] * 4 - 1]), add(B, [u[0] * 3, u[1] * 3 + 6]), add(B, [u[0], u[1] + 7.4]), add(A, [-1, 3.4])], Rb, { bevel: 2, base: 0.62, contrast: 0.62 });   // the sleeve runs on past his hand and droops
    const m0 = add(B, [u[0] * 3.4, u[1] * 3.4 - 0.6]), m1 = add(B, [u[0] * 2.6, u[1] * 2.6 + 5.4]); L.line(m0[0], m0[1], m1[0], m1[1], Rb[0]);
    return J;
  };
  st.part((L) => { arm(L, SF, TF, p.fk, true); wF = add(mix(SF, TF, 0.5), [0, 3]); });
  // ---- the robe: too long, pooled about his boots; a knee and a boot as he walks
  const toe = (L, x, up, far) => { const q = P([x + 3, -up]).map(R); L.rect(q[0] - 1, q[1] - 4, 9, 4, HAIR[far ? 1 : 2]); L.rect(q[0] + 3, q[1] - 5, 5, 1, HAIR[far ? 2 : 3]); L.rect(q[0] + 4, q[1] - 4, 4, 1, HAIR[far ? 2 : 4]); L.rect(q[0] - 1, q[1] - 1, 10, 1, HAIR[0]); };   // shoes he will grow into
  st.part((L) => toe(L, p.toes[2], p.toes[3], true));
  const hemB = [-16 - p.d + p.sway, -2];
  st.part((L) => {
    const hu = p.hemUp || 0, top = [JT.at(2, -5.4), JT.at(1, -2), JT.at(1, 2), JT.at(2, 5.4)], hem = [[hemB[0], -1 - hu], [-6 + p.sway * 0.6, -hu * 0.7], [2 + p.sway * 0.6, -hu * 0.6], [12 + p.d + p.sway, -1 - hu * 0.4]].map(P);
    drape(L, top, hem, ROBE, { folds: 5, depth: 0.34, base: 0.52, lean: 0.14, trim: dim(STARC, 2), trimW: 2, phase: p.sway * 0.2 });
    if (p.knee) { const q = P([p.knee[0], -10]); sculpt(L, [[q[0] - 2.5, q[1] - 5], [q[0] + 2, q[1] - 4], [q[0] + 3.2, q[1] + 1], [q[0] + 1.5, q[1] + 6], [q[0] - 2, q[1] + 5]], ROBE, { bevel: 2, base: p.knee[1] ? 0.76 : 0.64, contrast: 0.5 }); }
    if (!p.hemUp) for (const [x, w2] of [[hemB[0] + 4, 5], [11 + p.d + p.sway, 4], [-3 + p.sway, 4]]) sculpt(L, [[x - w2, 0], [x - w2 * 0.4, -3.4], [x + w2 * 0.5, -2.6], [x + w2, 0]].map(P), ROBE, { bevel: 1.4, base: 0.68, contrast: 0.5 });   // the hem bunched on the floor
    toe(L, p.toes[0], p.toes[1], false);
  }, { sep: ROBE[0] });
  // ---- his narrow trunk in it, the satchel on its strap, scrolls sticking out
  const bag = wT(2.4, -6);
  st.part((L) => {
    sculpt(L, JT.pts([[0, -5.4], [6, -5], [11, -4.2], [14, -1.2], [13.6, 2.6], [10, 4.6], [5, 5.2], [0, 5.6]]), ROBE, { bevel: 3, base: 0.6, contrast: 0.62 });
    const a = JT.at(13, 3), b = JT.at(4, -5); L.line(a[0], a[1], b[0], b[1], BAG[3]); L.line(a[0] + 1, a[1], b[0] + 1, b[1], BAG[1]);
    const q = P(bag); for (const [dx, an, l] of [[-1, 196, 8], [2, 172, 7]]) tube(L, [add(q, [dx, 0]), add(add(q, [dx, 0]), dir(an), l)], 1.6, LINEN, 3, { flat: true });
    sculpt(L, [add(q, [-4, -1]), add(q, [4, -1.6]), add(q, [4.6, 6]), add(q, [-3.4, 6.6])], BAG, { bevel: 1.6, base: 0.62, contrast: 0.6 }); L.line(q[0] - 4, q[1] + 2, q[0] + 4, q[1] + 1.4, BAG[1]); L.rect(R(q[0]), R(q[1] + 2), 2, 2, STARC[4]);
  }, { sep: ROBE[0] });
  // ---- the head and the hat that will not stay up
  const N = add(wT(14.2, 2), [p.nod * 0.12, 0]), JH = joint(P(add(N, [-1.8 + p.hatDown * 0.3, -9.6 + p.hatDown])), 202 - p.hat, 3);   // (slumped back over one ear)
  st.part((L) => { tube(L, [P(wT(13.2, 1.8)), P(add(N, [0, -1]))], 2, SKIN, 2, { flat: true }); st.stamp(L, HEADS[p.eyes], [5, 12], N); }, { sep: SKIN[0] });
  st.part((L) => hat(L, JH), { sep: ROBE[0] });
  // ---- the wand arm
  st.part((L) => {
    const J = arm(L, SN, TN, 'curl', false), Jw = joint(J.at(1.6, 0), p.wand, 3); tube(L, [Jw.at(-2, 0), Jw.at(10, 0)], [1.6, 1], HAIR, 4, { flat: true });
    const t = Jw.at(11, 0).map(R); L.rect(t[0] - 1, t[1], 3, 1, STARC[4]); L.rect(t[0], t[1] - 1, 1, 3, STARC[5]); tipW = W(t);
    if (p.spark) sparks(L, t, p.spark * 2 + 1, j * 3 + 1, 3 + p.spark * 2.4);
  }, { sep: ROBE[0] });
  if (p.ward) st.part((L) => { for (let a = 200; a <= 340; a += 5) if ((a / 5 + j) % 4 !== 0 || p.ward > 1) { const q = P([Math.cos((a * Math.PI) / 180) * 15 + ((a + j * 7) % 3) - 1, -2 + Math.sin((a * Math.PI) / 180) * (27 + (j & 1))]).map(R); L.rect(q[0], q[1], a % 20 === 0 ? 2 : 1, 1, p.ward > 1 ? STARC[5] : STARC[3]); } });
  if (p.dust) st.part((L) => { puff(L, P([-12, -1]), 6, j, DUSTC); puff(L, P([10, -1]), 5, j + 3, DUSTC); });
  st.aim(tipW);
  return st.done({ keep: (c) => GLOW.has(c), anch: { hat: W(JH.at(14.4, -0.8)), hem: hemB, scroll: add(bag, [-3, 0]), sleeve: wF } });
}
// fallen: a heap of too much robe, his boots out of it, the hat come down on top; the wand and his scrolls about
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => { for (const [x, a, l] of [[x0 - 8, 96, 9], [x0 - 3, 78, 7], [x0 + w + 6, 100, 8]]) tube(L, [P([x, -1.6]), P(add([x, -1.6], dir(a), l))], 1.6, LINEN, 3, { flat: true }); tube(L, [P([x0 + w + 2, -5]), P([x0 + w + 13, -1.4])], [1.6, 1], HAIR, 4, { flat: true }); const t = P([x0 + w + 14, -1.4]).map(R); L.rect(t[0] - 1, t[1], 3, 1, STARC[4]); L.rect(t[0], t[1] - 1, 1, 3, o.spark ? STARC[5] : STARC[3]); if (o.spark) sparks(L, t, 3, f.j * 3, 5); });
  st.part((L) => {
    const top = [[x0, -h * 0.5], [x0 + w * 0.24, -h], [x0 + w * 0.52, -h * 0.84], [x0 + w * 0.78, -h * 0.66], [x0 + w + 2, -h * 0.3]].map(P), hem = [[x0 - 3, 0], [x0 + w * 0.2, 0], [x0 + w * 0.5, 0], [x0 + w * 0.78, 0], [x0 + w + 4, 0]].map(P);
    drape(L, top, hem, ROBE, { folds: 4, depth: 0.36, base: 0.54, trim: dim(STARC, 2), trimW: 2 });
    for (const x of [x0 + w + 1, x0 + w - 5]) { const q = P([x, -5]).map(R); L.rect(q[0], q[1], 4, 5, HAIR[2]); L.rect(q[0], q[1] - 1, 5, 2, HAIR[4]); L.rect(q[0], q[1] + 4, 5, 1, HAIR[0]); }   // his boots, toes up
  }, { sep: ROBE[0] });
  st.part((L) => hat(L, joint(P(o.hat.at), o.hat.a, 3)), { sep: ROBE[0] });
  if (o.dust) st.part((L) => { puff(L, P([x0 - 6, -1]), 7, f.j, DUSTC); puff(L, P([x0 + w + 10, -1]), 6, f.j + 4, DUSTC); });
  const hq = joint(P(o.hat.at), o.hat.a, 3).at(14.4, -0.8);
  return st.done({ keep: (c) => GLOW.has(c), anch: { hat: [hq[0] - st.frame.ox, hq[1] - st.frame.oy], hem: [x0 - 2, -2], scroll: [x0 - 4, -2], sleeve: [x0 + w * 0.5, -2] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1], STRIDE = 3.5;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 2; b.eyes = 2; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-1, -24 + b]; p.near = [8, 6 - b]; p.wand = 100 + T([0, 4, 10, 4, 0, -6, -10, -4], j); p.spark = j === 3 ? 1 : 0; p.eyes = j === 3 || j === 4 ? 2 : j === 7 ? 0 : 1; p.hatDown = T([0, 0, 0, 1, 2, 2, 1, 0], j); p.hat = T([0, 0, 2, 5, 8, 8, 4, 0], j); p.far = j >= 5 && j <= 6 ? [4, -7] : [6, 8]; p.fk = j >= 5 && j <= 6 ? 'open' : 'curl'; }
  else if (name === 'walk') {
    const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-1, -24 - b]; p.lean = 14; p.sway = STEP[(j + 7) % 8] * 0.9; p.toeFront = STEP[j] >= 1; p.hatDown = b > 0 ? 1 : 0;
    p.knee = STEP[j] >= 1 ? [3 + STRIDE * STEP[j] * 0.5, 1] : STEP[q] >= 1 ? [1 + STRIDE * STEP[q] * 0.5, 0] : null; p.toes = [2 + STRIDE * STEP[j], LIFT[j], -3 + STRIDE * STEP[q], LIFT[q]];
    p.near = [7 - STEP[j] * 1.4, 7]; p.far = [5 + STEP[j] * 1.4, 8]; p.wand = 110;
  } else if (name === 'cast') {   // a great flourish over his head, a held breath, and a stab at him with the wand
    p.near = T([[8, 4], [5, -4], [1, -10], [-1, -12], [-1, -12.4], [6, -10], [13, -1], [13, 1], [11, 3], [9, 5], [8, 6], [8, 6]], j); p.wand = T([110, 150, 190, 205, 208, 150, 92, 94, 98, 100, 100, 100], j);
    p.spark = T([0, 1, 1, 2, 3, 2, 3, 1, 0, 0, 0, 0], j); p.lean = T([8, 4, 0, -4, -5, 4, 18, 18, 14, 10, 8, 8], j); p.nod = T([0, -4, -8, -10, -10, 0, 10, 10, 6, 2, 0, 0], j); p.eyes = j >= 2 && j <= 7 ? 2 : 1;
    p.far = T([[6, 8], [7, 2], [8, -3], [8, -5], [8, -5], [4, 4], [-2, 8], [-2, 8], [2, 8], [5, 8], [6, 8], [6, 8]], j); p.fk = j >= 2 && j <= 5 ? 'open' : 'curl'; p.hatDown = T([0, 0, 0, 0, 0, 1, 2, 3, 3, 2, 1, 0], j); p.hat = T([0, -4, -8, -10, -10, 0, 8, 10, 10, 6, 2, 0], j);
    p.hip = [-1 + T([0, -1, -1, -2, -2, 0, 2, 2, 1, 0, 0, 0], j), -24]; p.toes = [3 + (j >= 6 && j <= 8 ? 3 : 0), 0, -4, 0];
  } else if (name === 'backfire') {   // the wand sputters; he holds it off at arm's length and leans away (held); it goes off and sits him down
    p.near = T([[9, 3], [11, 0], [13, -2], [14, -3], [14.4, -3], [12, -8], [6, -12], [5, -10], [6, -4], [7, 2], [8, 5], [8, 6], [8, 6]], j); p.wand = T([100, 96, 92, 90, 90, 140, 200, 190, 150, 120, 104, 100, 100], j);
    p.spark = T([1, 2, 2, 3, 3, 3, 1, 0, 0, 1, 0, 0, 0], j); p.lean = T([8, 2, -6, -12, -14, -24, -34, -30, -20, -4, 6, 8, 8], j); p.nod = T([0, -4, -8, -12, -12, -16, -10, 0, 6, 4, 0, 0, 0], j); p.eyes = j <= 6 ? 2 : j <= 9 ? 0 : 1;
    p.far = T([[6, 6], [2, 0], [-2, -4], [-4, -6], [-4, -6], [0, -10], [4, -8], [5, 2], [6, 8], [7, 9], [6, 8], [6, 8], [6, 8]], j); p.fk = j >= 1 && j <= 7 ? 'open' : 'curl';
    p.hip = T([[-1, -24], [-2, -24], [-3, -24], [-4, -23], [-4, -23], [-7, -20], [-10, -11], [-10, -10], [-9, -10], [-6, -16], [-3, -21], [-1, -24], [-1, -24]], j); p.d = T([0, 0, 0, 0, 0, 2, 6, 7, 7, 4, 2, 0, 0], j);
    p.hatDown = T([0, 0, 0, 0, 0, -3, 2, 5, 5, 4, 2, 1, 0], j); p.hat = T([0, -4, -8, -10, -10, -24, 10, 16, 16, 10, 4, 0, 0], j); p.toes = j >= 6 && j <= 8 ? [9, 0, 5, 0] : [3, 0, -4, 0]; p.toeFront = j >= 6 && j <= 8; p.dust = j === 6;
  } else if (name === 'hide') {   // down in a ball under his own hat, both hands on its brim, a wobbling ward over him
    p.hip = [-1, T([-22, -16, -12, -12, -12, -12, -16, -22], j)]; p.lean = T([14, 26, 34, 34, 34, 34, 24, 12], j); p.d = T([1, 4, 6, 6, 6, 6, 4, 1], j); p.hatDown = T([1, 3, 5, 5, 5, 5, 3, 1], j); p.hat = T([4, 10, 14, 14, 14, 14, 8, 2], j);
    p.near = T([[6, -2], [4, -8], [4, -11], [4, -11], [4, -11], [4, -11], [5, -6], [8, 4]], j); p.far = T([[4, -2], [0, -8], [-1, -11], [-1, -11], [-1, -11], [-1, -11], [2, -6], [6, 6]], j); p.wand = 190; p.eyes = j >= 1 && j <= 6 ? 0 : 2; p.ward = T([0, 1, 2, 2, 2, 2, 1, 0], j);
  } else if (name === 'hurt') {
    p.hip = [-1 - T([1, 3, 3, 2, 0], j), -24]; p.lean = 8 - T([10, 22, 18, 9, 2], j); p.nod = -T([6, 16, 12, 6, 0], j); p.near = T([[9, -4], [4, -11], [7, -8], [8, 2], [8, 6]], j); p.far = T([[4, -6], [0, -10], [3, -8], [5, 4], [6, 8]], j); p.fk = 'open';
    p.eyes = 2; p.wand = T([150, 200, 180, 130, 104], j); p.hatDown = -T([1, 4, 3, 1, 0], j); p.hat = -T([8, 22, 16, 8, 0], j); p.sway = -T([1, 2, 2, 1, 0], j); p.spark = j === 1 ? 2 : 0;
  } else if (name === 'death') {
    p.eyes = j < 3 ? 2 : 0; p.fk = 'open'; p.hip = T([[-4, -24], [-5, -23], [-6, -17], [-7, -11], [-7, -8]], j); p.lean = T([-12, -20, -34, -52, -70], j); p.nod = T([-12, -10, -4, 0, 0], j); p.d = T([0, 1, 3, 6, 8], j);
    p.near = T([[5, -11], [8, -9], [9, -6], [8, -3], [6, 0]], j); p.far = T([[3, -11], [0, -10], [-2, -8], [-3, -5], [-3, -2]], j); p.wand = T([180, 200, 220, 240, 250], j); p.hatDown = -T([2, 6, 9, 8, 4], j); p.hat = -T([10, 30, 50, 60, 70], j); p.spark = j < 2 ? 2 : 0;
  } else if (name === 'jump') { p.hip = [-1, T([-19, -26, -24], j)]; p.lean = T([22, 2, 12], j); p.d = T([3, -1, 3], j); p.hemUp = T([0, 3, 7], j); p.sway = T([0, -2, 0], j); p.near = T([[8, 6], [9, 0], [7, -8]], j); p.far = T([[6, 8], [4, 0], [2, -8]], j); p.fk = j ? 'open' : 'curl'; p.eyes = 2; p.hatDown = T([1, -2, -4], j); p.hat = T([4, -8, -14], j); }
  else if (name === 'land') { p.hip = [-1, T([-18, -22], j)]; p.lean = T([24, 14], j); p.d = T([4, 2], j); p.hatDown = T([4, 2], j); p.hat = T([12, 6], j); p.eyes = 0; p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [[30, 13, { dust: 1, spark: 1, hat: { at: [-2, -30], a: 150 } }], [34, 10, { spark: 1, hat: { at: [-3, -20], a: 172 } }], [32, 11, { hat: { at: [-4, -12], a: 196 } }], [32, 11, { hat: { at: [-4, -11], a: 184 }, spark: 1 }], [32, 11, { hat: { at: [-4, -11], a: 188 } }]];

// ---------------------------------------------------------------- his spells: a mote that wobbles, a spark that flies true, the one that gets away from him
const MP = { a: STARC[2], b: STARC[4], c: STARC[5], d: FIRE[4], e: FIRE[3] };
const MOTES = [`
  ..a..
  .abb.
  abcba
  .bba.
  ..a..`, `
  .a...
  .bba.
  abcb.
  .abba
  ...a.`].map((t) => grid(t, MP)), SPARKS = [`
  .........
  e..ee.bb.
  .eeebbcdc
  e..ee.bb.
  .........`, `
  .e.......
  ..eee.bb.
  eeeebbcdc
  ..eee.bb.
  .e.......`].map((t) => grid(t, MP));
function wild(v) { const im = new Img(15, 15); sparks(im, [7, 7], 6, v * 5 + 2, 6); im.rect(6, 6, 3, 3, FIRE[4]); im.px(7, 7, STARC[5]); im.outline(INK); return { img: im, ox: 7, oy: 7 }; }
const shot = (g, ox, oy) => { const im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(INK); return { img: im, ox, oy }; };
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 4, key, { loop: true }),
      back: clip(K, 'back', 8, 4, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      cast: clip(K, 'cast', 12, [3, 3, 4, 9, 9, 3, 3, 4, 4, 4, 4, 4], key, { ev: { 6: 'spark' } }),
      backfire: clip(K, 'backfire', 13, [3, 3, 4, 10, 10, 3, 5, 8, 8, 6, 5, 4, 4], key, { ev: { 5: 'bang' } }),
      hide: clip(K, 'hide', 8, [3, 3, 10, 10, 10, 10, 5, 4], key),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { mote: MOTES.map((g) => shot(g, 3, 3)), spark: SPARKS.map((g) => shot(g, 7, 3)), wild: [0, 1, 2].map(wild) },
  };
}
