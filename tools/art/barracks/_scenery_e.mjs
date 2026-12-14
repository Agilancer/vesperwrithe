// Barracks scenery E: 20 wall pieces (feet noted; the baker crops transparent rows, so lifted() carries each piece's height over the floor as an anchor).
//  sc_w_banner_bracket  regimental colours (dull red and slate halves, swallow tail) hanging from a pole on a wall bracket, tail at 90
//  sc_w_board_wall      a notice board nailed to the wall with iron straps, pinned papers, bottom at 90, 32 x 44
//  sc_w_lantern_bracket a hooded lantern hung from a scrolled wall bracket, lowest edge 90, flame near 101 (flames)
//  sc_w_rush_bracket    a rush-light holder on a short wall bracket, lowest edge 90, flame at about 119 (flames)
//  sc_w_peg_rail        a deal peg rail with seven bare pegs, bottom at 56
//  sc_w_shutter_window  a 24 x 32 window in a stone surround, one leaf folded open, a dim pane with a 2 x 2 ember (flames), sill at 40
//  sc_w_barred_slit     an arrow slit 7 x 28, splayed, with two iron cross bars, in a patch of barrack stone, foot at 52
//  sc_w_bell_bracket    a small bell on a wall bracket with a rope tail ending at 90
//  sc_w_timetable       a ruled slate timetable in a deal frame, chalk columns, bottom at 90
//  sc_w_sundial         a square stone dial plate with a gnomon, bottom at 94
//  sc_w_drain_butt      a drain hopper and downpipe into a 34 water butt
//  sc_w_hay_hatch       a loft hatch 22 x 24 with its leaves folded back and a hay wisp, bottom at 88
//  sc_w_wall_bench      a plain deal bench with a back rail on wall brackets, 20 seat
//  sc_w_bunk_pair       a two-tier deal bunk: ticking mattresses, a dull slate blanket on each, posts 72 tall, no figure
//  sc_w_mug_shelf       a shelf of tin mugs and two loaves on iron brackets, at 56
//  sc_w_qm_sign         a hanging bracket sign with the stroked letters QM in bone on a dark board, bottom at 90
//  sc_w_hung_blanket    a slate blanket with a dull red band hung over a rail on two brackets, bottom at 90
//  sc_w_hoist_hook      a rope hoist: pulley in an iron frame on the wall, rope tails and a hook, lowest edge 90
//  sc_w_tether_post     a worn post on a stone footing with an iron ring on a staple at 28
//  sc_w_wash_shelf      a washing shelf with a tin basin, an ewer and a towel rail with a towel, bottom at 36
import { mk, item, lifted, box, cylV, cylH, bar, rod, rim, ashlar, boards, stoneBox, pail, rope, cloth, lantern, mug, loaf, barrel, H, idx, cl, E,
  DP, EA, BK, I, WD, ST, LM, BN, TB, HM, RG, RP, HY, WT, GR, FL, GL } from './_scenery_kit.mjs';

// an iron wall plate with a rod arm running out to the right at y; returns nothing
function bracket(img, x, y0, h, armY, armLen, o = {}) { box(img, x, y0, 4, h, I, 3, { hi: 1 }); img.px(x + 1, y0 + 2, I[5]); img.px(x + 1, y0 + h - 3, I[5]); rod(img, x + 4, armY, x + 4 + armLen, armY, I, 3, 2); if (o.brace !== false) rod(img, x + 4, armY + 12, x + 4 + armLen * 0.7, armY + 1, I, 3, 1); }

const bannerBracket = () => mk(40, 66, (img) => {
  bracket(img, 1, 2, 22, 4, 30, { brace: true });
  // the pole stub carried to the right of the arm, the colours hang from it: red half, slate half, swallow tail
  for (let x = 8; x < 36; x++) { img.px(x, 4, WD[x > 30 ? 5 : 4]); img.px(x, 5, WD[3]); } for (let j = 0; j < 3; j++) img.px(36, 3 + j, WD[2]);
  for (let j = 7; j < 58; j++) { const tail = j > 49 ? Math.min(11, Math.floor((j - 49) * 1.4)) : 0; for (let x = 9; x < 34; x++) { if (tail && x >= 21 - tail && x <= 21 + tail && j > 49 + (11 - Math.abs(x - 21)) * 0.0 && Math.abs(x - 21) < tail) continue; const left = x < 21; const R = left ? TB : HM; const f = (x + (j >> 4)) % 6, t = (left ? 1 : 2) + (f === 0 ? -1 : f >= 5 ? 1 : 0) + (x === 33 ? 1 : 0) + (j === 7 ? 0 : 0); img.px(x, j, idx(R, t)); } }
  for (let x = 9; x < 34; x++) { img.px(x, 7, idx(x < 21 ? TB : HM, x < 21 ? 2 : 3)); }
  for (let j = 7; j < 56; j++) img.px(21, j, DP[1]);
  rope(img, 12, 6, 12, 8); rope(img, 30, 6, 30, 8);
});

const paperOn = (img, x, y, w, h, tilt) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === 0 || i === w - 1 ? BN[3] : LM[3 - (j > h - 3 ? 1 : 0)]); for (let j = 3; j < h - 2; j += 3) for (let i = 2; i < w - 2 - (j % 2); i++) img.px(x + i, y + j, RP[1]); img.px(x + (w >> 1), y, I[4]); if (tilt) { img.px(x + w - 1, y + h - 1, 0); img.px(x + w - 2, y + h - 1, 0); } };
const boardWall = () => mk(38, 52, (img) => {
  box(img, 2, 2, 34, 4, WD, 4, { hi: 2 }); box(img, 2, 46, 34, 4, WD, 3, { hi: 1 });
  box(img, 2, 6, 34, 40, BK, 2, { hi: 0 }); boards(img, 4, 6, 30, 40, { vert: true, bw: 10, seed: 8, R: BK, b: 2, rimR: false });
  for (const x of [2, 32]) { box(img, x, 6, 4, 40, WD, 3, { hi: 1 }); }
  for (const [x, y] of [[2, 3], [31, 3], [2, 44], [31, 44]]) { bar(img, x, y, 5, 4, 3); img.px(x + 2, y + 1, I[5]); }
  paperOn(img, 8, 8, 11, 14, false); paperOn(img, 21, 9, 11, 10, true); paperOn(img, 9, 25, 10, 14, true); paperOn(img, 22, 22, 9, 17, false);
});

const lanternBracket = () => mk(30, 46, (img) => {
  bracket(img, 1, 2, 28, 5, 18, { brace: true });
  // short chain from the arm tip, then the lantern
  for (let y = 8; y < 15; y += 2) { img.px(23, y, I[3]); img.px(23, y + 1, I[4]); } img.px(22, 8, I[2]);
  return [lantern(img, 23, 15, { w: 11, h: 19 })]; });

const rushBracket = () => mk(26, 40, (img) => {
  bracket(img, 1, 14, 20, 24, 10, { brace: false });
  rod(img, 6, 36, 14, 26, I, 3, 2); bar(img, 8, 24, 12, 3, 3);
  for (let i = 9; i < 22; i++) { img.px(i, 27, I[i > 14 ? 4 : 2]); img.px(i, 28, I[1]); }
  rod(img, 14, 23, 12, 17, I, 3, 1); rod(img, 17, 23, 19, 17, I, 3, 1);
  for (let y = 9; y < 24; y++) { img.px(14, y, RP[3]); img.px(15, y, HY[3]); img.px(16, y, HY[2]); }
  return [[15, 9]]; });

const pegRail = () => mk(68, 16, (img) => {
  boards(img, 2, 5, 64, 8, { vert: false, bw: 8, seed: 4, b: 3, rimR: false }); for (let i = 2; i < 66; i++) img.px(i, 5, WD[5]); for (let j = 6; j < 13; j++) img.px(65, j, WD[4]);
  for (const x of [6, 30, 54]) bar(img, x, 4, 4, 10, 3);
  for (let k = 0; k < 7; k++) { const cx = 9 + k * 8; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { if ((i === 0 || i === 4) && (j === 0 || j === 4)) continue; img.px(cx - 2 + i, 6 + j - 0, WD[cl(3 + (i > 2 && j < 3 ? 2 : i > 2 ? 1 : i < 1 ? -1 : 0) + (j === 4 ? -1 : 0), 1, 5)]); } img.px(cx, 8, WD[1]); }
});

const shutterWindow = () => mk(52, 52, (img) => {
  // open leaf (folded flat against the wall at the left, 11 wide), stone surround, the dim pane with a cross of bars
  ashlar(img, 14, 2, 36, 5, { ch: 5, seed: 4, rim: false }); for (let i = 14; i < 50; i++) img.px(i, 2, ST[5]);
  ashlar(img, 14, 7, 4, 36, { seed: 5, rim: false, ch: 6 }); ashlar(img, 46, 7, 4, 36, { seed: 6, rim: false, ch: 6 }); for (let j = 7; j < 43; j++) img.px(49, j, ST[4]);
  box(img, 12, 43, 40, 4, ST, 4, { hi: 2 }); for (let j = 44; j < 47; j++) img.px(51, j, ST[5]);
  for (let j = 7; j < 43; j++) for (let i = 18; i < 46; i++) img.px(i, j, j < 9 || i < 20 ? DP[0] : (i - j > 28 && i - j < 31 ? GL[1] : GL[0]));
  for (const x of [31]) for (let j = 7; j < 43; j++) img.px(x, j, I[2]); for (const y of [20, 31]) for (let i = 18; i < 46; i++) img.px(i, y, I[2]);
  for (let j = 7; j < 43; j++) img.px(45, j, I[3]);
  img.px(36, 33, FL[1]); img.px(37, 33, FL[1]); img.px(36, 34, FL[0]); img.px(37, 34, FL[0]);
  boards(img, 1, 7, 12, 36, { vert: true, bw: 4, seed: 9, b: 3, rimR: false }); bar(img, 1, 12, 12, 3, 3); bar(img, 1, 34, 12, 3, 3); for (let j = 7; j < 43; j++) img.px(12, j, WD[1]);
  return [[37, 35]]; });

const barredSlit = () => mk(26, 48, (img) => {
  ashlar(img, 2, 2, 22, 44, { seed: 9, ch: 8 });
  // the splayed slit: a dark opening 7 wide x 28 tall with a stone splay either side that widens toward the base
  for (let j = 0; j < 28; j++) { const sp = j < 3 ? 0 : (j > 24 ? 2 : 0); for (let i = 9 - sp; i < 16 + sp; i++) img.px(i, 9 + j, j < 1 ? DP[0] : (i < 10 ? DP[0] : DP[1])); }
  for (let j = 9; j < 37; j++) { img.px(8, j, ST[2]); img.px(16, j, ST[4]); }
  for (const y of [18, 28]) bar(img, 7, y, 11, 1, 3);
  for (let i = 8; i < 17; i++) { img.px(i, 8, ST[5]); }
});

const bellBracket = () => mk(40, 68, (img) => {
  bracket(img, 1, 2, 22, 5, 26, { brace: true });
  box(img, 18, 5, 12, 3, WD, 3, { hi: 1 });
  const BZ = E.bronze; const cx = 25;
  for (let j = 0; j < 16; j++) { const t = j / 15, hw = 2.5 + 7 * Math.pow(t, 2) + (j > 13 ? 1 : 0); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, 8 + j, BZ[cl(3 + (u < 0.15 ? -2 : u < 0.4 ? -1 : u < 0.62 ? 0 : u < 0.85 ? 1 : 0) - (j > 14 ? 1 : 0) + (j === 0 ? 1 : 0), 1, 5)]); } }
  for (let x = 17; x < 34; x++) img.px(x, 23, BZ[x > 25 ? 4 : 2]);
  img.px(24, 24, I[3]); img.px(25, 24, I[4]); img.px(25, 25, I[3]);
  // a wheel-arm on the headstock: the rope runs down from its end to a knot and a tail
  rod(img, 29, 8, 33, 14, WD, 3, 2); for (let y = 14; y < 62; y++) { img.px(33, y, RP[y % 4 < 2 ? 2 : 3]); img.px(34, y, RP[3]); } for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(32 + i, 56 + j, RP[3]);
  for (let y = 62; y < 66; y++) { img.px(32, y, RP[2]); img.px(33, y, RP[3]); img.px(35, y, RP[2]); }
});

const timetable = () => mk(40, 44, (img) => {
  box(img, 2, 2, 36, 40, WD, 3, { hi: 2 }); box(img, 5, 5, 30, 34, HM, 0, { hi: 0 }); for (let j = 5; j < 39; j++) for (let i = 5; i < 35; i++) img.px(i, j, j === 5 ? HM[0] : i === 5 ? HM[0] : HM[1 + ((i * 3 + j) % 17 === 0 ? 1 : 0)]);
  // chalk ruling: a heading line, three columns, and rows of short broken entries
  for (let i = 7; i < 33; i++) img.px(i, 11, BN[2]); for (const x of [14, 23]) for (let j = 7; j < 37; j++) if (j % 7 !== 0) img.px(x, j, BN[2]);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x0 = 7 + c * 9, y0 = 15 + r * 6, L = 3 + ((r * 3 + c * 5) % 4); for (let i = 0; i < L; i++) img.px(x0 + i, y0, BN[1 + (i === L - 1 ? 0 : 1)]); }
  for (let i = 8; i < 14; i++) img.px(i, 8, BN[3]); for (let i = 16; i < 21; i++) img.px(i, 8, BN[3]); for (let i = 25; i < 31; i++) img.px(i, 8, BN[3]);
  for (const [x, y] of [[3, 3], [34, 3], [3, 39], [34, 39]]) { img.px(x, y, I[4]); img.px(x + 1, y, I[3]); }
});

const sundial = () => mk(30, 30, (img) => {
  // a square slab, lit on its top and right; hour lines fan from the gnomon root, cut as grooves; an iron gnomon rod and its short shadow
  for (let j = 3; j < 27; j++) for (let i = 3; i < 27; i++) img.px(i, j, ST[j === 3 ? 5 : i === 26 ? 4 : i === 3 || j === 26 ? 2 : 3 + ((i + j) % 13 === 0 ? 1 : 0)]);
  for (let j = 6; j < 24; j++) for (let i = 6; i < 24; i++) { const d = Math.hypot(i - 14.5, j - 23.5); if (d > 15.4 && d < 16.6) img.px(i, j, ST[2]); }
  for (const [dx, dy] of [[-15, -12], [-9, -16], [0, -18], [9, -16], [15, -12]]) for (let s = 5; s < 17; s++) { const x = Math.round(15 + dx * s / 18), y = Math.round(23 + dy * s / 18); img.px(x, y, ST[1]); img.px(x + 1, y, ST[2]); }
  rod(img, 15, 23, 15, 15, I, 3, 2); img.px(15, 14, I[5]); img.px(16, 14, I[4]);
  for (let j = 16; j < 22; j++) img.px(18 + Math.floor((j - 16) / 3), j, ST[1]);
});

const drainButt = () => mk(36, 76, (img) => {
  // a hopper head and a square downpipe from it, bracketed at two heights, ending over a stave butt with a lid
  box(img, 6, 2, 12, 9, I, 3, { hi: 2 }); box(img, 4, 2, 16, 3, I, 4, { hi: 1 }); for (let i = 7; i < 17; i += 3) img.px(i, 7, DP[1]);
  cylV(img, 10, 11, 5, 31, I, 3); for (const y of [14, 30]) bar(img, 8, y, 9, 2, 4);
  box(img, 6, 42, 14, 3, I, 3, { hi: 1 }); img.px(10, 43, DP[0]);
  barrel(img, 19, 38, 30, 33, { seed: 5, b: 2, hoops: [4, 11, 22, 29] });
  box(img, 6, 36, 26, 3, WD, 4, { hi: 2 }); for (let x = 8; x < 30; x++) img.px(x, 36, WD[5]);
  for (let j = 45; j < 50; j++) img.px(11, j, WT[3]);
  gravelFoot(img);
});
function gravelFoot(img) { for (let i = 4; i < 34; i += 6) { img.px(i, 71, ST[3]); img.px(i + 1, 71, ST[3]); } }

const hayHatch = () => mk(44, 44, (img) => {
  stoneBox(img, 2, 2, 40, 5, { seed: 3, ch: 5 });
  box(img, 6, 6, 32, 5, WD, 4, { hi: 2 });
  for (let j = 11; j < 37; j++) for (let i = 10; i < 34; i++) img.px(i, j, j < 13 ? DP[0] : DP[1 + (i > 28 ? 0 : 0)]);
  // the opening is 22 x 24; hay at its sill and a wisp over the edge; the two leaves are folded back against the wall
  for (let i = 11; i < 33; i++) { img.px(i, 35, HY[3]); img.px(i, 34, i % 5 < 3 ? HY[2] : HY[3]); img.px(i, 36, HY[1]); } for (let k = 0; k < 3; k++) for (let p = 0; p < 5; p++) img.px(14 + k * 7 + (p >> 1), 33 - p, HY[3 + (p > 3 ? 1 : 0)]);
  box(img, 5, 11, 5, 26, WD, 3, { hi: 1 }); box(img, 34, 11, 5, 26, WD, 3, { hi: 1 }); bar(img, 5, 16, 5, 2, 3); bar(img, 5, 30, 5, 2, 3); bar(img, 34, 16, 5, 2, 3); bar(img, 34, 30, 5, 2, 3);
  box(img, 6, 37, 32, 4, WD, 3, { hi: 2 }); for (let i = 6; i < 38; i++) img.px(i, 37, WD[5]);
});

const wallBench = () => mk(72, 40, (img) => {
  boards(img, 2, 18, 68, 4, { vert: false, bw: 4, seed: 6, b: 4, rimR: false }); for (let i = 2; i < 70; i++) img.px(i, 18, WD[5]);
  for (const x of [6, 60]) { box(img, x, 22, 5, 17, WD, 3, { hi: 1 }); } box(img, 5, 37, 8, 2, WD, 1); box(img, 59, 37, 8, 2, WD, 1); bar(img, 10, 30, 52, 2, 2, WD);
  // a back rail on two posts into the wall
  for (const x of [8, 58]) box(img, x, 4, 4, 14, WD, 3, { hi: 1 }); boards(img, 4, 5, 64, 7, { vert: false, bw: 7, seed: 2, b: 3, rimR: false }); for (let i = 4; i < 68; i++) img.px(i, 5, WD[5]);
});

const bunkPair = () => mk(70, 76, (img) => {
  for (const x of [2, 62]) { cylV(img, x, 1, 5, 70, WD, 3, { grain: true, seed: x }); box(img, x - 1, 68, 7, 3, WD, 2); }
  for (const y of [58, 28]) {
    // the bed board and a ticking mattress with striped ticking, a roll at the near edge, a slate blanket folded at the foot
    box(img, 2, y, 66, 4, WD, 3, { hi: 2 }); for (let i = 3; i < 67; i++) img.px(i, y, WD[5]);
    for (let j = 0; j < 7; j++) for (let i = 0; i < 60; i++) { const st = (i >> 2) % 2 === 0; img.px(5 + i, y - 8 + j, idx(LM, (st ? 3 : 2) - (j === 6 ? 1 : 0) + (j === 0 ? 0 : 0) - (i < 2 ? 1 : 0))); } for (let i = 0; i < 60; i++) img.px(5 + i, y - 8, LM[3]);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 20; i++) img.px(45 + i, y - 11 + j, idx(HM, (i % 7 === 0 ? 0 : 2) + (j === 0 ? 1 : 0) + (i > 17 ? 1 : 0) - (j === 7 ? 1 : 0))); for (let i = 45; i < 65; i++) img.px(i, y - 6, TB[1]);
    box(img, 6, y - 11, 14, 5, LM, 3, { hi: 1 }); }
  bar(img, 5, 14, 60, 4, 2, WD); box(img, 2, 1, 66, 4, WD, 4, { hi: 2 }); for (let i = 3; i < 67; i++) img.px(i, 1, WD[5]);
  box(img, 31, 62, 2, 7, WD, 2);
});

const mugShelf = () => mk(64, 22, (img) => {
  boards(img, 3, 12, 58, 4, { vert: false, bw: 4, seed: 7, b: 4, rimR: false }); for (let i = 3; i < 61; i++) img.px(i, 12, WD[5]);
  for (const x of [8, 51]) { bar(img, x, 15, 3, 6, 3); rod(img, x + 1, 20, x + 6, 16, I, 3, 1); }
  for (const x of [8, 17, 25, 33]) mug(img, x, 12); loaf(img, 43, 12, 9); loaf(img, 53, 12, 8);
});

const qmSign = () => mk(40, 40, (img) => {
  bracket(img, 1, 2, 18, 5, 30, { brace: true });
  for (const x of [14, 31]) { for (let y = 6; y < 12; y += 2) { img.px(x, y, I[3]); img.px(x, y + 1, I[4]); } }
  box(img, 9, 12, 28, 22, WD, 2, { hi: 1 }); box(img, 11, 14, 24, 18, BK, 1, { hi: 0 });
  // Q and M in 2 px strokes, bone on dark
  const L = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, BN[3]); };
  L(15, 18, 7, 2); L(15, 18, 2, 10); L(20, 18, 2, 10); L(15, 26, 7, 2); L(21, 26, 3, 2); L(23, 28, 2, 1);
  L(26, 18, 2, 10); L(32, 18, 2, 10); L(28, 19, 2, 3); L(30, 19, 2, 3); L(29, 22, 2, 2);
});

const hungBlanket = () => mk(50, 52, (img) => {
  for (const x of [3, 41]) { box(img, x, 2, 4, 16, I, 3, { hi: 1 }); rod(img, x + 2, 2, x + 2, 8, I, 3, 1); }
  for (let x = 2; x < 48; x++) { img.px(x, 3, WD[x > 40 ? 5 : 4]); img.px(x, 4, WD[3]); img.px(x, 5, WD[2]); }
  // the blanket hangs doubled over the rail: front fold shorter than the back, plain dull-red band, slate body with three-tone folds
  cloth(img, 7, 6, 36, 40, HM, 2, { p: 6, seed: 4 });
  for (let j = 33; j < 37; j++) for (let i = 7; i < 43; i++) img.px(i, 6 + j - 6 + 0, idx(TB, 1 + ((i + 2) % 6 === 0 ? -1 : (i + 2) % 6 >= 5 ? 1 : 0) + (j === 33 ? 1 : 0)));
  for (let i = 7; i < 43; i++) img.px(i, 45, HM[1]); for (let i = 7; i < 43; i++) img.px(i, 6, HM[3]);
  for (let j = 6; j < 46; j += 1) img.px(42, j, HM[3]);
});

const hoistHook = () => mk(36, 62, (img) => {
  // a wall plate, a pulley wheel in a forked iron frame, a rope over it with one hanging end ending in a hook (lowest edge at the image foot), the haul end left slack
  box(img, 13, 2, 10, 5, I, 3, { hi: 2 }); rod(img, 14, 6, 14, 18, I, 3, 2); rod(img, 21, 6, 21, 18, I, 3, 2);
  for (let y = 7; y < 18; y++) for (let x = 15; x < 21; x++) { const d = Math.hypot(x + 0.5 - 18, y + 0.5 - 12); if (d <= 4.6) img.px(x, y, d < 1.6 ? I[0] : I[d > 3.6 ? 5 : 3]); }
  for (let y = 12; y < 50; y++) { img.px(15, y, RP[3 - (y % 5 === 0 ? 1 : 0)]); img.px(16, y, RP[3]); }
  for (let y = 12; y < 30; y++) { img.px(20, y, RP[3 - (y % 5 === 0 ? 1 : 0)]); img.px(21, y, RP[3]); } for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) img.px(20 + i, 30 + j, RP[3]);
  box(img, 13, 50, 6, 4, I, 3, { hi: 1 }); for (let j = 0; j < 7; j++) { img.px(15, 54 + j, I[j < 3 ? 4 : 3]); img.px(16, 54 + j, I[3]); } for (let i = 0; i < 4; i++) { img.px(15 + i, 60, I[3]); } img.px(18, 59, I[4]); img.px(18, 58, I[4]);
});

const tetherPost = () => mk(28, 54, (img) => {
  stoneBox(img, 4, 46, 20, 7, { seed: 14 });
  cylV(img, 9, 4, 10, 43, WD, 2, { grain: true, seed: 12 });
  for (let j = 24; j < 38; j++) for (let i = 9; i < 19; i++) if ((i + j) % 6 < 2) img.px(i, j, WD[4]);
  box(img, 8, 2, 12, 3, WD, 4, { hi: 1 }); bar(img, 8, 40, 12, 2, 3);
  // the staple and a heavy ring hanging from it at 28 over the floor
  bar(img, 16, 18, 4, 3, 3); for (let j = 0; j < 12; j++) { const hw = Math.sqrt(Math.max(0, 1 - ((j - 5.5) / 6) ** 2)) * 5.4; img.px(Math.round(17.5 - hw), 21 + j, I[3]); img.px(Math.round(17.5 + hw) - 0, 21 + j, I[4]); } img.px(17, 20, I[4]); img.px(18, 20, I[4]); img.px(17, 33, I[3]); img.px(18, 33, I[3]);
  for (let i = 4; i < 23; i += 6) img.px(i, 53, ST[3]);
});

const washShelf = () => mk(56, 40, (img) => {
  boards(img, 3, 22, 50, 4, { vert: false, bw: 4, seed: 3, b: 4, rimR: false }); for (let i = 3; i < 53; i++) img.px(i, 22, WD[5]);
  for (const x of [8, 45]) { bar(img, x, 25, 3, 8, 3); rod(img, x + 1, 31, x + 6, 26, I, 3, 1); }
  // tin basin: a wide shallow bowl; an ewer with a lip and handle
  for (let j = 0; j < 8; j++) { const hw = 8 - Math.round(Math.pow((7 - j) / 7, 1.6) * 3.5), x0 = 18 - hw, x1 = 18 + hw; for (let x = x0; x < x1; x++) { const u = (x - x0) / (x1 - x0); img.px(x, 14 + j, HM[cl(3 + (u > 0.65 ? 1 : u < 0.2 ? -1 : 0) - (j > 5 ? 1 : 0), 0, 5)]); } }
  for (let x = 9; x < 27; x++) img.px(x, 14, HM[x > 18 ? 5 : 4]); for (let x = 10; x < 26; x++) img.px(x, 15, DP[2]);
  for (let j = 0; j < 12; j++) { const hw = 3 + (j > 7 ? 1 : 0) + (j < 2 ? 0 : 0), x0 = 40 - hw, x1 = 40 + hw; for (let x = x0; x < x1; x++) img.px(x, 11 + j, HM[cl(3 + (x > 40 ? 1 : x < 38 ? -1 : 0) + (j === 0 ? 1 : 0), 0, 5)]); }
  img.px(36, 11, HM[4]); img.px(35, 12, HM[3]); for (let j = 13; j < 19; j++) img.px(44, j, HM[3]); img.px(43, 13, HM[4]); img.px(43, 18, HM[3]);
  // a towel rail below: a rod on two eyes with a linen towel folded over it
  rod(img, 6, 30, 50, 30, WD, 3, 2); cloth(img, 22, 30, 16, 8, LM, 2, { p: 4, seed: 2 }); for (let i = 22; i < 38; i++) img.px(i, 37, LM[1]);
});

export const ITEMS = [
  lifted(item('sc_w_banner_bracket', 'Regimental colours in dull red and slate halves with a swallow tail, hung from a pole on a wall bracket; tail at 90', 'wall', bannerBracket), 90),
  lifted(item('sc_w_board_wall', 'A notice board nailed to the wall with iron straps and pinned papers, bottom at 90', 'wall', boardWall), 90),
  lifted(item('sc_w_lantern_bracket', 'A hooded lantern on a chain from a scrolled wall bracket, lowest edge 90 (flames)', 'wall', lanternBracket), 90),
  lifted(item('sc_w_rush_bracket', 'A rush-light holder on a short wall bracket, lowest edge 90, flame about 119 (flames)', 'wall', rushBracket), 90),
  lifted(item('sc_w_peg_rail', 'A deal peg rail with seven bare pegs, bottom at 56', 'wall', pegRail), 56),
  lifted(item('sc_w_shutter_window', 'A 24 x 32 window in a stone surround with one shutter leaf folded open and a dim pane with a 2 x 2 ember; sill at 40 (flames)', 'wall', shutterWindow), 40),
  lifted(item('sc_w_barred_slit', 'An arrow slit 7 x 28 with two iron bars in a patch of barrack stone, foot at 52', 'wall', barredSlit), 52),
  lifted(item('sc_w_bell_bracket', 'A small bronze bell on a wall bracket with a rope tail ending at 90', 'wall', bellBracket), 90),
  lifted(item('sc_w_timetable', 'A ruled slate duty timetable in a deal frame, chalk columns, bottom at 90', 'wall', timetable), 90),
  lifted(item('sc_w_sundial', 'A square stone sundial plate with a gnomon, bottom at 94', 'wall', sundial), 94),
  lifted(item('sc_w_drain_butt', 'A drain hopper and downpipe running into a 34 water butt', 'wall', drainButt), 0),
  lifted(item('sc_w_hay_hatch', 'A hay-loft hatch 22 x 24 in a timber surround, leaves folded back, hay at the sill, bottom at 88', 'wall', hayHatch), 88),
  lifted(item('sc_w_wall_bench', 'A plain deal bench with a back rail on two wall posts, seat 20', 'wall', wallBench), 0),
  lifted(item('sc_w_bunk_pair', 'A two-tier deal bunk, 72 tall, ticking mattresses and slate blankets (no figure)', 'wall', bunkPair), 0),
  lifted(item('sc_w_mug_shelf', 'A shelf of tin mugs and two loaves on iron brackets, at 56', 'wall', mugShelf), 56),
  lifted(item('sc_w_qm_sign', 'A hanging bracket sign with stroked letters QM, lowest edge 90', 'wall', qmSign), 90),
  lifted(item('sc_w_hung_blanket', 'A slate blanket with a dull red band doubled over a rail on two brackets, bottom at 90', 'wall', hungBlanket), 90),
  lifted(item('sc_w_hoist_hook', 'A rope hoist: iron-framed pulley on the wall, a slack end and a hook, lowest edge 90', 'wall', hoistHook), 90),
  lifted(item('sc_w_tether_post', 'A worn post on a stone footing with an iron ring on a staple at 28', 'wall', tetherPost), 0),
  lifted(item('sc_w_wash_shelf', 'A washing shelf with a tin basin and an ewer, a towel rail below, bottom at 36', 'wall', washShelf), 36),
];
