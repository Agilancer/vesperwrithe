// Cinder scenery C: vessels, work gear and water, floor pieces 21 to 30.
//  sc_f_tar_barrel   a tarred barrel with drips and a three-legged pitch pot | sc_f_barrel  a soot-black barrel with a burnt stave
//  sc_f_barrels_two  a barrel standing and one on its side on chocks         | sc_f_crate_stack  two crates and one on top
//  sc_f_grindstone   a stone between two oak uprights, water tray, crank wheel, pitman and treadle
//  sc_f_swage_block  a grooved swage block in an iron cradle on splayed legs (top at ~38)
//  sc_f_tool_lean    a shovel, a rake and a slag paddle leant against a tool rail (stepped runs)
//  sc_f_hand_pump    a clinker brick plinth, iron column, spouted head and a lever; a stave pail under the spout
//  sc_f_standpipe    a flanged iron standpipe 58 tall with a tap and a T handle | sc_f_sorting_table a sorting table with two sorted clinker heaps and a riddle leant on its leg
import { mk, item, box, cylV, cylH, bar, rod, rim, bricks, heap, rust, soot, barrel, crate, wheel, hook, chainDrop, tongs, ladle, water, oak,
  H, idx, cl, DP, EA, BK, I, WD, ST, HL, FL, CP, SK, WT, MS, CL, BZ } from './_scenery_kit.mjs';

const tarBarrel = () => mk(58, 38, (img) => {
  barrel(img, 15, 4, 26, 34, { R: DP, b: 2, hoops: [2, 11, 24, 30], seed: 5 });
  for (const [x, y, l] of [[8, 6, 9], [13, 9, 11], [19, 6, 7], [22, 12, 13]]) for (let j = 0; j < l; j++) { img.px(x, y + j, DP[0]); img.px(x + 1, y + j, DP[1]); }
  for (let i = 4; i < 25; i++) if (img.a(i, 4)) img.px(i, 4, DP[4]);
  // the pitch pot: a squat iron pot on three legs with a bail and a stirring stick
  for (let j = 0; j < 11; j++) { const hw = 7 * (0.7 + 0.3 * Math.sin((j / 10) * Math.PI * 0.9 + 0.3)), x0 = Math.round(44 - hw), x1 = Math.round(44 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0) / (x1 - x0); img.px(x, 22 + j, I[cl(2 + (u > 0.65 ? 2 : u < 0.2 ? -1 : 0) + (j === 0 ? 1 : 0) - (j > 8 ? 1 : 0), 0, 5)]); } }
  for (let i = 36; i < 53; i++) img.px(i, 21, i > 44 ? I[4] : I[3]); for (let i = 38; i < 51; i++) img.px(i, 20, DP[i > 46 ? 3 : 1]);
  for (const x of [38, 44, 50]) bar(img, x, 33, 3, 5, 3); rod(img, 38, 21, 44, 13, I, 3, 1); rod(img, 50, 21, 44, 13, I, 3, 1);
  rod(img, 46, 21, 54, 8, WD, 3, 2); for (let j = 0; j < 3; j++) img.px(46 + (j >> 1), 20 + j, DP[0]);
  return []; });

const barrel1 = () => mk(30, 38, (img) => {
  barrel(img, 14, 2, 26, 36, { R: BK, b: 2, hoops: [3, 12, 24, 32], seed: 2 });
  // a stave burnt through and an old lid ring
  for (let j = 24; j < 34; j++) for (let i = 7; i < 10; i++) img.px(i, j, BK[0]); for (let j = 28; j < 31; j++) img.px(7, j, EA[1]); img.px(8, 29, CP[0]);
  for (let i = 8; i < 21; i++) img.px(i, 2, BK[4]); rust(img, 18, 14, 6); rust(img, 6, 5, 5);
  box(img, 11, 0, 6, 3, BK, 3, { hi: 1 });
  return []; });

const barrelsTwo = () => mk(72, 38, (img) => {
  barrel(img, 15, 4, 26, 34, { R: WD, b: 2, hoops: [2, 11, 23, 30], seed: 3 }); soot(img, 4, 4, 5, 28, WD[1]);
  // a barrel lying on its side on two chocks: a cylinder, banded top to bottom
  const x0 = 32, L = 36, h = 24, y0 = 11;
  for (let i = 0; i < L; i++) { const hh = Math.round(h * (0.84 + 0.16 * Math.sin(((i + 0.5) / L) * Math.PI))), top = y0 + Math.round((h - hh) / 2);
    for (let j = 0; j < hh; j++) { const v = (j + 0.5) / hh; let t = 2 + (v < 0.16 ? 2 : v < 0.4 ? 1 : v < 0.68 ? 0 : v < 0.88 ? -1 : -2); if (i % 6 === 0 && j > 1 && j < hh - 1) t -= 1; if (i < 2 || i > L - 3) t -= 1; img.px(x0 + i, top + j, idx(BK, t)); } }
  for (const hx of [x0 + 4, x0 + 11, x0 + L - 13, x0 + L - 6]) { const hh = Math.round(h * (0.84 + 0.16 * Math.sin(((hx - x0 + 0.5) / L) * Math.PI))), top = y0 + Math.round((h - hh) / 2); for (let j = 0; j < hh; j++) { img.px(hx, top + j, I[3]); img.px(hx + 1, top + j, I[j < hh * 0.4 ? 4 : 2]); } }
  for (let j = 9; j < 14; j++) for (let i = 0; i < 2; i++) img.px(x0 + 18 + i, y0 + j, BK[0]); img.px(x0 + 18, y0 + 11, EA[1]);
  box(img, 34, 34, 9, 4, WD, 2, { hi: 1 }); box(img, 60, 34, 9, 4, WD, 2, { hi: 1 });
  for (let i = 14; i < 21; i++) img.px(x0 + i, y0 + 11, BK[0]); for (let j = 9; j < 13; j++) img.px(x0 + 17, y0 + j, EA[1]);
  return []; });

const crateStack = () => mk(60, 56, (img) => {
  crate(img, 2, 28, 28, 28, { R: WD, b: 2, seed: 1 }); crate(img, 31, 28, 28, 28, { R: WD, b: 2, seed: 2 }); crate(img, 12, 2, 28, 26, { R: WD, b: 2, seed: 4 });
  soot(img, 3, 30, 6, 24, WD[1]); soot(img, 32, 30, 5, 22, WD[1]); rust(img, 45, 31, 5); rust(img, 22, 5, 5);
  for (const [x, y] of [[8, 14], [20, 20]]) { img.px(x, y, BK[0]); img.px(x + 1, y, BK[0]); img.px(x + 2, y, BK[0]); }
  return []; });

const grindstone = () => mk(56, 40, (img) => {
  // oak uprights, the stone between (a cylinder with its axis along the view), water tray, axle
  for (const x of [8, 26]) { cylV(img, x, 6, 4, 34, WD, 3, { grain: true, seed: x }); } bar(img, 4, 38, 30, 2, 3, WD);
  for (let j = 0; j < 27; j++) { const v = (j + 0.5) / 27; for (let i = 0; i < 14; i++) { let t = 3 + (v < 0.15 ? 2 : v < 0.38 ? 1 : v < 0.7 ? 0 : v < 0.88 ? -1 : -2); if (i === 4 || i === 9) t -= 1; if (H(i >> 1, j >> 2, 7) > 0.8) t -= 1; img.px(12 + i, 6 + j, idx(ST, t + 1 + (i > 11 ? 1 : 0))); } }
  bar(img, 5, 18, 28, 3, 3); for (const x of [6, 31]) { img.px(x, 17, I[5]); }
  // water tray under the stone
  box(img, 9, 31, 20, 8, WD, 2, { hi: 1 }); for (let i = 0; i < 16; i++) img.px(11 + i, 31, i % 5 === 2 ? MS[2] : WT[2]); for (let i = 0; i < 16; i++) img.px(11 + i, 32, WT[1]);
  // crank wheel, pitman and treadle
  wheel(img, 40, 19, 6, { solid: true, hub: 1 }); bar(img, 33, 18, 7, 2, 3); rod(img, 43, 24, 45, 35, WD, 3, 2); img.px(43, 24, I[5]);
  box(img, 31, 35, 22, 3, WD, 3, { hi: 1 }); box(img, 50, 32, 5, 8, WD, 2, { hi: 1 });
  return []; });

const swageBlock = () => mk(36, 46, (img) => {
  // the block: square iron, grooves along the top edge, stamped holes, on an iron cradle with splayed legs
  for (let j = 0; j < 17; j++) for (let i = 0; i < 20; i++) { let t = 3 + (j === 0 ? 2 : 0) + (i > 16 ? 1 : 0) - (i < 2 ? 1 : 0) - (j > 14 ? 1 : 0); img.px(8 + i, 6 + j, I[cl(t, 0, 5)]); }
  for (const [x, w] of [[10, 5], [17, 3], [22, 5]]) for (let j = 0; j < 3; j++) for (let i = j; i < w - j; i++) img.px(x + i, 6 + j, DP[j === 0 ? 1 : 0]);
  for (const [x, y, l] of [[11, 12, 10], [13, 15, 6], [10, 18, 12]]) for (let i = 0; i < l; i++) { img.px(x + i, y, I[1]); img.px(x + i, y + 1, I[2]); }
  bar(img, 6, 23, 24, 3, 3); rod(img, 9, 26, 3, 45, I, 3, 3); rod(img, 28, 26, 33, 45, I, 3, 3); rod(img, 18, 26, 18, 45, I, 2, 2); bar(img, 4, 38, 28, 2, 2);
  rust(img, 12, 26, 5); rust(img, 24, 27, 5);
  return []; });

const toolLean = () => mk(56, 62, (img) => {
  // a tool rail on two charred posts, 40 over the floor
  for (const x of [4, 50]) { cylV(img, x, 18, 4, 44, BK, 2, { grain: true }); } bar(img, 2, 20, 54, 3, 3, WD);
  const lean = (x0, yb, len, dx, w, c) => { for (let t = 0; t < len; t++) { const x = x0 + Math.round((t * dx) / len); for (let i = 0; i < w; i++) img.px(x + i, yb - t, idx(WD, c + (i === w - 1 ? 1 : i === 0 && w > 1 ? -1 : 0))); } };
  // a shovel: square blade, handle with a D grip
  lean(15, 59, 56, 6, 2, 3); for (let j = 0; j < 10; j++) for (let i = 0; i < 11; i++) { if (j < 2 && (i < 2 || i > 8)) continue; img.px(10 + i, 61 - j, I[cl(2 + (i > 7 ? 2 : i < 2 ? -1 : 0) + (j === 9 ? 1 : 0) - (j < 2 ? 1 : 0), 0, 5)]); }
  for (let i = 0; i < 4; i++) img.px(19 + i, 4, WD[4]); img.px(19, 5, WD[3]); img.px(22, 5, WD[3]);
  // a rake: a bar with four teeth
  lean(30, 59, 54, 6, 2, 3); for (let i = 0; i < 14; i++) { img.px(24 + i, 53, I[i > 9 ? 4 : 3]); img.px(24 + i, 54, I[i > 9 ? 3 : 2]); } for (const x of [24, 29, 34, 38]) for (let j = 0; j < 5; j++) img.px(x, 55 + j, I[j > 3 ? 1 : 3]);
  // a slag paddle: a long flat blade on a pole
  lean(42, 59, 52, 5, 2, 3); for (let j = 0; j < 14; j++) for (let i = 0; i < 6; i++) img.px(38 + i, 59 - j, I[cl(2 + (i > 3 ? 1 : 0) + (j > 12 ? 1 : 0) - (i < 1 ? 1 : 0), 0, 5)]);
  rust(img, 41, 48, 5);
  return []; });

export const handPump = () => mk(52, 54, (img) => {
  // plinth, column, head with a spout, lever
  bricks(img, 18, 32, 20, 22, { ch: 5, bw: 10, seed: 9 }); box(img, 16, 30, 24, 3, I, 3, { hi: 1 });
  cylV(img, 24, 10, 7, 20, I, 3); bar(img, 23, 22, 9, 2, 4);
  cylV(img, 22, 4, 11, 8, I, 3); bar(img, 21, 3, 13, 2, 4); bar(img, 21, 11, 13, 1, 2);
  rod(img, 21, 8, 11, 8, I, 3, 3); rod(img, 11, 8, 11, 12, I, 3, 3); img.px(11, 14, WT[2]); img.px(11, 18, WT[2]); img.px(11, 24, WT[1]);
  rod(img, 33, 6, 50, 0 + 3, I, 3, 2); rod(img, 33, 6, 28, 10, I, 3, 2); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) img.px(46 + i, 6 + j, I[cl(3 + (j === 0 ? 1 : 0), 0, 5)]);
  box(img, 31, 5, 4, 5, I, 4, { hi: 1 });
  // a stave pail under the spout
  for (let j = 0; j < 14; j++) { const hw = 6 - j * 0.1; for (let x = Math.round(10 - hw); x < Math.round(10 + hw); x++) { const u = (x - (10 - hw)) / (2 * hw); img.px(x, 40 + j, idx(WD, 3 + (u > 0.6 ? 1 : u < 0.2 ? -1 : 0) + (j === 0 ? 1 : 0) - (j > 12 ? 1 : 0))); } }
  for (const y of [42, 50]) bar(img, 4, y, 13, 2, 3); for (let i = 5; i < 16; i++) img.px(i, 39, WT[2]);
  rust(img, 26, 14, 6); return []; });

const standpipe = () => mk(30, 62, (img) => {
  box(img, 5, 57, 20, 5, I, 2, { hi: 1 }); box(img, 8, 54, 14, 3, I, 3, { hi: 1 });
  cylV(img, 11, 8, 8, 48, I, 3); for (const y of [14, 28, 46]) bar(img, 10, y, 10, 2, 4);
  // the tap: a short pipe with a tiny dull bronze nozzle
  rod(img, 10, 36, 3, 36, I, 3, 4); for (let j = 0; j < 4; j++) img.px(2, 36 + j, BZ[3]); img.px(1, 38, BZ[2]); img.px(2, 41, WT[2]); img.px(2, 44, WT[1]);
  // valve spindle and T handle
  bar(img, 14, 3, 2, 6, 4); bar(img, 6, 1, 18, 3, 4);
  for (let j = 48; j < 55; j++) img.px(24 - (j - 48) % 2, j, WT[0]);
  rust(img, 15, 18, 6); rust(img, 12, 40, 5);
  return []; });

const sortingTable = () => mk(60, 56, (img) => {
  // trestle table top at 34: two A trestles, planks, a low stretcher
  for (const x of [6, 40]) { cylV(img, x, 22, 4, 34, WD, 2); cylV(img, x + 8, 22, 4, 34, WD, 2); }
  bar(img, 4, 44, 46, 3, 2, WD);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 52; i++) img.px(3 + i, 20 + j, WD[cl(4 - (j > 2 ? 2 : 0) - (i % 13 === 12 ? 1 : 0), 0, 5)]);
  for (let i = 3; i < 55; i++) img.px(i, 19, WD[5]);
  box(img, 3, 24, 52, 3, WD, 2);
  // sorted clinker on top: a heap of big lumps and a heap of small
  heap(img, 6, 19, 18, 12, EA, 2, { cs: 5, seed: 61, glaze: true }); heap(img, 28, 19, 20, 8, EA, 3, { cs: 3, seed: 62 });
  // a hand scoop in iron
  for (let i = 0; i < 6; i++) img.px(48 + i, 18, I[4]); for (let i = 0; i < 4; i++) img.px(50 + i, 17, I[3]);
  // riddle leant on the left leg: a wooden hoop with an iron mesh
  const cx = 52, cy = 38, r = 11; for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; if (d > r - 2) img.px(x, y, WD[cl(3 + (x - cx > 0 && y - cy < 4 ? 1 : 0) - (d > r - 1 && x < cx ? 1 : 0), 0, 5)]); else if (x % 3 === 0 || y % 3 === 0) img.px(x, y, I[x % 3 === 0 && y % 3 === 0 ? 4 : 2]); }
  return []; });

export const ITEMS = [
  item('sc_f_tar_barrel', 'A tarred barrel with drips and a glossy rim, and a squat three-legged iron pitch pot with a bail and a stirring stick', 'floor', tarBarrel),
  item('sc_f_barrel', 'A soot-black barrel 36 high, iron-hooped, one stave burnt through, a worn lid ring', 'floor', barrel1),
  item('sc_f_barrels_two', 'A barrel standing and a cask on its side (24 high) on two oak chocks', 'floor', barrelsTwo),
  item('sc_f_crate_stack', 'Three sooted oak crates, two below and one on top (28 each)', 'floor', crateStack),
  item('sc_f_grindstone', 'A grindstone between two oak uprights over a water tray, a crank wheel, a pitman rod and a treadle plank', 'floor', grindstone),
  item('sc_f_swage_block', 'A grooved swage block with stamped holes in an iron cradle on splayed legs, top at 38', 'floor', swageBlock),
  item('sc_f_tool_lean', 'A shovel, a rake and a slag paddle leant (stepped runs) against a tool rail on two charred posts', 'floor', toolLean),
  item('sc_f_hand_pump', 'A hand pump: clinker plinth, iron column, spouted head and a lever with a weight; a stave pail under the spout', 'floor', handPump),
  item('sc_f_standpipe', 'A flanged iron standpipe 58 high with collars, a tap with a dull nozzle and a T handle', 'floor', standpipe),
  item('sc_f_sorting_table', 'A trestle sorting table (top 34) with a heap of big clinker lumps, a heap of small, an iron scoop, and a round mesh riddle leant on the leg', 'floor', sortingTable),
];
