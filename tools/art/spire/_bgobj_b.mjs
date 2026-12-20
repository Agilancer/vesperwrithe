// Roster
// spb_bay · Wing bay · 324x296 · groined vault with a dripping pendant
// spb_gate · Raised grille · 208x258 · thorns guard a clear passage
// spb_needles · Seven pinnacles · 205x338 · crockets round the central needle
// spb_nightmare · Nightmare · 257x219 · crouched winged beast in black stone
// spb_crown · Broken crown · 340x292 · the storm caught between needles
// spb_relics · Reliquary wall · 290x209 · six glass cells and pierced shutters
// spb_fall · Collapsed light · 307x263 · fragments slide down the window bed
import { landmark } from './_bgobj_kit.mjs';

export const ITEMS = [
  landmark(
    'spb_bay',
    'Wing bay — groined vault with a dripping pendant',
    324,
    296,
    ({ each, pier, bat, rod, J, turn, boss, box, I }) => {
      each(2, (i) => {
        let x = 27 + 270 * i;
        pier(x, 44, 19, 246);
        bat(162, 92, i * 2 - 1, 147);
        rod(x, 104, 161, 10, 11, J);
      });
      turn(162, 82, J, [0, 24, 13, 23, 37, 9, 44, 13, 64, 2]);
      boss(162, 89, 24);
      box(8, 6, 308, 11, I);
    },
  ),

  landmark(
    'spb_gate',
    'Raised grille — thorns guard a clear passage',
    208,
    258,
    ({ lancet, J, each, pier, abs, thorn, I, turn, box, rose }) => {
      lancet(104, 7, 73, 243, J, null);
      each(2, (i) => pier(23 + i * 162, 78, 14, 175));
      each(9, (i) => {
        let x = 48 + i * 14,
          y = 26 + abs(i - 4) * 17;
        thorn(x, y, x, 113, I, 4);
        turn(x, 110, I, [0, 5, 13, 0]);
      });
      box(36, 96, 137, 7, J);
      rose(104, 65, 29);
    },
  ),

  landmark(
    'spb_needles',
    'Seven pinnacles — crockets round the central needle',
    205,
    338,
    ({ each, abs, shard, thorn, slab, crest, img, I, J, H }) => {
      each(7, (i) => {
        let x = 18 + i * 28,
          y = 7 + abs(3 - i) * 48;
        shard(x, y, 14, 319 - y);
        each(3, (j) => {
          let h = y + 55 + 28 * j;
          for (let d of [-1, 1]) thorn(x, h, x + d * (6 + 4 * j), h - 17);
        });
      });
      slab(5, 312, 195, 22, 2);
      crest(18, 286, 168);
      each(img.d.length, (i) => {
        if (img.d[i] === I[4] || img.d[i] === J[4]) img.d[i] = H.steel[1];
      });
    },
  ),

  landmark(
    'spb_nightmare',
    'Nightmare — crouched winged beast in black stone',
    257,
    219,
    ({ pier, slab, box, J, each, bat, ball, rod, I, line, turn, grotesque, disc, D, K, boss }) => {
      pier(128, 139, 40, 70);
      slab(44, 188, 169, 25, 2);
      box(57, 134, 142, 15, J);
      each(2, (i) => {
        let d = i * 2 - 1;
        bat(128, 71, d, 116);
        ball(128 + d * 36, 106, 26, J);
        rod(128 + d * 28, 83, 128 + d * 23, 133, 15, I);
        box(118 + d * 24, 128, 25, 9, J);
        each(3, (j) => line(123 + d * 24 + 6 * j, 130, 122 + d * 24 + 6 * j, 136, I[3]));
      });
      turn(128, 59, J, [0, 22, 21, 36, 61, 19, 71, 22]);
      grotesque(128, 55, 29);
      turn(128, 60, J, [0, 16, 9, 13, 18, 15, 26, 11], 3);
      for (let d of [-1, 1]) {
        disc(128 + 7 * d, 75, 3, D[0]);
        line(128 + 6 * d, 60, 128 + 14 * d, 56, K[3]);
        ball(128 + 25 * d, 128, 10, J);
        each(3, (i) => turn(128 + 25 * d + i * 6 - 6, 129, I, [0, 3, 10, 1], 3));
      }
      line(117, 80, 139, 80, D[0]);
      boss(128, 109, 11);
    },
  ),

  landmark(
    'spb_crown',
    'Broken crown — the storm caught between needles',
    340,
    292,
    ({ storm, bolt, each, W, round, abs, img, shard, lancet, J, slab, crest, boss }) => {
      storm(29, 54, 283, 200);
      bolt(207, 65, 13);
      each(W, (x) =>
        each(256, (y) => {
          if (y < 118 + round(45 * (abs(((x - 32) % 69) - 34) / 34) ** 2)) img.d[y * W + x] = 0;
        }),
      );
      each(5, (i) => {
        let x = 32 + 69 * i,
          y = 8 + (2 - abs(2 - i)) * 42;
        shard(x, y, 21, 275 - y);
        if (i < 4) lancet(x + 34, 117, 29, 154, J, null);
      });
      slab(8, 267, 324, 20);
      crest(14, 242, 312);
      boss(170, 251, 26);
    },
  ),

  landmark(
    'spb_relics',
    'Reliquary wall — six glass cells and pierced shutters',
    290,
    209,
    ({ slab, each, lancet, I, L, turn, J, box, Q, rose, crest }) => {
      slab(6, 6, 278, 196, 1);
      each(6, (i) => {
        let x = 36 + 43 * i;
        lancet(x, 19, 17, 162, I, L);
        turn(x, 127, J, [0, 4 + (i % 2), 7, 10, 22, 7, 26, 11]);
        box(x - 13, 153, 26, 6, Q);
        rose(x, 71, 14);
        each(3, (j) => box(x - 11 + 10 * j, 85, 3, 96, I));
      });
      crest(14, 175, 264);
    },
  ),

  landmark(
    'spb_fall',
    'Collapsed light — fragments slide down the window bed',
    307,
    263,
    ({ storm, bolt, each, W, T, img, pier, rod, J, I, dice, box, Q, boss }) => {
      storm(25, 21, 256, 216);
      bolt(194, 29, 12);
      each(W, (x) =>
        each(240, (y) => {
          if (y < (x <= 154 ? 28 + 0.39 * (x - 24) : x < 192 ? T : 164 - 0.29 * (x - 192))) img.d[y * W + x] = 0;
        }),
      );
      pier(25, 6, 16, 248);
      pier(281, 131, 15, 125);
      rod(24, 28, 154, 79, 15, J);
      rod(99, 13, 154, 79, 8, I);
      rod(283, 137, 192, 163, 13, I);
      each(2, (i) => pier(153 + 39 * i, 77 + i * 84, 5, 166 - i * 84));
      bolt(122, 87, 8);
      each(19, (i) => {
        let x = 13 + i * 14,
          y = dice(191, 227);
        box(x, y, 23, 256 - y, J);
        rod(x, y + 15, x + 17, y - 7, 8, Q);
      });
      boss(187, 212, 20);
    },
  ),
];
