// Roster
// par_audience · The far throne · 512x224 · empty seat in a deep apse
// par_blood · Crimson gallery · 512x192 · alternating blind and glazed bays
// par_stair · Stair hall · 512x244 · two flights to the state rooms
// par_nave · Wing vault · 512x220 · crossing ribs spring from bundled piers
// par_passage · Jet passage · 512x182 · alternating narrow and broad lights
// par_thorns · Cloister walk · 512x198 · thorn lattice across an open court
// par_black · The bell chamber · 512x252 · a crack through the last casting
// par_beasts · Gargoyle gallery · 512x181 · beasts beneath the grated arcade
// par_trophies · Trophy hall · 512x206 · captured poles under the horn mark
import { strip } from './_parallax_kit.mjs';

export const ITEMS = [
  strip(
    'par_audience',
    'The far throne — empty seat in a deep apse',
    224,
    'room',
    ({ masonry, W, T, D, each, lancet, J, K, L, slab, highSeat, canopy, pier }) => {
      masonry(0, 0, W, T, D, 1);
      each(5, (i) => lancet(56 + 100 * i, 11, 34, 165, J, i === 2 ? K : L));
      each(3, (i) => slab(202 - 22 * i, 172 + 16 * i, 108 + 44 * i, 16, 2));
      highSeat(256, 172, 89);
      canopy(256, 32, 60, 140);
      each(2, (i) => pier(110 + i * 292, 0, 15, 224));
    },
  ),

  strip(
    'par_blood',
    'Crimson gallery — alternating blind and glazed bays',
    192,
    'room',
    ({ each, lancet, J, K, D, rose, pier, box, W }) => {
      each(8, (i) => {
        let x = 32 + 64 * i;
        lancet(x, 13 + (i % 2) * 26, 24, 169 - (i % 2) * 26, J, i % 2 ? K : D);
        rose(x, 75, 15);
        pier(x - 32, 0, 7, 190);
      });
      box(0, 172, W, 20, J);
    },
  ),

  strip(
    'par_stair',
    'Stair hall — two flights to the state rooms',
    244,
    'room',
    ({ masonry, W, T, Q, each, lancet, J, L, pier, D, rect, slab, box, standard }) => {
      masonry(0, 0, W, T, Q, 1);
      each(6, (i) => {
        let x = i * 87 + 38;
        lancet(x, 11, 30, 196, J, L);
        pier(x - 42, 0, 8, 243);
      });
      lancet(256, 7, 37, 116, J, D);
      rect(227, 58, 59, 62, D[0]);
      each(14, (i) => {
        let j = i < 7 ? i : 13 - i;
        slab(46 + i * 30, 217 - j * 16, 30, 29 + j * 16, 2);
        box(43 + i * 30, 216 - j * 16, 36, 5, J);
      });
      standard(110, 35, 29, 72);
    },
  ),

  strip(
    'par_nave',
    'Wing vault — crossing ribs spring from bundled piers',
    220,
    'room',
    ({ each, lancet, J, D, bat, boss, pier, slab, W }) => {
      each(3, (i) => {
        let x = 83 + i * 171;
        lancet(x, 15, 66, 199, J, D);
        for (let d of [-1, 1]) bat(x, 85, d, 86);
        boss(x, 84, 21);
        pier(x - 83, 74, 13, 146);
      });
      slab(0, 209, W, 11);
    },
  ),

  strip(
    'par_passage',
    'Jet passage — alternating narrow and broad lights',
    182,
    'room',
    ({ each, windowBay, L, lancet, J, pier, box, W }) => {
      each(4, (i) => {
        let x = 128 * i;
        windowBay(x + 47, 9, 40, 158, L);
        lancet(x + 110, 36, 13, 129, J, L);
        pier(x + 91, 0, 6, 177);
      });
      box(0, 163, W, 19, J);
    },
  ),

  strip(
    'par_thorns',
    'Cloister walk — thorn lattice across an open court',
    198,
    'room',
    ({ storm, W, T, each, lancet, J, pier, thorn, I, rose, crest, box }) => {
      storm(0, 0, W, T);
      each(6, (i) => {
        let x = 85 * i + 41;
        lancet(x, 9, 34, 172, J, null);
        pier(x - 42, 0, 9, 191);
        for (let d of [-1, 1]) thorn(x + d * 33, 171, x - d * 33, 58, I, 4);
        rose(x, 69, 21);
      });
      crest(0, 151, 504);
      box(0, 178, W, 20, I);
    },
  ),

  strip(
    'par_black',
    'The bell chamber — a crack through the last casting',
    252,
    'room',
    ({ storm, W, T, each, pier, box, J, rod, I, toll, crest }) => {
      storm(0, 0, W, T);
      each(4, (i) => pier(43 + i * 142, 0, 16, 248));
      box(0, 25, W, 18, J);
      each(2, (i) => rod(60 + i * 392, 168, 180 + i * 152, 31, 15, I));
      toll(256, 42, 90);
      crest(0, 201, W);
      box(0, 226, W, 26, J);
    },
  ),

  strip(
    'par_beasts',
    'Gargoyle gallery — beasts beneath the grated arcade',
    181,
    'room',
    ({ masonry, W, T, J, each, lancet, box, I, pier, Q, grotesque }) => {
      masonry(0, 0, W, T, J, 1);
      each(5, (i) => {
        let x = [43, 136, 261, 378, 467][i],
          y = [98, 112, 86, 103, 98][i];
        lancet(x, 7, 32, 150, J, null);
        each(5, (j) => box(x - 24 + j * 12, 61, 5, 88, I));
        pier(x, y + 19, 19, 162 - y, Q);
        if (i !== 3) grotesque(x, y, i === 2 ? 30 : 22);
      });
      box(0, 166, W, 15, J);
    },
  ),

  strip(
    'par_trophies',
    'Trophy hall — captured poles under the horn mark',
    206,
    'room',
    ({ masonry, W, T, Q, each, post, J, shard, standard, slab }) => {
      masonry(0, 0, W, T, Q, 1);
      each(7, (i) => {
        let x = [33, 89, 169, 251, 352, 411, 479][i];
        post(x, 13, 4, 187, J);
        if (i !== 4) shard(x, 2, 6, 26);
        if (i !== 1 && i !== 4) standard(x, 24 + (i % 3) * 11, 19 + (i % 4) * 3, 94 + (i % 2) * 37);
      });
      slab(0, 190, W, 16);
    },
  ),
];
