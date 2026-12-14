// Laboratory scenery D: floor pieces 4.
import { Img, Shape, render, idx, hash, E, I, Z, block, done, bx, cy, cH, ba, rod, postV, beamH, CU, VG, IR, OAK, SOOT, BRK, DK, vessel, flaskPts, bottlePts, beakerPts, cork, band, top, brick, tub, heap, prism, gauge, flame, chainV } from './_scenery_kit.mjs';

// a small copper pot still: onion pot on a brick hearth, head and swan neck running to a worm jar
function smallStill() { const img = new Img(62, 52), sh = new Shape(62, 52);
  sh.ell(18, 33, 14, 11, 1); sh.rect(8, 40, 20, 6, 1); sh.poly([[12, 24], [24, 24], [21, 14], [15, 14]], 2); sh.ell(18, 11, 6, 5, 2); sh.curve([[22, 9], [30, 5], [38, 6], [44, 12], [47, 22]], 3, 3); sh.rect(46, 22, 12, 22, 4);
  render(img, sh, { 1: ba(CU, 3), 2: cy(CU, 3, { hi: 1 }), 3: cy(CU, 3), 4: cy(E.wood, 3, { hi: 1 }) });
  block(img, 3, 44, 34, 8, E.earth, 3, { hi: 1 }); brick(img, 3, 45, 33, 7, 6, E.earth, 3); band(img, 5, 31, 30, 2, CU); for (const [x, y] of [[9, 28], [13, 38], [26, 35]]) { img.px(x, y, VG[1]); img.px(x + 1, y + 1, VG[0]); }
  img.hline(15, 21, 24, CU[2]); band(img, 14, 22, 19, 1, CU); img.px(17, 6, CU[6]); img.px(18, 6, CU[6]); band(img, 45, 58, 22, 1, IR); band(img, 45, 58, 34, 1, IR); img.hline(46, 57, 40, OAK[1]); vessel(img, 52, [[44, 4], [45, 5], [51, 5]], 'teal', 46, { hl: false });
  img.rect(40, 14, 3, 3, CU[4]); return done(img); }
// upright oak cask on a stillage, an iron-banded bung and a brass tap over a drip bowl
function acidCask() { const img = new Img(36, 42); block(img, 3, 36, 26, 4, OAK, 2, { hi: 1 }); block(img, 3, 40, 4, 2, OAK, 3); block(img, 25, 40, 4, 2, OAK, 3); tub(img, 16, 36, 26, 34, [0.12, 0.42, 0.72, 0.9], { bulge: 2, hoop: E.iron, b: 3 }); img.rect(7, 4, 3, 3, E.wax[1]);
  for (const x of [12, 19]) img.px(x, 11, OAK[1]); band(img, 2, 7, 20, 2, CU); rod(img, 2, 22, 11, 22, CU, 4, 3); img.rect(1, 21, 3, 5, CU[4]); img.px(1, 26, E.verdigris[2]); img.px(1, 27, E.verdigris[1]); img.px(2, 25, E.verdigris[1]); img.rect(30, 8, 4, 4, E.deep[2]); return done(img); }
// water butt: tall tub with a lid ajar and a copper dipper hung on its rim
function waterButt() { const img = new Img(34, 44); tub(img, 14, 42, 26, 36, [0.1, 0.45, 0.8], { bulge: 2, hoop: E.bronze, b: 3 }); block(img, 1, 3, 28, 4, OAK, 3, { hi: 1 }); img.hline(1, 28, 3, OAK[5]); img.rect(18, 1, 12, 3, OAK[5]); for (let x = 15; x < 24; x++) img.px(x, 6, E.ice[2]);
  rod(img, 28, 4, 31, 8, CU, 4, 2); img.rect(30, 8, 4, 6, CU[4]); img.vline(33, 8, 13, CU[6]); img.px(31, 14, CU[2]); rod(img, 28, 6, 29, 28, OAK, 2, 1); return done(img); }
// pedestal basin on iron legs with a tap spout and a bar of soap
function basinStand() { const img = new Img(36, 46); for (const [x, c] of [[6, 2], [26, 4]]) rod(img, x + 2, 16, x + (x < 15 ? -1 : 3), 45, IR, c, 3); block(img, 5, 30, 24, 3, IR, 3, { hi: 1 }); const sh = new Shape(36, 46); sh.poly([[2, 8], [32, 8], [28, 18], [6, 18]], 1); render(img, sh, { 1: cy(CU, 3, { hi: 1 }) });
  img.hline(2, 32, 8, CU[6]); for (let x = 5; x < 30; x++) img.px(x, 10, E.ice[x % 6 < 4 ? 2 : 3]); img.rect(26, 2, 4, 8, CU[4]); img.rect(26, 2, 8, 2, CU[5]); img.vline(33, 2, 6, CU[3]); img.px(27, 1, CU[6]); img.rect(8, 6, 6, 2, E.wax[1]); img.hline(8, 13, 6, E.wax[2]); img.px(33, 7, E.ice[4]); img.px(33, 10, E.ice[3]); img.px(33, 13, E.ice[2]); return done(img); }
// a lidded box of brass weights and a pair of beams
function weightsBox() { const img = new Img(34, 20); block(img, 1, 8, 32, 11, OAK, 3, { hi: 1 }); img.rect(2, 11, 30, 6, E.deep[1]); for (let k = 0; k < 7; k++) { const h = 5 - (k >> 1) + (k > 4 ? 1 : 0), x = 4 + k * 4; img.rect(x, 17 - h, 3, h, CU[k % 2 ? 4 : 3]); img.hline(x, x + 2, 17 - h, CU[6]); img.px(x + 1, 16 - h, CU[5]); }
  block(img, 0, 7, 34, 2, OAK, 4, { hi: 1 }); band(img, 14, 20, 18, 1, CU); img.rect(26, 1, 6, 5, OAK[3]); img.hline(26, 31, 1, OAK[5]); return done(img); }
// standing hourglass in a turned frame
function hourglassStand() { const img = new Img(34, 54); postV(img, 5, 6, 4, 44, CU, 3); block(img, 1, 48, 14, 5, CU, 3, { hi: 1 }); block(img, 3, 2, 8, 5, CU, 4, { hi: 1 }); img.px(7, 1, CU[6]);
  // pivot arm: a brass bar from the post to the frame, with a pin
  rod(img, 9, 26, 20, 26, CU, 4, 3); img.rect(5, 24, 6, 5, CU[5]); img.px(6, 25, CU[6]); img.px(9, 27, CU[1]);
  // frame: two brass discs and three rods round a pair of glass bulbs
  block(img, 12, 8, 17, 3, CU, 4, { hi: 1 }); block(img, 12, 43, 17, 3, CU, 4, { hi: 1 }); for (const x of [13, 27]) postV(img, x, 11, 2, 32, CU, 3); const sh = new Shape(34, 54); sh.turn(20, [[11, 6], [16, 5.5], [25, 1], [29, 1], [38, 5.5], [43, 6]], 1); render(img, sh, { 1: { R: E.glass, b: 1, mode: 'cyl', hi: 1 } });
  for (let y = 36; y < 43; y++) for (let x = 14; x < 27; x++) if (sh.get(x, y) === 1) img.px(x, y, E.wax[x > 21 ? 1 : 0]); for (let y = 27; y < 36; y++) img.px(20, y, E.wax[1]); img.px(20, 35, E.wax[2]); for (let y = 12; y < 16; y++) for (let x = 14; x < 27; x++) if (sh.get(x, y) === 1 && y > 13) img.px(x, y, E.glass[1]);
  for (let x = 16; x < 25; x++) if (sh.get(x, 15) === 1) img.px(x, 15, E.wax[0]); return done(img); }
// a wicker basket of coke
function cokeBasket() { const img = new Img(34, 28); heap(img, 16, 12, 13, 8, E.stone, 1, { chunk: 1, seed: 4 }); const sh = new Shape(34, 28); sh.poly([[2, 10], [31, 10], [29, 27], [5, 27]], 1); render(img, sh, { 1: cy(E.gold, 1, { hi: 1 }) });
  for (let y = 12; y < 27; y += 3) img.hline(4, 29, y, E.gold[0]); for (let x = 6; x < 29; x += 5) img.vline(x, 11, 26, E.gold[2]); img.hline(2, 31, 10, E.gold[2]); img.hline(2, 31, 11, E.gold[1]); for (const [x, y] of [[9, 7], [18, 5], [24, 8]]) img.px(x, y, E.stone[5]); return done(img); }
// stack of buff firebricks in a ragged pile
function firebrickStack() { const img = new Img(38, 28); const rows = [[0, 5, 8], [1, 4, 8], [0, 5, 7], [2, 3, 8], [0, 4, 6]]; let y = 27; rows.forEach(([off, n, bw], r) => { for (let k = 0; k < n; k++) { const x = 2 + off * 3 + k * (bw + 1) + (r % 2) * 3, w = bw; const hh = 5; block(img, x, y - hh + 1, w, hh, E.hall, hash(k, r, 2) > 0.5 ? 4 : 3, { hi: 1 }); } y -= 5; });
  img.hline(3, 34, 24, E.hall[1]); return done(img); }
// lead pigs: a stack of dull ingots, stamped with a bell
function leadIngots() { const img = new Img(36, 22); let y = 21; for (const [n, x0] of [[4, 3], [3, 7], [2, 11]]) { for (let k = 0; k < n; k++) { const x = x0 + k * 8; const sh = new Shape(36, 22); sh.poly([[x + 1, y - 6], [x + 8, y - 6], [x + 9, y], [x, y]], 1); render(img, sh, { 1: cy(E.stone, 2, { hi: 1 }) }); img.hline(x + 1, x + 7, y - 6, E.stone[5]); img.px(x + 4, y - 3, E.stone[1]); img.px(x + 4, y - 2, E.stone[1]); img.px(x + 3, y - 2, E.stone[1]); img.px(x + 5, y - 2, E.stone[1]); } y -= 6; } return done(img); }
// a great retort lying on a wooden cradle, empty, its neck out toward the right
function retortCradle() { const img = new Img(54, 34); block(img, 4, 24, 14, 9, OAK, 3, { hi: 1 }); block(img, 30, 24, 12, 9, OAK, 3, { hi: 1 }); img.hline(6, 15, 27, OAK[1]);
  const sh = new Shape(54, 34); sh.ell(17, 16, 13, 11, 1); sh.poly([[26, 10], [48, 3], [49, 7], [26, 22]], 1); const bb = new Shape(54, 34);
  for (let y = 0; y < 34; y++) for (let x = 0; x < 54; x++) if (sh.get(x, y)) { const u = (x - 17) / 13, v = (y - 16) / 11; const inb = x < 28; const edge = !sh.get(x - 1, y) || !sh.get(x + 1, y) || !sh.get(x, y - 1) || !sh.get(x, y + 1); let c = E.glass[0]; if (edge) c = E.glass[y < 14 || x > 30 ? 3 : 1]; else if (inb && u > 0.15 && u < 0.5 && v < -0.2 && v > -0.7) c = E.glass[2]; img.px(x, y, c); }
  for (let k = 0; k < 4; k++) img.px(21 + k, 8 + k * 0, E.glass[4]); img.px(22, 7, E.glass[5]); img.px(23, 7, E.glass[4]); img.px(44, 5, E.glass[5]); img.rect(47, 1, 4, 3, OAK[3]); img.hline(47, 50, 1, OAK[5]); return done(img); }
export const ITEMS = [
  { k: 'still_small', title: 'Small copper pot still with a swan neck and a worm jar', at: 'floor', paint: smallStill },
  { k: 'acid_cask', title: 'Hooped cask on a stillage with a brass tap and a drip stain', at: 'floor', paint: acidCask },
  { k: 'water_butt', title: 'Copper-hooped water butt with a hung dipper', at: 'floor', paint: waterButt },
  { k: 'basin_stand', title: 'Copper wash basin on iron legs with a spout and soap', at: 'floor', paint: basinStand },
  { k: 'weights_box', title: 'Open box of graded brass weights', at: 'floor', paint: weightsBox },
  { k: 'hourglass_stand', title: 'Brass-framed sandglass on a pivoting arm and a brass post', at: 'floor', paint: hourglassStand },
  { k: 'coke_basket', title: 'Wicker basket of coke for the furnaces', at: 'floor', paint: cokeBasket },
  { k: 'firebrick_pile', title: 'Ragged pile of buff firebricks', at: 'floor', paint: firebrickStack },
  { k: 'lead_pigs', title: 'Stack of stamped lead ingots', at: 'floor', paint: leadIngots },
  { k: 'retort_cradle', title: 'Big empty retort lying in a wooden cradle', at: 'floor', paint: retortCradle },
];
