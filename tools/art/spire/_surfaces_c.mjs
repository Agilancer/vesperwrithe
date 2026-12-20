// Roster
// sp_grate · Upper grate · 64x64 · wind through iron slots
// sp_spine · Inlaid thorns · 128x128 · black iron in black stone
// sp_worn · Worn pavement · 128x128 · abraded bands before the throne
// sp_web · Bat ribs · 128x128 · membranes stretched under the vault
// sp_fan · Fan vault · 128x128 · black shafts meet a pendant
// sp_breach · Open roof · 128x128 · ribs against thunderheads
// sp_state · Baldachin · 128x128 · velvet falls caught with jet
// sp_cages · Beam lights · 128x128 · cold lanterns in hanging cages
// sp_keystone · Horn bosses · 128x128 · clustered at the rib crossings
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface('sp_grate', 'Upper grate — wind through iron slots', 64, 'floor', ({ rect, W, T, C, each, line, box, I, J, rod }) => {
    rect(0, 0, W, T, C[1]);
    each(6, (i) => line(i * 13, i * 11 + 7, i * 13 + 23, i * 11, C[2]));
    each(8, (i) => box(i * 8, 2, 4, 23, I));
    box(0, 19, W, 6, J);
    rod(0, 25, 34, 57, 6, I);
  }),

  surface('sp_spine', 'Inlaid thorns — black iron in black stone', 128, 'floor', ({ masonry, W, T, J, box, D, crest, I }) => {
    masonry(0, 0, W, T, J, 1);
    box(0, 3, W, 32, D);
    crest(0, 6, 120, I);
    box(120, 4, 8, 28, J);
  }),

  surface(
    'sp_worn',
    'Worn pavement — abraded bands before the throne',
    128,
    'floor',
    ({ each, slab, W, box, J, dice, line, Q }) => {
      each(4, (i) => {
        slab(0, 32 * i, W, 17, 2);
        box(0, 32 * i + 17, W, 15, J);
      });
      each(25, (i) => {
        let x = dice(0, W),
          y = dice(5, 29);
        line(x, y, x + dice(3, 17), y, y < 17 ? Q[3] : J[3]);
      });
    },
  ),

  surface('sp_web', 'Bat ribs — membranes stretched under the vault', 128, 'ceiling', ({ folds, W, T, bat, boss, shard }) => {
    folds(0, 0, W, T);
    for (let d of [-1, 1]) bat(64, 95, d, 63);
    boss(64, 97, 15);
    shard(64, 109, 5, 17);
  }),

  surface(
    'sp_fan',
    'Fan vault — black shafts meet a pendant',
    128,
    'ceiling',
    ({ masonry, W, T, D, each, rod, J, turn, boss }) => {
      masonry(0, 0, W, T, D, 2);
      each(9, (i) => rod(i * 16, 8, 64, 95, 5, J));
      turn(64, 84, J, [0, 20, 6, 20, 17, 9, 27, 6, 31, 8, 42, 0]);
      boss(64, 89, 11);
    },
  ),

  surface(
    'sp_breach',
    'Open roof — ribs against thunderheads',
    128,
    'ceiling',
    ({ rect, W, T, tint, C, vnoise, each, rod, J, rim, box, I }) => {
      rect(0, 0, W, T, (i, j) => tint(C, 1 + 2 * vnoise(i / 32, j / 15)));
      each(3, (i) => rod(i * 64, 0, 64, 116, 9, J));
      rim(64, 33, 80, J, 8);
      box(0, 109, W, 13, I);
    },
  ),

  surface(
    'sp_state',
    'Baldachin — velvet falls caught with jet',
    128,
    'ceiling',
    ({ folds, W, T, each, rim, L, ball, round, cos, tau, J }) => {
      folds(0, 0, W, T);
      each(3, (i) => rim(64, 37, 77 - i * 6, L, 5, 0.6, 2.54));
      each(8, (i) => ball(i * 16, 111 - round(17 * cos((i * tau) / 8)), 4, J));
    },
  ),

  surface(
    'sp_cages',
    'Beam lights — cold lanterns in hanging cages',
    128,
    'ceiling',
    ({ box, W, I, each, chain, turn, K, pin }) => {
      box(0, 45, W, 14, I);
      each(2, (i) => {
        let x = i * 64 + 32,
          y = 70 + i * 17;
        chain(x, 55, y - 54);
        turn(x, y, I, [0, 3, 8, 13, 11, 13, 25, 10, 32, 3]);
        box(x - 8, y + 10, 17, 15, K, 1);
        each(3, (j) => box(x - 7 + 6 * j, y + 9, 3, 18, I));
        pin(x, 54);
      });
    },
  ),

  surface(
    'sp_keystone',
    'Horn bosses — clustered at the rib crossings',
    128,
    'ceiling',
    ({ masonry, W, T, J, each, rod, floor, Q, rim, boss }) => {
      masonry(0, 0, W, T, J, 1);
      each(4, (i) => rod((i % 2) * 128, floor(i / 2) * 128, 64, 71, 12, Q));
      rim(64, 71, 41, J, 6);
      boss(64, 71, 33);
    },
  ),
];
