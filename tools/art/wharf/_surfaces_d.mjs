// Drowned Wharf surfaces, part D: the five ceilings (soffits). Roster in _surfaces_a.mjs.
//  wh_ceil_underdeck | wh_ceil_hull | wh_ceil_netloft | wh_ceil_truss | wh_ceil_sailcloth
// The engine lays a ceiling's LAST row on the underside of what hangs overhead and shows its bottom two tiles, so the soffit's story
// is told in the bottom rows; above it the same construction carries on into the mass.
import { roll, P, T, G, glyph, h3, mkI, grainH, grainV, trenail, washer, barnacle, strand, glint, ropeH, lashing, cyl, cylH, lift, field, idx, TAR, WD, BL, RG, LF, GR, SL, BN, EA, DT, WA, MI, MO, CL, IR, RU, ST, DP, GM, LM, HL } from './_surfaces_kit.mjs';

const S = 128;

// an end-on timber w x h: rings about an off-centre heart, a check, lit top and east, dark foot and west
function endGrain(im, x, y, w, h, R, b, sd) {
  const hx = w * (0.4 + 0.2 * h3(sd, 1, 1)), hy = h * (0.4 + 0.2 * h3(sd, 2, 1)), sp = 1.7 + h3(sd, 3, 1) * 0.5;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const r = Math.hypot(i - hx, j - hy), ring = Math.floor(r / sp) % 2; let t = b + (ring ? -0.6 : 0.1);
    if (r < 1.2) t = b - 1.2; if (j === 0) t += 0.8; if (i === w - 1) t += 0.6; if (i === 0) t -= 0.9; if (j === h - 1) t = b - 1.8; T(im, x + i, y + j, R, t); }
  for (let j = Math.round(hy) - 5; j < Math.round(hy); j++) T(im, x + Math.round(hx) + 1 + (j < hy - 3 ? 1 : 0), y + j, R, b - 1.6);
}

// 18. under the wharf: a grillage of stringers and beam ends carrying the deck; the deck's planks over the last row of joists, and
// in the bays between the joists weed beards and drips hang from the deck's underside
function underDeck() {
  const im = mkI(S, WA, 0);
  // the grillage above (rows 0..95): three courses, each a run of beam ends with dark between, then a stringer side-on
  for (let c = 0; c < 3; c++) { const y0 = c * 32, off = (c * 21) % 32;
    for (let x = 0; x < S; x++) for (let j = 0; j < 16; j++) T(im, x, y0 + j, WA, j < 2 ? 0 : 0.4);
    for (let bx = off; bx < S + off; bx += 32) endGrain(im, bx, y0, 14, 16, WD, 1.9, c * 5 + bx);
    for (let x = 0; x < S; x++) for (let j = 16; j < 32; j++) T(im, x, y0 + j, WD, j === 16 ? 2.4 : j === 31 ? 0.3 : j === 30 ? 0.9 : j === 23 ? 0.6 : j === 24 ? 2 : 1.5 + (Math.floor((x + c * 40) / 64) % 2 ? 0.3 : 0));
    grainH(im, 0, y0 + 17, S, 13, WD, 1.5, 70 + c, { n: 8 });
    for (let x = (c * 11) % 24 + 4; x < S; x += 24) glyph(im, x, y0 + 26, 'ab|cd', { a: IR[1], b: IR[3], c: IR[0], d: IR[1] });
  }
  // the deck planks (rows 96..105) side-on, seen from under: butt joints, tar squeezed through the seams
  for (let x = 0; x < S; x++) for (let j = 96; j < 106; j++) T(im, x, j, WD, j === 96 ? 0.4 : j === 105 ? 0.4 : j === 104 ? 1 : 1.7 + (Math.floor((x + 12) / 50) % 2 ? 0.3 : 0));
  grainH(im, 0, 97, S, 7, WD, 1.7, 77, { n: 5 });
  for (const bx of [12, 62, 112]) for (let j = 97; j < 105; j++) { T(im, bx, j, WD, 0.3); T(im, bx + 1, j, WD, 2.6); }
  // the joists (rows 106..127) end-on every 32, the bays between them black, wet, bearded
  for (let x = 0; x < S; x++) for (let j = 106; j < S; j++) T(im, x, j, WA, j < 109 ? 0 : 0.6 + (j > 120 ? 0.2 : 0));
  for (let jx = 9; jx < S; jx += 32) { endGrain(im, jx, 106, 13, 22, WD, 2.2, jx); for (let j = 106; j < S; j++) { lift(im, jx - 1, j, -1); } }
  for (let k = 0; k < 16; k++) { const bay = Math.floor(h3(k, 1, 4) * 4), x = bay * 32 + 24 + Math.floor(h3(k, 2, 4) * 15), len = 5 + Math.floor(h3(k, 3, 4) * 14); strand(im, x, 106, len, k % 3 === 0 ? SL : GR, k % 3 === 0 ? 1.8 : 2, k, { sway: 0.7 }); }
  // drips gathering at the seams and falling as beads
  for (let k = 0; k < 6; k++) { const x = (k * 21 + 30) % S; if ((x - 9 + S) % 32 < 14) continue; T(im, x, 106, CL, 3); T(im, x, 107, CL, 2); T(im, x, 112 + (k % 3) * 4, CL, 3); }
  return im;
}

// 19. an upturned boat used as a roof, from inside: the keelson along the top, steam-bent ribs every 16 crossing the clinker lands
// (a rove on every rib at every land), the inwale and gunwale with its rowlock chocks along the bottom
function hullCeil() {
  const im = mkI(S, GM, 0.8), hs = [12, 11, 12, 12, 11, 12, 12, 11, 12];      // 105 rows of strakes under the keelson (rows 0..10)
  // strakes seen from inside: each land a stepped line (the edge of the next strake, dark under, lit on it)
  let y = 11; hs.forEach((h, k) => { for (let x = 0; x < S; x++) for (let j = 0; j < h; j++) { const b = [0.9, 1.2, 0.7][(k + Math.floor((x + k * 30) / 70)) % 3]; T(im, x, y + j, GM, j === 0 ? 1.8 : j === 1 ? 1.4 : j === h - 1 ? 0.1 : j === h - 2 ? 0.4 : b); }
    grainH(im, 0, y + 2, S, h - 4, GM, 0.9, 30 + k, { n: 4 }); y += h; });
  // the keelson: a heavy timber along the top, bolted down through the ribs
  for (let x = 0; x < S; x++) for (let j = 0; j < 11; j++) T(im, x, j, WD, j === 0 ? 2.8 : j === 10 ? 0.3 : j === 9 ? 1 : 1.9);
  grainH(im, 0, 1, S, 8, WD, 1.9, 9, { n: 6 });
  // ribs: thin, steam-bent (a slight lean as they curve away up into the dark), shadow to the west, a rove at every land
  for (let r = 0; r < 8; r++) { const rx = r * 16 + 5, lean = r % 2 ? 1 : -1;
    for (let yy = 11; yy < 116; yy++) { const ox = rx + Math.round(lean * (yy - 11) * 0.02); lift(im, ox - 1, yy, -1); for (let i = 0; i < 5; i++) T(im, ox + i, yy, WD, i === 0 ? 1.2 : i === 4 ? 3 : 2.1 + (i === 3 ? 0.4 : 0)); }
    let ly = 11; hs.forEach((h) => { ly += h; const ox = rx + Math.round(lean * (ly - 11) * 0.02); glyph(im, ox + 1, ly - 3, 'abc|dee', { a: RU[1], b: RU[2], c: RU[3], d: RU[0], e: RU[1] }); });
    glyph(im, rx + 1, 3, 'ab|cd', { a: IR[2], b: IR[4], c: IR[1], d: IR[2] }); }
  // the inwale and gunwale (rows 116..127): a rail inside the ribs' feet, the sheer strake, rowlock chocks, the gunwale's worn edge
  for (let x = 0; x < S; x++) for (let j = 116; j < S; j++) T(im, x, j, WD, j === 116 ? 3.2 : j === 117 ? 2.6 : j === 122 ? 0.6 : j === 123 ? 2.8 : j === S - 1 ? 0.8 : j > 123 ? 2 : 2.1);
  grainH(im, 0, 118, S, 4, WD, 2.1, 51, { n: 4 }); grainH(im, 0, 124, S, 3, WD, 2, 52, { n: 3 });
  for (const cx of [28, 92]) { for (let i = 0; i < 12; i++) for (let j = 0; j < 6; j++) T(im, cx + i, 110 + j, WD, j === 0 ? 3.4 : i === 11 ? 3 : i === 0 ? 1.4 : 2.4); glyph(im, cx + 4, 112, 'aaaa|bbbb', { a: WD[0], b: WD[1] }); }
  for (let x = 6; x < S; x += 16) glyph(im, x, 119, 'ab|cd', { a: IR[1], b: IR[3], c: IR[0], d: IR[1] });
  return im;
}

// 20. a net-loft ceiling: sarking boards, a row of rafter ends, and nets thrown over the rafters to dry, hanging in swags between them
// with cork floats along the low edge; a second, darker net further back
function netLoft() {
  const im = mkI(S, TAR, 1);
  // sarking and purlins above (rows 0..79): dark boards, a purlin side-on every 40 rows
  for (let y = 0; y < 80; y++) for (let x = 0; x < S; x++) { const by = y % 40; T(im, x, y, by < 9 ? WD : TAR, by === 0 ? 2.4 : by < 8 ? 1.6 : by === 8 ? 0.2 : (x % 12 === 0 ? 0.3 : 1.2)); }
  grainH(im, 0, 1, S, 6, WD, 1.6, 3, { n: 5 }); grainH(im, 0, 41, S, 6, WD, 1.6, 4, { n: 5 });
  for (let y = 80; y < S; y++) for (let x = 0; x < S; x++) T(im, x, y, TAR, y < 82 ? 0.4 : 0.8);
  // rafter ends, end-on, every 32 (rows 80..93)
  const RX = [10, 42, 74, 106];
  for (const rx of RX) endGrain(im, rx, 80, 11, 14, WD, 2.4, rx);
  // a net: from each rafter end it falls in a swag to the next, the mesh hung between, gathered in folds; floats on the low edge
  const net = (y0, sag, R, b, mesh, ph, floats) => {
    const low = (x) => { const u = (((x - 15) % 32) + 32) % 32 / 32; return y0 + Math.round(sag * Math.sin(Math.PI * u)); };
    for (let x = 0; x < S; x++) { const lo = low(x);
      for (let y = y0 - 2; y < lo; y++) { const v = y - (y0 - 2), sh = Math.cos((2 * Math.PI * x) / 16 + ph), u = x + 1.6 * Math.sin((2 * Math.PI * x) / 16 + ph);
        const a = ((u + v * 0.8) % mesh + mesh) % mesh, c = ((u - v * 0.8) % mesh + mesh) % mesh;
        if (a < 1 && c < 1) T(im, x, y, R, b + 1.2); else if (a < 1 || c < 1) T(im, x, y, R, b + (sh > 0.3 ? 0.8 : sh < -0.3 ? -0.8 : 0)); }
      T(im, x, lo, R, b + 1); T(im, x, lo + 1, R, b - 0.6); }
    if (floats) for (let x = 3; x < S; x += 7) { const lo = low(x + 2); if (lo - y0 < 3) continue; glyph(im, x, lo - 1, '.ab.|cdde|.ff.', { a: WD[3], b: WD[4], c: WD[1], d: WD[3], e: WD[4], f: WD[1] }); }
  };
  net(90, 22, BL, 1, 6, 1.1, false);
  net(92, 33, RG, 2.1, 7, 0.2, true);
  for (const rx of RX) for (let j = 80; j < 94; j++) if (G(im, rx + 5, j) === TAR[1]) lift(im, rx + 5, j, 0);
  return im;
}

// 21. sluice-house trusses: a king-post truss face-on every 128 (principal rafters, struts, an iron king rod and two queen rods with
// nuts and plates), heavy oak tie-beam along the bottom on iron stirrups, sarking and purlin ends dark behind
function truss() {
  const im = mkI(S, TAR, 0.8);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T(im, x, y, TAR, (y % 18 === 0 ? 0.2 : 1) + ((x + y) % 64 === 0 ? 0 : 0));
  for (let k = 0; k < 6; k++) endGrain(im, k * 23 + 4, (k * 37) % 90 + 4, 8, 8, WD, 1.2, k);                         // purlin ends, far back
  const beam = (x0, y0, x1, y1, th, b) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + ((x1 - x0) * s) / n), y = Math.round(y0 + ((y1 - y0) * s) / n);
      for (let i = 0; i < th; i++) T(im, x + i, y, WD, b + (i === 0 ? -0.8 : i === th - 1 ? 1 : i === 1 ? -0.3 : 0)); lift(im, x - 1, y + 1, -1); } };
  // principal rafters from the heels to the apex; struts from the king rod's foot to the rafters' middles
  beam(-2, 112, 58, 0, 10, 2.2); beam(60, 0, 120, 112, 10, 2.2); beam(124, 112, 184, 0, 10, 2.2);
  beam(60, 108, 30, 54, 8, 2); beam(62, 108, 92, 54, 8, 2);
  // the iron rods: king rod at the middle, queen rods under the strut heads; a nut and plate where each meets timber
  const rod = (x, y0, y1) => { for (let y = y0; y < y1; y++) { T(im, x, y, IR, 2); T(im, x + 1, y, IR, 3.6); T(im, x + 2, y, IR, 1.2); }
    for (let i = -2; i < 5; i++) { T(im, x + i, y1 - 2, IR, 3.2); T(im, x + i, y1 - 1, IR, 1.6); } glyph(im, x - 1, y1 - 5, 'abbc|deef', { a: IR[2], b: IR[3], c: IR[4], d: IR[1], e: IR[2], f: IR[3] }); };
  rod(63, 6, 114); rod(35, 60, 114); rod(91, 60, 114);
  // the tie-beam (rows 114..127): heavy oak side-on, the shadow of the truss on its top, iron stirrups round it at the rods
  for (let x = 0; x < S; x++) for (let j = 114; j < S; j++) T(im, x, j, WD, j === 114 ? 3.2 : j === 115 ? 2.6 : j === S - 1 ? 0.4 : j === S - 2 ? 1.2 : 2.1 + (Math.floor((x + 40) / 64) % 2 ? 0.3 : 0));
  grainH(im, 0, 116, S, 9, WD, 2.1, 12, { n: 8 });
  for (const sx of [32, 60, 88]) { for (let j = 114; j < S; j++) { T(im, sx, j, IR, 2.2); T(im, sx + 1, j, IR, 3.4); T(im, sx + 7, j, IR, 2.2); T(im, sx + 8, j, IR, 3); }
    for (let i = 0; i < 9; i++) { T(im, sx + i, S - 2, IR, 3); T(im, sx + i, S - 1, IR, 1.6); } glyph(im, sx + 3, 119, 'ab|cd', { a: IR[3], b: IR[5], c: IR[1], d: IR[2] }); }
  // iron straps at the heels, bolted through rafter and beam
  for (const hx of [2, 118]) { for (let i = 0; i < 10; i++) { T(im, hx + i - 2, 110 - Math.round(i * 0.6), IR, 3.2); T(im, hx + i - 2, 111 - Math.round(i * 0.6), IR, 1.6); } }
  return im;
}

// 22. old sailcloth roofing on spars: cloths seamed side by side, sagging in a belly between lashed spars, creased from the lashings,
// tarred where it leaked, patched with tanned cloth
function sailcloth() {
  const im = mkI(S, GM, 1);
  const SP = [[52, 8], [116, 8]];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let v = ((y - 60 + S) % S) / 64; if (v > 1) v -= 1;                                                        // 0 under the upper spar, 1 at the lower one
    const belly = v < 0.18 ? 1.6 : v < 0.45 ? 1.2 : v < 0.8 ? 0.8 : 0.5, seam = (x + 6) % 22;
    T(im, x, y, GM, belly + (seam === 0 ? -0.6 : seam === 1 ? 0.4 : 0));
    if (seam === 3 && y % 4 < 2) T(im, x, y, GM, belly - 0.6); if (seam === 20 && (y + 2) % 4 < 2) T(im, x, y, GM, belly - 0.6);       // the stitches of the seam
  }
  // creases from the lashing points: a lit ridge and a dark valley running up and out
  for (const [sy] of SP) for (const lx of [10, 58, 100]) for (const dir of [-1, 1]) for (let k = 0; k < 26; k++) { const x = lx + 4 + dir * Math.round(k * 0.9), y = sy - 2 - k + 64 * 0; if (k > 22) break; T(im, x, y - 8 + 64 * 0 - 0, GM, 2); T(im, x + dir, y - 8, GM, 0.3); }
  // patches of tanned cloth sewn on, their stitching round them; tar where the cloth leaked
  for (const [px, py, pw, ph] of [[30, 20, 18, 14], [80, 74, 22, 16], [8, 90, 12, 10]]) {
    for (let j = 0; j < ph; j++) for (let i = 0; i < pw; i++) T(im, px + i, py + j, RG, (j === 0 ? 2.6 : j === ph - 1 ? 1 : i === pw - 1 ? 2.4 : 1.8) + ((i + j) % 7 === 0 ? -0.4 : 0));
    for (let i = 1; i < pw - 1; i += 2) { T(im, px + i, py + 1, RG, 0.6); T(im, px + i, py + ph - 2, RG, 0.6); } for (let j = 2; j < ph - 2; j += 2) { T(im, px + 1, py + j, RG, 0.6); T(im, px + pw - 2, py + j, RG, 0.6); } }
  for (const [tx, ty, tw] of [[60, 30, 9], [110, 84, 7], [20, 64, 6]]) for (let j = 0; j < 12; j++) { const w = Math.max(2, tw - Math.floor(j / 2)); for (let i = 0; i < w; i++) T(im, tx + i - (w >> 1), ty + j, TAR, j < 3 ? 1.6 : 1); }
  // the spars: round poles side-on, the canvas lapped over them, rope lashings every 48
  for (const [sy, sh] of SP) { for (let x = 0; x < S; x++) for (let j = 0; j < sh; j++) T(im, x, sy + j, WD, 2 + cylH(j, sh)); grainH(im, 0, sy + 2, S, sh - 4, WD, 2.2, sy, { n: 4 });
    for (let x = 0; x < S; x++) { T(im, x, sy - 1, GM, 2.2); T(im, x, sy + sh, GM, 0.4); T(im, x, sy + sh + 1, GM, 0.8); }
    for (const lx of [10, 58, 100]) { for (let t = 0; t < 3; t++) for (let j = -1; j <= sh; j++) { const x = lx + t * 3 + Math.round(j * 0.35); T(im, x, sy + j, RG, 2.8); T(im, x + 1, sy + j, RG, 1.8); } } }
  return im;
}

export const ITEMS = [
  { k: 'wh_ceil_underdeck', title: 'Under the wharf: deck, joists and weed beards', kind: 'ceiling', paint: underDeck },
  { k: 'wh_ceil_hull', title: 'Upturned hull: keelson, bent ribs, clinker lands, gunwale', kind: 'ceiling', paint: hullCeil },
  { k: 'wh_ceil_netloft', title: 'Net-loft rafters with nets swagged over them', kind: 'ceiling', paint: netLoft },
  { k: 'wh_ceil_truss', title: 'Sluice-house king-post truss with iron rods', kind: 'ceiling', paint: truss },
  { k: 'wh_ceil_sailcloth', title: 'Patched sailcloth roofing on lashed spars', kind: 'ceiling', paint: sailcloth },
];
