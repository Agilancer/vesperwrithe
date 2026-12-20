// Roster
// ex_drift · Dust · 70x18 · gathered below the panels
// ex_rivet · Rust tear · 24x32 · iron leaching through a stud
// ex_rift · Mortar fall · 58x34 · a loose horizontal joint
// ex_portal · Throne portal · 82x127 · an ogee above the open passage
// ex_flight · Wing cornice · 95x42 · horns at the junction
// ex_crest · Thorn crest · 84x35 · three pierced bays
// ex_end · Step end · 51x35 · clipped bands of porphyry
// ex_point · Needle · 32x71 · tip of a black pinnacle
// ex_beast · Rain corbel · 50x52 · a winged face under the slab
import { extra } from './_extras_kit.mjs';

export const ITEMS = [
  extra('ex_drift', 'Dust — gathered below the panels', 70, 18, 'decal', ({ each, dice, rect, round, sin, J }) => {
    each(96, (i) => {
      let x = dice(3, 63);
      rect(x, round(13 - 6 * sin(x / 19)) + dice(-2, 2), 3, 2, J[dice(1, 2)]);
    });
  }),

  extra('ex_rivet', 'Rust tear — iron leaching through a stud', 24, 32, 'decal', ({ poly, Q, line, Z, pin }) => {
    poly(Q[1], 7, 4, 16, 4, 12, 30);
    line(13, 6, 13, 19, Z.rot[1]);
    pin(11, 5);
  }),

  extra('ex_rift', 'Mortar fall — a loose horizontal joint', 58, 34, 'decal', ({ path, D, each, rect, dice, J }) => {
    path(D[0], 2, 10, 24, 10, 24, 18, 43, 18, 43, 26, 56, 26);
    each(17, (i) => rect(dice(19, 38), dice(16, 23), 3, 2, J[2]));
  }),

  extra(
    'ex_portal',
    'Throne portal — an ogee above the open passage',
    82,
    127,
    'floor',
    ({ each, post, Q, rod, J, box, I, boss }) => {
      each(2, (i) => {
        let d = i * 2 - 1,
          x = 41 + 30 * d;
        post(x, 49, 6, 75, Q);
        rod(x, 52, x - 5 * d, 36, 9, J);
        rod(x - 5 * d, 36, 41 + d * 8, 24, 9, J);
        rod(41 + d * 8, 24, 41, 7, 8, J);
        box(x - 6, 47, 13, 7, I);
      });
      boss(41, 15, 12);
    },
  ),

  extra('ex_flight', 'Wing cornice — horns at the junction', 95, 42, 'wall', ({ each, bat, box, I, boss }) => {
    each(2, (i) => bat(47, 25, 2 * i - 1, 43));
    box(4, 4, 87, 6, I);
    boss(47, 24, 12);
  }),

  extra('ex_crest', 'Thorn crest — three pierced bays', 84, 35, 'wall', ({ crest, boss }) => {
    crest(6, 4, 72);
    boss(42, 19, 7);
  }),

  extra('ex_end', 'Step end — clipped bands of porphyry', 51, 35, 'floor', ({ slab, box, I, pin }) => {
    slab(4, 3, 32, 16);
    slab(4, 19, 44, 14);
    box(4, 4, 6, 29, I);
    pin(7, 11);
  }),

  extra('ex_point', 'Needle — tip of a black pinnacle', 32, 71, 'floor', ({ shard, each, thorn }) => {
    shard(16, 3, 10, 64);
    each(2, (i) => thorn(16, 41, 7 + 18 * i, 24));
  }),

  extra('ex_beast', 'Rain corbel — a winged face under the slab', 50, 52, 'wall', ({ turn, J, grotesque, slab }) => {
    turn(25, 10, J, [0, 17, 26, 10, 38, 4]);
    grotesque(25, 22, 15);
    slab(3, 4, 44, 8);
  }),
];
