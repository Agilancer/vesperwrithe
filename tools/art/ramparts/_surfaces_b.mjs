// Roster
// rp_stair · Lost flight (single inset) · 128x128 · sockets and handrail groove remain
// rp_rain · Weeping curtain · 128x128 · storm tracks below the drip
// rp_lair · Plugged breach (single inset) · 128x128 · bones and sticks in a breach
// rp_flat · Roof flat · 64x64 · rolled lead over boards
// rp_walk · Heaved walk · 128x128 · paving split at frozen edges
// rp_sod · Wall garden · 128x128 · turf over broken rubble
// rp_litter · Roost litter (one short section per nest) · 128x128 · torn mail and wool under the twigs
// rp_tar · Pitch walk · 64x64 · gravel pressed into a tar bed
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface(
    'rp_stair',
    'Lost flight (single inset) — sockets and handrail groove remain',
    128,
    'wall',
    ({ rubble, W, T, each, box, D, pin, rod, S }) => {
      rubble(0, 0, W, T, false);
      each(8, (i) => {
        box(16 * i, 121 - i * 12, 14, 7, D);
        pin(5 + i * 16, 124 - i * 12);
      });
      rod(5, 83, 102, 11, 5, S, 1);
      rod(7, 86, 104, 14, 2, S, 3);
    },
  ),

  surface(
    'rp_rain',
    'Weeping curtain — storm tracks below the drip',
    128,
    'wall',
    ({ masonry, W, T, S, box, L, each, dice, rect, D, line, C }) => {
      masonry(0, 0, W, T, S, 1, 23);
      box(0, 31, W, 9, L);
      each(19, (i) => {
        let x = dice(0, 126),
          h = dice(14, 76);
        rect(x, 40, dice(2, 5), h, D[1]);
        line(x + 1, 40, x + 1, 40 + h * 0.52, C[2]);
      });
    },
  ),

  surface(
    'rp_lair',
    'Plugged breach (single inset) — bones and sticks in a breach',
    128,
    'wall',
    ({ rubble, W, T, each, box, dice, D, sticks, bone, mail }) => {
      rubble(0, 0, W, T);
      each(10, (j) => box(dice(14, 32), 21 + j * 8, dice(67, 83), 9, D, 1));
      sticks(18, 102, 88, 74);
      bone(53, 73, 79, 45);
      mail(76, 83, 7, 4);
      sticks(43, 98, 34, 27);
    },
  ),

  surface('rp_flat', 'Roof flat — rolled lead over boards', 64, 'floor', ({ each, lead, plank, box, O, W, I }) => {
    each(2, (i) => {
      lead(i * 32, 3, 32, 15);
      plank(i * 32, 18, 32, 10);
      box(5 + i * 32, 27, 11, 12, O);
    });
    box(0, 38, W, 5, I);
  }),

  surface('rp_walk', 'Heaved walk — paving split at frozen edges', 128, 'floor', ({ rubble, W, each, box, dice, S, path, L }) => {
    rubble(0, 4, W, 124, false);
    each(5, (i) => {
      let x = [0, 19, 53, 78, 106][i];
      box(x, 3, [19, 34, 25, 28, 22][i], dice(11, 17), S, 3);
      path(L[4], x, 4, x + 5, 8, x + 4, 11, x + 7, 16);
    });
  }),

  surface(
    'rp_sod',
    'Wall garden — turf over broken rubble',
    128,
    'floor',
    ({ rubble, W, rect, K, each, round, vnoise, line, J, turf }) => {
      rubble(0, 15, W, 114, false);
      rect(0, 3, W, 15, K[1]);
      each(W, (i) => {
        let d = round(3 + 9 * vnoise(i / 12, 1));
        line(i, 3, i, 3 + d, J[1]);
        line(i, 4, i, d, J[2]);
      });
      turf(0, 8, 128, 4);
    },
  ),

  surface(
    'rp_litter',
    'Roost litter (one short section per nest) — torn mail and wool under the twigs',
    128,
    'floor',
    ({ rect, W, T, K, each, dice, rod, sticks, bone, mail, ball, S }) => {
      rect(0, 0, W, T, K[2]);
      each(36, (i) => {
        let x = dice(0, 127);
        rod(x, 5, x + dice(6, 24), dice(15, 38), 6, K, 1);
      });
      sticks(-6, 28, 128, 21);
      bone(44, 11, 60, 18);
      mail(87, 11, 6, 4);
      sticks(70, 18, 41, 9);
      each(7, (i) => ball(dice(56, 88), dice(14, 24), 4, S, 2));
      each(9, (i) => ball(dice(6, 23), dice(8, 17), 3, S, 2));
      sticks(39, 23, 31, 7);
    },
  ),

  surface(
    'rp_tar',
    'Pitch walk — gravel pressed into a tar bed',
    64,
    'floor',
    ({ rect, W, T, K, round, vnoise, each, dice, S, line, L }) => {
      rect(0, 0, W, T, (i, j) => K[round(vnoise(i / 12, j / 5))]);
      each(95, (i) => {
        let x = dice(0, 63),
          y = dice(4, 21);
        rect(x, y, dice(2, 6), dice(2, 3), S[dice(1, 3)]);
      });
      line(23, 14, 39, 14, L[2]);
    },
  ),
];
