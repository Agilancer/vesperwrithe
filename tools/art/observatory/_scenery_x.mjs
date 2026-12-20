// Roster
// sw_fern · Vent light · 44x70 · frost ferns cross the mullion
// sw_mantle · Survey mantle · 32x56 · stiff folds on a peg
// sw_sight · Collimator · 50x23 · resting on two hook plates
// sw_log · Hatch tally · 41x32 · cords count the ascents
// sc_fringe · Frozen tie · 57x29 · pendants shorter than a hand
// sc_hood · Snow lantern · 25x62 · on a short chain
// sc_ecliptic · Ecliptic · 49x72 · an open band on a hook
// sc_block · Lift sheave · 26x72 · a frozen return line
// sc_mars · Opposition · 35x60 · sphere with polar spindle
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sw_fern', 'Vent light — frost ferns cross the mullion', 44, 70, 'wall', ({ box, S, G, I, fern, pin }) => {
    box(2, 2, 40, 66, S);
    box(6, 7, 32, 56, G, 1);
    box(20, 7, 4, 56, I);
    fern(9, 63, 38);
    fern(33, 62, 24, -1);
    pin(21, 4);
  }),

  prop('sw_mantle', 'Survey mantle — stiff folds on a peg', 32, 56, 'wall', ({ box, O, each, rod, G, pin, snow }) => {
    box(8, 3, 16, 6, O);
    each(5, (i) => rod(14 + i, 8, 5 + i * 5, 49 + (i % 3) * 4, 6, G, 1));
    pin(16, 6);
    snow(10, 14, 14);
  }),

  prop('sw_sight', 'Collimator — resting on two hook plates', 50, 23, 'wall', ({ each, box, I, pin, telescope }) => {
    each(2, (i) => {
      box(9 + 26 * i, 3, 6, 18, I);
      pin(11 + 26 * i, 5);
    });
    telescope(25, 13, 39, 0, 8);
  }),

  prop('sw_log', 'Hatch tally — cords count the ascents', 41, 32, 'wall', ({ box, O, each, chain, B, pin }) => {
    box(3, 3, 35, 7, O);
    each(5, (i) => chain(7 + i * 6, 9, 8 + 3 * i, B));
    pin(22, 6);
  }),

  prop('sc_fringe', 'Frozen tie — pendants shorter than a hand', 57, 29, 'ceil', ({ box, O, fringe, I, pin }) => {
    box(1, 1, 55, 10, O);
    fringe(4, 11, 48, 16);
    box(12, 1, 7, 11, I);
    pin(15, 6);
  }),

  prop('sc_hood', 'Snow lantern — on a short chain', 25, 62, 'ceil', ({ chain, lantern, B, fringe }) => {
    chain(12, 0, 24);
    lantern(12, 26, false, B);
    fringe(6, 49, 12, 10);
  }),

  prop('sc_ecliptic', 'Ecliptic — an open band on a hook', 49, 72, 'ceil', ({ chain, scale, rod, I, pin }) => {
    chain(24, 0, 23);
    scale(24, 47, 21);
    rod(6, 57, 42, 37, 3, I);
    pin(24, 26);
  }),

  prop('sc_block', 'Lift sheave — a frozen return line', 26, 72, 'ceil', ({ chain, wheel, B, post, I, rod, O, fringe }) => {
    chain(13, 0, 16);
    wheel(13, 26, 10, B);
    post(13, 15, 4, 21, I);
    rod(4, 25, 4, 68, 4, O);
    fringe(7, 33, 14);
  }),

  prop('sc_mars', 'Opposition — sphere with polar spindle', 35, 60, 'ceil', ({ chain, ball, G, rod, B, rim }) => {
    chain(17, 0, 20);
    ball(17, 36, 14, G, 1);
    rod(13, 19, 22, 54, 3, B);
    rim(17, 36, 16, B, 2);
  }),
];
