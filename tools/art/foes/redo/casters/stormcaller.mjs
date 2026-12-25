// The Stormcaller (the Coven), remade from scratch. A weather-mage with the static in him: wild grey hair and beard
// standing off his head, an eye lit white-blue under a heavy brow, a cloak of storm-grey feathers in tiers over a
// night-blue robe belted with copper, and a copper lightning rod with glass insulators and a forked head that small
// arcs crawl over. He faces right, soles on y = 0. Two locks of his hair and the cloak's two tails are cloth the game
// hangs on him and lifts (src/foes/redo/stormcaller.js): this painter gives their hoists (anch).
import { clip, joint, sculpt, drape, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';
import { STORMCALLER, poses, eyes } from '../_visages.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_ELEMENTS: E, FOES_DEAD: D, ENV } = PAL;
const ROBE = G.nightblue, FEATH = E.storm, COPPER = G.copper, GLASS = ENV.glass, BOLT = E.bolt, SKIN = D.skin, DUSTC = [ENV.bark[3], ENV.bark[4], E.storm[3]];
const ROBE_F = dim(ROBE, 2), SKIN_F = dim(SKIN, 2);
const GLOW = new Set([BOLT[1], BOLT[2], BOLT[3]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// his head (pivot: the top of the neck): hair and beard blown about it, a heavy brow, the lit eye; v how bright
const V = STORMCALLER(SKIN, { hair: FEATH.slice(1), beard: FEATH.slice(2), brow: FEATH[1], eye: [BOLT[3], BOLT[1]] }), HEADS = Object.values(poses(V, { a: ['level', 'blink'], b: ['level'], c: ['level', 'strain'], d: ['level', 'blink', 0, 1] }, [0, 0]));

// ---------------------------------------------------------------- parts
// a crawl of lightning from a to b (frame px): a crooked line, white at its joints
function zig(L, a, b, seed, amp = 3) {
  // sharp kinks, a white core two px thick in a blue edge, a branch or two; another shape for every seed
  const n = Math.max(2, R(hypot(b[0] - a[0], b[1] - a[1]) / 5)), d = [b[0] - a[0], b[1] - a[1]], l = hypot(d[0], d[1]) || 1, nx = -d[1] / l, ny = d[0] / l, pts = [a], thick = Math.abs(d[0]) > Math.abs(d[1]) ? [0, 1] : [1, 0];
  for (let i = 1; i <= n; i++) { const o = i === n ? 0 : (i & 1 ? 1 : -1) * (0.5 + hash(i, seed, 1)) * amp; pts.push([a[0] + (d[0] * i) / n + nx * o, a[1] + (d[1] * i) / n + ny * o]); }
  const seg = (p, q, c, w) => { for (const [ox, oy] of w) L.line(R(p[0]) + ox, R(p[1]) + oy, R(q[0]) + ox, R(q[1]) + oy, c); };
  for (let i = 0; i < n; i++) seg(pts[i], pts[i + 1], BOLT[1], [[-1, 0], [1, 0], [0, -1], [0, 1], [thick[0] * 2, thick[1] * 2]]);
  for (let i = 1; i < n; i++) if (hash(i, seed, 2) < 0.34) { const q = pts[i], s = i & 1 ? 1 : -1, t = [q[0] + nx * s * (3 + amp) + d[0] / l * 3, q[1] + ny * s * (3 + amp) + d[1] / l * 3]; seg(q, t, BOLT[1], [[0, 0]]); L.px(R(t[0]), R(t[1]), BOLT[2]); }
  for (let i = 0; i < n; i++) seg(pts[i], pts[i + 1], BOLT[3], [[0, 0], thick]);
}
function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
function hand(L, q, ang, kind, S) {
  const J = joint(q, ang, 5);
  sculpt(L, J.pts([[-1, -1.8], [2.6, -2.2], [3.6, 0], [2.6, 2.2], [-1, 1.8]]), S, { bevel: 1, base: 0.68, contrast: 0.4 });
  const fan = kind === 'claw' ? [[-56, 6, 40], [-20, 7, 30], [14, 7, 26], [48, 6, 28]] : [[-20, 4, 70], [6, 4, 76], [30, 4, 80]];
  for (const [a0, l, bend] of fan) { const b = J.at(3.2, a0 / 24), k1 = add(b, dir(J.a + a0), l * 0.55), tip = add(k1, dir(J.a + a0 + bend), l * 0.6); L.line(b[0], b[1], k1[0], k1[1], S[4]); L.line(k1[0], k1[1], tip[0], tip[1], S[4]); L.px(R(tip[0] - 0.5), R(tip[1] - 0.5), S[5]); }
  return J;
}
// the rod: copper, two glass insulators under a forked head; arcs crawl on it (arc 0..3)
function rod(L, J, foot, arc, j) {
  const top = foot + 58;
  tube(L, [J.at(foot, 0), J.at(foot + 30, 0.3), J.at(top, 0)], [2, 2.2, 2.2], COPPER, 4);
  tube(L, [J.at(foot, 0), J.at(foot + 3, 0)], 2.4, dim(COPPER, 2), 3, { flat: true });
  for (const s of [top - 16, top - 9]) { tube(L, [J.at(s, -3.4), J.at(s, 3.4)], 2.6, GLASS, 4, { flat: true }); tube(L, [J.at(s + 2.6, -2.4), J.at(s + 2.6, 2.4)], 1.6, GLASS, 3, { flat: true }); const g = J.at(s + 0.6, -2).map(R); L.px(g[0], g[1], GLASS[5]); }
  for (const t of [-3, 3]) tube(L, [J.at(top - 1, 0), J.at(top + 3, t), J.at(top + 9, t * 0.9)], [2, 1.6, 1], COPPER, 4);
  tube(L, [J.at(top, 0), J.at(top + 12, 0)], [1.6, 1], COPPER, 5);
  if (arc) { zig(L, J.at(top + 9, -2.7), J.at(top + 9, 2.7), j * 3 + 1, 2); if (arc > 1) zig(L, J.at(top + 12, 0), J.at(top - 12, j & 1 ? 2 : -2), j * 5 + 2, 3); if (arc > 2) { zig(L, J.at(top + 6, 3), J.at(top + 18, 9 - (j & 1) * 5), j * 7, 3); zig(L, J.at(top + 6, -3), J.at(top + 19, -8 + (j & 1) * 5), j * 11, 3); } }
  return J.at(top + 12, 0);
}
// the cloak of feathers over shoulders and back: tiers of quills, pale at their tips
function cloak(L, JT) {
  const m = sculpt(L, JT.pts([[24.4, -3], [23.6, 3.8], [19, 6.8], [15, 4], [9, 1], [2, -2], [-3, -5], [-5, -9.6], [4, -9.8], [12, -8.8], [19, -7.4]]), dim(FEATH, 1), { bevel: 3, base: 0.5, contrast: 0.6 });
  for (let r = 0; r < 6; r++) { const s = 21 - r * 4.6; for (let t = -9 + (r & 1) * 1.6; t < 6; t += 3.2) { const c = JT.at(s - 1, t).map(R); if (!m.a(c[0], c[1])) continue; L.poly(JT.pts([[s + 1.4, t - 1.5], [s + 1.4, t + 1.5], [s - 3.6, t + 0.4]]), (x, y) => (m.a(x, y) ? FEATH[(r + R(t)) & 1 ? 3 : 4] : 0)); const q = JT.at(s - 3, t + 0.4).map(R); if (m.a(q[0], q[1])) L.px(q[0], q[1], FEATH[5]); } }
}

// ---------------------------------------------------------------- the pose of a key
const base = () => ({ hip: [-1, -31], lean: 6, nod: 0, near: [7, 12], nk: 'curl', grip: [19, -42], tip: [20, 0], arc: 1, eyes: 1, sway: 0, toes: [3, 0, -4, 0], d: 0, hair: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(20.5, 2), SF = wT(21, 4), TN = add(SN, p.near);
  const free = p.staffFree, tip = free ? free.tip : p.tip, grip = free ? add(tip, dir(free.a), 38) : p.grip, JS = joint(P(grip), angOf(P(tip), P(grip)), 2), foot = -hypot(grip[0] - tip[0], grip[1] - tip[1]);
  const arm = (L, S, T, kind, far) => {
    const el = ikp(S, T, 9.5, 9.5, 1).mid, Rb = far ? ROBE_F : ROBE, Sk = far ? SKIN_F : SKIN;
    st.limb(L, el, T, 1.9, 1.5, Sk, { bevel: 1.1, base: 0.64, contrast: 0.5 });
    st.limb(L, S, mix(S, el, 1.05), 3, 2.6, Rb, { belly: 0.08, bevel: 2, base: 0.6, contrast: 0.6 });
    const A = P(el), B = P(mix(el, T, 0.58)), M = mix(A, B, 0.5);   // the sleeve hangs in a fold from the elbow
    sculpt(L, [add(A, [-2, -2.4]), add(B, [0, -2.4]), add(B, [1, 1.6]), add(M, [1.4, 7]), add(M, [-1.6, 9]), add(A, [-3, 3])], Rb, { bevel: 2, base: 0.6, contrast: 0.62 });
    L.line(M[0], M[1] + 1, M[0] - 1, M[1] + 7, Rb[1]); const w = P(mix(el, T, 0.82)); L.rect(R(w[0]) - 1, R(w[1]) - 2, 2, 4, far ? COPPER[2] : COPPER[4]);   // a copper bracer
    return hand(L, P(T), angOf(P(el), P(T)), kind, Sk);
  };
  let head = tip;
  st.part((L) => { head = W(rod(L, JS, foot, p.arc, j)); if (!free) arm(L, SF, grip, 'curl', true); }, { sep: COPPER[0] });
  if (p.ring) st.under((L) => { for (let i = 0; i < 4; i++) zig(L, P(add(tip, [0, -1])), P(add(tip, [8 + i * 8, -1 - ((i + j) & 1) * (p.ring > 1 ? 7 : 2)])), j * 3 + i, 2); });
  // ---- the robe: night-blue to the floor; a knee and a boot as he walks
  const toe = (L, x, up, far) => { const q = P([x, -up]).map(R); L.rect(q[0] - 1, q[1] - 3, 6, 3, COPPER[far ? 0 : 1]); L.rect(q[0] + 1, q[1] - 3, 4, 1, COPPER[far ? 1 : 3]); L.rect(q[0] - 1, q[1] - 1, 7, 1, COPPER[0]); };
  st.part((L) => { toe(L, p.toes[2], p.toes[3], true); if (!p.toeFront) toe(L, p.toes[0], p.toes[1], false); });
  st.part((L) => {
    const hu = p.hemUp || 0, top = [JT.at(2, -6.8), JT.at(1, -2.2), JT.at(1, 2.2), JT.at(2, 6.8)], hem = [[-12 - p.d + p.sway, -1 - hu], [-5 + p.sway * 0.6, -hu * 0.7], [2 + p.sway * 0.6, -hu * 0.6], [9 + p.d + p.sway, -2 - hu * 0.4]].map(P);
    drape(L, top, hem, ROBE, { folds: 4, depth: 0.3, base: 0.5, lean: 0.12, trim: dim(COPPER, 1), trimW: 2, phase: p.sway * 0.2 });
    for (const [t, k] of [[4.6, 3], [0.8, 2]]) { const a = JT.at(-2, t), b = add(hem[k], [-2, -6]); for (let i = 0; i < 10; i++) if (i % 4 !== 3) { const q = mix(a, b, i / 10), r = mix(a, b, (i + 1) / 10); L.line(R(q[0]), R(q[1]), R(r[0]), R(r[1]), ROBE[4]); } }   // the wet shine down its leading folds
    for (const [u, n] of [[0.14, 5], [0.4, 3], [0.62, 6], [0.88, 4]]) { const q = mix(hem[0], hem[3], u); L.poly([[q[0] - 1.6, q[1] + 2], [q[0], q[1] - n], [q[0] + 1.6, q[1] + 2]], 0); }   // its hem torn
    if (p.knee) { const q = P([p.knee[0], -17]); sculpt(L, [[q[0] - 2.5, q[1] - 6], [q[0] + 2, q[1] - 5], [q[0] + 3.2, q[1] + 1], [q[0] + 1.5, q[1] + 8], [q[0] - 2, q[1] + 7]], ROBE, { bevel: 2, base: p.knee[1] ? 0.74 : 0.62, contrast: 0.5 }); }
    if (p.toeFront) toe(L, p.toes[0], p.toes[1], false);
  }, { sep: ROBE[0] });
  st.part((L) => {
    sculpt(L, JT.pts([[0, -6.8], [10, -6.4], [20, -5.4], [24, -1.5], [23.2, 3.4], [18, 6], [10, 6.6], [0, 7]]), ROBE, { bevel: 3.4, base: 0.6, contrast: 0.62 });
    L.poly(JT.pts([[0.4, -7], [3.2, -6.8], [2.8, 6.6], [0.2, 7]]), (x, y) => (JT.st(x, y)[0] > 1.9 ? COPPER[4] : COPPER[2])); const c = JT.at(1.6, 5).map(R); L.rect(c[0] - 1, c[1] - 1, 3, 3, COPPER[5]);
    for (const [s, t] of [[1.4, 1], [1.4, -3]]) { const q = JT.at(s, t).map(R); L.rect(q[0], q[1] + 1, 1, 6, COPPER[3]); L.px(q[0], q[1] + 7, COPPER[5]); }   // copper stakes at his belt
  }, { sep: ROBE[0] });
  st.part((L) => cloak(L, JT), { sep: FEATH[0] });
  // ---- the head: hair standing off it
  const N = add(wT(24.2, 2.4), [p.nod * 0.12, 0]);
  st.part((L) => {
    for (const [dx, dy, l, a] of [[-3, -9, 7, 196], [-1, -10, 8, 180], [1.6, -10, 6, 166], [-4.4, -6, 7, 226], [-4.6, -3, 6, 250]]) { const b = P(add(N, [dx, dy])), w = ((hash(j, dx + 9, 3) * 2 - 1) * 10) | 0, t = add(b, dir(a + w + p.hair), l + (p.arc > 2 ? 2 : 0)); L.poly([add(b, [-1.6, 0]), add(b, [1.6, 0]), t], FEATH[4]); L.line(b[0], b[1], t[0], t[1], FEATH[5]); }
    tube(L, [P(wT(22.6, 2)), P(add(N, [0, -1]))], 2.4, SKIN, 2, { flat: true }); st.stamp(L, HEADS[p.eyes].g, HEADS[p.eyes].piv, N);
  }, { sep: FEATH[1] });
  // ---- the near arm; a stake in it; arcs to his fingers
  let JHd = null; st.part((L) => { JHd = arm(L, SN, TN, p.nk, false); if (p.stake) tube(L, [JHd.at(1, -5), JHd.at(2, 6)], [1.6, 1], COPPER, 4); }, { sep: ROBE[0] });
  if (p.spark) st.part((L) => { for (let i = 0; i < p.spark; i++) zig(L, P(add(TN, [2, -2])), P(add(TN, [[7, -11], [-5, -10], [10, -3]][i])), j * 3 + i, 2); });
  if (p.dust) st.part((L) => { puff(L, P(add(tip, [-6, -1])), 6, j, DUSTC); puff(L, P(add(tip, [7, -1])), 5, j + 3, DUSTC); });
  st.aim(f.name === 'stake' && j <= 6 ? add(TN, [2, -2]) : head);
  return st.done({ keep: (c) => eyes(c) || GLOW.has(c), anch: { cloakN: wT(-5, -8.6), cloakF: wT(-3.4, -6), hairA: add(N, [-3.6, -8]), hairB: add(N, [-4.6, -4]) } });
}
// fallen: the feathers in a heap, his hair out of it; the rod down beside him, a last arc on it
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => rod(L, joint(P([-22, -2]), 92, 2), 0, o.arc || 0, f.j), { sep: COPPER[0] });
  st.part((L) => {
    const top = [[x0, -h * 0.5], [x0 + w * 0.24, -h], [x0 + w * 0.52, -h * 0.84], [x0 + w * 0.78, -h * 0.66], [x0 + w + 2, -h * 0.3]].map(P), hem = [[x0 - 3, 0], [x0 + w * 0.2, 0], [x0 + w * 0.5, 0], [x0 + w * 0.78, 0], [x0 + w + 4, 0]].map(P);
    drape(L, top, hem, ROBE, { folds: 4, depth: 0.34, base: 0.5, trim: dim(COPPER, 1), trimW: 2 });
    const m = sculpt(L, [[x0 + w * 0.06, -h * 0.6], [x0 + w * 0.28, -h], [x0 + w * 0.56, -h * 0.84], [x0 + w * 0.72, -h * 0.4], [x0 + w * 0.64, -2], [x0 + w * 0.1, -3]].map(P), dim(FEATH, 1), { bevel: 3, base: 0.5, contrast: 0.6 });
    for (let r = 0; r < 3; r++) for (let u = 0.12 + (r & 1) * 0.05; u < 0.7; u += 0.1) { const q = P([x0 + w * u, -h * (0.78 - r * 0.26)]); if (m.a(R(q[0]), R(q[1])) && m.a(R(q[0]) + 2, R(q[1]) + 4)) { L.poly([[q[0] - 1.6, q[1]], [q[0] + 1.6, q[1]], [q[0] + 0.6, q[1] + 4.4]], FEATH[(r + R(u * 10)) & 1 ? 3 : 4]); L.px(R(q[0] + 0.6), R(q[1] + 4), FEATH[5]); } }
    st.stamp(L, HEADS[3].g, HEADS[3].piv, [x0 + w - 1, -7]); hand(L, P([x0 + w * 0.5, -1.6]), 98, 'claw', SKIN);
  }, { sep: ROBE[0] });
  if (o.dust) st.part((L) => { puff(L, P([x0 - 6, -1]), 7, f.j, DUSTC); puff(L, P([x0 + w + 12, -1]), 6, f.j + 4, DUSTC); });
  return st.done({ keep: (c) => eyes(c) || GLOW.has(c), anch: { cloakN: [x0 + 1, -3], cloakF: [x0 + 4, -2], hairA: [x0 + w + 1, -8], hairB: [x0 + w, -5] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1], STRIDE = 3.5;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 2; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-1, -31 + b]; p.near = [7 + T([0, 0, 1, 1, 1, 0, 0, 0], j), 12 - b]; p.nk = j >= 4 && j <= 6 ? 'claw' : 'curl'; p.grip = [19, -42 + b]; p.arc = j === 2 || j === 5 ? 2 : 1; p.eyes = j === 7 ? 0 : 1; p.spark = j === 5 ? 1 : 0; }
  else if (name === 'walk') {
    const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-1, -31 - b]; p.lean = 12; p.nod = 4; p.sway = STEP[(j + 7) % 8] * 0.9; p.toeFront = STEP[j] >= 1;
    p.knee = STEP[j] >= 1 ? [3 + STRIDE * STEP[j] * 0.5, 1] : STEP[q] >= 1 ? [1 + STRIDE * STEP[q] * 0.5, 0] : null; p.toes = [2 + STRIDE * STEP[j], LIFT[j], -3 + STRIDE * STEP[q], LIFT[q]];
    p.tip = [20 + STRIDE * STEP[q], -LIFT[q] * 1.6]; p.grip = [19 + STRIDE * STEP[q] * 0.3, -42 - b - LIFT[q]]; p.near = [6 - STEP[j], 12];
  } else if (name === 'cast') {   // the rod thrust at the sky, his free hand clawing the charge down; then both brought down at him
    p.tip = T([[20, 0], [19, -5], [17, -12], [15, -16], [15, -16], [19, -8], [23, 0], [23, 0], [22, 0], [21, 0], [20, 0], [20, 0]], j); p.grip = T([[19, -42], [18, -47], [16, -53], [14, -56], [14, -56], [18, -50], [21, -40], [21, -40], [20, -41], [19, -42], [19, -42], [19, -42]], j);
    p.near = T([[8, 9], [6, 0], [2, -9], [0, -14], [0, -14.6], [8, -8], [14, 5], [13, 7], [10, 10], [8, 12], [7, 12], [7, 12]], j); p.nk = j >= 1 && j <= 7 ? 'claw' : 'curl'; p.spark = T([0, 1, 2, 3, 3, 2, 0, 0, 0, 0, 0, 0], j);
    p.arc = T([1, 2, 2, 3, 3, 3, 2, 1, 1, 1, 1, 1], j); p.lean = T([6, 2, -3, -7, -8, 2, 18, 19, 14, 10, 7, 6], j); p.nod = T([0, -6, -12, -18, -18, -4, 12, 12, 8, 4, 2, 0], j); p.eyes = j >= 2 && j <= 7 ? 2 : 1; p.dust = j === 6; p.hair = j >= 2 && j <= 5 ? -14 : 0;
  } else if (name === 'stake') {   // a stake off his belt, held up behind him; thrown; then the rod levelled along the way it went
    p.near = T([[5, 10], [2, 4], [-5, -6], [-8, -11], [-8.6, -11.6], [4, -13], [16, -2], [14, 4], [10, 8], [8, 10], [7, 12], [7, 12], [7, 12]], j); p.stake = j >= 1 && j <= 5; p.nk = j === 6 || j === 7 ? 'claw' : 'curl';
    p.tip = T([[20, 0], [20, 0], [20, 0], [20, 0], [20, 0], [20, 0], [18, -6], [4, -30], [-4, -37], [-4, -37], [10, -14], [19, -2], [20, 0]], j); p.grip = T([[19, -42], [19, -42], [18, -42], [18, -42], [18, -42], [19, -42], [19, -43], [17, -41], [16, -40], [16, -40], [18, -42], [19, -42], [19, -42]], j);
    p.lean = T([6, 2, -4, -8, -9, 4, 20, 14, 12, 12, 9, 7, 6], j); p.nod = T([0, 0, -6, -10, -10, 0, 12, 8, 6, 6, 3, 0, 0], j); p.arc = T([1, 1, 1, 1, 1, 1, 1, 2, 3, 3, 2, 1, 1], j); p.eyes = j >= 2 && j <= 9 ? 2 : 1;
    p.hip = [-1 + T([0, -1, -2, -3, -3, 0, 3, 2, 1, 1, 0, 0, 0], j), -31]; p.toes = [3 + (j >= 6 && j <= 9 ? 4 : 0), 0, -4, 0]; p.hair = j >= 7 && j <= 9 ? -14 : 0;
  } else if (name === 'ground') {   // the rod lifted and driven into the floor before him, both hands on it: the ring
    p.tip = j === 0 ? [16, -12] : [16, 0]; p.grip = j === 0 ? [15, -52] : [16, -40]; p.near = j === 0 ? [10, -6] : j >= 8 ? [8, 10] : [13.4, 1]; p.lean = T([2, 20, 14, 13, 13, 13, 13, 11, 8, 6], j); p.nod = T([-4, 16, 12, 12, 12, 12, 12, 8, 4, 0], j);
    p.ring = T([0, 0, 1, 2, 2, 2, 2, 1, 0, 0], j); p.arc = T([2, 3, 3, 3, 3, 3, 3, 1, 0, 1], j); p.dust = j === 1; p.eyes = j >= 1 && j <= 6 ? 2 : 1; p.hip = [-1, -31 + (j >= 1 && j <= 7 ? 2 : 0)]; p.hair = j >= 2 && j <= 6 ? -10 : 0;
  } else if (name === 'hurt') {
    p.hip = [-1 - T([1, 3, 3, 2, 0], j), -31]; p.lean = 6 - T([8, 18, 15, 8, 2], j); p.nod = -T([6, 16, 12, 6, 0], j); p.near = T([[10, -4], [5, -13], [8, -9], [8, 4], [7, 11]], j); p.nk = j < 3 ? 'claw' : 'curl';
    p.grip = [19 - T([1, 4, 4, 2, 0], j), -42]; p.eyes = 2; p.arc = j < 3 ? 0 : 1; p.sway = -T([1, 2, 2, 1, 0], j); p.toes = [3 - T([0, 3, 3, 1, 0], j), T([0, 2, 0, 0, 0], j), -4, 0]; p.hair = 20;
  } else if (name === 'death') {
    p.eyes = j < 3 ? 2 : 0; p.arc = j < 2 ? 2 : 0; p.nk = 'claw'; p.hip = T([[-4, -31], [-4, -30], [-2, -21], [-1, -13], [0, -9]], j); p.lean = T([-10, -5, 20, 48, 74], j); p.nod = T([-12, -6, 10, 14, 16], j); p.d = T([0, 0, 3, 6, 8], j);
    p.near = T([[5, -13], [6, 5], [12, 12], [13, 12], [12, 8]], j); if (j < 2) { p.grip = T([[16, -42], [17, -41]], j); p.tip = [22, 0]; } else p.staffFree = { tip: [24, 0], a: T([0, 0, 158, 128, 102], j) };
  } else if (name === 'jump') { p.hip = [-1, T([-25, -33, -31], j)]; p.lean = T([22, 2, 12], j); p.nod = T([12, -6, 8], j); p.d = T([3, -1, 3], j); p.hemUp = T([0, 3, 8], j); p.sway = T([0, -2, 0], j); p.tip = T([[20, 0], [18, -9], [19, -5]], j); p.grip = T([[19, -38], [18, -48], [18, -46]], j); p.near = T([[8, 12], [10, 6], [8, -5]], j); p.nk = j ? 'claw' : 'curl'; p.eyes = 2; p.hair = j === 2 ? -16 : 0; }
  else if (name === 'land') { p.hip = [-1, T([-24, -28], j)]; p.lean = T([24, 14], j); p.nod = T([14, 8], j); p.d = T([4, 2], j); p.grip = [19, T([-36, -39], j)]; p.near = T([[10, 12], [8, 12]], j); p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [[32, 16, { dust: 1, arc: 2 }], [36, 12, { arc: 1 }], [34, 13, { arc: 1 }], [34, 13, {}], [34, 13, {}]];

// ---------------------------------------------------------------- his missiles: the mark, the bolt out of the sky, the stake, a length of the arc
function mark(v) { const im = new Img(26, 12); for (let i = 0; i < 3 + v; i++) zig(im, [13, 10], [13 + (i - 1.5 - v * 0.5) * 6, 10 - 3 - ((i + v) & 1) * 5], i * 3 + v, 2); im.rect(9, 10, 8, 1, BOLT[1]); im.outline(INK); return { img: im, ox: 13, oy: 10 }; }
function bolt(v) {
  const im = new Img(30, 158); let q = [15 + [4, -5, 2][v], 2];
  for (let y = 16; y <= 154; y += 14) { const r = y >= 154 ? [15, 155] : [15 + (hash(y, v, 1) * 2 - 1) * 9, y]; for (const dx of v < 2 ? [-1, 0, 1] : [0]) im.line(R(q[0]) + dx, R(q[1]), R(r[0]) + dx, R(r[1]), dx ? BOLT[1] : BOLT[3]); if (v < 2 && hash(y, v, 2) < 0.4) zig(im, r, [r[0] + (hash(y, v, 3) < 0.5 ? -9 : 9), r[1] + 9], y + v, 2); q = r; }
  if (v < 2) for (let i = 0; i < 5; i++) zig(im, [15, 155], [15 + (i - 2) * 6, 155 - 4 - (i & 1) * 4], i + v * 3, 2);
  im.outline(INK); return { img: im, ox: 15, oy: 155 };
}
function stake(v) { const im = new Img(12, 12); if (v) { im.rect(5, 1, 2, 9, COPPER[3]); im.rect(5, 1, 1, 9, COPPER[5]); im.rect(4, 1, 4, 1, COPPER[4]); } else { im.rect(1, 5, 9, 2, COPPER[3]); im.rect(1, 5, 9, 1, COPPER[5]); im.px(10, 6, COPPER[4]); } im.outline(INK); return { img: im, ox: 6, oy: v ? 10 : 6 }; }
function arcseg(v) { const im = new Img(14, 11); zig(im, [1, 5], [12, 5], v * 7 + 2, 3); if (v) zig(im, [6, 5], [10, 1], 5, 1); im.outline(INK); return { img: im, ox: 1, oy: 5 }; }
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 5, key, { loop: true }),
      back: clip(K, 'back', 8, 5, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      cast: clip(K, 'cast', 12, [3, 3, 4, 9, 9, 3, 4, 4, 4, 4, 4, 4], key, { ev: { 6: 'call' } }),
      stake: clip(K, 'stake', 13, [3, 3, 4, 9, 9, 3, 4, 8, 14, 8, 5, 4, 4], key, { ev: { 6: 'throw', 9: 'arc' } }),
      ground: clip(K, 'ground', 10, [3, 3, 5, 8, 8, 8, 8, 6, 5, 4], key),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { mark: [0, 1, 2].map(mark), bolt: [0, 1, 2].map(bolt), stake: [0, 1].map(stake), arc: [0, 1].map(arcseg) },
  };
}
