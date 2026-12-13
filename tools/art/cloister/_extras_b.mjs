// decals B: see the roster in _extras_a.mjs
import { Img, M, GR, LV, CP, HL, WD, BZ, VG, WT, SK, idx, hash, crack, blob, ivyLeaf, web, rose, lerp } from './_extras_kit.mjs';
const D = (k, title, at, w, h, fn, layer = 'back') => ({ k, title, at, layer, paint: () => { const img = new Img(w, h); fn(img); return img; } });

const weepBronze = (img) => {
  for (const [x, len] of [[3, 33], [5, 20], [8, 28]]) for (let j = 0; j < len; j++) { const dx = Math.round(Math.sin(j * 0.2 + x) * 0.8); img.px(x + dx, 4 + j, VG[j < len * 0.4 ? 2 : j < len * 0.8 ? 1 : 0]); if (j % 5 < 2 && j < len - 4) img.px(x + dx + 1, 4 + j, VG[0]); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { if ((i === 0 || i === 3) && (j === 0 || j === 3)) continue; img.px(2 + i, j, BZ[i > 1 && j < 2 ? 5 : i < 1 || j > 2 ? 2 : 4]); }
  img.px(5, 1, VG[2]); img.px(4, 2, VG[2]); };
const droppings = (img) => { for (const [cx, cy, rx, ry, s] of [[6, 5, 5, 3, 1], [14, 8, 3, 2, 2], [11, 3, 2, 1.4, 3]]) blob(img, cx, cy, rx, ry, s, (x, y, d, u, v) => img.px(x, y, d > 0.75 || v > 0.4 ? M[5] : d < 0.45 && u > 0 ? M[7] : M[6]), 0.35);
  for (const [x, y] of [[4, 4], [5, 4]]) img.px(x, y, M[2]); img.px(9, 6, M[2]); img.px(10, 6, M[3]); for (let j = 0; j < 4; j++) img.px(7, 8 + j, M[5 + (j < 2 ? 1 : 0)]); };
const feathers = (img) => {
  const F = (x, y, len, sl, flip, R) => { for (let i = 0; i < len; i++) { const yy = y + Math.round(i * sl), w = Math.round(Math.sin((i + 1) / (len + 1) * Math.PI) * 2.6);
      img.px(x + i, yy, M[7]); for (let j = 1; j <= w; j++) img.px(x + i, yy + (flip ? -j : j), M[R[(i + j) % 5 === 0 ? 0 : j === w ? 0 : 1]]); } };
  F(1, 4, 13, 0.12, true, [4, 5]); F(10, 6, 12, -0.18, false, [5, 6]); F(4, 9, 8, 0, true, [3, 5]); };
const chipCorner = (img) => {
  // a conchoidal scar: the fresh stone is whiter, a shadow under its upper rim, a lit rim low left, crumbs below
  blob(img, 9, 8, 8, 6.5, 6, (x, y, d, u, v) => img.px(x, y, d > 0.85 ? M[3] : v < -0.35 ? M[3] : v < -0.1 ? M[4] : u > 0.2 && v > 0.1 ? M[5] : M[6]), 0.3);
  for (let x = 2; x < 13; x++) if (img.a(x, 13) || img.a(x, 12)) img.px(x, img.a(x, 13) ? 14 : 13, M[7]);
  for (const [x, y, w] of [[3, 17, 3], [9, 19, 2], [14, 18, 3]]) for (let i = 0; i < w; i++) { img.px(x + i, y, M[i === w - 1 ? 7 : 6]); img.px(x + i, y + 1, M[3]); } };
const mossJoint = (img) => { img.hline(0, 47, 6, M[1]); img.hline(0, 47, 7, M[2]);
  for (let x = 0; x < 48; x++) { const h = 1 + Math.round(hash(x >> 1, 4) * 3 + (hash(x >> 3, 5) > 0.6 ? 2 : 0)); for (let j = 0; j < h; j++) img.px(x, 5 - j, GR[j === h - 1 ? 5 - (hash(x, 3) > 0.5 ? 0 : 1) : 3 + (j & 1)]); img.px(x, 6, GR[2]); }
  for (const x of [9, 22, 37]) { img.px(x, 7, GR[3]); img.px(x, 8, GR[2]); } };
const puddle = (img) => { blob(img, 22, 5, 21, 4, 8, (x, y, d, u, v) => { let c = d > 0.86 ? M[1] : d > 0.7 ? WT[0] : WT[1 + (v < -0.2 ? 1 : 0)]; if (d <= 0.7) { const col = Math.abs(x - 15); if (col < 2 && v > -0.55) c = WT[0]; else if (col < 3 && v > -0.4) c = WT[1]; if (y === 3 && u > 0.1 && u < 0.5) c = SK[7]; if ((y === 4 || y === 6) && x % 7 < 3 && d < 0.6) c = WT[3]; } img.px(x, y, c); }, 0.2);
  for (let x = 30; x < 34; x++) img.px(x, 3, SK[6]); img.px(31, 2, M[7]); img.px(32, 2, M[7]); };
const webCorner = (img) => img.blit(web(30, 30, { rays: 7, seed: 3, rad: 28 }), 0, 0);
const webTorn = (img) => { const w = web(34, 28, { rays: 6, seed: 9, rad: 30, gaps: 0.14 }); img.blit(w.flipX(), 0, 0);
  for (let j = 0; j < 12; j++) img.px(11, 14 + j, M[5]); for (const [x, y, c] of [[10, 25, 4], [11, 25, 5], [10, 26, 4], [11, 26, 5], [11, 27, 3]]) img.px(x, y, M[c]); img.px(16, 9, M[7]); img.px(23, 4, M[7]); };
const BELL = ['....XXXX....', '...X....X...', '..X......X..', '..X......X..', '.X........X.', '.X........X.', '.X........X.', 'X..........X', 'X..........X', 'XXXXXXXXXXXX', '.....XX.....', '.....XX.....'];
const bellScratch = (img) => { const pts = []; BELL.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'X') pts.push([i + 4, j + 2]); });
  for (const [x, y] of pts) if (!img.a(x + 1, y + 1)) img.px(x + 1, y + 1, M[2]);
  for (const [x, y] of pts) img.px(x, y, M[6]);
  for (let k = 0; k < 4; k++) { for (let j = 0; j < 4; j++) { img.px(2 + k * 2, 17 + j, M[2]); img.px(1 + k * 2, 17 + j, M[6]); } }
  img.line(0, 21, 8, 17, M[6]); img.px(16, 18, M[6]); img.px(16, 20, M[6]); img.px(15, 19, M[6]); img.px(17, 19, M[6]); img.px(10, 21, M[2]); };
const efflor = (img) => { for (let x = 0; x < 38; x++) { const h = 3 + Math.round(Math.sin(x * 0.28) * 1.8 + hash(x >> 2, 3) * 2) - (x < 3 || x > 34 ? 2 : 0); for (let j = 0; j < h; j++) { const y = 11 - j; img.px(x, y, M[j === h - 1 ? 7 : j > h - 3 ? 6 : j > 0 ? 5 : 4]); } if (hash(x, 8) > 0.55 && h > 3) img.px(x, 11 - h, M[7]); }
  for (const x of [5, 13, 20, 30]) { img.px(x, 11 - 1, M[3]); } };
const snail = (img) => {
  for (let x = 0; x < 11; x++) { img.px(x, 12, M[5 + (x % 4 < 2 ? 1 : 0)]); } img.px(3, 11, M[6]);
  for (let i = 0; i < 6; i++) img.px(11 + i, 12, M[4 + (i > 3 ? 0 : 1)]); img.px(15, 11, M[3]);
  for (const [i, j] of [[16, 11], [17, 10], [18, 10], [17, 9], [19, 9]]) img.px(i, j, M[4]); img.px(19, 8, M[3]); img.px(17, 8, M[3]);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 9; i++) { const u = (i - 4) / 4.4, v = (j - 4.4) / 4; const r = Math.hypot(u, v); if (r > 1) continue; const a = Math.atan2(v, u), sp = (a / 3.14 + r * 3) % 1; img.px(8 + i, 3 + j, idx(WD, 3 + (sp < 0.3 ? 1 : 0) + (u > 0.3 && v < 0 ? 1 : 0) - (v > 0.5 ? 1 : 0))); }
  img.px(11, 6, WD[1]); img.px(12, 6, WD[2]); };
const roseCane = (img) => {
  const cane = [[3, 37], [6, 30], [10, 24], [14, 20], [20, 16], [26, 12], [31, 6]];
  for (let i = 0; i + 1 < cane.length; i++) { const [x0, y0] = cane[i], [x1, y1] = cane[i + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let s = 0; s <= n; s++) { const x = Math.round(lerp(x0, x1, s / n)), y = Math.round(lerp(y0, y1, s / n)); img.px(x, y, GR[2]); img.px(x + 1, y, GR[1]); if (s % 4 === 1) { img.px(x - 1, y + 1, WD[4]); img.px(x + 2, y - 1, WD[3]); } } }
  for (const [x, y, d] of [[9, 24, 'u'], [18, 17, 'd'], [24, 12, 'u'], [12, 28, 'l'], [29, 8, 'r']]) { ivyLeaf(img, x, y + (d === 'u' ? -3 : d === 'd' ? 3 : 0), d, 4); }
  rose(img, 17, 12, 3); rose(img, 7, 22, 4); for (const [x, y] of [[24, 6], [25, 6], [24, 7], [25, 7]]) img.px(x, y, CP[2 + (x - 24) + (y === 6 ? 1 : 0)]); img.px(24, 8, GR[3]); img.px(25, 8, GR[3]); img.px(25, 9, GR[2]); img.px(24, 9, GR[2]); };

export const ITEMS_B = [
  D('weep_bronze', 'verdigris running from a bronze nail', 'wall', 12, 38, weepBronze), D('droppings', 'bird droppings', 'floor', 18, 12, droppings), D('feathers', 'grey feathers', 'floor', 24, 10, feathers),
  D('chip_corner', 'chipped block corner', 'wall', 22, 22, chipCorner), D('moss_joint', 'moss-filled joint', 'wall', 48, 9, mossJoint), D('puddle', 'puddle with the moon in it', 'floor', 44, 10, puddle),
  D('web_corner', 'cobweb corner', 'wall', 30, 30, webCorner), D('web_torn', 'torn cobweb with a cocoon', 'wall', 34, 28, webTorn), D('bell_scratch', 'a bell scratched in the marble', 'wall', 20, 26, bellScratch),
  D('efflorescence', 'salt bloom at the wall foot', 'wall', 38, 12, efflor), D('snail', 'snail and its silver trail', 'wall', 22, 14, snail), D('rose_cane', 'thorny rose cane with two roses', 'wall', 34, 38, roseCane),
];
