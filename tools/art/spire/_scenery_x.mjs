// Roster
// sw_spine · Buttress finial · 28x66 · a pinnacle on a wall shoe
// sw_nails · Empty hooks · 49x19 · iron retainers on the picture rail
// sw_louver · Storm shutter · 35x63 · high vent with sloping slats
// sw_seal · Door head · 65x29 · paired spikes at the corners of a lintel
// sc_circlet · Vigil ring · 58x60 · iron chandelier with wax stubs
// sc_cage · Cage lantern · 26x64 · black glass behind a wire guard
// sc_swag · Swag · 67x42 · deep velvet caught at three points
// sc_boss · Pendant · 38x61 · a tear of stone below carved horns
// sc_hook · Dropped hook · 25x64 · torn from the grille
// sc_smoke · Suspended censer · 34x72 · pierced bowl with three chains
import { prop } from './_scenery_kit2.mjs';

export const ITEMS = [
  prop('sw_spine', 'Buttress finial — a pinnacle on a wall shoe', 28, 66, 'wall', ({ shard, slab, boss }) => {
    shard(14, 3, 8, 51);
    slab(4, 50, 20, 12);
    boss(14, 53, 7);
  }),

  prop('sw_nails', 'Empty hooks — iron retainers on the picture rail', 49, 19, 'wall', ({ box, J, each, rim, I, pin }) => {
    box(3, 4, 43, 7, J);
    each(3, (i) => {
      rim(10 + i * 14, 11, 5, I, 2, -0.2, 4);
      pin(10 + i * 14, 7);
    });
  }),

  prop('sw_louver', 'Storm shutter — high vent with sloping slats', 35, 63, 'wall', ({ lancet, J, D, each, box }) => {
    lancet(17, 5, 12, 55, J, D);
    each(5, (i) => box(7, 26 + i * 6, 21, 5, J));
  }),

  prop('sw_seal', 'Door head — paired spikes at the corners of a lintel', 65, 29, 'wall', ({ slab, each, thorn, boss }) => {
    slab(4, 9, 57, 12);
    each(2, (i) => thorn(32, 18, 8 + i * 48, 7));
    boss(32, 14, 12);
  }),

  prop(
    'sc_circlet',
    'Vigil ring — iron chandelier with wax stubs',
    58,
    60,
    'ceil',
    ({ chain, each, rod, J, box, I, line, D, E, turn }) => {
      chain(29, 0, 18);
      each(2, (i) => rod(29, 18, 8 + i * 42, 44, 3, J));
      box(4, 42, 50, 7, I);
      each(4, (i) => {
        let x = 9 + 13 * i,
          y = 27 + (i % 3) * 3;
        line(x, y - 3, x, y + 1, D[0]);
        box(x - 2, y, 5, 39 - y, E.wax, 0);
        turn(x, 38, I, [0, 6, 3, 5, 6, 2]);
      });
      turn(29, 46, J, [0, 8, 11, 1]);
    },
  ),

  prop('sc_cage', 'Cage lantern — black glass behind a wire guard', 26, 64, 'ceil', ({ chain, lantern, I, V, each, box }) => {
    chain(13, 0, 35);
    lantern(13, 36, false, I, V);
    each(3, (i) => box(7 + i * 5, 41, 3, 16, I));
  }),

  prop('sc_swag', 'Swag — deep velvet caught at three points', 67, 42, 'ceil', ({ each, rim, L, ball, J, boss }) => {
    each(2, (i) => {
      let x = 18 + i * 31;
      each(4, (j) => rim(x, 8, 15 + j * 2, L, 4, 0.38, 2.77, (j % 2) + 1));
      ball(x, 31, 4, J);
    });
    each(3, (i) => boss(5 + i * 28, 7, 6));
  }),

  prop('sc_boss', 'Pendant — a tear of stone below carved horns', 38, 61, 'ceil', ({ turn, J, boss }) => {
    turn(19, 0, J, [0, 16, 8, 16, 28, 6, 39, 7, 44, 9, 58, 0]);
    boss(19, 20, 15);
  }),

  prop('sc_hook', 'Dropped hook — torn from the grille', 25, 64, 'ceil', ({ chain, rim, I, pin }) => {
    chain(11, 0, 44);
    rim(12, 50, 9, I, 4, -0.3, 4.78);
    pin(11, 42);
  }),

  prop(
    'sc_smoke',
    'Suspended censer — pierced bowl with three chains',
    34,
    72,
    'ceil',
    ({ chain, each, rod, I, turn, J, disc, D, box }) => {
      chain(17, 0, 20);
      each(2, (i) => rod(17, 19, 5 + i * 24, 51, 2, I));
      turn(17, 34, J, [0, 3, 14, 12, 18, 14, 28, 6, 34, 2]);
      each(5, (i) => disc(9 + i * 4, 48, 1, D[0]));
      box(4, 51, 27, 4, I);
    },
  ),
];
