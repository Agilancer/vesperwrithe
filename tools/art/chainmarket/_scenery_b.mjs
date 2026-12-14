// Chainmarket scenery B (floor): chests, casks and heaps.
//  sc_padlock_chest 30x24 | sc_strongboxes_stacked 26x34 | sc_barrel 26x36 | sc_barrel_tap 46x32 | sc_water_butt 30x42
//  sc_barrels_two 58x38 | sc_crate_stack 36x54 | sc_sack_heap 52x32 | sc_cloth_bale 36x24 | sc_herb_basket 26x28
import { mk, item, box, cylV, cylH, bar, rod, oak, blob, sackP, barrelP, crateP, padlock, hasp, verd, rust, chalk, slab, rows, chainDrop,
  H, idx, cylTone, ST, DP, I, WD, BK, EA, GR, LF, WX, BZ, VG, LM, cl, SK } from './_scenery_kit.mjs';

const padlockChest = () => mk(32, 24, (img) => {
  // a flat-lidded counting-house chest: dark oak, a strap each end, a hinge strap across the lid, a big brass lock plate with a padlock through a hasp
  oak(img, 1, 5, 30, 19, 3, { bw: 6, seed: 5 }); box(img, 0, 2, 32, 4, WD, 4, { hi: 2 }); box(img, 0, 5, 32, 2, I, 3, { hi: 1 });
  for (const x of [3, 25]) { bar(img, x, 2, 4, 22, 3); img.px(x + 1, 8, I[5]); img.px(x + 1, 18, I[5]); }
  box(img, 0, 22, 32, 2, I, 2); box(img, 12, 7, 8, 9, BZ, 3, { hi: 1 }); for (let j = 9; j < 14; j++) img.px(15, j, DP[0]); img.px(16, 9, BZ[6]);
  hasp(img, 11, 4, 10, 3); padlock(img, 14, 14, 6); verd(img, 13, 8, 4);
  for (let x of [1, 28]) { img.px(x, 12, I[5]); img.px(x + 1, 12, I[4]); }
  rust(img, 5, 12, 6);
});

const strongboxesStacked = () => mk(26, 36, (img) => {
  // two iron-bound boxes: the lower the wider, the upper corded shut with a lead seal
  box(img, 0, 18, 26, 18, WD, 3, { hi: 2 }); for (let j = 18; j < 36; j += 6) for (let i = 1; i < 25; i++) if (H(i >> 3, j, 2) > 0.55) img.px(i, j + 3, WD[2]);
  for (const x of [2, 20]) bar(img, x, 18, 4, 18, 3); box(img, 0, 18, 26, 2, I, 3, { hi: 1 }); box(img, 0, 34, 26, 2, I, 2);
  box(img, 10, 24, 6, 7, BZ, 3, { hi: 1 }); img.px(12, 27, DP[0]); img.px(12, 28, DP[0]); padlock(img, 10, 18, 6);
  box(img, 3, 3, 20, 15, WD, 4, { hi: 2 }); for (const x of [5, 18]) bar(img, x, 3, 3, 15, 3); box(img, 3, 3, 20, 2, I, 3, { hi: 1 });
  for (let i = 9; i < 15; i++) { img.px(i, 9, BK[4]); img.px(i, 10, BK[2]); } img.px(12, 11, WX[1]); img.px(13, 11, WX[0]); img.px(12, 12, WX[1]); img.px(13, 12, WX[0]);
  rust(img, 6, 24, 5);
});

const barrel = () => mk(26, 36, (img) => {
  barrelP(img, 13, 1, 24, 35, { b: 3 });
  // the guild's chalk mark and a tally, a bung hole with its bung
  chalk(img, 7, 12, 10, 2, 5); box(img, 17, 22, 3, 3, WD, 2); img.px(18, 23, DP[1]);
  rust(img, 4, 4, 4);
});

const barrelTap = () => mk(48, 34, (img) => {
  // a cask on its side in a two-piece oak stillage: bulged staves running along it, hoops standing, a brass tap in its head, a drip tray
  box(img, 4, 29, 6, 5, WD, 3); box(img, 36, 29, 6, 5, WD, 3); box(img, 2, 28, 42, 2, WD, 4, { hi: 1 });
  for (let i = 3; i < 43; i++) { const t = (i - 3) / 39, hh = 25 * (0.84 + 0.16 * Math.sin(t * Math.PI)), y0 = Math.round(14 - hh / 2 + 1), y1 = Math.round(14 + hh / 2 + 1);
    for (let y = y0; y < y1; y++) { const v = (y - y0 + 0.5) / (y1 - y0), tn = 3 + (v < 0.14 ? 2 : v < 0.38 ? 1 : v < 0.7 ? 0 : v < 0.9 ? -1 : -2) - (((y - y0) % 6 === 4) ? 1 : 0); img.px(i, y, WD[cl(tn, 0, 5)]); } }
  for (const x of [8, 14, 30, 36]) for (let y = 3; y < 27; y++) if (img.a(x, y)) { img.px(x, y, I[y < 8 ? 5 : 3]); img.px(x + 1, y, I[y < 8 ? 4 : 2]); }
  for (let y = 3; y < 26; y++) { if (img.a(43, y)) img.px(43, y, WD[4]); }
  for (let y = 12; y < 20; y++) for (let x = 43; x < 46; x++) img.px(x, y, BZ[y === 12 ? 5 : x === 45 ? 4 : 3]); box(img, 44, 18, 3, 6, BZ, 4); img.px(45, 24, BZ[2]);          // the tap
  box(img, 40, 28, 8, 2, I, 2);
  rust(img, 12, 6, 5);
});

const waterButt = () => mk(30, 44, (img) => {
  // a water butt: tall, slightly tapered, three hoops, a lipped plank lid, a brass spigot at the foot, on a stone plinth
  box(img, 1, 40, 28, 4, ST, 4, { hi: 2 }); for (let i = 2; i < 28; i += 9) img.px(i, 43, ST[2]);
  for (let j = 0; j < 39; j++) { const hw = 11 - (1 - j / 39) * 1.2 + (j > 3 && j < 36 ? 0.8 * Math.sin((j / 39) * Math.PI) : 0), x0 = Math.round(15 - hw), x1 = Math.round(15 + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (15 - hw)) / (2 * hw); let t = 3 + cylTone(u); if ((x - x0) % 6 === 0 && x > x0 + 1) t -= 1; if (j > 38 - 1) t -= 1; img.px(x, 4 + j, WD[cl(t, 0, 5)]); } }
  for (const y of [8, 22, 35]) for (let j = 0; j < 2; j++) for (let x = 3; x < 28; x++) if (img.a(x, y + j)) img.px(x, y + j, I[j === 0 ? (x > 18 ? 5 : 3) : (x > 18 ? 4 : 2)]);
  box(img, 3, 1, 24, 4, WD, 4, { hi: 2 }); for (let i = 7; i < 26; i += 7) img.px(i, 3, WD[2]); box(img, 12, 0, 7, 2, WD, 3, { hi: 1 });                       // the lid and its grip
  box(img, 24, 34, 6, 3, BZ, 3, { hi: 1 }); box(img, 28, 33, 2, 5, BZ, 4); img.px(29, 38, BZ[2]);
  // a green waterline stain run down from the lid joint
  for (let j = 0; j < 8; j++) { img.px(8, 6 + j, VG[1]); img.px(9, 6 + j, VG[j % 3 ? 0 : 1]); }
});

const barrelsTwo = () => mk(58, 40, (img) => {
  barrelP(img, 16, 3, 28, 37, { b: 3, hoops: [4, 13, 25, 32] }); barrelP(img, 43, 7, 26, 33, { b: 2, hoops: [3, 11, 22, 28] });
  // a lid board leans on the left cask, a ladle lies on the right head
  box(img, 11, 0, 12, 4, WD, 4, { hi: 2 }); rod(img, 36, 7, 50, 7, WD, 4, 1); box(img, 49, 6, 4, 2, WD, 3);
  chalk(img, 40, 16, 8, 2, 9); chalk(img, 11, 18, 10, 2, 3);
});

const crateStack = () => mk(38, 56, (img) => {
  crateP(img, 0, 28, 36, 28, { seed: 2, band: true }); crateP(img, 5, 5, 28, 24, { seed: 7 });
  box(img, 5, 5, 28, 2, WD, 5, { hi: 1 }); for (let i = 7; i < 30; i += 6) img.px(i, 6, WD[3]);
  chalk(img, 8, 40, 12, 2, 11); for (let i = 22; i < 30; i++) { img.px(i, 44, WX[1]); } img.px(29, 43, WX[1]);
  rod(img, 14, 50, 30, 34, WD, 2, 1);
});

const sackHeap = () => mk(54, 34, (img) => {
  sackP(img, 12, 34, 20, 16, WX, 0); sackP(img, 33, 34, 20, 15, WX, -1); sackP(img, 47, 33, 14, 13, WX, 0); sackP(img, 22, 21, 18, 15, WX, 1); sackP(img, 38, 20, 16, 14, WX, 0);
  chalk(img, 8, 26, 8, 1, 4); for (let i = 0; i < 4; i++) img.px(36 + i, 27, BK[3]);
});

const clothBale = () => mk(38, 26, (img) => {
  // a bale of cloth sewn up in undyed canvas, corded with tarred rope in both directions, an indigo stencil mark; folds run in bands of three tones
  for (let j = 0; j < 23; j++) for (let i = 0; i < 38; i++) { const cut = (j < 2 && (i < 2 - j || i > 35 + j)) || (j > 20 && (i < j - 20 || i > 57 - j)); if (cut) continue; const v = j < 2 ? 2 : j < 9 ? 1 : j < 16 ? 0 : j < 20 ? 0 : -1; let t = v + (i > 34 ? 1 : i < 2 ? -1 : 0); if (((i + 3) % 13 < 2) && j > 3 && j < 20) t -= 1; img.px(i, 3 + j, WX[cl(t, 0, 2)]); }
  for (const x of [8, 18, 29]) for (let j = 3; j < 26; j++) if (img.a(x, j)) { img.px(x, j, BK[3]); img.px(x + 1, j, BK[2]); }
  for (const y of [9, 18]) for (let i = 0; i < 38; i++) if (img.a(i, y)) { img.px(i, y, BK[3]); img.px(i, y + 1, BK[2]); }
  for (let j = 11; j < 16; j++) for (let i = 21; i < 27; i++) if (j === 11 || j === 13 || j === 15 || i === 21) img.px(i, j, SK[4]);
});

const herbBasket = () => mk(28, 30, (img) => {
  // a wicker basket of cut herbs: woven rim and body in bands, two handles' stumps, sprigs of green over the top
  for (let j = 0; j < 14; j++) { const hw = 11 - (j > 10 ? 1 : 0) - (j > 12 ? 1 : 0), x0 = 14 - hw, x1 = 14 + hw; for (let x = x0; x < x1; x++) { const u = (x + 0.5 - x0) / (2 * hw), band = (j >> 1) % 2, gap = ((x + (band ? 2 : 0)) % 6) < 1; img.px(x, 16 + j, WD[cl(3 + (band ? 1 : 0) + (gap ? -2 : 0) + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j === 13 ? 1 : 0), 0, 5)]); } }
  box(img, 2, 14, 24, 3, WD, 4, { hi: 2 });
  for (const [cx, h, b] of [[7, 13, 3], [11, 15, 4], [15, 12, 3], [19, 14, 4], [23, 10, 3], [13, 16, 3]]) for (let j = 0; j < h; j++) { const w = j < h * 0.35 ? 3 : 2; for (let i = 0; i < w; i++) img.px(cx + i - 1, 15 - j, GR[cl(b + (i === w - 1 ? 1 : 0) - (j % 4 === 3 ? 1 : 0), 1, 5)]); }
  for (const x of [4, 22]) rod(img, x, 14, x + (x < 10 ? -2 : 2), 7, WD, 3, 2);
});

export const ITEMS = [
  item('sc_padlock_chest', 'Padlocked counting-house chest: flat iron-edged lid, an iron strap at each end, a brass lock plate with a hasp and a padlock', 'floor', padlockChest),
  item('sc_strongboxes_stacked', 'Two strongboxes stacked: the lower padlocked, the upper corded shut under a wax seal', 'floor', strongboxesStacked),
  item('sc_barrel', 'Market barrel (36): oak staves, four iron hoops, the guild\'s chalk mark and a bung', 'floor', barrel),
  item('sc_barrel_tap', 'Cask on its side in an oak stillage with a brass tap in its head and a drip tray', 'floor', barrelTap),
  item('sc_water_butt', 'Water butt (42): tapered staves, three hoops, a lipped plank lid and a brass spigot at the foot, on a stone plinth', 'floor', waterButt),
  item('sc_barrels_two', 'Two barrels of different heights, a lid board leaning on one, a ladle laid on the other', 'floor', barrelsTwo),
  item('sc_crate_stack', 'Two iron-banded shipping crates stacked, chalked with a count, a pry-bar leaning on them', 'floor', crateStack),
  item('sc_sack_heap', 'Heap of five grain sacks, tied at the neck, one chalk-marked', 'floor', sackHeap),
  item('sc_cloth_bale', 'Bale of cloth sewn in undyed canvas, corded with tarred rope, an indigo stencil mark', 'floor', clothBale),
  item('sc_herb_basket', 'Wicker basket of cut herbs with sprigs over the rim', 'floor', herbBasket),
];
