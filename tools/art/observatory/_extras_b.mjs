// Roster
// ex_hem · Rime fringe · 59x21 · a short seam behind the ledge
// ex_rib · Shutter joint · 46x52 · a curved rib ending in a shoe
// ex_cove · Frozen cornice · 76x23 · snow over stone reeds
// ex_stop · Meridian stop · 31x13 · the rail ends at a flush shoe
// ex_sheath · Winter shaft · 34x128 · glazed fluted pier
// ex_pier · Sight pillar · 47x102 · a telescope bearing on stone
// ex_iron · Equatorial support · 24x122 · iron with divided brass collars
// ex_splinter · Blue pier · 44x119 · joined blades of ice
// ex_capital · Time capital · 44x129 · bell in a frost niche
// ex_shade · Reading light · 39x49 · shielded brass night lamp
// ex_embers · Last embers · 48x49 · charcoal in an iron wall cradle
import { extra } from './_extras_kit.mjs';

export const ITEMS = [
  extra('ex_hem', 'Rime fringe — a short seam behind the ledge', 59, 21, 'wall', ({ fringe, snow }) => {
    fringe(2, 4, 55, 15);
    snow(2, 6, 55);
  }),

  extra('ex_rib', 'Shutter joint — a curved rib ending in a shoe', 46, 52, 'ceil', ({ rod, I, box, B, pin, fringe }) => {
    rod(8, 0, 33, 37, 11, I);
    box(22, 32, 22, 16, B);
    pin(33, 38);
    fringe(8, 12, 9);
  }),

  extra('ex_cove', 'Frozen cornice — snow over stone reeds', 76, 23, 'wall', ({ each, box, S, snow, fringe }) => {
    each(3, (i) => box(2 + i * 2, 5 + i * 5, 72 - 4 * i, 6, S));
    snow(3, 8, 69);
    fringe(43, 12, 18);
  }),

  extra('ex_stop', 'Meridian stop — the rail ends at a flush shoe', 31, 13, 'floor', ({ box, B, I, pin }) => {
    box(1, 5, 28, 6, B);
    box(19, 2, 10, 10, I);
    pin(23, 6);
  }),

  extra('ex_sheath', 'Winter shaft — glazed fluted pier', 34, 128, 'floor', ({ post, S, each, rod, F, fringe, fern }) => {
    post(17, 4, 12, 121, S);
    each(3, (i) => rod(9 + i * 7, 13, 9 + i * 7, 112, 4, F, 1));
    fringe(3, 10, 28, 21);
    fern(10, 116, 28);
  }),

  extra('ex_pier', 'Sight pillar — a telescope bearing on stone', 47, 102, 'floor', ({ masonry, S, box, I, rim, B, pin }) => {
    masonry(9, 15, 29, 80, S);
    box(4, 91, 39, 9, S);
    box(4, 11, 39, 9, I);
    rim(23, 11, 9, B);
    pin(23, 11);
  }),

  extra(
    'ex_iron',
    'Equatorial support — iron with divided brass collars',
    24,
    122,
    'floor',
    ({ post, I, each, box, B, fern }) => {
      post(12, 4, 8, 115, I);
      each(3, (i) => box(2, 10 + i * 48, 20, 8, B));
      fern(7, 111, 24);
    },
  ),

  extra('ex_splinter', 'Blue pier — joined blades of ice', 44, 119, 'floor', ({ shard, fern }) => {
    shard(8, 116, 24, 111);
    shard(2, 116, 15, 64);
    shard(24, 116, 17, 81);
    fern(12, 101, 38);
  }),

  extra('ex_capital', 'Time capital — bell in a frost niche', 44, 129, 'floor', ({ post, S, box, each, I, B, bell, fringe }) => {
    post(22, 45, 13, 80, S);
    box(3, 37, 38, 12, S);
    each(2, (i) => box(5 + 30 * i, 7, 5, 32, I));
    box(2, 4, 40, 7, B);
    bell(22, 10, 12);
    fringe(8, 32, 27);
  }),

  extra('ex_shade', 'Reading light — shielded brass night lamp', 39, 49, 'wall', ({ bracket, B, lantern, box, I }) => {
    bracket(7, 21, 23, B);
    lantern(28, 5, true, B);
    box(17, 10, 20, 5, I);
  }),

  extra(
    'ex_embers',
    'Last embers — charcoal in an iron wall cradle',
    48,
    49,
    'wall',
    ({ bracket, turn, I, each, ball, S, fire, box }) => {
      bracket(6, 19, 26);
      turn(29, 16, I, [0, 16, 3, 16, 13, 9]);
      each(6, (i) => ball(16 + i * 5, 16, 3, S, 1));
      fire(28, 13);
      box(13, 17, 33, 4, I);
    },
  ),
];
