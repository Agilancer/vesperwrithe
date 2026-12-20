// Roster
// rpp_offset · Tower offset · 16n x 28 · battered ledge with a roll
// rpp_alarm · Loft lip · 16n x 24 · wedged oak tenons over the passage
// rpp_drain · Rain spout · 16n x 21 · dark mouths in a rubble parapet
// rpp_walk · Curtain arcade · 16n x 26 · recessed arches and piers
// rpp_basket · Lifting basket · 16n x 24 · wicker in a stiff frame
// rpp_flap · Drop shutter · 16n x 12 · straps under close boards
// rpp_bridge · Gallery span · 16n x 19 · trussed underslung span
// rpp_stones · Stone hopper · 16n x 28 · rubble behind iron rails
// rpp_rope · Ringer platform · 16n x 16 · rope mat over oak
import { ledge } from './_plats_kit.mjs';

export const ITEMS = [
  ledge('rpp_offset', 'Tower offset — battered ledge with a roll', 28, 'held', ({ beam, S, ends, each, box, W }) => {
    beam(3, 8, S, 3);
    beam(10, 6, S);
    ends((x, d) => each(3, (j) => box((W === 16 ? 8 : x + 3 * d) - 6 + j, 15 + 4 * j, 13 - j * 2, 5, S)));
  }),

  ledge('rpp_alarm', 'Loft lip — wedged oak tenons over the passage', 24, 'held', ({ beam, O, bays, box, K, ends, I }) => {
    beam(3, 12, O);
    bays((x) => {
      box(x + 2, 8, 12, 10, K);
      box(x + 4, 9, 8, 7, O, 3);
    });
    ends((x) => box(x - 2, 6, 5, 17, I));
  }),

  ledge('rpp_drain', 'Rain spout — dark mouths in a rubble parapet', 21, 'held', ({ beam, S, bays, box, L, D }) => {
    beam(3, 14, S);
    bays((x) => {
      box(x + 1, 9, 14, 11, L);
      box(x + 4, 11, 8, 6, D, 1);
    });
    beam(6, 3, L);
  }),

  ledge('rpp_walk', 'Curtain arcade — recessed arches and piers', 26, 'held', ({ beam, S, bays, rim, tau, box }) => {
    beam(3, 9, S);
    bays((x) => {
      rim(x + 8, 17, 8, S, 4, 3.14, tau);
      box(x, 15, 4, 9, S);
      box(x + 12, 15, 4, 9, S);
    });
  }),

  ledge('rpp_basket', 'Lifting basket — wicker in a stiff frame', 24, 'chain', ({ beam, O, bays, each, box, K, I }) => {
    beam(3, 18, O);
    bays((x) => each(4, (i) => box(x + (i % 2) * 3, 5 + i * 4, 12, 3, K, 3)));
    beam(20, 3, I);
  }),

  ledge('rpp_flap', 'Drop shutter — straps under close boards', 12, 'chain', ({ bays, plank, ends, box, I }) => {
    bays((x) => plank(x, 3, 16, 8));
    ends((x) => box(x - 2, 2, 6, 9, I));
  }),

  ledge('rpp_bridge', 'Gallery span — trussed underslung span', 19, 'chain', ({ beam, L, bays, rod, O, I }) => {
    beam(3, 5, L);
    bays((x) => {
      rod(x, 6, x + 8, 16, 4, O);
      rod(x + 8, 16, x + 15, 6, 4, O);
    });
    beam(14, 4, I);
  }),

  ledge('rpp_stones', 'Stone hopper — rubble behind iron rails', 28, 'chain', ({ beam, K, bays, ball, S, box, I, O }) => {
    beam(3, 21, K);
    bays((x) => {
      ball(x + 6, 13, 6, S);
      ball(x + 11, 19, 4, S);
      box(x, 3, 4, 22, I);
    });
    beam(21, 6, O);
    beam(10, 3, I);
  }),

  ledge('rpp_rope', 'Ringer platform — rope mat over oak', 16, 'chain', ({ beam, O, bays, lash, box, I }) => {
    beam(3, 11, O);
    bays((x) => {
      lash(x + 7, 8);
      box(x, 4, 3, 10, I);
    });
    beam(12, 3, I);
  }),
];
