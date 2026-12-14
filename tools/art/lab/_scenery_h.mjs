// Laboratory scenery H: front-layer pieces (drawn over Straker, all at most 40 px tall and low).
import { HP } from '../deco/_brush.mjs';
import { Img, Shape, render, idx, hash, E, I, Z, block, done, bx, cy, cH, ba, rod, postV, beamH, CU, VG, IR, OAK, SOOT, BRK, DK, vessel, flaskPts, bottlePts, beakerPts, cork, band, top, brick, tub, heap, prism, gauge, flame, chainV, cord } from './_scenery_kit.mjs';
const fr = (o) => ({ at: 'floor', layer: 'front', ...o });
// a flat spill of dull green reagent: a level pool with one lit rim, a dry crust at the edge
function greenPuddle() { const img = new Img(44, 8); for (let x = 3; x < 41; x++) { const hw = 3.2 * Math.sin((x - 3) / 38 * Math.PI) + 0.8 * Math.sin(x * 0.9); const h = Math.round(hw); for (let j = 0; j < Math.max(1, h); j++) img.px(x, 6 - j, E.verdigris[j === Math.max(1, h) - 1 ? 2 : x > 26 ? 1 : 0]); } img.hline(30, 36, 4, E.verdigris[2]); img.px(38, 5, E.deep[2]); img.px(5, 6, E.deep[2]); return done(img); }
// swept shards of glass across the floor
function glassShards() { const img = new Img(46, 12); for (const [x, y, w, h, t] of [[3, 8, 5, 2, 0], [10, 6, 3, 3, 1], [15, 9, 6, 2, 0], [23, 5, 4, 4, 1], [29, 8, 5, 2, 0], [36, 7, 4, 3, 1], [41, 9, 3, 2, 0], [19, 4, 2, 2, 1]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w - (t ? j : 0); i++) img.px(x + i, y + j, E.glass[j === 0 ? 4 : j === h - 1 ? 1 : 2]); img.px(x + w - 1 - (t ? h - 1 : 0), y, E.glass[5]); } return done(img); }
// powder heap, pale, a trowel mark
function powderHeap() { const img = new Img(36, 12); heap(img, 17, 11, 15, 9, E.wax, 1, { chunk: 0 }); img.px(25, 5, E.wax[2]); img.px(26, 5, E.wax[2]); img.hline(8, 12, 8, E.wax[0]); for (let k = 0; k < 4; k++) img.px(30 + k, 10, E.wax[1]); img.hline(14, 21, 9, E.wax[0]); return done(img); }
// sulphur lumps: dull ochre crystalline clods, no gleam
function sulphurLumps() { const img = new Img(38, 14); for (const [x, y, w, h] of [[3, 7, 9, 5], [12, 4, 8, 8], [21, 7, 7, 5], [28, 6, 8, 6]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0)) continue; const t = j === 0 ? 3 : i > w * 0.6 ? 3 : i < 2 ? 1 : 2; img.px(x + i, y + j, E.bronze[t + (hash(x + i, y + j, 4) > 0.85 ? 1 : 0)]); } img.hline(x + 1, x + w - 2, y + h, E.earth[2]); } return done(img); }
// a scorched book lying shut, charred edge
function scorchedBook() { const img = new Img(26, 9); block(img, 1, 1, 24, 7, E.earth, 3, { hi: 1 }); img.hline(2, 23, 2, E.earth[2]); img.rect(3, 3, 20, 4, E.wax[0]); for (let x = 3; x < 23; x++) img.px(x, 5, E.wax[1]); img.hline(3, 23, 3, E.wax[1]); for (const [x, w] of [[16, 8], [19, 5]]) { img.rect(x, 1, w, 7, E.deep[0]); img.px(x, 2, E.deep[3]); } img.hline(2, 12, 7, E.earth[1]); img.px(24, 0, E.deep[2]); return done(img); }
// chalk stub and a grey rag
function chalkCloth() { const img = new Img(34, 9); const sh = new Shape(34, 9); sh.poly([[2, 4], [8, 1], [20, 2], [24, 5], [22, 8], [6, 8]], 1); render(img, sh, { 1: cy(Z.ragB, 3, { hi: 1 }) }); img.hline(8, 18, 3, Z.ragB[5]); img.hline(5, 20, 6, Z.ragB[1]); img.px(12, 4, E.wax[1]); img.px(13, 4, E.wax[2]); img.rect(26, 6, 5, 2, E.wax[1]); img.hline(26, 30, 6, E.wax[2]); img.px(31, 7, E.wax[0]); for (let k = 0; k < 3; k++) img.px(21 + k, 8, E.wax[0]); return done(img); }
// coal heap with a few big lumps
function coalHeap() { const img = new Img(40, 14); heap(img, 20, 13, 18, 12, E.deep, 2, { chunk: 1, seed: 21 }); for (const [x, y] of [[10, 9], [18, 4], [27, 7], [22, 10], [30, 11]]) { img.rect(x, y, 3, 2, E.deep[3]); img.px(x + 2, y, E.deep[5]); } return done(img); }
// a pair of dropped iron crucible tongs
function tongsDropped() { const img = new Img(42, 10); rod(img, 2, 6, 34, 4, IR, 3, 2); rod(img, 2, 8, 33, 6, IR, 2, 2); img.px(35, 3, IR[4]); img.px(36, 4, IR[3]); img.px(35, 7, IR[3]); img.px(36, 6, IR[4]); img.rect(18, 4, 3, 5, IR[4]); img.px(19, 4, IR[5]); img.px(2, 5, IR[5]); img.px(3, 9, 0); return done(img); }
// a bone pestle and mortar tipped over, a little ground bone spilled
function boneMortar() { const img = new Img(40, 18); const sh = new Shape(40, 18); sh.poly([[4, 4], [20, 2], [24, 14], [20, 17], [4, 17]], 1); sh.poly([[3, 5], [4, 3], [5, 16], [3, 16]], 1); render(img, sh, { 1: cy(Z.bone, 3, { hi: 1 }) }); img.rect(5, 6, 4, 9, E.deep[2]); img.vline(4, 5, 15, E.deep[0]); img.hline(5, 20, 2, Z.bone[5]); rod(img, 22, 12, 36, 14, Z.bone, 3, 3); img.rect(35, 12, 4, 5, Z.bone[4]); img.px(36, 12, Z.bone[5]); for (let k = 0; k < 8; k++) img.px(11 + k + (k > 3 ? 1 : 0), 17, Z.bone[1 + (k % 3)]); return done(img); }
// crumpled sheets of notes, ink scribbles in shape only
function notesCrumpled() { const img = new Img(34, 14); for (const [x, y, w, h, c] of [[2, 7, 11, 6, 1], [11, 4, 10, 8, 2], [20, 7, 11, 6, 1]]) { const sh = new Shape(34, 14); sh.poly([[x + 1, y + 1], [x + w * 0.4, y], [x + w - 1, y + 2], [x + w, y + h - 1], [x + w * 0.5, y + h], [x, y + h - 2]], 1); render(img, sh, { 1: cy(E.wax, c, { hi: 1 }) }); img.hline(x + 2, x + w - 3, y + 2, E.earth[3]); img.hline(x + 2, x + w - 4, y + 4, E.earth[3]); img.px(x + w - 3, y + 3, E.wax[0]); } return done(img); }
export const ITEMS = [
  fr({ k: 'green_puddle', title: 'Flat puddle of spilled green reagent with a dry crust', paint: greenPuddle }),
  fr({ k: 'glass_shards', title: 'Scatter of broken glass shards', paint: glassShards }),
  fr({ k: 'powder_heap', title: 'Heap of pale ground powder with a scoop mark', paint: powderHeap }),
  fr({ k: 'sulphur_lumps', title: 'Dull ochre clods of raw sulphur', paint: sulphurLumps }),
  fr({ k: 'scorched_book', title: 'Shut book with one charred end', paint: scorchedBook }),
  fr({ k: 'chalk_cloth', title: 'Grey cleaning rag and a chalk stub', paint: chalkCloth }),
  fr({ k: 'coal_heap', title: 'Heap of coal with big lumps', paint: coalHeap }),
  fr({ k: 'tongs_dropped', title: 'Iron crucible tongs dropped on the floor', paint: tongsDropped }),
  fr({ k: 'bone_mortar', title: 'Tipped bone mortar with its pestle and spilled grinding', paint: boneMortar }),
  fr({ k: 'notes_crumpled', title: 'Crumpled sheets of notes', paint: notesCrumpled }),
];
