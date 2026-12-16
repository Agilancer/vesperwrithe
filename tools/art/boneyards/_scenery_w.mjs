// The Bone Yards scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why)
// wall (sw_, mounted on the back wall; no side over 72)
//  sw_mural_tablet  Mural monument            40x62 [36] a freestone wall monument: broken pediment and urn finial, a slate tablet of worn lettering between
//                                                         fluted pilasters, an apron carved with a winged hourglass; damp streaks, an iron cramp rusting
//  sw_wreath_nail   Dried wreath on a nail    30x46 [46] a mourning wreath of yew and bay gone dry, hung from a nail by an oxblood ribbon, a bow and tails
//  sw_watch_lantern The Watch's crook lantern 50x42 [72] a horn-paned iron lantern hung from a wall arm that rises into the Watch's crook, its oxblood
//                                                         rag tied on the arm; flame at ~82 (flames)
//  sw_hatchment     Funeral hatchment         56x64 [52] a lozenge board in a black frame on a ring and nail: per pale sable and argent, a gold shield with a
//                                                         chevron and three roundels, a helm and torse, a motto scroll; the paint crazed and damp at its point
//  sw_tool_rack     Sexton's tool rack        70x64 [10] a weathered oak rail in iron holdfasts: a clay-crusted grave spade, a mattock resting on two pegs,
//                                                         a half-moon turf iron and a long iron grave probe
//  sw_fee_board     Table of burial fees      40x58 [38] an arch-headed black board in a moulded frame: crossed spade and mattock in the lunette, a heading
//                                                         and ruled rows of items and sums in cream paint; flaking, damp at the foot
//  sw_hearse_ring   Hearse-horse ring         32x48 [34] a dressed freestone pad leaded with an iron staple, a heavy tethering ring rubbed bright, a canvas
//                                                         nosebag hung on it by its leather strap
//  sw_urn_niche     Urn niche (aedicule)      34x58 [40] a little freestone aedicule (gable, pilasters, sill), an ash urn standing in its dark arched niche,
//                                                         a lettered slate plate under the sill
//  sw_urn_shelf     Shelf of ash urns         64x42 [46] a slate shelf on two scrolled iron brackets: a salt-glazed jar, a lead canister, a clay pot with a
//                                                         tied cloth cover and a paper tag, a black urn on a foot, a small pale one; ash spilt
//  sw_hand_bell     The sexton's dead-bell    24x42 [52] a bronze hand-bell with a turned oak handle, hung by a leather loop from a wall hook, a black crape
//                                                         bow on its collar, the clapper resting at the lip (the bell device)
//  sw_creeper       Old man's beard           64x72 [0]  traveller's joy in winter: a twisted woody stem rising from the foot of the wall into looping bines,
//                                                         grey silky seed heads in puffs, a few dead leaves, two old training nails
//  sw_register_box  Grave-register desk       40x54 [14] an oak wall desk on two brackets: the slope at belt height with the register open on it, the lid
//                                                         swung up against the wall (battens, iron straps, a pasted rule-paper), an inkhorn and quill
//  sw_lancet        Mortuary chapel lancet    30x66 [40] a freestone lancet with a hood mould and label stops, chamfered jambs, diamond quarries of dark
//                                                         glass in lead with the moon on the upper panes, two saddle bars, a broken quarry; sill at 44
// ceiling (sc_, hung from the top row)
//  sc_watch_lantern The Watch's hung lantern  24x76     a pierced-iron drum lantern with a conical roof on a chain from a ceiling eye, a horn door glowing,
//                                                         light through the piercings, the Watch's oxblood rag on its ring (flames)
//  sc_bell_beam     Lych bell on a beam       46x76     an oak beam, two iron hangers and bearings, an oak headstock, a cast bronze bell with an inscription
//                                                         band and verdigris, the clapper, a lever and the bell rope falling to a whipped tail (bell device)
//  sc_lowering_webs Lowering webs on a hook   34x86     an S-hook from a ceiling eye holding canvas lowering webs folded in a hank with their oak toggles and
//                                                         a coiled lowering rope; clay on the bights
//  sc_herb_bunches  Rue and rosemary drying   64x50     a lath slung on two cords from ceiling hooks, five bunches hung head down and tied with twine, each
//                                                         tapering to one tail: silver-green rosemary, blue-green rue with its dry yellow heads
//  sc_pall_pole     Funeral pall on a pole    70x62     a black velvet pall hung over a turned pole slung on cords: a great bone-white cross, a bone border at
//                                                         the hem, a dull fringe, folds in three tones
//  sc_yew_bough     Yew bough                 62x64     a red-barked yew limb coming down out of the canopy, flat two-ranked needle sprays hanging in layers,
//                                                         a few dull red arils
//  sc_ember_pot     The Ashwarden's fire-pot  28x70     a cauldron-bellied iron pot on a bail from an S-hook and chain, its pierced domed lid glowing with
//                                                         embers kept for the pyres (flames), ash on its belly, a thread of smoke
// front (sx_, at 'floor', layer 'front', drawn over him: at most 40 tall)
//  sx_toppled_board Toppled grave board       56x22     a turf tussock and a weathered oak bed-head board fallen from its snapped post, grass through it
//  sx_clods         Grave clods               46x14     spade-cut clods of grave clay, one turf-topped with roots out of its cut face, a flint nodule
//  sx_broken_urn    Broken ash urn            40x18     a glazed ash urn on its side, a shard out of it, its lid rolled off, bone-pale ash spilled with charcoal
//  sx_spade_cut     Spade in the turf cut     44x40     a grave spade driven slantwise into the cut edge of the turf, a lifted turf rolled beside it
//  sx_half_skull    Half-buried skull         24x12     one old skull sunk to the eye in clay, dull, a root through the orbit, moss on the crown (the only one)
//  sx_flint_rubble  Fallen flint and lime     46x14     knapped flints with black glassy faces, a white-rinded nodule, lumps of lime mortar, a broken quoin
//  sx_rail_fallen   Fallen grave rail         58x16     a run of cast-iron grave rail snapped from its kerb stone and fallen aslant into the grass, ball finials
import { mk, item, lift, over, Shape, render, block, bar, bolt, rustRun, rustSpot, ring, hook, nail, path, rope, twine, pole, board, freestone, flint, letters,
  yew, shade, step, folds, H, idx, cl, OL, FS, ST, DP, LM, CR, EA, GR, LF, WD, BK, I, CP, BZ, FL, LS, CL, MO, VG, HL, BN, DT, RU, FB, RG, RB, HR, SR, RT, HP } from './_scenery_kit2.mjs';
const LE = HP.leather;

// ------------------------------------------------------------ sw_mural_tablet
// a mural monument in freestone: broken pediment with an urn finial on a plinth, a dentilled cornice, a frieze with two rosettes, a slate tablet in a
// bolection frame between fluted pilasters, a base moulding and an apron carved with a winged hourglass. Damp streaks under the cornice, a cramp rusting.
const muralTablet = () => mk(40, 62, (img) => { const L = FS;
  // the apron, its slanting sides lit on the east
  const ap = new Shape(40, 62); ap.poly([[7, 46], [33, 46], [31, 51], [25, 56], [20, 60], [15, 56], [9, 51]], 1); render(img, ap, { 1: { R: L, b: 1, mode: 'box', hi: 1 } });
  // the winged hourglass in relief: two plates, the glasses (lit east, shadowed west), the neck; three feathers a wing, tips swept up
  const HG = ['TTTTTTT', 'dGGGGh.', '.dGGh..', '..dh...', '.dGGh..', 'dGGGGh.', 'ppppppp'], tone = { T: L[3], G: L[2], h: L[3], d: L[0], p: L[0] };
  HG.forEach((r, j) => { for (let i = 0; i < 7; i++) if (r[i] !== '.') img.px(17 + i, 47 + j, tone[r[i]]); });
  for (const [dir, x0] of [[1, 24], [-1, 16]]) [[48, 7], [50, 6], [52, 4]].forEach(([y0, len], f) => { for (let s = 0; s < len; s++) { const X = x0 + dir * s, Y = y0 - (s >= len - 2 ? 1 : 0) - (f === 0 && s >= len - 1 ? 1 : 0);
    img.px(X, Y, dir > 0 ? L[3] : L[2]); img.px(X, Y + 1, L[0]); } });
  // the base moulding
  for (let x = 4; x <= 35; x++) { img.px(x, 43, x > 30 ? L[4] : L[3]); img.px(x, 44, L[2]); img.px(x, 45, L[0]); }
  // the pilasters: a shaded west arris, a face, a flute in shadow, a lit east arris; capital and base blocks
  for (const px of [5, 31]) { for (let y = 22; y <= 42; y++) { img.px(px, y, L[1]); img.px(px + 1, y, L[2]); img.px(px + 2, y, L[0]); img.px(px + 3, y, L[3]); }
    for (let i = 0; i < 4; i++) { img.px(px + i, 22, L[3]); img.px(px + i, 41, L[3]); img.px(px + i, 42, L[1]); } }
  // the bolection frame round the tablet (a raised roll: outer face toward its own side, inner face back)
  for (let x = 9; x <= 30; x++) { img.px(x, 22, L[3]); img.px(x, 23, L[1]); img.px(x, 41, L[3]); img.px(x, 42, L[0]); }
  for (let y = 23; y <= 41; y++) { img.px(9, y, L[1]); img.px(10, y, L[3]); img.px(29, y, L[1]); img.px(30, y, L[3]); }
  // the slate tablet: a sheen toward the light, an epitaph cut pale in centred lines (a heading, then smaller lines), a crack
  for (let y = 24; y <= 40; y++) for (let x = 11; x <= 28; x++) img.px(x, y, (x > 23 && y < 29) || (x + y * 0.5 > 40 && y < 27) ? ST[2] : ST[1]);
  letters(img, 13, 25, 15, 1, { ink: ST[4], seed: 3, gh: 3 });
  [[12, 30, 16, 5], [14, 33, 12, 6], [13, 36, 14, 9], [16, 39, 8, 2]].forEach(([x, y, w, sd]) => letters(img, x, y, w, 1, { ink: ST[3], seed: sd, gh: 2, worn: 0.12 }));
  for (const [x, y] of [[24, 34], [25, 35], [25, 36], [26, 37], [26, 38]]) img.px(x, y, ST[0]);
  // the frieze with two rosettes over the pilasters, a fillet of shadow under the cornice
  for (let x = 4; x <= 35; x++) { img.px(x, 19, L[1]); img.px(x, 20, L[1]); img.px(x, 21, L[0]); }
  for (const rx of [6, 32]) { img.px(rx, 19, L[2]); img.px(rx + 1, 19, L[3]); img.px(rx, 20, L[0]); img.px(rx + 1, 20, L[2]); }
  // the cornice: lit top, face, dentils in its shadow
  for (let x = 2; x <= 37; x++) { img.px(x, 15, x > 28 ? L[4] : L[3]); img.px(x, 16, L[2]); img.px(x, 17, L[1]); img.px(x, 18, (x >> 1) % 2 ? L[0] : L[1]); }
  // the broken pediment: two raking cornices rising toward the gap, each with its lit top, face and dark soffit; tympana under them
  for (let x = 2; x <= 15; x++) { const yt = Math.round(14 - (x - 2) * 0.46); for (let y = yt; y <= 14; y++) img.px(x, y, y === yt ? L[2] : y === yt + 1 ? L[2] : y === yt + 2 ? L[0] : L[1]); }
  for (let x = 24; x <= 37; x++) { const yt = Math.round(14 - (37 - x) * 0.46); for (let y = yt; y <= 14; y++) img.px(x, y, y === yt ? L[4] : y === yt + 1 ? L[3] : y === yt + 2 ? L[0] : L[1]); }
  for (let y = 8; y <= 14; y++) { if (img.a(15, y)) img.px(15, y, L[3]); if (img.a(24, y)) img.px(24, y, L[0]); }
  // the plinth in the gap and the urn finial on it (turned: knob, lid, bellied body, stem, foot)
  block(img, 16, 10, 8, 5, L, 1, { hi: 2 });
  const u = new Shape(40, 62); u.turn(20, [[1, 0.8], [2, 1.2], [3, 2.2], [4, 3.4], [6, 3.6], [7, 2.8], [8, 1.4], [9, 2.4]], 1); render(img, u, { 1: { R: L, b: 2, mode: 'cyl' } });
  // weathering: damp runs from the cornice ends, a lime-white run from the cramp, an iron cramp flush across the east rake's joint, rusting
  for (const [x, y, n] of [[3, 19, 10], [36, 19, 8], [33, 23, 6]]) for (let j = 0; j < n; j++) { over(img, x, y + j, j > n - 3 ? L[1] : GR[1]); if (j < n - 4) over(img, x + 1, y + j, LF[2]); }
  for (let i = 0; i < 4; i++) { img.px(28 + i, 12, I[i === 3 ? 3 : 2]); } img.px(28, 13, I[1]); img.px(31, 13, I[1]); rustRun(img, 30, 14, 3, 1);
  // a lost corner off the east end of the cornice
  for (const [x, y] of [[37, 15], [37, 16], [36, 15]]) img.px(x, y, 0);
  return []; });

// ------------------------------------------------------------ sw_wreath_nail
// a mourning wreath of yew sprigs and bay leaves gone dry, wired on a ring; an oxblood ribbon wrapped at its crown runs up to a nail, a bow and two
// short notched tails at its foot; a few bay leaves browned, three clusters of dull berries
const wreathNail = () => mk(30, 44, (img) => { const cx = 15, cy = 23, r0 = 5.2, r1 = 10.8;
  // the ribbon from the nail to the crown
  rope(img, [[14.5, 3], [13, 8], [12, 12.5]], { w: 2, R: CP, b: 1, lay: 99 }); rope(img, [[15.5, 3], [17, 8], [18, 12.5]], { w: 2, R: CP, b: 1, lay: 99 });
  // the dark body of the ring (back layers of needles)
  for (let y = 10; y < 36; y++) for (let x = 2; x < 28; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d >= r0 && d <= r1) img.px(x, y, d > r1 - 1.5 || d < r0 + 1 ? LF[1] : LF[2]); }
  // leaves laid round the ring, all overlapping the same way (clockwise); bay as small lenses with a midrib, yew as needle combs
  const N = 30; for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2 + H(i, 1, 4) * 0.12, rr = r0 + (r1 - r0) * (0.3 + H(i, 2, 4) * 0.42), lx = cx + Math.cos(a) * rr, ly = cy + Math.sin(a) * rr;
    const tx = -Math.sin(a), ty = Math.cos(a), nx = Math.cos(a), ny = Math.sin(a), lit = nx * 0.6 - ny * 0.8, bay = i % 3 === 1, brown = bay && H(i, 5, 4) > 0.6;
    const len = bay ? 5 : 4; for (let s = -1; s < len - 1; s++) for (let k = -1; k <= 1; k++) { const w = bay ? (s === -1 || s === len - 2 ? 0 : 1) : (k === 0 ? 1 : (s + i) % 2 ? 1 : 0); if (Math.abs(k) > w) continue;
      const X = Math.round(lx + tx * s + nx * k * 0.9), Y = Math.round(ly + ty * s + ny * k * 0.9); if (Math.hypot(X + 0.5 - cx, Y + 0.5 - cy) > r1 + 0.6 || Math.hypot(X + 0.5 - cx, Y + 0.5 - cy) < r0 - 0.4) continue;
      let c; if (bay) { const R = brown ? RG : RB; c = idx(R, 2 + (k === 1 ? 1 : k === -1 ? -1 : 0) + (lit > 0.3 ? 1 : lit < -0.4 ? -1 : 0)); if (k === 0 && s > 0 && s < len - 2) c = idx(R, 1 + (lit > 0.3 ? 1 : 0)); }
      else c = k === 0 ? (lit > 0.2 ? GR[3] : GR[2]) : (lit > 0.3 ? GR[2] : lit < -0.4 ? LF[2] : LF[3]); img.px(X, Y, c); } }
  // dull berries, three clusters
  for (const [x, y] of [[8, 17], [21, 29], [11, 30]]) { img.px(x, y, RT[1]); img.px(x + 1, y, RT[2]); img.px(x, y + 1, RT[0]); img.px(x + 1, y + 1, RT[1]); }
  // the ribbon's wrap over the crown
  for (let x = 11; x <= 19; x++) { img.px(x, 12, x > 16 ? CP[2] : CP[1]); img.px(x, 13, CP[1]); img.px(x, 14, CP[0]); }
  // the bow at the foot: a knot, two loops, two short tails with swallow-tail ends
  for (const [lx, d] of [[11, -1], [19, 1]]) for (let y = 32; y <= 36; y++) for (let x = lx - 3; x <= lx + 3; x++) { const u = (x + 0.5 - lx) / 3.3, v = (y + 0.5 - 34) / 2.4, e = u * u + v * v; if (e > 1 || e < 0.3) continue; img.px(x, y, v < -0.2 ? (d > 0 ? CP[2] : CP[1]) : v > 0.3 ? CP[0] : CP[1]); }
  rope(img, [[14, 36], [13, 39], [12, 41.5]], { w: 2, R: CP, b: 1, lay: 99 }); rope(img, [[16, 36], [17.5, 38.5], [19, 40.5]], { w: 2, R: CP, b: 1, lay: 99 });
  block(img, 14, 33, 3, 3, CP, 1, { hi: 1 });
  nail(img, 14, 1);
  return []; });

// ------------------------------------------------------------ sw_watch_lantern
// a wall plate and an iron arm that rises into the Watch's crook, a scroll brace under it, the Watch's oxblood rag knotted on the arm; a square iron
// lantern hangs by its ring from the crook's tip: finial, pyramid roof, eave, a horn pane in two lights warm with the flame, a drip pan
const watchLantern = () => mk(50, 42, (img) => { const cx = 42;
  block(img, 1, 2, 5, 28, I, 2, { hi: 1 }); bolt(img, 2, 4, I, 3); bolt(img, 2, 25, I, 3);
  rope(img, [[5, 14], [12, 14], [20, 13.5], [26, 12], [29.5, 8], [32, 4], [36, 2], [40, 2.5], [42.5, 5], [42.5, 8.5]], { w: 2, R: I, b: 3, lay: 99 });
  rope(img, [[5, 27], [9, 22], [14, 17], [20, 14.5]], { w: 2, R: I, b: 2, lay: 99 }); rope(img, [[9, 22], [7.5, 19], [9, 17], [11, 18]], { w: 1, R: I, b: 3, lay: 99 });
  // the rag: a wrap and two hanging ends
  rope(img, [[24.5, 15], [24, 19], [23, 22]], { w: 2, R: CP, b: 1, lay: 99 }); rope(img, [[26.5, 15], [27.5, 18], [28, 20]], { w: 2, R: CP, b: 1, lay: 99 });
  block(img, 23, 11, 5, 4, CP, 1, { hi: 1 });
  // the lantern
  ring(img, cx, 12, 1, 2.4, I, 3);
  img.px(cx - 1, 15, I[2]); img.px(cx, 15, I[4]); img.px(cx - 1, 16, I[1]); img.px(cx, 16, I[3]);
  for (let j = 0; j < 5; j++) { const hw = 1.5 + j; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, 17 + j, idx(I, 2 + (u > 0.6 ? 1 : u < 0.25 ? -1 : 0) + (j === 0 ? 1 : 0))); } }
  for (let x = cx - 7; x < cx + 7; x++) { img.px(x, 22, I[x > cx + 2 ? 4 : 3]); img.px(x, 23, I[1]); }
  // the body: two corner posts, a lattice bar, the horn warm round the flame and sooted under the eave
  for (let y = 24; y <= 34; y++) for (let x = cx - 6; x < cx + 6; x++) { const dx = Math.abs(x + 0.5 - cx), dy = y - 29.5; let c = dy < -4 ? LS[2] : (dx < 2 && dy > -2 && dy < 3) ? LS[6] : (dx < 3.5 && Math.abs(dy) < 4) ? LS[5] : LS[3]; if (x === cx - 5) c = LS[2]; img.px(x, y, c); }
  for (let y = 24; y <= 34; y++) { img.px(cx - 6, y, I[1]); img.px(cx - 7, y, I[2]); img.px(cx + 5, y, I[3]); img.px(cx + 6, y, I[4]); }
  for (let x = cx - 5; x < cx + 5; x++) img.px(x, 31, I[2]);
  img.px(cx - 1, 29, FL[3]); img.px(cx, 29, FL[4]); img.px(cx - 1, 30, FL[2]); img.px(cx, 30, FL[3]); img.px(cx, 28, FL[4]);
  for (let x = cx - 7; x < cx + 7; x++) { img.px(x, 35, I[x > cx + 2 ? 4 : 3]); img.px(x, 36, I[1]); } for (let x = cx - 2; x < cx + 2; x++) img.px(x, 37, x >= cx ? I[3] : I[2]);
  rustSpot(img, 3, 11); rustRun(img, 3, 17, 6, 1);
  return [[cx, 29]]; });

// ------------------------------------------------------------ sw_hatchment
// a funeral hatchment: a lozenge board in a black moulded frame (a dull gilt fillet inside), hung by a ring from a nail; per pale sable and argent,
// a gold shield with a chevron and three roundels in black, a closed helm on a torse, dark mantling scrolls, a motto scroll; crazed, damp at its point
const hatchment = () => mk(56, 64, (img) => { const cx = 28, cy = 35, R0 = 24.5;
  for (let y = 9; y < 62; y++) for (let x = 2; x < 54; x++) { const ux = x + 0.5 - cx, uy = y + 0.5 - cy, d = Math.abs(ux) + Math.abs(uy); if (d > R0) continue;
    const inw = R0 - d, sx = Math.sign(ux) || 1, sy = Math.sign(uy) || 1, face = sx * 0.6 - sy * 0.8;   // the outward facing of this side of the lozenge
    let c;
    if (inw < 1.1) c = face > 0.5 ? BK[4] : face > -0.5 ? BK[2] : BK[1];
    else if (inw < 2.2) c = face > 0.5 ? BK[3] : BK[2];
    else if (inw < 3.2) c = face > 0.5 ? BK[1] : face < -0.5 ? BK[3] : BK[2];
    else if (inw < 4.1) c = BZ[face > 0 ? 2 : 1];
    else c = x < cx ? (H(x >> 2, y >> 1, 3) > 0.85 ? DP[2] : DP[1]) : (H(x >> 1, y >> 2, 4) > 0.8 ? BN[1] : BN[2]);
    img.px(x, y, c); }
  // mantling: dark scrolls out of the helm
  rope(img, [[24, 22], [19, 22], [16, 26], [17, 31], [19.5, 33]], { w: 2, R: BZ, b: 1, lay: 99 }); rope(img, [[17, 26], [14, 29], [15, 33]], { w: 2, R: BZ, b: 1, lay: 99 });
  rope(img, [[32, 22], [37, 22], [40, 26], [39, 31], [36.5, 33]], { w: 2, R: BK, b: 2, lay: 99 }); rope(img, [[39, 26], [42, 29], [41, 33]], { w: 2, R: BK, b: 2, lay: 99 });
  // the helm (closed, facing east) on its torse
  for (let x = 24; x <= 32; x++) img.px(x, 23, (x & 1) ? BZ[3] : BN[2]);
  const HM = ['..aab..', '.aabbc.', 'aabbbcc', 'akkkkkc', 'aabbbcc', '.aabbc.'], ht = { a: ST[2], b: ST[3], c: ST[4], k: DP[0] };
  HM.forEach((r, j) => { for (let i = 0; i < 7; i++) if (r[i] !== '.') img.px(25 + i, 17 + j, ht[r[i]]); });
  // the shield: or, a chevron sable between three roundels sable
  const sh = (x, y) => { const u = x + 0.5 - cx, v = y - 24; if (v < 0 || v > 17) return false; const hw = v < 9 ? 7 : 7 * Math.sqrt(Math.max(0, 1 - ((v - 9) / 8.6) ** 2)); return Math.abs(u) <= hw; };
  for (let y = 24; y <= 41; y++) for (let x = 18; x < 38; x++) { if (!sh(x, y)) continue; const edge = !sh(x - 1, y) || !sh(x + 1, y) || !sh(x, y - 1) || !sh(x, y + 1);
    const u = x + 0.5 - cx, v = y - 24, chev = Math.abs((v - 6) - (8 - Math.abs(u)) * 0.95) < 1.6 && v > 4; let c = x > cx + 2 ? BZ[4] : x < cx - 4 ? BZ[2] : BZ[3];
    if (chev) c = BK[2]; if (edge) c = BK[1]; img.px(x, y, c); }
  for (const [x, y] of [[23, 27], [31, 27], [27, 37]]) { img.px(x, y, BK[1]); img.px(x + 1, y, BK[2]); img.px(x, y + 1, BK[0]); img.px(x + 1, y + 1, BK[1]); }
  // the motto scroll, its ends folded back
  for (let x = 17; x <= 39; x++) { const y0 = 44 + (x < 21 || x > 35 ? -1 : 0); img.px(x, y0, x > 34 ? CR[3] : CR[2]); img.px(x, y0 + 1, CR[2]); img.px(x, y0 + 2, CR[1]); }
  for (const [x, y] of [[16, 43], [16, 44], [40, 43], [40, 44]]) img.px(x, y, CR[0]);
  letters(img, 21, 45, 15, 1, { ink: CR[0], seed: 5, gh: 1 });
  // age: crazing lines, a flake off the argent, the damp at the foot point
  for (const [x, y] of [[33, 13], [34, 14], [35, 14], [36, 15], [12, 33], [13, 34], [13, 35]]) over(img, x, y, BN[1]);
  for (const [x, y] of [[44, 37], [45, 37], [44, 38]]) over(img, x, y, RB[1]);
  shade(img, 14, 49, 28, 13, 1, (x, y) => y > 52 || H(x >> 1, 7, 2) > 0.5);
  // the ring and the nail it hangs on
  ring(img, 28, 7, 1.2, 2.8, I, 3); nail(img, 27, 4, I);
  return []; });

// ------------------------------------------------------------ sw_tool_rack
// a weathered oak rail held to the wall by two iron holdfasts; oak pegs; a grave spade hung by its T-grip (clay on the blade), a pick-mattock resting
// by its head on two pegs, a half-moon turf iron, and the long iron probe the sexton feels for old coffins with
const toolRack = () => mk(70, 64, (img) => {
  board(img, 2, 3, 66, 7, RB, 2, { seed: 5 });
  // the spade
  const sx = 12; block(img, sx - 3, 4, 7, 2, WD, 2, { hi: 1 }); pole(img, sx, 6, sx, 40, 3, WD, 2, { grain: true, seed: 3 });
  for (let y = 40; y <= 43; y++) for (let x = sx - 1 - (y - 40 >> 1); x <= sx + 1 + (y - 40 >> 1); x++) img.px(x, y, I[x > sx ? 3 : 2]);
  for (let y = 44; y <= 57; y++) { const hw = y > 54 ? 5 - (y - 54) : 5; for (let x = sx - hw; x <= sx + hw; x++) { let c = x === sx + hw ? I[3] : x === sx - hw ? I[1] : I[2]; if (y === 44) c = x > sx ? I[4] : I[3]; if (y === 45) c = I[1]; if (y >= 55) c = x > sx ? I[4] : I[3]; img.px(x, y, c); } }
  for (const [x, y, w] of [[sx - 3, 50, 4], [sx - 4, 52, 6], [sx - 2, 53, 5], [sx + 1, 49, 3]]) for (let i = 0; i < w; i++) { over(img, x + i, y, DT[3]); over(img, x + i, y + 1, DT[2]); }
  rustSpot(img, sx + 2, 47);
  // the mattock: its head across two pegs, the haft hanging
  const mx = 33; pole(img, mx, 10, mx, 44, 3, WD, 1, { grain: true, seed: 7 }); for (let x = mx - 1; x <= mx + 1; x++) img.px(x, 45, WD[0]);
  for (let x = 21; x <= 45; x++) { const pick = x < mx - 2, adze = x > mx + 2, t = pick ? Math.max(0, (x - 21) / 9) : 1; const top = pick ? Math.round(6 - t * 1.5) : adze ? 5 : 4, bot = pick ? Math.round(6 + t * 0.6) : adze ? 7 + Math.round((x - mx - 2) / 5) : 8;
    for (let y = top; y <= bot; y++) img.px(x, y, y === top ? I[4] : y === bot ? I[1] : I[adze && x > 42 ? 3 : 2]); }
  for (let y = 4; y <= 9; y++) { img.px(mx - 2, y, I[1]); img.px(mx + 2, y, I[3]); }
  // the turf iron: T handle, shaft, ferrule, half-moon blade
  const tx = 51; block(img, tx - 3, 4, 7, 2, WD, 2, { hi: 1 }); pole(img, tx, 6, tx, 40, 3, WD, 2, { grain: true, seed: 9 });
  for (let y = 40; y <= 42; y++) for (let x = tx - 1; x <= tx + 1; x++) img.px(x, y, I[x > tx ? 3 : 2]);
  for (let y = 43; y <= 49; y++) for (let x = tx - 7; x <= tx + 7; x++) { const u = (x + 0.5 - (tx + 0.5)) / 7.2, v = (y - 42.5) / 6.6; if (u * u + v * v > 1) continue; const rim = u * u + v * v > 0.62; img.px(x, y, y === 43 ? I[3] : rim ? (u > 0.1 ? I[4] : I[3]) : u > 0.3 ? I[3] : I[2]); }
  // the probe: an iron T and a long rod with a point
  const px = 63; bar(img, px - 3, 4, 7, 2, 3); for (let y = 6; y <= 58; y++) { img.px(px, y, I[2]); img.px(px + 1, y, I[4]); } img.px(px, 59, I[2]); img.px(px + 1, 59, I[3]); img.px(px, 60, I[2]);
  rustRun(img, px, 30, 6, 2);
  // the pegs (round ends seen on the rail) and the holdfasts
  for (const x of [sx, 29, 37, tx, px]) { img.px(x - 1, 7, WD[2]); img.px(x, 7, WD[3]); img.px(x + 1, 7, WD[4]); img.px(x - 1, 8, WD[1]); img.px(x, 8, WD[2]); img.px(x + 1, 8, WD[3]); }
  for (const hx of [5, 57]) { bar(img, hx, 1, 3, 11, 3); bolt(img, hx, 1, I, 3); bolt(img, hx, 10, I, 3); rustRun(img, hx, 12, 3, 1); }
  return []; });

// ------------------------------------------------------------ sw_fee_board
// an arch-headed board in a black moulded frame, nailed at the crown and the foot corners: crossed spade and mattock painted in the lunette, a heading,
// a rule, rows of items and their sums in cream; the paint flaking to grey wood, damp at the foot
const feeBoard = () => mk(40, 58, (img) => { const x0 = 3, x1 = 36, yA = 19, y1 = 54, cxA = 20, rA = 17;
  const inw = (x, y) => { const X = x + 0.5, Y = y + 0.5; if (Y > y1 + 1 || X < x0 || X > x1 + 1) return -1; const side = Math.min(X - x0, x1 + 1 - X, y1 + 1 - Y); return Y < yA ? Math.min(side, rA - Math.hypot(X - cxA, Y - yA)) : side; };
  for (let y = 1; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = inw(x, y); if (d < 0) continue;
    // the outward facing at this point of the frame
    const X = x + 0.5, Y = y + 0.5; let nx = 0, ny = 0; if (Y < yA && rA - Math.hypot(X - cxA, Y - yA) <= Math.min(X - x0, x1 + 1 - X)) { const L = Math.hypot(X - cxA, Y - yA) || 1; nx = (X - cxA) / L; ny = (Y - yA) / L; } else { const m = Math.min(X - x0, x1 + 1 - X, y1 + 1 - Y); if (m === X - x0) nx = -1; else if (m === x1 + 1 - X) nx = 1; else ny = 1; }
    const f = nx * 0.6 - ny * 0.8; let c;
    if (d < 1) c = f > 0.3 ? BK[4] : f < -0.3 ? BK[1] : BK[2]; else if (d < 2) c = BK[3]; else if (d < 3) c = f > 0.3 ? BK[1] : BK[3];
    else c = H(x >> 2, y >> 1, 6) > 0.9 ? HR[1] : BK[1];
    img.px(x, y, c); }
  // crossed spade and mattock in the lunette
  pole(img, 13, 17, 24, 8, 2, CR, 2); pole(img, 27, 17, 16, 8, 2, CR, 2);
  img.poly([[13.5, 6.5], [16.5, 4], [19.5, 7.5], [16.5, 10]], CR[2]); for (const [x, y] of [[16, 4], [17, 5], [18, 6], [19, 7]]) img.px(x, y, CR[3]);
  for (let s = -4; s <= 4; s++) { const X = Math.round(24 + s * 0.6), Y = Math.round(8 + s * 0.8); img.px(X, Y, s > 0 ? CR[1] : CR[3]); img.px(X + 1, Y, CR[2]); }
  // the heading, a rule, the rows of items and sums, a closing rule
  letters(img, 8, 21, 24, 1, { ink: CR[3], seed: 11, gh: 4, head: true, centre: true });
  for (let x = 7; x <= 32; x++) img.px(x, 27, CR[1]);
  for (let r = 0; r < 5; r++) { letters(img, 7, 30 + r * 4, 17, 1, { ink: CR[2], seed: 20 + r, gh: 2 }); letters(img, 27, 30 + r * 4, 6, 1, { ink: CR[2], seed: 40 + r, gh: 2 }); }
  for (let x = 7; x <= 32; x++) img.px(x, 50, CR[1]);
  // flaking: patches of bare grey wood; damp darkening the foot
  for (const [x, y, w, h] of [[29, 34, 3, 2], [10, 46, 4, 2], [31, 12, 2, 3], [6, 24, 2, 2]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((i + j) < w + h - 2) img.px(x + i, y + j, j === 0 ? RB[2] : RB[1]);
  shade(img, x0, 48, 34, 7, 1, (x, y) => y > 51 || H(x >> 1, 3, 8) > 0.55);
  nail(img, 19, 3, I); nail(img, 5, 51, I); nail(img, 33, 51, I); rustRun(img, 33, 53, 2, 1);
  return []; });

// ------------------------------------------------------------ sw_hearse_ring
// a dressed freestone pad set in the wall, an iron staple run in with lead, a heavy tethering ring rubbed bright inside its foot; the hearse horse's
// canvas nosebag hung on it by its leather strap (bound rim, folds, a leather bottom, a patch)
const hearseRing = () => mk(32, 48, (img) => {
  freestone(img, 7, 2, 18, 12, { b: 1, seed: 3 }); for (let x = 8; x < 24; x++) { img.px(x, 3, LM[2]); img.px(x, 12, LM[0]); } for (let y = 3; y < 13; y++) { img.px(8, y, LM[0]); img.px(23, y, LM[2]); }
  for (let y = 5; y <= 9; y++) for (let x = 13; x <= 18; x++) img.px(x, y, (x - 13) + (y - 5) < 2 || (18 - x) + (9 - y) < 2 ? LM[1] : y === 5 ? ST[5] : x === 18 ? ST[4] : ST[3]);
  ring(img, 15.5, 9.5, 0.6, 2, I, 3);
  ring(img, 15.5, 19.5, 4.6, 7.6, I, 2); for (const [x, y] of [[14, 25], [15, 25], [16, 25]]) img.px(x, y, I[5]);
  // the strap over the ring's foot, down to the bag's ears
  rope(img, [[8.5, 33], [10, 28], [13, 25.6], [15.5, 25.4]], { w: 2, R: LE, b: 2, lay: 99 }); rope(img, [[15.5, 25.4], [18, 25.8], [21, 28.5], [22.5, 33]], { w: 2, R: LE, b: 3, lay: 99 });
  for (const [x, y] of [[9, 31], [22, 31]]) { img.px(x, y, BZ[4]); img.px(x + 1, y, BZ[3]); }
  // the bag
  for (let y = 33; y <= 46; y++) { const hw = 9.5 - (y - 33) * 0.12 - (y > 44 ? (y - 44) * 0.8 : 0); for (let x = Math.round(15.5 - hw); x < Math.round(15.5 + hw); x++) { const u = (x + 0.5 - (15.5 - hw)) / (2 * hw);
      let c; if (y <= 34) c = y === 33 ? LE[3] : LE[2]; else if (y >= 44) c = u > 0.7 ? LE[2] : LE[1]; else c = idx(RB, 2 + folds(x, y, 5, 1) + (u > 0.8 ? 1 : u < 0.15 ? -1 : 0)); img.px(x, y, c); } }
  for (let y = 37; y <= 40; y++) for (let x = 17; x <= 20; x++) img.px(x, y, y === 37 || x === 20 ? RG[3] : RG[2]);
  for (const [x, y] of [[17, 41], [19, 41], [16, 38], [16, 40]]) img.px(x, y, RB[0]);
  return []; });

export const ITEMS = [
  lift(item('sw_mural_tablet', 'A freestone mural monument: broken pediment with an urn finial, dentilled cornice, a slate tablet of worn lettering between fluted pilasters, an apron carved with a winged hourglass; damp runs and a rusting cramp', 'wall', muralTablet), 36),
  lift(item('sw_wreath_nail', 'A mourning wreath of yew sprigs and bay gone dry, hung from a nail by an oxblood ribbon wrapped at its crown, a bow and short notched tails at its foot, dull berries', 'wall', wreathNail), 46),
  lift(item('sw_watch_lantern', 'The Lantern Watch\'s lantern: a square horn-paned iron lantern hung from a wall arm that rises into the Watch\'s crook, the Watch\'s oxblood rag knotted on the arm; flame at ~82 (flames)', 'wall', watchLantern), 72),
  lift(item('sw_hatchment', 'A funeral hatchment: a lozenge board in a black moulded frame on a ring and nail, per pale sable and argent, a gold shield with a black chevron and roundels, helm, torse, mantling and motto scroll; crazed and damp at its point', 'wall', hatchment), 52),
  lift(item('sw_tool_rack', 'The sexton\'s tool rack: a weathered oak rail in two iron holdfasts, a clay-crusted grave spade hung by its T-grip, a pick-mattock resting on two pegs, a half-moon turf iron and a long iron grave probe', 'wall', toolRack), 10),
  lift(item('sw_fee_board', 'A table of burial fees: an arch-headed black board in a moulded frame, crossed spade and mattock in the lunette, a heading and ruled rows of items and sums in cream paint, flaking, damp at the foot', 'wall', feeBoard), 38),
  lift(item('sw_hearse_ring', 'A hearse-horse tethering ring: a dressed freestone pad with an iron staple leaded in, a heavy ring rubbed bright, a canvas nosebag hung on it by its leather strap', 'wall', hearseRing), 34),
];
