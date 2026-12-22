// The Butler (the Household), remade from scratch. A tall, gaunt, impeccable old man who never stopped serving: a
// black tailcoat over a stiff white shirt front and a wine waistcoat, white gloves, hair oiled flat to a skull of a
// head, a face like a death-mask of courtesy. He stands ramrod straight, three-quarter turned, one arm folded behind
// his back (it keeps a folded tablecloth there), the other holding a silver salver on its fingertips with a tower
// of plates on it. He faces right, soles on y = 0. The coat's two tails are cloth the game hangs on him
// (src/foes/redo/butler.js). The salver and its plates are drawn where they are, never turned as a picture.
import { clip, joint, sculpt, smear, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { tube, T, STEP, LIFT, plankHip, arm as limbArm, leg as limbLeg } from './_body.mjs';

const K = { w: 8, h: 56 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const COAT = G.tails, TROU = dim(G.black.slice(0, 5), 1), SATIN = G.black[5], LINEN = G.linen, WINE = G.wine, SKIN = D.porcelain, HAIR = G.black, STEEL = G.steel, PORC = G.porcelain, BRASS = G.brass, SHOE = G.black;
const COAT_F = dim(COAT, 1), TROU_F = dim(TROU, 2), LINEN_F = dim(LINEN, 1);

// his head (pivot: the foot of the collar): hair oiled flat back off a high brow, a sunk eye, a long nose, a thin
// shut mouth, a hollow cheek, the wing collar and the black tie under it. v: 0 eyes open, 1 lowered
const HEADS = [0, 1].map((v) => grid(`
  ...kkkkkk...
  ..kHHHHHHk..
  .kHhhhhSSSk.
  .khhhdSSSSk.
  .khhdSbbbSk.
  .khdSSdESSSk
  .khdSSSSSSSk
  ..kdSdSSSnk.
  ..kdSdSmmk..
  ..kddSSSSk..
  ...kddSSk...
  ..kwwddkt...
  ..kWWWwtt...`, { k: HAIR[0], H: HAIR[4], h: HAIR[1], S: SKIN[4], d: SKIN[2], b: SKIN[1], E: v ? SKIN[2] : SKIN[0], n: SKIN[3], m: SKIN[1], w: LINEN[3], W: LINEN[4], t: HAIR[0] }));
// the same head bowed: the oiled crown first
const HEADB = grid(`
  ....kkkkkk..
  ..kkHHHHHHk.
  .kHHhhhhhhHk
  .khhhhHhhhhk
  .khhhhhhSSSk
  ..khhdSSSSSk
  ..kwdSSbbSk.
  .kWwkdSSESk.
  .kWk.kdSSnk.
  ......kmmk..
  .......kk...`, { k: HAIR[0], H: HAIR[4], h: HAIR[1], S: SKIN[4], d: SKIN[2], b: SKIN[1], E: SKIN[0], n: SKIN[3], m: SKIN[1], w: LINEN[3], W: LINEN[4] });

// an ellipse in frame pixels: centre c, half-axes a (along its tilt th, the front edge up) and b
const ell = (c, a, b, th, n = 16) => Array.from({ length: n }, (_, i) => { const u = (i / n) * Math.PI * 2, x = Math.cos(u) * a, y = Math.sin(u) * b; return [c[0] + x * Math.cos(th) + y * Math.sin(th), c[1] - x * Math.sin(th) + y * Math.cos(th)]; });
// the salver: bright silver, a moulded rim, a glint
function salver(L, c, th, b, a = 10) {
  const m = sculpt(L, ell(c, a, Math.max(1.6, b), th), STEEL, { bevel: 1.4, base: 0.66, contrast: 0.6 });
  for (let s = -a + 2; s <= a - 3; s++) { const x = R(c[0] + s * Math.cos(th)), y = R(c[1] - s * Math.sin(th) - (b > 2.4 ? b * 0.4 : 0.6)); if (m.a(x, y)) L.px(x, y, s > -3 && s < 2 ? STEEL[6] : STEEL[5]); }
  if (b > 2.4) for (const q of ell(c, a - 2.4, b - 1.6, th, 22)) { const x = R(q[0]), y = R(q[1]); if (m.a(x, y) && q[1] > c[1]) L.px(x, y, STEEL[2]); }
}
// one plate, edge on: its centre in frame pixels, the way it lies (th), its half-width
function plate(L, c, th, hw = 4.5) {
  const u = [Math.cos(th), -Math.sin(th)], n = [-Math.sin(th), -Math.cos(th)], at = (s, t) => [c[0] + u[0] * s + n[0] * t, c[1] + u[1] * s + n[1] * t];
  L.poly([at(-hw, 1), at(hw, 1), at(hw - 1.4, -1), at(-hw + 1.4, -1)], (x, y) => { const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], t = dx * n[0] + dy * n[1], s = dx * u[0] + dy * u[1]; return t > 0 ? (s < -1 ? PORC[5] : PORC[4]) : PORC[2]; });
}
function shard(L, q, k) { const s = 2 + (k % 3); L.poly([[q[0] - s, q[1]], [q[0] - 1 + (k & 1), q[1] - s], [q[0] + s, q[1]]], PORC[k & 1 ? 4 : 3]); L.rect(R(q[0] - s), R(q[1]) - 1, 2, 1, PORC[5]); }

const base = () => ({ hip: [-1, -28], lean: -2, near: [19, -1], far: null, sv: { th: 0, b: 1.6 }, n: 5, wob: 0, hop: 0, head: 0, feet: [3, 0, -4, 0], cloth: null, pl: null, held: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  if (!p.plank) p.hip = [p.hip[0], p.hip[1] - 4];
  const JT = joint(P(p.hip), 180 - p.lean, 2), wT = (s, t) => W(JT.at(s, t)), SN = wT(17.6, -1.6), SF = wT(18.4, 3);
  const TN = p.side ? add(SN, mix([0, 0], [p.hip[0] - SN[0], p.hip[1] - SN[1]], 0.86)) : add(SN, p.near), back = wT(4.6, -5.4), TF = p.far ? add(SF, p.far) : back;
  const arm = (L, S, Tg, far, bend) => limbArm(st, L, S, Tg, { coat: far ? COAT_F : COAT, cuff: far ? LINEN_F : LINEN, glove: far ? LINEN_F : LINEN, bend });
  // ---- the cloth he keeps behind him, when it is out and behind him
  const drawCloth = (L) => { const c = p.cloth.map(P), w = c.map((_, i) => 4.4 - (i / (c.length - 1)) * 2.2); tube(L, c, w, LINEN, 3); for (let i = 1; i + 1 < c.length; i += 1) { const a = mix(c[i], c[i + 1], 0.5); L.rect(R(a[0]), R(a[1]), 2, 1, LINEN[2]); } };
  if (p.cloth && p.clothBack) st.part(drawCloth, { sep: LINEN[0] });
  // ---- the far arm: folded behind his back, or out with a plate or the cloth
  st.part((L) => { const J = arm(L, SF, TF, true, p.far ? 1 : -1); if (p.held) plate(L, J.at(3.4, 0), p.held === 2 ? 1.2 : 0.3, 4.5); });
  // ---- his legs: narrow black trousers with a pressed crease, polished shoes
  const leg = (L, h, fx, up, far) => limbLeg(st, L, h, fx, up, { ramp: far ? TROU_F : TROU, crease: SATIN, shoe: SHOE, far, flat: p.plank > 50 });
  st.part((L) => leg(L, add(p.hip, [1.4, 0.6]), p.feet[2], p.feet[3], true));
  st.part((L) => leg(L, add(p.hip, [-0.6, 0.6]), p.feet[0], p.feet[1], false), { sep: TROU[0] });
  // ---- the trunk: a narrow coat cut square at the shoulder, the stiff shirt front, the waistcoat, two studs
  st.part((L) => {
    const m = sculpt(L, JT.pts([[-1.4, -3.6], [7, -4.4], [15, -4.8], [19.4, -4], [21, -1], [20.4, 3], [16, 4.8], [8, 4.4], [1, 3.8], [-1.4, 1]]), COAT, { bevel: 2.4, base: 0.66, contrast: 0.62 });
    L.poly(JT.pts([[19.6, 0.6], [19.4, 4.4], [14, 5.2], [6, 4.8], [5, 1.2], [12, 0.4]]), (x, y) => (m.a(x, y) ? (JT.st(x, y)[1] > 3.2 ? LINEN[4] : LINEN[3]) : 0));
    L.poly(JT.pts([[0.4, 0.6], [5.4, 1.4], [6, 4.6], [0.6, 4]]), (x, y) => (m.a(x, y) ? (JT.st(x, y)[1] > 2.8 ? WINE[3] : WINE[2]) : 0));
    for (const s of [9, 13]) { const q = JT.at(s, 3).map(R); if (m.a(q[0], q[1])) L.rect(q[0], q[1], 1, 2, STEEL[1]); }
    { const a = JT.at(4.4, 1.4).map(R), b = JT.at(2.4, 4).map(R); L.line(a[0], a[1], b[0], b[1], BRASS[5]); L.rect(b[0], b[1], 2, 2, BRASS[4]); }
    const a = JT.at(19.4, 1), b = JT.at(6, 1.6); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), COAT[4]);   // the lapel's edge
    const c = JT.at(8, -3).map(R), d = JT.at(16, -3.4).map(R); L.line(c[0], c[1], d[0], d[1], COAT[1]);   // the seam down his back
  }, { sep: COAT[0] });
  // ---- his head on its collar
  const N = add(wT(20.4, 0.4), [p.head * 0.5, p.head > 6 ? 2 : 0]);
  st.part((L) => (p.head > 6 ? st.stamp(L, HEADB, [4, 9], add(N, [3, 3])) : st.stamp(L, HEADS[p.eyes || 0], [5, 12], N)), { sep: HAIR[0] });
  // ---- the near arm, the salver on its fingertips and the tower on it
  const cS = p.sv ? add(TN, [1 + (p.sv.dx || 0), -5.4 - p.sv.b * 0.4]) : null;
  st.part((L) => {
    const c0 = P(SN); sculpt(L, [add(c0, [-3.6, -1.6]), add(c0, [0, -3.4]), add(c0, [3.4, -1.6]), add(c0, [3.2, 2.6]), add(c0, [-3.4, 2.6])], COAT, { bevel: 1.6, base: 0.74, contrast: 0.6 });
    const J = arm(L, SN, TN, false, p.bendN || -1);
    if (cS) for (const t of [-1.6, 0, 1.6]) { const q = J.at(3.6, t).map(R); L.rect(q[0], R(P(TN)[1]) - 4, 1, 2, LINEN[4]); }   // his fingertips under it
  }, { sep: COAT[0] });
  if (cS) st.part((L) => {
    const c = P(cS), th = p.sv.th;
    if (p.n && !p.pl) for (let i = 0; i < p.n; i++) { const up = p.sv.b + 0.6 + i * 2 + p.hop * (i + 1) * 0.5, sl = Math.sin((p.wob + i) * 1.3) * (p.wobA || 0) * (i / 4) - Math.sin(th) * i * 0.2 + (p.lag || 0) * i * 0.5; plate(L, [c[0] - Math.sin(th) * up + Math.cos(th) * sl, c[1] - Math.cos(th) * up - Math.sin(th) * sl], th); }
    salver(L, c, th, p.sv.b);
    if (p.ring) { for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2 + j, r = 8 + p.ring * 4; L.rect(R(c[0] + Math.cos(a) * r), R(c[1] + Math.sin(a) * r * 0.9), 2 + (k & 1), 1 + (k & 1), STEEL[6]); } }
  }, { sep: STEEL[0] });
  if (p.pl) st.part((L) => { for (const [x, y, th, sh] of p.pl) { const q = P([x, y]); if (sh) shard(L, q, sh); else plate(L, q, th || 0); } }, { sep: PORC[0] });
  if (p.fs) st.part((L) => salver(L, P([p.fs[0], p.fs[1]]), p.fs[2], p.fs[3]), { sep: STEEL[0] });
  if (p.cloth && !p.clothBack) st.part(drawCloth, { sep: LINEN[0] });
  if (p.crack) st.part((L) => { const q = P(p.crack).map(R); for (const [dx, dy, w, h] of [[0, -4, 2, 3], [3, -2, 3, 1], [3, 2, 2, 2], [-1, 3, 1, 3], [-4, 0, 2, 1]]) L.rect(q[0] + dx, q[1] + dy, w, h, LINEN[4]); });
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), p.arcW || 8, p.arcC || [LINEN[1], LINEN[2], LINEN[3], LINEN[4]], { side: p.arcSide || -1 }));
  if (f.live && p.hits) for (const [a, b, r] of p.hits) st.hit(a === 'N' ? add(N, [2, -6]) : a === 'S' ? add(cS, [0, 0]) : a, b === 'N' ? add(N, [8, -5]) : b === 'S' ? add(cS, [10, 0]) : b, r);
  st.aim(p.aim || (cS ? add(cS, [10, 0]) : add(N, [8, -4])));
  return st.done({ anch: { tailA: wT(0.4, -3.8), tailB: wT(1.4, -2.2) } });
}
// fallen: laid out on his back like a board, toes up, his gloves folded on his shirt front; the salver ringing down
// beside him and what is left of the plates
function heap(st, f, o) {
  const { P } = st, u = o.up || 0;
  st.part((L) => {
    for (const x of [-1, 2]) { const q = P([x, -4]); sculpt(L, [add(q, [-2, -4]), add(q, [1.6, -5]), add(q, [2.4, 4]), add(q, [-2.4, 4])], x > 0 ? dim(SHOE, 1) : SHOE, { bevel: 1.4, base: 0.5, contrast: 0.7 }); L.rect(R(q[0] - 1), R(q[1] - 4), 2, 1, SHOE[5]); }
    tube(L, [P([-2, -3 - u * 0.2]), P([-15, -3.4 - u * 0.5]), P([-27, -4 - u])], [3.4, 3.8, 4.4], TROU, 3);
    const m = sculpt(L, [[-26, -0.4], [-26.4, -8 - u], [-36, -9.4 - u], [-45, -8.4 - u], [-47, -4 - u], [-46, -0.4]].map(P), COAT, { bevel: 2.4, base: 0.52, contrast: 0.62 });
    L.poly([[-31, -9 - u], [-44, -8.6 - u], [-44, -6.4 - u], [-31, -6.6 - u]].map(P), (x, y) => (m.a(x, y) ? LINEN[3] : 0));
    L.poly([[-27, -8.4 - u], [-31, -9 - u], [-31, -6.4 - u], [-27, -6 - u]].map(P), (x, y) => (m.a(x, y) ? WINE[2] : 0));
    tube(L, [P([-42, -5 - u]), P([-37, -3 - u]), P([-34, -8.4 - u])], 2.8, COAT, 3);
    const h = P([-35, -10.4 - u]); sculpt(L, [add(h, [-3, -1.6]), add(h, [2.4, -1.8]), add(h, [3, 1.4]), add(h, [-3, 1.6])], LINEN, { bevel: 1.2, base: 0.74, contrast: 0.5 });
  }, { sep: COAT[0] });
  st.part((L) => {   // his head, face up: the nose, the shut eye, the oiled hair
    const c = P([-52, -5 - u]); sculpt(L, [add(c, [-4.6, -2]), add(c, [-2, -4.6]), add(c, [3, -4.4]), add(c, [4.6, -1]), add(c, [4.4, 3.6]), add(c, [-3.6, 4])], SKIN, { bevel: 1.8, base: 0.7, contrast: 0.5 });
    L.poly([add(c, [-5.4, -2]), add(c, [-2, -5.2]), add(c, [-1, -3]), add(c, [-2.6, 4.6]), add(c, [-5, 4.4])], HAIR[1]); L.rect(R(c[0] - 4), R(c[1] - 3), 1, 4, HAIR[4]);
    L.rect(R(c[0] + 1), R(c[1] - 7), 2, 3, SKIN[4]); L.px(R(c[0]), R(c[1] - 2), SKIN[1]); L.px(R(c[0] + 1), R(c[1] - 2), SKIN[1]); L.rect(R(c[0] + 3), R(c[1] + 1), 1, 2, SKIN[1]);
    L.rect(R(c[0] + 4), R(c[1] + 1), 2, 4, LINEN[4]);
  }, { sep: HAIR[0] });
  st.part((L) => { salver(L, P([o.sx, -o.sb - 1.6]), o.sth, o.sb); }, { sep: STEEL[0] });
  st.part((L) => { for (let k = 0; k < 7; k++) shard(L, P([10 + k * 5 + (k & 1) * 2, -0.6 - (k < o.fly ? (o.up || 0) * 3 + k : 0)]), k + 1); if (o.whole) plate(L, P([30, -1.6]), 0); }, { sep: PORC[0] });
  return st.done({ anch: { tailA: [-28, -1], tailB: [-30, -1] } });
}

const STRIDE = 2.2;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); return b; }
  if (name === 'idle') { const b = T([0, 0, 0, 1, 1, 1, 0, 0], j); p.hip = [-1, -28]; p.near = [19, -1 - b]; p.wob = j; p.wobA = 0.5; p.eyes = j === 6 ? 1 : 0; }
  else if (name === 'walk') { const q = (j + 4) % 8, b = T([0, 1, 0, 0, 0, 1, 0, 0], j); p.hip = [-1, -28 + b * 0.6]; p.feet = [1 + STRIDE * STEP[j], LIFT[j], -2 + STRIDE * STEP[q], LIFT[q]]; p.wob = j; p.wobA = 0.7; }
  else if (name === 'throw') {   // the hand from behind his back takes the top plate, holds it at his breast (held), and flicks it flat
    p.far = T([null, [12, -15], [5, -2], [5, -2], [5, -2], [17, -3], [15, 2], [4, 7]], j); p.n = j >= 1 ? 4 : 5; p.held = j >= 2 && j <= 4 ? 1 : 0; p.lean = T([-2, -2, -4, -6, -6, 6, 4, 0], j); p.eyes = j >= 2 && j <= 4 ? 1 : 0;
    p.hip = [-1 + T([0, 0, -1, -1, -1, 2, 1, 0], j), -28]; if (j === 5) { p.arc = [[2, -46], [10, -49], [18, -48], [26, -46]]; p.arcW = 5; } p.aim = [22, -46]; p.wob = j; p.wobA = 0.8;
  } else if (name === 'serve') {   // the salver drawn back to his breast (held) and its rim driven out; not a plate stirs
    p.near = T([[19, -1], [8, -4], [3, 2], [3, 2], [18, 4], [19, 4], [16, -4], [19, -1]], j); p.lean = T([-2, -4, -6, -6, 14, 16, 6, -2], j); p.lag = T([0, 0.4, 0.2, 0, -1, -0.4, 0.4, 0], j);
    p.hip = [-1 + T([0, -1, -2, -2, 5, 6, 3, 0], j), -28 + T([0, 0, 0, 0, 1, 1, 0, 0], j)]; p.feet = [3 + T([0, 0, 0, 0, 8, 9, 5, 0], j), 0, -4, 0]; p.eyes = j >= 2 && j <= 5 ? 1 : 0;
    if (j === 4) { p.arc = [[10, -51], [20, -52], [30, -51], [38, -50]]; p.arcW = 6; p.arcC = [STEEL[2], STEEL[4], STEEL[5], STEEL[6]]; } p.hits = [['S', 'S', 6]];
  } else if (name === 'lash') {   // the tablecloth out from behind his back, hung at arm's length behind him (held), and cracked out low
    const far = T([[-7, 8], [-9, 2], [-8, -9], [-8, -10], [-8, -9], [4, -13], [12, 8], [12, 9], [9, 8], [3, 9], [-5, 8]], j); p.far = far; p.lean = T([-2, -4, -8, -9, -8, 2, 14, 14, 8, 2, -2], j);
    p.hip = [-1 + T([0, -1, -2, -2, -2, 0, 4, 4, 2, 1, 0], j), -28 + T([0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0], j)]; p.feet = [3 + T([0, 0, 0, 0, 0, 2, 7, 7, 4, 1, 0], j), 0, -4, 0]; p.eyes = j >= 2 && j <= 7 ? 1 : 0; p.lag = T([0, 0, 0.3, 0.3, 0.3, 0, -0.6, -0.3, 0, 0, 0], j);
    const s = (j & 1) * 1.4, shape = T([[[0, 0], [-2, 5], [0, 9]], [[0, 0], [-4, 8], [-2, 16], [-5, 24]], [[0, 0], [-6 + s, 9], [-3 - s, 22], [-8 + s, 34], [-5, 44]], [[0, 0], [-5 - s, 9], [-4 + s, 22], [-7 - s, 34], [-6, 45]], [[0, 0], [-6 + s, 9], [-3 - s, 22], [-8 + s, 34], [-5, 44]],
      [[0, 0], [-12, -9], [-26, -6], [-34, 8]], [[0, 0], [14, 4], [30, 12], [46, 8], [62, 13]], [[0, 0], [14, 7], [30, 10], [46, 15], [58, 19]], [[0, 0], [10, 9], [24, 20], [36, 25]], [[0, 0], [4, 9], [10, 16], [14, 20]], [[0, 0], [-2, 6], [0, 10]]], j);
    p.clothAt = shape; p.clothBack = j <= 5 || j === 10; if (j === 5) { p.arc = [[-30, -40], [-12, -68], [12, -66], [34, -44]]; p.arcW = 9; } if (j === 6) p.crackAt = [62, 13]; p.hits = [[[26, -30], [50, -30], 6], [[50, -30], [74, -26], 6]];
  } else if (name === 'salver') {   // the salver tipped up between them, the tower leaning on it (held); then a bow that is a blow
    const g = j >= 1 && j <= 4; p.near = T([[15, -6], [16, -2], [16, -1], [16, -1], [16, -2], [8, -8], [-5, -11], [-5, -11], [6, -10], [19, -1]], j); p.sv = { th: T([0.3, 0.74, 0.8, 0.8, 0.74, 0.3, 0, 0, 0, 0], j), b: T([2, 3.4, 3.6, 3.6, 3.4, 2, 1.6, 1.6, 1.6, 1.6], j) };
    p.lean = T([-2, -4, -4, -4, -4, 12, 44, 46, 20, -2], j); p.head = T([0, 0, 0, 0, 0, 4, 8, 8, 4, 0], j); p.eyes = g ? 1 : 0; p.hip = [-1 + T([0, -1, -1, -1, -1, 2, 5, 5, 2, 0], j), -28 + T([0, 0, 0, 0, 0, 0, 2, 2, 1, 0], j)]; p.feet = [3 + T([1, 2, 2, 2, 2, 4, 8, 8, 4, 0], j), 0, -4, 0];
    if (f.ringK !== undefined) p.ring = f.ringK; p.hits = [['N', 'N', 7]]; if (j === 6) { p.arc = [[6, -58], [16, -54], [24, -46], [28, -38]]; p.arcW = 7; p.arcC = [HAIR[1], HAIR[2], HAIR[3], HAIR[4]]; }
  } else if (name === 'ring') { const b = poseOf({ ...f, name: 'salver', j: 2 }); b.ring = j; return b; }
  else if (name === 'hurt') { p.hip = [-1 - T([1, 3, 3, 2, 0], j), -28]; p.lean = -2 - T([6, 12, 9, 4, 0], j); p.near = T([[19, -2], [18, -4], [18, -3], [19, -2], [19, -1]], j); p.hop = T([1, 2.4, 1.6, 0.6, 0], j); p.wob = j * 2; p.wobA = 1.6; p.eyes = 1; p.feet = [3 - T([0, 3, 3, 1, 0], j), 0, -4 - T([0, 2, 2, 1, 0], j), 0]; }
  else if (name === 'death') {   // he stiffens, the tower goes, and he falls back like a board
    const th = T([4, 14, 38, 64, 84], j); p.plank = th; p.hip = plankHip(th); p.lean = -th; p.feet = [-2, 0, -3, 0]; p.eyes = 1; p.sv = null; p.side = j >= 1;
    if (j === 0) { p.sv = { th: -0.2, b: 1.6 }; p.near = [19, -3]; p.hop = 3; p.wobA = 2; p.wob = 3; }
    else { p.fs = T([0, [14, -58, -0.5, 3], [20, -28, -1, 6], [24, -12, 0.4, 7], [22, -7, 0, 6]], j); p.pl = T([0, [[10, -76, 0.4], [15, -72, -0.3], [19, -66, 0.8], [13, -62, 0.2], [22, -58, -0.6]], [[14, -44, 1], [22, -40, -0.6], [27, -30, 0.4], [17, -30, 1.2], [30, -24, 0]], [[16, -18, 0.6], [26, -14, -0.8], [33, -6, 0.2], [20, -6, 0, 2], [36, -1, 0, 3]], [[14, -1, 0, 1], [20, -1, 0, 2], [27, -4, 0.6], [32, -1, 0, 4], [38, -1, 0, 3]]], j); }
  }
  else if (name === 'jump') { p.hip = [-1, T([-24, -30, -28], j)]; p.lean = T([8, -4, 0], j); p.feet = T([[4, 0, -5, 0], [2, 4, -3, 2], [5, 2, -4, 5]], j); p.near = T([[19, -1], [19, -3], [19, -2]], j); p.hop = T([0, 0.6, 1.4], j); }
  else if (name === 'land') { p.hip = [-1, T([-23, -26], j)]; p.lean = T([8, 2], j); p.feet = [5, 0, -6, 0]; p.hop = T([1.6, 0.4], j); p.wobA = 1.4; p.wob = j * 2; }
  if (p.clothAt) { const lean = (p.lean * Math.PI) / 180, sf = [p.hip[0] + Math.sin(lean) * 18.4 + 3, p.hip[1] - 4 - Math.cos(lean) * 18.4], h = add(sf, p.far); p.cloth = p.clothAt.map((q) => add(h, q)); if (p.crackAt) p.crack = add(h, p.crackAt); }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [{ up: 2, sx: 20, sb: 5, sth: 0.5, fly: 4 }, { up: 0, sx: 19, sb: 6.4, sth: 0, fly: 0, whole: 1 }, { up: 0, sx: 19, sb: 4, sth: 0, whole: 1 }, { up: 0, sx: 19, sb: 2.4, sth: 0, whole: 1 }, { up: 0, sx: 19, sb: 1.6, sth: 0, whole: 1 }];
// a plate in the air, turning over: four views of it, drawn each as it is
function plateShot(v) {
  const im = new Img(13, 11), c = [6.5, 5.5], b = [1.4, 3, 4.6, 3][v], th = [0.25, 0.1, 0, -0.1][v];
  im.poly(ell(c, 5.4, b, th), (x, y) => (y + 0.5 < c[1] - b * 0.3 ? PORC[5] : PORC[4])); if (b > 2) { for (const q of ell(c, 3, b - 1.6, th, 12)) im.px(R(q[0]), R(q[1]), PORC[3]); im.px(5, 4, PORC[5]); } else im.rect(2, 6, 9, 1, PORC[2]);
  im.outline(INK); return { img: im, ox: 6, oy: 5 };
}
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 9, key, { loop: true }),
      walk: clip(K, 'walk', 8, 6, key, { loop: true }),
      back: clip(K, 'back', 8, 6, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      throw: clip(K, 'throw', 8, [3, 4, 6, 7, 7, 3, 5, 5], key, { ev: { 5: 'plate' } }),
      serve: clip(K, 'serve', 8, [3, 4, 9, 9, 3, 5, 5, 4], key, { live: [4, 5] }),
      lash: clip(K, 'lash', 11, [3, 4, 7, 7, 7, 3, 3, 4, 5, 5, 4], key, { live: [6, 7] }),
      salver: clip(K, 'salver', 10, [3, 7, 7, 7, 7, 4, 3, 6, 6, 5], key, { live: [6, 7] }),
      ring: clip(K, 'ring', 3, 3, key),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [5, 4, 4, 4, 4, 5, 6, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, HEAPS[f.j - 5]))),
    },
    shots: { plate: [0, 1, 2, 3].map(plateShot) },
  };
}
