// Roster
// sf_plumb · Plumb standard · 32x58 · bob over a brass shoe
// sf_wind · Anemometer · 45x80 · jammed pair of cups
// sf_pressure · Mercury stand · 27x66 · reservoir below a glass tube
// sf_trunk · Expedition trunk · 53x31 · buried straps over split slats
// sf_coil · Hauling rope · 44x27 · frozen into coils
// sf_needle · Ice chimney · 24x53 · a fractured prism
// sf_split · Ruptured locker · 48x36 · frost lifts the broken lid
// sf_survey · Theodolite · 45x62 · brass standards and sight
// sf_stove · Watch stove · 39x75 · the flue is plugged
// sf_tongs · Glass pincers · 25x41 · upright in a copper rest
// sf_sledge · Optics sledge · 63x26 · curved runners under tie bars
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop('sf_plumb', 'Plumb standard — bob over a brass shoe', 32, 58, 'floor', ({ post, O, box, B, line, I, turn }) => {
    post(8, 7, 4, 45, O);
    box(3, 3, 26, 6, B);
    line(23, 8, 23, 38, I[3]);
    turn(23, 37, B, [0, 2, 3, 5, 10, 1]);
    box(2, 51, 28, 5, O);
  }),

  prop('sf_wind', 'Anemometer — jammed pair of cups', 45, 80, 'floor', ({ tripod, rod, B, each, box, I, ball, fringe }) => {
    tripod(22, 34, 43, 17);
    rod(22, 36, 22, 4, 4, B);
    each(2, (i) => {
      let y = 8 + i * 13;
      box(6, y, 33, 3, I);
      ball(8 + i * 28, y, 5, B);
    });
    fringe(18, 22, 18);
  }),

  prop(
    'sf_pressure',
    'Mercury stand — reservoir below a glass tube',
    27,
    66,
    'floor',
    ({ box, O, G, line, S, each, B, ball, I }) => {
      box(5, 5, 17, 55, O);
      box(9, 8, 8, 45, G);
      line(12, 24, 12, 54, S[4]);
      each(9, (i) => line(15, 11 + i * 4, 19, 11 + i * 4, B[3]));
      ball(13, 54, 7, I);
      box(2, 60, 23, 4, B);
    },
  ),

  prop('sf_trunk', 'Expedition trunk — buried straps over split slats', 53, 31, 'floor', ({ each, box, O, I, snow, fringe }) => {
    each(4, (i) => box(2, 8 + i * 5, 49, 6, O));
    each(2, (i) => box(10 + i * 28, 5, 5, 24, I));
    snow(2, 12, 49, 11);
    fringe(31, 12, 20);
  }),

  prop('sf_coil', 'Hauling rope — frozen into coils', 44, 27, 'floor', ({ each, rim, O, rod, snow }) => {
    each(4, (i) => rim(14 + i * 5, 14, 10, O, 3));
    rod(6, 21, 40, 24, 4, O);
    snow(8, 9, 23);
  }),

  prop('sf_needle', 'Ice chimney — a fractured prism', 24, 53, 'floor', ({ shard }) => {
    shard(5, 51, 14, 48);
    shard(2, 51, 9, 20);
    shard(11, 51, 11, 15);
  }),

  prop('sf_split', 'Ruptured locker — frost lifts the broken lid', 48, 36, 'floor', ({ box, O, shard, rod, I, pin }) => {
    box(3, 18, 41, 16, O);
    shard(12, 33, 21, 28);
    rod(3, 17, 22, 5, 6, O);
    rod(30, 14, 44, 18, 5, I);
    pin(8, 26);
  }),

  prop('sf_survey', 'Theodolite — brass standards and sight', 45, 62, 'floor', ({ tripod, post, B, telescope, box }) => {
    tripod(22, 26, 33, 17);
    post(22, 11, 4, 14, B);
    telescope(22, 11, 32, -0.19, 6);
    box(9, 19, 27, 4, B);
  }),

  prop('sf_stove', 'Watch stove — the flue is plugged', 39, 75, 'floor', ({ post, I, stand, turn, box, D, pin, B, snow }) => {
    post(24, 4, 6, 31, I);
    stand(19, 61, 29, 11, I);
    turn(19, 31, I, [0, 13, 5, 16, 29, 16, 33, 12]);
    box(10, 39, 19, 16, D);
    pin(24, 46, B);
    snow(17, 6, 14);
  }),

  prop('sf_tongs', 'Glass pincers — upright in a copper rest', 25, 41, 'floor', ({ rod, I, ball, B, tub }) => {
    rod(8, 3, 4, 9, 3, I);
    rod(16, 3, 20, 9, 3, I);
    rod(4, 9, 19, 32, 3, I);
    rod(20, 9, 5, 32, 3, I);
    ball(12, 21, 3, B);
    tub(12, 27, 9, 12, B);
  }),

  prop('sf_sledge', 'Optics sledge — curved runners under tie bars', 63, 26, 'floor', ({ rim, I, box, stand, O, B, snow }) => {
    rim(12, 13, 10, I, 4, 1.57, 4.7);
    box(12, 20, 48, 4, I);
    stand(34, 10, 49, 11, O);
    box(19, 5, 28, 5, B);
    snow(16, 7, 28);
  }),
];
