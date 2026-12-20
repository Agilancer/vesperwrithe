// Roster
// sf_bench · Bench · 67x37 · velvet seat over a pierced apron
// sf_needle · Broken pinnacle · 37x51 · crockets along the stump
// sf_talon · Guardian foot · 45x37 · three carved talons on a broken slab
// sf_stone · Stone chest · 56x37 · sealed porphyry with a jet lid
// sf_twins · Paired tapers · 49x61 · wax caught before it falls
// sf_stopper · Stoppered decanter · 24x35 · cut violet shoulders
// sf_register · Court register · 39x28 · closed with iron straps
// sf_tongs · Fire irons · 34x43 · scissor tongs leaning against a stand
// sf_knot · Iron knot · 44x33 · discarded thorn trim tangled on the floor
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop('sf_bench', 'Bench — velvet seat over a pierced apron', 67, 37, 'floor', ({ each, post, J, box, L, rim, I }) => {
    each(2, (i) => post(11 + 44 * i, 13, 5, 20, J));
    box(5, 7, 57, 9, L, 3);
    each(4, (i) => rim(14 + 13 * i, 17, 6, I));
    box(5, 22, 57, 4, J);
  }),

  prop('sf_needle', 'Broken pinnacle — crockets along the stump', 37, 51, 'floor', ({ shard, rod, J, slab }) => {
    shard(17, 7, 12, 40);
    rod(10, 28, 24, 12, 6, J);
    slab(3, 42, 31, 7);
  }),

  prop(
    'sf_talon',
    'Guardian foot — three carved talons on a broken slab',
    45,
    37,
    'floor',
    ({ slab, turn, J, each, ball, rod, I }) => {
      slab(4, 26, 37, 9, 2);
      turn(18, 3, J, [0, 8, 12, 8, 22, 15]);
      each(3, (i) => {
        ball(11 + i * 11, 20, 6, J);
        rod(10 + i * 11, 20, 16 + i * 11, 27, 4, I);
      });
    },
  ),

  prop('sf_stone', 'Stone chest — sealed porphyry with a jet lid', 56, 37, 'floor', ({ slab, box, Q, rim, turn, J }) => {
    slab(4, 28, 48, 7);
    slab(8, 12, 40, 17, 2);
    box(12, 15, 32, 11, Q, 1);
    rim(28, 20, 5, Q);
    turn(28, 4, J, [0, 15, 6, 22, 9, 22]);
  }),

  prop('sf_twins', 'Paired tapers — wax caught before it falls', 49, 61, 'floor', ({ tripod, I, each, rod, cup }) => {
    tripod(24, 34, 24, 15, I);
    each(2, (i) => {
      rod(24, 38, 10 + 28 * i, 30, 4, I);
      cup(10 + 28 * i, 24, 10 - i * 3);
    });
  }),

  prop('sf_stopper', 'Stoppered decanter — cut violet shoulders', 24, 35, 'floor', ({ turn, L, ball, J, line, I }) => {
    turn(12, 5, L, [0, 4, 11, 3, 14, 8, 23, 8, 27, 6]);
    ball(12, 5, 4, J);
    line(17, 20, 17, 26, I[4]);
  }),

  prop('sf_register', 'Court register — closed with iron straps', 39, 28, 'floor', ({ each, box, E, line, Q, I }) => {
    each(3, (i) => {
      box(4 + i, 3 + 7 * i, 30, 8, E.bark);
      line(9 + i, 7 + 7 * i, 30 + i, 7 + 7 * i, Q[3]);
    });
    box(14, 3, 5, 22, I);
  }),

  prop(
    'sf_tongs',
    'Fire irons — scissor tongs leaning against a stand',
    34,
    43,
    'floor',
    ({ post, J, box, each, rim, I, rod, pin }) => {
      post(17, 8, 3, 29, J);
      box(4, 35, 26, 6, J);
      each(2, (i) => {
        rim(9 + 15 * i, 8, 5, I, 2);
        rod(10 + 14 * i, 12, 24 - 14 * i, 34, 3, I);
      });
      pin(17, 23);
    },
  ),

  prop('sf_knot', 'Iron knot — discarded thorn trim tangled on the floor', 44, 33, 'floor', ({ rim, I, J, thorn, ball, L }) => {
    rim(16, 18, 11, I, 3);
    rim(28, 21, 9, J);
    thorn(5, 26, 34, 9);
    ball(21, 17, 5, L);
  }),
];
