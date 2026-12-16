// The Castle Approach scenery: WALL pieces 7 to 11 (the roster is in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
import { mk, item, lift, basalt, over, shift, Shape, render, block, bar, bolt, spikeHead, rustRun, rustSpot, ring, chainPath, path, rope, twine, fray, whip, pole, strand,
  rime, shade, lichen, horns, thorn, leaf, H, idx, cl, lerp, cylTone, OL, ST, DP, LS, LH, CP, BL, I, BK, LF, WD, CL, MB, CR, BZ, EA, GR, BN, RG, RB, RU, DT, CY } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_drag_shoe
// a carter's drag shoe (a skid pan, 70 cm: the wheel is chained into it and slides down the switchback instead of turning): a forged iron slipper
// with riveted cheeks, a heel stop and a toe turned up into an eye; laid on two iron pins in the rock, its heavy chain hanging in a loop from the toe
// eye down under it and back up to a staple, where its end hook is hung. The sole is worn bright by the road.
const dragShoe = () => mk(44, 46, (img) => {
  // the staple (its crown standing off the rock, the legs driven in) and the pins
  block(img, 3, 3, 8, 2, I, 2, { hi: 1 }); img.px(3, 5, OL); img.px(10, 5, OL);
  // the chain: from the toe eye down round under the shoe and up to the staple; its hook over the staple's crown
  chainPath(img, [[39, 8], [39.5, 17], [36, 26], [27, 33], [16, 34], [8, 29], [5.5, 20], [6, 12], [7, 8]], { s: 5, b: 2 });
  for (const [x, y, c] of [[7, 7, I[3]], [7, 6, I[3]], [7, 5, I[4]], [6, 2, I[4]], [7, 2, I[4]], [8, 3, I[3]], [5, 2, I[3]], [5, 3, I[2]]]) img.px(x, y, c);
  for (const px of [13, 30]) { spikeHead(img, px, 15, I, 2); }
  // the shoe, side-on: a sole that sweeps up at the toe like a sledge runner into a forged eye, a riveted cheek tallest at the heel, the heel stop
  const sh = new Shape(44, 46);
  sh.poly([[10, 13], [31, 13], [34, 12], [36.5, 9.5], [38, 6], [40, 6.5], [39, 10.5], [36, 14.5], [32, 16], [10, 16]], 1);       // the sole and its toe sweep
  sh.poly([[11, 6], [16, 7], [31, 10], [33, 13], [11, 13]], 2);                                                                // the cheek, falling toward the toe
  sh.poly([[8.5, 3.5], [12, 3.5], [12, 16], [8.5, 16]], 3);                                                                     // the heel stop
  sh.ring(39, 5, 1.2, 2.9, 4);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box', hi: 2, rt: 1, lo: 1 }, 2: { R: I, b: 2, mode: 'box', hi: 2, rt: 1, lf: 1, lo: 1 }, 3: { R: I, b: 2, mode: 'box', hi: 2, rt: 1 }, 4: { R: I, b: 3, mode: 'box', hi: 1, rt: 1 } });
  for (let x = 11; x <= 34; x++) img.px(x, 15, x % 7 === 3 ? I[3] : I[4]);      // the sole's tread, worn bright
  for (let x = 12; x <= 31; x++) img.px(x, 13, I[1]);                          // the shadow of the cheek's lip on the sole
  for (const [x, y] of [[14, 8], [20, 9], [26, 10]]) bolt(img, x, y, I, 3);
  // scores on the cheek where wheels ground in it; rust where the wet sits
  for (let k = 0; k < 4; k++) { img.px(16 + k, 11 - (k >> 1), I[3]); img.px(23 + k, 11 + (k >> 2), I[3]); }
  rustRun(img, 15, 11, 4, 1); rustSpot(img, 28, 13); rustRun(img, 10, 9, 5, 1);
  rime(img, 9, 39, { seed: 3, dens: 0.6, only: (x, y) => y < 10 });
  return []; });

// ------------------------------------------------------------ sw_road_marker
// an arch-headed tablet of dressed grey stone set into the basalt by the road: the horns cut at its head, VII (turns left to the Gate) and an upward
// chevron cut deep and once painted red, the paint flaking; a crack across its foot with lichen in it, frost along the arch
const glyphs = { V: ['X.....X', 'X.....X', '.X...X.', '.X...X.', '.X...X.', '..X.X..', '..X.X..', '...X...'], I: ['XX', 'XX', 'XX', 'XX', 'XX', 'XX', 'XX', 'XX'],
  A: ['...X...', '..XXX..', '.XX.XX.', 'XX...XX'] };
const roadMarker = () => mk(32, 42, (img) => {
  const x0 = 3, x1 = 28, y0 = 3, y1 = 39, cx = 15.5, r = 12.5, sh = new Shape(32, 42);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const top = y0 + r; if (y < top && Math.hypot(x + 0.5 - (cx + 0.5), y + 0.5 - top) > r + 0.5) continue; sh.set(x, y, 1); }
  render(img, sh, { 1: { R: CY, b: 4, mode: 'box', hi: 1, rt: 1, lf: 1, lo: 1, tone: (x, y) => (H(x >> 2, y >> 1, 5) > 0.8 ? -1 : 0) } });
  // a sunk border round the face (a 1 px groove, a lit lip inside it at the foot and west)
  for (let y = y0 + 2; y <= y1 - 2; y++) for (let x = x0 + 2; x <= x1 - 2; x++) { if (!sh.get(x, y)) continue; const rim = !sh.get(x, y - 3) || !sh.get(x + 3, y) || !sh.get(x - 3, y) || !sh.get(x, y + 3);
    const inner = !sh.get(x, y - 2) || !sh.get(x + 2, y) || !sh.get(x - 2, y) || !sh.get(x, y + 2); if (inner && rim) img.px(x, y, CY[2]); }
  // cut letters: each stroke 2 px, the groove's upper-east wall in shadow, its floor painted red (flaking to the stone), a lit lip below-west
  const cut = new Set(); const put = (x, y) => cut.add(y * 64 + x);
  horns(16, 8, 's', put);
  let gx = 7; for (const ch of 'VII') { const g = glyphs[ch]; g.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'X') { put(gx + i, 19 + j); if (ch === 'V') put(gx + i + 1, 19 + j); } }); gx += (ch === 'V' ? 8 : 2) + 2; }
  glyphs.A.forEach((row, j) => { for (let i = 0; i < 7; i++) if (row[i] === 'X') put(12 + i, 30 + j); });
  for (const k of cut) { const x = k % 64, y = Math.floor(k / 64), shadow = !cut.has((y - 1) * 64 + x) || !cut.has(y * 64 + x + 1), flaked = H(x >> 1, y >> 1, 12) > 0.7;
    img.px(x, y, shadow ? CY[1] : flaked ? CY[2] : CP[1]); if (!cut.has((y + 1) * 64 + x) && sh.get(x, y + 1)) img.px(x, y + 1, CY[5]); }
  for (const k of cut) { const x = k % 64, y = Math.floor(k / 64); if (!cut.has(y * 64 + x - 1) && !cut.has((y + 1) * 64 + x - 1) && !cut.has((y - 1) * 64 + x - 1)) { if (img.get(x - 1, y) !== CY[5]) img.px(x - 1, y, CY[5]); } }
  for (const k of cut) { const x = k % 64, y = Math.floor(k / 64); if (!(H(x >> 1, y >> 1, 12) > 0.7) && cut.has((y - 1) * 64 + x) && cut.has(y * 64 + x + 1)) img.px(x, y, CP[2]); }
  // the crack across the foot, lichen in it; weather streaks under the arch
  for (const [x, y] of [[4, 33], [5, 33], [6, 34], [7, 34], [8, 35], [9, 35], [10, 36], [11, 36], [12, 37], [13, 38], [14, 39]]) { img.px(x, y, CY[0]); if (sh.get(x, y - 1)) img.px(x, y - 1, CY[2]); }
  lichen(img, 9, 30, 6, 4); lichen(img, 24, 12, 10, 7); lichen(img, 5, 16, 8, 2);
  rime(img, 3, 28, { seed: 9, dens: 0.75, deep: true, only: (x, y) => y < 14 });
  return []; });

// ------------------------------------------------------------ sw_thorn_curtain
// a black thorn rooted in a crack of the rock: its stems thrown out and bent flat to the left by the wind, a few dark leaves clinging; under the
// crack its roots have found the cracks in the face and cling along them, forking and tapering, breaking into hair roots where the cracks run on
const CURTAIN_ROOTS = [   // [points, w0]: main roots follow the cracks down the face; side roots branch off sideways and hug the rock
  [[[31, 19], [27, 21], [21, 23], [16, 27], [13, 33], [12, 40], [9, 46], [8, 52]], 2.8], [[[37, 20], [36, 26], [38, 31], [37, 37], [34, 43], [35, 49], [33, 55]], 2.6],
  [[[44, 20], [48, 22], [51, 27], [50, 33], [53, 38], [56, 44]], 2.2], [[[46, 19], [52, 19.5], [57, 21], [61, 20.5]], 1.5],
  [[[16, 27], [20, 30], [21, 35], [24, 38]], 1.5], [[[12, 40], [16, 43], [17, 48]], 1.2], [[[21, 23], [17, 22], [13, 23], [9, 26]], 1.3],
  [[[38, 31], [42, 34], [44, 39], [43, 45]], 1.5], [[[34, 43], [29, 47], [27, 52], [24, 55]], 1.5], [[[50, 33], [46, 37], [45, 42]], 1.2]];
const CURTAIN_CRACKS = [[[8, 52], [7, 57], [8, 61], [7, 65]], [[33, 55], [32, 60], [33, 66]], [[56, 44], [58, 50], [57, 55]], [[61, 20.5], [64, 21]], [[24, 38], [26, 42]],
  [[43, 45], [44, 50]], [[24, 55], [21, 58]], [[9, 26], [5, 28]]];
const thornCurtain = () => mk(66, 68, (img) => {
  // the crack the thorn grows in: a dark ragged split, wider where the stems come out
  for (let x = 24; x <= 50; x++) { const y = 18 + Math.round(Math.sin(x / 4.2) * 1.1 + (x > 38 ? 1 : 0)), wide = x > 31 && x < 45; img.px(x, y, DP[0]); if (wide) img.px(x, y - 1, DP[0]); if (H(x >> 1, 2, 5) > 0.4) img.px(x, y + 1, DP[1]); }
  // the roots, flat to the rock: brown-black, lit on the east, tapering to a hair root that bends off at each tip
  CURTAIN_ROOTS.forEach(([pts, w0], i) => { const P = strand(img, pts, w0, 1, DT, w0 > 2.2 ? 2 : 1, { lit: 1, pw: 0.8, tone: (s, L) => (s > L * 0.72 ? -1 : 0) }), e = P[P.length - 1];
    { const d = i % 2 ? 1 : -1, dx = e[3] - d * e[4] * 0.45, dy = e[4] + d * e[3] * 0.45, n = Math.hypot(dx, dy) || 1; for (let k = 1; k <= 2 + (i % 3 === 0 ? 1 : 0); k++) img.px(Math.round(e[0] + (dx / n) * k), Math.round(e[1] + (dy / n) * k), DT[1]); } });
  // a chip of basalt broken out of the crack's lip, caught in the roots
  basalt(img, 33, 20, 4, 3);
  // the stems: thrown out of the crack and combed to the left by the wind, black, thorned
  const stems = [[[40, 18], [32, 13], [21, 9], [10, 7], [3, 8]], [[36, 18], [30, 15], [22, 14.5], [14, 16], [7, 18.5]], [[42, 17], [38, 10], [30, 5], [20, 2.5], [12, 2.5]], [[45, 18], [44, 12], [40, 7], [33, 4]], [[38, 18], [33, 17], [27, 19.5], [21, 23]]];
  stems.forEach((pts, i) => { const P = thorn(img, pts, i < 3 ? 3 : 2.2, { seed: i + 3, every: 5 }); const m = P[Math.floor(P.length * 0.5)];
    thorn(img, [[m[0], m[1]], [m[0] - 4, m[1] - 3 + (i % 2) * 4], [m[0] - 9, m[1] - 4 + (i % 2) * 6]], 1.6, { seed: i + 9, every: 4 }); });
  for (const [x, y, d, b] of [[18, 5, -1, 1], [26, 9, -1, 0], [12, 14, -1, 1], [31, 3, 1, 0], [24, 13, -1, 0], [8, 6, -1, 0], [36, 9, 1, 1], [16, 19, -1, 0]]) leaf(img, x, y, d, !!b);
  return []; }, (img) => {
  // the cracks the roots follow, running on past their tips: 1 px, broken, narrowing out
  CURTAIN_CRACKS.forEach((pts, i) => { const P = path(pts, 0.3), L = P[P.length - 1][2]; for (const [x, y, s] of P) { const X = Math.round(x), Y = Math.round(y); if (img.a(X, Y) || (s > L * 0.6 && H(X, Y, i) > 0.6)) continue; img.px(X, Y, s > L * 0.7 ? DP[1] : DP[0]); } }); });

// ------------------------------------------------------------ sw_crossbow_pegs
// a crossbow laid flat against the rock on two oak pegs, so it is seen from above as it hangs: the tiller with its bolt groove and bone nut, the
// steel prod bound on with a cord bridle and strung, the stirrup at the fore end; the goat's-foot lever that spans it hung from a third peg; a
// leather bag of bolts on its strap from the first
const crossbowPegs = () => mk(70, 42, (img) => {
  // the pegs: turned oak ends standing out of the rock (seen end-on), the tiller lies across their tops
  const peg = (x, y) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { if ((i === 0 || i === 3) && (j === 0 || j === 3)) continue; img.px(x + i, y + j, WD[cl(3 + (i > 1 && j < 2 ? 1 : 0) - (j === 3 || i === 0 ? 1 : 0), 0, 5)]); } img.px(x + 1, y + 1, WD[2]); };
  // the bag of bolts, hung from the west peg by its strap: leather, a drawn neck, four fletched ends out of it
  strand(img, [[15, 23], [12, 27], [10, 30]], 1.6, 1.6, WD, 1); strand(img, [[17, 23], [18.5, 27], [19, 30]], 1.6, 1.6, WD, 2);
  for (let y = 30; y <= 40; y++) { const hw = y < 32 ? 4 : y > 38 ? 4.5 - (y - 38) : 5.5; for (let x = Math.round(14.5 - hw); x <= Math.round(14.5 + hw); x++) { const u = (x - (14.5 - hw)) / (2 * hw); img.px(x, y, RG[cl(1 + (u > 0.66 ? 1 : 0) + (u > 0.85 && y < 37 ? 1 : 0) - (u < 0.2 ? 1 : 0) - (y > 38 ? 1 : 0), 0, 4)]); } }
  for (let x = 10; x <= 19; x++) img.px(x, 31, RG[x % 2 ? 2 : 0]);
  for (const [x, l] of [[11, 4], [13, 6], [16, 5], [18, 3]]) { for (let j = 1; j <= l; j++) img.px(x, 30 - j, WD[3]); img.px(x - 1, 29 - l, BN[2]); img.px(x, 29 - l, BN[3]); img.px(x - 1, 30 - l, BN[1]); img.px(x + 1, 30 - l, BN[2]); }
  // the tiller (walnut-dark oak): a broad butt narrowing to the fore end, grain along it, the groove down its top, the nut, an iron band at the fore end
  const sh = new Shape(70, 42); sh.poly([[3, 17], [10, 16.5], [24, 18], [46, 18.5], [46, 23.5], [24, 23], [10, 24.5], [3, 25]], 1); render(img, sh, { 1: { R: WD, b: 2, mode: 'box', hi: 2, rt: 1, lf: 1, lo: 1, tone: (x, y) => (H(Math.floor((x + y * 7) / 6), y, 3) > 0.82 ? -1 : 0) } });
  for (let x = 24; x <= 44; x++) img.px(x, 20, WD[1]); for (let x = 24; x <= 44; x++) img.px(x, 21, WD[3]);
  for (const [x, y, c] of [[27, 19, BN[3]], [28, 19, BN[3]], [26, 20, BN[2]], [27, 20, BN[2]], [28, 20, BN[1]], [27, 21, BN[1]], [26, 21, BN[1]]]) img.px(x, y, c);
  peg(13, 23); peg(39, 23);
  // the prod: a steel bow bound across the fore end, its tips drawn back toward the string; the bridle of cord lashing it on
  const prod = []; for (let k = 0; k <= 12; k++) { const v = k / 12 * 2 - 1; prod.push([50 - 5.5 * v * v, 21 + v * 17]); } strand(img, prod, 3, 3, I, 2, { lit: 1 });
  for (const [x, y] of [[44.5, 4], [44.5, 38]]) { img.px(Math.round(x), Math.round(y), I[4]); img.px(Math.round(x) + 1, Math.round(y), I[3]); }
  twine(img, [[45, 4.5], [46, 21], [45, 37.5]], BN, 1);
  for (let k = 0; k < 4; k++) { img.px(45 + (k % 2), 18 + k, RB[3]); img.px(47 + (k % 2), 18 + k, RB[2]); img.px(45 + (k % 2), 21 + k, RB[2]); }
  block(img, 43, 17, 2, 7, I, 2, { hi: 1 });
  // the stirrup, a D of iron at the fore end
  for (const [x, y] of [[52, 18], [53, 17], [54, 17], [55, 17], [56, 18], [57, 19], [57, 20], [57, 21], [57, 22], [56, 23], [55, 24], [54, 24], [53, 24], [52, 23]]) img.px(x, y, I[y < 20 || x > 55 ? 4 : 2]);
  img.px(51, 20, I[3]); img.px(51, 21, I[2]);
  // the goat's-foot lever on its own peg: two cheeks forked at the head (the pivot), a long handle, two claws at the foot
  peg(60, 4); strand(img, [[61, 7], [61.5, 18], [62, 33]], 2, 2, I, 2); strand(img, [[63.5, 7], [63.5, 12], [62.5, 18]], 2, 1.4, I, 2);
  for (const [x, y, c] of [[60, 33, I[3]], [59, 34, I[2]], [59, 35, I[2]], [60, 36, I[3]], [63, 33, I[4]], [64, 34, I[3]], [64, 35, I[3]], [63, 36, I[2]]]) img.px(x, y, c);
  rustSpot(img, 61, 24); rustRun(img, 44, 19, 3, 1);
  return []; });

// ------------------------------------------------------------ sw_toll_box
// the toll box of the switchback: a lintel stone carved with the horns, an iron rain-drip under it, an oak box bound in iron let into a dressed
// recess in the rock; a slot through a plate worn bright by coins and thumbs, a hasp over a staple and a heavy padlock
const tollBox = () => mk(34, 46, (img) => {
  const sh = new Shape(34, 46); sh.poly([[2, 3], [31, 1], [32, 13], [3, 14]], 1); sh.rect(3, 14, 5, 29, 2); sh.rect(26, 14, 6, 29, 2); sh.poly([[2, 42], [32, 41], [32, 45], [2, 45]], 2);
  render(img, sh, { 1: { R: CY, b: 4, mode: 'box', hi: 1, rt: 1, lf: 1, lo: 1, tone: (x, y) => (H(x >> 2, y >> 1, 3) > 0.82 ? -1 : 0) }, 2: { R: CY, b: 3, mode: 'box', hi: 1, rt: 1, lf: 1, lo: 1, tone: (x, y) => (H(x >> 1, y >> 2, 9) > 0.8 ? -1 : 0) } });
  // the horns carved in relief on the lintel: raised, lit on top and east, a shadow under and west
  const R = new Set(); horns(17, 4, 's', (x, y) => R.add(y * 64 + x));
  for (const k of R) { const x = k % 64, y = Math.floor(k / 64), top = !R.has((y - 1) * 64 + x), east = !R.has(y * 64 + x + 1); img.px(x, y, top || east ? CY[6] : CY[5]); if (!R.has((y + 1) * 64 + x)) img.px(x, y + 1, CY[2]); if (!R.has(y * 64 + x - 1)) img.px(x - 1, y, CY[3]); }
  // the recess (deep shade) and the box in it
  for (let y = 14; y <= 41; y++) for (let x = 8; x <= 25; x++) img.px(x, y, y < 16 || x < 10 ? DP[0] : DP[1]);
  for (let y = 18; y <= 40; y++) for (let x = 10; x <= 25; x++) { const board = Math.floor((y - 18) / 5), ly = (y - 18) % 5; img.px(x, y, WD[ly === 4 ? 1 : ly === 0 ? 3 : (H(Math.floor((x + board * 5) / 5), board, 4) > 0.75 ? 1 : 2)]); }
  for (const bx of [11, 23]) for (let y = 18; y <= 40; y++) { img.px(bx, y, I[2]); img.px(bx + 1, y, I[3]); }
  for (let x = 10; x <= 25; x++) { img.px(x, 18, I[4]); img.px(x, 19, I[2]); img.px(x, 39, I[3]); img.px(x, 40, I[1]); }
  for (const [x, y] of [[11, 22], [23, 22], [11, 34], [23, 34]]) bolt(img, x, y, I, 3);
  // the slot through its plate: the plate's lip rubbed bright
  block(img, 14, 21, 8, 5, I, 2, { hi: 2 }); for (let x = 15; x <= 20; x++) { img.px(x, 23, OL); img.px(x, 22, I[5]); } img.px(15, 24, I[3]); img.px(20, 24, I[4]);
  // the hasp down over its staple, the padlock
  bar(img, 17, 26, 2, 5, 3); ring(img, 18, 31.5, 1.1, 2.4, I, 3);
  for (let y = 33; y <= 38; y++) for (let x = 15; x <= 21; x++) { if ((x === 15 || x === 21) && (y === 33 || y === 38)) continue; img.px(x, y, I[cl((x > 18 ? 3 : 2) + (y === 33 ? 1 : 0) - (y === 38 ? 1 : 0), 0, 5)]); }
  img.px(18, 35, OL); img.px(18, 36, I[1]);
  // the rain-drip: an iron plate under the lintel throwing the wet clear
  for (let x = 7; x <= 27; x++) { img.px(x, 14, I[x > 20 ? 4 : 3]); img.px(x, 15, I[1]); }
  rustRun(img, 8, 16, 6, 1); rustRun(img, 26, 16, 7, 1); rustSpot(img, 20, 36);
  lichen(img, 4, 20, 10, 3); lichen(img, 29, 24, 9, 6);
  rime(img, 2, 32, { seed: 4, dens: 0.7, deep: true, only: (x, y) => y < 4 });
  return []; });

export const ITEMS = [
  lift(item('sw_drag_shoe', 'A carter\'s iron drag shoe laid on two pins in the rock, riveted cheeks, a heel stop, its toe turned up into an eye; the heavy chain hangs in a loop under it to a staple where its hook is hung: chained under a wheel for the descent', 'wall', dragShoe), 34),
  lift(item('sw_road_marker', 'An arch-headed grey stone tablet set in the rock by the road: Velscour\'s horns, VII and an upward chevron cut deep, the red paint in them flaking; a crack across its foot with lichen, frost on the arch', 'wall', roadMarker), 30),
  lift(item('sw_thorn_curtain', 'A black thorn rooted in a crack of the rock, its stems thrown out and bent flat to the left by the wind, a few leaves clinging; its roots cling to the face below along its cracks, forking and tapering to hair roots', 'wall', thornCurtain), 22),
  lift(item('sw_crossbow_pegs', 'A crossbow laid flat on two oak pegs, seen from above as it hangs: tiller with groove and bone nut, the strung steel prod in its cord bridle, the stirrup; the goat\'s-foot spanning lever on a third peg and a leather bag of bolts on its strap', 'wall', crossbowPegs), 44),
  lift(item('sw_toll_box', 'The switchback\'s toll box: an iron-bound oak box let into a dressed recess under a lintel carved with the horns, a slot in a plate rubbed bright, a hasp and a heavy padlock, an iron rain-drip', 'wall', tollBox), 30),
];
