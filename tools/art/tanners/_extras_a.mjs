// TANNERS' STEPS EXTRAS (21): the LARGE builder's roster. Sizes in px. Everything SOAKED, SCRAPED, STRETCHED, DYED or STAINED.
// decals (_extras_a, flat stains, no outline; dyes dull, never on a walking row):
//   ex_dye_run_madder   16x46 wall   a weep-hole under its lintel slab bleeding madder: a soaked tongue, three trails, beads, an alum edge
//   ex_dye_run_woad     22x56 wall   a stoneware pipe mouth in the wall weeping woad: a sheet that splits into a curtain of drips
//   ex_splash_band      64x18 wall   splashes of madder, woad and weld flung at vat height, each a blot with a short run (foot 24 over the floor)
//   ex_lime_bloom       30x26 wall   efflorescence: lime crystals in 2..3 px groups, densest at the heart, washed down in two streaks
//   ex_liquor_tide      40x22 floor  where a tub of tan liquor stood against a wall: a dark stain rising from the floor with three level tide lines
//   ex_scrape_marks     44x6  floor  a greasy smear on a flag with pale knife scrapes across it and two scraps of flesh
//   ex_salt_patch       38x6  floor  a wet patch where salted hides lay, crusted with salt in clusters
//   ex_hair_gutter      46x8  floor  the lip of a stone gutter with clumps of scraped hair caught in it and a thread of water
//   ex_boiler_soot      44x34 wall   soot fanned up a wall from a boiler door's head, the steam's condensation running pale through it
//   ex_watch_chalk      22x22 wall   the Lantern Watch's chalk mark: a crook with its lantern, a tally of five and a cross (curfew kept)
// trims (_extras_b, outlined):
//   ex_nosing_end       34x34 floor  the end of a stone flight: two treads (rise 16) with rounded, worn nosings, a cheek stone
//   ex_door_frame_oak   60x84 floor  a doorway frame of black oak posts on stone pads under an oxblood-painted lintel; opening 42 x 72
//   ex_kerb_endcap      22x16 floor  a pit kerb's end cap: a bullnosed dressed block with an iron cramp, lime crust and a tide stain
//   ex_loft_gable_board 88x36 wall   a drying loft's gable: two bargeboards to a finial, louvred boards in the triangle
//   ex_lead_gutter      84x30 wall   a lead gutter on iron brackets with a hopper head and a downpipe stub, a dark drip stain
// columns (_extras_c, at floor, up to 126):
//   ex_terrace_pier     30x120       a rubble pier under a dressed cap, two weep-holes bleeding madder and woad
//   ex_loft_post        22x126       an oak post of a drying loft with a jowled head, brace mortises and a row of peg holes, pegs in two
//   ex_buttress_col     36x120       a stepped buttress: three set-offs with sloped weatherings, dressed quoins, mixed rubble
//   ex_rail_standard    22x104       a cast-iron handrail standard: socketed rail stub at 36, fluted shaft, a small lamp on top (flames)
// lights (_extras_d):
//   ex_crook_lantern    34x46 wall   the Lantern Watch's crook lantern on a wall plate, flame 80 over the floor (flames)
//   ex_boiler_cresset   28x76 floor  a boiler-house cresset: an iron basket of tan-cakes on a pole in a tripod foot over a drip pan (flames 70)
import { D, lift, Shape, H, T, hl, vl, rc, box, kerb, rubble, pole, rope, ring, ST, LS, LM, BN, WD, BK, EA, I, DP, FC, GB, LE, BT, MD, MP, WO, PO, WE, GD, WT, MS, HR, CR, OL } from './_extras_kit.mjs';

// a trail of dye: from (x, y) down `len`, w wide, wandering; edge tone e, core tone c; a bead at its foot
function trail(img, x, y, len, w, e, c, seed) { let ox = 0; for (let j = 0; j < len; j++) { if (j > 2 && H(j >> 1, seed, 7) > 0.84) ox += H(j, seed, 2) > 0.5 ? 1 : -1; const ww = j > len - 4 ? 1 : w;
    for (let i = 0; i < ww; i++) img.px(x + ox + i, y + j, ww > 1 && i === 0 ? e : c); }
  img.px(x + ox, y + len, c); img.px(x + ox + 1, y + len, e); img.px(x + ox, y + len + 1, e); }

// ---- 1. madder from a weep-hole
const madder = (img) => {
  box(img, 4, 0, 9, 2, ST, 2, { hi: 1 }); rc(img, 5, 2, 7, 4, DP[0]); hl(img, 5, 2, 7, OL); vl(img, 11, 3, 3, DP[1]); hl(img, 5, 6, 7, ST[1]);
  for (let j = 0; j < 9; j++) { const hw = 4.5 - j * 0.38; for (let x = Math.round(8.5 - hw); x < Math.round(8.5 + hw); x++) img.px(x, 7 + j, Math.abs(x + 0.5 - 8.5) > hw - 1 ? MP[1] : j < 3 ? MD[1] : MP[2]); }
  trail(img, 7, 15, 29, 2, MP[1], MD[1], 3); trail(img, 4, 12, 14, 1, MP[1], MP[1], 5); trail(img, 11, 13, 20, 1, MP[1], MP[2], 7);
  for (const [x, y] of [[2, 8], [3, 8], [14, 9], [14, 10], [13, 11]]) img.px(x, y, LM[2]); };

// ---- 2. woad from a stoneware pipe mouth
const woad = (img) => {
  for (let y = 0; y < 10; y++) for (let x = 5; x < 17; x++) { const d = Math.hypot((x + 0.5 - 11) / 6, (y + 0.5 - 5) / 5); if (d > 1) continue; const l = (x - 11) * 0.6 - (y - 5) * 0.8;
    img.px(x, y, d < 0.55 ? (d < 0.3 ? OL : DP[0]) : T(CR, 1 + (l > 2 ? 2 : l > -1 ? 1 : 0))); }
  for (let j = 0; j < 8; j++) { const hw = 4 - j * 0.3; for (let x = Math.round(11 - hw); x < Math.round(11 + hw); x++) img.px(x, 9 + j, Math.abs(x + 0.5 - 11) > hw - 1 ? PO[2] : j < 2 ? WO[1] : PO[3]); }
  trail(img, 10, 16, 37, 2, PO[2], WO[1], 4); trail(img, 7, 15, 22, 1, PO[2], PO[3], 6); trail(img, 13, 15, 30, 1, PO[2], PO[3], 8); trail(img, 15, 13, 12, 1, PO[2], PO[2], 9);
  img.px(11, 9, WO[2]); img.px(12, 9, WO[2]); };

// ---- 3. a band of dye splashes at vat height
const splash = (img) => {
  const blot = (x, y, R, b, s) => { const r = 1.6 + H(s, 1, 3) * 1.6; for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i / (r * 1.25), j / r); if (d > 1 + (H(i + 9, j + s, 4) - 0.5) * 0.4) continue; img.px(x + i, y + j, T(R, b + (d > 0.7 ? -1 : 0))); }
    if (H(s, 2, 3) > 0.35) trail(img, x, y + 2, 3 + Math.floor(H(s, 3, 3) * 7), 1, T(R, b - 1), T(R, b - 1), s); };
  [[6, 6, MP, 2], [14, 4, PO, 3], [21, 8, WE, 2], [29, 5, MP, 2], [36, 9, PO, 2], [44, 4, WE, 3], [51, 7, MP, 1], [58, 5, PO, 3]].forEach(([x, y, R, b], k) => blot(x, y, R, b, k * 5 + 1));
  for (const [x, y, R] of [[10, 2, MP], [25, 2, PO], [40, 3, MP], [33, 1, WE], [55, 2, WE], [18, 11, PO]]) { img.px(x, y, T(R, 2)); img.px(x + 1, y, T(R, 1)); } };

// ---- 4. lime bloom
const bloom = (img) => {
  for (let y = 0; y < 18; y++) for (let x = 0; x < 30; x++) { const u = (x + 0.5 - 15) / 14, v = (y + 0.5 - 9) / 8, r = Math.hypot(u, v); if (r > 1) continue; const g = H(x >> 1, y >> 1, 5), g2 = H((x + 1) >> 1, y, 9);
    if (g > 0.86 - r * 0.62 || (r > 0.55 && g2 > 0.72)) continue; img.px(x, y, r < 0.35 && g < 0.4 ? LM[3] : r < 0.7 ? LM[2] : LM[1]); }
  for (const [x, l] of [[10, 7], [19, 6]]) for (let j = 0; j < l; j++) { img.px(x + (j > 3 ? 1 : 0), 16 + j, j > l - 3 ? LM[1] : LM[2]); } };

// ---- 5. a tan-liquor tide stain where a tub stood against the wall
const tideStain = (img) => {
  for (let x = 0; x < 40; x++) { const top = 4 + Math.round(2 * Math.sin(x * 0.35) + H(x >> 2, 1, 3) * 2); for (let y = top; y < 22; y++) img.px(x, y, y < top + 1 ? WD[1] : (x < 3 || x > 36) ? EA[2] : y > 18 ? EA[1] : EA[2]); }
  for (const [y, w0] of [[8, 2], [12, 1], [16, 3]]) for (let x = w0; x < 40 - w0; x++) { if (H(x >> 2, y, 4) < 0.15) continue; img.px(x, y, H(x >> 1, y, 2) > 0.5 ? BN[1] : LM[1]); img.px(x, y + 1, EA[1]); }
  for (const [x, y] of [[7, 3], [22, 2], [31, 3]]) { img.px(x, y, WD[1]); img.px(x, y + 1, WD[1]); } };

// ---- 6. scrape marks on a flag
const scrapes = (img) => {
  for (let x = 0; x < 44; x++) { const h = x < 3 || x > 40 ? 2 : 4 + (H(x >> 3, 2, 5) > 0.6 ? 1 : 0); for (let j = 0; j < h; j++) img.px(x, 5 - j, j === h - 1 ? BT[1] : EA[2]); }
  for (const [x, y, l] of [[4, 2, 6], [9, 3, 7], [17, 1, 5], [21, 3, 8], [31, 2, 6], [35, 4, 5]]) for (let i = 0; i < l; i++) { img.px(x + i, y + (i >> 2), LM[2]); if (i > 0 && i < l - 1) img.px(x + i, y + (i >> 2) + 1, EA[1]); }
  for (const [x, y] of [[14, 3], [27, 2]]) { rc(img, x, y, 3, 2, MP[1]); img.px(x + 2, y, FC[3]); } };

// ---- 7. a wet salt patch
const salt = (img) => {
  for (let x = 0; x < 38; x++) { const h = Math.round(2 + 3 * Math.sin(Math.PI * (x + 0.5) / 38) + (H(x >> 2, 3, 2) - 0.5)); for (let j = 0; j < h; j++) img.px(x, 5 - j, j === h - 1 ? WT[2] : WT[1]); }
  for (const [x, y, w] of [[3, 4, 3], [8, 2, 2], [12, 3, 4], [18, 1, 3], [24, 2, 4], [30, 3, 3], [21, 4, 2], [34, 4, 2]]) { hl(img, x, y, w, LM[3]); hl(img, x, y + 1, w - 1, LM[2]); if (w > 2) img.px(x + 1, y - 1, LM[4]); } };

// ---- 8. hair caught in a gutter lip
const hairGutter = (img) => {
  box(img, 0, 5, 46, 3, ST, 2, { hi: 2 }); for (const x of [15, 31]) vl(img, x, 6, 2, ST[1]); hl(img, 0, 4, 46, 0);
  for (let x = 2; x < 44; x++) if (H(x >> 2, 5, 4) > 0.55) img.px(x, 5, WT[3]);
  const clump = (x, w, R, b) => { for (let i = 0; i < w; i++) { const h = Math.round(1 + 3 * Math.sin(Math.PI * (i + 0.5) / w)); for (let j = 0; j < h; j++) img.px(x + i, 5 - j, T(R, b + (j === h - 1 ? 1 : 0) + ((i + j) % 3 === 0 ? -1 : 0))); } img.px(x + w, 4, T(R, b)); img.px(x - 1, 5, T(R, b)); };
  clump(4, 7, HR, 1); clump(16, 5, BT, 2); clump(24, 8, HR, 2); clump(37, 5, GB, 1); };

// ---- 9. soot fanned up from a boiler door, condensation running pale through it
const soot = (img) => {
  for (let y = 0; y < 34; y++) { const t = 1 - y / 33, hw = 9 + t * 13; for (let x = Math.round(22 - hw); x < Math.round(22 + hw); x++) { const u = Math.abs(x + 0.5 - 22) / hw, n = H(x >> 1, y >> 1, 7), d = u + (1 - t) * 0.25 + (n - 0.5) * 0.3;
      if (d > 0.95) continue; if (y < 12 && H(x >> 2, y >> 2, 3) > 0.55 + t) continue; img.px(x, y, d < 0.45 ? BK[0] : d < 0.75 ? DP[0] : DP[1]); } }
  for (const [x, y0, l] of [[12, 6, 20], [25, 3, 26], [31, 10, 16]]) for (let j = 0; j < l; j++) { const xx = x + (j > l / 2 ? 1 : 0); if (img.a(xx, y0 + j)) img.px(xx, y0 + j, j % 5 === 4 ? BK[2] : BK[3]); }
  hl(img, 11, 33, 23, BK[1]); };

// ---- 10. the Lantern Watch's chalk mark
const chalk = (img) => {
  const c = LM[3], f = LM[2];
  vl(img, 4, 3, 14, c); hl(img, 5, 2, 3, c); img.px(8, 3, c); img.px(8, 4, f);                         // the crook
  rc(img, 7, 6, 3, 1, c); vl(img, 6, 7, 4, c); vl(img, 10, 7, 4, c); hl(img, 7, 11, 3, c); img.px(8, 8, f); img.px(8, 9, f);   // its lantern
  for (const x of [13, 15, 17, 19]) vl(img, x, 4, 7, x === 19 ? f : c); for (let i = 0; i < 9; i++) img.px(12 + i, 10 - Math.round(i * 0.7), c);   // a tally of five
  for (let i = 0; i < 6; i++) { img.px(13 + i, 14 + i, c); img.px(18 - i, 14 + i, i % 2 ? f : c); } };

export const ITEMS = [
  D('ex_dye_run_madder', 'Madder bleeding from a weep-hole under its lintel slab: a soaked tongue, three trails ending in beads, a pale alum edge', 'wall', 16, 46, madder),
  D('ex_dye_run_woad', 'Woad weeping from a stoneware pipe mouth in the wall: a dark sheet that splits into a curtain of drips', 'wall', 22, 56, woad),
  lift(D('ex_splash_band', 'A band of madder, woad and weld splashes flung at vat height, each a blot with a short run (its foot 24 over the floor)', 'wall', 64, 18, splash), 24),
  D('ex_lime_bloom', 'Lime bloom on a wet wall: crystals in small groups, densest at the heart, washed down in two streaks', 'wall', 30, 26, bloom),
  D('ex_liquor_tide', 'A tan-liquor stain on a wall foot where a tub stood: dark, ragged at the top, three level tide lines dried pale', 'floor', 40, 22, tideStain),
  D('ex_scrape_marks', 'A greasy smear on a flag with pale fleshing-knife scrapes across it and two scraps of flesh', 'floor', 44, 6, scrapes),
  D('ex_salt_patch', 'A wet patch where salted hides lay, crusted with salt in clusters', 'floor', 38, 6, salt),
  D('ex_hair_gutter', 'The lip of a stone gutter with clumps of scraped hair (black, brown, grey) caught in it and a thread of water', 'floor', 46, 8, hairGutter),
  D('ex_boiler_soot', 'Soot fanned up a wall from a boiler door\'s head (its lower edge sits on the door head), pale condensation runs through it', 'wall', 44, 34, soot),
  D('ex_watch_chalk', 'The Lantern Watch\'s chalk mark on a wall: a crook with its lantern, a tally of five, a cross for curfew kept', 'wall', 22, 22, chalk),
];
