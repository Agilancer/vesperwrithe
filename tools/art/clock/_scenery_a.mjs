// Roster
// sf_wheels · Repair crate · 54x41 · spare wheels between slats
// sf_blanks · Cast blanks · 35x22 · stacked beside a disc
// sf_can · Oiler · 37x26 · long spout and plunger
// sf_coil · Spare chain · 47x25 · links in a loop
// sf_stack · Test weights · 38x38 · nesting handles
// sf_gauge · Tooth gauge · 48x59 · gear between forked supports
// sf_lathe · Pivot lathe · 67x55 · head and tail stock over a bench
// sf_cutter · Pinion mill · 63x64 · cutter poised over a blank
// sf_spring · Spring press · 44x47 · coiled steel between stops
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop('sf_wheels', 'Repair crate — spare wheels between slats', 54, 41, 'floor', ({ each, gear, B, box, O, I }) => {
    each(3, (i) => gear(13 + 14 * i, 16 + i * 2, 10 + i, B));
    box(3, 24, 48, 14, O);
    each(2, (i) => box(6 + i * 36, 19, 6, 20, I));
  }),

  prop('sf_blanks', 'Cast blanks — stacked beside a disc', 35, 22, 'floor', ({ each, box, B, ball, rim, I }) => {
    each(4, (i) => box(2, 4 + i * 4, 22, 5, B, 2));
    ball(24, 12, 8, B);
    rim(24, 12, 8, I, 2);
  }),

  prop('sf_can', 'Oiler — long spout and plunger', 37, 26, 'floor', ({ rim, I, rod, B, turn, U, box }) => {
    rim(9, 15, 7, I);
    rod(21, 16, 34, 4, 3, B);
    turn(16, 5, U, [0, 3, 6, 4, 11, 10, 18, 11]);
    box(12, 4, 9, 3, B);
  }),

  prop('sf_coil', 'Spare chain — links in a loop', 47, 25, 'floor', ({ each, rim, cos, tau, sin, I, chain }) => {
    each(17, (i) => rim(22 + 16 * cos((i * tau) / 17), 13 + 7 * sin((i * tau) / 17), 4, I, 2));
    chain(37, 10, 12);
  }),

  prop('sf_stack', 'Test weights — nesting handles', 38, 38, 'floor', ({ each, box, I, pin, rim }) => {
    each(3, (i) => {
      let x = 3 + i * 4,
        y = 26 - i * 9;
      box(x, y, 32 - i * 8, 9, I);
      pin(18, y + 4);
    });
    rim(19, 7, 5, I);
  }),

  prop('sf_gauge', 'Tooth gauge — gear between forked supports', 48, 59, 'floor', ({ stand, rod, I, gear, B, pin }) => {
    stand(24, 34, 41, 23);
    rod(12, 36, 24, 17, 5, I);
    gear(24, 23, 19, B);
    pin(24, 23);
  }),

  prop(
    'sf_lathe',
    'Pivot lathe — head and tail stock over a bench',
    67,
    55,
    'floor',
    ({ stand, plate, turn, I, rod, box, B, wheel, ball, O }) => {
      stand(33, 19, 60, 34);
      plate(11, 3, 14, 17);
      turn(51, 6, I, [0, 3, 7, 4, 13, 8]);
      rod(19, 10, 52, 10, 3, I);
      box(28, 6, 8, 9, B);
      box(36, 8, 8, 5, B);
      wheel(15, 10, 7, I);
      rod(14, 10, 5, 4, 3, B);
      ball(5, 4, 2, O);
    },
  ),

  prop(
    'sf_cutter',
    'Pinion mill — cutter poised over a blank',
    63,
    64,
    'floor',
    ({ stand, I, bracket, O, gear, U, box, B, rod }) => {
      stand(32, 28, 55, 34, I);
      bracket(12, 8, 22, O);
      gear(33, 16, 10, U);
      box(22, 24, 28, 4, B);
      rod(34, 9, 54, 5, 3, I);
    },
  ),

  prop('sf_spring', 'Spring press — coiled steel between stops', 44, 47, 'floor', ({ stand, plate, I, each, rim, U, rod, B }) => {
    stand(22, 32, 38, 13);
    plate(5, 4, 34, 31, I);
    each(3, (i) => rim(22, 19, 6 + i * 4, U, 2));
    rod(22, 19, 39, 11, 3, B);
  }),
];
