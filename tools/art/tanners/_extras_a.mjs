// TANNERS' STEPS EXTRAS (21): the LARGE builder's roster. Sizes in px. Everything SOAKED, SCRAPED, STRETCHED, DYED or STAINED.
// decals (_extras_a, flat stains, no outline; dyes dull, never on a walking row):
//   ex_dye_run_madder   18x46 wall   a lime-lipped weep-hole bleeding madder (carpetPool 1..3): a fan 5..7 wide splitting into three paler runs
//   ex_dye_run_woad     24x56 wall   a drain-pipe mouth in grey lime pointing weeping woad: a sheet that spreads and splits into runs
//   ex_splash_band      64x18 wall   madder, woad and weld blots 3..5 px at vat height, each with a short run straight down (foot 24)
//   ex_lime_bloom       40x24 wall   efflorescence along a damp mortar line: crystal groups, brightest at the top, faint streaks below
//   ex_liquor_tide      42x24 floor  where a tub of tan liquor stood against a wall: three level bands, each topped by a pale tide line
//   ex_scrape_marks     44x8  floor  a greasy smear on a flag, three long knife strokes curving across it, two scraps of flesh
//   ex_salt_patch       38x8  floor  a wet patch where salted hides lay, salt left in lumps and a heap at one end
//   ex_hair_gutter      46x8  floor  the lip of a stone gutter with matted clumps of scraped hair trailing strands, a thread of water
//   ex_boiler_soot      44x44 wall   a boiler-house air brick (iron grille) with its soot fanned up the wall, leaning, condensation runs
//   ex_watch_chalk      22x22 wall   the Lantern Watch's chalk mark: a crook with its lantern, a tally of five and a cross (curfew kept)
// trims (_extras_b, outlined):
//   ex_nosing_end       36x35 floor  the end of a stone flight: two treads (rise 16), nosings over the risers, worn hollows, rubble cheek
//   ex_door_frame_oak   62x84 floor  a doorway frame of black oak posts on chamfered pads under an oxblood-painted lintel; opening 42 x 72
//   ex_kerb_endcap      22x16 floor  a pit kerb's end cap: a bullnosed dressed block with an iron cramp, wet at its foot, lime crust
//   ex_loft_gable_board 89x37 wall   a drying loft's gable: two bargeboards to a finial and pendant, louvres (foot 104 over the floor)
//   ex_lead_gutter      84x32 wall   a lead gutter in iron brackets with a hopper head and a downpipe stub with a shoe (foot 92)
// columns (_extras_c, at floor, up to 126):
//   ex_terrace_pier     30x120       a rubble pier under a dressed cap, two weep-holes bleeding madder and woad, tide line, lime
//   ex_loft_post        22x126       a drying-loft oak post: jowled head, iron dog to the plate, brace mortise, peg holes, two pegs
//   ex_buttress_col     36x120       a stepped buttress: set-offs with sloped weatherings, long-and-short quoins, mixed rubble
//   ex_rail_standard    22x104       a cast-iron handrail standard: rail stub collar at 36, a small Watch lamp on top (flame ~94)
// lights (_extras_d):
//   ex_crook_lantern    54x66 wall   the Lantern Watch's tall iron crook on a wall plate, the great lantern from its tip; lowest edge 88, flame ~98
//   ex_boiler_cresset   26x76 floor  a boiler-house cresset: an iron cage of tan-cakes on a pole in a tripod over a drip pan (flame ~72)
import { D, lift, Shape, H, T, hl, vl, rc, box, kerb, rubble, pole, rope, ring, ST, LS, LM, BN, WD, BK, EA, I, DP, FC, GB, LE, BT, MD, MP, WO, PO, WE, GD, WT, MS, HR, CR, OL } from './_extras_kit.mjs';

// a dye stain on a wall face below its source: a wedge that spreads as it runs (w0 at the top to w1), every column a streak that
// stops at its own length, so the foot breaks into runs; the longest two end in a bead. tones: [edge, body, core]
function wedge(img, cx, y0, len, w0, w1, [e, b, c], seed) {
  const X0 = Math.floor(cx - w1 / 2) - 1, X1 = Math.ceil(cx + w1 / 2) + 1, cols = [];
  for (let x = X0; x <= X1; x++) { const u0 = (x + 0.5 - cx) / (w1 / 2); if (Math.abs(u0) > 1) continue;
    let L = len * (1 - 0.55 * Math.abs(u0) ** 1.4) * (0.62 + 0.38 * H(x, seed, 1)); if (H(x, seed, 6) > 0.8) L *= 0.55; cols.push([x, Math.round(L)]); }
  const top = cols.slice().sort((p, q) => q[1] - p[1]).slice(0, 2).map((p) => p[0]);
  for (const [x, L] of cols) { const dark = H(x >> 1, seed, 3) > 0.62;
    for (let j = 0; j < L; j++) { const t = j / len, hw = (w0 + (w1 - w0) * Math.sqrt(t)) / 2, u = Math.abs(x + 0.5 - cx) / hw; if (u > 1) continue;
      img.px(x, y0 + j, j >= L - 2 ? e : u > 0.78 ? e : (u < 0.34 || dark) && j < L * 0.62 ? c : b); }
    if (top.includes(x)) { img.px(x, y0 + L, b); img.px(x + 1, y0 + L, e); img.px(x, y0 + L + 1, e); } } }

// ---- 1. madder from a weep-hole: the throat under its lintel slab, its lip furred with lime; the dye fans out of it 5 to 7 wide, soaked
// darkest at the lip, then splits into three paler runs that wander down and end in beads (carpetPool 1..3: a dull dye, not blood)
const madder = (img) => {
  box(img, 4, 0, 11, 2, ST, 2, { hi: 1 }); rc(img, 6, 2, 7, 3, DP[0]); vl(img, 12, 2, 3, DP[1]);
  hl(img, 5, 5, 9, LM[1]); hl(img, 6, 5, 6, LM[2]); img.px(7, 5, LM[3]); img.px(5, 4, LM[1]); img.px(13, 4, LM[2]); img.px(13, 3, LM[1]);
  for (let j = 0; j < 8; j++) { const w = 5 + Math.round(j * 0.3), x0 = 9.5 - w / 2; for (let i = 0; i < w; i++) { const x = Math.round(x0) + i; img.px(x, 6 + j, i === w - 1 ? MP[3] : i === 0 ? MP[1] : j < 3 || i === 2 ? MP[1] : MP[2]); } }
  const runs = [[7, 14, 18, 3], [10, 14, 30, 5], [13, 14, 12, 7]];
  for (const [x0, y0, L, sd] of runs) { let ox = 0; for (let j = 0; j < L; j++) { if (j > 3 && H(j >> 2, sd, 7) > 0.8) ox += H(j, sd, 2) > 0.45 ? 1 : -1; const w = j < L * 0.55 ? 2 : 1, x = x0 + ox;
      if (w === 2) { img.px(x, y0 + j, MP[2]); img.px(x + 1, y0 + j, MP[3]); } else img.px(x, y0 + j, j > L - 4 ? MP[3] : MP[2]); }
    img.px(x0 + ox, y0 + L, MP[2]); img.px(x0 + ox + 1, y0 + L, MP[3]); img.px(x0 + ox, y0 + L + 1, MP[2]); } };

// ---- 2. woad from a stoneware pipe mouth
const woad = (img) => {
  for (let y = 0; y < 9; y++) for (let x = 6; x < 16; x++) { const d = Math.hypot((x + 0.5 - 11) / 4.6, (y + 0.5 - 4.5) / 4.2); if (d > 1) continue; const l = (x - 11) * 0.6 - (y - 4.5) * 0.8;
    img.px(x, y, d < 0.5 ? (d < 0.3 ? DP[0] : DP[1]) : d < 0.72 ? (l > 1.5 ? ST[4] : ST[3]) : T(LM, l > 2 ? 2 : l > -1.5 ? 1 : 0)); }
  wedge(img, 11, 8, 46, 4, 15, [PO[2], PO[3], WO[1]], 5);
  hl(img, 10, 7, 3, WO[1]); img.px(11, 6, WO[1]); };

// ---- 3. a band of dye splashes at vat height: blots 3 to 5 px (madder, woad, weld), each with a short run straight down, a few specks by them
const splash = (img) => {
  const blot = (x, y, R, b, w, h, run, s) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const corner = (i === 0 || i === w - 1) && (j === 0 || j === h - 1); if (corner && H(i, j, s) > 0.35) continue;
      img.px(x + i, y + j, T(R, b + (i === w - 1 && j < h - 1 ? 1 : j === h - 1 ? -1 : 0))); }
    const rx = x + 1 + Math.floor(H(s, 2, 3) * (w - 2)); for (let j = 0; j < run; j++) img.px(rx, y + h + j, T(R, j === run - 1 ? b : b - 1)); img.px(rx + 1, y + h + run - 1, T(R, b - 1));
    if (H(s, 5, 4) > 0.4) { const sx = x + w + 1 + Math.floor(H(s, 6, 4) * 2), sy = y - 1 - Math.floor(H(s, 7, 4) * 2); img.px(sx, sy, T(R, b)); img.px(sx + 1, sy, T(R, b - 1)); } };
  blot(2, 6, MP, 2, 5, 4, 5, 1); blot(12, 9, PO, 3, 3, 3, 3, 2); blot(19, 4, WE, 2, 4, 4, 4, 3); blot(28, 8, MP, 2, 4, 3, 3, 4);
  blot(36, 5, WO, 1, 5, 4, 5, 5); blot(45, 9, WE, 2, 3, 3, 2, 6); blot(52, 6, MP, 2, 4, 4, 4, 7); blot(59, 9, PO, 3, 3, 3, 3, 8); };

// ---- 4. lime bloom: a thin crust along a damp mortar line, crystals grouped on it (brightest where it dried first, at the top),
// the wet below it washed down in a few faint streaks
const bloom = (img) => {
  for (let x = 0; x < 40; x++) { const u = (x + 0.5 - 18) / 20, edge = 1 - u * u * (u > 0 ? 1.3 : 1); if (edge <= 0.08) continue;
    const top = 7 - Math.round(edge * 2.5 + (H(x >> 1, 1, 5) - 0.5) * 2 + Math.sin(x * 0.4) * 0.8), bot = 8 + Math.round(edge * 2 + H(x >> 2, 2, 5) * 1.5);
    for (let y = top; y <= bot; y++) { const n = H(x >> 1, y >> 1, 9), r = (y - top) / Math.max(1, bot - top); if (n < 0.2 + r * 0.3 + (1 - edge) * 0.3) continue;
      img.px(x, y, y <= top + 1 && n > 0.6 && edge > 0.5 ? LM[3] : r > 0.65 ? LM[1] : LM[2]); }
    for (let y = top - 2; y < top; y++) if (H(x >> 1, y >> 1, 11) > 0.7 && edge > 0.5) img.px(x, y, LM[1]);
    if (H(x >> 1, 4, 12) > 0.78 && edge > 0.35 && x % 2 === 0) { const L = 3 + Math.floor(H(x >> 1, 5, 13) * 9 * edge); for (let j = 1; j <= L; j++) img.px(x, bot + j, j > L - 3 ? LM[0] : j > 2 ? LM[0] : LM[1]); } } };

// ---- 5. a tan-liquor stain on a wall foot where a tub stood: three level bands, darkest at the floor, each older level fainter and a little
// narrower, every band topped by a pale broken tide line with a dark line under it; the band ends ragged where the stone wicked it
const tideStain = (img) => {
  const bands = [[16, 24, 0, EA[1]], [10, 16, 3, EA[2]], [5, 10, 6, WD[1]]];
  bands.forEach(([y0, y1, ins, c], k) => { for (let y = y0; y < y1; y++) { const l = ins + Math.round(H(k, y >> 1, 3) * 2), r = 42 - ins - Math.round(H(k + 5, y >> 1, 3) * 2); for (let x = l; x < r; x++) img.px(x, y, c); }
    const l = ins + 1, r = 41 - ins; for (let x = l; x < r; x++) { if (H(x >> 2, k, 7) < 0.18) continue; img.px(x, y0, k === 2 ? LM[0] : LM[1]); img.px(x, y0 + 1, EA[1]); } }); };

// ---- 6. scrape marks on a flag: a greasy smear, three long fleshing-knife strokes curving across it (a pale lip over a dark groove), two
// scraps of flesh pushed off the end of a stroke
const scrapes = (img) => {
  for (let x = 0; x < 44; x++) { const u = (x + 0.5 - 22) / 22, h = Math.round(Math.sqrt(Math.max(0, 1 - u * u)) * 6 + (H(x >> 2, 2, 5) - 0.5) * 2); for (let j = 0; j < h; j++) img.px(x, 7 - j, j === h - 1 ? BT[1] : j === 0 ? EA[1] : EA[2]); }
  for (const [x0, y0, l, bow] of [[5, 4, 15, 1.5], [14, 6, 16, 1], [23, 3, 13, 1.2]]) for (let i = 0; i < l; i++) { const y = y0 + Math.round(Math.sin(Math.PI * i / l) * -bow); img.px(x0 + i, y, i === 0 || i === l - 1 ? LM[0] : LM[1]); img.px(x0 + i, y + 1, EA[1]); }
  for (const [x, y] of [[20, 2], [37, 3]]) { rc(img, x, y, 3, 2, FC[1]); img.px(x + 1, y, FC[3]); img.px(x + 2, y, FC[2]); } };

// ---- 7. a wet patch where salted hides lay, the salt left in lumps and a heap at one end
const salt = (img) => {
  for (let x = 0; x < 38; x++) { const u = (x + 0.5 - 19) / 19, h = Math.round(Math.sqrt(Math.max(0, 1 - u * u)) * 4 + (H(x >> 2, 3, 2) - 0.5)); for (let j = 0; j < h; j++) img.px(x, 7 - j, j === h - 1 ? WT[2] : WT[1]); }
  for (const [x, y, w] of [[4, 6, 3], [9, 5, 2], [13, 6, 4], [19, 5, 3], [23, 6, 2], [34, 6, 2]]) { hl(img, x, y + 1, w, LM[1]); hl(img, x + (w > 2 ? 1 : 0), y, w - (w > 2 ? 1 : 0), LM[2]); }
  for (let i = 0; i < 8; i++) { const h = Math.round(4 * Math.sin(Math.PI * (i + 0.5) / 8)); for (let j = 0; j < h; j++) img.px(26 + i, 6 - j, j === h - 1 ? (i > 3 ? LM[3] : LM[2]) : i > 4 ? LM[2] : LM[1]); } };

// ---- 8. hair caught in a gutter lip: matted clumps trailing strands downstream, a thread of water
const hairGutter = (img) => {
  box(img, 0, 5, 46, 3, ST, 2, { hi: 2 }); for (const x of [15, 31]) vl(img, x, 6, 2, ST[1]);
  for (let x = 2; x < 44; x++) if (H(x >> 2, 5, 4) > 0.55) img.px(x, 5, WT[3]);
  const clump = (x, w, R, b, s) => { for (let i = 0; i < w; i++) { const h = Math.round(1 + 1.6 * Math.sin(Math.PI * (i + 0.5) / w)); for (let j = 0; j < h; j++) img.px(x + i, 4 - j, T(R, b + (j === h - 1 ? 1 : 0) + ((i + s) % 3 === 0 ? -1 : 0))); }
    for (const [dy, L] of [[0, 4 + (s % 3)], [-1, 2 + (s % 2)]]) for (let k = 0; k < L; k++) if (k !== L - 2) img.px(x + w + k, 4 + dy + (k > 2 ? 1 : 0), T(R, b - (k > 1 ? 1 : 0))); };
  clump(3, 7, HR, 1, 1); clump(17, 5, BT, 2, 2); clump(26, 7, HR, 2, 3); clump(38, 4, GB, 1, 4); };

// ---- 9. a boiler-house air brick (a cast iron grille set flush in the wall) with the soot it breathes out fanned up the stone above it,
// leaning with the draught; condensation has run back down through the soot in pale lines
const soot = (img) => {
  for (let y = 0; y < 34; y++) { const t = 1 - y / 33, c = 15 + t * 10, hw = 5 + t * 12 + Math.sin(t * 6) * 1.2;
    for (let x = Math.floor(c - hw) - 2; x < Math.ceil(c + hw) + 2; x++) { const u = Math.abs(x + 0.5 - c) / hw, n = H(x >> 1, y >> 1, 7), d = u * 0.9 + t * 0.42 + (n - 0.5) * 0.3;
      if (d > 0.98) continue; if (t > 0.55 && H(x >> 1, y >> 1, 3) > 1.45 - t) continue; img.px(x, y, d < 0.42 ? BK[0] : d < 0.7 ? DP[0] : DP[1]); } }
  for (const [x, y0, l] of [[14, 12, 16], [21, 4, 20], [26, 8, 14]]) for (let j = 0; j < l; j++) { const xx = x + Math.round(j * 0.12); if (img.a(xx, y0 + j)) img.px(xx, y0 + j, j > l - 3 ? DP[1] : DP[2]); }
  box(img, 9, 33, 13, 8, I, 1, { hi: 1 }); for (let k = 0; k < 4; k++) { vl(img, 11 + k * 3, 35, 4, OL); vl(img, 12 + k * 3, 35, 4, I[2]); } hl(img, 10, 34, 11, I[3]); hl(img, 9, 41, 13, ST[1]); };

// ---- 10. the Lantern Watch's chalk mark: a crook with its lantern, a tally of five, a cross for curfew kept; the chalk skips on the stone
const chalk = (img) => {
  const c = LM[3], f = LM[2], P = (x, y, k = c) => { if (H(x, y, 21) > 0.9) return; img.px(x, y, k); };
  for (let y = 3; y < 18; y++) P(4, y); for (let x = 5; x < 8; x++) P(x, 2); P(8, 3); P(8, 4, f);           // the crook
  for (let x = 7; x < 10; x++) P(x, 5); for (let y = 6; y < 11; y++) { P(6, y); P(10, y); } for (let x = 7; x < 10; x++) P(x, 11); P(8, 7, f); P(8, 8, f); P(8, 9, f);
  for (const x of [13, 15, 17, 19]) for (let y = 4; y < 11; y++) P(x, y, x === 19 ? f : c); for (let i = 0; i < 9; i++) P(12 + i, 10 - Math.round(i * 0.7));
  for (let i = 0; i < 6; i++) { P(13 + i, 14 + i); P(18 - i, 14 + i, i % 2 ? f : c); } };

export const ITEMS = [
  D('ex_dye_run_madder', 'Madder bleeding from a lime-lipped weep-hole under its lintel slab: a dull purple-red fan 5 to 7 wide splitting into three paler runs that end in beads', 'wall', 18, 46, madder),
  D('ex_dye_run_woad', 'Woad weeping from a drain-pipe mouth set in grey lime pointing: a dull blue sheet that spreads and splits into runs', 'wall', 24, 56, woad),
  lift(D('ex_splash_band', 'A band of dye splashes at vat height: madder, woad and weld blots 3 to 5 px, each with a short run straight down (its foot 24 over the floor)', 'wall', 64, 18, splash), 24),
  D('ex_lime_bloom', 'Lime bloom on a wet wall: crystals in small groups, densest at the heart, washed down in two streaks', 'wall', 40, 24, bloom),
  D('ex_liquor_tide', 'A tan-liquor stain on a wall foot where a tub stood: three level bands, darkest at the floor, each topped by a pale broken tide line', 'floor', 42, 24, tideStain),
  D('ex_scrape_marks', 'A greasy smear on a flag with pale fleshing-knife scrapes across it and two scraps of flesh', 'floor', 44, 8, scrapes),
  D('ex_salt_patch', 'A wet patch where salted hides lay, crusted with salt in clusters', 'floor', 38, 8, salt),
  D('ex_hair_gutter', 'The lip of a stone gutter with clumps of scraped hair (black, brown, grey) caught in it and a thread of water', 'floor', 46, 8, hairGutter),
  D('ex_boiler_soot', 'A boiler-house air brick, a cast iron grille flush in the wall, with its soot fanned up the stone above it and leaning with the draught; condensation runs pale through the soot', 'wall', 44, 44, soot),
  D('ex_watch_chalk', 'The Lantern Watch\'s chalk mark on a wall: a crook with its lantern, a tally of five, a cross for curfew kept', 'wall', 22, 22, chalk),
];
