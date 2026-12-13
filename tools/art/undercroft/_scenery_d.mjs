// Undercroft scenery, part D: wall pieces. Lights (sconce, torch, lantern, niche candle), the tap board, shelves, tool racks.
import { Img, Shape, render, idx, hash, cylTone, E, Z, Wd, I, Ea, W, G, BR, GB, CP, Lt, St, HL, DP, FL, GS, done, bx, cy, cH, ba, block, bottle, crock, rope, ringF, rod, rivets, hoop, woven, beamH, postV, band, nail, peg, mug, candleAt, saucer, brick, bellG, bellS, cheese, turned } from './_scenery_kit.mjs';
import { P } from './_scenery_a.mjs';

// a wall sconce: a hoop-iron back strap bolted to the wall, a scrolled arm, a dished saucer with a candle in it
function wallSconce() {
  const img = new Img(30, 44);
  block(img, 2, 14, 4, 28, I, 3, { hi: 1 }); rivets(img, [[3, 16], [3, 38]]);
  const s = new Shape(30, 44); s.curve([[5, 36], [10, 34], [15, 30], [16, 25]], 1, 2); s.curve([[5, 28], [9, 27], [11, 30]], 1, 2); render(img, s, { 1: bx(I, 3, { hi: 1 }) });
  ringF(img, 9, 31, 3, I, 3, 1);
  saucer(img, 16, 23, 6); img.px(16, 22, I[4]); img.px(17, 22, I[5]);
  const p = candleAt(img, 15, 23, 10, { drip: true });
  return { img: done(img), flames: [p] };
}
// a cellar torch: a pitch-wrapped head on a stick, held upright in two iron rings that arm back to a wall plate
function cellarTorch() {
  const img = new Img(28, 56), sh = new Shape(28, 56);
  sh.rect(1, 20, 6, 32, 1); sh.rect(5, 25, 9, 3, 1); sh.rect(5, 41, 9, 3, 1); sh.rect(13, 14, 3, 40, 2);
  sh.turn(14, [[9, 2], [11, 4.5], [16, 6], [22, 5.5], [26, 4]], 3);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: cy(Wd, 4), 3: cy(Ea, 2) });
  for (let y = 12; y < 26; y += 3) for (let x = 8; x < 21; x++) if (img.a(x, y) && sh.get(x, y) === 3) img.px(x, y, Z.ragB[x > 14 ? 2 : 1]);
  for (let y = 12; y < 26; y++) if (sh.get(18, y) === 3) img.px(18, y, Ea[4]);
  for (const y of [23, 31, 45]) { block(img, 1, y, 6, 2, I, 3); }                              // iron bands round the oak bracket
  block(img, 8, 25, 2, 3, I, 3); block(img, 8, 41, 2, 3, I, 3); hoop(img, 25, 11, 18, I, 4, 2); hoop(img, 41, 12, 17, I, 4, 2); rivets(img, [[3, 25], [3, 47]]);
  for (let y = 27; y < 36; y++) img.px(15, y, Ea[1]);
  return { img: done(img), flames: [[14, 9]] };
}
// a hooded wall lantern: an iron wall hook, a chain, a pyramid hood, four horn panes
function wallLantern() {
  const img = new Img(30, 56);
  block(img, 2, 2, 4, 14, I, 3, { hi: 1 }); block(img, 2, 2, 22, 3, I, 4); img.px(24, 3, I[3]); img.px(24, 4, I[2]); rivets(img, [[3, 4]]);
  for (let y = 5; y < 16; y += 3) { img.px(23, y, I[4]); img.px(23, y + 1, I[2]); }
  const hood = new Shape(30, 56); hood.poly([[16, 17], [31, 17], [28, 24], [19, 24]], 1); hood.rect(15, 24, 15, 2, 2); hood.rect(15, 26, 2, 16, 3); hood.rect(28, 26, 2, 16, 3); hood.rect(15, 42, 15, 3, 2);
  render(img, hood, { 1: bx(I, 3, { hi: 1 }), 2: bx(I, 3), 3: cy(I, 3) });
  ringF(img, 23, 15, 3, I, 3, 1);
  for (let j = 26; j < 42; j++) for (let i = 17; i < 28; i++) img.px(i, j, E.bronze[1 + (i > 22 ? 1 : 0)] );
  for (let j = 27; j < 40; j++) img.px(22, j, E.bronze[3]); for (let j = 38; j < 41; j++) for (let i = 18; i < 27; i++) img.px(i, j, FL[1]);
  for (let j = 30; j < 38; j++) img.px(21 + (j & 1), j, FL[3 - (j > 34 ? 1 : 0)]);
  img.hline(17, 27, 40, E.bronze[0]);
  return { img: done(img), flames: [[22, 38]] };
}
// a candle niche: a brick-arched recess with soot above, a clay dish and a stub of candle
function candleNiche() {
  const img = new Img(34, 40);
  brick(img, 0, 0, 34, 40, { R: HL, b: 3, ch: 5, bw: 9, seed: 12 });
  for (let j = 8; j < 34; j++) for (let i = 8; i < 26; i++) { const dx = i - 16.5, top = 16 - Math.sqrt(Math.max(0, 8.8 * 8.8 - dx * dx)) * 1.25 + 4; if (j < top + 8) continue; img.px(i, j, j < top + 12 ? E.deep[0] : E.deep[1]); }
  for (let i = 8; i < 26; i++) { const dx = i - 16.5, top = Math.round(16 - Math.sqrt(Math.max(0, 8.8 * 8.8 - dx * dx)) * 1.25 + 12); img.px(i, top, HL[1]); img.px(i, top - 1, HL[5 - (i < 14 ? 1 : 0)]); }
  for (let j = 14; j < 28; j++) { img.px(8, j, HL[1]); img.px(25, j, HL[5]); }
  for (let i = 8; i < 26; i++) { img.px(i, 34, HL[5]); img.px(i, 33, HL[2]); }
  for (let j = 16; j < 25; j++) for (let i = 13; i < 21; i++) if ((i + j) % 3 === 0 && j < 22) img.px(i, j, E.earth[0]);
  for (let i = 12; i < 22; i++) { img.px(i, 31, Ea[i > 16 ? 4 : 3]); img.px(i, 32, Ea[2]); } img.px(11, 31, Ea[3]);
  const p = candleAt(img, 16, 31, 7, { drip: true });
  return { img: done(img), flames: [p] };
}
// the tap board: an oak board with three bronze spigots, chalked labels over each, a drip tray below
function tapBoard() {
  const img = new Img(40, 44);
  block(img, 1, 1, 38, 34, Wd, 3, { hi: 1 }); for (const x of [14, 27]) for (let y = 2; y < 34; y++) img.px(x, y, Wd[2]);
  for (let k = 0; k < 3; k++) { const x = 4 + k * 13;
    block(img, x, 5, 8, 3, W, 2); img.hline(x + 1, x + 6, 6, [Wd[1]][0]);
    block(img, x + 2, 13, 4, 5, Wd, 5); img.hline(x + 1, x + 6, 13, Wd[2]);                     // the boss
    for (let j = 0; j < 3; j++) for (let i = 0; i < 10; i++) img.px(x - 1 + i, 20 + j, BR[4 + (j === 0 ? 1 : 0) - (i < 2 ? 1 : 0)]); // pipe
    for (let j = 0; j < 7; j++) img.px(x + 7, 20 + j, BR[3 + (j === 0 ? 2 : 0)]); img.px(x + 8, 25, BR[2]);
    img.px(x + 3, 15, BR[5]); for (let j = 0; j < 5; j++) img.px(x + 3, 16 - j - 2, BR[4]);     // the lever
    img.px(x + 8, 28, CP[3]); img.px(x + 8, 30, CP[2]);
  }
  block(img, 1, 37, 38, 3, I, 3); block(img, 3, 35, 34, 2, I, 2); for (let x = 5; x < 36; x += 3) img.px(x, 38, I[1]);
  for (let x = 6; x < 34; x += 6) { img.px(x, 40, CP[1]); }
  rivets(img, [[3, 3], [35, 3]]);
  return done(img);
}
// a bottle shelf: a plank on two brackets, four bottles standing, one laid, a jug
function bottleShelf() {
  const img = new Img(50, 36);
  bottle(img, 8, 24, 16, { label: true }); bottle(img, 15, 24, 14); bottle(img, 22, 24, 16, { cap: 'foil' }); crock(img, 32, 12, 12, 5, { R: Ea, b: 4, lip: 0 }); for (let j = 14; j < 20; j++) img.px(37, j, Ea[3]);
  block(img, 2, 24, 46, 3, Wd, 4); img.hline(2, 47, 24, Wd[5]);
  for (const x of [5, 40]) { block(img, x, 27, 3, 8, Wd, 3); rod(img, x + 1, 35, x + (x < 20 ? 8 : -6), 28, Wd, 3, 2); }
  for (let x = 4; x < 46; x += 6) img.px(x, 26, Wd[2]);
  for (let i = 0; i < 6; i++) img.px(41 + i, 23, W[i % 2 + 1]);
  return done(img);
}
// pewter tankards hung by their handles from a peg rail
function tankardPegs() {
  const img = new Img(46, 28);
  block(img, 1, 1, 44, 4, Wd, 4); img.hline(1, 44, 1, Wd[5]);
  for (const [i, x] of [4, 15, 26, 37].entries()) { block(img, x + 2, 5, 2, 4, Wd, 3);
    const R = i % 2 ? Wd : E.iron, b = i % 2 ? 4 : 4;
    for (let j = 0; j < 12; j++) for (let q = 0; q < 8; q++) { let t = b + (q > 5 ? 1 : q < 1 ? -1 : 0) + (j < 2 ? 1 : 0) - (j > 10 ? 1 : 0); if (j === 4 && (R !== Wd)) t = b - 2; if (R === Wd && (j === 3 || j === 8)) t = b - 2; img.px(x + q - 1, 12 + j, idx(R, t)); }
    for (let j = 7; j < 12; j++) { img.px(x + 7, j, idx(R, b - 1)); } img.px(x + 8, 9, idx(R, b)); img.px(x + 8, 11, idx(R, b - 1)); img.px(x + 7, 12, idx(R, b - 1));
    for (let q = 0; q < 6; q++) img.px(x + q, 12, CP[2 + (q > 3 ? 1 : 0)]);
  }
  return done(img);
}
// the cellar keys: a board with an arched top, a bell carved above, six great keys on hooks
function keyBoard() {
  const img = new Img(32, 46), sh = new Shape(32, 46);
  sh.rect(2, 8, 28, 36, 1); sh.poly([[2, 8], [8, 3], [24, 3], [30, 8]], 1);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }) });
  bellG(img, 16, 7, Wd, 1);
  for (let k = 0; k < 6; k++) { const x = 6 + (k % 3) * 9, y = 17 + (k >= 3 ? 14 : 0), len = 9 + (k * 3) % 4;
    // a ring bow, a shaft, and a bit with two teeth
    for (const [dx, dy, t] of [[-1, 1, 3], [0, 0, 5], [1, 0, 5], [2, 1, 4], [-1, 2, 3], [2, 2, 3], [0, 3, 3], [1, 3, 4]]) img.px(x + dx, y + dy, I[t]);
    for (let j = 4; j < len; j++) { img.px(x, y + j, I[3]); img.px(x + 1, y + j, I[4]); }
    for (const [dx, dy] of [[2, len - 1], [3, len - 1], [2, len - 3], [3, len - 3], [4, len - 3]]) img.px(x + dx, y + dy, I[4]);
    img.px(x, y - 1, I[1]);
  }
  return done(img);
}
// a tally slate: a slate in an oak frame hung by a cord, chalked scores in fives
function tallySlate() {
  const img = new Img(34, 40);
  block(img, 0, 4, 34, 36, Wd, 3, { hi: 1 }); block(img, 3, 7, 28, 30, E.deep, 3, { hi: 1 });
  for (let k = 0; k < 6; k++) { const x = 5 + (k % 2) * 13, y = 10 + ((k / 2) | 0) * 9; for (let q = 0; q < 4; q++) { for (let j = 0; j < 6; j++) img.px(x + q * 2, y + j, W[1 + (q % 2)]); } if (k < 5) { for (let q = 0; q < 8; q++) img.px(x - 1 + q, y + 4 - (q >> 2), W[2]); } }
  for (let x = 4; x < 30; x++) img.px(x, 36, E.deep[1]);
  for (let y = 0; y < 5; y++) { img.px(10 + (y >> 1), y, Ea[3]); img.px(23 - (y >> 1), y, Ea[3]); } img.px(16, 0, I[3]); img.px(17, 0, I[4]); img.px(16, 1, I[3]);
  for (let y = 8; y < 36; y++) img.px(30, y, E.deep[4]);
  return done(img);
}
// a funnel rack: tin funnels, a siphon hose, a wine thief and a dipper hung from pegs on a board
function funnelRack() {
  const img = new Img(48, 46);
  block(img, 1, 1, 46, 5, Wd, 4); img.hline(1, 46, 1, Wd[5]);
  const cone = (cx, w, h, R) => { for (let j = 0; j < h; j++) { const hw = w / 2 * (1 - j / (h * 1.1)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - cx + hw) / (hw * 2); img.px(x, 8 + j, idx(R, 3 + (u > 0.6 ? 1 : u < 0.2 ? -1 : 0))); } } };
  peg(img, 8, 6, Wd, 3); for (let y = 8; y < 12; y++) img.px(8, y, I[3]); img.px(7, 9, I[3]); ringF(img, 8, 13, 2, I, 3, 1); cone(8, 14, 8, E.iron); for (let j = 0; j < 9; j++) { img.px(7, 16 + j, E.iron[3]); img.px(8, 16 + j, E.iron[4]); } for (let x = 2; x < 14; x++) img.px(x, 8, E.iron[5]);
  peg(img, 24, 6, Wd, 3); for (let y = 8; y < 14; y++) img.px(24, y, I[3]); cone(24, 12, 7, BR);
  for (let j = 0; j < 7; j++) { img.px(23, 15 + j, BR[3]); img.px(24, 15 + j, BR[4]); }
  // the siphon: a long hose in a loose loop with a short stiff tube on the end
  peg(img, 36, 6, Wd, 3); for (let a = 0; a <= 20; a++) { const t = a / 20, x = Math.round(32 + Math.sin(t * Math.PI) * 8 + 0), y = Math.round(8 + t * 30); img.px(x, y, Ea[3]); img.px(x + 1, y, Ea[4]); }
  for (let y = 36; y < 44; y++) { img.px(32, y, E.glass[3]); img.px(33, y, E.glass[4]); }
  // the dipper
  rod(img, 43, 7, 43, 28, Wd, 4, 2); for (let j = 0; j < 7; j++) for (let i = 0; i < 8; i++) { const u = (i - 3.5) / 4, v = (j - 1) / 6; if (u * u + v * v > 1 || j < 1) continue; img.px(39 + i, 28 + j, BR[3 + (u > 0.3 ? 1 : 0) + (j < 2 ? 1 : 0)]); }
  return done(img);
}
// the cooper's tools on pegs: an adze, a drawknife, a bung mallet, a croze and a pair of dividers
function cooperTools() {
  const img = new Img(54, 46);
  block(img, 1, 1, 52, 4, Wd, 4); img.hline(1, 52, 1, Wd[5]);
  for (const x of [8, 22, 34, 44]) { peg(img, x, 4, I, 3); }
  // adze: long bent haft, a wide blade at right angles at the foot
  rod(img, 9, 8, 9, 34, Wd, 4, 2); rod(img, 9, 34, 15, 38, Wd, 4, 2); block(img, 13, 33, 3, 9, I, 3); img.hline(13, 15, 33, I[5]); block(img, 12, 41, 6, 2, I, 5);
  // drawknife: a blade between two cross handles
  for (let x = 17; x < 31; x++) { img.px(x, 22, I[5]); img.px(x, 23, I[4]); img.px(x, 24, I[2]); } block(img, 15, 18, 3, 11, Wd, 4); block(img, 30, 18, 3, 11, Wd, 4); img.px(22, 9, I[3]); for (let y = 6; y < 20; y++) img.px(22, y, y > 8 ? Ea[3] : I[3]);
  // bung mallet: a short barrel-shaped head on a stout handle
  rod(img, 34, 8, 34, 32, Wd, 3, 3); block(img, 29, 28, 12, 12, Wd, 4); img.hline(29, 40, 28, Wd[5]); img.hline(29, 40, 31, Wd[2]); img.hline(29, 40, 36, Wd[2]); for (let j = 29; j < 40; j++) img.px(29, j, Wd[2]);
  // croze: a curved stock with a hooked iron tooth
  for (let k = 0; k < 14; k++) { const x = 44 + Math.round(Math.sin(k / 13 * Math.PI) * 4), y = 8 + k * 2; block(img, x, y, 3, 2, Wd, 3 + (k % 2)); } block(img, 47, 30, 2, 8, I, 4); img.px(49, 37, I[5]); img.px(50, 36, I[4]);
  // dividers
  img.px(51, 8, I[4]); for (let y = 8; y < 28; y++) { img.px(50 - (y >> 4), y, I[3]); img.px(52 - (y >> 4), y, I[2]); }
  return done(img);
}
// bronze dippers and a skimmer hung from nails on a beam: the vintner's ladles
function ladleRack() {
  const img = new Img(50, 40);
  block(img, 1, 1, 48, 4, Wd, 4); img.hline(1, 48, 1, Wd[5]);
  for (const [x, len, r] of [[7, 20, 5], [19, 26, 6], [32, 17, 4.5]]) { rod(img, x, 6, x, 6 + len, Wd, 4, 2); img.px(x, 4, I[4]);
    for (let j = 0; j < r * 2; j++) for (let i = 0; i < r * 2 + 2; i++) { const u = (i - r - 0.5) / (r + 1), v = (j - r) / r; if (u * u + v * v > 1 || (j < 2 && false)) continue; img.px(x - r + i, 6 + len + j - 1, BR[3 + (u > 0.3 && v < 0.3 ? 2 : u > 0 ? 1 : 0) - (v > 0.5 ? 1 : 0)]); }
    for (let i = -r; i < r; i++) img.px(x + i, 6 + len - 1, BR[6 - 1]); }
  rod(img, 43, 6, 43, 26, Wd, 4, 2); for (let j = 0; j < 13; j++) for (let i = 0; i < 14; i++) { const u = (i - 6.5) / 7, v = (j - 6) / 6.5; if (u * u + v * v > 1) continue; img.px(36 + i, 26 + j, (i + j * 2) % 4 === 0 && u * u + v * v < 0.7 ? DP[0] : BR[3 + (u > 0.3 && v < 0 ? 1 : 0) - (v > 0.5 ? 1 : 0)]); }
  return done(img);
}
// a cooper's or butcher's leather apron on a wall peg: bib, neck strap, a pocket, waist ties, stained
function apron() {
  const img = new Img(36, 52);
  block(img, 10, 1, 16, 4, Wd, 4); peg(img, 17, 3, I, 4); block(img, 16, 4, 3, 4, I, 4);
  // the neck strap: a loop over the peg down to both sides of the bib
  for (let k = 0; k < 7; k++) { img.px(11 + k, 8 - Math.round(Math.sin(k / 6 * Math.PI) * 2), Lt[3]); img.px(25 - k, 8 - Math.round(Math.sin(k / 6 * Math.PI) * 2), Lt[4]); }
  for (let j = 0; j < 11; j++) { img.px(10 + (j > 9 ? 0 : 0), 7 + j, Lt[2]); img.px(25, 7 + j, Lt[4]); }
  // bib (14 wide), then the skirt (26 wide) below a waist seam
  for (let j = 0; j < 13; j++) for (let x = 11; x < 25; x++) { const u = (x - 11) / 14; img.px(x, 12 + j, idx(Lt, 3 + (u > 0.7 ? 1 : u < 0.15 ? -1 : 0) + (hash(x, j, 3) > 0.9 ? -1 : 0))); }
  for (let x = 4; x < 32; x++) { img.px(x, 25, Lt[4]); img.px(x, 26, Lt[1]); }
  for (let j = 0; j < 24; j++) for (let x = 4; x < 32; x++) { const u = (x - 4) / 28; let t = 3 + (u > 0.75 ? 1 : u < 0.12 ? -1 : 0) + (j > 21 ? -1 : 0) + (hash(x >> 1, j >> 1, 6) > 0.9 ? -1 : 0); if (x === 17 || x === 18) t -= 1; img.px(x, 27 + j, idx(Lt, t)); }
  // a turned-up corner fold showing the paler flesh side, a pocket, stitching
  for (let j = 0; j < 7; j++) for (let x = 25 + j / 2; x < 32; x++) if (x - 25 >= j * 0.5 && x - 25 < 7 - j * 0.3) img.px(Math.round(x), 44 + j, idx(Lt, 4 + (j === 0 ? 1 : 0)));
  block(img, 8, 34, 12, 8, Lt, 3); img.hline(9, 18, 35, Lt[1]); for (let x = 9; x < 19; x += 2) img.px(x, 41, Lt[4]);
  // waist ties
  for (let j = 0; j < 12; j++) { img.px(3 - (j >> 2), 26 + j, Lt[2]); img.px(32 + (j >> 2), 26 + j, Lt[3]); }
  return done(img);
}
// a servants' call bell: a bell hung from a wall bracket on a short iron arm, a pull-cord hanging with a toggle
function cellarBell() {
  const img = new Img(32, 60);
  block(img, 2, 4, 4, 18, I, 3, { hi: 1 }); block(img, 2, 5, 24, 3, I, 4); rivets(img, [[3, 6], [3, 18]]); rod(img, 6, 20, 20, 8, I, 3, 2);
  for (let y = 8; y < 12; y++) { img.px(22, y, I[4]); img.px(22, y + 0, I[3]); }
  bellG(img, 22, 11, BR, 4); bellG(img, 22, 11, BR, 4);
  img.px(22, 21, BR[2]); for (let y = 22; y < 50; y++) img.px(22, y, y % 2 ? Z.ragB[3] : Z.ragB[2]);
  block(img, 20, 50, 5, 7, Wd, 4); img.hline(20, 24, 50, Wd[5]);
  return done(img);
}
// an air grille: brick set round a slot with four black bars, soot and a cobweb behind
function ventGrille() {
  const img = new Img(34, 22);
  brick(img, 0, 0, 34, 22, { R: HL, b: 3, ch: 5, bw: 9, seed: 21 });
  for (let j = 4; j < 18; j++) for (let i = 5; i < 29; i++) img.px(i, j, j < 6 ? E.deep[0] : E.deep[1]);
  for (let i = 5; i < 29; i++) { img.px(i, 3, HL[6]); img.px(i, 18, HL[1]); img.px(i, 17, HL[2]); }
  for (let k = 0; k < 5; k++) { const x = 7 + k * 5; for (let j = 4; j < 18; j++) { img.px(x, j, I[3]); img.px(x + 1, j, I[4]); } img.px(x, 4, I[5]); }
  for (let i = 0; i < 5; i++) for (let q = 0; q < 8; q++) if (hash(i, q, 4) > 0.85) img.px(6 + i * 5 + (q % 3), 6 + q, HL[2]);
  return done(img);
}
// a hitching ring: a stone block with an iron staple leaded in and a ring worn bright where ropes ran
function wallRing() {
  const img = new Img(26, 30);
  for (let j = 0; j < 30; j++) for (let i = 0; i < 26; i++) { let t = 4 + (i > 22 ? 1 : i < 2 ? -1 : 0) + (j < 2 ? 1 : j > 27 ? -2 : 0); if (hash(i >> 2, j >> 2, 3) > 0.8) t -= 1; img.px(i, j, idx(HL, t)); }
  block(img, 10, 4, 6, 4, I, 3, { hi: 1 }); ringF(img, 13, 16, 8, I, 3, 3); block(img, 11, 12, 4, 3, I, 4);
  for (let a = 0; a < 6; a++) img.px(8 + a, 24 - (a > 2 ? 1 : 0), I[5]);
  for (let j = 8; j < 30; j += 1) if (hash(j, 1) > 0.7) img.px(3 + (j % 3) * 8, j, Ea[1]);
  rivets(img, [[11, 5]]);
  return done(img);
}
// a wall spout over a stone trough: lead pipe out of the wall, a falling thread of water, a dark green-stained basin
function spoutBasin() {
  const img = new Img(40, 44);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 10; i++) img.px(0 + i, 2 + j, idx(E.bronze, j < 2 ? 3 : 2 + (i > 6 ? 1 : 0)));
  block(img, 1, 6, 6, 5, I, 4); for (let i = 7; i < 17; i++) { img.px(i, 6, I[5]); img.px(i, 7, I[4]); img.px(i, 8, I[3]); img.px(i, 9, I[2]); } for (let j = 6; j < 12; j++) { img.px(15, j, I[3]); img.px(16, j, I[4]); }
  for (let y = 12; y < 30; y++) img.px(15 + (y > 20 && y % 5 === 0 ? 0 : 0), y, E.water[3 - (y % 3 === 0 ? 1 : 0)]);
  const t = new Shape(40, 44); t.poly([[2, 30], [38, 30], [36, 42], [4, 42]], 1); t.rect(0, 28, 40, 3, 2);
  render(img, t, { 1: bx(E.hall, 3, { hi: 1 }), 2: bx(E.hall, 4) });
  for (let x = 4; x < 36; x++) { img.px(x, 31, E.water[2 + (x > 22 ? 1 : 0)]); img.px(x, 32, E.water[1]); }
  for (let y = 33; y < 42; y++) for (let x = 5; x < 34; x++) if (hash(x >> 1, y >> 1, 5) > 0.82) img.px(x, y, E.leaf[3]);
  for (let x = 14; x < 19; x++) img.px(x, 30, E.water[3]);
  return done(img);
}
// a vintner's sign on a scrolled bracket: a board hung on two rings, a bunch of black grapes with a vine leaf
function vintnerSign() {
  const img = new Img(54, 62);
  block(img, 1, 2, 4, 54, I, 3, { hi: 1 }); rivets(img, [[2, 6], [2, 50]]);
  block(img, 1, 6, 52, 3, I, 3); const s = new Shape(54, 62); s.curve([[4, 40], [14, 36], [22, 30], [24, 10]], 1, 2); s.curve([[22, 30], [30, 24], [32, 14]], 1, 2); render(img, s, { 1: bx(I, 3, { hi: 1 }) });
  for (const x of [22, 46]) { for (let y = 9; y < 15; y++) { img.px(x, y, I[4]); img.px(x + 1, y, I[2]); } }
  block(img, 17, 15, 34, 36, Wd, 3, { hi: 1 }); for (let x = 19; x < 50; x++) { img.px(x, 18, Wd[1]); img.px(x, 47, Wd[1]); } block(img, 20, 19, 28, 27, E.deep, 3, { hi: 2 });
  for (const [cx, cyy] of [[28, 29], [34, 27], [40, 29], [31, 35], [37, 35], [34, 41], [28, 36], [41, 36]]) for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const u = (i - 2.5) / 3, v = (j - 2.5) / 3; if (u * u + v * v > 1) continue; img.px(cx - 3 + i, cyy - 3 + j, idx(E.glassV, 2 + (u * 0.6 - v * 0.7 > 0.3 ? 2 : u * 0.6 - v * 0.7 > -0.2 ? 1 : 0))); }
  for (let y = 22; y < 27; y++) img.px(34, y, GS[3]); for (let k = 0; k < 4; k++) { img.px(35 + k, 22 - (k >> 1), GS[4]); img.px(33 - k, 22 - (k >> 1), GS[2]); } img.px(38, 21, GS[5]);
  bellS(img, 34, 22 - 0 + 24, BR, 4);
  return done(img);
}
// a cheese dome: a shelf with a wirework cloche over a wheel of cheese, a linen cloth folded beside
function cheeseDome() {
  const img = new Img(46, 36);
  block(img, 2, 28, 42, 3, Wd, 4); img.hline(2, 43, 28, Wd[5]); for (const x of [5, 36]) { block(img, x, 31, 3, 5, Wd, 3); }
  cheese(img, 11, 19, 24, 9, { R: BR, b: 4, cut: 7, holes: [[7, 4], [11, 5]] });
  for (let a = 0; a <= 30; a++) { const t = a / 30 * Math.PI, x = Math.round(23 + Math.cos(t) * 15), y = Math.round(27 - Math.sin(t) * 22); img.px(x, y, I[4]); img.px(x + 1, y, I[2]); }
  for (let k = 1; k < 4; k++) { const t0 = k / 4 * Math.PI, x = Math.round(23 + Math.cos(t0) * 15); for (let y = Math.round(27 - Math.sin(t0) * 22); y < 27; y++) { if (img.a(x, y) && ((y & 1) === 0)) { } else if (!img.a(x, y)) img.px(x, y, I[1 + (x > 23 ? 1 : 0)]); } }
  ringF(img, 24, 4, 2, I, 4, 1);
  block(img, 2, 22, 7, 6, GB, 3); img.hline(2, 8, 25, GB[2]);
  return done(img);
}
// gauging rods: long iron-shod measuring sticks in a wall frame, notched along their lengths, leather loops
function gaugeRack() {
  const img = new Img(36, 64);
  block(img, 1, 50, 34, 4, Wd, 4); block(img, 1, 22, 34, 3, Wd, 4); img.hline(1, 34, 50, Wd[5]); img.hline(1, 34, 22, Wd[5]);
  for (const [x, top, R] of [[5, 6, Wd], [11, 12, Wd], [17, 4, Wd], [23, 16, Wd], [29, 9, Wd]]) {
    for (let y = top + 3; y < 54; y++) { img.px(x, y, idx(R, 3)); img.px(x + 1, y, idx(R, 4)); }
    for (let y = top + 6; y < 48; y += 5) { img.px(x - 1, y, R[2]); img.px(x + 2, y, R[5]); }
    block(img, x - 1, top, 4, 3, BR, 4); img.px(x, top + 1, BR[2]); img.px(x + 1, top, BR[6]);           // the flat brass tag at the head
    block(img, x, 54, 2, 3, I, 3); }
  for (const x of [2, 28]) block(img, x, 36, 6, 2, Lt, 3);
  return done(img);
}

export const ITEMS = [
  P('wall_sconce', 'Wall sconce with a dished candle', 'wall', wallSconce),
  P('cellar_torch', 'Pitch torch in two iron rings', 'wall', cellarTorch),
  P('hood_lantern', 'Hooded horn lantern on a wall hook', 'wall', wallLantern),
  P('candle_niche', 'Brick candle niche with soot', 'wall', candleNiche),
  P('tap_board', 'Oak tap board with three spigots', 'wall', tapBoard),
  P('bottle_shelf', 'Plank shelf of bottles and a jug', 'wall', bottleShelf),
  P('tankard_rail', 'Tankards hung on a peg rail', 'wall', tankardPegs),
  P('key_board', 'Cellar key board', 'wall', keyBoard),
  P('tally_slate', 'Chalked tally slate', 'wall', tallySlate),
  P('funnel_rack', 'Funnels, siphon and dipper on a rail', 'wall', funnelRack),
  P('cooper_tools', 'Cooper\'s tools on pegs', 'wall', cooperTools),
  P('ladle_rack', 'Bronze ladles and a skimmer on a beam', 'wall', ladleRack),
  P('leather_apron', 'Leather apron on a peg', 'wall', apron),
  P('call_bell', 'Cellar call bell with a pull cord', 'wall', cellarBell),
  P('air_grille', 'Brick-set air grille', 'wall', ventGrille),
  P('wall_ring', 'Tethering ring in a stone block', 'wall', wallRing),
  P('spout_basin', 'Wall spout over a stone trough', 'wall', spoutBasin),
  P('vintner_sign', 'Vintner\'s sign on a scrolled bracket', 'wall', vintnerSign),
  P('cheese_dome', 'Cheese under a wire dome on a shelf', 'wall', cheeseDome),
  P('gauge_rack', 'Rack of notched gauging rods', 'wall', gaugeRack),
];
