// Dukes' Row scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why)
// wall (sw_, mounted on the back wall; no side over 72; every wall light hangs with its lowest edge at 88 or more and carries `flames`)
//  sw_coach_lamp     Coach lamp on a wall bracket   29x42 [88] a black japanned box coach lamp beaded in gilt (bevelled glass, silvered reflector, domed vented cap, candle tube, acorn) socketed on an iron arm with a scroll brace
//  sw_lantern_arm    Lantern on a swan-neck arm     35x40 [88] a tapered square street lantern with a C-scroll crown, hung by its bail from a gilt-collared wrought arm with a scrolled brace
//  sw_girandole      Gilt mirror sconce             48x49 [88] a rococo girandole: an oval looking-glass, foxed, in a carved gilt frame with a rocaille crest, two scrolled arms with candles in cups
//  sw_hatchment      Hatchment                      41x48 [90] a funeral lozenge in a black frame: the duke's arms (grey, a chevron and a key in gold) under a ducal coronet, grey-and-gold mantling, motto scroll
//  sw_livery_banner  Livery banner                  32x70 [48] the grey-and-gold livery: grey silk in soft folds on a gilt rod hung by cords, gold border, the Gilded Key under a coronet, scalloped foot with bullion fringe
//  sw_cartouche      Gilt cartouche                 49x40 [60] an asymmetric rococo cartouche in gilt stucco: C- and S-scrolls, a rocaille shell, acanthus sprays, a grey field with the duke's cipher; moss in the crevices
//  sw_bell_board     Servants' bell board           62x31 [84] five brass bells of different sizes on coiled springs under a mahogany board, painted room labels; one still swinging
//  sw_cartel_clock   Cartel clock                   29x50 [64] a gilt-bronze rococo cartel clock: an asymmetric case of scrolls and acanthus, an enamel dial with its hands stopped, a pendulum window
//  sw_bust_console   Bust on a console              25x49 [50] a grey stone bust of a periwigged ancestor (blank eyes, chipped nose, moss on a shoulder) on a gilt scrolled console bracket
//  sw_dolphin_spout  Dolphin wall fountain          29x51 [16] a lead dolphin with gilt fins spouting a thin thread into a stone scallop basin on a corbel; water level, green stain under the spout
//  sw_fire_mark      Fire-insurance mark            18x25 [84] a cast-lead oval plaque nailed high on a house: a raised gilt sun in splendour, the policy figures below worn past reading, a rust run from a nail
//  sw_link_snuffer   Link extinguisher              20x22 [48] a squat straight wrought-iron cone, mouth up, on a scrolled bracket by a door, where the link-boys snuffed their torches: sooted mouth, gilt rim
//  sw_lit_window     Lit sash window                38x53 [34] a mansion sash window (24 x 34 opening) in a stucco architrave with a gilt fillet and cornice, dim lit panes, a plum curtain half drawn, a gilt balconette
// ceiling (sc_, hung from the top row; the engine keeps 96 px clear under them)
//  sc_hall_lantern   Hall lantern on a pulley        27x88  a hexagonal gilt hall lantern with its smoke bell, its line over a ceiling pulley to a gilt acorn counterweight (flames)
//  sc_chandelier     Gilt chandelier                 64x63  a turned gilt baluster stem on a chain, two tiers of scrolled arms, candles in cups with drip pans (flames), acorn drops
//  sc_pagoda_cage    Pagoda bird cage                34x68  an empty chinoiserie cage in gilt wire under a two-tier pagoda roof with bells at the eaves, its door open, a feather on the tray
//  sc_velvet_swag    Velvet swag                     72x38  a plum velvet swag between two gilt rosette hooks, folds in three tones, bullion fringe, a cascading tail and tassel at each end
//  sc_hang_basket    Hanging basket                  38x63  a gilt wirework bowl on three chains, moss lining behind the wires, ivy-leaf pelargoniums trailing in tresses, one tress dead
//  sc_crystal_lustre Crystal lustre                  40x66  a lustre of cut glass with no candle: a gilt canopy and hoop, festoons of beads, prism drops, a faceted pear drop
//  sc_corona         Corona of estate                44x86  a gilt ducal coronet on a chain from a ceiling rose, plum velvet curtains falling straight and closed from it, gold fringe and tassels
// front (sx_, at 'floor', layer 'front', drawn over him: all well under 40 px)
//  sx_camellia_fall  Fallen camellias                46x13  camellia heads dropped whole on the gravel: a rose one face up on its gold boss, a plum one face down, one browned, petals, a glossy sprig
//  sx_gravel_kerb    Gravel kerb                     62x11  two honey-stone kerbs with rounded noses, one broken short, a fresh chip, tyre scores, moss in the joint, gravel spilled over the foot
//  sx_pineapple_down Fallen pineapple finial         37x15  a carved stone pineapple off a gate pier lying on its side, diamond scales, gilt-tipped crown (one leaf snapped), socle stub, rusted dowel
//  sx_smashed_lamp   Smashed coach lamp              38x16  a coach lamp torn off its bracket and smashed on its side, cold (no flames): glass broken in, cap stove in, finial rolled clear, shards
//  sx_pot_stack      Stacked pots                    33x24  the gardener's terracotta pots nested in a leaning stack, lime bloom and moss, one rolled off on its side, a shard
//  sx_spent_link     Spent link                      42x9   a link-boy's pitch torch dropped burnt out: twisted tow bound with cord, a charred head furred with ash, a small level pool of pitch
//  sx_gate_crest     Fallen gate crest               42x23  the overthrow crest snapped off a gate, aslant on a broken coping stone: iron C-scrolls with gilt tips, an acanthus, a coronet
import { mk, dull, item, lift, over, block, bar, bolt, bead, shade, shift, path, spiral, line1, tube, blade, turned, ball, ring, link, chain, flameS, candleCup,
  gScroll, beadRow, acanthus, acanthusL, rubbed, mossy, soot, H, idx, cl, OL, G, BZ, I, ST, LS, CR, LM, CP, GV, LF, GR, BK, WD, FS, GG, FL, CL, MO, MS, WT, PL, VG, HL, DP, WX,
  BN, RG, RB, RU, DT, FC } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_coach_lamp
// a coach lamp taken off its carriage and socketed on a wall arm, as the dukes hang them by their doors: a black japanned box with gilt beading,
// a bevelled front glass over a silvered reflector that throws the candle forward, a domed vented cap with a gilt collar and ball, and under it the
// spring candle tube ringed in gilt, tapering to an acorn. The arm comes off a gilt-edged backplate; a scroll brace curls under it.
const coachLamp = () => mk(29, 42, (img) => { const cx = 20;
  // the backplate and its gilt fillet, two nails
  block(img, 1, 11, 4, 20, I, 1, { hi: 1 }); for (let y = 12; y < 30; y++) img.px(4, y, G[y === 12 ? 3 : y % 6 === 2 ? 2 : 1]); bolt(img, 1, 13, I, 2); bolt(img, 1, 26, I, 2);
  // the scroll brace: down from under the arm's socket and rolled into a volute against the plate
  tube(img, [[13, 20], [10, 21.5], [8, 24], ...spiral(8, 26.6, 2.6, -Math.PI / 2, 0.85, -1, 0.35).slice(1)], { R: I, b: 2, w0: 2, w1: 1 });
  bar(img, 5, 16, 9, 3, 2); for (let y = 16; y < 19; y++) { img.px(9, y, G[y === 16 ? 3 : 2 - (y - 16)]); img.px(10, y, G[y === 16 ? 3 : 2]); }
  // the cap: a gilt ball on a short chimney with a gilt collar, the black dome with its vent slots
  ball(img, cx, 2.5, 1.9, G, 1); turned(img, cx, [[4, 1.5], [7, 1.5]], I, 2); for (let x = cx - 2; x <= cx + 2; x++) img.px(x, 7, G[x > cx ? 3 : 2]);
  turned(img, cx, [[8, 3.2], [9, 4.6], [10, 5.6], [11, 6.4], [12, 7]], I, 1);
  for (const x of [cx - 4, cx - 1, cx + 2]) { img.px(x, 10, I[0]); img.px(x + 1, 10, I[0]); img.px(x + 1, 9, I[3]); }
  // the gilt bead under the cap, the black frame of the box with its corner beads, the bottom bead
  beadRow(img, cx - 7, cx + 7, 13, 3); for (let x = cx - 7; x <= cx + 7; x++) img.px(x, 12, I[x > cx + 3 ? 3 : 2]);
  for (let y = 15; y < 27; y++) { img.px(cx - 7, y, I[1]); img.px(cx - 6, y, I[2]); img.px(cx + 6, y, I[2]); img.px(cx + 7, y, I[3]); }
  beadRow(img, cx - 7, cx + 7, 27, 3); for (const y of [15, 25]) { bead(img, cx - 7, y); bead(img, cx + 6, y); }
  // the glass: the silvered reflector (a dish of light round the candle), dark in the corners; the bevel takes a cold moon glint top right
  for (let y = 15; y < 27; y++) for (let x = cx - 5; x <= cx + 5; x++) { const d = Math.hypot((x - cx) * 0.85, (y - 21) * 0.95); img.px(x, y, d < 2.3 ? GG[2] : d < 4.2 ? GG[1] : d < 5.2 ? BZ[3] : d < 6.3 ? BZ[2] : BK[2]); }
  for (let x = cx + 1; x <= cx + 5; x++) img.px(x, 15, CL[x > cx + 3 ? 4 : 3]); for (let y = 16; y < 20; y++) img.px(cx + 5, y, CL[3]);
  // the candle's cup, its stub of wax, the flame
  img.px(cx - 1, 24, G[1]); img.px(cx, 24, G[2]); img.px(cx + 1, 24, G[2]); img.px(cx - 1, 23, WX[0]); img.px(cx, 23, WX[1]); img.px(cx, 22, I[1]);
  const f = flameS(img, cx, 22, 4);
  // the candle tube: black, two gilt rings, tapering to a gilt acorn
  turned(img, cx, [[29, 3.2], [31, 2.6], [36, 1.8]], I, 1); for (const [y, hw] of [[30, 3], [34, 2]]) for (let x = cx - hw; x < cx + hw; x++) img.px(x, y, G[x >= cx ? 3 : 1]);
  turned(img, cx, [[36, 2], [37, 2.6], [38, 2.4], [39, 1.6], [40, 0.6]], G, 1); for (let x = cx - 2; x < cx + 2; x++) img.px(x, 37, G[x >= cx ? 2 : 0]);
  soot(img, cx, 6, 3, 4, 2);
  return [f]; });

// ------------------------------------------------------------ sw_lantern_arm
// a black wrought-iron wall arm with gilt collars: a straight bar off a gilt-edged plate, its end rolled down in a curl, a big S-scroll bracket
// under it (a volute against the plate, a small curl over into the arm) and a gilt leaf where they meet; from a ring at its end hangs a tapered
// square lantern (wider at the top, as street lanterns are): a crown of gilt C-scrolls round a ball, glass, a burner, a black cone foot and a ball
const lanternArm = () => mk(36, 42, (img) => { const cx = 26;
  block(img, 1, 1, 4, 26, I, 1, { hi: 1 }); bolt(img, 1, 3, I, 2); bolt(img, 1, 23, I, 2); for (let y = 2; y < 26; y++) img.px(4, y, G[y === 2 ? 3 : y % 7 === 3 ? 2 : 1]);
  // the arm, level, its end rolled down over the ring
  tube(img, [[5, 4], [17, 4], [29, 4], [30.5, 4.5]], { R: I, b: 2, w: 2 }); tube(img, spiral(30.5, 6.8, 2.3, -Math.PI / 2, 0.9, 1, 0.35), { R: I, b: 2, w0: 2, w1: 1 });
  // the S-scroll bracket: a volute low against the plate, sweeping up and out to touch the arm, curling back over at the top
  tube(img, [...spiral(8.6, 19.6, 3.2, -Math.PI * 0.95, 0.85, 1, 0.33).reverse(), [9, 14.4], [12, 10.5], [16, 7.5], [20, 6.5], [23, 7.8]], { R: I, b: 2, w: 2 });
  tube(img, spiral(22.4, 9.6, 1.9, -Math.PI / 2 + 0.3, 0.85, 1, 0.4), { R: I, b: 2, w0: 2, w1: 1 });
  // the gilt collars on the arm, and the gilt leaf where the bracket meets it
  for (const x of [8, 19]) for (let y = 3; y < 6; y++) { img.px(x, y, G[y === 3 ? 3 : 1]); img.px(x + 1, y, G[y === 3 ? 4 : 2]); }
  acanthusL(img, [[13, 9], [15, 7], [17, 6.4]], 1.6, { lobes: 1.6 });
  // the ring and the bail
  ring(img, cx, 7.5, 0.9, 2.3, G, 1); img.px(cx - 3, 9, G[1]); img.px(cx + 3, 9, G[2]); img.px(cx - 2, 9, G[1]); img.px(cx + 2, 9, G[2]);
  // the crown: a ball over two C-scrolls
  ball(img, cx, 11.2, 1.6, G, 1);
  for (const [x, d] of [[cx - 4, -1], [cx + 4, 1]]) tube(img, spiral(x, 11.8, 1.8, d < 0 ? 0 : Math.PI, 0.8, d, 0.4), { R: G, b: 1, w: 1 });
  for (let x = cx - 7; x <= cx + 7; x++) { img.px(x, 13, G[x > cx + 3 ? 3 : 2]); img.px(x, 14, I[x > cx + 4 ? 2 : 1]); }
  // the tapered glass body: black posts slanting in from 14 wide to 10 with gilt beads at their heads, the burner and flame, a cool glint top right
  for (let y = 15; y < 29; y++) { const t = (y - 15) / 13, hw = Math.round(6.5 - t * 2.2); for (let x = cx - hw; x <= cx + hw; x++) { const edge = x === cx - hw || x === cx + hw, d = Math.hypot((x - cx) * 0.9, y - 22.5);
      img.px(x, y, edge ? (x < cx ? I[1] : I[3]) : x === cx - hw + 1 ? I[2] : d < 2.4 ? GG[2] : d < 4.6 ? GG[1] : d < 6 ? BZ[3] : BZ[2]); } }
  bead(img, cx - 7, 15); bead(img, cx + 6, 15);
  for (let y = 17; y < 21; y++) img.px(cx + 4, y, CL[3]); img.px(cx + 3, 16, CL[4]); img.px(cx + 2, 16, CL[3]);
  img.px(cx - 1, 26, G[1]); img.px(cx, 26, G[2]); img.px(cx + 1, 26, G[2]); img.px(cx, 25, BZ[3]);
  const f = flameS(img, cx, 25, 5);
  beadRow(img, cx - 5, cx + 5, 29, 3);
  turned(img, cx, [[31, 4.5], [33, 3], [35, 1.6], [36, 1.2]], I, 1); ball(img, cx, 37.5, 1.7, G, 1);
  soot(img, cx, 12, 3, 3, 4);
  return [f]; });

// ------------------------------------------------------------ sw_girandole
// a girandole: an oval looking-glass in a carved gilt frame (a moulded oval with beads in its hollow, scroll ears at the sides, a rocaille shell crest
// between two curling S-scrolls, a scrolled apron with an acanthus drop) and two scrolled candle arms out of the apron, a candle in a cup on each;
// the glass is foxed round its rim and gives back the cold moon on its upper right and the two candles low down
const girandole = () => mk(48, 58, (img) => { const cx = 24, cy = 25, rx = 8, ry = 11;
  // the glass
  for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = u * u + v * v; if (d > 1) continue;
    const band = (x - cx) - (y - cy) * 0.8; let c = PL[1]; if (band > 2 && band < 5) c = PL[3]; else if (band > 6 && band < 7.5) c = PL[2]; else if (band < -8) c = PL[0]; img.px(x, y, c); }
  for (const [x, y] of [[cx - 7, cy - 3], [cx - 6, cy + 6], [cx + 5, cy + 8], [cx - 3, cy - 10]]) { over(img, x, y, RB[1]); over(img, x + 1, y, RB[2]); over(img, x, y + 1, RB[0]); }
  for (const [x, y] of [[cx - 5, cy + 8], [cx + 3, cy + 8]]) { img.px(x, y, GG[1]); img.px(x + 1, y, GG[2]); img.px(x, y - 1, GG[0]); }
  // the frame: a moulded gilt oval, lit on its upper right, with beads in its hollow
  for (let y = cy - ry - 4; y <= cy + ry + 4; y++) for (let x = cx - rx - 4; x <= cx + rx + 4; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, U = (x + 0.5 - cx) / (rx + 3.5), V = (y + 0.5 - cy) / (ry + 3.5), D = Math.sqrt(U * U + V * V);
    if (u * u + v * v <= 1 || D > 1) continue; const k = (D - Math.sqrt(1 / (1 + 3.5 / rx) ** 2)) , lit = U * 0.6 - V * 0.8; let t = 2 + (lit > 0.3 ? 1 : lit < -0.35 ? -1 : 0);
    const r = Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) * rx / ry) - rx; if (r < 1.2) t = 1; else if (r > 2.4 && r < 3.3) t -= 1; else if (r >= 3.3) t = t - 1 + (lit > 0.3 ? 1 : 0); img.px(x, y, G[cl(t, 0, 4)]); }
  for (let k = 0; k < 14; k++) { const a = k / 14 * 2 * Math.PI, x = Math.round(cx + Math.cos(a) * (rx + 2.3) - 0.5), y = Math.round(cy + Math.sin(a) * (ry + 2.3) - 0.5); const lit = Math.cos(a) * 0.6 - Math.sin(a) * 0.8; img.px(x, y, G[lit > 0 ? 4 : 3]); }
  // scroll ears at the sides
  tube(img, spiral(cx - rx - 6.2, cy - 1, 2.6, 0, 0.9, -1, 0.35), { R: G, b: 2, w0: 2, w1: 1 }); tube(img, spiral(cx + rx + 6.2, cy - 1, 2.6, Math.PI, 0.9, 1, 0.35), { R: G, b: 2, w0: 2, w1: 1 });
  // the crest: two S-scrolls curling out off the frame's shoulders, a rocaille shell between them, its ribs fanning up to a scalloped lip
  gScroll(img, [[cx - 4, cy - ry - 3], [cx - 7, cy - ry - 6], [cx - 11, cy - ry - 6]], { b: 2, w: 2, v1: [2.2, -1] });
  gScroll(img, [[cx + 4, cy - ry - 3], [cx + 7, cy - ry - 6], [cx + 11, cy - ry - 6]], { b: 2, w: 2, v1: [2.2, 1] });
  for (let k = -3; k <= 3; k++) { const a = -Math.PI / 2 + k * 0.3, len = 8 - Math.abs(k) * 0.7; tube(img, [[cx + Math.cos(a) * 1.5, cy - ry - 3 + Math.sin(a) * 1.5], [cx + Math.cos(a) * len, cy - ry - 3 + Math.sin(a) * len]], { R: G, b: k > 0 ? 2 : k < 0 ? 1 : 2, w: 1 }); }
  for (let k = -3; k <= 3; k++) { const a = -Math.PI / 2 + k * 0.3, len = 8.4 - Math.abs(k) * 0.7, x = Math.round(cx + Math.cos(a) * len), y = Math.round(cy - ry - 3 + Math.sin(a) * len); img.px(x, y, G[k > 0 ? 4 : 3]); img.px(x - 1, y, G[2]); }
  // the apron: a scrolled cartouche under the frame, ending in an acanthus drop
  gScroll(img, [[cx - 7, cy + ry + 2], [cx - 4, cy + ry + 4.5], [cx, cy + ry + 5], [cx + 4, cy + ry + 4.5], [cx + 7, cy + ry + 2]], { b: 2, w: 2, v0: [1.7, -1], v1: [1.7, 1] });
  acanthusL(img, [[cx, cy + ry + 5], [cx + 1, cy + ry + 9], [cx, cy + ry + 13]], 2.4, { lobes: 2.2 });
  // the candle arms: out of the apron, down and out in an S, up to the cups
  const yc = cy + ry + 9; gScroll(img, [[cx - 3, cy + ry + 5], [cx - 9, cy + ry + 9], [cx - 14, yc + 2], [cx - 18, yc], [cx - 19, yc - 3]], { b: 2, w: 2, v0: [1.4, 1] });
  gScroll(img, [[cx + 3, cy + ry + 5], [cx + 9, cy + ry + 9], [cx + 14, yc + 2], [cx + 18, yc], [cx + 19, yc - 3]], { b: 2, w: 2, v0: [1.4, -1] });
  const f1 = candleCup(img, cx - 19, yc - 4, 5), f2 = candleCup(img, cx + 19, yc - 4, 5);
  rubbed(img, cx - 12, cy - 8, 24, 16, 7, 3); mossy(img, cx + 8, cy + ry + 2, 3, 2);
  return [f1, f2]; });

// ------------------------------------------------------------ sw_hatchment
// a hatchment: the lozenge board hung over a mansion door when its lord dies. A black moulded frame with a gilt bead; the field black on the dexter
// half (his) and slate on the sinister (the duchess lives); the arms: grey, a chevron between a key in gold, under a ducal coronet of strawberry
// leaves, grey mantling lined gold scrolling down both sides, the motto ribbon below. It hangs from a cord over a gilt nail.
const hatchment = () => mk(44, 50, (img) => { const cx = 22, cy = 27, R = 20;
  const D = (x, y) => Math.abs(x - cx) + Math.abs(y + 0.5 - cy);
  for (let y = cy - R; y <= cy + R; y++) for (let x = cx - R; x <= cx + R; x++) { const d = D(x, y); if (d > R) continue; let c;
    if (d > R - 3) { const ne = x >= cx && y < cy, sw = x < cx && y >= cy; c = d > R - 1 ? (ne ? BK[4] : sw ? BK[1] : BK[2]) : d > R - 2 ? (ne ? BK[3] : BK[2]) : BK[1]; }
    else if (d > R - 4) c = G[x >= cx && y < cy ? 3 : x < cx && y >= cy ? 1 : 2];
    else c = x < cx ? BK[1] : ST[2]; img.px(x, y, c); }
  // the cord and the nail
  line1(img, [[cx - 4, 9], [cx, 3], [cx + 4, 9]], (i) => (i % 2 ? RG[2] : RG[3])); bead(img, cx - 1, 1, true);
  // mantling: a grey leaf scrolling down each side from behind the coronet, lined gold, curling in at its foot
  for (const d of [-1, 1]) { acanthusL(img, [[cx + d * 4, 17], [cx + d * 9, 18], [cx + d * 11.5, 22], [cx + d * 11, 28], [cx + d * 9, 31]], 2, { R: ST, b: 3, lobes: 3.2, curl: [1.5, -d] });
    line1(img, [[cx + d * 6, 18.5], [cx + d * 9.5, 20.5], [cx + d * 10, 26]], (i) => G[d > 0 ? 3 : 2]); }
  // the shield: grey, a gold chevron, a gold key upright in base
  const sx0 = cx - 6, sy0 = 19, sw = 13, sh = 15;
  for (let j = 0; j < sh; j++) { const inset = j < 8 ? 0 : Math.round(Math.pow((j - 7) / (sh - 7), 1.5) * 6); for (let i = inset; i < sw - inset; i++) img.px(sx0 + i, sy0 + j, ST[i === sw - inset - 1 ? 6 : i === inset ? 4 : j === 0 ? 6 : 5]); }
  for (let i = 0; i < sw; i++) { const x = sx0 + i, y = sy0 + 3 + Math.round(Math.abs(i - 6) * 0.95); for (const [dy, t] of [[0, i > 6 ? 3 : 2], [1, i > 6 ? 2 : 1]]) if (img.get(x, y + dy) && ST.includes(img.get(x, y + dy))) img.px(x, y + dy, G[t]); }
  { const kx = cx; ring(img, kx + 0.5, sy0 + 8.5, 0.6, 1.9, G, 2); for (let y = sy0 + 10; y < sy0 + 14; y++) { img.px(kx, y, G[2]); } img.px(kx + 1, sy0 + 12, G[3]); img.px(kx + 1, sy0 + 13, G[2]); }
  // the ducal coronet resting on the shield: a band with two jewels, three strawberry leaves standing on it
  for (let x = cx - 5; x <= cx + 5; x++) { img.px(x, 17, G[x > cx + 1 ? 3 : 2]); img.px(x, 18, G[x > cx + 2 ? 2 : 1]); }
  for (const x of [cx - 4, cx, cx + 4]) { img.px(x, 16, G[x > cx ? 3 : 2]); img.px(x - 1, 16, G[1]); img.px(x + 1, 16, G[x >= cx ? 3 : 2]); img.px(x, 15, G[x >= cx ? 4 : 3]); }
  img.px(cx - 2, 17, ST[5]); img.px(cx + 2, 17, ST[5]);
  // the motto ribbon under the shield: a gilt scroll with worn letters, its tails folded back
  tube(img, [[cx - 9, 37], [cx - 5, 36], [cx, 36.5], [cx + 5, 36], [cx + 9, 37]], { R: G, b: 2, w: 3 });
  for (const [x0, n] of [[-6, 3], [-2, 2], [2, 4]]) for (let i = 0; i < n; i++) img.px(cx + x0 + i, 36, i === n - 1 && n > 2 ? G[1] : BK[2]);   // the motto worn to three smudged words
  for (const d of [-1, 1]) { img.px(cx + d * 10, 38, G[1]); img.px(cx + d * 11, 37, G[d > 0 ? 2 : 1]); img.px(cx + d * 11, 38, G[0]); }
  // weather: the black flaking at the foot corner to grey wood
  for (const [x, y] of [[cx - 1, cy + R - 2], [cx, cy + R - 2], [cx + 1, cy + R - 3], [cx - 2, cy + R - 3]]) img.px(x, y, RB[1]);
  return []; });

// ------------------------------------------------------------ sw_livery_banner
// the duke's livery banner: grey silk hung from a gilt rod with pineapple finials, the rod slung by a cord over a gilt nail; a gold border band,
// the Gilded Key under a coronet in the field, soft vertical folds in three tones (lit on their east slopes), a scalloped foot with a bullion
// fringe and a tassel at each corner; a damp tide at the foot
const liveryBanner = () => mk(32, 70, (img) => { const x0 = 4, x1 = 27, y0 = 10, yF = 58;
  const fold = (x) => Math.sin((x - x0) * 2 * Math.PI / 7.5 + 0.9), slope = (x) => Math.cos((x - x0) * 2 * Math.PI / 7.5 + 0.9);
  const foot = (x) => { const k = (x - x0) / ((x1 - x0 + 1) / 3), f = k - Math.floor(k); return yF + Math.round(Math.sin(f * Math.PI) * 4); };
  for (let x = x0; x <= x1; x++) { const yb = foot(x); for (let y = y0; y <= yb; y++) { const s = slope(x), border = x - x0 < 3 || x1 - x < 3 || yb - y < 3; const inb = border && !(x - x0 === 0 || x1 - x === 0 || yb - y === 0);
      let t = s > 0.75 ? 5 : s > 0.2 ? 4 : s < -0.45 ? 2 : 3; if (y < y0 + 2) t = 4; let c = idx(ST, t);
      if (inb) c = G[s > 0.45 ? 3 : s < -0.45 ? 1 : 2];
      if (yb - y < 9 && yb - y >= 3 && !border) c = idx(ST, t - 1);
      img.px(x, y, c); } }
  // the sleeve over the rod
  for (let x = x0; x <= x1; x++) { img.px(x, y0, G[slope(x) > 0 ? 3 : 2]); img.px(x, y0 + 1, G[1]); }
  // the device: the Gilded Key upright (bow, collar, shank, bit) under a little coronet, painted on the silk, so it takes the folds
  const kx = 16, put = (x, y, t) => img.px(x, y, G[cl(t + (slope(x) > 0.45 ? 1 : slope(x) < -0.45 ? -1 : 0), 1, 3)]);
  for (let x = kx - 2; x <= kx + 2; x++) put(x, 25, 1); for (const x of [kx - 2, kx, kx + 2]) put(x, 24, 2);
  for (let y = 27; y <= 31; y++) for (let x = kx - 2; x <= kx + 2; x++) { const d = Math.hypot(x - kx, (y - 29) * 1.1); if (d < 2.4 && d > 1.1) put(x, y, d > 1.9 ? 1 : 2); }
  for (let y = 32; y <= 39; y++) put(kx, y, 1); for (let y = 36; y <= 39; y++) if (y !== 37) put(kx + 1, y, 2);
  // the rod with its pineapple finials, the cord and nail
  for (let x = 1; x <= 30; x++) { img.px(x, 8, G[x > 24 ? 3 : 2]); img.px(x, 9, G[1]); }
  for (const x of [1, 29]) { img.px(x, 7, G[2]); img.px(x + 1, 7, G[3]); img.px(x, 6, GR[2]); img.px(x + 1, 5, GR[3]); }
  line1(img, [[5, 7], [11, 4], [16, 1.5]], (i) => (i % 2 ? RG[2] : RG[3])); line1(img, [[16, 1.5], [21, 4], [26, 7]], (i) => (i % 2 ? RG[2] : RG[3])); bead(img, 15, 0);
  // the fringe under the scallops and the corner tassels
  for (let x = x0; x <= x1; x++) { const yb = foot(x); for (let j = 1; j <= 3; j++) img.px(x, yb + j, (x + j) % 2 ? G[1] : G[2]); }
  for (const x of [x0 - 1, x1]) { const yb = foot(x === x0 - 1 ? x0 : x1); ball(img, x + 0.5, yb + 2.5, 1.6, G, 2); for (let j = 4; j < 9; j++) { img.px(x, yb + j, G[1]); img.px(x + 1, yb + j, G[2]); } img.px(x, yb + 9, G[0]); }
  dull(img);
  return []; });

// ------------------------------------------------------------ sw_cartouche
// an asymmetric rococo cartouche in gilt stucco, the kind framed over a mansion door: a grey-painted field with the duke's cipher (a crowned O)
// in a rolled frame: one big C-scroll down its west side, two smaller ones down its east, every end rolled into a volute; a rocaille shell on top,
// acanthus fronds out to both sides (longer to the west), a small shell pendant at its foot; moss in the crevices, the gilt rubbed to the bole
const cartouche = () => mk(52, 46, (img) => { const cx = 26, cy = 22;
  // the field: an irregular cartouche shape, grey, lit on its upper right
  for (let y = cy - 11; y <= cy + 11; y++) for (let x = cx - 10; x <= cx + 10; x++) { const u = (x + 0.5 - cx) / (8.5 + (y < cy ? 1 : 0)), v = (y + 0.5 - cy) / 11, d = u * u + v * v + 0.12 * Math.sin(Math.atan2(v, u) * 3);
    if (d > 0.92) continue; img.px(x, y, ST[u > 0.4 && v < 0.1 ? 4 : u < -0.55 ? 2 : 3]); }
  // the charge: the duke's key upright under a ducal coronet, as on his hatchment
  for (let x = cx - 3; x <= cx + 3; x++) { img.px(x, cy - 6, G[x > cx + 1 ? 3 : 2]); img.px(x, cy - 5, G[x > cx + 1 ? 2 : 1]); }
  for (const x of [cx - 3, cx, cx + 3]) { img.px(x, cy - 7, G[x > cx ? 3 : 2]); } img.px(cx, cy - 8, G[2]);
  ring(img, cx + 0.5, cy - 1.5, 0.6, 1.9, G, 1); for (let y = cy + 1; y <= cy + 7; y++) { img.px(cx, y, G[1]); img.px(cx + 1, y, G[2]); }
  for (const [x, y] of [[cx + 2, cy + 5], [cx + 3, cy + 5], [cx + 2, cy + 7], [cx + 3, cy + 7], [cx + 3, cy + 6]]) img.px(x, y, G[y === cy + 5 ? 2 : 1]);
  // the acanthus fronds behind the frame
  acanthusL(img, [[cx - 11, cy - 3], [cx - 16, cy - 7], [cx - 21, cy - 7], [cx - 23, cy - 4]], 3, { lobes: 3, curl: [1.8, -1] });
  acanthusL(img, [[cx - 11, cy + 7], [cx - 16, cy + 10], [cx - 19, cy + 13]], 2.4, { lobes: 2.6, curl: [1.4, 1] });
  acanthusL(img, [[cx + 11, cy + 2], [cx + 16, cy], [cx + 20, cy + 1], [cx + 21, cy + 4]], 2.6, { lobes: 2.8, curl: [1.5, 1] });
  // the rolled frame
  gScroll(img, [[cx - 6, cy - 12], [cx - 10, cy - 9], [cx - 12, cy - 2], [cx - 11, cy + 6], [cx - 6, cy + 12]], { b: 2, w: 3, v0: [2.4, 1], v1: [2.4, -1] });
  gScroll(img, [[cx + 5, cy - 12], [cx + 9, cy - 9], [cx + 10, cy - 4], [cx + 8, cy]], { b: 2, w: 3, v0: [2, -1], v1: [2, -1] });
  gScroll(img, [[cx + 8, cy + 2], [cx + 11, cy + 5], [cx + 10, cy + 9], [cx + 5, cy + 12]], { b: 2, w: 3, v0: [2, 1], v1: [2, 1] });
  // the rocaille shell on the crown: ribs fanning up, a scalloped lip
  for (let k = -4; k <= 4; k++) { const a = -Math.PI / 2 + k * 0.27, len = 8 - Math.abs(k) * 0.5; tube(img, [[cx + Math.cos(a) * 1.5, cy - 12 + Math.sin(a) * 1.5], [cx + Math.cos(a) * len, cy - 12 + Math.sin(a) * len]], { R: G, b: k > 0 ? 2 : 1, w: 1 }); }
  for (let k = -4; k <= 4; k++) { const a = -Math.PI / 2 + k * 0.27, len = 8.3 - Math.abs(k) * 0.5, x = Math.round(cx + Math.cos(a) * len), y = Math.round(cy - 12 + Math.sin(a) * len); img.px(x, y, G[k > 0 ? 4 : 3]); img.px(x - 1, y, G[2]); }
  // the pendant shell at the foot, ribs fanning down
  for (let k = -2; k <= 2; k++) { const a = Math.PI / 2 + k * 0.38, len = 5 - Math.abs(k) * 0.5; tube(img, [[cx - 0.5, cy + 12], [cx - 0.5 + Math.cos(a) * len, cy + 12 + Math.sin(a) * len]], { R: G, b: k < 0 ? 2 : 1, w: 1 }); }
  for (let x = cx - 3; x <= cx + 2; x++) img.px(x, cy + 12, G[x > cx ? 3 : 2]);
  rubbed(img, cx - 13, cy - 8, 26, 18, 11, 4); mossy(img, cx - 11, cy + 8, 4, 3); mossy(img, cx + 8, cy - 10, 2, 4); mossy(img, cx - 3, cy + 15, 3, 5);
  return []; });

// ------------------------------------------------------------ sw_bell_board
// the servants' bell board: five brass bells of different sizes (so the hall can tell which room rings) on coiled steel springs under a mahogany
// board with a gilt bead, a painted label strip under them; the middle bell is still swinging and nobody comes
const bellBoard = () => mk(62, 32, (img) => {
  for (let y = 1; y < 7; y++) for (let x = 1; x < 61; x++) { let t = y === 1 ? 4 : y === 6 ? 2 : 3; if (y > 1 && y < 6 && H(Math.floor((x + y * 7) / 6), y, 3) > 0.72) t -= 1; if (x === 60) t += 1; if (x === 1) t -= 1; img.px(x, y, idx(WD, t)); }
  beadRow(img, 2, 59, 7, 3);
  const bells = [[8, 6, 0], [19, 7, 0], [30, 8, 2], [43, 7, 0], [54, 5, 0]];
  // a bell of width w hanging from (bx, by) with its axis swung by ang (radians): crown, shoulder, waist, flared lip, the clapper under its mouth
  const bell = (bx, by, w, ang) => { const ca = Math.cos(ang), sa = Math.sin(ang), h = w, B = w / 2, prof = (v) => (v < 1 ? 0.45 * B : v < 2 ? 0.78 * B : v > h - 1.3 ? B + 0.7 : 0.74 * B + (v / h) * 0.16 * B);
    for (let y = by - 2; y < by + h + 4; y++) for (let x = bx - w; x <= bx + w; x++) { const dx = x + 0.5 - bx, dy = y + 0.5 - by, u = dx * ca + dy * sa, v = -dx * sa + dy * ca; if (v < 0 || v > h) continue; const hw = prof(v); if (Math.abs(u) > hw) continue;
      const t = u / hw; img.px(x, y, BZ[cl(4 + (t > 0.35 ? 1 : t < -0.45 ? -1 : 0) + (v < 1.5 ? 1 : 0) - (v > h - 1 ? 1 : 0), 1, 6)]); }
    const kx = bx - Math.sin(ang) * (h + 0.6) - Math.sin(ang) * 1.5, ky = by + Math.cos(ang) * (h + 0.6); img.px(Math.round(kx), Math.round(ky), I[2]); img.px(Math.round(kx) + 1, Math.round(ky), I[3]); };
  bells.forEach(([x, w, sw], k) => { const by = 17 + (w > 6 ? 0 : 1), ang = sw ? -0.2 : 0, bx = x + (sw ? 2 : 0) + 0.5;
    img.px(x, 9, BZ[4]); img.px(x + 1, 9, BZ[5]); img.px(x, 10, BZ[3]); img.px(x + 1, 10, BZ[4]);
    // the coiled spring: a C down from the mount to the bell's crown, its coils alternately lit and dark
    line1(img, [[x, 10], [x - 3, 12.5], [x - 3 + (sw ? 2 : 0), 15], [bx, by - 1]], (i) => (i % 2 ? I[2] : I[4]));
    bell(bx, by, w, ang); });
  // the label strip and its labels, the names worn to marks
  for (let x = 2; x < 60; x++) { img.px(x, 27, CR[x > 50 ? 2 : 1]); img.px(x, 28, CR[1]); img.px(x, 29, CR[0]); }
  bells.forEach(([x], k) => { for (let i = -3; i <= 4; i++) { if (H(i, k, 9) > 0.35 && i % 2 === 0) { img.px(x + i, 28, HL[2]); img.px(x + i + 1, 28, HL[3]); } } });
  bolt(img, 3, 3, G, 2); bolt(img, 57, 3, G, 2);
  return []; });

export const ITEMS = [
  lift(item('sw_coach_lamp', 'A coach lamp off a carriage socketed on a wall arm: black japanned box body beaded in gilt, bevelled front glass with a cold glint, silvered reflector round the candle, domed vented cap and chimney, candle tube to an acorn; an iron arm and scroll brace on a gilt-edged plate (flames)', 'wall', coachLamp), 88),
  lift(item('sw_lantern_arm', 'A tapered square lantern with a crown of gilt C-scrolls hung by its bail from a swan-neck wrought-iron arm with gilt collars, a gilt leaf and a scrolled brace (flames)', 'wall', lanternArm), 88),
  lift(item('sw_girandole', 'A rococo girandole: an oval looking-glass, foxed at its rim, giving back the moon and the candles, in a carved gilt frame with C-scrolls, a rocaille shell crest and an acanthus apron; two scrolled arms with candles in cups (flames)', 'wall', girandole), 88),
  lift(item('sw_hatchment', 'A hatchment hung by a cord over the door: a black lozenge frame with a gilt bead, the field black and slate, the duke\'s arms (grey, a gold chevron and key) under a ducal coronet with grey-and-gold mantling and a worn motto ribbon', 'wall', hatchment), 90),
  lift(item('sw_livery_banner', 'The duke\'s grey-and-gold livery banner: grey silk in soft folds on a gilt rod with pineapple finials hung by a cord, a gold border, the Gilded Key under a coronet, a scalloped foot with bullion fringe and corner tassels', 'wall', liveryBanner), 48),
  lift(item('sw_cartouche', 'An asymmetric rococo cartouche in gilt stucco: C- and S-scrolls, a rocaille shell, acanthus sprays and dripping rocaille round a grey field with the duke\'s crowned cipher; moss in the crevices, gilt rubbed to the bole', 'wall', cartouche), 60),
  lift(item('sw_bell_board', 'A servants\' bell board: five brass bells of different sizes on coiled steel springs under a mahogany board with a gilt bead, a painted label strip; the middle bell still swinging', 'wall', bellBoard), 84),
];
