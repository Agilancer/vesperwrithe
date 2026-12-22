// The Chambermaid (the Household), remade from scratch. Hollow-eyed and not kind: a long black dress to the floor, a
// starched white apron and a frilled cap, her sleeves rolled over raw red forearms; a heavy birch besom as tall as she
// is in one fist and a staved pail of scalding water in the other. She faces right, soles on y = 0. The cap's two
// ribbons and the apron's bow are cloth the game hangs on her (src/foes/redo/maid.js). The besom and the pail are
// drawn in frames of their own (never turned as pictures), and the blow is where the besom's head is drawn.
import { clip, joint, sculpt, smear, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const DRESS = G.black.slice(0, 6), LINEN = G.linen, SKIN = D.porcelain, RAW = D.skinR, HAIR = G.hide, WOOD = ENV.wood, TWIG = G.birch, CORD = G.mustard, IRON = ENV.iron, SHOE = G.black, DUSTC = [G.ash[3], G.ash[4], G.ash[5]];
const DRESS_F = dim(DRESS, 2), RAW_F = dim(RAW, 2);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// her head (pivot: the foot of the neck): the frilled cap, hair dragged back under it, a socket gone dark with one
// small light in it, a sunk cheek, a mouth turned down. v: 0 as she is, 1 the light out
const HEADS = [0, 1].map((v) => grid(`
  ...wwwwww...
  ..wWWWWWWw..
  .wWWWfWWWWw.
  .wWffWWWWWw.
  .wfwwhhwwww.
  ..wkhSSSSSk.
  ..khdSSSSSk.
  ..khdbEEbSSk
  ..khdSdSSSSk
  ...kdSdSSnk.
  ...kdSmmmk..
  ...kddSSSk..
  ....kdSSk...
  ....kddk....`, { k: HAIR[0], h: HAIR[2], w: LINEN[2], W: LINEN[4], f: LINEN[3], S: SKIN[4], d: SKIN[2], b: SKIN[1], e: SKIN[0], E: v ? SKIN[0] : SKIN[5], n: SKIN[3], m: SKIN[1] }));

function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 5; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
// a wisp of steam: a short crooked rising streak, never a ball
function wisp(L, q, k, h = 7) { let x = R(q[0]), y = R(q[1]); for (let i = 0; i < h; i += 2) { const dx = ((k + (i >> 1)) & 1) * 2 - 1; L.rect(x, y - i - 1, 1, 2, i < h - 3 ? LINEN[3] : LINEN[2]); x += dx; } }
// the besom in its own frame (s along the haft from her fist, t across; gs how far up from the butt she holds it)
function besom(L, J, gs) {
  const o = -gs;
  tube(L, [J.at(o, 0), J.at(o + 20, 0.5), J.at(o + 40, 0)], [2.2, 2.2, 2], WOOD, 4);
  const m = sculpt(L, J.pts([[o + 38, -2.4], [o + 42, -4.4], [o + 54, -7], [o + 57, -3], [o + 56, 3.4], [o + 53, 7.4], [o + 42, 4.4], [o + 38, 2.4]]), TWIG, { bevel: 2, base: 0.6, contrast: 0.66 });
  for (const t of [-4, -1.4, 1.2, 3.8]) { const a = J.at(o + 43, t * 0.6).map(R), b = J.at(o + 55, t * 1.4).map(R); if (m.a(a[0], a[1])) L.line(a[0], a[1], b[0], b[1], TWIG[1]); }
  for (const [s, t] of [[57.4, -5], [58.4, -1], [58, 2.4], [57, 6]]) { const q = J.at(o + s, t).map(R); L.rect(q[0], q[1], 2, 1, TWIG[3]); }   // the ragged end of it
  L.poly(J.pts([[o + 38, -3], [o + 41.4, -4.6], [o + 41.4, 4.6], [o + 38, 3]]), (x, y) => (((J.st(x, y)[0] - o) | 0) & 1 ? CORD[4] : CORD[2]));   // the binding
  return [J.at(o + 44, 0), J.at(o + 56, 0)];
}
// the pail in its own frame (s down from the hand, t across): staves, two iron hoops, the bail, what is in it
function pail(L, J, k, full, steam) {
  for (const t of [-4, 4]) { const a = J.at(0, 0).map(R), b = J.at(4, t).map(R); L.line(a[0], a[1], b[0], b[1], IRON[4]); }
  const m = sculpt(L, J.pts([[3.6, -5], [3.6, 5], [12.4, 4], [12.4, -4]]), WOOD, { bevel: 1.6, base: 0.62, contrast: 0.6 });
  for (const t of [-2.4, 0.2, 2.6]) { const a = J.at(4, t).map(R), b = J.at(12, t * 0.84).map(R); if (m.a(a[0], a[1])) L.line(a[0], a[1], b[0], b[1], WOOD[2]); }
  for (const s of [5.6, 10.4]) { const a = J.at(s, -5).map(R), b = J.at(s, 5).map(R); L.line(a[0], a[1], b[0], b[1], IRON[3]); const c = J.at(s, -1).map(R); if (m.a(c[0], c[1])) L.rect(c[0], c[1], 2, 1, IRON[5]); }
  if (full) { const a = J.at(3.6, -4).map(R), b = J.at(3.6, 4).map(R); L.line(a[0], a[1], b[0], b[1], LINEN[3]); }
  if (steam) for (let i = 0; i < steam; i++) wisp(L, add(J.at(2, -3 + i * 3), [0, -1 - ((k + i) % 3)]), k + i, 6 + ((k + i * 2) % 3) * 2);
}

const base = () => ({ hip: [-1, -26], lean: 8, nod: 0, near: [3, 6], ax: 226, gs: 12, far: [9, 16], pa: 0, steam: 2, full: 1, spread: 9, sway: 0, hem: -1, eyes: 0, feet: [4, 0, -4, 0] });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  p.hip = [p.hip[0], p.hip[1] - (p.low === undefined ? 4 : p.low)];
  const JT = joint(P(p.hip), 180 - p.lean, 2), wT = (s, t) => W(JT.at(s, t)), SN = wT(14.6, 1.4), SF = wT(15.4, -2), TN = add(SN, p.near), TF = add(SF, p.far);
  const JB = joint(P(TN), p.ax, 2);
  let headW = TN, tipW = TN;
  const arm = (L, S, T, far, bend) => {
    const el = ikp(S, T, 8.4, 9, bend).mid, Dr = far ? DRESS_F : DRESS, Sk = far ? RAW_F : RAW;
    st.limb(L, S, el, 4.6, 3.6, Dr, { belly: 0.3, at: 0.3, bevel: 2, base: 0.64, contrast: 0.6 });   // the sleeve, full at the shoulder, rolled at the elbow
    const e = P(el); L.rect(R(e[0]) - 2, R(e[1]) - 2, 5, 3, far ? LINEN[2] : LINEN[3]); L.rect(R(e[0]) - 2, R(e[1]) - 2, 5, 1, far ? LINEN[3] : LINEN[4]);
    st.limb(L, el, T, 2.6, 2, Sk, { belly: 0.2, at: 0.3, bevel: 1.4, base: 0.56, contrast: 0.66 });
    const J = joint(P(T), angOf(P(el), P(T)), 5); sculpt(L, J.pts([[-1.6, -2.4], [2, -2.8], [3.4, 0], [2, 2.8], [-1.6, 2.4]]), Sk, { bevel: 1.2, base: 0.7, contrast: 0.5 }); for (const t of [-1.6, 0.2]) { const q = J.at(2.4, t).map(R); L.rect(q[0], q[1], 1, 2, Sk[1]); }   // a big red fist
  };
  // ---- the far arm and the pail it carries
  if (!p.noPail) st.part((L) => { arm(L, SF, TF, true, 1); pail(L, joint(P(TF), p.pa, 2), j, p.full, p.steam); }, { sep: WOOD[0] });
  // ---- her shoes under the hem
  st.part((L) => { for (const [fx, up, far] of [[p.feet[2], p.feet[3], 1], [p.feet[0], p.feet[1], 0]]) { const q = P([fx, -up]); sculpt(L, [add(q, [-3, -4]), add(q, [1.6, -4]), add(q, [5.4, -1.6]), add(q, [5.6, 0]), add(q, [-3, 0])], far ? dim(SHOE, 1) : SHOE, { bevel: 1.2, base: 0.56, contrast: 0.7 }); } });
  // ---- the dress: a long black skirt to the floor in heavy folds
  const hx = (p.feet[0] + p.feet[2]) / 2 + (p.hip[0] + 1) * 0.5, hemY = p.hem, sp = p.spread, sw = p.sway;
  const wB = wT(2.4, -4.2), wF = wT(2.4, 4.6), hB = [hx - sp - sw, hemY], hF = [hx + sp - sw, hemY];
  st.part((L) => {
    const m = sculpt(L, [wB, mix(wB, hB, 0.5, 0), hB, [hx - sw, hemY + 0.6], hF, mix(wF, hF, 0.55), wF].map((q, i) => P(i === 1 ? [q[0] - sp * 0.28, q[1]] : i === 5 ? [q[0] + sp * 0.12, q[1]] : q)), DRESS, { bevel: 3, base: 0.6, contrast: 0.64 });
    // three big folds: a wedge of shadow widening to the hem, a lit edge on the side the light comes from
    for (const [u, w] of [[0.2, 2.6], [0.46, 3.4], [0.7, 2.4]]) {
      const a = P(mix(wB, wF, u * 0.8 + 0.1)), b = P(mix(hB, hF, u)), t = mix(a, b, 0.14);
      L.poly([t, [b[0] - 0.4, b[1]], [b[0] + w, b[1]], mix(t, [b[0] + w, b[1]], 0.5)], (x, y) => (m.a(x, y) ? DRESS[1] : 0));
      const a1 = mix(a, b, 0.3).map(R), b1 = mix(a, b, 0.97).map(R); if (m.a(a1[0] - 1, a1[1]) && m.a(b1[0] - 1, b1[1])) L.line(a1[0] - 1, a1[1], b1[0] - 1, b1[1], DRESS[u < 0.3 ? 5 : 4]);
    }
    const a = P(hB).map(R), b = P(hF).map(R); for (let x = a[0] + 1; x < b[0]; x++) if (m.a(x, a[1] - 1)) L.px(x, a[1] - 1, DRESS[1]);
  }, { sep: DRESS[0] });
  // ---- the bodice: narrow, stooped a little, buttoned to the throat
  st.part((L) => {
    sculpt(L, JT.pts([[0, -4.2], [6, -4.4], [12, -5], [15.6, -4], [17, -1], [16.4, 2.6], [12, 4.6], [6, 4.4], [0, 4.6]]), DRESS, { bevel: 2.4, base: 0.62, contrast: 0.62 });
    const c = JT.at(16.6, 0.6).map(R); L.rect(c[0] - 1, c[1], 4, 2, LINEN[4]); L.rect(c[0] - 1, c[1] + 1, 4, 1, LINEN[2]);   // a white collar
  }, { sep: DRESS[0] });
  // ---- the apron: a starched bib, the skirt of it down her front, grey where her hands are wiped
  st.part((L) => {
    const lo0 = [hx + sp * 0.1 - sw, hemY - 5], lo1 = [hx + sp * 0.94 - sw, hemY - 5];
    const m = sculpt(L, [JT.at(13, 1.6), JT.at(13, 4.8), JT.at(3, 5.2), P(mix(wF, lo1, 0.5)).map((v, i) => v + (i ? 0 : 1)), P(lo1), P(lo0), JT.at(3, 0.4)], LINEN, { bevel: 2, base: 0.76, contrast: 0.5 });
    const a = JT.at(2.6, 0.4).map(R), b = JT.at(2.6, 5.2).map(R); L.line(a[0], a[1], b[0], b[1], LINEN[2]);   // its waistband
    for (const u of [0.35, 0.7]) { const t = P(mix([wF[0] - 4, wF[1]], wF, u)), q = P(mix(lo0, lo1, u)); for (let k = 2; k <= 9; k++) { const z = mix(t, q, k / 10).map(R); if (m.a(z[0], z[1])) L.px(z[0], z[1], LINEN[2]); } }
    const g = P(mix(mix(wF, lo1, 0.4), lo0, 0.4)).map(R); for (const [dx, dy, w, h] of [[0, 0, 3, 1], [1, 1, 3, 2], [0, 3, 2, 1]]) if (m.a(g[0] + dx, g[1] + dy)) L.rect(g[0] + dx, g[1] + dy, w, h, LINEN[2]);
    const s0 = JT.at(13, 2.4).map(R), s1 = JT.at(16.4, 1).map(R); L.line(s0[0], s0[1], s1[0], s1[1], LINEN[3]);
  }, { sep: LINEN[0] });
  // ---- her head
  const N = add(wT(17.2, 0.6), [p.nod * 0.3, p.nod * 0.2]);
  st.part((L) => st.stamp(L, HEADS[p.eyes], [5, 13], N), { sep: HAIR[0] });
  // ---- the besom and the near arm
  st.part((L) => { const r = besom(L, JB, p.gs); headW = W(r[0]); tipW = W(r[1]); }, { sep: WOOD[0] });
  st.part((L) => { const c = P(SN); sculpt(L, [add(c, [-3.4, -2]), add(c, [0, -3.6]), add(c, [3.4, -1.6]), add(c, [3.4, 3]), add(c, [-3.4, 3])], DRESS, { bevel: 1.8, base: 0.72, contrast: 0.6 }); arm(L, SN, TN, false, -1); }, { sep: DRESS[0] });
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), 12, [TWIG[1], TWIG[2], TWIG[4], TWIG[5]], { side: p.arcSide || -1 }));
  if (p.gout) st.part((L) => { const c = p.gout.map(P); tube(L, c, c.map((_, i) => 1.6 + i * 1.2), LINEN, 3); const e = c[c.length - 1]; for (const [dx, dy] of [[4, -3], [6, 1], [3, 4]]) L.rect(R(e[0] + dx), R(e[1] + dy), 2, 2, LINEN[4]); wisp(L, add(c[1], [0, -3]), j, 6); }, { sep: LINEN[0] });
  if (f.live) { st.hit(headW, tipW, 8); st.hit(mix(TN, headW, 0.6), headW, 5); }
  if (p.dust) st.part((L) => { puff(L, P([tipW[0] - 4, -1]), 7, j, DUSTC); puff(L, P([tipW[0] + 8, -1]), 6, j + 3, DUSTC); });
  st.aim(p.aim || tipW);
  return st.done({ anch: { ribA: add(N, [-4, -9]), ribB: add(N, [-3, -8]), bowA: wT(2.6, -4.6), bowB: wT(2, -4.4) } });
}
// fallen: a black heap of skirts with the cap and the apron on it, the besom across her, the pail on its side and
// what was in it steaming on the floor
function heap(st, f, o) {
  const { P } = st, u = o.up || 0, j = f.j;
  st.part((L) => { pail(L, joint(P([-24, -5]), 270, 2), j, 0, 0); const q = P([-38, -1]); L.poly([add(q, [-9, 0]), add(q, [-5, -2]), add(q, [6, -2]), add(q, [9, 0])], LINEN[2]); L.rect(R(q[0] - 4), R(q[1] - 2), 6, 1, LINEN[4]); for (let i = 0; i < o.steam; i++) wisp(L, add(q, [-5 + i * 5, -3]), j + i, 6 + ((j + i) % 2) * 2); }, { sep: WOOD[0] });
  st.part((L) => {
    const m = sculpt(L, [[-16, 0], [-15, -6 - u], [-7, -11 - u], [4, -10 - u], [12, -6], [15, 0]].map(P), DRESS, { bevel: 3, base: 0.6, contrast: 0.64 });
    for (const [x0, x1] of [[-9, -12], [-1, -2], [7, 10]]) { const a = P([x0, -9 - u]).map(R), b = P([x1, -1]).map(R); if (m.a(a[0], a[1] + 2)) L.line(a[0], a[1] + 2, b[0], b[1], DRESS[1]); }
    sculpt(L, [[0, -1], [1, -8 - u], [8, -7 - u], [12, -1]].map(P), LINEN, { bevel: 2, base: 0.76, contrast: 0.5 });
    st.limb(L, [8, -7 - u], [19, -2], 3.2, 2.6, RAW, { belly: 0.24, bevel: 1.6, base: 0.62, contrast: 0.6 }); const h = P([20, -2]); sculpt(L, [add(h, [-2, -2]), add(h, [3, -1.6]), add(h, [3, 1.6]), add(h, [-2, 2])], RAW, { bevel: 1.2, base: 0.7, contrast: 0.5 });
  }, { sep: DRESS[0] });
  st.part((L) => st.stamp(L, HEADS[1], [5, 13], [15, 1 - u]), { sep: HAIR[0] });
  st.part((L) => besom(L, joint(P([-6, -3 - u * 0.5]), 90, 2), 14), { sep: WOOD[0] });
  if (o.dust) st.part((L) => { puff(L, P([-18, -1]), 7, j, DUSTC); puff(L, P([24, -1]), 6, j + 4, DUSTC); });
  return st.done({ anch: { ribA: [12, -9 - u], ribB: [13, -8 - u], bowA: [-10, -8 - u], bowB: [-9, -8 - u] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 1, 2, 1], STRIDE = 2;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); b.lean = 5; return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-1, -26 + b]; p.near = [3, 6 - b]; p.eyes = j === 5 ? 1 : 0; p.nod = T([0, 1, 2, 1, 0, 0, 0, 0], j); }
  else if (name === 'walk') { const q = (j + 4) % 8, b = T([0, 1, 0, 0, 0, 1, 0, 0], j); p.hip = [-1, -26 + b]; p.lean = 11; p.sway = -STEP[(j + 7) % 8] * 0.8; p.feet = [2 + STRIDE * STEP[j], LIFT[j], -3 + STRIDE * STEP[q], LIFT[q]]; p.near = [3, 6 - b]; p.ax = 226 + b * 2; p.pa = T([0, 4, 6, 4, 0, -4, -6, -4], j); p.far = [12 + T([0, 1, 1, 0, 0, -1, -1, 0], j), 16]; }
  else if (name === 'sweep') {   // the besom heaved up behind her shoulder (held), and brought round along the floor
    p.ax = T([226, 232, 238, 240, 35, 66, 80, 150, 226], j); p.gs = T([12, 16, 20, 20, 20, 20, 20, 16, 12], j); p.near = T([[3, 6], [0, 6], [-4, 5], [-4, 5], [8, 11], [13, 21], [14, 19], [8, 12], [3, 6]], j);
    p.lean = T([8, 4, 0, -1, 18, 26, 22, 14, 8], j); p.hip = [-1 + T([0, -1, -2, -2, 2, 4, 3, 1, 0], j), -26 + T([0, 0, 0, 0, 2, 4, 3, 1, 0], j)]; p.feet = [4 + T([0, 0, 0, 0, 4, 6, 6, 3, 0], j), 0, -4, 0]; p.eyes = j >= 2 && j <= 5 ? 1 : 0; p.sway = T([0, 1, 2, 2, -2, -3, -2, -1, 0], j);
    if (j === 4) p.arc = [[-24, -56], [-22, -24], [-4, -4], [22, -1]]; if (j === 5) { p.arc = [[22, -1], [34, -1], [42, -3], [47, -7]]; p.arcSide = 1; p.dust = 1; }
  } else if (name === 'swat') {   // up over her head (held), and down on whatever is above and before her
    p.ax = T([226, 214, 204, 206, 140, 92, 72, 150, 226], j); p.gs = T([12, 14, 16, 16, 16, 16, 18, 14, 12], j); p.near = T([[3, 6], [2, 0], [0, -7], [0, -8], [8, -6], [12, 4], [12, 10], [8, 8], [3, 6]], j);
    p.lean = T([8, 4, -2, -3, 10, 20, 22, 14, 8], j); p.hip = [-1 + T([0, -1, -2, -2, 1, 3, 3, 1, 0], j), -26 + T([0, 0, -1, -1, 0, 2, 2, 1, 0], j)]; p.feet = [4 + T([0, 0, 0, 0, 3, 5, 5, 2, 0], j), 0, -4, 0]; p.eyes = j >= 2 && j <= 5 ? 1 : 0; p.nod = T([0, -2, -4, -4, 0, 3, 3, 1, 0], j);
    if (j === 4) p.arc = [[-18, -84], [4, -92], [26, -86], [38, -70]]; if (j === 5) p.arc = [[38, -70], [50, -58], [54, -46], [52, -36]];
  } else if (name === 'toss') {   // the pail swung back at arm's length, steaming hard (held), and what is in it thrown in an arc
    p.far = T([[9, 16], [2, 17], [-8, 12], [-9, 11], [-8, 12], [10, 14], [16, -2], [15, 2], [12, 12], [9, 16]], j); p.pa = T([0, -20, -50, -54, -50, 40, 100, 70, 24, 0], j); p.steam = j >= 1 && j <= 4 ? 4 : j >= 6 ? 0 : 2; p.full = j < 6 ? 1 : 0;
    p.lean = T([8, 4, 0, -2, 0, 14, 20, 16, 10, 8], j); p.hip = [-1 + T([0, -1, -2, -2, -2, 2, 4, 3, 1, 0], j), -26]; p.feet = [4 + T([0, 0, 0, 0, 0, 3, 5, 5, 2, 0], j), 0, -4, 0]; p.eyes = j >= 2 && j <= 6 ? 1 : 0; p.near = [3 - T([0, 0, 0, 0, 0, 1, 2, 2, 1, 0], j), 6];
    if (j === 6) p.gout = [[30, -50], [37, -56], [45, -58], [53, -56]]; if (j === 7) p.gout = [[36, -50], [40, -53]]; p.aim = [44, -56];
  } else if (name === 'curtsy') {   // down under it with her skirts spread and her head bowed (held); and up, the besom first
    p.hip = [-1 + T([0, 0, 0, 0, 0, 1, 3, 3, 1, 0], j), T([-22, -16, -15, -15, -16, -20, -24, -26, -26, -26], j)]; p.spread = T([11, 15, 16, 16, 15, 12, 10, 9, 9, 9], j); p.lean = T([14, 24, 26, 26, 24, 16, 10, 4, 6, 8], j); p.nod = T([3, 6, 7, 7, 6, 3, 0, -2, 0, 0], j);
    p.ax = T([236, 252, 262, 262, 258, 20, 70, 122, 170, 226], j); p.gs = T([14, 16, 16, 16, 16, 20, 20, 20, 16, 12], j); p.near = T([[2, 9], [-3, 11], [-4, 10], [-4, 10], [-3, 11], [6, 13], [12, 10], [12, 0], [8, 4], [3, 6]], j);
    p.far = T([[12, 14], [12, 10], [12, 9], [12, 9], [12, 10], [12, 14], [12, 16], [12, 16], [12, 16], [12, 16]], j); p.eyes = j <= 5 ? 1 : 0; p.feet = [4 + T([1, 2, 2, 2, 2, 3, 5, 5, 2, 0], j), 0, -4 - T([1, 3, 3, 3, 3, 2, 0, 0, 0, 0], j), 0];
    if (j === 6) { p.arc = [[8, -2], [28, -4], [42, -14], [48, -28]]; p.arcSide = 1; } if (j === 7) { p.arc = [[48, -28], [50, -46], [42, -62], [28, -70]]; p.arcSide = 1; }
  } else if (name === 'hurt') { p.hip = [-1 - T([1, 3, 3, 1, 0], j), -26]; p.lean = 8 - T([8, 16, 12, 5, 1], j); p.nod = -T([2, 5, 4, 2, 0], j); p.ax = 226 + T([4, 10, 8, 4, 0], j); p.near = T([[3, 5], [2, 3], [2, 4], [3, 5], [3, 6]], j); p.pa = T([-14, -30, -18, -6, 0], j); p.eyes = 1; p.sway = T([2, 4, 3, 1, 0], j); p.feet = [4 - T([0, 3, 3, 1, 0], j), 0, -4 - T([0, 2, 2, 1, 0], j), 0]; }
  else if (name === 'death') {   // the pail goes, she sinks into her skirts and folds over them
    p.eyes = 1; p.hip = T([[-2, -26], [-1, -22], [0, -17], [2, -13], [3, -10]], j); p.lean = T([-4, 8, 26, 48, 70], j); p.spread = T([9, 11, 13, 15, 16], j); p.nod = T([-3, 0, 4, 6, 8], j); p.noPail = j >= 1; p.low = T([4, 3, 2, 1, 0], j);
    p.ax = T([220, 170, 128, 104, 92], j); p.gs = T([12, 14, 14, 14, 14], j); p.near = T([[3, 5], [6, 9], [9, 13], [10, 12], [9, 9]], j); p.pa = -20; p.dust = j === 4;
  }
  else if (name === 'jump') { p.hip = [-1, T([-20, -28, -26], j)]; p.lean = T([18, 6, 10], j); p.spread = T([12, 8, 11], j); p.hem = T([-1, -6, -4], j); p.feet = T([[5, 0, -5, 0], [3, 3, -3, 2], [5, 2, -4, 4]], j); p.near = T([[3, 8], [3, 5], [3, 6]], j); p.pa = T([0, 10, -10], j); }
  else if (name === 'land') { p.hip = [-1, T([-19, -23], j)]; p.lean = T([20, 12], j); p.spread = T([14, 11], j); p.feet = [5, 0, -5, 0]; p.near = [3, 8]; p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [{ up: 3, dust: 1, steam: 3 }, { up: 1, steam: 3 }, { up: 0, steam: 2 }, { up: 0, steam: 2 }, { up: 0, steam: 1 }];
// what she throws: a gout of scalding water in the air, a broken shape with its drops and its steam
function gout(v) {
  const im = new Img(20, 12), L = im;
  L.poly([[1, 6 + (v & 1)], [5, 4], [11, 3 + (v === 2 ? 1 : 0)], [16, 4], [18, 6], [15, 8], [9, 8 + (v & 1)], [4, 8]], (x, y) => (y < 5 ? LINEN[4] : y < 7 ? LINEN[3] : LINEN[2]));
  for (const [x, y] of [[[0, 9], [3, 10], [18, 9]], [[1, 10], [6, 10], [17, 3]], [[2, 2], [8, 10], [18, 10]]][v]) L.rect(x, y, 2, 2, LINEN[3]);
  for (const x of [6 + v * 2, 13 - v]) { L.rect(x, 1, 1, 2, LINEN[2]); L.rect(x + 1, 0, 1, 2, LINEN[2]); }
  im.outline(INK); return { img: im, ox: 10, oy: 6 };
}
// where it lands: a scalding puddle on the floor, steam standing off it in crooked streaks
function scald(v) {
  const im = new Img(34, 22), L = im;
  L.poly([[1, 21], [5, 19], [14, 18 + (v & 1)], [24, 19], [30, 19], [33, 21]], (x, y) => (y < 20 ? LINEN[3] : LINEN[2])); L.rect(8 + v * 3, 19, 6, 1, LINEN[4]); L.rect(21 - v * 2, 20, 4, 1, LINEN[4]);
  for (let i = 0; i < 5; i++) wisp(L, [4 + i * 6 + ((i + v) & 1), 17 - ((i * 2 + v) % 3)], i + v, 8 + ((i + v) % 3) * 3);
  return { img: im, ox: 17, oy: 21 };
}
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 9, key, { loop: true }),
      walk: clip(K, 'walk', 8, 6, key, { loop: true }),
      back: clip(K, 'back', 8, 6, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      sweep: clip(K, 'sweep', 9, [3, 4, 9, 9, 3, 4, 5, 5, 4], key, { live: [4, 5], ev: { 5: 'dust' } }),
      swat: clip(K, 'swat', 9, [3, 4, 9, 9, 3, 4, 5, 5, 4], key, { live: [4, 5] }),
      toss: clip(K, 'toss', 10, [3, 4, 7, 7, 7, 3, 3, 5, 5, 4], key, { ev: { 6: 'water' } }),
      curtsy: clip(K, 'curtsy', 10, [3, 6, 7, 7, 6, 3, 3, 4, 5, 4], key, { live: [6, 7] }),
      hurt: clip(K, 'hurt', 5, 4, key),
      death: clip(K, 'death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, HEAPS[f.j - 5]))),
    },
    shots: { gout: [0, 1, 2].map(gout), scald: [0, 1, 2].map(scald) },
  };
}
