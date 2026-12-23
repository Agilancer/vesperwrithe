// The Marble Cloister, room by room: the white cloister of the castle's canons, on the shoulder of the hill under the Keep.
// The castle's plan (src/castle.js) fixes where each room is and what it joins; this lays out what is in it. He comes in from
// the hall's gallery along the Cloister Walk to the Fountain House, the hub, and goes round it: down the stair of the saints
// to the well shaft and the sunken garden, up through the garth to its pergola and the long gallery, up the bell stair to the
// leads and the chapter house (whose stair comes back down to the fountain), and by the campanile to the Warden's stair and
// his court. Every way up is a stair that runs on through the vault into the next room's floor. Every room but the Warden's
// own is painted whole at the bake (tools/art/castle/cloister.mjs, tools/bake_rooms.mjs): what is here is where he walks and
// what waits there. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { T, TILE } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { garthSky } from '../nightsky.js';

// the night over the garth, seen through the openings of a room that has a roof, or from under the open sky
const over = (r, o) => { r.wsky = garthSky(o); }, night = (r, o) => { r.outdoor = true; r.wsky = garthSky(o); };
// the room laid out by hand; its doorways read as doorways (src/rooms.js flightAt) while its stairs are planned, then cut
const open = (r, f) => {
  shellOf(r); r.noPlate = true;
  r.trialDoors = () => r.links.filter((l) => l.dir === 'W' || l.dir === 'E').map((l) => { const y = l.j * 25 + l.f, x = l.dir === 'W' ? 0 : r.w - 1; return { x: x * TILE, y: (y - 4) * TILE, w: TILE, h: 4 * TILE, trial: true }; });
  f(); delete r.trialDoors; cutLinks(r); if (!r.wsky) over(r, {});
};
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// a flight of n steps from its foot at (x, y), climbing toward d; the lip in a hatch over its head
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);
// a stair that turns once, from the floor of row 23 to the hatch six wide from hx: up to a landing, and back over itself toward d
const turn = (K, hx, d) => { if (d < 0) { flight(K, hx, 22, 11, 1); K.plat(hx + 11, hx + 14, 12); flight(K, hx + 11, 11, 10, -1); lip(K, hx, hx + 1); } else { flight(K, hx + 5, 22, 11, -1); K.plat(hx - 9, hx - 6, 12); flight(K, hx - 6, 11, 10, 1); lip(K, hx + 4, hx + 5); } return K; };
// a deck on row y from x0 to x1, run by run (a flight's head in it parts it)
const deck = (r, K, x0, x1, y) => { let a = null; for (let x = x0; x <= x1 + 1; x++) { const air = x <= x1 && r.at(x, y) === T.AIR; if (air && a === null) a = x; if (!air && a !== null) { K.plat(a, x - 1, y); a = null; } } };
// a channel of water across a walk, one step down into it and one out
const water = (r, x0, x1, y) => (r.liquids = r.liquids || []).push({ kind: 'water', wade: true, x0, x1, y0: y, y1: y, look: 'woods' });
// where the paving is gone: `fallen` right through (he is set back on the last floor he stood on: the painter shows the dark under it), `sunk` one step
// down, dry or with water standing in it, a wall of broken flags either side of it that he has to jump
const fallen = (r, K, ...runs) => { for (const [x0, x1] of runs) { K.air(x0, r.h - 4, x1, r.h - 1); (r.pits = r.pits || []).push([x0 * TILE, (x1 + 1) * TILE]); } };
const sunk = (r, K, x0, x1, wet) => { K.air(x0, 23, x1, 23); if (wet) water(r, x0, x1, 23); };

const ROOM = {
  // The Cloister Walk: the way in from the hall's gallery. A vaulted walk, its middle bays fallen in and open to the moon.
  // Where the vault came down it broke the floor: a way only fallen through, into the tomb below, and three breaks in the
  // paving, a dry one first with nobody by it, then one either side of the heap with the rain standing in it. On what still
  // stands of the broken vault, a chest: two short hoists of the masons' go up to it, their scaffold between them.
  cloister_0(r, K) {
    over(r, { fx: 0.52, y: 74 }); K.air(1, 2, 44, 22).air(45, 0, 75, 22).air(76, 2, 118, 22);
    K.up(47, 22, 3).solid(50, 20, 56, 22).down(57, 20, 3);          // the mound of the fall
    K.plat(60, 62, 16).plat(66, 77, 12).plat(81, 86, 17);            // the stump of a pier; the haunch of the vault, still sprung from the east wall; the masons' scaffold
    sunk(r, K, 25, 27); sunk(r, K, 42, 45, 1); sunk(r, K, 71, 74, 1);
    K.candles(23, 7, 20, 95, 106);
    K.ent('chest', 69, 12, { item: 'gold', id: r.id });
    K.foe('squire', 53, 20);
  },
  // SET PIECE, the hub. The Fountain House: the canons' lavatorium, a basin of three bowls under a star vault, open to the
  // garth on every side. The stair of the saints comes up out of the floor by the west door; the chapter house's stair goes
  // up over the reading bay at the east end. The pavement about the bowls has sunk and the water has run out over it: he goes
  // over dry on the bowls themselves, a low one and the great one, or wades. A stone cherub drifts over the water, alone.
  cloister_1(r, K) {
    over(r, { fx: 0.3, y: 70 }); K.air(1, 2, 78, 22); flight(K, 40, 22, 21, 1); lip(K, 61, 62);
    sunk(r, K, 23, 37, 1); K.plat(26, 27, 21).plat(32, 34, 19);      // the drowned pavement; the lips of the bowls that stand in it
    K.up(65, 22, 2).solid(67, 21, 78, 22);                           // the reading bay
    K.candles(23, 13, 57); K.candles(21, 77);
    K.ent('sign', 9, 23, { text: 'THE FOUNTAIN HOUSE. DOWN: THE SAINTS\' STAIR. UP: THE CHAPTER HOUSE. WASH, AND BE STILL.' });
    K.foe('cherub', 30, 13);
  },
  // The Tomb Walk: the low road back to the hall's sealed door. Two low passages lined with the canons' dead, and between
  // them a burial vault with a knight on his tomb. A ward burns on its candles the first time through; up a stair in the
  // vault, the sexton's closet over the east passage. The paving of both passages has gone in between the piers, down onto the
  // rails of the graves under it.
  cloister_2(r, K) {
    K.air(1, 12, 40, 22).air(41, 2, 84, 22).air(85, 14, 118, 22).air(85, 5, 94, 11);
    K.up(50, 22, 2).solid(52, 21, 68, 22).down(69, 21, 2);           // the tomb's dais
    flight(K, 72, 22, 11, 1); K.plat(83, 84, 12);
    sunk(r, K, 28, 31); sunk(r, K, 36, 38); sunk(r, K, 96, 99); sunk(r, K, 105, 107);
    K.candles(23, 10, 34, 45, 93, 112); K.candles(21, 54, 66);
    K.ent('chest', 91, 12, { item: 'arms', id: r.id });
    K.foe('knitbones', 28, 23).foe('knitbones', 100, 23).foe('bonearcher', 60, 21);
    r.scen = { type: 'snuff', pool: ['chatterskull', 'knitbones'], points: [P(46, 23), P(72, 23), P(102, 23), P(22, 23)], max: 3, every: 110, gins: 1 };
  },
  // The Saints' Stair: one great flight down from the fountain house, the saints of the house in their niches going down
  // beside it. The tomb walk's door is under it; the well shaft's stair goes on down out of the floor; at the blind east end,
  // the saint the masons never named. A gallery went along over the walk: the piers still hold its two ends, three shafts a flag
  // each between them (the middle one is firm), and what has already come down off it went through the floor.
  cloister_3(r, K) {
    over(r, { fx: 0.7, y: 64 }); K.air(1, 2, 78, 22); flight(K, 39, 22, 21, -1); lip(K, 17, 18);
    K.up(66, 22, 2).solid(68, 21, 78, 22);                           // the last saint's step
    fallen(r, K, [46, 49]); K.plat(37, 43, 15).plat(52, 53, 15).plat(62, 70, 15);     // where the gallery went through; what the piers hold of it
    K.candles(23, 11, 43, 64); K.candles(21, 77);
    K.ent('chest', 69, 15, { item: 'gold', id: r.id, far: true });
    K.foe('squire', 26, 23).foe('squire', 48, 23);
  },
  // The Well Shaft: two storeys round the canons' well. He comes down onto the gallery (the font to the west, the bell stair
  // to the east); one long flight goes on down round the shaft to the well-head.
  cloister_4(r, K) {
    over(r, { fx: 0.62, y: 60, up: 40 }); K.air(1, 2, 38, 47); flight(K, 6, 47, 25, 1); K.solid(1, 23, 12, 24).solid(32, 23, 38, 24); turn(K, 17, -1); deck(r, K, 13, 31, 23);
    K.candles(23, 9); K.candles(48, 12, 22);
    K.foe('flitter', 9, 14).foe('flitter', 32, 32); K.sentry('grotesque', 11, 23);
  },
  // The Gardener's Store: the potting shed under the foot of the bell stair. The first tumble-bramble, on flat ground.
  cloister_5(r, K) {
    over(r, { fx: 0.5, y: 60 }); K.air(1, 2, 38, 22); turn(K, 17, 1);
    K.candles(23, 36);
    K.foe('bramble', 28, 23);
  },
  // The Bell Stair: the cloister's spine, three storeys of open flights before one great window; the mason's tower opens
  // off the middle deck, the leads off the top. Bats cross the flights.
  cloister_6(r, K) {
    over(r, { fx: 0.6, y: 70, up: 80 }); K.air(1, 2, 38, 72); flight(K, 34, 72, 25, -1); flight(K, 5, 47, 25, 1); turn(K, 17, -1); deck(r, K, 1, 38, 48); deck(r, K, 1, 38, 23);
    K.plat(1, 7, 61);                                                // the ringers' landing, half way up the well of their hoists
    K.candles(73, 6, 30); K.candles(48, 32); K.candles(23, 6);
    K.foe('flitter', 26, 58).foe('flitter', 12, 36).foe('flitter', 30, 30).foe('bonearcher', 34, 23); K.sentry('gargoyle', 8, 23);
  },
  // SET PIECE. The Great Garth: the open court. A terrace with the fountain on it under the oldest yew in the castle, the
  // garden stair coming up out of the grass, the aviary's stair in the east walk, the Slide's cell beyond its door. The tree's
  // roots have split the terrace, and the paving of the east walk has gone. Over it all is another road: up the bowls of the
  // fountain onto the great boughs, and out along the crutches the gardeners set under the longest of them. The first time he
  // crosses it the gates shut, and the last thing to come is the yew.
  cloister_7(r, K) {
    night(r, { fx: 0.4, y: 62 }); K.air(1, 2, 29, 22).air(30, 0, 119, 22).air(120, 2, 158, 22);
    K.up(47, 22, 3).solid(50, 20, 88, 22).down(89, 20, 3);
    sunk(r, K, 34, 37, 1); K.air(62, 20, 65, 22); fallen(r, K, [142, 145]);   // the rill; the split in the terrace; the hole in the east walk
    K.plat(53, 60, 18).plat(55, 58, 15);                             // the fountain's basin, and its bowl
    K.plat(62, 69, 13).plat(73, 78, 16).plat(82, 88, 13);            // the yew's boughs
    K.plat(92, 96, 14).plat(101, 106, 13).plat(110, 114, 15);        // the crutches, and what they still hold up
    flight(K, 120, 22, 21, 1); lip(K, 141, 142);
    K.candles(23, 8, 22, 132, 150);
    K.ent('chest', 112, 15, { item: 'gold', id: r.id });
    K.foe('squire', 68, 20).foe('crow', 110, 23).foe('bramble', 40, 23).foe('bonearcher', 126, 23);
    r.scen = { type: 'ambush', title: 'THE WALKING YEW', text: 'THE GARTH SHUTS ITS GATES. SLAY WHAT COMES, AND FELL WHAT GUARDS IT.', note: 'CLEAR THE GARTH',
      waves: [[at('squire', 56, 20), at('squire', 84, 20), at('crow', 70, 12)], [at('bramble', 40, 23), at('bonearcher', 110, 23), at('cherub', 70, 11)], [at('treant', 94, 23, { elite: true })]] };
  },
  // The Mason's Tower: a turret under repair since the masons were paid off. Their timber stairs go up it, past the
  // treadwheel that lifted the stone, to the leads; the long gallery opens off their upper deck. Two of their hoists still go,
  // by themselves, one over the other: they never stop for anybody.
  cloister_8(r, K) {
    over(r, { fx: 0.46, y: 64, up: 60 }); K.air(1, 2, 38, 47); flight(K, 8, 47, 25, 1); K.solid(34, 23, 38, 24); turn(K, 17, 1); deck(r, K, 1, 33, 23);
    K.plat(1, 3, 36).plat(9, 14, 36);                                // the masons' stage, between the two hoists
    K.candles(48, 34); K.candles(23, 30);
    K.foe('flitter', 10, 34).foe('flitter', 26, 14).foe('flitter', 30, 38).foe('squire', 26, 23);
  },
  // SET PIECE. The Pergola: the canons' wisteria, three hundred years old, over the whole length of the walk. The gallery's
  // stair at the west end; thorns in the beds. Either side of the raised bed the paving is up, where they dug for the vines and set stakes.
  cloister_9(r, K) {
    night(r, { fx: 0.66, y: 60 }); K.air(1, 2, 78, 22); flight(K, 39, 22, 21, -1); lip(K, 17, 18);
    K.solid(50, 20, 58, 22); sunk(r, K, 43, 46); sunk(r, K, 59, 61); K.plat(63, 69, 17);   // the raised bed, the vine trenches, and the arbour he can stand on
    K.candles(23, 12, 48, 75);
    K.ent('chest', 66, 17, { item: 'gold', id: r.id });
    K.foe('bramble', 42, 23).foe('crow', 60, 14); K.sentry('thornvine', 53, 20).sentry('thornvine', 71, 23);
  },
  // The Long Gallery: the longest room of the cloister, the house's marbles in it the whole way, the road to the chapel.
  // Busts roll its length; in the middle a marble loggia over the walk, where the Warden's stair drops in, and off it the
  // cornices to a far chest. Bays of the vault have come down in it: each took what was under it, cornice and floor, and went
  // through into the pergola's roof.
  cloister_a(r, K) {
    over(r, { fx: 0.5, y: 66 }); K.air(1, 2, 198, 22); flight(K, 79, 22, 21, -1); lip(K, 57, 58);
    K.up(27, 22, 2).solid(29, 21, 42, 22).down(43, 21, 2).solid(145, 21, 154, 22);   // two low daises: the busts roll off them
    K.up(87, 22, 8).solid(95, 15, 113, 16).down(114, 15, 8);         // the loggia
    K.plat(117, 126, 11).plat(131, 140, 11).plat(157, 167, 11);      // the cornices (of the third only its two shafts stand, a loose flag on each: the book's)
    fallen(r, K, [47, 50], [71, 74], [127, 130], [141, 144], [155, 158]);   // where the vault went through
    K.candles(23, 10, 54, 84, 104, 134, 176, 192); K.candles(15, 98);
    K.ent('chest', 103, 15, { item: 'arms', id: r.id }).ent('chest', 164, 11, { item: 'gold', id: r.id + ':walk', far: true });
    K.foe('rollingbust', 36, 21).foe('rollingbust', 152, 21).foe('bonearcher', 100, 15).foe('cherub', 134, 7).foe('cherub', 74, 8);
  },
  // SET PIECE. The Leads: out on the roofs under the whole sky. A pitched roof to cross by its own steps, the bell gable on
  // its ridge; both towers' stairs come up under their lanterns. Gargoyles.
  cloister_b(r, K) {
    night(r, { fx: 0.56, y: 78, up: 110, roofs: 1 }); K.air(1, 0, 78, 22);
    K.up(27, 22, 8).solid(35, 15, 43, 22).down(44, 15, 8); K.plat(44, 46, 15).plat(70, 75, 14);   // the roof; the ringers' board out off its ridge; the dovecote's landing board, too high for any jump
    K.candles(23, 7, 54);
    K.ent('chest', 73, 14, { item: 'gold', id: r.id, far: true });
    K.foe('crow', 30, 15).foe('crow', 48, 15); K.sentry('gargoyle', 37, 15);
  },
  // SET PIECE. The Sunken Garden: the lowest court. A grotto at each end, a hump-backed bridge over the lily water with its crown
  // gone (two stumps, and one pier with the plinth of a statue on it standing in the water between them), a willow,
  // the well stair down to the Undercroft and the loggia with the stair up to the garth. A quiet place between the two.
  // Under the screen of the east grotto only a slide passes, to where the giant's head lies.
  cloister_c(r, K) {
    night(r, { fx: 0.42, y: 58 }); K.air(1, 2, 158, 22).air(21, 0, 76, 1).solid(1, 2, 20, 6).solid(120, 2, 158, 5);
    K.up(25, 22, 4).plat(29, 32, 19).plat(36, 38, 19).solid(43, 19, 45, 24).down(46, 19, 4);
    K.air(30, 23, 42, 23).down(29, 23, 1); water(r, 30, 42, 23);     // (who falls in wades out at the west bank: the east abutment is a wall)
    flight(K, 80, 22, 21, 1); lip(K, 101, 102); K.solid(136, 6, 139, 20);
    K.candles(23, 22, 66, 112, 131, 156);
    K.ent('sign', 54, 23, { text: 'DOWN: THE UNDERCROFT, AND THE KITCHENS.' }).ent('chest', 153, 23, { item: 'arms', id: r.id, far: true });
    K.foe('rednotary', 21, 23).foe('bramble', 72, 23).foe('bramble', 108, 23).foe('crow', 92, 8).foe('squire', 38, 19); K.sentry('thornvine', 116, 23);
  },
  // SET PIECE. The Chapter House: two storeys under a rose window. The canons' stone seats go up the west wall to the abbot's;
  // one great stair to the gallery on the east. Across the vault, their bronze lily lamps, and a chest beyond them. The
  // chapter bell tolls a vigil the first time he stands in it.
  cloister_d(r, K) {
    over(r, { fx: 0.5, y: 70, up: 60 }); K.air(1, 2, 78, 47);
    K.solid(1, 36, 5, 47).solid(6, 39, 10, 47).solid(11, 42, 15, 47).solid(16, 45, 20, 47);
    flight(K, 28, 47, 25, 1); K.solid(53, 23, 78, 24).solid(1, 23, 7, 24);
    K.plat(43, 48, 20).plat(33, 38, 19).plat(23, 28, 19).plat(13, 18, 20);   // the lily lamps
    K.candles(48, 25, 54, 74); K.candles(23, 76); K.candles(36, 2);
    K.ent('chest', 3, 23, { item: 'arms', id: r.id });
    K.foe('squire', 40, 48).foe('squire', 13, 42).foe('bonearcher', 66, 23).foe('cherub', 42, 32).foe('cherub', 40, 12);
    r.scen = { type: 'vigil', title: 'THE CHAPTER BELL', text: 'THE DOORS ARE SEALED. STAY ALIVE UNTIL THE LAST STROKE.', time: 2100, pool: ['flitter', 'squire', 'cherub', 'flitter'], points: [P(8, 39), P(26, 48), P(60, 23), P(40, 14), P(70, 48), P(18, 45)], max: 4, every: 80 };
  },
  // The Campanile: the bell tower proper, its ring of bells hung in the timber frame up the middle of it, the flights going
  // up round them. The font off the top, a wayring off the middle; the Keep is over it.
  cloister_e(r, K) {
    over(r, { fx: 0.34, y: 66, up: 100 }); K.air(1, 2, 38, 72); flight(K, 5, 72, 25, 1); flight(K, 33, 47, 25, -1); turn(K, 17, -1); deck(r, K, 1, 38, 48); deck(r, K, 1, 38, 23);
    K.plat(29, 32, 61);                                              // the ringers' ledge, between their two hoists
    K.candles(73, 24, 37); K.candles(48, 6); K.candles(23, 35);
    K.foe('flitter', 12, 58).foe('flitter', 30, 36).foe('bellhead', 24, 34).foe('squire', 18, 48);
    const bell = (x, y) => ({ x: x * TILE + 8, y: y * TILE, ref: 'scenery/bell_pull' });
    r.scen = { type: 'toll', title: 'THE SILENT BELLS', text: 'THE BELLS HAVE STOPPED, AND THE NIGHT COMES IN. RING EVERY ONE BEFORE THE HOUR.', note: 'RING THE BELLS', won: 'THE BELLS ARE RINGING', lateTitle: 'THE HOUR IS STRUCK',
      bells: [bell(32, 73), bell(12, 48), bell(33, 23), bell(30, 12)], time: 1800,
      pool: ['flitter', 'squire', 'flitter'], points: [P(26, 73), P(35, 73), P(6, 48), P(34, 48), P(5, 23), P(14, 23)], max: 3, every: 120, late: [at('squire', 28, 73), at('squire', 34, 48), at('flitter', 12, 60), at('flitter', 24, 34), at('bellhead', 8, 48)], gins: 1 };
  },
  // The Warden's Stair: the way up to him. Nothing lives here: one long flight past the mourners to his door, another down
  // to the font, and by its foot the broken floor over the long gallery, the short way home.
  cloister_f(r, K) {
    over(r, { fx: 0.68, y: 72, up: 90 }); K.air(1, 2, 38, 72); flight(K, 6, 47, 25, 1); K.solid(31, 23, 38, 24); flight(K, 8, 72, 25, 1); K.solid(1, 48, 24, 49).solid(33, 48, 38, 49); deck(r, K, 25, 32, 48);
    K.candles(48, 4, 36); K.candles(73, 5, 22); K.candles(23, 33);
    r.calm = [[1, 2, 38, 73]];
  },
  // The Aviary: a small court round the bronze birdcage, and the crows that have the run of it now. The garth's stair comes
  // up in the middle of it.
  cloister_g(r, K) {
    night(r, { fx: 0.3, y: 60 }); K.air(1, 0, 38, 22); K.plat(4, 7, 19).plat(3, 9, 15);
    K.candles(23, 12, 36);
    K.ent('chest', 5, 15, { item: 'gold', id: r.id });
    K.foe('crow', 28, 14).foe('crow', 16, 12);
  },
};
// The small rooms the castle's plan fills itself (the fonts, the wayrings, the Slide's cell, the secrets): their own layout, the
// vault brought down over them. The Warden's court keeps its old stone (its fight is src/bosses/cloister.js, another's work).
const lowVault = (r, K, y) => { for (let x = 1; x < K.W - 1; x++) for (let j = 2; j <= y; j++) if (r.at(x, j) === T.AIR) r.set(x, j, T.SOLID); };
const COURT = (K) => K.skin('mossy_weeps', 'stair_bronze_nosing', 'ribbed_vault_bay', 1).wall('belgian_black', 0, 0, K.W - 1, K.H - 1, 0.7).band('apse_arcade', 1, K.W - 2, K.H - 2, { dim: 0.46 }).platKind('acanthus_corbels')
    .prop('bgobj/rose_window', K.W / 2, 13, { dim: 0.3 }).prop('extras/col_acanthus', 5, K.H - 2).prop('extras/col_acanthus', K.W - 5, K.H - 2, { flip: true })
    .prop('extras/col_banded', 23, K.H - 2).prop('extras/col_banded', K.W - 31, K.H - 2).prop('extras/brazier_coals', 16.5, K.H - 2).prop('extras/brazier_coals', K.W - 7.5, K.H - 2);

export function buildCloister(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, () => f(r, K)); }
  buildRoom(r); const K = kit(r); if (r.kind === 'boss') return COURT(K);
  r.noPlate = true; lowVault(r, K, r.kind === 'secret' ? 5 : 4); over(r, { fx: 0.4 + 0.02 * (r.id.charCodeAt(r.id.length - 1) % 9), y: 66, up: 40 });
  if (r.id === 'cloister_ad') for (const e of r.ents) if (e.type === 'candle' && e.x < 260) e.x = 33 * TILE + 8;   // (not by the fire: what a candle lights and what a hearth lights do not meet well)
}
// The cloister's own changes to the castle's plan: two ways only ever fallen through. The Walk's fallen vault broke its
// floor over the Tomb Walk; the foot of the Warden's Stair drops onto the Long Gallery's balcony (the short way home).
export function planCloister({ join }) {
  join('cloister_0', 11, 0, 'cloister_2', 11, 1, { hx: 23, drop: true });
  join('cloister_f', 19, -1, 'cloister_a', 19, 0, { hx: 28, drop: true });
}
