// Mages' Rise surfaces, part C: wall 11 (lozenge slate skin) and floors 12..15 (tumbling-block marquetry, ward-circle frieze,
// glyph-cut threshold slabs, stepped plinth). Roster: _surfaces_a.mjs. Floors: row 0 is the lit walking crust; the game shows the
// top 32 rows, so the design is there; the last row is a lit arris so the vertical wrap falls inside a lit line.
import { roll, P, G, T, h3, glyph, rect, lift, mkI, idx, wrap, blot, ring, field, RUNES, RUNES_S, cut, wardCut, deadCut, etch, stud,
  prism, cluster, courses, block, chip, settle, PL, ST, DP, IR, AU, BZ, GV, GB, IC, OC, MB, WD, E, HP } from './_surfaces_kit.mjs';
const VG = HP.verdigris;

// 11. slate-hung tower skin (64): lozenge-cut slates hung on point in offset rows, each a diamond 16 x 16. The slate above laps over
// the head of the one below, so each slate's upper edges lie in the shadow of its neighbours and its tail kicks out to catch the
// moon on its lower-east edge. Copper tingles hold two slipped slates; one has slid to show the dark batten under it.
function slateSkin() {
  const S = 64, im = mkI(S, DP, 0), slip = new Set(['2,5']);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const j = Math.round(y / 8), xo = x - (j % 2) * 8, i = Math.round(xo / 16);
    // find the diamond (i, j) this pixel lies in: |dx| / 8 + |dy| / 8 <= 1 around (16 i + 8 (j % 2), 8 j)
    let best = null; for (const dj of [-1, 0, 1]) for (const di of [-1, 0, 1]) { const jj = j + dj, ii = Math.round((x - (wrap(jj, 8) % 2) * 8) / 16) + di, cx = ii * 16 + (wrap(jj, 8) % 2) * 8, cy = jj * 8, dx = x + 0.5 - cx, dy = y + 0.5 - cy, m = Math.abs(dx) / 8 + Math.abs(dy) / 8;
      if (m <= 1.001 && (!best || m < best.m)) best = { ii: wrap(ii, 4), jj: wrap(jj, 8), dx, dy, m }; }
    if (!best) { T(im, x, y, DP, 0); continue; }
    const { ii, jj, dx, dy, m } = best, v = h3(ii, jj, 111), b = v < 0.25 ? 1.6 : v > 0.8 ? 3 : 2.3, key = ii + ',' + jj;
    let t = b + (dy > 2 ? 0.5 : dy < -2 ? -0.5 : 0);                                              // the tail kicks out into the moon, the head lies back
    if (dy < 0 && m > 0.76) t = m > 0.88 ? 0.2 : 0.9;                                                // the head in the shadow of the two slates lapping it
    else if (dy >= 0 && m > 0.88) t = dx > 0 ? (dy > 4 ? b + 1.6 : b + 0.6) : b - 1;               // the tail's edge: lit only toward the point on its east side
    if (slip.has(key)) { if (dy < -3) { T(im, x, y, dy < -5 ? DP : WD, dy < -5 ? 0 : 1.4); continue; } t -= 0.3; }
    T(im, x, y, IR, t);
  }
  // copper tingles: a strip turned up round a slipped slate's tail
  for (const [x, y] of [[40, 48], [8, 15]]) glyph(im, x - 1, y - 1, 'ab|ac|.a', { a: idx(VG, 0), b: idx(VG, 1), c: idx(VG, 2) });
  // a broken corner or two, the fresh break paler
  for (const [x, y] of [[21, 33], [53, 9]]) glyph(im, x, y, 'ab|c.', { a: idx(IR, 3.4), b: idx(IR, 4), c: idx(IR, 1) });
  return im;
}

// 12. tumbling-block marquetry floor (64): a lit coping, a bronze fillet, a band of small cubes laid in three stones (pale top,
// violet east face, black west face), a second fillet, and a plinth of black stone in long slabs under it
function tumbling() {
  const S = 64, im = mkI(S, DP, 1), B0 = 6, B1 = 30;
  [[0, MB, 5], [1, MB, 4.2], [2, MB, 3.6], [3, MB, 3.6], [4, MB, 2.6], [5, BZ, 3]].forEach(([y, R, t]) => { for (let x = 0; x < S; x++) T(im, x, y, R, t + (y > 0 && y < 4 && x % 32 === 21 ? -1.6 : 0)); });
  for (let y = B0; y < B1; y++) for (let x = 0; x < S; x++) {
    const yy = y - B0 + 2, r = Math.floor(yy / 12), xo = wrap(x + (r % 2) * 8, 16), v = yy - r * 12;           // a cube 16 wide: a top diamond 8 high, two faces 8 high
    let face;                                                                                              // which face of which cube the pixel shows
    const inTop = Math.abs(xo - 7.5) / 8 + Math.abs(v - 3.5) / 4 <= 1;
    if (inTop) face = 'T'; else if (v < 4) face = xo < 8 ? 'R' : 'L'; else face = (v - 4) >= 0 && xo < 8 ? (v - 4 < (xo) / 2 + 0.5 || v >= 8 ? 'L' : 'L') : 'R';
    if (!inTop && v >= 4) { face = xo < 8 ? 'L' : 'R'; }
    if (!inTop && v < 4) face = xo < 8 ? 'R' : 'L';
    const edgeT = inTop && Math.abs(xo - 7.5) / 8 + Math.abs(v - 3.5) / 4 > 0.78;
    if (face === 'T') T(im, x, y, MB, edgeT && v > 3.5 ? 3.6 : 4.6);
    else if (face === 'R') T(im, x, y, PL, (xo === 15 || xo === 0) && v >= 4 ? 4 : 3);
    else T(im, x, y, DP, xo === 8 && v >= 4 ? 0 : 1.4);
  }
  for (let x = 0; x < S; x++) { T(im, x, B1, BZ, 2.6); T(im, x, B1 + 1, DP, 0); }
  // the plinth under the band: black stone in long slabs, a lit arris on each, a rubbed joint now and then
  for (let y = B1 + 2; y < S; y++) for (let x = 0; x < S; x++) { const j = y - B1 - 2, xx = wrap(x + (j > 15 ? 21 : 5), S); let t = 1.6;
    if (j === 0 || j === 16) t = 3; else if (j === 1 || j === 17) t = 2.2; else if (j === 15) t = 0.6; if (xx % 32 === 0 && j !== 0 && j !== 16) t = 0.4; else if (xx % 32 === 31 && j !== 0 && j !== 16) t = 2.2; T(im, x, y, DP, t); }
  for (let x = 0; x < S; x++) T(im, x, S - 1, MB, 5);
  return im;
}

// 13. ward-circle frieze (128): the floor's face carries, every 128, a ward circle let into it (all of it inside the 32 rows the game
// shows): a brass ring, a band of violet ward-ticks, an inner bronze ring, a bronze eight-point star of two squares and a crystal
// boss at its heart, set in a disc of black stone; plain dark flags between; big plinth blocks under
function wardCircle() {
  const S = 128, im = mkI(S, DP, 1), cx = 64, cy = 18;
  [[0, PL, 5], [1, PL, 4], [2, PL, 3.4], [3, DP, 0.6]].forEach(([y, R, t]) => { for (let x = 0; x < S; x++) T(im, x, y, R, t); });
  for (let y = 4; y < 34; y++) for (let x = 0; x < S; x++) { const k = Math.floor(wrap(x - 16, S) / 32); let t = 2.2 + (h3(k, 1, 121) < 0.4 ? -0.4 : 0); if (wrap(x - 16, S) % 32 === 0) t = 0.6; else if (wrap(x - 16, S) % 32 === 31 && y > 4 && y < 33) t += 0.6; else if (y === 4) t = 3.2; else if (y === 33) t = 0.6; T(im, x, y, PL, t); }
  for (let y = cy - 14; y <= cy + 14; y++) for (let x = cx - 14; x <= cx + 14; x++) { const r = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (r < 14) T(im, x, y, DP, r > 13 ? 0.4 : 1.2); }
  for (let y = cy - 14; y <= cy + 14; y++) for (let x = cx - 14; x <= cx + 14; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy), lit = dx * 0.6 - dy * 0.8;
    if (r >= 11 && r < 13) T(im, x, y, AU, r < 12 ? (lit > 3 ? 3 : lit > -3 ? 2.2 : 1.4) : (lit > 0 ? 1.8 : 1));
    else if (r >= 7.2 && r < 8.2) T(im, x, y, BZ, lit > 0 ? 3.6 : 2.4); }
  for (let k = 0; k < 16; k++) { const a = (k * Math.PI) / 8; for (const rr of [9, 10]) T(im, Math.round(cx - 0.5 + Math.cos(a) * rr), Math.round(cy - 0.5 + Math.sin(a) * rr), GV, k % 2 ? 1.6 : 2.6); }
  for (let y = cy - 7; y <= cy + 7; y++) for (let x = cx - 7; x <= cx + 7; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, inA = Math.max(Math.abs(dx), Math.abs(dy)) <= 4.6, inB = Math.abs(dx) + Math.abs(dy) <= 6.4;
    if (!inA && !inB) continue; const eA = inA && Math.max(Math.abs(dx), Math.abs(dy)) > 3.6, eB = inB && Math.abs(dx) + Math.abs(dy) > 5.2, edge = (eA || !inA) && (eB || !inB);
    T(im, x, y, edge ? BZ : DP, edge ? (dx - dy > 0 ? 3.6 : 2.4) : 0.6); }
  glyph(im, cx - 2, cy - 2, '.ab|cde|.fg', { a: idx(GV, 3), b: idx(GV, 4), c: idx(GV, 1), d: idx(GV, 2), e: idx(IC, 5), f: idx(GV, 1), g: idx(GV, 2) });   // the crystal boss
  for (let y = 34; y < S; y++) for (let x = 0; x < S; x++) { const j = y - 34, crs = j < 44 ? 0 : 1, jj = crs ? j - 44 : j, off = crs ? 30 : 0, w = crs ? 64 : 32, kx = wrap(x + off, S) % w; let t = 1.8 + (h3(Math.floor(wrap(x + off, S) / w), crs, 122) < 0.4 ? -0.4 : 0.2);
    if (jj === 0) t = 0.4; else if (jj === 1) t += 1; if (kx === 0) t = 0.4; else if (kx === w - 1) t += 0.6; T(im, x, y, PL, t); }
  for (let x = 0; x < S; x++) T(im, x, S - 1, PL, 5);
  return im;
}

// 14. glyph-cut threshold slabs (128): long thresholds of hard grey stone, each face cut with one seal (a rune in a lozenge, one
// still glowing, one spent, one worn to a few strokes), never a line of script,
// polished pale where feet cross the middle of each, chipped at a corner; smaller ward-stone courses and a dark footing under them
function glyphThreshold() {
  const S = 128, im = mkI(S, DP, 1), slabs = [[0, 46], [46, 38], [84, 44]];
  for (const [x0, w] of slabs) { for (let y = 0; y < 16; y++) for (let i = 0; i < w; i++) { const x = x0 + i, u = (i - w / 2) / (w / 2); let t = 3;
      if (y === 0) t = 5; else if (y === 1) t = Math.abs(u) < 0.55 ? 4.6 : 4; else if (y === 2) t = Math.abs(u) < 0.4 ? 4 : 3.4; else if (y === 15) t = 0.6; else if (y === 14) t = 2.2;
      if (i === 0 && y > 0) t = 0.6; else if (i === w - 1 && y > 0 && y < 15) t += 0.8; else if (i === 1 && y > 1) t -= 0.6; T(im, x, y, MB, t); }
    // one seal to the slab (never a line of script): a rune in a cut lozenge, off the slab's middle; the worn slab keeps only strokes
    const cx = x0 + Math.round(w * (x0 === 46 ? 0.62 : 0.4)), cy = 8, ri = (x0 * 3 + 1) % RUNES.length, live = x0 !== 84;
    for (let y = 2; y < 15; y++) for (let x = cx - 11; x <= cx + 11; x++) { const e = Math.abs(x + 0.5 - cx) / 10.5 + Math.abs(y + 0.5 - cy) / 6.2; if (e > 0.93 && e <= 1.07) { T(im, x, y, MB, 1.6); if (Math.abs(x + 0.5 - cx) / 10.5 + Math.abs(y + 1.5 - cy) / 6.2 > 1.07) T(im, x, y + 1, MB, 4); } }
    if (x0 === 84) { for (let i = 0; i < 4; i++) { T(im, cx - 2 + i, 6 + (i >> 1), MB, 1.8); T(im, cx + 1, 9 + i, MB, 1.8); } }
    else (live ? wardCut : deadCut)(im, cx - 2, cy - 3, RUNES[ri], 2, { lipUp: 1 }); }
  chip(im, 45, 1, MB, 3, 3); chip(im, 127, 1, MB, 3, 2);
  // the course under: ward-stone blocks 14 high; then a footing of dark squared stone, 20 high, and a third course
  for (let y = 16; y < S; y++) for (let x = 0; x < S; x++) { let t, R = PL;
    if (y < 31) { const j = y - 16, k = Math.floor(wrap(x - 12, S) / 22), kx = wrap(x - 12, S) % 22; t = 2.4 + (h3(k, 2, 132) < 0.35 ? -0.4 : 0); if (j === 0) t = 0.4; else if (j === 1) t += 1; else if (j === 14) t -= 0.8; if (kx === 0) t = 0.4; else if (kx === 21) t += 0.6; }
    else { const j = (y - 31) % 24, c = Math.floor((y - 31) / 24), off = c * 17, w = 36 + c * 6, kx = wrap(x + off, S) % w; R = DP; t = 2 + (h3(Math.floor(wrap(x + off, S) / w), c, 133) < 0.4 ? -0.4 : 0.3); if (j === 0) t = 0.4; else if (j === 1) t += 1; if (kx === 0) t = 0.4; else if (kx === w - 1) t += 0.6; }
    T(im, x, y, R, t); }
  for (let x = 0; x < S; x++) T(im, x, S - 1, MB, 5);
  return roll(im, 20, 0);
}

// 15. stepped plinth flags (64): the Rise's plinth seen in section: every course a step (the course under stands proud of the one over
// it, so its sloped weathering shows lit, two rows), the faces dressed with a pecked band at their foot where rain splashes back
function plinthFlags() {
  const S = 64, im = mkI(S, DP, 0);
  for (let c = 0; c < 4; c++) { const y0 = c * 16, off = [0, 19, 7, 27][c], w = [30, 26, 34, 22][c];
    for (let jj = 0; jj < 16; jj++) for (let x = 0; x < S; x++) { const y = y0 + jj, kx = wrap(x + off, S) % w, k = Math.floor(wrap(x + off, S) / w), b = 2.6 + (h3(k, c, 141) < 0.35 ? -0.5 : h3(k, c, 141) > 0.8 ? 0.4 : 0); let t = b;
      if (jj === 0) t = 5; else if (jj === 1) t = 3.8; else if (jj === 13) t = b - 0.6; else if (jj === 14) t = 0.6; else if (jj === 15) t = 4.6;    // the weathering (lit, astride the bed line), the face, its foot
      if (kx === 0 && jj > 1 && jj < 14) t = 0.4; else if (kx === w - 1 && jj > 1 && jj < 14) t += 0.6; else if (kx === 1 && jj > 1 && jj < 14) t -= 0.4;
      if (jj >= 10 && jj <= 12 && ((x * 7 + jj * 3 + c) % 9 < 2) && kx > 2 && kx < w - 2) t -= 0.7;                                // the pecked band at the foot
      T(im, x, y, PL, t); } }
  for (const [x, y] of [[12, 17], [44, 49]]) chip(im, x, y, PL, 3.4, 3);
  return roll(im, 0, 0);
}

export const ITEMS = [
  { k: 'mr_slate_skin', title: 'Slate-hung tower skin: lozenge slates hung on point', kind: 'wall', paint: slateSkin },
  { k: 'mr_tumbling', title: 'Tumbling-block marquetry floor: three-stone cubes between bronze fillets', kind: 'floor', paint: tumbling },
  { k: 'mr_ward_circle', title: 'Ward-circle frieze floor: a brass-ringed ward circle every 128', kind: 'floor', paint: wardCircle },
  { k: 'mr_glyph_threshold', title: 'Glyph-cut threshold slabs', kind: 'floor', paint: glyphThreshold },
  { k: 'mr_plinth_flags', title: 'Stepped plinth flags of the Rise', kind: 'floor', paint: plinthFlags },
];
