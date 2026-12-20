// Roster
// lg_escapement · Anchor escapement · 109x130 · recoil pallets and crutch
// lg_striker · Carved striker · 120x88 · pin joints and a striking lever
// lg_hour · Hour bell · 155x117 · an external hammer on the lifting arm
// lg_train · Test train · 137x151 · paired wheels and transfer pinions
// lg_capstan · Capstan · 128x100 · crank turns a ratchet over the winding drum
// lg_clavier · Baton keyboard · 139x107 · two staggered ranks pull the wires
// lg_lunar · Phase dial · 89x125 · gilt crescent above chapter ring
// lg_feed · Oil tank · 101x127 · three drip feeds into a catch basin
// lg_cutter · Wheel cutting bench · 135x92 · cutter over an indexing wheel
// lg_fall · Clock weight · 91x156 · chain over a return pulley
// lg_fly · Flyballs · 79x113 · linked levers above a drive pinion
// lg_barrel · Striking drum · 135x94 · pin rows below lifted followers
import { show } from './_large_kit.mjs';

export const ITEMS = [
  show(
    'lg_escapement',
    'Anchor escapement — recoil pallets and crutch',
    109,
    130,
    'floor',
    ({ cage, rod, B, box, I, escape, gear, U, ball, pin }) => {
      cage(7, 6, 94, 121);
      rod(55, 16, 55, 108, 7, B);
      box(12, 57, 85, 9, I);
      escape(55, 61, 35);
      gear(55, 61, 11, U);
      ball(55, 107, 11, I);
      pin(55, 107);
    },
  ),

  show(
    'lg_striker',
    'Carved striker — pin joints and a striking lever',
    120,
    88,
    'floor',
    ({ jack, cage, O, bell, rod, I, ball, U, box, pin }) => {
      jack(22, 6, 1);
      cage(60, 6, 54, 71, O);
      bell(85, 15, 19);
      rod(58, 14, 72, 34, 5, I);
      ball(72, 34, 5, U);
      box(4, 73, 112, 12, O);
      pin(33, 78);
    },
  ),

  show('lg_hour', 'Hour bell — an external hammer on the lifting arm', 155, 117, 'floor', ({ hour, box, S, ball, B }) => {
    hour(77, 7, 30);
    box(4, 102, 147, 12, S);
    ball(137, 91, 4, B);
  }),

  show(
    'lg_train',
    'Test train — paired wheels and transfer pinions',
    137,
    151,
    'floor',
    ({ cage, box, O, I, gear, U, B, chain }) => {
      cage(5, 5, 127, 130);
      box(7, 136, 121, 13, O);
      box(40, 8, 9, 121, I);
      box(88, 9, 10, 121, I);
      box(9, 57, 118, 9, I);
      gear(44, 40, 30);
      gear(93, 61, 23, U, 0.5);
      gear(44, 100, 30, B, 0.5);
      chain(33, 40, 89);
      chain(55, 40, 89);
      gear(44, 40, 12, I);
    },
  ),

  show(
    'lg_capstan',
    'Capstan — crank turns a ratchet over the winding drum',
    128,
    100,
    'floor',
    ({ turn, O, each, box, E, post, I, B, rod, U, pin }) => {
      turn(64, 23, O, [0, 33, 9, 33, 12, 26, 51, 26, 57, 35, 67, 35]);
      each(5, (i) => box(36, 40 + i * 6, 56, 5, E.bark));
      box(6, 17, 116, 10, O);
      post(114, 6, 4, 25, I);
      box(12, 85, 103, 12, I);
      box(28, 71, 73, 14, B);
      each(10, (i) => box(29 + i * 7, 70, 5, 11, B, 3));
      rod(104, 90, 89, 75, 5, U);
      pin(104, 90);
    },
  ),

  show(
    'lg_clavier',
    'Baton keyboard — two staggered ranks pull the wires',
    139,
    107,
    'floor',
    ({ cage, O, box, I, pin, each, line, rod, B, ball, E }) => {
      cage(6, 4, 126, 100, O);
      box(8, 54, 123, 7, I);
      box(8, 75, 123, 7, O);
      pin(13, 57);
      each(14, (i) => {
        let x = 17 + i * 8,
          y = 74 - (i % 2) * 22;
        line(x, 11, x, y, I[3]);
        rod(x, y, x + 5, y + 14, 6, i % 2 ? B : O, 3);
        ball(x + 5, y + 14, 4, E.wax);
      });
    },
  ),

  show(
    'lg_lunar',
    'Phase dial — gilt crescent above chapter ring',
    89,
    125,
    'floor',
    ({ post, O, box, S, dial, planet, B, disc, U, rim, I }) => {
      post(44, 73, 10, 42, O);
      box(13, 111, 62, 11, S);
      dial(44, 45, 39, false);
      planet(44, 34, 12, B);
      disc(39, 32, 9, U[1]);
      rim(44, 34, 13, I, 2);
    },
  ),

  show(
    'lg_feed',
    'Oil tank — three drip feeds into a catch basin',
    101,
    127,
    'floor',
    ({ cage, turn, B, each, post, I, pin, line, D, tub }) => {
      cage(5, 8, 91, 116);
      turn(50, 6, B, [0, 24, 6, 32, 39, 32, 48, 20]);
      each(3, (i) => {
        let x = 33 + 17 * i;
        post(x, 52, 4, 21, I);
        pin(x, 61, B);
        line(x, 74, x, 99, D[2]);
      });
      tub(50, 97, 36, 24, I);
      line(19, 98, 80, 98, D[3]);
    },
  ),

  show(
    'lg_cutter',
    'Wheel cutting bench — cutter over an indexing wheel',
    135,
    92,
    'floor',
    ({ stand, cage, gear, U, box, B, rod, I, pin, O, ball }) => {
      stand(67, 54, 127, 36);
      cage(49, 7, 60, 48);
      gear(77, 29, 15, U);
      box(54, 43, 45, 9, B);
      gear(29, 32, 19, B);
      rod(29, 32, 65, 32, 5, I);
      pin(29, 31);
      rod(86, 15, 124, 6, 5, O);
      ball(124, 6, 5, I);
    },
  ),

  show('lg_fall', 'Clock weight — chain over a return pulley', 91, 156, 'floor', ({ fall, plate, pin }) => {
    fall(5, 2, 80, 150, 72);
    plate(16, 124, 59, 16);
    pin(25, 128);
  }),

  show(
    'lg_fly',
    'Flyballs — linked levers above a drive pinion',
    79,
    113,
    'floor',
    ({ governor, plate, I, each, box, U, pin, B, gear, S }) => {
      governor(39, 4, 67);
      plate(15, 69, 49, 21, I);
      each(2, (i) => {
        box(14 + i * 43, 85, 9, 19, I);
        box(9 + i * 43, 97, 19, 8, U);
        pin(18 + i * 43, 100, B);
      });
      gear(39, 85, 13, B);
      box(8, 103, 63, 8, S);
    },
  ),

  show(
    'lg_barrel',
    'Striking drum — pin rows below lifted followers',
    135,
    94,
    'floor',
    ({ barrel, each, rod, B, box, U, pin }) => {
      barrel(6, 13, 123, 78);
      each(6, (i) => rod(25 + 15 * i, 6, 30 + 15 * i, 38, 3, B));
      box(14, 8, 108, 5, U);
      pin(22, 10);
      pin(109, 10);
    },
  ),
];
