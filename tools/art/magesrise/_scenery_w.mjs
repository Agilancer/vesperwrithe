// Mages' Rise scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why)
// wall (sw_, mounted on the back wall; no side over 72)
//  sw_glyph_plaque    Glyph plaque              32x40 [50] a dressed ward-stone tablet under a drip mould: a sunk panel with one great ward-glyph glowing
//                                                         faint violet in its cut, four brass ward-nails etched to it, rain stains from the hood's ends
//  sw_blue_gonfalon   The Rise's gonfalon       36x70 [34] a royal-blue three-tailed gonfalon on a turned crossbar slung by a cord from a wall hook, the
//                                                         pale ward-ring and tower of the Rise sewn on it, folds in three tones
//  sw_ward_lamp       Ward-lamp on a bracket    30x46 [70] a twisted-iron arm with a scroll brace; a tower-capped lantern of dark blue panes, a cold blue
//                                                         flame in it at ~80 (no `flames`: the engine's live flame is warm; this one gives no heat)
//  sw_chain_swag      The Duke's chain          66x30 [58] two staples in the wall, the Duke's ochre-painted chain sagging between, his padlock joining the ends,
//                                                         his ochre sash knotted at one staple: the wards held under his lock
//  sw_interlace_window Interlace window         36x48 [38] a round-headed window in ablaq-banded voussoirs, a pierced stone screen of interlaced strands
//                                                         (over and under) before the night, a glyph tympanum, a drip-grooved sill (24 x 36 opening)
//  sw_wand_case       Wand case                 30x34 [46] a shallow oak wall case, its back lined with royal-blue baize, four ward-rods on brass pins
//                                                         (ebony, yew, blackthorn, bone), the unfaded ghost where a fifth was taken
//  sw_bell_bracket    Ward-bell on a bracket    38x50 [52] a twisted-iron bracket; a squat bronze ward-bell with a band of glyphs cut round its waist and a
//                                                         brass wind-tongue on its clapper cord: the wind rings the ward
//  (_scenery_x) sw_sigil_shield, sw_rune_calendar, sw_crystal_niche, sw_mantle_peg, sw_crystal_breach, sw_dukes_writ
// ceiling (sc_, hung from the top row; the engine keeps 96 px clear under them) in _scenery_y:
//  sc_orb_lamp        Ward-orb lamp             a conical slate hood on a chain, a frosted violet-white orb held in a glyph-plated band cage, a knop under
//  sc_ward_bell       Chained ward-bell         an almond-mouthed bronze ward-bell with rows of bosses and a glyph panel, on a chain from a ceiling eye
//  sc_hung_crystal    Hung crystal              a violet crystal cluster on its rock, slung in an iron strap cradle, points up and out (never down)
//  sc_banner_pole     Banner on a hung pole     a royal-blue banner on a pole slung by two chains, the Duke's ochre sash knotted round the pole
//  sc_tower_censer    Tower censer              a bronze censer cast as a little warded tower with a conical cap, pierced with glyphs, a thin smoke
//  sc_charm_string    Ward-charm string         a knotted cord from a hook strung with brass glyph-discs, a slate token and a blue tag, tapering to one tail
//  sc_crotal_rope     Crotal bell-rope          a rope from a ceiling pulley block with crotal ward-bells (pellet bells) seized on at intervals, a tassel
// front (sx_, at 'floor', layer 'front', drawn over him: at most 40 tall) in _scenery_z:
//  sx_crystal_shards  Crystal shards            violet and blue shards broken loose on a cracked flag, a few stubs still rooted
//  sx_glyph_tile      Fallen glyph tile         a broken ward tile canted against a rubble lump, its glyph faintly alight
//  sx_sprung_lock     Sprung padlock            the Duke's chain end in a heap with his padlock, its shackle sprung open
//  sx_low_wardstone   Low ward-stone            a squat round-shouldered boundary ward-stone, sunk and leaning, a glyph band faint
//  sx_pried_brass     Pried brass ring          an arc of brass inlay torn up out of a ward circle, curling, its nails bent
//  sx_slipped_slates  Slipped slates            lozenge-cut slates fallen from a tower skin, two broken, a bent slate nail
//  sx_torn_colours    Torn colours              the guard's royal-blue colours torn down in a heap on their snapped staff
import { mk, item, lift, over, step, shade, block, bar, bolt, wardNail, stone, pit, glyph, glyphPx, microRun, ring, chainPath, chainV, staple, path, cord,
  crystal, cluster, folds, foldTone, drapeZ, drapeTone, lathe, haze, bay, H, idx, cl, lerp, OL, PL, ST, DP, I, GD, BZ, GV, GL, IC, WD, BK, MO, MS, CL, SK, MB, RB, GB, BN, SH, OC, BR } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_glyph_plaque
// a dressed ward-stone tablet set in the wall under a projecting drip mould, a sill under it; a sunk panel holds one great glyph whose cut
// glows faintly; four brass ward-nails at the panel's corners are etched to the glyph; rain has stained down from the ends of the hood
const glyphPlaque = () => mk(32, 40, (img) => {
  stone(img, 1, 1, 30, 3, PL, 3, { bev: false }); for (let x = 2; x < 30; x++) img.px(x, 4, PL[1]); img.px(1, 3, PL[1]); img.px(30, 3, PL[3]);   // the drip mould, its shadowed cavetto
  stone(img, 3, 5, 26, 30, PL, 3, { chips: [[0, 29, 3], [25, 1, 2]] });
  const x0 = 7, y0 = 9, w = 18, h = 22;                                                                                  // the sunk panel
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { let c = PL[2]; if (y === y0 || x === x0 + w - 1) c = PL[1]; else if (y === y0 + h - 1 || x === x0) c = PL[4]; img.px(x, y, c); }
  img.px(x0, y0, PL[1]); img.px(x0 + w - 1, y0 + h - 1, PL[2]);
  // the ward-nails and the lines etched from them toward the glyph
  const N = [[x0 + 2, y0 + 2], [x0 + w - 4, y0 + 2], [x0 + 2, y0 + h - 4], [x0 + w - 4, y0 + h - 4]];
  for (const [nx, ny] of N) { const tx = x0 + w / 2 - 0.5, ty = y0 + h / 2 - 0.5, L = Math.hypot(tx - nx, ty - ny); for (let s = 2.5; s < L - 6; s += 0.5) { const X = Math.round(nx + 0.5 + (tx - nx) * s / L), Y = Math.round(ny + 0.5 + (ty - ny) * s / L); img.px(X, Y, PL[1]); } }
  glyph(img, 0, x0 + 4, y0 + 3, 10, 16, { glow: true, seed: 5 });
  for (const [nx, ny] of N) wardNail(img, nx, ny);
  stone(img, 2, 35, 28, 3, PL, 3, { bev: false }); for (let x = 3; x < 29; x++) img.px(x, 37, PL[1]);                    // the sill
  // rain stains off the hood's ends, down the tablet's edges, and a pit or two
  for (const [sx, len] of [[3, 14], [4, 9], [27, 11], [26, 6]]) for (let j = 0; j < len; j++) step(img, sx, 5 + j + (j > len - 3 ? 1 : 0), -1);
  pit(img, 22, 33, 1); pit(img, 5, 21, 0); pit(img, 26, 26, 2);
});

// ------------------------------------------------------------ sw_blue_gonfalon
// a royal-blue gonfalon: a turned crossbar with brass finials slung by a cord from a hook in the wall, the cloth hung from it on loops, falling
// in folds to three tails, each tail tipped with a small brass tassel; the Rise's device sewn in pale cloth: a ward-ring round a tower
const gonfalon = () => { const W = 36, Hh = 70, bx0 = 5, bx1 = 30, by = 10, yb = 58;
  const seeds = [[7.5, 0.1, 1], [4.2, 0.55, 0.5], [13, 0.3, 0.35]];
  const bottom = (x) => { const k = Math.min(2, Math.floor((x - bx0) / ((bx1 - bx0 + 1) / 3))), t = (x - bx0 - k * (bx1 - bx0 + 1) / 3 + 0.5) / ((bx1 - bx0 + 1) / 3); return yb + Math.round((1 - Math.abs(2 * t - 1)) * 8); };
  return mk(W, Hh, (img) => {
    // the hook, the cord in a triangle to the crossbar's ends
    img.px(17, 1, I[3]); img.px(18, 1, I[4]); img.px(17, 2, I[2]); img.px(18, 2, I[3]); img.px(18, 3, I[4]); img.px(19, 3, I[3]);
    cord(img, [[18, 3], [10, 6.5], [3.5, 9]], { w: 1, R: RB, b: 2 }); cord(img, [[18.5, 3], [26, 6.5], [32.5, 9]], { w: 1, R: RB, b: 3 });
    // the cloth: folds in three tones, a scallop between the loops at its head
    for (let x = bx0; x <= bx1; x++) { const yt = by + 2 + (((x - bx0) % 6) > 0 && ((x - bx0) % 6) < 5 ? 1 : 0), yB = bottom(x), ft = foldTone(x, seeds);
      for (let y = yt; y <= yB; y++) { let t = 2 + ft; if (y >= yB - 1 && yB - yt > 6) t -= 1; if (x === bx0) t -= 1; if (x === bx1) t = Math.max(t, 2); img.px(x, y, idx(GL, cl(t, 0, 3))); } }
    // the device: a pale ring and a tower within, sewn on; shaded with the folds it lies on
    const cx = 17.5, cy = 30; for (let y = cy - 10; y <= cy + 10; y++) for (let x = bx0 + 2; x <= bx1 - 2; x++) { const d = Math.hypot(x + 0.5 - cx - 0.5, (y + 0.5 - cy) * 1.05); if (d < 7.2 || d > 9.3) continue; const t = 5 + foldTone(x, seeds); img.px(x, y, idx(ST, cl(t, 3, 6))); }
    for (const [X, Y] of glyphPx(3, 14, 24, 8, 12)) { const t = 5 + foldTone(X, seeds); img.px(X, Y, idx(ST, cl(t, 3, 6))); img.px(X + 1, Y, idx(ST, cl(t - 1, 3, 6))); }
    // the crossbar (turned, dark wood) with brass finials, the loops of cloth over it
    for (let x = 3; x <= 32; x++) { img.px(x, by, WD[2]); img.px(x, by + 1, WD[1]); } img.px(31, by, WD[3]);
    for (const fx of [1, 33]) { img.px(fx, by, BR[3]); img.px(fx + 1, by, BR[4]); img.px(fx, by + 1, BR[1]); img.px(fx + 1, by + 1, BR[2]); img.px(fx + (fx > 10 ? 1 : 0), by - 1, BR[2]); }
    for (let k = 0; k < 5; k++) { const lx = bx0 + k * 6 + (k === 4 ? -1 : 0); for (let i = 0; i < 2; i++) { img.px(lx + i, by - 1, GL[i ? 3 : 2]); img.px(lx + i, by + 2, GL[1]); } }
    // the tails' tassels: a brass bead and a short tuft
    for (let k = 0; k < 3; k++) { const tx = Math.round(bx0 + (k + 0.5) * (bx1 - bx0 + 1) / 3) - (k === 2 ? 1 : 0), ty = bottom(tx) + 1; img.px(tx, ty, BR[3]); img.px(tx + 1, ty, BR[4]); img.px(tx, ty + 1, BR[1]); img.px(tx + 1, ty + 1, BR[2]); img.px(tx, ty + 2, RB[2]); img.px(tx + 1, ty + 2, RB[3]); img.px(tx, ty + 3, RB[1]); }
  }); };

// ------------------------------------------------------------ sw_ward_lamp
// a wall plate with a twisted-iron arm and a scroll brace; from its end a lantern hangs on a ring: a conical slate cap (the Rise's towers in
// small) with a knop, a band, two dark blue panes between three posts with a cold blue flame on a wick in them, a base and a drip knop
const wardLamp = () => mk(30, 46, (img) => {
  block(img, 1, 2, 5, 22, I, 2, { hi: 1 }); bolt(img, 2, 4, I, 3); bolt(img, 2, 19, I, 3);
  for (let x = 5; x < 24; x++) { const k = (x + 1) % 3; img.px(x, 6, I[k === 0 ? 2 : 4]); img.px(x, 7, I[k === 2 ? 1 : 3]); }                  // the twisted arm
  img.px(24, 6, I[4]); img.px(24, 7, I[3]); img.px(24, 8, I[3]); img.px(23, 8, I[2]);
  cord(img, [[5.5, 20], [8, 15], [12, 11], [17, 8.5]], { w: 2, R: I, b: 3 }); cord(img, [[8, 15], [7, 12.5], [8.5, 11], [10, 12.3]], { w: 1, R: I, b: 4 });   // the scroll brace
  ring(img, 23.5, 10.5, 1.1, 2.5, I, 3);
  const cx = 23;
  // the cap: a slate cone with a knop, its eave band
  for (let j = 0; j < 7; j++) { const hw = 0.8 + j * 0.85; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw + 1); img.px(x, 13 + j, idx(I, 2 + (u > 0.66 ? 1 : u < 0.3 ? -1 : 0) + (j === 6 ? -1 : 0))); } }
  img.px(cx, 13, I[4]); img.px(cx + 1, 14, I[4]);
  for (let x = cx - 6; x <= cx + 6; x++) { img.px(x, 20, BR[x > cx + 2 ? 4 : 3]); img.px(x, 21, BR[1]); }
  // the panes and posts; the flame inside lights the glass a step round it
  const top = 22, hgt = 13, fx = cx, fy = 30;
  for (let j = 0; j < hgt; j++) for (let x = cx - 5; x <= cx + 5; x++) { const d = Math.hypot((x - fx) * 1.1, (top + j - fy + 1) * 0.8); let c = d < 2.5 ? GL[3] : d < 4.6 ? GL[2] : GL[1]; if (j < 2) c = GL[0]; img.px(x, top + j, c); }
  for (const px of [cx - 5, cx, cx + 5]) for (let j = 0; j < hgt; j++) img.px(px, top + j, px > cx ? I[4] : px === cx ? I[3] : I[2]);
  for (let j = 3; j < 9; j++) if (j !== 6) img.px(cx + 4, top + j, IC[4]);                                                        // the moon on the east pane
  // the cold flame on its wick (it stands in the posts' gap: the middle post is behind it)
  img.px(fx, fy + 3, I[1]); img.px(fx, fy + 2, GL[3]); img.px(fx - 1, fy + 1, GL[3]); img.px(fx, fy + 1, IC[5]); img.px(fx + 1, fy + 1, IC[4]); img.px(fx, fy, IC[6]); img.px(fx - 1, fy, IC[4]); img.px(fx + 1, fy, IC[5]); img.px(fx, fy - 1, IC[5]); img.px(fx, fy - 2, IC[4]); img.px(fx + 1, fy - 2, GL[4]);
  // the base and the drip knop
  for (let x = cx - 6; x <= cx + 6; x++) { img.px(x, top + hgt, BR[x > cx + 2 ? 4 : 3]); img.px(x, top + hgt + 1, BR[x > cx + 2 ? 2 : 1]); }
  for (let j = 0; j < 3; j++) { const hw = 3 - j; for (let x = cx - hw; x <= cx + hw - 1; x++) img.px(x, top + hgt + 2 + j, I[x >= cx ? 3 : 2]); } img.px(cx, top + hgt + 5, I[2]);
});

// ------------------------------------------------------------ sw_chain_swag
// two iron staples in the wall; the Duke's chain, painted a dull ochre that has worn off to the iron where it rubs, sags between them; his
// padlock joins the two ends at the low point; his ochre sash knotted round the left staple, its ends hanging
const chainSwag = () => mk(66, 32, (img) => {
  staple(img, 5, 1); staple(img, 59, 1);
  const worn = (x, y) => H(x >> 1, y >> 1, 9) < 0.18;
  const L = [], R = []; for (let k = 0; k <= 10; k++) { const t = k / 10; L.push([lerp(5.5, 31, t), 6 + 14 * Math.sin(t * Math.PI / 2) ** 1.4]); R.push([lerp(59.5, 35, t), 6 + 14 * Math.sin(t * Math.PI / 2) ** 1.4]); }
  chainPath(img, L, { R: OC, b: 2, s: 6, worn }); chainPath(img, R, { R: OC, b: 2, s: 6, ph: 1, worn });
  // the padlock: shackle through both end links, a heavy body, a brass escutcheon, the Duke's chain-mark struck on it
  ring(img, 33, 21, 2.3, 4.2, I, 3, { skip: (x, y) => y > 21 }); for (const sx of [29, 36]) { img.px(sx, 21, I[sx > 33 ? 4 : 2]); img.px(sx, 22, I[sx > 33 ? 3 : 1]); }
  for (let y = 23; y < 31; y++) for (let x = 27; x < 39; x++) { let t = 2; if (y === 23) t = 4; else if (x === 38) t = 3; if (y === 30) t = 1; else if (x === 27) t = 1; if ((x === 27 || x === 38) && (y === 23 || y === 30)) continue; img.px(x, y, OC[cl(t, 0, 4)]); }
  for (const [x, y] of [[28, 24], [29, 24], [37, 29], [36, 29], [28, 29]]) img.px(x, y, I[x > 33 ? 3 : 2]);
  img.px(32, 25, BR[3]); img.px(33, 25, BR[4]); img.px(32, 26, BR[1]); img.px(33, 26, OL); img.px(33, 27, OL); img.px(32, 27, BR[1]);
  for (const [x, y, c] of [[30, 28, OC[1]], [31, 28, OC[1]], [34, 28, OC[1]], [35, 28, OC[1]], [32, 29, OC[3]], [33, 29, OC[3]]]) img.px(x, y, c);
  // the sash knotted at the left staple: a knot and two ends hanging, the cloth in three tones
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(3 + i, 7 + j, OC[cl(2 + (i === 3 ? 1 : 0) + (j === 0 ? 1 : 0) - (j === 3 ? 1 : 0), 0, 4)]);
  for (let j = 0; j < 14; j++) { const x = 3 + Math.round(Math.sin(j / 4) * 0.8); img.px(x, 11 + j, OC[j % 5 === 2 ? 1 : 2]); img.px(x + 1, 11 + j, OC[3]); if (j < 11) img.px(x + 2, 11 + j, OC[j % 4 === 0 ? 4 : 3]); }
  for (let j = 0; j < 9; j++) { const x = 7 + Math.round(j * 0.35); img.px(x, 11 + j, OC[2]); img.px(x + 1, 11 + j, OC[j % 3 === 1 ? 4 : 3]); }
  for (const x of [3, 5]) img.px(x, 25, OC[1]); img.px(4, 25, OC[2]); img.px(10, 20, OC[2]);
});

export const ITEMS = [
  lift(item('sw_glyph_plaque', 'A dressed ward-stone tablet under a drip mould: a sunk panel with one great ward-glyph whose cut glows faint violet, four brass ward-nails etched to it, rain-stained from the hood\'s ends', 'wall', glyphPlaque), 50),
  lift(item('sw_blue_gonfalon', 'The Rise\'s royal-blue gonfalon on a turned crossbar with brass finials, slung by a cord from a wall hook; three tails with brass tassels, the pale ward-ring and tower sewn on it', 'wall', gonfalon), 34),
  lift(item('sw_ward_lamp', 'A ward-lamp on a twisted-iron arm with a scroll brace: a tower-capped lantern of dark blue panes, a cold blue flame on its wick at ~80 (no heat, so no live flame)', 'wall', wardLamp), 70),
  lift(item('sw_chain_swag', 'The Duke\'s chain: two staples in the wall, an ochre-painted chain worn to the iron sagging between, his padlock joining the ends, his ochre sash knotted at one staple', 'wall', chainSwag), 58),
];
