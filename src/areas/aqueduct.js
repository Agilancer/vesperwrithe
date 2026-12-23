// The Drowned Aqueduct, room by room: the castle's water works, cut in pale ashlar under the Laboratory. The castle's plan
// (src/castle.js) fixes where each room is and what it joins; this lays out what is in it. The High Arcade brings the water in
// from the west on its arches, open to the night; the Distributing Basin parts it; the Lock and the Sluice Tower lift it east to the
// Great Sluice, where the Leviathan keeps the channel; what overflows falls through the lower halls: the Overflow Shaft, the Great
// Cistern, the Drowned Well, the Mill Race, the culvert and the pump cistern. How it is crossed: channels waded at height, deep
// water below. Before the Tidebreath he keeps to the high road (deep water only puts him back on the stone he last stood on) and
// goes round the Lock by the Great Cistern's bridge; with it he takes the low road: under the lock wall, the swim under the
// cistern's bridge, the drowned well and the barrel of the culvert (a loop: cistern, well, culvert, mill race), and down the drowned
// stair to the Foundry. Every way up is a stair that runs on through the ceiling into the next room's floor. Every room but the
// Leviathan's is painted whole at the bake (tools/art/castle/aqueduct.mjs, tools/bake_rooms.mjs): what is here is where he walks
// and what waits there. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE, ROOMS } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, GATES, place, link, AREA } from '../castle.js';
import { kit } from '../areakit.js';
import { waterDeep, gorgeSky } from '../nightsky.js';
import { P, at, flight, turn, deck, canal as channel, doorsWhile } from './stairkit.js';

// what is seen through a room's arches: the works going on, arch behind arch over their own water
const beyond = (r, o) => { r.wsky = waterDeep(o); };
const open = (r, f) => { shellOf(r); r.noPlate = true; doorsWhile(r, f); cutLinks(r); if (!r.wsky) beyond(r, {}); };
// a channel sunk in a floor, waded: spring water, clear and cold
const canal = (r, K, ...a) => { channel(r, K, ...a); Object.assign(r.liquids[r.liquids.length - 1], { dye: 'spring', steps: 1 }); };
// deep water over tiles x0..x1, from row y0 (its surface) down to y1. The bake drowns what is painted under it (look 'deep'): the
// game draws its surface, its light and what drifts in it (src/enemies.js)
const deep = (r, x0, y0, x1, y1) => { r.air(x0, y0, x1, y1); r.liquids.push({ kind: 'water', look: 'deep', x0, y0, x1, y1 }); };
// a wall the Reading Glass shows for what it is
const fake = (r, x0, y0, x1, y1) => { r.bars.push({ kind: 'fake', x0, y0, x1, y1, ...GATES.fake }); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) r.bm[y * r.w + x] = 2; };

const ROOM = {
  // The Header Tank: ARRIVE. The first room past the inlet grate, and a rest: the font, the river god's face over the channel the
  // inlet water comes in by, and the stair down to the basin.
  aqueduct_2x(r, K) {
    beyond(r, { dx: 110 });
    K.air(1, 2, 38, 22); canal(r, K, 25, 32, 23);
    K.candles(23, 4, 15, 36);
    K.ent('save', 19, 23, { id: r.id });
  },
  // The Distributing Basin: HUB. Two storeys round the great basin. He comes down out of the header tank by one of a pair of stairs
  // that rise from the middle of the terrace, one to each hatch; the High Arcade's door opens west over the basin and its plank
  // walk; a stair at the east end folds down to the sluice cellar, the settling tank's door west and the stair to the Lock.
  // Gill-wretches have the terrace: the first of the drowned. In the cellar, on the settling sill, a bosun keeps the outfall, alone.
  aqueduct_2y(r, K) {
    K.air(1, 2, 78, 47).solid(1, 23, 63, 24);
    K.solid(7, 23, 28, 30); deep(r, 8, 24, 27, 28); K.air(8, 23, 27, 23).plat(8, 27, 23);
    turn(K, 28, 1); turn(K, 48, -1);
    flight(K, 75, 34, 12, -1); K.solid(76, 35, 78, 36); flight(K, 63, 47, 13, 1);
    flight(K, 27, 47, 2, 1); K.solid(29, 46, 37, 47); flight(K, 39, 47, 2, -1); canal(r, K, 6, 20, 48);
    K.candles(23, 4, 38, 57); K.candles(48, 3, 56, 73);
    K.ent('chest', 17, 29, { item: 'gold', id: r.id, glint: true });
    K.foe('gillwretch', 53, 23).foe('gillwretch', 57, 23).foe('duskbat', 20, 31).foe('bosun', 33, 46);
    K.foe('gillwretch', 58, 48).foe('gillwretch', 69, 48).foe('duskbat', 30, 26).foe('duskbat', 52, 26);
    r.debut = 'bosun'; r.calm = [[36, 2, 64, 13], [32, 15, 50, 23]];   // where he comes down out of the header tank, and the feet of the stairs
  },
  // The Channel Head: a dead end over the basin that pays. Where the arcade's channel was let in: two reaches of it sunk in the
  // floor, the windlass deck of the old stop-planks up a flight, and a grating over the arcade's weir. The cold light at its west
  // door is a spirit gate. Lashtongue toads in the channel, alone.
  aqueduct_32(r, K) {
    K.air(1, 2, 78, 22); canal(r, K, 20, 35, 23); canal(r, K, 57, 64, 23);
    flight(K, 41, 22, 6, 1); K.plat(47, 55, 17);
    K.candles(23, 7, 39, 67);
    K.ent('chest', 52, 17, { item: 'arms', id: r.id });
    K.foe('lashtoad', 23, 24).foe('lashtoad', 31, 24).foe('lashtoad', 61, 24);
  },
  // SET PIECE. The High Arcade: the aqueduct itself, four screens of it, open to the night over the gorge it was built to cross. The
  // channel runs on its deck, waded in two reaches; the upper tier of arches carries a second walk from the west stair to a flight
  // down before the weir. Under the deck the reservoir runs the arcade's length between the arches' feet (a swimmer's road). Halfway
  // along the deck dips to the stair of the Overflow Shaft. The first time he walks it, the bailiff's lamps are warded, on both tiers.
  aqueduct_2z(r, K) {
    r.wsky = gorgeSky();
    K.air(1, 2, 158, 22).solid(1, 15, 158, 16);
    for (const [a, b] of [[1, 43], [83, 158]]) deep(r, a, 18, b, 22);
    K.solid(44, 17, 47, 22).solid(79, 17, 82, 22).air(48, 15, 78, 16); flight(K, 55, 22, 8, -1); flight(K, 71, 22, 8, 1);
    for (const x of [4, 18, 32, 88, 102, 116, 130, 144]) K.solid(x, 17, x + 1, 17);   // the arches' heads over the water, their feet open
    canal(r, K, 27, 40, 15); canal(r, K, 88, 106, 15);
    for (const x of [31, 95]) K.air(x, 16, x + 5, 17).plat(x, x + 5, 16);   // the bailiff's gratings, in the reaches' beds: a swimmer comes up through them
    flight(K, 125, 14, 3, 1); K.solid(128, 12, 137, 14); flight(K, 140, 14, 3, -1);
    flight(K, 4, 14, 8, 1); flight(K, 15, 6, 5, 1); K.plat(20, 21, 2).plat(12, 110, 7); flight(K, 118, 14, 8, -1);
    K.candles(15, 14, 84, 150); K.candles(7, 30, 66, 104);
    K.ent('chest', 98, 23, { item: 'gold', id: r.id, glint: true }).ent('chest', 107, 7, { item: 'arms', id: r.id });
    K.foe('merrow', 45, 15).foe('merrow', 85, 15).foe('gillwretch', 60, 7).foe('duskbat', 90, 2).foe('duskbat', 114, 2);
    r.calm = [[3, 2, 30, 9], [122, 2, 143, 12], [138, 10, 158, 15]];   // under the inlet's hatch, the weir he drops onto from the channel head, the hub's door
    r.scen = { type: 'snuff', title: "THE BAILIFF'S LAMPS", text: 'A WARD BURNS ON THE ARCADE LAMPS. PUT OUT EVERY ONE.', zone: [20, 2, 130, 15], pool: ['gillwretch', 'gillwretch', 'duskbat'], points: [P(45, 15), P(85, 15), P(146, 15), P(44, 7), P(92, 7)], max: 4, every: 100 };
  },
  // The West Inlet: the culvert mouth the castle's water first came in by, and the second way into the wing: west, the grated
  // passage to the Ossuary; east, the gaol gate of a closet; down, the stair to the arcade. A tide priest, alone. Up on the shelf
  // over the Ossuary door, a niche walled up with a false course.
  aqueduct_35(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 9, 11).solid(1, 16, 9, 17).solid(31, 2, 38, 6);
    fake(r, 9, 12, 9, 15); canal(r, K, 11, 14, 23);
    K.candles(23, 7, 36); K.candles(16, 4);
    K.ent('chest', 5, 16, { item: 'gold', id: r.id });
    K.foe('tidepriest', 29, 23).foe('duskbat', 24, 2);
  },
  // The Settling Tank: the weir room under the basin's west door. The water comes down a stepped weir in three falls and stands in
  // the tank till the silt is out of it; west, the wayring's closet. Sluice crabs, alone. Over the closet door, on a corbel only the
  // Raven Step reaches, the settler's purse.
  aqueduct_30(r, K) {
    K.air(1, 2, 38, 22); flight(K, 26, 22, 3, 1); K.solid(29, 20, 38, 22).plat(1, 6, 16);
    K.candles(23, 8); K.candles(20, 35);
    K.ent('chest', 3, 16, { item: 'gold', id: r.id });
    K.foe('sluicecrab', 24, 23).foe('sluicecrab', 29, 20);
  },
  // The Sluice Gallery: DEVELOP. The great sluice stands shut across its pit between the two walks, and he goes down into the pit
  // under it and up again. West, the valve house; east, the Lock; up, the settling tank; down in the pit, the Great Cistern. A
  // merrow spearman in the pit, the first of them; a knot of gill-wretches on the east walk.
  aqueduct_31(r, K) {
    K.air(1, 2, 78, 22).solid(1, 20, 35, 22).solid(58, 20, 78, 22); flight(K, 38, 22, 3, -1); flight(K, 55, 22, 3, 1);
    flight(K, 20, 19, 8, 1); K.plat(28, 31, 12); flight(K, 28, 11, 10, -1); K.plat(17, 18, 2);
    canal(r, K, 65, 72, 20);
    K.candles(20, 7, 33, 60, 75); K.candles(23, 41);
    K.foe('merrow', 50, 23);
    K.foe('gillwretch', 59, 20).foe('gillwretch', 61, 20).foe('gillwretch', 63, 20).foe('duskbat', 58, 2);
    r.debut = 'merrow'; r.calm = [[13, 11, 34, 20]];   // the foot of the stair down from the falls
  },
  // The Lock: TWIST. Two pounds and the lock wall between them, down from the vault into the water: the way east goes under it, and
  // only one who breathes water goes that way. From the basin he comes down onto the west quay; the tower stair, the wayring and the
  // way up from the cistern's bridge are on the east one. A lamprey in the west pound, where the swimmer goes under the wall.
  aqueduct_3a(r, K) {
    K.air(1, 2, 78, 22); deep(r, 23, 19, 54, 22); K.solid(22, 19, 22, 22).solid(55, 19, 55, 22).solid(37, 2, 40, 18);
    flight(K, 18, 22, 4, 1); flight(K, 59, 22, 4, -1); turn(K, 6, -1); turn(K, 68, 1);
    K.candles(23, 12, 63, 76);
    K.foe('lamprey', 29, 23);
  },
  // SET PIECE. The Great Cistern: the wing's great hall, two storeys on their columns. A bridge on its piers carries the high road
  // across the water from the gallery's stair; its middle span is down, three of its stones standing out of the water, a boat's ribs
  // and a chest on the heap between them. The piers are cut through, so the cistern is one swim from the gap in the bridge to its west wall. At the east
  // end the bridge runs on over the quay to the closet of the high ledge, a stair up to the Lock's east quay and one down to the
  // font. Three knots of the drowned hold the bridge; the first time he stands on it, the cistern gives up more.
  aqueduct_37(r, K) {
    K.air(1, 2, 118, 47); deep(r, 1, 26, 93, 47); K.solid(1, 23, 51, 24).solid(77, 23, 97, 24);
    for (const x of [48, 77]) K.solid(x, 25, x + 3, 43); K.solid(94, 25, 97, 47); for (const x of [48, 77]) K.air(x, 28, x + 3, 32); K.air(48, 33, 48, 33);   // the piers, the culverts under them, a window through those of the fallen span (and the head of the drowned stair); the last holds the water off the quay
    flight(K, 35, 47, 15, 1);   // the old landing stair, drowned: up from the west bay's floor to the window
    K.solid(52, 33, 76, 43); for (const x of [56, 63, 70]) K.solid(x, 25, x + 2, 32);   // the fallen span: its heap and three stones
    K.solid(98, 40, 118, 47).solid(113, 23, 118, 24); flight(K, 114, 39, 17, -1); deck(r, K, 99, 112, 23);
    flight(K, 26, 22, 21, -1); K.plat(4, 5, 2); turn(K, 100, 1); K.plat(31, 37, 16);
    K.candles(23, 11, 39, 82, 92, 116); K.candles(40, 101, 107);
    K.ent('chest', 61, 33, { item: 'arms', id: r.id, glint: true }).ent('chest', 34, 16, { item: 'gold', id: r.id });
    // three knots, open deck between them and every one twelve tiles from a way in; the beam's keeper
    K.foe('merrow', 40, 23).foe('gillwretch', 42, 23).foe('gillwretch', 43.5, 23).foe('gillwretch', 45.5, 23).foe('duskbat', 45, 2);
    K.foe('gillwretch', 91, 23).foe('duskbat', 51, 2).foe('duskbat', 80, 2);   // nothing over the stones or on their lips: a blow there is a fall
    K.foe('bosun', 82, 23).foe('merrow', 85, 23).foe('gillwretch', 87, 23).foe('merrow', 89, 23).foe('duskbat', 86, 2);
    K.foe('gillwretch', 36, 16);
    r.scen = { type: 'ambush', title: 'THE CISTERN STIRS', text: 'THE DOORS ARE SEALED. SLAY WHAT CLIMBS OUT OF THE CISTERN.', zone: [28, 18, 97, 23],
      waves: [[at('gillwretch', 34, 23), at('gillwretch', 46, 23), at('gillwretch', 86, 23)], [at('merrow', 40, 23), at('gillwretch', 82, 23), at('gillwretch', 92, 23), at('merrow', 33, 23)], [at('gillwretch', 44, 23), at('gillwretch', 88, 23)]] };
  },
  // The Drowned Well: a dead end that pays the one who can breathe water, and the low road's middle. The well stands full from just
  // under the crane's landing: from there he sees the stair go down into it and, where it first turns, something that catches the
  // light. Its middle storey opens on the cistern's drowned bay, its foot on the barrel of the culvert.
  aqueduct_39(r, K) {
    K.air(1, 2, 38, 72); deep(r, 1, 26, 38, 72); K.solid(22, 23, 38, 24).solid(16, 41, 38, 42).solid(1, 35, 9, 36).solid(1, 53, 3, 54);
    flight(K, 10, 34, 12, 1); flight(K, 15, 40, 6, -1); flight(K, 4, 52, 12, 1); flight(K, 23, 72, 20, -1);
    K.candles(23, 25, 36);
    K.ent('chest', 5, 35, { item: 'arms', id: r.id, glint: true });
    K.foe('cistocto', 14, 2).foe('duskbat', 30, 2);
  },
  // The Sluice Tower: SHAFT, the way up to the lord, built round its machine: the great sluice's chains come up the tower to the drum
  // that winds them, on the floor at its top, where the old keeper left his chest; the stair folds up round them. Storm eels swim the
  // damp air of it, the first of them.
  aqueduct_3c(r, K) {
    K.air(1, 2, 38, 47).solid(29, 23, 38, 24).solid(11, 36, 15, 37).solid(1, 10, 17, 11);
    flight(K, 27, 47, 12, -1); flight(K, 16, 35, 13, 1); flight(K, 30, 22, 13, -1);
    K.candles(48, 6, 36); K.candles(23, 34); K.candles(10, 13);
    K.ent('chest', 4, 10, { item: 'gold', id: r.id });
    K.foe('stormeel', 27, 30).foe('stormeel', 8, 20).foe('duskbat', 30, 2).foe('duskbat', 6, 12).foe('duskbat', 20, 12).foe('gillwretch', 13, 36);
    r.debut = 'stormeel';
  },
  // The Sluice-Keeper's Stair: the calm before the lord. Nothing lives here: the font beside his door, the old keeper's gauge, and a
  // stair that goes down into the water, where the way to the Foundry lies drowned.
  aqueduct_3d(r, K) {
    K.air(1, 2, 38, 47).solid(1, 23, 11, 24).solid(28, 23, 38, 24); deep(r, 1, 30, 38, 47); K.solid(24, 35, 30, 36);
    flight(K, 23, 34, 12, -1); flight(K, 11, 47, 13, 1); deck(r, K, 12, 27, 23);
    K.candles(23, 6, 26, 36);
    K.ent('save', 31, 23, { id: r.id });
  },
  // The Valve House: a low room of pipes and handwheels between the sluice gallery and the overflow shaft, the mill's stair in its
  // floor. Under the cracked slab of the old valve pit there is still something. Two cistern octopuses cling to the pipes; a lamprey
  // lies in the pit by the chest. The first time through, the valves burst and bring the vigil.
  aqueduct_33(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 38, 6).solid(24, 19, 31, 22).air(25, 20, 30, 22); flight(K, 20, 22, 4, 1); flight(K, 35, 22, 4, -1);
    r.crack = { x0: 25, y0: 19, x1: 30, y1: 19 }; for (let x = 25; x <= 30; x++) r.bm[19 * r.w + x] = 4;
    K.candles(23, 7);
    K.ent('chest', 28, 23, { item: 'arms', id: r.id, far: true });
    K.foe('cistocto', 12, 7).foe('cistocto', 22, 7).foe('lamprey', 29, 23);
    r.scen = { type: 'vigil', title: 'THE VALVES BURST', text: 'THE DOORS ARE SEALED. STAY ALIVE UNTIL THE PRESSURE FALLS.', zone: [6, 8, 30, 23], time: 1900, pool: ['gillwretch', 'duskbat', 'gillwretch', 'duskbat'], points: [P(5, 23), P(18, 23), P(28, 19), P(30, 13)], max: 4, every: 80 };
  },
  // The Overflow Shaft: the west wing's hub, three storeys. What the arcade does not carry falls down it. The font west, the valve
  // house east a storey higher, the eel weir under its foot, and one stair folding up between them to the arcade's deck.
  aqueduct_34(r, K) {
    K.air(1, 2, 38, 72).solid(1, 48, 5, 49).solid(14, 40, 38, 41);
    flight(K, 34, 72, 12, -1); K.plat(19, 22, 61); flight(K, 18, 60, 13, -1); flight(K, 6, 47, 8, 1);
    flight(K, 30, 39, 14, -1); K.plat(13, 16, 26); flight(K, 17, 25, 14, 1); K.plat(31, 34, 12); flight(K, 30, 11, 10, -1); K.plat(19, 20, 2);
    K.candles(48, 3); K.candles(40, 26); K.candles(73, 6, 29);
    K.foe('batswarm', 22, 54).foe('stormeel', 10, 30).foe('duskbat', 32, 2).foe('gillwretch', 8, 73);
    K.foe('gillwretch', 20, 61).foe('gillwretch', 18, 40).foe('gillwretch', 14, 26).foe('batswarm', 8, 18);
    r.debut = 'stormeel'; r.calm = [[24, 66, 38, 73]];   // one eel alone in the shaft's upper air, wherever he meets the first; the stair's foot kept clear
  },
  // The Eel Weir: a stake weir of withy hurdles across a cut sunk in the floor, under the shaft's stair. West, the pump cistern;
  // down, the culvert's west end and the deep wayring. A bell hermit keeps the cut: the first of them, alone.
  aqueduct_36(r, K) {
    K.air(1, 2, 38, 22); turn(K, 17, -1); canal(r, K, 24, 35, 23);
    K.candles(23, 5);
    K.sentry('bellhermit', 32, 24); r.debut = 'bellhermit';
  },
  // The Pump Cistern: a dead end that pays twice. The beam engine that lifted the cistern stands over its tank, full to the brim
  // (something at the bottom); a stair folds past it to the engineer's gallery. A barnacle knight stands his watch by the engine, the
  // first of them; a tide priest on the landing.
  aqueduct_3b(r, K) {
    K.air(1, 2, 38, 47); deep(r, 1, 41, 14, 47); K.solid(15, 41, 15, 47).solid(16, 36, 21, 37).solid(35, 23, 38, 24);
    flight(K, 33, 47, 12, -1); flight(K, 22, 35, 13, 1);
    K.candles(48, 18, 30); K.candles(36, 17);
    K.ent('chest', 37, 23, { item: 'arms', id: r.id }).ent('chest', 5, 48, { item: 'gold', id: r.id, glint: true });
    K.foe('barnacleknight', 23, 48).foe('tidepriest', 18, 36).foe('duskbat', 29, 2).foe('duskbat', 20, 2);
    r.debut = 'barnacleknight';
  },
  // The Mill Race: the overflow turns a waterwheel down here. He comes down from the valve house onto the miller's floor; a stair
  // folds down beside the wheel to the tail race sunk under it, and on to the culvert. A lure angler in the race, the first of them.
  aqueduct_38(r, K) {
    beyond(r, { also: ['aq_wheel'] });   // the great wheel, turning (tools/art/castle/aqueduct_wheel.mjs)
    K.air(1, 2, 38, 47).solid(1, 23, 22, 24).solid(35, 35, 38, 36); turn(K, 10, 1); flight(K, 34, 34, 12, -1); flight(K, 22, 47, 13, 1);
    canal(r, K, 4, 17, 48);
    K.candles(23, 7, 20); K.candles(48, 26);
    K.foe('angler', 10, 49).foe('gillwretch', 6, 23); r.debut = 'angler';
  },
  // The Drowned Culvert: the bottom of the wing, a barrel culvert drowned to its crown. Two landings at its ends, each under a stair:
  // the wayring's west, the mill race's east. Between them the barrel goes under the water, one air bell halfway (a lamprey
  // on its shelf), and on east under the landing to the drowned well. The mill race's landing keeps a chest for the trouble.
  aqueduct_3e(r, K) {
    K.air(1, 2, 78, 22); deep(r, 25, 13, 78, 22);
    K.solid(1, 12, 24, 22).solid(31, 2, 54, 14).solid(59, 12, 78, 14);
    K.air(37, 6, 44, 14).solid(41, 11, 44, 14);   // the air bell, its shelf
    K.solid(25, 17, 27, 22).solid(56, 19, 58, 22);   // the silt banks at either end of the barrel, under water
    flight(K, 21, 11, 10, -1); K.plat(10, 11, 2); flight(K, 62, 11, 10, 1); K.plat(72, 73, 2);
    K.candles(12, 5, 77);
    K.ent('chest', 75, 12, { item: 'arms', id: r.id });
    K.foe('puddle', 34, 23).foe('lamprey', 43, 11).foe('duskbat', 58, 2);
  },
};
// The Leviathan's channel keeps its old plant (its fight is src/bosses, another's work)
const STONE = ['#b9c4d6', '#8f98b5', '#6a7095', '#353558', '#24223f'];
const LAIR = (K) => K.skin('coursed_rubble_through', 'channel_flags_trough', 'vault_ribs_drip', 2, 0.28).fog('#080b14').tone(0.7, STONE).wall('barnacle_stone', 0, 0, K.W - 1, K.H - 1, 0.72).band('sluice_wall', 1, K.W - 2, K.H - 2, { dim: 0.46 }).platKind('pier_cap')
    .prop('bgobj/great_sluice', 9, K.H - 2, { dim: 0.3 }).prop('bgobj/great_sluice', K.W - 9, K.H - 2, { dim: 0.3, flip: true }).prop('extras/cresset_basket', 12, K.H - 10).prop('extras/cresset_basket', K.W - 12, K.H - 10)
    .hang('extras/lamp_chain', 30, 2).hang('extras/lamp_chain', K.W / 2, 2).hang('extras/lamp_chain', K.W - 30, 2);

export function buildAqueduct(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, () => f(r, K)); }
  buildRoom(r);
  if (r.kind === 'boss') return void LAIR(kit(r));
  r.noPlate = true; beyond(r, {});
}
// The aqueduct's own changes to the castle's plan. Its hatches moved to where its stairs want them; its doors at the heights of what
// they open on (the arcade's deck, the sluice gallery's walks, the settling tank's top step, the overflow shaft's east deck, the
// font's quay, the culvert's west landing). And the new ways: the Great Cistern's east stair up onto the Lock's east quay (the way
// round the lock before the Tidebreath), the arcade's stair into the Overflow Shaft (the west wing's loop), the eel weir's stair into
// the culvert's west end, the channel head's grating down onto the arcade's weir, the low road's loop (the cistern's drowned bay into
// the well's middle storey, the well's foot into the culvert's barrel), and a wayring off the settling tank's west end.
export function planAqueduct({ relink, join }) {
  relink('aqueduct_2y', 'aqueduct_2x', { hx: 8 }); relink('aqueduct_2y', 'aqueduct_32', { hx: 28 }); relink('aqueduct_2y', 'aqueduct_3a', { hx: 6 }); relink('aqueduct_2y', 'aqueduct_2z', { fb: 15 }); relink('aqueduct_2y', 'aqueduct_30', { fb: 20 });
  relink('aqueduct_3a', 'aqueduct_3c', { hx: 28 }); relink('aqueduct_33', 'aqueduct_38', { hx: 10 });
  relink('aqueduct_37', 'aqueduct_bg', { fa: 15 }); relink('aqueduct_33', 'aqueduct_34', { fb: 15 }); relink('aqueduct_3e', 'aqueduct_bf', { fa: 12 }); relink('aqueduct_38', 'aqueduct_3e', { hx: 28 });
  relink('aqueduct_31', 'aqueduct_37', { hx: 4 }); relink('aqueduct_31', 'aqueduct_33', { fa: 20 }); relink('aqueduct_31', 'aqueduct_3a', { fa: 20 });
  join('aqueduct_37', 49, 8, 'aqueduct_3a', 49, 7, { hx: 20 });
  join('aqueduct_2z', 44, 5, 'aqueduct_34', 44, 6, { hx: 19 });
  join('aqueduct_36', 44, 9, 'aqueduct_3e', 44, 10, { hx: 10 });
  join('aqueduct_32', 46, 4, 'aqueduct_2z', 46, 5, { hx: 10, drop: true });
  join('aqueduct_37', 47, 9, 'aqueduct_39', 46, 9, { fa: 23, fb: 16 });
  join('aqueduct_3e', 45, 10, 'aqueduct_39', 46, 10);
  const w = place(AREA.aqueduct, 45, 6, 1, 1, 'warp'); link(ROOMS.aqueduct_30, 46, 6, w, 45, 6); w.side = 'E';
}
