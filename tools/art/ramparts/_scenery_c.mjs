// Roster
// sf_basket · Signal basket · 41x48 · dry wood above a tripod
// sf_cart · Stone cart · 71x44 · load against the headboard
// sf_post · Guard lamp · 40x109 · horn panes over a stone foot
// sf_oil · Oil keg · 39x41 · iron bands and a bung
// sf_head · Rain head · 36x44 · lead catch box with a bent pipe
// sf_mortar · Mortar tub · 47x25 · a paddle rests on the rim
// sf_saw · Stone saw · 71x59 · blade tensioned over a trestle
// sf_drain · Drain shoe · 45x23 · lead throat in a stone kerb
// sf_scale · Shed scale · 29x18 · a dull split scute
// sf_chisel · Mason kit · 39x21 · chisels stuck in a timber
// sf_jack · Roof jack · 47x48 · a screw with a lead shoe
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop('sf_basket', 'Signal basket — dry wood above a tripod', 41, 48, 'floor', ({ tripod, I, sticks, each, rod, box }) => {
    tripod(20, 25, 20, 13, I);
    sticks(6, 18, 16, 9);
    each(5, (i) => rod(4 + 8 * i, 9, 11 + 4 * i, 26, 4, I));
    box(2, 8, 37, 5, I);
  }),

  prop(
    'sf_cart',
    'Stone cart — load against the headboard',
    71,
    44,
    'floor',
    ({ rod, O, each, poly, S, path, line, box, wheel, I, pin }) => {
      rod(30, 25, 67, 16, 5, O);
      each(6, (i) => {
        let x = [4, 16, 29, 39, 11, 24][i],
          y = i < 4 ? 13 : 6;
        poly(S[2 + (i % 2)], x, y + 8, x + 1, y + 1, x + 9, y - 1, x + 13, y + 5, x + 11, y + 8);
        path(S[4], x + 2, y + 1, x + 9, y - 1, x + 12, y + 3);
        line(x + 3, y + 7, x + 9, y + 7, S[1]);
      });
      box(4, 17, 46, 13, O);
      box(4, 6, 4, 22, O);
      each(2, (i) => wheel(14 + 26 * i, 31, 10, I, 6));
      pin(9, 21);
    },
  ),

  prop('sf_post', 'Guard lamp — horn panes over a stone foot', 40, 109, 'floor', ({ post, I, box, S, O, lantern }) => {
    post(11, 6, 4, 97, I);
    box(3, 99, 25, 8, S);
    box(5, 8, 30, 6, O);
    lantern(28, 17, true);
  }),

  prop('sf_oil', 'Oil keg — iron bands and a bung', 39, 41, 'floor', ({ turn, O, each, box, I, pin, B, rect, K }) => {
    turn(19, 5, O, [0, 14, 16, 17, 33, 14]);
    each(3, (i) => box(3, 8 + 12 * i, 33, 5, I));
    pin(12, 17, B);
    rect(22, 2, 6, 4, K[2]);
  }),

  prop('sf_head', 'Rain head — lead catch box with a bent pipe', 36, 44, 'floor', ({ lead, turn, L, box, I }) => {
    lead(4, 3, 28, 18);
    turn(18, 21, L, [0, 11, 6, 6, 18, 6]);
    box(12, 34, 20, 8, I);
  }),

  prop('sf_mortar', 'Mortar tub — a paddle rests on the rim', 47, 25, 'floor', ({ tub, rod, O, line, S }) => {
    tub(22, 8, 19, 15);
    rod(17, 11, 42, 3, 4, O);
    line(5, 8, 30, 8, S[4]);
  }),

  prop(
    'sf_saw',
    'Stone saw — blade tensioned over a trestle',
    71,
    59,
    'floor',
    ({ stand, box, S, O, I, pin, line, D, each, rod, L, rect }) => {
      stand(36, 23, 62, 34);
      box(21, 14, 28, 9, S);
      box(5, 3, 60, 5, O);
      box(16, 2, 6, 8, I);
      pin(19, 5);
      line(23, 17, 46, 18, D[0]);
      each(2, (i) => box(8 + i * 50, 4, 5, 19, O));
      rod(11, 15, 61, 15, 3, L, 3);
      each(12, (i) => rect(12 + i * 4, 16, 2, 2, I[3]));
    },
  ),

  prop('sf_drain', 'Drain shoe — lead throat in a stone kerb', 45, 23, 'floor', ({ box, S, L, D, I }) => {
    box(3, 5, 39, 16, S);
    box(12, 5, 21, 15, L);
    box(16, 7, 13, 9, D);
    box(9, 17, 28, 4, I);
  }),

  prop('sf_scale', 'Shed scale — a dull split scute', 29, 18, 'floor', ({ poly, E, path, line, D }) => {
    poly(E.leaf[2], 2, 12, 11, 3, 26, 7, 20, 15, 6, 16);
    path(E.leaf[3], 3, 12, 13, 8, 25, 7);
    line(11, 13, 19, 10, D[0]);
  }),

  prop('sf_chisel', 'Mason kit — chisels stuck in a timber', 39, 21, 'floor', ({ box, O, each, rod, I, pin }) => {
    box(3, 11, 33, 8, O);
    each(3, (i) => rod(9 + i * 8, 4 + i, 11 + i * 8, 14, 4, I));
    pin(28, 15);
  }),

  prop('sf_jack', 'Roof jack — a screw with a lead shoe', 47, 48, 'floor', ({ stand, O, post, I, each, line, L, box, rod }) => {
    stand(23, 26, 39, 20, O);
    post(23, 6, 5, 26, I);
    each(5, (i) => line(19, 8 + i * 4, 27, 6 + i * 4, L[4]));
    box(6, 3, 34, 6, L);
    rod(9, 20, 37, 20, 3, O);
  }),
];
