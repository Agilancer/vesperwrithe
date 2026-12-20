// Roster
// rpp_coping · Merlon cap · 16n x 17 · drafted drip and block returns
// rpp_hoard · Timber gallery · 16n x 32 · putlog sockets carry the knees
// rpp_gutter · Roof gutter · 16n x 17 · rolled lip on iron hooks
// rpp_stair · Stair landing · 16n x 23 · timber ledger on stone seats
// rpp_bartizan · Corner turret · 16n x 32 · lobed corbels and lead flashing
// rpp_stub · Broken stub · 16n x 24 · slipped rubble behind a sound cap
// rpp_poles · Scaffold · 16n x 24 · round putlogs lashed to a rail
// rpp_string · String course · 16n x 15 · alternating stone dentils
// rpp_nest · Nest crown · 16n x 20 · brushwood bound against the turret
import { ledge } from './_plats_kit.mjs';

export const ITEMS = [
  ledge('rpp_coping', 'Merlon cap — drafted drip and block returns', 17, 'held', ({ beam, S, bays, box, ends }) => {
    beam(3, 6, S, 3);
    bays((x) => box(x, 8, 16, 5, S));
    ends((x) => box(x - 3, 7, 7, 9, S));
  }),

  ledge('rpp_hoard', 'Timber gallery — putlog sockets carry the knees', 32, 'held', ({ knee, O, beam, ends, box, I, pin }) => {
    knee(O, 29, 6);
    beam(3, 10, O);
    ends((x) => {
      box(x - 3, 19, 8, 10, I);
      pin(x, 24);
    });
  }),

  ledge('rpp_gutter', 'Roof gutter — rolled lip on iron hooks', 17, 'held', ({ beam, L, bays, box, I, pin }) => {
    beam(3, 7, L);
    beam(9, 6, L, 3);
    bays((x) => {
      box(x, 3, 4, 13, I);
      pin(x + 1, 10);
    });
  }),

  ledge('rpp_stair', 'Stair landing — timber ledger on stone seats', 23, 'held', ({ beam, O, consoleBlock, S, I }) => {
    beam(3, 9, O);
    consoleBlock(S, 9);
    beam(10, 4, I);
  }),

  ledge('rpp_bartizan', 'Corner turret — lobed corbels and lead flashing', 32, 'held', ({ beam, L, bays, turn, S, box }) => {
    beam(3, 8, L);
    bays((x) => {
      turn(x + 8, 9, S, [0, 7, 5, 7, 10, 5, 17, 4, 20, 4]);
      box(x + 3, 26, 10, 5, S);
    });
  }),

  ledge('rpp_stub', 'Broken stub — slipped rubble behind a sound cap', 24, 'held', ({ beam, S, bays, box, ends, I }) => {
    beam(3, 7, S);
    bays((x) => {
      box(x, 9, 10, 7, S);
      box(x + 10, 9, 6, 7, S, 1);
      box(x + 2, 16, 13, 5, S);
    });
    ends((x) => box(x - 3, 6, 8, 17, I));
  }),

  ledge('rpp_poles', 'Scaffold — round putlogs lashed to a rail', 24, 'held', ({ beam, O, K, ends, ball, lash }) => {
    beam(3, 7, O);
    beam(10, 6, K);
    ends((x, d) => {
      ball(x + 3 * d, 15, 6, O);
      lash(x + d * 3, 11);
    });
  }),

  ledge('rpp_string', 'String course — alternating stone dentils', 15, 'held', ({ beam, S, bays, each, box }) => {
    beam(3, 6, S);
    bays((x) => each(2, (i) => box(x + i * 8 + 2, 8, 5, 6, S, 3)));
    beam(11, 4, S, 3);
  }),

  ledge('rpp_nest', 'Nest crown — brushwood bound against the turret', 20, 'held', ({ beam, K, bays, rod, O, lash }) => {
    beam(3, 13, K);
    bays((x) => {
      rod(x, 13, x + 15, 6, 3, O);
      rod(x, 7, x + 15, 15, 3, K, 3);
      lash(x + 7, 10);
    });
    beam(16, 3, O);
  }),
];
