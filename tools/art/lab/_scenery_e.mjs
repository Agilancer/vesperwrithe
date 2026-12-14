// Laboratory scenery E: wall pieces 1.
import { HP } from '../deco/_brush.mjs';
import { Img, Shape, render, idx, hash, E, I, Z, block, done, bx, cy, cH, ba, rod, postV, beamH, CU, VG, IR, OAK, SOOT, BRK, DK, vessel, flaskPts, bottlePts, beakerPts, cork, band, top, brick, tub, heap, prism, gauge, flame, chainV, cord } from './_scenery_kit.mjs';

// narrow plank shelf on two corbels, a row of stoppered vials
function vialShelf() { const img = new Img(44, 26); for (let k = 0; k < 7; k++) { const x = 5 + k * 5, h = 8 + (k * 3) % 4; vessel(img, x, [[16 - h, 1.5], [17 - h + 3, 2], [16, 2]], ['green', 'amber', null, 'teal', 'amber', 'violet', null][k], 16 - h + 5, { hl: false }); cork(img, x, 16 - h - 1, 1, 2); }
  top(img, 0, 17, 44, 4, OAK, 4); img.hline(1, 42, 17, OAK[5]); for (const x of [4, 36]) { block(img, x, 21, 4, 3, OAK, 3); img.px(x, 24, OAK[1]); img.px(x + 1, 25, OAK[0]); img.vline(x + 1, 21, 25, OAK[2]); } return done(img); }
// copper pipe elbow out of the wall, a clamped joint, a bead of liquor dripping to a drop
function pipeElbow() { const img = new Img(34, 44); block(img, 0, 2, 5, 14, CU, 3, { hi: 1 }); img.px(2, 5, CU[6]); img.px(2, 12, CU[1]); const sh = new Shape(34, 44); sh.rect(5, 6, 17, 6, 1); sh.rect(18, 6, 6, 30, 1); render(img, sh, { 1: cy(CU, 3, { hi: 1 }) });
  block(img, 4, 4, 3, 10, CU, 4, { hi: 1 }); block(img, 16, 4, 3, 10, CU, 4, { hi: 1 }); band(img, 16, 25, 28, 3, CU); img.hline(16, 25, 28, CU[6]); for (let y = 14; y < 26; y += 4) img.px(23, y, CU[6]); img.px(19, 18, VG[1]); img.px(20, 19, VG[1]); img.px(19, 20, VG[0]); img.px(20, 21, VG[0]); img.px(18, 34, VG[1]); img.px(19, 35, VG[0]);
  block(img, 19, 38, 4, 2, E.verdigris, 1); img.px(20, 41, E.ice[3]); img.px(20, 42, E.ice[4]); return done(img); }
// round pressure gauge on a short pipe, needle in the red, a brass nut
function gaugeWall() { const img = new Img(26, 36); block(img, 9, 20, 8, 16, CU, 3, { hi: 1 }); block(img, 7, 32, 12, 4, CU, 4, { hi: 1 }); gauge(img, 13, 11, 10, 0.78, E.wax); block(img, 11, 19, 4, 3, CU, 4); return done(img); }
// leather apron and gloves hung from a bracket peg
function apronGloves() { const img = new Img(46, 58); const sh = new Shape(46, 58);
  // apron: a narrow bib, then a broad skirt; neck strap loops over the left peg; waist ties dangle
  sh.poly([[11, 8], [22, 8], [23, 22], [29, 24], [31, 54], [3, 54], [5, 24], [10, 22]], 1); render(img, sh, { 1: cy(HP.leather, 2, { hi: 1 }) });
  img.hline(11, 21, 8, HP.leather[4]); img.hline(4, 30, 24, HP.leather[1]); img.hline(5, 29, 25, HP.leather[3]); img.rect(9, 34, 10, 8, HP.leather[1]); img.hline(9, 18, 34, HP.leather[3]); img.vline(18, 35, 41, HP.leather[0]); img.hline(9, 18, 42, HP.leather[3]); img.vline(27, 28, 52, HP.leather[4]); img.vline(5, 26, 52, HP.leather[1]); for (const x of [7, 14, 21]) img.px(x, 52, HP.leather[1]);
  block(img, 9, 2, 12, 3, OAK, 4, { hi: 1 }); img.px(14, 1, OAK[5]); rod(img, 12, 6, 12, 3, HP.leather, 3, 1); rod(img, 20, 6, 20, 3, HP.leather, 3, 1);
  for (const [x, y] of [[4, 24], [30, 24]]) { rod(img, x, y, x - 1, y + 8, HP.leather, 3, 1); img.px(x - 1, y + 9, HP.leather[1]); }
  block(img, 36, 2, 9, 3, OAK, 4, { hi: 1 }); img.px(40, 1, OAK[5]);
  for (const [x, c] of [[36, 3], [41, 4]]) { img.rect(x, 5, 4, 3, E.wax[1]); img.hline(x, x + 3, 5, E.wax[2]); const g = new Shape(46, 58); g.poly([[x, 8], [x + 4, 8], [x + 4, 20], [x + 5, 24], [x + 4, 28], [x, 28], [x - 1, 18]], 1); render(img, g, { 1: cy(HP.leather, c, { hi: 1 }) }); img.hline(x, x + 3, 8, HP.leather[4]); img.vline(x + 1, 12, 26, HP.leather[1]); }
  return done(img); }
// black-painted chalk board: slate in an oak frame with chalked circles, arcs and a glyph row (shapes only)
function chalkBoard() { const img = new Img(60, 44); block(img, 0, 0, 60, 44, OAK, 3, { hi: 1 }); img.rect(4, 4, 52, 36, E.deep[1]); for (let x = 4; x < 56; x++) img.px(x, 39, E.deep[0]); img.hline(4, 55, 4, E.deep[0]); img.vline(4, 4, 39, E.deep[0]);
  const ch = E.wax[1], cd = E.wax[0]; const circ = (cx, cy0, r, c) => { for (let a = 0; a < 80; a++) { const t = a / 80 * Math.PI * 2; img.px(Math.round(cx + Math.cos(t) * r), Math.round(cy0 + Math.sin(t) * r), c); } };
  circ(18, 20, 11, ch); circ(18, 20, 7, cd); for (let k = 0; k < 5; k++) { const t = -Math.PI / 2 + k * Math.PI * 0.8; img.line(Math.round(18 + Math.cos(t) * 11), Math.round(20 + Math.sin(t) * 11), Math.round(18 + Math.cos(t + Math.PI * 0.8) * 11), Math.round(20 + Math.sin(t + Math.PI * 0.8) * 11), cd); }
  for (let k = 0; k < 6; k++) { const x = 34 + k * 4; img.vline(x, 8, 11, ch); img.hline(x - 1, x + 1, 8 + (k % 3), cd); img.px(x + 1, 11, ch); } img.hline(33, 54, 15, cd); for (let k = 0; k < 5; k++) { img.line(36 + k * 4, 21, 38 + k * 4, 29, ch); img.px(34 + k * 4, 30, cd); } img.hline(34, 52, 34, cd); img.px(52, 33, ch); img.px(53, 34, ch);
  img.rect(8, 41, 7, 2, E.wax[2]); img.rect(44, 41, 10, 2, E.wax[1]); img.hline(44, 53, 41, E.wax[2]); for (const x of [10, 12]) img.px(x, 29, cd); return done(img); }
// cabinet of small drawers with brass pulls and card holders (glyph cards)
function drawerCabinet() { const img = new Img(46, 64); block(img, 0, 0, 46, 64, OAK, 2, { hi: 1 }); for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const x = 3 + c * 14, y = 3 + r * 10; block(img, x, y, 13, 9, OAK, 3 + ((r * 3 + c) % 3 === 0 ? 1 : 0), { hi: 1 }); img.rect(x + 4, y + 1, 6, 3, E.wax[hash(r, c, 3) > 0.3 ? 1 : 2]); img.hline(x + 4, x + 9, y + 1, E.wax[2]); img.hline(x + 5, x + 8, y + 2, E.earth[3]); img.rect(x + 5, y + 5, 4, 2, CU[4]); img.hline(x + 5, x + 8, y + 5, CU[6]); img.px(x + 6, y + 6, CU[1]); }
  img.hline(0, 45, 0, OAK[5]); for (const [x, y] of [[8, 53], [30, 33]]) { img.px(x, y, VG[1]); } return done(img); }
// iron wall bracket carrying a glass-chimney oil lamp; flame inside
function bracketLamp() { const img = new Img(26, 48); block(img, 0, 20, 4, 14, IR, 3, { hi: 1 }); rod(img, 3, 28, 15, 28, IR, 3, 3); rod(img, 3, 33, 13, 28, IR, 3, 2); block(img, 8, 26, 14, 3, CU, 3, { hi: 1 }); block(img, 10, 22, 10, 4, CU, 4, { hi: 1 });
  vessel(img, 15, [[8, 3], [11, 4.5], [16, 5], [22, 4.5]], null, 99, { glass: E.glass, hl: true, hy: 12, hlen: 4 }); for (let y = 14; y < 22; y++) for (let x = 12; x < 19; x++) if (img.a(x, y) && img.get(x, y) === E.glass[0]) img.px(x, y, E.glassG[0]); img.rect(10, 4, 10, 2, CU[4]); img.hline(10, 19, 4, CU[6]); block(img, 12, 1, 6, 3, CU, 3, { hi: 1 });
  img.px(15, 19, E.glassG[2]); img.px(15, 20, E.glassG[1]); img.px(14, 20, E.glassG[0]); img.px(16, 20, E.glassG[0]); return { img: done(img), flames: [[15, 15]] }; }
// copper funnel hung up on a hook by its spout
function funnelHung() { const img = new Img(26, 40); img.rect(10, 1, 6, 3, IR[3]); img.hline(10, 15, 1, IR[5]); img.px(12, 4, IR[4]); img.px(13, 5, IR[3]); const sh = new Shape(26, 40); sh.poly([[2, 6], [24, 6], [15, 24], [11, 24]], 1); sh.rect(11, 24, 4, 14, 2); render(img, sh, { 1: cy(CU, 3, { hi: 1 }), 2: cy(CU, 3) }); img.hline(2, 23, 6, CU[6]); img.hline(3, 22, 7, CU[1]); img.rect(10, 7, 6, 0, 0); band(img, 5, 21, 14, 1, CU); img.px(5, 10, VG[1]); img.px(6, 11, VG[0]); img.px(13, 36, CU[1]); img.hline(11, 14, 37, CU[2]); img.rect(12, 3, 2, 3, CU[3]); return done(img); }
// tap and basin: a copper tap on a short pipe over a shallow stone sink, a drain
function tapBasin() { const img = new Img(40, 40); block(img, 0, 6, 5, 6, CU, 3, { hi: 1 }); rod(img, 4, 8, 14, 8, CU, 3, 4); block(img, 13, 6, 5, 10, CU, 4, { hi: 1 }); img.rect(14, 1, 3, 5, IR[4]); img.hline(11, 19, 1, IR[5]); img.vline(15, 16, 20, E.ice[3]); img.px(15, 21, E.ice[5]);
  const sh = new Shape(40, 40); sh.poly([[3, 26], [37, 26], [34, 38], [6, 38]], 1); render(img, sh, { 1: cy(E.stone, 3, { hi: 1 }) }); img.hline(3, 36, 26, E.stone[6]); for (let x = 7; x < 33; x++) img.px(x, 28, E.deep[2]); img.px(15, 26, E.ice[4]); for (let k = 0; k < 3; k++) img.px(14 + k, 31, E.ice[2 + (k & 1)]); img.px(35, 32, E.verdigris[1]); img.px(35, 33, E.verdigris[0]); return done(img); }
// a bunch of dried herbs tied and hung head-down from a nail
function herbBunch() { const img = new Img(22, 40); img.px(11, 0, IR[4]); img.px(11, 1, IR[3]); img.hline(8, 14, 2, IR[2]); cordv(img, 11, 2, 10); for (let k = 0; k < 9; k++) { const x0 = 4 + k * 1.6, len = 18 + hash(k, 2, 1) * 9; for (let j = 0; j < len; j++) { const t = j / len, x = Math.round(11 + (x0 - 11) * t * (0.5 + t)), c = j % 5 === 2 ? E.verdigris[1] : E.verdigris[0 + (k % 2)]; img.px(x, 10 + j, hash(k, j, 6) > 0.8 ? E.gold[0] : j > len * 0.55 ? E.verdigris[hash(k, j, 2) > 0.5 ? 1 : 0] : c); if (j > len * 0.5 && j % 3 === 0) img.px(x + (k % 2 ? 1 : -1), 10 + j, E.verdigris[1]); } }
  img.rect(9, 9, 5, 3, E.wax[0]); img.hline(9, 13, 9, E.wax[1]); return done(img); }
function cordv(img, x, y0, y1) { for (let y = y0; y < y1; y++) img.px(x, y, E.wax[y % 2 ? 0 : 1]); }
export const ITEMS = [
  { k: 'vial_shelf', title: 'Narrow plank shelf of stoppered vials on two corbels', at: 'wall', paint: vialShelf },
  { k: 'pipe_elbow', title: 'Copper pipe elbow from the wall with a clamped, weeping joint', at: 'wall', paint: pipeElbow },
  { k: 'gauge_wall', title: 'Round pressure gauge on a short copper stem', at: 'wall', paint: gaugeWall },
  { k: 'apron_gloves', title: 'Leather apron with bib, neck strap and ties on a peg; gloves hung by their cuffs', at: 'wall', paint: apronGloves },
  { k: 'chalk_board', title: 'Framed slate chalked with circles and glyph rows', at: 'wall', paint: chalkBoard },
  { k: 'drawer_cabinet', title: 'Cabinet of eighteen small drawers with brass pulls and cards', at: 'wall', paint: drawerCabinet },
  { k: 'bracket_lamp', title: 'Iron bracket oil lamp with a glass chimney', at: 'wall', paint: bracketLamp },
  { k: 'funnel_hung', title: 'Copper funnel hung on a hook by its spout', at: 'wall', paint: funnelHung },
  { k: 'tap_basin', title: 'Copper tap over a shallow stone sink', at: 'wall', paint: tapBasin },
  { k: 'herb_bunch', title: 'Bunch of dried herbs tied and hung from a nail', at: 'wall', paint: herbBunch },
];
