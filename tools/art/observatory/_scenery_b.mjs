// Roster
// sf_sundial · Snow dial · 45x54 · gnomon casts no shadow
// sf_wick · Hooded lantern · 23x34 · the wick has gone out
// sf_tools · Optics bench · 68x61 · hand glass and draw tubes
// sf_atlas · Atlas easel · 49x67 · the pole marked on slate
// sf_kettle · Travelling kettle · 37x33 · ice seals the spout
// sf_pail · Ice pail · 30x32 · chips for the lens maker
// sf_ash · Ash pan · 39x35 · a dead fire on bowed legs
// sf_urn · Split amphora · 36x51 · a blue fissure from the shoulder
// sf_upset · Overturned stool · 32x28 · one rung missing
// sf_hod · Coal hod · 32x34 · its shovel buried under ice
// sf_lenses · Lens crate · 53x33 · glass in straw partitions
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop('sf_sundial', 'Snow dial — gnomon casts no shadow', 45, 54, 'floor', ({ turn, S, box, B, poly, fringe }) => {
    turn(21, 18, S, [0, 14, 5, 6, 24, 7, 29, 14, 34, 14]);
    box(3, 15, 38, 5, B);
    poly(B[3], 12, 14, 28, 2, 28, 16);
    fringe(21, 19, 18, 8);
  }),

  prop('sf_wick', 'Hooded lantern — the wick has gone out', 23, 34, 'floor', ({ lantern, B, fringe }) => {
    lantern(11, 8, false, B);
    fringe(6, 12, 8);
  }),

  prop(
    'sf_tools',
    'Optics bench — hand glass and draw tubes',
    68,
    61,
    'floor',
    ({ stand, telescope, rim, B, rod, O, fringe }) => {
      stand(34, 24, 63, 35);
      telescope(41, 18, 31, 0, 6);
      rim(15, 12, 9, B);
      rod(17, 18, 23, 23, 3, O);
      fringe(21, 27, 32);
    },
  ),

  prop('sf_atlas', 'Atlas easel — the pole marked on slate', 49, 67, 'floor', ({ tripod, chart, box, O }) => {
    tripod(24, 27, 37, 18);
    chart(4, 3, 40, 32);
    box(2, 34, 45, 4, O);
  }),

  prop('sf_kettle', 'Travelling kettle — ice seals the spout', 37, 33, 'floor', ({ rim, I, rod, B, turn, fringe }) => {
    rim(20, 14, 11, I);
    rod(13, 23, 3, 13, 5, B);
    turn(20, 11, B, [0, 4, 3, 9, 9, 12, 18, 9, 20, 7]);
    fringe(3, 15, 5, 7);
  }),

  prop('sf_pail', 'Ice pail — chips for the lens maker', 30, 32, 'floor', ({ rim, I, shard, tub }) => {
    rim(15, 14, 12, I, 2);
    shard(7, 17, 14, 11);
    tub(15, 13, 11, 17);
  }),

  prop('sf_ash', 'Ash pan — a dead fire on bowed legs', 39, 35, 'floor', ({ tripod, I, turn, each, ball, dice, S, box }) => {
    tripod(19, 13, 19, 13, I);
    turn(19, 6, I, [0, 17, 3, 17, 12, 9]);
    each(6, (i) => ball(7 + i * 5, dice(5, 8), 3, S, 1));
    box(3, 9, 32, 3, I);
  }),

  prop(
    'sf_urn',
    'Split amphora — a blue fissure from the shoulder',
    36,
    51,
    'floor',
    ({ each, rim, B, turn, S, path, F, snow }) => {
      each(2, (i) => rim(8 + i * 20, 19, 7, B));
      turn(18, 6, S, [0, 8, 4, 6, 11, 12, 20, 14, 36, 5, 42, 9]);
      path(F[3], 20, 9, 15, 21, 20, 25, 17, 41);
      snow(10, 7, 17);
    },
  ),

  prop('sf_upset', 'Overturned stool — one rung missing', 32, 28, 'floor', ({ box, O, rod, snow }) => {
    box(4, 2, 6, 24, O);
    rod(9, 6, 27, 3, 4, O);
    rod(8, 21, 28, 24, 4, O);
    snow(5, 25, 16);
  }),

  prop('sf_hod', 'Coal hod — its shovel buried under ice', 32, 34, 'floor', ({ rod, O, shard, turn, I, box, B, pin }) => {
    rod(13, 22, 27, 4, 4, O);
    shard(6, 20, 17, 14);
    turn(15, 14, I, [0, 13, 3, 12, 14, 9, 18, 10]);
    box(5, 27, 21, 4, B);
    pin(18, 20);
  }),

  prop('sf_lenses', 'Lens crate — glass in straw partitions', 53, 33, 'floor', ({ each, ball, G, rim, B, box, O, snow }) => {
    each(3, (i) => {
      ball(11 + i * 15, 15, 9, G, 1);
      rim(11 + i * 15, 15, 9, B, 2);
    });
    box(2, 17, 49, 14, O);
    each(4, (i) => box(2 + i * 15, 11, 4, 20, O, 3));
    snow(5, 20, 14);
  }),
];
