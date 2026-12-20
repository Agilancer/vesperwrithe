// Roster
// obp_cornice · Winter cornice · 16n x 21 · blunt rime behind stepped consoles
// obp_axis · Polar pier · 16n x 27 · seated on a cast saddle
// obp_gallery · Shutter gallery · 16n x 25 · iron knees screwed to the wall
// obp_folio · Chart shelf · 16n x 16 · rolled maps in open cubbies
// obp_box · Press cap · 16n x 24 · frost over hanging drawers
// obp_gallery_ice · Blue loggia · 16n x 20 · ice behind pierced stone
// obp_runner · Dome track · 16n x 18 · rollers captured in steel
// obp_landing · Newel shelf · 16n x 22 · staggered stair blocks
// obp_baulk · Split joist · 16n x 26 · oak on deep sockets
import { ledge } from './_plats_kit.mjs';

export const ITEMS = [
  ledge(
    'obp_cornice',
    'Winter cornice — blunt rime behind stepped consoles',
    21,
    'held',
    ({ bays, fringe, consoleBlock, S, beam }) => {
      bays((x) => fringe(x, 6, 15, 5));
      consoleBlock(S);
      beam(3, 6, S, 3);
    },
  ),

  ledge('obp_axis', 'Polar pier — seated on a cast saddle', 27, 'held', ({ beam, S, bays, box, B, ends, I, pin }) => {
    beam(2, 9, S);
    bays((x) => box(x + 1, 10, 14, 8, S));
    beam(17, 5, B);
    ends((x) => {
      box(x - 3, 4, 7, 22, I);
      pin(x, 21, B);
    });
  }),

  ledge('obp_gallery', 'Shutter gallery — iron knees screwed to the wall', 25, 'held', ({ knee, I, beam, O, bays, box, B }) => {
    knee(I, 23);
    beam(3, 5, O, 3);
    bays((x) => box(x + 4, 7, 8, 3, B));
  }),

  ledge('obp_folio', 'Chart shelf — rolled maps in open cubbies', 16, 'held', ({ beam, O, bays, box, D, each, ball, E }) => {
    beam(3, 11, O);
    bays((x) => {
      box(x + 1, 4, 14, 8, D);
      each(2, (i) => ball(x + 5 + i * 6, 8, 3, E.marble, 1));
    });
    beam(12, 3, O);
  }),

  ledge('obp_box', 'Press cap — frost over hanging drawers', 24, 'held', ({ bays, box, O, G, pin, B, beam, snow, W }) => {
    bays((x) => {
      box(x, 3, 16, 16, O);
      box(x + 2, 5, 12, 11, G);
      pin(x + 7, 10, B);
    });
    beam(18, 5, B);
    snow(0, 6, W);
  }),

  ledge('obp_gallery_ice', 'Blue loggia — ice behind pierced stone', 20, 'held', ({ beam, F, bays, rim, S, box }) => {
    beam(3, 7, F, 1);
    bays((x) => {
      rim(x + 8, 9, 7, S, 4, 0, 3.15);
      box(x, 6, 3, 12, S);
    });
    beam(16, 3, S);
  }),

  ledge('obp_runner', 'Dome track — rollers captured in steel', 18, 'held', ({ beam, I, bays, wheel, pin, B }) => {
    beam(3, 4, I);
    bays((x) => {
      wheel(x + 8, 10, 5, I, 4);
      pin(x + 8, 10, B);
    });
    beam(14, 3, I);
  }),

  ledge('obp_landing', 'Newel shelf — staggered stair blocks', 22, 'held', ({ beam, S, bays, box, ends, line, W, B }) => {
    beam(3, 6, S);
    bays((x) => box(x, 9, 16, 6, S, 3));
    ends((x, d) => box(x + 3 * d - 6, 14, 12, 7, S));
    line(0, 7, W, 7, B[3]);
  }),

  ledge('obp_baulk', 'Split joist — oak on deep sockets', 26, 'held', ({ beam, O, ends, box, I, pin, fringe, W }) => {
    beam(3, 12, O);
    ends((x, d) => {
      box(x + 3 * d - 6, 3, 12, 22, I);
      box(x + 3 * d - 4, 7, 8, 13, O);
      pin(x + 3 * d, 16);
    });
    fringe(1, 8, W - 2, 7);
  }),
];
