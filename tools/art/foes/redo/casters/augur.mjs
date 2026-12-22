// The Crow Augur (the Coven), remade from scratch. A tall bird-diviner: a long-beaked crow skull for a face, a red
// eye in its socket, a hood and mantle of black feathers in tiers over a brown habit, a red sash, pale hands that
// cast knucklebones, and a perch-headed staff with a living crow on it and another on his shoulder (they turn their
// heads, and lift off for his spells). He faces right, soles on y = 0. The mantle's two tails and the bones and bell
// hung from the staff are cloth the game hangs on him (src/foes/redo/augur.js): this painter gives their hoists (anch).
import { clip, joint, sculpt, drape, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_ELEMENTS: E, FOES_DEAD: D, ENV } = PAL;
const HABIT = G.apron, RAVEN = E.raven, BONE = D.bone, SASH = G.motley, WOOD = ENV.wood, SKIN = D.bone, BEAK = G.mustard, DUSTC = [ENV.bark[3], ENV.bark[4], E.raven[4]];
const HABIT_F = dim(HABIT, 2), SKIN_F = dim(SKIN, 2);
const GLOW = new Set([SASH[4]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// ---------------------------------------------------------------- grids
// the crow-skull mask in its feather hood (pivot: the top of the neck); v the eye: 0 dark, 1 red, 2 burning
const MASKS = [0, 1, 2].map((v) => grid(`
  ...ffff.........
  ..fFFfff........
  .fF5555ff.......
  .f555555555.....
  .f55mmm555555555
  .F55mEm5555555543
  .f555m5544444433.
  ..f555....3333...
  ..fF55..........
  ...f5...........`, { f: RAVEN[2], F: RAVEN[4], 5: BONE[4], 4: BONE[3], 3: BONE[2], m: D.marrow[0], E: [D.marrow[1], SASH[3], SASH[4]][v] }));
const CP = { c: RAVEN[1], d: RAVEN[2], s: RAVEN[5], y: E.crow[4], k: RAVEN[0], e: SASH[4] };
// a crow, near black with a blue sheen: sitting, its head turned, its wings up to go; then on the wing (up, level, down)
const CROWS = [`
  .....ccc...
  ....cdsecyy
  ....cdddyyy
  ...cdsdc...
  ..cddsdc...
  .cdddddc...
  cddddcc....
  dd..k.k....`, `
  ...ccc.....
  yycesdc....
  yyydddc....
  ...cdsdc...
  ...cdsddc..
  ...cdddddc.
  ....ccddddc
  ....k.k..dd`, `
  c.........c
  dc..ccc..cd
  ddc.cdecyy.
  .ddcdddyyy.
  ..dddsdd...
  ..cddddc...
  .cdd.k.k...
  .d.........`].map((t) => grid(t, CP)), FLY = [`
  dd.........dd
  cddd.....dddc
  .cdsdd.ddsdc.
  ..ccdddddcc..
  ....cddseyy..
  ..dddddc.....`, `
  .............
  .....ccc.....
  cdddsdddsdddc
  .ccdddddecyy.
  ..ddddcc.....
  .............`, `
  .............
  ....cdddc.yy.
  ..cddsddseyy.
  .cdddddddddc.
  cdsc.cdc.csdc
  cc...cc....cc`].map((t) => grid(t, CP));

// ---------------------------------------------------------------- parts
function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
// a loose feather at q (frame px), turned by t
function feather(L, q, t, s = 4) { L.poly([0, 2.6, 3.14, 3.7].map((d, n) => [q[0] + Math.cos(t + d) * s * (n === 2 ? 1.2 : n ? 0.45 : 1), q[1] + Math.sin(t + d) * s * (n === 2 ? 1.2 : n ? 0.45 : 1)]), RAVEN[3]); L.line(R(q[0] + Math.cos(t) * s), R(q[1] + Math.sin(t) * s), R(q[0] - Math.cos(t) * s), R(q[1] - Math.sin(t) * s), RAVEN[5]); }
function hand(L, q, ang, kind, S) {
  const J = joint(q, ang, 5);
  sculpt(L, J.pts([[-1, -1.7], [2.6, -2.1], [3.6, 0], [2.6, 2.1], [-1, 1.7]]), S, { bevel: 1, base: 0.66, contrast: 0.4 });
  const fan = kind === 'claw' ? [[-56, 6, 40], [-20, 7, 30], [14, 7, 26], [48, 6, 28]] : [[-20, 4, 70], [6, 4, 76], [30, 4, 80]];
  for (const [a0, l, bend] of fan) { const b = J.at(3.2, a0 / 24), k1 = add(b, dir(J.a + a0), l * 0.55), tip = add(k1, dir(J.a + a0 + bend), l * 0.6); L.line(b[0], b[1], k1[0], k1[1], S[4]); L.line(k1[0], k1[1], tip[0], tip[1], S[4]); L.px(R(tip[0] - 0.5), R(tip[1] - 0.5), S[5]); }
}
// the staff: a crooked pole with a perch across its head, cords bound on it; -> where a crow sits on it (frame px)
function staff(L, J, foot) {
  const top = foot + 58;
  tube(L, [J.at(foot, 0), J.at(foot + 20, 0.6), J.at(foot + 40, -0.5), J.at(top, 0)], [2.2, 2.4, 2.4, 2.6], WOOD, 3);
  tube(L, [J.at(top - 3, -7), J.at(top - 3, 7)], [1.6, 2, 1.6], WOOD, 4); for (const s of [top - 6, top - 12]) tube(L, [J.at(s, -2.4), J.at(s, 2.4)], 1.4, SASH, 2, { flat: true });
  const sk = J.at(top + 1, 0).map(R); L.rect(sk[0] - 1, sk[1] - 3, 3, 3, BONE[4]); L.px(sk[0], sk[1] - 2, D.marrow[0]);   // a bird's skull on its head
  return J.at(top - 1.6, 4.6);
}
// tiers of feathers over a shape: quills pale at their tips
function quills(L, m, at, rows, t0, t1, s0, ds) {
  for (let r = 0; r < rows; r++) { const s = s0 - r * ds; for (let t = t0 + (r & 1) * 1.6; t < t1; t += 3.2) { const c = at(s - 1, t).map(R); if (!m.a(c[0], c[1])) continue; const a = at(s + 1.4, t - 1.5), b = at(s + 1.4, t + 1.5), d = at(s - 3.8, t + 0.4); L.poly([a, b, d], (x, y) => (m.a(x, y) ? RAVEN[(r + R(t)) & 1 ? 2 : 3] : 0)); const q = d.map(R); if (m.a(q[0], q[1])) L.px(q[0], q[1], RAVEN[5]); } }
}

// ---------------------------------------------------------------- the pose of a key
const base = () => ({ hip: [-1, -32], lean: 5, nod: 0, near: [7, 12], nk: 'curl', grip: [19, -43], tip: [20, 0], eyes: 1, sway: 0, toes: [3, 0, -4, 0], d: 0, crows: [0, 0], bones: 0, fan: 0 });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), SN = wT(21, 2), SF = wT(21.5, 4), TN = add(SN, p.near);
  const free = p.staffFree, tip = free ? free.tip : add(p.tip, [5, 0]), grip = free ? add(tip, dir(free.a), 38) : add(p.grip, [4, 3]), JS = joint(P(grip), angOf(P(tip), P(grip)), 2), foot = -hypot(grip[0] - tip[0], grip[1] - tip[1]);
  const arm = (L, S, T, kind, far) => {
    const el = ikp(S, T, 9.5, 9.5, 1).mid, Rb = far ? HABIT_F : HABIT, Sk = far ? SKIN_F : SKIN;
    st.limb(L, el, T, 1.7, 1.4, Sk, { bevel: 1.1, base: 0.6, contrast: 0.5 });
    st.limb(L, S, mix(S, el, 1.05), 3, 2.6, Rb, { belly: 0.08, bevel: 2, base: 0.6, contrast: 0.6 });
    const A = P(el), B = P(mix(el, T, 0.58)), M = mix(A, B, 0.5);   // the sleeve hangs in a fold from the elbow
    sculpt(L, [add(A, [-2, -2.4]), add(B, [0, -2.4]), add(B, [1, 1.6]), add(M, [1.4, 7]), add(M, [-1.6, 9.4]), add(A, [-3, 3])], Rb, { bevel: 2, base: 0.6, contrast: 0.62 }); L.line(M[0], M[1] + 1, M[0] - 1, M[1] + 7, Rb[1]);
    hand(L, P(T), angOf(P(el), P(T)), kind, Sk);
  };
  let perch = tip;
  st.part((L) => { perch = W(staff(L, JS, foot)); if (!free) arm(L, SF, grip, 'curl', true); }, { sep: WOOD[0] });
  // ---- the habit: brown to the floor; a knee and a shoe as he walks
  const toe = (L, x, up, far) => { const q = P([x, -up]).map(R); L.rect(q[0] - 1, q[1] - 3, 6, 3, RAVEN[far ? 1 : 2]); L.rect(q[0] + 1, q[1] - 3, 4, 1, RAVEN[far ? 2 : 4]); L.rect(q[0] - 1, q[1] - 1, 7, 1, RAVEN[0]); };
  st.part((L) => { toe(L, p.toes[2], p.toes[3], true); if (!p.toeFront) toe(L, p.toes[0], p.toes[1], false); });
  st.part((L) => {
    const hu = p.hemUp || 0, top = [JT.at(2, -6.8), JT.at(1, -2.2), JT.at(1, 2.2), JT.at(2, 6.8)], hem = [[-12 - p.d + p.sway, -1 - hu], [-5 + p.sway * 0.6, -hu * 0.7], [2 + p.sway * 0.6, -hu * 0.6], [9 + p.d + p.sway, -2 - hu * 0.4]].map(P);
    drape(L, top, hem, HABIT, { folds: 4, depth: 0.3, base: 0.56, lean: 0.12, phase: p.sway * 0.2 });
    if (p.knee) { const q = P([p.knee[0], -17]); sculpt(L, [[q[0] - 2.5, q[1] - 6], [q[0] + 2, q[1] - 5], [q[0] + 3.2, q[1] + 1], [q[0] + 1.5, q[1] + 8], [q[0] - 2, q[1] + 7]], HABIT, { bevel: 2, base: p.knee[1] ? 0.78 : 0.66, contrast: 0.5 }); }
    if (p.toeFront) toe(L, p.toes[0], p.toes[1], false);
  }, { sep: HABIT[0] });
  st.part((L) => {
    sculpt(L, JT.pts([[0, -6.8], [10, -6.4], [20, -5.4], [24, -1.5], [23.2, 3.4], [18, 6], [10, 6.6], [0, 7]]), HABIT, { bevel: 3.4, base: 0.62, contrast: 0.62 });
    L.poly(JT.pts([[0.4, -7], [3.4, -6.8], [3, 6.6], [0.2, 7]]), (x, y) => (JT.st(x, y)[0] > 2 ? SASH[3] : SASH[1]));   // the red sash, knucklebones hung from it
    tube(L, [JT.at(2, 5.4), add(JT.at(2, 5.4), [1 - p.sway * 0.4, 9]), add(JT.at(2, 5.4), [0.4 - p.sway * 0.7, 15])], [3, 3, 2.4], SASH, 3, { flat: true });
    for (const t of [-3, 0.4]) { const q = JT.at(1.2, t).map(R); L.rect(q[0], q[1] + 2, 1, 3, HABIT[1]); L.rect(q[0] - 1, q[1] + 5, 3, 2, BONE[4]); L.px(q[0], q[1] + 6, BONE[2]); }
  }, { sep: HABIT[0] });
  // ---- the mantle of feathers over shoulders, back and breast
  const tails = [wT(-6, -8.6), wT(-4, -6)];
  st.part((L) => {
    const m = sculpt(L, JT.pts([[24.6, -3.4], [24, 4.4], [19, 7.4], [13.6, 6.4], [12, 2], [7, -1], [1, -3], [-5, -5], [-7, -9.8], [3, -10.4], [12, -9.4], [19, -8]].map(([s, t]) => [s, t < -6 ? t - p.fan : t])), dim(RAVEN, 1), { bevel: 3, base: 0.56, contrast: 0.6 });
    quills(L, m, (s, t) => JT.at(s, t), 7, -11 - p.fan, 8, 22, 4.4);
  }, { sep: RAVEN[0] });
  // ---- the mask in its hood
  const N = add(wT(24.4, 2.4), [p.nod * 0.12, p.nod > 8 ? 1 : 0]);
  st.part((L) => { tube(L, [P(wT(22.8, 2)), P(add(N, [0, -1]))], 2.6, RAVEN, 2, { flat: true }); st.stamp(L, MASKS[p.eyes], [3, 9], N); }, { sep: RAVEN[0] });
  // ---- his crows: on the perch, on his shoulder
  const cr = (L, v, q, flip) => { if (v < 3) st.stamp(L, CROWS[v], [5, 7], q, flip); };
  st.part((L) => { cr(L, p.crows[0], perch, false); cr(L, p.crows[1], wT(23.6, -4.6), p.crows[1] === 1); });
  // ---- the near arm; the bones he casts
  st.part((L) => arm(L, SN, TN, p.nk, false), { sep: HABIT[0] });
  if (p.bones) st.part((L) => { for (let i = 0; i < 3; i++) { const q = P(add(TN, [[2, -5], [6, -8], [9, -3]][i].map((v, n) => v * (n ? p.bones : 1) * (n ? 0.6 : 1)))).map(R); L.rect(q[0], q[1], 2, 2, BONE[4]); L.px(q[0] + (i & 1), q[1] + 1, BONE[1]); } });
  if (p.dust) st.part((L) => { puff(L, P(add(tip, [-6, -1])), 6, j, DUSTC); puff(L, P(add(tip, [7, -1])), 5, j + 3, DUSTC); });
  st.aim(add(perch, [0, -5]));
  return st.done({ keep: (c) => GLOW.has(c), anch: { mantleN: tails[0], mantleF: tails[1], charmA: W(JS.at(foot + 55, -7)), charmB: W(JS.at(foot + 44, 0)), mid: [0, -30] } });
}
// gone into crows: the birds beating outward, feathers turning down, the skull mask hanging a moment where his face was
function burst(st, f, b) {
  const { P } = st, c = [0, -34];
  st.part((L) => { for (let i = 0; i < 10 - b * 2; i++) { const a = i * 2.4 + 0.5, r = 5 + b * 5 + hash(i, 7, 1) * 8; feather(L, P(add(c, [Math.cos(a) * r * 1.2, Math.sin(a) * r * 1.3 + b * 5])), hash(i, 7, 3) * 6.28 + b, 3 + hash(i, 7, 2) * 2); } });
  if (b < 2) st.part((L) => st.stamp(L, MASKS[b ? 0 : 2], [3, 9], [3, -57 + b * 3]), { sep: RAVEN[0] });
  st.part((L) => { for (let i = 0; i < 7; i++) { const a = -1.3 + i * 0.5, r = 10 + b * 9 + (i % 3) * 5, q = add(c, [Math.cos(a) * r * (i & 1 ? -1 : 1), -Math.abs(Math.sin(a)) * r * 0.7 - b * 2 + (i - 3) * 5]); st.stamp(L, FLY[(b + i) % 3], [6, 3], q, q[0] < 0); } });
  const off = [0, -300]; return st.done({ keep: (c2) => GLOW.has(c2), anch: { mantleN: off, mantleF: off, charmA: off, charmB: off, mid: c } });
}
// fallen: the mantle in a heap of feathers, the crow skull come off beside it, the staff down; his crow leaves him
function heap(st, f, w, h, o) {
  const { P } = st, x0 = -w / 2;
  st.part((L) => staff(L, joint(P([-24, -2]), 92, 2), 0), { sep: WOOD[0] });
  st.part((L) => {
    const top = [[x0, -h * 0.5], [x0 + w * 0.24, -h], [x0 + w * 0.52, -h * 0.84], [x0 + w * 0.78, -h * 0.66], [x0 + w + 2, -h * 0.3]].map(P), hem = [[x0 - 3, 0], [x0 + w * 0.2, 0], [x0 + w * 0.5, 0], [x0 + w * 0.78, 0], [x0 + w + 4, 0]].map(P);
    drape(L, top, hem, HABIT, { folds: 4, depth: 0.34, base: 0.56 });
    const m = sculpt(L, [[x0 + w * 0.04, -h * 0.6], [x0 + w * 0.28, -h], [x0 + w * 0.56, -h * 0.84], [x0 + w * 0.74, -h * 0.4], [x0 + w * 0.66, -2], [x0 + w * 0.08, -3]].map(P), dim(RAVEN, 1), { bevel: 3, base: 0.56, contrast: 0.6 });
    quills(L, m, (s, t) => P([x0 + w * 0.4 + t * 1.6, -s]), 3, -8, 8, h * 0.9, h * 0.3);
    hand(L, P([x0 + w * 0.5, -1.6]), 98, 'claw', SKIN);
  }, { sep: HABIT[0] });
  st.part((L) => st.stamp(L, MASKS[0], [3, 9], o.mask), { sep: RAVEN[0] });
  if (o.fly !== undefined) st.part((L) => st.stamp(L, o.fly ? FLY[o.fly & 1] : CROWS[2], o.fly ? [6, 3] : [5, 7], [x0 + w * 0.3 - o.fly * 7, -h - 2 - o.fly * 13], true));
  if (o.dust) st.part((L) => { puff(L, P([x0 - 6, -1]), 7, f.j, DUSTC); puff(L, P([x0 + w + 16, -1]), 6, f.j + 4, DUSTC); for (let i = 0; i < 4; i++) feather(L, P([x0 + i * 11, -h - 6 - (i & 1) * 7]), i * 1.7, 3); });
  return st.done({ keep: (c) => GLOW.has(c), anch: { mantleN: [x0 + 1, -3], mantleF: [x0 + 4, -2], charmA: [30, -3], charmB: [18, -3], mid: [0, -8] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1], STRIDE = 3.5;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 1; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-1, -32 + b]; p.near = [7 + T([0, 0, 1, 1, 1, 0, 0, 0], j), 12 - b]; p.nk = j >= 4 && j <= 6 ? 'claw' : 'curl'; p.grip = [19, -43 + b]; p.crows = [j >= 3 && j <= 5 ? 1 : 0, j >= 5 ? 1 : 0]; p.nod = T([0, 0, 3, 6, 6, 3, 0, 0], j); p.eyes = j === 7 ? 0 : 1; p.bones = j === 5 ? 1 : 0; }
  else if (name === 'walk') {
    const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-1, -32 - b]; p.lean = 10; p.nod = 6; p.sway = STEP[(j + 7) % 8] * 0.9; p.toeFront = STEP[j] >= 1; p.crows = [j & 4 ? 1 : 0, b > 0 ? 2 : 0];
    p.knee = STEP[j] >= 1 ? [3 + STRIDE * STEP[j] * 0.5, 1] : STEP[q] >= 1 ? [1 + STRIDE * STEP[q] * 0.5, 0] : null; p.toes = [2 + STRIDE * STEP[j], LIFT[j], -3 + STRIDE * STEP[q], LIFT[q]];
    p.tip = [20 + STRIDE * STEP[q], -LIFT[q] * 1.6]; p.grip = [19 + STRIDE * STEP[q] * 0.3, -43 - b - LIFT[q]]; p.near = [6 - STEP[j], 12];
  } else if (name === 'cast') {   // the bones thrown up from his palm, the staff lifted: the crows open their wings and go
    p.near = T([[8, 9], [9, 3], [9, -3], [9, -7], [9, -8], [10, -11], [8, -4], [8, 4], [8, 9], [7, 12], [7, 12], [7, 12]], j); p.nk = j >= 1 && j <= 7 ? 'claw' : 'curl'; p.bones = T([0, 0, 1, 1, 1, 3, 0, 0, 0, 0, 0, 0], j);
    p.tip = T([[20, 0], [20, -3], [19, -7], [18, -9], [18, -9], [19, -10], [21, -3], [21, 0], [20, 0], [20, 0], [20, 0], [20, 0]], j); p.grip = T([[19, -43], [19, -46], [18, -50], [17, -52], [17, -52], [18, -53], [20, -45], [20, -43], [19, -43], [19, -43], [19, -43], [19, -43]], j);
    p.crows = T([[0, 0], [1, 0], [2, 1], [2, 2], [2, 2], [2, 2], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [2, 2]], j); p.lean = T([5, 2, -2, -5, -6, -8, 6, 10, 8, 6, 5, 5], j); p.nod = T([0, -4, -8, -12, -12, -16, 0, 6, 4, 2, 0, 0], j); p.eyes = j >= 2 && j <= 7 ? 2 : 1; p.fan = T([0, 0, 1, 2, 2, 3, 1, 0, 0, 0, 0, 0], j);
  } else if (name === 'murder') {   // the staff levelled at him like a lance, the mantle thrown wide, the mask lowered (held); then the flock goes
    p.tip = T([[20, 0], [14, -8], [2, -22], [-6, -30], [-6, -30], [-4, -30], [-2, -31], [-2, -31], [-2, -31], [4, -22], [14, -8], [20, 0], [20, 0]], j); p.grip = T([[19, -43], [17, -42], [15, -39], [14, -37], [14, -37], [18, -37], [22, -37], [22, -37], [21, -37], [18, -39], [18, -42], [19, -43], [19, -43]], j);
    p.near = T([[7, 10], [2, 4], [-4, -2], [-8, -4], [-8.6, -4.4], [-4, -6], [2, -2], [4, 2], [6, 6], [7, 9], [7, 12], [7, 12], [7, 12]], j); p.nk = j >= 2 && j <= 7 ? 'claw' : 'curl'; p.fan = T([0, 1, 3, 5, 5, 4, 2, 2, 1, 0, 0, 0, 0], j);
    p.lean = T([5, 8, 12, 15, 16, 20, 24, 22, 16, 10, 7, 5, 5], j); p.nod = T([0, 4, 10, 14, 14, 14, 12, 10, 6, 2, 0, 0, 0], j); p.eyes = j >= 2 && j <= 8 ? 2 : 1; p.crows = T([[0, 0], [1, 1], [2, 2], [2, 2], [2, 2], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3], [2, 2]], j);
    p.hip = [-1 + T([0, -1, -2, -3, -3, 0, 3, 3, 2, 1, 0, 0, 0], j), -32 + T([0, 0, 1, 2, 2, 2, 2, 2, 1, 0, 0, 0, 0], j)]; p.toes = [3 + (j >= 5 && j <= 8 ? 4 : 0), 0, -4, 0];
  } else if (name === 'vanish') { p.near = [3, 2]; p.lean = 12; p.nod = 12; p.eyes = 2; p.fan = 3; p.crows = [2, 2]; }
  else if (name === 'hurt') {
    p.hip = [-1 - T([1, 3, 3, 2, 0], j), -32]; p.lean = 5 - T([8, 18, 15, 8, 2], j); p.nod = -T([6, 16, 12, 6, 0], j); p.near = T([[10, -4], [5, -13], [8, -9], [8, 4], [7, 11]], j); p.nk = j < 3 ? 'claw' : 'curl';
    p.grip = [19 - T([1, 4, 4, 2, 0], j), -43]; p.eyes = 2; p.crows = [2, j < 3 ? 2 : 0]; p.fan = T([1, 3, 2, 1, 0], j); p.sway = -T([1, 2, 2, 1, 0], j); p.toes = [3 - T([0, 3, 3, 1, 0], j), T([0, 2, 0, 0, 0], j), -4, 0];
  } else if (name === 'death') {
    p.eyes = j < 3 ? 2 : 0; p.nk = 'claw'; p.hip = T([[-4, -32], [-4, -31], [-2, -22], [-1, -14], [0, -10]], j); p.lean = T([-10, -5, 20, 48, 74], j); p.nod = T([-12, -6, 10, 14, 16], j); p.d = T([0, 0, 3, 6, 8], j); p.crows = [j < 1 ? 2 : 3, j < 2 ? 2 : 3]; p.fan = T([3, 2, 0, 0, 0], j);
    p.near = T([[5, -13], [6, 5], [12, 12], [13, 12], [12, 8]], j); if (j < 2) { p.grip = T([[16, -43], [17, -42]], j); p.tip = [22, 0]; } else p.staffFree = { tip: [24, 0], a: T([0, 0, 158, 128, 102], j) };
  } else if (name === 'jump') { p.hip = [-1, T([-26, -34, -32], j)]; p.lean = T([22, 2, 12], j); p.nod = T([12, -6, 8], j); p.d = T([3, -1, 3], j); p.hemUp = T([0, 3, 8], j); p.sway = T([0, -2, 0], j); p.tip = T([[20, 0], [18, -9], [19, -5]], j); p.grip = T([[19, -39], [18, -49], [18, -47]], j); p.near = T([[8, 12], [10, 6], [8, -5]], j); p.nk = j ? 'claw' : 'curl'; p.eyes = 2; p.crows = [j ? 2 : 0, j ? 2 : 0]; p.fan = j * 2; }
  else if (name === 'land') { p.hip = [-1, T([-25, -29], j)]; p.lean = T([24, 14], j); p.nod = T([14, 8], j); p.d = T([4, 2], j); p.grip = [19, T([-37, -40], j)]; p.near = T([[10, 12], [8, 12]], j); p.dust = j === 0; p.crows = [2, 1]; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const gone = (st, f, j) => (j < 1 ? key(st, { ...f, name: 'vanish' }) : burst(st, f, j - 1));
const HEAPS = [[32, 16, { dust: 1, mask: [26, -8], fly: 0 }], [36, 12, { mask: [28, -1], fly: 1 }], [34, 13, { mask: [28, 0], fly: 2 }], [34, 13, { mask: [28, 0], fly: 3 }], [34, 13, { mask: [28, 0] }]];

const shot = (g, ox, oy) => { const im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(INK); return { img: im, ox, oy }; };
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 5, key, { loop: true }),
      back: clip(K, 'back', 8, 5, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      cast: clip(K, 'cast', 12, [3, 3, 4, 9, 9, 3, 4, 4, 4, 4, 4, 4], key, { ev: { 6: 'crows' } }),
      murder: clip(K, 'murder', 13, [3, 3, 4, 10, 10, 3, 4, 6, 6, 5, 4, 4, 4], key, { ev: { 6: 'flock' } }),
      vanish: clip(K, 'vanish', 6, [4, 4, 4, 4, 4, 4], (st, f) => gone(st, f, f.j)),
      appear: clip(K, 'appear', 6, [4, 4, 4, 4, 4, 5], (st, f) => gone(st, f, 5 - f.j)),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, ...HEAPS[f.j - 5]))),
    },
    shots: { crow: FLY.map((g) => shot(g, 7, 4)) },
  };
}
