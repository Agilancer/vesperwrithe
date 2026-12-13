// EXTRAS ROSTER (48) -- the Marble Cloister's dressing library
// decals A (_extras_a): crack_hair 22x44 hairline crack with forks | crack_star 26x26 an impact star with its pit | crack_floor 48x9 a slab crack across the flags
//   ivy_climb 24x46 a stem climbing with leaves | ivy_joint 44x22 ivy running along a joint | ivy_hang 22x42 strands hanging from the coping
//   moss_patch 30x22 | damp_rise 40x30 rising damp with a salt tide line | lichen 26x20 crust rosettes | petals 44x12 scattered rose petals (floor)
//   leaves 40x11 fallen leaves (floor) | weep_water 18x42 water streaks from a joint
// decals B (_extras_b): weep_bronze 12x38 verdigris run from a bronze nail | droppings 18x12 bird droppings (floor) | feathers 24x10 grey feathers (floor)
//   chip_corner 22x22 a chipped block corner | moss_joint 48x9 a moss-filled joint | puddle 44x10 a puddle with the moon in it (floor) | web_corner 30x30 | web_torn 34x28
//   bell_scratch 20x26 a scratched graffito of a bell | efflorescence 38x12 | snail 22x14 | rose_cane 34x38 a thorny cane with two roses
// trim (_extras_c): cap_scroll, cap_chamfer (ledge end caps), plinth_moulding, skirting, arch_frame (pointed doorway), lintel, springer, strap_set (bronze door straps),
//   balustrade_post, newel, string_course (lily frieze), corbel
// columns + lights (_extras_d, _extras_e): col_acanthus, col_cluster, col_broken_ivy, col_spiral, pier_niche, col_banded | torch_pitch, brazier_coals, lantern_hook, sconce_candle, lamp_garden, votive_tray
import { Img, M, GR, LV, CP, HL, WD, BZ, VG, idx, hash, crack, blob, ivyLeaf, ivyRun, lerp } from './_extras_kit.mjs';

const D = (k, title, at, w, h, fn, layer = 'back') => ({ k, title, at, layer, paint: () => { const img = new Img(w, h); fn(img); return img; } });

// a crack with a few chips where it kinks
const crackHair = (img) => { crack(img, 12, 0, 1.55, 42, 11, { br: 0.08, wob: 0.8 }); for (const [x, y] of [[11, 15], [13, 28]]) { img.px(x, y, M[0]); img.px(x + 1, y, M[1]); img.px(x, y + 1, M[1]); } };
const crackStar = (img) => {
  const cx = 17, cy = 17;
  for (let k = 0; k < 8; k++) crack(img, cx, cy, k * 0.785 + 0.2, 9 + Math.floor(hash(k, 5) * 8), 20 + k, { br: 0.1, wob: 0.6 });
  for (let a = 0.5; a < 5.6; a += 0.5) for (const r of [6.5, 11]) { if (hash(Math.round(a * 4), r | 0, 2) > 0.5) continue; const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r * 0.95); if (!img.a(x, y)) img.px(x, y, M[2]); }
  for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) { if (Math.abs(x) + Math.abs(y) > 3) continue; img.px(cx + x, cy + y, M[x + y < -1 ? 0 : x - y > 2 ? 3 : 1]); }
  for (const [x, y] of [[-3, 1], [-2, 2], [-1, 3], [0, 3], [1, 3]]) img.px(cx + x, cy + y, M[6]); };
const crackFloor = (img) => { const p = crack(img, 0, 3, 0.15, 50, 31, { br: 0.04, wob: 0.7 }); crack(img, 20, 4, 1.2, 5, 34, { br: 0, wob: 0.4 }); crack(img, 34, 5, 1.1, 4, 36, { br: 0 }); };

const ivyClimb = (img) => {
  const stem = [[11, 45], [12, 38], [10, 31], [12, 24], [9, 17], [11, 10], [8, 3]];
  ivyRun(img, stem, 3, { every: 5, pt: ['l', 'r'] });
  for (const [x, y, d] of [[11, 33, -1], [10, 20, 1], [9, 8, -1]]) { for (let i = 1; i < 6; i++) img.px(x + d * i, y - (i >> 1), GR[1 + (i & 1)]); img.px(x + d * 6, y - 4, GR[2]); ivyLeaf(img, x + d * 7, y - 4, d < 0 ? 'l' : 'r', 4); }
  ivyLeaf(img, 8, 1, 'u', 5); };
const ivyJoint = (img) => {
  img.hline(0, 43, 4, M[2]); img.hline(2, 41, 5, M[1]);          // the joint it follows
  ivyRun(img, [[0, 5], [8, 6], [16, 4], [24, 6], [32, 4], [43, 6]], 9, { every: 4, dirs: ['d', 'u'] });
  for (const [x, y, n] of [[10, 7, 6], [26, 7, 9], [35, 6, 5]]) { for (let j = 0; j < n; j++) img.px(x + (j > 2 ? 1 : 0), y + j, GR[1 + (j & 1)]); ivyLeaf(img, x + (n > 2 ? 1 : 0), y + n + 1, 'd', 3 + (n & 1)); } };
const ivyHang = (img) => {
  img.hline(0, 21, 0, M[2]); img.hline(0, 21, 1, M[1]);
  for (const [x, len, seed] of [[3, 30, 1], [9, 41, 2], [14, 22, 3], [19, 34, 4]]) ivyRun(img, [[x, 1], [x + (seed & 1 ? 1 : -1), len * 0.5 | 0], [x, len]], seed + 20, { every: 5, dirs: ['l', 'r'], pt: ['d', 'd'] });
  };
const mossPatch = (img) => blob(img, 15, 11.5, 14, 9, 4, (x, y, d, u, v) => { const q = hash(x >> 1, y >> 1, 5), t = d > 0.82 ? 2 : q < 0.25 ? 3 : q < 0.7 ? 4 : 5; img.px(x, y, GR[v < -0.45 && u > 0 && t > 2 ? Math.min(5, t + 1) : d > 0.82 || v > 0.55 ? Math.max(2, t - 1) : t]); }, 0.4);
const dampRise = (img) => {
  // a horizontal tide band with a ragged top, and a few drip streaks running down from its foot
  for (let x = 0; x < 40; x++) { const edge = x < 3 ? 3 - x : x > 36 ? x - 36 : 0, top = 4 + (hash(x >> 1, 2) > 0.55 ? 1 : 0) + (hash(x >> 2, 6) > 0.7 ? 1 : 0) + edge, bot = 8 + (hash(x >> 1, 5) > 0.5 ? 1 : 0) - (edge ? 1 : 0);
    for (let y = top; y <= bot; y++) img.px(x, y, M[y === top ? 4 : y < bot - 1 ? 3 : 2]); if (edge < 2) img.px(x, top - 1, hash(x, 3) > 0.4 ? M[6] : M[5]); }
  for (const [x, len] of [[8, 13], [21, 20], [31, 9]]) for (let j = 0; j < len; j++) { const w = j < len - 4 ? 2 : 1; for (let i = 0; i < w; i++) img.px(x + i, 9 + j, M[j > len - 3 ? 3 : 2 - (i && j > 3 ? 0 : 0)]); } };
const lichen = (img) => { const dots = [[7, 7, 5], [18, 5, 3.5], [20, 13, 5], [9, 15, 3]];
  for (const [cx, cy, r] of dots) blob(img, cx, cy, r, r * 0.9, cx * 3, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? VG[1] : d > 0.55 ? GR[4] : d > 0.3 ? VG[2] : GR[5]), 0.25);
  for (const [cx, cy] of dots) { img.px(cx + 1, cy - 1, M[7]); img.px(cx, cy, GR[3]); } };
const petals = (img) => { const P = [[3, 6, 0], [8, 3, 1], [12, 8, 0], [17, 4, 0], [22, 7, 1], [27, 3, 0], [31, 8, 0], [36, 5, 1], [40, 8, 0], [15, 10, 1], [6, 10, 0], [26, 10, 0]];
  for (const [x, y, c] of P) { const R = c ? HL : CP, b = c ? 7 : 4;
    img.px(x, y, R[b - 1]); img.px(x + 1, y, R[b]); img.px(x + 2, y, R[b]); img.px(x + 1, y - 1, R[Math.min(R.length - 1, b + 1)]); img.px(x + 2, y - 1, R[b]); img.px(x, y + 1, R[b - 2]); img.px(x + 1, y + 1, R[b - 1]); } };
const leaves = (img) => { for (const [x, y, c, f] of [[2, 6, 4, 0], [9, 3, 3, 1], [14, 7, 5, 0], [21, 4, 4, 1], [26, 7, 3, 0], [32, 3, 5, 1], [35, 7, 4, 0], [18, 9, 3, 1]]) {
    const R = c > 3 ? WD : HL, b = c > 3 ? c - 1 : c + 1; for (let i = 0; i < 6; i++) { const w = i < 2 || i > 4 ? 1 : 2; for (let j = 0; j < w; j++) img.px(x + i, y + (f ? 1 - (i > 2 ? 1 : 0) : (i > 2 ? 1 : 0)) + j, idx(R, b + (j === 0 ? 1 : -1))); }
    img.px(x + 2, y + (f ? 1 : 0) + 1 - (f ? 0 : 0), idx(R, b - 2)); } };
const weepWater = (img) => { img.hline(1, 16, 0, M[2]); img.hline(2, 14, 1, M[1]);
  for (const [x, len, w] of [[3, 30, 2], [8, 41, 3], [13, 22, 2]]) for (let j = 0; j < len; j++) { const ww = j > len - 5 ? 1 : w, dx = Math.round(Math.sin(j * 0.15 + x) * 1);
    for (let i = 0; i < ww; i++) img.px(x + dx + i, 2 + j, M[i === 0 && ww > 1 ? 2 : j < 6 ? 2 : 3]); if (j > 4 && j < len - 3 && w > 2) img.px(x + dx + ww, 2 + j, M[4]); } };

export const ITEMS_A = [
  D('crack_hair', 'hairline crack in marble', 'wall', 22, 44, crackHair), D('crack_star', 'impact star crack', 'wall', 36, 36, crackStar), D('crack_floor', 'slab crack across the flags', 'floor', 48, 9, crackFloor),
  D('ivy_climb', 'ivy climbing a wall', 'wall', 24, 46, ivyClimb), D('ivy_joint', 'ivy running along a joint', 'wall', 44, 22, ivyJoint), D('ivy_hang', 'ivy hanging from the coping', 'wall', 22, 42, ivyHang),
  D('moss_patch', 'moss patch', 'wall', 30, 22, mossPatch), D('damp_rise', 'rising damp and salt line', 'wall', 40, 30, dampRise), D('lichen', 'lichen rosettes', 'wall', 26, 20, lichen),
  D('petals', 'scattered rose petals', 'floor', 44, 12, petals), D('leaves', 'fallen leaves', 'floor', 40, 11, leaves), D('weep_water', 'water weeping from a joint', 'wall', 18, 44, weepWater),
];
