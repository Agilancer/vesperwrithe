// Roster
// sf_crank · Square crank · 32x44 · upright in a socket
// sf_seat · Turners stool · 28x23 · low seat and a foot bar
// sf_lamp · Work lamp · 35x97 · tall stem and reflector
// sf_bob · Pendulum bob · 45x42 · a loose rod in its cradle
// sf_hammer · Spare hammer · 47x23 · strapped striking face
// sf_clapper · Loose clapper · 51x19 · forged eye and striking bulb
// sf_hob · Gear hob · 36x59 · screw flutes in a stand
// sf_barrel · Cylinder blank · 34x43 · brass sleeve on blocks
// sf_drawing · Mechanism plan · 53x66 · circles set out on parchment
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop('sf_crank', 'Square crank — upright in a socket', 32, 44, 'floor', ({ box, O, rod, I, B, post }) => {
    box(3, 33, 25, 9, O);
    rod(10, 37, 10, 12, 6, I);
    rod(10, 12, 25, 12, 5, B);
    post(25, 3, 3, 18, O);
  }),

  prop('sf_seat', 'Turners stool — low seat and a foot bar', 28, 23, 'floor', ({ stand, box, O, rod, I }) => {
    stand(14, 7, 24, 14);
    box(3, 4, 22, 5, O);
    rod(8, 17, 21, 17, 2, I);
  }),

  prop('sf_lamp', 'Work lamp — tall stem and reflector', 35, 97, 'floor', ({ post, B, box, I, lantern, U }) => {
    post(16, 25, 5, 66, B);
    box(4, 89, 27, 6, I);
    lantern(16, 7, true);
    box(3, 10, 26, 5, U);
  }),

  prop('sf_bob', 'Pendulum bob — a loose rod in its cradle', 45, 42, 'floor', ({ stand, O, rod, B, ball, pin }) => {
    stand(22, 28, 39, 12, O);
    rod(12, 31, 29, 4, 5, B);
    ball(21, 23, 14, B);
    pin(21, 23);
  }),

  prop('sf_hammer', 'Spare hammer — strapped striking face', 47, 23, 'floor', ({ rod, O, box, I, B, pin }) => {
    rod(5, 18, 37, 9, 5, O);
    box(29, 4, 14, 16, I);
    box(38, 4, 5, 16, B);
    pin(33, 10);
  }),

  prop('sf_clapper', 'Loose clapper — forged eye and striking bulb', 51, 19, 'floor', ({ rim, I, rod, ball, pin }) => {
    rim(8, 11, 6, I);
    rod(12, 11, 47, 12, 5, I);
    ball(38, 10, 7, I);
    pin(37, 9);
  }),

  prop('sf_hob', 'Gear hob — screw flutes in a stand', 36, 59, 'floor', ({ tripod, I, post, U, each, rod, B }) => {
    tripod(18, 27, 30, 13, I);
    post(18, 4, 6, 23, U);
    each(5, (i) => rod(12, 8 + i * 4, 23, 5 + i * 4, 3, B));
  }),

  prop('sf_barrel', 'Cylinder blank — brass sleeve on blocks', 34, 43, 'floor', ({ stand, I, turn, B, pin }) => {
    stand(17, 31, 30, 10, I);
    turn(17, 4, B, [0, 12, 3, 12, 4, 10, 25, 10, 28, 12]);
    pin(14, 10);
  }),

  prop(
    'sf_drawing',
    'Mechanism plan — circles set out on parchment',
    53,
    66,
    'floor',
    ({ tripod, box, O, E, rim, I, line, S }) => {
      tripod(26, 36, 28, 21);
      box(3, 5, 47, 33, O);
      box(6, 8, 41, 27, E.marble, 2);
      rim(19, 20, 10, I, 2);
      rim(35, 20, 6, I, 2);
      line(9, 20, 43, 20, S[1]);
    },
  ),
];
