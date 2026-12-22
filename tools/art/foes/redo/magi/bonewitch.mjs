// The Bone-witch (the magi of Phobos), remade from scratch. A hedge-witch of the charnel pits, nothing of the castle
// about her: squat and bow-legged under a hump, a cloak of rat pelts with their tails still on, a necklace of teeth,
// a headdress of antler and jawbone over one bright eye, a sack of bones on her back, and a staff with a skull caged
// at its head. She faces right, soles on y = 0. The pelt cloak's two tails and the strings of knucklebones off her
// staff are cloth the game hangs on her (src/foes/redo/bonewitch.js): this painter gives their hoists (anch).
import { clip, joint, sculpt, drape, smear, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 7, h: 46 };
const { FOES_BEASTS: Z, FOES_DEAD: D, ENV } = PAL;
const PELT = Z.rat, SACK = D.sack, RAG = D.hemp, BONE = D.bone, SKIN = D.skinR, SOUL = D.soul, WOOD = ENV.wood, PINK = Z.pink, DUSTC = [ENV.bark[3], ENV.bark[4], D.sack[3]];
const PELT_F = dim(PELT, 2), RAG_F = dim(RAG, 2), SKIN_F = dim(SKIN, 2);
const GLOW = new Set([SOUL[3], SOUL[4], SOUL[5]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// her head (pivot: the top of the neck): a jawbone bound over her brow, one eye bright under it, a hooked nose, no teeth
const HEADS = [0, 1, 2].map((v) => grid(`
  ..bBBBBBb..
  .bB.b.b.Bb.
  .g3444444..
  .g34mmm44..
  gg34mEW455.
  gg334444554
  .g3324455..
  .gg32mm4...
  ..g3344....
  ...g33.....`, { b: BONE[3], B: BONE[5], g: PELT[2], 2: SKIN[1], 3: SKIN[2], 4: SKIN[4], 5: SKIN[5], m: SKIN[0], E: [SKIN[0], SOUL[3], SOUL[4]][v], W: [SKIN[2], SOUL[4], SOUL[5]][v] }));
const SKULLP = { 3: BONE[2], 4: BONE[3], 5: BONE[4], m: D.marrow[0], s: SOUL[4], k: ENV.iron[2], K: ENV.iron[4] };
// the skull caged at the staff's head: v 0 dark, 1 its eyes lit
const CAGED = [0, 1].map((v) => grid(`
  ...KkK...
  ..k.k.k..
  .k45554k.
  .k5${v ? 's' : 'm'}5${v ? 's' : 'm'}5k.
  .k55m55k.
  .k.454.k.
  ..k.k.k..
  ...kKk...`, SKULLP));

function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
// a bone (frame px): a shaft between two knobbed ends
function bone(L, a, b, w = 1.6) { tube(L, [a, b], w, BONE, 3, { flat: true }); for (const q of [a, b]) { L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 2, BONE[4]); L.px(R(q[0]), R(q[1]) - 1, BONE[5]); } }
function staff(L, J, foot, lit) {
  const top = foot + 40; tube(L, [J.at(foot, 0), J.at(foot + 18, 0.8), J.at(top, 0)], [2, 2.4, 2.2], WOOD, 3);
  const c = J.at(top + 4, 0).map(R); L.blit(CAGED[lit ? 1 : 0], c[0] - 4, c[1] - 4); for (const t of [-3, 3]) { const a = J.at(top + 9, t * 0.4), b = J.at(top + 14, t); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), BONE[4]); }
  return J;
}

const base = () => ({ hip: [-2, -16], lean: 24, nod: 0, near: [7, 6], nk: 0, grip: [15, -24], tip: [16, 0], lit: 0, eyes: 1, sway: 0, feet: [5, 0, -7, 0] });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(13, 3), SF = wT(13.4, 4.6), TN = add(SN, p.near);
  const free = p.staffFree, tip = free ? free.tip : add(p.tip, [3, 0]), grip = free ? add(tip, dir(free.a), 24) : add(p.grip, [3, 0]), JS = joint(P(grip), angOf(P(tip), P(grip)), 2), foot = -hypot(grip[0] - tip[0], grip[1] - tip[1]);
  const arm = (L, S, T, far) => {
    const el = ikp(S, T, 7, 7, 1).mid, Sk = far ? SKIN_F : SKIN, Rg = far ? RAG_F : RAG;
    st.limb(L, el, T, 1.7, 1.3, Sk, { bevel: 1, base: 0.62, contrast: 0.5 }); st.limb(L, S, mix(S, el, 1.1), 2.6, 2.6, Rg, { belly: 0.1, bevel: 1.8, base: 0.56, contrast: 0.6 });
    const J = joint(P(T), angOf(P(el), P(T)), 5); sculpt(L, J.pts([[-1, -1.6], [2.4, -2], [3.2, 0], [2.4, 2], [-1, 1.6]]), Sk, { bevel: 1, base: 0.66, contrast: 0.4 });
    if (!far && p.nk) for (const a0 of [-46, -14, 18, 48]) { const b = J.at(3, a0 / 24), t = add(b, dir(J.a + a0), 4.4); L.line(R(b[0]), R(b[1]), R(t[0]), R(t[1]), Sk[4]); }
    return J;
  };
  let head = tip, JS2 = JS;
  st.part((L) => { staff(L, JS, foot, p.lit); head = W(JS.at(foot + 44, 0)); if (!free) arm(L, SF, grip, true); }, { sep: WOOD[0] });
  // ---- bowed legs in rag bindings, bare horny feet
  const leg = (L, h, fx, up, far) => {
    const A = [fx, -2 - up], Kn = add(ikp(h, A, 8, 8, -1).mid, [far ? 1 : 2, 0]), Rg = far ? RAG_F : RAG, Sk = far ? SKIN_F : SKIN;
    st.limb(L, h, Kn, 3, 2.4, Rg, { bevel: 1.8, base: 0.56, contrast: 0.6 }); st.limb(L, Kn, A, 2.2, 1.8, Rg, { bevel: 1.4, base: 0.56, contrast: 0.6 });
    const q = P(A).map(R); L.rect(q[0] - 2, q[1], 7, 2, Sk[2]); L.rect(q[0] + 1, q[1] - 1, 4, 1, Sk[3]); L.px(q[0] + 5, q[1], Sk[4]);
  };
  st.part((L) => leg(L, add(p.hip, [3, 1]), p.feet[2], p.feet[3], true));
  st.part((L) => leg(L, add(p.hip, [0, 1]), p.feet[0], p.feet[1], false), { sep: RAG[0] });
  // ---- the sack of bones on her hump
  st.part((L) => { const c = P(wT(8, -8)); sculpt(L, [add(c, [-6, -5]), add(c, [1, -7]), add(c, [6, -2]), add(c, [5, 6]), add(c, [-3, 8]), add(c, [-7, 3])], SACK, { bevel: 2.6, base: 0.56, contrast: 0.6 }); bone(L, add(c, [-2, -6]), add(c, [-6, -12])); bone(L, add(c, [2, -6]), add(c, [3, -13])); L.line(c[0] - 4, c[1] - 4, c[0] + 4, c[1] - 5, SACK[1]); }, { sep: SACK[0] });
  // ---- the cloak of rat pelts: each skin a lighter back and a dark seam, the tails left on
  const tails = [[p.hip[0] - 9 + p.sway, p.hip[1] + 7], [p.hip[0] - 6 + p.sway * 0.6, p.hip[1] + 6]];
  st.part((L) => {
    const m = sculpt(L, [JT.at(16, -2), JT.at(15.4, 4.6), JT.at(9, 7), JT.at(1, 7), P([p.hip[0] + 6 + p.sway * 0.5, p.hip[1] + 6]), P([p.hip[0] + p.sway * 0.5, p.hip[1] + 8]), P(tails[1]), P(tails[0]), JT.at(1, -7), JT.at(9, -7.4), JT.at(14, -5.6)], PELT, { bevel: 3, base: 0.54, contrast: 0.66, dome: 0.08 });
    for (const [s, t] of [[12, -3], [12, 3], [6, -5], [6, 0.6], [5, 5], [0, -3], [0, 3]]) { const a = JT.at(s, t).map(R); for (let k = 0; k < 4; k++) if (m.a(a[0] + k - 2, a[1] + 3)) L.px(a[0] + k - 2, a[1] + 3, PELT[1]); if (m.a(a[0], a[1])) { L.rect(a[0] - 1, a[1], 3, 2, PELT[4]); L.px(a[0] + 1, a[1] + 3, PINK[3]); L.px(a[0] + 2, a[1] + 4, PINK[2]); } }
    for (let i = 0; i < 6; i++) { const q = mix(JT.at(15.6, 4.6), JT.at(12, 7), i / 5).map(R); L.rect(q[0], q[1], 1, 2, BONE[i & 1 ? 4 : 5]); }   // the necklace of teeth
  }, { sep: PELT[0] });
  // ---- the head under its jawbone, an antler off it
  const N = add(wT(16, 3.4), [p.nod * 0.12, 0]);
  st.part((L) => { st.stamp(L, HEADS[p.eyes], [4, 9], N); const a = P(add(N, [-1, -9])); tube(L, [a, add(a, [-2, -5]), add(a, [-5, -9])], [2, 1.6, 1], BONE, 3); tube(L, [add(a, [-2, -5]), add(a, [1, -9])], [1.4, 1], BONE, 3); tube(L, [add(a, [-3.6, -7]), add(a, [-7, -7])], [1.4, 1], BONE, 3); }, { sep: BONE[0] });
  // ---- the near arm; the bones she throws
  st.part((L) => { const J = arm(L, SN, TN, false); if (p.bones) for (let i = 0; i < p.bones; i++) { const q = J.at(4 + i * 3, i - 1); bone(L, q, add(q, [3, -3 - i]), 1.4); } }, { sep: RAG[0] });
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), 7, [WOOD[2], WOOD[4], BONE[3], BONE[5]], { side: -1 }));
  if (f.live) { st.hit(mix(grip, head, 0.4), head, 7); }
  if (p.dust) st.part((L) => { puff(L, P(add(tip, [-6, -1])), 5, j, DUSTC); puff(L, P(add(tip, [6, -1])), 4, j + 3, DUSTC); });
  st.aim(f.name === 'jaw' ? add(TN, [3, -2]) : head);
  return st.done({ keep: (c) => GLOW.has(c), anch: { tailN: tails[0], tailF: tails[1], boneA: W(JS.at(foot + 38, -2)), boneB: W(JS.at(foot + 34, 2)) } });
}
// fallen: the pelts in a heap, the sack burst and its bones out, the jawbone off her brow, the staff down with its cage
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => staff(L, joint(P([-14, -2]), 92, 2), 0, o.lit), { sep: WOOD[0] });
  st.part((L) => { for (let i = 0; i < 4; i++) bone(L, P([x0 - 8 + i * 5, -1 - (i & 1)]), P([x0 - 3 + i * 5, -3 + (i & 1) * 2])); });
  st.part((L) => {
    const m = sculpt(L, [[x0 - 2, 0], [x0, -h * 0.6], [x0 + w * 0.3, -h], [x0 + w * 0.6, -h * 0.8], [x0 + w + 2, -h * 0.3], [x0 + w + 4, 0]].map(P), PELT, { bevel: 3, base: 0.54, contrast: 0.66 });
    for (const [u, v] of [[0.2, 0.6], [0.45, 0.7], [0.7, 0.4]]) { const a = P([x0 + w * u, -h * v]).map(R); if (m.a(a[0], a[1])) { L.rect(a[0] - 1, a[1], 3, 2, PELT[4]); L.px(a[0] + 2, a[1] + 3, PINK[3]); } }
    sculpt(L, [[x0 + w * 0.5, -1], [x0 + w * 0.54, -5], [x0 + w * 0.68, -5], [x0 + w * 0.72, -1]].map(P), SKIN, { bevel: 1, base: 0.62, contrast: 0.4 });
  }, { sep: PELT[0] });
  st.part((L) => { const q = P(o.jaw); tube(L, [add(q, [-5, 0]), add(q, [0, -3]), add(q, [5, 0])], [2, 2.4, 2], BONE, 3); for (const dx of [-3, -1, 1, 3]) L.px(R(q[0] + dx), R(q[1] - 4 + Math.abs(dx) * 0.5), BONE[5]); }, { sep: BONE[0] });
  if (o.dust) st.part((L) => { puff(L, P([x0 - 6, -1]), 6, f.j, DUSTC); puff(L, P([x0 + w + 8, -1]), 5, f.j + 4, DUSTC); });
  return st.done({ keep: (c) => GLOW.has(c), anch: { tailN: [x0 + 1, -3], tailF: [x0 + 4, -2], boneA: [20, -3], boneB: [16, -3] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 4, 2], STRIDE = 2.5;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 14; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-2, -16 + b]; p.grip = [15, -24 + b]; p.near = [7 + T([0, 1, 1, 0, 0, -1, -1, 0], j), 6 - b]; p.nk = j >= 4 && j <= 6 ? 1 : 0; p.eyes = j === 7 ? 0 : 1; p.nod = T([0, 4, 6, 4, 0, -4, -6, -4], j); p.lit = j === 3 ? 1 : 0; }
  else if (name === 'walk') { const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-2 + b, -16 - Math.abs(b)]; p.lean = 28; p.sway = -STEP[(j + 7) % 8]; p.feet = [-1 + STRIDE * STEP[j], LIFT[j], -1 + STRIDE * STEP[q], LIFT[q]]; p.tip = [16 + STRIDE * STEP[q], -LIFT[q]]; p.grip = [15 + STRIDE * STEP[q] * 0.3, -24 - LIFT[q]]; p.near = [6 - STEP[j], 6]; }
  else if (name === 'attack') {   // the staff heaved up over her hump (held), and brought down cage first
    p.tip = T([[16, 0], [15, -6], [12, -14], [12, -14], [-4, -22], [2, -36], [4, -30], [16, 0]], j); p.grip = T([[15, -24], [11, -27], [6, -30], [6, -31], [8, -32], [12, -24], [13, -22], [15, -24]], j);
    if (j === 4) p.arc = [[0, -55], [13, -60], [25, -56], [32, -49]]; if (j === 5) p.arc = [[32, -49], [37, -36], [37, -20], [32, -3]];
    p.lean = T([24, 16, 8, 6, 30, 40, 34, 24], j); p.hip = [-2 + T([0, -1, -2, -2, 2, 4, 2, 0], j), -16]; p.eyes = j >= 1 && j <= 5 ? 2 : 1; p.lit = j >= 2 && j <= 5 ? 1 : 0; p.feet = [5 + (j >= 4 && j <= 6 ? 4 : 0), 0, -7, 0]; p.dust = j === 5;
  } else if (name === 'curse') {   // the cage shaken at him, its skull's eyes lit; her free hand claws the curse out of it
    p.tip = T([[16, 0], [16, -3], [15, -6], [14, -8], [14, -8], [16, -5], [18, 0], [18, 0], [17, 0], [16, 0], [16, 0], [16, 0]], j); p.grip = T([[15, -24], [15, -27], [14, -30], [13, -32], [13, -32], [15, -29], [17, -23], [17, -23], [16, -24], [15, -24], [15, -24], [15, -24]], j);
    p.near = T([[7, 4], [8, -2], [9, -8], [9, -11], [10, -11], [10, -6], [9, 2], [8, 5], [7, 6], [7, 6], [7, 6], [7, 6]], j); p.nk = j >= 1 && j <= 6 ? 1 : 0; p.lit = j >= 2 && j <= 7 ? 1 : 0; p.lean = T([24, 20, 14, 10, 9, 18, 32, 32, 28, 26, 24, 24], j); p.eyes = j >= 2 && j <= 7 ? 2 : 1; p.nod = T([0, -4, -8, -10, -10, 0, 8, 8, 4, 0, 0, 0], j);
  } else if (name === 'jaw') {   // a fistful of bones out of the sack, held up and rattled; cast on the floor at his feet
    p.near = T([[-4, -4], [-7, -6], [-2, -10], [2, -13], [3, -13.4], [9, -9], [13, 2], [12, 5], [10, 6], [8, 6], [7, 6], [7, 6]], j); p.nk = 1; p.bones = T([0, 2, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0], j);
    p.lean = T([20, 14, 10, 8, 8, 20, 38, 36, 30, 26, 24, 24], j); p.nod = T([-6, -10, -10, -10, -10, 0, 10, 10, 6, 2, 0, 0], j); p.eyes = j >= 1 && j <= 7 ? 2 : 1; p.hip = [-2 + T([0, -1, -2, -2, -2, 1, 3, 3, 2, 1, 0, 0], j), -16]; p.lit = j === 3 || j === 4 ? 1 : 0;
  } else if (name === 'cage') {   // the staff driven down and both hands on it, down small behind it
    p.tip = j === 0 ? [12, -8] : [12, 0]; p.grip = j === 0 ? [11, -32] : [12, -22]; p.near = j === 0 ? [8, -6] : j === 7 ? [7, 5] : [11, 2]; p.lean = T([14, 34, 36, 36, 36, 36, 30, 24], j); p.hip = [-2, -16 + T([0, 2, 3, 3, 3, 3, 2, 0], j)]; p.lit = j >= 1 && j <= 6 ? 1 : 0; p.eyes = j >= 1 && j <= 6 ? 2 : 1; p.dust = j === 1;
  } else if (name === 'hurt') { p.hip = [-2 - T([1, 3, 3, 2, 0], j), -16]; p.lean = 24 - T([10, 24, 18, 9, 2], j); p.nod = -T([6, 14, 10, 4, 0], j); p.near = T([[8, -4], [3, -10], [6, -7], [7, 2], [7, 6]], j); p.nk = 1; p.grip = [15 - T([1, 4, 4, 2, 0], j), -24]; p.eyes = 2; p.feet = [5 - T([0, 4, 4, 2, 0], j), T([0, 3, 0, 0, 0], j), -7 - T([0, 2, 2, 1, 0], j), 0]; p.sway = -T([1, 3, 2, 1, 0], j); }
  else if (name === 'death') {
    p.eyes = j < 3 ? 2 : 0; p.nk = 1; p.hip = T([[-5, -16], [-5, -15], [-3, -12], [-2, -9], [-1, -7]], j); p.lean = T([8, 14, 40, 62, 80], j); p.near = T([[5, -9], [6, 2], [10, 7], [10, 6], [9, 4]], j); p.feet = T([[5, 0, -7, 0], [4, 0, -8, 0], [6, 0, -10, 0], [7, 0, -12, 0], [8, 0, -13, 0]], j);
    if (j < 2) { p.grip = T([[12, -24], [13, -23]], j); p.tip = [17, 0]; } else p.staffFree = { tip: [18, 0], a: T([0, 0, 156, 128, 102], j) };
  } else if (name === 'jump') { p.hip = [-2, T([-12, -19, -17], j)]; p.lean = T([34, 16, 26], j); p.feet = T([[6, 0, -8, 0], [3, 5, -3, 2], [7, 2, -6, 5]], j); p.tip = T([[16, 0], [14, -7], [15, -4]], j); p.grip = T([[15, -20], [14, -28], [14, -26]], j); p.near = T([[7, 6], [8, 0], [6, -6]], j); p.nk = 1; p.eyes = 2; }
  else if (name === 'land') { p.hip = [-2, T([-11, -14], j)]; p.lean = T([36, 30], j); p.feet = [7, 0, -9, 0]; p.grip = [15, T([-19, -21], j)]; p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [[28, 13, { dust: 1, lit: 1, jaw: [22, -8] }], [32, 9, { lit: 1, jaw: [24, -3] }], [30, 10, { jaw: [24, -2] }], [30, 10, { jaw: [24, -2] }], [30, 10, { jaw: [24, -2] }]];

// ---------------------------------------------------------------- her things: the skull she sends, the jaw that knits on the floor, the cage
const SK = [`
  ..........
  a...3455..
  .ab.45555.
  abbb5s5s5.
  .ab.55m55.
  a....454..
  ..........`, `
  ..........
  .a..3455..
  abb.45555.
  .abb5s5s5.
  abb.55m55.
  .a...454..
  ..........`].map((t) => grid(t, { ...SKULLP, a: SOUL[2], b: SOUL[3] }));
function jaw(v) {   // v 0 bones lying, 1 knitting, 2 open wide, 3 shut
  const im = new Img(40, 30), y0 = 27, open = [0, 6, 14, 2][v];
  if (v === 0) { for (let i = 0; i < 5; i++) bone(im, [6 + i * 6, y0 - (i & 1) * 2], [10 + i * 6, y0 - 2 + (i & 1) * 2], 1.4); }
  else for (const s of [-1, 1]) { const pts = [[20 + s * 2, y0], [20 + s * 9, y0 - 2 - open * 0.3], [20 + s * 15, y0 - 4 - open], [20 + s * 17, y0 - 9 - open * 1.2]]; tube(im, pts, [3, 3, 2.4, 2], BONE, 3); if (v > 1) for (let k = 1; k < 5; k++) { const q = mix(pts[1], pts[3], k / 5); im.poly([[q[0] - 1.6, q[1]], [q[0] + 1.6, q[1]], [q[0] - s * (v === 3 ? 1 : 3), q[1] - 5]], BONE[5]); } }
  if (v > 0) { im.rect(18, y0 - 1, 4, 2, BONE[4]); if (v === 2) { im.px(19, y0 - 3, SOUL[4]); im.px(21, y0 - 3, SOUL[4]); } }
  im.outline(INK); return { img: im, ox: 20, oy: 28 };
}
function cage(v) { const im = new Img(40, 50); for (let i = 0; i < 6; i++) { const x = 4 + i * 6.4, lean = (i - 2.5) * 1.6; tube(im, [[x, 48], [x - lean * 0.4, 24], [20 + (x - 20) * 0.3, 4 + v]], [2.4, 2, 1.4], i & 1 ? dim(BONE, 1) : BONE, 3); im.rect(R(x - lean * 0.4) - 1, 23, 3, 2, BONE[5]); } tube(im, [[4, 34], [20, 32], [36, 34]], 1.6, BONE, 2, { flat: true }); im.outline(INK); return { img: im, ox: 20, oy: 48 }; }
const shot = (g, ox, oy) => { const im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(INK); return { img: im, ox, oy }; };
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 5, key, { loop: true }),
      back: clip(K, 'back', 8, 5, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      attack: clip(K, 'attack', 8, [3, 4, 8, 13, 3, 4, 6, 5], key, { live: [4, 5] }),
      curse: clip(K, 'curse', 12, [3, 3, 4, 9, 9, 3, 4, 4, 4, 4, 4, 4], key, { ev: { 6: 'skull' } }),
      jaw: clip(K, 'jaw', 12, [3, 3, 4, 9, 9, 3, 4, 5, 5, 4, 4, 4], key, { ev: { 6: 'bones' } }),
      cage: clip(K, 'cage', 8, [3, 3, 5, 6, 6, 5, 4, 4], key, { ev: { 2: 'up' } }),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { skull: SK.map((g) => shot(g, 7, 4)), jaw: [0, 1, 2, 3].map(jaw), cage: [0, 1].map(cage) },
  };
}
