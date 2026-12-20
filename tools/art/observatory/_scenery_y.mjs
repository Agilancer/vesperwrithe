// Roster
// sc_shade · Shutter shade · 48x42 · folded slats hanging on cords
// sc_bell · Transit chime · 37x52 · cold bronze on a hanger
// sx_drift · Sill drift · 61x12 · a finger of blue snow
// sx_flakes · Ice scales · 38x13 · a fan of dull chips
// sx_lens · Dropped lens · 22x17 · glass dulled by ice
// sx_folio · Loose leaves · 37x11 · stuck to the floor
// sx_cake · Broken floe · 26x17 · a single blue wedge
// sx_hasp · Broken clasp · 29x11 · a strip of brass
// sx_thread · Dropped plumb · 39x13 · cord lies across the snow
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sc_shade', 'Shutter shade — folded slats hanging on cords', 48, 42, 'ceil', ({ each, chain, box, O, snow }) => {
    each(2, (i) => chain(8 + 32 * i, 0, 32));
    each(4, (i) => box(3, 13 + i * 6, 42, 7, O));
    snow(6, 18, 26);
  }),

  prop('sc_bell', 'Transit chime — cold bronze on a hanger', 37, 52, 'ceil', ({ box, O, chain, bell, fringe }) => {
    box(3, 0, 31, 6, O);
    chain(18, 5, 13);
    bell(18, 18, 14);
    fringe(8, 41, 18);
  }),

  prop('sx_drift', 'Sill drift — a finger of blue snow', 61, 12, 'front', ({ snow }) => {
    snow(2, 10, 56, 10);
  }),

  prop('sx_flakes', 'Ice scales — a fan of dull chips', 38, 13, 'front', ({ each, shard, dice }) => {
    each(5, (i) => shard(2 + i * 7, 11, 6, dice(4, 9)));
  }),

  prop('sx_lens', 'Dropped lens — glass dulled by ice', 22, 17, 'front', ({ disc, D, rim, I, tau, path, rect, F, snow }) => {
    disc(11, 8, 7, D[2]);
    rim(11, 8, 7, I, 2, 0, tau, 1);
    path(D[0], 12, 2, 8, 6, 13, 8, 9, 13);
    rect(2, 11, 18, 4, F[1]);
    snow(2, 13, 18, 6);
  }),

  prop('sx_folio', 'Loose leaves — stuck to the floor', 37, 11, 'front', ({ rod, E, box, S }) => {
    rod(5, 4, 30, 8, 4, E.marble, 1);
    box(2, 6, 33, 4, S);
  }),

  prop('sx_cake', 'Broken floe — a single blue wedge', 26, 17, 'front', ({ shard, line, F }) => {
    shard(2, 15, 22, 13);
    line(7, 13, 16, 7, F[2]);
  }),

  prop('sx_hasp', 'Broken clasp — a strip of brass', 29, 11, 'front', ({ box, B, pin }) => {
    box(3, 4, 23, 5, B, 1);
    pin(9, 6);
    pin(22, 6);
  }),

  prop('sx_thread', 'Dropped plumb — cord lies across the snow', 39, 13, 'front', ({ ball, I, path, O, snow }) => {
    ball(6, 7, 5, I);
    path(O[2], 10, 7, 19, 10, 26, 6, 35, 8);
    snow(20, 11, 16, 4);
  }),
];
