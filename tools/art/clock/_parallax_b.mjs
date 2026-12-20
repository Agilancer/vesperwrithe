// Roster
// par_bench · Cutting room · 512x184 · spare cases beyond the mill
// par_winder · Winders gallery · 512x218 · a crank and haul chain
// par_stair · Service stair · 512x240 · crossing the oil guides
// par_oil · Lubrication store · 512x168 · reservoirs and dark drips
// par_pit · Pendulum pit · 512x256 · long rods behind the gallery
// par_drive · Drive wheel pit · 512x184 · a great wheel and its pinions
// par_governor · Governor room · 512x206 · paired fans in brass collars
// par_motion · Motion works · 512x192 · arbors between the dial webs
import { strip } from './_parallax_kit.mjs';

export const ITEMS = [
  strip(
    'par_bench',
    'Cutting room — spare cases beyond the mill',
    184,
    'room',
    ({ each, walnut, stand, gear, plate, box, I, dial, post, T, O }) => {
      each(8, (i) => walnut(i * 64 - 7, 4, 64, 179));
      stand(149, 144, 198, 38);
      gear(106, 111, 33);
      plate(156, 111, 59, 32);
      box(161, 88, 10, 38, I);
      dial(371, 91, 71, false);
      post(461, 0, 9, T, O);
    },
  ),

  strip(
    'par_winder',
    'Winders gallery — a crank and haul chain',
    218,
    'room',
    ({ masonry, W, T, S, cage, box, I, plate, B, wheel, O, gear, rod, ball, fall }) => {
      masonry(0, 0, W, T, S, 2, 31);
      cage(43, 63, 178, 153);
      box(45, 128, 175, 16, I);
      plate(112, 118, 34, 34, B);
      wheel(129, 135, 62, O);
      gear(129, 135, 30);
      rod(129, 135, 92, 107, 6, I);
      ball(91, 107, 7, B);
      fall(306, 0, 94, 218, 132);
    },
  ),

  strip(
    'par_stair',
    'Service stair — crossing the oil guides',
    240,
    'room',
    ({ masonry, W, T, E, arch, stair, box, S, post, I, fall }) => {
      masonry(0, 0, W, T, E.hall, 1, 24);
      arch(381, 25, 23, 74);
      stair(142, 239, 20);
      box(362, 99, 83, 10, S);
      post(433, 108, 10, 130, I);
      fall(37, 0, 82, 240, 59);
    },
  ),

  strip(
    'par_oil',
    'Lubrication store — reservoirs and dark drips',
    168,
    'room',
    ({ each, plate, I, oil, turn, B, box, W, O }) => {
      each(8, (i) => plate(i * 64 - 9, 0, 64, 165, I));
      each(4, (i) => {
        let x = 73 + 117 * i;
        oil(x, 99, 64);
        turn(x, 26 + i * 6, B, [0, 16, 7, 25, 45, 25, 56, 7, 69 - i * 6, 4]);
        box(x - 32, 87, 64, 8, I);
      });
      box(0, 153, W, 15, O);
    },
  ),

  strip(
    'par_pit',
    'Pendulum pit — long rods behind the gallery',
    256,
    'room',
    ({ each, arch, rod, B, ball, plate, box, W, I }) => {
      each(3, (i) => {
        let x = 81 + i * 168;
        arch(x, 88, 68, 168);
        let u = x + [34, -19, 6][i];
        rod(x, 10, u, 188, 5, B);
        ball(u, 187, 28, B);
        plate(x - 12, 4, 25, 17);
      });
      box(0, 229, W, 15, I);
    },
  ),

  strip(
    'par_drive',
    'Drive wheel pit — a great wheel and its pinions',
    184,
    'room',
    ({ box, W, I, each, post, gear, U, B, chain }) => {
      box(0, 93, W, 14, I);
      each(3, (i) => {
        let x = [105, 230, 331][i];
        post(x, 4, 7, 178, I);
        gear(x, 100, [78, 47, 54][i], i === 1 ? U : B, (i % 2) * 0.5);
      });
      gear(105, 100, 27, U);
      chain(454, 0, 183);
    },
  ),

  strip('par_governor', 'Governor room — paired fans in brass collars', 206, 'room', ({ louvre, governor, box, W, I, shaft }) => {
    louvre(25, 8, 454, 136);
    governor(148, 42, 132);
    governor(378, 79, 95);
    box(0, 178, W, 28, I);
    shaft(10, 36, 472);
  }),

  strip('par_motion', 'Motion works — arbors between the dial webs', 192, 'room', ({ each, rod, I, plate, gear, U, pin }) => {
    each(5, (i) => rod(301, 0, 127 * i, 190, 10, I));
    plate(58, 77, 397, 36, I);
    gear(177, 94, 52);
    gear(267, 94, 38, U, 0.5);
    gear(374, 94, 69);
    gear(374, 94, 18, I);
    pin(267, 94);
  }),
];
