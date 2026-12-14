// Chainmarket large B: the guild-hall porch, the weigh-house crane scale, the well-and-fountain square, the cloth merchant's stall set.
//  lg_guild_porch 200x150 | lg_weigh_crane 180x122 | lg_well_fountain 214x124 | lg_cloth_stall 214x128 (flames)
import { mk, lg, box, cylV, cylH, bar, rod, oak, boards, lime, rim, frame, mouth, slab, wall, doorway, eave, crowStep, fascia, banner, bolts, padlock, hasp, verd, rust, chalk, chainSag, chainDrop, chainPath, link, lamp, hooded, pan, weight, balance, canvas, blob, wheel, sackP, barrelP, crateP, baleP,
  H, idx, cl, cylTone, ST, HL, DP, I, WD, BK, EA, GR, WX, BZ, VG, GO, SK, CP, LM, FL, MS, WT, GL } from './_large_kit.mjs';

const brassBoard = (img, x, y, w, h) => { box(img, x, y, w, h, BZ, 3, { hi: 2 }); for (let j = 2; j < h - 2; j++) for (let i = 2; i < w - 2; i++) img.px(x + i, y + j, BZ[j === 2 ? 4 : 3]);
  const cx = x + (w >> 1), by = y + 4; for (let j = 0; j < 6; j++) { const hw = j < 1 ? 1 : 2 + (j > 4 ? 1 : 0); for (let i = cx - hw; i < cx + hw; i++) img.px(i, by + j, BZ[i >= cx ? 6 : 5]); }
  for (let i = x + 4; i < x + w - 4; i++) img.px(i, y + h - 7, BZ[i < cx ? 5 : 6]); for (let j = 0; j < 2; j++) { img.px(x + 5, y + h - 6 + j, BZ[5]); img.px(x + w - 6, y + h - 6 + j, BZ[5]); }
  for (const [px, py] of [[x + 1, y + 1], [x + w - 2, y + 1], [x + 1, y + h - 2], [x + w - 2, y + h - 2]]) img.px(px, py, BZ[6]); verd(img, x + 3, y + h - 5, 3); };

const guildPorch = () => mk(202, 150, (img) => {
  const FY = 150;
  wall(img, 0, 30, 202, 120, { seed: 31, bw: 26, pins: true }); eave(img, 0, 30, 202, 10);
  crowStep(img, 36, 30, 130, 3);                                                                                // flat crow-stepped gable over the porch
  // two stone pilasters with bell-boss capitals and the double door between: opening 68 x 72, jambs 8, lintel 14, stoops outside the jambs
  for (const x of [30, 160]) { lime(img, x, 40, 13, 110, { ch: 14, b: 5, bw: 13, seed: x }); box(img, x - 2, 40, 17, 5, ST, 6, { hi: 2 }); box(img, x - 2, 142, 17, 8, ST, 4, { hi: 1 }); for (let j = 45; j < 142; j++) img.px(x + 12, j, ST[5]); for (let j = 0; j < 5; j++) { const hw = j < 1 ? 1 : 2 + (j > 3 ? 1 : 0); for (let i = x + 6 - hw; i < x + 6 + hw; i++) img.px(i, 48 + j, BZ[i >= x + 6 ? 6 : 4]); } }
  doorway(img, 67, FY, { w: 68, h: 72, jw: 8, lh: 14 });
  fascia(img, 77, 44, 48, 17, GR, 3, { len: 30 });                                                              // the guild's name board over the lintel (lower edge at 89 over the floor)
  for (const x of [112, 80]) { }
  // a banner at 90 on an arm at the left, brass boards on the right wall, a bench-rail and the guild chest at the foot
  rod(img, 6, 34, 26, 34, I, 3, 2); banner(img, 8, 37, 18, 21, GR, 3, { tail: 6, stripe: [7, 11, WX, 0], ph: 2 });
  brassBoard(img, 174, 66, 22, 24); brassBoard(img, 178, 98, 14, 12);
  box(img, 4, 128, 22, 22, WD, 3, { hi: 2 }); for (const x of [7, 20]) bar(img, x, 128, 3, 22, 3); box(img, 4, 128, 22, 2, I, 3, { hi: 1 }); padlock(img, 12, 130, 6);
  rust(img, 8, 134, 6);
});

const weighCrane = () => mk(182, 122, (img) => {
  const FY = 122;
  // the crane: stone footing, an oak post 14 wide, a gallows arm at 108 over the floor with a brace, a sheave at its tip; a chain drops to a spreader bar and four chains carry the wagon pan
  lime(img, 8, FY - 14, 40, 14, { ch: 14, b: 4, bw: 20, seed: 2 }); box(img, 6, FY - 16, 44, 3, ST, 5, { hi: 2 });
  cylV(img, 20, 12, 14, FY - 28, WD, 3, { grain: true, seed: 5 }); box(img, 18, FY - 30, 18, 4, WD, 4, { hi: 1 });
  box(img, 18, 6, 128, 10, WD, 4, { hi: 2 }); rod(img, 34, 56, 64, 16, WD, 3, 5); rod(img, 35, 60, 66, 17, WD, 2, 2);
  for (const x of [22, 60, 110]) { bar(img, x, 6, 3, 10, 3); }
  box(img, 140, 14, 10, 8, I, 4, { hi: 1 }); for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { const d = Math.hypot(i - 5.5, j - 5.5); if (d < 5.8) img.px(138 + i, 18 + j, d < 1.8 ? I[1] : d > 4.5 ? I[cl(3 + (i > 5 ? 2 : -1), 0, 5)] : I[2]); }
  chainDrop(img, 144, 28, 56, { s: 8, sp: 6 }); box(img, 118, 56, 54, 5, I, 4, { hi: 1 }); for (const x of [120, 168]) { img.px(x, 58, I[5]); }
  for (const x of [121, 165]) chainDrop(img, x, 61, 90, { s: 6, sp: 4.5 }); for (const [x0, x1] of [[121, 138], [165, 148]]) { rod(img, 144, 56, x0, 62, I, 3, 1); }
  // the pan: a plank platform with an iron rim, its load of grain sacks and a hooped barrel; the pan hangs 30 over the floor
  box(img, 112, 88, 66, 6, WD, 4, { hi: 2 }); oak(img, 114, 94, 62, 4, 2, { bw: 4 }); box(img, 110, 92, 70, 3, I, 3, { hi: 1 });
  sackP(img, 128, 88, 22, 24, WX, 0); sackP(img, 150, 88, 20, 20, WX, -1); barrelP(img, 168, 62, 16, 26, { b: 3, hoops: [3, 11, 21] });
  // the dial plate on the post and its pointer, the counterpoise weight on a chain behind it
  for (let y = 34; y < 54; y++) for (let x = 22; x < 38; x++) { const d = Math.hypot(x + 0.5 - 30, y + 0.5 - 44); if (d > 8) continue; img.px(x, y, d > 7 ? BZ[x > 30 ? 5 : 3] : WX[0]); }
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; img.px(Math.round(30 + Math.cos(a) * 5.5), Math.round(44 + Math.sin(a) * 5.5), BK[2]); } rod(img, 30, 44, 34, 40, I, 2, 1); img.px(30, 44, I[4]);
  // a clerk's low table with a ledger and a row of brass weights, at the foot of the post
  box(img, 56, FY - 34, 40, 4, WD, 4, { hi: 2 }); for (const x of [58, 90]) box(img, x, FY - 30, 4, 30, WD, 3); box(img, 58, FY - 8, 36, 3, WD, 2); box(img, 60, FY - 38, 12, 4, WX, 1, { hi: 1 }); for (let i = 61; i < 71; i += 3) img.px(i, FY - 36, BK[3]);
  [[6, 7], [5, 6], [5, 5], [4, 4]].forEach(([bw, bh], k) => weight(img, 78 + k * 5 + bw / 2, FY - 34, bw, bh, BZ, 4)); verd(img, 80, FY - 40, 3);
  rust(img, 142, 30, 8);
});

const wellFountain = () => mk(216, 126, (img) => {
  const FY = 126;
  // the well-house: a limestone kerb 30 high, two stone pillars, a lintel, a slate gable roof with a finial, a windlass with rope, a crank and a hanging stave bucket
  lime(img, 0, FY - 30, 98, 30, { ch: 10, b: 4, bw: 22, seed: 3 }); rim(img, 0, FY - 30, 98, 30, true, true); box(img, -1 < 0 ? 0 : 0, FY - 33, 98, 4, ST, 5, { hi: 2 });
  for (const x of [8, 76]) { lime(img, x, 24, 14, FY - 54, { ch: 14, b: 5, bw: 14, seed: x }); box(img, x - 2, 24, 18, 4, ST, 6, { hi: 2 }); box(img, x - 2, FY - 36, 18, 4, ST, 4, { hi: 1 }); for (let j = 28; j < FY - 36; j++) img.px(x + 13, j, ST[5]); }
  box(img, 4, 20, 90, 8, ST, 5, { hi: 2 }); for (let i = 5; i < 92; i += 22) img.px(i, 27, ST[2]);
  img.poly([[0, 20], [49, 0], [98, 20]], (x, y) => { const row = Math.floor((y + (x >> 4)) / 4); return (x + row * 5) % 11 === 0 ? DP[2] : DP[row % 2 ? 3 : 4] ; });
  for (let i = 0; i < 50; i++) { img.px(i, 20 - Math.round(i * 20 / 49), ST[5]); img.px(i + 49, Math.round(i * 20 / 49), ST[5]); } for (let i = 0; i < 98; i++) img.px(i, 20, ST[3]);
  bar(img, 47, 0, 4, 5, 4);
  cylH(img, 20, 36, 58, 8, WD, 3, { grain: true }); for (let x = 30; x < 70; x += 4) for (let j = 0; j < 8; j++) img.px(x, 36 + j, BK[3 + (j < 2 ? 1 : 0)]);
  rod(img, 80, 40, 86, 40, I, 3, 2); rod(img, 86, 40, 86, 54, WD, 3, 2);
  rod(img, 49, 44, 49, 70, BK, 3, 1); rod(img, 50, 44, 50, 70, BK, 2, 1); box(img, 40, 70, 20, 16, WD, 3, { hi: 1 }); for (const y of [73, 82]) box(img, 40, y, 20, 2, I, 3, { hi: 1 }); rod(img, 42, 70, 49, 64, I, 3, 1); rod(img, 58, 70, 50, 64, I, 3, 1);
  // the fountain: two steps, a stem, a lower bowl lipped at 30, a small upper bowl and a brass spout; water falls in streams over the upper rim
  const cx = 160; slab(img, cx - 46, FY - 6, 92, 6, 4, 0); slab(img, cx - 38, FY - 12, 76, 6, 4, 1);
  for (let j = 0; j < 14; j++) { const hw = 6 + (j > 10 ? (j - 10) * 1.3 : 0); for (let i = Math.round(cx - hw); i < Math.round(cx + hw); i++) { const u = (i + 0.5 - (cx - hw)) / (2 * hw); img.px(i, FY - 26 + j, LM(4 + cylTone(u), 1)); } }
  for (let j = 0; j < 12; j++) { const hw = 34 - j * 1.6, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); for (let i = x0; i < x1; i++) { const u = (i + 0.5 - x0) / (x1 - x0); img.px(i, FY - 38 + j, LM(4 + (j === 0 ? 2 : 0) + (u > 0.72 ? 1 : u < 0.2 ? -1 : 0) - (j > 9 ? 1 : 0), 1)); } }
  for (let i = cx - 34; i < cx + 34; i++) img.px(i, FY - 38, ST[6]);
  for (let j = 0; j < 26; j++) { const hw = 3 + (j < 4 ? 0 : 0); for (let i = cx - hw; i < cx + hw; i++) { const u = (i + 0.5 - (cx - hw)) / (2 * hw); img.px(i, FY - 38 - 26 + j + 0, LM(4 + cylTone(u), 0)); } }
  for (let j = 0; j < 7; j++) { const hw = 14 - j * 1.4, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); for (let i = x0; i < x1; i++) img.px(i, FY - 70 + j, LM(4 + (j === 0 ? 2 : 0) + (i > cx + 4 ? 1 : 0) - (j > 5 ? 1 : 0), 1)); } for (let i = cx - 14; i < cx + 14; i++) img.px(i, FY - 70, ST[6]);
  box(img, cx - 2, FY - 86, 5, 16, BZ, 4); box(img, cx - 4, FY - 89, 9, 4, BZ, 5, { hi: 1 }); verd(img, cx, FY - 84, 6);
  for (let j = 0; j < 8; j++) { img.px(cx - 1, FY - 100 + j, MS[2]); img.px(cx, FY - 100 + j, WT[3]); } for (const dx of [-13, 12]) for (let j = 0; j < 30; j++) { img.px(cx + dx, FY - 66 + j, MS[2]); img.px(cx + dx + 1, FY - 66 + j, WT[3]); }
  for (const dx of [-30, 29]) for (let j = 0; j < 4; j++) img.px(cx + dx + (j & 1), FY - 38 + j, WT[3]);
  // a short stone trough with a green waterline at the right end
  void 0;
});

const clothStall = () => { const fl = []; const img = mk(214, 128, (img) => {
  const FY = 128;
  // the booth: back wall of dark boards, posts, a ridge pole and a deep awning (dull oxblood and undyed), valance ending at 90 over the floor
  for (let y = 38; y < FY - 38; y++) for (let x = 12; x < 190; x++) img.px(x, y, y < 44 ? DP[0] : DP[x < 18 ? 2 : 1]);
  boards(img, 13, 44, 176, FY - 82, { bw: 11, b: 1, seed: 4 });
  for (const x of [4, 190]) cylV(img, x, 8, 9, FY - 8, WD, 3, { grain: true, seed: x });
  cylH(img, 0, 8, 200, 5, WD, 4);
  canvas(img, 2, 13, 196, 25, CP, 1, WX, 0, { sw: 8, sc: 4, per: 11, ph: 3 }); for (let i = 2; i < 198; i++) img.px(i, 13, i % 16 < 8 ? CP[2] : WX[1]);
  // two display racks: oak uprights and three shelves each, bolts of cloth lying on every shelf
  const rack = (x, w, seed) => { for (const px of [x, x + w - 5]) box(img, px, 50, 5, FY - 50, WD, 3); for (let k = 0; k < 3; k++) { const sy = FY - 22 - k * 24 - 4; box(img, x, sy, w, 4, WD, 4, { hi: 2 }); bolts(img, x + 5, sy, w - 10, 1, seed + k); } box(img, x, 48, w, 3, WD, 4, { hi: 1 }); };
  rack(14, 56, 3); rack(144, 40, 9);
  // the counting table (top at 36) with an open ledger, an ell rod, brass shears-less scale and a folded stack; a hooped barrel of notions beside it
  box(img, 82, FY - 36, 54, 5, WD, 4, { hi: 2 }); oak(img, 84, FY - 31, 50, 5, 2, { bw: 5 }); for (const x of [84, 130]) cylV(img, x, FY - 31, 5, 31, WD, 3); box(img, 84, FY - 8, 50, 3, WD, 3, { hi: 1 });
  for (let k = 0; k < 4; k++) { const R = [SK, GR, WX, CP][k], b = [4, 3, 1, 2][k]; box(img, 86, FY - 40 - k * 3, 22, 3, R, b, { hi: 1 }); }
  box(img, 112, FY - 39, 14, 3, WX, 1, { hi: 1 }); for (let i = 113; i < 125; i += 3) img.px(i, FY - 38, BK[3]); rod(img, 126, FY - 40, 132, FY - 46, WX, 2, 1);
  for (let i = 0; i < 30; i++) { img.px(100 + i, FY - 44 - 0, 0); } box(img, 100, FY - 44, 28, 2, WD, 5, { hi: 1 }); for (let i = 102; i < 126; i += 4) img.px(i, FY - 44, BZ[5]);
  barrelP(img, 164, FY - 30, 22, 30, { b: 3, hoops: [3, 10, 18, 25] });
  // the lamp on an iron arm outside the right post, flame about 96 over the floor
  box(img, 198, 18, 3, 28, I, 3, { hi: 1 }); rod(img, 198, 24, 208, 24, I, 3, 2); rod(img, 199, 42, 207, 25, I, 3, 1); fl.push(lamp(img, 207, 25, 10, 17));
  chalk(img, 150, 56, 28, 2, 3, WX[0]);
  }); return { img, flames: fl }; };

export const ITEMS = [
  lg('lg_guild_porch', 'The guild-hall porch: a crow-stepped limestone gable over a double door frame (opening 68 x 72, stoops outside the jambs), bell-boss pilasters, a name board with its lower edge at 89, a green banner at 90 on an arm, two brass guild boards and the guild chest', 'floor', guildPorch),
  lg('lg_weigh_crane', 'The weigh-house crane scale: an oak post on a stone footing, a braced gallows arm at 108 with a sheave, a chain to a spreader bar and four chains carrying a wagon pan loaded with sacks and a cask, a brass dial, a clerk\'s table and brass weights', 'floor', weighCrane),
  lg('lg_well_fountain', 'The market well and fountain: a stone well-house (kerb 30, pillars, slate gable roof, windlass, rope, crank, bucket) beside a two-bowl fountain on stepped plinths with a brass spout and falling water', 'floor', wellFountain),
  lg('lg_cloth_stall', 'The cloth merchant\'s stall set: a deep oxblood and undyed awning whose valance ends at 90, two racks of bolts, a counting table with ledger, ell rod and folded stack, a cask, a lamp on an arm (flames)', 'floor', clothStall),
];
