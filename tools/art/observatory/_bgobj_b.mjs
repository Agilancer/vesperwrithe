// Roster
// obb_sphere · Atlas globe · 185x222 · sky blue enamel in a horizon ring
// obb_matins · Time bell · 212x238 · rime grips the clapper and yoke
// obb_flight · Upper flight · 303x252 · snow seals the landing to the dome
// obb_astronomical · Star clock · 236x264 · sun hand and planetary subdials
// obb_collapse · Fallen meridians · 318x197 · torn shell over a crushed drum
// obb_prison · The last sight · 141x239 · a tube visible inside split blue ice
import { landmark } from './_bgobj_kit.mjs';

export const ITEMS = [
  landmark(
    'obb_sphere',
    'Atlas globe — sky blue enamel in a horizon ring',
    185,
    222,
    ({ stand, I, globe, each, stars, dice, rod, B, post, fringe }) => {
      stand(92, 161, 128, 58, I);
      globe(92, 82, 68);
      each(6, (i) => stars(54, dice(43, 121), 6, 9));
      rod(14, 82, 171, 82, 8, B);
      each(2, (i) => post(23 + i * 138, 82, 6, 81, B));
      fringe(64, 164, 47);
    },
  ),

  landmark(
    'obb_matins',
    'Time bell — rime grips the clapper and yoke',
    212,
    238,
    ({ each, rod, O, post, box, I, chain, bell, fringe, snow, fern, shard }) => {
      each(2, (i) => {
        let x = 31 + i * 150;
        rod(x, 97, 106, 29, 15, O);
        post(x, 15, 12, 215, O);
        box(x - 19, 216, 38, 20, I);
      });
      box(6, 15, 200, 18, O);
      box(43, 48, 126, 14, I);
      chain(106, 31, 20);
      bell(106, 61, 54);
      fringe(47, 153, 115, 21);
      fringe(46, 61, 67, 21);
      snow(7, 16, 197, 12);
      fern(172, 198, 63);
      shard(76, 233, 42, 71);
    },
  ),

  landmark(
    'obb_flight',
    'Upper flight — snow seals the landing to the dome',
    303,
    252,
    ({ masonry, S, arch, stair, each, snow, dice, rod, I, post, drift, T }) => {
      masonry(234, 102, 64, 147, S);
      arch(265, 29, 22, 74);
      stair(7, 249, 21);
      each(21, (i) => snow(5 + i * 11, 243 - i * 7, 14, dice(3, 12)));
      rod(7, 205, 233, 60, 6, I);
      each(6, (i) => post(14 + 43 * i, 200 - 28 * i, 3, 44, I));
      drift(T, 24);
    },
  ),

  landmark(
    'obb_astronomical',
    'Star clock — sun hand and planetary subdials',
    236,
    264,
    ({ masonry, S, clock, scale, each, cos, sin, globe, wheel, B, planet, G, rod, A, ball, fringe, snow }) => {
      masonry(29, 138, 178, 123, S);
      clock(118, 117, 111);
      scale(118, 117, 87);
      each(4, (i) => {
        let f = i * 1.57 + 0.8;
        let x = 118 + 61 * cos(f),
          y = 117 + 61 * sin(f);
        if (i === 0) clock(x, y, 22);
        if (i === 1) globe(x, y, 13, false);
        if (i === 2) wheel(x, y, 19, B, 12);
        if (i === 3) planet(x, y, 19, G);
      });
      rod(118, 117, 175, 29, 4, A);
      ball(175, 29, 10, B);
      fringe(73, 220, 94);
      snow(30, 250, 173, 8);
    },
  ),

  landmark(
    'obb_collapse',
    'Fallen meridians — torn shell over a crushed drum',
    318,
    197,
    ({ masonry, S, each, rim, I, rod, B, fringe, shard, dice, drift, T }) => {
      masonry(9, 126, 293, 69, S, 1);
      each(4, (i) => {
        rim(143, 158, 151 - i * 17, I, 9, 3.14, 4.75 - i * 0.23);
        rod(135 + i * 29, 55 + i * 12, 293, 148 + i * 11, 10, I);
      });
      rod(139, 10, 143, 66, 9, B);
      fringe(26, 75, 18, 33);
      each(13, (i) => shard(10 + i * 22, 195, 22, dice(14, 63)));
      drift(T, 17);
    },
  ),

  landmark(
    'obb_prison',
    'The last sight — a tube visible inside split blue ice',
    141,
    239,
    ({ shard, telescope, each, path, F, fern, snow }) => {
      shard(21, 235, 94, 222);
      telescope(71, 116, 118, -1.08, 16);
      each(4, (i) => shard(8 + 31 * i, 236, 26, [93, 61, 82, 137][i]));
      path(F[3], 68, 24, 55, 82, 79, 91, 60, 166);
      fern(63, 189, 63);
      snow(7, 234, 127, 16);
    },
  ),
];
