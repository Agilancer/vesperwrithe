// The Seamstress (the Household), remade from scratch on the Household's shared body (_body.mjs). A gaunt needlewoman
// bent by a lifetime over other people's hems: a high-necked dress of faded wine to the floor, grey hair screwed into
// a bun, gold spectacles on the end of a sharp nose, a pincushion strapped to her wrist, a chatelaine at her waist
// and a measuring tape round her neck (both cloth the game hangs on her: src/foes/redo/seamstress.js), and tailor's
// shears as long as her forearm. She stands hunched and peering, the shears held low and a little open.
import { clip, joint, sculpt, smear, add, dim, grid, Img, R, INK, PAL } from '../_kit.mjs';
import { tube, T, walkFeet, plankHip, figure, laid } from './_body.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D } = PAL;
const DRESS = G.moss, SKIN = D.porcelain, HAIR = G.steel, STEEL = G.steel, BRASS = G.brass, ROSE = G.rose, SHOE = G.black, LINEN = G.linen, MUST = G.mustard;
const DRESS_F = dim(DRESS, 2), SKIN_F = dim(SKIN, 2);

const HEAD = grid(`
  kkk...kkkkkk...
  kHHkkkHHHHHHk..
  kHhhkHhhhhhhHk.
  kHhkhhhhhhhhhk.
  .kkhhhhhSSSSSk.
  ..khhhSSSSSSSk.
  ..khhSSbbbbbbk.
  ..khSSkSkSkSSk.
  ..khSSkSkSkSSSk
  ..kdSSSSSSSSnnk
  ..kdSdSSSSSSk..
  ..kdSSSSmmPPPPk
  ..kddSSSSSSk...
  ...kddSSSSk....
  ..kcccccck.....
  ..kCCCCCCk.....`, { k: SHOE[0], H: HAIR[5], h: HAIR[3], S: SKIN[4], d: SKIN[2], b: SKIN[1], P: STEEL[6], n: SKIN[5], m: SKIN[1], c: DRESS[4], C: DRESS[3] });

// the shears: two long blades on a pivot, open by `open` (radians), two brass bows behind her hand
function shears(L, c, ang, open) {
  for (const s of [-1, 1]) {
    const J = joint(c.P(c.TN), ang + (s * open * 90) / Math.PI, 1);
    const m = sculpt(L, J.pts([[1, -1.2 * s], [15, -0.4 * s], [17, 0.4 * s], [1, 1.4 * s]].sort(() => 0)), s < 0 ? STEEL : dim(STEEL, 1), { bevel: 1, base: 0.8, contrast: 0.6 });
    for (let q = 4; q <= 13; q++) { const z = J.at(q, -0.4).map(R); if (s < 0 && m.a(z[0], z[1])) L.px(z[0], z[1], STEEL[6]); }
    const b = J.at(-4, s * 2.4).map(R); L.rect(b[0] - 1, b[1] - 1, 4, 4, BRASS[s < 0 ? 5 : 3]); L.rect(b[0], b[1], 2, 2, SHOE[0]);
    if (s < 0) { c.sHand = c.W(J.at(2, 0)); c.sTip = c.W(J.at(17, 0)); }
  }
  const h = c.P(c.TN).map(R); L.rect(h[0] - 1, h[1] - 1, 3, 3, BRASS[6]);
}
const LOOK = {
  torso: 18, sep: DRESS[0], headSep: SHOE[0],
  armN: { coat: DRESS, cuff: LINEN, glove: SKIN, l1: 10, l2: 10, w: [3.4, 2.8, 2.6, 2.2] },
  armF: { coat: DRESS_F, cuff: dim(LINEN, 2), glove: SKIN_F, l1: 10, l2: 10, w: [3.4, 2.8, 2.6, 2.2] },
  legN: { ramp: DRESS, shoe: SHOE, bend: -1, l: 13, crease: false },
  legF: { ramp: DRESS_F, shoe: SHOE, bend: -1, l: 13 },
  farHand(L, J, c) { sculpt(L, J.pts([[-6.4, -3.4], [-2.4, -3.8], [-1.6, -1], [-7, -1]]), ROSE, { bevel: 1.2, base: 0.7, contrast: 0.6 }); for (const s of [-5.4, -3.2]) { const q = J.at(s, -4.6).map(R); L.rect(q[0], q[1], 1, 2, STEEL[6]); } if (c.p.pins) for (let k = 0; k < 3; k++) { const a = J.at(2, (k - 1) * 1.4), b = J.at(9, (k - 1) * 3.4); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), STEEL[6]); } if (c.p.spool) { const q = J.at(3, 0).map(R); L.rect(q[0] - 2, q[1] - 2, 5, 5, MUST[4]); L.rect(q[0] - 2, q[1] - 2, 5, 1, MUST[2]); L.rect(q[0] - 2, q[1] + 2, 5, 1, MUST[2]); } },
  // the bodice, narrow and buttoned to the chin, and the skirt to the floor in three long folds
  trunk(L, JT, c) {
    const { P, p } = c, x0 = Math.min(p.feet[0], p.feet[2]) - 5, x1 = Math.max(p.feet[0], p.feet[2]) + 4, wB = c.wT(1.6, -4), wF = c.wT(1.6, 4);
    const m = sculpt(L, [P(wB), P([(wB[0] + x0) / 2 - 2, (wB[1] - 1) / 2]), P([x0, -1]), P([x1, -1]), P([(wF[0] + x1) / 2 + 1, (wF[1] - 1) / 2]), P(wF)], DRESS, { bevel: 3, base: 0.5, contrast: 0.66 });
    for (const [u, w] of [[0.24, 2.4], [0.52, 3], [0.78, 2]]) { const a = P([wB[0] + (wF[0] - wB[0]) * u, wB[1]]), b = P([x0 + (x1 - x0) * u, -1]), t = [a[0] + (b[0] - a[0]) * 0.16, a[1] + (b[1] - a[1]) * 0.16]; L.poly([t, [b[0] - 0.4, b[1]], [b[0] + w, b[1]], [(t[0] + b[0] + w) / 2, (t[1] + b[1]) / 2]], (x, y) => (m.a(x, y) ? DRESS[0] : 0)); const a1 = [R(a[0] + (b[0] - a[0]) * 0.34) - 1, R(a[1] + (b[1] - a[1]) * 0.34)], b1 = [R(b[0]) - 1, R(b[1]) - 1]; if (m.a(a1[0], a1[1]) && m.a(b1[0], b1[1])) L.line(a1[0], a1[1], b1[0], b1[1], DRESS[u < 0.3 ? 4 : 3]); }
    const n = sculpt(L, JT.pts([[0, -4], [6, -4], [12, -4.4], [16.4, -3.6], [18.4, -1], [18, 2.4], [14, 3.8], [6, 3.6], [0, 4]]), DRESS, { bevel: 2.2, base: 0.6, contrast: 0.64 });
    for (const s of [4, 8, 12]) { const q = JT.at(s, 2.6).map(R); if (n.a(q[0], q[1])) L.rect(q[0], q[1], 1, 2, BRASS[5]); }
    const a = JT.at(1, -4).map(R), b = JT.at(1, 4).map(R); L.line(a[0], a[1], b[0], b[1], BRASS[3]);
  },
  head(L, N, c) { c.st.stamp(L, HEAD, [6, 15], add(N, [2 + (c.p.nod || 0), 1])); },
  nearHand(L, J, c) { if (c.p.sa !== undefined) shears(L, c, c.p.sa, c.p.so || 0); },
  coat: DRESS, leg: DRESS, shoe: SHOE, arm: DRESS, glove: SKIN,
  laidFront(L, m, X, u) { const a = X(-8, -3).map(R), b = X(-27, -3.4).map(R); L.line(a[0], a[1], b[0], b[1], DRESS[1]); },
  laidHead(L, c) {
    sculpt(L, [add(c, [-4.6, -2]), add(c, [-2, -4.6]), add(c, [3, -4.4]), add(c, [4.6, -1]), add(c, [4.4, 3.6]), add(c, [-3.6, 4])], SKIN, { bevel: 1.8, base: 0.72, contrast: 0.5 });
    L.poly([add(c, [-8, -1]), add(c, [-3, -5.4]), add(c, [-1.6, -4]), add(c, [-3, 5]), add(c, [-8, 3])], HAIR[4]); L.rect(R(c[0] - 7), R(c[1] - 1), 2, 3, HAIR[5]);
    L.rect(R(c[0] + 1), R(c[1] - 7), 2, 3, SKIN[5]); L.rect(R(c[0] - 1), R(c[1] - 3), 3, 1, SHOE[0]); L.rect(R(c[0] + 3), R(c[1] + 1), 1, 2, SKIN[1]);
  },
};

const base = () => ({ hip: [-2, -27], lean: 20, near: [9, 9], sa: 96, so: 0.3, far: [3, 10], bendF: 1, bendN: 1, feet: [4, 0, -4, 0] });
function paint(st, f, p) {
  const c = figure(st, f, p, LOOK), { P } = st;
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), p.arcW || 6, [STEEL[2], STEEL[4], STEEL[5], STEEL[6]], { side: p.arcSide || -1 }));
  if (f.live && c.sTip) st.hit(c.sHand, add(c.sTip, [3, 0]), 6);
  st.aim(p.aim || c.sTip || add(c.N, [8, -6]));
  return st.done({ anch: { tape: add(c.N, [1, -1]), chat: c.wT(1, 4.2) } });
}
function heap(st, f, o) {
  laid(st, o, LOOK); const { P } = st, u = o.up || 0;
  st.part((L) => { const q = P([-26, -9 - u]); L.poly([q, add(q, [16, -5]), add(q, [17, -3.6]), add(q, [1, 1.6])], STEEL[5]); L.poly([q, add(q, [15, 2]), add(q, [15.4, 3.6]), add(q, [0, 1.6])], STEEL[3]); L.rect(R(q[0]) - 4, R(q[1]) - 2, 4, 4, BRASS[5]); L.rect(R(q[0]) - 3, R(q[1]) - 1, 2, 2, SHOE[0]); }, { sep: STEEL[0] });   // the shears open across her
  return st.done({ anch: { tape: [-30, -2], chat: [-12, -2] } });
}

const STRIDE = 2;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { const b = T([0, 0, 1, 1, 0, 0], j); p.hip = [-2, -27 + b]; p.so = T([0.3, 0.42, 0.5, 0.3, 0.06, 0.2], j); p.nod = j === 2 || j === 3 ? 1 : 0; }
  else if (name === 'walk') { const b = T([0, 1, 0, 0, 0, 1, 0, 0], j); p.hip = [-2, -27 + b * 0.6]; p.lean = 23; p.feet = walkFeet(j, STRIDE, 1, -1, 1); p.near = [9, 9 + b]; p.so = 0.2; }
  else if (name === 'snip') {   // the shears lifted and opened as wide as they go (held), a step, and shut on him
    p.sa = T([110, 124, 128, 128, 100, 92, 88, 96], j); p.so = T([0.5, 0.9, 1.2, 1.25, 0.9, 0, 0, 0.2], j); p.near = T([[8, 5], [5, 0], [3, -3], [3, -3], [13, -1], [16, 0], [14, 4], [9, 9]], j);
    p.lean = T([18, 12, 8, 8, 26, 30, 28, 20], j); p.hip = [-2 + T([0, -1, -2, -2, 2, 3, 2, 0], j), -27]; p.feet = [4 + T([0, 0, 0, 0, 3, 4, 3, 0], j), 0, -4, 0];
  } else if (name === 'pins') {   // three pins pinched off the cushion, drawn back by her ear (held), and flicked
    p.far = T([[5, 6], [8, 1], [-2, -10], [-3, -11], [14, -4], [12, 2], [6, 8], [3, 10]], j); p.bendF = j >= 4 && j <= 5 ? -1 : 1; p.pins = j >= 1 && j <= 3 ? 1 : 0; p.so = 0.1; p.near = T([[9, 9], [8, 6], [10, 4], [10, 4], [5, 10], [6, 10], [8, 9], [9, 9]], j);
    p.lean = T([20, 14, 8, 6, 28, 26, 22, 20], j); p.hip = [-2 + T([0, -1, -2, -2, 2, 2, 1, 0], j), -27]; if (j === 4) { p.arc = [[-8, -52], [4, -56], [14, -52], [20, -46]]; p.arcW = 4; p.aim = [18, -45]; }
  } else if (name === 'bobbin') {   // down on one knee, a spool of thread shown in her fingers (held), and bowled along the floor
    p.hip = T([[-2, -24], [-2, -19], [-3, -16], [-3, -16], [1, -16], [2, -17], [0, -21], [-2, -27]], j); p.lean = T([24, 30, 30, 28, 44, 46, 34, 20], j); p.far = T([[5, 8], [-2, 6], [-8, 2], [-9, 1], [14, 11], [15, 12], [8, 10], [3, 10]], j); p.bendF = j >= 4 && j <= 5 ? -1 : 1; p.spool = j >= 1 && j <= 3 ? 1 : 0;
    p.near = T([[9, 9], [8, 10], [8, 11], [8, 11], [5, 11], [5, 11], [8, 10], [9, 9]], j); p.so = 0.1; p.feet = [5, 0, -5, 0]; if (j === 4) p.aim = [16, -5];
  } else if (name === 'hurt') { p.hip = [-2 - T([2, 4, 2], j), -27]; p.lean = T([8, -4, 12], j); p.near = T([[8, 4], [6, 0], [9, 7]], j); p.so = T([0.8, 1.1, 0.5], j); p.far = T([[-2, 4], [-5, 0], [1, 8]], j); p.feet = [4 - T([1, 3, 1], j), 0, -4 - T([0, 2, 1], j), 0]; }
  else if (name === 'death') { const th = T([4, 22, 46, 72], j); p.hip = plankHip(th, 28); p.lean = T([8, -14, -42, -70], j); p.flat = th > 50; p.feet = [-2, 0, -3, 0]; p.near = T([[8, 2], [9, -6], [9, -10], [8, -8]], j); p.sa = T([120, 160, 190, 200], j); p.so = T([0.6, 1, 1.2, 1.2], j); p.far = T([[-2, 2], [0, -8], [4, -11], [6, -10]], j); p.bendF = j > 1 ? -1 : 1; }
  else if (name === 'jump') { p.hip = [-2, T([-23, -30, -28], j)]; p.lean = T([28, 14, 18], j); p.feet = T([[4, 0, -4, 0], [2, 4, -2, 3], [5, 2, -3, 5]], j); }
  else if (name === 'land') { p.hip = [-2, T([-22, -25], j)]; p.lean = T([30, 22], j); p.feet = [5, 0, -5, 0]; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
// a pin, drawn as it lies at each of sixteen angles: a steel shank and a pearl head
function pinShot(i) {
  const im = new Img(15, 15), a = (i / 16) * Math.PI * 2, u = [Math.cos(a), Math.sin(a)], at = (s) => [Math.floor(7.5 + u[0] * s), Math.floor(7.5 + u[1] * s)];
  im.line(...at(-4), ...at(5), STEEL[5]); im.line(...at(2), ...at(5), STEEL[6]); const h = at(-5); im.rect(h[0] - 1, h[1] - 1, 3, 3, LINEN[4]); im.px(h[0], h[1], ROSE[4]);
  im.outline(INK); return { img: im, ox: 7, oy: 7 };
}
// the spool, rolling: thread wound on a wooden bobbin, its end trailing
function spoolShot(v) {
  const im = new Img(11, 9); im.rect(2, 1, 7, 7, MUST[4]); im.rect(2, 1, 7, 1, G.hide[3]); im.rect(2, 7, 7, 1, G.hide[3]); for (let k = 0; k < 3; k++) im.rect(2 + ((v + k * 2) % 6), 2, 1, 5, MUST[2]); im.rect(3, 2, 2, 1, MUST[5]);
  im.outline(INK); return { img: im, ox: 5, oy: 4 };
}
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 9, key, { loop: true }),
      walk: clip(K, 'walk', 8, 6, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      snip: clip(K, 'snip', 8, [4, 4, 5, 5, 2, 3, 12, 8], key, { live: [4, 5], ev: { 5: 'snip' } }),
      pins: clip(K, 'pins', 8, [4, 4, 5, 5, 3, 8, 6, 6], key, { ev: { 4: 'pins' } }),
      bobbin: clip(K, 'bobbin', 8, [4, 5, 8, 8, 3, 8, 7, 6], key, { ev: { 4: 'bobbin' } }),
      hurt: clip(K, 'hurt', 3, [3, 6, 6], key),
      death: clip(K, 'death', 8, [4, 4, 4, 4, 5, 6, 7, 17], (st, f) => (f.j < 4 ? key(st, f) : heap(st, f, { up: [3, 0, 1, 0][f.j - 4] }))),
    },
    shots: { pin: Array.from({ length: 16 }, (_, i) => pinShot(i)), spool: [0, 1, 2, 3].map(spoolShot) },
  };
}
