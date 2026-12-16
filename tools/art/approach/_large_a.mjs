// THE CASTLE APPROACH, LARGE SHOWPIECES (7) and EXTRAS (21): the LARGE builder's roster. Scale to Straker (64): pavise 44..48 tall, halberd 76,
// crossbow stock at 44, brazier bowl rim at 34, toll bar at 36..40, gibbet cage 46 hung clear at 88+, milestone shaft a single basalt prism.
//  lg_pavise_rack       ~176x80  a timber rack on cyclopean footing stones: four blood-red pavises leaning on its rail (one black with red horns, one
//                                 shot through), a fifth stood edge-on on its own prop leg so the prop is seen; iron flame-horn finials, spent bolts
//  lg_windlass_crossbow ~124x80  a heavy crossbow (stock at 44) in an iron yoke on a braced trestle, just spanned: the English windlass on the butt, its
//                                 cords to the claw on the string, the trigger lever, a bolt in the groove; a box of bolts in mixed fletching on the ground
//  lg_milestone_shrine  ~68x104  one dressed basalt prism on two cyclopean steps: a round-headed niche with a bronze bell on a staple and its pull cord,
//                                 the mile cut in a tablet (III), the flame horns cut above, a gabled cap; travellers' pebbles and a thorn sprig
//  lg_brazier_halberds  ~120x84  a guard fire: an iron fire bowl with vents and ring handles on a basalt stub (rim 34, coals, flames), a stand of three
//                                 halberds blades up and one empty loop, a kettle hat on a peg, a poker, cordwood stacked
//  lg_toll_bar          ~196x148 a bascule toll bar standing OPEN: a tarred square beam in iron bands thrown up at 35 degrees on a cyclopean pier's
//                                 fork, its basket of basalt stones at rest on the pier, the chain cleated; the rest post empty, an open toll box
//  lg_gibbet_cage       ~96x176  an empty gibbet: a banded post in a cairn, a braced arm, a sheave at its end and one at the post, the chain down to
//                                 a winch drum with crank and pawl; a strap cage (46) hung with its foot at 90
//  lg_broken_cart       ~196x72  a supply cart on the switchback: its front wheel shed (leaning on a boulder, two spokes snapped), the bed nosed down
//                                 onto the axle stump, sacks slid out (one split), a cask, a bundle of bolts, the shaft on the road, a chock stone
// EXTRAS (prefix ex_): decals (10) lichen_streaks, frost_rime, brazier_scorch, paint_flaking, cart_ruts, drill_holes, spike_rust, flamehorn_mark,
//   bird_lime, water_stain | trims (5) gate_passage_frame (72 x 42 opening, black rock-faced voussoirs), cyclopean_coping_end, spiked_coping,
//   kerb_bollard, banner_rod_bracket | columns (4) basalt_prism (120), cyclopean_pier (112), banner_pole (128, its banner furled), gallery_post (122, a
//   brazier cradle) | lights (2) wall_brazier (a cresset on a forged bracket), storm_lantern_crook (a horn lantern on a timber crook in a cairn)
import { mk, lg, Img, Shape, idx, hash, E, Z, FB, ST, DP, LS, I, WD, BK, CP, BL, LF, GR, FL, BZ, HM, RB, BAS, CYC, H, cl, P, hl, vl, rc, over, shift, shade,
  prism, prismRun, cyclo, rockFace, timber, strap, rivet, rod, chain, chainLine, rope, pulley, hook, flameHorns, banner, thorn, scree, halberd, pavise, wheel,
  sack, spill, coals, stone, incise, tilted, billets, kettleHat, bolt, paviseLean, boltIn, coil, cordwood } from './_large_kit.mjs';

const Z_LICH = [Z.flesh[1], Z.flesh[2]];
// crossbow-bolt fletching: dull red, goose grey, brown, black (each [dark, mid, lit])
export const VANES = [[CP[1], CP[2], CP[2]], [FB[1], FB[2], FB[2]], [RB[1], RB[2], RB[3]], [DP[1], DP[3], DP[3]]];    // wind-combed lichen: thin grey-green streaks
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
  finial(img, 8, FY - 72, 10); finial(img, 140, FY - 72, 10);
  // two spent bolts shot into the cap beam
  for (const [x, y] of [[40, FY - 66], [101, FY - 65]]) { for (let i = 0; i < 8; i++) img.px(x - i, y - (i >> 2), i < 5 ? WD[3 + (i & 1)] : CP[2 - (i & 1)]); img.px(x + 1, y, DP[0]); }
  // the pavises: on the ground in front of the rack, leaning on the rail; one black with red horns, one shot through, the newest unworn
  pavise(img, 9, FY - 49, 26, 46, { seed: 2, wear: 4 });
  pavise(img, 35, FY - 48, 25, 45, { seed: 5, wear: 2, bolt: [18, 12] });
  pavise(img, 78, FY - 49, 26, 46, { seed: 8, wear: 3, R: E.iron, b: 2, dev: CP });
  pavise(img, 104, FY - 49, 26, 46, { seed: 11, wear: 1 });
  // the fifth, its head split off, leans on the end post
  paviseLean(img, 150, FY + 1, -0.17, 26, 46, { seed: 14, wear: 5, broken: true });
  // grit at the feet, a thorn tuft, a bolt fallen on the road
  scree(img, 0, FY + 1, 12, 3, { seed: 4 }); scree(img, 128, FY + 1, 20, 2, { seed: 6 });
  bolt(img, 63, FY - 1, -1, 15);
});

// ---------------------------------------------------------------- 2 the windlass crossbow on its trestle
const crossbow = () => mk(124, 80, (img) => {
  const FY = 79, SY = FY - 45;                                   // the stock's centre line, 45 over the road
  // the trestle: a sole on the road, a post, two raking legs strapped to it, the iron yoke on top
  timber(img, 18, FY - 4, 54, 5, { seed: 2 });
  rod(img, 43, FY - 30, 22, FY - 5, WD, 2, 4); rod(img, 46, FY - 30, 67, FY - 5, WD, 2, 4);
  timber(img, 41, SY + 4, 6, FY - 4 - (SY + 4), { seed: 5, vert: true }); strap(img, 41, FY - 32, 6); strap(img, 41, FY - 12, 6, 3, { rivets: false });
  // the stock (tiller): deeper at the butt, an iron butt plate, lit along its top
  const st = new Shape(img.w, img.h); st.poly([[12, SY - 4], [30, SY - 3], [79, SY - 2], [79, SY + 3], [30, SY + 3], [12, SY + 4]], 1);
  for (let y = SY - 5; y <= SY + 5; y++) for (let x = 11; x <= 80; x++) if (st.get(x, y)) { const top = !st.get(x, y - 1), bot = !st.get(x, y + 1); img.px(x, y, top ? WD[4] : bot ? WD[1] : (H(x >> 3, y, 2) > 0.85 ? WD[2] : WD[3])); }
  for (let y = SY - 4; y <= SY + 4; y++) { img.px(12, y, I[2]); img.px(13, y, I[3]); }
  // the trigger lever under the stock, its pivot by the nut
  rod(img, 52, SY + 3, 31, SY + 7, I, 3, 2); img.px(52, SY + 3, I[5]);
  // the yoke's near cheek over the stock and its pin
  for (let y = SY - 7; y <= SY + 5; y++) for (let x = 40; x <= 47; x++) img.px(x, y, x === 47 ? I[4] : x === 40 ? I[1] : y === SY - 7 ? I[4] : I[2]); rivet(img, 43, SY - 1);
  // the prod: a steel bow lashed in the nose by its bridle, recurved at the tips; the string drawn back to the nut (spanned)
  const prodX = (t) => 74 - 6 * t * t + (Math.abs(t) > 0.82 ? (Math.abs(t) - 0.82) * 16 : 0);
  for (let q = 0; q <= 240; q++) { const t = q / 120 - 1, y = Math.round(SY + t * 23), x = Math.round(prodX(t)), th = Math.abs(t) < 0.5 ? 3 : 2; for (let i = 0; i < th; i++) img.px(x + i - 1, y, I[i === th - 1 ? (t < -0.2 ? 5 : 4) : i === 0 ? 2 : 3]); }
  for (const t of [-1, 1]) { const tx = Math.round(prodX(t)), ty = Math.round(SY + t * 23); const n = 60; for (let q = 0; q <= n; q++) { const x = Math.round(tx - 1 + (53 - tx + 1) * q / n), y = Math.round(ty + (SY - 3 + (t > 0 ? 1 : 0) - ty) * q / n); img.px(x, y, HM[q % 4 < 2 ? 2 : 1]); } }
  for (let y = SY - 4; y <= SY + 4; y++) for (let x = 70; x <= 74; x++) img.px(x, y, (y + x) % 2 ? RB[2] : RB[1]); for (let y = SY - 4; y <= SY + 4; y++) img.px(74, y, RB[3]);
  // the nut and a bolt in the groove; the stirrup at the nose
  img.px(52, SY - 4, I[4]); img.px(53, SY - 4, I[5]); img.px(52, SY - 3, I[2]); img.px(53, SY - 3, I[3]);
  bolt(img, 69, SY - 3, -1, 16);
  for (const [x, y] of [[80, SY - 1], [81, SY - 1], [82, SY], [83, SY + 1], [83, SY + 2], [83, SY + 3], [82, SY + 4], [81, SY + 5], [80, SY + 5], [79, SY + 4]]) img.px(x, y, I[x > 81 ? 4 : 3]);
  // the English windlass on the butt: a cradle, the drum seen end-on, a crank with a wooden grip; three cords to the claw on the string
  rod(img, 15, SY - 3, 19, SY - 9, I, 3, 2); rod(img, 25, SY - 3, 21, SY - 9, I, 3, 2);
  for (let y = SY - 13; y <= SY - 7; y++) for (let x = 17; x <= 23; x++) { const d = Math.hypot(x + 0.5 - 20.5, y + 0.5 - (SY - 9.5)); if (d > 3.4) continue; img.px(x, y, d < 1.3 ? I[5] : d > 2.4 ? I[(x - 20) - (y - SY + 10) > 0 ? 4 : 2] : I[3]); }
  rod(img, 20, SY - 10, 11, SY - 17, I, 3, 2); for (let j = 0; j < 6; j++) { img.px(10, SY - 21 + j, WD[2]); img.px(11, SY - 21 + j, WD[4]); }
  for (const dy of [-12, -10, -8]) rope(img, 23, SY + dy, 46, SY - 6 + (dy + 10) / 2, { R: HM, b: 2 });
  for (let y = SY - 8; y <= SY - 4; y++) for (let x = 46; x <= 50; x++) img.px(x, y, y === SY - 8 ? I[4] : x === 50 ? I[3] : I[2]); img.px(51, SY - 5, I[3]); img.px(52, SY - 5, I[4]); img.px(52, SY - 4, I[3]);
  // the bolt box: an oak box with iron corners and Velscour's brand, bolts standing in it fletched with dull red, goose-grey, brown and black
  // vanes (never a row of red match-heads), two more spilled
  for (let k = 0; k < 8; k++) { const x = 91 + k * 3, top = FY - 20 - (k % 3 === 1 ? 2 : k % 3 === 2 ? 1 : 0), V = VANES[[0, 1, 2, 0, 3, 1, 2, 3][k]]; for (let y = top + 3; y < FY - 12; y++) img.px(x, y, (y + k) % 4 ? WD[3] : WD[2]); for (let j = 0; j < 3; j++) { img.px(x - 1, top + j, V[j === 0 ? 1 : 0]); img.px(x, top + j, WD[3]); img.px(x + 1, top + j, V[j === 0 ? 2 : 1]); } }
  timber(img, 88, FY - 13, 26, 14, { seed: 7, b: 2 }); for (let i = 88; i < 114; i++) img.px(i, FY - 9, WD[1]);
  for (const x of [88, 111]) for (let y = FY - 13; y <= FY; y++) { img.px(x, y, I[x > 100 ? 3 : 2]); img.px(x + 2, y, I[x > 100 ? 4 : 1]); if (x < 100) img.px(x + 1, y, I[2]); else img.px(x + 1, y, I[3]); }
  flameHorns(img, 101, FY - 2, 8, (x, y) => img.px(x, y, WD[0]));
  bolt(img, 84, FY - 1, 1, 15, { vane: FB }); bolt(img, 120, FY - 1, -1, 14);
});

// ---------------------------------------------------------------- 3 the milestone shrine
const milestone = () => mk(70, 108, (img) => {
  const FY = 107;
  cyclo(img, 3, FY - 7, 63, 8, { cs: 15, seed: 21 }); cyclo(img, 10, FY - 15, 49, 8, { cs: 13, seed: 23 });
  // the shaft: one dressed basalt prism, a single natural joint
  const sx = 17, sw = 35, top = FY - 82; prism(img, sx, top, sw, 66, { seed: 9, joints: [56], chips: 2, foot: false });
  const cx = 34;
  // the niche: round-headed, deep; the left reveal and the sill catch the moon, the soffit and right reveal in shade
  const nx0 = cx - 7, nx1 = cx + 6, ny0 = top + 8, ny1 = top + 30, spring = ny0 + 7;
  for (let y = ny0; y <= ny1; y++) for (let x = nx0; x <= nx1; x++) { const inA = y >= spring || Math.hypot(x + 0.5 - (cx + 0), y + 0.5 - spring) <= 7; if (!inA) continue;
    const edgeL = x === nx0 || !(y >= spring || Math.hypot(x - 0.5 - cx, y + 0.5 - spring) <= 7), edgeR = x === nx1, sill = y === ny1, soff = y < spring && !(Math.hypot(x + 0.5 - cx, y - 0.5 - spring) <= 7);
    img.px(x, y, sill ? BAS[5] : edgeL ? BAS[4] : edgeR || soff ? DP[0] : y > ny1 - 3 ? DP[1] : DP[0]); }
  // the bell on an iron staple, its clapper, the pull cord out over the sill and down the face to a toggle
  for (let y = ny0 + 1; y <= ny0 + 3; y++) { img.px(cx - 1, y, I[2]); img.px(cx, y, I[4]); }
  const bw = [1.5, 2.5, 3, 3, 3.3, 3.8, 4.5]; bw.forEach((hw, j) => { for (let i = Math.round(-hw); i < Math.round(hw); i++) { const u = (i + hw) / (2 * hw); img.px(cx + i, ny0 + 4 + j, BZ[cl(2 + (u > 0.62 ? 1 : 0) + (u > 0.8 && j < 5 ? 1 : 0) - (u < 0.25 ? 1 : 0) + (j === 6 ? -1 : 0), 1, 4)]); } });
  img.px(cx - 1, ny0 + 11, I[2]); img.px(cx, ny0 + 11, I[3]);
  for (let y = ny0 + 12; y < top + 42; y++) img.px(cx + (y > ny1 ? 1 : 0), y, HM[(y >> 1) % 2 ? 2 : 1]);
  for (let y = top + 42; y < top + 45; y++) { img.px(cx, y, WD[2]); img.px(cx + 1, y, WD[4]); img.px(cx + 2, y, WD[3]); }
  // the mile tablet: a sunk panel with III cut in it, serifed
  const tx = cx - 8, ty = top + 48; const tab = (x, y) => { const u = x - tx, v = y - ty; if (u < 0 || v < 0 || u > 16 || v > 11) return false; if (u === 0 || u === 16 || v === 0 || v === 11) return true;
    for (const sxx of [4, 8, 12]) if ((u === sxx || u === sxx + 1) && v >= 3 && v <= 8) return true; return (v === 3 || v === 8) && u >= 3 && u <= 14; };
  incise(img, tab, BAS, 3); for (let i = tx + 1; i < tx + 16; i++) img.px(i, ty + 12, BAS[5]);
  // the cap: a rock-faced slab and a flat gable end with the flame horns cut in it
  rockFace(img, sx - 3, top - 7, sw + 6, 7, { R: BAS, b: 3, seed: 4 });
  const gb = top - 8; for (let y = gb - 11; y <= gb; y++) { const hw = (y - (gb - 11)) * 1.65 + 1; for (let x = Math.round(cx + 0.5 - hw); x < Math.round(cx + 0.5 + hw); x++) { const right = x > cx + 1, edge = x >= Math.round(cx + 0.5 + hw) - 1; img.px(x, y, BAS[edge ? 6 : right ? 4 : 3] ?? BAS[3]); } }
  { const m = flameHorns(new Img(img.w, img.h), cx, gb - 1, 9, () => {}); incise(img, (x, y) => !!m.get(x, y), BAS, 3); }
  // weather: lichen streaks combed by the wind on the left facet, a water stain from the niche sill, frost in the joint
  for (const [x, y, w] of [[sx + 1, top + 21, 4], [sx + 2, top + 22, 3], [sx + 1, top + 39, 5], [sx + 3, top + 40, 3]]) for (let i = 0; i < w; i++) img.px(x + i, y, i === 0 || i === w - 1 ? Z_LICH[0] : Z_LICH[1]);
  for (let y = ny1 + 1; y < top + 47; y++) { shift(img, cx - 3, y, -1); shift(img, cx - 2, y, -1); if (y > ny1 + 8) shift(img, cx - 4, y, -1); }
  for (const i of [sx + 3, sx + 12, sx + 24]) { img.px(i, top + 56, E.ice[3]); img.px(i + 1, top + 56, E.ice[2]); }
  // travellers' pebbles on the step, a thorn sprig tied with red cord laid beside them, a thorn bush at the right of the base
  for (const [x, w, h2, sd] of [[12, 6, 3, 1], [17, 5, 3, 2], [14, 5, 3, 3], [22, 4, 2, 4]]) stone(img, x, FY - 15 - h2 - (sd === 3 ? 3 : 0), w, h2, { R: BAS, b: 3, seed: sd });
  for (let i = 0; i < 10; i++) img.px(42 + i, FY - 16 - (i > 6 ? 1 : 0), BK[2]); img.px(45, FY - 17, BK[3]); img.px(49, FY - 18, BK[2]); img.px(46, FY - 16, CP[3]); img.px(47, FY - 16, CP[2]);
  thorn(img, 64, FY - 7, 18, { seed: 5, stems: 2 });
});

// ---------------------------------------------------------------- 4 the guard fire and the halberd stand
const brazier = () => mk(124, 86, (img) => {
  const FY = 85;
  // the stand: a sill with sockets, two posts, a crossbar with iron loops and a lower rail
  timber(img, 3, FY - 5, 50, 6, { seed: 3 }); for (const x of [3, 48]) timber(img, x, FY - 56, 5, 51, { seed: x, vert: true });
  timber(img, 3, FY - 52, 50, 4, { seed: 6, b: 2 }); timber(img, 8, FY - 20, 40, 3, { seed: 8, b: 1 });
  for (const x of [12, 23, 34]) halberd(img, x, FY - 4, 76);
  for (const x of [12, 23, 34, 43]) { for (let i = -1; i <= 2; i++) { img.px(x + i, FY - 51, I[i > 0 ? 4 : 3]); img.px(x + i, FY - 50, I[1]); } }
  for (let y = FY - 49; y < FY - 44; y++) img.px(43, y, I[2]);
  img.px(54, FY - 43, WD[3]); img.px(55, FY - 43, WD[4]); kettleHat(img, 56, FY - 40, 12);
  // the fire: a basalt stub, three iron feet, a deep forged bowl with a rolled rim, a row of draught vents and drop-ring handles; coals heaped in it
  prism(img, 64, FY - 21, 21, 22, { seed: 13, joints: [], top: 'flat', foot: false });
  for (const x of [67, 74, 81]) { img.px(x, FY - 24, I[2]); img.px(x + 1, FY - 24, I[3]); img.px(x, FY - 23, I[2]); img.px(x + 1, FY - 23, I[3]); img.px(x - 1, FY - 22, I[2]); img.px(x + 2, FY - 22, I[3]); }
  const bcx = 74.5, hws = [13.5, 13.5, 13, 12.5, 11.8, 10.8, 9.6, 8.2, 6.6, 5];
  hws.forEach((hw, j) => { const y = FY - 34 + j; for (let x = Math.round(bcx - hw); x < Math.round(bcx + hw); x++) { const u = (x + 0.5 - (bcx - hw)) / (2 * hw); let c = I[cl(2 + (u > 0.62 ? 1 : 0) + (u > 0.82 ? 1 : 0) - (u < 0.18 ? 1 : 0), 0, 5)];
    if (j === 0) c = I[u > 0.5 ? 5 : 4]; else if (j === 1) c = I[1]; else if (j === 4 && (x - 62) % 4 === 1 && u > 0.1 && u < 0.9) c = DP[0]; else if (j === 5 && (x - 62) % 4 === 1 && u > 0.12 && u < 0.88) c = (x > 70 && x < 80) ? E.carpet[0] : DP[0]; img.px(x, y, c); } });
  for (const [hx, sd] of [[60, -1], [88, 1]]) { for (const [dx, dy] of [[0, 0], [sd, 1], [sd, 2], [sd, 3], [0, 4], [-sd, 3]]) img.px(hx + dx, FY - 32 + dy, I[sd > 0 ? 4 : 2]); }
  coals(img, 74, FY - 35, 22);
  // a poker leant on the stub, ash fallen round its foot, split cordwood stacked side-on
  rod(img, 92, FY, 86, FY - 30, I, 3, 1); img.px(85, FY - 31, I[4]); img.px(84, FY - 31, I[3]); img.px(84, FY - 30, I[3]);
  for (let i = 58; i < 94; i++) { const t = 2 - Math.round(Math.abs(i - 75) / 12); if (t > 0) for (let j = 0; j < t; j++) img.px(i, FY - j, FB[j === t - 1 ? 2 : 1]); }
  cordwood(img, 94, FY + 1, [[[0, 13], [14, 13]], [[4, 12], [17, 9]], [[8, 12]]], 4);
  return [[68, FY - 38], [74, FY - 40], [80, FY - 38]];
});

export const ITEMS = [
  lg('lg_windlass_crossbow', 'A heavy crossbow in an iron yoke on a braced trestle (stock 45 over the road), just spanned: the English windlass on its butt with crank and drum, three cords to the claw on the string, the trigger lever, a bolt in the groove, a box of red-fletched bolts beside it', 'floor', crossbow),
  lg('lg_milestone_shrine', 'A milestone shrine: one dressed basalt prism on two cyclopean steps, a round-headed niche with a small bronze bell on a staple and its pull cord, the mile cut in a sunk tablet (III), a gabled cap with the flame horns cut in it; travellers pebbles and a thorn sprig on the step', 'floor', milestone),
  lg('lg_brazier_halberds', 'A guard fire by the halberd stand: a forged fire bowl with draught vents and drop-ring handles on a basalt stub (rim 34 over the road, coals), three halberds blades up and an empty loop, a kettle hat on a peg, a poker, split cordwood stacked end-on (flames)', 'floor', brazier),
  lg('lg_pavise_rack', 'A pavise rack: a timber frame on cyclopean footing stones with iron flame-horn finials, four tall blood-red pavises (one black with red horns, one shot through with a bolt) leaning on its rail, a fifth stood edge-on on its prop leg', 'floor', pavRack),
];
