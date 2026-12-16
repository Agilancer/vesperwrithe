// The Bone Yards scenery, FLOOR builder (sf_), all `at: 'floor'`, back layer. Straker is 64 px tall; 1 m is about 37 px.
// No flame on any floor piece (a small flame low over the floor reads as the game's candle): the grave lantern is cold, dark glass.
// ROSTER (33 pieces, parts a..d; key, title, size w x h over the floor, what and why)
//  a  sf_bedhead_board   a bed-head grave board        70 x 33  a long silvered oak board with a capping rail between two capped posts along a
//                                                               grave (the English "bed-head"), painted letters gone to ghosts, a split, turf mound
//  a  sf_headboard_mound a painted wooden headboard    34 x 41  two oak planks cut to an ogee head with scrolled ears, once white, peeled to silver
//                                                               grain, a black cross and letters, batten nails; the turf mound before it
//  a  sf_roofed_cross    a roofed grave cross          32 x 54  a dark oak cross with a little gabled pent over its arms and a tin name plate,
//                                                               driven into a clay heap packed with flints
//  a  sf_slate_lean      a leaning slate               30 x 46  a tall narrow slate with a gabled, shouldered head, leaning left out of heaved
//                                                               earth; incised border and letters
//  a  sf_slate_scroll    a Georgian slate and footstone 46 x 38 a wide slate with scrolled shoulders and a raised tympanum cut with a winged
//                                                               hourglass, five lines of letters; its small footstone before it
//  a  sf_ledger_lifted   a lifted ledger slab          62 x 31  a cracked lettered ledger stone lifted off a vault and propped on its edge on two
//                                                               blocks, the middle worn hollow by feet, an iron crowbar leant on it
//  a  sf_kerb_set        a kerbed grave with a stone book 64 x 27 a freestone kerb with capped corner posts round a bed of knapped-flint chippings,
//                                                               an open stone book on a block at its head
//  a  sf_iron_cross      a cast-iron grave cross       28 x 48  an openwork cross with a ring, budded arm ends and an oval name plate, braced by C-
//                                                               scrolls in a stone socket; rust weeping from the joints onto the stone
//  a  sf_grave_rail      an iron grave railing         66 x 35  a wrought railing on a freestone plinth: bars with bud finials, two heavy corner
//                                                               posts with cast urn finials, a bent bar, the grave mound seen through
//  b  sf_urn_pedestal    a draped urn on a pedestal    26 x 58  a freestone pedestal (base, dado with a sunk panel, cornice) carrying a lidded urn
//                                                               half-hidden by a carved pall, lime streaks down from the cornice
//  b  sf_angel_wing      a fallen angel's wing         42 x 24  a broken stone wing (feathers in three ranks, the break showing) lying against a
//                                                               toppled plinth block, dull and weathered
//  b  sf_flint_cairn     a flint cairn                 32 x 32  a marker cairn of knapped flint nodules, split faces glassy black in white rind,
//                                                               the biggest nodule set on top
//  b  sf_stone_coffin    a stone coffin                66 x 22  a medieval hewn stone coffin dug up and left in the grass, rain lying level in it,
//                                                               its broken lid in two pieces leant against it
//  b  sf_lamp_niche      a lantern of the dead         20 x 46  a slim freestone pillar with a gabled niche holding a clay oil lamp, cold, soot on
//                                                               the niche head, on a stepped base
//  b  sf_ash_urns        the Ashwardens' urns          44 x 22  four cinerary urns waiting on a plank: a lidded ovoid crock, a squat bronze, a
//                                                               lead hut-urn and a strapped stoneware jar (10..20 tall)
//  b  sf_burial_jar      a sunken burial jar           32 x 24  a big coarse earthenware jar sunk to its shoulder in clay, cracked and iron-
//                                                               cramped, a slate lid on its mouth
//  b  sf_ash_heap        a bone-pale ash heap          62 x 36  two dumped loads of pyre ash, pale with a violet cast, clinker and charcoal ends
//                                                               in it, an ash rake stood head-up in it
//  c  sf_pyre_faggots    pyre wood                     56 x 38  a rick of split cordwood between two stakes and brushwood faggots tied with withy
//                                                               leant on its end: the Ashwardens' fuel, cold
//  c  sf_dig_tools       the gravedigger's tools       38 x 50  a long-shafted grafting spade (44), an iron grave probe and a mattock leant head-up
//                                                               on a short post, the blades clay-dirty
//  c  sf_turf_stack      cut turves stacked            42 x 20  turves cut off a new grave, rolled and stacked grass-out on a board to be laid
//                                                               back, a turf lifter stuck in the ground beside
//  c  sf_screen_sieve    an earth screen               50 x 42  an inclined wire screen on legs (an open lattice), riddled earth heaped behind it,
//                                                               stones and a flint rolled down in front
//  c  sf_lime_sacks      lime sacks                    46 x 24  sacks of quicklime for the graves, one slit and spilling white, a wooden scoop in it
//  c  sf_clay_barrow     a barrow of grave clay        62 x 30  a navvy's plank barrow with a solid wheel, heaped with cut clay, spade marks, a clod
//                                                               fallen off
//  c  sf_shoring_ladder  shoring and a ladder          42 x 68  grave shoring: stacked boards and props with iron dogs, a gravedigger's ladder
//                                                               leant over them (68, a step taller than he is)
//  c  sf_knapping_pile   a flint knapper's pile        52 x 28  raw nodules heaped, squared knapped flints stacked like bricks, flakes, a knapping
//                                                               hammer on a block: the stuff of the yards' walls
//  d  sf_coffin_stack    new coffins at the dead-house 70 x 30  two raw deal coffins stacked on skids, screwed lids, a chalked number
//  d  sf_coffin_upright  a coffin stood on end         36 x 72  a stained elm coffin stood up against the wall (72, a two-metre box), iron grips,
//                                                               its lid leant beside it
//  d  sf_coffin_stools   coffin stools and webbing     48 x 26  a pair of oak coffin stools (top 22) with the lowering webs looped over one and a
//                                                               folded oxblood pall on the other
//  d  sf_mourning_bench  a mourners' bench             56 x 32  a heavy oak bench (seat 22) with a back rail and shaped ends, worn where hands rest
//  d  sf_coffin_bell     a coffin bell                 24 x 54  a little bell in an iron crook on a post over a fresh grave, its cord running down a
//                                                               pipe into the earth (the "safety bell")
//  d  sf_grave_lantern   a grave lantern               18 x 24  a small iron house-lantern with a gabled cap on a squared flint block, unlit
//  d  sf_yew_stump       a sawn yew stump              52 x 44  an ancient fluted yew bole sawn off, red-brown bark, a low limb propped on a crutch
//                                                               post, sprays of new needles
//  d  sf_wreath_stake    a dried wreath on a stake     24 x 42  a yew-and-bay wreath gone dry on a stake, a faded oxblood ribbon tied on, a small
//                                                               tin card
import { mk, item, shape, bx, post, beam, pole, strap, rust, streak, stone, letters, flint, mound, clod, heap, on,
  H, cl, EA, GR, BK, WD, I, LM, HL, BN, DT, GB, RB, RU, ST } from './_scenery_kit.mjs';

// 1 a bed-head board: two capped posts, a long board with a capping rail between, along a turf mound
const bedhead = () => mk(70, 33, (img) => {
  const yb = 32;
  for (const [x, s] of [[3, 1], [61, 2]]) { post(img, x, 8, 5, yb - 8 + 1, GB, 1, { seed: s });
    for (let i = -1; i < 6; i++) { img.px(x + i, 7, GB[i > 2 ? 3 : 2]); img.px(x + i, 8, GB[0]); }                 // cap slab
    for (let j = 0; j < 3; j++) for (let i = 1; i < 4; i++) img.px(x + i, 4 + j, GB[j === 0 ? 3 : i === 3 ? 2 : i === 1 ? 0 : 1]); }   // knop
  beam(img, 8, 10, 53, 12, GB, 1, { seed: 3, hi: 1 });
  for (let i = 7; i < 62; i++) { img.px(i, 9, GB[i > 40 ? 3 : 2]); img.px(i, 10, GB[0]); }                         // capping rail
  for (let i = 8; i < 61; i++) img.px(i, 22, GB[0]);
  // the letters: where the old black paint kept the weather off, the oak stayed paler (ghost letters, a step over the board)
  for (const [y, n, sd] of [[13, 34, 8], [16, 42, 9], [19, 20, 10]]) { const x0 = 34 - (n >> 1); let i = 0; while (i < n) { const wd = 3 + Math.floor(H(i, y, sd) * 5); for (let k = 0; k < wd && i < n; k++, i++) if (H(i, y, sd + 1) > 0.25) { img.px(x0 + i, y, GB[2]); if (H(i, y, sd + 2) > 0.5) img.px(x0 + i, y + 1, GB[2]); } i += 2; } }
  // a split along the grain from the right end and a lost corner at the lower left
  for (let i = 0; i < 13; i++) { img.px(60 - i, 16 + (i > 8 ? 1 : 0), GB[0]); if (i < 6) img.px(60 - i, 17, BK[1]); }
  for (const [x, y] of [[8, 20], [9, 20], [8, 21], [9, 21], [10, 21], [8, 19]]) img.px(x, y, 0);
  mound(img, 6, yb + 1, 57, 7, { seed: 4, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.5) });
  return []; });

// 2 a painted headboard: two oak planks with an ogee head and scrolled ears, the white paint peeled to silver grain, a black cross and
//   letters, batten nails; the turf grave mound before it
const headboard = () => mk(34, 41, (img) => {
  const x0 = 7, w = 20, top = 2;
  shape(img, (s) => { s.rect(x0, top + 8, w, 32, 1);
    s.poly([[x0, top + 9], [x0 + 3, top + 6], [x0 + 7, top + 5], [x0 + 10, top], [x0 + 13, top + 5], [x0 + 17, top + 6], [x0 + 20, top + 9]], 1);
    s.ell(x0 + 1.5, top + 7.5, 2.4, 2.4, 1); s.ell(x0 + w - 1.5, top + 7.5, 2.4, 2.4, 1); },
  { 1: bx(GB, 1, { hi: 2 }) });
  // grain running up the two planks in long runs, the joint between them, a split from the head
  for (let i = 1; i < w - 1; i++) { let j = top + 3 + Math.floor(H(i, 3, 3) * 5); while (j < top + 38) { const len = 4 + Math.floor(H(i, j, 4) * 6); if (H(j, i, 5) > 0.5) for (let k = 0; k < len; k++) on(img, x0 + i, j + k, GB[0]); j += len + 3 + Math.floor(H(i, j, 6) * 7); } }
  for (let j = top + 1; j < top + 40; j++) { on(img, x0 + 10, j, GB[0]); on(img, x0 + 11, j, GB[2]); }
  for (let j = 0; j < 7; j++) on(img, x0 + 5 + (j > 3 ? 1 : 0), top + 6 + j, GB[0]);
  for (const ex of [x0 + 1, x0 + w - 2]) { img.px(ex, top + 7, GB[0]); img.px(ex + 1, top + 7, GB[0]); img.px(ex + 1, top + 8, GB[1]); }
  // the white paint, whole up top, flaking off in the splash zone at the foot and along the joint where the rain runs
  for (let y = top + 1; y < top + 38; y++) for (let x = x0 + 1; x < x0 + w - 1; x++) { const foot = (y - top - 26) / 12, nearJoint = Math.abs(x - (x0 + 10.5)) < 2.5;
    const peeled = (foot > 0 && H(x >> 1, y >> 1, 31) < 0.25 + foot * 0.6) || (nearJoint && H(x, y >> 2, 33) < 0.55) || (x === x0 + 1 || x === x0 + w - 2);
    if (!peeled && img.a(x, y)) img.px(x, y, LM[!img.a(x, y - 2) || (x > x0 + 16 && !img.a(x + 2, y)) ? 2 : 1]); }
  for (let j = top + 1; j < top + 40; j++) on(img, x0 + 10, j, GB[0]);
  // a black-painted cross in the head and black letters
  for (let j = 0; j < 7; j++) { img.px(x0 + 10, top + 3 + j, BK[1]); img.px(x0 + 11, top + 3 + j, BK[2]); } for (let i = -2; i <= 3; i++) img.px(x0 + 10 + i, top + 5, BK[i > 0 ? 2 : 1]);
  for (const [y, n, sd] of [[top + 14, 12, 1], [top + 17, 14, 2], [top + 20, 10, 3], [top + 24, 13, 4], [top + 27, 8, 5]]) { const xs = x0 + 10 - (n >> 1); for (let i = 0; i < n; i++) if (H(i, y, sd) > 0.26 && (i + sd) % 5 !== 0) img.px(xs + i + (i >= n / 2 ? 1 : 0), y, BK[2]); }
  // nail heads at the edges where the battens behind hold the planks
  for (const y of [top + 11, top + 33]) for (const x of [x0 + 2, x0 + w - 4]) { img.px(x, y, I[2]); img.px(x + 1, y, I[3]); }
  mound(img, 1, 41, 32, 8, { seed: 9, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.55) });
  return []; });

// 3 a roofed oak cross: post, arms, a little gabled pent of two boards, a tin plate; a clay heap packed with flints at its foot
const roofedCross = () => mk(32, 54, (img) => {
  const cx = 15;
  post(img, cx - 2, 8, 5, 42, WD, 1, { seed: 5 });
  beam(img, 4, 17, 23, 4, WD, 1, { seed: 6 });
  for (let i = 0; i < 27; i++) { const x = 2 + i, d = Math.abs(i - 13), y = 7 + Math.round(d * 0.42); for (let j = 0; j < 3; j++) img.px(x, y + j, j === 0 ? BK[x > cx ? 4 : 3] : BK[j === 2 ? 1 : 2]); }
  img.px(cx, 5, WD[3]); img.px(cx + 1, 5, WD[4]); img.px(cx, 6, WD[2]); img.px(cx + 1, 6, WD[3]);
  // the tin plate below the arms: a little rounded plate, lettered, rust at its nails
  for (let j = 0; j < 7; j++) for (let i = 0; i < 9; i++) { if ((i === 0 || i === 8) && (j === 0 || j === 6)) continue; img.px(cx - 4 + i, 24 + j, I[j === 0 ? 4 : i === 8 ? 4 : i === 0 ? 2 : 3]); }
  letters(img, cx - 3, 26, 7, [5, 6], I, 3, { lh: 2, seed: 3, lip: false });
  rust(img, cx - 3, 31, 5); rust(img, cx + 3, 31, 3);
  heap(img, 5, 54, 22, 7, DT, 2, { cs: 4, seed: 6 });
  flint(img, 9, 50, 3, 2.4, { seed: 2, rind: [0, 1, 2] }); flint(img, 22, 51, 3.2, 2.2, { seed: 5, rind: [0, 1, 2] }); flint(img, 15, 52, 2.6, 2, { seed: 8, rind: [0, 1, 2] });
  return []; });

// 4 a leaning slate: gabled, shouldered head, leaning left out of heaved earth; the geometry is rotated, never the bitmap
const slateLean = () => mk(30, 46, (img) => {
  const a = -0.13, ox = 13, oy = 44, ca = Math.cos(a), sa = Math.sin(a), T = (x, y) => [ox + (x * ca - y * sa), oy + (x * sa + y * ca)];
  const outlineP = [[-8, 0], [-8, -34], [-9, -35], [-9, -37], [-6, -37], [0, -43], [6, -37], [9, -37], [9, -35], [8, -34], [8, 0]].map(([x, y]) => T(x, y));
  shape(img, (s) => s.poly(outlineP, 1), { 1: bx(I, 2, { hi: 2, rt: 1 }) });
  const P = (x, y, c) => { const [X, Y] = T(x, y); img.px(Math.round(X), Math.round(Y), c); };
  for (let y = -31; y <= -4; y++) { P(-6, y, I[1]); P(6, y, I[3]); }
  for (let x = -6; x <= 6; x++) { P(x, -31, I[1]); P(x, -4, I[3]); }
  for (let x = -3; x <= 3; x++) P(x, -36, I[1]); for (const [x, y] of [[0, -40], [0, -39], [0, -38], [-1, -39], [1, -39]]) P(x, y, I[1]);
  for (let l = 0; l < 6; l++) { const n = [9, 7, 9, 5, 8, 6][l]; for (let i = 0; i < n; i++) if (H(i, l, 4) > 0.22) P(-Math.floor(n / 2) + i, -27 + l * 3 + (l > 2 ? 2 : 0), I[1]); }
  for (const [x, y, n] of [[4, -36, 9], [5, -30, 6], [-2, -14, 5]]) for (let j = 0; j < n; j++) { const [X, Y] = T(x, y + j); on(img, Math.round(X), Math.round(Y), j % 4 === 3 ? I[2] : ST[4]); }
  for (let y = -5; y < 0; y++) for (let x = -7; x <= 7; x++) { const [X, Y] = T(x, y); if (H(x >> 1, y, 3) > 0.35) on(img, Math.round(X), Math.round(Y), I[1]); }
  mound(img, 1, 46, 28, 7, { seed: 11, prof: (u) => (u < 0.5 ? 0.45 + u * 0.4 : 0.65 + Math.sin((u - 0.5) * Math.PI) * 0.35) * Math.pow(Math.sin(u * Math.PI), 0.4) });
  return []; });

// 5 a Georgian slate: scrolled shoulders, a raised tympanum with a winged hourglass, letters; a small footstone before it
const slateScroll = () => mk(46, 38, (img) => {
  const x0 = 6, w = 30, top = 3, yb = 37;
  shape(img, (s) => { s.rect(x0, top + 9, w, yb - top - 9, 1); s.ell(x0 + w / 2, top + 9, 9, 9, 1); s.rect(x0, top + 6, 7, 4, 1); s.rect(x0 + w - 7, top + 6, 7, 4, 1);
    s.ell(x0 + 3.5, top + 6, 3.6, 3, 1); s.ell(x0 + w - 3.5, top + 6, 3.6, 3, 1); },
  { 1: bx(ST, 3, { hi: 2 }) });
  const cxm = x0 + w / 2;
  for (const sx of [x0 + 3, x0 + w - 4]) { for (const [p, q] of [[0, -1], [1, -1], [2, 0], [1, 1], [0, 1], [-1, 0]]) img.px(sx + p, top + 6 + q, ST[1]); img.px(sx + 1, top + 6, ST[2]); }
  for (let a = Math.PI; a <= 2 * Math.PI + 0.001; a += 0.05) img.px(Math.round(cxm - 0.5 + Math.cos(a) * 8), Math.round(top + 10 + Math.sin(a) * 8), ST[2]);
  // a winged hourglass cut in the tympanum: frame bars, two bulbs with the sand run down, a wing of three feathers each side
  const HG = ['w....hhhhh....w', 'ww....h.h....ww', '.ww....h....ww.', '..www.h.h.www..', '......hsh......', '.....hhhhh.....'];
  HG.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.') continue; const X = Math.round(cxm) - 7 + i, Y = top + 3 + j; img.px(X, Y, ch === 's' ? ST[4] : ST[1]); if (ch === 'w' && i > 7) img.px(X, Y + 1, ST[4]); } });
  for (let i = x0 + 3; i < x0 + w - 3; i++) img.px(i, top + 12, ST[1]);
  letters(img, x0 + 3, top + 15, w - 6, [20, 16, 22, 12, 14], ST, 3, { lh: 3, seed: 15 });
  for (let j = 0; j < 14; j++) on(img, x0 + w - 6 + (j > 8 ? 1 : 0), top + 9 + j, j % 5 === 4 ? ST[3] : ST[2]);
  streak(img, x0 + 9, top + 9, 5, ST[5]);
  for (let x = x0; x < x0 + w; x++) for (let y = yb - 4; y < yb; y++) if (H(x >> 1, y, 6) > 0.45) on(img, x, y, ST[2]);
  mound(img, 1, yb + 1, 44, 4, { seed: 13, prof: (u) => 0.6 + 0.4 * Math.sin(u * Math.PI) });
  stone(img, 34, yb - 11, 9, 9, ST, 3, { tool: false }); for (let i = 0; i < 2; i++) { img.px(36 + i * 3, yb - 7, ST[1]); img.px(36 + i * 3, yb - 6, ST[1]); img.px(37 + i * 3, yb - 7, ST[1]); }
  mound(img, 32, yb + 1, 13, 3, { seed: 3, prof: () => 1, tufts: false });
  return []; });

// 6 a lifted ledger of dark Welsh slate, stood on its long edge on two freestone blocks while the grave under it is opened: the fine
//   copperplate inscription running round its margin, a long-stemmed cross cut along it worn away where feet crossed, cracked across, a
//   crowbar leant on it. Slate is smooth: no tooling, no grain, only the cleavage showing as a lighter lamina at the broken corner
const ledgerLifted = () => mk(62, 31, (img) => {
  const x0 = 3, y0 = 3, w = 56, h = 23;
  stone(img, x0, y0, w, h, I, 2, { seed: 9, hi: 2, tool: false, chips: [[0, 0], [w - 2, h - 2], [w - 2, 0]] });
  // the moulded margin: a cut line inside the edge (its upper and left walls dark, its lower lip lit)
  for (let i = x0 + 2; i < x0 + w - 2; i++) { img.px(i, y0 + 2, I[1]); img.px(i, y0 + h - 3, I[3]); } for (let j = y0 + 2; j < y0 + h - 2; j++) { img.px(x0 + 2, j, I[1]); img.px(x0 + w - 3, j, I[3]); }
  // the inscription round the margin: fine cut letters, each a dark stroke over a lit lip, word gaps
  for (let i = x0 + 5; i < x0 + w - 5; i++) { if (H(i, 1, 19) > 0.24 && (i - x0) % 7 !== 0) { img.px(i, y0 + 4, I[0]); if (H(i, 3, 19) > 0.5) img.px(i, y0 + 5, I[3]); }
    if (H(i, 2, 19) > 0.24 && (i - x0) % 9 !== 4) { img.px(i, y0 + h - 6, I[0]); if (H(i, 4, 19) > 0.5) img.px(i, y0 + h - 5, I[3]); } }
  for (let j = y0 + 7; j < y0 + h - 7; j++) { if (H(1, j, 19) > 0.3 && j % 4 !== 0) img.px(x0 + 4, j, I[0]); if (H(2, j, 19) > 0.3 && j % 4 !== 2) img.px(x0 + w - 6, j, I[0]); }
  // the field inside: the slate gone a dull step lighter where feet polished it, in one broad soft-edged patch (no flecks)
  for (let y = y0 + 7; y < y0 + h - 7; y++) for (let x = x0 + 15; x < x0 + 38; x++) { const u = (x - x0 - 26) / 10, v = (y - y0 - 11.5 - (x - x0 - 26) * 0.08) / 3.4; if (u * u + v * v < 1 && img.get(x, y) === I[2]) img.px(x, y, I[3]); }
  // the long-stemmed cross cut along the slab: a ringed head, the stem worn through where the feet crossed, a stepped Calvary at the foot
  { const cy0 = y0 + 11, hx = x0 + 9; for (let k = 0; k < 22; k++) { const t = (k / 22) * Math.PI * 2; img.px(Math.round(hx + Math.cos(t) * 3.4), Math.round(cy0 + Math.sin(t) * 3.4), Math.sin(t) > 0.3 ? I[3] : I[0]); }
    for (let j = -3; j <= 3; j++) img.px(hx, cy0 + j, I[0]); for (let i = -3; i <= 3; i++) img.px(hx + i, cy0, I[0]);
    for (let x = hx + 4; x < x0 + 44; x++) if (x < x0 + 15 || x > x0 + 37) { img.px(x, cy0, I[0]); img.px(x, cy0 + 1, I[3]); }
    for (const [dx, hh] of [[0, 2], [2, 3], [4, 4]]) for (let j = -hh; j <= hh; j++) img.px(x0 + 44 + dx, cy0 + j, j === hh ? I[3] : I[0]); }
  // the crack across it, a hair of dark with the far lip lit
  const crack = [[40, y0], [39, y0 + 3], [41, y0 + 6], [40, y0 + 9], [42, y0 + 13], [41, y0 + 17], [43, y0 + 21], [43, y0 + h - 1]];
  for (let k = 0; k + 1 < crack.length; k++) { const [ax, ay] = crack[k], [bx2, by2] = crack[k + 1]; for (let y = ay; y <= by2; y++) { const x = Math.round(ax + (bx2 - ax) * (y - ay) / Math.max(1, by2 - ay)); img.px(x, y, EA[0]); img.px(x + 1, y, I[3]); } }
  for (let x = 41; x < x0 + w; x++) img.px(x, y0, 0);
  // the broken top corner shows the slate's laminae: two lit layers stepped back
  for (let i = 0; i < 4; i++) { img.px(x0 + w - 7 + i, y0 + 1, I[i > 1 ? 4 : 3]); if (i > 0) img.px(x0 + w - 7 + i, y0 + 3, I[3]); }
  stone(img, x0 + 6, y0 + h, 9, 5, LM, 0, { tool: false, hi: 1 }); stone(img, x0 + w - 15, y0 + h, 9, 5, LM, 0, { tool: false, hi: 1 });
  pole(img, 57, 1, 49, 30, I, 3, 2); img.px(47, 30, I[3]); img.px(48, 29, I[4]); img.px(58, 0, I[4]); img.px(59, 1, I[3]);
  return []; });

// 7 a kerbed grave: a low freestone kerb with squared corner posts round a heaped bed of knapped-flint chippings, an open stone book on a
//   pedestal at its head
const kerbSet = () => mk(64, 30, (img) => {
  const yb = 29;
  // the pedestal and the open book (behind): two lettered pages and a spine, the book tipped toward us on its block
  stone(img, 26, 12, 12, 12, LM, 0, { seed: 3, tool: false, hi: 1 }); for (let i = 25; i < 39; i++) { img.px(i, 11, LM[i > 33 ? 2 : 1]); img.px(i, 12, EA[2]); }
  shape(img, (s) => { s.poly([[23, 4], [31, 2], [31, 10], [23, 11]], 1); s.poly([[33, 2], [41, 4], [41, 11], [33, 10]], 2); s.rect(31, 1, 2, 10, 3); }, { 1: bx(LM, 1, { hi: 1, lo: 1 }), 2: bx(LM, 1, { hi: 1, lo: 1 }), 3: bx(LM, 0, { hi: 1 }) });
  for (let l = 0; l < 3; l++) { for (let i = 0; i < 6; i++) if (H(i, l, 2) > 0.25) img.px(24 + i, 5 + l * 2 - (i > 3 ? 1 : 0), LM[0]); for (let i = 0; i < 6; i++) if (H(i, l, 7) > 0.25) img.px(34 + i, 4 + l * 2 + (i > 2 ? 1 : 0), LM[0]); }
  // the chippings: a heaped bed of small split flints, grey-blue with white rind, over the kerb
  heap(img, 6, yb - 4, 52, 8, ST, 3, { cs: 3, seed: 14, prof: (u) => 0.5 + 0.5 * Math.pow(Math.sin(u * Math.PI), 0.7) });
  for (let k = 0; k < 13; k++) { const x = 9 + k * 3.6 + H(k, 1, 3) * 2, y = yb - 9 + H(k, 2, 3) * 3 + Math.abs(k - 6) * 0.35; flint(img, x, y, 1.6, 1.3, { seed: k + 3, rind: [0, 1, 1] }); }
  // the kerb (6 high) and its squared corner posts with weathered, chamfered tops; the kerb's face lichened and damp at the foot
  stone(img, 4, yb - 6, 56, 6, LM, 0, { seed: 7, hi: 1, chips: [[20, 0, 1], [41, 4]] });
  for (const x of [1, 56]) { stone(img, x, yb - 9, 7, 9, LM, 0, { tool: false, hi: 1 }); for (let i = 1; i < 6; i++) img.px(x + i, yb - 10, LM[i > 3 ? 2 : 1]); }
  for (const [x, y] of [[9, yb - 4], [27, yb - 3], [44, yb - 4]]) { for (const [p, q] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1]]) img.px(x + p, y + q, q ? LM[0] : LM[1]); img.px(x + 1, y + 1, EA[3]); }
  for (const [x, y] of [[12, yb - 1], [33, yb - 1], [48, yb - 1]]) { img.px(x, y, GR[2]); img.px(x + 1, y, GR[3]); img.px(x + 2, y, GR[1]); }
  return []; });

// 8 a cast-iron grave cross: shaft and arms with budded ends, a ring, an oval plate, C-scrolls bracing it in a stone socket, rust
const ironCross = () => mk(28, 48, (img) => {
  const cx = 13, yb = 47;
  shape(img, (s) => s.ring(cx + 0.5, 15.5, 6.2, 8, 1), { 1: bx(I, 2, { hi: 1, rt: 1 }) });
  shape(img, (s) => { s.rect(cx - 1, 4, 4, 36, 1); s.rect(3, 14, 22, 4, 1);
    for (const [bx0, by0] of [[cx + 0.5, 2.5], [2, 15.5], [25, 15.5]]) s.ell(bx0, by0, 2.6, 2.6, 1); },
  { 1: bx(I, 2, { hi: 2, rt: 1 }) });
  img.px(cx, 0, I[4]); img.px(cx + 1, 0, I[3]); img.px(0, 15, I[2]); img.px(0, 16, I[1]); img.px(27, 15, I[4]); img.px(27, 16, I[3]);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) { const u = (i - 4) / 4.6, v = (j - 4) / 4.6; if (u * u + v * v > 1) continue; const rim = u * u + v * v > 0.55; img.px(cx - 3 + i, 12 + j, rim ? I[u > 0 || v < 0 ? 4 : 2] : I[3]); }
  for (let l = 0; l < 3; l++) for (let i = 0; i < 4; i++) if (H(i, l, 9) > 0.3) img.px(cx - 1 + i, 14 + l * 2, I[1]);
  for (const sgn of [-1, 1]) { const ax = sgn < 0 ? cx - 2 : cx + 3;
    for (const [p, q] of [[0, 0], [1, -1], [2, -1], [3, 0], [3, 1], [2, 2], [1, 2], [1, 3], [1, 4], [0, 5], [-1, 5]]) img.px(ax + sgn * (p + 1), 33 + q, I[sgn > 0 ? (q < 1 ? 4 : 3) : (q < 1 ? 3 : 2)]); }
  stone(img, cx - 7, 39, 16, 8, LM, 1, { seed: 4, tool: false, chips: [[0, 0]] });
  for (let i = 0; i < 18; i++) img.px(cx - 8 + i, yb, i > 2 && i < 15 && H(i >> 1, 0, 4) > 0.5 ? GR[2] : DT[2]);
  rust(img, cx - 1, 40, 6, { w2: true }); rust(img, cx + 2, 40, 4); rust(img, 5, 18, 4); rust(img, cx + 1, 21, 6);
  return []; });

// 9 an iron grave railing on a freestone plinth: rails, bars with bud finials, two corner posts with cast urns, the mound inside
const graveRail = () => mk(66, 35, (img) => {
  const yb = 34, x0 = 3, x1 = 62;
  mound(img, x0 + 2, yb - 4, x1 - x0 - 4, 9, { seed: 17, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.5) });
  stone(img, x0 - 1, yb - 5, x1 - x0 + 3, 5, LM, 1, { seed: 2, chips: [[30, 0]] });
  for (let x = x0 + 5; x < x1 - 3; x += 4) { const bent = x === x0 + 29, bot = yb - 6, tp = 9; for (let y = tp; y <= bot; y++) { const dx = bent ? Math.round(Math.sin(((y - tp) / (bot - tp)) * Math.PI) * 2) : 0; img.px(x + dx, y, I[3]); }
    img.px(x, tp - 1, I[4]); img.px(x - 1, tp - 2, I[3]); img.px(x + 1, tp - 2, I[4]); img.px(x, tp - 3, I[4]); img.px(x, tp - 4, I[3]); }
  for (const y of [11, yb - 9]) for (let x = x0 + 2; x < x1 - 1; x++) { img.px(x, y, I[3]); img.px(x, y + 1, I[1]); }
  for (const px of [x0, x1 - 3]) { strap(img, px, 10, 4, yb - 15, 2, I);
    for (let j = 0; j < 8; j++) { const hw = [1, 1.5, 2.5, 3, 3, 2.5, 1.5, 2.5][j]; for (let i = Math.round(-hw); i < Math.round(hw); i++) img.px(px + 2 + i, 2 + j, I[cl(2 + (i >= 0 ? 1 : 0) + (j === 2 ? 1 : 0) + (i === Math.round(hw) - 1 ? 1 : 0), 0, 5)]); }
    img.px(px + 2, 1, I[4]); img.px(px + 1, 1, I[3]); }
  for (const x of [x0 + 1, x1 - 2, x0 + 17, x0 + 41]) rust(img, x, yb - 5, 4);
  return []; });

export const ITEMS = [
  item('sf_bedhead_board', 'A bed-head grave board: a long silvered oak board under a capping rail between two capped posts along a turf grave mound, painted letters gone to ghosts, flakes of white paint, a split and a lost corner (posts 29, board top 23)', bedhead),
  item('sf_headboard_mound', 'A painted wooden headboard (39 tall) of two oak planks cut with an ogee head and scrolled ears, its white paint peeled in patches to silver grain, a black cross and letters, rows of batten nails, a split from the head; the turf grave mound before it', headboard),
  item('sf_roofed_cross', 'A dark oak grave cross (50) with a little gabled pent of two boards over its arms and a ridge knop, a tin name plate nailed under the arms weeping rust, its foot in a clay heap packed with flints', roofedCross),
  item('sf_slate_lean', 'A tall narrow slate headstone (43) with a gabled, shouldered head and an incised cross, border and letters, leaning left out of earth heaved up on its right; rain streaks and a wet foot', slateLean),
  item('sf_slate_scroll', 'A wide Georgian slate (34) with scrolled shoulders and a raised tympanum cut with a winged hourglass, a ruled panel of five lines, a rain stain off the shoulder; its small lettered footstone before it', slateScroll),
  item('sf_ledger_lifted', 'A ledger of dark Welsh slate lifted off a family vault and stood on its long edge on two freestone blocks while the grave is opened: a fine inscription cut round its margin, a long-stemmed cross with a ringed head and a stepped foot along its field, worn through where feet crossed it, a crack near one end, the laminae showing at a broken corner; an iron crowbar leant on it', ledgerLifted),
  item('sf_kerb_set', 'A kerbed grave: a freestone kerb with pyramid-capped corner posts round a bed of knapped-flint chippings, an open stone book with lettered pages on a pedestal at its head (top 28)', kerbSet),
  item('sf_iron_cross', 'A cast-iron grave cross (47): shaft and arms with budded ball ends, a ring about the crossing, an oval name plate with a raised rim, C-scrolls bracing its foot in a freestone socket; rust weeping from the joints onto the stone', ironCross),
  item('sf_grave_rail', 'A wrought-iron grave railing (34) on a freestone plinth: two rails, bars with bud finials (one bent), two square corner standards with cast urn finials, the turfed grave mound seen through the bars, rust bled onto the stone', graveRail),
];
