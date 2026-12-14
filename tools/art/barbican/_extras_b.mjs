// decals, part B (roster in _extras_a.mjs)
import { D, Img, ST, DP, IR, WD, BK, EA, CP, SK, WX, GR, E, hash, hl, vl, rc, over, lineC, blob, CH } from './_extras_kit.mjs';

// bird lime dribbled down from a ledge
const birdLime = (img) => {
  for (const [x, w, L] of [[1, 4, 7], [4, 5, 17], [8, 3, 11]]) for (let j = 0; j < L; j++) for (let i = 0; i < w; i++) { if (j > 5 && (i === 0 || i === w - 1) && j % 3 === 0) continue; img.px(x + i + (j > 12 ? 1 : 0), j, j < 3 ? ST[7] : j < L - 3 ? (i === w - 1 ? ST[7] : ST[6]) : ST[5]); }
  rc(img, 3, 0, 7, 2, ST[7]); hl(img, 4, 18, 3, ST[5]); hl(img, 4, 19, 2, ST[4]); };
// boot scuffs: scraped heel crescents and a dragged toe, dust shoved aside
const bootScuffs = (img) => {
  for (const [x, y] of [[2, 1], [14, 3], [25, 0]]) { hl(img, x, y, 7, ST[1]); hl(img, x + 1, y + 1, 7, ST[1]); hl(img, x + 2, y + 2, 5, ST[3]); hl(img, x + 6, y, 3, ST[4]); hl(img, x + 8, y + 1, 2, ST[3]); }
  hl(img, 8, 5, 9, ST[2]); hl(img, 10, 6, 8, ST[3]); hl(img, 24, 5, 8, ST[2]); hl(img, 26, 6, 6, ST[3]); };
// a chalked arrow showing the way to the stair
const chalkArrow = (img) => {
  hl(img, 1, 4, 15, CH[1]); hl(img, 1, 5, 15, CH[0]); lineC(img, 12, 1, 17, 4, CH[1]); lineC(img, 12, 8, 17, 5, CH[0]); lineC(img, 13, 1, 18, 4, CH[0]); hl(img, 3, 8, 6, CH[0]); };
// a block with its arris broken away: raw bright fracture, a flake below
const chippedBlock = (img) => {
  blob(img, 8, 5, 7, 4.2, 3, (x, y, d, u, v) => img.px(x, y, d > 0.78 ? (v > 0 || u > 0.4 ? ST[5] : ST[1]) : v < -0.1 ? ST[1] : ST[3]), 0.35);
  hl(img, 5, 3, 5, ST[2]); rc(img, 11, 11, 3, 2, ST[4]); hl(img, 11, 11, 3, ST[5]); rc(img, 4, 12, 2, 2, ST[3]); hl(img, 4, 12, 2, ST[5]); };
// a crack in the mortar, branching, lit on its right lip
const mortarCrack = (img) => {
  let x = 4; const path = [];
  for (let y = 0; y < 38; y++) { if (y > 2 && hash(y >> 2, 5, 3) > 0.55) x += hash(y, 3, 4) > 0.5 ? 1 : -1; x = Math.max(2, Math.min(8, x)); path.push(x); img.px(x, y, DP[0]); img.px(x + 1, y, y % 6 < 4 ? ST[1] : DP[1]); img.px(x + 2, y, ST[5]); }
  for (let k = 0; k < 7; k++) { const px = path[14] + 1 + k; img.px(Math.min(11, px + 1), 14 + k, DP[0]); if (px + 2 < 12) img.px(px + 2, 14 + k, ST[1]); } };
// lichen rosettes on granite: grey-green crusts with a pale rim
const lichen = (img) => {
  for (const [cx, cy, r, s] of [[7, 8, 6.5, 1], [17, 5, 4.2, 2], [15, 12, 3.4, 3]]) blob(img, cx, cy, r, r * 0.8, s, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? ST[5] : d > 0.5 ? GR[2] : (hash(x >> 1, y >> 1, s) > 0.6 ? GR[4] : GR[3])), 0.3); };
// a damp patch: dark wet stone, a tide line of salt along its upper rim
const damp = (img) => {
  for (let y = 0; y < 30; y++) for (let x = 0; x < 26; x++) { const u = (x + 0.5 - 13) / 12.5, v = (y + 0.5) / 30, hw = 0.3 + 0.7 * v, n = hash(x >> 1, y >> 2, 6) * 0.2; const d = Math.abs(u) / hw + n;
    if (d > 1) continue; img.px(x, y, d > 0.85 ? ST[2] : d > 0.4 ? ST[1] : DP[1]); }
  for (let x = 6; x < 20; x++) { let y = 0; while (y < 30 && !img.a(x, y)) y++; if (y < 30 && hash(x >> 1, 4, 4) > 0.3) { img.px(x, y, ST[6]); img.px(x, y + 1, ST[5]); } }
  for (const [x, y] of [[8, 22], [17, 26], [12, 16]]) hl(img, x, y, 3, ST[3]); };
// straw trodden into the yard
const strawScatter = (img) => {
  const st = (x, y, L, d, c) => { for (let i = 0; i < L; i++) { img.px(x + i, y + Math.round(i * d), i < 2 ? WD[3] : c); } };
  st(1, 5, 7, -0.2, WD[2]); st(6, 2, 6, 0.3, WD[3]); st(11, 6, 8, -0.1, WD[2]); st(15, 3, 6, 0.4, WD[2]); st(20, 5, 7, -0.3, WD[3]); st(24, 1, 5, 0.3, WD[2]); st(3, 7, 5, 0, WD[2]); st(18, 7, 6, 0, WD[2]); st(10, 0, 4, 0.2, WD[2]);
  hl(img, 14, 5, 2, EA[4]); };
// cinders raked from a brazier: clinker lumps, black ash
const cinders = (img) => {
  for (let x = 1; x < 31; x++) if (hash(x >> 2, 3, 3) > 0.25) { img.px(x, 7, DP[1]); if (hash(x, 4, 4) > 0.4) img.px(x, 6, DP[2]); }
  for (const [x, y, w, h] of [[3, 3, 4, 3], [10, 4, 3, 3], [16, 2, 5, 4], [24, 4, 4, 3], [28, 5, 3, 2], [8, 6, 3, 2]]) { rc(img, x, y, w, h, ST[1]); hl(img, x, y, w, ST[3]); vl(img, x + w - 1, y, h, ST[2]); hl(img, x, y + h - 1, w, ST[0]); }
  hl(img, 18, 2, 2, EA[3]); hl(img, 5, 3, 1, EA[3]); };
// three dropped toll tokens, dull pewter and one bronze
const tokens = (img) => {
  const disc = (x, y, R, b) => { rc(img, x, y, 4, 3, R[b]); hl(img, x, y, 4, R[b + 1]); hl(img, x + 1, y + 2, 3, R[b - 1]); img.px(x + 2, y + 1, R[b - 1]); };
  disc(1, 3, IR, 3); disc(7, 1, E.bronze, 3); disc(9, 5, IR, 3); };
// dried blood, dark, one drip and spatter
const blood = (img) => {
  blob(img, 7, 4, 6, 2.6, 4, (x, y, d, u, v) => img.px(x, y, d > 0.75 ? EA[2] : EA[3]), 0.3);
  hl(img, 4, 3, 4, EA[4]); rc(img, 13, 3, 2, 2, EA[2]); img.px(14, 3, EA[3]); rc(img, 1, 6, 2, 1, EA[2]); hl(img, 9, 6, 3, EA[2]); };
// a burnt-out torch head on its ash
const torchAsh = (img) => {
  for (let x = 1; x < 19; x++) { const u = (x - 9.5) / 9, h = Math.round(3 * Math.sqrt(Math.max(0, 1 - u * u)) * (0.7 + 0.3 * hash(x >> 1, 2, 2))); for (let j = 0; j < h; j++) img.px(x, 7 - j, j === h - 1 ? ST[4] : j ? ST[3] : ST[2]); }
  rc(img, 4, 3, 10, 3, BK[1]); hl(img, 4, 3, 10, BK[3]); hl(img, 4, 5, 10, BK[0]); rc(img, 13, 2, 5, 3, BK[0]); hl(img, 13, 2, 5, BK[2]); rc(img, 0, 4, 5, 2, WD[1]); hl(img, 0, 4, 5, WD[3]);
  hl(img, 14, 3, 2, EA[3]); };

export const ITEMS_B = [
  D('bird_lime', 'Bird lime dribbled down under a ledge', 'wall', 12, 20, birdLime),
  D('boot_scuffs', 'Boot scuffs: heel crescents and dragged toes', 'floor', 34, 8, bootScuffs),
  D('chalk_arrow', 'A chalked arrow pointing the way', 'wall', 20, 10, chalkArrow),
  D('chipped_block', 'Block arris broken away, a flake fallen', 'wall', 18, 14, chippedBlock),
  D('mortar_crack', 'Crack through the mortar joints', 'wall', 12, 38, mortarCrack),
  D('lichen_granite', 'Grey-green lichen rosettes on granite', 'wall', 24, 16, lichen),
  D('damp_patch', 'Rising damp with a salt rim', 'wall', 26, 30, damp),
  D('straw_scatter', 'Straw trodden into the yard', 'floor', 30, 8, strawScatter),
  D('cinder_scatter', 'Clinker and ash raked from a brazier', 'floor', 32, 8, cinders),
  D('lead_tokens', 'Dropped toll tokens, pewter and bronze', 'floor', 14, 8, tokens),
  D('dried_blood', 'Dried blood stain, small and dark', 'floor', 16, 8, blood),
  D('torch_ash', 'A burnt-out torch head lying in its ash', 'floor', 20, 8, torchAsh),
];
