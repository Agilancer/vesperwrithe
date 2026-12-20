// Roster
// sc_arms · Hall standard · 53x91 · still folds and a forked hem
// sc_night · Wing lamp · 68x62 · ribs guard a violet lens
// sx_jet · Jet splinters · 41x13 · triangular glass at the wall foot
// sx_briar · Snag · 49x19 · a broken iron tendril
// sx_wick · Lost taper · 34x16 · a guttered candle on its side
// sx_chunks · Rubble · 57x20 · shattered riser blocks
// sx_fold · Velvet scrap · 50x17 · a loose hem over the step
// sx_tooth · Loose crocket · 27x19 · a chipped stone tip
// sx_chain · Black links · 51x13 · slack at the threshold
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sc_arms', 'Hall standard — still folds and a forked hem', 53, 91, 'ceil', ({ each, chain, standard }) => {
    each(2, (i) => chain(11 + i * 30, 0, 12));
    standard(26, 11, 16, 76);
  }),

  prop('sc_night', 'Wing lamp — ribs guard a violet lens', 68, 62, 'ceil', ({ chain, each, bat, lantern, I, V }) => {
    chain(34, 0, 29);
    each(2, (i) => bat(34, 36, i * 2 - 1, 31));
    lantern(34, 30, false, I, V);
  }),

  prop('sx_jet', 'Jet splinters — triangular glass at the wall foot', 41, 13, 'front', ({ each, poly, L, dice, line, I }) => {
    each(4, (i) => {
      let x = 2 + 9 * i;
      poly(L[2], x, 10, x + 6, dice(2, 8), x + 10, 11);
      line(x, 10, x + 8, 10, I[2]);
    });
  }),

  prop('sx_briar', 'Snag — a broken iron tendril', 49, 19, 'front', ({ thorn, J, rim, I }) => {
    thorn(4, 14, 41, 8, J);
    rim(33, 9, 6, I, 2);
  }),

  prop('sx_wick', 'Lost taper — a guttered candle on its side', 34, 16, 'front', ({ rod, E, J, box, I }) => {
    rod(5, 9, 22, 11, 5, E.wax, 0);
    rod(21, 4, 19, 14, 4, J);
    box(21, 8, 9, 6, I);
  }),

  prop('sx_chunks', 'Rubble — shattered riser blocks', 57, 20, 'front', ({ each, dice, box, Q, J }) => {
    each(5, (i) => {
      let x = i * 10 + 4,
        h = dice(6, 15);
      box(x, 18 - h, 11, h, i % 2 ? Q : J);
    });
  }),

  prop('sx_fold', 'Velvet scrap — a loose hem over the step', 50, 17, 'front', ({ each, rod, L }) => {
    each(6, (i) => rod(3 + i * 7, 12, 13 + i * 6, 6 + (i % 2) * 4, 6, L, (i % 2) + 1));
  }),

  prop('sx_tooth', 'Loose crocket — a chipped stone tip', 27, 19, 'front', ({ rod, J, box, I, pin }) => {
    rod(6, 15, 17, 5, 7, J);
    box(4, 11, 19, 6, I);
    pin(17, 13);
  }),

  prop('sx_chain', 'Black links — slack at the threshold', 51, 13, 'front', ({ each, rim, I }) => {
    each(7, (i) => rim(6 + 6 * i, 6 + (i % 2), 4, I, 2));
  }),
];
