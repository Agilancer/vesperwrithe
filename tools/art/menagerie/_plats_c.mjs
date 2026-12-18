// The Menagerie's ledges, part c (roster in _plats_a.mjs): the five that hang on chains (ENV.iron), eye plates at x 2..5 and
// W-6..W-3 just under the walking row. Each is flat-bottomed.
import { mk, hash, P, alt, bevel, ends, boardFace, eyes, rivet, band, DP, IR, RU, WD, OC, LT, BZ, OL } from './_plats_kit.mjs';

export const ITEMS = [
  // 14 -- a hoisted cage's floor: the plank floor framed in iron flats (the kerb riveted along), corner irons at the ends for the
  // chains, the bearers' flat soles under it
  mk('mnp_chain_cage_floor', "hoisted cage floor: plank floor framed in riveted iron flats, corner irons, flat bearers", 12, OL, (img, n, W, T) => {
    bevel(img, W, IR, 4.2, 1.4);
    boardFace(img, W, 3, 8, WD, 2.2, 141);
    for (let x = 0; x < W; x++) { [3, 2.2, 1].forEach((tt, j) => P(img, x, 8 + j, IR, tt)); P(img, x, 11, IR, 0.6); }
    T((x0, r, t) => { rivet(img, x0 + (alt(t, n) === 1 ? 3 : 10), 8, IR, 3); if (alt(t, n) === 0) P(img, x0 + 6, 10, RU, 1.6); });
    for (const x of [0, W - 7]) for (let y = 3; y < 8; y++) for (let i = 0; i < 7; i++) P(img, x + i, y, IR, i === 6 ? 3.4 : i === 0 ? 1.6 : 2.4);
    eyes(img, W, 1); ends(img, W, 3, 11);
  }, { chain: true }),

  // 15 -- the trapeze bar's board: an ash board bound in leather along its top, the binding's laps, iron end caps carrying the eyes
  mk('mnp_chain_trapeze_board', "trapeze board: an ash board bound in leather, iron end caps", 9, OL, (img, n, W, T) => {
    bevel(img, W, LT, 4.2, 2);
    for (let x = 0; x < W; x++) { const i = x & 15; P(img, x, 3, LT, i % 6 === 5 ? 1.4 : 2.6); [3.4, 2.6, 2.4, 1.6, 0.6].forEach((tt, j) => P(img, x, 4 + j, WD, tt - (j === 2 && hash(i >> 2, 1, 151) < 0.3 ? 0.6 : 0))); }
    for (const x of [0, W - 7]) for (let y = 0; y < 9; y++) for (let i = 0; i < 7; i++) P(img, x + i, y, IR, y === 0 ? 4.4 : y === 8 ? 1 : i === 6 ? 3.4 : i === 0 ? 1.6 : 2.6);
    eyes(img, W, 1);
  }, { chain: true }),

  // 16 -- a feeding cradle: a slatted hay rack let down to the beasts, its top rail the walk, slats of their own widths with the hay
  // showing between, a bottom rail, iron straps at the ends for the chains
  mk('mnp_chain_feed_cradle', 'feeding cradle: a slatted hay rack, rails top and bottom, hay between the slats', 18, OL, (img, n, W, T) => {
    bevel(img, W, WD, 4.8, 0.4); for (let x = 0; x < W; x++) P(img, x, 1, WD, 3);
    for (let x = 0; x < W; x++) { const i = x & 15; for (let y = 3; y < 15; y++) { const slat = i === 1 || i === 2 || i === 7 || i === 8 || i === 12 || i === 13;
        if (slat) P(img, x, y, WD, (i === 2 || i === 8 || i === 13) ? 3 : 2); else P(img, x, y, OC, 1.4 + (hash(i, y >> 1, 161) < 0.35 ? 0.8 : 0) - (y > 12 ? 0.6 : 0)); }
      [3, 2.2, 1].forEach((tt, j) => P(img, x, 15 + j, WD, tt)); }
    for (const x of [0, W - 6]) for (let y = 3; y < 18; y++) for (let i = 0; i < 6; i++) if (y < 5 || y > 14 || i === (x ? 5 : 0)) P(img, x + i, y, IR, y === 3 ? 3.6 : i === 5 ? 3.2 : 2.2);
    eyes(img, W, 1); ends(img, W, 3, 18);
  }, { chain: true }),

  // 17 -- a chained lift platform: a thick plank deck on an iron frame riveted along, diagonal braces down to a flat iron sole
  mk('mnp_chain_lift', 'chained lift platform: thick plank deck on a riveted iron frame, braces to a flat sole', 15, OL, (img, n, W, T) => {
    bevel(img, W, WD, 4.4, 1.2);
    boardFace(img, W, 3, 7, WD, 2.4, 171);
    for (let x = 0; x < W; x++) { [3.4, 2.4, 1.2].forEach((tt, j) => P(img, x, 7 + j, IR, tt)); P(img, x, 10, DP, 0.6); P(img, x, 11, DP, 0.6); [3, 1.6, 0.6].forEach((tt, j) => P(img, x, 12 + j, IR, tt)); }
    T((x0, r, t) => { for (let j = 0; j < 4; j++) { P(img, x0 + 2 + j * 3, 9 + j, IR, 2.6); P(img, x0 + 3 + j * 3, 9 + j, IR, 3.4); P(img, x0 + 13 - j * 3, 9 + j, IR, 2); }
      rivet(img, x0 + (alt(t, n) === 1 ? 6 : 9), 7, IR, 3.4); });
    eyes(img, W, 1); ends(img, W, 3, 14);
  }, { chain: true }),

  // 18 -- a bird-cage gallery: the bronze walking ring, a frieze pierced with running scrolls (a wave and its curls, never a hoop),
  // the bronze rim under it
  mk('mnp_chain_birdcage_gallery', 'bird-cage gallery: a bronze walking ring over a frieze pierced with running scrolls, a bronze rim', 15, OL, (img, n, W, T) => {
    bevel(img, W, BZ, 4.6, 2);
    for (let x = 0; x < W; x++) { const i = x & 15; P(img, x, 3, BZ, 3); P(img, x, 4, BZ, 1.6);
      const wy = 8 + Math.round(2.6 * Math.sin((6.2832 * i) / 16)); P(img, x, wy, BZ, 3.4); P(img, x, wy + 1, BZ, 2);
      [3.4, 2.4, 1.2].forEach((tt, j) => P(img, x, 12 + j, BZ, tt)); }
    T((x0) => { for (const [cx, cy, d] of [[x0 + 4, 6, 1], [x0 + 12, 10, -1]]) { P(img, cx, cy, BZ, 3.4); P(img, cx + d, cy, BZ, 2.4); P(img, cx, cy + d, BZ, 2); }
      for (const [xx, y0, y1] of [[x0, 5, 8], [x0 + 8, 9, 12]]) for (let y = y0; y < y1; y++) { P(img, xx, y, BZ, 2.4); } });
    eyes(img, W, 1); ends(img, W, 3, 14);
  }, { chain: true }),
];
