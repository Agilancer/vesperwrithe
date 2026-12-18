// The Ossuary Catacombs scenery, FLOOR builder, part b: the stone (roster in _scenery_a.mjs). Marble is held down (ENV.marble 2..4, the
// top step only on lit edges); limestone in ENV.limeH 0..2; tufa in the kit's TU ramp. Nothing reads as a headstone: slabs are laid on
// their long edge and carry no legible letters, only worn strokes.
import { solid, circD, ellD } from './_scenery_kit2.mjs';
import { mk, item, shape, cy, cylTone, tufa, heap, stone, beam, pole, soot, stain, down, on, run, grid, clayLamp, boneEnd, longBone, GB,
  H, cl, idx, TU, OB, CL, DP, BZ, VG, WD, BK, I, HL, RU, BT, RB, LM, CRM, MB, DT, TF, LS, FS } from './_scenery_kit.mjs';

// incised line on a face: a dark groove with its lower lip lit (light from the upper right falls into the cut's lower-left wall)
const cut = (img, pts, R, b) => { for (const [x, y] of pts) { img.px(x, y, idx(R, b - 2)); if (img.a(x - 1, y + 1)) on(img, x - 1, y + 1, idx(R, b + 1)); } };
// worn letter-ghosts: lines of short strokes with word gaps, faint (one step down), never legible
const ghosts = (img, x, y, w, lines, R, b, seed = 5) => { for (let l = 0; l < lines.length; l++) { const n = Math.min(w, lines[l]), x0 = x + Math.floor((w - n) / 2); let i = 0;
  while (i < n) { const word = 2 + Math.floor(H(l, i, seed) * 5); for (let k = 0; k < word && i < n; k++, i++) if (H(i, l, seed + 1) > 0.35) on(img, x0 + i, y + l * 3, idx(R, b - 1)); i += 2; } } };

// PEPERINO, the warm grey tuff the sarcophagi and their fittings are cut from (the showpiece sarcophagus's stone): plum-grey shadows, a mauve-grey
// body, a warm grey light face; the cool blue of the marble steps only on the lit top and east EDGES (5) and a fresh break's crown (6). Peppered
// with dark lapilli in 2 px grains (never single pixels).
const PP = [HL[1], BK[3], LM[0], GB[1], LM[1], MB[4], MB[5]];
const pepper = (img, x, y, w, h, seed, test = () => true) => { for (let k = 0; k < Math.floor(w * h / 26); k++) { const X = x + 1 + Math.floor(H(k, 1, seed) * (w - 3)), Y = y + 1 + Math.floor(H(k, 2, seed) * (h - 2));
  if (!test(X, Y) || !img.a(X, Y) || !img.a(X + 1, Y)) continue; const c = img.get(X, Y); if (c !== PP[2] && c !== PP[3]) continue; img.px(X, Y, PP[1]); img.px(X + (H(k, 3, seed) > 0.5 ? 1 : 0), Y + (H(k, 3, seed) > 0.5 ? 0 : 1), PP[1]); } };
const ppBlock = (img, x, y, w, h, b = 2, o = {}) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t = o.cool === false ? b + 2 : (i > w * 0.35 ? 5 : b + 2); else if (i === w - 1) t = o.cool === false ? b + 2 : 5; else if (j === h - 1 && h > 2) t = b - 1; else if (i === 0) t = b - 1; else if (j === 1 && h > 3) t = b + 1; img.px(x + i, y + j, PP[cl(t, 0, 6)]); } };
// 9 a stone ossuary on a tufa bench, its lid pushed off: a limestone bone-box (28 x 13) with a raised border round a sunk field and a chip-
//   carved zigzag band; its gabled lid slid along the rim to the left, overhanging it; in the open half the bones stand proud of the rim (no lid
//   band and no lock-like boss: an open box of bones, never the game's chest)
const ossuaryBox = () => mk(46, 30, (img) => {
  const yb = 29, X = 11, W = 28, bt = 13, bb = yb - 7;   // the box's left, width, body top and foot
  tufa(img, 2, yb - 6, 42, 7, { seed: 11, band: 3 });
  // the bones packed in the open half, standing proud of the rim, lit where the light falls in from the upper right: a skull lying on its
  // side (its crown and a socket over the rim), two thighbone ends standing, a long bone laid across them and out over the rim
  for (let j = bt - 1; j < bt + 2; j++) for (let i = X + 1; i < X + W - 1; i++) img.px(i, j, DP[1]);
  grid(img, X + 14, bt - 5, ['..sbbl.', '.sbbbll', 'sbhkbbl', 'sbkkbbc', 'sbbbbll'], { s: OB[1], b: OB[2], l: OB[3], c: OB[4], h: DT[1], k: DP[0] });
  boneEnd(img, X + 21, bt - 4, 0, { b: 2 }); boneEnd(img, X + 23, bt - 3, 3, { b: 2, crown: false });
  longBone(img, X + 17.5, bt - 5.5, X + 30.5, bt - 1.5, { b: 2, w: 1.0, e: 1.6 });
  // the box: limestone, box-lit; a raised border round its face, the field sunk a step, a chip-carved zigzag band along its top
  stone(img, X, bt, W, bb - bt + 1, LM, 0, { hi: 1 }); for (let i = X + 2; i < X + W - 2; i++) { img.px(i, bt + 1, LM[0]); img.px(i, bb - 1, LM[1]); } for (let j = bt + 1; j < bb; j++) { img.px(X + 2, j, LM[1]); img.px(X + W - 3, j, DT[2]); }
  for (let j = bt + 2; j < bb - 1; j++) for (let i = X + 3; i < X + W - 3; i++) img.px(i, j, j === bt + 2 || i === X + 3 ? DT[2] : LM[0]);
  for (let i = X + 4; i < X + W - 4; i += 3) { img.px(i, bt + 3, LM[1]); img.px(i + 1, bt + 3, DT[2]); img.px(i + 1, bt + 4, LM[1]); }
  // the gabled lid, pushed off to the left along the rim: its end overhangs the box by seven pixels, the open half of the box left bare
  const lx = X - 8, ly = bt - 5, lw = 22;
  for (let i = 0; i < lw; i++) { img.px(lx + i, ly + 3, i > lw - 7 ? LM[2] : LM[1]); img.px(lx + i, ly + 4, DT[2]); }
  for (let i = 2; i < lw - 2; i++) { img.px(lx + i, ly + 2, i > lw - 8 ? LM[1] : LM[0]); }
  for (let i = 4; i < lw - 4; i++) img.px(lx + i, ly + 1, i > lw - 10 ? LM[2] : LM[1]);
  for (const ax of [lx, lx + lw - 3]) { for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(ax + i, ly + j, j === 0 ? LM[2] : i === 2 ? LM[1] : LM[0]); }
  // damp darkening the foot of the box, a chip off its upper right corner
  for (let i = X; i < X + W; i++) if (H(i >> 2, 1, 3) > 0.35) on(img, i, bb, LM[0]);
  img.px(X + W - 1, bt, 0); img.px(X + W - 2, bt, LM[1]);
  return []; });

// 10 the broken front of a columnar sarcophagus: a peperino panel carved as an arcade, three round-arched bays (empty niches, shaded deep
//    under their arches) on twisted colonnettes with block capitals and bases, a cornice band above and a plinth below, broken off jagged
//    through the third bay, propped upright on a tufa block against the wall; its shard on the floor
const sarcFront = () => mk(54, 29, (img) => {
  const yb = 28, x0 = 2, x1 = 46, y0 = 2, y1 = 23;
  tufa(img, 6, yb - 5, 36, 6, { seed: 3, band: 3 });
  ppBlock(img, x0, y0, x1 - x0, y1 - y0, 2);
  // the cornice band (a lit fillet over a shaded cyma) and the plinth band
  for (let i = x0 + 1; i < x1 - 1; i++) { img.px(i, y0 + 1, PP[4]); img.px(i, y0 + 2, PP[1]); img.px(i, y1 - 3, PP[4]); img.px(i, y1 - 2, PP[2]); }
  // the bays: each a niche sunk under a round arch springing from the colonnettes' capitals, its back in shade, darkest under the arch
  const cols = [4, 17, 30, 43], spring = y0 + 9, base = y1 - 4;
  for (let k = 0; k < 3; k++) { const a = cols[k] + 3, z = cols[k + 1] - 1, mx = (a + z) / 2, r = (z - a) / 2;
    for (let y = y0 + 3; y <= base; y++) for (let x = a; x < z; x++) { const u = x + 0.5 - mx, v = y + 0.5 - spring; const inArch = y >= spring || Math.hypot(u, v) < r; if (!inArch) continue;
      const ring = y < spring + 1 ? Math.hypot(u, v) : 0, edge = y < spring && ring > r - 1.1;
      img.px(x, y, edge ? (u > 0 ? PP[4] : PP[1]) : y < spring + 2 ? PP[0] : x === a ? PP[0] : PP[1]); }
    for (let t = 0; t <= 24; t++) { const ang = Math.PI * (1 - t / 24), X = Math.round(mx + Math.cos(ang) * (r + 0.7) - 0.5), Y = Math.round(spring - Math.sin(ang) * (r + 0.7) - 0.5); if (Y > y0 + 2) img.px(X, Y, t > 15 ? PP[5] : t > 9 ? PP[4] : PP[3]); } }
  // the colonnettes: twisted shafts (a lit and a shaded spiral) on block bases under block capitals
  for (const c of cols) { for (let y = spring; y <= base; y++) { const ph = (y + c) % 4; img.px(c, y, ph < 2 ? PP[2] : PP[1]); img.px(c + 1, y, ph === 1 || ph === 2 ? PP[4] : PP[3]); img.px(c + 2, y, ph < 2 ? PP[3] : PP[2]); }
    for (let i = -1; i < 4; i++) { img.px(c + i, spring - 1, i > 1 ? PP[5] : PP[3]); img.px(c + i, spring - 2, PP[i > 1 ? 3 : 2]); img.px(c + i, base, PP[i > 1 ? 3 : 2]); img.px(c + i, base + 1, PP[1]); } }
  pepper(img, x0, y0 + 3, x1 - x0, y1 - y0 - 6, 41);
  // the break at the right: a jagged edge through the third bay, the fresh stone paler along it
  for (let y = y0; y < y1; y++) { const j = Math.round(H(y, 2, 5) * 3 + Math.max(0, 6 - (y - y0)) * 0.8); for (let k = 0; k < j; k++) img.px(x1 - 1 - k, y, 0); img.px(x1 - 1 - j, y, PP[4]); }
  // the shard broken off it, lying on the floor at the right
  img.poly([[44, 28], [53, 28], [52, 23], [47, 24]], (x, y) => PP[y < 25 ? (x > 49 ? 5 : 4) : x > 51 ? 3 : 2]);
  for (let x = 47; x < 52; x++) img.px(x, 26, PP[1]);
  // damp from the floor up its foot
  for (let i = x0 + 1; i < x1 - 4; i++) if (H(i >> 2, 3, 6) > 0.35) on(img, i, y1 - 1, PP[1]);
  return []; });

// 11 a sarcophagus lion foot, broken off its chest, seen SIDE-ON (facing east) in warm peperino, 26 px tall: on top the broken corner of the
//    chest (its base moulding, the break above pale and jagged), the leg coming out of it under a fringe of fur, the leg muscled at the
//    forearm and drawn in at the wrist, a dewclaw at the heel, then the paw: three toes forward, each a knuckled lobe parted from the next
//    by a dark cleft, a pale claw tip at the front of each on the floor row. One light from the upper right: fronts and tops lit.
const lionFoot = () => mk(27, 28, (img) => {
  const WP = [HL[1], BK[3], LM[0], GB[1], LM[1], GB[2]], yb = 27, M = new Map(), put = (x, y, t) => { M.set(x + ',' + y, cl(Math.round(t), 0, 5)); };
  // the chest's corner: broken off on a slant (lower to the back), the break pale and pitted, its end face, a base moulding (a lit roll
  // over a shadowed fillet) standing out over the leg
  const ytop = (x) => Math.max(0, Math.round((18 - x) * 0.28 + (H(x >> 1, 3, 71) > 0.55 ? 1 : 0)));
  for (let y = 0; y < 8; y++) for (let x = 2; x < 21; x++) { const t0 = ytop(x); if (y < t0) continue;
    put(x, y, y <= t0 ? (x > 12 ? 4 : 3) : y === 6 ? (x > 11 ? 4 : 3) : y === 7 ? 1 : x === 20 ? 4 : x > 16 ? 3 : 2); }
  for (const [x, y] of [[6, 4], [11, 2], [15, 1]]) put(x, y, 1);
  // the leg: [back, front) per row: fur at the top in locks, the forearm swelling forward, the wrist drawn in over the paw
  const LEG = { 8: [5, 18], 9: [5, 18], 10: [6, 17], 11: [6, 17], 12: [5, 16], 13: [5, 16], 14: [6, 15], 15: [7, 14], 16: [7, 14], 17: [7, 14], 18: [6, 15] };
  for (const [ys, [a, b]] of Object.entries(LEG)) { const y = +ys; for (let x = a; x < b; x++) { const u = (x - a + 0.5) / (b - a);
    let t = u > 0.75 ? 4 : u > 0.45 ? 3 : u < 0.2 ? 1 : 2;
    if (y <= 10) { const q = (x + (y === 10 ? 1 : 0)) % 3; t = q === 0 ? 1 : q === 1 ? (u > 0.55 ? 4 : 3) : 2; if (y === 10 && q === 0) continue; }   // the fur: locks parted by clefts, tips ragged
    if (y === 11 && x % 3 !== 2) t = Math.min(t, 1);                                                      // the fringe's shadow on the forearm
    put(x, y, t); } }
  for (const [x, y] of [[11, 12], [11, 13], [11, 14], [12, 15]]) { put(x, y, 1); put(x + 1, y, 3); }          // the crease of the tendon down the forearm
  // the paw: three toes, back to front, each lower and further forward, its own rounded knuckle lit on the upper right, parted from the toe
  // behind by a short dark cleft on its back (shadow) side; the heel pad behind them
  for (let y = 19; y <= yb; y++) for (let x = 5; x < 10; x++) put(x, y, x === 5 || y === yb ? 1 : 2);                 // the heel pad
  for (let x = 6; x < 11; x++) { put(x, 19, x > 8 ? 4 : 3); put(x, 20, 2); }                                // the back of the paw, lit where it turns up
  put(4, 22, 1); put(4, 23, 2); put(5, 21, 1);                                                             // the dewclaw at the heel
  [[10.6, 24.4, 3.2, 3.4], [16.4, 24.4, 3.2, 3.4], [22, 24.7, 3.1, 3.1]].forEach(([cx, cy, rx, ry], k) => {
    for (let y = Math.floor(cy - ry); y <= yb; y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, e = dx * dx + dy * dy;
      if (e > 1 && !(y >= yb - 1 && Math.abs(dx) < 1.05)) continue;
      const cleft = k > 0 && dx < -0.6 && dy < 0.5, lit = dx * 0.7 - dy * 0.7 > 0.4;
      put(x, y, cleft ? 0 : y === yb ? 1 : lit ? 4 : dy < -0.4 ? 3 : 2); } });
  for (const [x, y, t] of [[13, 27, 5], [13, 26, 3], [19, 27, 5], [19, 26, 3], [25, 26, 4], [25, 27, 5]]) put(x, y, t);   // the claws, peeping from each toe's front, tips on the floor
  for (const [k, t] of M) { const [x, y] = k.split(',').map(Number); img.px(x, y, WP[t]); }
  return []; });

// 12 a fallen column: the stump of a fluted peperino column standing on its moulded base, broken above, and the next drum fallen beside it,
//    lying on its side (its flutes running along it), an astragal ring round its end
const fluteV = (img, x, y, w, h, b = 2) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = i % 3, u = (i + 0.5) / w; img.px(x + i, y + j, PP[cl(b + (u < 0.15 ? -1 : u > 0.7 ? 1 : 0) + (p === 0 ? -1 : p === 2 ? 1 : 0), 0, 4)]); } for (let j = 0; j < h; j++) img.px(x + w - 1, y + j, PP[5]); };
const columnDrum = () => mk(60, 37, (img) => {
  const yb = 36;
  // the base: a square plinth, a torus, a fillet
  ppBlock(img, 2, yb - 3, 18, 4, 2); for (let i = 3; i < 19; i++) { img.px(i, yb - 5, i > 13 ? PP[5] : PP[3]); img.px(i, yb - 4, PP[i > 13 ? 3 : 2]); }
  for (let i = 4; i < 18; i++) img.px(i, yb - 6, PP[2]);
  // the standing stump: vertical flutes, the top broken jagged and pale
  fluteV(img, 5, 6, 12, yb - 12, 2);
  for (let x = 5; x < 17; x++) { const j = Math.round(H(x, 7, 2) * 3 + (x > 11 ? (x - 11) * 0.8 : 0)); for (let k = 0; k < j; k++) img.px(x, 6 + k, 0); img.px(x, 6 + j, PP[4]); }
  // the fallen drum: a cylinder lying along x, banded top to bottom, its flutes as grooves along it, an astragal ring at its left end
  const dy0 = yb - 11; for (let x = 22; x < 58; x++) for (let j = 0; j < 11; j++) { const v = (j + 0.5) / 11, p = j % 3; let t = 2 + (v < 0.2 ? 2 : v < 0.45 ? 1 : v < 0.8 ? 0 : -1) + (p === 0 ? -1 : 0); if (x === 22) t -= 1; img.px(x, dy0 + j, j === 0 ? PP[5] : PP[cl(t, 0, 4)]); }
  for (let j = -1; j < 12; j++) { img.px(24, dy0 + j, j < 1 ? PP[5] : PP[j < 2 ? 4 : j > 8 ? 1 : 3]); img.px(25, dy0 + j, PP[j < 2 ? 3 : 2]); }
  for (let j = 0; j < 11; j++) { const k = Math.round(H(j, 4, 8) * 2); for (let q = 0; q < k; q++) img.px(57 - q, dy0 + j, 0); img.px(57 - k, dy0 + j, PP[4]); }
  pepper(img, 5, 10, 12, 18, 44); pepper(img, 27, dy0 + 1, 28, 9, 45);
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
  item('sf_ossuary_box', 'A stone ossuary on a tufa bench, its lid pushed off: a limestone bone-box (28 x 13) with a raised border and a chip-carved zigzag band; the gabled lid with corner acroteria slid off along the rim to the left, overhanging it; in the open half a skull on its side, thighbone ends and a long bone laid across, standing proud of the rim', ossuaryBox),
  item('sf_sarc_front', 'The broken front of a columnar sarcophagus in warm grey peperino: an arcade of three round-arched bays (empty niches deep in shade) on twisted colonnettes with block capitals and bases under a cornice band, the cool light only on its lit edges, broken off jagged through the third bay, propped upright on a tufa block; its shard on the floor', sarcFront),
  item('sf_lion_foot', "A sarcophagus lion foot broken off its chest, seen side-on in warm peperino: the broken corner of the chest on top over its base moulding, a fringe of fur where the leg leaves it, the muscled foreleg drawn in at the wrist, a dewclaw at the heel, and the paw of three knuckled toes pointing forward, their claw tips on the floor", lionFoot),
  item('sf_column_drum', 'A fallen column: the stump of a fluted warm grey peperino column on its moulded base (plinth, torus, fillet), broken jagged above at 30, and the next drum fallen beside it on its side, its flutes running along it, an astragal ring round its end, its far end broken; soil in the lowest flutes; the cool light only on its lit edges', columnDrum),
  item('sf_loculus_slabs', 'Closing slabs: a limestone loculus slab laid on its long edge (46 x 18), cut with a dove and an anchor between rows of worn letter-ghosts (no legible letters), its corner broken, damp creeping up it; a cracked slab of two mortared tiles leant against its end', loculusSlabs),
  item('sf_tufa_fall', 'A fall of tufa: pick-marked blocks fallen from a vault onto a heap of rubble, the biggest canted and carrying the cut edge of a loculus, a squared block upright beside it, a slab broken off a face, grit fanned at the foot', tufaFall),
  item('sf_block_rollers', 'A tufa block on rollers: a squared, pick-dressed block resting on a peeled oak roller lying side-on under it (its sawn end and check showing past it), an iron bar levered under its end over a fulcrum stone, an oak wedge on the floor, a crack from the corner the bar bites', blockRollers),
  item('sf_prie_dieu', "A stone kneeler: a long tufa kneeling step worn into two polished knee hollows, a thick sloped book desk (high edge 30) with a book-stop lip on a stepped pedestal with a sunk cross panel, pilgrims' crosses scratched round it", prieDieu),
  item('sf_votive_table', 'A votive table: a limestone mensa (top 34) on a tufa pier with offerings: a cold grey-ware lamp, a little dull bronze bowl on its foot, a terracotta ex-voto foot, a little jug and a second lamp', votiveTable),
];
