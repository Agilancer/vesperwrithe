// The Menagerie scenery: FRONT pieces (at 'floor', layer 'front', drawn over Straker; roster of the group in _scenery_w). Kit: _scenery_kit2.mjs.
// All low and dull: the tallest (the straw) is under his knee. Nothing red near the floor.
// ROSTER (key, title, size w x h px as baked, what it is and why it belongs)
//  sx_straw_tufts    Kicked straw              54x15  straw kicked up off the bedding into three heaps of uneven height: matted dark straw under, loose
//                                                       straws laid across them, the top ones catching the light, stalks standing out of the crests
//  sx_sawdust        Swept sawdust             44x10  sawdust swept into a windrow (steep where the broom stopped, a long tail where it came from),
//                                                       curled shavings on it, one long shaving and a chip of oak in front
//  sx_gnawed_bone    Gnawed ox bone            34x11  one ox thigh bone, stained and old: its ball and knob at one end, the other end chewed off to a
//                                                       scalloped edge with the marrow hollow showing, tooth scores, a splinter beside it
//  sx_feathers       Moulted feathers          46x10  a drift from the aviary: a barred brown flight feather (its tip curled up off the floor), a grey
//                                                       dove's feather from under it, a small covert, tufts of down
//  sx_feed_scoop     Dropped feed scoop        38x10  a keeper's tin scoop dropped on its side: a round body with a slant-cut mouth and rolled rim,
//                                                       a riveted seam and a dent, a tube handle; oats heaped in its mouth and run out in a low fan
//  sx_bent_bars      Wrenched cage bars        49x15  a cage bar torn out with its leaded socket stone still on its foot, bent at the knee where it was
//                                                       wrenched, a stub of the torn cross-rail on its raised end; a snapped bar across it, worn bright
//                                                       where it ran through the rail
//  sx_chewed_tether  Chewed-through tether     48x11  a beast's tether rope: its eye spliced round an iron ring, the rope run out along the floor and
//                                                       over itself, its other end bitten flat and chewed through to a splayed fray
import { mk, front, over, block, bar, bolt, ring, path, rope, twine, pole, plank, solid, segD, circD, ellD, polyD, smin, claws, step, shade,
  H, idx, cl, lerp, LX, LY, GS, LS, I, RU, WD, BK, DP, ST, PA, RB, GM, FC, DT, LE, CR, LM, SN, RG, BN, EA, FB } from './_scenery_kit2.mjs';

// a 1 px line from (x0, y0) to (x1, y1), bowed by o.bow; c a colour or c(t, x, y)
function line(img, x0, y0, x1, y1, c, o = {}) { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(L * 2.5));
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t + (o.bow || 0) * 4 * t * (1 - t)); if (o.only && !o.only(x, y)) continue;
    img.px(x, y, typeof c === 'function' ? c(t, x, y) : c); } }

// ------------------------------------------------------------ sx_straw_tufts
// straw kicked up off the bedding into three heaps of different height: the matted straw under them dark, loose straws laid across them at
// shallow angles (lighter the higher they lie, the top ones lit), some running out past the heap; stalks standing out of the crests, one kinked
const strawTufts = () => { let hAt; return mk(54, 15, (img) => { const fy = 14;
  const humps = [[11, 5.5, 10], [30, 8.5, 13], [46.5, 4, 7.5]];
  hAt = (x) => { let h = 0; for (const [c, ht, hw] of humps) { const u = (x + 0.5 - c) / hw; if (Math.abs(u) < 1) h = Math.max(h, ht * Math.pow(Math.cos(u * Math.PI / 2), 1.1)); } return h + (h > 1 ? (H(x >> 1, 0, 31) - 0.5) * 1.2 : 0); };
  for (let x = 0; x < 54; x++) { const h = hAt(x); if (h < 0.8) continue; for (let y = Math.ceil(fy - h); y <= fy; y++) { const v = (fy - y) / h, seg = Math.floor((x + H(y, 1, 3) * 5) / 3);
    let t = v > 0.7 ? 2 : v > 0.3 ? 1 : 0; if (H(seg, y, 4) > 0.76) t++; else if (H(seg, y, 5) < 0.2) t--; img.px(x, y, ST[cl(t, 0, 3)]); } }
  // loose straws laid across the heaps at shallow angles, lighter the higher they lie
  for (let k = 0; k < 48; k++) { const x = 1 + H(k, 1, 21) * 52, h = hAt(x); if (h < 1.6) continue; const v = 0.15 + 0.75 * Math.pow(H(k, 2, 21), 0.6), y = fy - h * v, ang = (H(k, 3, 21) - 0.5) * 0.9, len = 5 + H(k, 4, 21) * 9;
    const base = v > 0.65 ? 3 : v > 0.4 ? 2 : 1, ca = Math.cos(ang) * len / 2, sa = Math.sin(ang) * len / 2, node = H(k, 5, 21);
    line(img, x - ca, y - sa, x + ca, y + sa, (t) => ST[cl(base - (Math.abs(t - node) < 0.06 ? 1 : 0), 0, 3)], { only: (X, Y) => Y <= fy && img.a(X, Y) }); } },
  // after the outline: straws lying out past the heaps and stalks standing out of the crests (fine, unoutlined), one kinked; a few tips lit
  (img) => { const fy = 14;
    for (const [x0, y0, x1, y1, c] of [[0, fy, 6, fy - 1.6], [16, fy - 1, 23, fy - 2.2], [38, fy - 1.2, 45, fy - 0.4], [49, fy - 1.5, 53, fy - 2.4], [20, fy - 7, 27, fy - 9.2], [33, fy - 7.8, 40, fy - 6.2]]) line(img, x0, y0, x1, y1, (t) => ST[t > 0.7 ? 3 : 2]);
    for (const [x, ang, len, kink, turn] of [[25, -1.1, 6, 0, 0], [31, -1.42, 9, 5, 0.95], [36, -0.62, 6, 0, 0], [9, -1.3, 5, 0, 0], [14, -0.5, 5, 0, 0], [45, -1.95, 4, 0, 0]]) {
      const y = Math.round(fy - hAt(x)) + 1; const ex = x + Math.cos(ang) * (kink || len), ey = y + Math.sin(ang) * (kink || len);
      line(img, x, y, ex, ey, (t) => ST[t > 0.65 ? 4 : t > 0.3 ? 3 : 2]); if (kink) { const a2 = ang + turn; line(img, ex, ey, ex + Math.cos(a2) * (len - kink), ey + Math.sin(a2) * (len - kink), ST[3]); } } }); };

// ------------------------------------------------------------ sx_sawdust
// sawdust swept into a windrow: its crest to the west where the broom stopped (a steep face in shade), a long tail east (lit) where it came from;
// grain in 2 px clots; curled shavings on it, a long shaving lying twisted in front, a chip of oak
const sawdust = () => mk(48, 10, (img) => { const fy = 9;
  const hAt = (x) => { const X = x + 0.5; if (X < 3 || X > 46) return 0; return (X < 13 ? 6 * Math.pow((X - 3) / 10, 0.6) : 6 * Math.pow(1 - (X - 13) / 33, 1.3)) + 0.5 * Math.sin(X * 0.55) * (X > 16 ? 1 : 0); };
  for (let x = 0; x < 48; x++) { const h = hAt(x); if (h < 0.7) continue; const top = fy - h, slope = hAt(x + 1) - hAt(x - 1);
    for (let y = Math.ceil(top); y <= fy; y++) { const d = y - top; let t = d < 1.4 ? (slope < -0.15 ? 2 : slope > 0.25 ? 1 : 2) : d < 3.2 ? 1 : 1; if (y >= fy - 1 && d > 1.4) t = 0;
      const g = H(x >> 1, y, 41); if (d > 1.4 && g > 0.84) t++; else if (g < 0.14) t--; t = Math.min(t, 2); img.px(x, y, PA[cl(t, 0, 3)]); } }
  // a chip of oak lying at the tail
  for (const [x, y, c] of [[40, fy - 1, BK[4]], [41, fy - 1, BK[4]], [42, fy - 1, BK[3]], [39, fy, BK[2]], [40, fy, BK[3]], [41, fy, BK[3]], [42, fy, BK[2]], [43, fy, BK[2]]]) img.px(x, y, c);
  // the long shaving lying in front: a flat ribbon in twists, its faces alternately lit and dark
  const P = path([[2, fy - 0.4], [6, fy - 1.8], [10, fy - 0.8], [14, fy - 2], [17, fy - 0.6]], 0.3);
  for (const [x, y, s] of P) { const tw = Math.sin(s * 0.9); img.px(Math.round(x), Math.round(y), tw > 0.45 ? CR[2] : tw < -0.3 ? CR[0] : CR[1]); if (Math.abs(tw) > 0.6) img.px(Math.round(x), Math.round(y) + 1, CR[0]); }
  return []; },
  // after the outline: curled shavings sitting on the drift, each a ribbon rolled into a C, its outside lit and its inside dark
  (img) => { const fy = 9, curl = (cx, cy, r, a0, a1) => { for (let a = a0; a <= a1; a += 0.1) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r); img.px(x, y, Math.cos(a) * LX + Math.sin(a) * LY > 0.2 ? CR[2] : CR[0]); } };
    const roll = (cx, cy, r, a0, a1) => { for (let a = a0; a <= a1; a += 0.08) { const c = Math.cos(a), sn = Math.sin(a); img.px(Math.round(cx + c * r), Math.round(cy + sn * r), c * LX + sn * LY > 0.55 ? CR[2] : CR[1]); img.px(Math.round(cx + c * (r - 1)), Math.round(cy + sn * (r - 1)), CR[0]); } };
    roll(10.5, fy - 7, 2.4, -3.3, 1.9); roll(30, fy - 4.6, 2, -2.6, 2.2);
    for (const [x, y, n] of [[21, fy - 6, 3], [38, fy - 2, 2]]) for (let i = 0; i < n; i++) { img.px(x + i, y - (i === n - 1 ? 1 : 0), CR[i === n - 1 ? 2 : 1]); } });

// ------------------------------------------------------------ sx_gnawed_bone
// one ox thigh bone, old and stained, lying on the floor: its ball on a neck and the knob beside it at the west end, the shaft, the east end chewed
// off to a scalloped edge with the marrow hollow showing; tooth scores in a set across the shaft, pits by the chewed end, a splinter beside it
const BO = [FB[0], BN[0], FB[2], BN[1], BN[2]];
const gnawedBone = () => mk(38, 11, (img) => { const fy = 10;
  // the shaft waisted in the middle and flaring to its ends; the ball up on its neck at the west end with the knob beside it; the east end wide
  // where the knuckle was, chewed off to scallops
  const sd = (X, Y) => { const u = (X - 19) / 11, r = 1.45 + 0.9 * Math.min(1, u * u); let d = segD(X, Y, 8, 6.4, 31, 6.8) - r;
    d = smin(d, circD(X, Y, 3.6, 3.6, 2.6), 0.8); d = smin(d, segD(X, Y, 4.6, 4.6, 8.5, 6.2) - 1.35, 0.7); d = smin(d, circD(X, Y, 9.4, 5.2, 1.9), 0.9);
    const cut = X - (33 + 1.3 * Math.sin(Y * 2.4 + 0.4)); return Math.max(d, cut); };
  solid(img, sd, BO, 1, { hw: 2, crown: 0.8, tone: (x, y, t, l, e) => (y >= 8 && t <= 1 ? 1 : t) });
  // the neck's shadow under the ball, so the ball reads round
  for (const [x, y] of [[5, 6], [6, 6], [6, 7]]) if (img.a(x, y)) img.px(x, y, BO[0]);
  // the marrow hollow at the chewed end, its near lip lit
  for (let y = 4; y <= 9; y++) for (let x = 29; x <= 34; x++) { if (!img.a(x, y)) continue; const u = (x + 0.5 - 32.2) / 1.7, v = (y + 0.5 - 6.9) / 1.4; if (u * u + v * v < 1) img.px(x, y, u > 0.5 ? BO[2] : DP[1]); }
  // tooth scores: a set of four across the shaft near the knob, a set of three by the chewed end, pits
  claws(img, 13.5, 5, 1.25, 3.6, 4, 2, { bow: 0.3, seed: 3, deep: BO[0] }); claws(img, 24.5, 5, 1.85, 3.4, 3, 2, { bow: 0.2, seed: 5, deep: BO[0] });
  for (const [x, y] of [[28, 8], [29, 4]]) { img.px(x, y, BO[0]); img.px(x + 1, y, BO[1]); }
  // the splinter lying in front of it
  line(img, 17, fy, 24, fy - 0.6, (t) => (t > 0.6 ? BO[3] : BO[2])); line(img, 18, fy, 22, fy, BO[1]);
  return []; });

// ------------------------------------------------------------ sx_feathers
// a feather drift from the aviary: a long barred flight feather (brown, three uneven bars, a split in its vane, its bare quill), a grey dove's
// feather lying over its tip, a small covert, and tufts of down
// a feather along pts (quill first): its vane wT px wide on the upper side and wB under, tapering to the tip, the quill bare at its foot; the rachis a
// pale line its whole length; o.bars: dark bars [from, to] in px along it; o.split: a gap in the upper vane at that length
function feather(img, pts, wT, wB, R, o = {}) { const P = path(pts, 0.2), L = P[P.length - 1][2], bare = o.bare ?? 0.14;
  for (const [x, y, s, tx, ty] of P) { const t = s / L; let nx = ty, ny = -tx; if (ny > 0) { nx = -nx; ny = -ny; }
    const prof = t < bare ? 0 : Math.pow(Math.sin(Math.min(1, (t - bare) / (1 - bare)) * Math.PI * 0.9 + 0.16), 0.7);
    for (const [side, W] of [[1, wT], [-1, wB]]) { const w = W * prof; for (let a = 0.5; a <= w; a += 0.35) { const sb = s - a * 0.9; if (o.split && Math.abs(sb - o.split) < 0.45 && side > 0) continue;
        let tone = side > 0 ? (a > w - 0.9 ? 2 : 1) : 1; if (o.bars && o.bars.some(([b0, b1]) => sb > b0 && sb < b1)) tone = 0;
        img.px(Math.round(x + nx * a * side), Math.round(y + ny * a * side), R[cl(tone, 0, R.length - 1)]); } } }
  for (const [x, y, s] of P) img.px(Math.round(x), Math.round(y), s / L < bare ? o.quill : s / L > 0.9 ? o.rachis[0] : o.rachis[1]); }
const feathers = () => mk(46, 11, (img) => { const fy = 10;
  // tufts of down behind: soft and ragged, pale only on top
  const down = (cx, cy, r, seed) => { for (let y = Math.floor(cy - r - 1); y <= fy; y++) for (let x = Math.floor(cx - r - 2); x <= cx + r + 2; x++) { const d = Math.hypot((x + 0.5 - cx) / 1.35, y + 0.5 - cy);
      if (d > r * (0.7 + 0.5 * H(x, y >> 1, seed))) continue; img.px(x, y, y < cy - 0.5 && d < r * 0.7 ? FB[2] : FB[1]); } };
  down(5, fy - 1.2, 1.9, 3); down(43, fy - 1.1, 1.7, 7);
  // the flight feather: a hawk's, brown with three uneven dark bars and a split in its vane; its quill bare at the west end
  feather(img, [[1, fy - 0.3], [10, fy - 1.4], [20, fy - 2.4], [28, fy - 4.2], [33, fy - 7.6]], 2.4, 1.1, [RB[0], RB[1], RB[2], RB[3]], { bars: [[11, 12.6], [17, 18.2], [24, 25.6]], split: 21, quill: CR[2], rachis: [CR[1], CR[1]] });
  // a grey dove's feather lying from under its tip, curling the other way
  feather(img, [[24, fy], [30, fy - 0.5], [36, fy - 1.6], [41, fy - 3.8]], 1.9, 0.9, [GM[0], GM[1], GM[1], GM[2]], { bare: 0.2, quill: FB[2], rachis: [FB[1], FB[2]] });
  // a small covert in front
  feather(img, [[13, fy], [16, fy - 0.7], [19, fy - 0.6]], 1.3, 0.6, [RB[0], RB[1], RB[2], RB[3]], { bare: 0.25, quill: CR[2], rachis: [CR[1], CR[1]] });
  return []; });

// ------------------------------------------------------------ sx_feed_scoop
// a keeper's tin feed scoop dropped on the floor: a round body lying along the floor, its mouth cut slantwise and open to the west with a rolled rim,
// a riveted seam, a tube handle out of its closed back; the oats it held heaped in its mouth and run out over the lip in a low fan
const feedScoop = () => mk(38, 12, (img) => { const fy = 11, x0 = 12, x1 = 27, top = fy - 8;
  // the body: a cylinder on its side, banded by the light across it; the mouth cut on the slant from the back's top down to the front's foot
  const mouthY = (x) => top + (x1 - x) * (5.2 / (x1 - x0));
  for (let x = x0; x <= x1; x++) for (let y = top; y <= fy; y++) { const v = (y + 0.5 - top) / (fy + 1 - top); if (y < mouthY(x) - 0.5) continue;
    let t = v < 0.22 ? 4 : v < 0.5 ? 3 : v < 0.82 ? 2 : 1; if (x === x1) t -= 1; img.px(x, y, I[cl(t, 0, 5)]); }
  // the inside of the far side seen in the mouth, dark, with the oats heaped in it; the rolled rim along the cut, lit
  for (let x = x0 + 1; x < x1; x++) { const y = Math.round(mouthY(x)); img.px(x, y, I[5]); for (let k = 1; k <= 2; k++) if (y + k < fy - 2) img.px(x, y + k, k === 1 ? I[0] : I[1]);
    if (x > x0 + 2 && x < x1 - 3 && H(x >> 1, 2, 55) > 0.3) img.px(x, y + 1, ST[x & 1 ? 3 : 2]); }
  // the seam: a lapped joint with rivets, and a dent
  for (let y = fy - 5; y <= fy; y++) img.px(22, y, I[1]); for (const y of [fy - 4, fy - 1]) img.px(23, y, I[4]);
  img.px(16, fy - 1, I[1]); img.px(17, fy - 1, I[1]); img.px(17, fy - 2, I[3]);
  // the tube handle out of the closed back, with the hole at its end to hang it by
  bar(img, x1 + 1, top + 2, 9, 2, 2, I); img.px(x1 + 1, top + 1, I[3]); img.px(x1 + 1, top + 4, I[1]); img.px(x1 + 8, top + 2, I[1]);
  // the oats run out over the lip in a low fan, single grains thrown further
  const hAt = (x) => { const X = x + 0.5; return X < 2 || X > x0 + 1 ? 0 : 2.4 * Math.pow((X - 2) / (x0 - 1), 0.7); };
  for (let x = 0; x <= x0 + 1; x++) { const h = hAt(x); if (h < 0.6) continue; for (let y = Math.ceil(fy - h); y <= fy; y++) { if (img.a(x, y)) continue; const d = y - (fy - h), g = H(x >> 1, y + (x & 1), 51);
    let t = d < 1.2 ? 3 : 2; if (g > 0.8) t++; else if (g < 0.22) t -= 1; if (y === fy) t = Math.min(t, 2); img.px(x, y, ST[cl(t, 1, 3)]); } }
  img.px(0, fy, ST[3]); img.px(1, fy, ST[2]);
  return []; });

// ------------------------------------------------------------ sx_bent_bars
// a cage bar torn out by a beast: its foot still in a lump of the leaded socket stone, the bar bent at the knee where it was wrenched (the bend
// lit, a split along it), its top end raised off the floor with a stub of the torn cross-rail on it; a snapped bar lying across it in front, worn bright where it ran through the rail
const bentBars = () => mk(52, 17, (img) => { const fy = 16;
  // the socket stone: a broken lump of the kerb with the lead run round the bar's foot
  solid(img, (X, Y) => polyD(X, Y, [[1, fy + 0.4], [1.6, fy - 4], [4, fy - 6.2], [8.6, fy - 5.6], [10.6, fy - 3], [10, fy + 0.4]]), SN, 2, { hw: 2, crown: 0.8 });
  for (const [x, y] of [[3, fy - 3], [6, fy - 4], [8, fy - 2]]) { img.px(x, y, SN[1]); img.px(x + 1, y, SN[3]); }
  // the bar: along the floor to the knee, then up
  pole(img, 8, fy - 3.4, 28, fy - 2.2, 3, I, 2); pole(img, 28, fy - 2.2, 46, fy - 11.5, 3, I, 2);
  for (let k = -1; k <= 1; k++) { img.px(28 + k, fy - 4, I[4]); } img.px(27, fy - 2, I[1]); img.px(28, fy - 2, I[1]);
  // the lead round its foot (dull, lighter than the iron)
  for (let y = fy - 5; y <= fy - 2; y++) for (let x = 7; x <= 9; x++) img.px(x, y, y === fy - 5 ? LM[2] : x === 9 ? LM[1] : LM[0]);
  // its broken top: a jagged end
  img.px(47, fy - 13, I[3]); img.px(46, fy - 13, I[2]);
  // the snapped bar lying across in front
  // (the bright collar worn where it ran through the rail, a dark band of scale either side of it)
  pole(img, 15, fy - 0.6, 41, fy - 1.8, 3, I, 2, { tone: (s, k, t) => (s > 12 && s < 15.5 ? t + 1 : (s > 10.5 && s <= 12) || (s >= 15.5 && s < 17) ? (k === 0 ? t : t - 1) : t) });
  // a stub of the torn cross-rail still on the raised arm: a flat strap with its rivet, bent
  for (let j = 0; j < 7; j++) { const x = 39 + Math.round(j * 0.35), y = fy - 13 + j; img.px(x, y, j === 0 ? I[4] : I[3]); img.px(x + 1, y, I[2]); } img.px(40, fy - 10, I[1]); img.px(41, fy - 10, I[4]);
  // stone chips by the socket
  for (const [x, y, w] of [[12, fy, 3], [0, fy, 2]]) for (let i = 0; i < w; i++) { img.px(x + i, y, SN[i === w - 1 ? 3 : 2]); if (w > 2 && i === 1) img.px(x + i, y - 1, SN[3]); }
  return []; });

// ------------------------------------------------------------ sx_chewed_tether
// a beast's tether rope run out along the floor: its eye spliced round an iron ring at the west end, the rope over itself once, its east end bitten
// flat (dark with spit) and chewed through to a splayed fray
const chewedTether = () => mk(48, 13, (img) => { const fy = 12;
  ring(img, 5.5, fy - 4.5, 2.3, 4.3, I, 2);
  // the eye round the ring and the splice's tucks
  rope(img, [[8.5, fy - 6.5], [11, fy - 5], [14, fy - 2.5], [18, fy - 1.5]], { w: 3, R: RG, b: 2 }); rope(img, [[8.5, fy - 2], [11.5, fy - 1.4], [15, fy - 1.6]], { w: 3, R: RG, b: 1 });
  for (const x of [12, 15]) { img.px(x, fy - 3, RG[4]); img.px(x + 1, fy - 2, RG[1]); }
  // the run of rope: out east, back over itself, then on to the chewed end
  rope(img, [[17, fy - 1.5], [26, fy - 1.2], [33, fy - 1.6], [36, fy - 3.5], [32, fy - 5.6], [27, fy - 4], [25, fy - 1.6], [28, fy - 0.8]], { w: 3, R: RG, b: 2, to: 40 });
  rope(img, [[28, fy - 1], [34, fy - 1.2], [38, fy - 1.6], [41, fy - 2]], { w: 3, R: RG, b: 2, tone: (s, k, t) => (s > 7 ? t - 1 : t) });
  // the bitten end: flattened, then the fray splaying out
  for (const [dx, dy, len, c] of [[1, -1.4, 5, RG[3]], [1, -0.2, 6, RG[2]], [1, 0.8, 4, RG[1]], [0.6, -2.4, 3, RG[2]]]) { const x0 = 41, y0 = fy - 2; line(img, x0, y0, x0 + dx * len, y0 + dy * len * 0.6, (t) => (t > 0.7 ? c : RG[1]), { bow: dy > 0 ? 0.6 : -0.4 }); }
  return []; });

export const ITEMS = [
  front('sx_straw_tufts', 'Kicked straw: straw kicked up off the bedding into three heaps, loose straws across them and stalks standing out of the crests', strawTufts),
  front('sx_sawdust', 'Swept sawdust: a windrow of sawdust, steep where the broom stopped, curled shavings on it, a long shaving and an oak chip in front', sawdust),
  front('sx_gnawed_bone', 'A gnawed ox bone: one old stained thigh bone, its far end chewed off to the marrow, tooth scores across it, a splinter by it', gnawedBone),
  front('sx_feathers', 'Moulted feathers: a barred brown flight feather, a grey dove\'s feather over it, a small covert and tufts of down', feathers),
  front('sx_feed_scoop', 'A dropped feed scoop: a keeper\'s tin scoop on its side, its slant mouth to the west, the oats run out of it in a low fan', feedScoop),
  front('sx_bent_bars', 'Wrenched cage bars: a bar torn out with its leaded socket stone on its foot, bent at the knee, a snapped bar across it', bentBars),
  front('sx_chewed_tether', 'A chewed-through tether: a rope spliced round an iron ring, run out over itself, its far end bitten through to a fray', chewedTether),
];
