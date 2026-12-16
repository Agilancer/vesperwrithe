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

// 12. black silt in level laminations: shell bits in small heaps, U-shaped eel burrows, round burrow mouths, an unbroken wet sheen on top
function blackSilt() {
  const im = mkI(S, EA, 1);
  let y = 3, k = 0; const tones = [[EA, 0.6], [EA, 1.4], [DT, 1.2], [ST, 1.2], [DT, 0.6], [EA, 1], [DT, 1.7], [EA, 2]];
  while (y < S - 1) { const h = Math.min(S - 1 - y, 2 + Math.floor(h3(k, 1, 5) * 7)), [R, t] = tones[(k * 3 + Math.floor(h3(k, 2, 5) * 2)) % tones.length];
    for (let j = 0; j < h; j++) for (let x = 0; x < S; x++) T(im, x, y + j, R, t + (j === 0 && h > 2 ? 0.4 : 0) + (h3(x >> 3, k, 6) < 0.15 && j === h - 1 ? -0.5 : 0));
    y += h; k++; }
  // broken shell in irregular clusters: a few bits of 2 to 4 px heaped together, lit on top
  for (let c = 0; c < 16; c++) { const cx = Math.floor(h3(c, 1, 7) * S), cy = 10 + Math.floor(h3(c, 2, 7) * 110), n = 3 + Math.floor(h3(c, 3, 7) * 4);
    for (let q = 0; q < n; q++) { const bx = cx + Math.floor(h3(q, c, 8) * 8) - 4, by = cy + Math.floor(h3(q, c, 9) * 4) - 2, v = Math.floor(h3(q, c, 10) * 3);
      glyph(im, bx, by, ['ab|c.', 'aab|cc.', 'ab|cb'][v], { a: BN[1], b: BN[2], c: BN[0] }); } }
  glyph(im, 70, 60, '..a..|.abc.|abbbc|.dbc.|..d..', { a: BN[2], b: BN[1], c: BN[3], d: BN[0] });
  // eel burrows: a U in section, two shafts down from just under the crust joined by a curve, dark, lit on the lower inside wall;
  // and burrows cut across lower down, round dark mouths with a lit lower lip
  for (const [hx, w, d] of [[14, 15, 8], [62, 13, 11], [100, 16, 7]]) {
    for (const sx of [hx, hx + w]) { glyph(im, sx - 1, 3, 'abba|.bb.', { a: EA[1], b: EA[0] }); for (let j = 5; j < 3 + d; j++) T(im, sx, j, EA, 0.2); }
    for (let i = 0; i <= w; i++) { const yy = 3 + d + Math.round(2 * Math.sin((Math.PI * i) / w)); T(im, hx + i, yy, EA, 0.2); } }
  for (const [mx, my] of [[36, 52], [88, 78], [20, 96], [110, 110], [50, 118]]) glyph(im, mx, my, '.aa.|abba|abba|.cc.', { a: EA[0], b: EA[0], c: EA[3] });
  // the surface: a wet crust with one unbroken sheen of moon on it
  for (let x = 0; x < S; x++) { T(im, x, 0, CL, 3); T(im, x, 1, EA, 2.4); T(im, x, 2, EA, 1.4); }
  crust(im, 0);
  return im;
}

// 13. an oyster-shell midden: dump on dump of whole shells 3 to 6 long, lying every way (cupped up or down, tilted), packed in dark silt
// with pockets of bare silt among them; silt bands between the dumps; crushed shell on top
function oysterMidden() {
  const im = mkI(S, DT, 1);
  const bands = [[4, 22], [26, 46], [50, 64], [68, 92], [96, 112], [115, 126]];          // the dumps; between them, silt
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const inB = bands.some(([a, b]) => y >= a && y < b); T(im, x, y, inB ? DT : EA, inB ? 0.7 : 1.6 + (y % 3 === 0 ? 0.3 : 0)); }
  const TILT = [-0.5, -0.34, 0, 0, 0.34, 0.5];
  bands.forEach(([a, b], n) => {
    // pockets of bare silt the shells never filled
    const pk = []; for (let k = 0; k < 3; k++) pk.push([Math.floor(h3(k, n, 7) * S), a + 2 + Math.floor(h3(k, n, 8) * Math.max(1, b - a - 4)), 4 + Math.floor(h3(k, n, 9) * 6), 2 + Math.floor(h3(k, n, 10) * 2)]);
    const inPk = (x, y) => pk.some(([px, py, rx, ry]) => { let dx = Math.abs(x - px); dx = Math.min(dx, S - dx); return (dx / rx) ** 2 + ((y - py) / ry) ** 2 < 1; });
    const sh = [], N = Math.floor(((b - a) * S) / 17);
    for (let k = 0; k < N; k++) { const x = Math.floor(h3(k, n, 1) * S), y = a + 1 + Math.floor(h3(k, n, 2) * Math.max(1, b - a - 3)); if (inPk(x + 2, y)) continue;
      sh.push([x, y, 3 + Math.floor(h3(k, n, 3) * 4), TILT[Math.floor(h3(k, n, 4) * 6)], h3(k, n, 5) < 0.5 ? 1 : -1, 0.3 + h3(k, n, 6) * 0.8]); }
    sh.sort((p, q) => p[1] - q[1]);
    // a shell: a lit top edge and a dark underside, its ends lifted if it lies cupped up, its middle if cupped down, the whole tilted
    // (a big shell is three rows thick in the middle: lit lip, the grey of its back, the dark underside)
    for (const [x, y, w, tl, cup, bb] of sh) { const th = w > 4 ? 3 : 2; for (let i = 0; i < w; i++) { const e = i === 0 || i === w - 1, dy = Math.round((i - (w - 1) / 2) * tl) + (e ? (cup > 0 ? -1 : 0) : (cup > 0 ? 0 : -1)), tk = e ? 2 : th;
      for (let j = 0; j < tk; j++) T(im, x + i, y + dy + j, BN, j === 0 ? bb + 0.6 + (i === w - 1 ? 0.4 : 0) : j === tk - 1 ? bb - 1.1 : bb - 0.3); T(im, x + i, y + dy + tk, DT, 0.3); } }
  });
  for (let x = 0; x < S; x++) { T(im, x, 0, BN, 1.6); T(im, x, 1, BN, 0.8); T(im, x, 2, DT, 1.2); T(im, x, 3, DT, 0.6); }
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

// 15. shingle: rounded stones 4 to 10 px in two families (slate-grey, brown) and three values, wet crowns, a lit crest, darker below
function shingle() {
  const im = mkI(S, EA, 0), fam = [[ST, [2.2, 3, 3.8]], [DT, [1.6, 2.3, 3]]];
  const st = [];
  for (let r = 0; r < 26; r++) { const y = 3 + r * 5; let x = Math.floor(h3(r, 0, 1) * 7);
    while (x < S + 10) { const rx = 2 + Math.floor(h3(x, r, 2) * 4), ry = Math.max(2, Math.round(rx * (0.55 + h3(x, r, 3) * 0.2))), f = fam[h3(x, r, 4) < 0.55 ? 0 : 1], v = f[1][Math.floor(h3(x, r, 5) * 3)];
      st.push([x + rx, y + Math.floor(h3(x, r, 6) * 3), rx, ry, f[0], v]); x += rx * 2 + 1; } }
  st.sort((p, q) => p[1] - q[1]);
  for (const [x, y, rx, ry, R, b] of st) { const d = y > 16 ? 0.8 : 0;
    for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const u = (i + 0.5) / (rx + 0.5), v = (j + 0.5) / (ry + 0.5); if (u * u + v * v > 1) continue;
      const l = u * 0.55 - v * 0.8; T(im, x + i, y + j, R, b - d + (l > 0.4 ? 0.7 : l > -0.2 ? 0 : -0.8) - (v > 0.6 ? 0.4 : 0)); }
    const cx = x + Math.max(1, Math.round(rx * 0.35)), cy = y - ry + 1; T(im, cx, cy, MO, 0); T(im, cx + 1, cy, CL, 4); }
  // the crest: a continuous lit line of fine wet shingle, a darker row under it
  for (let x = 0; x < S; x++) { T(im, x, 0, ST, 4.4); T(im, x, 1, ST, 2.6 + (h3(x >> 2, 0, 9) < 0.4 ? 0.6 : 0)); }
  crust(im, 0);
  return im;
}

// 16. drowned floorboards: a level skin of water over sunk boards (seen through it a step darker, a pixel off), wrack floating on
// it, the boards on plain sleepers bedded in silt
function drownedBoards() {
  const im = mkI(S, DT, 1);
  // silt under everything, laminated, darker going down, a few shell clusters
  for (let y = 10; y < S; y++) for (let x = 0; x < S; x++) { const band = Math.floor((y + Math.round(1.2 * Math.sin(x * 0.05))) / 6); T(im, x, y, band % 3 === 1 ? EA : DT, (band % 3 === 0 ? 1.3 : band % 3 === 1 ? 1.2 : 0.9) - (y > 70 ? 0.3 : 0)); }
  for (let c = 0; c < 10; c++) { const cx = Math.floor(h3(c, 1, 17) * S), cy = 34 + Math.floor(h3(c, 2, 17) * 88); for (let q = 0; q < 4; q++) glyph(im, cx + Math.floor(h3(q, c, 18) * 7), cy + Math.floor(h3(q, c, 19) * 3), 'ab|c.', { a: BN[1], b: BN[2], c: BN[0] }); }
  // the sleepers the boards lie on: plain square ends every 32, bedded in the silt
  for (let sx = 9; sx < S; sx += 32) { for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) T(im, sx + i, 11 + j, TAR, j === 0 ? 2.6 : i === 11 ? 2.2 : i === 0 ? 0.8 : j === 11 ? 0.5 : 1.6); for (let j = 11; j < 23; j++) lift(im, sx - 1, j, -1); }
  // the floorboards, side-on: one board 8 deep, butts here and there, nail heads
  const board = (x, y) => { const k = Math.floor((x + 6) / 43), u = (x + 6) % 43; if (u === 0) return [TAR, 0.3]; return [WD, y === 3 ? 2.8 : y === 10 ? 0.6 : 1.9 + (k % 3 === 1 ? 0.3 : 0) + (u === 42 ? 0.5 : 0)]; };
  for (let x = 0; x < S; x++) for (let y = 3; y < 11; y++) { const [R, t] = board(x, y); T(im, x, y, R, t); }
  for (let x = 15; x < S; x += 32) T(im, x, 6, IR, 2.2);
  // the water: a level surface line, and for two rows under it the boards seen through it, a step darker and shifted a pixel
  for (let x = 0; x < S; x++) { T(im, x, 0, CL, (x % 37) < 9 ? 4 : 3); for (const y of [1, 2]) { const [R, t] = board(x - 1, y + 2); T(im, x, y, R === WD ? WD : TAR, t - 1); } }
  for (let x = 0; x < S; x++) { T(im, x, 3, WA, 1); }
  // wrack floating on it: a few flat clumps lying on the surface
  for (const [wx, w] of [[22, 9], [71, 6], [104, 11]]) for (let i = 0; i < w; i++) { T(im, wx + i, 0, i % 4 === 1 ? GR : BL, i % 4 === 1 ? 2.6 : 2.4); if (i > 1 && i < w - 1) T(im, wx + i, 1, BL, 1.2); }
  crust(im, 0);
  return im;
}

// 17. an eelgrass bank: flat ribbon blades lying combed one way along the top, long wandering rhizomes under them, wet silt below
function eelgrass() {
  const im = mkI(S, DT, 0.8);
  // wet silt under it all, laminated
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const band = Math.floor((y + Math.round(Math.sin(x * 0.07) * 1.5)) / 5); T(im, x, y, band % 2 ? EA : DT, (band % 3 === 0 ? 1.2 : band % 3 === 1 ? 0.9 : 1.4) - (y > 60 ? 0.3 : 0)); }
  for (let c = 0; c < 8; c++) { const cx = Math.floor(h3(c, 1, 27) * S), cy = 30 + Math.floor(h3(c, 2, 27) * 90); for (let q = 0; q < 3; q++) glyph(im, cx + q * 3, cy + (q % 2), 'ab', { a: BN[1], b: BN[2] }); }
  for (let x = 0; x < S; x += 19) glint(im, x, 30 + (x % 3) * 23, 7, x, CL, 2);
  // the rhizome mat (rows 7..18): long runners wandering along it, a step darker than the blades, a node every 9 to 13 with a root
  // going down from it into the silt
  for (let r = 0; r < 10; r++) { const x0 = Math.floor(h3(r, 1, 21) * S), len = 48 + Math.floor(h3(r, 2, 21) * 64), y0 = 9 + Math.floor(h3(r, 3, 21) * 7), per = 26 + h3(r, 4, 21) * 22, amp = 1.2 + h3(r, 5, 21) * 1.4, ph = h3(r, 6, 21) * 6.28;
    let nx = 4 + Math.floor(h3(r, 7, 21) * 6);
    for (let i = 0; i < len; i++) { const x = x0 + i, y = y0 + Math.round(amp * Math.sin((2 * Math.PI * i) / per + ph)), node = i === nx, end = i < 3 || i > len - 4;
      if (node) nx += 9 + Math.floor(h3(r, i, 22) * 5);
      T(im, x, y, GM, node ? 0.3 : end ? 0.8 : 1.2); T(im, x, y + 1, GM, 0.3);
      if (node) for (let j = 2; j < 4 + (i % 2); j++) T(im, x + (j > 2 ? 1 : 0), y + j, GM, 0.3); } }
  // the blades: flat ribbons 1 to 2 px wide, 10 to 20 long, all combed one way along the top; back ones dark, front ones lit
  for (let l = 0; l < 3; l++) for (let k = 0; k < 22; k++) { const x0 = Math.floor(h3(k, l, 23) * S), y0 = 1 + Math.floor(h3(k, l, 24) * 4) + l, len = 10 + Math.floor(h3(k, l, 25) * 11), sl = 0.08 + h3(k, l, 26) * 0.15, wd = h3(k, l, 27) < 0.5 ? 2 : 1, b = [1.6, 2.2, 3][l];
    for (let i = 0; i < len; i++) { const y = y0 + Math.round(i * sl); for (let q = 0; q < wd; q++) T(im, x0 + i, y + q, GR, b - (q === 1 ? 0.8 : 0) + (i === len - 1 ? -0.6 : 0)); } }
  for (let x = 0; x < S; x++) { T(im, x, 0, GR, (x >> 3) % 3 === 1 ? 3.6 : 3.2); }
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
