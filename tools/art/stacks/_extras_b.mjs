// decals B: see the roster in _extras_a.mjs
import { Img, D, WX, OK, SK, ST, ER, IR, HL, CP, GR, BZ, GD, hash, blob, done, OL } from './_extras_kit.mjs';

const mouldWall = (img) => {
  for (const [cx, cy, rx, ry, s] of [[10, 12, 9, 7, 1], [19, 8, 7, 6, 2], [18, 16, 7, 5, 3]]) blob(img, cx, cy, rx, ry, s, (x, y, d, u, v) => { const q = hash(x, y, s); let t = d > 0.82 ? 1 : d > 0.5 ? 2 : q > 0.6 ? 3 : 2; if (v < -0.25 && u > 0 && d < 0.8 && q > 0.45) t = 4; img.px(x, y, GR[t]); }, 0.45);
  for (let i = 0; i < 26; i++) { const x = Math.floor(hash(i, 4) * 28), y = Math.floor(hash(i, 5) * 24); if (img.a(x, y) && img.get(x, y) !== GR[1]) img.px(x, y, i & 1 ? ST[6] : ST[5]); }   // pale spore bloom
  for (const [x, y] of [[4, 18], [3, 19], [24, 5], [25, 6], [14, 21]]) img.px(x, y, GR[1]); };
const waxDrips = (img) => {
  for (let x = 1; x < 13; x++) for (let j = 0; j < 3; j++) img.px(x, j, WX[x > 9 ? 2 : j === 0 ? 2 : 1]);
  for (const [x, len, w] of [[2, 12, 2], [6, 25, 3], [10, 17, 2]]) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) img.px(x + i, 3 + j, i === w - 1 ? WX[2] : i === 0 && w > 2 ? WX[0] : WX[1]);
    img.px(x, 3 + len, WX[1]); img.px(x + w - 1, 3 + len, WX[2]); if (w > 2) img.px(x + 1, 3 + len, WX[1]); if (w > 2) { img.px(x + 1, 4 + len, WX[2]); } }
  done(img); };
const waxPool = (img) => { blob(img, 8, 4, 7, 3, 4, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? WX[0] : v < 0 && u > 0 ? WX[2] : WX[1]), 0.35);
  for (const [x, y] of [[15, 2], [16, 5], [1, 5]]) { img.px(x, y, WX[1]); } img.px(8, 3, IR[1]); img.px(9, 3, IR[2]); done(img); };
const wormBoard = (img) => {
  for (let y = 1; y < 12; y++) for (let x = 0; x < 40; x++) { const edge = x < 1 || x > 38 ? 0 : 1; img.px(x, y, OK[y === 1 ? 4 : y === 11 ? 2 : (y + (x >> 3)) % 4 === 0 ? 3 : 4 - (x > 37 ? 1 : 0)]); }
  for (let x = 0; x < 40; x++) if (hash(x >> 1, 6) > 0.7) img.px(x, 0, OK[3]);
  const tunnels = [[3, 5, 13, 6], [14, 6, 22, 4], [26, 8, 36, 7], [8, 9, 17, 9]]; for (const [x0, y0, x1, y1] of tunnels) { img.line(x0, y0, x1, y1, OK[1]); for (let x = x0; x <= x1; x += 2) img.px(x, Math.round(y0 + (y1 - y0) * (x - x0) / (x1 - x0)) - 1, OK[5]); }
  for (const [x, y] of [[4, 3], [10, 8], [17, 3], [23, 7], [30, 4], [34, 9], [20, 10], [37, 5], [7, 6]]) { img.px(x, y, OK[0]); img.px(x + 1, y - 1, OK[5]); }
  for (let x = 6; x < 36; x += 5) { img.px(x, 12, ER[5]); img.px(x + 1, 13, ER[5]); img.px(x, 13, ER[4]); }
  done(img); };
const scorch = (img) => {
  blob(img, 13, 14, 12, 11, 7, (x, y, d, u, v) => { if (d > 0.88 && hash(x, y, 2) > 0.5) return; img.px(x, y, d > 0.8 ? ER[2] : d > 0.55 ? ER[1] : ER[0]); }, 0.4);
  for (let x = 6; x < 20; x++) for (let j = 0; j < 9 + hash(x >> 1, 3) * 5; j++) if (hash(x, j, 5) > 0.35 + j * 0.03) img.px(x, 4 - j + 5, ER[1 + (j > 6 ? 1 : 0)]);
  for (const [x, y] of [[10, 12], [11, 12], [15, 16], [16, 17], [13, 20], [8, 17]]) img.px(x, y, ER[3]);   // charred scales
  for (const [x, y] of [[11, 13], [15, 17], [9, 17]]) img.px(x, y, FLM); };
const FLM = ER[4];
const scratch = (img) => {
  for (let g = 0; g < 4; g++) { const x = 3 + g * 4; for (let j = 0; j < 8; j++) { img.px(x + (j >> 3), 2 + j, OK[0]); img.px(x + 1, 2 + j, OK[4]); } }
  img.line(2, 3, 17, 8, OK[0]); img.line(3, 2, 18, 7, OK[4]);
  for (let g = 0; g < 3; g++) { const x = 3 + g * 4; for (let j = 0; j < 4; j++) { img.px(x + (j & 1), 11 + j, OK[0]); img.px(x + 1 + (j & 1), 11 + j, OK[4]); } } img.line(2, 14, 15, 11, OK[0]); img.line(2, 13, 15, 10, OK[4]);
  for (let i = 0; i < 4; i++) img.px(18 + i, 12 + (i & 1), OK[0]); };
const ribbon = (img) => {
  for (let j = 0; j < 28; j++) { const dx = Math.round(Math.sin(j * 0.22) * 1.2) + 1; for (let i = 0; i < 4; i++) img.px(dx + i, 3 + j, HL[i === 0 ? 2 : i === 3 ? 4 : 3]); if (j % 7 === 3) img.px(dx + 1, 3 + j, HL[2]); }
  for (let j = 0; j < 4; j++) { img.px(1 + (j >> 1) + 1, 31 + j, HL[2 + (j & 1)]); img.px(4 - (j >> 1), 31 + j, HL[4]); }
  for (let i = 1; i < 6; i++) img.px(i, 1 + (i === 3 ? 1 : 0) - 0, IR[3 + (i & 1)]); img.px(2, 2, IR[2]); img.px(5, 2, IR[2]);
  for (const x of [3, 4]) img.px(x, 0, BZ[3]); done(img); };
const gnaw = (img) => {
  for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) { const bite = Math.hypot(x - 20, y - 20) < 11 + (hash(x >> 1, y >> 1, 3) > 0.6 ? 1 : 0) + (x + y) % 3 * 0.3; if (bite) continue; if (x > 3 && y > 3 && x < 20 && y < 20 && Math.hypot(x - 20, y - 20) < 13.5) img.px(x, y, OK[5]); else img.px(x, y, OK[y < 3 ? 4 : x < 3 ? 2 : (x >> 2) % 2 ? 3 : 4]); }
  for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) if (img.a(x, y) && ((x + y) % 4 === 0) && img.get(x, y) === OK[5]) img.px(x, y, OK[4]);
  for (const [x, y] of [[3, 19], [6, 19], [9, 18], [12, 19], [1, 17]]) img.px(x, y, OK[5]); done(img); };
const G3 = { 1: ['010', '110', '010', '010', '111'], C: ['111', '100', '100', '100', '111'], 4: ['101', '101', '111', '001', '001'], 7: ['111', '001', '010', '010', '010'] };
const chalk = (img) => {
  let ox = 5; for (const ch of '14') { G3[ch].forEach((row, j) => { for (let i = 0; i < 3; i++) if (row[i] === '1') for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) if (hash(ox + i * 2 + a, j * 2 + b, 4) > 0.07) img.px(ox + i * 2 + a, 1 + j * 2 + b, hash(i, j, ox) > 0.5 ? WX[2] : WX[1]); }); ox += 8; }
  for (let x = 0; x < 22; x++) if (hash(x, 3) > 0.7) img.px(x, 11, WX[0]); for (const [x, y] of [[7, 11], [15, 11], [22, 5], [0, 4]]) img.px(x, y, WX[0]); };
const prints = (img) => {
  const foot = (x, y, c, hi) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { if ((i === 0 || i === 4) && (j === 0 || j === 3)) continue; img.px(x + i, y + j, c); } for (let j = 5; j < 7; j++) for (let i = 1; i < 4; i++) img.px(x + i, y + j, c); if (hi) { img.px(x + 3, y, SK[6]); img.px(x + 3, y + 5, SK[5]); } };
  foot(1, 0, SK[3], 1); foot(10, 1, SK[3], 1); foot(19, 0, SK[2], 1); foot(28, 1, SK[2], 0); foot(34, 0, SK[1], 0); for (const [x, y] of [[7, 4], [16, 5], [25, 3]]) { img.px(x, y, SK[2]); img.px(x + 1, y, SK[1]); } };
const frass = (img) => { for (let x = 0; x < 16; x++) { const h = Math.round(5 * Math.pow(Math.max(0, 1 - Math.abs(x - 7.5) / 8), 1.3)); for (let j = 0; j <= h; j++) img.px(x, 7 - j, j === h ? OK[5] : hash(x, j, 2) > 0.6 ? OK[4] : OK[3]); } for (const [x, y] of [[3, 2], [12, 3], [14, 6]]) img.px(x, y, OK[4]); img.px(8, 1, OK[5]); img.px(9, 2, OK[5]); };
const mothDust = (img) => {
  for (const s of [-1, 1]) blob(img, 9 + s * 4.5, 6.5, 4.5, 4, 5 + s, (x, y, d, u, v) => { if (hash(x, y, 8) < 0.28 + d * 0.5) return; img.px(x, y, d < 0.5 ? ST[5] : ST[4]); }, 0.2);
  for (let j = 3; j < 11; j++) { img.px(8, j, ST[3]); img.px(9, j, ST[2]); } img.px(8, 1, ST[4]); img.px(9, 2, ST[4]); img.px(7, 0, ST[3]); img.px(10, 0, ST[3]); };

export const ITEMS_B = [
  D('mould_wall', 'mould blooming on a wall', 'wall', 28, 24, mouldWall), D('wax_drips', 'candle wax drips', 'wall', 14, 30, waxDrips), D('wax_pool', 'a pool of cooled wax', 'floor', 18, 8, waxPool), D('worm_board', 'a worm-eaten board', 'wall', 40, 14, wormBoard),
  D('scorch', 'a burn scorch', 'wall', 26, 26, scorch), D('scratch_marks', 'scratched tally marks on a shelf', 'wall', 22, 16, scratch), D('ribbon_hang', 'a bookmark ribbon hanging', 'wall', 8, 36, ribbon), D('gnaw_corner', 'a rat-gnawed corner', 'wall', 20, 20, gnaw),
  D('chalk_number', 'a chalked catalogue number', 'wall', 24, 12, chalk), D('ink_prints', 'inky footprints', 'floor', 40, 8, prints), D('worm_frass', 'a heap of worm dust', 'floor', 16, 8, frass), D('moth_dust', 'a moth wing print of dust', 'wall', 18, 14, mothDust),
];
