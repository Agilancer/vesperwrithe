// The Drowned Wharf scenery: FRONT-layer pieces (at 'floor', layer 'front', drawn over Straker: all well under 40 px; roster in _scenery_w.mjs).
// Low litter of the tide line: wrack, a parted hawser, shingle and shells, a smashed fish crate, a thrown loop of mooring chain. Kit: _scenery_kit2.mjs.
import { mk, item, over, Shape, render, board, tar, bleached, pole, bar, block, bolt, rustRun, rustSpot, ring, path, rope, twine, fray, whip,
  barnacles, wrack, salt, shade, H, idx, cl, OL, BK, WD, CL, I, LF, GR, WT, MS, MO, EA, FL, ST, BZ, LS, DP, RG, RB, BN, FS, RU, DT } from './_scenery_kit2.mjs';
const front = (k, title, paint) => item(k, title, 'floor', paint, { layer: 'front' });

// a strap frond of weed laid along pts: a 2..3 px blade, darker edge under, a paler midrib, paired bladders every few px (wrack) or none (kelp)
function frond(img, pts, o = {}) { const P = path(pts, 0.3), R0 = o.R0 || LF, R1 = o.R1 || GR, w = o.w ?? 3;
  for (const [x, y, s, tx, ty] of P) { let nx = -ty, ny = tx; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, X = Math.round(x + nx * off), Y = Math.round(y + ny * off); img.px(X, Y, k === w - 1 ? idx(R1, (o.b ?? 2) + 1) : k === 0 ? idx(R0, o.lo ?? 2) : idx(R1, o.b ?? 2)); }
    if (o.bladders && Math.floor(s) % 6 === 3 && s > 2) { const X = Math.round(x + nx * (w / 2 + 0.6)), Y = Math.round(y + ny * (w / 2 + 0.6)); img.px(X, Y, R1[3]); img.px(X + 1, Y, R1[2]); img.px(X, Y + 1, R1[2]); } }
  return P; }
// a pebble in profile (a flattened round lying on its side), banded under the moon, a wet glint on its shoulder
function pebble(img, cx, yb, rx, ry, b = 3, R = ST) { const cy = yb - ry; for (let y = Math.floor(cy - ry); y <= yb; y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v > 1) continue; const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * 0.6 - v * 0.8 + nz * 0.3;
    img.px(x, y, idx(R, b + (l > 0.75 ? 2 : l > 0.3 ? 1 : l < -0.4 ? -1 : 0) - (y >= yb ? 1 : 0))); }
  img.px(Math.round(cx + rx * 0.3), Math.round(cy - ry * 0.75), CL[5]); img.px(Math.round(cx + rx * 0.3) + 1, Math.round(cy - ry * 0.75), CL[4]); }

// ------------------------------------------------------------ sx_wrack_mound
const wrackMound = () => mk(50, 17, (img) => {
  const prof = (x) => Math.max(0, 9.5 * Math.exp(-(((x - 19) / 10) ** 2)) + 6 * Math.exp(-(((x - 33) / 6) ** 2)) - 0.5);
  // the dark wet body of the heap
  for (let x = 3; x < 46; x++) { const h = Math.round(prof(x)); for (let j = 0; j < h; j++) { const y = 15 - j; img.px(x, y, H(x >> 2, y >> 1, 3) > 0.6 ? LF[2] : BK[1]); } }
  // a kelp stipe across the heap: its claw holdfast at the left, its brown blade trailing off to the right onto the ground
  rope(img, [[6, 12], [12, 9], [20, 7], [27, 8]], { w: 3, R: RG, b: 1, lay: 99 });
  for (const [dx, dy] of [[-3, 2], [-3, -1], [-2, 3], [-4, 1]]) twine(img, [[6, 12], [6 + dx, 12 + dy]], RG, 1);
  frond(img, [[27, 8], [33, 9], [38, 12], [43, 14], [48, 15]], { R0: RG, R1: RG, w: 3, b: 1, lo: 0 });
  // bladderwrack: broad olive straps lying over the heap, lit along their upper edge, a darker rib, paired bladders
  const strap = (pts, w = 4, bl = true) => { const P = path(pts, 0.3); for (const [x, y, s, tx, ty] of P) { let nx = -ty, ny = tx; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; } const wave = Math.sin(s * 0.9) > 0.6 ? 1 : 0;
      for (let k = 0; k < w + wave; k++) { const off = k - (w - 1) / 2, X = Math.round(x + nx * off), Y = Math.round(y + ny * off); img.px(X, Y, k === 0 ? BK[2] : k === 1 ? RB[1] : k >= w - 1 ? RB[3] : RB[2]); }
      if (bl && Math.floor(s) % 5 === 2 && s > 3) { const X = Math.round(x + nx * (w / 2 + 0.5)), Y = Math.round(y + ny * (w / 2 + 0.5)); img.px(X, Y, RB[3]); img.px(X + 1, Y, RB[3]); img.px(X, Y + 1, RB[2]); img.px(X + 1, Y - 1, CL[4]); } } };
  strap([[7, 14], [11, 11], [16, 8], [22, 6.5], [28, 6]]); strap([[14, 15], [19, 12], [24, 10], [30, 10], [35, 11.5]], 3);
  strap([[25, 15], [29, 12.5], [33, 10], [37, 10.5], [41, 13], [44, 15]]); strap([[9, 15], [13, 14], [18, 15]], 3, false);
  // a mussel caught in it, and the cold wet sheen along the tops
  for (let i = 0; i < 5; i++) { img.px(29 + i, 13, i > 2 ? WT[3] : WT[2]); img.px(29 + i, 14, WT[1]); } img.px(30, 12, MS[2]); img.px(31, 12, MS[2]);
  for (let x = 12; x < 44; x++) { if ((x >> 1) % 3 === 0) continue; for (let y = 0; y < 16; y++) if (img.a(x, y)) { img.px(x, y, CL[3]); break; } }
  return []; });

// ------------------------------------------------------------ sx_rope_end
const ropeEnd = () => mk(54, 12, (img) => {
  pebble(img, 26, 10, 4, 2.5, 2);
  // a crown-knotted end at the left, the hawser lying over the stone, whipped and unlaid into a brush at the right
  const P = rope(img, [[5, 8], [12, 8.5], [19, 7.5], [24, 6], [29, 6], [34, 8], [41, 8.5], [45, 8]], { w: 4, R: RG, b: 2 });
  for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const d = Math.hypot(i - 2.5, j - 2.5); if (d > 3) continue; img.px(2 + i, 5 + j, RG[cl(2 + ((i + j) % 3 === 0 ? -1 : 0) + (i > 3 ? 1 : 0) + (j < 2 ? 1 : 0), 0, 4)]); }
  whip(img, 44, 6, 4, false); whip(img, 45, 6, 4, false);
  for (const [dy, len, b] of [[-1.5, 5, 2], [-0.5, 7, 3], [0.5, 6, 2], [1.5, 4, 1]]) { for (let s = 0; s < len; s++) img.px(47 + s, Math.round(8 + dy + dy * s * 0.35), RG[b + (s < 2 ? 0 : -0)]); }
  shade(img, 0, 10, 54, 2, 1); void P;
  return []; });

// ------------------------------------------------------------ sx_shells_stones
const shellsStones = () => mk(40, 11, (img) => {
  pebble(img, 7, 9, 5, 3, 3); pebble(img, 27, 9, 3.5, 2.5, 2); pebble(img, 35, 9, 2.5, 1.6, 3);
  // two mussel halves leaning on the big stone, blue-black with a sheen and a pale lip
  for (const [x, y, flip] of [[12, 8, false], [14, 9, true]]) for (let i = 0; i < 6; i++) { const t = i / 5, hh = Math.round(1 + Math.sin(t * Math.PI) * 1.4); for (let j = 0; j < hh; j++) img.px(x + i, y - j, j === hh - 1 ? (i > 2 ? MS[2] : WT[3]) : WT[1]); if (flip) img.px(x + i, y, i % 2 ? BN[1] : BN[0]); }
  // an oyster, flat and rough, its layered edge in bands
  for (let i = 0; i < 7; i++) { const h = i === 0 || i === 6 ? 1 : 2 + (i > 2 && i < 5 ? 1 : 0); for (let j = 0; j < h; j++) img.px(19 + i, 9 - j, j === h - 1 ? (i > 3 ? BN[2] : BN[1]) : j === 0 ? RB[1] : BN[0]); } img.px(21, 8, RB[2]); img.px(23, 7, RB[2]);
  // a whelk lying on its side, the spire to the left, the round body whorl and its dark aperture to the right, a spiral seam
  const WH = ['.......aa..', '...aabbbcc.', '.abbbcccdco', 'aabbccddcoo', '..aabbccoo.']; WH.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const c = row[i]; if (c === '.') continue; img.px(28 + i - 6, 5 + j, c === 'o' ? BK[0] : c === 'a' ? RB[1] : c === 'b' ? RB[2] : c === 'c' ? RB[3] : BN[1]); } });
  img.px(26, 6, RB[1]); img.px(29, 7, RB[1]); img.px(31, 6, RB[1]);
  // a cockle, ribbed
  for (let i = 0; i < 5; i++) { const h = i === 0 || i === 4 ? 2 : 3; for (let j = 0; j < h; j++) img.px(16 + i, 10 - j, i % 2 ? RB[2] : j === h - 1 && i > 1 ? BN[1] : BN[0]); }
  return []; });

// ------------------------------------------------------------ sx_crate_corner
const crateCorner = () => mk(38, 28, (img) => {
  // the dark inside, behind the slats
  for (let y = 5; y < 22; y++) for (let x = 4; x < 25; x++) img.px(x, y, BK[0]);
  // herring thrown in head-down, their silver tails leaning out over the top slat; one spilled on the ground
  for (const [x, lean, h] of [[8, -1, 6], [13, 1, 7], [19, 0.5, 5]]) { for (let j = 0; j < h; j++) { const X = Math.round(x + lean * j * 0.45), Y = 6 - j; img.px(X, Y, ST[j > h - 3 ? 4 : 5]); img.px(X + 1, Y, ST[j > h - 3 ? 5 : 6]); }
    const tx = Math.round(x + lean * h * 0.45), ty = 6 - h; img.px(tx - 1, ty, ST[4]); img.px(tx + 2, ty, ST[5]); img.px(tx - 1, ty - 1, ST[3]); img.px(tx + 2, ty - 1, ST[4]); }
  // the posts: the corner post whole, the far one snapped
  bleached(img, 1, 2, 3, 20, { vert: true, seed: 3 }); bleached(img, 24, 8, 3, 14, { vert: true, seed: 5 }); img.px(24, 7, RB[2]); img.px(26, 6, RB[3]); img.px(25, 7, RB[1]);
  // the slats: the bottom one whole, the middle one cracked and sagging, the top one broken short
  bleached(img, 4, 17, 20, 4, { seed: 2 }); bleached(img, 4, 3, 11, 4, { seed: 7 }); img.px(15, 3, RB[1]); img.px(15, 4, RB[2]); img.px(16, 4, RB[1]); img.px(15, 5, RB[2]);
  for (let x = 4; x < 24; x++) { const sag = x > 13 ? Math.round((x - 13) * 0.25) : 0; for (let j = 0; j < 4; j++) img.px(x, 10 + sag + j, RB[cl(2 + (j === 0 ? 1 : j === 3 ? -1 : 0) - (x > 21 ? 1 : 0), 0, 3)]); }
  img.px(13, 10, RB[0]); img.px(13, 11, RB[0]); img.px(14, 13, RB[0]);
  // a broken slat end lying on the ground, nail heads, brine salt
  bleached(img, 27, 22, 9, 2, { seed: 9 }); for (const [x, y] of [[2, 4], [2, 11], [2, 18], [25, 11], [25, 18]]) { img.px(x, y, RU[2]); img.px(x, y + 1, RU[1]); }
  return []; });

// ------------------------------------------------------------ sx_chain_loop
// a stud-link mooring chain thrown down in a loop: links laid at their angle along the run, face and edge in turn, a bow shackle, rust, weed in a link
function linkAt(img, x, y, tx, ty, face, len = 8) { const nx = -ty, ny = tx, hl = len / 2;
  if (face) { for (let a = -hl - 0.5; a <= hl + 0.5; a += 0.25) for (let b = -2.6; b <= 2.6; b += 0.25) { const e = (a / (hl + 0.4)) ** 2 + (b / 2.6) ** 2; if (e > 1 || e < 0.38) continue; const X = Math.round(x + tx * a + nx * b), Y = Math.round(y + ty * a + ny * b), lit = (tx * a + nx * b) * 0.6 - (ty * a + ny * b) * 0.8;
      img.px(X, Y, I[lit > 1.2 ? 4 : lit > -0.8 ? 3 : 2]); }
    for (let b = -1.6; b <= 1.6; b += 0.3) img.px(Math.round(x + nx * b), Math.round(y + ny * b), I[3]); }            // the stud
  else for (let a = -hl; a <= hl; a += 0.3) for (const [b, t] of [[-0.6, 2], [0.6, 4]]) img.px(Math.round(x + tx * a + nx * b), Math.round(y + ty * a + ny * b), I[t]); }
const chainLoop = () => mk(52, 18, (img) => {
  // a short baulk of tarred timber lying on the ground, the chain thrown over it
  tar(img, 16, 9, 14, 8, { seed: 6 }); for (let j = 9; j < 17; j++) { img.px(16, j, j === 9 ? BK[3] : BK[1]); img.px(17, j, BK[2]); } for (const [x, y] of [[19, 12], [24, 14]]) { img.px(x, y, BK[1]); img.px(x + 1, y, BK[1]); }
  const P = path([[3, 14.5], [9, 14.5], [13, 12], [16, 8], [21, 6.5], [27, 6.5], [31, 8], [34, 12], [37, 14.5], [41, 14.5]], 0.25);
  let next = 0, k = 0; for (const [x, y, s, tx, ty] of P) { if (s < next) continue; linkAt(img, x, y, tx, ty, k % 2 === 0, 7); k++; next = s + 5.2; }
  // the bow shackle at the end, its pin through the last link
  ring(img, 45, 12, 2.2, 4.2, I, 3, { skip: (x, y) => x < 44 }); for (let y = 7; y < 18; y++) { img.px(43, y, I[2]); img.px(44, y, I[4]); } img.px(42, 7, I[3]); img.px(45, 7, I[3]); img.px(42, 17, I[3]); img.px(45, 17, I[3]);
  // rust bloom and the tide's wear
  for (const [x, y] of [[8, 13], [20, 6], [29, 6], [37, 14], [46, 10]]) { over(img, x, y, RU[1]); over(img, x + 1, y, RU[1]); over(img, x, y + 1, RU[0]); }
  barnacles(img, 46, 14, 2, 3, { spread: 3, vspread: 1 }); wrack(img, 25, 8, 6, 2, { amp: 0.5 });
  return []; });

export const ITEMS = [
  front('sx_wrack_mound', 'A low mound of wet bladderwrack and kelp: paired bladders, a kelp stipe with its claw holdfast and brown blade trailing, a mussel caught in it, a cold wet sheen', wrackMound),
  front('sx_rope_end', 'A parted hawser lying over a stone: a crown knot at one end, the other whipped and unlaid into a frayed brush', ropeEnd),
  front('sx_shells_stones', 'Shingle at the tide line: three wet stones, a pair of mussel halves, an oyster, a whelk on its lip and a ribbed cockle', shellsStones),
  front('sx_crate_corner', 'A smashed slatted fish crate: one post snapped, the top slat broken short and the middle one sagging on a crack, herring tails standing out of it and one spilled', crateCorner),
  front('sx_chain_loop', 'A rusted stud-link mooring chain thrown down in a loop, links face and edge in turn, a bow shackle with barnacles, weed caught in a link', chainLoop),
];
