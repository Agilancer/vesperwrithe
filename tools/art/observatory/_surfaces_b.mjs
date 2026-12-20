// Roster
// ob_slit · Polar shutter · 128x128 · ribs flank a star slit
// ob_papers · Ephemerides · 128x128 · curled charts pinned above the computers
// ob_wedge · Ice jacking · 128x128 · wedges follow the broken mortar
// ob_meridian · Noonday pavement · 128x128 · flush brass rail with calibration cuts
// ob_powder · Blown steps · 128x128 · blue snow scalloped by boots
// ob_bubbles · Trapped air · 64x64 · lenses under clear ice
// ob_split_deck · Split decking · 128x128 · frost lifts the oak tongues
// ob_slate · Hoar on slate · 64x64 · thin cleavage beds
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface('ob_slit', 'Polar shutter — ribs flank a star slit', 128, 'wall', ({ each, box, T, I, pin, rect, Y, stars, fern }) => {
    each(4, (i) => {
      box(32 * i, 0, 32, T, I, 2);
      box(32 * i + 3, 0, 6, T, I);
      each(3, (j) => pin(32 * i + 6, j * 42 + 9));
    });
    rect(64, 0, 18, T, Y[1]);
    stars(62, 61, 2, 8);
    box(82, 0, 8, T, I);
    fern(85, 90, 47);
  }),

  surface(
    'ob_papers',
    'Ephemerides — curled charts pinned above the computers',
    128,
    'wall',
    ({ each, box, W, O, E, rect, dice, S, stars, rim, B, pin, poly, fern }) => {
      each(8, (i) => box(0, i * 16, W, 16, O, 1));
      each(5, (i) => {
        let x = [5, 52, 96, 25, 74][i],
          y = [4, 15, 7, 67, 73][i];
        box(x, y, 38, 47, E.marble, 2);
        each(7, (j) => rect(x + 4, y + 7 + j * 4, dice(9, 28), 1, S[2]));
        if (i % 2) stars(x + 2, y + 18, 4, 7);
        else rim(x + 20, y + 23, 9 + i, B, 2);
        pin(x + 18, y + 2);
        poly(S[4], x + 25, y + 45, x + 36, y + 35, x + 36, y + 45);
        fern(x + 5, y + 46, 14);
      });
    },
  ),

  surface(
    'ob_wedge',
    'Ice jacking — wedges follow the broken mortar',
    128,
    'wall',
    ({ masonry, W, T, S, each, dice, poly, F, path, line, fringe }) => {
      masonry(0, 0, W, T, S, 2, 18);
      each(6, (i) => {
        let x = dice(0, 127),
          y = dice(0, 15) * 8;
        poly(F[0], x, y, x + 14, y, x + 5, y + 25, x + 7, y + 39, x - 5, y + 16);
        path(F[3], x + 11, y, x + 3, y + 21, x + 6, y + 34);
        line(x, y, x + 17, y, F[2]);
        fringe(x + 3, y, 9);
      });
    },
  ),

  surface(
    'ob_meridian',
    'Noonday pavement — flush brass rail with calibration cuts',
    128,
    'floor',
    ({ masonry, W, T, S, box, B, each, line, fern }) => {
      masonry(0, 0, W, T, S, 2, 39);
      box(0, 6, W, 8, B);
      each(32, (i) => line(i * 4, 7, i * 4, i % 4 ? 8 : 11, B[0]));
      box(0, 15, W, 5, S);
      fern(31, 39, 20);
    },
  ),

  surface(
    'ob_powder',
    'Blown steps — blue snow scalloped by boots',
    128,
    'floor',
    ({ masonry, W, T, S, each, round, sin, tau, rect, N, fringe }) => {
      masonry(0, 0, W, T, S, 1, 22);
      each(W, (x) => {
        let d = round(11 + 6 * sin((x * tau) / W) + 2 * sin((5 * x * tau) / W));
        rect(x, 3, 1, d, (a, b) => N[b < d * 0.22 ? 3 : b < d * 0.62 ? 2 : 1]);
      });
      fringe(48, 14, 23, 7);
    },
  ),

  surface(
    'ob_bubbles',
    'Trapped air — lenses under clear ice',
    64,
    'floor',
    ({ rect, W, T, F, round, vnoise, each, dice, rim, tau, line }) => {
      rect(0, 0, W, T, (i, j) => F[j < 21 ? 1 + round(vnoise(i / 17, j / 7)) : 0]);
      each(14, (i) => {
        let x = dice(0, 63),
          y = dice(7, 30);
        rim(x, y, dice(1, 3), F, 2, 0, tau, 1);
      });
      each(5, (i) => line(i * 14, 4, i * 14 - 9, 16, F[2]));
    },
  ),

  surface(
    'ob_split_deck',
    'Split decking — frost lifts the oak tongues',
    128,
    'floor',
    ({ rect, W, T, O, each, box, path, F, pin, fringe }) => {
      rect(0, 0, W, T, O[0]);
      each(3, (i) => {
        box(i * 43, 3, 43, 12, O, 2);
        path(F[2], i * 43, 5, i * 43 + 20, 9, i * 43 + 9, 9, i * 43, 13);
        box(i * 43 + 10, 15, 18, 19, O);
        pin(i * 43 + 18, 20);
      });
      fringe(46, 14, 20);
    },
  ),

  surface('ob_slate', 'Hoar on slate — thin cleavage beds', 64, 'floor', ({ rect, W, T, S, each, dice, box, I, fern, snow }) => {
    rect(0, 0, W, T, S[1]);
    each(9, (j) => {
      let x = dice(0, 63);
      box(x, j * 7 + 2, 40, 6, S, 2);
      box(x + 40, j * 7 + 2, 24, 6, I);
    });
    fern(17, 21, 17);
    fern(21, 21, 16, -1);
    snow(32, 7, 20);
  }),
];
