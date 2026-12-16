// The Ossuary Catacombs scenery, FLOOR builder, part d: the fossores, the painters, the pilgrims (roster in _scenery_a.mjs).
// Madder (carpetPool) only on a painter's pot high on the bench, never within 12 px of the floor; no flame anywhere here.
import { mk, item, shape, cy, tufa, heap, longBone, clayLamp, post, beam, pole, cord, withy, stone, stain, down, on, run, grid,
  H, cl, idx, TU, OB, CL, DP, BZ, VG, WD, BK, I, HL, RU, BT, RB, RG, LM, CRM, MB, DT, TF, LS, FS, CPP, SH, AS } from './_scenery_kit.mjs';

// a slanted slab between two points along its top edge, `th` thick, lit along the top, shaded underneath (rasterised at its angle)
function slab(img, x0, y0, x1, y1, th, R, b) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2;
  for (let s = 0; s <= n; s++) { const t = s / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t); for (let j = 0; j < th; j++) img.px(x, y + j, idx(R, b + (j === 0 ? 2 : j === th - 1 ? -1 : 0))); } }

// 26 the register of the dead: an oak lectern on a cross foot, its sloped desk (38) carrying a great closed book chained to the post
const registerLectern = () => mk(30, 49, (img) => {
  const yb = 48, cx = 14;
  // the cross foot: a sole beam with a short foot block at each end, the post's stub mortised into it
  beam(img, 3, yb - 3, 23, 3, WD, 2, { seed: 3 }); post(img, 2, yb - 1, 4, 2, WD, 2); post(img, 22, yb - 1, 5, 2, WD, 2);
  for (const [x, y] of [[cx - 4, yb - 4], [cx + 4, yb - 4]]) { img.px(x, y, WD[3]); img.px(x + 1, y, WD[4]); }
  // the post, chamfered, with a turned collar under the desk and a ring for the chain
  post(img, cx - 2, 16, 5, yb - 19, WD, 2, { seed: 4 }); for (let j = 16; j < yb - 3; j++) img.px(cx - 2, j, WD[1]);
  for (const y of [15, 30]) for (let i = -3; i <= 3; i++) { img.px(cx + i, y, WD[i > 0 ? 4 : 3]); img.px(cx + i, y + 1, WD[1]); }
  img.px(cx + 3, 24, I[3]); img.px(cx + 4, 23, I[4]); img.px(cx + 4, 25, I[2]); img.px(cx + 5, 24, I[3]);
  // the desk: a board sloping down to the left on two bearers, a book-stop lip at its foot
  slab(img, 3, 13, 27, 5, 3, WD, 2); for (let j = 0; j < 4; j++) img.px(2, 11 + j, WD[j === 0 ? 4 : 2]); post(img, cx - 3, 12, 7, 3, WD, 1, { top: false });
  // the book: a great closed register lying on the slope, dark calf over boards, bronze corners and two clasps, the page edges a pale band
  slab(img, 4, 9, 25, 2, 4, BT, 2); slab(img, 5, 11, 24, 5, 1, CRM, 0);
  for (const [x, y] of [[4, 9], [5, 9], [24, 2], [25, 2], [24, 3]]) img.px(x, y, BZ[3]); for (const [x, y] of [[12, 7], [13, 7], [18, 5], [19, 5]]) { img.px(x, y, BZ[4]); img.px(x, y + 1, BZ[2]); }
  // the chain: links from the book's lower board down to the ring on the post
  for (let k = 0; k < 6; k++) { const x = Math.round(9 + k * 1.2), y = 14 + k * 2; img.px(x, y, I[k % 2 ? 3 : 4]); if (k % 2 === 0) img.px(x + 1, y, I[2]); }
  for (const [x, y] of [[15, 26], [16, 25], [17, 24]]) img.px(x, y, I[3]);
  return []; });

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

// 28 sealing tiles: great square tiles stacked flat (their edges to us), two leant on the stack with their faces showing, a broken one
const tileStack = () => mk(48, 29, (img) => {
  const yb = 28;
  // the stack: nine tiles 2 px thick each, each a little out of line, the top edge of every tile lit
  for (let k = 0; k < 9; k++) { const y = yb - 2 - k * 2, off = Math.round((H(k, 1, 3) - 0.5) * 3); for (let i = 0; i < 22; i++) { const x = 2 + off + i; img.px(x, y, idx(FS, 3 + (i > 17 ? 1 : 0) + 1)); img.px(x, y + 1, idx(FS, 2 + (i > 17 ? 1 : 0))); } }
  // the two leant tiles: square faces tilted against the stack's right end, a round maker's stamp (no letters) and the finger-swept arcs
  for (const [ax, lean, b] of [[33, 9, 2], [26, 7, 3]]) { const top = yb - 22, pts = [[ax, yb], [ax + 18, yb], [ax + 18 - lean, top], [ax - lean, top]];
    img.poly(pts, (x, y) => idx(FS, b + (y < top + 2 ? 1 : 0) + (x > ax + 15 - (yb - y) * lean / 22 ? 1 : 0) - (y > yb - 2 ? 1 : 0)));
    if (b === 3) { const sx = ax + 6, sy = yb - 9; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.hypot(i, j) < 2.4 && Math.hypot(i, j) > 1.2) img.px(sx + i - Math.round((yb - sy - j) * 0.3), sy + j, FS[2]);
      for (let k = 0; k < 7; k++) { img.px(ax + 9 + k - Math.round((14 - Math.sin(k / 2) * 2) * 0.3), yb - 16 + Math.round(Math.sin(k / 2) * 2), FS[2]); } } }
  // mortar crusts on the old tiles' edges, a broken tile on the floor in front
  for (const [x, y] of [[4, yb - 6], [5, yb - 6], [12, yb - 12], [13, yb - 12], [20, yb - 16]]) on(img, x, y, LM[0]);
  img.poly([[0, 28], [9, 28], [8, 26], [3, 25]], (x, y) => idx(FS, 3 + (y < 27 ? 1 : 0)));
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
  // the hawk: a square board on a handle, leant on the trough's right end
  img.poly([[44, 7], [53, 9], [50, 20], [42, 18]], (x, y) => idx(WD, 3 + (y < 10 ? 1 : 0) - (x < 44 ? 1 : 0))); pole(img, 47, 15, 48, 27, WD, 2, 1);
  for (const [x, y] of [[46, 10], [47, 10], [49, 12]]) on(img, x, y, LM[1]);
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
  shape(img, (s) => { s.ell(24.5, 10, 2, 2, 1); s.ell(25, 15.5, 3, 3.2, 1); }, { 1: { R: LS, b: 3, mode: 'ball' } }); img.px(24, 12, RB[1]); img.px(25, 12, RB[2]); img.px(23, 8, RB[2]);
  // the scrip: a leather satchel hung on the staff by its strap, a flap, a buckle
  cord(img, 25, 20, 27, 27, BT, 2); cord(img, 25, 20, 23, 28, BT, 2);
  img.poly([[20, 28], [30, 28], [31, 36], [21, 37]], (x, y) => idx(BT, 2 + (y < 30 ? 1 : 0) + (x > 28 ? 1 : 0))); for (let i = 21; i < 31; i++) img.px(i, 31, BT[1]); img.px(25, 32, BZ[4]); img.px(26, 32, BZ[3]);
  // the seat block
  tufa(img, 1, by, 23, 18, { seed: 25, band: 4 });
  // the broad hat on the block: a wide brim, a low crown, the brim turned up at the front with a scallop shell badge
  for (let i = 0; i < 16; i++) { img.px(4 + i, by - 1, idx(SH, 1 + (i > 11 ? 1 : 0))); img.px(4 + i, by - 2, idx(SH, 1 + (i > 11 ? 1 : 0) + (i === 0 || i === 15 ? 0 : 0))); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) img.px(8 + i, by - 3 - j, idx(SH, 1 + (j === 3 ? 1 : 0) + (i > 5 ? 1 : 0) - (i === 0 ? 1 : 0)));
  for (let i = 0; i < 3; i++) img.px(17 + i, by - 3 - i, idx(SH, 2)); grid(img, 16, by - 6, ['.lc', 'lbl', '.b.'], { l: GBL(1), b: GBL(0), c: GBL(2) });
  return []; });
const GBL = (k) => [OB[2], OB[3], OB[4]][k];

// 33 a reliquary on a pillar: a house-shaped chasse of bone plaques in dull bronze strips (an arcade on its wall, scale plaques on its roof,
//    a ridge cresting ending in two little bells) on a short tufa pillar
const chassePillar = () => mk(26, 57, (img) => {
  const yb = 56, cx = 13;
  tufa(img, 3, yb - 5, 20, 6, { seed: 14, band: 3 }); tufa(img, 7, 22, 12, yb - 27, { seed: 15, band: 5 }); tufa(img, 4, 19, 18, 4, { pick: false, seed: 16 });
  // the chasse: feet, the wall of three arched bone plaques framed in bronze, the roof of scale-cut plaques, the ridge cresting
  for (const x of [6, 18]) { img.px(x, 18, BZ[2]); img.px(x + 1, 18, BZ[3]); }
  for (let j = 10; j < 18; j++) for (let i = 5; i < 21; i++) { const p = (i - 5) % 5, edge = j === 10 || j === 17 || p === 0 || i === 20; if (edge) { img.px(i, j, BZ[j === 10 ? 4 : i === 20 ? 3 : 2]); continue; }
    const arch = j < 13 && Math.abs(p - 2.5) > (j - 10) * 0.9 + 0.6; img.px(i, j, arch ? OB[1] : j > 15 ? OB[1] : idx(OB, 2 + (p >= 3 ? 1 : 0))); }
  for (let j = 5; j < 10; j++) { const inset = 10 - j; for (let i = 4 + inset; i < 22 - inset; i++) { const sc = ((i + (j % 2) * 2) % 4 === 0); img.px(i, j, j === 5 ? BZ[3] : sc ? OB[1] : idx(OB, 2 + (i > 15 ? 1 : 0))); } }
  for (let i = 4; i < 22; i++) img.px(i, 9, BZ[i > 16 ? 4 : 3]);
  for (let i = 9; i < 17; i++) { img.px(i, 4, BZ[(i % 2) ? 3 : 4]); if (i % 2) img.px(i, 3, BZ[3]); }
  for (const bx of [8, 17]) { img.px(bx, 2, BZ[3]); img.px(bx, 3, BZ[3]); img.px(bx - 1, 4, BZ[2]); img.px(bx + 1, 4, BZ[4]); img.px(bx, 4, BZ[3]); img.px(bx, 1, BZ[4]); }
  // soot from pilgrims' lamps on the pillar's capital, wear on the plinth
  for (const [x, y] of [[10, 20], [11, 20], [12, 21]]) on(img, x, y, TU[1]);
  return []; });

export const ITEMS = [
  item('sf_register_lectern', 'The register of the dead: an oak lectern on a cross foot, a chamfered post with a turned collar, its sloped desk (high edge 43) carrying a great closed book in dark calf with bronze corners and clasps, chained to an iron ring on the post', registerLectern),
  item('sf_pick_basket', "A fossor's pick and basket: a double-headed digging pick (a long point and a broad adze, rasterised square to its ash haft) leant head-up on the rim of a two-handled withy basket heaped with tufa spoil, gallery clay on the point", pickBasket),
  item('sf_tile_stack', 'Sealing tiles for the loculi: nine great square tiles stacked flat (their edges to us, each a little out of line, mortar crusts on the old ones), two leant on the stack with their faces showing (a round maker\'s stamp without letters, finger-swept arcs), a broken one on the floor', tileStack),
  item('sf_mortar_tub', 'A mortar trough: an oak trough with sloping ends and iron corner straps on two skids, heaped with lime mortar (held down, a furrow where the trowel works), a pointing trowel stuck in it, a hawk leant on its end', mortarTub),
  item('sf_painter_trestle', "The fresco painter's stool: a low trestle bench (seat 21) with jars of ochre, green earth and madder, a tall jar of brushes, a palette board with dabs; a stave bucket of lime wash with a stirring stick under it, splashes on plank and legs", painterTrestle),
  item('sf_step_ladder', 'The loculi ladder: a tall oak step-ladder (platform at 80) with treads every 9 px, back legs and a spreader rope, a tool tray with a mallet and chisel hung on the back legs, a cold clay lamp left on the platform', stepLadder),
  item('sf_pilgrim_rest', "A pilgrim's rest: a pick-dressed tufa seat block (18) with a pilgrim's staff (60) leant on its corner (a knob, an iron ferrule), a gourd tied under the knob, a leather scrip hung on it by its strap, a broad hat with a scallop badge on the block", pilgrimRest),
  item('sf_chasse_pillar', 'A reliquary on a pillar: a house-shaped chasse (ridge at 54) of bone plaques framed in dull bronze strips (an arcade of three plaques on its wall, scale-cut plaques on its roof, a ridge cresting ending in two little bells) on a short tufa pillar with a capital block; no lock', chassePillar),
];
