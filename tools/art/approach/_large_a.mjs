// THE CASTLE APPROACH, LARGE SHOWPIECES (7) and EXTRAS (21): the LARGE builder's roster. Scale to Straker (64): pavise 44..48 tall, halberd 76,
// crossbow stock at 44, brazier bowl rim at 34, toll bar at 36..40, gibbet cage 46 hung clear at 88+, milestone shaft a single basalt prism.
//  lg_pavise_rack       ~176x80  a timber rack on cyclopean footing stones: four blood-red pavises leaning on its rail (one black with red horns, one
//                                 shot through), a fifth stood edge-on on its own prop leg so the prop is seen; iron flame-horn finials, spent bolts
//  lg_windlass_crossbow ~124x80  a heavy crossbow (stock at 44) in an iron yoke on a braced trestle, just spanned: the English windlass on the butt, its
//                                 cords to the claw on the string, the trigger lever, a bolt in the groove; a box of red-fletched bolts on the ground
//  lg_milestone_shrine  ~68x104  one dressed basalt prism on two cyclopean steps: a round-headed niche with a bronze bell on a staple and its pull cord,
//                                 the mile cut in a tablet (III), the flame horns cut above, a gabled cap; travellers' pebbles and a thorn sprig
//  lg_brazier_halberds  ~120x84  a guard fire: an iron fire bowl with vents and ring handles on a basalt stub (rim 34, coals, flames), a stand of three
//                                 halberds blades up and one empty loop, a kettle hat on a peg, a poker, billets stacked end-on
//  lg_toll_bar          ~196x76  a counterweighted toll bar: a cyclopean pier with an iron fork, the bar banded red and black, an iron basket of
//                                 basalt stones on the short arm with a pull chain, its tip locked in a crutch post, a coffer on a stub
//  lg_gibbet_cage       ~96x176  an empty gibbet: a banded post in a cairn, a braced arm, a sheave at its end and one at the post, the chain down to
//                                 a winch drum with crank and pawl; a strap cage (46) hung with its foot at 90
//  lg_broken_cart       ~196x72  a supply cart on the switchback: its front wheel shed (leaning on a boulder, two spokes snapped), the bed nosed down
//                                 onto the axle stump, sacks slid out (one split), a cask, a bundle of bolts, the shaft on the road, a chock stone
// EXTRAS (prefix ex_): decals (10) lichen_streaks, frost_rime, brazier_scorch, paint_flaking, cart_ruts, drill_holes, spike_rust, flamehorn_mark,
//   bird_lime, water_stain | trims (5) gate_passage_frame (72 x 42 opening, black rock-faced voussoirs), cyclopean_coping_end, spiked_coping,
//   kerb_bollard, banner_rod_bracket | columns (4) basalt_prism (120), cyclopean_pier (112), banner_pole (128, a hung banner), gallery_post (122, a
//   brazier cradle) | lights (2) wall_brazier (a cresset on a forged bracket), storm_lantern_crook (a horn lantern on a timber crook in a cairn)
import { mk, lg, Img, Shape, idx, hash, E, ST, DP, LS, I, WD, BK, CP, BL, LF, GR, FL, BZ, HM, RB, BAS, CYC, H, cl, P, hl, vl, rc, over, shift, shade,
  prism, prismRun, cyclo, rockFace, timber, strap, rivet, rod, chain, chainLine, rope, pulley, hook, flameHorns, banner, thorn, scree, halberd, pavise, wheel,
  sack, spill, coals, stone, incise, tilted, billets, kettleHat, bolt, paviseLean, boltIn, coil } from './_large_kit.mjs';

// iron finial in the shape of the mark, forged from flat bar (dark iron, the moon on its right edges)
const finial = (img, cx, yb, sz = 8) => flameHorns(img, cx, yb, sz, (x, y, e, f) => img.px(x, y, e === 'r' || e === 't' ? I[4] : f ? I[2] : I[3]));

// ---------------------------------------------------------------- 1 the pavise rack
const pavRack = () => mk(178, 82, (img) => {
  const FY = 81;
  // the frame: three footing stones, a sill, three posts, a rail the shields lean on, a cap beam with a weather board, knee braces
  for (const [x, w, s] of [[2, 15, 1], [64, 17, 2], [128, 16, 3]]) stone(img, x, FY - 6, w, 6, { seed: s * 7 });
  timber(img, 2, FY - 12, 146, 6, { seed: 3, b: 2 });
  for (const x of [5, 71, 137]) { timber(img, x, FY - 67, 6, 56, { seed: x, vert: true }); strap(img, x, FY - 22, 6, 3, { rivets: false }); }
  timber(img, 5, FY - 47, 138, 4, { seed: 9, b: 1 });
  for (const x0 of [11, 77]) { rod(img, x0, FY - 55, x0 + 10, FY - 63, WD, 2, 3); rod(img, x0 + 59, FY - 55, x0 + 49, FY - 63, WD, 2, 3); }
  timber(img, 1, FY - 69, 148, 6, { seed: 4, b: 2 }); for (let i = 0; i < 150; i++) { img.px(i, FY - 71, WD[3]); img.px(i, FY - 70, WD[i > 146 ? 3 : 2]); }
  for (const x of [7, 73, 139]) { rivet(img, x, FY - 67); }
  finial(img, 8, FY - 72, 9); finial(img, 140, FY - 72, 9);
  // two spent bolts shot into the cap beam, a hook with a coil of rope
  for (const [x, y] of [[40, FY - 66], [101, FY - 65]]) { for (let i = 0; i < 8; i++) img.px(x - i, y - (i >> 2), i < 5 ? WD[3 + (i & 1)] : CP[2 - (i & 1)]); img.px(x + 1, y, DP[0]); }
  hook(img, 120, FY - 63); coil(img, 122, FY - 57, 9, 12);
  // the pavises: on the ground in front of the rack, leaning on the rail; one black with red horns, one shot through, the newest unworn
  pavise(img, 9, FY - 49, 26, 46, { seed: 2, wear: 4 });
  pavise(img, 35, FY - 48, 25, 45, { seed: 5, wear: 2, bolt: [18, 12] });
  pavise(img, 78, FY - 49, 26, 46, { seed: 8, wear: 3, R: E.iron, b: 2, dev: CP });
  pavise(img, 104, FY - 49, 26, 46, { seed: 11, wear: 1 });
  // the fifth, its head split off, leans on the end post
  paviseLean(img, 150, FY + 1, -0.17, 26, 46, { seed: 14, wear: 5, broken: true });
  // grit at the feet, a thorn tuft, a bolt fallen on the road
  scree(img, 0, FY + 1, 12, 3, { seed: 4 }); scree(img, 128, FY + 1, 20, 2, { seed: 6 }); thorn(img, 170, FY, 15, { seed: 3, stems: 3 });
  bolt(img, 63, FY - 1, -1, 15);
});

export const ITEMS = [
  lg('lg_pavise_rack', 'A pavise rack: a timber frame on cyclopean footing stones with iron flame-horn finials, four tall blood-red pavises (one black with red horns, one shot through with a bolt) leaning on its rail, a fifth stood edge-on on its prop leg', 'floor', pavRack),
];
