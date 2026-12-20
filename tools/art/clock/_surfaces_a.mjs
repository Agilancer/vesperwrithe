// Roster
// ck_train · Going train · 128x128 · pinions in the iron bed
// ck_case · Walnut doors · 128x128 · escutcheons on recessed panels
// ck_reverse · Dial glass · 128x128 · one reversed dial per bay
// ck_grooves · Shaft lining · 128x128 · chain scars flank a guide
// ck_engine · Engine turning · 128x128 · guilloche on blued steel
// ck_lace · Case fret · 64x64 · pierced brass over silk
// ck_drop · Chain falls · 128x128 · sprockets set at different lifts
// ck_belts · Drive gallery · 128x128 · leather belts on line shafting
// ck_anchor · Deadbeat anchor · 128x128 · a relief on the iron casting
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface('ck_train', 'Going train — pinions in the iron bed', 128, 'wall', ({ plate, W, T, I, each, box, U, gear, B }) => {
    plate(0, 0, W, T, I);
    each(3, (i) => box(i * 41 + 12, 3, 8, 122, U));
    gear(38, 43, 33);
    gear(89, 43, 18, B, 0.5);
    gear(91, 92, 30, U);
    gear(42, 97, 18, B, 0.5);
    gear(38, 43, 10, U);
  }),

  surface('ck_case', 'Walnut doors — escutcheons on recessed panels', 128, 'wall', ({ each, walnut, lock, box, B }) => {
    each(3, (i) => {
      let x = [0, 39, 92][i],
        w = [39, 53, 36][i];
      walnut(x, 0, w, 92);
      walnut(x, 92, w, 36);
      lock(x + w - 14, 49);
      box(x, 19, 6, 14, B);
      box(x, 67, 6, 14, B);
    });
  }),

  surface('ck_reverse', 'Dial glass — one reversed dial per bay', 128, 'wall', ({ plate, W, T, dial }) => {
    plate(0, 0, W, T);
    dial(64, 63, 60);
  }),

  surface(
    'ck_grooves',
    'Shaft lining — chain scars flank a guide',
    128,
    'wall',
    ({ masonry, W, T, E, each, rect, D, line, S, dice, I, box, plate }) => {
      masonry(0, 0, W, T, E.hall, 2, 36);
      each(3, (i) => {
        let x = [13, 39, 97][i];
        rect(x, 0, 6, T, D[1]);
        line(x + 5, 0, x + 5, T, S[3]);
        each(12, (j) => line(x + 1, j * 11, x + 1, j * 11 + dice(3, 8), I[2]));
      });
      box(62, 0, 10, T, I);
      each(3, (i) => plate(58, i * 44 + 5, 18, 14));
    },
  ),

  surface('ck_engine', 'Engine turning — guilloche on blued steel', 128, 'wall', ({ each, plate, T, round, sin, tau, px, U }) => {
    each(2, (i) => {
      plate(i * 64, 0, 64, T);
      each(11, (j) =>
        each(53, (x) => {
          let y = 10 + j * 10 + round(4 * sin((x * tau) / 26 + j * 0.71));
          px(6 + i * 64 + x, y, U[3]);
          px(6 + i * 64 + x, y + 1, U[1]);
        }),
      );
    });
  }),

  surface('ck_lace', 'Case fret — pierced brass over silk', 64, 'wall', ({ rect, U, fret, each, rim, B, box, W }) => {
    rect(0, 0, 64, 64, U[1]);
    fret(0, 0, 64, 38);
    each(2, (i) => {
      rim(16 + 32 * i, 48, 12, B, 3);
      rim(16 + 32 * i, 48, 7, B, 2);
    });
    box(0, 60, W, 4, B);
  }),

  surface(
    'ck_drop',
    'Chain falls — sprockets set at different lifts',
    128,
    'wall',
    ({ masonry, W, T, S, each, gear, I, chain, pin, B }) => {
      masonry(0, 0, W, T, S, 1, 26);
      each(3, (i) => {
        let x = [18, 59, 106][i],
          y = [22, 74, 44][i];
        gear(x, y, 14, I);
        chain(x - 14, y, 128);
        chain(x + 14, y, 128);
        pin(x, y, B);
      });
    },
  ),

  surface('ck_belts', 'Drive gallery — leather belts on line shafting', 128, 'wall', ({ each, box, W, O, shaft, E, pin }) => {
    each(8, (i) => box(0, i * 16, W, 16, O, 1));
    shaft(0, 43, 128);
    each(2, (i) => {
      let x = 35 + i * 85;
      box(x - 3, 42, 7, 128, E.bark);
      pin(x, 47);
    });
  }),

  surface(
    'ck_anchor',
    'Deadbeat anchor — a relief on the iron casting',
    128,
    'wall',
    ({ plate, W, T, I, U, rod, escape, rim }) => {
      plate(0, 0, W, T, I);
      plate(9, 8, 110, 112, U);
      rod(64, 18, 64, 108, 6, I);
      escape(64, 70, 35);
      rim(64, 70, 17, I, 4);
    },
  ),
];
