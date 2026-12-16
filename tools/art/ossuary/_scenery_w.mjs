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
const boneNiche = () => mk(28, 40, (img) => { const cx = 14, cy = 15, rin = 5.6, rout = 10.2;
  // the frame's mortar bed (the arch ring and the jambs), the dark of the recess inside it
  const inArch = (x, y) => { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); return y + 0.5 <= cy ? d <= rout && d >= rin : Math.abs(x + 0.5 - cx) <= rout && Math.abs(x + 0.5 - cx) >= rin; };
  for (let y = 4; y <= 30; y++) for (let x = 3; x <= 25; x++) { if (!inArch(x, y)) continue; img.px(x, y, DT[1]); }
  const inHole = (x, y) => { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); return (y + 0.5 <= cy ? d < rin : Math.abs(x + 0.5 - cx) < rin) && y <= 30; };
  for (let y = 9; y <= 30; y++) for (let x = 8; x <= 20; x++) if (inHole(x, y)) { const back = Math.abs(x + 0.5 - cx) < rin - 1.4 && y > cy - 3; img.px(x, y, back ? DP[1] : DP[0]); }
  // the knuckle ends round the arch, radial, the keystone a vertebra on its side
  const N = 9; for (let k = 0; k < N; k++) { if (k === (N >> 1)) continue; const a = Math.PI + (k + 0.5) / N * Math.PI, r = (rin + rout) / 2; knob(img, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.9, { b: 3 - (k < 2 ? 1 : 0) }); }
  vertebra(img, cx - 3, cy - rout - 0.5, 1, { b: 3 });
  // the jambs: bone ends in courses, each course a pair, the joints staggered
  for (let c = 0; c < 4; c++) { const y = cy + 2.2 + c * 3.8, off = c % 2 ? 1.1 : -1.1; for (const jx of [cx - (rin + rout) / 2, cx + (rin + rout) / 2]) { knob(img, jx + off - 1.0, y, 1.8, { b: jx < cx ? 2 : 3 }); knob(img, jx + off + 1.9, y + 0.4, 1.6, { b: jx < cx ? 2 : 3 }); } }
  // the tufa sill on its corbel: a slab with a rounded lit arris, a corbel tapering under it
  tufa(img, (x, y) => (y >= 31 && y <= 33 && x >= 4 && x <= 24) || (y >= 34 && y <= 37 && Math.abs(x + 0.5 - cx) <= 6 - (y - 34) * 1.4), TF, 3, { seed: 4, box: [2, 30, 26, 39] });
  // soot: black in the head of the niche, licked out over the keystone and the crown knuckles
  soot(img, cx + 0.5, cy - 5, 8, 14, { seed: 2 });
  for (let x = cx - 3; x <= cx + 3; x++) for (let y = cy - 4; y <= cy - 1; y++) if (img.get(x, y) === DP[1]) img.px(x, y, DP[0]);
  // the lamp on the sill, its nozzle out to the east
  const w = lucerna(img, cx - 5, 30, { b: 3 });
  return [w]; });

export const ITEMS = [
  lift(item('sw_bone_niche', 'A lamp niche cut in the tufa and framed by the monks in bone: an arch of long-bone knuckle ends in dark mortar round a vertebra keystone, jambs of bone ends in staggered courses, a tufa sill on a corbel; a clay lamp burns on the sill (flames), soot licked up over the crown', 'wall', boneNiche), 66),
];
