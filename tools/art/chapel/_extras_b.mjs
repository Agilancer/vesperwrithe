import { Img, M, GR, LV, WX, E, idx, hash, crack, blob, web, RC } from '../cloister/_extras_kit.mjs';
import { D } from './_extras_a.mjs';
const IR = E.iron, HL = E.hall, CP = E.carpet, WD = E.wood;

const mossJoint = (img) => { img.hline(0, 43, 3, M[1]); img.hline(0, 43, 4, M[2]);
  for (let x = 0; x < 44; x++) { const h = 1 + Math.round(hash(x >> 1, 3) * 2) * (x > 4 && x < 40 ? 1 : 0); for (let j = 0; j < h; j++) img.px(x, 4 - j + (j > 0 ? 0 : 0), GR[j === h - 1 ? 4 : 3]); if (hash(x, 7) > 0.5) img.px(x, 5, GR[2]); if (hash(x, 9) > 0.8 && h > 1) img.px(x, 4 - h, GR[5]); }
  for (let x = 6; x < 38; x += 5) img.px(x, 2, GR[5]); };
const webA = (img) => { const w = web(28, 28, { seed: 2, rays: 5, gaps: 0.2 }); img.blit(w, 0, 0); };
const webB = (img) => { const w = web(38, 24, { seed: 5, rays: 6, rad: 36, gaps: 0.35 }); for (let y = 0; y < 24; y++) for (let x = 0; x < 38; x++) if (w.a(x, y)) img.px(x, y, w.get ? w.get(x, y) : M[6]); };
const webC = (img) => { const w = web(20, 20, { seed: 9, rays: 4, rad: 19 }); img.blit(w, 0, 0); };
const petalsDrift = (img) => { const P = [[3, 6, 0], [8, 3, 1], [13, 8, 0], [18, 4, 0], [23, 7, 1], [28, 3, 0], [32, 8, 0], [37, 5, 1], [42, 7, 0], [16, 10, 1], [6, 10, 0], [27, 10, 0]];
  for (const [x, y, c] of P) { const R = c ? CP : M, b = c ? 3 : 7; img.px(x, y, idx(R, b - 1)); img.px(x + 1, y, idx(R, b)); img.px(x + 2, y, idx(R, b)); img.px(x + 1, y - 1, idx(R, b + 1)); img.px(x + 2, y - 1, idx(R, b)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); } };
const feather = (img) => { for (let i = 0; i < 18; i++) { const x = 2 + i, y = 5 - Math.round(i * 0.18); img.px(x, y, IR[4]); const w = i > 3 && i < 16 ? 2 : 1; for (let j = 1; j <= w; j++) { img.px(x + 1, y - j, IR[i & 1 ? 2 : 1]); img.px(x - 1, y + j, IR[i & 1 ? 1 : 2]); } }
  for (let i = 5; i < 12; i++) img.px(i + 2, 3 - Math.round(i * 0.18), IR[3]); img.px(1, 5, IR[5]); img.px(0, 6, IR[4]); };
const ravenDrop = (img) => { blob(img, 7, 4, 5.5, 2.8, 4, (x, y, d, u, v) => img.px(x, y, d > 0.75 ? M[5] : M[7]), 0.35); for (const [x, y] of [[6, 3], [8, 4], [7, 5], [5, 4]]) img.px(x, y, IR[2]); img.px(11, 2, M[6]); img.px(1, 5, M[6]); };
const stepDip = (img) => { for (let x = 0; x < 42; x++) { const u = (x - 21) / 21, dep = Math.max(0, 1 - u * u) * 3.2; for (let j = 0; j < Math.ceil(dep) + 1; j++) { const y = 1 + j; img.px(x, y, M[j === 0 ? 5 : dep > 2.4 && j === Math.ceil(dep) ? 1 : j === Math.ceil(dep) ? 2 : 3 + (x > 21 ? 0 : -1)]); } }
  for (let x = 0; x < 42; x++) { const u = (x - 21) / 21, dep = Math.max(0, 1 - u * u) * 3.2; img.px(x, 1 + Math.ceil(dep) + 1, M[hash(x >> 1, 4) > 0.4 ? 3 : 4]); img.px(x, 1 + Math.ceil(dep) + 2, M[2]); } };
const chipCorner = (img) => { const pts = [[0, 0], [19, 0], [19, 4], [14, 8], [12, 14], [7, 14], [5, 19], [0, 19]]; for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) { const inChip = (x < 19 - y * 0.0) && x + y < 17 && x < 15 - (y > 9 ? 4 : 0) && y < 15 - (x > 8 ? 4 : 0); if (!inChip) continue; const e = x + y; img.px(x, y, M[e > 13 ? 6 : e > 9 ? 3 : e > 5 ? 2 : 1]); }
  for (let i = 0; i < 17; i++) { img.px(i, 17 - i, M[7]); img.px(i + 1, 17 - i, M[6]); } for (const [x, y] of [[2, 3], [5, 6], [9, 1]]) img.px(x, y, M[0]); crack(img, 3, 3, 0.9, 9, 4, { br: 0 }); };
const nailRust = (img) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) img.px(3 + i, j, E.bronze[j === 0 || i === 3 ? 5 : 2]); img.px(4, 1, E.bronze[6]);
  for (const [x, len, w] of [[3, 29, 2], [5, 18, 3], [7, 24, 2]]) for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) img.px(x + i + (j > 12 ? 1 : 0), 3 + j, E.earth[Math.min(5, i === 0 ? 3 : 2 + (j > len - 4 ? 0 : 1))]); };
const scratchCross = (img) => { for (let j = 0; j < 20; j++) img.px(8 + (j > 9 ? 0 : 0), 1 + j, M[1]); for (let i = 0; i < 12; i++) img.px(2 + i, 7 + (i & 7 ? 0 : 0), M[1]);
  for (let j = 0; j < 20; j++) img.px(9, 1 + j, M[6]); for (let i = 0; i < 12; i++) img.px(2 + i, 8, M[6]); img.hline(3, 12, 6, M[3]); for (const [x, y] of [[5, 1], [11, 17], [8, 20]]) img.px(x, y, M[2]); img.px(8, 0, M[2]); };
const hymnPage = (img) => { const P = [[1, 1], [16, 1], [17, 10], [2, 11]]; img.poly ? 0 : 0;
  for (let y = 1; y < 11; y++) for (let x = 1 + (y >> 2); x < 17 + (y >> 3) - (y < 3 ? 0 : 0); x++) img.px(x, y, y === 1 || y === 10 ? HL[6] : x > 14 ? HL[5] : HL[7] - (hash(x, y, 3) > 0.96 ? 1 : 0));
  for (let y = 3; y < 10; y += 2) for (let x = 3; x < 14 + (y >> 3); x++) if (hash(x >> 1, y, 8) > 0.2) img.px(x, y, IR[2]);
  for (let x = 3; x < 14; x++) img.px(x, 2, CP[3]); img.px(15, 9, HL[3]); img.px(16, 10, HL[3]); };

export const ITEMS_B = [
  D('moss_joint', 'moss in a joint', 'wall', 44, 8, mossJoint), D('web_a', 'cobweb corner', 'wall', 28, 28, webA), D('web_b', 'torn cobweb corner', 'wall', 38, 24, webB), D('web_c', 'small cobweb corner', 'wall', 20, 20, webC),
  D('petals_drift', 'scattered lily and rose petals', 'floor', 46, 12, petalsDrift), D('feather', 'raven feather', 'floor', 22, 8, feather), D('raven_drop', 'raven dropping', 'floor', 14, 8, ravenDrop),
  D('step_dip', 'worn dip in a step', 'floor', 42, 8, stepDip), D('chip_corner', 'chipped corner', 'wall', 20, 20, chipCorner), D('nail_rust', 'rust stain from an iron nail', 'wall', 10, 32, nailRust),
  D('scratch_cross', 'scratched cross', 'wall', 16, 22, scratchCross), D('hymn_page', 'dropped hymn page', 'floor', 18, 12, hymnPage),
];
