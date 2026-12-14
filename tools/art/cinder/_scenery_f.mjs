// Cinder scenery F: 10 pieces hung from the vault (the engine keeps 96 clear under them) and 10 low front-layer pieces (at most 40 tall).
//  hung:  sc_c_hoist_block   oak beam stub, iron pulley block, chain and hook      | sc_c_chain_hook  an eye plate, heavy chain and a great hook
//         sc_c_hang_lamp     a caged lamp on a chain from a ring (flames)          | sc_c_flue_hood_c a sheet-iron hood and pipe going up into the vault
//         sc_c_tongs_hang    long crucible tongs hanging on a chain and hook       | sc_c_ladle_rail  an iron rail on two chains with three ladles on hooks
//         sc_c_smoke_baffle  a sheet-iron baffle hung by four rods                 | sc_c_coal_basket a wicker basket of coal hung by a rope
//         sc_c_rafter_end    a charred rafter burnt through, a splintered tail     | sc_c_soot_web    a soot-grey web at a beam corner
//  front: sc_x_clinker_pair | sc_x_ash_pail_scoop | sc_x_coke_basket | sc_x_coal_sack_pair | sc_x_slag_blocks | sc_x_bucket_tongs
//         sc_x_shovel_heap  | sc_x_brick_pile     | sc_x_coal_scatter | sc_x_cut_tub_ladle
import { mk, item, box, cylV, cylH, bar, rod, rim, bricks, slagBlocks, heap, rust, soot, cage, basket, chainDrop, link, hook, wheel, oak, charPlanks, sack, barrel, water, tongs, ladle,
  H, idx, cl, DP, EA, BK, I, WD, ST, HL, FL, CP, SK, WT, MS, CL } from './_scenery_kit.mjs';

const COAL = [DP[0], DP[1], DP[2], DP[3], I[2], I[3]], COKE = [BK[1], BK[2], BK[3], BK[4], ST[3], ST[4]];
// an iron eye plate at the top of the image, flush with the vault
const eye = (img, cx) => { box(img, cx - 5, 0, 10, 3, I, 3, { hi: 1 }); img.px(cx - 3, 1, I[5]); img.px(cx + 2, 1, I[5]); for (let a = 0; a < 16; a++) img.px(Math.round(cx + Math.cos(a / 16 * Math.PI * 2) * 3), Math.round(7 + Math.sin(a / 16 * Math.PI * 2) * 3.5), I[Math.cos(a / 16 * Math.PI * 2) > 0.3 ? 4 : 3]); };

const hoistBlock = () => mk(60, 84, (img) => {
  box(img, 2, 0, 56, 12, WD, 2, { hi: 1 }); for (let i = 2; i < 58; i++) img.px(i, 11, WD[0]); for (const x of [14, 40]) { bar(img, x, 0, 3, 12, 3); }
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) img.px(26 + i, 12 + j, I[3]); eye(img, 28);
  // the pulley block: two iron cheeks and a sheave, a swivel eye, a hook below on a short chain
  bar(img, 22, 18, 3, 16, 3); bar(img, 33, 18, 3, 16, 3); for (let j = 0; j < 11; j++) for (let i = 0; i < 11; i++) { const d = Math.hypot(i - 5, j - 5); if (d < 5.6) img.px(24 + i - 1 + 0, 20 + j, d < 2 ? I[0] : I[cl(2 + (i > 6 ? 2 : 0) + (d > 4.2 ? 1 : 0), 0, 5)]); }
  chainDrop(img, 28, 34, 66, { s: 8, sp: 5.5 }); hook(img, 29, 66); soot(img, 4, 0, 52, 6, WD[1]);
  return []; });

const chainHook = () => mk(22, 78, (img) => { eye(img, 11); chainDrop(img, 11, 12, 56, { s: 9, sp: 6.5 });
  for (let j = 0; j < 8; j++) { img.px(11, 55 + j, I[4]); img.px(10, 55 + j, I[2]); } for (let j = 0; j < 12; j++) { const x = Math.round(11 - Math.sin(j / 11 * Math.PI * 0.95) * 7), y = 62 + Math.round(j * 0.9); img.px(x, y, I[3]); img.px(x + 1, y, I[4]); img.px(x - 1, y, I[2]); } img.px(7, 74, I[2]); img.px(6, 72, I[3]); img.px(5, 70, I[3]);
  rust(img, 10, 58, 6); return []; });

const hangLamp = () => mk(22, 74, (img) => { eye(img, 11); chainDrop(img, 11, 12, 44, { s: 7, sp: 5 }); box(img, 7, 44, 8, 3, I, 3, { hi: 1 }); const fl = cage(img, 11, 47, 10, 18); return [fl]; });

const flueHoodC = () => mk(56, 56, (img) => {
  box(img, 20, 0, 16, 8, I, 3, { hi: 1 }); bar(img, 19, 6, 18, 2, 4); cylV(img, 22, 8, 12, 10, I, 3);
  for (let j = 0; j < 22; j++) { const t = j / 21, hw = 7 + 20 * t, y = 18 + j; for (let x = Math.round(28 - hw); x < Math.round(28 + hw); x++) { const u = (x - (28 - hw)) / (2 * hw); img.px(x, y, I[cl(2 + (u > 0.8 ? 2 : u > 0.5 ? 1 : u < 0.15 ? -1 : 0) + (j === 21 ? 1 : 0), 0, 5)]); } }
  for (let x = 0; x < 56; x++) { img.px(x, 40, I[x > 28 ? 4 : 2]); img.px(x, 41, I[1]); } for (const x of [8, 46]) { bar(img, x, 8, 2, 10, 3); } rod(img, 10, 10, 22, 18, I, 3, 1); rod(img, 45, 10, 35, 18, I, 3, 1);
  soot(img, 22, 20, 12, 18, DP[1]); rust(img, 16, 28, 8); return []; });

const tongsHang = () => mk(24, 90, (img) => { eye(img, 12); chainDrop(img, 12, 12, 34, { s: 8, sp: 5.5 }); hook(img, 13, 33);
  // long crucible tongs hung by one rein over the hook: two arms bowed outward to a crucible-gripping ring
  for (let j = 0; j < 46; j++) { const t = j / 45, bow = Math.sin(t * Math.PI) * 5; img.px(Math.round(12 - 1 - bow * (j > 8 ? 1 : 0.3)), 38 + j, I[j % 7 === 0 ? 4 : 3]); img.px(Math.round(13 + bow * (j > 8 ? 1 : 0.3)), 38 + j, I[j % 7 === 0 ? 5 : 4]); }
  img.px(12, 38, I[5]); img.px(13, 38, I[5]); img.px(12, 39, I[4]); bar(img, 10, 42, 5, 2, 4); img.px(12, 49, I[2]); img.px(13, 49, I[2]);
  for (const y of [66, 78]) { bar(img, 6, y, 4, 2, 2); bar(img, 15, y, 4, 2, 4); }
  return []; });

const ladleRail = () => mk(72, 70, (img) => {
  for (const x of [8, 62]) { eye(img, x); chainDrop(img, x, 12, 22, { s: 7, sp: 5 }); }
  bar(img, 2, 22, 68, 4, 3); for (let i = 3; i < 69; i += 13) { img.px(i, 23, I[5]); }
  for (const [x, len] of [[16, 14], [34, 26], [52, 18]]) { hook(img, x + 1, 26, {}); ladle(img, x, 33, len); }
  return []; });

const smokeBaffle = () => mk(60, 22, (img) => {
  for (const x of [6, 18, 40, 52]) bar(img, x, 0, 2, 12, 3);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 56; i++) img.px(2 + i, 12 + j, I[cl(2 + (j === 0 ? 2 : 0) - (j > 5 ? 1 : 0) + (i > 44 ? 1 : 0) + (H(i >> 4, 1, 2) > 0.8 ? -1 : 0), 0, 5)]);
  for (let i = 2; i < 58; i++) img.px(i, 19, DP[1]); soot(img, 4, 12, 52, 8, DP[1]); rust(img, 12, 13, 5); rust(img, 36, 13, 6); return []; });

const coalBasket = () => mk(32, 64, (img) => {
  eye(img, 16); for (let j = 8; j < 30; j++) { img.px(15, j, WD[3 + (j % 3 === 0 ? 1 : 0)]); img.px(16, j, WD[4]); }
  rod(img, 16, 28, 4, 40, WD, 3, 1); rod(img, 16, 28, 28, 40, WD, 3, 1);
  for (let j = 0; j < 20; j++) { const t = j / 19, hw = 13 - t * 3, x0 = Math.round(16 - hw), x1 = Math.round(16 + hw); for (let X = x0; X < x1; X++) { const u = (X - x0) / (x1 - x0); img.px(X, 40 + j, WD[cl(2 + (Math.floor((j + (X >> 2)) / 2) % 2) + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j > 17 ? 1 : 0), 0, 5)]); } }
  for (let X = 2; X < 30; X++) { img.px(X, 40, I[X > 16 ? 4 : 3]); img.px(X, 41, I[X > 16 ? 3 : 1]); }
  heap(img, 5, 40, 22, 6, COAL, 2, { cs: 3, seed: 8 }); return []; });

const rafterEnd = () => mk(60, 30, (img) => {
  charPlanks(img, 0, 0, 52, 14, { vert: false, bw: 14, seed: 4, rim: false });
  // burnt through: the end is ragged (stepped), with a split splinter hanging below
  const cut = [[52, 0], [49, 3], [47, 7], [44, 10], [43, 14]]; for (const [x, y] of cut) for (let j = y; j < 14; j++) for (let i = x; i < 52; i++) img.px(i, j, 0);
  for (const [x, l] of [[36, 12], [40, 18], [43, 9]]) for (let j = 0; j < l; j++) for (let i = 0; i < 3; i++) img.px(x + i, 14 + j, BK[cl((i === 2 ? 3 : i === 0 ? 0 : 1) - (j > l - 3 ? 1 : 0), 0, 4)]);
  img.px(41, 29, 0); for (const [x, y] of [[47, 5], [45, 9]]) { img.px(x, y, CP[0]); img.px(x + 1, y, EA[1]); }
  box(img, 6, 0, 5, 14, I, 3, { hi: 1 }); box(img, 5, 12, 7, 2, I, 2); return []; });

const sootWeb = () => mk(40, 34, (img) => {
  // a corner web: three radials from the corner (top-left) and four sagging arcs between, in ash grey
  const c = ST[3], c2 = ST[2];
  for (const [ex, ey] of [[38, 1], [34, 16], [20, 30], [2, 30]]) img.line(1, 1, ex, ey, c2);
  for (const r of [8, 14, 20, 27]) { let prev = null; for (let a = 0; a <= 12; a++) { const t = a / 12 * Math.PI / 2, sag = Math.sin(a / 12 * Math.PI) * 2.2, x = Math.round(1 + Math.cos(t) * r), y = Math.round(1 + Math.sin(t) * r + sag * 0.5); if (prev) img.line(prev[0], prev[1], x, y, c); prev = [x, y]; } }
  return []; });

const clinkerPair = () => mk(34, 14, (img) => { heap(img, 2, 14, 18, 12, EA, 2, { cs: 7, seed: 5, glaze: true, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.6) }); heap(img, 21, 14, 12, 8, EA, 3, { cs: 6, seed: 9, glaze: true, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.6) }); return []; });

const ashPailScoop = () => mk(34, 34, (img) => {
  for (let j = 0; j < 14; j++) { const hw = 7 - j * 0.15; for (let x = Math.round(10 - hw); x < Math.round(10 + hw); x++) { const u = (x - (10 - hw)) / (2 * hw); img.px(x, 20 + j, I[cl(2 + (u > 0.65 ? 2 : u < 0.2 ? -1 : 0) + (j === 0 ? 1 : 0) - (j > 11 ? 1 : 0), 0, 5)]); } }
  for (let i = 2; i < 18; i++) img.px(i, 19, I[i > 10 ? 5 : 4]); for (let i = 4; i < 17; i++) img.px(i, 18, BK[i > 10 ? 4 : 3]); bar(img, 3, 25, 14, 1, 3);
  for (let a = 0; a < 14; a++) { const t = a / 13 * Math.PI; img.px(Math.round(10 - Math.cos(t) * 7), Math.round(18 - Math.sin(t) * 7), I[3]); }
  // an ash scoop: an iron blade at the floor and a handle leant up and to the right (stepped)
  for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) img.px(21 + i, 28 + j, I[cl(2 + (j === 0 ? 2 : 0) + (i > 7 ? 1 : 0) - (j > 4 ? 1 : 0), 0, 5)]);
  for (let t = 0; t < 26; t++) { img.px(23 + Math.round(t * 5 / 26), 28 - t, WD[3]); img.px(24 + Math.round(t * 5 / 26), 28 - t, WD[4]); }
  return []; });

export const cokeBasket = () => mk(24, 22, (img) => {
  for (let j = 0; j < 14; j++) { const hw = 10 - j * 0.12, x0 = Math.round(12 - hw), x1 = Math.round(12 + hw); for (let X = x0; X < x1; X++) { const u = (X - x0) / (x1 - x0); img.px(X, 8 + j, WD[cl(2 + (Math.floor((j + (X >> 2)) / 2) % 2) + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j > 11 ? 1 : 0), 0, 5)]); } }
  for (let X = 1; X < 23; X++) { img.px(X, 8, I[X > 12 ? 4 : 3]); img.px(X, 9, I[X > 12 ? 3 : 1]); } heap(img, 3, 8, 18, 7, COKE, 2, { cs: 3, seed: 2 }); return []; });

const coalSackPair = () => mk(46, 22, (img) => { sack(img, 12, 22, 20, 16, DP, 2); sack(img, 33, 22, 20, 14, DP, 2, { tie: BK[2] }); return []; });

const slagBlocksF = () => mk(34, 22, (img) => { slagBlocks(img, 2, 12, 30, 10, { ch: 10, bw: 14, seed: 7, rim: false }); slagBlocks(img, 8, 2, 16, 10, { ch: 10, bw: 16, seed: 8, rim: true }); return []; });

const bucketTongs = () => mk(38, 26, (img) => {
  for (let j = 0; j < 18; j++) { const hw = 7 - j * 0.08, x0 = Math.round(10 - hw), x1 = Math.round(10 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0) / (x1 - x0); img.px(x, 8 + j, WD[cl(2 + (u > 0.65 ? 1 : u < 0.2 ? -1 : 0) + (j === 0 ? 1 : 0) - (j > 16 ? 1 : 0), 0, 5)]); } }
  for (const y of [11, 21]) bar(img, 2, y, 17, 2, 3); for (let i = 3; i < 17; i++) img.px(i, 8, WT[2]); rod(img, 3, 8, 10, 1, I, 3, 1); rod(img, 17, 8, 10, 1, I, 3, 1);
  // tongs laid on the ground beside it: two arms, a pivot, jaws
  for (let i = 0; i < 18; i++) { img.px(19 + i, 23, I[4]); img.px(19 + i, 25, I[2]); } for (let i = 0; i < 18; i++) img.px(19 + i, 24, I[i < 12 ? 3 : 2]); img.px(30, 23, I[5]); img.px(30, 25, I[5]); for (let j = 0; j < 3; j++) img.px(37, 23 + j, I[3]);
  return []; });

const shovelHeap = () => mk(40, 32, (img) => { heap(img, 2, 32, 30, 14, COAL, 2, { cs: 4, seed: 33 });
  for (let t = 0; t < 26; t++) { img.px(24 + Math.round(t * 6 / 26), 20 - t + 6, WD[3]); img.px(25 + Math.round(t * 6 / 26), 20 - t + 6, WD[4]); }
  for (let j = 0; j < 7; j++) for (let i = 0; i < 9; i++) { if (j < 2 && (i < 1 || i > 7)) continue; img.px(19 + i, 21 + j, I[cl(2 + (i > 6 ? 2 : 0) + (j === 0 ? 1 : 0), 0, 5)]); } return []; });

const brickPile = () => mk(34, 14, (img) => { for (let r = 0; r < 3; r++) { const off = (r % 2) * 4, y = 14 - (r + 1) * 4; for (let x = 2 + off; x + 8 <= 32 - (r === 2 ? 6 : 0); x += 9) { const hh = H(x, r, 3); for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) img.px(x + i, y + j, EA[cl(2 + (hh > 0.6 ? 1 : hh < 0.3 ? -1 : 0) + (j === 0 ? 1 : 0), 0, 5)]); for (let j = 0; j < 4; j++) img.px(x + 8, y + j, BK[2]); } } rim(img, 2, 2, 30, 12, true, false); return []; });

const coalScatter = () => mk(44, 8, (img) => { for (const [x, y, w, h] of [[2, 3, 6, 5], [11, 4, 5, 4], [19, 2, 8, 6], [30, 4, 5, 4], [37, 3, 5, 5], [24, 6, 4, 2], [8, 6, 3, 2]]) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1) && w > 4) continue; img.px(x + i, y + j, COAL[cl(2 + (j === 0 ? 2 : 0) + (i > w * 0.6 ? 1 : 0) - (j === h - 1 ? 1 : 0), 0, 5)]); } } return []; });

const cutTubLadle = () => mk(34, 38, (img) => {
  barrel(img, 12, 12, 22, 26, { R: WD, b: 2, hoops: [1, 10, 21], seed: 4 }); for (let j = 0; j < 4; j++) for (let i = 3; i < 21; i++) img.px(i, 10 + j, WT[j < 2 ? 2 : 1]); for (let i = 6; i < 12; i++) img.px(i, 10, MS[1]);
  // a ladle hung over the front of the rim by a hooked handle, its bowl against the staves
  for (let i = 0; i < 4; i++) img.px(21 + i, 9, I[4]); for (let j = 0; j < 4; j++) img.px(24, 9 + j, I[3]); ladle(img, 23, 12, 6);
  return []; });

const H1 = (k, t, a, p, l) => item(k, t, a, p, l);
export const ITEMS = [
  H1('sc_c_hoist_block', 'An oak beam stub bolted to the vault, an iron pulley block (two cheeks, a sheave) and a heavy chain to a hook; low edge 96 when hung', 'ceil', hoistBlock),
  H1('sc_c_chain_hook', 'An iron eye plate, a heavy chain with 9 px links and a great hook, hanging 76', 'ceil', chainHook),
  H1('sc_c_hang_lamp', 'A caged lamp on a chain from an eye plate (flames), hanging 72', 'ceil', hangLamp),
  H1('sc_c_flue_hood', 'A sheet-iron flue hood hung on two rods from the vault, a collared pipe going up into it', 'ceil', flueHoodC),
  H1('sc_c_tongs_hang', 'A chain and hook from the vault with a pair of long crucible tongs hung on it', 'ceil', tongsHang),
  H1('sc_c_ladle_rail', 'An iron rail hung on two chains from eye plates, three ladles of different lengths on hooks', 'ceil', ladleRail),
  H1('sc_c_smoke_baffle', 'A sooted sheet-iron smoke baffle hung by four rods from the vault', 'ceil', smokeBaffle),
  H1('sc_c_coal_basket', 'A wicker basket of coal slung on a rope from an eye plate, a spreader of two arms', 'ceil', coalBasket),
  H1('sc_c_rafter_end', 'A charred rafter fixed to the vault by an iron strap, burnt through and ending in a ragged splintered tail', 'ceil', rafterEnd),
  H1('sc_c_soot_web', 'A soot-grey cobweb across a beam corner (radials and sagging arcs)', 'ceil', sootWeb),
  H1('sc_x_clinker_pair', 'Two glazed clinker lumps (12 and 8 high)', 'floor', clinkerPair, 'front'),
  H1('sc_x_ash_pail_scoop', 'An iron ash pail with a bail and an iron ash scoop leaning on a stepped run', 'floor', ashPailScoop, 'front'),
  H1('sc_x_coke_basket', 'A single wicker coke basket (14) heaped with coke', 'floor', cokeBasket, 'front'),
  H1('sc_x_coal_sack_pair', 'Two black coal sacks side by side (16 and 14)', 'floor', coalSackPair, 'front'),
  H1('sc_x_slag_blocks', 'Two cast slag blocks, one on the other, glazed faces', 'floor', slagBlocksF, 'front'),
  H1('sc_x_bucket_tongs', 'A stave bucket with a bail, water at the rim, and a pair of tongs lying on the floor beside it', 'floor', bucketTongs, 'front'),
  H1('sc_x_shovel_heap', 'A short heap of coal with an iron shovel stuck in it, handle leant (stepped run)', 'floor', shovelHeap, 'front'),
  H1('sc_x_brick_pile', 'A flat pile of clinker bricks, three courses (12 high)', 'floor', brickPile, 'front'),
  H1('sc_x_coal_scatter', 'A low scatter of coal lumps (6 high)', 'floor', coalScatter, 'front'),
  H1('sc_x_cut_tub_ladle', 'A cut-down stave tub with water and a ladle hung over its rim', 'floor', cutTubLadle, 'front'),
];
