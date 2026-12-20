// Roster
// sw_arms · State shield · 45x55 · horns on a fluted kite
// sw_cup · Vigil bracket · 33x52 · black candle socket
// sw_glow · Cardinal bracket · 41x56 · bent iron and crimson panes
// sw_flight · Wing tablet · 70x39 · paired ribs on a seal
// sw_torn · Riven hanging · 46x72 · shredded velvet below a jet rail
// sw_grille · Pierced grille · 47x60 · thorn bars over an open light
// sw_spout · Rain spout · 54x49 · gaping stone jaws
// sw_niche · Relic niche · 37x68 · a chalice under a pointed hood
// sw_lock · Chain staple · 28x45 · lock through the last link
// sw_roundel · Roundel · 55x55 · seal in six lobes
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sw_arms', 'State shield — horns on a fluted kite', 45, 55, 'wall', ({ turn, J, horns, box, I }) => {
    turn(22, 6, J, [0, 18, 18, 18, 29, 14, 45, 1]);
    horns(22, 22, 13);
    box(4, 5, 37, 5, I);
  }),

  prop('sw_cup', 'Vigil bracket — black candle socket', 33, 52, 'wall', ({ bracket, cup, boss }) => {
    bracket(7, 32, 14);
    cup(21, 26, 12);
    boss(7, 32, 5);
  }),

  prop('sw_glow', 'Cardinal bracket — bent iron and crimson panes', 41, 56, 'wall', ({ bracket, lantern, I, R }) => {
    bracket(8, 13, 20);
    lantern(28, 19, true, I, R);
  }),

  prop('sw_flight', 'Wing tablet — paired ribs on a seal', 70, 39, 'wall', ({ each, bat, boss }) => {
    each(2, (i) => bat(35, 22, i * 2 - 1, 32));
    boss(35, 22, 10);
  }),

  prop(
    'sw_torn',
    'Riven hanging — shredded velvet below a jet rail',
    46,
    72,
    'wall',
    ({ folds, each, poly, L, dice, box, J }) => {
      folds(7, 7, 32, 36);
      each(5, (i) => {
        let x = 7 + 6 * i;
        poly(L[(i % 2) + 1], x, 42, x + 6, 42, x + 4, dice(47, 69));
      });
      box(3, 4, 40, 5, J);
    },
  ),

  prop('sw_grille', 'Pierced grille — thorn bars over an open light', 47, 60, 'wall', ({ lancet, I, each, thorn, rose }) => {
    lancet(23, 4, 16, 52, I, null);
    each(3, (i) => thorn(14 + 9 * i, 53, 14 + 9 * i, 25));
    rose(23, 23, 10);
  }),

  prop('sw_spout', 'Rain spout — gaping stone jaws', 54, 49, 'wall', ({ box, J, grotesque, turn, D }) => {
    box(10, 6, 34, 29, J);
    grotesque(27, 22, 17);
    turn(27, 33, J, [0, 8, 8, 5, 13, 8]);
    box(22, 39, 11, 5, D, 0);
  }),

  prop('sw_niche', 'Relic niche — a chalice under a pointed hood', 37, 68, 'wall', ({ lancet, J, L, chalice, rim, I, slab }) => {
    lancet(18, 6, 12, 56, J, L);
    chalice(18, 41);
    rim(18, 31, 8, I);
    slab(3, 58, 31, 7);
  }),

  prop(
    'sw_lock',
    'Chain staple — lock through the last link',
    28,
    45,
    'wall',
    ({ boss, chain, rim, I, box, J, disc, D, line }) => {
      boss(14, 8, 6);
      chain(14, 11, 17);
      rim(14, 27, 6, I);
      box(5, 29, 18, 13, J);
      disc(14, 34, 2, D[0]);
      line(14, 34, 14, 38, D[0]);
    },
  ),

  prop('sw_roundel', 'Roundel — seal in six lobes', 55, 55, 'wall', ({ disc, D, rose, boss }) => {
    disc(27, 27, 25, D[1]);
    rose(27, 27, 24);
    boss(27, 27, 14);
  }),
];
