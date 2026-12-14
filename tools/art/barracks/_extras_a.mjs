// THE BARRACKS WARD EXTRAS ROSTER (48). Scrubbed slate stone in stretcher-and-header bond, chipped lime-wash, scrubbed deal, beaten gravel ruled with chalk.
// floor decals (_extras_a, low-saturation): ex_chalk_drill_line 56x4 | ex_chalk_circle_cross 44x9 | ex_boot_scuff_arcs 40x8 | ex_gravel_drag 36x6 | ex_spilled_water 38x6
//   ex_mud_splatter 32x7 | ex_stable_straw 40x8 | ex_wheel_ruts 64x7 | ex_hoof_prints 44x7 | ex_cookhouse_ash 38x7 | ex_limewash_flakes 30x6 | ex_trough_moss 30x10
// wall decals (_extras_b): ex_chalk_tally 24x12 | ex_notice_scrap 14x20 | ex_limewash_spall 36x28 | ex_bird_lime 8x14 | ex_cobweb_corner 24x24 | ex_cookhouse_soot 30x36
//   ex_chalk_bay_number 14x18 | ex_rain_streak_sill 24x34 | ex_shutter_stay_strap 22x12 | ex_boot_kick_marks 24x14 | ex_rust_nail_row 22x12 | ex_bill_remnants 20x22
// trim, 12 (_extras_c; doors 42 x 72 and windows 26 x 34 measured INSIDE the jambs after the outline): ex_door_lintel_stone | ex_door_frame_timber | ex_door_frame_studded
//   ex_door_arch_segmental | ex_window_shutters_open | ex_window_shutters_shut | ex_string_course | ex_eave_boards | ex_step_edge | ex_sill_corbelled | ex_sentry_box_trim | ex_stable_halfdoor_frame
// columns (_extras_d, at floor, 100..130): ex_flagstaff | ex_drill_quintain_post | ex_gate_pier | ex_lamp_post_cold | ex_hitching_post | ex_timber_post
// lights (_extras_e, {img, flames}): ex_lantern_post | ex_bracket_lamp | ex_guardroom_lamp | ex_rush_post | ex_mess_window_glow | ex_stable_lantern
import { D, Img, ST, DP, IR, WD, BK, EA, WT, MS, CL, GR, LF, LM, CH, MD, RB, hash, idx, hl, vl, rc, over, lineC, blob, fleck, moss } from './_extras_kit.mjs';

// ---- a chalk drill line: a ruled line, 2 px, laid in broken lengths, worn at the ends, a boot-dust smear under it, a short tick across one joint
const chalkLine = (img) => {
  for (const [x, l] of [[1, 11], [14, 9], [26, 12], [41, 6], [50, 5]]) { hl(img, x, 1, l, CH[1]); hl(img, x + 1, 2, l - 2, CH[0]); if (l > 8) hl(img, x + 3, 3, l - 6, EA[3]); }
  rc(img, 26, 0, 2, 4, CH[0]); img.px(26, 0, CH[1]); img.px(27, 0, CH[1]); };

// ---- a chalk ring with two cross marks, the ring on the ground seen low: broken in arcs, the upper edge lit
const chalkCircle = (img) => {
  const cx = 21.5, cy = 4, rx = 20.5, ry = 3.0;
  for (let x = 1; x < 43; x++) { const u = (x + 0.5 - cx) / rx, s = Math.sqrt(Math.max(0, 1 - u * u)), yt = Math.round(cy - ry * s), yb = Math.round(cy + ry * s);
    if (hash(x >> 3, 5, 2) < 0.2) continue;
    img.px(x, yt, CH[1]); img.px(x, yb, CH[0]); }
  hl(img, 14, 4, 5, CH[1]); vl(img, 16, 3, 3, CH[0]); hl(img, 26, 4, 5, CH[1]); vl(img, 28, 3, 3, CH[0]);
  hl(img, 5, 8, 6, EA[3]); hl(img, 32, 8, 5, EA[3]); };

// ---- boot-scuff arcs: three sweeps where heels pivoted on the gravel: a dark furrow with a lit lip of thrown stones above it
const bootArcs = (img) => {
  for (const [rx, ry, seed] of [[34, 5, 1], [25, 4, 2], [17, 3, 3]]) {
    for (let x = 2; x <= 2 + rx; x++) { const u = (x - 2) / rx, y = Math.round(7 - ry * Math.sqrt(Math.max(0, 1 - u * u)));
      if (hash(x >> 3, seed, 7) < 0.2 || x > 36) continue;
      img.px(x, y, EA[0]); img.px(x, y + 1, EA[1]); img.px(x, y - 1, EA[3]); } }
  for (const [x, y] of [[6, 2], [16, 3], [27, 4], [33, 6]]) fleck(img, x, y, 3, ST[3]); };

// ---- a drag in the gravel: a flat swept channel, the gravel heaped at its far end in 2 to 4 px stones
const gravelDrag = (img) => {
  for (let x = 2; x < 29; x++) { const e = Math.min(x - 2, 28 - x); hl(img, x, 2, 1, EA[4]); img.px(x, 3, EA[1]); if (e > 1) img.px(x, 4, EA[1]); if (e > 2 && hash(x >> 2, 4, 6) > 0.3) img.px(x, 1, EA[3]); }
  for (const [x, y, w] of [[28, 1, 4], [30, 3, 3], [26, 0, 3], [33, 3, 2], [31, 5, 3]]) fleck(img, x, y, w, ST[3]);
  hl(img, 5, 5, 4, ST[2]); hl(img, 14, 5, 3, ST[2]); };

// ---- spilt water: a dark wet patch on the gravel with a dull sky sheen and a few drops thrown ahead of it
const spilled = (img) => {
  blob(img, 17, 3.2, 15, 2.5, 4, (x, y, d, u, v) => img.px(x, y, d > 0.82 ? EA[0] : d > 0.55 ? WT[0] : WT[1]), 0.35);
  hl(img, 9, 2, 6, CL[2]); hl(img, 13, 3, 4, MS[0]); hl(img, 22, 3, 4, CL[2]);
  rc(img, 33, 2, 2, 2, WT[0]); hl(img, 33, 2, 2, MS[0]); rc(img, 35, 4, 2, 1, WT[0]); };

// ---- mud flung up from a boot: a core, a lit crest, drops thrown out in 2 to 3 px groups
const mud = (img) => {
  blob(img, 12, 4, 7, 2.4, 6, (x, y, d, u, v) => img.px(x, y, d > 0.7 ? MD[1] : v < -0.2 ? MD[3] : MD[2]), 0.35);
  hl(img, 8, 2, 4, MD[4]);
  for (const [x, y, w, h] of [[22, 3, 3, 2], [27, 5, 2, 2], [19, 1, 2, 2], [4, 5, 2, 1], [30, 2, 2, 2]]) { rc(img, x, y, w, h, MD[2]); hl(img, x, y, w, MD[3]); } };

// ---- bedding straw: bent stalks lying every way, a pale lit top, a darker under-edge, a trampled clump
const straw = (img) => {
  const st = (x, y, l, dy) => { for (let i = 0; i < l; i++) { const yy = y + Math.round(i * dy); img.px(x + i, yy, RB[3]); img.px(x + i, yy + 1, RB[1]); } };
  blob(img, 20, 5, 10, 2.2, 3, (x, y, d, u, v) => img.px(x, y, d > 0.65 ? RB[1] : v < -0.2 ? RB[2] : RB[1]), 0.35);
  st(14, 3, 9, 0.05); st(22, 4, 8, -0.1); st(17, 2, 7, 0.12);
  st(1, 3, 7, 0.1); st(30, 3, 8, 0.1); st(5, 6, 6, -0.1); st(28, 6, 9, 0); st(9, 1, 5, 0.4); st(33, 5, 5, -0.2); };

// ---- two wheel ruts of a cart, one behind the other: dark upper lip, a lit lower bank, the felloe's cross-marks, stones on the lip
const ruts = (img) => {
  for (const y0 of [0, 4]) for (let x = 1; x < 63; x++) { const e = Math.min(x, 63 - x); if (e < 2) continue; img.px(x, y0, EA[0]); if (e > 3) img.px(x, y0 + 1, EA[1]); img.px(x, y0 + (e > 3 ? 2 : 1), EA[4]);
    if (x % 13 === 6 && e > 4) { img.px(x, y0 + 1, EA[2]); img.px(x + 1, y0 + 1, EA[2]); } }
  for (const [x, y] of [[14, 3], [41, 3], [52, 6], [24, 7]]) if (y < 7) fleck(img, x, y, 3, ST[3]); };

// ---- a row of horseshoe prints, toe to the right, the heel open to the left: a dark pressing, a lit lower rim
const hoofs = (img) => {
  for (let k = 0; k < 5; k++) { const x = 1 + k * 8 + (k % 2), y = k % 2 ? 2 : 0;
    hl(img, x, y, 5, EA[1]); vl(img, x + 4, y, 5, EA[1]); hl(img, x, y + 4, 5, EA[1]);
    hl(img, x, y + 1, 4, EA[2]); vl(img, x + 3, y + 1, 3, EA[2]); hl(img, x, y + 3, 4, EA[2]);
    vl(img, x + 5, y + 1, 4, EA[3]); hl(img, x + 1, y + 5, 5, EA[3]); } };

// ---- ash raked out of a cookhouse oven: a low grey fan, black cinders in 2 to 3 px groups, a clinker lump
const ash = (img) => {
  for (let x = 1; x < 37; x++) { const e = Math.min(x, 36 - x), ht = Math.min(4, 1 + Math.floor(e / 3)) + (hash(x >> 2, 5, 1) > 0.65 ? 1 : 0);
    for (let j = 0; j < ht; j++) { const y = 6 - j; img.px(x, y, j === ht - 1 ? ST[3] : j === 0 ? ST[1] : ST[2]); } }
  for (const [x, y, w] of [[8, 4, 3], [17, 3, 3], [25, 4, 2], [31, 5, 3]]) { hl(img, x, y, w, DP[0]); hl(img, x, y + 1, w, DP[1]); }
  rc(img, 20, 2, 4, 2, ST[4]); hl(img, 20, 2, 4, ST[5]); hl(img, 20, 4, 3, ST[2]); hl(img, 10, 1, 4, ST[4]); };

// ---- chips of lime-wash fallen from the wall: flat pale slabs, lit on top and right, a shade at the foot
const flakes = (img) => {
  for (const [x, y, w, h] of [[2, 2, 5, 2], [9, 3, 4, 2], [15, 1, 6, 2], [23, 3, 5, 2], [11, 0, 3, 2]]) { rc(img, x, y, w, h, LM[2]); hl(img, x, y, w, LM[3]); vl(img, x + w - 1, y, h, LM[3]); hl(img, x, y + h, w - 1, LM[0]); }
  hl(img, 28, 4, 2, LM[1]); hl(img, 6, 5, 3, LM[0]); };

// ---- moss and damp where a trough stands on the gravel: a wet dark footing, moss in 3 to 10 px mats, a drip puddle
const troughMoss = (img) => {
  hl(img, 1, 9, 28, EA[0]); hl(img, 2, 8, 26, EA[1]); hl(img, 4, 7, 5, EA[1]); hl(img, 20, 7, 6, EA[1]);
  moss(img, 3, 6, 8); moss(img, 13, 7, 9); moss(img, 24, 6, 5); hl(img, 6, 4, 3, GR[3]); hl(img, 15, 5, 4, GR[3]);
  hl(img, 11, 9, 6, WT[1]); hl(img, 12, 9, 3, CL[2]); };

export const ITEMS_A = [
  D('ex_chalk_drill_line', 'A ruled chalk drill line in broken lengths with a tick across one joint', 'floor', 56, 4, chalkLine),
  D('ex_chalk_circle_cross', 'A chalked ring on the gravel with two cross marks inside', 'floor', 44, 9, chalkCircle),
  D('ex_boot_scuff_arcs', 'Three arcs of boot heels scuffed through the gravel, stones thrown up on the lip', 'floor', 40, 8, bootArcs),
  D('ex_gravel_drag', 'A swept channel in the gravel with the stones heaped at its end', 'floor', 36, 6, gravelDrag),
  D('ex_spilled_water', 'Water spilled on the gravel, a wet patch with a dull sheen and thrown drops', 'floor', 38, 6, spilled),
  D('ex_mud_splatter', 'Mud flung from a boot, a core with drops thrown out', 'floor', 32, 7, mud),
  D('ex_stable_straw', 'Trampled bedding straw swept out of a stable door', 'floor', 40, 8, straw),
  D('ex_wheel_ruts', 'Two cart-wheel ruts pressed into the yard, a dark lip and a lit bank', 'floor', 64, 7, ruts),
  D('ex_hoof_prints', 'A row of horseshoe prints pressed into the gravel', 'floor', 44, 8, hoofs),
  D('ex_cookhouse_ash', 'Ash raked out of a cookhouse oven with black cinders and a clinker', 'floor', 38, 7, ash),
  D('ex_limewash_flakes', 'Chips of lime-wash fallen at a wall foot', 'floor', 30, 6, flakes),
  D('ex_trough_moss', 'Moss and a damp footing where a trough stands, a drip puddle', 'floor', 30, 10, troughMoss),
];
