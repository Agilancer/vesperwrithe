// Roster
// ex_scorch · Lightning scar · 56x69 · a branching burn
// ex_rain · Rain tracks · 66x76 · streaks beneath a window sill
// ex_glass · Jet seam · 48x57 · splinters in a cracked wall
// ex_veins · Dark blood · 66x66 · branching threads through stone
// ex_wax · Wax fall · 29x34 · cooling tails under a bracket
// ex_soot · Smoke stain · 47x55 · darkening above a candle
// ex_frost · High frost · 43x49 · fine rime spreading along a joint
// ex_claw · Three scratches · 46x47 · gouges on the passing side
// ex_brand · Burn mark · 42x44 · charred twin horns
import { extra } from './_extras_kit.mjs';

export const ITEMS = [
  extra('ex_scorch', 'Lightning scar — a branching burn', 56, 69, 'decal', ({ each, path, D }) => {
    each(3, (i) => path(D[i % 2], 38 + i, 1, 17 + i, 19, 29 + i, 24, 18 + i, 42, 24 + i, 49, 8 + i, 66));
    path(D[0], 25, 32, 42, 35, 47, 44, 54, 41);
  }),

  extra('ex_rain', 'Rain tracks — streaks beneath a window sill', 66, 76, 'decal', ({ each, dice, line, D, C, disc, J }) => {
    each(7, (i) => {
      let x = [4, 6, 19, 31, 35, 38, 59][i],
        y = dice(21, 71);
      line(x, 2, x, y, D[2]);
      line(x + 1, 6, x + 1, y * 0.7, C[2]);
      disc(x, y, 1, J[2]);
    });
  }),

  extra('ex_glass', 'Jet seam — splinters in a cracked wall', 48, 57, 'decal', ({ poly, V, path, L, D }) => {
    poly(V[0], 8, 4, 29, 14, 21, 32, 39, 54, 15, 32, 22, 18);
    path(L[3], 9, 6, 26, 16, 20, 32, 37, 52);
    path(D[0], 21, 29, 31, 22, 40, 24, 46, 15);
  }),

  extra('ex_veins', 'Dark blood — branching threads through stone', 66, 66, 'decal', ({ vein }) => {
    vein(24, 0, 10);
    vein(35, 11, 6);
  }),

  extra('ex_wax', 'Wax fall — cooling tails under a bracket', 29, 34, 'decal', ({ each, poly, Z, line, disc, px, E }) => {
    each(6, (i) => {
      let x = 4 + i * 4,
        y = [12, 24, 15, 29, 10, 19][i];
      poly(Z.bone[0], x - 3, 4, x + 3, 4, x + 1, y, x - 1, y);
      line(x, 5, x, y, Z.bone[0]);
      disc(x, y, 1, Z.bone[0]);
      disc(x, 5, 3, Z.bone[0]);
      px(x + 1, 4, E.wax[0]);
      px(x, y - 1, Z.bone[1]);
    });
  }),

  extra('ex_soot', 'Smoke stain — darkening above a candle', 47, 55, 'decal', ({ each, dice, floor, rect, D }) => {
    each(310, (i) => {
      let y = dice(2, 53),
        r = floor(2 + y * 0.24);
      rect(23 + dice(-r, r), y, 2, 2, D[dice(0, 1)]);
    });
  }),

  extra('ex_frost', 'High frost — fine rime spreading along a joint', 43, 49, 'decal', ({ each, dice, line, C }) => {
    each(5, (i) => {
      let x = 3 + i * 8,
        y = dice(11, 37);
      line(x, 45, x, y, C[3]);
      each(4, (j) => line(x, y + j * 3 + 4, x + (j % 2 ? 4 : -4), y + j * 3 - 2, C[3]));
    });
    line(2, 45, 39, 45, C[3]);
  }),

  extra('ex_claw', 'Three scratches — gouges on the passing side', 46, 47, 'decal', ({ each, path, D, line, J }) => {
    each(3, (i) => {
      let x = 27 + 7 * i;
      path(D[0], x, 3, x - 5, 21, x - 23, 39 + i * 2);
      line(x - 4, 21, x - 19, 37 + i * 2, J[3]);
    });
  }),

  extra('ex_brand', 'Burn mark — charred twin horns', 42, 44, 'decal', ({ horns, D, each, px, dice }) => {
    horns(21, 22, 18, D);
    each(37, (i) => px(dice(5, 36), dice(9, 36), D[0]));
  }),
];
