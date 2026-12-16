// Drowned Wharf surfaces, part A: the first five walls (the hull, the piles, the crib, the quay).
// ROSTER (22: walls 10, floors 7, ceilings 5, no stairs; every one 128 x 128 unless marked, seamless both ways)
//  walls (A, B)
//   wh_clinker_strakes   Tarred clinker strakes        a beached hull's side as a wall: wide tarred strakes lapping DOWN, each land a
//                                                      dark lap line with a row of clench nails, frame bolts every 32, scarfs, a lead tingle
//   wh_hull_ribs         Hull inside: carvel and frames flush brown carvel planking with oakum seams, crossed by grown oak frames
//                                                      (doubled futtocks, bowed) every 32 with treenails; bilge-black lower strakes
//   wh_pile_row          Driven pile row               round piles shoulder to shoulder under a tarred waling: bleached and checked above
//                                                      a level tide line, a weed beard and barnacle band at it, wet black below
//   wh_log_crib          Squared-log crib              hewn squared logs in a crib, header ends (rings, notch, drift bolt) alternating
//                                                      course by course, rubble fill showing in the gaps
//   wh_fender_quay       Fendered quay wall            big tide-greened blocks with leaded iron dog-bone cramps over the joints, and
//                                                      upright oak fenders bolted on every 32, scarred by hulls
//   wh_net_wall          Net-hung wall                 a black tarred wall, nets drying from pegs: swagged head-ropes with cork floats,
//                                                      sagging diamond mesh in three tones, lead-weighted foot-ropes
//   wh_tabby             Tabby render                  lime and oyster-shell concrete cast in shuttered lifts, putlog holes, the render
//                                                      flaked off in patches to the packed whole shells
//   wh_sluice_frame      Sluice-house framing          heavy oak posts and rails, raking braces, iron knees and straps, plank infill
//   wh_wrack_curtain     Wrack curtain                 wet black stone almost hidden under hanging bladderwrack: forked olive ribbons
//                                                      with paired bladders, two depths
//   wh_mussel_bed        Mussel-bed tide zone          blue-black mussel clumps with pearly lips over slick timber, barnacle crusts,
//                                                      a level band of weed at the top
//  floors (C)  (row 0 is the walking crust; the last row is the same crust, so the vertical wrap falls inside it)
//   wh_deck_section      Wharf decking in section      deal plank ends with tar seams and dark gaps on a spiked stringer, cap-beam ends
//   wh_black_silt        Black silt                    level laminations of black and plum silt, shell lenses, eel holes, a wet sheen
//   wh_oyster_midden     Oyster-shell midden           whole oyster shells packed edge-up and flat in dark silt, a crushed-shell crust
//   wh_slipway           Greased slipway               longitudinal greased skids on sleepers bedded in rubble
//   wh_shingle           Shingle                       loose rounded stones of several sizes, graded, wet glints on their tops
//   wh_drowned_boards    Drowned floorboards           a level skin of standing water over sunk boards on joists in black silt
//   wh_eelgrass          Eelgrass bank                 eelgrass blades combed flat by the ebb over a rhizome-bound silt bank
//  ceilings (D)  (the soffit is the last rows)
//   wh_ceil_underdeck    Under the wharf               deck from below on joist ends, weed beards and drips hanging in the bays
//   wh_ceil_hull         Upturned hull                 an upturned boat's inside: keelson, steam-bent ribs on clinker lands, gunwale
//   wh_ceil_netloft      Net-loft rafters              rafter ends under sarking, nets and cork floats draped and swagged over them
//   wh_ceil_truss        Sluice-house trusses          oak tie-beams on iron stirrups, tie-rods with nuts and plates, raking struts
//   wh_ceil_sailcloth    Sailcloth roofing on spars    patched, tarred old sailcloth sagging between lashed spars, seams and patches
import { P, T, glyph, rect, h3, mkI, grainH, grainV, clench, trenail, washer, rustRun, tarRun, barnacle, mussel, strand, pebble, glint, ropeH, lashing, chainH, cyl, cylH, lift, field, idx, TAR, WD, BL, RG, LF, GR, SL, BN, EA, DT, WA, MI, MO, CL, IR, RU, ST, CU, DP, GM, LM, HL, FC } from './_surfaces_kit.mjs';

const S = 128;

// 1. tarred clinker strakes: a hull side as a wall
function clinker() {
  const im = mkI(S, TAR, 2), hs = [15, 17, 14, 16, 18, 15, 17, 16];      // 128
  const tops = []; { let y = 0; for (const h of hs) { tops.push(y); y += h; } }
  const sheer = (x, k) => Math.round(1.2 * Math.sin((2 * Math.PI * x) / S + k * 0.9));
  const top = (k, x) => tops[k % hs.length] + (k >= hs.length ? S : 0) + sheer(x, k);      // the top line of strake k at x
  for (let x = 0; x < S; x++) for (let k = 0; k < hs.length; k++) {
    const y0 = top(k, x), h = top(k + 1, x) - y0, len = Math.floor(((x + k * 37) % S) / 43), worn = h3(k, len, 3) < 0.3;
    for (let j = 0; j < h; j++) {
      let R = TAR, t;
      if (j === 0) t = 0.2; else if (j === 1) t = 0.8; else if (j === 2) t = 1.3;          // in the shadow of the land above
      else if (j === h - 1) t = 0.6;                                                      // the land's thickness, facing down
      else if (j === h - 2) t = 4;                                                        // the rounded arris of the land: lit
      else if (j >= h - 6) { t = 3; if (worn && j >= h - 4) { R = WD; t = 1.4; } }       // the lower face, turned up to the sky
      else t = 2 + (h3(k, len, 7) < 0.25 ? -0.5 : 0);
      T(im, x, y0 + j, R, t);
    }
  }
  // long grain on each face (dark streaks), and the moon on wet tar: short level dashes along a few arrises
  hs.forEach((h, k) => { grainH(im, 0, tops[k] + 4, S, h - 10, TAR, 2.2, 11 + k * 7, { n: 6 });
    const x0 = Math.floor(h3(k, 1, 31) * S), n = k % 3 === 0 ? 2 : 1; for (let r = 0; r < n; r++) for (let i = 0; i < 16; i++) if (i % 8 < 6) { const x = x0 + r * 50 + i; T(im, x, top(k + 1, x) - 2, CL, i % 8 < 2 ? 3 : 4); } });
  // scarfs: a plank length ends in a long diagonal joint across the face, nailed either side
  hs.forEach((h, k) => { const x0 = (k * 53 + 20) % S;
    for (let j = 3; j < h - 2; j++) { const x = x0 + Math.round((h - j) * 0.8); T(im, x, top(k, x) + j, TAR, 0.3); T(im, x + 1, top(k, x + 1) + j, TAR, 3.4); }
    for (const [dx, dj] of [[-3, 5], [h - 2, h - 6]]) { const x = x0 + dx; glyph(im, x, top(k, x) + dj, 'ab|cc', { a: IR[1], b: IR[3], c: IR[0] }); } });
  // a row of clench nails along every land (dull, a lit corner), and at each frame (every 32) a round bolt head on every strake
  hs.forEach((h, k) => {
    for (let x = (k * 3) % 6; x < S; x += 6) if ((x + 3) % 32 > 6) glyph(im, x, top(k + 1, x) - 4, 'ab|cc', { a: IR[1], b: h3(x, k, 4) < 0.2 ? RU[1] : IR[3], c: TAR[0] });
    for (let x = 3; x < S; x += 32) { const y = top(k, x) + (h >> 1) - 1; glyph(im, x - 1, y, '.ab.|cdee|.ff.', { a: IR[2], b: IR[3], c: IR[1], d: IR[2], e: IR[3], f: IR[1] }); if (h3(x, k, 5) < 0.3) for (let j = 3; j < 6 + (k % 3); j++) { P(im, x, y + j, RU[0]); P(im, x + 1, y + j, j < 5 ? RU[1] : RU[0]); } }
    for (let r = 0; r < 2; r++) { const x = Math.floor(h3(k, r, 9) * S); if ((x + 6) % 32 < 12) continue; tarRun(im, x, top(k + 1, x), 3 + Math.floor(h3(k, r, 10) * 4)); } });
  // a lead tingle nailed over a split: a hammered grey patch, its edge nails close-set
  { const x0 = 70, k = 3, w = 14, h = 9;
    for (let i = 0; i < w; i++) { const y0 = top(k, x0 + i) + 4, hh = h - (i === 0 || i === w - 1 ? 1 : 0); for (let j = 0; j < hh; j++) T(im, x0 + i, y0 + j, ST, 2 + (j === 0 ? 1 : 0) + (i === w - 1 ? 0.8 : 0) - (j === hh - 1 || i === 0 ? 1 : 0) + (h3(i >> 2, j >> 1, 8) < 0.2 ? -0.5 : 0)); }
    for (let i = 2; i < w - 1; i += 3) { P(im, x0 + i, top(k, x0 + i) + 5, ST[1]); P(im, x0 + i, top(k, x0 + i) + 4 + h - 2, ST[1]); } }
  return im;
}

// 2. the inside of a beached hull used as a shed wall: flush carvel planks butting on the frames, grown oak frames every 32
function hullRibs() {
  const im = mkI(S, WD, 1.6), ph = [12, 11, 13, 10, 12, 11, 12, 13, 11, 12, 11], FX = [2, 34, 66, 98];      // planks (128 rows); frames
  const bow = (n, yy) => Math.round(1.1 * Math.sin((2 * Math.PI * yy) / S + n * 1.7));
  let y = 0;
  ph.forEach((h, k) => {
    // a plank runs two or three bays and butts on a frame: its tone is the length's
    const cut = [(k * 3) % 4, (k * 3 + 2 + (k % 2)) % 4];
    for (let x = 0; x < S; x++) { const bay = Math.floor(((x - 8 + S) % S) / 32), seg = (bay >= Math.min(...cut) && bay < Math.max(...cut)) ? 0 : 1, b = [1.5, 2.1, 1.8, 1.3][(k + seg * 2) % 4];
      for (let j = 0; j < h; j++) T(im, x, y + j, WD, j === 0 ? 0.3 : j === 1 ? b + 0.8 : j === h - 1 ? b - 0.7 : b); }
    grainH(im, 0, y + 2, S, h - 3, WD, 1.6, 40 + k, { n: 5 });
    for (let r = 0; r < 2; r++) { const x0 = Math.floor(h3(k, r, 12) * S), w = 6 + Math.floor(h3(k, r, 13) * 9); for (let i = 0; i < w; i++) T(im, x0 + i, y, BL, i % 5 === 4 ? 0.6 : 1.4); }  // oakum in the seam
    if (k % 4 === 1) { const x0 = 18 + Math.floor(h3(k, 4, 14) * 10) + 32 * (k % 3); for (let j = 1; j < h + 4; j++) { T(im, x0, y + j, SL, 0.8); if (j < h - 2) T(im, x0 + 1, y + j, SL, 1.4); } }   // a green weep
    y += h;
  });
  // the frames: two futtocks side by side (6 + 6), standing proud (their shadow on the planks to the west), treenailed to every plank
  FX.forEach((fx, n) => {
    const W = 13, joint = [(n * 47 + 20) % S, (n * 47 + 84) % S];
    for (let yy = 0; yy < S; yy++) { const ox = fx + bow(n, yy);
      T(im, ox - 2, yy, WD, 0.5); T(im, ox - 1, yy, WD, 0.9);
      for (let i = 0; i < W; i++) { let t = i === 6 ? 1.1 : i < 6 ? 2.6 + (i === 0 ? -0.9 : i === 5 ? 0.5 : 0) : 3 + (i === W - 1 ? 1.1 : i === 7 ? -0.5 : 0);
        if (yy === joint[0] && i < 6) t = 0.8; if (yy === joint[1] && i > 6) t = 0.8; if (yy === joint[0] + 1 && i < 6) t = 3.6; if (yy === joint[1] + 1 && i > 6) t = 3.9;
        T(im, ox + i, yy, WD, t); } }
    for (let g = 0; g < 9; g++) { const gy = Math.floor(h3(n, g, 15) * S), len = 10 + Math.floor(h3(n, g, 16) * 16), gi = [1, 2, 4, 8, 9, 11][Math.floor(h3(n, g, 17) * 6)];
      for (let j = 0; j < len; j++) { const yy = gy + j; T(im, fx + bow(n, yy) + gi + (j > len * 0.7 ? 1 : 0), yy, WD, gi < 6 ? 1.9 : 2.3); } }
    let yp = 0; ph.forEach((h, k) => { const yy = yp + (h >> 1) - 1, ox = fx + bow(n, yy); trenail(im, ox + ((k + n) % 2 ? 2 : 9), yy, WD, 2.8); yp += h; });
    for (const jy of joint) { const ox = fx + bow(n, jy); glyph(im, ox + (jy === joint[0] ? 2 : 9), jy - 3, 'ab|cd', { a: IR[2], b: IR[3], c: IR[1], d: IR[1] }); }
  });
  // the shelf clamp: a heavy fore-and-aft timber bolted inside the frames; deck-beam ends sit on it at every other frame, each held
  // to its frame by a grown oak hanging knee (the throat a hollow curve, the grain following it)
  { const y0 = 60, h = 8;
    for (let x = 0; x < S; x++) { for (let j = 0; j < h; j++) T(im, x, y0 + j, WD, j === 0 ? 3.9 : j === 1 ? 3.2 : j === h - 1 ? 1 : 2.4 + (Math.floor((x + 20) / 64) % 2 ? 0.3 : 0)); lift(im, x, y0 + h, -2); lift(im, x, y0 + h + 1, -1); }
    grainH(im, 0, y0 + 2, S, h - 3, WD, 2.4, 61, { n: 6 });
    for (let j = 1; j < h - 1; j++) { T(im, 50, y0 + j, WD, 0.6); T(im, 51, y0 + j, WD, 3.4); }
    FX.forEach((fx, n) => {
      glyph(im, fx + 5, y0 + 2, '.ab.|cdee|.ff.', { a: IR[2], b: IR[3], c: IR[1], d: IR[2], e: IR[3], f: IR[1] });
      if (n % 2) return;
      // the beam end, end-on: rings, a heart check, sitting on the clamp
      const bx = fx - 1, by = y0 - 13;
      for (let i = 0; i < 15; i++) for (let j = 0; j < 13; j++) { const r = Math.hypot(i - 6.5 - n * 0.3, j - 6.2), ring = Math.floor(r / 1.8) % 2; let t = 3 + (ring ? -0.6 : 0.1);
        if (j === 0) t += 0.9; if (i === 14) t += 0.6; if (i === 0) t -= 1; if (j === 12) t = 0.8; if (r < 1.2) t = 1.5; T(im, bx + i, by + j, WD, t); }
      for (let j = 1; j < 6; j++) T(im, bx + 8 + (j > 3 ? 1 : 0), by + j, WD, 0.9);
      for (let i = -2; i < 0; i++) for (let j = 0; j < 13; j++) lift(im, bx + i, by + j, -1);
      // the hanging knee down the frame's west face
      const k0 = y0 + h, L = 30;
      for (let j = 0; j < L; j++) { const t = j / L, xw = Math.round(fx - 4 - 13 * Math.pow(1 - t, 2)), bowx = fx + Math.round(1.1 * Math.sin((2 * Math.PI * (k0 + j)) / S + n * 1.7));
        for (let x = xw; x < bowx; x++) { const edge = x === xw, gr = ((x - xw) + Math.round(j * 0.5)) % 5 === 0; T(im, x, k0 + j, WD, edge ? 1.1 : (x === xw + 1 ? 2 : 2.8) + (gr ? -0.6 : 0) + (j === 0 ? 0.6 : 0)); }
        lift(im, xw - 1, k0 + j, -1); }
      for (const [dx, dy] of [[-10, 3], [-6, 12], [-4, 22]]) glyph(im, fx + dx, k0 + dy, 'ab|cd', { a: IR[2], b: IR[3], c: IR[1], d: IR[1] });
    }); }
  return im;
}

// 3. a row of driven piles under a tarred waling: bleached above the tide line, weed and barnacles at it, wet black below
function pileRow() {
  const im = mkI(S, TAR, 1), ws = [13, 12, 14, 11, 13, 15, 12, 13, 12, 13], TIDE = 66, WY = 3;
  const xs = []; { let x = 0; for (const w of ws) { xs.push(x); x += w; } }
  ws.forEach((w, n) => {
    const x0 = xs[n];
    for (let i = 0; i < w; i++) { const u = i === 0 ? -2.6 : i === 1 ? -2 : cyl(i, w) * 1.15;
      for (let y = 0; y < S; y++) {
        let R, t;
        if (y >= WY + 11 && y < TIDE - 3) { R = GM; t = Math.min(2, 0.8 + u * 0.75 + (h3(n, 1, 3) < 0.3 ? -0.3 : 0)); }                       // bleached silver-grey above the tide
        else if (y >= WY + 11 && y < TIDE) { R = GM; t = 0.3 + u * 0.4; }                                                      // damp just above the line
        else if (y >= TIDE && y < TIDE + 24) { R = TAR; t = 2.3 + u * 0.9; }                                                   // just uncovered: wet, darker
        else { R = TAR; t = 1.6 + u * 0.8; }                                                                                     // long under water: black
        T(im, x0 + i, y, R, t);
      } }
    for (let c = 0; c < 2; c++) { const cx = x0 + 3 + Math.floor(h3(n, c, 5) * (w - 6)), cy = WY + 16 + Math.floor(h3(n, c, 6) * 20), len = 8 + Math.floor(h3(n, c, 7) * 14);
      for (let j = 0; j < len && cy + j < TIDE - 4; j++) { T(im, cx + (j > len / 2 ? 1 : 0), cy + j, GM, 0); T(im, cx + 1 + (j > len / 2 ? 1 : 0), cy + j, GM, 2.2); } }
    for (let c = 0; c < 2; c++) { const cx = x0 + 3 + Math.floor(h3(n, c, 8) * (w - 5)), cy = TIDE + 24 + Math.floor(h3(n, c, 9) * 10), len = 10 + Math.floor(h3(n, c, 10) * 16);
      for (let j = 0; j < len; j++) { T(im, cx, cy + j, SL, j < len - 3 ? 1.2 : 0.6); if (j < len - 6) T(im, cx + 1, cy + j, SL, 1.8); } }
  });
  // the waling across the pile heads: a squared tarred timber, a bolt and washer into every pile, the moon along its top arris
  for (let x = 0; x < S; x++) for (let j = 0; j < 11; j++) T(im, x, WY + j, TAR, j === 0 ? 4 : j === 1 ? 3 : j === 10 ? 0.2 : j === 9 ? 1.2 : 2.2 + (Math.floor((x + 40) / 64) % 2 ? 0.3 : 0));
  grainH(im, 0, WY + 2, S, 7, TAR, 2.2, 77, { n: 5 }); glint(im, 0, WY, S, 9, CL, 4);
  ws.forEach((w, n) => { washer(im, xs[n] + (w >> 1) - 2, WY + 4); });
  for (let x = 0; x < S; x++) { T(im, x, WY + 11, TAR, 0.4); T(im, x, WY + 12, TAR, 0.9); }
  // the tide line: level salt; under it a beard of weed, and a band of barnacles on each pile thinning downward
  for (let x = 0; x < S; x++) T(im, x, TIDE - 1, BN, (x % 11) < 7 ? 0.7 : 0.3);
  for (let k = 0; k < 30; k++) { const x = Math.floor(h3(k, 1, 20) * S), len = 5 + Math.floor(h3(k, 2, 20) * 12), R = h3(k, 3, 20) < 0.55 ? GR : SL; strand(im, x, TIDE, len, R, R === GR ? 2 : 1.8, k, { sway: 1 }); }
  ws.forEach((w, n) => { for (let k = 0; k < 6; k++) { const x = xs[n] + 2 + Math.floor(h3(n, k, 21) * (w - 6)), y = TIDE + 6 + Math.floor(Math.pow(h3(n, k, 22), 1.5) * 20), s = h3(n, k, 23) < 0.4 ? 5 : h3(n, k, 23) < 0.8 ? 4 : 3; barnacle(im, x, y, s, 1.2); } });
  // rope lashings binding two piles in the dry zone
  for (const n of [2, 7]) lashing(im, xs[n] - 3, WY + 22 + n * 2, 7, 4, RG, 2.4);
  return im;
}

// 4. a crib of squared logs: stretcher courses, and between them header ends with rubble packed in the gaps
function logCrib() {
  const im = mkI(S, ST, 1), O = 2;
  for (let c = 0; c < 8; c++) { const y0 = c * 16 + O;
    if (c % 2 === 0) {     // a stretcher: a squared log 14 high, hewn with adze scallops, a butt joint, then its shadow
      const butt = (c * 29 + 50) % S;
      for (let x = 0; x < S; x++) for (let j = 0; j < 14; j++) { const len = (x - butt + S) % S < 70 ? 0 : 1, b = [1.8, 2.2, 1.5, 2][(c / 2 + len) % 4];
        T(im, x, y0 + j, WD, j === 0 ? b + 1.6 : j === 1 ? b + 0.8 : j === 13 ? 0.3 : j === 12 ? b - 0.9 : b); }
      for (let a = 0; a < 12; a++) { const ax = Math.floor(h3(c, a, 3) * S), ay = y0 + 3 + Math.floor(h3(c, a, 4) * 7); for (let i = 0; i < 5; i++) { T(im, ax + i, ay + (i >= 3 ? 1 : 0), WD, 0.9); T(im, ax + i, ay - 1 + (i >= 3 ? 1 : 0), WD, 2.9); } }
      grainH(im, 0, y0 + 2, S, 9, WD, 1.9, 50 + c, { n: 4 });
      for (let j = 1; j < 13; j++) { T(im, butt, y0 + j, WD, 0.3); T(im, butt + 1, y0 + j, WD, 3.1); }
      for (let x = 0; x < S; x++) { T(im, x, y0 + 14, ST, 0.2); T(im, x, y0 + 15, ST, 0.5); }
    } else {               // a header course: log ends every 32 (shifted each time), rubble packed between
      for (let x = 0; x < S; x++) for (let j = 0; j < 16; j++) T(im, x, y0 + j, ST, 0.4);
      const off = (c * 13) % 32;
      for (let gx = 0; gx < S; gx += 6) for (let gy = 0; gy < 2; gy++) { const q = h3(gx, c * 2 + gy, 7), rx = 2 + Math.floor(q * 3), ry = 2 + (q > 0.6 ? 1 : 0), px = gx + Math.floor(h3(gx, gy, 8 + c) * 4), py = y0 + 3 + gy * 7 + Math.floor(h3(gx, gy, 9 + c) * 3);
        pebble(im, px, py, rx, ry, q < 0.2 ? EA : ST, q < 0.2 ? 3.2 : 2.6 + (gy ? 0 : 0.4), { wet: q > 0.7 ? 1 : 0 }); }
      for (let x = 0; x < S; x++) { lift(im, x, y0, -2); lift(im, x, y0 + 1, -1); }                              // in the shadow of the log above
      for (let e = 0; e < 4; e++) {
        const w = 15, x1 = off + e * 32 + [0, 3, -2, 2][(e + c) % 4], hx0 = 6 + h3(c, e, 30) * 3, hy0 = 6 + h3(c, e, 31) * 4, sp = 1.6 + h3(c, e, 32) * 0.6;
        for (let i = 0; i < w; i++) for (let j = 0; j < 16; j++) { const dx = i - hx0, dy = j - hy0, r = Math.hypot(dx, dy * 1.05), ring = Math.floor(r / sp) % 2, corner = (i < 2 || i > w - 3) && (j < 2 || j > 13);
          let t = 2.5 + (ring ? -0.7 : 0.1); if (r < 1.3) t = 1.4; if (j === 0) t += 0.8; if (i === w - 1) t += 0.6; if (i === 0) t -= 0.9; if (j === 15) t -= 1.4;
          if (corner) t = 1.2;                                                                                  // the wane: bark left on the corners
          T(im, x1 + i, y0 + j, WD, t); }
        const ck = Math.round(hx0) + 1; for (let j = Math.round(hy0) - 6; j < Math.round(hy0); j++) T(im, ck + (j < hy0 - 3 ? 1 : 0), y0 + j, WD, 0.9);   // a check from the heart
        for (let j = 0; j < 3; j++) { P(im, x1 + 5, y0 - 9 + j, j ? RU[0] : IR[1]); P(im, x1 + 6, y0 - 9 + j, j ? RU[1] : IR[3]); }  // the drift bolt through the log above
      }
      for (let k = 0; k < 3; k++) { const x = (Math.floor(h3(c, k, 12) * 3) * 32 + off + 20) % S; strand(im, x, y0 + 2, 5 + Math.floor(h3(c, k, 13) * 6), GR, 2, c * 7 + k, { sway: 0.8 }); }
    }
  }
  return im;
}

// a dog-bone cramp, 17 x 7: a bar with a round knob at each end, set in a sinking run full of lead (the pale rim)
function dogbone(im, x, y) {
  const W = 17, H = 7, inS = (i, j) => (Math.hypot(i - 3, j - 3) < 2.6 || Math.hypot(i - 13, j - 3) < 2.6 || (i > 3 && i < 13 && j >= 2 && j <= 3));
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    if (inS(i, j)) { const top = !inS(i, j - 1), bot = !inS(i, j + 1), rt = !inS(i + 1, j); T(im, x + i, y + j, IR, top ? 3.6 : bot ? 1 : rt ? 3 : 2); }
    else if (inS(i - 1, j) || inS(i + 1, j) || inS(i, j - 1) || inS(i, j + 1)) T(im, x + i, y + j, ST, 4);
  }
}

// 5. the fendered quay wall: big tide-greened blocks, leaded dog-bone cramps over the joints, oak fenders bolted on every 32
function fenderQuay() {
  const im = mkI(S, ST, 2), rows = [22, 21, 22, 21, 21, 21];
  let y = 0;
  rows.forEach((h, r) => {
    const ws = [44, 52, 32]; let x = (r * 23) % S;
    for (let n = 0; n < 3; n++) { const w = ws[(n + r) % 3], b = [2.3, 2.7, 2][(n + r * 2) % 3], gt = Math.round(h * (0.42 + h3(n, r, 4) * 0.25));
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        let R = ST, t = b + (j === 1 ? 1 : 0) + (i === w - 2 ? 0.6 : 0) - (j === h - 2 ? 0.6 : 0);
        const edge = gt + (h3(Math.floor(i / 3), r * 3 + n, 5) < 0.5 ? 0 : h3(Math.floor(i / 3), r * 3 + n, 6) < 0.5 ? 1 : -2);
        if (j > edge && j < h - 1 && i < w - 1) { R = GR; t = 1.2 + (j === edge + 1 ? 0.8 : 0) + (i === w - 2 ? 0.5 : 0) - (j === h - 2 ? 0.4 : 0); }      // the tide's green film, heavier low
        if (i === w - 1 || j === h - 1) { R = ST; t = 0.5; } else if (j === 0) { R = ST; t = 1; }
        T(im, x + i, y + j, R, t); }
      // chips off the lit arris
      for (let q = 0; q < 2; q++) { const cx = x + 4 + Math.floor(h3(n, r, 7 + q) * (w - 10)); glyph(im, cx, y + 1, 'aaa|.a.', { a: ST[1] }); }
      // a dog-bone cramp across the joint at the block's east end, leaded in, rust bleeding from it
      if ((n + r) % 2 === 0) { const cx = x + w - 7, cy = y + 3 + ((r * 5) % 6);
        dogbone(im, cx - 2, cy);
        for (let j = 0; j < 6; j++) { P(im, cx + 6, cy + 7 + j, RU[j < 3 ? 1 : 0]); if (j < 3) P(im, cx + 7, cy + 7 + j, RU[1]); } }
      x += w; }
    y += h;
  });
  // the fenders: upright oak 12 wide every 32, rounded by wear, standing proud (shadow on the stone to the west), chafed and strapped
  for (let f = 0; f < 4; f++) { const fx = f * 32 + 10, W = 12;
    for (let yy = 0; yy < S; yy++) { for (let k = 1; k <= 3; k++) lift(im, fx - k, yy, k === 3 ? -1 : -2);
      for (let i = 0; i < W; i++) T(im, fx + i, yy, WD, (i === 0 ? 0.7 : i === 1 ? 1.5 : i === W - 1 ? 3.5 : i === W - 2 ? 2.8 : 2) + (Math.floor((yy + f * 30) / 64) % 2 ? 0.25 : 0)); }
    grainV(im, fx + 2, 0, W - 4, S, WD, 1.6, 90 + f, { n: 9 });
    // chafe: where hulls grind on it the tar is worn off to grey wood in level scores
    const cy = 34 + f * 13; for (let j = 0; j < 16; j++) { const l = 1 + (h3(j >> 1, f, 40) < 0.4 ? 1 : 0) + (j < 2 || j > 13 ? 2 : 0), r = W - 1 - (h3(j >> 1, f, 41) < 0.4 ? 1 : 0) - (j < 2 || j > 13 ? 2 : 0);
      for (let i = l; i < r; i++) T(im, fx + i, cy + j, GM, 0.5 + (i === r - 1 ? 0.6 : 0) + (j === 0 || i === l ? -0.4 : 0)); }
    for (const [sj, s0, s1] of [[4, 2, 9], [9, 3, 11], [12, 1, 6]]) for (let i = s0; i < s1; i++) { T(im, fx + i, cy + sj + (i > 7 && f % 2 ? 1 : 0), WD, 0.8); T(im, fx + i, cy + sj + 1 + (i > 7 && f % 2 ? 1 : 0), GM, 1.2); }
    // two iron straps round it and a bolt through it into the stone
    for (const sy of [(f * 37 + 8) % S, (f * 37 + 72) % S]) { for (let i = -1; i <= W; i++) { T(im, fx + i, sy, IR, 3.4 + (i >= W - 2 ? 0.6 : 0)); T(im, fx + i, sy + 1, IR, 2.2); T(im, fx + i, sy + 2, IR, 0.8); }
      washer(im, fx + 4, sy + 7); for (let j = 11; j < 15; j++) P(im, fx + 5, sy + j, RU[1]); }
  }
  return im;
}

export const ITEMS = [
  { k: 'wh_clinker_strakes', title: 'Tarred clinker strakes with clench-nailed lands', kind: 'wall', paint: clinker },
  { k: 'wh_hull_ribs', title: 'Inside a beached hull: carvel planks and grown oak frames', kind: 'wall', paint: hullRibs },
  { k: 'wh_pile_row', title: 'Driven pile row under a waling, tide line and barnacle band', kind: 'wall', paint: pileRow },
  { k: 'wh_log_crib', title: 'Squared-log crib with header ends and rubble fill', kind: 'wall', paint: logCrib },
  { k: 'wh_fender_quay', title: 'Quay blocks with dog-bone cramps and bolted oak fenders', kind: 'wall', paint: fenderQuay },
];
