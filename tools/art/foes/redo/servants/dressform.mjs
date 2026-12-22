// The Dress Form (the Household), remade from scratch. A headless tailor's dummy on a turned stand with three claw
// feet: a canvas bust whose front seam opens like a mouth (pins for teeth), half a wine gown tacked on it in chalk
// stitches, a pincushion for a neck stuck with long pins, a tape measure about its shoulders. It hops on its stand
// and turns on it. The gown's train and the tape's end are cloth the game hangs on it (src/foes/redo/dressform.js).
import { clip, sculpt, add, dir, mix, dim, Img, R, PAL } from '../_kit.mjs';
import { T, xf, puff, shards } from './_doll.mjs';

const K = { w: 9, h: 50 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const CAN = D.parch, WOOD = G.birch, GOWN = G.wine, BLK = G.black, STEEL = G.steel, BRASS = G.brass, TAPE = G.mustard, LIN = G.linen, DUST = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const BEADS = [D.bone[5], G.frost[4], G.rose[4], BRASS[6]], PINS = [142, 164, 188, 212];

const base = () => ({ tilt: 0, off: [0, 0], sq: 0, tw: 0, seam: 0, m: 1, nx: 1, bristle: 0, gone: 0 });
function paint(st, f, p) {
  const { P } = st, X = xf(p), j = f.j, sq = p.sq, m = p.m, tw = p.tw;
  const Q = (q) => P(X(q)), U = ([x, y]) => Q([x * m * p.nx, y + sq]), ln = (L, a, b, c, F = Q) => { const A = F(a).map(R), B = F(b).map(R); L.line(A[0], A[1], B[0], B[1], c); };
  // ---- the stand: three claw feet, a turned post
  st.part((L) => {
    for (const [x, far] of [[-8, 1], [8, 0], [2, 0]]) { const W = far ? dim(WOOD, 2) : WOOD, k = [x * 0.55, -6 + sq * 0.6]; for (const d of [0, 1]) { ln(L, [0, -9 + sq + d], add(k, [0, d]), W[4 - d * 2]); ln(L, add(k, [0, d]), [x, -2 + d], W[4 - d * 2]); } const q = Q([x, -1]).map(R); L.rect(q[0] - 1, q[1] - 1, 3, 2, W[2]); L.px(q[0] + (x < 0 ? -2 : 2), q[1], D.bone[4]); L.px(q[0] - 1, q[1] - 1, W[5]); }
    sculpt(L, [[-1.6, -21 + sq], [1.6, -21 + sq], [1.6, -8 + sq], [-1.6, -8 + sq]].map(Q), WOOD, { bevel: 1.2, base: 0.56, contrast: 0.66 });
    for (const y of [-17, -12, -9]) { ln(L, [-3, y + sq], [3, y + sq], WOOD[4]); ln(L, [-3, y + sq + 1], [3, y + sq + 1], WOOD[1]); const q = Q([-3, y + sq]).map(R); L.px(q[0], q[1], WOOD[5]); }
  });
  // ---- the bust: canvas over a form, its seam down the front
  st.part((L) => {
    sculpt(L, [[-6, -44], [-3, -47], [3, -47], [7, -44], [8, -38], [6, -31], [7, -24], [5, -20], [-5, -20], [-6, -25], [-5, -31], [-7, -38]].map(U), CAN, { bevel: 3, base: 0.52, contrast: 0.64 });
    ln(L, [-5, -21], [5, -21], WOOD[2], U); ln(L, [-5, -20], [5, -20], WOOD[1], U);
    const sx = 3;
    for (let y = -44; y <= -23; y++) { const w = p.seam * Math.sin((Math.PI * (y + 44)) / 21) * 1.15, a = U([sx - w, y]).map(R), b = U([sx + w, y]).map(R), x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]);
      if (x1 - x0 < 2) { L.px(a[0], a[1], y & 1 ? BLK[1] : CAN[1]); if ((y & 3) === 0) { L.px(a[0] - 1, a[1], LIN[3]); L.px(a[0] + 1, a[1], LIN[3]); } continue; }
      L.rect(x0, a[1], x1 - x0 + 1, 1, BLK[0]); L.px(x0, a[1], GOWN[3]); L.px(x1, a[1], GOWN[2]); if (y % 3 === 0) { L.px(x0 + 1, a[1], STEEL[6]); if (x1 - x0 > 3) L.px(x1 - 1, a[1], STEEL[4]); } }
  }, { sep: BLK[0] });
  // ---- half a gown, tacked on: a shoulder and the back of a skirt
  st.part((L) => {
    const G2 = ([x, y]) => Q([x * m * (y < -24 ? p.nx : 1), y + (y > -5 ? 0 : sq)]);
    sculpt(L, [[-6.5, -44], [-2, -47.4], [2, -47], [-1, -37], [-2, -28], [0, -22], [1 + tw * 0.5, -9], [-3 + tw * 0.8, -3], [-11 + tw, -1], [-19 + tw, -1], [-15 + tw * 0.8, -9], [-10 + tw * 0.4, -22], [-7.5, -30], [-7.5, -38]].map(G2), GOWN, { bevel: 3, base: 0.54, contrast: 0.66 });
    for (const pts of [[[-5, -43], [-6, -28], [-10 + tw * 0.5, -14], [-15 + tw, -2]], [[-3, -42], [-4, -27], [-5 + tw * 0.5, -13], [-8 + tw, -2]], [[-1.5, -30], [-1 + tw * 0.3, -16], [-2 + tw * 0.7, -4]]]) for (let i = 1; i < pts.length; i++) ln(L, pts[i - 1], pts[i], GOWN[1], G2);
    for (let t = 0.05; t < 1; t += 0.14) { const q = U(mix([2, -46], [-2, -28], t)).map(R); L.px(q[0], q[1], LIN[4]); const h = G2(mix([-18 + tw, -2], [-3 + tw * 0.8, -4], t)).map(R); L.px(h[0], h[1], LIN[3]); }
    for (const q of [[-5, -40], [-4, -33], [-7, -15], [-3, -13]]) { const c = G2(q).map(R); L.px(c[0], c[1], BRASS[5]); }
    for (let x = -5; x <= 6; x++) { const q = U([x, -45 + Math.abs(x) * 0.3]).map(R); L.px(q[0], q[1], x % 3 ? TAPE[4] : TAPE[1]); }   // the tape about its shoulders
  }, { sep: BLK[0] });
  // ---- the neck: a brass collar, the pincushion and its pins
  const top = [0, -49 + sq];
  st.part((L) => {
    L.poly([[-2, -47.5 + sq], [2, -47.5 + sq], [2, -49 + sq], [-2, -49 + sq]].map(Q), BRASS[3]); ln(L, [-2, -49 + sq], [1, -49 + sq], BRASS[6]);
    sculpt(L, [[-3.5, -49 + sq], [-3, -52 + sq], [0, -53.4 + sq], [3, -52 + sq], [3.5, -49 + sq]].map(Q), G.rose, { bevel: 2, base: 0.56, contrast: 0.6 });
    PINS.forEach((a, i) => { if (i < p.gone) return; const d = dir(a + (p.bristle ? (i - 1.5) * 8 : 0)), r = add(top, d, 3), e = add(top, d, 9 + p.bristle * 3); ln(L, r, e, STEEL[i & 1 ? 4 : 6]); const q = Q(e).map(R); L.rect(q[0] - (i & 1), q[1] - 1, 2, 2, BEADS[i]); });
  }, { sep: BLK[0] });
  if (p.streak) st.part((L) => { for (const [y, w, c] of [[-40, 13, CAN[4]], [-30, 12, GOWN[3]], [-14, 15, GOWN[4]]]) { const q = Q([p.streak * 4, y]).map(R); L.rect(q[0] - w, q[1], 6, 1, c); L.rect(q[0] + w - 6, q[1] + 1, 6, 1, c); } });
  if (p.dust) st.part((L) => puff(L, P([p.dust, -1]), 7, j, DUST));
  if (p.bits) st.part((L) => shards(L, P([p.bits, -1]), 6, 7, STEEL, 10));
  if (f.live) st.hit(X([0, -20]), X([0, -51]), 9); else st.aim(X([5, -50 + sq]));
  return st.done({ anch: { train: X([(-17 + tw) * m, -3]), tape: X([5 * m * p.nx, -44 + sq]) } });
}

function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') { p.tilt = T([0, 1, 2, 1, 0, -1], j); p.seam = T([0, 0, 0, 1, 2, 1], j); p.tw = T([0, -1, -1, 0, 1, 1], j); }
  else if (name === 'walk') { p.sq = T([3, -1, 0, 0, 4, 1], j); p.off = [0, T([0, -5, -8, -4, 0, 0], j)]; p.tilt = T([3, 7, 4, 0, -2, 0], j); p.tw = T([0, -3, -2, 2, 3, 1], j); p.dust = j === 4 ? 0.01 : 0; p.seam = j === 4 ? 1 : 0; }
  else if (name === 'topple') {   // it rocks back on its claws, its seam wide (held); and comes down on him full length
    p.tilt = T([-8, -15, 42, 88, 88, 44, 4], j); p.off = T([[0, 0], [0, 0], [0, -1], [5, -8], [5, -8], [1, -2], [0, 0]], j); p.seam = T([1, 3, 3, 2, 0, 0, 0], j); p.tw = T([2, 4, -5, -2, 0, 3, 1], j); p.dust = j === 3 ? 30 : 0;
  } else if (name === 'pins') {   // it winds itself up on its stand, every pin standing (held); and comes round letting them go
    p.tw = T([-3, -5, -6, 6, 0, -6, 6, 3, 0], j); p.tilt = T([-3, -6, -8, 0, 0, 0, 5, 2, 0], j); p.seam = T([0, 1, 3, 3, 0, 3, 2, 1, 0], j); p.bristle = j === 1 || j === 2 ? 1 : 0;
    p.nx = j === 3 || j === 5 ? 0.55 : 1; p.m = j === 4 ? -1 : 1; p.gone = T([0, 0, 0, 1, 2, 3, 3, 3, 2], j); p.streak = j >= 3 && j <= 5 ? (j === 4 ? -1 : 1) : 0; p.sq = j < 3 ? j : 0;
  } else if (name === 'hurt') { p.tilt = T([-10, -18, -7], j); p.seam = 2; p.tw = 4; }
  else if (name === 'death') {   // the seam goes from neck to hem; it measures its length on the floor and the pins roll
    const k = Math.min(j, 7); p.seam = T([2, 3, 3, 3, 3, 3, 3, 3], k); p.tilt = T([-7, 8, 32, 62, 88, 88, 88, 88], k); p.off = T([[0, 0], [0, 0], [0, 0], [2, -4], [5, -8], [5, -8], [5, -8], [5, -8]], k); p.tw = T([3, 0, -4, -6, -3, 0, 0, 0], k);
    p.gone = T([0, 1, 2, 3, 4, 4, 4, 4], k); p.dust = k === 4 ? 30 : 0; p.bits = k >= 4 ? 56 : 0;
  } else if (name === 'jump') { p.sq = T([3, -1, 0], j); p.off = [0, T([0, -3, -1], j)]; p.tw = j ? -2 : 0; }
  else if (name === 'land') { p.sq = T([4, 1], j); p.dust = j === 0 ? 0.01 : 0; p.tw = 2; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
function pin() { const im = new Img(17, 4); im.rect(3, 1, 13, 1, STEEL[6]); im.rect(3, 2, 12, 1, STEEL[4]); im.px(16, 1, STEEL[6]); im.rect(0, 0, 4, 4, G.porcelain[5]); im.px(3, 3, G.porcelain[3]); im.px(0, 3, G.porcelain[3]); return { img: im, ox: 8, oy: 2 }; }
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 6, 9, key, { loop: true }),
      walk: clip(K, 'walk', 6, [5, 4, 4, 4, 4, 5], key, { loop: true }),
      jump: clip(K, 'jump', 3, [6, 8, 8], key),
      land: clip(K, 'land', 2, [4, 6], key),
      topple: clip(K, 'topple', 7, [10, 31, 3, 3, 30, 6, 8], key, { live: [2, 3], ev: { 3: 'thump' } }),
      pins: clip(K, 'pins', 9, [4, 5, 10, 3, 3, 3, 5, 5, 4], key, { ev: { 3: 'pin', 4: 'pin', 5: 'pin' } }),
      hurt: clip(K, 'hurt', 3, [3, 6, 6], key),
      death: clip(K, 'death', 8, [4, 5, 4, 4, 6, 6, 7, 17], key, { ev: { 4: 'thump' } }),
    },
    shots: { pin: [pin()] },
  };
}
