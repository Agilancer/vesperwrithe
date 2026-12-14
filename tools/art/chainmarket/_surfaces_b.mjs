// Chainmarket surfaces, part B: boards, cloth, gable stone, plate, bands, tile, rings and rain (8 walls).
//  cm_vendor_boards | cm_canvas_stripes | cm_crowstep_stone | cm_strongroom_plate | cm_storehouse_banded | cm_standard_rule_wall | cm_chain_eyes_stone | cm_rain_wall
import { P, G, idx, hash, mkI, rect, Z, LS, OAK, BRK, IRN, BRZ, VRD, DPR, GRS, CNV, WXR, fit, blk, lay, courseRows, stud, strip, dim, eyeRing } from './_surfaces_kit.mjs';

const stone = () => 4; // one limestone family per wall

export const PART_B = [
  // 9. a vendor's board wall: upright planks 8 px, two cross-battens nailed over them, and price strokes painted dull cream in groups of three
  //    to five (four bars and a bar through them), the way a stallholder chalks his price
  { k: 'cm_vendor_boards', title: 'Vendor-board planks with painted price strokes', kind: 'wall', paint() {
    const S = 128, im = mkI(S, OAK, 2);
    for (let p = 0; p < 16; p++) { const tone = [2.6, 3, 2.2, 2.8, 3.2, 2.4][Math.floor(hash(p, 1, 31) * 6)];
      for (let j = 0; j < S; j++) for (let i = 0; i < 8; i++) { let t = tone; if (i === 0) t = 1; else if (i === 7) t += 0.8; if (hash(p, Math.floor(j / 17) + (i >> 2) * 5, 32) < 0.1 && i > 1 && i < 6) t -= 0.7; P(im, p * 8 + i, j, idx(OAK, t)); } }
    for (const by of [4, 68]) { // battens, 8 high, with a nail in each plank
      for (let j = 0; j < 8; j++) for (let i = 0; i < S; i++) P(im, i, by + j, idx(BRK, j === 0 ? 3.2 : j === 7 ? 0.8 : 2));
      for (let p = 0; p < 16; p++) { P(im, p * 8 + 3, by + 3, idx(IRN, 4.6)); P(im, p * 8 + 4, by + 3, idx(IRN, 4.6)); P(im, p * 8 + 3, by + 4, idx(IRN, 1.6)); P(im, p * 8 + 4, by + 4, idx(IRN, 1.6)); } }
    const group = (x, y, n) => { for (let k = 0; k < n; k++) for (let j = 0; j < 9; j++) { P(im, x + k * 4, y + j, idx(WXR, j % 8 === 0 ? 0 : 0.2)); P(im, x + k * 4 + 1, y + j, idx(WXR, 0.8)); }
      for (let i = -1; i < n * 4 - 1; i++) { P(im, x + i, y + 4, idx(WXR, 0.6)); P(im, x + i, y + 5, idx(WXR, 0)); } };
    for (const [x, y, n] of [[10, 24, 4], [78, 30, 3], [34, 92, 5], [100, 96, 3], [50, 44, 2]]) group(x, y, n);
    return im;
  } },
  // 10. curtained booth cloth: 16 px stripes of indigo and undyed linen, a drape fold in three tones down each, the folds wandering a pixel or two
  //     with the weave bands; a sewn seam every 64 with its stitches
  { k: 'cm_canvas_stripes', title: 'Booth cloth in dull dye stripes with drape folds', kind: 'wall', paint() {
    const S = 128, im = mkI(S, CNV, 3), fold = [-1, -1, 0, 0, 0, 1, 1, 1, 0, 0, -1, -1, -1, 0, 0, 0];
    for (let j = 0; j < S; j++) { const sh = 0;
      for (let i = 0; i < S; i++) { const xx = (i + sh + S) % S, st = Math.floor(xx / 16) % 2, f = fold[xx % 16];
        let c; if (st) c = idx(CNV, 4 + f); else c = idx(LS, 5 + f * 1.0 - 0);  // the undyed stripe: a grey-lilac linen
        if (xx % 16 === 0) c = st ? idx(CNV, 2) : idx(LS, 3);
        P(im, i, j, c); } }
    for (const sy of [0, 64]) for (let i = 0; i < S; i++) { const st = Math.floor(i / 16) % 2; P(im, i, sy, st ? idx(CNV, 2) : idx(LS, 3)); if (i % 6 < 3) P(im, i, sy + 1, st ? idx(CNV, 5) : idx(LS, 7)); }
    return im;
  } },
  // 11. crow-step stone: gable coursing in 8 px courses with a stepped coping line climbing four steps and falling four over the 128, twice a tile;
  //     each step a capstone 16 x 8 (lit top and east) on the stone below, which is shadowed under it
  { k: 'cm_crowstep_stone', title: 'Crow-stepped gable stone with coping steps', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LS, 4);
    const rows = courseRows(S, [8], [16, 24, 16, 24, 16, 16, 16], (r) => (r * 11) % 24, 3);
    lay(im, 0, rows, (r, n, x, w, y) => [stone(r, n, 15, r % 2 ? 4 : 5), {}]);
    for (const b of [0, 1]) for (let k = 0; k < 8; k++) {
      const h = k < 4 ? k : 7 - k, y0 = 16 + 8 * (3 - h) + b * 64; blk(im, 16 * k, y0, 16, 8, 6, { J: 1 });
      for (let i = 0; i < 16; i++) for (let q = 0; q < 3; q++) dim(im, 16 * k + i, y0 + 8 + q, q ? -1 : -2);
      // the stone left of a step's rise is the cap's own face; a dressed riser shows where the next step stands higher
    }
    return im;
  } },
  // 12. a strongroom plate: four 32 x 32 plates of smooth iron, bevelled, each with a square nut at every corner and a bolted flat bar; two have a
  // 12. a strongroom plate: four 64 x 64 plates of smooth iron in four slightly different weatherings, bevelled, a square nut every 16 along each edge; one carries a brass
  //     escutcheon with a keyhole, one a bolted inspection hatch. No rivets: bolted plate.
  { k: 'cm_strongroom_plate', title: 'Bolted strongroom plate with a keyhole and hatch', kind: 'wall', paint() {
    const S = 128, im = mkI(S, IRN, 2.6), tones = [2.6, 2.9, 2.4, 2.7];
    [[0, 0], [64, 0], [0, 64], [64, 64]].forEach(([px, py], q) => {
      for (let j = 0; j < 64; j++) for (let i = 0; i < 64; i++) { let t = tones[q]; if (i === 0 || j === 63) t = 0.6; else if (i === 63 || j === 0) t = 3.8; else if (j < 3) t = 4.2; else if (i > 60) t = 3.8; else if (i < 3) t = 1.8; else if (j > 60) t = 1.6; P(im, px + i, py + j, idx(IRN, t)); }
      for (const d of [8, 24, 40, 56]) for (const [nx, ny] of [[d - 2, 6], [d - 2, 54], [6, d - 2], [54, d - 2]]) { if ((nx === 6 || nx === 54) && (d === 8 || d === 56)) continue; if ((ny === 6 || ny === 54) && (d === 8 || d === 56) && false) continue; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) P(im, px + nx + i, py + ny + j, idx(IRN, (i === 0 || j === 3) ? 1.2 : (i === 3 || j === 0) ? 4.8 : 3.4)); }
    });
    // escutcheon, 12 x 16, on plate 0
    { const ex = 26, ey = 22; for (let j = 0; j < 16; j++) for (let i = 0; i < 12; i++) { if ((i === 0 || i === 11) && (j === 0 || j === 15)) continue; P(im, ex + i, ey + j, idx(BRZ, (i === 0 || j === 15) ? 1.8 : (i === 11 || j === 0) ? 4.8 : 3.4)); }
      for (const [i, j] of [[5, 4], [6, 4], [5, 5], [6, 5], [5, 6], [6, 6], [5, 7], [6, 7], [5, 8], [4, 9], [5, 9], [6, 9], [7, 9], [4, 10], [5, 10], [6, 10], [7, 10]]) P(im, ex + i, ey + j, IRN[0]); }
    // inspection hatch on plate 3: a 24 x 20 raised frame with four bolts and a lifting lug
    { const hx = 64 + 20, hy = 64 + 22; for (let j = 0; j < 20; j++) for (let i = 0; i < 24; i++) P(im, hx + i, hy + j, idx(IRN, (i === 0 || j === 19) ? 1 : (i === 23 || j === 0) ? 5 : (i < 3 || j < 3 || i > 20 || j > 16) ? 3.4 : 2.2));
      for (const [i, j] of [[4, 4], [18, 4], [4, 13], [18, 13]]) for (let b = 0; b < 3; b++) for (let a = 0; a < 3; a++) P(im, hx + i + a, hy + j + b, idx(IRN, (a === 0 || b === 2) ? 1.2 : 4.8));
      for (let a = 0; a < 6; a++) { P(im, hx + 9 + a, hy + 9, idx(IRN, 4.8)); P(im, hx + 9 + a, hy + 10, idx(IRN, 1.4)); } }
    return im;
  } },
  // 13. an iron-banded storehouse wall: horizontal planks 8 px with butt joints staggered, two wide vertical straps 8 across with nuts every 16, and on
  //     one strap a hasp arm reaching over to a staple (no padlock: a hanging cord seal)
  { k: 'cm_storehouse_banded', title: 'Storehouse planking with wide iron straps and a hasp', kind: 'wall', paint() {
    const S = 128, im = mkI(S, OAK, 2.6);
    for (let r = 0; r < 16; r++) { const y0 = r * 8, off = (r * 37) % 64, tone = [2.4, 2.8, 2.2, 3, 2.6][Math.floor(hash(r, 1, 41) * 5)];
      for (let j = 0; j < 8; j++) for (let i = 0; i < S; i++) { const xx = (i + off) % 64; let t = tone; if (j === 0) t += 1; else if (j === 7) t = 1.2; if (xx === 0 && j > 0) t = 0.8; if (hash(Math.floor((i + off) / 13), r, 42) < 0.1 && j > 1 && j < 6) t -= 0.6; P(im, i, y0 + j, idx(OAK, t)); } }
    for (const sx of [12, 76]) { for (let j = 0; j < S; j++) for (let i = 0; i < 8; i++) P(im, sx + i, j, idx(IRN, i === 0 ? 1.4 : i === 7 ? 4.6 : i < 3 ? 2.6 : 3.2));
      for (let n = 0; n < 8; n++) { const y = n * 16 + 6; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) P(im, sx + 2 + i, y + j, idx(IRN, (i === 0 || j === 2) ? 1.2 : 4.8)); } }
    // the hasp: from the right strap an arm 16 long, 5 tall, ending in a slot over a staple on the plank
    const hy = 40; for (let j = 0; j < 5; j++) for (let i = 0; i < 18; i++) P(im, 84 + i, hy + j, idx(IRN, j === 0 ? 4.8 : j === 4 ? 1 : 3.2)); for (let j = 1; j < 4; j++) for (let i = 14; i < 17; i++) P(im, 84 + i, hy + j, IRN[0]);
    for (let j = 0; j < 7; j++) { P(im, 98, hy + 7 + j, idx(IRN, 2.4)); P(im, 99, hy + 7 + j, idx(IRN, 4.4)); } for (let i = 0; i < 4; i++) { P(im, 96 + i, hy + 14, idx(IRN, 3.4)); }
    return im;
  } },
  // 14. the weigh-house's standard wall: large 32 x 16 ashlar in stack bond, a brass measuring rule let into it across the middle (a tick every 4, a long one every 16, an ell
  //     marked in dull ochre) and two niches 16 wide holding the town's bronze standard measures (a flared cup on a foot)
  { k: 'cm_standard_rule_wall', title: 'Weigh-house ashlar with an inlaid brass rule and standard measures', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LS, 4), rows = courseRows(S, [16], [32], 0, 9);
    lay(im, 0, rows, (r, n, x, w, y) => [4, { draft: 1 }]);
    for (let i = 0; i < S; i++) { const long = i % 16 === 0, tick = i % 4 === 0; P(im, i, 55, idx(LS, 1)); P(im, i, 56, idx(BRZ, 4.6)); P(im, i, 57, idx(BRZ, 3.4)); P(im, i, 58, idx(tick ? BRZ : BRZ, tick ? 1.4 : 2.4)); P(im, i, 59, idx(LS, 1));
      if (long) for (let j = 60; j < 64; j++) P(im, i, j, idx(BRZ, 2.4)); else if (tick) P(im, i, 60, idx(BRZ, 2)); }
    for (const nx of [18, 82]) { for (let j = 0; j < 20; j++) for (let i = 0; i < 18; i++) P(im, nx + i, 76 + j, idx(DPR, j < 3 ? 0 : 1));
      for (let j = 0; j < 20; j++) { P(im, nx - 1, 76 + j, idx(LS, 2)); P(im, nx + 18, 76 + j, idx(LS, 6)); } for (let i = -1; i < 19; i++) { P(im, nx + i, 75, idx(LS, 6)); P(im, nx + i, 96, idx(LS, 7)); }
      const cup = [[5, 8], [7, 6], [8, 4], [8, 4], [9, 4], [9, 2]]; // half-widths from the rim down: a flared measure
      for (let j = 0; j < 12; j++) { const w = j < 2 ? 5 : j < 9 ? 4 : 2, x0 = nx + 9 - w; for (let i = 0; i < 2 * w; i++) P(im, x0 + i, 79 + j, idx(BRZ, 3.6 + (i >= 2 * w - 2 ? 1.2 : i < 2 ? -1.2 : 0) + (j === 0 ? 1 : 0))); }
      for (let i = 0; i < 8; i++) P(im, nx + 5 + i, 91, idx(BRZ, 2.6)); for (let i = 0; i < 8; i++) P(im, nx + 5 + i, 92, idx(BRZ, 1.6)); }
    return im;
  } },
  // 15. limestone with a chain eye in every other course: an iron eye plate 5 px sunk in the block with a ring hanging 10 px; the rings stagger a half-tile
  //     course to course, rust running from each
  { k: 'cm_chain_eyes_stone', title: 'Limestone with a chain ring set in every other course', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LS, 4);
    const rows = courseRows(S, [16], [32], 0, 7);
    lay(im, 0, rows, (r, n, x, w, y) => [4, { draft: 1 }]);
    rows.forEach((row, r) => { if (r % 2 === 0) for (let m = 0; m < 4; m++) if (m % 2 === (r / 2) % 2) { const ex = m * 32 + 13, ey = r * 16 + 3; eyeRing(im, ex, ey); for (let j = 0; j < 3; j++) P(im, ex + 2, ey + 10 + j, idx(Z.rust, 1 + (j > 1 ? 0 : 0.8))); } });
    return im;
  } },
  // 16. the back-lane rain wall: limestone with drip runnels, dark in three bands, from the joints under each sill, ending in a green algae foot; the stone
  //     between them clean and cool
  { k: 'cm_rain_wall', title: 'Rain-runnelled limestone with green algae feet', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LS, 4);
    const rows = courseRows(S, [8, 10, 8, 12, 10], (k, q) => 10 + Math.floor(q * 12), (r) => (r * 23) % 17, 4);
    lay(im, 0, rows, (r, n, x, w, y) => [4, { cut: hash(r, n, 5) < 0.1 ? 2 : 0 }]);
    const runs = [[14, 10, 58, 5], [38, 70, 46, 3], [62, 30, 62, 5], [88, 96, 40, 3], [108, 52, 54, 5], [124, 4, 36, 3]];
    for (const [x, y0, len, w] of runs) {
      for (let j = 0; j < len; j++) { const f = j / len, ww = w + (f > 0.5 ? 1 : 0); for (let i = 0; i < ww; i++) { const edge = i === 0 || i === ww - 1, d = edge ? -1 : (f < 0.75 ? -2 : -1); const xx = x + i - (ww >> 1), yy = y0 + j; const c = G(im, xx, yy); const k = LS.indexOf(c); if (k > 2) P(im, xx, yy, idx(LS, k + d)); } }
      for (let j = 0; j < 4; j++) for (let i = 0; i < w + 1; i++) { if (j === 3 && (i === 0 || i === w)) continue; P(im, x + i - (w >> 1), y0 + len + j - 1, idx(GRS, j < 2 ? 2.6 : 1.4)); }
    }
    return im;
  } },
];
