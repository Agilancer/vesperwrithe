// Barracks large B: the stable bays, the target range, the sentry pair and the water tower foot.
//  lg_stable_bays   224x176 three open stalls (56, 72 and 56 wide) under a 92 high lintel, mangers at 24..44, hay racks, a bridle pegs, a ladder, the loft wall with two 22 x 24 hatches and a hoist beam end with rope and hook (lowest edge 98)
//  lg_target_range  232x98  three turf-and-timber butts (60, 64 and 60 wide; 62, 70 and 66 tall) with muted three-ring faces and chalk numbers, a stake-and-rope firing line in front
//  lg_sentry_pair   206x110 two empty open-fronted sentry boxes (48 x 92) either side of a 64 wide gate gap with a flag threshold, and a hooded lantern post (flame at 95)
//  lg_water_tower   96x224  a 60 wide stone shaft with a 72 x 42 door (stoops outside the jambs), a fixed ladder above reach, slits, a timber tank under a plank lid, an overflow pipe
import { mk, lg, box, cylV, cylH, bar, rod, ashlar, boards, stoneBox, lime, rope, mug, loaf, put, bigBlocks, coping, plinth, quoin, windowAt, doorFrame, digit, studs, gravel, moss, lantern, pail, barrel, H, idx, cl, E,
  DP, I, WD, ST, LM, BN, TB, HM, RP, HY, GL, FL, BK, EA, GR, WT } from './_large_kit.mjs';

const bale = (img, x, y, w, h, s) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const g = H((i + (j % 3) * 2) >> 2, j, s); let t = 3 + (g > 0.7 ? 1 : g < 0.25 ? -1 : 0); if (j === 0) t += 1; if (j === h - 1) t -= 1; if (i === w - 1) t += 1; img.px(x + i, y + j, idx(HY, t)); } };

const stableBays = () => mk(226, 178, (img) => {
  const yb = 172;
  // stone footing, back boards, loft wall, eave
  boards(img, 4, 76, 216, 96, { vert: true, bw: 8, seed: 12, R: BK, b: 2, rimR: false });
  for (let j = 76; j < 172; j++) for (let i = 4; i < 220; i++) if (j < 84) img.px(i, j, DP[0]);
  box(img, 4, yb - 32, 216, 2, BK, 1);
  boards(img, 4, 26, 216, 44, { vert: true, bw: 7, seed: 5, R: WD, b: 3, rimR: false }); box(img, 0, 18, 226, 8, WD, 4, { hi: 2 }); for (let i = 0; i < 226; i++) img.px(i, 18, WD[5]); for (let i = 3; i < 223; i += 12) img.px(i, 22, WD[2]);
  box(img, 4, 70, 216, 8, WD, 3, { hi: 2 }); for (let i = 4; i < 220; i++) img.px(i, 70, WD[5]); bar(img, 4, 74, 216, 1, 2, WD);
  // the posts between the bays (8 wide) and the end posts
  for (const x of [2, 68, 148, 216]) { cylV(img, x, 78, 8, 94, WD, 3, { grain: true, seed: x }); box(img, x - 1, 76, 10, 3, WD, 4, { hi: 1 }); box(img, x - 1, 166, 10, 6, ST, 3, { hi: 2 }); }
  // two loft hatches 22 x 24: one open on straw and hay, one shut and strapped
  box(img, 26, 34, 30, 3, WD, 5, { hi: 1 }); box(img, 23, 36, 4, 30, WD, 4, { hi: 1 }); box(img, 55, 36, 4, 30, WD, 3, { hi: 1 });
  for (let j = 37; j < 61; j++) for (let i = 27; i < 49; i++) img.px(i, j, j < 40 ? DP[0] : DP[1]); for (let i = 27; i < 49; i++) { img.px(i, 58, HY[3]); img.px(i, 59, i % 5 < 3 ? HY[2] : HY[3]); img.px(i, 60, HY[1]); } for (let k = 0; k < 3; k++) for (let p = 0; p < 6; p++) img.px(30 + k * 7 + (p >> 2), 57 - p, HY[3 + (p > 4 ? 1 : 0)]);
  box(img, 20, 62, 26 + 10, 4, WD, 3, { hi: 2 });
  box(img, 127, 34, 30, 3, WD, 5, { hi: 1 }); box(img, 124, 36, 4, 30, WD, 4, { hi: 1 }); box(img, 156, 36, 4, 30, WD, 3, { hi: 1 });
  boards(img, 128, 37, 28, 24, { vert: true, bw: 7, seed: 2, R: BK, b: 3, rimR: false }); bar(img, 128, 41, 28, 2, 3); bar(img, 128, 55, 28, 2, 3); studs(img, 130, 47, 5, 5); box(img, 121, 62, 42, 4, WD, 3, { hi: 2 });
  // bay 1: a manger fixed to the back wall at 24..44 with a hay rack over it
  const manger = (x, w) => { boards(img, x, yb - 46, w, 22, { vert: false, bw: 6, seed: x, R: WD, b: 3, rimR: false }); box(img, x - 1, yb - 48, w + 2, 3, WD, 4, { hi: 2 }); for (let i = x; i < x + w; i += w - 4) bar(img, i, yb - 46, 3, 22, 3); for (let i = x + 2; i < x + w - 2; i++) if (i % 4 < 3) img.px(i, yb - 49, HY[3]); };
  manger(14, 36);
  const rack = (x, w) => { box(img, x, yb - 80, w, 3, WD, 4, { hi: 1 }); box(img, x, yb - 56, w, 3, WD, 3, { hi: 1 }); for (let i = x + 3; i < x + w - 2; i += 5) box(img, i, yb - 77, 3, 21, WD, 3, { hi: 1 }); for (let k = 0; k < 4; k++) for (let p = 0; p < 6; p++) img.px(x + 3 + k * 8 + (p % 3), yb - 66 + p, HY[2 + (p > 3 ? 1 : 0)]); };
  rack(14, 36);
  // bay 2 (72 wide): two small mangers either side, a bridle peg rail at 66, a pail
  manger(82, 26); manger(116, 26);
  box(img, 90, yb - 76, 44, 5, WD, 4, { hi: 1 }); for (let k = 0; k < 4; k++) { const px = 94 + k * 10; box(img, px, yb - 72, 3, 4, WD, 4, { hi: 1 }); for (let j = 0; j < 14; j++) { img.px(px, yb - 68 + j, LT2[2]); img.px(px + 1, yb - 68 + j, LT2[3]); } }
  pail(img, 112, yb - 7, 12, 13, { water: true, bail: true });
  // bay 3: a heaped hay stack on the floor and a ladder to the loft
  bale(img, 164, yb - 14, 30, 14, 3); bale(img, 170, yb - 28, 26, 14, 5); bale(img, 160, yb - 42 + 14, 6, 0, 1);
  for (const x of [198, 210]) { box(img, x, 78, 3, 94, WD, 3, { hi: 1 }); }
  for (let y = 84; y < 168; y += 10) box(img, 198, y, 15, 3, WD, 4, { hi: 1 });
  // floor: running-bond brick with straw clumps across the three bays
  for (const [x0, x1] of [[10, 68], [76, 148], [156, 216]]) { for (let r = 0; r < 2; r++) for (let x = x0; x < x1; x++) { const off = r * 6; img.px(x, yb - 6 + r * 3, (x + off) % 12 === 0 ? EA[1] : EA[2 + (r === 0 ? 1 : 0)]); img.px(x, yb - 5 + r * 3, EA[2]); img.px(x, yb - 4 + r * 3, EA[1]); }
    for (let x = x0 + 2; x < x1 - 4; x += 9) { const hh = H(x, 5, 8); if (hh > 0.3) for (let p = 0; p < 5; p++) { img.px(x + p, yb - 7, HY[3]); img.px(x + p + 1, yb - 8 + (p % 2), HY[2]); } } }
  // the hoist beam end, a pulley block and the rope with its hay hook at 98 over the floor
  box(img, 186, 4, 12, 12, WD, 3, { hi: 2 }); bar(img, 184, 8, 16, 3, 3); for (let i = 186; i < 198; i++) img.px(i, 4, WD[5]); box(img, 189, 16, 6, 4, I, 3, { hi: 1 });
  rod(img, 192, 19, 192, 26, I, 3, 1); box(img, 188, 26, 8, 5, I, 3, { hi: 2 }); for (let y = 26; y < 31; y++) for (let x = 189; x < 195; x++) if (Math.hypot(x + 0.5 - 192, y + 0.5 - 28.5) < 2.4) img.px(x, y, I[0]);
  for (let y = 31; y < 64; y++) { img.px(190, y, RP[3 - (y % 5 === 0 ? 1 : 0)]); img.px(191, y, RP[3]); }
  for (let y = 31; y < 52; y++) { img.px(194, y, RP[3 - (y % 5 === 0 ? 1 : 0)]); img.px(195, y, RP[3]); } for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) img.px(193 + i, 52 + j, RP[3]);
  box(img, 187, 64, 7, 4, I, 3, { hi: 1 }); for (let j = 0; j < 8; j++) { img.px(190, 68 + j, I[j < 4 ? 4 : 3]); img.px(191, 68 + j, I[3]); } for (let i = 0; i < 6; i++) img.px(187 + i, 75, I[3]); for (let j = 0; j < 4; j++) img.px(187, 72 + j, I[4]);
});
const LT2 = E.bark;

const targetRange = () => mk(230, 100, (img) => {
  const yb = 94;
  const butt = (x, w, h, seed, digit1) => {
    // the bank: a stepped silhouette, turf cap, packed earth below; the timber frame and sleeper; the face
    for (let j = 0; j < h; j++) { const step = j < 6 ? Math.round((6 - j) * 1.4) : 0, x0 = x + 2 + step, x1 = x + w - 2 - step; for (let xx = x0; xx < x1; xx++) { const grassy = j < 7 || (j < 12 && H(xx >> 1, j, seed) > 0.72); img.px(xx, yb - h + j, grassy ? GR[1 + (H(xx, j, seed + 2) > 0.6 ? 1 : 0)] : idx(EA, 3 - (j > h - 8 ? 1 : 0) + (H(xx >> 2, j >> 1, seed) > 0.82 ? 1 : 0))); } }
    for (let j = 2; j < 7; j++) img.px(x + w - 3 - Math.max(0, 5 - j), yb - h + j, GR[3]);
    for (const px of [x + 5, x + w - 9]) cylV(img, px, yb - h + 12, 4, h - 12, WD, 3);
    box(img, x + 4, yb - h + 10, w - 8, 4, WD, 4, { hi: 2 }); box(img, x + 4, yb - 6, w - 8, 5, WD, 3, { hi: 1 });
    const cx = x + (w >> 1), cy = yb - h + 10 + Math.round((h - 16) / 2) + 2, r = 18;
    for (let y = cy - r; y <= cy + r; y++) for (let xx = cx - r; xx <= cx + r; xx++) { const d = Math.hypot(xx + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; let c = d < 4 ? BN[2] : d < 7 ? HM[2] : d < 11 ? BN[1] : d < 14 ? HM[2] : d < 16.5 ? HY[2] : HY[1]; if (d > 15.6) c = RP[2]; img.px(xx, y, c); }
    box(img, x + 5, yb - 20, 12, 12, WD, 4, { hi: 1 }); digit(img, x + 8, yb - 18, digit1, BN[3]);
    rod(img, cx - 6, cy - 2, cx + 6, cy + 3, I, 3, 1);
    gravel(img, x, yb + 0, w, seed); };
  butt(4, 62, 62, 1, 1); butt(84, 66, 70, 2, 2); butt(162, 62, 66, 3, 3);
  // the firing line: low stakes and a rope across the front, stakes in the gaps
  for (const x of [72, 148, 224, 0]) { cylV(img, x, yb - 24, 4, 24, WD, 3, { grain: true, seed: x }); for (let i = 0; i < 4; i++) img.px(x + i, yb - 24, WD[5 - (i > 2 ? 0 : 1)]); }
  for (const [a, b] of [[4, 72], [76, 148], [152, 224]]) rope(img, a, yb - 14, b, yb - 14, { sag: 5 });
});

const sentryBox = (img, x, yb, v) => {
  // footing, back boards, two stout front posts in dull red and slate diagonal stripes, a plank roof under a coping; the inside is empty
  stoneBox(img, x + 2, yb - 7, 44, 7, { seed: 6 + v });
  box(img, x + 7, yb - 82, 34, 75, DP, 1, { hi: 0 }); boards(img, x + 9, yb - 82, 30, 75, { vert: true, bw: 8, seed: 3 + v, R: BK, b: 2, rimR: false });
  for (let j = 0; j < 4; j++) for (let i = 9; i < 39; i++) img.px(x + i, yb - 82 + j, DP[0]);
  box(img, x + 9, yb - 36, 30, 3, WD, 3, { hi: 1 }); for (const px of [10, 36]) bar(img, x + px, yb - 33, 3, 5, 2, WD);
  if (v === 0) { bar(img, x + 20, yb - 62, 3, 2, 3); bar(img, x + 28, yb - 62, 3, 2, 3); }
  else { box(img, x + 14, yb - 66, 20, 16, HM, 1, { hi: 1 }); for (let i = 16; i < 32; i += 4) for (let j = 69; j < 60 + 0; j++) void 0; for (const [a, b] of [[16, 68], [16, 62], [24, 68], [24, 62], [30, 64]]) for (let p = 0; p < 4; p++) img.px(x + a + p, yb - b + 0, BN[2]); box(img, x + 12, yb - 68, 24, 2, WD, 4); }
  for (const x0 of [x + 3, x + 41]) { cylV(img, x0, yb - 82, 6, 75, WD, 2); for (let j = yb - 82; j < yb - 7; j++) for (let i = 0; i < 6; i++) { const d = (j + i) % 16, a = i === 5 ? 1 : 0; img.px(x0 + i, j, d < 8 ? TB[1 + a] : HM[1 + a]); } }
  box(img, x, yb - 90, 50, 8, WD, 3, { hi: 2 }); boards(img, x + 1, yb - 89, 48, 5, { vert: false, bw: 5, seed: 2, b: 3, rimR: false }); for (let i = 0; i < 50; i++) { img.px(x + i, yb - 90, ST[5]); img.px(x + i, yb - 83, WD[1]); } for (let j = 7; j < 15; j++) img.px(x + 49, yb - 97 + j, WD[4]);
  box(img, x + 3, yb - 94, 44, 4, ST, 3, { hi: 2 }); for (let i = 3; i < 47; i++) img.px(x + i, yb - 94, ST[5]); for (let i = 3; i < 47; i += 11) for (let j = 0; j < 4; j++) img.px(x + i, yb - 94 + j, ST[1]); };
const sentryPair = () => mk(208, 112, (img) => {
  const yb = 108; sentryBox(img, 2, yb, 0); sentryBox(img, 112, yb, 1);
  // a flag threshold between the boxes
  for (let i = 56; i < 112; i++) { img.px(i, yb - 2, ST[i % 14 < 1 ? 1 : 3]); img.px(i, yb - 1, ST[i % 14 < 1 ? 1 : 2]); } for (let i = 56; i < 112; i += 14) { img.px(i, yb - 3, ST[4]); }
  gravel(img, 54, yb - 1, 60, 3);
  // the lantern post beyond the right box
  stoneBox(img, 178, yb - 8, 22, 8, { seed: 9 }); cylV(img, 186, yb - 82, 7, 75, WD, 2, { grain: true, seed: 2 }); for (const y of [yb - 60, yb - 36]) bar(img, 185, y, 9, 2, 3);
  box(img, 184, yb - 88, 11, 5, I, 3, { hi: 2 }); rod(img, 189, yb - 86, 181, yb - 91, I, 3, 2); rod(img, 189, yb - 86, 198, yb - 91, I, 3, 2); bar(img, 182, yb - 92, 14, 2, 3);
  const f = lantern(img, 189, yb - 109, { w: 11, h: 17 });
  return [f]; });

const waterTower = () => mk(98, 224, (img) => {
  const yb = 222, sx = 15, sw = 60;
  // the shaft: barrack stone with two string courses; a plinth
  ashlar(img, sx, 70, sw, 152, { seed: 8 }); plinth(img, sx - 1, 214, sw + 2, 8);
  for (const y of [74, 130]) { box(img, sx - 2, y, sw + 4, 4, ST, 4, { hi: 1 }); for (let i = sx - 2; i < sx + sw + 2; i++) img.px(i, y, ST[5]); }
  // two slits (7 x 24) above the door, either side of the ladder
  for (const [x, y] of [[sx + 6, 92], [sx + sw - 14, 80]]) { for (let j = 0; j < 24; j++) for (let i = 0; i < 7; i++) img.px(x + i, y + j, i === 0 || j === 0 ? DP[0] : DP[1]); for (let i = -1; i < 8; i++) img.px(x + i, y - 1, ST[5]); for (let j = 0; j < 24; j++) { img.px(x - 1, y + j, ST[2]); img.px(x + 7, y + j, ST[4]); } bar(img, x - 1, y + 11, 9, 1, 3); }
  // the door: opening 42 x 72, stone jambs 6, lintel 10, stoops 12 x 6 outside the jambs
  doorFrame(img, sx + 9, yb, { jw: 6, lh: 10, w: 42, h: 72 });
  // the fixed ladder above reach: rails 3 wide 16 apart on four iron brackets, rungs every 10, lowest rung at 92 over the floor
  for (const x of [38, 52]) { cylV(img, x, 74, 3, 62, WD, 3); } for (let y = 80; y <= 130; y += 10) box(img, 38, y, 17, 2, WD, 4, { hi: 1 }); for (const y of [84, 124]) { bar(img, 36, y, 21, 2, 3); }
  // the corbel courses and the tank: staves, three hoops, a plank lid with a vent cap
  box(img, 8, 66, 74, 4, ST, 4, { hi: 1 }); box(img, 11, 62, 68, 4, ST, 3, { hi: 2 }); for (let i = 8; i < 82; i++) img.px(i, 66, ST[5]); for (let i = 11; i < 79; i++) img.px(i, 62, ST[5]);
  for (let j = 16; j < 62; j++) for (let i = 7; i < 83; i++) { const u = (i - 7 + 0.5) / 76, k = (i - 7) % 6; let t = 3 + (u < 0.12 ? -2 : u < 0.3 ? -1 : u < 0.6 ? 0 : u < 0.85 ? 1 : 0) - (k === 5 ? 1 : 0); img.px(i, j, idx(WD, t)); }
  for (const y of [22, 40, 56]) { for (let i = 7; i < 83; i++) { const u = (i - 7) / 76; img.px(i, y, I[cl(2 + (u > 0.7 ? 2 : u > 0.4 ? 1 : 0), 0, 5)]); img.px(i, y + 1, I[1]); } }
  box(img, 4, 10, 82, 6, WD, 4, { hi: 2 }); for (let i = 4; i < 86; i++) img.px(i, 10, WD[5]); box(img, 38, 4, 14, 6, ST, 3, { hi: 2 });
  // the overflow pipe down the right flank to a spout over a stone drip
  cylV(img, 84, 52, 4, 144, I, 3); for (const y of [70, 110, 150]) bar(img, 82, y, 8, 2, 4); cylH(img, 84, 196, 10, 4, I, 3); box(img, 91, 198, 4, 2, I, 4); for (let j = 200; j < 207; j += 3) img.px(93, j, WT[3]);
  gravel(img, 78, 221, 20, 3);
});

export const ITEMS = [
  lg('lg_stable_bays', 'The stable bays: three open stalls under a 92 lintel, mangers, hay racks, bridle pegs, a ladder, a loft wall with two 22 x 24 hatches and a hoist beam with rope and hook at 98', 'floor', stableBays),
  lg('lg_target_range', 'The target range: three turf-and-timber butts of different widths with muted three-ring faces and chalk numbers, a stake-and-rope firing line', 'floor', targetRange),
  lg('lg_sentry_pair', 'The sentry-box pair at a gate: two empty open-fronted boxes (48 x 92) either side of a flag threshold and a hooded lantern post beyond (flames)', 'floor', sentryPair),
  lg('lg_water_tower', 'The water tower foot: a 60 wide stone shaft with a 72 x 42 door, stoops outside the jambs, a fixed ladder above reach, slits, a timber tank and an overflow pipe', 'floor', waterTower),
];
