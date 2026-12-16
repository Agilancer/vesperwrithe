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
  // the diamond lattice behind everything: laths on the two diagonals every 8 (diamonds 8 px), the laths rising to the east lit
  // along their length and laid over the others, each throwing a pixel of shadow under it
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const a = (x + y) % 8, b = (x - y + 128) % 8;
    if (a === 0) T(im, x, y, VG, 2); else if (b === 0) T(im, x, y, VG, 1); else if (a === 1) T(im, x, y, DP, 0); }
  // the narrow bay (x 100..115): an upright lattice in front (laths every 4), on a dark field
  const nb0 = 100, nb1 = 116;
  for (let y = 0; y < S; y++) for (let x = nb0; x < nb1; x++) { const u = (x - nb0) % 4; T(im, x, y, u === 1 ? VG : DP, u === 1 ? 2 : u === 2 ? 0 : 1); if (u === 0) T(im, x, y, VG, 1); }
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
  // a jasmine flower: a small five-point star 3 px across, a lit heart; they come in clusters of two or three
  const star = (x, y) => glyph(im, x, y, '.a.|aba|.a.', { a: LM[1], b: LM[2] });
  const flower = (x, y) => { star(x, y); star(x + 3, y + 2); if (h3(x, y, 61) < 0.6) star(x - 1, y + 4); };
  const vine = (pts, seed) => { let k = 0; for (const [x, y] of pts) { T(im, x, y, GR, 1); T(im, x + 1, y, GR, 2);
      if (k % 4 === 0) leaf3(im, x + (k % 8 ? 1 : -3), y - 1, LF, GR, 3, k % 8 === 0); if (k % 13 === 5 && h3(k, 1, seed) < 0.7) flower(x + (k % 2 ? 2 : -3), y - 2); if (k % 29 === 9) { flower(x - 3, y + 1); flower(x + 1, y + 3); } k++; } };
  const up = (x0, seed) => { const pts = []; for (let y = 118; y > 14; y--) pts.push([x0 + Math.round(Math.sin(y * 0.21 + seed) * 2.4), y]); vine(pts, seed); };
  up(5, 1); up(93, 2);
  { const pts = []; for (let a = Math.PI; a >= 0.15; a -= 0.012) pts.push([Math.round(ax + Math.cos(a) * (r0 + 2 + Math.sin(a * 9) * 1.4)), Math.round(ay - Math.sin(a) * (r0 + 2 + Math.sin(a * 9) * 1.4))]); vine(pts, 3); }
  return im;
}

// 8. a gilded railing screen before the dark garden (256): a honey dwarf wall with a coping at the foot; on it round bars every 8 with
// a bottom rail, a frieze between two rails (a running scroll), gilt collars where the bars pass the rails; the bars stop in gilt spear
// finials about 110 px over the coping, short dog bars between them with their own small points; above the finials only the dark yews
function railingScreen() {
  const S = 256, im = mkI(S, LF, 0), und = fbm(S, 131, 2, 3, 0.5);
  // the garden behind: dark masses of clipped yew and tree, the moon on their upper edges only
  clipped(im, S, () => true, (x, y) => -0.45 + 0.7 * und(x, y), 13, { pw: 8, ph: 5, rx: 4, ry: 3, c: { hi: LF[3], lit: LF[2], mid: LF[1], lo: LF[1], dk: LF[0] } });
  const cop = 228, top = 118, r0 = 146, r1 = 160, rb = 216;                  // coping, finial tips, the frieze's rails, the bottom rail
  // the dwarf wall: a lit coping with its drip, dressed courses under it
  for (let x = 0; x < S; x++) { [[LS, 4], [LS, 4], [LS, 3], [LS, 3], [LS, 2], [LS, 1]].forEach(([R, t], j) => T(im, x, cop + j, R, t));
    for (let y = cop + 6; y < S; y++) { const c = Math.floor((y - cop - 6) / 11), jx = (x + c * 17) % 34; T(im, x, y, LS, (y - cop - 6) % 11 === 10 || jx === 0 ? 1 : (y - cop - 6) % 11 === 0 || jx === 1 ? 3 : 2); } }
  // the running scroll in the frieze (a wave that curls at each crest), iron with a gilt eye
  for (let x = 0; x < S; x++) { const y = Math.round(153 + 3.2 * Math.sin((2 * Math.PI * x) / 16)); T(im, x, y, IR, 3); T(im, x, y + 1, IR, 1); }
  for (let x = 0; x < S; x += 16) { cscroll(im, x + 4, 152, 2.4, 1, IR); cscroll(im, x + 12, 155, 2.4, -1, IR); T(im, x + 4, 152, AU, 2); T(im, x + 12, 155, AU, 2); }
  // the main bars, round, from the coping up to their finials
  for (let x = 2; x < S; x += 8) barV(im, x, top + 8, cop, 2, IR, 2.6);
  // the rails: flat bars, lit top, a dark foot; a rust run under the bottom rail
  barH(im, 0, S, r0, 4, IR, 2); barH(im, 0, S, r1, 3, IR, 2); barH(im, 0, S, rb, 3, IR, 2);
  for (let j = 0; j < 8; j++) T(im, 34, rb + 3 + j, RU, j < 4 ? 2 : 1);
  // gilt collars where each bar passes a rail
  for (let x = 2; x < S; x += 8) for (const y of [r0 - 2, r1 + 3, rb - 2]) glyph(im, x - 1, y, 'abbc|cbbd', { a: AU[1], b: AU[2], c: AU[2], d: AU[1] });
  // the finials: a gilt spear point on each bar, pointing UP
  for (let x = 2; x < S; x += 8) glyph(im, x - 2, top, '..a...|.aab..|.abbc.|abbbcc|.bbc..|..c...|.dd...|.ee...', { a: AU[2], b: AU[2], c: AU[1], d: AU[1], e: IR[3] });
  // the dog bars between them, standing up from the top rail, each with a small gilt point
  for (let x = 6; x < S; x += 8) { barV(im, x, r0 - 14, r0, 2, IR, 2.6); glyph(im, x - 1, r0 - 19, '.a..|aab.|.bc.|.dd.', { a: AU[2], b: AU[1], c: AU[1], d: IR[3] }); }
  return im;
}

// 9. bossaged basement: four tall courses of smooth grey-buff limestone, long blocks, every joint cut as a deep V (the upper bevel of
// each block faces the sky and takes the light, the lower faces the ground; the east bevel of a vertical joint is lit, the west in
// shade; the bevels meet in mitres); faces plain but for the stone's own bedding (a long faint vein or two) and the weather: grime
// washed down from the bed joints in tapering runs, a chipped arris, a little moss in a channel
function bossage() {
  // the stone in the night: a warm buff (fleshC) face at step 1, the upper and east bevels a step or two up, the lower and west bevels down
  // into the joint's shadow (lampstone dark); kept under the hero's value
  const S = 128, B = FC, im = mkI(S, B, 1), ch = 32, bv = 4, bs = 3, mott = fbm(S, 141, 3, 3, 0.5);
  for (let r = 0; r < S / ch; r++) { const ws = fit(S, (k, q) => [64, 56, 72, 48, 80][Math.floor(q * 5)], r * 7 + 5); let x = [0, 37, 14, 51][r];
    ws.forEach((w, k) => { const grey = h3(r, k, 9) < 0.3;                                         // a greyer bed of the stone: a cooler face
      for (let j = 0; j < ch; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = r * ch + j, dt = j, db = ch - 1 - j, dl = i * (bv / bs), dr = (w - 1 - i) * (bv / bs), m = Math.min(dt, db, dl, dr);
        let R = B, t = 1;
        if (m < bv) { if (m === dt) t = [3, 2, 2, 2][j]; else if (m === db) { R = LS; t = [0, 1, 1, 2][db]; } else if (m === dl) { R = LS; t = [1, 2, 2][i] ?? 2; } else t = [2, 2, 1][w - 1 - i] ?? 1; }
        else if (grey && mott(X, Y) > -0.45) { R = LM; t = 0; }
        T(im, X, Y, R, t); }
      // the bedding: a long faint vein across part of the face
      if (h3(r, k, 16) < 0.55) { const vy = r * ch + 9 + Math.floor(h3(r, k, 17) * 14), v0 = x + 6 + Math.floor(h3(r, k, 18) * 10), v1 = x + w - 6 - Math.floor(h3(r, k, 19) * 14);
        for (let X = v0; X < v1; X++) { const yy = vy + (((X - v0) / 13) | 0) % 2 * (h3(r, k, 20) < 0.5 ? 1 : 0); if (h3(X, r * 5 + k, 21) < 0.03 && X > v0 + 6) { X += 3; continue; } T(im, X, yy, LS, 2); } }
      // a chipped arris: a bite out of the upper bevel, shaded
      if (h3(r, k, 10) < 0.35) { const cx = x + w - 10 - Math.floor(h3(r, k, 11) * 14); glyph(im, cx, r * ch, 'abbbba|.bccb.|..cc..', { a: B[1], b: LS[2], c: LS[1] }); }
      // grime washed out of the bed joint above, in tapering runs down the face
      if (h3(r, k, 12) < 0.6) { const sx = x + 6 + Math.floor(h3(r, k, 13) * (w - 16)), sw = 2 + Math.floor(h3(r, k, 14) * 2), L = 8 + Math.floor(h3(r, k, 15) * 10);
        for (let i = 0; i < sw; i++) { const LL = L - Math.abs(i - (sw - 1) / 2) * 6; for (let j = bv; j < bv + LL; j++) T(im, sx + i, r * ch + j, LS, 2); } }
      // lichen: a few dull crusts on the faces, lit on top
      if (h3(r, k, 22) < 0.3) { const lx = x + 8 + Math.floor(h3(r, k, 23) * (w - 20)), ly = r * ch + 12 + Math.floor(h3(r, k, 24) * 10); glyph(im, lx, ly, '.aab.|aabbb|.bb..', { a: GM[1], b: GM[0] }); }
      x += w; }); }
  for (const [x, y, w] of [[22, 31, 4], [90, 95, 5]]) moss(im, x, y, w, x * 3 + y);
  return roll(im, 20, 14);
}

// 10. a trompe-l'oeil garden wall (256): a false arcade painted on the honey stucco, two bays of painted piers (sunk panels framed in
// a gilt fillet) and painted voussoirs (a gilt fillet on the intrados), a painted cornice and plinth with gilt fillets; in each
// opening a painted view gone dim with the night: a dusk sky with a long cloud, an avenue of round-headed limes, a canal drawn in
// perspective between lawns, a clipped hedge across the front. The paint has lifted only along the settlement crack and at the
// damp foot (three patches), back to the cool lime render, each flake's broken edge throwing a hair of shadow
function trompeArcade() {
  const S = 256, im = mkI(S, LS, 3), wash = fbm(S, 153, 2, 4, 0.55), peel = fbm(S, 151, 5, 3, 0.55), PAINT = mask(S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (wash(x, y) < -0.15) T(im, x, y, FC, 1);         // the render's worn colourwash
  const paint = (x, y, R, t) => { T(im, x, y, R, t); PAINT[mi(S, x, y)] = 1; };
  const gilt = (x, y, glint) => paint(x, y, AU, glint ? 2 : 1);
  // the painted cornice (a lit cyma, a gilt fillet, a fascia, the dentils) and the painted plinth (a lit top, a gilt fillet)
  for (let x = 0; x < S; x++) {
    [[LS, 4], [LS, 3], [LS, 3], null, [LS, 2], [LS, 3], [LS, 3], [LS, 3], [LS, 2]].forEach((c, j) => c ? paint(x, 40 + j, ...c) : gilt(x, 40 + j, x % 32 === 21));
    const u = x % 6; for (let j = 0; j < 4; j++) paint(x, 49 + j, LS, u < 4 ? (j === 3 ? 2 : u === 3 ? 4 : 3) : 1); paint(x, 53, LS, 1);
    [[LS, 4], null, [LS, 2], [LS, 3], [LS, 3], [LS, 3], [LS, 3], [LS, 3], [LS, 3], [LS, 3], [LS, 2], [LS, 1]].forEach((c, j) => c ? paint(x, 230 + j, ...c) : gilt(x, 230 + j, x % 32 === 9)); }
  for (let b = 0; b < 2; b++) { const x0 = b * 128, pw = 28, cx = x0 + pw + 50, sy = 126, r = 50, rr = 60;
    // the painted pier: lit on its east arris, shaded on its west; a sunk panel (its upper and east reveals in shade, its west and
    // foot lit) framed one pixel in by a gilt fillet, the fillet's glint at its upper right
    for (let y = 54; y < 230; y++) for (let i = 0; i < pw; i++) { const X = x0 + i; let R = LS, t = i === 0 ? 2 : i === pw - 1 ? 4 : 3;
      if (i >= 5 && i <= pw - 6 && y >= 66 && y <= 217) { t = 3;
        if (y === 66 || i === pw - 6) t = 1; else if (i === 5 || y === 217) t = 4;
        else if (i === 7 || i === pw - 8 || y === 68 || y === 215) { if (!(i < 7 || i > pw - 8 || y < 68 || y > 215)) { gilt(X, y, (i === pw - 8 && y < 90) || (y === 68 && i > pw - 14)); continue; } } }
      paint(X, y, R, t); }
    // the painted view in the opening
    const inO = (x, y) => x >= cx - r && x < cx + r && y < 230 && (y >= sy || Math.hypot(x + 0.5 - cx, y + 0.5 - sy) <= r);
    const hz = 152;
    for (let y = sy - r; y < 230; y++) for (let x = cx - r; x < cx + r; x++) { if (!inO(x, y)) continue;
      let R = CL, t = y < 108 ? 2 : 3;
      if (y >= hz) { R = GR; t = y < 172 ? 1 : 2;                                                                           // the lawns
        if (y === 176 || y === 183) { R = LM; t = 0; }                                                                          // the long basin's kerbs
        else if (y > 176 && y < 183) { R = CL; t = y === 179 && (x + b * 5) % 13 < 7 ? 4 : 3; } }                              // its water, the sky's light in it
      paint(x, y, R, t); }
    // a long painted cloud low in the sky, flat, its upper edge lit
    for (const [ux, uy, w] of [[cx - 34, 116, 40], [cx + 6, 104, 26]]) for (let i = 0; i < w; i++) { const h = Math.round(1 + 3 * Math.sin((i / w) * Math.PI)); for (let j = 0; j < h; j++) if (inO(ux + i, uy - j)) paint(ux + i, uy - j, CL, j === h - 1 && i > w * 0.3 ? 4 : 3); }
    // the avenue of round-headed limes on the horizon (each crown lit at its upper right), their trunks to the lawn
    for (let k = 0; k < 7; k++) { const tx = cx - r + 6 + k * 15 + (b ? 4 : 0), rad = 6 + (k % 3), ty = hz - rad + 2;
      for (let j = 0; j < 5; j++) if (inO(tx, hz - 2 + j)) paint(tx, hz - 2 + j, BK, 2);
      for (let y = ty - rad; y <= ty + rad; y++) for (let x = tx - rad; x <= tx + rad; x++) { const dx = x + 0.5 - tx, dy = y + 0.5 - ty, d = Math.hypot(dx, dy); if (d > rad || !inO(x, y)) continue;
        const lit = (dx * 0.6 - dy * 0.8) / rad; paint(x, y, GR, d > rad - 1.6 && lit > 0.25 ? 3 : lit < -0.45 ? 1 : 2); } }
    // the clipped hedge across the front of the view: a lit crest, the sheared face, a dark foot
    for (let y = 206; y < 230; y++) for (let x = cx - r; x < cx + r; x++) { if (!inO(x, y)) continue; const j = y - 206;
      paint(x, y, j === 0 ? GR : j > 20 ? LF : GR, j === 0 ? 3 : j > 20 ? 1 : (j % 5 === 4 ? 1 : 2)); }
    // the painted arch: voussoirs with radial joints, the key a step lit, the extrados lit on the east, a gilt fillet on the intrados
    for (let y = sy - rr - 2; y <= sy; y++) for (let x = cx - rr; x <= cx + rr; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - sy); if (d <= r || d > rr) continue;
      const a = Math.atan2(sy - y - 0.5, x + 0.5 - cx), k = Math.round((a / Math.PI) * 13), key = Math.abs(a - Math.PI / 2) < 0.1;
      const jnt = Math.abs((a / Math.PI) * 13 - (k + 0.5)) < 0.06 * (60 / d) * 1.2;
      if (d < r + 1.2) { gilt(x, y, a > 0.35 && a < 1.15); continue; }
      paint(x, y, LS, jnt ? 1 : d > rr - 1.5 ? (a < Math.PI / 2 ? 4 : 3) : d < r + 2.4 ? 2 : key ? 4 : 3); }
    // the painted imposts the arch springs from
    for (const ix of [cx - rr, cx + r]) for (let i = 0; i < 10; i++) { paint(ix + i, sy, LS, 4); gilt(ix + i, sy + 1, false); paint(ix + i, sy + 2, LS, 1); }
  }
  // the settlement crack from the cornice down through the second pier and into the view
  const crk = []; { let x = 136, y = 46; for (let i = 0; i < 160; i++) { crk.push([x, y]); y++; if (h3(i, 1, 21) < 0.45) x += h3(i, 2, 21) < 0.55 ? 1 : -1; } }
  const crackX = new Map(crk.map(([x, y]) => [y, x]));
  // where the paint has lifted: along the crack's upper reach, and at the damp foot of each bay (three patches); bare lime render
  const patches = [(x, y) => y > 60 && y < 150 && crackX.has(y) && Math.abs(x - crackX.get(y)) < 3 + 4 * Math.sin(((y - 60) / 90) * Math.PI) + peel(x, y) * 3,
    (x, y) => ((x - 64) / 22) ** 2 + ((y - 238) / 14) ** 2 + peel(x, y) * 1.3 < 1, (x, y) => ((x - 196) / 13) ** 2 + ((y - 236) / 10) ** 2 + peel(x, y) * 1.3 < 1];
  const OFF = mask(S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (PAINT[mi(S, x, y)] && patches.some((f) => f(x, y))) { OFF[mi(S, x, y)] = 1; T(im, x, y, LM, 0); }
  // the broken edge: a hair of shadow inside the hole under and west of the paint that still holds; the paint's lit lip over it
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (!OFF[mi(S, x, y)]) continue; const up = !OFF[mi(S, x, y - 1)] && PAINT[mi(S, x, y - 1)], we = !OFF[mi(S, x - 1, y)] && PAINT[mi(S, x - 1, y)];
    if (up || we) T(im, x, y, LS, 1); }
  for (const [x, y] of crk) { T(im, x, y, LS, 1); if (h3(x, y, 23) < 0.3) T(im, x + 1, y, LS, 4); }
  // the water the cornice sheds: two tapering runs a step darker
  for (const [sx, sw, L] of [[34, 3, 40], [170, 4, 52]]) for (let i = 0; i < sw; i++) { const LL = L - Math.abs(i - (sw - 1) / 2) * 9; for (let j = 0; j < LL; j++) if (PAINT[mi(S, sx + i, 54 + j)] && G(im, sx + i, 54 + j) === LS[3]) T(im, sx + i, 54 + j, FC, 1); }
  return roll(im, -14, 0);
}

// 11. a garden grotto's rockwork in the night: rough lumps of dark porous tufa (and a few of cooler spar) heaped and mortared, each
// lump broken into facets lit from the upper right (a lit rim to the north-east, a shadow to the south-west), the tufa holed all
// over with 2 px pits and here and there a dark-mouthed cavity; deep dark joints; a border of scallops (6..10 px) set in a mortar
// course across the face, a rosette of scallops round a knot of spar in a hollow, cockles in the wide joints; damp with an algae edge
function grotto() {
  const S = 128, n = 4, jw = 2.6, sd = 11, im = mkI(S, DP, 0), wx = fbm(S, sd + 1, 3, 3, 0.5), wy = fbm(S, sd + 2, 3, 3, 0.5), c = S / n, seeds = [], tint = fbm(S, 171, 2, 2, 0.5);
  const SP = [LS[1], LS[2], LM[0], LM[1], LM[2]], SH = [LS[0], LS[1], GM[0], GM[1], GM[2]];                  // spar; the shells (dull, a step under the stone's light)
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + 0.2 + 0.6 * h3(i, j, sd)) * c, y = (j + 0.2 + 0.6 * h3(j, i, sd + 3)) * c, facets = [], nf = 4 + Math.floor(h3(i, j, sd + 4) * 2);
    for (let f = 0; f < nf; f++) { const a = (f / nf) * 6.283 + h3(i, j, sd + 5) * 6.283 + (h3(f, i * 9 + j, sd + 6) - 0.5) * 0.8, rr = c * (0.18 + 0.2 * h3(f, j * 9 + i, sd + 7)), ox = Math.cos(a) * rr, oy = Math.sin(a) * rr, m = Math.hypot(ox, oy) || 1, tl = 0.55 + 0.35 * h3(f, i + j * 7, sd + 8);
      facets.push([ox, oy, (ox / m) * tl, (oy / m) * tl]); }
    facets.push([0, 0, (h3(i, j, sd + 9) - 0.5) * 0.4, (h3(i, j, sd + 10) - 0.5) * 0.4]);
    seeds.push({ x, y, facets, tufa: tint(x, y) + (h3(i, j, sd + 11) - 0.5) * 0.5 > -0.3 }); }
  const sv = (ax, ay, bx, by) => { let dx = ax - bx, dy = ay - by; dx -= Math.round(dx / S) * S; dy -= Math.round(dy / S) * S; return [dx, dy]; };
  const ID = new Int16Array(S * S), F = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const X = x + wx(x, y) * 7, Y = y + wy(x, y) * 7; let b1 = 1e9, b2 = 1e9, k1 = -1;
    seeds.forEach((s, k) => { const d = Math.hypot(...sv(X, Y, s.x, s.y)); if (d < b1) { b2 = b1; b1 = d; k1 = k; } else if (d < b2) b2 = d; });
    if (b2 - b1 < jw) { ID[y * S + x] = -1; continue; }
    ID[y * S + x] = k1; const s = seeds[k1], [rx, ry] = sv(X, Y, s.x, s.y); let bf = 1e9, nn = null;
    for (const f of s.facets) { const d = Math.hypot(rx - f[0], ry - f[1]); if (d < bf) { bf = d; nn = f; } }
    F[y * S + x] = nn[2] * 0.6 - nn[3] * 0.8; }
  const id = (x, y) => ID[mi(S, x, y)];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = id(x, y); if (k < 0) { T(im, x, y, DP, id(x, y + 1) >= 0 && id(x - 1, y) < 0 ? 1 : 0); continue; }
    const R = seeds[k].tufa ? FC : SP, l = F[y * S + x], b = R === FC ? 1 : 2;
    let t = b + (l > 0.35 ? 1 : l > -0.35 ? 0 : -0.6);
    if (id(x - 1, y + 1) < 0 || id(x, y + 1) < 0) t = b - 1; else if (id(x + 1, y - 1) < 0 || id(x, y - 1) < 0) t = b + 1;
    T(im, x, y, R, t); }
  // the tufa's pores: 2 px pits all over each tufa lump, clear of its edges, a dark hole with a lit lower lip on the lit facets
  for (let y = 1; y < S; y += 5) for (let x = 0; x < S; x += 6) { const px = x + Math.floor(h3(x, y, 177) * 5), py = y + Math.floor(h3(y, x, 178) * 4), k = id(px, py), o = h3(px, py, 176);
    if (k < 0 || !seeds[k].tufa || h3(px, py, 179) < 0.4) continue; let ok = true; for (let j = -2; j <= 3 && ok; j++) for (let i = -2; i <= 3; i++) if (id(px + i, py + j) !== k) { ok = false; break; } if (!ok) continue;
    const [qx, qy] = o < 0.45 ? [1, 0] : o < 0.75 ? [0, 1] : [1, 1];                                                   // a pair across, down, or a 2 x 2 mouth
    T(im, px, py, LS, 0); T(im, px + qx, py + qy, LS, 0); if (qx && qy) { T(im, px + 1, py, LS, 0); T(im, px, py + 1, DP, 1); }
    if (F[mi(S, px, py)] > 0.35) T(im, px, py + qy + 1, FC, 2); }
  // the tufa's cavities: one to a lump on some lumps, an irregular dark mouth, its lower-east lip caught by the light
  const clear = (x, y, k) => { for (let j = -2; j <= 5; j++) for (let i = -2; i <= 7; i++) if (id(x + i, y + j) !== k) return false; return true; };
  seeds.forEach((s, k) => { if (!s.tufa || h3(k, 1, 183) < 0.35) return;
    for (let q = 0; q < 40; q++) { const x = Math.round(s.x + (h3(k, q, 181) - 0.5) * 22), y = Math.round(s.y + (h3(q, k, 182) - 0.5) * 18); if (!clear(x, y, k)) continue;
      glyph(im, x, y, h3(k, q, 184) < 0.5 ? '.ddd.|daaad|aaaaab|.aaabb|..ccc' : 'dddd.|daaab|daaaab|.cabb|..cc', { a: DP[0], b: DP[1], c: FC[2], d: FC[0] }); break; } });
  // damp out of three joints, an algae edge
  for (const [x, y, L] of [[30, 16, 18], [92, 50, 22], [60, 70, 14]]) { let xx = x; for (let q = 0; q < 12 && id(xx, y) >= 0; q++) xx++; if (id(xx, y) >= 0) continue;
    for (let j = 0; j < L; j++) { if (id(xx + 1, y + j) < 0 && id(xx + 2, y + j) < 0) continue; const w = j < L - 4 ? 2 : 1, ox = xx + 1; for (let i = 0; i < w; i++) T(im, ox + i, y + j, LF, i ? 1 : 2); T(im, ox + w, y + j, GR, 1); } }
  // cockles pressed into the mortar where the joints open wide
  const cockle = (x, y) => glyph(im, x, y, '.ab.|abbc|.cc.', { a: SH[3], b: SH[2], c: SH[1] });
  for (let y = 2; y < S; y += 3) for (let x = 1; x < S; x += 3) { let ok = true; for (let j = -1; j <= 3 && ok; j++) for (let i = -1; i <= 4; i++) if (id(x + i, y + j) >= 0) { ok = false; break; } if (ok && h3(x, y, 191) < 0.7) cockle(x, y); }
  // a scallop with its hinge at (cx, cy) opening toward the angle a (0 east, pi/2 up): ribs fanned from the hinge, a scalloped rim,
  // the ribs that face the upper right lit, a dark groove between ribs
  const scallop = (cx, cy, r, a, ribs = 5) => { const ca = Math.cos(a), sa = Math.sin(a);
    for (let y = -r - 2; y <= r + 2; y++) for (let x = -r - 2; x <= r + 2; x++) { const up = -y, al = x * ca + up * sa, sd2 = x * sa - up * ca, d = Math.hypot(x, up); if (al < -0.4) continue;
      const th = Math.atan2(al, sd2), u = Math.max(0, Math.min(0.999, th / Math.PI)), k = Math.floor(u * ribs), f = u * ribs - k, rim = r + (Math.abs(f - 0.5) < 0.3 ? 0.5 : -0.3); if (d > rim) continue;
      const lit = d ? (x * 0.6 + up * 0.8) / d : 0, groove = (f < 0.14 || f > 0.86) && d > 1.6; let t = lit > -0.4 ? 3 : 2;
      if (groove) t = 1; else if (d > rim - 1) t = lit > 0.3 ? 4 : 2; if (d < 1.6) t = 1;
      P(im, cx + x, cy + y, SH[t]); } };
  // the border: a mortar course across the face, a scallop every 16 opening up, a cockle between
  for (let x = 0; x < S; x++) for (let y = 99; y <= 112; y++) T(im, x, y, DP, y === 99 || y === 112 ? 0 : 1);
  for (let x = 0; x < S; x++) { T(im, x, 98, FC, 0); T(im, x, 113, FC, 2); }
  for (let k = 0; k < 8; k++) { scallop(k * 16 + 8, 110, 6, Math.PI / 2, 6); cockle(k * 16 - 2, 106); }
  // the rosette: a hollow of mortar, five scallops opening outward round a knot of spar
  { const cx = 42, cy = 44; for (let y = -16; y <= 16; y++) for (let x = -16; x <= 16; x++) { const d = Math.hypot(x, y); if (d > 15.5) continue; T(im, cx + x, cy + y, d > 14.5 ? (x - y > 0 ? FC : DP) : DP, d > 14.5 ? (x - y > 0 ? 2 : 0) : 1); }
    for (let k = 0; k < 5; k++) { const a = Math.PI / 2 + (k / 5) * Math.PI * 2; scallop(Math.round(cx + Math.cos(a) * 6), Math.round(cy - Math.sin(a) * 6), 7, a, 6); }
    // the hub filled with shell: a round boss ribbed from its centre, lit at its upper right
    for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x, y); if (d > 5.2) continue; const a = Math.atan2(-y, x), rib = Math.floor(((a + Math.PI) / (2 * Math.PI)) * 10) % 2, lit = d ? (x * 0.6 - y * 0.8) / d : 0;
      P(im, cx + x, cy + y, SH[d < 1.5 ? 3 : d > 4.4 ? (lit > 0.3 ? 3 : 2) : lit > 0.3 ? (rib ? 4 : 3) : rib ? 3 : 2]); } }
  return im;
}

export const ITEMS = [
  { k: 'dr_damask', title: 'Plum silk damask with a gilt fillet', kind: 'wall', paint: damask },
  { k: 'dr_treillage', title: 'Treillage arcade with climbing jasmine', kind: 'wall', paint: treillage },
  { k: 'dr_railing_screen', title: 'Gilded wrought-iron railing screen before the dark garden', kind: 'wall', paint: railingScreen },
  { k: 'dr_bossage', title: 'Bossaged basement: smooth grey-buff courses, deep V-joints', kind: 'wall', paint: bossage },
  { k: 'dr_trompe_arcade', title: "Trompe-l'oeil arcade painted on a garden wall, peeling", kind: 'wall', paint: trompeArcade },
  { k: 'dr_grotto', title: 'Shell-and-tufa grotto rockwork', kind: 'wall', paint: grotto },
];
