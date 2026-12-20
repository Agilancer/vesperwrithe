// Roster
// ex_capital · Cast iron pier · 46x124 · gear capital in a saddle
// ex_walnut · Case pilaster · 32x114 · pierced capital and shoe
// ex_guide · Stone pier · 43x129 · a vertical weight scar
// ex_hanger · Line hanger · 49x127 · pulley in an iron fork
// ex_guard · Pendulum guard · 35x128 · twin rails in oak stops
// ex_arm · Swing lamp · 58x57 · pivoted over the work
// ex_light · Bell loft lantern · 32x58 · storm panes on chain
// ex_cage · Dial lamp · 41x56 · brass cage with flame
import { extra } from './_extras_kit.mjs';

export const ITEMS = [
  extra('ex_capital', 'Cast iron pier — gear capital in a saddle', 46, 124, 'floor', ({ post, I, box, gear, B, pin }) => {
    post(23, 29, 11, 91, I);
    box(4, 23, 38, 11, I);
    gear(23, 17, 14, B);
    pin(23, 17);
  }),

  extra('ex_walnut', 'Case pilaster — pierced capital and shoe', 32, 114, 'floor', ({ walnut, fret, box, B }) => {
    walnut(6, 6, 20, 103);
    fret(8, 3, 16, 22);
    box(3, 102, 26, 10, B);
  }),

  extra('ex_guide', 'Stone pier — a vertical weight scar', 43, 129, 'floor', ({ masonry, S, box, D, line, I }) => {
    masonry(6, 6, 31, 117, S);
    box(17, 8, 8, 111, D);
    line(23, 10, 23, 118, S[4]);
    box(2, 2, 39, 8, I);
    box(3, 119, 37, 8, S);
  }),

  extra('ex_hanger', 'Line hanger — pulley in an iron fork', 49, 127, 'floor', ({ post, I, each, rod, wheel, B, pin }) => {
    post(24, 36, 7, 87, I);
    each(2, (i) => rod(24, 51, 8 + 32 * i, 19, 6, I));
    wheel(24, 21, 18, B);
    rod(9, 21, 38, 21, 5, I);
    pin(24, 21);
  }),

  extra('ex_guard', 'Pendulum guard — twin rails in oak stops', 35, 128, 'floor', ({ each, post, O, plate, I }) => {
    each(2, (i) => post(9 + i * 16, 5, 4, 115, O));
    each(3, (i) => plate(3, 4 + i * 54, 29, 13, I));
  }),

  extra('ex_arm', 'Swing lamp — pivoted over the work', 58, 57, 'wall', ({ box, I, rod, B, lantern, pin }) => {
    box(3, 6, 9, 48, I);
    rod(8, 31, 44, 31, 5, B);
    rod(7, 49, 27, 31, 4, B);
    lantern(44, 9, true);
    pin(8, 30);
  }),

  extra('ex_light', 'Bell loft lantern — storm panes on chain', 32, 58, 'ceil', ({ chain, lantern, I, box }) => {
    chain(16, 0, 20);
    lantern(16, 25, true, I);
    box(3, 27, 26, 6, I);
  }),

  extra('ex_cage', 'Dial lamp — brass cage with flame', 41, 56, 'wall', ({ bracket, lantern, B, each, rod, I }) => {
    bracket(8, 24, 21);
    lantern(27, 7, true, B);
    each(2, (i) => rod(18 + 18 * i, 11, 18 + 18 * i, 31, 3, I));
  }),
];
