// Roster
// lg_tree · Black candle tree · 83x100 · stepped branches with five drip cups
// lg_watch · Crouching water beast · 79x91 · stone talons over a rain pedestal
// lg_harness · Empty harness · 68x71 · split cuirass and pauldrons on a crossbar
// lg_case · Reliquary cabinet · 94x130 · twin locked glass doors
// lg_altar · Altar of thorns · 109x84 · black cup on a polished table
// lg_wheel · Lowered chandelier · 126x143 · six lights on a heavy iron rim
// lg_lectern · Wing lectern · 86x88 · fingers support the reading slope
// lg_brazier · Thorn fire · 77x91 · crimson tongues in an iron bowl
// lg_tomb · Porphyry tomb · 147x78 · sloping lid over a winged funeral relief
// lg_banner · Procession standard · 87x161 · weighted foot and jet finial
// lg_sling · The lowered bell · 168x140 · fracture and removed clapper in a sling
// lg_wine · Throne service · 88x81 · dark decanter and black goblet
import { show } from './_large_kit.mjs';

export const ITEMS = [
  show(
    'lg_tree',
    'Black candle tree — stepped branches with five drip cups',
    83,
    100,
    'floor',
    ({ tripod, J, post, each, abs, thorn, I, cup, boss }) => {
      tripod(41, 71, 25, 22, J);
      post(41, 31, 4, 49, J);
      each(5, (i) => {
        let x = 9 + 16 * i,
          y = 24 + abs(i - 2) * 14;
        thorn(41, 72, x, y + 6, I, 4);
        cup(x, y, 10);
      });
      boss(41, 71, 8);
    },
  ),

  show(
    'lg_watch',
    'Crouching water beast — stone talons over a rain pedestal',
    79,
    91,
    'floor',
    ({ pier, Q, each, ball, J, box, line, grotesque, boss }) => {
      pier(39, 50, 22, 38, Q);
      each(2, (i) => {
        let x = 21 + 36 * i;
        ball(x, 36, 13, J);
        box(x - 8, 44, 17, 9, J);
        each(3, (j) => line(x - 5 + 5 * j, 47, x - 6 + 5 * j, 54, J[3]));
      });
      grotesque(39, 25, 23);
      boss(39, 68, 11);
    },
  ),

  show(
    'lg_harness',
    'Empty harness — split cuirass and pauldrons on a crossbar',
    68,
    71,
    'floor',
    ({ box, J, post, E, each, turn, K, poly, rod, I }) => {
      box(15, 62, 38, 7, J);
      post(34, 5, 3, 58, E.bark);
      box(18, 14, 33, 6, E.bark);
      each(2, (i) => {
        let x = 21 + i * 26,
          d = i * 2 - 1;
        turn(x, 12, J, [0, 4, 4, 6, 9, 6, 14, 4]);
        box(x - 5, 21, 11, 4, K);
        poly(J[2], 34 + d * 2, 25, 34 + d * 9, 15, 34 + d * 12, 28, 34 + d * 7, 41, 34 + d * 13, 50, 34 + d * 2, 48);
        rod(34 + d * 3, 25, 34 + d * 9, 17, 3, I, 3);
        rod(34 + d * 4, 26, 34 + d * 4, 46, 3, I, 3);
        box(34 + d * 6 - 4, 39, 9, 4, K);
        rod(34 + d * 2, 48, 34 + d * 12, 50, 3, I);
      });
    },
  ),

  show(
    'lg_case',
    'Reliquary cabinet — twin locked glass doors',
    94,
    130,
    'floor',
    ({ each, lancet, I, L, rose, chalice, box, J, pier, slab, boss }) => {
      each(2, (i) => {
        let x = 26 + i * 42;
        lancet(x, 10, 17, 100, I, L);
        rose(x, 47, 13);
        chalice(x, 78);
        box(x - 15, 95, 30, 5, J);
        pier(12 + i * 70, 98, 5, 30);
      });
      slab(5, 108, 84, 11);
      box(44, 21, 7, 88, J);
      boss(47, 82, 8);
    },
  ),

  show(
    'lg_altar',
    'Altar of thorns — black cup on a polished table',
    109,
    84,
    'floor',
    ({ each, pier, thorn, slab, chalice, boss }) => {
      each(2, (i) => {
        pier(24 + i * 60, 43, 9, 38);
        thorn(21 + i * 66, 75, 88 - i * 66, 39);
      });
      slab(6, 30, 97, 15);
      chalice(54, 12, 9);
      boss(54, 46, 11);
      each(2, (i) => thorn(26 + i * 56, 30, 13 + i * 82, 8));
    },
  ),

  show(
    'lg_wheel',
    'Lowered chandelier — six lights on a heavy iron rim',
    126,
    143,
    'ceil',
    ({ chain, each, rod, I, boss, turn, J, box, cup, ball, L }) => {
      chain(63, 0, 48);
      each(2, (i) => rod(63, 44, 13 + i * 100, 107, 5, I));
      boss(63, 43, 9);
      turn(63, 46, J, [0, 6, 43, 4, 64, 15, 92, 1]);
      box(6, 104, 114, 12, I);
      each(6, (i) => {
        let x = 13 + i * 20;
        cup(x, 98, 11 - (i % 3) * 2);
        ball(x, 116, 5, L);
      });
      boss(63, 111, 11);
    },
  ),

  show(
    'lg_lectern',
    'Wing lectern — fingers support the reading slope',
    86,
    88,
    'floor',
    ({ tripod, I, post, J, each, shard, bat, boss, rod, E, box }) => {
      tripod(43, 64, 21, 26, I);
      post(43, 45, 5, 26, J);
      each(2, (i) => {
        let x = 13 + 60 * i;
        shard(x, 15, 5, 27);
        bat(43, 56, i * 2 - 1, 39);
      });
      boss(43, 55, 9);
      rod(12, 42, 72, 36, 6, E.bark);
      box(13, 38, 7, 10, J);
    },
  ),

  show(
    'lg_brazier',
    'Thorn fire — crimson tongues in an iron bowl',
    77,
    91,
    'floor',
    ({ tripod, I, each, thorn, turn, J, ball, K, poly, R, fire, rod, E, box, boss }) => {
      tripod(38, 48, 40, 28, I);
      each(2, (i) => thorn(38, 47, 13 + 50 * i, 82));
      turn(38, 28, J, [0, 31, 6, 31, 18, 18, 26, 6]);
      each(14, (i) => ball(12 + i * 4, 29, 3, K));
      each(3, (i) => {
        let x = 22 + i * 15,
          y = [22, 14, 19][i];
        poly(R[2], x - 9, 29, x - 7, y - 2, x - 2, y + 1, x + 3, y - 11, x + 2, y - 6, x + 6, y, x + 9, 29);
        fire(x, y);
        rod(x, y + 1, x - 2, 28, 4, E.flame, 3);
      });
      box(7, 30, 63, 6, I);
      boss(38, 44, 9);
    },
  ),

  show(
    'lg_tomb',
    'Porphyry tomb — sloping lid over a winged funeral relief',
    147,
    78,
    'floor',
    ({ slab, box, J, poly, path, I, each, bat, boss, line, Q }) => {
      slab(7, 60, 133, 14, 2);
      slab(13, 31, 121, 32, 2);
      box(9, 27, 129, 8, J);
      poly(J[2], 11, 27, 28, 11, 100, 6, 119, 10, 136, 27);
      path(I[3], 11, 27, 28, 11, 100, 6, 119, 10, 136, 27);
      box(21, 37, 105, 21, J, 1);
      each(2, (i) => bat(74, 50, i * 2 - 1, 28));
      boss(74, 47, 8);
      line(15, 64, 131, 64, Q[4]);
    },
  ),

  show(
    'lg_banner',
    'Procession standard — weighted foot and jet finial',
    87,
    161,
    'floor',
    ({ post, I, shard, standard, slab, box, J }) => {
      post(43, 19, 5, 130, I);
      shard(43, 2, 7, 28);
      standard(43, 29, 30, 97);
      slab(18, 139, 51, 12);
      box(11, 150, 65, 9, J);
    },
  ),

  show(
    'lg_sling',
    'The lowered bell — fracture and removed clapper in a sling',
    168,
    140,
    'floor',
    ({ stand, I, each, rod, E, toll, ball, J, box, Q }) => {
      stand(82, 12, 155, 124, I);
      each(2, (i) => rod(25 + i * 80, 14, 64, 37, 6, E.bark));
      toll(64, 36, 56, false);
      rod(145, 75, 135, 119, 8, I);
      ball(135, 121, 12, J);
      box(7, 131, 155, 7, Q);
    },
  ),

  show(
    'lg_wine',
    'Throne service — dark decanter and black goblet',
    88,
    81,
    'floor',
    ({ stand, J, slab, turn, L, ball, path, I, each, rim, box, post }) => {
      stand(44, 48, 78, 30, J);
      slab(4, 42, 80, 10);
      turn(60, 33, J, [0, 4, 5, 3, 6, 1, 8, 1, 10, 4], 3);
      turn(29, 25, L, [0, 3, 6, 2, 10, 8, 15, 6, 18, 4]);
      ball(29, 25, 2, J);
      path(I[3], 31, 30, 35, 35, 32, 41);
      each(4, (i) => rim(18 + i * 17, 57, 7, J, 3));
      box(8, 64, 70, 4, J);
      each(2, (i) => {
        post(11 + i * 66, 14, 4, 32, I);
        ball(11 + i * 66, 14, 5, J);
      });
      box(11, 17, 66, 5, J);
    },
  ),
];
