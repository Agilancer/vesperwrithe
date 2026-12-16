// Drowned Wharf surfaces, part D: the five ceilings (soffits). Roster in _surfaces_a.mjs.
//  wh_ceil_underdeck | wh_ceil_hull | wh_ceil_netloft | wh_ceil_truss | wh_ceil_sailcloth
// The room painter lays a ceiling's LAST row on the underside of what hangs overhead and shows its bottom two tiles (32 rows), so
// every soffit tells its story in the bottom 32 rows; above that the same construction carries on into the mass and wraps both ways.
import { P, T, G, glyph, h3, mkI, grainH, grainV, washer, barnacle, strand, glint, ropeH, cyl, cylH, lift, field, idx, TAR, WD, BL, RG, LF, GR, SL, BN, WA, MI, CL, IR, RU, DP, GM } from './_surfaces_kit.mjs';

const S = 128;

// an end-on squared timber w x h: growth rings about an off-centre heart, a radial check, lit top and east, dark foot and west
function endGrain(im, x, y, w, h, R, b, sd) {
  const hx = w * (0.35 + 0.3 * h3(sd, 1, 1)), hy = h * (0.35 + 0.3 * h3(sd, 2, 1)), sp = 1.9 + h3(sd, 3, 1) * 0.5;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const r = Math.hypot(i + 0.5 - hx, (j + 0.5 - hy) * 1.1), ring = Math.floor(r / sp) % 2; let t = b + (ring ? -0.4 : 0.1);
    if (j === 0) t = b + 1; else if (i === w - 1) t = b + 0.6; else if (i === 0) t = b - 0.8; if (j === h - 1) t = b - 1.6; else if (j === h - 2 && i > 0) t -= 0.4; T(im, x + i, y + j, R, t); }
  const cx = Math.round(hx), cy = Math.round(hy), d = h3(sd, 4, 1) < 0.5 ? -1 : 1;
  for (let k = 0; k < Math.min(5, h - cy - 2); k++) T(im, x + cx + (k > 2 ? d : 0), y + cy + k, R, b - 1.4);
}

// 18. under the wharf: tier on tier of the pier's timber. In each 32-row tier: the deck planks end-on (a row of butts with tarred seams),
// the stringer they lie on side-on, and below it the cap-beam ends with the black wet bays between them, weed bearding the stringer's
// underside, barnacles crusting the beams' feet, drips gathering at the seams
function underDeck() {
  const im = mkI(S, WA, 0.5), PW = [16, 15, 17, 14, 18, 16, 17, 15];
  for (let b = 0; b < 4; b++) {
    const y0 = b * 32, sx = [0, 19, 7, 26][b], wet = field(40 + b, S, 4, 2);
    // the planks' butts (rows 0..6): a dark gap over them, each butt lit on top and on its east edge, tar squeezed out of the seams
    let x = sx + b * 5; PW.forEach((w, k) => { const drop = h3(k, b, 11) < 0.3 ? 1 : 0, bt = 1.5 + h3(k, b, 12) * 0.6;
      for (let i = 0; i < w; i++) for (let j = 0; j < 7; j++) { let t = bt; if (j === 0) t = -9; else if (j === 1 + drop) t = bt + 0.9; else if (j < 1 + drop) t = -9; if (i < 2) t = j === 6 ? 0 : 0.6; else if (i === 2 && t > -9) t -= 0.7; else if (i === w - 1 && t > -9) t += 0.5; if (j === 6 && i >= 2) t = bt - 1.1;
        if (t === -9) T(im, x + i, y0 + j, TAR, 0); else if (i < 2) T(im, x + i, y0 + j, TAR, t); else T(im, x + i, y0 + j, WD, t); }
      if (h3(k, b, 13) < 0.5) for (let j = 2; j < 6; j++) T(im, x + 4 + Math.floor(h3(k, b, 14) * (w - 8)), y0 + j, WD, bt - 0.9);
      if (h3(k, b, 15) < 0.35) { T(im, x, y0 + 7, TAR, 0); T(im, x + 1, y0 + 7, TAR, 1); T(im, x + 1, y0 + 8, TAR, 0); }
      x += w; });
    // the stringer (rows 7..16): side-on, its face lit a shade, a scarf, spikes up into the planks, slime coming on toward its foot
    for (let xx = 0; xx < S; xx++) for (let j = 7; j < 17; j++) { const g = wet(xx, y0 + j); let t = j === 7 ? 0.5 : j === 8 ? 2.3 : j === 16 ? 0.4 : j === 15 ? 0.9 : 1.7 + (Math.floor((xx + b * 37) / 43) % 3 === 1 ? 0.3 : 0);
      if (j >= 14 && j < 16 && g > 0.1) T(im, xx, y0 + j, SL, j === 14 ? 0.8 : 0.4); else T(im, xx, y0 + j, WD, t); }
    grainH(im, 0, y0 + 9, S, 4, WD, 1.7, 60 + b, { n: 6 });
    const sc = (sx + 50 + b * 23) % S; for (let j = 8; j < 16; j++) { T(im, sc + (j - 8), y0 + j, WD, 0.4); T(im, sc + (j - 8) + 1, y0 + j, WD, 2.6); }
    for (let k = 0; k < 4; k++) { const bx = (sx + 9 + k * 32 + 4) % S; washer(im, bx + 3, y0 + 10); }
    // the bays (rows 17..31): black and wet, a further stringer dim in the dark behind; the cap-beam ends every 32
    for (let xx = 0; xx < S; xx++) for (let j = 17; j < 32; j++) T(im, xx, y0 + j, j < 19 ? DP : WA, j < 19 ? 0 : j > 21 && j < 26 ? 1 : 0.4);
    for (let k = 0; k < 4; k++) { const bx = sx + 9 + k * 32, sd = b * 4 + k; endGrain(im, bx, y0 + 17, 14, 15, WD, 1.8, sd);
      for (let j = 17; j < 32; j++) lift(im, bx - 1, y0 + j, -1);
      // slime and barnacles on the lower half of the end
      for (let i = 1; i < 13; i++) if (h3(i >> 1, sd, 16) < 0.6) for (let j = 27 + (h3(i >> 2, sd, 17) < 0.5 ? 0 : 1); j < 31; j++) T(im, bx + i, y0 + j, SL, j === 30 ? 0.4 : 1);
      for (let n = 0; n < 2; n++) barnacle(im, bx + 1 + Math.floor(h3(n, sd, 18) * 9), y0 + 27 + n, h3(n, sd, 19) < 0.5 ? 3 : 4, 0.1); }
    // weed hanging from the stringer into the bays; beads of water at the plank seams and the stringer's lip
    for (let k = 0; k < 9; k++) { const bay = Math.floor(h3(k, b, 20) * 4), wx = sx + 9 + bay * 32 + 15 + Math.floor(h3(k, b, 21) * 14); if (h3(bay, b, 22) < 0.3) continue;
      const len = 5 + Math.floor(h3(k, b, 23) * 9), R = h3(k, b, 24) < 0.3 ? SL : h3(k, b, 24) < 0.7 ? GR : LF; strand(im, wx, y0 + 17, len, R, R === LF ? 1.6 : 1.8, k + b * 9, { sway: 0.6 }); }
    for (let k = 0; k < 3; k++) { const dx = sx + 9 + Math.floor(h3(k, b, 25) * 4) * 32 + 16 + Math.floor(h3(k, b, 26) * 12); T(im, dx, y0 + 17, CL, 3); T(im, dx, y0 + 18, CL, 2); const dy = 21 + Math.floor(h3(k, b, 27) * 7); T(im, dx, y0 + dy, CL, 3); T(im, dx, y0 + dy + 1, MI, 1); }
  }
  return im;
}

// 19. an upturned boat roofing a shed, seen from inside: the keelson along the top, the tarred clinker strakes stepping down, bleached
// steam-bent ribs every 16 crossing them with a rove at every land, the inwale on the ribs' feet and the gunwale with its rowlock chocks
function hullCeil() {
  const im = mkI(S, WD, 1.1), hs = [11, 12, 11, 12, 12, 11, 12, 12, 11];
  // keelson (rows 0..12): a heavy timber, a shadow line above it, bolts down through it
  for (let x = 0; x < S; x++) for (let j = 0; j < 13; j++) T(im, x, j, WD, j === 0 ? 0 : j === 1 ? 2.6 : j === 12 ? 0.3 : j === 11 ? 0.9 : 1.8 + (Math.floor((x + 20) / 56) % 2 ? 0.2 : 0));
  grainH(im, 0, 2, S, 8, WD, 1.8, 9, { n: 6 });
  // the strakes (rows 13..115), dark with old tar, each land sweeping with the sheer: the lap's black shadow, the lower strake's worn edge
  const sheer = (x, k) => Math.round(1.6 * Math.sin((2 * Math.PI * x) / S + 0.5 + k * 0.12));
  let y = 13; hs.forEach((h, k) => { for (let x = 0; x < S; x++) { const o = k ? sheer(x, k) : 0, o2 = k < hs.length - 1 ? sheer(x, k + 1) : 0;
      for (let j = o; j < h + o2; j++) { const b = 1.05 + ((k + Math.floor((x + k * 37) / 61)) % 3 === 0 ? 0.3 : 0), jj = j - o;
        T(im, x, y + j, jj === 0 ? TAR : WD, jj === 0 ? 0.2 : jj === 1 ? 2.3 : jj === 2 ? 1.6 : j === h + o2 - 1 ? 0.6 : b); } }
    grainH(im, 0, y + 4, S, h - 7, WD, 1.05, 30 + k, { n: 5 });
    y += h; });
  // ribs: steam-bent, bowing with the turn of the bilge, a shade paler than the strakes, shadowed to the west; a rove at every land
  for (let r = 0; r < 8; r++) { const rx = r * 16 + 5, bow = (yy) => Math.round(2.2 * Math.sin((Math.PI * (yy - 13)) / 103));
    for (let yy = 13; yy < 116; yy++) { const ox = rx + bow(yy); lift(im, ox - 1, yy, -1); for (let i = 0; i < 5; i++) T(im, ox + i, yy, WD, [1.2, 2, 2.3, 2.7, 1.8][i]); }
    let ly = 13; hs.forEach((h, k) => { if (k) { const yy = ly + sheer(rx, k); glyph(im, rx + bow(yy) + 1, yy + 1, 'ab|cd', { a: RU[1], b: RU[2], c: RU[0], d: RU[1] }); } ly += h; });
    for (let yy = 20 + (r * 13) % 40; yy < 110; yy += 47) for (let j = 0; j < 9; j++) T(im, rx + bow(yy + j) + 2, yy + j, WD, 1.5);
    glyph(im, rx + 1, 5, 'ab|cd', { a: IR[2], b: IR[3], c: IR[1], d: IR[2] }); }
  // inwale and gunwale (rows 112..127): the inwale laid on the ribs' feet, chocks for the rowlocks, the bleached gunwale
  for (let x = 0; x < S; x++) for (let j = 112; j < S; j++) T(im, x, j, j > 118 && j < S - 1 ? GM : WD, j === 112 ? 2.6 : j === 113 ? 2 : j === 117 ? 0.5 : j === 118 ? 0.2 : j === 119 ? 1.3 : j === S - 2 ? 0.4 : j === S - 1 ? 0.2 : j < 117 ? 1.6 : 0.9);
  grainH(im, 0, 113, S, 3, WD, 1.7, 51, { n: 4 }); grainH(im, 0, 120, S, 5, GM, 0.9, 52, { n: 5 });
  for (const cx of [26, 90]) { for (let i = 0; i < 14; i++) for (let j = 0; j < 5; j++) T(im, cx + i, 107 + j, WD, j === 0 ? 2.8 : j === 4 ? 0.6 : i === 13 ? 2.4 : i === 0 ? 1 : 1.9);
    for (let i = 4; i < 10; i++) { T(im, cx + i, 108, WD, 0.3); T(im, cx + i, 109, WD, 0.3); } lift(im, cx + 14, 108, -1); lift(im, cx + 14, 109, -1); }
  for (let x = 11; x < S; x += 16) glyph(im, x, 121, 'ab|cd', { a: IR[1], b: IR[2], c: IR[0], d: IR[1] });
  return im;
}

// 20. a net-loft ceiling: dark sarking with purlins, oars and a sweep laid up on them, a coil hung from a peg; along the bottom the
// rafter ends, and nets thrown over the rafters to dry, hanging in swags between them with the cork floats on their head-rope
function netLoft() {
  const im = mkI(S, TAR, 1);
  // sarking boards: long boards in courses of 8, butts staggered, a hair of light on each board's top edge
  for (let y = 0; y < 96; y++) for (let x = 0; x < S; x++) { const c = Math.floor(y / 12), by = y % 12, bx = (x + c * 53) % 128; let t = 1.1 + (h3(c, 0, 3) < 0.4 ? 0.25 : 0);
    if (by === 0) t = 0.2; else if (by === 1) t += 0.5; if (bx === 0) t = 0.3; else if (bx === 1) t += 0.6; T(im, x, y, TAR, t); }
  for (let c = 0; c < 8; c++) grainH(im, 0, c * 12 + 2, S, 9, TAR, 1.1, 90 + c, { n: 4 });
  // purlins side-on (rows 22..31 and 60..69), an oar and a sweep laid up along them, a rope coil on a peg
  for (const py of [22, 60]) { for (let x = 0; x < S; x++) for (let j = 0; j < 10; j++) T(im, x, py + j, WD, j === 0 ? 2.4 : j === 9 ? 0.3 : j === 8 ? 0.9 : 1.6); grainH(im, 0, py + 1, S, 7, WD, 1.6, py, { n: 6 });
    for (let x = 0; x < S; x++) lift(im, x, py + 10, -0.7); }
  const oar = (x0, y, len, blade) => { for (let i = 0; i < len; i++) for (let j = 0; j < 3; j++) T(im, x0 + i, y + j, GM, j === 0 ? 2.6 : j === 1 ? 1.8 : 0.9);
    for (let i = 0; i < 18; i++) { const hh = i < 4 ? 3 + i : 6; for (let j = 0; j < hh; j++) T(im, x0 + len + i, y - hh + 3 + j, GM, j === 0 ? 2.8 : j === hh - 1 ? 0.8 : 2 - (i > 14 ? 0.3 : 0)); }
    for (let j = 0; j < 3; j++) { T(im, x0 - 1, y + j, GM, 0.6); T(im, x0 - 2, y + j, GM, 1.4); } if (blade) for (let i = 4; i < 17; i += 3) T(im, x0 + len + i, y - 1, GM, 1.2); };
  oar(4, 19, 70, true); oar(70, 57, 34, false);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 48; i++) T(im, 52 + i, 19 + j, WD, j === 0 ? 2.8 : j === 1 ? 2 : 1);
  // the coil: a peg in the lower purlin, the coil hanging under it in turns
  const kx = 18; glyph(im, kx + 4, 66, 'ab|cd', { a: WD[3], b: WD[4], c: WD[1], d: WD[2] });
  for (let yy = 70; yy < 92; yy++) { const v = (yy - 70) / 21, hw = Math.round(1 + 5 * Math.sin(Math.PI * Math.min(1, v * 0.62 + 0.08)));
    for (let side = -1; side <= 1; side += 2) for (let k = 0; k < 4; k++) { const x = kx + 5 + side * (hw - k) + (side < 0 ? 0 : 0); T(im, x, yy, RG, (k === 0 ? (side > 0 ? 2.6 : 1) : k === 1 ? 2.2 : k === 2 ? 1.6 : 1.2) - ((yy + k * 2) % 3 === 0 ? 0.5 : 0)); } }
  for (let i = 0; i < 11; i++) for (let j = 88; j < 92; j++) T(im, kx + i, j, RG, j === 88 ? 2.4 : j === 91 ? 0.8 : 1.8 - ((i + j) % 3 === 0 ? 0.5 : 0));
  for (let j = 70; j < 75; j++) for (let i = 3; i < 8; i++) T(im, kx + i, j, RG, (j - 70) % 2 ? 1.2 : 2.6);
  // the rafter ends (rows 96..108), end-on, every 32
  for (let x = 0; x < S; x++) for (let y = 96; y < S; y++) T(im, x, y, TAR, y === 96 ? 0.2 : 0.7);
  const RX = [10, 42, 74, 106];
  RX.forEach((rx, k) => endGrain(im, rx, 96, 12, 13, WD, 2, 50 + k));
  // a net: from each rafter end a swag to the next, the mesh hung in it, folds gathered; floats on the low edge
  const net = (y0, sag, R, b, mesh, ph, floats) => {
    const low = (x) => { const u = (((x - 16) % 32) + 32) % 32 / 32; return y0 + Math.round(sag * Math.sin(Math.PI * u)); };
    for (let x = 0; x < S; x++) { const lo = low(x), fold = Math.cos((2 * Math.PI * x) / 16 + ph);
      for (let yy = y0 - 2; yy < lo; yy++) { const v = yy - (y0 - 2), u = x + 1.5 * Math.sin((2 * Math.PI * x) / 16 + ph);
        const a = ((u + v * 0.85) % mesh + mesh) % mesh, c = ((u - v * 0.85) % mesh + mesh) % mesh;
        if (a < 1 && c < 1) T(im, x, yy, R, b + 0.5); else if (a < 1 || c < 1) T(im, x, yy, R, b + (fold > 0.4 ? 0.2 : fold < -0.4 ? -0.7 : -0.2)); }
      T(im, x, lo, R, b + 0.9); T(im, x, lo + 1, R, b - 0.5); }
    if (floats) for (let x = 2; x < S; x += 7) { const lo = low(x + 2); if (lo - y0 < 4) continue; glyph(im, x, lo - 1, '.ab.|cddb|.ee.', { a: WD[3], b: WD[4], c: WD[1], d: WD[3], e: WD[1] }); }
  };
  net(104, 14, BL, 1.2, 6, 1.1, false);
  net(105, 20, RG, 1.6, 7, 0.2, true);
  RX.forEach((rx, k) => endGrain(im, rx, 96, 12, 9, WD, 2, 50 + k));      // the net goes over the rafters' ends, its top hidden by them
  for (let x = 0; x < S; x++) T(im, x, S - 1, TAR, 0.2);
  return im;
}

// 21. sluice-house trusses: a king-post truss face-on (principal rafters with purlins end-on along their backs, two struts, an iron king
// rod and two queen rods with nuts and plates), the heavy oak tie-beam along the bottom, iron stirrups round it where the rods come down
function truss() {
  const im = mkI(S, TAR, 0.8);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const c = y >> 4, by = y % 16, bx = (x + c * 53) % 128; T(im, x, y, TAR, by === 0 ? 0.2 : by === 1 ? 1.4 : bx === 0 ? 0.3 : bx === 1 ? 1.5 : 0.9 + (h3(c, 0, 5) < 0.4 ? 0.25 : 0)); }
  for (let c = 0; c < 8; c++) grainH(im, 0, c * 16 + 2, S, 13, TAR, 0.9, 20 + c, { n: 4 });
  const beam = (x0, y0, x1, y1, th, b) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + ((x1 - x0) * s) / n), y = Math.round(y0 + ((y1 - y0) * s) / n);
      for (let i = 0; i < th; i++) T(im, x + i, y, WD, b + (i === 0 ? -0.9 : i === th - 1 ? 0.9 : i === 1 ? -0.3 : 0)); lift(im, x - 1, y, -0.8); } };
  const plank = (x, y, b, sd) => { for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) T(im, x + i, y + j, WD, j === 0 ? b + 1 : j === 8 ? b - 1.4 : i === 8 ? b + 0.6 : i === 0 ? b - 0.8 : b);
    const cx = 3 + Math.floor(h3(sd, 1, 2) * 3); for (let j = 2; j < 6; j++) T(im, x + cx + (j > 3 ? 1 : 0), y + j, WD, b - 1.2); };
  // principal rafters from the heels (rows 114) to the apex (row 2); struts from the king rod's foot to the rafters' middles
  beam(-1, 114, 57, 2, 10, 2.1); beam(62, 2, 120, 114, 10, 2.1);
  beam(57, 110, 31, 58, 8, 1.8); beam(63, 110, 89, 58, 8, 1.8);
  // purlins end-on along the rafters' backs
  for (let k = 0; k < 4; k++) { const v = 0.12 + k * 0.23, yl = Math.round(114 - v * 112), xl = Math.round(-1 + v * 58), xr = Math.round(62 + (1 - v) * 58) + 10;
    plank(xl - 8, yl - 6, 1.5, k); plank(xr - 1, yl - 6, 1.5, k + 9); }
  // the apex: a joggled head where the rafters meet the king rod
  for (let j = 0; j < 9; j++) for (let i = 0; i < 12; i++) T(im, 58 + i, 1 + j, WD, j === 0 ? 2.8 : i === 11 ? 2.6 : i === 0 ? 1.2 : j === 8 ? 0.6 : 2);
  // iron: king rod and queen rods, darkened, a nut and a plate where each meets timber, rust weeping from the nuts
  const rod = (x, y0, y1) => { for (let y = y0; y < y1; y++) { T(im, x, y, IR, 1.2); T(im, x + 1, y, IR, 2.6); T(im, x + 2, y, IR, 0.4); }
    glyph(im, x - 2, y1 - 4, 'abbbbbc|deeeeef', { a: IR[2], b: IR[3], c: IR[4], d: IR[0], e: IR[1], f: IR[2] }); glyph(im, x - 1, y1 - 6, 'abbc|deef', { a: IR[1], b: IR[2], c: IR[3], d: IR[0], e: IR[1], f: IR[2] });
    for (let j = 0; j < 5; j++) T(im, x + 3, y1 + 2 + j, RU, j < 3 ? 1.6 : 0.8); };
  rod(62, 10, 114); rod(35, 64, 114); rod(89, 64, 114);
  // the tie-beam (rows 114..127): oak side-on, the iron stirrups round it at the rods, straps at the heels
  for (let x = 0; x < S; x++) for (let j = 114; j < S; j++) T(im, x, j, WD, j === 114 ? 3 : j === 115 ? 2.5 : j === S - 1 ? 0.3 : j === S - 2 ? 1 : 2 + (Math.floor((x + 40) / 64) % 2 ? 0.25 : 0));
  grainH(im, 0, 116, S, 9, WD, 2, 12, { n: 8, knot: true });
  for (const sx of [32, 59, 86]) { for (let j = 114; j < S; j++) { T(im, sx, j, IR, 1); T(im, sx + 1, j, IR, 2.4); T(im, sx + 7, j, IR, 1.4); T(im, sx + 8, j, IR, 2.6); }
    for (let i = 0; i < 9; i++) { T(im, sx + i, S - 3, IR, 2.6); T(im, sx + i, S - 2, IR, 1.2); } }
  for (const [hx, dir] of [[2, -1], [124, 1]]) for (let i = 0; i < 7; i++) { const yy = 113 - Math.round(i * 1.9); for (let w = 0; w < 3; w++) T(im, hx + dir * i + w, yy, IR, w === 1 ? 2.4 : 1); }
  return im;
}

// 22. old sailcloth roofing on spars: dark weathered cloths seamed side by side, patched (one patch tarred), each tier gathered to a spar
// by rope lashings and hanging between them in festoons, so its bottom edge itself scallops down past the spar from lashing to lashing
function sailcloth() {
  const im = mkI(S, TAR, 0.3), CW = [22, 20, 23, 21, 22, 20], SX = []; let sx0 = 4; CW.forEach((w) => { SX.push(sx0); sx0 += w; });
  const LX = [8, 40, 72, 104];
  // the hem of a tier: pulled up to the spar's top (row 22) at each lashing, hanging 6 to 8 lower midway (period 32, so it wraps)
  const hem = (tr, x) => { const xx = (((x - 8) % S) + S) % S, c = xx >> 5, i = xx & 31; return 22 + Math.round((6 + Math.floor(h3(c, tr, 3) * 3)) * Math.sin((Math.PI * i) / 32)); };
  // the spars, side-on (rows 22..27 of each tier), behind the cloth: seen only where the festoons lift clear of them
  for (let tr = 0; tr < 4; tr++) { const sy = tr * 32 + 22; for (let x = 0; x < S; x++) for (let j = 0; j < 6; j++) T(im, x, sy + j, WD, 1.5 + cylH(j, 6)); grainH(im, 0, sy + 1, S, 3, WD, 1.6, sy, { n: 3 }); }
  // the cloth: dark in the shadow of the festoon above, the belly catching the light a few rows above its hem, the hem rolled under
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const tr = y >> 5, v = y & 31, e = hem(tr, x); if (v >= e) continue; const d = e - 1 - v;
    if (v === 0) T(im, x, y, TAR, 1.2); else if (d === 0) T(im, x, y, TAR, 2.6); else if (d === 1) T(im, x, y, GM, 0.3); else if (d < 6) T(im, x, y, GM, 1.2); else if (v < 7) T(im, x, y, GM, 0.2); else T(im, x, y, GM, 0.7); }
  // the seams, solid: a dark line and the lit fold of the overlap beside it, down to the hem
  for (const q of SX) for (let y = 0; y < S; y++) { const e = hem(y >> 5, q); if ((y & 31) >= e - 1) continue; T(im, q, y, TAR, 0.6); T(im, q + 1, y, GM, (y & 31) < 7 ? 0.9 : 1.2); }
  // patches sewn on with a stitch line just inside their edge; one tarred
  const patch = (px, py, pw, ph, R, b) => { for (let j = 0; j < ph; j++) for (let i = 0; i < pw; i++) T(im, px + i, py + j, R, j === 0 ? b + 0.7 : j === ph - 1 ? b - 0.9 : i === pw - 1 ? b + 0.4 : i === 0 ? b - 0.6 : b);
    for (let i = 2; i < pw - 2; i++) { T(im, px + i, py + 2, R, b - 0.7); T(im, px + i, py + ph - 3, R, b - 0.7); } for (let j = 2; j < ph - 2; j++) { T(im, px + 2, py + j, R, b - 0.7); T(im, px + pw - 3, py + j, R, b - 0.7); } };
  patch(26, 6, 16, 11, RG, 1.3); patch(84, 68, 18, 12, RG, 1.2); patch(12, 99, 13, 10, TAR, 1.6);
  // at each lashing the cloth is gathered: two folds run up and out from the tie, and the rope binds cloth and spar together
  for (let tr = 0; tr < 4; tr++) { const sy = tr * 32 + 22;
    for (const lx of LX) { for (let k = 1; k < 9; k++) { const o = Math.round(k * 0.6); T(im, lx - 1 - o, sy - k, TAR, 2.4); T(im, lx - o, sy - k, GM, 1.3); T(im, lx + 1 + o, sy - k, TAR, 2.4); T(im, lx + 2 + o, sy - k, GM, 1.4); }
      for (let t = 0; t < 3; t++) for (let j = -3; j < 6; j++) { const x = lx - 3 + t * 2 + Math.round((j + 3) * 0.3); T(im, x, sy + j, RG, j < 0 ? 2.4 : 1.8); T(im, x + 1, sy + j, RG, 0.9); } } }
  return im;
}

export const ITEMS = [
  { k: 'wh_ceil_underdeck', title: 'Under the wharf: plank butts, stringers, cap-beams, weed beards', kind: 'ceiling', paint: underDeck },
  { k: 'wh_ceil_hull', title: 'Upturned hull from inside: keelson, pale ribs, tarred lands, gunwale', kind: 'ceiling', paint: hullCeil },
  { k: 'wh_ceil_netloft', title: 'Net-loft: oars laid up, rafter ends with nets swagged over them', kind: 'ceiling', paint: netLoft },
  { k: 'wh_ceil_truss', title: 'Sluice-house king-post truss with iron rods and stirrups', kind: 'ceiling', paint: truss },
  { k: 'wh_ceil_sailcloth', title: 'Patched sailcloth roofing on lashed spars', kind: 'ceiling', paint: sailcloth },
];
