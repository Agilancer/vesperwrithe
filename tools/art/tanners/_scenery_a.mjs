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
//  a  sf_paddle_cistern  dye paddles in a lead cistern   56 x 72  a cast lead cistern (20) of woad rinse: one paddle standing in it stained woad,
//                                                               one laid across its rim (madder blade), one leant on its end blade-down (weld)
//  a  sf_dye_kettle      a dye kettle on a trivet        44 x 46  a bellied copper kettle (verdigris only at the rim) of woad on an iron trivet
//                                                               over a bark fire in a ring of stones (flames), a stained stirring stick
//  b  sf_hide_bundles    salted hide bundles             58 x 26  three folded hides, hair out, roped crosswise, leg flaps showing, wet salt,
//                                                               on two skids
//  b  sf_leather_rolls   rolls of curried leather        40 x 32  four rolls stood on end (black, russet, tan, buff), ragged lapped tops, tied
//                                                               with thongs
//  b  sf_hide_horse      a hide horse                    50 x 33  a saddle-backed horse (top 31) on splayed legs, a hair-on cow hide thrown over
//                                                               it to drain, the hind end slumped to the floor, tail and switch
//  b  sf_knife_rack      the beamsman's knife rack       40 x 46  a standing rack with pegs holding two-handled fleshing, unhairing and
//                                                               scudding knives level, a whetstone in an oil trough on its foot shelf
//  b  sf_last_stand      a cordwainer's last stand       54 x 38  an iron stem in an iron-bound block on legs holding a boot being lasted (tacks,
//                                                               a pale sole), hammer and awl on the block, a stood boot and a tipped one beside
//  b  sf_peg_bin         a stretcher-peg bin             38 x 32  a plank bin of split ash stretching pegs, heads up, a beetle (mallet) leant on
//                                                               it, a coil of cord on a corner post
//  c  sf_skein_baskets   skein baskets                   48 x 27  a tall randed withy basket of madder and woad skeins (twisted ends over the
//                                                               rim) and a low maund of undyed skeins
//  c  sf_indigo_board    woad cakes drying               64 x 31  a slatted board on two trestles (top 28) with rows of square woad cakes and
//                                                               balls drying, a cake mould, blue-stained edge
//  c  sf_madder_rack     madder roots on a rack          38 x 48  a three-shelf slatted rack, bunches of long red-brown madder root lying on each
//                                                               shelf, tied round the middle (nothing hangs under a shelf)
//  c  sf_skein_horse     a skein drying horse            64 x 62  two footed posts and a rail at 58: twisted hanks of madder, woad, weld and
//                                                               undyed wool drying, drips under them
//  c  sf_wringing_post   a dyer's wringing post          36 x 60  an oak post in a stone socket, an iron hook at 44, a woad skein looped over it
//                                                               and wrung tight by a stick, blue runs down the post into a stone gully
//  c  sf_fleece_hurdle   washed fleeces on a hurdle      62 x 32  a slatted hurdle on four legs (top 22) with lumpy washed fleeces drying, locks
//                                                               hanging over the edge
//  c  sf_cloth_press     a dyer's cloth press            42 x 66  an oak frame (sill, two posts, head beam at 58) with an iron screw and a capstan
//                                                               bar pressing a platen on folded dyed cloth between press boards
//  d  sf_bark_cart       a handcart of bark              72 x 48  a two-wheeled handcart (wheel 28 across), stake-rack sides, heaped curled oak
//                                                               bark slabs (grey outer, tan inner), shafts and a prop leg
//  d  sf_bark_quern      a bark quern                    42 x 38  two granite quernstones (drums seen from a little above: the eye, a handle peg)
//                                                               on a squared oak stand, bark meal squeezed from the seam, a spout to a tray
//  d  sf_sumac_sack      a sack of sumac                 42 x 36  an open hessian sack of crushed sumac leaf, the mouth rolled into a collar,
//                                                               a scoop stuck in, a merchant's mark, a drift spilled at its foot
//  d  sf_watch_lantern   a Lantern Watch post lamp       32 x 110 a tarred black post with oxblood bands on a stone foot, a gallows arm and brace,
//                                                               a broad-hooded lantern on a chain, its lowest edge at 88 (flames)
//  d  sf_curfew_board    the Watch's curfew board        30 x 82  a black board with an oxblood border under a gable hood on a post: a painted
//                                                               lantern, a bell and the hour strokes; a Quiet Watch chalk cross over it
//  d  sf_terrace_rail    a terrace-edge rail             72 x 40  coping stones with three iron standards leaded in, a round rail at 38, ball
//                                                               ends, a dye rag over the rail, rust runs
//
// Part A: the vessels (jars, crock, buckets, barrow, tub, cistern, kettle).
import { mk, item, shape, bx, cy, cH, ba, fl, post, beam, boards, pole, cord, strap, nail, stone, run, crust, shade, tide, vessel, skein, wheel, fire,
  H, cl, idx, up, dn, Img, WD, EA, BK, I, ST, LS, HL, CP, CPP, GL, PO, GD, GR, LM, CRM, DP, FL, WT, MS, BZ, FC, GB, BN, RB, RG, DT, BT, CU, HLM, LT, VG } from './_scenery_kit.mjs';

// recolour a part of the image from one ramp to another, keeping each pixel's step (a glaze dip, a dye stain): test(x, y) picks the pixels
function dip(img, from, to, d, test) { for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!img.a(x, y) || !test(x, y)) continue; const k = from.indexOf(img.get(x, y)); if (k >= 0) img.px(x, y, idx(to, k + d)); } }

// paint the rest of a piece dx px to the right (a proxy that offsets every px call)
function shifted(img, dx) { return new Proxy(img, { get(t, k) { if (k === 'px') return (x, y, c) => t.px(x + dx, y, c); if (k === 'get') return (x, y) => t.get(x + dx, y); if (k === 'a') return (x, y) => t.a(x + dx, y); const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } }); }

// ---------------------------------------------------------------- sf_alum_jars
const alumJars = () => mk(50, 26, (img) => {
  img = shifted(img, 2);
  // jar A (back): a tall storage jar, grey-buff salt glaze, its shoulder dipped in brown; a wooden bung in its collar
  const A = vessel(img, 9, [[2, 3.5], [4, 3.5], [5, 3], [6, 4], [8, 6.5], [10, 8], [13, 8.5], [20, 8], [23, 7], [25, 6.5]], GB, 1);
  dip(img, GB, WD, 1, (x, y) => A.get(x, y) === 1 && y < 11 + (x === 4 || x === 5 ? 4 : x === 11 || x === 12 ? 3 : x > 14 ? 1 : 0));
  for (let x = 6; x < 13; x++) img.px(x, 2, WD[x > 9 ? 4 : 3]); img.px(8, 1, WD[3]); img.px(9, 1, WD[4]); img.px(10, 1, WD[4]);
  for (let x = 2; x < 17; x++) if (A.get(x, 22) === 1) img.px(x, 22, GB[0]);                                    // the foot ring
  shape(img, (sh) => sh.curve([[3, 5], [0, 6], [-1, 9], [0, 12]], 1, 2, 24), { 1: cy(WD, 2) });                          // a pulled strap handle
  // jar B (front): squat and wide-mouthed, tan stoneware; a leather cap tied over its mouth, the skirt ragged under the cord
  const B = vessel(img, 23, [[10, 6], [11, 6], [12, 5.5], [13, 7], [15, 8.5], [19, 8.5], [23, 7.5], [25, 7]], LS, 3);
  for (let y = 10; y < 26; y++) img.px(15, y, B.get(15, y) === 1 ? LS[1] : img.get(15, y));                    // its shadow edge over jar A
  for (let j = 0; j < 5; j++) { const hw = j === 0 ? 4 : j === 1 ? 6 : 7; for (let x = Math.round(23 - hw); x < Math.round(23 + hw); x++) img.px(x, 7 + j, idx(LT, 2 + (j === 0 ? 1 : 0) + (x > 26 ? 1 : x < 20 ? -1 : 0))); }
  for (const x of [17, 20, 24, 27]) { img.px(x, 12, LT[1]); img.px(x + 1, 12, LT[2]); img.px(x, 13, LT[1]); }
  for (let x = 16; x < 30; x++) img.px(x, 11, (x >> 1) % 2 ? RB[3] : RB[2]); img.px(30, 12, RB[2]); img.px(30, 13, RB[3]); img.px(31, 14, RB[2]);
  // jar C (front right): a small grey jar with a dull blue band, open, alum crystals heaped over its rim, a white crust down its lit side
  const C = vessel(img, 38, [[15, 4.5], [16, 4.5], [17, 4], [18, 5], [20, 5.5], [23, 5], [25, 4.5]], ST, 4);
  for (let x = 32; x < 45; x++) if (C.get(x, 20) === 1) { img.px(x, 20, GL[x > 39 ? 2 : 1]); img.px(x, 21, GL[x > 40 ? 1 : 0]); }
  for (const [x, y, w, h] of [[34, 12, 3, 3], [36, 11, 4, 4], [39, 12, 3, 3], [37, 10, 2, 2], [41, 13, 2, 2]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === 0 ? (i === w - 1 ? BN[3] : BN[2]) : i === w - 1 ? BN[2] : BN[1]);
  crust(img, 40, 16, 4, 7, 7, 0.5, [BN[0], BN[1], BN[2]]);
  // a wooden scoop leant on jar C
  pole(img, 46, 13, 44, 23, WD, 2, 2); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(42 + i, 22 + j, WD[j === 0 ? 3 : i === 3 ? 2 : 1]);
  // salt-glaze pitting in small clusters where the kiln's salt fell, on A's lit side
  for (const [x, y] of [[12, 15], [13, 19], [11, 21]]) { img.px(x, y, GB[2]); img.px(x + 1, y, GB[3]); img.px(x, y + 1, GB[1]); }
  return []; });

// ---------------------------------------------------------------- sf_liquor_crock
const liquorCrock = () => mk(46, 38, (img) => {
  stone(img, 6, 33, 34, 5, ST, 2, { seed: 3, tool: false });
  // a tall ovoid terracotta crock, its shoulder lead-glazed brown in uneven tongues; two lug handles
  const S = vessel(img, 23, [[6, 9.5], [8, 9.5], [9, 9], [10, 11], [13, 13], [18, 14], [24, 13.5], [28, 11], [31, 9], [32, 8.5]], HL, 3);
  dip(img, HL, WD, -1, (x, y) => S.get(x, y) === 1 && y > 8 && y < 16 + (x % 7 === 3 || x % 7 === 4 ? 4 : x % 5 === 0 ? 2 : 0) + (x > 30 ? 1 : 0));
  for (const [x, d] of [[7, -1], [37, 1]]) for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { if (j > 0 && j < 3 && i === 1) continue; img.px(x + i, 11 + j, WD[cl(2 + d + (j === 0 ? 1 : 0), 0, 5)]); }
  // the open mouth seen a little from above: the far lip, the brimming dark liquor with a dull sheen, the near rolled lip
  for (let x = 15; x < 32; x++) img.px(x, 4, HL[x > 26 ? 5 : 4]);
  for (let x = 14; x < 33; x++) img.px(x, 5, x > 24 && x < 29 ? WD[1] : EA[1]);
  for (let x = 13; x < 34; x++) { img.px(x, 6, x > 27 ? WD[4] : WD[3]); img.px(x, 7, WD[2]); }
  // the lid off: a round board lid with a batten, stood on edge against the crock's left side
  shape(img, (sh) => sh.ell(9, 26, 8, 8, 1), { 1: bx(WD, 2, { hi: 1 }) });
  for (let y = 18; y < 35; y++) for (let x = 1; x < 18; x++) if (img.get(x, y) && (x === 6 || x === 12) && Math.hypot(x + 0.5 - 9, y + 0.5 - 26) < 7.6) img.px(x, y, WD[0]);
  beam(img, 3, 24, 13, 3, WD, 3, { seed: 7 }); nail(img, 4, 25, I, 2); nail(img, 13, 25, I, 2);
  // liquor slopped down the lip on the dipping side, a dark ring on the slab
  run(img, 30, 8, 9, EA, 2); run(img, 33, 8, 13, EA, 2, { lean: true }); run(img, 27, 8, 5, EA, 2);
  for (let x = 28; x < 39; x++) img.px(x, 33, EA[2]);
  // a wooden dipper hung by its handle from the right lug on a thong
  img.px(39, 14, RB[2]); img.px(39, 15, RB[3]); pole(img, 39, 16, 39, 25, WD, 3, 2); for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { if (j === 3 && (i === 0 || i === 4)) continue; img.px(37 + i, 26 + j, WD[j === 0 ? 3 : i === 4 ? 2 : i === 0 ? 0 : 1]); }
  return []; });

// ---------------------------------------------------------------- sf_leather_buckets
const leatherBuckets = () => mk(40, 21, (img) => {
  // the lime bucket: sewn and tarred leather, tapering up from a welted foot to a rolled rim; a stiff strap handle riveted at the rim
  vessel(img, 10, [[4, 6.5], [6, 6.5], [12, 7], [17, 7.5], [19, 8], [20, 8]], BT, 1);
  for (let x = 3; x < 18; x++) { img.px(x, 4, BT[x > 12 ? 3 : 2]); img.px(x, 5, BT[x > 12 ? 2 : 1]); }
  for (let x = 2; x < 19; x++) { img.px(x, 18, BT[2]); img.px(x, 19, BT[0]); }
  for (let y = 6; y < 18; y++) { img.px(13, y, BT[3]); img.px(12, y, BT[0]); }                                   // the sewn welt
  for (let y = 8; y < 17; y += 3) { img.px(5, y, BT[2]); img.px(5, y + 1, BT[2]); }                                // a painted mark worn to the leather
  shape(img, (sh) => sh.curve([[3, 5], [4, 2], [10, 1], [16, 2], [17, 5]], 1, 2, 30), { 1: cH(BT, 1) }); nail(img, 2, 5, I, 2); nail(img, 16, 5, I, 2);
  for (let x = 4; x < 17; x++) img.px(x, 3, x > 11 ? LM[3] : LM[2]); for (let x = 7; x < 13; x++) img.px(x, 2, x > 10 ? LM[3] : LM[2]);
  run(img, 15, 6, 8, LM, 2); run(img, 8, 6, 4, LM, 1);
  // the bate bucket: shorter, its brown mash heaped, a paddle stood in it
  vessel(img, 28, [[9, 6], [11, 6], [15, 6.5], [19, 7], [20, 7]], BT, 1);
  for (let x = 22; x < 35; x++) { img.px(x, 9, BT[x > 30 ? 3 : 2]); img.px(x, 10, BT[x > 30 ? 2 : 1]); }
  for (let x = 21; x < 36; x++) { img.px(x, 18, BT[2]); img.px(x, 19, BT[0]); }
  for (let y = 11; y < 18; y++) { img.px(24, y, BT[0]); img.px(25, y, BT[3]); }
  for (let x = 23; x < 34; x++) img.px(x, 8, x > 29 ? DT[3] : DT[2]); for (let x = 25; x < 32; x++) img.px(x, 7, DT[x > 28 ? 3 : 2]);
  pole(img, 30, 8, 36, 1, WD, 3, 2); img.px(35, 1, WD[4]); img.px(36, 1, WD[3]);
  for (let x = 17; x < 24; x++) img.px(x, 20, x % 3 === 0 ? LM[1] : LM[2]);
  return []; });

// ---------------------------------------------------------------- sf_lime_barrow
const limeBarrow = () => mk(70, 31, (img) => {
  // the far shaft (a step darker), the near shaft, the leg
  pole(img, 22, 21, 67, 15, WD, 1, 2); pole(img, 19, 23, 66, 18, WD, 2, 3);
  for (let i = 0; i < 5; i++) img.px(63 + i, 17 + (i > 2 ? 1 : 0), WD[i > 2 ? 4 : 3]);
  post(img, 46, 21, 3, 9, WD, 2, { seed: 2 }); strap(img, 44, 29, 7, 2, 2, I);
  // the box: plank sides, the front raked over the wheel, iron corner straps; its top at 24 over the floor
  shape(img, (s) => s.poly([[11, 7], [52, 7], [49, 22], [19, 22]], 1), { 1: bx(WD, 2) });
  boards(img, 14, 8, 37, 14, WD, 2, 5, { seed: 6 }); for (let y = 8; y < 22; y++) { const xl = Math.round(11 + (y - 7) * 8 / 15); for (let x = xl; x < 14; x++) img.px(x, y, WD[1]); for (let x = 50 - Math.round((y - 7) * 3 / 15); x < 52 - Math.round((y - 7) * 3 / 15); x++) img.px(x, y, WD[3]); }
  for (let x = 11; x < 53; x++) img.px(x, 7, WD[4]);
  strap(img, 24, 7, 2, 15, 2); strap(img, 41, 7, 2, 15, 2); for (const y of [10, 17]) { nail(img, 24, y, I, 2); nail(img, 41, y, I, 2); }
  // slaked lime heaped in it: lumps lit on their upper right, the heap peaking toward the back
  for (let x = 13; x < 51; x++) { const u = (x - 13) / 38, hh = Math.round(1 + 5 * Math.sin(u * Math.PI) ** 0.7 + 0.8 * Math.sin(x * 0.55)); for (let j = 0; j < hh; j++) { const t = 2 + (j === hh - 1 ? 1 : 0) + (u > 0.55 && j > hh - 3 ? 1 : 0) - (u < 0.2 ? 1 : 0) - (j === 0 ? 1 : 0); img.px(x, 6 - j, LM[cl(t, 0, 3)]); } }

  // lime slopped over the lip in crust, a splash on the wheel
  crust(img, 14, 8, 36, 4, 11, 0.5, [LM[1], LM[2], LM[3]]); crust(img, 20, 12, 20, 6, 12, 0.18, [LM[0], LM[1], LM[2]]);
  // a spoked wheel on an iron fork under the box's raked front
  pole(img, 11, 22, 20, 15, I, 2, 2); wheel(img, 10, 22, 8, { n: 6, hub: 2, fw: 2, b: 2, rot: 0.4 });
  crust(img, 4, 14, 10, 4, 4, 0.4, [LM[1], LM[2], LM[3]]);
  return []; });

// ---------------------------------------------------------------- sf_stone_tub
const stoneTub = () => mk(60, 25, (img) => {
  // one hewn block of grey stone, a chamfered lip, pecked tooling; seen a little from above: the far lip, brimming liquor, the near lip
  stone(img, 1, 4, 57, 21, ST, 3, { seed: 8, tool: false });
  for (let j = 7; j < 23; j += 3) for (let i = 3 + (j % 2) * 3; i < 54; i += 6 + Math.floor(H(i, j, 3) * 3)) if (H(j, i, 4) > 0.35) { img.px(1 + i, j, ST[2]); img.px(2 + i, j, ST[2]); img.px(2 + i, j + 1, ST[4]); }
  for (let x = 3; x < 56; x++) img.px(x, 2, ST[x > 40 ? 5 : 4]); for (let x = 2; x < 57; x++) img.px(x, 3, x > 40 && x < 47 ? WD[1] : EA[2]);
  for (let x = 1; x < 58; x++) { img.px(x, 4, ST[x > 44 ? 6 : 5]); img.px(x, 5, ST[4]); }
  // the wet band where it slops (a hard step darker) and the tide line under it; liquor runs
  shade(img, 1, 6, 57, 7, -1, (x, y) => y < 9 + Math.round(2 * Math.sin(x * 0.35)) + (x > 30 ? 1 : 0)); tide(img, 2, 12, 55);
  run(img, 9, 6, 8, EA, 2); run(img, 40, 6, 12, EA, 2, { lean: true }); run(img, 52, 6, 7, EA, 2);
  // an old crack with an iron cramp leaded over it
  for (let j = 0; j < 12; j++) img.px(46 + (j > 5 ? 1 : 0) + (j > 9 ? 1 : 0), 12 + j, ST[1]); strap(img, 43, 15, 8, 2, 3); img.px(43, 17, I[1]); img.px(50, 17, I[1]);
  // a hide hauled over the near lip: the flesh side pale where it folds over, the hair side hanging in a broad ragged skirt, two shanks
  shape(img, (sh) => sh.poly([[9, 2], [35, 2], [36, 5], [35, 10], [37, 13], [36, 15], [33, 14], [31, 18], [27, 17], [25, 21], [22, 21], [21, 17], [17, 16], [14, 13], [10, 15], [8, 13], [10, 9], [9, 5]], 1), { 1: bx(DT, 2, { hi: 0, lo: 1 }) });
  for (let x = 9; x < 36; x++) { img.px(x, 2, FC[x > 28 ? 4 : 3]); img.px(x, 3, FC[x > 28 ? 3 : 2]); img.px(x, 4, FC[1]); }
  for (const [fx, top, bot, k] of [[14, 6, 13, 1], [19, 6, 15, 1], [27, 6, 16, 2], [32, 6, 12, 1]]) for (let y = top; y < bot; y++) { const X = fx + Math.round(Math.sin((y - top) * 0.35) * 0.8 * k); if (img.get(X, y) === DT[2]) { img.px(X, y, DT[1]); if (img.get(X + 1, y) === DT[2]) img.px(X + 1, y, DT[3]); } }
  for (const [x0, y0, w, h] of [[24, 7, 7, 5], [13, 8, 4, 4]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (img.get(x0 + i, y0 + j) === DT[2] && !((i === 0 || i === w - 1) && (j === 0 || j === h - 1))) img.px(x0 + i, y0 + j, DT[3]);
  for (let y = 5; y < 14; y++) { const X = 35 - (y > 10 ? 1 : 0); if (img.a(X, y)) img.px(X, y, DT[4]); }
  // the bung at the low end and its dark run; lime bloom at the foot
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(54 + i, 18 + j, WD[j === 0 ? 3 : i === 2 ? 2 : 1]); run(img, 54, 21, 3, EA, 2);
  crust(img, 2, 20, 18, 4, 5, 0.32, [LM[0], LM[1], LM[2]]);
  return []; });

// ---------------------------------------------------------------- sf_paddle_cistern
const paddleCistern = () => mk(56, 72, (img) => {
  // a dye paddle standing in the bath, leant left: a plain oak pole with a rounded end, stained woad up to the dip line
  pole(img, 21, 58, 9, 6, WD, 3, 3); for (let i = 0; i < 3; i++) img.px(9 + i, 5, WD[i === 2 ? 4 : 3]); shade(img, 9, 12, 6, 9, -1);
  dip(img, WD, GL, -3, (x, y) => x < 26 && y > 37 + ((x * 5) % 3) && y < 60);
  // the lead cistern: cast in one, a raised border, two sunk panels each crossed by a cast rib (no lozenge: nothing like a lock), white oxide where it weeps
  shape(img, (s) => s.rect(9, 52, 36, 20, 1), { 1: bx(I, 2, { hi: 1 }) });
  for (let x = 9; x < 45; x++) { img.px(x, 52, I[4]); img.px(x, 53, I[3]); img.px(x, 70, I[1]); }
  for (const px of [12, 28]) { for (let y = 56; y < 68; y++) for (let x = px; x < px + 14; x++) img.px(x, y, (y === 56 || x === px) ? I[1] : (y === 67 || x === px + 13) ? I[3] : I[2]);
    for (let x = px + 3; x < px + 11; x++) { img.px(x, 61, I[1]); img.px(x, 62, I[3]); } }
  crust(img, 11, 66, 12, 4, 9, 0.45, [BN[0], BN[1], BN[1]]); crust(img, 38, 62, 4, 6, 3, 0.5, [BN[0], BN[1], BN[1]]);
  // the woad rinse brimming, seen a little from above, and the standing paddle where it goes into it
  for (let x = 10; x < 44; x++) { img.px(x, 50, I[3]); img.px(x, 51, x > 32 && x < 38 ? GL[1] : GL[0]); }
  { const x = Math.round(21 + (9 - 21) * (51 - 58) / (6 - 58)); for (let j = 50; j < 52; j++) for (let i = 0; i < 3; i++) img.px(x + i, j, GL[i === 2 ? 1 : 0]); }
  // a second paddle laid across the rim from the left: a round handle, a broad flat blade, its far half stained madder
  pole(img, 1, 50, 22, 49, WD, 3, 2); img.px(1, 50, WD[2]); img.px(1, 51, WD[1]);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 19; i++) { if ((i === 0 || i === 18) && (j === 0 || j === 3)) continue;
    img.px(22 + i, 47 + j, WD[i === 18 ? 4 : j === 0 ? 4 : j === 3 ? 2 : 3]); }
  dip(img, WD, CP, -3, (x, y) => y >= 47 && y <= 50 && x > 30 + ((y * 3) % 2));
  // the third leant against the cistern's end, blade down on the floor in front, handle up over the bath; stained weld
  pole(img, 46, 55, 35, 17, WD, 3, 3); for (let i = 0; i < 3; i++) img.px(35 + i, 16, WD[i === 2 ? 4 : 3]); shade(img, 35, 21, 6, 8, -1);
  for (let y = 54; y < 72; y++) { const c = 47.3 + (y - 55) * 0.29, hw = y < 56 ? 1.5 : y < 58 ? 2.5 : y > 69 ? 2 : 3; const x0 = Math.round(c - hw), x1 = Math.round(c + hw);
    for (let x = x0; x <= x1; x++) { if (y === 71 && (x === x0 || x === x1)) continue; img.px(x, y, WD[x === x0 ? 2 : x >= x1 - (y < 58 ? 0 : 1) ? (x === x1 ? 4 : 3) : y < 58 ? 4 : 3]); } }
  dip(img, WD, RB, -1, (x, y) => y > 59 + ((x * 3) % 2) && x > 42);
  return []; });

// ---------------------------------------------------------------- sf_dye_kettle
const dyeKettle = () => mk(46, 46, (img) => {
  // the trivet's back leg behind the fire, the fire in its stone ring
  pole(img, 22, 31, 22, 43, I, 1, 2);
  const f = fire(img, 21, 46, 22);
  // trivet: two splayed front legs with turned-out feet
  pole(img, 10, 31, 5, 44, I, 2, 2); pole(img, 32, 31, 37, 44, I, 2, 2); img.px(3, 45, I[1]); img.px(4, 45, I[2]); img.px(38, 45, I[3]); img.px(39, 45, I[2]);
  // the kettle: dark hammered copper, a hard soot band on the belly, verdigris only along the rim; two iron ear rings
  const K = vessel(img, 21, [[14, 11], [15, 12], [17, 12], [20, 13], [24, 13.5], [28, 12], [31, 9], [33, 6]], CU, 1, { band: (u) => (u < 0.14 ? -1 : u < 0.6 ? 0 : u < 0.8 ? 1 : u < 0.88 ? 2 : 0) });
  for (let y = 25; y < 34; y++) for (let x = 0; x < 46; x++) if (K.get(x, y) === 1 && y > 27 - ((x >> 1) % 3 === 0 ? 2 : 0)) img.px(x, y, (x > 26 && y < 29) ? CU[1] : CU[0]);
  for (const [x, y] of [[25, 18], [28, 21], [26, 24]]) if (K.get(x, y) === 1) { img.px(x, y, CU[3]); img.px(x + 1, y, CU[2]); }
  for (let x = 8; x < 35; x++) { img.px(x, 14, x > 27 ? CU[3] : CU[2]); img.px(x, 15, x > 26 ? CU[2] : CU[1]); } img.px(30, 14, CU[4]); img.px(31, 14, CU[4]);
  for (const x of [10, 16, 17, 23, 31, 32]) { img.px(x, 15, VG[0]); img.px(x, 14, x === 17 || x === 32 ? VG[1] : VG[0]); }
  for (let x = 10; x < 33; x++) img.px(x, 13, x > 20 && x < 26 ? GL[1] : GL[0]); img.px(14, 13, CU[2]); img.px(15, 13, CU[2]);
  for (const [x, d] of [[6, -1], [34, 1]]) { img.px(x, 17, I[2 + d]); img.px(x + 1, 16, I[3]); img.px(x + 2, 17, I[2 + d]); img.px(x, 18, I[1 + d]); img.px(x + 2, 18, I[2 + d]); img.px(x + 1, 19, I[1]); }
  // the trivet ring round the kettle's belly
  for (let x = 8; x < 35; x++) { img.px(x, 30, I[x > 25 ? 3 : 2]); img.px(x, 31, I[1]); }
  // a stirring stick leant in it, stained woad where it sits in the bath
  pole(img, 28, 14, 41, 1, WD, 3, 2); dip(img, WD, GL, -3, (x, y) => y > 8 && y < 14 && x > 27);
  return [f]; });

export const ITEMS = [
  item('sf_alum_jars', 'Mordant jars of alum: three salt-glazed stoneware jars (24, 19 and 12 tall), one lidded, one capped in leather tied with cord, one open with alum crystals heaped over its rim and a white crust down its side, a scoop leant on it', alumJars),
  item('sf_liquor_crock', 'A big two-lugged terracotta crock of tan liquor (24 tall on a slab), lead glaze poured down from its rim, brimming dark liquor, a long ash dipper hooked over the lip, liquor runs down the poured side', liquorCrock),
  item('sf_leather_buckets', 'Two sewn and tarred leather buckets (17 and 14): white lime under a rope bail with splashes down its side, brown bate with a paddle stood in it; a lime splash between them', leatherBuckets),
  item('sf_lime_barrow', 'A box barrow of slaked lime: plank box with its top at 24, raked over a plank-built iron-tyred wheel, two shafts and a leg, lime heaped in it and crusted white over the lip and the wheel', limeBarrow),
  item('sf_stone_tub', 'A hewn stone soak tub (22 high) brimming with tan liquor: a wet band and tide line, liquor runs, an iron cramp over an old crack, a bung, lime bloom at the foot, a hide\'s wet corner hauled over the lip', stoneTub),
  item('sf_paddle_cistern', 'A cast lead cistern (20 high, raised panels, white oxide) of woad rinse; one paddle stands in the bath stained woad to the dip line, one lies across its rim with a madder-stained blade, one leans on its end blade-down, stained weld', paddleCistern),
  item('sf_dye_kettle', 'A bellied copper dye kettle of woad (verdigris only along the rim, sooted belly) on an iron trivet over a split-oak and bark fire in a ring of stones, a stained stirring stick leant in it', dyeKettle),
];
