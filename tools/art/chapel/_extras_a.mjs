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
  const W = img.w, H = img.h;
  for (let li = 0; li < 2; li++) { const x0 = 5 + li * 17, w = 13, shear = 0.9;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const yy = y - 2, sx = x - yy * shear * 0.3 - (H - yy) * 0.0, u = (x - x0 - (H - 1 - y) * 0.55) / w; // slants to the left going down
      const top = Math.abs(u - 0.5) * 2; const tip = y < 4 ? 1 - (4 - y) * 0.2 : 1; if (u < -0.12 || u > 1.12 || y > H - 2) continue;
      const inside = u >= 0 && u <= 1 && top * 1 <= tip + 0.01, halo = !inside && u > -0.12 && u < 1.12 && ((x + y) & 1) === 0;
      if (inside) { let t = lo + (u > 0.35 && u < 0.7 && y > 3 && y < H - 4 ? 1 : 0); if (((x * 2 + y * 3) % 9 === 0) || (y === 7 && u > 0.05)) t = Math.max(0, lo - 1); if (u < 0.1 || u > 0.9 || y > H - 4) t = Math.max(0, t - 1); if (hi && hash(x >> 1, y >> 1, seed) > 0.8) t = Math.min(R.length - 2, t + 1); img.px(x, y, R[Math.min(t, R.length - 2)]); }
      else if (halo) img.px(x, y, R[Math.max(0, lo - 1)]); } } }
const glassBlue = (img) => glassLight(img, GLS, 1, 0, 3), glassRed = (img) => glassLight(img, GLR, 1, 0, 4), glassGold = (img) => glassLight(img, GLG, 1, 0, 5);

const waxDrip = (img) => { const C = WX;
  for (let x = 0; x < 12; x++) img.px(x, 0, C[2]), img.px(x, 1, C[1]);                         // wax along the shelf edge
  for (const [x, len, w] of [[1, 9, 2], [4, 20, 3], [8, 13, 2], [10, 6, 2]]) for (let j = 0; j < len; j++) { const ww = j > len - 3 ? w - 1 : w; for (let i = 0; i < ww; i++) img.px(x + i, 2 + j, C[i === 0 && ww > 1 ? 2 : i === ww - 1 && ww > 1 ? 0 : 1 + (j & 8 ? 0 : 1)]); }
  for (const [x, len] of [[4, 20], [8, 13]]) { img.px(x, 2 + len + 1, C[2]); img.px(x + 1, 2 + len + 1, C[1]); } };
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
