// Roster
// rpb_battery · Wall battery · 202x249 · springald over an open fighting slit
// rpb_postern · Postern · 272x229 · an unbarred stair on the inner wall
// rpb_span · Wind bridge · 290x205 · radial joints carry the parapet
// rpb_beacon · Beacon tower · 133x287 · cold fuel in a high iron basket
// rpb_shell · Sheared turret · 219x276 · lead sheets sag over the blackened wall
// rpb_privy · Garderobe · 132x245 · projecting bay with a waste chute
import { landmark } from './_bgobj_kit.mjs';

export const ITEMS = [
  landmark(
    'rpb_battery',
    'Wall battery — springald over an open fighting slit',
    202,
    249,
    ({ rubble, battlement, box, O, spring, shutter, claw }) => {
      rubble(12, 86, 178, 162);
      battlement(12, 85, 178);
      box(17, 59, 161, 13, O);
      spring(37, 4);
      shutter(53, 137, 70, 66);
      claw(40, 133, 42);
    },
  ),

  landmark(
    'rpb_postern',
    'Postern — an unbarred stair on the inner wall',
    272,
    229,
    ({ rubble, arch, stair, rod, O, each, post, I, turf }) => {
      rubble(193, 34, 76, 194);
      arch(230, 39, 23, 78);
      stair(16, 228, 16);
      rod(19, 190, 195, 80, 5, O);
      each(4, (i) => post(25 + i * 54, 186 - i * 34, 4, 39, I));
      turf(10, 228, 153, 10);
    },
  ),

  landmark(
    'rpb_span',
    'Wind bridge — radial joints carry the parapet',
    290,
    205,
    ({ arch, S, each, rubble, battlement, box, rod }) => {
      arch(145, 149, 102, 56, S, 0);
      each(2, (i) => rubble(4 + i * 239, 39, 43, 164));
      battlement(7, 35, 276);
      box(9, 44, 271, 11, S);
      each(2, (i) => rod(39 + i * 211, 49, 29 + i * 231, 128, 17, S));
    },
  ),

  landmark(
    'rpb_beacon',
    'Beacon tower — cold fuel in a high iron basket',
    133,
    287,
    ({ tower, post, I, sticks, each, rod, box, shutter }) => {
      tower(65, 115, 54);
      post(65, 56, 8, 58, I);
      sticks(36, 44, 46, 33);
      each(7, (i) => rod(23 + i * 14, 29, 44 + i * 7, 66, 5, I));
      box(19, 29, 92, 8, I);
      box(39, 61, 53, 7, I);
      shutter(44, 172, 45, 48);
    },
  ),

  landmark(
    'rpb_shell',
    'Sheared turret — lead sheets sag over the blackened wall',
    219,
    276,
    ({ tower, each, rod, L, I, dice, K, scorch, path, D, claw, sticks }) => {
      tower(109, 102, 95);
      each(5, (i) => {
        rod(21 + i * 27, 17 + i * 17, 70 + i * 29, 104, 19, L);
        rod(21 + i * 27, 9 + i * 17, 70 + i * 29, 99, 4, I);
      });
      each(13, (i) => {
        let x = dice(42, 165);
        rod(x, 110, x + 9, dice(138, 199), dice(3, 12), K, 1);
      });
      scorch(115, 153, 61);
      scorch(77, 159, 39);
      scorch(138, 171, 24);
      path(D[0], 154, 122, 142, 155, 158, 164, 150, 182);
      claw(98, 170, 61);
      sticks(69, 135, 81, 21);
    },
  ),

  landmark(
    'rpb_privy',
    'Garderobe — projecting bay with a waste chute',
    132,
    245,
    ({ rubble, tower, turn, S, box, L, shutter }) => {
      rubble(3, 58, 55, 187);
      tower(76, 75, 45, 65, 169);
      turn(77, 159, S, [0, 45, 10, 45, 13, 32, 25, 32, 28, 22, 39, 22, 43, 10]);
      box(74, 171, 18, 62, L);
      shutter(59, 92, 35, 42);
    },
  ),
];
