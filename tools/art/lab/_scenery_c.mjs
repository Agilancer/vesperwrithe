// Laboratory scenery C: floor pieces 3.
import { Img, Shape, render, idx, hash, E, I, Z, block, done, bx, cy, cH, ba, rod, postV, beamH, CU, VG, IR, OAK, SOOT, BRK, DK, vessel, flaskPts, bottlePts, beakerPts, cork, band, top, brick, tub, heap, prism, gauge, flame, chainV } from './_scenery_kit.mjs';

// plain ladder-back work chair, seat at 24
function workChair() { const img = new Img(26, 56); postV(img, 3, 0, 3, 55, OAK, 3); postV(img, 19, 0, 3, 55, OAK, 3); for (const y of [4, 11, 18]) block(img, 5, y, 14, 3, OAK, 3, { hi: 1 });
  block(img, 1, 28, 24, 4, OAK, 4, { hi: 1 }); img.hline(3, 22, 33, OAK[1]); rod(img, 22, 32, 24, 55, OAK, 3, 2); postV(img, 3, 32, 3, 23, OAK, 2); img.hline(5, 20, 44, OAK[2]); img.hline(5, 20, 45, OAK[3]); img.hline(5, 10, 29, E.earth[3]); return done(img); }
// half-barrel tub of water with three flasks cooling in it
function flaskTub() { const img = new Img(40, 40); for (const [x, c, g] of [[12, 'teal', 0], [20, 'amber', 3], [28, 'green', 1]]) { vessel(img, x, flaskPts(10 + g, 6, 2, 0 + g), c, 8 + g, { hl: false }); cork(img, x, g - 1, 1.5, 2); }
  tub(img, 20, 39, 34, 26, [0.15, 0.55, 0.9], { bulge: 2 }); for (let x = 5; x < 36; x++) { img.px(x, 14, E.ice[3]); if (x % 4 < 2) img.px(x, 15, E.ice[2]); } for (const x of [9, 17]) img.hline(x, x + 3, 14, E.ice[5]); return done(img); }
// iron pan of sand set on a brick stand, a thermometer standing in it
function sandBath() { const img = new Img(44, 34); block(img, 6, 16, 32, 17, E.earth, 3, { hi: 1 }); brick(img, 6, 17, 31, 15, 4, E.earth, 3); img.hline(6, 37, 16, E.earth[5]); img.hline(4, 39, 33, E.earth[0]);
  const sh = new Shape(44, 34); sh.poly([[2, 8], [41, 8], [38, 16], [5, 16]], 1); render(img, sh, { 1: cy(IR, 3, { hi: 1 }) }); img.hline(2, 40, 8, IR[5]); for (let x = 6; x < 38; x++) { img.px(x, 8, E.hall[x % 5 === 0 ? 4 : 3]); } img.hline(5, 37, 9, E.hall[2]);
  for (let x = 4; x < 40; x++) img.px(x, 7, E.hall[x % 3 ? 5 : 4]); for (const x of [10, 18, 27]) img.px(x, 6, E.hall[5]); img.rect(3, 6, 36, 1, E.hall[4]);
  rod(img, 30, 7, 30, -0, E.glass, 3, 1); img.rect(30, 0, 1, 7, E.glass[3]); img.vline(31, 0, 7, E.glass[5]); img.px(30, 5, E.glassR[3]); img.px(30, 6, E.glassR[2]); return done(img); }
// upright pipe with a valve wheel and a flange, rising from a floor plate
function pipeRiser() { const img = new Img(30, 52); block(img, 2, 48, 26, 4, IR, 3, { hi: 1 }); postV(img, 11, 2, 7, 47, CU, 3); for (const y of [8, 40]) { block(img, 8, y, 13, 4, CU, 3, { hi: 1 }); img.px(10, y + 1, CU[6]); img.px(18, y + 1, CU[1]); }
  rod(img, 18, 24, 27, 24, CU, 3, 3); img.rect(26, 21, 3, 7, CU[4]); block(img, 14, 20, 6, 8, CU, 4, { hi: 1 }); img.vline(17, 14, 19, IR[3]); img.rect(10, 14, 14, 2, IR[4]); img.hline(10, 23, 14, IR[5]); img.rect(15, 15, 4, 5, IR[3]); img.px(17, 16, IR[5]);
  for (const [x, y] of [[13, 30], [13, 34], [10, 20]]) { img.px(x, y, VG[1]); img.px(x + 1, y + 1, VG[0]); } img.vline(12, 12, 38, CU[6]); img.vline(12, 28, 33, VG[1]); img.vline(13, 29, 32, VG[0]); return done(img); }
// three clay crucibles on a brick block
function crucibleTrio() { const img = new Img(40, 32); block(img, 2, 22, 36, 9, E.earth, 3, { hi: 1 }); brick(img, 2, 23, 35, 8, 8, E.earth, 3); for (const [x, h, w] of [[10, 16, 5], [20, 20, 6], [30, 14, 5]]) { const sh = new Shape(40, 32); sh.poly([[x - w, 22 - h], [x + w, 22 - h], [x + w - 2, 22], [x - w + 2, 22]], 1); render(img, sh, { 1: cy(E.hall, 3, { hi: 1 }) }); img.hline(x - w, x + w - 1, 22 - h, E.hall[5]); img.hline(x - w + 1, x + w - 2, 23 - h, E.deep[1]); img.hline(x - w + 1, x + w - 2, 24 - h, E.deep[2]); }
  img.hline(7, 12, 14, E.hall[1]); img.hline(26, 33, 18, E.hall[1]); img.px(21, 6, E.deep[3]); return done(img); }
// iron brazier of live coals on three legs; flame patch
function brazier() { const img = new Img(40, 46), sh = new Shape(40, 46);
  sh.rect(3, 38, 30, 7, 1); sh.poly([[5, 14], [31, 14], [34, 22], [34, 38], [2, 38], [2, 22]], 2); sh.rect(26, 0, 8, 16, 3);
  render(img, sh, { 1: bx(E.earth, 3, { hi: 1 }), 2: cy(E.hall, 3, { hi: 1 }), 3: cy(IR, 3, { hi: 1 }) });
  brick(img, 3, 39, 29, 6, 6, E.earth, 3); img.hline(5, 30, 14, E.hall[5]); for (const y of [20, 33]) img.hline(3, 33, y, E.hall[1]); band(img, 25, 35, 12, 3, IR); band(img, 25, 35, 4, 2, IR); img.px(30, 0, IR[5]);
  // the iron door with a latch and a glowing draught slit; an ash drawer under
  block(img, 8, 22, 18, 14, IR, 3, { hi: 1 }); img.rect(11, 25, 12, 2, E.flame[1]); img.hline(12, 21, 25, E.flame[3]); img.px(17, 26, E.flame[4]); img.rect(23, 28, 2, 4, IR[5]); for (const [x, y] of [[9, 23], [23, 23], [9, 34]]) { img.px(x, y, IR[5]); }
  for (let x = 10; x < 25; x++) img.px(x, 34, E.earth[2]); img.rect(11, 18, 8, 2, E.deep[1]);
  return { img: done(img), flames: [[17, 22]] }; }
// two-trestle plank bench with glass and a mortar
function workTrestle() { const img = new Img(60, 40); for (const x of [4, 50]) { rod(img, x, 14, x - 3, 39, OAK, 3, 3); rod(img, x + 5, 14, x + 8, 39, OAK, 3, 3); img.hline(x - 1, x + 7, 28, OAK[3]); } top(img, 0, 11, 60, 4, OAK, 4); img.hline(1, 58, 11, OAK[5]); img.hline(3, 56, 16, OAK[1]);
  vessel(img, 10, flaskPts(10, 5, 2, 1), 'green', 7, { hl: false }); cork(img, 10, 0, 1.5, 2); vessel(img, 20, bottlePts(11, 10, 3, 1, 4), 'amber', 5, { hl: false }); cork(img, 20, 0, 1.5, 2);
  const sh = new Shape(60, 40); sh.poly([[30, 4], [42, 4], [40, 10], [32, 10]], 1); render(img, sh, { 1: cy(E.stone, 3, { hi: 1 }) }); img.hline(30, 41, 4, E.stone[6]); rod(img, 37, 6, 43, 0, E.stone, 4, 2);
  img.rect(46, 4, 8, 7, E.wax[1]); img.hline(46, 53, 4, E.wax[2]); img.vline(53, 5, 10, E.wax[0]); img.hline(47, 52, 7, E.earth[3]); return done(img); }
// a row of three big stoneware crocks with wax-sealed lids
function crockRow() { const img = new Img(54, 34); for (const [x, w, h, c] of [[10, 9, 28, 3], [28, 11, 24, 2], [45, 8, 26, 3]]) { const sh = new Shape(54, 34); sh.turn(x, [[34 - h, w * 0.6], [36 - h, w * 0.85], [38 - h, w], [34 - 8, w], [33, w * 0.7], [34, w * 0.6]].map(([a, b]) => [Math.min(33, a), b]), 1); render(img, sh, { 1: cy(E.hall, c, { hi: 1 }) });
    block(img, x - Math.round(w * 0.6), 34 - h - 3, Math.round(w * 1.2), 3, E.wax, 0, { hi: 1 }); img.rect(x - 2, 34 - h - 2, 4, 1, E.glassR[1]); const y = 34 - Math.round(h * 0.55); img.hline(x - w + 1, x + w - 2, y, E.hall[1]); img.hline(x - w + 1, x + w - 2, y + 1, E.hall[4]); }
  return done(img); }
// iron-hooped pail with a mop standing in it
function mopBucket() { const img = new Img(32, 54); rod(img, 16, 3, 13, 28, OAK, 3, 2); for (let k = 0; k < 7; k++) { const x = 9 + k * 2; rod(img, 13, 26, x, 40 + (k % 2) * 2, E.wax, 0, 1); } img.rect(11, 24, 5, 4, E.wax[1]); img.hline(11, 15, 24, E.wax[2]);
  const sh = new Shape(32, 54); sh.poly([[4, 34], [28, 34], [25, 52], [7, 52]], 1); render(img, sh, { 1: cy(OAK, 3, { hi: 1 }) }); img.hline(4, 27, 34, OAK[5]); band(img, 5, 26, 38, 2, IR); band(img, 6, 25, 48, 2, IR); for (let x = 5; x < 27; x++) img.px(x, 36, E.verdigris[x % 5 === 0 ? 0 : 1]);
  return done(img); }
// low glass-topped case with pale crystal specimens on cotton
function specimenCase() { const img = new Img(46, 26); block(img, 1, 14, 44, 11, OAK, 3, { hi: 1 }); img.hline(2, 43, 19, OAK[1]); band(img, 1, 44, 13, 1, CU); img.rect(3, 4, 40, 10, E.deep[1]); for (let x = 3; x < 43; x++) img.px(x, 12, E.wax[0]);
  for (const [x, h, c] of [[9, 7, 5], [18, 5, 4], [27, 8, 5], [36, 6, 4]]) { prism(img, x, 12, 4, h, E.ice, c - 1, 1); } for (let k = 0; k < 4; k++) { img.px(30 + k, 5 + k, E.glass[3]); img.px(10 + k, 6 + k, E.glass[2]); }
  img.hline(2, 43, 3, CU[5]); img.vline(2, 3, 13, CU[3]); img.vline(43, 3, 13, CU[5]); img.rect(20, 21, 6, 2, CU[4]); img.hline(20, 25, 21, CU[6]); return done(img); }
export const ITEMS = [
  { k: 'work_chair', title: 'Plain ladder-back work chair, seat scorched', at: 'floor', paint: workChair },
  { k: 'flask_tub', title: 'Half-barrel of cold water with three flasks cooling', at: 'floor', paint: flaskTub },
  { k: 'sand_bath', title: 'Iron pan of hot sand on a brick stand with a thermometer', at: 'floor', paint: sandBath },
  { k: 'pipe_riser', title: 'Copper riser pipe with flanges, valve wheel and a plate', at: 'floor', paint: pipeRiser },
  { k: 'crucible_trio', title: 'Three clay crucibles on a firebrick block', at: 'floor', paint: crucibleTrio },
  { k: 'brazier_coals', title: 'Squat clay muffle stove with an iron door, draught slit and flue pipe', at: 'floor', paint: brazier },
  { k: 'work_trestle', title: 'Plank bench on trestles with a flask, a bottle and a mortar', at: 'floor', paint: workTrestle },
  { k: 'crock_row', title: 'Three wax-sealed stoneware crocks', at: 'floor', paint: crockRow },
  { k: 'mop_bucket', title: 'Hooped pail with a mop standing in it', at: 'floor', paint: mopBucket },
  { k: 'specimen_case', title: 'Low glass-topped case of crystal specimens on cotton', at: 'floor', paint: specimenCase },
];
