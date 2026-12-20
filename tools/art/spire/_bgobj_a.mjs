// Roster
// spb_throne · The last seat · 287x303 · empty throne above three porphyry risers
// spb_bell · Black bell · 294x320 · split lip in an open belfry
// spb_window · Storm light · 178x229 · pierced tracery with a bolt behind it
// spb_organ · Night organ · 310x315 · long black pipes and three manuals
// spb_buttress · Flying buttress · 286x294 · double spring with a rain beast
// spb_pylon · State standard · 142x280 · jet-ended rod set in a stone pillar
// spb_stairs · Grand stair · 320x218 · a procession of porphyry treads
// spb_font · Blood font · 209x239 · black baldachin over a fluted bowl
import { landmark } from './_bgobj_kit.mjs';

export const ITEMS = [
  landmark(
    'spb_throne',
    'The last seat — empty throne above three porphyry risers',
    287,
    303,
    ({ canopy, each, slab, highSeat, grotesque, box, I, rose }) => {
      canopy(143, 6, 99, 246);
      each(3, (i) => slab(31 - 12 * i, 252 + i * 16, 225 + 24 * i, 16));
      highSeat(143, 252, 145);
      each(2, (i) => {
        let x = 44 + i * 198;
        grotesque(x, 222, 14);
        box(x - 17, 242, 35, 11, I);
      });
      rose(143, 67, 29);
    },
  ),

  landmark(
    'spb_bell',
    'Black bell — split lip in an open belfry',
    294,
    320,
    ({ each, pier, shard, rod, I, box, J, crest, toll, slab }) => {
      each(2, (i) => {
        let x = 29 + i * 235;
        pier(x, 48, 17, 260);
        shard(x, 6, 13, 58);
        rod(x, 151, 146, 48, 11, I);
      });
      box(9, 43, 276, 19, J);
      crest(27, 20, 240);
      toll(146, 61, 109);
      slab(5, 305, 284, 12);
      crest(27, 279, 240);
    },
  ),

  landmark(
    'spb_window',
    'Storm light — pierced tracery with a bolt behind it',
    178,
    229,
    ({ storm, bolt, windowBay, each, pier, slab }) => {
      storm(15, 14, 149, 199);
      bolt(122, 15, 13);
      windowBay(89, 16, 63, 194);
      each(2, (i) => pier(14 + i * 149, 7, 8, 215));
      slab(4, 211, 170, 15);
    },
  ),

  landmark(
    'spb_organ',
    'Night organ — long black pipes and three manuals',
    310,
    315,
    ({ lancet, J, L, pipes, each, pier, shard, slab, box, I, boss }) => {
      lancet(155, 7, 117, 300, J, L);
      pipes(88, 252, 13, 242);
      each(2, (i) => {
        pipes(24 + i * 200, 258, 7, 159);
        pier(15 + i * 280, 76, 9, 229);
        shard(15 + i * 280, 24, 9, 56);
      });
      slab(5, 254, 300, 56, 2);
      each(3, (i) => {
        box(95, 258 + i * 10, 120, 10, J);
        each(26, (j) => box(99 + j * 4, 259 + i * 10, 3, 6, I, 3));
      });
      each(2, (i) => boss(53 + i * 205, 280, 18));
    },
  ),

  landmark(
    'spb_buttress',
    'Flying buttress — double spring with a rain beast',
    286,
    294,
    ({ pier, shard, turn, J, each, line, rod, grotesque, box }) => {
      pier(43, 110, 18, 178);
      shard(43, 13, 17, 114);
      pier(263, 6, 14, 282);
      turn(43, 148, J, [0, 18, 120, 28, 139, 32]);
      each(205, (i) => {
        let x = 51 + i,
          y = 167 - 0.59 * i,
          v = 223 - 137 * Math.sqrt(i / 204);
        line(x, y, x, v, J[2]);
        line(x, v - 5, x, v, J[3]);
        if (i % 16 === 2) line(x, y, x - 2, v, J[1]);
      });
      rod(51, 166, 255, 46, 9, J);
      grotesque(46, 139, 24);
      box(8, 276, 75, 15, J);
    },
  ),

  landmark(
    'spb_pylon',
    'State standard — jet-ended rod set in a stone pillar',
    142,
    280,
    ({ pier, Q, shard, standard, each, ball, J, slab }) => {
      pier(71, 33, 12, 229, Q);
      shard(71, 4, 10, 42);
      standard(71, 42, 53, 163);
      each(2, (i) => ball(10 + 122 * i, 45, 6, J));
      slab(28, 258, 86, 17);
    },
  ),

  landmark(
    'spb_stairs',
    'Grand stair — a procession of porphyry treads',
    320,
    218,
    ({ pier, each, slab, box, Q, boss, J, rod }) => {
      pier(295, 4, 13, 210);
      each(11, (i) => {
        let x = i * 23 + 12,
          y = 198 - 16 * i;
        slab(x, y, 25, 214 - y, 2);
        box(x - 3, y, 28, 5, Q, 3);
        if (i % 3 === 0) boss(x + 12, y + 10, 8);
      });
      slab(265, 38, 51, 176, 2);
      box(242, 38, 74, 8, J);
      rod(11, 212, 247, 53, 7, J);
      box(246, 50, 69, 8, J);
    },
  ),

  landmark(
    'spb_font',
    'Blood font — black baldachin over a fluted bowl',
    209,
    239,
    ({ folds, canopy, font, slab, each, grotesque }) => {
      folds(35, 54, 138, 74);
      canopy(104, 10, 79, 211);
      font(104, 124, 59);
      slab(5, 217, 199, 19);
      each(2, (i) => grotesque(25 + 158 * i, 91, 12));
    },
  ),
];
