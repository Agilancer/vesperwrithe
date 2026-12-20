// Roster
// sf_timers · Timing board · 56x55 · six short sand glasses
// sf_glass · Trial glass · 26x38 · two bulbs in a brass case
// sf_cart · Weight cart · 71x53 · cast blocks against a toe board
// sf_grease · Grease barrel · 39x41 · black seep at the bung
// sf_sector · Broken wheel · 49x25 · an arc of brass teeth
// sf_elbow · Wood arm · 47x22 · elbow hinge and empty wrist socket
// sf_pulley · Sheave block · 28x36 · split shell in a strap
// sf_hoist · Chain jack · 61x83 · a tripod carries a block
// sf_bellows · Dust blower · 49x29 · leather folds in a pair of paddles
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop(
    'sf_timers',
    'Timing board — six short sand glasses',
    56,
    55,
    'floor',
    ({ walnut, each, floor, turn, G, line, B, box }) => {
      walnut(3, 4, 50, 48);
      each(6, (i) => {
        let x = 13 + (i % 3) * 15,
          y = 10 + 19 * floor(i / 3);
        turn(x, y, G, [0, 5, 7, 1, 14, 5]);
        each(i + 1, (j) => line(x - 3 + j * 0.5, y + 13 - j, x + 3 - j * 0.5, y + 13 - j, B[4]));
        box(x - 6, y + 13, 12, 3, B);
      });
    },
  ),

  prop('sf_glass', 'Trial glass — two bulbs in a brass case', 26, 38, 'floor', ({ turn, U, each, box, B, rod, O }) => {
    turn(13, 6, U, [0, 8, 12, 2, 24, 8]);
    each(2, (i) => {
      box(3, 4 + 26 * i, 21, 5, B);
      rod(4 + 18 * i, 7, 4 + 18 * i, 30, 2, B);
    });
    turn(13, 23, O, [0, 1, 7, 6]);
  }),

  prop('sf_cart', 'Weight cart — cast blocks against a toe board', 71, 53, 'floor', ({ rod, O, each, box, I, wheel }) => {
    rod(40, 32, 67, 11, 5, O);
    each(2, (i) => box(7, 8 + i * 11, 38, 12, I));
    box(3, 29, 50, 9, O);
    each(2, (i) => wheel(15 + i * 26, 41, 9, O));
  }),

  prop('sf_grease', 'Grease barrel — black seep at the bung', 39, 41, 'floor', ({ turn, O, each, box, I, oil, pin }) => {
    turn(19, 4, O, [0, 14, 17, 17, 34, 14]);
    each(2, (i) => box(3, 7 + i * 23, 32, 5, I));
    oil(21, 18, 15);
    pin(21, 17);
  }),

  prop('sf_sector', 'Broken wheel — an arc of brass teeth', 49, 25, 'floor', ({ rim, B, each, rod, cos, sin }) => {
    rim(24, 25, 21, B, 5, 3.73, 5.71);
    each(7, (i) => {
      let a = 3.8 + i * 0.3;
      rod(24 + 19 * cos(a), 25 + 19 * sin(a), 24 + 23 * cos(a), 25 + 23 * sin(a), 4, B);
    });
    rod(11, 11, 25, 23, 4, B);
  }),

  prop('sf_elbow', 'Wood arm — elbow hinge and empty wrist socket', 47, 22, 'floor', ({ rod, O, ball, I, pin, rim, B }) => {
    rod(8, 15, 24, 7, 8, O);
    rod(24, 7, 40, 14, 7, O);
    ball(24, 7, 5, I);
    pin(24, 7);
    rim(39, 14, 5, B);
  }),

  prop('sf_pulley', 'Sheave block — split shell in a strap', 28, 36, 'floor', ({ box, O, wheel, B, I, rim, pin }) => {
    box(4, 7, 20, 25, O);
    wheel(14, 19, 10, B);
    box(11, 4, 6, 26, I);
    rim(14, 7, 5, I);
    pin(14, 19);
  }),

  prop('sf_hoist', 'Chain jack — a tripod carries a block', 61, 83, 'floor', ({ tripod, O, wheel, B, chain, rim, I }) => {
    tripod(30, 11, 69, 25, O);
    wheel(30, 16, 9, B);
    chain(37, 16, 39);
    rim(37, 60, 6, I, 3, -1.57, 3.14);
  }),

  prop('sf_bellows', 'Dust blower — leather folds in a pair of paddles', 49, 29, 'floor', ({ poly, E, each, rod, O, B, pin }) => {
    poly(E.bark[2], 11, 20, 32, 6, 37, 21);
    each(4, (i) => rod(12, 20, 32 + i, 7 + i * 4, 3, E.bark, (i % 2) + 1));
    rod(10, 21, 39, 4, 4, O);
    rod(9, 22, 45, 22, 4, O);
    rod(1, 21, 12, 21, 4, B);
    pin(11, 20);
  }),
];
