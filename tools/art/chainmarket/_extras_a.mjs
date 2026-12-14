// CHAINMARKET EXTRAS ROSTER (48). Sizes in px. The market's dressing: grain, straw, ruts, chalk, wax, rust, notices; trim and posts for 72 px doors.
// floor decals (_extras_a, all low-saturation, never pickup-like): spilled_grain 26x7 | straw_scatter 32x8 | fruit_rinds 24x8 | cart_ruts 48x8 | boot_scuffs 34x6 | chain_drag_scar 46x7
//   nail_stud_row 40x4 | sawdust_drift 28x6 | dropped_weights 22x10 | wet_stain 32x8 | flour_dust 26x6 | puddle_sheen 30x6
// wall decals (_extras_b): chalk_prices 26x16 | chalk_ledger 26x20 | guild_stencil 18x18 | paper_notice 20x26 | bird_lime 12x20 | rust_chain_run 14x40 | wax_drips 10x12
//   cobweb_corner 24x24 | mortar_crack 12x38 | limestone_chip 18x14 | waterline_stain 40x14 | moss_plinth 36x10
// trim, 12 (_extras_c; a 72 px doorway has an opening 42 wide after the outline): door_frame_shop 62x88 | door_frame_transom 62x108 | door_arch_head 62x92 | guild_double_frame 96x92
//   counting_frame_grille 62x100 | window_surround_barred 46x64 | shutter_pair_barred 40x44 | awning_rail 78x26 | arcade_springer 60x30 | cornice_string 72x16 | stoop_step 28x10 | crowstep_coping 72x32
// columns (_extras_d, at floor, 100..130): arcade_pier 28x108 | chain_post 64x112 | signpost 56x122 | lamp_post (flames) 34x124 | hitching_post 30x100 | stall_pole 26x108
// lights (_extras_e, {img, flames}): lantern_gatepost 22x96 | hanging_shop_lamp (ceil) 22x56 | wall_bracket_lamp 26x34 | iron_cresset 30x70 | counter_window_glow 54x58 | belltower_lamp 30x50
import { D, Img, ST, HL, DP, IR, WD, BK, EA, FL, CP, SK, WX, MS, GR, WT, BZ, hash, hl, vl, rc, over, lineC, tint, blob, CH, LT } from './_extras_kit.mjs';

// ---- grain: a low heap and loose seed pairs, dull straw-cream
const grain = (img) => {
  blob(img, 10, 5.4, 9.5, 2.6, 3, (x, y, d, u, v) => img.px(x, y, v < -0.4 ? WX[1] : d > 0.7 ? EA[3] : WX[0]), 0.3);
  hl(img, 6, 3, 4, WX[1]); hl(img, 13, 4, 3, WX[1]); hl(img, 8, 6, 5, EA[2]);
  for (const [x, y] of [[19, 5], [22, 3], [17, 1], [24, 6], [3, 1], [1, 6]]) { img.px(x, y, WX[0]); img.px(x + 1, y, EA[4]); } };
// ---- straw: lengths lying every way in short strokes
const strawBit = (img, x, y, len, s) => { for (let i = 0; i < len; i++) { const yy = y - Math.round(i * s); img.px(x + i, yy, i > len - 3 ? WX[1] : WX[0]); img.px(x + i, yy + 1, BZ[3]); } };
const straw = (img) => { [[1, 6, 8, 0.15], [8, 4, 7, -0.3], [13, 6, 9, 0.1], [17, 2, 7, 0.3], [23, 5, 8, -0.15], [26, 2, 5, 0.2], [3, 1, 6, 0.25], [20, 6, 5, 0]].forEach(([x, y, l, s]) => strawBit(img, x, y, l, s)); };
// ---- fruit rinds: curled peel (dull ochre and dull green) and a bitten core, trodden
const rind = (img, x, y, w, c, c2) => { hl(img, x, y, w, c); hl(img, x + 1, y + 1, w - 1, c2); img.px(x + w - 1, y - 1, c); img.px(x + w, y - 1, c); };
const fruitRinds = (img) => {
  rind(img, 2, 5, 6, BZ[4], BZ[2]); rind(img, 12, 3, 5, GR[4], GR[2]); rind(img, 17, 6, 5, BZ[4], BZ[2]);
  blob(img, 10, 6, 3, 1.4, 5, (x, y, d) => img.px(x, y, d > 0.6 ? EA[3] : EA[4]), 0.3); hl(img, 9, 6, 2, WX[0]);
  rc(img, 20, 2, 3, 2, GR[3]); hl(img, 20, 2, 3, GR[4]); hl(img, 4, 2, 4, EA[3]); };
// ---- cart ruts: two worn troughs and iron-tyre polish, packed dirt along the lip
const cartRuts = (img) => {
  for (const [y0, s] of [[0, 3], [4, 5]]) for (let x = 0; x < 48; x++) { const e = Math.min(x, 47 - x), y = y0 + (hash(x >> 3, s, 6) > 0.8 ? 1 : 0); if (e < 2 && x % 2) continue;
    img.px(x, y, ST[3]); img.px(x, y + 1, ST[1]); img.px(x, y + 2, e > 2 ? ST[2] : ST[3]); if (hash(x >> 2, s, 8) > 0.55) img.px(x, y + 3, ST[4]); }
  for (const x of [6, 22, 37]) { hl(img, x, 3, 4, EA[3]); hl(img, x + 1, 7, 4, EA[3]); } hl(img, 14, 2, 5, ST[4]); hl(img, 30, 6, 6, ST[4]); };
// ---- boot scuffs: pale rubbed arcs across a slab, a heel gouge, one pair
const bootScuffs = (img) => {
  for (const [x, y, w] of [[2, 3, 7], [11, 1, 6], [20, 4, 8], [27, 1, 5]]) { hl(img, x, y, w, ST[5]); hl(img, x + 1, y + 1, w - 2, ST[3]); }
  rc(img, 15, 4, 3, 2, ST[2]); hl(img, 15, 4, 3, ST[4]); rc(img, 5, 5, 2, 1, ST[2]); };
// ---- chain drag: a heavy chain was hauled across: a shallow double groove of paired link-scrapes, an end-weight dent
const chainDrag = (img) => {
  for (const y0 of [1, 4]) for (let x = 1; x < 38; x++) { const y = y0 + (x > 24 && hash(x >> 3, y0, 4) > 0.5 ? 1 : 0), seg = (x >> 2) & 1;
    img.px(x, y, ST[1]); if (seg) img.px(x, y + 1, ST[5]); else if (x % 4 === 1) img.px(x, y + 1, ST[3]); }
  blob(img, 41, 3.4, 4.5, 2.6, 6, (x, y, d, u, v) => img.px(x, y, d > 0.65 ? ST[2] : v < -0.1 ? ST[1] : ST[3]), 0.3); hl(img, 39, 2, 3, ST[0]); hl(img, 40, 5, 4, ST[5]); hl(img, 24, 6, 6, ST[4]); };
// ---- a row of brass nail-studs set in a flag joint, dull
const nailStuds = (img) => {
  hl(img, 0, 1, 40, ST[1]); hl(img, 0, 2, 40, ST[3]);
  for (let x = 2; x < 38; x += 5) { img.px(x, 0, BZ[5]); img.px(x + 1, 0, BZ[4]); img.px(x, 1, BZ[3]); img.px(x + 1, 1, BZ[2]); hl(img, x, 2, 2, BZ[1]); if (hash(x, 4, 4) > 0.7) { img.px(x, 0, BZ[3]); img.px(x + 1, 0, BZ[3]); } }
  hl(img, 4, 3, 5, ST[2]); hl(img, 24, 3, 6, ST[2]); };
// ---- sawdust: a pale tan drift, scuffed at one edge
const sawdust = (img) => {
  blob(img, 13, 3.6, 12, 2.4, 8, (x, y, d, u, v) => img.px(x, y, d > 0.7 ? BZ[2] : v < -0.2 ? WX[0] : BZ[3]), 0.35);
  hl(img, 8, 2, 4, WX[1]); hl(img, 16, 3, 3, WX[1]); hl(img, 11, 4, 5, BZ[2]); for (const [x, y] of [[26, 4], [27, 1], [1, 1]]) { img.px(x, y, BZ[3]); img.px(x - 1, y, BZ[2]); } };
// ---- two iron weights fallen on the flags: a ring-topped one on its side and a squat one standing
const weight = (img, x, y, w, h, lit) => { rc(img, x, y, w, h, IR[2]); hl(img, x, y, w, IR[lit]); vl(img, x + w - 1, y + 1, h - 1, IR[4]); vl(img, x, y + 1, h - 1, IR[1]); hl(img, x, y + h - 1, w, IR[0]); };
const dropped = (img) => {
  weight(img, 2, 4, 9, 5, 4); rc(img, 5, 2, 3, 2, IR[3]); hl(img, 5, 2, 3, IR[4]); img.px(6, 3, ST[0]); hl(img, 3, 6, 6, IR[1]);
  weight(img, 14, 2, 6, 7, 4); rc(img, 15, 0, 4, 2, IR[3]); hl(img, 15, 0, 4, IR[4]); img.px(16, 1, ST[0]); hl(img, 15, 4, 4, IR[1]); hl(img, 11, 9, 11, ST[2]); hl(img, 1, 9, 10, ST[2]); };
// ---- wet stain: dark rain-damp patch on a flag with a pale rim where it dries
const wetStain = (img) => {
  blob(img, 16, 4, 15, 3.2, 4, (x, y, d, u, v) => img.px(x, y, d > 0.82 ? ST[3] : d > 0.5 ? ST[2] : ST[1]), 0.35);
  hl(img, 9, 3, 6, WT[3]); hl(img, 18, 4, 5, WT[3]); hl(img, 12, 5, 4, WT[2]); hl(img, 4, 2, 3, ST[4]); hl(img, 26, 5, 3, ST[4]); };
// ---- flour dust: a pale sack-spill dusted over the flags, a boot print through it
const flour = (img) => {
  blob(img, 13, 3, 12, 2.4, 2, (x, y, d, u, v) => img.px(x, y, d > 0.75 ? ST[5] : v < -0.1 ? WX[1] : WX[0]), 0.4);
  rc(img, 8, 2, 4, 3, ST[4]); hl(img, 8, 2, 4, WX[0]); hl(img, 18, 2, 3, ST[4]); };
// ---- puddle sheen: flat standing water, a pale rim and one band of sky
const puddle = (img) => {
  blob(img, 15, 3, 14, 2.5, 7, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? ST[2] : v < -0.2 ? WT[3] : WT[2]), 0.3);
  hl(img, 8, 1, 7, MS[2]); hl(img, 18, 2, 4, MS[1]); hl(img, 11, 3, 5, WT[1]); hl(img, 4, 3, 3, ST[4]); hl(img, 24, 4, 3, ST[4]); };

export const ITEMS_A = [
  D('spilled_grain', 'Grain spilled from a split sack: a low heap and loose seed', 'floor', 26, 7, grain),
  D('straw_scatter', 'Straw lengths trodden across the flags', 'floor', 32, 8, straw),
  D('fruit_rinds', 'Trodden peel and a gnawed core, dull', 'floor', 24, 8, fruitRinds),
  D('cart_ruts', 'Two cart-wheel grooves worn into the flags, tyre-polished', 'floor', 48, 8, cartRuts),
  D('boot_scuffs', 'Pale rubbed scuffs and a heel gouge on a slab', 'floor', 34, 6, bootScuffs),
  D('chain_drag_scar', 'Double groove where a heavy chain was hauled, and the dent of its end weight', 'floor', 46, 7, chainDrag),
  D('nail_stud_row', 'A row of dull brass nail-studs set in a flag joint', 'floor', 40, 4, nailStuds),
  D('sawdust_drift', 'A drift of sawdust swept against a stall foot', 'floor', 28, 6, sawdust),
  D('dropped_weights', 'Two iron weights dropped on the flags', 'floor', 22, 10, dropped),
  D('wet_stain', 'A rain-damp patch drying pale at the rim', 'floor', 32, 8, wetStain),
  D('flour_dust', 'Flour dusted from a sack, a boot print through it', 'floor', 26, 6, flour),
  D('puddle_sheen', 'Flat standing water with a band of sky', 'floor', 30, 6, puddle),
];
