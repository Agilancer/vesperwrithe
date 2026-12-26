// The Hanging Gardens of Phobos, laid out whole by hand (its plan too: `layGardens`) and painted whole at the bake
// (tools/art/phobos/gardens.mjs, tools/bake_rooms.mjs). A duke of the Row wanted a garden nobody could walk into, so it was
// hung: lawn by lawn, on chains, under the crag the Rookeries stand on, with the whole city's lamps for a floor. The duke is
// dead, the gardener is not, and it is all still watered. Its beds (src/gins.js: `bed`) go toward the end he stands at, and
// keep going: he walks them out as a child does a swing.
// In by the flap in the Row's cellar, through the Potting Loft. East along the Long Border to the Topiary Green, or down
// from the middle of it to the Great Fountain, five basins on one chain, that every way in the gardens comes back to. From
// the Green down through the Orangery's roof or over the Kite Green; the Weeping Walk and the Lily Pools run home under it
// all to the Water Lift, which comes up in the Pest House. Under the fountain, the Clover Bed, and what the gardener wore.
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks, GATES } from '../castle.js';
import { kit } from '../areakit.js';
import { gardenSky } from '../nightsky.js';

const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); };
// (these as in src/areas/rookeries.js)
const slab = (K, y, x0 = 1, x1 = K.W - 2) => K.solid(x0, y, x1, y + 1);
const well = (K, y, x0, x1) => K.air(x0, y, x1, y + 1).plat(x0, x1, y);
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);
const prize = (r, K, x, y) => (r.prize === 'arms' ? K.ent('chest', x, y, { item: 'arms', id: r.id }) : K.ent('vessel', x - 0.5, y, { what: r.prize, id: r.id }));
const grille = (r, x, o) => { r.bars.push({ x0: x, y0: 18, x1: x, y1: 22, ...o }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + x] = 1; };

// The plan (src/phobos.js calls it once the city's districts stand). Map cells x -34..-24, y 9..13, under the Rookeries.
// Rooms are made in this order, so their names do not move.
export function layGardens({ A, room, join }) {
  const loft = room(-32, 9, 2, 1), border = room(-30, 9, 3, 1), green = room(-27, 9, 3, 1), font = room(-30, 10, 3, 3), orange = room(-27, 10, 2, 2);          // 1 2 3 4 5
  const shaft = room(-33, 9, 1, 4), pools = room(-32, 12, 2, 1), kites = room(-25, 10, 2, 3), walk = room(-27, 12, 2, 1), doves = room(-32, 10, 2, 2);          // 6 7 8 9 a
  const save = room(-34, 9, 1, 1, 'save', { side: 'E' }), warp = room(-34, 10, 1, 1, 'warp', { side: 'E' }), clover = room(-30, 13, 2, 1);                      // b c d
  const s1 = room(-34, 11, 1, 1, 'secret', { side: 'E', gate: 'slide', prize: 'life' }), s2 = room(-24, 9, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'mana' });   // e f
  loft.hub = true; Object.assign(A, { approach: font, warp, vest: loft });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o), cellar = { id: 'rookeries_c' }, pest = { id: 'rookeries_4' };
  J(cellar, -31, 8, loft, -31, 9, { hx: 22 }); J(pest, -33, 8, shaft, -33, 9, { hx: 6 });
  J(loft, -31, 9, border, -30, 9); J(border, -28, 9, green, -27, 9); J(border, -29, 9, font, -29, 10, { hx: 8 }); J(loft, -32, 9, doves, -32, 10, { hx: 30 });
  J(green, -26, 9, orange, -26, 10, { hx: 17 }); J(green, -25, 9, kites, -25, 10, { hx: 24 }); J(font, -28, 10, orange, -27, 10); J(orange, -26, 11, kites, -25, 11);
  J(kites, -25, 12, walk, -26, 12); J(walk, -27, 12, font, -28, 12); J(font, -30, 11, doves, -31, 11); J(font, -30, 12, pools, -31, 12); J(font, -30, 12, clover, -30, 13, { hx: 26 });
  J(pools, -32, 12, shaft, -33, 12); J(doves, -32, 10, shaft, -33, 10); J(loft, -32, 9, shaft, -33, 9); J(shaft, -33, 9, save, -34, 9); J(shaft, -33, 10, warp, -34, 10); J(shaft, -33, 11, s1, -34, 11); J(green, -25, 9, s2, -24, 9);
}

const ROOM = {
  // The Potting Loft: bolted up under the Row's cellar. The first bed hangs over a sound floor, and what is on the shelf
  // past it is out of any leap but one off a bed that has been walked out.
  gardens_1(r, K) {
    r.wsky = gardenSky({ moon: { fx: 0.8, y: 96 } });
    K.air(1, 2, 78, 22); flight(K, 45, 22, 21, 1); lip(K, 66, 67);
    K.plat(30, 33, 16);
    K.candles(23, 21, 58); K.ent('chest', 32, 16, { item: 'gold', id: r.id });
    K.ent('sign', 41, 23, { text: 'THE BEDS GO THE WAY YOU LEAN. WALK ONE TO AND FRO AND IT GOES FARTHER EACH TIME. LEAP AT THE END OF ITS SWING.' });
  },
  // The Long Border: three moored lawns under the crag and nothing between them but beds. The trap in the middle one is
  // the way down to the fountain; the arbour over the gap keeps what fell off a lady.
  gardens_2(r, K) {
    r.outdoor = true; r.wsky = gardenSky({ moon: { fx: 0.3, y: 118 } }); K.air(1, 2, 118, 24);
    slab(K, 23, 1, 21); slab(K, 23, 40, 72); slab(K, 23, 99, 118);
    K.plat(66, 73, 19).plat(87, 90, 13);
    K.candles(23, 6, 67, 112); K.ent('sign', 11, 23, { text: 'THE LONG BORDER. KEEP TO THE BEDS. THERE IS NO PATH.' }).ent('chest', 88, 13, { item: 'gold', id: r.id });
  },
  // The Topiary Green: the one wide lawn, moored to the rock itself. The duke's beasts stand on it in yew, and one of them
  // walks. Over them, by hedge tops and beds, the high way to the chest.
  gardens_3(r, K) {
    r.outdoor = true; r.wsky = gardenSky({ moon: { fx: 0.62, y: 104 } }); K.air(1, 2, 118, 22); K.air(35, 23, 46, 24);
    K.solid(13, 21, 18, 22).solid(26, 20, 30, 22).solid(71, 20, 76, 22);
    K.plat(88, 92, 13);
    K.candles(23, 8, 52, 114); K.ent('chest', 90, 13, { item: 'arms', id: r.id }).ent('sign', 8, 23, { text: 'THE TOPIARY GREEN. HIS GRACE ASKS THAT YOU DO NOT FEED THE BEASTS.' });
  },
  // The Great Fountain: five basins on one chain, the water going down from each into the next. In at its head from the
  // Border, down the gardener's stair by two terraces to the lawn round its foot; or basin to basin, over beds, to the
  // Orangery's door and the chest on the far terrace. Nobody falls out of this one: the lowest lawn is under it all.
  gardens_4(r, K) {
    r.outdoor = true; r.wsky = gardenSky({ moon: { fx: 0.5, y: 86 }, up: 30 }); K.air(1, 0, 118, 72).solid(40, 0, 47, 1).solid(54, 0, 60, 1);
    slab(K, 23, 1, 37); slab(K, 48, 1, 38); slab(K, 23, 101, 118); slab(K, 40, 104, 118);
    flight(K, 31, 22, 21, 1); lip(K, 52, 53); well(K, 23, 13, 19); flight(K, 36, 47, 25, -1); well(K, 48, 13, 19); flight(K, 36, 72, 25, -1);
    K.plat(68, 76, 13).plat(78, 80, 17).plat(65, 79, 23).plat(61, 83, 35).plat(57, 87, 50);
    K.solid(39, 60, 46, 60).solid(39, 61, 39, 65).solid(46, 61, 46, 65).plat(40, 45, 65);   // (an old dove-hutch slung over the lawn, open under: a man gets up into it off somebody's head, with the Springheel Irons on)
    r.liquids.push({ kind: 'water', x0: 55, x1: 89, y0: 73, y1: 73, wade: true });
    K.air(55, 73, 89, 73);
    K.candles(23, 5, 108); K.candles(48, 5, 26); K.candles(73, 8, 48, 100); K.candles(40, 116);
    K.ent('chest', 112, 40, { item: 'arms', id: r.id }).ent('chest', 72, 13, { item: 'gold', id: r.id + ':cup' }).ent('chest', 43, 65, { item: 'arms', id: r.id + ':hutch', far: 1 }).ent('sign', 33, 73, { text: 'THE GREAT FOUNTAIN. TWELVE MEN DIED HANGING IT. HIS GRACE HAD THEM PUT IN THE ROSES.' });
  },
  // The Orangery: a house of glass on six chains, warm as breath. Oranges in tubs above, what does not like the light below.
  gardens_5(r, K) {
    r.wsky = gardenSky({ moon: { fx: 0.4, y: 90 }, up: 20 });
    K.air(1, 2, 78, 47); slab(K, 23); flight(K, 40, 22, 21, 1); lip(K, 61, 62); well(K, 23, 21, 27); flight(K, 44, 47, 25, -1); K.air(64, 23, 73, 24);   // (a bay of the upper floor came down; what is hung there now is a bed)
    K.plat(56, 64, 44).plat(4, 11, 44);
    K.candles(23, 7, 50); K.candles(48, 8, 74); K.ent('chest', 76, 23, { item: 'gold', id: r.id }).ent('chest', 7, 44, { item: 'gold', id: r.id + ':low' });
  },
  // The Water Lift: the shaft every can of it came down by. Four landings and a stair between them, and the lift itself,
  // which still works, up the side of it to the still-room under the Pest House.
  gardens_6(r, K) {
    r.wsky = gardenSky({ moon: { fx: 0.24, y: 80 }, up: 10 });
    K.air(1, 2, 38, 97); for (const y of [23, 48, 73]) { slab(K, y); K.air(31, y, 34, y + 1); well(K, y, 10, 16); flight(K, 5, y + 24, 12, 1); K.plat(17, 22, y + 13); flight(K, 21, y + 12, 13, -1); }
    flight(K, 28, 22, 21, -1); lip(K, 6, 7); K.air(31, 98, 34, 98);   // (the lift goes down into its own sill)
    K.candles(23, 25); K.candles(48, 24); K.candles(73, 25); K.candles(98, 24); K.ent('sign', 27, 98, { text: 'THE WATER LIFT. STAND ON IT AND IT GOES UP.' });
  },
  // The Lily Pools: great shallow pans of water slung end to end, and the little hump bridge that everybody was painted on.
  gardens_7(r, K) {
    r.outdoor = true; r.wsky = gardenSky({ moon: { fx: 0.56, y: 120 } }); K.air(1, 0, 78, 24);
    slab(K, 23, 1, 12); K.solid(29, 21, 51, 23); slab(K, 23, 67, 78);
    flight(K, 31, 20, 5, 1); K.plat(36, 44, 16); flight(K, 49, 20, 5, -1);
    K.candles(23, 6, 73); K.ent('chest', 40, 21, { item: 'gold', id: r.id });
  },
  // The Kite Green: where the ladies flew them. Three lawns down one side with the stair between, the kite masts down the
  // other, and all the wind there is; the knights who fly here now do it for wages.
  gardens_8(r, K) {
    r.outdoor = true; r.wsky = gardenSky({ moon: { fx: 0.68, y: 92 }, up: 24 }); K.air(1, 0, 78, 72).solid(1, 0, 23, 1).solid(30, 0, 36, 1);
    slab(K, 23, 1, 36); slab(K, 48, 1, 38); slab(K, 34, 66, 78); slab(K, 58, 63, 78);
    flight(K, 7, 22, 21, 1); lip(K, 28, 29); well(K, 23, 12, 18); flight(K, 35, 47, 25, -1); well(K, 48, 26, 32); flight(K, 8, 72, 25, 1);
    K.plat(51, 56, 19);
    K.candles(23, 4, 32); K.candles(48, 5, 21); K.candles(73, 3, 44, 74); K.ent('chest', 55, 19, { item: 'gold', id: r.id }).ent('chest', 75, 34, { item: 'arms', id: r.id + ':mast' });
  },
  // The Weeping Walk: willows down both sides of a path that is mostly not there, and the wind that comes under the crag.
  gardens_9(r, K) {
    r.outdoor = true; r.wsky = gardenSky({ moon: { fx: 0.36, y: 110 } }); K.air(1, 0, 78, 24);
    slab(K, 23, 1, 15); slab(K, 23, 31, 46); slab(K, 23, 64, 78);
    K.candles(23, 7, 39, 72);
  },
  // The Dovecote: a round house of nest holes, two storeys and a ladder of perches. The birds are fat, and fond of him.
  gardens_a(r, K) {
    r.wsky = gardenSky({ moon: { fx: 0.7, y: 84 }, up: 14 });
    K.air(1, 2, 78, 47); slab(K, 23); flight(K, 13, 22, 21, 1); lip(K, 34, 35); well(K, 23, 50, 56); flight(K, 33, 47, 25, 1);
    K.plat(62, 72, 19).plat(62, 72, 44).plat(4, 12, 44).plat(8, 18, 40);
    K.candles(23, 44, 74); K.candles(48, 24, 60); K.ent('chest', 12, 40, { item: 'gold', id: r.id }).ent('chest', 69, 19, { item: 'gold', id: r.id + ':loft' });
  },
  // The Clover Bed: the lowest thing in Phobos, a stair and four beds under the fountain, and nothing under them but lamps. No
  // one to fight. The last leap is longer than a man's and goes up, and wants a bed walked all the way out; the way home is down.
  gardens_d(r, K) {
    r.outdoor = true; r.wsky = gardenSky({ moon: { fx: 0.74, y: 74 }, up: 60, low: 1 }); K.air(1, 0, 78, 24).solid(1, 0, 25, 1).solid(32, 0, 40, 1);
    slab(K, 23, 1, 16); slab(K, 19, 62, 78); flight(K, 9, 22, 21, 1); lip(K, 30, 31);
    K.candles(23, 4); K.candles(19, 69, 77); K.ent('relic', 73, 19, { abil: 'ph_spring', id: r.id });
  },
};

export function buildGardens(r, inside) {
  const f = ROOM[r.id], K = kit(r);
  if (f) return open(r, () => f(r, K));
  inside(r); r.noPlate = true; r.wsky = gardenSky({ moon: { fx: 0.5, y: 90 }, up: 10 });
}
