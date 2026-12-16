// DUKES' ROW, LARGE SHOWPIECES (9) and EXTRAS (23): roster. Sizes in px as baked (cropped); Straker is 64 tall, a tile 16, a doorway 72 x 42.
// Large (scenery format, at floor; every mechanism works, gilt dull with one glint at most, every plant CLIPPED and in a plinth or a tub):
//  _large_a lg_topiary_hound   ~56x90   a seated talbot hound clipped in yew (faceted shear planes, a crisp arris, cut stubs, one unclipped
//                                       sprig of neglect; a long drop ear) on a honey-stone plinth: base, a die with a fielded panel and lichen,
//                                       a cornice with a gilt fillet, moss in its joint
//  _large_a lg_sedan_chair     ~126x64  the Duke's gilt sedan chair at rest: a livery-grey cabin on turned feet, gilt-framed panels, a glazed
//                                       window with a plum velvet curtain, a bombe roof with a gilt crest, the near pole (120) carried in two
//                                       iron staples bolted to the side, gilt ferrules; the Gilded Key painted on the door-side panel
//  _large_a lg_garden_urn      ~50x76   a cast LEAD campana urn (gadrooned belly, egg rim, gilt scroll handles) on a honey pedestal with a
//                                       carved laurel festoon on its die; trailing periwinkle falls over the rim and down the cap
//  _large_a lg_exedra_bench    ~170x66  a stone exedra seen square: a long seat (18) on scroll consoles, a back (44) framing a livery-grey
//                                       panel with a gilt rinceau each way from a gilt medallion, bossage end pedestals with dull gilt balls
//  _large_b lg_peacock_topiary ~60x108  a box peacock (body, curved neck, crest of three shoots, a long clipped train) on a clipped drum over a
//                                       bare stem, in an oak-boarded Versailles caisse framed in iron with gilt acorn finials
//  _large_b lg_sundial         ~44x48   a horizontal bronze dial (39 up) on a turned honey baluster on one round step; the gnomon's style rises to the
//                                       north (left) so its sloped edge faces the moon (upper right); verdigris runs, lichen on the step
//  _large_b lg_coach_lamps     ~52x100  a carriage-sweep lamp post: a honey stone pedestal, a cast-iron fluted standard with gilt collars, a
//                                       scrolled cross-arm carrying a pair of coach lamps (one lit; one cold with a cracked pane), flame at 78
//  _large_b lg_bay_standard    ~40x82   a bay standard: a clipped glossy ball on a clean stem tied to a cane, in a livery-grey Versailles box
//                                       with fielded, gilt-beaded panels and dull gilt ball finials
//  _large_c lg_gardener_barrow ~120x68  a gardener's barrow of yew clippings (oak tray, iron-tyred spoked wheel, legs, handles) with the Duke's
//                                       great gilt topiary shears across the load, a stone garden roller in its iron yoke, a birch besom leant
// Extras (scenery format, 8..96 x 8..130): _extras_a decals 10, _extras_b trims 6, _extras_c columns 5 and lights 2 (rosters in those files).
import { mk, lg, Img, Shape, H, cl, idx, lerp, cylTone, LS, CR, LM, GD, GILT, GLINT, BOLE, IR, ST, LIV, PL, GV, LF, GR, BK, WD, FS, HL, DP, BZ, VG, GG, MO, DT, BN, SH,
  YEW, BOX, LEAD, hl, vl, rc, over, line, blk, lathe, mould, vermic, rustic, ashlar, chips, mossAt, giltStroke, scrollPts, spiral, curlEnd, cscroll, topiary, cuts, caisse, coachLamp, timber, rod, RU, render, trail, bossage, shell } from './_large_kit.mjs';

// ---------------------------------------------------------------- the topiary hound
// a honey-stone pedestal seen square: base, die (with a vermiculated sunk panel), cornice with a gilt fillet. (cx, yb) centre and floor line.
function pedestal(img, cx, yb, w, h, o = {}) { const x0 = Math.round(cx - w / 2), b = o.b ?? 4, seed = o.seed ?? 1;
  const base = o.base ?? 5, cap = o.cap ?? 6, dieH = h - base - cap, dx = x0 + 3, dw = w - 6;
  // base: a plinth block and a torus over it
  mould(img, x0, yb - base, w, 'tFFFf'.slice(0, base), LS, b); mould(img, x0 + 1, yb - base - 1, w - 2, 'T', LS, b);
  // the die
  for (let j = 0; j < dieH; j++) for (let i = 0; i < dw; i++) img.px(dx + i, yb - base - 1 - dieH + j, idx(LS, b + (i === dw - 1 ? 1 : i === 0 ? -1 : 0) + (j === dieH - 1 ? -1 : 0)));
  if (o.panel !== false) { const px = dx + 3, pw = dw - 6, py = yb - base - dieH + 2, ph = dieH - 5; // a raised field on a sunk ground: the field's bevels take the light on the top and east, the sunk ground's edges the shade
    rc(img, px, py, pw, ph, idx(LS, b - 1));
    hl(img, px, py - 1, pw, idx(LS, b - 2)); vl(img, px - 1, py - 1, ph + 1, idx(LS, b - 2)); hl(img, px - 1, py + ph, pw + 1, idx(LS, b + 1)); vl(img, px + pw, py, ph, idx(LS, b + 1));
    const fx = px + 3, fy = py + 3, fw = pw - 6, fh = ph - 6; rc(img, fx, fy, fw, fh, idx(LS, b));
    hl(img, fx, fy, fw, idx(LS, b + 1)); vl(img, fx + fw - 1, fy, fh, idx(LS, b + 1)); hl(img, fx, fy + fh - 1, fw, idx(LS, b - 1)); vl(img, fx, fy + 1, fh - 1, idx(LS, b - 1));
    // a lichen bloom in the lower field (the rain's side) and a chip off the field's arris
    for (const [i, j, w2] of [[4, fh - 3, 3], [6, fh - 4, 2], [fw - 9, fh - 2, 2]]) hl(img, fx + i, fy + j, w2, LM[2]);
    hl(img, fx + fw - 5, fy, 2, idx(LS, b - 1)); }
  // the cornice: fillet, gilt fillet, cyma, corona, the drip underneath
  const cy = yb - base - 1 - dieH - cap; mould(img, x0 - 1, cy, w + 2, 'TFFd', LS, b); mould(img, x0, cy + 4, w, 'G', LS, b); mould(img, x0 + 1, cy + 5, w - 2, 'k', LS, b);
  return cy; }

const hound = () => mk(80, 96, (img) => { const F = 95, cx = 38;
  const top = pedestal(img, cx, F, 46, 32, { seed: 4 });
  // weather on the pedestal: moss in the cornice's lee, chips at the base
  mossAt(img, cx - 23, top, 6); chips(img, [[cx - 20, F - 3, 3], [cx + 15, F - 2]], LS, 4);
  // the hound, a seated talbot clipped in yew, facing the light: haunch, deep chest and short neck, forelegs, domed head with a
  // square muzzle and hanging flews, the long drop ear (the hound's mark), tail curled at the foot
  const yT = top, s = new Shape(80, 96);
  s.ell(cx - 8, yT - 12, 12, 12, 1); s.rect(cx - 19, yT - 6, 22, 6, 1);
  s.poly([[cx - 15, yT - 17], [cx - 7, yT - 29], [cx - 1, yT - 36], [cx + 4, yT - 41], [cx + 11, yT - 40], [cx + 16, yT - 32], [cx + 16, yT - 21], [cx + 4, yT - 12], [cx - 10, yT - 9]], 2);
  s.rect(cx + 4, yT - 22, 10, 22, 3); s.rect(cx + 3, yT - 3, 13, 3, 3);
  s.poly([[cx + 2, yT - 42], [cx + 3, yT - 48], [cx + 7, yT - 51], [cx + 12, yT - 51], [cx + 15, yT - 48], [cx + 21, yT - 47], [cx + 23, yT - 45], [cx + 23, yT - 40], [cx + 21, yT - 37], [cx + 17, yT - 36], [cx + 13, yT - 38], [cx + 6, yT - 37]], 4);
  s.poly([[cx + 3, yT - 49], [cx + 8, yT - 50], [cx + 10, yT - 46], [cx + 10, yT - 37], [cx + 8, yT - 32], [cx + 5, yT - 31], [cx + 2, yT - 34], [cx + 2, yT - 43]], 5);
  s.poly([[cx - 21, yT - 3], [cx - 22, yT - 9], [cx - 19, yT - 11], [cx - 18, yT - 6], [cx - 12, yT - 3], [cx - 12, yT]], 6);
  topiary(img, s, { 6: { rad: 2 }, 2: { rad: 5 }, 1: { rad: 5 }, 3: { rad: 3, facets: 4 }, 4: { rad: 3 }, 5: { rad: 2, cap: 3, lift: -0.15 } }, YEW,
    { seed: 5, sprigs: [[cx - 6, yT - 30, -0.6, -1, 4], [cx + 16, yT - 26, 1, -0.3, 3]] });
  // the parting of the forelegs, the ear's hem, the eye, the nose and the mouth: the deepest cuts of the shears
  for (let j = yT - 19; j < yT - 3; j++) img.px(cx + 9, j, YEW[1]);
  for (let j = yT - 46; j < yT - 33; j++) over(img, cx + 11, j, YEW[1]);
  img.px(cx + 13, yT - 46, YEW[0]); img.px(cx + 14, yT - 46, YEW[1]); rc(img, cx + 22, yT - 46, 2, 2, YEW[0]); hl(img, cx + 16, yT - 40, 6, YEW[1]);
  cuts(img, [[cx + 6, yT - 50], [cx + 20, yT - 48], [cx - 12, yT - 22]]);
});

// ---------------------------------------------------------------- the sedan chair
// the Gilded Key (the duke's device): a bow, a shank, a bit; ~11 x 5, laid flat, in gilt on a painted ground
function key(img, x, y) { for (const [i, j] of [[1, 0], [2, 0], [0, 1], [3, 1], [0, 2], [3, 2], [1, 3], [2, 3]]) img.px(x + i, y + j, GILT[j < 2 ? 3 : 1]);
  hl(img, x + 4, y + 1, 7, GILT[2]); hl(img, x + 4, y + 2, 7, GILT[1]); rc(img, x + 8, y + 3, 1, 2, GILT[1]); rc(img, x + 10, y + 3, 1, 2, GILT[2]); }
const sedan = () => mk(132, 70, (img) => { const F = 69, x0 = 49, x1 = 83, w = x1 - x0, cx = (x0 + x1) / 2;
  // turned bun feet, painted with the cabin (no gilt down on the walking line)
  for (const fx of [x0 + 4, x1 - 4]) lathe(img, fx, [[F - 3, 2.5], [F - 2, 3.2], [F - 1, 3], [F, 2]], LIV, 3);
  // the base: a lit rail, a gilt bead, a face, the underside
  mould(img, x0 - 1, F - 8, w + 2, 'TBFd', LIV, 4);
  // the lower panel: livery grey, a gilt-framed field, the key in a cartouche of two C-scrolls; a crack in the paint
  for (let j = F - 30; j < F - 8; j++) for (let i = x0; i < x1; i++) img.px(i, j, idx(LIV, 4 + (i === x1 - 1 ? 1 : i === x0 ? -1 : 0)));
  const px0 = x0 + 3, px1 = x1 - 4, py0 = F - 27, py1 = F - 11;
  for (let i = px0; i <= px1; i++) { img.px(i, py0, GILT[i > cx + 6 ? 3 : 2]); img.px(i, py0 + 1, idx(LIV, 3)); img.px(i, py1, GILT[1]); }
  for (let j = py0; j <= py1; j++) { img.px(px0, j, GILT[1]); img.px(px1, j, GILT[2]); if (j > py0) img.px(px1 - 1, j, idx(LIV, 5)); }
  giltStroke(img, cscroll([cx - 9, F - 24], [cx - 9, F - 14], 3, 1.6), 1, GILT, 2); giltStroke(img, cscroll([cx + 9, F - 14], [cx + 9, F - 24], 3, 1.6), 1, GILT, 2);
  key(img, cx - 6, F - 21);
  line(img, px0 + 4, py1 - 1, px0 + 7, py1 - 5, idx(LIV, 2)); img.px(px0 + 8, py1 - 5, idx(LIV, 2));
  for (const [x, y] of [[px1 - 3, py0], [px1 - 2, py0]]) img.px(x, y, BOLE[0]);                   // the gilt worn to the bole
  // the waist: a lit rail and a gilt fillet
  mould(img, x0 - 1, F - 33, w + 2, 'TGd', LIV, 4);
  // the window: stiles, a top rail, dark glass with the moon's sheen, the plum curtain gathered to the left by a gilt tie
  for (let j = F - 50; j < F - 33; j++) for (let i = x0; i < x1; i++) img.px(i, j, idx(LIV, 4 + (i === x1 - 1 ? 1 : i === x0 ? -1 : 0)));
  const gx0 = x0 + 4, gx1 = x1 - 5, gy0 = F - 47, gy1 = F - 35;
  for (let j = gy0; j <= gy1; j++) for (let i = gx0; i <= gx1; i++) { const d = i - gx0 - (j - gy0); img.px(i, j, d > 14 && d < 18 ? DP[4] : d > 19 && d < 21 ? DP[3] : j === gy0 ? DP[0] : DP[1]); }
  for (let i = gx0 - 1; i <= gx1 + 1; i++) { img.px(i, gy0 - 1, GILT[i > cx + 6 ? 3 : 2]); img.px(i, gy1 + 1, GILT[1]); } for (let j = gy0; j <= gy1; j++) { img.px(gx0 - 1, j, GILT[1]); img.px(gx1 + 1, j, GILT[2]); }
  for (let j = gy0; j <= gy1; j++) { const tie = F - 41, wid = j < tie ? 6 + Math.round((tie - j) * 0.35) : j === tie ? 4 : 4 + Math.round((j - tie) * 0.8);
    for (let i = 0; i < wid; i++) { const f = (i + (j < tie ? 0 : 1)) % 4; img.px(gx0 + i, j, PL[i === wid - 1 ? 3 : f === 0 ? 1 : f === 3 ? 3 : 2]); } }
  hl(img, gx0, F - 41, 5, GILT[2]); img.px(gx0 + 4, F - 41, GILT[3]); img.px(gx0 + 5, F - 40, GILT[2]); img.px(gx0 + 5, F - 39, GILT[1]);
  // the corner stiles: gilt beads down the front and back edges
  for (let j = F - 50; j < F - 8; j++) { img.px(x0, j, GILT[0]); img.px(x1 - 1, j, GILT[j % 7 === 0 ? 2 : 1]); }
  // the cornice and the bombe roof (a segmental dome, livery grey, a gilt lip), its gilt crest and the corner vases
  mould(img, x0 - 2, F - 54, w + 4, 'TFGd', LIV, 4);
  for (let y = F - 60; y < F - 54; y++) for (let x = x0 - 1; x < x1 + 1; x++) { const u = (x + 0.5 - cx) / (w / 2 + 1), v = (F - 54 - (y + 0.5)) / 6; if (u * u + v * v > 1) continue;
    const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * 0.48 + v * 0.62 + nz * 0.62; img.px(x, y, idx(LIV, l > 0.95 ? 6 : l > 0.7 ? 5 : l > 0.35 ? 4 : 3)); }
  for (const r of [-0.55, 0.0, 0.55]) for (let y = F - 59; y < F - 54; y++) { const v = (F - 54 - (y + 0.5)) / 6, u = r * Math.sqrt(Math.max(0, 1 - v * v)), x = Math.round(cx + u * (w / 2 + 1) - 0.5); if (img.a(x, y)) img.px(x, y, GILT[r > 0 ? 2 : 1]); }
  lathe(img, cx, [[F - 62, 0.6], [F - 61, 1.6], [F - 60, 2.6]], GILT, 1);  img.px(Math.round(cx) + 1, F - 61, GLINT); img.px(Math.round(cx), F - 61, GILT[3]);
  for (const vx of [x0 - 1, x1 + 1]) lathe(img, vx, [[F - 58, 0.6], [F - 57, 1.6], [F - 56, 1.8], [F - 55, 1]], GILT, 1);
  // the near pole, 3 px, from end to end (120): dark lacquered ash with gilt ferrules; carried in two iron staples bolted through the side
  const py = F - 31;
  for (let x = 4; x < 128; x++) { const end = x < 8 || x >= 124; for (let j = 0; j < 3; j++) img.px(x, py + j, end ? GILT[j === 0 ? 3 : j === 1 ? 2 : 1] : idx(WD, (j === 0 ? 3 : j === 1 ? 2 : 1) + (H(x >> 3, j, 4) < 0.15 ? -1 : 0))); }
  img.px(4, py + 1, GILT[1]); img.px(127, py + 1, GILT[2]);
  for (const sx of [x0 + 3, x1 - 8]) { for (let j = py - 4; j < py + 7; j++) for (let i = 0; i < 5; i++) { const band = j >= py - 1 && j <= py + 3; if (!band && (i === 0 || i === 4)) continue; img.px(sx + i, j, IR[band ? (j === py - 1 ? 4 : i === 4 ? 3 : 2) : (i === 3 ? 3 : 2)]); }
    img.px(sx + 2, py - 3, IR[5]); img.px(sx + 2, py + 5, IR[4]); img.px(sx + 2, py + 6, RU[1]); }
  // moss greening the foot of the base where it stands on the gravel
  mossAt(img, x0 + 1, F - 5, 4); mossAt(img, x1 - 9, F - 5, 3);
});

// ---------------------------------------------------------------- the lead urn on its pedestal
const urn = () => mk(64, 78, (img) => { const F = 77, cx = 32;
  // the pedestal: base moulding, a die with a sunk panel and a carved laurel festoon hung from two paterae, a cornice
  mould(img, cx - 15, F - 5, 30, 'tFFFf', LS, 4); mould(img, cx - 14, F - 6, 28, 'T', LS, 4);
  for (let j = F - 27; j < F - 6; j++) for (let i = 0; i < 24; i++) img.px(cx - 12 + i, j, idx(LS, 4 + (i === 23 ? 1 : i === 0 ? -1 : 0)));
  for (let j = F - 24; j < F - 9; j++) for (let i = 0; i < 18; i++) img.px(cx - 9 + i, j, idx(LS, j === F - 24 || i === 0 ? 2 : j === F - 10 || i === 17 ? 5 : 3));
  for (let i = 0; i < 15; i++) { const x = cx - 7 + i, v = Math.sin((i / 14) * Math.PI), y = Math.round(F - 21 + v * 6); for (let k = 0; k < 3; k++) img.px(x, y + k - 1, idx(LS, k === 0 ? 6 : k === 1 ? 5 : 2)); if (i % 3 === 1) img.px(x, y + 2, idx(LS, 1)); }
  for (const px of [cx - 8, cx + 7]) { rc(img, px - 1, F - 23, 3, 3, LS[5]); img.px(px + 1, F - 23, LS[6]); img.px(px - 1, F - 21, LS[3]); img.px(px, F - 22, LS[4]); }
  for (const [px, l] of [[cx - 7, 4], [cx + 6, 3]]) for (let j = 0; j < l; j++) img.px(px, F - 20 + j, idx(LS, j === l - 1 ? 2 : 5));
  chips(img, [[cx + 8, F - 13], [cx - 11, F - 8, 3]], LS, 4);
  mould(img, cx - 15, F - 31, 30, 'TFG', LS, 4); mould(img, cx - 14, F - 28, 28, 'd', LS, 4);
  // the urn: square socle, turned foot, a gadrooned bowl, a waist, a flaring campana neck, the egg rim
  const U = F - 31;
  mould(img, cx - 7, U - 3, 14, 'TFd', LEAD, 2);
  lathe(img, cx, [[U - 8, 4], [U - 7, 3], [U - 5, 3], [U - 4, 5], [U - 3, 6.5]], LEAD, 2);
  lathe(img, cx, [[U - 19, 12.5], [U - 17, 12.2], [U - 14, 11], [U - 11, 8.6], [U - 9, 6], [U - 8, 4.5]], LEAD, 2, { smooth: true, tone: (x, y) => { const g = ((x - cx + 40) % 3); return y > U - 17 ? (g === 0 ? -1 : g === 2 ? 1 : 0) : 0; } });
  mould(img, cx - 13, U - 21, 26, 'TG', LEAD, 2);
  lathe(img, cx, [[U - 33, 15], [U - 31, 14], [U - 28, 12], [U - 25, 11.2], [U - 22, 11.4]], LEAD, 2, { tone: (x, y) => (y >= U - 29 && y <= U - 26 && (x - cx + 40) % 6 === 1 ? -1 : 0) });
  for (let i = 0; i < 31; i++) { const x = cx - 15 + i, p = i % 4; img.px(x, U - 34, idx(LEAD, p === 0 ? 2 : 5)); img.px(x, U - 33, idx(LEAD, p === 0 ? 1 : p === 3 ? 4 : 3)); }
  // weathering: the lead whitened in two runs below the rim, the bowl darker where the rain does not reach
  for (const [x, l] of [[cx + 7, 6], [cx - 9, 4]]) for (let j = 0; j < l; j++) { over(img, x, U - 31 + j, LEAD[4]); if (j < l - 2) over(img, x + 1, U - 31 + j, LEAD[4]); }
  // the handles: gilt scrolled loops springing from under the rim and curling into the bowl's shoulder
  for (const sd of [-1, 1]) { const hx = cx + sd * 12; giltStroke(img, curlEnd([[hx - sd, U - 31], [hx + sd * 3, U - 31], [hx + sd * 5, U - 28], [hx + sd * 4, U - 24], [hx + sd * 1, U - 22]], 1.6, 0.8, 0.3), 1, GILT, sd > 0 ? 2 : 1); }
  // the planting: a low mound of periwinkle over the rim, its long runners trailing over the urn and down the pedestal's cap
  const mound = new Shape(64, 86); mound.ell(cx, U - 35, 14, 5, 1); mound.rect(cx - 14, U - 35, 28, 2, 1);
  topiary(img, mound, { 1: { rad: 3 } }, [LF[1], LF[2], GR[2], GR[3], GR[4], GR[4]], { seed: 7, tuftP: 0.6 });
  trail(img, [[cx - 12, U - 34], [cx - 15, U - 30], [cx - 16, U - 24], [cx - 15, U - 18], [cx - 16, U - 12], [cx - 17, U - 6]], { seed: 3, fl: [9] });
  trail(img, [[cx - 6, U - 33], [cx - 8, U - 28], [cx - 7, U - 24]], { seed: 5 });
  trail(img, [[cx + 11, U - 34], [cx + 15, U - 30], [cx + 16, U - 25], [cx + 15, U - 19], [cx + 16, U - 13], [cx + 17, U - 7], [cx + 17, U - 1], [cx + 16, U + 5]], { seed: 9, fl: [14] });
  for (const [x, y] of [[cx - 5, U - 39], [cx + 6, U - 38]]) { img.px(x, y, SH[3]); img.px(x + 1, y, SH[2]); img.px(x, y + 1, SH[1]); }
});

// ---------------------------------------------------------------- the exedra bench
const exedra = () => mk(180, 78, (img) => { const F = 77, xL = 6, xR = 174;
  // the end pedestals: base, a die of smooth bossage with deep V joints, a cap; a ball finial of dull gilt on a neck
  for (const [x, s] of [[xL, 0], [xR - 16, 1]]) { mould(img, x, F - 5, 16, 'tFFFf', LS, 4);
    bossage(img, x + 1, F - 45, 14, 40, LS, 4, { ch: 8, seed: 5 + s });
    mould(img, x - 1, F - 50, 18, 'TFGdk', LS, 4);
    lathe(img, x + 8, [[F - 52, 3], [F - 51, 4], [F - 50, 4]], LS, 4);
    lathe(img, x + 8, [[F - 61, 2], [F - 60, 3.4], [F - 58, 4.2], [F - 56, 4.2], [F - 54, 3.2], [F - 53, 1.6]], GILT, 1, { smooth: true }); }
  img.px(xR - 6, F - 59, GLINT);
  // the back: a moulded rail over the seat, an upper rail with a gilt fillet; between them a panel of the livery's grey with a gilt rinceau
  // in relief: one stem waving out from the middle each way, a curl rolled up from every crest and down from every trough, a leaf at each fork
  const bx0 = xL + 16, bx1 = xR - 16, bw = bx1 - bx0, top = F - 44, S = F - 18;
  mould(img, bx0, top, bw, 'TFGFd', LS, 4); mould(img, bx0, S - 3, bw, 'TFd', LS, 4);
  const y0 = top + 5, y1 = S - 3;
  for (let j = y0; j < y1; j++) for (let i = bx0; i < bx1; i++) img.px(i, j, idx(LIV, j === y0 ? 1 : j === y0 + 1 ? 2 : j === y1 - 1 ? 4 : 3));
  for (let j = y0; j < y1; j++) { img.px(bx0, j, LIV[2]); img.px(bx1 - 1, j, LIV[4]); }
  const mx = Math.round((bx0 + bx1) / 2), mid = Math.round((y0 + y1) / 2), P = 24, A = 2.4;
  for (const sg of [1, -1]) { const xa = mx + sg * 12, len = Math.round(bw / 2) - 16, X = (u) => xa + sg * u, Y = (u) => mid - A * Math.sin((2 * Math.PI * u) / P);
    const stem = []; for (let u = 0; u <= len; u++) stem.push([X(u), Y(u)]); giltStroke(img, stem, 1, GILT, 2);
    for (let u0 = P / 4, n = 0; u0 < len - 4; u0 += P / 2, n++) { const up = n % 2 === 0, d = up ? -1 : 1, xc = X(u0 + 4.5), yc = mid + d * 4.4;
      // the branch leaves the stem just before the crest and rolls back over itself into a curl
      const br = [[X(u0 - 1), Y(u0 - 1)], [X(u0 + 1), Y(u0) + d * 1.2], ...spiral(xc, yc, 3.4, Math.atan2(Y(u0) + d * 1.2 - yc, X(u0 + 1) - xc), 0.8, sg * (up ? 1 : -1), 0.4, 16)];
      giltStroke(img, br, 1, GILT, 2);
      over(img, X(u0 - 3), Y(u0 - 3) - d, GILT[up ? 2 : 1]); over(img, X(u0 - 4), Y(u0 - 4) - d, GILT[1]); }
    // the stem ends in a last tight curl at the pedestal
    giltStroke(img, curlEnd([[X(len - 4), Y(len - 4)], [X(len - 2), Y(len - 2)], [X(len), Y(len)]], 2, 0.9, 0.3), 1, GILT, 1); }
  for (const [x, y] of [[bx0 + 7, y1 - 1], [bx0 + 8, y1 - 1], [bx1 - 23, y1 - 1]]) over(img, x, y, GR[3]);          // moss on the lower rail
  giltStroke(img, cscroll([mx - 8, y0 + 1], [mx - 8, y1 - 2], -3.5, 2), 1); giltStroke(img, cscroll([mx + 8, y1 - 2], [mx + 8, y0 + 1], -3.5, 2), 1);
  const md = (y0 + y1) / 2;
  // the medallion: a gilt ring (lit on its upper right, shaded on its lower left) round a sunk grey field, a gilt rosette in relief on it
  // (four petals and a boss, each lit on its upper right with a shadow cast to the lower left on the field)
  const ry = (y1 - y0) / 2 - 1.2;
  for (let j = y0 + 1; j < y1 - 1; j++) for (let i = -6; i <= 6; i++) { const u = (i + 0.5) / 6.2, v = (j + 0.5 - md) / ry, d = Math.hypot(u, v); if (d > 1) continue;
    const up = u * 0.6 - v * 0.8; img.px(mx + i, j, d > 0.74 ? GILT[up > 0.25 ? 3 : up > -0.25 ? 2 : 1] : d > 0.62 ? GILT[0] : LIV[up < -0.3 ? 1 : 2]); }
  const rose = (x, y, big) => { const n = big ? 3 : 2; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) img.px(x + i, y + j, GILT[i === n - 1 && j === 0 ? 3 : i === 0 || j === n - 1 ? 1 : 2]); img.px(x - 1, y + n, LIV[1]); img.px(x, y + n, LIV[1]); };
  const my = Math.round(md) - 1;
  rose(mx - 1, my - 4, false); rose(mx + 2, my, false); rose(mx - 1, my + 3, false); rose(mx - 4, my, false); rose(mx - 1, my - 1, true);
  // the cresting over the middle: a die carrying a gilt scallop shell
  mould(img, mx - 12, top - 3, 24, 'TF', LS, 4); for (let j = top - 8; j < top - 3; j++) for (let i = -8; i < 8; i++) img.px(mx + i, j, idx(LS, 4 + (i === 7 ? 1 : i === -8 ? -1 : 0) + (j === top - 8 ? 2 : 0)));
  shell(img, mx, top - 8, 15, 10, GILT, 1);
  // the seat (its top 18 up, a sitting height for him): a slab with a rounded nosing on three scroll consoles; the dark under it
  for (let j = S + 4; j < F; j++) for (let i = bx0; i < bx1; i++) img.px(i, j, j > F - 3 ? LS[2] : LS[1]);
  mould(img, bx0 - 1, S, bw + 2, 'TtFd', LS, 4);
  const cH = F - S - 4;
  for (const cxs of [bx0 + 8, mx, bx1 - 8]) { for (let j = S + 4; j < F; j++) { const v = (j - (S + 4)) / cH, hw = v < 0.3 ? 5 : v > 0.85 ? 5 : 4; for (let i = -hw; i < hw; i++) img.px(cxs + i, j, idx(LS, 4 + (i === hw - 1 ? 1 : i === -hw ? -1 : 0) + (j === F - 1 ? -1 : 0))); }
    const vol = (yc, r) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r + 0.3) continue; img.px(cxs + i, yc + j, idx(LS, d > r - 0.7 ? ((i > 0 || j < 0) ? 6 : 3) : d < 1.2 ? 5 : 2)); } };
    vol(S + 8, 3); for (let j = S + 12; j < F - 3; j++) { img.px(cxs - 1, j, LS[2]); img.px(cxs, j, LS[5]); } }
  // a worn seat front where generations sat, and moss at the foot of the west pedestal
  chips(img, [[bx0 + 30, S + 2, 3], [bx1 - 44, S + 2]], LS, 4); mossAt(img, xL + 1, F - 6, 7); mossAt(img, xR - 5, F - 6, 3);
});

export const ITEMS = [
  lg('lg_topiary_hound', 'topiary hound on a vermiculated plinth', 'floor', hound),
  lg('lg_sedan_chair', 'the Duke\'s gilt sedan chair with its poles', 'floor', sedan),
  lg('lg_garden_urn', 'lead garden urn on a pedestal, trailing periwinkle', 'floor', urn),
  lg('lg_exedra_bench', 'exedra bench with a gilt wrought-iron back', 'floor', exedra),
];
