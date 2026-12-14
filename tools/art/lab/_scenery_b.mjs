// Laboratory scenery B: floor pieces 2.
import { HP } from '../deco/_brush.mjs';
import { Img, Shape, render, idx, hash, E, I, Z, block, done, bx, cy, cH, ba, rod, postV, beamH, CU, VG, IR, OAK, SOOT, BRK, DK, vessel, flaskPts, bottlePts, beakerPts, cork, band, top, brick, tub, heap, prism, gauge, cord } from './_scenery_kit.mjs';

// small three-footed iron cauldron, cold, with a skin of crust inside
function smallCauldron() { const img = new Img(34, 28), sh = new Shape(34, 28);
  sh.ell(17, 13, 14, 9, 1); sh.rect(3, 4, 28, 3, 2); sh.poly([[7, 20], [11, 20], [8, 27], [5, 27]], 3); sh.poly([[23, 20], [27, 20], [29, 27], [26, 27]], 3); sh.poly([[14, 21], [20, 21], [19, 27], [15, 27]], 3);
  render(img, sh, { 1: ba(IR, 3), 2: cH(IR, 3), 3: cy(IR, 2) }); img.hline(4, 29, 4, IR[5]); img.hline(5, 28, 5, IR[4]); for (let x = 5; x < 29; x++) img.px(x, 6, IR[0]);
  for (const [x, y] of [[2, 8], [31, 8]]) { img.rect(x, y - 2, 2, 6, IR[3]); img.px(x + 1, y - 2, IR[5]); } for (let x = 8; x < 26; x += 5) img.px(x, 5, E.earth[3]); return done(img); }
// stone mortar and pestle on a log block, the pestle leaning in the bowl
function mortarBlock() { const img = new Img(34, 36); const sh = new Shape(34, 36);
  sh.rect(5, 24, 24, 12, 1); sh.poly([[4, 10], [30, 10], [27, 18], [24, 24], [10, 24], [7, 18]], 2);
  render(img, sh, { 1: cy(OAK, 3, { hi: 1 }), 2: cy(E.stone, 3, { hi: 1 }) }); img.hline(5, 28, 24, OAK[5]); for (let y = 27; y < 35; y += 3) img.hline(7, 12, y, OAK[2]); img.ell && 0;
  for (let i = 8; i < 26; i++) { img.px(i, 10, E.stone[6]); img.px(i, 11, E.deep[2]); } img.hline(9, 24, 12, E.stone[1]);
  rod(img, 20, 11, 28, 0, E.stone, 4, 3); img.rect(26, 0, 4, 3, E.stone[5]); img.px(29, 0, E.stone[7]); img.hline(8, 13, 17, E.stone[2]); img.hline(10, 14, 20, E.stone[2]); return done(img); }
// umbrella-stand drum holding rolled diagrams, tied with cord
function diagramRolls() { const img = new Img(28, 42); for (const [x, h, c, tilt] of [[8, 38, 2, 2], [12, 34, 1, -1], [16, 40, 2, 3], [20, 36, 1, -2]]) { for (let j = 0; j < h - 14; j++) { const sx = Math.round(tilt * j / 20); for (let i = 0; i < 3; i++) img.px(x + sx - 1 + i, 3 + (40 - h) + j + 0, E.wax[i === 2 ? 2 : i === 0 ? 0 : 1]); } img.px(x + tilt, 8 + 40 - h, E.earth[3]); img.hline(x - 1 + tilt, x + 1 + tilt, 12 + 40 - h, E.earth[2]); }
  tub(img, 14, 41, 19, 24, [0.18, 0.75], { R: E.bronze, b: 2, bulge: 1, hoop: E.iron }); for (const y of [20, 31]) img.hline(6, 23, y, CU[1]); img.hline(5, 24, 17, CU[5]); return done(img); }
// sack of lab salt, slumped, tied at the neck, a spill in front
function saltSack() { const img = new Img(34, 32); const sh = new Shape(34, 32); sh.poly([[9, 6], [22, 6], [27, 12], [30, 22], [29, 30], [4, 30], [3, 22], [6, 12]], 1); sh.poly([[11, 0], [20, 0], [21, 6], [10, 6]], 2);
  render(img, sh, { 1: { R: E.wax, b: 1, mode: 'cyl', hi: 1 }, 2: cy(E.wax, 0) });
  img.hline(10, 21, 5, E.earth[4]); img.hline(10, 21, 6, E.earth[3]); for (const [x, y, l] of [[8, 14, 7], [14, 18, 9], [10, 24, 8]]) img.hline(x, x + l, y, E.wax[0]); img.vline(24, 12, 26, E.wax[2]); img.vline(25, 14, 24, E.wax[2]); img.rect(12, 17, 8, 5, E.earth[3]); img.hline(12, 19, 17, E.earth[4]); img.hline(13, 18, 19, E.earth[2]); img.hline(14, 17, 21, E.earth[2]);
  heap(img, 17, 31, 6, 2, E.wax, 1); return done(img); }
// funnel rack: a trestle with three copper funnels hung on pegs and a stack of filters
function funnelRack() { const img = new Img(40, 46); postV(img, 3, 2, 3, 43, OAK, 3); postV(img, 34, 2, 3, 43, OAK, 3); block(img, 2, 0, 36, 4, OAK, 4, { hi: 1 }); block(img, 1, 42, 38, 4, OAK, 3, { hi: 1 }); block(img, 4, 20, 32, 3, OAK, 3, { hi: 1 });
  for (const [x, w, h] of [[10, 8, 14], [20, 9, 18], [30, 6, 12]]) { const sh = new Shape(40, 46); sh.poly([[x - w / 2, 5], [x + w / 2, 5], [x + 1, 5 + h * 0.55], [x - 1, 5 + h * 0.55]], 1); sh.rect(x - 1, 5 + h * 0.55, 2, h * 0.45, 2); render(img, sh, { 1: cy(CU, 3, { hi: 1 }), 2: cy(CU, 3) }); img.px(x, 4, IR[4]); img.hline(x - w / 2, x + w / 2 - 1, 5, CU[6]); }
  for (let k = 0; k < 4; k++) { const x = 8 + k * 6; img.hline(x, x + 4, 40 - k, E.wax[1]); img.hline(x, x + 4, 41 - k, E.wax[0]); } img.px(10, 14, VG[1]); img.px(21, 18, VG[1]); return done(img); }
// straw-wrapped demijohn, corked, a wicker cage
function demijohn() { const img = new Img(30, 38); vessel(img, 15, flaskPts(24, 11, 3, 4), 'green', 17, { hl: false }); cork(img, 15, 2, 2, 3);
  for (let y = 13; y < 36; y++) for (let x = 3; x < 28; x++) { const u = (x - 15) / 11.8, v = (y - 24) / 11.8; if (u * u + v * v > 1) continue; const l = u * 0.5 - v * 0.4, d = (x + y) % 6; if (d < 3 || (x - y + 60) % 6 === 0) img.px(x, y, E.gold[l > 0.35 ? 2 : l > -0.15 ? 1 : 0]); else img.px(x, y, E.gold[0]); }
  img.hline(10, 20, 11, E.gold[1]); for (let y = 8; y < 13; y++) { img.px(12, y, E.gold[1]); img.px(18, y, E.gold[2]); } return done(img); }
// trestle bench with a rack of test tubes and two beakers
function tubeTable() { const img = new Img(46, 42); for (const x of [3, 38]) { postV(img, x, 20, 4, 21, OAK, 3); rod(img, x + 2, 24, x + (x < 20 ? 8 : -4), 40, OAK, 2, 2); } top(img, 0, 17, 46, 4, OAK, 4); img.hline(4, 41, 22, OAK[1]); img.hline(1, 44, 17, OAK[5]);
  block(img, 5, 12, 20, 2, OAK, 3, { hi: 1 }); for (const x of [6, 22]) block(img, x, 14, 2, 3, OAK, 3); block(img, 4, 8, 22, 2, OAK, 3, { hi: 1 });
  for (let k = 0; k < 5; k++) vessel(img, 7 + k * 4, [[3, 1.5], [10, 1.5], [12, 1]], ['green', 'amber', null, 'teal', 'violet'][k], k === 2 ? 99 : 6 + (k % 2), { hl: false });
  vessel(img, 33, beakerPts(17, 9, 3), 'teal', 12, { hl: false }); vessel(img, 41, beakerPts(17, 6, 2), null, 99, { hl: false }); return done(img); }
// cold spirit burner on an iron tripod: gauze, a bare round flask on it, the lamp below
function burnerTripod() { const img = new Img(30, 40); for (const [x, c] of [[5, 2], [14, 1], [23, 3]]) rod(img, x + 3 - (x < 10 ? 1 : x > 20 ? -2 : 0), 18, x < 10 ? 3 : x > 20 ? 26 : 14, 39, IR, c, 2); block(img, 5, 18, 21, 2, IR, 3, { hi: 1 }); for (let x = 7; x < 25; x += 2) img.px(x, 19, IR[1]);
  vessel(img, 15, flaskPts(14, 7, 2, 0), 'amber', 11, { hl: false }); cork(img, 15, -1 + 1, 1.5, 2);
  vessel(img, 15, [[29, 2], [30, 5], [37, 5], [38, 4]], 'dark', 32, { hl: false }); block(img, 13, 25, 4, 5, CU, 3); img.px(15, 24, E.wax[1]); img.hline(12, 17, 38, CU[3]); return done(img); }
// a shard of pale crystal standing in a dark clinker mound: teal, dim, not a gem
function glowShard() { const img = new Img(26, 32); heap(img, 13, 31, 11, 8, E.deep, 2, { chunk: 1, seed: 9 }); prism(img, 9, 26, 5, 20, E.ice, 3, 1); prism(img, 14, 26, 6, 26, E.ice, 3, -1); prism(img, 19, 28, 4, 14, E.ice, 2, 1); img.vline(16, 8, 18, E.ice[5]); img.vline(11, 14, 20, E.ice[5]); return done(img); }
// coat-post with a leather apron and gloves hung, a hat peg bare
function apronPost() { const img = new Img(26, 62); postV(img, 11, 4, 4, 54, OAK, 3); block(img, 4, 58, 18, 4, OAK, 3, { hi: 1 }); for (const [x, y] of [[7, 4], [15, 4], [8, 14], [16, 14]]) { block(img, x, y, 3, 2, OAK, 4); }
  block(img, 9, 2, 8, 3, OAK, 4, { hi: 1 }); const sh = new Shape(26, 62); sh.poly([[5, 14], [20, 14], [22, 20], [21, 45], [4, 45], [3, 20]], 1); render(img, sh, { 1: cy(HP.leather, 2, { hi: 1 }) });
  img.hline(5, 20, 14, HP.leather[4]); img.rect(8, 26, 9, 8, HP.leather[1]); img.hline(8, 16, 26, HP.leather[3]); img.vline(12, 17, 25, HP.leather[1]); img.vline(8, 27, 44, HP.leather[3]); img.vline(19, 22, 43, HP.leather[5]); for (const x of [5, 6]) img.vline(x, 20, 44, HP.leather[1]);
  block(img, 3, 10, 20, 3, OAK, 5, { hi: 1 }); img.px(2, 11, OAK[3]); img.px(23, 11, OAK[3]); for (const x of [8, 16]) img.px(x, 14, OAK[1]);
  img.hline(9, 15, 19, HP.leather[1]); for (const [x, y] of [[9, 40], [16, 40]]) { img.px(x, y, HP.leather[1]); img.px(x + 1, y, HP.leather[4]); }
  for (let j = 0; j < 8; j++) { img.px(21 + (j > 5 ? 1 : 0), 16 + j, HP.leather[j % 3 === 0 ? 2 : 3]); img.px(22 + (j > 5 ? 1 : 0), 16 + j, HP.leather[4]); } img.rect(20, 24, 4, 5, HP.leather[3]); img.hline(20, 23, 24, HP.leather[5]); img.vline(23, 25, 28, HP.leather[2]); return done(img); }
export const ITEMS = [
  { k: 'cauldron_small', title: 'Small three-footed iron cauldron, cold and crusted', at: 'floor', paint: smallCauldron },
  { k: 'mortar_block', title: 'Stone mortar and pestle on an oak log block', at: 'floor', paint: mortarBlock },
  { k: 'diagram_drum', title: 'Copper drum of rolled and tied diagrams', at: 'floor', paint: diagramRolls },
  { k: 'salt_sack', title: 'Slumped sack of lab salt with a spill', at: 'floor', paint: saltSack },
  { k: 'funnel_rack', title: 'Trestle frame hung with copper funnels and filter papers', at: 'floor', paint: funnelRack },
  { k: 'demijohn', title: 'Straw-caged demijohn of green liquor', at: 'floor', paint: demijohn },
  { k: 'tube_table', title: 'Small trestle bench with a test-tube rack and beakers', at: 'floor', paint: tubeTable },
  { k: 'spirit_tripod', title: 'Cold spirit lamp under an iron tripod and flask', at: 'floor', paint: burnerTripod },
  { k: 'shard_mound', title: 'Pale teal crystal shards standing in black clinker', at: 'floor', paint: glowShard },
  { k: 'apron_post', title: 'Coat-post with a scorched leather apron and gloves', at: 'floor', paint: apronPost },
];
