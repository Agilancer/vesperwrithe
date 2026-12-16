// Drowned Wharf surfaces, part C: the seven floors (the walked ground in section). Roster in _surfaces_a.mjs.
//  wh_deck_section | wh_black_silt | wh_oyster_midden | wh_slipway | wh_shingle | wh_drowned_boards | wh_eelgrass
// Row 0 is the lit walking crust (the engine lays the floor's row 0 on the walking line and shows its top two tiles); the deeper rows
// are the section under it; the last row is that crust again a step down, so the vertical wrap falls inside a lit band.
import { roll, P, T, G, glyph, h3, mkI, grainH, grainV, clench, washer, barnacle, strand, pebble, glint, cyl, lift, field, idx, TAR, WD, BL, RG, LF, GR, SL, BN, EA, DT, WA, MI, MO, CL, IR, RU, ST, DP, GM, LM, HL, E } from './_surfaces_kit.mjs';

const S = 128;
// the last row: the crust of the tile below, a step darker than row 0
const crust = (im, d = -1) => { for (let x = 0; x < S; x++) { P(im, x, S - 1, G(im, x, 0)); lift(im, x, S - 1, d); } };

// 11. wharf decking in section: deal plank ends with tar in the seams, on a spiked stringer; the cap beams and piles below in the dark
function deckSection() {
  const im = mkI(S, WA, 0), ws = [16, 17, 14, 16, 18, 15, 18];      // + a 2 px seam after each = 128
  // the under-deck: night-water dark, cap-beam ends, piles with X-braces between, weed and barnacles low on the piles
  for (let y = 21; y < S - 1; y++) for (let x = 0; x < S; x++) T(im, x, y, WA, y < 26 ? 0 : 0.6 + (Math.floor((x + y) / 23) % 2 ? 0.2 : 0));
  for (const px of [18, 82]) {
    // X-braces in the bay east of the pile
    for (const [ya, yb] of [[52, 112]]) for (let t = 0; t <= 1; t += 0.01) { const x1 = Math.round(px + 16 + t * 46), y1 = Math.round(ya + t * (yb - ya)), y2 = Math.round(yb - t * (yb - ya));
      for (let k = 0; k < 4; k++) { T(im, x1, y1 + k, WD, 1 + (k === 0 ? 0.8 : k === 3 ? -0.6 : 0)); T(im, x1, y2 + k, WD, 0.8 + (k === 0 ? 0.6 : k === 3 ? -0.6 : 0)); } }
    glyph(im, px + 37, 80, 'ab|cd', { a: IR[2], b: IR[3], c: IR[1], d: IR[1] });
    // the pile: round, wet, its head under the cap beam
    for (let y = 37; y < S - 1; y++) for (let i = 0; i < 15; i++) T(im, px + i, y, TAR, (y > 96 ? 1.3 : 1.8) + cyl(i, 15));
    for (let k = 0; k < 7; k++) barnacle(im, px + 1 + Math.floor(h3(px, k, 3) * 10), 100 + Math.floor(h3(px, k, 4) * 20), k % 2 ? 4 : 3, 1.1);
    for (let k = 0; k < 4; k++) strand(im, px + 2 + k * 3, 92, 6 + k * 2, GR, 1.6, px + k, { sway: 0.6 });
    // the cap-beam end, end-on, rings and a heart check
    for (let i = 0; i < 17; i++) for (let j = 0; j < 16; j++) { const r = Math.hypot(i - 8, j - 7.5), ring = Math.floor(r / 1.9) % 2; let t = 2.6 + (ring ? -0.6 : 0); if (j === 0) t += 0.9; if (i === 16) t += 0.6; if (i === 0) t -= 0.9; if (j === 15) t = 0.6; if (r < 1.2) t = 1.3; T(im, px - 1 + i, 21 + j, WD, t); }
    for (let j = 2; j < 8; j++) T(im, px + 9 + (j > 5 ? 1 : 0), 21 + j, WD, 0.8);
  }
  // weed beards from the stringer's underside, drips
  for (let k = 0; k < 9; k++) { const x = (Math.floor(h3(k, 1, 7) * 28) + [36, 100, 60][k % 3]) % S; strand(im, x, 21, 4 + Math.floor(h3(k, 2, 7) * 8), k % 3 ? GR : SL, 1.8, k, { sway: 0.6 }); }
  // the stringer: a long tarred timber the planks are spiked to, the shadow of the planks along its top
  for (let x = 0; x < S; x++) for (let j = 7; j < 21; j++) T(im, x, j, WD, j === 7 ? 0.2 : j === 8 ? 1 : j === 20 ? 0.3 : j === 19 ? 1.1 : 1.9 + (Math.floor((x + 30) / 70) % 2 ? 0.3 : 0));
  grainH(im, 0, 9, S, 9, WD, 1.9, 13, { n: 7 });
  for (let j = 9; j < 19; j++) { T(im, 99 + Math.round((19 - j) * 0.7), j, WD, 0.4); T(im, 100 + Math.round((19 - j) * 0.7), j, WD, 3); }
  for (let x = 5; x < S; x += 16) glyph(im, x, 11, 'ab|cd', { a: IR[2], b: IR[3], c: IR[0], d: IR[1] });
  for (const px of [18, 82]) washer(im, px + 5, 14);
  // the deck: deal plank ends, weathered grey-brown, rings as arcs, the walked top lit; tar in the seams between them
  let x = 0;
  ws.forEach((w, k) => {
    const cy = h3(k, 1, 9) < 0.5 ? -6 - h3(k, 2, 9) * 5 : 12 + h3(k, 2, 9) * 6, cx = w * (0.3 + 0.4 * h3(k, 3, 9)), worn = h3(k, 4, 9) < 0.4;
    for (let i = 0; i < w; i++) for (let j = 0; j < 7; j++) { const r = Math.hypot(i - cx, (j - cy) * 1.1), ring = Math.floor(r / 2.1) % 2;
      let R = worn ? BL : WD, t = (worn ? 2.2 : 3) + (ring ? -0.5 : 0); if (j === 0) t += 1.2; else if (j === 1) t += 0.4; if (i === w - 1) t += 0.6; if (i === 0) t -= 0.7; if (j === 6) t -= 1.2;
      T(im, x + i, j, R, t); }
    for (let j = 0; j < 7; j++) { T(im, x + w, j, j < 2 ? TAR : WA, j < 2 ? 1.6 - j * 0.6 : 0); T(im, x + w + 1, j, j < 2 ? TAR : WA, j < 2 ? 2 - j * 0.6 : 0.4); }     // the seam: tar at the top, dark gap below
    if (k % 3 === 1) for (let j = 2; j < 6; j++) T(im, x + Math.round(cx) + (j > 3 ? 1 : 0), j, WD, 1);                                                           // a shake in the end grain
    x += w + 2;
  });
  crust(im, 0);
  return im;
}

// 12. black silt in level laminations: plum-black and brown-black, shell lenses, cockles, eel holes and burrows, a wet sheen on top
function blackSilt() {
  const im = mkI(S, EA, 1);
  let y = 3, k = 0; const tones = [[EA, 0.6], [EA, 1.4], [DT, 1.2], [ST, 1.2], [DT, 0.6], [EA, 1], [DT, 1.7], [EA, 2]];
  while (y < S - 1) { const h = Math.min(S - 1 - y, 2 + Math.floor(h3(k, 1, 5) * 7)), [R, t] = tones[(k * 3 + Math.floor(h3(k, 2, 5) * 2)) % tones.length];
    for (let j = 0; j < h; j++) for (let x = 0; x < S; x++) T(im, x, y + j, R, t + (j === 0 && h > 2 ? 0.4 : 0) + (h3(x >> 3, k, 6) < 0.15 && j === h - 1 ? -0.5 : 0));
    // a lens of broken shell lying along this band
    if (h >= 3 && h3(k, 3, 5) < 0.45) { const x0 = Math.floor(h3(k, 4, 5) * S), len = 20 + Math.floor(h3(k, 5, 5) * 40); for (let i = 0; i < len; i += 5 + Math.floor(h3(i, k, 7) * 5)) { const w = 3 + (i % 2); for (let q = 0; q < w; q++) { T(im, x0 + i + q, y + 1, BN, q === w - 1 ? 1.8 : 1.2); T(im, x0 + i + q, y + 2, BN, 0.4); } } }
    y += h; k++; }
  // the surface: a wet crust, the moon in long level dashes on it
  for (let x = 0; x < S; x++) { T(im, x, 0, EA, 3); T(im, x, 1, EA, 2.2); T(im, x, 2, EA, 1.4); }
  glint(im, 0, 0, S, 3, CL, 4);
  // cockles lying in the silt (ribbed, lit on top), a whelk
  for (let c = 0; c < 9; c++) { const cx = Math.floor(h3(c, 1, 8) * S), cy = 8 + Math.floor(h3(c, 2, 8) * 110); glyph(im, cx, cy, '.aaba.|cadadb|.cccc.', { a: BN[2], b: BN[1], c: BN[0], d: BN[1] }); }
  glyph(im, 70, 60, '..a..|.abc.|abbbc|.dbc.|..d..', { a: BN[2], b: BN[1], c: BN[3], d: BN[0] });
  // eel holes at the top and their burrows wandering down
  for (const [hx, len, dir] of [[20, 26, 1], [57, 18, -1], [96, 30, 1], [118, 14, -1]]) {
    glyph(im, hx, 1, 'abba|cddc|.ee.', { a: EA[0], b: EA[0], c: EA[1], d: EA[0], e: EA[3] });
    for (let j = 4; j < 4 + len; j++) { const bx = hx + 1 + Math.round(Math.sin(j * 0.25) * 2 * dir); T(im, bx, j, EA, 0); T(im, bx + 1, j, EA, 0); T(im, bx + 2, j, EA, 2.4); }
  }
  // worm casts on the surface? no: they would break the walking line. Two rootlets of old eelgrass, pale threads
  crust(im, 0);
  return im;
}

// 13. an oyster-shell midden: dump on dump of whole shells (big rough plates, edge-on, tilted, cupped) between thin silt bands, packed
// in dark silt; a crust of crushed shell on top
function oysterMidden() {
  const im = mkI(S, DT, 1);
  const bands = [[4, 22], [26, 46], [50, 64], [68, 92], [96, 112], [115, 126]];          // the dumps; between them, silt
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const inB = bands.some(([a, b]) => y >= a && y < b); T(im, x, y, inB ? DT : EA, inB ? 0.8 : 1.6 + (y % 3 === 0 ? 0.3 : 0)); }
  bands.forEach(([a, b], n) => {
    for (let k = 0; k < (b - a) * 0.95; k++) {
      const w = 8 + Math.floor(h3(k, n, 3) * 9), x0 = Math.floor(h3(k, n, 1) * S), y0 = a + 1 + Math.floor(h3(k, n, 2) * (b - a - 4)), sl = (h3(k, n, 4) - 0.5) * 0.6, cup = h3(k, n, 5) < 0.4 ? 1 : -1, sd = k * 7 + n;
      for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, dy = Math.round(sl * (i - w / 2) + cup * (Math.pow(2 * u - 1, 2) - 1) * 1.4), th = 2 + (u > 0.15 && u < 0.85 ? 1 : 0) + (u > 0.35 && u < 0.6 && h3(sd, 1, 6) < 0.5 ? 1 : 0);
        for (let j = 0; j < th; j++) { let R = BN, t = j === 0 ? 1.4 : j === th - 1 ? 0 : 0.7; if (j === 0 && cup > 0 && u > 0.3 && u < 0.7) { R = ST; t = 3.4; } if (j === 1 && (i + sd) % 5 === 0) t = 0.6; if (i === w - 1 && j === 0) t += 0.4; T(im, x0 + i, y0 + dy + j, R, t); }
        T(im, x0 + i, y0 + dy + th, DT, 0.2); }
    }
  });
  for (let x = 0; x < S; x++) { T(im, x, 0, BN, 1.6); T(im, x, 1, BN, 0.8); T(im, x, 2, DT, 1.2); T(im, x, 3, DT, 0.6); }
  for (let i = 0; i < S; i += 4 + Math.floor(h3(i, 1, 9) * 4)) { const w = 2 + Math.floor(h3(i, 2, 9) * 3); for (let q = 0; q < w; q++) { T(im, i + q, 0, BN, q === w - 1 ? 2.6 : 2); T(im, i + q, 1, BN, 1.2); } }
  crust(im, 0);
  return im;
}

// 14. a greased slipway: a longitudinal skid (glossy with tallow, dogged down) on sleepers bedded in rubble
function slipway() {
  const im = mkI(S, EA, 0);
  // the rubble bed: packed rounded stones, darker as it goes down
  for (let r = 0; r < 21; r++) for (let c = 0; c < 18; c++) { const y = 13 + r * 6 + Math.floor(h3(r, c, 1) * 3), x = c * 8 + Math.floor(h3(r, c, 2) * 5) + (r % 2) * 4, rx = 2 + Math.floor(h3(r, c, 3) * 3), ry = 2 + Math.floor(h3(r, c, 4) * 2), q = h3(r, c, 5);
    if (y > S - 4) continue; pebble(im, x, y, rx, ry, q < 0.5 ? ST : q < 0.75 ? EA : IR, (q < 0.5 ? 2.2 : q < 0.75 ? 2.8 : 2.2) - r * 0.02); }
  for (let x = 0; x < S; x++) { lift(im, x, 11, -2); lift(im, x, 12, -1); }
  // sleepers end-on every 32, the rubble packed round them
  for (let sx = 6; sx < S; sx += 32) { for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { const r = Math.hypot(i - 7.5, j - 8), ring = Math.floor(r / 2) % 2; let t = 2.4 + (ring ? -0.5 : 0); if (j === 0) t = 0.6; if (i === 15) t += 0.6; if (i === 0) t -= 0.8; if (j === 15) t = 0.5; if (r < 1.2) t = 1.2; T(im, sx + i, 11 + j, WD, t); }
    for (let j = 27; j < 30; j++) for (let i = -1; i < 17; i++) lift(im, sx + i, j, -1); }
  // the skid: tarred oak, the top glossy with tallow (moon on grease), runs of grease down its face, an iron dog every 64
  for (let x = 0; x < S; x++) for (let j = 0; j < 11; j++) T(im, x, j, TAR, j === 0 ? 3.6 : j === 1 ? 2.8 : j === 10 ? 0.2 : j === 9 ? 1 : 2.1 + (Math.floor((x + 50) / 80) % 2 ? 0.3 : 0));
  grainH(im, 0, 2, S, 7, TAR, 2.1, 21, { n: 6 });
  glint(im, 0, 0, S, 4, CL, 5);
  for (let k = 0; k < 6; k++) { const gx = Math.floor(h3(k, 1, 22) * S), len = 4 + Math.floor(h3(k, 2, 22) * 9); for (let j = 1; j < 1 + len; j++) { T(im, gx, j, TAR, 0.6); T(im, gx + 1, j, TAR, j < 3 ? 4 : 3); } }
  for (const dx of [20, 84]) glyph(im, dx, 2, 'abbbbbbc|a......c|a......c|d......e', { a: IR[2], b: IR[3], c: IR[4], d: IR[1], e: IR[2] });
  for (let j = 2; j < 9; j++) { T(im, 60, j, TAR, 0.3); T(im, 61, j, TAR, 3.2); }
  crust(im, 0);
  return im;
}

// 15. shingle: loose rounded stones of many sizes and stones (flint, slate, sandstone, quartz), graded small on top to large below,
// packed so the lower ones lie in front; every top wet with a moon glint
function shingle() {
  const im = mkI(S, EA, 0), fam = [[ST, 2.6], [IR, 2.5], [HL, 2.5], [EA, 3.3], [GM, 1.4], [BN, 1.2], [ST, 3.4]];
  const st = [];
  for (let r = 0; r < 34; r++) { const y = r * 4 - 2, big = y > 40 ? Math.min(1, (y - 40) / 60) : 0; let x = Math.floor(h3(r, 0, 1) * 6);
    while (x < S + 8) { const rx = 2 + Math.floor(h3(x, r, 2) * (2 + big * 4)), ry = Math.max(1, Math.round(rx * (0.55 + h3(x, r, 3) * 0.25))), f = fam[Math.floor(h3(x, r, 4) * fam.length)];
      st.push([x + rx, y + Math.floor(h3(x, r, 5) * 3), rx, ry, f[0], f[1] + (h3(x, r, 6) - 0.5) * 0.6]); x += rx * 2 + Math.floor(h3(x, r, 7) * 2); } }
  st.sort((p, q) => p[1] - q[1]);
  for (const [x, y, rx, ry, R, b] of st) pebble(im, x, y, rx, ry, R, b, { wet: rx >= 3 ? 2 : 0 });
  // the top: a raked line of fine wet shingle
  for (let x = 0; x < S; x++) { const q = h3(x >> 1, 0, 9); T(im, x, 0, q < 0.35 ? ST : q < 0.7 ? GM : IR, q < 0.35 ? 3.6 : q < 0.7 ? 2 : 3.4); T(im, x, 1, EA, 1.6 + (q > 0.8 ? 0.6 : 0)); }
  crust(im, 0);
  return im;
}

// 16. drowned floorboards: a level skin of standing water over sunk boards; under them flooded bays between the joists, silt risen in
// the bays, the sill beam the joists stand on, and the rubble footing under the sill
function drownedBoards() {
  const im = mkI(S, EA, 1), JX = [8, 51, 94];
  // the rubble footing (rows 76 down)
  for (let r = 0; r < 9; r++) for (let c = 0; c < 12; c++) { const y = 80 + r * 6 + Math.floor(h3(r, c, 1) * 2), x = c * 11 + (r % 2) * 5 + Math.floor(h3(r, c, 2) * 3), rx = 3 + Math.floor(h3(r, c, 3) * 3), ry = 2 + Math.floor(h3(r, c, 4) * 2);
    if (y < S - 3) pebble(im, x, y, rx, ry, h3(r, c, 5) < 0.7 ? ST : EA, h3(r, c, 5) < 0.7 ? 1.8 : 2.4); }
  // the sill beam (rows 64..75), side-on, rotten at the top, spiked to the joists
  for (let x = 0; x < S; x++) for (let j = 64; j < 76; j++) T(im, x, j, WD, j === 64 ? 2.2 : j === 75 ? 0.3 : j === 74 ? 0.9 : 1.4 + (Math.floor((x + 9) / 45) % 2 ? 0.3 : 0));
  grainH(im, 0, 66, S, 7, WD, 1.4, 41, { n: 6 });
  for (const [rx, rw] of [[30, 9], [77, 6], [118, 7]]) for (let i = 0; i < rw; i++) { T(im, rx + i, 64, EA, 0.6); if (i > 0 && i < rw - 1) T(im, rx + i, 65, EA, 1); }
  for (let x = 0; x < S; x++) { lift(im, x, 76, -2); lift(im, x, 77, -1); }
  // silt risen in the bays (rows 34..63), banded, a shell or two, eel holes
  for (let y = 34; y < 64; y++) for (let x = 0; x < S; x++) { const b = Math.floor((y - 34) / 6) % 3; T(im, x, y, b === 1 ? DT : EA, b === 0 ? 1.5 : b === 1 ? 1 : 0.7); }
  for (const [hx, hy] of [[34, 36], [80, 37], [116, 36]]) { glyph(im, hx, hy, 'abba|.cc.', { a: EA[0], b: EA[0], c: EA[2] }); for (let j = 2; j < 12; j++) { const bx = hx + 1 + Math.round(Math.sin(j * 0.3) * 1.5); T(im, bx, hy + j, EA, 0); T(im, bx + 1, hy + j, EA, 0); } }
  for (let c = 0; c < 4; c++) glyph(im, 24 + c * 31, 44 + (c % 2) * 9, '.aaba.|cadadb|.cccc.', { a: BN[1], b: BN[0], c: EA[0], d: BN[1] });
  // the flooded bays: dark still water under the boards, a dim level reflection, weed hanging from the boards into it
  for (let y = 12; y < 34; y++) for (let x = 0; x < S; x++) T(im, x, y, WA, y < 14 ? 0 : 0.6 + (y > 26 ? 0.4 : 0));
  for (const ry of [19, 27]) glint(im, 7 + ry, ry, S - 20, ry, MI, ry === 19 ? 1 : 0.6);
  for (let x = 0; x < S; x++) { T(im, x, 33, EA, 2.2); T(im, x, 34, EA, 1.8); }
  for (let k = 0; k < 10; k++) strand(im, Math.floor(h3(k, 1, 3) * S), 12, 5 + Math.floor(h3(k, 2, 3) * 10), k % 2 ? GR : SL, 1.4, k, { sway: 0.8 });
  // the joists, end-on in the water and side-on where the silt holds them, down to the sill
  for (const jx of JX) for (let y = 12; y < 64; y++) for (let i = 0; i < 13; i++) { const r = Math.hypot(i - 6, y - 19), ring = Math.floor(r / 2) % 2;
    let R = y < 34 ? MI : WD, t = y < 26 ? 1.6 + (ring ? -0.5 : 0) : y < 34 ? 1.4 + cyl(i, 13) * 0.6 : 1.2 + cyl(i, 13) * 0.7; if (i === 0) t -= 0.7; if (i === 12) t += 0.6; if (y === 12) t = 0.4; T(im, jx + i, y, R, t); }
  for (const jx of JX) { glyph(im, jx + 5, 62, 'ab|cd', { a: IR[2], b: IR[3], c: IR[1], d: IR[1] }); }
  // the boards: long, side-on, under the water (so seen in its cold tones), nail heads rusted, a rotten hole, butt joints
  for (let x = 0; x < S; x++) for (let j = 4; j < 12; j++) T(im, x, j, MI, j === 4 ? 2.4 : j === 11 ? 0.3 : j === 10 ? 1 : 1.6 + (Math.floor((x + 18) / 58) % 2 ? 0.3 : 0));
  grainH(im, 0, 5, S, 5, MI, 1.6, 31, { n: 6 });
  for (const bx of [40, 98]) for (let j = 5; j < 11; j++) { T(im, bx, j, MI, 0.2); T(im, bx + 1, j, MI, 2.4); }
  for (let x = 6; x < S; x += 21) { P(im, x, 6, RU[1]); P(im, x + 1, 6, RU[2]); P(im, x, 7, RU[0]); }
  glyph(im, 70, 7, '.aaaa.|abbbbc|.dddd.', { a: MI[0], b: WA[0], c: MI[1], d: MI[2] });
  // the water's skin over all of it: the walked line, level, with the moon broken on it
  for (let x = 0; x < S; x++) { T(im, x, 0, WA, 3); T(im, x, 1, WA, 2.4); T(im, x, 2, WA, 2); T(im, x, 3, WA, 1.6); }
  glint(im, 0, 0, S, 11, MO, 0); glint(im, 13, 1, S - 30, 12, CL, 4);
  crust(im, 0);
  return im;
}

// 17. an eelgrass bank: the blades combed flat by the ebb into a glossy mat on top; under it the rhizome runner with its nodes, root
// tufts and leaf sheaths; the silt bank below with clods, old dead rhizome and shells
function eelgrass() {
  const im = mkI(S, EA, 1);
  for (let y = 12; y < S - 1; y++) for (let x = 0; x < S; x++) { const b = Math.floor((y - 12 + Math.round(Math.sin(x * 0.05) * 2)) / 11) % 4; T(im, x, y, b === 2 ? DT : EA, [1.4, 1, 1.3, 0.7][b]); }
  for (let k = 0; k < 40; k++) { const cx = Math.floor(h3(k, 1, 30) * S), cy = 24 + Math.floor(h3(k, 2, 30) * 100), w = 3 + Math.floor(h3(k, 3, 30) * 5); for (let i = 0; i < w; i++) { T(im, cx + i, cy, EA, 2.2); T(im, cx + i, cy + 1, EA, i === w - 1 ? 1.8 : 1.6); if (i > 0 && i < w - 1) T(im, cx + i, cy + 2, EA, 0.4); } }
  // old dead rhizome deep in the bank: dark segments with their nodes
  for (let k = 0; k < 9; k++) { const x0 = Math.floor(h3(k, 4, 31) * S), y0 = 40 + Math.floor(h3(k, 5, 31) * 80), len = 10 + Math.floor(h3(k, 6, 31) * 16), sl = (h3(k, 7, 31) - 0.5) * 0.4;
    for (let i = 0; i < len; i++) { const y = y0 + Math.round(i * sl); T(im, x0 + i, y, BL, (i % 7 === 0 ? 0.2 : 1.1)); T(im, x0 + i, y + 1, BL, 0.4); } }
  for (let c = 0; c < 6; c++) glyph(im, Math.floor(h3(c, 1, 8) * S), 40 + Math.floor(h3(c, 2, 8) * 80), '.aaba.|cadadb|.cccc.', { a: BN[2], b: BN[1], c: BN[0], d: BN[1] });
  // the live runner under the mat: a pale stem wandering, a node every 9 with a root tuft down and a sheath up to the mat
  const ry = (x) => 17 + Math.round(Math.sin(x * 0.049 + 1) * 3);
  for (let x = 0; x < S; x++) { T(im, x, ry(x), SL, 3); T(im, x, ry(x) + 1, SL, 1.8); }
  for (let x = 4; x < S; x += 9) { const y = ry(x); glyph(im, x - 1, y - 1, 'abc|dbe', { a: SL[2], b: SL[1], c: SL[3], d: SL[0], e: SL[1] });
    const n = 3 + Math.floor(h3(x, 1, 2) * 3); for (let r = 0; r < n; r++) { const len = 4 + Math.floor(h3(x, r, 3) * 9), dx = r - (n >> 1); for (let j = 2; j < 2 + len; j++) T(im, x + dx + Math.round((j / len) * dx * 0.8), y + j, GM, j < 4 ? 1.3 : 0.8); }
    for (let j = 12; j < y - 1; j++) { T(im, x, j, GR, 1.4); T(im, x + 1, j, GR, 2); } }
  // the mat: blades lying flat to the east in five layers, each a 2-px ribbon (lit top, dark under) whose end curls down
  for (let x = 0; x < S; x++) { for (let j = 0; j < 11; j++) T(im, x, j, GR, 0.6); T(im, x, 11, EA, 0.3); T(im, x, 12, EA, 0.6); }
  for (let l = 0; l < 5; l++) { let x = Math.floor(h3(l, 0, 3) * 10);
    while (x < S + 20) { const len = 16 + Math.floor(h3(x, l, 4) * 30), y0 = 9 - l * 2 + (h3(x, l, 5) < 0.3 ? 1 : 0), b = [1.4, 1.8, 2.2, 2.6, 3][l];
      for (let i = 0; i < len; i++) { const dy = i > len - 6 ? 1 : 0; T(im, x + i, y0 + dy, GR, b + (l === 4 && i % 11 < 7 ? 0.5 : 0)); T(im, x + i, y0 + dy + 1, GR, b - 1.2); }
      for (let j = y0 + 2; j < 12; j++) T(im, x, j, GR, b - 0.6);
      if (l >= 3 && h3(x, l, 6) < 0.4) for (let i = 3; i < 8; i++) T(im, x + i, y0, CL, 4);
      x += 9 + Math.floor(h3(x, l, 7) * 12); } }
  crust(im, 0);
  return im;
}

export const ITEMS = [
  { k: 'wh_deck_section', title: 'Wharf decking in section: deal ends on a spiked stringer', kind: 'floor', paint: deckSection },
  { k: 'wh_black_silt', title: 'Black silt in level bands, shells and eel holes', kind: 'floor', paint: blackSilt },
  { k: 'wh_oyster_midden', title: 'Oyster-shell midden packed in silt', kind: 'floor', paint: oysterMidden },
  { k: 'wh_slipway', title: 'Greased slipway skid on sleepers in rubble', kind: 'floor', paint: slipway },
  { k: 'wh_shingle', title: 'Wet shingle of many stones and sizes', kind: 'floor', paint: shingle },
  { k: 'wh_drowned_boards', title: 'Drowned floorboards under standing water', kind: 'floor', paint: drownedBoards },
  { k: 'wh_eelgrass', title: 'Eelgrass bank: a combed mat over rhizomes', kind: 'floor', paint: eelgrass },
];
