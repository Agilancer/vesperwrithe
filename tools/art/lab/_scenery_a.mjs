// Laboratory scenery A: floor pieces 1 (seats, vessels, tubs).
import { Img, Shape, render, idx, hash, E, I, block, mk, done, bx, cy, cH, ba, rod, postV, beamH, CU, VG, IR, OAK, SOOT, BRK, DK, vessel, flaskPts, bottlePts, beakerPts, cork, band, top, brick, tub, heap, lumps2, prism, gauge } from './_scenery_kit.mjs';
import { dn, up } from '../deco/_brush.mjs';

// round three-board stool, 18 tall, scorched on the seat
function stoolRound() { const img = new Img(24, 20); top(img, 1, 0, 22, 3, OAK, 4);
  for (const x of [3, 18]) postV(img, x, 3, 3, 16, OAK, 3); img.hline(4, 20, 10, OAK[2]); img.hline(4, 20, 11, OAK[3]); img.hline(5, 9, 1, OAK[2]); img.hline(14, 17, 1, SOOT[3]); img.hline(6, 8, 2, SOOT[2]); return done(img); }
// three-legged stool of splayed legs
function stoolTripod() { const img = new Img(26, 22); top(img, 3, 0, 20, 3, OAK, 4); for (const [x0, x1, c] of [[5, 2, 3], [13, 13, 2], [20, 23, 4]]) rod(img, x0 + 1, 3, x1 + 1, 21, OAK, c, 2); rod(img, 7, 12, 19, 12, OAK, 3, 1); img.hline(6, 12, 1, OAK[5]); return done(img); }
// tall ring stand: heavy iron foot, rod, two rings and a clamp arm
function ringStand() { const img = new Img(34, 52); block(img, 4, 47, 24, 4, IR, 3, { hi: 1 }); img.hline(4, 27, 48, IR[1]); rod(img, 10, 46, 10, 2, IR, 3, 3);
  for (const [y, w] of [[34, 15], [14, 12]]) { block(img, 11, y, 4, 3, IR, 3); for (let a = 0; a < 14; a++) { const x = 14 + a, dy = Math.round(Math.sin(a / 13 * Math.PI) * 3); img.px(x + 1, y + dy, IR[a > 7 ? 5 : 4]); img.px(x + 1, y + 1 + dy, IR[2]); } img.hline(14 + 13, 14 + 15, y, IR[4]); }
  block(img, 10, 22, 12, 3, IR, 3); img.px(21, 21, IR[5]); img.px(21, 25, IR[1]); img.rect(22, 21, 5, 5, CU[3]); img.hline(22, 26, 21, CU[5]); img.px(25, 23, CU[1]); return done(img); }
// iron slag bucket: tapering pail, bail, dull clinker heaped
function slagBucket() { const img = new Img(28, 28); heap(img, 14, 9, 9, 5, E.hall, 2, { chunk: 1, seed: 5 }); for (const [x, y] of [[9, 6], [17, 5]]) img.px(x, y, E.stone[4]); const sh = new Shape(28, 28); sh.poly([[3, 8], [25, 8], [22, 26], [6, 26]], 1); render(img, sh, { 1: cy(IR, 3, { hi: 1 }) });
  img.hline(3, 24, 8, IR[5]); img.hline(5, 22, 15, IR[2]); img.hline(5, 22, 16, IR[3]); img.hline(6, 21, 25, IR[0]); for (let a = 0; a < 18; a++) { const x = 3 + a, y = 5 - Math.round(Math.sin(a / 17 * Math.PI) * 5); img.px(x + 3, y, IR[4]); } return done(img); }
// copper coal scuttle: flared body, a lip and a hand grip, coal heaped in it
function coalScuttle() { const img = new Img(34, 30); heap(img, 14, 12, 10, 6, E.deep, 2, { chunk: 1, seed: 2 }); const sh = new Shape(34, 30);
  sh.poly([[4, 12], [24, 12], [26, 17], [24, 27], [6, 27], [4, 17]], 1); sh.poly([[24, 12], [31, 16], [31, 19], [25, 19]], 2); sh.rect(5, 27, 20, 2, 3); render(img, sh, { 1: cy(CU, 3, { hi: 1 }), 2: bx(CU, 2), 3: bx(CU, 1) });
  img.hline(4, 24, 12, CU[6]); band(img, 5, 25, 20, 2); for (const x of [8, 13, 18, 23]) img.px(x, 21, CU[2]); for (let k = 0; k < 6; k++) img.px(27 + k % 3, 12 + k % 2, CU[k > 2 ? 4 : 3]); img.px(10, 17, VG[1]); img.px(11, 18, VG[1]); img.px(11, 24, VG[1]); img.px(12, 25, VG[0]); return done(img); }
// rack of long tongs and pokers on a standing frame
function tongsRack() { const img = new Img(34, 46); postV(img, 2, 4, 3, 41, OAK, 3); postV(img, 29, 4, 3, 41, OAK, 3); block(img, 1, 1, 32, 4, OAK, 4, { hi: 1 }); block(img, 0, 42, 8, 4, OAK, 3); block(img, 26, 42, 8, 4, OAK, 3);
  img.hline(5, 28, 22, OAK[3]); img.hline(5, 28, 23, OAK[1]);
  for (const [x, len, k] of [[8, 34, 0], [13, 30, 1], [18, 36, 0], [23, 28, 2]]) { rod(img, x, 6, x, 6 + len, IR, 3, 2); if (k !== 2) { img.px(x + 2, 6 + len - 1, IR[4]); img.px(x - 1, 6 + len - 2, IR[2]); } else { img.px(x - 1, 6 + len, IR[4]); img.px(x, 6 + len + 1, IR[3]); img.px(x + 1, 6 + len, IR[4]); }
    img.rect(x - 1, 6, 4, 2, IR[4]); } img.px(8, 5, IR[5]); return done(img); }
// ash heap with a dead cinder and a few scorched pieces
function ashPile() { const img = new Img(40, 14); heap(img, 20, 13, 18, 11, E.stone, 2, { chunk: 1, seed: 7 }); heap(img, 25, 12, 8, 6, E.hall, 1, { chunk: 1, seed: 2 });
  for (const [x, y] of [[8, 11], [30, 10], [14, 9]]) { img.rect(x, y, 3, 2, E.deep[2]); img.px(x + 2, y, E.deep[4]); } return done(img); }
// heap of broken green and blue glass sherds, edges catching light
function glassHeap() { const img = new Img(36, 20); heap(img, 18, 19, 17, 8, E.deep, 1, { chunk: 1, seed: 3 }); heap(img, 18, 16, 15, 11, E.glass, 1, { chunk: 1, seed: 11 }); for (let x = 5; x < 31; x += 4) img.hline(x, x + 1, 17, E.deep[0]);
  for (const [x, y, w] of [[8, 14, 5], [15, 9, 4], [22, 12, 6], [28, 15, 4], [12, 6, 3]]) { img.hline(x, x + w - 1, y, E.glass[4]); img.px(x + w - 1, y + 1, E.glass[3]); img.px(x, y + 1, E.glass[1]); }
  for (const [x, y] of [[10, 12], [24, 10], [19, 15]]) { img.px(x, y, E.verdigris[2]); img.px(x + 1, y, E.verdigris[1]); } return done(img); }
// wooden bottle crate, straw sticking out and glass necks with corks
function bottleCrate() { const img = new Img(34, 28); for (let k = 0; k < 5; k++) { const x = 4 + k * 5, h = 9 + (k % 2) * 2; vessel(img, x + 2, bottlePts(10, h, 2, 1, 4), k === 2 ? 'amber' : k % 2 ? 'green' : null, 8, { hl: false }); cork(img, x + 2, 10 - h - 1, 1); }
  for (let x = 3; x < 31; x++) { img.px(x, 9 + (x % 3 === 0 ? 1 : 0), E.gold[1]); img.px(x + 1, 10, E.gold[2]); }
  block(img, 1, 11, 32, 16, OAK, 3, { hi: 1 }); img.hline(2, 31, 16, OAK[1]); img.hline(2, 31, 21, OAK[1]); for (const x of [1, 30]) block(img, x, 11, 3, 16, OAK, 4); img.hline(5, 12, 13, OAK[5]); img.hline(18, 24, 18, OAK[4]); img.rect(11, 22, 12, 3, E.wax[1]); img.hline(11, 22, 22, E.wax[2]); img.hline(13, 19, 24, E.earth[3]); return done(img); }
// round wicker basket of jars packed in straw
function strawJars() { const img = new Img(34, 32); for (const [x, h, l] of [[8, 11, 'teal'], [17, 14, null], [26, 12, 'amber']]) { vessel(img, x, [[16 - h, 4], [17 - h, 5], [22, 5], [23, 4]], l, 20 - h + 4, { hl: false }); band(img, x - 5, x + 4, 16 - h, 1, CU); }
  const sh = new Shape(34, 32); sh.poly([[2, 14], [31, 14], [29, 30], [4, 30]], 1); render(img, sh, { 1: cy(E.gold, 1, { hi: 1 }) });
  for (let y = 16; y < 30; y += 3) img.hline(4, 29, y, E.gold[0]); for (let x = 5; x < 30; x += 4) for (let y = 15; y < 30; y += 6) img.px(x + (y % 12 ? 2 : 0), y, E.gold[2]); for (let x = 3; x < 31; x += 3) img.px(x, 13, E.gold[2]); img.hline(2, 31, 14, E.gold[2]); return done(img); }
export const ITEMS = [
  { k: 'stool_round', title: 'Round oak stool, seat scorched by a hot flask', at: 'floor', paint: stoolRound },
  { k: 'stool_tripod', title: 'Three-legged splay stool with a stretcher', at: 'floor', paint: stoolTripod },
  { k: 'ring_stand', title: 'Tall iron ring stand with two rings and a copper clamp', at: 'floor', paint: ringStand },
  { k: 'slag_bucket', title: 'Iron pail of black clinker and slag', at: 'floor', paint: slagBucket },
  { k: 'coal_scuttle', title: 'Copper coal scuttle with a verdigris-spotted lip', at: 'floor', paint: coalScuttle },
  { k: 'tongs_rack', title: 'Oak frame hung with long crucible tongs and pokers', at: 'floor', paint: tongsRack },
  { k: 'ash_pile', title: 'Heap of cold furnace ash with spent cinders', at: 'floor', paint: ashPile },
  { k: 'glass_heap', title: 'Heap of swept-up broken reagent glass', at: 'floor', paint: glassHeap },
  { k: 'bottle_crate', title: 'Straw-packed crate of corked bottles', at: 'floor', paint: bottleCrate },
  { k: 'straw_jars', title: 'Wicker basket of stoppered jars in straw', at: 'floor', paint: strawJars },
];
