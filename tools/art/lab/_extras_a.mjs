// LAB EXTRAS ROSTER (48) -- the Alchemist's Laboratory dressing
// floor decals (_extras_a): acid_splash 30x12 pitted etch | chalk_arc 40x12 broken chalk ring | burn_mark 26x10 | violet_stain 22x8 dried violet reagent
//   powder_spill 28x9 grey heap and fan | reagent_crust 20x8 cracked dried crust | scorch_ring 30x10 where a crucible stood | tile_crack 34x12
//   cart_drag 52x10 wheel scrapes | foam_stain 20x9 dried bubbles | boot_prints 44x9 in ash | mercury_beads 18x7 quicksilver
// wall decals (_extras_b): soot_streak 14x44 | rune_arc 30x26 etched sigil arc | glass_crazing 24x24 | green_seep 16x40 | rust_bloom 22x20
//   soot_hand 14x18 | crystal_bloom 24x22 | verdigris_drip 12x30 | parchment_pinned 18x26 | chalk_tally 22x12 | sulphur_stain 24x16 | web_corner 28x28
// trim (_extras_c): brass_nosing, copper_cap, lead_flashing, tile_border, sooted_skirting, iron_angle, glass_brick_course, grating_trim, pipe_run, bead_drip_band, obsidian_coping, tile_frieze
// columns (_extras_d): col_copper, pier_collar, col_glass_tubes, stump_obsidian, post_pipes, pillar_alembic
// lights (_extras_e): lamp_furnace, lantern_green, jar_violet, chandelier_flasks, jet_bracket, candle_belljar
import { Img, D, ST, ER, DP, HL, VG, IR, MB, GV, WX, BZ, hash, blob, crack, drop, lerp } from './_extras_kit.mjs';

// acid etched into the flags: a dark pitted crater, a blanched ring, green flecks where the drops fell
const acidSplash = (img) => {
  blob(img, 14, 6, 13, 4.6, 3, (x, y, d, u, v) => { img.px(x, y, d > 0.8 ? VG[0] : d > 0.55 ? HL[3] : d > 0.3 ? ER[1] : ER[0]); if (d > 0.5 && d < 0.8 && u > 0.2 && v < 0) img.px(x, y, HL[4]); }, 0.25);
  for (const [x, y] of [[9, 5], [18, 5]]) { img.px(x, y, DP[0]); img.px(x + 1, y, DP[0]); img.px(x, y + 1, ER[0]); }   // pits
  for (const [x, y] of [[2, 3], [26, 8], [23, 1]]) { img.px(x, y, VG[1]); img.px(x + 1, y, VG[1]); img.px(x, y + 1, VG[0]); img.px(x + 1, y + 1, VG[0]); } };
const chalkArc = (img) => {
  const cx = 20, cy = 6;
  for (const [rx, ry, a0, a1] of [[19, 4.6, 0.15, 2.6], [15, 3.5, 0.2, 2.5], [19, 4.6, 3.5, 6.0], [15, 3.5, 3.6, 5.9]]) for (let a = a0; a < a1; a += 0.02) { const x = Math.round(cx + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a) * ry); if (hash(Math.round(a * 14), 3) < 0.12) continue; img.px(x, y, a > 3.4 && a < 4.2 ? MB[5] : MB[4]); }
  for (const a of [0.5, 0.95, 1.45, 1.95, 2.35, 3.9, 4.35, 4.85, 5.4]) { const x0 = Math.round(cx + Math.cos(a) * 15.4), y0 = Math.round(cy + Math.sin(a) * 3.6), x1 = Math.round(cx + Math.cos(a) * 18.6), y1 = Math.round(cy + Math.sin(a) * 4.4); img.line(x0, y0, x1, y1, MB[3]); }
  for (let x = 14; x < 24; x++) img.px(x, 6, hash(x, 1) < 0.65 ? MB[4] : 0); for (let y = 3; y < 10; y++) img.px(20, y, y === 6 ? MB[6] : MB[4]);   // a cross-hair at the centre
  for (let x = 1; x < 39; x++) for (let y = 0; y < 12; y++) if (img.a(x, y) && !img.a(x + 1, y - 1) && !img.a(x, y - 1) && img.get(x, y) === MB[4]) img.px(x, y, MB[5]); };
const burnMark = (img) => {
  blob(img, 13, 5, 12, 4, 6, (x, y, d, u, v) => img.px(x, y, d > 0.78 ? ST[2] : d > 0.55 ? ER[1] : d > 0.2 ? DP[0] : IR[0]), 0.25);
  for (let x = 13; x < 22; x++) if (img.a(x, 1) && img.get(x, 1) !== ST[2]) img.px(x, 1, ER[2]); };
const violetStain = (img) => {
  blob(img, 11, 4, 9.5, 3.2, 5, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? GV[2] : d > 0.4 ? GV[1] : GV[0]), 0.35);
  for (let x = 6; x < 17; x++) if (img.a(x, 1) && hash(x, 4) > 0.4) img.px(x, 1, GV[2]);   // a dull upper lip where the liquid dried last
  img.px(19, 6, GV[1]); img.px(20, 6, GV[1]); img.px(20, 7, GV[0]); img.px(2, 5, GV[1]); img.px(1, 5, GV[0]); };
const powderSpill = (img) => {
  for (let x = 2; x < 28; x++) { const h = x < 12 ? Math.round(5 * Math.sin((x - 2) / 10 * 1.5)) : Math.round(4 * Math.pow(Math.max(0, 1 - (x - 12) / 16), 1.6)); for (let j = 0; j <= h; j++) { const y = 8 - j; img.px(x, y, j === h && h > 1 ? ST[6] : j > h - 2 ? ST[5] : ST[4]); if (x > 7 && x < 12 && j < h - 1) img.px(x, y, ST[5]); if (j === 0) img.px(x, y, ST[3]); } }
  for (let x = 14; x < 26; x += 3) img.px(x, 8, ST[3]);
  for (const [x, y] of [[4, 7], [5, 6], [6, 5]]) img.px(x, y, ST[3]); };
const reagentCrust = (img) => {
  const seeds = [[4, 3], [10, 3], [16, 4], [6, 6], [13, 6], [3, 6]];
  blob(img, 10, 4, 9, 3.4, 8, (x, y, d) => { let b = 99, s = 99, bi = 0; seeds.forEach(([sx, sy], i) => { const q = Math.hypot(x - sx, (y - sy) * 1.3); if (q < b) { s = b; b = q; bi = i; } else if (q < s) s = q; });
    img.px(x, y, s - b < 0.9 ? ER[0] : d > 0.78 ? VG[0] : (bi & 1) ? VG[1] : VG[2]); }, 0.3);
  img.px(14, 2, VG[2]); };
const scorchRing = (img) => {
  for (let a = 0; a < 6.3; a += 0.015) { if ((a > 0.9 && a < 1.2) || (a > 3.9 && a < 4.3)) continue; const x = Math.round(15 + Math.cos(a) * 13), y = Math.round(5 + Math.sin(a) * 3.6), front = Math.sin(a) > 0;
    img.px(x, y, front ? ER[1] : ST[2]); if (front) img.px(x, y + 1, DP[0]); else if (Math.cos(a) > 0.2) img.px(x, y, ST[3]); } };
const tileCrack = (img) => {
  const p = crack(img, 1, 9, 33, 4, 4, IR[0], { seg: 4, wob: 1.6 }); crack(img, p[3][0], p[3][1], 20, 11, 7, IR[0], { seg: 3, wob: 1.2 }); crack(img, p[6][0], p[6][1], 27, 0, 9, IR[0], { seg: 3, wob: 1.2 });
  for (let y = 0; y < 12; y++) for (let x = 0; x < 34; x++) if (img.get(x, y) === IR[0] && !img.a(x, y - 1) && !img.a(x + 1, y)) img.px(x + 1, y - 1, ST[3]); };
const cartDrag = (img) => {
  for (const y of [1, 6]) for (let x = 0; x < 52; x++) { const e = Math.min(x, 51 - x), th = e < 3 ? 1 : 2, dy = x > 26 ? 0 : 0; img.px(x, y + dy, ST[4]); img.px(x, y + 1, ER[0]); if (th > 1) img.px(x, y + 2, ER[1]); }
  for (const x of [10, 11, 12, 30, 31, 32, 41, 42]) img.px(x, 4, ER[2]);   // loose grit between the ruts
  for (let x = 4; x < 48; x += 11) { img.px(x, 4, ST[3]); img.px(x + 1, 4, ST[3]); } };
const foamStain = (img) => {
  for (const [x, y, r] of [[5, 5, 3], [10, 4, 2], [14, 6, 3], [9, 7, 2], [17, 4, 1.6], [3, 2, 1.5]]) for (let a = 0; a < 6.3; a += 0.25) { const X = Math.round(x + Math.cos(a) * r), Y = Math.round(y + Math.sin(a) * r * 0.8); img.px(X, Y, a > 4 && a < 5.8 ? ST[6] : ST[4]); }
  for (let x = 2; x < 19; x++) if (hash(x, 7) > 0.35) img.px(x, 8, ST[2]); };
const bootPrints = (img) => {
  blob(img, 22, 4.5, 21.5, 4, 3, (x, y, d, u, v) => img.px(x, y, d > 0.75 ? ST[3] : v < -0.3 ? ST[5] : ST[4]), 0.12);
  for (const x of [4, 25]) { img.ellipse(x + 9, 4.5, 6, 2.8, DP[0]); img.ellipse(x, 4.5, 2.6, 2.3, DP[0]); for (const k of [8, 11, 14]) img.vline(x + k, 3, 6, ER[1]); } };
const mercuryBeads = (img) => {
  img.ellipse(6, 5, 5.2, 1.7, (x, y, u, v) => (v < -0.2 && u > 0 ? MB[6] : v > 0.35 ? IR[3] : IR[5]));
  for (const [x, y, r] of [[13, 4, 1.7], [16, 5, 1.2], [11, 6, 1.1]]) img.ellipse(x, y, r + 0.3, r, (X, Y, u, v) => (v < -0.2 && u > -0.1 ? MB[6] : v > 0.4 ? IR[2] : IR[4]));
  img.px(1, 6, IR[3]); img.px(0, 6, IR[2]); for (let x = 2; x < 11; x++) img.px(x, 6, IR[2]); };
export const ITEMS_A = [
  D('acid_splash', 'acid etched into the flags: a pitted crater, a blanched ring, green flecks', 'floor', 30, 12, acidSplash),
  D('chalk_arc', 'broken chalk ring on the floor, with tick marks and a cross-hair', 'floor', 40, 12, chalkArc),
  D('burn_mark', 'scorched black patch with an ash rim', 'floor', 26, 10, burnMark),
  D('violet_stain', 'dried violet reagent stain', 'floor', 22, 8, violetStain),
  D('powder_spill', 'a spilled heap of grey powder fanning out', 'floor', 28, 9, powderSpill),
  D('reagent_crust', 'dried reagent crust cracked into plates', 'floor', 20, 8, reagentCrust),
  D('scorch_ring', 'scorched ring where a crucible stood', 'floor', 30, 10, scorchRing),
  D('tile_crack', 'a cracked flagstone with branching splits', 'floor', 34, 12, tileCrack),
  D('cart_drag', 'two scraped wheel ruts and a smear', 'floor', 52, 10, cartDrag),
  D('foam_stain', 'ring marks of dried bubbles', 'floor', 20, 9, foamStain),
  D('boot_prints', 'boot prints in spilled ash', 'floor', 44, 9, bootPrints),
  D('mercury_beads', 'spilled quicksilver pooled and beaded', 'floor', 18, 8, mercuryBeads),
];
