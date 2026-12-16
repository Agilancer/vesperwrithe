// Mages' Rise scenery: FRONT-layer pieces (sx_, at 'floor', layer 'front', drawn over him, at most 40 tall; roster in _scenery_w.mjs).
// Kit: _scenery_kit2.mjs. All low (12 to 24 px) and a step darker than touchable things, so they never fight him: the wreck of the Rise's
// wards after the Duke's men came through (shards, a broken ward-tile, a fallen orb-lamp, a sunk ward-bollard, pried inlay, slipped slates,
// the guard's colours torn down). No gold on the walking line but dull bronze; the one glyph alight is faint.
import { mk, front, over, step, shade, block, bolt, glyph, glyphPx, ring, path, crystal, H, idx, cl, lerp,
  PL, ST, DP, I, BZ, GV, GL, IC, WD, SH, BR } from './_scenery_kit2.mjs';

// a low heap of grit and broken stone from x0 to x1 standing on the foot row, hm at its crown: lit along its crest and east flank, darker
// at the foot, small dressed chips (2 to 4 px, lit on top) lying on it; returns its mask
function rubble(img, x0, x1, foot, hm, R, b, seed = 1, o = {}) {
  const w = x1 - x0, peak = o.peak ?? 0.5;
  const prof = (x) => { if (x < x0 || x > x1) return 0; const u = (x - x0) / w, s = u < peak ? Math.sin(u / peak * Math.PI / 2) : Math.cos((u - peak) / (1 - peak) * Math.PI / 2);
    return Math.max(1, Math.round(Math.pow(s, 0.8) * hm + (H(x >> 1, 3, seed) - 0.5) * 1.4)); };
  const inM = (x, y) => x >= x0 && x <= x1 && y <= foot && y > foot - prof(x);
  for (let x = x0; x <= x1; x++) for (let y = foot - prof(x) + 1; y <= foot; y++) { let t = b; if (!inM(x, y - 1)) t += 1; else if (!inM(x + 1, y - 1) && x > x0 + w * peak) t += 1;
    if (y >= foot - 1 && H(x, y, seed) > 0.3) t -= 1; if (H(x >> 1, y >> 1, seed + 5) > 0.82 && t > b - 1) t -= 1; img.px(x, y, idx(R, t)); }
  for (let k = 0; k < (o.chips ?? Math.round(w / 5)); k++) { const cx = x0 + 2 + Math.floor(H(k, 1, seed + 9) * (w - 4)), cw = 2 + Math.floor(H(k, 2, seed + 9) * 3), top = foot - prof(cx) - (H(k, 4, seed) > 0.5 ? 1 : 0);
    for (let i = 0; i < cw; i++) { img.px(cx + i, top, idx(R, b + (i === cw - 1 ? 3 : 2))); img.px(cx + i, top + 1, idx(R, b + (i === cw - 1 ? 1 : 0))); } }
  return inM;
}

// ------------------------------------------------------------ sx_crystal_shards
// ward-crystal broken out of a breach and fallen: long splinters lying in the grit, dark (only their tips catch the light), one snapped stub
// still standing in a lump of its rock with its broken top showing a paler face; grit chips over their buried roots
const crystalShards = () => mk(48, 16, (img) => {
  const foot = 15;
  rubble(img, 2, 44, foot, 5, ST, 1, 3, { peak: 0.45, chips: 0 });
  // the stub's rock and the stub, snapped across
  for (let y = foot - 7; y <= foot; y++) for (let x = 19; x <= 30; x++) { const u = (x + 0.5 - 24.5) / 6, v = (foot + 1 - y) / 8; if (u * u + v * v * 0.9 > 1) continue; const l = u * 0.6 + v * 0.8; img.px(x, y, ST[l > 0.7 ? 4 : l > 0.25 ? 3 : 2]); }
  crystal(img, 24, foot - 5, 0.18, -1, 11, 2.4, GV, 1, { root: 2 });
  for (let y = 0; y < foot - 11; y++) for (let x = 20; x < 30; x++) img.px(x, y, 0);
  for (let x = 22; x <= 27; x++) { const y = foot - 11 + (x === 23 || x === 26 ? 1 : 0); if (img.a(x, y)) { img.px(x, y, GV[x > 24 ? 3 : 2]); if (img.a(x, y - 1)) img.px(x, y - 1, 0); } }
  // the splinters lying in the grit
  crystal(img, 6, foot - 3, 1, -0.22, 15, 1.7, GV, 1, { root: 3, tip: 3 });
  crystal(img, 41, foot - 2, -1, -0.3, 11, 1.5, GL, 1, { root: 3, tip: 3 });
  crystal(img, 31, foot - 1, 1, -0.06, 7, 1.2, GL, 1, { root: 1, tip: 2 });
  crystal(img, 15, foot - 2, -0.45, -0.9, 5, 1.2, GV, 1, { root: 1, tip: 2 });
  // grit over their roots, a chip or two
  for (const [x, w] of [[4, 4], [38, 4], [13, 3], [29, 3]]) for (let i = 0; i < w; i++) { img.px(x + i, foot - 2, ST[i === w - 1 ? 4 : 3]); img.px(x + i, foot - 1, ST[i === w - 1 ? 2 : 1]); }
  for (const [x, y] of [[34, foot - 3], [9, foot - 1]]) { img.px(x, y, GV[1]); img.px(x + 1, y, GV[2]); img.px(x, y + 1, GV[0]); img.px(x + 1, y + 1, GV[1]); }
  return [];
});

// ------------------------------------------------------------ sx_glyph_tile
// a ward-tile from the floor of a ward circle, broken across and fallen: the larger half canted against a lump of rubble with its sunk field
// and the glyph cut in it still faintly alight, the broken edge ragged; the lesser half lying flat at its foot, the glyph dead in it
const glyphTile = () => mk(42, 21, (img) => {
  const foot = 20;
  rubble(img, 16, 39, foot, 9, ST, 1, 7, { peak: 0.35, chips: 4 });
  // the canted half: a slab 15 wide and 16 high leaning east by 5 over its height; its top edge shows its thickness
  const X0 = 4, Hh = 16, Ww = 15, sh = (y) => Math.round(5 * (foot - y) / Hh), brk = (j) => Math.round(3 + 2.5 * Math.sin(j * 0.9) + j * 0.25);
  const inT = (x, y) => { const j = foot - y; if (j < 0 || j >= Hh) return false; const i = x - X0 - sh(y); return i >= 0 && i < Ww - brk(j); };
  for (let y = foot - Hh - 1; y <= foot; y++) for (let x = X0; x < X0 + Ww + 6; x++) { if (!inT(x, y)) continue; const i = x - X0 - sh(y), j = foot - y, iw = Ww - brk(j);
    let t = 2; if (j === Hh - 1) t = 5; else if (j === Hh - 2) t = 4; else if (i === 0) t = 1; else if (i >= iw - 1) t = 3;
    else if (i >= 2 && i < iw - 1 && j >= 2 && j <= Hh - 4) t = 2 + (i === 2 ? -1 : 0) + (j === Hh - 4 ? -1 : 0); else t = 3;
    if (j === 0) t -= 1; img.px(x, y, PL[cl(t, 0, 7)]); }
  // the broken edge a step paler (fresh stone), a crack from it
  for (let y = foot - Hh + 2; y <= foot; y++) { let x = X0 + Ww + 6; while (x > X0 && !inT(x, y)) x--; if (x > X0 + 2) { img.px(x, y, PL[4]); } }
  for (const [x, y] of [[X0 + 9, foot - 6], [X0 + 8, foot - 5], [X0 + 8, foot - 4], [X0 + 7, foot - 3]]) over(img, x + sh(y), y, PL[1]);
  // the glyph in its sunk field, sheared with the slab: faintly alight
  const P = glyphPx(4, 0, 0, 6, 9); for (const [gx, gy] of P) { const y = foot - Hh + 4 + gy, x = X0 + 3 + gx + sh(y); if (!inT(x, y)) continue; img.px(x, y, H(gx, gy, 4) < 0.18 ? GV[3] : GV[2]); if (inT(x, y + 1) && !P.some(([a, b]) => a === gx && b === gy + 1)) step(img, x, y + 1, 1); }
  // the lesser half lying flat in front: a slab 13 long and 3 thick, its top lit, its dead glyph groove along the top face
  for (let x = 20; x <= 33; x++) { const end = x === 20 || x === 33; for (let j = 0; j < 3; j++) { const y = foot - 2 + j; if (end && j === 0) continue; img.px(x, y, PL[j === 0 ? (x > 29 ? 5 : 4) : j === 1 ? 3 : 1]); } }
  for (const x of [23, 24, 27, 28, 29]) img.px(x, foot - 2, PL[2]);
  return [];
});

// ------------------------------------------------------------ sx_fallen_orb
// an orb-lamp come down from its chain: the slate hood lying on its side with its brass eave and its dark mouth, the frosted orb smashed to
// the lower half of its shell (ragged rim, its inside showing over the break), its iron equator band torn off and lying bent with a brass
// plate still riveted to it; frosted sherds round it
const fallenOrb = () => mk(44, 17, (img) => {
  const foot = 16;
  // the hood: a cone lying on its flank, apex west, mouth east
  const ax = 3, mx = 14, hr = (x) => (x - ax) / (mx - ax) * 5.5;
  for (let x = ax; x <= mx; x++) { const r = hr(x), top = Math.round(foot - 2 * r); for (let y = top; y <= foot; y++) { const v = (y - top) / Math.max(1, foot - top); img.px(x, y, I[v < 0.2 ? 3 : v < 0.55 ? 2 : 1]); } }
  for (let y = foot - 11; y <= foot; y++) { const v = (y + 0.5 - (foot - 5.5)) / 5.8; if (Math.abs(v) > 1) continue; const e = Math.round(1.6 * Math.sqrt(1 - v * v)); img.px(mx - e, y, BZ[3]); img.px(mx + e, y, BZ[v < 0 ? 4 : 2]); for (let x = mx - e + 1; x < mx + e; x++) img.px(x, y, DP[v < -0.3 ? 0 : 1]); }
  img.px(ax, foot, I[2]); img.px(ax - 1, foot, I[1]);
  // the broken orb: the lower half-shell, cup up, its rim ragged; the back of its inside showing above the front break
  const cx = 25.5, cy = foot - 6.5, r = 7.3, rim = (x) => cy - 0.5 + Math.round(2.2 * Math.sin(x * 1.7) + 1.3 * Math.sin(x * 0.6 + 1));
  for (let y = Math.floor(cy - 3); y <= foot; y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy) / r; if (u * u + v * v > 1) continue;
    if (y < rim(x)) { if (y >= cy - 1.5 && Math.abs(u) < 0.86) img.px(x, y, SH[1]); continue; }
    const l = u * 0.6 - v * 0.8 + 0.3 * Math.sqrt(Math.max(0, 1 - u * u - v * v)); img.px(x, y, SH[l > 0.45 ? 3 : l > -0.15 ? 2 : 1]); }
  for (let x = Math.floor(cx - r) + 1; x < cx + r; x++) { const y = rim(x); if (img.a(x, y) && img.get(x, y) !== SH[1]) img.px(x, y, SH[x > cx ? 4 : 3]); }
  // the torn equator band: an iron strip lying bent from under the shell to its east, a brass plate riveted on it
  const B = path([[30, foot - 0.5], [35, foot - 1], [39, foot - 4], [41.5, foot - 8], [40, foot - 10]], 0.3);
  for (const [x, y] of B) { const X = Math.round(x), Y = Math.round(y); img.px(X, Y, I[4]); img.px(X, Y + 1, I[2]); }
  for (const [x, y] of [[36, foot - 3]]) { img.px(x, y, BZ[4]); img.px(x + 1, y, BZ[5]); img.px(x, y + 1, BZ[2]); img.px(x + 1, y + 1, BZ[3]); }
  // the sherds: curved flakes of frosted glass, each lit on its upper edge
  for (const [x, y, w] of [[15, foot, 3], [34, foot, 2], [18, foot - 1, 2], [42, foot, 2]]) for (let i = 0; i < w; i++) { img.px(x + i, y, SH[2]); if (i > 0) img.px(x + i, y - 1, SH[3]); }
  return [];
});

// ------------------------------------------------------------ sx_sunk_bollard
// a squat ward-bollard at the edge of a ward circle, its footing heaved so it stands sunk and leaning: an octagonal post of ward-stone (west
// face dark, broad face, lit east face) under a four-sided cap, an iron collar riveted round its neck with a ring on a staple, a sunk band
// cut with two glyphs (one still faintly alight); rubble heaved round its foot
const sunkBollard = () => mk(28, 26, (img) => {
  const foot = 25, top = 3, bx = 7, W = 14, lean = (y) => -Math.round((foot - y) / 9);
  const col = (x, y) => x - bx - lean(y);
  // the post
  for (let y = top + 6; y <= foot; y++) for (let i = 0; i < W; i++) { let t = i < 3 ? 2 : i >= W - 3 ? 4 : 3; if (i === 0) t = 1; if (i === W - 1) t = 5; if (i === 3 || i === W - 3) t -= 1;
    if (H(i >> 1, y >> 1, 11) > 0.86) t -= 1; img.px(bx + i + lean(y), y, PL[t]); }
  // the cap: four facets rising to a short ridge, the east facet lit, the west dark, its front a step over the post
  for (let y = top; y < top + 6; y++) { const j = y - top, inset = Math.round((5 - j) * 1.1); for (let i = inset; i < W - inset; i++) { const u = (i + 0.5) / W;
      let t = j === 5 ? 3 : u < 0.28 ? 2 : u > 0.72 ? 5 : 4; if (j === 5) t = u > 0.72 ? 4 : u < 0.2 ? 2 : 3; img.px(bx + i + lean(y), y, PL[t]); } }
  for (let i = 0; i < W; i++) img.px(bx + i + lean(top + 6), top + 6, PL[i < 3 ? 1 : 2]);
  for (const [i, j] of [[10, 2], [11, 2], [11, 3]]) step(img, bx + i + lean(top + j), top + j, -2);
  // the iron collar and its staple and ring
  for (const y of [top + 8, top + 9, top + 10]) for (let i = 0; i < W; i++) img.px(bx + i + lean(y), y, I[y === top + 8 ? (i > W - 4 ? 5 : 4) : y === top + 9 ? (i > W - 4 ? 3 : 2) : 1]);
  for (const i of [2, 10]) bolt(img, bx + i + lean(top + 9), top + 8, I, 3);
  ring(img, bx + 6.5 + lean(top + 13), top + 14, 1.2, 2.6, I, 3);
  // the sunk glyph band; its two glyphs
  const gy = top + 18; for (let y = gy; y < gy + 6; y++) for (let i = 2; i < W - 2; i++) step(img, bx + i + lean(y), y, y === gy ? -2 : -1);
  for (let i = 2; i < W - 2; i++) step(img, bx + i + lean(gy + 6), gy + 6, 1);
  glyph(img, 6, bx + 3 + lean(gy + 2), gy + 1, 3, 4, { R: PL, b: 3 }); glyph(img, 2, bx + 8 + lean(gy + 2), gy + 1, 3, 4, { glow: true, hot: 0.1, seed: 9 });
  // the heave round its foot, drawn over it
  rubble(img, 1, 26, foot, 5, ST, 1, 13, { peak: 0.55, chips: 5 });
  return [];
});

// ------------------------------------------------------------ sx_pried_inlay
// the ward circle's inlay pried up: a broken flag lifted aslant on its rubble with the groove the inlay ran in, the bronze strip peeled up out
// of it in a curl with its bent nails along its underside, the crowbar that did it dropped across the grit in front, its claw split
const priedInlay = () => mk(48, 17, (img) => {
  const foot = 16;
  rubble(img, 2, 30, foot, 4, ST, 1, 17, { peak: 0.6, chips: 3 });
  // the lifted flag: a slab 16 long, 3 thick, its west end on the grit, its east end raised 4
  const fy = (x) => foot - 2 - Math.round((x - 4) / 16 * 4);
  for (let x = 4; x <= 20; x++) { const y0 = fy(x); for (let j = 0; j < 4; j++) img.px(x, y0 + j - 1, ST[j === 0 ? 5 : j === 1 ? 4 : j === 3 ? 2 : 3]); }
  for (let x = 6; x <= 19; x++) img.px(x, fy(x) - 1, DP[1]);
  for (let y = fy(20) - 1; y <= fy(20) + 2; y++) img.px(21, y, ST[3]);
  // the peeled strip: out of the groove's east end, curling up and over
  const S = path([[19, fy(19) - 1.5], [24, fy(19) - 3], [28, 4.5], [31, 2], [34.5, 2.5], [35.5, 5.5], [33.5, 7.5]], 0.25);
  let k = 0; for (const [x, y] of S) { const X = Math.round(x), Y = Math.round(y); img.px(X, Y, BZ[3]); img.px(X + 1, Y, BZ[X > 31 ? 4 : 3]); img.px(X, Y + 1, BZ[1]); k++; }
  for (const [x, y] of S) { const X = Math.round(x), Y = Math.round(y); if (!img.a(X, Y - 1)) img.px(X, Y, BZ[X > 27 ? 5 : 4]); }
  // its nails, bent, along its underside
  for (const [x, y, dx] of [[23, 13, 1], [27, 9, 1], [33, 7, -1]]) { img.px(x, y, I[3]); img.px(x + dx, y + 1, I[2]); img.px(x + dx, y + 2, I[2]); }
  // the crowbar across the grit: a hexagonal iron bar, the claw at its east end hooked up and split, the chisel end at the west
  for (let x = 12; x <= 41; x++) { const y = foot - 1 - Math.round((x - 12) / 29 * 2); img.px(x, y, I[x > 30 ? 4 : 3]); img.px(x, y + 1, I[1]); }
  for (const [x, y, c] of [[42, foot - 4, I[4]], [43, foot - 5, I[4]], [43, foot - 6, I[3]], [44, foot - 7, I[4]], [42, foot - 3, I[2]], [43, foot - 4, I[2]], [45, foot - 7, I[3]]]) img.px(x, y, c);
  img.px(44, foot - 6, 0); img.px(11, foot - 1, I[2]); img.px(10, foot, I[1]);
  return [];
});

// ------------------------------------------------------------ sx_slipped_slates
// slates slipped from a tower's skin and broken on the flags: a few lying in a fallen fan (each a thin slab, its upper edge lit), two lozenge
// slates leaning on the heap with their nail holes, one snapped across its lower point; a bent slate nail by them
const slippedSlates = () => mk(46, 15, (img) => {
  const foot = 14;
  // the flat ones, in an overlapping fan, each 2 thick, tilted a little
  for (const [x0, len, y0, d] of [[2, 15, foot - 1, 0], [10, 14, foot - 3, -1], [24, 13, foot - 1, 0], [30, 12, foot - 3, 1], [17, 10, foot - 4, 0]]) for (let i = 0; i < len; i++) { const y = y0 + Math.round(d * i / len);
    img.px(x0 + i, y, I[i === len - 1 ? 4 : 3]); img.px(x0 + i, y + 1, I[i === len - 1 ? 2 : 1]); }
  // the leaning lozenges: diamonds 9 wide and 12 high, lit on their east halves, a nail hole near the top point
  const loz = (cx, by, k, snap) => { const hy = 5.5, hw = 4.5, cy = by - hy; for (let y = Math.floor(cy - hy); y <= by; y++) for (let x = Math.floor(cx - hw); x <= Math.ceil(cx + hw); x++) {
      const u = (x + 0.5 - cx) / hw, v = (y + 0.5 - cy) / hy; if (Math.abs(u) + Math.abs(v) > 1) continue; if (snap && v > 0.35 + 0.15 * Math.sin(x * 2.1)) continue;
      let t = u > 0.1 ? 3 : 2; if (Math.abs(u) + Math.abs(v) > 0.8) t += u > 0 && v < 0 ? 1 : -1; img.px(x, y, I[t]); }
    img.px(Math.round(cx) - 1, Math.round(cy - hy) + 3, DP[0]); img.px(Math.round(cx), Math.round(cy - hy) + 3, DP[0]); };
  loz(15.5, foot - 2, 0, false); loz(33.5, foot - 1, 1, true);
  // the snapped-off point lying by it
  for (const [x, y, c] of [[40, foot, I[2]], [41, foot, I[3]], [42, foot, I[3]], [41, foot - 1, I[4]]]) img.px(x, y, c);
  // the bent nail
  for (const [x, y, c] of [[6, foot - 3, I[4]], [7, foot - 3, I[4]], [7, foot - 2, I[2]], [8, foot - 2, I[2]], [9, foot - 3, I[3]]]) img.px(x, y, c);
  return [];
});

// ------------------------------------------------------------ sx_torn_colours
// the guard's colours torn down: the royal-blue banner trodden into a low heap of folds, its pale border running through them and one
// swallow-tail point thrown out flat at its east end, the turned staff it hung from snapped and lying across it, a bronze finial at its foot
const tornColours = () => mk(54, 17, (img) => {
  const foot = 16, x0 = 4, x1 = 40, hm = 9;
  const prof = (x) => { if (x < x0 || x > x1) return 0; const u = (x - x0) / (x1 - x0); return Math.max(1, Math.round(Math.pow(Math.sin(u * Math.PI), 0.7) * hm + Math.sin(x * 0.7) * 1.2)); };
  const inM = (x, y) => y <= foot && y > foot - prof(x);
  const z = (x, y) => Math.sin(x / 4.2 + y / 3.1) * 1.1 + Math.sin(x / 2.6 - y / 5 + 1.3) * 0.6;
  // the heap: broad folds lit on their upper east slopes
  for (let x = x0; x <= x1; x++) for (let y = foot - prof(x) + 1; y <= foot; y++) { const gx = z(x + 1, y) - z(x - 1, y), gy = z(x, y - 1) - z(x, y + 1), l = gx * 0.6 + gy * 0.8;
    let t = 1 + (l > 0.55 ? 1 : l < -0.55 ? -1 : 0); if (!inM(x, y - 1)) t += 1; if (y >= foot - 1) t -= 1; img.px(x, y, GL[cl(t, 0, 3)]); }
  // the pale border running through the folds
  for (let x = x0 + 3; x <= x1 - 2; x++) { const y = Math.round(foot - 3 - 2.6 * Math.sin((x - x0) / 6.5) - (x > 22 ? 1 : 0)); for (const [dy, b] of [[0, 4], [1, 3]]) { if (!inM(x, y + dy)) continue; const gx = z(x + 1, y) - z(x - 1, y); img.px(x, y + dy, ST[cl(b + (gx > 0.5 ? 1 : gx < -0.5 ? -1 : 0) + (dy ? 0 : 0), 2, 6)]); } }
  // the swallow-tail thrown out flat east of the heap, its border along its edges
  for (let x = x1 - 2; x <= 52; x++) for (let y = foot - 4; y <= foot; y++) { const i = x - (x1 - 2); if (y === foot - 4 && i > 9) continue; if (y === foot - 2 && i > 6) continue; if (y === foot - 3 && i > 8) continue; if (i > 12 - (y === foot ? 0 : 1)) continue;
    const edge = y === foot - 4 || y === foot || (i > 6 && (y === foot - 3 || y === foot - 1)); img.px(x, y, edge ? ST[y === foot ? 2 : 4] : GL[y === foot - 1 ? 1 : 2]); }
  // the snapped staff lying across: from its finial on the grit at the west, over the heap, to its splintered end
  const s0 = [2, foot - 1], s1 = [37, foot - 9];
  for (let k = 0; k <= 70; k++) { const t = k / 70, x = Math.round(lerp(s0[0], s1[0], t)), y = Math.round(lerp(s0[1], s1[1], t)); img.px(x, y, WD[x > 26 ? 4 : 3]); img.px(x, y + 1, WD[1]); }
  for (const [x, y, c] of [[38, foot - 10, WD[4]], [38, foot - 9, WD[2]], [39, foot - 11, WD[3]], [37, foot - 11, WD[3]]]) img.px(x, y, c);
  for (const [x, y, c] of [[0, foot - 1, BZ[3]], [1, foot - 1, BZ[4]], [0, foot, BZ[1]], [1, foot, BZ[2]], [-0, foot - 2, BZ[2]], [1, foot - 2, BZ[4]]]) img.px(x, y, c);
  // two of its loops still on the staff
  for (const lx of [16, 24]) { const t = (lx - s0[0]) / (s1[0] - s0[0]), y = Math.round(lerp(s0[1], s1[1], t)); img.px(lx, y - 1, GL[2]); img.px(lx + 1, y - 1, GL[3]); img.px(lx, y + 2, GL[1]); img.px(lx + 1, y + 2, GL[2]); }
  return [];
});

export const ITEMS = [
  front('sx_crystal_shards', 'Ward-crystal broken out of a breach: dark violet and blue splinters lying in the grit with only their tips catching the light, one snapped stub still standing in a lump of its rock', crystalShards),
  front('sx_glyph_tile', 'A broken ward-tile from a ward circle: the larger half canted against rubble with its glyph still faintly alight in its sunk field, the lesser half lying flat at its foot', glyphTile),
  front('sx_fallen_orb', 'A fallen orb-lamp: its slate hood on its side with a brass eave and a dark mouth, the frosted orb smashed to its lower half-shell, the iron equator band torn off and bent, sherds', fallenOrb),
  front('sx_sunk_bollard', 'A squat octagonal ward-bollard sunk and leaning in heaved rubble: a four-sided cap, an iron collar with a ring on a staple, a sunk band with two glyphs, one faintly alight', sunkBollard),
  front('sx_pried_inlay', 'The ward circle\'s inlay pried up: a broken flag lifted aslant, the bronze strip peeled out of its groove in a curl with its nails bent, the crowbar dropped across the grit', priedInlay),
  front('sx_slipped_slates', 'Slates slipped from a tower\'s skin: a fallen fan of flat slates, two lozenge slates leaning with their nail holes, one snapped across its point, a bent slate nail', slippedSlates),
  front('sx_torn_colours', 'The guard\'s colours torn down: the royal-blue banner trodden into a heap with its pale border through the folds and a swallow-tail point thrown out, its staff snapped across it', tornColours),
];
