// Chainmarket surfaces, part B: boards, cloth, gable stone, plate, bands, tile, rings and rain (8 walls).
//  cm_vendor_boards | cm_canvas_stripes | cm_crowstep_stone | cm_strongroom_plate | cm_storehouse_banded | cm_weighhouse_tile | cm_chain_eyes_stone | cm_rain_wall
import { P, G, idx, hash, mkI, rect, Z, LS, OAK, BRK, IRN, BRZ, VRD, DPR, GRS, CNV, WXR, fit, blk, lay, courseRows, stud, strip, dim, eyeRing } from './_surfaces_kit.mjs';

const stone = (r, n, seed, base) => { const h = hash(r, n, seed); return h < 0.16 ? (base % 2 ? base + 1 : base - 1) : base; };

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
      const h = k < 4 ? k : 7 - k, y0 = 16 + 8 * (3 - h) + b * 64; blk(im, 16 * k, y0, 16, 8, 7, { J: 1 });
      for (let i = 0; i < 16; i++) for (let q = 0; q < 3; q++) dim(im, 16 * k + i, y0 + 8 + q, q ? -1 : -2);
      // the stone left of a step's rise is the cap's own face; a dressed riser shows where the next step stands higher
    }
    return im;
  } },
  // 12. a strongroom plate: four 32 x 32 plates of smooth iron, bevelled, each with a square nut at every corner and a bolted flat bar; two have a
  //     brass escutcheon with a keyhole. No rivets: this is bolted plate.
  { k: 'cm_strongroom_plate', title: 'Bolted strongroom plate with keyholes', kind: 'wall', paint() {
    const S = 64, im = mkI(S, IRN, 2.6);
    for (const [px, py] of [[0, 0], [32, 0], [0, 32], [32, 32]]) {
      for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) { let t = 2.8; const e = Math.min(i, j, 31 - i, 31 - j);
        if (i === 0 || j === 31) t = 0.6; else if (i === 31 || j === 0) t = 3.6; else if (j < 3) t = 4.2; else if (i > 28) t = 3.8; else if (i < 3) t = 1.8; else if (j > 28) t = 1.6;
        P(im, px + i, py + j, idx(IRN, t)); }
      for (const [nx, ny] of [[5, 5], [23, 5], [5, 23], [23, 23]]) for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) P(im, px + nx + i, py + ny + j, idx(IRN, (i === 0 || j === 3) ? 1.2 : (i === 3 || j === 0) ? 4.8 : 3.4));
    }
    for (const [px, py] of [[0, 0], [32, 32]]) { // brass escutcheon 8 x 12 and a keyhole
      const ex = px + 12, ey = py + 10;
      for (let j = 0; j < 12; j++) for (let i = 0; i < 8; i++) { const r = (i === 0 || j === 11) ? 1.8 : (i === 7 || j === 0) ? 4.8 : 3.4; if ((i === 0 || i === 7) && (j === 0 || j === 11)) continue; P(im, ex + i, ey + j, idx(BRZ, r)); }
      for (const [i, j] of [[3, 3], [4, 3], [3, 4], [4, 4], [3, 5], [4, 5], [3, 6], [3, 7], [4, 7], [3, 8], [4, 8]]) P(im, ex + i, ey + j, IRN[0]);
    }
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
  // 14. weighing-house tile: 16 px glazed tiles in a plain grid, a warm brown glaze in two firings, the jointing dark, the glaze lit on its top and east edge
  { k: 'cm_weighhouse_tile', title: 'Plain glazed weigh-house tile in two firings', kind: 'wall', paint() {
    const S = 64, im = mkI(S, Z.fleshC, 2);
    for (let ty = 0; ty < 4; ty++) for (let tx = 0; tx < 4; tx++) { const tone = (tx + ty) % 2 ? 1.6 : 2.4;
      for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { let t = tone;
        if (i === 0 || j === 15) t = 0.7; else if (j === 1 || i === 15) t = tone + 0.9; else if (j === 2 || i === 14) t = tone + 0.0;
        P(im, tx * 16 + i, ty * 16 + j, idx(Z.fleshC, t)); } }
    return im;
  } },
  // 15. limestone with a chain eye in every other course: an iron eye plate 5 px sunk in the block with a ring hanging 10 px; the rings stagger a half-tile
  //     course to course, rust running from each
  { k: 'cm_chain_eyes_stone', title: 'Limestone with a chain ring set in every other course', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LS, 4);
    const rows = courseRows(S, [12, 11], [32], (r) => (r % 2 ? 16 : 0), 7);
    lay(im, 0, rows, (r, n, x, w, y) => [stone(r, n, 19, r % 2 ? 4 : 5), {}]);
    let y = 0; rows.forEach((row, r) => { if (r % 2 === 0 && row.h >= 11) { const k = (r / 2) % 2, bx = row.off + (k ? 32 : 0) + 32; eyeRing(im, bx - 1 + 11, y + 0); for (let j = 0; j < 6; j++) { P(im, bx + 11 + 1, y + 11 + j - 0, idx(Z.rust, 1 + (j > 3 ? 0 : 0.8))); } } y += row.h; });
    return im;
  } },
  // 16. the back-lane rain wall: limestone with drip runnels, dark in three bands, from the joints under each sill, ending in a green algae foot; the stone
  //     between them clean and cool
  { k: 'cm_rain_wall', title: 'Rain-runnelled limestone with green algae feet', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LS, 4);
    const rows = courseRows(S, [11, 12], [36, 28], (r) => (r * 23) % 28, 4);
    lay(im, 0, rows, (r, n, x, w, y) => [stone(r, n, 21, r % 2 ? 5 : 4), {}]);
    const runs = [[14, 10, 58, 5], [38, 70, 46, 3], [62, 30, 62, 5], [88, 96, 40, 3], [108, 52, 54, 5], [124, 4, 36, 3]];
    for (const [x, y0, len, w] of runs) {
      for (let j = 0; j < len; j++) { const f = j / len, ww = w + (f > 0.5 ? 1 : 0); for (let i = 0; i < ww; i++) { const edge = i === 0 || i === ww - 1, d = edge ? -1 : (f < 0.75 ? -2 : -1); const xx = x + i - (ww >> 1), yy = y0 + j; const c = G(im, xx, yy); const k = LS.indexOf(c); if (k > 2) P(im, xx, yy, idx(LS, k + d)); } }
      for (let j = 0; j < 4; j++) for (let i = 0; i < w + 1; i++) { if (j === 3 && (i === 0 || i === w)) continue; P(im, x + i - (w >> 1), y0 + len + j - 1, idx(GRS, j < 2 ? 2.6 : 1.4)); }
    }
    return im;
  } },
];
