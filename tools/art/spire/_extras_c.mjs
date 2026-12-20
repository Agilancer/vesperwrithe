// Roster
// ex_red · State column · 42x128 · porphyry with a black capital
// ex_bundled · Clustered pier · 50x130 · narrow shafts round a black core
// ex_briar · Thorn twist · 39x127 · bramble wound over a shaft
// ex_violet · Glass column · 38x128 · jet drum in iron hoops
// ex_break · Sheared column · 50x112 · exposed facets under the fracture
// ex_pitch · Pitch light · 40x66 · wrapped head in a wall socket
// ex_lantern · Crimson lantern · 33x53 · light at the chain foot
// ex_candles · Candle branch · 56x61 · two cups over a horn plate
import { extra } from './_extras_kit.mjs';

export const ITEMS = [
  extra('ex_red', 'State column — porphyry with a black capital', 42, 128, 'floor', ({ post, Q, speck, box, I, boss, slab }) => {
    post(21, 10, 12, 114, Q);
    speck(13, 25, 16, 79);
    box(3, 5, 36, 13, I);
    boss(21, 14, 9);
    slab(4, 115, 34, 11);
  }),

  extra('ex_bundled', 'Clustered pier — narrow shafts round a black core', 50, 130, 'floor', ({ pier, post, I }) => {
    pier(25, 3, 17, 125);
    post(25, 20, 4, 96, I);
  }),

  extra('ex_briar', 'Thorn twist — bramble wound over a shaft', 39, 127, 'floor', ({ post, I, each, thorn, J, rim, box }) => {
    post(19, 5, 9, 118, I);
    each(5, (i) => {
      thorn(9, 29 + i * 21, 28, 11 + i * 21, J);
      rim(20, 16 + 21 * i, 10, I, 3, 0, 3.1);
    });
    box(5, 118, 29, 7, J);
  }),

  extra('ex_violet', 'Glass column — jet drum in iron hoops', 38, 128, 'floor', ({ post, L, each, box, I, line, V, boss }) => {
    post(19, 5, 12, 119, L);
    each(5, (i) => box(4, 10 + 26 * i, 30, 7, I));
    line(24, 19, 24, 34, V[3]);
    boss(19, 62, 7);
  }),

  extra('ex_break', 'Sheared column — exposed facets under the fracture', 50, 112, 'floor', ({ post, J, poly, path, slab }) => {
    post(24, 25, 15, 81, J);
    poly(J[2], 10, 33, 10, 9, 19, 17, 30, 4, 39, 26, 38, 37);
    path(J[4], 10, 9, 19, 17, 30, 4, 38, 26);
    slab(4, 98, 42, 12);
  }),

  extra(
    'ex_pitch',
    'Pitch light — wrapped head in a wall socket',
    40,
    66,
    'wall',
    ({ bracket, rod, E, each, Q, fire, box, I }) => {
      bracket(8, 41, 13);
      rod(16, 54, 27, 23, 6, E.bark);
      each(4, (i) => rod(22 - i, 18 + i * 4, 33 - i, 21 + i * 4, 4, Q));
      fire(28, 16);
      box(12, 41, 12, 7, I);
    },
  ),

  extra('ex_lantern', 'Crimson lantern — light at the chain foot', 33, 53, 'ceil', ({ chain, lantern, I, R, box, J }) => {
    chain(16, 0, 22);
    lantern(16, 24, true, I, R);
    box(5, 41, 23, 6, J);
  }),

  extra('ex_candles', 'Candle branch — two cups over a horn plate', 56, 61, 'wall', ({ boss, each, rod, I, cup }) => {
    boss(27, 46, 11);
    each(2, (i) => {
      let x = 11 + 32 * i;
      rod(27, 47, x, 33, 4, I);
      cup(x, 26, 12 - 4 * i);
    });
  }),
];
