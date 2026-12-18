// Thorn Conservatory surfaces, part C (SURF builder): floors 12..19. Roster: _surfaces_a.mjs. Kit: _surfaces_kit.mjs.
// A floor is the ground in section: row 0 is the lit walking crust (quiet: no glints, no coin-like dots), the game shows the top 32 rows,
// so the design lives there; the last row repeats a lit crust so the vertical wrap falls inside a lit line.
import { P, G, T, h3, glyph, rect, line, lift, mkI, wrap, idx, roll, field, stem, cane, frond, pane, crack, pipeH, brick, blot, shade,
  LF, GR, VG, FL, BN, FB, IR, RU, FS, BK, RT, WD, EA, MO, IC, SK, DP, RB, GM, ST, DT, MI, grow, tileCourse, despeckle, WP } from './_surfaces_kit.mjs';
const WA = (await import('./_surfaces_kit.mjs')).E.water;

// the lit crust: n rows from the top in (R, tones), then a dark nosing row; and the same rows again at the foot (the wrap)
function crust(im, R, tones, o = {}) { const S = im.w; tones.forEach((t, j) => { for (let x = 0; x < S; x++) T(im, x, j, R, t + (o.mark ? o.mark(x, j) || 0 : 0)); }); if (o.foot !== false) for (let x = 0; x < S; x++) T(im, x, S - 1, R, tones[0] - 0.6); }
// the foot row takes the crust's own pixels, so the vertical wrap joins two lit rows (the game never shows a floor's foot)
const foot = (im) => { const S = im.w; for (let x = 0; x < S; x++) im.d[(S - 1) * S + x] = im.d[x]; return im; };
// a quarry tile (terracotta) face w x h at (x, y): its firing tone v, a lit top and east arris, dark west and foot
function quarry(im, x, y, w, h, v, o = {}) { const b = 3.3 + (v < 0.25 ? -0.5 : v > 0.8 ? 0.6 : v > 0.55 ? 0.3 : 0), R = v < 0.12 ? RU : FS, bb = R === RU ? 1.6 : b;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = bb; if (j === 0) t += 0.9; else if (j === h - 1) t -= 0.9; if (i === w - 1) t += 0.6; else if (i === 0) t -= 0.5; if (o.t) t += o.t(i, j) || 0; T(im, x + i, y + j, R, t); } }

// under a tiled floor: the bed (rows y0..y0+2, lit along its top), then hard-core of broken brick and stone (2..6 px clasts, each lit on
// its upper-right edges, dark under) packed in clay down to y1
function bedAndCore(im, y0, y1, seed, o = {}) { const S = im.w, f = field(seed, S, 3, 3);
  for (let x = 0; x < S; x++) { T(im, x, y0, o.bedR || WP, o.bedT ?? 0); T(im, x, y0 + 1, GM, h3(Math.floor(x / 3), 1, seed) < 0.3 ? 1 : 0); T(im, x, y0 + 2, GM, 0); }
  for (let y = y0 + 3; y < y1; y++) for (let x = 0; x < S; x++) T(im, x, y, f(x, y) > 0.3 ? DT : EA, f(x, y) > 0.3 ? 1 : 2);
  const taken = new Set(); let placed = 0;
  for (let k = 0; k < 400 && placed < (o.n ?? 34); k++) { const w = 3 + Math.floor(h3(k, 1, seed + 1) * 4), h = 2 + Math.floor(h3(k, 2, seed + 1) * 3), x = Math.floor(h3(k, 3, seed + 1) * S), y = y0 + 4 + Math.floor(h3(k, 4, seed + 1) * (y1 - y0 - 5 - h));
    let ok = true; for (let j = -1; j <= h && ok; j++) for (let i = -1; i <= w; i++) if (taken.has(wrap(x + i, S) + ',' + (y + j))) { ok = false; break; } if (!ok) continue; placed++;
    const brick = h3(k, 5, seed + 1) < 0.55, R = brick ? FS : ST, b = brick ? 1.6 + h3(k, 6, seed) * 0.8 : 2.4, cut = Math.floor(h3(k, 7, seed) * 4);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((j === 0 && (i === 0 && cut & 1 || i === w - 1 && cut & 2)) || (j === h - 1 && (i === 0 && !(cut & 1) || i === w - 1 && cut === 3))) continue;
      taken.add(wrap(x + i, S) + ',' + (y + j)); T(im, x + i, y + j, R, b + (j === 0 || i === w - 1 ? 1 : j === h - 1 || i === 0 ? -0.8 : 0)); } }
}
// the soil under it all: dark loam in soft bands, a few stones (clusters), down to the foot
function loam(im, y0, y1, seed) { const S = im.w, f = field(seed, S, 4, 5);
  const g = field(seed + 7, S, 3, 2); for (let y = y0; y < y1; y++) for (let x = 0; x < S; x++) { const v = g(x, y) + f(x, y) * 0.25; T(im, x, y, EA, v > 0.45 ? 2 : 1); }
  for (let k = 0; k < 16; k++) { const x = Math.floor(h3(k, 1, seed) * S), y = y0 + 3 + Math.floor(h3(k, 2, seed) * (y1 - y0 - 6)); glyph(im, x, y, k % 2 ? 'ab|cd' : '.ab|cdd', { a: idx(ST, 2), b: idx(ST, 3), c: idx(ST, 1), d: idx(ST, 2) }); }
}

// 12. basketweave quarry tiles (128), in SECTION: the course of terracotta quarries 4 px deep, the basketweave showing only as its rhythm
// along the walk (a pair laid along shows one long edge, a pair laid across shows two short ends: 16, 8, 8 ... at a varied pitch), the
// firing varying tile to tile, salt bloom on two faces, moss in one joint; the dark bed joint, the lime bed, hard-core of broken brick
// and stone in clay, then loam
function quarryBasket() {
  const S = 128, im = mkI(S, EA, 1);
  tileCourse(im, 5, [16, 8, 8, 16, 7, 9, 15, 8, 8, 17, 8, 8], 4, 1201);
  for (const [x0, w] of [[23, 5], [86, 4]]) for (let i = 0; i < w; i++) T(im, x0 + i, 3 - (i % 3 === 1 ? 1 : 0), WP, i % 2 ? 0 : 1);   // salt bloom at the foot of two faces
  for (let j = 0; j < 4; j++) T(im, 63, j, GR, j ? 2 : 3);                                                                             // moss in a joint
  bedAndCore(im, 5, 31, 1203); loam(im, 31, S - 1, 1205);
  return foot(despeckle(im, 5, S - 1));
}

// 13. hot-pipe trench (128): a cast-iron grating flush with the walk, row 0 unbroken: its lit frame, a band of slots, the frame's foot; under
// it the trench in the dark, the flow and return pipes along it on cast chairs, socket joints, ferns grown up out of the warm damp between
// them toward the slots; the trench's brick floor and walls under, 8 px courses
function pipeTrench() {
  const S = 64, im = mkI(S, EA, 0);
  for (let x = 0; x < S; x++) { T(im, x, 0, IR, 4); T(im, x, 1, IR, 3); }
  for (let y = 2; y < 7; y++) for (let x = 0; x < S; x++) { const k = wrap(x, 8), slot = k > 1 && k < 7 && y > 2 && y < 6 && wrap(x, 32) > 2; T(im, x, y, slot ? EA : IR, slot ? 0 : k === 1 ? 3 : k === 0 ? 1.6 : 2.4); }   // the slots
  for (let x = 0; x < S; x++) { T(im, x, 7, IR, 2); T(im, x, 8, IR, 0.8); if (wrap(x, 32) < 2) for (let y = 2; y < 7; y++) T(im, x, y, IR, wrap(x, 32) ? 3 : 1.6); }  // the frame's foot, a cross-bar every 32
  for (let y = 9; y < 34; y++) for (let x = 0; x < S; x++) T(im, x, y, y < 12 ? LF : EA, y < 12 ? 0 : 0.4);                                       // the trench in the dark
  // ferns grown up out of the trench toward the light through the slots
  for (const [x, a, len, b] of [[12, -1.9, 18, 2], [16, -1.2, 14, 2.4], [44, -2.2, 16, 1.8], [48, -1.5, 20, 2.4], [52, -0.8, 12, 2]]) { const pts = []; for (let s = 0; s <= len; s += 3) { const aa = a + (s / len) * (a < -1.6 ? -0.4 : 0.5); pts.push([x + Math.cos(aa) * s, 30 + Math.sin(aa) * s + (s * s) / 90]); } frond(im, pts, GR, b, { len: 3, pitch: 1.8 }); }
  // the pipes on their chairs
  for (const cx of [30]) for (let j = 0; j < 6; j++) for (let i = -3; i < 4; i++) T(im, cx + i, 28 + j, IR, j === 0 ? 2.6 : i === 3 ? 2 : 1.2);
  pipeH(im, 0, 14, S, 6, { pitch: 64, off: 20, b: 2, rust: 1301 }); pipeH(im, 0, 22, S, 6, { pitch: 64, off: 52, b: 1.6, rust: 1302 });
  for (let x = 0; x < S; x++) { T(im, x, 13, LF, 0); }                                                                                              // the grating's shadow on the flow pipe's top
  // the trench's lining: slate slabs set on edge (no brick here), each laminated along its bed, its arrises chipped, a joint between
  const SL = [0, 22, 39, 64]; for (let k = 0; k < 3; k++) { const x0 = SL[k], w = SL[k + 1] - x0;
    for (let y = 34; y < S - 1; y++) for (let i = 0; i < w; i++) { const x = x0 + i, j = y - 34, lam = h3(Math.floor(x / 6) + k * 7, y, 1303) < 0.22 && i > 1 && i < w - 2;
      if (i === w - 1) { T(im, x, y, LF, 0); continue; } let t = 1.6 + (k === 1 ? 0.4 : 0); if (j === 0) t = 3; else if (i === w - 2) t += 0.6; else if (i === 0) t -= 0.6; if (lam) t -= 0.6;
      T(im, x, y, ST, t); }
    glyph(im, x0 + w - 4, 34, 'aab|.ab', { a: idx(ST, 1), b: idx(ST, 2.4) }); }
  for (let x = 0; x < S; x++) for (let y = 50; y < 54; y++) if (h3(Math.floor(x / 5), y, 1304) < 0.25) T(im, x, y, VG, 0);   // the damp line
  for (let x = 0; x < S; x++) T(im, x, S - 1, IR, 3);
  return foot(im);
}

// 14. moss on pea gravel (128), in section: a lit crust of rounded pebbles packed tight (2..3 px, one cool stone ramp: crowns lit, feet
// dark), a dark line under it, more pebbles bedded in the rammed hoggin, star-moss cushions sitting in the crust at irregular places;
// then the hoggin, a bed of black cinders for drainage, and loam
function gravelMoss() {
  const S = 128, im = mkI(S, DT, 1);
  const peb = (x, y, w, h, b) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1) && w > 2) continue; T(im, x + i, y + j, ST, b + (j === 0 && i >= w - 2 ? 1 : j === h - 1 || i === 0 ? -1 : 0)); } };
  // the crust: rows 0..1 lit and steady, every pebble's crown on row 0
  for (let x = 0; x < S; x++) { T(im, x, 0, ST, 4); T(im, x, 1, ST, 3); T(im, x, 2, ST, 1); }
  for (let x = 0, k = 0; x < S; k++) { const w = 2 + Math.floor(h3(k, 1, 1401) * 2); for (let i = 0; i < w; i++) { if (i === w - 1 && w > 2) T(im, x + i, 0, ST, 5); T(im, x + i, 1, ST, i === 0 ? 2 : 3); } T(im, x + w, 1, ST, 1); x += w + 1; }
  // pebbles bedded under it, in the hoggin
  for (let r = 0; r < 4; r++) for (let x = Math.floor(h3(r, 0, 1402) * 4), k = 0; x < S; k++) { const w = 2 + Math.floor(h3(k, r, 1403) * 2), h = 2 + (h3(r, k, 1404) < 0.3 ? 1 : 0), y = 3 + r * 2 + (h3(k, r, 1405) < 0.5 ? 1 : 0);
    if (h3(k, r, 1406) < 0.82) peb(x, y, w, h, r < 2 ? 3 : 2.4); x += w + 1 + Math.floor(h3(k, r, 1407) * 3); }
  // star moss cushions in the crust: a lit crown on rows 0..1, sitting down into the gravel
  for (const [cx, w] of [[9, 11], [46, 7], [87, 14], [113, 5]]) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, d = Math.round(2 + 2.4 * Math.sin(u * Math.PI));
    for (let j = 0; j < d; j++) T(im, cx + i, j, GR, j === 0 ? (u > 0.55 ? 4 : 3) : j === 1 ? (u > 0.6 ? 3 : 2) : 2 - (j === d - 1 ? 1 : 0));
    if (i > 0 && i < w - 1 && i % 3 === 1) T(im, cx + i, 0, GR, 4); }
  // one layer of rammed hoggin: its top wavy and ragged (control points at uneven steps, a step of jitter between), its foot ragged too,
  // the clay in small clots of two tones, a dark seam over its top, pebbles pressed into it (some half in, crowns proud of the top)
  const edge = (seed, y0, amp) => { const pts = []; for (let x = 0; x < S; ) { pts.push([x, y0 + Math.round((h3(x, 1, seed) - 0.5) * 2 * amp)]); x += 7 + Math.floor(h3(x, 2, seed) * 12); }
    const out = []; for (let x = 0; x < S; x++) { let k = 0; while (k + 1 < pts.length && pts[k + 1][0] <= x) k++; const [xa, ya] = pts[k], [xb, yb] = k + 1 < pts.length ? pts[k + 1] : [S, pts[0][1]];
      out.push(Math.round(ya + (yb - ya) * (x - xa) / (xb - xa)) + (h3(Math.floor(x / 2), 3, seed) < 0.18 ? 1 : 0)); } return out; };
  const top = edge(1408, 12, 2.4), bot = edge(1412, 22, 1.6);
  for (let x = 0; x < S; x++) { T(im, x, top[x] - 1, EA, 1); for (let y = top[x]; y < bot[x]; y++) T(im, x, y, DT, y === top[x] ? 2.8 : h3(Math.floor(x / 3), Math.floor(y / 2), 1413) < 0.22 ? 1.2 : h3(Math.floor(x / 2), Math.floor(y / 3), 1414) < 0.14 ? 2.4 : 1.8); }
  for (let k = 0; k < 16; k++) { const x = Math.floor(h3(k, 1, 1409) * S), w = 2 + (k % 2), half = k % 3 === 0; peb(x, half ? top[wrap(x, S)] - 1 : top[wrap(x, S)] + 2 + Math.floor(h3(k, 2, 1409) * Math.max(1, bot[wrap(x, S)] - top[wrap(x, S)] - 5)), w, 2, 2.4); }
  // the cinder bed under it, its top following the hoggin's ragged foot
  for (let x = 0; x < S; x++) for (let y = bot[x]; y < 29; y++) T(im, x, y, IR, 0.6);
  for (let k = 0; k < 40; k++) { const x = Math.floor(h3(k, 3, 1410) * S); glyph(im, x, Math.max(bot[wrap(x, S)], 22 + Math.floor(h3(k, 4, 1410) * 5)), k % 3 ? 'abc|dbe' : '.ab|ced', { a: idx(IR, 1.4), b: idx(IR, 2), c: idx(IR, 1), d: idx(EA, 1), e: idx(IR, 0.6) }); }
  loam(im, 29, S - 1, 1411);
  return foot(despeckle(im, 3, S - 1));
}

// 15. potting compost (128), in section: a crumbly crust lit along rows 0..1 (steady), a dark line under it, then dark loam built of
// crumbs (2..4 px clods, lit on their upper right), small curved crocks of broken pot at all angles, a little grit and leaf-mould
function compostShards() {
  const S = 128, im = mkI(S, DT, 1), f = field(1500, S, 4, 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (f(x, y) > 0.3) T(im, x, y, EA, 2);
  for (let k = 0; k < 380; k++) { const x = Math.floor(h3(k, 1, 1501) * S), y = 4 + Math.floor(h3(k, 2, 1501) * (S - 6)), sz = h3(k, 3, 1501);
    glyph(im, x, y, sz < 0.35 ? 'ab|cd' : sz < 0.7 ? '.ab|cdb|.c.' : 'ab.|cdb', { a: idx(DT, 2), b: idx(DT, 3), c: idx(EA, 1), d: idx(DT, 2) }); }
  for (let x = 0; x < S; x++) { const v = h3(Math.floor(x / 3), 0, 1502); T(im, x, 0, DT, 3); T(im, x, 1, DT, v < 0.35 ? 3 : 2); T(im, x, 2, DT, 2); T(im, x, 3, EA, 1); }
  // crocks: short broken arcs of pot wall, 2 px thick, the outer face lit where it faces the light
  for (const [cx, cy, r, a0, a1] of [[14, 26, 9, 4.3, 5.0], [52, 14, 10, 4.9, 5.5], [33, 46, 8, 0.9, 1.6], [96, 30, 9, 3.3, 3.9], [76, 62, 11, 5.4, 6.0], [118, 50, 8, 4.0, 4.7], [20, 90, 10, 2.2, 2.8], [66, 104, 9, 5.0, 5.6], [104, 96, 8, 0.3, 1.0]])
    for (let a = a0; a <= a1; a += 0.03) for (let q = 0; q < 2; q++) { const rr = r - q, x = Math.round(cx + Math.cos(a) * rr), y = Math.round(cy + Math.sin(a) * rr), l = Math.cos(a) * 0.7 - Math.sin(a) * 0.7; T(im, x, y, FS, q === 0 ? (l > 0.2 ? 3 : 2.4) : 1.6); }
  for (let k = 0; k < 14; k++) { const x = Math.floor(h3(k, 1, 1503) * S), y = 6 + Math.floor(h3(k, 2, 1503) * (S - 8)); glyph(im, x, y, k % 3 ? 'ab' : 'ab|.c', k % 2 ? { a: idx(GM, 1), b: idx(GM, 1), c: idx(GM, 0) } : { a: idx(WD, 1), b: idx(WD, 2), c: idx(WD, 1) }); }
  return foot(despeckle(despeckle(im, 3, S - 1), 3, S - 1));
}

// 16. duckboards over the soak trough (128): long slats laid along the path (the near one seen whole: butt joints staggered, nail heads
// over each batten), the cross battens under them seen end-on, the battens on brick piers standing in a trough of dark water lying level
// (one cool sheen row), ferns in the damp at the piers; the trough's brick under, 8 px courses
function duckboards() {
  const S = 64, im = mkI(S, LF, 0);
  for (let x = 0; x < S; x++) { const jn = wrap(x - 10, 64) === 0 || wrap(x - 42, 64) === 0; for (let j = 0; j < 4; j++) T(im, x, j, WD, jn ? 1 : j === 0 ? 4 : j === 1 ? 3.4 : j === 3 ? 2 : 3); }
  for (let x = 4; x < S; x += 16) glyph(im, x + 6, 1, 'ab', { a: idx(IR, 2), b: idx(IR, 3) });
  for (let x = 0; x < S; x += 16) for (let j = 4; j < 9; j++) for (let i = 4; i < 12; i++) T(im, x + i, j, WD, j === 4 ? 2.4 : i === 11 ? 2.4 : i === 4 ? 1 : 1.6);                 // the battens, end-on
  // the bearer under the battens, then the piers, then the water
  for (let x = 0; x < S; x++) { T(im, x, 9, WD, 2.6); T(im, x, 10, WD, 2); T(im, x, 11, WD, 1.4); T(im, x, 12, LF, 0); }
  for (let y = 13; y < 40; y++) for (let x = 0; x < S; x++) T(im, x, y, y < 22 ? LF : WA, y < 22 ? 0 : y === 22 ? 3 : y === 23 ? 2 : y < 30 ? 1 : 0.4);
  for (let x = 0; x < S; x++) if (wrap(x, 7) < 4 && h3(Math.floor(x / 7), 1, 1602) < 0.6) T(im, x, 22, MI, 1);                                                       // the sheen on the water, broken
  for (const px of [6]) for (let y = 13; y < 41; y++) for (let i = 0; i < 16; i++) { const wet = y >= 23, t = (i === 15 ? 2.4 : i === 0 ? 0.4 : 1.4) + (h3(i >> 2, y >> 1, 1601) < 0.2 ? -0.6 : 0) - (wet ? 0.8 : 0);   // a cast pier, rendered, wet below the waterline
    T(im, px + i, y, RB, t); if (y === 22 || y === 23) T(im, px + i, y, VG, y === 22 ? 1 : 0); }
  for (const [x, a, len] of [[22, -0.4, 14], [24, 0.3, 12], [5, -2.8, 11]]) { const pts = []; for (let s = 0; s <= len; s += 3) { const aa = a + (s / len) * (Math.abs(a) > 1.6 ? -0.5 : 0.6); pts.push([x + Math.cos(aa) * s, 18 + Math.sin(aa) * s + (s * s) / 40]); } frond(im, pts, GR, 2.2, { len: 3 }); }
  // the trough: cement-rendered, its trowel laps running along it, algae streaked down from the old water line
  for (let y = 41; y < S - 1; y++) for (let x = 0; x < S; x++) { const lap = wrap(y - 41, 7) === 0 && h3(Math.floor(x / 9), y, 1603) < 0.6; T(im, x, y, RB, y === 41 ? 2 : lap ? 0 : y > 56 ? 0.6 : 1); }
  for (let x = 0; x < S; x++) { if (h3(Math.floor(x / 3), 1, 1604) < 0.35) { const L = 2 + Math.floor(h3(x, 2, 1604) * 6); for (let j = 0; j < L; j++) T(im, x, 42 + j, VG, j < 2 ? 1 : 0); } T(im, x, S - 1, WD, 3.4); }
  return foot(im);
}

// 17. broken glass on square quarry tiles (128), in section: square quarries 4 px deep at a varied pitch, worn tops lit, lime joints; the
// glass of a fallen pane in it: pale green slivers (2..4 px) lying flat on the walk and wedged down into the joints, each with one moon
// glint; under the tiles a lime screed, a bed of ash and clinker, then loam
function glassTiles() {
  const S = 128, im = mkI(S, EA, 1), tiles = tileCourse(im, 3, [17, 15, 16, 18, 14, 16, 17, 15], 4, 1701, { t: (i, k, j) => (j === 3 && h3(i, k >> 2, 1702) < 0.4 ? -0.5 : 0) });
  // slivers wedged in three joints: down the joint, the glint at the top
  for (const ti of [1, 4, 6]) { const x = tiles[ti].x + tiles[ti].w - 1, L = 2 + (ti % 3); for (let j = 0; j < L; j++) { T(im, x, j, FL, j === 0 ? 3 : 2); T(im, x - 1, j, FL, j < L - 1 ? 1 : 2); } T(im, x, 0, MO, 0); }
  // slivers lying flat on the walk: 3..4 px of pale green on row 0, the tile under it seen through on row 1, one glint
  for (const [x, L] of [[9, 4], [58, 3], [101, 4]]) for (let i = 0; i < L; i++) { T(im, x + i, 0, i === L - 2 ? MO : FL, i === L - 2 ? 0 : 3); T(im, x + i, 1, FL, 2); }
  // the screed, then ash and clinker, then loam
  for (let x = 0; x < S; x++) { T(im, x, 5, WP, 0); T(im, x, 6, GM, 0); T(im, x, 7, GM, 0); T(im, x, 8, EA, 1); }
  const fa = field(1703, S, 3, 3); for (let y = 9; y < 26; y++) for (let x = 0; x < S; x++) T(im, x, y, IR, fa(x, y) > 0.3 ? 1 : 0.6);
  for (let k = 0; k < 60; k++) glyph(im, Math.floor(h3(k, 1, 1704) * S), 10 + Math.floor(h3(k, 2, 1704) * 14), k % 3 ? 'abc|dbe' : '.ab|ced', { a: idx(IR, 2), b: idx(IR, 1.4), c: idx(GM, 0), d: idx(EA, 1), e: idx(IR, 0.6) });
  loam(im, 26, S - 1, 1705);
  return foot(despeckle(im, 5, S - 1));
}

// 18. root-heaved tiles (128), in section, on cv_quarry_basket's course (the same joints and depth, so the two butt): a briar root grown
// under the floor has lifted four tiles off their bed (dark gaps under them, their joints opened, two canted a pixel), cracked one, and
// broken the bed; the root itself (bark, tapering, never red) humps up into the gap and dives on through the hard-core into the loam
function rootHeave() {
  const S = 128, im = mkI(S, EA, 1), HEAVE = { 3: [0, 3], 4: [1, 4], 5: [0, 4], 6: [-1, 2] };                      // tile: [cant, gap rows]
  const tiles = tileCourse(im, 5, [16, 8, 8, 16, 7, 9, 15, 8, 8, 17, 8, 8], 4, 1201, { skip: (i) => i in HEAVE });
  bedAndCore(im, 5, 31, 1801, { n: 30 }); loam(im, 31, S - 1, 1802);
  // the root: bark, lit on its upper right, tapering to its fine ends, humped up under the lifted tiles
  const root = (pts, w) => stem(im, pts, w, BK, 3, { tone: (t, u, side) => t + (side > 0 ? 0.6 : -0.4) });
  root([[-14, 26], [6, 22], [24, 17], [40, 12], [52, 9], [64, 9], [76, 12], [88, 18], [104, 26], [120, 30], [142, 34]], (u) => 6.5 - Math.abs(u - 0.4) * 7);
  root([[76, 12], [80, 24], [78, 40], [84, 58], [82, 72]], (u) => 3.4 - u * 2.4);
  root([[28, 15], [22, 30], [26, 46], [20, 60]], (u) => 2.6 - u * 1.6);
  root([[104, 26], [112, 40], [110, 52]], (u) => 2 - u);
  // the lifted tiles: each over a dark gap where the bed fell away (the root's crown in it), canted by a pixel, the joints opened
  for (const t of tiles) { if (!(t.i in HEAVE)) continue; const [cant, gap] = HEAVE[t.i];
    for (let k = 0; k < t.w; k++) { const X = t.x + k, top = cant > 0 ? (k > t.w / 2 ? 1 : 0) : cant < 0 ? (k < t.w / 2 ? 1 : 0) : 0, open = k >= t.w - 2;
      for (let j = 0; j < top; j++) T(im, X, j, LF, 0);
      for (let j = top; j < 4 + top; j++) { if (open) { T(im, X, j, LF, 0); continue; } if (j === top) { T(im, X, j, FS, t.v < 0.3 ? 4 : 5); continue; } let tt = t.b; if (k === t.w - 3) tt += 0.6; else if (k === 0) tt -= 0.6; if (j === 3 + top) tt -= 0.5; T(im, X, j, t.R, tt); }
      for (let j = 4 + top; j < 5 + gap; j++) { const c = G(im, X, j); if (c !== idx(BK, 2) && c !== idx(BK, 3) && c !== idx(BK, 4) || j < 6) T(im, X, j, LF, 0); } } }
  crack(im, tiles[6].x + 6, 0, [[1, 1], [-1, 1], [1, 1]], { c: idx(LF, 0) });
  return foot(despeckle(im, 6, S - 1));
}

// 19. rope-top edging path (64): along the path's edge a run of terracotta rope-top edging, its rounded top the lit walk, the twist of the
// rope moulded just under it, the tile's plain face below with its butt joints; under it a soldier course of bricks on end (the path's
// edging in section), a sand bed, then earth
function brickEdging() {
  const S = 64, im = mkI(S, EA, 1);
  crust(im, FS, [5.4, 4.6]);
  for (let y = 2; y < 8; y++) for (let x = 0; x < S; x++) { const k = wrap(x + (y - 2), 5), edge = y === 2 || y === 7, t = k === 0 ? 1.4 : k === 1 ? 3 : k === 2 ? 3.6 : k === 3 ? 4.4 : 3.6; T(im, x, y, FS, t - (edge ? (y === 7 ? 1.2 : 0.4) : 0)); }   // the rope's strands: rounded, each lit at its upper right, a dark groove between
  for (let y = 8; y < 21; y++) for (let x = 0; x < S; x++) { const k = wrap(x, 16); T(im, x, y, FS, k === 15 ? 1 : k === 14 ? 4 : y === 8 ? 2.4 : y === 20 ? 2 : 3.4 - (y > 16 ? 0.4 : 0)); }
  for (let y = 21; y < 23; y++) for (let x = 0; x < S; x++) T(im, x, y, y === 21 ? EA : GM, y === 21 ? 0 : 1.4);
  for (let y = 23; y < 39; y++) for (let x = 0; x < S; x++) { const k = wrap(x + 3, 8), v = h3(Math.floor((x + 3) / 8), 0, 1901), j = y - 23;
    T(im, x, y, k === 7 || j === 15 ? EA : FS, k === 7 || j === 15 ? 1 : (v < 0.25 ? 1.6 : v > 0.75 ? 2.8 : 2.2) + (j === 0 ? 0.8 : 0) + (k === 6 ? 0.5 : k === 0 ? -0.4 : 0)); }   // the soldier course
  for (let y = 39; y < 44; y++) for (let x = 0; x < S; x++) T(im, x, y, RB, y === 39 ? 2.2 : 1.6 + (h3(Math.floor(x / 2), y, 1902) < 0.2 ? 0.6 : 0));
  for (let y = 44; y < S - 1; y++) for (let x = 0; x < S; x++) T(im, x, y, EA, 1.4 + (h3(Math.floor(x / 5), Math.floor(y / 4), 1903) < 0.3 ? -0.6 : 0));
  return foot(im);
}

export const ITEMS = [
  { k: 'cv_quarry_basket', title: 'Basketweave quarry tiles in section: long and short tiles, lime joints, mortar bed, hardcore and loam', kind: 'floor', paint: quarryBasket },
  { k: 'cv_pipe_trench', title: 'Hot-pipe trench: a cast grating flush with the walk over slate-lined pipes and ferns', kind: 'floor', paint: pipeTrench },
  { k: 'cv_gravel_moss', title: 'Pea gravel with star-moss cushions over hoggin and a cinder bed', kind: 'floor', paint: gravelMoss },
  { k: 'cv_compost_shards', title: 'Potting compost under a steady lit crust, small crocks and grit', kind: 'floor', paint: compostShards },
  { k: 'cv_duckboards', title: 'Duckboards on battens and rendered piers over the cement-rendered soak trough', kind: 'floor', paint: duckboards },
  { k: 'cv_glass_tiles', title: 'Quarry tiles in section, slivers of pale green glass lodged in the joints', kind: 'floor', paint: glassTiles },
  { k: 'cv_root_heave', title: 'Quarry tiles in section lifted and cracked over a bark-dark root', kind: 'floor', paint: rootHeave },
  { k: 'cv_brick_edging', title: 'Terracotta rope-top edging over a soldier course of bricks', kind: 'floor', paint: brickEdging },
];
