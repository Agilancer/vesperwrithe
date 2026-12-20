// Roster
// sw_lost · Lost shield · 31x39 · three talon cuts
// sw_link · Staple · 21x32 · broken hauling chain
// sw_gauge · Pitch measure · 37x48 · lead plumb and angle board
// sw_bell · Postern chime · 33x34 · a bronze cup in a frame
// sc_lamp · Watch light · 25x61 · hanging brass lantern
// sc_hoist · Hoist block · 27x64 · hook returned to the pulley
// sc_rope · Tie rope · 27x78 · a running knot at the end
// sc_halyard · Signal block · 43x79 · two chains carry a forked watch signal
// sc_alarm · Bell rope · 18x81 · woven grip at the end
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sw_lost', 'Lost shield — three talon cuts', 31, 39, 'wall', ({ box, K, pin, shield, claw }) => {
    box(12, 2, 7, 16, K);
    pin(15, 6);
    shield(15, 10);
    claw(10, 15, 11);
  }),

  prop('sw_link', 'Staple — broken hauling chain', 21, 32, 'wall', ({ box, I, pin, chain }) => {
    box(3, 3, 15, 12, I);
    pin(6, 9);
    pin(14, 9);
    chain(10, 9, 21);
  }),

  prop('sw_gauge', 'Pitch measure — lead plumb and angle board', 37, 48, 'wall', ({ box, O, line, L, turn, pin }) => {
    box(3, 4, 31, 18, O);
    line(18, 8, 18, 37, L[4]);
    turn(18, 34, L, [0, 4, 6, 4, 11, 1]);
    pin(18, 8);
  }),

  prop('sw_bell', 'Postern chime — a bronze cup in a frame', 33, 34, 'wall', ({ bracket, O, bell }) => {
    bracket(6, 6, 18, O);
    bell(21, 9, 9);
  }),

  prop('sc_lamp', 'Watch light — hanging brass lantern', 25, 61, 'ceil', ({ chain, lantern, B }) => {
    chain(12, 0, 27);
    lantern(12, 32, true, B);
  }),

  prop('sc_hoist', 'Hoist block — hook returned to the pulley', 27, 64, 'ceil', ({ chain, wheel, O, post, I, rim }) => {
    chain(13, 0, 17);
    wheel(13, 27, 10, O);
    post(13, 16, 4, 29, I);
    rim(13, 50, 9, I, 4, -1.57, 3.14);
  }),

  prop('sc_rope', 'Tie rope — a running knot at the end', 27, 78, 'ceil', ({ box, O, rod, lash, rim }) => {
    box(1, 0, 25, 11, O);
    rod(13, 9, 13, 68, 4, O, 3);
    lash(13, 61);
    rim(13, 69, 6, O);
  }),

  prop(
    'sc_halyard',
    'Signal block — two chains carry a forked watch signal',
    43,
    79,
    'ceil',
    ({ each, chain, box, O, round, abs, rect, Z, line, floor, pin }) => {
      each(2, (i) => chain(7 + 28 * i, 0, 15));
      box(2, 12, 39, 6, O);
      each(29, (i) => {
        let h = 55 - round(18 * (1 - abs(14 - i) / 14));
        rect(7 + i, 18, 1, h, (u, j) => Z.helm[i < 2 || i > 26 || i % 9 < 2 ? 1 : i % 9 === 2 ? 3 : 2]);
        line(7 + i, 25 + floor(abs(i - 14) * 0.7), 7 + i, 30 + floor(abs(i - 14) * 0.7), Z.gambeson[i % 9 < 2 ? 1 : 2]);
      });
      each(2, (i) => pin(7 + i * 28, 15));
    },
  ),

  prop('sc_alarm', 'Bell rope — woven grip at the end', 18, 81, 'ceil', ({ rod, O, turn, K, lash }) => {
    rod(9, 0, 9, 74, 4, O, 3);
    turn(9, 51, K, [0, 5, 3, 6, 20, 4, 26, 6]);
    lash(9, 54);
  }),
];
