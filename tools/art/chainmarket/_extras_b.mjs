// wall decals, part B (roster in _extras_a.mjs): chalk, paint, paper, lime, rust, wax, web, cracks, damp, moss. Everything dull, nothing pickup-like.
import { D, Img, ST, HL, DP, IR, WD, BK, EA, CP, WX, GR, LF, BZ, WT, hash, hl, vl, rc, over, lineC, tint, blob, CH, bolt } from './_extras_kit.mjs';

// ---- chalk price marks: a stallholder's strokes and crosses, three lines, a ruled foot
const chalkPrices = (img) => {
  for (let i = 0; i < 4; i++) vl(img, 2 + i * 2, 1, 5, i % 2 ? CH[0] : CH[1]); lineC(img, 1, 5, 10, 1, CH[1]);
  lineC(img, 14, 1, 17, 5, CH[1]); lineC(img, 17, 1, 14, 5, CH[0]); for (let i = 0; i < 3; i++) vl(img, 20 + i * 2, 1, 5, CH[i % 2]);
  for (let i = 0; i < 2; i++) vl(img, 2 + i * 2, 8, 5, CH[1]); lineC(img, 8, 8, 11, 12, CH[0]); lineC(img, 11, 8, 8, 12, CH[1]);
  for (let i = 0; i < 5; i++) vl(img, 14 + i * 2, 8, 5, i % 2 ? CH[0] : CH[1]); lineC(img, 13, 12, 22, 8, CH[1]);
  hl(img, 1, 14, 20, CH[0]); hl(img, 3, 15, 16, ST[4]); };
// ---- a chalked ledger: ruled columns, header marks, entries and a double-underlined sum
const chalkLedger = (img) => {
  hl(img, 1, 2, 24, CH[0]); vl(img, 9, 2, 16, CH[0]); vl(img, 18, 2, 16, CH[0]); hl(img, 1, 6, 24, ST[5]);
  rc(img, 3, 3, 4, 2, CH[1]); rc(img, 11, 3, 5, 2, CH[1]); rc(img, 20, 3, 3, 2, CH[1]);
  for (const [x, y, n] of [[2, 8, 3], [11, 8, 4], [20, 8, 2], [2, 12, 2], [11, 12, 3]]) for (let i = 0; i < n; i++) vl(img, x + i * 2, y, 3, i % 2 ? CH[0] : CH[1]);
  lineC(img, 20, 12, 23, 15, CH[1]); lineC(img, 23, 12, 20, 15, CH[0]);
  hl(img, 1, 17, 24, CH[1]); hl(img, 1, 19, 24, CH[0]); rc(img, 11, 15, 5, 1, CH[1]); };
// ---- a guild's stencilled balance: post, beam, two chains, two pans, in dull ochre paint with stencil bridges
const guildStencil = (img) => {
  const P = BZ[3], Q = BZ[2];
  rc(img, 8, 2, 2, 12, P); rc(img, 6, 14, 6, 2, P); rc(img, 7, 1, 4, 2, BZ[4]);
  rc(img, 1, 4, 16, 2, P); hl(img, 1, 4, 16, BZ[4]);
  for (const x of [2, 15]) { vl(img, x, 6, 5, Q); vl(img, x + 1, 6, 5, Q); rc(img, x - 1, 11, 4, 2, P); hl(img, x - 1, 11, 4, BZ[4]); }
  vl(img, 8, 6, 0, P); hl(img, 8, 9, 2, DP[2]); hl(img, 8, 12, 2, DP[2]); };
// ---- a bill pinned up: paper, a heading bar, ruled lines, a dull seal, torn foot and curled corner
const paperNotice = (img) => {
  for (let y = 1; y < 25; y++) for (let x = 1; x < 19; x++) { const tear = y > 21 && hash(x >> 1, 9, 3) > 0.42 + (y - 21) * 0.12; if (tear) continue; img.px(x, y, x > 16 ? WX[0] : WX[1]); }
  hl(img, 1, 0, 18, ST[2]); rc(img, 5, 3, 10, 2, BK[2]); hl(img, 5, 3, 10, BK[1]);
  for (let r = 0; r < 5; r++) hl(img, 3, 7 + r * 3, 14 - (r === 4 ? 6 : r % 2 ? 2 : 0), BK[1]);
  rc(img, 12, 19, 4, 3, BZ[2]); hl(img, 12, 19, 4, BZ[3]); hl(img, 4, 20, 6, BK[2]);
  for (let y = 15; y < 20; y++) over(img, 1, y, WX[0]); rc(img, 17, 1, 2, 2, WX[0]);
  for (const x of [3, 16]) { rc(img, x, 1, 2, 2, IR[3]); img.px(x + 1, 1, IR[5]); } };
// ---- bird lime: a white splash and its runs, chalk-pale and grey
const birdLime = (img) => {
  blob(img, 6, 4, 5, 3, 3, (x, y, d, u, v) => img.px(x, y, d > 0.6 ? ST[5] : v < 0 ? ST[7] : ST[6]), 0.4);
  vl(img, 4, 7, 7, ST[6]); vl(img, 5, 7, 5, ST[5]); vl(img, 8, 7, 11, ST[7]); vl(img, 9, 7, 9, ST[6]); rc(img, 8, 17, 2, 2, ST[6]); hl(img, 2, 5, 3, ST[5]); rc(img, 10, 3, 2, 2, ST[5]); };
// ---- rust running from a chain-eye: the iron staple at the top, runs of rust down the stone, a wider fan at the foot
const rustChain = (img) => {
  rc(img, 4, 0, 6, 5, IR[2]); hl(img, 4, 0, 6, IR[4]); vl(img, 9, 1, 4, IR[5]); hl(img, 5, 5, 4, IR[1]); rc(img, 6, 1, 2, 3, ST[0]);
  const run = (x0, len, w, s) => { let ox = 0; for (let j = 0; j < len; j++) { if (j > 3 && hash(j >> 1, s, 7) > 0.78) ox += hash(j, s, 2) > 0.5 ? 1 : -1; const f = j / len;
      for (let i = 0; i < w; i++) img.px(x0 + ox + i, 5 + j, f < 0.5 ? (i === w - 1 ? EA[5] : EA[4]) : f < 0.85 ? EA[3] : EA[2]); } };
  run(5, 32, 3, 1); run(9, 20, 2, 5); run(2, 13, 2, 8); rc(img, 4, 36, 5, 2, EA[2]); hl(img, 5, 36, 3, EA[3]); };
// ---- wax drips: a gob and three runs frozen down the stone
const waxDrips = (img) => {
  rc(img, 1, 0, 8, 3, WX[1]); hl(img, 1, 0, 8, WX[2]); hl(img, 1, 2, 8, WX[0]);
  for (const [x, L] of [[2, 8], [5, 11], [8, 5]]) { vl(img, x, 3, L, WX[1]); vl(img, x + 1, 3, L - 1, WX[0]); rc(img, x - (x === 8 ? 1 : 0), 3 + L, 2, 1, WX[1]); } };
// ---- cobweb in a top-left corner: radial threads and three catenary rows, dew beads
const cobweb = (img) => {
  const T = ST[5], U = ST[4];
  lineC(img, 0, 0, 23, 6, U); lineC(img, 0, 0, 18, 18, T); lineC(img, 0, 0, 6, 23, U); lineC(img, 0, 0, 12, 12, U);
  for (const r of [7, 13, 19]) { let px0 = [r, 0]; for (let k = 1; k <= 4; k++) { const a = (k / 4) * Math.PI / 2, x = Math.round(Math.cos(a) * r), y = Math.round(Math.sin(a) * r), mx = (px0[0] + x) / 2 - 1.6, my = (px0[1] + y) / 2 - 1.6;
      lineC(img, px0[0], px0[1], Math.round(mx), Math.round(my), U); lineC(img, Math.round(mx), Math.round(my), x, y, T); px0 = [x, y]; } }
  for (const [x, y] of [[8, 5], [10, 9], [5, 10]]) { img.px(x, y, ST[7]); img.px(x + 1, y, ST[6]); } };
// ---- a crack running down through two courses, forked low, lit on its right lip
const mortarCrack = (img) => {
  let x = 6; for (let y = 0; y < 38; y++) { if (y % 5 === 2 && y > 3) x += hash(y, 3, 3) > 0.5 ? 1 : -1; img.px(x, y, ST[0]); img.px(x - 1, y, ST[2]); img.px(x + 1, y, y % 3 ? ST[6] : ST[5]); if (y > 8 && y < 14) img.px(x - 2, y, ST[2]); }
  x = 7; for (let y = 24; y < 33; y++) { if (y % 3 === 0) x += 1; img.px(x, y, ST[1]); img.px(x + 1, y, ST[5]); } hl(img, 3, 36, 5, ST[2]); hl(img, 4, 37, 3, ST[3]); };
// ---- a chipped corner: a spalled hollow showing fresh pale stone, rubble fallen below
const chip = (img) => {
  blob(img, 8, 5, 7, 4, 5, (x, y, d, u, v) => img.px(x, y, d > 0.78 ? ST[1] : (u < 0 && v < 0.1) ? HL[2] : v > 0.35 ? HL[6] : HL[5]), 0.35);
  hl(img, 3, 3, 5, ST[0]); hl(img, 11, 7, 4, HL[7]);
  rc(img, 4, 11, 3, 2, HL[5]); hl(img, 4, 11, 3, HL[6]); rc(img, 9, 12, 2, 2, ST[4]); hl(img, 12, 12, 3, HL[4]); };
// ---- a green waterline: wet dark above a ragged algae band, drip streaks under
const waterline = (img) => {
  for (let x = 0; x < 40; x++) { const top = 3 + (hash(x >> 2, 4, 3) > 0.6 ? 1 : 0) - (hash(x >> 3, 7, 3) > 0.75 ? 1 : 0), L = 3 + Math.floor(hash(x >> 1, 6, 2) * 6);
    for (let y = top; y < top + 3; y++) img.px(x, y, y === top ? GR[3] : GR[2]);
    if (hash(x >> 1, 2, 2) > 0.5) for (let y = top + 3; y < Math.min(14, top + 3 + L); y++) img.px(x, y, y > top + 6 ? ST[2] : GR[1]);
    for (let y = 0; y < top; y++) if (hash(x >> 2, y >> 1, 2) > 0.35) img.px(x, y, ST[2]); }
  hl(img, 6, 10, 4, ST[3]); hl(img, 24, 11, 5, ST[3]); };
// ---- moss at a plinth foot: cushions in two greens, a lighter lip, a few dark seams
const mossPlinth = (img) => {
  for (let x = 0; x < 36; x++) { const hgt = 3 + Math.floor(hash(x >> 2, 5, 2) * 4) - (Math.abs(x - 18) > 13 ? 2 : 0); for (let j = 0; j < hgt; j++) { const y = 9 - j; img.px(x, y, j === hgt - 1 ? GR[4] : j > hgt - 3 ? GR[3] : GR[2]); } }
  for (const x of [5, 15, 26]) { hl(img, x, 8, 3, GR[1]); hl(img, x + 1, 6, 2, LF[3]); }
  hl(img, 9, 7, 4, GR[5]); hl(img, 21, 6, 3, GR[5]); hl(img, 30, 8, 3, GR[4]); };

export const ITEMS_B = [
  D('chalk_prices', 'Chalked price strokes and crosses, a ruled foot', 'wall', 26, 16, chalkPrices),
  D('chalk_ledger', 'A ruled chalk ledger: columns, entries, a double-underlined sum', 'wall', 26, 20, chalkLedger),
  D('guild_stencil', 'A guild balance stencilled in dull ochre paint', 'wall', 18, 18, guildStencil),
  D('paper_notice', 'A bill pinned to a wall, torn at the foot', 'wall', 20, 26, paperNotice),
  D('bird_lime', 'A white bird splash and its runs', 'wall', 12, 20, birdLime),
  D('rust_chain_run', 'Rust running down stone from a chain staple', 'wall', 14, 40, rustChain),
  D('wax_drips', 'Wax gob and three frozen runs', 'wall', 10, 12, waxDrips),
  D('cobweb_corner', 'A cobweb strung in a corner', 'wall', 24, 24, cobweb),
  D('mortar_crack', 'A crack through two courses, forked low', 'wall', 12, 38, mortarCrack),
  D('limestone_chip', 'A spalled hollow in a block, rubble fallen', 'wall', 18, 14, chip),
  D('waterline_stain', 'A ragged green waterline and drip streaks', 'wall', 40, 14, waterline),
  D('moss_plinth', 'Moss cushions at a plinth foot', 'wall', 36, 10, mossPlinth),
];
