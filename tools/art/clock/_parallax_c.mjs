// Roster
// par_sil_tower · High clock · 512x232 · stone lantern above the roofs
// par_sil_gears · The black train · 512x192 · an interlocking wheel screen
// par_sil_loft · Bell loft · 512x184 · the open belfry in profile
// par_sil_roofs · Lower roofs · 512x168 · chimney pots and rolled lead
// par_sil_castle · Across the gorge · 512x232 · the spire behind the belfry
// par_sil_cocks · Bell weather · 512x176 · balance vanes over pitched roofs
// par_sil_pendula · Far pit · 512x224 · three captured phases of the swing
// par_sil_moon · Moon behind the face · 512x216 · one break in the clouds
// par_sil_city · Phobos · 512x160 · lamps among the low eaves
import { strip } from './_parallax_kit.mjs';

export const ITEMS = [
  strip('par_sil_tower', 'High clock — stone lantern above the roofs', 232, 'mid', ({ masonry, S, poly, I, dial, W }) => {
    masonry(163, 82, 144, 150, S);
    poly(I[3], 146, 86, 235, 8, 325, 86);
    dial(235, 149, 58, false);
    masonry(0, 213, W, 22, S, 1);
  }),

  strip('par_sil_gears', 'The black train — an interlocking wheel screen', 192, 'near', ({ box, W, I, each, gear, post }) => {
    box(0, 93, W, 13, I);
    each(4, (i) => {
      let x = [86, 208, 308, 438][i];
      gear(x, 99, [71, 51, 49, 81][i], I, (i % 2) * 0.5);
      post(x, 96, 6, 96, I);
    });
  }),

  strip('par_sil_loft', 'Bell loft — the open belfry in profile', 184, 'near', ({ each, hour, box, W, O }) => {
    each(3, (i) => hour([91, 260, 419][i], [26, 63, 73][i], [39, 29, 24][i]));
    box(0, 145, W, 39, O);
  }),

  strip('par_sil_roofs', 'Lower roofs — chimney pots and rolled lead', 168, 'mid', ({ each, dice, box, T, S, poly, I }) => {
    each(7, (i) => {
      let x = i * 77,
        y = dice(62, 126);
      box(x, y, 82, T - y, S);
      poly(I[2], x - 5, y, x + 32, y - dice(24, 54), x + 86, y);
      box(x + 12, y - 37, 10, 38, I);
    });
  }),

  strip('par_sil_castle', 'Across the gorge — the spire behind the belfry', 232, 'far', ({ castle, cloud }) => {
    castle(249, 175, 0.66);
    cloud(20, 191, 165, 16);
  }),

  strip(
    'par_sil_cocks',
    'Bell weather — balance vanes over pitched roofs',
    176,
    'mid',
    ({ each, post, T, I, rod, poly, B, ball }) => {
      each(3, (i) => {
        let x = [66, 219, 418][i],
          y = [48, 70, 40][i];
        post(x, y, 4, T - y, I);
        rod(x - 31, y + 12, x + 37, y + 12, 4, I);
        poly(
          B[2],
          x - 16,
          y - 4,
          x - 46,
          y - 31,
          x - 19,
          y - 24,
          x - 39,
          y - 35,
          x - 17,
          y - 30,
          x - 9,
          y - 16,
          x + 9,
          y - 13,
          x + 12,
          y - 27,
          x + 17,
          y - 33,
          x + 19,
          y - 28,
          x + 25,
          y - 34,
          x + 26,
          y - 26,
          x + 34,
          y - 22,
          x + 24,
          y - 20,
          x + 20,
          y - 4,
          x + 8,
          y + 4,
          x - 5,
          y + 4,
        );
        ball(x - 2, y - 6, 8, I);
        poly(I[2], x - 80, T, x, y + 61, x + 84, T);
      });
    },
  ),

  strip('par_sil_pendula', 'Far pit — three captured phases of the swing', 224, 'near', ({ box, W, I, each, rod, B, ball }) => {
    box(0, 22, W, 12, I);
    each(3, (i) => {
      let x = [82, 225, 426][i],
        u = x + [38, 4, -54][i];
      rod(x, 26, u, 178, 6, B);
      ball(u, 179, 25, B);
      ball(x, 29, 9, I);
    });
  }),

  strip(
    'par_sil_moon',
    'Moon behind the face — one break in the clouds',
    216,
    'far',
    ({ moon, rim, I, each, rod, sin, tau, cos, cloud }) => {
      moon(306, 99, 74);
      rim(266, 109, 101, I, 9);
      each(12, (i) => rod(266, 109, 266 + 96 * sin((tau * i) / 12), 109 + 96 * cos((tau * i) / 12), 4, I));
      cloud(46, 168, 186, 21);
    },
  ),

  strip('par_sil_city', 'Phobos — lamps among the low eaves', 160, 'far', ({ each, dice, box, T, S, poly, I, rect, B }) => {
    each(5, (j) =>
      each(18, (i) => {
        let x = i * 29 + dice(-9, 9),
          y = 46 + j * 25 + dice(-15, 12),
          w = dice(10, 28);
        box(x, y, w, T - y, S, 1);
        poly(I[3], x - 2, y, x + 4, y - 10, x + w + 6, y - 10, x + w, y);
        each(dice(0, 4), (a) => rect(x + dice(2, w - 4), y + dice(2, 13), 2, 3, B[4]));
      }),
    );
  }),
];
