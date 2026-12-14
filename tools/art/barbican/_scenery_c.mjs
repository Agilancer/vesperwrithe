// Barbican scenery C (floor 21..30): the toll and the guardroom yard.
//  toll_bar_post 90x58 | tally_stand 30x46 | weighing_scale 46x56 | bench 48x22 | trestle_dice 64x36 | dice_barrel 38x50 | cloak_rail 36x58 | milestone 26x46 | trough_bucket 76x32 | anvil_block 36x44
import { E, mk, item, box, cylV, cylH, bar, boards, planksH, barrel, rod, chainDown, rust, H, idx, ST, DP, I, WD, BK, EA, WX, HL, SK, GO, FL, CP, cloth } from './_scenery_kit.mjs';

const WA = E.water;
const tollBar = () => mk(72, 58, (img) => {
  box(img, 3, 12, 8, 46, WD, 3, { hi: 1 }); box(img, 1, 54, 12, 4, ST, 3); // post
  for (let x = 12; x < 66; x++) for (let j = 0; j < 5; j++) { const k = Math.floor((x - 12) / 9) % 2; img.px(x, 10 + j + Math.round((x - 12) / 9), idx(k ? BK : WD, k ? 2 + (j === 0 ? 1 : 0) : 4 + (j === 0 ? 1 : j === 4 ? -2 : 0))); } // arm: pale and tarred bands
  box(img, 0, 8, 6, 9, ST, 3); for (let j = 0; j < 4; j++) img.px(2, 17 + j, I[3]); // counterweight stone on a hanger
  box(img, 0, 21, 6, 6, ST, 2);
  for (let j = 0; j < 7; j++) { img.px(5, 10 + j, I[3]); img.px(10, 10 + j, I[j === 0 ? 5 : 3]); } // pivot pin straps
  box(img, 66, 24, 6, 34, WD, 3, { hi: 1 }); img.px(66, 23, WD[4]); img.px(71, 23, WD[4]); img.px(66, 22, WD[4]); img.px(71, 22, WD[4]); img.px(67, 24, DP[3]); img.px(70, 24, DP[3]); });

const tallyStand = () => mk(30, 46, (img) => {
  for (const [x, top] of [[7, 3], [11, 7], [15, 2], [19, 6], [23, 4]]) { cylV(img, x, top, 3, 36 - top + 6, WD, 5); for (let j = 4; j < 28; j += 5) { img.px(x + 1, top + j, WD[1]); img.px(x, top + j + 1, WD[1]); } img.px(x + 1, top + 12, WD[2]); }
  box(img, 3, 34, 24, 12, WD, 2, { hi: 1 }); for (const x of [8, 15, 22]) { img.px(x, 38, WD[0]); img.px(x, 39, WD[0]); } });

const weighingScale = () => mk(46, 56, (img) => {
  box(img, 1, 38, 44, 4, WD, 4); box(img, 3, 42, 5, 14, WD, 3); box(img, 38, 42, 5, 14, WD, 3); box(img, 3, 50, 40, 3, WD, 2); // a low bench
  box(img, 21, 12, 4, 26, I, 3); box(img, 17, 36, 12, 3, I, 3); // the iron stand
  bar(img, 3, 8, 40, 3, 4); img.px(23, 5, I[5]); img.px(22, 6, I[4]); img.px(23, 6, I[5]); img.px(24, 6, I[4]); img.px(22, 7, I[3]); img.px(24, 7, I[3]); img.px(23, 7, I[4]); // beam and its crest
  for (const x of [4, 41]) { for (let j = 0; j < 9; j++) img.px(x, 11 + j, I[3]); rod(img, x, 20, x - 3, 22, I, 3, 1); rod(img, x, 20, x + 3, 22, I, 3, 1); for (let i = 0; i < 9; i++) { const dx = x - 4 + i; img.px(dx, 22, I[i > 5 ? 5 : 4]); img.px(dx, 23, I[3]); if (i > 0 && i < 8) img.px(dx, 24, I[2]); } }
  box(img, 6, 31, 5, 7, I, 3, { hi: 1 }); box(img, 12, 34, 4, 4, I, 3); box(img, 30, 34, 4, 4, I, 2); // pans' weights stand on the bench
  });

const bench = () => mk(48, 22, (img) => { box(img, 0, 6, 48, 5, WD, 4, { hi: 2 }); box(img, 4, 11, 4, 11, WD, 3); box(img, 40, 11, 4, 11, WD, 3); box(img, 4, 14, 40, 3, WD, 2); for (const x of [6, 41]) img.px(x, 8, I[3]); });

const trestleDice = () => mk(64, 36, (img) => {
  box(img, 0, 6, 46, 4, WD, 4, { hi: 2 }); for (const x of [6, 36]) { rod(img, x, 10, x - 4, 35, WD, 3, 3); rod(img, x + 6, 10, x + 10, 35, WD, 3, 3); } box(img, 8, 24, 30, 3, WD, 2);
  box(img, 12, 2, 4, 4, WX, 1, { hi: 1 }); box(img, 20, 3, 3, 3, WX, 1, { hi: 1 }); // two dice, each a small cube
  img.px(13, 3, DP[1]); img.px(21, 4, DP[1]);
  box(img, 50, 18, 14, 4, WD, 4, { hi: 2 }); for (const x of [51, 60]) box(img, x, 22, 3, 14, WD, 3); }); // a stool

const diceBarrel = () => mk(38, 50, (img) => {
  barrel(img, 19, 14, 32, 36, { b: 3, hoops: [3, 11, 23, 31] });
  for (let x = 4; x < 35; x++) { img.px(x, 12, WD[5]); img.px(x, 13, WD[4]); img.px(x, 14, WD[2]); }
  // pewter tankard: a tapering mug with a strap handle and a lip
  for (let j = 0; j < 9; j++) for (let i = 0; i < 8 - (j < 1 ? 0 : 0); i++) { const t = 3 + (i < 2 ? -1 : i > 5 ? 1 : 0) + (j === 0 ? 1 : 0); img.px(8 + i, 3 + j, I[Math.max(0, Math.min(5, t))]); }
  for (let j = 0; j < 5; j++) img.px(16, 4 + j, I[j === 0 || j === 4 ? 4 : 2]); img.px(17, 4, I[4]); img.px(17, 8, I[3]); img.px(17, 5, I[3]); img.px(17, 6, DP[2]); img.px(17, 7, I[3]);
  for (let i = 0; i < 8; i++) img.px(8 + i, 12 - 0, 0);
  box(img, 24, 9, 4, 4, WX, 1, { hi: 1 }); img.px(25, 10, DP[1]); box(img, 29, 10, 3, 3, WX, 1, { hi: 1 }); });

const cloakRail = () => mk(36, 58, (img) => {
  box(img, 0, 16, 4, 42, WD, 3); box(img, 32, 16, 4, 42, WD, 3); box(img, 0, 16, 36, 4, WD, 4, { hi: 2 });
  box(img, 0, 54, 6, 4, WD, 2); box(img, 30, 54, 6, 4, WD, 2);
  for (const x of [8, 18, 28]) { box(img, x, 20, 3, 5, WD, 2); img.px(x + 1, 25, WD[5]); }
  // a heavy blue-grey watch cloak hung from the rail by its collar, falling straight; hem ragged
  cloth(img, 7, 20, 22, 30, ST, 3, { per: 5 }); for (let i = 0; i < 22; i += 5) img.px(7 + i, 50, 0), img.px(8 + i, 49, 0);
  for (let i = 0; i < 22; i++) img.px(7 + i, 20, ST[5]); for (let j = 22; j < 27; j++) for (let i = 9; i < 13; i++) img.px(i, j, ST[2]);
  for (let x = 12; x < 25; x++) img.px(x, 22, I[3]); img.px(18, 23, I[5]); img.px(19, 23, I[4]); });

const milestone = () => mk(26, 46, (img) => {
  box(img, 1, 38, 24, 8, ST, 3, { hi: 1 }); box(img, 4, 34, 18, 4, ST, 3, { hi: 2 });
  for (let j = 0; j < 36; j++) { const dome = j < 6 ? Math.round(Math.sqrt(36 - (6 - j) * (6 - j))) : 6, hw = 9 - (6 - dome); for (let i = 13 - 8 + (6 - dome); i < 13 + 8 - (6 - dome); i++) { const u = (i - 5) / 16; img.px(i, 2 + j, idx(ST, 3 + (j < 2 ? 2 : u > 0.75 ? 1 : u < 0.2 ? -1 : 0))); } }
  for (const x of [8, 11, 14]) for (let j = 0; j < 8; j++) { img.px(x, 12 + j, ST[1]); } for (let i = 0; i < 9; i++) { img.px(8 + i - 0, 11, ST[1]); img.px(8 + i, 20, ST[1]); } // a deep-cut numeral
  for (let j = 24; j < 33; j++) { img.px(9, j, ST[2]); img.px(12, j, ST[2]); } });

const troughBucket = () => mk(72, 32, (img) => {
  box(img, 0, 6, 54, 20, ST, 3, { hi: 2 }); for (let x = 0; x < 54; x++) { img.px(x, 6, ST[5]); img.px(x, 7, ST[4]); img.px(x, 8, WA[2]); img.px(x, 9, WA[3] ?? ST[1]); img.px(x, 10, ST[2]); }
  for (const x of [13, 27, 40]) for (let j = 11; j < 25; j++) img.px(x, j, ST[1]); for (let x = 3; x < 51; x++) img.px(x, 24, ST[2]);
  box(img, 3, 26, 8, 6, ST, 2); box(img, 43, 26, 8, 6, ST, 2); for (const x of [18, 33]) { img.px(x, 14, ST[2]); img.px(x + 1, 15, ST[2]); }
  // a bucket: tapering staves, two hoops, rope bail
  for (let j = 0; j < 13; j++) { const hw = 6 + Math.round(j / 6); for (let i = -hw; i < hw; i++) img.px(63 + i, 19 + j, idx(WD, 3 + cylTone2((i + hw + 0.5) / (2 * hw)) + (j === 0 ? 1 : 0) - (j === 12 ? 1 : 0))); }
  for (const j of [21, 28]) for (let i = -7; i < 7; i++) img.px(63 + i, j, I[i > 3 ? 4 : 2]);
  for (let i = 0; i < 14; i++) img.px(56 + i, 12 + Math.round(Math.sin(i / 13 * Math.PI) * -6) + 7, BK[3]); });
const cylTone2 = (u) => (u < 0.1 ? -2 : u < 0.26 ? -1 : u < 0.56 ? 0 : u < 0.8 ? 1 : u < 0.92 ? 2 : 0);

const anvilBlock = () => mk(36, 44, (img) => {
  cylV(img, 6, 20, 24, 24, BK, 3, { grain: true }); for (let x = 6; x < 30; x++) { img.px(x, 20, BK[4]); img.px(x, 21, BK[3]); } for (let j = 26; j < 40; j += 6) { img.px(10, j, BK[1]); img.px(11, j, BK[1]); img.px(24, j + 2, BK[1]); }
  rod(img, 6, 20, 5, 34, I, 2, 1);
  // farrier's anvil: horn at the left, flat face, waisted body, footed base
  for (const [x0, x1, y0, y1] of [[8, 29, 8, 11], [11, 27, 11, 15], [13, 25, 15, 17], [10, 29, 17, 20]]) for (let y = y0; y < y1 + 1; y++) for (let x = x0; x < x1; x++) img.px(x, y, I[y === y0 ? 5 : x > x1 - 4 ? 4 : x < x0 + 3 ? 2 : 3]);
  for (let k = 0; k < 7; k++) for (let y = 8; y < 8 + Math.max(1, 4 - Math.floor(k * 0.6)); y++) img.px(2 + k, y + (k > 3 ? 1 : 0), I[y === 8 ? 5 : 3]); });

export const ITEMS = [
  item('toll_bar_post', 'Toll bar: a stone-weighted pale-and-tarred oak arm pivoted on an oak post, resting in a fork rest at 44 px', 'floor', tollBar),
  item('tally_stand', 'Tally-stick stand: notched hazel sticks standing in a plank tray', 'floor', tallyStand),
  item('weighing_scale', 'Toll weighing scale on a low bench: an iron stand, a crested beam, two pans on chains and a few weights', 'floor', weighingScale),
  item('bench', 'Plank bench, 22 px, with a stretcher between the legs', 'floor', bench),
  item('trestle_dice', 'Trestle table with a pair of dice on it and a three-legged stool beside', 'floor', trestleDice),
  item('dice_barrel', 'Guard\'s barrel table with a lid board, a pewter tankard and two dice', 'floor', diceBarrel),
  item('cloak_rail', 'Peg rail between two posts with a heavy blue-grey watch cloak hung from it by the collar', 'floor', cloakRail),
  item('milestone', 'The Phobos milestone: a round-topped stone with a deep-cut numeral on a stepped foot', 'floor', milestone),
  item('trough_bucket', 'Hewn granite water trough on foot blocks, water level a hand below the rim, and a stave bucket beside it', 'floor', troughBucket),
  item('anvil_block', 'Farrier\'s anvil on a tarred oak block', 'floor', anvilBlock),
];
