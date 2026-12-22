// The Blood Acolyte (the magi of Phobos), remade from scratch. A street cultist of the tanneries, no surgeon: a wiry
// flagellant novice in a sleeveless robe stiff with old blood, bare scarred arms dyed red to the elbow, a half-shaven
// head with its brow painted red, a hooked flensing knife, a scourge, a brass bowl at his belt, bare bound shins. He
// faces right, soles on y = 0. The robe's two tails, the scourge's barbed tails and his red sash are cloth the game
// hangs on him (src/foes/redo/bloodacolyte.js): this painter gives their hoists (anch).
import { clip, joint, sculpt, drape, smear, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 8, h: 54 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const RED = G.motley, ROBE = dim(G.motley, 1), SKIN = D.skin, RAG = D.hemp, STEEL = G.steel, BRASS = G.brass, WOOD = ENV.wood, HAIR = G.black, APRON = D.parch, DUSTC = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const ROBE_F = dim(ROBE, 1), SKIN_F = dim(SKIN, 2), RED_F = dim(RED, 2);
const GLOW = new Set([RED[4]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// his head (pivot: the top of the neck): shaven, a blood-soaked cloth bound over his eyes, runs of it down his cheeks
const HEADS = [0, 1, 2].map((v) => grid(`
  ...4555...
  ..455555..
  .45555555.
  .rRRRRRRRr
  .RRRrRRrRR
  .34R555R45
  ..3R5554R.
  ..345mm5..
  ..3445555.
  ...3344...
  ....33....`, { h: HAIR[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], m: SKIN[0], r: RED[1], R: RED[3], E: [SKIN[0], SKIN[0], RED[4]][v], W: [SKIN[2], SKIN[5], SKIN[5]][v] }));

function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
// drops of blood off a point (frame px): each a small tear with a bright side
function drops(L, q, n, seed, r = 6) { for (let i = 0; i < n; i++) { const a = -0.6 + hash(i, seed, 1) * 1.4 - 1.2, d = r * (0.5 + hash(i, seed, 2)), x = R(q[0] + Math.cos(a) * d), y = R(q[1] + Math.sin(a) * d); L.rect(x, y, 2, 2, RED[3]); L.px(x, y, RED[4]); L.px(x + 1, y + 2, RED[2]); } }

const base = () => ({ hip: [-1, -29], lean: 10, nod: 0, near: [8, 8], knife: 60, far: [6, 6], scA: 20, eyes: 1, sway: 0, feet: [5, 0, -5, 0], blood: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(20, 2), SF = wT(20.4, 4), TN = add(SN, p.near), TF = add(SF, p.far);
  let tipW = TN, sc = TF;
  const arm = (L, S, T, far) => {
    const el = ikp(S, T, 9.5, 9.5, 1).mid, Sk = far ? SKIN_F : SKIN, Rd = far ? RED_F : RED;
    const up = st.limb(L, S, el, 2.4, 2, Sk, { belly: 0.2, bevel: 1.6, base: 0.62, contrast: 0.56 }); st.limb(L, el, T, 2, 1.5, Rd, { belly: 0.14, bevel: 1.4, base: 0.6, contrast: 0.6 });   // bare, and red from the elbow down
    if (!far) for (const s of [2.4, 5]) { const a = up.J.at(s, -1.6), b = up.J.at(s + 1.4, 1.4); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), SKIN[1]); }   // ritual scars
    const J = joint(P(T), angOf(P(el), P(T)), 5); sculpt(L, J.pts([[-1, -1.7], [2.6, -2.1], [3.6, 0], [2.6, 2.1], [-1, 1.7]]), Rd, { bevel: 1, base: 0.64, contrast: 0.5 }); return J;
  };
  // ---- the far arm and the scourge in it
  st.part((L) => { const J = arm(L, SF, TF, true), Jc = joint(J.at(1.6, 0), J.a + p.scA, 3); tube(L, [Jc.at(-2, 0), Jc.at(8, 0)], [2, 1.6], WOOD, 3, { flat: true }); const q = Jc.at(8.6, 0).map(R); L.rect(q[0] - 1, q[1] - 1, 2, 2, BRASS[5]); sc = W(Jc.at(9, 0)); }, { sep: WOOD[0] });
  // ---- lean legs, the shins bound in rag, bare feet
  const leg = (L, h, fx, up, far) => {
    const A = [fx, -3 - up], Kn = ikp(h, A, 13, 13, -1).mid, Sk = far ? SKIN_F : SKIN, Rg = far ? dim(RAG, 2) : RAG;
    st.limb(L, h, Kn, 3, 2.4, Sk, { bevel: 1.8, base: 0.58, contrast: 0.56 }); st.limb(L, Kn, A, 2.4, 1.8, Rg, { bevel: 1.6, base: 0.58, contrast: 0.6 });
    for (const u of [0.3, 0.6]) { const a = P(mix(Kn, A, u)); L.line(R(a[0] - 2), R(a[1] - 1), R(a[0] + 2), R(a[1] + 1), Rg[1]); }
    const q = P(A).map(R); L.rect(q[0] - 2, q[1], 7, 3, Sk[2]); L.rect(q[0] + 1, q[1], 4, 1, Sk[4]); L.px(q[0] + 5, q[1] + 1, Sk[3]);
  };
  st.part((L) => leg(L, add(p.hip, [2, 1]), p.feet[2], p.feet[3], true));
  st.part((L) => leg(L, add(p.hip, [0, 1]), p.feet[0], p.feet[1], false), { sep: RAG[0] });
  // ---- the robe: sleeveless, to the knee, stiff and dark with old blood, a paler stain run down it; the bowl at his belt
  const tails = [[p.hip[0] - 9 + p.sway, p.hip[1] + 15], [p.hip[0] - 6 + p.sway * 0.6, p.hip[1] + 14]];
  st.part((L) => {
    const top = [JT.at(2, -6.4), JT.at(1, -2.2), JT.at(1, 2.2), JT.at(2, 6.4)], hem = [tails[0], [p.hip[0] - 3 + p.sway * 0.6, p.hip[1] + 16], [p.hip[0] + 3 + p.sway * 0.5, p.hip[1] + 15], [p.hip[0] + 8 + p.sway * 0.4, p.hip[1] + 13]].map(P);
    drape(L, top, hem, ROBE, { folds: 3, depth: 0.2, base: 0.5, lean: 0.1, phase: p.sway * 0.2 });
    for (const [u, n] of [[0.2, 4], [0.55, 3], [0.85, 5]]) { const q = mix(hem[0], hem[3], u); L.poly([[q[0] - 1.6, q[1] + 2], [q[0], q[1] - n], [q[0] + 1.6, q[1] + 2]], 0); }
    const m = sculpt(L, JT.pts([[0, -6.4], [10, -6], [19, -5], [22.6, -2], [22, 3], [18, 5.6], [10, 6.2], [0, 6.6]]), ROBE, { bevel: 3.2, base: 0.56, contrast: 0.62 });
    for (const [s, t, w, h] of [[14, 1, 3, 9], [9, 3, 2, 7], [15, -3, 2, 5]]) { const q = JT.at(s, t).map(R); for (let y = 0; y < h; y++) for (let x = 0; x < w - (y > h - 3 ? 1 : 0); x++) if (m.a(q[0] + x, q[1] + y)) L.px(q[0] + x, q[1] + y, y < 2 ? RED[3] : RED[2]); }   // where it has run
    const ap = sculpt(L, [JT.at(17.6, 2.6), JT.at(16.6, 6), JT.at(2, 6.6), hem[3], add(hem[2], [0, 0]), JT.at(2, 1.4)], APRON, { bevel: 2, base: 0.66, contrast: 0.5 });
    for (const [s, t, w, h] of [[12, 3.4, 3, 6], [5, 4.4, 4, 4], [-5, 3, 3, 7], [-9, 5, 4, 3]]) { const q = JT.at(s, t).map(R); for (let y = 0; y < h; y++) for (let x = 0; x < w - (y > h - 3 ? 1 : 0) - (y === 0 ? 1 : 0); x++) if (ap.a(q[0] + x, q[1] + y)) L.px(q[0] + x, q[1] + y, y < 2 ? RED[3] : RED[2]); }
    const n0 = JT.at(22, 1), n1 = JT.at(17.6, 4); L.line(R(n0[0]), R(n0[1]), R(n1[0]), R(n1[1]), APRON[2]);
    tube(L, [JT.at(2.4, -6.6), JT.at(2, 0), JT.at(2.4, 6.6)], 1.6, RAG, 4, { flat: true }); const kn = JT.at(1.6, 4).map(R); L.rect(kn[0] - 1, kn[1], 3, 3, RAG[5]); L.rect(kn[0], kn[1] + 3, 1, 4, RAG[3]);
    const b0 = JT.at(2, -6.2), b = [b0[0] - 3 - p.sway * 0.5, b0[1] + 7]; L.line(R(b0[0]), R(b0[1]), R(b[0] + 3), R(b[1]), RAG[4]); sculpt(L, [add(b, [-1, 0]), add(b, [6, 0]), add(b, [5, 4]), add(b, [3, 5.4]), add(b, [0, 4])], BRASS, { bevel: 1.4, base: 0.62, contrast: 0.6 }); L.rect(R(b[0]), R(b[1]), 5, 1, RED[2]);
  }, { sep: ROBE[0] });
  // ---- the head
  const N = add(wT(23.4, 2.2), [p.nod * 0.12, 0]);
  st.part((L) => { tube(L, [P(wT(21.6, 2)), P(add(N, [0, -1]))], 2.4, SKIN, 2, { flat: true }); st.stamp(L, HEADS[p.eyes], [4, 10], N); }, { sep: SKIN[0] });
  // ---- the knife arm: a hooked flensing blade
  st.part((L) => {
    const J = arm(L, SN, TN, false), Jk = joint(J.at(1.6, 0), J.a + p.knife, 3); tube(L, [Jk.at(-2, 0), Jk.at(1.4, 0)], 1.8, WOOD, 3, { flat: true });
    L.poly(Jk.pts([[1.4, -1.2], [7, -1.8], [10.4, 0.4], [11.4, 4], [9.4, 2.4], [6.4, 1], [1.4, 1.2]]), (x, y) => (Jk.st(x, y)[1] < 0.2 ? STEEL[6] : STEEL[4])); tipW = W(Jk.at(11, 3));
    if (p.blood) { const q = Jk.at(9, 1).map(R); L.rect(q[0], q[1], 2, 2, RED[4]); drops(L, q, p.blood * 2, j * 3 + 1, 4 + p.blood * 2); }
  }, { sep: SKIN[0] });
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), 6, [RED[1], RED[2], RED[3], RED[4]], { side: p.arcSide || -1 }));
  if (p.fling) st.part((L) => drops(L, P(add(TF, [6, -2])), 6, j * 5, 12));
  if (f.live) { st.hit(add(SN, [0, 2]), add(tipW, [4, 0]), 8); }
  if (p.dust) st.part((L) => { puff(L, P([-12, -1]), 6, j, DUSTC); puff(L, P([12, -1]), 5, j + 3, DUSTC); });
  st.aim(f.name === 'cast' ? add(TF, [6, -2]) : tipW);
  return st.done({ keep: (c) => GLOW.has(c), anch: { tailN: tails[0], tailF: tails[1], scA: sc, scB: add(sc, [1, 1]), sash: wT(1.6, -5) } });
}
// fallen: the stiff robe in a heap, his red arm out of it, the bowl tipped and what was in it, the knife, the scourge
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => { const q = P([x0 + w + 9, -1]); L.poly([add(q, [0, -1.2]), add(q, [6, -1.8]), add(q, [9.4, 0]), add(q, [10, 1.4]), add(q, [0, 1.2])], STEEL[5]); tube(L, [P([x0 - 12, -1.6]), P([x0 - 3, -1.6])], [2, 1.6], WOOD, 3, { flat: true }); });
  st.part((L) => { const n = o.pool || 0; if (n) { const c = P([x0 + w * 0.8, 0]); L.poly([add(c, [-n * 3, 0]), add(c, [-n * 2, -1.6]), add(c, [n * 2.4, -1.6]), add(c, [n * 3.4, 0])], RED[2]); L.rect(R(c[0] - n), R(c[1] - 2), n * 2, 1, RED[3]); } const b = P([x0 + w * 0.8, -1]); sculpt(L, [add(b, [-4, -5]), add(b, [3, -6]), add(b, [5, -1]), add(b, [-2, 0])], BRASS, { bevel: 1.4, base: 0.62, contrast: 0.6 }); });
  st.part((L) => {
    const top = [[x0, -h * 0.5], [x0 + w * 0.3, -h], [x0 + w * 0.6, -h * 0.8], [x0 + w + 2, -h * 0.3]].map(P), hem = [[x0 - 3, 0], [x0 + w * 0.3, 0], [x0 + w * 0.6, 0], [x0 + w + 4, 0]].map(P);
    drape(L, top, hem, ROBE, { folds: 3, depth: 0.26, base: 0.52 }); tube(L, [P([x0 + w * 0.3, -h * 0.7]), P([x0 + w * 0.52, -3]), P([x0 + w * 0.7, -1.6])], [2.4, 2, 1.6], RED, 3);
  }, { sep: ROBE[0] });
  st.part((L) => st.stamp(L, HEADS[0], [4, 10], [x0 - 3, -1], true), { sep: SKIN[0] });
  if (o.dust) st.part((L) => { puff(L, P([x0 - 8, -1]), 7, f.j, DUSTC); puff(L, P([x0 + w + 12, -1]), 6, f.j + 4, DUSTC); });
  return st.done({ keep: (c) => GLOW.has(c), anch: { tailN: [x0 + 1, -3], tailF: [x0 + 4, -2], scA: [x0 - 13, -2], scB: [x0 - 12, -2], sash: [x0 + w * 0.5, -3] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2], STRIDE = 3.5;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 4; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-1 + T([0, 1, 1, 0, 0, -1, -1, 0], j), -29 + b]; p.near = [8, 8 - b]; p.knife = 60 + T([0, 8, 16, 8, 0, -8, -14, -6], j); p.far = [6 + T([0, 0, 1, 1, 0, 0, -1, -1], j), 6]; p.eyes = j === 7 ? 0 : 1; p.nod = T([0, 4, 6, 4, 0, -4, -6, -4], j); }
  else if (name === 'walk') { const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-1, -29 - b]; p.lean = 16; p.sway = -STEP[(j + 7) % 8]; p.feet = [STRIDE * STEP[j], LIFT[j], STRIDE * STEP[q], LIFT[q]]; p.near = [8 - STEP[j] * 2, 8]; p.far = [4 + STEP[j] * 2, 7]; }
  else if (name === 'cast') {   // the knife high, drawn down across his own arm (held, bleeding); then the cut hand flung out at him
    p.near = T([[8, 4], [6, -6], [3, -13], [2, -15], [3, -6], [5, 2], [3, 6], [4, 8], [6, 8], [8, 8], [8, 8], [8, 8]], j); p.knife = T([40, 0, -30, -34, 40, 80, 80, 70, 60, 60, 60, 60], j);
    p.far = T([[6, 4], [7, 0], [8, -2], [8, -2], [6, 0], [-2, -6], [15, -3], [15, 1], [11, 4], [8, 6], [6, 6], [6, 6]], j); p.blood = T([0, 0, 0, 0, 2, 2, 1, 0, 0, 0, 0, 0], j); p.fling = j === 6;
    p.lean = T([10, 6, 2, 0, 8, 2, 26, 26, 20, 14, 10, 10], j); p.nod = T([0, -4, -8, -10, 4, -6, 10, 10, 6, 2, 0, 0], j); p.eyes = j >= 2 && j <= 7 ? 2 : 1; p.hip = [-1 + T([0, -1, -2, -2, 0, -2, 3, 3, 2, 1, 0, 0], j), -29]; p.feet = [5 + (j >= 6 && j <= 8 ? 4 : 0), 0, -5, 0]; p.scA = T([20, 30, 40, 40, 20, -40, 60, 40, 30, 20, 20, 20], j);
    if (j === 4) { p.arc = [[4, -62], [8, -56], [9, -50], [7, -44]]; p.arcSide = 1; }
  } else if (name === 'leap') {   // the blade across his palm, a low crouch (held); then he is thrown at him along the line of it, knife first
    p.near = T([[6, 2], [4, 4], [3, 5], [3, 5.4], [3, 5.4], [10, 0], [15, -4], [15.4, -4], [15, -3], [12, 2], [10, 6], [8, 8], [8, 8]], j); p.knife = T([80, 110, 120, 120, 120, 40, 10, 10, 14, 40, 60, 60, 60], j);
    p.far = T([[6, 2], [6, 4], [6, 5], [6, 5], [6, 5], [-2, 2], [-8, -2], [-8, -2], [-7, -1], [0, 6], [4, 7], [6, 6], [6, 6]], j); p.blood = T([0, 1, 2, 3, 3, 2, 1, 1, 1, 0, 0, 0, 0], j);
    p.hip = T([[-1, -29], [-2, -26], [-3, -22], [-4, -20], [-4, -20], [0, -24], [4, -26], [4, -26], [4, -25], [2, -22], [0, -25], [-1, -28], [-1, -29]], j); p.lean = T([10, 18, 26, 30, 30, 50, 64, 64, 60, 34, 22, 14, 10], j); p.nod = T([0, 6, 10, 12, 12, -10, -30, -30, -28, 0, 4, 0, 0], j);
    p.feet = T([[5, 0, -5, 0], [6, 0, -7, 0], [7, 0, -9, 0], [8, 0, -10, 0], [8, 0, -10, 0], [-2, 4, -14, 0], [-10, 14, -20, 10], [-10, 14, -20, 10], [-8, 12, -18, 8], [8, 0, -12, 0], [8, 0, -8, 0], [6, 0, -6, 0], [5, 0, -5, 0]], j); p.eyes = j >= 2 && j <= 9 ? 2 : 1; p.sway = T([0, 0, 0, 0, 0, -4, -8, -8, -6, 4, 2, 0, 0], j); p.dust = j === 5 || j === 9;
    if (j >= 6 && j <= 8) p.arc = [[-30, -34], [-14, -36], [2, -38], [20, -40]];
  } else if (name === 'ward') {   // the blade drawn across his own breast, arms opened: the ward is his own blood
    p.near = T([[4, -2], [0, -4], [8, -2], [12, 2], [12, 3], [11, 4], [9, 7], [8, 8]], j); p.knife = T([120, 150, 100, 70, 70, 66, 60, 60], j); p.far = T([[6, 2], [4, 0], [-4, 0], [-8, 2], [-8, 3], [-6, 4], [2, 6], [6, 6]], j); p.blood = T([0, 2, 3, 2, 1, 0, 0, 0], j);
    p.lean = T([8, 2, -4, -6, -6, -2, 6, 10], j); p.nod = T([0, -8, -14, -16, -16, -8, 0, 0], j); p.eyes = j >= 1 && j <= 5 ? 2 : 1; if (j === 2) { p.arc = [[2, -50], [6, -46], [10, -44], [14, -44]]; p.arcSide = 1; }
  } else if (name === 'hurt') { p.hip = [-1 - T([1, 3, 3, 2, 0], j), -29]; p.lean = 10 - T([8, 20, 16, 8, 2], j); p.nod = -T([6, 14, 10, 4, 0], j); p.near = T([[9, -4], [4, -12], [7, -8], [8, 4], [8, 8]], j); p.far = T([[2, -6], [-3, -10], [0, -6], [4, 4], [6, 6]], j); p.knife = T([120, 170, 150, 90, 60], j); p.eyes = 2; p.feet = [5 - T([0, 4, 4, 2, 0], j), T([0, 3, 0, 0, 0], j), -5 - T([0, 2, 2, 1, 0], j), 0]; p.sway = -T([1, 3, 2, 1, 0], j); }
  else if (name === 'death') {
    p.eyes = j < 3 ? 2 : 0; p.hip = T([[-4, -29], [-5, -28], [-6, -21], [-7, -13], [-7, -9]], j); p.lean = T([-10, -18, -34, -54, -72], j); p.near = T([[6, -11], [8, -9], [9, -6], [8, -3], [6, 0]], j); p.far = T([[2, -11], [0, -10], [-2, -8], [-3, -5], [-3, -2]], j); p.knife = T([160, 190, 220, 240, 250], j);
    p.feet = T([[5, 0, -5, 0], [6, 0, -3, 0], [9, 0, 2, 0], [12, 0, 5, 0], [14, 0, 8, 0]], j); p.blood = j < 2 ? 1 : 0;
  } else if (name === 'jump') { p.hip = [-1, T([-23, -31, -29], j)]; p.lean = T([24, 4, 14], j); p.feet = T([[6, 0, -6, 0], [3, 6, -3, 2], [7, 3, -5, 7]], j); p.near = T([[8, 8], [9, 0], [7, -7]], j); p.far = T([[6, 6], [3, 0], [1, -6]], j); p.eyes = 2; p.sway = T([0, 2, -3], j); }
  else if (name === 'land') { p.hip = [-1, T([-22, -26], j)]; p.lean = T([26, 16], j); p.feet = [7, 0, -7, 0]; p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [[30, 14, { dust: 1 }], [34, 10, { pool: 1 }], [32, 11, { pool: 2 }], [32, 11, { pool: 3 }], [32, 11, { pool: 3 }]];

// ---------------------------------------------------------------- his blood: a drop thrown, the ward that stands about him
const DP = { a: RED[1], b: RED[2], c: RED[3], d: RED[4] };
const DROPS = [`
  .........
  a.ab.bc..
  .abbbccdc
  a.ab.bcc.
  .........`, `
  .a.......
  ..abbbc..
  aabbbccdc
  ..abbbcc.
  .a.......`].map((t) => grid(t, DP));
function ward(v) {   // a ring of his blood hung in the air about him: runs and drops of it, never a clean circle
  const im = new Img(44, 66);
  for (let i = 0; i < 22; i++) { const a = (i / 22) * 6.283 + v * 0.14, x = 22 + Math.cos(a) * 18, y = 33 + Math.sin(a) * 28, n = 2 + ((i * 7 + v * 3) % 5); if ((i + v) % 5 === 4) continue; im.rect(R(x), R(y), 2, n, RED[2]); im.rect(R(x), R(y), 1, Math.max(1, n - 2), RED[3]); im.px(R(x), R(y + n), RED[4]); }
  im.outline(INK); return { img: im, ox: 22, oy: 62 };
}
const shot = (g, ox, oy) => { const im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(INK); return { img: im, ox, oy }; };
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 6, key, { loop: true }),
      walk: clip(K, 'walk', 8, 5, key, { loop: true }),
      back: clip(K, 'back', 8, 5, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      cast: clip(K, 'cast', 12, [3, 3, 4, 9, 6, 5, 3, 4, 4, 4, 4, 4], key, { ev: { 6: 'drops' } }),
      leap: clip(K, 'leap', 13, [3, 3, 4, 10, 10, 3, 4, 4, 4, 6, 7, 6, 4], key, { live: [6, 7, 8], ev: { 3: 'line', 6: 'go' } }),
      ward: clip(K, 'ward', 8, [3, 4, 4, 6, 6, 5, 4, 4], key, { ev: { 3: 'ward' } }),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { drop: DROPS.map((g) => shot(g, 7, 3)), ward: [0, 1].map(ward) },
  };
}
