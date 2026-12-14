// wall decals: see the roster in _extras_a.mjs
import { D, ST, HL, DP, GR, LF, WD, BK, IR, EA, MB, CL, CP, GL, WX, hash, blob, hl, vl, rc, over, lineC, runV } from './_extras_kit.mjs';

const crack = (img) => {
  let x = 6; const lip = [];
  for (let y = 0; y < 40; y++) { if (y > 1 && hash(y, 2, 5) > 0.62) x += hash(y, 3, 5) > 0.5 ? 1 : -1; x = Math.max(2, Math.min(9, x));
    img.px(x, y, HL[1]); if (y > 8 && y < 30) img.px(x - 1, y, HL[2]); img.px(x + 1, y, y % 5 < 3 ? HL[6] : HL[5]); lip.push(x); }
  const bx0 = lip[17]; for (let k = 1; k < 7; k++) { img.px(bx0 + k, 17 + k, HL[1]); img.px(bx0 + k, 16 + k, HL[5]); if (k < 6) img.px(bx0 + k + 1, 17 + k, HL[2]); }
  rc(img, 4, 0, 3, 1, HL[2]); };
const brick = (img, x0, y0, x1, y1, ok) => {
  for (let y = y0; y <= y1; y++) { const c = Math.floor((y - y0) / 4), j = (y - y0) % 4, off = (c % 2) * 5;
    for (let x = x0; x <= x1; x++) { if (!ok(x, y)) continue; const i = (x - x0 + off) % 10; let t = HL[4];
      if (j === 3) t = ST[3]; else if (i === 9) t = ST[3]; else if (j === 0) t = HL[5]; else if (hash(Math.floor((x - x0 + off) / 10), c, 4) > 0.7) t = HL[3];
      img.px(x, y, t); } } };
const patch = (img) => {
  const inn = (x, y) => { const u = (x + 0.5 - 14) / 11.5, v = (y + 0.5 - 12) / 9.5, a = Math.atan2(v, u), r = Math.hypot(u, v) / (0.78 + 0.3 * hash(Math.round(a * 3), 5, 3)); return r < 1; };
  for (let y = 0; y < 24; y++) for (let x = 0; x < 28; x++) { if (!inn(x, y)) continue; img.px(x, y, HL[4]); }
  brick(img, 0, 0, 27, 23, (x, y) => inn(x, y) && inn(x - 1, y) && inn(x, y - 1) && inn(x + 1, y + 1));
  // the broken plaster lip round the hole: lit above and right, shadow below-left
  for (let y = 0; y < 24; y++) for (let x = 0; x < 28; x++) if (!inn(x, y)) { if (inn(x - 1, y) || inn(x, y + 1)) img.px(x, y, HL[6]); else if (inn(x + 1, y) || inn(x, y - 1)) img.px(x, y, HL[2]); }
  for (let y = 0; y < 24; y++) for (let x = 0; x < 28; x++) if (img.a(x, y) && inn(x, y) && !inn(x, y - 1)) img.px(x, y, HL[2]); };
const limePeel = (img) => {
  blob(img, 15, 10, 13, 8.5, 4, (x, y, d, u, v) => img.px(x, y, d > 0.84 ? HL[2] : v < -0.2 && u > 0 ? HL[4] : HL[3]), 0.42);
  blob(img, 12, 8, 6, 4, 9, (x, y, d, u, v) => img.px(x, y, d > 0.7 ? HL[2] : HL[1]), 0.4);
  for (const [x, y, w] of [[5, 17, 6], [13, 18, 7], [22, 14, 5]]) { hl(img, x, y, w, HL[7]); hl(img, x + 1, y + 1, w - 2, HL[6]); hl(img, x, y + 2, w - 1, HL[1]); }
  hl(img, 3, 8, 5, HL[6]); hl(img, 24, 6, 4, HL[6]); };
const damp = (img) => {
  for (let x = 0; x < 26; x++) { const top = 6 + Math.round(2 * Math.sin(x / 4.1) + 1.5 * hash(x >> 2, 3) + Math.max(0, 3 - Math.min(x, 25 - x)) * 2);
    for (let y = top; y < 30; y++) { const d = y - top; img.px(x, y, d < 1 ? HL[6] : d < 4 ? HL[4] : y < 22 ? HL[3] : HL[2]); }
  }
  for (const [x, y, w, h] of [[5, 16, 4, 3], [15, 19, 6, 2], [10, 24, 5, 3]]) { rc(img, x, y, w, h, HL[2]); hl(img, x + 1, y, w - 2, HL[1]); }
  for (let x = 2; x < 24; x += 5) { hl(img, x, 29, 3, HL[1]); } };
const soot = (img) => {
  for (let y = 0; y < 24; y++) { const v = y / 23, hw = 2.2 + (1 - v) * 7.5 + 0.9 * Math.sin(y * 0.9);
    for (let x = 0; x < 20; x++) { const d = Math.abs(x + 0.5 - 10) / hw; if (d > 1) continue; const core = d < 0.4 + 0.25 * v;
      if (core) img.px(x, y, v > 0.6 ? DP[1] : DP[2]); else if (d < 0.78) img.px(x, y, DP[2 + (v < 0.3 ? 1 : 0)]); else if ((x + y) % 2 === 0) img.px(x, y, DP[3]); } } };
const streaks = (img) => {
  for (let x = 0; x < 24; x++) { const t = 1 + (hash(x >> 1, 2) > 0.5 ? 1 : 0); hl(img, x, 0, 1, HL[2]); img.px(x, 1, HL[3]); if (t > 1) img.px(x, 2, HL[3]); }
  for (const [x, w, len, s] of [[2, 2, 30, 1], [7, 1, 18, 2], [11, 3, 42, 3], [17, 2, 24, 4], [21, 1, 12, 5]])
    runV(img, x, 2, len, w, (j, i, L) => (j > L - 4 ? (i === 0 && j % 2 === 0 ? HL[3] : 0) : i === w - 1 ? HL[4] : HL[3]), 1, s); };
const poster = (img) => {
  const edge = (x) => 22 - Math.round(1.5 * hash(x, 3, 2)) - (x > 11 ? Math.round((x - 11) * 0.9) : 0);
  for (let x = 0; x < 18; x++) for (let y = 0; y < edge(x); y++) img.px(x, y, y === 0 || x === 17 ? WX[2] : x === 0 ? WX[0] : WX[1]);
  rc(img, 3, 2, 12, 3, HL[1]); hl(img, 4, 3, 3, WX[1]); hl(img, 9, 3, 4, WX[1]);
  // a bell cut
  for (const [y, a, b] of [[6, 8, 9], [7, 7, 10], [8, 7, 10], [9, 6, 11], [10, 6, 11], [11, 5, 12]]) hl(img, a, y, b - a + 1, HL[1]); hl(img, 8, 12, 2, HL[1]);
  for (let k = 0; k < 4; k++) { const y = 14 + k * 2, e = edge(3); const w = k === 3 ? 6 : 11; if (y < edge(3 + w)) hl(img, 3, y, w, HL[2]); }
  rc(img, 6, 0, 5, 2, WX[0]); hl(img, 7, 0, 3, WX[2]); };
const pennant = (img) => {
  for (let x = 0; x < 28; x++) { const y = Math.round(1.6 * Math.sin(Math.PI * x / 27)); img.px(x, y, BK[3]); if (x % 3 === 0) img.px(x, y + 1, BK[1]); }
  const cloth = (x0, R, torn) => { for (let j = 0; j < 12; j++) { const hw = 6 - j * 0.5 - (torn && j > 7 ? 0 : 0); for (let i = 0; i < 12; i++) { const u = i - 5.5; if (Math.abs(u) > hw) continue; if (torn && u > 1 && j > 5 && (j - 5) * 0.9 > 6 - u) continue;
        const y = 3 + j; img.px(x0 + i, y, j === 0 ? R[3] : u > 1 ? R[3] : u < -2 ? R[1] : R[2]); } } };
  cloth(3, CP, false); cloth(16, GL, true);
  for (const [x, y] of [[20, 13], [21, 14]]) hl(img, x, y, 2, GL[1]); };
const sillMoss = (img) => {
  for (let x = 1; x < 27; x++) { const top = 3 - (x > 6 && x < 22 ? 1 : 0) - (hash(x >> 1, 4) > 0.7 ? 1 : 0); for (let y = top; y < 6; y++) img.px(x, y, y === top ? GR[4] : y === 5 ? GR[1] : GR[3]); }
  for (const [x, len] of [[4, 2], [9, 3], [15, 2], [20, 3], [24, 2]]) for (let j = 0; j < len; j++) { img.px(x, 6 + j, j === len - 1 ? GR[2] : GR[3]); img.px(x + 1, 6 + j, GR[1]); } };
const lf = (img, x, y, k) => { hl(img, x + 1, y, 2, GR[4]); hl(img, x, y + 1, 4, k ? GR[3] : GR[4]); img.px(x + 3, y + 1, GR[3]); hl(img, x + 1, y + 2, 2, LF[3]); };
const ivy = (img) => {
  let x = 18; const pts = [];
  for (let y = 39; y >= 0; y--) { if (hash(y, 4, 6) > 0.7) x += hash(y, 5, 6) > 0.5 ? 1 : -1; x = Math.max(15, Math.min(20, x)); img.px(x, y, BK[3]); img.px(x + 1, y, BK[1]); pts.push([x, y]); }
  lineC(img, 17, 36, 4, 33, BK[3]); lineC(img, 16, 24, 8, 17, BK[3]); lineC(img, 19, 12, 22, 5, BK[3]);
  for (const [lx, ly, k] of [[1, 31, 0], [5, 29, 1], [9, 32, 0], [12, 28, 1], [3, 34, 1], [14, 35, 0], [8, 20, 0], [11, 15, 1], [5, 16, 1], [13, 21, 0], [16, 18, 1], [19, 6, 0], [20, 1, 1], [14, 10, 0], [21, 10, 1], [16, 30, 0], [18, 26, 1], [17, 3, 0], [11, 25, 0]]) lf(img, lx, ly, k); };
const web = (img) => {
  const spokes = [[0, 19], [5, 19], [10, 16], [14, 11], [18, 6], [19, 0]];
  for (const [x, y] of spokes) lineC(img, 0, 0, x, y, MB[4]);
  for (const r of [5, 9, 13, 17]) for (let k = 0; k + 1 < spokes.length; k++) { const a = spokes[k], b = spokes[k + 1], p = (s) => { const l = Math.hypot(s[0], s[1]); return [s[0] / l * r, s[1] / l * r]; }; const A = p(a), B = p(b);
    lineC(img, Math.round(A[0]), Math.round(A[1]), Math.round((A[0] + B[0]) / 2 - 0.6), Math.round((A[1] + B[1]) / 2 - 0.6), MB[3]); lineC(img, Math.round((A[0] + B[0]) / 2 - 0.6), Math.round((A[1] + B[1]) / 2 - 0.6), Math.round(B[0]), Math.round(B[1]), MB[3]); }
  rc(img, 0, 0, 3, 2, MB[2]); };
const birdLime = (img) => {
  blob(img, 7, 3, 6, 2.6, 4, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? MB[4] : v < -0.2 ? MB[7] : MB[6]), 0.4);
  for (const [x, len] of [[4, 11], [8, 15], [11, 7]]) runV(img, x, 4, len, 2, (j, i, L) => (j > L - 3 ? (i ? 0 : MB[5]) : i ? MB[5] : MB[6]), 0, x);
  hl(img, 7, 3, 3, MB[4]); };
const scrape = (img) => {
  for (const [x, y, w, s] of [[1, 2, 14, 1], [4, 6, 10, 2], [2, 10, 16, 3], [8, 13, 8, 4]]) for (let i = 0; i < w; i++) { const yy = y + (i > w * 0.55 ? 1 : 0); img.px(x + i, yy, i < 2 || i > w - 3 ? HL[2] : HL[1]); if (i % 7 !== 3) img.px(x + i, yy + 1, HL[6]); }
  rc(img, 15, 3, 3, 2, HL[7]); rc(img, 13, 8, 3, 2, HL[6]); };
const tally = (img) => {
  for (const y0 of [0, 8]) for (const g of [0, 8]) { for (let k = 0; k < 4; k++) { const x = g + k * 2, L = 6 - ((k + g + y0) % 3 === 0 ? 1 : 0); vl(img, x, y0 + 1, L, k % 2 ? MB[5] : MB[6]); }
      if (g === 0 || y0 === 0) lineC(img, g - 1, y0 + 5, g + 7, y0 + 2, MB[6]); }
  hl(img, 9, 12, 6, MB[4]); };
export const ITEMS_B = [
  D('plaster_crack', 'Plaster crack, branching, lit lip', 'wall', 12, 40, crack),
  D('plaster_patch', 'Plaster broken away to bare brick', 'wall', 28, 24, patch),
  D('lime_peel', 'Lime wash peeling in flakes', 'wall', 30, 22, limePeel),
  D('damp_stain', 'Rising damp with a salt tide line', 'wall', 26, 30, damp),
  D('soot_plume', 'Soot above a lantern', 'wall', 20, 24, soot),
  D('rain_streaks', 'Rain streaks running from a sill', 'wall', 24, 44, streaks),
  D('bill_poster', 'Torn bill poster with a bell cut', 'wall', 18, 24, poster),
  D('torn_pennant', 'Festival pennants on a cord, one torn', 'wall', 28, 16, pennant),
  D('sill_moss', 'Moss on a sill', 'wall', 28, 8, sillMoss),
  D('ivy_corner', 'Ivy climbing a corner', 'wall', 24, 40, ivy),
  D('cobweb_corner', 'Cobweb in an eave corner', 'wall', 20, 20, web),
  D('bird_lime', 'Bird lime under a ledge', 'wall', 14, 20, birdLime),
  D('hub_scrape', 'Cart hub scrapes on a corner', 'wall', 20, 16, scrape),
  D('chalk_tally', 'Chalk tally marks from a shop', 'wall', 16, 14, tally),
];
