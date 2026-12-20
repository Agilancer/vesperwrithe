// Roster
// sf_goblets · Cup stand · 45x59 · black drinking vessels set for two
// sf_briar · Dried briar · 38x74 · spines above a violet vase
// sf_sand · Night glass · 29x46 · suspended in an iron cage
// sf_foot · Throne rest · 49x25 · inset jet and two claw feet
// sf_desk · Secretary · 68x49 · writing slope and locked drawers
// sf_incense · Censer stand · 31x55 · a pierced cover on a twist
// sf_tocsin · Little bell · 58x57 · a warning casting in a three sided frame
// sf_socket · Standard shoe · 33x28 · snapped pole at the socket
// sf_emblem · Loose device · 38x31 · one horn boss on its edge
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop('sf_goblets', 'Cup stand — black drinking vessels set for two', 45, 59, 'floor', ({ post, J, slab, box, each, turn }) => {
    post(22, 23, 5, 31, J);
    slab(5, 50, 35, 7);
    box(3, 20, 39, 6, J);
    each(2, (i) => turn(13 + 18 * i, 11, J, [0, 4, 4, 3, 6, 1, 8, 1, 10, 4], 3));
  }),

  prop('sf_briar', 'Dried briar — spines above a violet vase', 38, 74, 'floor', ({ thorn, J, turn, L, box, I }) => {
    thorn(18, 46, 27, 6);
    thorn(21, 33, 8, 15, J);
    turn(18, 37, L, [0, 6, 4, 4, 17, 11, 27, 9, 34, 6]);
    box(11, 67, 15, 5, I);
  }),

  prop('sf_sand', 'Night glass — suspended in an iron cage', 29, 46, 'floor', ({ turn, L, line, Q, poly, each, box, I, J }) => {
    turn(14, 7, L, [0, 8, 16, 2, 31, 8]);
    line(13, 22, 14, 35, Q[4]);
    poly(Q[3], 8, 37, 14, 30, 20, 37);
    each(2, (i) => {
      box(3 + i * 20, 6, 4, 34, I);
      box(2, 4 + i * 33, 25, 6, J);
    });
  }),

  prop('sf_foot', 'Throne rest — inset jet and two claw feet', 49, 25, 'floor', ({ slab, each, turn, J, boss }) => {
    slab(3, 4, 43, 10);
    each(2, (i) => {
      let x = 11 + 26 * i;
      turn(x, 10, J, [0, 7, 7, 4, 12, 8]);
      boss(x, 13, 6);
    });
  }),

  prop(
    'sf_desk',
    'Secretary — writing slope and locked drawers',
    68,
    49,
    'floor',
    ({ stand, J, box, D, each, pin, I, rod, E, L }) => {
      stand(34, 14, 60, 32, J);
      box(5, 18, 58, 10, D);
      each(2, (i) => pin(20 + i * 28, 23, I));
      rod(6, 15, 47, 5, 6, E.bark);
      box(47, 8, 14, 9, L);
    },
  ),

  prop(
    'sf_incense',
    'Censer stand — a pierced cover on a twist',
    31,
    55,
    'floor',
    ({ tripod, J, turn, I, each, disc, D, box, Q }) => {
      tripod(15, 27, 25, 10, J);
      turn(15, 4, I, [0, 2, 5, 3, 12, 11, 16, 11, 24, 5]);
      each(4, (i) => disc(9 + i * 4, 14, 1, D[0]));
      box(4, 19, 23, 4, Q);
    },
  ),

  prop('sf_tocsin', 'Little bell — a warning casting in a three sided frame', 58, 57, 'floor', ({ stand, I, toll, box, J }) => {
    stand(29, 8, 52, 46, I);
    toll(29, 11, 18);
    box(5, 49, 48, 6, J);
  }),

  prop('sf_socket', 'Standard shoe — snapped pole at the socket', 33, 28, 'floor', ({ turn, J, slab, pin }) => {
    turn(16, 2, J, [0, 3, 9, 3, 10, 9, 15, 8, 22, 14]);
    slab(3, 21, 27, 5);
    pin(16, 16);
  }),

  prop('sf_emblem', 'Loose device — one horn boss on its edge', 38, 31, 'floor', ({ boss, rod, J }) => {
    boss(18, 15, 13);
    rod(15, 27, 34, 23, 4, J);
  }),
];
