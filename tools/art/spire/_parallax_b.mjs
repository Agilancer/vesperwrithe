// Roster
// par_font · Blood chamber · 512x218 · a basin below a thorn canopy
// par_library · Secret library · 512x192 · locked shelves of black bindings
// par_terrace · Storm terrace · 512x193 · a low rail under the lightning
// par_crypt · Crypt · 512x170 · black chests in low burial arches
// par_armoury · Armoury · 512x190 · pikes in iron racks under round shields
// par_seal · Seal hall · 512x240 · a single monumental circular relief
// par_organ · Organ loft · 512x227 · three ranked cases above the gallery
// par_ruin · The broken hall · 512x207 · exposed ribs at the summit
import { strip } from './_parallax_kit.mjs';

export const ITEMS = [
  strip(
    'par_font',
    'Blood chamber — a basin below a thorn canopy',
    218,
    'room',
    ({ masonry, W, T, D, each, windowBay, K, canopy, font, box, J }) => {
      masonry(0, 0, W, T, D, 2);
      each(3, (i) => windowBay(76 + 180 * i, 12, 48, 176, K));
      canopy(256, 9, 77, 194);
      font(256, 126, 48);
      box(0, 201, W, 17, J);
    },
  ),

  strip(
    'par_library',
    'Secret library — locked shelves of black bindings',
    192,
    'room',
    ({ each, dice, box, D, Q, line, J, pier, I, slab }) => {
      each(4, (i) => {
        let x = i * 128;
        each(5, (j) => {
          let y = 26 + j * 31;
          each(15, (k) => {
            let h = dice(14, 24),
              u = x + 7 + k * 7;
            box(u, y - h, 7, h, k % 4 ? D : Q, 1);
            line(u + 2, y - 6, u + 5, y - 6, J[3]);
          });
          box(x, y, 128, 7, J);
        });
        pier(x, 0, 9, 192);
        box(x + 28, 14, 5, 146, I);
        box(x + 89, 14, 5, 146, I);
        slab(x + 6, 159, 116, 33, 2);
      });
    },
  ),

  strip(
    'par_terrace',
    'Storm terrace — a low rail under the lightning',
    193,
    'room',
    ({ storm, W, T, bolt, each, shard, pier, crest, box, J }) => {
      storm(0, 0, W, T);
      bolt(368, 1, 10);
      each(8, (i) => {
        let x = i * 64 + 26;
        shard(x, 61 + (i % 3) * 15, 11, 117 - (i % 3) * 15);
        pier(x, 146, 8, 47);
      });
      crest(0, 135, W);
      box(0, 163, W, 30, J);
    },
  ),

  strip(
    'par_crypt',
    'Crypt — black chests in low burial arches',
    170,
    'room',
    ({ masonry, W, T, D, each, lancet, J, slab, box, boss, pier }) => {
      masonry(0, 0, W, T, D, 2);
      each(4, (i) => {
        let x = [51, 170, 312, 444][i];
        lancet(x, 4, [41, 49, 61, 46][i], 154, J, D);
        if (i !== 1) {
          let y = [120, 0, 101, 126][i];
          slab(x - 39, y, 78, 155 - y, 2);
          box(x - 43, y - 10, 86, 13, J);
          if (i !== 3) boss(x, y + 11, 13);
        }
        pier(x - [50, 63, 74, 61][i], 0, 9, 169);
      });
    },
  ),

  strip(
    'par_armoury',
    'Armoury — pikes in iron racks under round shields',
    190,
    'room',
    ({ masonry, W, T, J, each, dice, rod, I, shard, box, Q, boss }) => {
      masonry(0, 0, W, T, J, 2);
      each(4, (i) => {
        let x = 16 + i * 128;
        each(6, (j) => {
          let u = x + j * 16,
            h = dice(4, 26);
          if ((i + j) % 4) {
            rod(u, 171, u + 9, h + 42, 4, I);
            shard(u + 9, h, 6, 45);
          }
        });
        box(x - 7, 156, 102, 20, Q);
        box(x - 7, 110, 102, 9, J);
        if (i !== 2) boss(x + 43, 77 + i * 9, 32 - i * 2);
      });
    },
  ),

  strip(
    'par_seal',
    'Seal hall — a single monumental circular relief',
    240,
    'room',
    ({ masonry, W, T, Q, each, windowBay, L, pier, rose, boss, slab }) => {
      masonry(0, 0, W, T, Q, 1);
      each(2, (i) => {
        windowBay(68 + 376 * i, 16, 46, 190, L);
        pier(138 + 236 * i, 0, 14, T);
      });
      rose(256, 112, 103);
      boss(256, 112, 62);
      slab(0, 218, W, 22, 2);
    },
  ),

  strip(
    'par_organ',
    'Organ loft — three ranked cases above the gallery',
    227,
    'room',
    ({ each, lancet, J, L, pipes, pier, crest, slab, W }) => {
      each(3, (i) => {
        let x = 17 + i * 170;
        lancet(x + 65, 6, 60, 206, J, L);
        pipes(x, 199, 13, i === 1 ? 182 : 144);
        pier(x + 148, 0, 12, 227);
      });
      crest(0, 166, 510);
      slab(0, 192, W, 35, 2);
    },
  ),

  strip(
    'par_ruin',
    'The broken hall — exposed ribs at the summit',
    207,
    'room',
    ({ storm, W, T, each, pier, rim, J, I, dice, poly, rod }) => {
      storm(0, 0, W, T);
      each(4, (i) => {
        let x = [52, 188, 301, 448][i],
          h = [165, 83, 51, 132][i];
        pier(x, T - h, 13, h);
        rim(x + 60, T - h + 13, 60, J, 12, 3.12, 3.59 + 0.37 * i);
        if (i % 2 === 1) rim(x - 47, T - h + 6, 47, I, 9, 5.1, 6.3);
      });
      each(42, (i) => {
        let x = i * 12,
          y = dice(156, 191);
        poly(J[2], x, 210, x, y + 9, x + 13, y, x + 31, y + 11, x + 26, 210);
        rod(x, y + 10, x + 13, y, 4, J);
      });
    },
  ),
];
