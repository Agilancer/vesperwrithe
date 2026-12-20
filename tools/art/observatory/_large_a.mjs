// Roster
// lg_transit · Twin pier transit · 148x119 · a brass trunnion locked in ice
// lg_desk · Last calculations · 119x80 · frozen ink beside a dead lamp
// lg_chair · Climbing chair · 73x101 · crank raises the seat on a toothed rail
// lg_clepsydra · Frozen hours · 80x112 · the measuring cup has burst
// lg_sextant · Reading sextant · 83x94 · index mirror and locking screw
// lg_brazier · Last watch · 77x78 · ash and an icebound kettle
// lg_atlas · The navigator · 72x81 · tabletop globe in a braced frame
// lg_lathe · Grinding lap · 142x84 · treadle and crank under a wet wheel
// lg_regulator · Sidereal regulator · 67x152 · stopped behind cracked blue glass
import { show } from './_large_kit.mjs';

export const ITEMS = [
  show(
    'lg_transit',
    'Twin pier transit — a brass trunnion locked in ice',
    148,
    119,
    'floor',
    ({ each, turn, S, box, B, pin, scale, I, telescope, fringe, snow, fern }) => {
      each(2, (i) => {
        let x = 46 + 54 * i;
        turn(x, 54, S, [0, 14, 5, 14, 9, 9, 50, 12, 55, 16, 62, 16]);
        box(x - 11, 42, 22, 13, B);
        pin(x, 51);
      });
      scale(73, 49, 45, 0.02, 3.13, 44);
      box(32, 45, 82, 8, I);
      telescope(73, 47, 119, -0.57, 14);
      fringe(28, 78, 14);
      snow(28, 113, 88);
      fern(86, 104, 26);
    },
  ),

  show(
    'lg_desk',
    'Last calculations — frozen ink beside a dead lamp',
    119,
    80,
    'floor',
    ({ stand, box, O, each, pin, B, chart, rod, E, lantern, turn, G, snow, fringe }) => {
      stand(59, 42, 110, 35);
      box(7, 44, 101, 10, O);
      each(3, (i) => {
        box(10 + i * 32, 45, 30, 8, O);
        pin(23 + i * 32, 49, B);
      });
      chart(28, 6, 48, 33);
      rod(34, 37, 68, 34, 5, E.marble);
      lantern(94, 15, false, B);
      turn(17, 28, G, [0, 4, 3, 4, 5, 7, 11, 7]);
      rod(17, 32, 9, 16, 2, O);
      snow(4, 43, 88);
      fringe(49, 53, 47);
    },
  ),

  show(
    'lg_chair',
    'Climbing chair — crank raises the seat on a toothed rail',
    73,
    101,
    'floor',
    ({ each, wheel, I, box, O, post, B, rod, G, pin, fern, fringe }) => {
      each(2, (i) => wheel(13 + 46 * i, 89, 9, I));
      box(4, 79, 64, 8, O);
      post(19, 6, 6, 78, I);
      each(15, (i) => box(24, 7 + i * 5, 6, 4, B));
      rod(18, 17, 8, 82, 6, O);
      box(21, 51, 32, 8, O);
      box(28, 48, 27, 6, G);
      rod(23, 59, 49, 71, 4, I);
      box(42, 70, 21, 4, O);
      wheel(25, 57, 10, B);
      pin(28, 54);
      fern(13, 46, 25);
      fringe(38, 53, 13);
    },
  ),

  show(
    'lg_clepsydra',
    'Frozen hours — the measuring cup has burst',
    80,
    112,
    'floor',
    ({ post, O, box, tub, B, turn, I, fringe, G, each, shard, snow }) => {
      post(16, 9, 5, 98, O);
      box(7, 9, 63, 6, O);
      tub(46, 13, 21, 28, B);
      turn(46, 40, I, [0, 5, 6, 2, 11, 2]);
      fringe(41, 49, 9, 27);
      box(3, 100, 73, 9, O);
      tub(44, 71, 24, 30, G);
      each(6, (i) => box(26, 75 + i * 4, 9, 2, B));
      shard(38, 100, 19, 42);
      shard(55, 104, 20, 25);
      snow(22, 105, 50, 10);
    },
  ),

  show(
    'lg_sextant',
    'Reading sextant — index mirror and locking screw',
    83,
    94,
    'floor',
    ({ tripod, I, scale, rod, B, A, ball, box, telescope, pin }) => {
      tripod(42, 49, 42, 24, I);
      scale(58, 9, 59, 1.43, 2.71, 42);
      rod(58, 9, 5, 34, 5, B);
      rod(58, 9, 66, 67, 5, B);
      rod(58, 9, 28, 64, 4, A);
      rod(17, 28, 42, 50, 4, I);
      ball(58, 9, 6, B);
      box(24, 57, 9, 9, I);
      telescope(31, 21, 36, -0.4, 7);
      pin(43, 48);
    },
  ),

  show(
    'lg_brazier',
    'Last watch — ash and an icebound kettle',
    77,
    78,
    'floor',
    ({ tripod, I, turn, each, ball, dice, S, rim, B, rod, box, fringe, fern }) => {
      tripod(38, 43, 32, 28, I);
      turn(38, 32, I, [0, 32, 6, 32, 19, 19, 22, 18]);
      each(9, (i) => ball(12 + 6 * i, dice(30, 34), 4, S, 1));
      rim(41, 16, 13, B);
      rod(33, 28, 16, 13, 6, B);
      turn(41, 11, B, [0, 5, 4, 10, 10, 15, 19, 13, 22, 10]);
      box(5, 34, 66, 5, I);
      fringe(6, 38, 41, 14);
      fern(51, 67, 22);
    },
  ),

  show(
    'lg_atlas',
    'The navigator — tabletop globe in a braced frame',
    72,
    81,
    'floor',
    ({ stand, O, globe, each, post, B, box, pin, snow, fern }) => {
      stand(36, 43, 62, 35, O);
      globe(36, 24, 12);
      each(2, (i) => post(15 + 42 * i, 24, 3, 18, B));
      box(6, 52, 60, 9, O);
      each(4, (i) => pin(12 + i * 16, 56, B));
      snow(6, 44, 59);
      fern(12, 72, 29);
    },
  ),

  show(
    'lg_lathe',
    'Grinding lap — treadle and crank under a wet wheel',
    142,
    84,
    'floor',
    ({ stand, box, I, each, post, rod, B, turn, G, line, F, O, wheel, E, rim, pin, fringe }) => {
      stand(90, 46, 92, 35);
      box(64, 30, 63, 9, I);
      each(2, (i) => post(64 + 58 * i, 16, 5, 27, I));
      rod(54, 21, 133, 21, 5, B);
      turn(93, 19, G, [0, 4, 5, 12, 9, 13, 11, 10]);
      box(78, 14, 31, 7, I);
      line(84, 28, 101, 28, F[3]);
      box(78, 31, 31, 4, B);
      post(30, 46, 5, 34, I);
      box(16, 77, 29, 5, O);
      wheel(30, 51, 25, O);
      wheel(54, 21, 9, B, 5);
      rod(19, 29, 50, 13, 3, E.bark);
      rod(54, 57, 63, 23, 3, E.bark);
      rim(30, 51, 25, I, 2);
      rim(54, 21, 9, I, 2);
      post(106, 51, 4, 23, I);
      rod(37, 58, 71, 74, 5, I);
      box(67, 72, 42, 5, O);
      pin(37, 58);
      pin(106, 74);
      fringe(83, 48, 41, 14);
    },
  ),

  show(
    'lg_regulator',
    'Sidereal regulator — stopped behind cracked blue glass',
    67,
    152,
    'floor',
    ({ box, O, B, G, rod, ball, clock, path, F, fern, snow }) => {
      box(8, 12, 51, 133, O);
      box(14, 49, 39, 81, B);
      box(17, 51, 33, 76, G, 1);
      rod(33, 43, 33, 111, 4, B);
      ball(33, 109, 13, B);
      clock(33, 33, 28);
      box(4, 133, 59, 15, O);
      box(2, 144, 63, 6, B);
      path(F[3], 44, 56, 32, 78, 38, 85, 26, 97);
      fern(19, 127, 27);
      snow(7, 138, 47);
    },
  ),
];
