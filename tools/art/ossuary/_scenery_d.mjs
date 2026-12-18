// The Ossuary Catacombs scenery, FLOOR builder, part d: the fossores, the painters, the pilgrims (roster in _scenery_a.mjs).
// Madder (carpetPool) only on a painter's pot high on the bench, never within 12 px of the floor; no flame anywhere here.
import { mk, item, shape, cy, tufa, heap, longBone, clayLamp, post, beam, pole, cord, withy, stone, stain, down, on, run, grid,
  H, cl, idx, TU, OB, CL, DP, BZ, VG, WD, BK, I, HL, RU, BT, RB, RG, LM, CRM, MB, DT, TF, LS, FS, CPP, SH, AS } from './_scenery_kit.mjs';

// a slanted slab between two points along its top edge, `th` thick, lit along the top, shaded underneath (rasterised at its angle)
function slab(img, x0, y0, x1, y1, th, R, b) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2;
  for (let s = 0; s <= n; s++) { const t = s / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t); for (let j = 0; j < th; j++) img.px(x, y + j, idx(R, b + (j === 0 ? 2 : j === th - 1 ? -1 : 0))); } }

// 26 the register of the dead, seen from the front as he walks past it: an oak lectern on a cross foot (its forward foot's end toward us), a
//    chamfered post with two turned collars, and the desk sloping toward us, its face seen from above, a stop lip along its lower edge; the
//    great book lies open on it against the lip (two page blocks 10 x 7, bowed up to the gutter, the fore-edges of the leaves at the sides,
//    lines of a clerk's hand on them as faint broken strokes), its calf boards showing round them, a ribbon over the lip, a chain from the
//    lower board to a ring on the post
const registerLectern = () => mk(30, 48, (img) => {
  const yb = 47, cx = 14;
  // the cross foot: the sole beam across with a block at each end, the forward foot's end grain toward us under the post
  beam(img, 4, yb - 2, 22, 3, WD, 2, { seed: 3 }); post(img, 3, yb - 3, 4, 4, WD, 2); post(img, 23, yb - 3, 4, 4, WD, 3);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) img.px(cx - 3 + i, yb - 3 + j, idx(WD, 3 + (j === 0 ? 1 : 0) - (i === 0 ? 1 : 0) + (i === 5 ? 1 : 0)));
  for (const [x, y] of [[cx - 1, yb - 2], [cx, yb - 1]]) img.px(x, y, WD[2]);
  // the post, chamfered (a dark west arris, a lit east one), with turned collars under the desk and above the foot, the chain's ring on it
  post(img, cx - 2, 21, 6, yb - 24, WD, 2, { seed: 4 }); for (let j = 21; j < yb - 3; j++) { img.px(cx - 2, j, WD[1]); img.px(cx + 3, j, WD[4]); }
  for (const y of [22, 38]) for (let i = -3; i <= 4; i++) { img.px(cx + i, y, WD[i > 1 ? 4 : 3]); img.px(cx + i, y + 1, WD[i > 1 ? 2 : 1]); }
  K2ring(img, cx + 5, 30);
  // the desk: its sloping face seen from above (the far edge narrower), grain along it; the apron under it and a bearer block on the post
  for (let y = 9; y <= 17; y++) { const t = (y - 9) / 8, x0 = Math.round(4 - t * 2), x1 = Math.round(25 + t * 2); for (let x = x0; x <= x1; x++) img.px(x, y, x === x1 ? WD[3] : x === x0 ? WD[1] : (H(x >> 2, y, 5) > 0.82 ? WD[1] : WD[2])); }
  for (let x = 3; x <= 26; x++) img.px(x, 9, x > 18 ? WD[4] : WD[3]);
  for (let y = 19; y <= 21; y++) for (let x = 5; x <= 24; x++) img.px(x, y, y === 21 ? WD[0] : x === 24 ? WD[2] : WD[1]);
  post(img, cx - 3, 20, 8, 2, WD, 1, { top: false });
  // the register: calf boards (dark, a bronze corner each) showing round the two page blocks; the pages bow up toward the gutter; the leaves'
  // fore-edges at the outer sides; the clerk's lines as faint broken strokes; the gutter dark
  for (let y = 10; y <= 17; y++) for (let x = 3; x <= 26; x++) img.px(x, y, y === 17 ? BT[0] : BT[1]);
  for (const [x, y] of [[3, 10], [26, 10], [3, 17], [26, 17]]) img.px(x, y, BZ[3]);
  for (const [p0, p1, dir] of [[4, 13, -1], [16, 25, 1]]) for (let x = p0; x <= p1; x++) { const u = dir < 0 ? (p1 - x) / (p1 - p0) : (x - p0) / (p1 - p0), top = 11 - (u < 0.2 ? 1 : 0) + (u > 0.85 ? 1 : 0);
    for (let y = top; y <= 16; y++) { let c = dir > 0 ? CRM[1] : CRM[0]; if (y === top) c = dir > 0 ? CRM[2] : CRM[1]; if ((dir < 0 && x === p0) || (dir > 0 && x === p1)) c = (y & 1) ? CRM[0] : BT[2]; img.px(x, y, c); } }
  for (let y = 10; y <= 16; y++) { img.px(14, y, DT[1]); img.px(15, y, y < 12 ? CRM[0] : DT[2]); }
  for (const [p0, p1, sd] of [[5, 12, 5], [17, 24, 9]]) for (const y of [13, 15]) { let x = p0; while (x < p1) { const n = 2 + Math.floor(H(x, y, sd) * 3); for (let k = 0; k < n && x + k < p1; k++) img.px(x + k, y, sd > 6 ? CRM[0] : DT[2]); x += n + 1 + Math.floor(H(x, y, sd + 1) * 2); } }
  // the stop lip along the desk's lower edge, proud of it, the book's foot resting on it; the ribbon hung over it from the gutter
  for (let x = 2; x <= 27; x++) { img.px(x, 18, x > 20 ? WD[5] : WD[4]); img.px(x, 19, WD[2]); }
  for (let y = 17; y <= 23; y++) img.px(15, y, y === 23 ? RU[1] : RU[2]); img.px(16, 23, RU[1]);
  // the chain: from the lower board's corner down to the ring on the post
  for (let k = 0; k < 7; k++) { const x = Math.round(8 + k * 1.5), y = Math.round(20 + k * 1.5); img.px(x, y, I[k % 2 ? 3 : 4]); if (k % 2 === 0) img.px(x + 1, y, I[2]); }
  return []; });
const K2ring = (img, x, y) => { img.px(x, y - 1, I[4]); img.px(x + 1, y, I[3]); img.px(x, y + 1, I[2]); img.px(x - 1, y, I[3]); };

// 27 a fossor's pick and basket: a double-headed digging pick (point and adze) leant head-up on a two-handled withy basket of tufa spoil
const pickBasket = () => mk(40, 35, (img) => {
  const yb = 34;
  // the basket: wide and shallow, its spoil heaped over the rim in lumps and grit
  heap(img, 4, 21, 24, 8, TU, 2, { cs: 3, seed: 5, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.6) });
  withy(img, 2, 20, 28, yb - 20 + 1, RG, 3, { prof: (v) => v * 1.6 });
  for (const [x, s] of [[1, -1], [30, 1]]) { img.px(x, 21, RB[2]); img.px(x + s, 22, RB[3]); img.px(x + s, 23, RB[3]); img.px(x, 24, RB[1]); }
  // the pick: an ash haft from the floor at the right up to the head at the top left, leant on the basket's rim
  pole(img, 36, yb, 25, 3, WD, 3, 2);
  // the head, rasterised square to the haft: a long point down to the left, a broad adze up to the right, the eye socket round the haft
  const hx = 25.5, hy = 3.5, ax = -0.95, ay = -0.33;   // along the head (perpendicular to the haft, which runs from (36, 34) to (25, 3))
  for (let s = -9; s <= 7; s++) { const x = hx + ax * s, y = hy + ay * s, w = s < 0 ? 1.4 - Math.abs(s) * 0.1 : 1.6 + s * 0.12; for (let d = -w; d <= w; d += 0.5) { const X = Math.round(x - ay * d), Y = Math.round(y + ax * d * -1); img.px(X, Y, I[d < -0.3 ? 4 : d > 0.6 ? 2 : 3]); } }
  for (const [x, y] of [[25, 2], [26, 3], [24, 4], [26, 5]]) img.px(x, y, I[4]);
  // clay of the gallery on the point, rust bloom on the adze
  for (const [x, y] of [[34, 7], [35, 7], [33, 8]]) on(img, x, y, TU[2]); for (const [x, y] of [[19, 6], [20, 6]]) on(img, x, y, RU[1]);
  return []; });

// 28 sealing tiles: great square tiles stacked flat (their edges to us), two more leant face-on against the wall beside the stack, a broken one
const tileStack = () => mk(50, 30, (img) => {
  const yb = 29;
  // the stack: seven tiles 3 px thick, each a little out of line; each edge a pale mortar crust over the dark fired core over the tile's
  // shaded underside, the right end lit
  for (let k = 0; k < 7; k++) { const y = yb - 2 - k * 3, off = Math.round((H(k, 1, 3) - 0.5) * 3);
    for (let i = 0; i < 22; i++) { const x = 2 + off + i, e = i > 18 ? 1 : 0, crust = H(Math.floor((i + k * 5) / 3), k, 7) > 0.3;
      img.px(x, y, crust ? (i > 18 ? LM[2] : LM[1]) : idx(CL, 3 + e)); img.px(x, y + 1, idx(CL, 1 + e)); img.px(x, y + 2, idx(CL, 2 + e)); } }
  // two tiles leant against the wall, faces to us (near-square, the foot out on the floor, the top against the wall): fired a blotchy
  // orange-brown, a lit top edge and right edge, the near (bottom) edge showing its thickness; a corner chipped off each, the fabric paler
  const tile = (x, y, w, h, lean, chip) => { for (let j = 0; j < h; j++) { const sh = Math.round(lean * (h - 1 - j) / h); for (let i = 0; i < w; i++) { const X = x + i + sh, Y = y + j;
      if (chip === 'tl' && i + j < 4) continue; if (chip === 'tr' && (w - 1 - i) + j < 4) continue;
      const blot = H(Math.floor((i + 2) / 4), Math.floor((j + 1) / 3), x) > 0.66 ? -1 : 0;
      img.px(X, Y, j === 0 ? CL[4] : j === h - 1 ? CL[1] : i === w - 1 ? CL[4] : i === 0 ? CL[2] : idx(CL, 3 + blot)); } }
    for (let i = 0; i < w; i++) img.px(x + i, y + h, CL[0]);
    for (let k = 0; k < 4; k++) { const cx = chip === 'tl' ? x + Math.round(lean) + 3 - k : x + w - 4 + k + Math.round(lean); on(img, cx, y + k, CRM[1]); } };
  tile(31, 4, 17, 19, 3, 'tr'); tile(25, 8, 16, 18, 2, 'tl');
  // a finger-swiped maker's mark on the front tile (two curved grooves), mortar crusts on its face
  for (const [x, y] of [[30, 15], [31, 14], [32, 14], [33, 15], [30, 18], [31, 17], [32, 17], [33, 18]]) img.px(x, y, CL[1]);
  for (const [x, y] of [[36, 22], [37, 22], [38, 21]]) img.px(x, y, LM[1]);
  // a broken tile on the floor in front of the stack
  img.poly([[0, 29], [9, 29], [8, 27], [3, 26]], (x, y) => idx(CL, 2 + (y < 28 ? 1 : 0)));
  return []; });

// 29 a mortar trough: an oak trough of lime mortar on two skids, a pointing trowel stuck in it, a hawk leant on its end
const mortarTub = () => mk(54, 29, (img) => {
  const yb = 28;
  // the mortar heaped over the rim, pale lime held down (limeH 0..1, the crest a step up), a furrow where the trowel works
  for (let i = 0; i < 34; i++) { const h = 2 + Math.round(Math.sin((i + 0.5) / 34 * Math.PI) * 3 + Math.sin(i / 2.7) * 0.7); for (let j = 0; j < h; j++) img.px(7 + i, 11 - j, j === h - 1 ? LM[i > 20 ? 2 : 1] : LM[j === 0 ? 0 : 1]); }
  // the trough: sloping ends (wider at the top), planked sides, iron straps at the corners
  img.poly([[3, 11], [45, 11], [42, 24], [6, 24]], (x, y) => idx(WD, 2 + (y === 11 ? 2 : 0) + (x > 41 ? 1 : 0) - (y > 22 ? 1 : 0) - (y === 17 ? 1 : 0)));
  for (const x of [8, 39]) for (let y = 12; y < 24; y++) img.px(x, y, I[x > 30 ? 3 : 2]);
  for (let i = 4; i < 45; i++) if (H(i >> 2, 1, 4) > 0.45) on(img, i, 12, LM[0]);
  // two skids under it
  beam(img, 5, 24, 9, 4, WD, 2, { seed: 3 }); beam(img, 34, 24, 9, 4, WD, 2, { seed: 4 });
  // the trowel: a wooden handle up out of the mortar, an iron tang, its blade buried
  pole(img, 30, 7, 34, 0, WD, 3, 2); img.px(29, 8, I[3]); img.px(30, 8, I[4]); img.px(28, 9, I[2]);
  // a shovel leant on the trough's right end: its iron blade down on the floor, an ash shaft up to a T grip over the rim
  pole(img, 50, 21, 44, 3, WD, 3, 2); for (let i = 0; i < 4; i++) img.px(42 + i, 2, WD[i > 2 ? 4 : 3]);
  img.poly([[47, 21], [53, 21], [53, 27], [50, 28], [47, 27]], (x, y) => idx(I, 3 + (x > 51 ? 1 : 0) - (y > 26 ? 1 : 0))); for (let x = 47; x < 53; x++) img.px(x, 21, I[4]);
  for (const [x, y] of [[48, 25], [49, 26], [51, 24]]) on(img, x, y, LM[0]);
  return []; });

// 30 the fresco painter's stool: a low trestle bench with pots of ochre, green earth and madder, brushes in a jar, a palette board; a lime bucket
const painterTrestle = () => mk(52, 41, (img) => {
  const yb = 40, ty = 19;
  // the bench: a plank on two pairs of splayed legs (seat 21)
  for (const cx of [9, 41]) { pole(img, cx - 1, ty + 2, cx - 4, yb, WD, 2, 2); pole(img, cx + 1, ty + 2, cx + 4, yb, WD, 3, 2); }
  beam(img, 2, ty, 48, 3, WD, 2, { seed: 6 });
  // pots on it: ochre, green earth, madder (each a little jar of a different clay with its pigment showing at the mouth)
  for (const [x, R, b, P] of [[7, CL, 3, RU[3]], [16, HL, 4, VG[2]], [24, BT, 3, CPP[3]]]) { shape(img, (s) => s.turn(x, [[ty - 6, 2.5], [ty - 5, 3], [ty - 2, 3.5], [ty, 3]], 1), { 1: cy(R, b) }); run(img, x - 2, ty - 7, 5, P); run(img, x - 1, ty - 8, 3, P); }
  // a tall jar of brushes: hog-hair heads up, wooden handles
  shape(img, (s) => s.turn(33, [[ty - 9, 2.5], [ty - 7, 3], [ty, 3]], 1), { 1: cy(CL, 2) });
  for (const [x, h, c] of [[31, 15, RB[3]], [33, 18, RB[2]], [35, 14, RB[3]]]) { pole(img, 33, ty - 8, x, ty - h + 2, WD, 3, 1); img.px(x, ty - h, c); img.px(x, ty - h + 1, c); img.px(x + 1, ty - h + 1, RB[1]); }
  // a palette board with dabs of colour, a bowl of plaster
  beam(img, 38, ty - 2, 10, 2, WD, 3, { seed: 3 }); for (const [x, c] of [[39, RU[3]], [42, VG[2]], [45, CPP[3]]]) { img.px(x, ty - 3, c); img.px(x + 1, ty - 3, c); }
  // under the bench: a stave bucket of lime wash, a stirring stick
  for (let j = 0; j < 11; j++) { const hw = 6 - j * 0.15; for (let i = Math.round(-hw); i < Math.round(hw); i++) img.px(26 + i, yb - 10 + j, idx(WD, 2 + (i > 2 ? 1 : i < -4 ? -1 : 0) + ((i + 7) % 3 === 0 ? -1 : 0))); }
  for (const y of [yb - 8, yb - 3]) for (let i = -6; i < 6; i++) img.px(26 + i, y, I[i > 2 ? 3 : 2]);
  for (let i = -5; i < 5; i++) img.px(26 + i, yb - 11, LM[i > 1 ? 1 : 0]); pole(img, 27, yb - 11, 30, yb - 19, WD, 3, 1);
  // splashes of ochre and lime on the plank and legs (in clusters)
  for (const [x, y, c] of [[12, ty + 1, RU[2]], [13, ty + 1, RU[2]], [44, ty + 4, LM[0]], [44, ty + 5, LM[0]], [6, ty + 6, LM[0]]]) on(img, x, y, c);
  return []; });

// 31 the loculi ladder: a tall oak step-ladder (platform at 78) for the upper tiers of niches, a tool tray hung under the platform
const stepLadder = () => mk(38, 87, (img) => {
  const yb = 86, top = 8;
  // the back legs (shade) and the front stringer (lit), a spreader rope between them at mid-height
  pole(img, 31, yb, 24, top + 1, WD, 1, 3); pole(img, 4, yb, 17, top + 1, WD, 2, 3);
  cord(img, 12, 50, 28, 50, RB, 2, 1);
  // treads every 9 px along the stringer, seen end-on: short lit boards notched into it
  for (let k = 1; k <= 8; k++) { const y = yb - k * 9, x = Math.round(4 + (17 - 4) * (yb - y) / (yb - top - 1)); for (let i = 0; i < 6; i++) { img.px(x + i - 1, y, WD[i > 3 ? 4 : 3]); img.px(x + i - 1, y + 1, WD[1]); } }
  // the platform: a board over the tops of both, a little rail post
  beam(img, 13, top - 2, 17, 3, WD, 2, { seed: 5 });
  // the tool tray hung on the back legs: a small open box with a mallet and a chisel in it
  beam(img, 22, 30, 9, 4, WD, 2, { seed: 7 }); for (let i = 23; i < 30; i++) img.px(i, 30, DP[1]); img.px(24, 28, WD[4]); img.px(25, 28, WD[4]); img.px(24, 29, WD[3]); img.px(27, 27, I[4]); img.px(27, 28, I[3]); img.px(27, 29, I[2]);
  // feet worn and clay-dirty, a cold clay lamp left on the platform
  for (const [x, y] of [[4, yb - 1], [5, yb - 1], [30, yb - 1], [31, yb - 1]]) on(img, x, y, TU[2]);
  clayLamp(img, 24, top - 2, { dir: 1, R: HL, b: 4 });
  return []; });

// 32 a pilgrim's rest: a tufa seat block (18) with a pilgrim's staff (60) leant on it, a gourd tied to the staff, a scrip bag hung on it, a broad
//    hat with a shell badge on the block
const pilgrimRest = () => mk(36, 61, (img) => {
  const yb = 60, by = yb - 17;
  // the staff behind the block's corner: a long pole from the floor at the right up to a knob, an iron ferrule at the foot
  pole(img, 31, yb, 20, 2, WD, 3, 2); img.px(19, 1, WD[4]); img.px(20, 0, WD[4]); img.px(21, 1, WD[3]); img.px(20, 1, WD[4]);
  for (let j = 0; j < 3; j++) { img.px(31, yb - j, I[3]); img.px(32, yb - j, I[4]); }
  // the gourd tied under the knob: two bulbs, a waist with cord
  cord(img, 21, 7, 26, 12, RB, 1); shape(img, (s) => { s.ell(26.5, 14, 1.6, 1.8, 1); s.ell(26.5, 19, 2.8, 3.2, 1); }, { 1: { R: LS, b: 3, mode: 'ball' } }); img.px(26, 15, RB[1]); img.px(27, 15, RB[2]);
  // the scrip: a leather satchel hung on the staff by its strap, a flap, a buckle
  cord(img, 25, 20, 27, 27, BT, 2); cord(img, 25, 20, 23, 28, BT, 2);
  img.poly([[20, 28], [30, 28], [31, 36], [21, 37]], (x, y) => idx(BT, 2 + (y < 30 ? 1 : 0) + (x > 28 ? 1 : 0))); for (let i = 21; i < 31; i++) img.px(i, 31, BT[1]); img.px(25, 32, BZ[4]); img.px(26, 32, BZ[3]);
  // the seat block
  tufa(img, 1, by, 23, 18, { seed: 25, band: 4 });
  // the broad hat on the block: a wide brim, a low crown, the brim turned up at the front with a scallop shell badge
  for (let i = 0; i < 16; i++) { img.px(4 + i, by - 1, idx(BK, 2 + (i > 11 ? 1 : 0))); img.px(4 + i, by - 2, idx(BK, 3 + (i > 11 ? 1 : 0))); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) img.px(8 + i, by - 3 - j, idx(BK, 2 + (j === 3 ? 1 : 0) + (i > 5 ? 1 : 0) - (i === 0 ? 1 : 0)));
  for (let i = 0; i < 3; i++) img.px(17 + i, by - 3 - i, idx(BK, 3)); for (let i = 8; i < 16; i++) img.px(i, by - 3, RB[1]); grid(img, 16, by - 6, ['.lc', 'lbl', '.b.'], { l: GBL(1), b: GBL(0), c: GBL(2) });
  return []; });
const GBL = (k) => [OB[2], OB[3], OB[4]][k];

// 33 a reliquary on a pillar: a house-shaped chasse seen along its long side (a box of bone plaques carved as three blind arches on little
//    colonnettes, the roof one sloped band of scale-cut plaques under a crest of knuckle ends, a small bronze bell as the finial at its right
//    end, dull bronze strips along its edges) on a short tufa pillar; no lock, no gilt
const chassePillar = () => mk(34, 58, (img) => {
  const yb = 57, X = 3, W = 28;
  tufa(img, 7, yb - 5, 20, 6, { seed: 14, band: 3 }); tufa(img, 11, 24, 12, yb - 29, { seed: 15, band: 5 }); tufa(img, 6, 21, 22, 4, { pick: false, seed: 16 });
  // the box: two feet, a body of bone plaques (box-lit) with three blind arches sunk in it, colonnettes between, bronze sill and corners
  for (const x of [X + 2, X + W - 4]) { img.px(x, 20, BZ[2]); img.px(x + 1, 20, BZ[3]); }
  for (let j = 10; j < 20; j++) for (let i = X; i < X + W; i++) img.px(i, j, i === X ? BZ[2] : i === X + W - 1 ? BZ[3] : j === 19 ? BZ[2] : idx(OB, 2 + (i > X + W - 4 ? 1 : 0)));
  for (let k = 0; k < 3; k++) { const a = X + 3 + k * 8, cut = [2, 1, 0, 0, 0, 0, 0];
    for (let j = 12; j < 19; j++) { const c = cut[j - 12]; for (let i = a + c; i < a + 6 - c; i++) img.px(i, j, j < 14 || i === a ? OB[0] : OB[1]); }
    for (const [i, j] of [[a + 1, 12], [a, 13], [a - 1, 14], [a + 2, 11], [a + 3, 11]]) img.px(i, j, i < a + 3 ? OB[2] : OB[3]); for (const [i, j] of [[a + 4, 12], [a + 5, 13], [a + 6, 14]]) img.px(i, j, OB[3]);
    for (let j = 15; j < 19; j++) { img.px(a - 1, j, OB[1]); img.px(a + 6, j, OB[3]); } }
  for (let i = X + 1; i < X + W - 1; i++) img.px(i, 10, BZ[i > X + W - 8 ? 3 : 2]);
  // the roof: one sloped band (its eave forward and low, its ridge back and high), two courses of scale-cut plaques (each course a lit
  // row over a row of round-ended plaques with dark joints between), bronze along the eave
  for (let j = 0; j < 5; j++) { const y = 9 - j, l = X - 1 + Math.round(j * 0.6), r = X + W + 1 - Math.round(j * 0.6), c = (j - 1) >> 1, lo = ((j - 1) & 1) === 0;
    for (let i = l; i < r; i++) img.px(i, y, j === 0 ? BZ[i > r - 8 ? 3 : 2] : lo && (i + c * 2) % 4 === 0 ? OB[0] : idx(OB, 2 + (lo ? 0 : 1) - (i < l + 2 ? 1 : 0))); }
  // the crest along the ridge: knuckle ends in a row, each rounded and lit on its upper right, a dark gap between
  for (let i = X + 2; i < X + W - 4; i += 4) grid(img, i, 2, ['.lc', 'sbl'], { s: OB[1], b: OB[2], l: OB[3], c: OB[4] });
  // the bell finial at the ridge's right end: a loop, a body, a flared lip
  const bx_ = X + W - 2; img.px(bx_, 0, BZ[3]); img.px(bx_ + 1, 0, BZ[3]); img.px(bx_, 1, BZ[2]); img.px(bx_ + 1, 1, BZ[4]); for (let i = -1; i <= 2; i++) img.px(bx_ + i, 2, BZ[i > 0 ? 3 : 2]); for (let i = -1; i <= 2; i++) img.px(bx_ + i, 3, BZ[i > 0 ? 4 : 2]);
  // soot from pilgrims' lamps on the pillar's capital
  for (const [x, y] of [[14, 22], [15, 22], [16, 23]]) on(img, x, y, TU[1]);
  return []; });

export const ITEMS = [
  item('sf_register_lectern', 'The register of the dead, seen from the front: an oak lectern on a cross foot, a chamfered post with two turned collars, the desk sloping toward us with a stop lip along its lower edge; the great book open on it against the lip (two page blocks 10 x 7 bowed up to the gutter, the leaves\' fore-edges at the sides, a clerk\'s lines as faint broken strokes) on dark calf boards with bronze corners, a ribbon over the lip, chained to an iron ring on the post', registerLectern),
  item('sf_pick_basket', "A fossor's pick and basket: a double-headed digging pick (a long point and a broad adze, rasterised square to its ash haft) leant head-up on the rim of a two-handled withy basket heaped with tufa spoil, gallery clay on the point", pickBasket),
  item('sf_tile_stack', 'Sealing tiles for the loculi: seven great square tiles stacked flat (their edges to us, 3 px thick, each a little out of line, a pale mortar crust over the dark fired core), two more leant face-on against the wall (near-square, blotchy fired faces, a corner chipped off each, a finger-swiped mark), a broken one in front', tileStack),
  item('sf_mortar_tub', 'A mortar trough: an oak trough with sloping ends and iron corner straps on two skids, heaped with lime mortar (held down, a furrow where the trowel works), a pointing trowel stuck in it, a shovel leant on its end with its blade on the floor', mortarTub),
  item('sf_painter_trestle', "The fresco painter's stool: a low trestle bench (seat 21) with jars of ochre, green earth and madder, a tall jar of brushes, a palette board with dabs; a stave bucket of lime wash with a stirring stick under it, splashes on plank and legs", painterTrestle),
  item('sf_step_ladder', 'The loculi ladder: a tall oak step-ladder (platform at 80) with treads every 9 px, back legs and a spreader rope, a tool tray with a mallet and chisel hung on the back legs, a cold clay lamp left on the platform', stepLadder),
  item('sf_pilgrim_rest', "A pilgrim's rest: a pick-dressed tufa seat block (18) with a pilgrim's staff (60) leant on its corner (a knob, an iron ferrule), a gourd hanging on a cord under the knob, a leather scrip hung on it by its strap, a broad hat of dark felt with a scallop badge on the block", pilgrimRest),
  item('sf_chasse_pillar', 'A reliquary on a pillar: a house-shaped chasse seen along its long side (28 x 18, crest at 55): a box of bone plaques carved as three blind arches on colonnettes, the roof one sloped band of scale-cut plaques under a crest of knuckle ends, a small bronze bell as the finial at its right end, dull bronze strips along its edges, on a short tufa pillar with a capital block; no lock, no gilt', chassePillar),
];
