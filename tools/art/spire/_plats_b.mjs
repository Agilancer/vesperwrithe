// Roster
// spp_velvet · Velvet drop · 16n x 26 · folds held by jet pins
// spp_rib · Rib stub · 16n x 30 · chipped springers
// spp_landing · Stair landing · 16n x 25 · projecting porphyry
// spp_string · String course · 16n x 17 · silvered iron lip
// spp_ring · Chandelier rim · 16n x 25 · black drops and scallops
// spp_lantern · Cage lantern · 16n x 37 · dim crimson beneath the tread
// spp_link · Bridge links · 16n x 22 · cross braced plates
// spp_stock · Bell stock · 16n x 32 · ironbound beam with a suspension eye
// spp_rod · Standard bar · 16n x 18 · cloth loops over a shaft
// spp_loft · Hanging loft · 16n x 31 · an arcade under the gallery
import { ledge } from './_plats_kit.mjs';

export const ITEMS = [
  ledge('spp_velvet', 'Velvet drop — folds held by jet pins', 26, 'held', ({ beam, I, folds, W, ends, ball, J }) => {
    beam(3, 10, I);
    folds(0, 7, W, 14);
    ends((x) => ball(x, 20, 4, J));
  }),

  ledge('spp_rib', 'Rib stub — chipped springers', 30, 'held', ({ beam, J, ends, rod, box, W }) => {
    beam(3, 8, J);
    ends((x, d) => {
      rod(x, 8, x + 7 * d, 22, 7, J);
      box(W === 16 ? 5 : x + 6 * d - 3, 19, 7, 8, J);
    });
  }),

  ledge('spp_landing', 'Stair landing — projecting porphyry', 25, 'held', ({ knee, J, slab, W, beam, Q }) => {
    knee(J, 23, 6);
    slab(0, 3, W, 13);
    beam(11, 5, Q, 3);
  }),

  ledge('spp_string', 'String course — silvered iron lip', 17, 'held', ({ beam, J, I, bays, pin }) => {
    beam(3, 9, J);
    beam(9, 6, I);
    bays((x) => pin(x + 6, 9, J));
  }),

  ledge('spp_ring', 'Chandelier rim — black drops and scallops', 25, 'chain', ({ beam, J, bays, rim, I, ball, L }) => {
    beam(3, 9, J);
    bays((x) => {
      rim(x + 8, 12, 7, I, 3);
      ball(x + 8, 19, 3, L);
    });
  }),

  ledge('spp_lantern', 'Cage lantern — dim crimson beneath the tread', 37, 'chain', ({ beam, I, K, bays, box, J }) => {
    beam(3, 8, I);
    beam(10, 19, K, 1);
    bays((x) => {
      box(x + 1, 9, 4, 22, I);
      box(x + 10, 9, 3, 21, I);
    });
    beam(28, 7, J);
  }),

  ledge('spp_link', 'Bridge links — cross braced plates', 22, 'chain', ({ beam, I, bays, rod, J }) => {
    beam(3, 7, I);
    bays((x) => {
      rod(x, 9, x + 14, 18, 4, I);
      rod(x, 18, x + 14, 9, 4, I);
    });
    beam(17, 4, J);
  }),

  ledge(
    'spp_stock',
    'Bell stock — ironbound beam with a suspension eye',
    32,
    'chain',
    ({ beam, J, ends, box, I, pin, W, rim }) => {
      beam(3, 16, J);
      ends((x) => {
        box(x - 3, 4, 7, 14, I);
        pin(x, 11);
      });
      beam(15, 4, I);
      if (W === 32 || W % 32 === 16) {
        let x = W / 2;
        box(x - 4, 9, 9, 14, J);
        rim(x, 24, 6, I, 3);
        pin(x, 14);
      }
    },
  ),

  ledge('spp_rod', 'Standard bar — cloth loops over a shaft', 18, 'chain', ({ beam, I, bays, box, L, pin, J }) => {
    beam(3, 7, I);
    bays((x) => {
      box(x + 5, 4, 8, 12, L);
      pin(x + 9, 9, J);
    });
  }),

  ledge('spp_loft', 'Hanging loft — an arcade under the gallery', 31, 'chain', ({ beam, Q, bays, lancet, I }) => {
    beam(3, 9, Q);
    bays((x) => lancet(x + 8, 9, 5, 18, I, null));
    beam(25, 5, I);
  }),
];
