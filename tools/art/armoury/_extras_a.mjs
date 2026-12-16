// ARMOURY EXTRAS ROSTER (22, the top-up of December 2026). Sizes are the painted pictures in px (the baker crops). The garrison's
// hall and forge, in its own voice: riveted steel, oak, banner red and gold, forge fire; soot, rust, quench scale and chalk.
// Decals (10, _extras_a; no outline, low in value and saturation, never pickup-like on a walking line):
//   ex_forge_scorch      wall  38x38  scorch on the ashlar where a crucible of slag burst: a burnt heart, tapering rays, beads of slag, pale spalls
//   ex_quench_stains     wall  44x26  splash over a slack tub: the soaked wall, a ragged tide of white quench scale atop it, an oil film, flung spots
//   ex_spark_fan         floor 44x7   grinding sparks fanned over the flags from a grindstone: burnt streaks with rust pips, a heap of swarf
//   ex_rust_bloom        wall  20x42  rust bled under a hung blade: the nail stub, a crusted wedge, separate runs down to dark beads
//   ex_soot_licks        wall  46x40  soot over a hearth mouth: a black band at the lintel, five rounded tongues licking up, leaning with the draught
//   ex_whetstone_grit    floor 32x7   half a broken slate hone, its grey mud lying level, a heap of spilled grinding sand
//   ex_sledge_drag       floor 48x7   two polished runner scores of a stone-sledge hauled to the forge, with boot-heel scuffs between
//   ex_cracked_flag      floor 44x8   a hearth flag cracked by heat, the right half sunk, its seam burnt black and a chip out of the arris
//   ex_lamp_oil_stain    floor 36x8   spilled lamp oil: a dark pool lying level with a cold gloss streak, soaked down two floor joints
//   ex_chalk_pattern     wall  44x34  the armourer's chalk: a breastplate pattern with its ridge line, a measuring rule, numerals, a tally, pauldron lames
// Trims (6, _extras_b; selective stone-black outline):
//   ex_iron_door_frame   floor 64x85  riveted plate jambs and a riveted lintel round a 42 x 72 opening (no leaf), kick shoes, a worn hand-plate
//   ex_oak_lintel        wall  72x16  an oak lintel, grain along it, with two iron band-straps bolted through and wall dogs at the ends
//   ex_iron_skirting     floor 72x14  an oak skirting with a beaded top, shod with a riveted iron kick-plate, dented and scraped bright
//   ex_plate_end_cap     wall  22x20  the riveted iron shoe that caps the end of an oak ledge beam, its nose rounded, a lifting eye
//   ex_oak_corbel        wall  28x32  a three-stepped oak corbel with ogee-cut ends, an iron strap and forelock bolt, on a stone pad
//   ex_boss_newel        floor 22x47  an oak newel post, chamfered with stops, a rail mortise, capped by a steel shield boss on a riveted ring
// Columns and piers (4, _extras_c; floor to vault, at 'floor'):
//   ex_spear_collar_post floor 42x130 an iron-banded oak post with a head-tree, a slotted iron collar and foot ring holding four polearms upright
//   ex_bell_column       floor 32x128 a built-up column of riveted iron plates, bolted flanges, a cast bronze forge-bell boss, a stone plinth
//   ex_shield_pier       floor 36x128 an ashlar pier in 8 px courses under a carved frieze of three heater shields with traces of red and gold
//   ex_armour_peg_post   floor 46x124 an adzed timber post in an iron shoe, crowned with a peg block hung with a sallet, a coif and gauntlets
// Lights (2, _extras_c; { img, flames }; flames are the game's own, the flame 70..90 over the floor at the default 48 px mount):
//   ex_forge_torch       wall  24x36  a forged bracket: scrolled back strap, twisted arm, ring and stirrup holding a wrapped pitch torch (flame 82)
//   ex_crane_cresset     wall  44x42  a wall crane (pintle, jib, brace, scroll) with a chained iron cresset of pitch-rope fuel (flame 78)
import { D, Img, E, ST, DP, IR, WD, HL, EA, BK, BR, FS, LS, LM, RU, DT, AS, RA, hash, idx, hl, vl, rc, lineC, blob } from './_extras_kit.mjs';

// ---- forge scorch: where a crucible of slag burst against the ashlar by the forge: a burnt heart, scorch thrown out in tapering rays
// (longer downward, where the melt ran), beads of cooled slag stuck in it, and pale spalls where flakes popped off the hot face
const forgeScorch = (img) => {
  const W = 38, H = 38, cx = 18.5, cy0 = 16.5, rays = [[-1.75, 13], [-1.2, 10], [-0.6, 14], [-0.1, 9], [0.45, 15], [0.95, 17], [1.4, 19], [1.8, 16], [2.3, 18], [2.75, 12], [3.2, 13], [3.7, 10]];
  for (const [a, L] of rays) { const ux = Math.cos(a), uy = Math.sin(a);
    for (let s2 = 3; s2 < L; s2 += 0.5) { const w = 1.6 * (1 - s2 / L) + 0.4, x0 = cx + ux * s2, y0 = cy0 + uy * s2, t = s2 / L; if (t > 0.6 && Math.floor(s2) % 3 === 2) continue;
      for (let o = -w; o <= w; o += 0.5) { const x = Math.floor(x0 - uy * o), y = Math.floor(y0 + ux * o); if (img.in(x, y) && !img.a(x, y)) img.px(x, y, t < 0.35 ? BK[1] : t < 0.7 ? HL[1] : HL[2]); } } }
  blob(img, cx, cy0, 6, 5.5, 7, (x, y, d) => img.px(x, y, d < 0.55 ? DP[0] : d < 0.85 ? BK[1] : HL[1]), { rag: 0.3, lobes: 3 });
  for (const [x, y] of [[13, 22], [25, 12], [21, 26], [9, 13], [28, 21]]) { rc(img, x, y, 2, 2, IR[2]); img.px(x + 1, y, IR[4]); img.px(x, y + 1, IR[1]); }   // slag beads, cooled glassy dark
  const pit = (x, y, w, h) => { rc(img, x, y, w, h, ST[5]); hl(img, x, y, w, ST[2]); vl(img, x + w - 1, y, h, ST[2]); hl(img, x, y + h - 1, w - 1, ST[6]); };
  pit(24, 19, 3, 3);
  return img; };

// ---- quench stains: behind a slack tub the splash leaves a ragged tide of white quench scale (highest where the blades go in), a wet
// band under it with runs to beads, an oil film riding the tide, and flung spots of water and oil above
const quenchStains = (img) => {
  const W = 44, H = 26, tide = (x) => { const lobe = [2, 3, 2, 3, 2][Math.floor((x + 2) / 9) % 5]; return 9 - Math.round(lobe * Math.sin(((x + 2) % 9) * Math.PI / 9) ** 2); };   // rounded where each splash struck
  const depth = (x) => { const e = Math.min(x - 1, W - 2 - x); return Math.round((6 + 5 * hash(x >> 2, 2, 3)) * Math.min(1, (e + 1) / 7)); };
  for (let x = 1; x < W - 1; x++) { const t = tide(x), dd = depth(x);                                                                    // the wet band under the tide, darkest high
    for (let y = t + 1; y <= t + dd; y++) { if (y > t + dd - 2 && hash(x >> 1, y >> 1, 9) > 0.5) continue; img.px(x, y, y < t + 3 ? DP[1] : DP[2]); } }
  for (const [x, len] of [[7, 5], [11, 9], [16, 4], [21, 7], [25, 11], [30, 6], [35, 8]]) { const y0 = tide(x) + depth(x); for (let j = 0; j < len && y0 + j < H; j++) img.px(x, y0 + j, j >= len - 1 ? DP[1] : DP[2]); }   // runs from it
  for (let x = 1; x < W - 1; x++) { if (hash(x >> 1, 7, 5) < 0.12) continue; const y = tide(x); img.px(x, y, LM[1]); if (Math.abs(x - 20) < 9 && (x >> 1) % 3) img.px(x, y - 1, LM[2]); }   // the tide of quench scale
  for (let x = 5; x < W - 5; x++) if (hash(x >> 2, 9, 1) > 0.5) img.px(x, tide(x) + 1, BR[1]);                                               // the oil film riding on it
  const spot = (x, y, w, c, hi) => { hl(img, x, y, w, c); hl(img, x, y + 1, w - 1, c); if (hi) img.px(x + w - 1, y, hi); };
  spot(9, 3, 2, DP[2]); spot(14, 1, 3, BR[1], BR[3]); spot(20, 0, 2, DP[2]); spot(26, 2, 3, DP[2]); spot(31, 4, 2, BR[1], BR[3]); spot(36, 7, 2, DP[2]); spot(5, 9, 2, DP[2]);
  return img; };

// ---- spark fan: a heap of swarf (steel dust and stone grit) at the wheel's foot; the sparks skid away in a widening fan and each burns
// a short streak into the flag, ending in a rust pip where it died
const sparkFan = (img) => {
  const H = 7, hts = [1, 2, 3, 3, 4, 4, 3, 2, 2, 1];
  hts.forEach((ht, x) => { for (let j = 0; j < ht; j++) { const y = H - 1 - j; img.px(x, y, j === ht - 1 ? IR[x > 4 ? 4 : 3] : j === 0 ? IR[1] : IR[2]); } });
  hl(img, 3, 5, 2, AS[2]); hl(img, 6, 4, 2, AS[2]);
  for (const [x, y, L] of [[12, 4, 4], [17, 3, 5], [19, 5, 4], [24, 2, 5], [26, 6, 3], [29, 4, 6], [33, 1, 4], [35, 6, 4], [38, 3, 5], [41, 5, 3]]) { for (let i = 0; i < L - 1; i++) img.px(x + i, y, i < 1 ? BK[2] : BK[1]); img.px(x + L - 1, y, RU[1]); }
  return img; };

// ---- rust bloom: rust bled down the stone from where a blade hung on a wall nail: under the nail stub a crusted wedge of rust, dark at
// its heart and lit orange on its right edge, its ragged foot breaking into separate runs of different lengths, each ending in a dark bead
const rustBloom = (img) => {
  const W = 20, H = 42;
  img.px(9, 1, IR[2]); img.px(10, 1, IR[4]); img.px(9, 2, IR[1]); img.px(10, 2, IR[2]);                                                   // the nail stub
  for (let y = 3; y < 13; y++) { const hw = 1 + (y - 3) * 0.62, foot = y > 9; for (let x = 0; x < W; x++) { const d = x + 0.5 - 10; if (Math.abs(d) > hw + (hash(y >> 1, x > 10 ? 1 : 0, 4) - 0.5) * 1.6) continue;
    if (foot && hash(x, y, 5) > (y === 12 ? 0.35 : 0.7) && x % 2) continue; img.px(x, y, Math.abs(d) < hw * 0.45 && y < 10 ? RU[0] : d > hw - 1.2 ? RU[2] : RU[1]); } }
  for (const [x, len] of [[5, 6], [7, 17], [9, 27], [11, 21], [13, 12], [15, 5]]) { for (let j = 0; j < len; j++) { const y = 12 + j; if (j > 4 && hash(x, j >> 1, 8) > 0.88) continue; img.px(x + (j > len * 0.7 && x > 10 ? 1 : 0), y, j >= len - 2 ? RU[0] : x > 11 && j < 3 ? RU[2] : RU[1]); } }
  return img; };

// ---- soot licks: soot climbing the wall over a hearth mouth: a black band along the lintel, out of which five tongues lick upward, each
// narrowing to a point and leaning right with the draught; black at the root, bark-black, then plum toward the tips; two wisps broke away
const sootLicks = (img) => {
  const W = 46, H = 40, base = H - 1, tongues = [[7, 16, 6], [16, 31, 8], [26, 24, 7], [34, 37, 7.5], [41, 15, 5]];
  for (let y = 0; y <= base; y++) for (let x = 1; x < W - 1; x++) { const j = base - y; let v = 9;
    for (const [c, h, w] of tongues) { if (j >= h) continue; const d = x + 0.5 - (c + 0.5 + j * 0.16), hw = w * Math.sqrt(Math.max(0, 1 - (j / h) ** 1.6)) * (1 - 0.35 * j / h); if (Math.abs(d) < hw) v = Math.min(v, j / h + (Math.abs(d) / hw > 0.7 ? 0.18 : 0)); }
    const e = Math.min(x, W - 1 - x); if (j < 5 - (e < 3 ? 3 - e : 0)) v = Math.min(v, j / 14);
    if (v > 1) continue; v += hash(x >> 1, j >> 2, 6) > 0.8 ? 0.1 : 0; if (v > 0.74 && hash(x >> 1, y >> 1, 11) > 0.6) continue;   // the faint edge frays in clusters
    img.px(x, y, v < 0.2 ? DP[0] : v < 0.44 ? BK[1] : v < 0.74 ? HL[1] : HL[2]); }
  for (const [x, y, w] of [[24, 9, 3], [40, 1, 2]]) { hl(img, x, y, w, HL[2]); hl(img, x + 1, y - 1, w - 1, HL[2]); }   // wisps that broke away
  return img; };

// ---- whetstone grit: half a broken slate hone (broken on a slant, its face worn hollow), its grey mud lying level, a heap of grinding sand
const whetGrit = (img) => {
  const M = E.marble;
  for (let x = 9; x < 30; x++) { const e = Math.min(x - 9, 29 - x); if (e > 0) img.px(x, 5, e > 1 && (x >> 2) % 3 ? AS[3] : AS[2]); img.px(x, 6, AS[1]); }
  for (let y = 2; y < 7; y++) for (let x = 3; x < 14; x++) { if (x < 3 + (6 - y)) continue; let c = M[4]; if (y === 2) c = M[6]; else if (y === 6) c = M[2]; else if (x === 13) c = M[5]; else if (x === 3 + (6 - y)) c = M[5]; img.px(x, y, c); }
  hl(img, 7, 3, 4, M[3]);                                                                                      // the face worn hollow by the blades
  [1, 2, 2, 3, 3, 2, 2, 1].forEach((ht, i) => { for (let j = 0; j < ht; j++) img.px(23 + i, 6 - j, j === ht - 1 ? LS[i > 3 ? 4 : 3] : LS[2]); });
  hl(img, 0, 6, 2, LS[3]); hl(img, 16, 4, 2, LS[3]); img.px(31, 6, LS[3]);
  return img; };

// ---- sledge drag: two runner scores polished pale under the groove's shadow, long and wavering, boot-heel crescents between, two dents at the stop
const sledgeDrag = (img) => {
  for (const [y, seed] of [[1, 3], [4, 8]]) { let skip = 0; for (let x = 0; x < 45; x++) { if (skip > 0) { skip--; continue; } if (hash(x, seed, 4) < 0.06) { skip = 1 + Math.floor(hash(x, seed, 2) * 2); continue; }
    const dy = hash(x >> 3, seed, 9) > 0.75 ? 1 : 0; img.px(x, y + dy, ST[1]); img.px(x, y + dy + 1, hash(x >> 2, seed, 6) > 0.35 ? ST[5] : ST[4]); } }
  const heel = (x, y) => { hl(img, x + 1, y, 3, BK[1]); img.px(x, y + 1, BK[1]); img.px(x + 4, y + 1, BK[1]); hl(img, x + 1, y + 1, 3, DT[1]); };
  heel(6, 3); heel(17, 0); heel(27, 3); heel(36, 0);
  rc(img, 45, 1, 2, 2, ST[1]); rc(img, 45, 4, 2, 2, ST[1]); hl(img, 45, 3, 2, ST[5]); hl(img, 45, 6, 2, ST[5]);
  return img; };

// ---- cracked flag: a hearth flag seen at the walking line (lit top face, front face below), cracked by heat, the right half sunk a pixel
const crackedFlag = (img) => {
  const W = 44, cr = [21, 21, 20, 21, 22, 22, 23, 22], sink = (x, y) => x > cr[Math.min(7, y)];
  for (let x = 0; x < W; x++) for (let y = 0; y < 8; y++) { const s = sink(x, y) ? 1 : 0, yy = y - s; if (yy < 0) continue; let t = yy === 0 ? 6 : yy < 3 ? 5 : yy === 3 ? 4 : yy < 7 ? 3 : 2; if (x === W - 1) t += 1; if (x === 0) t -= 1; img.px(x, y, ST[Math.min(7, t)]); }
  for (let y = 0; y < 8; y++) { const x = cr[y]; img.px(x, y, DP[0]); img.px(x + 1, y, y === 0 ? DP[1] : ST[2]); }     // the crack, and the step where the right half sank
  // the scorched seam: soot fans out from the crack across the top face, a narrow band down the front
  for (let y = 0; y < 8; y++) for (let x = 0; x < W; x++) { if (x === cr[y] || !img.a(x, y)) continue; const reach = y < 4 ? 5 - y : 1.5, d = Math.abs(x + 0.5 - cr[y] - 0.5) - reach;
    if (d < -2) img.px(x, y, BK[1]); else if (d < 0) img.px(x, y, HL[1]); else if (d < 1.5 && y < 4) img.px(x, y, HL[2]); }
  rc(img, 33, 0, 3, 2, ST[1]); img.px(33, 2, ST[3]); img.px(36, 1, ST[6]);                                 // a chip off the arris
  for (const x of [8, 30, 40]) img.px(x, 5, ST[2]);
  return img; };

// ---- lamp oil: a dark pool lying level on the flags, one gloss streak where it takes the light, soaked down two joints, a scorched lip
const lampOil = (img) => {
  for (let x = 2; x < 34; x++) { const e = Math.min(x - 2, 33 - x), top = e < 2 ? 4 : e < 5 ? 3 : 2; for (let y = top; y < 6; y++) img.px(x, y, y === top ? DP[2] : y === 5 ? HL[1] : DP[1]); }
  hl(img, 20, 2, 4, DP[4]); hl(img, 24, 2, 2, ST[5]); hl(img, 11, 3, 3, DP[3]);                           // the gloss, and a duller one further from the light
  for (const x of [9, 26]) { img.px(x, 6, HL[1]); img.px(x, 7, HL[0]); }                                    // seep down the joints between the flags
  hl(img, 0, 5, 3, HL[1]); hl(img, 33, 5, 3, HL[1]); hl(img, 4, 6, 4, HL[0]); hl(img, 29, 6, 3, HL[0]);
  return img; };

// ---- chalk pattern: an armourer's breastplate pattern (neck, armholes, sides, waist, fauld lames, a dashed ridge), a measuring rule, numerals, a tally, pauldron lames
const chalkPattern = (img) => {
  const A = LM[2], F = LM[1], poly = (pts, c) => { for (let i = 0; i + 1 < pts.length; i++) lineC(img, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], c); };
  poly([[6, 2], [8, 4], [10, 5], [12, 4], [14, 2], [17, 3], [16, 6], [16, 9], [17, 11], [19, 13], [18, 22], [15, 25], [10, 26], [5, 25], [2, 22], [1, 13], [3, 11], [4, 9], [4, 6], [3, 3], [6, 2]], A);
  for (let y = 7; y < 25; y++) if (y % 3 !== 2) img.px(10, y, A);                                           // the ridge, dashed
  poly([[4, 28], [10, 29], [16, 28]], F); poly([[5, 31], [10, 32], [15, 31]], F); hl(img, 3, 19, 4, F); hl(img, 14, 19, 4, F);
  vl(img, 23, 2, 30, F); for (let y = 2; y <= 31; y += 4) hl(img, y % 8 === 2 ? 20 : 21, y, y % 8 === 2 ? 3 : 2, A);    // the rule, ticked every 4
  const X = (x, y) => { img.px(x, y, A); img.px(x + 2, y, A); img.px(x + 1, y + 1, A); img.px(x, y + 2, A); img.px(x + 2, y + 2, A); }, I = (x, y) => vl(img, x, y, 3, A);
  X(26, 2); I(30, 2); I(32, 2); I(26, 8); X(28, 8);                                                       // XII, IX: plates cut, plates still to cut
  for (const x of [35, 37, 39, 41]) vl(img, x, 2, 6, A); lineC(img, 34, 7, 42, 2, A); for (const x of [35, 37]) vl(img, x, 10, 5, F);
  for (const r of [4, 7, 10]) for (let a = 0; a <= 24; a++) { const t = Math.PI * (1 + a / 24), x = Math.round(34 + Math.cos(t) * r), y = Math.round(31 + Math.sin(t) * r * 0.8); if (x >= 24 && x < 44) img.px(x, y, r === 10 ? A : F); }
  for (const [x, y] of [[25, 30], [41, 30]]) hl(img, x, y, 2, A);
  return img; };

export const ITEMS = [
  D('ex_forge_scorch', 'Forge scorch on the ashlar where a crucible of slag burst: a burnt heart, tapering rays, beads of slag and pale spalls', 'wall', 38, 38, forgeScorch),
  D('ex_quench_stains', 'Quench splash behind a slack tub: a ragged tide of white scale, the wet wall under it, an oil film and flung spots', 'wall', 44, 26, quenchStains),
  D('ex_spark_fan', 'Grinding sparks fanned over the floor from a grindstone: burnt streaks with rust pips and a heap of swarf', 'floor', 44, 7, sparkFan),
  D('ex_rust_bloom', 'Rust bled down the stone under a hung blade: the wall nail, a crusted wedge of rust, runs breaking away down to dark beads', 'wall', 20, 42, rustBloom),
  D('ex_soot_licks', 'Soot over a hearth mouth: a black band along the lintel, five tongues licking up the wall and leaning with the draught', 'wall', 46, 40, sootLicks),
  D('ex_whetstone_grit', 'Half a broken slate hone worn hollow, its grey mud lying level and a heap of spilled grinding sand', 'floor', 32, 7, whetGrit),
  D('ex_sledge_drag', 'Two polished runner scores of a stone-sledge hauled to the forge, boot-heel scuffs and two dents at the stop', 'floor', 48, 7, sledgeDrag),
  D('ex_cracked_flag', 'A hearth flag cracked by heat, the right half sunk, its seam burnt black, a chip out of the arris', 'floor', 44, 8, crackedFlag),
  D('ex_lamp_oil_stain', 'Spilled lamp oil: a dark pool lying level with a gloss streak, soaked into two floor joints', 'floor', 36, 8, lampOil),
  D('ex_chalk_pattern', 'Armourer\'s chalk on the wall: a breastplate pattern, a measuring rule, numerals, a tally and pauldron lames', 'wall', 44, 34, chalkPattern),
];
