// Dukes' Row surfaces, part C: the eight floors (the walked ground in section). Roster in _surfaces_a.mjs.
//  dr_raked_gravel | dr_pebble_mosaic | dr_carriage_kerb | dr_terrace_flags | dr_marquetry | dr_mown_turf | dr_orangery_tiles | dr_crushed_brick
// Row 0 is the lit walking crust (the engine lays it on the walking line and shows the top 32 rows, so the section's story is told
// there); the rows under 32 only carry the ground on; the last row repeats the crust, so the vertical wrap is
// seamless. No gilt on rows 0..1; the bodies stay at or under the hero's own brightness, the top edge alone is lit.
import { P, G, T, glyph, h3, lift, mkI, wrap, roll, beadRow, LS, CR, LM, AU, ST, LF, GR, BK, WD, FS, FC, BN, HL, DP, EA, BZ, PO, IR, MO } from './_surfaces_kit.mjs';

const S = 128;
const crust = (im, d = -1) => { for (let x = 0; x < S; x++) { P(im, x, S - 1, G(im, x, 0)); lift(im, x, S - 1, d); } };
// a stone in section, clipped to rows y0..y1-1: 'round' (a pebble) or 'angular' (broken stone, corners knocked off); lit on its top
// and east, dark at its foot and west
function stone(im, x, y, w, h, R, b, o = {}) {
  const y0 = o.y0 ?? -1e9, y1 = o.y1 ?? 1e9, sd = o.seed ?? x * 7 + y, ang = o.shape === 'angular', lean = o.lean ?? 0;
  const cut = ang ? [h3(sd, 1, 5) < 0.6 ? 2 : 0, h3(sd, 2, 5) < 0.5 ? 2 : 1, h3(sd, 3, 5) < 0.5 ? 1 : 0, h3(sd, 4, 5) < 0.6 ? 2 : 0] : null;
  const inside = (i, j) => { if (i < 0 || j < 0 || i >= w || j >= h) return false;
    if (ang) return !(i + j < cut[0] || w - 1 - i + j < cut[1] || i + h - 1 - j < cut[2] || w - 1 - i + h - 1 - j < cut[3]);
    const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1; return u * u + v * v <= 1.05; };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inside(i, j)) continue; const Y = y + j; if (Y < y0 || Y >= y1) continue;
    let t = b; if (!inside(i, j - 1)) t += 1; else if (!inside(i + 1, j)) t += 0.6; if (!inside(i, j + 1)) t -= 1; else if (!inside(i - 1, j)) t -= 0.6;
    T(im, x + i + Math.round((j - h / 2) * lean), Y, R, t); }
}
// pack a band of rows with stones: rows of stones of height h, widths w, a jitter, picked from `pick(k)` -> [R, b]
function pack(im, y0, y1, o) {
  let k = 0; const cl = o.clip; for (let gy = y0 - 2; gy < y1; gy += o.ph) { let x = Math.floor(h3(gy, 1, o.seed) * o.pw);
    if (cl) x += cl[0] - (cl[0] % o.pw);
    while (x < (cl ? cl[1] : S + o.pw)) { const w = o.w[0] + Math.floor(h3(x, gy, o.seed + 1) * (o.w[1] - o.w[0] + 1)), h = o.h[0] + Math.floor(h3(gy, x, o.seed + 2) * (o.h[1] - o.h[0] + 1)), [R, b] = o.pick(k++, x, gy);
      if (!cl || x + w <= cl[1]) stone(im, x, gy + Math.floor(h3(x, gy, o.seed + 3) * 2), w, h, R, b, { y0, y1, shape: o.shape, seed: x * 13 + gy }); x += w + (o.gap ?? 0) + Math.floor(h3(x, gy, o.seed + 4) * 2); } }
}
// the ground under the 32 rows the engine shows (seen only where a room asks for a deeper skin): strata of earth in uneven beds,
// a few stones lying in them, lit on top
function deep(im, y0, seed) {
  let y = y0, k = 0; while (y < S - 1) { const h = Math.min(S - 1 - y, 3 + Math.floor(h3(k, 1, seed) * 6)), t = [2, 2.6, 1.6, 2.2, 3, 1.4][(k + seed) % 6];
    for (let j = 0; j < h; j++) for (let x = 0; x < S; x++) T(im, x, y + j, EA, t + (j === 0 ? 0.4 : 0)); y += h; k++; }
  pack(im, y0 + 2, S - 2, { ph: 9, pw: 26, w: [4, 7], h: [3, 5], seed: seed + 3, shape: 'angular', gap: 14, pick: (q) => [[ST, 2.4], [LS, 2.4], [FC, 1], [EA, 4]][q % 4] });
}
const rows = (im, y0, y1, R, t) => { for (let y = y0; y < y1; y++) for (let x = 0; x < S; x++) T(im, x, y, R, typeof t === 'function' ? t(x, y) : t); };

// 12. raked gravel: the raked crust (the rake's ridges catching the moon, the furrows in shade), pea gravel, a hoggin binding course,
// a hardcore of broken brick and stone, loam under; a clay land drain in its gravel pack once a tile
function rakedGravel() {
  const im = mkI(S, EA, 2);
  rows(im, 27, 34, EA, (x, y) => (y < 29 ? 3 : 2)); deep(im, 34, 7);
  pack(im, 30, 40, { ph: 6, pw: 12, w: [4, 6], h: [3, 4], seed: 11, shape: 'angular', pick: (k) => [[EA, 3.6], [LS, 2.6], [ST, 2.6]][k % 3] });
  rows(im, 16, 27, EA, 1);
  pack(im, 16, 27, { ph: 5, pw: 8, w: [4, 8], h: [3, 6], seed: 13, shape: 'angular', gap: 1, pick: (k, x) => [[FC, 1.6], [ST, 3], [LS, 2.8], [FS, 2.6], [ST, 2.4]][(k * 3 + (x >> 4)) % 5] });
  // the land drain: a pack of pea gravel round a clay pipe, the bore dark
  for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) if (x * x + y * y <= 81) T(im, 92 + x, 22 + y, EA, 1);
  for (let k = 0; k < 40; k++) { const a = h3(k, 1, 17) * 6.283, r = 6 + h3(k, 2, 17) * 2.5; stone(im, 92 + Math.round(Math.cos(a) * r) - 1, 22 + Math.round(Math.sin(a) * r) - 1, 3, 2, ...[[CR, 1.6], [LM, 1.4], [LS, 3.4]][k % 3], { y0: 12, y1: 32 }); }
  for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x, y); if (d > 5.4) continue; T(im, 92 + x, 22 + y, d > 3.2 ? FS : DP, d > 3.2 ? 3 + (x - y > 3 ? 1 : x - y < -3 ? -1 : 0) : 0); }
  // the hoggin: a hard ochre binding course in thin rolled layers, a few small stones in it
  rows(im, 10, 16, LS, (x, y) => (y === 10 ? 3.6 : y === 15 ? 2.4 : (y & 1 ? 3 : 3.3)));
  for (let k = 0; k < 14; k++) stone(im, Math.floor(h3(k, 1, 19) * S), 11 + Math.floor(h3(k, 2, 19) * 3), 3, 2, CR, 1.4, { y0: 10, y1: 16 });
  // the pea gravel: small rounded stones, buff, grey and honey, packed on a dusty bed
  rows(im, 2, 10, CR, 0.6);
  pack(im, 2, 10, { ph: 3, pw: 4, w: [3, 4], h: [2, 3], seed: 23, pick: (k, x, y) => [[LS, 4], [LS, 4.4], [CR, 0.7], [LM, 0.6], [LS, 3.6], [CR, 0.4]][Math.floor(h3(x, y, 29) * 6)] });
  // the raked crust: ridges and furrows every 16 px across the walk, the ridge tops lit, the furrows a step down
  for (let x = 0; x < S; x++) { const u = x % 16, ridge = u < 10; T(im, x, 0, CR, ridge ? (u > 6 ? 3 : 2.6) : 2); T(im, x, 1, ridge ? LS : CR, ridge ? 5 : 1); if (!ridge && u > 11) T(im, x, 2, CR, 0.6); }
  crust(im, 0);
  return im;
}

// 13. pebble mosaic: long pebbles set on edge in a lime bed and ground flush; dark slate runs and pale flint runs, each run leaning
// along its scroll (the lean turns at the run's end, an upright pebble at each turn); the bed, the sand under it, the hardcore
function pebbleMosaic() {
  const im = mkI(S, EA, 2);
  rows(im, 25, 34, EA, (x, y) => (y < 27 ? 3 : 2)); deep(im, 34, 14);
  pack(im, 23, 34, { ph: 6, pw: 10, w: [5, 8], h: [4, 6], seed: 31, shape: 'angular', gap: 1, pick: (k) => [[ST, 2.6], [LS, 2.6], [FC, 1.4]][k % 3] });
  rows(im, 15, 23, CR, (x, y) => [1.4, 1, 1, 1.4, 1, 0.6, 1, 0.4][y - 15]);
  for (let k = 0; k < 12; k++) glyph(im, Math.floor(h3(k, 1, 35) * S), 16 + Math.floor(h3(k, 2, 35) * 5), 'aab', { a: CR[2], b: CR[1] });
  rows(im, 0, 15, LM, (x, y) => (y < 13 ? 0.4 : y === 14 ? 0 : 0.6));
  // the runs: [length, dark?, lean]; 128 px a tile
  const runs = [[22, 1, 0.2], [20, 0, -0.2], [20, 1, -0.2], [24, 0, 0.2], [20, 1, 0.2], [22, 0, -0.2]]; let x = 0;
  for (const [L, dark, lean] of runs) { let px = x; const end = x + L;
    while (px < end - 3) { const w = Math.min(end - 1 - px, 4 + (h3(px, 1, 37) < 0.3 ? 1 : 0)), h = 11 + Math.floor(h3(px, 2, 37) * 2), ln = px === x || px + w + 4 >= end ? 0 : lean;
      if (w < 3) break; const R = dark ? ST : BN, b = dark ? 3 + (h3(px, 3, 37) < 0.4 ? 0.5 : 0) : 0.8 + (h3(px, 3, 37) < 0.4 ? 0.4 : 0);
      stone(im, px, -2, w, h + 2, R, b, { y0: 0, y1: 13, lean: -ln, seed: px });
      for (let i = 0; i < w; i++) T(im, px + i, 0, R, dark ? 4.4 : 2);                     // the crown, ground flush and lit
      px += w + 1; }
    x = end; }
  for (let x = 0; x < S; x++) if (G(im, x, 0) === LM[0]) T(im, x, 0, LM, 1.6);                  // the lime between the crowns, lit
  crust(im, 0);
  return im;
}

// 14. a carriage sweep's kerb, the face of it along the walk: long dressed kerbs of grey-buff stone with a bullnosed arris (lit along
// its roll), a sunk draft round a smooth face, fine joints, a wheel-scuff; the lime haunch it is set in; the Telford bed of stones
// pitched on edge under it
function carriageKerb() {
  const im = mkI(S, EA, 2);
  rows(im, 28, 34, EA, (x, y) => (y < 30 ? 3 : 2)); deep(im, 34, 21);
  rows(im, 20, 28, EA, 1);
  pack(im, 20, 30, { ph: 11, pw: 7, w: [5, 7], h: [9, 11], seed: 41, shape: 'angular', gap: 1, pick: (k, x) => [[ST, 2.8], [LS, 2.7], [ST, 2.2], [EA, 4]][(k + (x >> 3)) % 4] });
  // the lime-concrete haunch with its gravel aggregate
  rows(im, 16, 20, LM, (x, y) => (y === 16 ? 0.3 : 0.7));
  for (let k = 0; k < 20; k++) glyph(im, Math.floor(h3(k, 1, 43) * S), 17 + Math.floor(h3(k, 2, 43) * 2), 'ab|cc', { a: CR[1], b: CR[0], c: LM[0] });
  // the kerbs: 72 and 56 long
  let x = 0; for (const w of [72, 56]) {
    for (let i = 0; i < w; i++) for (let j = 0; j < 16; j++) { let t;
      if (j < 5) t = [5, 5.6, 4.8, 4.4, 4][j];                                              // the roll: its crown takes the moon
      else if (j === 15) t = 2; else if (j === 14) t = 2.8;
      else { const d = i === 3 || i === w - 4 || j === 6 || j === 12, marg = i < 3 || i > w - 4 || j < 6 || j > 12; t = d ? 3 : marg ? 4.2 : 3.8; if (d && (i === w - 4 || j === 12) && i > 3 && j > 6) t = 4.6; }
      if (i === 0 && j > 0) t = Math.min(t, j < 5 ? 4 : 3); if (i === w - 1 && j > 0) t = Math.min(t + 0.6, 5.2);
      T(im, x + i, j, ST, t); }
    for (let j = 0; j < 16; j++) T(im, x + w - 1, j, DP, j < 1 ? 2 : 1);                    // the joint
    x += w; }
  // wheel-bitten arris: chips out of the roll, shaded inside; a scuff along the face where a tyre ran
  for (const cx of [31, 101]) glyph(im, cx, 2, 'abba|.cc.', { a: ST[4], b: ST[3], c: ST[3] });
  for (let i = 0; i < 26; i++) T(im, 40 + i, 8 + (i > 12 ? 1 : 0), ST, 3.2);
  crust(im, 0);
  return roll(im, 30, 0);
}

// 15. terrace flags: thick honey flags on a mortar bed, the arris lit, bedding lines in their faces; once a tile a gilt-bronze grate
// over a stone gully: the walked edge of the grate bronze, its gilt bead on the frame's face below that, the gully a narrow U cut in
// the stone under it with a thread of water and silt at its foot
function terraceFlags() {
  const im = mkI(S, EA, 2);
  rows(im, 26, 34, EA, (x, y) => (y < 28 ? 3 : 2)); deep(im, 34, 28);
  rows(im, 18, 26, EA, 1);
  pack(im, 18, 28, { ph: 5, pw: 8, w: [5, 8], h: [3, 5], seed: 51, shape: 'angular', gap: 1, pick: (k) => [[ST, 2.6], [LS, 2.6], [FC, 1.4], [EA, 4]][k % 4] });
  rows(im, 13, 18, CR, (x, y) => [1.4, 1.1, 1.4, 1.1, 0.6][y - 13]);
  rows(im, 10, 13, LM, (x, y) => (y === 10 ? 0.3 : 0.9));
  let x = 0; const ws = [44, 34, 50];
  ws.forEach((w, k) => { const tint = [0, -0.3, 0.25][k];
    for (let i = 0; i < w; i++) for (let j = 0; j < 10; j++) { let t = j === 0 ? 5.6 : j === 1 ? 4.8 : j === 9 ? 2 : j === 8 ? 3 : 3.8 + tint; if (i === w - 1 && j > 0 && j < 9) t += 0.5; if (i === 0 && j > 0) t = Math.min(t, 3); T(im, x + i, j, LS, t); }
    const by = 4 + k % 3; for (let i = 3; i < w - 6; i++) if (h3(i >> 3, k, 53) > 0.2) T(im, x + i, by + ((i >> 4) & 1 ? 1 : 0), LS, 3 + tint);       // a bedding line
    for (let j = 0; j < 10; j++) T(im, x + w - 1, j, LM, j ? 0.3 : 1);                                                                          // the pointing
    x += w; });
  // the gully: a narrow U cut down through the flags' bed, lined with a lip of stone (its west wall in shade, its east wall lit), a
  // thread of water and silt at its foot; the flags stop either side at a rebate for the grate
  const gx = 88, gw = 18;
  for (let j = 4; j < 20; j++) for (let i = 0; i < gw; i++) { const r = i < 2 || i >= gw - 2 || j >= 17; if (!r) T(im, gx + i, j, DP, j < 7 ? 0 : 1); else T(im, gx + i, j, LS, i >= gw - 2 ? 4 - (i === gw - 1 ? 1 : 0) : j >= 17 ? (j === 17 ? 2.4 : 3) : i === 1 ? 2 : 3); }
  for (let i = 2; i < gw - 2; i++) { T(im, gx + i, 15, PO, i > gw - 6 ? 2 : 1); T(im, gx + i, 16, EA, 2); }
  // the grate across the gully's mouth: its walked edge bronze, a dull gilt fillet, then the bars end-on with the dark between them
  for (let i = -1; i <= gw; i++) { T(im, gx + i, 0, BZ, 3); T(im, gx + i, 1, BZ, 2); T(im, gx + i, 2, AU, 1); T(im, gx + i, 3, (i + 1) % 3 === 2 ? DP : BZ, (i + 1) % 3 === 2 ? 0 : 2); T(im, gx + i, 4, (i + 1) % 3 === 2 ? DP : BZ, (i + 1) % 3 === 2 ? 0 : 1); }
  crust(im, 0);
  return im;
}

// 16. a marquetry floor in section: the polished face, a border of interlaced strapwork in pale satinwood over walnut along its
// edge, the oak boards it is laid on, the joists end-on with lime-ash pugging between, and under them the lath-and-plaster ceiling
// of the room below with a gilt bead on its cornice; that room dark under it
function marquetry() {
  const im = mkI(S, HL, 0);
  // the ceiling below: laths, plaster keys, the plaster, a gilt bead at the cornice
  for (let x = 0; x < S; x++) { T(im, x, 24, x % 4 === 3 ? LM : WD, x % 4 === 3 ? 1 : 2); T(im, x, 25, x % 4 === 3 ? LM : WD, x % 4 === 3 ? 1.4 : 1.4); }
  rows(im, 26, 30, LM, (x, y) => [1.6, 1.4, 1.2, 0.8][y - 26]);
  beadRow(im, 0, S, 30, { pitch: 4, b: 1.6 }); rows(im, 32, 34, HL, (x, y) => (y === 32 ? 2 : 1));
  // the joists end-on every 32, lime-ash pugging on boards between them, the void under the pugging
  rows(im, 13, 24, DP, 1);
  for (let x = 0; x < S; x++) for (let y = 13; y < 19; y++) T(im, x, y, LM, y === 13 ? 0.2 : 0.6);
  for (let k = 0; k < 14; k++) glyph(im, Math.floor(h3(k, 1, 91) * S), 14 + Math.floor(h3(k, 2, 91) * 3), 'ab|bb', { a: LM[1], b: LM[0] });
  for (let x = 0; x < S; x++) { T(im, x, 19, WD, 2.4); T(im, x, 20, WD, 1.6); }
  for (let jx = 9; jx < S; jx += 32) { for (let i = 0; i < 12; i++) for (let j = 0; j < 11; j++) { const r = Math.hypot(i - 5.5, j - 12), ring = Math.floor(r / 2.2) % 2; let t = 3 + (ring ? -0.5 : 0); if (j === 0) t = 3.8; if (i === 11) t += 0.5; if (i === 0) t -= 0.8; if (j === 10) t = 1.6; T(im, jx + i, 13 + j, WD, t); }
    for (const fx of [jx - 2, jx + 12]) { T(im, fx, 18, WD, 3); T(im, fx + 1, 18, WD, 3); T(im, fx, 19, WD, 2); T(im, fx + 1, 19, WD, 2); } }
  // the oak boards: tongued joints, a run of grain
  rows(im, 10, 13, WD, (x, y) => (y === 10 ? 3.4 : y === 12 ? 2 : 2.8 + ((x >> 3) % 5 === 1 ? -0.4 : 0)));
  for (const bx of [22, 63, 101]) for (let j = 10; j < 13; j++) T(im, bx, j, WD, j === 11 ? 3.4 : 1.2);
  // the strapwork border (rows 2..9): a guilloche of two pale satinwood straps crossing over and under every 16 px on walnut, each
  // eye between the crossings holding an ebony pip; ebony stringing above and below
  rows(im, 2, 10, BK, 1.4); for (let x = 0; x < S; x++) { T(im, x, 2, HL, 1); T(im, x, 9, HL, 1); }
  for (let x = 0; x < S; x++) for (const ph of [0, 1]) { const a = ((x + ph * 16) / 32) * Math.PI * 2, y = Math.round(5.5 + Math.sin(a) * 2.3), k = Math.floor((x + 8) / 16), over = (k + ph) % 2 === 0, near = Math.abs(((x + 8) % 16) - 8) < 2;
    if (near && !over) continue; T(im, x, y - 1, CR, Math.cos(a) > 0.3 ? 1.6 : 1.2); T(im, x, y, CR, 0.6); }
  for (let ex = 0; ex < S; ex += 16) glyph(im, ex - 1, 5, 'ab|bc', { a: WD[3], b: WD[2], c: BK[0] });
  // the polished face: one sheen row, then the face of the polish
  for (let x = 0; x < S; x++) { T(im, x, 0, WD, 5); T(im, x, 1, WD, 3.6); }
  crust(im, 0);
  return im;
}

// 17. mown turf: the close-mown sward striped by the roller (lit and shaded bands), the blades, the root thatch, the topsoil with fine
// roots going down, then loam and sand in ruled, rolled layers; a mole's run through them once a tile
function mownTurf() {
  const im = mkI(S, EA, 2);
  const lay = [[EA, 3], [EA, 3], [EA, 2.4], [CR, 0.8], [CR, 1.2], [EA, 3.4], [EA, 3], [EA, 3], [LS, 3], [LS, 2.6], [EA, 2.4], [EA, 2.4], [EA, 3], [CR, 0.6], [CR, 1], [EA, 2.6], [EA, 2.6], [EA, 2], [EA, 2]];
  deep(im, 32, 61); for (let y = 13; y < 32; y++) { const [R, t] = lay[y - 13]; for (let x = 0; x < S; x++) T(im, x, y, R, t); }
  // the topsoil: dark, a few pale grits in it
  rows(im, 6, 13, EA, (x, y) => (y < 9 ? 4 : 3.6));
  for (let k = 0; k < 10; k++) glyph(im, Math.floor(h3(k, 1, 61) * S), 7 + Math.floor(h3(k, 2, 61) * 5), 'ab', { a: CR[1], b: CR[0] });
  // the thatch: matted runners and dead blades
  rows(im, 4, 6, BK, 1.4); for (let k = 0; k < 30; k++) { const x = Math.floor(h3(k, 1, 65) * S), y = 4 + (k & 1), L = 3 + Math.floor(h3(k, 2, 65) * 4); for (let i = 0; i < L; i++) T(im, x, y, BK, 2.6); }
  // the sward: blades in tufts, the tips lit, the shade between; the roller's stripes 32 wide
  for (let x = 0; x < S; x++) { const lit = Math.floor(x / 32) % 2 === 0, h = 2 + Math.floor(h3(x >> 1, 1, 67) * 2);
    for (let j = 0; j < 4; j++) T(im, x, j, j < 4 - h ? GR : (j === 3 ? LF : GR), j === 0 ? (lit ? 4.6 : 3.8) : j < 4 - h ? (lit ? 3.8 : 3) : j === 3 ? 1.6 : lit ? 3 : 2.4); }
  // a mole's run through the topsoil and the first layers: an oval dark tunnel, loose crumbs on its floor, the layers it cut ragged
  const mx = 66, my = 15;
  for (let y = -4; y <= 4; y++) for (let x = -10; x <= 10; x++) { const e = (x / 10) ** 2 + (y / 4) ** 2; if (e > 1) continue; T(im, mx + x, my + y, DP, e > 0.6 && y < 0 ? 1 : 0); if (e > 0.6 && y > 0 && x > 0) T(im, mx + x, my + y, EA, 3); }
  for (let k = 0; k < 6; k++) glyph(im, mx - 7 + k * 3, my + 2 + (k % 2), 'ab', { a: EA[4], b: EA[3] });
  crust(im, 0);
  return im;
}

// 18. orangery tiles: square terracotta tiles in a thin lime bed (a few a shade warmer or paler, no pattern), the great tiles of the
// suspended floor spanning brick pilae, the flue void of the hypocaust between them, cold and sooted, ash on its floor
function orangeryTiles() {
  const im = mkI(S, EA, 2);
  rows(im, 28, 34, EA, (x, y) => (y < 30 ? 3 : 2)); deep(im, 34, 35);
  rows(im, 24, 28, LS, (x, y) => (y === 24 ? 3.4 : 2.6)); for (let k = 0; k < 16; k++) glyph(im, Math.floor(h3(k, 1, 71) * S), 25 + (k % 2), 'ab', { a: FS[3], b: FS[2] });
  rows(im, 10, 24, DP, (x, y) => (y < 12 ? 0 : 1));
  for (let k = 0; k < 10; k++) { const x = Math.floor(h3(k, 1, 73) * S), w = 4 + Math.floor(h3(k, 2, 73) * 6); for (let i = 0; i < w; i++) { T(im, x + i, 23, HL, 2); if (i > 0 && i < w - 1) T(im, x + i, 22, HL, 1.6); } }
  // the pilae: stacks of square bricks every 32, lime joints, the east face lit
  for (let px = 12; px < S; px += 32) for (let y = 10; y < 24; y++) for (let i = 0; i < 10; i++) { const jn = (y - 10) % 4 === 3; T(im, px + i, y, jn ? LM : FS, jn ? 0.4 : i === 9 ? 3.6 : i === 0 ? 2 : (y - 10) % 4 === 0 ? 3.4 : 3); }
  // the suspended floor's great tiles, joined over the pilae
  rows(im, 6, 10, FS, (x, y) => (y === 6 ? 3.2 : y === 9 ? 2 : 2.8));
  for (let px = 17; px < S; px += 32) for (let y = 6; y < 10; y++) T(im, px, y, LM, 0.4);
  rows(im, 4, 6, LM, (x, y) => (y === 4 ? 1 : 0.6));
  // the tiles: 16 square, 4 thick, a lime joint; the walked faces lit
  for (let tx = 0; tx < S; tx += 16) { const tint = [0, 0.3, -0.25, 0, 0.2, -0.3, 0.1, 0][tx >> 4];
    for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) T(im, tx + i, j, FS, i === 15 ? (j ? 0.6 : 1.6) : j === 0 ? 4.2 : j === 3 ? 2.4 : 3 + tint + (i === 14 ? 0.4 : 0)); }
  crust(im, 0);
  return im;
}

// 19. a lead-edged path of crushed brick: compartments of crushed brick held by rolled lead edgings, one compartment of coal, on
// hoggin and a hardcore
function crushedBrick() {
  const im = mkI(S, EA, 2);
  rows(im, 26, 34, EA, (x, y) => (y < 28 ? 3 : 2)); deep(im, 34, 42);
  rows(im, 18, 26, EA, 1);
  pack(im, 18, 28, { ph: 5, pw: 8, w: [5, 8], h: [3, 5], seed: 81, shape: 'angular', gap: 1, pick: (k) => [[ST, 2.6], [LS, 2.6], [FC, 1.4], [EA, 4]][k % 4] });
  rows(im, 12, 18, LS, (x, y) => (y === 12 ? 2.4 : y & 1 ? 3 : 3.3));
  const cells = [[0, 46, 0], [46, 38, 1], [84, 44, 0]];
  for (const [x0, w, coal] of cells) {
    for (let y = 0; y < 12; y++) for (let i = 0; i < w; i++) T(im, x0 + i, y, coal ? DP : FS, coal ? 0 : 1.6);
    pack(im, 1, 12, { ph: 4, pw: 6, w: [4, 6], h: [3, 4], seed: 87 + x0, shape: 'angular', gap: 1, clip: [x0 + 3, x0 + w],
      pick: (k, x, y) => coal ? [DP, 2 + (h3(x, y, 88) < 0.4 ? 0.6 : 0)] : h3(x, y, 83) < 0.3 ? [FC, 1.6] : [FS, 2.6 + (h3(x, y, 84) < 0.4 ? 0.5 : 0)] });
    for (let i = 0; i < w; i++) { T(im, x0 + i, 0, coal ? ST : FS, coal ? 4 : 4); T(im, x0 + i, 1, coal ? DP : FS, coal ? 3 : 3); }
    // the lead edging: rolled at the top, a dull grey strip down the compartment's side
    for (let j = 0; j < 13; j++) { T(im, x0, j, ST, j === 0 ? 5 : j < 2 ? 4.4 : 3.4); T(im, x0 + 1, j, ST, j === 0 ? 5.4 : j < 2 ? 4.6 : 4); T(im, x0 + 2, j, ST, j === 0 ? 4.6 : j === 1 ? 3.6 : 2.4); }
  }
  crust(im, 0);
  return im;
}

export const ITEMS = [
  { k: 'dr_raked_gravel', title: 'Raked gravel on hoggin, a land drain', kind: 'floor', paint: rakedGravel },
  { k: 'dr_pebble_mosaic', title: 'Pebble mosaic set on edge in a lime bed', kind: 'floor', paint: pebbleMosaic },
  { k: 'dr_carriage_kerb', title: 'Carriage-sweep kerb: dressed granite, bullnosed, on a Telford bed', kind: 'floor', paint: carriageKerb },
  { k: 'dr_terrace_flags', title: 'Honey terrace flags, a gilt-bronze grate over a channel', kind: 'floor', paint: terraceFlags },
  { k: 'dr_marquetry', title: 'Marquetry floor in section: strapwork border, joists, the gilt-beaded ceiling below', kind: 'floor', paint: marquetry },
  { k: 'dr_mown_turf', title: "Striped mown turf over rolled layers, a mole's run", kind: 'floor', paint: mownTurf },
  { k: 'dr_orangery_tiles', title: 'Orangery tiles over a cold hypocaust', kind: 'floor', paint: orangeryTiles },
  { k: 'dr_crushed_brick', title: 'Lead-edged compartments of crushed brick and coal', kind: 'floor', paint: crushedBrick },
];
