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
import { mk, item, box, cylV, cylH, bar, rod, rim, bricks, heap, rust, soot, crucible, basket, tongs, chainDrop, link, hook, Img, oak,
  H, idx, cl, DP, EA, BK, I, WD, ST, HL, FL, CP, SK, WT } from './_scenery_kit.mjs';

const basketStake = () => mk(30, 46, (img) => {
  const fl = basket(img, 14, 7, 18, 12);
  cylV(img, 12, 20, 5, 26, BK, 3, { grain: true, seed: 3 }); bar(img, 11, 30, 7, 2, 3);
  rod(img, 12, 28, 8, 19, I, 3, 1); rod(img, 17, 28, 21, 19, I, 3, 1);
  bricks(img, 6, 38, 18, 8, { ch: 4, bw: 8, seed: 4 }); bar(img, 8, 36, 14, 2, 2);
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

const crucibleStand = () => mk(72, 46, (img) => {
  // firebrick pedestal and a crucible with a pour spout; a tray of sand and a plate of ingot moulds beside it; tongs on a post
  bricks(img, 18, 34, 18, 12, { ch: 4, bw: 9, seed: 2, R: HL, b: 2, M: BK, mb: 2, blister: false }); bar(img, 17, 33, 20, 2, 3); bar(img, 17, 44, 20, 2, 2);
  crucible(img, 27, 33, 14, 18, { crack: true });
  for (let k = 0; k < 4; k++) { img.px(19 - k + 1 - 1, 17 + k, HL[k < 2 ? 4 : 3]); img.px(20 - k, 17 + k, HL[3]); }
  img.px(18, 15, HL[5]); img.px(19, 15, HL[4]); img.px(17, 16, EA[0]);
  cylV(img, 4, 4, 4, 42, I, 3); box(img, 2, 44, 8, 2, I, 2, { hi: 1 }); rod(img, 7, 7, 12, 7, I, 3, 2); tongs(img, 12, 9, 26);
  // ingot moulds: a cast iron plate with four trapezoid cavities, on two low blocks
  box(img, 42, 38, 28, 3, I, 3, { hi: 1 }); for (let k = 0; k < 4; k++) for (let j = 0; j < 2; j++) for (let i = 0; i < 5 - j; i++) img.px(44 + k * 6 + i + j * 0, 38 + j, DP[0]);
  box(img, 44, 41, 5, 5, I, 2); box(img, 63, 41, 5, 5, I, 2);
  // a sand tray: an oak box with a heap of sand
  box(img, 40, 28, 18, 5, WD, 3, { hi: 1 }); for (let i = 0; i < 16; i++) { const h = 2 + Math.round(Math.sin(i / 3)); for (let j = 0; j < h; j++) img.px(41 + i, 27 - j, BK[j === h - 1 ? 4 : 3]); }
  return [[27, 15]]; });

const clayBin = () => mk(46, 38, (img) => {
  // a plank bin of loam and clay: slatted sides, a clay lump and a wooden paddle
  for (const x of [3, 39]) cylV(img, x, 8, 4, 30, WD, 2, { grain: true, seed: x });
  oak(img, 6, 14, 33, 24, 3, { bw: 6, seed: 5 }); for (let i = 6; i < 39; i++) { img.px(i, 14, WD[5]); img.px(i, 37, WD[0]); }
  for (let i = 0; i < 34; i++) { const h = 6 + Math.round(3 * Math.sin(i / 4) + 1.5 * Math.sin(i / 1.7)); for (let j = 0; j < h; j++) img.px(5 + i, 13 - j, HL[cl(3 + (j === h - 1 ? 1 : 0) + (i > 24 ? 1 : 0) - (j < 2 ? 1 : 0), 0, 7)]); }
  for (let t = 0; t < 22; t++) { img.px(34 + Math.round(t * 5 / 22), 12 - t * 0, 0); } for (let t = 0; t < 26; t++) { const x = 38 + Math.round(t * 4 / 26); img.px(x, 14 - t * 0 - 0 + 0, 0); }
  bar(img, 5, 20, 36, 3, 3); bar(img, 5, 30, 36, 3, 2); rust(img, 12, 21, 6);
  return []; });

const smallFurnace = () => mk(50, 50, (img) => {
  bricks(img, 4, 40, 42, 10, { ch: 5, bw: 10, seed: 3 }); bar(img, 3, 38, 44, 3, 2);
  bricks(img, 5, 12, 40, 26, { ch: 6, bw: 14, seed: 7 }); bar(img, 3, 10, 44, 3, 4); bar(img, 3, 20, 44, 2, 3); bar(img, 3, 34, 44, 3, 3);
  // the muffle door: an arched mouth, a firebrick ring, dark red-brown inside
  for (let j = 0; j < 17; j++) for (let i = 0; i < 20; i++) { const dy = j < 6 ? 6 - j : 0; if (Math.abs(i - 9.5) > 9.5 - dy * 0.9) continue; img.px(15 + i, 21 + j, j < 4 ? DP[0] : (i < 3 ? EA[0] : (j > 12 ? CP[1] : CP[0]))); }
  for (let i = 12; i < 38; i++) img.px(i, 38, HL[i > 25 ? 4 : 2]); for (let j = 22; j < 38; j++) { img.px(14, j, HL[2]); img.px(35, j, HL[4]); } img.px(21, 35, FL[0]); img.px(22, 35, FL[0]); img.px(27, 36, FL[0]);
  // a flue stub on the flat top at the back
  cylV(img, 34, 0, 8, 10, I, 3); bar(img, 33, 2, 10, 2, 4);
  rust(img, 8, 12, 6); rim(img, 5, 12, 40, 26);
  return [[25, 32]]; });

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
  item('sc_f_basket_stake', 'A low ribbed iron cresset on a short charred stake with two stays and a brick footing; rim ~39 over the floor, flame ~42', 'floor', basketStake),
  item('sc_f_basket_post', 'A charred post 100 high strapped in iron, an iron cradle of two arms and a ribbed basket on top, rim at ~96 over the floor, on a brick plinth', 'floor', basketPost),
  item('sc_f_stoker_stove', "A bellied cast-iron stoker's stove on three legs with a door and draught slits; its flue pipe rises, collared, and elbows over to open air", 'floor', stove),
  item('sc_f_crucible_stand', 'A clay crucible with a pour spout on a firebrick pedestal, a sand tray, a cast plate of four ingot moulds and tongs hung from an iron post', 'floor', crucibleStand),
  item('sc_f_clay_bin', 'A plank bin of loam and clay with slatted sides on charred posts, a heap of damp clay in it (the founder\'s moulding clay)', 'floor', clayBin),
  item('sc_f_small_furnace', 'A squat clinker-brick muffle furnace (38 high) on a brick plinth: iron bands, an arched firebrick-ringed mouth dark red-brown inside, a flue stub on its flat top', 'floor', smallFurnace),
  item('sc_f_tuyere_stand', 'A lever bellows (two oak boards, pleated leather) on a timber stand, an iron nozzle pipe to the left and a ring-handled lever at the right', 'floor', tuyereStand),
  item('sc_f_foot_bellows', 'A wedge bellows on a frame, hinged at the back, worked by a treadle plank and an iron rod to the lifting arm', 'floor', footBellows),
  item('sc_f_spoon_stand', 'A post with two iron hooks holding a long slag spoon (oak pole, iron bowl) and a flat skimmer paddle, on a charred block', 'floor', spoonStand),
  item('sc_f_slag_heap', 'A heap of glazed slag lumps, cs 6, with a cast slag cake at either foot', 'floor', slagHeap),
];
