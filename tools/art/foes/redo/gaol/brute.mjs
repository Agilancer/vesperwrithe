// The Manacled Brute (the Gaol), remade from scratch. The biggest of the gaol and no executioner: a towering prisoner
// gone half-feral, slab shoulders hung forward over long arms, skin grey with old dirt, a brow like a lintel and a
// jaw like an anvil with an iron bit strapped across it, broken manacles on both wrists (a wall-ring still bolted to
// one), a torn sack about his loins, bare feet. He faces right, side-on and leaning into it, soles on y = 0. The
// snapped chains off his wrists and the sack's tails are cloth the game hangs on him (src/foes/redo/brute.js).
import { clip, joint, sculpt, smear, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 11, h: 70 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const SKIN = dim(D.skin, 1), SACK = G.ash, IRON = ENV.iron, RUST = G.copper, GRIME = G.ash, DUSTC = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const SKIN_F = dim(SKIN, 2);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// his head (pivot: the top of the neck): a shaven skull low between the shoulders, a heavy brow, a small eye under it,
// an iron bit strapped across a jaw like an anvil; v the eye
const HEADS = [0, 1, 2].map((v) => grid(`
  ....44555544....
  ...4455555554...
  ..344555555555..
  ..344555555555..
  .3mmmmmmmmm555..
  .33mm${['mm', 'mW', 'WW'][v]}mm55554
  3s34455555s55555
  3334555s5555s54.
  kkKKKKKKKKKKKKk.
  .KiIiIiIiIiIiK..
  kkKKKKKKKKKKKKk.
  .33445555555555.
  ..3344555555555s
  ...334455555555.
  ....3344444444..`, { 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], m: SKIN[0], W: D.skin[5], s: SKIN[1], k: IRON[1], K: IRON[3], i: IRON[0], I: IRON[5] }));

function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
function chain(L, a, b, sag = 0) {
  const n = Math.max(2, R(hypot(b[0] - a[0], b[1] - a[1]) / 3));
  for (let i = 0; i <= n; i++) { const t = i / n, x = R(a[0] + (b[0] - a[0]) * t), y = R(a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * sag); if (i & 1) { L.rect(x - 1, y - 1, 3, 2, IRON[2]); L.px(x - 1, y - 1, IRON[4]); } else { L.rect(x, y - 1, 1, 3, IRON[3]); L.px(x, y - 1, IRON[5]); } }
}

const base = () => ({ hip: [-4, -36], lean: 22, nod: 0, near: [10, 20], far: [14, 18], eyes: 1, sway: 0, feet: [6, 0, -8, 0] });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(26, 0), SF = wT(26.6, 5), TN = add(SN, p.near), TF = add(SF, p.far);
  let wN = TN, wF = TF;
  const arm = (L, S, T, far) => {
    const el = ikp(S, T, 14, 14, 1).mid, Sk = far ? SKIN_F : SKIN;
    st.limb(L, S, el, 5.6, 4.4, Sk, { belly: 0.3, at: 0.36, bevel: 3, base: 0.58, contrast: 0.66 }); st.limb(L, el, T, 5, 3.6, Sk, { belly: 0.32, at: 0.26, bevel: 2.6, base: 0.58, contrast: 0.66 });
    const J = joint(P(T), angOf(P(el), P(T)), 5); L.poly(J.pts([[-8.4, -5], [-2, -5.2], [-2, 5.2], [-8.4, 5]]), (x, y) => (J.st(x, y)[1] < -2 ? IRON[far ? 3 : 4] : J.st(x, y)[1] > 3 ? IRON[far ? 0 : 1] : IRON[far ? 1 : 2])); for (const t of [-3, 0, 3]) { const q = J.at(-5, t).map(R); L.px(q[0], q[1], IRON[5]); } chain(L, J.at(-5, 5.4), add(J.at(-5, 5.4), [0, 7]), 0);   // the manacle
    if (!far) { const r = J.at(-4, 5.4).map(R); L.rect(r[0] - 2, r[1], 5, 4, IRON[3]); L.rect(r[0] - 1, r[1] + 1, 3, 2, IRON[0]); L.px(r[0] - 2, r[1], IRON[5]); }   // the wall-ring, still on it
    sculpt(L, J.pts([[-2, -3.6], [3.6, -4], [5.6, 0], [3.6, 4], [-2, 3.6]]), Sk, { bevel: 1.6, base: 0.64, contrast: 0.5 }); for (const t of [-2.2, 0, 2.2]) { const q = J.at(4.4, t).map(R); L.rect(q[0], q[1], 2, 1, far ? Sk[5] : D.skin[5]); L.px(q[0] - 1, q[1] + 1, Sk[1]); }
    return W(add(J.at(-5, 5.4), [0, 7]));
  };
  st.part((L) => { wF = arm(L, SF, TF, true); });
  if (p.whip) st.part((L) => { for (const [h, k] of [[TF, 0], [TN, 1]]) { const e = [h[0] + p.whip[0] - k * 6, p.whip[1] - k * 2]; chain(L, P(h), P(e), p.whip[2] || 0); const q = P(e).map(R); L.rect(q[0] - 2, q[1] - 2, 5, 4, IRON[3]); L.px(q[0] - 2, q[1] - 2, IRON[5]); } });
  // ---- thick legs, bare feet
  const leg = (L, h, fx, up, far) => {
    const A = [fx, -4 - up], Kn = ikp(h, A, 16, 16, -1).mid, Sk = far ? SKIN_F : SKIN;
    st.limb(L, h, Kn, 5.6, 4.2, Sk, { belly: 0.24, bevel: 3, base: 0.56, contrast: 0.64 }); st.limb(L, Kn, A, 4.2, 3, Sk, { belly: 0.34, at: 0.26, bevel: 2.4, base: 0.56, contrast: 0.64 });
    const q = P(A); sculpt(L, [add(q, [-4, -2]), add(q, [3, -2.4]), add(q, [10, 1]), add(q, [11, 4]), add(q, [-4.4, 4])], Sk, { bevel: 1.6, base: 0.6, contrast: 0.5 }); for (const dx of [5, 7.4, 9.6]) L.px(R(q[0] + dx), R(q[1] + 2), Sk[1]);
  };
  st.part((L) => leg(L, add(p.hip, [3, 1]), p.feet[2], p.feet[3], true));
  st.part((L) => leg(L, add(p.hip, [-1, 1]), p.feet[0], p.feet[1], false), { sep: SKIN[0] });
  // ---- the sack about his loins
  const tails = [[p.hip[0] - 7 + p.sway, p.hip[1] + 13], [p.hip[0] + 6 + p.sway * 0.6, p.hip[1] + 14]];
  st.part((L) => { sculpt(L, [JT.at(4, -8.6), JT.at(4, 9), P([p.hip[0] + 9, p.hip[1] + 11]), P(tails[1]), P([p.hip[0] + 1, p.hip[1] + 10]), P(tails[0]), P([p.hip[0] - 9, p.hip[1] + 8])], SACK, { bevel: 3, base: 0.5, contrast: 0.6 }); tube(L, [JT.at(4, -8.8), JT.at(3.4, 0), JT.at(4, 9.2)], 1.8, D.hemp, 4, { flat: true }); }, { sep: SACK[0] });
  // ---- the trunk: a slab of back and shoulder hung forward, the belly hard under it; grime, weals
  st.part((L) => {
    const m = sculpt(L, JT.pts([[2, -8.4], [10, -10.6], [20, -12], [28, -10], [32, -4], [31, 4], [25, 9], [15, 10.4], [6, 9.4], [2, 8.4]]), SKIN, { bevel: 6, base: 0.56, contrast: 0.7, dome: 0.12 });
    for (const [s0, t0, s1, t1] of [[26, -8, 20, -3], [18, -9.6, 13, -6], [11, -9, 7, -5.6]]) { const a = JT.at(s0, t0).map(R), b = JT.at(s1, t1).map(R); if (m.a(a[0], a[1]) && m.a(b[0], b[1])) { L.line(a[0], a[1], b[0], b[1], SKIN[1]); L.line(a[0], a[1] - 1, b[0], b[1] - 1, SKIN[5]); } }
    for (const [s, t, w] of [[22, 4, 4], [13, 6, 5], [9, -2, 3]]) { const q = JT.at(s, t).map(R); for (let x = 0; x < w; x++) if (m.a(q[0] + x, q[1])) { L.px(q[0] + x, q[1], GRIME[3]); if (x & 1 && m.a(q[0] + x, q[1] + 1)) L.px(q[0] + x, q[1] + 1, GRIME[2]); } }
    const c0 = JT.at(24, 8), c1 = JT.at(18, 9.6); L.line(R(c0[0]), R(c0[1]), R(c1[0]), R(c1[1]), SKIN[1]);
  }, { sep: SKIN[0] });
  // ---- the head, sunk between the shoulders
  const N = add(wT(29.4, 5.6), [p.nod * 0.14, p.nod * 0.1]);
  st.part((L) => { tube(L, [P(wT(29, 3)), P(add(N, [0, -1]))], 5, SKIN, 2, { flat: true }); st.stamp(L, HEADS[p.eyes], [6, 14], N); }, { sep: SKIN[0] });
  st.part((L) => { wN = arm(L, SN, TN, false); }, { sep: SKIN[0] });
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), 12, [SKIN[1], SKIN[2], IRON[3], IRON[5]], { side: p.arcSide || -1 }));
  if (p.slab) st.part((L) => { const q = P(p.slab); sculpt(L, [add(q, [-8, -3]), add(q, [-5, -6]), add(q, [6, -6.6]), add(q, [9, -2]), add(q, [7, 4]), add(q, [-6, 4.4])], ENV.stone, { bevel: 2, base: 0.5, contrast: 0.6 }); });
  if (f.live) { if (p.whip) st.hit([TN[0], p.whip[1]], [TN[0] + p.whip[0], p.whip[1]], 8); else { st.hit(mix(SN, TN, 0.5), add(TN, [4, 2]), 9); st.hit(TF, add(TF, [4, 2]), 8); } }
  if (p.dust) st.part((L) => { puff(L, P([(p.dustX ?? 20) - 8, -1]), 8, j, DUSTC); puff(L, P([(p.dustX ?? 20) + 9, -1]), 7, j + 3, DUSTC); });
  st.aim(add(TN, [4, 0]));
  return st.done({ anch: { chN: wN, chF: wF, sackN: tails[1], sackF: tails[0], ward: wT(20, 12) } });
}
// fallen: a hill of him face down, his chained fists flung out before him
function heap(st, f, o) {
  const { P } = st, u = o.up;
  st.part((L) => {
    st.limb(L, [-14, -6], [-30, -4], 5.6, 4.2, SKIN, { belly: 0.2, bevel: 3, base: 0.56, contrast: 0.64 }); st.limb(L, [-30, -4], [-44, -3], 4.2, 3, SKIN, { bevel: 2.4, base: 0.56, contrast: 0.64 });
    sculpt(L, [[-20, -1], [-19, -11 - u], [-8, -12 - u], [-6, -1]].map(P), SACK, { bevel: 3, base: 0.5, contrast: 0.6 });
    const m = sculpt(L, [[-10, -1], [-10, -14 - u], [2, -19 - u], [16, -17 - u], [24, -10], [26, -1]].map(P), SKIN, { bevel: 6, base: 0.56, contrast: 0.7 }); for (const [x0, x1] of [[-4, 4], [8, 16]]) { const a = P([x0, -16 - u]).map(R), b = P([x1, -11 - u]).map(R); if (m.a(a[0], a[1]) && m.a(b[0], b[1])) L.line(a[0], a[1], b[0], b[1], SKIN[1]); }
    st.limb(L, [20, -9], [32, -4], 5, 3.6, SKIN, { belly: 0.3, bevel: 2.6, base: 0.58, contrast: 0.66 }); const q = P([33, -4]); L.poly([add(q, [-3, -4]), add(q, [1, -4]), add(q, [1, 4]), add(q, [-3, 4])], IRON[3]); sculpt(L, [add(q, [1, -3]), add(q, [7, -3]), add(q, [8, 3]), add(q, [1, 3])], SKIN, { bevel: 1.4, base: 0.62, contrast: 0.5 });
  }, { sep: SKIN[0] });
  st.part((L) => st.stamp(L, HEADS[0], [6, 14], [26, -2 - u]), { sep: SKIN[0] });
  if (o.dust) st.part((L) => { puff(L, P([-46, -1]), 9, f.j, DUSTC); puff(L, P([40, -1]), 8, f.j + 4, DUSTC); });
  return st.done({ anch: { chN: [34, -3], chF: [30, -2], sackN: [-8, -3], sackF: [-18, -3], ward: [0, -10] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2], STRIDE = 3;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 14; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-4, -36 + b]; p.near = [10, 20 - b + T([0, 0, 1, 1, 0, 0, -1, -1], j)]; p.far = [14, 18 - b]; p.eyes = j === 7 ? 0 : 1; p.nod = T([0, 3, 5, 3, 0, -3, -5, -3], j); }
  else if (name === 'walk') { const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-4 + b, -36 - Math.abs(b)]; p.lean = 26; p.sway = -STEP[(j + 7) % 8]; p.feet = [1 + STRIDE * STEP[j], LIFT[j], -3 + STRIDE * STEP[q], LIFT[q]]; p.near = [8 - STEP[j] * 3, 21]; p.far = [12 + STEP[j] * 3, 19]; }
  else if (name === 'hammer') {   // both fists hauled up over his head (held), and down on the floor together
    p.near = T([[10, 16], [8, 2], [4, -14], [2, -20], [2, -20.6], [12, -14], [22, 8], [22, 24], [22, 24], [18, 22], [12, 20], [10, 20]], j); p.far = p.near.map((v, k) => v + [4, -2][k]);
    p.lean = T([22, 14, 6, 2, 0, 14, 40, 52, 52, 40, 28, 22], j); p.nod = T([0, -6, -12, -14, -14, 0, 14, 16, 16, 10, 4, 0], j); p.eyes = j >= 2 && j <= 8 ? 2 : 1; p.hip = [-4 + T([0, -1, -2, -3, -3, 0, 4, 5, 5, 3, 1, 0], j), -36 + T([0, -1, -2, -2, -2, 0, 4, 7, 7, 4, 1, 0], j)]; p.feet = [6 + T([0, 0, 0, 0, 0, 2, 6, 6, 6, 4, 0, 0], j), 0, -8, 0];
    if (j === 6) p.arc = [[4, -98], [24, -90], [38, -66], [40, -40]]; if (j === 7) { p.arc = [[40, -40], [42, -26], [42, -12], [40, -2]]; p.dust = 1; p.dustX = 38; }
  } else if (name === 'wind') { p.lean = T([22, 30, 40, 44, 44, 42], j); p.hip = [-4 - T([0, 1, 3, 4, 4, 3], j), -36 + T([0, 2, 4, 5, 5, 4], j)]; p.nod = T([0, 6, 12, 14, 14, 12], j); p.feet = [6 + T([0, 2, -4, 2, -4, 0], j), T([0, 3, 0, 3, 0, 0], j), -8, 0]; p.eyes = 2; p.near = [6, 22]; p.far = [10, 20]; p.dust = j === 2 || j === 4; p.dustX = 4; }
  else if (name === 'charge') { p.lean = 48; p.nod = 16; p.hip = [-2, -32 - (j & 1)]; p.feet = [T([12, 4, -6, -14, -4, 6], j), T([0, 0, 0, 3, 7, 3], j), T([-14, -4, 6, 10, 2, -8], j), T([3, 7, 3, 0, 0, 0], j)]; p.near = [2 + T([0, 2, 4, 2, 0, -2], j), 20]; p.far = [14 - T([0, 2, 4, 2, 0, -2], j), 16]; p.eyes = 2; p.sway = -5; }
  else if (name === 'whip') {   // both arms thrown back, the chains out behind him (held); then swept across the floor before him
    p.near = T([[10, 18], [0, 14], [-12, 8], [-16, 6], [-16.6, 6], [0, 20], [18, 24], [20, 22], [18, 20], [14, 20], [12, 20], [10, 20], [10, 20]], j); p.far = p.near.map((v, k) => v + [4, -2][k]);
    p.whip = T([0, [-10, -4, 3], [-26, -8, 2], [-34, -10, 0], [-34, -10, 0], [-20, -3, 4], [44, -4, 0], [62, -4, 0], [50, -3, 2], [30, -3, 3], [14, -3, 3], 0, 0], j) || null;
    p.lean = T([22, 14, 6, 2, 2, 20, 40, 42, 36, 30, 26, 22, 22], j); p.nod = T([0, -4, -8, -10, -10, 4, 12, 12, 8, 4, 0, 0, 0], j); p.eyes = j >= 2 && j <= 8 ? 2 : 1; p.hip = [-4 + T([0, -1, -3, -4, -4, 0, 4, 5, 4, 2, 1, 0, 0], j), -36 + T([0, 0, 0, 0, 0, 2, 5, 5, 4, 2, 1, 0, 0], j)]; p.feet = [6 + T([0, 0, 0, 0, 0, 3, 7, 7, 7, 4, 0, 0, 0], j), 0, -8, 0];
    if (j === 6) p.arc = [[-16, -6], [6, -3], [28, -3], [44, -4]]; if (j === 7) { p.arc = [[44, -4], [50, -4], [56, -4], [62, -4]]; p.dust = 1; p.dustX = 50; }
  } else if (name === 'guard') {   // the manacled forearms crossed before his face, iron on iron; then the lunge
    p.near = T([[14, 6], [16, -6], [16, -7], [16, -7], [16, -7], [14, -2], [26, 6], [18, 14], [10, 20]], j); p.far = T([[16, 4], [14, -2], [14, -3], [14, -3], [14, -3], [16, 2], [22, 10], [16, 16], [14, 18]], j); p.lean = T([20, 14, 12, 12, 12, 16, 40, 30, 22], j); p.eyes = 2; p.nod = T([4, 8, 8, 8, 8, 6, 10, 6, 0], j);
    p.hip = [-4 + T([0, -1, -2, -2, -2, 0, 8, 6, 0], j), -36 + T([0, 1, 2, 2, 2, 2, 3, 1, 0], j)]; p.feet = [6 + (j >= 6 && j <= 7 ? 8 : 0), 0, -8, 0];
  } else if (name === 'hurt') { p.hip = [-4 - T([1, 2, 2, 1, 0], j), -36]; p.lean = 22 - T([6, 14, 10, 5, 1], j); p.nod = -T([4, 10, 8, 4, 0], j); p.near = T([[10, 14], [8, 8], [8, 12], [10, 18], [10, 20]], j); p.far = T([[12, 12], [10, 8], [12, 12], [14, 16], [14, 18]], j); p.eyes = 2; p.feet = [6 - T([0, 3, 3, 1, 0], j), 0, -8 - T([0, 2, 2, 1, 0], j), 0]; }
  else if (name === 'death') { p.eyes = j < 3 ? 2 : 0; p.hip = T([[-5, -36], [-4, -33], [-1, -26], [2, -18], [4, -12]], j); p.lean = T([10, 26, 46, 68, 84], j); p.near = T([[10, 10], [14, 16], [18, 20], [18, 18], [16, 12]], j); p.far = T([[12, 8], [16, 14], [20, 18], [20, 16], [18, 10]], j); p.feet = T([[6, 0, -8, 0], [5, 0, -10, 0], [2, 0, -16, 0], [-4, 0, -24, 0], [-10, 0, -30, 0]], j); p.dust = j === 4; p.dustX = 20; }
  else if (name === 'jump') { p.hip = [-4, T([-29, -38, -36], j)]; p.lean = T([34, 14, 24], j); p.feet = T([[7, 0, -9, 0], [4, 5, -5, 2], [8, 3, -7, 6]], j); p.eyes = 2; }
  else if (name === 'land') { p.hip = [-4, T([-28, -32], j)]; p.lean = T([36, 28], j); p.feet = [8, 0, -10, 0]; p.dust = j === 0; p.dustX = 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [{ up: 5, dust: 1 }, { up: 1 }, { up: 0 }, { up: 0 }, { up: 0 }];
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 8, key, { loop: true }),
      walk: clip(K, 'walk', 8, 6, key, { loop: true }),
      back: clip(K, 'back', 8, 6, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      hammer: clip(K, 'hammer', 12, [3, 4, 5, 10, 10, 3, 3, 5, 6, 5, 5, 4], key, { live: [6, 7] }),
      wind: clip(K, 'wind', 6, [3, 4, 6, 6, 5, 3], key),
      charge: clip(K, 'charge', 6, 3, key, { loop: true }),
      whip: clip(K, 'whip', 13, [3, 4, 5, 10, 10, 3, 3, 5, 5, 5, 5, 4, 4], key, { live: [6, 7] }),
      guard: clip(K, 'guard', 9, [3, 3, 8, 8, 8, 6, 4, 6, 5], key, { live: [6] }),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, HEAPS[f.j - 5]))),
    },
  };
}
