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

// 8. a gilded railing screen before the dark garden: round bars every 8, a frieze between two rails (a running Vitruvian scroll),
// dog bars between the bars standing UP from the top rail with gilt spear finials, gilt collars where the bars pass the rails
function railingScreen() {
  const S = 128, im = mkI(S, LF, 0), und = fbm(S, 131, 2, 3, 0.5);
  // the garden behind: dark masses of clipped yew and tree, the moon on their upper edges only
  clipped(im, S, () => true, (x, y) => -0.35 + 0.7 * und(x, y), 13, { pw: 8, ph: 5, rx: 4, ry: 3, c: { hi: LF[3], lit: LF[2], mid: LF[1], lo: LF[1], dk: LF[0] } });
  const r0 = 92, r1 = 108;                                                  // the frieze's top and bottom rails
  // the running scroll in the frieze (a wave that curls at each crest), iron with a gilt eye
  for (let x = 0; x < S; x++) { const y = Math.round(100 + 3.2 * Math.sin((2 * Math.PI * x) / 16)); T(im, x, y, IR, 3); T(im, x, y + 1, IR, 1); }
  for (let x = 0; x < S; x += 16) { cscroll(im, x + 4, 99, 2.4, 1, IR); cscroll(im, x + 12, 102, 2.4, -1, IR); T(im, x + 4, 99, AU, 2); T(im, x + 12, 102, AU, 2); }
  // the main bars, round, the whole height
  for (let x = 2; x < S; x += 8) barV(im, x, 0, S, 2, IR, 2.6);
  // the rails: flat bars, lit top, a dark foot; a rust run under one
  barH(im, 0, S, r0, 4, IR, 2); barH(im, 0, S, r1, 3, IR, 2);
  for (let j = 0; j < 9; j++) { T(im, 34, r1 + 3 + j, RU, j < 5 ? 2 : 1); }
  // gilt collars where each bar passes a rail
  for (let x = 2; x < S; x += 8) { glyph(im, x - 1, r0 - 2, 'abbc|cbbd', { a: AU[1], b: AU[2], c: AU[3], d: AU[1] }); glyph(im, x - 1, r1 + 3, 'abbc|cbbd', { a: AU[1], b: AU[2], c: AU[3], d: AU[1] }); }
  // dog bars between the main bars, standing up from the top rail, each ending in a gilt spear point (pointing UP)
  for (let x = 6; x < S; x += 8) { barV(im, x, r0 - 14, r0, 2, IR, 2.6);
    glyph(im, x - 2, r0 - 22, '..a..|.aab.|.abb.|abbbc|.bbc.|..c..|.ddd.|..e..', { a: AU[3], b: AU[2], c: AU[1], d: AU[2], e: IR[2] }); }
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

// 10. a trompe-l'oeil garden wall (256): a false arcade painted on stucco, two bays of painted piers and painted voussoirs, in each a
// painted view (a painted day sky gone dim, distant painted trees, clipped cones or an urn on a painted balustrade); a painted cornice
// and plinth; the paint peeling in flakes back to the honey render, most where the damp has got in low down and along a crack
function trompeArcade() {
  const S = 256, im = mkI(S, LS, 5), peel = fbm(S, 151, 4, 4, 0.55), PAINT = mask(S);
  const paint = (x, y, R, t) => { T(im, x, y, R, t); PAINT[mi(S, x, y)] = 1; };
  // the painted cornice band and the painted plinth band (flat, painted light on top, a painted shadow under)
  for (let x = 0; x < S; x++) { [[LM, 3], [LM, 2], [LM, 2], [LM, 1], [LM, 2], [LM, 2], [LM, 2], [LM, 0], [LS, 4]].forEach(([R, t], j) => paint(x, 40 + j, R, t));
    [[LM, 3], [LM, 2], [LM, 2], [LM, 2], [LM, 2], [LM, 2], [LM, 2], [LM, 2], [LM, 2], [LM, 1], [LM, 1], [LM, 0]].forEach(([R, t], j) => paint(x, 230 + j, R, t)); }
  // painted dentils under the cornice
  for (let x = 0; x < S; x++) { const u = x % 6; for (let j = 0; j < 4; j++) paint(x, 49 + j, LM, u < 4 ? (u === 3 ? 3 : j === 3 ? 1 : 2) : j === 0 ? 0 : 1); paint(x, 53, LM, 0); }
  // the painted piers with painted sunk panels
  for (let b = 0; b < 2; b++) { const x0 = b * 128, pw = 28;
    for (let y = 54; y < 230; y++) for (let i = 0; i < pw; i++) { const pan = i > 4 && i < pw - 5 && y > 66 && y < 218, fr = pan && (i === 5 || i === pw - 6 || y === 67 || y === 217); paint(x0 + i, y, LM, fr ? (i === 5 || y === 67 ? 1 : 3) : pan ? 1.6 : i === pw - 1 ? 1 : 2); } }
  for (let b = 0; b < 2; b++) { const x0 = b * 128, pw = 28, cx = x0 + pw + 50, sy = 126, r = 50, rr = 60;
    // the painted view inside the opening: banded sky, a band of distant trees, a lawn, the painted balustrade
    const inO = (x, y) => x >= cx - r && x < cx + r && y < 230 && (y >= sy || Math.hypot(x + 0.5 - cx, y + 0.5 - sy) <= r);
    for (let y = sy - r; y < 230; y++) for (let x = cx - r; x < cx + r; x++) { if (!inO(x, y)) continue;
      let R = CL, t = y < 100 ? 3 : y < 128 ? 4 : y < 150 ? 5 : 5;
      const tree = 168 - Math.round(6 * Math.abs(Math.sin((x + b * 37) * 0.09)) + 4 * Math.abs(Math.sin((x + b * 11) * 0.23)));
      if (y >= tree) { R = GR; t = y < tree + 2 ? 3 : 2; } if (y >= 186) { R = GR; t = 3; } if (y >= 196) { R = GR; t = 2; }
      paint(x, y, R, t); }
    // painted clouds (flat, two tones)
    for (const [ux, uy, w] of [[cx - 30, 98, 26], [cx + 8, 112, 20]]) for (let i = 0; i < w; i++) { const h = Math.round(3 + 3 * Math.sin((i / w) * Math.PI)); for (let j = 0; j < h; j++) if (inO(ux + i, uy - j)) paint(ux + i, uy - j, CL, j === h - 1 ? 5 : 4); }
    // in the first bay two painted clipped cones in tubs; in the second an urn on the balustrade's pedestal
    if (b === 0) for (const tx of [cx - 26, cx + 20]) { for (let j = 0; j < 30; j++) { const w = Math.round(1 + j * 0.28); for (let i = -w; i <= w; i++) paint(tx + i, 166 + j, i > 0 ? GR : LF, i > 0 ? 4 : 3); } for (let j = 0; j < 6; j++) for (let i = -5; i <= 5; i++) paint(tx + i, 196 + j, WD, i > 2 ? 4 : 3); }
    else { for (let j = 0; j < 14; j++) { const w = Math.round(j < 3 ? 6 : j < 9 ? 7 - (j - 3) * 0.7 : 2); for (let i = -w; i <= w; i++) paint(cx + i, 176 + j, LM, i > 1 ? 3 : 2); } }
    // the painted balustrade: a rail, vase balusters, a plinth
    for (let x = cx - r; x < cx + r; x++) { paint(x, 200, LM, 3); paint(x, 201, LM, 2); paint(x, 202, LM, 0); paint(x, 226, LM, 3); paint(x, 227, LM, 2); paint(x, 228, LM, 1); paint(x, 229, LM, 1);
      const u = ((x - cx + r) % 8 + 8) % 8, prof = [0, 2, 3, 3, 2, 1, 1, 2, 3, 3, 2, 2, 1, 2, 3, 3, 3, 2, 1, 1, 2, 3, 3];
      for (let j = 0; j < 23; j++) { const hw = prof[j]; if (Math.abs(u - 3.5) <= hw) paint(x, 203 + j, LM, u > 3 ? 3 : 2); else paint(x, 203 + j, GR, 1); } }
    // the painted arch: voussoirs with radial painted joints, a keystone, a painted impost
    for (let y = sy - rr - 2; y <= sy; y++) for (let x = cx - rr; x <= cx + rr; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - sy); if (d <= r || d > rr) continue; const a = Math.atan2(sy - y - 0.5, x + 0.5 - cx), k = Math.round((a / Math.PI) * 13);
      const jnt = Math.abs((a / Math.PI) * 13 - (k + 0.5)) < 0.06 * (60 / d) * 1.2, key = Math.abs(a - Math.PI / 2) < 0.1; paint(x, y, LM, jnt ? 0 : d > rr - 1.5 ? 3 : d < r + 1.5 ? 1 : key ? 3 : a < Math.PI / 2 ? 2.4 : 2); }
    for (const ix of [cx - rr, cx + r]) for (let i = 0; i < 10; i++) { paint(ix + i, sy, LM, 3); paint(ix + i, sy + 1, LM, 2); paint(ix + i, sy + 2, LM, 0); }
  }
  // the peeling: flakes of paint gone back to the render (most low down where the damp gets in, and along the crack), each with a
  // dark lifted curl on its lower-west edge
  const crk = [], cr0 = [200, 44]; { let x = cr0[0], y = cr0[1]; for (let i = 0; i < 150; i++) { crk.push([x, y]); y++; if (h3(i, 1, 21) < 0.5) x += h3(i, 2, 21) < 0.6 ? 1 : -1; } }
  const nearCrack = (x, y) => crk.some(([cx, cy]) => Math.abs(cx - x) < 7 && Math.abs(cy - y) < 3);
  // water shed by the painted cornice has run down the paint in a few tapering stains
  for (const [sx, sw, L] of [[34, 4, 40], [101, 3, 26], [170, 5, 52], [231, 3, 30]]) for (let i = 0; i < sw; i++) { const LL = L - Math.abs(i - (sw - 1) / 2) * 9; for (let j = 0; j < LL; j++) if (PAINT[mi(S, sx + i, 54 + j)]) lift(im, sx + i, 54 + j, -1); }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (!PAINT[mi(S, x, y)]) continue; const v = peel(x, y) + (y > 200 ? (y - 200) / 160 : 0) + (nearCrack(x, y) ? 0.3 : 0); if (v > 0.6) { T(im, x, y, CR, 2); PAINT[mi(S, x, y)] = 2; } }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (PAINT[mi(S, x, y)] === 2 && PAINT[mi(S, x, y + 1)] === 1) T(im, x, y + 1, CR, 0);
  for (const [x, y] of crk) { T(im, x, y, LS, 2); }
  return roll(im, -14, 0);
}

// 11. a garden grotto's rockwork: rough lumps of tufa and spar heaped and mortared, each lump broken into facets lit from the upper
// right (hard bands, a lit rim to the north-east, a shadow to the south-west), the porous tufa holed by a few dark-mouthed pits; the
// dark mortar set with cockles where the joints open wide, and two pieces of shellwork in the hollows (a scallop ringed with cockles,
// a star of scallops); damp seeping out of the joints with an algae edge
function grotto() {
  const S = 128, n = 4, jw = 2.6, sd = 11, im = mkI(S, DP, 1), wx = fbm(S, sd + 1, 3, 3, 0.5), wy = fbm(S, sd + 2, 3, 3, 0.5), c = S / n, seeds = [], tint = fbm(S, 171, 2, 2, 0.5);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + 0.2 + 0.6 * h3(i, j, sd)) * c, y = (j + 0.2 + 0.6 * h3(j, i, sd + 3)) * c, facets = [], nf = 4 + Math.floor(h3(i, j, sd + 4) * 2);
    for (let f = 0; f < nf; f++) { const a = (f / nf) * 6.283 + h3(i, j, sd + 5) * 6.283 + (h3(f, i * 9 + j, sd + 6) - 0.5) * 0.8, rr = c * (0.18 + 0.2 * h3(f, j * 9 + i, sd + 7)), ox = Math.cos(a) * rr, oy = Math.sin(a) * rr, m = Math.hypot(ox, oy) || 1, tl = 0.55 + 0.35 * h3(f, i + j * 7, sd + 8);
      facets.push([ox, oy, (ox / m) * tl, (oy / m) * tl]); }
    facets.push([0, 0, (h3(i, j, sd + 9) - 0.5) * 0.4, (h3(i, j, sd + 10) - 0.5) * 0.4]);
    seeds.push({ x, y, facets, tufa: tint(x, y) + (h3(i, j, sd + 11) - 0.5) * 0.5 > -0.12 }); }
  const sv = (ax, ay, bx, by) => { let dx = ax - bx, dy = ay - by; dx -= Math.round(dx / S) * S; dy -= Math.round(dy / S) * S; return [dx, dy]; };
  const ID = new Int16Array(S * S), F = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const X = x + wx(x, y) * 7, Y = y + wy(x, y) * 7; let b1 = 1e9, b2 = 1e9, k1 = -1;
    seeds.forEach((s, k) => { const d = Math.hypot(...sv(X, Y, s.x, s.y)); if (d < b1) { b2 = b1; b1 = d; k1 = k; } else if (d < b2) b2 = d; });
    if (b2 - b1 < jw) { ID[y * S + x] = -1; continue; }
    ID[y * S + x] = k1; const s = seeds[k1], [rx, ry] = sv(X, Y, s.x, s.y); let bf = 1e9, nn = null;
    for (const f of s.facets) { const d = Math.hypot(rx - f[0], ry - f[1]); if (d < bf) { bf = d; nn = f; } }
    F[y * S + x] = nn[2] * 0.6 - nn[3] * 0.8; }
  const id = (x, y) => ID[mi(S, x, y)];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = id(x, y); if (k < 0) { T(im, x, y, DP, id(x, y - 1) < 0 && id(x - 1, y) < 0 && id(x + 1, y + 1) < 0 ? 1 : 2); continue; }
    const R = seeds[k].tufa ? CR : LM, l = F[y * S + x];
    let t = (R === CR ? 1.7 : 1.9) + (l > 0.35 ? 1.2 : l > 0 ? 0.5 : l > -0.35 ? -0.2 : -0.8);
    if (id(x - 1, y + 1) < 0 || id(x, y + 1) < 0) t -= 0.8; else if (id(x + 1, y - 1) < 0 || id(x, y - 1) < 0) t += 0.8;
    T(im, x, y, R, Math.min(t, 3.2)); }
  // the tufa's cavities: one to a lump on some lumps, an irregular dark mouth deepening inward, its upper lip in shade and its
  // lower-east lip caught by the light, clear of the joints
  const clear = (x, y, k) => { for (let j = -2; j <= 5; j++) for (let i = -2; i <= 7; i++) if (id(x + i, y + j) !== k) return false; return true; };
  seeds.forEach((s, k) => { if (!s.tufa || h3(k, 1, 183) < 0.35) return;
    for (let q = 0; q < 40; q++) { const x = Math.round(s.x + (h3(k, q, 181) - 0.5) * 22), y = Math.round(s.y + (h3(q, k, 182) - 0.5) * 18); if (!clear(x, y, k)) continue;
      glyph(im, x, y, h3(k, q, 184) < 0.5 ? '.ddd.|daaad|aaaaab|.aaabb|..ccc' : 'dddd.|daaab|daaaab|.cabb|..cc', { a: DP[0], b: DP[1], c: CR[3], d: CR[0] }); break; } });
  // damp out of three joints, an algae edge
  for (const [x, y, L] of [[30, 16, 18], [92, 50, 22], [60, 98, 14]]) { let xx = x; for (let q = 0; q < 12 && id(xx, y) >= 0; q++) xx++; if (id(xx, y) >= 0) continue;
    for (let j = 0; j < L; j++) { if (id(xx + 1, y + j) < 0 && id(xx + 2, y + j) < 0) continue; const w = j < L - 4 ? 2 : 1, ox = xx + 1; for (let i = 0; i < w; i++) T(im, ox + i, y + j, LF, i ? 1 : 2); T(im, ox + w, y + j, GR, 1); } }
  // cockles pressed into the mortar where the joints open wide
  const cockle = (x, y) => glyph(im, x, y, '.ab.|abbc|.cc.', { a: BN[2], b: BN[1], c: BN[0] });
  for (let y = 2; y < S; y += 3) for (let x = 1; x < S; x += 3) { let ok = true; for (let j = -1; j <= 3 && ok; j++) for (let i = -1; i <= 4; i++) if (id(x + i, y + j) >= 0) { ok = false; break; } if (ok && h3(x, y, 191) < 0.7) cockle(x, y); }
  // the shellwork in two hollows: a scallop ringed with cockles; a star of five small scallops round a knot of spar
  const bed = (cx, cy, rx, ry) => { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) { const e = (x / rx) ** 2 + (y / ry) ** 2; if (e > 1) continue;
    const edge = e > 0.74, ne = x / rx - y / ry > 0; T(im, cx + x, cy + y, edge ? (ne ? DP : CR) : LM, edge ? (ne ? 0 : 2) : 0.6 + (y / ry) * 0.5); } };
  { const cx = 40, cy = 46; bed(cx, cy - 3, 16, 13); for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + 0.3; cockle(Math.round(cx - 2 + Math.cos(a) * 12), Math.round(cy - 4 + Math.sin(a) * 9)); } shell(im, cx, cy + 2, 8, 7, BN); }
  { const cx = 98, cy = 100; bed(cx, cy, 13, 12); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k / 5) * Math.PI * 2, sx = Math.round(cx + Math.cos(a) * 7), sy = Math.round(cy + Math.sin(a) * 7) + 2; shell(im, sx, sy, 4, 4, BN); } glyph(im, cx - 1, cy, '.a.|abc|.c.', { a: BN[3], b: BN[2], c: BN[1] }); }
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
