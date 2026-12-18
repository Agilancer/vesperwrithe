// The Menagerie scenery: the rest of the WALL pieces (roster of the group in _scenery_w). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px as baked, what it is and why it belongs). Wall pieces hang at the default mount (foot 48 px over the floor).
//  sw_ibex_horns     Ibex horns on a plaque    35x48  an oak cartouche bolted to the wall, a leather-capped frontlet with brass studs, and the pair of
//                                                       great knobbed horns rising a hand apart and sweeping back (the far one a step darker, on its own wider arc), a label plate
//  sw_hay_hatch      Hay hatch from the loft   42x41  an oak-framed hatch through the wall from the hayloft, its shutter torn away (one strap hinge left
//                                                       hanging from its pintle), hay heaped in the dark and spilling over the sill; claws on the jamb
//  sw_bell_pull      The feeding bell          35x59  a bronze yard bell hung in a forged scroll bracket by its yoke, a lever on the yoke, the pull rope
//                                                       down through a wall eye to a turned toggle; the keeper's bone whistle on a thong
//  sw_tamer_bill     The tamer's bill          26x24  a playbill pasted over an older one: a red heading nobody can read, a woodcut of a lion leaping a
//                                                       burning hoop, lines of type, a border rule; its corner torn and folded down, paste stains
//  sw_perch_bracket  Hawk's perch bracket      45x32  a forged wall bracket and scroll brace carrying a turned T-perch bound in leather, a tin seed cup
//                                                       on a hook, a jess ring with its strap and a hawk bell; droppings, a feather in the scroll
//  sw_boarded_breach Boarded breach            57x50  where a beast broke through the wall: five rough planks and a brace nailed across the dark hole,
//                                                       one split and bowed out, gouged by claws from inside, rust running from the spikes
import { mk, item, over, block, bar, bolt, nail, rustRun, ring, link, chain, hook, path, rope, twine, pole, plank, board, solid, segD, circD, ellD, boxD, polyD, claws, scrawl,
  flameStub, bell, step, shade, H, idx, cl, lerp, LX, LY, GS, LS, I, RU, WD, BK, DP, BZ, VG, FL, ST, PA, RB, GM, FC, DT, LE, BT, CP, CPP, GD, GLs, GG, CR, LM, SN, RG, GR, LF, EA, BN, SH, FB, MB } from './_scenery_kit2.mjs';
import { vnoise } from '../px.mjs';

// a tapered, curving member (horn, tusk) along pts: w0 thick at the root to w1 at the tip, its outer (convex) side lit; o.ridge: knobbed ridges
// every o.pitch px across it, raised on the outer edge. Returns per-pixel nothing; paints in R from tone b.
function horn(img, pts, w0, w1, R, b, o = {}) { const P = path(pts, 0.25), L = P[P.length - 1][2], pitch = o.pitch ?? 3.2, x0 = Math.min(...P.map((p) => p[0])) - w0, x1 = Math.max(...P.map((p) => p[0])) + w0, y0 = Math.min(...P.map((p) => p[1])) - w0, y1 = Math.max(...P.map((p) => p[1])) + w0;
  for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) { const X = x + 0.5, Y = y + 0.5; let best = 1e9, bi = 0; for (let i = 0; i < P.length; i += 2) { const d = (X - P[i][0]) ** 2 + (Y - P[i][1]) ** 2; if (d < best) { best = d; bi = i; } }
    const [px, py, s, tx, ty] = P[bi]; let nx = -ty, ny = tx; if (o.outer) { if (nx * o.outer[0] + ny * o.outer[1] < 0) { nx = -nx; ny = -ny; } } else if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    const off = (X - px) * nx + (Y - py) * ny, along = (X - px) * tx + (Y - py) * ty; if (Math.abs(along) > 0.9 && bi > 0 && bi < P.length - 2) continue; const v = s / L, hw = (w0 + (w1 - w0) * Math.pow(v, 0.8)) / 2, ph = ((s % pitch) + pitch) % pitch / pitch;
    const knob = o.ridge && v < 0.85 && ph > 0.25 && ph < 0.75 ? 0.9 : 0; if (off > hw + knob || off < -hw) continue; if (s > L - 0.3) continue;
    const u = off / hw; let t = b + (u > 0.45 ? 1 : u < -0.45 ? -1 : 0); if (o.ridge && v < 0.85 && (ph < 0.18 || ph > 0.88)) t -= 1; if (knob && off > hw * 0.7) t = b + 2; if (o.tone) t = o.tone(x, y, t, v, u) ?? t; img.px(x, y, idx(R, t)); } }

// ------------------------------------------------------------ sw_ibex_horns
// a trophy of the wild goat of the high crags: its frontlet capped in leather and studded, on an oak cartouche bolted to the wall; the great horns
// seen side-on as one sweeps up and back over the other, thick at the root, ringed with the knobbed ridges along their front, the tips dark and smooth
const HN = [DT[0], DT[1], DT[2], DT[3], DT[4], FC[3]];
const ibexHorns = () => mk(44, 50, (img) => {
  // the cartouche: round-headed, a bevel lit to the upper right, two bolts, the label plate
  const pl = (X, Y) => Math.min(boxD(X, Y, 20, 30, 35, 47), circD(X, Y, 27.5, 30, 7.5));
  solid(img, pl, WD, 2, { box: [18, 21, 37, 48], hw: 1.5, crown: 0.6 }); for (let y = 31; y <= 46; y++) img.px(20, y, WD[1]);
  for (const [x, y] of [[23, 42], [31, 42]]) bolt(img, x, y);
  for (let y = 38; y <= 40; y++) for (let x = 24; x <= 31; x++) img.px(x, y, y === 38 ? BZ[4] : x === 31 ? BZ[4] : BZ[3]); scrawl(img, 25, 39, 6, BZ[1], 4, { wear: 0.3 });
  // the far horn, a step darker, on its own wider arc outside the near one (the wall shows between them all the way up), then the near horn; both rise
  // from the skull plate a hand apart and sweep back to the west
  const far = [[31.5, 29], [31.8, 21], [30, 12.5], [25.4, 6], [19, 2.8], [12.8, 2.8], [9, 5.4]], near = [[23.5, 30], [22.9, 23], [20.8, 16.2], [16.6, 11.4], [11, 9.2], [6, 10], [3, 13]];
  horn(img, far, 6, 1.4, HN, 2, { ridge: true, pitch: 3.4, outer: [0.4, -1], tone: (x, y, t) => Math.min(t, 3) });
  horn(img, near, 6.6, 1.3, HN, 3, { ridge: true, pitch: 3.2, outer: [0.4, -1], tone: (x, y, t, v) => (v > 0.82 ? Math.min(t, 2) : t) });
  // the skull plate: a leather cap over the frontlet, wide enough to carry both horns, brass studs round it
  solid(img, (X, Y) => ellD(X, Y, 27.5, 31.5, 7.4, 4.4), LE, 3, { box: [19, 26, 36, 37], hw: 1.8, crown: 0.75 });
  for (const [x, y] of [[21, 31], [23, 34], [27, 35], [31, 34], [33, 31], [27, 29]]) { img.px(x, y, BZ[4]); img.px(x + 1, y, BZ[5]); }
  return []; });

// ------------------------------------------------------------ sw_hay_hatch
// a hatch through the wall from the hayloft behind, where the hay is pitched down to the cages: a frame of squared oak (lintel, jambs, a sill that
// stands proud), the dark of the loft inside with the hay heaped in it and spilling over the sill in a tongue; the shutter torn off (its upper strap
// hinge left hanging from the pintle, bent, the lower pintle bare). A beast has clawed the west jamb
const hayHatch = () => mk(46, 50, (img) => { const ox0 = 11, ox1 = 35, oy0 = 9, oy1 = 33;
  // the dark of the loft, the hay heaped in it: strands laid in clusters, darker toward the back and the top
  for (let y = oy0; y <= oy1; y++) for (let x = ox0; x <= ox1; x++) img.px(x, y, y < oy0 + 3 ? DP[0] : DP[1]);
  const heap = (x) => oy0 + 7 - 3 * Math.sin((x - ox0) / (ox1 - ox0) * Math.PI) + 1.6 * vnoise(x / 2.5, 1, 3) + (H(x, 4, 2) > 0.7 ? 1 : 0);
  for (let y = oy0; y <= oy1; y++) for (let x = ox0; x <= ox1; x++) { const top = heap(x); if (y < top) continue; const dep = y - top, k = Math.floor((x * 2 + y * (H(x >> 2, y >> 2, 5) > 0.5 ? 1 : -1)) / 3);
    let t = dep < 1.5 ? 3 : dep < 6 ? 2 : 1; if (H(k, y >> 1, 7) > 0.72) t += 1; else if (H(k, y >> 1, 8) < 0.18) t -= 1; if (x < ox0 + 2) t -= 1; img.px(x, y, ST[cl(t, 0, 4)]); }
  // loose straws standing proud of the heap's top, lit
  for (const [x, len, sl] of [[13, 5, -0.25], [21, 6, 0.2], [27, 4, -0.4], [31, 5, 0.3]]) { for (let k = 0; k < len; k++) { const X = x + k, Y = Math.round(heap(x + 2) - 1 + sl * k); if (Y >= oy0 + 2) img.px(X, Y, ST[k === len - 1 ? 3 : 4]); } }
  // the frame: lintel, jambs, the sill proud
  board(img, 7, 3, 32, 6, WD, 3, { seed: 3 }); for (let y = 3; y <= 8; y++) { img.px(7, y, WD[2]); img.px(38, y, WD[4]); }
  board(img, 7, 9, 4, 25, WD, 2, { vert: true, seed: 5 }); board(img, 35, 9, 4, 25, WD, 3, { vert: true, seed: 6 });
  for (let x = 5; x <= 41; x++) { img.px(x, 34, x > 37 ? WD[5] : WD[4]); img.px(x, 35, WD[3]); img.px(x, 36, WD[3]); img.px(x, 37, WD[1]); } img.px(5, 35, WD[2]); img.px(5, 36, WD[1]);
  // the hay over the sill: a thin drift of loose straws lying on it and sticking out over its edge at angles, a few hanging down its face
  for (let x = 12; x <= 33; x++) { const hgt = H(x, 1, 3) > 0.45 ? 2 : 1; for (let j = 0; j < hgt; j++) img.px(x, 33 - j, ST[j === hgt - 1 ? 4 : 3]); }
  for (const [x, y, dx, dy, n] of [[13, 33, -1, -0.5, 4], [20, 32, 1, -0.4, 5], [27, 33, -1, -0.3, 4], [31, 32, 1, -0.6, 4], [16, 34, 0.4, 1, 6], [23, 34, -0.3, 1, 8], [24, 34, 0.5, 1, 5], [29, 34, 0.6, 1, 7], [19, 34, -0.5, 1, 4]])
    for (let k = 0; k < n; k++) { const X = Math.round(x + dx * k), Y = Math.round(y + dy * k); img.px(X, Y, ST[dy > 0 ? (k === 0 ? 3 : k > n - 2 ? 1 : 2) : 4]); }
  // the pintles on the east jamb, the torn strap hinge hanging from the upper one, bent and broken
  for (const y of [12, 28]) { img.px(39, y, I[3]); img.px(40, y, I[4]); img.px(39, y + 1, I[1]); img.px(40, y + 1, I[2]); }
  rope(img, [[40.5, 13], [42, 17.5], [43.5, 21.5]], { w: 2, R: I, b: 2, lay: 99 }); img.px(41, 16, DP[0]); img.px(43, 21, I[4]); rustRun(img, 39, 14, 5, 1);
  // the claws down the west jamb
  claws(img, 9, 12, 1.62, 16, 3, 1.5, { seed: 2, bow: 0.4 });
  return []; });

// ------------------------------------------------------------ sw_bell_pull
// the feeding bell: a bronze yard bell hung by its yoke in the fork of a forged bracket (a wall plate, the arm, a scroll brace), a lever arm on the
// yoke; from the lever the pull rope falls down the wall through an eye to a turned toggle at a keeper's hand. Beside it on a nail, the keeper's
// whistle of bone on a leather thong. The castle's device rung for the beasts' meat
const bellPull = () => mk(38, 60, (img) => {
  block(img, 1, 0, 4, 18, I, 2, { hi: 1 }); bolt(img, 2, 2); bolt(img, 2, 13);
  pole(img, 5, 4.5, 21, 4.5, 2, I, 3); rope(img, [[5, 15], [8, 10], [12, 7.5], [16, 6], [17.5, 7.5], [16, 9], [14.4, 8]], { w: 1, R: I, b: 3, lay: 99 });
  // the fork and the yoke, the lever out to the east
  for (let y = 2; y <= 7; y++) { img.px(20, y, I[y < 4 ? 4 : 3]); img.px(24, y, I[y < 4 ? 4 : 3]); } block(img, 20, 5, 5, 2, WD, 3, { hi: 1 });
  pole(img, 24, 5.5, 31, 2.5, 2, I, 3); ring(img, 31.5, 2.6, 0.6, 1.7, I, 3);
  // the bell: crown loop on the yoke, the waist, the flared lip, a verdigris tear; the clapper's ball under the lip
  const yb = bell(img, 22, 6, 4.6, BZ, 3, { clapper: false });
  for (const [x, y] of [[20, 11], [20, 12], [21, 13]]) over(img, x, y, VG[1]);
  img.px(22, yb, BZ[1]); img.px(22, yb + 1, BZ[2]); img.px(23, yb + 1, BZ[4]); img.px(22, yb + 2, BZ[2]);
  // the pull rope down to the wall eye and the toggle
  twine(img, [[31.5, 4], [31.5, 20], [31, 36]], RG, 3); block(img, 29, 36, 4, 3, I, 2, { hi: 1 }); ring(img, 31, 40, 0.6, 1.8, I, 3);
  twine(img, [[31, 42], [31, 50]], RG, 3); for (let j = 0; j < 7; j++) { const w = j === 0 || j === 6 ? 1 : 2; for (let i = -w + 1; i <= w - 1 + (w > 1 ? 1 : 0); i++) img.px(31 + i, 51 + j, WD[i > 0 ? 4 : i < 0 ? 2 : 3]); }
  // the whistle: a nail, the thong in a loop, the bone whistle with its window
  nail(img, 11, 23); rope(img, [[11.5, 25], [10, 29], [11.5, 33], [13, 29], [12, 25]], { w: 1, R: LE, b: 3, lay: 99 });
  for (let j = 0; j < 8; j++) { img.px(11, 34 + j, FC[2]); img.px(12, 34 + j, FC[j < 1 ? 4 : 3]); } img.px(11, 36, FC[0]); img.px(12, 36, FC[1]); img.px(11, 41, FC[1]);
  return []; });

// ------------------------------------------------------------ sw_tamer_bill
// a playbill pasted on the wall over an older one, of the night the beasts performed: a heading in red letters worn past reading, a woodcut of a lion
// leaping through a hoop of fire, lines of black type of different lengths, a ruled border; its bottom corner torn and folded down, paste stains, and
// at its west edge the scraps of the bill it was pasted over, a red heading of its own
const tamerBill = () => mk(26, 24, (img) => { const x0 = 6, y0 = 2, x1 = 23, y1 = 21, F = 5, c = x1 + y1 - F;
  // the older bill's scraps, torn, a strip of its red heading
  for (let y = 4; y <= 17; y++) for (let x = 1; x <= 7; x++) { const edge = 1.5 + 2.5 * vnoise(1, y / 3, 6); if (x < edge || (y > 12 && x < edge + (y - 12) * 0.7)) continue; img.px(x, y, x === Math.ceil(edge) ? PA[3] : (y >= 6 && y <= 7 && x !== 4) ? CP[1] : PA[1]); }
  // the bill, its south-east corner torn and folded in over itself
  const fold = (x, y) => x + y > c;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (fold(x, y)) continue; let k = PA[2]; if (x === x1 || y === y0) k = PA[3]; if (H(x >> 2, y >> 2, 9) > 0.9) k = PA[1]; img.px(x, y, k); }
  // the border rule
  for (let x = x0 + 1; x <= x1 - 1; x++) { if (!fold(x, y0 + 1)) img.px(x, y0 + 1, DP[2]); if (!fold(x, y1 - 1)) img.px(x, y1 - 1, DP[2]); } for (let y = y0 + 1; y <= y1 - 1; y++) { img.px(x0 + 1, y, DP[2]); if (!fold(x1 - 1, y)) img.px(x1 - 1, y, DP[2]); }
  // the heading: red block letters worn past reading
  let X = x0 + 3; for (let k = 0; X < x1 - 3; k++) { const w = 2 + Math.floor(H(k, 1, 3) * 2); for (let i = 0; i < w && X + i < x1 - 2; i++) for (let j = 0; j < 2; j++) img.px(X + i, y0 + 3 + j, j === 0 ? CP[3] : CP[2]); X += w + 1; }
  // the woodcut: the lion leaping through a hoop of fire (tail up behind, hind legs trailing, forelegs reaching through), a ground line
  const LEAP = ['#.........#.', '.#.......###', '..#########.', '...######..#', '..##.....##.', '.#..........'];
  LEAP.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') img.px(x0 + 2 + i, y0 + 6 + j, DP[1]); });
  const hx = x0 + 12.5, hy = y0 + 8.5; for (let a = 0; a < 32; a++) { const t = a / 32 * Math.PI * 2, x = Math.round(hx + Math.cos(t) * 1.7 - 0.5), y = Math.round(hy + Math.sin(t) * 3.4 - 0.5); if (img.get(x, y) !== DP[1]) img.px(x, y, DP[2]); }
  for (const [x, y] of [[x0 + 11, y0 + 5], [x0 + 13, y0 + 4]]) { img.px(x, y, CP[2]); img.px(x + 1, y, CP[3]); }
  for (let x = x0 + 2; x <= x1 - 3; x++) if (H(x, 3, 2) > 0.2) img.px(x, y0 + 12, DP[2]);
  // the type: two lines of different lengths
  [[y0 + 14, 12], [y0 + 16, 8]].forEach(([y, w], i) => scrawl(img, Math.round((x0 + x1) / 2 - w / 2) - i, y, w, DP[1], 11 + i, { wear: 0.15 }));
  // the folded corner: the back of the paper lying in over the corner, a step darker, its crease lit and a shadow under its edges
  for (let y = y1 - F; y <= y1; y++) for (let x = x1 - F; x <= x1; x++) if (x + y < c) img.px(x, y, (x === x1 - F || y === y1 - F) ? PA[0] : PA[1]);
  for (let k = 0; k <= F; k++) img.px(x1 - F + k, y1 - k, PA[3]);
  // paste stains at two corners and a tack at each top corner
  for (const [x, y] of [[x0 + 2, y0 + 2], [x0 + 3, y0 + 2], [x1 - 2, y0 + 2]]) img.px(x, y, PA[1]);
  nail(img, x0, y0 - 1); nail(img, x1 - 1, y0 - 1);
  return []; });

// ------------------------------------------------------------ sw_perch_bracket
// a hawk's perch on the wall of the aviary: a forged bracket and scroll brace on a bolted plate carry a turned T-perch, its bar bound in leather; a tin
// seed cup hangs on a hook from the arm, a jess ring with its leather strap and a small hawk bell; white droppings down the arm, a feather in the scroll
const perchBracket = () => mk(46, 38, (img) => {
  block(img, 1, 4, 4, 22, I, 2, { hi: 1 }); bolt(img, 2, 6); bolt(img, 2, 22);
  pole(img, 5, 12.5, 34, 12.5, 2, I, 3); rope(img, [[5, 23], [8, 20], [11, 16], [14.5, 13.5]], { w: 2, R: I, b: 2, lay: 99 }); rope(img, [[6.5, 21], [6, 18.5], [7.6, 17.2], [9, 18.4], [8.2, 19.6]], { w: 1, R: I, b: 3, lay: 99 });
  // the turned post and the perch bar, bound in leather
  pole(img, 32.5, 12, 32.5, 5, 3, WD, 3); for (const y of [7, 10]) { img.px(31, y, WD[2]); img.px(32, y, WD[3]); img.px(33, y, WD[5]); }
  for (let x = 22; x <= 43; x++) { const band = (x % 4) < 2; img.px(x, 3, band ? LE[4] : WD[4]); img.px(x, 4, band ? LE[3] : WD[3]); img.px(x, 5, band ? LE[2] : WD[2]); } img.px(22, 4, WD[2]); img.px(43, 4, WD[4]);
  // the seed cup on its hook
  for (let j = 0; j < 5; j++) { const a = j < 1 ? 0 : 1, b = j < 3 ? 0 : 1; for (let i = a + (j === 4 ? 1 : 0); i <= 7 - b - (j === 4 ? 1 : 0); i++) img.px(17 + i, 18 + j, j === 0 ? I[4] : I[i >= 6 - b ? 4 : i <= a ? 2 : j === 4 ? 2 : 3]); }
  for (let i = 1; i <= 6; i++) { img.px(17 + i, 17, i % 2 ? ST[3] : ST[4]); if (i > 1 && i < 6) img.px(17 + i, 16, i === 3 ? ST[4] : ST[3]); }
  twine(img, [[17.5, 18], [20.5, 14]], I, 3); twine(img, [[24.5, 18], [21.5, 14]], I, 3);
  // the jess ring, the strap, the hawk bell
  ring(img, 29, 15, 0.7, 1.9, I, 3); rope(img, [[29, 17], [29.5, 21], [28.5, 25]], { w: 2, R: LE, b: 3, lay: 99 }); bell(img, 29, 26, 1.8, BZ, 3, { clapper: false });
  // droppings: white-lime splashes on the arm under the perch and run down it
  for (const [x, y, c] of [[29, 12, LM[1]], [30, 12, LM[2]], [30, 13, LM[0]], [36, 12, LM[1]], [24, 12, LM[1]], [25, 13, LM[0]], [33, 13, LM[0]], [33, 14, LM[0]]]) img.px(x, y, c);
  // a barred feather caught in the scroll
  for (let k = 0; k < 6; k++) { img.px(8 + k, 21 + Math.floor(k / 2), k % 2 ? FB[1] : FB[2]); img.px(8 + k, 22 + Math.floor(k / 2), FB[1]); } img.px(14, 25, FB[0]);
  return []; });

// ------------------------------------------------------------ sw_boarded_breach
// where a beast broke out through the wall: the hole boarded over with five rough planks of different lengths and a long brace, spiked into the
// stone round it; the dark of the hole shows between them. One plank is split and bowed out, the planks gouged by claws from inside, rust bleeding
// from every spike
const boardedBreach = () => mk(58, 54, (img) => {
  const hole = [[9, 6], [22, 3], [34, 5], [47, 9], [50, 21], [48, 34], [44, 46], [28, 49], [15, 46], [8, 36], [6, 20]], inH = (x, y) => polyD(x + 0.5 + (H(x >> 1, y, 3) - 0.5) * 2, y + 0.5, hole) < 0;
  const planks = [[2, 4, 46, 6, 3], [9, 13, 56, 7, 5], [1, 23, 51, 6, 7], [6, 32, 53, 7, 9], [11, 42, 47, 6, 11]];
  const onPlank = (x, y) => planks.some(([a, b, c, h]) => x >= a && x < c && y >= b && y < b + h);
  // the dark of the hole wherever it shows between the planks
  for (let y = 0; y < 54; y++) for (let x = 0; x < 58; x++) if (inH(x, y) && !onPlank(x, y)) img.px(x, y, (y > 40 || x < 10) ? DP[1] : DP[0]);
  // the planks: rough sawn, grain along, ends cut square, each its own tone
  planks.forEach(([a, b, c, h, s], i) => board(img, a, b, c - a, h, WD, i % 2 ? 2 : 3, { seed: s }));
  // the split plank: its middle board broken, the two halves bowed out, splinters lit along the break
  for (let x = 1; x < 51; x++) { const y = 26 + Math.round(Math.sin(x * 0.7) * 0.6 + (x > 24 && x < 31 ? 1 : 0)); if (x > 15 && x < 36) { img.px(x, y, DP[0]); if (H(x, 2, 4) > 0.4) img.px(x, y - 1, WD[4]); } }
  for (let y = 23; y < 29; y++) for (let x = 22; x < 30; x++) if (img.a(x, y) && y < 26) img.px(x, y, step(img.get(x, y), 1));
  // the brace, from the top plank's west end down to the bottom plank's east end, over them all
  plank(img, 6, 5, 46, 45, 5, WD, 3, { seed: 17 });
  // spikes at the plank ends and the brace crossings, rust bleeding down from each
  const sp = [[4, 6], [43, 6], [11, 15], [53, 15], [3, 25], [48, 25], [8, 34], [50, 34], [13, 44], [44, 44], [21, 17], [32, 28]];
  for (const [x, y] of sp) { nail(img, x, y); rustRun(img, x, y + 2, 3 + Math.floor(H(x, y, 3) * 3), 1); }
  // the claws from inside: four furrows raked across the lower planks
  claws(img, 27, 30, 2.1, 20, 4, 3, { seed: 7, only: (x, y) => onPlank(x, y) });
  return []; });

export const ITEMS = [
  item('sw_ibex_horns', 'Ibex horns on a plaque', 'wall', ibexHorns),
  item('sw_hay_hatch', 'Hay hatch from the loft', 'wall', hayHatch),
  item('sw_bell_pull', 'The feeding bell', 'wall', bellPull),
  item('sw_tamer_bill', "The tamer's bill", 'wall', tamerBill),
  item('sw_perch_bracket', "Hawk's perch bracket", 'wall', perchBracket),
  item('sw_boarded_breach', 'Boarded breach', 'wall', boardedBreach),
];
