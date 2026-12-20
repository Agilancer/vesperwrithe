// Roster
// ckp_sill · Sound sill · 16n x 21 · louvres behind oak brackets
// ckp_wind · Winding floor · 16n x 29 · socket plates on iron struts
// ckp_oiler · Oiling grate · 16n x 15 · punched slots over the sump
// ckp_loft · Music shelf · 16n x 23 · pierced brass over walnut
// ckp_weight · Weight head · 16n x 38 · banded stone in its cage
// ckp_cradle · Winding cradle · 16n x 24 · kneeling board in a sling
// ckp_bob · Pendulum service bob · 16n x 26 · a brass shoe between stays
// ckp_lift · Wheel cradle · 16n x 29 · gears secured behind a crossbar
// ckp_span · Suspended bridge · 16n x 14 · narrow straps across the slats
// ckp_box · Counterweight box · 16n x 31 · diagonal timber stays
import { ledge } from './_plats_kit.mjs';

export const ITEMS = [
  ledge('ckp_sill', 'Sound sill — louvres behind oak brackets', 21, 'held', ({ beam, S, O, ends, box }) => {
    beam(3, 6, S);
    beam(9, 5, O);
    beam(14, 5, O);
    ends((x) => box(x - 4, 4, 9, 16, O));
  }),

  ledge(
    'ckp_wind',
    'Winding floor — socket plates on iron struts',
    29,
    'held',
    ({ knee, U, ends, box, I, beam, bays, B, pin }) => {
      knee(U, 27, 6);
      ends((x) => box(x - 4, 23, 9, 5, I));
      beam(3, 10, I);
      bays((x) => {
        box(x + 3, 4, 10, 8, B);
        pin(x + 8, 8);
      });
    },
  ),

  ledge('ckp_oiler', 'Oiling grate — punched slots over the sump', 15, 'held', ({ beam, I, each, W, box, D, ends, pin }) => {
    beam(3, 11, I);
    each(W / 8, (i) => box(2 + i * 8, 4, 5, 7, D));
    ends((x) => pin(x, 9));
  }),

  ledge('ckp_loft', 'Music shelf — pierced brass over walnut', 23, 'held', ({ beam, O, fret, W, ends, box }) => {
    beam(3, 6, O);
    fret(0, 7, W, 15);
    ends((x) => box(x - 2, 4, 5, 18, O));
  }),

  ledge('ckp_weight', 'Weight head — banded stone in its cage', 38, 'chain', ({ beam, S, bays, box, I, ends }) => {
    beam(3, 32, S);
    bays((x) => box(x, 6, 16, 26, S));
    beam(10, 5, I);
    beam(28, 6, I);
    ends((x) => box(x - 2, 5, 5, 32, I));
  }),

  ledge('ckp_cradle', 'Winding cradle — kneeling board in a sling', 24, 'chain', ({ beam, O, bays, rod, B, ends, box, I }) => {
    beam(3, 6, O);
    beam(17, 6, O);
    bays((x) => rod(x + 2, 8, x + 13, 17, 4, B));
    ends((x) => box(x - 2, 4, 5, 18, I));
  }),

  ledge('ckp_bob', 'Pendulum service bob — a brass shoe between stays', 26, 'chain', ({ beam, I, B, bays, box }) => {
    beam(3, 7, I);
    beam(9, 12, B, 3);
    beam(20, 5, I);
    bays((x) => box(x + 2, 10, 12, 9, B));
  }),

  ledge(
    'ckp_lift',
    'Wheel cradle — gears secured behind a crossbar',
    29,
    'chain',
    ({ beam, O, bays, gear, B, U, ends, box, I }) => {
      beam(3, 6, O);
      bays((x) => gear(x + 7, 17, 7, B));
      beam(23, 5, U);
      ends((x) => box(x - 2, 4, 5, 23, I));
      beam(15, 3, I);
    },
  ),

  ledge('ckp_span', 'Suspended bridge — narrow straps across the slats', 14, 'chain', ({ bays, box, O, U, beam, I }) => {
    bays((x) => {
      box(x, 3, 16, 9, O);
      box(x + 5, 3, 6, 9, U);
    });
    beam(10, 3, I);
  }),

  ledge('ckp_box', 'Counterweight box — diagonal timber stays', 31, 'chain', ({ beam, E, bays, rod, O, pin, I }) => {
    beam(3, 26, E.bark);
    bays((x) => {
      rod(x + 2, 8, x + 13, 24, 4, O);
      rod(x + 2, 24, x + 13, 8, 4, O);
      pin(x + 7, 16);
    });
    beam(23, 6, I);
    beam(4, 5, I);
  }),
];
