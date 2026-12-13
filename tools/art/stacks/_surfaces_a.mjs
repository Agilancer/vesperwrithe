// The Long Library's surfaces, part A: book-spine walls, eight different shelf arrangements (128 px tiles).
import { mkI, P, rect, box, line, disc, glyph, bookcase, lift, BOOKS, idx, WD, BZ, WX, IR, HL, GR, LE, rng, hash, E, ST } from './_surfaces_kit.mjs';
const S = 128;
const brassRail = (im, y, seed = 0) => { const S = im.w; // a ladder rail: a brass rod on brackets over the plank
  for (let x = 0; x < S; x++) { P(im, x, y, BZ[6]); P(im, x, y + 1, BZ[5]); P(im, x, y + 2, BZ[3]); P(im, x, y + 3, BZ[1]); }
  for (let x = 12; x < S; x += 48) { for (let j = 0; j < 7; j++) { P(im, x, y + 4 + j, BZ[3]); P(im, x + 1, y + 4 + j, BZ[5]); P(im, x + 2, y + 4 + j, BZ[2]); } }
};
export const PART_A = [
  // 1. tall oak case (256 tile): eight shelves, folios 21 to 26 px, series and leaners, brass label strips under the planks
  { k: 'spines_folios', title: 'Folio shelves, series and leaners', kind: 'wall', paint() {
    const T = 256, im = mkI(T, WD, 1);
    bookcase(im, { seed: 11, rows: [24, 24, 24, 28, 24, 24, 24, 24, 24].map((h, i) => ({ h, wr: [5, 9], hr: [0.8, 0.96], flat: i % 3 === 2 ? 0.12 : 0, gap: i % 4 === 3 ? 0.14 : 0.07 })), ups: [0, 150], series: 0.6, lean: 0.1 });
    for (let r = 0, y = 0; r < 9; r++) { y += [24, 24, 24, 28, 24, 24, 24, 24, 24][r] + 4; for (let x = 6 + r * 17; x < T; x += 71) { rect(im, x % T, y - 1, 9, 1, BZ[5]); } }
    return im;
  } },
  // 2. octavos (256 tile): sixteen narrow shelves of small, many-coloured books
  { k: 'spines_octavos', title: 'Octavo shelves, dense and many-coloured', kind: 'wall', paint() {
    const T = 256, im = mkI(T, WD, 1), hs = [12, 13, 11, 12, 13, 12, 11, 13, 12, 12, 13, 11, 12, 13, 12, 11];
    bookcase(im, { seed: 23, rows: hs.map((h) => ({ h })), wr: [3, 5], hr: [0.62, 0.97], gap: 0.05, lean: 0.05, series: 0.35, ups: [0, 88, 170] });
    return im;
  } },
  // 3. folios lying flat in piles beside a few upright, ledger stacks
  { k: 'spines_ledger_stacks', title: 'Ledgers piled flat, a few upright', kind: 'wall', paint() {
    const im = mkI(S, WD, 1);
    bookcase(im, { seed: 37, rows: [{ h: 28, flat: 0.5, gap: 0.12, wr: [5, 8] }, { h: 28, flat: 0.45, gap: 0.12, wr: [5, 8] }, { h: 28, flat: 0.5, gap: 0.1, wr: [5, 8] }, { h: 28, flat: 0.4, gap: 0.12, wr: [5, 8] }], series: 0.4 });
    return im;
  } },
  // 4. the ladder case (256 tile): tall shelves, two brass rails, upright books in tight sets
  { k: 'spines_ladder_rail', title: 'Tall case with the ladder rail', kind: 'wall', paint() {
    const T = 256, im = mkI(T, WD, 1);
    bookcase(im, { seed: 41, y0: 8, rows: [26, 28, 24, 26, 28, 26, 28, 30].map((h) => ({ h })), hr: [0.55, 0.96], series: 0.7, lean: 0.05, ups: [100, 210] });
    brassRail(im, 2); brassRail(im, 130);
    return im;
  } },
  // 5. a half-empty case: gaps, toppled books, bare planks
  { k: 'spines_half_empty', title: 'Plundered shelves, gaps and toppled books', kind: 'wall', paint() {
    const im = mkI(S, WD, 1);
    bookcase(im, { seed: 53, rows: [{ h: 30, gap: 0.4, gapMax: 14, lean: 0.25 }, { h: 30, gap: 0.5, gapMax: 18, lean: 0.2, flat: 0.15 }, { h: 26, gap: 0.45, gapMax: 12, lean: 0.25 }, { h: 26, gap: 0.55, gapMax: 20, flat: 0.1 }], series: 0.4, ups: [0, 64] });
    // dust sheets of paler wood on the bare planks are left to the engine; a fallen book per bay lies across the gap
    return im;
  } },
  // 6. a glass-fronted case (256 tile): mullions, a sheen band in each pane, books behind
  { k: 'glass_cases', title: 'Glass-fronted cases, mullioned', kind: 'wall', paint() {
    const T = 256, im = mkI(T, WD, 1);
    bookcase(im, { seed: 67, rows: [1, 2, 3, 4, 5, 6, 7, 8].map(() => ({ h: 28 })), hr: [0.6, 0.97], series: 0.7, ups: [0, 64, 130, 190] });
    const ups = [0, 64, 130, 190, 256];
    for (let b = 0; b < 4; b++) for (let y = 0; y < T; y += 32) { const x0 = ups[b] + 6, bw = ups[b + 1] - ups[b] - 8, mx = x0 + (bw >> 1) - 1;
      for (let j = 0; j < 28; j++) { P(im, mx, y + j, WD[4]); P(im, mx + 1, y + j, WD[3]); }
      for (let i = 0; i < bw; i++) { P(im, x0 + i, y + 13, WD[4]); P(im, x0 + i, y + 14, WD[2]); }
      for (const [px, py] of [[x0, y], [mx + 2, y], [x0, y + 15], [mx + 2, y + 15]]) for (let j = 0; j < 12; j++) for (let i = 0; i < (bw >> 1) - 3; i++) { const d = i - 6 + j * 1.4 - 6; if (d > -2 && d < 2) lift(im, px + i, py + j, 1); } }
    return im;
  } },
  // 7. a dado: oak panels below, books above; the rail between carries brass nailheads
  { k: 'dado_and_books', title: 'Panelled dado under a book bay', kind: 'wall', paint() {
    const im = mkI(S, WD, 1);
    bookcase(im, { seed: 71, rows: [{ h: 30, wr: [4, 8] }, { h: 26, wr: [3, 6], hr: [0.6, 0.95] }], series: 0.55, lean: 0.07, ups: [0, 64] });
    // y 68..127: the dado
    for (let y = 68; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(WD, 3));
    for (let x = 0; x < S; x++) { P(im, x, 68, WD[5]); P(im, x, 69, WD[4]); P(im, x, 70, WD[3]); P(im, x, 71, WD[1]); }
    for (let x = 0; x < S; x += 64) for (let p = 0; p < 2; p++) { const x0 = x + 5 + p * 30, w = 26;
      box(im, x0, 78, w, 38, WD, 3, { hi: -1, lo: -1, e: -1, w: 1 }); box(im, x0 + 2, 80, w - 4, 34, WD, 4, { hi: 0, lo: 1, e: 1, w: -1 });
      for (let i = 0; i < w - 4; i += 5) for (let y = 83; y < 111; y++) P(im, x0 + 3 + i, y, idx(WD, 3 + (i % 10 === 0 ? 0 : 0)));
      for (const [bx, by] of [[x0 + 4, 83], [x0 + w - 7, 83], [x0 + 4, 108], [x0 + w - 7, 108]]) { P(im, bx, by, BZ[5]); P(im, bx + 1, by, BZ[4]); P(im, bx, by + 1, BZ[2]); P(im, bx + 1, by + 1, BZ[3]); } }
    return im;
  } },
  // 8. the chained reference shelf: books fastened by chains to a rod, hung from their covers
  { k: 'chained_reference', title: 'Chained reference books on a rod', kind: 'wall', paint() {
    const im = mkI(S, WD, 1);
    bookcase(im, { seed: 83, rows: [{ h: 36, wr: [6, 10], hr: [0.8, 0.98] }, { h: 36, wr: [6, 10], hr: [0.8, 0.98] }, { h: 36, wr: [6, 10], hr: [0.75, 0.98] }], series: 0.2, gap: 0.03, lean: 0.0, deco: ['bands', 'both', 'label'] });
    // the iron rod runs along the front of every plank; a short chain climbs from it to each book's foot
    for (const y0 of [0, 40, 80]) { for (let x = 0; x < S; x++) { P(im, x, y0 + 38, IR[4]); P(im, x, y0 + 39, IR[2]); }
      for (let x = 2; x < S; x += 11) { for (let j = 0; j < 7; j++) { const yy = y0 + 31 + j; if (j % 2) P(im, x, yy, IR[3]); else { P(im, x - 1, yy, IR[3]); P(im, x, yy, IR[5]); P(im, x + 1, yy, IR[2]); } } } }
    return im;
  } },
];
