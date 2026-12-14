// Barbican scenery B (floor 11..20): stores and arms: stacked crates, sacks, powder kegs, pike rack, halberd rack, spear stand, arrow barrel, sandbags, bolt rack, toll chest.
//  crate_stack 58x56 | sack_heap 56x34 | powder_kegs 44x42 | pike_rack 44x108 | halberd_rack 50x82 | spear_stand 34x80 | arrow_barrel 40x58 | sandbag_stack 62x40 | bolt_rack 62x32 | toll_chest 40x28
import { mk, item, box, cylV, cylH, bar, boards, planksH, barrel, crate, sack, rod, rust, H, idx, ST, DP, I, WD, BK, EA, WX, HL, SK } from './_scenery_kit.mjs';

const crateStack = () => mk(58, 56, (img) => { crate(img, 1, 29, 27, 27, { seed: 2 }); crate(img, 30, 31, 27, 25, { seed: 5, bh: 5 }); crate(img, 12, 4, 29, 25, { seed: 7 }); });

const sackHeap = () => mk(56, 34, (img) => { sack(img, 14, 34, 26, 22, WD, 1, 1); sack(img, 40, 34, 28, 24, WD, 1, 2); sack(img, 27, 17, 24, 18, WD, 2, 3); });

const powderKegs = () => mk(44, 42, (img) => {
  const keg = (cx, y, w, h) => { barrel(img, cx, y, w, h, { R: BK, b: 3, hoops: [2, h - 4] }); for (let j = 4; j < h - 5; j += 2) img.px(cx + 2, y + j, BK[1]); };
  keg(11, 21, 20, 21); keg(32, 21, 20, 21); keg(21, 2, 20, 20); // tarred kegs, iron bands, stacked
  for (const [x, y] of [[21, 9], [11, 28], [32, 28]]) { box(img, x - 2, y, 5, 5, I, 2, { hi: 1 }); } // a hammered-in bung plate
  });

const pikeRack = () => mk(44, 108, (img) => {
  for (const [x, top] of [[7, 14], [14, 10], [21, 6], [28, 12], [35, 8]]) { cylV(img, x, top + 8, 2, 98 - top, WD, 3); // pike shafts, crowded
    for (let j = 0; j < 10; j++) { const hw = j < 3 ? 1 : j < 6 ? 2 : 1; for (let i = -hw + 1; i <= hw; i++) img.px(x + i, top - 2 + j + 8 - 8, I[i > 0 ? 5 : 3]); } img.px(x, top - 4, I[5]); }
  box(img, 2, 92, 38, 14, WD, 3, { hi: 1 }); for (let x = 4; x < 40; x += 6) { img.px(x, 98, WD[1]); img.px(x, 99, WD[1]); } // a low plank box the butts stand in
  box(img, 0, 30, 4, 78, WD, 3); box(img, 40, 30, 4, 78, WD, 3);
  box(img, 0, 44, 44, 5, WD, 3); for (const x of [8, 22, 34]) { img.px(x, 46, I[3]); img.px(x + 1, 46, I[4]); }
  box(img, 0, 28, 44, 3, WD, 4); });

const halberdRack = () => mk(50, 82, (img) => {
  // a rail pegged between two short stakes; four halberds lean against it, butts on the flags
  box(img, 2, 40, 4, 42, WD, 3); box(img, 44, 40, 4, 42, WD, 3); box(img, 0, 40, 50, 4, WD, 4, { hi: 2 }); for (const x of [3, 45]) img.px(x, 42, I[4]);
  for (const [bx, dx] of [[10, 6], [20, 5], [30, 4], [40, 3]]) { rod(img, bx, 80, bx + dx, 14, WD, 3, 2);
    const hx = bx + dx; for (let j = 0; j < 8; j++) img.px(hx, 6 + j, I[4]); img.px(hx, 5, I[5]);
    for (let j = 0; j < 8; j++) { const w = j < 2 ? 3 : j < 6 ? 5 - (j - 2) : 2; for (let i = 1; i <= w; i++) img.px(hx + i, 10 + j, I[i > 2 ? 5 : 4]); } }
  });

const spearStand = () => mk(34, 80, (img) => {
  // a bundle of five spears lashed together with tarred cord, stood in a stone socket
  for (const [x, top] of [[11, 6], [14, 2], [17, 0], [20, 4], [23, 8]]) { cylV(img, x, top + 9, 2, 66 - top, WD, 3);
    for (let j = 0; j < 9; j++) { const hw = j < 2 ? 0 : j < 6 ? 1 : 0; for (let i = -hw; i <= hw; i++) img.px(x + i + 1, top + j, I[i > 0 ? 5 : 4]); } img.px(x + 1, top - 1, I[5]); }
  box(img, 5, 66, 24, 14, ST, 3, { hi: 2 }); for (const x of [10, 21]) img.px(x, 72, ST[1]);
  for (const y of [34, 50]) for (let x = 10; x < 25; x++) { img.px(x, y, BK[4]); img.px(x, y + 1, BK[3]); img.px(x, y + 2, BK[2]); }
  });

const arrowBarrel = () => mk(40, 58, (img) => {
  for (const [x, top, lean] of [[11, 2, -3], [15, 6, -2], [20, 0, 0], [24, 5, 2], [29, 3, 3], [18, 8, -1], [26, 9, 1]]) { rod(img, x, top + 10, x - lean, 24, WD, 4, 1); rod(img, x + 1, top + 10, x - lean + 1, 24, WD, 3, 1);
    img.px(x, top, I[5]); img.px(x + 1, top + 1, I[4]); img.px(x, top + 1, I[3]);
    for (let j = 0; j < 7; j++) { img.px(x - 1, top + 8 + j, HL[j < 3 ? 5 : 4]); img.px(x + 2, top + 8 + j, HL[3]); } }
  barrel(img, 20, 24, 30, 34, { b: 3, hoops: [3, 11, 22, 30] });
  for (let x = 6; x < 35; x++) img.px(x, 25, WD[0]); });

const sandbagStack = () => mk(62, 40, (img) => {
  for (const [x, w] of [[2, 28], [32, 28]]) sack(img, x + w / 2, 40, w, 13, EA, 2, x);
  sack(img, 17, 27, 26, 13, EA, 2, 5); sack(img, 45, 27, 26, 13, EA, 2, 6); sack(img, 31, 14, 28, 13, EA, 3, 8);
  });

const boltRack = () => mk(62, 32, (img) => {
  box(img, 6, 8, 4, 24, WD, 3); box(img, 44, 8, 4, 24, WD, 3);
  for (const y of [8, 15, 22]) { for (let x = 4; x < 56; x++) { const j = x > 50 ? 4 : 0; } cylH(img, 6, y, 46, 4, WD, 3);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) img.px(52 + i, y + j, I[(i < 6 || j === 1 || j === 2) ? (j === 0 ? 5 : 4) : 3]);
    for (let j = 0; j < 4; j++) img.px(60, y + j, 0);
    box(img, 2, y - 1, 4, 6, WD, 4, { hi: 1 }); }
  for (const x of [20, 31]) { box(img, x, 6, 3, 20, WD, 2); }
  });

const tollChest = () => mk(40, 28, (img) => {
  box(img, 1, 11, 38, 17, WD, 3, { hi: 1 }); // body
  for (let j = 0; j < 11; j++) { const ins = Math.round(Math.pow(1 - j / 11, 2) * 4); for (let i = ins; i < 38 - ins; i++) img.px(1 + i, j, idx(WD, 3 + (j < 2 ? 2 : 0) + (i > 34 ? 1 : 0) - (i < ins + 1 ? 1 : 0))); } // domed lid
  for (const x of [5, 17, 29]) { bar(img, x, 0, 4, 28, 3); for (const y of [4, 21]) img.px(x + 1, y, I[5]); }
  bar(img, 0, 10, 40, 2, 3); bar(img, 0, 26, 40, 2, 2);
  box(img, 18, 9, 6, 9, I, 3, { hi: 1 }); img.px(20, 13, DP[1]); img.px(21, 13, DP[1]); img.px(20, 14, DP[1]);
  });

export const ITEMS = [
  item('crate_stack', 'Three plank crates stacked two and one, the upper one set off-centre', 'floor', crateStack),
  item('sack_heap', 'Heap of three grain sacks, two on the flags and one across them', 'floor', sackHeap),
  item('powder_kegs', 'Three tarred powder kegs with iron bands, two on the flags and one stacked on them', 'floor', powderKegs),
  item('pike_rack', 'Spare pike rack: five long pikes standing butt-down in a plank box between two oak posts with a cross rail', 'floor', pikeRack),
  item('halberd_lean', 'Four halberds with axe blade and spike leaned against a rail pegged between two stakes', 'floor', halberdRack),
  item('spear_bundle', 'Five spears lashed in a bundle with tarred cord, stood in a stone socket', 'floor', spearStand),
  item('arrow_barrel', 'Hooped barrel of arrows with iron heads and fletched shafts sticking out of the top', 'floor', arrowBarrel),
  item('sandbag_stack', 'Pyramid of six burlap sandbags, three on two on one', 'floor', sandbagStack),
  item('bolt_rack', 'Ballista bolt rack: three heavy iron-headed bolts lying in oak cradles, vanes to the left', 'floor', boltRack),
  item('toll_chest', 'Toll chest: domed oak lid, three iron straps and a hasp lock', 'floor', tollChest),
];
