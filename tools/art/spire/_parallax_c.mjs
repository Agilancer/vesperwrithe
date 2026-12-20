// Roster
// par_sil_needles · Spire needles · 512x216 · arches and finials across the sky
// par_sil_lightning · Forked lightning · 512x191 · broken steps down the sky
// par_sil_castle · Velscour below · 512x212 · the familiar Keep under the pinnacle
// par_sil_phobos · Far streets · 512x169 · crooked avenues of lights below
// par_sil_clouds · Cloud banks · 512x199 · scalloped rolls with a lit upper edge
// par_sil_belfry · Open bell tower · 512x231 · black bell in profile
// par_sil_teeth · Storm drain · 512x163 · gargoyles along the parapet
// par_sil_vanes · Gale standards · 512x185 · flame horns stitched into forked tails
// par_sil_rain · High rain · 512x192 · broken slanting sheets between towers
import { strip } from './_parallax_kit.mjs';

export const ITEMS = [
  strip('par_sil_needles', 'Spire needles — arches and finials across the sky', 216, 'near', ({ each, shard, T, rod, J, I }) => {
    each(4, (i) => {
      let x = 46 + i * 128,
        y = [12, 92, 59, 38][i];
      shard(x, y, 18, T - y);
      for (let d of [-1, 1]) {
        rod(x, y + 61, x + d * 65, T - 13, 10, J);
        rod(x, y + 91, x + d * 44, T, 6, I);
      }
    });
  }),

  strip('par_sil_lightning', 'Forked lightning — broken steps down the sky', 191, 'mid', ({ bolt }) => {
    bolt(335, 0, 17);
    bolt(108, 0, 16);
  }),

  strip('par_sil_castle', 'Velscour below — the familiar Keep under the pinnacle', 212, 'far', ({ castle }) => {
    castle(251, 184, 0.58);
  }),

  strip(
    'par_sil_phobos',
    'Far streets — crooked avenues of lights below',
    169,
    'far',
    ({ each, dice, box, T, D, shard, rect, round, sin, C }) => {
      each(60, (i) => {
        let x = i * 9,
          y = dice(100, 147);
        box(x, y, 13, T - y, D, 1);
        if (i % 4 === 1) shard(x + 5, y - 26, 4, 32);
      });
      each(7, (i) =>
        each(25, (j) => {
          let x = 59 * i + j * 6;
          rect(x, 158 - j + round(4 * sin(j * 0.4 + i)), 2, 2, C[5]);
        }),
      );
    },
  ),

  strip(
    'par_sil_clouds',
    'Cloud banks — scalloped rolls with a lit upper edge',
    199,
    'mid',
    ({ each, round, sin, dice, disc, C, rim, rect, T }) => {
      each(3, (j) => {
        each(19, (i) => {
          let x = i * 27,
            y = 91 + j * 49 + round(18 * sin(i * 0.6) + 7 * sin(i * 2.7)),
            r = dice(23, 39);
          disc(x, y, r, C[2 - (j % 2)]);
          rim(x, y, r, C, 3, 3.27, 5.62, 3);
          rect(x - r, y, r * 2, T - y, C[2 - (j % 2)]);
        });
      });
    },
  ),

  strip('par_sil_belfry', 'Open bell tower — black bell in profile', 231, 'near', ({ each, shard, T, pier, box, J, toll }) => {
    each(2, (i) => {
      let x = 128 + i * 249;
      shard(x, 9, 24, T - 9);
      pier(x, 80, 23, 151);
    });
    box(128, 54, 250, 17, J);
    toll(252, 69, 81);
    box(83, 222, 339, 9, J);
  }),

  strip(
    'par_sil_teeth',
    'Storm drain — gargoyles along the parapet',
    163,
    'near',
    ({ box, W, D, each, post, I, grotesque, shard }) => {
      box(0, 121, W, 42, D);
      each(5, (i) => {
        let x = i * 103 + 32;
        post(x, 87, 17, 55, I);
        if (i !== 2) grotesque(x, 77, 24);
        if (i !== 2 && i !== 4) shard(x, 17, 9, 63);
      });
    },
  ),

  strip(
    'par_sil_vanes',
    'Gale standards — flame horns stitched into forked tails',
    185,
    'mid',
    ({ each, post, T, I, shard, rod, J, round, sin, max, abs, px, D, horns, box }) => {
      each(3, (i) => {
        let x = 61 + 166 * i,
          y = [36, 55, 23][i];
        post(x, y, 4, T - y, I);
        shard(x, y - 16, 6, 22);
        rod(x, y + 100, x - 36, T, 6, J);
        each(85, (j) => {
          let b = round(sin(j / 13) * 3),
            h = round(22 * max(0, (j - 53) / 32));
          each(46, (k) => {
            if (abs(k - 23) >= h) px(x + 4 + j, y + 11 + b + k, k < 3 || k > 42 ? J[4] : D[1]);
          });
        });
        horns(x + 32, y + 35, 17, I);
        box(x - 4, y + 9, 8, 50, J);
      });
    },
  ),

  strip('par_sil_rain', 'High rain — broken slanting sheets between towers', 192, 'far', ({ each, dice, sin, px, floor, C }) => {
    each(135, (i) => {
      let x = dice(0, 511),
        y = dice(2, 171);
      if (sin(x / 43 + y / 90) > -0.43)
        each(dice(4, 20), (j) => {
          if (j % 5) px(x - floor(j / 3), y + j, C[2]);
        });
    });
  }),
];
