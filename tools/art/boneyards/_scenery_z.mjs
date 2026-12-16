// The Bone Yards scenery: FRONT-layer pieces (at 'floor', layer 'front', drawn over Straker: all well under 40 px; roster in _scenery_w.mjs).
// Low litter of the rows: a toppled grave board in a turf tussock, cut clods, a broken ash urn, a spade left in the turf cut, one half-buried skull
// (dull, the only one), fallen flint and lime from the wall, a run of grave rail snapped off its kerb. Kit: _scenery_kit2.mjs.
import { mk, front, over, Shape, render, block, bar, bolt, rustRun, rustSpot, ring, nail, path, rope, twine, pole, board, freestone, flint, letters,
  tuft, clod, shade, step, H, idx, cl, OL, FS, ST, DP, LM, CR, EA, GR, LF, WD, BK, I, CP, BZ, FL, LS, CL, HL, BN, DT, RU, FB, RG, RB, HR, RT } from './_scenery_kit2.mjs';

// a flat board laid along a line from (x0, y0) to (x1, y1), t px thick below the line: grain along it, the upper edge lit, the lower edge dark
function slab(img, x0, y0, x1, y1, t, R, b, seed = 1) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  for (let s = 0; s <= L; s += 0.35) for (let k = 0; k < t; k += 0.5) { const X = Math.round(x0 + ux * s + nx * k), Y = Math.round(y0 + uy * s + ny * k), kk = Math.floor(k);
    let tone = b + (kk === 0 ? 1 : kk === t - 1 ? -1 : 0); if (kk > 0 && kk < t - 1) { const g = H(Math.floor((s + H(kk, 2, seed) * 7) / 5), kk, seed); if (g > 0.78) tone -= 1; } img.px(X, Y, idx(R, tone)); } }

// ------------------------------------------------------------ sx_toppled_board
// a weathered oak bed-head board fallen from its post: the post snapped off short with a split, pale top; the board lying aslant from the stump down into
// a turf tussock, its moulded edge lit and its cut letters worn; grass grown up through and in front of it
const toppledBoard = () => mk(56, 22, (img) => {
  clod(img, 22, 20, 19, 4.5, 3, { R: DT, b: 1, turf: true });
  for (const [x, w, h, s] of [[5, 8, 7, 1], [16, 10, 9, 2], [28, 7, 6, 3]]) tuft(img, x, 18, w, h, s, { dead: 0.25 });
  // the post's stump, split at its top
  for (let y = 9; y <= 20; y++) for (let x = 44; x <= 47; x++) { const top = 9 + (x === 44 ? 2 : x === 45 ? 0 : x === 46 ? 1 : 3); if (y < top) continue; img.px(x, y, y === top ? RB[3] : x === 47 ? RB[3] : x === 44 ? RB[1] : RB[2]); }
  // the board
  slab(img, 10, 15, 44, 9, 5, RB, 2, 4);
  for (let s = 6; s < 30; s += 4) { const X = Math.round(10 + (34 * s) / 34.5), Y = Math.round(15 - (6 * s) / 34.5) + 2; if (H(s, 1, 6) > 0.3) { over(img, X, Y, RB[0]); over(img, X + 1, Y, RB[0]); } }
  // grass in front of the board's foot and round the stump
  tuft(img, 7, 20, 9, 8, 5, { dead: 0.2 }); tuft(img, 40, 20, 12, 7, 6, { dead: 0.3 }); tuft(img, 23, 20, 6, 5, 7);
  return []; });

// ------------------------------------------------------------ sx_clods
// clods thrown from a dig: a big one with a clean spade-cut face, one turf-topped with roots out of its cut side, small ones, a white flint nodule
const clods = () => mk(46, 14, (img) => {
  clod(img, 11, 12, 8, 5, 11, { R: DT, b: 2 });
  for (let y = 8; y <= 12; y++) { img.px(18, y, DT[4]); img.px(17, y, DT[3]); }
  flint(img, 21, 10.5, 2.6, 2.2, 5, { whole: true });
  clod(img, 28, 12, 5.5, 4.5, 12, { R: DT, b: 2, turf: true });
  twine(img, [[32, 9], [34, 10.5], [33.5, 12.5]], RB, 2); twine(img, [[31.5, 11], [33, 13]], RB, 1);
  clod(img, 38, 12, 3.6, 2.6, 13, { R: DT, b: 2 }); clod(img, 43, 12, 2, 1.6, 14, { R: DT, b: 1 }); clod(img, 3, 12, 2, 1.6, 15, { R: DT, b: 1 });
  return []; });

// ------------------------------------------------------------ sx_broken_urn
// a salt-glazed ash urn lying on its side, rounded under the moon; a shard broken out of its shoulder showing the dark inside and the fired edge; its
// lid rolled off; bone-pale ash spilled from its mouth with charcoal and a few calcined flecks; two shards; a tuft of grass
const brokenUrn = () => mk(40, 18, (img) => { const cy = 10.5;
  // the ash drift from the mouth
  for (let x = 1; x <= 12; x++) { const h = Math.round(3.2 * Math.exp(-(((x - 7) / 4) ** 2)) + (x > 9 ? 0.6 : 0)); for (let j = 0; j <= h; j++) { const y = 16 - j; img.px(x, y, j === h ? (x > 6 ? FB[4] : FB[3]) : j === h - 1 ? FB[3] : FB[2]); } }
  for (const [x, y] of [[4, 15], [9, 15]]) { img.px(x, y, BK[1]); img.px(x + 1, y, BK[2]); } img.px(6, 14, BN[2]); img.px(7, 14, BN[1]);
  // the urn, its axis level: mouth to the west, foot to the east
  const prof = (x) => (x < 6 ? 0 : x < 8 ? 3 : x < 10 ? 4.2 : x < 21 ? 5.6 - Math.abs(x - 15) * 0.05 : x < 25 ? 5.6 - (x - 20) * 0.5 : x < 27 ? 3.4 : 0);
  for (let x = 6; x < 27; x++) { const hh = prof(x); for (let y = Math.round(cy - hh); y <= Math.round(cy + hh); y++) { const v = (y + 0.5 - (cy - hh)) / (2 * hh + 1); img.px(x, y, idx(DT, 3 + (v < 0.12 ? 1 : v < 0.38 ? 1 : v < 0.62 ? 0 : v < 0.86 ? -1 : -1) + (x === 26 ? 1 : 0) + (v < 0.12 && x > 13 ? 1 : 0))); } }
  for (let y = Math.round(cy - 3); y <= Math.round(cy + 3); y++) img.px(6, y, y < cy ? DT[1] : DT[0]);          // the dark mouth
  for (let x = 8; x < 10; x++) { img.px(x, Math.round(cy - 4.2), DT[4]); }
  // the break in its shoulder
  for (const [x, y] of [[13, 5], [14, 5], [15, 5], [16, 5], [17, 5], [14, 6], [15, 6], [16, 6], [17, 6], [18, 6], [15, 7], [16, 7], [17, 7]]) img.px(x, y, y === 7 ? BK[1] : DP[0]);
  for (const [x, y] of [[12, 6], [13, 7], [14, 8], [18, 8], [19, 7]]) img.px(x, y, HL[5]);
  // the shards and the lid
  img.poly([[28, 16], [31, 13.5], [33, 16]], DT[3]); img.px(30, 14, DT[4]); img.poly([[1, 17], [2.5, 15], [5, 17]], DT[2]);
  for (let x = 33; x <= 38; x++) { img.px(x, 14, x > 35 ? DT[4] : DT[3]); img.px(x, 15, DT[2]); img.px(x, 16, DT[1]); } img.px(35, 13, DT[3]); img.px(36, 13, DT[4]);
  tuft(img, 23, 17, 6, 6, 8, { dead: 0.4 });
  return []; });

// ------------------------------------------------------------ sx_spade_cut
// the cut edge of a grave: a turf bank with its clay face showing strata and a stone, the cut floor below; a grave spade driven slantwise into the cut,
// its tread and socket showing, the ash shaft leaning back over the bank to a T-grip; a lifted turf rolled up beside it, its spiral of grass and clay
const spadeCut = () => mk(44, 40, (img) => {
  // the bank and its face
  for (let x = 1; x <= 22; x++) { const top = 30 + (x < 4 ? 1 : 0); for (let y = top; y <= 38; y++) { let c = y === top ? GR[3] : y === top + 1 ? GR[2] : y < top + 4 ? DT[1] : y < top + 6 ? DT[2] : DT[1]; if (x === 22 && y > top + 1) c = DT[3]; img.px(x, y, c); } }
  for (const [x, y] of [[8, 34], [9, 34], [15, 36], [16, 36]]) img.px(x, y, y === 34 ? ST[3] : ST[2]);
  for (const [x, w, h, s] of [[1, 7, 6, 1], [9, 9, 7, 2], [18, 5, 5, 3]]) tuft(img, x, 29, w, h, s, { dead: 0.2 });
  // the cut floor
  for (let x = 23; x <= 43; x++) for (let y = 36; y <= 38; y++) img.px(x, y, y === 36 ? (x % 5 === 0 ? DT[2] : DT[3]) : DT[1]);
  // the spade: shaft, socket, the top of the blade with its treads
  pole(img, 25, 30, 15, 6, 3, WD, 2, { grain: true, seed: 4 });
  for (let k = -3; k <= 3; k++) { const X = Math.round(15 + k * 0.92 - 0.4), Y = Math.round(5 + k * 0.38); img.px(X, Y, k > 0 ? WD[4] : WD[3]); img.px(X, Y + 1, WD[1]); }
  img.poly([[23, 29], [27.5, 28], [28.5, 32], [24, 33]], I[2]); for (const [x, y] of [[23, 30], [24, 30], [25, 29], [26, 29], [27, 28]]) img.px(x, y, I[4]);
  img.poly([[21, 33], [29.5, 31], [30.5, 36], [22, 36.5]], I[2]); for (let x = 21; x <= 29; x++) img.px(x, Math.round(33 - (x - 21) * 0.24), I[4]);
  for (const [x, y] of [[23, 35], [24, 35], [27, 34], [28, 35]]) img.px(x, y, DT[3]);
  // the turf roll, end on: a spiral of grass skin outside and clay and roots within
  const cx = 36, cy = 30.5, r = 5.6;
  for (let y = 24; y <= 36; y++) for (let x = 30; x <= 42; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue; const a = Math.atan2(dy, dx), arm = ((d - (a + Math.PI) / (2 * Math.PI) * 2.2) % 2.2 + 2.2) % 2.2, lit = dx * 0.6 - dy * 0.8;
    let c = arm < 0.8 ? (d > r - 1.2 ? (lit > 0 ? GR[3] : GR[2]) : GR[1]) : arm < 1.5 ? DT[2] : DT[1]; if (d > r - 1 && lit < -1) c = GR[1]; img.px(x, y, c); }
  return []; });

// ------------------------------------------------------------ sx_half_skull
// one old skull sunk to the eye in grave clay, seen side-on facing east: the crown dull and stained, a suture crack, the brow and the dark orbit, a root
// gone in through the eye, a cushion of moss on the back of the crown
const halfSkull = () => mk(24, 12, (img) => {
  clod(img, 12, 11, 11, 3, 7, { R: DT, b: 1 });
  for (let y = 2; y <= 8; y++) for (let x = 5; x <= 17; x++) { const dx = (x + 0.5 - 11) / 6.2, dy = (y + 0.5 - 8.6) / 6.4; if (dx * dx + dy * dy > 1) continue; const lit = dx * 0.6 - dy * 0.8; img.px(x, y, lit > 0.55 ? BN[2] : lit > 0.05 ? BN[1] : BN[0]); }
  // the brow, orbit and the bridge of the nose at the clay line
  for (const [x, y, c] of [[15, 6, BN[1]], [16, 6, BN[1]], [17, 7, BN[0]], [14, 7, DP[0]], [15, 7, DP[0]], [16, 7, DP[1]], [14, 8, DP[0]], [15, 8, DP[1]], [17, 8, BN[0]], [18, 8, BN[0]]]) img.px(x, y, c);
  // a suture, clay in it, the moss
  for (const [x, y] of [[9, 3], [10, 4], [10, 5], [11, 5]]) over(img, x, y, BN[0]); for (const [x, y] of [[12, 6], [13, 6], [7, 7], [8, 7]]) over(img, x, y, DT[2]);
  for (const [x, y, c] of [[6, 4, GR[2]], [7, 3, GR[2]], [6, 5, GR[1]], [5, 6, GR[1]], [7, 4, GR[1]]]) img.px(x, y, c);
  twine(img, [[21, 4], [19, 5.5], [17.5, 7], [16, 7.5]], RB, 1);
  return []; });

// ------------------------------------------------------------ sx_flint_rubble
// fallen out of the wall: knapped flints with black glassy faces and white rinds, a whole nodule, crumbled lumps of lime mortar, galleting chips, a broken
// freestone quoin with its fresh break pale
const flintRubble = () => mk(46, 14, (img) => {
  clod(img, 15, 13, 7, 3.2, 21, { R: BN, b: 0 }); clod(img, 29, 13, 4, 2.4, 22, { R: BN, b: 0 });
  flint(img, 9, 9, 4.2, 3.4, 1); flint(img, 22, 10, 3.6, 2.8, 2, { face: 0.6 }); flint(img, 30.5, 10.5, 2.8, 2.2, 3, { whole: true }); flint(img, 15, 11, 2.4, 1.8, 4);
  // the broken quoin
  img.poly([[34, 13.5], [34, 8], [37, 5], [44, 5], [44, 13.5]], (x, y) => (y === 5 ? FS[3] : x >= 43 ? FS[3] : y >= 13 ? FS[1] : (x - 34) + (y - 5) < 4.5 ? FS[3] : FS[2]));
  for (const [x, y] of [[35, 8], [36, 7], [37, 6]]) img.px(x, y, FS[4]);
  // galleting chips on the ground
  for (const [x, y] of [[3, 12], [26, 12], [32, 12]]) { img.px(x, y, DP[1]); img.px(x + 1, y, ST[3]); img.px(x, y + 1, DP[0]); img.px(x + 1, y + 1, DP[1]); }
  return []; });

// ------------------------------------------------------------ sx_rail_fallen
// a freestone kerb with lead-run sockets, one rail stump snapped in it; the run of cast-iron grave rail broken from it and fallen aslant to the grass:
// top and bottom bars, uprights with ball finials, rust in runs; grass grown up through its far end
const railFallen = () => mk(58, 16, (img) => {
  // the rail, in its own tilt: the bottom bar from the kerb's top to the ground, the top bar parallel above it
  const b0 = [11, 10.5], b1 = [55, 14.5], L = Math.hypot(b1[0] - b0[0], b1[1] - b0[1]), ux = (b1[0] - b0[0]) / L, uy = (b1[1] - b0[1]) / L, nx = uy, ny = -ux, up = 8;
  for (let s = 2; s < L; s += 5) { const x0 = b0[0] + ux * s, y0 = b0[1] + uy * s; pole(img, x0, y0, x0 + nx * (up + 1), y0 + ny * (up + 1), 2, I, 2);
    const fx = Math.round(x0 + nx * (up + 2.2)), fy = Math.round(y0 + ny * (up + 2.2)); img.px(fx, fy, I[3]); img.px(fx + 1, fy, I[4]); img.px(fx, fy + 1, I[2]); img.px(fx + 1, fy + 1, I[3]); }
  pole(img, b0[0], b0[1], b1[0], b1[1], 2, I, 2); pole(img, b0[0] + nx * up, b0[1] + ny * up, b1[0] + nx * up, b1[1] + ny * up, 2, I, 3);
  for (const s of [8, 21, 33]) rustRun(img, Math.round(b0[0] + ux * s), Math.round(b0[1] + uy * s), 3, 2); for (const s of [14, 27]) rustSpot(img, Math.round(b0[0] + ux * s + nx * up), Math.round(b0[1] + uy * s + ny * up) - 1);
  // the kerb and its stump
  freestone(img, 1, 9, 11, 6, { R: FS, b: 2, seed: 9 }); for (const x of [3, 8]) { img.px(x, 9, ST[4]); img.px(x + 1, 9, ST[3]); }
  for (let y = 5; y <= 8; y++) { img.px(3, y, I[2]); img.px(4, y, I[3]); } img.px(4, 4, I[3]); img.px(5, 4, I[2]);
  // grass up through its far end and along its foot
  tuft(img, 40, 15, 9, 7, 3, { dead: 0.3 }); tuft(img, 50, 15, 7, 6, 4, { dead: 0.2 }); tuft(img, 20, 15, 6, 4, 5);
  return []; });

export const ITEMS = [
  front('sx_toppled_board', 'A toppled grave board: a weathered oak bed-head board fallen aslant from its snapped, split post into a turf tussock, its letters worn, grass grown through', toppledBoard),
  front('sx_clods', 'Grave clods: clods of clay thrown from a dig, one with a clean spade-cut face, one turf-topped with roots out of its side, a white flint nodule', clods),
  front('sx_broken_urn', 'A broken ash urn: a salt-glazed urn on its side with a shard out of its shoulder, its lid rolled off, bone-pale ash spilled from its mouth with charcoal, shards, a tuft', brokenUrn),
  front('sx_spade_cut', 'A spade left in the turf cut: a grave spade driven slantwise into the clay at the foot of a cut turf bank, its ash shaft leaning back to a T-grip, a lifted turf rolled up beside it', spadeCut),
  front('sx_half_skull', 'One old skull sunk to the eye in grave clay, dull and stained, a root gone in through the orbit, moss on the crown (the only skull in the set)', halfSkull),
  front('sx_flint_rubble', 'Fallen flint and lime: knapped flints with black glassy faces and white rinds, a whole nodule, crumbled lime mortar, galleting chips and a broken freestone quoin', flintRubble),
  front('sx_rail_fallen', 'A fallen grave rail: a run of cast-iron rail with ball finials snapped from its freestone kerb and fallen aslant into the grass, rusting', railFallen),
];
