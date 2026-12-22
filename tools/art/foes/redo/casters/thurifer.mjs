// The Thurifer (the Coven), remade from scratch. The censer-bearer of a black mass: a gaunt tonsured acolyte, his
// eye an ember under a heavy brow, in a blood-red dalmatic banded with gold over a black cassock, swinging a great
// gold thurible on three chains; its smoke hangs where it has been. He faces right, soles on y = 0. The dalmatic's
// two tails and the maniple at his wrist are cloth the game hangs on him (src/foes/redo/thurifer.js): this painter
// gives their hoists (anch). The thurible and its chains are painted and keyed, so the blow is where it is drawn.
import { clip, joint, sculpt, drape, smear, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const BLOOD = dim(ENV.carpet, 1), BLACK = G.black.slice(0, 6), GOLD = ENV.gold, SKIN = D.skin, FIRE = ENV.flame, SMK = [G.black[3], G.black[4], G.black[5], G.black[6]], DUSTC = [ENV.bark[3], ENV.bark[4], G.ash[4]];
const BLACK_F = dim(BLACK, 2), SKIN_F = dim(SKIN, 2);
const GLOW = new Set([FIRE[2], FIRE[3], FIRE[4]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// ---------------------------------------------------------------- grids
// his head (pivot: the top of the neck): a tall black censing hood, a gold half-mask to the nose with the eye an ember in its slit, a starved jaw under it
const HEADS = [0, 1, 2].map((v) => grid(`
  ....kk....
  ...kKKk...
  ..kKKKKk..
  ..kKKKKk..
  .kKKKKKKk.
  .kKggggGk.
  .kKgmmmGG.
  .kKgmEWgG.
  .kKgggGGg.
  ..k3324gg.
  ..k32m44..
  ..kk3444..
  ...kk32...`, { k: BLACK[1], K: BLACK[3], g: GOLD[3], G: GOLD[5], h: BLACK[2], H: BLACK[1], 2: SKIN[1], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], m: SKIN[0], E: [SKIN[0], FIRE[2], FIRE[3]][v], W: [SKIN[2], SKIN[5], FIRE[4]][v] }));
const CENSER = [0, 1].map((v) => grid(`
  ....g....
  ...gGg...
  ..gEgeg..
  .gGgEgGg.
  .ggggggg.
  .gGGGGGh.
  ..gGGGh..
  ...ggh...
  ..hgggh..`, { g: GOLD[3], G: GOLD[4], h: GOLD[1], E: FIRE[v ? 3 : 2], e: FIRE[v ? 2 : 3] }));

// ---------------------------------------------------------------- parts
// incense: curls of smoke rising from q (frame px), k how much of it, in broken shapes
function smoke(L, q, k, seed, big = 1) {
  // one ribbon of it, standing up off q in a slow S and tapering; then it breaks into a few short wisps
  const n = Math.max(3, k + 1), pts = [], ws = [];
  for (let i = 0; i <= n; i++) { pts.push([q[0] + Math.sin(i * 0.95 + seed * 0.7) * (1 + i * 0.9) * big, q[1] - i * 4.2 * big]); ws.push(Math.max(1, (3.2 - (i / n) * 2.2) * big)); }
  tube(L, pts, ws, SMK, 2, { flat: true });
  const e = pts[n]; for (let i = 0; i < 3; i++) { const a = [e[0] + (hash(i, seed, 1) * 2 - 1) * 4 * big, e[1] - (3 + i * 4.4) * big], b = [a[0] + (hash(i, seed, 2) * 2 - 1) * 3, a[1] - (3 + hash(i, seed, 3) * 2)]; tube(L, [a, b], [1.6, 1], SMK, 3, { flat: true }); }
}
function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
function hand(L, q, ang, kind, S) {
  const J = joint(q, ang, 5);
  sculpt(L, J.pts([[-1, -1.7], [2.6, -2.1], [3.6, 0], [2.6, 2.1], [-1, 1.7]]), S, { bevel: 1, base: 0.68, contrast: 0.4 });
  const fan = kind === 'claw' ? [[-50, 5, 30], [-18, 6, 22], [14, 6, 20], [46, 5, 24]] : kind === 'bless' ? [[-14, 8, 0], [4, 8, 0], [30, 4, 80], [54, 4, 80]] : [[-20, 4, 70], [6, 4, 76], [30, 4, 80]];
  for (const [a0, l, bend] of fan) { const b = J.at(3.2, a0 / 24), k1 = add(b, dir(J.a + a0), l * 0.55), tip = add(k1, dir(J.a + a0 + bend), l * 0.6); L.line(b[0], b[1], k1[0], k1[1], S[4]); L.line(k1[0], k1[1], tip[0], tip[1], S[4]); L.px(R(tip[0] - 0.5), R(tip[1] - 0.5), S[5]); }
}
// the thurible at c on its three chains from the hand h (frame px); lit: its coals bright
function thurible(L, h, c, v) {
  const top = [c[0], c[1] - 5];
  for (const dx of [-3, 0, 3]) { const n = Math.max(2, R(hypot(top[0] + dx - h[0], top[1] - h[1]))); for (let i = 1; i < n; i++) { const x = R(h[0] + ((top[0] + dx - h[0]) * i) / n), y = R(h[1] + ((top[1] - h[1]) * i) / n); if ((i + (dx ? 1 : 0)) % 3 !== 2) L.px(x, y, i & 1 ? GOLD[4] : GOLD[2]); } }
  L.blit(CENSER[v & 1], R(c[0]) - 4, R(c[1]) - 4);
}

// ---------------------------------------------------------------- the pose of a key
const HANG = 22;
const base = () => ({ hip: [-1, -30], lean: 8, nod: 4, near: [15, 5], far: [8, 2], fk: 'curl', th: 0, len: HANG, eyes: 1, sway: 0, toes: [3, 0, -4, 0], d: 0, smoke: 2, big: 1 });
const cenOf = (p, SN) => add(add(SN, p.near), dir(p.th), p.len);
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(20.5, 2), SF = wT(21, 4), TN = add(SN, p.near), TF = add(SF, p.far), cen = p.cen || cenOf(p, SN);
  let wF = TF;
  const arm = (L, S, T, kind, far) => {
    const el = ikp(S, T, 9.5, 9.5, 1).mid, Rb = far ? BLACK_F : BLACK, Sk = far ? SKIN_F : SKIN;
    st.limb(L, el, T, 1.7, 1.4, Sk, { bevel: 1.1, base: 0.64, contrast: 0.5 });
    st.limb(L, S, mix(S, el, 1.05), 3, 2.6, Rb, { belly: 0.08, bevel: 2, base: 0.62, contrast: 0.6 });
    const A = P(el), B = P(mix(el, T, 0.62)), M = mix(A, B, 0.5);   // the sleeve hangs in a fold from the elbow, whichever way the arm goes
    sculpt(L, [add(A, [-2, -2.4]), add(B, [0, -2.4]), add(B, [1, 1.6]), add(M, [1.4, 7.6]), add(M, [-1.6, 9.6]), add(A, [-3, 3])], Rb, { bevel: 2, base: 0.62, contrast: 0.62 });
    L.line(M[0], M[1] + 1, M[0] - 1, M[1] + 8, Rb[1]); L.line(B[0], B[1] - 2, B[0] + 1, B[1] + 1, far ? GOLD[1] : GOLD[3]);
    hand(L, P(T), angOf(P(el), P(T)), kind, Sk); return W(add(B, [0, 2]));
  };
  st.part((L) => { wF = arm(L, SF, TF, p.fk, true); });
  // ---- the cassock: black, to the floor; a knee and a shoe as he walks
  const toe = (L, x, up, far) => { const q = P([x, -up]).map(R); L.rect(q[0] - 1, q[1] - 3, 6, 3, BLACK[far ? 1 : 2]); L.rect(q[0] + 1, q[1] - 3, 4, 1, BLACK[far ? 2 : 4]); L.rect(q[0] - 1, q[1] - 1, 7, 1, BLACK[0]); };
  st.part((L) => { toe(L, p.toes[2], p.toes[3], true); if (!p.toeFront) toe(L, p.toes[0], p.toes[1], false); });
  st.part((L) => {
    const hu = p.hemUp || 0, top = [JT.at(2, -6.6), JT.at(1, -2.2), JT.at(1, 2.2), JT.at(2, 6.6)], hem = [[-11 - p.d + p.sway, -1 - hu], [-5 + p.sway * 0.6, -hu * 0.7], [2 + p.sway * 0.6, -hu * 0.6], [8 + p.d + p.sway, -2 - hu * 0.4]].map(P);
    drape(L, top, hem, BLACK, { folds: 4, depth: 0.3, base: 0.5, lean: 0.12, phase: p.sway * 0.2 });
    if (p.knee) { const q = P([p.knee[0], -17]); sculpt(L, [[q[0] - 2.5, q[1] - 6], [q[0] + 2, q[1] - 5], [q[0] + 3.2, q[1] + 1], [q[0] + 1.5, q[1] + 8], [q[0] - 2, q[1] + 7]], BLACK, { bevel: 2, base: p.knee[1] ? 0.74 : 0.62, contrast: 0.5 }); }
    if (p.toeFront) toe(L, p.toes[0], p.toes[1], false);
  }, { sep: BLACK[0] });
  // ---- the dalmatic: blood-red to the knee, slit at the side, two gold clavi and a gold band between them
  const tails = [[-9 - p.d * 0.5 + p.sway * 0.7, -15], [-6 + p.sway * 0.5, -17]];
  st.part((L) => {
    const m = sculpt(L, [JT.at(24, -3), JT.at(23, 3.6), JT.at(18, 6.4), JT.at(8, 6.8), JT.at(0, 7.2), P([8 + p.sway * 0.6, -15]), P([2 + p.sway * 0.6, -13]), P([-2 + p.sway * 0.5, -17]), P(tails[1]), P(tails[0]), JT.at(0, -7), JT.at(10, -6.6), JT.at(20, -5.6)], BLOOD, { bevel: 4, base: 0.56, contrast: 0.66, dome: 0.08 });
    const band2 = (a, b, w) => { L.poly([add(a, [-w, 0]), add(a, [w, 0]), add(b, [w, 0]), add(b, [-w, 0])], (x, y) => (m.a(x, y) ? (x + y) % 5 === 0 ? GOLD[5] : GOLD[3] : 0)); };
    band2(JT.at(22, 4.4), P([5.4 + p.sway * 0.6, -15]), 1); band2(JT.at(22, -2.6), P([-5 + p.sway * 0.5, -17]), 1);
    L.poly([JT.at(9, -6), JT.at(9, 6.4), JT.at(6.6, 6.6), JT.at(6.6, -6.2)], (x, y) => (m.a(x, y) ? GOLD[2] : 0)); const c = JT.at(15, 1).map(R); L.rect(c[0], c[1] - 2, 1, 5, GOLD[4]); L.rect(c[0] - 1, c[1] - 1, 3, 1, GOLD[4]);
    const h0 = P([8 + p.sway * 0.6, -15]), h1 = P([2 + p.sway * 0.6, -13]); L.line(h0[0], h0[1], h1[0], h1[1], GOLD[2]);
  }, { sep: BLOOD[0] });
  // ---- the head
  const N = add(wT(24.2, 2.4), [p.nod * 0.12, 0]);
  st.part((L) => { tube(L, [P(wT(22.6, 2)), P(add(N, [0, -1]))], 2.4, SKIN, 2, { flat: true }); st.stamp(L, HEADS[p.eyes], [4, 12], N); L.poly([JT.at(24.4, -2.6), JT.at(24.2, 4.4), JT.at(22.4, 4.8), JT.at(22.6, -3)], GOLD[3]); }, { sep: SKIN[0] });
  // ---- the thurible, its smoke, the hand that swings it
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), 9, [SMK[0], SMK[1], SMK[2], FIRE[3]], { side: p.arcSide || 1 }));
  st.part((L) => { thurible(L, P(TN), P(cen), j); if (p.smoke) smoke(L, P(add(cen, p.trail || [0, -5])), p.smoke, j * 3 + 1, p.big); }, { sep: GOLD[0] });
  st.part((L) => arm(L, SN, TN, 'curl', false), { sep: BLACK[0] });
  if (p.veil) st.part((L) => { for (let i = 0; i < p.veil * 2; i++) smoke(L, P([[-14, 13, -10, 16, -16, 11][i], -3 - (i % 3) * 8]), 7, j + i * 3, 1.3); });
  if (p.dust) st.part((L) => { puff(L, P([-12, -1]), 6, j, DUSTC); puff(L, P([10, -1]), 5, j + 3, DUSTC); });
  if (f.live) { st.hit(mix(TN, cen, 0.5), cen, 8); st.hit(cen, cen, 10); } st.aim(cen);
  return st.done({ keep: (c) => GLOW.has(c), anch: { tailN: tails[0], tailF: tails[1], maniple: wF, cen } });
}
// fallen: the dalmatic in a heap on the black, his hand out of it; the thurible rolled clear, a last thread of smoke
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => {
    const top = [[x0, -h * 0.5], [x0 + w * 0.24, -h], [x0 + w * 0.52, -h * 0.84], [x0 + w * 0.78, -h * 0.66], [x0 + w + 2, -h * 0.3]].map(P), hem = [[x0 - 3, 0], [x0 + w * 0.2, 0], [x0 + w * 0.5, 0], [x0 + w * 0.78, 0], [x0 + w + 4, 0]].map(P);
    drape(L, top, hem, BLACK, { folds: 4, depth: 0.34, base: 0.5 });
    const m = sculpt(L, [[x0 + w * 0.12, -h * 0.7], [x0 + w * 0.3, -h], [x0 + w * 0.56, -h * 0.84], [x0 + w * 0.74, -h * 0.5], [x0 + w * 0.7, -2], [x0 + w * 0.2, -3]].map(P), BLOOD, { bevel: 3, base: 0.56, contrast: 0.66 });
    for (const u of [0.3, 0.56]) { const a = P([x0 + w * u, -h * 0.94]), b = P([x0 + w * (u + 0.06), -3]); L.poly([add(a, [-1, 0]), add(a, [1, 0]), add(b, [1, 0]), add(b, [-1, 0])], (x, y) => (m.a(x, y) ? GOLD[3] : 0)); }
    st.stamp(L, HEADS[0], [4, 12], [x0 + w + 2, -1]); hand(L, P([x0 + w * 0.5, -1.6]), 98, 'claw', SKIN);
  }, { sep: BLACK[0] });
  st.part((L) => { const c = P(o.cen), hh = P(add(o.cen, [-14, 3])); thurible(L, hh, c, o.lit ? f.j : 0); if (o.smoke) smoke(L, add(c, [0, -5]), o.smoke, f.j * 3, 1); }, { sep: GOLD[0] });
  if (o.dust) st.part((L) => { puff(L, P([x0 - 6, -1]), 7, f.j, DUSTC); puff(L, P([x0 + w + 12, -1]), 6, f.j + 4, DUSTC); });
  return st.done({ keep: (c) => GLOW.has(c), anch: { tailN: [x0 + 1, -3], tailF: [x0 + 4, -2], maniple: [x0 + w * 0.5, -2], cen: o.cen } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1], STRIDE = 3;
const ring = (c, r, a0, a1, n = 8) => Array.from({ length: n + 1 }, (_, i) => add(c, dir(a0 + ((a1 - a0) * i) / n), r));
function poseOf(f) {
  const p = base(), { name, j } = f; const sn = (q) => [q.hip[0] + 21 * Math.sin((q.lean * Math.PI) / 180) + 2, q.hip[1] - 20.5];   // (about where the shoulder is)
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 3; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-1, -30 + b]; p.th = T([-16, -9, 2, 12, 16, 9, -2, -12], j); p.near = [15 + T([1, 0, 0, -1, -1, 0, 0, 1], j), 5 - b]; p.eyes = j === 6 ? 0 : 1; p.far = [8, 2 - b]; p.nod = 4 + T([0, 0, 1, 2, 2, 1, 0, 0], j); }
  else if (name === 'walk') {
    const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-1, -30 - b]; p.lean = 12; p.sway = STEP[(j + 7) % 8] * 0.9; p.toeFront = STEP[j] >= 1;
    p.knee = STEP[j] >= 1 ? [3 + STRIDE * STEP[j] * 0.5, 1] : STEP[q] >= 1 ? [1 + STRIDE * STEP[q] * 0.5, 0] : null; p.toes = [2 + STRIDE * STEP[j], LIFT[j], -3 + STRIDE * STEP[q], LIFT[q]];
    p.th = -8 + T([-14, -8, 2, 10, 14, 8, -2, -10], (j + 1) % 8); p.far = [7 + STEP[q], 3];
  } else if (name === 'swing') {   // drawn back and up behind his head (held), then over the top and down before him
    p.near = T([[8, 4], [3, -2], [-2, -8], [-4, -11], [0, -14], [9, -9], [13, 0], [12, 5], [10, 6], [9, 6]], j); p.th = T([-30, -80, -140, -165, 170, 95, 40, -6, 12, 0], j); p.len = T([22, 22, 23, 24, 25, 26, 26, 24, 22, 22], j);
    p.lean = T([8, 2, -4, -8, -4, 12, 22, 20, 12, 8], j); p.nod = T([4, 0, -6, -10, -4, 10, 16, 14, 8, 4], j); p.eyes = j >= 2 && j <= 7 ? 2 : 1; p.hip = [-1 + T([0, -1, -2, -3, -2, 1, 3, 3, 1, 0], j), -30 + (j === 6 || j === 7 ? 2 : 0)]; p.toes = [3 + (j >= 5 && j <= 7 ? 4 : 0), 0, -4, 0];
    p.smoke = j >= 4 && j <= 7 ? 4 : 2; p.big = j >= 5 && j <= 7 ? 1.4 : 1; p.far = T([[8, 2], [9, -2], [10, -6], [11, -8], [10, -6], [4, 4], [0, 8], [2, 7], [6, 4], [8, 2]], j);
    if (j === 5 || j === 6) { const s = sn(p), q0 = poseOf({ ...f, j: j - 1 }); p.arc = ring(add(s, p.near), p.len, q0.th > 0 ? q0.th : q0.th + 360, p.th); p.arcSide = -1; }
  } else if (name === 'circle') {   // hoisted straight up on its chains in both hands (held); then round and round over his head
    p.near = T([[8, 2], [6, -6], [4, -13], [3, -16], [3, -16.6], [4, -15], [5, -14], [3, -15], [1, -14], [3, -15], [6, -8], [9, 2], [9, 5], [9, 6]], j); p.far = T([[8, 0], [7, -7], [5, -13], [4, -15], [4, -15.6], [6, -10], [8, -4], [8, -4], [8, -4], [8, -4], [8, 0], [8, 2], [8, 2], [8, 2]], j);
    p.th = T([-20, -60, 150, 178, 182, 120, 86, 178, 274, 180, 60, 20, -14, 6], j); p.len = T([22, 20, 14, 12, 12, 24, 31, 16, 31, 16, 26, 22, 22, 22], j);
    p.lean = T([8, 4, 0, -3, -3, 4, 10, 4, -4, 4, 14, 16, 12, 8], j); p.nod = T([4, 0, -6, -10, -10, 0, 6, 0, -6, 0, 12, 14, 8, 4], j); p.eyes = j >= 2 && j <= 9 ? 2 : j >= 10 ? 0 : 1; p.smoke = j >= 3 && j <= 10 ? 5 : 2; p.big = j >= 5 && j <= 9 ? 1.5 : 1;
    p.hip = [-1 + T([0, 0, 0, 0, 0, 1, 2, 0, -2, 0, 2, 2, 1, 0], j), -30 + T([0, 1, 2, 3, 3, 1, 0, 0, 0, 0, 2, 3, 2, 0], j)]; p.fk = j >= 2 && j <= 5 ? 'claw' : 'curl';
    if (j >= 6 && j <= 9) { const s = sn(p), c = add(s, p.near), q0 = poseOf({ ...f, j: j - 1 }), a = add(add(sn(q0), q0.near), dir(q0.th), q0.len), b = add(c, dir(p.th), p.len); p.arc = [a, mix(a, b, 0.3), mix(a, b, 0.6), b].map((q, n) => add(q, [0, n === 1 || n === 2 ? (j & 1 ? 5 : -5) : 0])); p.arcSide = j & 1 ? 1 : -1; }
  } else if (name === 'cense') {   // he censes himself: small swings before his breast, and the smoke closes over him
    p.near = T([[9, 4], [7, 0], [6, -3], [6, -4], [6, -4], [6, -3], [8, 2], [9, 6]], j); p.th = T([10, 40, -30, 36, -32, 30, -10, 0], j); p.len = T([20, 14, 14, 14, 14, 14, 18, 22], j);
    p.far = T([[8, 2], [9, -4], [9, -8], [9, -9], [9, -9], [9, -8], [8, -2], [8, 2]], j); p.fk = j >= 1 && j <= 6 ? 'bless' : 'curl'; p.lean = T([8, 5, 3, 2, 2, 3, 6, 8], j); p.nod = T([4, 8, 12, 14, 14, 12, 8, 4], j); p.eyes = j >= 2 && j <= 5 ? 0 : 1;
    p.smoke = T([2, 4, 5, 5, 5, 5, 3, 2], j); p.big = j >= 1 && j <= 6 ? 1.4 : 1; p.veil = T([0, 0, 1, 2, 3, 3, 2, 1], j);
  } else if (name === 'hurt') {
    p.hip = [-1 - T([1, 3, 3, 2, 0], j), -30]; p.lean = 8 - T([8, 18, 15, 8, 2], j); p.nod = 4 - T([6, 16, 12, 6, 0], j); p.th = T([30, 60, 40, 10, -6], j); p.far = T([[6, -8], [2, -13], [4, -10], [7, 0], [8, 2]], j); p.fk = j < 3 ? 'claw' : 'curl';
    p.eyes = 2; p.sway = -T([1, 2, 2, 1, 0], j); p.toes = [3 - T([0, 3, 3, 1, 0], j), T([0, 2, 0, 0, 0], j), -4, 0];
  } else if (name === 'death') {
    p.eyes = j < 3 ? 2 : 0; p.fk = 'claw'; p.hip = T([[-4, -30], [-4, -29], [-2, -20], [-1, -13], [0, -9]], j); p.lean = T([-10, -5, 20, 48, 74], j); p.nod = T([-12, -6, 10, 14, 16], j); p.d = T([0, 0, 3, 6, 8], j);
    p.far = T([[5, -13], [6, 5], [11, 12], [12, 12], [11, 8]], j); p.near = T([[7, -6], [10, 4], [11, 10], [10, 11], [9, 9]], j); p.cen = T([[20, -50], [24, -34], [27, -16], [29, -6], [31, -5]], j); p.smoke = 3;
  } else if (name === 'jump') { p.hip = [-1, T([-24, -32, -30], j)]; p.lean = T([22, 2, 12], j); p.nod = T([12, -4, 8], j); p.d = T([3, -1, 3], j); p.hemUp = T([0, 3, 8], j); p.sway = T([0, -2, 0], j); p.th = T([0, -24, 150], j); p.len = T([18, 22, 18], j); p.far = T([[8, 6], [9, 0], [7, -8]], j); p.fk = j ? 'claw' : 'curl'; p.eyes = 2; }
  else if (name === 'land') { p.hip = [-1, T([-23, -27], j)]; p.lean = T([24, 14], j); p.nod = T([14, 8], j); p.d = T([4, 2], j); p.th = T([30, 12], j); p.len = T([14, 20], j); p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [[32, 16, { dust: 1, cen: [31, -5], lit: 1, smoke: 3 }], [36, 12, { cen: [34, -5], lit: 1, smoke: 4 }], [34, 13, { cen: [35, -5], lit: 1, smoke: 3 }], [34, 13, { cen: [35, -5], smoke: 2 }], [34, 13, { cen: [35, -5], smoke: 1 }]];

// ---------------------------------------------------------------- the smoke it leaves: a cloud that hangs and thins; the veil about him
function cloud(v) { const im = new Img(44, 52); for (let i = 0; i < 4 - v; i++) smoke(im, [13 + i * 6, 50 - (i & 1) * 5], 7 - v, i * 5 + v, 1.4); im.outline(INK); return { img: im, ox: 22, oy: 34 }; }
function veil(v) { const im = new Img(50, 74); for (let i = 0; i < 6; i++) smoke(im, [[5, 12, 38, 45, 8, 42][i], 72 - (i % 3) * 9], 9, i * 3 + v * 2, 1.4); im.outline(INK); return { img: im, ox: 25, oy: 70 }; }
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 6, key, { loop: true }),
      back: clip(K, 'back', 8, 6, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      swing: clip(K, 'swing', 10, [3, 3, 4, 10, 3, 3, 4, 5, 5, 4], key, { live: [5, 6], ev: { 6: 'smoke' } }),
      circle: clip(K, 'circle', 14, [3, 3, 4, 10, 10, 3, 4, 4, 4, 4, 6, 7, 6, 4], key, { live: [6, 7, 8, 9], ev: { 6: 'smoke', 8: 'smoke', 9: 'smoke' } }),
      cense: clip(K, 'cense', 8, [3, 4, 5, 5, 5, 5, 4, 4], key, { ev: { 3: 'veil' } }),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { smoke: [0, 1, 2, 3].map(cloud), veil: [0, 1, 2].map(veil) },
  };
}
