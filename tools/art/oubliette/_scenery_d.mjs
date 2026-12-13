// Oubliette scenery part D: wall pieces (front-on, on the wall) and the first floor props.
import { Img, Shape, render, chainV, idx, hash, block, E, Z, HP, Wd, I, St, DP, Bn, Mo, Ru, Lt, Rg, Rp, Ea, W, FL, WA, MS, BR, S, Hy, Dt, Bk, VD, OL, done, ct, box, cyl, cylH, ball, flat, over, ashlar, strap, rivets, rod, ringI, links, rust, glint, wet, moss, stub, skl, hollow, blk, oak, straw } from './_scenery_kit.mjs';
import { ropeV } from './_scenery_b.mjs';

function apronPegs() {
  const w = 34, h = 44, img = new Img(w, h);
  oak(img, 0, 0, 34, 5, 3, { vert: false, bs: 5, seed: 6 }); rivets(img, [[2, 2], [31, 2]]);
  for (const x of [8, 25]) { block(img, x - 1, 5, 4, 3, I, 3); img.px(x, 5, I[5]); }
  // the apron: a bib, waist tie, long skirt, cut from tanned hide
  for (let y = 0; y < 34; y++) { const hw = y < 3 ? 2 : y < 12 ? 4 + (y - 3) * 0.2 : 6 + (y - 12) * 0.15; for (let x = Math.round(9 - hw); x < Math.round(9 + hw); x++) { const u = (x - (9 - hw)) / (2 * hw); let t = 3 + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0); if (y > 30) t -= 1; if (y === 13 || y === 14) t = y === 13 ? 1 : 4; if (y > 14 && hash(x, y >> 2, 3) > 0.9) t -= 1; img.px(x, 7 + y, idx(Lt, t)); } }
  for (let y = 7; y < 12; y++) { img.px(5, y, Lt[1]); img.px(13, y, Lt[2]); }
  for (let j = 0; j < 6; j++) img.px(7 + (j >> 1), 26 + j, Z.blood ? Z.blood[1] : Rg[0]); img.px(11, 30, Dt[0]);
  // the hood: a black leather cowl with eye slits, hung by its peak
  for (let y = 0; y < 26; y++) { const hw = y < 8 ? 1.5 + y * 0.6 : 5.5 + (y > 20 ? (y - 20) * 0.3 : 0); for (let x = Math.round(25 - hw); x < Math.round(25 + hw); x++) { const u = (x - (25 - hw)) / (2 * hw); img.px(x, 7 + y, idx(Lt, 1 + (u > 0.68 ? 1 : 0) + (y < 3 ? 1 : 0) - (u < 0.2 ? 1 : 0))); } }
  for (const x of [22, 26]) { img.px(x, 17, DP[0]); img.px(x + 1, 17, DP[0]); } img.hline(23, 27, 22, Lt[0]);
  for (let y = 8; y < 12; y++) img.px(24, y, Lt[2]);
  return done(img);
}
function tagBoard() {
  const w = 26, h = 32, img = new Img(w, h);
  oak(img, 0, 0, 26, 24, 3, { vert: true, bs: 6, seed: 8 }); for (let x = 0; x < 26; x++) img.px(x, 0, Wd[5]); strap(img, 0, 0, 26, 2, 3); strap(img, 0, 22, 26, 2, 3);
  for (const [x, y, l] of [[4, 5, 13], [10, 5, 9], [16, 5, 15], [21, 5, 8]]) { img.px(x + 1, y, I[5]); img.px(x + 1, y + 1, I[1]); for (let j = 2; j < l; j++) { for (let i = 0; i < 4; i++) img.px(x + i - 0, y + j, idx(Wd, 3 + (i === 3 ? 1 : 0) - (i === 0 ? 1 : 0) + (j === 2 ? 1 : 0))); }
    for (let j = 4; j < l - 2; j += 3) img.hline(x + 1, x + 2, y + j, Wd[0]); }
  for (let x = 4; x < 22; x++) over(img, x, 24, DP[1]);
  return done(img);
}
function wallBasin() {
  const w = 30, h = 30, img = new Img(w, h); ashlar(img, 0, 0, 8, 30, { R: St, b: 3, ch: 9, bw: 8, seed: 11 });
  block(img, 6, 3, 10, 3, BR, 3); rivets(img, [[7, 4]]); block(img, 14, 5, 4, 3, BR, 3); img.px(15, 7, BR[5]);
  for (let y = 8; y < 17; y++) { img.px(16, y, y < 12 ? MS[2] : MS[3]); } img.px(15, 17, MS[3]); img.px(17, 17, MS[3]); img.px(14, 18, MS[1]); img.px(18, 18, MS[1]);
  const sh = new Shape(w, h); sh.turn(17, [[16, 11], [18, 11.5], [22, 10], [26, 6], [29, 4]], 1); render(img, sh, { 1: cyl(St, 3) });
  block(img, 5, 16, 24, 3, St, 4); for (let x = 7; x < 28; x++) img.px(x, 19, St[1]); for (let x = 6; x < 28; x++) over(img, x, 16, St[6]);
  moss(img, 8, 16, 7, 3, 2); wet(img, 24, 20, 6, St, 1); for (let y = 21; y < 29; y++) over(img, 11, y, Mo[2]);
  return done(img);
}
function broomPeg() {
  const w = 16, h = 56, img = new Img(w, h);
  block(img, 5, 0, 7, 4, I, 3); rivets(img, [[6, 1]]); img.px(7, 4, I[4]); for (let j = 4; j < 8; j++) img.px(7 + (j % 2) * 3, j + 1, Rg[2]); ropeV(img, 7, 4, 7, 2);
  for (let y = 6; y < 36; y++) for (let x = 7; x < 10; x++) img.px(x, y, idx(Wd, 3 + (x === 9 ? 1 : x === 7 ? -1 : 0)));
  for (let x = 4; x < 13; x++) { img.px(x, 36, Rg[1]); img.px(x, 37, Rg[3]); }
  for (let y = 38; y < 54; y++) { const hw = 4 + (y - 38) * 0.33; for (let x = Math.round(8 - hw); x < Math.round(8 + hw); x++) { const k = (x * 2 + y) % 5; img.px(x, y, idx(Ea, 2 + (k < 2 ? 1 : k === 4 ? -1 : 0) + (x > 9 ? 1 : 0))); } }
  for (let x = 3; x < 13; x++) img.px(x, 54, Ea[0]); img.px(5, 53, 0 + Ea[1]); img.px(10, 55, Ea[1]);
  return done(img);
}
function shelfBowls() {
  const w = 38, h = 30, img = new Img(w, h);
  oak(img, 0, 15, 38, 4, 3, { vert: false, bs: 5, seed: 5 }); for (let x = 0; x < 38; x++) { img.px(x, 15, Wd[5]); img.px(x, 18, Wd[1]); }
  for (const x of [3, 31]) { block(img, x, 19, 3, 8, I, 3); for (let j = 0; j < 4; j++) img.px(x + 3 + j, 19 + j, I[j > 1 ? 3 : 4]); rivets(img, [[x, 21]]); }
  for (const [x, hh, ww] of [[5, 6, 11], [8, 5, 9]]) { if (x === 8) continue; for (let j = 0; j < hh; j++) { const o = Math.round((hh - j) * 0.55); for (let i = o; i < ww - o + 1; i++) img.px(x + i, 9 + j, I[j === 0 ? 5 : i > ww * 0.6 ? 4 : i < 3 ? 2 : 3]); } }
  for (let j = 0; j < 5; j++) { const o = Math.round((5 - j) * 0.55); for (let i = o; i < 9 - o; i++) img.px(18 + i, 10 + j, I[j === 0 ? 5 : i > 5 ? 4 : i < 3 ? 2 : 3]); }
  const sh = new Shape(w, h); sh.turn(31, [[5, 1.5], [6, 3], [9, 4.6], [14, 4.6]], 1); sh.rect(34, 7, 1, 5, 2); render(img, sh, { 1: cyl(Ea, 3), 2: flat(Ea, 2) }); img.px(35, 8, Ea[3]); img.px(35, 11, Ea[3]);
  rod(img, 13, 14, 15, 1, I, 3, 1); ringI(img, 14.5, 2, 0.6, 1.8, I, 4); block(img, 12, 12, 3, 2, I, 3);
  return done(img);
}
function skullLedge() {
  const w = 34, h = 28, img = new Img(w, h);
  ashlar(img, 2, 12, 30, 16, { R: St, b: 3, ch: 8, bw: 15, seed: 13 }); for (let x = 2; x < 32; x++) img.px(x, 27, St[1]);
  block(img, 0, 11, 34, 4, St, 5); for (let x = 0; x < 34; x++) img.px(x, 14, St[2]); glint(img, 3, 11, 6, St[6]);
  skl(img, 7, 2, 1, Bn, 3); img.px(10, 10, Bn[1]);
  stub(img, 22, 11, 6, 4); for (let i = 0; i < 6; i++) over(img, 25 + i, 10, W[i > 2 ? 0 : 1]); img.px(24, 12, W[1]); img.px(24, 13, W[2]);
  wet(img, 12, 15, 9, St, 1);
  return done(img);
}
function bottleStub() {
  const w = 12, h = 22, img = new Img(w, h), sh = new Shape(w, h);
  sh.turn(6, [[9, 2.6], [10, 2.6], [12, 5.2], [15, 5.2], [22, 5.2]], 1); render(img, sh, { 1: cyl(VD, 2) });
  for (let y = 12; y < 21; y++) over(img, 3, y, VD[4]); for (let x = 4; x < 9; x++) over(img, x, 18, VD[1]);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) img.px(5 + i, 5 + j, W[i === 2 ? 1 : j === 4 ? 2 : 0 + 1]); img.px(5, 5, W[2]); img.px(6, 5, W[2]); img.px(7, 8, W[2]); img.px(7, 9, W[2]); img.hline(4, 8, 9, W[1]); img.px(6, 4, Ru[0]);
  return { img: done(img), flames: [[6, 2]] };
}
function stoolDice() {
  const w = 26, h = 34, img = new Img(w, h);
  block(img, 3, 11, 20, 4, Wd, 4); for (let x = 4; x < 22; x++) img.px(x, 14, Wd[1]);
  for (const x of [5, 19]) for (let y = 15; y < 33; y++) for (let i = 0; i < 3; i++) img.px(x + i + (y > 27 ? (x < 10 ? -1 : 1) : 0), y, idx(Wd, 3 + (i === 2 ? 1 : i === 0 ? -1 : 0)));
  for (let x = 8; x < 20; x++) { img.px(x, 25, Wd[2]); img.px(x, 26, Wd[1]); }
  for (let j = 0; j < 8; j++) { const hw = 3.5 - j * 0.1 + (j === 0 ? 0.4 : 0); for (let x = Math.round(8 - hw); x < Math.round(8 + hw); x++) img.px(x, 3 + j, idx(Lt, 3 + (x > 8 ? 1 : x < 6 ? -1 : 0) - (j > 6 ? 1 : 0))); } img.hline(5, 11, 3, Lt[0]); img.hline(5, 10, 4, Lt[5]);
  for (const x of [14, 17]) { block(img, x, 8, 2, 3, Bn, 3); img.px(x, 9, DP[0]); }
  return done(img);
}
function strawHeap() { const w = 40, h = 16, img = new Img(w, h); straw(img, 1, 39, 16, 13, 7, Hy, 2); return done(img); }
function oilCan() {
  const w = 18, h = 18, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(5, 7, 9, 10, 1); sh.poly([[5, 7], [14, 7], [12, 4], [7, 4]], 2); render(img, sh, { 1: cyl(I, 3), 2: box(I, 3) });
  rod(img, 6, 6, 1, 1, I, 3, 2); img.px(0, 0, I[5]); ringI(img, 14.5, 10, 1.4, 3.4, I, 3, { a0: -1.9, a1: 1.9 }); block(img, 8, 2, 3, 2, I, 4);
  for (let x = 6; x < 14; x++) { img.px(x, 12, I[1]); img.px(x, 13, I[4]); } rust(img, [[6, 15, 3, 2]]); for (const [x, y] of [[8, 9], [9, 9]]) img.px(x, y, I[6]);
  for (let y = 15; y < 18; y++) over(img, 13, y, Dt[1]);
  return done(img);
}
export const ITEMS = [
  { k: 'apron_pegs', title: 'Headsman\'s apron and hood on pegs', at: 'wall', paint: apronPegs },
  { k: 'tag_board', title: 'Prisoners\' tags on a board', at: 'wall', paint: tagBoard },
  { k: 'wall_basin', title: 'Dripping spout and stone basin', at: 'wall', paint: wallBasin },
  { k: 'broom_peg', title: 'Twig besom on a peg', at: 'wall', paint: broomPeg },
  { k: 'shelf_bowls', title: 'Shelf of bowls and a jug', at: 'wall', paint: shelfBowls },
  { k: 'skull_ledge', title: 'Skull and tallow stub on a corbel', at: 'wall', paint: skullLedge },
  { k: 'bottle_stub', title: 'Tallow stub in a bottle', at: 'floor', paint: bottleStub },
  { k: 'stool_dice', title: 'Guard\'s stool with dice cup', at: 'floor', paint: stoolDice },
  { k: 'straw_heap', title: 'Heap of straw', at: 'floor', paint: strawHeap },
  { k: 'oil_can', title: 'Tin oil can', at: 'floor', paint: oilCan },
];
