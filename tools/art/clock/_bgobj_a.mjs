// Roster
// ckb_face · The great dial · 301x310 · reversed glass and compound hand arbor
// ckb_chimes · Hour pair · 338x253 · staggered headstocks and hammer levers
// ckb_train · Great going train · 250x272 · steel cage and four arbors
// ckb_anchor · Recoil escapement · 174x339 · pendulum and crutch
// ckb_shaft · Driving weights · 295x308 · cut stone in three guides
// ckb_twins · Two wooden hours · 284x151 · pivoted hammers over one bell
// ckb_music · Program drum · 278x256 · pegged cams lift the chime wires
// ckb_drive · Drive floor · 350x199 · hangers and crossed leather belts
import { landmark } from './_bgobj_kit.mjs';

export const ITEMS = [
  landmark(
    'ckb_face',
    'The great dial — reversed glass and compound hand arbor',
    301,
    310,
    ({ dial, gear, U, B, each, rod, I, plate, box }) => {
      dial(150, 149, 143);
      gear(150, 149, 28, U);
      gear(150, 149, 12, B);
      each(2, (i) => {
        rod(150, 149, 72 + 156 * i, 275, 11, I);
        plate(63 + 156 * i, 268, 19, 38);
      });
      box(32, 294, 237, 14, I);
    },
  ),

  landmark(
    'ckb_chimes',
    'Hour pair — staggered headstocks and hammer levers',
    338,
    253,
    ({ hour, each, post, O, box, rod, I, pin, line, dice, E }) => {
      hour(110, 38, 47);
      hour(264, 83, 29);
      each(3, (i) => post([12, 205, 327][i], 10, 8, 239, O));
      box(3, 6, 332, 13, O);
      box(3, 173, 332, 13, O);
      box(4, 236, 330, 14, O);
      rod(10, 237, 74, 181, 11, O);
      rod(327, 236, 268, 182, 11, O);
      each(3, (i) => {
        let x = [14, 205, 324][i];
        box(x - 9, 228, 18, 19, I);
        pin(x, 237);
        each(3, (j) =>
          line(x + (i === 2 ? -10 : 10), 241 + j * 3, x + (i === 2 ? -1 : 1) * dice(15, 32), 240 + j * 3, E.bark[1]),
        );
      });
    },
  ),

  landmark(
    'ckb_train',
    'Great going train — steel cage and four arbors',
    250,
    272,
    ({ train, box, S, chain, gear, I, weight }) => {
      train(9, 15, 49);
      box(8, 247, 231, 22, S);
      chain(52, 80, 167);
      chain(88, 80, 109);
      gear(69, 80, 18, I);
      weight(88, 185, 26, 48);
    },
  ),

  landmark(
    'ckb_anchor',
    'Recoil escapement — pendulum and crutch',
    174,
    339,
    ({ cage, box, I, rod, O, B, plate, escape, turn, ball, pin }) => {
      cage(9, 6, 156, 327);
      box(16, 41, 145, 14, I);
      rod(86, 27, 86, 287, 8, O);
      rod(77, 46, 77, 185, 4, B);
      plate(72, 175, 22, 17);
      box(16, 90, 145, 16, I);
      escape(86, 98, 38);
      turn(86, 247, B, [0, 13, 9, 22, 36, 22, 53, 13]);
      ball(86, 275, 28, B);
      pin(86, 275);
    },
  ),

  landmark('ckb_shaft', 'Driving weights — cut stone in three guides', 295, 308, ({ each, fall, plate, I, box, O }) => {
    each(3, (i) => {
      fall(8 + 96 * i, 5, 89, 300, [104, 46, 208][i]);
      plate(14 + i * 96, 274, 76, 23, I);
    });
    box(8, 8, 281, 11, O);
  }),

  landmark(
    'ckb_twins',
    'Two wooden hours — pivoted hammers over one bell',
    284,
    151,
    ({ hour, jack, box, O, each, gear, U, I, S }) => {
      hour(142, 14, 30);
      jack(68, 43, 1, 34, 39);
      jack(216, 43, -1, 22, 34);
      box(11, 110, 262, 12, O);
      each(3, (i) => gear(68 + i * 74, 130, 16, U));
      box(18, 124, 249, 8, I);
      each(2, (i) => box(15 + i * 240, 118, 14, 30, S));
    },
  ),

  landmark(
    'ckb_music',
    'Program drum — pegged cams lift the chime wires',
    278,
    256,
    ({ cage, O, each, bell, rod, I, barrel, box, B }) => {
      cage(6, 4, 266, 247, O);
      each(7, (i) => {
        let x = 38 + i * 34;
        bell(x, 12, 11 + i * 2);
        rod(x, 39, 40 + i * 33, 159, 2, I);
      });
      barrel(22, 142, 234, 101);
      each(7, (i) => box(36 + i * 33, 137, 6, 23, B));
    },
  ),

  landmark(
    'ckb_drive',
    'Drive floor — hangers and crossed leather belts',
    350,
    199,
    ({ cage, each, shaft, box, U, wheel, rod, O, E, gear, B, pin }) => {
      cage(5, 5, 339, 190);
      each(2, (i) => shaft(8, 47 + i * 105, 325));
      box(150, 15, 16, 132, U);
      each(2, (i) => {
        let y = 47 + 105 * i,
          v = 199 - y;
        wheel(68, y, 18, U);
        wheel(284, v, 18, U);
        for (let d of [-1, 1])
          rod(68 + d * 8, y - d * 16 * (1 - i * 2), 284 + d * 8, v - d * 16 * (1 - i * 2), 5, i ? O : E.bark);
      });
      gear(158, 149, 32, B);
      pin(158, 148);
    },
  ),
];
