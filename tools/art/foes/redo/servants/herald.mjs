// The Herald (the Household), remade from scratch on the Household's shared body (_body.mjs). A puffed-up court
// herald with nobody left to announce: a tabard quartered wine and bone over black sleeves and hose (its skirts, the
// plume of his flat cap and the square banner hung from his trumpet are cloth the game hangs on him:
// src/foes/redo/herald.js), a jowly face that blows out round and red on the blast, a long straight brass trumpet.
// He stands chest out, leaning back on his heels, the trumpet grounded on his hip and a fist on the other.
import { clip, joint, sculpt, smear, add, dim, grid, Img, R, INK, PAL } from '../_kit.mjs';
import { tube, T, walkFeet, plankHip, figure, laid } from './_body.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D } = PAL;
const WINE = G.wine, BONE = D.bone, BLACK = G.tails, SKIN = D.skin, BRASS = G.brass, LINEN = G.linen, HAIR = G.hide, RED = G.motley, SHOE = G.black;
const GOLD = G.mustard, CRIM = G.motley, BLACK_F = dim(BLACK, 1), LINEN_F = dim(LINEN, 2), BONE_F = dim(BONE, 2);

// his head (pivot: the foot of the ruffle): a broad flat cap pulled forward, heavy brow, a big nose, jowls.
// v: 1 blowing: the cheek out round and red, the lips on the mouthpiece
const HEADS = [0, 1].map((v) => grid(`
  ..kkkkkkkkk...
  .kCCCCCCCCCkk.
  kCCcCCCCCCCCCk
  kccCCCCCCCCCCk
  .kkgggggggkkk.
  ..khSSSSSSk...
  ..khSSbbbbk...
  ..khSSEESSSk..
  ..kdSSSSSnnnk.
${v ? `  ..kdSrrrrSSSk.
  ..kdSrrrrSSmmk
  ..kddSrrSSSk..` : `  ..kdSrrSSSSk..
  ..kdSSSmmmk...
  ..kddSSSSSk...`}
  ...kddSSSk....
  ..kwwwwwwk....
  .kWWwWWwWWk...`, { k: SHOE[0], C: WINE[3], c: WINE[1], g: BRASS[4], h: HAIR[2], S: SKIN[4], d: SKIN[2], b: SKIN[1], E: SHOE[0], n: SKIN[5], r: RED[4], m: SKIN[1], w: LINEN[2], W: LINEN[4] }));

// the trumpet: a long straight tube, a mouthpiece, two bosses, a flared bell
function trumpet(L, c, ang) {
  const J = joint(c.P(c.TN), ang, 2);
  tube(L, [J.at(-7, 0), J.at(22, 0)], 2, BRASS, 4); for (const s of [3, 13]) { const q = J.at(s, 0).map(R); L.rect(q[0] - 1, q[1] - 1, 3, 3, BRASS[6]); }
  sculpt(L, J.pts([[21, -1.2], [26, -3], [29, -5.4], [29, 5.4], [26, 3], [21, 1.2]]), BRASS, { bevel: 1.4, base: 0.72, contrast: 0.6 });
  { const a = J.at(29, -5).map(R), b = J.at(29, 5).map(R); L.line(a[0], a[1], b[0], b[1], BRASS[6]); }
  const h = J.at(0, 0).map(R); L.rect(h[0] - 1, h[1] - 1, 3, 3, LINEN[4]); L.rect(h[0] - 1, h[1] + 1, 3, 1, LINEN[2]);
  c.tHand = c.W(J.at(4, 0)); c.tBell = c.W(J.at(30, 0));
  // its banner: a square of the same quarters hung from the tube, plumb whatever the trumpet does
  if (!c.p.noBan) { const a = J.at(8, 0), b = J.at(20, 0), x0 = R(Math.min(a[0], b[0])), y0 = R(Math.max(a[1], b[1])) + 1; for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) { const g = (x < 6) === (y < 6), Rp = g ? CRIM : GOLD; L.px(x0 + x, y0 + y, y === 11 ? Rp[1] : x === 0 ? Rp[4] : Rp[3]); } L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), BRASS[5]); }
}
// crimson and gold in quarters about (s0, 0.4) of the trunk's frame, a dark hem and a lit edge to the light
const quarter = (q, s0) => { const g = (q[0] > s0) === (q[1] > 0.4), Rp = g ? CRIM : GOLD; return q[0] < -7.8 ? Rp[1] : q[1] < -5.6 ? Rp[4] : q[1] > 6.4 ? Rp[2] : Rp[3]; };
const LOOK = {
  torso: 19, sep: WINE[0], headSep: SHOE[0],
  armN: { coat: BLACK, cap: BLACK, cuff: LINEN, glove: LINEN, l1: 10, l2: 10, w: [4.6, 3.6, 3, 2.6] },
  armF: { coat: BLACK_F, cuff: LINEN_F, glove: LINEN_F, l1: 10, l2: 10, w: [4.6, 3.6, 3, 2.6] },
  legN: { ramp: BLACK, shoe: WINE, bend: -1, l: 13.5, crease: false, base: 0.56 },
  legF: { ramp: BLACK_F, shoe: WINE, bend: -1, l: 13.5 },
  // the tabard: a great chest, quartered wine and bone, a gold edge, a belt
  trunk(L, JT) {
    const m = sculpt(L, JT.pts([[-1.4, -4], [6, -4.6], [13, -5.2], [17.6, -4.4], [19.6, -1], [19, 3.6], [15, 6], [8, 5.8], [1, 4.4], [-1.4, 1]]), WINE, { bevel: 2.6, base: 0.64, contrast: 0.62 });
    L.poly(JT.pts([[9, -6], [20, -6], [20, 7], [9, 7]]), (x, y) => (m.a(x, y) ? quarter(JT.st(x, y), 99) : 0));
    const ln = (s0, t0, s1, t1, c) => { const a = JT.at(s0, t0).map(R), b = JT.at(s1, t1).map(R); L.line(a[0], a[1], b[0], b[1], c); };
    ln(0.6, -3.8, 0.6, 4.4, BRASS[4]); ln(1.6, -3.8, 1.6, 4.4, BRASS[2]);
  },
  head(L, N, c) { c.st.stamp(L, HEADS[c.p.blow ? 1 : 0], [6, 14], add(N, [c.p.nod || 0, 0])); },
  nearHand(L, J, c) { if (c.p.ta !== undefined) trumpet(L, c, c.p.ta); },
  // the tabard's skirt: a stiff square cloth from the belt to the thigh, below his arms, quartered crimson and gold
  front(c) { if (c.p.noSkirt) return; c.st.part((L) => { const JT = c.JT; L.poly(JT.pts([[9, -7], [9, 7.6], [-9, 8], [-9, -7.4]]), (x, y) => quarter(JT.st(x, y), 0)); }, { sep: CRIM[0] }); },
  coat: WINE, leg: BLACK, shoe: WINE, arm: BLACK, glove: LINEN,
  laidFront(L, m, X, u) { const c = X(-17, 0)[0]; L.poly([X(-7, -12 - u), X(-29, -12 - u), X(-29, 0), X(-7, 0)], (x, y) => (m.a(x, y) ? ((x < c) ? GOLD[3] : CRIM[3]) : 0)); },
  laidHead(L, c) {
    sculpt(L, [add(c, [-4.6, -2]), add(c, [-2, -4.6]), add(c, [3, -4.4]), add(c, [4.6, -1]), add(c, [4.4, 3.6]), add(c, [-3.6, 4])], SKIN, { bevel: 1.8, base: 0.7, contrast: 0.5 });
    L.poly([add(c, [-7, -3]), add(c, [-3, -6]), add(c, [-1.6, -4]), add(c, [-3, 5]), add(c, [-7.4, 4])], WINE[3]); L.rect(R(c[0] - 6), R(c[1] - 2), 2, 4, WINE[1]);
    L.rect(R(c[0] + 1), R(c[1] - 7), 3, 3, SKIN[5]); L.rect(R(c[0]), R(c[1] - 2), 2, 1, SKIN[1]); L.rect(R(c[0] + 3), R(c[1] + 1), 1, 2, SKIN[1]);
  },
};

const base = () => ({ hip: [-1, -29], lean: -7, near: [14, 4], ta: 172, far: [-6, 5], bendF: 1, bendN: 1, feet: [5, 0, -4, 0] });
function paint(st, f, p) {
  const c = figure(st, f, p, LOOK), { P } = st;
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), p.arcW || 8, [BRASS[2], BRASS[4], BRASS[5], BRASS[6]], { side: p.arcSide || -1 }));
  if (f.live && c.tBell) st.hit(c.tHand, c.tBell, 7);
  st.aim(c.tBell || add(c.N, [8, -6]));
  return st.done({ anch: { plume: add(c.N, [-3 + (p.nod || 0), -13]) } });
}
function heap(st, f, o) {
  // (under him: he went down over it)
  const { P } = st, u = o.up || 0;
  st.part((L) => { tube(L, [P([6, -1.6]), P([44, -3])], 2, BRASS, 4); sculpt(L, [[43, -1], [48, -0.4], [50, -9], [45, -5.4]].map(P), BRASS, { bevel: 1.4, base: 0.72, contrast: 0.6 }); }, { sep: BRASS[0] });
  laid(st, { ...o, dir: 1 }, LOOK);
  return st.done({ anch: { plume: [40, -2] } });
}

const STRIDE = 2.25;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { const b = T([0, 0, 1, 1, 0, 0], j); p.hip = [-1, -29 + b]; p.lean = -7 - b; p.near = [14, 4 - b]; p.nod = j === 4 ? 1 : 0; }
  else if (name === 'walk') { const b = T([0, 1, 0, 0, 0, 1, 0, 0], j); p.hip = [-1, -29 + b * 0.6]; p.lean = -9; p.feet = walkFeet(j, STRIDE, 2, -2, 1.8); p.near = [14, 4 + b]; p.far = [-6 + T([1, 2, 1, 0, -1, -2, -1, 0], j), 5]; }
  else if (name === 'blast') {   // the trumpet swung up, a great breath taken leaning back (held), and blown level with his whole chest
    p.ta = T([150, 128, 122, 120, 92, 91, 92, 140], j); p.near = T([[11, 2], [13, -5], [12, -8], [12, -8], [13, -7], [13, -7], [13, -7], [11, 2]], j); p.lean = T([-8, -12, -16, -17, 6, 7, 6, -4], j);
    p.hip = [-1 + T([0, -1, -2, -2, 2, 2, 2, 0], j), -29 + T([0, 0, -1, -1, 1, 1, 1, 0], j)]; p.blow = j >= 2 && j <= 6 ? 1 : 0; p.far = T([[-4, 9], [-6, 6], [-8, 2], [-8, 2], [-6, 8], [-6, 8], [-6, 8], [-4, 9]], j); p.feet = [5 + T([0, 0, 0, 0, 2, 2, 2, 0], j), 0, -4, 0];
  } else if (name === 'clout') {   // the trumpet gripped like a club and drawn back over his shoulder (held), and swung flat across
    p.ta = T([190, 222, 236, 238, 150, 84, 60, 168], j); p.near = T([[6, 0], [-1, -9], [-4, -11], [-4, -11], [10, -9], [15, 1], [13, 7], [13, 9]], j); p.lean = T([-8, -12, -14, -14, 4, 14, 14, -4], j);
    p.hip = [-1 + T([0, -1, -2, -2, 2, 4, 4, 1], j), -29 + T([0, 0, 0, 0, 0, 1, 1, 0], j)]; p.feet = [5 + T([0, 0, 0, 0, 3, 5, 5, 1], j), 0, -4, 0]; p.blow = j >= 2 && j <= 5 ? 1 : 0;
    if (j === 4) { p.arc = [[-14, -72], [6, -78], [24, -68], [32, -52]]; p.arcW = 9; }
  } else if (name === 'hurt') { p.hip = [-1 - T([2, 4, 2], j), -29]; p.lean = T([-14, -20, -10], j); p.near = T([[9, 5], [8, 2], [9, 7]], j); p.ta = T([180, 196, 174], j); p.far = T([[-7, 4], [-9, 0], [-5, 7]], j); p.feet = [5 - T([1, 3, 1], j), 0, -4 - T([0, 2, 1], j), 0]; p.blow = 1; }
  else if (name === 'death') { p.hip = T([[-2, -28], [1, -23], [4, -16], [7, -10]], j); p.lean = T([-10, 26, 58, 84], j); p.feet = [3, 0, -5, 0]; p.near = T([[13, 2], [12, 8], [10, 10], [8, 9]], j); p.ta = T([176, 140, 110, 94], j); p.far = T([[-8, 0], [2, 8], [6, 10], [8, 8]], j); p.blow = 1; p.noSkirt = j >= 2; }   // he folds forward over his trumpet
  else if (name === 'jump') { p.hip = [-1, T([-25, -32, -30], j)]; p.lean = T([6, -8, -2], j); p.feet = T([[5, 0, -4, 0], [3, 5, -3, 3], [6, 2, -4, 6]], j); }
  else if (name === 'land') { p.hip = [-1, T([-24, -27], j)]; p.lean = T([8, -2], j); p.feet = [6, 0, -5, 0]; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
// the blast: three bars of noise, swelling as it goes
function blastShot(v) {
  const im = new Img(22, 46), cy = 23;
  for (let k = 0; k < 3; k++) { const x0 = 2 + k * 6, h = 8 + k * 5 + v * 3, c = [BONE[5], BRASS[6], BRASS[5]][(k + v) % 3]; for (let y = -h; y <= h; y++) { const x = x0 + Math.round(4 * (1 - (y * y) / (h * h))); im.rect(x, cy + y, 2, 1, c); } }
  im.outline(INK); return { img: im, ox: 11, oy: cy };
}
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 9, key, { loop: true }),
      walk: clip(K, 'walk', 8, 6, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      blast: clip(K, 'blast', 8, [4, 4, 8, 8, 4, 14, 14, 10], key, { ev: { 4: 'blast' } }),
      clout: clip(K, 'clout', 8, [4, 5, 7, 7, 3, 4, 8, 6], key, { live: [4, 5] }),
      hurt: clip(K, 'hurt', 3, [3, 6, 6], key),
      death: clip(K, 'death', 8, [4, 4, 4, 4, 5, 6, 7, 17], (st, f) => (f.j < 4 ? key(st, f) : heap(st, f, { up: [3, 0, 1, 0][f.j - 4] }))),
    },
    shots: { blast: [0, 1, 2, 3].map(blastShot) },
  };
}
