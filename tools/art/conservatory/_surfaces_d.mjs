// Thorn Conservatory surfaces, part D (SURF builder): ceilings 20..25. Roster: _surfaces_a.mjs. Kit: _surfaces_kit.mjs.
// A ceiling is seen from below and from the side: its soffit is the last rows (the game shows the bottom 32 rows of it), what rises above
// fades into the night through the glass.
import { P, G, T, h3, glyph, rect, line, lift, mkI, wrap, idx, roll, field, stem, cane, briarLeaf, frond, pane, crack, barV, barH, bolt, weep,
  flaky, ironPaint, blot, shade, grow, roseLeaf, teeth, paneT, GXS, WP, LF, GR, VG, FL, BN, FB, IR, RU, FS, BK, RT, WD, EA, MO, IC, SK, DP, RB, GM, ST, DT, MI, CL } from './_surfaces_kit.mjs';

// the ceiling's top row (never shown: the game shows its bottom 32 rows) and its lowest row take the night's black, so the wrap is quiet
const seal = (im) => { const S = im.w; for (let x = 0; x < S; x++) { im.d[x] = idx(LF, 0); im.d[(S - 1) * S + x] = idx(LF, 0); } return im; };
// a white-painted iron member lying along x (rows y..y+h-1), lit along its top, its underside dark, flaking
const plate = (im, y, h, seed, o = {}) => barH(im, 0, y, im.w, h, seed, { flake: o.flake ?? 0.12 });
// fade what rises above toward the night: rows above `y` step down along their ramps, more the higher they are
const fade = (im, y, steps = [[0.66, -1], [0.33, -2]]) => { for (let yy = 0; yy < y; yy++) { const f = yy / y; let d = 0; for (const [t, s] of steps) if (f < t) d = s; if (d) for (let x = 0; x < im.w; x++) lift(im, x, yy, d); } };

// 20. the curved glass roof from below (128): the glazing bars rising into the night (fading as they go), a main rib every 64 (an I-section,
// its web pierced with a row of round holes), two purlins across; along the foot the cast eaves plate: its lit edge, a band of pierced roundels,
// the dark lip under it
function ceilGlassRoof() {
  const S = 128, im = mkI(S, SK, 1), XS = [0, 21, 42, 64, 85, 106, 128];
  for (let b = 0; b < 6; b++) for (let q = 0; q < 4; q++) paneT(im, XS[b] + 3, q * 27, XS[b + 1] - XS[b] - 3, 27, 2001 + b * 4 + q);
  for (let b = 0; b < 6; b++) if (b % 3) barV(im, XS[b], 0, 108, 3, 2003 + b, { flake: 0.08 });
  for (const y of [30, 70]) barH(im, 0, y, S, 3, 2010 + y, { flake: 0.1 });
  for (const x of [0, 64]) { barV(im, x - 1, 0, 108, 6, 2020 + x, { flake: 0.08 }); for (let y = 6; y < 104; y += 11) { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) T(im, x + 1 + i + 1, y + j, i * i + j * j <= 2 ? LF : FB, i * i + j * j <= 2 ? 0 : 0); } }
  fade(im, 96);
  // the eaves plate: lit top edge, the face with its pierced roundels, the dark lip
  plate(im, 108, 6, 2030); for (let x = 0; x < S; x++) for (let j = 114; j < 124; j++) { const k = wrap(x, 12), cy = 118.5, d = Math.hypot(k - 5.5, j + 0.5 - cy - 0.5); const [R, t] = ironPaint(j === 114 ? 0.6 : 0, flaky(x, j, 2031, 0.08, false)); if (d < 2.6) T(im, x, j, LF, 0); else if (d < 3.4) T(im, x, j, k > 5 && j < cy ? FB : BN, k > 5 && j < cy ? 0 : 1); else T(im, x, j, R, t); }
  for (let x = 0; x < S; x++) { T(im, x, 124, BN, 0); T(im, x, 125, FB, 0); T(im, x, 126, LF, 0); T(im, x, 127, LF, 0); }
  return seal(im);
}

// 21. vinery rafters strangled (128): the lean-to's timber rafters going up into the dark, their feet notched over a heavy wall plate along the
// foot; an old vine rod trained along under them, gnarled, its bark peeling in strips, five-lobed leaves and tendrils (no briar in the
// fill: the cane extras hang from it where a room wants them)
function ceilBriarRafters() {
  const S = 128, im = mkI(S, LF, 0);
  for (let y = 0; y < 112; y++) for (let x = 0; x < S; x++) { const k = wrap(x, 32); if (k < 8) T(im, x, y, WD, k === 7 ? 2.6 : k === 0 ? 0.6 : 1.8 - (y < 60 ? 0.6 : 0)); else T(im, x, y, LF, h3(Math.floor(x / 21), Math.floor(y / 30), 2101) < 0.4 ? 1 : 0.4); }
  fade(im, 90);
  // the wall plate along the foot, the rafter feet birdsmouthed over it (their end grain dark)
  for (let y = 112; y < S; y++) for (let x = 0; x < S; x++) { const j = y - 112; T(im, x, y, WD, j === 0 ? 3.4 : j === 1 ? 2.8 : j > 12 ? 0.6 : 2.2 - (h3(Math.floor(x / 9), j >> 2, 2102) < 0.25 ? 0.6 : 0)); }
  for (let x = 0; x < S; x += 32) for (let j = 104; j < 114; j++) for (let i = 0; i < 8; i++) T(im, x + i, j, WD, j === 104 ? 2.4 : i === 7 ? 2.6 : i === 0 ? 0.6 : (i + j) % 4 === 0 ? 1 : 1.6);
  // the vine rod: a thick gnarled stem waving along at ~100, its bark in strips, side spurs, leaves and tendrils
  const vine = []; for (let x = -10; x <= 140; x += 12) vine.push([x, 98 + Math.round(Math.sin(x * 0.09) * 4 + Math.sin(x * 0.23) * 1.5)]);
  stem(im, vine, 5, BK, 2.6, { tone: (t, u, side, a) => t + (a > 0.6 ? (side > 0 ? 0.8 : -1) : 0) + (Math.floor(u * 60) % 5 === 0 ? -0.8 : 0) });
  const vleaf = (cx, cy, s) => { for (let j = -s; j <= s; j++) for (let i = -s; i <= s; i++) { const a = Math.atan2(j, i), r = Math.hypot(i, j), lob = s * (0.86 + 0.14 * Math.cos(a * 5 + 0.6)) * (Math.abs(a - 1.5708) < 0.35 ? 0.55 : 1); if (r > lob) continue; const l = i * 0.7 - j * 0.7; T(im, cx + i, cy + j, l > 0.5 ? GR : LF, l > 0.5 ? 2 : l < -1 ? 1.6 : 2.6); } T(im, cx, cy - s - 1, RT, 0.6); };
  for (const [x, s, dy] of [[8, 5, 9], [30, 4, 8], [52, 6, 10], [78, 4, 7], [100, 5, 9], [118, 4, 8]]) { const vy = 98 + Math.round(Math.sin(x * 0.09) * 4); line(im, x, vy, x + 2, vy + dy - s, idx(BK, 2)); vleaf(x + 2, vy + dy, s); }
  for (const [x, y] of [[20, 104], [66, 92], [92, 106]]) { for (let k = 0; k < 8; k++) T(im, x + Math.round(Math.cos(k * 0.9) * (3 - k * 0.3)), y + Math.round(Math.sin(k * 0.9) * (3 - k * 0.3)), GR, 2.4); }   // tendrils curling
  return seal(im);
}

// 22. iron purlins with tie-rods (128): bare rusted iron (the paint long gone up here): two I-section purlins across (flanges lit on their
// tops, the webs riveted), between them crossed tie-rods with a turnbuckle at each crossing's half, bolted cleats where they meet the purlins;
// the glass dark beyond; along the foot the lower purlin's flange is the soffit
function ceilPurlins() {
  const S = 128, im = mkI(S, LF, 0);
  for (let b = 0; b < 4; b++) for (let q = 0; q < 2; q++) paneT(im, b * 32 + 2, q * 64, 30, 64, 2201 + b * 2 + q, { b: 1.2 });
  for (let b = 0; b < 4; b++) barV(im, b * 32, 0, S, 2, 2201, { bare: true });
  shade(im, 0, 0, S, S, -1);
  const purlin = (y) => { for (let x = 0; x < S; x++) { const r = h3(Math.floor(x / 5), y, 2202) < 0.22 && h3(Math.floor((x + 2) / 3), y, 2203) < 0.7; T(im, x, y, IR, 3.4); T(im, x, y + 1, IR, 2.4); T(im, x, y + 2, r ? RU : IR, r ? 0.4 : 1);
      for (let j = 3; j < 10; j++) T(im, x, y + j, r && j > 7 ? RU : IR, r && j > 7 ? 0.4 : j === 3 ? 0.6 : 1.6); T(im, x, y + 10, IR, 2.6); T(im, x, y + 11, IR, 2); T(im, x, y + 12, IR, 0.6); }
    for (let x = 4; x < S; x += 10) glyph(im, x, y + 5, 'ab|cd', { a: idx(IR, 2.4), b: idx(IR, 3.2), c: idx(IR, 1), d: idx(IR, 2) }); };
  // tie-rods: each bay an X of 2 px rods, a turnbuckle (an open link) in each rod, cleats at the purlins
  const rod = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + ((x1 - x0) * s) / n), y = Math.round(y0 + ((y1 - y0) * s) / n); T(im, x, y, IR, 2.6); T(im, x, y + 1, IR, 1.2); }
    const mx = Math.round((x0 + x1) / 2), my = Math.round((y0 + y1) / 2); glyph(im, mx - 3, my - 2, '.abba.|c....d|.eeee.', { a: idx(IR, 3), b: idx(IR, 3.6), c: idx(IR, 2), d: idx(IR, 3), e: idx(IR, 1.4) }); };
  for (const x0 of [0, 64]) { rod(x0 + 6, 44, x0 + 58, 104); rod(x0 + 58, 44, x0 + 6, 104); }
  purlin(30); purlin(108);
  for (const x0 of [0, 64]) for (const [x, y] of [[x0 + 3, 42], [x0 + 55, 42], [x0 + 3, 104], [x0 + 55, 104]]) { for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) T(im, x + i, y + j, IR, j === 0 ? 3 : i === 5 ? 2.6 : 1.8); bolt(im, x + 2, y + 1, false); }
  fade(im, 30, [[0.5, -1]]);
  return seal(im);
}

// 23. broken roof (128): a frame of glazing bars and a heavy rail, nearly every pane gone: the night sky through it (stars in pairs, a
// band of thin cloud), shards still held in the putty round the openings, two whole panes left dark (no briar in the fill: ex_cane_branch
// and ex_cane_snapped hang from the bars where a room wants them); the frame's bottom rail is the soffit
function ceilBrokenSky() {
  const S = 128, im = mkI(S, SK, 1);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T(im, x, y, SK, y > 80 ? 1.6 : 1.2);
  for (const [cx, cy, w] of [[30, 46, 22], [92, 20, 16], [70, 60, 12]]) for (let i = -w; i <= w; i++) { const d = Math.round(1.6 * (1 - (i / w) ** 2)); for (let j = 0; j <= d; j++) T(im, cx + i, cy - j + (i % 7 === 0 ? 1 : 0), CL, j === d ? 1 : 0.6); }
  for (const [x, y] of [[12, 14], [40, 30], [70, 10], [96, 26], [118, 60], [26, 70], [84, 74], [58, 92]]) glyph(im, x, y, 'ab', { a: idx(MO, 0), b: idx(CL, 3) });
  const XS = [0, 32, 64, 96, 128], YS = [0, 38, 76, 114];
  for (const [a, c] of [[1, 0], [3, 2]]) paneT(im, XS[a] + 3, YS[c] + 3, 29, YS[c + 1] - YS[c] - 3, a * 3 + c, { streaks: 1 });
  // shards round the openings
  for (let a = 0; a < 4; a++) for (let c = 0; c < 3; c++) { if ((a === 1 && c === 0) || (a === 3 && c === 2)) continue; const x0 = XS[a] + 3, y0 = YS[c] + 3, w = 29, h = YS[c + 1] - y0;
    for (let e = 0; e < 4; e++) { if (h3(e, a * 3 + c, 2301) < 0.45) continue; const len = 3 + Math.floor(h3(e, c, 2302 + a) * 6), base = 3 + Math.floor(h3(a, e, 2303 + c) * 7), pos = Math.floor(h3(e, a, 2304 + c) * ((e % 2 ? h : w) - base));
      for (let k = 0; k < len; k++) { const wk = Math.round(base * (1 - k / len)); for (let q = 0; q < wk; q++) { const [X, Y] = e === 0 ? [x0 + pos + q, y0 + k] : e === 2 ? [x0 + pos + q, y0 + h - 1 - k] : e === 1 ? [x0 + w - 1 - k, y0 + pos + q] : [x0 + k, y0 + pos + q]; T(im, X, Y, q === 0 || q === wk - 1 ? FL : GR, q === wk - 1 ? 2 : 1.2); } } } }
  for (const x of XS.slice(0, 4)) barV(im, x, 0, S, 3, 2305 + x, { flake: 0.14 });
  for (const y of [38, 76]) barH(im, 0, y, S, 3, 2306 + y, { flake: 0.14 });
  // the bottom rail
  barH(im, 0, 114, S, 8, 2307, { flake: 0.12 }); for (let x = 0; x < S; x++) { T(im, x, 122, FB, 0); for (let y = 123; y < S; y++) T(im, x, y, LF, 0); }
  for (let x = 6; x < S; x += 32) bolt(im, x, 117, true);
  return seal(roll(im, 16, 0));
}

// 24. shade blinds (128): lath roller blinds under the glass, each hanging plumb from its own wooden roller on iron brackets: laths (3 px,
// lit along their tops) laced on two cloth tapes, the dark glass between them; one let right down, one half rolled up (a fat roll on its
// roller), one torn (laths gone, its tapes hanging empty below a broken lath, two short laths left at the foot), and one rolled tight;
// the pull cords from the bottom laths to cleats on the sill beam along the foot
function ceilShadeBlinds() {
  const S = 128, im = mkI(S, LF, 0);
  for (let b = 0; b < 6; b++) for (let q = 0; q < 2; q++) paneT(im, GXS[b] + 3, q * 64, GXS[b + 1] - GXS[b] - 3, 64, 2400 + b * 2 + q, { dim: 0.6 });
  for (let b = 0; b < 6; b++) barV(im, GXS[b], 0, S, 3, 2401 + b, { lit: 0, flake: 0.06 });
  const lathRow = (x0, w, y, last, short = 0) => { for (let i = short; i < w - (short ? 1 : 0); i++) { const x = x0 + i, e = i === w - 1 - (short ? 1 : 0) ? 0.4 : i === short ? -0.4 : 0;
    T(im, x, y, WD, (last ? 3 : 3.4) + e); T(im, x, y + 1, WD, 2.4 + e); T(im, x, y + 2, WD, 1.4); if (last) { T(im, x, y + 3, WD, 1.6); T(im, x, y + 4, WD, 0.6); } } };
  const tape = (x, y0, y1) => { for (let y = y0; y < y1; y++) { T(im, x, y, GM, 1); T(im, x + 1, y, GM, 0.6); } };
  // a blind: its roller (thicker the more is rolled on it), brackets, laths down to `drop`, tapes; o.torn: [from, to] rows with no laths
  const blind = (x0, w, roll, drop, o = {}) => { const ry = 12, rh = 4 + roll;
    for (let j = 0; j < rh; j++) for (let i = 0; i < w; i++) { const u = j / (rh - 1); T(im, x0 + i, ry + j, WD, u < 0.25 ? 3.4 : u < 0.5 ? 2.6 : u > 0.85 ? 0.6 : 1.8); }
    for (let k = 0; k < w; k += 3 + (k % 2)) T(im, x0 + k, ry + 1 + Math.floor(rh / 2), WD, 1);                                         // the wraps of the roll
    for (const bx of [x0 - 2, x0 + w]) { for (let y = 0; y < ry + rh; y++) { T(im, bx, y, IR, 2); T(im, bx + 1, y, IR, 1); } glyph(im, bx, ry + 1, 'ab|ba', { a: idx(IR, 3), b: idx(IR, 1) }); }
    const y0 = ry + rh, tx = [x0 + 5, x0 + w - 7]; let lastY = y0;
    for (let y = y0 + 1; y + 4 <= drop; y += 4) { if (o.torn && y > o.torn[0] && y < o.torn[1]) continue; const last = y + 8 > drop; lathRow(x0, w, y, last, o.short && y > o.torn[1] ? 3 + ((y >> 2) % 2) * 2 : 0); lastY = y; }
    for (const t of tx) tape(t, y0, (o.torn ? lastY : drop) + 1);
    return lastY; };
  const yA = blind(3, 37, 2, 106), yB = blind(45, 36, 9, 58), yC = blind(88, 36, 3, 96, { torn: [52, 80], short: true });
  // the pull cords to the cleats on the sill beam
  for (const [x, y0] of [[38, yA + 5], [79, yB + 5], [121, yC + 3]]) { for (let y = y0; y < 114; y++) T(im, x, y, RB, 2.4); glyph(im, x - 1, 112, 'ab|cc', { a: idx(IR, 2), b: idx(IR, 3), c: idx(IR, 1) }); }
  // the sill beam along the foot: lit top, its face, the dark arris under it
  for (let x = 0; x < S; x++) { for (let j = 0; j < 9; j++) T(im, x, 114 + j, WD, j === 0 ? 3.6 : j === 1 ? 3 : j === 7 ? 1.4 : j === 8 ? 0.6 : 2.4 - (h3(Math.floor(x / 9), j >> 1, 2402) < 0.25 ? 0.6 : 0)); for (let y = 123; y < S; y++) T(im, x, y, LF, 0); }
  for (let x = 6; x < S; x += 41) glyph(im, x, 117, 'ab|cd', { a: idx(IR, 2), b: idx(IR, 3), c: idx(IR, 1), d: idx(IR, 2) });
  return seal(im);
}

// 25. lantern ridge (128): the raised ventilating lantern along the ridge, seen from below: its vent lights hinged at the head and propped
// open on toothed quadrant arms (the night air black in the gap under each), the operating shaft along the sill with a pinion at each arm,
// its crank at one end; the sill beam along the foot; the lantern's roof glass dark above
function ceilLanternRidge() {
  const S = 128, im = mkI(S, SK, 1);
  for (let b = 0; b < 4; b++) paneT(im, b * 32 + 3, 0, 29, 80, 2501 + b); for (let b = 0; b < 4; b++) barV(im, b * 32, 0, 80, 3, 2502 + b, { flake: 0.08 });
  fade(im, 76); barH(im, 0, 76, S, 4, 2503);                                                                                                 // the lantern's head rail
  // the vent lights: each hinged at the rail, open: its frame foreshortened (the bottom rail swung out and down toward us), the dark air
  for (let b = 0; b < 4; b++) { const x0 = b * 32 + 2, w = 28, open = [10, 6, 12, 8][b];
    for (let y = 80; y < 108; y++) for (let i = 0; i < w; i++) T(im, x0 + i, y, LF, 0);
    for (let y = 80; y < 80 + (24 - open); y++) for (let i = 0; i < w; i++) { const fr = i < 2 || i > w - 3; T(im, x0 + i, y, fr ? BN : FL, fr ? (i > w - 3 ? 1 : 0) : 0.8 + (i > w - 8 ? 0.4 : 0)); }
    for (let i = 0; i < w; i++) { const y = 80 + 24 - open; T(im, x0 + i, y, BN, 1); T(im, x0 + i, y + 1, BN, 0); T(im, x0 + i, y + 2, FB, 0); }
    // the quadrant arm: a toothed arc from the sill to the vent's bottom rail
    const ax = x0 + w - 6, top = 80 + 24 - open + 2; for (let y = top; y < 110; y++) { const x = ax + Math.round(Math.sin(((y - top) / (110 - top)) * 1.2) * 3); T(im, x, y, IR, 3); T(im, x + 1, y, IR, 1.6); if ((y - top) % 2 === 0) T(im, x - 1, y, IR, 2); } }
  // the sill beam with the shaft and its pinions, the crank at one end
  for (let x = 0; x < S; x++) { T(im, x, 108, IR, 1); T(im, x, 109, IR, 3); T(im, x, 110, IR, 2); }
  for (let b = 0; b < 4; b++) glyph(im, b * 32 + 21, 106, '.ab.|cdde|cdde|.ff.', { a: idx(IR, 3), b: idx(IR, 4), c: idx(IR, 1.6), d: idx(IR, 2.6), e: idx(IR, 3.4), f: idx(IR, 1) });
  glyph(im, 4, 100, 'ab..|cb..|.cb.|..cb|..dd', { a: idx(WD, 3), b: idx(IR, 3), c: idx(IR, 1.6), d: idx(IR, 2) });
  plate(im, 112, 10, 2504); for (let x = 0; x < S; x++) { T(im, x, 122, FB, 0); for (let y = 123; y < S; y++) T(im, x, y, LF, 0); }
  for (let x = 10; x < S; x += 32) bolt(im, x, 116, true);
  return seal(roll(im, 16, 0));
}

export const ITEMS = [
  { k: 'cv_ceil_glass_roof', title: 'The curved glass roof from below: bars, pierced ribs, purlins and the eaves plate', kind: 'ceiling', paint: ceilGlassRoof },
  { k: 'cv_ceil_briar_rafters', title: 'Vinery rafters over their wall plate, an old vine rod trained under them', kind: 'ceiling', paint: ceilBriarRafters },
  { k: 'cv_ceil_purlins', title: 'Rusted iron purlins with crossed tie-rods and turnbuckles', kind: 'ceiling', paint: ceilPurlins },
  { k: 'cv_ceil_broken_sky', title: 'Broken glass roof open to the night, shards left in the putty', kind: 'ceiling', paint: ceilBrokenSky },
  { k: 'cv_ceil_shade_blinds', title: 'Lath roller blinds hanging plumb under the glass, let down, half rolled and torn', kind: 'ceiling', paint: ceilShadeBlinds },
  { k: 'cv_ceil_lantern_ridge', title: 'Ventilating lantern ridge: hinged lights on quadrant arms', kind: 'ceiling', paint: ceilLanternRidge },
];
