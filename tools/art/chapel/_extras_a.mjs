// EXTRAS ROSTER (48) -- the Royal Chapel's dressing library (limestone white and blue-grey, glass light, wax, ravens)
// decals A (_extras_a): crack_hair 20x42 | crack_diag 32x22 a branching crack | crack_floor 48x9 across the flags | crack_star 28x28 impact star
//   glass_blue 44x16, glass_red 44x16, glass_gold 44x16 (coloured light thrown through a lancet onto the floor) | wax_drip 12x24 runs down a ledge face | wax_pool 24x8 (floor)
//   soot_candle 24x36 soot fan above a flame | salt_bloom 36x20 | damp_stain 40x28 with a tide line
// decals B (_extras_b): moss_joint 44x8 | web_a 28x28 web_b 38x24 web_c 20x20 corners | petals_drift 46x12 (floor) | feather 22x8 (floor) | raven_drop 14x8 (floor)
//   step_dip 42x8 worn tread (floor) | chip_corner 20x20 | nail_rust 10x30 | scratch_cross 16x22 | hymn_page 18x12 (floor)
// trim (_extras_c): step_cap, pew_end, arch_frame, lintel, springer, string_course, skirting, bracket, rail_post, newel, cornice_return, hood_stop
// columns (_extras_d): col_cluster, col_pier, col_fluted, col_spiral, pier_saint, col_banded
// lights (_extras_e): torch_pitch, candelabrum, sanctuary_lamp, votive_stand, sconce_glass, lantern_hook
import { Img, M, GR, LV, WX, E, idx, hash, crack, blob, RC } from '../cloister/_extras_kit.mjs';
const GLS = E.glass, GLR = E.glassR, GLG = E.glassG;
export const D = (k, title, at, w, h, fn, layer = 'back') => ({ k, title, at, layer, paint: () => { const img = new Img(w, h); const r = fn(img); return r || img; } });

const crackHair = (img) => { crack(img, 10, 0, 1.55, 40, 13, { br: 0.07, wob: 0.8 }); for (const [x, y] of [[9, 17], [11, 30]]) { img.px(x, y, M[0]); img.px(x + 1, y, M[1]); img.px(x, y + 1, M[1]); } };
const crackDiag = (img) => { crack(img, 0, 2, 0.5, 34, 5, { br: 0.1, wob: 0.9 }); crack(img, 14, 10, 1.4, 8, 8, { br: 0 }); };
const crackFloor = (img) => { crack(img, 0, 3, 0.15, 50, 31, { br: 0.04, wob: 0.7 }); crack(img, 20, 4, 1.2, 4, 34, { br: 0 }); crack(img, 34, 5, 1.1, 3, 36, { br: 0 }); };
const crackStar = (img) => { const cx = 14, cy = 14;
  for (let k = 0; k < 7; k++) crack(img, cx, cy, k * 0.9 + 0.2, 7 + Math.floor(hash(k, 5) * 7), 40 + k, { br: 0.08, wob: 0.6 });
  for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (Math.abs(x) + Math.abs(y) <= 3) img.px(cx + x, cy + y, M[x + y < -1 ? 0 : x - y > 2 ? 3 : 1]);
  for (const [x, y] of [[-3, 1], [-2, 2], [-1, 3], [0, 3], [1, 3]]) img.px(cx + x, cy + y, M[6]); };

// coloured light thrown through a pair of lancets: two skewed pointed lights, cames dark, edges fade by dither (it is light, not paint)
function glassLight(img, R, lo, hi, seed) {
  const W = img.w, H = img.h, ins = (x, y, li) => { const x0 = 5 + li * 17, u = (x - x0 - (H - 1 - y) * 0.55) / 13; return u >= 0 && u <= 1 && y <= H - 3 && (y >= 4 || Math.abs(u - 0.5) * 2 <= 1 - (4 - y) * 0.22); };
  for (let li = 0; li < 2; li++) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!ins(x, y, li)) continue;
    const edge = !ins(x - 1, y, li) || !ins(x + 1, y, li) || !ins(x, y - 1, li) || !ins(x, y + 1, li);
    img.px(x, y, edge ? M[5] : y === 7 || (x + y) % 8 === 0 ? M[2] : ((x + y) & 1) ? R[lo] : M[3]); } }
const glassBlue = (img) => glassLight(img, GLS, 1, 0, 3), glassRed = (img) => glassLight(img, GLR, 1, 0, 4), glassGold = (img) => glassLight(img, GLG, 1, 0, 5);

const waxDrip = (img) => { const C = WX;   // a burnt-down candle stub in a bronze cup, wax run down its side and over the cup rim
  for (let i = 0; i < 12; i++) { img.px(i, 18, E.bronze[i > 8 ? 5 : 4]); img.px(i, 19, E.bronze[i > 8 ? 4 : 2]); } for (let i = 2; i < 10; i++) img.px(i, 20, E.bronze[i > 7 ? 3 : 2]); img.px(5, 21, E.bronze[2]); img.px(6, 21, E.bronze[3]);
  for (let j = 2; j < 18; j++) { for (let i = 3; i < 9; i++) img.px(i, j, i === 3 ? C[1] : i > 6 ? C[2] : C[1]); }
  img.px(5, 1, E.iron[1]); img.px(5, 2, E.iron[2]); for (let i = 3; i < 9; i++) img.px(i, 2, C[2]);
  for (const [x, len] of [[3, 12], [7, 8], [8, 15]]) for (let j = 0; j < len; j++) { img.px(x, 4 + j, j > len - 3 ? C[2] : C[0]); img.px(x + 1, 4 + j, C[2]); }
  for (const [x, y] of [[2, 15], [2, 16], [9, 17], [10, 17], [1, 19]]) img.px(x, y, C[2]); img.px(2, 14, C[1]); };
const waxPool = (img) => { blob(img, 12, 4, 10.5, 3.2, 7, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? WX[0] : v < -0.2 && u > -0.2 ? WX[2] : WX[1]), 0.3); for (const [x, y] of [[8, 3], [15, 4]]) img.px(x, y, WX[2]); img.px(19, 2, WX[2]); img.px(4, 5, WX[0]); };
const sootCandle = (img) => { const W = 24, H = 36;
  for (let y = 0; y < H; y++) { const v = 1 - y / H, hw = 2 + Math.sin(Math.min(1, v * 1.3) * 1.6) * 9 * (1 - Math.max(0, v - 0.65) * 1.2) * 0.9, lean = Math.round(v * 2);
    for (let x = 0; x < W; x++) { const d = Math.abs(x - 11.5 - lean) / Math.max(1, hw); if (d > 1) continue; const jit = hash(x, y >> 1, 6) * 0.3; const t = d + jit - (v < 0.25 ? 0.25 : 0);
      if (t < 0.45) img.px(x, y, M[0]); else if (t < 0.75) img.px(x, y, M[1]); else if (t < 1.0 && ((x + y) & 1) === 0) img.px(x, y, M[2]); } } };
const saltBloom = (img) => { blob(img, 18, 10, 17, 9, 12, (x, y, d, u, v) => { if (d > 0.7 && ((x + y) & 1)) return; img.px(x, y, M[d > 0.8 ? 3 : 2]); }, 0.35);
  for (let i = 0; i < 70; i++) { const x = 4 + Math.floor(hash(i, 3) * 30), y = 3 + Math.floor(hash(i, 5) * 15), dx = (x - 18) / 15, dy = (y - 10) / 8; if (dx * dx + dy * dy > 0.7) continue; img.px(x, y, M[hash(i, 9) > 0.5 ? 7 : 6]); if (hash(i, 11) > 0.6) img.px(x + 1, y, M[6]); if (hash(i, 13) > 0.8) img.px(x, y - 1, M[7]); } };
const dampStain = (img) => { blob(img, 20, 11, 18, 10, 8, (x, y, d, u, v) => img.px(x, y, d > 0.86 ? M[5] : d > 0.7 ? M[3] : v > 0.3 ? M[1] : M[2]), 0.35);
  for (const [x, len] of [[9, 15], [19, 19], [29, 14]]) for (let j = 0; j < len; j++) img.px(x + (j > 9 ? 1 : 0), 17 + j - (len > 17 ? 3 : 0) + 3 - 3 < 28 ? 17 + j : 27, M[j < len - 4 ? 1 : 2]);
  for (let x = 4; x < 36; x++) if (hash(x, 4) > 0.55 && img.a(x, 3 + (x & 1))) img.px(x, 2 + (x & 1), M[6]); };

export const ITEMS_A = [
  D('crack_hair', 'hairline crack in limestone', 'wall', 20, 42, crackHair), D('crack_diag', 'branching crack in a wall', 'wall', 32, 22, crackDiag), D('crack_floor', 'crack across the flags', 'floor', 48, 9, crackFloor), D('crack_star', 'impact star crack', 'wall', 28, 28, crackStar),
  D('glass_blue', 'blue glass light on the floor', 'floor', 44, 16, glassBlue), D('glass_red', 'red glass light on the floor', 'floor', 44, 16, glassRed), D('glass_gold', 'gold glass light on the floor', 'floor', 44, 16, glassGold),
  D('wax_drip', 'candle wax run down a ledge', 'wall', 12, 24, waxDrip), D('wax_pool', 'cooled pool of wax', 'floor', 24, 8, waxPool), D('soot_candle', 'soot fan above a candle', 'wall', 24, 36, sootCandle),
  D('salt_bloom', 'salt bloom on limestone', 'wall', 36, 20, saltBloom), D('damp_stain', 'damp stain with a tide line', 'wall', 40, 28, dampStain),
];
