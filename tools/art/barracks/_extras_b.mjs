// wall decals (roster in _extras_a.mjs). Wall pieces carry an `anchor` = [x, h + lift]: the foot sits `lift` px above the default mount (48).
import { D, Img, ST, DP, IR, WD, BK, EA, GR, LM, CH, MN, CL, hash, hl, vl, rc, lineC, blob, sblocks, nail } from './_extras_kit.mjs';

// ---- a tally scratched in chalk: two fives (four strokes and a slash) and a three, strokes a little uneven
const tally = (img) => {
  const grp = (x, n, slash) => { for (let k = 0; k < n; k++) { const y0 = 2 + (hash(x, k, 1) > 0.5 ? 1 : 0), l = 7 - (hash(x, k, 2) > 0.6 ? 1 : 0); vl(img, x + k * 2, y0, l, CH[1]); img.px(x + k * 2, y0, CH[2]); }
    if (slash) lineC(img, x - 1, 8, x + 7, 2, CH[2]); };
  grp(1, 4, true); grp(11, 4, true); grp(19, 3, false); hl(img, 2, 11, 5, ST[4]); hl(img, 13, 11, 4, ST[4]); };

// ---- a scrap of notice nailed up: a nail, a paper with a heading bar and lines of text, a torn foot and a curled corner
const notice = (img) => {
  const P = LM[2];
  for (let i = 1; i < 13; i++) { const bot = 17 - (hash(i, 3, 5) > 0.55 ? 1 : 0) - (i > 8 ? 1 : 0); for (let j = 3; j <= bot; j++) img.px(i, j, P); }
  hl(img, 1, 3, 12, LM[3]); vl(img, 12, 3, 13, LM[3]); vl(img, 1, 4, 13, LM[1]);
  rc(img, 3, 5, 6, 2, BK[1]); for (const [y, w] of [[8, 8], [10, 7], [12, 8], [14, 5]]) hl(img, 3, y, w, BK[3]);
  rc(img, 9, 14, 3, 3, LM[1]); hl(img, 9, 14, 3, LM[0]); img.px(11, 16, ST[2]);
  nail(img, 6, 1); vl(img, 0, 5, 12, ST[1]); hl(img, 2, 18, 8, ST[1]); };

// ---- lime-wash spalled off the wall: a ragged patch of the barrack stone showing in its stretcher-and-header courses, a lit chip edge
const spall = (img) => {
  const st = new Img(36, 28); sblocks(st, 0, 0, 36, 28, { seed: 7 });
  blob(img, 18, 14, 16, 11.5, 11, (x, y, d, u, v) => img.px(x, y, d > 0.8 ? ((u > 0 || v < -0.2) ? LM[3] : LM[0]) : st.get(x, y)), 0.2); };

// ---- bird lime: a small pale splash and a short drip, a drop at its end
const birdLime = (img) => {
  rc(img, 0, 0, 7, 3, LM[3]); hl(img, 1, 3, 5, LM[2]); hl(img, 2, 0, 4, MN[2]); rc(img, 2, 4, 2, 3, LM[2]); rc(img, 5, 3, 2, 5, LM[3]); vl(img, 6, 8, 2, LM[2]); hl(img, 0, 2, 2, LM[1]); };

// ---- a cobweb in the top-left corner: spokes to the wall, sagging rings between them
const cobweb = (img) => {
  const sp = []; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 10; sp.push([Math.round(22 * Math.cos(a)), Math.round(22 * Math.sin(a))]); }
  for (const [x, y] of sp) lineC(img, 0, 0, x, y, ST[5]);
  for (const r of [7, 12, 17]) for (let k = 0; k < 5; k++) { const [x0, y0] = sp[k], [x1, y1] = sp[k + 1], f = r / 22, ax = Math.round(x0 * f), ay = Math.round(y0 * f), bx = Math.round(x1 * f), by = Math.round(y1 * f);
    const mx = Math.round((ax + bx) / 2 - 1), my = Math.round((ay + by) / 2 - 1); lineC(img, ax, ay, mx, my, MN[0]); lineC(img, mx, my, bx, by, MN[0]); }
  rc(img, 0, 0, 2, 2, ST[4]); };

// ---- cookhouse soot: a plume of black staining up the wall over a flue, dense at the foot, thinning to a hazy edge
const soot = (img) => {
  for (let y = 0; y < 36; y++) { const cx = 15 + Math.sin(y * 0.15) * 2, hw = 7 + (1 - y / 35) * 7 + (hash(y >> 1, 4, 2) - 0.5) * 3;
    for (let x = 0; x < 30; x++) { const d = Math.abs(x + 0.5 - cx) / hw, t = d + (1 - y / 35) * 0.45;
      if (t < 0.55) img.px(x, y, DP[0]); else if (t < 0.8) img.px(x, y, DP[1]); else if (t < 0.95) img.px(x, y, DP[2]);
      else if (t < 1.02) { if ((x + y) % 2 === 0) img.px(x, y, ST[1]); } } } };

// ---- a chalked bay number: a blocky 4, stroked twice, rubbed through in places, a bay line under it
const bayNumber = (img) => {
  rc(img, 1, 1, 2, 7, CH[1]); rc(img, 1, 7, 9, 2, CH[1]); rc(img, 7, 1, 2, 13, CH[1]); vl(img, 2, 1, 7, CH[2]); hl(img, 1, 7, 9, CH[2]); vl(img, 8, 1, 13, CH[2]);
  for (const [x, y, w, h] of [[7, 5, 2, 1], [2, 3, 1, 2], [8, 11, 1, 2]]) rc(img, x, y, w, h, 0);
  hl(img, 1, 16, 11, CH[0]); hl(img, 2, 17, 5, ST[4]); };

// ---- rain streaks from a sill: long wet-dark runs on the stone, lighter lime bled down between them
const streaks = (img) => {
  vl(img, 11, 1, 9, LM[1]); vl(img, 12, 1, 6, LM[0]);
  [[3, 26], [8, 16], [14, 31], [18, 11], [21, 22]].forEach(([x, L], k) => { for (let j = 0; j < L; j++) { const w = j < 3 ? 3 : j > L - 5 ? 1 : 2;
    if (w >= 2) { img.px(x, j, ST[1]); img.px(x + 1, j, ST[2]); if (w === 3) img.px(x + 2, j, ST[2]); } else img.px(x, j, ST[2]); } });
  hl(img, 0, 0, 24, ST[1]); };

// ---- a shutter stay: a hinge strap with an eye at the pintle end, two nails, and a hook-and-bar that holds the leaf back
const stay = (img) => {
  rc(img, 0, 3, 4, 5, IR[2]); hl(img, 0, 3, 4, IR[4]); vl(img, 3, 4, 4, IR[3]); rc(img, 1, 4, 2, 3, DP[0]);
  rc(img, 4, 4, 11, 3, IR[2]); hl(img, 4, 4, 11, IR[4]); hl(img, 4, 6, 11, IR[0]); nail(img, 6, 4); nail(img, 11, 4);
  rc(img, 15, 5, 5, 2, IR[3]); hl(img, 15, 5, 5, IR[4]); vl(img, 19, 5, 5, IR[3]); hl(img, 17, 10, 3, IR[3]); vl(img, 17, 8, 3, IR[2]); hl(img, 1, 8, 13, ST[1]); };

// ---- boot kicks at a wall foot: scuffs on the lime-wash, a chip down to the stone, pale bruising under each
const kicks = (img) => {
  for (const [x, y, w] of [[2, 1, 9], [10, 5, 11], [3, 9, 8]]) { rc(img, x, y, w, 2, LM[0]); hl(img, x + 1, y + 2, w - 3, LM[3]); hl(img, x, y, w - 4, LM[1]); }
  rc(img, 16, 8, 3, 2, ST[3]); hl(img, 16, 8, 3, ST[5]); rc(img, 3, 12, 4, 1, ST[1]); };

// ---- a row of old nails in the wall, rust running from each in dull brown streaks
const nailRow = (img) => {
  [[2, 4], [7, 7], [12, 3], [17, 6]].forEach(([x, L], k) => { nail(img, x, 1); vl(img, x, 3, L, WD[1]); vl(img, x + 1, 3, Math.max(2, L - 2), WD[2]); });
  hl(img, 0, 0, 21, ST[2]); };

// ---- torn remnants of old bills pasted over each other: ragged strips, a few text lines, a lifted corner
const bills = (img) => {
  const strip = (x, y, w, h, seed, tone) => { for (let i = 0; i < w; i++) { const hh = h - (hash(i >> 1, seed, 3) > 0.6 ? 2 : 0) - (hash(i, seed, 4) > 0.8 ? 1 : 0); for (let j = 0; j < hh; j++) img.px(x + i, y + j, tone); }
    hl(img, x, y, w, LM[3]); vl(img, x, y + 1, h - 3, LM[1]); };
  strip(3, 0, 14, 6, 1, LM[2]); strip(0, 6, 10, 9, 2, LM[1]); strip(9, 9, 11, 12, 3, LM[2]);
  hl(img, 5, 2, 9, BK[2]); hl(img, 5, 4, 6, BK[3]); hl(img, 2, 9, 5, BK[1]); hl(img, 2, 11, 6, BK[2]); hl(img, 11, 12, 7, BK[2]); hl(img, 11, 14, 5, BK[3]); hl(img, 11, 16, 7, BK[2]);
  rc(img, 16, 18, 4, 3, LM[0]); hl(img, 16, 18, 4, LM[3]); };

export const ITEMS_B = [
  D('ex_chalk_tally', 'A chalked tally of days on the wall: two fives and a three', 'wall', 24, 12, tally),
  D('ex_notice_scrap', 'A scrap of notice on a nail, lines of text, a torn foot and a curled corner', 'wall', 14, 20, notice, { anchor: [7, 20 + 22] }),
  D('ex_limewash_spall', 'Lime-wash spalled off, the barrack stone showing in its courses', 'wall', 36, 28, spall),
  D('ex_bird_lime', 'A small pale splash of bird lime with a drip', 'wall', 8, 14, birdLime, { anchor: [4, 14 + 24] }),
  D('ex_cobweb_corner', 'A cobweb in a top corner, spokes and sagging rings', 'wall', 24, 24, cobweb, { anchor: [12, 24 + 40] }),
  D('ex_cookhouse_soot', 'A plume of soot staining the wall above a cookhouse flue', 'wall', 30, 36, soot, { anchor: [15, 36 + 20] }),
  D('ex_chalk_bay_number', 'A chalked bay number 4 with a bay line under it', 'wall', 14, 18, bayNumber),
  D('ex_rain_streak_sill', 'Rain streaks running down the stone from a sill, lime bled between them', 'wall', 24, 34, streaks, { anchor: [12, 34 - 20] }),
  D('ex_shutter_stay_strap', 'A shutter hinge strap with an eye, nails and a stay hook', 'wall', 22, 12, stay, { anchor: [11, 12 + 10] }),
  D('ex_boot_kick_marks', 'Scuffs of kicked boots at the foot of a lime-washed wall', 'wall', 24, 14, kicks, { anchor: [12, 14 - 30] }),
  D('ex_rust_nail_row', 'A row of old nails with rust streaks below them', 'wall', 22, 12, nailRow, { anchor: [11, 12 + 20] }),
  D('ex_bill_remnants', 'Torn remnants of pasted bills, ragged strips with a lifted corner', 'wall', 20, 22, bills, { anchor: [10, 22 + 8] }),
];
