// The Thorn Conservatory scenery: FRONT pieces (at 'floor', layer 'front', drawn over Straker; roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
// All low and dark: the tallest (the nettles) reach his knee.
//  sx_nettles       Nettles                    40x30  a clump of stinging nettles: square stems, opposite heart-shaped toothed leaves drooping, flower
//                                                    tassels hanging from the upper axils
//  sx_briar_low     Low briar                  58x24  briar canes arching low out of an old stool and rooting at their tips, a new cane rising from a
//                                                    rooted tip; near the floor the canes are bark-dark (no red within 12 px of it)
//  sx_pot_shards    Broken long tom            44x22  a tall pot fallen and broken: its root-ball still standing in the pot's foot ring, pot-bound
//                                                    roots round it and a cut stem; curved shards with the rim on one, crocks
//  sx_glass_shards  Glass shards               40x10  old glass lying flat in slivers, dull green with a glint on an edge, crumbs of putty
//  sx_moss_lumps    Moss on fallen bricks      44x16  two flue bricks fallen from the stove's flue (one sooted) and a quarry tile, moss cushions on
//                                                    them with a few fruiting stalks
//  sx_fallen_bar    Fallen glazing bar         58x15  a painted glazing bar fallen aslant onto a brick, the paint gone in patches, a strip of its
//                                                    glass lying in front of it with crumbs of putty
//  sx_croziers      Fern croziers              28x22  young fern croziers coiled tight on scaly stems coming up through a cracked quarry tile, one
//                                                    half unrolled, moss in the crack
import { mk, front, over, step, shade, stepAt, block, bar, bolt, nut, ring, disc, path, cord, rod, bend, board, flake, rustRun, rustSpot,
  weep, pane, leaf, cane, briarLeaf, frond, scrawl, lathe, Img, H, idx, cl, LX, LY, OL, PW, GZ, TC, BRI, BRS, I, RU, BZ, GD, WD, BK, LF, GR, ST, DP, MO,
  VG, FS, EA, CR, LM, IC, MS, NT, RB, RG, DT, BN, FB, RT, LE, HR, SH, E, Z } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sx_nettles
// square stems (two hard tones), opposite pairs of heart-shaped toothed leaves drooping off them, smaller up the stem, a nodding tip; thin
// flower tassels hanging from the upper axils
const nettles = () => mk(40, 30, (img) => { const fy = 29;
  const plant = (x0, ht, lean, seed) => { const P = path([[x0, fy], [x0 + lean * 0.3, fy - ht * 0.5], [x0 + lean, fy - ht], [x0 + lean + (lean >= 0 ? 2 : -2), fy - ht + 1.5]], 0.3), L = P[P.length - 1][2];
    for (const [x, y] of P) { img.px(Math.round(x), Math.round(y), NT[1]); img.px(Math.round(x) + 1, Math.round(y), NT[2]); }
    let k = 0; for (let s0 = 4 + H(seed, 1, 2) * 2; s0 < L - 2; s0 += 5.6, k++) { const p = P.find((q) => q[2] >= s0); if (!p) break; const [x, y] = p, f = s0 / L, len = 6 - f * 3, w = 2.3 - f * 1.1;
      for (const sg of [-1, 1]) { const edge = k % 2 === 1, L2 = edge ? len * 0.6 : len + 1; leaf(img, x + 0.5 + sg * 0.5, y, sg, edge ? 0.9 : 0.32, L2, edge ? w * 0.75 : w, NT, 1 + (sg > 0 && f > 0.3 ? 1 : 0), { heart: true, serr: L2 > 4 }); }
      if (f > 0.4 && f < 0.85 && k % 2 === 0) for (const sg of [-1, 1]) for (let j = 1; j <= 4; j++) img.px(Math.round(x + 0.5 + sg * (1.5 + j * 0.3)), Math.round(y + j), j % 2 ? NT[2] : NT[1]); }
    const [tx, ty] = P[P.length - 1]; leaf(img, tx, ty, lean >= 0 ? 1 : -1, 0.8, 3, 1.3, NT, 2, {}); };
  plant(9, 20, -3, 1); plant(30, 17, 3, 2); plant(19, 27, -1, 3); plant(36, 9, 2, 6);
  return []; });

// ------------------------------------------------------------ sx_briar_low
// an old black stool at the floor, two canes arching low over and down to root at their tips, a dead stub; a new cane rising off a rooted tip;
// near the floor every cane is bark-dark (no red within 12 px of it), the red only on the arches' lit ridges
const briarLow = () => mk(58, 24, (img) => { const fy = 23;
  const A = cane(img, [[6, fy - 1], [8, 13], [14, 5], [24, 2], [34, 5], [41, 12], [44, fy - 1]], { w: 3, seed: 1, gap: 6 });
  const B = cane(img, [[9, fy - 1], [13, 12], [20, 8], [27, 9], [31, 15], [32, fy - 1]], { w: 2, seed: 2 });
  cane(img, [[4, fy - 1], [2, 16], [3, 11], [6, 9]], { w: 2, seed: 3, dead: true });
  const C = cane(img, [[45, fy - 2], [48, 15], [52, 11], [56, 12], [57, 15]], { w: 2, seed: 4, gap: 5 });
  const at = (P, s) => P.find((q) => q[2] >= s) || P[P.length - 1];
  for (const [P, s, dx, dy, five] of [[A, 8, -1, -0.4, false], [A, 17, 0.2, -1, true], [A, 28, 1, -0.6, false], [A, 37, 1, 0.2, true], [B, 9, -0.6, -1, false], [B, 19, 0.6, -1, true], [C, 6, -1, -0.5, false], [C, 12, 0.4, -1, true]]) { const [x, y] = at(P, s); briarLeaf(img, x, y, dx, dy, { five, b: 1 }); }
  // the stool and the rooted tips: dark woody lumps, short roots into the floor
  for (let x = 2; x <= 11; x++) for (let y = fy - 3; y <= fy; y++) if (y > fy - 2 || (x > 3 && x < 10)) img.px(x, y, y === fy - 3 ? BK[3] : x > 8 ? BK[2] : BK[1]);
  for (const x of [31, 43]) { img.px(x, fy, BK[1]); img.px(x + 1, fy, BK[2]); img.px(x + 2, fy, BK[1]); img.px(x - 1, fy, BK[1]); }
  // no red near the floor
  const map = new Map([[BRI[2], BK[2]], [BRI[3], BK[3]], [BRI[4], BK[3]]]); for (let y = fy - 11; y <= fy; y++) for (let x = 0; x < 58; x++) { const c = img.get(x, y); if (img.a(x, y) && map.has(c)) img.px(x, y, map.get(c)); }
  return []; });

// ------------------------------------------------------------ sx_pot_shards
// a long tom fallen and broken: its root-ball standing in the pot's foot ring (pot-bound roots circling it, a cut stem on top); a big curved shard
// with the rim on it lying on its back, a smaller one leaning on the root-ball, crocks; the broken edges show the paler fabric
const potShards = () => mk(44, 22, (img) => { const fy = 21, rx = 11;
  // the root-ball: tapering to its foot, rounded at the top
  for (let y = 5; y <= fy; y++) { const hw = 6 - (y - 5) * 0.08 - (y === 5 ? 1.5 : 0); for (let x = Math.round(rx - hw); x < Math.round(rx + hw); x++) { if (y === 5 && H(x, 1, 6) > 0.6) continue; const u = (x + 0.5 - rx) / hw; img.px(x, y, y === 5 ? EA[4] : DT[u > 0.45 ? 3 : u < -0.5 ? 1 : 2]); } }
  for (const [y0, ph] of [[8, 0], [11, 2], [14, 1]]) for (let x = rx - 5; x < rx + 5; x++) { const y = y0 + Math.round(Math.sin((x + ph) * 0.7) * 0.8); if (img.a(x, y) && H(x >> 1, y0, 4) > 0.2) img.px(x, y, x > rx + 1 ? CR[0] : LM[0]); }
  for (const [x, y] of [[rx - 4, 9], [rx - 4, 10], [rx + 3, 12], [rx + 3, 13]]) img.px(x, y, CR[0]);
  // the plant gone woody and dead: a stem with two side twigs
  for (let y = 0; y < 5; y++) img.px(rx, y, BK[3]); for (const [x, y] of [[rx - 1, 2], [rx - 2, 1], [rx + 1, 3], [rx + 2, 2], [rx + 3, 2]]) img.px(x, y, BK[2]);
  // the foot ring of the pot, its top broken jagged
  for (let x = rx - 7; x < rx + 7; x++) { const top = fy - 4 - (H(x >> 1, 2, 7) > 0.5 ? 1 : 0) - (x === rx - 3 || x === rx + 4 ? 2 : 0); for (let y = top; y <= fy; y++) { const u = (x + 0.5 - rx) / 7; img.px(x, y, y === top ? TC[4] : TC[u > 0.5 ? 3 : u < -0.5 ? 1 : 2]); } }
  // the big shard lying on its back: a shallow curved trough, the rim's bead along its far end, the inside darker
  for (let x = 20; x <= 37; x++) { const u = (x - 20) / 17, dep = Math.round(3.5 * Math.sin(u * Math.PI)), top = fy - 2 - dep;
    for (let y = top; y <= fy; y++) img.px(x, y, y === top ? TC[4] : y === top + 1 ? TC[1] : y > fy - 1 ? TC[1] : TC[u > 0.6 ? 3 : 2]); }
  for (let y = fy - 6; y <= fy; y++) { img.px(36, y, TC[3]); img.px(37, y, TC[4]); img.px(38, y, TC[2]); } img.px(37, fy - 7, TC[4]);
  // a shard leaning on the root-ball, crocks
  for (let k = 0; k < 6; k++) for (let j = 0; j <= k; j++) img.px(17 + Math.floor(j / 2), fy - k + j - 0, j === 0 ? TC[4] : TC[2 + (k > 3 ? 1 : 0)]);
  for (const [x, w] of [[40, 3], [27, 2]]) for (let i = 0; i < w; i++) { img.px(x + i, fy, TC[2]); img.px(x + i, fy - 1, i === w - 1 ? TC[4] : TC[3]); }
  return []; });

// ------------------------------------------------------------ sx_glass_shards
// slivers of old glass lying flat: dull green, a glint on one edge only, the thick ones showing their green edge; crumbs of putty among them
const glassShards = () => mk(40, 10, (img) => { const fy = 9;
  const sliver = (x0, len, h, rise, seed) => { for (let i = 0; i < len; i++) { const f = i / len, top = fy - Math.round(h * Math.sin(Math.min(1, f * 1.3) * Math.PI * 0.5) * (1 - f * 0.35) + rise * f);
      for (let y = top; y <= fy; y++) img.px(x0 + i, y, y === top ? (f > 0.3 && f < 0.6 && H(i >> 2, seed, 5) > 0.3 ? GZ[5] : GZ[4]) : y === fy ? GZ[1] : GZ[2]); } };
  sliver(2, 9, 1, 0, 1); sliver(13, 12, 2, 1, 2); sliver(27, 6, 1, 0, 3); sliver(33, 5, 2, -1, 4);
  for (const [x, y] of [[11, fy - 1], [25, fy - 1], [31, fy - 1], [38, fy - 1]]) { img.px(x, y, CR[0]); img.px(x + 1, y, LM[0]); img.px(x, y + 1, LM[0]); img.px(x + 1, y + 1, CR[0]); }
  return []; });

// ------------------------------------------------------------ sx_moss_lumps
// two flue bricks fallen (one on its face, one aslant on it, its face sooted) and a quarry tile on the floor; moss cushions on their tops
// (dark at their feet, lit on the up-right), fruiting stalks with nodding capsules on the biggest
const mossLumps = () => mk(44, 16, (img) => { const fy = 15;
  const brick = (pts, soot) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); for (let y = Math.min(...ys); y <= Math.max(...ys); y++) for (let x = Math.min(...xs); x <= Math.max(...xs); x++) {
      let inside = true; for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length]; if ((bx - ax) * (y + 0.5 - ay) - (by - ay) * (x + 0.5 - ax) < 0) { inside = false; break; } } if (!inside) continue;
      const t = 2 + (H(x >> 1, y >> 1, 3) > 0.8 ? -1 : 0) + (x === Math.max(...xs) ? 1 : 0); img.px(x, y, soot && H(x, y >> 1, 9) > 0.35 ? BK[2] : TC[cl(t, 0, 5)]); } };
  brick([[2, 9], [17, 9], [17, fy], [2, fy]], false); for (let x = 2; x <= 17; x++) img.px(x, 9, TC[4]);
  brick([[15, 7], [26, 3], [28, 9], [17, 13]], true);
  for (let x = 29; x <= 42; x++) { img.px(x, fy - 1, x === 35 ? TC[0] : TC[4]); img.px(x, fy, x === 35 || x === 36 ? TC[0] : TC[2]); }
  // the moss: cushions of 2 px tufts, lit up and right
  const moss = (x0, x1, yTop, ht) => { for (let x = x0; x <= x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0 + 1), h = Math.round(ht * Math.sin(u * Math.PI) + 0.5);
      for (let j = 0; j < h; j++) { const y = yTop - j, tu = j === h - 1; img.px(x, y, tu ? (u > 0.5 ? GR[4] : GR[3]) : j === 0 ? GR[1] : GR[2]); } if (H(x >> 1, yTop, 5) > 0.6) img.px(x, yTop - h, GR[3]); } };
  moss(3, 15, 9, 3); moss(19, 26, 6, 2); moss(30, 36, fy - 2, 2); moss(0, 3, fy, 3);
  // fruiting stalks: thin, leaning one way, a nodding capsule each
  for (const [x, h] of [[6, 4], [8, 5], [11, 4], [13, 3]]) { for (let j = 0; j < h; j++) img.px(x + (j > h - 2 ? 1 : 0), 6 - j, RB[2]); img.px(x + 1, 6 - h, RB[1]); img.px(x + 2, 6 - h, RB[2]); }
  return []; });

// ------------------------------------------------------------ sx_fallen_bar
// a painted glazing bar fallen aslant onto a brick, its paint flaking; the strip of glass still in its putty lying under it on the floor
const fallenBar = () => mk(58, 15, (img) => { const fy = 14;
  // the brick it fell on
  for (let y = 7; y <= fy; y++) for (let x = 43; x <= 53; x++) img.px(x, y, y === 7 ? TC[4] : x === 53 ? TC[3] : (y === 10 && x > 45 ? TC[1] : TC[2]));
  // the bar: square-sectioned, its lit top face, the rebate groove along its side, a darker underside; the paint gone in a few patches
  rod(img, 3, fy - 2, 50, 5, 4, PW, 2, { put: (X, Y, t, u) => img.px(X, Y, u < 0.25 ? PW[1] : u < 0.5 ? PW[2] : u < 0.75 ? PW[3] : PW[4]) });
  for (const [x0, l] of [[14, 3], [30, 4]]) for (let i = 0; i < l; i++) { const x = x0 + i, y = Math.round(fy - 2 - (x - 3) * (fy - 7) / 47); over(img, x, y - 1, WD[3]); over(img, x, y, WD[2]); }
  for (const [x, y, c] of [[2, 11, WD[2]], [2, 12, WD[3]], [2, 13, WD[2]], [51, 3, WD[3]], [51, 4, WD[2]], [52, 4, WD[2]], [51, 5, WD[1]]]) img.px(x, y, c);
  // the strip of glass from it lying on the floor in front, its far edge glinting, putty crumbs along it
  for (let x = 8; x <= 34; x++) { img.px(x, fy - 1, x > 20 && x < 27 ? GZ[5] : GZ[3]); img.px(x, fy, GZ[1]); } for (const x of [11, 19, 30]) { img.px(x, fy - 2, LM[0]); img.px(x + 1, fy - 2, CR[0]); }
  return []; });

// ------------------------------------------------------------ sx_croziers
// a cracked quarry tile, moss in the crack; four croziers on scaly stems coming up through it, coiled tight, one half unrolled
const croziers = () => mk(28, 22, (img) => { const fy = 21;
  const crozier = (x0, ht, lean, r, seed, open) => { const cx = x0 + lean + (lean >= 0 ? r : -r) * 0.2, top = fy - ht, dir = lean >= 0 ? 1 : -1, pts = [[x0, fy - 1], [x0 + lean * 0.4, fy - ht * 0.5], [x0 + lean, top + r]];
      for (let k = 0; k <= 14; k++) { const a = Math.PI + k / 14 * Math.PI * 1.6, rr = r * (1 - k / 14 * 0.62); pts.push([x0 + lean + dir * (r + Math.cos(a) * rr), top + r + Math.sin(a) * rr]); }
      const P = path(pts, 0.3), L = P[P.length - 1][2];
      for (const [x, y, s, tx, ty] of P) { const w = s < L - 5 ? 2 : 1; for (let k = 0; k < w; k++) img.px(Math.round(x) + (dir > 0 ? k : -k), Math.round(y), k === 0 ? GR[2] : GR[3]); }
      for (const s0 of [2, 5, 8]) { const p = P.find((q) => q[2] >= s0); if (p) { img.px(Math.round(p[0]) - dir, Math.round(p[1]), RB[1]); img.px(Math.round(p[0]) - dir, Math.round(p[1]) - 1, RB[2]); } }
      if (open) for (const [s0, l] of [[ht * 0.55, 3], [ht * 0.7, 3], [ht * 0.82, 2]]) { const p = P.find((q) => q[2] >= s0); if (!p) continue; const [x, y] = p; for (const sg of [-1, 1]) for (let q = 1; q <= l; q++) img.px(Math.round(x + sg * q), Math.round(y - q * 0.5), sg > 0 ? GR[3] : GR[2]); } };
  // the tile, cracked through, its broken halves a little apart
  for (let x = 0; x < 28; x++) { if (x === 13 || x === 14) continue; for (let y = fy - 2; y <= fy; y++) img.px(x, y, y === fy - 2 ? TC[4] : x === 12 || x === 27 ? TC[3] : TC[2]); }
  crozier(12, 13, -3, 3, 1, false); crozier(15, 17, 2, 3.4, 2, true); crozier(13, 9, -1, 2.4, 3, false); crozier(16, 11, 5, 2.6, 4, false);
  for (const [x, y] of [[11, fy - 3], [12, fy - 3], [15, fy - 3], [16, fy - 3], [13, fy], [14, fy]]) img.px(x, y, x > 14 ? GR[3] : GR[1]);
  return []; });

export const ITEMS = [
  front('sx_nettles', 'A clump of stinging nettles: square stems, opposite heart-shaped toothed leaves drooping off them, thin flower tassels hanging from the upper axils', nettles),
  front('sx_briar_low', 'Briar canes arching low out of an old black stool and rooting at their tips, a new cane rising off a rooted tip; bark-dark near the floor', briarLow),
  front('sx_pot_shards', 'A long tom fallen and broken: the root-ball still standing in its foot ring with pot-bound roots round it and a cut stem; curved shards, the rim on one, and crocks', potShards),
  front('sx_glass_shards', 'Slivers of old glass lying flat on the floor, dull green with a glint on one edge, crumbs of putty among them', glassShards),
  front('sx_moss_lumps', 'Two flue bricks fallen from the stove\'s flue (one sooted) and a quarry tile, moss cushions on them with a few fruiting stalks', mossLumps),
  front('sx_fallen_bar', 'A painted glazing bar fallen aslant onto a brick, the paint gone in patches, a strip of its glass lying in front of it with crumbs of putty', fallenBar),
  front('sx_croziers', 'Young fern croziers coiled tight on scaly stems, coming up through a cracked quarry tile with moss in the crack, one half unrolled', croziers),
];
