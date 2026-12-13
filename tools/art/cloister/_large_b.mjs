// Cloister large pieces, part B: the wisteria pergola with its bench, the well with a bronze windlass, a bay of the arcade.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, Ea, DP, done, bx, cy, cH, ba, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, chainV, chainS, cord, mblock, fluted, capital, ringArch, falls, pool, block, planks, postV, beamH } from './_large_kit.mjs';
const GV = E.glassV;

// a pergola: four oak posts on stone feet carry a beam and rafters, wisteria thick over the top and in racemes below, a marble bench beneath
function pergolaBench() {
  const W = 192, H = 150, img = new Img(W, H);
  // posts (two pairs seen as two, the rear pair slightly darker), feet, beam, rafters ends
  for (const x of [6, 172]) { mblock(img, x - 3, 136, 20, 14, 4, { veins: false, moss: 0.5 }); postV(img, x, 24, 14, 112, Wd, 3, { grain: (i, j) => (hash(i, j >> 3, 2) > 0.8 ? -1 : 0) }); for (const y of [30, 70, 112]) img.hline(x, x + 13, y, Wd[1]); }
  postV(img, 92, 28, 10, 108, Wd, 2); mblock(img, 88, 138, 18, 12, 4, { veins: false });
  block(img, 0, 16, 192, 10, Wd, 4, { hi: 1 }); for (let x = 4; x < 188; x += 5) img.px(x, 18, Wd[5]); img.hline(0, 191, 25, Wd[1]);
  for (let x = 8; x < 186; x += 20) { block(img, x, 8, 8, 8, Wd, 3, { hi: 1 }); img.px(x + 3, 12, Wd[1]); }
  for (let x = 0; x < 192; x += 4) { img.hline(x, x + 2, 6, Wd[3]); img.hline(x, x + 2, 7, Wd[2]); }
  // the vine: a twisted trunk up the left post, a mass of leaves on the top, drooping racemes
  for (let y = 26; y < 136; y++) { const x = Math.round(10 + Math.sin(y * 0.16) * 6); img.px(x, y, E.bark[3]); img.px(x + 1, y, E.bark[4]); img.px(x - 1, y, E.bark[2]); }
  for (let y = 0; y < 24; y++) for (let x = 0; x < 192; x++) { const top = 3 + Math.round(Math.sin(x * 0.11) * 3 + Math.sin(x * 0.31) * 1.5); if (y < top) continue; const c = hash(x >> 1, y >> 1, 4), l = (x % 40 > 20 ? 0.2 : 0) + hash(x >> 3, y >> 2, 9) * 0.3; if (c < 0.12 + (y > 18 ? 0.35 : 0)) continue; img.px(x, y, c > 0.84 ? GR[5] : c > 0.5 ? GR[4] : GR[3 - (c < 0.2 ? 1 : 0)]); }
  for (let k = 0; k < 24; k++) { const cx = 6 + Math.round(k * 7.7 + hash(k, 2) * 4), len = 28 + Math.round(hash(k, 5) * 52); if (cx > 183 && cx < 190) continue;
    for (let j = 0; j < len; j++) { const v = j / len, hw = Math.max(0.7, 4 * Math.sin(Math.min(1, v * 3) * 1.4) * (1 - v * 0.8)), off = Math.round(Math.sin(j * 0.14 + k) * 1.4);
      for (let i = Math.round(-hw); i < Math.round(hw + 0.3); i++) { const x = cx + off + i, c = hash(x >> 1, j >> 1, k), u = (i + hw) / (2 * hw); img.px(x, 22 + j, idx(GV, Math.max(1, Math.min(5, 3 + (u > 0.6 ? 1 : u < 0.25 ? -1 : 0) + (c > 0.8 ? 1 : c < 0.18 ? -1 : 0) - (v > 0.8 ? 1 : 0))))); } }
    lf(img, cx - 3, 22, 4, GR); lf(img, cx + 2, 23, 3, GR); }
  // the bench: a marble seat on scrolled ends, a low turned back
  for (const x of [48, 128]) mblock(img, x, 118, 16, 32, 5, { seed: x, moss: 0.4 });
  mblock(img, 44, 112, 104, 8, 6, { veins: false }); img.hline(44, 147, 112, M[7]); veins(img, 44, 112, 104, 8, 3, 2);
  mblock(img, 52, 80, 88, 5, 6, { veins: false }); for (let x = 56; x < 138; x += 7) { fluted(img, x, 85, 4, 27, 5); } mblock(img, 52, 112, 88, 0, 5, { veins: false });
  mblock(img, 48, 76, 6, 40, 5, { veins: false }); mblock(img, 138, 76, 6, 40, 5, { veins: false });
  // a few fallen blossoms and a lantern jar? just petals on the seat
  for (const x of [70, 90, 110]) { img.px(x, 111, GV[4]); img.px(x + 1, 111, GV[3]); img.px(x + 2, 110, GV[4]); }
  moss(img, 44, 118, 104, 32, 4, 0.5);
  return { img: done(img) };
}

// a well with a bronze windlass: a stone curb, two stout oak posts carrying a bronze drum on iron bearings, a crank, a rope and a bucket, a small shingled roof with a bell
function windlassWell() {
  const W = 144, H = 168, img = new Img(W, H);
  mblock(img, 14, 120, 116, 8, 6, { veins: false }); img.hline(14, 129, 120, M[7]); mblock(img, 18, 128, 108, 40, 5, { seed: 8, course: 9, jw: 30, moss: 0.35 });
  mblock(img, 10, 160, 124, 8, 5, { veins: false });
  // oak posts rising from the curb to a ridge, braced; iron straps
  for (const x of [26, 108]) { postV(img, x, 52, 10, 70, Wd, 3, { grain: (i, j) => (hash(i, j >> 3, 3) > 0.8 ? -1 : 0) }); mblock(img, x - 4, 114, 18, 8, 4, { veins: false }); for (const y of [62, 100]) { img.hline(x, x + 9, y, I[4]); img.hline(x, x + 9, y + 1, I[1]); img.px(x + 2, y, I[5]); img.px(x + 7, y, I[5]); } }
  rod(img, 36, 74, 56, 56, Wd, 3, 3); rod(img, 108, 74, 88, 56, Wd, 3, 3);
  block(img, 22, 46, 100, 8, Wd, 4, { hi: 1 });
  // the roof: a gable with shingle courses seen end-on, a ridge, a bell hung under the apex
  for (let y = 0; y < 46; y++) { const hw = 4 + y * 1.6; for (let x = Math.round(72 - hw); x < Math.round(72 + hw); x++) { const row = Math.floor(y / 5), cx = (x + (row % 2) * 4) % 8; let t = 3 + (x > 72 ? 1 : 0) + (cx === 0 ? -1 : cx === 7 ? 1 : 0); if (y % 5 === 4) t -= 1; if (y === 0 || x === Math.round(72 + hw) - 1) t += 1; img.px(x, y, idx(E.wood, Math.min(5, Math.max(1, t)))); } }
  for (let y = 0; y < 46; y += 1) { const hw = 4 + y * 1.6; img.px(Math.round(72 - hw), y, Wd[1]); }
  img.hline(60, 84, 0, Wd[5]);
  for (let j = 0; j < 8; j++) { const hw = j < 3 ? 2 + j * 0.8 : 4 + (j - 3) * 0.6; for (let i = Math.round(-hw); i < Math.round(hw); i++) img.px(72 + i, 28 + j, BZ[Math.max(1, 4 + (i > 0 ? 1 : i < -2 ? -1 : 0))]); }
  img.px(72, 36, BZ[3]); img.px(72, 37, BZ[5]); img.vline(72, 24, 28, E.iron[3]);
  // the windlass: a bronze drum between the posts on an axle, flanges, rope wound on it, a crank at the right
  const dx0 = 38, dx1 = 106; for (let j = 0; j < 18; j++) { const v = (j + 0.5) / 18, t = v < 0.2 ? 7 : v < 0.45 ? 6 : v < 0.65 ? 5 : v < 0.85 ? 4 : 3; for (let x = dx0; x < dx1; x++) img.px(x, 62 + j, BZ[Math.min(6, t - 1)]); }
  for (let x = dx0 + 4; x < dx1 - 4; x += 3) { for (let j = 0; j < 18; j++) img.px(x, 62 + j, Z.gambeson[j < 5 ? 4 : j < 12 ? 3 : 2]); img.px(x + 1, 66, Z.gambeson[1]); }
  for (const x of [dx0, dx1 - 3]) { block(img, x, 58, 3, 26, BZ, 4, { hi: 1 }); }
  img.hline(26, 37, 70, E.iron[3]); img.hline(26, 37, 71, E.iron[5]); img.hline(106, 124, 70, E.iron[3]); img.hline(106, 124, 71, E.iron[5]);
  ringF(img, 118, 70, 4, BZ, 5, 2); for (let k = 0; k < 4; k++) { img.px(124 + k, 71 + k * 2, BZ[5]); img.px(125 + k, 71 + k * 2, BZ[3]); } img.vline(129, 78, 90, BZ[5]); img.vline(130, 78, 90, BZ[3]); block(img, 127, 90, 6, 4, Wd, 4);
  // verdigris at the bearings and the rope falling to the bucket above the curb
  for (const [x, y] of [[40, 70], [41, 74], [101, 72], [103, 66]]) { img.px(x, y, VG[2]); img.px(x + 1, y, VG[1]); }
  cord(img, 66, 80, 66, 104, Z.gambeson, 3); cord(img, 67, 80, 67, 104, Z.gambeson, 2);
  for (let y = 104; y < 118; y++) for (let x = 56; x < 78; x++) { const hw = 11 - (y - 104) * 0.2; if (Math.abs(x - 67) > hw) continue; img.px(x, y, Wd[Math.max(1, 3 + (x > 70 ? 1 : x < 60 ? -1 : 0) - (y > 116 ? 1 : 0))]); }
  hoop(img, 107, 56, 78, I, 3, 1); hoop(img, 114, 57, 77, I, 3, 1); img.hline(58, 76, 104, Wd[5]); for (let x = 62; x < 74; x++) img.px(x, 105, WT[3]); img.px(67, 103, I[5]); img.px(66, 102, I[4]); img.px(68, 102, I[4]);
  veins(img, 18, 128, 108, 32, 3, 3);
  return { img: done(img) };
}

// a bay of the arcade: stone piers and coupled columns carry two round arches; a parapet below, a cornice and an oculus above, the garden dark between
function arcadeBay() {
  const W = 200, H = 168, img = new Img(W, H);
  // garden seen through the openings
  for (let y = 40; y < 128; y++) for (let x = 20; x < 180; x++) { const v = (y - 40) / 88, h = hash(x >> 2, y >> 2, 6); img.px(x, y, v < 0.5 ? E.sky[Math.round(2 + v * 3)] : v < 0.7 ? E.deep[2] : (h > 0.7 ? LV[3] : h > 0.3 ? LV[2] : LV[1])); }
  for (let x = 24; x < 176; x += 17) { const h = 14 + Math.round(hash(x, 3) * 14); for (let y = 128 - h; y < 128; y++) for (let i = -4; i < 4; i++) { if (Math.abs(i) > 4 - (128 - y) * 0.1 + (y < 128 - h + 5 ? -3 : 0)) continue; img.px(x + i, y, LV[2 + (i > 0 ? 1 : 0)]); } }
  // parapet
  mblock(img, 0, 126, 200, 6, 6, { veins: false }); img.hline(0, 199, 126, M[7]); mblock(img, 4, 132, 192, 36, 5, { seed: 9, course: 9, jw: 34, moss: 0.35 });
  for (let x = 12; x < 190; x += 24) { img.vline(x, 136, 162, M[2]); img.vline(x + 1, 136, 162, M[6]); }
  // piers
  for (const x of [0, 182]) { mblock(img, x, 40, 18, 90, 5, { seed: x, course: 10, jw: 18 }); }
  // the central coupled columns, with bases and carved capitals
  for (const x of [91, 102]) { fluted(img, x, 62, 7, 62, 5); mblock(img, x - 2, 122, 11, 6, 5, { veins: false }); capital(img, x + 3, 54, 12, 5); }
  mblock(img, 88, 50, 24, 5, 6, { veins: false }); for (let x = 90; x < 110; x += 4) { img.px(x, 58, M[1]); }
  // arches: two round heads springing from the piers and the central abacus
  for (const [cx, r] of [[59, 40], [141, 40]]) { ringArch(img, cx, 62, r, 7, 5); ringArch(img, cx, 62, r - 7, 2, 4); }
  for (let k = 0; k < 9; k++) { const a = Math.PI * (1 + k / 8), x = Math.round(59 + Math.cos(a) * 36), y = Math.round(62 + Math.sin(a) * 36); img.px(x, y, M[2]); const x2 = Math.round(141 + Math.cos(a) * 36); img.px(x2, y, M[2]); }
  // the spandrel wall above with an oculus and trefoil, the cornice, ivy spilling from the top
  mblock(img, 0, 10, 200, 8, 6, { veins: false }); img.hline(0, 199, 10, M[7]); mblock(img, 0, 18, 200, 4, 4, { veins: false });
  mblock(img, 0, 22, 200, 18, 5, { seed: 2, course: 9, jw: 30, moss: 0.3 });
  for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const d = i * i + j * j; if (d < 81) img.px(100 + i, 31 + j, d > 56 ? M[i - j > 3 ? 6 : 3] : M[1]); }
  for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j < 5) img.px(100 + dx + i, 31 + dy + j, DP[1]);
  veins(img, 0, 22, 200, 18, 7, 3);
  for (let x = 0; x < 200; x += 3) { const len = 6 + Math.round(hash(x >> 1, 4) * 16) * (hash(x >> 3, 2) > 0.45 ? 1 : 0); for (let j = 0; j < len; j++) img.px(x + (j % 2), 18 + j, hash(x, j, 3) > 0.7 ? GR[5] : hash(x, j) > 0.4 ? GR[4] : GR[3]); }
  for (let x = 0; x < 200; x += 2) { img.px(x, 8 + (x % 5 === 0 ? 1 : 0), GR[4]); }
  return { img: done(img) };
}
export const ITEMS = [
  { k: 'pergola_bench', title: 'Oak pergola under wisteria with a marble bench', at: 'floor', layer: 'back', paint: pergolaBench },
  { k: 'windlass_well', title: 'Stone well with a bronze windlass under a shingled roof and bell', at: 'floor', layer: 'back', paint: windlassWell },
  { k: 'arcade_bay', title: 'Bay of the arcade: coupled columns, two round arches, parapet and oculus', at: 'floor', layer: 'back', paint: arcadeBay },
];
