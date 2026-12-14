// Rookeries scenery C: floor props 29 to 40 (rooftop odds and ends, water, animals).
//  sc_f_pots_ledge | sc_f_greens_basket | sc_f_firewood | sc_f_chopping_block | sc_f_tin_sheets | sc_f_pigeon_crate | sc_f_standpipe_pail
//  sc_f_stone_trough | sc_f_cat_barrel | sc_f_windlass | sc_f_chimney_pots | sc_f_drying_frame
import { mk, item, box, boards, rimOn, post, beam, bar, rod, rope, coil, barrel, crate, sack, basket, pail, pot, heap, cloth, stoneBlock, moss, tarpaper, tin, bricks, clayPot, pigeon,
  H, idx, cl, cylTone, BK, WD, I, ST, EA, GR, LF, FL, HL, DP, GM, FB, SHR, RG, RU, DT, SV, TAR, WT, LIME } from './_scenery_kit.mjs';

const potsLedge = () => mk(64, 38, (img) => {
  // a low plank ledge on two trestles, 18 high, with four clay pots of different sizes on it
  box(img, 2, 20, 60, 4, SV, 3, { hi: 2 }); rimOn(img, 2, 20, 60, 4, SV, true, true);
  for (const x of [6, 50]) { post(img, x, 24, 6, 13, SV, 3, { grain: false }); }
  rod(img, 12, 36, 50, 36, SV, 2, 1);
  clayPot(img, 5, 20, 12, 14, { b: 3 }); clayPot(img, 20, 20, 10, 10, { b: 2 }); clayPot(img, 33, 20, 14, 18, { b: 3 }); clayPot(img, 50, 20, 10, 12, { b: 2 });
  for (const [x, w] of [[5, 12], [33, 14]]) for (let i = 1; i < w - 1; i++) img.px(x + i, 20 - (x === 5 ? 14 : 18) + 3, EA[2]);
});

const greensBasket = () => mk(34, 32, (img) => {
  basket(img, 5, 31, 24, 15, { taper: 1 });
  for (const [x, h, w] of [[6, 11, 7], [12, 14, 8], [19, 10, 7], [24, 8, 5]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const hw = (w / 2) * (1 - 0.5 * j / h); if (Math.abs(i + 0.5 - w / 2) <= hw + 0.5) img.px(x + i, 16 - j, GR[1 + (i > w / 2 ? 1 : 0) + (j % 4 === 3 ? 1 : 0) + (j > h - 4 ? 1 : 0)]); }
  box(img, 5, 16, 24, 2, WD, 2, { hi: 2 });
});

const firewood = () => mk(40, 30, (img) => {
  // split logs stacked, ends to us: round ends with a ring, held between two stakes
  const logs = [[8, 28], [16, 28], [24, 28], [32, 28], [12, 21], [20, 21], [28, 21], [16, 14], [24, 14]];
  for (const [cx, cy] of logs) for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d > 4.3) continue; img.px(cx + i, cy + j - 4, d > 3.2 ? BK[2 + (i > 0 && j < 1 ? 1 : 0)] : d > 1.8 ? WD[3 - (i < 0 ? 1 : 0) + (j < 0 && i > 0 ? 1 : 0)] : d > 0.9 ? WD[2] : WD[3]); }
  post(img, 1, 6, 3, 24, SV, 3, { grain: false }); post(img, 36, 6, 3, 24, SV, 4, { grain: false }); rope(img, 2, 12, 37, 12, 1, { th: 1, R: RG, b: 2 });
});

const choppingBlock = () => mk(34, 38, (img) => {
  // a stump 20 high, wide at the foot, scored on its face; a hatchet bitten into the top (a haft of wood, an iron head)
  for (let j = 0; j < 20; j++) { const hw = 9 + (j > 14 ? (j - 14) * 0.6 : 0), x0 = Math.round(15 - hw), x1 = Math.round(15 + hw); for (let X = x0; X < x1; X++) { const u = (X - x0 + 0.5) / (x1 - x0); img.px(X, 17 + j, idx(WD, 2 + cylTone(u) + (j === 0 ? 2 : 0) + (j > 5 && j < 15 && (X + j) % 7 === 0 ? -1 : 0) - (j === 19 ? 1 : 0))); } }
  for (let i = 0; i < 4; i++) { img.px(10 + i, 21, WD[1]); img.px(18 + i, 27, WD[1]); } 
  rod(img, 14, 3, 22, 17, WD, 3, 2); box(img, 12, 14, 8, 5, I, 3, { hi: 2 }); bar(img, 10, 15, 3, 3, 4);
});

const tinSheets = () => mk(60, 46, (img) => {
  // sheets stacked flat on two joists, a few more standing against the stack in stepped lean
  box(img, 4, 40, 8, 4, SV, 2, { hi: 1 }); box(img, 40, 40, 8, 4, SV, 2, { hi: 1 });
  for (let r = 0; r < 3; r++) { tin(img, 2 + (r % 2) * 2, 34 - r * 3, 50, 3, { seed: 3 + r }); }
  for (let j = 0; j < 38; j++) { const ox = 50 + Math.round((38 - j) * 0.16); for (let i = 0; i < 6; i++) img.px(ox + i, 2 + j, idx(I, 3 + [0, 1, 0, -1, 0, 1][i] + (j === 0 ? 1 : 0))); }
  for (const [x, y] of [[18, 36], [30, 35]]) { img.px(x, y, RU[2]); img.px(x + 1, y, RU[1]); img.px(x + 2, y, RU[2]); }
});

const pigeonCrate = () => mk(40, 34, (img) => {
  // a slatted carrying crate with a board lid, 22 tall; three small grey pigeons stand on the lid
  const x = 4, w = 32, yb = 33, h = 21, y = yb - h;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const slat = i % 4 === 3; img.px(x + i, y + j, idx(SV, slat ? 0 : 3 + (i % 4 === 2 ? 1 : 0))); }
  box(img, x - 1, y - 1, w + 2, 3, SV, 3, { hi: 2 }); box(img, x - 1, y + h - 3, w + 2, 3, SV, 3, { hi: 1 }); post(img, x - 1, y, 3, h, SV, 3, { grain: false }); post(img, x + w - 2, y, 3, h, SV, 4, { grain: false });
  rimOn(img, x - 1, y - 1, w + 2, 1, SV, true, false);
  pigeon(img, 8, y, false); pigeon(img, 19, y, true); pigeon(img, 28, y, false);
});

const standpipe = () => mk(32, 66, (img) => {
  // a street standpipe 58 tall: a fat foot block, an iron pipe, a spout curving out to the left, a lever handle on the right; a pail under the spout
  box(img, 18, 56, 12, 9, ST, 3, { hi: 2 }); rimOn(img, 18, 56, 12, 9, ST, true, true);
  post(img, 21, 8, 6, 49, I, 3, { grain: false }); bar(img, 20, 4, 8, 5, 3); bar(img, 20, 30, 8, 2, 3); bar(img, 20, 46, 8, 2, 3);
  rod(img, 21, 28, 12, 30, I, 3, 3); rod(img, 12, 30, 10, 36, I, 3, 3);
  rod(img, 26, 8, 31, 4, I, 3, 2); rod(img, 31, 4, 31, 10, I, 3, 2);
  pail(img, 3, 65, 14, 13, { R: SV });
});

const stoneTrough = () => mk(64, 28, (img) => {
  // a plain stone trough, 22 tall, on two end blocks: stone courses in one cool family
  for (let j = 0; j < 14; j++) for (let i = 0; i < 60; i++) { const course = j < 7 ? 0 : 1, joint = (i + course * 9) % 20 === 0 || j === 7; let t = 3 + (course ? -1 : 0) + (H(Math.floor((i + course * 9) / 20), course, 3) > 0.6 ? 1 : 0); if (j === 0) t += 1; if (i === 59) t += 1; if (joint) t -= 2; img.px(2 + i, 8 + j, idx(ST, t)); }
  box(img, 0, 5, 64, 4, ST, 4, { hi: 2 }); rimOn(img, 0, 5, 64, 4, ST, true, true);
  for (const x of [6, 48]) box(img, x, 22, 10, 6, ST, 3, { hi: 1 });
  moss(img, 8, 27, 10, 2, 5); moss(img, 50, 27, 8, 2, 6);
});

const catBarrel = () => mk(34, 52, (img) => {
  barrel(img, 4, 51, 26, 34, { R: SV, b: 3, hoops: [3, 15, 29], seed: 12 });
  // a grey cat sitting upright on the lid, facing right: a mound of body, a head with two ears, a tail hanging down the stave
  for (let j = 0; j < 12; j++) { const v = j / 12, hw = 3.5 + 3.5 * Math.sqrt(Math.max(0, 1 - Math.pow((v - 0.65) / 0.65, 2))); for (let X = Math.round(14 - hw); X < Math.round(14 + hw); X++) { const u = (X - (14 - hw)) / (2 * hw); img.px(X, 5 + j, idx(FB, 1 + (u > 0.6 ? 1 : 0) + (j < 2 ? 1 : 0) - (u < 0.15 ? 1 : 0))); } }
  for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { const d = Math.hypot(i - 3, j - 3); if (d < 3.6) img.px(14 + i + 1, 0 + j + 1, idx(FB, 2 + (i > 3 ? 1 : 0) - (j > 5 ? 1 : 0))); }
  img.px(16, 1, FB[2]); img.px(16, 0, FB[2]); img.px(20, 1, FB[2]); img.px(20, 0, FB[3]);
  img.px(20, 4, DP[1]); 
  for (let j = 0; j < 14; j++) { const x = 6 + Math.round(Math.sin(j / 4) * 1.2); img.px(x, 14 + j + 4, FB[1]); img.px(x + 1, 14 + j + 4, FB[2]); }
});

const windlass = () => mk(48, 50, (img) => {
  // a windlass on two posts: a drum with rope wound in turns, an iron crank on the right, the rope hanging to an iron hook
  const yb = 49; for (const x of [4, 36]) { post(img, x, 8, 7, 42, SV, 3, { grain: false }); box(img, x - 2, 46, 11, 4, SV, 2, { hi: 1 }); }
  for (let j = 0; j < 12; j++) for (let i = 0; i < 28; i++) { const v = (j + 0.5) / 12; let t = 3 + (v < 0.25 ? 2 : v < 0.5 ? 1 : v < 0.8 ? 0 : -1); const turn = Math.floor(i / 3) % 2; img.px(10 + i, 12 + j, i > 2 && i < 25 ? idx(RG, 2 + turn + (v < 0.4 ? 1 : 0) - (v > 0.8 ? 1 : 0)) : idx(SV, t)); }
  bar(img, 41, 15, 6, 3, 3); rod(img, 45, 17, 45, 28, I, 3, 2); box(img, 42, 26, 6, 4, WD, 3, { hi: 1 });
  rope(img, 22, 24, 22, 40, 0, { th: 2 }); bar(img, 21, 40, 3, 2, 4); rod(img, 22, 42, 22, 45, I, 3, 2); rod(img, 22, 45, 18, 45, I, 3, 2);
});

const chimneyPots = () => mk(36, 66, (img) => {
  // a roof chimney stack: tarpaper flashing at the foot, a brick shaft 18 wide, a board cap, three pots of different heights
  tarpaper(img, 1, 56, 34, 9, { seed: 5 }); bricks(img, 8, 20, 20, 36, { seed: 3 }); for (let j = 0; j < 36; j++) img.px(27, 20 + j, EA[5]);
  box(img, 6, 16, 24, 5, SV, 3, { hi: 2 }); rimOn(img, 6, 16, 24, 5, SV, true, true);
  clayPot(img, 9, 16, 6, 9, { b: 3 }); clayPot(img, 15, 16, 6, 13, { b: 2 }); clayPot(img, 21, 16, 6, 7, { b: 3 });
  for (const [x, h] of [[9, 9], [15, 13], [21, 7]]) { for (let i = 0; i < 6; i++) img.px(x + i, 16 - h, EA[1]); }
  moss(img, 8, 55, 20, 2, 7);
});

const dryingFrame = () => mk(68, 56, (img) => {
  // a freestanding drying frame: two posts, a top rail and a lower rail lashed on, flat cloths hung from pegs on the rails
  for (const x of [3, 59]) { post(img, x, 3, 6, 52, SV, 3, { grain: false }); box(img, x - 2, 52, 10, 3, SV, 2, { hi: 1 }); }
  beam(img, 3, 6, 62, 4, SV, 3); beam(img, 3, 28, 62, 3, SV, 3);
  for (const x of [3, 59]) for (const y of [6, 28]) rope(img, x, y + 1, x + 5, y + 1, 0, { th: 2 });
  cloth(img, 9, 10, 16, 24, GM, 1, { ph: 1 }); cloth(img, 28, 10, 14, 18, FB, 1, { ph: 3 }); cloth(img, 45, 10, 12, 26, SHR, 1, { ph: 0 });
  cloth(img, 12, 31, 12, 14, GM, 2, { ph: 4 }); cloth(img, 30, 31, 11, 11, GR, 2, { ph: 2 });
});

export const ITEMS = [
  item('sc_f_pots_ledge', 'A low plank ledge on trestles with four clay pots', 'floor', potsLedge),
  item('sc_f_greens_basket', 'A wicker basket of leafy greens', 'floor', greensBasket),
  item('sc_f_firewood', 'A rack of split firewood between two stakes', 'floor', firewood),
  item('sc_f_chopping_block', 'A chopping block with a hatchet bitten in', 'floor', choppingBlock),
  item('sc_f_tin_sheets', 'A stack of corrugated tin sheets with a few leaning', 'floor', tinSheets),
  item('sc_f_pigeon_crate', 'A slatted pigeon crate with three small grey pigeons on the lid', 'floor', pigeonCrate),
  item('sc_f_standpipe_pail', 'A street standpipe with a pail under its spout', 'floor', standpipe),
  item('sc_f_stone_trough', 'A plain stone water trough on end blocks', 'floor', stoneTrough),
  item('sc_f_cat_barrel', 'A grey cat sitting on a barrel', 'floor', catBarrel),
  item('sc_f_windlass', 'A rope-wound windlass on two posts, with a crank and a hook', 'floor', windlass),
  item('sc_f_chimney_pots', 'A brick chimney stack with three pots and a board cap', 'floor', chimneyPots),
  item('sc_f_drying_frame', 'A freestanding drying frame hung with flat cloths', 'floor', dryingFrame),
];
