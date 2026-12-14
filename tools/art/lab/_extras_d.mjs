// columns and pillars: see the roster in _extras_a.mjs
import { Img, Shape, render, BZ, VG, IR, ST, ER, DP, HL, GN, GG, IC, GL, MB, hash, idx, block, done, Item, rivet, P, mk, crack, blit } from './_extras_kit.mjs';

// copper-clad pillar: riveted plates butt-jointed round a cylinder, green weeping down from every seam
function colCopper() {
  const seams = [34, 58, 82, 106];
  return mk(28, 122, (s) => { s.rect(5, 12, 18, 98, 1); s.rect(2, 4, 24, 8, 2); s.rect(0, 0, 28, 4, 3); s.rect(2, 110, 24, 6, 2); s.rect(0, 116, 28, 6, 3); },
    { 1: P(BZ, 3, 'cyl'), 2: P(BZ, 4, 'box', { hi: 1 }), 3: P(BZ, 4, 'box', { hi: 2 }) },
    (img) => { for (const y of seams) { for (let x = 5; x < 23; x++) { img.px(x, y, BZ[1]); img.px(x, y + 1, x > 14 ? BZ[5] : BZ[3]); }
        for (let x = 6; x < 23; x += 3) { img.px(x, y - 3, BZ[x > 14 ? 6 : 5]); img.px(x + 1, y - 3, BZ[2]); img.px(x, y + 3, BZ[x > 14 ? 6 : 5]); img.px(x + 1, y + 3, BZ[2]); } }
      for (const [x, y0, len] of [[7, 35, 12], [12, 35, 8], [18, 35, 15], [9, 59, 10], [15, 59, 16], [20, 59, 7], [6, 83, 9], [13, 83, 13], [17, 83, 7], [10, 107, 3], [19, 107, 3]]) for (let j = 0; j < len; j++) { img.px(x, y0 + 2 + j, j < len - 2 ? VG[1] : VG[0]); img.px(x + 1, y0 + 2 + j, j < len - 3 ? VG[2] : VG[1]); }
      for (let x = 3; x < 25; x += 4) { img.px(x, 1, BZ[6]); img.px(x, 118, BZ[6]); } img.hline(2, 25, 11, BZ[1]); img.hline(2, 25, 110, BZ[1]); }); }
// brick pier: sooted courses, an iron collar riveted round the middle, a stone plinth and cap
function pierCollar() {
  const img = new Img(34, 118);
  block(img, 0, 106, 34, 12, ST, 3, { hi: 1 }); block(img, 2, 100, 30, 6, ST, 4, { hi: 1 }); block(img, 2, 10, 30, 3, ST, 4, { hi: 2 }); block(img, 0, 0, 34, 10, ST, 3, { hi: 2 });
  for (let c = 0, y = 13; y < 100; c++, y += 7) { const off = c & 1 ? 4 : 0; for (let x = 3; x < 31; x++) for (let j = 0; j < 7 && y + j < 100; j++) { const col = (x - 3 + off) % 8, k = Math.floor((x - 3 + off) / 8); let t = 3 + (j === 0 ? 1 : 0) + (col === 7 ? 1 : 0) - (col === 0 ? 1 : 0) - (j === 6 ? 1 : 0) + (hash(k, c, 3) > 0.65 ? 1 : 0) - (y < 45 ? 1 : 0) - (x < 8 ? 1 : 0) + (x > 26 ? 1 : 0); if (j === 6 || col === 0) t = 1 + (j === 6 && col !== 0 ? 0 : 0); img.px(x, y + j, idx(HL, Math.max(0, t))); } }
  for (const y of [34, 80]) { block(img, 1, y, 32, 9, IR, 3, { hi: 2 }); for (let x = 3; x < 31; x += 4) { img.px(x, y + 3, IR[5]); img.px(x + 1, y + 3, IR[1]); img.px(x, y + 6, IR[5]); img.px(x + 1, y + 6, IR[1]); } for (let x = 1; x < 33; x++) img.px(x, y + 9, ER[0]); }
  for (let j = 0; j < 9; j++) img.px(17, 34 + j, IR[1]);   // the strap joint
  for (let y = 40; y < 78; y++) if (y % 9 < 6) img.px(12 + (y > 58 ? 1 : 0), y, ER[0]);   // soot run
  for (let x = 3; x < 31; x += 5) img.px(x, 103, ST[2]); return done(img); }
// a bundle of three glass tubes in a bronze frame, each charged to a different level with a different liquor
function colGlassTubes() {
  const img = new Img(34, 124);
  block(img, 0, 112, 34, 12, BZ, 3, { hi: 2 }); block(img, 2, 106, 30, 6, BZ, 4, { hi: 1 }); block(img, 2, 12, 30, 4, BZ, 4, { hi: 1 }); block(img, 0, 0, 34, 12, BZ, 3, { hi: 2 });
  const tubes = [[4, GN, 2, 36], [14, IC, 3, 62], [24, GG, 0, 24]];
  for (const [x0, R, b, lvl] of tubes) { for (let y = 16; y < 106; y++) for (let i = 0; i < 8; i++) { const wet = y > lvl + 16 && y < 106; let c;
      if (i === 0) c = IC[1]; else if (i === 7) c = IC[3]; else if (wet) c = R[Math.max(0, Math.min(R.length - 1, b + (i > 4 ? 1 : i < 3 ? -1 : 0) + (i === 5 && y % 11 < 6 ? 1 : 0) - (y > 96 ? 1 : 0)))]; else c = i === 1 ? IC[2] : i > 5 ? IC[1] : DP[1];
      if (i === 6 && !wet && y % 13 < 5) c = IC[4]; img.px(x0 + i, y, c); }
    for (let i = 1; i < 7; i++) { img.px(x0 + i, lvl + 16, R[Math.min(R.length - 1, b + 2)]); } img.px(x0 + 6, lvl + 15, IC[5]);
    for (const [bx, by] of [[x0 + 3, lvl + 40], [x0 + 4, lvl + 31], [x0 + 3, lvl + 22]]) { img.px(bx, by, IC[5]); img.px(bx + 1, by, IC[4]); }
    for (let i = 0; i < 8; i++) { img.px(x0 + i, 106, BZ[2]); } }
  for (const y of [50, 82]) { block(img, 2, y, 30, 3, BZ, 4, { hi: 1 }); for (const x of [4, 14, 24]) { img.px(x + 3, y + 1, BZ[6]); } }
  for (const x of [8, 20, 31]) for (let y = 16; y < 106; y++) if (y % 2 === 0 && (x === 31)) img.px(x, y, BZ[3]);
  for (let x = 3; x < 31; x += 5) { img.px(x, 2, BZ[6]); img.px(x, 114, BZ[6]); } img.hline(2, 31, 11, BZ[1]);
  return done(img); }
// obsidian stump: a snapped column of black glass in flat facets, green light only inside its cracks
function stumpObsidian() {
  const img = new Img(36, 100), fac = [[2, 9, DP[2]], [9, 14, DP[1]], [14, 22, DP[3]], [22, 29, IR[2]], [29, 34, IR[3]]];
  const top = (x) => 14 + [3, 8, 0, 6, 10, 2, 7, 4][Math.floor(x / 4) % 8] + (x % 4 < 2 ? 0 : 1);
  for (let x = 2; x < 34; x++) { const t = top(x), flare = Math.max(0, x < 7 ? 7 - x : x > 29 ? x - 29 : 0), bot = 99; if (x < 2 + 0) continue;
    const f = fac.find(([a, b]) => x >= a && x < b) || fac[4];
    for (let y = t; y <= bot; y++) { let c = f[2]; if (y === t) c = IR[5]; else if (y < t + 2) c = IR[4]; else if (hash(x, y >> 3, 2) > 0.9 && y > 30) c = IR[1]; img.px(x, y, c); } }
  block(img, 0, 90, 36, 10, DP, 2, { hi: 1 }); for (let x = 2; x < 34; x += 6) img.vline(x, 91, 98, DP[0]);
  for (const x of [9, 14, 22, 29]) for (let y = top(x) + 2; y < 86; y++) img.px(x, y, DP[0]);
  const f1 = crack(img, 12, 30, 17, 78, 5, VG[1], { seg: 5, wob: 2 }), f2 = crack(img, 25, 40, 22, 66, 8, VG[1], { seg: 5, wob: 1.5 }); crack(img, f1[3][0], f1[3][1], 8, 70, 11, VG[0], { seg: 4, wob: 1.5 });
  for (const [x, y] of [f1[1], f1[4], f2[1]]) { img.px(Math.round(x), Math.round(y), VG[2]); }
  return done(img); }
// a bundle of pipes: bronze, iron, copper gone green and a thin one with a valve wheel, tied by three clamps
function postPipes() {
  const img = new Img(28, 116);
  const pipes = [[1, 7, BZ, 4, 'bz'], [8, 5, IR, 3, 'ir'], [13, 8, BZ, 3, 'cu'], [21, 5, IR, 4, 'ir']];
  block(img, 0, 106, 28, 10, IR, 3, { hi: 2 }); block(img, 0, 0, 28, 8, IR, 3, { hi: 2 });
  for (const [x0, w, R, b, n] of pipes) for (let y = 8; y < 106; y++) for (let i = 0; i < w; i++) { let t = b + (i < 1 ? -1 : i >= w - 2 ? 1 : i < 2 && w > 5 ? 0 : 0) + (i === w - 1 ? 1 : 0) - (i === 0 ? 0 : 0); const u = (i + 0.5) / w; t = b + (u > 0.65 ? 1 : u < 0.25 ? -1 : 0); img.px(x0 + i, y, idx(R, t)); }
  for (let y = 56; y < 100; y++) for (let i = 0; i < 8; i++) if (hash(i, y >> 2, 6) > 0.55 && y > 70 + hash(i, 3) * 8) img.px(13 + i, y, i > 4 ? VG[2] : VG[1]);   // green on the copper
  for (const x of [7, 12, 20]) img.vline(x + 1, 8, 105, DP[0]);
  for (const y of [22, 58, 94]) { block(img, 0, y, 28, 4, BZ, 4, { hi: 2 }); for (const x of [3, 12, 24]) { img.px(x, y + 1, BZ[6]); img.px(x + 1, y + 1, BZ[2]); } }
  for (let y = 36; y < 54; y++) { img.px(9, y, IR[1]); }
  img.vline(10, 40, 46, IR[4]); img.hline(7, 13, 43, IR[3]); for (let a = 0; a < 6.3; a += 0.4) img.px(Math.round(10 + Math.cos(a) * 3.2), Math.round(43 + Math.sin(a) * 3.2), BZ[a > 3.4 && a < 5 ? 6 : 4]);
  for (const x of [4, 10, 16, 23]) { img.px(x, 109, IR[5]); img.px(x + 1, 109, IR[1]); img.px(x, 3, IR[5]); img.px(x + 1, 3, IR[1]); }
  return done(img); }
// the alembic pillar: a copper belly on a brick furnace plinth, a riveted neck as the shaft, a domed head under the vault, a swan neck into a glass receiver
function pillarAlembic() {
  const img = new Img(46, 130), sh = new Shape(46, 130);
  sh.turn(18, [[70, 6], [80, 7], [86, 12], [96, 16], [106, 17], [112, 14]], 1);
  sh.turn(18, [[30, 7], [40, 7], [44, 6], [70, 6]], 2);
  sh.turn(18, [[2, 4], [6, 9], [14, 12], [22, 13], [28, 10], [31, 7]], 3);
  sh.rect(2, 0, 32, 3, 4);
  render(img, sh, { 1: P(BZ, 3, 'cylH', { side: 0 }), 2: P(BZ, 3, 'cyl'), 3: P(BZ, 3, 'cylH', { side: 0 }), 4: P(BZ, 4, 'box', { hi: 2 }) });
  for (let y = 112; y < 130; y++) for (let x = 0; x < 46; x++) { const c = (y - 112) / 18, hw = 19 + c * 2; if (Math.abs(x + 0.5 - 18) < hw) { const row = Math.floor((y - 112) / 6), col = (x + (row & 1 ? 5 : 0)) % 10; let t = 3 + (col === 0 || (y - 112) % 6 === 0 ? -2 : 0) + (x > 30 ? 1 : 0) - (x < 4 ? 1 : 0); if (y === 112) t = 5; img.px(x, y, idx(HL, Math.max(0, t))); } }
  for (let y = 0; y < 130; y++) for (let x = 0; x < 46; x++) if (img.get(x, y) === 0 && false) img.px(x, y, 0);
  for (const y of [44, 56]) { for (let x = 12; x < 25; x++) { img.px(x, y, BZ[x > 19 ? 6 : 4]); img.px(x, y + 1, BZ[2]); } for (const x of [14, 22]) { img.px(x, y - 4 + 2, BZ[6]); } }
  for (let x = 11; x < 26; x++) img.px(x, 30, BZ[x > 19 ? 6 : 4]);
  // the swan neck from the head: out right, over, and down into the receiver
  for (let k = 0; k < 14; k++) { const a = k / 13 * 1.6, x = 28 + Math.round(Math.sin(a) * 12), y = 9 + Math.round((1 - Math.cos(a)) * 6); img.px(x, y, BZ[5]); img.px(x, y + 1, BZ[4]); img.px(x, y + 2, BZ[2]); }
  for (let y = 16; y < 98; y++) { img.px(39, y, BZ[6]); img.px(40, y, BZ[4]); img.px(41, y, BZ[2]); }
  for (const y of [40, 70]) for (let x = 38; x < 43; x++) img.px(x, y, BZ[x === 38 ? 4 : 6]);
  for (const [x, y] of [[26, 8], [26, 5]]) img.px(x, y, BZ[4]);
  for (let y = 98; y < 112; y++) for (let x = 35; x < 45; x++) { const e = x === 35 ? IC[3] : x === 44 ? IC[1] : y < 100 ? IC[3] : null; img.px(x, y, e || (y > 104 ? GN[x > 40 ? 3 : 2] : DP[1])); }
  img.hline(35, 44, 112, BZ[3]); img.hline(36, 43, 104, GN[4]); img.px(40, 99, IC[5]);
  for (let x = 12; x < 24; x += 3) { img.px(x, 98, BZ[6]); }
  return done(img); }
export const ITEMS_D = [
  Item('col_copper', 'copper-clad pillar of riveted plates with green weeping from the seams', 'floor', colCopper), Item('pier_collar', 'sooted brick pier with riveted iron collars', 'floor', pierCollar),
  Item('col_glass_tubes', 'column of three glass tubes charged with different liquors in a bronze frame', 'floor', colGlassTubes), Item('stump_obsidian', 'snapped obsidian column with green fissures', 'floor', stumpObsidian),
  Item('post_pipes', 'post of four bundled pipes with clamps and a valve wheel', 'floor', postPipes), Item('pillar_alembic', 'alembic-shaped pillar: copper belly, neck shaft and domed head, swan neck into a receiver', 'floor', pillarAlembic),
];
