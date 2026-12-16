// Tanners' Steps scenery, FLOOR builder (sf_), all `at: 'floor'`, back layer. Straker is 64 px tall; 1 m is about 37 px.
// ROSTER (26 pieces, parts a..d; key, title, size w x h over the floor, what and why)
//  a  sf_alum_jars       mordant jars                   46 x 26  three salt-glazed stoneware jars (lidded 24, cord-tied leather cap 19, open 12)
//                                                               of alum: crystals heaped in the open one, white crust down its side, a scoop
//  a  sf_liquor_crock    a crock of tan liquor           44 x 41  a big two-lugged terracotta crock (24 + slab) brimming dark liquor, a long dipper
//                                                               hooked on its rim, liquor runs down the poured side
//  a  sf_leather_buckets lime and bate buckets           40 x 21  two stitched, tarred-leather buckets (17, 14): one of white lime under a rope
//                                                               bail, one of brown bate with a paddle in it (no staves: these are sewn leather)
//  a  sf_lime_barrow     a lime barrow                   70 x 31  a box barrow with a plank-built wheel, box top at 24, heaped slaked lime, the
//                                                               box and wheel crusted white
//  a  sf_stone_tub       a stone soak tub                60 x 25  a single hewn stone tub of tan liquor (22 high), a hide's wet corner over the
//                                                               rim, wet band and tide line, an iron cramp over an old crack, a bung
//  a  sf_paddle_cistern  dye paddles in a lead cistern   56 x 72  a cast lead cistern (20) of woad rinse, two dye paddles leaning out of it
//                                                               stained to the dip line, a third laid across its rim
//  a  sf_dye_kettle      a dye kettle on a trivet        44 x 46  a bellied copper kettle (verdigris only at the rim) of woad on an iron trivet
//                                                               over a bark fire in a ring of stones (flames), a stained stirring stick
//  b  sf_hide_bundles    salted hide bundles             58 x 26  three folded hides, hair out, roped crosswise, leg flaps showing, wet salt,
//                                                               on two skids
//  b  sf_leather_rolls   rolls of curried leather        46 x 33  three rolls ends-on in a pyramid on a chock (spiral ends, grain dark, flesh
//                                                               buff) and one stood on end, tied with thongs
//  b  sf_hide_horse      a hide horse                    46 x 32  a saddle-topped wooden horse (top 30) on splayed legs with a tanned hide over it,
//                                                               leg flaps and tail hanging
//  b  sf_knife_rack      the beamsman's knife rack       40 x 46  a standing rack with pegs holding two-handled fleshing, unhairing and
//                                                               scudding knives level, a whetstone in an oil trough on its foot shelf
//  b  sf_last_stand      a cordwainer's last stand       42 x 38  an iron three-footed hobbing last on an oak post in a squared block on legs,
//                                                               a box of wooden lasts and an offcut beside it
//  b  sf_peg_bin         a stretcher-peg bin             38 x 32  a plank bin of split ash stretching pegs, heads up, a beetle (mallet) leant on
//                                                               it, a coil of cord on a corner post
//  c  sf_skein_baskets   skein baskets                   48 x 27  a tall randed withy basket of madder and woad skeins (twisted ends over the
//                                                               rim) and a low maund of undyed skeins
//  c  sf_indigo_board    woad cakes drying               64 x 31  a slatted board on two trestles (top 28) with rows of square woad cakes and
//                                                               balls drying, a cake mould, blue-stained edge
//  c  sf_madder_rack     madder roots on a rack          38 x 48  a three-shelf slatted drying rack of madder roots, the tangled red-brown
//                                                               roots in tied bunches hanging over the slats
//  c  sf_skein_horse     a skein drying horse            64 x 62  two footed posts and a rail at 58: twisted hanks of madder, woad, weld and
//                                                               undyed wool drying, drips under them
//  c  sf_wringing_post   a dyer's wringing post          32 x 60  an oak post in a stone socket, an iron hook at 44, a skein looped over it and
//                                                               wrung tight by a stick, the post stained below, a stone gully at its foot
//  c  sf_fleece_hurdle   washed fleeces on a hurdle      62 x 32  a slatted hurdle on four legs (top 22) with lumpy washed fleeces drying, locks
//                                                               hanging over the edge
//  c  sf_cloth_press     a dyer's cloth press            42 x 66  an oak frame (sill, two posts, head beam at 58) with an iron screw and a capstan
//                                                               bar pressing a platen on folded dyed cloth between press boards
//  d  sf_bark_cart       a handcart of bark              72 x 48  a two-wheeled handcart (wheel 28 across), stake-rack sides, heaped curled oak
//                                                               bark slabs (grey outer, tan inner), shafts and a prop leg
//  d  sf_bark_quern      a bark quern                    40 x 36  a pair of granite quernstones on a squared oak stand (top 30), a handle peg,
//                                                               bark in the eye, ground bark in a tray under the spout
//  d  sf_sumac_stook     a stook of sumac                34 x 42  leafy sumac branches tied in bundles and stood together to dry, dull red-
//                                                               brown leaf clusters, withy ties, a scoop of crushed leaf
//  d  sf_watch_lantern   a Lantern Watch post lamp       32 x 110 a tarred black post with oxblood bands on a stone foot, a gallows arm and brace,
//                                                               a broad-hooded lantern on a chain, its lowest edge at 88 (flames)
//  d  sf_curfew_board    the Watch's curfew board        30 x 82  a black board with an oxblood border under a gable hood on a post: a painted
//                                                               lantern, a bell and the hour strokes; a Quiet Watch chalk cross over it
//  d  sf_terrace_rail    a terrace-edge rail             72 x 40  coping stones with three iron standards leaded in, a round rail at 38, ball
//                                                               ends, a dye rag over the rail, rust runs
//
// Part A: the vessels (jars, crock, buckets, barrow, tub, cistern, kettle).
import { mk, item, shape, bx, cy, cH, post, beam, boards, pole, cord, strap, nail, stone, run, crust, shade, tide, vessel, fire,
  H, cl, idx, up, dn, WD, EA, BK, I, ST, LS, HL, CP, GL, PO, GD, LM, DP, WT, MS, FC, GB, BN, RB, DT, CU, LT, VG } from './_scenery_kit.mjs';

// ---------------------------------------------------------------- sf_alum_jars
const alumJars = () => mk(46, 26, (img) => {
  // jar A (back): tall, buff salt glaze, its shoulder dipped in brown glaze; a wooden lid with a knob in its neck
  const A = vessel(img, 12, [[4, 4], [5, 5], [6, 4], [7, 5], [9, 7], [12, 8], [19, 8], [23, 7], [25, 6]], GB, 2);
  for (let y = 4; y < 26; y++) for (let x = 0; x < 30; x++) { if (A.get(x, y) !== 1) continue; const dip = 11 + (H(x >> 1, 3, 9) > 0.6 ? 2 : 0) + ((x === 7 || x === 8) ? 3 : 0) + ((x === 15 || x === 16) ? 2 : 0); if (y < dip) img.px(x, y, idx(WD, 2 + (x > 14 ? 1 : x < 8 ? -1 : 0) + (y === 4 ? 1 : 0) + (x === 16 || x === 17 ? 1 : 0))); }
  for (let x = 8; x < 17; x++) img.px(x, 3, WD[x > 13 ? 4 : 3]); for (let x = 7; x < 18; x++) img.px(x, 2, WD[x > 13 ? 5 : 4]); img.px(11, 1, WD[4]); img.px(12, 1, WD[5]); img.px(11, 0 + 1, WD[4]);
  // jar B (front): middling, grey glaze, a leather cap tied over its mouth with cord, the cap's skirt ragged under the tie
  vessel(img, 27, [[8, 5], [9, 6], [11, 5], [12, 6], [14, 8], [18, 9], [22, 8], [25, 6]], GB, 2);
  for (let x = 21; x < 34; x++) img.px(x, 25, GB[0]);
  for (let j = 0; j < 5; j++) { const hw = j === 0 ? 4 : 6 + (j > 2 ? 1 : 0); for (let x = Math.round(27 - hw); x < Math.round(27 + hw); x++) img.px(x, 6 + j, idx(LT, 3 + (j === 0 ? 1 : 0) + (x > 29 ? 1 : x < 24 ? -1 : 0))); }
  for (const x of [20, 23, 27, 31, 33]) { img.px(x, 11, LT[2]); img.px(x + 1, 11, LT[3]); img.px(x, 12, LT[2]); }
  for (let x = 21; x < 34; x++) img.px(x, 10, (x >> 1) % 2 ? RB[3] : RB[2]); img.px(33, 11, RB[2]); img.px(34, 12, RB[3]); img.px(34, 13, RB[2]);
  // jar C (front right): small and open, alum crystals heaped over its rim in angular lumps, a white crust run down its lit side
  vessel(img, 39, [[14, 5], [15, 6], [16, 5], [18, 6], [22, 6], [25, 5]], GB, 3);
  for (const [x, y, w, h] of [[35, 11, 3, 3], [37, 10, 3, 4], [40, 11, 3, 3], [38, 9, 2, 2], [42, 12, 2, 2]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === 0 ? (i === w - 1 ? BN[3] : LM[4]) : i === w - 1 ? LM[3] : BN[2]);
  crust(img, 40, 15, 5, 8, 7, 0.55, [BN[1], BN[2], LM[4]]);
  // a wooden scoop leant on jar C's right
  pole(img, 44, 13, 42, 24, WD, 3, 2); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(41 + i, 23 + j - 1, WD[j === 0 ? 4 : 2]);
  // salt-glaze marks: a potter's stamp on jar A, a chip at jar B's foot
  img.px(5, 16, GB[1]); img.px(6, 16, GB[1]); img.px(5, 17, GB[1]); img.px(6, 17, GB[3]);
  return []; });

// ---------------------------------------------------------------- sf_liquor_crock
const liquorCrock = () => mk(44, 42, (img) => {
  stone(img, 3, 37, 34, 5, LS, 3, { seed: 3, tool: false });
  // the crock: terracotta, a lead glaze poured down from the rim in tongues, two lug handles on the shoulder
  const S = vessel(img, 19, [[15, 12], [17, 12], [18, 11], [20, 13], [24, 14], [29, 14], [33, 12], [36, 10], [37, 9]], HL, 5);
  for (let y = 18; y < 30; y++) for (let x = 0; x < 44; x++) { if (S.get(x, y) !== 1) continue; const tongue = 22 + Math.round(2.5 * Math.sin(x * 0.9 + 1) + (H(x >> 1, 2, 4) > 0.6 ? 3 : 0)); if (y < tongue) { const u = (x - 5) / 28; img.px(x, y, WD[cl(3 + (u > 0.58 ? 1 : u < 0.2 ? -1 : 0) + (u > 0.8 ? 1 : 0) - (u > 0.93 ? 2 : 0), 0, 5)]); } }
  for (const [x, d] of [[4, -1], [33, 1]]) for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { if (j > 0 && j < 3 && i === 1) continue; img.px(x + i, 19 + j, WD[cl(3 + d + (j === 0 ? 1 : 0), 0, 5)]); }
  // the rim seen a little from above: the far lip, the brimming liquor with a dull sheen, the near rolled lip
  for (let x = 9; x < 30; x++) img.px(x, 13, HL[x > 22 ? 6 : 5]);
  for (let x = 8; x < 31; x++) { img.px(x, 14, x > 18 && x < 24 ? WD[2] : EA[2]); }
  for (let x = 7; x < 32; x++) { img.px(x, 15, x > 21 ? HL[7] : HL[6]); img.px(x, 16, HL[5]); }
  // tan liquor run down the poured side, a dark ring on the slab
  run(img, 26, 17, 9, EA, 3); run(img, 29, 18, 13, EA, 3, { lean: true }); run(img, 23, 17, 5, EA, 3);
  for (let x = 24; x < 36; x++) img.px(x, 37, x < 33 ? EA[3] : LS[4]);
  // the dipper: a long ash handle hooked over the rim by a notch, its copper cup under the liquor
  pole(img, 26, 14, 39, 1, WD, 4, 2); img.px(25, 15, WD[2]); img.px(26, 15, WD[3]); img.px(38, 1, WD[5]); img.px(39, 1, WD[4]);
  for (let j = 3; j < 7; j++) img.px(37 - (j - 3), j + 2, up(img.get(37 - (j - 3), j + 2), 0));
  return []; });

// ---------------------------------------------------------------- sf_leather_buckets
const leatherBuckets = () => mk(40, 21, (img) => {
  // bucket of lime: sewn, tarred leather flaring to a welted foot, a rolled rim, a rope bail
  const L = vessel(img, 11, [[5, 7], [7, 7], [12, 7.5], [17, 8], [19, 8.5], [20, 8.5]], LT, 2);
  for (let x = 3; x < 20; x++) { img.px(x, 5, LT[x > 13 ? 4 : 3]); img.px(x, 6, LT[x > 13 ? 3 : 2]); img.px(x, 18, LT[1]); }
  for (let y = 8; y < 18; y++) if (y % 3 !== 2) { img.px(15, y, GB[1]); }                         // the sewn seam
  for (let x = 4; x < 19; x++) img.px(x, 4, x > 12 ? LM[4] : LM[3]); for (let x = 6; x < 16; x++) img.px(x, 3, x > 10 ? LM[4] : LM[3]); img.px(9, 2, LM[3]); img.px(10, 2, LM[4]);
  crust(img, 4, 7, 13, 6, 3, 0.4, [LM[2], LM[3], LM[4]]); run(img, 6, 7, 6, LM, 3); run(img, 16, 7, 4, LM, 3);
  cord(img, 3, 5, 19, 5, RB, 2, -6);
  // bucket of bate (dung liquor): shorter, its brown mash heaped, a paddle stood in it
  vessel(img, 29, [[9, 6.5], [11, 6.5], [15, 7], [19, 7.5], [20, 7.5]], LT, 2);
  for (let x = 23; x < 36; x++) { img.px(x, 9, LT[x > 31 ? 4 : 3]); img.px(x, 10, LT[x > 31 ? 3 : 2]); img.px(x, 18, LT[1]); }
  for (let y = 12; y < 18; y++) if (y % 3 !== 1) img.px(32, y, GB[1]);
  for (let x = 24; x < 35; x++) img.px(x, 8, x > 30 ? DT[3] : DT[2]); for (let x = 26; x < 33; x++) img.px(x, 7, DT[x > 29 ? 3 : 2]);
  pole(img, 31, 8, 37, 1, WD, 3, 2); img.px(36, 1, WD[5]); img.px(37, 1, WD[4]); img.px(36, 2, WD[4]);
  // a lime splash level on the floor between them
  for (let x = 17; x < 25; x++) img.px(x, 20, x % 4 === 0 ? LM[2] : LM[3]);
  return []; });

// ---------------------------------------------------------------- sf_lime_barrow
const limeBarrow = () => mk(70, 31, (img) => {
  // the near shaft and leg go under the box, the far shaft a step darker above it
  pole(img, 22, 21, 68, 15, WD, 2, 2); pole(img, 19, 23, 66, 18, WD, 3, 3);
  for (let i = 0; i < 4; i++) { img.px(64 + i, 17 + (i > 1 ? 1 : 0), WD[i > 1 ? 5 : 4]); }
  post(img, 46, 21, 3, 9, WD, 3, { seed: 2 }); strap(img, 44, 29, 7, 2, 2, I);
  // the box: plank sides, the front raked over the wheel, iron corner straps; its top at 24
  shape(img, (s) => s.poly([[11, 7], [52, 7], [49, 22], [19, 22]], 1), { 1: bx(WD, 3) });
  boards(img, 14, 8, 37, 14, WD, 3, 5, { seed: 6 }); for (let y = 8; y < 22; y++) { const xl = Math.round(11 + (y - 7) * 8 / 15); for (let x = xl; x < 14 + (y > 8 ? 0 : 0); x++) img.px(x, y, WD[2]); for (let x = 50 - Math.round((y - 7) * 3 / 15); x < 52 - Math.round((y - 7) * 3 / 15); x++) img.px(x, y, WD[4]); }
  for (let x = 11; x < 53; x++) img.px(x, 7, WD[5]);
  strap(img, 24, 7, 2, 15, 3); strap(img, 41, 7, 2, 15, 3); for (const y of [10, 17]) { nail(img, 24, y); nail(img, 41, y); }
  // the slaked lime heaped in it: lumps lit on their upper right, the heap peaking toward the back
  for (let x = 13; x < 51; x++) { const u = (x - 13) / 38, hh = Math.round(1 + 5 * Math.sin(u * Math.PI) ** 0.7 + 1.2 * Math.sin(x * 0.7)); for (let j = 0; j < hh; j++) { const lump = H(x >> 2, (7 - j) >> 1, 5), t = 2 + (j === hh - 1 ? 2 : 0) + (lump > 0.6 ? 1 : lump < 0.2 ? -1 : 0) + (((x >> 2) % 2 === 0) && j === hh - 2 ? 0 : 0); img.px(x, 6 - j, LM[cl(t, 0, 4)]); } }
  // white crust slopped over the lip and down the boards, and on the wheel
  crust(img, 14, 8, 36, 5, 11, 0.45); run(img, 20, 8, 7, LM, 3); run(img, 33, 8, 10, LM, 3); run(img, 45, 8, 5, LM, 3);
  // the wheel: three oak boards dowelled, two battens, an iron tyre and an iron-bound hub; fork irons up to the box
  const cxw = 10, cyw = 22, r = 8;
  for (let y = cyw - r; y <= cyw + r; y++) for (let x = cxw - r; x <= cxw + r; x++) { const d = Math.hypot(x + 0.5 - cxw, y + 0.5 - cyw); if (d > r + 0.3) continue; const l = (x + 0.5 - cxw) * 0.6 - (y + 0.5 - cyw) * 0.8;
    if (d > r - 1.3) img.px(x, y, I[cl(2 + (l > 3 ? 2 : l > 0 ? 1 : l < -4 ? -1 : 0), 0, 5)]); else { const brd = Math.floor((x - (cxw - r) + 1) / 6); img.px(x, y, (x - (cxw - r) + 1) % 6 === 0 ? WD[1] : idx(WD, 3 + (brd === 2 ? 1 : brd === 0 ? -1 : 0) + (Math.abs(y - (cyw - 3)) < 1 || Math.abs(y - (cyw + 3)) < 1 ? 1 : 0))); } }
  for (let x = cxw - 1; x <= cxw + 1; x++) for (let y = cyw - 1; y <= cyw + 1; y++) img.px(x, y, I[x > cxw || y < cyw ? 4 : 2]);
  pole(img, cxw + 1, cyw - 1, 19, 16, I, 3, 2);
  crust(img, cxw - 6, cyw - 6, 10, 5, 4, 0.35);
  return []; });

// ---------------------------------------------------------------- sf_stone_tub
const stoneTub = () => mk(60, 25, (img) => {
  // one hewn block, a chamfered lip, tool marks; seen a little from above: the far lip, brimming liquor, the near lip
  stone(img, 1, 4, 57, 21, LS, 3, { seed: 8 });
  for (let x = 3; x < 56; x++) img.px(x, 2, LS[x > 40 ? 6 : 5]); for (let x = 2; x < 57; x++) img.px(x, 3, x > 30 && x < 38 ? WD[2] : EA[2]);
  for (let x = 1; x < 58; x++) { img.px(x, 4, LS[x > 44 ? 7 : 6]); img.px(x, 5, LS[5]); }
  // the wet band where it slops (a hard step darker) and the tide line under it
  shade(img, 1, 6, 57, 6, -1, (x, y) => y < 9 + Math.round(2 * Math.sin(x * 0.35)) + (x > 30 ? 1 : 0)); tide(img, 2, 11, 55);
  run(img, 9, 6, 8, EA, 3); run(img, 22, 6, 12, EA, 3, { lean: true }); run(img, 50, 6, 7, EA, 3);
  // an old crack with an iron cramp leaded over it
  for (let j = 0; j < 12; j++) img.px(37 + (j > 5 ? 1 : 0) + (j > 9 ? 1 : 0), 12 + j, LS[1]); strap(img, 34, 15, 8, 2, 3); img.px(34, 17, I[1]); img.px(41, 17, I[1]); img.px(34, 14, LS[5]); img.px(41, 14, LS[5]);
  // a hide's wet corner hauled over the near lip: hair side out, a leg flap at its foot
  shape(img, (s) => s.poly([[13, 3], [28, 3], [29, 6], [27, 13], [25, 17], [23, 20], [20, 17], [16, 14], [14, 9]], 1), { 1: bx(DT, 2, { hi: 1 }) });
  for (let y = 6; y < 19; y += 2) for (let x = 15; x < 28; x++) if (img.get(x, y) === DT[2] && ((x + (y >> 1)) % 4 === 0)) { img.px(x, y, DT[1]); img.px(x, y + 1, DT[1]); }
  for (let x = 14; x < 29; x++) img.px(x, 4, x > 22 ? DT[4] : DT[3]); for (let j = 0; j < 3; j++) img.px(22 + j, 20 + j - 2, DT[2]);
  // the bung at the low end and its dark run; lime bloom at the foot
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(54 + i, 18 + j, WD[j === 0 ? 4 : i === 2 ? 3 : 2]); run(img, 54, 21, 3, EA, 2);
  crust(img, 2, 20, 30, 4, 5, 0.32, [LM[1], LM[2], LM[3]]);
  return []; });

// ---------------------------------------------------------------- sf_paddle_cistern
const paddleCistern = () => mk(56, 72, (img) => {
  const WO = [GL[0], GL[1], GL[2], PO[3], PO[4]];                                           // woad, dull
  // two paddles leaning out of the cistern: oak poles, a crutch grip, stained to the dip line
  for (const [x0, x1, y1, dye, s] of [[19, 7, 1, CP, 1], [33, 46, 6, GL, 2]]) { pole(img, x0, 60, x1, y1, WD, 3, 3); const gx = x1 + (x0 < x1 ? 0 : 0);
    for (let i = -3; i <= 3; i++) img.px(gx + i + 1, y1, WD[i > 0 ? 5 : 4]); for (let i = -3; i <= 3; i++) img.px(gx + i + 1, y1 + 1, WD[i > 0 ? 3 : 2]);
    for (let y = 28 + s * 3; y < 60; y++) for (let x = 0; x < 56; x++) { const c = img.get(x, y); if (c === WD[2] || c === WD[3] || c === WD[4]) { const t = c === WD[4] ? 2 : c === WD[3] ? 1 : 0; const ragged = y < 31 + s * 3 + ((x * 3) % 4); if (!ragged) img.px(x, y, dye[t]); } } }
  // the lead cistern: cast in one, a raised border, two sunk panels with a cast lozenge, white oxide where it weeps
  shape(img, (s) => s.rect(9, 52, 36, 20, 1), { 1: bx(I, 3, { hi: 1 }) });
  for (let x = 9; x < 45; x++) { img.px(x, 52, I[5]); img.px(x, 53, I[4]); img.px(x, 70, I[1]); }
  for (const px of [12, 28]) { for (let y = 56; y < 68; y++) for (let x = px; x < px + 14; x++) img.px(x, y, (y === 56 || x === px) ? I[1] : (y === 67 || x === px + 13) ? I[4] : I[2]);
    for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (Math.abs(i) + Math.abs(j) <= 3) img.px(px + 7 + i, 61 + j, Math.abs(i) + Math.abs(j) === 3 ? (i + -j > 0 ? I[4] : I[1]) : I[3]); }
  crust(img, 10, 63, 16, 6, 9, 0.35, [BN[0], BN[1], BN[2]]);
  // the woad rinse brimming, seen a little from above
  for (let x = 10; x < 44; x++) { img.px(x, 50, I[4]); img.px(x, 51, x > 30 && x < 36 ? WO[2] : WO[1]); }
  // redraw the poles where they stand in front of the far lip, then the third paddle laid across the rim, its stained blade over the rinse
  for (const [x0, x1, y1] of [[19, 7, 1], [33, 46, 6]]) { const t = (50 - 60) / (y1 - 60), x = Math.round(x0 + (x1 - x0) * t); for (let i = 0; i < 3; i++) img.px(x + i, 50, idx(x0 < x1 ? GL : CP, 1 + (i === 2 ? 1 : 0))), img.px(x + i, 51, idx(x0 < x1 ? GL : CP, i === 2 ? 1 : 0)); }
  pole(img, 1, 50, 24, 48, WD, 3, 2); for (let j = 0; j < 5; j++) for (let i = 0; i < 18; i++) { const tip = i > 14 ? (j === 0 || j === 4 ? 1 : 0) : 0; if (tip) continue; img.px(24 + i, 46 + j, idx(CP, 1 + (j === 0 ? 1 : j === 4 ? -1 : 0) + (i > 12 && j < 2 ? 1 : 0))); }
  for (let j = 0; j < 2; j++) img.px(1, 50 + j, WD[2]); img.px(41, 51, CP[0]); img.px(41, 52, CP[0]);
  return []; });

// ---------------------------------------------------------------- sf_dye_kettle
const dyeKettle = () => mk(44, 46, (img) => {
  // the trivet's back leg behind the fire, the fire in its stone ring
  pole(img, 21, 31, 21, 43, I, 2, 2);
  const f = fire(img, 20, 46, 18);
  // trivet: an iron ring and two splayed front legs with turned-out feet
  pole(img, 9, 31, 4, 44, I, 3, 2); pole(img, 31, 31, 36, 44, I, 3, 2); img.px(2, 45, I[2]); img.px(3, 45, I[3]); img.px(37, 45, I[4]); img.px(38, 45, I[3]);
  // the kettle: hammered copper, sooted at the belly, verdigris only along the rim; two iron ear rings
  const K = vessel(img, 20, [[14, 11], [15, 12], [17, 12], [20, 13], [24, 13.5], [28, 12], [31, 9], [33, 6]], CU, 2);
  for (let y = 27; y < 34; y++) for (let x = 0; x < 44; x++) if (K.get(x, y) === 1 && H(x >> 1, y >> 1, 6) < 0.25 + (y - 27) * 0.12) img.px(x, y, dn(img.get(x, y), 1));
  for (let y = 18; y < 26; y += 3) for (let x = 10; x < 31; x += 5) { const X = x + (y % 2) * 2; if (K.get(X, y) === 1) { img.px(X, y, up(img.get(X, y), 1)); img.px(X + 1, y, up(img.get(X + 1, y), 1)); } }
  for (let x = 7; x < 34; x++) { img.px(x, 14, x > 24 ? CU[4] : CU[3]); img.px(x, 15, x > 26 ? CU[3] : CU[2]); }
  for (const x of [9, 10, 15, 16, 17, 22, 23, 29, 30]) img.px(x, 15, x === 16 || x === 29 ? VG[1] : VG[0]); img.px(16, 14, VG[1]); img.px(30, 14, VG[2]);
  for (let x = 9; x < 32; x++) img.px(x, 13, x > 18 && x < 24 ? GL[2] : GL[1]); img.px(13, 13, CU[3]); img.px(14, 13, CU[3]);
  for (const [x, d] of [[5, -1], [33, 1]]) { img.px(x, 17, I[3 + d]); img.px(x + 1, 16, I[3]); img.px(x + 2, 17, I[3 + d]); img.px(x, 18, I[2 + d]); img.px(x + 2, 18, I[3 + d]); img.px(x + 1, 19, I[2]); }
  // the trivet ring over the kettle's belly
  for (let x = 7; x < 34; x++) { img.px(x, 30, I[x > 24 ? 4 : 3]); img.px(x, 31, I[2]); }
  // a stirring stick leant in it, stained woad below where it sits in the bath
  pole(img, 27, 14, 39, 1, WD, 4, 2); for (let s = 0; s < 4; s++) { img.px(27 + s, 14 - s, GL[2]); img.px(28 + s, 14 - s, GL[3]); }
  return [f]; });

export const ITEMS = [
  item('sf_alum_jars', 'Mordant jars of alum: three salt-glazed stoneware jars (24, 19 and 12 tall), one lidded, one capped in leather tied with cord, one open with alum crystals heaped over its rim and a white crust down its side, a scoop leant on it', alumJars),
  item('sf_liquor_crock', 'A big two-lugged terracotta crock of tan liquor (24 tall on a slab), lead glaze poured down from its rim, brimming dark liquor, a long ash dipper hooked over the lip, liquor runs down the poured side', liquorCrock),
  item('sf_leather_buckets', 'Two sewn and tarred leather buckets (17 and 14): white lime under a rope bail with splashes down its side, brown bate with a paddle stood in it; a lime splash between them', leatherBuckets),
  item('sf_lime_barrow', 'A box barrow of slaked lime: plank box with its top at 24, raked over a plank-built iron-tyred wheel, two shafts and a leg, lime heaped in it and crusted white over the lip and the wheel', limeBarrow),
  item('sf_stone_tub', 'A hewn stone soak tub (22 high) brimming with tan liquor: a wet band and tide line, liquor runs, an iron cramp over an old crack, a bung, lime bloom at the foot, a hide\'s wet corner hauled over the lip', stoneTub),
  item('sf_paddle_cistern', 'A cast lead cistern (20 high, raised panels, white oxide) of woad rinse; two dye paddles with crutch grips lean out of it stained to the dip line (madder, woad), a third laid across its rim with its madder blade over the bath', paddleCistern),
  item('sf_dye_kettle', 'A bellied copper dye kettle of woad (verdigris only along the rim, sooted belly) on an iron trivet over a split-oak and bark fire in a ring of stones, a stained stirring stick leant in it', dyeKettle),
];
