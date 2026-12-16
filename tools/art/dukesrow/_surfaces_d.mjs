// Dukes' Row surfaces, part D: the six ceilings (soffits). Roster in _surfaces_a.mjs.
//  dr_ceil_coffers | dr_ceil_pleached | dr_ceil_painted_sky | dr_ceil_trellis | dr_ceil_porch | dr_ceil_canopy
// The room painter lays a ceiling's LAST row on the underside of the mass overhead and shows its bottom 32 rows, so each soffit tells
// its story in rows 96..127; above that the construction carries on plainly into the mass. Row 0 repeats the last row so the wrap is
// seamless (it is never seen). A soffit faces down, away from the moon: its pale stays a step under the ramp's top.
import { P, G, T, glyph, h3, mkI, fbm, clipped, passes, beadRow, mould, shell, leaf3, LS, CR, LM, AU, IR, CP, GV, ST, LF, GR, BK, WD, HL, DP, SK, CL, MO, VG, HP } from './_surfaces_kit.mjs';

const S = 128;
const cap = (im) => { for (let x = 0; x < S; x++) P(im, x, 0, G(im, x, S - 1)); return im; };
const rows = (im, y0, y1, R, t) => { for (let y = y0; y < y1; y++) for (let x = 0; x < S; x++) T(im, x, y, R, typeof t === 'function' ? t(x, y) : t); };

// 20. coffered stucco in section: honey beams every 64 hanging down (their ends seen square, a moulded soffit, a dull gilt bead under
// each), between them the coffers going up in three moulded steps (each step's lip lit, the shadow line above it), the back of the
// coffer deepest and darkest, a gilt rosette hung from its crown
function coffers() {
  const im = mkI(S, LS, 2);
  rows(im, 0, 92, LS, (x, y) => (y < 6 ? 3 : 2));
  for (let jx = 6; jx < S; jx += 32) for (let y = 66; y < 88; y++) for (let i = 0; i < 10; i++) T(im, jx + i, y, LS, y === 66 ? 3.4 : i === 9 ? 3 : i === 0 ? 1.4 : 2.4);
  for (let b = 0; b < S; b += 64) {
    // the coffer: three nested steps, each inset 5 px and 8 rows, darker as they go up
    const L = b + 14, Rr = b + 63, lv = [[0, 128, 3.4], [5, 118, 2.8], [10, 110, 2.2], [15, 102, 1.6]];
    lv.forEach(([ins, bot, t], k) => { for (let y = 88; y < bot; y++) for (let x = L + ins; x <= Rr - ins; x++) { let tt = t;
      if (x <= L + ins + 1) tt = t + 0.9; else if (x >= Rr - ins - 1) tt = t - 0.7;
      if (k > 0 && y === bot - 1) tt = t - 0.8;                                  // the shadow line over the next step's lip
      if (k < 3 && y === lv[k + 1][1]) tt = t + 0.7;                             // the step's lip, lit
      T(im, x, y, LS, tt); } });
    // the gilt rosette hung at the crown of the coffer: a boss of petals, its upper east lit
    const cx = b + 38; glyph(im, cx - 3, 102, '.aba.|abcba|bcdcb|.bcb.|..b..', { a: AU[1], b: AU[1], c: AU[2], d: AU[3] });
    // the beam: its end seen square, lit on its east arris, a moulded soffit, a dull gilt bead under it
    for (let y = 88; y < S; y++) for (let i = 0; i < 14; i++) { let t = 3.8; if (i === 0) t = 2.4; else if (i === 13) t = 4.6; else if (i === 12) t = 4.2;
      if (y >= S - 6) t = [4.4, 3.6, 3, 2.4, 2, 1.4][y - (S - 6)]; T(im, b + i, y, LS, t); }
    for (let i = 1; i < 13; i++) T(im, b + i, S - 4, AU, i % 3 === 0 ? 1 : i > 8 ? 2.4 : 2);
  }
  return cap(im);
}

// 21. pleached limes overhead: the leaf of the lime walk in small clusters (3..4 px, each lit along its top, a step darker under),
// the trained limbs under them laid flat along an iron bar and lashed to it with bast, laterals rising off the limbs into the leaf;
// under the bar the clipped flat underside of the leaf in shade, cut level at the last row
function pleached() {
  const im = mkI(S, LF, 1);
  // a cluster: four across, three down; lit top pair, the body, the shaded foot pair
  const cluster = (x, y, c) => glyph(im, x, y, '.aa.|abbc|.cc.', c);
  const LIT = { a: GR[3], b: GR[2], c: LF[3] }, HI = { a: GR[4], b: GR[3], c: GR[2] }, SHD = { a: LF[3], b: LF[2], c: LF[1] };
  // the leaf over the limbs: clusters on a jittered grid, lighter where the canopy's upper surface turns to the moon, in shade lower
  for (let gy = -2; gy < 114; gy += 3) for (let gx = 0; gx < S; gx += 4) { const x = gx + Math.floor(h3(gx, gy, 151) * 3) + ((gy / 3) & 1) * 2, y = gy + Math.floor(h3(gy, gx, 152) * 2);
    const lift = Math.sin(x * 0.09 + y * 0.05) * 0.3 + h3(x, y, 153) * 0.5 - (y > 96 ? 0.35 : 0); cluster(x, y, lift > 0.45 ? HI : lift > -0.05 ? LIT : SHD); }
  // the iron bar the limbs are trained along, on hangers every 64 coming down through the leaf
  for (const hx of [20, 84]) for (let y = 96; y < 119; y++) { T(im, hx, y, IR, 1); T(im, hx + 1, y, IR, 3); }
  for (let x = 0; x < S; x++) { T(im, x, 119, IR, 3); T(im, x, 120, IR, 2); T(im, x, 121, IR, 1); }
  // the limbs laid along it (bark lit on top), the laterals rising off them into the leaf, bast ties at every hanger and between
  for (let x = 0; x < S; x++) { const yy = 115 + Math.round(Math.sin((x / S) * Math.PI * 4) * 1.2); T(im, x, yy, BK, 4); T(im, x, yy + 1, BK, 3); T(im, x, yy + 2, BK, 2); for (let y = yy + 3; y < 119; y++) T(im, x, y, BK, 1); }
  for (const lx of [10, 42, 74, 106]) for (let j = 0; j < 14; j++) { const x = lx + Math.round(j * 0.45); T(im, x, 114 - j, BK, 3); T(im, x + 1, 114 - j, BK, 2); }
  for (const tx of [6, 21, 38, 54, 70, 85, 102, 118]) glyph(im, tx, 115, 'ab|ab|ab|ab|ab|ab', { a: LM[1], b: LM[0] });
  // the clipped underside under the bar: small dark clusters, cut level along the last rows
  for (let y = 122; y < S; y++) for (let x = 0; x < S; x++) T(im, x, y, LF, 1);
  for (let gx = 0; gx < S; gx += 4) cluster(gx + ((gx >> 2) & 1), 122 + ((gx >> 3) & 1), SHD);
  for (let x = 0; x < S; x++) { T(im, x, S - 2, LF, 2); T(im, x, S - 1, LF, 1); }
  // no lone pixel in the leaf: a pixel none of whose four neighbours matches it takes the colour of the one under it
  for (let y = 1; y < S - 2; y++) for (let x = 0; x < S; x++) { const c = G(im, x, y); if (c !== G(im, x - 1, y) && c !== G(im, x + 1, y) && c !== G(im, x, y - 1) && c !== G(im, x, y + 1)) P(im, x, y, G(im, x, y + 1)); }
  return cap(im);
}
// 22. a plaster ceiling painted as a day sky, gone dim with the years and the night: the painted blue deepening upward in two flat
// bands, flat lobed clouds a step lighter along their tops, a settlement crack across it and one flake of paint off it back to the
// plaster; a gilt cove rim under it
function paintedSky() {
  const im = mkI(S, SK, 1);
  for (let y = 0; y < 116; y++) for (let x = 0; x < S; x++) T(im, x, y, SK, y < 92 ? 1 : 2);
  // painted clouds: flat lobed banks, their tops a step lighter, their bellies in the cloud's own shade
  for (const [cx, cy, w, lob] of [[8, 110, 44, 5], [58, 104, 30, 4], [96, 112, 34, 5], [30, 86, 36, 6]]) for (let i = 0; i < w; i++) {
    const u = i / w, h = Math.round(3 + 4 * Math.sin(u * Math.PI) + 2 * Math.abs(Math.sin(u * Math.PI * lob)));
    for (let j = 0; j < h; j++) T(im, cx + i, cy - j, CL, j >= h - 2 ? 2 : 1); }
  // the crack, and one flake of the paint off beside it, back to the plaster, its lifted edge throwing a hair of shadow
  { let x = 14, y = 74; for (let i = 0; i < 90 && y < 116; i++) { T(im, x, y, SK, 0); if (h3(i, 1, 149) < 0.55) x++; else y++; } }
  glyph(im, 40, 96, '.aaaab.|aaaaabb|.caaab.|..cc...', { a: LM[0], b: LM[1], c: SK[0] });
  // the cove: a gilt fillet, the concave cove (shade at its top, lit low), a gilt bead, the dark quirk under
  mould(im, 0, S, 116, [[AU, 1], [AU, 2], [LS, 2], [LS, 2.4], [LS, 3], [LS, 3.4], [LS, 3.6], [LS, 3], [HL, 1]]);
  beadRow(im, 0, S, 125, { pitch: 4, b: 1.8 }); for (let x = 0; x < S; x++) T(im, x, S - 1, HL, 0);
  return cap(im);
}
// 23. a treillage tunnel seen from the side: its green-painted barrel of laths, hoops every 32 (lit east), the
// diamond laths in two layers; jasmine trained over it in leafy sprays with small white stars;
// at its foot the moulded wall plate it springs from
function trellisTunnel() {
  const im = mkI(S, DP, 1);
  rows(im, 0, 120, GR, (x, y) => (y < 60 ? 0 : 0.6));
  // the laths: two layers of diagonals 16 apart, the outer layer lit on its upper edge, the inner a step down where it shows
  for (let y = 0; y < 120; y++) for (let x = 0; x < S; x++) { const a = ((x + y) % 16 + 16) % 16, b = ((x - y) % 16 + 16) % 16;
    if (a < 2) T(im, x, y, VG, a < 1 ? 2.6 : 1.4); else if (b < 2) T(im, x, y, VG, b < 1 ? 1.8 : 0.8); }
  // the hoops every 32: flat straps, lit east
  for (let hx = 12; hx < S; hx += 32) for (let y = 0; y < 120; y++) { T(im, hx, y, VG, 1); T(im, hx + 1, y, VG, 2.4); T(im, hx + 2, y, VG, 3); }
  // jasmine: sprays trained along the hoops' feet and hanging a little, white stars in small clusters
  for (let k = 0; k < 7; k++) { let x = Math.floor(h3(k, 1, 151) * S), y = 98 + Math.floor(h3(k, 2, 151) * 16);
    for (let j = 0; j < 9; j++) { leaf3(im, x, y, LF, GR, 3, j & 1); if (j % 3 === 1) leaf3(im, x + 1, y + 2, LF, GR, 2.6, 1); if (j % 4 === 2) glyph(im, x, y - 2, '.a.|aba', { a: LM[3], b: LM[2] }); x += 3; y += h3(k, j, 152) < 0.5 ? 1 : -1; } }
  mould(im, 0, S, 120, [[VG, 3], [VG, 2.4], [VG, 2], [VG, 1.4], [VG, 2], [VG, 1.6], [VG, 1], [DP, 1]]);
  return cap(im);
}

// 24. a porch soffit: the porch's arcade of segmental arch heads in the livery's grey stone, each arch's intrados a gilt rib, its
// keystone proud; through the arches the porch's own plastered vault, dim, not black; the spandrels with a sunk roundel
function porch() {
  const im = mkI(S, ST, 3);
  rows(im, 0, 96, ST, (x, y) => (y < 4 ? 4 : 3));
  for (let k = 0; k < 4; k++) for (let x = 0; x < S; x++) T(im, x, 20 + k * 20, ST, 2.4);
  mould(im, 0, S, 92, [[ST, 5], [ST, 4.4], [ST, 3], [ST, 2]]);
  for (let b = 0; b < S; b += 64) { const cx = b + 32, R = 40, cy = S - 1 + 24;      // a segmental arch: a circle centred below the soffit
    for (let y = 96; y < S; y++) for (let x = b; x < b + 64; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
      if (d < R - 1) { const q = (cx - x) / R; T(im, x, y, LS, (y < 108 ? 1.6 : 2.2) + (q > 0.35 ? 0.6 : q > -0.2 ? 0.2 : -0.3)); }                  // the vault beyond, plaster
      else if (d < R + 0.6) T(im, x, y, AU, x > cx ? 2.4 : 1.6);                                                          // the gilt rib
      else if (d < R + 6) { const a = Math.atan2(cy - y, x - cx), k = Math.round(a / 0.2), jnt = Math.abs(a / 0.2 - k) < 0.08 * (R / d) * 2.2;
        T(im, x, y, ST, jnt ? 2 : d > R + 5 ? 3 : (x > cx ? 4.6 : 4)); }                                                  // the voussoirs
      else T(im, x, y, ST, 3.6); }
    // the keystone, proud: lit east face, dark west, its foot over the crown
    for (let y = 96; y < S - 22; y++) for (let i = -4; i <= 4; i++) { const w = 3 + Math.round((S - 22 - y) / 4); if (Math.abs(i) > w) continue; T(im, cx + i, y, ST, i === w ? 5.6 : i === -w ? 3 : 4.8); }
    // a sunk roundel in each spandrel
    for (const sx of [b + 2, b + 62]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.hypot(x, y); if (d > 4.2) continue; T(im, sx + x, 104 + y, ST, d > 3.2 ? (x - y > 0 ? 2.4 : 4.4) : 3.2); }
  }
  for (let x = 0; x < S; x++) T(im, x, S - 1, ST, 2);
  return cap(im);
}

// 25. a velvet canopy: the plum velvet gathered in folds above, held to a gilt valance rail; under the rail swags of velvet with a
// gilt fringe at their hems, a gilt tassel at every point where two swags meet; behind and between the swags the canopy's dark lining
function canopy() {
  const im = mkI(S, CP, 0);
  // the gathered velvet: folds every 8 (lit crown east, deep west), the pile's sheen a step lighter at mid-fold
  for (let y = 0; y < 106; y++) for (let x = 0; x < S; x++) { const u = (x % 8) / 8, t = u < 0.15 ? 0.2 : u < 0.45 ? 1 : u < 0.75 ? 1.8 : 1.3; T(im, x, y, CP, t + (y > 96 ? -0.4 : 0)); }
  // the valance rail: a gilt roll moulding
  mould(im, 0, S, 106, [[AU, 1], [AU, 2], [AU, 3], [AU, 2], [AU, 1.4], [HL, 1]]);
  // the lining behind, dark
  rows(im, 112, S, CP, (x, y) => (y < 114 ? 0 : 0.4));
  // the swags: catenaries 32 wide hung from the rail, their velvet in curved folds, a gilt fringe at the hem
  for (let b = 0; b < S; b += 32) for (let i = 0; i < 32; i++) { const x = b + i, u = (i + 0.5) / 32, hem = 112 + Math.round(10 * Math.sin(u * Math.PI));
    for (let y = 112; y <= hem; y++) { const f = ((y - 112) + Math.abs(i - 16) * 0.5) % 4; T(im, x, y, CP, f < 1 ? 0.6 : f < 3 ? 1.6 : 1.2 + (i > 16 ? 0.2 : 0)); }
    T(im, x, hem + 1, AU, (i & 1) ? 2 : 1.4); T(im, x, hem + 2, AU, (i % 3 === 1) ? 1.4 : 1); if (i % 2 === 0) T(im, x, hem + 3, AU, 1); }
  // the tassels where two swags meet: a knop, a waist, a skirt of gilt strands, the shadow of it on the lining
  for (let b = 0; b < S; b += 32) glyph(im, b - 2, 112, '.ab.|abcb|.bc.|..b.|.aba|abcbb|abcbc|bcbcc|a.b.c', { a: AU[1], b: AU[2], c: AU[3] });
  return cap(im);
}

export const ITEMS = [
  { k: 'dr_ceil_coffers', title: 'Coffered stucco in section, gilt rosettes', kind: 'ceiling', paint: coffers },
  { k: 'dr_ceil_pleached', title: 'Pleached limes overhead on an iron frame', kind: 'ceiling', paint: pleached },
  { k: 'dr_ceil_painted_sky', title: 'Painted day sky gone dim, cracked, a gilt cove rim', kind: 'ceiling', paint: paintedSky },
  { k: 'dr_ceil_trellis', title: 'Treillage tunnel with jasmine, from the side', kind: 'ceiling', paint: trellisTunnel },
  { k: 'dr_ceil_porch', title: 'Porch soffit: segmental arch heads, gilt-ribbed', kind: 'ceiling', paint: porch },
  { k: 'dr_ceil_canopy', title: 'Plum velvet canopy, gilt valance, swags and tassels', kind: 'ceiling', paint: canopy },
];
