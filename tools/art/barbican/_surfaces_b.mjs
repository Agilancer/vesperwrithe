// Barbican surfaces, part B: corbels, slits, iron and grid, guard-post boards.
//  bb_machicolation_course | bb_arrowslit_wall | bb_iron_banded | bb_portcullis_grid (128) | bb_gate_plate | bb_guardpost_planks
import { P, G, idx, hash, lift, cloud, SN, DP, IR, EA, WD, BK, mkI, courses, lay, dressed, soot, tint, chip, rect, fit, rivet, rust, bar, board } from './_surfaces_kit.mjs';

export const PART_B = [
  // 7. a machicolation course: an ashlar band, then corbels of three stepped orders (9 wide, 14 deep) with open slots 12 wide between them, a lintel course above the slots
  { k: 'bb_machicolation_course', title: 'Machicolation: stepped corbels over open slots', kind: 'wall', paint() {
    const S = 64, im = mkI(S, SN, 2), F = cloud(31, S, 5, 3);
    lay(im, 0, [{ h: 8, w: [32, 32], off: 6 }, { h: 8, w: [32, 32], off: 22 }], (r, n, x, w, y) => [SN, 3.2 + (F(x, y) > 0.4 ? 0.4 : 0), { draft: 1, face: 0.3 }]);
    // the slot band y 16..47: dark deep shows between the corbels; each corbel is three stepped blocks, the outer step on top
    rect(im, 0, 16, S, 32, (i, j) => idx(DP, 0.4 + (j < 3 ? -0.4 : 0.5) + Math.floor(j / 8) * 0.3));
    const xs = [4, 25, 46];
    for (const cx of xs) { // corbel 10 wide: steps 10, 8, 6 going down, each 8 tall, the lit east edge
      [[0, 10, 4.2], [1, 8, 3.6], [2, 6, 3]].forEach(([k, w, b], s) => { const x0 = cx + k, y0 = 16 + s * 8; for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) { let t = b + (j === 0 ? 0.9 : j === 7 ? -1.3 : 0) + (i === w - 1 ? 0.8 : i === 0 ? -0.6 : 0); P(im, x0 + i, y0 + j, idx(SN, t)); } });
      for (let j = 16; j < 40; j++) lift(im, cx + 10 + (j > 23 ? 0 : 0), j, 0); // (kept plain)
      for (let j = 16; j < 24; j++) P(im, cx + 11, j, idx(DP, 0)); // shadow edge
    }
    // the lintel above the slots (y 8..15 belongs to the course above), a lit sill under: the slot floor-line
    for (let x = 0; x < S; x++) { P(im, x, 48, idx(SN, 1)); P(im, x, 49, idx(SN, 4.6)); }
    lay(im, 50, [{ h: 7, w: [32, 32], off: 14 }, { h: 7, w: [32, 32], off: 30 }], (r, n, x, w, y) => [SN, 3 + (F(x, y) > 0.4 ? 0.4 : 0), { draft: 1, face: 0.3 }]);
    for (const cx of xs) soot(im, cx + 3, 17, 24, 4, -1.2);
    return im;
  } },
  // 8. an arrow-slit wall: a 6 px slit 32 tall in ashlar, the jambs long-and-short quoins, the inner dark shot with a lit east splay
  { k: 'bb_arrowslit_wall', title: 'Arrow slit in ashlar with long-and-short jambs', kind: 'wall', paint() {
    const S = 64, im = mkI(S, SN, 2), F = cloud(37, S, 5, 3), rows = courses(S, 8, 8, [24, 16, 32], (r) => (r * 9) % 20, 3);
    lay(im, 0, rows, (r, n, x, w, y) => [SN, 3.1 + (F(x, y) > 0.45 ? 0.5 : F(x, y) < -0.45 ? -0.5 : 0) + (hash(r, n, 6) - 0.5) * 0.7, { draft: 1, face: 0.3 }]);
    const sx = 29, sy = 14, sw = 6, sh = 36;
    // jamb stones: alternating long (14) and short (8) 8 px courses either side
    for (let c = 0; c < 4; c++) { const long = c % 2 === 0; for (const side of [-1, 1]) { const w = long ? 12 : 8, x = side < 0 ? sx - w : sx + sw; dressed(im, x, sy + c * 9 - (c ? 0 : 0), w, 9, SN, 4 + (side > 0 ? 0.3 : 0), { draft: 1, face: 0.4 }); } }
    rect(im, sx, sy, sw, sh, (i, j) => idx(DP, 0.3 + (i === sw - 1 ? 0.8 : 0) + (j < 3 ? -0.3 : 0))); // the dark throat, a lit east cheek
    for (let j = 4; j < sh - 2; j += 1) P(im, sx + sw - 1, sy + j, idx(DP, 2 + (j < 8 ? 0.5 : 0)));
    for (let i = 0; i < sw; i++) { P(im, sx + i, sy - 1, idx(SN, 1)); P(im, sx + i, sy + sh, idx(SN, 5)); } // lintel shade, lit cill
    soot(im, sx + 2, sy + sh + 1, 12, 4, -1.4);
    return im;
  } },
  // 9. iron-banded stone: ashlar crossed by riveted straps 8 wide, lit on the east edge, rusting under the rivets
  { k: 'bb_iron_banded', title: 'Ashlar strapped with riveted iron bands', kind: 'wall', paint() {
    const S = 64, im = mkI(S, SN, 2), F = cloud(41, S, 5, 3), rows = courses(S, 8, 8, [32, 16, 24], (r) => (r * 13) % 24, 5);
    lay(im, 0, rows, (r, n, x, w, y) => [SN, 2.9 + (F(x, y) > 0.45 ? 0.5 : 0) + (hash(r, n, 4) - 0.5) * 0.7, { draft: 1, face: 0.3 }]);
    for (const x0 of [10, 42]) {
      for (let j = 0; j < S; j++) for (let i = 0; i < 8; i++) { const t = [1.2, 3.4, 3.8, 3.6, 3.6, 3.8, 4.8, 2][i] + (hash(i, j >> 3, 2) < 0.12 ? -0.5 : 0); P(im, x0 + i, j, idx(IR, t)); }
      for (let y = 4; y < S; y += 16) { rivet(im, x0 + 1, y, IR, 4.6); rivet(im, x0 + 5, y, IR, 4.6); rust(im, x0 + 2, y + 2, 5, 2); }
      for (let j = 0; j < S; j++) { lift(im, x0 - 1, j, -1.2); }
    }
    return im;
  } },
  // 10. the portcullis as a wall: round bars 7 thick every 16, flat cross-bars every ~21, welded at the crossings, over the black of the passage
  { k: 'bb_portcullis_grid', title: 'Portcullis grid: round bars over the dark of the passage', kind: 'wall', paint() {
    const S = 128, im = mkI(S, DP, 0), F = cloud(43, S, 6, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DP, 0.4 + (F(x, y) > 0.3 ? 0.7 : 0) + (((x >> 4) + (y >> 5)) % 2 ? 0.3 : 0)));
    const hy = [10, 31, 53, 74, 95, 116]; // cross bars, a hand's width apart-ish, summing round the torus
    for (const y of hy) bar(im, 0, y, S, 6, false, IR, 3.4);
    for (let x0 = 4; x0 < S; x0 += 16) { // the uprights stand over the cross bars; a shadow falls to the west-south of each
      for (let y = 0; y < S; y++) lift(im, x0 - 1, y, -0.8);
      bar(im, x0, 0, S, 7, true, IR, 3.4, { f: (k, u) => (hash(x0, k >> 3, 3) < 0.14 ? -0.6 : 0) });
    }
    for (const y of hy) for (let x0 = 4; x0 < S; x0 += 16) { rect(im, x0 + 1, y + 1, 5, 4, (i, j) => idx(IR, 4 + (i > 2 ? 0.8 : -0.4) + (j === 0 ? 0.8 : j === 3 ? -1 : 0))); }
    for (const [x, y, l] of [[5, 14, 7], [37, 58, 9], [69, 98, 8], [101, 22, 9], [85, 78, 6], [21, 100, 8], [53, 118, 6]]) rust(im, x + 2, y + 5, l, 2);
    return im;
  } },
  // 11. gate plate: upright oak planks 16 wide behind two strap hinges, 8 thick, with a bolt through each plank and a hinge eye at the strap's end
  { k: 'bb_gate_plate', title: 'Heavy gate planks under strap hinges and bolts', kind: 'wall', paint() {
    const S = 64, im = mkI(S, WD, 1);
    for (let p = 0; p < 4; p++) board(im, p * 16, 0, 16, S, WD, 2.4 + (p % 2) * 0.3, { vert: true, seed: 21 + p, sh: p * 5 });
    for (let p = 0; p < 4; p++) for (let y = 0; y < S; y++) { P(im, p * 16, y, idx(WD, 0.4)); }
    for (const y0 of [8, 40]) {
      for (let i = 0; i < S; i++) for (let j = 0; j < 8; j++) P(im, i, y0 + j, idx(IR, [4.6, 3.8, 3.4, 3.2, 3.2, 3, 2, 1][j] + (hash(i >> 3, j, 5) < 0.12 ? -0.5 : 0)));
      for (let x = 4; x < S; x += 16) { rivet(im, x + 1, y0 + 3, IR, 4.6); rivet(im, x + 9, y0 + 3, IR, 4.6); }
      for (let x = 0; x < S; x += 16) for (let j = 0; j < 8; j++) { P(im, x, y0 + j, idx(IR, 1)); } // plank joint cuts the strap's lit row
      rust(im, 13, y0 + 8, 6, 2); rust(im, 45, y0 + 8, 5, 2);
    }
    return im;
  } },
  // 12. guard-post planking: pale oak boards 8 wide with a chamfered V at each joint, a ledger rail across with pegs, nails at the foot
  { k: 'bb_guardpost_planks', title: 'Pale-oak guard-post boards on a pegged ledger', kind: 'wall', paint() {
    const S = 64, im = mkI(S, WD, 3);
    for (let p = 0; p < 8; p++) board(im, p * 8, 0, 8, S, WD, 3.7 + (hash(p, 1, 4) - 0.5) * 0.8, { vert: true, seed: 51 + p, sh: p * 3 });
    for (let p = 0; p < 8; p++) for (let y = 0; y < S; y++) { P(im, p * 8, y, idx(WD, 1.6)); P(im, p * 8 + 1, y, idx(WD, 2.8)); }
    for (const y0 of [12, 44]) { // ledger rail: a darker beam across, lit top row, its pegs
      for (let i = 0; i < S; i++) for (let j = 0; j < 8; j++) P(im, i, y0 + j, idx(WD, [4.6, 3.6, 3.2, 3.2, 3, 2.8, 2.2, 1.2][j] + (hash(i >> 4, j, 5) < 0.14 ? -0.5 : 0)));
      for (let x = 4; x < S; x += 16) { rect(im, x, y0 + 3, 3, 3, (i, j) => idx(WD, i === 2 || j === 0 ? 4.4 : 1.2)); }
    }
    for (let x = 3; x < S; x += 8) for (const y of [14, 46]) { P(im, x, y, IR[2]); P(im, x + 1, y, IR[4]); }
    return im;
  } },
];
