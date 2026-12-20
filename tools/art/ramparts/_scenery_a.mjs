// Roster
// sf_shot · Drop stones · 43x27 · graded by hand
// sf_pitch · Pitch jar · 32x29 · tar around a narrow lip
// sf_sand · Sand pail · 31x29 · emergency fill at the rim
// sf_beater · Fire flap · 27x66 · stitched leather on a switch
// sf_bills · Bill rack · 51x82 · hooks above a braced rail
// sf_bolts · Bolt box · 36x34 · quills above the slats
// sf_reserve · Ready shield · 46x41 · leaned at a merlon
// sf_cap · Broken coping · 37x18 · torn off the breastwork
// sf_char · Charred joist · 61x24 · burnt through at the end
// sf_spear · Split spear · 55x19 · blade still in its socket
// sf_lanyard · Watch colours · 71x99 · torn bell pennant lashed to a weighted pole
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop('sf_shot', 'Drop stones — graded by hand', 43, 27, 'floor', ({ each, ball, S, dice }) => {
    each(3, (j) => each(4 - j, (i) => ball(7 + j * 5 + i * 10, 21 - j * 8, 4, S, dice(1, 3))));
  }),

  prop('sf_pitch', 'Pitch jar — tar around a narrow lip', 32, 29, 'floor', ({ turn, K, box, I, path, D }) => {
    turn(16, 3, K, [0, 8, 4, 6, 10, 13, 16, 13, 24, 9]);
    box(7, 4, 18, 4, I);
    path(D[0], 16, 6, 18, 10, 18, 18);
  }),

  prop('sf_sand', 'Sand pail — emergency fill at the rim', 31, 29, 'floor', ({ rim, I, tub, L, box, E }) => {
    rim(15, 13, 11, I);
    tub(15, 12, 12, 15, L);
    box(6, 10, 19, 3, E.earth, 3);
  }),

  prop('sf_beater', 'Fire flap — stitched leather on a switch', 27, 66, 'floor', ({ rod, O, poly, K, lash, line }) => {
    rod(24, 3, 10, 48, 4, O);
    poly(K[2], 6, 41, 18, 44, 14, 64, 2, 63);
    lash(12, 44);
    line(8, 50, 6, 61, K[3]);
  }),

  prop('sf_bills', 'Bill rack — hooks above a braced rail', 51, 82, 'floor', ({ stand, each, rod, O, poly, I, path, L, box }) => {
    stand(26, 41, 46, 39);
    each(3, (i) => {
      let x = 10 + i * 15;
      rod(x, 12, x, 77, 3, O);
      poly(
        I[3],
        x - 2,
        17,
        x - 2,
        10,
        x - 5,
        8,
        x - 2,
        8,
        x + 1,
        2,
        x + 5,
        5,
        x + 6,
        10,
        x + 4,
        13,
        x + 3,
        8,
        x + 1,
        10,
        x + 2,
        16,
      );
      path(L[4], x + 1, 2, x + 5, 5, x + 6, 10);
      box(x - 2, 14, 5, 6, I);
    });
    box(4, 71, 43, 8, O);
    box(5, 36, 42, 5, I);
  }),

  prop('sf_bolts', 'Bolt box — quills above the slats', 36, 34, 'floor', ({ each, dice, rod, O, box, L, plank, I }) => {
    each(6, (i) => {
      let x = 5 + i * 5,
        y = dice(2, 8);
      rod(x, y, x, 24, 2, O);
      box(x - 1, y, 4, 8, L);
    });
    each(3, (i) => plank(3, 15 + i * 5, 30, 6));
    box(5, 14, 5, 18, I);
  }),

  prop('sf_reserve', 'Ready shield — leaned at a merlon', 46, 41, 'floor', ({ rubble, box, S, shield }) => {
    rubble(4, 8, 25, 31, false);
    box(2, 5, 30, 6, S);
    shield(31, 14);
  }),

  prop('sf_cap', 'Broken coping — torn off the breastwork', 37, 18, 'floor', ({ box, S, path, D }) => {
    box(3, 4, 29, 12, S);
    box(5, 2, 29, 6, S, 3);
    path(D[0], 24, 3, 18, 11, 20, 14);
  }),

  prop('sf_char', 'Charred joist — burnt through at the end', 61, 24, 'floor', ({ rod, K, box, I, pin }) => {
    rod(7, 17, 54, 10, 10, K);
    box(16, 10, 7, 12, I);
    rod(28, 17, 55, 20, 5, K, 1);
    pin(19, 13);
  }),

  prop('sf_spear', 'Split spear — blade still in its socket', 55, 19, 'floor', ({ rod, O, poly, I, box, K }) => {
    rod(6, 14, 35, 7, 4, O);
    poly(I[3], 31, 5, 53, 3, 33, 11);
    box(31, 5, 5, 7, I);
    rod(23, 16, 48, 13, 3, K);
  }),

  prop(
    'sf_lanyard',
    'Watch colours — torn bell pennant lashed to a weighted pole',
    71,
    99,
    'floor',
    ({ post, O, ball, I, box, S, lash, colours }) => {
      post(14, 7, 4, 87, O);
      ball(14, 7, 5, I);
      box(2, 90, 26, 7, S);
      lash(14, 15);
      lash(14, 36);
      colours(19, 13, 49, 26, 13);
    },
  ),
];
