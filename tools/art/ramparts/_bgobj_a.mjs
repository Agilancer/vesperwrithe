// Roster
// rpb_bartizan · Windward tower · 212x319 · a bartizan above a stepped corbel
// rpb_alarm · Open alarm loft · 168x312 · reinforced bell posts on stone
// rpb_hoarding · Three storey curtain · 324x242 · a shutter left open
// rpb_nest · Nest tower · 246x282 · broken crenels and mail in sticks
// rpb_breach · Glacis · 313x237 · rubble spills through a lost bay
// rpb_winch · Gatehouse · 300x288 · a timber winch house between lead caps
// rpb_turret · Stair turret · 176x345 · a narrow shaft with ascending openings
import { landmark } from './_bgobj_kit.mjs';

export const ITEMS = [
  landmark(
    'rpb_bartizan',
    'Windward tower — a bartizan above a stepped corbel',
    212,
    319,
    ({ tower, turn, S, shutter, claw }) => {
      tower(89, 109, 77, 98);
      turn(164, 214, S, [0, 32, 8, 32, 18, 21, 36, 12, 47, 7]);
      tower(164, 157, 32, 45, 218);
      shutter(57, 169, 45, 48);
      claw(103, 250, 45);
    },
  ),

  landmark(
    'rpb_alarm',
    'Open alarm loft — reinforced bell posts on stone',
    168,
    312,
    ({ rubble, loft, poly, L, each, rod, arch, O, wheel, I, lash }) => {
      rubble(16, 128, 136, 183);
      loft(84, 52, 145, 20);
      poly(L[2], 4, 54, 82, 6, 163, 54);
      each(5, (i) => rod(82, 6, 5 + i * 39, 54, 4, L));
      arch(84, 232, 25, 80);
      rod(107, 115, 127, 144, 4, O);
      wheel(127, 144, 7, I);
      rod(133, 144, 133, 238, 4, O);
      lash(133, 235);
    },
  ),

  landmark('rpb_hoarding', 'Three storey curtain — a shutter left open', 324, 242, ({ rubble, hoard, arch, turf, claw }) => {
    rubble(13, 49, 296, 192);
    hoard(32, 12, 4);
    arch(173, 166, 28, 76);
    turf(26, 240, 92, 11);
    claw(65, 146, 51);
  }),

  landmark(
    'rpb_nest',
    'Nest tower — broken crenels and mail in sticks',
    246,
    282,
    ({ tower, nest, scorch, claw, bone, sticks }) => {
      tower(123, 78, 94);
      nest(9, 71, 222, 62);
      scorch(67, 175, 29);
      scorch(86, 154, 14);
      scorch(51, 182, 12);
      claw(83, 135, 48);
      bone(91, 29, 131, 43);
      sticks(167, 103, 49, 21);
    },
  ),

  landmark(
    'rpb_breach',
    'Glacis — rubble spills through a lost bay',
    313,
    237,
    ({ rubble, battlement, each, dice, round, abs, box, S, turf }) => {
      rubble(4, 54, 84, 180);
      rubble(224, 97, 85, 136);
      battlement(4, 53, 84);
      battlement(224, 96, 85);
      each(11, (i) => {
        let h = dice(18, 51) + round(abs(i - 5) * 17);
        rubble(80 + i * 14, 235 - h, 16, h, false);
      });
      each(48, (i) => {
        let x = dice(34, 278),
          y = round(222 - abs(x - 148) * 0.4) + dice(-11, 10);
        box(x, y, 17, 10, S, dice(1, 3));
      });
      turf(6, 234, 265, 11);
    },
  ),

  landmark(
    'rpb_winch',
    'Gatehouse — a timber winch house between lead caps',
    300,
    288,
    ({ rubble, arch, each, tower, hoard, box, O, pin, chain, I, wheel, rim, rod, ball, B }) => {
      rubble(21, 97, 252, 191);
      arch(150, 166, 55, 122);
      each(2, (i) => tower(46 + 208 * i, 72, 37, 60));
      hoard(86, 14, 2);
      box(103, 48, 95, 15, O);
      each(2, (i) => pin(109 + i * 81, 55));
      chain(158, 55, 71);
      chain(134, 55, 71);
      box(126, 120, 41, 9, I);
      wheel(146, 55, 31, O);
      rim(146, 55, 31, I, 4);
      rim(146, 55, 13, I, 5);
      rod(146, 55, 169, 42, 6, I);
      ball(169, 42, 5, O);
      ball(146, 55, 8, B);
      pin(146, 55, I);
    },
  ),

  landmark(
    'rpb_turret',
    'Stair turret — a narrow shaft with ascending openings',
    176,
    345,
    ({ rubble, battlement, tower, each, box, S, D }) => {
      rubble(8, 43, 119, 302);
      battlement(8, 42, 119);
      tower(132, 129, 35, 73);
      each(4, (i) => {
        box(24 + i * 17, 248 - i * 56, 21, 37, S);
        box(27 + i * 17, 251 - i * 56, 15, 31, D);
      });
    },
  ),
];
