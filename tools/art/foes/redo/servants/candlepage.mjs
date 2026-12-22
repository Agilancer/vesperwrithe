// The Candle Page (the Household), remade from scratch on the Household's shared body (_body.mjs), small. A solemn
// boy who was told to hold the light and has held it ever since: a pudding-bowl of dark hair, a short wine tunic
// belted in gold, bone hose, wax run down both sleeves, and a three-branched brass candelabrum nearly as tall as he
// is, carried upright before him in both hands. Its three flames are live (the wicks go out as `fl`:
// src/foes/redo/candlepage.js). He stands straight and careful and watches the flames, not you.
import { clip, joint, sculpt, smear, add, dim, grid, Img, R, INK, PAL } from '../_kit.mjs';
import { tube, T, walkFeet, plankHip, figure, laid } from './_body.mjs';

const K = { w: 7, h: 44 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const WINE = G.mustard, BELT = G.wine, BONE = D.bone, SKIN = D.skin, HAIR = G.hide, BRASS = G.brass, SHOE = G.black, FIRE = G.ember, WAX = D.bone;
const WINE_F = dim(WINE, 1), BONE_F = dim(BONE, 2), SKIN_F = dim(SKIN, 2);

// his head (pivot: the foot of the collar): the bowl of hair cut straight across the brow, a grave eye. v: 1 cheeks blown
const HEADS = [0, 1].map((v) => grid(`
  ..kkkkkkk...
  .kHHHwwHHk..
  kHHhhwwhHHk.
  kHhhhwwhhhk.
  kHhhhhwwhhHk
  kHhSSSwwSSk.
  kHSSSEESSSk.
  .kdSSEESSnk.
${v ? `  .kdSrrrSSSk.
  .kddSrrSmmk.` : `  .kdSrrSSSk..
  .kddSSmmk...`}
  ..kddSSk....
  ..kwwwwk....`, { k: SHOE[0], H: HAIR[3], h: HAIR[1], S: SKIN[5], d: SKIN[3], E: SHOE[0], n: SKIN[4], r: G.rose[4], m: SKIN[1], w: BONE[5] }));

// the candelabrum: a stem on a foot, a drip pan, two arms and three candles. Returns its wicks (world)
function candelabrum(L, c, ang, flare) {
  const J = joint(c.P(c.TN), ang, 2), wicks = [];
  tube(L, [J.at(-12, 0), J.at(26, 0)], 2, BRASS, 4); sculpt(L, J.pts([[-14, -4], [-11, -1.4], [-11, 1.4], [-14, 4]]), BRASS, { bevel: 1, base: 0.7, contrast: 0.6 });
  for (const s of [-5, 8]) { const q = J.at(s, 0).map(R); L.rect(q[0] - 1, q[1] - 1, 4, 3, BRASS[6]); }
  tube(L, [J.at(24, -8), J.at(20, -7), J.at(18, 0), J.at(20, 7), J.at(24, 8)], 1.8, BRASS, 4);
  for (const [t, s] of [[-8, 24], [0, 26], [8, 24]]) {
    const a = J.at(s, t).map(R); L.rect(a[0] - 2, a[1] - 1, 5, 2, BRASS[5]);
    const b = J.at(s + 6, t), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; tube(L, [J.at(s + 1, t), b], 2.6, WAX, 4); L.rect(R(m[0]) - 2, R(m[1]), 1, 3, WAX[5]);
    wicks.push(c.W(J.at(s + 7, t)));
    if (flare) { const q = J.at(s + 7, t), k = flare; L.poly([add(q, [-2, 1]), add(q, [4 * k, -5 - k]), add(q, [10 * k, -3]), add(q, [15 * k + t * 0.2, 1]), add(q, [9 * k, 4]), add(q, [2, 3])], FIRE[4]); L.poly([add(q, [0, 1]), add(q, [4 * k, -2]), add(q, [9 * k, 0]), add(q, [4 * k, 2.4])], FIRE[5]); }
  }
  const h = J.at(0, 0).map(R); L.rect(h[0] - 1, h[1] - 2, 3, 4, SKIN[5]); L.rect(h[0] - 1, h[1] + 1, 3, 1, SKIN[3]);
  c.cHand = c.W(J.at(6, 0)); c.cTop = c.W(J.at(33, 0)); return wicks;
}
const wax = (L, J) => { for (const [s, t, h] of [[-4, -1, 3], [-7, 0.6, 2]]) { const q = J.at(s, t).map(R); L.rect(q[0], q[1], 2, h, WAX[4]); } sculpt(L, J.pts([[-1.4, -1.6], [1.4, -2], [2.8, -0.8], [2.8, 1], [1.4, 2], [-1.4, 1.6]]), SKIN, { bevel: 1, base: 0.74, contrast: 0.5 }); };
const LOOK = {
  torso: 14, sep: WINE[0], headSep: SHOE[0],
  armN: { coat: WINE, hand: wax, l1: 7.5, l2: 7.5, w: [3.2, 2.8, 2.6, 2.2] },
  armF: { coat: WINE_F, glove: SKIN_F, l1: 7.5, l2: 7.5, w: [3.2, 2.8, 2.6, 2.2] },
  legN: { ramp: BONE, shoe: SHOE, bend: -1, l: 9.6, w: [3.2, 2.6, 2.4, 2], crease: false, base: 0.62 },
  legF: { ramp: BONE_F, shoe: SHOE, bend: -1, l: 9.6, w: [3.2, 2.6, 2.4, 2] },
  // the tunic: short, full in the skirt, a gold belt and hem, a bone collar
  trunk(L, JT) {
    const m = sculpt(L, JT.pts([[-5.4, -4.6], [0, -3.8], [6, -3.8], [11, -4], [13.6, -3], [14.6, -0.6], [14, 2.6], [10, 3.8], [4, 3.6], [0, 3.8], [-5, 5]]), WINE, { bevel: 2.2, base: 0.64, contrast: 0.62 });
    const ln = (s0, t0, s1, t1, c) => { const a = JT.at(s0, t0).map(R), b = JT.at(s1, t1).map(R); L.line(a[0], a[1], b[0], b[1], c); };
    ln(0.6, -3.6, 0.6, 3.8, BELT[3]); ln(1.6, -3.6, 1.6, 3.8, BELT[1]); ln(-4.8, -4, -4.6, 4.4, BELT[2]); ln(-4, 0.6, -0.4, 0.2, WINE[1]);
  },
  head(L, N, c) { c.st.stamp(L, HEADS[c.p.blow ? 1 : 0], [5, 11], add(N, [c.p.nod || 0, 0])); },
  nearHand(L, J, c) { if (c.p.ca !== undefined) c.wicks = candelabrum(L, c, c.p.ca, c.p.flare); },
  coat: WINE, leg: BONE, shoe: SHOE, arm: WINE, glove: SKIN,
  laidFront(L, m, X, u) { const a = X(-9, -2).map(R), b = X(-9.6, -8 - u).map(R); L.line(a[0], a[1], b[0], b[1], BELT[3]); },
  laidHead(L, c) {
    sculpt(L, [add(c, [-4, -2]), add(c, [-2, -4]), add(c, [2.6, -3.8]), add(c, [4, -1]), add(c, [3.8, 3]), add(c, [-3, 3.4])], SKIN, { bevel: 1.6, base: 0.74, contrast: 0.5 });
    L.poly([add(c, [-5.4, -2]), add(c, [-2, -5]), add(c, [1, -4.4]), add(c, [-1, -1]), add(c, [-2.4, 4]), add(c, [-5, 3.6])], HAIR[2]); L.rect(R(c[0] - 4), R(c[1] - 3), 1, 4, HAIR[4]);
    L.rect(R(c[0] + 1), R(c[1] - 6), 2, 2, SKIN[5]); L.rect(R(c[0]), R(c[1] - 2), 2, 1, SHOE[0]);
  },
};

const base = () => ({ hip: [-1, -22], lean: 1, near: [12, 5], ca: 180, grip: [0, 7], bendN: 1, bendF: 1, feet: [3, 0, -3, 0] });
function paint(st, f, p) {
  const c = figure(st, f, p, LOOK), { P } = st;
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), p.arcW || 9, [FIRE[1], FIRE[3], FIRE[4], FIRE[5]], { side: p.arcSide || -1 }));
  if (f.live && c.cTop) { if (p.flare) st.hit(add(c.cTop, [2, -2]), add(c.cTop, [24, -2]), 12); else st.hit(c.cHand, c.cTop, 8); }
  st.aim(p.aim || c.cTop || add(c.N, [8, -6]));
  return st.done({ fl: p.out ? [] : c.wicks || [], keep: (col) => col === FIRE[4] || col === FIRE[5] });
}
function heap(st, f, o) {
  laid(st, { ...o, k: 0.8 }, LOOK); const { P } = st, u = o.up || 0;
  st.part((L) => {   // the candelabrum fallen across him, its candles out and rolled away
    const r = (o.roll || 0) * 3; tube(L, [P([-22 + r, -1.4]), P([-2 + r, -8 - u]), P([10 + r, -11 - u])], 2, BRASS, 4); tube(L, [P([6 + r, -16 - u]), P([11 + r, -10.4 - u]), P([16 + r, -6])], 1.8, BRASS, 4);
    for (const [x, y] of [[20 + r, -1.4], [30 + r * 2, -1.4]]) { tube(L, [P([x, y]), P([x + 6, y])], 2.6, WAX, 4); }
  }, { sep: BRASS[0] });
  return st.done({});
}

const STRIDE = 2;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { const b = T([0, 0, 1, 1, 0, 0], j); p.hip = [-1, -22 + b * 0.6]; p.near = [12, 5 - b * 0.4]; p.ca = T([180, 181, 182, 181, 180, 179], j); p.nod = j === 3 ? 1 : 0; }
  else if (name === 'walk') { const b = T([0, 1, 0, 0, 0, 1, 0, 0], j); p.hip = [-1, -22 + b * 0.5]; p.lean = 3; p.feet = walkFeet(j, STRIDE, 1, -1, 1); p.ca = 180 + T([0, 1, 2, 1, 0, -1, -2, -1], j); }
  else if (name === 'swing') {   // the candelabrum heaved back over his shoulder (held), and brought down in front of him, sparks flying
    p.ca = T([195, 222, 238, 240, 160, 96, 80, 150], j); p.near = T([[6, 0], [1, -6], [-2, -8], [-2, -8], [8, -8], [11, 2], [10, 6], [12, 5]], j); p.lean = T([0, -8, -12, -12, 6, 18, 18, 6], j);
    p.hip = [-1 + T([0, -1, -2, -2, 2, 3, 3, 1], j), -22 + T([0, 0, 0, 0, 0, 1, 1, 0], j)]; p.feet = [3 + T([0, 0, 0, 0, 3, 4, 4, 1], j), 0, -3, 0]; if (j === 4) { p.arc = [[-12, -54], [4, -60], [20, -52], [28, -38]]; }
  } else if (name === 'flick') {   // tipped back at arm's length (held), and snapped forward: one flame leaves its wick
    p.ca = T([188, 204, 214, 216, 138, 150, 180], j); p.near = T([[8, 2], [5, 0], [3, -2], [3, -2], [11, 0], [10, 2], [12, 5]], j); p.lean = T([0, -5, -9, -9, 10, 8, 2], j); p.hip = [-1 + T([0, -1, -1, -1, 2, 1, 0], j), -22];
  } else if (name === 'flare') {   // a great breath with his cheeks blown, the candelabrum held out between them (held); he blows, and all three flames go out at him in a sheet
    p.ca = T([176, 170, 166, 166, 150, 148, 160, 180], j); p.near = T([[10, 3], [11, 1], [11, 0], [11, 0], [12, 1], [12, 1], [11, 4], [12, 5]], j); p.lean = T([-2, -8, -12, -13, 12, 14, 6, 1], j); p.blow = j >= 2 && j <= 5 ? 1 : 0;
    p.hip = [-1 + T([0, -1, -2, -2, 1, 1, 0, 0], j), -22]; p.flare = T([0, 0, 0, 0, 1, 1.5, 0, 0], j); p.out = j >= 4 && j <= 6;
  } else if (name === 'hurt') { p.hip = [-1 - T([2, 3, 1], j), -22]; p.lean = T([-8, -14, -4], j); p.ca = T([190, 200, 186], j); p.near = T([[8, 2], [7, 0], [9, 3]], j); p.feet = [3 - T([1, 2, 1], j), 0, -3 - T([0, 2, 1], j), 0]; p.blow = 1; }
  else if (name === 'death') { p.hip = T([[-2, -21], [0, -13], [0, -11], [-3, -8]], j); p.lean = T([-8, 6, 22, -40], j); p.feet = T([[3, 0, -3, 0], [-7, 0, -9, 0], [-7, 0, -9, 0], [-7, 0, -10, 0]], j); p.near = T([[9, 2], [10, 4], [11, 7], [8, 2]], j); p.ca = T([188, 176, 140, 112], j); p.out = j >= 2; p.blow = 1; p.grip = j < 3 ? [0, 7] : null; if (j === 3) p.far = [-6, 6]; }
  else if (name === 'jump') { p.hip = [-1, T([-19, -25, -23], j)]; p.lean = T([6, -2, 2], j); p.feet = T([[3, 0, -3, 0], [2, 4, -2, 3], [4, 2, -3, 4]], j); }
  else if (name === 'land') { p.hip = [-1, T([-18, -20], j)]; p.lean = T([8, 3], j); p.feet = [4, 0, -4, 0]; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
// a thrown flame: a tongue with a bright heart, four shapes of it
function flameShot(v) {
  const im = new Img(9, 11), w = [0, 1, 0, -1][v];
  im.poly([[2, 10], [1, 6], [3 + w, 3], [4 + w, 0], [6 + w, 4], [8, 7], [6, 10]], FIRE[4]); im.poly([[3, 10], [3, 7], [4, 5], [6, 8], [5, 10]], FIRE[5]);
  im.outline(INK); return { img: im, ox: 4, oy: 6 };
}
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 9, key, { loop: true }),
      walk: clip(K, 'walk', 8, 4, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      swing: clip(K, 'swing', 8, [4, 4, 5, 5, 3, 5, 12, 8], key, { live: [4, 5], ev: { 5: 'sparks' } }),
      flick: clip(K, 'flick', 7, [4, 4, 4, 4, 3, 12, 6], key, { ev: { 4: 'flame' } }),
      flare: clip(K, 'flare', 8, [4, 5, 7, 7, 3, 6, 8, 6], key, { live: [4, 5] }),
      hurt: clip(K, 'hurt', 3, [3, 6, 6], key),
      death: clip(K, 'death', 8, [4, 4, 4, 4, 5, 6, 7, 17], (st, f) => (f.j < 4 ? key(st, f) : heap(st, f, { up: [3, 0, 1, 0][f.j - 4], roll: [0, 2, 3, 3][f.j - 4] }))),
    },
    shots: { flame: [0, 1, 2, 3].map(flameShot) },
  };
}
