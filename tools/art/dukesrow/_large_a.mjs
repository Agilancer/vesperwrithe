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
  YEW, BOX, LEAD, hl, vl, rc, over, line, blk, lathe, mould, vermic, rustic, ashlar, chips, mossAt, giltStroke, scrollPts, spiral, curlEnd, cscroll, topiary, cuts, caisse, coachLamp, timber, rod, RU, render } from './_large_kit.mjs';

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

// ---------------------------------------------------------------- the sedan chair
// the Gilded Key (the duke's device): a bow, a shank, a bit; ~11 x 5, laid flat, in gilt on a painted ground
function key(img, x, y) { for (const [i, j] of [[1, 0], [2, 0], [0, 1], [3, 1], [0, 2], [3, 2], [1, 3], [2, 3]]) img.px(x + i, y + j, GILT[j < 2 ? 3 : 1]);
  hl(img, x + 4, y + 1, 7, GILT[2]); hl(img, x + 4, y + 2, 7, GILT[1]); rc(img, x + 8, y + 3, 1, 2, GILT[1]); rc(img, x + 10, y + 3, 1, 2, GILT[2]); }
const sedan = () => mk(132, 70, (img) => { const F = 69, x0 = 49, x1 = 83, w = x1 - x0, cx = (x0 + x1) / 2;
  // turned bun feet
  for (const fx of [x0 + 4, x1 - 4]) lathe(img, fx, [[F - 3, 2.5], [F - 2, 3.2], [F - 1, 3], [F, 2]], GILT, 1);
  // the base: a lit rail, a gilt bead, a face, the underside
  mould(img, x0 - 1, F - 8, w + 2, 'TBFd', LIV, 4);
  // the lower panel: livery grey, a gilt-framed field, the key in a cartouche of two C-scrolls; a crack in the paint
  for (let j = F - 30; j < F - 8; j++) for (let i = x0; i < x1; i++) img.px(i, j, idx(LIV, 4 + (i === x1 - 1 ? 1 : i === x0 ? -1 : 0)));
  const px0 = x0 + 3, px1 = x1 - 4, py0 = F - 27, py1 = F - 11;
  for (let i = px0; i <= px1; i++) { img.px(i, py0, GILT[i > cx ? 3 : 2]); img.px(i, py0 + 1, idx(LIV, 3)); img.px(i, py1, GILT[1]); }
  for (let j = py0; j <= py1; j++) { img.px(px0, j, GILT[1]); img.px(px1, j, GILT[2]); if (j > py0) img.px(px1 - 1, j, idx(LIV, 5)); }
  giltStroke(img, cscroll([cx - 9, F - 24], [cx - 9, F - 14], 3, 1.6), 1, GILT, 2); giltStroke(img, cscroll([cx + 9, F - 14], [cx + 9, F - 24], 3, 1.6), 1, GILT, 2);
  key(img, cx - 6, F - 21);
  line(img, px0 + 4, py1 - 1, px0 + 7, py1 - 5, idx(LIV, 2)); img.px(px0 + 8, py1 - 5, idx(LIV, 2));
  for (const [x, y] of [[px1 - 3, py0], [px1 - 2, py0]]) img.px(x, y, BOLE[0]);                   // the gilt worn to the bole
  // the waist: a lit rail and a gilt fillet
  mould(img, x0 - 1, F - 33, w + 2, 'TGd', LIV, 4);
  // the window: stiles, a top rail, dark glass with the moon's sheen, the plum curtain gathered to the left by a gilt tie
  for (let j = F - 51; j < F - 33; j++) for (let i = x0; i < x1; i++) img.px(i, j, idx(LIV, 4 + (i === x1 - 1 ? 1 : i === x0 ? -1 : 0)));
  const gx0 = x0 + 4, gx1 = x1 - 5, gy0 = F - 48, gy1 = F - 35;
  for (let j = gy0; j <= gy1; j++) for (let i = gx0; i <= gx1; i++) { const d = i - gx0 - (j - gy0); img.px(i, j, d > 14 && d < 18 ? DP[4] : d > 19 && d < 21 ? DP[3] : j === gy0 ? DP[0] : DP[1]); }
  for (let i = gx0 - 1; i <= gx1 + 1; i++) { img.px(i, gy0 - 1, GILT[i > cx ? 3 : 2]); img.px(i, gy1 + 1, GILT[1]); } for (let j = gy0; j <= gy1; j++) { img.px(gx0 - 1, j, GILT[1]); img.px(gx1 + 1, j, GILT[2]); }
  for (let j = gy0; j <= gy1; j++) { const tie = F - 41, wid = j < tie ? 6 + Math.round((tie - j) * 0.35) : j === tie ? 4 : 4 + Math.round((j - tie) * 0.8);
    for (let i = 0; i < wid; i++) { const f = (i + (j < tie ? 0 : 1)) % 4; img.px(gx0 + i, j, PL[i === wid - 1 ? 3 : f === 0 ? 1 : f === 3 ? 3 : 2]); } }
  hl(img, gx0, F - 41, 5, GILT[2]); img.px(gx0 + 4, F - 41, GILT[3]); img.px(gx0 + 5, F - 40, GILT[2]); img.px(gx0 + 5, F - 39, GILT[1]);
  // the corner stiles: gilt beads down the front and back edges
  for (let j = F - 51; j < F - 8; j++) { img.px(x0, j, GILT[1]); img.px(x1 - 1, j, GILT[2]); }
  // the cornice and the bombe roof (a segmental dome, livery grey, a gilt lip), its gilt crest and the corner vases
  mould(img, x0 - 2, F - 55, w + 4, 'TFGd', LIV, 4);
  for (let y = F - 64; y < F - 55; y++) for (let x = x0 - 1; x < x1 + 1; x++) { const u = (x + 0.5 - cx) / (w / 2 + 1), v = (F - 55 - (y + 0.5)) / 9; if (u * u + v * v > 1) continue;
    const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * 0.48 + v * 0.62 + nz * 0.62; img.px(x, y, idx(LIV, l > 0.95 ? 6 : l > 0.7 ? 5 : l > 0.35 ? 4 : 3)); }
  for (const r of [-0.55, 0.0, 0.55]) for (let y = F - 63; y < F - 55; y++) { const v = (F - 55 - (y + 0.5)) / 9, u = r * Math.sqrt(Math.max(0, 1 - v * v)), x = Math.round(cx + u * (w / 2 + 1) - 0.5); if (img.a(x, y)) img.px(x, y, GILT[r > 0 ? 2 : 1]); }
  lathe(img, cx, [[F - 70, 0.6], [F - 69, 1.6], [F - 67, 2.6], [F - 66, 1.4], [F - 65, 3]], GILT, 1);  img.px(Math.round(cx) + 1, F - 68, GLINT); img.px(Math.round(cx), F - 68, GILT[3]);
  for (const vx of [x0 - 1, x1 + 1]) lathe(img, vx, [[F - 60, 0.6], [F - 59, 1.6], [F - 57, 1.8], [F - 56, 1]], GILT, 1);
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
const urn = () => mk(64, 86, (img) => { const F = 85, cx = 32;
  // the pedestal: base moulding, a die of two smooth bossaged courses with deep V joints, a cornice
  mould(img, cx - 15, F - 5, 30, 'tFFFf', LS, 4); mould(img, cx - 14, F - 6, 28, 'T', LS, 4);
  for (let c = 0; c < 2; c++) { const y0 = F - 26 + c * 10, inset = c % 2 ? 0 : 1; for (let j = 0; j < 10; j++) for (let i = 0; i < 24; i++) { const x = cx - 12 + i, eh = j < 2 ? j : 9 - j, ev = i < 2 ? i : 23 - i, e = Math.min(eh, ev);
      let t = 4 + (H(c, 3, 2) > 0.5 ? 0 : -0); if (j === 0) t = 2; else if (j === 9) t = 1; else if (j === 1) t = 6; else if (j === 8) t = 3; else if (i === 0) t = 2; else if (i === 23) t = 5; else if (i === 1) t = 3; else if (i === 22) t = 5;
      img.px(x, y0 + j, idx(LS, t)); } }
  chips(img, [[cx - 8, F - 18], [cx + 6, F - 23, 3]], LS, 4);
  mould(img, cx - 15, F - 31, 30, 'TFG', LS, 4); mould(img, cx - 14, F - 28, 28, 'dk', LS, 4);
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
  // the gilt ram-mask handles at the waist: a mask boss and a scrolled horn curling out from the rim
  for (const s of [-1, 1]) { const hx = cx + s * 12; giltStroke(img, [[hx, U - 30], [hx + s * 4, U - 30], [hx + s * 5, U - 26], [hx + s * 3, U - 23], [hx + s * 1, U - 24]], 1, GILT, s > 0 ? 2 : 1); rc(img, hx - 1, U - 26, 3, 3, GILT[s > 0 ? 2 : 1]); img.px(hx + (s > 0 ? 1 : -1), U - 26, GILT[s > 0 ? 3 : 2]); img.px(hx, U - 25, GILT[0]); }
  // the planting: a low mound of periwinkle over the rim, its long runners trailing over the urn and down the pedestal's cap
  const mound = new Shape(64, 86); mound.ell(cx, U - 35, 14, 5, 1); mound.rect(cx - 14, U - 35, 28, 2, 1);
  topiary(img, mound, { 1: { rad: 3 } }, [LF[1], LF[2], GR[2], GR[3], GR[4], GR[4]], { seed: 7, tuftP: 0.6 });
  const runner = (pts, seed) => { const sh2 = new Shape(64, 86); sh2.curve(pts, 1, 1, 40); for (let y = 0; y < 86; y++) for (let x = 0; x < 64; x++) if (sh2.get(x, y)) { img.px(x, y, (x + y) % 2 ? GR[2] : GR[3]); }
    for (let k = 1; k < pts.length; k++) { const [x, y] = pts[k], left = H(k, seed, 1) > 0.5 ? -1 : 1; img.px(x + left, y, GR[3]); img.px(x + left * 2, y, GR[4]); img.px(x + left, y + 1, LF[3]); } };
  runner([[cx - 12, U - 34], [cx - 15, U - 30], [cx - 16, U - 24], [cx - 15, U - 18], [cx - 16, U - 12], [cx - 17, U - 6]], 3);
  runner([[cx - 6, U - 33], [cx - 8, U - 27], [cx - 7, U - 22]], 5);
  runner([[cx + 11, U - 34], [cx + 15, U - 30], [cx + 16, U - 25], [cx + 15, U - 20], [cx + 16, U - 15], [cx + 17, U - 10], [cx + 17, U - 3], [cx + 16, U + 3]], 9);
  runner([[cx + 4, U - 34], [cx + 6, U - 29], [cx + 7, U - 24]], 11);
  for (const [x, y] of [[cx - 5, U - 39], [cx + 6, U - 38], [cx - 15, U - 22], [cx + 16, U - 13], [cx + 1, U - 40]]) { img.px(x, y, SH[2]); img.px(x + 1, y, SH[3]); img.px(x, y + 1, SH[1]); }
});

// ---------------------------------------------------------------- the exedra bench
const exedra = () => mk(180, 78, (img) => { const F = 77, xL = 6, xR = 174;
  // the end pedestals: base, a plain die with a sunk vermiculated panel, a cap; a ball finial of dull gilt on a neck
  for (const [x, s] of [[xL, 0], [xR - 16, 1]]) { mould(img, x, F - 5, 16, 'tFFFf', LS, 4); for (let j = F - 48; j < F - 5; j++) for (let i = 0; i < 14; i++) img.px(x + 1 + i, j, idx(LS, 4 + (i === 13 ? 1 : i === 0 ? -1 : 0)));
    vermic(img, x + 4, F - 44, 8, 34, LS, 3, 21 + s, { m: 1 }); hl(img, x + 3, F - 45, 10, idx(LS, 2)); vl(img, x + 3, F - 45, 36, idx(LS, 2)); vl(img, x + 12, F - 44, 35, idx(LS, 5));
    mould(img, x - 1, F - 53, 18, 'TFGdk', LS, 4);
    lathe(img, x + 8, [[F - 55, 3], [F - 54, 4], [F - 53, 4]], LS, 4);
    lathe(img, x + 8, [[F - 64, 2], [F - 63, 3.4], [F - 61, 4.2], [F - 59, 4.2], [F - 57, 3.2], [F - 56, 1.6]], GILT, 1, { smooth: true }); }
  img.px(xR - 6, F - 62, GLINT);
  // the back: a moulded lower rail over the seat, an upper rail with a gilt fillet, between them the gilt wrought-iron panel
  const bx0 = xL + 16, bx1 = xR - 16, bw = bx1 - bx0, top = F - 46;
  mould(img, bx0, top, bw, 'TFGFd', LS, 4); mould(img, bx0, F - 27, bw, 'TFd', LS, 4);
  // iron uprights, then C-scrolls back to back in each bay, a cartouche in the middle bay
  const nb = 5, bayW = bw / nb;
  for (let k = 0; k <= nb; k++) { const x = Math.round(bx0 + k * bayW); if (k > 0 && k < nb) for (let j = top + 5; j < F - 27; j++) { img.px(x, j, IR[2]); img.px(x + 1, j, IR[3]); } }
  for (let k = 0; k < nb; k++) { const xa = bx0 + k * bayW, xm = xa + bayW / 2, y0 = top + 6, y1 = F - 29;
    if (k === 2) { giltStroke(img, cscroll([xm - 4, y0 + 1], [xm - 4, y1 - 1], 6, 2), 2); giltStroke(img, cscroll([xm + 4, y1 - 1], [xm + 4, y0 + 1], 6, 2), 2);
      rc(img, Math.round(xm) - 3, y0 + 4, 7, 8, GILT[1]); for (let i = 0; i < 7; i++) { img.px(Math.round(xm) - 3 + i, y0 + 4, GILT[3]); } vl(img, Math.round(xm) + 3, y0 + 4, 8, GILT[2]); img.px(Math.round(xm), y0 + 7, GILT[0]); img.px(Math.round(xm) - 1, y0 + 8, GILT[0]); img.px(Math.round(xm) + 1, y0 + 8, GILT[0]); img.px(Math.round(xm), y0 + 9, GILT[0]); continue; }
    giltStroke(img, cscroll([xm - 2, y0], [xm - 2, y1], 7, 2.2), 1); giltStroke(img, cscroll([xm + 2, y1], [xm + 2, y0], 7, 2.2), 1);
    for (const yy of [y0 + 1, y1 - 1]) { img.px(Math.round(xm) - 1, yy, IR[3]); img.px(Math.round(xm), yy, IR[4]); } }
  // moss and wear in the gilt: green in two scrolls' hollows, the bole on a worn top
  for (const [x, y] of [[bx0 + 7, F - 31], [bx0 + 8, F - 31], [bx1 - 22, F - 31], [bx1 - 21, F - 30]]) over(img, x, y, GR[3]);
  // the cresting over the middle: a die carrying a gilt shell cartouche with the duke's key
  const mx = Math.round((bx0 + bx1) / 2); mould(img, mx - 12, top - 3, 24, 'TF', LS, 4); for (let j = top - 9; j < top - 3; j++) for (let i = -9; i < 9; i++) img.px(mx + i, j, idx(LS, 4 + (i === 8 ? 1 : i === -9 ? -1 : 0) + (j === top - 9 ? 2 : 0)));
  const sh = new Shape(180, 78); sh.poly([[mx - 7, top - 9], [mx - 6, top - 15], [mx - 2, top - 19], [mx + 2, top - 19], [mx + 6, top - 15], [mx + 7, top - 9]], 1);
  render(img, sh, { 1: { R: GILT, b: 1, mode: 'ball', tone: (x) => (((x - mx + 20) % 3) === 0 ? -1 : 0) } });
  // the seat: a slab with a rounded nosing, on three scroll consoles; the dark under it
  for (let j = F - 20; j < F; j++) for (let i = bx0; i < bx1; i++) img.px(i, j, j > F - 3 ? LS[2] : LS[1]);
  mould(img, bx0 - 1, F - 24, bw + 2, 'TtFd', LS, 4);
  for (const cxs of [bx0 + 8, Math.round((bx0 + bx1) / 2), bx1 - 8]) { for (let j = F - 20; j < F; j++) { const v = (j - (F - 20)) / 20, hw = 5 - Math.round(Math.sin(v * Math.PI) * 1.5); for (let i = -hw; i < hw; i++) img.px(cxs + i, j, idx(LS, 4 + (i === hw - 1 ? 1 : i === -hw ? -1 : 0) + (j === F - 1 ? -1 : 0))); }
    giltStroke(img, spiral(cxs, F - 16, 3.5, -Math.PI / 2, 1.1, 1, 0.2), 1, LS, 4); hl(img, cxs - 4, F - 4, 8, LS[6]); }
  // a worn seat front where generations sat, and moss at the foot of the west pedestal
  chips(img, [[bx0 + 30, F - 22, 3], [bx1 - 44, F - 22]], LS, 4); mossAt(img, xL + 1, F - 6, 7); mossAt(img, xR - 5, F - 6, 3);
});

export const ITEMS = [
  lg('lg_topiary_hound', 'topiary hound on a vermiculated plinth', 'floor', hound),
  lg('lg_sedan_chair', 'the Duke\'s gilt sedan chair with its poles', 'floor', sedan),
  lg('lg_garden_urn', 'lead garden urn on a pedestal, trailing periwinkle', 'floor', urn),
  lg('lg_exedra_bench', 'exedra bench with a gilt wrought-iron back', 'floor', exedra),
];
