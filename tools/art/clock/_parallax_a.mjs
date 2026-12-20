// Roster
// par_going · Time train · 512x216 · through two cage frames
// par_strike · Striking train · 512x224 · the drum releases a hammer
// par_escape · Escape room · 512x238 · anchor and crutch above the shaft
// par_weights · Weight wells · 512x224 · alternating falls
// par_line · Drive gallery · 512x176 · belts climbing to the dial
// par_dial · The hour behind · 512x256 · reversed dial above iron bars
// par_bells · Open sound chamber · 512x228 · three hour bells on oak
// par_strikers · Painted gallery · 512x168 · two carved strikers approach a bell
// par_carillon · Playing loft · 512x215 · wires from a pin barrel to treble bells
import { strip } from './_parallax_kit.mjs';

export const ITEMS = [
  strip('par_going', 'Time train — through two cage frames', 216, 'room', ({ masonry, W, T, S, train, box, post, I, shaft }) => {
    masonry(0, 0, W, T, S, 1);
    train(31, 41, 32);
    train(317, 9, 43);
    box(0, 167, 196, 49, S);
    post(257, 0, 12, 213, I);
    shaft(0, 37, 308);
  }),

  strip(
    'par_strike',
    'Striking train — the drum releases a hammer',
    224,
    'room',
    ({ each, plate, T, barrel, train, hour, rod, I, B, pin, box, W, O }) => {
      each(8, (i) => plate(i * 64 - 8, 0, 64, T));
      barrel(37, 113, 146, 96);
      train(197, 55, 30);
      hour(411, 73, 35);
      rod(155, 129, 179, 36, 6, I);
      rod(179, 36, 481, 36, 4, B);
      rod(481, 36, 481, 87, 5, I);
      pin(179, 36);
      pin(481, 87);
      box(0, 211, W, 13, O);
    },
  ),

  strip(
    'par_escape',
    'Escape room — anchor and crutch above the shaft',
    238,
    'room',
    ({ louvre, cage, box, I, rod, B, ball, escape, W }) => {
      louvre(21, 22, 130, 172);
      louvre(373, 13, 122, 197);
      cage(169, 7, 181, 227);
      box(175, 37, 169, 12, I);
      rod(258, 35, 258, 191, 7, B);
      ball(258, 188, 25, B);
      escape(258, 95, 38);
      box(0, 223, W, 15, I);
    },
  ),

  strip('par_weights', 'Weight wells — alternating falls', 224, 'room', ({ masonry, W, T, E, each, fall }) => {
    masonry(0, 0, W, T, E.hall, 1, 44);
    each(4, (i) => fall(22 + i * 123, 0, 89, 224, [55, 145, 110, 35][i]));
  }),

  strip('par_line', 'Drive gallery — belts climbing to the dial', 176, 'room', ({ each, box, O, W, shaft, round, rod, E }) => {
    each(14, (i) => box(i * 37 - 5, 0, 37, 176, O, 1));
    box(0, 34, W, 12, O);
    shaft(3, 70, 490);
    each(2, (i) => {
      let x = round(21 + 490 * [0.13, 0.8][i]);
      rod(x, 68, x - 16, 176, 6, E.bark);
      rod(x + 9, 68, x - 7, 176, 5, O);
    });
  }),

  strip(
    'par_dial',
    'The hour behind — reversed dial above iron bars',
    256,
    'room',
    ({ each, plate, T, dial, post, I, chain }) => {
      each(4, (i) => plate(i * 128 - 11, 0, 128, T));
      dial(283, 128, 123);
      each(2, (i) => post(130 + i * 307, 0, 13, 253, I));
      chain(67, 0, 255);
    },
  ),

  strip('par_bells', 'Open sound chamber — three hour bells on oak', 228, 'room', ({ louvre, each, hour, box, W, O }) => {
    louvre(9, 8, 494, 187);
    each(3, (i) => hour([80, 226, 403][i], [112, 101, 84][i], [25, 32, 41][i]));
    box(0, 202, W, 26, O);
  }),

  strip(
    'par_strikers',
    'Painted gallery — two carved strikers approach a bell',
    168,
    'room',
    ({ masonry, W, T, S, each, louvre, hour, jack, box, O }) => {
      masonry(0, 0, W, T, S, 1);
      each(2, (i) => louvre(29 + i * 357, 22, 86, 108));
      hour(255, 46, 27);
      jack(173, 77, 1, 28, 49);
      jack(337, 77, -1, 19, 44);
      box(0, 144, W, 24, O);
    },
  ),

  strip(
    'par_carillon',
    'Playing loft — wires from a pin barrel to treble bells',
    215,
    'room',
    ({ box, W, O, each, bell, line, I, barrel }) => {
      box(0, 18, W, 12, O);
      each(11, (i) => {
        let x = i * 43 + 34;
        bell(x, 29, 12 + (i % 5));
        line(135 + i * 21, 144, x, 29, I[3]);
      });
      barrel(112, 125, 270, 90);
    },
  ),
];
