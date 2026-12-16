// The Ossuary Catacombs scenery, FLOOR builder, part b: the stone (roster in _scenery_a.mjs). Marble is held down (ENV.marble 2..4, the
// top step only on lit edges); limestone in ENV.limeH 0..2; tufa in the kit's TU ramp. Nothing reads as a headstone: slabs are laid on
// their long edge and carry no legible letters, only worn strokes.
import { mk, item, shape, cy, cylTone, tufa, heap, stone, beam, pole, soot, stain, down, on, run, grid, clayLamp,
  H, cl, idx, TU, OB, CL, DP, BZ, VG, WD, BK, I, HL, RU, BT, RB, LM, CRM, MB, DT, TF, LS, FS } from './_scenery_kit.mjs';

// incised line on a face: a dark groove with its lower lip lit (light from the upper right falls into the cut's lower-left wall)
const cut = (img, pts, R, b) => { for (const [x, y] of pts) { img.px(x, y, idx(R, b - 2)); if (img.a(x - 1, y + 1)) on(img, x - 1, y + 1, idx(R, b + 1)); } };
// worn letter-ghosts: lines of short strokes with word gaps, faint (one step down), never legible
const ghosts = (img, x, y, w, lines, R, b, seed = 5) => { for (let l = 0; l < lines.length; l++) { const n = Math.min(w, lines[l]), x0 = x + Math.floor((w - n) / 2); let i = 0;
  while (i < n) { const word = 2 + Math.floor(H(l, i, seed) * 5); for (let k = 0; k < word && i < n; k++, i++) if (H(i, l, seed + 1) > 0.35) on(img, x0 + i, y + l * 3, idx(R, b - 1)); i += 2; } } };

// 9 a stone ossuary on a tufa bench: a limestone bone-box (30 x 20 with its lid) with a gabled lid and corner acroteria, a raised border,
//   a chip-carved zigzag band, two raised lozenges in their metopes
const ossuaryBox = () => mk(40, 29, (img) => {
  const yb = 28, X = 5, W = 30, bt = 8, bb = yb - 7;   // the box's left, width, body top and foot
  tufa(img, 1, yb - 6, 38, 7, { seed: 11, band: 3 });
  // the box: limestone, box-lit; a raised border round its face, the field sunk a step
  stone(img, X, bt, W, bb - bt + 1, LM, 0, { hi: 1 }); for (let i = X + 2; i < X + W - 2; i++) { img.px(i, bt + 1, LM[0]); img.px(i, bb - 1, LM[1]); } for (let j = bt + 1; j < bb; j++) { img.px(X + 2, j, LM[1]); img.px(X + W - 3, j, DT[2]); }
  for (let j = bt + 2; j < bb - 1; j++) for (let i = X + 3; i < X + W - 3; i++) img.px(i, j, j === bt + 2 || i === X + 3 ? DT[2] : LM[0]);
  // the zigzag band along the top of the field: chip-carved triangles, the cut faces dark on the upper right
  for (let i = X + 4; i < X + W - 4; i += 3) { img.px(i, bt + 3, LM[1]); img.px(i + 1, bt + 3, DT[2]); img.px(i + 1, bt + 4, LM[1]); }
  // two raised lozenges in their metopes (a flat lit face, the bevels lit up and to the right, dark down and to the left), a drilled eye
  const ry = bt + 8.5;
  for (const rx of [X + 8.5, X + W - 8.5]) for (let y = -4; y < 4; y++) for (let x = -4; x < 4; x++) { const u = x + 0.5, v = y + 0.5, m = Math.abs(u) + Math.abs(v); if (m > 4.1) continue; const XX = Math.floor(rx + x), Y = Math.floor(ry + y);
    img.px(XX, Y, m > 3 ? (u >= 0 && v <= 0 ? LM[2] : u < 0 && v > 0 ? DT[2] : LM[1]) : m < 1.1 ? DT[2] : LM[1]); }
  for (let j = bt + 5; j < bb - 1; j++) { img.px(X + 15, j, LM[1]); img.px(X + 16, j, DT[2]); }
  // the gabled lid: an eave band, the roof slope above it, a ridge; raised acroteria at the corners
  stone(img, X - 1, bt - 3, W + 2, 3, LM, 0, { hi: 1 }); for (let i = X + 1; i < X + W - 1; i++) { img.px(i, bt - 5, LM[i > X + W - 8 ? 2 : 1]); img.px(i, bt - 4, LM[0]); }
  for (let i = X + 4; i < X + W - 4; i++) img.px(i, bt - 6, LM[1]);
  for (const ax of [X - 2, X + W - 3]) { stone(img, ax, bt - 7, 5, 5, LM, 0, { hi: 1 }); img.px(ax + 2, bt - 8, LM[1]); img.px(ax + 1, bt - 5, DT[2]); img.px(ax + 3, bt - 5, DT[2]); }
  // a name scratched on the lid's eave long ago, worn to strokes, and damp darkening the foot of the box
  for (const [x, n] of [[X + 7, 3], [X + 11, 2], [X + 14, 4], [X + 20, 2]]) for (let i = 0; i < n; i++) on(img, x + i, bt - 2, DT[2]);
  for (let i = X; i < X + W; i++) if (H(i >> 2, 1, 3) > 0.35) on(img, i, bb, LM[0]);
  return []; });

// 10 the broken front of a columnar sarcophagus: a grey marble panel carved as an arcade, three round-arched bays (empty niches, shaded deep
//    under their arches) on twisted colonnettes with block capitals and bases, a cornice band above and a plinth below, broken off jagged
//    through the third bay, propped upright on a tufa block against the wall; its shard on the floor
const sarcFront = () => mk(54, 29, (img) => {
  const yb = 28, x0 = 2, x1 = 46, y0 = 2, y1 = 23;
  tufa(img, 6, yb - 5, 36, 6, { seed: 3, band: 3 });
  stone(img, x0, y0, x1 - x0, y1 - y0, MB, 2, { hi: 1 });
  // the cornice band (a lit fillet over a shaded cyma) and the plinth band
  for (let i = x0 + 1; i < x1 - 1; i++) { img.px(i, y0 + 1, MB[3]); img.px(i, y0 + 2, MB[1]); img.px(i, y1 - 3, MB[3]); img.px(i, y1 - 2, MB[2]); }
  // the bays: each a niche sunk under a round arch springing from the colonnettes' capitals, its back in shade, darkest under the arch
  const cols = [4, 17, 30, 43], spring = y0 + 9, base = y1 - 4;
  for (let k = 0; k < 3; k++) { const a = cols[k] + 3, z = cols[k + 1] - 1, mx = (a + z) / 2, r = (z - a) / 2;
    for (let y = y0 + 3; y <= base; y++) for (let x = a; x < z; x++) { const u = x + 0.5 - mx, v = y + 0.5 - spring; const inArch = y >= spring || Math.hypot(u, v) < r; if (!inArch) continue;
      const ring = y < spring + 1 ? Math.hypot(u, v) : 0, edge = y < spring && ring > r - 1.1;
      img.px(x, y, edge ? (u > 0 ? MB[4] : MB[1]) : y < spring + 2 ? MB[0] : x === a ? MB[0] : MB[1]); }
    // the arch's moulding: a lit extrados over the right haunch, a shaded one over the left
    for (let t = 0; t <= 24; t++) { const ang = Math.PI * (1 - t / 24), X = Math.round(mx + Math.cos(ang) * (r + 0.7) - 0.5), Y = Math.round(spring - Math.sin(ang) * (r + 0.7) - 0.5); if (Y > y0 + 2) img.px(X, Y, t > 12 ? MB[4] : MB[3]); } }
  // the colonnettes: twisted shafts (a lit and a shaded spiral) on block bases under block capitals
  for (const c of cols) { for (let y = spring; y <= base; y++) { const ph = (y + c) % 4; img.px(c, y, ph < 2 ? MB[2] : MB[1]); img.px(c + 1, y, ph === 1 || ph === 2 ? MB[4] : MB[3]); img.px(c + 2, y, ph < 2 ? MB[3] : MB[2]); }
    for (let i = -1; i < 4; i++) { img.px(c + i, spring - 1, MB[i > 1 ? 4 : 3]); img.px(c + i, spring - 2, MB[i > 1 ? 3 : 2]); img.px(c + i, base, MB[i > 1 ? 3 : 2]); img.px(c + i, base + 1, MB[1]); } }
  // the break at the right: a jagged edge through the third bay, the fresh stone paler along it
  for (let y = y0; y < y1; y++) { const j = Math.round(H(y, 2, 5) * 3 + Math.max(0, 6 - (y - y0)) * 0.8); for (let k = 0; k < j; k++) img.px(x1 - 1 - k, y, 0); img.px(x1 - 1 - j, y, MB[5]); }
  // the shard broken off it, lying on the floor at the right
  img.poly([[44, 28], [53, 28], [52, 23], [47, 24]], (x, y) => idx(MB, 2 + (y < 25 ? 2 : 0) + (x > 51 ? 1 : 0)));
  for (let x = 47; x < 52; x++) img.px(x, 26, MB[1]);
  // damp from the floor up its foot
  for (let i = x0 + 1; i < x1 - 4; i++) if (H(i >> 2, 3, 6) > 0.35) on(img, i, y1 - 1, MB[1]);
  return []; });

// 11 a sarcophagus lion foot: the corner foot of a great chest, broken off it: a square socket block (its top broken flat where the chest
//    sat), a turned shank swelling down into a lion's paw of four round toes on a 3 px plinth, locks of fur down its back (left) edge
const lionFoot = () => mk(24, 30, (img) => {
  const yb = 29;
  stone(img, 2, yb - 2, 20, 3, MB, 2, { hi: 1 });
  // the leg: its back (left) edge falling nearly straight, its front (right) edge drawn in at the ankle and swelling out over the toes
  const L = (y) => y < 20 ? 8 - (y - 10) * 0.1 : 7 - (y - 20) * 0.75, R = (y) => y < 15 ? 16 - (y - 10) * 0.3 : y < 21 ? 14.5 + (y - 15) * 0.9 : 20 + (y - 21) * 0.4;
  for (let y = 10; y < yb - 2; y++) { const l = Math.round(L(y)), r = Math.round(R(y)); for (let x = l; x < r; x++) img.px(x, y, idx(MB, 2 + cylTone((x - l + 0.5) / (r - l)))); }
  for (let i = 7; i < 17; i++) { img.px(i, 10, MB[i > 12 ? 4 : 3]); img.px(i, 11, MB[1]); }
  // the paw's four round toes along its front, each lit on its upper right with a dark crease each side; the ankle's shadow over them
  for (let i = 5; i < 21; i++) on(img, i, yb - 8, MB[1]);
  for (let k = 0; k < 4; k++) { const tx = 5 + k * 4; grid(img, tx, yb - 7, ['.bl.', 'bblc', 'sbbl', 'sbbb', '.ss.'], { s: MB[1], b: MB[2], l: MB[3], c: MB[4] }); if (k) for (let j = yb - 7; j < yb - 3; j++) img.px(tx - 1, j, MB[0]); }
  // the socket block: square, box-lit, a sunk panel on its face, its top broken flat (a level line of fresh paler stone, a chip at a corner)
  stone(img, 4, 3, 17, 7, MB, 2, { hi: 2 }); for (let j = 5; j < 8; j++) for (let i = 7; i < 18; i++) img.px(i, j, j === 5 || i === 7 ? MB[1] : MB[2]);
  for (let i = 5; i < 20; i++) img.px(i, 3, MB[5]); img.px(4, 3, 0); img.px(5, 3, 0); img.px(4, 4, MB[4]);
  // fur locks down the back: scallops hanging over the leg's left edge, each lit on its crown and shaded under
  for (let y = 12; y < 21; y += 3) { const xl = Math.round(L(y)); img.px(xl - 1, y, MB[2]); img.px(xl - 1, y + 1, MB[1]); img.px(xl, y, MB[3]); img.px(xl, y + 1, MB[1]); img.px(xl + 1, y + 1, MB[2]); img.px(xl, y + 2, MB[0]); }
  return []; });

// 12 a fallen column: the stump of a fluted marble column standing on its moulded base, broken above, and the next drum fallen beside it,
//    lying on its side (its flutes running along it), an astragal ring round its end
const fluteV = (img, x, y, w, h, b = 2) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = i % 3, u = (i + 0.5) / w; img.px(x + i, y + j, idx(MB, b + (u < 0.15 ? -1 : u > 0.7 ? 1 : 0) + (p === 0 ? -1 : p === 2 ? 1 : 0))); } };
const columnDrum = () => mk(60, 37, (img) => {
  const yb = 36;
  // the base: a square plinth, a torus, a fillet
  stone(img, 2, yb - 3, 18, 4, MB, 2, { hi: 1 }); for (let i = 3; i < 19; i++) { img.px(i, yb - 5, MB[i > 13 ? 4 : 3]); img.px(i, yb - 4, MB[i > 13 ? 3 : 2]); }
  for (let i = 4; i < 18; i++) img.px(i, yb - 6, MB[2]);
  // the standing stump: vertical flutes, the top broken jagged and pale
  fluteV(img, 5, 6, 12, yb - 12, 2);
  for (let x = 5; x < 17; x++) { const j = Math.round(H(x, 7, 2) * 3 + (x > 11 ? (x - 11) * 0.8 : 0)); for (let k = 0; k < j; k++) img.px(x, 6 + k, 0); img.px(x, 6 + j, MB[5]); }
  // the fallen drum: a cylinder lying along x, banded top to bottom, its flutes as grooves along it, an astragal ring at its left end
  const dy0 = yb - 11; for (let x = 22; x < 58; x++) for (let j = 0; j < 11; j++) { const v = (j + 0.5) / 11, p = j % 3; let t = 2 + (v < 0.2 ? 2 : v < 0.45 ? 1 : v < 0.8 ? 0 : -1) + (p === 0 ? -1 : 0); if (x === 22) t -= 1; img.px(x, dy0 + j, idx(MB, t)); }
  for (let j = -1; j < 12; j++) { img.px(24, dy0 + j, idx(MB, j < 2 ? 4 : j > 8 ? 1 : 3)); img.px(25, dy0 + j, idx(MB, j < 2 ? 3 : 2)); }
  for (let j = 0; j < 11; j++) { const k = Math.round(H(j, 4, 8) * 2); for (let q = 0; q < k; q++) img.px(57 - q, dy0 + j, 0); img.px(57 - k, dy0 + j, MB[5]); }
  // soil in the lowest flutes and round the foot
  for (let x = 26; x < 54; x++) if (H(x >> 2, 2, 7) > 0.4) on(img, x, yb - 1, DT[2]);
  for (let i = 2; i < 20; i++) if (H(i >> 2, 5, 3) > 0.5) on(img, i, yb, DT[2]);
  return []; });

// 13 closing slabs: a limestone loculus slab laid on its long edge, cut with a dove and an anchor between worn letter-ghosts; a broken slab
//    of two mortared tiles leant against its right end
const loculusSlabs = () => mk(62, 27, (img) => {
  const yb = 26;
  stone(img, 1, 8, 46, 19, LM, 0, { hi: 1 }); for (const [x, y] of [[1, 8], [2, 8], [3, 8], [1, 9], [2, 9], [1, 10]]) img.px(x, y, 0);
  for (let i = 3; i < 7; i++) img.px(i, 9 + Math.max(0, 6 - i), LM[1]);
  // a dove in low relief facing right, a twig in its beak: body, head, tail fan, a wing line; its upper edges lit, a groove round it
  grid(img, 6, 12, ['.......ll.', '..lll.lbbo', 'llbbbbbbt.', '.bbwwbbb..', '..bbbbb...', '...s.s....'], { l: LM[2], b: LM[1], w: LM[0], s: DT[2], o: DT[1], t: LM[0] });
  for (const [x, y] of [[16, 12], [17, 11], [18, 11], [17, 10]]) img.px(x, y, LM[1]);
  // an anchor, incised, at the right
  cut(img, [[39, 11], [39, 12], [39, 13], [39, 14], [39, 15], [39, 16], [39, 17], [39, 18], [37, 12], [38, 12], [40, 12], [41, 12], [36, 17], [37, 18], [38, 19], [40, 19], [41, 18], [42, 17]], LM, 1);
  ghosts(img, 21, 12, 13, [11, 13, 9, 12], LM, 1, 4);
  stain(img, 4, 21, 40, 8, (c) => down(c), 7);
  // the tile slab: a rectangle of two great tiles mortared edge to edge, leant on the slab's end with its foot out on the floor, cracked
  const ax = 44, ay = 26, bx = 49, by = 3, W = 12, vx = bx - ax, vy = by - ay, L = Math.hypot(vx, vy), ux = vx / L, uy = vy / L, nx = -uy, ny = ux;
  const corners = [[ax, ay], [ax + nx * W, ay + ny * W], [bx + nx * W, by + ny * W], [bx, by]];
  img.poly(corners, (x, y) => { const qx = x + 0.5 - ax, qy = y + 0.5 - ay, s2 = qx * ux + qy * uy, d = qx * nx + qy * ny; const joint = Math.abs(s2 - L * 0.5) < 0.8; if (joint) return LM[1]; return idx(FS, 3 + (d > W - 2 ? 1 : d < 1.5 ? -1 : 0) + (s2 > L - 2 ? 1 : 0)); });
  for (const [x, y] of [[52, 8], [52, 9], [53, 10], [53, 11], [54, 19], [55, 20]]) on(img, x, y, DT[1]);
  for (const [x, y] of [[47, 16], [48, 15], [56, 13], [57, 12], [50, 5], [51, 5], [46, 23], [47, 22]]) on(img, x, y, LM[0]);
  for (const [x, y] of [[50, 19], [51, 19], [54, 7], [55, 7]]) on(img, x, y, FS[2]);
  return []; });

// 14 a fall of tufa: pick-marked blocks fallen from a vault (one carrying the edge of a loculus), rubble and grit fanned at the foot
const tufaFall = () => mk(66, 31, (img) => {
  const yb = 30;
  heap(img, 2, yb + 1, 62, 18, TU, 2, { cs: 5, seed: 4, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.7) * (u > 0.7 ? 0.8 : 1) });
  // a big block canted on the heap: its face a parallelogram, lit top edge, pick strokes on it; a loculus edge cut along its lower side
  img.poly([[10, 26], [34, 20], [33, 8], [9, 13]], (x, y) => idx(TU, 2 + ((x + y) % 5 === 0 ? -1 : 0)));
  for (let x = 9; x <= 33; x++) { const y = Math.round(13 - (x - 9) * (5 / 24)); img.px(x, y, TU[4]); img.px(x, y + 1, TU[3]); }
  for (let y = 9; y < 21; y++) img.px(33 + (y > 14 ? 1 : 0), y, TU[3]);
  for (const [x, y] of [[14, 16], [19, 15], [24, 14], [28, 13], [16, 20], [22, 19]]) { img.px(x, y, TU[1]); img.px(x + 1, y + 1, TU[1]); img.px(x + 2, y + 1, TU[3]); }
  img.poly([[14, 24], [30, 20], [30, 22], [14, 26]], DP[1]); for (let x = 14; x < 30; x++) img.px(x, Math.round(24 - (x - 14) * 0.25) - 1, TU[1]);
  // a smaller squared block upright on the right of the heap, and a slab broken off a vault face, lying
  tufa(img, 40, 12, 13, 12, { seed: 9, band: 4 });
  img.poly([[47, 30], [63, 30], [61, 24], [50, 25]], (x, y) => idx(TU, 2 + (y < 26 ? 1 : 0) + (x > 60 ? 1 : 0)));
  // grit fanned at the foot: small lumps in clusters
  for (const [x, w] of [[1, 5], [6, 3], [36, 4], [56, 5]]) for (let i = 0; i < w; i++) { img.px(x + i, yb, TU[i === w - 1 ? 3 : 2]); if (i > 0 && i < w - 1) img.px(x + i, yb - 1, TU[3]); }
  return []; });

// 15 a tufa block on rollers: a squared block resting on two peeled oak rollers lying side-on under it (it is being rolled out toward the
//    gallery), their sawn ends showing past it, an iron bar under its end, a spare roller and two wedges on the floor
const blockRollers = () => mk(56, 25, (img) => {
  const yb = 24;
  // a roller lying along: a round log side-on, lit along its upper third, a dark underside; its sawn end an oval of end grain with a check
  const roller = (x, y, w, h) => { for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, t = 2 + (v < 0.2 ? 1 : v < 0.45 ? 2 : v < 0.75 ? 0 : -1); for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(WD, t - (i === 0 ? 1 : 0))); }
    for (let j = 0; j < h; j++) { const e = j === 0 || j === h - 1 ? 1 : 2; for (let i = 0; i < e; i++) img.px(x + w + i, y + j, idx(WD, j < h / 2 ? 4 : 3)); } img.px(x + w, y + Math.floor(h / 2), WD[1]); img.px(x + w + 1, y + Math.floor(h / 2) - 1, WD[1]);
    for (let i = 4; i < w - 6; i += 9) for (let k = 0; k < 5; k++) img.px(x + i + k, y + 3, WD[2]); };
  // the block, pick-dressed square, resting on the roller
  tufa(img, 9, 4, 28, 15, { seed: 13, band: 4 });
  // the iron bar levered under its right end over a fulcrum stone, its foot on the floor
  pole(img, 33, 16, 54, 22, I, 3, 2); tufa(img, 47, yb - 4, 6, 5, { pick: false, pores: false, seed: 5 });
  roller(7, yb - 5, 33, 6);
  // a spare roller and two oak wedges on the floor at the left
  img.poly([[0, 24], [5, 24], [5, 20]], (x, y) => idx(WD, 3 + (y === 21 ? 1 : 0)));
  // a crack down the block from the corner the bar bites
  for (const [x, y] of [[34, 6], [33, 7], [33, 8], [32, 9], [32, 10]]) img.px(x, y, DT[1]);
  return []; });

// 16 a stone kneeler: a tufa kneeling step worn into two knee hollows, a thick sloped book desk with a book-stop lip on a stepped pedestal
const prieDieu = () => mk(32, 39, (img) => {
  const yb = 38;
  // the pedestal: a plinth, a shaft with a sunk cross panel, a cap; pilgrims' crosses scratched round the panel
  tufa(img, 17, yb - 4, 13, 5, { seed: 4, band: 3 }); tufa(img, 19, 12, 9, yb - 16, { seed: 6, band: 4 }); tufa(img, 18, 10, 11, 3, { pick: false, seed: 5 });
  for (let j = 16; j < 28; j++) for (let i = 21; i < 26; i++) img.px(i, j, j === 16 || i === 21 ? DT[2] : TU[1]);
  for (let j = 18; j < 26; j++) { img.px(23, j, TU[3]); img.px(24, j, TU[2]); } for (let i = 22; i < 26; i++) img.px(i, 20, TU[3]);
  for (const [x, y] of [[20, 30], [27, 13 + 18]]) { img.px(x, y, DT[2]); img.px(x, y + 1, DT[2]); img.px(x - 1, y, DT[2]); }
  // the desk: a thick slab sloping down toward the kneeler, lit along its top, a lip at the low end to hold a book
  const dk = (x) => Math.round(9 - (x - 14) * 0.3);
  for (let x = 14; x <= 30; x++) { const t = dk(x); for (let j = 0; j < 5; j++) img.px(x, t + j, j === 0 ? TU[4] : j === 4 ? TU[1] : idx(TU, 2 + (x > 27 ? 1 : 0) + (j === 1 ? 1 : 0))); }
  for (let j = -2; j < 5; j++) img.px(13, dk(14) + j, j < 0 ? TU[4] : j === 4 ? TU[1] : TU[2]); img.px(14, dk(14) - 2, TU[3]); img.px(14, dk(14) - 1, TU[2]);
  // the kneeling step: low and long, two hollows worn into its top, polished on their lit sides
  tufa(img, 1, yb - 6, 18, 7, { seed: 8, band: 3 });
  for (const hx of [3, 10]) for (let i = 0; i < 6; i++) { const d = Math.round(Math.sin((i + 0.5) / 6 * Math.PI) * 1.6); for (let k = 0; k < d; k++) img.px(hx + i, yb - 6 + k, 0); img.px(hx + i, yb - 6 + d, i > 2 ? TU[4] : TU[3]); }
  return []; });

// 17 a votive table: a tufa mensa on a pier with offerings: cold lamps, a little bronze bowl, a clay ex-voto foot, a little jug
const votiveTable = () => mk(38, 42, (img) => {
  const yb = 41, ty = 8;
  tufa(img, 12, ty + 4, 13, yb - ty - 7, { seed: 9, band: 5 }); tufa(img, 9, yb - 3, 19, 4, { pick: false, seed: 4 });
  for (let i = 12; i < 25; i++) img.px(i, ty + 4, DT[1]);
  // the mensa: a moulded slab, its top lit, a hollow under the edge
  stone(img, 1, ty, 36, 4, LM, 0, { hi: 1 }); for (let i = 2; i < 36; i++) img.px(i, ty + 3, DT[2]);
  // offerings on it: a cold lamp, a little bronze bowl on its foot (dull, green in the damp), a clay foot, a little jug, a second lamp
  clayLamp(img, 7, ty, { dir: 1, R: LS, b: 4 });
  grid(img, 13, ty - 4, ['sbbbbll', '.sbbbl.', '..sbl..', '.sbbl..'], { s: BZ[2], b: BZ[3], l: BZ[4] }); for (const [x, y] of [[14, ty - 3], [15, ty - 3]]) img.px(x, y, VG[1]);
  grid(img, 21, ty - 4, ['.ll.', '.bl.', '.bbll', 'sbbbb'], { s: RU[1], b: RU[2], l: RU[3] });
  shape(img, (s) => s.turn(29, [[ty - 6, 1], [ty - 5, 1.5], [ty - 3, 2.5], [ty, 1.5]], 1), { 1: cy(CL, 3) }); img.px(30, ty - 7, CL[4]); img.px(27, ty - 5, CL[2]);
  clayLamp(img, 34, ty, { dir: -1, R: CL, b: 3 });
  // wax-free: oil spots dark on the top, soot licked up nowhere (they are cold)
  for (const [x, n] of [[9, 3], [26, 2]]) for (let i = 0; i < n; i++) on(img, x + i, ty, LM[1]);
  return []; });

export const ITEMS = [
  item('sf_ossuary_box', 'A stone ossuary on a tufa bench: a limestone bone-box (30 x 20 with its lid, ridge at 21) with a gabled lid and raised corner acroteria, a raised border, a chip-carved zigzag band, two raised lozenges with drilled eyes; a name scratched on the eave long ago, worn to strokes; no lock, no band', ossuaryBox),
  item('sf_sarc_front', 'The broken front of a columnar sarcophagus: a grey marble arcade of three round-arched bays (empty niches deep in shade) on twisted colonnettes with block capitals and bases under a cornice band, broken off jagged through the third bay, propped upright on a tufa block; its shard on the floor', sarcFront),
  item('sf_lion_foot', "A sarcophagus lion foot broken off its chest: a square marble socket block broken flat on top, a turned shank with a collar swelling down into a lion's paw of four round toes on a 3 px plinth, locks of fur down its back", lionFoot),
  item('sf_column_drum', 'A fallen column: the stump of a fluted grey marble column on its moulded base (plinth, torus, fillet), broken jagged above at 30, and the next drum fallen beside it on its side, its flutes running along it, an astragal ring round its end, its far end broken; soil in the lowest flutes', columnDrum),
  item('sf_loculus_slabs', 'Closing slabs: a limestone loculus slab laid on its long edge (46 x 18), cut with a dove and an anchor between rows of worn letter-ghosts (no legible letters), its corner broken, damp creeping up it; a cracked slab of two mortared tiles leant against its end', loculusSlabs),
  item('sf_tufa_fall', 'A fall of tufa: pick-marked blocks fallen from a vault onto a heap of rubble, the biggest canted and carrying the cut edge of a loculus, a squared block upright beside it, a slab broken off a face, grit fanned at the foot', tufaFall),
  item('sf_block_rollers', 'A tufa block on rollers: a squared, pick-dressed block resting on a peeled oak roller lying side-on under it (its sawn end and check showing past it), an iron bar levered under its end over a fulcrum stone, an oak wedge on the floor, a crack from the corner the bar bites', blockRollers),
  item('sf_prie_dieu', "A stone kneeler: a long tufa kneeling step worn into two polished knee hollows, a thick sloped book desk (high edge 30) with a book-stop lip on a stepped pedestal with a sunk cross panel, pilgrims' crosses scratched round it", prieDieu),
  item('sf_votive_table', 'A votive table: a limestone mensa (top 34) on a tufa pier with offerings: a cold grey-ware lamp, a little dull bronze bowl on its foot, a terracotta ex-voto foot, a little jug and a second lamp', votiveTable),
];
