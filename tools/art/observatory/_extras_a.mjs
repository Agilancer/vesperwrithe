// Roster
// ex_fern · Rime plume · 46x38 · frost spreading from a joint
// ex_runs · Freeze line · 23x57 · narrow runs below the coping
// ex_crust · Hoar crust · 32x23 · bloom on a stud
// ex_dust · Scattered powder · 58x13 · windblown dust under shutters
// ex_fault · Ice fault · 34x56 · pressure split over a sill
// ex_beads · Condensation · 29x35 · frozen beads on a pane
// ex_scour · Wind scour · 55x17 · snow caught in parallel cuts
// ex_spill · Frozen spill · 44x10 · level rim by the clock
// ex_flake · Missing stars · 29x21 · a flake exposes the plaster
// ex_thaw · Thaw stain · 28x42 · an old leak darkens the stone
// ex_door · Ice portal · 70x111 · clear opening below the frozen crown
// ex_division · Degree rule · 89x13 · brass string with fine divisions
import { extra } from './_extras_kit.mjs';

export const ITEMS = [
  extra('ex_fern', 'Rime plume — frost spreading from a joint', 46, 38, 'decal', ({ fern }) => {
    fern(20, 37, 34);
    fern(20, 37, 25, -1);
    fern(18, 37, 16);
  }),

  extra('ex_runs', 'Freeze line — narrow runs below the coping', 23, 57, 'decal', ({ fringe, snow }) => {
    fringe(1, 0, 21, 52);
    snow(2, 4, 18);
  }),

  extra('ex_crust', 'Hoar crust — bloom on a stud', 32, 23, 'decal', ({ each, dice, rect, F, line }) => {
    each(14, (i) => {
      let x = dice(5, 27),
        y = dice(6, 16);
      rect(x, y, 4, 3, F[2]);
      line(x, y, x + 3, y - 4, F[3]);
    });
  }),

  extra('ex_dust', 'Scattered powder — windblown dust under shutters', 58, 13, 'floor', ({ snow }) => {
    snow(2, 11, 54, 9);
    snow(11, 9, 18, 7);
  }),

  extra('ex_fault', 'Ice fault — pressure split over a sill', 34, 56, 'decal', ({ path, D, F }) => {
    path(D[0], 4, 1, 11, 17, 8, 23, 23, 38, 20, 54);
    path(F[2], 6, 1, 13, 17, 10, 23, 25, 38, 22, 54);
    path(F[1], 10, 23, 24, 17, 30, 4);
  }),

  extra('ex_beads', 'Condensation — frozen beads on a pane', 29, 35, 'decal', ({ each, dice, ball, F, line }) => {
    each(11, (i) => {
      let x = dice(4, 25),
        y = dice(5, 28);
      ball(x, y, dice(1, 3), F, 1);
      line(x, y - 4, x, y, F[2]);
    });
  }),

  extra('ex_scour', 'Wind scour — snow caught in parallel cuts', 55, 17, 'decal', ({ each, line, dice, F }) => {
    each(6, (i) => line(dice(2, 33), 5 + i * 2, 51 - i * 5, 1 + i * 2, F[(i % 2) + 1]));
  }),

  extra('ex_spill', 'Frozen spill — level rim by the clock', 44, 10, 'floor', ({ each, box, dice, F, line }) => {
    each(12, (i) => box(dice(2, 31), dice(4, 6), dice(4, 11), 3, F, 1));
    line(12, 7, 27, 7, F[3]);
  }),

  extra('ex_flake', 'Missing stars — a flake exposes the plaster', 29, 21, 'decal', ({ poly, S, path, G, rect }) => {
    poly(S[2], 2, 5, 19, 2, 27, 7, 14, 18, 8, 11);
    path(G[2], 3, 6, 8, 11, 14, 18, 20, 11);
    rect(12, 7, 6, 3, S[3]);
  }),

  extra('ex_thaw', 'Thaw stain — an old leak darkens the stone', 28, 42, 'decal', ({ each, dice, rect, S, path, F }) => {
    each(8, (i) => {
      let x = dice(3, 20);
      rect(x, 3, dice(2, 5), dice(11, 36), S[1]);
    });
    path(F[1], 3, 2, 11, 9, 25, 4);
  }),

  extra('ex_door', 'Ice portal — clear opening below the frozen crown', 70, 111, 'floor', ({ arch, S, scale, fringe, fern }) => {
    arch(35, 33, 23, 76, S, 0);
    scale(35, 33, 32, 3.16, 6.25, 29);
    fringe(4, 31, 7, 14);
    fern(60, 103, 10, 1);
  }),

  extra('ex_division', 'Degree rule — brass string with fine divisions', 89, 13, 'wall', ({ box, B, each, line, pin }) => {
    box(2, 2, 85, 9, B);
    each(25, (i) => line(7 + i * 3, 3, 7 + i * 3, i % 5 ? 5 : 8, B[0]));
    pin(5, 6);
    pin(83, 6);
  }),
];
