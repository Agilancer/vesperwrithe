// Roster
// sp_dado · Dado · 128x128 · thorn carving in short panels
// sp_rent · Split ashlar · 128x128 · exposed black glass in a widening crack
// sp_brand · Branded blocks · 128x128 · paired horns cut into rustication
// sp_sectile · Opus sectile · 64x64 · lozenges sunk into porphyry
// sp_seal · Seal of the throne · 256x256 · single roundel ringed by spines
// sp_dais · Audience steps · 128x128 · three polished risers
// sp_runnel · Runnel · 128x128 · a cut drain below black flags
// sp_splinter · Broken glass · 128x128 · the void through a cracked bridge
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface('sp_dado', 'Dado — thorn carving in short panels', 128, 'wall', ({ rock, box, W, J, each, thorn, Q, rim, slab }) => {
    rock();
    box(0, 49, W, 78, J);
    each(4, (i) => {
      box(32 * i + 2, 57, 29, 64, J, 1);
      thorn(i * 32 + 10, 115, i * 32 + 23, 63, Q, 5);
      rim(i * 32 + 16, 84, 11, Q);
    });
    slab(0, 42, W, 12);
  }),

  surface('sp_rent', 'Split ashlar — exposed black glass in a widening crack', 128, 'wall', ({ rock, path, D, poly, V }) => {
    rock();
    path(D[0], 82, 0, 71, 42, 55, 49, 61, 66, 42, 85, 47, 101, 82, 128);
    poly(V[0], 72, 42, 52, 49, 50, 65, 41, 85, 63, 68, 60, 51);
    path(V[3], 72, 43, 57, 50, 61, 67, 44, 85);
    path(D[0], 56, 50, 39, 40, 22, 42, 18, 32);
  }),

  surface(
    'sp_brand',
    'Branded blocks — paired horns cut into rustication',
    128,
    'wall',
    ({ masonry, W, T, D, box, J, horns, Q }) => {
      masonry(0, 0, W, T, D, 2, 38);
      for (let [x, y] of [
        [29, 32],
        [91, 88],
      ]) {
        box(x - 19, y - 16, 38, 31, J);
        horns(x, y, 12, Q);
      }
    },
  ),

  surface(
    'sp_sectile',
    'Opus sectile — lozenges sunk into porphyry',
    64,
    'floor',
    ({ slab, each, poly, V, path, I, ball, J, box }) => {
      slab(0, 3, 64, 61);
      each(2, (i) => {
        let x = 16 + 32 * i;
        poly(V[0], x, 6, x + 15, 22, x, 38, x - 15, 22);
        path(I[3], x - 15, 22, x, 38, x + 15, 22);
        ball(x, 22, 4, J);
      });
      box(0, 43, 64, 9, I);
    },
  ),

  surface(
    'sp_seal',
    'Seal of the throne — single roundel ringed by spines',
    256,
    'floor',
    ({ rock, disc, D, each, tau, thorn, cos, sin, J, rim, Q, horns, I }) => {
      rock();
      disc(128, 127, 116, D[1]);
      each(32, (i) => {
        let a = (tau * i) / 32;
        thorn(128 + 109 * cos(a), 127 + 109 * sin(a), 128 + 109 * cos(a + 0.2), 127 + 109 * sin(a + 0.2), J, 6);
      });
      rim(128, 127, 119, J, 6);
      rim(128, 127, 96, Q, 7);
      horns(128, 136, 66);
      rim(128, 127, 82, I, 3);
    },
  ),

  surface('sp_dais', 'Audience steps — three polished risers', 128, 'floor', ({ each, slab, box, J }) => {
    each(8, (i) => {
      slab(0, i * 16, 128, 16);
      box(0, i * 16 + 2, 128, 4, J);
    });
  }),

  surface(
    'sp_runnel',
    'Runnel — a cut drain below black flags',
    128,
    'floor',
    ({ masonry, W, T, D, each, box, J, K, line, dice, E }) => {
      masonry(0, 0, W, T, D, 2, 32);
      each(4, (i) => box(32 * i, 3, 32, 13, J));
      box(0, 17, W, 8, K, 1);
      each(8, (i) => line(i * 16, 20, i * 16 + dice(4, 12), 20, E.blood[2]));
    },
  ),

  surface(
    'sp_splinter',
    'Broken glass — the void through a cracked bridge',
    128,
    'floor',
    ({ box, W, L, each, path, V, D, I, rod }) => {
      box(0, 3, W, 28, L);
      each(5, (i) => {
        let x = i * 26;
        path(V[3], x, 4, x + 12, 16, x + 9, 22, x + 27, 31);
        path(D[0], x + 11, 15, x + 18, 10, x + 24, 13);
      });
      box(0, 31, W, 7, I);
      each(2, (i) => rod(64 * i, 38, 64 * i + 56, 82, 6, I));
    },
  ),
];
