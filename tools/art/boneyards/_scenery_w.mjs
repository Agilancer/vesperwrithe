// The Bone Yards scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why)
// wall (sw_, mounted on the back wall; no side over 72)
//  sw_mural_tablet  Mural monument            40x62 [36] a freestone wall monument: broken pediment and urn finial, a slate tablet of worn lettering between
//                                                         fluted pilasters, an apron carved with a winged hourglass; damp streaks, an iron cramp rusting
//  sw_wreath_nail   Dried wreath on a nail    30x36 [56] a mourning wreath of yew and bay gone dry, hung from a nail by two narrow crape ribbons in a V
//  sw_watch_lantern The Watch's crook lantern 50x42 [74] the Watch's horn-paned lantern hung from a wall arm that rises into the Watch's crook, its madder
//                                                         rag tied on the arm; flame at ~82 (flames)
//  sw_hatchment     Funeral hatchment         56x64 [52] a lozenge board in a black frame on a ring and nail: per pale sable and argent, a gold shield with a
//                                                         chevron and three roundels, a helm and torse, a motto scroll; the paint crazed and damp at its point
//  sw_tool_rack     Sexton's tool rack        70x64 [10] a weathered oak rail in iron holdfasts: a clay-crusted grave spade, a mattock resting on two pegs,
//                                                         a half-moon turf iron and a long iron grave probe
//  sw_fee_board     Table of burial fees      40x58 [38] a square black board in a moulded frame under a cornice: crossed spade and mattock, a heading
//                                                         and ruled rows of items and sums in cream paint; flaking, damp at the foot
//  sw_hearse_ring   Hearse-horse ring         32x56 [27] a dressed freestone pad leaded with an iron staple, a heavy tethering ring rubbed bright, a canvas
//                                                         nosebag hung off to one side by one long strap, tipped, its wide mouth sagging open
//  sw_urn_niche     Urn niche (aedicule)      34x58 [40] a little freestone aedicule (gable, pilasters, sill), an ash urn standing in its dark arched niche,
//                                                         a lettered slate plate under the sill
//  sw_urn_shelf     Shelf of ash urns         64x40 [48] a slate shelf on two freestone corbels: a salt-glazed jar, a lead canister, a clay pot with a
//                                                         tied cloth cover and a paper tag, a black urn on a foot, a small pale one; ash spilt
//  sw_hand_bell     The sexton's dead-bell    24x42 [52] a bronze hand-bell with a turned oak handle, hung by a leather loop from a wall hook, a black crape
//                                                         bow on its collar, the clapper resting at the lip (the bell device)
//  sw_bramble       Bramble at the wall foot  66x66 [0]  dead canes and stumps in its crown, wine-red canes arching up and over with thorns on their backs,
//                                                         one tip-rooted, three-leaflet leaves (the old ones purple for winter), withered berries
//  sw_register_box  Grave-register desk       40x54 [14] an oak wall desk on two brackets: the slope at belt height with the register open on it, the lid
//                                                         swung up against the wall (battens, iron straps, a pasted rule-paper), an inkhorn and quill
//  sw_lancet        Mortuary chapel lancet    30x66 [40] a freestone lancet with a hood mould and label stops, chamfered jambs, diamond quarries of dark
//                                                         glass in lead with the moon on the upper panes, two saddle bars, a broken quarry; sill at 44
// ceiling (sc_, hung from the top row)
//  sc_watch_lantern The Watch's hung lantern  24x70     the Watch's horn-paned lantern (its one design, pierced cone cap, drip pan) on a chain from a
//                                                         ceiling eye, the Watch's madder rag on its ring (flames)
//  sc_bell_beam     Lych bell on a beam       46x76     an oak beam, two iron hangers and bearings, an oak headstock, a cast bronze bell with an inscription
//                                                         band and verdigris, the clapper, a lever and the bell rope falling to a whipped tail (bell device)
//  sc_lowering_webs Lowering webs on a hook   34x86     an S-hook from a ceiling eye holding canvas lowering webs folded in a hank with their oak toggles and
//                                                         a coiled lowering rope; clay on the bights
//  sc_herb_bunches  Rue and rosemary drying   64x50     a lath slung on two cords from ceiling hooks, four bunches hung head down and tied with twine, each
//                                                         tapering to one tail: silver-green rosemary, blue-green rue with its dry yellow heads
//  sc_pall_pole     Funeral pall on a pole    70x62     a black velvet pall hung over a turned pole slung on cords: a great bone-white cross, a bone border at
//                                                         the hem, a dull fringe, folds in three tones
//  sc_yew_bough     Yew bough                 62x64     a red-barked yew limb coming down out of the canopy, flat two-ranked needle sprays hanging in layers,
//                                                         a few dull red arils
//  sc_ember_pot     The Ashwarden's fire-pot  28x70     a cauldron-bellied iron pot on a bail from an S-hook and chain, its pierced domed lid glowing with
//                                                         embers kept for the pyres (flames), soot on its shoulder, a thread of smoke
// front (sx_, at 'floor', layer 'front', drawn over him: at most 40 tall)
//  sx_toppled_board Toppled grave board       56x26     a weathered oak bed-head board still nailed to one post, its other end fallen into a turf tussock
//  sx_clods         Grave clods               46x14     spade-cut clods of grave clay, one turf-topped with roots out of its cut face, a flint nodule
//  sx_broken_urn    Broken ash urn            40x18     a glazed ash urn on its side, a shard out of it, its lid rolled off, bone-pale ash spilled with charcoal
//  sx_spade_cut     Spade in the turf cut     44x38     a D-grip grave spade driven slantwise in at the foot of a cut turf bank, lifted turves stacked by it
//  sx_turned_bones  Turned-up bones           40x14     a heap of turned grave clay with a dull old thigh bone and a rib lying on it (the only bones in the set)
//  sx_flint_rubble  Fallen flint and lime     46x14     knapped flints with black glassy faces, a white-rinded nodule, lumps of lime mortar, a broken quoin
//  sx_rail_fallen   Fallen grave rail         58x24     a run of cast-iron grave rail snapped from its kerb stone and fallen aslant into the grass, ball finials
import { watchLantern as lanternBody } from './_large_kit.mjs';
import { mk, item, lift, over, Shape, render, block, bar, bolt, rustRun, rustSpot, ring, hook, nail, path, rope, twine, pole, board, freestone, flint, letters,
  yew, shade, step, folds, H, idx, cl, OL, FS, ST, DP, LM, CR, EA, GR, LF, WD, BK, I, CP, CQ, BZ, FL, LS, CL, MO, VG, HL, BN, DT, RU, FB, RG, RB, HR, SR, RT, HP } from './_scenery_kit2.mjs';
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
// a mourning wreath of yew sprigs and bay leaves gone dry, wired on a ring, hung from a nail by two narrow black crape ribbons in a wide V (no bow, no
// tails, no wrap: a cone over a ring over tails reads as a hooded figure); a few bay leaves browned, three clusters of dull berries
const wreathNail = () => mk(30, 44, (img) => { const cx = 15, cy = 23, r0 = 5, r1 = 10.6;
  // the dark body of the ring (back layers of needles), its rim lumpy where the sprigs were wired on
  const rim = (a) => r1 - 0.8 + Math.sin(a * 7 + 1) * 0.5 + Math.sin(a * 3) * 0.4;
  for (let y = 10; y < 36; y++) for (let x = 2; x < 28; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (d >= r0 && d <= rim(a)) img.px(x, y, d > rim(a) - 1.3 || d < r0 + 1 ? LF[1] : LF[2]); }
  // sprigs laid round the ring, all overlapping one way (clockwise): yew combs, dried bay lenses with a midrib, some gone brown
  const N = 30; for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2 + H(i, 1, 4) * 0.14, rr = r0 + (r1 - r0) * (0.3 + H(i, 2, 4) * 0.4), lx = cx + Math.cos(a) * rr, ly = cy + Math.sin(a) * rr;
    const tx = -Math.sin(a), ty = Math.cos(a), nx = Math.cos(a), ny = Math.sin(a), lit = nx * 0.6 - ny * 0.8, bay = i % 3 === 1, brown = H(i, 5, 4) > (bay ? 0.45 : 0.8);
    const len = bay ? 5 : 4; for (let s = -1; s < len - 1; s++) for (let k = -1; k <= 1; k++) { const w = bay ? (s === -1 || s === len - 2 ? 0 : 1) : (k === 0 ? 1 : (s + i) % 2 ? 1 : 0); if (Math.abs(k) > w) continue;
      const X = Math.round(lx + tx * s + nx * k * 0.9), Y = Math.round(ly + ty * s + ny * k * 0.9), d = Math.hypot(X + 0.5 - cx, Y + 0.5 - cy); if (d > r1 + 0.4 || d < r0 - 0.4) continue;
      let c; if (bay) { const R = brown ? RG : RB; c = idx(R, 1 + (k === 1 ? 1 : 0) + (lit > 0.3 ? 1 : lit < -0.4 ? -1 : 0)); if (k === 0 && s > 0 && s < len - 2) c = idx(R, 1); }
      else if (brown) c = k === 0 ? RG[2] : RG[1];
      else c = k === 0 ? (lit > 0.2 ? GR[2] : GR[1]) : (lit > 0.3 ? GR[2] : lit < -0.4 ? LF[1] : LF[3]); img.px(X, Y, c); } }
  // everlasting flowers gone dull, four clusters with dark eyes
  for (const [x, y] of [[7, 19], [21, 15], [22, 27], [9, 29]]) { img.px(x, y, CR[1]); img.px(x + 1, y, CR[2]); img.px(x, y + 1, CR[0]); img.px(x + 1, y + 1, CR[1]); img.px(x + 1, y - 1, CR[1]); img.px(x - 1, y + 1, CR[0]); }
  // two narrow crape ribbons in a wide V from the nail down to the ring's shoulders, each knotted round the ring there
  for (const [x1, y1, c] of [[8.5, 15.5, HR[1]], [21.5, 15.5, HR[2]]]) { for (let t = 0; t <= 1; t += 0.03) img.px(Math.round(15 + (x1 - 15) * t), Math.round(3 + (y1 - 3) * t), c);
    img.px(Math.round(x1), Math.round(y1) + 1, HR[0]); img.px(Math.round(x1) + (x1 > 15 ? -1 : 1), Math.round(y1) + 1, x1 > 15 ? FB[1] : HR[1]); }
  nail(img, 14, 1);
  return []; });

// ------------------------------------------------------------ sw_watch_lantern
// a wall plate and an iron arm that rises into the Watch's crook, a scroll brace under it, the Watch's madder rag knotted on the arm; a square iron
// lantern (the Watch's one design, watchLantern in _large_kit.mjs) hangs by its ring from the crook's tip: pierced cone cap, horn panes, drip pan
const watchLantern = () => mk(50, 42, (img) => { const cx = 42;
  block(img, 1, 2, 5, 28, I, 2, { hi: 1 }); bolt(img, 2, 4, I, 3); bolt(img, 2, 25, I, 3);
  rope(img, [[5, 14], [12, 14], [20, 13.5], [26, 12], [29.5, 8], [32, 4], [36, 2], [40, 2.5], [42.5, 5], [42.5, 11.5]], { w: 2, R: I, b: 3, lay: 99 });
  rope(img, [[5, 27], [9, 22], [14, 17], [20, 14.5]], { w: 2, R: I, b: 2, lay: 99 }); rope(img, [[9, 22], [7.5, 19], [9, 17], [11, 18]], { w: 1, R: I, b: 3, lay: 99 });
  // the rag: a wrap and two hanging ends
  rope(img, [[24.5, 15], [24, 18.5], [23.2, 21]], { w: 2, R: CQ, b: 2, lay: 99 }); rope(img, [[26, 15], [26.8, 17], [27.2, 18.5]], { w: 2, R: CQ, b: 1, lay: 99 });
  block(img, 23, 11, 4, 4, CQ, 2, { hi: 1 });
  // the lantern: the Watch's one design (the LARGE kit's), hung by its ring from the crook's tip, its flame where the old one burned
  const fl = lanternBody(img, cx, 11);
  rustSpot(img, 3, 11); rustRun(img, 3, 17, 6, 1);
  return [fl]; });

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
    else c = x < cx ? (H(x >> 2, y >> 1, 3) > 0.85 ? DP[2] : DP[1]) : ((ux - uy * 0.6) > 12 && H(x >> 1, y >> 2, 4) > 0.4 ? BN[2] : BN[1]);
    img.px(x, y, c); }
  // the shield: or, a chevron sable between three roundels sable; a heater shape with straight sides and a pointed base
  const sh = (x, y) => { const u = x + 0.5 - cx, v = y - 19; if (v < 0 || v > 22) return false; const hw = v < 10 ? 9 : 9 * Math.sqrt(Math.max(0, 1 - ((v - 10) / 12.4) ** 2)); return Math.abs(u) <= hw; };
  for (let y = 19; y <= 41; y++) for (let x = 17; x < 39; x++) { if (!sh(x, y)) continue; const edge = !sh(x - 1, y) || !sh(x + 1, y) || !sh(x, y - 1) || !sh(x, y + 1);
    const u = x + 0.5 - cx, v = y - 19, chev = v - (6 + Math.abs(u) * 1.05); let c = u > 3 ? BZ[4] : u < -4 ? BZ[2] : BZ[3];
    if (chev >= 0 && chev < 3.2) c = chev < 1 ? BK[2] : BK[1]; if (edge) c = BK[0]; if (edge && y === 19) c = BZ[1]; img.px(x, y, c); }
  for (const [x, y] of [[21, 22], [33, 22], [27, 34]]) { img.px(x, y, BK[2]); img.px(x + 1, y, BK[2]); img.px(x - 1, y + 1, BK[1]); img.px(x, y + 1, BK[1]); img.px(x + 1, y + 1, BK[2]); img.px(x + 2, y + 1, BK[1]); img.px(x, y + 2, BK[0]); img.px(x + 1, y + 2, BK[1]); }
  // the motto scroll, its ends folded back
  for (let x = 17; x <= 39; x++) { const y0 = 45 + (x < 21 || x > 35 ? -1 : 0); img.px(x, y0, x > 34 ? CR[2] : CR[1]); img.px(x, y0 + 1, CR[1]); img.px(x, y0 + 2, CR[0]); }
  for (const [x, y] of [[16, 44], [16, 45], [40, 44], [40, 45]]) img.px(x, y, BK[2]);
  letters(img, 21, 46, 15, 1, { ink: BK[2], seed: 5, gh: 1 });
  // age: a crazing crack across the argent, a flake off the sable showing grey wood, the damp at the foot point
  for (const [x, y] of [[40, 28], [41, 29], [42, 29], [43, 30], [44, 31]]) over(img, x, y, BN[0]);
  for (const [x, y] of [[11, 36], [12, 36], [11, 37]]) over(img, x, y, RB[1]);
  shade(img, 14, 50, 28, 12, 1, (x, y) => y > 53 || H(x >> 1, 7, 2) > 0.5);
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
  // the mattock, hung head down by a leather thong through its haft over a peg
  const mx = 32; rope(img, [[mx - 1, 10], [mx - 1.5, 7], [mx, 5], [mx + 1.5, 7], [mx + 1, 10]], { w: 1, R: LE, b: 3, lay: 99 });
  pole(img, mx, 10, mx, 42, 3, WD, 1, { grain: true, seed: 7 });
  for (let x = 20; x <= 45; x++) { const pick = x < mx - 2, adze = x > mx + 2; if (!pick && !adze) continue; const t = pick ? (mx - 2 - x) / 10 : (x - mx - 2) / 11;
    const top = pick ? 44 + Math.round(t * t * 2.5) : 44 + Math.round(t * t * 2), bot = pick ? 46 + Math.round(t * t * 1.5) - (t > 0.85 ? 1 : 0) : 46 + Math.round(t * 2.2);
    for (let y = top; y <= bot; y++) img.px(x, y, y === top ? (adze ? I[4] : I[3]) : y === bot ? I[1] : I[2]); }
  for (let y = 42; y <= 48; y++) for (let x = mx - 2; x <= mx + 2; x++) img.px(x, y, y === 42 ? I[3] : x === mx + 2 ? I[3] : x === mx - 2 ? I[1] : I[2]);
  for (const [x, y] of [[mx + 7, 46], [mx + 8, 46], [mx - 6, 46]]) over(img, x, y, DT[2]);
  // the turf iron: T handle, shaft, ferrule, half-moon blade
  const tx = 51; block(img, tx - 3, 4, 7, 2, WD, 2, { hi: 1 }); pole(img, tx, 6, tx, 40, 3, WD, 2, { grain: true, seed: 9 });
  for (let y = 40; y <= 42; y++) for (let x = tx - 1; x <= tx + 1; x++) img.px(x, y, I[x > tx ? 3 : 2]);
  for (let y = 43; y <= 49; y++) for (let x = tx - 7; x <= tx + 7; x++) { const u = (x + 0.5 - (tx + 0.5)) / 7.2, v = (y - 42.5) / 6.6; if (u * u + v * v > 1) continue; const rim = u * u + v * v > 0.62; img.px(x, y, y === 43 ? I[3] : rim ? (u > 0.1 ? I[4] : I[3]) : u > 0.3 ? I[3] : I[2]); }
  // the probe: an iron T and a long rod with a point
  const px = 63; bar(img, px - 3, 4, 7, 2, 3); for (let y = 6; y <= 58; y++) { img.px(px, y, I[2]); img.px(px + 1, y, I[4]); } img.px(px, 59, I[2]); img.px(px + 1, 59, I[3]); img.px(px, 60, I[2]);
  rustRun(img, px, 30, 6, 2);
  // the pegs (round ends seen on the rail) and the holdfasts
  for (const x of [sx, mx, tx, px]) { img.px(x - 1, 7, WD[2]); img.px(x, 7, WD[3]); img.px(x + 1, 7, WD[4]); img.px(x - 1, 8, WD[1]); img.px(x, 8, WD[2]); img.px(x + 1, 8, WD[3]); }
  for (const hx of [5, 57]) { bar(img, hx, 1, 3, 11, 3); bolt(img, hx, 1, I, 3); bolt(img, hx, 10, I, 3); rustRun(img, hx, 12, 3, 1); }
  return []; });

// worn sign-writing: runs of narrow strokes (full height, upper, lower or a dot-free gap) in words of uneven length, some strokes faded, some flaked
// away; it reads as lettering gone past reading, never as glyphs, an eye chart or a row of even dashes
const scrawl = (img, x, y, w, h, seed, ink, dim) => { let cx = x, wl = 3 + Math.floor(H(x, y, seed) * 5), last = '';
  while (cx < x + w) { if (wl <= 0) { cx += 2; wl = 3 + Math.floor(H(cx, y, seed + 1) * 6); last = ''; continue; }
    const r = H(cx, y, seed + 2); let k = r < 0.5 ? 'f' : r < 0.75 ? 'u' : 'l'; if (k === last && k !== 'f') k = 'f';
    const y0 = k === 'l' ? (h > 2 ? 1 : h - 1) : 0, y1 = k === 'u' ? (h > 2 ? h - 2 : 0) : h - 1;
    if (H(cx, y >> 1, seed + 3) < 0.93) for (let j = y0; j <= y1; j++) img.px(cx, y + j, H(cx >> 1, y + j, seed + 4) > 0.75 ? dim : ink);
    last = k; cx++; wl--; } };
// ------------------------------------------------------------ sw_fee_board
// a square board in a black moulded frame under a moulded cornice (never arch-headed: with writing that is a headstone), nailed at its foot corners:
// crossed spade and mattock painted at its head, a heading,
// a rule, rows of items and their sums in cream; the paint flaking to grey wood, damp at the foot
const feeBoard = () => mk(40, 58, (img) => { const x0 = 3, x1 = 36, yA = -99, y1 = 56, cxA = 20, rA = 17;
  const inw = (x, y) => { const X = x + 0.5, Y = y + 0.5; if (Y > y1 + 1 || X < x0 || X > x1 + 1) return -1; const side = Math.min(X - x0, x1 + 1 - X, y1 + 1 - Y); return Y < yA ? Math.min(side, rA - Math.hypot(X - cxA, Y - yA)) : side; };
  for (let y = 5; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = Math.min(inw(x, y), y - 4.5); if (d < 0) continue;
    // the outward facing at this point of the frame
    const X = x + 0.5, Y = y + 0.5; let nx = 0, ny = 0; if (Y < yA && rA - Math.hypot(X - cxA, Y - yA) <= Math.min(X - x0, x1 + 1 - X)) { const L = Math.hypot(X - cxA, Y - yA) || 1; nx = (X - cxA) / L; ny = (Y - yA) / L; } else { const m = Math.min(X - x0, x1 + 1 - X, y1 + 1 - Y); if (m === X - x0) nx = -1; else if (m === x1 + 1 - X) nx = 1; else ny = 1; }
    const f = nx * 0.6 - ny * 0.8; let c;
    if (d < 1) c = f > 0.3 ? BK[4] : f < -0.3 ? BK[1] : BK[2]; else if (d < 2) c = BK[3]; else if (d < 3) c = f > 0.3 ? BK[1] : BK[3];
    else c = H(x >> 2, y >> 1, 6) > 0.9 ? HR[1] : BK[1];
    img.px(x, y, c); }
  // crossed spade and mattock at its head
  pole(img, 13, 19, 24, 10, 2, CR, 2); pole(img, 27, 19, 16, 10, 2, CR, 2);
  img.poly([[13.5, 8.5], [16.5, 6], [19.5, 9.5], [16.5, 12]], CR[2]); for (const [x, y] of [[16, 6], [17, 7], [18, 8], [19, 9]]) img.px(x, y, CR[3]);
  for (let s = -4; s <= 4; s++) { const X = Math.round(24 + s * 0.6), Y = Math.round(10 + s * 0.8); img.px(X, Y, s > 0 ? CR[1] : CR[3]); img.px(X + 1, Y, CR[2]); }
  // the heading, a rule, the rows of items and sums, a closing rule
  scrawl(img, 11, 24, 18, 3, 11, CR[3], CR[1]);
  for (let x = 7; x <= 32; x++) img.px(x, 29, CR[1]);
  for (let r = 0; r < 5; r++) { const L = 11 + Math.floor(H(r, 1, 23) * 8), S = 3 + Math.floor(H(r, 2, 23) * 3); scrawl(img, 7, 32 + r * 4, L, 2, 20 + r, CR[2], CR[0]); scrawl(img, 33 - S, 32 + r * 4, S, 2, 40 + r, CR[2], CR[0]); }
  for (let x = 7; x <= 32; x++) img.px(x, 52, CR[1]);
  // flaking: patches of bare grey wood; damp darkening the foot
  for (const [x, y, w, h] of [[29, 36, 3, 2], [10, 48, 4, 2], [31, 14, 2, 3], [6, 26, 2, 2]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((i + j) < w + h - 2) img.px(x + i, y + j, j === 0 ? RB[2] : RB[1]);
  shade(img, x0, 50, 34, 7, 1, (x, y) => y > 53 || H(x >> 1, 3, 8) > 0.55);
  nail(img, 5, 53, I); nail(img, 33, 53, I); rustRun(img, 33, 55, 2, 1);
  // the cornice over it, a moulded cap that sheds the rain: lit top, its drip, the cove in shadow
  for (let x = 1; x <= 38; x++) { img.px(x, 1, x > 30 ? BK[4] : BK[3]); img.px(x, 2, x === 38 ? BK[4] : BK[3]); img.px(x, 3, BK[1]); if (x > 1 && x < 38) img.px(x, 4, x === 37 ? BK[3] : BK[2]); }
  return []; });

// ------------------------------------------------------------ sw_hearse_ring
// a dressed freestone pad set in the wall, an iron staple run in with lead, a heavy tethering ring rubbed bright inside its foot; the hearse horse's
// canvas nosebag hung off to one side by ONE long leather strap knotted round the ring's flank (a buckle on it), so the bag hangs by one ear, tipped,
// its wide mouth sagging open on the dark inside; the strap's other end lies loose across the canvas; a leather bottom. Nothing symmetric, no lock-shape
const hearseRing = () => mk(32, 56, (img) => {
  freestone(img, 2, 2, 18, 12, { R: FS, b: 2, seed: 3 }); for (let x = 3; x < 19; x++) { img.px(x, 3, FS[3]); img.px(x, 12, FS[1]); } for (let y = 3; y < 13; y++) { img.px(3, y, FS[1]); img.px(18, y, FS[3]); }
  for (let y = 5; y <= 9; y++) for (let x = 8; x <= 13; x++) img.px(x, y, (x - 8) + (y - 5) < 2 || (13 - x) + (9 - y) < 2 ? FS[2] : y === 5 ? ST[4] : x === 13 ? ST[4] : ST[3]);
  ring(img, 10.5, 9.5, 0.6, 2, I, 3);
  ring(img, 10.5, 19.5, 4.6, 7.6, I, 2); for (const [x, y] of [[8, 25], [9, 26], [10, 26]]) img.px(x, y, I[5]);
  // the strap: knotted round the ring's lower-east flank, then one long run down and out to the bag's ear, a buckle half way
  for (const [x, y, c] of [[14, 22, LE[2]], [15, 22, LE[3]], [15, 23, LE[3]], [16, 23, LE[3]], [14, 23, LE[1]], [15, 24, LE[2]], [16, 24, LE[2]], [16, 25, LE[1]], [17, 24, LE[3]]]) img.px(x, y, c);
  rope(img, [[16, 25.5], [17.4, 29], [18.6, 33], [20.2, 37.5]], { w: 2, R: LE, b: 2, lay: 99 });
  for (const [x, y, c] of [[16, 30, BZ[2]], [17, 29, BZ[3]], [18, 29, BZ[4]], [19, 30, BZ[3]], [19, 31, BZ[2]], [16, 31, BZ[1]]]) img.px(x, y, c);
  // the bag: its back wall up to the high (east) ear, the front lip sagging low across a wide dark mouth, the canvas belly bulging west, a leather bottom
  const back = (x) => 37.5 + (20 - x) * 0.26, front = (x) => back(x) + 4.6 * Math.sin(Math.PI * Math.max(0, Math.min(1, (20 - x) / 14)));
  img.poly([[20.5, 37], [22, 42], [21.5, 48], [18.5, 52.5], [13, 54], [8, 52.5], [5, 48], [5.2, 41.5], [6, 41]], (x, y) => { const u = (x + 0.5 - 5) / 17; return y >= 50 ? (u > 0.7 ? LE[2] : u < 0.25 ? LE[0] : LE[1]) : idx(RB, 2 + (u > 0.75 ? 1 : u < 0.22 ? -1 : 0)); });
  for (let x = 6; x <= 20; x++) { const b = Math.round(back(x)), f = Math.round(front(x)); img.px(x, b, RB[2]); for (let y = b + 1; y < f; y++) img.px(x, y, y === b + 1 ? EA[1] : RB[0]); if (f > b) { img.px(x, f, x > 13 ? RB[3] : RB[2]); img.px(x, f + 1, RB[1]); } }
  for (let x = 6; x <= 21; x++) img.px(x, Math.round(50 + Math.max(0, 13 - x) * 0.05), LE[2]);
  // folds pulling from the ear down the belly, the loose strap end lying across the canvas
  for (const [x0, y0] of [[19, 45], [17, 47]]) for (let k = 0; k < 4; k++) over(img, x0 - k, y0 + (k >> 1), RB[1]);
  rope(img, [[6.5, 42], [8, 45.5], [10.5, 47], [12.5, 46.6]], { w: 1, R: LE, b: 2, lay: 99 }); img.px(12, 46, BZ[2]); img.px(13, 46, BZ[3]);
  return []; });

export const ITEMS = [
  lift(item('sw_mural_tablet', 'A freestone mural monument: broken pediment with an urn finial, dentilled cornice, a slate tablet of worn lettering between fluted pilasters, an apron carved with a winged hourglass; damp runs and a rusting cramp', 'wall', muralTablet), 36),
  lift(item('sw_wreath_nail', 'A mourning wreath of yew sprigs and bay gone dry, hung from a nail by two narrow black crape ribbons in a wide V knotted to its shoulders, dull everlastings', 'wall', wreathNail), 56),
  lift(item('sw_watch_lantern', 'The Lantern Watch\'s lantern: its tall horn-paned iron lantern with a pierced cone cap hung from a wall arm that rises into the Watch\'s crook, the Watch\'s madder rag knotted on the arm; flame at ~82 (flames)', 'wall', watchLantern), 74),
  lift(item('sw_hatchment', 'A funeral hatchment: a lozenge board in a black moulded frame on a ring and nail, per pale sable and argent, a gold shield with a black chevron and roundels, helm, torse, mantling and motto scroll; crazed and damp at its point', 'wall', hatchment), 52),
  lift(item('sw_tool_rack', 'The sexton\'s tool rack: a weathered oak rail in two iron holdfasts, a clay-crusted grave spade hung by its T-grip, a pick-mattock resting on two pegs, a half-moon turf iron and a long iron grave probe', 'wall', toolRack), 10),
  lift(item('sw_fee_board', 'A table of burial fees: a square black board in a moulded frame under a moulded cornice, crossed spade and mattock at its head, a heading and ruled rows of items and sums in cream paint, flaking, damp at the foot', 'wall', feeBoard), 38),
  lift(item('sw_hearse_ring', 'A hearse-horse tethering ring: a dressed freestone pad with an iron staple leaded in, a heavy ring rubbed bright, a canvas nosebag hung off to one side by one long leather strap, tipped by one ear, its wide mouth sagging open', 'wall', hearseRing), 27),
];
