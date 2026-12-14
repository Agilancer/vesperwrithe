// Barracks scenery C: fire, notice and mess floor pieces 21 to 30.
//  sc_f_cresset         a plain open iron cresset bowl (no ribs) on a stem and splayed foot, 42 tall (flames)
//  sc_f_notice_posts    a notice board on two posts, 34 x 46 board with pinned papers and a chalk slate, board bottom at 26
//  sc_f_mess_bench      a scrubbed deal mess bench, 70 long, 20 tall, splayed trestle legs
//  sc_f_mess_table      a mess table 72 long at belt height 36, three tin mugs and a loaf, trestle legs and a stretcher
//  sc_f_stool           a three-board deal stool, 18 tall
//  sc_f_barrel_pair     two 34 stave barrels with iron hoops, one on two sleepers
//  sc_f_crate_stack     two crates of 28 and 24, the upper set back, with end battens
//  sc_f_sack_stack      three canvas sacks (22 high) stacked two and one, tied necks
//  sc_f_handcart        a two-wheeled handcart, bed at 26, a spoked wheel, two shafts to the ground, two sacks
//  sc_f_muck_barrow     a one-wheel barrow of stable muck: tray, wheel, legs and handles
import { mk, item, box, cylV, cylH, bar, rod, rim, ashlar, boards, stoneBox, moss, gravel, pail, rope, cresset, barrel, crate, sack, mug, loaf, H, idx, cl,
  DP, EA, BK, I, WD, ST, LM, BN, TB, HM, RG, RP, HY, WT, GR, FL, DT, LT } from './_scenery_kit.mjs';

// a spoked cart wheel side-on: iron tyre, oak felloe, eight spokes, hub
export function wheel(img, cx, cy, r, n = 8) { const lit = (x, y) => (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8;
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + 0.3, x1 = cx + Math.cos(a) * (r - 2), y1 = cy + Math.sin(a) * (r - 2); img.line(cx, cy, x1, y1, WD[2]); img.line(cx + 1, cy, x1 + 1, y1, WD[3]); }
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const l = lit(x, y);
    if (d >= r - 1.2) img.px(x, y, I[cl(2 + (l > r * 0.4 ? 2 : l > 0 ? 1 : l < -r * 0.5 ? -1 : 0), 0, 5)]); else if (d >= r - 3) img.px(x, y, WD[cl(3 + (l > 0 ? 1 : -1), 0, 5)]); }
  for (let y = cy - 2; y <= cy + 2; y++) for (let x = cx - 2; x <= cx + 2; x++) if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) <= 2.4) img.px(x, y, I[x > cx ? 4 : 2]); }

const cressetP = () => mk(26, 44, (img) => {
  // a wide shallow iron bowl (18 across, 6 deep, rounded) on a stout timber post 5 wide with two iron straps, on a stone footing; the post is plain
  stoneBox(img, 5, 36, 16, 7, { seed: 6 });
  cylV(img, 11, 18, 4, 19, WD, 2, { grain: true, seed: 4 }); bar(img, 10, 26, 6, 2, 3);
  for (let j = 0; j < 11; j++) { const hw = 9 - Math.round(Math.pow(j / 10, 1.8) * 6), x0 = 13 - hw, x1 = 13 + hw; for (let x = x0; x < x1; x++) { const u = (x - x0) / (x1 - x0); img.px(x, 6 + j, I[cl(3 + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j > 7 ? 1 : 0) + (j < 2 ? 1 : 0), 0, 5)]); } }
  for (let x = 3; x < 24; x++) img.px(x, 5, I[x > 13 ? 5 : 4]); for (let x = 5; x < 22; x++) { img.px(x, 6, DP[x > 13 ? 2 : 0]); }
  for (const y of [9, 13]) for (let x = 6; x < 21; x++) if (x % 4 === 0) img.px(x, y, I[1]);
  box(img, 10, 17, 6, 2, I, 3, { hi: 1 });
  return [[13, 5]]; });

const noticePosts = () => mk(46, 86, (img) => {
  stoneBox(img, 3, 79, 11, 6, { seed: 3 }); stoneBox(img, 32, 79, 11, 6, { seed: 4 });
  for (const x of [6, 35]) { cylV(img, x, 8, 5, 72, WD, 2, { grain: true, seed: x }); }
  // the board: a deal frame round a darker backing, with a tiny roof lip
  box(img, 3, 6, 40, 4, WD, 4, { hi: 2 }); box(img, 5, 3, 36, 4, WD, 3, { hi: 2 });
  box(img, 4, 10, 38, 46, WD, 2, { hi: 0 }); boards(img, 6, 12, 34, 42, { vert: true, bw: 9, seed: 5, R: BK, b: 2, rimR: false });
  // pinned papers: pale rectangles with ruled lines, one torn corner; a slate with chalk
  const paper = (x, y, w, h, tilt) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === 0 || i === w - 1 ? BN[3] : LM[3 - (j > h - 3 ? 1 : 0)]); for (let j = 3; j < h - 2; j += 3) for (let i = 2; i < w - 2 - (j % 2); i++) img.px(x + i, y + j, RP[1]); img.px(x + (w >> 1), y, I[4]); if (tilt) { img.px(x + w - 1, y + h - 1, 0); img.px(x + w - 2, y + h - 1, 0); } };
  paper(8, 14, 12, 15, false); paper(23, 13, 14, 11, true); paper(23, 27, 10, 14, false); paper(9, 32, 11, 16, true);
  box(img, 20, 43, 20, 10, HM, 1, { hi: 1 }); for (let i = 22; i < 38; i += 4) for (let j = 45; j < 52; j += 3) { img.px(i, j, BN[2]); img.px(i + 1, j, BN[2]); }
  for (const [x, y] of [[13, 14], [29, 13], [27, 27], [14, 32]]) { img.px(x, y, I[4]); }
  gravel(img, 0, 85, 44, 3);
});

const messBench = () => mk(72, 26, (img) => {
  // plank seat with a lit edge, two trestle ends splayed, a stretcher
  boards(img, 2, 4, 68, 4, { vert: false, bw: 4, seed: 7, b: 3, rimR: false }); for (let i = 2; i < 70; i++) img.px(i, 4, WD[5]); for (let j = 5; j < 8; j++) img.px(69, j, WD[4]);
  for (const x of [8, 56]) { for (let j = 8; j < 25; j++) { const sp = Math.floor((j - 8) / 8); box(img, x - sp, j, 4, 1, WD, 2); img.px(x + 3 - sp, j, WD[3]); img.px(x + 4 + sp, j, WD[3]); img.px(x + 5 + sp, j, WD[2]); } box(img, x - 3, 24, 4, 1, WD, 1); box(img, x + 4, 24, 5, 1, WD, 1); }
  bar(img, 10, 17, 50, 2, 2, WD);
});

const messTable = () => mk(72, 38, (img) => {
  boards(img, 1, 5, 70, 4, { vert: false, bw: 4, seed: 4, b: 3, rimR: false }); for (let i = 1; i < 71; i++) { img.px(i, 5, WD[5]); } for (let j = 6; j < 9; j++) img.px(70, j, WD[4]);
  box(img, 6, 9, 58, 3, WD, 2, { hi: 0 });
  for (const x of [10, 56]) { for (let j = 12; j < 37; j++) { const sp = Math.floor((j - 12) / 9); img.px(x - sp, j, WD[2]); img.px(x - sp + 1, j, WD[3]); img.px(x - sp + 2, j, WD[3]); img.px(x - sp + 3, j, WD[4]); img.px(x + 5 + sp, j, WD[2]); img.px(x + 6 + sp, j, WD[3]); img.px(x + 7 + sp, j, WD[4]); } }
  bar(img, 12, 27, 54, 2, 2, WD);
  mug(img, 12, 5); mug(img, 22, 5); mug(img, 46, 5); loaf(img, 32, 5, 9); loaf(img, 58, 5, 8);
  
});

const stool = () => mk(24, 22, (img) => {
  boards(img, 3, 3, 18, 4, { vert: false, bw: 4, seed: 3, b: 4, rimR: false }); for (let i = 3; i < 21; i++) img.px(i, 3, WD[5]);
  for (const [x, sp] of [[5, -1], [16, 1]]) for (let j = 7; j < 20; j++) { const o = Math.floor((j - 7) / 6) * sp; box(img, x + o, j, 3, 1, WD, 2); img.px(x + o + 2, j, WD[4]); }
  bar(img, 7, 14, 11, 2, 2, WD);
});

const barrelPair = () => mk(62, 40, (img) => {
  box(img, 3, 35, 26, 3, WD, 1); box(img, 6, 35, 4, 3, WD, 2);
  barrel(img, 16, 2, 26, 34, { seed: 1 });
  barrel(img, 46, 3, 24, 34, { seed: 2, b: 2 });
  for (let x = 34; x < 58; x += 3) for (let j = 0; j < 1; j++) img.px(x, 36, WD[1]);
  // a stencilled bar on the near barrel: three chalk strokes
  for (let j = 14; j < 22; j++) img.px(46, j, BN[2]); for (let i = 43; i < 50; i++) img.px(i, 14, BN[2]);
});

const crateStack = () => mk(40, 64, (img) => {
  crate(img, 3, 35, 34, 28, { seed: 3 }); crate(img, 7, 9, 26, 26, { seed: 6, b: 3 });
  for (let i = 3; i < 37; i++) img.px(i, 35, WD[5]);
  bar(img, 18, 12, 4, 3, 3);
});

const sackStack = () => mk(54, 52, (img) => {
  sack(img, 14, 50, 24, 24, LM, 2, { seed: 1 }); sack(img, 39, 50, 24, 22, LM, 3, { seed: 2 }); sack(img, 27, 28, 22, 22, LM, 2, { seed: 3 });
  for (let j = 36; j < 40; j++) img.px(27, j, 0);
  for (let i = 0; i < 4; i++) { img.px(21 + i, 40, RP[1]); }
  for (const [x0, x1, y] of [[3, 26, 40], [28, 51, 40], [17, 38, 18]]) for (let x = x0; x < x1; x++) { img.px(x, y, LT[3]); img.px(x, y + 1, LT[2]); }
  for (const [x, y] of [[14, 40], [39, 40], [27, 18]]) { img.px(x, y - 1, I[4]); img.px(x + 1, y - 1, I[4]); img.px(x, y, I[3]); img.px(x + 1, y, DP[1]); }
});

const handCart = () => mk(72, 46, (img) => {
  const wc = 46, wy = 31;
  // bed with side boards, two shafts running to the left and down to the ground, a leg under the bed
  box(img, 12, 21, 52, 5, WD, 3, { hi: 2 }); boards(img, 12, 14, 52, 7, { vert: false, bw: 3, seed: 2, b: 3, rimR: false }); for (let i = 12; i < 64; i++) img.px(i, 14, WD[5]);
  for (const x of [12, 61]) box(img, x, 12, 4, 10, WD, 3, { hi: 1 });
  rod(img, 12, 22, 1, 36, WD, 3, 3); rod(img, 12, 25, 1, 39, WD, 2, 3);
  box(img, 18, 26, 4, 14, WD, 2); box(img, 17, 40, 7, 3, WD, 1);
  wheel(img, wc, wy, 13);
  sack(img, 28, 14, 20, 12, LM, 2); sack(img, 49, 14, 20, 11, LM, 3, { tie: RP[2] });
});

const muckBarrow = () => mk(68, 38, (img) => {
  // tray: a boarded trapezoid; legs at the rear (left); handles running left; wheel at the front (right); a heap of straw and muck
  for (let j = 0; j < 12; j++) { const x0 = 18 + Math.round(j * 0.3), x1 = 52 - Math.round(j * 0.9); for (let x = x0; x < x1; x++) { let t = 3 - (j > 9 ? 1 : 0) + (j === 0 ? 2 : 0) + (x >= x1 - 1 ? 1 : 0); if ((x - x0) % 6 === 5) t -= 1; img.px(x, 12 + j, idx(WD, t)); } }
  for (let i = 0; i < 34; i++) { const u = (i + 0.5) / 34, t = Math.round(9 * Math.pow(Math.sin(u * Math.PI), 0.7)); for (let j = 0; j < t; j++) { const g = H(i >> 1, j, 3); img.px(18 + i, 11 - j, g > 0.8 ? HY[4] : g > 0.45 ? idx(DT, 3) : idx(DT, 2 + (j < 2 ? 1 : 0))); } }
  rod(img, 18, 14, 0, 18, WD, 3, 3); rod(img, 18, 18, 0, 22, WD, 2, 3);
  for (const x of [20, 28]) rod(img, x, 22, x - 2, 36, WD, 2, 3); box(img, 14, 36, 10, 2, WD, 1);
  bar(img, 14, 15, 6, 3, 3);
  wheel(img, 50, 29, 8, 6); rod(img, 44, 18, 50, 29, I, 3, 1); rod(img, 56, 18, 50, 29, I, 3, 1); bar(img, 44, 16, 14, 2, 3);
});

export const ITEMS = [
  item('sc_f_cresset', 'A plain open iron cresset bowl on a stem and splayed foot, 42 tall, no ribs (flames)', 'floor', cressetP),
  item('sc_f_notice_posts', 'A notice board on two posts: pinned papers and a chalk slate, board bottom at 26, top at 74', 'floor', noticePosts),
  item('sc_f_mess_bench', 'A scrubbed deal mess bench, 70 long, 20 tall, on splayed trestle ends', 'floor', messBench),
  item('sc_f_mess_table', 'A mess table at 32, 72 long, three tin mugs and two loaves', 'floor', messTable),
  item('sc_f_stool', 'A deal stool, 18 tall', 'floor', stool),
  item('sc_f_barrel_pair', 'Two 34 stave barrels with iron hoops, one raised on a sleeper', 'floor', barrelPair),
  item('sc_f_crate_stack', 'Two plank crates of 28 and 26, the upper set back', 'floor', crateStack),
  item('sc_f_sack_stack', 'Three canvas sacks stacked two and one', 'floor', sackStack),
  item('sc_f_handcart', 'A two-wheeled handcart with two sacks: bed at 26, spoked wheel, shafts to the ground', 'floor', handCart),
  item('sc_f_muck_barrow', 'A one-wheel barrow heaped with stable muck and straw', 'floor', muckBarrow),
];
