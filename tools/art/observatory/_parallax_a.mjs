// Roster
// par_shutter · Open crown · 512x232 · a split dome reveals the winter sky
// par_presses · East stores · 512x192 · behind glass, the locked instruments
// par_maps · Chart room · 512x208 · a painted atlas over the copying table
// par_transit · The noon slit · 512x248 · a polar sight between stone piers
// par_atlases · Frozen folios · 512x160 · frost binds the spines into blocks
// par_stair · The corkscrew · 512x240 · buried stairs to the shutter level
// par_computers · Empty desks · 512x184 · the last calculation lies under snow
// par_grotto · The lost room · 512x216 · ribs remain in the ice cave
// par_rings · Conjunction hall · 512x256 · model skies in three scales
// par_polish · Lens mill · 512x176 · treadles frozen beside the cooling trough
// par_regulators · Star time · 512x224 · regulators alongside the master dial
import { strip } from './_parallax_kit.mjs';

export const ITEMS = [
  strip(
    'par_shutter',
    'Open crown — a split dome reveals the winter sky',
    232,
    'room',
    ({ masonry, W, S, each, rod, I, poly, Y, stars, box, B, fringe, post, telescope }) => {
      masonry(0, 142, W, 90, S, 1);
      each(9, (i) => rod(256 + (i - 4) * 29, -4, i * 64, 146, 12, I));
      poly(Y[2], 267, 0, 324, 0, 352, 142, 268, 142);
      stars(265, 43, 6, 10);
      box(0, 137, W, 13, B);
      fringe(191, 149, 161, 24);
      post(260, 119, 17, 110, S);
      telescope(260, 114, 154, -0.84, 16);
    },
  ),

  strip(
    'par_presses',
    'East stores — behind glass, the locked instruments',
    192,
    'room',
    ({ each, box, O, G, clock, globe, telescope, fern, pin, B, drift, T }) => {
      each(6, (i) => {
        let x = i * 85 + 2;
        box(x, 18, 83, 172, O);
        box(x + 5, 25, 73, 131, G, 1);
        each(2, (j) => {
          let y = 83 + j * 68;
          box(x + 5, y, 73, 6, O);
          if (i === 3) clock(x + 41, y - 31, 24);
          else if ((i + j) % 3) globe(x + 40, y - 30, 14 + i, i % 2);
          else telescope(x + 39, y - 18, 56, -0.35, 9);
        });
        fern(x + 8, 147, 51);
        box(x + 6, 164, 70, 20, O);
        pin(x + 38, 174, B);
      });
      drift(T, 13);
    },
  ),

  strip(
    'par_maps',
    'Chart room — a painted atlas over the copying table',
    208,
    'room',
    ({ rect, W, T, G, each, stars, dice, chart, stand, box, B, fringe }) => {
      rect(0, 0, W, T, G[0]);
      each(6, (i) => stars(64 * i, dice(32, 75), 6));
      chart(24, 44, 135, 108);
      chart(195, 20, 82, 92);
      chart(298, 27, 163, 131);
      stand(187, 165, 134, 40);
      each(5, (i) => box(151 + i * 8, 149 - i, 7, 13 + i, B));
      fringe(124, 169, 72);
    },
  ),

  strip(
    'par_transit',
    'The noon slit — a polar sight between stone piers',
    248,
    'room',
    ({ masonry, W, T, S, rect, Y, each, box, I, post, B, scale, telescope, drift }) => {
      masonry(0, 0, W, T, S, 1, 45);
      rect(289, 0, 45, 211, Y[3]);
      each(2, (i) => {
        box(278 + i * 55, 0, 12, 218, I);
        post(209 + i * 59, 118, 16, 126, S);
      });
      box(197, 110, 85, 14, B);
      scale(238, 105, 74, 0.38, 2.74);
      telescope(238, 105, 179, -0.58, 17);
      drift(T, 27);
    },
  ),

  strip(
    'par_atlases',
    'Frozen folios — frost binds the spines into blocks',
    160,
    'room',
    ({ each, box, G, dice, O, snow, W, post, fringe }) => {
      each(4, (j) => {
        each(16, (i) => {
          let x = i * 32,
            y = j * 40;
          box(x, y + 6, 31, 33, G, 1);
          each(6, (a) => box(x + 5 * a, y + dice(4, 11), 5, 31, O, i % 3));
          snow(x, y + 12, 31, 8);
        });
        box(0, j * 40 + 37, W, 5, O);
      });
      each(5, (i) => post(12 + i * 124, 1, 7, 156, O));
      fringe(20, 40, 134, 19);
      fringe(313, 80, 93, 27);
    },
  ),

  strip(
    'par_stair',
    'The corkscrew — buried stairs to the shutter level',
    240,
    'room',
    ({ masonry, W, T, S, arch, stair, box, post, I, fringe, drift }) => {
      masonry(0, 0, W, T, S, 1);
      arch(168, 154, 26, 85);
      stair(218, 239, 24);
      box(482, 65, 34, 175, S);
      arch(485, 18, 20, 54);
      post(49, 0, 19, 237, S);
      post(373, 0, 12, 237, I);
      fringe(371, 13, 33, 20);
      drift(T, 38);
    },
  ),

  strip(
    'par_computers',
    'Empty desks — the last calculation lies under snow',
    184,
    'room',
    ({ each, box, O, post, S, globe, chart, stand, E, turn, B, snow, fringe }) => {
      each(16, (i) => box(i * 32 - 11, 0, 32, 182, O, 1));
      each(3, (i) => {
        let x = [69, 228, 414][i];
        if (i === 1) {
          post(x, 57, 11, 125, S);
          globe(x, 49, 32);
          return;
        }
        chart(x - 46, 22, 92, 82);
        stand(x, 146, 117, 36);
        box(x - 28, 136, 36, 8, E.marble);
        turn(x + 29, 128, B, [0, 3, 4, 3, 6, 6, 15, 6]);
        snow(x - 48, 145, 111, 6);
      });
      fringe(0, 0, 237, 28);
    },
  ),

  strip(
    'par_grotto',
    'The lost room — ribs remain in the ice cave',
    216,
    'room',
    ({ cascade, rim, I, tau, fringe, W, each, shard, T, dice, drift }) => {
      cascade(36, 38, 225, 178);
      cascade(329, 66, 123, 150);
      rim(297, 189, 153, I, 11, 3.14, tau);
      fringe(0, 0, W, 20);
      each(13, (i) => shard(i * 42, T, dice(27, 60), dice(12, 44)));
      drift(T, 35);
    },
  ),

  strip(
    'par_rings',
    'Conjunction hall — model skies in three scales',
    256,
    'room',
    ({ rect, W, T, G, each, stars, post, B, globe, fringe, box, S }) => {
      rect(0, 0, W, T, G[0]);
      each(5, (i) => stars(90 * i, 49, 8));
      each(3, (i) => {
        let x = [80, 236, 421][i],
          r = [37, 49, 67][i];
        post(x, 172, 10 + i * 4, 81, B);
        globe(x, 166 - r, r, false);
        fringe(x - 18, 165, 37);
      });
      box(0, 243, W, 12, S);
    },
  ),

  strip(
    'par_polish',
    'Lens mill — treadles frozen beside the cooling trough',
    176,
    'room',
    ({ masonry, W, T, S, each, stand, wheel, O, rod, I, box, ball, G, B, F, pin, post, turn, line, fringe, drift }) => {
      masonry(0, 0, W, T, S, 1);
      each(2, (i) => {
        let x = [76, 423][i];
        stand(x, 116, 113, 57);
        wheel(x - 14, 128, i ? 32 : 41, O);
        rod(x - 14, 128, x + 28, 156, 4, I);
        box(x + 22, 153, 28, 6, O);
        box(x + 31, 81, 15, 36, I);
        ball(x + 37, 82, 13, G);
        if (i) rod(x + 37, 82, x + 4, 60, 5, B);
      });
      stand(237, 130, 139, 42);
      box(161, 98, 153, 39, O);
      box(167, 100, 141, 13, F, 2);
      each(4, (i) => {
        box(166 + i * 44, 97, 6, 42, I);
        pin(169 + i * 44, 126);
      });
      post(179, 48, 6, 51, I);
      rod(177, 51, 233, 51, 8, I);
      turn(232, 47, B, [0, 6, 13, 6, 18, 4]);
      line(232, 65, 232, 103, F[2]);
      fringe(167, 108, 127, 31);
      fringe(62, 118, 68, 17);
      drift(T, 22);
    },
  ),

  strip(
    'par_regulators',
    'Star time — regulators alongside the master dial',
    224,
    'room',
    ({ each, box, O, clock, D, rod, B, ball, fern, fringe }) => {
      each(16, (i) => box(i * 32 - 11, 0, 32, 224, O, 1));
      clock(192, 108, 88);
      each(3, (i) => {
        let x = [51, 350, 453][i];
        box(x - 36, 41, 72, 180, O);
        box(x - 23, 88, 46, 118, D);
        rod(x, 77, x, 174, 4, B);
        ball(x, 177, 16, B);
        clock(x, 77, 32);
        fern(x - 26, 198, 42);
      });
      fringe(119, 0, 227, 28);
    },
  ),
];
