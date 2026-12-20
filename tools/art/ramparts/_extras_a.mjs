// Roster
// ex_burn · Blast fan · 84x54 · a single glaze scar
// ex_rake · Raking talons · 57x62 · three parallel fractures
// ex_oxide · Oxide islands · 28x22 · chalk on lead
// ex_runs · Storm trails · 47x58 · tracks from a coping
// ex_rift · Heave · 36x44 · frost through mortar
// ex_lime · Lime streak · 23x30 · under a roost
// ex_smoke · Soot · 40x47 · a narrow plume above the lamp
// ex_wind · Wind shadow · 65x21 · scoured stone on the lee side
// ex_char · Char grains · 57x28 · scorch follows the wood
// ex_rust · Staple bleed · 24x40 · oxide under both pins
// ex_portal · Postern arch · 77x121 · pointed crown with an open threshold
// ex_drip · Drip course · 69x18 · a groove cut under the coping
import { extra } from './_extras_kit.mjs';

export const ITEMS = [
  extra('ex_burn', 'Blast fan — a single glaze scar', 84, 54, 'decal', ({ scorch }) => {
    scorch(43, 52, 36);
  }),

  extra('ex_rake', 'Raking talons — three parallel fractures', 57, 62, 'decal', ({ claw }) => {
    claw(32, 2, 49);
  }),

  extra('ex_oxide', 'Oxide islands — chalk on lead', 28, 22, 'decal', ({ each, dice, rect, L, line, Z }) => {
    each(11, (i) => {
      let x = dice(3, 21),
        y = dice(4, 17);
      rect(x, y, 5, 3, L[3]);
      line(x, y, x + 3, y - 1, Z.bone[0]);
    });
  }),

  extra('ex_runs', 'Storm trails — tracks from a coping', 47, 58, 'decal', ({ each, dice, rect, D, line, C }) => {
    each(7, (i) => {
      let x = dice(2, 41);
      rect(x, 1, dice(2, 4), dice(15, 53), D[1]);
      line(x + 1, 2, x + 1, dice(10, 30), C[2]);
    });
  }),

  extra('ex_rift', 'Heave — frost through mortar', 36, 44, 'decal', ({ path, D, L }) => {
    path(D[0], 4, 1, 11, 16, 23, 17, 18, 22, 28, 39);
    path(L[3], 6, 1, 13, 15, 26, 16, 20, 23, 30, 39);
  }),

  extra('ex_lime', 'Lime streak — under a roost', 23, 30, 'decal', ({ each, dice, rect, E, S }) => {
    each(4, (i) => {
      let x = dice(3, 17);
      rect(x, 3, 4, dice(4, 19), E.marble[2]);
      rect(x + 2, 3, 3, 5, S[4]);
    });
  }),

  extra('ex_smoke', 'Soot — a narrow plume above the lamp', 40, 47, 'decal', ({ each, round, sin, dice, line, D, K }) => {
    each(43, (i) => {
      let x = 9 + round(i * 0.39 + sin(i / 6) * 3),
        w = round(2 + sin(i / 18) * dice(4, 10));
      line(x - w, i + 2, x + w, i + 2, D[1]);
      line(x - w * 0.6, i + 2, x + w * 0.6, i + 2, K[i > 25 ? 0 : 1]);
    });
  }),

  extra('ex_wind', 'Wind shadow — scoured stone on the lee side', 65, 21, 'decal', ({ each, line, dice, S }) => {
    each(8, (i) => line(dice(1, 35), i * 2 + 6, dice(47, 62), i * 2 + 1, S[(i % 2) + 1]));
  }),

  extra('ex_char', 'Char grains — scorch follows the wood', 57, 28, 'decal', ({ each, rect, dice, K }) => {
    each(10, (i) => rect(dice(1, 29), dice(2, 22), dice(8, 26), 2, K[i % 2]));
  }),

  extra('ex_rust', 'Staple bleed — oxide under both pins', 24, 40, 'decal', ({ each, rect, dice, K, line, O, pin }) => {
    each(2, (i) => {
      let x = 6 + 12 * i;
      rect(x, 6, 3, dice(16, 32), K[2]);
      line(x + 1, 10, x - 2, 25, O[2]);
      pin(x, 5);
    });
  }),

  extra(
    'ex_portal',
    'Postern arch — pointed crown with an open threshold',
    77,
    121,
    'floor',
    ({ each, box, S, round, cos, line }) => {
      each(2, (i) => {
        let x = 9 + 58 * i;
        box(x - 5, 44, 11, 75, S);
        box(x - 7, 39, 15, 9, S);
        each(40, (j) => {
          let u = x + (i ? -1 : 1) * round(30 * (1 - cos((j / 39) * 1.57)));
          line(u - 6, 42 - j, u + 6, 42 - j, S[1]);
          line(u - 4, 42 - j, u + 4, 42 - j, S[2]);
          line(u + 3, 42 - j, u + 5, 42 - j, S[4]);
        });
        each(5, (b) => {
          let j = b * 7,
            u = x + (i ? -1 : 1) * round(30 * (1 - cos((j / 39) * 1.57)));
          line(u - 5, 42 - j + (i ? 0 : 4), u + 5, 42 - j + (i ? 4 : 0), S[0]);
        });
        each(5, (j) => box(x - 6, 46 + 14 * j, 13, 14, S));
      });
      box(32, 3, 13, 15, S, 3);
    },
  ),

  extra('ex_drip', 'Drip course — a groove cut under the coping', 69, 18, 'wall', ({ box, S, line, I }) => {
    box(2, 2, 65, 9, S, 3);
    box(6, 11, 57, 5, S);
    line(10, 12, 54, 12, I[0]);
  }),
];
