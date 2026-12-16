// Dukes' Row, FLOOR scenery (33 pieces, all at: 'floor', back layer; parts _scenery_a.._d.mjs, kit _scenery_kit.mjs).
// ROSTER (part, key, title, w x h, what and why). Heights against Straker (64 px; 1 m is about 37 px).
//  a  sf_spiral_caisse   spiral yew in a Versailles caisse 30 x 96  a yew clipped in a corkscrew (2.5 m) in a grey-and-gold caisse on iron corner posts
//  a  sf_tier_lead       three-tier box in a lead tub      40 x 70  a box clipped as three discs on one stem and a ball, in a cast-lead tub with a swag
//  a  sf_pompom_pot      pompom box in a garland pot       30 x 60  three clipped balls up a twisted bare stem, in an Impruneta terracotta pot
//  a  sf_cone_vase       box cone in a stone vase          28 x 60  a sharp clipped box cone in a gadrooned honey-stone campana vase on a socle
//  a  sf_ball_shaggy     box ball gone shaggy              40 x 46  a big box ball in a low plum caisse, its paint peeling, unclipped shoots on the shade side
//  a  sf_yew_finial      yew clipped as a finial           34 x 108 a yew planted in the ground and clipped to a bulb, collar, neck and ball (2.8 m), box edging
//  a  sf_parterre_edge   parterre box edging               70 x 28  a length of low clipped box with a ball on its end, a lead edging strip, pebbles, one dead gap
//  a  sf_trellis_obelisk treillage obelisk                 26 x 90  a grey-painted lattice obelisk with a gilt ball, a jasmine climbing it, set in a mound
//  a  sf_plant_theatre   auricula theatre                  52 x 68  a painted stage of three stepped shelves under a scalloped pelmet, pots of plum auriculas
//  b  sf_toppled_urn     toppled garden urn                56 x 30  a fluted honey-stone urn fallen off its socle and cracked, its earth and dead box spilled
//  b  sf_tufa_fountain   grotto fountain                   42 x 54  tufa rockwork set with shells, a gilt mask spout, a thread of water into a level scallop basin
//  b  sf_stone_pineapple stone pineapple on a pedestal      28 x 54  a carved honey-stone pineapple, its crown tipped with worn gilt, on a moulded square pedestal
//  b  sf_mounting_block  carriage mounting block           36 x 28  three honey-stone steps, their treads dished by boots, an iron hand-rail post
//  b  sf_boot_scraper    boot scraper                      18 x 18  a wrought lyre scraper with gilt knobs leaded into a stone block, mud on its blade
//  b  sf_wheel_guard     carriage guard stone              20 x 30  a curved stone chasse-roue at a gate's foot, an iron band, scored by hubs
//  b  sf_rail_lamp       area railing with a lamp standard 64 x 96  spear railing UP on a dwarf wall, gilt collars, a standard with a dark lamp (unlit) and a link snuffer
//  b  sf_iron_settee     wrought-iron garden settee        58 x 42  a scrolled iron seat and back with gilt tips, slatted seat, legs on pad feet
//  c  sf_garden_engine   garden engine                     54 x 46  a watering engine: an oak tub on two wheels with copper hoops, a brass pump and a branch pipe
//  c  sf_tripod_ladder   gardener's tripod ladder          34 x 100 an orchard tripod ladder for the tall clipping, a pair of shears on a rung, a line reel
//  c  sf_coach_wheel     spare coach wheel                 52 x 56  a carriage wheel leant on a chock: grey-painted spokes lined in gold, iron tyre, gilt hub cap
//  c  sf_sedan_poles     sedan chair poles in a rack       24 x 108 the two long carrying poles of a sedan chair stood in an oak rack, leather loops, gilt ferrules
//  c  sf_cut_frame       empty gilt frame                  36 x 52  a carved gilt picture frame leant on its blocks, the canvas cut out of it (the wall shows)
//  c  sf_ormolu_jar      lidded jar with ormolu mounts     26 x 48  a tall covered jar glazed plum-black, gilt-bronze collar, lid knob and foot, on a carved gilt stand
//  d  sf_fauteuil        gilt armchair                     30 x 42  a carved gilt fauteuil seen square, plum velvet back and seat, cabriole legs, worn velvet
//  d  sf_tabouret        velvet footstool                  26 x 18  a tufted plum velvet tabouret on four little gilt cabriole legs, a bullion fringe
//  d  sf_porter_chair    porter's hooded chair             36 x 66  a hall porter's hooded chair in plum leather, gilt nails, an oak base, a drawer for coals
//  d  sf_longcase        longcase clock                    24 x 84  a plum-lacquer longcase with gilt mounts, a silvered dial stopped, a pendulum glass
//  d  sf_commode         ormolu commode                    48 x 34  a bombe commode of plum lacquer, two drawers, ormolu handles and corner mounts, a grey stone top
//  d  sf_console_oranges gilt console with oranges         42 x 48  a gilt pier table (top at 36) on scrolled legs with a stone top and a bowl heaped with oranges
//  d  sf_pole_screen     pole screen                       24 x 62  a fire screen: a shield of grey silk worked in gold on a gilt pole, tripod foot
//  d  sf_daybed          velvet daybed                     68 x 32  a plum velvet daybed with scrolled gilt ends, a bolster and a thrown cover
//  d  sf_bird_cage       bird cage on a stand              26 x 86  an empty domed cage of gilt wire on a turned stand, its little door open
//  d  sf_folding_screen  painted folding screen            60 x 62  three leaves of grey-and-gold painted canvas, topiary painted on them, one leaf torn
// Light: the moon, upper right. Outline: ENV.hall[0]. Gilt dull (gold 1..3) and never on the walking row.
import { mk, item, Shape, render, box, cyl, cylH, flat, lathe, solid, foliage, leafTone, rimLit, sprig, shag, block, moulding, moss, streak, crack, pebbles, bed,
  giltLine, bead, giltV, giltBall, limb, arcBar, stroke, wire, bar, lit, band, up, dn, idx, cylTone, H, cl, lerp, tp,
  LS, CR, LM, GD, IR, CP, ST, LF, GR, BK, WD, FS, DT, FC, BN, DP, VG, RB, YEW, BOX, GILT, BOLE, LEAD, EA } from './_scenery_kit.mjs';

export const TERRA = [FS[1], FS[2], FS[3], FS[4], FS[5]];
// lime bloom on old terracotta or lead: pale 2..3 px patches over painted pixels in a rect
function bloom(img, x, y, w, h, k, seed, c0, c1) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i += 2) { const X = x + i + ((j >> 1) & 1), Y = y + j, p = H(X >> 1, Y >> 1, seed + 60); if (p < k) for (let a = 0; a < 2; a++) if (img.a(X + a, Y)) img.px(X + a, Y, p < k * 0.4 ? c1 : c0); } }

// ---------------------------------------------------------------- a Versailles caisse: iron corner posts with finials, painted plank panels
// x, y: the top-left of its posts' tops; w wide; floor at yb. paint = [ramp, base] of the panels; o.line the inset fillet; o.peel how much
// paint is gone to bare oak near the foot
function caisse(img, x, y, w, yb, o = {}) { const [PR, pb] = o.paint || [ST, 4], top = y + 3, foot = yb - 4, seed = o.seed ?? 1;
  // the panel: upright boards behind a moulded frame
  for (let j = top; j <= foot; j++) for (let i = x + 3; i < x + w - 3; i++) { let t = pb; const bi = (i - x - 3) % 5; if (bi === 4) t -= 1; else if (bi === 0) t += 0;
    if (j === top) t += 2; else if (j === top + 1) t += 1; if (j === foot) t -= 2; else if (j === foot - 1) t -= 1; if (i === x + w - 4) t += 1;
    let c = idx(PR, t); if (o.peel && j > foot - 8 && H(i >> 1, j >> 1, seed + 4) < o.peel * ((j - (foot - 8)) / 8)) c = idx(WD, 2 + (j === top ? 1 : 0) + (bi === 4 ? -1 : 0)); img.px(i, j, c); }
  if (o.line !== false) { const lx0 = x + 6, lx1 = x + w - 7, ly0 = top + 4, ly1 = foot - 3; for (let i = lx0; i <= lx1; i++) { img.px(i, ly0, GILT[2]); img.px(i, ly1, GILT[1]); } for (let j = ly0 + 1; j < ly1; j++) { img.px(lx0, j, GILT[1]); img.px(lx1, j, GILT[2]); } }
  // the iron corner posts: square bar, studded, standing on block feet, a gilt knob on each
  for (const px of [x, x + w - 3]) { for (let j = y; j < yb + 1; j++) for (let i = 0; i < 3; i++) img.px(px + i, j, IR[(i === 2 ? 4 : i === 1 ? 3 : 2) - (j > yb - 2 ? 1 : 0)]);
    for (let i = -1; i < 4; i++) { img.px(px + i, yb - 1, IR[i >= 2 ? 3 : 2]); img.px(px + i, yb, IR[1]); }
    for (const sy of [top + 2, (top + foot) >> 1, foot - 1]) { img.px(px + 1, sy, IR[5]); img.px(px + 1, sy + 1, IR[1]); }
    img.px(px + 1, y - 1, IR[3]); giltBall(img, px + 1.5, y - 3, 1.9); }
  // rust weeping from the lowest studs onto the paint
  streak(img, x + 3, foot - 1, 4, 1, 1, seed); streak(img, x + w - 4, (top + foot) >> 1, 5, 1, 1, seed + 1); }

// ---------------------------------------------------------------- 1 spiral yew in a Versailles caisse
// the yew: a cone of foliage wound by a helical groove (pitch px a turn, `frac` of it leaf); between the turns the dark core, and at the
// edges the far turn seen through the groove
function spiralYew(img, cx, y0, y1, rOf, pitch, frac, R, b, seed) {
  for (let y = y0; y <= y1; y++) { const r = rOf(y + 0.5); if (r < 0.6) continue;
    for (let x = Math.round(cx - r); x < Math.round(cx + r); x++) { const u = cl((x + 0.5 - cx) / r, -0.999, 0.999), th = Math.asin(u), ph = (y - y0) / pitch + th / (2 * Math.PI), f = ph - Math.floor(ph);
      if (f < frac) { const s = f / frac, be = (s - 0.42) * Math.PI * 0.95, cb = Math.cos(be), l = lit(u * cb, Math.sin(be), Math.sqrt(1 - u * u) * cb); img.px(x, y, idx(R, b + leafTone(x, y, l, seed, { k: 0.8 }))); }
      else if (Math.abs(u) < 0.4) img.px(x, y, idx(R, b - 2 + (u > 0.1 ? 1 : 0)));
      else { const pb = (y - y0) / pitch + (Math.PI - th) / (2 * Math.PI), fb = pb - Math.floor(pb); if (fb < frac) img.px(x, y, idx(R, b - 2)); } } } }
const spiralCaisse = () => mk(30, 96, (img) => {
  const cx = 15, yb = 95, y = 70;
  bed(img, 6, y + 2, 18, 3, 4); moss(img, 6, y, 18, 3, 0.4, 2);
  spiralYew(img, cx, 9, y + 1, (yy) => lerp(2.6, 11.5, Math.pow((yy - 9) / (y + 1 - 9), 0.92)), 12, 0.7, YEW, 3, 7);
  // the clipped tip: a small knob over the last turn
  lathe(img, cx, 4, 10, (yy) => Math.sqrt(Math.max(0, 9 - (yy - 7) * (yy - 7))) * 0.95, foliage(YEW, 3, 9));
  rimLit(img, 0, 0, 29, y, YEW, 1, { right: cx });
  sprig(img, 6, 57, -1, -1, 4, YEW, 3); sprig(img, 5, 34, -1.2, -0.6, 3, YEW, 3);
  caisse(img, 2, y, 26, yb, { paint: [ST, 4], seed: 3, peel: 0.35 });
});

// ---------------------------------------------------------------- 2 three-tier box in a lead tub
// a cast-lead tub: a heavy rolled lip, a raised border, the front parted into three panels by reeded pilasters, a sunflower roundel in the
// middle and a hanging husk-drop in each side panel, all in relief; a pale oxide on the lip, damp at the foot
function leadTub(img, x, y, w, yb, seed = 1) { const h = yb - y + 1, T = (X, Y, t) => img.px(X, Y, idx(LEAD, t));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 2; if (j < 4) t = [4, 3, 2, 0][j]; else if (j === h - 1) t = 1; if (i === w - 1 && j > 3) t += 1; if (i === 0 && j > 3) t -= 1; T(x + i, y + j, t); }
  for (let i = -1; i <= w; i++) { T(x + i, y, i >= w - 2 ? 4 : 3); T(x + i, y + 1, i >= w - 3 ? 4 : 3); T(x + i, y + 2, 2); }                 // the lip stands proud
  const fy0 = y + 5, fy1 = yb - 2; const relief = (X, Y, lit) => { T(X, Y, lit ? 4 : 3); };
  for (let i = x + 1; i < x + w - 1; i++) { T(i, fy0, 3); T(i, fy1, 3); T(i, fy1 + 1, 1); }
  const pil = [x + Math.round(w / 3) - 1, x + Math.round(2 * w / 3) - 1]; for (const px of pil) for (let j = fy0; j <= fy1; j++) { T(px, j, 1); T(px + 1, j, 4); T(px + 2, j, 3); }
  // a husk swag cast in each side panel: hung from a boss at each top corner, sagging to a drop at its middle; lit on its upper edge
  for (const [p0, p1] of [[x + 1, pil[0] - 1], [pil[1] + 3, x + w - 2]]) { const sy = fy0 + 2, sag = Math.max(3, Math.round((fy1 - fy0) * 0.42)), L = p1 - p0;
    for (let X = p0 + 1; X <= p1 - 1; X++) { const t = (X - p0) / L, Y = Math.round(sy + Math.sin(t * Math.PI) * sag), husk = ((X - p0) % 2) === 0; T(X, Y, husk ? 4 : 3); T(X, Y + 1, husk ? 2 : 1); if (t > 0.25 && t < 0.75) T(X, Y + 2, 1); }
    for (const bx of [p0 + 1, p1 - 1]) { T(bx, sy - 1, 4); T(bx, sy, 3); }
    const mx = Math.round((p0 + p1) / 2), my = Math.round(sy + sag) + 2; for (let j = 0; j < 3; j++) { T(mx, my + j, j === 2 ? 1 : 4 - j); } }
  // the middle panel: a raised plain tablet with a lit bead round it (the plumber's place for a date, left blank)
  { const tx0 = pil[0] + 4, tx1 = pil[1] - 2, ty0 = fy0 + 2, ty1 = fy1 - 2; for (let X = tx0; X <= tx1; X++) for (let Y = ty0; Y <= ty1; Y++) T(X, Y, Y === ty0 ? 4 : X === tx1 ? 3 : Y === ty1 ? 1 : X === tx0 ? 1 : 2); }
  // pale oxide in clusters on the lit lip, one wash down the right panel; the foot dark with damp
  for (let i = 1; i < w - 1; i += 2) if (H(i >> 1, seed, 3) > 0.5) { img.px(x + i, y, LM[2]); img.px(x + i + 1, y, LM[1]); }
  for (let j = 3; j < 9; j++) { const X = x + w - 6 + (j > 6 ? 1 : 0); if (img.a(X, y + j)) img.px(X, y + j, j < 7 ? LM[1] : LEAD[3]); }
  for (let i = 0; i < w; i += 2) if (H(i >> 1, seed, 8) > 0.35) { img.px(x + i, yb - 1, LEAD[1]); img.px(x + i + 1, yb - 1, LEAD[1]); } }
const tierLead = () => mk(40, 70, (img) => {
  const cx = 20, yb = 69;
  // the stem, a bare grey-brown trunk with its bark lit east
  for (let y = 6; y < 50; y++) { img.px(cx - 1, y, BK[3]); img.px(cx, y, BK[4]); }
  // three discs and a crown ball, each a clipped drum with rounded rims (lathe), box green
  const drum = (yt, h, R, c) => lathe(img, cx, yt, yt + h - 1, (yy) => { const d = Math.min(yy - yt, yt + h - yy), k = c; return d >= k ? R : R - k + Math.sqrt(Math.max(0, k * k - (k - d) * (k - d))); }, foliage(BOX, 3, 11 + yt, { k: 0.9 }));
  drum(40, 10, 15, 4); drum(26, 8, 11, 3.5); drum(14, 7, 7.5, 3);
  lathe(img, cx, 2, 11, (yy) => Math.sqrt(Math.max(0, 20.25 - (yy - 6.5) * (yy - 6.5))), foliage(BOX, 3, 5));
  rimLit(img, 0, 0, 39, 52, BOX, 1, { right: cx - 2 });
  sprig(img, 8, 41, -1, -1.4, 4, BOX, 3); sprig(img, 31, 27, 1.2, -1, 3, BOX, 3);
  // the earth just over the lip and the tub
  bed(img, 9, 52, 22, 2, 5);
  leadTub(img, 5, 52, 30, yb, 4);
});

// ---------------------------------------------------------------- 3 pompom box in an Impruneta garland pot
// a terracotta pot: a rolled rim, a garland of leaves and fruit in relief under it, tapering to a foot; lime bloom on it
function garlandPot(img, cx, y, yb, rTop, rFoot, seed = 1) { const h = yb - y;
  lathe(img, cx, y + 4, yb - 2, (yy) => lerp(rTop - 1, rFoot, Math.pow((yy - y - 4) / (h - 6), 1.1)), solid(TERRA, 2));
  lathe(img, cx, y, y + 3, () => rTop + 0.6, (x, yy, l) => idx(TERRA, 2 + band(l) + (yy === y ? 1 : yy === y + 3 ? -1 : 0)));        // the rolled rim
  lathe(img, cx, yb - 2, yb, () => rFoot + 0.8, solid(TERRA, 1));                                                                       // the foot ring
  // the garland: a band of leaf-and-berry relief, each boss lit on its upper right
  const gy = y + 5, gx0 = Math.round(cx - rTop + 2), gx1 = Math.round(cx + rTop - 2); for (let X = gx0; X < gx1; X++) { const t = (X - gx0) / (gx1 - gx0), sw = Math.sin(((t * 2) % 1) * Math.PI) * 2.2, Y = Math.round(gy + sw), u = (X - cx) / rTop, lt = u > 0.15 ? 1 : 0;
    img.px(X, Y, TERRA[3 + lt]); img.px(X, Y + 1, TERRA[1]); if (X % 2) img.px(X, Y - 1, TERRA[2 + lt]); }
  for (const X of [gx0, Math.round(cx), gx1 - 1]) { img.px(X, gy - 1, TERRA[4]); img.px(X, gy, TERRA[3]); img.px(X, gy + 1, TERRA[1]); }
  bloom(img, cx - rTop, y + 9, rTop * 2, h - 11, 0.07, seed, FC[2], FC[2]); }
const pompomPot = () => mk(30, 60, (img) => {
  const cx = 15, yb = 59;
  // the twisted bare stem: two strands wound round each other, lit east
  for (let y = 8; y < 44; y++) { const s = Math.round(Math.sin(y * 0.55) * 1.2); img.px(cx - 1 + s, y, BK[3]); img.px(cx + s, y, BK[4]); img.px(cx - 1 - s, y, BK[2]); }
  const ballAt = (cy, r, seed) => lathe(img, cx, Math.round(cy - r), Math.round(cy + r), (yy) => Math.sqrt(Math.max(0, r * r - (yy - cy) * (yy - cy))), foliage(BOX, 3, seed, { k: 1 }));
  ballAt(37, 8.6, 3); ballAt(22.5, 6.8, 4); ballAt(9.5, 5.4, 5);
  rimLit(img, 0, 0, 29, 46, BOX, 1, { right: cx });
  sprig(img, 7, 33, -1, -0.8, 3, BOX, 3); sprig(img, 11, 3, -0.6, -1, 3, BOX, 3);
  bed(img, 7, 45, 16, 2, 6);
  garlandPot(img, cx, 44, yb, 11, 7.5, 3);
});

// ---------------------------------------------------------------- 4 box cone in a honey-stone campana vase on a socle
const coneVase = () => mk(28, 60, (img) => {
  const cx = 14, yb = 59;
  // the socle: a square block with a lit cap and a damp foot, moss in its joint
  block(img, 6, 52, 16, 8, LS, 4, { seed: 4, damp: 2 }); moulding(img, 5, 50, 18, [2, 0], LS, 4); moss(img, 6, 52, 16, 2, 0.35, 5);
  // the vase: foot, stem, a gadrooned belly flaring to an egg-and-dart rim (honey stone, turned)
  lathe(img, cx, 47, 49, () => 5.5, solid(LS, 4));
  lathe(img, cx, 44, 46, () => 3.2, solid(LS, 3));
  lathe(img, cx, 33, 43, (yy) => lerp(9.6, 4.2, Math.pow((yy - 33) / 10, 0.8)), (x, y, l, u) => { const g = Math.floor((u + 1) * 4.5 + 0.0); return idx(LS, 4 + band(l) + (y > 37 && g % 2 === 1 ? -1 : 0)); });
  lathe(img, cx, 30, 32, () => 10.6, (x, y, l) => idx(LS, 4 + band(l) + (y === 30 ? 1 : y === 32 ? -1 : 0) + (y === 31 && (x & 1) ? -1 : 0)));
  // the cone, clipped to a crisp point; earth showing at the lip
  lathe(img, cx, 3, 30, (yy) => (yy - 3) / 27 * 9.2 + 0.4, foliage(BOX, 3, 8, { k: 0.9 }));
  rimLit(img, 0, 0, 27, 30, BOX, 1, { right: cx });
  bed(img, 6, 30, 16, 1, 3);
  streak(img, 20, 34, 6, 1, 1, 3); crack(img, 9, 35, 6, 2); moss(img, 4, 30, 20, 2, 0.25, 7);
  sprig(img, 7, 16, -1, -1, 3, BOX, 3);
});

// ---------------------------------------------------------------- 5 a box ball gone shaggy in a low plum caisse
// a coopered tub painted plum: tapered staves, two gilded iron hoops worn to the iron, drop-ring handles, the paint flaked to grey oak
function plumTub(img, cx, y, yb, rTop, rFoot, seed = 1) { const h = yb - y;
  for (let j = 0; j <= h; j++) { const v = j / h, r = lerp(rTop, rFoot, v), x0 = Math.round(cx - r), x1 = Math.round(cx + r);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - r)) / (2 * r), st = Math.floor((x - cx + 60) / 4); let t = 2 + cylTone(u); if ((x - cx + 60) % 4 === 0 && x > x0 + 1 && x < x1 - 1) t -= 1; if (j === 0) t += 1; if (j >= h - 1) t -= 1;
      const flake = H(st, (j + st * 3) >> 3, seed) < 0.22 && j > 3 && j < h - 2 && (x - cx + 60) % 4 !== 0 && H(st, j >> 1, seed + 3) < 0.8; img.px(x, y + j, flake ? idx(BK, 3 + (u > 0.6 ? 1 : 0) - (u < 0.2 ? 1 : 0)) : idx(CP, t)); } }
  for (const [hy, wear] of [[2, 0.2], [h - 5, 0.45]]) for (let j = 0; j < 2; j++) { const r = lerp(rTop, rFoot, (hy + j) / h) + 0.4; for (let x = Math.round(cx - r); x < Math.round(cx + r); x++) { const u = (x + 0.5 - (cx - r)) / (2 * r), t = 2 + Math.round(cylTone(u) * 0.8) + (j === 0 ? 0 : -1); img.px(x, y + hy + j, H(x >> 1, hy, seed + 5) < wear ? IR[2 + (j === 0 ? 1 : 0)] : idx(GILT, t)); } }
  // drop-ring handles hung from a lug on each side
  for (const [sx, d] of [[Math.round(cx - rTop) - 1, -1], [Math.round(cx + rTop), 1]]) { img.px(sx, y + 4, IR[3]); img.px(sx, y + 5, IR[2]);
    for (const [dx, dy] of [[0, 6], [d, 7], [d, 8], [d, 9], [0, 10], [-d, 9], [-d, 8], [-d, 7]]) img.px(sx + dx, y + dy, IR[(d > 0 ? dx >= 0 : dx <= 0) ? 4 : 2]); } }
const ballShaggy = () => mk(44, 50, (img) => {
  const cx = 22, yb = 49, R = 14.6, cy = 19;
  // a season without the shears: leafy lumps stand out of the shade side and over the crown, long shoots out of them
  shag(img, cx, cy, R + 1, Math.PI * 0.78, Math.PI * 1.7, BOX, 3, 13, 15); shag(img, cx, cy, R - 0.5, Math.PI * 0.9, Math.PI * 1.55, BOX, 3, 17, 10);
  lathe(img, cx, Math.round(cy - R), Math.round(cy + R), (yy) => Math.sqrt(Math.max(0, R * R - (yy - cy) * (yy - cy))), foliage(BOX, 3, 12, { k: 1 }));
  rimLit(img, 0, 0, 43, 34, BOX, 1, { right: cx + 3 });
  for (const [x, y, dx, dy, l] of [[7, 11, -1, -1.1, 5], [13, 4, -0.5, -1.4, 5], [21, 2, 0.2, -1.5, 4], [5, 19, -1.4, -0.2, 4]]) sprig(img, x, y, dx, dy, l, BOX, 3);
  bed(img, 10, 35, 24, 2, 8);
  plumTub(img, cx, 34, yb, 15, 10.5, 9);
});

// ---------------------------------------------------------------- 6 a yew clipped as a finial, planted in the ground behind box edging
const yewFinial = () => mk(34, 108, (img) => {
  const cx = 17, yb = 107;
  // the profile from the top: a spike, the ball, a neck, a collar, the waist and the great bulb on its skirt
  const prof = [[2, 0.6], [6, 1.4], [9, 2.2], [11, 4.6], [14, 7.2], [18, 8.9], [23, 9.4], [28, 8.6], [32, 6.2], [34, 4.2], [37, 4.0], [39, 8.6], [43, 9.0], [45, 6.0], [48, 5.4],
    [55, 7.6], [64, 11.6], [74, 14.6], [84, 15.6], [92, 14.8], [99, 12.6], [103, 11.6]];
  const rOf = (y) => { for (let k = 0; k + 1 < prof.length; k++) { const [ya, ra] = prof[k], [yb2, rb] = prof[k + 1]; if (y >= ya && y <= yb2) { const t = (y - ya) / (yb2 - ya), s = t * t * (3 - 2 * t); return lerp(ra, rb, s); } } return 0; };
  lathe(img, cx, 2, 103, rOf, foliage(YEW, 3, 21, { k: 0.9, shear: 0 }));
  // the cut lines that part the ball from the neck and the collar from the waist: a dark groove with a lit lip under it
  for (const gy of [33, 44]) for (let x = 0; x < 34; x++) if (img.a(x, gy)) { img.px(x, gy, idx(YEW, 1)); if (img.a(x, gy + 1)) img.px(x, gy + 1, idx(YEW, x > cx ? 4 : 3)); }
  rimLit(img, 0, 0, 33, 100, YEW, 1, { right: cx });
  sprig(img, 3, 80, -1, -0.5, 3, YEW, 3); sprig(img, 11, 13, -1, -1, 3, YEW, 3); sprig(img, 7, 60, -1, -1, 3, YEW, 3);
  // the box edging in front: a low clipped band with a soft crown; one plant died back, its brown twigs standing in a dip
  for (let x = 1; x < 33; x++) { const dead = x >= 9 && x < 13, t = 6 - (x === 1 || x === 32 ? 1 : 0) - (dead ? 2 + (x === 10 || x === 11 ? 1 : 0) : 0); for (let j = 0; j < t; j++) { const y = yb - j, l = j === t - 1 ? 0.95 : j === t - 2 ? 0.7 : x > 26 ? 0.55 : 0.3;
    img.px(x, y, dead ? (j === t - 1 ? WD[(x & 1) ? 3 : 2] : (x + j) % 3 === 0 ? BK[3] : DT[1]) : idx(BOX, 3 + leafTone(x, y, l, 31))); } }
  for (const [x, y] of [[9, yb - 5], [12, yb - 5]]) { img.px(x, y, BK[3]); img.px(x, y - 1, WD[2]); }
});

// ---------------------------------------------------------------- 7 parterre box edging with a ball on its end
const parterreEdge = () => mk(70, 28, (img) => {
  const yb = 27, top = 15;
  // the hedge: a clipped block, flat lit top, rounded shoulders, a soft foot shaded
  for (let x = 2; x < 60; x++) { const e = Math.min(x - 2, 59 - x), drop = e === 0 ? 2 : e === 1 ? 1 : 0; for (let y = top + drop; y <= yb - 2; y++) { const v = (y - top) / (yb - 2 - top); let l = y <= top + drop ? 0.95 : v < 0.18 ? 0.7 : v < 0.75 ? 0.35 : 0.05; if (x === 59 || (x === 58 && v > 0.2)) l += 0.3; if (x <= 3) l -= 0.35;
    img.px(x, y, idx(BOX, 3 + leafTone(x, y, l, 41, { k: 1 }))); } }
  // a gap where a plant died: the crown dips, the hollow is dark with brown twigs standing in it and a few dead leaves on them
  for (let x = 20; x < 27; x++) { const dip = x === 20 || x === 26 ? 1 : x === 21 || x === 25 ? 2 : 3; for (let y = top; y <= yb - 2; y++) { if (y < top + dip) { img.px(x, y, 0); continue; } const tw = (x * 2 + y) % 5 === 0 || (x * 2 - y) % 7 === 0; img.px(x, y, y === top + dip ? WD[(x & 1) ? 3 : 2] : tw ? BK[3] : DT[1]); } }
  for (const [x, y] of [[22, top + 1], [24, top + 2]]) { img.px(x, y, BK[3]); img.px(x, y - 1, WD[3]); img.px(x + 1, y - 1, WD[2]); }
  // the corner ball, sitting on a clipped shoulder at the east end
  const R = 7.4, cx = 61.5, cy = top - 2; lathe(img, cx, Math.round(cy - R), Math.round(cy + R) + 1, (yy) => (yy > cy + R ? 0 : Math.sqrt(Math.max(0, R * R - (yy - cy) * (yy - cy)))), foliage(BOX, 3, 43));
  for (let x = 55; x < 69; x++) for (let y = top + 4; y <= yb - 2; y++) img.px(x, y, idx(BOX, 3 + leafTone(x, y, x > 66 ? 0.62 : 0.3, 44)));
  rimLit(img, 0, 0, 69, yb - 3, BOX, 1);
  sprig(img, 12, top, -0.3, -1, 3, BOX, 3); sprig(img, 40, top, 0.4, -1, 4, BOX, 3); sprig(img, 56, 7, -1, -0.8, 3, BOX, 3);
  // the lead edging strip and the pebble walk at the foot
  for (let x = 1; x < 69; x++) { img.px(x, yb - 1, LEAD[x % 13 === 0 ? 1 : 3]); img.px(x, yb, LEAD[1]); }
  for (let x = 1; x < 69; x += 13) { img.px(x, yb - 2, LEAD[4]); img.px(x + 1, yb - 2, LEAD[3]); }
  pebbles(img, 2, yb, 66, 5);
});

// ---------------------------------------------------------------- 8 treillage obelisk with a jasmine climbing it
// the garden carpenter's lattice painted the livery grey: two stages (square lattice under a moulded rail, diamond lattice over it), a
// boarded cap and a gilt ball on a spike; the far laths seen through the near ones a step darker
const TREL = [ST[1], ST[2], ST[3], ST[4], ST[5]];
const trellisObelisk = () => mk(28, 82, (img) => {
  const cx = 14, yb = 81, T = (x, y, t) => img.px(x, y, idx(TREL, t));
  const S1 = [46, 76], S2 = [23, 42], hw1 = (y) => lerp(8.5, 10.5, (y - S1[0]) / (S1[1] - S1[0])), hw2 = (y) => lerp(4.6, 7.6, (y - S2[0]) / (S2[1] - S2[0]));
  // stage 1: square lattice, the far face first
  for (let y = S1[0]; y <= S1[1]; y++) { const h = hw1(y); for (const f of [-0.42, 0, 0.42]) T(Math.round(cx + f * h), y, 1); if ((y - S1[0]) % 5 === 2) for (let x = Math.round(cx - h) + 2; x < Math.round(cx + h) - 1; x++) T(x, y, 1);
    for (const f of [-0.64, -0.21, 0.21, 0.64]) T(Math.round(cx + f * h), y, f > 0 ? 3 : 2); if ((y - S1[0]) % 5 === 0) for (let x = Math.round(cx - h) + 2; x < Math.round(cx + h) - 1; x++) T(x, y, x > cx ? 4 : 3); }
  // stage 2: diamond lattice
  for (let y = S2[0]; y <= S2[1]; y++) { const h = hw2(y); for (let x = Math.round(cx - h) + 2; x < Math.round(cx + h) - 1; x++) { const a = ((x + y) % 5 + 5) % 5, c = ((x - y) % 5 + 5) % 5; if (a === 0 && c === 0) T(x, y, 4); else if (a === 0) T(x, y, 3); else if (c === 0) T(x, y, 2); else if (((x + y + 2) % 5 + 5) % 5 === 0) T(x, y, 1); } }
  // the corner stiles, raked to the taper, lit east
  for (const s of [-1, 1]) { limb(img, cx + s * hw1(S1[0]), S1[0], cx + s * hw1(S1[1]), yb, 2.2, 2.4, TREL, s > 0 ? 3 : 2); limb(img, cx + s * hw2(S2[0]), S2[0], cx + s * hw2(S2[1]), S2[1] + 3, 2, 2.2, TREL, s > 0 ? 3 : 2); }
  // the rails: a foot rail, the moulded rail between the stages, the cap's bed
  const rail = (y, h, rows) => rows.forEach((d, j) => { for (let x = Math.round(cx - h) - 1; x <= Math.round(cx + h); x++) T(x, y + j, d + (x === Math.round(cx + h) ? 1 : x === Math.round(cx - h) - 1 ? -1 : 0)); });
  rail(S1[1] - 1, hw1(S1[1]), [3, 1]); rail(S1[0] - 4, hw1(S1[0]) + 1, [4, 3, 1, 2]); rail(S2[0] - 3, hw2(S2[0]) + 1, [4, 3, 1]);
  // the boarded cap and the finial
  for (let y = 13; y < S2[0] - 3; y++) { const h = lerp(1.2, 5.6, (y - 13) / (S2[0] - 16)); for (let x = Math.round(cx - h); x < Math.round(cx + h); x++) T(x, y, 2 + (x >= cx ? 1 : 0) + (x === Math.round(cx + h) - 1 ? 1 : 0) - (x === Math.round(cx - h) ? 1 : 0)); }
  img.px(cx, 12, IR[4]); img.px(cx - 1, 12, IR[2]); img.px(cx, 11, IR[3]); giltBall(img, cx + 0.5, 8, 2.6);
  // the jasmine: a woody stem climbing the west stile and across the lattice; leaf clumps thick below and thinning up; white stars
  const vine = []; for (let y = yb - 1; y > 30; y--) { const t = (yb - y) / (yb - 30), h = y > S1[0] - 4 ? hw1(Math.max(S1[0], y)) : hw2(Math.min(S2[1], Math.max(S2[0], y))); vine.push([cx - h * (0.85 - 0.95 * Math.max(0, Math.sin(t * 7.5 - 0.6))) + 0.5, y]); }
  stroke(img, vine, 1, (c, s2) => (s2 | 0) % 5 === 0 ? WD[3] : BK[3], { curve: false });
  const clump = (x, y, lt) => { img.px(x, y, GR[3 + lt]); img.px(x + 1, y, GR[4]); img.px(x, y + 1, LF[2]); img.px(x + 1, y + 1, GR[2 + lt]); if (lt) img.px(x + 2, y, GR[3]); };
  vine.forEach(([vx, vy], k) => { const t = k / vine.length; if (H(k, 3, 7) > 1.1 - t * 0.6 || k % 2) return; const side = H(k, 5, 7) > 0.5 ? 1 : -2, x = Math.round(vx) + side, y = Math.round(vy) - 1; clump(x, y, x > cx ? 1 : 0); if (t < 0.7 && H(k, 6, 7) > 0.2) clump(x + (side > 0 ? 2 : -3), y + 2, 0); if (t < 0.5 && H(k, 8, 7) > 0.3) clump(x + (side > 0 ? -2 : 2), y + 3, 1); if (t < 0.3) clump(x + (side > 0 ? 4 : -4), y + 1, 0); });
  for (const [x, y] of [[cx - 6, 64], [cx - 2, 52], [cx + 3, 58], [cx - 4, 38]]) { img.px(x, y, CR[3]); img.px(x + 1, y, CR[2]); img.px(x, y + 1, CR[1]); }
  // set in a mound of earth, moss creeping on it
  bed(img, 2, yb, 24, 4, 9); moss(img, 3, yb - 3, 22, 3, 0.25, 4);
});

// ---------------------------------------------------------------- 9 auricula theatre
// a potted auricula: a small terracotta pot, a mealy rosette, a stalk and a head of plum flowers with pale eyes (or a dead head)
function auricula(img, x, yb, seed, dead = false, tall = 2) { const pw = 4 + (seed % 2), ph = 4 + ((seed >> 1) % 2);
  for (let j = 0; j < ph; j++) for (let i = 0; i < pw - (j === 0 ? 1 : 0); i++) img.px(x + i + (j === 0 ? 0 : 0), yb - j, TERRA[(j === ph - 1 ? 3 : 2) + (i === pw - 1 ? 1 : i === 0 ? -1 : 0)]);
  const ry = yb - ph; for (let i = -1; i < pw + 1; i++) { const t = i >= pw / 2 ? 3 : 2; img.px(x + i, ry, GR[t]); if (i > -1 && i < pw) img.px(x + i, ry - 1, i === (pw >> 1) ? LM[1] : GR[t + (i === pw - 1 ? 1 : 0)]); }
  const sx = x + (pw >> 1); if (dead) { for (let j = 2; j < 2 + tall + 1; j++) img.px(sx, ry - j, WD[2]); img.px(sx + 1, ry - tall - 2, WD[3]); img.px(sx - 1, ry - tall - 1, WD[2]); return; }
  for (let j = 2; j < 2 + tall; j++) img.px(sx, ry - j, GR[2 + (j & 1)]);
  const fy = ry - 2 - tall - 3, fx = sx - 2; for (const [dx, dy, c] of [[0, 1, CP[2]], [1, 0, CP[3]], [2, 0, CP[4]], [3, 1, CP[3]], [1, 1, CR[2]], [2, 1, CP[3]], [1, 2, CP[1]], [2, 2, CP[2]], [3, 0, CP[4]], [4, 1, CP[2]]]) img.px(fx + dx, fy + dy, c); }
const plantTheatre = () => mk(52, 68, (img) => {
  const x0 = 4, x1 = 47, yb = 67, top = 10;
  // the back: boards painted near-black to show the flowers, in upright planks
  for (let y = top + 6; y < yb - 2; y++) for (let x = x0 + 3; x <= x1 - 3; x++) img.px(x, y, (x - x0) % 6 === 0 ? DP[1] : DP[2]);
  // three stepped shelves, each a lit edge-board with its row of pots; the top one in the pelmet's shadow
  const shelves = [[top + 20, [9, 16, 22, 30, 37], 1], [top + 34, [8, 14, 21, 33, 39], 0], [top + 48, [10, 17, 25, 31, 37], 0]];
  shelves.forEach(([sy, xs, shade], k) => { for (let x = x0 + 3; x <= x1 - 3; x++) { img.px(x, sy, idx(ST, 5 - shade)); img.px(x, sy + 1, idx(ST, 3 - shade)); img.px(x, sy + 2, ST[1]); }
    xs.forEach((px, i) => auricula(img, px, sy - 1, k * 10 + i, (k === 1 && i === 2) || (k === 2 && i === 4), 1 + ((k * 7 + i * 3) % 3))); });
  // a pot knocked over on the middle shelf, its earth spilt; a ring where a pot stood on the top one
  { const sy = top + 33, x = 27; for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) img.px(x + i, sy - j, TERRA[(j === 3 ? 3 : 2) - (i === 0 ? 1 : 0)]); for (let j = 0; j < 4; j++) img.px(x + 5, sy - j, j === 0 || j === 3 ? TERRA[3] : DT[1]); img.px(x + 6, sy, DT[2]); img.px(x + 7, sy, DT[3]); img.px(x + 6, sy - 1, DT[2]); }
  for (let i = 0; i < 4; i++) img.px(43 - 0 + i - 1, top + 19, i === 0 || i === 3 ? DP[2] : ST[3]);
  // the two cheeks with shaped heads, grey with a gilt line, standing on the floor
  for (const [cx, e] of [[x0, -1], [x1 - 3, 1]]) { for (let y = top + 2; y <= yb; y++) for (let i = 0; i < 4; i++) img.px(cx + i, y, idx(ST, 4 + (i === 3 ? 1 : i === 0 ? -1 : 0) + (y === yb ? -1 : 0)));
    for (let y = top + 8; y < yb - 4; y++) img.px(cx + (e < 0 ? 2 : 1), y, GILT[1]); }
  // the pelmet: a board with a scalloped hem, a gilt fillet, and a little cornice over it; a ball on each end
  for (let y = top; y < top + 6; y++) for (let x = x0 - 1; x <= x1 + 1; x++) img.px(x, y, idx(ST, 4 + (y === top ? 2 : y === top + 1 ? 1 : 0) + (x === x1 + 1 ? 1 : 0)));
  for (let x = x0 - 1; x <= x1 + 1; x++) { const k = ((x - x0 + 1) % 7), d = k < 1 || k > 5 ? 0 : k === 3 ? 3 : k === 2 || k === 4 ? 2 : 1; for (let j = 0; j < d; j++) img.px(x, top + 6 + j, idx(ST, 3 - (j === d - 1 ? 1 : 0))); }
  giltLine(img, x0, top + 3, x1 - x0 + 1, 1, { wear: 0.22, seed: 5, b: 2 });
  moulding(img, x0 - 2, top - 3, x1 - x0 + 5, [2, 1, -1], ST, 4);
  for (const bx of [x0 - 0.5, x1 + 1.5]) giltBall(img, bx, top - 6, 2.2);
  // weather: the paint washed to the grey wood down the cheeks' feet, moss on the cornice
  moss(img, x0 - 2, top - 3, x1 - x0 + 5, 2, 0.3, 6); streak(img, x0 + 1, top + 7, 8, 1, 1, 2); streak(img, x1 - 1, top + 12, 6, 1, 1, 3);
});

export const ITEMS = [
  item('sf_spiral_caisse', 'Spiral yew in a Versailles caisse', spiralCaisse),
  item('sf_tier_lead', 'Three-tier box in a lead tub', tierLead),
  item('sf_pompom_pot', 'Pompom box in a garland pot', pompomPot),
  item('sf_cone_vase', 'Box cone in a stone vase', coneVase),
  item('sf_ball_shaggy', 'Box ball gone shaggy', ballShaggy),
  item('sf_yew_finial', 'Yew clipped as a finial', yewFinial),
  item('sf_parterre_edge', 'Parterre box edging', parterreEdge),
  item('sf_trellis_obelisk', 'Treillage obelisk with jasmine', trellisObelisk),
  item('sf_plant_theatre', 'Auricula theatre', plantTheatre),
];
