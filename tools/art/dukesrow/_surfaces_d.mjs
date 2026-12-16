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

// 21. pleached limes overhead: the limbs of the lime walk trained flat along an iron frame (a bar on hangers), lashed to it with bast,
// half lost in their own leaves; under them the leaves clipped dead flat, the cut plane in shade with the shears' nicks along it
function pleached() {
  const im = mkI(S, LF, 1), pass = passes(S, 133, 18, 10);
  clipped(im, S, () => true, (x, y) => (y > 112 ? -0.5 : -0.1 + (pass(y) < 0.3 ? 0.4 : 0)) + 0.3 * Math.sin(x * 0.11 + y * 0.05), 137, { pw: 6, ph: 4, rx: 3, ry: 2, c: { hi: GR[4], lit: GR[3], mid: GR[2], lo: LF[3], dk: LF[2] } });
  // the iron frame: a flat bar along at row 108 on hangers every 64
  for (const hx of [20, 84]) for (let y = 88; y < 108; y++) { T(im, hx, y, IR, 1); T(im, hx + 1, y, IR, 2.6); }
  for (let x = 0; x < S; x++) { T(im, x, 108, IR, 3); T(im, x, 109, IR, 2); T(im, x, 110, IR, 0.6); }
  // the limbs laid along it, bark lit on top; laterals rising off them into the leaves; bast ties at every hanger and between
  for (let x = 0; x < S; x++) { const yy = 104 + Math.round(Math.sin((x / S) * Math.PI * 4) * 1.4); T(im, x, yy, BK, 4); T(im, x, yy + 1, BK, 3); T(im, x, yy + 2, BK, 2); T(im, x, yy + 3, BK, 1); }
  for (const lx of [10, 42, 74, 106]) for (let j = 0; j < 12; j++) { const x = lx + Math.round(j * 0.4); T(im, x, 103 - j, BK, 3); T(im, x + 1, 103 - j, BK, 1.6); }
  for (const tx of [6, 21, 38, 54, 70, 85, 102, 118]) glyph(im, tx, 103, 'ab|ab|ab|ab|ab|ab|ab', { a: CR[2], b: CR[1] });
  // leaves grown back over the limbs here and there
  for (let k = 0; k < 10; k++) { const x = Math.floor(h3(k, 1, 141) * S), y = 100 + Math.floor(h3(k, 2, 141) * 6); glyph(im, x, y, '.ab.|abbc|.cc.', { a: GR[3], b: GR[2], c: LF[2] }); }
  // the clipped underside: the cut plane in shade, nicks where the shears bit, its lip the last row
  rows(im, 116, S, LF, (x, y) => (y === 116 ? 2.6 : y < 120 ? 2 : y < S - 1 ? 1.6 : 0.6));
  for (let x = 0; x < S; x += 5 + (x % 3)) { T(im, x, 116, GR, 2); T(im, x + 1, 116, GR, 2); T(im, x, 117, LF, 3); }
  for (let k = 0; k < 14; k++) glyph(im, Math.floor(h3(k, 1, 143) * S), 120 + Math.floor(h3(k, 2, 143) * 5), 'ab', { a: LF[3], b: LF[1] });
  return cap(im);
}

// 22. a plaster ceiling painted as the night sky: painted dusk deepening upward in bands, a painted crescent with its painted glow, flat
// painted clouds edged with that light; a crack across it with the paint lifting in a few flakes along it; framed at its edge by a
// cove with a dull gilt rim and a gilt bead
function paintedSky() {
  const im = mkI(S, SK, 1);
  for (let y = 0; y < 116; y++) for (let x = 0; x < S; x++) T(im, x, y, SK, y < 64 ? 1 : y < 90 ? 2 : 3);
  // the painted moon and its glow (painted rings, flat)
  for (let y = -10; y <= 10; y++) for (let x = -10; x <= 10; x++) { const d = Math.hypot(x, y); if (d < 10 && d >= 6) T(im, 98 + x, 96 + y, SK, d < 8 ? 4 : 3.6); }
  for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x, y), e = Math.hypot(x + 2.5, y - 1.5); if (d <= 5 && e > 4) T(im, 98 + x, 96 + y, MO, x > 1 ? 3 : 2); }
  // painted clouds: flat lobed banks, their tops lit by the painted moon, their bellies a step down
  for (const [cx, cy, w, lob] of [[8, 108, 44, 5], [58, 102, 30, 4], [110, 112, 34, 5], [30, 84, 36, 6]]) for (let i = 0; i < w; i++) {
    const u = i / w, h = Math.round(3 + 4 * Math.sin(u * Math.PI) + 2 * Math.abs(Math.sin(u * Math.PI * lob)));
    for (let j = 0; j < h; j++) T(im, cx + i, cy - j, CL, j === h - 1 ? 3 : j >= h - 3 ? 2 : 1); T(im, cx + i, cy + 1, CL, 0); }
  // the crack, and the paint lifting off along it back to the plaster in a few small flakes
  { let x = 14, y = 74; for (let i = 0; i < 90 && y < 116; i++) { T(im, x, y, SK, 0); if (h3(i, 1, 149) < 0.55) x++; else y++;
      if (i % 17 === 8) { glyph(im, x + 1, y - 1, 'aab|abb', { a: LM[1], b: LM[0] }); } } }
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
  { k: 'dr_ceil_painted_sky', title: 'Painted night sky, cracked, a gilt cove rim', kind: 'ceiling', paint: paintedSky },
  { k: 'dr_ceil_trellis', title: 'Treillage tunnel with jasmine, from the side', kind: 'ceiling', paint: trellisTunnel },
  { k: 'dr_ceil_porch', title: 'Porch soffit: segmental arch heads, gilt-ribbed', kind: 'ceiling', paint: porch },
  { k: 'dr_ceil_canopy', title: 'Plum velvet canopy, gilt valance, swags and tassels', kind: 'ceiling', paint: canopy },
];
