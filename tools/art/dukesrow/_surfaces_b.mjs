// Dukes' Row surfaces, part B: the other six walls (damask, treillage, the railing screen, bossage, the painted arcade, the grotto).
// Roster in _surfaces_a.mjs.
import { Z, P, G, T, glyph, h3, fit, bandNoise, fbm, streakNoise, mask, mi, despeckle, emboss, crack, streak, moss, beadRow, fillet, mould, mouldV,
  clipped, passes, shell, cscroll, leaf3, barV, barH, cyl, pebble, lift, roll, mkI, wrap, idx, LS, CR, LM, AU, IR, CP, GV, ST, LF, GR, BK, WD, FS, FC, BN, GG,
  HL, DP, EA, GM, SK, CL, MO, VG, HP, PO, RU, HM } from './_surfaces_kit.mjs';

// 6. plum damask: a silk wall in an ogival damask (the cells a curved-sided lozenge lattice, half dropped), a pomegranate in one row
// of cells and a palmette in the other, two sheens of one plum; the stretched panel catches the moon in an upright band where the
// sheens reverse; a gilt fillet, tacked, covers the seam between panels
function damask() {
  const S = 128, im = mkI(S, CP, 2), CELLS = [[32, 64, 0], [96, 64, 0], [0, 0, 1], [64, 0, 1], [128, 0, 1], [0, 128, 1], [64, 128, 1], [128, 128, 1]];
  const f = (v) => 1 - v + 0.16 * Math.sin(2 * Math.PI * v);              // the ogee side of a cell (point-symmetric, so the cells tile)
  const cellOf = (x, y) => { for (const [cx, cy, t] of CELLS) { const u = Math.abs(x + 0.5 - cx) / 32, v = Math.abs(y + 0.5 - cy) / 64; if (v <= 1 && u <= f(v)) return [cx, cy, t, (f(v) - u) * 32]; } return null; };
  const M = mask(S);                                                       // 1 = the figure (woven in the satin face)
  // a rotated ellipse test (rasterised at its angle, never a turned bitmap)
  const ell = (lx, ly, cx, cy, rx, ry, a) => { const c = Math.cos(a), s = Math.sin(a), dx = lx - cx, dy = ly - cy, u = (dx * c + dy * s) / rx, v = (-dx * s + dy * c) / ry; return u * u + v * v <= 1; };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const c = cellOf(x, y); if (!c) continue; const [cx, cy, t, d] = c, lx = Math.abs(x + 0.5 - cx), ly = y + 0.5 - cy, sx = x + 0.5 - cx;
    let on = d < 1.6;                                                       // the lattice: a vine band along every ogee
    if (!on && d < 5 && Math.floor((y + (sx > 0 ? 3 : 0)) / 7) % 2 === 0 && d < 3.2 + Math.sin(y * 0.9) * 1.2) on = true;   // its leaves, lobed inward
    if (t === 0) {                                                          // the pomegranate
      const fr = ell(lx, ly, 0, 2, 11, 14, 0), win = ell(lx, ly, 0, 5, 6, 8, 0), seed = win && ((Math.floor(lx + 1) % 3 === 0 || Math.floor(lx + 1) % 3 === 1) && ((Math.floor(ly + 40) % 3) < 2)) && lx < 5;
      if (fr && (!win || seed)) on = true;
      if (lx < 1.5 && ly < -11 && ly > -18) on = true; if (Math.abs(lx - 5) < 1.2 && ly < -9 && ly > -15) on = true;                         // the crown
      if (ell(lx, ly, 15, 18, 9, 3.2, 0.55) || ell(lx, ly, 16, -6, 8, 3, -0.5)) on = true;                                              // leaves curling out
      if (lx < 1.2 && ly > 15 && ly < 34) on = true; if (ell(lx, ly, 5, 33, 5, 2.4, 0.4)) on = true;                                   // the stem and its bract
      if (ell(lx, ly, 0, -30, 3, 6, 0) || ell(lx, ly, 4, -27, 3, 5, 0.6)) on = true;                                                  // a fleuron over it
      if (ell(lx, ly, 0, 2, 11, 14, 0) && !ell(lx, ly, 0, 2, 9.5, 12.5, 0)) on = true;                                                  // its rind
    } else {                                                                // the palmette
      for (let k = -3; k <= 3; k++) { const a = k * 0.42, len = k === 0 ? 24 : 20 - Math.abs(k) * 2, d0 = len * 0.55, bx = Math.sin(a) * d0, by = 7 - Math.cos(a) * d0;
        const along = (sx - bx) * Math.sin(a) - (ly - by) * Math.cos(a), across = (sx - bx) * Math.cos(a) + (ly - by) * Math.sin(a);
        if (ell(sx, ly, bx, by, 2.4, len * 0.5, a) && !(Math.abs(across) < 0.55 && along > -len * 0.3)) on = true; }
      if (ell(lx, ly, 0, 9, 9, 4, 0) && ly > 7) on = true;                                                                              // the cup
      if (lx < 1.2 && ly > 12 && ly < 30) on = true; if (ell(lx, ly, 7, 26, 7, 2.6, -0.45)) on = true; if (ell(lx, ly, 0, 33, 3, 3, 0)) on = true;
    }
    M[y * S + x] = on ? 1 : 0; }
  despeckle(M, S, 1, 3); despeckle(M, S, 0, 3);
  // the sheen: plain ground CP 2 / figure CP 3; in the band that catches the moon the sheens reverse (ground CP 3, figure CP 2)
  const edge = bandNoise(S, 61, 3, 5, 6);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const band = x > 66 + edge(0, y) * 4 && x < 104 + edge(9, y) * 4, m = M[y * S + x];
    T(im, x, y, CP, band ? (m ? 1 : 2) : (m ? 2 : 1)); }
  // where the figure turns in the light, a lit edge on its upper right (only outside the reversed band)
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (M[mi(S, x, y)] && !M[mi(S, x + 1, y - 1)] && !M[mi(S, x, y - 1)] && (x < 60 || x > 110)) T(im, x, y, CP, 3);
  // the gilt fillet over the seam, tacked every 8
  mouldV(im, 0, 0, S, [[HL, 1], [AU, 1], [AU, 3], [AU, 2], [CP, 0]]);
  for (let y = 3; y < S; y += 8) { T(im, 2, y, AU, 3); T(im, 3, y, AU, 3); T(im, 2, y + 1, AU, 1); }
  return roll(im, 22, 0);
}

// 7. treillage: green-painted trellis architecture. Per 128: a lattice pilaster, a wide round-arched bay (a fan of laths in its head,
// a square lattice inside), a second pilaster and a narrow bay of diamond lattice; a lath entablature over and a base rail under;
// jasmine twines up the pilasters and along the arch, starred with small white flowers
function treillage() {
  const S = 128, im = mkI(S, DP, 1);
  const lath = (x, y, lit) => T(im, x, y, VG, lit ? 2 : 1), dk = (x, y) => T(im, x, y, VG, 0);
  // the ground behind: shadow, the stucco of the garden wall dimly seen through the lattice
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T(im, x, y, (x + y * 3) % 23 < 2 ? HL : DP, (x + y * 3) % 23 < 2 ? 1 : 1);
  // the square lattice behind everything (laths every 6, the horizontal laths over the upright ones)
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (x % 6 === 0) { T(im, x, y, VG, 1); T(im, x + 1, y, VG, 0); } }
  for (let y = 0; y < S; y += 6) for (let x = 0; x < S; x++) { T(im, x, y, VG, 2); T(im, x, y + 1, VG, 0); }
  // the narrow bay (x 100..115): diamond lattice in front, on a dark field
  const nb0 = 100, nb1 = 116;
  for (let y = 0; y < S; y++) for (let x = nb0; x < nb1; x++) { const a = (x + y) % 8, b = (x - y + 128) % 8; T(im, x, y, DP, 0); if (a === 0) T(im, x, y, VG, 2); else if (b === 0) T(im, x, y, VG, 1); else if (a === 1 || b === 1) T(im, x, y, DP, 1); }
  // the pilasters (12 wide): a frame of boards, a narrow lattice infill, a capital of stacked laths under the entablature
  const pil = (px) => { for (let y = 12; y < 118; y++) { mouldV(im, px, y, y + 1, [[VG, 0], [VG, 1], [VG, 2], [DP, 0], [DP, 0], [DP, 0], [DP, 0], [DP, 0], [DP, 0], [VG, 2], [HP.verdigris, 1], [VG, 0]]);
      for (let i = 3; i < 9; i++) { const a = (i + y) % 6, b = (i - y + 120) % 6; if (a === 0) T(im, px + i, y, VG, 2); else if (b === 0) T(im, px + i, y, VG, 1); } }
    for (const [yy, w] of [[12, 16], [14, 14], [16, 12]]) mould(im, px + 6 - (w >> 1), px + 6 + (w >> 1), yy, [[HP.verdigris, 1], [VG, 0]]); };
  pil(0); pil(88);
  // the wide bay's arch: springing at 54, radius 38, centre x 50; a double ring of bent laths, a fan of laths in the head
  const ax = 50, ay = 54, r0 = 37, r1 = 33;
  for (let y = 12; y <= ay; y++) for (let x = ax - r0 - 1; x <= ax + r0 + 1; x++) { const d = Math.hypot(x + 0.5 - ax, y + 0.5 - ay), a = Math.atan2(ay - y - 0.5, x + 0.5 - ax);
    if (d <= r1 - 1 && d > 6 && Math.round(a / (Math.PI / 12) * 3) % 3 === 0) { T(im, x, y, VG, a < Math.PI / 2 ? 2 : 1); continue; }                     // the fan's laths
    if (d <= r1 - 1 && d > 6) { const c = G(im, x, y); if (c !== VG[1] && c !== VG[2]) T(im, x, y, DP, 0); }
    if (d > r1 - 1 && d <= r1 + 1) T(im, x, y, VG, a < Math.PI * 0.55 ? 2 : 1);
    else if (d > r1 + 1 && d <= r0 - 1) T(im, x, y, DP, 0);
    else if (d > r0 - 1 && d <= r0 + 1) T(im, x, y, VG, a < Math.PI * 0.6 ? 2 : 1); }
  for (let y = ay - 6; y <= ay; y++) for (let x = ax - 6; x <= ax + 6; x++) if (Math.hypot(x + 0.5 - ax, y + 0.5 - ay) <= 6) T(im, x, y, VG, y < ay - 3 ? 2 : 1);            // the fan's hub
  for (let x = ax - 6; x <= ax + 6; x++) T(im, x, ay, VG, 0);
  // the arch's jambs down to the base rail: two laths each side, then the impost block where the arch springs
  for (const jx of [ax - r0, ax - r1 - 1, ax + r1, ax + r0 - 1]) for (let y = ay; y < 118; y++) { T(im, jx, y, VG, jx > ax ? 2 : 1); T(im, jx + 1, y, VG, jx > ax ? 1 : 0); }
  for (const jx of [ax - r0 - 1, ax + r1 - 1]) mould(im, jx, jx + 6, ay, [[HP.verdigris, 1], [VG, 2], [VG, 0]]);
  // the entablature of laths and the base rail
  mould(im, 0, S, 0, [[VG, 2], [HP.verdigris, 1], [VG, 1], [VG, 0], [DP, 0], [VG, 2], [VG, 1], [VG, 1], [VG, 0], [DP, 0], [VG, 2], [VG, 0]]);
  for (let x = 2; x < S; x += 8) { T(im, x, 5, VG, 1); T(im, x, 6, VG, 1); T(im, x, 7, VG, 2); }                                                                          // block modillions
  mould(im, 0, S, 118, [[HP.verdigris, 1], [VG, 2], [VG, 1], [VG, 1], [VG, 1], [VG, 0], [DP, 0], [VG, 2], [VG, 1], [VG, 0]]);
  // jasmine: a stem twining up each pilaster and along the arch's outer ring; leaves in threes; small white stars in clusters
  const flower = (x, y) => glyph(im, x, y, 'ab|.a', { a: LM[2], b: LM[3] });
  const vine = (pts, seed) => { let k = 0; for (const [x, y] of pts) { T(im, x, y, GR, 1); T(im, x + 1, y, GR, 2);
      if (k % 4 === 0) leaf3(im, x + (k % 8 ? 1 : -3), y - 1, LF, GR, 3, k % 8 === 0); if (k % 13 === 5 && h3(k, 1, seed) < 0.7) flower(x + (k % 2 ? 2 : -3), y - 2); if (k % 29 === 9) { flower(x - 3, y + 1); flower(x + 1, y + 3); } k++; } };
  const up = (x0, seed) => { const pts = []; for (let y = 118; y > 14; y--) pts.push([x0 + Math.round(Math.sin(y * 0.21 + seed) * 2.4), y]); vine(pts, seed); };
  up(5, 1); up(93, 2);
  { const pts = []; for (let a = Math.PI; a >= 0.15; a -= 0.012) pts.push([Math.round(ax + Math.cos(a) * (r0 + 2 + Math.sin(a * 9) * 1.4)), Math.round(ay - Math.sin(a) * (r0 + 2 + Math.sin(a * 9) * 1.4))]); vine(pts, 3); }
  return im;
}

export const ITEMS = [
  { k: 'dr_damask', title: 'Plum silk damask with a gilt fillet', kind: 'wall', paint: damask },
  { k: 'dr_treillage', title: 'Treillage arcade with climbing jasmine', kind: 'wall', paint: treillage },
];
