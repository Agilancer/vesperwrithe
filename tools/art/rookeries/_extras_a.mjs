// THE ROOKERIES EXTRAS ROSTER (48). Silvered board-and-batten, lime-wash flaking to lath, tarpaper, rope, lashed poles, mud and puddles, a few small lit panes.
// floor decals (_extras_a, low-saturation, never pickup-like): ex_mud_wall_foot 40x9 | ex_straw_scatter 32x6 | ex_plank_puddle 40x7 | ex_bucket_ring 18x5 | ex_wet_footprints 44x5
//   ex_feather_scatter 24x6 | ex_chalk_hopscotch 36x6 | ex_gutter_mud_run 48x7 | ex_tar_splash 22x6
// wall decals (_extras_b): ex_rain_streaks_sill 26x30 | ex_limewash_spall 34x28 | ex_washing_drips 20x26 | ex_lath_hole 26x22 | ex_moss_shingle 30x14 | ex_rope_marks_post 10x28
//   ex_chalk_tallies 22x14 | ex_bird_lime 10x16 | ex_cobweb_corner 24x24 | ex_boot_scuffs 22x12 | ex_notice_bill 16x22 | ex_fresh_board_patch 22x30 | ex_nail_strap_rust 24x10
//   ex_rush_scar 14x12 | ex_child_chalk_house 18x18
// trim, 12 (_extras_c; openings measured after the outline: doors 42 x 72, windows 26 x 34): ex_door_frame_timber | ex_door_frame_corbel | ex_door_frame_batten | ex_door_frame_limewash
//   ex_window_shuttered_open | ex_window_shuttered_shut | ex_eave_board | ex_corner_post | ex_rope_cleat | ex_stair_stringer | ex_step_edge | ex_sill_board
// columns (_extras_d, at floor, 100..130): ex_lashed_pole 18x116 | ex_bridge_anchor_post 22x104 | ex_timber_post 20x112 | ex_chimney_stack_foot 36x122 | ex_lamp_post (flames) 26x128 | ex_washing_pole 18x120
// lights (_extras_e, {img, flames}): ex_lantern_on_post | ex_hanging_lamp | ex_wall_bracket_lamp | ex_rush_holder_post | ex_window_glow | ex_rooftop_lamp
import { D, Img, ST, DP, IR, WD, BK, EA, FL, GR, LF, MS, WT, LM, MD, RB, RP, SV, WX, hash, idx, hl, vl, rc, over, lineC, blob, nail, nails, timber, boards, done } from './_extras_kit.mjs';

// ---- mud at a wall foot: a trodden band, with splash flicks thrown up the board, 2 to 3 px groups
const mudFoot = (img) => {
  for (let x = 0; x < 40; x++) { const e = Math.min(x, 39 - x), ht = Math.min(4, 1 + Math.floor(e / 2)) + (hash(x >> 2, 3, 4) > 0.6 ? 1 : 0);
    for (let j = 0; j < ht; j++) { const y = 8 - j; img.px(x, y, j === ht - 1 ? MD[3] : j === 0 ? MD[0] : MD[2]); } }
  for (const [x, y, w, h] of [[4, 4, 3, 3], [13, 2, 2, 4], [18, 4, 3, 2], [26, 3, 2, 4], [32, 5, 3, 2], [9, 5, 2, 2]]) { rc(img, x, y, w, h, MD[2]); hl(img, x, y, w, MD[3]); vl(img, x, y + 1, h - 1, MD[1]); }
  hl(img, 20, 6, 4, MD[4]); hl(img, 6, 7, 3, MD[4]); };

// ---- straw: short bent stalks lying every way, a pale lit side and a dark under-edge
const straw = (img) => {
  const st = (x, y, l, dy) => { for (let i = 0; i < l; i++) { const yy = y + Math.round(i * dy); img.px(x + i, yy, RB[3]); img.px(x + i, yy + 1, RB[1]); } };
  st(0, 3, 7, 0.1); st(9, 0, 6, 0.5); st(10, 4, 8, -0.1); st(20, 1, 6, 0.4); st(19, 4, 7, 0.0); st(27, 3, 5, -0.3); st(4, 0, 3, 0.2); st(25, 0, 4, 0.3);
  hl(img, 15, 1, 2, RB[2]); hl(img, 30, 5, 2, RB[2]); };

// ---- a puddle with a plank laid across it: still water in a rut, a grey band of sky, the plank lit on its top edge
const plankPuddle = (img) => {
  blob(img, 20, 3.8, 19, 2.8, 5, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? MD[1] : v < -0.25 ? WT[1] : WT[0]), 0.3);
  hl(img, 8, 3, 6, MS[0]); hl(img, 25, 4, 5, MS[0]); hl(img, 12, 5, 4, MS[1]);
  rc(img, 3, 1, 34, 3, SV[2]); hl(img, 3, 1, 34, SV[4]); hl(img, 3, 3, 34, SV[0]); vl(img, 36, 1, 3, SV[3]); nails(img, 6, 2, 2, 24);
  hl(img, 14, 2, 6, SV[1]); hl(img, 4, 4, 5, MD[3]); hl(img, 31, 4, 5, MD[3]); };

// ---- the wet ring a pail left, a flat dark ellipse with a pale lip
const bucketRing = (img) => {
  for (let x = 0; x < 18; x++) { const u = (x - 8.5) / 8.5, h = Math.sqrt(Math.max(0, 1 - u * u));
    const top = Math.round(2 - h * 1.6), bot = Math.round(2 + h * 1.6);
    img.px(x, top, MD[3]); img.px(x, bot, x > 8 ? MD[2] : MD[0]); if (h < 0.6) { img.px(x, top + 1, MD[0]); img.px(x, bot - 1, MD[0]); } }
  hl(img, 4, 2, 10, MD[1]); hl(img, 6, 3, 4, WT[0]); hl(img, 0, 2, 2, MD[0]); hl(img, 16, 2, 2, MD[2]); };

// ---- wet boot prints, an alternating line walking left to right, the oldest on the left drying paler
const prints = (img) => {
  for (let k = 0; k < 6; k++) { const x = 1 + k * 7, y = k % 2 ? 2 : 0, dry = k < 2; const c = dry ? MD[2] : MD[0], hi = dry ? MD[3] : MD[1];
    rc(img, x, y, 3, 2, c); rc(img, x + 3, y, 3, 1, c); hl(img, x, y + 2, 3, hi); hl(img, x + 3, y + 1, 3, hi); if (k > 2) img.px(x + 1, y + 1, WT[0]); } };

// ---- feathers: pigeon-grey, each a quill and a vane in two tones, drifted in the lane
const feathers = (img) => {
  const f = (x, y, l, dir) => { for (let i = 0; i < l; i++) { const xx = x + i * dir, yy = y + (i > 1 ? (i & 1 ? 0 : 0) : 0); img.px(xx, yy, LM[3]); if (i > 0 && i < l - 1) { img.px(xx, yy + 1, i % 2 ? LM[2] : LM[1]); } } img.px(x, y, LM[4]); };
  f(1, 2, 6, 1); f(9, 1, 5, 1); f(14, 3, 7, -1); f(17, 4, 5, 1); f(4, 4, 4, 1);
  hl(img, 20, 1, 2, LM[2]); };

// ---- chalk hopscotch, drawn flat on the ground and seen low: a run of squares, then a pair, a rubbed number and a pebble
const hop = (img) => {
  const C = LM[3], c2 = LM[2];
  const box = (x, y, w, h) => { hl(img, x, y, w, C); hl(img, x, y + h - 1, w, c2); vl(img, x, y, h, C); vl(img, x + w - 1, y, h, c2); };
  box(1, 1, 7, 4); box(7, 1, 7, 4); box(13, 1, 7, 4); box(19, 0, 7, 3); box(19, 3, 7, 3); box(26, 1, 8, 4);
  hl(img, 3, 2, 3, LM[1]); vl(img, 16, 2, 2, LM[1]); hl(img, 28, 2, 4, c2); rc(img, 22, 4, 2, 1, MD[3]); };

// ---- the gutter of the lane: a dark wet channel between two heaped banks, a dull sheen on the water, a few stones in the bed
const gutterRun = (img) => {
  for (let x = 0; x < 48; x++) { const wob = hash(x >> 3, 2, 5) > 0.6 ? 1 : 0, e = Math.min(x, 47 - x); if (e < 2) continue;
    img.px(x, 0 + wob, MD[3]); img.px(x, 1 + wob, MD[2]); img.px(x, 2 + wob, MD[0]); img.px(x, 3 + wob, WT[0]); img.px(x, 4 + wob, WT[0]); img.px(x, 5 + wob, MD[2]); if (e > 3) img.px(x, 6, MD[1]); }
  for (const x of [6, 17, 29, 38]) hl(img, x, 3, 5, MS[0]);
  for (const [x, y] of [[11, 4], [24, 3], [33, 4]]) { rc(img, x, y, 3, 2, ST[2]); hl(img, x, y, 3, ST[4]); }
  hl(img, 20, 0, 4, MD[4]); };

// ---- tar splash: black pitch dropped from a brush, a big drop with a glint and four lesser ones, a pitch-stained edge
const tar = (img) => {
  blob(img, 7, 3, 5.5, 2.2, 3, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? DP[1] : DP[0]), 0.3);
  hl(img, 5, 2, 3, ST[2]); img.px(8, 2, ST[3]);
  for (const [x, y, w] of [[14, 2, 3], [18, 4, 2], [11, 5, 2], [20, 1, 2]]) { hl(img, x, y, w, DP[0]); hl(img, x, y + 1, w - 1, DP[1]); }
  hl(img, 13, 3, 2, BK[1]); };

export const ITEMS_A = [
  D('ex_mud_wall_foot', 'Lane mud trodden along a wall foot with splashes thrown up the boards', 'floor', 40, 9, mudFoot),
  D('ex_straw_scatter', 'Scattered straw stalks, bedding swept out of a door', 'floor', 32, 6, straw),
  D('ex_plank_puddle', 'A puddle in a rut with a plank laid across it as a step', 'floor', 40, 7, plankPuddle),
  D('ex_bucket_ring', 'The wet ring a pail left on the ground', 'floor', 18, 5, bucketRing),
  D('ex_wet_footprints', 'A line of wet boot prints, the oldest drying out', 'floor', 44, 5, prints),
  D('ex_feather_scatter', 'Grey pigeon feathers drifted in the lane', 'floor', 24, 6, feathers),
  D('ex_chalk_hopscotch', 'A child\'s chalk hopscotch run on the ground, rubbed and scuffed, a pebble in one square', 'floor', 36, 6, hop),
  D('ex_gutter_mud_run', 'The lane gutter: a wet channel between heaped mud banks with a few stones', 'floor', 48, 7, gutterRun),
  D('ex_tar_splash', 'Black pitch dripped from a brush onto the boards', 'floor', 22, 6, tar),
];
