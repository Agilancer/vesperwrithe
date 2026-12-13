// Laboratory large A: the great still, the athanor tower, the vat with a paddle, the crystal plinth.
import { HP } from '../deco/_brush.mjs';
import { Img, Shape, render, idx, hash, E, I, Z, block, done, bx, cy, cH, ba, rod, postV, beamH, CU, VG, IR, OAK, SOOT, BRK, DK, vessel, flaskPts, cork, band, top, brick, tub, heap, prism, gauge, flame, chainV, cuTube, archOpen, rivRow } from './_large_kit.mjs';

// the great still: a brick furnace with a firebox door, a great onion pot, a head, a swan neck arching to a worm tub
function greatStill() { const W = 214, H = 170, img = new Img(W, H), sh = new Shape(W, H);
  // brick furnace mass with a flat top
  brick(img, 4, 112, 92, 56, 5, E.earth, 3); block(img, 2, 108, 96, 5, E.earth, 4, { hi: 2 }); img.hline(2, 97, 108, E.hall[3]); block(img, 0, 164, 100, 6, E.earth, 3, { hi: 1 });
  // firebox arch with a glowing mouth and an iron door held open
  archOpen(img, 4, 112, 92, 52, 40, 134, 17, 163, 5); for (let y = 140; y < 163; y++) for (let x = 24; x < 57; x++) if (img.get(x, y) === E.deep[0]) { const d = Math.hypot(x - 40, (y - 160) * 1.3); img.px(x, y, d < 8 ? E.flame[3] : d < 15 ? E.flame[2] : d < 22 ? E.flame[1] : E.flame[0]); }
  for (let x = 26; x < 55; x += 4) img.vline(x, 150, 162, E.deep[1]); band(img, 25, 56, 158, 2, IR); rod(img, 60, 128, 72, 128, IR, 3, 3); block(img, 60, 124, 3, 12, IR, 3); img.rect(70, 126, 12, 26, IR[2]); img.vline(81, 126, 151, IR[4]); img.hline(70, 81, 126, IR[5]); for (const y of [132, 144]) img.hline(70, 81, y, IR[1]); img.rect(74, 137, 4, 3, CU[5]);
  // the pot
  sh.ell(48, 72, 38, 32, 1); sh.rect(30, 98, 36, 12, 1); sh.poly([[28, 100], [68, 100], [66, 110], [30, 110]], 2); sh.poly([[36, 46], [60, 46], [54, 26], [42, 26]], 3); sh.ell(48, 24, 13, 11, 4);
  sh.curve([[58, 16], [76, 7], [100, 6], [122, 12], [138, 26], [146, 48], [148, 70]], 5, 6);
  render(img, sh, { 1: ba(CU, 3), 2: cH(CU, 3), 3: cy(CU, 3, { hi: 1 }), 4: ba(CU, 3), 5: cy(CU, 3) });
  band(img, 28, 68, 98, 3, CU); rivRow(img, 30, 66, 99, 5); for (const y of [60, 74]) for (let x = 14; x < 82; x++) if (sh.get(x, y) === 1) img.px(x, y, CU[1]); for (let y = 52; y < 90; y += 6) for (const x of [20 + (y % 12), 78 - (y % 12)]) if (sh.get(x, y) === 1) { img.px(x, y, CU[6]); img.px(x + 1, y + 1, CU[1]); }
  band(img, 41, 57, 44, 3, CU); img.hline(41, 56, 44, CU[6]); band(img, 33, 63, 36, 2, CU); for (const [x, y] of [[26, 82], [27, 83], [62, 56], [74, 70], [32, 92], [34, 93]]) { img.px(x, y, VG[1]); img.px(x + 1, y, VG[0]); }
  // a sight glass on the pot's flank, a drain cock
  for (let y = 66; y < 78; y++) { img.px(13, y, E.glass[1]); img.px(14, y, y > 70 ? E.ice[3] : E.glass[0]); img.px(15, y, E.glass[3]); } band(img, 11, 17, 64, 2, CU); band(img, 11, 17, 78, 2, CU); rod(img, 20, 100, 8, 104, CU, 3, 2); img.rect(5, 103, 4, 6, CU[5]);
  // the swan neck runs over to the worm tub: rivet bands along the arch, and the tub
  for (const [x, y] of [[84, 8], [108, 9], [132, 18], [144, 40]]) { img.rect(x - 3, y - 1, 7, 7, CU[4]); img.hline(x - 3, x + 3, y - 1, CU[6]); }
  tub(img, 148, 168, 56, 94, [0.08, 0.38, 0.68, 0.92], { bulge: 2, hoop: E.bronze, b: 3 }); block(img, 118, 72, 60, 5, OAK, 4, { hi: 1 }); img.hline(118, 177, 72, OAK[5]); for (let x = 122; x < 175; x++) img.px(x, 77, E.ice[x % 7 < 4 ? 2 : 3]);
  rod(img, 148, 70, 148, 82, CU, 3, 7); band(img, 142, 154, 70, 2, CU); rod(img, 178, 150, 192, 150, CU, 3, 4); img.rect(190, 146, 6, 10, CU[4]); img.vline(195, 146, 155, CU[6]);
  vessel(img, 204, [[152, 2], [156, 6], [166, 7], [167, 6]], 'amber', 160, { hl: false }); img.rect(196, 148, 16, 4, OAK[3]); img.hline(196, 211, 148, OAK[5]); for (let y = 157; y < 168; y++) img.px(203, y, E.glassG[2]);
  return { img: done(img), flames: [[40, 155]] }; }
// the athanor: a tall brick tower, its fire door glowing, a hopper on top, a flue to the vault and four draught ports
function athanor() { const W = 108, H = 206, img = new Img(W, H);
  brick(img, 12, 54, 84, 150, 9, E.earth, 3); for (const y of [54, 100, 150]) { block(img, 8, y, 92, 5, E.earth, 4, { hi: 2 }); img.hline(8, 99, y, E.hall[3]); } block(img, 4, 196, 100, 10, E.earth, 3, { hi: 1 }); block(img, 8, 189, 92, 8, E.earth, 4, { hi: 1 });
  // flue: a narrowing brick stack with an iron cap
  brick(img, 32, 4, 44, 52, 12, E.earth, 2); block(img, 28, 0, 52, 6, IR, 3, { hi: 1 }); img.hline(28, 79, 0, IR[5]); for (let x = 31; x < 78; x += 6) { img.px(x, 2, IR[1]); } block(img, 28, 52, 52, 4, E.earth, 4, { hi: 2 });
  for (let y = 8; y < 52; y++) img.px(36 + ((y >> 3) % 2), y, E.earth[1]);
  // the fire mouth: arched, glowing; a pair of draught ports above it with iron slides
  archOpen(img, 12, 54, 84, 150, 54, 160, 18, 188, 9); for (let y = 140; y < 188; y++) for (let x = 36; x < 72; x++) if (img.get(x, y) === E.deep[0]) { const d = Math.hypot(x - 54, (y - 184) * 1.1); img.px(x, y, d < 8 ? E.flame[3] : d < 15 ? E.flame[2] : d < 23 ? E.flame[1] : E.flame[0]); }
  for (let x = 37; x < 71; x += 4) img.vline(x, 172, 188, E.deep[1]); band(img, 35, 72, 186, 2, IR);
  for (const x of [26, 74]) { block(img, x, 112, 12, 8, IR, 3, { hi: 1 }); img.rect(x + 2, 115, 8, 2, E.flame[0]); img.hline(x + 2, x + 9, 115, E.flame[1]); }
  for (const x of [26, 74]) { block(img, x, 66, 12, 8, IR, 3, { hi: 1 }); img.px(x + 5, 69, IR[5]); } rod(img, 46, 128, 46, 140, IR, 3, 3); img.rect(42, 128, 12, 3, IR[4]);
  // the hopper on the shoulder: a copper funnel with a lid, for charging
  const sh = new Shape(W, H); sh.poly([[24, 30], [40, 30], [37, 52], [27, 52]], 1); sh.rect(26, 24, 16, 6, 2); render(img, sh, { 1: cy(CU, 3, { hi: 1 }), 2: bx(CU, 4, { hi: 1 }) }); img.px(33, 22, CU[6]); img.px(33, 21, CU[5]); img.px(34, 21, CU[4]); band(img, 26, 40, 40, 1, CU);
  // an iron ring around the tower waist and the sooty streaks that climb from the mouth
  for (const y of [86, 136]) { band(img, 11, 97, y, 3, IR); rivRow(img, 14, 94, y + 1, 7, IR); } for (let y = 30; y < 160; y += 1) { if (y % 2 === 0 && hash(y, 1, 8) > 0.2) img.px(63 + ((y >> 4) % 3), y, E.earth[1]); }
  return { img: done(img), flames: [[54, 178]] }; }
// a great tub with a paddle arm: oak staves with iron hoops, a post and crank, the paddle stirring a murky green mash
function vatPaddle() { const W = 150, H = 132, img = new Img(W, H);
  tub(img, 64, 130, 100, 78, [0.08, 0.35, 0.65, 0.9], { bulge: 3, hoop: E.iron, b: 3 }); block(img, 12, 50, 104, 5, OAK, 3, { hi: 2 }); img.hline(12, 115, 50, OAK[5]); for (let x = 14; x < 114; x++) img.px(x, 55, E.verdigris[x % 9 < 6 ? 1 : 0]); for (let x = 16; x < 112; x += 8) img.px(x, 52, E.verdigris[2]);
  for (const [x, y] of [[30, 56], [62, 58], [88, 56]]) { for (let k = 0; k < 4; k++) img.px(x + k, y + (k > 1 ? 1 : 0), E.verdigris[2]); } for (const x of [40, 74]) img.vline(x, 56, 70, E.verdigris[0]);
  // the post and the paddle arm
  postV(img, 126, 10, 8, 120, OAK, 3); block(img, 122, 126, 16, 6, OAK, 3, { hi: 1 }); block(img, 122, 4, 16, 8, OAK, 4, { hi: 1 }); rod(img, 126, 26, 40, 26, OAK, 3, 5); img.rect(120, 22, 12, 12, IR[3]); img.hline(120, 131, 22, IR[5]); rivRow(img, 122, 129, 26, 4, IR);
  rod(img, 52, 28, 52, 52, OAK, 3, 4); img.rect(48, 22, 8, 8, IR[3]); img.hline(48, 55, 22, IR[5]); img.px(51, 25, IR[5]); for (let x = 44; x < 62; x++) { img.px(x, 49, E.verdigris[x % 4 < 3 ? 1 : 2]); } img.px(47, 48, E.verdigris[1]); img.px(60, 48, E.verdigris[2]);
  // a hand crank on the post and a rope tie
  ringx(img, 136, 70, 8); rod(img, 132, 70, 143, 70, IR, 3, 2); img.rect(142, 62, 4, 14, OAK[4]); img.vline(145, 62, 75, OAK[5]); for (let y = 12; y < 30; y++) img.px(116, y, E.wax[y % 2]); img.rect(114, 28, 5, 3, OAK[4]);
  return done(img); }
function ringx(img, cx, cy0, r) { for (let a = 0; a < 90; a++) { const t = a / 90 * Math.PI * 2; img.px(Math.round(cx + Math.cos(t) * r), Math.round(cy0 + Math.sin(t) * r), IR[a < 30 || a > 75 ? 4 : 3]); } }
// crystal plinth: a stepped dark stone plinth with a cluster of pale teal crystals under three brass claw stays and a name band
function crystalPlinth() { const W = 100, H = 122, img = new Img(W, H);
  block(img, 8, 108, 84, 12, E.deep, 3, { hi: 1 }); block(img, 14, 94, 72, 14, E.deep, 4, { hi: 1 }); block(img, 20, 62, 60, 32, E.deep, 3, { hi: 1 }); block(img, 16, 56, 68, 7, E.deep, 4, { hi: 2 }); img.hline(16, 83, 56, E.deep[5]);
  for (let x = 24; x < 78; x += 12) { img.vline(x, 66, 92, E.deep[2]); } img.rect(36, 72, 28, 10, E.bronze[2]); img.hline(36, 63, 72, E.bronze[4]); img.hline(40, 59, 76, E.bronze[0]); img.hline(40, 56, 78, E.bronze[0]); rivRow(img, 38, 60, 73, 20, CU);
  heap(img, 50, 56, 32, 10, E.deep, 2, { chunk: 1, seed: 9 }); const P = [[30, 52, 8, 34, 3, 2], [40, 50, 10, 50, 3, 1], [52, 52, 9, 62, 4, -1], [62, 52, 8, 44, 3, -2], [72, 52, 7, 28, 3, 1], [47, 48, 6, 24, 2, 3], [57, 50, 6, 32, 3, -3]];
  for (const [x, yb, w, h, c, lean] of P) prism(img, x - (w >> 1), yb, w, h, E.ice, c, lean); for (const [x, y, l] of [[44, 14, 14], [53, 4, 18]]) img.vline(x, y, y + l, E.ice[6]);
  for (const x of [26, 74]) { rod(img, x, 52, x + (x < 50 ? 6 : -6), 28, CU, 3, 2); } img.px(32, 27, CU[6]); img.px(68, 27, CU[6]); return done(img); }
export const ITEMS = [
  { k: 'great_still', title: 'The great still: brick furnace, copper onion pot, head and swan neck to a worm tub', at: 'floor', paint: greatStill },
  { k: 'athanor_tower', title: 'The athanor: a brick tower furnace with a glowing arch mouth, draught ports and a copper hopper', at: 'floor', paint: athanor },
  { k: 'vat_paddle', title: 'Hooped oak vat of green mash with a post-mounted paddle arm and crank', at: 'floor', paint: vatPaddle },
  { k: 'crystal_plinth', title: 'Stepped dark plinth with a cluster of teal crystals in brass stays', at: 'floor', paint: crystalPlinth },
];
