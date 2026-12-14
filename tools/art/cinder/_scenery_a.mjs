// Cinder scenery A: the forge's own forms, floor pieces 1 to 10.
//  sc_f_basket_stake   ribbed iron fire basket on a charred stake driven into a brick footing (flames)
//  sc_f_basket_post    tall charred post with an iron cradle and a ribbed basket, flame at ~96 (flames)
//  sc_f_stoker_stove   a bellied cast-iron stoker's stove on three legs with a flue pipe that elbows over (flames)
//  sc_f_crucible_stand a clay crucible on a firebrick pedestal with tongs hung from an iron post (flames)
//  sc_f_crucible_rack  three clay crucibles of different sizes on an iron two-shelf stand
//  sc_f_small_furnace  a portable clay-and-iron furnace on legs with a mouth and a chimney collar (flames)
//  sc_f_tuyere_stand   a lever bellows on a timber stand with an iron nozzle pipe
//  sc_f_foot_bellows   a wedge bellows pumped by a treadle and rod
//  sc_f_spoon_stand    a post stand holding a slag spoon on a pole and a skimmer paddle
//  sc_f_slag_heap      a heap of glazed slag lumps with cast cakes at its foot
import { mk, item, box, cylV, cylH, bar, rod, rim, bricks, heap, rust, soot, crucible, basket, tongs, chainDrop, link, hook, Img,
  H, idx, cl, DP, EA, BK, I, WD, ST, HL, FL, CP, SK, WT } from './_scenery_kit.mjs';

const basketStake = () => mk(30, 76, (img) => {
  const fl = basket(img, 14, 7, 18, 14);
  cylV(img, 12, 22, 5, 54, BK, 2, { grain: true, seed: 3 }); bar(img, 11, 42, 7, 2, 3); bar(img, 11, 60, 7, 2, 3);
  rod(img, 12, 40, 8, 21, I, 3, 1); rod(img, 17, 40, 21, 21, I, 3, 1);
  bricks(img, 6, 68, 18, 8, { ch: 4, bw: 8, seed: 4 }); bar(img, 8, 66, 14, 2, 2);
  return [fl]; });

const basketPost = () => mk(28, 108, (img) => {
  cylV(img, 11, 24, 7, 84, BK, 1, { grain: true, seed: 5 }); for (const y of [30, 60, 88]) bar(img, 10, y, 9, 2, 3);
  // the cradle: two iron arms curving from the post top out to the basket's sides
  rod(img, 12, 30, 5, 18, I, 3, 2); rod(img, 17, 30, 23, 18, I, 3, 2); bar(img, 9, 26, 11, 3, 3);
  const fl = basket(img, 14, 8, 20, 12);
  bricks(img, 6, 98, 18, 10, { ch: 5, bw: 9, seed: 7 }); bar(img, 8, 96, 14, 2, 2);
  return [fl]; });

export const stove = () => mk(38, 66, (img) => {
  // flue pipe: up from the lid, elbowed over to the right and open
  cylV(img, 13, 10, 7, 28, I, 3); for (const y of [14, 26]) bar(img, 12, y, 9, 2, 3);
  cylH(img, 13, 6, 18, 6, I, 3); bar(img, 30, 5, 3, 8, 3); for (let j = 0; j < 4; j++) img.px(31, 7 + j, DP[0]);
  // the lid, belly, door
  box(img, 8, 37, 18, 3, I, 3, { hi: 1 });
  for (let j = 0; j < 22; j++) { const t = j / 21, hw = 12 * (0.82 + 0.18 * Math.sin(Math.min(1, t * 1.3) * Math.PI * 0.9)); for (let x = Math.round(17 - hw); x < Math.round(17 + hw); x++) { const u = (x + 0.5 - (17 - hw)) / (2 * hw); img.px(x, 40 + j, idx(I, 2 + (u < 0.2 ? -1 : u < 0.6 ? 0 : u < 0.85 ? 1 : 2) + (j < 2 ? 1 : 0) - (j > 19 ? 1 : 0))); } }
  box(img, 11, 47, 11, 11, DP, 1, { hi: 1 }); bar(img, 11, 47, 11, 1, 4); for (const y of [50, 53]) for (let i = 13; i < 20; i += 1) img.px(i, y, EA[0]); img.px(21, 52, I[5]); img.px(21, 53, I[3]);
  for (const y of [47, 56]) bar(img, 10, y, 13, 1, 3);
  for (const lx of [9, 15, 22]) { bar(img, lx, 62, 3, 4, 3); } bar(img, 7, 61, 20, 1, 2);
  return [[16, 53]]; });

const crucibleStand = () => mk(44, 46, (img) => {
  // firebrick pedestal with an iron band, a crucible, an iron post with tongs hung from a hook
  bricks(img, 14, 34, 18, 12, { ch: 4, bw: 9, seed: 2, R: HL, b: 2, M: BK, mb: 2, blister: false }); bar(img, 13, 33, 20, 2, 3); bar(img, 13, 44, 20, 2, 2);
  crucible(img, 23, 33, 14, 18, { crack: true });
  cylV(img, 4, 4, 4, 42, I, 3); box(img, 2, 44, 8, 2, I, 2, { hi: 1 }); rod(img, 7, 7, 11, 7, I, 3, 2);
  tongs(img, 11, 9, 26);
  soot(img, 16, 36, 8, 8);
  return [[23, 15]]; });

const crucibleRack = () => mk(56, 44, (img) => {
  for (const x of [3, 49]) { cylV(img, x, 4, 4, 40, I, 3); box(img, x - 1, 42, 6, 2, I, 2); }
  rod(img, 6, 40, 49, 22, I, 2, 1);
  box(img, 6, 30, 43, 3, I, 3, { hi: 1 }); for (let x = 8; x < 52; x += 6) img.px(x, 32, I[1]);
  box(img, 6, 8, 43, 3, I, 3, { hi: 1 });
  crucible(img, 14, 29, 12, 15); crucible(img, 28, 29, 14, 19, { crack: true }); crucible(img, 42, 29, 10, 13);
  // lower shelf: a ladle lying and a small mould block
  box(img, 6, 41, 43, 2, I, 2, { hi: 1 }); box(img, 10, 38, 12, 3, HL, 2, { hi: 1 });
  for (let i = 0; i < 16; i++) img.px(26 + i, 39, WD[3]); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(42 + i, 38 + j, I[j === 0 ? 4 : 2]);
  return []; });

const smallFurnace = () => mk(44, 54, (img) => {
  // legs
  for (const x of [8, 20, 31]) bar(img, x, 44, 4, 10, 3); bar(img, 6, 44, 30, 2, 2);
  // clay body, iron bands
  for (let j = 0; j < 32; j++) { const hw = 14 * (0.93 + 0.07 * Math.sin((j / 31) * Math.PI)); for (let x = Math.round(22 - hw); x < Math.round(22 + hw); x++) { const u = (x + 0.5 - (22 - hw)) / (2 * hw); img.px(x, 13 + j, idx(HL, 2 + (u < 0.15 ? -1 : u < 0.55 ? 0 : u < 0.82 ? 1 : 2) + (j < 2 ? 1 : 0) - (j > 29 ? 1 : 0) + (H(x >> 2, j >> 2, 3) > 0.85 ? -1 : 0))); } }
  for (const y of [17, 31, 42]) { for (let x = 8; x < 36; x++) { const u = (x - 8) / 28; img.px(x, y, I[u > 0.6 ? 4 : u < 0.2 ? 2 : 3]); img.px(x, y + 1, I[u > 0.6 ? 3 : 1]); } }
  // the mouth: an arch, dark red-brown inside, with a firebrick lip
  for (let j = 0; j < 13; j++) for (let i = 0; i < 14; i++) { const x = 15 + i, y = 28 + j, dy = j < 5 ? 5 - j : 0, c = Math.abs(i - 6.5); if (c > 6.5 - dy * 0.8) continue; img.px(x, y, j < 3 ? DP[0] : i < 2 ? EA[0] : (i > 9 && j < 9 ? CP[0] : (j > 9 && i > 3 && i < 10 ? CP[1] : EA[0]))); }
  for (let i = 14; i < 30; i++) img.px(i, 41, HL[i > 22 ? 4 : 2]);
  img.px(19, 39, FL[0]); img.px(20, 39, FL[0]); img.px(21, 39, CP[1]); img.px(24, 40, FL[0]); img.px(25, 40, FL[0]);
  // chimney collar
  box(img, 14, 6, 16, 8, I, 3, { hi: 1 }); for (const x of [16, 22, 28]) img.px(x, 9, I[1]); bar(img, 13, 5, 18, 2, 4); for (let i = 17; i < 27; i++) img.px(i, 4, DP[0]);
  rust(img, 17, 18, 5); rust(img, 29, 32, 5);
  return [[22, 36]]; });

const tuyereStand = () => mk(62, 46, (img) => {
  for (const x of [8, 40]) { cylV(img, x, 24, 5, 22, WD, 2, { grain: true }); box(img, x - 1, 44, 7, 2, WD, 2); } bar(img, 8, 36, 37, 3, 3, WD);
  // the bellows: boards top and bottom, leather pleats between
  box(img, 10, 14, 34, 3, WD, 4, { hi: 1 }); box(img, 10, 28, 34, 3, WD, 3, { hi: 1 });
  for (let j = 17; j < 28; j++) for (let i = 10; i < 44; i++) { const p = (i - 10) % 7, t = p === 0 ? 1 : p < 3 ? 3 : p < 5 ? 2 : 2; img.px(i, j, BK[cl(t - (j > 24 ? 1 : 0), 0, 4)]); }
  for (let i = 10; i < 44; i += 7) for (let j = 17; j < 28; j++) img.px(i, j, BK[0]);
  // iron nozzle pipe to the left, bound to the board
  for (let i = 0; i < 12; i++) { const th = 5 - Math.floor(i / 5); for (let j = 0; j < th; j++) img.px(1 + i, 21 + j + (i > 6 ? 1 : 0), I[j === 0 ? 4 : j === th - 1 ? 1 : 3]); } bar(img, 8, 18, 3, 8, 3);
  // the handle: an iron lever up from the top board at the right, with a ring
  rod(img, 42, 14, 50, 4, I, 3, 2); for (let i = 0; i < 4; i++) { img.px(49 + i, 3, I[4]); img.px(49 + i, 6, I[2]); } img.px(49, 4, I[3]); img.px(49, 5, I[3]); img.px(52, 4, I[4]); img.px(52, 5, I[3]);
  box(img, 40, 12, 5, 4, I, 3, { hi: 1 });
  return []; });

const footBellows = () => mk(52, 40, (img) => {
  // frame, wedge bellows hinged at the left, treadle in front hinged at the right
  for (const x of [4, 34]) cylV(img, x, 26, 4, 14, WD, 2);
  box(img, 3, 22, 38, 4, WD, 3, { hi: 1 });
  img.poly([[4, 21], [36, 12], [36, 21]], (x, y) => { const p = (x - 4) % 6; return BK[cl((p === 0 ? 1 : p < 3 ? 3 : 2) - (y > 18 ? 1 : 0), 0, 4)]; });
  for (let i = 4; i < 36; i += 6) { const top = 21 - Math.round((i - 4) * 9 / 32); for (let y = top; y <= 20; y++) img.px(i, y, BK[0]); }
  img.poly([[3, 20], [37, 10], [37, 14], [3, 24]], (x, y) => WD[4 - (y < 12 + (37 - x) * 0.3 ? 0 : 1)]);
  box(img, 37, 18, 11, 4, I, 3, { hi: 1 }); bar(img, 44, 17, 3, 6, 4);
  // treadle plank with a rod up to the bellows' lifting arm
  box(img, 8, 35, 38, 3, WD, 3, { hi: 1 }); box(img, 44, 32, 7, 8, WD, 2, { hi: 1 }); rod(img, 28, 13, 28, 35, I, 3, 2); bar(img, 25, 12, 7, 2, 4);
  return []; });

const spoonStand = () => mk(34, 66, (img) => {
  box(img, 2, 62, 18, 4, BK, 2, { hi: 1 }); cylV(img, 7, 8, 7, 54, WD, 2, { grain: true, seed: 2 });
  for (const y of [18, 40]) { rod(img, 13, y, 19, y, I, 3, 2); img.px(19, y - 1, I[4]); img.px(20, y, I[3]); img.px(19, y + 2, I[2]); }
  // the spoon: a long oak pole leaned on the hooks, an iron bowl at the top
  cylV(img, 19, 8, 3, 54, WD, 3, { grain: true, seed: 5 }); bar(img, 18, 14, 5, 2, 3); bar(img, 18, 38, 5, 2, 3);
  // the bowl: a cup opening upward (rim, a dark slag skin inside, rounded belly), joined to the pole by a socket
  for (let j = 0; j < 8; j++) { const hw = j < 2 ? 6 : 6 - (j - 1) * 0.55, x0 = Math.round(20.5 - hw), x1 = Math.round(20.5 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0) / Math.max(1, x1 - x0); img.px(x, 2 + j, j === 0 ? I[5] : j === 1 ? (u > 0.15 && u < 0.85 ? DP[3] : I[3]) : I[cl((u > 0.65 ? 4 : u < 0.25 ? 1 : 2) - (j > 5 ? 1 : 0), 0, 5)]); } }
  bar(img, 19, 10, 3, 3, 4);
  // the skimmer: a flat paddle on a short pole at the left
  box(img, 1, 14, 4, 40, WD, 3, { hi: 1 }); box(img, 0, 6, 6, 9, I, 3, { hi: 1 }); img.px(2, 9, DP[0]); img.px(3, 9, DP[0]); img.px(2, 11, DP[0]); img.px(3, 11, DP[0]);
  return []; });

const slagHeap = () => mk(70, 40, (img) => {
  heap(img, 4, 40, 62, 36, I, 1, { cs: 6, seed: 9, glaze: true, rimc: ST[3], prof: (u) => (u < 0.5 ? Math.pow(Math.sin(u * Math.PI), 0.9) : 0.92 * Math.pow(Math.sin(Math.min(1, 0.5 + (u - 0.5) * 1.1) * Math.PI), 0.65)) * (u > 0.92 ? 0.7 : 1) });
  // cast cakes at the foot: round slag cakes seen from the side (flat, glazed)
  for (const [x, w] of [[0, 14], [54, 15]]) { for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) { const e = (i < 2 && j < 2) || (i > w - 3 && j < 2); if (e) continue; img.px(x + i, 32 + j, j < 2 ? DP[4] : i > w * 0.6 ? DP[3] : j > 5 ? DP[1] : DP[2]); } }
  return []; });

export const ITEMS = [
  item('sc_f_basket_stake', 'Ribbed iron fire basket on a charred oak stake, braced by two stays, driven into a brick footing; coals dull above the rim, basket at about 60 to 70 over the floor', 'floor', basketStake),
  item('sc_f_basket_post', 'A charred post 100 high strapped in iron, an iron cradle of two arms and a ribbed basket on top, rim at ~96 over the floor, on a brick plinth', 'floor', basketPost),
  item('sc_f_stoker_stove', "A bellied cast-iron stoker's stove on three legs with a door and draught slits; its flue pipe rises, collared, and elbows over to open air", 'floor', stove),
  item('sc_f_crucible_stand', 'A clay crucible on a firebrick pedestal; beside it an iron post with a hook from which a pair of tongs hangs', 'floor', crucibleStand),
  item('sc_f_crucible_rack', 'Three clay crucibles of different sizes on the top shelf of an iron stand, a ladle and a mould block on the lower shelf', 'floor', crucibleRack),
  item('sc_f_small_furnace', 'A portable clay-and-iron furnace on three iron legs: three bands, an arched mouth with dark red-brown inside and a chimney collar', 'floor', smallFurnace),
  item('sc_f_tuyere_stand', 'A lever bellows (two oak boards, pleated leather) on a timber stand, an iron nozzle pipe to the left and a ring-handled lever at the right', 'floor', tuyereStand),
  item('sc_f_foot_bellows', 'A wedge bellows on a frame, hinged at the back, worked by a treadle plank and an iron rod to the lifting arm', 'floor', footBellows),
  item('sc_f_spoon_stand', 'A post with two iron hooks holding a long slag spoon (oak pole, iron bowl) and a flat skimmer paddle, on a charred block', 'floor', spoonStand),
  item('sc_f_slag_heap', 'A heap of glazed slag lumps, cs 6, with a cast slag cake at either foot', 'floor', slagHeap),
];
