// Roster
// ckb_lantern · Tower lantern · 215x314 · oak sound boards below a finial
// ckb_engine · Winding house · 234x195 · great drum and ratchet wheel
// ckb_governor · Governor · 154x221 · hinged arms on a stepped bearing
// ckb_hands · Hand reduction · 235x212 · transfer pinion across blued bridges
// ckb_epact · Epact clock · 157x241 · moon age and solar subdial
// ckb_fracture · Wedged wheel · 211x201 · a broken rim jammed between uprights
// ckb_bench · Journey bench · 251x168 · spares on a pegged walnut back
import { landmark } from './_bgobj_kit.mjs';

export const ITEMS = [
  landmark(
    'ckb_lantern',
    'Tower lantern — oak sound boards below a finial',
    215,
    314,
    ({ poly, I, each, rod, ball, B, masonry, S, louvre, box, O, dial }) => {
      poly(I[2], 9, 90, 108, 9, 206, 90);
      each(6, (i) => rod(108, 9, 9 + 39 * i, 90, 4, I));
      ball(108, 9, 6, B);
      masonry(14, 90, 187, 223, S);
      each(3, (i) => louvre(24 + i * 58, 101, 52, 133));
      box(7, 85, 201, 14, O);
      box(8, 232, 200, 16, S);
      dial(108, 278, 30, false);
    },
  ),

  landmark(
    'ckb_engine',
    'Winding house — great drum and ratchet wheel',
    234,
    195,
    ({ cage, O, box, I, drum, gear, B, rod, ball, U, chain }) => {
      cage(9, 9, 216, 179, O);
      box(15, 93, 205, 14, I);
      drum(89, 58, 110, 84);
      gear(83, 99, 67, I);
      gear(83, 99, 27, B);
      rod(83, 99, 46, 61, 7, B);
      ball(46, 61, 8, O);
      rod(101, 33, 156, 18, 6, U);
      chain(167, 61, 117);
    },
  ),

  landmark(
    'ckb_governor',
    'Governor — hinged arms on a stepped bearing',
    154,
    221,
    ({ governor, post, I, gear, B, box, S, rod, each, pin, line, oil }) => {
      governor(77, 8, 134);
      post(77, 144, 17, 69, I);
      gear(77, 172, 24, B);
      box(13, 207, 128, 12, S);
      rod(24, 207, 68, 157, 10, I);
      rod(128, 207, 86, 157, 10, I);
      each(2, (i) => {
        let x = 33 + i * 86;
        box(x - 10, 202, 21, 7, I);
        pin(x, 204);
        each(4, (j) => line(x - 8 + j * 4, 210, x - 5 + j * 4, 211 + (j % 2), S[1]));
      });
      oil(79, 193, 13);
    },
  ),

  landmark(
    'ckb_hands',
    'Hand reduction — transfer pinion across blued bridges',
    235,
    212,
    ({ plate, gear, B, U, box, I, pin }) => {
      plate(9, 9, 215, 195);
      gear(72, 92, 57, B);
      gear(164, 92, 35, U, 0.5);
      gear(164, 155, 28);
      box(30, 85, 176, 14, I);
      gear(72, 92, 18, U);
      gear(164, 92, 13, B);
      pin(164, 156);
    },
  ),

  landmark(
    'ckb_epact',
    'Epact clock — moon age and solar subdial',
    157,
    241,
    ({ post, O, box, B, dial, planet, G, disc, D, gear, lock }) => {
      post(78, 142, 20, 92, O);
      box(25, 226, 106, 13, B);
      dial(78, 80, 72, false);
      planet(78, 48, 15, G);
      disc(71, 47, 11, D[1]);
      gear(78, 109, 18, B);
      lock(78, 174);
    },
  ),

  landmark(
    'ckb_fracture',
    'Wedged wheel — a broken rim jammed between uprights',
    211,
    201,
    ({ each, post, I, gear, B, poly, box, rod, O, U }) => {
      each(2, (i) => post(12 + i * 185, 9, 10, 189, I));
      gear(104, 104, 84, B);
      poly(0, 124, 146, 151, 110, 204, 129, 161, 202, 92, 195);
      box(16, 148, 42, 17, I);
      rod(138, 154, 198, 181, 12, O);
      gear(105, 104, 27, U);
    },
  ),

  landmark(
    'ckb_bench',
    'Journey bench — spares on a pegged walnut back',
    251,
    168,
    ({ walnut, each, gear, U, B, pin, stand, barrel, box, I, O }) => {
      walnut(6, 5, 239, 128);
      each(4, (i) => {
        let x = 43 + i * 55;
        gear(x, 48, [26, 19, 24, 20][i], i % 2 ? U : B);
        pin(x, 47);
      });
      stand(125, 130, 239, 36);
      barrel(19, 79, 91, 48);
      each(6, (i) => box(150 + i * 13, 91, 6, 38, I));
      box(140, 106, 90, 9, O);
    },
  ),
];
