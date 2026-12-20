// Roster
// sp_porphyry · Polished porphyry · 128x128 · pale feldspar in the red stone
// sp_blind · Blind arcade · 128x128 · a crimson light between bundled shafts
// sp_tangle · Thorn lace · 128x128 · the stems cross and turn back over glass
// sp_jet · Vesper glass · 64x64 · leaded fields with a cold diagonal sheen
// sp_flight · Flight · 128x128 · winged horn bosses in a carved frieze
// sp_rosso · Rosso nero · 128x128 · veins of dried blood in the black slabs
// sp_storm · Storm tracery · 128x128 · sealed sky behind open iron
// sp_velvet · Velvet · 64x64 · jet beads gather the folds
// sp_corbels · Corbel table · 128x128 · grotesques under the rain course
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface('sp_porphyry', 'Polished porphyry — pale feldspar in the red stone', 128, 'wall', ({ rock }) => {
    rock();
  }),

  surface(
    'sp_blind',
    'Blind arcade — a crimson light between bundled shafts',
    128,
    'wall',
    ({ masonry, W, T, D, each, lancet, J, K, box, I, rim }) => {
      masonry(0, 0, W, T, D, 2);
      each(3, (i) => {
        let x = i * 43 + 17;
        lancet(x, 8, 15, 112, J, K);
        box(x - 1, 41, 3, 74, I);
        rim(x, 40, 8, I);
        box(x - 15, 78, 30, 3, I);
      });
    },
  ),

  surface(
    'sp_tangle',
    'Thorn lace — the stems cross and turn back over glass',
    128,
    'wall',
    ({ rect, W, T, L, each, rim, I, thorn, ball, K }) => {
      rect(0, 0, W, T, L[1]);
      each(4, (i) => {
        let x = i * 32;
        each(2, (j) => {
          let y = j * 64;
          rim(x, y + 22, 21, I, 4);
          thorn(x - 16, y + 64, x + 15, y);
          thorn(x + 15, y + 64, x - 16, y);
          ball(x, y + 32, 4, K);
        });
      });
    },
  ),

  surface(
    'sp_jet',
    'Vesper glass — leaded fields with a cold diagonal sheen',
    64,
    'wall',
    ({ rect, L, abs, each, box, I, rod, J }) => {
      rect(0, 0, 64, 64, (i, j) => L[1 + (i > 31) + (abs(i + j * 0.6 - 54) < 6)]);
      each(2, (i) => {
        box(i * 32, 0, 4, 64, I);
        rod(i * 32, 32, i * 32 + 32, 0, 3, I);
        rod(i * 32, 32, i * 32 + 32, 64, 3, I);
      });
      box(0, 7, 64, 4, J);
    },
  ),

  surface(
    'sp_flight',
    'Flight — winged horn bosses in a carved frieze',
    128,
    'wall',
    ({ masonry, W, T, J, slab, each, bat, boss, box }) => {
      masonry(0, 0, W, T, J, 2);
      slab(0, 31, W, 59, 1);
      each(2, (i) => bat(64, 67, i * 2 - 1, 61));
      boss(64, 65, 17);
      box(0, 28, W, 7, J);
      box(0, 90, W, 8, J);
    },
  ),

  surface(
    'sp_rosso',
    'Rosso nero — veins of dried blood in the black slabs',
    128,
    'wall',
    ({ each, box, floor, J, dice, poly, D, line, vein }) => {
      each(4, (i) => box((i % 2) * 64, floor(i / 2) * 64, 64, 64, J, 1));
      each(13, (i) => {
        let x = dice(0, 110),
          y = dice(0, 108);
        poly(D[2], x, y, x + dice(12, 31), y - 8, x + 8, y + 10);
        line(x, y, x + 7, y + 8, J[2]);
      });
      each(3, (i) => vein(16 + i * 42, 0, 19));
    },
  ),

  surface(
    'sp_storm',
    'Storm tracery — sealed sky behind open iron',
    128,
    'wall',
    ({ rect, W, T, tint, C, vnoise, lancet, J, each, I, rim, cos, tau, sin }) => {
      rect(0, 0, W, T, (i, j) => tint(C, 1 + 2 * vnoise(i / 26, j / 14)));
      lancet(64, 3, 47, 121, J, null);
      each(2, (i) => lancet(40 + i * 48, 47, 21, 77, I, null));
      rim(64, 39, 18, I, 4);
      each(4, (i) => rim(64 + 7 * cos((i * tau) / 4), 39 + 7 * sin((i * tau) / 4), 7, J, 2));
    },
  ),

  surface('sp_velvet', 'Velvet — jet beads gather the folds', 64, 'wall', ({ folds, W, T, box, J }) => {
    folds(0, 0, W, T);
    box(0, 59, W, 5, J);
  }),

  surface(
    'sp_corbels',
    'Corbel table — grotesques under the rain course',
    128,
    'wall',
    ({ rock, each, turn, J, grotesque, box, W, slab }) => {
      rock();
      each(3, (i) => {
        let x = 21 + 43 * i;
        turn(x, 47, J, [0, 16, 31, 9, 43, 4]);
        grotesque(x, 63, 14);
      });
      box(0, 32, W, 18, J);
      slab(0, 31, W, 6);
    },
  ),
];
