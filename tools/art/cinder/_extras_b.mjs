// wall decals: soot, scorch, spalls, rust, chalk, scratched marks, a notice, lime and a web. Roster in _extras_a.mjs.
import { Z, D, Img, ST, DP, IR, WD, BK, EA, FL, CP, WX, HL, AS, DT, GL, hash, hl, vl, rc, over, lineC, blob, bricks, rustRun, bolt, CL } from './_extras_kit.mjs';

// ---- soot fan over a window head: banded, widening upward, ragged by two-row steps; darkest at the heart
const sootFan = (img) => {
  for (let y = 0; y < 30; y++) { const f = 1 - y / 29, hw = Math.round(12 + 8 * f) + (hash(y >> 1, 2, 3) > 0.7 ? 1 : 0), cx = 20;
    for (let x = cx - hw; x < cx + hw; x++) { const d = Math.abs(x - cx + 0.5) / hw, t = d + (1 - f) * 0.35 + (hash(x >> 1, y >> 1, 5) > 0.88 ? 0.12 : 0);
      img.px(x, y, t < 0.42 ? DP[0] : t < 0.7 ? DP[1] : BK[1]); } }
  hl(img, 12, 28, 16, DP[0]); hl(img, 4, 14, 3, AS[0]); hl(img, 33, 9, 3, AS[0]); };

// ---- soot streak under a flue joint: a rust ring where the pipe met the wall, then a widening black tongue with drip lines
const sootStreak = (img) => {
  hl(img, 4, 0, 6, WD[2]); hl(img, 4, 1, 6, WD[3]); hl(img, 5, 2, 4, EA[3]);
  for (let y = 3; y < 44; y++) { const f = (y - 3) / 41, taper = f > 0.8 ? (f - 0.8) * 10 : 0, hw = Math.max(1, Math.round(2 + 2.6 * Math.min(1, f * 1.6) - taper) + (hash(y >> 1, 6, 2) > 0.7 ? 1 : 0)), sh = hash(y >> 3, 4, 8) > 0.5 ? 1 : 0;
    for (let x = 7 - hw + sh; x < 7 + hw + sh; x++) { const d = Math.abs(x - 7 - sh + 0.5) / hw; img.px(x, y, d < 0.4 && f < 0.7 ? DP[0] : d < 0.75 ? DP[1] : BK[1]); } }
  vl(img, 2, 22, 9, BK[1]); vl(img, 12, 18, 14, BK[1]); vl(img, 11, 33, 6, BK[2]); };

// ---- scorched brick: courses of brick burnt black with a ragged edge, a few chars lighter along the mortar
const scorched = (img) => {
  const b = new Img(24, 22); bricks(b, 0, 0, 24, 22, { base: 0, seed: 9, blister: 0.12 });
  blob(img, 12, 11, 11.5, 10, 4, (x, y) => { let c = b.get(x, y); if (!(c >>> 24)) return; const k = y % 7 === 6 ? DP[1] : DP[0 + ((x + y) % 11 === 0 ? 1 : 0)]; img.px(x, y, c === AS[0] ? BK[1] : k === DP[0] ? BK[0] : EA[0]); }, 0.38);
  hl(img, 4, 6, 4, BK[3]); hl(img, 13, 13, 5, BK[3]); hl(img, 8, 17, 3, AS[0]); };

// ---- charred board ends: three burnt plank ends standing out of a wall, split by the heat
const boardEnds = (img) => {
  for (const [y, w, x, s] of [[1, 17, 3, 2], [6, 20, 0, 5], [11, 16, 4, 8]]) { rc(img, x, y, w, 4, BK[1]); hl(img, x, y, w, BK[3]); hl(img, x, y + 3, w, DP[0]);
    for (let k = 0; k < w; k += 5) hl(img, x + 1 + k + (hash(k, s, 1) > 0.5 ? 1 : 0), y + 1 + (k % 2), 4, DP[0]);
    rc(img, x + w - 3, y + 1, 3, 3, DP[1]); vl(img, x + w - 1, y + 1, 3, BK[2]); } };

// ---- heat-cracked firebrick: two courses of pale-gone-dark blocks, a branching crack, a chip lost
const firebrick = (img) => {
  for (let c = 0; c < 2; c++) for (let x = 0; x < 22; ) { const w = c ? (x === 0 ? 5 : 11) : (x === 0 ? 11 : 11), ww = Math.min(w, 22 - x), y0 = c * 9;
    rc(img, x, y0, ww, 9, Z.gambeson[1]); hl(img, x, y0, ww, Z.gambeson[2]); vl(img, x + ww - 1, y0 + 1, 8, Z.gambeson[2]); hl(img, x, y0 + 8, ww, DP[0]); vl(img, x, y0 + 1, 8, DP[0]); x += ww; }
  hl(img, 3, 3, 3, Z.gambeson[0]); hl(img, 14, 12, 4, Z.gambeson[0]);
  lineC(img, 12, 0, 10, 5, DP[0]); lineC(img, 10, 5, 12, 9, DP[0]); lineC(img, 12, 9, 9, 13, DP[0]); lineC(img, 9, 13, 10, 17, DP[0]); lineC(img, 10, 5, 6, 7, DP[0]);
  rc(img, 15, 11, 4, 4, DP[1]); hl(img, 15, 11, 4, Z.gambeson[0]); hl(img, 16, 15, 2, Z.gambeson[2]); };

// ---- spalled brick: the fired skin has fallen off a patch and the soft core shows, ringed by sound brick
const spalled = (img) => {
  const b = new Img(24, 20); bricks(b, 0, 0, 24, 20, { base: 1, seed: 5, blister: 0.05 });
  for (let y = 0; y < 20; y++) for (let x = 0; x < 24; x++) img.px(x, y, b.get(x, y));
  blob(img, 12, 10, 8, 6.5, 2, (x, y, d, u, v) => img.px(x, y, d > 0.74 ? EA[1] : v < -0.35 ? EA[4] : d < 0.35 ? EA[3] : EA[2]), 0.45);
  hl(img, 8, 10, 3, EA[5]); hl(img, 14, 7, 3, EA[4]); hl(img, 10, 13, 4, DP[0]); hl(img, 3, 3, 4, AS[0]); };

// ---- rust run under a hasp: a staple and hasp plate, a padlock-less bolt, three rust runs of different length
const hasp = (img) => {
  rc(img, 4, 0, 7, 4, IR[3]); hl(img, 4, 0, 7, IR[5]); vl(img, 10, 1, 3, IR[4]); hl(img, 4, 3, 7, IR[1]); bolt(img, 5, 1); bolt(img, 8, 1); rc(img, 6, 4, 3, 2, IR[2]); hl(img, 6, 4, 3, IR[4]);
  rc(img, 3, 4, 3, 3, WD[2]); rc(img, 8, 5, 4, 2, EA[3]);
  rustRun(img, 4, 7, 20, 2, 3); rustRun(img, 9, 7, 11, 2, 8); rustRun(img, 7, 7, 5, 1, 4); };

// ---- ember crevice: a crack in the brick with two dim glowing groups inside it (never bright: the game's flames do the glow)
const crevice = (img) => {
  lineC(img, 3, 0, 5, 3, DP[0]); lineC(img, 5, 3, 4, 6, DP[0]); lineC(img, 4, 6, 7, 9, DP[0]); lineC(img, 5, 3, 9, 4, DP[0]); lineC(img, 9, 4, 12, 6, DP[0]);
  rc(img, 4, 3, 2, 3, DP[1]); rc(img, 9, 4, 3, 2, DP[1]);
  rc(img, 4, 4, 2, 2, CP[2]); img.px(5, 5, FL[0]); rc(img, 10, 4, 2, 2, CP[2]); img.px(10, 5, FL[0]); hl(img, 5, 7, 2, CP[1]); };

// ---- chalk tallies: two rows of tally groups (four strokes and a slash), a count kept by a stoker
const tally = (img, x, y, n) => { for (let i = 0; i < n; i++) vl(img, x + i * 2, y, 6, i % 2 ? ST[5] : ST[6]); if (n === 4) lineC(img, x - 1, y + 4, x + 7, y + 1, ST[6]); };
const tallies = (img) => { tally(img, 1, 1, 4); tally(img, 12, 1, 4); tally(img, 1, 9, 4); tally(img, 12, 9, 2); hl(img, 2, 7, 18, ST[3]); };

// ---- the Pennyless mark: a scratched ring with a bar through it and a tick, cut into brick with a nail
const mark = (img) => {
  for (let a = 0; a < 28; a++) { const t = a / 28 * Math.PI * 2; img.px(Math.round(6 + Math.cos(t) * 4), Math.round(5 + Math.sin(t) * 4), t > 4.2 && t < 5.6 ? ST[6] : ST[5]); }
  vl(img, 6, 0, 14, ST[6]); hl(img, 3, 12, 7, ST[5]); vl(img, 7, 1, 6, ST[3]); };

// ---- a torn notice: dull paper, a heavy heading, ruled lines of print, a nail at the top, curled foot torn away at one corner
const notice = (img) => {
  for (let y = 0; y < 24; y++) { const cut = y > 19 ? (y - 19) * (y > 21 ? 3 : 2) : 0; for (let x = 0; x < 18; x++) { if (x > 17 - cut && y > 19) continue; if (y === 23 && x % 3 === 0) continue; img.px(x, y, x === 17 || (y > 15 && x < 2) ? WX[0] : y === 0 ? WX[2] : WX[1]); } }
  hl(img, 3, 3, 12, DP[1]); hl(img, 3, 4, 12, DP[1]); for (const [y, w] of [[7, 12], [9, 10], [11, 12], [13, 7], [16, 11], [18, 9]]) hl(img, 3, y, w, ST[1]);
  rc(img, 7, 0, 4, 2, IR[3]); hl(img, 7, 0, 4, IR[5]); vl(img, 5, 21, 2, WX[0]); hl(img, 14, 14, 3, WX[0]); };

// ---- bird lime: white streaks down a ledge-edge and the wall under it, drying grey
const lime = (img) => {
  blob(img, 6, 2.5, 5, 2.2, 3, (x, y, d, u, v) => img.px(x, y, d > 0.7 ? ST[4] : v < -0.2 ? ST[6] : ST[5]), 0.35);
  for (const [x, len] of [[3, 10], [6, 17], [9, 7]]) { for (let j = 0; j < len; j++) { img.px(x, 4 + j, j < len - 4 ? ST[6] : ST[4]); if (j < len - 8) img.px(x + 1, 4 + j, ST[5]); } }
  rc(img, 5, 18, 3, 2, ST[5]); hl(img, 5, 18, 3, ST[6]); };

// ---- cobweb in a corner: fan of spokes with scalloped threads, grey dust balled at the hanging end
const web = (img) => {
  const sp = [[23, 3], [23, 9], [21, 15], [15, 21], [9, 23], [3, 23]];
  for (const [x, y] of sp) lineC(img, 0, 0, x, y, ST[3]);
  for (const r of [7, 13, 19]) for (let i = 0; i + 1 < sp.length; i++) { const a = [sp[i][0] * r / 23, sp[i][1] * r / 23], b = [sp[i + 1][0] * r / 23, sp[i + 1][1] * r / 23], m = [(a[0] + b[0]) / 2 - 1, (a[1] + b[1]) / 2 - 1]; lineC(img, Math.round(a[0]), Math.round(a[1]), Math.round(m[0]), Math.round(m[1]), ST[4]); lineC(img, Math.round(m[0]), Math.round(m[1]), Math.round(b[0]), Math.round(b[1]), ST[4]); }
  rc(img, 8, 9, 3, 2, AS[1]); hl(img, 8, 9, 3, AS[2]); };

export const ITEMS_B = [
  D('ex_soot_fan_window', 'Soot fan fanned up a wall from a window head, banded black', 'wall', 40, 30, sootFan),
  D('ex_soot_streak_flue', 'Black tongue streaked down a wall from a flue joint with a rust ring at its top', 'wall', 14, 44, sootStreak),
  D('ex_scorched_brick', 'A patch of brick burnt black by a fire, ragged edged', 'wall', 24, 22, scorched),
  D('ex_charred_board_ends', 'Three burnt plank ends standing from a wall, split by heat', 'wall', 20, 16, boardEnds),
  D('ex_firebrick_crack', 'Heat-cracked firebrick: a branching crack and a lost chip', 'wall', 22, 18, firebrick),
  D('ex_spalled_brick', 'Brick whose fired skin has fallen off, the soft core showing', 'wall', 24, 20, spalled),
  D('ex_rust_run_hasp', 'An iron hasp on a staple with three rust runs below it', 'wall', 14, 30, hasp),
  D('ex_ember_crevice', 'A crack in the brick with two dim embers glowing in it', 'wall', 14, 10, crevice),
  D('ex_chalk_tallies', 'Chalk tally groups kept by a stoker', 'wall', 22, 14, tallies),
  D('ex_pennyless_mark', 'A scratched ring-and-bar mark, the thieves\' sign', 'wall', 12, 14, mark),
  D('ex_notice_bill', 'A torn paper notice nailed up, heading and ruled print', 'wall', 18, 24, notice),
  D('ex_bird_lime', 'White bird lime streaked from a ledge edge', 'wall', 12, 20, lime),
  D('ex_cobweb_corner', 'A cobweb across a corner, dust balled in it', 'wall', 24, 24, web),
];
