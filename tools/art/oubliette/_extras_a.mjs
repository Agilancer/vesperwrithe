// THE OUBLIETTE: EXTRAS (the top-up, 22). Sizes are the picture sizes in px; Straker is 64 tall. Everything belongs to the pit-prison:
// wet night stone, black iron, bone, moss, tally marks. Decals carry no outline (they lie on the wall or the flags); objects do.
// _extras_a: decals and weathering (10)
//  ex_tally_calendar     34x19  wall   a prisoner's calendar scratched in the stone: weeks of seven (six days struck through), a moon ring
//                                      for the month; the oldest week worn faint, the last week never finished
//  ex_seep_moss          26x40  wall   water weeping from a mortar joint: a moss cushion under the joint, a dark wet fan narrowing down
//                                      the wall, salts dried white along its edge, a wet glint
//  ex_rust_weep_ring     18x36  wall   a tether ring on a staple leaded into the wall, rust bled down the stone beneath it in runs
//  ex_scratched_names    40x22  wall   initials, a date and a cross scratched with a nail, and the castle's bell drawn by a prisoner
//  ex_slime_streak       12x46  wall   a weep hole in the wall and the green-black slime that has run from it down the stone
//  ex_torch_soot         28x44  wall   the soot plume of a torch long gone, over the sheared iron socket that once held it
//  ex_damp_bloom         48x22  floor  rising damp at a wall foot: a scalloped dark tide, salts blooming white along its crest, mould
//  ex_chain_drag         44x8   floor  scores on the flags where a chain was dragged: long grooves, link prints, rust grit
//  ex_crack_water        22x42  wall   a crack through the stone, its lower lip catching the light, water seeping out and a drip
//  ex_old_bloodstain     30x8   floor  an old bloodstain soaked dark into a flag and its joint, scrubbed at the edges (dark and dull)
// _extras_b: trims (6)
//  ex_cell_door_frame    68x92  floor  an iron-bound cell doorway: dressed jambs lined with riveted iron, a lintel with an iron soffit,
//                                      two hinge pintles and a lock keep, a cell number plate; the opening 42 x 72 (frame only, no leaf)
//  ex_hewn_lintel        60x18  wall   a rough-hewn lintel stone, pick-dressed, with an iron hasp staple leaded into its face
//  ex_drain_endcap       26x16  floor  the stone head of a floor drain channel at the wall: an arched outlet with three bars, slime
//  ex_weep_skirting      64x12  floor  a chamfered stone skirting along a wall foot, one weep hole with its dribble, moss at the joint
//  ex_iron_ledge_cap     18x22  wall   a black-iron end shoe riveted over a ledge end, a chain eye on its nose, a stay into the wall
//  ex_judas_grille       24x24  wall   a squint in a dressed stone block: a crossed iron grille riveted at the crossings, a slide shutter
//                                      raised in its runners above it
// _extras_c: columns and piers (4) and lights (2)
//  ex_hewn_pillar        40x128 floor  a pillar of the living rock left standing in a cut gallery: flared at foot and head, pick-
//                                      dressed, bedding lines across it, a lamp niche cut in it with soot above
//  ex_oak_prop           44x128 floor  an oak prop shoring a cracked roof: the fallen-step roof slab, a head-tree and driven wedges, the
//                                      split post bound with iron straps, a sole plate and folding wedges at the foot
//  ex_shackle_pier       30x120 floor  a pier of 8 px courses with tether rings at ankle, belt and raised-hand height: a chain and an open
//                                      leg-iron at the foot, a wrist cuff on the top ring; the stone polished round them, rust beneath
//  ex_bone_band_pier     30x116 floor  a cell-brick pier on a stone base with a band of bone mortar at mid-height and a stone cap
//  ex_gaol_torch         26x44  wall   a gaol torch: a spiked back strap, a twisted arm, a drip pan with a stem and ring collar holding the
//                                      haft at a lean; the pitch-wrapped head leans with it (flame flagged 88 over the floor at the default mount)
//  ex_guard_lantern      22x48  wall   the guard's pierced iron lantern: a hanger bar spiked into the joints, a hook arm and bail ring, a
//                                      conical pierced roof, a slotted body and a horn-paned door, a stay round its finial (flame at 70)
import { D, Img, St, DP, I, Mo, MS, WA, Ru, Dt, Ea, Bn, E, Z, LIME, LEAD, hash, idx, hl, vl, rc, incise, inciseGlyph, blob, walk, layer, ringI, rv, block, over } from './_extras_kit.mjs';

// ---- a prisoner's calendar: weeks of seven, a moon ring for the month; the oldest week worn faint, the last never finished
const tallyCalendar = (img) => {
  const week = (x, y, c, n = 6, strike = true) => { const S = []; for (let k = 0; k < n; k++) { const t = (k * 5 + x) % 3 === 0 ? 1 : 0; S.push([x + k * 2, y + t, x + k * 2, y + 4]); } if (strike) S.push([x - 1, y + 4, x + 11, y + 1]); incise(img, S, { c, s: DP[1] }); };
  incise(img, [[3, 2, 5, 2], [6, 3, 6, 5], [5, 6, 3, 6], [2, 5, 2, 3]], { c: St[5] });                 // the month's moon
  week(10, 2, St[4]); week(23, 2, St[5]); week(3, 12, St[5]); week(17, 12, St[6], 4, false);
};

// ---- water weeping from a joint: moss clumps under it, a wet run narrowing down the wall, salts dried at its rim, a glint
const seepMoss = (img) => {
  for (let x = 7; x < 20; x++) { img.px(x, 4, DP[0]); if (x > 8 && x < 18) img.px(x, 3, DP[0]); img.px(x, 5, St[4]); }                         // the joint, its lit lower arris
  for (let y = 7; y < 40; y++) { const v = (y - 7) / 33, hw = y < 28 ? 4.5 - v * 3.2 : 1.4 - (y - 28) * 0.05, off = Math.round(Math.sin(y / 6) * 1.2 + (y > 28 ? 1 : 0)); if (hw < 0.5) continue;
    const x0 = Math.round(13 - hw + off), x1 = Math.round(13 + hw + off); for (let x = x0; x < x1; x++) img.px(x, y, x === x0 || x === x1 - 1 ? DP[2] : DP[1]);
    for (const sx of [x0 - 2, x1]) if (hash(sx >> 1, y >> 1, 6) > 0.55 && y < 30) { img.px(sx, y, DP[2]); img.px(sx + 1, y, DP[2]); } }               // the wet spreads in the joints at its sides
  for (const [x, y, w] of [[18, 10, 2], [17, 14, 2], [16, 19, 2], [8, 11, 2], [9, 17, 2]]) { hl(img, x, y, w, LIME[1]); img.px(x, y + 1, LIME[0]); }   // salts dried at the rim
  for (let y = 12; y < 24; y++) if ((y >> 1) % 3) img.px(15, y, MS[1]); for (let y = 26; y < 34; y++) if ((y >> 1) % 2) img.px(14, y, MS[0]);     // the wet glint
  // moss: three clumps of different size on the arris, lit on their upper right, dripping strands
  for (const [x0, w, hh] of [[6, 5, 3], [11, 7, 6], [18, 3, 2]]) for (let i = 0; i < w; i++) { const t = Math.round(hh * Math.sin((i + 0.6) / (w + 0.2) * Math.PI) * (0.8 + 0.4 * hash(i >> 1, x0, 4))); const top = 6 - Math.max(1, Math.round(t / 2));
    for (let y = top; y < 6 + Math.max(1, t - Math.round(t / 2)); y++) { const u = i / w, j = y - top; img.px(x0 + i, y, Mo[j === 0 ? (u > 0.4 ? 4 : 3) : y > 6 ? 1 : (u > 0.5 ? 3 : 2)]); } }
  for (const [x, l] of [[12, 4], [15, 6], [8, 2]]) for (let j = 0; j < l; j++) { img.px(x, 8 + j, Mo[j === l - 1 ? 2 : 1]); }
};

// ---- a tether ring on a leaded staple, rust bled down the stone below
const rustWeep = (img) => {
  for (const [x, len, w, y0] of [[6, 9, 1, 19], [8, 16, 2, 19], [11, 11, 1, 18], [7, 5, 1, 19]]) for (let j = 0; j < len; j++) { const f = j / len, y = y0 + j, ox = j > 8 && x === 8 ? 1 : 0; for (let i = 0; i < w; i++) img.px(x + i + ox, y, f < 0.35 ? Ru[1] : f < 0.8 ? Ru[0] : Dt[1]); }
  for (const [x, len] of [[12, 4], [5, 3]]) for (let j = 0; j < len; j++) img.px(x, 6 + j, Ru[0]);                                              // from the staple's lead
  img.blit(layer(18, 22, (L) => { rc(L, 6, 2, 7, 6, LEAD[1]); hl(L, 6, 2, 7, LEAD[3]); vl(L, 12, 3, 4, LEAD[2]); block(L, 7, 4, 2, 5, I, 3, { hi: 1 }); block(L, 10, 4, 2, 5, I, 3, { hi: 1 });
    ringI(L, 9, 13.5, 3, 5.2, I, 3); rv(L, 11, 9); }), 0, 0);
};

// ---- names, a date, a cross and the castle's bell, scratched with a nail
const G = { R: ['##.', '#.#', '##.', '#.#', '#.#'], W: ['#...#', '#...#', '#.#.#', '#.#.#', '.#.#.'], T: ['###', '.#.', '.#.', '.#.', '.#.'], H: ['#.#', '#.#', '###', '#.#', '#.#'],
  M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'], C: ['.##', '#..', '#..', '#..', '.##'], X: ['#.#', '#.#', '.#.', '#.#', '#.#'], I: ['#', '#', '#', '#', '#'], '+': ['.#.', '###', '.#.', '.#.', '.#.'],
  '.': ['.', '.', '.', '.', '#'], bell: ['...#...', '..###..', '.#####.', '.#...#.', '.#...#.', '#######', '...#...'] };
const scrawl = (img, x, y, s, o) => { for (const ch of s) { if (ch === ' ') { x += 2; continue; } inciseGlyph(img, x, y, G[ch], o); x += G[ch][0].length + 1; } };
const scratchedNames = (img) => {
  scrawl(img, 2, 2, 'R.W', { c: St[5] }); scrawl(img, 18, 2, '+', { c: St[4] }); scrawl(img, 24, 3, 'MCCX', { c: St[4] });
  scrawl(img, 3, 13, 'T.H', { c: St[4] }); inciseGlyph(img, 16, 12, G.bell, { c: St[5] }); scrawl(img, 27, 14, 'IIII', { c: St[5] });
  incise(img, [[13, 19, 22, 20]], { c: St[4] });                                                                    // the line he drew under the bell
};

// ---- slime from a weep hole: a dark wet track, green growing on it in clumps, sheen on its lit edge, a fan where it spreads at the foot
const slimeStreak = (img) => {
  rc(img, 4, 1, 5, 3, DP[0]); img.px(4, 1, DP[1]); hl(img, 3, 4, 7, St[4]); hl(img, 4, 5, 5, Mo[1]);                    // the hole, its lit sill, slime on the lip
  for (let y = 6; y < 46; y++) { const hw = y < 36 ? 1.5 + (y - 6) * 0.03 : 2.4 + (y - 36) * 0.35, cx = 6.5 + Math.sin(y / 8) * 0.9;
    const x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); for (let x = x0; x < x1; x++) { if (y > 38 && (x === x0 || x === x1 - 1) && hash(x, y >> 1, 3) > 0.5) continue; img.px(x, y, x === x0 ? DP[1] : x === x1 - 1 ? Mo[1] : Mo[0]); } }
  for (const [x, y, w, hh] of [[5, 9, 2, 3], [7, 15, 2, 2], [5, 22, 3, 2], [7, 29, 2, 3], [4, 38, 3, 2], [8, 41, 2, 2]]) for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) over(img, x + i, y + j, Mo[j === 0 && i === w - 1 ? 3 : 2]);
  for (const [y, l] of [[12, 2], [19, 3], [33, 2]]) for (let j = 0; j < l; j++) over(img, Math.round(7.4 + Math.sin((y + j) / 8) * 0.9), y + j, MS[1]);
};

// ---- the soot of a long-gone torch over its sheared socket: a fan of soot widening up the wall in three bands (the outer one broken
// into clusters, where it thins), heat-browned stone at its foot; the wall plate with the stub of its arm, rusted
const torchSoot = (img) => {
  blob(img, 14, 15, 12, 15, 4, (x, y, d, u, v) => { if (y > 31) return; const lim = 1 - (y - 1) / 31 * 0.78; if (Math.abs(u) > lim) return;
    if (d > 0.74) { if (hash(x >> 1, y >> 1, 9) > 0.45) img.px(x, y, DP[2]); return; } img.px(x, y, d < 0.42 ? DP[0] : DP[1]); }, 0.28);
  for (const [x, y] of [[9, 27], [17, 25], [8, 21], [19, 19]]) hl(img, x, y, 2, Dt[1]);
  img.blit(layer(28, 44, (L) => { block(L, 11, 31, 6, 11, I, 2, { hi: 1 }); rv(L, 12, 33); rv(L, 12, 39);
    block(L, 16, 34, 5, 3, I, 3, { hi: 1 }); rc(L, 20, 34, 1, 3, I[4]); L.px(20, 37, I[2]); rc(L, 17, 35, 2, 1, Ru[1]); rc(L, 13, 37, 2, 2, Ru[0]); }), 0, 0);
};

// ---- rising damp at a wall foot: the wet climbs in clusters (the wall shows between them where it thins), a crust of salts
// along the crest with blooms, mould spots low down
const dampBloom = (img) => {
  // the tide: a scalloped crest across the whole width; below it the wet darkens the wall in broken bands along the courses (the
  // wall shows between them), wettest and densest at the foot; salts crust the crest in short pale runs; a few mould spots
  const H = 22, W = 48, crest = (x) => Math.round(7 + 2.6 * Math.sin(x / 6.3) + 1.3 * Math.sin(x / 2.9 + 1));
  for (let x = 0; x < W; x++) { const c = crest(x), e = Math.min(x, W - 1 - x);
    for (let y = c + 1; y < H; y++) { const depth = (y - c) / (H - c), run = hash(Math.floor((x + (y >> 1) * 5) / 4), y >> 1, 15), keep = depth > 0.72 ? run < 0.85 : y <= c + 2 ? run < 0.8 : run < 0.18 + depth * 0.55;
      if (!keep || (e < 3 && run > 0.45)) continue; img.px(x, y, y > H - 3 ? DP[0] : y <= c + 2 ? DP[2] : depth > 0.6 ? DP[1] : DP[2]); }
    if (e > 1 && hash(x >> 1, 2, 9) > 0.3) { img.px(x, c, LIME[(x >> 1) % 4 === 0 ? 2 : 1]); if (hash(x >> 2, 3, 9) > 0.6) img.px(x, c - 1, LIME[0]); } }
  for (const [x, w] of [[11, 4], [26, 3], [36, 4]]) { const c = crest(x); hl(img, x, c - 1, w, LIME[2]); hl(img, x + 1, c - 2, w - 2, LIME[3]); }
  for (const [x, y] of [[7, 15], [20, 17], [33, 14], [41, 17]]) { rc(img, x, y, 2, 2, DP[0]); img.px(x + 2, y + 1, Mo[1]); img.px(x, y - 1, Mo[1]); }
};

// ---- chain drag scores on the flags
const chainDrag = (img) => {
  incise(img, [[0, 3, 14, 2], [14, 2, 30, 3], [30, 3, 43, 2], [3, 6, 20, 5], [20, 5, 38, 6]], { c: St[4], s: DP[1] });
  for (let x = 4; x < 40; x += 7) { const y = 4 + ((x >> 3) % 2); hl(img, x, y - 1, 3, DP[1]); img.px(x - 1, y, DP[1]); img.px(x + 3, y, St[5]); hl(img, x, y + 1, 3, St[5]); }   // link prints
  for (const [x, y] of [[9, 7], [22, 7], [35, 7], [16, 1]]) hl(img, x, y, 2, Ru[0]);
};

// ---- a crack with water seeping from it
const crackWater = (img) => {
  const P = [[14, 0], [12, 6], [15, 11], [10, 18], [11, 24], [7, 31], [8, 37]], B = [[[12, 6], [18, 10]], [[10, 18], [4, 21]], [[11, 24], [15, 28]]];
  const crack = (a, b, wide) => walk(a[0], a[1], b[0], b[1], (x, y) => { img.px(x - 1, y + 1, St[5]); if (wide) img.px(x + 1, y, DP[1]); });
  const core = (a, b, wide) => walk(a[0], a[1], b[0], b[1], (x, y) => { img.px(x, y, DP[0]); if (wide) img.px(x + 1, y, DP[0]); });
  for (let i = 0; i + 1 < P.length; i++) crack(P[i], P[i + 1], i < 3); for (const [a, b] of B) crack(a, b, false);
  for (let i = 0; i + 1 < P.length; i++) core(P[i], P[i + 1], i < 3); for (const [a, b] of B) core(a, b, false);
  for (let y = 19; y < 36; y++) { img.px(12, y, (y >> 1) % 3 ? MS[1] : WA[3]); if (y > 24) img.px(13, y, DP[1]); }   // water out of the crack, a dark wet edge
  rc(img, 12, 37, 2, 2, MS[1]); img.px(12, 37, MS[2]); rc(img, 12, 40, 1, 2, MS[1]);                                  // the drip forming and falling
};

// ---- an old bloodstain soaked dark into a flag and its joint
const oldBlood = (img) => {
  blob(img, 14, 5, 13, 2.6, 8, (x, y, d) => img.px(x, y, d < 0.5 ? E.blood[0] : d < 0.85 ? Z.gut[0] : DP[1]), 0.4);
  for (let y = 0; y < 8; y++) img.px(21, y, y > 2 ? E.blood[0] : DP[1]); img.px(22, 7, E.blood[0]);                // creeping into the joint
  for (const [x, y, w] of [[1, 6, 3], [26, 5, 3], [5, 3, 2]]) hl(img, x, y, w, Ea[1]);                               // scrubbed paler at the edges
};

export const ITEMS = [
  D('ex_tally_calendar', 'A prisoner\'s calendar scratched in weeks of seven, a moon ring for the month', 'wall', 34, 19, tallyCalendar),
  D('ex_seep_moss', 'Water weeping from a mortar joint: moss, a wet fan, salts and a glint', 'wall', 26, 40, seepMoss),
  D('ex_rust_weep_ring', 'Tether ring on a leaded staple with rust bled down beneath it', 'wall', 18, 36, rustWeep),
  D('ex_scratched_names', 'Initials, a date, a cross and the castle\'s bell scratched with a nail', 'wall', 40, 22, scratchedNames),
  D('ex_slime_streak', 'Green-black slime run down the wall from a weep hole', 'wall', 12, 46, slimeStreak),
  D('ex_torch_soot', 'Soot plume of a long-gone torch over its sheared socket', 'wall', 28, 44, torchSoot),
  D('ex_damp_bloom', 'Rising damp at a wall foot with salts blooming along its crest', 'floor', 48, 22, dampBloom),
  D('ex_chain_drag', 'Scores in the flags where a chain was dragged', 'floor', 44, 8, chainDrag),
  D('ex_crack_water', 'A crack through the stone with water seeping out and a drip', 'wall', 22, 42, crackWater),
  D('ex_old_bloodstain', 'Old bloodstain soaked dark into a flag and its joint', 'floor', 30, 8, oldBlood),
];
