// Barbican scenery D (floor 31..40): the yard's hauling and tying: hay, tether post, hand cart, toll wagon, spare grid, chain, rope, ladder, well, mounting block.
//  hay_bale 42x28 | tether_post 24x46 | hand_cart 72x54 | toll_wagon 72x88 | spare_grid 50x76 | chain_coil 38x20 | rope_coil 34x18 | wall_ladder 20x98 | well_windlass 58x104 | mounting_block 38x26
import { mk, item, ash, box, cylV, cylH, bar, boards, planksH, sack, wheel, rod, rust, chainDown, H, idx, cylTone, ST, DP, I, WD, BK, EA, WX, HL, SK, E } from './_scenery_kit.mjs';
const WA = E.water, CV = [ST[2], ST[3], ST[4], E.wax[0], E.wax[1]];

const hayBale = () => mk(42, 28, (img) => {
  for (let j = 0; j < 27; j++) for (let i = 0; i < 40; i++) { const g = H(i >> 2, j >> 1, 3); let t = 4 + (j < 2 ? 1 : 0) + (i > 37 ? 0 : 0) - (j > 24 ? 1 : 0) + (g > 0.75 ? 1 : g < 0.2 ? -1 : 0) - (i < 2 ? 1 : 0); img.px(1 + i, 1 + j, idx(WD, t)); }
  for (const x of [11, 28]) for (let j = 0; j < 27; j++) { img.px(1 + x, 1 + j, BK[j % 6 < 3 ? 2 : 3]); img.px(2 + x, 1 + j, BK[1]); }
  for (let k = 0; k < 6; k++) { const x = 5 + Math.round(H(k, 1, 6) * 30), y = 3 + Math.floor(H(k, 2, 6) * 21); for (let i = 0; i < 4; i++) img.px(x + i, y, WD[2 + (i > 1 ? 1 : 0)]); } });

const tetherPost = () => mk(24, 46, (img) => {
  cylV(img, 8, 6, 8, 40, WD, 3, { grain: true }); for (let x = 8; x < 16; x++) img.px(x, 5, WD[x > 12 ? 5 : 4]); for (let x = 9; x < 15; x++) img.px(x, 6, WD[4]);
  box(img, 6, 42, 12, 4, ST, 3, { hi: 1 });
  // a big iron ring on a staple, and a few turns of worn rope below it
  for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2; img.px(Math.round(17 + Math.cos(t) * 4), Math.round(23 + Math.sin(t) * 4), I[Math.cos(t) - Math.sin(t) > 0.5 ? 5 : 3]); }
  img.px(15, 21, I[4]); img.px(16, 21, I[4]); img.px(15, 22, I[3]);
  for (let j = 0; j < 12; j++) { const x = 8 + ((j >> 1) % 2); for (let i = 0; i < 8; i++) img.px(8 + i, 28 + j, j % 3 === 2 ? BK[2] : idx(BK, 4 - (i < 2 ? 2 : 0) - (i > 5 ? 0 : 0) + (i > 5 ? 0 : 0))); } });

const handCart = () => mk(72, 54, (img) => {
  // bed at 30 up from the flags: plank bed, low side boards, two shafts forward (left) and a prop leg
  const gy = 54;
  rod(img, 0, 32, 20, 28, WD, 3, 3); rod(img, 0, 42, 6, 33, WD, 3, 2); box(img, 3, 33, 3, 21, WD, 2); // handles and the prop leg
  box(img, 18, 24, 50, 6, WD, 4, { hi: 2 }); for (const x of [26, 38, 50, 61]) { img.px(x, 27, WD[1]); } // bed
  box(img, 18, 30, 50, 3, WD, 2);
  box(img, 20, 10, 3, 14, WD, 3); box(img, 64, 10, 3, 14, WD, 3); for (let x = 20; x < 67; x++) { img.px(x, 10, WD[4]); img.px(x, 17, WD[2]); }
  planksH(img, 23, 11, 41, 13, { bh: 6, b: 3, seed: 6 });
  sack(img, 36, 24, 14, 11, WD, 1, 4); sack(img, 48, 24, 14, 13, WD, 2, 5); // a load (grain sacks, above the side boards)
  wheel(img, 40, gy - 16, 16, { rt: 3, n: 10, tyre: true, b: 3 });
  });

const tollWagon = () => mk(72, 88, (img) => {
  const gy = 88; wheel(img, 42, gy - 20, 20, { rt: 4, n: 12, tyre: true, b: 3, hub: 5 });
  rod(img, 0, 56, 24, 52, WD, 3, 3); box(img, 6, 40, 4, 48, WD, 2); // shafts to a prop
  box(img, 18, 46, 52, 6, WD, 4, { hi: 2 }); box(img, 18, 52, 52, 4, WD, 2); // bed 36 up
  for (const x of [22, 36, 50, 64]) { box(img, x, 18, 3, 28, WD, 3); } // hoops
  // canvas tilt over four hoops: grey-brown canvas with folds, to 84
  for (let i = 0; i < 50; i++) { const x = 19 + i, top = 8 + Math.round(Math.pow(Math.abs(i - 25) / 25, 2.2) * 14); for (let j = top; j < 46; j++) { const f = (i + 3) % 8; img.px(x, j, idx(CV, 2 + (f < 2 ? 1 : f < 5 ? 0 : -1) + (j === top ? 1 : 0))); } }
  for (const x of [22, 36, 50, 64]) for (let j = 12; j < 46; j++) img.px(x + 1, j, WD[2]);
  for (let i = 20; i < 69; i += 2) img.px(i, 45, WD[1]);
  for (let j = 0; j < 14; j++) img.px(20 + j, 13 + Math.round(j / 4), CV[3]);
  });

const spareGrid = () => mk(50, 76, (img) => {
  // a spare short portcullis stood on two stone sleepers, held by two timber stays; iron bars on a dark ground
  box(img, 6, 70, 14, 6, ST, 3, { hi: 1 }); box(img, 30, 70, 14, 6, ST, 3, { hi: 1 });
  for (let x = 10; x < 40; x += 8) { for (let j = 4; j < 66; j++) { img.px(x, j, I[j % 17 < 1 ? 2 : 3]); img.px(x + 1, j, I[4]); img.px(x + 2, j, I[2]); } for (let j = 66; j < 76; j++) { img.px(x + 1, j, I[3 + (j > 70 ? 0 : 1)]); } img.px(x + 1, 75, I[2]); }
  for (let x = 10; x < 36; x++) { for (const y of [10, 28, 46, 62]) { img.px(x, y, I[5]); img.px(x, y + 1, I[3]); img.px(x, y + 2, I[1]); } }
  for (let x = 40; x < 44; x++) img.px(x, 4, 0);
  for (const y of [10, 28, 46, 62]) { img.px(9, y, I[5]); img.px(9, y + 1, I[3]); }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 31; i++) img.px(8 + i, 4 + j, I[j === 0 ? 5 : j === 1 ? 4 : 2]);
  rod(img, 2, 74, 14, 26, WD, 3, 3); rod(img, 47, 74, 36, 40, WD, 3, 3); });

const chainCoil = () => mk(38, 20, (img) => {
  const link = (x, y, t) => { for (const [dx, dy, c] of [[0, 0, 4], [1, 0, 5], [2, 0, 3], [0, 1, 3], [2, 1, 3], [1, 1, 0], [0, 2, 2], [1, 2, 3], [2, 2, 2]]) { if (dx === 1 && dy === 1) continue; img.px(x + dx, y + dy, I[Math.max(1, Math.min(5, c + t))]); } };
  for (let r = 0; r < 4; r++) { const n = 10 - r * 2, y = 17 - r * 4; for (let k = 0; k < n; k++) link(Math.round(19 - n * 1.6 + k * 3.2 + (r % 2) * 1.5), y - (k === 0 || k === n - 1 ? -1 : 0), r % 2 ? -1 : 0); }
  for (const x of [33, 35]) link(x, 16, -1); });

const ropeCoil = () => mk(34, 18, (img) => {
  for (let r = 0; r < 3; r++) { const hw = 16 - r * 3, y = 15 - r * 5; for (let x = 17 - hw; x < 17 + hw; x++) for (let j = 0; j < 5; j++) { const twist = ((x + j * 2) >> 1) % 2; const edge = Math.abs(x - 17) / hw; img.px(x, y + j, idx(WD, 2 + (j === 0 ? 1 : j === 4 ? -1 : 0) + twist - (edge > 0.9 ? 1 : 0))); } }
  for (let j = 14; j < 18; j++) for (let x = 3; x < 12; x++) if (!img.a(x, j) && (j + x) % 2 === 0) img.px(x, j, WD[2]); });

const wallLadder = () => mk(20, 98, (img) => {
  for (const x of [0, 16]) { cylV(img, x, 0, 4, 98, WD, 3, { grain: true }); }
  for (let y = 6; y < 94; y += 14) { cylH(img, 4, y, 12, 4, WD, 4); img.px(4, y + 1, I[3]); img.px(15, y + 1, I[4]); }
  box(img, 0, 94, 6, 4, ST, 2); box(img, 14, 94, 6, 4, ST, 2); });

const wellWindlass = () => mk(58, 104, (img) => {
  ash(img, 4, 72, 50, 32, { ch: 10, b: 3, seed: 5, bw: 16 }); for (let x = 3; x < 55; x++) { img.px(x, 71, ST[5]); img.px(x, 72, ST[4]); } box(img, 2, 68, 54, 4, ST, 3, { hi: 2 });
  box(img, 8, 20, 5, 50, WD, 3); box(img, 45, 20, 5, 50, WD, 3); rod(img, 10, 60, 24, 38, WD, 2, 2); rod(img, 47, 60, 34, 38, WD, 2, 2);
  // roller with rope wound on it; crank handle at the right with a grip
  cylH(img, 6, 31, 46, 9, WD, 3); for (let x = 16; x < 40; x += 2) { img.px(x, 32, BK[3]); img.px(x, 36, BK[2]); } for (let x = 17; x < 39; x++) for (let j = 31; j < 40; j++) if (((x + j) >> 1) % 2 === 0) img.px(x, j, BK[3]);
  bar(img, 52, 32, 3, 3, 3); rod(img, 53, 34, 53, 54, I, 3, 2); box(img, 51, 54, 7, 4, WD, 4);
  box(img, 6, 10, 46, 4, WD, 4, { hi: 2 }); box(img, 8, 14, 5, 6, WD, 3); box(img, 45, 14, 5, 6, WD, 3);
  for (let j = 0; j < 4; j++) { img.px(28, 40 + j, BK[3]); } // rope falling into the well to the kerb
  for (let j = 40; j < 68; j++) img.px(31, j, BK[3]); box(img, 28, 56, 7, 12, WD, 3, { hi: 1 }); for (const y of [57, 65]) for (let x = 28; x < 35; x++) img.px(x, y, I[x > 31 ? 4 : 2]); });

const mountingBlock = () => mk(38, 26, (img) => {
  box(img, 0, 12, 38, 14, ST, 3, { hi: 2 }); box(img, 0, 0, 20, 12, ST, 3, { hi: 2 }); for (let j = 1; j < 25; j++) if (j > 12) img.px(18, j, ST[1]);
  for (let x = 1; x < 19; x++) img.px(x, 6, ST[2]); for (let x = 20; x < 37; x++) img.px(x, 19, ST[2]); img.px(7, 20, ST[5]); img.px(8, 20, ST[4]); img.px(6, 3, ST[5]); img.px(7, 3, ST[4]); });

export const ITEMS = [
  item('hay_bale', 'Wire-less bale of straw with two tarred cord bands', 'floor', hayBale),
  item('tether_post', 'Horse tether post: a squat oak post on a stone footing with an iron ring on a staple and rope turns', 'floor', tetherPost),
  item('hand_cart', 'Hand cart: plank bed 30 px up, side boards, two shafts forward and a prop leg, one spoked wheel, a load of grain sacks', 'floor', handCart),
  item('toll_wagon', 'Small toll wagon: bed at 36, a four-hoop canvas tilt to 84, one great iron-tyred wheel, shafts on a prop', 'floor', tollWagon),
  item('spare_grid', 'Spare short portcullis grid stood on two stone sleepers and held by two timber stays', 'floor', spareGrid),
  item('chain_coil', 'Coil of heavy chain heaped on the flags in rings', 'floor', chainCoil),
  item('rope_coil', 'Flat coil of thick rope laid in three turns', 'floor', ropeCoil),
  item('wall_ladder', 'Wooden ladder stood upright against a wall, rungs pinned in the rails, on two footstones', 'floor', wallLadder),
  item('well_windlass', 'Yard well: stone kerb, two oak posts carrying a roller wound with rope and a crank, a stave bucket hung just over the kerb', 'floor', wellWindlass),
  item('mounting_block', 'Stepped granite mounting block, two stone steps with a drafted top', 'floor', mountingBlock),
];
