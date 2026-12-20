// Roster
// sf_case · Vacant case · 39x80 · empty brass screw seats
// sf_longcase · Regulator · 40x92 · open pendulum window
// sf_table · Bracket clock · 48x59 · on a splayed table
// sf_chest · Handbell case · 52x36 · open top and padded dividers
// sf_chimes · Sound test · 60x73 · five suspended tubes
// sf_mallets · Strikers · 57x52 · felt heads in a walnut rack
// sf_steps · Steps · 39x91 · a folding clock ladder
// sf_tools · Tool drawers · 56x35 · open rack of files above
// sf_tallow · Grease jar · 28x22 · tallow on a spoon
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop('sf_case', 'Vacant case — empty brass screw seats', 39, 80, 'floor', ({ walnut, box, D, each, pin, B, O, lock }) => {
    walnut(4, 5, 31, 73);
    box(8, 9, 23, 51, D);
    each(3, (i) => pin(12 + i * 6, 15, B));
    box(2, 4, 35, 5, O);
    lock(19, 61);
  }),

  prop('sf_longcase', 'Regulator — open pendulum window', 40, 92, 'floor', ({ walnut, box, U, rod, B, ball, dial, O }) => {
    walnut(5, 11, 30, 78);
    box(10, 31, 20, 44, U);
    rod(20, 26, 20, 64, 3, B);
    ball(20, 63, 7, B);
    dial(20, 21, 16, false);
    box(2, 83, 36, 6, O);
  }),

  prop('sf_table', 'Bracket clock — on a splayed table', 48, 59, 'floor', ({ stand, walnut, dial, box, B }) => {
    stand(24, 23, 40, 34);
    walnut(12, 4, 24, 18);
    dial(24, 13, 8, false);
    box(11, 19, 26, 4, B);
  }),

  prop('sf_chest', 'Handbell case — open top and padded dividers', 52, 36, 'floor', ({ each, bell, box, O, I }) => {
    each(3, (i) => bell(11 + 15 * i, 4 + i, 7));
    box(3, 18, 46, 14, O);
    each(4, (i) => box(4 + i * 14, 15, 4, 19, I));
  }),

  prop('sf_chimes', 'Sound test — five suspended tubes', 60, 73, 'floor', ({ cage, O, each, chain, post, B }) => {
    cage(4, 4, 52, 67, O);
    each(5, (i) => {
      let x = 14 + i * 8;
      chain(x, 12, 10);
      post(x, 20, 3, 42 - i * 4, B);
    });
  }),

  prop('sf_mallets', 'Strikers — felt heads in a walnut rack', 57, 52, 'floor', ({ stand, each, rod, O, turn, I, box, S, B }) => {
    stand(28, 24, 49, 26);
    each(4, (i) => {
      let x = 10 + i * 12;
      rod(x, 10, x, 43, 3, O);
      turn(x, 5, I, [0, 5, 10, 5]);
      box(x - 4, 6, 8, 5, S);
    });
    box(4, 20, 49, 5, B);
  }),

  prop('sf_steps', 'Steps — a folding clock ladder', 39, 91, 'floor', ({ rod, O, each, box, pin }) => {
    rod(4, 87, 20, 4, 5, O);
    rod(34, 87, 20, 4, 5, O);
    each(6, (i) => {
      let n = 6 + i * 2;
      box(20 - n, 22 + i * 11, n * 2, 4, O);
    });
    pin(20, 8);
  }),

  prop('sf_tools', 'Tool drawers — open rack of files above', 56, 35, 'floor', ({ each, rod, dice, I, box, O, pin, B }) => {
    each(7, (i) => rod(9 + 6 * i, dice(2, 9), 9 + 6 * i, 21, 3, I));
    each(2, (i) => {
      box(3, 16 + 8 * i, 49, 9, O);
      pin(27, 20 + 8 * i, B);
    });
  }),

  prop('sf_tallow', 'Grease jar — tallow on a spoon', 28, 22, 'floor', ({ turn, E, rod, I, line }) => {
    turn(13, 6, E.earth, [0, 10, 4, 8, 9, 11, 14, 8]);
    rod(13, 11, 24, 3, 3, I);
    line(4, 7, 18, 7, E.marble[3]);
  }),
];
