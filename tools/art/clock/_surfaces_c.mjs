// Roster
// ck_slick · Oil deck · 128x128 · broken reflections over plate laps
// ck_rope · Bell floor · 64x64 · oak lined rope eyes
// ck_stairs · Tower stair · 64x64 · deep stone nosings on rubble
// ck_frame · Oak cage · 128x128 · bells and ropes below the frame
// ck_shaft · Overhead drive · 128x128 · paired pulleys on stays
// ck_ribs · Dial vault · 128x128 · iron bars over glass
// ck_arbors · Hung arbors · 128x128 · a suspended train
// ck_sheaves · Weight tackle · 64x64 · chain on a flanged oak pulley
// ck_spire · Spire interior · 128x128 · sound slats above the tie beam
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface(
    'ck_slick',
    'Oil deck — broken reflections over plate laps',
    128,
    'floor',
    ({ each, plate, I, rect, dice, D, line }) => {
      each(3, (i) => plate(i * 43, 3, 43, 26, I));
      each(16, (i) => rect(dice(29, 69), dice(6, 21), dice(9, 38), 3, D[dice(1, 2)]));
      line(43, 17, 63, 17, I[3]);
    },
  ),

  surface('ck_rope', 'Bell floor — oak lined rope eyes', 64, 'floor', ({ box, W, O, disc, D, rim, I, rod, pin }) => {
    box(0, 3, W, 22, O);
    disc(20, 14, 9, D[0]);
    rim(20, 14, 10, I);
    rod(20, 14, 20, 64, 4, O, 3);
    box(44, 4, 8, 32, I);
    pin(47, 8);
  }),

  surface('ck_stairs', 'Tower stair — deep stone nosings on rubble', 64, 'floor', ({ masonry, W, T, E, box, S, each, B }) => {
    masonry(0, 0, W, T, E.hall, 1, 19);
    box(0, 3, W, 9, S, 3);
    each(4, (i) => box(i * 16, 11, 16, 11, S));
    box(0, 22, W, 5, B);
  }),

  surface('ck_frame', 'Oak cage — bells and ropes below the frame', 128, 'ceiling', ({ each, box, T, O, W, I, bell, rod }) => {
    each(8, (i) => box(i * 16, 0, 16, T, O, 1));
    box(0, 76, W, 13, O);
    each(2, (i) => {
      let x = 32 + i * 64;
      box(x - 21, 88, 42, 6, I);
      bell(x, 94, 14 + i * 3);
      rod(x + 19, 91, x + 19, 127, 3, O);
    });
  }),

  surface(
    'ck_shaft',
    'Overhead drive — paired pulleys on stays',
    128,
    'ceiling',
    ({ each, plate, I, shaft, rod, U, box, B, pin }) => {
      each(4, (i) => plate(i * 32, 0, 32, 128, I));
      shaft(0, 111, 128);
      rod(0, 111, 127, 111, 6, U, 3);
      each(2, (i) => {
        box(11 + i * 86, 105, 12, 14, B);
        pin(17 + i * 86, 111);
      });
    },
  ),

  surface(
    'ck_ribs',
    'Dial vault — iron bars over glass',
    128,
    'ceiling',
    ({ rect, W, T, M, round, vnoise, each, rod, I, rim, box }) => {
      rect(0, 0, W, T, (i, j) => M[1 + round(vnoise(i / 30, j / 54))]);
      each(5, (i) => rod(64, 1, i * 32, 125, 6, I));
      rim(64, 34, 86, I, 6);
      box(0, 119, W, 9, I);
    },
  ),

  surface('ck_arbors', 'Hung arbors — a suspended train', 128, 'ceiling', ({ box, W, I, each, U, gear, B }) => {
    box(0, 68, W, 12, I);
    each(3, (i) => {
      let x = [24, 68, 103][i];
      box(x - 5, 73, 10, 36, U);
      gear(x, 102, [23, 21, 14][i], B, i * 0.5);
    });
  }),

  surface(
    'ck_sheaves',
    'Weight tackle — chain on a flanged oak pulley',
    64,
    'ceiling',
    ({ box, W, O, wheel, B, I, pin, chain }) => {
      box(0, 21, W, 12, O);
      wheel(30, 43, 16, B);
      box(25, 20, 10, 29, I);
      pin(30, 43);
      chain(14, 42, 22);
      chain(46, 42, 22);
    },
  ),

  surface(
    'ck_spire',
    'Spire interior — sound slats above the tie beam',
    128,
    'ceiling',
    ({ louvre, W, T, each, rod, O, box, E, plate, I }) => {
      louvre(0, 0, W, T);
      each(4, (i) => rod(i * 32 + 28, 0, i * 32, 118, 9, O));
      box(0, 104, W, 16, E.bark);
      plate(34, 102, 22, 22, I);
    },
  ),
];
