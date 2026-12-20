// Roster
// sf_vigil · Vigil light · 29x62 · wax in a black cup
// sf_urn · State urn · 37x48 · fluted stone on a square foot
// sf_chair · Thorn chair · 44x72 · angled spines flank the back
// sf_stool · Velvet stool · 37x24 · a padded rest on turned feet
// sf_vase · Violet bottle · 25x46 · black glass with a pinched neck
// sf_snout · Broken spout · 46x29 · a rain beast knocked from its corbel
// sf_shaft · Table column · 39x62 · a fragment with a polished foot
// sf_coffer · Black lacquer · 55x38 · horn lock and steel corners
// sf_blades · Guard rack · 54x76 · upright double edged blades
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop('sf_vigil', 'Vigil light — wax in a black cup', 29, 62, 'floor', ({ turn, J, cup, boss }) => {
    turn(14, 30, J, [0, 6, 7, 3, 18, 3, 25, 9, 29, 11]);
    cup(14, 26, 12);
    boss(14, 42, 5);
  }),

  prop('sf_urn', 'State urn — fluted stone on a square foot', 37, 48, 'floor', ({ turn, Q, speck, box, J, rim, I }) => {
    turn(18, 4, Q, [0, 9, 4, 10, 7, 6, 15, 14, 25, 13, 33, 6, 40, 11]);
    speck(11, 18, 15, 11);
    box(6, 41, 25, 5, J);
    rim(8, 17, 6, I);
    rim(28, 17, 6, I);
  }),

  prop(
    'sf_chair',
    'Thorn chair — angled spines flank the back',
    44,
    72,
    'floor',
    ({ lancet, I, L, each, post, J, thorn, box, Q, horns }) => {
      lancet(22, 5, 12, 43, I, L);
      each(2, (i) => {
        let x = 7 + 30 * i;
        post(x, 39, 3, 30, J);
        thorn(x, 41, x, 13);
      });
      box(5, 42, 34, 8, Q);
      horns(22, 28, 8);
    },
  ),

  prop('sf_stool', 'Velvet stool — a padded rest on turned feet', 37, 24, 'floor', ({ each, post, J, box, L, line, V }) => {
    each(2, (i) => post(8 + i * 21, 8, 4, 13, J));
    box(3, 4, 31, 11, L, 3);
    line(7, 5, 29, 5, V[3]);
  }),

  prop('sf_vase', 'Violet bottle — black glass with a pinched neck', 25, 46, 'floor', ({ turn, L, line, I, box }) => {
    turn(12, 3, L, [0, 5, 4, 4, 16, 3, 25, 10, 32, 9, 41, 6]);
    line(15, 19, 19, 26, I[4]);
    box(5, 40, 15, 4, I);
  }),

  prop('sf_snout', 'Broken spout — a rain beast knocked from its corbel', 46, 29, 'floor', ({ box, J, grotesque, rod }) => {
    box(8, 15, 29, 11, J);
    grotesque(21, 13, 13);
    rod(23, 23, 40, 15, 6, J);
  }),

  prop('sf_shaft', 'Table column — a fragment with a polished foot', 39, 62, 'floor', ({ post, Q, slab, box, J, speck }) => {
    post(19, 6, 9, 48, Q);
    slab(4, 50, 31, 10);
    box(5, 4, 29, 8, J);
    speck(13, 17, 12, 29);
  }),

  prop('sf_coffer', 'Black lacquer — horn lock and steel corners', 55, 38, 'floor', ({ box, D, J, each, I, boss, rect }) => {
    box(4, 8, 47, 27, D, 2);
    box(3, 5, 49, 11, J);
    each(2, (i) => box(9 + i * 32, 6, 5, 28, I));
    boss(27, 18, 8);
    rect(26, 18, 3, 5, D[0]);
  }),

  prop('sf_blades', 'Guard rack — upright double edged blades', 54, 76, 'floor', ({ each, box, J, shard, I, K }) => {
    each(3, (i) => {
      let x = 12 + i * 15;
      box(x - 2, 41, 5, 27, J);
      shard(x, 4 + (i % 2) * 8, 5, 44 - (i % 2) * 8, I);
      box(x - 7, 47, 15, 4, K);
    });
    box(5, 61, 44, 11, J);
    box(6, 35, 41, 4, I);
  }),
];
