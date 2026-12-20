// Roster
// sc_pendulum · Test pendulum · 27x82 · a short brass rod
// sc_loop · Slack chain · 64x47 · low loop on two eyes
// sx_cogs · Cold cogs · 36x17 · loose offcuts
// sx_screws · Loose screws · 27x11 · broken stems
// sx_key · Dropped key · 26x12 · iron bow and brass bit
// sx_chain · Broken links · 38x11 · open end
// sx_spill · Engine oil · 48x9 · level sheen
// sx_spring · Snapped spring · 34x13 · three coils
// sx_tooth · Stripped tooth · 20x12 · fallen wedge
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sc_pendulum', 'Test pendulum — a short brass rod', 27, 82, 'ceil', ({ box, I, rod, O, ball, B, pin }) => {
    box(2, 0, 23, 10, I);
    rod(13, 7, 13, 69, 4, O);
    ball(13, 68, 11, B);
    pin(13, 7);
  }),

  prop('sc_loop', 'Slack chain — low loop on two eyes', 64, 47, 'ceil', ({ each, rim, round, sin, I, box, U }) => {
    each(18, (i) => rim(5 + i * 3, 5 + round(35 * sin((i * 3.14) / 17)), 3, I, 2));
    each(2, (i) => box(2 + i * 50, 0, 9, 8, U));
  }),

  prop('sx_cogs', 'Cold cogs — loose offcuts', 36, 17, 'front', ({ gear, I, U }) => {
    gear(9, 9, 6, I);
    gear(24, 9, 5, U);
  }),

  prop('sx_screws', 'Loose screws — broken stems', 27, 11, 'front', ({ each, rod, I, line }) => {
    each(3, (i) => {
      rod(4 + i * 8, 8, 7 + i * 8, 4, 3, I);
      line(4 + i * 8, 3, 8 + i * 8, 5, I[3]);
    });
  }),

  prop('sx_key', 'Dropped key — iron bow and brass bit', 26, 12, 'front', ({ rim, I, box, B }) => {
    rim(6, 6, 4, I);
    box(9, 5, 15, 4, I);
    box(19, 3, 4, 5, B, 1);
  }),

  prop('sx_chain', 'Broken links — open end', 38, 11, 'front', ({ each, rim, U }) => {
    each(5, (i) => rim(6 + 6 * i, 5, 4, U, 2));
  }),

  prop('sx_spill', 'Engine oil — level sheen', 48, 9, 'front', ({ each, rect, dice, D, line, I }) => {
    each(6, (i) => rect(dice(1, 18), 4, 27, 3, D[1]));
    line(16, 4, 32, 4, I[2]);
  }),

  prop('sx_spring', 'Snapped spring — three coils', 34, 13, 'front', ({ each, line, cos, sin, I, path, U }) => {
    each(80, (i) => {
      let r = 1 + 0.052 * i,
        a = i * 0.15;
      line(10 + r * cos(a), 6 + r * sin(a), 10 + (r + 1) * cos(a), 6 + r * sin(a), I[3]);
    });
    path(U[4], 14, 3, 21, 2, 25, 7, 31, 4);
  }),

  prop('sx_tooth', 'Stripped tooth — fallen wedge', 20, 12, 'front', ({ poly, B, line }) => {
    poly(B[1], 2, 8, 6, 3, 15, 6, 18, 10, 4, 10);
    line(6, 4, 13, 6, B[2]);
  }),
];
