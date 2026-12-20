// Roster
// rp_putlogs · Builder sockets · 128x128 · scaffold holes in squared rubble
// rp_core · Exposed heart · 128x128 · a torn face reveals slanted packing
// rp_brattice · Closed gallery · 128x128 · thick standing deal and pegged shutters
// rp_glaze · Dragon glass (one inset per bay) · 128x128 · a fan of vitrified stone
// rp_rake · Claw wall (one inset per bay) · 128x128 · raked through the upper courses
// rp_batter · Curtain foot · 128x128 · deep offsets and a rounded water table
// rp_sheet · Turret lead · 128x128 · rolled seams with white oxide scars
// rp_sward · Rooted coping · 128x128 · weeds lean into a lee pocket
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface('rp_putlogs', 'Builder sockets — scaffold holes in squared rubble', 128, 'wall', ({ rubble, W, T }) => {
    rubble(0, 0, W, T);
  }),

  surface(
    'rp_core',
    'Exposed heart — a torn face reveals slanted packing',
    128,
    'wall',
    ({ rubble, W, T, each, dice, hypot, rod, S }) => {
      rubble(0, 0, W, T, false);
      each(9, (i) =>
        each(6, (j) => {
          let x = i * 14,
            y = 12 + j * 18 + dice(-2, 2);
          if (hypot(x - 59, y - 55) < 48 + dice(-9, 9))
            each(3, (n) => rod(x, y + n * 6, x + 13, y + n * 6 + (i % 2 ? 7 : -7), 6, S, dice(1, 3)));
        }),
      );
    },
  ),

  surface(
    'rp_brattice',
    'Closed gallery — thick standing deal and pegged shutters',
    128,
    'wall',
    ({ each, plank, T, box, W, O, rod, K, shutter }) => {
      each(10, (i) => plank(i * 13, 0, 13, T));
      box(0, 94, W, 13, O);
      rod(3, 105, 33, 127, 9, O);
      rod(104, 105, 95, 128, 11, O);
      box(26, 15, 70, 73, K);
      shutter(31, 20, 60, 64);
    },
  ),

  surface(
    'rp_glaze',
    'Dragon glass (one inset per bay) — a fan of vitrified stone',
    128,
    'wall',
    ({ rubble, W, T, scorch, each, ball, dice, K }) => {
      rubble(0, 0, W, T, false);
      scorch(59, 96, 46);
      scorch(91, 82, 19);
      each(12, (i) => ball(dice(40, 84), dice(69, 91), dice(2, 4), K, 1));
    },
  ),

  surface(
    'rp_rake',
    'Claw wall (one inset per bay) — raked through the upper courses',
    128,
    'wall',
    ({ rubble, W, T, scorch, claw }) => {
      rubble(0, 0, W, T);
      scorch(102, 97, 26);
      claw(71, 26, 54);
      claw(28, 95, 19);
    },
  ),

  surface(
    'rp_batter',
    'Curtain foot — deep offsets and a rounded water table',
    128,
    'wall',
    ({ masonry, W, S, box, each, line }) => {
      masonry(0, 0, W, 64, S, 2, 33);
      masonry(0, 64, W, 64, S, 1, 49);
      box(0, 59, W, 12, S, 3);
      each(5, (j) => line(0, 61 + j, W, 61 + j, S[[4, 4, 3, 2, 2][j]]));
      each(6, (i) => box(i * 22, 104, 22, 16, S));
    },
  ),

  surface('rp_sheet', 'Turret lead — rolled seams with white oxide scars', 128, 'wall', ({ each, lead, line, dice, L }) => {
    each(4, (i) => {
      let x = [0, 29, 70, 96][i],
        w = [29, 41, 26, 32][i];
      lead(x, 0, w, 81);
      lead(x, 81, w, 47);
      each(2, (j) => line(x + 6 + j * 5, 81, x + 6 + j * 5, dice(84, 96), L[3]));
    });
  }),

  surface(
    'rp_sward',
    'Rooted coping — weeds lean into a lee pocket',
    128,
    'wall',
    ({ rubble, W, T, box, S, turf, each, dice, path, K }) => {
      rubble(0, 0, W, T, false);
      box(0, 57, W, 11, S);
      turf(0, 59, W, 16);
      each(7, (i) => {
        let x = dice(0, 127);
        path(K[2], x, 59, x - 5, 71, x - 2, 76, x - 6, 86);
      });
    },
  ),
];
