// Roster
// ex_oil · Shaft oil · 26x49 · narrow runs below a bearing
// ex_hand · Grease print · 27x30 · finger trails over a palm
// ex_dust · Swarf · 47x13 · curls under the cutting wheel
// ex_groove · Guide groove · 17x59 · polished chain scars
// ex_key · Winding scratches · 29x26 · arcs around a keyway
// ex_rust · Rusted screw · 30x22 · oxide in a lap
// ex_crack · Fractured pane · 43x41 · split from the glazing bar
// ex_smoke · Lamp smoke · 30x45 · soot up the wall
// ex_turns · Turns · 39x18 · knife cuts in groups
import { extra } from './_extras_kit.mjs';

export const ITEMS = [
  extra('ex_oil', 'Shaft oil — narrow runs below a bearing', 26, 49, 'decal', ({ oil }) => {
    oil(13, 1, 45);
  }),

  extra('ex_hand', 'Grease print — finger trails over a palm', 27, 30, 'decal', ({ disc, D, each, line }) => {
    disc(14, 14, 3, D[1]);
    each(4, (i) => line(11 + 2 * i, 13, 11 + 2 * i, 8 + (i % 2), D[1]));
    line(11, 15, 8, 12, D[1]);
    each(3, (i) => line(12 + i * 2, 16, 13 + i * 2, 19 + i, D[2]));
  }),

  extra('ex_dust', 'Swarf — curls under the cutting wheel', 47, 13, 'decal', ({ each, rim, dice, B }) => {
    each(15, (i) => rim(dice(4, 42), dice(5, 10), 2, B, 2, 1, 5, 1));
  }),

  extra('ex_groove', 'Guide groove — polished chain scars', 17, 59, 'decal', ({ each, box, S, line }) => {
    each(2, (i) => {
      box(4 + i * 7, 1, 4, 55, S, 1);
      each(6, (j) => line(6 + i * 7, j * 9, 6 + i * 7, j * 9 + 4, S[3]));
    });
  }),

  extra('ex_key', 'Winding scratches — arcs around a keyway', 29, 26, 'decal', ({ rim, B, I, lock }) => {
    rim(14, 13, 10, B, 2, 0.7, 3.9, 1);
    rim(14, 13, 7, I, 2, 3, 5.7);
    lock(14, 5);
  }),

  extra('ex_rust', 'Rusted screw — oxide in a lap', 30, 22, 'decal', ({ each, disc, dice, E, pin }) => {
    each(9, (i) => disc(dice(4, 25), dice(5, 17), 3, E.bark[dice(1, 3)]));
    pin(14, 9);
  }),

  extra('ex_crack', 'Fractured pane — split from the glazing bar', 43, 41, 'decal', ({ path, U, I, line, M }) => {
    path(U[3], 2, 6, 14, 12, 19, 25, 32, 31, 39, 40);
    path(I[1], 15, 12, 21, 4, 28, 1);
    line(18, 25, 6, 32, M[3]);
  }),

  extra('ex_smoke', 'Lamp smoke — soot up the wall', 30, 45, 'decal', ({ each, round, dice, line, D }) => {
    each(40, (i) => {
      let x = 9 + round(i / 4),
        w = dice(4, 8);
      line(x - w, i, x + w, i, D[1]);
      line(x - 3, i, x + 2, i, D[0]);
    });
  }),

  extra('ex_turns', 'Turns — knife cuts in groups', 39, 18, 'decal', ({ each, line, O }) => {
    each(3, (i) => {
      each(3, (j) => line(4 + i * 12 + j * 3, 4, 3 + i * 12 + j * 3, 13, O[3]));
      line(3 + i * 12, 6, 11 + i * 12, 11, O[1]);
    });
  }),
];
