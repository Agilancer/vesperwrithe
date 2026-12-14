// trim: see the roster in _extras_a.mjs
import { Img, D, ST, DP, GR, LF, MS, IC, WX, MB, IR, RS, WD, VG, block, hash, idx, run, runV, bead, mossCap, done, OL } from './_extras_kit.mjs';

const vjoint = (img, x, y0, y1, c = ST[1]) => { for (let y = y0; y <= y1; y++) img.px(x, y, c); };
const coping = (img) => {
  block(img, 0, 3, 48, 10, ST, 3, { hi: 2 }); for (const x of [15, 32]) { vjoint(img, x, 4, 12); img.px(x + 1, 4, ST[5]); }
  for (let x = 1; x < 47; x++) { img.px(x, 4, x > 32 ? ST[6] : ST[5]); }   // lit top face of the slab
  for (let y = 9; y < 13; y++) for (let x = 1; x < 47; x++) if (img.a(x, y)) img.px(x, y, y === 9 ? ST[2] : ST[2]);
  for (let x = 0; x < 48; x++) { const wob = hash(x >> 2, 3) > 0.6 ? 1 : 0; img.px(x, 8 + wob, WX[0]); if (x % 5 < 3) img.px(x, 7 + wob, WX[0]); }
  for (let x = 0; x < 48; x++) { img.px(x, 13, DP[1]); if (hash(x >> 1, 5) > 0.5) img.px(x, 14, DP[1]); }
  for (const x of [8, 24, 39]) { img.px(x, 14, IC[5]); img.px(x, 15, IC[3]); }
  img.px(0, 3, 0); img.px(47, 3, 0); img.px(0, 12, 0); img.px(1, 12, ST[1]); img.px(46, 3, 0); img.px(46, 2, 0);
  mossCap(img, 4, 20, 2, 2, 0.8); mossCap(img, 34, 44, 5, 2, 0.7); };
const nosing = (img) => {
  for (let x = 0; x < 48; x++) { const top = 1 + Math.round(2 * Math.sin(Math.PI * (x + 0.5) / 48)), r = (y) => y - top;
    for (let y = top; y < 9; y++) { const j = y - top; img.px(x, y, j === 0 ? ST[6] : j === 1 ? ST[5] : y < 6 ? ST[4] : y < 8 ? ST[3] : ST[2]); } }
  for (const x of [12, 36]) vjoint(img, x, 3, 8, ST[1]);
  for (let x = 17; x < 31; x++) { const top = 1 + Math.round(2 * Math.sin(Math.PI * (x + 0.5) / 48)); img.px(x, top, x % 5 < 3 ? IC[4] : IC[2]); img.px(x, top + 1, IC[1]); }
  for (let x = 0; x < 48; x++) img.px(x, 9, hash(x >> 1, 2) > 0.4 ? ST[1] : 0);
  img.px(0, 1, 0); img.px(47, 1, 0); img.px(47, 2, 0); img.px(0, 2, ST[4]); img.px(46, 8, ST[1]); img.px(1, 8, ST[1]); };
const lipWet = (img) => {
  block(img, 0, 2, 44, 7, ST, 3, { hi: 2 }); for (let x = 1; x < 43; x++) img.px(x, 3, ST[5]);
  for (let y = 2; y < 9; y++) for (let x = 29; x < 34; x++) img.px(x, y, y < 4 ? 0 : x < 31 ? DP[1] : DP[2]);
  for (let x = 28; x < 35; x++) { img.px(x, 2, ST[6]); img.px(x, 3, x > 28 && x < 34 ? IC[4] : ST[5]); }
  run(img, 30, 4, 3, IC[3]);
  for (let y = 9; y < 16; y++) { const w = y < 11 ? 3 : y < 13 ? 2 : 1; for (let x = 31 - w; x < 33 + w; x++) img.px(x, y, DP[2]); }
  for (let y = 9; y < 16; y++) if (y % 4 !== 3) { img.px(31, y, IC[5]); img.px(32, y, IC[3]); }
  img.px(27, 9, DP[2]); img.px(36, 9, DP[2]); img.px(27, 10, DP[1]); img.px(36, 10, DP[1]);
  for (let x = 0; x < 44; x++) img.px(x, 8, ST[2]); vjoint(img, 14, 4, 7); vjoint(img, 42, 4, 7, ST[2]);
  mossCap(img, 2, 22, 3, 2, 0.6); };
const plankEdge = (img) => {
  for (let y = 0; y < 8; y++) for (let x = 0; x < 48; x++) { let t = 2; if (y === 0) t = 4; else if (y === 1) t = 3; else if (y > 5) t = 1; if (hash((x + 3) >> 3, y, 4) > 0.9) t -= 1; img.px(x, y, WD[t]); }
  for (let k = 0; k < 14; k++) { const x = Math.floor(hash(k, 1, 6) * 46), y = 2 + Math.floor(hash(k, 2, 6) * 4), n = 3 + Math.floor(hash(k, 3, 6) * 5); for (let i = 0; i < n; i++) if (x + i < 48) img.px(x + i, y, WD[y > 4 ? 0 : 1]); }
  for (const x of [18, 37]) { vjoint(img, x, 0, 7, WD[0]); img.px(x + 1, 1, WD[3]); }
  for (let y = 8; y < 12; y++) for (let x = 3; x < 45; x++) img.px(x, y, y === 8 ? WD[0] : y === 9 ? WD[1] : WD[0]);   // the stringer under it, in shade
  for (const x of [8, 27, 43]) { img.px(x, 3, IR[5]); img.px(x + 1, 3, IR[3]); img.px(x, 4, IR[2]); img.px(x + 1, 4, RS[0]); img.px(x + 1, 5, RS[0]); img.px(x + 1, 6, RS[0]); }
  for (let x = 0; x < 48; x++) if (hash(x >> 1, 7) > 0.5) img.px(x, 7, WD[1]);
  run(img, 1, 11, 6, GR[1]); run(img, 40, 11, 5, GR[1]); run(img, 40, 10, 3, GR[2]); run(img, 1, 10, 3, GR[2]);
  mossCap(img, 0, 6, 4, 2, 1); mossCap(img, 41, 47, 6, 2, 1); img.px(24, 12, IC[5]); };
const ironAngle = (img) => {
  for (let y = 2; y < 46; y++) for (let x = 0; x < 8; x++) img.px(x, y, x < 5 ? (x === 0 ? IR[2] : IR[3]) : x === 7 ? IR[5] : IR[4]);
  for (let x = 0; x < 8; x++) { img.px(x, 1, IR[5]); img.px(x, 2, x < 5 ? IR[4] : IR[5]); img.px(x, 46, IR[1]); }
  img.px(0, 1, 0); img.px(7, 0, 0); img.px(1, 0, IR[4]); run(img, 1, 0, 6, IR[5]);
  for (const y of [8, 20, 32, 42]) { img.px(2, y, IR[5]); img.px(3, y, IR[4]); img.px(2, y + 1, IR[2]); img.px(3, y + 1, IR[1]); img.px(6, y, IR[5]); img.px(6, y + 1, IR[2]);
    runV(img, 2, y + 2, 5 + (y & 3), 2, (j, i) => (j > 3 ? (i ? 0 : RS[0]) : i ? RS[0] : RS[1]), 0, y); }
  for (let y = 2; y < 46; y++) if (y % 12 === 4) { img.px(0, y, IR[1]); img.px(1, y, IR[1]); }
  for (let y = 3; y < 46; y += 5) img.px(5, y, IR[2]); };
const mossFringe = (img) => {
  block(img, 0, 5, 48, 5, ST, 3, { hi: 2 }); for (let x = 1; x < 47; x++) img.px(x, 6, ST[4]);
  for (const x of [11, 29]) vjoint(img, x, 6, 9);
  for (const [cx, w, h, s] of [[6, 9, 5, 1], [18, 7, 4, 2], [27, 6, 3, 3], [37, 11, 5, 4], [45, 5, 3, 5]]) for (let i = 0; i < w; i++) { const t = Math.sin((i + 0.5) / w * Math.PI), hh = Math.max(1, Math.round(h * Math.sqrt(t)));
    for (let j = 0; j < hh; j++) img.px(cx - (w >> 1) + i, 5 - j, j === hh - 1 ? GR[4] : j > hh - 3 && i > w / 2 ? GR[4] : j === 0 ? GR[2] : GR[3]); }
  for (let x = 1; x < 47; x++) { if (hash(x >> 1, 2, 6) < 0.45) continue; const len = 2 + Math.floor(hash(x, 8, 4) * 4); for (let j = 0; j < len; j++) img.px(x, 10 + j, j === len - 1 ? LF[3] : j & 1 ? GR[2] : GR[3]); } };
const drainSlot = (img) => {
  for (let x = 0; x < 36; x++) { img.px(x, 1, ST[5]); img.px(x, 2, ST[4]); }
  for (let y = 3; y < 6; y++) for (let x = 2; x < 34; x++) img.px(x, y, y === 3 ? DP[1] : DP[0]);
  for (let x = 4; x < 32; x++) if (x % 6 < 4) img.px(x, 5, IC[0]);
  for (const x of [8, 14, 20, 26]) for (let y = 2; y < 6; y++) img.px(x, y, y === 2 ? IR[5] : y === 5 ? IR[2] : IR[4]);
  for (let x = 2; x < 34; x++) { img.px(x, 6, ST[2]); }
  for (let x = 0; x < 3; x++) for (let y = 3; y < 6; y++) img.px(x, y, ST[2]); img.px(34, 3, ST[3]); img.px(35, 3, ST[4]);
  run(img, 0, 0, 36, 0); for (let x = 3; x < 34; x += 4) img.px(x, 0, DP[2]);
  for (const [x, w] of [[0, 5], [30, 6]]) { run(img, x, 7, w, DP[2]); run(img, x + 1, 6, w - 2, DP[2]); } };
const ropeRail = (img) => {
  const post = (x) => { for (let y = 3; y < 31; y++) { img.px(x, y, IR[3]); img.px(x + 1, y, IR[4]); img.px(x + 2, y, y % 9 === 4 ? IR[2] : IR[3]); }
    for (let y = 3; y < 31; y++) img.px(x + 2, y, IR[2]); for (let y = 3; y < 31; y++) img.px(x + 1, y, IR[5 - (y % 13 === 0 ? 1 : 0)]);
    img.px(x, 2, IR[4]); img.px(x + 1, 1, IR[5]); img.px(x + 2, 2, IR[3]); img.px(x - 1, 3, IR[3]); img.px(x + 3, 3, IR[1]); img.px(x - 1, 4, IR[3]); img.px(x + 3, 4, IR[2]); img.px(x - 1, 5, IR[4]); img.px(x + 3, 5, IR[2]);
    for (let i = -2; i < 5; i++) { img.px(x + i, 31, i > 3 ? IR[1] : IR[4]); img.px(x + i, 32, IR[2]); img.px(x + i, 33, DP[1]); } img.px(x - 1, 31, IR[5]); };
  post(2); post(51);
  for (let x = 4; x < 52; x++) { const t = (x - 4) / 47, y = Math.round(5 + 6 * Math.sin(Math.PI * t)); img.px(x, y, (x >> 1) & 1 ? WX[1] : WX[0]); img.px(x, y + 1, (x >> 1) & 1 ? WX[0] : DP[2]); img.px(x, y + 2, DP[1]); }
  for (let j = 0; j < 3; j++) for (const x of [4, 5, 50, 51]) img.px(x, 6 + j + (x > 30 ? 0 : 0), IR[1]); img.px(26, 14, IC[5]); img.px(26, 15, IC[3]); img.px(40, 14, IC[3]); };
const limeFringe = (img) => {
  block(img, 0, 0, 40, 5, ST, 3, { hi: 2 }); for (let x = 1; x < 39; x++) img.px(x, 1, ST[4]); vjoint(img, 13, 2, 4); vjoint(img, 29, 2, 4);
  for (let x = 0; x < 40; x++) { if (hash(x >> 1, 4, 5) < 0.2) continue; img.px(x, 5, MB[3]); }
  for (const [x, len, w] of [[2, 4, 3], [7, 9, 3], [13, 5, 2], [18, 12, 3], [24, 6, 2], [28, 10, 3], [34, 5, 2], [37, 8, 2]]) for (let j = 0; j < len; j++) { const ww = Math.max(1, Math.round(w * (1 - j / len) + 0.4)); for (let i = 0; i < ww; i++) img.px(x + i, 6 + j, i === ww - 1 && ww > 1 ? MB[6] : j > len - 3 ? MB[4] : MB[5]); if (ww > 1) img.px(x, 6 + j, MB[3]); }
  img.px(20, 18, IC[5]); img.px(30, 17, IC[5]); img.px(20, 17, MB[4]); };
const grateTrim = (img) => {
  for (let x = 0; x < 44; x++) { img.px(x, 0, IR[5]); img.px(x, 1, IR[4]); img.px(x, 2, IR[3]); img.px(x, 3, IR[1]); }
  for (let x = 2; x < 42; x += 4) for (let y = 4; y < 11; y++) { img.px(x, y, y < 9 ? IR[3] : IR[2]); img.px(x + 1, y, y < 9 ? IR[4] : IR[3]); }
  for (let x = 0; x < 44; x++) { img.px(x, 11, IR[3]); img.px(x, 12, IR[2]); }
  for (const x of [1, 41]) for (let y = 4; y < 14; y++) { img.px(x, y, IR[3]); img.px(x + 1, y, IR[4]); }
  for (const x of [8, 25, 33]) { img.px(x, 1, RS[0]); img.px(x + 1, 1, RS[1]); runV(img, x, 4, 4, 1, () => RS[0], 0, x); }
  img.px(15, 1, IR[5]); img.px(16, 1, IR[5]); img.px(0, 0, 0); img.px(43, 0, 0); };
const gutter = (img) => {
  for (let x = 0; x < 48; x++) { img.px(x, 0, IR[2]); img.px(x, 1, IR[5]); img.px(x, 2, IR[4]); img.px(x, 3, IR[4]); img.px(x, 4, IR[3]); img.px(x, 5, IR[3]); img.px(x, 6, IR[2]); img.px(x, 7, IR[1]); }
  for (const x of [0, 46]) for (let y = 1; y < 8; y++) img.px(x + (x ? 1 : 0), y, x ? IR[5] : IR[2]);
  for (const x of [10, 26, 42]) { for (let y = 8; y < 13; y++) { img.px(x, y, IR[3]); img.px(x + 1, y, IR[4]); } img.px(x - 1, 7, IR[2]); img.px(x + 2, 7, IR[2]); img.px(x, 13, IR[2]); }
  for (const [x, w] of [[16, 5], [34, 4]]) { run(img, x, 7, w, VG[1]); run(img, x, 8, w - 2, VG[0]); run(img, x + 1, 9, 2, VG[0]); }
  for (let x = 36; x < 46; x++) { img.px(x, 4, x % 4 < 2 ? IC[2] : IR[3]); }
  img.px(47, 8, IC[5]); img.px(47, 9, IC[3]); img.px(47, 11, IC[5]); img.px(47, 12, IC[3]); };
const rivetBand = (img) => {
  for (let y = 0; y < 8; y++) for (let x = 0; x < 48; x++) img.px(x, y + 1, y === 0 ? IR[5] : y < 3 ? IR[4] : y < 6 ? IR[3] : y < 7 ? IR[2] : IR[1]);
  vjoint(img, 23, 1, 8, IR[1]); vjoint(img, 24, 1, 8, IR[4]); for (let y = 1; y < 9; y++) if (y < 3) img.px(24, y, IR[5]);
  for (let x = 3; x < 48; x += 6) { if (x === 21 || x === 27) continue; for (const y of [3, 6]) { img.px(x, y, IR[5]); img.px(x + 1, y, IR[4]); img.px(x, y + 1, IR[2]); img.px(x + 1, y + 1, IR[1]); } }
  for (const x of [9, 33, 45]) { runV(img, x, 9, 1, 2, () => RS[0], 0, x); img.px(x, 10, RS[0]); }
  img.px(0, 1, 0); img.px(47, 1, 0); img.px(0, 8, 0); img.px(47, 8, 0); };

export const ITEMS_C = [
  D('coping_tide', 'waterline coping with a tide mark', 'floor', 48, 16, coping), D('nosing_worn', 'a stone nosing worn into a dip', 'floor', 48, 10, nosing),
  D('lip_wet', 'a wet lip with a notch and a falling thread', 'floor', 44, 16, lipWet), D('plank_edge', 'the black oak edge of a plank deck', 'floor', 48, 12, plankEdge),
  D('iron_angle', 'an iron angle guarding a corner', 'wall', 8, 48, ironAngle), D('moss_fringe', 'a mossy ledge edge with a fringe', 'wall', 48, 14, mossFringe),
  D('drain_slot', 'a drain slot barred with iron', 'floor', 36, 8, drainSlot), D('rope_rail', 'a rope rail between iron stanchions', 'floor', 54, 34, ropeRail),
  D('lime_fringe', 'a lime drip fringe under a ledge', 'wall', 40, 18, limeFringe), D('grate_trim', 'the framed edge of a grating walk', 'floor', 44, 14, grateTrim),
  D('gutter_run', 'an iron gutter on brackets', 'wall', 48, 14, gutter), D('rivet_band', 'a riveted iron band', 'wall', 48, 10, rivetBand),
];
