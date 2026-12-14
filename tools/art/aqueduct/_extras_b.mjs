// decals B: see the roster in _extras_a.mjs
import { Img, D, ST, DP, GR, LF, MS, IC, WX, MB, EA, IR, RS, DT, WA, hash, blob, runV, run } from './_extras_kit.mjs';

const ell = (img, cx, cy0, rx, ry, fn) => { for (let y = Math.floor(cy0 - ry); y <= Math.ceil(cy0 + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry; if (u * u + v * v <= 1) fn(x, y, u, v); } };

const wetPrints = (img) => {
  const print = (x, y, k) => { const dk = k ? DP[2] : DP[1], lt = k ? ST[3] : DP[3];
    ell(img, x + 5, y + 3, 4.2, 2.4, (X, Y, u, v) => img.px(X, Y, v < -0.3 && u > 0 ? lt : dk));
    ell(img, x + 11, y + 3, 2.7, 2, (X, Y, u, v) => img.px(X, Y, v < -0.3 && u > 0 ? lt : dk));
    img.px(x + 8, y + 3, ST[1]); run(img, x + 3, y + 1, 3, k ? ST[3] : IC[2]); };
  print(1, 3, 1); print(16, 4, 0);
  for (const [x, y] of [[14, 8], [28, 7]]) run(img, x, y, 2, DP[3]); };
const fishScales = (img) => {
  const sc = (x, y) => { run(img, x + 1, y, 3, MB[5]); run(img, x, y + 1, 4, MB[4]); run(img, x + 1, y + 2, 3, MB[3]); img.px(x + 3, y + 1, MB[6]); img.px(x + 2, y, MB[6]); };
  for (const [x, y] of [[2, 4], [7, 2], [11, 5], [15, 3], [5, 6], [9, 7]]) sc(x, y);
  run(img, 16, 7, 3, IC[2]); run(img, 3, 1, 2, IC[1]); };
const bubbles = (img) => {
  for (const [cx, cy0, r] of [[5, 12, 4], [11, 8, 3], [6, 4, 2.5], [12, 14, 2.5], [10, 2.5, 2]]) {
    ell(img, cx, cy0, r, r, (x, y, u, v) => { const d = u * u + v * v; if (d > 0.5) img.px(x, y, u > 0.2 && v < 0.1 ? IC[5] : u < -0.3 && v > 0 ? IC[2] : IC[3]); else img.px(x, y, IC[1]); });
    img.px(Math.round(cx + r * 0.35), Math.round(cy0 - r * 0.45), IC[6]); img.px(Math.round(cx + r * 0.35) + 1, Math.round(cy0 - r * 0.45), IC[5]); } };
const foamEdge = (img) => {
  run(img, 0, 6, 44, IC[2]); run(img, 0, 7, 44, IC[1]);
  let x = 0, k = 0; while (x < 43) { const w = 4 + Math.floor(hash(k, 3) * 4), h = 2 + Math.floor(hash(k, 5) * 3); for (let i = 0; i < w && x + i < 44; i++) { const t = Math.sin((i + 0.5) / w * Math.PI), hh = Math.max(1, Math.round(h * Math.sqrt(t)));
      for (let j = 0; j < hh; j++) img.px(x + i, 5 - j, j === hh - 1 ? IC[6] : j === 0 ? IC[3] : i > w / 2 ? IC[5] : IC[4]); }
    x += w; k++; } };
const crackSeep = (img) => {
  let x = 7; const pts = [];
  for (let y = 0; y < 30; y++) { if (y % 5 === 0 && y) x += hash(y, 3) > 0.5 ? 1 : -1; x = Math.max(4, Math.min(10, x)); pts.push(x);
    img.px(x, y, DP[0]); if (y > 8 && y < 26) img.px(x + 1, y, DP[0]); if (y < 22) img.px(x + 1 + (y > 8 ? 1 : 0), y, ST[4]); }
  for (let y = 12; y < 20; y++) { img.px(pts[y] - 1 - (y - 12) / 2 | 0, y, DP[0]); }
  for (let y = 14; y < 31; y++) { const x0 = pts[Math.min(29, y)]; img.px(x0 - 1, y, DP[2]); img.px(x0 + 2, y, DP[2]); if (y > 20) { img.px(x0 - 2, y, DP[2]); img.px(x0 + 3, y, DP[2]); } }
  for (let j = 0; j < 4; j++) img.px(pts[29] + (j & 1), 30 + (j >> 1), MB[3 - (j >> 1)]);
  run(img, pts[29] - 2, 31, 5, MB[2]); img.px(pts[29] + 1, 33, IC[5]); img.px(pts[29] + 1, 34, IC[3]); };
const snailTrail = (img) => {
  for (let x = 0; x < 20; x++) { const y = 8 + Math.round(1.6 * Math.sin(x / 3.2)); img.px(x, y, x % 6 < 4 ? MS[2] : MS[1]); if (x % 6 === 1) img.px(x, y - 1, IC[2]); }
  // snail: body along the floor, shell on its back
  run(img, 20, 9, 8, ST[4]); run(img, 21, 10, 7, ST[3]); img.px(28, 10, ST[2]); img.px(20, 8, ST[4]); img.px(20, 7, ST[4]); img.px(22, 8, ST[4]); img.px(22, 7, ST[4]); img.px(20, 6, ST[5]);
  ell(img, 25, 6.5, 3.2, 3.2, (x, y, u, v) => { const d = Math.hypot(u, v); img.px(x, y, d > 0.8 ? EA[2] : d > 0.4 ? (u > 0.1 && v < 0 ? EA[5] : EA[4]) : EA[3]); });
  for (let i = 0; i < 3; i++) img.px(24 + i, 6, EA[2]); img.px(25, 5, EA[2]); img.px(26, 7, EA[2]); };
const birdLime = (img) => {
  blob(img, 6, 3.5, 5.5, 2.8, 4, (x, y, d, u, v) => img.px(x, y, d > 0.7 ? MB[4] : v < -0.2 && u > 0 ? MB[6] : MB[5]), 0.5);
  for (const [x, y] of [[4, 3], [5, 3], [8, 2]]) img.px(x, y, ST[3]);
  runV(img, 5, 6, 10, 2, (j, i, len) => (j > len - 3 ? (i ? 0 : MB[3]) : i ? MB[5] : MB[4]), 0, 3);
  runV(img, 9, 6, 4, 1, () => MB[4], 0, 2); img.px(9, 10, MB[3]);
  run(img, 4, 16, 3, MB[3]); };
const boltHalo = (img) => {
  blob(img, 8, 7, 7, 6.5, 3, (x, y, d) => img.px(x, y, d > 0.7 ? RS[0] : RS[0]), 0.35);
  blob(img, 8, 7, 5, 4.5, 6, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? RS[0] : u > 0.3 && v < 0 ? RS[1] : RS[0]), 0.25);
  for (let y = 5; y < 10; y++) for (let x = 6; x < 11; x++) img.px(x, y, y === 5 ? IR[5] : x === 10 ? IR[4] : x === 6 ? IR[2] : IR[3]);
  img.px(8, 7, IR[1]); img.px(9, 7, IR[2]);
  runV(img, 6, 13, 3, 1, () => RS[0], 0, 1); runV(img, 10, 12, 4, 1, (j) => RS[0], 0, 2); runV(img, 11, 12, 2, 1, () => RS[0], 0, 3); };
const ropeRub = (img) => {
  for (let y = 0; y < 28; y++) { const gap = y > 9 && y < 13 || y > 21 && y < 24; if (gap) continue; const w = 3;
    img.px(3, y, ST[2]); img.px(7, y, ST[2]); for (let i = 0; i < w; i++) img.px(4 + i, y, i === 2 ? ST[5] : i === 1 ? ST[4] : ST[3]); if (y % 4 === 1) img.px(5, y, ST[5]); }
  for (const [x, y] of [[2, 6], [8, 14], [3, 18], [8, 3]]) { img.px(x, y, ST[2]); img.px(x, y + 1, ST[2]); }
  for (const [x, y] of [[4, 11], [6, 12], [5, 23]]) img.px(x, y, WX[0]); };
const mudSplash = (img) => {
  ell(img, 13, 8, 8, 3, (x, y, u, v) => img.px(x, y, v < -0.3 && u > 0 ? DT[3] : v > 0.4 ? DT[1] : DT[2]));
  for (const [cx, cy0, rx, ry] of [[3, 6, 2.5, 1.6], [24, 9, 2.8, 1.8], [8, 11, 2, 1.2], [20, 4, 2, 1.3], [26, 5, 1.6, 1.2], [13, 12, 2.4, 1.2]]) ell(img, cx, cy0, rx, ry, (x, y, u, v) => img.px(x, y, v < -0.2 && u > 0 ? DT[3] : DT[2]));
  run(img, 5, 7, 2, DT[2]); run(img, 20, 6, 2, DT[2]); run(img, 10, 5, 4, EA[4]); };
const leafScatter = (img) => {
  const leaf = (x, y, c, d, flip) => { const cells = flip ? [[0, 1], [1, 1], [2, 0], [3, 0], [4, 0]] : [[0, 0], [1, 0], [2, 0], [3, 1], [4, 1]]; for (const [i, j] of cells) img.px(x + i, y + j, c); for (const [i, j] of cells) if (i === 2) img.px(x + i, y + j + 1, d); img.px(x + 1, y + (flip ? 1 : 0) + 1, d); };
  leaf(2, 3, EA[4], EA[2], 0); leaf(9, 5, DT[2], EA[2], 1); leaf(15, 2, EA[5], EA[3], 1); leaf(21, 5, LF[3], LF[2], 0); leaf(27, 3, DT[3], EA[2], 0); leaf(6, 7, EA[3], EA[1], 0); leaf(18, 7, DT[2], DT[1], 1); };
const waterGlint = (img) => {
  blob(img, 9, 10, 8, 7, 5, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? DP[3] : DP[2]), 0.35);
  for (const [x, y, w] of [[4, 12, 5], [8, 15, 4], [6, 6, 4]]) { run(img, x, y, w, IC[1]); run(img, x + 1, y + 1, w - 2, IC[2]); }
  for (let i = -2; i <= 2; i++) { img.px(11 + i, 7, i === 0 ? IC[6] : Math.abs(i) === 1 ? IC[5] : IC[3]); img.px(11, 7 + i, i === 0 ? IC[6] : Math.abs(i) === 1 ? IC[5] : IC[3]); }
  img.px(12, 7, IC[6]); img.px(12, 8, IC[5]); };

export const ITEMS_B = [
  D('wet_prints', 'wet bootprints fading across the flags', 'floor', 30, 10, wetPrints), D('fish_scales', 'a few fish scales dropped on the flags', 'floor', 20, 10, fishScales),
  D('bubble_cluster', 'a cluster of bubbles on wet stone', 'wall', 16, 18, bubbles), D('foam_edge', 'a scalloped foam edge on the water', 'floor', 44, 8, foamEdge),
  D('crack_seep', 'a crack weeping to a lime crust', 'wall', 14, 36, crackSeep), D('snail_trail', 'a snail and its silver trail', 'floor', 30, 12, snailTrail),
  D('bird_lime', 'bird droppings and their run', 'wall', 12, 20, birdLime), D('bolt_halo', 'an iron bolt with a rust halo', 'wall', 16, 16, boltHalo),
  D('rope_rub', 'a polished groove where rope has rubbed', 'wall', 10, 28, ropeRub), D('mud_splash', 'a splash of river mud', 'floor', 28, 14, mudSplash),
  D('leaf_scatter', 'dead leaves blown in', 'floor', 34, 10, leafScatter), D('water_glint', 'a wet patch with a moonlit glint', 'wall', 18, 18, waterGlint),
];
