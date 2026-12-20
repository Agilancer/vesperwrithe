// Roster
// par_under · Store vaults · 512x176 · pitch barrels behind the arcade
// par_lead · Plumber loft · 512x184 · lead rolls and a repair scaffold
// par_watch · Watch rest · 512x211 · iron shutters beside the stair
// par_sil_wall · Curtain beyond · 512x196 · offset leads and merlons
// par_sil_phobos · City below · 512x192 · narrow lamps under broken rooflines
// par_sil_castle · Gulf of roofs · 512x218 · the Keep beyond
// par_sil_weather · Weather front · 512x176 · moonlit cloud banks
// par_sil_vane · Vane forest · 512x170 · metal arrows above the sentries
// par_sil_poles · Lightning conductors · 512x184 · forks above the storm parapet
// par_sil_peaks · The wind gap · 512x208 · ridges beyond Phobos
// par_sil_moon · Storm moon · 512x224 · a single disc above the pass
import { strip } from './_parallax_kit.mjs';

export const ITEMS = [
  strip(
    'par_under',
    'Store vaults — pitch barrels behind the arcade',
    176,
    'room',
    ({ rubble, W, T, each, arch, turn, O, box, I }) => {
      rubble(0, 0, W, T);
      each(3, (i) => {
        let x = 81 + i * 170;
        arch(x, 79, 66, 97);
        each(i + 1, (j) => {
          let u = x - 39 + j * 37;
          turn(u, 135, O, [0, 15, 19, 18, 40, 15]);
          box(u - 17, 141, 34, 5, I);
          box(u - 17, 164, 34, 5, I);
        });
      });
    },
  ),

  strip(
    'par_lead',
    'Plumber loft — lead rolls and a repair scaffold',
    184,
    'room',
    ({ each, lead, post, O, box, lash, claw }) => {
      each(13, (i) => lead(i * 40 - 5, 0, 40, 184));
      each(3, (i) => post(41 + i * 133, 12, 6, 168, O));
      box(8, 98, 358, 10, O);
      each(3, (i) => lash(41 + i * 133, 104));
      claw(396, 67);
    },
  ),

  strip(
    'par_watch',
    'Watch rest — iron shutters beside the stair',
    211,
    'room',
    ({ rubble, W, T, shutter, arch, stand, turf }) => {
      rubble(0, 0, W, T);
      shutter(28, 51, 65, 78);
      arch(243, 132, 29, 79);
      shutter(360, 39, 95, 93);
      stand(102, 176, 132, 34);
      turf(303, 210, 143, 12);
    },
  ),

  strip('par_sil_wall', 'Curtain beyond — offset leads and merlons', 196, 'near', ({ rubble, W, battlement, tower }) => {
    rubble(0, 139, W, 57);
    battlement(0, 140, W);
    tower(134, 98, 45, 78);
    tower(324, 122, 32);
    tower(434, 92, 50, 43);
  }),

  strip(
    'par_sil_phobos',
    'City below — narrow lamps under broken rooflines',
    192,
    'far',
    ({ each, dice, box, T, S, poly, D, rect, B }) => {
      each(24, (i) => {
        let x = i * 22,
          y = dice(69, 149);
        box(x, y, 26, T - y, S, 1);
        poly(D[1], x - 3, y, x + 11, y - dice(9, 37), x + 29, y);
        if (i % 3) each(3, (j) => rect(x + 4 + j * 6, y + 8 + (i % 2) * 9, 3, 5, B[4]));
      });
    },
  ),

  strip('par_sil_castle', 'Gulf of roofs — the Keep beyond', 218, 'far', ({ castle, cloud }) => {
    castle(273, 172, 0.62);
    cloud(11, 179, 124, 11);
    cloud(341, 203, 179, 14);
  }),

  strip('par_sil_weather', 'Weather front — moonlit cloud banks', 176, 'mid', ({ each, cloud, dice }) => {
    each(9, (i) => cloud(i * 71, dice(63, 151), dice(84, 196), dice(19, 39)));
  }),

  strip('par_sil_vane', 'Vane forest — metal arrows above the sentries', 170, 'near', ({ each, tower, vane }) => {
    each(3, (i) => {
      let x = [82, 263, 398][i],
        y = [52, 17, 68][i];
      tower(x, y + 81, 44, 46);
      vane(x, y);
    });
  }),

  strip(
    'par_sil_poles',
    'Lightning conductors — forks above the storm parapet',
    184,
    'mid',
    ({ box, W, S, each, post, I, rod, ball, B, path, C, lash }) => {
      box(0, 143, W, 43, S);
      each(4, (i) => {
        let x = [64, 137, 263, 380][i],
          y = [46, 73, 16, 48][i];
        post(x, y, 4, 150 - y, I);
        rod(x, y + 14, x - 12, y - 9, 4, I);
        rod(x, y + 11, x + 6, y - 14, 3, I);
        ball(x, y, 6, B);
        path(C[3], x, y + 11, x - 13, y + 42, x - 29, y + 54, x - 34, y + 73);
        lash(x, y + 22);
      });
    },
  ),

  strip(
    'par_sil_peaks',
    'The wind gap — ridges beyond Phobos',
    208,
    'far',
    ({ each, W, round, sin, tau, cos, line, T, Y, C, cloud }) => {
      each(W, (i) => {
        let y = round(87 + 42 * sin((tau * i) / 512) + 27 * cos((tau * i) / 128) + 6 * sin((tau * i) / 32));
        line(i, y, i, T, Y[2]);
        line(i, y, i, y + round(7 + 6 * sin(i / 8)), C[2]);
      });
      cloud(48, 137, 237, 24);
    },
  ),

  strip('par_sil_moon', 'Storm moon — a single disc above the pass', 224, 'far', ({ moon, cloud }) => {
    moon(350, 88, 73);
    cloud(270, 109, 217, 18);
    cloud(6, 157, 219, 32);
    cloud(187, 204, 228, 23);
  }),
];
