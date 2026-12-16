// Thorn Conservatory surfaces, part C (SURF builder): floors 12..19. Roster: _surfaces_a.mjs. Kit: _surfaces_kit.mjs.
// A floor is the ground in section: row 0 is the lit walking crust (quiet: no glints, no coin-like dots), the game shows the top 32 rows,
// so the design lives there; the last row repeats a lit crust so the vertical wrap falls inside a lit line.
import { P, G, T, h3, glyph, rect, line, lift, mkI, wrap, idx, roll, field, stem, cane, frond, pane, crack, pipeH, brick, blot, shade,
  LF, GR, VG, FL, BN, FB, IR, RU, FS, BK, RT, WD, EA, MO, IC, SK, DP, RB, GM, ST, DT, MI } from './_surfaces_kit.mjs';
const WA = (await import('./_surfaces_kit.mjs')).E.water;

// the lit crust: n rows from the top in (R, tones), then a dark nosing row; and the same rows again at the foot (the wrap)
function crust(im, R, tones, o = {}) { const S = im.w; tones.forEach((t, j) => { for (let x = 0; x < S; x++) T(im, x, j, R, t + (o.mark ? o.mark(x, j) || 0 : 0)); }); if (o.foot !== false) for (let x = 0; x < S; x++) T(im, x, S - 1, R, tones[0] - 0.6); }
// the foot row takes the crust's own pixels, so the vertical wrap joins two lit rows (the game never shows a floor's foot)
const foot = (im) => { const S = im.w; for (let x = 0; x < S; x++) im.d[(S - 1) * S + x] = im.d[x]; return im; };
// a quarry tile (terracotta) face w x h at (x, y): its firing tone v, a lit top and east arris, dark west and foot
function quarry(im, x, y, w, h, v, o = {}) { const b = 3.3 + (v < 0.25 ? -0.5 : v > 0.8 ? 0.6 : v > 0.55 ? 0.3 : 0), R = v < 0.12 ? RU : FS, bb = R === RU ? 1.6 : b;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = bb; if (j === 0) t += 0.9; else if (j === h - 1) t -= 0.9; if (i === w - 1) t += 0.6; else if (i === 0) t -= 0.5; if (o.t) t += o.t(i, j) || 0; T(im, x + i, y + j, R, t); } }

// 12. basketweave quarry tiles (64): under the lit worn arris, a band of 16 px squares, each a pair of terracotta quarries (two 16 x 8 laid
// across, then two 8 x 16 stood up, alternating), set in grey lime joints; firing varies tile to tile; salt bloom has crept up two of them,
// moss has taken one joint, one tile is cracked across; a lime bed under them and a hoggin fill with stones
function quarryBasket() {
  const S = 64, im = mkI(S, DT, 1), B0 = 3, B1 = 35;
  crust(im, FS, [5, 4.4, 0.4], { mark: (x, j) => (j === 1 && x % 16 === 15 ? -1.4 : 0) }); for (let x = 0; x < S; x++) T(im, x, 2, EA, 1);
  for (let y = B0; y < B1; y++) for (let x = 0; x < S; x++) T(im, x, y, GM, 1);                                                     // the joints
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const x0 = c * 16, y0 = B0 + r * 16, across = (r + c) % 2 === 0;
    for (let k = 0; k < 2; k++) { const v = h3(c * 2 + k, r, 1201); if (across) quarry(im, x0, y0 + k * 8, 15, 7, v); else quarry(im, x0 + k * 8, y0, 7, 15, v); } }
  // salt bloom: a pale tide-mark wicked up from the joint at the foot of two tiles, a soft band with a wavy top
  for (const [x0, y0, w] of [[17, 33, 14], [49, 17, 7]]) for (let i = 0; i < w; i++) { const d = 2 + Math.round(1.2 + Math.sin(i * 0.9 + x0) * 1.2); for (let j = 0; j < d; j++) lift(im, x0 + i, y0 - j, j === d - 1 ? 0.6 : 1); }
  // moss in a joint, a tile cracked across
  for (let j = 0; j < 9; j++) { T(im, 47, B0 + 18 + j, GR, j % 3 ? 3 : 2); if (j % 4 === 1) T(im, 48, B0 + 18 + j, GR, 3.6); }
  crack(im, 33, 8, [[4, 1], [3, 2], [5, 1], [2, 1]], { c: idx(RU, 0) });
  // the lime bed, then the hoggin fill (clay and gravel), stones in it in clusters
  for (let x = 0; x < S; x++) { T(im, x, B1, GM, 2); T(im, x, B1 + 1, GM, 1.4); T(im, x, B1 + 2, GM, 0.6); }
  for (let y = B1 + 3; y < S - 1; y++) for (let x = 0; x < S; x++) T(im, x, y, DT, 1.6 + (h3(Math.floor(x / 5), Math.floor(y / 3), 1203) < 0.3 ? -0.6 : 0));
  for (let k = 0; k < 14; k++) { const x = Math.floor(h3(k, 1, 1204) * S), y = B1 + 5 + Math.floor(h3(k, 2, 1204) * (S - B1 - 9)); glyph(im, x, y, k % 2 ? '.ab|cdb|.cc' : 'ab|cd', { a: idx(ST, 3), b: idx(ST, 4), c: idx(ST, 2), d: idx(ST, 3) }); }
  return roll(foot(im), 7, 0);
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
  // the trench floor and walls: brick, 8 px courses, dark
  brick(im, 0, 34, S, S - 35, { bond: 'sh', jt: [EA, 0.6], pick: (n, r, v) => [FS, 0.8 + (v > 0.6 ? 0.6 : 0)] });
  for (let x = 0; x < S; x++) T(im, x, 34, FS, 2.2);
  for (let x = 0; x < S; x++) T(im, x, S - 1, IR, 3);
  return foot(im);
}

// 14. moss on pea gravel (64): a crust of small rounded pebbles (2 to 3 px, flint grey, buff, slate) packed in the hoggin, cushions of
// star moss domed among them; under it the rammed hoggin, a bed of black cinders for drainage, then the loam
function gravelMoss() {
  const S = 64, im = mkI(S, EA, 1);
  for (let y = 0; y < 9; y++) for (let x = 0; x < S; x++) T(im, x, y, RB, y === 0 ? 2.4 : 1.4);
  const peb = [[ST, 3], [GM, 1.6], [RB, 2.4], [ST, 2.4], [GM, 2.2]];
  for (let r = 0; r < 4; r++) for (let x = (r % 2) * 2; x < S; x += 3 + (h3(x, r, 1401) < 0.3 ? 1 : 0)) { const [R, b] = peb[Math.floor(h3(x, r, 1402) * 5)], y = r * 2 + (r === 0 ? 0 : 0);
    glyph(im, x, y, h3(x, r, 1403) < 0.5 ? 'ab|cd' : 'abb|cdd', { a: idx(R, b + 0.6), b: idx(R, b + 1.2), c: idx(R, b - 0.8), d: idx(R, b) }); }
  for (let x = 0; x < S; x++) T(im, x, 0, h3(Math.floor(x / 3), 0, 1404) < 0.5 ? ST : RB, h3(Math.floor(x / 3), 0, 1404) < 0.5 ? 4 : 3);   // the lit crust
  // star moss cushions: domes 6..10 wide, their tops at the crust
  for (const [cx, w] of [[10, 9], [33, 6], [50, 10]]) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, d = Math.round(1 + 3 * Math.sin(u * Math.PI)); for (let j = 0; j < d + 2; j++) { const y = j; T(im, cx + i, y, GR, j === 0 ? (u > 0.5 ? 4 : 3.6) : j < 2 ? (u > 0.6 ? 3.4 : 3) : 2.4); }
    for (let i2 = 1; i2 < w - 1; i2 += 3) T(im, cx + i2, 1, GR, 4.4); }
  for (let y = 9; y < 20; y++) for (let x = 0; x < S; x++) T(im, x, y, y === 9 ? RB : DT, y === 9 ? 1 : 2.2 + (h3(Math.floor(x / 4), Math.floor(y / 3), 1405) < 0.35 ? -0.6 : 0));      // rammed hoggin
  for (let k = 0; k < 7; k++) glyph(im, Math.floor(h3(k, 1, 1406) * S), 11 + Math.floor(h3(k, 2, 1406) * 7), 'ab|cd', { a: idx(ST, 2.6), b: idx(ST, 3.4), c: idx(ST, 1.6), d: idx(ST, 2.4) });
  for (let y = 20; y < 27; y++) for (let x = 0; x < S; x++) T(im, x, y, IR, 0.6);                                                                            // the cinder bed
  for (let k = 0; k < 26; k++) { const x = Math.floor(h3(k, 3, 1407) * S), y = 20 + Math.floor(h3(k, 4, 1407) * 6); glyph(im, x, y, k % 3 ? 'abc|dbe' : '.ab|ced', { a: idx(IR, 1.4), b: idx(IR, 2), c: idx(IR, 1), d: idx(EA, 1), e: idx(IR, 0.6) }); }
  for (let y = 27; y < S - 1; y++) for (let x = 0; x < S; x++) T(im, x, y, EA, 1.2 + (h3(Math.floor(x / 6), Math.floor(y / 4), 1408) < 0.3 ? 0.6 : 0));
  for (let x = 0; x < S; x++) T(im, x, S - 1, RB, 2.2);
  return foot(im);
}

// 15. potting compost (64): dark crumbly loam, its crust in crumbs, curved crock shards (broken pot) lying at all angles in it, grit,
// leaf-mould flecks, a pale thread of root wandering through
function compostShards() {
  const S = 64, im = mkI(S, DT, 1.2), f = field(1500, S, 5, 6);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (f(x, y) > 0.35) T(im, x, y, EA, 1.6);
  // the crumbs: small clods 2..4 px, each lit on its upper right, dark under its lower left
  for (let k = 0; k < 150; k++) { const x = Math.floor(h3(k, 1, 1501) * S), y = 2 + Math.floor(h3(k, 2, 1501) * (S - 3)), sz = h3(k, 3, 1501);
    glyph(im, x, y, sz < 0.35 ? 'ab|cd' : sz < 0.7 ? '.ab|cdb|.c.' : 'ab.|cdb', { a: idx(DT, 2), b: idx(DT, 2.6), c: idx(EA, 1), d: idx(DT, 2) }); }
  for (let x = 0; x < S; x++) { const v = h3(Math.floor(x / 2), 0, 1502); T(im, x, 0, DT, v < 0.5 ? 3.4 : 3); T(im, x, 1, DT, v < 0.3 ? 3 : 2.4); T(im, x, 2, DT, v < 0.6 ? 2 : 1.4); }   // the crumbly crust, lit
  // crock shards: pieces of a pot wall, broad shallow arcs 2 px thick with square-broken ends, the outer face lit where it faces the light
  for (const [cx, cy, r, a0, a1, rim] of [[14, 24, 12, 4.3, 5.0, 0], [46, 20, 13, 4.9, 5.5, 1], [30, 42, 11, 0.9, 1.6, 0], [56, 50, 12, 3.3, 3.9, 0], [8, 58, 14, 5.4, 6.0, 1], [38, 64, 12, 4.0, 4.6, 0]])
    for (let a = a0; a <= a1; a += 0.03) for (let q = 0; q < (rim && a > a1 - 0.12 ? 3 : 2); q++) { const rr = r - q, x = Math.round(cx + Math.cos(a) * rr), y = Math.round(cy + Math.sin(a) * rr), l = Math.cos(a) * 0.7 - Math.sin(a) * 0.7; T(im, x, y, FS, q === 0 ? 3.4 + (l > 0.2 ? 0.8 : l < -0.3 ? -0.6 : 0.2) : 2.4 - (q === 2 ? 0.4 : 0)); }
  // grit (pale) and leaf-mould (dark flakes)
  for (let k = 0; k < 12; k++) { const x = Math.floor(h3(k, 1, 1503) * S), y = 5 + Math.floor(h3(k, 2, 1503) * (S - 7)); glyph(im, x, y, k % 3 ? 'ab' : 'ab|.c', k % 2 ? { a: idx(GM, 1.6), b: idx(GM, 2), c: idx(GM, 1) } : { a: idx(WD, 1), b: idx(WD, 1.4), c: idx(WD, 0.4) }); }
  // a pale thread of root wandering down through it
  let x = 40, y = 6; for (let k = 0; k < 34; k++) { T(im, x, y, GM, 1.4); y += 1; x += [0, 1, 0, 0, -1, 0, 1, 1][k % 8] * (k % 3 ? 1 : 0); }
  return foot(im);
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
  for (const px of [6]) { brick(im, px, 13, 16, 28, { bond: 'sh', jt: [EA, 0.6], seed: px, pick: (n, r, v) => [FS, r > 1 ? 1.6 : 2.4] }); for (let y = 23; y < 41; y++) for (let i = 0; i < 16; i++) lift(im, px + i, y, -1); }   // piers, wet below the waterline
  for (const [x, a, len] of [[22, -0.4, 14], [24, 0.3, 12], [5, -2.8, 11]]) { const pts = []; for (let s = 0; s <= len; s += 3) { const aa = a + (s / len) * (Math.abs(a) > 1.6 ? -0.5 : 0.6); pts.push([x + Math.cos(aa) * s, 18 + Math.sin(aa) * s + (s * s) / 40]); } frond(im, pts, GR, 2.2, { len: 3 }); }
  brick(im, 0, 41, S, S - 42, { bond: 'sssh', jt: [EA, 0.4], pick: (n, r, v) => [FS, 0.6 + (v > 0.7 ? 0.6 : 0)] });
  for (let x = 0; x < S; x++) { T(im, x, 41, FS, 1.6); T(im, x, S - 1, WD, 3.4); }
  return foot(im);
}

// 17. broken glass on quarry tiles (64): plain square quarry tiles in a grid of lime joints (the old floor of the house), the glass of a
// fallen pane lying on them: flat slivers and triangles in dull grey-green, one lit edge each, putty crumbs and a bent glazing sprig among
// them; none on the walking arris
function glassTiles() {
  const S = 64, im = mkI(S, GM, 1);
  crust(im, FS, [5, 4.2, 0.4]); for (let x = 0; x < S; x++) T(im, x, 2, EA, 1);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) quarry(im, c * 16, 3 + r * 16, 15, 15, h3(c, r, 1701), { t: (i, j) => (j > 10 && h3(c, r, 1702) < 0.4 ? -0.4 : 0) });
  // the glass: flat shards lying on the tiles, seen through: the tile shows under each, a sheen stripe across it, its lit edges grey-green
  // on the upper right, a dark edge on the lower left (no shadow: glass casts little)
  for (const [x, y, pts] of [[6, 8, [[0, 0], [8, 2], [2, 5]]], [22, 13, [[0, 3], [10, 0], [11, 3]]], [40, 6, [[0, 0], [6, 0], [3, 7]]], [51, 22, [[0, 2], [7, 0], [8, 5], [2, 6]]], [13, 25, [[0, 0], [5, 1], [1, 6]]], [30, 28, [[0, 1], [12, 0], [12, 3]]]]) {
    const P2 = pts.map(([a, b]) => [x + a + 0.5, y + b + 0.5]); let mnx = 99, mny = 99, mxx = 0, mxy = 0; for (const [a, b] of P2) { mnx = Math.min(mnx, a); mny = Math.min(mny, b); mxx = Math.max(mxx, a); mxy = Math.max(mxy, b); }
    const inside = (px, py) => { let c = false; for (let i = 0, j = P2.length - 1; i < P2.length; j = i++) { const [xi, yi] = P2[i], [xj, yj] = P2[j]; if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) c = !c; } return c; };
    for (let py = Math.floor(mny) - 1; py <= mxy + 1; py++) for (let px = Math.floor(mnx) - 1; px <= mxx + 1; px++) { if (!inside(px + 0.5, py + 0.5)) continue;
      const litE = !inside(px + 1.5, py + 0.5) || !inside(px + 0.5, py - 0.5), darkE = !inside(px - 0.5, py + 0.5) || !inside(px + 0.5, py + 1.5);
      if (litE) T(im, px, py, FL, 2.4); else if (darkE) T(im, px, py, FL, 0.6); else if (wrap(px + py, 6) < 2) T(im, px, py, FL, 1.6); } }
  for (const [x, y] of [[18, 10], [46, 16], [27, 24], [58, 30]]) glyph(im, x, y, 'ab|c.', { a: idx(RB, 2.6), b: idx(RB, 3), c: idx(RB, 1.6) });                       // putty crumbs
  glyph(im, 44, 30, 'ab..|.cab|...c', { a: idx(IR, 3), b: idx(IR, 2), c: idx(IR, 1) });                                                                             // a bent glazing sprig
  for (let x = 0; x < S; x++) { T(im, x, 35, GM, 2); T(im, x, 36, GM, 1); }
  for (let y = 37; y < S - 1; y++) for (let x = 0; x < S; x++) T(im, x, y, DT, 1.4 + (h3(Math.floor(x / 5), Math.floor(y / 3), 1703) < 0.3 ? -0.5 : 0));
  return roll(foot(im), 7, 0);
}

// 18. root-heaved tiles (128): a floor of quarry tiles (16 x 8, stretcher laid) heaved by a black-red briar root running under it: over the
// root's hump the tiles are split from their neighbours and canted, the joints opened with soil spilled into them, one tile gone to show
// the root; the root dives on down through the bed into the soil; the lit arris stays whole
function rootHeave() {
  const S = 128, im = mkI(S, DT, 1), B0 = 3, B1 = 35, root = [[-20, 46], [10, 40], [36, 30], [54, 22], [70, 24], [86, 34], [104, 48], [124, 60], [148, 66]];
  crust(im, FS, [5, 4.2, 0.4], { mark: (x, j) => (j === 1 && x % 16 === 15 ? -1.4 : 0) }); for (let x = 0; x < S; x++) T(im, x, 2, EA, 1);
  for (let y = B0; y < B1; y++) for (let x = 0; x < S; x++) T(im, x, y, DT, 1.4);
  const hump = (x) => { const d = Math.abs(wrap(x - 62 + 64, S) - 64); return Math.max(0, 1 - d / 30); };
  for (let r = 0; r < 2; r++) for (let c = -1; c < 9; c++) { const x0 = c * 16, y0 = B0 + r * 16, mid = x0 + 8, hp = hump(mid), ang = (mid < 62 ? -1 : 1) * hp * 0.16 * (r ? 0.6 : 1), up = Math.round(hp * (r ? 1 : 2)), v = h3(wrap(c, 8), r, 1801);
    if (r === 1 && wrap(x0, S) === 64) continue;                                                                                          // the tile gone
    const sh = hp > 0.3 ? 1 : 0, n = 15 - sh;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const px = i - (n - 1) / 2, py = j - (n - 1) / 2, X = Math.round(mid + px * Math.cos(ang) - py * Math.sin(ang)), Y = Math.round(y0 + 7.5 + px * Math.sin(ang) + py * Math.cos(ang)) - up;
      if (Y < B0 || Y >= B1) continue; const b = 3.3 + (v < 0.25 ? -0.5 : v > 0.8 ? 0.6 : 0); let t = b; if (j === 0) t += 0.9; else if (j === n - 1) t -= 0.9; if (i === n - 1) t += 0.6; else if (i === 0) t -= 0.5; T(im, X, Y, FS, t); } }
  crack(im, 44, 6, [[2, 3], [1, 4], [3, 3]], { c: idx(RU, 0) }); crack(im, 84, 21, [[-2, 3], [-1, 4], [-2, 2]], { c: idx(RU, 0) });
  // the root: under the tiles it shows only in the opened joints and the hole; below the bed it runs on, thick, into the soil
  const tmp = mkI(S, null); cane(tmp, root, (u) => 7 - Math.abs(u - 0.45) * 6, { seed: 18, ink: false, thorns: false, lit: 1.6 });
  cane(tmp, [[86, 34], [92, 52], [88, 76], [96, 100]], (u) => 3.4 - u * 2, { seed: 19, ink: false, thorns: false });
  cane(tmp, [[36, 30], [26, 50], [30, 70]], (u) => 3 - u * 1.6, { seed: 20, ink: false, thorns: false });
  for (let y = B0; y < S; y++) for (let x = 0; x < S; x++) { const c = G(tmp, x, y); if (!(c >>> 24)) continue; const here = G(im, x, y); if (y < B1 && here !== idx(DT, 1.4)) continue; P(im, x, y, c); }
  // the bed and the soil
  for (let x = 0; x < S; x++) { const c = G(im, x, B1); if (c === idx(DT, 1.4)) { T(im, x, B1, GM, 1.6); T(im, x, B1 + 1, GM, 0.8); } }
  const fs = field(1802, S, 4, 5); for (let y = B1 + 2; y < S - 1; y++) for (let x = 0; x < S; x++) { if (G(tmp, x, y) >>> 24) continue; const v = fs(x, y); T(im, x, y, v > 0.45 ? EA : DT, v > 0.45 ? 1.6 : 1.1); }
  for (let k = 0; k < 18; k++) { const x = Math.floor(h3(k, 1, 1803) * S), y = B1 + 6 + Math.floor(h3(k, 2, 1803) * (S - B1 - 10)); if (G(tmp, x, y) >>> 24) continue; glyph(im, x, y, k % 2 ? 'ab|cd' : '.ab|cdd', { a: idx(GM, 1.4), b: idx(GM, 2), c: idx(EA, 1), d: idx(GM, 1) }); }
  for (let x = 0; x < S; x++) T(im, x, S - 1, FS, 4.4);
  return roll(foot(im), 8, 0);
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
  { k: 'cv_quarry_basket', title: 'Basketweave terracotta quarry tiles in lime joints, salt bloom and moss', kind: 'floor', paint: quarryBasket },
  { k: 'cv_pipe_trench', title: 'Hot-pipe trench: a cast grating flush with the walk over the pipes and ferns', kind: 'floor', paint: pipeTrench },
  { k: 'cv_gravel_moss', title: 'Pea gravel with star-moss cushions over hoggin and a cinder bed', kind: 'floor', paint: gravelMoss },
  { k: 'cv_compost_shards', title: 'Potting compost with crock shards and a root thread', kind: 'floor', paint: compostShards },
  { k: 'cv_duckboards', title: 'Duckboards on battens and brick piers over the soak trough', kind: 'floor', paint: duckboards },
  { k: 'cv_glass_tiles', title: 'Broken glass lying on square quarry tiles', kind: 'floor', paint: glassTiles },
  { k: 'cv_root_heave', title: 'Quarry tiles heaved and split by a briar root', kind: 'floor', paint: rootHeave },
  { k: 'cv_brick_edging', title: 'Terracotta rope-top edging over a soldier course of bricks', kind: 'floor', paint: brickEdging },
];
