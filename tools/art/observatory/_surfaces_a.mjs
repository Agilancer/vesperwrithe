// Roster
// ob_glaze · Winter skin · 128x128 · courses sealed behind blue runnels
// ob_bear · The broken bear · 128x128 · missing plaster cuts through the star lines
// ob_oak · Winter panelling · 128x128 · rime climbs recessed stiles
// ob_cataract · Locked fall · 128x128 · faceted shafts divide the flow
// ob_arc · Brass meridian (one 128 × 128 inset per bay) · 128x128 · a graduated arc bolted into a drum
// ob_bloom · Window frost · 128x128 · spreading plumes on washed blue plaster
// ob_pack · Snow plugs · 128x128 · rubble choked with powder
// ob_vitrine · Frosted instrument presses · 128x128 · brass latches seal the panes
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface(
    'ob_glaze',
    'Winter skin — courses sealed behind blue runnels',
    128,
    'wall',
    ({ masonry, W, T, S, each, dice, rect, F, line, fringe, snow }) => {
      masonry(0, 0, W, T, S, 2, 28);
      each(17, (i) => {
        let x = dice(0, 127),
          y = dice(0, 127),
          h = dice(12, 54);
        rect(x, y, dice(3, 9), h, (a, b) => F[a === 0 ? 3 : a === 1 || b > h - 5 ? 1 : 2]);
        line(x + 2, y, x + 2, y + h * 0.47, F[3]);
      });
      fringe(8, 38, 52, 14);
      snow(8, 38, 52);
      fringe(102, 102, 35);
    },
  ),

  surface(
    'ob_bear',
    'The broken bear — missing plaster cuts through the star lines',
    128,
    'wall',
    ({ veils, G, stars, each, dice, round, rect, S }) => {
      veils(G);
      stars(-4, 33, 9, 19);
      stars(56, 79, 5, 16);
      stars(7, 99, 4);
      each(26, (i) => {
        let x = dice(22, 53),
          y = 66 + round(x * 0.38) + dice(-9, 6);
        rect(x, y, dice(2, 9), dice(2, 5), S[dice(1, 3)]);
      });
    },
  ),

  surface('ob_oak', 'Winter panelling — rime climbs recessed stiles', 128, 'wall', ({ each, box, T, O, fern, dice, W }) => {
    each(4, (i) => {
      box(i * 32, 0, 32, T, O, 1);
      box(i * 32 + 4, 5, 24, 117, O, 2);
      box(i * 32 + 6, 7, 20, 112, O, 1);
      fern(i * 32 + 8, 118, dice(22, 51));
      fern(i * 32 + 23, 56, dice(9, 31), -1);
    });
    box(0, 122, W, 8, O);
  }),

  surface(
    'ob_cataract',
    'Locked fall — faceted shafts divide the flow',
    128,
    'wall',
    ({ rect, W, T, F, round, vnoise, each, dice, shard, fringe }) => {
      rect(0, 0, W, T, (i, j) => F[1 + round(vnoise(i / 5, j / 44))]);
      each(21, (i) => {
        let x = i * 6,
          y = dice(0, 127);
        shard(x, y, dice(7, 15), dice(38, 126));
        fringe(x, y, 8, 22);
      });
    },
  ),

  surface(
    'ob_arc',
    'Brass meridian (one 128 × 128 inset per bay) — a graduated arc bolted into a drum',
    128,
    'wall',
    ({ masonry, W, T, E, scale, each, pin, cos, sin, B, box, fringe }) => {
      masonry(0, 0, W, T, E.hall, 2, 35);
      scale(6, 122, 113, -1.57, 0, 54);
      scale(6, 122, 98, -1.57, 0, 25);
      each(4, (i) => {
        let a = -1.5 + 0.48 * i;
        pin(6 + 106 * cos(a), 122 + 106 * sin(a), B);
      });
      box(4, 5, 6, 119, B);
      box(4, 118, 119, 6, B);
      fringe(81, 124, 23);
    },
  ),

  surface(
    'ob_bloom',
    'Window frost — spreading plumes on washed blue plaster',
    128,
    'wall',
    ({ veils, F, fern, each, dice, round, px }) => {
      veils(F);
      for (let [x, y, h, d] of [
        [20, 97, 48, 1],
        [11, 94, 32, -1],
        [77, 52, 25, -1],
        [91, 27, 43, 1],
        [104, 113, 19, -1],
      ]) {
        fern(x, y, h, d);
        each(3, (i) => {
          let j = dice(4, h - 8),
            u = x + d * round(j * (0.15 + (j / h) * 0.55));
          fern(u, y - j, dice(7, 19), i % 2 ? d : -d);
          each(5, (k) => px(u + dice(-8, 9), y - j - dice(3, 16), F[dice(1, 3)]));
        });
      }
    },
  ),

  surface('ob_pack', 'Snow plugs — rubble choked with powder', 128, 'wall', ({ rect, W, T, N, each, dice, box, S, snow }) => {
    rect(0, 0, W, T, N[2]);
    each(16, (j) => {
      let x = dice(0, 45);
      each(7, (i) => {
        let a = x + i * 18,
          b = j * 8,
          w = dice(9, 18);
        box(a, b, w, 8, S, dice(1, 3));
        if (i % 3 === 0) snow(a, b + 1, w, dice(3, 7));
      });
    });
  }),

  surface(
    'ob_vitrine',
    'Frosted instrument presses — brass latches seal the panes',
    128,
    'wall',
    ({ each, box, O, B, rect, G, turn, fringe, rim, rod, I, fern, pin }) => {
      each(3, (i) => {
        let x = [0, 36, 84][i],
          w = [36, 48, 44][i];
        box(x, 0, w, 128, O, 2);
        box(x + 3, 2, w - 6, 102, B);
        rect(x + 5, 6, w - 10, 96, G[0]);
        each(2, (j) => {
          let b = 51 + j * 48;
          box(x + 5, b, w - 10, 4, O);
          if (i === j) turn(x + w / 2, b - 32, B, [0, 3, 12, 3, 15, 9, 28, 8, 32, 11]);
          else if (i === 2 && !j) fringe(x + 6, b - 44, w - 12, 20);
          else {
            rim(x + w / 2, b - 14, 7 + i + j * 3, B, 3);
            rod(x + 10, b - 2, x + w - 9, b - 33, 3, I);
          }
          fern(x + 6, b, 23);
        });
        box(x + 3, 108, w - 6, 16, O);
        pin(x + w / 2, 115, B);
      });
    },
  ),
];
