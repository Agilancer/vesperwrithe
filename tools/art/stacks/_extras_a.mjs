// EXTRAS ROSTER (48) -- the Long Library's dressing
// decals A (_extras_a): ink_spill 30x20 floor | ink_blot 14x16 wall | ink_runs 18x38 ink running down a board | ink_splash 26x14 spatter
//   page_torn 22x26 a torn sheet | page_scrap 14x10 floor | page_drift 48x14 a drift of loose pages (floor) | quill_dropped 32x10 floor
//   dust_corner 30x12 floor | web_corner 30x30 | web_hang 28x34 torn web hung with dust | water_stain 30x40 tide-ringed
// decals B (_extras_b): mould_wall 28x24 | wax_drips 14x30 | wax_pool 18x8 floor | worm_board 40x14 | scorch 26x26 | scratch_marks 22x16
//   ribbon_hang 8x34 | gnaw_corner 20x20 | chalk_number 24x12 | ink_prints 40x8 floor | worm_frass 16x8 floor | moth_dust 18x14
// trim (_extras_c): cap_shelf, cap_pilaster, pilaster_top, skirting, door_frame, lintel, bracket, ladder_rail_end, gallery_post, newel, cornice_return, fascia
// columns + lights (_extras_d): pier_oak, col_iron_stack, pier_stone, post_spiral, pier_niche, post_banded | lamp_wall, lamp_hang, lamp_reading, sconce_candle, taper_stand, lantern_hook
import { Img, D, WX, OK, SK, ST, ER, IR, HL, BZ, hash, blob, inkBlob, paper, done, OL, lerp } from './_extras_kit.mjs';

const inkSpill = (img) => {
  inkBlob(img, 14, 10, 12, 6.5, 3, 0.4);
  for (const [x, y, r] of [[27, 4, 1], [3, 16, 1], [25, 16, 1], [8, 2, 0]]) { img.px(x, y, SK[2]); if (r) { img.px(x + 1, y, SK[1]); img.px(x, y - 1, SK[5]); img.px(x + 1, y + 1, SK[0]); } else img.px(x, y, SK[1]); }
  img.px(6, 4, SK[1]); img.px(7, 3, SK[1]); img.px(23, 18, SK[1]); };
const inkBlot = (img) => { inkBlob(img, 7, 5.5, 5.5, 4.5, 8, 0.4); for (let j = 0; j < 6; j++) { img.px(6, 9 + j, j < 4 ? SK[1] : SK[2]); img.px(7, 9 + j, SK[0]); } img.px(6, 15, SK[2]); img.px(6, 14, SK[5]); img.px(6, 8, SK[1]); img.px(7, 8, SK[1]); img.px(1, 10, SK[1]); img.px(12, 2, SK[1]); };
const inkRuns = (img) => {
  inkBlob(img, 9, 4, 8, 3.2, 5, 0.35);
  for (const [x, len, w] of [[4, 22, 2], [9, 34, 2], [14, 16, 1]]) { for (let j = 0; j < len; j++) { const ww = j > len - 5 ? 1 : w, dx = (j > 12 && x === 9 ? (j > 24 ? 0 : 0) : 0); for (let i = 0; i < ww; i++) img.px(x + dx + i, 5 + j, SK[i === 0 && ww > 1 ? 2 : 1]); if (ww > 1 && j % 7 < 3) img.px(x + 1, 5 + j, SK[4]); }
    for (const [dx, dy] of [[-1, 0], [0, 0], [1, 0]]) img.px(x + dx + (w > 1 ? 0 : 0), 5 + len + dy, dx === 0 ? SK[2] : SK[0]); img.px(x, 4 + len, SK[5]); } };
const inkSplash = (img) => {
  inkBlob(img, 13, 7, 4, 3, 2, 0.3);
  for (const [x, y, s] of [[3, 4, 2], [7, 2, 1], [6, 10, 2], [20, 3, 2], [23, 8, 1], [19, 11, 1], [10, 12, 1], [16, 1, 1], [1, 8, 1], [24, 12, 1]]) { img.px(x, y, SK[1]); if (s > 1) { img.px(x + 1, y, SK[2]); img.px(x, y + 1, SK[0]); img.px(x + 1, y - 1, SK[4]); } }
  for (let i = 0; i < 4; i++) { img.px(8 + i, 5 - (i >> 1), SK[1]); img.px(16 + i, 8 + (i >> 1), SK[1]); } };
const pageTorn = (img) => {
  const pts = [[1, 0], [18, 0], [19, 3], [18, 6], [20, 9], [19, 13], [21, 16], [18, 19], [19, 22], [15, 21], [12, 24], [9, 22], [6, 25], [3, 22], [1, 23]];
  paper(img, pts, { seed: 4 }); for (let y = 0; y < 25; y++) if (hash(y, 3) > 0.5 && img.a(1, y)) img.px(1, y, WX[1]);
  img.hline(1, 6, 14, WX[1]); for (let i = 0; i < 4; i++) img.px(4 + i, 4 + i, WX[1]);   // a crease and a curled corner
  for (let i = 0; i < 4; i++) for (let j = 0; j <= i; j++) if (img.a(18 - j, i)) img.px(18 - j, i, j === i ? WX[0] : WX[2]);
  for (const [x, y] of [[6, 7], [7, 7], [7, 8]]) img.px(x, y, SK[1]);   // an ink thumb on it
  done(img); };
const pageScrap = (img) => { paper(img, [[1, 2], [6, 0], [12, 1], [13, 5], [10, 8], [5, 9], [2, 7]], { seed: 9 }); img.px(12, 1, WX[0]); done(img); };
const pageDrift = (img) => {
  paper(img, [[1, 8], [12, 4], [26, 6], [27, 12], [12, 13], [2, 12]], { seed: 2, t: 1 });
  paper(img, [[10, 5], [22, 1], [34, 3], [33, 9], [21, 10], [11, 9]], { seed: 5, t: 2 });
  paper(img, [[26, 7], [38, 4], [46, 7], [47, 12], [36, 13], [27, 12]], { seed: 7, t: 2 });
  paper(img, [[17, 8], [24, 7], [29, 10], [27, 13], [18, 13]], { seed: 3, t: 3, lines: false });
  img.px(40, 5, SK[1]); img.px(41, 5, SK[1]); img.px(41, 6, SK[1]); done(img); };
const quill = (img) => {
  const x0 = 4, y0 = 7, x1 = 29, y1 = 3;
  for (let x = 8; x < 30; x++) { const t = (x - x0) / (x1 - x0), cy = y0 + (y1 - y0) * t, w = Math.round(3.2 * Math.sin(Math.min(1, (x - 8) / 21) * 3.0 + 0.1) + 0.3);
    for (let j = 1; j <= w; j++) { const up = Math.round(cy) - j, dn = Math.round(cy) + j; img.px(x, up, (x + j) % 3 ? WX[2] : WX[1]); img.px(x, dn, (x + j) % 3 ? WX[1] : WX[0]); } if (x > 24) img.px(x, Math.round(cy) - 2, WX[0]); }
  for (let x = 3; x < 30; x++) { const t = (x - x0) / (x1 - x0); img.px(x, Math.round(y0 + (y1 - y0) * t), x < 9 ? WX[2] : WX[1]); }
  img.px(2, 8, IR[1]); img.px(3, 8, IR[2]); img.px(2, 9, SK[2]); img.px(1, 9, SK[1]); img.px(3, 7, WX[1]); done(img); };
const dustCorner = (img) => {
  for (let x = 0; x < 30; x++) { const h = Math.max(0, Math.round(7 * Math.pow(Math.max(0, 1 - Math.abs(x - 12) / 13), 1.4) + (hash(x, 2) > 0.7 ? 1 : 0))); for (let j = 0; j < h + 1; j++) { const y = 11 - j; img.px(x, y, j === h ? ST[3] : j > h - 2 ? ST[5] : hash(x >> 1, y, 4) > 0.5 ? ST[4] : ST[3]); } }
  for (const [x, y] of [[9, 5], [10, 4], [15, 6], [20, 8]]) img.px(x, y, ST[6]); for (let i = 0; i < 6; i++) img.px(21 + i, 10 - (i > 3 ? 1 : 0) - (i & 1 ? 0 : 0), ST[4]);
  for (const [x, y] of [[4, 5], [5, 4], [6, 4], [5, 5]]) img.px(x, y, ST[4]);   // a clump of fluff
  img.px(5, 3, ST[5]); img.px(3, 6, ST[3]); for (let x = 0; x < 30; x++) if (img.a(x, 11) && hash(x, 8) > 0.3) img.px(x, 11, ST[2]); };
function webImg(w, h, o = {}) {
  const img = new Img(w, h), n = o.rays ?? 5, rad = o.rad ?? Math.min(w, h) - 1, seed = o.seed ?? 1, R = [ST[5], ST[4]];
  const P = (k, r) => [Math.round(Math.cos(k / (n - 1) * Math.PI / 2) * r), Math.round(Math.sin(k / (n - 1) * Math.PI / 2) * r)];
  for (let k = 0; k < n; k++) { const r = k === 0 || k === n - 1 ? rad : rad * (0.8 + hash(k, seed) * 0.2), [x, y] = P(k, r); img.line(0, 0, x, y, R[0]); }
  for (let r = 5; r <= rad; r += Math.round(rad / 5)) for (let k = 0; k + 1 < n; k++) { if (o.gaps && hash(k, r, seed) < o.gaps) continue; const a = P(k, r), b = P(k + 1, r), mx = Math.round((a[0] + b[0]) / 2 * 0.88), my = Math.round((a[1] + b[1]) / 2 * 0.88); img.line(a[0], a[1], mx, my, R[1]); img.line(mx, my, b[0], b[1], R[1]); }
  return img; }
const mirror = (img) => { const o = new Img(img.w, img.h); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) o.px(img.w - 1 - x, y, img.get(x, y)); return o; };
const blit = (dst, src) => { for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) if (src.a(x, y)) dst.px(x, y, src.get(x, y)); };
const webCorner = (img) => { blit(img, webImg(30, 30, { seed: 2 }));
  img.px(14, 11, ST[7]); img.px(15, 11, ST[6]); img.px(14, 12, ST[6]); img.px(13, 10, ST[3]); img.px(16, 10, ST[3]);   // a dead fly
  for (const [x, y] of [[3, 3], [4, 3], [3, 4]]) img.px(x, y, ST[6]); };   // a dust tuft at the corner
const webHang = (img) => { blit(img, mirror(webImg(28, 24, { seed: 5, gaps: 0.3, rays: 4 })));
  for (const [x, len] of [[18, 10], [23, 7]]) { for (let j = 0; j < len; j++) img.px(x - (j > 5 ? 1 : 0), 22 + j + (x === 23 ? -4 : 0), j & 1 ? ST[4] : ST[5]); }
  for (let j = 0; j < 8; j++) img.px(10 + (j >> 2), 16 + j, ST[3 + (j & 1)]); for (const [x, y] of [[9, 24], [10, 25], [11, 24], [10, 24]]) img.px(x, y, ST[6]);
  for (const [x, y] of [[19, 31], [18, 32], [20, 32], [19, 32]]) img.px(x, y, ST[5]); img.px(23, 25, ST[6]); img.px(24, 25, ST[5]); };
const waterStain = (img) => {
  blob(img, 15, 17, 12, 17, 6, (x, y, d, u, v) => { img.px(x, y, d > 0.9 ? ER[4] : d > 0.7 ? ER[2] : d > 0.4 ? ER[2] : ER[3]); }, 0.4);
  blob(img, 15, 15, 8, 11, 9, (x, y, d) => { if (d > 0.8) img.px(x, y, ER[4]); else if (d > 0.45) img.px(x, y, ER[2]); else img.px(x, y, ER[1]); }, 0.35);
  for (const [x, len] of [[8, 9], [15, 12], [22, 7]]) for (let j = 0; j < len; j++) img.px(x, 29 + j - (x === 15 ? 0 : 3), j < len - 2 ? ER[2] : ER[1]);
  for (let x = 9; x < 22; x++) if (hash(x, 4) > 0.5) img.px(x, 4 + (x & 1), ER[5]); };

export const ITEMS_A = [
  D('ink_spill', 'a pool of spilled ink', 'floor', 30, 20, inkSpill), D('ink_blot', 'an ink blot with a runnel', 'wall', 14, 16, inkBlot), D('ink_runs', 'ink running down a board', 'wall', 18, 38, inkRuns), D('ink_splash', 'ink spatter', 'floor', 26, 14, inkSplash),
  D('page_torn', 'a torn page', 'wall', 22, 26, pageTorn), D('page_scrap', 'a scrap of page', 'floor', 14, 10, pageScrap), D('page_drift', 'a drift of loose pages', 'floor', 48, 14, pageDrift), D('quill_dropped', 'a dropped quill', 'floor', 32, 10, quill),
  D('dust_corner', 'dust heaped in a corner', 'floor', 30, 12, dustCorner), D('web_corner', 'a cobweb corner with a dead fly', 'wall', 30, 30, webCorner), D('web_hang', 'a torn web hung with dust', 'wall', 28, 34, webHang), D('water_stain', 'a tide-ringed water stain', 'wall', 30, 40, waterStain),
];
