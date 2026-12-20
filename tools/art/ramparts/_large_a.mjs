// Roster
// lg_roost · The abandoned nest · 157x90 · ring mail and a shield tangled in wool
// lg_call · Alarm frame · 104x101 · bell and hammer on oak
// lg_hoard · Hoarding section · 143x127 · raised shutter and drop hatch
// lg_springald · Springald · 136x71 · twisted skeins and a drawn bolt
// lg_watch · Beacon stand · 64x132 · pitch in an iron cage
// lg_crane · Stone crane · 127x118 · a slung drop box under the jib
// lg_hatch · Stair head · 111x84 · trap frame with raised lid
// lg_wreck · Burnt springald · 144x79 · the bowstring has parted
// lg_mast · Signal station · 91x132 · storm lamp under a vane
import { show } from './_large_kit.mjs';

export const ITEMS = [
  show(
    'lg_roost',
    'The abandoned nest — ring mail and a shield tangled in wool',
    157,
    90,
    'floor',
    ({ each, box, S, nest, ball, dice, E, sticks, bone, rod, K, mail }) => {
      each(7, (i) => box(14 + 18 * i, 70, 20, 16, S));
      nest(4, 77, 147, 64);
      each(18, (i) => ball(dice(94, 125), dice(25, 38), dice(3, 7), E.marble, 2));
      sticks(9, 41, 54, 14);
      sticks(87, 32, 50, 16);
      bone(79, 31, 111, 13);
      rod(75, 48, 131, 7, 4, K);
      mail(48, 62, 11, 4);
      sticks(32, 77, 84, 13);
    },
  ),

  show(
    'lg_call',
    'Alarm frame — bell and hammer on oak',
    104,
    101,
    'floor',
    ({ loft, box, S, wheel, I, rod, O, lash, ball, pin, B }) => {
      loft(52, 8, 94, 21);
      box(13, 90, 78, 8, S);
      wheel(76, 21, 12, I);
      rod(77, 14, 84, 86, 3, O);
      lash(84, 76);
      rod(18, 61, 27, 49, 5, I);
      ball(27, 48, 6, I);
      pin(17, 62, B);
    },
  ),

  show(
    'lg_hoard',
    'Hoarding section — raised shutter and drop hatch',
    143,
    127,
    'floor',
    ({ hoard, box, S, I, D, each, pin }) => {
      hoard(7, 8, 2);
      box(4, 117, 135, 8, S);
      box(69, 75, 64, 7, I);
      box(74, 77, 50, 4, D);
      each(2, (i) => pin(78 + i * 40, 79));
    },
  ),

  show('lg_springald', 'Springald — twisted skeins and a drawn bolt', 136, 71, 'floor', ({ spring, each, box, S, pin }) => {
    spring(4, 4);
    each(2, (i) => box(10 + i * 77, 59, 23, 10, S));
    pin(19, 62);
    pin(94, 62);
  }),

  show(
    'lg_watch',
    'Beacon stand — pitch in an iron cage',
    64,
    132,
    'floor',
    ({ tripod, I, post, each, rod, ball, K, fire, box, lash }) => {
      tripod(32, 60, 69, 26, I);
      post(32, 42, 5, 32, I);
      each(5, (i) => rod(11 + i * 10, 23, 21 + i * 5, 47, 6, I));
      each(8, (i) => ball(15 + i * 5, 27, 4, K));
      each(3, (i) => fire(22 + i * 10, 21 - (i % 2) * 2));
      box(8, 27, 48, 6, I);
      box(16, 43, 32, 6, I);
      lash(31, 69);
    },
  ),

  show(
    'lg_crane',
    'Stone crane — a slung drop box under the jib',
    127,
    118,
    'floor',
    ({ post, O, rod, box, wheel, I, chain, each, ball, dice, S, B }) => {
      post(21, 6, 7, 106, O);
      rod(21, 63, 85, 13, 10, O);
      box(6, 8, 114, 11, O);
      wheel(101, 17, 10, I);
      wheel(22, 76, 16, O);
      rod(33, 72, 96, 10, 2, I);
      chain(111, 18, 51);
      rod(111, 66, 73, 88, 3, I);
      rod(111, 66, 121, 89, 3, I);
      each(6, (i) => ball(75 + i * 8, dice(84, 95), 5, S));
      box(70, 91, 54, 18, O);
      each(2, (i) => box(73 + 43 * i, 85, 6, 25, I));
      box(5, 105, 55, 11, S);
      rod(29, 78, 43, 83, 4, B);
    },
  ),

  show('lg_hatch', 'Stair head — trap frame with raised lid', 111, 84, 'floor', ({ each, plank, box, I, rod, O, D, rim }) => {
    each(7, (i) => plank(18 + 10 * i, 14, 10, 53));
    each(2, (i) => box(16, 18 + 31 * i, 75, 6, I));
    rod(18, 50, 5, 76, 5, I);
    box(5, 67, 100, 13, O);
    box(17, 70, 72, 7, D);
    each(2, (i) => box(23 + 51 * i, 61, 9, 17, I));
    rim(54, 30, 7, I);
  }),

  show('lg_wreck', 'Burnt springald — the bowstring has parted', 144, 79, 'floor', ({ spring, box, K, rod, sticks, chain }) => {
    spring(7, 9, true);
    box(11, 64, 108, 11, K);
    rod(49, 14, 122, 69, 5, K);
    sticks(62, 66, 51, 12);
    chain(45, 17, 26);
  }),

  show(
    'lg_mast',
    'Signal station — storm lamp under a vane',
    91,
    132,
    'floor',
    ({ post, O, vane, each, rod, box, S, I, lantern, rim, K, turn, B, lash }) => {
      post(45, 33, 6, 91, O);
      vane(45, 4);
      each(2, (i) => rod(45, 78, 10 + 69 * i, 124, 6, O));
      box(7, 119, 76, 11, S);
      box(9, 30, 75, 7, I);
      lantern(19, 40, true);
      rim(69, 47, 11, K);
      turn(69, 47, B, [0, 3, 13, 4, 24, 10, 29, 11]);
      lash(45, 33);
    },
  ),
];
