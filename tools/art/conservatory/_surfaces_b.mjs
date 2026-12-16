// Thorn Conservatory surfaces, part B (SURF builder): walls 6..11 (flue wall, pulhamite fernery, cast-iron fret spandrels, staging,
// nettle-and-bramble mass, Wardian case shelving). Roster: _surfaces_a.mjs. Kit: _surfaces_kit.mjs.
import { P, G, T, h3, glyph, rect, line, lift, mkI, wrap, idx, roll, field, stem, cane, briarLeaf, frond, nettle, pane, crack, run, flaky, ironPaint,
  barV, barH, bolt, weep, brick, pipeH, blot, shade, LF, GR, VG, FL, BN, FB, IR, RU, FS, BK, RT, WD, EA, MO, IC, SK, DP, RB, GM, ST, DT } from './_surfaces_kit.mjs';

// 6. flue wall (128): the stove house's flue in dark handmade brick, 8 px courses in garden-wall bond (three stretcher courses to a header
// course), some bricks over-burnt, lime joints gone grey; the flow and return pipes along it on cast saddle brackets bolted into the brick,
// socket joints leaded, a gate valve with its spindle and tee handle; a cast-iron soot door in the flue with soot licked up the brick over
// it; rust run down the brick under each bracket, damp green where the pipes sweat
function flueWall() {
  const S = 128, im = mkI(S, FS, 1);
  brick(im, 0, 0, S, S, { bond: 'sssh', jt: [GM, 0], pick: (n, r, v) => v < 0.18 ? [EA, 2.4] : v > 0.86 ? [FS, 2.8] : [FS, 1.8 + (v > 0.5 ? 0.4 : 0)],
    tex: (x, y, n, r, kx, j) => (j > 1 && j < 6 && kx > 1 && h3(Math.floor(x / 3), y, 601) < 0.08 ? -0.6 : 0) });
  // the soot door: a cast frame 14 x 13 on two courses, its door with a turn-button latch, soot licked up the brick above it
  const dx = 92, dy = 16;
  for (let j = 0; j < 30; j++) for (let i = -2 - Math.floor(j / 5); i < 16 + Math.floor(j / 5); i++) if (h3(Math.floor((dx + i) / 2), Math.floor((dy - 1 - j) / 2), 602) < 0.9 - j / 34) lift(im, dx + i, dy - 1 - j, -1);
  for (let j = 0; j < 13; j++) for (let i = 0; i < 14; i++) { const fr = i < 2 || i > 11 || j < 2 || j > 10; T(im, dx + i, dy + j, IR, fr ? (j === 0 || i === 13 ? 3 : i === 0 || j === 12 ? 1 : 2.2) : (i === 11 || j === 2 ? 1.2 : 1.8)); }
  glyph(im, dx + 8, dy + 5, 'ab|cd|ef', { a: idx(IR, 3), b: idx(IR, 4), c: idx(IR, 2), d: idx(IR, 3), e: idx(IR, 1), f: idx(IR, 2) });
  for (const [x, y] of [[dx + 3, dy + 3], [dx + 3, dy + 8]]) glyph(im, x, y, 'a|b', { a: idx(IR, 3), b: idx(IR, 1) });
  // the pipes: flow above, return under, socket joints staggered, on saddle brackets every 64
  const Y1 = 80, Y2 = 98;
  for (const bx of [24, 88]) { for (let j = 0; j < 30; j++) for (let i = 0; i < 4; i++) T(im, bx + i, Y1 - 6 + j, IR, i === 3 ? 2.6 : i === 0 ? 1 : 1.8);           // the back plate
    for (const y of [Y1 - 4, Y1 + 20]) bolt(im, bx + 1, y, false); weep(im, bx + 1, Y1 + 24, 16, 2); weep(im, bx + 2, Y1 + 40, 6, 1);
    for (const y of [Y1, Y2]) for (let i = -3; i < 7; i++) { T(im, bx + i, y + 6, IR, 2.2); T(im, bx + i, y + 7, IR, 1); } }                                    // the cradles under each pipe
  pipeH(im, 0, Y1, S, 6, { pitch: 64, off: 8, b: 2, rust: 611 }); pipeH(im, 0, Y2, S, 6, { pitch: 64, off: 44, b: 1.8, rust: 612 });
  // the valve on the flow pipe: a body swelling round it, a gland, the spindle up and a tee handle
  const vx = 54; for (let j = -3; j < 9; j++) for (let i = 0; i < 9; i++) { const u = i / 8, e = j < -1 || j > 7; if (e && (i < 2 || i > 6)) continue; T(im, vx + i, Y1 + j, IR, 2 + (u > 0.7 ? 1 : u < 0.25 ? -0.8 : 0) + (j === -3 ? 1 : 0)); }
  for (let j = 1; j < 8; j++) { T(im, vx + 4, Y1 - 3 - j, IR, 3); T(im, vx + 3, Y1 - 3 - j, IR, 1.6); }
  for (let i = -1; i < 10; i++) { T(im, vx + i, Y1 - 12, IR, i > 6 ? 3.4 : 2.6); T(im, vx + i, Y1 - 11, IR, 1.4); }
  // the pipes sweat: damp green on the brick in the shelter under the return, in clusters
  for (let x = 0; x < S; x++) { const d = Math.floor(h3(Math.floor(x / 3), 2, 613) * 5); for (let j = 0; j < d; j++) if (h3(x, j, 614) < 0.7) T(im, x, Y2 + 8 + j, j < 2 ? VG : GR, j < 2 ? 0 : 1); }
  return im;
}

// 7. pulhamite fernery (128): artificial rockwork, cement cast and tooled to look like sandstone: rounded strata slabs, each lit on its
// rounded top edge, its face tooled with short ripples, a black undercut under its overhang; fissures between the blocks; dark pockets
// left for planting with hart's-tongue and shield ferns spilling out of them; moss on the ledges; a drip stain under each pocket
function pulhamite() {
  const S = 128, im = mkI(S, RB, 1), BANDS = [[0, 22, 1, 0.3], [22, 27, 2, 1.7], [49, 19, 1, 4.1], [68, 31, 2, 2.2], [99, 29, 1, 5.3]];
  const top = (k, x) => { const [y0, , f, ph] = BANDS[k]; return y0 + Math.round(2.4 * Math.sin((6.2832 * f * x) / S + ph) + 1.2 * Math.sin((6.2832 * (f + 2) * x) / S + ph * 2)); };
  for (let x = 0; x < S; x++) for (let k = 0; k < BANDS.length; k++) { const y0 = top(k, x), y1 = top((k + 1) % BANDS.length, x) + (k === BANDS.length - 1 ? S : 0), h = y1 - y0;
    for (let y = y0; y < y1; y++) { const j = y - y0, v = j / h; let t = 1.6;
      if (j === 0) t = 3; else if (j === 1) t = 2.6; else if (j < 4) t = 2.2; else if (v > 0.82) t = 0.8; else if (v > 0.68) t = 1.2;
      if (j > 3 && v < 0.68 && wrap(x * 2 + j * 5 + k * 7, 11) < 2 && h3(Math.floor(x / 4), j, 701 + k) < 0.5) t -= 0.6;          // the tooled ripples
      T(im, x, y, RB, t); }
    for (let q = 1; q <= 2; q++) T(im, x, y1 - q, q === 1 ? EA : RB, q === 1 ? 0 : 0.4); }                                         // the undercut
  // fissures: a dark crack through each band here and there, its east lip lit
  for (let k = 0; k < BANDS.length; k++) for (const fx of [Math.floor(h3(k, 1, 702) * S), Math.floor(h3(k, 2, 702) * S)]) { const y0 = top(k, fx) + 1, y1 = top((k + 1) % BANDS.length, fx) + (k === BANDS.length - 1 ? S : 0) - 2;
    for (let y = y0; y < y1; y++) { const x = fx + Math.round(Math.sin(y * 0.4 + k) * 1.2); T(im, x, y, EA, 0); T(im, x + 1, y, RB, 2.4); } }
  // the planting pockets: dark hollows, a fern in each, a stain run down from each
  const pockets = [[30, 36, 9, 6, 'tongue'], [92, 58, 11, 7, 'shield'], [60, 108, 10, 6, 'shield'], [116, 12, 8, 5, 'tongue']];
  for (const [cx, cy, rx, ry, kind] of pockets) {
    for (let j = 0; j < 12; j++) for (let i = -rx + 3; i < rx - 3; i++) if (h3(i, j, 703 + cx) < 0.75 - j / 16) lift(im, cx + i, cy + ry + j, -1);
    blot(im, cx, cy, rx, ry, cx, (x, y, e) => T(im, x, y, e > 0.8 ? RB : EA, e > 0.8 ? 0.6 : e > 0.5 ? 1 : 0));
    for (let i = -rx; i <= rx; i++) T(im, cx + i, cy - ry - 1 + Math.round((i / rx) ** 2 * 2), RB, 3);                                // the lip of the pocket, lit
    if (kind === 'tongue') { for (const [dx, len, a] of [[-5, 14, -2.4], [-1, 17, -1.8], [3, 15, -1.2], [6, 11, -0.7], [-3, 10, -2.9]]) { const pts = []; for (let s = 0; s <= len; s += 3) { const aa = a + (s / len) * (a < -1.6 ? -0.5 : 0.6); pts.push([cx + dx + Math.cos(aa) * s, cy + 1 + Math.sin(aa) * s + (s * s) / 60]); }
        stem(im, pts, (u) => (u < 0.15 ? 1.4 : u > 0.85 ? 1.6 : 2.6), GR, 2.2, { tone: (t, u, side) => t + (side > 0 ? 0.6 : -0.4) }); } }
    else for (const [dx, a, len] of [[-6, -2.5, 16], [-2, -1.9, 19], [2, -1.2, 18], [6, -0.6, 15], [0, 0.3, 12], [-4, 2.9, 12]]) { const pts = []; for (let s = 0; s <= len; s += 3) { const aa = a + (s / len) * (a < -1.6 ? -0.6 : 0.6); pts.push([cx + dx * 0.5 + Math.cos(aa) * s, cy + 1 + Math.sin(aa) * s + (s * s) / 50]); } frond(im, pts, GR, a < -1.6 ? 2 : 2.6, { len: 3 }); }
  }
  // moss cushions on the ledges (the lit tops), in clusters
  for (let k = 0; k < BANDS.length; k++) for (let x = 0; x < S; x++) { const v = h3(Math.floor(x / 5), k, 704); if (v > 0.32) continue; const y = top(k, x); T(im, x, y, GR, v < 0.15 ? 3 : 2.4); if (v < 0.22) T(im, x, y + 1, GR, 2); if (v < 0.08) T(im, x, y - 1, GR, 2.6); }
  return im;
}

// 8. cast-iron fret spandrels (256): an arcade of slim cast-iron columns (fluted shafts, a curled-leaf capital, an abacus) carrying a
// lattice girder; between column and girder a quadrant spandrel of pierced leaf-and-tendril fretwork (C-scrolls, tendrils, small leaves)
// in an arched frame, the night glass showing through; under the girder at one bay's crown a small cast bell (the castle's device), at the
// other a leaf boss; the glazing recessed behind, dark
function fretSpandrel() {
  const S = 256, im = mkI(S, LF, 0), XS = []; for (let x = 0; x < S; x += 21.33) XS.push(Math.round(x));
  // the glazing behind, a step darker than the walls of glass
  for (let b = 0; b < XS.length; b++) { const x0 = XS[b] + 3, x1 = (XS[b + 1] ?? S) - 1; for (let q = 0; q < 6; q++) pane(im, x0, q * 43 - 20, x1 - x0, 43, h3(b, q, 801) < 0.5 ? 'dark' : 'clear', b * 7 + q); }
  for (const x of XS) barV(im, x, 0, S, 3, 802, { lit: 0, flake: 0.08 }); shade(im, 0, 0, S, S, -1);
  const PAINT = (R, t) => [R, t], put = (x, y, u, st) => { const [R, t] = ironPaint(u, st); T(im, x, y, R, t); };
  // the girder: top and bottom flanges and a lattice of diagonals between them (rows 6..30)
  const GT = 6, GB = 26;
  for (let x = 0; x < S; x++) { for (let j = 0; j < 4; j++) put(x, GT + j, j === 0 ? 1 : j === 3 ? -1 : 0, flaky(x, GT + j, 803, 0.06, false)); for (let j = 0; j < 4; j++) put(x, GB + j, j === 0 ? 1 : j === 3 ? -1 : 0, flaky(x, GB + j, 804, 0.06, false)); }
  for (let x0 = 0; x0 < S; x0 += 16) for (let j = 0; j < GB - GT - 4; j++) { const y = GT + 4 + j, d = Math.round((j / (GB - GT - 4)) * 16); for (const [x, u] of [[x0 + d, 0], [x0 + d + 1, 1], [x0 + 16 - d, -1], [x0 + 15 - d, 0]]) put(x, y, u, 0); }
  // the columns, at 0 and 128: a fluted shaft 8 wide, the capital, the abacus under the girder
  for (const cx of [0, 128]) {
    for (let y = GB + 4; y < S; y++) for (let i = -4; i < 4; i++) { const u = (i + 0.5) / 4, flute = i === -2 || i === 1; put(cx + i, y, flute ? -1 : u > 0.5 ? 1 : u, flaky(cx + i, y, 805 + cx, 0.08, true)); if (flute && h3(i, Math.floor(y / 6), 806) < 0.7) T(im, cx + i, y, FB, 0); }
    for (let j = 0; j < 4; j++) for (let i = -8; i < 8; i++) put(cx + i, GB + 4 + j, j === 0 ? 1 : i === 7 ? 1 : j === 3 ? -1 : 0, 0);                                                        // the abacus
    for (let j = 0; j < 14; j++) { const w = Math.round(4 + 4 * Math.pow(1 - j / 14, 1.6)); for (let i = -w; i < w; i++) { const u = (i + 0.5) / w, curl = j < 5 && Math.abs(Math.abs(i) - w + 1) < 1.5; put(cx + i, GB + 8 + j, curl ? (i > 0 ? 1 : -1) : u > 0.4 ? 1 : u < -0.6 ? -1 : 0, 0); }
      if (j < 12 && j % 4 === 1) for (const sd of [-1, 1]) T(im, cx + sd * Math.round(2 + 2 * Math.pow(1 - j / 14, 1.6)) - (sd < 0 ? 1 : 0), GB + 8 + j, FB, 0); }                                         // the leaves' midribs
    for (let j = 0; j < 3; j++) for (let i = -5; i < 5; i++) put(cx + i, GB + 22 + j, j === 0 ? 1 : 0, 0);                                                                                     // the astragal
  }
  // the spandrels: an arched frame from the column (at y 98) to the girder (34 out), filled with pierced fretwork
  const R0 = 64, scroll = (cx, cy, r0, a0, turns, dir, w = 2) => { const pts = []; for (let t = 0; t <= turns * 6.2832; t += 0.25) { const r = r0 * Math.exp(-0.22 * t); pts.push([cx + Math.cos(a0 + dir * t) * r, cy + Math.sin(a0 + dir * t) * r]); }
    stem(im, pts, w, BN, 0.4, { tone: (t, u, side) => (side > 0 ? 1 : 0) }); };
  for (const cx of [0, 128]) for (const sd of [-1, 1]) { const ox = cx + sd * 4, oy = GB + 4 + R0;
    // the frame: a quarter circle from the column face up to the girder
    for (let a = 0; a <= 1.5708; a += 0.01) for (let q = 0; q < 3; q++) { const r = R0 - q, x = Math.round(ox + sd * (R0 - Math.cos(a) * r)), y = Math.round(oy - Math.sin(a) * r); if (G(im, x, y) === undefined) continue; T(im, x, y, q === 0 ? FB : BN, q === 0 ? 0 : q === 1 ? (sd > 0 ? 1 : 0.4) : 0); }
    // the fretwork: a big C-scroll, its counter-scroll, a tendril and three leaves
    const fx = (d) => ox + sd * d;
    scroll(fx(18), GB + 24, 12, sd > 0 ? 3.6 : -0.5, 1.4, sd, 2);
    scroll(fx(40), GB + 14, 7, sd > 0 ? 0.4 : 2.7, 1.2, -sd, 2);
    stem(im, [[fx(6), GB + 46], [fx(12), GB + 36], [fx(22), GB + 36], [fx(30), GB + 26], [fx(48), GB + 22]], 2, BN, 0.4, { tone: (t, u, side) => (side > 0 ? 1 : 0) });
    for (const [d, y, a] of [[10, GB + 54, -1.2], [28, GB + 40, -0.4], [52, GB + 8, 0.2]]) { const ang = sd > 0 ? a : Math.PI - a; for (let s = 0; s < 6; s++) for (let q = -1; q <= 1; q++) { const ww = Math.round(1.6 * Math.sin((s / 6) * Math.PI)); if (Math.abs(q) > ww) continue; const X = Math.round(fx(d) + Math.cos(ang) * s - Math.sin(ang) * q), Y = Math.round(y + Math.sin(ang) * s + Math.cos(ang) * q); T(im, X, Y, q < 0 ? BN : FB, q < 0 ? 1 : q === 0 ? 0.8 : 0); } }
  }
  // under the girder at each bay's crown: a cast bell (the device) at one, a leaf boss at the other
  const bell = (cx, y) => glyph(im, cx - 4, y, '...ab....|...cd....|..ceeef..|..ceeef..|.ceeeeef.|.ceegeef.|ceeeeeeef|hhhhhhhhi|...jk....', { a: idx(FB, 0), b: idx(BN, 1), c: idx(FB, 0), d: idx(BN, 0), e: idx(BN, 0), f: idx(BN, 1), g: idx(FB, 0), h: idx(FB, 0), i: idx(BN, 0), j: idx(IR, 1), k: idx(IR, 3) });
  bell(64, GB + 4); glyph(im, 188, GB + 4, '.abc.|abbbc|.dbe.|..d..', { a: idx(FB, 0), b: idx(BN, 0), c: idx(BN, 1), d: idx(FB, 0), e: idx(BN, 1) });
  return im;
}

// 9. staging wall (128): the potting shed's back of dark tongue-and-groove boarding; slatted staging in two tiers (slat ends over a bearer,
// the bearer on knee braces to the wall at each post); on it seed trays with rows of seedlings, thumb pots of cuttings, pale plant labels,
// a pan of pricked-out seedlings; a riddle sieve hung on a nail between the tiers
function stagingWall() {
  const S = 128, im = mkI(S, WD, 0);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = wrap(x, 9); T(im, x, y, WD, k === 0 ? 0 : k === 1 ? 1.4 : k === 8 ? 0.4 : 0.9 + (h3(Math.floor(x / 9), Math.floor(y / 48), 901) < 0.3 ? -0.4 : 0)); }
  for (const [x, y] of [[30, 20], [84, 90]]) blot(im, x, y, 10, 6, x, (X, Y, e) => { if (e > 0.6 || h3(X, Y >> 1, 902) < 0.4) lift(im, X, Y, -1); });                 // damp mould on the boards
  const sprouts = (x0, y, n) => { for (let i = 0; i < n; i++) { const x = x0 + i * 2 + (i % 2), hh = 1 + Math.floor(h3(x, y, 903) * 3); for (let j = 0; j < hh; j++) T(im, x, y - j, GR, 3); T(im, x - 1, y - hh, GR, 3.6); T(im, x + 1, y - hh, GR, 4); } };
  const tray = (x, yb, w) => { for (let i = 0; i < w; i++) { T(im, x + i, yb - 5, WD, 3.6); for (let j = 4; j >= 1; j--) T(im, x + i, yb - j, WD, i === w - 1 ? 3 : i === 0 ? 1.6 : 2.4); T(im, x + i, yb - 6, DT, 1); } sprouts(x + 2, yb - 7, Math.floor((w - 4) / 2)); };
  const tpot = (cx, yb, v) => { for (let j = 0; j < 9; j++) { const w = j < 2 ? 8 : Math.round(7 - (j - 2) * 0.4), xs = Math.round(cx - w / 2); for (let i = 0; i < w; i++) T(im, xs + i, yb - 9 + j, FS, 3 + (v > 0.6 ? 0.5 : 0) + (i === w - 1 ? 0.8 : i === 0 ? -1 : 0) + (j === 0 ? 1 : 0)); }
    stem(im, [[cx, yb - 9], [cx + 1, yb - 14], [cx, yb - 19]], 1, GR, 2); for (const [dx, dy, a] of [[0, -17, -1], [1, -14, 1], [0, -11, -1]]) { glyph(im, cx + (a < 0 ? -4 : 1) + dx, yb + dy, a < 0 ? 'ab.|.bc' : '.ba|cb.', { a: idx(GR, 3.4), b: idx(GR, 2.6), c: idx(LF, 2) }); } };
  const label = (x, yb) => { for (let j = 0; j < 5; j++) T(im, x, yb - j, GM, j === 4 ? 2.4 : 1.8); };
  for (const [sy, flip] of [[52, 0], [116, 1]]) {
    // slat ends (3 wide, 2 gaps) over a bearer, the bearer on knee braces at each post
    for (let x = 0; x < S; x++) { const k = wrap(x, 5); if (k < 3) { T(im, x, sy, WD, k === 2 ? 4 : 3.4); T(im, x, sy + 1, WD, k === 2 ? 3.2 : 2.6); T(im, x, sy + 2, WD, 2); }
      for (let j = 3; j < 8; j++) T(im, x, sy + j, WD, j === 3 ? 3.4 : j === 7 ? 1 : 2.4); }
    for (const px of [20, 84]) { for (let j = 8; j < 30; j++) for (let i = 0; i < 4; i++) T(im, px + i, sy + j, WD, i === 3 ? 2.8 : i === 0 ? 1 : 2);                                    // the post, to the tier under
      for (let s = 0; s < 16; s++) for (let i = 0; i < 3; i++) T(im, px + 4 + s + i, sy + 8 + 15 - s, WD, i === 0 ? 2.8 : i === 2 ? 1 : 2); }                                        // the knee brace
    const o = flip ? 64 : 0;
    tray(wrap(4 + o, S), sy, 26); tpot(wrap(38 + o, S), sy, 0.2); tpot(wrap(48 + o, S), sy, 0.8); label(wrap(43 + o, S), sy - 9);
    tray(wrap(58 + o, S), sy, 20); label(wrap(60 + o, S), sy - 7); tpot(wrap(86 + o, S), sy, 0.5); tray(wrap(96 + o, S), sy, 28); label(wrap(120 + o, S), sy - 7);
  }
  // the riddle: a round bentwood rim on its nail, coarse wire squares in it (3 px), seen flat against the boards
  const rx = 100, ry = 26, r = 10;
  for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r + 0.4) continue; const l = (x * 0.7 - y * 0.7) / Math.max(1, d);
    if (d > r - 1.6) T(im, rx + x, ry + y, WD, 3 + (l > 0.3 ? 1 : l < -0.4 ? -1 : 0)); else if (wrap(x, 3) === 0 || wrap(y, 3) === 0) T(im, rx + x, ry + y, IR, wrap(x, 3) === 0 && wrap(y, 3) === 0 ? 3 : 2); }
  glyph(im, rx - 1, ry - r - 3, 'ab|.c', { a: idx(IR, 2), b: idx(IR, 3), c: idx(IR, 1) });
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
  for (const [pts, seed] of [[[[-12, 60], [16, 40], [46, 34], [70, 44], [84, 66]], 1], [[[60, 128], [80, 104], [104, 96], [124, 104], [138, 120]], 2], [[[100, 30], [112, 14], [128, 8], [146, 14]], 3]]) {
    const SP = cane(im, pts, (u) => 3.2 - u * 1.2, { seed: 50 + seed, lit: 1.6, thornGap: 5 });
    for (let i = 1; i < 5; i++) { const p = SP[Math.floor((i / 5) * (SP.length - 1))]; bleaf(Math.round(p.x), Math.round(p.y) + 1, Math.atan2(p.ty, p.tx) + (i % 2 ? -1.2 : 1.2)); }
    const q = SP[Math.floor(SP.length * 0.55)]; glyph(im, Math.round(q.x) + 2, Math.round(q.y) + 3, '.ab|acb|.c.', { a: idx(DP, 1), b: idx(DP, 3), c: idx(DP, 0) }); }
  return im;
}

// 11. Wardian case shelving (128): the orchid house's back (dark glazing, recessed) with angle-iron shelves on fret brackets every 64; on each
// shelf a row of Wardian cases on mahogany bases and zinc trays: a gabled case, an arched case, a tall one; iron frames lit up-right, the
// glass fogged at the top with runs through it, ferns inside, one pane gone from a case (the fern crisp through the hole)
function wardianShelves() {
  const S = 128, im = mkI(S, LF, 0);
  for (let b = 0; b < 6; b++) { const x0 = [0, 21, 42, 64, 85, 106, 128][b] + 3, x1 = [0, 21, 42, 64, 85, 106, 128][b + 1]; for (let q = 0; q < 4; q++) pane(im, x0, q * 32, x1 - x0, 32, 'dark', b * 4 + q); barV(im, x0 - 3, 0, S, 3, 1101 + b, { lit: 0 }); }
  shade(im, 0, 0, S, S, -1);
  const caseAt = (x0, yb, w, h, roof, seed, hole) => {
    // mahogany base and zinc tray
    for (let i = 0; i < w; i++) { for (let j = 1; j <= 5; j++) T(im, x0 + i, yb - j, WD, j === 5 ? 3.6 : i === w - 1 ? 3 : i === 0 ? 1.4 : 2.4); T(im, x0 + i, yb - 6, IR, 3); T(im, x0 + i, yb - 7, IR, 2); }
    const gy = yb - 7, top = gy - h, inside = (x, y) => x > x0 && x < x0 + w - 1 && y < gy && (roof === 'arch' ? (y >= top || Math.hypot(x + 0.5 - (x0 + w / 2), y + 0.5 - top) < w / 2 - 1) : roof === 'gable' ? y >= top - Math.round((w / 2 - Math.abs(x + 0.5 - (x0 + w / 2))) * 0.6) + 1 : y >= top);
    // the fern inside, then the glass over it (fogged above, clearer below, runs), the frame over all
    const ferns = []; for (let k = 0; k < 4; k++) { const a = -2.6 + k * 0.6, len = h * 0.7 + h3(k, seed, 1102) * 6, pts = []; for (let s = 0; s <= len; s += 3) { const aa = a + (s / len) * (a < -1.6 ? -0.5 : 0.5); pts.push([x0 + w / 2 + Math.cos(aa) * s, gy - 1 + Math.sin(aa) * s + (s * s) / 60]); } ferns.push(pts); }
    const tmp = new Map(); for (let y = top - w; y < gy; y++) for (let x = x0; x < x0 + w; x++) if (inside(x, y)) { tmp.set(x + ',' + y, 1); T(im, x, y, LF, 1); }
    for (const pts of ferns) frond(im, pts, GR, 2.4, { len: 3 });
    for (const k of tmp.keys()) { const [x, y] = k.split(',').map(Number); const hx = hole && x > hole[0] && x < hole[0] + hole[2] && y > hole[1] && y < hole[1] + hole[3]; if (hx) continue; const fog = y < top + h * 0.45;
      const c = G(im, x, y), was = c === idx(LF, 1); if (fog) T(im, x, y, FL, was ? 0.7 : 1.4); else if (!was) lift(im, x, y, -1); }
    for (let r = 0; r < 3; r++) { const rx = x0 + 3 + Math.floor(h3(r, seed, 1103) * (w - 6)); for (let j = 0; j < h * 0.4; j++) if (inside(rx, top + 2 + j) && !(hole && rx > hole[0] && rx < hole[0] + hole[2])) T(im, rx, top + 2 + j, LF, 1.4); }
    // the iron frame: corner posts, a middle bar, the eaves, the roof edges, a finial
    for (let y = top - w; y < gy; y++) for (let x = x0; x < x0 + w; x++) { if (!inside(x, y) && !inside(x - 1, y) && !inside(x + 1, y) && !inside(x, y + 1) && !inside(x, y - 1)) continue; if (inside(x, y) && x !== x0 + Math.floor(w / 2) && y !== top) continue;
      const edge = !inside(x, y); T(im, x, y, IR, edge ? (x > x0 + w / 2 || y < top ? 3.4 : 2.2) : 2.6); }
    const fx = x0 + Math.floor(w / 2), fy = roof === 'gable' ? top - Math.round((w / 2) * 0.6) : roof === 'arch' ? top - Math.floor(w / 2) + 1 : top; glyph(im, fx - 1, fy - 3, '.a.|bcd|.e.', { a: idx(IR, 3), b: idx(IR, 2), c: idx(IR, 3), d: idx(IR, 4), e: idx(IR, 2) });
  };
  for (const [sy, flip] of [[60, 0], [124, 1]]) {
    for (let x = 0; x < S; x++) { T(im, x, sy, IR, 3.4); T(im, x, sy + 1, IR, 2.6); T(im, x, sy + 2, IR, 2); T(im, x, sy + 3, IR, 0.6); }
    for (const bx of [12, 76]) for (let j = 0; j < 12; j++) { T(im, bx, sy + 3 + j, IR, 2.6); T(im, bx + 1, sy + 3 + j, IR, 1.4); const d = Math.round(12 - j); if (d > 1) { T(im, bx + d, sy + 3 + j - (j > 10 ? 1 : 0), IR, 2.4); } }   // a fret bracket: an upright and a sweep
    const o = flip ? 64 : 0;
    caseAt(wrap(4 + o, S), sy, 30, 22, 'gable', 1 + flip, flip ? null : [8 + o, sy - 24, 8, 10]);
    caseAt(wrap(40 + o, S), sy, 26, 18, 'arch', 3 + flip); caseAt(wrap(72 + o, S), sy, 22, 30, 'flat', 5 + flip); caseAt(wrap(100 + o, S), sy, 24, 16, 'gable', 7 + flip);
  }
  return im;
}

export const ITEMS = [
  { k: 'cv_flue_wall', title: 'Flue wall: brick flue in 8 px courses, flow and return pipes on saddle brackets, a soot door', kind: 'wall', paint: flueWall },
  { k: 'cv_pulhamite', title: 'Pulhamite fernery: cast-cement rockwork strata with fern pockets', kind: 'wall', paint: pulhamite },
  { k: 'cv_fret_spandrel', title: 'Cast-iron fret spandrels between fluted columns, a bell at one crown', kind: 'wall', paint: fretSpandrel },
  { k: 'cv_staging_wall', title: 'Slatted staging with seed trays and pots against the potting shed boards', kind: 'wall', paint: stagingWall },
  { k: 'cv_nettle_bramble', title: 'Nettle and bramble mass', kind: 'wall', paint: nettleBramble },
  { k: 'cv_wardian_shelves', title: 'Wardian cases of ferns on angle-iron shelves', kind: 'wall', paint: wardianShelves },
];
