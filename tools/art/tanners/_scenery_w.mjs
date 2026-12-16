// Tanners' Steps scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y), FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why). 1 m is about 37 px; Straker is 64.
// wall (sw_, mounted on the back wall; no side over 72)
//  sw_hides_pegs     Hides on pegs               70x58 [34] a calf hide (hair on), a limed goat pelt and a tanned side hung by their necks on oak pegs
//  sw_dye_swatches   Dyer's pattern board        34x46 [50] cloth swatches nailed in rows: madder, woad, weld and green, each at one, two and three dips
//  sw_watch_lantern  Watch lantern, swing bracket 34x50 [66] the Lantern Watch's black-and-oxblood box lantern on a pintle-hung gallows arm (flames ~80)
//  sw_skein_pole     Skeins on a bracket pole    70x34 [54] twisted hanks of woad and weld wool over an ash pole in two forged cradles, dripping
//  sw_strop_hook     Strop and hone on a hook    20x44 [36] a two-ply hanging strop (bridle leather, linen) on its swivel, a hone in a leather sleeve
//  sw_apron_gloves   Apron and gauntlets on pegs 48x48 [36] a heavy leather apron stained with madder and woad, buff gauntlets with dye-black fingers
//  sw_watch_board    The Watch's call-board      24x40 [50] an oxblood board with the Watch's crook-lantern device, its rattle hung on a nail, a tin whistle
//  sw_tally_slate    Pit-tally slate             26x42 [52] a cracked roof slate hung on a nail, chalked pit marks and five-bar tallies, chalk on a string
//  sw_green_banner   The guard's banner          46x54 [72] a forest-green banner on a crossbar under a scrolled arm, the fleshing-knife device in undyed wool
//  sw_waste_spout    Stoneware waste spout       24x62 [8]  a salt-glazed downpipe in iron holdfasts, its shoe spout bearded with lime, a madder stain below
//  sw_pit_tools      Pit tools on wall hooks     70x24 [50] a pit-hook pole and a pierced plunger on forked wall hooks, hide tongs hung between
// ceiling (sc_, hung from the top row) [in _scenery_y]
//  sc_hide_pole      Hides over a slung pole     70x64  a heavy pole on two ropes from ceiling hooks, three hides folded over it, legs hanging
//  sc_skein_pole     Madder skeins on a pole     64x50  a dye stick on two chains, open skeins of fresh madder wool hanging heavy and dripping
//  sc_gin_wheel      Gin wheel and hide hook     30x88  a beam clamp, a spoked gin wheel in its fork, the fall to a three-pronged hide hook, the tail made fast
//  sc_watch_lantern  The Watch's hanging lantern 22x70  a hexagonal lantern with an oxblood dome and crown, horn panes, on a chain from a ceiling eye (flames)
//  sc_bark_bundle    Bundled bark on a rope      46x56  a sling of rope from a hook, a bundle of oak-bark quills bound with withies, lichen on the rind
//  sc_ladle_rack     Dyer's ladles on a rack     60x60  an iron bar on two chains, S-hooks holding a copper ladle, a pierced skimmer, a dye stick and a paddle
// front (sx_, at 'floor', layer 'front', drawn over him: at most 40 tall) [in _scenery_z]
//  sx_bark_heap      Spent tanbark heap          46x15  wet spent bark curls and chips dumped from a pit, a few fresh quills on top
//  sx_lime_lump      Lime lumps                  32x12  crumbling lumps of slaked lime, a broken wooden scoop in them, a white crust
//  sx_dye_dish       Dye dish and spill          30x9   a shallow earthen dish of dull woad liquor (level), a dip stick across it, a dark spill beside
//  sx_hide_offcut    Hide trimmings              34x10  trimmed shanks and a pate, hair side brown, flesh side pale, a knife-cut edge
//  sx_nosing_kerb    Stair nosing kerb           42x16  the end stone of a flight's kerb: a worn rounded nosing, an iron rail stub leaded in, dye in its joint
import { mk, item, lift, over, redye, blob, Shape, board, pole, bar, block, bolt, ring, link, chain, hook, nail, path, rope, twine, drip, run, crust, hide, hidePoly, hank, skein, shade, step,
  H, idx, cl, OL, WD, EA, BK, I, CP, CPP, GL, PL, GD, ST, LS, LM, FL, GR, LF, HL, DP, FC, GB, RB, RG, BN, DT, ZR, LE, CU, MO, CL } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_hides_pegs
// an oak peg rail with three turned pegs; on each a hide hangs by a hole cut in its neck: a calf hide with the hair on (brown, a darker line
// down the spine, four shanks and a tail), a limed goat pelt (swollen, hairless and pale, scraped across, lime still crusting it), a tanned
// side (a half hide split down the backbone: one straight edge, shanks on the belly edge only), each draped in its own folds
const hidesPegs = () => { const W = 70, Hh = 60;
  return mk(W, Hh, (img) => {
    board(img, 1, 2, 68, 5, WD, 2, { seed: 5 }); for (const x of [3, 66]) { img.px(x, 3, I[4]); img.px(x + 1, 3, I[3]); img.px(x, 4, I[1]); }
    // the goat pelt first (behind its neighbours): short, round, its shanks splayed; limed, so hairless, swollen and a cold grey-white
    hide(img, W, Hh, (sh) => { const cx = 36, top = 4, len = 33; sh.poly(hidePoly(cx, top, len, [[0, 2.5], [0.08, 5.5], [0.2, 8], [0.5, 9], [0.78, 8.5], [0.93, 5.5], [1, 2]], { seed: 7 }), 1);
      sh.line(cx - 7, top + 8, cx - 12, top + 15, 1, 2); sh.line(cx + 7, top + 8, cx + 12, top + 14, 1, 2); sh.line(cx - 7, top + 27, cx - 11, top + 36, 1, 2); sh.line(cx + 7, top + 27, cx + 11, top + 35, 1, 2); },
      BN, 1, { from: [36, 4], K: 7, ph: 0.6, seed: 3 });
    shade(img, 24, 32, 26, 8, 1, (x, y) => y > 34 + ((x * 7) % 3));
    crust(img, 28, 33, 16, 5, 5, 0.45, LM); crust(img, 25, 37, 4, 3, 2, 0.6, LM);
    // the calf hide: long, broad shoulders, four shanks, a tail with its switch; brown with white patches, the hair lying down the back
    hide(img, W, Hh, (sh) => { const cx = 15, top = 3, len = 50; sh.poly(hidePoly(cx, top, len, [[0, 2.5], [0.05, 6], [0.15, 9.5], [0.3, 9.5], [0.5, 8.5], [0.72, 10], [0.86, 9.5], [0.96, 5], [1, 2.5]], { seed: 11 }), 1);
      sh.line(cx - 9, top + 9, cx - 14, top + 18, 1, 3); sh.line(cx - 14, top + 18, cx - 14, top + 23, 1, 2); sh.line(cx + 9, top + 9, cx + 13, top + 18, 1, 3); sh.line(cx + 13, top + 18, cx + 14, top + 23, 1, 2);
      sh.line(cx - 9, top + 40, cx - 13, top + 49, 1, 3); sh.line(cx - 13, top + 49, cx - 13, top + 54, 1, 2); sh.line(cx + 10, top + 40, cx + 14, top + 48, 1, 3); sh.line(cx + 14, top + 48, cx + 14, top + 53, 1, 2);
      sh.line(cx, top + 49, cx + 1, top + 54, 1, 2); },
      WD, 3, { from: [15, 4], K: 8, ph: 0.4, hair: true, seed: 6 });
    redye(img, 0, 0, 34, 60, (x, y) => blob(9, 30, 5, 8, 4)(x, y) || blob(21, 15, 4, 5, 9)(x, y) || blob(19, 44, 3.5, 4, 2)(x, y), GB, 0);
    // the dark line down the calf's back, and the switch of its tail
    for (let y = 8; y < 52; y++) { const x = 15 + Math.round(Math.sin(y / 9) * 0.6); if (img.get(x, y) !== 0) over(img, x, y, step(img.get(x, y), -1)); }
    for (let j = 0; j < 4; j++) { img.px(15 + (j > 1 ? 1 : 0), 55 + j, BK[2]); img.px(16 + (j > 1 ? 1 : 0), 55 + j, BK[3]); }
    // the tanned side: a straight backbone edge on the west, the belly edge on the east with two shanks and a flank hollow; russet bark tannage
    hide(img, W, Hh, (sh) => { const x0 = 53, top = 4, len = 48, pts = [[x0, top]];
      for (let k = 0; k <= 24; k++) { const v = k / 24, w = 4 + 10 * Math.min(1, v * 4) - (v > 0.45 && v < 0.72 ? 2.5 * Math.sin((v - 0.45) / 0.27 * Math.PI) : 0) - (v > 0.92 ? (v - 0.92) * 60 : 0); pts.push([x0 + w + (H(k, 4, 5) - 0.5) * 1.6, top + v * len]); }
      pts.push([x0 + 1, top + len + 1]); sh.poly(pts, 1); sh.line(x0 + 13, top + 10, x0 + 16, top + 19, 1, 3); sh.line(x0 + 16, top + 19, x0 + 16, top + 23, 1, 2); sh.line(x0 + 11, top + 41, x0 + 15, top + 50, 1, 3); },
      LS, 4, { from: [56, 4], K: 10, ph: 2.2, seed: 8 });
    // the backbone cut: a firm dark edge down the side's straight west edge; the tannery's brand burnt in at the shoulder
    for (let y = 6; y < 51; y++) over(img, 53, y, LS[2]);
    for (const [x, y] of [[58, 13], [59, 13], [60, 13], [59, 14], [58, 15], [60, 15], [59, 16]]) over(img, x, y, LS[2]);
    // the pegs through the neck holes: turned oak ends standing proud of the rail, each with its dark hole round it
    for (const px of [15, 36, 56]) { for (let i = -3; i <= 3; i++) for (let j = 0; j < 5; j++) if (Math.abs(i) + Math.abs(j - 2) < 4) img.px(px + i, 4 + j, EA[0]);
      block(img, px - 2, 4, 4, 4, WD, 3, { hi: 1 }); img.px(px + 1, 4, WD[5]); img.px(px, 4, WD[4]); img.px(px - 2, 7, WD[1]); }
    return [];
  }); };

// ------------------------------------------------------------ sw_dye_swatches
// the dyer's pattern board: two wet oak boards hung on a nail by a thong; cloth swatches pinned in four columns (madder, woad, weld, and woad
// over weld for green), the rows chalked I, II, III for one, two and three dips, each strength deeper; the wettest bleed down the board
const SW = { // [dark, mid, light] per dye, per dip count
  madder: [[HL[3], HL[4], HL[5]], [CP[1], CP[2], HL[4]], [CP[0], CP[1], CP[2]]],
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
    const R = { madder: CP, woad: GL, weld: GD, green: GR }[dye], rx = x0 + 9 + c * 7, ry = y0 + 5 + 20 + 9; for (let j = 0; j < 3 + c % 2 * 2; j++) over(img, rx, ry + j, idx(R, j < 2 ? 1 : 0)); });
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
  const lots = [[12, GL, 1, 20, 0.5], [19, GL, 1, 22, -0.5], [26, GL, 1, 19, 0.8], [34, PL, 3, 21, 0], [41, PL, 3, 18, -0.6], [50, RB, 2, 20, 0.6], [57, RB, 2, 17, -0.4]];
  lots.forEach(([x, R, b, len, sw], k) => { hank(img, x, 6, len, 6, R, b, { per: 5, seed: k + 2, sway: sw, tail: 3 + (k % 2) });
    drip(img, x - 1 + (k % 2), 6 + len + 3 + (k % 2), 2 + (k * 3) % 4, R, 0); });
  // the cradles: a plate nailed under the pole, the strap rising in front of the pole's end, its lip turned out
  for (const x of [6, 64]) { block(img, x - 1, 8, 4, 9, I, 1, { hi: 1 }); bolt(img, x, 9, I, 2); bolt(img, x, 14, I, 2);
    for (let y = 1; y < 8; y++) { img.px(x, y, I[2]); img.px(x + 1, y, I[3]); } img.px(x - 1, 1, I[3]); img.px(x + 2, 1, I[4]); img.px(x, 0, I[4]); img.px(x + 1, 0, I[5]); }
  return []; });

export const ITEMS = [
  lift(item('sw_hides_pegs', 'Hides on an oak peg rail, hung by holes cut in their necks: a calf hide with the hair on (a dark spine line, four shanks, a tail), a limed goat pelt scraped pale and crusted, a bark-tanned side split down the backbone', 'wall', hidesPegs), 34),
  lift(item('sw_dye_swatches', 'A dyer\'s pattern board of wet oak hung on a nail by a thong: cloth swatches pinned in four columns (madder, woad, weld, and green from woad over weld) at one, two and three dips, chalked I, II, III; the deepest still bleeding down the board', 'wall', dyeSwatches), 50),
  lift(item('sw_watch_lantern', 'The Lantern Watch\'s wall lantern: a gallows arm with a twisted section, swinging on a pintle rod off an iron wall plate, a scrolled brace; a box lantern with an oxblood pyramid hood, black posts, a horn pane and an oil font burning inside (flames, ~80 over the floor)', 'wall', watchLantern), 69),
  lift(item('sw_skein_pole', 'Twisted hanks of fresh-dyed wool over an ash drying pole in two forged wall cradles: a lot of deep woad, two hanks of a paler second dip, two of weld; still dripping', 'wall', skeinPole), 54),
];
