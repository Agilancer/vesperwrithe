// Roster
// sf_watch · Watch seat · 67x48 · a cold grate beside the stool
// sf_ladder · Pole ladder · 35x97 · rungs bound at the head
// sf_poles · Scaffold spars · 37x85 · wedged vertically in a foot
// sf_coil · Roof rope · 44x28 · coiled around a short iron bar
// sf_tank · Fire tank · 69x55 · lead-lined and tied to a cradle
// sf_roll · Lead roll · 43x20 · curling end of a roof sheet
// sf_helm · Burnt helm · 24x16 · visor blackened shut
// sf_kindling · Nest kindling · 61x25 · stripped sticks
// sf_bones · Picked clean · 46x23 · three stripped bones
// sf_mail · Ring fall · 47x19 · torn links of a sleeve
// sf_horn · Warning horn · 48x43 · on two antler forks
import { prop } from './_scenery_kit.mjs';

export const ITEMS = [
  prop(
    'sf_watch',
    'Watch seat — a cold grate beside the stool',
    67,
    48,
    'floor',
    ({ stand, O, tripod, I, turn, each, rod, box, sticks }) => {
      stand(15, 29, 24, 17, O);
      tripod(47, 24, 21, 12, I);
      turn(48, 15, I, [0, 15, 4, 15, 16, 9]);
      each(5, (i) => rod(36 + 6 * i, 11, 42 + i * 3, 24, 3, I));
      box(32, 11, 32, 4, I);
      sticks(36, 15, 13, 7);
    },
  ),

  prop('sf_ladder', 'Pole ladder — rungs bound at the head', 35, 97, 'floor', ({ each, rod, O, lash }) => {
    each(2, (i) => rod(14 + 16 * i, 3, 4 + 16 * i, 94, 4, O));
    each(8, (i) => rod(12 - i, 11 + 11 * i, 30 - i, 11 + 11 * i, 3, O));
    lash(14, 11);
  }),

  prop('sf_poles', 'Scaffold spars — wedged vertically in a foot', 37, 85, 'floor', ({ each, rod, dice, O, box, I, K, lash }) => {
    each(5, (i) => rod(9 + i * 5, dice(3, 17), 7 + i * 5, 80, 5, O));
    box(3, 71, 30, 11, I);
    each(2, (i) => {
      box(6, 18 + i * 37, 25, 6, K);
      lash(17, 21 + i * 37);
    });
  }),

  prop('sf_coil', 'Roof rope — coiled around a short iron bar', 44, 28, 'floor', ({ box, I, each, rim, O, lash }) => {
    box(4, 21, 37, 5, I);
    each(4, (i) => rim(13 + i * 6, 14, 10, O));
    lash(21, 14);
  }),

  prop(
    'sf_tank',
    'Fire tank — lead-lined and tied to a cradle',
    69,
    55,
    'floor',
    ({ stand, each, plank, box, I, L, line, E, pin }) => {
      stand(34, 38, 61, 15);
      each(6, (i) => plank(5 + 10 * i, 9, 10, 30));
      each(2, (i) => box(4, 12 + i * 19, 61, 6, I));
      box(3, 6, 63, 5, L);
      line(7, 5, 61, 5, E.water[3]);
      pin(48, 34);
    },
  ),

  prop('sf_roll', 'Lead roll — curling end of a roof sheet', 43, 20, 'floor', ({ box, L, disc, I, rim }) => {
    box(7, 13, 34, 5, L);
    disc(11, 10, 8, I[1]);
    rim(11, 10, 8, L);
    rim(11, 10, 4, L, 2);
  }),

  prop('sf_helm', 'Burnt helm — visor blackened shut', 24, 16, 'floor', ({ disc, I, box, line, D, pin, K }) => {
    disc(11, 9, 7, I[2]);
    box(3, 8, 18, 6, I);
    line(12, 10, 20, 10, D[0]);
    pin(10, 10);
    box(3, 6, 17, 3, K);
  }),

  prop('sf_kindling', 'Nest kindling — stripped sticks', 61, 25, 'floor', ({ sticks, lash }) => {
    sticks(1, 17, 39, 9);
    lash(24, 14);
  }),

  prop('sf_bones', 'Picked clean — three stripped bones', 46, 23, 'floor', ({ bone }) => {
    bone(6, 17, 31, 12);
    bone(14, 5, 40, 17);
    bone(3, 12, 22, 16);
  }),

  prop('sf_mail', 'Ring fall — torn links of a sleeve', 47, 19, 'floor', ({ mail, rod, K }) => {
    mail(5, 9, 9, 3);
    mail(11, 4, 4, 2);
    rod(3, 12, 13, 4, 3, K);
  }),

  prop('sf_horn', 'Warning horn — on two antler forks', 48, 43, 'floor', ({ stand, O, each, round, line, B, box, rod }) => {
    stand(25, 22, 36, 19, O);
    each(27, (i) => {
      let h = round(2 + (i * i) / 80);
      line(10 + i, 15 - h, 10 + i, 15 + h, B[i % 7 ? 2 : 3]);
    });
    box(36, 4, 5, 22, B, 3);
    rod(4, 21, 12, 15, 3, B);
  }),
];
