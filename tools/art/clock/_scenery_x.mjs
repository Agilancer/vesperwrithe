// Roster
// sw_lever · Lockout arm · 39x37 · walnut ball end
// sw_pawl · Ratchet · 46x46 · pawl rests on the teeth
// sw_sun · Sun check · 52x36 · gnomon over radial marks
// sw_calendar · Tick ledger · 47x42 · scored marks under a clamp
// sc_sheave · Upper pulley · 30x49 · forged cheek and pin
// sc_fall · Short weight · 37x84 · stone behind iron bands
// sc_gear · Suspended gear · 43x59 · held in a lifting sling
// sc_lamp · Oil lantern · 23x52 · chain over a cage
// sc_chime · Bell beam · 47x51 · small hour chime
// sc_drive · Drive belt · 53x77 · a pair of pulleys
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sw_lever', 'Lockout arm — walnut ball end', 39, 37, 'wall', ({ plate, I, rod, B, ball, O, pin }) => {
    plate(4, 12, 21, 22, I);
    rod(14, 23, 31, 7, 5, B);
    ball(31, 7, 5, O);
    pin(14, 23);
  }),

  prop('sw_pawl', 'Ratchet — pawl rests on the teeth', 46, 46, 'wall', ({ plate, gear, rod, I, pin }) => {
    plate(3, 3, 40, 40);
    gear(22, 24, 15);
    rod(24, 9, 38, 15, 4, I);
    pin(37, 15);
  }),

  prop('sw_sun', 'Sun check — gnomon over radial marks', 52, 36, 'wall', ({ walnut, each, line, cos, sin, B, poly, I, pin }) => {
    walnut(3, 4, 46, 30);
    each(9, (i) => line(26, 10, 26 + 18 * cos(i * 0.39), 10 + 18 * sin(i * 0.39), B[3]));
    poly(I[2], 26, 10, 12, 22, 26, 16);
    pin(26, 9);
  }),

  prop('sw_calendar', 'Tick ledger — scored marks under a clamp', 47, 42, 'wall', ({ box, E, O, each, line, floor, S, pin }) => {
    box(5, 6, 37, 34, E.marble, 2);
    box(3, 4, 41, 7, O);
    each(16, (i) => line(10 + 7 * (i % 4), 13 + 6 * floor(i / 4), 13 + 7 * (i % 4), 17 + 6 * floor(i / 4), S[2]));
    pin(23, 7);
  }),

  prop('sc_sheave', 'Upper pulley — forged cheek and pin', 30, 49, 'ceil', ({ chain, wheel, B, box, I, pin }) => {
    chain(15, 0, 19);
    wheel(15, 31, 12, B);
    box(11, 15, 8, 29, I);
    pin(15, 31);
  }),

  prop('sc_fall', 'Short weight — stone behind iron bands', 37, 84, 'ceil', ({ chain, weight }) => {
    chain(18, 0, 37);
    weight(18, 35, 30, 46);
  }),

  prop('sc_gear', 'Suspended gear — held in a lifting sling', 43, 59, 'ceil', ({ chain, gear, each, rod, I }) => {
    chain(21, 0, 14);
    gear(21, 37, 18);
    each(2, (i) => rod(21, 12, 5 + i * 32, 42, 3, I));
  }),

  prop('sc_lamp', 'Oil lantern — chain over a cage', 23, 52, 'ceil', ({ chain, lantern, B }) => {
    chain(11, 0, 21);
    lantern(11, 24, true, B);
  }),

  prop('sc_chime', 'Bell beam — small hour chime', 47, 51, 'ceil', ({ box, O, bell, pin }) => {
    box(2, 0, 43, 11, O);
    bell(23, 10, 19);
    pin(9, 6);
  }),

  prop('sc_drive', 'Drive belt — a pair of pulleys', 53, 77, 'ceil', ({ box, I, each, wheel, B, rod, O, pin }) => {
    box(3, 0, 47, 8, I);
    each(2, (i) => wheel(26, 14 + 46 * i, 12, B));
    each(2, (i) => rod(13 + i * 26, 12, 13 + i * 26, 61, 4, O));
    box(22, 4, 8, 59, I);
    pin(26, 60);
  }),
];
