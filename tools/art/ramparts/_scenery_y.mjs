// Roster
// sc_tongs · Stone grab · 35x53 · pincers open under the block
// sc_mesh · Snagged mail · 47x32 · loops left on a splinter
// sx_grass · Wind grass · 36x18 · isolated tuft
// sx_debris · Spalls · 39x12 · broken masonry chips
// sx_bolt · Spent bolt · 32x9 · fletching in the dirt
// sx_twig · Nest twig · 38x13 · split at a fork
// sx_char · Burnt shingle fragment · 24x15 · twisted lead
// sx_wool · Tuft of wool · 31x13 · torn from the lining
// sx_ring · Chain ends · 23x12 · torn from a staple
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sc_tongs', 'Stone grab — pincers open under the block', 35, 53, 'ceil', ({ chain, rod, I, pin, B }) => {
    chain(17, 0, 21);
    rod(17, 19, 4, 44, 4, I);
    rod(17, 19, 30, 44, 4, I);
    rod(4, 44, 11, 48, 4, I);
    rod(30, 44, 23, 48, 4, I);
    pin(17, 21, B);
  }),

  prop('sc_mesh', 'Snagged mail — loops left on a splinter', 47, 32, 'ceil', ({ box, K, mail }) => {
    box(1, 0, 45, 8, K);
    mail(10, 9, 7, 4);
    mail(16, 21, 4, 3);
  }),

  prop('sx_grass', 'Wind grass — isolated tuft', 36, 18, 'front', ({ turf }) => {
    turf(6, 16, 26, 9);
  }),

  prop('sx_debris', 'Spalls — broken masonry chips', 39, 12, 'front', ({ each, box, dice, S }) => {
    each(6, (i) => box(2 + i * 6, dice(3, 7), 6, 4, S, 2));
  }),

  prop('sx_bolt', 'Spent bolt — fletching in the dirt', 32, 9, 'front', ({ rod, O, box, I, S }) => {
    rod(3, 6, 29, 4, 3, O);
    box(23, 2, 7, 5, I);
    box(3, 3, 6, 5, S);
  }),

  prop('sx_twig', 'Nest twig — split at a fork', 38, 13, 'front', ({ rod, K, O }) => {
    rod(3, 10, 34, 5, 3, K);
    rod(13, 9, 21, 3, 2, O);
  }),

  prop('sx_char', 'Burnt shingle fragment — twisted lead', 24, 15, 'front', ({ poly, I, line, K }) => {
    poly(I[1], 2, 11, 15, 2, 21, 7, 19, 13);
    line(4, 12, 19, 5, K[2]);
  }),

  prop('sx_wool', 'Tuft of wool — torn from the lining', 31, 13, 'front', ({ each, ball, dice, S }) => {
    each(7, (i) => ball(6 + i * 3, dice(5, 8), 3, S, 2));
  }),

  prop('sx_ring', 'Chain ends — torn from a staple', 23, 12, 'front', ({ each, rim, I }) => {
    each(3, (i) => rim(6 + i * 5, 6, 4, I, 2));
  }),
];
