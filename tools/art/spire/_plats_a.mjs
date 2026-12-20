// Roster
// spp_cornice · Gargoyle cornice · 16n x 28 · stone masks under a polished ledge
// spp_balcony · Iron balcony · 16n x 32 · hooked knees below openwork
// spp_step · Dais step · 16n x 20 · deep bevel and inset blocks
// spp_sill · Window sill · 16n x 23 · paired mullion feet
// spp_membrane · Frieze shelf · 16n x 24 · bat fingers in relief
// spp_jet · Glass gallery · 16n x 22 · cames enclose a dark deck
// spp_capital · Pier head · 16n x 32 · clustered stone under the cap
// spp_bridge · Thorn span · 16n x 26 · spined struts tied below
// spp_audience · Throne gallery · 16n x 25 · restrained iron scrolls
// spp_offset · Buttress offset · 16n x 34 · stepped heels under either end
import { ledge } from './_plats_kit.mjs';

export const ITEMS = [
  ledge(
    'spp_cornice',
    'Gargoyle cornice — stone masks under a polished ledge',
    28,
    'held',
    ({ slab, W, ends, box, J, grotesque }) => {
      slab(0, 3, W, 10);
      ends((x, d) => {
        box(x - 2, 10, 7, 11, J);
        grotesque(W === 16 ? 8 : x + d * 3, 17, 5);
      });
    },
  ),

  ledge(
    'spp_balcony',
    'Iron balcony — hooked knees below openwork',
    32,
    'held',
    ({ knee, I, beam, bays, rim, J, ends, thorn }) => {
      knee(I, 29, 4);
      beam(3, 8, I);
      bays((x) => rim(x + 8, 11, 6, J, 2));
      ends((x, d) => thorn(x, 25, x + 8 * d, 10, I));
    },
  ),

  ledge('spp_step', 'Dais step — deep bevel and inset blocks', 20, 'held', ({ beam, J, slab, W, bays, box, Q }) => {
    beam(3, 12, J);
    slab(0, 3, W, 6);
    bays((x) => box(x + 1, 10, 14, 9, Q));
  }),

  ledge('spp_sill', 'Window sill — paired mullion feet', 23, 'held', ({ consoleBlock, J, beam, bays, box, L, pin }) => {
    consoleBlock(J, 8);
    beam(3, 7, J);
    bays((x) => {
      box(x + 1, 6, 14, 7, L);
      pin(x + 7, 8);
    });
  }),

  ledge('spp_membrane', 'Frieze shelf — bat fingers in relief', 24, 'held', ({ beam, J, bays, bat, box, I }) => {
    beam(3, 10, J);
    bays((x) => {
      bat(x + 2, 17, 1, 13);
      box(x + 1, 8, 4, 11, I);
    });
  }),

  ledge('spp_jet', 'Glass gallery — cames enclose a dark deck', 22, 'held', ({ beam, L, bays, rod, I, J }) => {
    beam(3, 13, L);
    bays((x) => rod(x, 14, x + 13, 4, 3, I));
    beam(14, 6, J);
  }),

  ledge(
    'spp_capital',
    'Pier head — clustered stone under the cap',
    32,
    'held',
    ({ beam, J, consoleBlock, Q, ends, box, pin }) => {
      beam(3, 9, J);
      consoleBlock(Q, 10);
      ends((x, d) => {
        box(x - 2, 8, 6, 14, J);
        pin(x, 18);
      });
    },
  ),

  ledge('spp_bridge', 'Thorn span — spined struts tied below', 26, 'held', ({ knee, I, beam, J, bays, thorn }) => {
    knee(I, 22);
    beam(3, 7, J);
    beam(19, 5, I);
    bays((x) => thorn(x + 3, 19, x + 13, 7));
  }),

  ledge('spp_audience', 'Throne gallery — restrained iron scrolls', 25, 'held', ({ beam, Q, bays, box, J, rim, I }) => {
    beam(3, 14, Q);
    bays((x) => {
      box(x + 1, 6, 14, 13, J);
      rim(x + 8, 12, 5, I, 2);
    });
    beam(18, 6, J);
  }),

  ledge(
    'spp_offset',
    'Buttress offset — stepped heels under either end',
    34,
    'held',
    ({ beam, J, ends, W, turn, box, I, pin }) => {
      beam(3, 11, J);
      ends((x, d) => {
        let u = W === 16 ? 8 : x + 3 * d;
        turn(u, 11, J, [0, 7, 5, 7, 9, 5, 12, 6, 17, 4]);
        box(u - 4, 26, 9, 4, I);
        pin(u, 13);
      });
    },
  ),
];
