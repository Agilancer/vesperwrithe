// Roster
// sf_rolls · Chart hamper · 34x45 · sealed rolls jut from the wicker
// sf_chair · Reader chair · 36x57 · frost on a slatted back
// sf_foot · Upholstered footrest · 32x19 · chilled blue wool
// sf_finder · Field glass · 64x59 · portable tripod and draw tube
// sf_earth · Pocket planet · 44x48 · latitude hoop on a low foot
// sf_ink · Inkstone · 29x23 · snapped pen in a frozen well
// sf_bank · Door drift · 67x24 · powder banked against the jamb
// sf_quarry · Harvest ice · 46x31 · blocks for the grinding lap
// sf_butt · Winter cask · 39x44 · the head has risen off the staves
// sf_case · Lens case · 41x31 · velvet lined and left open
// sf_noon · Pillar dial · 39x71 · travelling hour hand
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop(
    'sf_rolls',
    'Chart hamper — sealed rolls jut from the wicker',
    34,
    45,
    'floor',
    ({ each, rod, dice, E, tub, line, O, snow }) => {
      each(4, (i) => rod(11 + i * 4, 26, 6 + i * 7, dice(4, 14), 6, E.marble));
      tub(17, 23, 13, 20);
      each(3, (i) => line(8, 28 + i * 3, 26, 28 + i * 3, O[1]));
      snow(5, 24, 25);
    },
  ),

  prop('sf_chair', 'Reader chair — frost on a slatted back', 36, 57, 'floor', ({ stand, post, O, each, box, fern, snow }) => {
    stand(18, 34, 31, 21);
    post(6, 3, 3, 32, O);
    each(3, (i) => box(8, 7 + 7 * i, 19, 5, O));
    box(26, 5, 4, 31, O);
    fern(11, 33, 23);
    snow(3, 32, 30);
  }),

  prop('sf_foot', 'Upholstered footrest — chilled blue wool', 32, 19, 'floor', ({ stand, box, G, snow }) => {
    stand(16, 9, 27, 8);
    box(3, 4, 26, 7, G);
    snow(4, 6, 17);
  }),

  prop('sf_finder', 'Field glass — portable tripod and draw tube', 64, 59, 'floor', ({ tripod, telescope }) => {
    tripod(31, 23, 33, 16);
    telescope(31, 20, 54, -0.45, 8);
  }),

  prop('sf_earth', 'Pocket planet — latitude hoop on a low foot', 44, 48, 'floor', ({ post, B, globe }) => {
    post(22, 29, 6, 16, B);
    globe(22, 21, 9);
  }),

  prop('sf_ink', 'Inkstone — snapped pen in a frozen well', 29, 23, 'floor', ({ rod, O, turn, G, box, B, snow }) => {
    rod(16, 14, 24, 2, 3, O);
    turn(14, 8, G, [0, 5, 3, 4, 5, 8, 10, 8]);
    box(2, 18, 25, 4, B);
    snow(6, 11, 12);
  }),

  prop(
    'sf_bank',
    'Door drift — powder banked against the jamb',
    67,
    24,
    'floor',
    ({ each, round, min, vnoise, rect, N, sin }) => {
      each(60, (i) => {
        let d = round(min(1, i / 12, (60 - i) / 32) * (9 + vnoise(i / 7, 2) * 12));
        rect(i + 3, 22 - d, 1, d, (x, y) => N[y < 2 ? 4 : y < 4 + sin(i * 0.43) * 2 ? 3 : y < 9 ? 2 : 1]);
      });
    },
  ),

  prop('sf_quarry', 'Harvest ice — blocks for the grinding lap', 46, 31, 'floor', ({ box, F, path, N, snow }) => {
    box(2, 14, 26, 15, F);
    box(28, 16, 16, 13, F);
    box(12, 3, 21, 12, F);
    path(N[4], 30, 3, 22, 10, 25, 10, 19, 14);
    snow(2, 16, 13);
  }),

  prop(
    'sf_butt',
    'Winter cask — the head has risen off the staves',
    39,
    44,
    'floor',
    ({ turn, O, each, box, I, shard, rod, fern }) => {
      turn(19, 7, O, [0, 14, 16, 17, 23, 17, 35, 14]);
      each(3, (i) => box(3, 9 + i * 13, 33, 4, I));
      shard(8, 10, 16, 8);
      rod(15, 9, 34, 4, 4, O);
      fern(13, 36, 16);
    },
  ),

  prop('sf_case', 'Lens case — velvet lined and left open', 41, 31, 'floor', ({ box, O, G, rim, I, each, ball, F }) => {
    box(3, 2, 35, 21, O);
    box(6, 5, 29, 15, G, 1);
    rim(21, 13, 8, I);
    box(2, 21, 37, 8, O);
    each(3, (i) => ball(9 + i * 11, 22, 4, F, 1));
  }),

  prop('sf_noon', 'Pillar dial — travelling hour hand', 39, 71, 'floor', ({ post, S, clock, snow }) => {
    post(19, 32, 6, 36, S);
    clock(19, 19, 16);
    snow(10, 67, 20);
  }),
];
