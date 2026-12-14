// Barracks large C: the drill-yard arcade, the notice-board wall, the drill-post row with its quintain, and a barrack block front.
//  lg_drill_arcade   218x124 three round-headed arches 50 x 72 on 14 wide piers, a plain coping, chalked digits on tablets above the crowns, a dim back wall and a bench
//  lg_notice_wall    172x124 a lime-washed wall with a timber board of 32 slate tablets (chalk names, some missing, some struck through), a plank hood, a bench below
//  lg_drill_row      232x112 three drill posts (58, 64 and 60 tall) with rope-bound pads and a quintain (post 108, board lowest edge 100, sandbag lowest edge 94) on a gravel strip
//  lg_barrack_front  226x196 a two-storey barrack front in stretcher-and-header stone: a 72 x 42 door with stoops, window pair, barred slit, five uneven upper windows, a lantern bracket (flames)
import { mk, lg, box, cylV, cylH, bar, rod, ashlar, boards, stoneBox, lime, rope, mug, loaf, put, bigBlocks, coping, plinth, quoin, windowAt, doorFrame, digit, studs, gravel, moss, lantern, pail, barrel, H, idx, cl, E,
  DP, I, WD, ST, LM, BN, TB, HM, RP, HY, GL, FL, BK, EA, GR, WT } from './_large_kit.mjs';

const drillArcade = () => mk(220, 126, (img) => {
  const yb = 120, R = 29.3, rise = 14;
  // the back wall seen through the arches: dim courses with a flag floor line
  for (let j = 30; j < yb; j++) for (let i = 4; i < 210; i++) img.px(i, j, ((j - 30) % 9 === 8) ? DP[0] : ((i + (((j - 30) / 9) | 0) * 7) % 22 === 0 ? DP[0] : DP[1 + (H(i >> 3, j >> 3, 4) > 0.8 ? 1 : 0)]));
  for (let i = 4; i < 210; i++) { img.px(i, yb - 3, DP[2]); img.px(i, yb - 2, DP[1]); }
  // the piers and the wall above: stone with a plinth
  ashlar(img, 4, 18, 206, 102, { seed: 11 });
  const arches = [[18, 68], [82, 132], [146, 196]];
  for (const [a, b] of arches) { const cx = (a + b) / 2, ycrown = yb - 72, ysp = yb - 58, yc = ycrown + R;
    for (let y = ycrown - 10; y < yb; y++) for (let x = a - 1; x <= b; x++) { const dx = x + 0.5 - cx, d = Math.hypot(dx, y + 0.5 - yc); const inside = x >= a && x < b && (y >= ysp || d < R);
      if (inside) { img.px(x, y, DP[1 + (y > yb - 8 ? 0 : 0)]); }
      else if (y < ysp && d >= R && d < R + 9 && Math.abs(dx) < (b - a) / 2 + 3) { const ang = Math.atan2(dx, -(y + 0.5 - yc)), sec = Math.floor((ang + 1.2) / 0.1), fr = ((ang + 1.2) / 0.1) % 1; img.px(x, y, fr < 0.12 ? ST[1] : d < R + 1.5 ? ST[2] : idx(ST, 3 + (H(sec, 2, 6) > 0.55 ? 1 : 0))); } } }
  // clean pass over the interior so the dim back wall shows through the arch openings
  for (const [a, b] of arches) { const cx = (a + b) / 2, ycrown = yb - 72, ysp = yb - 58, yc = ycrown + R;
    for (let y = ycrown; y < yb; y++) for (let x = a; x < b; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - yc); if (y >= ysp || d < R) { const j = y - 30; img.px(x, y, j % 9 === 8 || (x + ((j / 9) | 0) * 7) % 22 === 0 ? DP[0] : DP[1 + (H(x >> 3, j >> 3, 4) > 0.8 ? 1 : 0)]); } }
    for (let j = 0; j < 2; j++) for (let x = a; x < b; x++) img.px(x, yb - 3 + j, DP[2 - j]); }
  coping(img, 0, 12, 214, { h: 6 }); for (let j = 12; j < 18; j++) img.px(213, j, ST[4]);
  plinth(img, 2, yb - 8 + 0, 14, 8); for (const x of [66, 130, 194]) plinth(img, x, yb - 8, 18, 8); plinth(img, 194, yb - 8, 18, 8);
  // the tablets over the crowns with chalked digits 1 2 3
  [[43, 1], [107, 2], [171, 3]].forEach(([cx, d]) => { box(img, cx - 8, 22, 16, 15, ST, 2, { hi: 1 }); for (let i = cx - 8; i < cx + 8; i++) img.px(i, 22, ST[4]); digit(img, cx - 3, 25, d, BN[2]); });
  // a bench in the middle arch against the back wall, in shadow
  boards(img, 92, yb - 20, 32, 4, { vert: false, bw: 4, seed: 2, b: 2, rimR: false }); for (const x of [94, 118]) box(img, x, yb - 16, 4, 13, WD, 1, { hi: 0 });
});

const noticeWall = () => mk(174, 126, (img) => {
  const yb = 122, fl = [];
  lime(img, 2, 14, 170, 108, { seed: 7, chip: 11 }); coping(img, 0, 8, 174, { h: 6 });
  // the board: a deal frame, a plank hood on two iron brackets, a backing of dark boards
  box(img, 14, 30, 146, 66, WD, 3, { hi: 2 }); boards(img, 18, 36, 138, 56, { vert: true, bw: 9, seed: 6, R: BK, b: 2, rimR: false });
  box(img, 10, 24, 154, 6, WD, 4, { hi: 2 }); for (let i = 10; i < 164; i++) img.px(i, 24, WD[5]); for (const x of [18, 150]) { bar(img, x, 29, 4, 8, 3); rod(img, x + 2, 36, x + 2, 30, I, 3, 1); }
  // 8 x 4 slate tablets 14 x 12 with a 2 px gap: chalk names, some struck through, some torn, some taken down (the nails left)
  const names = [[5, 8, 3], [7, 4], [6, 9, 4], [4, 8], [8, 5, 7], [6, 6], [9, 3, 5], [5, 7]];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) { const x = 20 + c * 17, y = 38 + r * 14, k = r * 8 + c, missing = [3, 11, 14, 22, 27].includes(k), torn = [5, 18, 25].includes(k), struck = [2, 9, 16, 20, 29].includes(k);
    if (missing) { img.px(x + 5, y + 2, I[4]); img.px(x + 6, y + 2, I[3]); img.px(x + 9, y + 2, I[4]); for (let j = 3; j < 11; j++) for (let i = 1; i < 14; i++) if ((i + j) % 7 === 0) img.px(x + i, y + j, BK[3]); continue; }
    for (let j = 0; j < 12; j++) for (let i = 0; i < 14; i++) { if (torn && i > 9 && j > 6 && (i - 9) + (j - 6) > 5) continue; img.px(x + i, y + j, j === 0 || i === 13 ? HM[3] : i === 0 || j === 11 ? HM[0] : HM[1 + (((i + j * 3) % 9 === 0) ? 1 : 0)]); }
    img.px(x + 6, y + 1, I[4]);
    const L = names[(c + r) % 8]; let yy = y + 3; for (const len of L) { if (yy > y + 9) break; for (let i = 0; i < len; i++) img.px(x + 2 + i, yy, BN[2 + (i % 4 === 3 ? 0 : 1)]); yy += 2; }
    if (struck) for (let i = 1; i < 12; i++) img.px(x + i, y + 6, BN[1]); }
  // a pinned notice at the left edge and a bench below
  const paper = (px, py, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(px + i, py + j, j === 0 || i === w - 1 ? BN[3] : LM[3 - (j > h - 3 ? 1 : 0)]); for (let j = 3; j < h - 2; j += 3) for (let i = 2; i < w - 2; i++) img.px(px + i, py + j, RP[1]); img.px(px + (w >> 1), py, I[4]); };
  paper(163, 40, 8, 12);
  boards(img, 44, yb - 20, 84, 4, { vert: false, bw: 4, seed: 5, b: 4, rimR: false }); for (let i = 44; i < 128; i++) img.px(i, yb - 20, WD[5]); for (const x of [50, 118]) { box(img, x, yb - 16, 5, 16, WD, 3, { hi: 1 }); } bar(img, 54, yb - 9, 64, 2, 2, WD);
  return fl; });

const pell = (img, x, yb, h, pad, seed) => {
  stoneBox(img, x - 3, yb - 7, 16, 7, { seed });
  cylV(img, x, yb - h, 9, h - 6, WD, 3, { grain: true, seed }); box(img, x - 1, yb - h - 3, 11, 4, WD, 4, { hi: 2 });
  const py = yb - 12 - pad;
  for (let j = 0; j < pad; j++) { const hw = 7.5 - (j < 3 || j > pad - 4 ? 1.5 : 0); for (let xx = Math.round(x + 4.5 - hw); xx < Math.round(x + 4.5 + hw); xx++) { const u = (xx + 0.5 - (x + 4.5 - hw)) / (2 * hw); img.px(xx, py + j, idx(HY, 2 + Math.round(u < 0.15 ? -1 : u < 0.5 ? 0 : u < 0.8 ? 1 : 1) + (j > pad - 4 ? -1 : 0))); } }
  for (let k = 0; k < pad; k += 5) for (let xx = x - 3; xx < x + 12; xx++) img.px(xx, py + 2 + k, (xx + k) % 4 < 2 ? RP[2] : RP[3]);
  bar(img, x + 1, yb - 20, 7, 2, 3); };
const drillRow = () => mk(230, 130, (img) => {
  const yb = 124;
  pell(img, 12, yb, 56, 24, 3); pell(img, 70, yb, 62, 26, 5); pell(img, 128, yb, 58, 24, 8);
  // the quintain: a post 108 tall, a swinging cross arm, a plank board on one end and a sandbag on a short rope at the other (lowest edges 100 and 94 over the gravel)
  const qx = 180;
  stoneBox(img, qx - 6, yb - 9, 24, 9, { seed: 12 }); cylV(img, qx, 14, 10, yb - 23, WD, 3, { grain: true, seed: 5 }); box(img, qx - 2, 12, 14, 4, WD, 4, { hi: 2 });
  box(img, qx - 28, 4, 66, 5, WD, 3, { hi: 2 }); for (let i = qx - 28; i < qx + 38; i++) img.px(i, 4, WD[5]); bar(img, qx + 3, 2, 4, 10, 3);
  box(img, qx - 31, 6, 5, 18, WD, 4, { hi: 1 }); for (let j = 9; j < 22; j += 3) img.px(qx - 29, j, WD[2]);
  rope(img, qx + 34, 9, qx + 34, 16); rope(img, qx + 35, 9, qx + 35, 16);
  for (let j = 16; j < 30; j++) { const t = (j - 16) / 13, hw = 6.5 * (0.55 + 0.45 * Math.sin(Math.min(1, t * 1.2 + 0.1) * Math.PI * 0.6)); for (let x = Math.round(qx + 35 - hw); x < Math.round(qx + 35 + hw); x++) { const u = (x + 0.5 - (qx + 35 - hw)) / (2 * hw); img.px(x, j, idx(LM, 2 + Math.round(u < 0.15 ? -1 : u < 0.6 ? 0 : 1) - (j > 27 ? 1 : 0))); } }
  for (let x = qx + 29; x < qx + 41; x++) img.px(x, 19, RP[2]);
  // the ground: a raked gravel strip with broken chalk dashes along it
  for (let i = 0; i < 228; i += 1) { if (H(i >> 2, 1, 3) > 0.45) img.px(1 + i, yb, ST[3]); }
  for (let i = 6; i < 222;) { const len = 6 + Math.floor(H(i, 2, 5) * 6); for (let p = 0; p < len; p++) img.px(i + p, yb + 1, BN[2]); i += len + 4 + Math.floor(H(i, 3, 5) * 4); }
});

const barrackFront = () => mk(228, 198, (img) => {
  const yb = 190, fl = [];
  ashlar(img, 2, 8, 224, 182, { seed: 14 }); coping(img, 0, 2, 228, { h: 6 }); for (let j = 2; j < 8; j++) img.px(227, j, ST[4]); plinth(img, 2, 182, 224, 8);
  // the stringcourse between the storeys, standing out 2 px
  box(img, 0, 90, 228, 6, ST, 4, { hi: 1 }); for (let i = 0; i < 228; i++) { img.px(i, 90, ST[5]); img.px(i, 95, ST[1]); } for (let i = 20; i < 228; i += 33) for (let j = 91; j < 95; j++) img.px(i, j, ST[2]);
  // ground storey: the door (72 x 42), a window pair, a barred slit
  doorFrame(img, 36, yb - 8 + 8, { jw: 7, lh: 10 });
  fl.push(...windowAt(img, 114, yb - 44 - 34, { mode: 'closed' })); fl.push(...windowAt(img, 150, yb - 44 - 34, { mode: 'lit' }));
  for (let j = 0; j < 28; j++) for (let i = 0; i < 7; i++) img.px(198 + i, 120 + j, i === 0 || j === 0 ? DP[0] : DP[1]); bar(img, 197, 129, 9, 1, 3); bar(img, 197, 139, 9, 1, 3); for (let i = -1; i < 8; i++) img.px(198 + i, 119, ST[5]); for (let j = 0; j < 28; j++) { img.px(197, 120 + j, ST[2]); img.px(205, 120 + j, ST[4]); }
  // lantern bracket between the door and the windows: lamp's lowest edge at 90 over the floor
  box(img, 92, 70, 4, 28, I, 3, { hi: 1 }); rod(img, 96, 74, 104, 74, I, 3, 2); rod(img, 96, 90, 103, 76, I, 3, 1);
  fl.push(lantern(img, 103, 78, { w: 10, h: 17 }));
  // upper storey: five windows, uneven; the storey floor is the stringcourse top (y 96): sill at 40 over it
  for (const [x, m] of [[14, 'closed'], [54, 'lit'], [100, 'dim'], [132, 'closed'], [176, 'lit']]) fl.push(...windowAt(img, x, 96 - 40 - 34 - 0, { mode: m }));
  // a lead downpipe and hopper at the right end
  box(img, 212, 20, 9, 8, I, 3, { hi: 2 }); cylV(img, 214, 28, 5, 60, I, 3); for (const y of [34, 60]) bar(img, 212, y, 9, 2, 4);
  return fl; });

export const ITEMS = [
  lg('lg_drill_arcade', 'The drill-yard arcade: three 50 x 72 segmental arches on 14 wide piers, coping, chalked digit tablets 1 2 3, a dim back wall and a bench', 'floor', drillArcade),
  lg('lg_notice_wall', 'The notice-board wall: a lime-washed wall with a plank-hooded board of 32 slate tablets with chalk names (some struck through, torn or taken down), a bench below', 'floor', noticeWall),
  lg('lg_drill_row', 'The drill-post row: three pells with rope-bound pads and a quintain with a plank board and a hung sandbag (lowest edges 100 and 94) on a chalked gravel strip', 'floor', drillRow),
  lg('lg_barrack_front', 'A barrack block front: two storeys of stretcher-and-header stone, a 72 x 42 door with stoops, a window pair, a barred slit, five uneven upper windows and a lantern bracket (flames)', 'floor', barrackFront),
];
