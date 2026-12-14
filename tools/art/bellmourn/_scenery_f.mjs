// Bellmourn scenery F (front layer, at most 40 px, drawn over him): low things in the foreground of the street.
//  barrel_pair 50x34 | rail_fence 66x34 | turnip_crate 34x22 | sack_pile 46x28 | wood_bucket 20x20 | besom 16x38 | cat_sitting 20x24
//  flower_trough 42x24 | dry_wall 54x30 | milking_stool 36x26
import { Img, Shape, render, idx, hash, cylTone, E, PL, ST, DP, WD, BK, I, FL, GR, LF, EA, CP, WX, BZ, MB, GL, SK, done, mk, bx, cy, cH, ba, slab, boards, band, strap, barrel, wicker, sack, ball, rod, pole, ln } from './_scenery_kit.mjs';

function barrelPair() { const w = 50, h = 34, img = new Img(w, h);
  barrel(img, 13, 2, 24, 32, { hoops: [2, 8, 22, 28] }); barrel(img, 37, 4, 22, 30, { hoops: [2, 7, 20, 26], b: 4 });
  for (let x = 4; x < 22; x++) img.px(x, 2, WD[5]);
  for (const y of [10, 14]) img.px(13, y, DP[1]);
  // a chalked tally on the right barrel
  for (const x of [34, 36, 38, 40]) { img.px(x, 14, MB[5]); img.px(x, 15, MB[5]); img.px(x, 16, MB[4]); }
  for (let x = 33; x < 42; x++) img.px(x, 17, MB[4]);
  return done(img); }

function railFence() { const w = 66, h = 34, img = new Img(w, h);
  for (const x of [2, 31, 60]) for (let y = 4; y < 34; y++) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[5]); img.px(x + 2, y, WD[4]); img.px(x + 3, y, WD[2]); }
  for (const x of [2, 31, 60]) { img.px(x + 1, 2, WD[4]); img.px(x + 2, 2, WD[5]); img.px(x, 3, WD[3]); img.px(x + 3, 3, WD[3]); img.px(x + 1, 3, WD[5]); img.px(x + 2, 3, WD[5]); }
  for (const y of [9, 21]) for (let x = 0; x < 66; x++) { img.px(x, y, WD[5]); img.px(x, y + 1, WD[4]); img.px(x, y + 2, WD[3]); img.px(x, y + 3, WD[2]); }
  for (const x of [8, 22, 40, 52]) img.px(x, 10, WD[1]);
  for (const x of [16, 46]) { img.px(x, 22, WD[1]); img.px(x + 1, 22, WD[1]); }
  for (let x = 0; x < 6; x++) if (x % 2 === 0) img.px(x, 33, GR[3]); for (let x = 29; x < 36; x++) if (x % 2) img.px(x, 33, GR[3]);
  return done(img); }

function turnipCrate() { const w = 34, h = 22, img = new Img(w, h);
  for (const [cx, cy0, r] of [[7, 7, 4], [14, 6, 4.4], [21, 7, 4.2], [27, 8, 3.8], [11, 3.4, 3.4], [19, 3.2, 3.6]]) { ball(img, cx, cy0, r, MB, 6); for (let x = Math.round(cx - r + 1); x < cx + r - 1; x++) img.px(x, Math.round(cy0 - r * 0.2), E.glassV[x > cx ? 4 : 3]); img.px(Math.round(cx), Math.round(cy0 - r - 1), GR[4]); }
  slab(img, 2, 10, 30, 11, WD, 3); for (const y of [13, 17]) for (let x = 2; x < 32; x++) img.px(x, y, WD[1]); for (const x of [3, 15, 29]) for (let y = 10; y < 21; y++) img.px(x, y, WD[4]);
  for (let x = 3; x < 31; x++) img.px(x, 10, WD[5]);
  return done(img); }

function sackPile() { const w = 46, h = 28, img = new Img(w, h);
  sack(img, 11, 10, 20, 17, EA, 4, { fold: true }); sack(img, 33, 11, 22, 16, PL, 5, { fold: true }); sack(img, 21, 1, 20, 16, WD, 4, { fold: true });
  // ties at the necks and a dark seam where each sack sits on the next
  for (const [cx, y] of [[11, 14], [33, 15], [21, 5]]) for (let i = -3; i <= 3; i++) { img.px(cx + i, y, WD[1]); img.px(cx + i, y + 1, WD[2]); }
  for (let x = 12; x < 31; x++) if (img.a(x, 17) && img.a(x, 16)) img.px(x, 17, EA[1]);
  for (let x = 1; x < 45; x++) if (img.a(x, 26)) img.px(x, 26, EA[1]);
  return done(img); }

function woodBucket() { const w = 20, h = 20, img = new Img(w, h);
  for (let k = 0; k <= 14; k++) { const x = 3 + k, y = 3 - Math.round(Math.sin(k / 14 * Math.PI) * 3); img.px(x, y, I[k > 7 ? 4 : 3]); }
  for (let j = 0; j < 14; j++) { const hw = 7 - j * 0.1, x0 = Math.round(10 - hw), x1 = Math.round(10 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0); let t = 3 + cylTone(u); if ((x - x0) % 4 === 0 && x > x0) t -= 1; if (j === 0) t += 1; if (j === 13) t -= 1; img.px(x, 6 + j, idx(WD, t)); } }
  for (const hy of [9, 16]) for (let x = 3; x < 17; x++) if (img.a(x, hy)) { img.px(x, hy, I[x > 11 ? 5 : 3]); img.px(x, hy + 1, I[2]); }
  for (let x = 4; x < 16; x++) { img.px(x, 6, E.water[3]); img.px(x, 7, WD[5]); } for (let x = 5; x < 11; x++) img.px(x, 6, E.glass[3]);
  img.px(3, 4, I[4]); img.px(17, 4, I[4]);
  return done(img); }

function besom() { const w = 16, h = 38, img = new Img(w, h);
  for (let k = 0; k < 30; k++) { img.px(7 + Math.round(k * 0.12), 29 - k + 0, WD[3]); img.px(8 + Math.round(k * 0.12), 29 - k, WD[5]); img.px(9 + Math.round(k * 0.12), 29 - k, WD[2]); }
  // twig head: a fat tied bundle flaring to the foot, bound with a willow band
  for (let j = 0; j < 16; j++) { const hw = 2 + j * 0.45, x0 = Math.round(8 - hw), x1 = Math.round(8 + hw); for (let x = x0; x < x1; x++) { const st = (x + j * 2) % 4; img.px(x + 0, 22 + j, idx(WD, 3 + (st < 1 ? -1 : st < 3 ? 0 : 1) + (x > 9 ? 1 : 0) - (j > 13 ? 1 : 0))); } }
  for (let x = 4; x < 13; x++) { img.px(x, 27, BK[4]); img.px(x, 28, BK[2]); }
  for (let x = 2; x < 15; x += 2) img.px(x, 37, WD[2]);
  return done(img); }

function catSitting() { const w = 22, h = 24, img = new Img(w, h);
  // front-sitting ginger tabby: pear body, pale chest, round head, two pointed ears, striped brow, folded paws, tail curled round to the right
  for (let j = 0; j < 15; j++) { const hw = 3.5 + j * 0.42; for (let x = Math.round(10 - hw); x < Math.round(10 + hw); x++) { const dx = x - 10; img.px(x, 8 + j, WD[dx > hw - 3 ? 5 : dx < -hw + 2 ? 3 : 4]); } }
  for (let j = 1; j < 11; j++) for (let x = 8; x < 12; x++) if (!(j < 3 && (x === 8 || x === 11))) img.px(x, 9 + j, PL[j < 6 ? 6 : 5]);
  for (let y = 12; y < 22; y += 3) { img.px(4 + (y - 12) / 6, y, WD[2]); img.px(5 + (y - 12) / 6, y, WD[2]); img.px(15 - (y - 12) / 6, y, WD[2]); }
  for (let y = 1; y < 12; y++) for (let x = 3; x < 17; x++) { const u = (x + 0.5 - 10) / 6.5, v = (y + 0.5 - 6.5) / 5; if (u * u + v * v <= 1) img.px(x, y, WD[v < -0.4 ? 5 : u > 0.5 ? 5 : 4]); }
  img.poly([[4, 6], [4, 0], [9, 2]], WD[4]); img.poly([[17, 6], [16, 0], [11, 2]], WD[5]);
  img.px(5, 2, PL[4]); img.px(5, 3, PL[3]); img.px(15, 2, PL[4]); img.px(15, 3, PL[3]);
  for (const [x, y] of [[8, 3], [10, 2], [12, 3], [10, 3]]) img.px(x, y, WD[2]);
  for (const x of [7, 8]) { img.px(x, 6, DP[1]); img.px(x, 7, WD[2]); } for (const x of [12, 13]) { img.px(x, 6, DP[1]); img.px(x, 7, WD[2]); }
  img.px(10, 8, PL[4]); img.px(9, 9, DP[3]); img.px(10, 9, DP[3]); img.px(11, 9, DP[3]);
  for (const x of [7, 8, 9, 11, 12, 13]) { img.px(x, 22, PL[5]); img.px(x, 23, PL[3]); } img.px(10, 22, DP[3]);
  for (const [x, y] of [[16, 22], [17, 22], [18, 21], [19, 19], [19, 17], [18, 15], [17, 14], [16, 15]]) { img.px(x, y, WD[4]); img.px(x, y + 1, WD[3]); } img.px(16, 14, WD[2]); img.px(17, 13, WD[2]);
  return done(img); }

function flowerTrough() { const w = 42, h = 24, img = new Img(w, h);
  for (const [x, y, R, b] of [[5, 4, GL, 4], [10, 2, MB, 6], [15, 5, E.gold, 3], [20, 3, GL, 3], [25, 2, MB, 5], [30, 5, GL, 4], [35, 3, E.gold, 3], [38, 6, MB, 5]]) { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) img.px(x + dx, y + dy, R[b + (dx > 0 ? 1 : 0)]); img.px(x, y, R[Math.min(R.length - 1, b + 1)]); for (let yy = y + 2; yy < 9; yy++) img.px(x, yy, GR[3]); }
  for (let x = 3; x < 40; x++) { img.px(x, 8, GR[4]); img.px(x, 9, GR[3]); img.px(x, 7, x % 4 < 2 ? GR[3] : GR[4]); }
  slab(img, 1, 10, 40, 13, ST, 4); for (let x = 1; x < 41; x++) { img.px(x, 10, ST[6]); } for (let x = 3; x < 39; x++) img.px(x, 12, ST[2]);
  for (const x of [9, 20, 31]) for (let y = 13; y < 22; y++) img.px(x, y, ST[2]);
  for (let x = 2; x < 12; x++) if (img.a(x, 22)) img.px(x, 22, GR[2]);
  return done(img); }

function dryWall() { const w = 54, h = 30, img = new Img(w, h);
  // dry-stone: irregular stones in loose courses, capped with flat copers, moss on top
  let y = 29; const courses = [[7, 8], [6, 9], [7, 7]];
  courses.forEach(([hh, seed], c) => { let x = c % 2 ? -4 : 0; while (x < 54) { const ww = 8 + Math.floor(hash(x, c, seed) * 8), b = 3 + (hash(x, c, 4) > 0.7 ? 1 : 0) + (hash(x, c, 9) < 0.2 ? -1 : 0);
      for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const X = x + i; if (X < 0 || X >= 54) continue; let t = b; if (j === 0) t += 1; if (j === hh - 1 || i === 0) t -= 2; else if (i === ww - 1) t -= 1; if ((j === 1 || j === 2) && i > 1 && i < ww - 3 && hash(X, j, 3) > 0.9) t += 1; img.px(X, y - hh + 1 + j, idx(ST, t)); }
      x += ww; } y -= hh; });
  for (let x = 0; x < 54; x += 1) { const ch = 4; for (let j = 0; j < ch; j++) img.px(x, y - ch + 1 + j + 0 - 0, ST[j === 0 ? 7 : j === 1 ? 5 : j === 3 ? 2 : 4]); }
  for (const x of [11, 25, 40]) for (let j = 0; j < 4; j++) img.px(x, y - 3 + j, ST[1]);
  for (let x = 0; x < 54; x++) if (hash(x >> 1, 2, 6) > 0.4) { img.px(x, y - 4, GR[x % 3 ? 4 : 3]); if (hash(x, 4, 7) > 0.7) img.px(x, y - 5, GR[4]); }
  return done(img); }

function milkingStool() { const w = 36, h = 26, img = new Img(w, h);
  // three-legged stool with a rope coil beside it
  slab(img, 3, 7, 16, 4, WD, 4); for (const [x, dx] of [[5, -1], [17, 1]]) for (let k = 0; k < 14; k++) { img.px(x + Math.round(k * dx * 0.2), 11 + k, WD[k > 11 ? 2 : 3]); img.px(x + 1 + Math.round(k * dx * 0.2), 11 + k, WD[5]); }
  for (let k = 0; k < 13; k++) { img.px(11, 11 + k, WD[2]); img.px(12, 11 + k, WD[4]); }
  for (let x = 3; x < 19; x++) { img.px(x, 7, WD[5]); }
  for (let r = 0; r < 3; r++) { const y = 17 + r * 3; for (let j = 0; j < 3; j++) for (let x = 22 + (j === 0 || j === 2 ? 1 : 0); x < 35 - (j === 0 || j === 2 ? 1 : 0); x++) img.px(x, y + j - 0, WD[(r === 0 && j === 0) ? 5 : j === 2 ? 1 : ((x + j) % 4 < 2 ? 3 : 2)]); }
  for (let x = 30; x < 36; x++) { img.px(x, 14 + (x > 33 ? 1 : 0), WD[x % 2 ? 3 : 2]); } img.px(35, 15, WD[4]);
  for (let x = 2; x < 20; x++) img.px(x, 25, WD[1]);
  return done(img); }

export const ITEMS = [
  { k: 'barrel_pair', title: 'Two barrels, one chalked with a tally', at: 'floor', layer: 'front', paint: barrelPair },
  { k: 'rail_fence', title: 'Post-and-rail paddock fence section with chamfered post tops', at: 'floor', layer: 'front', paint: railFence },
  { k: 'turnip_crate', title: 'Low crate of purple-top turnips', at: 'floor', layer: 'front', paint: turnipCrate },
  { k: 'sack_pile', title: 'Three sacks heaped, tied at the neck', at: 'floor', layer: 'front', paint: sackPile },
  { k: 'wood_bucket', title: 'Stave bucket with an iron bail and a hoop pair, water to the brim', at: 'floor', layer: 'front', paint: woodBucket },
  { k: 'besom', title: 'Twig besom leaning, willow-bound head', at: 'floor', layer: 'front', paint: besom },
  { k: 'cat_sitting', title: 'Ginger tabby cat sitting upright, tail round its paws', at: 'floor', layer: 'front', paint: catSitting },
  { k: 'flower_trough', title: 'Low stone trough of cornflowers, white and ochre blooms', at: 'floor', layer: 'front', paint: flowerTrough },
  { k: 'dry_wall', title: 'Dry-stone wall section in loose courses with flat copers and moss', at: 'floor', layer: 'front', paint: dryWall },
  { k: 'milking_stool', title: 'Three-legged milking stool with a coil of rope', at: 'floor', layer: 'front', paint: milkingStool },
];
