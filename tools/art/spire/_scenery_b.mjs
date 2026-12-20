// Roster
// sf_runner · Runner · 60x22 · velvet rolled onto a core
// sf_pane · Broken pane · 46x35 · jagged glass in a bent shoe
// sf_drop · Fallen pendant · 38x30 · wing ribs broken at the hub
// sf_rain · Rain at the sill · 57x14 · shallow ripples under a leak
// sf_fallen · Spent branch · 59x26 · a toppled candle stand
// sf_lamp · Cardinal lamp · 29x68 · a crimson cage above a black foot
// sf_screen · Wing screen · 69x80 · pierced panels on three feet
// sf_relic · Reliquary · 35x31 · violet light behind a locked grille
// sf_crown · Crown cushion · 41x25 · thorns on black velvet
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop('sf_runner', 'Runner — velvet rolled onto a core', 60, 22, 'floor', ({ box, L, ball, rim, Q, disc, D, I }) => {
    box(4, 4, 47, 15, L);
    ball(48, 11, 8, L);
    rim(48, 11, 6, Q, 2);
    disc(48, 11, 2, D[0]);
    box(12, 4, 5, 16, I);
  }),

  prop('sf_pane', 'Broken pane — jagged glass in a bent shoe', 46, 35, 'floor', ({ box, I, rod, J, poly, L, path, V, each }) => {
    box(3, 27, 40, 6, I);
    rod(5, 28, 5, 6, 5, J);
    rod(5, 6, 19, 10, 4, J);
    poly(L[2], 7, 8, 18, 11, 15, 17, 22, 20, 19, 28, 7, 28);
    path(V[3], 15, 12, 11, 16, 15, 19, 13, 24);
    each(3, (i) => rod(21 + i * 6, 26, 26 + i * 6, 21 + i, 3, L, 3));
  }),

  prop('sf_drop', 'Fallen pendant — wing ribs broken at the hub', 38, 30, 'floor', ({ rod, J, I, box, boss, path, D }) => {
    rod(5, 5, 21, 21, 8, J);
    rod(15, 20, 31, 7, 6, I);
    box(9, 18, 21, 9, J);
    boss(18, 16, 7);
    path(D[0], 6, 5, 9, 11, 14, 10, 17, 15);
  }),

  prop('sf_rain', 'Rain at the sill — shallow ripples under a leak', 57, 14, 'floor', ({ poly, C, line }) => {
    poly(C[1], 2, 10, 15, 6, 32, 6, 38, 4, 55, 11, 17, 12);
    line(13, 8, 28, 8, C[3]);
    line(31, 10, 42, 10, C[3]);
    line(36, 1, 36, 7, C[3]);
  }),

  prop('sf_fallen', 'Spent branch — a toppled candle stand', 59, 26, 'floor', ({ rod, I, each, J, box, E, px, D }) => {
    rod(9, 15, 37, 18, 5, I);
    rod(6, 6, 10, 22, 6, I);
    each(2, (i) => {
      let y = 7 + i * 12;
      rod(31, 17, 41, y, 4, J);
      box(40, y - 5, 5, 11, I);
      box(45, y - 2, 6 + i * 3, 5, E.wax, 0);
      px(51 + i * 3, y, D[0]);
    });
  }),

  prop('sf_lamp', 'Cardinal lamp — a crimson cage above a black foot', 29, 68, 'floor', ({ post, J, box, lantern, I, R }) => {
    post(14, 30, 4, 33, J);
    box(4, 59, 21, 6, J);
    lantern(14, 10, true, I, R);
  }),

  prop(
    'sf_screen',
    'Wing screen — pierced panels on three feet',
    69,
    80,
    'floor',
    ({ each, lancet, J, L, box, I, bat, boss }) => {
      each(3, (i) => {
        let x = 12 + i * 22;
        lancet(x, 11 + (i % 2) * 6, 8, 49, J, L);
        box(x - 2, 57, 5, 15, I);
        box(x - 8, 70, 17, 7, J);
      });
      each(2, (i) => bat(34, 33, 2 * i - 1, 31));
      boss(34, 34, 8);
    },
  ),

  prop('sf_relic', 'Reliquary — violet light behind a locked grille', 35, 31, 'floor', ({ box, L, each, I, J, rose }) => {
    box(4, 8, 27, 19, L);
    each(4, (i) => box(6 + 7 * i, 9, 3, 18, I));
    box(3, 24, 29, 5, J);
    rose(17, 10, 8);
  }),

  prop('sf_crown', 'Crown cushion — thorns on black velvet', 41, 25, 'floor', ({ box, L, rim, I, shard, J, ball, K }) => {
    box(3, 14, 35, 9, L, 3);
    for (let d of [-1, 1]) rim(20 + d * 5, 8, 5, I, 2, d < 0 ? 2 : 0, d < 0 ? 4.3 : 1.4);
    shard(20, 3, 3, 11, I);
    box(12, 12, 17, 5, J);
    ball(20, 14, 2, K);
  }),
];
