// BARBICAN EXTRAS ROSTER (48). Sizes in px. The gate-works' dressing: soot, rust, wheel-wear, chalk, notices; trim and posts for 72 px doors.
// decals, part A (_extras_a): soot_slit_streak 14x40 (wall) | soot_fan 30x24 (wall) | rust_run_plate 12x36 (wall) | chain_drag 46x8 (floor)
//   oil_stain 28x8 (floor) | wheel_ruts 48x8 (floor) | order_notice 20x28 (wall) | tally_chalk 20x14 (wall) | scorch_flags 34x9 (floor)
//   spilled_grain 22x8 (floor) | cobweb_corner 22x22 (wall) | arrow_scars 26x28 (wall)
// decals, part B (_extras_b): bird_lime 12x20 | boot_scuffs 34x8 | chalk_arrow 20x10 | chipped_block 18x14 | mortar_crack 12x38 | lichen_granite 24x16
//   damp_patch 26x30 | straw_scatter 30x8 | cinder_scatter 32x8 | lead_tokens 14x8 | dried_blood 16x7 | torch_ash 20x8
// trim, 12 (_extras_c; a 72 px doorway has an opening 44 wide after the outline): door_frame_stone 64x86 | door_frame_strapped 64x86 | sally_arch 64x92
//   tower_door_hood 76x96 | guardpost_frame_oak 64x86 | lintel_murder_slot 84x20 | portcullis_groove_frame 76x96 | arrow_slit_frame 22x46
//   corbel_row 80x24 | merlon_caps 72x20 | string_course_sill 84x16 | step_edge 56x12
// columns (_extras_d, at floor, 100..130): gate_pillar 34x128 | winch_post 46x112 | pennant_pole 60x130 | stone_pier 44x120 | lamp_post 30x124 | timber_post 36x112
// lights (_extras_e, {img, flames}): wall_torch_bracket 24x46 | tripod_brazier 34x46 | crook_lantern 40x122 | hanging_lamp 22x58 | guardpost_lamp 28x30 | guardroom_pane_glow 30x40
import { D, Img, ST, DP, IR, WD, BK, EA, FL, CP, SK, WX, MS, GR, hash, hl, vl, rc, over, lineC, tint, blob, bolt, CH } from './_extras_kit.mjs';

// soot under an arrow slit: a dark plume off the sill, ragged, thinning down
const sootSlit = (img) => {
  for (let x = 0; x < 14; x++) { const u = Math.abs(x + 0.5 - 7) / 7, L = Math.round((38 - 22 * u * u) * (0.75 + 0.25 * hash(x >> 1, 3, 2)));
    for (let y = 0; y < L; y++) { const f = y / L; img.px(x, y, f < 0.3 ? (u < 0.5 ? ST[0] : ST[1]) : f < 0.65 ? (u < 0.6 ? ST[1] : ST[2]) : ST[2]); }
    if (L > 20) for (let y = L - 4; y < L; y++) img.px(x, y, ST[2]); }
  for (let x = 5; x < 9; x++) for (let y = 0; y < 6; y++) img.px(x, y, DP[0]); };
// soot above a bracket torch: a fan, darkest at the root, rim of ragged flecks
const sootFan = (img) => {
  for (let y = 0; y < 24; y++) for (let x = 0; x < 30; x++) { const u = (x + 0.5 - 15) / 15, v = (23.5 - y) / 23, r = Math.hypot(u * 0.95, v * 1.0), a = hash(x >> 1, y >> 1, 4) * 0.16; const rr = r + a - 0.06;
    if (rr < 0.28) img.px(x, y, DP[0]); else if (rr < 0.5) img.px(x, y, ST[0]); else if (rr < 0.75) img.px(x, y, ST[1]); else if (rr < 0.97 && (v > 0.15 || u * u < 0.3)) img.px(x, y, ST[2]); } };
// rust run under a bolt head
const rustRun2 = (img) => {
  bolt(img, 5, 0); rc(img, 4, 0, 4, 3, IR[2]); bolt(img, 5, 0);
  const run = (x0, len, w, s) => { let ox = 0; for (let j = 0; j < len; j++) { if (j > 3 && hash(j >> 1, s, 7) > 0.78) ox += hash(j, s, 2) > 0.5 ? 1 : -1; for (let i = 0; i < w; i++) { const f = j / len; img.px(x0 + ox + i, 3 + j, f < 0.5 ? (i === w - 1 ? EA[5] : EA[4]) : f < 0.85 ? EA[3] : EA[2]); } } };
  run(4, 30, 3, 1); run(8, 18, 2, 5); run(1, 12, 2, 8);
  rc(img, 3, 33, 5, 2, EA[2]); hl(img, 4, 33, 3, EA[3]); };
// a chain dragged over flags: two scored grooves of paired link-scrapes, ending in a polished scuff
const chainDrag = (img) => {
  for (const y0 of [1, 5]) for (let x = 2; x < 44; x++) { const y = y0 + (x > 26 ? (hash(x >> 3, y0, 4) > 0.5 ? 1 : 0) : 0), seg = (x >> 2) % 2;
    img.px(x, y, ST[1]); if (seg) img.px(x, y + 1, ST[4]); else if (x % 4 === 1) img.px(x, y + 1, ST[3]); }
  for (let x = 38; x < 46; x++) { img.px(x, 3, ST[2]); img.px(x, 4, ST[4]); } hl(img, 40, 2, 5, ST[3]); };
// an oil stain: black pool, a dull blue-grey sheen
const oilStain = (img) => {
  blob(img, 14, 4, 13.5, 3.4, 7, (x, y, d, u, v) => img.px(x, y, d > 0.82 ? DP[2] : d > 0.55 ? DP[0] : DP[1]), 0.3);
  hl(img, 8, 3, 6, SK[3]); hl(img, 9, 4, 4, SK[4]); hl(img, 19, 2, 3, SK[3]); hl(img, 5, 6, 4, DP[2]); hl(img, 22, 6, 3, DP[2]); };
// wheel ruts: two worn troughs in the flags, an iron tyre's polish in the bottom of each, ash dust packed in
const wheelRuts = (img) => {
  for (const y0 of [0, 4]) for (let x = 0; x < 48; x++) { const e = Math.min(x, 47 - x), y = y0 + (hash(x >> 3, y0, 6) > 0.8 ? 1 : 0); if (e < 2 && x % 2) continue;
    img.px(x, y, ST[2]); img.px(x, y + 1, ST[0]); img.px(x, y + 2, e > 2 ? ST[3] : ST[2]); if (hash(x >> 2, y0, 8) > 0.55) img.px(x, y + 3, ST[1]); }
  for (const x of [5, 21, 36]) { hl(img, x, 2, 5, EA[3]); hl(img, x + 1, 6, 4, EA[3]); } hl(img, 14, 3, 5, ST[4]); hl(img, 30, 7, 6, ST[4]); };
// an order sheet pinned up: paper, a headline, lines of writing as bars, a red seal, a torn foot
const orderNotice = (img) => {
  for (let y = 1; y < 26; y++) for (let x = 2; x < 18; x++) { const tear = y > 22 && hash(x >> 1, 9, 3) > 0.45 + (y - 22) * 0.1; if (tear) continue; img.px(x, y, y < 3 ? WX[1] : x > 15 ? WX[1] : x < 3 ? WX[0] : WX[0]); }
  hl(img, 2, 0, 16, ST[1]); // shadow line under the pin edge
  rc(img, 5, 4, 10, 2, BK[2]); for (let r = 0; r < 4; r++) hl(img, 4, 8 + r * 3, 12 - (r === 3 ? 5 : 0), BK[1]);
  rc(img, 4, 20, 4, 3, CP[2]); hl(img, 4, 20, 4, CP[3]); hl(img, 10, 21, 5, BK[1]);
  for (const x of [3, 15]) { rc(img, x, 1, 2, 2, IR[3]); img.px(x + 1, 1, IR[5]); }
  for (let y = 4; y < 20; y++) over(img, 17, y, WX[1]); };
// tally strokes in chalk: groups of five, a gate-sergeant's count
const tallyChalk = (img) => {
  const grp = (x, y, n) => { for (let i = 0; i < n; i++) vl(img, x + i * 2, y, 7, i % 2 ? CH[0] : CH[1]); if (n > 4) lineC(img, x - 1, y + 5, x + 8, y + 1, CH[1]); };
  grp(2, 1, 5); grp(2, 9, 5); grp(14, 1, 3); };
// flags scorched where a barrel of pitch burned: black, spalled and crazed
const scorch = (img) => {
  blob(img, 17, 4.5, 16.5, 4, 9, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? ST[1] : d > 0.45 ? ST[0] : DP[0]), 0.35);
  for (const [x, y] of [[4, 6], [27, 2], [31, 6], [10, 0]]) { rc(img, x, y, 3, 2, ST[3]); hl(img, x, y, 3, ST[5]); }
  hl(img, 12, 3, 6, ST[2]); hl(img, 20, 5, 5, ST[2]); hl(img, 15, 6, 4, ST[1]); };
// a spill of grain from a split sack: a heap, grains running out
const spilledGrain = (img) => {
  for (let x = 4; x < 18; x++) { const u = (x - 11) / 7, h = Math.round(5 * Math.sqrt(Math.max(0, 1 - u * u))); for (let j = 0; j < h; j++) img.px(x, 7 - j, j === h - 1 ? (u > 0 ? WX[0] : EA[5]) : j > h - 3 ? EA[5] : EA[4]); }
  hl(img, 3, 7, 16, EA[3]);
  for (const [x, y] of [[1, 6], [19, 6], [21, 7], [0, 7], [6, 3]]) { img.px(x, y, EA[5]); img.px(x + 1, y, WX[0]); }
  hl(img, 9, 3, 3, WX[0]); };
// a cobweb in a wall corner (top right): spokes, sagging arcs
const cobweb = (img) => {
  const spokes = [[0, 21], [5, 21], [11, 19], [16, 13], [21, 7], [21, 0]];
  for (const [x, y] of spokes) lineC(img, 21, 0, x, y, ST[5]);
  for (const r of [6, 11, 16]) for (let k = 0; k + 1 < spokes.length; k++) { const [ax, ay] = spokes[k], [bx, by] = spokes[k + 1], t = r / 21, x0 = Math.round(21 + (ax - 21) * t), y0 = Math.round((ay) * t), x1 = Math.round(21 + (bx - 21) * t), y1 = Math.round(by * t); lineC(img, x0, y0 + 1, x1, y1 + 1, ST[4]); }
  for (let i = 0; i < 4; i++) img.px(21 - i, 0, ST[6]); };
// arrows that struck: two snapped shafts stuck in the joints, chipped pocks round them
const arrowScars = (img) => {
  const pock = (x, y) => { rc(img, x, y, 4, 3, ST[1]); hl(img, x, y, 3, ST[0]); hl(img, x + 1, y + 2, 3, ST[5]); img.px(x + 3, y + 1, ST[4]); };
  pock(3, 20); pock(17, 6); pock(10, 2); pock(20, 20); pock(7, 24);
  for (const [x, y, L, d] of [[2, 12, 11, 1], [13, 15, 8, -1]]) { for (let i = 0; i < L; i++) { const yy = y + Math.round(i * d * 0.2); img.px(x + i, yy, WD[4]); img.px(x + i, yy + 1, WD[2]); }
    img.px(x, y, BK[1]); img.px(x, y + 1, BK[1]); img.px(x + L - 1, y + Math.round((L - 1) * d * 0.2) + 1, WD[1]); }
  rc(img, 10, 13, 2, 2, CP[1]); img.px(11, 13, CP[2]); lineC(img, 17, 11, 22, 19, ST[1]); lineC(img, 18, 11, 23, 19, ST[5]); };

export const ITEMS_A = [
  D('soot_slit_streak', 'Soot plume streaked down from an arrow-slit sill', 'wall', 14, 40, sootSlit),
  D('soot_fan', 'Soot fan above a torch bracket', 'wall', 30, 24, sootFan),
  D('rust_run_plate', 'Rust running down from a bolt head', 'wall', 12, 36, rustRun2),
  D('chain_drag', 'Two chain-drag grooves scored across the flags', 'floor', 46, 8, chainDrag),
  D('oil_stain', 'Lamp-oil stain, black with a dull sheen', 'floor', 28, 8, oilStain),
  D('wheel_ruts', 'Cart-wheel ruts worn into the gate flags', 'floor', 48, 8, wheelRuts),
  D('order_notice', 'Order sheet pinned up, lines of writing and a red seal', 'wall', 20, 28, orderNotice),
  D('tally_chalk', 'Chalk tally groups of five on a wall', 'wall', 20, 14, tallyChalk),
  D('scorch_flags', 'Flags scorched black where pitch burned', 'floor', 34, 9, scorch),
  D('spilled_grain', 'Grain spilled from a split sack', 'floor', 22, 8, spilledGrain),
  D('cobweb_corner', 'Cobweb in a wall corner', 'wall', 22, 22, cobweb),
  D('arrow_scars', 'Arrow-struck patch: snapped shafts and chipped pocks', 'wall', 26, 28, arrowScars),
];
