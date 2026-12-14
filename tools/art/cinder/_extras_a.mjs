// CINDER QUARTER EXTRAS ROSTER (48). Sizes in px. Everything is fired, smelted, ashed or quenched: soot, ash, clinker, slag, rust, chalk.
// floor decals (_extras_a, low-saturation, never pickup-like): ash_drift_lip 44x9 | coke_scatter 32x7 | clinker_scatter 30x8 | coal_dust_smear 36x6 | slag_spatter 22x7
//   wheel_ruts_ash 56x8 | boot_prints_ash 38x7 | quench_puddle 34x7 | hammer_scale 26x6 | broken_brick_scatter 30x8 | drag_scar 46x6
// wall decals (_extras_b): soot_fan_window 40x30 | soot_streak_flue 14x44 | scorched_brick 24x22 | charred_board_ends 20x16 | firebrick_crack 22x18 | spalled_brick 24x20
//   rust_run_hasp 14x30 | ember_crevice 14x10 | chalk_tallies 22x14 | pennyless_mark 12x14 | notice_bill 18x24 | bird_lime 12x20 | cobweb_corner 24x24
// trim, 12 (_extras_c; openings measured after the outline: doors 42 x 72, windows 26 x 34): door_frame_brick | door_frame_iron | door_arch_brick | cart_door_frame
//   window_barred | window_halfbricked | stoop_step_brick | cornice_corbel | coping_run | flue_collar | eave_flashing | sawtooth_gutter
// columns (_extras_d, at floor, 100..130): cast_iron_column 28x110 | chimney_foot 40x120 | slag_pier 28x104 | gantry_post 34x128 | lamp_post (flames) 30x126 | timber_post 24x108
// lights (_extras_e, {img, flames}): wall_bracket_lamp | fire_basket_stake | furnace_mouth_plate | pole_lantern | hanging_cage_lamp | ember_window_pane
import { D, Img, ST, DP, IR, WD, BK, EA, MS, WT, AS, DT, GL, hash, hl, vl, rc, over, lineC, blob, CL } from './_extras_kit.mjs';

// ---- ash drift lip: a stepped drift against a wall foot (wall on the left), each step a lit top and a shaded riser, ashy and soft
const ashLip = (img) => {
  const steps = [[0, 9], [6, 8], [13, 7], [19, 5], [26, 4], [33, 3], [39, 2]], H = 9;
  for (let x = 0; x < 44; x++) { let ht = 2; for (const [sx, sh] of steps) if (x >= sx) ht = sh; const nxt = steps.find(([sx]) => sx === x + 1);
    for (let j = 0; j < ht; j++) { const y = H - 1 - j; const top = j === ht - 1; let c = AS[1]; if (top) c = AS[2]; else if (j === 0) c = AS[0]; else if (steps.some(([sx]) => sx === x) && j > ht - 3) c = AS[0]; img.px(x, y, c); }
    if (nxt && nxt[1] < ht) { img.px(x, H - ht, AS[3]); } }
  for (const [x, y, w] of [[3, 4, 3], [15, 5, 2], [24, 6, 3], [35, 6, 2]]) { hl(img, x, y, w, DT[1]); hl(img, x, y + 1, w, DT[0]); }   // cinder flecks sunk in the ash
  hl(img, 8, 6, 3, AS[3]); hl(img, 21, 4, 3, AS[3]); hl(img, 29, 5, 2, AS[3]); };

// ---- coke scatter: black lumps of coke, porous, a pale grey sheen on each upper edge
const cokeBit = (img, x, y, w, h) => { rc(img, x, y, w, h, DP[1]); hl(img, x, y, w, ST[3]); vl(img, x + w - 1, y + 1, h - 1, DP[3]); hl(img, x, y + h - 1, w, DP[0]); if (w > 2) img.px(x + 1, y + 1, DP[2]); };
const coke = (img) => { [[1, 3, 4, 3], [7, 4, 3, 2], [11, 1, 5, 3], [17, 4, 4, 3], [23, 2, 3, 2], [26, 4, 4, 3], [14, 5, 2, 2], [4, 6, 3, 1], [20, 6, 3, 1]].forEach(([x, y, w, h]) => cokeBit(img, x, y, w, h)); };

// ---- clinker scatter: fused lumps, a little glaze catching the light, ash dust between
const clinker = (img) => {
  const lump = (x, y, w, h, s) => { rc(img, x, y, w, h, EA[2]); hl(img, x, y, w, EA[4]); vl(img, x + w - 1, y + 1, h - 1, EA[3]); hl(img, x, y + h - 1, w, EA[0]); vl(img, x, y + 1, h - 1, EA[1]); if (s) { hl(img, x + w - 3, y + 1, 2, GL[2]); } };
  lump(1, 3, 6, 4, 1); lump(9, 4, 5, 3, 0); lump(15, 1, 7, 5, 1); lump(24, 4, 5, 4, 1); lump(5, 6, 4, 2, 0); lump(19, 6, 4, 2, 0);
  hl(img, 10, 7, 4, AS[1]); hl(img, 26, 2, 3, AS[1]); hl(img, 14, 6, 3, AS[0]); };

// ---- coal dust: a drag of black powder trodden into a smear, pale grit at the lee, one lump
const coalDust = (img) => {
  blob(img, 17, 3, 16, 2.4, 5, (x, y, d, u, v) => img.px(x, y, d > 0.78 ? BK[1] : v < -0.3 ? BK[2] : DP[0]), 0.4);
  hl(img, 6, 2, 5, BK[3]); hl(img, 21, 1, 6, BK[3]); hl(img, 2, 4, 3, AS[0]); hl(img, 30, 3, 4, AS[0]);
  rc(img, 12, 2, 4, 3, DP[1]); hl(img, 12, 2, 4, ST[3]); hl(img, 12, 4, 4, DP[0]); };

// ---- slag spatter: molten drops cooled to dull glaze: splash rings of 2 to 4 px
const spatter = (img) => {
  const sp = (x, y, w) => { hl(img, x, y + 1, w + 2, EA[1]); hl(img, x + 1, y, w, GL[2]); hl(img, x + 1, y + 1, w, GL[1]); if (w > 2) hl(img, x + w - 1, y, 2, GL[3]); hl(img, x, y + 2, w + 1, DP[0]); };
  sp(1, 3, 4); sp(9, 1, 3); sp(14, 4, 5); sp(8, 5, 2); sp(18, 1, 2); rc(img, 12, 3, 2, 2, EA[2]); hl(img, 12, 3, 2, GL[2]); };

// ---- wheel ruts: two iron-tyred tracks through the ash: dark trough, a heaped ridge between, tyre polish glints
const ruts = (img) => {
  for (const [y0, s] of [[0, 3], [4, 9]]) for (let x = 0; x < 56; x++) { const e = Math.min(x, 55 - x), y = y0 + (hash(x >> 3, s, 6) > 0.8 ? 1 : 0); if (e < 2) continue;
    img.px(x, y, AS[2]); img.px(x, y + 1, DT[0]); img.px(x, y + 2, e > 2 ? DT[1] : AS[1]); }
  for (let x = 2; x < 54; x += 9) { hl(img, x, 3, 5, AS[1]); }
  for (const x of [8, 26, 41]) { hl(img, x, 1, 4, ST[3]); hl(img, x + 2, 5, 4, ST[3]); }
  for (const [x, y] of [[16, 7], [34, 3], [47, 7]]) { hl(img, x, y, 4, AS[0]); } };

// ---- boot prints: three prints in a patch of fine ash, heel and sole dented, toes forward
const bootprints = (img) => {
  blob(img, 19, 3.5, 18, 3, 7, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? AS[0] : v < -0.2 ? AS[2] : AS[1]), 0.3);
  for (const [x, y] of [[4, 2], [16, 3], [26, 2]]) { rc(img, x, y, 3, 3, DT[1]); hl(img, x, y, 3, DT[0]); hl(img, x, y + 3, 3, AS[3]); rc(img, x + 4, y - 1, 6, 3, DT[1]); hl(img, x + 4, y - 1, 6, DT[0]); hl(img, x + 5, y + 2, 6, AS[3]); } };

// ---- quench puddle: dull water over soot with a pale rim of ash and one band of smoke-grey sky
const quench = (img) => {
  blob(img, 17, 3.4, 16, 2.8, 4, (x, y, d, u, v) => img.px(x, y, d > 0.75 ? AS[1] : v < -0.3 ? WT[1] : WT[0]), 0.3);
  hl(img, 8, 1, 8, MS[0]); hl(img, 19, 2, 5, MS[0]); hl(img, 12, 3, 5, DP[1]); hl(img, 3, 3, 3, AS[2]); hl(img, 28, 4, 3, AS[2]); hl(img, 26, 1, 3, WT[1]); };

// ---- hammer scale: flat blue-black flakes shed by the smith's work, a few catching light
const scale = (img) => {
  for (const [x, y, w, h] of [[1, 3, 3, 2], [6, 1, 4, 2], [11, 4, 3, 1], [14, 2, 3, 2], [19, 4, 4, 2], [22, 1, 2, 2], [8, 4, 2, 1], [3, 0, 2, 1]]) { rc(img, x, y, w, h, IR[1]); hl(img, x, y, w, IR[3]); if (w > 3) img.px(x + w - 1, y, IR[4]); } };

// ---- broken brick: fragments with a lit top, a pale break face, and mortar dust
const brickBit = (img, x, y, w, h, s) => { rc(img, x, y, w, h, EA[3]); hl(img, x, y, w, EA[5]); vl(img, x + w - 1, y + 1, h - 1, EA[4]); hl(img, x, y + h - 1, w, EA[1]); vl(img, x, y + 1, h - 1, EA[2]); if (s) { hl(img, x + 1, y + 1, w - 2, AS[1]); } };
const brokenBrick = (img) => {
  brickBit(img, 1, 4, 7, 4, 0); brickBit(img, 10, 5, 4, 3, 1); brickBit(img, 15, 2, 6, 4, 0); brickBit(img, 23, 5, 5, 3, 1); brickBit(img, 18, 6, 3, 2, 0);
  hl(img, 9, 7, 3, AS[1]); hl(img, 24, 4, 4, AS[1]); hl(img, 4, 3, 4, AS[0]); hl(img, 13, 1, 2, AS[0]); };

// ---- drag scar: something heavy and chain-hung was hauled over the ash: a groove, ash heaped each side, the end dent
const dragScar = (img) => {
  for (let x = 0; x < 38; x++) { const y = 2 + (hash(x >> 3, 3, 4) > 0.6 ? 1 : 0); img.px(x, y, AS[2]); img.px(x, y + 1, DT[0]); img.px(x, y + 2, DT[1]); if ((x >> 2) & 1) img.px(x, y + 3, AS[0]); else img.px(x, y - 1, AS[1]); }
  blob(img, 41, 3, 4.5, 2.4, 6, (x, y, d, u, v) => img.px(x, y, d > 0.65 ? AS[2] : v < -0.1 ? DT[0] : DT[1]), 0.3); hl(img, 38, 0, 4, AS[3]); hl(img, 40, 5, 4, AS[1]); };

export const ITEMS_A = [
  D('ex_ash_drift_lip', 'Ash drift blown against a wall foot: a stepped lip, lit tops, cinders sunk in it', 'floor', 44, 9, ashLip),
  D('ex_coke_scatter', 'Scattered coke lumps, black and porous, with a pale sheen on their top edges', 'floor', 32, 7, coke),
  D('ex_clinker_scatter', 'Fused clinker lumps with a little glaze and ash dust between', 'floor', 30, 8, clinker),
  D('ex_coal_dust_smear', 'Black coal dust trodden into a smear with one lump in it', 'floor', 36, 6, coalDust),
  D('ex_slag_spatter', 'Spatters of molten slag cooled to dull violet-black glaze', 'floor', 22, 7, spatter),
  D('ex_wheel_ruts_ash', 'Two iron-tyred wheel tracks pressed through the ash', 'floor', 56, 8, ruts),
  D('ex_boot_prints_ash', 'Three boot prints dented into a patch of fine ash', 'floor', 38, 7, bootprints),
  D('ex_quench_puddle', 'A puddle of quench water, soot-dark, an ash rim and a band of smoke sky', 'floor', 34, 7, quench),
  D('ex_hammer_scale', 'Flat blue-black hammer-scale flakes shed round a smith\'s block', 'floor', 26, 6, scale),
  D('ex_broken_brick_scatter', 'Broken bricks with pale break faces and mortar dust', 'floor', 30, 8, brokenBrick),
  D('ex_drag_scar', 'A groove where something heavy was hauled through ash, a heap at each side and an end dent', 'floor', 46, 6, dragScar),
];
