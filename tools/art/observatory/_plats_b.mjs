// Roster
// obp_snow · Snow coping · 16n x 20 · hard crust over masonry
// obp_rule · Transit bench · 16n x 21 · graduated edge on brass struts
// obp_shelf · Frozen seep · 16n x 15 · ice shelf rooted in the wall
// obp_seat · Window seat · 16n x 28 · deep oak corbels under slate
// obp_sling · Observing seat · 16n x 26 · suspended seat with a foot rail
// obp_ring · Horizon band · 16n x 20 · globe cradle on iron stays
// obp_catwalk · Eyepiece catwalk · 16n x 13 · slats held in a channel
// obp_lift · Lens elevator · 16n x 23 · glazed crates in a sling
// obp_gantry · Lantern girder · 16n x 25 · cold glass shades in cages
import { ledge } from './_plats_kit.mjs';

export const ITEMS = [
  ledge('obp_snow', 'Snow coping — hard crust over masonry', 20, 'held', ({ bays, box, S, snow, W }) => {
    bays((x) => {
      box(x, 3, 16, 13, S);
      box(x + 2, 15, 12, 4, S);
    });
    snow(0, 8, W, 7);
  }),

  ledge('obp_rule', 'Transit bench — graduated edge on brass struts', 21, 'held', ({ knee, B, beam, each, W, line }) => {
    knee(B, 19, 3);
    beam(3, 7, B);
    each(W / 4, (i) => line(i * 4, 4, i * 4, i % 2 ? 5 : 7, B[0]));
  }),

  ledge('obp_shelf', 'Frozen seep — ice shelf rooted in the wall', 15, 'held', ({ beam, F, bays, shard, line }) => {
    beam(3, 9, F, 1);
    bays((x) => {
      shard(x, 13, 15, 10);
      line(x + 2, 7, x + 10, 5, F[3]);
    });
  }),

  ledge('obp_seat', 'Window seat — deep oak corbels under slate', 28, 'held', ({ consoleBlock, O, beam, S, bays, box, B }) => {
    consoleBlock(O, 9);
    beam(3, 8, S);
    bays((x) => box(x + 3, 5, 10, 4, B));
  }),

  ledge('obp_sling', 'Observing seat — suspended seat with a foot rail', 26, 'chain', ({ beam, O, ends, box, B, bays, pin }) => {
    beam(3, 8, O, 3);
    ends((x) => box(x - 2, 6, 5, 18, B));
    beam(20, 5, O);
    bays((x) => pin(x + 7, 7));
  }),

  ledge('obp_ring', 'Horizon band — globe cradle on iron stays', 20, 'chain', ({ beam, B, bays, rod, I }) => {
    beam(3, 6, B);
    beam(15, 4, B);
    bays((x) => {
      rod(x + 1, 8, x + 14, 17, 3, B);
      rod(x + 1, 17, x + 14, 8, 2, I);
    });
  }),

  ledge('obp_catwalk', 'Eyepiece catwalk — slats held in a channel', 13, 'chain', ({ beam, I, bays, each, box, O }) => {
    beam(3, 8, I);
    bays((x) => each(3, (i) => box(x + 2 + i * 5, 4, 4, 6, O, 3)));
    beam(10, 2, I);
  }),

  ledge('obp_lift', 'Lens elevator — glazed crates in a sling', 23, 'chain', ({ bays, box, O, ball, G, rim, I, beam }) => {
    bays((x) => {
      box(x, 3, 16, 18, O);
      ball(x + 8, 12, 6, G, 1);
      rim(x + 8, 12, 7, I);
    });
    beam(19, 3, I);
  }),

  ledge('obp_gantry', 'Lantern girder — cold glass shades in cages', 25, 'chain', ({ beam, I, bays, turn, B, box, G, line }) => {
    beam(3, 5, I);
    bays((x) => {
      turn(x + 8, 7, B, [0, 3, 3, 6, 12, 6, 15, 3]);
      box(x + 4, 10, 9, 9, G);
      line(x + 8, 10, x + 8, 19, B[1]);
    });
    beam(21, 3, I);
  }),
];
