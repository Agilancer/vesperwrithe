// Barracks scenery B: stable yard and gate-post floor pieces 11 to 20.
//  sc_f_mount_block     a cut stone mounting block of two steps, 12 and 24 high
//  sc_f_bale_stack      three twine-bound hay bales, two below and one across, 30 high
//  sc_f_fork_bale       a hay bale with a long-handled fork driven into it, 64 tall
//  sc_f_straw_heap      a low heap of loose straw with a few long strands, 20 high
//  sc_f_log_trough      a hollowed log horse trough on two blocks with a wooden bucket beside it, 24 high
//  sc_f_feed_bin        a lidded corn bin on legs with a tin scoop hung on its side, 30 high
//  sc_f_water_cask      a 32 water cask cradled on a timber stand with a wooden tap and a tin cup, 38 high
//  sc_f_sentry_box      a plain open-fronted timber sentry box, 90 tall x 46 wide, empty, with a bench shelf inside and striped posts
//  sc_f_lantern_post    a hooded lantern on an iron-banded post, flame at 93 (flames)
//  sc_f_rush_post       a rush-light holder on a 34 post: iron jaws, a rush, a drip dish (flames)
import { mk, item, box, cylV, cylH, bar, rod, rim, ashlar, boards, stoneBox, moss, gravel, pail, rope, lantern, barrel, H, idx, cl,
  DP, EA, BK, I, WD, ST, LM, BN, TB, HM, RG, RP, HY, WT, GR, FL } from './_scenery_kit.mjs';

const mountBlock = () => mk(40, 28, (img) => {
  stoneBox(img, 2, 15, 36, 12, { seed: 4 }); stoneBox(img, 10, 3, 22, 13, { seed: 5 });
  for (let i = 3; i < 36; i++) img.px(i, 15, ST[5]); for (let j = 16; j < 27; j++) img.px(37, j, ST[4]);
  gravel(img, 0, 27, 40, 3);
});

const bale = (img, x, y, w, h, s) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const g = H((i + (j % 3) * 2) >> 2, j, s); let t = 3 + (g > 0.7 ? 1 : g < 0.25 ? -1 : 0); if (j === 0) t += 1; if (j === h - 1) t -= 1; if (i === w - 1) t += 1; if (i === 0) t -= 1; img.px(x + i, y + j, idx(HY, t)); }
  for (const bx of [Math.round(w * 0.22), Math.round(w * 0.5), Math.round(w * 0.78)]) for (let j = 0; j < h; j++) { img.px(x + bx, y + j, RP[1]); img.px(x + bx + 1, y + j, RP[2]); }
  for (let k = 0; k < 4; k++) { const sx = x + 3 + Math.floor(H(k, s, 2) * (w - 10)), sy = y + 2 + Math.floor(H(k, s, 3) * (h - 4)); for (let p = 0; p < 4; p++) img.px(sx + p, sy, HY[4]); } };
const baleStack = () => mk(66, 34, (img) => {
  bale(img, 2, 18, 30, 15, 1); bale(img, 32, 18, 30, 15, 2); bale(img, 14, 3, 32, 15, 3);
});

const forkBale = () => mk(50, 70, (img) => {
  bale(img, 3, 53, 36, 16, 5);
  // the fork: an ash shaft 2 wide leaning a step or two, a D grip? no: a plain shaft, a ferrule, three tines driven into the bale
  for (let y = 2; y < 54; y++) { const x = 30 - Math.round((y - 2) * 0.18); img.px(x, y, WD[4]); img.px(x + 1, y, WD[3]); }
  const xb = 30 - Math.round(52 * 0.18); box(img, xb - 1, 52, 4, 4, I, 3, { hi: 1 });
  for (const dx of [-3, 0, 3]) for (let j = 0; j < 7; j++) { img.px(xb + 1 + dx, 56 + j, I[j < 2 ? 4 : 3]); }
  for (let i = -3; i <= 3; i++) img.px(xb + 1 + i, 55, I[i > 0 ? 4 : 3]);
  for (let j = 0; j < 4; j++) img.px(29 - Math.round(j * 0.2), 2 + j, WD[5]);
});

const strawHeap = () => mk(54, 24, (img) => {
  for (let i = 0; i < 50; i++) { const u = (i + 0.5) / 50, t = Math.round(20 * Math.pow(Math.sin(u * Math.PI), 0.8) * (0.85 + 0.15 * H(i >> 2, 0, 3))); for (let j = 0; j < t; j++) { const g = H((i + j) >> 1, j >> 1, 5); let c = 3 + (g > 0.7 ? 1 : g < 0.25 ? -1 : 0) + (j < 2 ? 1 : 0) - (j > t - 3 ? 1 : 0); img.px(2 + i, 23 - t + j + 0, idx(HY, c)); } }
  for (let k = 0; k < 7; k++) { const sx = 4 + Math.floor(H(k, 1, 4) * 40), sy = 6 + Math.floor(H(k, 2, 4) * 12); const L = 6 + Math.floor(H(k, 3, 4) * 6), up = H(k, 4, 4) > 0.5; for (let p = 0; p < L; p++) img.px(sx + p, sy - (up ? Math.floor(p / 3) : -Math.floor(p / 4)), HY[p === L - 1 ? 4 : 2]); }
});

const logTrough = () => mk(72, 30, (img) => {
  // a hollowed oak log, rim at 22, on two timber blocks; the near face shows the cut end as a wide board, iron bands
  for (const x of [8, 40]) box(img, x, 22, 10, 7, WD, 2, { hi: 1 });
  cylH(img, 2, 7, 54, 16, WD, 3, { grain: true, seed: 4 }); for (let x = 3; x < 55; x++) img.px(x, 7, WD[5]);
  for (let j = 8; j < 22; j += 5) for (let x = 6 + j; x < 22 + j; x++) img.px(x, j, WD[2]);
  for (const x of [8, 42]) { for (let j = 7; j < 23; j++) { img.px(x, j, I[2]); img.px(x + 1, j, I[3]); } }
  box(img, 0, 8, 3, 14, WD, 1, { hi: 1 }); box(img, 54, 8, 3, 14, WD, 4, { hi: 1 });
  for (let x = 6; x < 52; x++) img.px(x, 6, WT[3]);
  pail(img, 63, 28, 13, 15, { water: false, bail: true });
  gravel(img, 0, 29, 72, 8);
});

const feedBin = () => mk(40, 36, (img) => {
  for (const x of [4, 31]) box(img, x, 27, 4, 8, WD, 2, { hi: 1 });
  boards(img, 2, 8, 34, 20, { vert: false, bw: 5, seed: 6, b: 3, rimR: false }); box(img, 1, 5, 36, 4, WD, 4, { hi: 2 });
  for (let x = 2; x < 37; x++) img.px(x, 9, DP[1]);
  for (const x of [5, 30]) { bar(img, x, 8, 3, 20, 3); }
  bar(img, 16, 8, 5, 8, 3); img.px(18, 14, DP[0]); img.px(18, 15, I[5]);
  // a tin scoop on a nail at the right
  rod(img, 36, 14, 36, 16, I, 3, 1); box(img, 36, 16, 3, 4, I, 4, { hi: 1 });
});

const waterCask = () => mk(40, 44, (img) => {
  // cradle: two timber saddles and a base beam
  box(img, 6, 36, 28, 4, WD, 2, { hi: 1 }); for (const x of [8, 28]) box(img, x, 32, 5, 5, WD, 3, { hi: 1 });
  for (const x of [8, 29]) box(img, x, 40, 4, 3, WD, 1);
  barrel(img, 20, 4, 30, 32, { seed: 3 });
  // spigot and a tin cup on a nail
  box(img, 34, 22, 4, 3, WD, 3, { hi: 1 }); box(img, 37, 22, 2, 6, WD, 3);
  for (let j = 14; j < 18; j++) for (let i = 0; i < 5; i++) img.px(30 + i, 6 + j - 4, 0);
});

const sentryBox = () => mk(50, 96, (img) => {
  // stone footing, back wall of deal boards, two stout front posts in dull slate-and-bone stripes, a flat plank roof with a coping
  stoneBox(img, 2, 88, 46, 7, { seed: 6 });
  box(img, 7, 10, 36, 78, DP, 1, { hi: 0 });
  boards(img, 9, 10, 32, 78, { vert: true, bw: 8, seed: 3, R: BK, b: 2, rimR: false });
  for (let j = 10; j < 88; j++) for (let i = 9; i < 41; i++) { const c = img.get(i, j); if ((j < 14)) img.px(i, j, DP[0]); }
  // the empty bench shelf and a peg inside
  box(img, 9, 56, 32, 3, WD, 3, { hi: 1 }); for (const x of [10, 38]) bar(img, x, 59, 3, 5, 2, WD);
  bar(img, 20, 26, 3, 2, 3);
  // front posts: stripes in diagonal stepped runs, slate and dull red
  for (const x0 of [3, 41]) { cylV(img, x0, 10, 6, 78, WD, 2); for (let j = 10; j < 88; j++) for (let i = 0; i < 6; i++) { const d = (j + i) % 16, a = i === 5 ? 1 : i === 0 ? -1 : 0; if (d < 8) img.px(x0 + i, j, TB[1 + (a > 0 ? 1 : 0)] ); else img.px(x0 + i, j, HM[1 + (a > 0 ? 1 : 0) + (a < 0 ? -1 : 0) + 1]); } }
  // roof: a thick plank slab with an overhanging drip board and a plain coping
  box(img, 0, 3, 50, 8, WD, 3, { hi: 2 }); boards(img, 1, 4, 48, 5, { vert: false, bw: 5, seed: 2, b: 3, rimR: false }); for (let x = 0; x < 50; x++) { img.px(x, 3, ST[5]); img.px(x, 10, WD[1]); } for (let j = 3; j < 11; j++) img.px(49, j, WD[4]);
  box(img, 3, 0, 44, 4, ST, 3, { hi: 2 }); for (let x = 3; x < 47; x++) img.px(x, 0, ST[5]); for (let x = 3; x < 47; x += 11) for (let j = 0; j < 4; j++) img.px(x, j, ST[1]);
  for (let j = 1; j < 4; j++) img.px(46, j, ST[4]);
});

const lanternPost = () => mk(34, 108, (img) => {
  stoneBox(img, 7, 99, 20, 8, { seed: 8 });
  cylV(img, 14, 24, 7, 76, WD, 2, { grain: true, seed: 9 }); for (const y of [40, 66, 88]) bar(img, 13, y, 9, 2, 3);
  // iron cap with two scrolled arms carrying the lantern at the top
  box(img, 12, 21, 11, 5, I, 3, { hi: 2 }); rod(img, 17, 24, 8, 19, I, 3, 2); rod(img, 17, 24, 26, 19, I, 3, 2); bar(img, 10, 19, 14, 2, 3);
  return [lantern(img, 17, 2, { w: 11, h: 17 })]; });

const rushPost = () => mk(26, 52, (img) => {
  stoneBox(img, 4, 44, 18, 7, { seed: 5 });
  cylV(img, 11, 20, 5, 25, WD, 2, { grain: true, seed: 11 }); bar(img, 10, 32, 7, 2, 3);
  // an iron stem up from the post carrying a shallow drip dish and a spring clip that grips the rush
  bar(img, 12, 14, 2, 7, 3); for (let i = 7; i < 20; i++) { img.px(i, 18, I[i > 13 ? 4 : 3]); img.px(i, 19, I[1]); } img.px(6, 17, I[3]); img.px(20, 17, I[4]);
  rod(img, 13, 15, 10, 10, I, 3, 1); rod(img, 14, 15, 17, 10, I, 3, 1);
  for (let y = 5; y < 15; y++) { img.px(12, y, RP[3]); img.px(13, y, HY[3]); img.px(14, y, HY[2]); }
  return [[13, 5]]; });

export const ITEMS = [
  item('sc_f_mount_block', 'A cut stone mounting block of two steps, 12 and 24 high', 'floor', mountBlock),
  item('sc_f_bale_stack', 'Three twine-bound hay bales, two below and one across, 30 high', 'floor', baleStack),
  item('sc_f_fork_bale', 'A hay bale with a long-handled fork driven into it, 64 tall', 'floor', forkBale),
  item('sc_f_straw_heap', 'A low heap of loose straw with a few long strands', 'floor', strawHeap),
  item('sc_f_log_trough', 'A hollowed log horse trough on two blocks, iron-banded, with a wooden bucket beside it', 'floor', logTrough),
  item('sc_f_feed_bin', 'A lidded corn bin on legs with a tin scoop hung on its side', 'floor', feedBin),
  item('sc_f_water_cask', 'A 32 water cask cradled on a timber stand with a wooden tap', 'floor', waterCask),
  item('sc_f_sentry_box', 'A plain open-fronted timber sentry box, 90 tall x 46 wide, empty, a bench shelf inside, striped front posts', 'floor', sentryBox),
  item('sc_f_lantern_post', 'A hooded lantern on an iron-banded post, flame at about 93 (flames)', 'floor', lanternPost),
  item('sc_f_rush_post', 'A rush-light holder on a 34 post: iron jaws, a rush and its flame (flames)', 'floor', rushPost),
];
