// The Valet (the Household), remade from scratch on the Household's shared body (_body.mjs). A sleek young manservant
// caught between two tasks a century ago: in his shirtsleeves, wine garters on the sleeves, a wine waistcoat with a
// tarnished gold pinstripe and a black satin back, an oiled quiff, a high collar. His master's cut-throat razor is
// open in his leading hand and his master's coat is folded over the other arm, held out behind him (the coat is cloth
// the game hangs on him: src/foes/redo/valet.js). He stands like a fencer: side on, knees bent, the blade out.
import { clip, joint, sculpt, smear, add, dim, grid, R, PAL } from '../_kit.mjs';
import { tube, T, walkFeet, plankHip, figure, laid } from './_body.mjs';

const K = { w: 8, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: D } = PAL;
const LINEN = G.linen, WINE = G.wine, BLACK = G.black, TROU = G.tails, SKIN = D.skin, HAIR = G.black, STEEL = G.steel, BRASS = G.brass, BONE = D.bone, COAT = G.tails;
const LINEN_F = dim(LINEN, 2), TROU_F = dim(TROU, 1), SKIN_F = dim(SKIN, 2);

// his head (pivot: the foot of the collar): a quiff oiled up off the brow, a narrow eye, a straight nose, a mouth
// that has learned to say nothing, the high collar and a wine stock. v: 1 the eye narrowed
const HEADS = [0, 1].map((v) => grid(`
  ....kkkkkk..
  ..kkHHHHHHkk
  .kHhhhhhHHHk
  .khhhhhSSShk
  .khhhSSbbbk.
  .khhdSSESSSk
  ..khdSSSSSSk
  ..kdSdSSSnk.
  ..kdSdSmmk..
  ..kddSSSSk..
  ...kddSSk...
  ..kwwddkc...
  ..kWWWwcc...`, { k: HAIR[0], H: HAIR[4], h: HAIR[2], S: SKIN[5], d: SKIN[3], b: SKIN[1], E: v ? SKIN[2] : HAIR[0], n: SKIN[4], m: SKIN[1], w: LINEN[3], W: LINEN[4], c: WINE[3] }));

function razor(L, c, ang) {
  const J = joint(c.P(c.TN), ang, 2);
  L.poly(J.pts([[2, 0.4], [-5.6, 4], [-4.6, 6], [3.4, 2.4]]), BLACK[2]); { const a = J.at(-4.6, 4.4).map(R), b = J.at(1.6, 1.6).map(R); L.line(a[0], a[1], b[0], b[1], BLACK[4]); }   // the handle, folded back
  L.poly(J.pts([[1.6, -3], [14, -3], [14, 1], [1.6, 1]]), (x, y) => { const t = J.st(x, y)[1]; return t > -0.2 ? STEEL[6] : t < -2 ? STEEL[3] : STEEL[5]; });   // the blade: squared, its edge bright
  { const q = J.at(13.4, -2.6).map(R); L.rect(q[0], q[1], 1, 2, STEEL[2]); }
  const h = J.at(0, 0).map(R); L.rect(h[0] - 1, h[1] - 1, 3, 3, SKIN[5]); L.rect(h[0] - 1, h[1] + 1, 3, 1, SKIN[3]);
  c.rHand = c.W(J.at(1, 0)); c.rTip = c.W(J.at(14, -1));
}
const LOOK = {
  torso: 19, sep: BLACK[0], headSep: HAIR[0],
  armN: { coat: LINEN, cuff: LINEN, glove: SKIN, garter: WINE[3], l1: 10, l2: 10, w: [4, 3.4, 3.2, 2.6] },
  armF: { coat: LINEN_F, cuff: LINEN_F, glove: SKIN_F, garter: WINE[1], l1: 10, l2: 10, w: [4, 3.4, 3.2, 2.6] },
  legN: { ramp: TROU, shoe: BLACK, bend: -1, l: 13.5, base: 0.5 },
  legF: { ramp: TROU_F, shoe: BLACK, bend: -1, l: 13.5 },
  // his master's coat folded over the far forearm
  farHand(L, J, c) { if (c.p.noCoat) return; sculpt(L, J.pts([[-9.4, -3], [-1.6, -3], [-1.6, 3], [-9.4, 3]]), LINEN, { bevel: 1.4, base: 0.74, contrast: 0.5 }); const a = J.at(-9, 1).map(R), b = J.at(-2, 1).map(R); L.line(a[0], a[1], b[0], b[1], LINEN[2]); c.coatAt = c.W(J.at(-5.5, 1.4)); },
  // shirt, and over it the waistcoat: wine in front with two gold pinstripes, black satin behind with its little strap
  trunk(L, JT) {
    const m = sculpt(L, JT.pts([[-1.4, -3.6], [7, -4.2], [14, -4.6], [18, -4], [19.6, -1], [19, 3], [15, 4.6], [8, 4.2], [1, 3.8], [-1.4, 1]]), LINEN, { bevel: 2.2, base: 0.7, contrast: 0.56 });
    L.poly(JT.pts([[-1.4, -4], [15, -5], [15.6, -1.2], [10.4, 5], [-1.4, 4.4]]), (x, y) => { if (!m.a(x, y)) return 0; const t = JT.st(x, y)[1]; return t < -3.2 ? BLACK[4] : t < -1.4 ? BLACK[2] : t > 3.2 ? WINE[4] : t > 0.4 ? WINE[3] : WINE[2]; });
    for (const t of [1.2, 3]) { const a = JT.at(0, t).map(R), b = JT.at(t > 2 ? 10.6 : 12.4, t).map(R); L.line(a[0], a[1], b[0], b[1], BRASS[4]); }
    for (const s of [2, 5, 8]) { const q = JT.at(s, 4.2).map(R); if (m.a(q[0], q[1])) L.px(q[0], q[1], BRASS[6]); }
    { const a = JT.at(5, -3.8).map(R), b = JT.at(5, -1.8).map(R); L.line(a[0], a[1], b[0], b[1], BRASS[3]); }
    const a = JT.at(-1, -3.6).map(R), b = JT.at(-1, 4).map(R); L.line(a[0], a[1], b[0], b[1], BLACK[1]);
  },
  head(L, N, c) { c.st.stamp(L, HEADS[c.p.eyes || 0], [5, 12], N); },
  nearHand(L, J, c) { if (c.p.ra !== undefined) razor(L, c, c.p.ra); },
  coat: WINE, leg: TROU, shoe: BLACK, arm: LINEN, glove: SKIN,
  laidFront(L, m, X, u) { L.poly([X(-19, -12 - u), X(-29, -10 - u), X(-29, 0), X(-21, 0)], (x, y) => (m.a(x, y) ? LINEN[3] : 0)); for (const x of [-10, -14]) { const a = X(x, -8.6 - u).map(R), b = X(x - 1, -1).map(R); L.line(a[0], a[1], b[0], b[1], BRASS[4]); } },
  laidHead(L, c) {   // his head on the floor, face up, the quiff still in place
    sculpt(L, [add(c, [-4.6, -2]), add(c, [-2, -4.6]), add(c, [3, -4.4]), add(c, [4.6, -1]), add(c, [4.4, 3.6]), add(c, [-3.6, 4])], SKIN, { bevel: 1.8, base: 0.74, contrast: 0.5 });
    L.poly([add(c, [-5.6, -2]), add(c, [-3, -6.4]), add(c, [-0.6, -5]), add(c, [-2.6, 4.6]), add(c, [-5, 4.4])], HAIR[2]); L.rect(R(c[0] - 4), R(c[1] - 4), 1, 4, HAIR[4]);
    L.rect(R(c[0] + 1), R(c[1] - 7), 2, 3, SKIN[5]); L.rect(R(c[0]), R(c[1] - 2), 2, 1, SKIN[1]); L.rect(R(c[0] + 3), R(c[1] + 1), 1, 2, SKIN[1]); L.rect(R(c[0] + 4), R(c[1] + 1), 2, 4, LINEN[4]);
  },
};

const base = () => ({ hip: [-2, -30.4], lean: 13, near: [13, 1], ra: 112, far: [-8, 5], bendF: 1, bendN: 1, feet: [4, 0, -4, 0], eyes: 0 });
function paint(st, f, p) {
  const c = figure(st, f, p, LOOK), { P } = st;
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), p.arcW || 7, [STEEL[2], STEEL[4], STEEL[5], STEEL[6]], { side: p.arcSide || -1 }));
  if (f.live && c.rTip) st.hit(c.rHand, add(c.rTip, [4, 0]), 6);
  st.aim(c.rTip || add(c.N, [8, -6]));
  return st.done({ anch: { coat: c.coatAt || [-8, -30] } });
}
function heap(st, f, o) {
  laid(st, o, LOOK); const { P } = st, u = o.up || 0;
  // his master's coat fallen across his legs, the razor by his hand
  st.part((L) => { sculpt(L, [[-2, -0.4], [-3, -4 - u], [1, -7.4 - u], [6, -6 - u], [9, -3], [10, -0.4]].map(P), LINEN, { bevel: 2, base: 0.7, contrast: 0.56 }); const a = P([-1, -3 - u]).map(R), b = P([8, -2]).map(R); L.line(a[0], a[1], b[0], b[1], LINEN[2]); }, { sep: LINEN[0] });
  st.part((L) => { const q = P([-48, -1.4]); L.poly([add(q, [0, -1]), add(q, [10, -1.6]), add(q, [11, 0.4]), add(q, [0, 1])], STEEL[5]); L.rect(R(q[0] + 2), R(q[1] - 1), 6, 1, STEEL[6]); L.poly([add(q, [0, 0]), add(q, [-5, -3]), add(q, [-5.6, -1.6]), add(q, [-1, 1.2])], BLACK[2]); }, { sep: STEEL[0] });
  return st.done({ anch: { coat: [-20, -3] } });
}

const STRIDE = 3;
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0], j); p.hip = [-2, -30.4 + b * 0.6]; p.near = [13, 1 + T([0, -1, -1, 0, 1, 1], j)]; p.ra = T([112, 115, 117, 114, 110, 109], j); p.eyes = j === 4 ? 1 : 0; }
  else if (name === 'walk') { const b = T([0, 1, 0, 0, 0, 1, 0, 0], j); p.hip = [-2, -30 + b * 0.6]; p.lean = 13; p.feet = walkFeet(j, STRIDE, 3, -3, 1.2); p.near = [12, 0 + b]; p.ra = 118; }
  else if (name === 'slash') {   // the razor lifted back over his head (held), cut down and forward, and back up across
    p.near = T([[6, -10], [-1, -13], [-2, -13], [15, -2], [13, 6], [6, 8], [15, -8], [14, -4], [13, -1]], j); p.ra = T([170, 212, 216, 80, 40, 20, 140, 125, 112], j);
    p.lean = T([-6, -10, -11, 12, 14, 8, 6, 0, -4], j); p.hip = [-1 + T([0, -2, -2, 3, 3, 2, 3, 1, 0], j), -28 + T([0, 0, 0, 1, 2, 1, 0, 0, 0], j)]; p.feet = [8 + T([0, 0, 0, 3, 3, 2, 3, 1, 0], j), 0, -7, 0]; p.eyes = j >= 1 && j <= 6 ? 1 : 0;
    if (j === 3) p.arc = [[-6, -66], [10, -66], [24, -56], [30, -42]]; if (j === 6) { p.arc = [[18, -22], [30, -32], [32, -46], [26, -58]]; p.arcSide = 1; }
  } else if (name === 'fleche') {   // the blade drawn back level by his ear, the coat arm thrown forward (held); and all of him goes after its point
    p.near = T([[10, -2], [2, -6], [-4, -9], [-5, -9], [12, -3], [19, 0], [19, 1], [14, 4], [13, -1]], j); p.ra = T([108, 100, 94, 94, 92, 90, 90, 72, 112], j);
    p.far = T([[-4, 6], [6, 3], [11, 1], [11, 1], [-9, -1], [-11, -3], [-11, -2], [-8, 4], [-7, 7]], j); p.bendF = j >= 1 && j <= 3 ? -1 : 1;
    p.lean = T([-4, -9, -14, -15, 22, 34, 34, 18, -4], j); p.hip = T([[-2, -27], [-4, -26], [-5, -25], [-5, -25], [3, -26], [8, -21], [8, -21], [4, -24], [-1, -28]], j); p.feet = T([[8, 0, -7, 0], [9, 0, -8, 0], [9, 0, -9, 0], [9, 0, -9, 0], [14, 2, -8, 0], [18, 0, -12, 0], [18, 0, -12, 0], [12, 0, -9, 0], [8, 0, -7, 0]], j); p.eyes = j >= 2 && j <= 6 ? 1 : 0;
    if (j === 5) { p.arc = [[-2, -43], [14, -45], [30, -45], [44, -43]]; p.arcW = 5; }
  } else if (name === 'hurt') { p.hip = [-1 - T([2, 4, 2], j), -28]; p.lean = T([-10, -18, -8], j); p.near = T([[10, -6], [6, -10], [11, -3]], j); p.ra = T([140, 170, 125], j); p.far = T([[-9, 3], [-10, -1], [-8, 6]], j); p.feet = [8 - T([1, 4, 2], j), 0, -7 - T([0, 2, 1], j), 0]; p.eyes = 1; }
  else if (name === 'death') { const th = T([6, 24, 48, 72], j); p.hip = plankHip(th, 29.4); p.lean = -th; p.flat = th > 50; p.feet = [-2, 0, -3, 0]; p.near = T([[8, -10], [9, -13], [9, -12], [8, -9]], j); p.ra = T([150, 170, 190, 200], j); p.far = T([[-8, -2], [-4, -10], [2, -12], [6, -10]], j); p.bendF = j > 1 ? -1 : 1; p.eyes = 1; p.noCoat = j >= 2; }
  else if (name === 'jump') { p.hip = [-1, T([-23, -31, -29], j)]; p.lean = T([10, -4, 2], j); p.feet = T([[8, 0, -7, 0], [4, 5, -3, 3], [8, 2, -5, 6]], j); p.near = T([[12, 2], [12, -5], [13, -3]], j); }
  else if (name === 'land') { p.hip = [-1, T([-22, -26], j)]; p.lean = T([12, 2], j); p.feet = [9, 0, -8, 0]; p.near = T([[12, 4], [13, 0]], j); }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 9, key, { loop: true }),
      walk: clip(K, 'walk', 8, 3, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      slash: clip(K, 'slash', 9, [4, 5, 5, 3, 4, 3, 3, 9, 6], key, { live: [3, 4, 6] }),
      fleche: clip(K, 'fleche', 9, [3, 4, 9, 9, 3, 3, 6, 8, 6], key, { live: [5, 6] }),
      hurt: clip(K, 'hurt', 3, [3, 6, 6], key),
      death: clip(K, 'death', 8, [4, 4, 4, 4, 5, 6, 7, 17], (st, f) => (f.j < 4 ? key(st, f) : heap(st, f, { up: [3, 0, 1, 0][f.j - 4] }))),
    },
  };
}
