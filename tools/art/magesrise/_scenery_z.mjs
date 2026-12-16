// Mages' Rise scenery: FRONT-layer pieces (sx_, at 'floor', layer 'front', drawn over him, at most 40 tall; roster in _scenery_w.mjs).
// Kit: _scenery_kit2.mjs. All low (12 to 24 px) and a step darker than touchable things, so they never fight him: the wreck of the Rise's
// wards after the Duke's men came through (shards, a broken ward-tile, a fallen orb-lamp, a sunk ward-bollard, pried inlay, slipped slates,
// the guard's colours torn down). No gold on the walking line but dull bronze; the one glyph alight is faint.
import { mk, front, over, step, shade, block, bolt, glyph, glyphPx, ring, path, links, crystal, H, idx, cl, lerp,
  PL, ST, DP, I, BZ, GV, GL, IC, WD, SH, BR } from './_scenery_kit2.mjs';

// a low heap of grit and broken stone from x0 to x1 standing on the foot row, hm at its crown: lit along its crest and east flank, darker
// at the foot, small dressed chips (2 to 4 px, lit on top) lying on it; returns its mask
function rubble(img, x0, x1, foot, hm, R, b, seed = 1, o = {}) {
  const w = x1 - x0, peak = o.peak ?? 0.5;
  const prof = (x) => { if (x < x0 || x > x1) return 0; const u = (x - x0) / w, s = u < peak ? Math.sin(u / peak * Math.PI / 2) : Math.cos((u - peak) / (1 - peak) * Math.PI / 2);
    return Math.max(1, Math.round(Math.pow(s, 0.8) * hm + (H(x >> 1, 3, seed) - 0.5) * 1.4)); };
  const inM = (x, y) => x >= x0 && x <= x1 && y <= foot && y > foot - prof(x);
  for (let x = x0; x <= x1; x++) for (let y = foot - prof(x) + 1; y <= foot; y++) { let t = b; if (!inM(x, y - 1)) t += 1; else if (!inM(x + 1, y - 1) && x > x0 + w * peak) t += 1;
    if (y === foot || (y === foot - 1 && H(x >> 1, 7, seed) > 0.5)) t -= 1; if (H(x >> 1, y >> 1, seed + 5) > 0.82 && t > b - 1) t -= 1; img.px(x, y, idx(R, t)); }
  for (let k = 0; k < (o.chips ?? Math.round(w / 5)); k++) { const cx = x0 + 2 + Math.floor(H(k, 1, seed + 9) * (w - 4)), cw = 2 + Math.floor(H(k, 2, seed + 9) * 3), top = foot - prof(cx) - (H(k, 4, seed) > 0.5 ? 1 : 0);
    for (let i = 0; i < cw; i++) { img.px(cx + i, top, idx(R, b + (i === cw - 1 ? 3 : 2))); img.px(cx + i, top + 1, idx(R, b + (i === cw - 1 ? 1 : 0))); } }
  return inM;
}

// a splinter of crystal lying nearly flat from (x0, y0) to its point at (x1, y1): w0 thick at the root thinning to one, its upper face lit,
// its under face dark, its last quarter a step brighter
function splinter(img, x0, y0, x1, y1, w0, R, b) { const n = Math.abs(x1 - x0), d = Math.sign(x1 - x0) || 1;
  for (let k = 0; k <= n; k++) { const u = k / Math.max(1, n), x = x0 + d * k, y = Math.round(lerp(y0, y1, u)), th = Math.max(1, Math.round(w0 * Math.pow(1 - u, 0.6)));
    for (let j = 0; j < th; j++) img.px(x, y + j, idx(R, b + (j === 0 ? 1 : j === th - 1 ? -1 : 0) + (u > 0.72 ? 1 : 0))); } }

// ------------------------------------------------------------ sx_crystal_shards
// ward-crystal broken out of a breach and fallen: long splinters lying in the grit, dark (only their tips catch the light), one snapped stub
// still standing in a lump of its rock with its broken top showing a paler face; grit chips over their buried roots
const crystalShards = () => mk(48, 16, (img) => {
  const foot = 15;
  rubble(img, 2, 44, foot, 5, ST, 2, 3, { peak: 0.45, chips: 4 });
  // the stub's rock and the stub, snapped across with its broken face paler
  for (let y = foot - 7; y <= foot; y++) for (let x = 19; x <= 30; x++) { const u = (x + 0.5 - 24.5) / 6, v = (foot + 1 - y) / 8; if (u * u + v * v * 0.9 > 1) continue; const l = u * 0.6 + v * 0.8; img.px(x, y, ST[l > 0.7 ? 5 : l > 0.25 ? 4 : 3]); }
  crystal(img, 24, foot - 5, 0.15, -1, 9, 2.4, GV, 1, { root: 2, tip: 1 });
  { let ty = 99; for (let y = 0; y < foot; y++) for (let x = 21; x < 29; x++) if (img.get(x, y) && GV.includes(img.get(x, y))) ty = Math.min(ty, y); for (let x = 21; x < 29; x++) { if (GV.includes(img.get(x, ty))) img.px(x, ty, GV[x > 24 ? 4 : 3]); if (GV.includes(img.get(x, ty + 1))) img.px(x, ty + 1, GV[x > 24 ? 3 : 2]); } }
  crystal(img, 28, foot - 6, 0.8, -0.6, 5, 1.3, GV, 1, { root: 1, tip: 3 });
  // the splinters lying in the grit, their points out
  splinter(img, 17, foot - 3, 3, foot - 6, 3, GV, 1);
  splinter(img, 13, foot - 2, 5, foot - 1, 2, GL, 1);
  splinter(img, 31, foot - 3, 45, foot - 5, 3, GL, 1);
  splinter(img, 33, foot - 1, 41, foot - 1, 2, GV, 1);
  // grit over their roots
  for (const [x, w] of [[15, 4], [30, 4], [11, 3]]) for (let i = 0; i < w; i++) { img.px(x + i, foot - 2, ST[i === w - 1 ? 5 : 4]); img.px(x + i, foot - 1, ST[i === w - 1 ? 3 : 2]); }
  return [];
});

// ------------------------------------------------------------ sx_glyph_tile
// a ward-tile from the floor of a ward circle, broken across and fallen: the larger half canted against a lump of rubble with its sunk field
// and the glyph cut in it still faintly alight, the broken edge ragged; the lesser half lying flat at its foot, the glyph dead in it
const glyphTile = () => mk(42, 21, (img) => {
  const foot = 20;
  rubble(img, 15, 39, foot, 9, ST, 2, 7, { peak: 0.35, chips: 4 });
  // the canted half: a hexagonal tile 16 wide and 15 high (flat top and foot), leaning east by 6 over its height; broken off along its east
  const X0 = 3, Hh = 15, Ww = 16, sh = (y) => Math.round(6 * (foot - y) / Hh), ins = (j) => Math.max(0, 4 - j, j - (Hh - 5)), brk = (j) => Math.round(4 + 2.2 * Math.sin(j * 1.1 + 0.5) + j * 0.2);
  const inT = (x, y) => { const j = foot - y; if (j < 0 || j >= Hh) return false; const i = x - X0 - sh(y), r = Hh - 1 - j; return i >= ins(r) && i < Ww - Math.max(ins(r), brk(j)); };
  const inH = (x, y) => { const j = foot - y; if (j < 0 || j >= Hh) return false; const i = x - X0 - sh(y), r = Hh - 1 - j; return i >= ins(r) && i < Ww - ins(r); };
  const inF = (x, y) => inH(x - 2, y) && inH(x + 2, y) && inH(x, y - 2) && inH(x, y + 2);
  for (let y = foot - Hh; y <= foot; y++) for (let x = X0; x < X0 + Ww + 8; x++) { if (!inT(x, y)) continue; let t;
    if (!inT(x, y - 1)) t = 5; else if (!inT(x + 1, y)) t = 4; else if (!inT(x - 1, y)) t = 2; else if (!inT(x, y + 1)) t = 1;
    else if (inF(x, y)) t = !inF(x, y - 1) || !inF(x - 1, y) ? 1 : !inF(x, y + 1) || !inF(x + 1, y) ? 4 : 2; else t = 3;
    img.px(x, y, PL[t]); }
  for (const [x, y] of [[X0 + 10, foot - 5], [X0 + 9, foot - 4], [X0 + 9, foot - 3]]) over(img, x + sh(y), y, PL[1]);
  // the glyph in its sunk field, sheared with the slab: faintly alight
  const P = glyphPx(5, 0, 0, 7, 6); for (const [gx, gy] of P) { const y = foot - Hh + 4 + gy, x = X0 + 4 + gx + sh(y); if (!inT(x, y)) continue; img.px(x, y, H(gx, gy, 4) < 0.18 ? GV[3] : GV[2]); if (inT(x, y + 1) && !P.some(([a, b]) => a === gx && b === gy + 1)) step(img, x, y + 1, 1); }
  // the lesser piece lying flat in front: a slab 13 long and 3 thick, its top lit, one canted end of its hexagon
  for (let x = 20; x <= 33; x++) { for (let j = 0; j < 3; j++) { const y = foot - 2 + j; if (x === 33 && j < 2) continue; if (x === 32 && j === 0) continue; if (x === 20 && j === 0) continue; img.px(x, y, PL[j === 0 ? (x > 29 ? 5 : 4) : j === 1 ? 3 : 1]); } }
  for (const x of [23, 24, 27]) img.px(x, foot - 2, PL[2]);
  return [];
});

// ------------------------------------------------------------ sx_fallen_orb
// an orb-lamp come down from its chain: the frosted orb smashed to the lower half of its shell, rolled a little on its side, still held in its
// iron equator band with the brass plates riveted on it; ragged teeth of the upper shell left standing over the band, the inside dark behind
// them; the lug of the band with the last links of its chain trailing on the flags; frosted sherds round it
const fallenOrb = () => mk(46, 16, (img) => {
  const foot = 15, cx = 17.5, r = 9, ca = -0.22, sa = Math.sin(ca), co = Math.cos(ca), cy = foot - r * 0.78;
  const loc = (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy; return [dx * co + dy * sa, -dx * sa + dy * co]; };
  // the lower half-shell (local v > 0 below the band), the inside of its back wall showing above the band between the teeth
  for (let y = 0; y <= foot; y++) for (let x = 6; x < 30; x++) { const [u, v] = loc(x, y), d = Math.hypot(u, v); if (d > r) continue;
    if (v < -1) { const tooth = v > -1 - Math.max(0, 3.2 * Math.sin(u * 1.3 + 0.6) + 1.2 * Math.sin(u * 2.9)); if (tooth) { const l = u / r * 0.6 - v / r * 0.8; img.px(x, y, SH[l > 0.25 ? 3 : 2]); } else if (v > -4 && Math.abs(u) < r - 2) img.px(x, y, DP[1]); continue; }
    if (v <= 1) continue; const l = (u / r) * 0.6 - (v / r) * 0.8 + 0.35 * Math.sqrt(Math.max(0, 1 - (d / r) ** 2)); img.px(x, y, SH[l > 0.3 ? 2 : l > -0.15 ? 1 : 0]); }
  // the iron band across its widest, with three brass plates riveted on
  for (let y = 0; y <= foot; y++) for (let x = 6; x < 31; x++) { const [u, v] = loc(x, y); if (Math.abs(u) > r + 0.4 || v < -1 || v > 1) continue; img.px(x, y, I[v < 0 ? (u > 3 ? 5 : 4) : 2]); }
  for (const pu of [-5, 0, 5]) { const x = Math.round(cx + pu * co), y = Math.round(cy + pu * sa); img.px(x, y - 1, BZ[pu > 0 ? 5 : 4]); img.px(x + 1, y - 1, BZ[pu > 0 ? 5 : 4]); img.px(x, y, BZ[3]); img.px(x + 1, y, BZ[3]); }
  // the knop under the orb, the lug at the band's east end and the trailing chain
  { const x = Math.round(cx - sa * r) - 1, y = Math.min(foot, Math.round(cy + co * r)); img.px(x, y, BZ[2]); img.px(x + 1, y, BZ[3]); }
  const lx = Math.round(cx + (r + 1) * co), ly = Math.round(cy + (r + 1) * sa); ring(img, lx + 0.5, ly + 0.5, 0.6, 1.7, I, 3);
  links(img, [[lx + 2, ly + 2], [lx + 6, foot - 1], [lx + 12, foot - 1], [lx + 15, foot - 1.5]], { R: I, b: 3, sp: 3.4 });
  // the sherds: curved flakes of frosted glass, each lit on its upper edge
  for (const [x, y, w] of [[3, foot, 3], [31, foot, 3], [44, foot, 2]]) for (let i = 0; i < w; i++) { img.px(x + i, y, SH[1]); if (i > 0) img.px(x + i, y - 1, SH[2]); }
  return [];
});

// ------------------------------------------------------------ sx_sunk_bollard
// a ward-bollard from the rim of a ward circle, its footing heaved so it leans a pixel in eight and stands sunk to its knees in the heave: a
// stout battered octagonal post of ward-stone (west face dark, broad face, lit east face) narrowing to a jutting moulded collar, a short neck
// and a round ball finial lit on its upper east; an iron band riveted round the post, a sunk band with two glyphs cut in it, dead now
const sunkBollard = () => mk(30, 32, (img) => {
  const foot = 31, pt = 13, lean = (y) => -Math.round((foot - y) / 8), cx0 = 14.5, hw = (y) => 4.6 + (y - pt) / (foot - pt) * 2.4;
  const at = (y, i, w) => Math.round(cx0 - w) + i + lean(y);
  // the post, battered (wider at the foot)
  for (let y = pt; y <= foot; y++) { const w = hw(y), n = Math.round(2 * w); for (let i = 0; i < n; i++) { const u = i / (n - 1); let t = u < 0.22 ? 2 : u > 0.78 ? 4 : 3; if (i === 0) t = 1; if (i === n - 1) t = 5;
      if (Math.abs(u - 0.22) < 0.06 || Math.abs(u - 0.78) < 0.06) t -= 1; if (H(i >> 1, y >> 1, 11) > 0.87) t -= 1; img.px(at(y, i, w), y, PL[t]); } }
  // the collar: a jutting moulding, lit along its top and east, its underside in shadow
  for (const [y, w, row] of [[pt - 3, 5.5, 0], [pt - 2, 6.5, 1], [pt - 1, 6.5, 2]]) { const n = Math.round(2 * w); for (let i = 0; i < n; i++) { const u = i / (n - 1);
      img.px(at(y, i, w), y, PL[row === 0 ? (u > 0.7 ? 6 : u < 0.2 ? 4 : 5) : row === 1 ? (u > 0.75 ? 5 : u < 0.2 ? 3 : 4) : 1]); } }
  for (const [y, w] of [[pt - 4, 2.5], [pt - 5, 2]]) { const n = Math.round(2 * w); for (let i = 0; i < n; i++) img.px(at(y, i, w), y, PL[i === n - 1 ? 4 : i === 0 ? 2 : 3]); }
  // the ball, round, lit on its upper east, a hard highlight cluster and a dark crescent at its foot
  const bcx = cx0 + lean(pt - 9), bcy = pt - 9.5, br = 4.4;
  for (let y = Math.floor(bcy - br); y <= Math.ceil(bcy + br); y++) for (let x = Math.floor(bcx - br); x <= Math.ceil(bcx + br); x++) { const u = (x + 0.5 - bcx) / br, v = (y + 0.5 - bcy) / br; if (u * u + v * v > 1) continue;
    const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * 0.55 - v * 0.65 + nz * 0.45; img.px(x, y, PL[l > 0.78 ? 6 : l > 0.45 ? 5 : l > 0.1 ? 4 : l > -0.3 ? 3 : 2]); }
  // the iron band, riveted
  for (const y of [pt + 2, pt + 3]) { const w = hw(y) + 0.4, n = Math.round(2 * w); for (let i = 0; i < n; i++) img.px(at(y, i, w), y, I[y === pt + 2 ? (i > n - 4 ? 4 : 3) : (i > n - 4 ? 2 : 1)]); }
  for (const f of [0.1, 0.5, 0.88]) { const w = hw(pt + 2) + 0.4, n = Math.round(2 * w); img.px(at(pt + 2, Math.round(f * (n - 1)), w), pt + 2, I[5]); }
  // the sunk glyph band; its two glyphs, cut dark
  const gy = pt + 6; for (let y = gy; y < gy + 6; y++) { const w = hw(y), n = Math.round(2 * w); for (let i = 2; i < n - 2; i++) step(img, at(y, i, w), y, y === gy ? -2 : -1); }
  { const w = hw(gy + 6), n = Math.round(2 * w); for (let i = 2; i < n - 2; i++) step(img, at(gy + 6, i, w), gy + 6, 1); }
  glyph(img, 6, at(gy + 2, 2, hw(gy + 2)), gy + 1, 3, 4, { R: PL, b: 3 }); glyph(img, 2, at(gy + 2, 7, hw(gy + 2)), gy + 1, 3, 4, { R: PL, b: 3 });
  // the heave it is sunk in: a ridge of broken flag and grit piled to its knees, higher on the side it leans from
  rubble(img, 1, 28, foot, 9, ST, 2, 13, { peak: 0.62, chips: 6 });
  for (const [x, y, w] of [[18, foot - 9, 5], [6, foot - 5, 4]]) for (let i = 0; i < w; i++) { img.px(x + i, y, ST[i === w - 1 ? 5 : 4]); img.px(x + i, y + 1, ST[3]); img.px(x + i, y + 2, ST[i === w - 1 ? 3 : 2]); }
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
  for (let x = 4; x <= 20; x++) { const y0 = fy(x); for (let j = 0; j < 4; j++) img.px(x, y0 + j - 1, PL[j === 0 ? 5 : j === 1 ? 4 : j === 3 ? 2 : 3]); }
  for (let x = 6; x <= 19; x++) img.px(x, fy(x) - 1, DP[1]);
  for (let y = fy(20) - 1; y <= fy(20) + 2; y++) img.px(21, y, PL[4]);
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
// slates slipped from the tower's skin and fallen in a heap: lozenge slates lying one over another (seen low, as squashed diamonds, their far
// edges lit, a nail hole at each far point), one snapped, one stood on its point against the pile; the snapped lath they hung on, a bent nail
const slippedSlates = () => mk(48, 16, (img) => {
  const foot = 15;
  rubble(img, 6, 44, foot, 3, I, 1, 21, { peak: 0.5, chips: 5 });
  // a lozenge slate lying flat, seen low from the side: a squashed diamond hw wide and hh high about (cx, cy), its far upper edges lit, its
  // near lower edges dark, a nail hole at its far point; snap cuts its west point off
  const loz = (cx, cy, hw, hh, snap, hole) => { for (let y = Math.floor(cy - hh); y <= Math.ceil(cy + hh); y++) for (let x = Math.floor(cx - hw); x <= Math.ceil(cx + hw); x++) {
      const u = (x + 0.5 - cx) / hw, v = (y + 0.5 - cy) / hh, m = Math.abs(u) + Math.abs(v); if (m > 1) continue; if (snap && u < -0.4 + 0.25 * Math.sin(v * 5)) continue;
      img.px(x, y, I[v < 0 && m > 0.62 ? (u > 0 ? 5 : 4) : v > 0 && m > 0.7 ? 1 : u > 0.15 ? 3 : 2]); }
    if (hole) { img.px(Math.round(cx + hw * 0.55) - 1, Math.round(cy), DP[1]); img.px(Math.round(cx + hw * 0.55), Math.round(cy), DP[1]); } };
  // the pile: lozenges fallen one over another, the nearest last
  loz(30.5, foot - 6, 7.5, 2.6, false, true); loz(19.5, foot - 5, 8, 2.8, false, true); loz(37.5, foot - 3, 7, 2.4, true, false); loz(11.5, foot - 2.5, 7.5, 2.4, false, true); loz(26.5, foot - 2, 8, 2.6, false, true);
  // one more standing on its point against the pile
  for (let y = foot - 13; y <= foot - 4; y++) for (let x = 36; x < 47; x++) { const sk = (foot - 4 - y) * -0.45, u = (x + 0.5 - 41.5 - sk) / 3.8, v = (y + 0.5 - (foot - 8.5)) / 5, m = Math.abs(u) + Math.abs(v); if (m > 1) continue;
    img.px(x, y, I[m > 0.7 ? (u > 0 && v < 0.3 ? 5 : u < 0 ? 1 : 2) : u > 0 ? 3 : 2]); }
  // the snapped lath they were hung on, and a bent nail
  for (let x = 2; x <= 16; x++) { const y = Math.round(foot - 1 - (x - 2) * 0.42); img.px(x, y, WD[x > 12 ? 4 : 3]); img.px(x, y + 1, WD[1]); }
  for (const [x, y, c] of [[17, foot - 7, WD[4]], [17, foot - 6, WD[2]], [16, foot - 8, WD[3]]]) img.px(x, y, c);
  for (const [x, y, c] of [[3, foot - 3, I[4]], [4, foot - 3, I[4]], [5, foot - 3, I[3]], [5, foot - 4, I[3]]]) img.px(x, y, c);
  return [];
});

// ------------------------------------------------------------ sx_torn_colours
// the guard's colours torn down: the royal-blue banner trodden into a low heap of folds, its pale border running through them and one
// swallow-tail point thrown out flat at its east end, the turned staff it hung from snapped and lying across it, a bronze finial at its foot
const tornColours = () => mk(56, 18, (img) => {
  const foot = 17, x0 = 4, x1 = 40, hm = 11;
  const prof = (x) => { if (x < x0 || x > x1) return 0; const u = (x - x0) / (x1 - x0); return Math.max(1, Math.round(Math.pow(Math.sin(u * Math.PI), 0.7) * hm + Math.sin(x * 0.55) * 1.4)); };
  const inM = (x, y) => y <= foot && y > foot - prof(x);
  // broad folds: ridges running down the heap, each lit on its east slope, the troughs deep
  const z = (x, y) => Math.sin((x + (foot - y) * 0.45) / 2.6) + 0.5 * Math.sin((x - (foot - y) * 0.8) / 4.1 + 1.2);
  for (let x = x0; x <= x1; x++) for (let y = foot - prof(x) + 1; y <= foot; y++) { const g = z(x + 0.5, y) - z(x - 0.5, y), zz = z(x, y);
    let t = 2 + (g > 0.18 ? 1 : g < -0.3 ? -1 : 0) + (zz < -0.9 ? -1 : 0); if (!inM(x, y - 1)) t = Math.max(t, 3); if (y >= foot - 1) t -= 1; img.px(x, y, GL[cl(t, 0, 4)]); }
  // the pale border running through the folds, 2 wide, taking their light
  for (let x = x0 + 2; x <= x1 - 1; x++) { const y = Math.round(foot - 4 - 3 * Math.sin((x - x0) / 7) - (x > 24 ? 1 : 0)); for (const dy of [0, 1]) { if (!inM(x, y + dy)) continue; const g = z(x + 0.5, y) - z(x - 0.5, y); img.px(x, y + dy, ST[cl(4 - dy + (g > 0.18 ? 1 : g < -0.3 ? -1 : 0), 2, 6)]); } }
  // the swallow-tail thrown out east down the heap's flank onto the flags: two tongues and the notch between, a pale edge on each tongue
  const tail = (x, y) => { const i = x - 36; if (i < 0 || y > foot) return 0; const r = foot - y; if (r > 6 - i * 0.25) return 0; if (r >= 4 && i > 13) return 0; if (r >= 2 && r < 4 && i > 9 + (r - 2) * 0) return 0; if (r < 2 && i > 18) return 0; return r >= 4 ? 1 : r < 2 ? 2 : 0; };
  for (let y = foot - 7; y <= foot; y++) for (let x = 36; x < 56; x++) { const k = tail(x, y); if (!k) continue; const top = !tail(x, y - 1), bot = !tail(x, y + 1) || y === foot, tip = !tail(x + 1, y);
    img.px(x, y, top || tip ? ST[tip && !top ? 3 : 4] : bot ? GL[1] : GL[x > 46 ? 3 : 2]); }
  // the snapped staff lying across: from its finial on the grit at the west, over the heap, to its splintered end
  const s0 = [2, foot - 1], s1 = [37, foot - 11];
  for (let k = 0; k <= 70; k++) { const t = k / 70, x = Math.round(lerp(s0[0], s1[0], t)), y = Math.round(lerp(s0[1], s1[1], t)); img.px(x, y, WD[x > 26 ? 4 : 3]); img.px(x, y + 1, WD[1]); }
  for (const [x, y, c] of [[38, foot - 12, WD[4]], [38, foot - 11, WD[2]], [39, foot - 13, WD[3]], [37, foot - 13, WD[3]]]) img.px(x, y, c);
  for (const [x, y, c] of [[0, foot - 1, BZ[3]], [1, foot - 1, BZ[4]], [0, foot, BZ[1]], [1, foot, BZ[2]], [0, foot - 2, BZ[2]], [1, foot - 2, BZ[4]]]) img.px(x, y, c);
  // two of its loops still on the staff
  for (const lx of [16, 25]) { const t = (lx - s0[0]) / (s1[0] - s0[0]), y = Math.round(lerp(s0[1], s1[1], t)); img.px(lx, y - 1, GL[3]); img.px(lx + 1, y - 1, GL[4]); img.px(lx, y + 2, GL[1]); img.px(lx + 1, y + 2, GL[2]); }
  return [];
});

export const ITEMS = [
  front('sx_crystal_shards', 'Ward-crystal broken out of a breach: dark violet and blue splinters lying in the grit with only their tips catching the light, one snapped stub still standing in a lump of its rock', crystalShards),
  front('sx_glyph_tile', 'A broken ward-tile from a ward circle: the larger half canted against rubble with its glyph still faintly alight in its sunk field, the lesser half lying flat at its foot', glyphTile),
  front('sx_fallen_orb', 'A fallen orb-lamp: the frosted orb smashed to its lower half-shell, still in its iron equator band with brass plates, ragged teeth of glass over the band, the last links of its chain trailing, sherds', fallenOrb),
  front('sx_sunk_bollard', 'A stout battered octagonal ward-bollard under a jutting collar and a round ball finial, sunk to its knees in heaved rubble and leaning: a riveted iron band, a sunk band with two glyphs cut in it, dead now', sunkBollard),
  front('sx_pried_inlay', 'The ward circle\'s inlay pried up: a broken flag lifted aslant, the bronze strip peeled out of its groove in a curl with its nails bent, the crowbar dropped across the grit', priedInlay),
  front('sx_slipped_slates', 'Slates slipped from a tower\'s skin: lozenge slates fallen one over another with their nail holes, one snapped, one stood on its point against the pile, the snapped lath they hung on', slippedSlates),
  front('sx_torn_colours', 'The guard\'s colours torn down: the royal-blue banner trodden into a heap with its pale border through the folds and a swallow-tail point thrown out, its staff snapped across it', tornColours),
];
