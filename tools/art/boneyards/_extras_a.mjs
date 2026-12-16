// The Bone Yards EXTRAS ROSTER (23; the LARGE builder's). Sizes are the canvas, w x h px. Everything weathers in open air: lime, rain, rust,
// moss, frost, clay, smoke. Decals carry no outline; trims, columns and lights carry the earth-dark selective outline.
// decals, 9 (_extras_a):
//   ex_lime_streaks   wall  30x44  lime leached from a coping joint in white runs down flint, a crust at the joint, tear-drops at the feet
//   ex_smoke_lick     wall  48x40  soot licked up over a pyre-house door head in three tongues, darkest at the lintel
//   ex_clay_smears    floor 44x8   yellow grave clay dragged off boots onto flags: two smears, heel crescents, crumbs
//   ex_rail_rust      wall  30x20  two grave-rail stubs sawn off in their lead plugs, rust bled down the coping in fans
//   ex_flint_moss     wall  40x24  dull tufted moss grown along the mortar joints of flint, thickest at the damp foot
//   ex_spade_scar     floor 36x8   a fresh spade cut in turf: the clean slit, a sod flap turned back showing its clay, crumbs
//   ex_damp_stain     wall  30x30  a dark weep stain under a sill, tide-marked in two rings, drip runs at its foot (no wax)
//   ex_tablet_ghost   wall  42x32  the scar of a lost tablet: a cleaner render panel, four cramp holes bleeding rust, ghosts of letters
//   ex_frost_hollow   floor 46x7   hoar in a turf hollow: rime on the blade tips in 2..3 px clusters, the dish greying to the edges
// trims, 6 (_extras_b): ex_door_frame_flint (a flint-and-freestone frame, four-centred arch round a 72 x 42 opening, frame only), ex_string_course,
//   ex_coping_ball (a coping run stopped by an end block with a ball finial), ex_lych_bargeboard, ex_kerb_corner, ex_lettered_lintel
// columns, 5 (_extras_c, at floor, 100..130): ex_flint_pier, ex_mausoleum_column (Egyptian revival, papyrus capital), ex_lych_post (oak on a stone
//   pad with its arch-brace springing), ex_yew_crutch (a forked prop with a padded saddle), ex_obelisk_shaft (130)
// lights, 3 (_extras_d, flames): ex_crook_lantern (the Watch lantern on a crook bracket, flame 86), ex_pyre_cresset (an iron cresset on a wall bracket,
//   flame 82), ex_grave_lantern (an ogee-domed grave lantern on an oak pole, flame 77)
import { ex, hl, vl, rc, on, H, cl, idx, DP, ST, EA, GR, LF, BK, WD, I, LM, BN, DT, RU, GB, RB, AS, E } from './_extras_kit.mjs';
const ICE = E.ice;

// ---- lime streaks: leached lime runs down from a joint, white at the source, greying, each ending in a small tear
const limeStreaks = (img) => {
  for (const [x, w] of [[3, 5], [12, 4], [20, 6]]) { hl(img, x, 0, w, LM[3]); hl(img, x + 1, 1, w - 2, LM[2]); }
  for (const [x, len, s] of [[4, 30, 1], [6, 18, 2], [13, 41, 3], [14, 24, 4], [21, 36, 5], [23, 14, 6], [25, 27, 7]]) { let ox = 0;
    for (let j = 1; j < len; j++) { if (j > 6 && H(j >> 2, s, 4) > 0.82) ox += H(j, s, 5) > 0.5 ? 1 : 0; const f = j / len, c = f < 0.3 ? LM[2] : f < 0.75 ? LM[1] : LM[0]; img.px(x + ox, j, c); if (f < 0.25 && s % 2) img.px(x + ox + 1, j, LM[1]); }
    img.px(x + ox, len, LM[1]); img.px(x + ox, len + 1, LM[1]); img.px(x + ox + 1, len, LM[0]); } };

// ---- smoke lick: soot rolled up the wall from a door head: a broad stain over the lintel that rises in billows, each billow a rounded lobe
// with a darker heart, curling out at the top; three hard bands, ragged in two-row steps
const smokeLick = (img) => {
  // a soot fan from the door head (the bottom row, 42 wide over the opening): solid at the head, spreading as it climbs, then breaking
  // into streaks of 2..4 columns that each give out at their own height
  for (let x = 0; x < 48; x++) { const g = Math.floor((x + (H(x >> 2, 1, 4) > 0.5 ? 1 : 0)) / 3), hv = H(g, 2, 9), L = hv < 0.25 ? 0.34 : 0.45 + 0.55 * hv * (1 - Math.abs(x + 0.5 - 24) / 30);
    for (let y = 0; y < 40; y++) { const v = (39 - y) / 36, hw = 20 + v * 4; if (Math.abs(x + 0.5 - 24) > hw) continue; const edge = Math.abs(x + 0.5 - 24) > hw - 2.5;
      const reach = v < 0.3 ? 1 : L; if (v > reach) continue; const f = v / reach; let t = f < 0.35 ? 0 : f < 0.7 ? 1 : 2; if (edge) t += 1; if (t > 2 || (f > 0.85 && (x % 3 === 2))) continue;
      img.px(x, y, t === 0 ? DP[0] : t === 1 ? DP[1] : BK[1]); } } };

// ---- clay smears: yellow grave clay wiped off boots onto the flags, heel crescents, crumbs
const claySmears = (img) => {
  const smear = (x0, y0, len, s) => { for (let i = 0; i < len; i++) { const f = i / len, th = f < 0.15 ? 2 : f > 0.8 ? 1 : 2 + (H(i >> 2, s, 2) > 0.6 ? 1 : 0); for (let j = 0; j < th; j++) img.px(x0 + i, y0 + j - (th > 2 ? 1 : 0), j === 0 ? (f < 0.5 ? DT[4] : DT[3]) : DT[2]); } };
  smear(2, 5, 20, 1); smear(22, 3, 16, 2);
  for (const [x, y] of [[1, 3], [20, 1]]) { hl(img, x + 1, y, 3, DT[3]); img.px(x, y + 1, DT[2]); img.px(x + 4, y + 1, DT[2]); hl(img, x + 1, y + 2, 3, DT[1]); }
  for (const [x, y, w] of [[26, 6, 2], [33, 6, 3], [40, 4, 2], [11, 2, 2]]) { hl(img, x, y, w, DT[4]); hl(img, x, y + 1, w, DT[2]); } };

// ---- rail rust: two sawn stubs of a grave rail in their lead plugs, rust bled down in fans
const railRust = (img) => {
  for (const [x, s] of [[6, 1], [21, 2]]) { hl(img, x - 2, 3, 6, ST[4]); hl(img, x - 2, 4, 6, ST[3]); hl(img, x - 1, 5, 4, ST[2]);
    rc(img, x, 0, 2, 4, I[2]); img.px(x + 1, 0, I[4]); img.px(x, 0, I[3]);
    for (const [dx, len] of [[-1, 9], [0, 15], [1, 12], [2, 7]]) { let ox = 0; for (let j = 6; j < 6 + len; j++) { if (j > 9 && H(j, dx + s * 5, 3) > 0.8) ox += dx < 0 ? -1 : 1; const f = (j - 6) / len; img.px(x + dx + ox, j, f < 0.3 ? RU[2] : f < 0.7 ? RU[1] : RU[0]); } } } };

// ---- moss in flint joints: cushions grown in the joints between flints, each a tuft of 3..6 px (a dark base, lit crowns up right),
// strung along a few joints and thickest toward the damp foot
const flintMoss = (img) => {
  const pts = []; for (let k = 0; k < 26; k++) { const y = Math.floor(Math.pow(H(k, 1, 3), 0.6) * 20) + 2, x = 2 + Math.floor(H(k, 2, 3) * 35); pts.push([x, y]); }
  for (let k = 0; k < 26; k++) { const [x, y] = pts[k], w = 3 + Math.floor(H(k, 3, 3) * 3) + (y > 14 ? 1 : 0), h = 2 + (w > 4 ? 1 : 0);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && j === 0) continue; img.px(x + i, y + j, j === h - 1 ? LF[3] : j === 0 ? (i > w / 2 ? GR[3] : GR[2]) : (i === w - 1 ? GR[2] : GR[1])); }
    if (H(k, 4, 3) > 0.5) { img.px(x + 1, y - 1, GR[2]); img.px(x + 2, y - 1, GR[3]); } }
  for (const [x0, y0, len] of [[4, 21, 12], [20, 17, 9], [27, 22, 10]]) for (let i = 0; i < len; i++) if (H(i >> 1, y0, 5) > 0.3) img.px(x0 + i, y0 + 1, LF[3]); };

// ---- spade scar: a clean slit in the turf, a sod flap turned back on its hinge showing clay, crumbs
const spadeScar = (img) => {
  for (let x = 0; x < 36; x++) { const lit = H(x >> 1, 1, 3) > 0.5; img.px(x, 7, GR[1]); img.px(x, 6, GR[lit ? 3 : 2]); if (H(x >> 1, 2, 4) > 0.6) img.px(x, 5, GR[lit ? 3 : 2]); }
  for (let x = 8; x < 22; x++) { img.px(x, 6, DP[0]); img.px(x, 7, DT[1]); }
  for (let x = 20; x < 32; x++) { const y = 4 - Math.round((x - 20) * 0.15); img.px(x, y, DT[3]); img.px(x, y + 1, DT[2]); img.px(x, y + 2, GR[1]); if (x > 22) img.px(x, y - 1, x % 3 ? DT[4] : DT[3]); }
  for (const [x, y] of [[4, 5], [16, 5], [34, 4]]) { img.px(x, y, DT[4]); img.px(x + 1, y, DT[3]); } };

// ---- damp stain: a weep under a sill, tide-marked in two rings, drip runs from its foot
const dampStain = (img) => {
  for (let y = 0; y < 30; y++) for (let x = 0; x < 30; x++) { const u = (x + 0.5 - 15) / 13, v = (y + 0.5 - 2) / 22, a = Math.atan2(v, u), n = H(Math.round(a * 4), 3, 5) * 0.18 + H(x >> 2, y >> 2, 6) * 0.1, d = Math.hypot(u, v * (v > 0 ? 1 : 3)) + n; if (d > 1 || y > 24) continue;
    img.px(x, y, d > 0.92 ? ST[2] : d > 0.84 ? DP[1] : d > 0.66 ? DP[2] : d > 0.58 ? ST[2] : DP[2]); }
  for (const [x, len] of [[9, 5], [15, 6], [20, 3]]) for (let j = 0; j < len; j++) img.px(x, 22 + j, j < len - 1 ? DP[2] : ST[2]); };

// ---- tablet ghost: where a tablet was prised off: the ragged ring of its bedding mortar, four cramp holes bleeding rust, a shard of slate
// still bedded at one corner, and the ghosts of its letters stained onto the wall behind it
const tabletGhost = (img) => {
  for (let y = 2; y < 30; y++) for (let x = 2; x < 40; x++) { const edge = Math.min(x - 2, 39 - x, y - 2, 29 - y), rag = H(x >> 1, y >> 1, 4); if (edge > 2 || (edge === 2 && rag > 0.35) || (edge < 2 && rag > 0.82)) continue; img.px(x, y, edge === 0 ? LM[0] : edge === 1 ? LM[1] : LM[0]); }
  for (const [x, y] of [[5, 5], [34, 5], [5, 24], [34, 24]]) { rc(img, x, y, 2, 2, DP[0]); img.px(x + 1, y, I[2]); for (let j = 2; j < 6; j++) img.px(x + (j > 4 ? 1 : 0), y + j, j < 4 ? RU[1] : RU[0]); }
  for (let j = 0; j < 5; j++) for (let i = 0; i < 7 - j; i++) img.px(33 + i + j, 23 + j, I[j === 0 ? 3 : 2]);
  for (let l = 0; l < 4; l++) { let i = 0; const n = [24, 28, 20, 26][l], x0 = 21 - (n >> 1); while (i < n) { const w = 3 + Math.floor(H(l, i, 2) * 4); for (let k = 0; k < w && i < n; k++, i++) if (H(i, l, 3) > 0.5) img.px(x0 + i, 9 + l * 4, LM[0]); i += 2; } } };

// ---- frost hollow: a shallow dish of turf greyed with hoar, rime on the blade tips in clusters, thinner toward its rims
const frostHollow = (img) => {
  // a dished hollow in the turf: the blades shorter toward its middle, their tips furred with rime (ice 1..3, never a glint), the dish greyed
  for (let x = 0; x < 46; x++) { const u = (x - 23) / 23, depth = Math.round(2 * (1 - u * u)), lit = H(x >> 1, 1, 3) > 0.5, hgt = 3 - depth + (H(x, 2, 7) > 0.7 ? 1 : 0);
    img.px(x, 6, Math.abs(u) < 0.7 ? ICE[1] : GR[1]); for (let j = 1; j <= hgt; j++) img.px(x, 6 - j, GR[lit ? 2 : 1]);
    if (Math.abs(u) < 0.9 && H(x >> 1, 4, 5) > 0.3) { img.px(x, 6 - hgt, ICE[lit ? 3 : 2]); if (lit && hgt > 1 && H(x, 5, 6) > 0.5) img.px(x, 7 - hgt, ICE[1]); } } };

export const ITEMS = [
  ex('ex_lime_streaks', 'Lime leached from a coping joint: a white crust at the joint, seven runs greying down a flint wall, a tear at each foot', 'wall', 30, 44, limeStreaks, { ol: false }),
  ex('ex_smoke_lick', 'Soot fanned up from a pyre-house door head, blackest at the lintel, spreading as it climbs and breaking into streaks (48 wide: over a 42 opening and its jambs)', 'wall', 48, 40, smokeLick, { ol: false }),
  ex('ex_clay_smears', 'Yellow grave clay wiped off boots onto the flags: two smears, heel crescents, crumbs', 'floor', 44, 8, claySmears, { ol: false }),
  ex('ex_rail_rust', 'Two grave-rail stubs sawn off in their lead plugs on a coping, rust bled down in fans', 'wall', 30, 22, railRust, { ol: false }),
  ex('ex_flint_moss', 'Dull tufted moss grown along the mortar joints of a flint wall, thickest at the damp foot', 'wall', 40, 24, flintMoss, { ol: false }),
  ex('ex_spade_scar', 'A fresh spade cut in the turf: the clean slit, a sod flap turned back on its hinge showing clay, crumbs', 'floor', 36, 8, spadeScar, { ol: false }),
  ex('ex_damp_stain', 'A dark weep under a sill, tide-marked in two rings, drip runs at its foot (a wet stain, no wax)', 'wall', 30, 30, dampStain, { ol: false }),
  ex('ex_tablet_ghost', 'The scar of a lost tablet: cleaner render broken at its edges, four cramp holes bleeding rust, the ghosts of its letters', 'wall', 42, 32, tabletGhost, { ol: false }),
  ex('ex_frost_hollow', 'Hoar in a turf hollow: dull rime along the grass tops (ice 1..3), the dish greyed to its rims', 'floor', 46, 8, frostHollow, { ol: false }),
];
