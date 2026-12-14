// Barbican scenery A (floor 1..10): fire and light on the walking flags, and the first barrels and crates.
//  brazier_tripod 36x54 | brazier_post 30x62 | cresset_stake 22x60 | torch_stand 20x70 | lantern_post 28x116
//  pennant_pole 44x110 | barrel 36x38 | barrels_two 72x38 | water_butt 38x42 | crate 30x28
import { fireBasket, mk, item, box, cylV, cylH, bar, ash, boards, planksH, barrel, crate, lantern, torchHead, basket, coals, rod, rust, soot, H, idx, ST, DP, I, WD, BK, EA, CP, FL, GO, cloth } from './_scenery_kit.mjs';

const brazierTripod = () => mk(36, 58, (img) => {
  rod(img, 9, 34, 3, 57, I, 3, 2); rod(img, 25, 34, 31, 57, I, 3, 2); rod(img, 17, 35, 17, 57, I, 2, 2);
  for (let x = 6; x < 29; x++) { img.px(x, 47, I[x > 17 ? 4 : 2]); img.px(x, 48, I[1]); }
  for (const x of [3, 31]) { img.px(x, 57, I[4]); img.px(x + 1, 57, I[4]); }
  rod(img, 6, 30, 10, 34, I, 3, 2); rod(img, 28, 30, 25, 34, I, 3, 2);
  const f = fireBasket(img, 18, 20, 26, 14, { seed: 3 }); return [f]; });

const fireBucketRack = () => mk(46, 44, (img) => {
  // a plank-and-post rack of leather fire buckets hung by their bails, a rope on the left post
  box(img, 0, 6, 5, 38, WD, 3); box(img, 41, 6, 5, 38, WD, 3); box(img, 0, 4, 46, 5, WD, 4, { hi: 2 });
  for (const x of [11, 23, 35]) { box(img, x, 9, 3, 4, I, 3); for (let j = 12; j < 16; j++) { img.px(x + 1 - (j % 2), j, I[3]); }
    for (let j = 0; j < 20; j++) { const hw = 5 - Math.round(j / 9); for (let i = -hw; i < hw; i++) { const u = (i + hw + 0.5) / (2 * hw); img.px(x + 1 + i, 16 + j, idx(BK, 3 + (u < 0.15 ? -2 : u < 0.4 ? -1 : u < 0.7 ? 0 : 1) + (j === 0 ? 1 : 0) - (j > 18 ? 1 : 0))); } }
    for (let i = -6; i < 6; i++) img.px(x + 1 + i, 16, I[i > 1 ? 4 : 2]); }
  box(img, 0, 38, 46, 6, WD, 2, { hi: 1 }); });

const cressetStake = () => mk(22, 60, (img) => {
  cylV(img, 9, 20, 4, 40, WD, 2, { grain: true }); box(img, 5, 57, 12, 3, I, 3); // a stake in an iron foot plate
  for (let k = 0; k < 5; k++) { const x = 4 + k * 3; rod(img, x, 8, 9 + (x < 9 ? -1 : 1) * (k === 2 ? 0 : 1), 22, I, 3, 1); } // slatted cage
  for (let x = 3; x < 19; x++) { img.px(x, 8, I[x > 10 ? 5 : 3]); img.px(x, 9, I[2]); }
  for (let x = 6; x < 16; x++) { img.px(x, 16, I[3]); }
  coals(img, 11, 8, 14, 3); return [[11, 5]]; });

const torchStand = () => mk(20, 70, (img) => {
  rod(img, 10, 16, 10, 64, I, 3, 2); rod(img, 10, 52, 3, 69, I, 3, 2); rod(img, 11, 52, 18, 69, I, 3, 2); rod(img, 10, 56, 10, 69, I, 2, 2);
  for (let x = 6; x < 15; x++) { img.px(x, 50, I[x > 10 ? 4 : 2]); img.px(x, 51, I[1]); }
  for (let j = 0; j < 3; j++) for (let x = 5; x < 16; x++) img.px(x, 16 + j * 0, 0);
  for (const y of [14, 18]) for (let x = 6; x < 15; x++) img.px(x, y, I[x > 10 ? 4 : 2]); // the cup collar
  const f = torchHead(img, 10, 4, 12, 8); coals(img, 10, 5, 6, 4); return [[10, 3]]; });

const lanternPost = () => mk(28, 110, (img) => {
  cylV(img, 4, 8, 5, 94, WD, 3, { grain: true }); box(img, 1, 102, 11, 8, ST, 3); box(img, 3, 96, 7, 6, ST, 4);
  box(img, 5, 3, 3, 8, WD, 2);
  rod(img, 9, 6, 18, 6, WD, 3, 2); rod(img, 8, 18, 17, 7, WD, 2, 2);
  for (let j = 0; j < 4; j++) img.px(18, 8 + j, I[3]); img.px(19, 8, I[4]);
  const f = lantern(img, 19, 12, 9, 15); return [f]; });

const pennantPole = () => mk(44, 110, (img) => {
  cylV(img, 6, 8, 3, 94, WD, 3, { grain: true }); box(img, 1, 100, 13, 10, ST, 3); box(img, 3, 96, 9, 4, ST, 4);
  for (let j = 0; j < 4; j++) img.px(7, 4 + j, I[j === 0 ? 5 : 4]); img.px(7, 3, I[5]); img.px(6, 5, I[3]);
  for (const y of [11, 15]) { img.px(9, y, I[4]); img.px(10, y, I[3]); }
  cloth(img, 10, 11, 30, 10, CP, 2, { per: 5 });
  for (let x = 38; x < 43; x++) for (let j = 0; j < 10; j++) if (Math.abs(j - 4.5) < (43 - x) * 1.1) img.px(x, 11 + j, CP[2]); // swallow tail taper
  for (let i = 0; i < 30; i++) { const cut = Math.max(0, Math.round((i - 24) * 1.6)); for (let j = 0; j < cut; j++) img.px(10 + i, 11 + j, 0); }
  for (let i = 0; i < 4; i++) img.px(10 + i, 20, CP[1]); }, { });

const barrelOne = () => mk(36, 38, (img) => { barrel(img, 18, 0, 32, 38, { seed: 1 }); for (let x = 6; x < 30; x += 1) if (x % 5 === 2) img.px(x, 36, DP[2]); });
const barrelsTwo = () => mk(72, 38, (img) => { barrel(img, 18, 2, 32, 36, { b: 3 }); barrel(img, 52, 0, 34, 38, { b: 2, hoops: [3, 11, 24, 33] }); for (const y of [8, 20]) img.px(60, y + 8, DP[1]); img.px(35, 36, DP[2]); });

const waterButt = () => mk(38, 42, (img) => {
  barrel(img, 19, 6, 34, 36, { b: 3, hoops: [4, 12, 24, 32] });
  for (let x = 6; x < 33; x++) { img.px(x, 4, WD[5]); img.px(x, 5, WD[4]); img.px(x, 6, WD[2]); } // rim and lid lip
  box(img, 9, 0, 14, 4, WD, 3); for (let x = 10; x < 22; x += 5) img.px(x, 1, WD[1]); // a lid board slid half across
  for (let j = 0; j < 6; j++) { img.px(32, 20 + j, I[j < 2 ? 4 : 3]); img.px(33, 20 + j, I[2]); } img.px(34, 24, I[4]); // a tap
  for (let j = 7; j < 34; j += 1) if (j % 3 !== 2) img.px(21, j, DP[3]); // a wet streak is dark, not black
  });

const crateOne = () => mk(30, 28, (img) => crate(img, 1, 1, 28, 27, { seed: 4 }));

export const ITEMS = [
  item('brazier_tripod', 'Iron fire basket: a ribbed open cage on a three-legged iron tripod with a ring brace, an ember bed heaped over the rim (the game lights it)', 'floor', brazierTripod),
  item('fire_buckets', 'Rack of three leather fire buckets hung by their bails from an oak rail between two posts', 'floor', fireBucketRack),
  item('cresset_stake', 'Slatted iron cresset cage on an oak stake in an iron foot plate, coals inside', 'floor', cressetStake),
  item('torch_stand', 'Floor stand for a torch: an iron staff on splayed feet carrying a pitch-wrapped, iron-banded torch head', 'floor', torchStand),
  item('lantern_post', 'Oak lamp-post on a stone footing with a bracket arm and brace carrying a horn lantern, flame at 95 up', 'floor', lanternPost),
  item('pennant_pole', 'Small pennant pole in a stone socket with an iron finial and a red swallow-tail streamer flying right', 'floor', pennantPole),
  item('barrel', 'Oak barrel, four iron hoops, 38 px', 'floor', barrelOne),
  item('barrels_two', 'Two stave barrels side by side, one hooped higher', 'floor', barrelsTwo),
  item('water_butt', 'Water butt: a tall hooped barrel with a lid board half across, an iron tap and a wet streak', 'floor', waterButt),
  item('crate', 'Plank crate with corner posts and a diagonal brace, 28 px', 'floor', crateOne),
];
