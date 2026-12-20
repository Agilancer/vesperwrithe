// Roster
// sw_shutter · Loop shutter · 37x54 · hinged iron plates
// sw_stump · Broken staff · 54x71 · torn watch banner beneath a nailed bracket
// sw_watch · Sentry lamp · 39x69 · iron elbow over the walk
// sw_call · Call horn · 38x39 · bound to a peg
// sw_pole · Putlog end · 26x24 · wound in cord
// sw_spout · Corner spout · 43x31 · rolled lead with iron ears
// sw_cleat · Hawser cleat · 31x28 · horn ends in iron
// sw_relief · Alarm tablet · 35x40 · bell cut into a dark stone slab
// sw_duty · Duty board · 45x31 · sliding pins in oak
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sw_shutter', 'Loop shutter — hinged iron plates', 37, 54, 'wall', ({ box, I, each, L, pin, D }) => {
    box(7, 3, 26, 48, I);
    each(2, (i) => {
      box(2, 10 + 26 * i, 25, 5, L);
      pin(6, 12 + 26 * i);
    });
    box(17, 18, 5, 14, D);
  }),

  prop(
    'sw_stump',
    'Broken staff — torn watch banner beneath a nailed bracket',
    54,
    71,
    'wall',
    ({ bracket, box, O, pin, each, abs, dice, rect, Z, bell, line }) => {
      bracket(7, 8, 18);
      box(8, 5, 43, 6, O);
      pin(44, 8);
      each(25, (i) => {
        let h = 48 - abs(i - 12) + dice(-4, 5);
        rect(
          23 + i,
          11,
          1,
          h,
          (u, j) => Z.tabard[i === 2 || i === 22 ? 3 : i < 2 || i > 22 || i === 6 || i === 17 || j > h - 3 ? 1 : 2],
        );
      });
      bell(35, 21, 7, Z.ragB);
      line(25, 40, 45, 40, Z.gambeson[1]);
    },
  ),

  prop('sw_watch', 'Sentry lamp — iron elbow over the walk', 39, 69, 'wall', ({ bracket, chain, lantern, box, I, pin }) => {
    bracket(6, 8, 21);
    chain(27, 7, 13);
    lantern(27, 22, true);
    box(4, 23, 6, 43, I);
    pin(6, 62);
  }),

  prop('sw_call', 'Call horn — bound to a peg', 38, 39, 'wall', ({ box, O, pin, rim, K, each, round, line, B, rod }) => {
    box(13, 3, 13, 12, O);
    pin(19, 8);
    rim(18, 18, 9, K);
    each(25, (i) => {
      let h = round((i * i) / 86) + 1;
      line(5 + i, 32 - i * 0.64 - h, 5 + i, 32 - i * 0.64 + h, B[2]);
    });
    rod(29, 7, 34, 25, 5, B);
  }),

  prop('sw_pole', 'Putlog end — wound in cord', 26, 24, 'wall', ({ box, D, ball, O, lash }) => {
    box(3, 3, 20, 18, D);
    ball(13, 12, 8, O);
    lash(13, 12);
  }),

  prop('sw_spout', 'Corner spout — rolled lead with iron ears', 43, 31, 'wall', ({ box, L, pin, rod, I }) => {
    box(3, 3, 21, 24, L);
    pin(7, 7);
    rod(13, 12, 37, 22, 10, L);
    box(34, 16, 6, 12, I);
  }),

  prop('sw_cleat', 'Hawser cleat — horn ends in iron', 31, 28, 'wall', ({ box, O, rod, I, lash, pin }) => {
    box(10, 2, 10, 24, O);
    rod(4, 8, 25, 8, 5, I);
    lash(15, 10);
    pin(14, 21);
  }),

  prop('sw_relief', 'Alarm tablet — bell cut into a dark stone slab', 35, 40, 'wall', ({ box, S, D, bell, pin }) => {
    box(3, 3, 29, 34, S);
    box(6, 6, 23, 28, D);
    bell(17, 10, 9, S);
    pin(17, 6);
  }),

  prop('sw_duty', 'Duty board — sliding pins in oak', 45, 31, 'wall', ({ box, O, each, D, pin, dice, B }) => {
    box(2, 2, 41, 27, O);
    each(3, (i) => {
      box(7, 6 + i * 7, 31, 5, D);
      pin(dice(11, 33), 8 + i * 7, B);
    });
  }),
];
