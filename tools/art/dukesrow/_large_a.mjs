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

const hound = () => mk(80, 96, (img) => { const F = 95, cx = 38;
  const top = pedestal(img, cx, F, 46, 32, { seed: 4 });
  // weather on the pedestal: two rain streaks from the cornice drip, moss in the cornice's lee, chips at the base
  for (const [x, l] of [[cx - 14, 8], [cx + 8, 5]]) for (let j = 0; j < l; j++) { over(img, x, top + 7 + j, idx(LS, 3)); if (j < l - 2) over(img, x + 1, top + 7 + j, idx(LS, 3)); }
  mossAt(img, cx - 23, top, 6); chips(img, [[cx - 20, F - 3, 3], [cx + 15, F - 2]], LS, 4);
  // the hound, a seated talbot clipped in yew, facing the moon: haunch, body and neck, forelegs, head, drop ear, tail curled at the foot
  const yT = top, s = new Shape(80, 96);
  s.ell(cx - 8, yT - 12, 12, 12, 1); s.rect(cx - 19, yT - 6, 22, 6, 1);
  s.poly([[cx - 14, yT - 17], [cx - 2, yT - 33], [cx + 2, yT - 42], [cx + 6, yT - 46], [cx + 12, yT - 41], [cx + 14, yT - 31], [cx + 13, yT - 20], [cx + 2, yT - 12], [cx - 10, yT - 9]], 2);
  s.rect(cx + 4, yT - 22, 10, 22, 3); s.rect(cx + 3, yT - 3, 13, 3, 3);
  s.poly([[cx + 2, yT - 46], [cx + 5, yT - 51], [cx + 10, yT - 52], [cx + 14, yT - 49], [cx + 16, yT - 48], [cx + 22, yT - 47], [cx + 23, yT - 43], [cx + 22, yT - 39], [cx + 15, yT - 39], [cx + 9, yT - 41], [cx + 4, yT - 43]], 4);
  s.poly([[cx + 4, yT - 49], [cx + 10, yT - 49], [cx + 10, yT - 41], [cx + 7, yT - 37], [cx + 4, yT - 40]], 5);
  s.poly([[cx - 21, yT - 3], [cx - 22, yT - 9], [cx - 19, yT - 11], [cx - 18, yT - 6], [cx - 12, yT - 3], [cx - 12, yT]], 6);
  topiary(img, s, { 6: { rad: 2 }, 2: { rad: 4 }, 1: { rad: 5 }, 3: { rad: 3, facets: 4 }, 4: { rad: 3 }, 5: { rad: 2, cap: 3 } }, YEW,
    { seed: 5, sprigs: [[cx - 3, yT - 34, -0.5, -1, 4], [cx + 14, yT - 25, 1, -0.4, 3]] });
  // the parting of the forelegs, the eye and the mouth: the deepest cuts of the shears
  for (let j = yT - 19; j < yT - 3; j++) img.px(cx + 9, j, YEW[1]);
  img.px(cx + 15, yT - 46, YEW[0]); img.px(cx + 16, yT - 46, YEW[1]); hl(img, cx + 17, yT - 41, 5, YEW[1]);
  cuts(img, [[cx + 7, yT - 44], [cx + 19, yT - 47], [cx - 12, yT - 22]]);
});

export const ITEMS = [
  lg('lg_topiary_hound', 'topiary hound on a vermiculated plinth', 'floor', hound),
];
