// The Ossuary Catacombs scenery, FLOOR builder, part b: the stone (roster in _scenery_a.mjs). Marble is held down (ENV.marble 2..4, the
// top step only on lit edges); limestone in ENV.limeH 0..2; tufa in the kit's TU ramp. Nothing reads as a headstone: slabs are laid on
// their long edge and carry no legible letters, only worn strokes.
import { mk, item, shape, cy, tufa, heap, stone, beam, pole, soot, stain, down, on, run, grid, clayLamp,
  H, cl, idx, TU, OB, CL, DP, BZ, VG, WD, BK, I, HL, RU, BT, RB, LM, CRM, MB, DT, TF, LS, FS } from './_scenery_kit.mjs';

// incised line on a face: a dark groove with its lower lip lit (light from the upper right falls into the cut's lower-left wall)
const cut = (img, pts, R, b) => { for (const [x, y] of pts) { img.px(x, y, idx(R, b - 2)); if (img.a(x - 1, y + 1)) on(img, x - 1, y + 1, idx(R, b + 1)); } };
// worn letter-ghosts: lines of short strokes with word gaps, faint (one step down), never legible
const ghosts = (img, x, y, w, lines, R, b, seed = 5) => { for (let l = 0; l < lines.length; l++) { const n = Math.min(w, lines[l]), x0 = x + Math.floor((w - n) / 2); let i = 0;
  while (i < n) { const word = 2 + Math.floor(H(l, i, seed) * 5); for (let k = 0; k < word && i < n; k++, i++) if (H(i, l, seed + 1) > 0.35) on(img, x0 + i, y + l * 3, idx(R, b - 1)); i += 2; } } };

// 9 a stone ossuary on a tufa bench: a limestone bone-box with a gabled lid and corner acroteria, two chip-carved rosettes in a zigzag frame
const ossuaryBox = () => mk(46, 31, (img) => {
  const yb = 30;
  // (the box's field is 7 rows; the rosettes overrun its border a little, as carved roundels do)
  tufa(img, 1, yb - 7, 44, 8, { seed: 11, band: 3 });
  // the box: limestone, box-lit; a raised border round its face, the field sunk a step
  stone(img, 5, 9, 36, 15, LM, 0, { hi: 1 }); for (let i = 7; i < 39; i++) { img.px(i, 10, LM[0]); img.px(i, 22, LM[1]); } for (let j = 10; j < 23; j++) { img.px(7, j, LM[1]); img.px(38, j, DT[2]); }
  for (let j = 11; j < 22; j++) for (let i = 8; i < 38; i++) img.px(i, j, j === 11 ? DT[2] : i === 8 ? DT[2] : LM[0]);
  // the zigzag frame along the top of the field: little chip-carved triangles, the cut faces dark on the upper right
  for (let i = 9; i < 37; i += 3) { img.px(i, 12, LM[1]); img.px(i + 1, 12, DT[2]); img.px(i + 1, 13, LM[1]); }
  // two whirl rosettes in their metopes (six curved blades turning about a boss, chip-carved: the cut blades dark, the left ones lit),
  // a plain upright fillet between them
  for (const [rx, sp] of [[16, 1], [30, -1]]) for (let y = -5; y <= 4; y++) for (let x = -5; x <= 4; x++) { const u = x + 0.5, v = y + 0.5, r = Math.hypot(u, v), a = Math.atan2(v, u);
    if (r > 4.8) continue; const X = rx + x, Y = 17 + y;
    if (r > 4.1) { img.px(X, Y, u + v > 0 ? LM[1] : DT[2]); continue; } if (r < 1.2) { img.px(X, Y, LM[u > 0 ? 2 : 1]); continue; }
    const sec = ((Math.floor((a + sp * r * 0.45 + Math.PI) / (Math.PI / 3)) % 6) + 6) % 6; img.px(X, Y, sec % 2 ? DT[2] : LM[1]); }
  for (let j = 14; j < 22; j++) { img.px(23, j, LM[1]); img.px(24, j, DT[2]); }
  // the gabled lid: an eave band, the roof slope above it, a ridge; raised acroteria at the corners
  stone(img, 4, 6, 38, 3, LM, 0, { hi: 1 }); for (let i = 6; i < 40; i++) { img.px(i, 4, LM[i > 30 ? 2 : 1]); img.px(i, 5, LM[0]); }
  for (const ax of [3, 38]) { stone(img, ax, 2, 5, 6, LM, 0, { hi: 1 }); img.px(ax + 2, 1, LM[1]); img.px(ax + 1, 4, DT[2]); img.px(ax + 3, 4, DT[2]); }
  for (let i = 9; i < 37; i++) img.px(i, 3, LM[1]);
  // a name scratched on the lid's eave long ago, worn to strokes, and damp darkening the foot of the box
  for (const [x, n] of [[14, 3], [18, 2], [21, 4], [26, 2]]) for (let i = 0; i < n; i++) on(img, x + i, 7, DT[2]);
  for (let i = 5; i < 41; i++) if (H(i >> 2, 1, 3) > 0.35) on(img, i, 23, LM[0]);
  return []; });

// 10 the broken front of a strigilated sarcophagus: a marble panel of S-curved flutes either side of a plain roundel (the portrait never cut),
//    framed above and below, broken off at the right, propped upright on a tufa block against the wall; its shard on the floor
const sarcFront = () => mk(54, 29, (img) => {
  const yb = 28, x0 = 2, x1 = 46, y0 = 2, y1 = 23;
  tufa(img, 6, yb - 5, 36, 6, { seed: 3, band: 3 });
  stone(img, x0, y0, x1 - x0, y1 - y0, MB, 2, { hi: 1 });
  // the frame: a raised band at the top and the foot
  for (let i = x0 + 1; i < x1 - 1; i++) { img.px(i, y0 + 2, MB[1]); img.px(i, y1 - 3, MB[3]); img.px(i, y1 - 2, MB[2]); }
  // the strigils: S-curved grooves leaning one way left of the roundel and the other way right of it, each groove with a lit ridge
  const cx = 24, rr = 6.5;
  for (let k = 0; k < 14; k++) for (const side of [-1, 1]) { const base = cx + side * (9 + k * 3); if (base < x0 + 2 || base > x1 - 2) continue;
    for (let y = y0 + 4; y < y1 - 4; y++) { const v = (y - (y0 + 4)) / (y1 - 8 - y0), off = Math.round(side * (Math.sin(v * Math.PI) * 3 - v * 2)), X = base + off; if (X <= x0 + 1 || X >= x1 - 2) continue;
      if (Math.hypot(X + 0.5 - cx, y + 0.5 - (y0 + y1) / 2) < rr + 1.5) continue; img.px(X, y, MB[1]); img.px(X + 1, y, MB[4]); } }
  // the roundel: a plain raised disc in a moulded ring, the portrait left uncut (dust lies in its lower rim)
  for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const r = Math.hypot(x + 0.5, y + 0.5); if (r > rr + 1) continue; const X = cx + x, Y = Math.round((y0 + y1) / 2) + y;
    img.px(X, Y, r > rr ? (x + y > 0 ? MB[1] : MB[4]) : r > rr - 1.2 ? (x - y > 0 ? MB[4] : MB[2]) : MB[2 + (x - y > 3 ? 1 : 0)]); }
  // the break at the right: a jagged edge across the panel, the fresh stone paler along it
  for (let y = y0; y < y1; y++) { const j = Math.round(H(y, 2, 5) * 3 + Math.max(0, 6 - (y - y0)) * 0.8); for (let k = 0; k < j; k++) img.px(x1 - 1 - k, y, 0); img.px(x1 - 1 - j, y, MB[5]); }
  // the shard broken off it, lying on the floor at the right
  img.poly([[44, 28], [53, 28], [52, 23], [47, 24]], (x, y) => idx(MB, 2 + (y < 25 ? 2 : 0) + (x > 51 ? 1 : 0)));
  for (let x = 47; x < 52; x++) img.px(x, 26, MB[1]);
  // damp from the floor up its foot, lime dust along the top frame
  for (let i = x0 + 1; i < x1 - 4; i++) if (H(i >> 2, 3, 6) > 0.35) on(img, i, y1 - 1, MB[1]);
  return []; });

// 11 a sarcophagus lion foot: a lion's leg broken off at the knee, a carved acanthus leaf curling over its front, fur in locks down its
//    back, the paw spread forward on the floor with three round toes and a dew claw
const lionFoot = () => mk(24, 22, (img) => {
  const yb = 21;
  // the leg: a stout shaft leaning a little forward, swelling at the ankle; the paw a low mass spread to the right
  img.poly([[5, 3], [13, 2], [14, 8], [15, 14], [5, 14], [6, 8]], (x, y) => idx(MB, 2 + (x > 12 ? 1 : x < 7 ? -1 : 0)));
  img.poly([[4, 13], [16, 13], [21, 16], [22, 21], [3, 21]], (x, y) => idx(MB, 2 + (y < 15 ? 1 : 0) + (x > 18 ? 1 : 0) - (y > 19 ? 1 : 0)));
  // the toes: three round knuckles along the paw's front and top, divided by dark creases; claws as dark notches at the floor
  for (const [tx, ty] of [[11, 16], [15, 16], [19, 17]]) { img.px(tx, ty, MB[4]); img.px(tx + 1, ty, MB[4]); img.px(tx + 2, ty + 1, MB[3]); img.px(tx - 1, ty + 1, MB[1]); for (let j = ty + 1; j < yb; j++) img.px(tx - 1, j, MB[1]); }
  for (const x of [13, 17, 21]) img.px(x, yb, DT[1]); img.px(3, yb - 2, MB[3]); img.px(2, yb - 1, MB[2]);
  // the acanthus leaf over the front of the leg: a lobed leaf curling down and out, lit on its upper right lobes
  for (const [x, y, c] of [[12, 3, MB[4]], [13, 3, MB[5]], [14, 4, MB[4]], [15, 5, MB[4]], [15, 6, MB[3]], [14, 7, MB[2]], [13, 6, MB[3]], [12, 5, MB[1]], [16, 7, MB[3]], [16, 8, MB[2]], [15, 9, MB[1]]]) img.px(x, y, c);
  // fur locks down the back of the leg: short scallops in shade
  for (let y = 5; y < 13; y += 3) { img.px(5, y, MB[3]); img.px(6, y + 1, MB[1]); img.px(4, y + 1, MB[2]); }
  // the knee break at the top: jagged, the fresh marble paler
  for (let x = 5; x < 14; x++) { const j = Math.round(H(x, 1, 4) * 2); for (let k = 0; k < j; k++) img.px(x, 2 + k, 0); img.px(x, 2 + j, MB[5]); }
  // soil in the creases and at the foot
  for (const [x, y] of [[8, 18], [9, 19], [7, 19]]) img.px(x, y, MB[1]);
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

// 15 a tufa block on rollers: a squared block on three oak rollers (seen end-on), an iron bar under its end, two wedges
const blockRollers = () => mk(56, 25, (img) => {
  const yb = 24;
  // the rollers: round billets end-on, a lit rim on the upper right, a split check across each (no growth rings)
  for (const [rx, sd] of [[13, 1], [25, 2], [37, 3]]) { const r = 3.6, ry = yb - r + 0.5;
    for (let y = Math.floor(ry - r); y <= Math.ceil(ry + r); y++) for (let x = Math.floor(rx - r); x <= Math.ceil(rx + r); x++) { const u = (x + 0.5 - rx) / r, v = (y + 0.5 - ry) / r, d = Math.hypot(u, v); if (d > 1) continue; const lit = u * 0.6 - v * 0.8;
      img.px(x, y, d > 0.72 ? idx(WD, 2 + (lit > 0.3 ? 2 : lit > -0.3 ? 1 : 0)) : idx(WD, 2 + (lit > 0.4 ? 1 : 0))); }
    for (let k = -1; k <= 1; k++) img.px(Math.round(rx + k * (sd % 2 ? 1 : -1)), Math.round(ry + k), WD[0]); }
  // the block, pick-dressed square, resting on them
  tufa(img, 6, 4, 38, 14, { seed: 13, band: 4 });
  // the iron bar levered under its right end over a fulcrum stone, its foot on the floor
  pole(img, 40, 15, 54, 21, I, 3, 2); tufa(img, 47, yb - 4, 6, 5, { pick: false, pores: false, seed: 5 });
  // wedges: two oak wedges on the floor at the left
  img.poly([[1, 24], [7, 24], [7, 20]], (x, y) => idx(WD, 3 + (y === 21 ? 1 : 0))); img.poly([[1, 20], [5, 20], [5, 17]], (x, y) => idx(WD, 2 + (x > 3 ? 1 : 0)));
  // a crack down the block from the corner the bar bites
  for (const [x, y] of [[41, 6], [40, 7], [40, 8], [39, 9], [39, 10]]) img.px(x, y, DT[1]);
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

// 17 a votive table: a tufa mensa on a pier with offerings: cold lamps, a bronze patera, a clay ex-voto foot, a little jug
const votiveTable = () => mk(38, 42, (img) => {
  const yb = 41, ty = 8;
  tufa(img, 12, ty + 4, 13, yb - ty - 7, { seed: 9, band: 5 }); tufa(img, 9, yb - 3, 19, 4, { pick: false, seed: 4 });
  for (let i = 12; i < 25; i++) img.px(i, ty + 4, DT[1]);
  // the mensa: a moulded slab, its top lit, a hollow under the edge
  stone(img, 1, ty, 36, 4, LM, 0, { hi: 1 }); for (let i = 2; i < 36; i++) img.px(i, ty + 3, DT[2]);
  // offerings on it: a cold lamp, a bronze patera on edge with its handle, a clay foot, a little jug, a second lamp
  clayLamp(img, 6, ty, { dir: 1, R: HL, b: 4 });
  for (let i = 0; i < 7; i++) { img.px(13 + i, ty - 1, BZ[i > 4 ? 4 : 3]); img.px(13 + i, ty - 2, BZ[i > 4 ? 5 : 4]); } for (let i = 0; i < 3; i++) img.px(10 + i, ty - 2, BZ[3]);
  grid(img, 21, ty - 4, ['.ll.', '.bl.', '.bbll', 'sbbbb'], { s: RU[1], b: RU[2], l: RU[3] });
  shape(img, (s) => s.turn(30, [[ty - 6, 1], [ty - 5, 1.5], [ty - 3, 2.5], [ty, 1.5]], 1), { 1: cy(CL, 3) }); img.px(31, ty - 7, CL[4]); img.px(28, ty - 5, CL[2]);
  clayLamp(img, 34, ty, { dir: -1 });
  // wax-free: oil spots dark on the top, soot licked up nowhere (they are cold)
  for (const [x, n] of [[9, 3], [26, 2]]) for (let i = 0; i < n; i++) on(img, x + i, ty, LM[1]);
  return []; });

export const ITEMS = [
  item('sf_ossuary_box', 'A stone ossuary on a tufa bench: a limestone bone-box (lid ridge at 26) with a gabled lid and raised corner acroteria, a raised border, a chip-carved zigzag frame, two six-petal rosettes and a palm stalk; a name scratched on the eave long ago, worn to strokes; no lock, no band', ossuaryBox),
  item('sf_sarc_front', 'The broken front of a strigilated sarcophagus: a grey marble panel of S-curved flutes leaning away either side of a plain roundel (the portrait never cut), framed above and below, broken off jagged at the right, propped upright on a tufa block; its shard on the floor', sarcFront),
  item('sf_lion_foot', "A sarcophagus lion foot: a lion's marble leg broken off at the knee, an acanthus leaf curling over its front and locks of fur down its back, the paw spread forward on the floor with three round toes and a dew claw", lionFoot),
  item('sf_column_drum', 'A fallen column: the stump of a fluted grey marble column on its moulded base (plinth, torus, fillet), broken jagged above at 30, and the next drum fallen beside it on its side, its flutes running along it, an astragal ring round its end, its far end broken; soil in the lowest flutes', columnDrum),
  item('sf_loculus_slabs', 'Closing slabs: a limestone loculus slab laid on its long edge (46 x 18), cut with a dove and an anchor between rows of worn letter-ghosts (no legible letters), its corner broken, damp creeping up it; a cracked slab of two mortared tiles leant against its end', loculusSlabs),
  item('sf_tufa_fall', 'A fall of tufa: pick-marked blocks fallen from a vault onto a heap of rubble, the biggest canted and carrying the cut edge of a loculus, a squared block upright beside it, a slab broken off a face, grit fanned at the foot', tufaFall),
  item('sf_block_rollers', 'A tufa block on rollers: a squared, pick-dressed block on three oak rollers seen end-on (split checks, no rings), an iron bar levered under its end over a fulcrum stone, two oak wedges on the floor, a crack from the corner the bar bites', blockRollers),
  item('sf_prie_dieu', "A stone kneeler: a long tufa kneeling step worn into two polished knee hollows, a thick sloped book desk (high edge 30) with a book-stop lip on a stepped pedestal with a sunk cross panel, pilgrims' crosses scratched round it", prieDieu),
  item('sf_votive_table', 'A votive table: a limestone mensa (top 34) on a tufa pier with offerings: a cold clay lamp, a bronze patera on edge, a terracotta ex-voto foot, a little jug and a second lamp', votiveTable),
];
