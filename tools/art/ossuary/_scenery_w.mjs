// The Ossuary Catacombs scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why)
// wall (sw_, mounted on the back wall; no side over 72)
//  sw_bone_niche    Bone-framed lamp niche    26x38 [66] a lamp niche cut in the tufa that the monks framed in bone: an arch of knuckle ends round a
//                                                         vertebra keystone, jambs of stacked bone ends, a tufa sill; a clay lamp burns in it (flames ~76),
//                                                         soot licked up over the crown
//  sw_lamp_arm      Bronze lamp on a wall arm 36x46 [62] a wrought arm leaded into a tufa block, a bronze lamp hung from its tip on three chains to a
//                                                         ring, two nozzles burning (flames ~80), a drip pan under it
//  sw_ex_votos      Pilgrims' ex-votos        46x50 [44] thank-offerings on nails in the tufa: a healed man's crutch, a beaten tin heart, a pair of lead
//                                                         eyes on a card, a small painted tablet, a little bronze bell (the bell device), a knotted cord
//  sw_votive_cross  Pilgrims' cross           32x60 [30] a rough oak cross pegged into a crack in the tufa, hung with what pilgrims leave: cord rosaries,
//                                                         a lead ampulla on a thong, a rag tied round the arm, a scallop on a string
//  sw_fresco_vine   Fresco fragment           60x44 [44] a patch of flaking plaster on the tufa with a vine scroll and a dove pecking at the grapes in
//                                                         faded ochre, green earth and dusty red, its border bands, flakes gone to the tufa
//  sw_closing_slab  Broken closing slab       52x24 [34] the marble slab that sealed a loculus, broken and set back with iron cramps: an anchor and a fish
//                                                         cut in it, worn lettering rubbed with faded red, the mortar round it
//  sw_bone_dial     The bone dial             44x44 [50] the monks' memento-mori clock: a dial ring of vertebrae on a mortar ground, its hours marked with
//                                                         finger bones, one hand of a long bone on a sacrum boss, a pendant of vertebrae
// (the rest of the roster: _scenery_x for the other wall pieces, _scenery_y ceiling, _scenery_z front)
import { mk, item, lift, over, block, bar, bolt, nail, ring, link, chain, chainS, hook, rope, twine, pole, board, solid, segD, circD, ellD, longBone, knob, vertebra, spine,
  phalanx, skull, lucerna, flameStub, tufa, soot, shade, step, H, idx, cl, OL, TF, BO, CY, TC, FS, MB, PL, BZ, VG, I, WD, BK, DP, FL, MO, HL, LS, DT, FC, RB, RG, RU, BN, SR, CR, LM, ST, EA } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_bone_niche
// a round-headed lamp niche cut in the tufa: the monks lined its head with an arch of long-bone knuckle ends set radially in dark mortar round a
// vertebra keystone, built its jambs of bone ends stacked in courses, and gave it a tufa sill on a little corbel; a clay lamp burns on the sill, its
// soot black in the head of the niche and licked up over the crown of the arch
const boneNiche = () => mk(30, 42, (img) => { const cx = 15, cy = 16, rin = 6.5, rk = 9.2, rout = 11.6, yS = 33;
  // the frame's bed of dark mortar (the arch ring and the jambs), the recess inside it: soot-black in its head, a lesser dark low down
  const ring = (x, y) => { const X = x + 0.5, Y = y + 0.5, d = Math.hypot(X - cx, Y - cy), ax = Math.abs(X - cx); return Y <= cy ? d <= rout && d >= rin : ax <= rout && ax >= rin && Y <= yS; };
  for (let y = 3; y <= yS; y++) for (let x = 2; x <= 28; x++) if (ring(x, y)) img.px(x, y, DT[1]);
  const hole = (x, y) => { const X = x + 0.5, Y = y + 0.5; return (Y <= cy ? Math.hypot(X - cx, Y - cy) < rin : Math.abs(X - cx) < rin) && Y <= yS; };
  for (let y = 8; y <= yS; y++) for (let x = 8; x <= 22; x++) if (hole(x, y)) { const X = x + 0.5, edge = Math.abs(X - cx) > rin - 1.6; img.px(x, y, y < cy - 1 || edge ? DP[0] : DP[1]); }
  // the knuckle ends round the arch, set radially at an even pitch, the keystone a vertebra; the jambs one end over another in courses
  const N = 7; for (let k = 0; k < N; k++) { if (k === 3) continue; const a = Math.PI + (k + 0.5) / N * Math.PI; knob(img, cx + Math.cos(a) * rk, cy + Math.sin(a) * rk, 2.05, { b: k < 2 ? 2 : 3 }); }
  vertebra(img, cx - 3, cy - rout - 0.6, 1, { b: 3 });
  for (let c = 0; c < 4; c++) { const y = cy + 2.6 + c * 4.1; knob(img, cx - rk, y, 2.0, { b: 2 }); knob(img, cx + rk, y, 2.0, { b: 3 }); }
  // finger bones in the joints of the arch, set like pins between the ends
  for (const k of [1, 2, 4, 5]) { const a = Math.PI + k / N * Math.PI, X = Math.round(cx + Math.cos(a) * (rout - 0.6)), Y = Math.round(cy + Math.sin(a) * (rout - 0.6)); img.px(X, Y, BO[k > 3 ? 4 : 3]); }
  // the tufa sill: a slab across the foot of the niche, a soft lit arris, pick marks; the lamp's oil stain on it
  tufa(img, (x, y) => y >= yS + 1 && y <= yS + 3 && x >= 2 && x <= 28 && !(y === yS + 3 && (x === 2 || x === 28)), TF, 3, { seed: 4, hi: 1, box: [1, yS, 29, yS + 4] });
  for (const [x, w] of [[11, 6]]) for (let i = 0; i < w; i++) over(img, x + i, yS + 2, TF[2]);
  // soot: black in the head of the niche and licked up out over the keystone
  soot(img, cx + 0.5, cy - rin + 1, 5, 9, { seed: 2 });
  // the lamp on the sill, its nozzle into the middle of the niche
  const w = lucerna(img, cx - 3, yS, { b: 3, bw: 4 });
  return [w]; });

export const ITEMS = [
  lift(item('sw_bone_niche', 'A lamp niche cut in the tufa and framed by the monks in bone: an arch of long-bone knuckle ends in dark mortar round a vertebra keystone, jambs of bone ends in staggered courses, a tufa sill on a corbel; a clay lamp burns on the sill (flames), soot licked up over the crown', 'wall', boneNiche), 66),
];
