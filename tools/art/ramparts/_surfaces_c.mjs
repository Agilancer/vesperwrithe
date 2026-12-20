// Roster
// rp_hatch · Drop floor · 128x128 · split boards over a dark well
// rp_mass · Stair mass · 64x64 · oak nosings trenched into stone
// rp_burn · Blistered flags · 128x128 · heat cracks through the bed
// rp_rafters · Gallery rafters · 128x128 · raking braces under deal boards
// rp_cone · Lead cone · 128x128 · divergent ribs seen from the turret
// rp_vault · Postern soffit · 64x64 · broad slabs laid across a passage
// rp_pull · Alarm loft · 128x128 · a rope routed through oak cheeks
// rp_joist · Gate joists · 64x64 · doubled beams with iron shoes
// rp_canvas · Torn rain screen · 128x128 · rope held in the last two eyelets
import { surface } from './_surfaces_kit.mjs';

export const ITEMS = [
  surface(
    'rp_hatch',
    'Drop floor — split boards over a dark well',
    128,
    'floor',
    ({ each, plank, dice, pin, box, W, O, I, rod }) => {
      each(6, (i) => {
        let x = i * 22;
        plank(x, 3, dice(17, 22), 10);
        pin(x + 4, 7);
      });
      box(0, 14, W, 6, O);
      each(3, (i) => box(i * 43, 12, 12, 21, I));
      rod(29, 19, 10, 32, 6, O);
    },
  ),

  surface(
    'rp_mass',
    'Stair mass — oak nosings trenched into stone',
    64,
    'floor',
    ({ masonry, W, S, each, plank, box, I, pin }) => {
      masonry(0, 10, W, 54, S, 1, 29);
      each(4, (i) => {
        plank(i * 16, 3, 16, 9);
        box(i * 16 + 10, 9, 5, 11, I);
        pin(i * 16 + 12, 15);
      });
    },
  ),

  surface(
    'rp_burn',
    'Blistered flags — heat cracks through the bed',
    128,
    'floor',
    ({ masonry, W, T, K, each, box, S, scorch, claw }) => {
      masonry(0, 0, W, T, K, 2, 36);
      each(4, (i) => box(i * 32, 3, 32, 19, S, 2));
      scorch(47, 22, 17);
      scorch(92, 17, 14);
      claw(63, 6, 12);
    },
  ),

  surface(
    'rp_rafters',
    'Gallery rafters — raking braces under deal boards',
    128,
    'ceiling',
    ({ each, plank, T, rod, O, box, I, pin, W }) => {
      each(8, (i) => plank(i * 16, 0, 16, T));
      each(2, (i) => {
        rod(i * 64, 47, i * 64 + 54, 115, 10, O);
        box(i * 64 + 42, 88, 14, 36, I);
        pin(i * 64 + 49, 112);
      });
      plank(0, 113, W, 14);
    },
  ),

  surface('rp_cone', 'Lead cone — divergent ribs seen from the turret', 128, 'ceiling', ({ each, lead, rod, O, box, W, L }) => {
    each(4, (i) => lead(i * 32, 0, 32, 128));
    each(4, (i) => rod(i * 18 + 23, 0, i * 32 + 12, 128, 10, O));
    box(0, 103, W, 12, L);
  }),

  surface(
    'rp_vault',
    'Postern soffit — broad slabs laid across a passage',
    64,
    'ceiling',
    ({ masonry, W, T, S, box, each, D, pin }) => {
      masonry(0, 0, W, T, S, 1, 32);
      box(0, 43, W, 6, S);
      each(2, (i) => {
        box(i * 32, 49, 32, 13, S, 2);
        box(i * 32 + 9, 51, 12, 6, D);
        pin(i * 32 + 15, 54);
      });
    },
  ),

  surface(
    'rp_pull',
    'Alarm loft — a rope routed through oak cheeks',
    128,
    'ceiling',
    ({ each, plank, W, box, O, wheel, I, pin, rod }) => {
      each(9, (i) => plank(0, i * 14, W, 14));
      box(0, 89, W, 18, O);
      wheel(79, 106, 14, I);
      box(75, 88, 8, 23, O);
      pin(79, 106);
      rod(93, 106, 93, 127, 4, O, 3);
      rod(65, 106, 65, 127, 4, O);
    },
  ),

  surface('rp_joist', 'Gate joists — doubled beams with iron shoes', 64, 'ceiling', ({ box, W, O, each, I, pin, line, K }) => {
    box(0, 29, W, 15, O);
    each(4, (i) => {
      box(i * 16, 37, 13, 24, O);
      box(i * 16, 55, 13, 7, I);
      pin(i * 16 + 6, 58);
    });
    line(0, 43, W, 43, K[0]);
  }),

  surface(
    'rp_canvas',
    'Torn rain screen — rope held in the last two eyelets',
    128,
    'ceiling',
    ({ each, W, round, sin, tau, cos, vnoise, dice, rect, S, line, rod, O, pin, B }) => {
      each(W, (i) => {
        let d = round(106 + 17 * sin((i * tau) / 128) + 5 * cos((i * tau) / 32) + 3 * vnoise(i / 4, 2));
        if (i > 42 && i < 61) d -= dice(8, 22);
        if (i === 56 || i === 52) d = 125;
        rect(i, 0, 1, d, S[1 + round(vnoise(i / 8, 2))]);
        line(i, d - 2, i, d, S[3]);
      });
      rod(0, 94, W, 94, 4, O);
      each(2, (i) => pin(32 + 64 * i, 95, B));
    },
  ),
];
