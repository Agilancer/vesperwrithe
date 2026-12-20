// Roster
// ob_teeth · Rolling way · 128x128 · snow caught in the track grate
// ob_zodiac · Zodiac pavement (one 128 × 128 inset per bay) · 128x128 · a fractured enamel arc
// ob_crush · Stair crust · 64x64 · compacted layers of blue ice
// ob_slot · Shutter crown · 128x128 · gears absent from the open sky
// ob_heavens · Painted heavens · 128x128 · hairline cracks in lapis
// ob_ice_oak · Timber fringe · 64x64 · thaw stopped at the beam
// ob_eye · Oculus · 128x128 · frosted sectors in lead
// ob_rollers · Dome carriage · 64x64 · paired wheels on chilled rails
// ob_vault · Stone shell · 128x128 · ribs sealed in ice
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface('ob_teeth', 'Rolling way — snow caught in the track grate', 128, 'floor', ({ box, W, I, each, rod, pin, snow }) => {
    box(0, 21, W, 9, I);
    each(16, (i) => {
      rod(i * 8, 21, i * 8 + 5, 5, 4, I);
      if (i % 3 === 0) pin(i * 8, 25);
    });
    box(0, 3, W, 5, I, 3);
    snow(70, 12, 37);
  }),

  surface(
    'ob_zodiac',
    'Zodiac pavement (one 128 × 128 inset per bay) — a fractured enamel arc',
    128,
    'floor',
    ({ rect, W, T, G, scale, each, tau, line, cos, sin, F, stars, path }) => {
      rect(0, 0, W, T, G[0]);
      scale(64, 63, 59);
      scale(64, 63, 45);
      each(24, (i) => {
        let a = (i * tau) / 24;
        line(64 + cos(a) * 46, 63 + sin(a) * 46, 64 + cos(a) * 58, 63 + sin(a) * 58, F[2]);
      });
      stars(30, 19, 5, 10);
      path(F[3], 51, 3, 47, 14, 54, 16, 45, 28, 51, 45);
    },
  ),

  surface(
    'ob_crush',
    'Stair crust — compacted layers of blue ice',
    64,
    'floor',
    ({ rect, W, T, F, round, vnoise, each, sin, tau, line, px }) => {
      rect(0, 0, W, T, (i, j) => F[1 + round(vnoise(i / 9, j / 3))]);
      each(5, (j) => {
        let y = 5 + j * 12;
        each(W, (x) => {
          let a = y + round(2 * sin((tau * x) / W + j) + vnoise(x / 5, j) * 3);
          line(x, a, x, a + 2, F[1]);
          if (x % 23 > 6) px(x, a - 1, F[3]);
        });
      });
    },
  ),

  surface(
    'ob_slot',
    'Shutter crown — gears absent from the open sky',
    128,
    'ceiling',
    ({ rect, W, T, Y, stars, each, rod, I, pin, box, fringe }) => {
      rect(0, 0, W, T, Y[1]);
      stars(11, 92, 6, 17);
      each(4, (i) => {
        let x = i * 32;
        rod(x - 26, 0, x, 128, 8, I);
        pin(x - 2, 118);
      });
      box(0, 106, 49, 14, I);
      box(83, 106, 45, 14, I);
      fringe(3, 119, 33, 8);
    },
  ),

  surface(
    'ob_heavens',
    'Painted heavens — hairline cracks in lapis',
    128,
    'ceiling',
    ({ rect, W, T, G, stars, path, S, rim, B, fern }) => {
      rect(0, 0, W, T, G[0]);
      stars(5, 105, 9, 19);
      stars(50, 69, 6, 16);
      path(S[1], 91, 126, 86, 113, 92, 103, 78, 80, 79, 55);
      rim(65, 56, 67, B, 3);
      fern(24, 127, 22);
    },
  ),

  surface('ob_ice_oak', 'Timber fringe — thaw stopped at the beam', 64, 'ceiling', ({ each, box, O, I, pin, fringe, snow }) => {
    each(5, (i) => box(i * 13, 0, 13, 64, O, 1));
    box(0, 36, 64, 12, O, 2);
    box(33, 35, 9, 15, I);
    pin(37, 42);
    fringe(4, 48, 53, 15);
    snow(4, 48, 53);
  }),

  surface(
    'ob_eye',
    'Oculus — frosted sectors in lead',
    128,
    'ceiling',
    ({ disc, G, each, rod, cos, tau, sin, I, rim, B, fern }) => {
      disc(64, 65, 60, G[1]);
      each(12, (i) => rod(64, 65, 64 + cos((i * tau) / 12) * 60, 65 + sin((i * tau) / 12) * 60, 3, I));
      rim(64, 65, 61, I, 6);
      rim(64, 65, 41, B, 4);
      fern(62, 120, 29, -1);
      fern(65, 120, 27);
    },
  ),

  surface(
    'ob_rollers',
    'Dome carriage — paired wheels on chilled rails',
    64,
    'ceiling',
    ({ rect, W, T, I, box, each, wheel, B, pin }) => {
      rect(0, 0, W, T, I[1]);
      box(0, 30, W, 6, I);
      each(2, (i) => {
        wheel(i * 32 + 16, 47, 13, I);
        box(i * 32 + 12, 20, 8, 30, B);
        pin(i * 32 + 16, 47);
      });
      box(0, 59, W, 4, I);
    },
  ),

  surface(
    'ob_vault',
    'Stone shell — ribs sealed in ice',
    128,
    'ceiling',
    ({ masonry, W, T, S, rim, F, each, line, cos, sin, fringe }) => {
      masonry(0, 0, W, T, S, 1, 33);
      rim(64, 45, 80, F, 9, 0, 3.15, 1);
      rim(64, 45, 70, S, 6, 0, 3.15);
      each(15, (i) => {
        let a = (i * 3.14) / 15;
        line(64 + cos(a) * 72, 45 + sin(a) * 72, 64 + cos(a) * 80, 45 + sin(a) * 80, F[0]);
      });
      fringe(82, 109, 27, 16);
    },
  ),
];
