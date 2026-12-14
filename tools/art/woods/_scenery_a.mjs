// Gallowswood scenery A (floor 1..10): the undergrowth and the rotting wood: bracken, fern, bramble, fungus, log, brush, firewood.
//  bracken_clump 46x42 | fern_cluster 36x28 | bramble_patch 52x36 | mushroom_row 42x14 | toadstool_group 28x18
//  fungus_stub 28x30 | rotten_log 98x30 | branch_pile 58x32 | log_stack 54x30 | chopping_block 38x44
import { shelfF, Img, idx, H, E, LF, GR, BK, WD, EA, ST, WX, I, FL, HL, lump, rock, mossCrown, mossSide, foot, trunkV, logH, disc, limb, rope, blades, frond, mush, clump, board, post, done, mk, rod, blade, cylTone } from './_scenery_kit.mjs';

function bracken() { return mk(46, 42, (img) => {
  for (const [x, h, l, b] of [[16, 28, -16, 2], [30, 30, 14, 2], [20, 36, -7, 3], [27, 38, 6, 3], [12, 20, -14, 3], [35, 22, 12, 3], [23, 25, 1, 4]]) frond(img, x, 40, h, l, { b, ll: 9, step: 3, droop: 0.45 });
  for (const x of [20, 24, 28]) for (let j = 0; j < 4; j++) img.px(x, 40 - j, EA[2]);
  foot(img, 8, 40, 42, 1); }); }

function fernCluster() { return mk(36, 28, (img) => {
  for (const [x, h, l, b] of [[18, 12, -22, 2], [18, 12, 22, 2], [18, 18, -12, 3], [18, 18, 14, 3], [18, 24, -5, 3], [18, 26, 4, 4], [18, 15, 0, 3]]) frond(img, x, 27, h, l, { b, ll: 5, step: 2, droop: 0.3 });
  foot(img, 6, 30, 28, 2); }); }

function bramblePatch() { return mk(52, 36, (img) => {
  const cane = (x0, y0, cx, cy, x1, y1, b, w = 2) => { for (let i = 0; i <= 40; i++) { const t = i / 40, x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1, y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1; for (let k = 0; k < w; k++) img.px(Math.round(x), Math.round(y) + k, idx(EA, b + (k === 0 ? 1 : -1))); } };
  cane(6, 35, 4, 4, 26, 6, 3); cane(14, 35, 16, 10, 40, 14, 3); cane(26, 35, 30, 2, 48, 22, 3); cane(34, 35, 22, 14, 6, 24, 2); cane(10, 35, 14, 24, 24, 20, 3, 1);
  for (const [x, y, rx, ry, b] of [[8, 18, 6, 4, 3], [16, 11, 6, 4, 4], [26, 13, 6, 4, 3], [35, 15, 5, 4, 4], [42, 20, 6, 4, 3], [48, 27, 4, 3, 3], [20, 22, 6, 4, 3], [12, 28, 5, 3, 2], [30, 24, 6, 4, 3], [39, 29, 5, 3, 2], [24, 31, 7, 3, 2], [8, 32, 4, 3, 2]]) clump(img, x, y, rx, ry, GR, b, x * 3 + y);
  for (const [x, y] of [[13, 10], [27, 12], [36, 16], [21, 24]]) { img.px(x, y, LF[1]); img.px(x + 1, y, LF[1]); img.px(x, y + 1, LF[0]); img.px(x + 1, y + 1, LF[1]); } // black fruit
  for (const [x, y] of [[9, 20], [22, 11], [44, 19]]) { img.px(x, y, EA[5]); img.px(x + 1, y + 1, EA[5]); } // thorn hooks
  foot(img, 4, 50, 36, 3); }); }

function mushroomRow() { return mk(42, 14, (img) => {
  for (let x = 0; x < 42; x++) { const t = Math.sin(x / 41 * Math.PI); const h = 2 + Math.round(t * 1.2); for (let j = 0; j < h; j++) img.px(x, 13 - j, GR[j === h - 1 ? 4 : j === 0 ? 2 : 3]); }
  for (const [x, cw, sh] of [[4, 5, 3], [10, 7, 5], [17, 5, 4], [23, 8, 5], [30, 5, 3], [35, 6, 4], [39, 4, 2]]) mush(img, x, 12, cw, sh, { b: 3 + (x % 2) });
  }); }

function toadstoolGroup() { return mk(28, 18, (img) => {
  for (let x = 2; x < 26; x++) img.px(x, 17, GR[x % 6 < 3 ? 2 : 3]);
  mush(img, 8, 17, 9, 7, { b: 4, sw: 3 }); mush(img, 17, 17, 7, 5, { b: 3, sw: 2 }); mush(img, 23, 17, 5, 3, { b: 4 });
  for (const [x, y] of [[6, 5], [9, 7], [15, 8]]) { img.px(x, y, WX[1]); img.px(x + 1, y, WX[2]); } }); }

function fungusStub() { return mk(34, 38, (img) => {
  trunkV(img, 10, 3, 38, 14, 17, { seed: 4, flare: 0.3, b: 3 });
  for (let x = 3; x < 17; x++) { img.px(x, 3, WD[3]); img.px(x, 4, x > 9 ? WD[5] : WD[4]); if (x > 4 && x < 15) img.px(x, 5, WD[3]); img.px(x + 0, 2, x % 3 ? BK[1] : 0); }
  for (let j = 14; j < 36; j++) if (j % 6 < 2) img.px(5 + (j % 3), j, BK[1]);
  shelfF(img, 16, 7, 14, 6, 4); shelfF(img, 16, 17, 16, 7, 4); shelfF(img, 16, 28, 12, 6, 3); shelfF(img, 5, 22, 8, 5, 3, -1);
  mossSide(img, 3, 12, 26, 37, 3, 0.55); foot(img, 2, 30, 38, 5); }); }

function rottenLog() { return mk(72, 30, (img) => {
  logH(img, 0, 3, 72, 26, { b: 1, seed: 7, endL: 'broken', endR: 'cut' });
  for (const [x, y, w, h] of [[8, 10, 12, 9], [32, 18, 16, 7], [50, 8, 10, 8]]) for (let j = 0; j < h; j++) for (let i = 0; i < w - (j & 1) * 2; i++) if (img.a(x + i, y + j)) img.px(x + i, y + j, WD[j < 2 ? 3 : j > h - 3 ? 1 : 2]);
  for (let j = 7; j < 22; j++) for (let i = 0; i < 4 + (j % 3); i++) if (img.a(i + 2, 3 + j)) img.px(i + 2, 3 + j, LF[j < 10 ? 1 : 0]);
  mossCrown(img, 6, 68, 11, 0.8, 3); mossSide(img, 14, 66, 26, 29, 12, 0.35, GR, 2);
  shelfF(img, 22, 5, 6, 3, 4, -1); shelfF(img, 44, 3, 7, 3, 3, 1);
  blades(img, 62, 5, 4, 9, 8, { b: 3, seed: 3, fan: 5 });
  foot(img, 0, 72, 30, 9, 3); }); }

function branchPile() { return mk(58, 32, (img) => {
  const L = [[4, 31, 30, 14, 4, 3], [6, 30, 44, 22, 4, 3], [20, 31, 50, 10, 5, 3], [12, 31, 38, 4, 3, 2], [30, 31, 8, 14, 4, 2], [44, 31, 18, 6, 4, 2], [38, 31, 56, 24, 3, 2], [22, 24, 52, 17, 3, 3], [2, 24, 26, 25, 3, 2], [16, 20, 40, 11, 3, 2]];
  for (const [x0, y0, x1, y1, w, b] of L) limb(img, x0, y0, x1, y1, w + 1, w - 1, BK, b);
  for (const [x, y, r] of [[22, 16, 3], [36, 22, 3], [14, 24, 3], [44, 14, 3]]) { clump(img, x, y, r, 2, EA, 3, x); }
  for (const [x, y] of [[30, 12], [8, 26]]) { rod(img, x, y, x + 6, y - 4, BK, 3, 1); }
  foot(img, 0, 58, 32, 4, 2); }); }

function logStack() { return mk(56, 36, (img) => {
  logH(img, 5, 25, 46, 11, { endL: 'cut', endR: 'cut', seed: 5, b: 2 }); logH(img, 2, 14, 50, 11, { endL: 'cut', endR: 'cut', seed: 8, b: 3 }); logH(img, 8, 3, 42, 11, { endL: 'cut', endR: 'cut', seed: 13, b: 2 });
  for (const [x, y] of [[20, 25], [38, 14], [14, 3]]) { img.px(x, y, BK[4]); img.px(x + 1, y, BK[4]); }
  post(img, 0, 4, 3, 32, 3, { seed: 3 }); post(img, 53, 4, 3, 32, 3, { seed: 4 });
  for (const y of [8, 22]) rope(img, 2, y, 54, y, 1, 3);
  foot(img, 0, 56, 36, 6, 1); }); }

function choppingBlock() { return mk(38, 44, (img) => {
  trunkV(img, 14, 21, 44, 22, 24, { seed: 9, flare: 0.5, b: 3 }); mossSide(img, 3, 8, 26, 40, 4, 0.7, GR, 2);
  for (let x = 3; x < 26; x++) { const t = (x - 3) / 22; img.px(x, 20, WD[x > 18 ? 5 : 4]); img.px(x, 21, WD[4]); img.px(x, 22, WD[x < 8 ? 2 : 3]); }
  for (let x = 6; x < 22; x++) img.px(x, 21, x % 5 < 2 ? WD[3] : WD[4]);
  for (const x of [8, 9, 11]) img.px(x, 20, WD[2]); // axe-bites on the face
  // a hatchet bitten into the top, its haft leaning out to the right
  for (let j = 0; j < 7; j++) for (let i = 0; i < 6 - (j > 4 ? j - 4 : 0); i++) img.px(12 + i, 14 + j, I[j === 0 ? 5 : i > 3 ? 4 : i < 1 ? 2 : 3]);
  for (let i = 0; i < 3; i++) img.px(11 - i, 18 + i, I[3 + (i === 0 ? 1 : 0)]);
  rod(img, 17, 15, 31, 1, WD, 4, 2);
  for (const [x, y] of [[30, 41], [33, 42]]) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[4]); } // chips
  foot(img, 0, 38, 44, 2); }); }

export const ITEMS = [
  { k: 'bracken_clump', title: 'Clump of bracken: arching fronds in three tones from one crown', at: 'floor', paint: bracken },
  { k: 'fern_cluster', title: 'Low sword-fern cluster, short fronds arching out from a rosette', at: 'floor', paint: fernCluster },
  { k: 'bramble_patch', title: 'Bramble thicket: arching thorny canes, leaf clumps and black fruit', at: 'floor', paint: bramblePatch },
  { k: 'mushroom_row', title: 'A row of small brown toadstools along a moss strip (a fairy ring seen side-on)', at: 'floor', paint: mushroomRow },
  { k: 'toadstool_group', title: 'Three red-brown toadstools with pale flecks on a moss patch', at: 'floor', paint: toadstoolGroup },
  { k: 'fungus_stub', title: 'Rotted snag stub with tiers of bracket fungus up its east side', at: 'floor', paint: fungusStub },
  { k: 'rotten_log', title: 'Long rotten log, soft punk wood showing, moss over the crown, a hollow at the broken end', at: 'floor', paint: rottenLog },
  { k: 'branch_pile', title: 'Heap of dead boughs and sticks criss-crossed, dry leaves caught in it', at: 'floor', paint: branchPile },
  { k: 'log_stack', title: 'Stack of cut logs, three tiers, held between two stakes and corded', at: 'floor', paint: logStack },
  { k: 'chopping_block', title: 'Rooted oak chopping block, its face scored, a hatchet bitten into the top', at: 'floor', paint: choppingBlock },
];
