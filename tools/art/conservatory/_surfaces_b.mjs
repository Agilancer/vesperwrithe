// Thorn Conservatory surfaces, part B (SURF builder): walls 6..11 (flue wall, pulhamite fernery, cast-iron fret spandrels, staging,
// nettle-and-bramble mass, Wardian case shelving). Roster: _surfaces_a.mjs. Kit: _surfaces_kit.mjs.
import { P, G, T, E, h3, glyph, rect, line, lift, mkI, wrap, idx, roll, field, stem, cane, briarLeaf, frond, nettle, pane, crack, run, flaky, ironPaint,
  barV, barH, bolt, weep, brick, pipeH, blot, shade, despeckle, lay, shelvesOf, boards, grow, roseLeaf, paneT, WP, LF, GR, VG, FL, BN, FB, IR, RU, FS, BK, RT, WD, EA, MO, IC, SK, DP, RB, GM, ST, DT } from './_surfaces_kit.mjs';

// 6. flue wall (256): the stove house's flue in dark handmade brick, 8 px courses in English garden-wall bond (three stretcher courses to
// a header course); the headers' flared ends burnt blue-grey in clusters, some header courses nearly all blue, some hardly any, so the
// blue gathers in patches and runs along courses; the brick plum and brown, creased by the mould, weathered by height: sooted brown high
// up where the stove's heat drove the smoke, plain through the middle, damp-dark low; lime bloom in short uneven tide-lines where the damp
// rose and dried, the brick dark under the lower runs; the lowest courses spalled, faces blown off to the raw body, joints raked out; two
// bracket scars (bolt holes and rust runs) where a pipe once ran. No pipes and no soot door in the fill (sw_pipe_run, ex_stove_scorch)
const mix = (h) => { h ^= h >>> 16; h = Math.imul(h, 0x7feb352d); h ^= h >>> 15; h = Math.imul(h, 0x846ca68b); h ^= h >>> 16; return h >>> 0; };
function flueWall() {
  const S = 256, im = mkI(S, FS, 1), J = new Set(), BR = new Map(), rh = (a, b, sd) => mix(mix(mix(a ^ Math.imul(sd, 0x9e3779b9)) ^ b) + sd) / 4294967296;   // a full mix: no diagonals down the bond
  // the share of blue headers in each header course (some nearly all, some hardly any), and the soot by height (high), the damp (low)
  const BLUE = [0.8, 0.2, 0.55, 0.05, 0.9, 0.35, 0.65, 0.12], sootAt = (y) => Math.max(0, 1 - y / 110), dampAt = (y) => Math.max(0, (y - 190) / 66);
  for (let r = 0; r < S / 8; r++) { const hdr = r % 4 === 3, L = hdr ? 8 : 16, off = hdr ? 4 : (r % 2) * 8;
    for (let j = 0; j < 8; j++) for (let x = 0; x < S; x++) { const y = r * 8 + j, xx = wrap(x - off, S), n = Math.floor(xx / L), kx = xx % L;
      if (j === 7 || kx === L - 1) { J.add(y * S + x); T(im, x, y, GM, 0); continue; }
      const v = rh(n, r, 611); BR.set(y * S + x, [n, r, kx, j, L]);
      const by = r * 8 + 4, run = rh(Math.floor((n + r * 5) / 4), r, 618), zf = 0.4 * (rh(n, r, 619) - 0.5);
      let R = FS, b = 2;
      if (hdr) { if (run * 0.75 + v * 0.25 < BLUE[(r >> 2) % 8]) { R = IR; b = 1.6 + (v > 0.6 ? 0.4 : 0); } else b = v > 0.8 ? 2.4 : 1.8; }   // flared headers, in runs along the course
      else if (sootAt(by) + zf > 0.45 + v * 0.3) { R = BK; b = 2.4 + (v > 0.7 ? 0.5 : 0); }                                           // sooted brown, high up
      else if (dampAt(by) + zf > 0.3 + v * 0.5) b = 1.3;                                                                               // damp-dark, low
      else b = v > 0.86 ? 2.5 : v < 0.2 ? 1.6 : 2;                                                                                     // plain brick
      let t = b; if (j === 0) t += 0.8; else if (j === 6) t -= 0.7; if (kx === L - 2) t += 0.5; else if (kx === 0) t -= 0.4;
      if (!hdr && j > 1 && j < 6 && kx > 0 && kx < L - 3 && h3(Math.floor((xx + n) / 3), y, 613) < 0.07) t -= 0.8;                               // mould creases, 3 px
      T(im, x, y, R, t); } }
  const isJ = (x, y) => J.has(wrap(y, S) * S + wrap(x, S));
  // the tide-lines: salt bloom dried where the damp stopped, in short uneven runs (10..42 px, gaps between), each run at its own height and
  // drifting, its crust thickest in the middle; the lower runs with the damp brick dark under them
  const tide = (y0, seed, damp) => { const x0 = Math.floor(h3(0, 0, seed) * 24); let x = x0;
    while (x < x0 + S - 16) { const len = Math.min(10 + Math.floor(h3(x, 1, seed) * 33), x0 + S - 6 - x), gap = 5 + Math.floor(h3(x, 2, seed) * 28), base = y0 + Math.round((h3(x, 3, seed) - 0.5) * 10), sl = (h3(x, 4, seed) - 0.5) * 0.16;
      for (let i = 0; i < len; i++) { const xx = x + i, ty = base + Math.round(sl * i + (h3(xx >> 3, 5, seed) < 0.3 ? 1 : 0)), tp = Math.sin(Math.PI * (i + 0.5) / len);
        for (let q = 0; q < 7; q++) { const y = ty + q, k = wrap(y, S) * S + wrap(xx, S), br = BR.get(k);
          if (!br) { if (q < 2 && tp > 0.3) T(im, xx, y, WP, q ? 0.6 : 1); continue; }                                                         // the joint at the line
          const dep = Math.max(1, Math.round((1 + h3(br[0], br[1] + y0, 619) * 4) * (0.4 + 0.6 * tp)));                                // each brick's crust 1..5 deep
          if (q < dep - 1) T(im, xx, y, WP, q === 0 ? (tp > 0.5 && h3(br[0], br[1], 620) < 0.5 ? 2 : 1.4) : 0.8); else if (q === dep - 1) lift(im, xx, y, 1); }
        if (damp) { const dd = Math.round((4 + 12 * h3(xx >> 2, 7, seed)) * Math.sqrt(tp)); for (let y = ty + 6; y < ty + 6 + dd; y++) if (!isJ(xx, y)) lift(im, xx, y, -1); } }
      x += len + gap; } };
  tide(138, 631, false); tide(194, 632, true);
  // the lowest courses spalled: faces blown off to the raw body (lit on the hollow's lower-left wall, dark under its upper-right rim),
  // the joints raked out round them
  for (let y = 224; y < 256; y++) for (let x = 0; x < S; x++) if (isJ(x, y) && h3(Math.floor(x / 3), Math.floor(y / 8), 621) < 0.5) T(im, x, y, EA, 1);
  const holes = new Set();
  for (const [key, [n, r, kx, j, L]] of BR) { if (r < 27 || r > 30 || h3(n, r, 622) > 0.34) continue; const cx = 3 + h3(n, r, 623) * (L - 7), cy = 2 + h3(n, r, 624) * 2.5, rx = Math.min(L / 2 - 1, 2.5 + h3(n, r, 625) * 4), ry = 1.8 + h3(n, r, 626) * 1.4;
    if (((kx - cx) / rx) ** 2 + ((j - cy) / ry) ** 2 < 1 && j < 7) holes.add(key); }
  for (const key of holes) { const x = key % S, y = Math.floor(key / S), inH = (X, Y) => holes.has(wrap(Y, S) * S + wrap(X, S));
    const rimTop = !inH(x, y - 1) || !inH(x + 1, y), rimLow = !inH(x, y + 1) || !inH(x - 1, y);
    T(im, x, y, FS, rimTop && !rimLow ? 0.6 : rimLow && !rimTop ? 3 : 2.2 + (h3(Math.floor(x / 2), y, 627) < 0.3 ? -0.6 : 0)); }
  // the scars of a pipe run taken down: a pair of bolt holes and the rust run down from each bracket
  for (const [x, y] of [[38, 108], [118, 108]]) { for (const yy of [y, y + 14]) glyph(im, x, yy, 'ab|bb', { a: idx(EA, 1), b: idx(EA, 0) }); weep(im, x, y + 2, 9, 2); weep(im, x, y + 16, 15, 2); }
  return despeckle(im);
}

// 7. pulhamite fernery (256): artificial rockwork, cement cast and tooled to look like sandstone, a cool grey render gone dark in the
// damp, ochre only along the lit lips: beds that thicken, thin and pinch out irregularly (each bed edge its own path through control
// points at uneven steps, so no bed runs parallel to the next), two faults that step a run of beds down and back; each bed lit only
// along its rounded top, its face cool in shadow under the bulge, a black undercut under its overhang; sparse chisel strokes, crooked
// joints between the cast blocks, moss in a few clumps on the ledges (the ferns are props: they come from the extras)
function pulhamite() {
  const S = 256, im = mkI(S, GM, 0), CR = E.creamH;
  const smooth = (u) => u * u * (3 - 2 * u);
  // a bed edge: base row, swing, seed; control points at uneven steps (18..70 px), eased between, closed round the tile
  const edge = (base, amp, seed) => { const pts = []; for (let x = Math.floor(h3(0, 9, seed) * 12); x < S - 12; ) { pts.push([x, (h3(x, 1, seed) - 0.5) * 2 * amp]); x += 18 + Math.floor(h3(x, 2, seed) * 52); }
    pts.push([pts[0][0] + S, pts[0][1]]); const out = [];
    for (let x = 0; x < S; x++) { const xx = x < pts[0][0] ? x + S : x; let k = 0; while (pts[k + 1][0] <= xx) k++; const [xa, ya] = pts[k], [xb, yb] = pts[k + 1];
      out.push(base + ya + (yb - ya) * smooth((xx - xa) / (xb - xa))); } return out; };
  const BASE = [[0, 7, 1], [24, 11, 2], [37, 9, 3], [72, 12, 4], [88, 10, 5], [124, 11, 6], [150, 14, 7], [172, 12, 8], [210, 15, 9]];
  const IF = BASE.map(([b, a, sd]) => edge(b, a, 760 + sd));
  // one fault steps beds 2..5 down by 4 (its plane leans); further on they bend back up over a broad flexure
  const FX = (y) => 73 + Math.round((y - 90) * 0.18), flex = (x, y) => x < FX(y) ? 0 : x < 170 ? 4 : x < 214 ? 4 * (1 - smooth((x - 170) / 44)) : 0;
  const yOf = (i, x) => { x = wrap(x, S); let y = IF[i % IF.length][x] + (i >= IF.length ? S : 0); if (i >= 2 && i <= 5) y += flex(x, Math.round(y)); return Math.round(y); };
  const NB = IF.length;
  for (let x = 0; x < S; x++) { let prev = yOf(0, x);
    for (let k = 0; k < NB; k++) { const y0 = prev, y1 = Math.max(y0, yOf(k + 1, x)), h = y1 - y0; prev = y1; if (h <= 0) continue;
      const ochre = h3(Math.floor((x + k * 37) / 23), k, 771) < 0.35;
      for (let y = y0; y < y1; y++) { const j = y - y0, v = j / h; let R = GM, t = 0;
        if (h < 4) { R = j === 0 ? WP : ST; t = j === 0 ? 0 : 1; }
        else if (j === 0) { R = ochre ? CR : WP; t = ochre ? 0.5 : 0.7; }
        else if (j === 1 || v < 0.3) { R = WP; t = 0; }
        else if (v > 0.84) { R = ST; t = 1; }
        else if (v > 0.64) { R = ST; t = 2.4; }
        T(im, x, y, R, t); }
      if (h >= 4) { T(im, x, y1 - 1, EA, 0); if (h > 9) T(im, x, y1 - 2, EA, 1); } } }                                      // the undercut
  // the fault: a dark crooked crack down the stepped beds, its east lip lit
  { let x = FX(yOf(2, 73)); for (let y = yOf(2, 73) - 1; y < yOf(6, 80) + 1; y++) { if (h3(y >> 1, 0, 772) < 0.3) x += h3(y, 1, 772) < 0.6 ? 1 : -1; x = Math.max(FX(y) - 2, Math.min(FX(y) + 1, x)); T(im, x, y, EA, 0); T(im, x + 1, y, EA, 0); T(im, x + 2, y, WP, 0); } }
  // the joints between the cast blocks: one or two crooked cracks in a bed, at uneven places, wandering a step at a time
  for (let k = 0; k < NB; k++) for (let n = 0; n < 2; n++) { if (h3(k, n, 773) < 0.3) continue; let x = Math.floor(h3(k, n + 4, 773) * S); const xm = x;
    for (let y = yOf(k, xm) + 2; y < yOf(k + 1, xm) - 2; y++) { if (h3(y >> 1, k * 3 + n, 774) < 0.5) x += h3(y, n, 775) < 0.5 ? -1 : 1; T(im, x, y, EA, 0); T(im, x + 1, y, ST, 1); } }
  // the tooling: sparse chisel strokes in the mid-face, a dark groove with its lower lip lit
  for (let k = 0; k < 90; k++) { const x = Math.floor(h3(k, 1, 705) * S), y = Math.floor(h3(k, 2, 705) * S); if (G(im, x, y) !== idx(GM, 0) || G(im, x + 4, y + 1) !== idx(GM, 0) || G(im, x, y + 1) !== idx(GM, 0)) continue;
    glyph(im, x, y, k % 3 ? 'aab|.cc' : 'aaab|..cc', { a: idx(ST, 1), b: idx(EA, 1), c: idx(WP, 0) }); }
  // moss in a few cushions on the ledges (the lit tops), 7..13 px long, a lit crown
  for (let k = 0; k < NB; k++) { if (h3(k, 0, 704) < 0.4) continue; const x0 = Math.floor(h3(k, 2, 704) * S), w = 7 + Math.floor(h3(k, 3, 704) * 7);
    for (let i = 0; i < w; i++) { const x = x0 + i, y = yOf(k, x); if (yOf(k + 1, x) - y < 6) continue; const u = (i + 0.5) / w, d = Math.round(1 + 2 * Math.sin(u * Math.PI));
      for (let j = 0; j < d; j++) T(im, x, y - j, GR, j === d - 1 ? (u > 0.5 ? 2.4 : 2) : 1.6); T(im, x, y + 1, GR, 1.2); } }
  return despeckle(im);
}

// 8. cast-iron fret spandrels (256): an arcade of slim cast-iron columns (fluted shafts, a curled-leaf capital, an abacus) carrying a
// lattice girder; between column and girder a quadrant spandrel of pierced leaf-and-tendril fretwork (C-scrolls, tendrils, small leaves)
// in an arched frame, the night glass showing through; under the girder at one bay's crown a small cast bell (the castle's device), at the
// other a leaf boss; the glazing recessed behind, dark
function fretSpandrel() {
  const S = 256, im = mkI(S, LF, 0), XS = []; for (let x = 0; x < S; x += 21.33) XS.push(Math.round(x));
  // the glazing behind, a step darker than the walls of glass
  for (let b = 0; b < XS.length; b++) { const x0 = XS[b] + 3, x1 = (XS[b + 1] ?? S) - 1; for (let q = 0; q < 6; q++) { const y0 = Math.round((q * S) / 6) - 20 + (b % 2) * 5, y1 = Math.round(((q + 1) * S) / 6) - 20 + (b % 2) * 5;
    paneT(im, x0, y0, x1 - x0, y1 - y0 - 1, b * 7 + q + 801, { dim: 0.4 }); for (let i = x0; i < x1; i++) T(im, i, y1 - 1, GM, 0); } }                                        // the panes carry the moon; grime in each lap
  for (const x of XS) barV(im, x, 0, S, 3, 802, { lit: 0, flake: 0.08 }); shade(im, 0, 0, S, S, -1);
  const PAINT = (R, t) => [R, t], put = (x, y, u, st) => { const [R, t] = ironPaint(u, st); T(im, x, y, R, t); };
  // the girder: top and bottom flanges and a lattice of diagonals between them (rows 6..30)
  const GT = 6, GB = 26;
  for (let x = 0; x < S; x++) { for (let j = 0; j < 4; j++) put(x, GT + j, j === 0 ? 1 : j === 3 ? -1 : 0, flaky(x, GT + j, 803, 0.06, false)); for (let j = 0; j < 4; j++) put(x, GB + j, j === 0 ? 1 : j === 3 ? -1 : 0, flaky(x, GB + j, 804, 0.06, false)); }
  for (let x0 = 0; x0 < S; x0 += 16) for (let j = 0; j < GB - GT - 4; j++) { const y = GT + 4 + j, d = Math.round((j / (GB - GT - 4)) * 16); for (const [x, u] of [[x0 + d, 0], [x0 + d + 1, 1], [x0 + 16 - d, -1], [x0 + 15 - d, 0]]) put(x, y, u, 0); }
  // the columns, at 0 and 128: a fluted shaft 8 wide, the capital, the abacus under the girder
  for (const cx of [0, 128]) {
    for (let y = GB + 4; y < S; y++) for (let i = -4; i < 4; i++) { const u = (i + 0.5) / 4, flute = i === -2 || i === 1; put(cx + i, y, flute ? -1 : u > 0.5 ? 1 : u, flaky(cx + i, y, 805 + cx, 0.08, true)); if (flute && h3(i, Math.floor(y / 6), 806) < 0.7) T(im, cx + i, y, GM, 0); }
    for (let j = 0; j < 4; j++) for (let i = -8; i < 8; i++) put(cx + i, GB + 4 + j, j === 0 ? 1 : i === 7 ? 1 : j === 3 ? -1 : 0, 0);                                                        // the abacus
    for (let j = 0; j < 14; j++) { const w = Math.round(4 + 4 * Math.pow(1 - j / 14, 1.6)); for (let i = -w; i < w; i++) { const u = (i + 0.5) / w, curl = j < 5 && Math.abs(Math.abs(i) - w + 1) < 1.5; put(cx + i, GB + 8 + j, curl ? (i > 0 ? 1 : -1) : u > 0.4 ? 1 : u < -0.6 ? -1 : 0, 0); }
      if (j < 12 && j % 4 === 1) for (const sd of [-1, 1]) T(im, cx + sd * Math.round(2 + 2 * Math.pow(1 - j / 14, 1.6)) - (sd < 0 ? 1 : 0), GB + 8 + j, GM, 0); }                                         // the leaves' midribs
    for (let j = 0; j < 3; j++) for (let i = -5; i < 5; i++) put(cx + i, GB + 22 + j, j === 0 ? 1 : 0, 0);                                                                                     // the astragal
  }
  // the spandrels: an arched frame from the column (at y 98) to the girder (34 out), filled with pierced fretwork
  const R0 = 64, scroll = (cx, cy, r0, a0, turns, dir, w = 2) => { const pts = []; for (let t = 0; t <= turns * 6.2832; t += 0.25) { const r = r0 * Math.exp(-0.22 * t); pts.push([cx + Math.cos(a0 + dir * t) * r, cy + Math.sin(a0 + dir * t) * r]); }
    stem(im, pts, w, WP, 0.4, { tone: (t, u, side) => (side > 0 ? 1 : 0) }); };
  for (const cx of [0, 128]) for (const sd of [-1, 1]) { const ox = cx + sd * 4, oy = GB + 4 + R0;
    // the frame: a quarter circle from the column face up to the girder
    for (let a = 0; a <= 1.5708; a += 0.01) for (let q = 0; q < 3; q++) { const r = R0 - q, x = Math.round(ox + sd * (R0 - Math.cos(a) * r)), y = Math.round(oy - Math.sin(a) * r); if (G(im, x, y) === undefined) continue; T(im, x, y, q === 0 ? GM : WP, q === 0 ? 0 : q === 1 ? (sd > 0 ? 1 : 0.4) : 0); }
    // the fretwork: a big C-scroll, its counter-scroll, a tendril and three leaves
    const fx = (d) => ox + sd * d;
    scroll(fx(18), GB + 24, 12, sd > 0 ? 3.6 : -0.5, 1.4, sd, 2);
    scroll(fx(40), GB + 14, 7, sd > 0 ? 0.4 : 2.7, 1.2, -sd, 2);
    stem(im, [[fx(6), GB + 46], [fx(12), GB + 36], [fx(22), GB + 36], [fx(30), GB + 26], [fx(48), GB + 22]], 2, WP, 0.4, { tone: (t, u, side) => (side > 0 ? 1 : 0) });
    for (const [d, y, a] of [[10, GB + 54, -1.2], [28, GB + 40, -0.4], [52, GB + 8, 0.2]]) { const ang = sd > 0 ? a : Math.PI - a; for (let s = 0; s < 6; s++) for (let q = -1; q <= 1; q++) { const ww = Math.round(1.6 * Math.sin((s / 6) * Math.PI)); if (Math.abs(q) > ww) continue; const X = Math.round(fx(d) + Math.cos(ang) * s - Math.sin(ang) * q), Y = Math.round(y + Math.sin(ang) * s + Math.cos(ang) * q); T(im, X, Y, q < 0 ? WP : GM, q < 0 ? 1 : q === 0 ? 0.6 : 0); } }
  }
  // under the girder at each bay's crown: a cast bell (the device) at one, a leaf boss at the other
  const bell = (cx, y) => glyph(im, cx - 4, y, '...ab....|...cd....|..ceeef..|..ceeef..|.ceeeeef.|.ceegeef.|ceeeeeeef|hhhhhhhhi|...jk....', { a: idx(GM, 0), b: idx(WP, 1), c: idx(GM, 0), d: idx(WP, 0), e: idx(WP, 0), f: idx(WP, 1), g: idx(GM, 0), h: idx(GM, 0), i: idx(WP, 0), j: idx(IR, 1), k: idx(IR, 3) });
  bell(64, GB + 4); glyph(im, 188, GB + 4, '.abc.|abbbc|.dbe.|..d..', { a: idx(GM, 0), b: idx(WP, 0), c: idx(WP, 1), d: idx(GM, 0), e: idx(WP, 1) });
  return roll(im, 60, 0);                                                                  // the seam in a pane, not down a column
}

// 9. staging wall (256): the potting shed's back of dark tongue-and-groove boarding; slatted staging in two bays whose tiers are staggered
// (slat ends over a bearer, the bearer on a knee brace to the post at each end); on the tiers groups and gaps: seed trays with rows of
// seedlings, thumb pots of cuttings in twos and threes, pale plant labels, a pan of pricked-out seedlings, a pot set upside down to dry;
// a riddle sieve hung on a nail where a tier leaves the wall bare
function stagingWall() {
  const S = 256, im = mkI(S, WD, 0), BX = boards(S, 9);
  for (let b = 0; b < BX.length - 1; b++) { const x0 = BX[b], w = BX[b + 1] - x0;
    for (let y = 0; y < S; y++) for (let i = 0; i < w; i++) T(im, x0 + i, y, WD, i === 0 ? 0 : i === 1 ? 1.4 : i === w - 1 ? 0.4 : 0.9 + (h3(b, Math.floor((y + b * 17) / 48), 901) < 0.3 ? -0.4 : 0)); }
  const sprouts = (x0, y, n, s) => { for (let i = 0; i < n; i++) { const x = x0 + i * 2 + (i % 2), hh = 1 + Math.floor(h3(x, y + s, 903) * 3); for (let j = 0; j < hh; j++) T(im, x, y - j, GR, 3); T(im, x - 1, y - hh, GR, 3.6); T(im, x + 1, y - hh, GR, 4); } };
  const tray = (x, yb, w, s) => { for (let i = 0; i < w; i++) { T(im, x + i, yb - 5, WD, 3.6); for (let j = 4; j >= 1; j--) T(im, x + i, yb - j, WD, i === w - 1 ? 3 : i === 0 ? 1.6 : 2.4); T(im, x + i, yb - 6, DT, 1); }
    if (h3(x, s, 904) < 0.8) sprouts(x + 2, yb - 7, Math.floor((w - 4) / 2) - (h3(x, s, 905) < 0.4 ? Math.floor((w - 4) / 5) : 0), s); };     // one tray only half sown
  const tpot = (cx, yb, v, s) => { for (let j = 0; j < 9; j++) { const w = j < 2 ? 8 : Math.round(7 - (j - 2) * 0.4), xs = Math.round(cx - w / 2); for (let i = 0; i < w; i++) T(im, xs + i, yb - 9 + j, FS, 3 + (v > 0.6 ? 0.5 : 0) + (i === w - 1 ? 0.8 : i === 0 ? -1 : 0) + (j === 0 ? 1 : 0)); }
    const tall = 4 + Math.floor(h3(cx, s, 906) * 6); stem(im, [[cx, yb - 9], [cx + 1, yb - 9 - tall / 2], [cx, yb - 9 - tall]], 1, GR, 2);
    for (let q = 0; q < 2 + (tall > 6 ? 1 : 0); q++) { const a = (q + Math.floor(v * 2)) % 2 ? 1 : -1; glyph(im, cx + (a < 0 ? -4 : 1), yb - 11 - q * 3 - (tall > 6 ? 1 : 0), a < 0 ? 'ab.|.bc' : '.ba|cb.', { a: idx(GR, 3.4), b: idx(GR, 2.6), c: idx(LF, 2) }); } };
  const upturned = (cx, yb, v) => { for (let j = 0; j < 9; j++) { const w = j > 6 ? 8 : Math.round(5 + j * 0.4), xs = Math.round(cx - w / 2); for (let i = 0; i < w; i++) T(im, xs + i, yb - 9 + j, FS, 2.6 + (v > 0.6 ? 0.5 : 0) + (i === w - 1 ? 0.8 : i === 0 ? -1 : 0) + (j === 0 ? 0.8 : 0)); } T(im, cx, yb - 9, EA, 0); };
  const pan = (x, yb, w, s) => { for (let j = 0; j < 4; j++) for (let i = j > 1 ? 1 : 0; i < w - (j > 1 ? 1 : 0); i++) T(im, x + i, yb - 4 + j, FS, (j === 0 ? 4 : 3) + (i >= w - 2 ? 0.6 : i < 2 ? -0.8 : 0)); for (let i = 1; i < w - 1; i++) T(im, x + i, yb - 5, DT, 1); sprouts(x + 2, yb - 6, Math.floor((w - 4) / 2), s + 7); };
  const label = (x, yb, h) => { for (let j = 0; j < h; j++) T(im, x, yb - j, GM, j === h - 1 ? 2.4 : 1.8); };
  const sieve = (cx, cy) => { for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > 9.2) continue; const l = (x - y) / 12;
      if (d > 7.4) T(im, cx + x, cy + y, WD, 2.6 + (l > 0.3 ? 1 : l < -0.3 ? -0.8 : 0)); else if ((wrap(x + y + 40, 3) === 0 || wrap(x - y + 40, 3) === 0)) T(im, cx + x, cy + y, IR, 2 + (l > 0.2 ? 0.6 : 0)); else lift(im, cx + x, cy + y, -1); }
    glyph(im, cx - 1, cy - 12, 'ab|.b', { a: idx(IR, 3), b: idx(IR, 1.6) }); };
  const BAYS = [{ x0: 4, x1: 132, ys: [44, 98, 176, 236] }, { x0: 136, x1: 256, ys: [20, 88, 140, 206] }];
  for (const px of [0, 132]) for (let y = 0; y < S; y++) for (let i = 0; i < 4; i++) T(im, px + i, y, WD, i === 3 ? 2.8 : i === 0 ? 1 : 2);                               // the posts
  let hung = false;
  BAYS.forEach(({ x0, x1, ys }, bi) => shelvesOf(ys, S, 8).forEach(({ y: sy, clear }, si) => {
    for (let x = x0; x < x1; x++) { const k = wrap(x - x0, 5); if (k < 3) { T(im, x, sy, WD, k === 2 ? 4 : 3.4); T(im, x, sy + 1, WD, k === 2 ? 3.2 : 2.6); T(im, x, sy + 2, WD, 2); }
      for (let j = 3; j < 8; j++) T(im, x, sy + j, WD, j === 3 ? 3.4 : j === 7 ? 1 : 2.4); }
    for (const [px, d] of [[x0, 1], [x1 - 1, -1]]) for (let s = 0; s < 16; s++) for (let i = 0; i < 3; i++) T(im, px + d * (s + i), sy + 8 + 15 - s, WD, i === (d > 0 ? 0 : 2) ? 2.8 : i === 1 ? 2 : 1);   // the knee braces
    const seed = 920 + bi * 10 + si;
    lay(x0, x1, seed, (k, v, room) => { const v2 = h3(k, seed, 907);
      if (v2 < 0.32 && room >= 16) { const w = Math.min(room, 16 + Math.floor(v * 14)); return { w, draw: (x) => tray(x, sy, w, seed + k) }; }
      if (v2 < 0.56) { const n = 1 + Math.floor(v * 3), w = n * 9; return { w, draw: (x) => { for (let i = 0; i < n; i++) tpot(x + 4 + i * 9, sy, h3(i, seed + k, 908), seed + i); if (h3(k, seed, 909) < 0.6) label(x + 9 * n - 1, sy - 9, 5); } }; }
      if (v2 < 0.72) { const w = 13 + Math.floor(v * 5); return { w, draw: (x) => { pan(x, sy, w, seed + k); label(x + 3, sy - 6, 4); } }; }
      if (v2 < 0.88 || hung || clear < 44 || room < 24) return { w: 8, draw: (x) => upturned(x + 4, sy, v) };
      hung = true; return { w: 22, draw: (x) => sieve(x + 11, sy - Math.round(clear / 2) - 4) }; });
  }));
  return im;
}

// 10. nettle-and-bramble mass (128): a hedge gone wild: the deep gaps black-green; behind, bramble in silhouette; through it grey-green nettles
// on square stems, their toothed leaves in opposite pairs, tassels of flower hanging from the axils; in front, arching bramble canes (dark
// purple-red, thorned) with three-leaflet leaves, a few hard green and black berries
function nettleBramble() {
  const S = 128, im = mkI(S, LF, 0), f = field(1001, S, 5, 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = f(x, y); T(im, x, y, LF, v > 0.25 ? 1.6 : v > -0.2 ? 1 : 0.4); }
  // the back: bramble and leaves in silhouette
  for (const pts of [[[-10, 40], [30, 20], [70, 30], [110, 14], [140, 22]], [[-6, 100], [36, 84], [80, 96], [122, 80], [140, 86]], [[10, 70], [40, 56], [72, 66]]]) stem(im, pts, 2, BK, 2, { tone: (t, u, side) => (side > 0 ? 2.4 : 1.4) });
  for (let k = 0; k < 40; k++) { const x = Math.floor(h3(k, 1, 1002) * S), y = Math.floor(h3(k, 2, 1002) * S); briarLeaf(im, x, y, h3(k, 3, 1002) * 6.28, 0.6, 5); }
  // the nettles, rooted all down the tile (it repeats), each to its own height
  for (let k = 0; k < 14; k++) { const x = Math.floor((k / 14) * S + h3(k, 4, 1003) * 6), y0 = Math.floor(h3(k, 5, 1003) * S), h = 34 + Math.floor(h3(k, 6, 1003) * 40); nettle(im, x, y0, h, k, { b: k % 3 === 0 ? 1 : 1.5 }); }
  // the bramble in front: arching canes with leaves of three leaflets, berries hard and dark
  const bleaf = (x, y, a) => { for (const [da, s] of [[0, 4.5], [-1.1, 3.6], [1.1, 3.6]]) { const aa = a + da, cx = x + Math.cos(aa) * s, cy = y + Math.sin(aa) * s;
      for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const px = i - (cx - Math.round(cx)), py = j - (cy - Math.round(cy)), sx = px * Math.cos(aa) + py * Math.sin(aa), ty = -px * Math.sin(aa) + py * Math.cos(aa);
        if ((sx * sx) / 6.5 + (ty * ty) / 2.6 > 1) continue; const l = px * 0.7 - py * 0.7, tooth = Math.abs(ty) > 1.2 && wrap(Math.round(sx * 2), 2) === 0; T(im, Math.round(cx) + i, Math.round(cy) + j, l > 0.4 ? GR : l < -0.6 ? LF : GR, (l > 0.4 ? 3 : l < -0.6 ? 2.4 : 2.4) - (tooth ? 0.6 : 0)); } } };
  for (const [pts, seed, w0] of [[[[-10, 72], [2, 58], [16, 46], [32, 39], [46, 40], [57, 47], [65, 58], [69, 70], [70, 78]], 1, 3.2], [[[70, 134], [75, 120], [84, 108], [98, 101], [112, 102], [120, 108], [124, 117]], 2, 2.8], [[[94, 52], [101, 38], [112, 28], [124, 23], [134, 25], [140, 31]], 3, 2.4]]) {
    const { S: SP } = grow(im, pts, { seed: 50 + seed, w0 });
    for (let i = 1; i < 5; i++) { const p = SP[Math.floor((i / 5.5) * (SP.length - 1))]; bleaf(Math.round(p.x), Math.round(p.y) + 1, Math.atan2(p.ty, p.tx) + (i % 2 ? -1.2 : 1.2)); }
    const q = SP[Math.floor(SP.length * 0.5)]; glyph(im, Math.round(q.x) + 2, Math.round(q.y) + 3, '.ab|acb|.c.', { a: idx(DP, 1), b: idx(DP, 3), c: idx(DP, 0) }); }
  return im;
}

// 11. Wardian case shelving (256): the orchid house's back (dark glazing, recessed) with angle-iron shelves in two bays whose shelves are
// staggered (an iron standard between the bays, a fret bracket under each shelf end); on each shelf groups and gaps: Wardian cases on
// mahogany bases and zinc trays (gabled, arched, flat-topped, tall and low), a bell glass over a fern on a saucer, a fern in a pot with no
// case, a bare zinc tray; iron frames lit up-right, the glass fogged at the top with runs through it, ferns inside, one pane gone from a
// case (the fern crisp through the hole)
function wardianShelves() {
  const S = 256, im = mkI(S, LF, 0), XS = boards(S, 21);
  for (let b = 0; b < XS.length - 1; b++) { const x0 = XS[b] + 3, x1 = XS[b + 1]; for (let q = 0; q < 8; q++) pane(im, x0, q * 32 + (b % 3) * 7, x1 - x0, 32, 'dark', b * 8 + q); barV(im, x0 - 3, 0, S, 3, 1101 + b, { lit: 0 }); }
  shade(im, 0, 0, S, S, -1);
  const caseAt = (x0, yb, w, h, roof, seed, hole) => {
    // mahogany base and zinc tray
    for (let i = 0; i < w; i++) { for (let j = 1; j <= 5; j++) T(im, x0 + i, yb - j, WD, j === 5 ? 3.6 : i === w - 1 ? 3 : i === 0 ? 1.4 : 2.4); T(im, x0 + i, yb - 6, IR, 3); T(im, x0 + i, yb - 7, IR, 2); }
    const gy = yb - 7, top = gy - h, inside = (x, y) => x > x0 && x < x0 + w - 1 && y < gy && (roof === 'arch' ? (y >= top || Math.hypot(x + 0.5 - (x0 + w / 2), y + 0.5 - top) < w / 2 - 1) : roof === 'gable' ? y >= top - Math.round((w / 2 - Math.abs(x + 0.5 - (x0 + w / 2))) * 0.6) + 1 : y >= top);
    // the fern inside, then the glass over it (fogged above, clearer below, runs), the frame over all
    const ferns = []; for (let k = 0; k < 4; k++) { const a = -2.6 + k * 0.6, len = h * 0.7 + h3(k, seed, 1102) * 6, pts = []; for (let s = 0; s <= len; s += 3) { const aa = a + (s / len) * (a < -1.6 ? -0.5 : 0.5); pts.push([x0 + w / 2 + Math.cos(aa) * s, gy - 1 + Math.sin(aa) * s + (s * s) / 60]); } ferns.push(pts); }
    const tmp = new Map(); for (let y = top - w; y < gy; y++) for (let x = x0; x < x0 + w; x++) if (inside(x, y)) { tmp.set(x + ',' + y, 1); T(im, x, y, LF, 1); }
    for (const pts of ferns) frond(im, pts, GR, 2.6, { len: 4, pitch: 2 });
    for (const k of tmp.keys()) { const [x, y] = k.split(',').map(Number); const hx = hole && x > hole[0] && x < hole[0] + hole[2] && y > hole[1] && y < hole[1] + hole[3]; if (hx) continue; const fog = y < top + h * 0.45;
      const c = G(im, x, y), was = c === idx(LF, 1); if (fog) T(im, x, y, FL, was ? 0.7 : 1.4); else if (!was) lift(im, x, y, -1); }
    for (let r = 0; r < 3; r++) { const rx = x0 + 3 + Math.floor(h3(r, seed, 1103) * (w - 6)); for (let j = 0; j < h * 0.4; j++) if (inside(rx, top + 2 + j) && !(hole && rx > hole[0] && rx < hole[0] + hole[2])) T(im, rx, top + 2 + j, LF, 1.4); }
    // the iron frame: corner posts, a middle bar, the eaves, the roof edges, a finial
    for (let y = top - w; y < gy; y++) for (let x = x0; x < x0 + w; x++) { if (!inside(x, y) && !inside(x - 1, y) && !inside(x + 1, y) && !inside(x, y + 1) && !inside(x, y - 1)) continue; if (inside(x, y) && x !== x0 + Math.floor(w / 2) && y !== top) continue;
      const edge = !inside(x, y); T(im, x, y, IR, edge ? (x > x0 + w / 2 || y < top ? 3.4 : 2.2) : 2.6); }
    const fx = x0 + Math.floor(w / 2), fy = roof === 'gable' ? top - Math.round((w / 2) * 0.6) : roof === 'arch' ? top - Math.floor(w / 2) + 1 : top; glyph(im, fx - 1, fy - 3, '.a.|bcd|.e.', { a: idx(IR, 3), b: idx(IR, 2), c: idx(IR, 3), d: idx(IR, 4), e: idx(IR, 2) });
  };
  // a bell glass over a fern on a saucer: the dome fogged, its rim and the knob lit up-right
  const bellGlass = (x0, yb, w, h, seed) => { for (let i = 0; i < w; i++) T(im, x0 + i, yb - 1, FS, i === w - 1 ? 3.6 : i === 0 ? 2 : 3);
    const cx = x0 + w / 2, rx = w / 2 - 1, inside = (x, y) => { const u = (x + 0.5 - cx) / rx, v = (yb - 2 - y) / h; return v >= 0 && v < 1 && Math.abs(u) < Math.sqrt(1 - Math.max(0, v - 0.45) ** 2 / 0.3025) - 0.02; };
    frond(im, [[cx, yb - 2], [cx - 2, yb - 6], [cx - 4, yb - 9]], GR, 2.4, { len: 3 }); frond(im, [[cx, yb - 2], [cx + 2, yb - 7], [cx + 3, yb - 10]], GR, 2.6, { len: 3 });
    for (let y = yb - 2 - h; y < yb - 1; y++) for (let x = x0; x < x0 + w; x++) { if (!inside(x, y)) continue; const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1);
      if (edge) T(im, x, y, FL, x > cx ? 2 : 1); else if (y < yb - 2 - h * 0.55) T(im, x, y, FL, G(im, x, y) === idx(LF, 0) ? 0.7 : 1.2); }
    glyph(im, Math.round(cx) - 1, yb - 4 - h, '.a.|bcd', { a: idx(FL, 2), b: idx(FL, 1), c: idx(FL, 1.6), d: idx(FL, 2) }); };
  // a fern in a pot, no case
  const fernPot = (x0, yb, seed) => { for (let j = 0; j < 8; j++) { const w = j < 2 ? 9 : Math.round(8 - (j - 2) * 0.4), xs = x0 + Math.round((9 - w) / 2); for (let i = 0; i < w; i++) T(im, xs + i, yb - 8 + j, FS, 2.6 + (i === w - 1 ? 0.8 : i === 0 ? -1 : 0) + (j === 0 ? 1 : 0)); }
    for (const [a, len] of [[-2.6, 12], [-2, 14], [-1.2, 13], [-0.6, 11]]) { const pts = []; for (let s = 0; s <= len; s += 3) { const aa = a + (s / len) * (a < -1.6 ? -0.5 : 0.5); pts.push([x0 + 4.5 + Math.cos(aa) * s, yb - 8 + Math.sin(aa) * s + (s * s) / 55]); } frond(im, pts, GR, 2.4, { len: 3 }); } };
  const tray = (x0, yb, w) => { for (let i = 0; i < w; i++) { T(im, x0 + i, yb - 1, IR, i === w - 1 ? 3.4 : 2.6); T(im, x0 + i, yb - 2, IR, i === 0 || i === w - 1 ? 3 : 1); } };
  const BAYS = [{ x0: 3, x1: 128, ys: [58, 124, 186, 250] }, { x0: 131, x1: 256, ys: [28, 96, 150, 216] }];
  for (const px of [0, 128]) for (let y = 0; y < S; y++) for (let i = 0; i < 3; i++) T(im, px + i, y, IR, i === 2 ? 3 : i === 0 ? 1 : 2);                                   // the standards
  let holed = false;
  BAYS.forEach(({ x0, x1, ys }, bi) => shelvesOf(ys, S).forEach(({ y: sy, clear }, si) => {
    for (let x = x0; x < x1; x++) { T(im, x, sy, IR, 3.4); T(im, x, sy + 1, IR, 2.6); T(im, x, sy + 2, IR, 2); T(im, x, sy + 3, IR, 0.6); }
    for (const [bx, d] of [[x0, 1], [x1 - 2, -1]]) for (let j = 0; j < 12; j++) { T(im, bx, sy + 3 + j, IR, 2.6); T(im, bx + d, sy + 3 + j, IR, 1.4); const q = Math.round(12 - j); if (q > 1) T(im, bx + d * q, sy + 3 + j - (j > 10 ? 1 : 0), IR, 2.4); }   // a fret bracket
    const seed = 1110 + bi * 10 + si, H = clear - 4;
    lay(x0, x1, seed, (k, v, room) => { const v2 = h3(k, seed, 1104);
      if (v2 < 0.62 && room >= 18) { const roof = v < 0.4 ? 'gable' : v < 0.7 ? 'arch' : 'flat', w = Math.min(room, 18 + Math.floor(h3(k, seed, 1105) * 13)), hmax = H - 7 - (roof === 'flat' ? 4 : Math.ceil(w * 0.6)) - 3, h = Math.max(10, Math.min(hmax, 14 + Math.floor(h3(k, seed, 1106) * 18)));
        const hole = !holed && w > 22 ? (holed = true, [0, 0, 8, 10]) : null;
        return { w, draw: (x) => caseAt(x, sy, w, h, roof, seed + k, hole ? [x + 4, sy - 7 - h + 2, 8, 10] : null) }; }
      if (v2 < 0.76) { const w = 13 + Math.floor(v * 5); return { w, draw: (x) => bellGlass(x, sy, w, Math.min(H - 6, 14 + Math.floor(v * 6)), seed + k) }; }
      if (v2 < 0.9) return { w: 9, draw: (x) => fernPot(x, sy, seed + k) };
      const w = 12 + Math.floor(v * 10); return { w, draw: (x) => tray(x, sy, w) }; });
  }));
  return im;
}

export const ITEMS = [
  { k: 'cv_flue_wall', title: 'Flue wall: sooted brick in English garden-wall bond, a soot door with soot fanned up over it, lime-bloom tide-lines, spalled courses', kind: 'wall', paint: flueWall },
  { k: 'cv_pulhamite', title: 'Pulhamite fernery: cool cast-cement rockwork in beds that thicken, pinch out and fault, tooled', kind: 'wall', paint: pulhamite },
  { k: 'cv_fret_spandrel', title: 'Cast-iron fret spandrels between fluted columns, a bell at one crown', kind: 'wall', paint: fretSpandrel },
  { k: 'cv_staging_wall', title: 'Slatted staging in staggered tiers, seed trays, thumb pots and pans in groups against the potting shed boards', kind: 'wall', paint: stagingWall },
  { k: 'cv_nettle_bramble', title: 'Nettle and bramble mass', kind: 'wall', paint: nettleBramble },
  { k: 'cv_wardian_shelves', title: 'Wardian cases, bell glasses and potted ferns in groups on staggered angle-iron shelves', kind: 'wall', paint: wardianShelves },
];
