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

// 12. raked gravel by a box edging: the raked crust (the rake's ridges catching the moon, the furrows in shade) seen over the clipped
// box that edges the walk on the near side (a lit crest, a sheared face, a dark foot), the box's roots in loam, a hardcore of broken
// brick and stone, earth under
function rakedGravel() {
  const im = mkI(S, EA, 2);
  rows(im, 27, 34, EA, (x, y) => (y < 29 ? 3 : 2)); deep(im, 34, 7);
  rows(im, 18, 27, EA, 1);
  pack(im, 18, 30, { ph: 5, pw: 9, w: [3, 7], h: [3, 5], seed: 13, shape: 'angular', gap: 2, pick: (k, x) => [[FS, 3], [FC, 1.6], [LS, 2.8], [FS, 2.4], [EA, 4]][(k * 3 + (x >> 4)) % 5] });
  // the loam the box roots in: dark, a few roots running down and across, a pale grit or two
  rows(im, 10, 18, EA, (x, y) => (y < 12 ? 4 : 3.6));
  for (let k = 0; k < 16; k++) { const x = Math.floor(h3(k, 1, 15) * S), L = 3 + Math.floor(h3(k, 2, 15) * 5); for (let j = 0; j < L; j++) T(im, x + (j > 2 && k & 1 ? 1 : 0), 10 + j, BK, 3); }
  for (let k = 0; k < 8; k++) glyph(im, Math.floor(h3(k, 1, 16) * S), 13 + Math.floor(h3(k, 2, 16) * 4), 'ab', { a: CR[1], b: CR[0] });
  // the box edging's clipped face: a lit crest where the shears ran level, the face in tight 2 px leaf, a shear line, a dark foot
  for (let x = 0; x < S; x++) for (let y = 2; y < 10; y++) { const j = y - 2, r = h3((x + (y & 1)) >> 1, y, 17);
    let t = j === 0 ? 4 : j === 1 ? 3.4 : j === 7 ? 1 : j === 6 ? 2 : 3 - (r < 0.3 ? 1 : 0); if (j === 4 && r < 0.6) t = 2; T(im, x, y, j === 7 ? LF : GR, j === 7 ? 1 : t); }
  // the raked crust over it: ridges and furrows every 16 px, the ridge tops lit, the furrows a step down
  for (let x = 0; x < S; x++) { const u = x % 16, ridge = u < 10; T(im, x, 0, ridge ? LS : CR, ridge ? (u > 6 ? 5 : 4.6) : 1); T(im, x, 1, ridge ? LS : CR, ridge ? 3.6 : 0.6); }
  crust(im, 0);
  return im;
}

// 13. pebble mosaic: pebbles set on end in dark lime mortar and ground flush; their rounded ends (3..5 px) lit on top only; a pale
// scroll of flints weaving through a ground of dark slate ends, curling every 64 px; the lime bed, the sand, a bed of cobbles
function pebbleMosaic() {
  const im = mkI(S, EA, 2);
  rows(im, 25, 34, EA, (x, y) => (y < 27 ? 3 : 2)); deep(im, 34, 14);
  rows(im, 22, 25, EA, 1);
  pack(im, 21, 30, { ph: 5, pw: 9, w: [4, 7], h: [3, 4], seed: 31, gap: 2, pick: (k) => [[LS, 3], [FC, 1.6], [EA, 4]][k % 3] });
  rows(im, 15, 22, CR, (x, y) => [1, 1, 0.6, 1, 0.6, 0.4, 0.4][y - 15]);
  for (let k = 0; k < 12; k++) glyph(im, Math.floor(h3(k, 1, 35) * S), 16 + Math.floor(h3(k, 2, 35) * 4), 'ab', { a: CR[1], b: CR[0] });
  // the mortar the ends are set in
  rows(im, 0, 15, LM, (x, y) => (y === 14 ? 0 : 0.4)); rows(im, 0, 14, LS, 2);
  // the scroll: a curve through the three courses of ends, curling round at each 64 px
  const scrollY = (x) => { const u = ((x % 64) + 64) % 64; return 6.5 + 4.5 * Math.sin((u / 64) * Math.PI * 2) + (u > 40 && u < 56 ? -2 * Math.sin(((u - 40) / 16) * Math.PI) : 0); };
  // the ends: three courses, rows 0..4, 5..9, 10..13; each a rounded end 3..5 wide, lit on its top only
  const end = (x, y, w, h, pale) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1; if (u * u + v * v > 1.2 && !(j === 0 && y === 0)) continue;
      const R = pale ? BN : ST, t = pale ? (j === 0 ? 1 : 0) : (j === 0 ? 3 : j === h - 1 ? 1 : 2); T(im, x + i, y + j, R, t); } };
  for (const [y0, h, sd] of [[0, 5, 1], [5, 5, 2], [10, 4, 3]]) { let x = Math.floor(h3(sd, 1, 36) * 4);
    while (x < S) { const w = 3 + Math.floor(h3(x, sd, 37) * 3), ww = Math.min(w, S - x); if (ww < 3) break;
      end(x, y0, ww, h, Math.abs(scrollY(x + ww / 2) - (y0 + h / 2)) < 3.4); x += ww + 1; } }
  // the crown row is ground flush: the mortar between the ends lit with it, so the walk is one line
  for (let x = 0; x < S; x++) if (G(im, x, 0) === LS[2]) T(im, x, 0, LM, 1);
  crust(im, 0);
  return im;
}

// 14. a carriage sweep's kerb along the walk: long dressed kerbs of honey lampstone, the top moulded as a bullnose (its roll lit, a
// quirk under it), seen behind the band of rolled gravel that is the sweep's edge; the kerb's straight foot on its lime haunch; a
// bed of rounded stones under, lying on their beds
function carriageKerb() {
  const im = mkI(S, EA, 2);
  rows(im, 28, 34, EA, (x, y) => (y < 30 ? 3 : 2)); deep(im, 34, 21);
  rows(im, 21, 28, EA, 1);
  pack(im, 21, 30, { ph: 5, pw: 10, w: [5, 8], h: [3, 4], seed: 41, gap: 2, pick: (k, x) => [[LS, 3], [FC, 1.6], [LS, 2.6], [EA, 4]][(k + (x >> 3)) % 4] });
  // the lime-concrete haunch, its gravel aggregate
  rows(im, 16, 21, LM, (x, y) => (y === 16 ? 0 : 0.4)); rows(im, 17, 21, LS, 2);
  for (let k = 0; k < 18; k++) glyph(im, Math.floor(h3(k, 1, 43) * S), 17 + Math.floor(h3(k, 2, 43) * 3), 'ab', { a: LS[3], b: LS[2] });
  // the kerbs (72 and 56 long): the bullnose (rows 0..4: the roll's crown lit, falling to a dark quirk), a fillet, the dressed face
  // down to a straight foot at row 15; a joint between kerbs; a chip off the roll where a wheel bit
  let x = 0; for (const w of [72, 56]) {
    for (let i = 0; i < w; i++) for (let j = 0; j < 16; j++) T(im, x + i, j, LS, [4, 5, 4, 3, 1, 4, 3, 3, 3, 3, 3, 3, 3, 3, 2, 1][j] - (i === 0 && j > 0 && j < 14 ? 1 : 0));
    for (let j = 0; j < 16; j++) T(im, x + w - 1, j, DP, 1);
    x += w; }
  glyph(im, 31, 0, 'abba|.cc.', { a: LS[3], b: LS[2], c: LS[3] }); glyph(im, 101, 1, 'abb|.c.', { a: LS[3], b: LS[2], c: LS[3] });
  // the band of rolled gravel in front of the kerb's face (rows 6..13): small rounded stones rolled into a binding of sand,
  // the band's rolled top lit
  rows(im, 6, 14, CR, 0); for (let x2 = 0; x2 < S; x2++) T(im, x2, 6, CR, 1);
  for (let gy = 7; gy < 14; gy += 2) for (let gx = (gy * 3) % 5; gx < S; gx += 4 + Math.floor(h3(gx, gy, 44) * 2)) {
    const [R, t] = [[LS, 4], [FC, 2], [LS, 3], [CR, 1], [FC, 1]][Math.floor(h3(gx, gy, 45) * 5)];
    T(im, gx, gy, R, t); T(im, gx + 1, gy, R, t); T(im, gx, gy + 1, R, t - 1); T(im, gx + 1, gy + 1, R, t - 1); }
  for (let x2 = 0; x2 < S; x2++) T(im, x2, 14, LS, 2);                                                 // the band's foot against the kerb
  crust(im, 0);
  return roll(im, 30, 0);
}

// 15. terrace flags: thick honey flags on a mortar bed, the arris lit, bedding lines in their faces; once a tile a gilt-bronze grate
// let in flush with the flags (its walked edge level with theirs, a gilt fillet under it, the bars end-on), a stone channel under it
// with a thread of water
function terraceFlags() {
  const im = mkI(S, EA, 2);
  rows(im, 26, 34, EA, (x, y) => (y < 28 ? 3 : 2)); deep(im, 34, 28);
  rows(im, 18, 26, EA, 1);
  pack(im, 18, 28, { ph: 4, pw: 12, w: [8, 12], h: [3, 4], seed: 51, gap: 1, pick: (k) => [[LS, 2.6], [FC, 1.4], [LS, 3], [EA, 4]][k % 4] });
  rows(im, 13, 18, CR, (x, y) => [1.4, 1.1, 1.4, 1.1, 0.6][y - 13]);
  rows(im, 10, 13, LM, (x, y) => (y === 10 ? 0.3 : 0.9));
  let x = 0; const ws = [44, 34, 50];
  ws.forEach((w, k) => { const tint = [0, -0.3, 0.25][k];
    for (let i = 0; i < w; i++) for (let j = 0; j < 10; j++) { let t = j === 0 ? 5 : j === 1 ? 4.4 : j === 9 ? 2 : j === 8 ? 3 : 3.6 + tint; if (i === w - 1 && j > 0 && j < 9) t += 0.5; if (i === 0 && j > 0) t = Math.min(t, 3); T(im, x + i, j, LS, t); }
    const by = 4 + k % 3; for (let i = 3; i < w - 6; i++) if (h3(i >> 3, k, 53) > 0.2) T(im, x + i, by + ((i >> 4) & 1 ? 1 : 0), LS, 3 + tint);       // a bedding line
    for (let j = 1; j < 10; j++) T(im, x + w - 1, j, LM, 0.3);                                                                                   // the pointing
    x += w; });
  // the grate, let into the flag at 88..105: its walked edge level with the flags (bronze, lit), a dull gilt fillet under it, the
  // bars end-on with narrow slots between, the frame's foot; under it the stone channel, its walls dressed, a thread of water
  const gx = 88, gw = 18;
  for (let i = 0; i < gw; i++) { const slot = i > 1 && i < gw - 2 && i % 3 === 1;
    T(im, gx + i, 0, BZ, 4); T(im, gx + i, 1, BZ, 3); T(im, gx + i, 2, AU, i > gw - 6 ? 2 : 1);
    for (let j = 3; j < 9; j++) T(im, gx + i, j, slot ? EA : BZ, slot ? 1 : i === 0 || i === gw - 1 ? 2 : i % 3 === 2 ? 4 : 3);
    T(im, gx + i, 9, BZ, 1); }
  for (let i = -2; i < gw + 2; i++) for (let j = 10; j < 18; j++) { const wall = i < 1 || i >= gw - 1; T(im, gx + i, j, wall ? LS : EA, wall ? (i >= gw - 1 ? 3 : 2) : j === 10 ? 2 : 3); }
  for (let i = 1; i < gw - 1; i++) { T(im, gx + i, 15, PO, i > gw - 6 ? 2 : 1); T(im, gx + i, 17, LS, 2); }
  crust(im, 0);
  return im;
}

// 16. a marquetry floor in section: the polished face; on the board's edge an inlaid strapwork (a chain of oblong straps 4 px deep
// in pale satinwood, each laid over the next and under the one after, their fields in a mid wood) between ebony strings; the oak
// boards under it; the joists end-on every 32, deep and narrow, carrying the boards, with lime-ash pugging between; under them the
// lath-and-plaster ceiling of the room below with a gilt bead on its cornice; that room dark under it
function marquetry() {
  const im = mkI(S, HL, 0);
  // the ceiling below: laths, plaster keys, the plaster, a gilt bead at the cornice
  for (let x = 0; x < S; x++) { T(im, x, 25, x % 4 === 3 ? LM : WD, x % 4 === 3 ? 1 : 2); T(im, x, 26, x % 4 === 3 ? LM : WD, 1.4); }
  rows(im, 27, 30, LM, (x, y) => [1.4, 1.2, 0.8][y - 27]);
  beadRow(im, 0, S, 30, { pitch: 4, b: 1.6 }); rows(im, 32, 34, HL, (x, y) => (y === 32 ? 2 : 1));
  // between the joists: a dark board closing the gap under the floor boards, the pugging laid on boards under it
  rows(im, 12, 25, DP, 1); rows(im, 12, 17, WD, (x, y) => (y === 12 ? 2 : y === 16 ? 0.6 : 1)); for (let x = 5; x < S; x += 32) for (let y = 13; y < 16; y++) T(im, x, y, WD, 0);
  for (let x = 0; x < S; x++) for (let y = 17; y < 22; y++) T(im, x, y, LM, y === 17 ? 0.6 : 0.2);
  for (let k = 0; k < 12; k++) glyph(im, Math.floor(h3(k, 1, 91) * S), 18 + Math.floor(h3(k, 2, 91) * 2), 'ab', { a: LM[1], b: LM[0] });
  for (let x = 0; x < S; x++) { T(im, x, 22, WD, 2.4); T(im, x, 23, WD, 1.4); }
  // the joists: 6 wide, from under the boards down to the laths; the end grain lit on top and east, the rings in it
  for (let jx = 13; jx < S; jx += 32) for (let i = 0; i < 6; i++) for (let j = 12; j < 25; j++) { let t = i === 5 ? 4 : i === 0 ? 2 : 3; if (j === 12) t = 4; if (j === 24) t = 1.6; if (i > 0 && i < 5 && j > 13 && j < 23 && (j + (i >> 1)) % 4 === 0) t -= 1; T(im, jx + i, j, WD, t); }
  // the oak boards: tongued joints, a run of grain
  rows(im, 8, 12, WD, (x, y) => (y === 8 ? 3.4 : y === 11 ? 2 : 2.8 + ((x >> 3) % 5 === 1 ? -0.4 : 0)));
  for (const bx of [22, 63, 101]) for (let j = 8; j < 12; j++) T(im, bx, j, WD, j === 9 ? 3.4 : 1.2);
  // the strapwork (rows 3..6) between ebony strings (rows 2 and 7): two satinwood straps zigzagging across each other every 8 px,
  // laid over and under by turns (the strap that dives under dulled where it crosses); the lozenges between them filled in a mid wood,
  // the triangles outside in walnut
  rows(im, 2, 8, WD, 1); for (let x = 0; x < S; x++) { T(im, x, 2, BK, 0); T(im, x, 7, BK, 0); }
  for (let x = 0; x < S; x++) { const ya = [0, 1, 2, 3, 3, 2, 1, 0][x % 8], yb = 3 - ya, cross = [1, 2, 5, 6].includes(x % 8), aOver = (x % 16) < 8;
    for (let j = 0; j < 4; j++) { let R = WD, t = j > Math.min(ya, yb) && j < Math.max(ya, yb) ? 3 : 1;
      if (j === ya) { R = CR; t = cross && !aOver ? 0 : 1; } else if (j === yb) { R = CR; t = cross && aOver ? 0 : 1; }
      T(im, x, 3 + j, R, t); } }
  // the polished face: one sheen row, then the face of the polish
  for (let x = 0; x < S; x++) { T(im, x, 0, WD, 5); T(im, x, 1, WD, 3.6); }
  crust(im, 0);
  return im;
}

// 17. mown turf: the close-mown sward as blade clusters six rows deep (each cluster a tuft of blades, the tips lit, the shade
// between the tufts), the roller's stripes 32 wide; the root thatch, the topsoil with fine roots, then loam and sand in ruled,
// rolled layers
function mownTurf() {
  const im = mkI(S, EA, 2);
  const lay = [[EA, 3], [EA, 3], [EA, 2.4], [CR, 0.8], [CR, 1.2], [EA, 3.4], [EA, 3], [EA, 3], [LS, 3], [LS, 2.6], [EA, 2.4], [EA, 2.4], [EA, 3], [CR, 0.6], [CR, 1], [EA, 2.6], [EA, 2.6]];
  deep(im, 32, 61); for (let y = 15; y < 32; y++) { const [R, t] = lay[y - 15]; for (let x = 0; x < S; x++) T(im, x, y, R, t); }
  // the topsoil: dark, fine roots going down, a few pale grits
  rows(im, 8, 15, EA, (x, y) => (y < 10 ? 4 : 3.6));
  for (let k = 0; k < 22; k++) { const x = Math.floor(h3(k, 1, 63) * S), L = 2 + Math.floor(h3(k, 2, 63) * 5); for (let j = 0; j < L; j++) T(im, x + (j > 2 && k & 1 ? 1 : 0), 8 + j, BK, 3); }
  for (let k = 0; k < 10; k++) glyph(im, Math.floor(h3(k, 1, 61) * S), 10 + Math.floor(h3(k, 2, 61) * 4), 'ab', { a: CR[1], b: CR[0] });
  // the thatch: matted runners and dead blades
  rows(im, 6, 8, BK, (x, y) => (y === 6 ? 2 : 1.4)); for (let k = 0; k < 24; k++) { const x = Math.floor(h3(k, 1, 65) * S), L = 3 + Math.floor(h3(k, 2, 65) * 4); for (let i = 0; i < L; i++) T(im, x + i, 6 + (k & 1), BK, 3); }
  // the sward: tufts 3..6 wide; in each the middle blades stand tallest; the tips lit (more in the lit stripe), the blade bodies, the
  // shade at the foot and between the tufts; row 0 is all blade tips so the walk is one line
  rows(im, 0, 6, LF, (x, y) => (y < 3 ? 3 : 2));
  let x = 0, k = 0; while (x < S) { const w = Math.min(3 + Math.floor(h3(k, 1, 67) * 4), S - x), lit = Math.floor(x / 32) % 2 === 0;
    for (let i = 0; i < w; i++) { const mid = 1 - Math.abs(i - (w - 1) / 2) / ((w + 1) / 2), top = mid > 0.5 ? 0 : 1 + (h3(k, i, 68) < 0.4 ? 1 : 0);
      for (let j = top; j < 6; j++) { const t = j === top ? (lit ? 4 : 3.4) : j === top + 1 ? (lit ? 3.4 : 3) : j < 4 ? 3 : j < 5 ? 2 : 1; T(im, x + i, j, j < 5 ? GR : LF, j < 5 ? t : 3); } }
    x += w; k++; }
  for (let x2 = 0; x2 < S; x2++) if (G(im, x2, 0) === LF[3]) T(im, x2, 0, GR, Math.floor(x2 / 32) % 2 === 0 ? 3 : 2.6);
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
    for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) T(im, tx + i, j, FS, i === 15 ? (j ? 0.6 : 1.6) : j === 0 ? 5 : j === 3 ? 3 : 4 + tint + (i === 14 ? 0.4 : 0)); }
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
    for (let y = 0; y < 12; y++) for (let i = 0; i < w; i++) T(im, x0 + i, y, coal ? DP : FS, coal ? 0 : 2.6);
    pack(im, 1, 12, { ph: 4, pw: 6, w: [4, 6], h: [3, 4], seed: 87 + x0, shape: 'angular', gap: 1, clip: [x0 + 3, x0 + w],
      pick: (k, x, y) => coal ? [DP, 2 + (h3(x, y, 88) < 0.4 ? 0.6 : 0)] : h3(x, y, 83) < 0.3 ? [FC, 2] : [FS, 3.4 + (h3(x, y, 84) < 0.4 ? 0.5 : 0)] });
    for (let i = 0; i < w; i++) { T(im, x0 + i, 0, coal ? ST : FS, coal ? 4 : 5); T(im, x0 + i, 1, coal ? DP : FS, coal ? 3 : 4); }
    // the lead edging: rolled at the top, a dull grey strip down the compartment's side
    for (let j = 0; j < 13; j++) { T(im, x0, j, ST, j === 0 ? 5 : j < 2 ? 4.4 : 3.4); T(im, x0 + 1, j, ST, j === 0 ? 5.4 : j < 2 ? 4.6 : 4); T(im, x0 + 2, j, ST, j === 0 ? 4.6 : j === 1 ? 3.6 : 2.4); }
  }
  crust(im, 0);
  return im;
}

export const ITEMS = [
  { k: 'dr_raked_gravel', title: 'Raked gravel by a clipped box edging', kind: 'floor', paint: rakedGravel },
  { k: 'dr_pebble_mosaic', title: 'Pebble mosaic set on edge in a lime bed', kind: 'floor', paint: pebbleMosaic },
  { k: 'dr_carriage_kerb', title: 'Carriage-sweep kerb: honey lampstone bullnose behind rolled gravel', kind: 'floor', paint: carriageKerb },
  { k: 'dr_terrace_flags', title: 'Honey terrace flags, a gilt-bronze grate over a channel', kind: 'floor', paint: terraceFlags },
  { k: 'dr_marquetry', title: 'Marquetry floor in section: strapwork border, joists, the gilt-beaded ceiling below', kind: 'floor', paint: marquetry },
  { k: 'dr_mown_turf', title: 'Striped mown turf over rolled layers', kind: 'floor', paint: mownTurf },
  { k: 'dr_orangery_tiles', title: 'Orangery tiles over a cold hypocaust', kind: 'floor', paint: orangeryTiles },
  { k: 'dr_crushed_brick', title: 'Lead-edged compartments of crushed brick and coal', kind: 'floor', paint: crushedBrick },
];
