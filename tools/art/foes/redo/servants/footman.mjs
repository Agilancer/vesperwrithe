// The Clockwork Footman (the Household), remade from scratch on the Household's shared body (_body.mjs). Not flesh: a
// brass automaton dressed as a footman. A wine livery coat with tarnished gold frogging and a skirt to the thigh, a
// gold epaulette, bone breeches to the knee and bare brass rods below it, brass forearms out of sleeves cut short at
// the elbow (a toothed wheel turns at the near one), a powdered wig with its queue in a black bow, a porcelain mask
// for a face with a seam down it and a spot of rouge, and a winding key turning in his back. He carries the long
// brass candle snuffer like a staff of office and stands bolt upright; everything he does is held, then snapped.
import { clip, joint, sculpt, smear, add, dim, grid, R, PAL } from '../_kit.mjs';
import { tube, T, walkFeet, plankHip, figure, laid } from './_body.mjs';

const K = { w: 8, h: 56 };
const { FOES_GARRISON: G, FOES_DEAD: D } = PAL;
const WINE = G.wine, BRASS = G.brass, BONE = D.bone, LINEN = G.linen, MASK = D.porcelain, BLACK = G.black, STEEL = G.steel, ROSE = G.rose;
const WINE_F = dim(WINE, 1), BRASS_F = dim(BRASS, 2), BONE_F = dim(BONE, 2), ROD = BRASS.slice(2), ROD_F = dim(ROD, 2);

// his head (pivot: the foot of the collar): the wig's rolls and its queue in a bow, the mask and its seam.
// v: the head ticked a notch down
const HEADS = [0, 1].map((v) => grid(v ? `
  ....kkkkkk...
  ..kkwWWWWWk..
  .kwWWWWWWWWk.
  .kwWWwwwPPPk.
  kbkWwwPPPsPk.
  kbbwwcPPPsPPk
  .kbwwcPEEsPPk
  .kkwwcPPPsPk.
  ..kwwrrPPsmmk
  ..kkwPPPPsk..
  ...kkPPPsk...
  ...kggggk....
  ..kGGgGGk....` : `
  ....kkkkkk...
  ..kkWWWWWWk..
  .kwWWWWWWWWk.
  .kwWWwwPPPPk.
  kbkWwwPPPsPk.
  kbbwwcPEEsPPk
  .kbwwcPPPsPPk
  .kkwwcrrPsPk.
  ..kwwPPPPsmmk
  ..kkwPPPPsk..
  ...kkPPPsk...
  ...kggggk....
  ..kGGgGGk....`, { k: BLACK[0], W: LINEN[3], w: LINEN[2], c: LINEN[1], P: MASK[4], s: MASK[1], E: BLACK[0], r: ROSE[4], m: ROSE[3], b: BLACK[2], g: BRASS[3], G: BRASS[5] }));

// a toothed wheel, seen flat: k turns it a notch
function wheel(L, q, k, Rp = BRASS) {
  const x = R(q[0]), y = R(q[1]);
  if (k & 1) { L.rect(x - 3, y - 1, 7, 3, Rp[4]); L.rect(x - 1, y - 3, 3, 7, Rp[4]); L.rect(x - 2, y - 2, 5, 5, Rp[4]); }
  else { L.rect(x - 2, y - 2, 5, 5, Rp[4]); for (const [dx, dy] of [[-3, -3], [2, -3], [-3, 2], [2, 2]]) L.rect(x + dx, y + dy, 2, 2, Rp[4]); }
  L.rect(x - 2, y - 2, 3, 1, Rp[6]); L.rect(x - 2, y - 2, 1, 3, Rp[6]); L.rect(x - 1, y - 1, 3, 3, Rp[1]); L.px(x, y, Rp[5]);
}
// the winding key in his back: its two bows seen flat, at a slant, edge on
function windKey(L, q, k) {
  const x = R(q[0]), y = R(q[1]), h = [4, 3, 0, 3][k & 3];
  L.rect(x + 1, y - 1, 5, 2, BRASS[3]);
  if (!h) { L.rect(x - 1, y - 2, 2, 5, BRASS[5]); return; }
  for (const s of [-1, 1]) { const y0 = s < 0 ? y - 1 - h : y + 1; L.rect(x - 2, y0, 4, h, s < 0 ? BRASS[5] : BRASS[3]); if (h > 2) L.rect(x - 1, y0 + 1, 2, h - 2, BLACK[0]); }
  L.rect(x - 1, y - 1, 2, 2, BRASS[6]);
}
// the snuffer: a long brass pole, a little cone on a side arm, a wick hook at its head
function snuffer(L, c, ang, butt, top) {
  const J = joint(c.P(c.TN), ang, 2);
  tube(L, [J.at(-butt, 0), J.at(top, 0)], 1.8, BRASS, 4); for (const s of [-butt + 1, top - 6]) { const q = J.at(s, 0).map(R); L.rect(q[0] - 1, q[1] - 1, 3, 3, BRASS[5]); }
  { const a = J.at(top - 1, 0).map(R), b = J.at(top - 1, 4).map(R); L.line(a[0], a[1], b[0], b[1], BRASS[3]); sculpt(L, J.pts([[top + 0.6, 4], [top - 5, 1.8], [top - 5, 6.2]]), BRASS, { bevel: 1, base: 0.74, contrast: 0.6 }); }
  { const a = J.at(top, 0).map(R), b = J.at(top + 6, 0).map(R); L.line(a[0], a[1], b[0], b[1], STEEL[5]); L.px(b[0], b[1], STEEL[6]); }
  c.pMid = c.W(J.at(8, 0)); c.pTip = c.W(J.at(top + 6, 0));
}
const mitt = (Rp) => (L, J) => { sculpt(L, J.pts([[-1.6, -2], [1.6, -2.4], [3.4, -1], [3.4, 1.4], [1.6, 2.4], [-1.6, 2]]), Rp, { bevel: 1.2, base: 0.66, contrast: 0.6 }); const q = J.at(-2.4, 0).map(R); L.rect(q[0] - 1, q[1] - 1, 2, 3, Rp[2]); };
const kneeOf = (L, q, far) => { const Rp = far ? BRASS_F : BRASS, x = R(q[0]), y = R(q[1]); L.rect(x - 2, y - 2, 4, 4, Rp[4]); L.rect(x - 2, y - 2, 2, 1, Rp[6]); L.px(x, y, Rp[1]); };
const LOOK = {
  torso: 20.4, sep: WINE[0], headSep: BLACK[0],
  armN: { coat: WINE, cap: BRASS, lower: ROD, hand: mitt(BRASS), w: [3.8, 3.4, 2.2, 2] },
  armF: { coat: WINE_F, lower: ROD_F, hand: mitt(BRASS_F), w: [3.8, 3.4, 2.2, 2] },
  legN: { ramp: BONE, shin: ROD, shoe: BLACK, crease: false, base: 0.6, w: [4, 3.4, 2.2, 2], knee: kneeOf },
  legF: { ramp: BONE_F, shin: ROD_F, shoe: BLACK, w: [4, 3.4, 2.2, 2], knee: kneeOf },
  mid(c) { c.st.part((L) => windKey(L, c.P(c.wT(11, -8)), c.p.key || 0), { sep: BRASS[0] }); },
  // the livery coat: wine, its skirt to the thigh, gold down its edge and round its hem, three bars of frogging, a jabot
  trunk(L, JT) {
    const m = sculpt(L, JT.pts([[-9, -4.8], [-1, -4.2], [7, -4.4], [15, -4.8], [19.4, -4], [21, -1], [20.4, 3], [16, 4.8], [8, 4.4], [1, 4.4], [-8.4, 5.4]]), WINE, { bevel: 2.4, base: 0.64, contrast: 0.62 });
    const ln = (s0, t0, s1, t1, c) => { const a = JT.at(s0, t0).map(R), b = JT.at(s1, t1).map(R); L.line(a[0], a[1], b[0], b[1], c); };
    ln(-8, 4.6, 16, 4.2, BRASS[4]); ln(-8.2, -4.2, -8, 4.6, BRASS[3]); for (const s of [6, 10, 14]) { ln(s, 1.4, s, 4, BRASS[5]); const q = JT.at(s, 1).map(R); if (m.a(q[0], q[1])) L.px(q[0], q[1], BRASS[6]); }
    ln(-8, -1.4, 1, -2, WINE[1]);   // the vent of the skirt
    L.poly(JT.pts([[20.6, 1.4], [20.2, 4.6], [16.6, 5.2], [16, 2.4]]), (x, y) => (m.a(x, y) ? LINEN[JT.st(x, y)[1] > 3.6 ? 4 : 3] : 0));
  },
  head(L, N, c) { c.st.stamp(L, HEADS[c.p.nod ? 1 : 0], [5, 12], add(N, [0, c.p.nod > 1 ? c.p.nod - 1 : 0])); },
  nearHand(L, J, c) { if (c.p.pa !== undefined) snuffer(L, c, c.p.pa, c.p.pb, c.p.pt); },
  coat: WINE, leg: BONE, shin: BRASS, shoe: BLACK, arm: BRASS, glove: BRASS,
  laidFront(L, m, X, u, d) { const a = X(-27, -8.6 - u).map(R), b = X(-46, -9 - u).map(R); L.line(a[0], a[1] + 1, b[0], b[1] + 2, BRASS[4]); windKey(L, X(-36, -12 - u), 2); },
  laidHead(L, c, u, d) {   // face down: the wig, the bow, the mask cracked across
    sculpt(L, [add(c, [-5, -1]), add(c, [-3, -5.4]), add(c, [3.4, -5]), add(c, [5, -1]), add(c, [4.6, 4]), add(c, [-4.6, 4])], LINEN, { bevel: 1.8, base: 0.72, contrast: 0.5 });
    L.rect(R(c[0] - 3), R(c[1] - 2), 6, 1, LINEN[2]); L.rect(R(c[0] - 3), R(c[1] + 1), 6, 1, LINEN[2]); L.rect(R(c[0] - d * 5) - 1, R(c[1] - 2), 3, 3, BLACK[2]);
    L.poly([add(c, [d * 4, 0]), add(c, [d * 8, 1]), add(c, [d * 7, 4]), add(c, [d * 4, 4])], MASK[5]); L.px(R(c[0] + d * 6), R(c[1] + 2), MASK[2]);
  },
};

const base = () => ({ hip: [-1, -32], lean: 0, near: [13, 5], pa: 180, pb: 44, pt: 16, far: [5, 10], bendF: 1, bendN: 1, feet: [3, 0, -3, 0], key: 0, nod: 0 });
function paint(st, f, p) {
  LOOK.armN.elbow = (L, q) => wheel(L, q, p.gear || 0); LOOK.armF.elbow = (L, q) => wheel(L, q, 1, BRASS_F);
  const c = figure(st, f, p, LOOK), { P } = st;
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), p.arcW || 5, [BRASS[2], BRASS[4], BRASS[5], BRASS[6]], { side: p.arcSide || -1 }));
  if (f.live && c.pTip) st.hit(c.pMid, c.pTip, 5);
  st.aim(c.pTip || add(c.N, [8, -6]));
  return st.done({});
}
// fallen on his face, the key stopped in his back; the snuffer beside him, a spring and two wheels let go
function heap(st, f, o) {
  laid(st, { ...o, dir: 1 }, LOOK); const { P } = st, k = o.k;
  st.part((L) => {
    tube(L, [P([-30, -1.4]), P([24, -1.4])], 1.8, BRASS, 4);
    wheel(L, P([-8 - k * 2, -3 - (o.up || 0) * 2]), k); wheel(L, P([-17 - k, -2]), k + 1, BRASS_F);
    const s = P([-24 - k, -1]); for (let i = 0; i < 5; i++) L.rect(R(s[0] - i * 2), R(s[1] - 1 - (i & 1) * 2 - (o.up || 0)), 2, 2, i & 1 ? BRASS[6] : BRASS[4]);   // the mainspring
  }, { sep: BRASS[0] });
  return st.done({});
}

const STRIDE = 2.5;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { p.key = j; p.gear = j >> 1; p.nod = j === 3 ? 1 : 0; p.near = [13, j & 1 ? 4 : 5]; p.pb = j & 1 ? 43 : 44; }
  else if (name === 'walk') { p.feet = walkFeet(j, STRIDE, 2, -2, 1.4); p.lean = j & 1 ? 0 : 3; p.key = j; p.gear = j; p.near = [13, 2]; p.pb = 39; p.far = [5 + (j & 1), 10]; }
  else if (name === 'thrust') {   // the pole tipped level, drawn back along his side (held), and driven out; he snaps back to attention
    p.pa = T([150, 100, 92, 92, 91, 91, 112, 180], j); p.pb = T([40, 30, 28, 28, 28, 28, 34, 45], j); p.pt = T([18, 26, 28, 28, 28, 28, 22, 16], j); p.near = T([[12, 4], [4, 6], [-6, 5], [-7, 5], [16, 4], [16, 4], [11, 5], [13, 5]], j);
    p.lean = T([0, -3, -6, -7, 8, 8, 2, 0], j); p.hip = [-1 + T([0, -1, -2, -2, 3, 3, 1, 0], j), -32]; p.feet = [3 + T([0, 0, 0, 0, 5, 5, 2, 0], j), 0, -3, 0]; p.key = j; p.gear = j;
    if (j === 4) { p.arc = [[6, -44], [22, -45], [38, -45], [52, -44]]; p.arcW = 4; }
  } else if (name === 'wind') {   // run down: the key slows and stops, he sags on the pole; then a tick, and he is up
    p.lean = T([2, 7, 12, 14, 0, 0], j); p.nod = T([0, 2, 4, 5, 0, 0], j); p.hip = [-1, T([-32, -31, -30, -30, -32, -32], j)]; p.key = T([1, 2, 2, 2, 3, 0], j); p.near = T([[13, 5], [13, 7], [12, 9], [12, 10], [13, 4], [13, 5]], j); p.pa = T([178, 174, 170, 169, 180, 180], j); p.pb = T([45, 42, 39, 38, 45, 45], j);
    p.far = T([[5, 10], [4, 13], [3, 16], [3, 17], [5, 9], [5, 10]], j); p.feet = [3, 0, -3 - T([0, 0, 1, 1, 0, 0], j), 0];
  } else if (name === 'ratchet') {   // wound too tight: the key spins, he shudders cocked back (held), and the pole goes out three times, a step each
    p.pa = T([120, 93, 92, 91, 92, 91, 92, 90, 80, 180], j); p.pb = T([36, 28, 28, 28, 28, 28, 28, 28, 30, 45], j); p.pt = T([20, 28, 28, 28, 28, 28, 28, 28, 26, 16], j);
    p.near = T([[4, 5], [-7, 6], [-8, 6], [15, 5], [-2, 5], [16, 3], [-2, 4], [17, 1], [14, 8], [13, 5]], j); p.lean = T([-2, -10, -11, 6, -2, 7, -2, 12, 16, 0], j);
    p.hip = [-1 + T([0, -3, -4, 2, 0, 2, 0, 3, 3, 0], j), -32 + T([0, 0, 0, 0, 0, 0, 0, 1, 1, 0], j)]; p.feet = [3 + T([0, 0, 0, 4, 2, 4, 2, 6, 5, 0], j), 0, -3, 0]; p.key = j * 3; p.gear = j;
    if (j === 3 || j === 5 || j === 7) { p.arc = [[8, -43], [24, -44], [40, -44], [54, -43]].map((q) => [q[0], q[1] - (j - 3)]); p.arcW = 4; }
  } else if (name === 'hurt') { p.hip = [-1 - T([1, 3, 1], j), -32]; p.lean = T([-5, -9, -3], j); p.key = j * 2 + 1; p.gear = j; p.near = T([[13, 3], [12, 2], [13, 4]], j); p.pa = T([184, 188, 182], j); p.pb = 42; p.nod = j === 1 ? 1 : 0; }
  else if (name === 'death') { const th = T([6, 26, 52, 78], j); p.hip = plankHip(th, 31.6, 2, 1); p.lean = th; p.flat = th > 50; p.feet = [2, 0, 1, 0]; p.key = 2; p.nod = 1; p.near = T([[13, 4], [13, 1], [13, -1], [13, 0]], j); p.pa = T([176, 150, 120, 96], j); p.pb = 30; p.far = T([[6, 8], [8, 4], [10, 2], [10, 4]], j); }
  else if (name === 'jump') { p.hip = [-1, T([-30, -34, -33], j)]; p.lean = T([4, 0, 2], j); p.feet = T([[3, 0, -3, 0], [3, 2, -3, 2], [4, 1, -3, 3]], j); p.pb = 38; p.key = j; }
  else if (name === 'land') { p.hip = [-1, T([-30, -32], j)]; p.lean = T([5, 0], j); p.pb = T([42, 45], j); p.key = j + 1; p.nod = j ? 0 : 1; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, [10, 4, 10, 4, 10, 4], key, { loop: true }),
      walk: clip(K, 'walk', 8, [4, 9, 4, 9, 4, 9, 4, 9], key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      thrust: clip(K, 'thrust', 8, [4, 4, 6, 6, 2, 8, 9, 7], key, { live: [4, 5] }),
      wind: clip(K, 'wind', 6, [6, 6, 6, 40, 3, 7], key, { ev: { 4: 'tick' } }),
      ratchet: clip(K, 'ratchet', 10, [3, 9, 9, 2, 4, 2, 4, 3, 8, 6], key, { live: [3, 5, 7] }),
      hurt: clip(K, 'hurt', 3, [3, 6, 6], key),
      death: clip(K, 'death', 8, [4, 4, 4, 4, 5, 6, 7, 17], (st, f) => (f.j < 4 ? key(st, f) : heap(st, f, { up: [3, 0, 1, 0][f.j - 4], k: Math.min(2, f.j - 4) }))),
    },
  };
}
