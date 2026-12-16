// Dukes' Row surfaces, part C: the eight floors (the walked ground in section). Roster in _surfaces_a.mjs.
//  dr_raked_gravel | dr_pebble_mosaic | dr_carriage_kerb | dr_terrace_flags | dr_marquetry | dr_mown_turf | dr_orangery_tiles | dr_crushed_brick
// Row 0 is the lit walking crust (the engine lays it on the walking line and shows the top 32 rows, so the section's story is told
// there); the rows under 32 only carry the ground on; the last row is the crust again a step down, so the vertical wrap falls in a
// lit band. No gilt on rows 0..1; the bodies stay at or under the hero's own brightness, the top edge alone is lit.
import { P, G, T, glyph, h3, lift, mkI, wrap, beadRow, LS, CR, LM, AU, ST, LF, GR, BK, WD, FS, FC, BN, HL, DP, EA, BZ, PO, IR, MO } from './_surfaces_kit.mjs';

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
  let k = 0; for (let gy = y0 - 2; gy < y1; gy += o.ph) { let x = Math.floor(h3(gy, 1, o.seed) * o.pw);
    while (x < S + o.pw) { const w = o.w[0] + Math.floor(h3(x, gy, o.seed + 1) * (o.w[1] - o.w[0] + 1)), h = o.h[0] + Math.floor(h3(gy, x, o.seed + 2) * (o.h[1] - o.h[0] + 1)), [R, b] = o.pick(k++, x, gy);
      stone(im, x, gy + Math.floor(h3(x, gy, o.seed + 3) * 2), w, h, R, b, { y0, y1, shape: o.shape, seed: x * 13 + gy }); x += w + (o.gap ?? 0) + Math.floor(h3(x, gy, o.seed + 4) * 2); } }
}
const rows = (im, y0, y1, R, t) => { for (let y = y0; y < y1; y++) for (let x = 0; x < S; x++) T(im, x, y, R, typeof t === 'function' ? t(x, y) : t); };

// 12. raked gravel: the raked crust (the rake's ridges catching the moon, the furrows in shade), pea gravel, a hoggin binding course,
// a hardcore of broken brick and stone, loam under; a clay land drain in its gravel pack once a tile
function rakedGravel() {
  const im = mkI(S, EA, 2);
  rows(im, 27, S, EA, (x, y) => (y < 29 ? 3 : 2));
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
  pack(im, 2, 10, { ph: 3, pw: 4, w: [3, 4], h: [2, 3], seed: 23, pick: (k, x, y) => [[CR, 1.4], [LM, 1.3], [LS, 4], [CR, 1.8], [LM, 1.7], [LS, 3.6]][Math.floor(h3(x, y, 29) * 6)] });
  // the raked crust: ridges and furrows every 16 px across the walk, the ridge tops lit, the furrows a step down
  for (let x = 0; x < S; x++) { const u = x % 16, ridge = u < 10; T(im, x, 0, CR, ridge ? (u > 6 ? 3 : 2.6) : 2); T(im, x, 1, CR, ridge ? 2 : 1.4); if (!ridge && u > 11) T(im, x, 2, CR, 0.6); }
  crust(im, 0);
  return im;
}

// 13. pebble mosaic: long pebbles set on edge in a lime bed and ground flush; dark slate runs and pale flint runs, each run leaning
// along its scroll (the lean turns at the run's end, an upright pebble at each turn); the bed, the sand under it, the hardcore
function pebbleMosaic() {
  const im = mkI(S, EA, 2);
  rows(im, 24, S, EA, (x, y) => (y < 26 ? 3 : 2));
  pack(im, 22, 34, { ph: 6, pw: 10, w: [5, 8], h: [4, 6], seed: 31, shape: 'angular', gap: 1, pick: (k) => [[ST, 2.6], [LS, 2.6], [FC, 1.4]][k % 3] });
  rows(im, 15, 22, CR, (x, y) => [1.6, 1.2, 1.6, 1.2, 1, 1.4, 0.6][y - 15]);
  rows(im, 0, 15, LM, (x, y) => (y < 12 ? 1 : y === 14 ? 0.4 : 0.8));
  for (let k = 0; k < 18; k++) glyph(im, Math.floor(h3(k, 1, 33) * S), 12 + Math.floor(h3(k, 2, 33) * 2), 'ab', { a: LM[0], b: LM[2] });
  // the runs: [length, dark?, lean]; 128 px a tile
  const runs = [[22, 1, 0.3], [18, 0, -0.3], [20, 1, -0.3], [26, 0, 0.3], [20, 1, 0.3], [22, 0, -0.3]]; let x = 0;
  for (const [L, dark, lean] of runs) { let px = x + 1; const end = x + L;
    while (px < end - 2) { const w = 3 + (h3(px, 1, 37) < 0.3 ? 1 : 0), h = 9 + Math.floor(h3(px, 2, 37) * 3), last = px + w + 1 >= end - 3, ln = last || px === x + 1 ? 0 : lean;
      const R = dark ? ST : BN, b = dark ? 2.6 + (h3(px, 3, 37) < 0.4 ? 0.6 : 0) : 1 + (h3(px, 3, 37) < 0.4 ? 0.5 : 0);
      stone(im, px + 1, 0, w, h, R, b, { y0: 0, y1: 13, lean: -ln, seed: px });
      for (let i = 0; i < w; i++) T(im, px + 1 + i, 0, R, dark ? 3.6 : 1.8);                 // the crown, ground flush and lit
      px += w + 1; }
    for (let y = 0; y < 13; y++) T(im, end - 1, y, LM, y ? 0.4 : 1.6);                         // a deeper lime joint between runs
    x = end; }
  for (let x = 0; x < S; x++) if (G(im, x, 0) === LM[1]) T(im, x, 0, LM, 2);                      // the lime between the crowns, lit
  crust(im, 0);
  return im;
}

// 14. a carriage sweep's kerb, the face of it along the walk: long dressed granite kerbs with a bullnosed arris (lit along its roll),
// a drafted margin and a picked face, fine joints; the lime haunch it is set in; the Telford bed of stones pitched on edge
function carriageKerb() {
  const im = mkI(S, EA, 2);
  rows(im, 28, S, EA, (x, y) => (y < 30 ? 3 : 2));
  rows(im, 20, 28, EA, 1);
  pack(im, 20, 30, { ph: 11, pw: 7, w: [5, 7], h: [9, 11], seed: 41, shape: 'angular', gap: 1, pick: (k, x) => [[ST, 2.8], [LS, 2.7], [ST, 2.2], [EA, 4]][(k + (x >> 3)) % 4] });
  // the lime-concrete haunch with its gravel aggregate
  rows(im, 16, 20, LM, (x, y) => (y === 16 ? 0.4 : 0.9));
  for (let k = 0; k < 24; k++) glyph(im, Math.floor(h3(k, 1, 43) * S), 17 + Math.floor(h3(k, 2, 43) * 2), 'ab|cc', { a: CR[2], b: CR[1], c: LM[0] });
  // the kerbs: 72 and 56 long
  let x = 0; for (const w of [72, 56]) {
    for (let i = 0; i < w; i++) for (let j = 0; j < 16; j++) { let t;
      if (j === 0) t = 5; else if (j === 1) t = 5.6; else if (j === 2) t = 5; else if (j === 3) t = 4.4; else if (j === 15) t = 2.2; else if (j === 14) t = 3.4;
      else { const marg = i < 3 || i > w - 4 || j < 6 || j > 12; t = marg ? 4.2 : 3.9; if (!marg && (j % 3 === 1) && ((i + (j % 2) * 2) % 4 === 0)) t = 3.2; }
      if (i === 0 && j > 0) t = j < 4 ? 3.6 : 2.4; if (i === w - 1 && j > 0) t = Math.min(t, 4.6) + 0.4;
      T(im, x + i, j, ST, t); }
    for (let j = 0; j < 16; j++) T(im, x + w - 1, j, ST, j < 2 ? 3 : 1.4);                                     // the joint
    x += w; }
  // a wheel-bitten arris: two chips out of the roll, shaded inside
  for (const cx of [31, 101]) glyph(im, cx, 2, 'abba|.cc.', { a: ST[4], b: ST[3], c: ST[3] });
  crust(im, 0);
  return im;
}

// 15. terrace flags: thick honey flags on a mortar bed, the arris lit, bedding lines in their faces; once a tile a gilt-bronze grate
// (its walked edge bronze, the gilt only on the frame's face below it) over a stone channel with a thread of water in it
function terraceFlags() {
  const im = mkI(S, EA, 2);
  rows(im, 26, S, EA, (x, y) => (y < 28 ? 3 : 2));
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
  // the channel stone under the grate: a block with a U cut in it, dark, a thread of water and silt at its foot
  const gx = 84, gw = 26;
  for (let j = 3; j < 24; j++) for (let i = 0; i < gw; i++) { const inU = i > 4 && i < gw - 5 && j < 18 + (i > 6 && i < gw - 7 ? 1 : 0); T(im, gx + i, j, inU ? DP : LS, inU ? (j < 6 ? 0 : 1) : j === 23 ? 2 : i === gw - 1 ? 4 : i === 0 ? 2.6 : 3.4); }
  for (let i = 6; i < gw - 6; i++) { T(im, gx + i, 16, PO, i > gw - 10 ? 2 : 1); T(im, gx + i, 17, EA, 2); }
  for (let j = 6; j < 16; j++) { T(im, gx + 5, j, LS, 2); T(im, gx + gw - 6, j, LS, 4); }
  // the grate frame: the walked edge bronze, the face gilt (a bead), a dark rebate under; set in a rebate cut in the flags
  for (let i = 0; i < gw; i++) { T(im, gx + i, 0, BZ, 3); T(im, gx + i, 1, BZ, 2); T(im, gx + i, 2, IR, 1); }
  beadRow(im, gx + 2, gx + gw - 2, 1, { pitch: 4, b: 1.8 }); for (let i = 0; i < gw; i++) T(im, gx + i, 3, DP, 0);
  for (const sx of [gx - 1, gx + gw]) for (let j = 0; j < 4; j++) T(im, sx, j, LS, j ? 2 : 4);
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
  for (let x = 0; x < S; x++) for (let y = 13; y < 19; y++) T(im, x, y, LM, y === 13 ? 0.4 : 0.6 + ((x * 7 + y * 3) % 11 < 2 ? -0.4 : 0));
  for (let x = 0; x < S; x++) { T(im, x, 19, WD, 2.4); T(im, x, 20, WD, 1.6); }
  for (let jx = 9; jx < S; jx += 32) { for (let i = 0; i < 12; i++) for (let j = 0; j < 11; j++) { const r = Math.hypot(i - 5.5, j - 12), ring = Math.floor(r / 2.2) % 2; let t = 3 + (ring ? -0.5 : 0); if (j === 0) t = 3.8; if (i === 11) t += 0.5; if (i === 0) t -= 0.8; if (j === 10) t = 1.6; T(im, jx + i, 13 + j, WD, t); }
    for (const fx of [jx - 2, jx + 12]) { T(im, fx, 18, WD, 3); T(im, fx + 1, 18, WD, 3); T(im, fx, 19, WD, 2); T(im, fx + 1, 19, WD, 2); } }
  // the oak boards: tongued joints, a run of grain
  rows(im, 9, 13, WD, (x, y) => (y === 9 ? 3.4 : y === 12 ? 2 : 2.8 + ((x >> 3) % 5 === 1 && y === 10 ? -0.4 : 0)));
  for (const bx of [22, 63, 101]) for (let j = 9; j < 13; j++) T(im, bx, j, WD, j === 10 ? 3.4 : 1.2);
  // the strapwork border: two pale straps interlacing over walnut, over-and-under at each crossing; ebony stringing at its edges
  rows(im, 2, 9, BK, 1.4); for (let x = 0; x < S; x++) { T(im, x, 2, HL, 1); T(im, x, 8, HL, 1); }
  for (let x = 0; x < S; x++) for (const ph of [0, 1]) { const s = Math.sin(((x + ph * 16) / 32) * Math.PI * 2), y = Math.round(5 + s * 1.6), slope = Math.cos(((x + ph * 16) / 32) * Math.PI * 2);
    const k = Math.floor((x + 8) / 16), over = (k + ph) % 2 === 0, near = Math.abs(((x + 8) % 16) - 8) < 2;
    if (near && !over) continue; T(im, x, y - 1, CR, slope > 0.3 ? 2.6 : 2.2); T(im, x, y, CR, 1.8); if (near && over) { T(im, x, y - 2, BK, 0.4); } }
  // the polished face: one sheen row, then the face of the polish
  for (let x = 0; x < S; x++) { T(im, x, 0, WD, 5); T(im, x, 1, WD, 3.6); }
  crust(im, 0);
  return im;
}

// 17. mown turf: the close-mown sward striped by the roller (lit and shaded bands), the blades, the root thatch, the topsoil with roots
// going down, then loam and sand in ruled, rolled layers; a field drain (a clay pipe in its gravel trench) once a tile
function mownTurf() {
  const im = mkI(S, EA, 2);
  const lay = [[EA, 3], [EA, 3], [EA, 2.4], [CR, 1], [CR, 1.4], [EA, 3.4], [EA, 3], [EA, 3], [LS, 3], [LS, 2.6], [EA, 2.4], [EA, 2.4], [EA, 3], [CR, 0.6], [CR, 1], [EA, 2.6], [EA, 2.6], [EA, 2], [EA, 2]];
  for (let y = 13; y < S; y++) { const [R, t] = lay[Math.min(lay.length - 1, y - 13)]; for (let x = 0; x < S; x++) T(im, x, y, R, y >= 13 + lay.length ? 2 : t); }
  // the topsoil, roots threading down through it
  rows(im, 6, 13, EA, (x, y) => (y < 9 ? 4 : 3.6));
  for (let k = 0; k < 22; k++) { let x = Math.floor(h3(k, 1, 61) * S); const L = 4 + Math.floor(h3(k, 2, 61) * 9); for (let j = 0; j < L; j++) { T(im, x, 5 + j, BK, j < 2 ? 2.6 : 2); if (h3(k, j, 62) < 0.25) x += h3(k, j, 63) < 0.5 ? 1 : -1; } }
  // the thatch: matted runners and dead blades
  rows(im, 4, 6, BK, 1.4); for (let k = 0; k < 30; k++) { const x = Math.floor(h3(k, 1, 65) * S), y = 4 + (k & 1), L = 3 + Math.floor(h3(k, 2, 65) * 4); for (let i = 0; i < L; i++) T(im, x + i, y, BK, 2.6); }
  // the sward: blades in tufts, the tips lit, the shade between; the roller's stripes 32 wide
  for (let x = 0; x < S; x++) { const lit = Math.floor(x / 32) % 2 === 0, tuft = h3(x >> 1, 1, 67), h = 2 + Math.floor(tuft * 2);
    for (let j = 0; j < 4; j++) T(im, x, j, j < 4 - h ? GR : (j === 3 ? LF : GR), j === 0 ? (lit ? 4.6 : 3.8) : j < 4 - h ? (lit ? 3.8 : 3) : j === 3 ? 1.6 : lit ? 3 : 2.4); }
  // the field drain: a trench of gravel cut down through the layers to a clay pipe
  const dx = 70; for (let y = 6; y < 30; y++) for (let i = 0; i < 12; i++) T(im, dx + i, y, EA, 1.4);
  for (let gy = 7; gy < 30; gy += 3) for (let gx = dx; gx < dx + 12; gx += 4) stone(im, gx + (gy % 2), gy, 3, 2, ...[[CR, 1.6], [LM, 1.3], [LS, 3.4]][(gx + gy) % 3], { y0: 6, y1: 30 });
  for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x, y); if (d > 5.4) continue; T(im, dx + 6 + x, 24 + y, d > 3.2 ? FS : DP, d > 3.2 ? 3 + (x - y > 3 ? 1 : x - y < -3 ? -1 : 0) : 0); }
  crust(im, 0);
  return im;
}

// 18. orangery tiles: square terracotta tiles in a thin lime bed (a few a shade warmer or paler, no pattern), the great tiles of the
// suspended floor spanning brick pilae, the flue void of the hypocaust between them, cold and sooted, ash on its floor
function orangeryTiles() {
  const im = mkI(S, EA, 2);
  rows(im, 28, S, EA, (x, y) => (y < 30 ? 3 : 2));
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
  rows(im, 26, S, EA, (x, y) => (y < 28 ? 3 : 2));
  rows(im, 18, 26, EA, 1);
  pack(im, 18, 28, { ph: 5, pw: 8, w: [5, 8], h: [3, 5], seed: 81, shape: 'angular', gap: 1, pick: (k) => [[ST, 2.6], [LS, 2.6], [FC, 1.4], [EA, 4]][k % 4] });
  rows(im, 12, 18, LS, (x, y) => (y === 12 ? 2.4 : y & 1 ? 3 : 3.3));
  const cells = [[0, 46, 0], [46, 38, 1], [84, 44, 0]];
  for (const [x0, w, coal] of cells) {
    for (let y = 0; y < 12; y++) for (let i = 0; i < w; i++) T(im, x0 + i, y, coal ? HL : FS, coal ? 0.6 : 1.4);
    for (let gy = -1; gy < 12; gy += 3) for (let gx = x0 + (gy % 2); gx < x0 + w - 2; gx += 3 + ((gx + gy) % 2)) {
      const R = coal ? HL : (h3(gx, gy, 83) < 0.3 ? FC : FS), b = coal ? 1.6 : R === FC ? 1.6 : 2.6 + (h3(gx, gy, 84) < 0.4 ? 0.6 : 0);
      stone(im, gx, gy, 3 + (h3(gx, gy, 85) < 0.4 ? 1 : 0), 3, R, b, { y0: 1, y1: 12, shape: 'angular', seed: gx * 3 + gy }); }
    if (coal) for (let k = 0; k < 7; k++) glyph(im, x0 + 3 + Math.floor(h3(k, 1, 86) * (w - 8)), 2 + Math.floor(h3(k, 2, 86) * 8), 'ab', { a: HL[4], b: HL[3] });
    for (let i = 0; i < w; i++) { T(im, x0 + i, 0, coal ? HL : FS, coal ? 3.4 : 4); }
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
  { k: 'dr_mown_turf', title: 'Striped mown turf over rolled layers, a field drain', kind: 'floor', paint: mownTurf },
  { k: 'dr_orangery_tiles', title: 'Orangery tiles over a cold hypocaust', kind: 'floor', paint: orangeryTiles },
  { k: 'dr_crushed_brick', title: 'Lead-edged compartments of crushed brick and coal', kind: 'floor', paint: crushedBrick },
];
