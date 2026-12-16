// Tanners' Steps scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y), FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why). 1 m is about 37 px; Straker is 64.
// wall (sw_, mounted on the back wall; no side over 72)
//  sw_hides_pegs     Hides on pegs               70x44 [38] a calf hide (hair on), a limed goat pelt and a tanned side, each hung by an EDGE across two oak pegs
//  sw_dye_swatches   Dyer's pattern board        36x46 [50] cloth swatches nailed in rows: madder, woad, weld and green, each at one, two and three dips
//  sw_watch_lantern  Watch lantern, swing bracket 36x43 [69] the Lantern Watch's black-and-oxblood box lantern on a pintle-hung gallows arm (flame at 82)
//  sw_skein_pole     Skeins on a bracket pole    70x33 [54] twisted hanks of woad and weld wool over an ash pole in two forged cradles, dripping
//  sw_strop_hook     Strop and hone on a hook    17x36 [50] a two-ply hanging strop (26 px, bridle leather and linen) on its hook, a hone in a leather sleeve
//  sw_apron_gloves   Apron and gauntlets on pegs 44x49 [36] a heavy leather apron, a broad dull madder blotch at the lap and a woad splash, buff gauntlets dyed blue-black
//  sw_watch_board    The Watch's call-board      29x44 [44] an oxblood board with the Watch's great-lantern device in flaked lime-white, its rattle hung on a nail beside it
//  sw_tally_slate    Pit-tally slate             28x36 [50] a square of roof slate, one corner broken off, on a nail (an empty hole beside it), dim chalk tallies, chalk on a string
//  sw_green_banner   The guard's banner          45x56 [72] a forest-green banner on a crossbar under a scrolled arm, the fleshing-knife device in undyed wool
//  sw_waste_spout    Stoneware waste spout       24x72 [0]  a salt-glazed downpipe in iron holdfasts to a shoe; a dull plum stain under the shoe, a dark wet patch at the foot
//  sw_pit_tools      Pit tools on wall hooks     72x35 [50] a pit-hook pole and a slotted plunger on forked wall hooks, hide tongs hung between
// ceiling (sc_, hung from the top row) [in _scenery_y]
//  sc_hide_pole      Hides over a slung pole     70x63  a heavy pole on two ropes from ceiling hooks, three hides folded over it, legs hanging
//  sc_skein_pole     Madder skeins on a pole     64x53  a dye stick on two chains, twisted hanks of dull plum madder (and one of weld) tied at the stick, blunt looped feet
//  sc_gin_wheel      Gin wheel and hide hook     24x88  a beam clamp, a spoked gin wheel in its fork, the fall to a three-pronged hide hook, the tail made fast
//  sc_watch_lantern  The Watch's hanging lantern 20x76  a hexagonal lantern with an oxblood dome and crown, horn panes, on a chain from a ceiling eye (flames)
//  sc_bark_bundle    Bark plates in a sling      33x36  broad curved plates of oak bark nested like roof tiles in a rope sling from a hook, cinnamon at the cut ends
//  sc_ladle_rack     Dyer's ladles on a rack     60x63  an iron bar on two chains, S-hooks holding a copper ladle, a pierced skimmer, a dye stick and a paddle
// front (sx_, at 'floor', layer 'front', drawn over him: at most 40 tall) [in _scenery_z]
//  sx_bark_heap      Spent tanbark heap          47x15  wet spent bark curls and chips dumped from a pit, a few fresh quills on top
//  sx_lime_lump      Lime lumps                  34x14  crumbling lumps of slaked lime, a broken wooden scoop in them, a white crust
//  sx_dye_dish       Dye dish and spill          34x16  a shallow earthen dish brim-full of dull woad liquor, a dip stick leant in it, a dark spill beside
//  sx_hide_offcut    Hide trimmings              37x7   flat trimmed pieces, hair side brown with a pale patch, flesh-side curls, a knife-cut edge
//  sx_nosing_kerb    Stair nosing kerb           46x12  a worn kerb stone and its broken-off piece, both lying flat, a snapped rail stub in a lead collar, dull madder in the break
import { mk, item, lift, over, redye, blob, Shape, board, pole, bar, block, bolt, ring, link, chain, hook, nail, path, rope, twine, drip, run, crust, hide, hidePoly, hank, skein, shade, step,
  H, idx, cl, OL, WD, EA, BK, I, CP, CPP, GL, PL, GD, ST, LS, LM, FL, GR, LF, HL, DP, FC, GB, RB, RG, BN, DT, ZR, LE, CU, MO, CL } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_hides_pegs
// an oak rail with six turned pegs; three hides hang on it each by an EDGE across two pegs (the pegs through holes at the shank roots, the edge
// sagging between them), so they read as hides hung to dry, never as a beast hung by the neck: a calf hide with the hair on hung by its belly
// edge (the neck end broad and round at the west, the tail at the east where the dark spine line runs across), a limed goat pelt behind it
// (pale, but a step under the top of its ramp, a lime tide on it), and a bark-tanned side hung by its straight backbone edge, its belly edge
// below with two stubby shanks and the flank hollow between
const edgeHide = (xa, xb, t, L, el, er, seed) => { const j = (k) => (H(k, 3, seed) - 0.5) * 1.2, m = (xa + xb) / 2;
  return [[xa - 1, t - 1], [xa + 2, t], [xa + 4, t + 2], [m, t + 3], [xb - 4, t + 2], [xb - 2, t], [xb + 1, t - 1], [xb + 2, t + 3], [xb + 1, t + 6],
    [xb + er + j(1), t + 0.3 * L], [xb + er + 1 + j(2), t + 0.5 * L], [xb + er + j(3), t + 0.7 * L], [xb + 1, t + L - 5],
    [xb + 3, t + L - 1], [xb + 4, t + L + 3], [xb + 1, t + L + 2.5], [xb - 2, t + L - 2], [m + j(4), t + L - 4], [xa + 2, t + L - 2],
    [xa - 1, t + L + 2.5], [xa - 4, t + L + 3], [xa - 3, t + L - 1], [xa - 1, t + L - 5],
    [xa - el + j(6), t + 0.7 * L], [xa - el - 1 + j(7), t + 0.5 * L], [xa - el + j(8), t + 0.3 * L], [xa - 1, t + 6], [xa - 2, t + 3]]; };
const hidesPegs = () => { const W = 70, Hh = 52, PEGS = [5, 24, 32, 45, 51, 66];
  return mk(W, Hh, (img) => {
    board(img, 1, 2, 68, 5, WD, 2, { seed: 5 }); for (const x of [2, 67]) { img.px(x, 3, I[4]); img.px(x + 1, 3, I[3]); img.px(x, 4, I[1]); }
    // the goat pelt first (behind both neighbours): small and rounded, hairless and swollen from the lime, a cold grey-white kept a step under
    // the top of the bone ramp, scraped across; a crust of lime drying along its foot
    hide(img, W, Hh, (sh) => sh.poly(edgeHide(33, 44, 6, 22, 2, 2, 7), 1), BN, 1, { from: [38.5, -24], K: 12, ph: 0.6, scrape: true, seed: 3 });
    for (let y = 0; y < Hh; y++) for (let x = 26; x < 50; x++) if (img.get(x, y) === BN[3]) img.px(x, y, BN[2]);
    crust(img, 33, 24, 10, 3, 5, 0.4, LM.slice(0, 4));
    // the calf hide: hair on, brown with pale patches; folds fall from the two pegs; its tail hangs at the butt end, on the spine line
    hide(img, W, Hh, (sh) => { sh.poly(edgeHide(6, 23, 6, 30, 4, 4, 11), 1); sh.line(28, 21, 29, 30, 1, 2); },
      WD, 3, { from: [14.5, -22], K: 12, ph: 1.1, hair: true, seed: 6 });
    redye(img, 0, 0, 30, 52, (x, y) => blob(8, 28, 4.5, 5, 4)(x, y) || blob(20, 12, 3.5, 3, 9)(x, y) || blob(17, 31, 3, 3, 2)(x, y), GB, 0);
    for (let x = 2; x < 29; x++) { const y = 21 + Math.round(Math.sin(x / 5) * 0.6); if (img.get(x, y) !== 0) over(img, x, y, step(img.get(x, y), -1)); }
    for (let j = 0; j < 4; j++) { img.px(28 + (j > 1 ? 1 : 0), 30 + j, BK[2]); img.px(29 + (j > 1 ? 1 : 0), 30 + j, BK[3]); }       // the tail's switch
    // the tanned side: hung by its straight backbone edge; the belly edge below, a fore shank and a hind shank and the flank hollow between
    hide(img, W, Hh, (sh) => sh.poly([[49, 6], [68, 6], [69, 12], [69.5, 22], [68.5, 32], [69, 37], [69.8, 43], [67, 44], [65, 39], [61.5, 35.5], [58, 33.5], [55.5, 33], [54, 36], [53, 40], [50.5, 39.5],
      [50, 33], [48.5, 26], [48, 18], [48.5, 11]], 1), LS, 4, { from: [58.5, -24], K: 12, ph: 2.2, seed: 8 });
    for (let x = 50; x < 68; x++) over(img, x, 7, LS[2]);                                                                // the backbone cut, firm and straight
    for (const [x, y] of [[57, 13], [58, 13], [59, 13], [58, 14], [57, 15], [59, 15], [58, 16]]) over(img, x, y, LS[2]);   // the tannery's brand
    // the pegs through the holes: turned oak ends standing proud of the rail, each with its dark hole round it
    for (const px of PEGS) { for (let i = -2; i <= 2; i++) for (let j = 0; j < 5; j++) if (Math.abs(i) + Math.abs(j - 2) < 3) over(img, px + i, 4 + j, EA[0]);
      block(img, px - 1, 4, 3, 4, WD, 3, { hi: 1 }); img.px(px + 1, 4, WD[5]); img.px(px, 4, WD[4]); img.px(px - 1, 7, WD[1]); }
    return [];
  }); };

// ------------------------------------------------------------ sw_dye_swatches
// the dyer's pattern board: two wet oak boards hung on a nail by a thong; cloth swatches pinned in four columns (madder, woad, weld, and woad
// over weld for green), the rows chalked I, II, III for one, two and three dips, each strength deeper; the wettest bleed down the board
const SW = { // [dark, mid, light] per dye, per dip count
  madder: [[HL[4], HL[5], HL[6]], [CPP[2], CPP[3], HL[5]], [CPP[1], CPP[2], CPP[3]]],         // dull plum madder (carpetPool), never blood-red
  woad: [[PL[3], PL[4], PL[5]], [GL[1], GL[2], PL[4]], [GL[0], GL[1], GL[2]]],
  weld: [[RB[3], GB[2], GB[3]], [RB[2], RB[3], GB[2]], [GD[0], GD[1], RB[3]]],
  green: [[GR[2], GR[3], GR[4]], [GR[1], GR[2], GR[3]], [LF[2], GR[1], GR[2]]] };
const dyeSwatches = () => mk(38, 48, (img) => {
  const x0 = 2, y0 = 9, w = 34, h = 36;
  board(img, x0, y0, 17, h, WD, 2, { vert: true, seed: 3 }); board(img, x0 + 17, y0, 17, h, WD, 2, { vert: true, seed: 9 });
  for (let i = 0; i < w; i++) { img.px(x0 + i, y0, WD[i > w - 4 ? 4 : 3]); img.px(x0 + i, y0 + h - 1, WD[1]); }
  for (const [x, y] of [[x0 + 2, y0 + 2], [x0 + 13, y0 + 2], [x0 + 19, y0 + 2], [x0 + 30, y0 + 2], [x0 + 2, y0 + h - 4], [x0 + 30, y0 + h - 4]]) bolt(img, x, y, I, 2);
  // the thong over the nail
  twine(img, [[x0 + 3, y0], [x0 + 10, y0 - 4], [19, 2]], LE, 2); twine(img, [[19, 2], [x0 + 24, y0 - 4], [x0 + w - 4, y0]], LE, 2); nail(img, 18, 1);
  // the swatches: a nail at the top, the cloth falling in one fold, the foot cut ragged; a shadow on the board to their west and under them
  ['madder', 'woad', 'weld', 'green'].forEach((dye, c) => { for (let r = 0; r < 3; r++) { const [d, m, l] = SW[dye][r], k = c * 3 + r, sx = x0 + 7 + c * 7, sy = y0 + 5 + r * 10 + (H(k, 2, 7) > 0.6 ? 1 : 0), len = 7 + (H(k, 3, 7) > 0.5 ? 1 : 0),
      cut = (i) => (H(k, i, 4) > 0.65 ? 1 : 0), flare = (j) => (j > len * 0.55 ? 1 : 0), crease = 1 + Math.floor(H(k, 5, 7) * 2), dog = H(k, 6, 7) > 0.5;
    // shadow on the board to the west and under the cloth
    for (let j = 1; j <= len; j++) over(img, sx - 1 - flare(j), sy + j, WD[1]); for (let i = -1; i < 6; i++) over(img, sx + i, sy + len + 1 - cut(i), WD[1]);
    for (let j = 0; j < len; j++) for (let i = -flare(j); i < 6; i++) { if (j >= len - cut(i)) continue; const u = (i + flare(j)) / (5 + flare(j));
      let col = u < 0.18 ? d : u > 0.72 ? l : m; if (Math.abs(i - (crease + j * 0.35)) < 0.5 && j > 1) col = d; if (j === 0) col = i > 2 ? l : m;
      if (dog && j >= len - 3 && i >= 4 && (i - 4) + (len - 1 - j) < 3) col = (i - 4) + (len - 1 - j) === 2 ? d : l; img.px(sx + i, sy + j, col); }
    img.px(sx + 2, sy, I[3]); img.px(sx + 3, sy, I[5]); }
    // three-dip swatches still wet: their dye runs down the board
    const R = { madder: CPP, woad: GL, weld: GD, green: GR }[dye], o = dye === 'madder' ? 1 : 0, rx = x0 + 9 + c * 7, ry = y0 + 5 + 20 + 9; for (let j = 0; j < 3 + c % 2 * 2; j++) over(img, rx, ry + j, idx(R, (j < 2 ? 1 : 0) + o)); });
  // chalked dip counts down the margin
  [[1], [1, 3], [0, 2, 4]].forEach((xs, r) => { for (const dx of xs) for (let j = 0; j < 4; j++) img.px(x0 + 1 + dx, y0 + 8 + r * 10 + j, j === 0 ? BN[3] : BN[2]); });
  return []; });

// ------------------------------------------------------------ sw_watch_lantern
// the Lantern Watch's wall lantern: a gallows arm that swings on a pintle rod held off an iron wall plate, a twisted section in the arm, a
// scrolled brace; the box lantern hangs from the arm's eye by a ring: an oxblood-painted pyramid hood under a vented chimney cap, black corner
// posts, one horn pane with a mid rail, an oil font burning inside (no candle), an oxblood base band and a drip finial. Flame at ~80.
const watchLantern = () => mk(36, 46, (img) => {
  block(img, 1, 4, 4, 32, I, 1, { hi: 1 }); for (const y of [6, 19, 32]) bolt(img, 2, y, I, 2);
  for (const y of [8, 29]) { bar(img, 5, y, 2, 2, 2); } for (let y = 6; y < 33; y++) { img.px(7, y, I[2]); img.px(8, y, I[3]); }      // pintles and the swinging rod
  // the arm: a square bar, twisted for a hand's length, ending in a forged eye
  for (let x = 9; x < 30; x++) { const tw = x >= 14 && x < 22, k = (x - 14) % 3; img.px(x, 7, I[tw ? (k === 0 ? 5 : k === 1 ? 3 : 4) : 4]); img.px(x, 8, I[tw ? (k === 0 ? 2 : k === 1 ? 3 : 1) : 2]); }
  ring(img, 29.5, 9.5, 0.9, 2.4, I, 3);
  // the brace from the rod's foot up under the arm, and a scroll in its corner
  rope(img, [[9, 31], [13, 24], [18, 17], [23, 11], [25, 9]], { w: 2, R: I, b: 3, lay: 99 });
  rope(img, [[10, 10], [13, 10.5], [14.5, 13], [13, 15], [11, 14], [11.5, 12.5]], { w: 1, R: I, b: 4, lay: 99 });
  const cx = 28;
  ring(img, cx + 0.5, 13.5, 0.8, 2.2, I, 3);                                                                            // the lantern's ring
  // vented chimney cap and the pyramid hood (oxblood paint, lit on its east flank, a dark west flank)
  block(img, cx - 2, 16, 5, 3, I, 2, { hi: 1 }); img.px(cx - 1, 17, I[0]); img.px(cx + 1, 17, I[0]);
  for (let j = 0; j < 6; j++) { const hw = 2.5 + j * 1.15; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw + 1); img.px(x, 19 + j, u > 0.62 ? CP[2] : u > 0.3 ? CP[1] : CP[0]); } }
  for (let x = cx - 8; x <= cx + 8; x++) { img.px(x, 25, I[x > cx + 3 ? 4 : 3]); img.px(x, 26, I[1]); }
  // the body: black corner posts, the horn pane warm round the flame in hard bands, a mid rail, the font and its flame
  for (let j = 27; j < 39; j++) { for (let x = cx - 7; x <= cx + 7; x++) { const dx = Math.abs(x - cx), dy = j - 33; let c;
      if (x <= cx - 6) c = I[x === cx - 7 ? 1 : 2]; else if (x >= cx + 6) c = I[x === cx + 7 ? 2 : 3];
      else { const r = Math.hypot(dx * 0.9, dy * 0.8); c = r < 2.2 ? LS[7] : r < 3.6 ? LS[6] : r < 5 ? LS[5] : LS[4]; if (j === 27) c = LS[3]; if (x === cx - 5) c = LS[3]; }
      img.px(x, j, c); } }
  for (let x = cx - 5; x <= cx + 5; x++) img.px(x, 31, x > cx + 2 ? I[3] : I[2]);
  block(img, cx - 2, 36, 5, 2, I, 1, { hi: 1 });                                                                        // the oil font
  img.px(cx, 35, FL[1]); img.px(cx, 34, FL[3]); img.px(cx + 1, 34, FL[2]); img.px(cx, 33, FL[4]); img.px(cx, 32, FL[3]);
  // the base: an oxblood band, the iron pan, a drip finial
  for (let x = cx - 8; x <= cx + 8; x++) { img.px(x, 39, I[x > cx + 3 ? 4 : 3]); img.px(x, 40, x > cx + 2 ? CP[2] : CP[1]); img.px(x, 41, I[1]); }
  block(img, cx - 2, 42, 5, 2, I, 2, { hi: 1 }); img.px(cx, 44, I[2]); img.px(cx + 1, 44, I[3]);
  return [[cx, 33]]; });

// ------------------------------------------------------------ sw_skein_pole
// an ash drying pole lying in two forged cradles off the wall (a plate below, the strap rising in front of the pole's end); twisted hanks of
// fresh-dyed wool over it, a lot of deep woad, two of a paler second dip, and two of weld at the end; each hank twisted in three tones and
// still dripping
const skeinPole = () => mk(72, 42, (img) => {
  pole(img, 2, 4, 69, 4, 3, WD, 3, { grain: true, seed: 4 }); img.px(2, 3, WD[2]); img.px(2, 4, WD[2]); img.px(2, 5, WD[1]);
  const lots = [[13, GL, 1, 20, 0.5, 1], [22, GL, 1, 22, -0.5, 0], [31, GL, 1, 19, 0.8, 2], [40, PL, 3, 21, 0, 1], [49, RB, 2, 19, -0.6, 0], [58, RB, 2, 17, 0.4, 2]];
  lots.forEach(([x, R, b, len, sw, dl], k) => { hank(img, x, 6, len, 6, R, b, { per: 6, seed: k + 2, sway: sw, max: R === GL ? 2 : b + 2 });
    // a bead of dye swelling under the knob; on two of them a drop already falling
    if (dl) { const X = x + Math.round(sw), Y = 6 + len + 1; img.px(X, Y, idx(R, b)); img.px(X + 1, Y, idx(R, b + 1)); img.px(X, Y + 1, idx(R, b - 1)); img.px(X + 1, Y + 1, idx(R, b));
      if (dl > 1) { img.px(X, Y + 4, idx(R, b)); img.px(X + 1, Y + 4, idx(R, b + 1)); img.px(X, Y + 5, idx(R, b - 1)); } } });
  // the cradles: a plate nailed under the pole, the strap rising in front of the pole's end, its lip turned out
  for (const x of [6, 64]) { block(img, x - 1, 8, 4, 9, I, 1, { hi: 1 }); bolt(img, x, 9, I, 2); bolt(img, x, 14, I, 2);
    for (let y = 1; y < 8; y++) { img.px(x, y, I[2]); img.px(x + 1, y, I[3]); } img.px(x - 1, 1, I[3]); img.px(x + 2, 1, I[4]); img.px(x, 0, I[4]); img.px(x + 1, 0, I[5]); }
  return []; });

// ------------------------------------------------------------ sw_strop_hook
// a wall hook (a spiked plate, the hook turned up); on it, by its swivel, a hanging strop of two plies (bridle leather in front, burnished pale
// down the middle where the blades run; linen behind) clamped in an iron cap at the top and a turned handle at the foot; beside it, on its own
// thong, a slate hone in a leather sleeve
const stropHook = () => mk(22, 38, (img) => {
  block(img, 9, 1, 5, 5, I, 2, { hi: 1 }); bolt(img, 10, 2, I, 3); hook(img, 11, 6, 2, { b: 3 });                       // spiked plate, the hook turned up east
  rope(img, [[12.5, 16], [12.5, 12], [14, 9.5], [16, 10], [16.5, 13], [16.5, 16]], { w: 2, R: WD, b: 3, lay: 99 });   // the strop's leather loop over the hook
  block(img, 11, 15, 6, 3, I, 2, { hi: 1 }); img.px(12, 16, I[4]); img.px(15, 16, I[4]);                             // the clamp cap with its rivets
  // a strop about two feet long (26 px hook to handle): the linen ply behind, peeping a pixel east and hanging a touch apart at the foot; the
  // bridle leather ply over it, narrow, burnished a step paler down the middle where the blades run, darkening to the foot
  for (let j = 18; j < 32; j++) img.px(15 + (j > 27 ? 1 : 0), j, GB[j > 29 ? 2 : 3]);
  for (let j = 18; j < 33; j++) for (let i = 0; i < 3; i++) { let t = 3 + (i === 2 ? 1 : i === 0 ? -1 : 0); if (j > 20 && j < 29 && i === 1) t += 1; if (j > 30) t -= 1; img.px(12 + i, j, WD[cl(t, 0, 5)]); }
  // the handle: a short turned piece of oak through the strop's foot, a knob each end
  for (let i = 0; i < 6; i++) { img.px(10 + i, 33, WD[i === 0 ? 2 : i > 3 ? 5 : 4]); img.px(10 + i, 34, WD[i === 0 ? 1 : i > 3 ? 3 : 2]); }
  // the hone in its sleeve, hung by a thong over the same hook: the grey slate end standing out of a tapered leather sleeve (a hand long)
  twine(img, [[11, 8], [8, 11], [5, 14]], EA, 3); for (let j = 13; j < 16; j++) for (let i = 0; i < 3; i++) img.px(4 + i, j, ST[i === 2 ? 5 : 4 - (j === 15 ? 1 : 0)]);
  for (let j = 16; j < 26; j++) { const hw = j > 22 ? 1 : 2; for (let i = -hw; i <= hw; i++) img.px(5 + i, j, EA[cl(4 + (i === hw ? 1 : i === -hw ? -1 : 0) - (j > 24 ? 1 : 0), 0, 5)]); }
  for (let i = -2; i <= 2; i++) img.px(5 + i, 16, EA[5]);
  return []; });

// ------------------------------------------------------------ sw_apron_gloves
// a short oak peg rail; on one peg a heavy buff-leather apron by its neck thong (a bib, the waist ties hanging, the skirt in two broad folds),
// with a broad dull madder blotch at the lap and a woad splash at vat height, crusted with lime at the hem and dark with wet below the knee;
// on the other a pair of buff
// gauntlets on one thong, their fingers dyed blue-black from working in the vats
const apronGloves = () => mk(44, 52, (img) => {
  board(img, 1, 2, 42, 4, WD, 2, { seed: 7 }); for (const x of [3, 40]) { img.px(x, 3, I[4]); img.px(x + 1, 3, I[3]); img.px(x, 4, I[1]); }
  // the apron: bib and skirt as one hide, two broad folds, the bib's top edge turned
  const ax = 14; hide(img, 44, 52, (sh) => { sh.poly([[ax - 5, 12], [ax + 6, 12], [ax + 7, 21], [ax + 11, 23], [ax + 12, 46], [ax + 10, 49], [ax - 9, 49], [ax - 11, 46], [ax - 10, 23], [ax - 6, 21]], 1); },
    FC, 2, { from: [ax, 4], K: 6, ph: 1.4, seed: 5 });
  for (let x = ax - 5; x <= ax + 6; x++) over(img, x, 12, FC[3]);
  // the neck thong over the peg, the waist ties hanging from the bib's corners
  twine(img, [[ax - 5, 13], [ax - 3, 8], [ax, 5]], LE, 2); twine(img, [[ax, 5], [ax + 3, 8], [ax + 5, 13]], LE, 2);
  twine(img, [[ax - 10, 23], [ax - 12, 29], [ax - 12, 36]], LE, 2); twine(img, [[ax + 11, 23], [ax + 12, 28], [ax + 13, 34]], LE, 2);
  // stains: a woad splash at the vat's rim height, a wet foot, lime crusting the hem
  const splash = (x0, y0, w, R, seed) => { for (let i = 0; i < w; i++) { const top = y0 + Math.round(H(i >> 1, 1, seed) * 2), len = 2 + Math.round(H(i >> 1, 2, seed) * 2) + (H(i, 5, seed) > 0.8 ? 5 : 0);
      for (let j = 0; j < len; j++) { const X = x0 + i, Y = top + j; if (j > 2 && (i % 2 || H(i, 5, seed) <= 0.8)) continue; if (img.a(X, Y)) { const e = img.get(X, Y), lit = e === FC[3] || e === FC[4]; img.px(X, Y, R[lit ? 2 : j > 2 ? 0 : 1]); } } } };
  // the madder: one broad dull blotch across the lap where the apron leant on the vat's rim, soaked in and taking the folds: a plum heart
  // (carpetPool) fading out through dusty madder into the buff; nothing running from it. The woad splash goes over it
  { const D = [FC[0], FC[1], FC[2], FC[3], FC[4]], core = blob(ax - 1, 31, 4.5, 3, 6, 0.35), halo = blob(ax - 1, 31.5, 7.5, 4.8, 11, 0.3);
    for (let y = 24; y < 40; y++) for (let x = ax - 11; x < ax + 9; x++) { const t = D.indexOf(img.get(x, y)); if (t < 0 || !halo(x, y)) continue;
      img.px(x, y, core(x, y) ? CPP[cl(t, 2, 3)] : HL[t >= 3 ? 5 : 4]); } }
  splash(ax + 3, 28, 7, GL, 8);
  shade(img, 0, 40, 44, 12, 1, (x, y) => y > 41 + ((x * 5) % 3)); for (const [x, w] of [[ax - 9, 4], [ax - 2, 3], [ax + 5, 4]]) for (let i = 0; i < w; i++) { over(img, x + i, 48, LM[i === w - 1 ? 2 : 1]); if (i > 0 && i < w - 1) over(img, x + i, 47, LM[1]); }
  // the gauntlets: cuffs flared, a thumb out to the side, three fingers split and rounded at the tips, hands and fingers dyed blue-black
  const glove = (gx, gy, flip, seed) => { const f = flip ? -1 : 1; hide(img, 44, 52, (sh) => { sh.poly([[gx - 4, gy], [gx + 4, gy], [gx + 3, gy + 7], [gx + 3, gy + 14], [gx - 3, gy + 14], [gx - 3, gy + 7]], 1);
      for (const [dx, l] of [[-3, 3], [-1, 5], [1, 4]]) sh.rect(gx + dx, gy + 14, 2, l, 1); sh.line(gx + 3.5 * f, gy + 9, gx + 5 * f, gy + 13, 1, 2); }, GB, 2, { from: [gx, gy - 4], K: 5, ph: seed, seed });
    for (let x = gx - 3; x <= gx + 2; x++) over(img, x, gy + 7, GB[1]);                                                 // the cuff's seam
    redye(img, gx - 4, gy + 10, 11, 10, () => true, GL, 0, 2);
    for (const dx of [-1, 1]) for (let y = gy + 14; y < gy + 18; y++) over(img, gx + dx, y, GL[0]); };                // the finger splits
  glove(30, 12, false, 2); glove(38, 14, true, 4);
  twine(img, [[30, 13], [32, 8], [34, 5]], LE, 2); twine(img, [[34, 5], [37, 9], [38, 14]], LE, 2);
  // the pegs
  for (const px of [14, 34]) { block(img, px - 2, 3, 4, 4, WD, 3, { hi: 1 }); img.px(px + 1, 3, WD[5]); img.px(px, 3, WD[4]); img.px(px - 2, 6, WD[1]); }
  return []; });

export const ITEMS = [
  lift(item('sw_hides_pegs', 'Hides on an oak peg rail, each hung by an edge across two pegs: a calf hide with the hair on (brown and pale-patched, a dark spine line, its tail at the butt end), a limed goat pelt behind it, pale and crusted, and a bark-tanned side hung by its straight backbone edge', 'wall', hidesPegs), 38),
  lift(item('sw_dye_swatches', 'A dyer\'s pattern board of wet oak hung on a nail by a thong: cloth swatches pinned in four columns (madder, woad, weld, and green from woad over weld) at one, two and three dips, chalked I, II, III; the deepest still bleeding down the board', 'wall', dyeSwatches), 50),
  lift(item('sw_watch_lantern', 'The Lantern Watch\'s wall lantern: a gallows arm with a twisted section, swinging on a pintle rod off an iron wall plate, a scrolled brace; a box lantern with an oxblood pyramid hood, black posts, a horn pane and an oil font burning inside (flames, ~80 over the floor)', 'wall', watchLantern), 69),
  lift(item('sw_skein_pole', 'Twisted hanks of fresh-dyed wool over an ash drying pole in two forged wall cradles: a lot of deep woad, two hanks of a paler second dip, two of weld; still dripping', 'wall', skeinPole), 54),
  lift(item('sw_strop_hook', 'A two-ply hanging strop (bridle leather burnished pale where the blades run, linen behind) on its swivel from a spiked wall hook, a turned oak handle at its foot; a slate hone in a leather sleeve on its own thong beside it', 'wall', stropHook), 50),
  lift(item('sw_apron_gloves', 'A heavy buff-leather apron by its neck thong on an oak peg, a broad dull madder blotch at the lap and a woad splash at vat height, wet below the knee and crusted with lime at the hem; a pair of buff gauntlets on the next peg, the fingers dyed blue-black', 'wall', apronGloves), 36),
];
