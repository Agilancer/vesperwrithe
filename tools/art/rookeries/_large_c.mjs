// Rookeries large C: the shrine niche, the rooftop cooking yard, the chimney crowd, the rope-bridge anchor.
//  lg_shrine_niche   a board wall panel with a deep niche (a painted board with a plain bell mark, a shelf, a candle stub, a jar of dry herbs), a hood over it
//  lg_cooking_yard   three pots (a tripod, a three-stone fire, a pot on the ground), a straw pallet, a salt barrel, a drying rack of flat cloth
//  lg_chimney_crowd  a brick stack with twelve pots in two ranks, iron straps, tarpaper flashing, and a ladder to its cap
//  lg_bridge_anchor  two timber anchor posts with a crossbeam on a crib, the first span of a rope bridge with its hand rope, and a hooded lamp on a post
import { mk, lg, box, boards, rimOn, post, beam, bar, rod, rope, coil, barrel, crate, sack, basket, pail, pot, heap, cloth, stoneBlock, moss, tarpaper, tin, bricks, clayPot, ladder, litPane, wallBB, eave, tinRoof, doorFrame, win, forkPole, stones3, arc,
  H, idx, cl, cylTone, BK, WD, I, ST, EA, GR, LF, FL, HL, DP, GM, FB, SHR, RG, RU, SV, TAR, WT, LIME } from './_large_kit.mjs';
import { chainV } from '../deco/_brush.mjs';

const shrineNiche = () => mk(100, 126, (img) => {
  const FY = 125, X0 = 8, W = 84, T = FY - 112, nx = X0 + 25, nw = 34, ny = T + 26, nh = 50;
  wallBB(img, X0, T, W, 112, { seed: 41, patches: [[4, 80, 12, 20]], runs: [14, 70], runY: 84 });
  // a hood over the niche: tarpaper on a board, two brackets under it
  box(img, nx - 10, ny - 14, nw + 20, 5, SV, 4, { hi: 2 }); tarpaper(img, nx - 12, ny - 21, nw + 24, 7, { seed: 6 }); for (let i = 0; i < nw + 24; i++) img.px(nx - 12 + i, ny - 21, SV[5]); rimOn(img, nx - 10, ny - 14, nw + 20, 1, SV, true, true);
  for (const bx of [nx - 6, nx + nw + 2]) rod(img, bx, ny - 9, bx + (bx < nx ? 4 : -4), ny - 1, SV, 3, 3);
  // the niche: a surround of boards, a dark recess, a shelf with a candle stub, a jar of herbs and a tin cup; a painted board at the back with a plain bell
  box(img, nx - 4, ny - 4, nw + 8, nh + 8, SV, 4, { hi: 1 }); rimOn(img, nx - 4, ny - 4, nw + 8, nh + 8, SV, true, true);
  for (let j = 0; j < nh; j++) for (let i = 0; i < nw; i++) img.px(nx + i, ny + j, j < 3 ? DP[0] : DP[1]);
  box(img, nx + 9, ny + 6, 16, 22, SHR, 1, { hi: 1 });
  const bell = ['..XX..', '.XXXX.', '.XXXX.', 'XXXXXX', 'XXXXXX', '......', '..XX..']; bell.forEach((r, j) => { for (let i = 0; i < 6; i++) if (r[i] === 'X') img.px(nx + 14 + i, ny + 10 + j + 3, GM[2 - (i > 3 ? 0 : 1)]); });
  box(img, nx + 3, ny + 31, nw - 6, 4, SV, 4, { hi: 2 }); rimOn(img, nx + 3, ny + 31, nw - 6, 1, SV, true, true);
  box(img, nx + 20, ny + 22, 3, 9, GM, 2, { hi: 1 }); img.px(nx + 21, ny + 21, BK[1]); box(img, nx + 17, ny + 29, 9, 2, I, 3, { hi: 1 });
  clayPot(img, nx + 5, ny + 31, 8, 9, { b: 3 }); for (const [x, y] of [[6, 20], [8, 18], [10, 21], [7, 22]]) { img.px(nx + x, ny + y, LF[2]); img.px(nx + x + 1, ny + y, LF[3]); }
  box(img, nx + 27, ny + 24, 5, 7, I, 3, { hi: 1 });
  // below the niche: a stone offering step 8 high, 30 wide, centred
  box(img, nx - 2, FY - 8, nw + 4, 8, ST, 3, { hi: 2 }); rimOn(img, nx - 2, FY - 8, nw + 4, 8, ST, true, true); for (let i = 8; i < nw; i += 14) img.px(nx + i, FY - 4, ST[1]);
  moss(img, X0 + 2, FY - 1, 76, 4, 9);
  return [[nx + 21, ny + 20]]; });

const cookingYard = () => mk(230, 96, (img) => {
  const FY = 95, fl = [];
  // the drying rack of flat cloth at the left: two uprights 66 tall, a rail, two cloths pegged on it
  for (const x of [4, 52]) { post(img, x, FY - 66, 5, 66, SV, 3, { grain: false }); box(img, x - 3, FY - 3, 11, 3, SV, 2, { hi: 1 }); }
  beam(img, 4, FY - 62, 53, 4, SV, 3); rope(img, 3, FY - 61, 9, FY - 61, 0, { th: 2 }); rope(img, 51, FY - 61, 57, FY - 61, 0, { th: 2 });
  cloth(img, 11, FY - 58, 24, 36, GM, 1, { ph: 1 }); cloth(img, 37, FY - 58, 13, 22, FB, 1, { ph: 3 });
  // a tripod: three lashed poles 52 tall, a rope down to a pot, three stones under it
  const t = (cx) => { rod(img, cx, FY - 52, cx - 16, FY, SV, 3, 3); rod(img, cx, FY - 52, cx + 16, FY, SV, 4, 3); rod(img, cx, FY - 52, cx + 1, FY - 4, SV, 3, 3); rope(img, cx - 2, FY - 52, cx + 3, FY - 52, 0, { th: 3 }); rope(img, cx, FY - 49, cx, FY - 32, 0, { th: 2 }); pot(img, cx - 9, FY - 14, 18, 15); bar(img, cx - 10, FY - 30, 20, 2, 3); stoneBlock(img, cx - 14, FY, 10, 7, 3); stoneBlock(img, cx + 4, FY, 10, 7, 4); stoneBlock(img, cx - 5, FY, 9, 5, 3); fl.push([cx, FY - 8]); };
  t(84);
  // a three-stone fire with a squat pot on it
  stones3(img, 112, FY); pot(img, 115, FY - 8, 16, 11, { R: I }); bar(img, 114, FY - 19, 18, 2, 3); fl.push([123, FY - 4]);
  // a ground pot with a ladle and a heap of kindling
  pot(img, 140, FY, 14, 14, { R: I }); box(img, 139, FY - 15, 16, 2, I, 3, { hi: 1 }); rod(img, 150, FY - 14, 160, FY - 3, WD, 3, 2); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(157 + i, FY - 4 + j, I[3]);
  // a salt barrel with a lid board
  barrel(img, 166, FY, 26, 34, { R: SV, b: 3, hoops: [3, 15, 28], seed: 14 }); box(img, 165, FY - 36, 28, 3, SV, 4, { hi: 2 });
  // a straw pallet at the right, 8 high, with a folded blanket
  box(img, 196, FY - 6, 32, 3, SV, 3, { hi: 2 }); for (const x of [198, 210, 224]) box(img, x, FY - 3, 4, 3, SV, 2, { hi: 1 }); for (let i = 0; i < 30; i++) { const hh = 5 - (i < 3 || i > 26 ? 1 : 0); for (let j = 0; j < hh; j++) img.px(197 + i, FY - 7 - j, [WD[4], WD[3], RG[3]][Math.floor((i + (j >> 1) * 3) / 5) % 3]); }
  cloth(img, 212, FY - 17, 14, 5, SHR, 1, { pegs: false, ph: 1 });
  return fl; });

const chimneyCrowd = () => mk(120, 152, (img) => {
  const FY = 151, SX = 34, SW = 56, SH = 76;
  tarpaper(img, SX - 8, FY - 7, SW + 16, 7, { seed: 9 }); for (let i = 0; i < SW + 16; i++) img.px(SX - 8 + i, FY - 7, SV[5]);
  bricks(img, SX, FY - 7 - SH, SW, SH, { seed: 12, bw: 12 }); for (let j = 0; j < SH; j++) img.px(SX + SW - 1, FY - 7 - SH + j, EA[5]);
  // two iron straps round the stack, a few replaced bricks (a step lighter), a crack
  for (const y of [FY - 7 - 22, FY - 7 - 52]) { bar(img, SX - 1, y, SW + 2, 3, 3); for (const q of [SX + 6, SX + SW - 10]) { img.px(q, y + 1, I[5]); img.px(q + 1, y + 1, I[4]); } }
  for (const [x, y] of [[SX + 14, FY - 40], [SX + 38, FY - 66]]) { for (let j = 0; j < 5; j++) for (let i = 0; i < 12; i++) img.px(x + i, y + j, j === 4 ? HL[1] : EA[5 - (i > 8 ? 1 : 0)]); }
  for (let j = 0; j < 10; j++) img.px(SX + 30 + Math.round(Math.sin(j / 2) * 1.5), FY - 7 - SH + 26 + j, DP[1]);
  const cy = FY - 7 - SH;
  box(img, SX - 4, cy - 5, SW + 8, 6, SV, 3, { hi: 2 }); rimOn(img, SX - 4, cy - 5, SW + 8, 1, SV, true, true);
  // twelve pots: a back rank of six, taller, and a front rank of six, shorter, staggered, each 7 wide with a rim
  const back = [[SX + 2, 22], [SX + 11, 26], [SX + 20, 20], [SX + 29, 25], [SX + 38, 21], [SX + 47, 24]], front = [[SX + 6, 12], [SX + 15, 15], [SX + 24, 11], [SX + 33, 14], [SX + 42, 12], [SX - 2, 9]];
  for (const [x, h] of back) { clayPot(img, x, cy - 5, 7, h, { b: 2 }); for (let i = 0; i < 7; i++) img.px(x + i, cy - 5 - h, EA[1]); box(img, x - 1, cy - 5 - h, 9, 2, EA, 3, { hi: 1 }); }
  for (const [x, h] of front) { clayPot(img, x, cy - 5, 7, h, { b: 3 }); box(img, x - 1, cy - 5 - h, 9, 2, EA, 4, { hi: 1 }); }
  ladder(img, 6, FY, 16, 96, { lean: 15 });
  moss(img, SX, FY - 8, 50, 3, 4);
});

const bridgeAnchor = () => mk(182, 144, (img) => {
  const FY = 143, CT = FY - 12;                                    // the crib top (the deck level) is 12 over the base
  // a crib of timber 80 wide 12 tall under the posts; two posts 60 tall with a crossbeam; braces
  for (let k = 0; k < 2; k++) boards(img, 4, FY - 12 + k * 6, 78, 6, { bw: 6, vert: false, seed: 5 + k, nonail: true }); rimOn(img, 4, FY - 12, 78, 12, SV, true, true); for (let i = 0; i < 78; i++) img.px(4 + i, FY - 7, BK[1]);
  for (const x of [14, 56]) { post(img, x, CT - 62, 10, 62, SV, 3); }
  beam(img, 8, CT - 70, 64, 8, SV, 3); rimOn(img, 8, CT - 70, 64, 1, SV, true, true); for (const x of [14, 56]) rope(img, x - 1, CT - 66, x + 11, CT - 66, 0, { th: 3 });
  rod(img, 24, CT - 24, 34, CT - 62, SV, 3, 3); rod(img, 56, CT - 24, 46, CT - 62, SV, 4, 3);
  // the first span: planks threaded on two ropes that run from the posts, sagging 3 over 90; a hand rope at 34 on rail posts, tied to the beam-post
  const dx0 = 82, dx1 = 176; const sagAt = (x) => Math.round(3 * 4 * ((x - dx0) / (dx1 - dx0)) * (1 - (x - dx0) / (dx1 - dx0)) * 0 + 3 * ((x - dx0) / (dx1 - dx0)));
  for (let x = dx0; x < dx1; x += 12) { const y = CT + sagAt(x); box(img, x, y, 10, 6, SV, 3, { hi: 2 }); rimOn(img, x, y, 10, 1, SV, true, x + 12 >= dx1); }
  rope(img, 66, CT + 5, dx1, CT + 5 + 3, 0, { th: 2 }); rope(img, 66, CT + 1, dx1, CT + 4, 0, { th: 2 });
  for (const x of [96, 128, 170]) { const y = CT + sagAt(x); post(img, x, y - 34, 4, 34, SV, 3, { grain: false }); rope(img, x + 1, y - 2, x + 1, y + 5, 0, { th: 2 }); }
  rope(img, 62, CT - 34 - 0, 98, CT + sagAt(96) - 34, 1, { th: 2 }); rope(img, 98, CT + sagAt(96) - 34, 130, CT + sagAt(128) - 34, 1, { th: 2 }); rope(img, 130, CT + sagAt(128) - 34, 172, CT + sagAt(170) - 34, 1, { th: 2 });
  post(img, 62, CT - 40, 4, 40, SV, 3, { grain: false });
  // a lamp post on the crib's left end, 126 tall, with an iron arm and a hooded lantern on a chain: its bottom 92 over the deck
  const lpx = 86; // lamp post stands at the deck's start, in front of the crib's right end
  post(img, 76, CT - 128, 5, 128, SV, 3, { grain: false }); box(img, 74, CT - 130, 9, 3, SV, 4, { hi: 1 }); bar(img, 80, CT - 126, 22, 3, 3); rod(img, 80, CT - 108, 92, CT - 124, I, 3, 2);
  chainV(img, 99, CT - 123, CT - 116, I);
  box(img, 93, CT - 117, 13, 3, I, 3, { hi: 2 }); for (let j = 0; j < 17; j++) for (let i = 0; i < 11; i++) img.px(94 + i, CT - 114 + j, i < 1 || i > 9 ? I[2 + (i > 5 ? 1 : 0)] : j > 14 ? I[1] : (i < 3 || i > 7) ? HL[1 + (i > 5 ? 1 : 0)] : ((j > 6 && j < 10 && i > 4 && i < 7) ? FL[1] : (j > 3 && j < 13 && i > 2 && i < 8) ? FL[0] : HL[3]));
  box(img, 93, CT - 98, 13, 3, I, 3, { hi: 1 });
  moss(img, 6, FY - 1, 70, 3, 11);
  return [[99, CT - 106]]; });

export const ITEMS = [
  lg('lg_shrine_niche', 'A wayside shrine: a recessed niche with a painted board and a plain bell mark, a shelf with a candle stub and herbs, a tarred hood', 'floor', shrineNiche),
  lg('lg_cooking_yard', 'A rooftop cooking yard: a tripod pot, a three-stone fire with a pot, a ground pot, a pallet and a salt barrel', 'floor', cookingYard),
  lg('lg_chimney_crowd', 'A brick chimney stack with twelve pots, iron straps, tarpaper flashing and a ladder to its cap', 'floor', chimneyCrowd),
  lg('lg_bridge_anchor', 'A rope-bridge anchor: timber posts on a crib with a crossbeam, the first span with a hand rope, and a hooded lamp on a post', 'floor', bridgeAnchor),
];
