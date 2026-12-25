// The Drowned Quarter, laid out whole by hand (its plan too: `laySunken`) and painted whole at the bake, twice over, dry and
// drowned (tools/art/phobos/sunken.mjs, tools/bake_rooms.mjs). Velscour wanted deep water at the Tanners' quay for his barges,
// so he had the river gates shut, and the lowest quarter of the city went under in one night with its lamps lit. They built
// vaults on piers over it and called that the ground. The lamps are still lit. It has one water, at one height, in every
// room (src/tide.js): high, or gone out, as he sets it himself at a sluice wheel.
// In by a trap in the Tanners' rest, down the Water Stair. West along Lamplighters' Row, by its roofs or its street, to the
// Market Cross, that every way comes back to; past it the Sluice House and the wheel. With the tide out the lower doors open:
// the Weigh House, the cellars, and the Race, that carries him east under it all to the Diving-Bell Works. From there back by
// the Long Dark to the cobbler's, whose irons he came for, and up a warm spring into the Market. East of the Water Stair the
// Playhouse and the Drowned Clock, whose shaft comes up in the Watch's back stair, and the Dukes' Boathouse, whose stair does in the Grotto.
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Whether he has the breath for it: node tools/check_tide.mjs.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { flood, lineOf } from '../tidelaw.js';

const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); };
// (these as in src/areas/gardens.js)
const slab = (K, y, x0 = 1, x1 = K.W - 2) => K.solid(x0, y, x1, y + 1);
const well = (K, y, x0, x1) => K.air(x0, y, x1, y + 1).plat(x0, x1, y);
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);
const gold = (r, K, x, y, n = '') => K.ent('chest', x, y, { item: 'gold', id: r.id + (n && ':' + n) });
// a copper bell of air on its gallows over the floor at row y, five tiles wide, its lip at his chin: r.air tells the painter where they hang
const hood = (x, y) => [x, y - 7, x + 4, y - 4];
const wet = (r, hoods = [], vaults = []) => { r.hoods = hoods; r.vaults = vaults; return flood(r, [...hoods.map(([x, y]) => hood(x, y)), ...vaults]); };

// The plan (src/phobos.js calls it once the city's districts stand). Map cells x -28..-10, y 13..17, under the Tanners' Steps.
// Rooms are made in this order, so their names do not move.
export function laySunken({ A, room, join }) {
  const stair = room(-19, 14, 2, 1), row = room(-22, 14, 3, 2), cross = room(-25, 14, 3, 3), sluice = room(-27, 13, 2, 2), weigh = room(-27, 15, 2, 2);      // 1 2 3 4 5
  const play = room(-17, 14, 2, 2), inn = room(-19, 15, 2, 1), race = room(-22, 16, 4, 1), works = room(-18, 16, 3, 2), clock = room(-15, 14, 2, 4);             // 6 7 8 9 a
  const boats = room(-13, 13, 3, 2), dark = room(-22, 17, 4, 1), last = room(-24, 17, 2, 1);                                                                     // b c d
  const save = room(-28, 13, 1, 1, 'save', { side: 'E' }), warp = room(-10, 13, 1, 1, 'warp', { side: 'W' });                                                    // e f
  const s1 = room(-28, 14, 1, 1, 'secret', { side: 'E', gate: 'slide', prize: 'life' }), s2 = room(-10, 14, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'mana' });   // g h
  stair.hub = true; Object.assign(A, { approach: cross, warp, vest: stair });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o), rest = { id: 'tanners_b' }, watch = { id: 'tanners_c' }, walk = { id: 'gardens_9' }, grotto = { id: 'dukesrow_f' };
  J(rest, -18, 13, stair, -18, 14, { hx: 22 }); J(walk, -26, 12, sluice, -26, 13, { hx: 25 }); J(watch, -14, 13, clock, -14, 14, { hx: 24 }); J(grotto, -11, 12, boats, -11, 13, { hx: 8 });
  J(stair, -19, 14, row, -20, 14); J(stair, -18, 14, play, -17, 14); J(row, -22, 14, cross, -23, 14); J(row, -20, 15, inn, -19, 15); J(row, -22, 15, cross, -23, 15);
  J(cross, -25, 14, sluice, -26, 14); J(cross, -25, 15, weigh, -26, 15); J(cross, -25, 16, weigh, -26, 16); J(cross, -23, 16, race, -22, 16); J(cross, -24, 16, last, -24, 17, { hx: 17 });
  J(sluice, -27, 14, weigh, -27, 15, { hx: 10 }); J(sluice, -27, 13, save, -28, 13); J(sluice, -27, 14, s1, -28, 14);
  J(inn, -18, 15, play, -17, 15); J(play, -16, 14, clock, -15, 14); J(play, -16, 15, works, -16, 16, { hx: 20 });
  J(race, -19, 16, works, -18, 16); J(works, -18, 17, dark, -19, 17); J(works, -16, 16, clock, -15, 16); J(dark, -22, 17, last, -23, 17);
  J(clock, -14, 14, boats, -13, 14); J(boats, -11, 13, warp, -10, 13); J(boats, -11, 14, s2, -10, 14);
}

const ROOM = {
  // The Water Stair: the way down goes on down. The street under it is dry one half of the day. There is a chest on the roof at the west end, and open water all the way to it:
  // he sees it as he comes in, and gets to it going out, with the cobbler's irons on.
  sunken_1(r, K) {
    K.air(1, 2, 78, 22); flight(K, 45, 22, 21, 1); lip(K, 66, 67); wet(r, [[13, 23]]);
    flight(K, 20, 22, 15, 1); K.plat(35, 43, 8).plat(2, 9, 8);
    K.candles(8, 36, 8); K.ent('chest', 4, 8, { item: 'arms', id: r.id + ':far', far: 1 }); K.ent('chest', 41, 8, { item: 'gold', id: r.id });
    K.ent('sign', 43, 23, { text: 'THE WATER STAIR. MIND THE STEP. THERE ARE STILL SOME.' });
  },
  // Lamplighters' Row: the street they lit first and lost first. Over it by the roofs, along it by the lamps, or under it
  // through the cellars, whose vaults kept what air they had.
  sunken_2(r, K) {
    K.air(1, 2, 118, 22); K.air(1, 25, 118, 47);
    flight(K, 110, 22, 15, -1); K.plat(88, 95, 8).plat(69, 77, 7).plat(49, 63, 7).plat(28, 38, 8); flight(K, 13, 22, 15, 1);
    well(K, 23, 60, 66); flight(K, 43, 47, 25, 1);
    for (const x of [18, 36, 76, 96]) K.solid(x, 25, x + 2, 43);
    wet(r, [[45, 23], [78, 23]], [[21, 25, 35, 43], [79, 25, 95, 43]]);
    K.candles(7, 51); K.candles(8, 36, 90); K.ent('chest', 60, 7, { item: 'arms', id: r.id }); gold(r, K, 88, 48);
  },
  // The Market Cross: three floors of one market, one under another as they sank and were built over. A cross of stone in the
  // middle of the top one with the one stair up over its roof, the fish hall under it, and at the foot of all the old steps, that no tide uncovers.
  sunken_3(r, K) {
    K.air(1, 2, 118, 22); K.air(1, 25, 118, 47); K.air(1, 50, 118, 72);
    K.plat(83, 95, 8).plat(47, 71, 7).plat(24, 36, 8); flight(K, 32, 22, 15, 1);
    K.solid(50, 22, 69, 22).solid(52, 21, 67, 21); K.up(49, 22, 1).up(51, 21, 1).down(70, 22, 1).down(68, 21, 1);
    well(K, 23, 88, 94); flight(K, 71, 47, 25, 1); well(K, 48, 24, 30); flight(K, 47, 72, 25, -1);
    K.solid(36, 25, 38, 43).solid(52, 25, 54, 43).solid(62, 50, 64, 68).solid(92, 50, 94, 68);
    wet(r, [[43, 23], [76, 23], [44, 48], [8, 73]], [[65, 50, 91, 68]]);
    K.candles(7, 54, 65); gold(r, K, 27, 8, 'west'); gold(r, K, 92, 8, 'east'); K.ent('chest', 60, 7, { item: 'gold', id: r.id }); gold(r, K, 104, 73, 'foot');
    K.ent('sign', 46, 73, { text: 'FISH, FRESH. THE FISH HAVE SINCE COMPLAINED OF THE WORD ORDER.' });
  },
  // The Sluice House: the wheel that shut the river gates, over the race that turned it. Nobody had thought to turn it back.
  sunken_4(r, K) {
    K.air(1, 2, 78, 22); K.air(1, 25, 78, 47); flight(K, 48, 22, 21, 1); lip(K, 69, 70);
    K.air(20, 23, 34, 24); well(K, 23, 39, 45); flight(K, 62, 47, 25, -1);
    wet(r, [[68, 48], [14, 48]]);
    K.candles(23, 5, 18, 74); gold(r, K, 74, 23);
    K.ent('sign', 9, 23, { text: 'BY HIS ORDER THIS GATE STAYS SHUT. HE HAS BEEN TOLD WHAT IS BEHIND IT. HE SAID, GOOD.' });
  },
  // The Weigh House: everything that came into the market crossed these scales, and paid. With the tide out the pans hang over the water, and the loft over them.
  sunken_5(r, K) {
    K.air(1, 2, 78, 22); K.air(1, 25, 78, 47); flight(K, 32, 22, 21, -1); lip(K, 10, 11);
    well(K, 23, 60, 66); flight(K, 43, 47, 25, 1); flight(K, 39, 22, 9, 1); K.plat(48, 49, 14).plat(66, 77, 9);
    K.solid(28, 25, 30, 43);
    wet(r, [[33, 23], [70, 48]], [[1, 25, 27, 43]]);
    K.candles(9, 76); K.ent('chest', 73, 9, { item: 'arms', id: r.id }); gold(r, K, 8, 48);
  },
  // The Playhouse: it went down in the third act. The stage, the pit, two tiers of boxes, and a chandelier that is still up.
  sunken_6(r, K) {
    K.air(1, 2, 78, 47); slab(K, 23, 1, 27); slab(K, 23, 57, 78); well(K, 23, 13, 19); flight(K, 36, 47, 25, -1);
    K.solid(48, 40, 78, 41); flight(K, 40, 47, 8, 1); flight(K, 54, 39, 17, 1); well(K, 23, 63, 69); well(K, 40, 70, 76);
    flight(K, 74, 22, 15, -1); K.plat(47, 59, 8);
    wet(r, [[20, 48], [58, 23]]);
    K.candles(8, 57); K.ent('chest', 50, 8, { item: 'gold', id: r.id }); gold(r, K, 75, 48, 'trap');
    K.ent('sign', 8, 23, { text: 'TONIGHT AND EVERY NIGHT: THE FLOOD. A PLAY. BRING A COAT.' });
  },
  // The Dry Dog: the one house in the quarter whose doors were lower than its ceiling. The air is close, but it is air.
  sunken_7(r, K) {
    K.air(1, 3, 78, 22); K.solid(8, 21, 71, 22); K.up(6, 22, 2).down(72, 21, 2);
    wet(r, [], [[1, 3, 78, 18]]);
    K.candles(21, 14, 40, 66); K.ent('chest', 58, 21, { item: 'gold', id: r.id });
  },
  // The Mill Race: four mills stood on it. It runs down to the Works when the tide goes out, and back up to the market when it comes in; at the mouth of it nobody walks against it.
  sunken_8(r, K) {
    K.air(1, 3, 158, 22); K.solid(28, 20, 34, 22).solid(60, 19, 64, 22).solid(94, 20, 101, 22).solid(128, 19, 132, 22).solid(60, 3, 64, 11).solid(128, 3, 132, 11);
    wet(r, [[48, 23], [112, 23]]);
    gold(r, K, 97, 20);
  },
  // The Diving-Bell Works: where the salvors went down from, for the first year, until what they were bringing up asked them to stop.
  sunken_9(r, K) {
    K.air(1, 2, 118, 47); slab(K, 23, 1, 37); slab(K, 23, 80, 118); flight(K, 83, 22, 21, 1); lip(K, 104, 105);
    well(K, 23, 108, 114); flight(K, 91, 47, 25, 1); well(K, 23, 27, 33); flight(K, 10, 47, 25, 1); K.plat(52, 64, 19); K.solid(5, 25, 7, 43);
    wet(r, [[14, 23], [56, 19], [106, 23], [36, 48], [64, 48], [84, 48]]);
    K.ent('chest', 62, 19, { item: 'arms', id: r.id });
    K.ent('sign', 20, 48, { text: 'THE LONG DARK. SHUT AT HIGH WATER, OPEN AT LOW. THE BELL WAITS AT EITHER END. IT IS THE ONLY ONE HERE THAT DOES.' });
  },
  // The Drowned Clock: its works stand in four floors of one tower, and the warm spring that came up through the lowest turns them still.
  sunken_a(r, K) {
    K.air(1, 2, 78, 22); K.air(1, 25, 78, 47); K.air(1, 50, 78, 72); K.air(1, 75, 78, 97); flight(K, 47, 22, 21, 1); lip(K, 68, 69);
    K.air(37, 23, 41, 74); well(K, 23, 8, 14); flight(K, 31, 47, 25, -1); well(K, 48, 62, 68); flight(K, 45, 72, 25, 1); well(K, 73, 8, 14); flight(K, 31, 97, 25, -1);
    K.plat(18, 31, 8);
    wet(r, [[20, 23], [56, 48], [54, 73], [60, 98]]);
    K.candles(8, 22); K.ent('chest', 20, 8, { item: 'gold', id: r.id }).ent('chest', 74, 98, { item: 'arms', id: r.id + ':foot' });
  },
  // The Dukes' Boathouse: six pleasure boats and no pleasure. They lie on the slip when the tide is out, and lift when it is in.
  sunken_b(r, K) {
    K.air(1, 2, 118, 47); slab(K, 23, 62, 118); flight(K, 71, 22, 21, 1); lip(K, 92, 93); well(K, 23, 104, 110); flight(K, 87, 47, 25, 1);
    K.plat(2, 12, 30).plat(43, 57, 29);
    wet(r, [[60, 48], [28, 48]]);
    K.candles(23, 66, 100); K.candles(30, 4); K.ent('chest', 8, 30, { item: 'arms', id: r.id }); gold(r, K, 50, 29);
  },
  // The Long Dark: the old sewer, the longest way in the quarter and the only one with no air in it. The salvors ran a bell down it on a rail. It still goes.
  sunken_c(r, K) {
    r.dark = true; K.air(1, 3, 158, 22); K.solid(38, 21, 44, 22).solid(76, 20, 82, 22).solid(116, 21, 122, 22);
    wet(r, [[4, 23], [150, 23]]);
    gold(r, K, 79, 20);
  },
  // The cobbler's: a shop with a light in the window, in a street at the bottom of a river. In the window, a pair of boots.
  sunken_d(r, K) {
    K.air(1, 2, 78, 22); flight(K, 39, 22, 21, -1); lip(K, 17, 18); K.solid(52, 2, 53, 18); K.solid(58, 21, 73, 22); K.up(56, 22, 2).down(74, 21, 2);
    wet(r, [[44, 23]], [[54, 2, 78, 18]]);
    K.candles(21, 60); K.ent('relic', 66, 21, { abil: 'ph_skim', id: r.id });
  },
};

export function buildSunken(r, inside) {
  const f = ROOM[r.id], K = kit(r);
  if (f) return open(r, () => f(r, K));
  inside(r); r.noPlate = true; if (lineOf(r, 0) < r.h) flood(r);
}
