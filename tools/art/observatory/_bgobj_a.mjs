// Roster
// obb_equator · Great equatorial · 228x236 · opposed weights balance the polar axis
// obb_orrery · Stopped worlds · 286x222 · a web of ice links the planets
// obb_opening · The slit · 340x308 · moon behind shutters, omit par_sil_moon
// obb_burst · Cistern break · 217x278 · water locked to a torn outlet
// obb_armillary · Great armillary · 222x283 · three circles on a fluted brass foot
// obb_passage · Transit bay · 178x276 · bearings bolted to a slit in the drum
// obb_quadrant · Mural quadrant · 238x228 · plumb and alidade on a graduated limb
import { landmark } from './_bgobj_kit.mjs';

export const ITEMS = [
  landmark(
    'obb_equator',
    'Great equatorial — opposed weights balance the polar axis',
    228,
    236,
    ({ masonry, S, turn, I, rod, B, scale, each, telescope, fringe, snow, fern }) => {
      masonry(39, 195, 150, 39, S);
      turn(112, 104, I, [0, 17, 14, 24, 20, 17, 74, 26, 81, 33, 94, 40]);
      rod(109, 106, 101, 65, 16, I);
      rod(99, 73, 59, 93, 6, B);
      rod(101, 75, 169, 92, 6, B);
      scale(115, 80, 57, 0.15, 2.87);
      rod(94, 58, 161, 140, 9, B);
      each(3, (i) => rod(135 + i * 8, 129 + i * 9, 160 + i * 8, 108 + i * 9, 10, I));
      telescope(101, 64, 193, -0.46, 26);
      fringe(36, 112, 30, 16);
      snow(39, 196, 149, 13);
      fern(96, 179, 33);
    },
  ),

  landmark(
    'obb_orrery',
    'Stopped worlds — a web of ice links the planets',
    286,
    222,
    ({ post, I, box, S, turn, B, each, rod, planet, G, rim, fringe, min, abs, snow }) => {
      post(142, 111, 16, 92, I);
      box(52, 200, 182, 19, S);
      turn(142, 115, B, [0, 70, 6, 70, 14, 50, 19, 50, 26, 30]);
      each(5, (i) => {
        let x = [17, 253, 71, 186, 114][i],
          y = [47, 61, 82, 27, 58][i];
        rod(142, 113 - i * 8, x, 113 - i * 8, 5, B);
        rod(x, 113 - i * 8, x, y, 4, B);
        planet(x, y, [11, 23, 15, 13, 7][i], i % 2 ? G : B, i);
        if (i === 1) rim(x, y, 27, B, 3);
        fringe(min(x, 142), 114 - i * 8, abs(142 - x), 14);
      });
      rod(142, 50, 142, 119, 8, B);
      post(142, 57, 5, 63, B);
      planet(142, 52, 27, B);
      rim(142, 52, 34, B, 3);
      snow(71, 202, 147, 10);
    },
  ),

  landmark(
    'obb_opening',
    'The slit — moon behind shutters, omit par_sil_moon',
    340,
    308,
    ({ dome, poly, Y, moon, stars, each, rod, I, post, arch, fringe }) => {
      dome(170, 175, 158);
      poly(Y[2], 151, 23, 193, 23, 237, 175, 119, 175);
      moon(174, 105, 32);
      stars(148, 147, 5, 9);
      each(2, (i) => {
        rod(150 + i * 44, 23, 116 + 123 * i, 175, 12, I);
        post(45 + i * 250, 179, 15, 126, I);
      });
      arch(170, 224, 37, 84);
      fringe(45, 178, 213, 32);
    },
  ),

  landmark(
    'obb_burst',
    'Cistern break — water locked to a torn outlet',
    217,
    278,
    ({ masonry, S, arch, I, box, cascade, each, shard, dice, fringe, snow }) => {
      masonry(46, 11, 139, 262, S);
      arch(115, 72, 39, 43, I);
      box(38, 95, 152, 15, I);
      cascade(57, 109, 104, 164);
      each(9, (i) => shard(i * 21, 276, dice(12, 39), dice(14, 65)));
      fringe(46, 109, 121, 48);
      snow(46, 13, 139);
    },
  ),

  landmark(
    'obb_armillary',
    'Great armillary — three circles on a fluted brass foot',
    222,
    283,
    ({ turn, B, box, S, globe, scale, rod, ball, G, snow, fringe }) => {
      turn(111, 194, B, [0, 18, 8, 32, 16, 20, 25, 11, 55, 15, 70, 52, 76, 52]);
      box(43, 269, 136, 12, S);
      globe(111, 105, 91, false);
      scale(111, 105, 76);
      rod(39, 36, 181, 176, 7, B);
      ball(111, 105, 18, G);
      snow(56, 270, 91, 8);
      fringe(97, 209, 31);
    },
  ),

  landmark(
    'obb_passage',
    'Transit bay — bearings bolted to a slit in the drum',
    178,
    276,
    ({ each, masonry, S, box, I, pin, rod, B, scale, ball, telescope, fern }) => {
      each(2, (i) => {
        let x = 3 + 113 * i;
        masonry(x, 2, 58, 270, S);
        box(x + 7, 6, 44, 245, I);
        each(7, (j) => pin(x + 34, 24 + j * 34));
        box(x, 249, 59, 24, S);
      });
      rod(18, 128, 18, 146, 6, B);
      rod(160, 128, 160, 146, 6, B);
      scale(89, 128, 75, 0.02, 3.12);
      ball(15, 129, 8, B);
      ball(163, 129, 8, B);
      rod(25, 128, 151, 128, 11, B);
      telescope(89, 128, 179, -1.18, 17);
      fern(31, 246, 61);
    },
  ),

  landmark(
    'obb_quadrant',
    'Mural quadrant — plumb and alidade on a graduated limb',
    238,
    228,
    ({ masonry, S, scale, each, rod, cos, tau, sin, B, A, chain, ball, snow, fringe }) => {
      masonry(6, 6, 226, 219, S, 1, 31);
      scale(18, 18, 194, 0, 1.57, 90);
      scale(18, 18, 167, 0, 1.57, 45);
      each(7, (i) => rod(18, 18, 18 + 190 * cos((i * tau) / 24), 18 + 190 * sin((i * tau) / 24), 4, B));
      rod(18, 18, 210, 110, 9, A);
      chain(40, 28, 144);
      ball(40, 175, 6, B);
      ball(18, 18, 13, B);
      snow(7, 7, 221);
      fringe(141, 20, 46);
    },
  ),
];
