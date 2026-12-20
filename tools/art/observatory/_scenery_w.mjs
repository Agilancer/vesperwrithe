// Roster
// sw_plan · Planisphere · 55x60 · a rotating sky above the latitude bar
// sw_east · East dial · 44x49 · two hands over enamel
// sw_bracket · Frost lantern · 38x56 · seized on its elbow
// sw_alcohol · Spirit tube · 14x51 · the column has fallen
// sw_sum · Reckoning · 34x42 · a pin through worn sums
// sw_wind · Wind rose · 48x34 · pointer on a graduated half circle
// sw_quarter · Hanging quadrant · 53x54 · brass limb with plumb thread
// sw_boxes · Opticians shelf · 63x31 · round tins in a bracketed tray
// sw_pull · Time cord · 19x62 · seized brass pull
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sw_plan', 'Planisphere — a rotating sky above the latitude bar', 55, 60, 'wall', ({ box, O, globe, pin }) => {
    box(24, 2, 7, 56, O);
    globe(27, 29, 15);
    pin(27, 5);
  }),

  prop('sw_east', 'East dial — two hands over enamel', 44, 49, 'wall', ({ box, B, clock, pin }) => {
    box(5, 3, 34, 43, B);
    clock(22, 24, 19);
    pin(22, 5);
  }),

  prop('sw_bracket', 'Frost lantern — seized on its elbow', 38, 56, 'wall', ({ bracket, lantern, fringe }) => {
    bracket(6, 6, 20);
    lantern(26, 14);
    fringe(20, 37, 12, 15);
  }),

  prop('sw_alcohol', 'Spirit tube — the column has fallen', 14, 51, 'wall', ({ box, B, line, F, ball, G, pin, each, rect }) => {
    box(2, 2, 10, 47, B);
    line(6, 8, 6, 43, F[3]);
    ball(6, 42, 3, G);
    pin(6, 5);
    each(6, (i) => rect(8, 10 + 4 * i, 3, 1, B[1]));
  }),

  prop('sw_sum', 'Reckoning — a pin through worn sums', 34, 42, 'wall', ({ box, E, pin, each, line, dice, S, fern }) => {
    box(3, 5, 28, 34, E.marble, 1);
    pin(17, 6);
    each(6, (i) => line(7, 10 + i * 4, dice(15, 26), 10 + i * 4, S[2]));
    fern(6, 36, 11);
  }),

  prop('sw_wind', 'Wind rose — pointer on a graduated half circle', 48, 34, 'wall', ({ scale, box, O, rod, B, pin }) => {
    scale(24, 25, 21, 3.14, 6.28, 23);
    box(4, 23, 40, 6, O);
    rod(24, 25, 37, 10, 3, B);
    pin(24, 25);
  }),

  prop(
    'sw_quarter',
    'Hanging quadrant — brass limb with plumb thread',
    53,
    54,
    'wall',
    ({ scale, rod, O, B, line, I, ball, pin }) => {
      scale(6, 8, 42, 0, 1.57, 32);
      rod(6, 8, 48, 8, 5, O);
      rod(6, 8, 6, 49, 5, O);
      rod(6, 8, 34, 35, 4, B);
      line(10, 8, 10, 35, I[4]);
      ball(10, 36, 3, B);
      pin(6, 7);
    },
  ),

  prop('sw_boxes', 'Opticians shelf — round tins in a bracketed tray', 63, 31, 'wall', ({ each, box, O, rim, B, I, snow }) => {
    each(4, (i) => {
      box(5 + i * 14, 6, 13, 13, O);
      rim(11 + i * 14, 12, 5, B);
    });
    box(2, 19, 59, 5, O);
    each(2, (i) => box(7 + 44 * i, 23, 6, 6, I));
    snow(8, 8, 23);
  }),

  prop('sw_pull', 'Time cord — seized brass pull', 19, 62, 'wall', ({ box, O, pin, chain, B, rim, fringe }) => {
    box(4, 2, 11, 12, O);
    pin(9, 7);
    chain(9, 12, 35, B);
    rim(9, 52, 7, B);
    fringe(4, 13, 8);
  }),
];
