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
import { roll, P, T, glyph, rect, h3, mkI, grainH, grainV, clench, trenail, washer, rustRun, tarRun, barnacle, mussel, strand, pebble, glint, ropeH, lashing, chainH, cyl, cylH, lift, field, idx, TAR, WD, BL, RG, LF, GR, SL, BN, EA, DT, WA, MI, MO, CL, IR, RU, ST, CU, DP, GM, LM, HL, FC } from './_surfaces_kit.mjs';

const S = 128;

// 1. tarred clinker strakes: a hull side as a wall
function clinker() {
  const im = mkI(S, TAR, 1.8), hs = [16, 15, 17, 16, 16, 15, 17, 16], tops = []; { let y = 0; for (const h of hs) { tops.push(y); y += h; } }
  const sh = (x) => Math.round(3 * Math.sin((2 * Math.PI * x) / S));                                 // the sheer: every land sweeps with it
  const at = (x, y) => { const v = (((y - sh(x)) % S) + S) % S; let k = 0; while (k < hs.length - 1 && v >= tops[k + 1]) k++; return [k, v - tops[k]]; };
  // each strake: a length's tone (butts every 40..60, staggered), a 2 px hard shadow under the lap above, a 1 px lit bevel on its own lap
  const butts = hs.map((h, k) => [(k * 37 + 9) % S, (k * 37 + 61) % S]);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const [k, j] = at(x, y), h = hs[k], bt = butts[k], seg = ((x - bt[0] + S) % S) < ((bt[1] - bt[0] + S) % S) ? 0 : 1, b = [1.7, 2.1, 1.9, 1.5][(k + seg * 2) % 4];
    let t = j < 2 ? 0.3 : j === h - 1 ? 3.3 : j === h - 2 ? b + 0.4 : b; if (j === 2) t = b - 0.4;
    T(im, x, y, TAR, t); }
  const put = (x, v, R, t) => T(im, x, v + sh(x), R, t);                                              // paint in the strakes' own rows
  hs.forEach((h, k) => {
    for (let g = 0; g < 7; g++) { const gx = Math.floor(h3(k, g, 3) * S), gv = tops[k] + 3 + Math.floor(h3(k, g, 4) * (h - 6)), len = 6 + Math.floor(h3(k, g, 5) * 14); for (let i = 0; i < len; i++) put(gx + i, gv, TAR, h3(k, g, 6) < 0.7 ? 1.1 : 2.6); }
    // the butts: a dark joint with pale oakum hammered into it
    for (const bx of butts[k]) for (let j = 2; j < h - 1; j++) { put(bx, tops[k] + j, TAR, 0.2); put(bx + 1, tops[k] + j, GM, j % 3 === 0 ? 1.4 : 2); }
    // clench nails above the lap: a round head with its rove beside it, every 8
    for (let x = (k * 5) % 8 + 2; x < S; x += 8) { const v = tops[k] + h - 4; put(x, v, IR, 3); put(x + 1, v, IR, 3.8); put(x, v + 1, IR, 1.4); put(x + 1, v + 1, IR, 2.4); put(x + 3, v + 1, RU, 1.6); put(x + 4, v + 1, RU, 1); }
    // tar run off a lap here and there
    if (k % 3 === 1) { const rx = (k * 29 + 50) % S; for (let j = 0; j < 7; j++) { put(rx, tops[k] + j, TAR, j === 0 ? 0.3 : 0.6); if (j < 5) put(rx + 1, tops[k] + j, TAR, j === 1 ? 3.4 : 2.6); } }
  });
  // one graving piece let in over a rotten place: a new oak tingle, nailed round its edge
  { const k = 3, x0 = 78, v0 = tops[k] + 3, w = 20, h = hs[k] - 6;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x0 + i, v0 + j, WD, j === 0 ? 2.8 : j === h - 1 ? 0.8 : i === w - 1 ? 2.6 : i === 0 ? 1 : 1.9 - (j > h / 2 ? 0.2 : 0));
    for (let i = 2; i < w - 2; i += 4) { put(x0 + i, v0 + 1, IR, 3.4); put(x0 + i, v0 + h - 2, IR, 2.6); } for (let j = 3; j < h - 2; j += 4) { put(x0 + 1, v0 + j, IR, 2.6); put(x0 + w - 2, v0 + j, IR, 3.4); } }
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
        const sj0 = joint[0] + Math.round(i * 1.2), sj1 = joint[1] + Math.round((i - 7) * 1.2);
        if (i < 6 && yy === sj0) t = 0.8; if (i > 6 && yy === sj1) t = 0.8; if (i < 6 && yy === sj0 + 1) t = 3.4; if (i > 6 && yy === sj1 + 1) t = 3.6;
        T(im, ox + i, yy, WD, t); } }
    for (let g = 0; g < 9; g++) { const gy = Math.floor(h3(n, g, 15) * S), len = 10 + Math.floor(h3(n, g, 16) * 16), gi = [1, 2, 4, 8, 9, 11][Math.floor(h3(n, g, 17) * 6)];
      for (let j = 0; j < len; j++) { const yy = gy + j; T(im, fx + bow(n, yy) + gi + (j > len * 0.7 ? 1 : 0), yy, WD, gi < 6 ? 1.9 : 2.3); } }
    let yp = 0; ph.forEach((h, k) => { const yy = yp + (h >> 1) - 1, ox = fx + bow(n, yy); trenail(im, ox + ((k + n) % 2 ? 2 : 9), yy, WD, 2.8); yp += h; });
    for (const [jy, i0] of [[joint[0], 1], [joint[1], 8]]) for (const dy of [-4, 9]) { const ox = fx + bow(n, jy + dy); trenail(im, ox + i0, jy + dy, WD, 2.8); trenail(im, ox + i0 + 3, jy + dy + 2, WD, 2.8); }
  });
  // the shelf clamp: a heavy fore-and-aft timber bolted inside the frames; deck-beam ends sit on it at every other frame, each held
  // to its frame by a grown oak hanging knee (the throat a hollow curve, the grain following it)
  { const y0 = 60, h = 8;
    for (let x = 0; x < S; x++) { for (let j = 0; j < h; j++) T(im, x, y0 + j, WD, j === 0 ? 3.9 : j === 1 ? 3.2 : j === h - 1 ? 1 : 2.4 + (Math.floor((x + 20) / 64) % 2 ? 0.3 : 0)); lift(im, x, y0 + h, -2); lift(im, x, y0 + h + 1, -1); }
    grainH(im, 0, y0 + 2, S, h - 3, WD, 2.4, 61, { n: 6 });
    for (let j = 1; j < h - 1; j++) { T(im, 50, y0 + j, WD, 0.6); T(im, 51, y0 + j, WD, 3.4); }
    FX.forEach((fx, n) => {
      glyph(im, fx + 5, y0 + 2, '.ab.|cdee|.ff.', { a: IR[2], b: IR[3], c: IR[1], d: IR[2], e: IR[3], f: IR[1] });
    }); }
  return im;
}

// 3. a row of driven piles under a tarred waling: bleached above the tide line, weed and barnacles at it, wet black below
function pileRow() {
  const im = mkI(S, WA, 0), PW = [13, 12, 14, 13, 12, 14, 13], GP = [5, 6, 5, 5, 6, 5, 5];
  // the black water between the piles; the piles below the tide: round, three bands (shade west, body, lit east), wet dark timber
  let x = 2; PW.forEach((w, p) => { const tone = [1.5, 1.8, 1.4, 1.7, 1.6, 1.9, 1.5][p];
    for (let y = 0; y < S; y++) { for (let k = 1; k <= 2; k++) T(im, x - k, y, DP, k === 1 ? 0 : 0.6);
      for (let i = 0; i < w; i++) { const u = i / w, band = u < 0.3 ? -0.9 : u < 0.68 ? 0 : 0.8, rim = i === w - 1 ? -0.5 : 0; T(im, x + i, y, WD, tone + band + rim); } }
    // splits and knots down the pile, slime coming in patches, a dog spike
    for (let g = 0; g < 4; g++) { const gy = Math.floor(h3(p, g, 1) * S), len = 8 + Math.floor(h3(p, g, 2) * 18), gi = 3 + Math.floor(h3(p, g, 3) * (w - 6)); for (let j = 0; j < len; j++) T(im, x + gi + (j > len * 0.6 ? 1 : 0), gy + j, WD, tone - 0.9); }
    const sl = field(70 + p, S, 3, 2); for (let y = 0; y < S; y++) for (let i = 1; i < w - 1; i++) if (sl(x + i, y) > 0.35) { const u = i / w; T(im, x + i, y, SL, (u < 0.3 ? 0.6 : u < 0.68 ? 1.1 : 1.7)); }
    // barnacles: white crusts in clusters, 2 to 4 px each
    for (let c = 0; c < 2; c++) { const cy = Math.floor(h3(p, c, 5) * S), n = 3 + Math.floor(h3(p, c, 6) * 4);
      for (let q = 0; q < n; q++) { const bx = x + 2 + Math.floor(h3(q, p * 2 + c, 7) * (w - 5)), by = cy + Math.floor(h3(q, p * 2 + c, 8) * 9), s = h3(q, c, 9) < 0.5 ? 'ab|cd' : 'abb|cdd';
        glyph(im, bx, by, s, { a: BN[2], b: BN[3], c: BN[0], d: BN[1] }); } }
    // a weed beard: a tuft of strands from one root, hanging down the pile face
    for (let c = 0; c < 2; c++) { const ry = Math.floor(h3(p, c, 11) * S), rx = x + 2 + Math.floor(h3(p, c, 12) * (w - 6));
      for (let s = 0; s < 4; s++) { const R = s % 3 === 0 ? BL : s % 3 === 1 ? GR : LF; strand(im, rx + s - 1, ry, 8 + Math.floor(h3(p * 4 + s, c, 13) * 12), R, R === LF ? 2.2 : 1.8, p * 9 + c * 4 + s, { sway: 0.9 }); } }
    x += w + GP[p]; });
  return im;
}

// 4. a crib of squared logs: stretcher courses, and between them header ends with rubble packed in the gaps
function logCrib() {
  const im = mkI(S, EA, 0.4);
  // courses of 32: a squared stretcher (13 rows), then a header course (19 rows) of square-hewn tie ends every 32 with rubble between
  for (let pass = 0; pass < 2; pass++) for (let c = 0; c < 4; c++) { const y0 = c * 32, off = (c % 2) * 16 + 6;
    if (pass === 0) {
    // rubble: silt-grey stones packed in the header course, dark between, silt and weed on them
    for (let r = 0; r < 4; r++) for (let q = 0; q < 18; q++) { const px = q * 7 + Math.floor(h3(q, c * 4 + r, 1) * 4) + (r % 2) * 3, py = y0 + 15 + r * 5 + Math.floor(h3(q, c * 4 + r, 2) * 2), rx = 2 + Math.floor(h3(q, r, 3 + c) * 2), ry = 2;
      pebble(im, px, py, rx, ry, h3(q, r, 5 + c) < 0.6 ? ST : DT, 2 - r * 0.15); }
    for (let k = 0; k < 6; k++) { const wx = Math.floor(h3(k, c, 21) * S), wy = y0 + 16 + Math.floor(h3(k, c, 22) * 8); strand(im, wx, wy, 4 + Math.floor(h3(k, c, 23) * 6), k % 2 ? GR : BL, 1.6, k + c * 7, { sway: 0.5 }); }
    continue; }
    // the stretcher: hewn, tar-dark, a lit top arris, adze-scars, a long check, a butt every 64
    for (let x = 0; x < S; x++) for (let j = 0; j < 13; j++) T(im, x, y0 + j, TAR, j === 0 ? 3.2 : j === 1 ? 2.6 : j === 12 ? 0.3 : j === 11 ? 1 : 1.9 + (Math.floor((x + c * 40) / 64) % 2 ? 0.3 : 0));
    for (let k = 0; k < 9; k++) { const ax = Math.floor(h3(k, c, 31) * S), ay = y0 + 3 + Math.floor(h3(k, c, 32) * 7); T(im, ax, ay, TAR, 0.9); T(im, ax + 1, ay, TAR, 0.9); T(im, ax + 2, ay, TAR, 2.8); T(im, ax + 3, ay, TAR, 2.8); }
    { const cx = Math.floor(h3(c, 1, 33) * S), cy = y0 + 5 + (c % 3); for (let i = 0; i < 22; i++) T(im, cx + i, cy + (i > 14 ? 1 : 0), TAR, 0.6); }
    const bx = (c * 40 + 30) % S; for (let j = 1; j < 12; j++) { T(im, bx, y0 + j, TAR, 0.2); T(im, bx + 1, y0 + j, TAR, 2.8); }
    // the tie ends: square-hewn faces 12 x 12, chamfered arrises, checked from the heart, no rings; a drift-bolt down through each
    for (let k = 0; k < 4; k++) { const tx = off + k * 32, ty = y0 + 16, sd = c * 4 + k;
      for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { const ch = (i + j < 2) || (11 - i + j < 2) || (i + 11 - j < 2) || (22 - i - j < 2); if (ch) continue;
        T(im, tx + i, ty + j, TAR, j === 0 || (j === 1 && i > 0) ? 2.9 : i === 11 ? 2.6 : i === 0 ? 1.2 : j === 11 ? 0.8 : 1.9 + ((i * 3 + j * 5 + sd) % 7 === 0 ? -0.3 : 0)); }
      for (let j = 0; j < 12; j++) lift(im, tx - 1, ty + j, -1);
      const hx = 5 + (sd % 3), hy = 5 + ((sd >> 1) % 3); for (const [dx, dy, n] of [[1, -1, 4], [-1, 1, 3], [1, 1, 3]]) for (let s = 1; s <= n; s++) T(im, tx + hx + dx * s, ty + hy + Math.round(dy * s * 0.7), TAR, 0.5);
      glyph(im, tx + 4, y0 + 8, 'abc|dee', { a: IR[2], b: IR[4], c: IR[3], d: IR[1], e: IR[2] });                     // the drift-bolt's head in the stretcher
      for (let j = 0; j < 5; j++) T(im, tx + 6, y0 + 10 + j, RU, j < 3 ? 1.4 : 0.8); }
  }
  return roll(im, 0, -5);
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
        if (j > edge + 4 && j < h - 1 && i < w - 1) t -= 0.4;                                                                  // wetter low on the block
        if (i === w - 1 || j === h - 1) { R = ST; t = 0.5; } else if (j === 0) { R = ST; t = 1; }
        T(im, x + i, y + j, R, t); }
      // chips off the lit arris
      for (let q = 0; q < 2; q++) { const cx = x + 4 + Math.floor(h3(n, r, 7 + q) * (w - 10)); glyph(im, cx, y + 1, 'aaa|.a.', { a: ST[1] }); }
      // a dog-bone cramp across the joint at the block's east end, leaded in, rust bleeding from it
      if ((n + r) % 2 === 0) { const cx = x + w - 7, cy = y + 3 + ((r * 5) % 6);
        dogbone(im, cx - 2, cy);
        for (let j = 0; j < 6; j++) { P(im, cx + 6, cy + 7 + j, RU[j < 3 ? 1 : 0]); if (j < 3) P(im, cx + 7, cy + 7 + j, RU[1]); } }
      x += w; }
    // weed beards hung from this course's bed joint, in small clusters that differ course to course; barnacle crusts on the blocks
    for (let k = 0; k < 3 + (r % 3); k++) { const wx = Math.floor(h3(k, r, 51) * S), n2 = 2 + Math.floor(h3(k, r, 52) * 3);
      for (let s2 = 0; s2 < n2; s2++) strand(im, wx + s2, y + h, 3 + Math.floor(h3(s2, k + r * 7, 53) * 6), s2 % 2 ? GR : BL, 1.8, k * 5 + s2 + r, { sway: 0.4 }); }
    for (let k = 0; k < 2 + (r % 2) * 2; k++) { const bx = Math.floor(h3(k, r, 54) * S), by = y + 6 + Math.floor(h3(k, r, 55) * (h - 10)); glyph(im, bx, by, k % 2 ? 'ab|cd' : '.ab|cdd', { a: BN[2], b: BN[3], c: BN[0], d: BN[1] }); glyph(im, bx + 4, by + 2, 'ab', { a: BN[2], b: BN[3] }); }
    y += h;
  });
  // the fenders: upright oak 12 wide every 32, rounded by wear, standing proud (shadow on the stone to the west), chafed and strapped
  for (let f = 0; f < 4; f++) { const fx = f * 32 + 10, W = 12;
    for (let yy = 0; yy < S; yy++) { for (let k = 1; k <= 3; k++) lift(im, fx - k, yy, k === 3 ? -1 : -2);
      for (let i = 0; i < W; i++) T(im, fx + i, yy, WD, (i === 0 ? 0.7 : i === 1 ? 1.5 : i === W - 1 ? 3.5 : i === W - 2 ? 2.8 : 2) + (Math.floor((yy + f * 30) / 64) % 2 ? 0.25 : 0)); }
    grainV(im, fx + 2, 0, W - 4, S, WD, 1.6, 90 + f, { n: 9 });
    // chafe: level scores where hulls grind on it, the tar worn through to the wood
    for (const [sj, s0, s1] of [[0, 2, 9], [4, 3, 11], [7, 1, 6]]) { const cy = 34 + f * 13; for (let i = s0; i < s1; i++) { T(im, fx + i, cy + sj, WD, 0.8); T(im, fx + i, cy + sj + 1, WD, 3); } }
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
