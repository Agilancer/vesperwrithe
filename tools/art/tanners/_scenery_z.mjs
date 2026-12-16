// Tanners' Steps scenery: FRONT-layer pieces (sx_, at 'floor', layer 'front', drawn over him, at most 40 tall; roster in _scenery_w.mjs).
// Kit: _scenery_kit2.mjs. All low (9 to 16 px), dark enough not to fight him, nothing gold or bright on the walking line.
import { mk, item, over, redye, blob, Shape, board, pole, bar, block, bolt, ring, path, rope, twine, crust, hide, shade, step,
  H, idx, cl, OL, WD, EA, BK, I, CP, CPP, GL, PL, GD, ST, LS, LM, FL, GR, LF, HL, DP, FC, GB, RB, RG, BN, DT, ZR, LE } from './_scenery_kit2.mjs';
const front = (k, title, paint) => item(k, title, 'floor', paint, { layer: 'front' });

// a mound mask: profile(x) gives its height over the foot row; returns a test
const mound = (x0, x1, foot, prof) => (x, y) => x >= x0 && x <= x1 && y <= foot && y > foot - prof(x);

// ------------------------------------------------------------ sx_bark_heap
// spent tanbark dumped from a pit: a low wet heap of broken bark chips and curls, dark with liquor, each chip a short slab lit along its top;
// a few fresh quills thrown on top showing their tan inner faces; the heap's foot darker where it sits in the wet
const barkHeap = () => mk(48, 18, (img) => {
  const foot = 16, prof = (x) => { const u = (x - 1) / 45; return u < 0 || u > 1 ? 0 : Math.round(Math.pow(Math.sin(u * Math.PI), 0.75) * 11 + Math.sin(x / 2.3) * 1.1 + (H(x >> 1, 1, 4) - 0.5) * 1.6); };
  const inM = mound(1, 46, foot, prof);
  // the wet body of the heap: dark, lit along its crest and east flank
  for (let y = 0; y < 18; y++) for (let x = 0; x < 48; x++) { if (!inM(x, y)) continue; let t = 2; if (!inM(x, y - 1)) t = 3; else if (!inM(x + 1, y) || x > 38) t = 3; if (y > foot - 2) t = 1; img.px(x, y, EA[t]); }
  // the chips: short slabs of broken bark lying every which way, each lit along its upper edge, its inner bark tan where it shows, wet-dark below
  for (let k = 0; k < 46; k++) { const x0 = 2 + Math.floor(H(k, 1, 6) * 43), top = foot - prof(x0), y0 = top + 1 + Math.floor(H(k, 2, 6) * Math.max(1, prof(x0) - 3)), len = 3 + Math.floor(H(k, 3, 6) * 4), sl = (H(k, 4, 6) - 0.5) * 0.7, inner = H(k, 5, 6) > 0.72;
    for (let i = 0; i < len; i++) { const X = x0 + i, Y = Math.round(y0 + i * sl); if (!inM(X, Y) || !inM(X, Y + 1)) continue; img.px(X, Y, inner ? FC[i === len - 1 ? 3 : 2] : BK[X > 36 ? 4 : 3]); img.px(X, Y + 1, inner ? WD[2] : BK[1]); } }
  // fresh quills on top: curled strips, grey rind outside, tan inner bark in the curl
  for (const [x, y, w] of [[12, foot - 12, 6], [27, foot - 12, 7], [37, foot - 8, 4]]) { for (let i = 0; i < w; i++) { img.px(x + i, y, BK[i > w - 3 ? 4 : 3]); img.px(x + i, y + 1, FC[i > w - 3 ? 3 : 2]); } img.px(x - 1, y + 1, BK[2]); img.px(x - 1, y + 2, BK[1]); img.px(x + w, y + 1, BK[4]); img.px(x + w, y + 2, BK[3]); }
  return []; });

// ------------------------------------------------------------ sx_lime_lump
// slaked lime spilled from the pits: three rounded lumps crumbling into a white crust and grit, cracked, damp grey at their feet; the broken
// head of a wooden lime scoop stuck in the biggest
const limeLump = () => mk(34, 14, (img) => {
  const foot = 12; const lumps = [[9, 7, 5.5], [19, 9, 4], [26, 6, 3.2], [3, 4, 2.2], [31, 3, 1.8]];
  // the scoop's handle, behind the big lump
  pole(img, 12, foot - 3, 6, 1, 2, WD, 3); img.px(6, 1, WD[4]);
  for (const [cx, h, rx] of lumps) for (let y = foot - h; y <= foot; y++) for (let x = Math.floor(cx - rx - 1); x <= Math.ceil(cx + rx + 1); x++) { const u = (x + 0.5 - cx) / (rx + 0.6), v = (foot - y + 0.5) / (h + 0.5); if (u * u + v * v > 1) continue;
    const l = u * 0.6 + v * 0.8; let t = 2 + (l > 0.6 ? 1 : l < 0.05 ? -1 : 0); if (y >= foot - 1 && H(x, 2, cx) > 0.35) t = 1; if (H(x >> 1, y >> 1, cx) > 0.84 && t > 1) t -= 1; img.px(x, y, LM[cl(t - 1, 0, 2)]); }                       // a step down: lime, not a highlight at his feet
  // cracks across the big lump, a lit crumb or two, grit at the feet
  for (const [x, y] of [[7, foot - 4], [8, foot - 3], [9, foot - 3], [10, foot - 2], [20, foot - 6], [20, foot - 5], [21, foot - 4]]) over(img, x, y, LM[0]);
  for (const [x, y] of [[12, foot - 6], [23, foot - 6]]) { over(img, x, y, LM[2]); over(img, x + 1, y, LM[2]); over(img, x + 1, y + 1, LM[1]); }
  for (const x of [15, 16, 23, 29, 33]) { img.px(x, foot, LM[0]); if (x % 2) img.px(x + 1, foot, LM[1]); }
  // the scoop's head: a split oak blade sticking out of the lump, limed
  block(img, 11, foot - 9, 4, 3, WD, 2, { hi: 1 }); over(img, 11, foot - 7, LM[1]); over(img, 12, foot - 7, LM[1]);
  return []; });

// ------------------------------------------------------------ sx_dye_dish
// a shallow earthen dish of woad liquor set down on the ground: a lead-glazed rim, the body curving in to a foot ring, the liquor standing level
// just under the rim (seen as a dark band inside it), a peeled dip stick lying across; a spill beside it, flat and level, a sliver of sheen
const dyeDish = () => mk(34, 16, (img) => {
  const cx = 12, foot = 14;
  // the dip stick leaning in the dish, its foot in the liquor, stained where it went under
  pole(img, cx - 3, foot - 5, cx + 8, foot - 14, 2, WD, 3); redye(img, cx - 4, foot - 6, 5, 1, () => true, GL, -1, 1);
  // the dish: brim-full, so the liquor's level surface is its top line between the lips of the rim; the glazed body curving in to a foot ring
  for (let j = 0; j < 6; j++) { const y = foot - 5 + j, hw = [11, 11, 10, 9, 7, 6][j]; for (let x = cx - hw; x <= cx + hw; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw + 1); let t = 4 + (u > 0.72 ? 1 : u < 0.2 ? -1 : 0); if (j === 1) t = u > 0.6 ? 6 : 5; if (j === 5) t -= 1; img.px(x, y, HL[cl(t, 0, 7)]); } }
  for (let x = cx - 9; x <= cx + 9; x++) img.px(x, foot - 5, x > cx + 3 && x < cx + 7 ? PL[3] : GL[1]);
  for (const x of [cx - 11, cx - 10]) img.px(x, foot - 5, HL[5]); for (const x of [cx + 10, cx + 11]) img.px(x, foot - 5, HL[6]);
  for (let j = 0; j < 3; j++) over(img, cx + 9 - (j >> 1), foot - 4 + j, GL[j < 2 ? 1 : 0]);                      // a run of dye down the glaze where it brimmed over
  // the spill: a flat puddle, level, its near edge a sliver of cold sheen
  for (let x = cx + 12; x <= cx + 21; x++) { img.px(x, foot, GL[0]); if (x > cx + 13 && x < cx + 20) img.px(x, foot - 1, x > cx + 16 ? PL[3] : GL[1]); }
  return []; });

// ------------------------------------------------------------ sx_hide_offcut
// trimmings from the beam: a shank cut off a hide lying curled, a pate folded double, and a strip of belly edge, the hair side brown and white,
// the flesh side pale where they have flopped over; the knife-cut edges straight and clean, the ragged ones ragged
const hideOffcut = () => mk(38, 10, (img) => {
  const foot = 8;
  // flat scraps lying one over another: a belly strip, a piebald flank piece, a shank; hair side brown, a curled edge showing the pale flesh side,
  // the knife-cut edges straight and lit
  const piece = (pts, R, b, curl) => { const sh = new Shape(38, 10); sh.poly(pts, 1); for (let y = 0; y < 10; y++) for (let x = 0; x < 38; x++) { if (!sh.get(x, y)) continue; let t = b; if (!sh.get(x, y - 1)) t += 1; else if (!sh.get(x + 1, y)) t += 1; if (!sh.get(x, y + 1)) t -= 1; img.px(x, y, idx(R, t)); }
    if (curl) for (const [x, y] of curl) { img.px(x, y, FC[4]); img.px(x + 1, y, FC[3]); img.px(x, y + 1, FC[3]); } };
  piece([[1, foot + 1], [4, foot - 1], [16, foot - 2], [19, foot + 1]], WD, 2);
  piece([[9, foot + 1], [12, foot - 3], [20, foot - 4], [23, foot - 3], [27, foot + 1]], WD, 3, [[19, foot - 4], [21, foot - 4]]);
  redye(img, 0, 0, 38, 10, blob(15, foot - 2, 3, 1.5, 5), GB, 0);
  piece([[24, foot + 1], [27, foot - 2], [34, foot - 2], [36, foot + 1]], WD, 2, [[33, foot - 2]]);
  for (let y = foot - 2; y <= foot; y++) img.px(36, y, FC[3]);                                                          // the clean cut at the shank's end
  return []; });

// ------------------------------------------------------------ sx_nosing_kerb
// a nosing stone from the flight, broken out and lying in two pieces where it fell, both flat: the rounded nosing worn smooth along its top,
// the snapped stump of an iron handrail post still upright in its lead collar, dull madder dried in the break; chips round it
const nosingKerb = () => mk(46, 14, (img) => {
  const foot = 12;
  // a stone outline filled and lit: top +2 (the nosing's round), east +1, the broken faces rough; o.round rounds its top east corner
  const stone = (pts, seed, nose) => { const sh = new Shape(46, 14); sh.poly(pts, 1);
    for (let y = 0; y < 14; y++) for (let x = 0; x < 46; x++) { if (!sh.get(x, y)) continue; let t = 3; const top = !sh.get(x, y - 1), rt = !sh.get(x + 1, y), lf = !sh.get(x - 1, y);
      if (top) t = 5; else if (!sh.get(x, y - 2)) t = 4; else if (rt) t = 4; else if (lf) t = 2; if (!sh.get(x, y + 1)) t = 2; if (!top && H(x >> 2, y >> 1, seed) > 0.8) t -= 1; img.px(x, y, ST[cl(t, 1, 6)]); }
    return sh; };
  // the long piece lying flat (its nosing along the top, worn pale where feet went); its broken end rough and dyed
  stone([[2, foot + 1], [2, foot - 5], [4, foot - 6], [24, foot - 6], [26, foot - 4], [25, foot - 2], [26, foot + 1]], 3);
  for (let x = 7; x < 18; x++) img.px(x, foot - 6, ST[6]); for (let x = 3; x < 25; x++) img.px(x, foot - 3, ST[2]);
  // the broken-off piece lying flat beside it, low and lumpy, its break face (west) rough and dark; two chips between
  stone([[30, foot + 1], [30, foot - 3], [32, foot - 5], [35, foot - 4], [38, foot - 5], [41, foot - 3], [43, foot - 1], [43, foot + 1]], 7);
  for (let y = foot - 3; y <= foot; y++) { over(img, 30, y, ST[1]); over(img, 31, y, ST[2]); }
  for (const [x, y] of [[27, foot - 1], [28, foot - 1], [27, foot], [28, foot]]) img.px(x, y, ST[y < foot ? 4 : 2]);
  // dye dried in the break: a dull madder stain on the long piece's broken end
  for (const [x, y] of [[25, foot - 3], [24, foot - 2], [25, foot - 1], [24, foot]]) over(img, x, y, CPP[1]);
  // the stump of the iron handrail post in its lead collar near the long piece's end, snapped off nearly flush and rusted at the break
  for (let i = -1; i <= 2; i++) img.px(19 + i, foot - 7, ST[i > 0 ? 6 : 5]);
  for (let j = 8; j < 10; j++) { img.px(19, foot - j, j === 9 ? ZR[1] : I[3]); img.px(20, foot - j, j === 9 ? ZR[2] : I[4]); }
  for (const x of [0, 1, 44, 45]) img.px(x, foot, ST[2]);
  return []; });

export const ITEMS = [
  front('sx_bark_heap', 'Spent tanbark dumped from a pit: a low wet heap of broken bark chips and curls, dark with liquor, a few fresh quills on top showing their tan inner faces', barkHeap),
  front('sx_lime_lump', 'Lumps of slaked lime spilled from the pits, cracked and crumbling to grit, damp grey at the foot, the broken head of a wooden lime scoop stuck in the biggest', limeLump),
  front('sx_dye_dish', 'A shallow glazed earthen dish of dull woad liquor set on the ground, the liquor level under the rim, a peeled dip stick across it, a flat dark spill beside', dyeDish),
  front('sx_hide_offcut', 'Trimmings from the fleshing beam: a strip of belly edge, a pate folded double showing its pale flesh side, a curled shank cut off clean', hideOffcut),
  front('sx_nosing_kerb', 'A nosing stone broken out of the flight and lying flat in two pieces: the rounded nosing worn smooth, the snapped stump of an iron handrail post upright in its lead collar, dull madder dried in the break, chips between', nosingKerb),
];
