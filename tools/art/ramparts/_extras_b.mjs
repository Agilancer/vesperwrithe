// Roster
// ex_roll · Lead apron · 66x25 · two standing rolls
// ex_end · Beam shoe · 33x27 · a wedged oak end
// ex_offset · Batter return · 38x48 · three stepped offsets
// ex_outlet · Scupper · 61x24 · lead trough with a retaining band
// ex_prop · Hoarding post · 42x126 · a fork and an iron shoe
// ex_putlog · Curtain pier · 42x128 · three putlog holes
// ex_buttress · Offset buttress · 53x122 · lead weatherings
// ex_scaffold · Scaffold upright · 23x119 · scarf joint in rope
// ex_mast · Storm post · 95x126 · long split war flag above an iron banded mast
// ex_cresset · Sentry cresset · 49x53 · glowing coals in an iron fork
// ex_lamp · Hooded lamp · 41x53 · a wick behind storm glass
import { extra } from './_extras_kit.mjs';

export const ITEMS = [
  extra('ex_roll', 'Lead apron — two standing rolls', 66, 25, 'wall', ({ lead }) => {
    lead(2, 3, 39, 18);
    lead(41, 3, 23, 18);
  }),

  extra('ex_end', 'Beam shoe — a wedged oak end', 33, 27, 'wall', ({ box, I, O, lash, pin }) => {
    box(2, 2, 29, 23, I);
    box(6, 5, 21, 17, O);
    lash(16, 13);
    pin(4, 6);
  }),

  extra('ex_offset', 'Batter return — three stepped offsets', 38, 48, 'floor', ({ each, box, S, L }) => {
    each(3, (i) => box(3, 2 + i * 15, 18 + i * 8, 15, S));
    box(3, 11, 20, 6, L);
  }),

  extra('ex_outlet', 'Scupper — lead trough with a retaining band', 61, 24, 'wall', ({ box, L, D, I, pin }) => {
    box(3, 4, 53, 15, L);
    box(5, 7, 54, 7, D);
    box(22, 3, 6, 18, I);
    pin(24, 15);
  }),

  extra('ex_prop', 'Hoarding post — a fork and an iron shoe', 42, 126, 'floor', ({ box, O, each, rod, I, pin }) => {
    box(15, 3, 12, 120, O);
    each(2, (i) => rod(20, 49, 4 + i * 33, 7, 7, O));
    box(3, 3, 36, 10, O);
    box(13, 101, 16, 23, I);
    pin(21, 110);
  }),

  extra('ex_putlog', 'Curtain pier — three putlog holes', 42, 128, 'floor', ({ rubble, box, S }) => {
    rubble(6, 7, 30, 116);
    box(2, 2, 38, 10, S);
    box(2, 117, 38, 9, S);
  }),

  extra('ex_buttress', 'Offset buttress — lead weatherings', 53, 122, 'floor', ({ each, rubble, lead }) => {
    each(3, (i) => {
      rubble(3, 8 + i * 37, 26 + 10 * i, 40, false);
      lead(2, 4 + i * 37, 28 + i * 10, 11);
    });
  }),

  extra('ex_scaffold', 'Scaffold upright — scarf joint in rope', 23, 119, 'floor', ({ post, O, box, K, lash }) => {
    post(11, 3, 5, 113, O);
    box(4, 41, 7, 32, K);
    lash(11, 46);
    lash(11, 68);
  }),

  extra(
    'ex_mast',
    'Storm post — long split war flag above an iron banded mast',
    95,
    126,
    'floor',
    ({ turn, O, each, box, I, ball, B, S, colours, pin }) => {
      turn(15, 6, O, [0, 4, 113, 8]);
      each(4, (i) => box(8, 9 + i * 31, 15, 7, I));
      ball(15, 7, 5, B);
      box(2, 114, 27, 10, S);
      colours(22, 12, 70, 32, 19);
      box(18, 11, 4, 34, I);
      pin(20, 16);
      pin(20, 41);
    },
  ),

  extra(
    'ex_cresset',
    'Sentry cresset — glowing coals in an iron fork',
    49,
    53,
    'wall',
    ({ bracket, turn, I, each, ball, K, fire, box }) => {
      bracket(8, 20, 26);
      turn(30, 17, I, [0, 15, 3, 15, 15, 7]);
      each(6, (i) => ball(19 + i * 4, 17, 3, K));
      fire(28, 13);
      box(12, 18, 35, 5, I);
    },
  ),

  extra('ex_lamp', 'Hooded lamp — a wick behind storm glass', 41, 53, 'wall', ({ bracket, lantern, B, box, I }) => {
    bracket(8, 22, 22);
    lantern(29, 6, true, B);
    box(16, 9, 23, 6, I);
  }),
];
