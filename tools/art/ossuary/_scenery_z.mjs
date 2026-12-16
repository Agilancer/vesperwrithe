// The Ossuary Catacombs scenery: FRONT-layer pieces, low things drawn over Straker on the walking line (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// All under 24 px: broken sealing tiles, lamp sherds in a spill of oil, a fall of tufa, a drift of small bones (no skull), a fallen closing slab, flakes
// of fresco, the shorers' offcuts. Nothing red on the walking line, nothing that reads as a pickup.
import { mk, front, over, block, board, bolt, nail, rope, solid, segD, circD, ellD, longBone, knob, vertebra, phalanx, shade, step, H, idx, cl, OL, TF, BO, CY, MB, PL,
  BZ, I, WD, BK, DP, HL, DT, LF, CR, EA, LM } from './_scenery_kit2.mjs';

// a flat-faced fragment: every pixel inside the polygon pts, its top edge lit (+hi), its east edge +1, its foot and west edge -1, the face b
const inPoly = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const frag = (img, pts, R, b, o = {}) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), T = (x, y) => inPoly(pts, x + 0.5, y + 0.5);
  for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) for (let x = Math.floor(Math.min(...xs)); x <= Math.ceil(Math.max(...xs)); x++) { if (!T(x, y)) continue; let t = b;
    if (!T(x, y - 1)) t += o.hi ?? 2; else if (!T(x + 1, y)) t += 1; else if (!T(x, y + 1) || !T(x - 1, y)) t -= 1; else if (o.face) t = o.face(x, y, t) ?? t; img.px(x, y, idx(R, t)); } };
// a level stain on the floor: a flat lens 2 px tall darkening what it lies under (or the air), its near edge lighter
const stain = (img, x0, x1, y, c0, c1) => { for (let x = x0; x <= x1; x++) { const e = Math.min(x - x0, x1 - x); img.px(x, y, e < 2 ? c1 : c0); if (e > 2) img.px(x, y - 1, c1); } };

// a plate seen on its edge: its top line from (x0, y0) to (x1, y1), th px thick straight down; fn(x, r, end) gives each pixel's colour (r the row
// down from the top face, end true at either end column); o.jag(r) and o.jagR(r) nibble the ends (a broken end steps in, row by row)
const plate = (img, x0, y0, x1, y1, th, fn, o = {}) => { for (let x = x0; x <= x1; x++) { const top = Math.round(y0 + (y1 - y0) * (x - x0) / Math.max(1, x1 - x0));
  for (let r = 0; r < th; r++) { if (o.jag && x < x0 + o.jag(r)) continue; if (o.jagR && x > x1 - o.jagR(r)) continue; const end = x === x0 + (o.jag ? o.jag(r) : 0) || x === x1 - (o.jagR ? o.jagR(r) : 0); img.px(x, top + r, fn(x, r, end, top)); } } };

// ------------------------------------------------------------ sx_tile_shards
// broken sealing tiles from a robbed loculus: square tiles broken into angular shards, lying on their edges in a little heap (a dark fired core
// between the skins), one tipped up on its broken end showing its face; a pale crust of mortar on them, chips and grit
const tileShards = () => mk(46, 17, (img) => {
  // a sealing tile on its edge: fired skin top and foot, the dark reduced core between, the broken east end lit; a pale crust of mortar on its top
  const TL = [DT[0], DT[1], CY[1], CY[2], CY[3]];
  const tile = (x0, y0, x1, y1, th, crust, o = {}) => { plate(img, x0, y0, x1, y1, th, (x, r, end) => (end && x > (x0 + x1) / 2 ? TL[r === th - 1 ? 2 : 3] : r === 0 ? TL[4] : r === th - 1 ? TL[2] : TL[1]), o);
    for (const [a, b] of crust) for (let x = a; x <= b; x++) { const top = Math.round(y0 + (y1 - y0) * (x - x0) / Math.max(1, x1 - x0)); img.px(x, top - 1, x === b ? LM[2] : LM[1]); } };
  tile(2, 12, 12, 12, 3, [[4, 8]], { jagR: (r) => [0, 1, 3][r] });
  tile(15, 12, 23, 12, 3, [[19, 22]], { jag: (r) => [2, 1, 0][r] });
  tile(7, 9, 18, 9, 3, [[9, 12]], { jag: (r) => [0, 0, 1][r], jagR: (r) => [2, 0, 1][r] });
  tile(24, 9, 34, 12, 3, [[27, 30]], { jagR: (r) => [0, 1, 2][r] });
  // a shard lying tipped up on its broken end: its square face (crusted with mortar along the top), its thickness a dark band on the east
  frag(img, [[36, 15], [36, 10], [39, 8], [43, 9], [43, 15]], TL, 2, { hi: 2, face: (x, y, t) => (x + y > 50 ? t + 1 : t) });
  for (const [x, y] of [[37, 8], [38, 8], [39, 7], [40, 7]]) img.px(x, y, x === 40 ? LM[2] : LM[1]);
  for (let y = 11; y <= 14; y++) { img.px(43, y, TL[1]); img.px(44, y, y === 11 ? TL[3] : TL[2]); }
  // chips and grit
  for (const [x, y] of [[13, 13], [33, 8]]) { img.px(x, y, TL[4]); img.px(x + 1, y, TL[3]); img.px(x, y + 1, TL[1]); img.px(x + 1, y + 1, TL[2]); }
  for (let x = 1; x <= 44; x++) if (!img.a(x, 15) && H(x >> 1, 1, 7) > 0.4) img.px(x, 15, TF[2]);
  return []; });

// ------------------------------------------------------------ sx_lamp_sherds
// a clay lamp dropped and broken: half its body still whole with its nozzle and its dark wick, the ring handle snapped off beside it, a sherd of the
// discus; the oil it held spread level on the floor in a dark lens
const lampSherds = () => mk(34, 11, (img) => {
  stain(img, 2, 30, 9, DT[0], DT[1]);
  solid(img, (X, Y) => Math.max(ellD(X, Y, 12, 7.6, 6, 2.8), X - 14.5), CY, 3, { box: [5, 4, 15, 10], hw: 1.4, crown: 0.75 });
  solid(img, (X, Y) => segD(X, Y, 6.5, 7, 3, 6.5) - 1.2, CY, 3, { box: [1, 4, 8, 9], hw: 1, crown: 0.75 });
  img.px(2, 6, DP[0]); img.px(3, 6, DP[1]); for (let y = 5; y <= 9; y++) { img.px(14, y, CY[1]); img.px(15, y, CY[0]); }
  img.px(9, 5, CY[1]); img.px(10, 5, CY[1]);
  frag(img, [[19, 9], [21, 6], [26, 6.5], [27, 9]], CY, 2); img.px(22, 7, CY[2]); img.px(23, 7, CY[1]);
  for (const [x, y] of [[29, 8], [30, 8], [29, 7]]) img.px(x, y, CY[x === 30 ? 3 : 2]);
  return []; });

// ------------------------------------------------------------ sx_tufa_fall
// a fall of tufa from the gallery roof: one big pick-tooled block landed on its side, two smaller, crumbs and a spill of grit and dust
const tufaFall = () => mk(48, 20, (img) => {
  const face = (x, y, t) => { const band = Math.floor((y + H(x >> 3, 5, 9) * 3) / 3), k = Math.floor((x + y * 0.8 + band * 2) / 3); return H(k, band, 9) > 0.75 && (x + y) % 3 ? t - 1 : t; };
  frag(img, [[10, 18], [12, 6], [16, 3], [29, 4], [32, 9], [31, 18]], TF, 3, { face });
  frag(img, [[2, 18], [3, 13], [7, 11], [12, 12], [13, 18]], TF, 2, { face });
  frag(img, [[30, 18], [32, 13], [39, 12], [42, 15], [41, 18]], TF, 3, { face });
  for (const [x, y] of [[44, 17], [6, 9], [35, 10]]) { img.px(x, y, TF[3]); img.px(x + 1, y, TF[4]); img.px(x, y + 1, TF[2]); img.px(x + 1, y + 1, TF[3]); }
  for (let x = 0; x <= 46; x++) if (!img.a(x, 18) && H(x >> 1, 2, 11) > 0.35) img.px(x, 18, TF[2]);
  for (let x = 1; x <= 46; x++) if (H(x >> 1, 3, 12) > 0.4) img.px(x, 19, TF[1]);
  shade(img, 10, 14, 22, 5, 1, (x, y) => x < 20 + (y - 14));
  return []; });

// ------------------------------------------------------------ sx_bone_drift
// small bones drifted against the gallery foot from a burst niche: ribs lying in curves, vertebrae, a scatter of finger and toe bones, a collarbone;
// no skull, nothing long
const boneDrift = () => mk(42, 12, (img) => {
  for (let x = 2; x <= 39; x++) if (H(x >> 1, 1, 21) > 0.3) img.px(x, 10, DT[1]);
  rope(img, [[4, 9], [8, 6.5], [13, 6], [17, 7.5]], { w: 2, R: BO, b: 2, lay: 99 }); rope(img, [[21, 9], [25, 6], [30, 5.5], [34, 7]], { w: 2, R: BO, b: 3, lay: 99 });
  rope(img, [[10, 9], [14, 8], [19, 8.5]], { w: 1, R: BO, b: 3, lay: 99 });
  vertebra(img, 16, 6, 0, { b: 2 }); vertebra(img, 33, 6, 0, { b: 3 });
  longBone(img, 25, 9, 32, 9.5, { w: 1.4, kind: 'arm', b: 2 });
  for (const [x, y, l] of [[3, 9, true], [9, 9, false], [21, 9, true], [37, 9, true], [39, 8, false]]) phalanx(img, x, y - (l ? 0 : 2), l, { b: 3 });
  return []; });

// ------------------------------------------------------------ sx_slab_broken
// a closing slab fallen from its loculus and broken in two: the long piece lying flat (its top face and lit edge), the short piece lying aslant with
// its broken end propped on the long one; worn strokes on it, no letters; marble grit at the break
const slabBroken = () => mk(54, 16, (img) => {
  // the long piece lying: its top face in steep perspective (3 rows), its front edge (4 rows)
  for (let x = 3; x <= 31; x++) { const br = x > 28 ? (x - 28) : 0; for (let y = 8 + br; y <= 14; y++) { let c = y <= 10 ? (y === 8 + br ? MB[4] : MB[3]) : y === 14 ? MB[0] : MB[2]; if (x === 3) c = y <= 10 ? MB[2] : MB[1]; img.px(x, y, c); } }
  for (const [x, y] of [[9, 12], [10, 12], [19, 12], [20, 13], [27, 12]]) img.px(x, y, MB[1]);
  // the short piece lying aslant (about 17 degrees), its broken west end propped on the long piece's end, its foot on the floor: top face, edge
  plate(img, 30, 5, 50, 10, 5, (x, r, end) => (end && x < 40 ? (r < 2 ? MB[3] : MB[1]) : r === 0 ? (x > 44 ? MB[4] : MB[3]) : r === 1 ? MB[3] : r === 4 ? MB[0] : MB[2]), { jag: (r) => [0, 1, 1, 2, 3][r], jagR: (r) => [3, 2, 1, 0, 0][r] });
  // worn strokes on its face, no letters
  for (const [x, y] of [[35, 7], [36, 7], [41, 8], [42, 9], [46, 10], [47, 10]]) img.px(x, y, MB[2]);
  for (const [x, y] of [[51, 14], [52, 14], [29, 14], [1, 14], [2, 14]]) img.px(x, y, MB[2]);
  return []; });

// ------------------------------------------------------------ sx_plaster_flakes
// flakes of fallen fresco plaster: thin flat angular plates lying painted face up (faded ochre, a line of faded green), their white broken edges
// under them, chips and dust
const plasterFlakes = () => mk(40, 11, (img) => {
  // a flake: a thin flat plate of plaster, its painted face (ochre, a faded green line) on top, its white broken edge under it, its east end lit
  const flake = (x0, y0, x1, y1, th, green, o) => plate(img, x0, y0, x1, y1, th, (x, r, end) => (r === th - 1 ? (end && x > x0 ? LM[2] : LM[1]) : r === 0 && green(x) ? LF[1] : r === 0 && x > (x0 + x1) / 2 ? PL[4] : PL[3]), o);
  flake(2, 6, 12, 6, 2, (x) => x >= 5 && x <= 8, { jag: (r) => [1, 0][r], jagR: (r) => [0, 2][r] });
  flake(14, 4, 24, 7, 3, (x) => x >= 17 && x <= 19, { jag: (r) => [0, 1, 2][r], jagR: (r) => [2, 1, 0][r] });
  flake(27, 7, 34, 7, 2, () => false, { jagR: (r) => [1, 0][r] });
  for (const [x, y] of [[13, 8], [26, 9], [36, 8]]) { img.px(x, y, LM[2]); img.px(x + 1, y, LM[1]); }
  for (let x = 1; x <= 38; x++) if (!img.a(x, 9) && H(x >> 1, 4, 31) > 0.45) img.px(x, 9, DT[1]);
  return []; });

// ------------------------------------------------------------ sx_shoring_offcuts
// the shorers' offcuts: a length of squared oak prop lying with its ends cut square, a short block on end with its flat sawn end and two checks, a
// wedge, chips and a bent nail
const shoringOffcuts = () => mk(46, 16, (img) => {
  // a length of squared prop lying along the floor: its side grain, a check along it, both ends cut square (the east one lit)
  board(img, 3, 8, 18, 7, WD, 2, { seed: 44 }); for (let y = 8; y <= 14; y++) { img.px(3, y, WD[1]); img.px(20, y, y === 8 ? WD[4] : WD[3]); }
  for (let x = 8; x <= 13; x++) img.px(x, 11, WD[1]);
  // a short block on end, its sawn end toward us: the end flat (one tone, lit top and east), two checks; its top face above it
  for (let x = 23; x <= 31; x++) for (let y = 5; y <= 6; y++) img.px(x + (y === 5 ? 1 : 0), y, y === 5 ? WD[4] : WD[3]);
  for (let x = 23; x <= 31; x++) for (let y = 7; y <= 14; y++) img.px(x, y, y === 7 ? WD[4] : x === 31 ? WD[4] : x === 23 || y === 14 ? WD[2] : WD[3]);
  img.px(32, 6, WD[3]); for (let y = 6; y <= 13; y++) img.px(32, y, WD[2]);
  for (const [x, y] of [[26, 7], [26, 8], [27, 9], [31, 11], [30, 11]]) img.px(x, y, WD[1]);
  // a wedge
  frag(img, [[35, 14], [42, 10], [43, 14]], WD, 3);
  // chips and the bent nail
  for (const [x, y] of [[1, 14], [21, 14], [44, 14]]) { img.px(x, y, WD[4]); img.px(x + 1, y, WD[3]); }
  img.px(14, 7, I[3]); img.px(15, 7, I[2]); img.px(16, 6, I[3]); img.px(17, 6, I[4]);
  return []; });

export const ITEMS = [
  front('sx_tile_shards', 'Broken sealing tiles from a robbed loculus: square tiles broken into angular shards lying on their edges in a little heap (a dark fired core between their skins), one tipped up on its broken end, a pale mortar crust on them, chips and grit', tileShards),
  front('sx_lamp_sherds', 'A clay lamp dropped and broken: half its body whole with its nozzle and dark wick, the snapped ring handle, a sherd of the discus, the oil spread level in a dark lens', lampSherds),
  front('sx_tufa_fall', 'A fall of tufa from the gallery roof: a big pick-tooled block landed on its side, two smaller, crumbs and a spill of grit', tufaFall),
  front('sx_bone_drift', 'Small bones drifted against the gallery foot from a burst niche: ribs lying in curves, vertebrae, an arm bone, finger and toe bones; no skull', boneDrift),
  front('sx_slab_broken', 'A closing slab fallen and broken in two: the long piece lying flat, the short piece lying aslant with its broken end propped on it, worn strokes on its face, grit at the break', slabBroken),
  front('sx_plaster_flakes', 'Flakes of fallen fresco plaster: thin flat angular plates lying painted face up in faded ochre with a line of faded green, their white broken edges, chips and dust', plasterFlakes),
  front('sx_shoring_offcuts', 'The shorers\' offcuts: a length of squared oak prop lying with its ends cut square, a short block on end with its flat sawn end and two checks, a wedge, chips and a bent nail', shoringOffcuts),
];
