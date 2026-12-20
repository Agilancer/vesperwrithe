// Roster
// ck_hours · Hours · 128x128 · incised chapter course
// ck_sound · Sound boards · 128x128 · sloping oak in a stone reveal
// ck_bearing · Bearing wall · 128x128 · oil from worn bushings
// ck_holes · Casting floor · 64x64 · slots punched in iron
// ck_blocks · Oak blocks · 64x64 · end grain over a timber bed
// ck_rail · Automaton rails · 128x128 · flush brass in the sleepers
// ck_pit · Wheel pit · 128x128 · gear teeth behind a grate
// ck_dents · Impact flags · 128x128 · a weight has struck the bed
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface('ck_hours', 'Hours — incised chapter course', 128, 'wall', ({ masonry, W, T, E, box, S, D, px, line, I }) => {
    masonry(0, 0, W, T, E.hall, 1, 27);
    box(0, 48, 128, 31, S, 3);
    // Cut the hours by stroke width. Leave room for VIII and the 7 px tile offset.
    let x = 13;
    for (const word of ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']) {
      const start = x;
      for (const glyph of word) {
        const offsets = glyph === 'V' ? [0, 0, 0, 0, 1, 1, 2] : [0, 0, 1, 2, 3, 4, 4];
        for (const [y, dx] of offsets.entries()) {
          for (const u of glyph === 'I' ? [x] : [x + dx, x + 4 - dx]) {
            px(u, 62 + y, S[4]);
            px(u, 61 + y, D[0]);
          }
        }
        x += glyph === 'I' ? 2 : 6;
      }
      const centre = (start + x - 2) / 2;
      if (['XII', 'III', 'VI', 'IX'].includes(word)) line(centre, 54, centre, 56, S[1]);
      x += 3;
    }
    box(0, 79, W, 7, I);
  }),

  surface('ck_sound', 'Sound boards — sloping oak in a stone reveal', 128, 'wall', ({ masonry, W, T, S, louvre, box }) => {
    masonry(0, 0, W, T, S, 2, 23);
    louvre(13, 9, 66, 108);
    louvre(89, 21, 30, 96);
    box(8, 114, 115, 9, S);
  }),

  surface(
    'ck_bearing',
    'Bearing wall — oil from worn bushings',
    128,
    'wall',
    ({ masonry, W, T, S, each, oil, dice, plate, I, ball, B, pin }) => {
      masonry(0, 0, W, T, S, 2, 32);
      each(2, (i) => {
        let x = [29, 92][i],
          y = [18, 58][i];
        oil(x, y, dice(39, 86));
        plate(x - 12, y - 12, 24, 24, I);
        ball(x, y, 8, B);
        pin(x, y);
      });
    },
  ),

  surface('ck_holes', 'Casting floor — slots punched in iron', 64, 'floor', ({ plate, W, I, each, box, D, U }) => {
    plate(0, 3, W, 21, I);
    each(5, (i) => box(i * 10 + 9, 9, 7, 10, D, 1));
    box(0, 23, W, 6, U);
  }),

  surface('ck_blocks', 'Oak blocks — end grain over a timber bed', 64, 'floor', ({ each, box, O, rim, W, E }) => {
    each(4, (i) => {
      let x = i * 16;
      box(x, 3, 16, 17, O);
      rim(x + 8, 10, 6, O, 2, 0, 4.4, 1);
      rim(x + 8, 10, 3, O, 2);
    });
    box(0, 20, W, 11, E.bark);
  }),

  surface('ck_rail', 'Automaton rails — flush brass in the sleepers', 128, 'floor', ({ box, W, B, each, O, I, pin }) => {
    box(0, 3, W, 5, B);
    each(5, (i) => {
      box(25 * i, 8, 25, 14, O);
      box(25 * i + 3, 6, 6, 10, I);
      pin(25 * i + 5, 10);
    });
    box(0, 22, W, 9, I);
  }),

  surface('ck_pit', 'Wheel pit — gear teeth behind a grate', 128, 'floor', ({ gear, B, I, each, box, W }) => {
    gear(36, 42, 35, B);
    gear(97, 42, 26, I, 0.5);
    each(16, (i) => box(i * 8, 3, 4, 25, I));
    box(0, 25, W, 6, I);
  }),

  surface('ck_dents', 'Impact flags — a weight has struck the bed', 128, 'floor', ({ masonry, W, T, S, each, box, path }) => {
    masonry(0, 0, W, T, S, 2, 46);
    each(3, (i) => box(i * 43, 3, 43, 16, S, 3));
    path(S[0], 28, 3, 40, 8, 37, 13, 56, 22, 49, 33);
    path(S[1], 39, 10, 31, 14, 18, 14);
  }),
];
