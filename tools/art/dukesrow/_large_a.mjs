// DUKES' ROW, LARGE SHOWPIECES (9) and EXTRAS (23): roster. Sizes in px as baked (cropped); Straker is 64 tall, a tile 16, a doorway 72 x 42.
// Large (scenery format, at floor; every mechanism works, gilt dull with one glint at most, every plant CLIPPED and in a plinth or a tub):
//  _large_a lg_topiary_hound   ~56x90   a seated talbot hound clipped in yew (faceted shear planes, a crisp arris, cut stubs, one unclipped
//                                       sprig of neglect) rising out of a honey-stone planting plinth: base, a die with a VERMICULATED panel,
//                                       a cornice with a gilt fillet, moss in its joint
//  _large_a lg_sedan_chair     ~126x64  the Duke's gilt sedan chair at rest: a livery-grey cabin on turned feet, gilt-framed panels, a glazed
//                                       window with a plum velvet curtain, a bombe roof with a gilt crest, the near pole (120) carried in two
//                                       iron staples bolted to the side, gilt ferrules; the Gilded Key painted on the door-side panel
//  _large_a lg_garden_urn      ~50x76   a cast LEAD campana urn (gadrooned belly, egg rim, gilt ram-mask handles) on a honey pedestal with a
//                                       vermiculated die; trailing periwinkle falls over the rim and down the cap
//  _large_a lg_exedra_bench    ~170x70  a stone exedra seen square: a long seat (20) on scroll consoles, a back (44) framing a gilt wrought-iron
//                                       panel of C-scrolls round a cartouche, end pedestals with dull gilt ball finials; moss, a worn arm
//  _large_b lg_peacock_topiary ~60x108  a box peacock (body, curved neck, crest of three shoots, a long clipped train) on a clipped drum over a
//                                       bare stem, in an oak-boarded Versailles caisse framed in iron with gilt acorn finials
//  _large_b lg_sundial         ~44x68   a horizontal bronze dial on a turned honey baluster, two round steps; the gnomon's style rises to the
//                                       north (left) so its sloped edge faces the moon (upper right); verdigris runs, lichen on the step
//  _large_b lg_coach_lamps     ~52x100  a carriage-sweep lamp post: a honey stone pedestal, a cast-iron fluted standard with gilt collars, a
//                                       scrolled cross-arm carrying a pair of coach lamps (one lit, flame at 86; one cold with a cracked pane)
//  _large_b lg_bay_standard    ~40x84   a bay standard: a clipped glossy ball on a clean stem tied to a cane, in a livery-grey Versailles box
//                                       with fielded, gilt-beaded panels and dull gilt ball finials
//  _large_c lg_gardener_barrow ~120x68  a gardener's barrow of yew clippings (oak tray, iron-tyred spoked wheel, legs, handles) with the Duke's
//                                       great gilt topiary shears across the load, a stone garden roller in its iron yoke, a birch besom leant
// Extras (scenery format, 8..96 x 8..130): _extras_a decals 10, _extras_b trims 6, _extras_c columns 5 and lights 2 (rosters in those files).
import { mk, lg, Img, Shape, H, cl, idx, lerp, cylTone, LS, CR, GD, GILT, GLINT, BOLE, IR, ST, LIV, PL, GV, LF, GR, BK, WD, FS, HL, DP, BZ, VG, GG, MO, DT, BN, SH,
  YEW, BOX, LEAD, hl, vl, rc, over, line, blk, lathe, mould, vermic, rustic, ashlar, chips, mossAt, giltStroke, scrollPts, topiary, cuts, caisse, coachLamp, timber, rod } from './_large_kit.mjs';

// ---------------------------------------------------------------- the topiary hound
// a honey-stone pedestal seen square: base, die (with a vermiculated sunk panel), cornice with a gilt fillet. (cx, yb) centre and floor line.
function pedestal(img, cx, yb, w, h, o = {}) { const x0 = Math.round(cx - w / 2), b = o.b ?? 4, seed = o.seed ?? 1;
  const base = o.base ?? 5, cap = o.cap ?? 6, dieH = h - base - cap, dx = x0 + 3, dw = w - 6;
  // base: a plinth block and a torus over it
  mould(img, x0, yb - base, w, 'tFFFf'.slice(0, base), LS, b); mould(img, x0 + 1, yb - base - 1, w - 2, 'T', LS, b);
  // the die
  for (let j = 0; j < dieH; j++) for (let i = 0; i < dw; i++) img.px(dx + i, yb - base - 1 - dieH + j, idx(LS, b + (i === dw - 1 ? 1 : i === 0 ? -1 : 0) + (j === dieH - 1 ? -1 : 0)));
  if (o.panel !== false) { const px = dx + 3, pw = dw - 6, py = yb - base - dieH + 2, ph = dieH - 5; vermic(img, px, py, pw, ph, LS, b - 1, seed, { m: 1, sc: 4.2 });
    hl(img, px, py - 1, pw, idx(LS, b - 2)); vl(img, px - 1, py - 1, ph + 1, idx(LS, b - 2)); hl(img, px - 1, py + ph, pw + 1, idx(LS, b + 1)); vl(img, px + pw, py, ph, idx(LS, b + 1)); }
  // the cornice: fillet, gilt fillet, cyma, corona, the drip underneath
  const cy = yb - base - 1 - dieH - cap; mould(img, x0 - 1, cy, w + 2, 'TFFd', LS, b); mould(img, x0, cy + 4, w, 'G', LS, b); mould(img, x0 + 1, cy + 5, w - 2, 'k', LS, b);
  return cy; }

const hound = () => mk(84, 104, (img) => { const F = 103, cx = 42;
  const top = pedestal(img, cx, F, 50, 30, { seed: 4 });
  // weather on the pedestal: a stain run from the cornice drip, moss in the cornice's lee, chips at the base
  for (const [x, l] of [[cx - 15, 7], [cx - 14, 4], [cx + 9, 5]]) for (let j = 0; j < l; j++) over(img, x, top + 7 + j, idx(LS, 2 + (j > l - 3 ? 1 : 0)));
  mossAt(img, cx - 24, top, 7); mossAt(img, cx + 16, top + 1, 3);
  chips(img, [[cx - 22, F - 3, 3], [cx + 17, F - 2]], LS, 4);
  // the hound, a seated talbot clipped in yew, facing the moon: haunch, chest and body, forelegs, neck, head, ear, tail curled at the foot
  const yT = top, s = new Shape(84, 104);
  s.ell(cx - 9, yT - 13, 13, 13, 1);                                      // the haunch
  s.rect(cx - 21, yT - 7, 26, 7, 1);                                       // the hind paw and the haunch's seat on the stone
  s.poly([[cx - 18, yT - 16], [cx - 10, yT - 33], [cx - 2, yT - 40], [cx + 8, yT - 40], [cx + 14, yT - 30], [cx + 13, yT - 18], [cx - 4, yT - 8]], 2);   // body and chest
  s.rect(cx + 3, yT - 23, 11, 23, 3); s.rect(cx + 2, yT - 4, 14, 4, 3);    // the forelegs clipped as one column, the paws
  s.poly([[cx - 1, yT - 37], [cx + 2, yT - 50], [cx + 10, yT - 53], [cx + 15, yT - 40], [cx + 12, yT - 33]], 4);   // the neck
  s.poly([[cx + 1, yT - 59], [cx + 11, yT - 62], [cx + 15, yT - 58], [cx + 24, yT - 56], [cx + 25, yT - 51], [cx + 15, yT - 49], [cx + 6, yT - 49], [cx + 1, yT - 53]], 5);  // the head and its square muzzle
  s.poly([[cx + 3, yT - 58], [cx + 9, yT - 58], [cx + 9, yT - 50], [cx + 6, yT - 46], [cx + 3, yT - 49]], 6);       // the drop ear
  s.poly([[cx - 24, yT - 4], [cx - 25, yT - 11], [cx - 21, yT - 13], [cx - 20, yT - 7], [cx - 14, yT - 4], [cx - 14, yT]], 7);   // the tail curled round the haunch
  topiary(img, s, { 7: { rad: 2.5 }, 1: { rad: 9 }, 2: { rad: 7 }, 3: { rad: 4, facets: 6 }, 4: { rad: 5 }, 5: { rad: 4 }, 6: { rad: 2.5, lift: -0.15 } }, YEW,
    { seed: 5, sprigs: [[cx - 4, yT - 41, -0.4, -1, 5], [cx + 15, yT - 24, 1, -0.3, 4]] });
  // the notch between the forelegs and the breast line: the shears' cuts in shade
  for (let j = yT - 20; j < yT - 4; j++) img.px(cx + 8, j, YEW[1]); for (let i = cx + 3; i < cx + 13; i++) if (img.a(i, yT - 23)) img.px(i, yT - 23, YEW[1]);
  // the eye and the mouth line: two cuts deeper than the rest
  img.px(cx + 14, yT - 57, YEW[0]); img.px(cx + 15, yT - 57, YEW[1]); hl(img, cx + 17, yT - 52, 7, YEW[1]);
  cuts(img, [[cx + 6, yT - 40], [cx + 20, yT - 56], [cx - 12, yT - 26], [cx + 12, yT - 38]]);
});

export const ITEMS = [
  lg('lg_topiary_hound', 'topiary hound on a vermiculated plinth', 'floor', hound),
];
