// Roster
// par_corridor · Snow passage · 512x200 · the arcades disappear in drifts
// par_cistern · Split cistern · 512x200 · a high tank has flooded the west bays
// par_degree · Meridian court · 512x240 · sighting arm across a wall quadrant
// par_sil_dome · North cupola · 512x220 · double drum on the ridge
// par_sil_moon · Hunter moon · 512x208 · use without obb_opening
// par_sil_tubes · Watch platforms · 512x176 · telescopes trained on the comet
// par_sil_teeth · Cold wall · 512x168 · icicles on the battlements
// par_sil_castle · Across the gulf · 512x208 · Velscour above the frozen saddle
// par_sil_weather · Winter vane · 512x176 · frozen pointers above roof caps
// par_sil_comet · The visitor · 512x176 · cold dust trailing the nucleus
// par_sil_squall · Snow front · 512x176 · clouds piled over the mountain
import { strip } from './_parallax_kit.mjs';

export const ITEMS = [
  strip(
    'par_corridor',
    'Snow passage — the arcades disappear in drifts',
    200,
    'room',
    ({ masonry, W, T, S, each, arch, G, stars, box, I, fringe, dice, drift }) => {
      masonry(0, 0, W, T, S, 2, 42);
      each(4, (i) => {
        let x = 64 + i * 128;
        arch(x, 84, 48, 116, S, G[0]);
        stars(x - 42, 62, 4);
        box(x - 44, 48, 88, 7, I);
        fringe(x - 33, 53, 65, dice(8, 32));
      });
      drift(T, 95);
    },
  ),

  strip(
    'par_cistern',
    'Split cistern — a high tank has flooded the west bays',
    200,
    'room',
    ({ masonry, W, T, E, box, I, each, B, cascade, drift }) => {
      masonry(0, 0, W, T, E.hall, 1);
      box(203, 16, 183, 62, I);
      each(6, (i) => box(207 + i * 34, 8, 6, 78, B));
      cascade(204, 78, 122, 120);
      drift(T, 34);
    },
  ),

  strip(
    'par_degree',
    'Meridian court — sighting arm across a wall quadrant',
    240,
    'room',
    ({ masonry, W, T, S, scale, rod, B, ball, arch, post, I, fern }) => {
      masonry(0, 0, W, T, S, 2, 51);
      scale(118, 21, 193, 0, 1.57, 90);
      scale(118, 21, 171, 0, 1.57, 40);
      rod(118, 20, 268, 169, 7, B);
      ball(118, 21, 13, B);
      arch(419, 148, 29, 92);
      post(102, 0, 12, 239, I);
      fern(151, 226, 56);
    },
  ),

  strip('par_sil_dome', 'North cupola — double drum on the ridge', 220, 'mid', ({ dome, masonry, W, S, each, stars }) => {
    dome(192, 119, 82);
    dome(411, 166, 39);
    masonry(0, 181, W, 42, S, 1);
    each(5, (i) => stars(i * 100, 41, 5));
  }),

  strip('par_sil_moon', 'Hunter moon — use without obb_opening', 208, 'far', ({ moon, cloud, each, stars }) => {
    moon(322, 89, 71);
    cloud(293, 133, 190, 16);
    cloud(27, 194, 192, 34);
    each(4, (i) => stars(i * 125, 32, 4));
  }),

  strip(
    'par_sil_tubes',
    'Watch platforms — telescopes trained on the comet',
    176,
    'near',
    ({ each, post, T, S, telescope, box, W, I }) => {
      each(3, (i) => {
        let x = [85, 219, 391][i],
          y = [96, 121, 80][i];
        post(x, y, 12, T - y, S);
        telescope(x, y, 108 + i * 17, -0.34 - i * 0.2, 15);
      });
      box(0, 159, W, 20, I);
    },
  ),

  strip('par_sil_teeth', 'Cold wall — icicles on the battlements', 168, 'near', ({ masonry, W, S, each, box, fringe, dome }) => {
    masonry(0, 105, W, 65, S, 1);
    each(11, (i) => masonry(i * 46 + 12, 80, 25, 26, S, 2));
    box(0, 103, W, 9, S);
    fringe(0, 112, W, 31);
    dome(369, 82, 48);
  }),

  strip('par_sil_castle', 'Across the gulf — Velscour above the frozen saddle', 208, 'far', ({ castle, cloud }) => {
    castle(262, 161, 0.59);
    cloud(24, 181, 191, 12);
    cloud(370, 183, 147, 19);
  }),

  strip(
    'par_sil_weather',
    'Winter vane — frozen pointers above roof caps',
    176,
    'mid',
    ({ each, dome, post, I, rod, B, poly, ball, fringe }) => {
      each(3, (i) => {
        let x = [73, 222, 416][i],
          y = [88, 37, 65][i];
        dome(x, 172, 47);
        post(x, y, 4, 127 - y, I);
        rod(x - 40, y + 22, x + 33, y + 22, 4, B);
        poly(B[3], x - 44, y + 22, x - 25, y + 14, x - 25, y + 30);
        ball(x, y, 6, B);
        fringe(x + 5, y + 23, 25);
      });
    },
  ),

  strip(
    'par_sil_comet',
    'The visitor — cold dust trailing the nucleus',
    176,
    'far',
    ({ each, round, hash, px, Y, ball, F, cloud }) => {
      each(222, (i) => {
        let x = 348 - i,
          y = 51 + round(i * 0.28);
        each(2 + round(i * 0.14), (j) => {
          if (hash(x, j) > 0.15 + i / 300) px(x, y + j, Y[i > 105 ? 3 : 5]);
        });
      });
      ball(348, 51, 7, F);
      cloud(37, 163, 221, 29);
    },
  ),

  strip('par_sil_squall', 'Snow front — clouds piled over the mountain', 176, 'mid', ({ each, cloud, dice, poly, Y }) => {
    each(9, (i) => cloud(i * 61, dice(62, 158), dice(95, 215), dice(15, 47)));
    poly(Y[2], 0, 176, 178, 128, 259, 159, 393, 89, 512, 176);
  }),
];
