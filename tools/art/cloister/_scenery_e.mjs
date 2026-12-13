// Cloister scenery, part E: more floor pieces: pedestals and stones, tables and seats, a pump, a cistern, trees in tubs, fires.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, Ea, DP, done, bx, cy, cH, ba, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, pot, chainV, cord, flame } from './_scenery_kit.mjs';
const GV = E.glassV, TC = E.hall;
const wax = (img, x, yb, h) => { for (let j = 0; j < h; j++) { img.px(x, yb - 1 - j, E.wax[1]); img.px(x + 1, yb - 1 - j, E.wax[2]); } img.px(x + 1, yb - h - 1, E.iron[1]); return [x + 1, yb - h - 1]; };

// a swagged urn on a square pedestal: a covered urn with two ring handles, a garland of carved fruit, a moulded foot
function urnPedestal() {
  const img = new Img(32, 72), sh = new Shape(32, 72);
  sh.rect(4, 62, 24, 10, 1); sh.rect(7, 38, 18, 24, 2); sh.rect(5, 34, 22, 4, 3);
  sh.turn(16, [[2, 1.6], [4, 3], [6, 4], [8, 3], [10, 5], [14, 9], [20, 10], [26, 8], [30, 5], [32, 3.5], [34, 6]], 4); sh.ring(5, 17, 3, 5, 5, -2.6, 2.6); sh.ring(27, 17, 3, 5, 5, 0.5, 5.8);
  render(img, sh, { 1: bx(M, 4), 2: bx(M, 5, { hi: 1 }), 3: bx(M, 5), 4: cy(M, 5), 5: cy(M, 4) });
  for (let x = 8; x < 25; x++) { const y = 20 + Math.round(Math.sin((x - 8) / 16 * Math.PI) * 5); img.px(x, y, GR[3]); img.px(x, y + 1, GR[2]); if (x % 4 === 0) { img.px(x, y + 2, M[7]); img.px(x + 1, y + 2, M[6]); } }
  img.vline(16, 40, 60, M[3]); img.hline(9, 22, 44, M[2]); img.hline(9, 22, 56, M[2]); for (let y = 46; y < 55; y++) { img.px(10, y, M[2]); img.px(21, y, M[6]); }
  veins(img, 7, 38, 18, 24, 5, 2); moss(img, 4, 56, 24, 16, 6, 0.9);
  return done(img);
}
// a small obelisk: a tapering square shaft on a stepped base with four balls at the corners of its plinth
function obelisk() {
  const img = new Img(34, 84), sh = new Shape(34, 84);
  sh.rect(2, 76, 30, 8, 1); sh.rect(5, 70, 24, 6, 2); sh.poly([[17, 0], [21, 8], [25, 70], [9, 70], [13, 8]], 3);
  render(img, sh, { 1: bx(M, 4), 2: bx(M, 5), 3: bx(M, 5) });
  for (let y = 9; y < 70; y++) { const hw = 2 + (y - 8) * 0.125; for (let x = Math.round(17 + hw) - 2; x < Math.round(17 + hw); x++) img.px(x, y, M[6]); img.px(Math.round(17 - hw), y, M[3]); img.px(17, y, M[y % 9 === 0 ? 3 : 5]); }
  for (let y = 8; y < 70; y += 14) img.hline(13, 21, y, M[2]);
  img.px(17, 0, M[7]); for (let y = 30; y < 44; y++) img.px(15 + (y % 3 === 0 ? 1 : 0), y, M[2]);
  veins(img, 9, 8, 16, 62, 2, 2); moss(img, 2, 68, 30, 16, 3, 0.9);
  return done(img);
}
// a hooded monk in stone: a standing figure, cowl up, hands folded in the sleeves, on a low plinth; weathered
function monkStatue() {
  const img = new Img(34, 78), sh = new Shape(34, 78);
  sh.rect(3, 68, 28, 10, 1); sh.poly([[10, 22], [24, 22], [28, 40], [30, 68], [4, 68], [6, 40]], 2); sh.ell(17, 14, 7.5, 9, 3); sh.rect(11, 20, 12, 5, 2);
  render(img, sh, { 1: bx(M, 4), 2: cy(M, 5), 3: ba(M, 4) });
  for (let x = 12; x < 23; x++) { img.px(x, 16, M[1]); } for (let y = 9; y < 22; y++) { img.px(10, y, M[3]); img.px(24, y, M[6]); }
  for (let y = 12; y < 20; y++) for (let x = 13; x < 22; x++) img.px(x, y, M[2 + (x > 17 ? 1 : 0) + (y > 17 ? 1 : 0)]);
  img.px(15, 15, M[1]); img.px(19, 15, M[1]); img.vline(17, 15, 17, M[3]);
  for (let k = 0; k < 6; k++) { img.vline(9 + k * 3, 30, 66, M[k % 2 ? 6 : 3]); }
  for (let y = 36; y < 46; y++) for (let x = 11; x < 22; x++) img.px(x, y, M[x > 17 ? 6 : 4]); img.hline(11, 21, 36, M[7]); img.hline(11, 21, 46, M[2]); img.vline(16, 37, 45, M[2]);
  veins(img, 5, 22, 24, 46, 4, 2); moss(img, 3, 56, 28, 22, 7, 1.0);
  return done(img);
}
// a gate pier: a square marble post with a cornice and a ball finial; two iron pintles for a gate that has gone
function gatePier() {
  const img = new Img(28, 82), sh = new Shape(28, 82);
  sh.rect(2, 74, 24, 8, 1); sh.rect(5, 22, 18, 52, 2); sh.rect(3, 18, 22, 5, 3); sh.rect(6, 14, 16, 4, 3); sh.ell(14, 8, 6, 6.2, 4);
  render(img, sh, { 1: bx(M, 4), 2: bx(M, 5, { hi: 1 }), 3: bx(M, 5), 4: ba(M, 5) });
  for (let y = 26; y < 72; y += 8) { img.hline(6, 21, y, M[3]); img.hline(6, 21, y + 1, M[6]); }
  for (const y of [32, 58]) { img.hline(23, 27, y, I[4]); img.hline(23, 27, y + 1, I[2]); img.px(27, y - 1, I[5]); img.px(27, y + 2, I[3]); }
  veins(img, 5, 22, 18, 52, 3, 2); moss(img, 2, 60, 24, 22, 4, 0.8); img.vline(12, 2, 6, M[7]);
  return done(img);
}
// a stone exedra seat: a marble chair with a curved back, lion-paw arm ends and a worn seat cushion of moss
function stoneChair() {
  const img = new Img(42, 52), sh = new Shape(42, 52);
  sh.poly([[6, 2], [36, 2], [38, 24], [4, 24]], 1); sh.rect(2, 24, 38, 5, 2); sh.rect(2, 29, 8, 23, 3); sh.rect(32, 29, 8, 23, 3); sh.rect(4, 14, 5, 10, 4); sh.rect(33, 14, 5, 10, 4); sh.rect(10, 29, 22, 3, 3);
  render(img, sh, { 1: bx(M, 4, { hi: 1 }), 2: bx(M, 5), 3: bx(M, 4), 4: bx(M, 5) });
  img.hline(8, 33, 4, M[7]); for (let k = 0; k < 6; k++) { img.vline(10 + k * 5, 6, 22, M[k % 2 ? 3 : 6]); }
  for (const x of [5, 34]) { ringF(img, x + 2, 35, 3, M, 5, 1); img.hline(x, x + 6, 46, M[2]); }
  veins(img, 4, 2, 34, 22, 6, 2); moss(img, 2, 24, 38, 8, 8, 0.8); moss(img, 2, 40, 38, 12, 9, 0.8);
  return done(img);
}
// a chess table: a round marble top inlaid with a chequer, a turned stem on a tripod foot, six pieces left mid-game
function chessTable() {
  const img = new Img(44, 40), sh = new Shape(44, 40);
  sh.rect(3, 4, 38, 4, 1); sh.rect(19, 8, 6, 24, 2); sh.poly([[3, 39], [15, 32], [29, 32], [41, 39]], 3);
  render(img, sh, { 1: bx(M, 5), 2: cy(M, 4), 3: bx(M, 4) });
  for (let x = 5; x < 39; x++) { const c = Math.floor((x - 5) / 4.25); img.px(x, 4, (c % 2) ? M[2] : M[7]); }
  img.hline(3, 40, 8, M[2]); img.hline(19, 24, 14, M[7]); img.hline(19, 24, 24, M[2]); img.hline(17, 26, 31, M[6]);
  for (const [x, h, t] of [[9, 5, 2], [14, 4, 6], [20, 7, 6], [26, 5, 2], [31, 6, 2], [36, 4, 6]]) { img.px(x, 3 - h + 4, 0); for (let j = 0; j < h; j++) { const w = j === 0 ? 2 : 1; img.px(x, 3 - j, idx(t < 4 ? E.wood : M, t + 1)); img.px(x + 1, 3 - j, idx(t < 4 ? E.wood : M, t + (t < 4 ? 2 : 0))); } img.px(x, 3 - h, idx(t < 4 ? E.wood : M, t + 2)); img.px(x + 1, 3 - h, idx(t < 4 ? E.wood : M, t + 1)); }
  veins(img, 3, 4, 38, 4, 2, 1); moss(img, 4, 34, 38, 6, 4, 0.8);
  return done(img);
}
// a raised herb bed: a timber frame with earth, rows of herbs and plant labels on split sticks
function herbBox() {
  const img = new Img(56, 32), sh = new Shape(56, 32);
  sh.rect(1, 12, 54, 18, 1); sh.rect(0, 10, 56, 3, 2); sh.rect(2, 29, 6, 3, 3); sh.rect(48, 29, 6, 3, 3);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(Wd, 4), 3: bx(Wd, 2) });
  for (let x = 6; x < 52; x += 10) img.vline(x, 14, 28, Wd[2]);
  for (let x = 2; x < 54; x++) img.px(x, 10 + 0, Wd[5]);
  for (let k = 0; k < 6; k++) { const cx = 5 + k * 9; for (let j = 0; j < 4; j++) for (let i = -4; i <= 4; i++) { if (Math.abs(i) > 4 - j * 0.9 + (hash(i, k, 3) > 0.7 ? 1 : 0)) continue; img.px(cx + i, 9 - j - (k % 2) * 1 - (hash(k, i) > 0.6 ? 1 : 0), idx(k % 3 === 0 ? E.leaf : GR, k % 3 === 0 ? 3 : 3 + (i > 1 ? 1 : 0))); } }
  for (const x of [8, 26, 44]) { img.vline(x, 1, 8, Wd[3]); img.rect(x - 2, 0, 5, 3, E.wax[1]); img.hline(x - 2, x + 2, 0, E.wax[2]); }
  bloom(img, 14, 5, E.glassV, 4, 1); bloom(img, 38, 4, E.wax, 1, 1);
  return done(img);
}
// a rain cistern: a squat round stone tank with a lead downpipe feeding it, a rim of water, a bronze tap low down
function cistern() {
  const img = new Img(46, 56), sh = new Shape(46, 56);
  sh.rect(6, 24, 34, 32, 1); sh.rect(4, 22, 38, 4, 2); sh.rect(36, 0, 6, 24, 3); sh.rect(34, 20, 10, 3, 3); sh.rect(4, 52, 38, 4, 2);
  render(img, sh, { 1: cy(M, 4), 2: bx(M, 5), 3: cy(E.iron, 3) });
  for (let y = 0; y < 22; y += 7) { img.hline(36, 41, y + 4, E.iron[5]); img.hline(36, 41, y + 5, E.iron[1]); } img.hline(8, 41, 23, M[7]);
  for (let y = 30; y < 50; y += 8) img.hline(6, 39, y, M[2]); for (let y = 26; y < 52; y += 8) for (let x = 10 + ((y >> 3) % 2) * 8; x < 40; x += 16) img.vline(x, y, y + 7, M[2]);
  img.hline(8, 36, 25, WT[3]); img.hline(8, 36, 24, E.glass[3]);
  rod(img, 14, 42, 6, 42, BZ, 5, 2); img.px(5, 41, BZ[6]); img.px(5, 43, BZ[3]); for (let y = 44; y < 50; y++) img.px(5, y, WT[3]);
  veins(img, 6, 24, 34, 32, 3, 2); moss(img, 4, 36, 38, 20, 5, 0.9);
  return done(img);
}
// a wisteria post: an old stout post with the twisted trunk of the vine round it, and racemes hanging from a short cross-arm
function wisteriaPost() {
  const img = new Img(46, 84), sh = new Shape(46, 84);
  sh.rect(18, 8, 8, 76, 1); sh.rect(4, 6, 38, 5, 2); sh.rect(2, 80, 16, 4, 3); sh.rect(26, 80, 16, 4, 3);
  render(img, sh, { 1: cy(Wd, 3), 2: cH(Wd, 4), 3: bx(Wd, 2) });
  for (let y = 14; y < 80; y++) { const x = Math.round(22 + Math.sin(y * 0.19) * 6); img.px(x, y, E.bark[3]); img.px(x + 1, y, E.bark[4]); img.px(x - 1, y, E.bark[2]); }
  for (let x = 6; x < 40; x++) { img.px(x, 12, E.bark[3]); }
  for (const [cx, len, s] of [[8, 34, 1], [16, 44, 2], [30, 40, 3], [38, 30, 4]]) { for (let j = 0; j < len; j++) { const v = j / len, hw = Math.max(0.7, 3 * Math.sin(Math.min(1, v * 3) * 1.4) * (1 - v * 0.75)); for (let i = Math.round(-hw); i < Math.round(hw + 0.3); i++) { const c = hash((cx + i) >> 1, j >> 1, s), u = (i + hw) / (2 * hw); img.px(cx + i, 13 + j, idx(GV, Math.max(1, Math.min(5, 3 + (u > 0.6 ? 1 : 0) + (c > 0.8 ? 1 : c < 0.2 ? -1 : 0) - (v > 0.8 ? 1 : 0))))); } } lf(img, cx - 3, 12, 4, GR); lf(img, cx + 2, 13, 3, GR); }
  for (let y = 40; y < 80; y += 11) lf(img, 24 + Math.round(Math.sin(y * 0.19) * 6), y, 3, GR);
  return done(img);
}
// a monk's writing desk: a sloped oak desk with a book, an inkhorn and quill, and a candle in a brass stick
function monksDesk() {
  const img = new Img(44, 56), sh = new Shape(44, 56);
  sh.rect(3, 22, 3, 34, 1); sh.rect(30, 22, 3, 34, 1); sh.poly([[0, 18], [36, 12], [36, 22], [0, 28]], 2); sh.rect(5, 38, 28, 2, 1); sh.rect(1, 54, 8, 2, 1); sh.rect(28, 54, 8, 2, 1);
  render(img, sh, { 1: cy(Wd, 3), 2: bx(Wd, 4, { hi: 1 }) });
  for (let x = 4; x < 36; x++) { const y = 24 - Math.round(x * 6 / 36); img.px(x, y - 4, E.wax[x < 20 ? 1 : 2]); img.px(x, y - 5, E.wax[2]); img.px(x, y - 3, E.wax[1]); } img.vline(20, 14, 20, E.hall[2]);
  for (let x = 6; x < 18; x += 2) img.hline(x, x + 1, 21 - Math.round(x * 6 / 36), E.hall[3]);
  img.rect(2, 3, 5, 5, E.iron[3]); img.hline(2, 6, 3, E.iron[5]); rod(img, 4, 3, 1, -0 + 0, E.wax, 2, 1);
  for (let k = 0; k < 8; k++) img.px(7 - (k >> 1), 3 - k, E.wax[2 - (k % 2)]);
  // candle in a brass stick at the desk's high edge
  for (const [x, y] of [[28, 6], [29, 6], [30, 6], [28, 7], [29, 7], [30, 7]]) img.px(x, y, BZ[x > 28 ? 5 : 4]); img.rect(29, 8, 1, 2, BZ[4]);
  for (let j = 0; j < 7; j++) { img.px(28, 5 - j, E.wax[1]); img.px(29, 5 - j, E.wax[2]); } img.px(28, -1 + 0, 0);
  for (let x = 26; x < 33; x++) img.px(x, 10, BZ[x > 29 ? 5 : 3]);
  return { img: done(img), flames: [[29, -1]] };
}
// a votive slab: a low stone block with five glass cups of candles stood in a row, wax run down the stone
function votiveSlab() {
  const img = new Img(46, 36), sh = new Shape(46, 36);
  sh.rect(2, 24, 42, 10, 1); sh.rect(0, 22, 46, 3, 2); render(img, sh, { 1: bx(M, 4), 2: bx(M, 5, { hi: 1 }) });
  veins(img, 2, 24, 42, 10, 3, 2); moss(img, 0, 28, 46, 8, 3, 0.6);
  const fl = [];
  for (const x of [5, 13, 21, 30, 38]) { for (let y = 12; y < 22; y++) for (let i = 0; i < 6; i++) img.px(x + i, y, E.glass[Math.max(1, 2 + (i > 3 ? 2 : i > 1 ? 1 : 0) - (y > 19 ? 1 : 0))]); for (let j = 0; j < 5 + (x % 3); j++) { img.px(x + 2, 19 - j, E.wax[1]); img.px(x + 3, 19 - j, E.wax[2]); } fl.push([x + 3, 18 - (5 + (x % 3))]); img.hline(x, x + 5, 12, E.glass[5]); img.px(x + 1, 22, E.wax[2]); img.px(x + 1, 23, E.wax[1]); }
  return { img: done(img), flames: fl };
}
// a tripod brazier: a bronze bowl of coals on three legs joined by a ring, a ring handle each side, ash and a poker laid across
function brazier() {
  const img = new Img(40, 52), sh = new Shape(40, 52);
  sh.line(8, 24, 4, 51, 1, 2); sh.line(32, 24, 36, 51, 1, 2); sh.line(20, 28, 20, 51, 1, 2); sh.rect(6, 40, 28, 2, 2);
  sh.poly([[3, 14], [37, 14], [32, 24], [26, 28], [14, 28], [8, 24]], 3);
  render(img, sh, { 1: cy(BZ, 3), 2: bx(BZ, 4), 3: cy(BZ, 4) });
  for (let x = 4; x < 36; x++) { img.px(x, 14, BZ[6]); } for (let x = 6; x < 35; x++) { const k = (x >> 1) % 3; img.px(x, 15, E.flame[k === 0 ? 2 : k === 1 ? 1 : 3]); img.px(x, 16, E.flame[k === 0 ? 1 : 0]); }
  ringF(img, 1, 18, 2.5, BZ, 5, 1); ringF(img, 38, 18, 2.5, BZ, 5, 1); hoop(img, 21, 6, 34, BZ, 3, 1);
  for (let x = 12; x < 28; x += 4) { img.px(x, 19, VG[2]); img.px(x + 1, 20, VG[1]); }
  return { img: done(img), flames: [[20, 14], [13, 14], [27, 14]] };
}
// a cast-iron pitcher pump on a stone slab: a barrel body, a long arm with a counterweight, a spout and a bucket under it
function pump() {
  const img = new Img(52, 62), sh = new Shape(52, 62);
  sh.rect(2, 56, 48, 6, 1); sh.rect(16, 18, 8, 38, 2); sh.rect(14, 14, 12, 5, 3); sh.rect(12, 28, 16, 8, 3); sh.rect(26, 31, 14, 3, 2); sh.rect(38, 33, 3, 6, 2);
  sh.line(18, 14, 36, 4, 4, 2); sh.line(18, 14, 4, 22, 4, 2); sh.rect(2, 20, 6, 8, 5);
  render(img, sh, { 1: bx(M, 4), 2: cy(E.iron, 3), 3: bx(E.iron, 4, { hi: 1 }), 4: cH(E.iron, 4), 5: bx(E.iron, 3) });
  rivets(img, [[14, 30], [24, 33], [15, 16]]); ringF(img, 20, 14, 2.2, BZ, 5, 1);
  // a wooden bucket under the spout with water falling and a line of water inside it
  for (let y = 46; y < 56; y++) for (let x = 33; x < 47; x++) img.px(x, y, Wd[Math.max(1, 3 + (x > 43 ? 1 : x < 36 ? -1 : 0) - (y === 55 ? 1 : 0))]); hoop(img, 49, 33, 47, E.iron, 3, 1); img.hline(33, 46, 46, WT[3]); img.hline(34, 45, 47, WT[2]);
  for (let y = 39; y < 46; y++) img.px(39, y, E.glass[4]);
  veins(img, 2, 56, 48, 6, 4, 2); moss(img, 2, 56, 48, 6, 4, 1);
  return done(img);
}
// a lily vase: a tall marble vase with a flared foot, white arum lilies and strap leaves rising from it
function lilyVase() {
  const img = new Img(34, 66), sh = new Shape(34, 66);
  sh.turn(17, [[34, 3], [38, 6], [42, 8], [48, 9], [54, 6], [58, 5.5], [62, 8], [66, 9]], 1); render(img, sh, { 1: cy(M, 5) });
  img.hline(10, 24, 38, M[7]); img.hline(9, 25, 41, M[2]); img.hline(11, 23, 58, M[6]); img.hline(11, 23, 59, M[2]); for (let x = 11; x < 24; x += 3) { img.px(x, 49, M[2]); img.px(x + 1, 50, M[2]); }
  veins(img, 9, 40, 16, 24, 4, 2);
  for (const [x1, x2, x3] of [[8, 4, 3], [13, 12, 14], [20, 22, 26], [24, 30, 31]]) { for (let k = 0; k < 24; k++) { const t = k / 23, x = Math.round(17 + (x1 - 17) * t * 0.0 + (x2 - 17) * t * 0.9), y = 36 - k * 1.3; img.px(x, Math.round(y), GR[4]); img.px(x + 1, Math.round(y), GR[3]); } }
  for (const [x, y, d] of [[4, 8, -1], [13, 3, 0], [22, 5, 1], [30, 10, 1]]) { for (let j = 0; j < 9; j++) { const hw = j < 5 ? j * 0.5 + 0.8 : 3.2 - (j - 5) * 0.6; for (let i = Math.round(-hw); i < Math.round(hw + 0.5); i++) img.px(x + i + d * (j > 6 ? 1 : 0), y + j, E.wax[i > 0 ? 2 : j > 5 ? 0 : 1]); } img.vline(x + d, y + 1, y + 5, E.gold[3]); }
  for (const [x, y] of [[4, 17], [13, 12], [22, 14], [30, 19]]) { for (let yy = y; yy < 36; yy += 1) img.px(Math.round(x + (17 - x) * ((yy - y) / (36 - y)) * 0.95), yy, GR[3]); }
  return done(img);
}
// an olive in a tub: a gnarled twisted trunk with a hollow, a ragged silver-green crown with a few black olives
function oliveTub() {
  const img = new Img(48, 84), sh = new Shape(48, 84);
  sh.rect(8, 66, 32, 18, 1); sh.rect(6, 64, 36, 4, 2);
  sh.curve([[22, 66], [18, 56], [24, 46], [18, 36], [20, 28]], 3, 4, 40); sh.curve([[20, 36], [10, 30], [6, 22]], 3, 2, 14); sh.curve([[22, 34], [34, 28], [40, 20]], 3, 2, 14);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(Wd, 4), 3: cy(E.bark, 3) });
  hoop(img, 70, 8, 40, I, 3, 2); hoop(img, 79, 9, 39, I, 3, 2); for (let x = 7; x < 41; x++) img.px(x, 65, Ea[x % 3 ? 3 : 4]);
  for (let y = 0; y < 34; y++) for (let x = 0; x < 48; x++) { const dx = (x - 23) / 22, dy = (y - 15) / 16; if (dx * dx + dy * dy > 1) continue; const c = hash(x >> 1, y >> 1, 8); if (c < 0.3) continue; const l = dx - dy; img.px(x, y, c > 0.85 ? E.mist[2] : GR[Math.max(1, Math.min(5, 3 + (l > 0.5 ? 1 : l < -0.5 ? -1 : 0) + (c > 0.7 ? 1 : 0)))]); }
  for (const [x, y] of [[10, 18], [30, 20], [18, 8], [34, 10]]) { img.px(x, y, Z.hair ? Z.hair[1] : E.deep[1]); img.px(x + 1, y, E.deep[2]); }
  img.vline(19, 40, 52, E.bark[1]); img.vline(20, 40, 52, E.bark[1]);
  return done(img);
}
// a marble hand: a huge broken hand of a statue, wrist and fingers upright from the ground, one finger snapped
function marbleHand() {
  const img = new Img(34, 52), sh = new Shape(34, 52);
  sh.poly([[8, 51], [8, 30], [6, 20], [9, 6], [12, 4], [13, 18], [14, 2], [18, 2], [18, 16], [20, 0], [24, 1], [23, 16], [25, 6], [28, 7], [26, 22], [30, 30], [27, 38], [26, 51]], 1);
  render(img, sh, { 1: cy(M, 5) });
  for (const x of [13, 18, 23]) { img.vline(x, 18, 27, M[2]); } for (let y = 6; y < 20; y += 4) for (const x of [10, 15, 21, 26]) img.px(x, y, M[2]);
  img.hline(9, 26, 30, M[3]); img.hline(8, 26, 40, M[2]); img.hline(8, 26, 41, M[6]); for (let k = 0; k < 4; k++) img.px(18 + k, 2 + (k % 2), M[7]);
  veins(img, 8, 6, 20, 46, 7, 3); moss(img, 4, 34, 28, 18, 3, 1);
  return done(img);
}
// a broken pier eaten by ivy: a marble pier snapped at the shoulder with a thick ivy mantle, a rope of trunk at the foot
function ivyPier() {
  const img = new Img(34, 62), sh = new Shape(34, 62);
  sh.poly([[5, 61], [5, 20], [9, 14], [14, 18], [18, 10], [22, 16], [29, 12], [29, 61]], 1); render(img, sh, { 1: bx(M, 5, { hi: 1 }) });
  veins(img, 5, 12, 24, 50, 2, 2); for (let y = 24; y < 40; y += 8) img.hline(5, 28, y, M[2]);
  for (let y = 6; y < 62; y++) for (let x = 2; x < 32; x++) { const edge = Math.abs(x - 17); const p = hash(x >> 1, y >> 1, 11); if (p < 0.25 + 0.5 * (y / 62) - edge * 0.015 && (x < 20 || y > 30) && y > 10 + (x % 5)) { const u = x - 2; img.px(x, y, p < 0.06 ? LV[3] : GR[2 + (p > 0.17 ? 1 : 0) + (u > 20 ? 1 : 0) + (hash(x, y, 4) > 0.9 ? 1 : 0)]); } }
  for (let y = 40; y < 62; y++) { img.px(8 + (y % 3), y, E.bark[3]); img.px(9 + (y % 3), y, E.bark[4]); }
  return done(img);
}
// a compost bin: a slatted timber box, one slat set low, a heap of dark leaf mould and a pitchfork laid against it
function compostBin() {
  const img = new Img(46, 36), sh = new Shape(46, 36);
  sh.rect(4, 4, 36, 32, 1); render(img, sh, { 1: bx(Wd, 2) });
  for (let y = 6; y < 34; y += 6) { img.hline(3, 40, y, Wd[4]); img.hline(3, 40, y + 1, Wd[3]); img.hline(3, 40, y + 2, Wd[2]); img.hline(3, 40, y + 3, Wd[3]); img.hline(3, 40, y + 4, Wd[2]); }
  for (const x of [3, 38]) { img.rect(x, 2, 3, 34, Wd[3]); img.vline(x + 2, 2, 35, Wd[5]); img.vline(x, 2, 35, Wd[1]); }
  for (let x = 6; x < 38; x++) { const h = 2 + Math.round(Math.sin(x * 0.4) * 1.5 + hash(x, 3) * 2); for (let y = 2 - h + 4; y < 6; y++) img.px(x, y, Ea[hash(x, y, 2) > 0.6 ? 4 : 3]); }
  for (let x = 6; x < 38; x += 5) lf(img, x, 3, 3, GR);
  rod(img, 43, 35, 41, 0, Wd, 4, 2); img.hline(38, 44, 0, I[5]); for (const x of [38, 41, 44]) { img.px(x, 1, I[4]); img.px(x, 2, I[3]); }
  return done(img);
}

export const ITEMS = [
  { k: 'urn_pedestal', title: 'Swagged marble urn on a pedestal', at: 'floor', paint: urnPedestal },
  { k: 'obelisk', title: 'Small marble obelisk on a stepped base', at: 'floor', paint: obelisk },
  { k: 'monk_statue', title: "Weathered stone monk, hands in sleeves", at: 'floor', paint: monkStatue },
  { k: 'gate_pier', title: 'Marble gate pier with ball finial and pintles', at: 'floor', paint: gatePier },
  { k: 'stone_chair', title: 'Marble exedra chair with paw feet', at: 'floor', paint: stoneChair },
  { k: 'chess_table', title: 'Marble chess table, game unfinished', at: 'floor', paint: chessTable },
  { k: 'herb_box', title: 'Raised herb bed with labels', at: 'floor', paint: herbBox },
  { k: 'cistern', title: 'Stone rain cistern with a lead downpipe and tap', at: 'floor', paint: cistern },
  { k: 'wisteria_post', title: 'Timber post with twisted wisteria and racemes', at: 'floor', paint: wisteriaPost },
  { k: 'monks_desk', title: "Scribe's sloped desk with book, quill and candle", at: 'floor', paint: monksDesk },
  { k: 'votive_slab', title: 'Votive slab with five glass cups of candles', at: 'floor', paint: votiveSlab },
  { k: 'brazier', title: 'Bronze tripod brazier of coals', at: 'floor', paint: brazier },
  { k: 'garden_pump', title: 'Cast-iron pitcher pump on a slab with a bucket', at: 'floor', paint: pump },
  { k: 'lily_vase', title: 'Marble vase of arum lilies', at: 'floor', paint: lilyVase },
  { k: 'olive_tub', title: 'Gnarled olive tree in a hooped tub', at: 'floor', paint: oliveTub },
  { k: 'marble_hand', title: 'Broken marble hand of a fallen colossus', at: 'floor', paint: marbleHand },
  { k: 'ivy_pier', title: 'Snapped marble pier eaten by ivy', at: 'floor', paint: ivyPier },
  { k: 'compost_bin', title: 'Slatted compost bin with a fork', at: 'floor', paint: compostBin },
];
