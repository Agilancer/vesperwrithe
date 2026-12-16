// The Ossuary Catacombs scenery: FRONT-layer pieces, low things drawn over Straker on the walking line (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// All under 24 px: broken sealing tiles, lamp sherds in a spill of oil, a fall of tufa, a drift of small bones (no skull), a fallen closing slab, flakes
// of fresco, the shorers' offcuts. Nothing red on the walking line, nothing that reads as a pickup.
import { mk, front, over, block, bolt, nail, rope, solid, segD, circD, ellD, longBone, knob, vertebra, phalanx, shade, step, H, idx, cl, OL, TF, BO, CY, MB, PL,
  BZ, I, WD, BK, DP, HL, DT, LF, CR, EA, LM } from './_scenery_kit2.mjs';

// a flat-faced fragment: every pixel inside the polygon pts, its top edge lit (+hi), its east edge +1, its foot and west edge -1, the face b
const inPoly = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const frag = (img, pts, R, b, o = {}) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), T = (x, y) => inPoly(pts, x + 0.5, y + 0.5);
  for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) for (let x = Math.floor(Math.min(...xs)); x <= Math.ceil(Math.max(...xs)); x++) { if (!T(x, y)) continue; let t = b;
    if (!T(x, y - 1)) t += o.hi ?? 2; else if (!T(x + 1, y)) t += 1; else if (!T(x, y + 1) || !T(x - 1, y)) t -= 1; else if (o.face) t = o.face(x, y, t) ?? t; img.px(x, y, idx(R, t)); } };
// a level stain on the floor: a flat lens 2 px tall darkening what it lies under (or the air), its near edge lighter
const stain = (img, x0, x1, y, c0, c1) => { for (let x = x0; x <= x1; x++) { const e = Math.min(x - x0, x1 - x); img.px(x, y, e < 2 ? c1 : c0); if (e > 2) img.px(x, y - 1, c1); } };

// ------------------------------------------------------------ sx_tile_shards
// broken sealing tiles from a robbed loculus: three big flat shards lying, one leaning on the others with its broken edge up, mortar crust still on
// them, a scatter of small chips and grit
const tileShards = () => mk(44, 16, (img) => {
  const TL = [DT[0], DT[1], CY[1], CY[2], CY[3], DT[4]];
  // a tile lying: its top face in steep perspective (lit), its broken front edge, a jagged end
  const lying = (x0, x1, y, j) => { for (let x = x0; x <= x1; x++) { const top = y + (H(x >> 1, j, 5) > 0.7 && (x === x0 || x === x1 || x - x0 < 2) ? 1 : 0); for (let yy = top; yy <= y + 3; yy++) img.px(x, yy, idx(TL, yy === top ? 4 : yy === top + 1 ? 3 : yy === y + 3 ? 1 : 2)); } };
  lying(3, 19, 10, 1); lying(23, 39, 10, 2);
  // a tile leaning on the others: a plate 3 px thick rising to the east, its broken top edge lit
  for (let x = 12; x <= 23; x++) { const yb = Math.round(13 - (x - 12) * 0.62), th = x > 20 ? 4 - (x - 20) : 4; for (let k = 0; k < Math.max(2, th); k++) img.px(x, yb - k, idx(TL, k === th - 1 || k === 1 && th <= 2 ? 4 : k === 0 ? 1 : 2)); }
  for (const [x, y] of [[13, 8], [14, 7], [15, 7]]) img.px(x, y, TL[3]);
  for (const [x, y, w] of [[16, 8, 3], [23, 5, 2], [7, 11, 3], [31, 11, 2]]) for (let i = 0; i < w; i++) { img.px(x + i, y, LM[1]); }
  for (const [x, w] of [[1, 2], [31, 2], [41, 2]]) { img.px(x, 14, CY[1]); img.px(x + 1, 14, CY[2]); img.px(x, 13, CY[2]); }
  for (let x = 2; x <= 41; x++) if (!img.a(x, 15) && H(x >> 1, 1, 7) > 0.4) img.px(x, 15, TF[2]);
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
// a lettered closing slab fallen from its loculus and broken in two: the long piece lying flat (its top face and lit edge), the short piece fallen
// against it on its edge, the scratched letters showing on it; marble grit at the break
const slabBroken = () => mk(54, 16, (img) => {
  // the long piece lying: its top face in steep perspective (3 rows), its front edge (4 rows)
  for (let x = 3; x <= 33; x++) { const br = x > 30 ? (x - 30) : 0; for (let y = 8 + br; y <= 14; y++) { let c = y <= 10 ? (y === 8 + br ? MB[4] : MB[3]) : y === 14 ? MB[0] : MB[2]; if (x === 3) c = y <= 10 ? MB[2] : MB[1]; img.px(x, y, c); } }
  for (const [x, y] of [[9, 12], [10, 12], [19, 12], [20, 13], [27, 12]]) img.px(x, y, MB[1]);
  // the short piece on its edge, leaning west against the long one: its face toward us, lettered
  frag(img, [[31, 14], [34, 3], [48, 4], [50, 14]], MB, 2, { face: (x, y, t) => t });
  for (const [x, y] of [[37, 6], [37, 7], [38, 8], [41, 6], [42, 7], [45, 7], [45, 8], [46, 6], [38, 11], [39, 11], [43, 10], [44, 11], [47, 11]]) img.px(x, y, MB[0]);
  for (const [x, y] of [[36, 9], [43, 9]]) { img.px(x, y, MB[3]); img.px(x + 1, y, MB[3]); }
  for (const [x, y] of [[51, 13], [52, 13], [29, 14], [1, 14], [2, 14]]) img.px(x, y, MB[2]);
  return []; });

// ------------------------------------------------------------ sx_plaster_flakes
// flakes of fallen fresco plaster lying where they dropped from the wall: their painted faces up (faded ochre, a band of faded green), their broken
// white edges and backs, dust
const PFL = [DT[1], PL[1], PL[2], PL[3], PL[4]];
const plasterFlakes = () => mk(40, 10, (img) => {
  frag(img, [[2, 8], [4, 5], [11, 4], [13, 8]], PFL, 2, { hi: 1, face: (x, y, t) => (y === 5 ? t : x > 8 ? t - 1 : t) });
  for (let x = 5; x <= 10; x++) over(img, x, 6, LF[1]);
  frag(img, [[15, 8], [17, 3], [24, 4], [27, 8]], PFL, 2, { hi: 1, face: (x, y, t) => ((x + y) % 7 < 2 ? t - 1 : t) });
  for (let x = 18; x <= 24; x++) if (img.a(x, 5)) over(img, x, 5, DT[3]);
  frag(img, [[29, 8], [31, 6], [36, 6], [38, 8]], PFL, 1, { hi: 1 });
  for (const [x, y] of [[13, 8], [14, 8], [27, 7], [28, 7], [6, 3], [7, 3]]) { img.px(x, y, PL[2]); }
  for (let x = 1; x <= 38; x++) if (H(x >> 1, 4, 31) > 0.45) img.px(x, 9, DT[1]);
  return []; });

// ------------------------------------------------------------ sx_shoring_offcuts
// the shorers' offcuts: two sawn ends of oak props lying (their cut ends toward us, the year rings showing), a wedge, chips and a bent nail
const shoringOffcuts = () => mk(46, 16, (img) => {
  const endGrain = (cx, cy, r) => solid(img, (X, Y) => circD(X, Y, cx, cy, r), WD, 3, { box: [cx - r - 1, cy - r - 1, cx + r + 1, cy + r + 1], hw: 1.2, crown: 0.75,
    tone: (x, y, t, l, e) => { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (e > 0.34) return t; return Math.floor(d * 0.9) % 2 ? 3 : 4; } });
  // a log lying along the floor, its sawn end toward the east
  for (let x = 4; x <= 22; x++) for (let y = 6; y <= 14; y++) { const u = (y - 6) / 8; let t = 2 + (u < 0.25 ? 1 : u > 0.8 ? -1 : 0); if (H(x >> 2, y, 41) > 0.82) t -= 1; img.px(x, y, idx(WD, t)); }
  for (let y = 6; y <= 14; y++) img.px(4, y, WD[1]);
  endGrain(23, 10.5, 4.6);
  // a second, smaller, end-on in front
  endGrain(32, 11.5, 3.4);
  // a wedge
  frag(img, [[36, 14], [42, 10], [43, 14]], WD, 3);
  // chips and the bent nail
  for (const [x, y] of [[2, 14], [9, 15], [28, 15], [44, 15]]) { img.px(x, y, WD[4]); img.px(x + 1, y, WD[3]); }
  img.px(14, 5, I[3]); img.px(15, 5, I[2]); img.px(16, 4, I[3]); img.px(17, 4, I[4]);
  return []; });

export const ITEMS = [
  front('sx_tile_shards', 'Broken sealing tiles from a robbed loculus: big flat shards lying and one leaning with its broken edge up, mortar crust still on them, chips and grit', tileShards),
  front('sx_lamp_sherds', 'A clay lamp dropped and broken: half its body whole with its nozzle and dark wick, the snapped ring handle, a sherd of the discus, the oil spread level in a dark lens', lampSherds),
  front('sx_tufa_fall', 'A fall of tufa from the gallery roof: a big pick-tooled block landed on its side, two smaller, crumbs and a spill of grit', tufaFall),
  front('sx_bone_drift', 'Small bones drifted against the gallery foot from a burst niche: ribs lying in curves, vertebrae, an arm bone, finger and toe bones; no skull', boneDrift),
  front('sx_slab_broken', 'A lettered closing slab fallen and broken in two: the long piece lying flat, the short piece fallen against it on its edge with its scratched letters showing, grit at the break', slabBroken),
  front('sx_plaster_flakes', 'Flakes of fallen fresco plaster lying painted face up, faded ochre and a band of faded green, their broken white edges, dust', plasterFlakes),
  front('sx_shoring_offcuts', 'The shorers\' offcuts: a sawn oak prop end lying with its year rings toward us, a smaller one end-on, a wedge, chips and a bent nail', shoringOffcuts),
];
