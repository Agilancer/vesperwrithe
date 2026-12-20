// Roster
// sw_clock · Regulator · 42x69 · weight window beneath dial
// sw_face · Unfinished dial · 47x48 · open movement hole
// sw_keys · Winders · 51x33 · three square keys on pegs
// sw_lamp · Bench bracket · 39x56 · shielded flame
// sw_stock · Cut wheels · 63x38 · brass samples on a board
// sw_pinions · Pinion card · 53x68 · bored brass wheels graded by diameter
// sw_spare · Spare bob · 24x64 · a rod clipped to the case
// sw_plate · Maker plate · 39x22 · stamped bell emblem
// sw_pull · Carillon pull · 18x65 · brass grip on links
// sw_tube · Voice pipe · 41x41 · flared brass mouth
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sw_clock', 'Regulator — weight window beneath dial', 42, 69, 'wall', ({ walnut, rod, B, ball, I, dial }) => {
    walnut(5, 6, 32, 60);
    rod(19, 29, 19, 54, 4, B);
    ball(19, 54, 6, I);
    dial(21, 19, 16, false);
  }),

  prop(
    'sw_face',
    'Unfinished dial — open movement hole',
    47,
    48,
    'wall',
    ({ disc, M, rim, B, each, line, cos, tau, sin, I, pin }) => {
      disc(23, 24, 20, M[2]);
      rim(23, 24, 21, B);
      each(12, (i) =>
        line(
          23 + 16 * cos((i * tau) / 12),
          24 + 16 * sin((i * tau) / 12),
          23 + 19 * cos((i * tau) / 12),
          24 + 19 * sin((i * tau) / 12),
          I[0],
        ),
      );
      disc(23, 24, 5, 0);
      pin(23, 6);
    },
  ),

  prop('sw_keys', 'Winders — three square keys on pegs', 51, 33, 'wall', ({ box, O, each, rim, B, pin, rod }) => {
    box(3, 5, 45, 9, O);
    each(3, (i) => {
      let x = 11 + i * 14;
      rim(x, 12, 5, B);
      pin(x, 9);
      rod(x, 16, x, 28 - i * 3, 4, B);
    });
  }),

  prop('sw_lamp', 'Bench bracket — shielded flame', 39, 56, 'wall', ({ bracket, I, lantern, B, box }) => {
    bracket(8, 22, 20, I);
    lantern(27, 8, true, B);
    box(5, 32, 7, 21, I);
  }),

  prop('sw_stock', 'Cut wheels — brass samples on a board', 63, 38, 'wall', ({ walnut, gear, U, pin }) => {
    walnut(3, 3, 57, 32);
    gear(19, 19, 13);
    gear(42, 19, 10, U, 0.5);
    pin(56, 8);
  }),

  prop(
    'sw_pinions',
    'Pinion card — bored brass wheels graded by diameter',
    53,
    68,
    'wall',
    ({ plate, each, floor, ball, B, box, cos, tau, sin, rim, disc, D }) => {
      plate(3, 3, 47, 62);
      each(6, (i) => {
        let x = 16 + (i % 2) * 21,
          y = 14 + 20 * floor(i / 2),
          r = 5 + floor(i / 2);
        ball(x, y, r, B);
        each(8, (j) => box(x - 1 + (r + 1) * cos((j * tau) / 8), y - 1 + (r + 1) * sin((j * tau) / 8), 3, 3, B));
        rim(x, y, r - 1, B, 2);
        disc(x, y, 2, D[0]);
      });
    },
  ),

  prop('sw_spare', 'Spare bob — a rod clipped to the case', 24, 64, 'wall', ({ box, O, post, I, ball, B, pin }) => {
    box(4, 3, 16, 10, O);
    post(12, 7, 3, 42, I);
    ball(12, 50, 10, B);
    pin(12, 8);
  }),

  prop('sw_plate', 'Maker plate — stamped bell emblem', 39, 22, 'wall', ({ plate, B, bell, I }) => {
    plate(2, 2, 35, 18, B);
    bell(19, 4, 7, I);
  }),

  prop('sw_pull', 'Carillon pull — brass grip on links', 18, 65, 'wall', ({ plate, I, chain, turn, B }) => {
    plate(3, 3, 12, 11, I);
    chain(9, 9, 40);
    turn(9, 48, B, [0, 4, 9, 6, 14, 4]);
  }),

  prop('sw_tube', 'Voice pipe — flared brass mouth', 41, 41, 'wall', ({ box, O, rod, B, turn, pin }) => {
    box(3, 3, 14, 33, O);
    rod(10, 31, 25, 31, 7, B);
    rod(25, 31, 25, 11, 7, B);
    turn(25, 5, B, [0, 12, 4, 11, 14, 4]);
    pin(10, 8);
  }),
];
