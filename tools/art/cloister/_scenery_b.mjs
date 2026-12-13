// Cloister scenery, part B: potted trees, stone animals, tools and small furniture on the floor.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, G, W, BR, Ea, DP, done, bx, cy, cH, ba, block, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, pot, planks, postV, beamH } from './_scenery_kit.mjs';
const TC = E.hall;

// a clipped cypress in a tub: a dark flame-shaped column of overlapping foliage, bound at the root in a staved tub
function cypressTub() {
  const img = new Img(30, 88);
  for (let y = 2; y < 70; y++) { const v = (y - 2) / 68, hw = 2 + 9 * Math.pow(Math.sin(Math.min(1, v * 1.15) * Math.PI * 0.5), 0.85) * (v < 0.1 ? v * 10 : 1) * (1 - Math.max(0, v - 0.85) * 3);
    for (let x = Math.round(15 - hw); x < Math.round(15 + hw); x++) { const u = (x - (15 - hw)) / (2 * hw), c = hash(x >> 1, (y + (x >> 1) % 2) >> 1, 7); let t = 2 + (u > 0.6 ? 1 : 0); if (c > 0.74) t += 1; else if (c < 0.22) t -= 1; if (u > 0.8 && c > 0.5) t = 4; img.px(x, y, t <= 2 ? LV[t + 1] : GR[Math.min(4, t - 1)]); } }
  for (let y = 8; y < 68; y += 6) for (let x = 8; x < 23; x++) if (img.a(x, y) && hash(x, y, 2) > 0.5) img.px(x, y, LV[2]);       // dark gaps between the tiers
  const tub = new Shape(30, 88); tub.poly([[4, 68], [26, 68], [24, 87], [6, 87]], 1); render(img, tub, { 1: cy(Wd, 3, { tone: (x) => (x % 5 === 0 ? -1 : 0) }) });
  img.hline(4, 25, 68, Wd[5]); hoop(img, 72, 5, 25, I, 3, 2); hoop(img, 82, 6, 24, I, 3, 2); for (let x = 5; x < 25; x += 2) img.px(x, 69, Ea[x % 4 ? 3 : 2]);
  return done(img);
}

// a lemon tree in a Versailles tub: a square planter with corner finials, a bare stem, a round crown with fruit
function lemonTub() {
  const img = new Img(40, 70), sh = new Shape(40, 70);
  sh.rect(6, 48, 28, 20, 1); sh.rect(4, 46, 32, 3, 2); sh.rect(5, 67, 5, 3, 3); sh.rect(30, 67, 5, 3, 3); sh.rect(3, 42, 3, 7, 3); sh.rect(34, 42, 3, 7, 3); sh.rect(18, 22, 4, 24, 4);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(Wd, 4), 3: bx(Wd, 4), 4: cy(E.bark, 3) });
  // panel frames on the tub, finial balls
  img.rect(9, 52, 22, 12, Wd[3]); for (let y = 52; y < 64; y++) { img.px(9, y, Wd[2]); img.px(30, y, Wd[4]); } img.hline(9, 30, 52, Wd[5]); img.hline(9, 30, 63, Wd[1]);
  sph(img, 4, 40, 2); sph(img, 35, 40, 2);
  for (let x = 6; x < 34; x++) img.px(x, 47, Ea[x % 3 ? 3 : 4]);
  // a crown: a round of leaf clusters, lit upper right, with lemons
  for (let y = 0; y < 27; y++) for (let x = 5; x < 35; x++) { const dx = (x - 20) / 15, dy = (y - 13) / 13.5; if (dx * dx + dy * dy > 1) continue; const c = hash(x >> 1, y >> 1, 3), l = dx - dy; let t = 3 + (l > 0.7 ? 1 : l < -0.5 ? -1 : 0) + (c > 0.8 ? 1 : c < 0.2 ? -1 : 0); img.px(x, y, t < 2 ? LV[3] : GR[Math.min(5, t)]); }
  for (const [x, y] of [[10, 14], [17, 20], [26, 8], [29, 17], [22, 15], [13, 6]]) { img.px(x, y, E.gold[3]); img.px(x + 1, y, E.gold[4]); img.px(x, y + 1, E.gold[2]); img.px(x + 1, y + 1, E.gold[3]); }
  return done(img);
}
function sph(img, cx, cy, r) { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + 1) img.px(cx + x, cy + y, Wd[x - y > 1 ? 5 : x - y < -1 ? 2 : 4]); }

// a zinc watering can with a long spout and a rose, beside a gravel-stained flagstone
function wateringCan() {
  const img = new Img(40, 26), sh = new Shape(40, 26);
  sh.poly([[6, 8], [24, 8], [25, 25], [5, 25]], 1); sh.rect(6, 6, 18, 2, 2);
  sh.line(23, 22, 36, 8, 3, 2); sh.poly([[34, 4], [40, 6], [39, 12], [34, 10]], 4);
  sh.curve([[7, 8], [1, 6], [0, 16], [5, 22]], 5, 2, 16); sh.curve([[10, 7], [14, 0], [21, 1], [23, 7]], 5, 2, 16);
  render(img, sh, { 1: cy(E.iron, 4), 2: bx(E.iron, 4), 3: cH(E.iron, 4), 4: bx(E.iron, 5), 5: cy(E.iron, 4) });
  for (let x = 7; x < 24; x++) { img.px(x, 8, E.iron[5]); } hoop(img, 12, 5, 25, E.iron, 3, 1); hoop(img, 20, 5, 25, E.iron, 3, 1);
  for (let k = 0; k < 4; k++) img.px(36 + (k % 2) * 2, 7 + (k >> 1) * 2, DP[0]);
  for (let y = 9; y < 24; y += 5) img.px(20, y, E.iron[2]);
  return done(img);
}

// a hound asleep: a marble greyhound curled on a slab, head on its forepaws, one folded ear
function sleepingHound() {
  const img = new Img(52, 30), sh = new Shape(52, 30);
  sh.rect(2, 24, 48, 6, 1);
  sh.ell(26, 16, 17, 7, 2); sh.ell(39, 17, 8, 7, 3); sh.ell(8, 17, 6.5, 4.2, 3); sh.poly([[3, 14], [10, 12], [11, 20], [4, 20]], 4); sh.rect(8, 20, 12, 4, 5); sh.rect(36, 21, 10, 3, 5);
  sh.poly([[3, 20], [0, 22], [4, 24], [10, 22]], 5); sh.curve([[43, 18], [49, 14], [50, 19]], 6, 2, 12);
  render(img, sh, { 1: bx(M, 4), 2: ba(M, 5), 3: ba(M, 5), 4: cy(M, 4), 5: bx(M, 4), 6: cy(M, 5) });
  img.px(6, 15, M[1]); img.px(7, 15, M[1]); img.px(2, 18, M[1]); img.vline(37, 12, 22, M[3]); img.vline(38, 12, 22, M[6]); img.hline(3, 4, 17, M[2]); for (let x = 16; x < 36; x += 4) { img.px(x, 13, M[6]); img.px(x + 1, 13, M[7]); img.hline(x, x + 2, 14, M[3]); }
  img.vline(14, 11, 12, M[3]); img.hline(8, 11, 24, M[2]);
  veins(img, 2, 24, 48, 6, 4, 2); moss(img, 2, 22, 48, 8, 3, 0.9);
  return done(img);
}

// a pruning ladder: a tall tapering ladder of two rails and eight rungs, a hook at the top, iron-shod feet
function pruningLadder() {
  const img = new Img(26, 70);
  for (let k = 0; k < 8; k++) { const y = 10 + k * 7, l = 4 + (y - 4) / 60 * 3, r = 20 - (y - 4) / 60 * 3; img.hline(Math.round(l), Math.round(r), y, Wd[5]); img.hline(Math.round(l), Math.round(r), y + 1, Wd[3]); img.hline(Math.round(l), Math.round(r), y + 2, Wd[2]); }
  rod(img, 6, 69, 8, 2, Wd, 4, 3); rod(img, 20, 69, 17, 2, Wd, 4, 3);
  for (let k = 0; k < 8; k++) { const y = 10 + k * 7, l = 4 + (y - 4) / 60 * 3, r = 20 - (y - 4) / 60 * 3; img.hline(Math.round(l) + 1, Math.round(r) - 1, y, Wd[5]); img.hline(Math.round(l) + 1, Math.round(r) - 1, y + 1, Wd[3]); }
  img.hline(7, 9, 68, I[4]); img.hline(18, 20, 68, I[4]); img.hline(6, 9, 69, I[3]); img.hline(17, 21, 69, I[3]);
  img.hline(7, 18, 1, I[5]); img.px(7, 2, I[4]); img.px(18, 2, I[4]); img.vline(12, 0, 2, I[4]);
  return done(img);
}

// a mason's banker: a rough marble block on two oak bearers, a mallet and a chisel laid on it, a plumb-bob on its cord
function lawnRoller() {
  const img = new Img(54, 40), sh = new Shape(54, 40);
  sh.rect(4, 28, 8, 11, 1); sh.rect(42, 28, 8, 11, 1); sh.rect(2, 36, 12, 3, 1); sh.rect(40, 36, 12, 3, 1);
  sh.poly([[3, 12], [10, 6], [44, 8], [51, 14], [50, 28], [3, 28]], 2);
  render(img, sh, { 1: bx(Wd, 3), 2: bx(M, 5) });
  img.hline(11, 43, 8, M[7]); img.hline(5, 9, 10, M[7]); for (let y = 12; y < 27; y += 5) img.hline(4, 49, y, M[4]); img.vline(30, 8, 27, M[3]); img.vline(31, 8, 27, M[6]);
  // chisel marks along the dressed face (clustered strokes) and a sawn edge
  for (let k = 0; k < 6; k++) { const x = 8 + k * 6; img.hline(x, x + 3, 15 + (k % 2) * 4, M[3]); img.hline(x + 1, x + 3, 16 + (k % 2) * 4, M[6]); }
  veins(img, 4, 8, 46, 20, 2, 3); moss(img, 3, 20, 48, 8, 3, 0.4);
  // mallet (a barrel head on a short haft) and a chisel lying on the block top
  rod(img, 14, 5, 22, 5, Wd, 4, 2); block(img, 10, 1, 6, 6, Wd, 4); img.hline(10, 15, 3, I[4]); img.hline(10, 15, 6, I[3]);
  img.hline(34, 44, 6, I[5]); img.hline(34, 44, 7, I[3]); img.hline(44, 47, 6, I[4]); img.px(48, 7, I[5]);
  return done(img);
}

// column drums: three fluted marble drums, a stack toppled by the roots, the topmost slipped aside
function columnDrums() {
  const img = new Img(48, 40), sh = new Shape(48, 40);
  sh.rect(4, 26, 38, 13, 1); sh.rect(8, 14, 30, 12, 2); sh.rect(16, 2, 28, 12, 3);
  render(img, sh, { 1: cy(M, 5), 2: cy(M, 5), 3: cy(M, 4) });
  for (const [x0, x1, y0, y1] of [[4, 42, 26, 39], [8, 38, 14, 26]]) { for (let x = x0 + 3; x < x1 - 1; x += 4) { img.vline(x, y0 + 2, y1 - 2, M[3]); img.vline(x + 1, y0 + 2, y1 - 2, M[6]); } img.hline(x0, x1 - 1, y0, M[7]); img.hline(x0, x1 - 1, y1 - 1, M[2]); }
  for (let x = 19; x < 43; x += 4) { img.vline(x, 4, 12, M[3]); img.vline(x + 1, 4, 12, M[6]); } img.hline(16, 43, 2, M[7]); img.hline(16, 43, 13, M[2]);
  veins(img, 4, 14, 40, 25, 3, 3); moss(img, 4, 14, 40, 26, 7, 0.9);
  return done(img);
}

// a prie-dieu: a prayer desk of oak, a padded kneeler low at the front, a book shelf angled above, a carved end
function prieDieu() {
  const img = new Img(36, 50), sh = new Shape(36, 50);
  sh.rect(2, 36, 14, 3, 1); sh.rect(3, 39, 12, 9, 2); sh.rect(18, 22, 16, 26, 2); sh.poly([[16, 18], [34, 14], [34, 22], [16, 24]], 3); sh.rect(15, 46, 20, 3, 1);
  render(img, sh, { 1: bx(Wd, 4), 2: bx(Wd, 3, { hi: 1 }), 3: bx(Wd, 4) });
  for (let x = 3; x < 15; x++) { img.px(x, 34, E.carpet[x > 9 ? 4 : 3]); img.px(x, 35, E.carpet[2]); img.px(x, 33, E.carpet[x > 9 ? 5 : 3]); } img.px(2, 35, E.carpet[2]); img.px(15, 35, E.carpet[2]);
  img.hline(19, 33, 28, Wd[2]); for (const [x, y] of [[22, 33], [29, 33], [25, 40]]) { img.px(x, y, Wd[2]); img.px(x + 1, y, Wd[5]); }
  for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j < 9 && j > -3) img.px(26 + i, 38 + j, Wd[(i - j) > 1 ? 4 : 2]);
  bellSmall(img, 26, 35);
  for (let x = 20; x < 32; x += 3) { img.px(x, 17, E.wax[1]); img.px(x + 1, 17, E.wax[2]); }   // an open book resting on the shelf
  img.hline(19, 31, 17, E.wax[1]); img.hline(19, 31, 18, E.wax[2]); img.vline(25, 16, 18, E.hall[2]);
  return done(img);
}
function bellSmall(img, cx, y) { for (const [dx, dy, t] of [[0, 0, 4], [-1, 1, 3], [0, 1, 5], [1, 1, 4], [-2, 2, 3], [-1, 2, 4], [0, 2, 5], [1, 2, 4], [2, 2, 3]]) img.px(cx + dx, y + dy, BZ[t]); }

// a standard rose in a clay pot: a clipped bole, a round head of leaf with roses, stakes and ties
function roseStandard() {
  const img = new Img(34, 64);
  pot(img, 17, 48, 20, 16, TC, 4);
  for (let x = 8; x < 27; x++) img.px(x, 49, Ea[x % 4 ? 2 : 3]);
  for (let y = 24; y < 49; y++) { img.px(17, y, E.bark[3]); img.px(18, y, E.bark[4]); }
  rod(img, 24, 49, 24, 28, Wd, 3, 1); for (const y of [32, 42]) { img.px(18, y, Z.gambeson[3]); img.px(19, y, Z.gambeson[3]); img.hline(20, 23, y, Z.gambeson[2]); }
  for (let y = 0; y < 30; y++) for (let x = 3; x < 31; x++) { const dx = (x - 17) / 14, dy = (y - 14) / 14.5; if (dx * dx + dy * dy > 1) continue; const c = hash(x >> 1, y >> 1, 9), l = dx - dy; img.px(x, y, GR[Math.max(1, Math.min(5, 3 + (l > 0.6 ? 1 : l < -0.5 ? -1 : 0) + (c > 0.82 ? 1 : c < 0.2 ? -1 : 0)))]); }
  for (const [x, y, t] of [[8, 14, 4], [14, 6, 3], [22, 8, 4], [26, 16, 3], [18, 18, 4], [11, 22, 3], [24, 24, 4], [17, 12, 5]]) bloom(img, x, y, E.carpet, t, 2);
  bloom(img, 22, 14, E.wax, 1, 1);
  return done(img);
}

export const ITEMS = [
  { k: 'cypress_tub', title: 'Clipped cypress in a hooped tub', at: 'floor', paint: cypressTub },
  { k: 'lemon_tub', title: 'Lemon tree in a Versailles tub', at: 'floor', paint: lemonTub },
  { k: 'watering_can', title: 'Zinc watering can with a long spout', at: 'floor', paint: wateringCan },
  { k: 'sleeping_hound', title: 'Marble greyhound asleep on a slab', at: 'floor', paint: sleepingHound },
  { k: 'pruning_ladder', title: 'Tall pruning ladder', at: 'floor', paint: pruningLadder },
  { k: 'lawn_roller', title: "Mason's block on bearers with mallet and chisel", at: 'floor', paint: lawnRoller },
  { k: 'column_drums', title: 'Fluted column drums, toppled', at: 'floor', paint: columnDrums },
  { k: 'prie_dieu', title: 'Oak prie-dieu with a book on its shelf', at: 'floor', paint: prieDieu },
  { k: 'rose_standard', title: 'Standard rose in a clay pot', at: 'floor', paint: roseStandard },
];
