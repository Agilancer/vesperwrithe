// Roster
// ckp_frame · Birdcage beam · 16n x 17 · bolted cheeks
// ckp_gallery · Watch gallery · 16n x 26 · iron knees and a fret rail
// ckp_oak · Belfry beam · 16n x 21 · three tenon shoulders
// ckp_dial · Dial rim · 16n x 19 · engraved hour divisions
// ckp_case · Walnut crest · 16n x 25 · a projecting cornice
// ckp_line · Drive walk · 16n x 31 · shafts ride under the planks
// ckp_ledge · Stone landing · 16n x 23 · chipped load blocks
// ckp_jack · Striker rail · 16n x 16 · brass edge in a wood channel
// ckp_wheel · Wheel service plank · 16n x 26 · curved rim behind a guard
// ckp_coping · Weight coping · 16n x 18 · paired guide channels
import { ledge } from './_plats_kit.mjs';

export const ITEMS = [
  ledge('ckp_frame', 'Birdcage beam — bolted cheeks', 17, 'held', ({ beam, I, U, ends, plate }) => {
    beam(3, 12, I);
    beam(8, 4, U);
    ends((x) => plate(x - 4, 3, 9, 13));
  }),

  ledge('ckp_gallery', 'Watch gallery — iron knees and a fret rail', 26, 'held', ({ knee, I, beam, O, bays, rim, B, pin }) => {
    knee(I, 23);
    beam(3, 8, O);
    bays((x) => {
      rim(x + 8, 9, 6, B, 3, 0, 3.14);
      pin(x + 7, 9);
    });
  }),

  ledge('ckp_oak', 'Belfry beam — three tenon shoulders', 21, 'held', ({ beam, O, bays, box, E, ends, I }) => {
    beam(3, 15, O);
    bays((x) => box(x + 2, 6, 12, 9, E.bark));
    ends((x) => box(x - 3, 2, 7, 18, I));
  }),

  ledge('ckp_dial', 'Dial rim — engraved hour divisions', 19, 'held', ({ beam, B, each, W, line, I }) => {
    beam(3, 13, B);
    each(W / 4, (i) => line(4 * i, 6, 4 * i, i % 4 ? 9 : 13, I[1]));
    beam(14, 4, I);
  }),

  ledge('ckp_case', 'Walnut crest — a projecting cornice', 25, 'held', ({ beam, O, bays, walnut, B }) => {
    beam(3, 9, O, 3);
    bays((x) => walnut(x, 9, 16, 14));
    beam(19, 5, B);
  }),

  ledge('ckp_line', 'Drive walk — shafts ride under the planks', 31, 'held', ({ beam, O, I, bays, box, U, pin, B, ends }) => {
    beam(3, 7, O);
    beam(19, 7, I);
    bays((x) => {
      box(x + 4, 8, 8, 20, U);
      pin(x + 7, 23, B);
    });
    ends((x) => box(x - 3, 8, 6, 22, I));
  }),

  ledge('ckp_ledge', 'Stone landing — chipped load blocks', 23, 'held', ({ consoleBlock, S, beam, bays, box }) => {
    consoleBlock(S, 7);
    beam(3, 7, S, 3);
    bays((x) => box(x, 8, 16, 5, S));
  }),

  ledge('ckp_jack', 'Striker rail — brass edge in a wood channel', 16, 'held', ({ beam, O, B, ends, box, U, bays, pin }) => {
    beam(2, 10, O);
    beam(4, 5, B);
    ends((x) => box(x - 4, 3, 9, 12, U));
    bays((x) => pin(x + 7, 11));
  }),

  ledge(
    'ckp_wheel',
    'Wheel service plank — curved rim behind a guard',
    26,
    'held',
    ({ beam, O, bays, rim, B, box, I, U, ends }) => {
      beam(3, 8, O);
      bays((x) => {
        rim(x + 8, 11, 7, B, 4, 0, 3.14);
        box(x, 7, 3, 15, I);
      });
      beam(17, 5, U);
      ends((x) => box(x - 3, 6, 7, 19, I));
    },
  ),

  ledge('ckp_coping', 'Weight coping — paired guide channels', 18, 'held', ({ beam, S, ends, box, U, I }) => {
    beam(3, 10, S);
    ends((x) => box(x - 3, 4, 7, 13, U));
    beam(11, 4, I);
  }),
];
