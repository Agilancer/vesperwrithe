import {alternate} from '../bosses/selection.js';
// The Royal Chapel, room by room: a great church built into the castle, the V of the house over its rood and its own dead
// under its floor. The castle's plan (src/castle.js) fixes where each room is and what it joins; this lays out what is in it.
// He comes in from the cloister by the narthex and its raven step, past the font, down the south aisle; from there the way
// goes down (the crypt stair, the charnel shaft, the Abbess's own crypt) or on through the song school and down beside the
// organ into the nave, two storeys and three screens long, and up through the turret, the triforium and the bell tower to
// her walk. Every way up is a stair that runs on through the vault into the next room's floor. Every room but her own is
// painted whole at the bake (tools/art/castle/chapel.mjs, tools/bake_rooms.mjs): what is here is where he walks and what
// waits there. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { T, TILE } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { garthSky, choirDeep } from '../nightsky.js';
import { P, at, flight, lip, turn, deck, doorsWhile, lowVault } from './stairkit.js';

// the rest of the church beyond a room, seen through its arches: arcade past arcade to the glass of the east end; `low` the
// crypt's own vaults, candles burning far down them
const beyond = (r, o) => { r.wsky = choirDeep(o); };
const open = (r, f) => { shellOf(r); r.noPlate = true; doorsWhile(r, f); cutLinks(r); if (!r.wsky) beyond(r, {}); };

const ROOM = {
  // The Narthex: the church's porch under the Jesse window. The chancel wall stands a man and a half high across it: the
  // Raven Step clears it. Beyond, the first penitent, alone.
  chapel_15(r, K) {
    K.air(1, 2, 78, 22).solid(38, 17, 41, 22);
    K.candles(23, 6, 30, 50, 74); K.candles(17, 39.5);
    K.foe('hellcoil', 19, 23); K.foe('tollhusk', 50, 23).foe('flagellant', 62, 23);
  },
  // The Font: the baptistery, its great cover hung over the bowl on a crane, the stair up to the ringers. A walking
  // candelabrum, alone.
  chapel_16(r, K) {
    K.air(1, 2, 38, 22); turn(K, 17, 1);
    K.candles(23, 5, 36);
    K.foe('waxvicar', 10, 23).foe('candelabrum', 27, 23);
  },
  // The South Aisle: pews either side of a raised chantry step, the grates down to the crypt stair and the kept chantry.
  chapel_17(r, K) {
    K.air(1, 2, 78, 22); flight(K, 30, 22, 2, 1); K.solid(32, 21, 50, 22); flight(K, 52, 22, 2, -1);
    K.candles(23, 4, 28, 54, 76); K.candles(21, 38, 44);
    K.foe('flagellant', 41, 21).foe('candelabrum', 48, 21);
  },
  // The Ringers' Stair, the hub: up past the ropes in two flights to the ringing floor, and from it on to the leads. The near
  // wayring opens off the ringing floor, a font off the foot of the stair.
  chapel_18(r, K) {
    K.air(1, 2, 38, 47); flight(K, 2, 47, 12, 1); K.solid(14, 36, 20, 37); flight(K, 21, 35, 13, 1); K.solid(1, 23, 25, 24).solid(34, 23, 38, 24); deck(r, K, 26, 32, 23); turn(K, 17, 1);
    K.candles(48, 14, 33); K.candles(23, 5);
    K.foe('flitter', 30, 10);
  },
  // The Crypt Stair: under the south aisle, four flights down through the salt-bloomed stone to the gaol's grate. A pillar of
  // bones keeps the middle floor; skulls chatter on the landings.
  chapel_19(r, K) {
    beyond(r, { low: 1 }); K.air(1, 2, 38, 72).solid(1, 23, 24, 24); turn(K, 17, 1);
    flight(K, 37, 35, 13, -1); K.solid(34, 36, 38, 37); flight(K, 22, 47, 12, 1); K.solid(1, 48, 23, 49); flight(K, 36, 60, 13, -1); K.solid(35, 61, 38, 62); flight(K, 23, 72, 12, 1);
    K.candles(23, 5); K.candles(48, 18); K.candles(73, 10, 36);
    K.ent('chest', 3, 48, { item: 'gold', id: r.id });
    K.foe('chatterskull', 16, 48).foe('chatterskull', 35, 73).foe('shroud', 12, 50); K.sentry('bonepillar', 7, 48);
  },
  // The Song School: desks and copes, a gallery for the trebles over the east door, and the first of the choir that never left.
  chapel_1a(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 7, 7); flight(K, 26, 22, 6, 1); K.plat(32, 38, 16);
    K.candles(23, 5, 25);
    K.foe('chorister', 34, 10);
  },
  // The Organ Stair: down beside the great organ, its pipes the height of the room, to the nave's west door. An eagle lectern
  // walks its floor. On the organ's gallery, a chest.
  chapel_1b(r, K) {
    K.air(1, 2, 38, 47); flight(K, 16, 47, 12, -1); K.solid(1, 36, 4, 37); flight(K, 5, 35, 13, 1); K.solid(18, 23, 26, 24); turn(K, 17, 1);
    K.candles(48, 19); K.candles(23, 24);
    K.ent('chest', 25, 23, { item: 'gold', id: r.id });
    K.foe('lectern', 18, 48);
  },
  // The Charnel Shaft: the crypt's own well, and no stair in it: ossuary shelves standing out of either wall, each a drop
  // below the last, and one flight at the bottom to the Abbess's door. Shades drift in the well of it.
  chapel_1c(r, K) {
    beyond(r, { low: 1 }); K.air(1, 2, 38, 72).solid(20, 23, 38, 24).solid(1, 23, 7, 23);
    for (const y of [29, 41, 53]) K.solid(1, y, 16, y + 1);
    for (const y of [35, 47, 59]) K.solid(20, y, 38, y + 1);          // six rows between one shelf and the next, a three-tile well between their ends
    K.plat(17, 19, 50).plat(17, 19, 38); flight(K, 6, 72, 14, 1);
    K.candles(73, 32); K.candles(41, 3); K.candles(23, 24); K.candles(47, 36); K.candles(59, 34);
    K.foe('ossuarch', 29, 47).foe('shade', 9, 38).foe('shade', 30, 56).foe('chatterskull', 12, 53);
  },
  // The Kept Chantry: a dead end under the aisle with an altar for one family's souls and something worth taking from it.
  chapel_1d(r, K) {
    beyond(r, { low: 1 }); K.air(1, 2, 38, 47).solid(1, 23, 25, 24); turn(K, 17, 1); flight(K, 37, 34, 12, -1); K.solid(34, 35, 38, 36); flight(K, 21, 47, 13, 1);
    K.candles(48, 4, 30); K.candles(23, 5);
    K.ent('chest', 34, 48, { item: 'arms', id: r.id });
    K.foe('flagellant', 12, 48);
    r.scen = { type: 'ambush', title: 'THE CHANTRY IS KEPT', text: 'THE WAY UP IS SHUT. SLAY ITS KEEPERS.', waves: [[at('flagellant', 8, 48), at('flagellant', 30, 48)], [at('cultist', 6, 48), at('flagellant', 20, 48), at('flagellant', 32, 48)]] };
  },
  // SET PIECE. The Nave: two storeys and three screens long. A gallery over each aisle door, flights down from both to the rood
  // loft across the middle, and from its ends to the floor before the high altar. The first time he stands in it the dead come
  // to their mass.
  chapel_1e(r, K) {
    beyond(r, {}); K.air(1, 2, 118, 47).solid(1, 23, 30, 24).solid(90, 23, 118, 24); turn(K, 17, 1); turn(K, 97, -1);
    flight(K, 43, 35, 13, -1); flight(K, 77, 35, 13, 1); K.solid(40, 36, 80, 37); flight(K, 28, 47, 12, 1); flight(K, 92, 47, 12, -1);
    K.candles(48, 12, 34, 86, 106); K.candles(23, 5, 115); K.candles(36, 52, 68);
    K.foe('cultist', 60, 36).foe('chorister', 40, 14).foe('chorister', 80, 14).foe('candelabrum', 58, 48);
    r.scen = { type: 'vigil', title: 'THE MASS OF THE DEAD', text: 'THE DOORS ARE SEALED. STAND UNTIL THE LAST BELL.', time: 2100, pool: ['chorister', 'flagellant', 'shade', 'chorister'], points: [P(10, 48), P(60, 30), P(108, 48), P(40, 14), P(80, 14), P(60, 48)], max: 5, every: 75 };
  },
  // The Sacristy: vestment presses and plate, the stair to the leads. The first cultist, reading aloud, alone.
  chapel_1f(r, K) {
    K.air(1, 2, 38, 22); turn(K, 17, -1);
    K.candles(23, 14, 35);
    K.foe('cultist', 29, 23);
  },
  // The Tower Foot: the base of the bell tower, a cracked bell stood on its bed. A pillar of bones stands watch over the stair.
  chapel_1g(r, K) {
    K.air(1, 2, 38, 22); turn(K, 17, 1); K.solid(28, 21, 30, 22);
    K.candles(23, 5, 34);
    K.sentry('bonepillar', 29, 21);
  },
  // The North Porch: over the nave's west stair. Penitent and chorister together, the first pair.
  chapel_1h(r, K) {
    K.air(1, 2, 38, 22).solid(1, 2, 6, 7).solid(33, 2, 38, 7);
    K.candles(23, 5, 35);
    K.foe('flagellant', 12, 23).foe('chorister', 28, 15);
  },
  // The Leads: the church's roofs under the whole sky, the great lead slopes between their pinnacles. Stone things perch here,
  // and wake the first time he walks among them.
  chapel_1i(r, K) {
    r.outdoor = true; r.wsky = garthSky({ roofs: 1, fx: 0.4, y: 70, far: 255 }); K.air(1, 0, 158, 22);
    flight(K, 22, 22, 5, 1); K.solid(27, 18, 32, 22); flight(K, 37, 22, 5, -1);
    flight(K, 64, 22, 4, 1); K.solid(68, 19, 77, 22).solid(84, 19, 93, 22); flight(K, 97, 22, 4, -1); K.plat(78, 83, 19);
    flight(K, 112, 22, 6, 1); K.solid(118, 17, 124, 22); flight(K, 130, 22, 6, -1); K.plat(139, 143, 19).plat(145, 150, 15);
    K.candles(23, 14, 46, 106, 134);
    K.ent('chest', 74, 19, { item: 'gold', id: r.id }).ent('chest', 148, 15, { item: 'arms', id: r.id });
    K.sentry('gargoyle', 88, 19).sentry('grotesque', 29, 18);
    r.scen = { type: 'ambush', title: 'THE LEADS WAKE', text: 'THE ROOF HATCHES SLAM. BREAK WHAT STIRS ON THE PARAPETS.', waves: [[at('cherub', 40, 12), at('cherub', 100, 12), at('flitter', 70, 10)], [at('gargoyle', 121, 14, { elite: true }), at('flitter', 60, 12), at('flitter', 90, 12)]] };
  },
  // The Shrine: a saint of the house in his gilded shrine, the pilgrims' lamps before it, the stair to the triforium.
  // Candelabrum and lectern, the furniture that walks.
  chapel_1j(r, K) {
    K.air(1, 2, 38, 22); turn(K, 17, 1);
    K.candles(23, 5, 36);
    K.foe('candelabrum', 14, 23).foe('lectern', 27, 23);
  },
  // The Abbess's Crypt: the end of the charnel stair, her tomb under a low vault. A ward burns on its tapers.
  chapel_1k(r, K) {
    beyond(r, { low: 1 }); K.air(1, 28, 38, 47).air(10, 18, 30, 27).plat(4, 8, 42).solid(1, 36, 3, 47);
    K.candles(48, 8, 14, 26, 31, 36);
    K.ent('chest', 2, 36, { item: 'arms', id: r.id });
    K.foe('chatterskull', 12, 48).foe('shade', 20, 34);
    r.scen = { type: 'snuff', title: 'TENEBRAE', text: 'A WARD BURNS ON THE CRYPT TAPERS. PUT OUT EVERY ONE.', pool: ['chatterskull', 'shade'], points: [P(6, 48), P(34, 48), P(20, 30)], max: 3, every: 110 };
  },
  // SET PIECE. The Bell Tower: four flights up three storeys among the bells, and the ringing beams laid across the well of it
  // to the east door. Gorgon heads cross the flights; a bell-head tolls among the bells.
  chapel_1l(r, K) {
    K.air(1, 2, 38, 72); flight(K, 10, 72, 12, 1); K.solid(22, 61, 38, 62); flight(K, 24, 60, 13, -1); K.solid(1, 48, 11, 49); flight(K, 9, 47, 12, 1); K.solid(21, 36, 38, 37); flight(K, 23, 35, 13, -1);
    K.solid(1, 23, 10, 24).solid(26, 23, 38, 24); deck(r, K, 11, 25, 23);
    K.candles(73, 25); K.candles(61, 36); K.candles(48, 4); K.candles(23, 34);
    K.foe('gorgon', 30, 66).foe('gorgon', 8, 54).foe('gorgon', 30, 42).foe('bellhead', 20, 30);
  },
  // The Abbess's Walk: the way to her. Quiet: a walk over the stair-well to her door, the last font beside it; below, the
  // sealed way on to the Long Library.
  chapel_1m(r, K) {
    K.air(1, 2, 38, 47).solid(1, 23, 11, 24).solid(25, 23, 38, 24); flight(K, 24, 35, 13, -1); K.solid(22, 36, 38, 37); flight(K, 10, 47, 12, 1); deck(r, K, 12, 24, 23);
    K.candles(23, 27, 36); K.candles(48, 6, 34);
    K.ent('save', 31, 23, { id: r.id });
  },
  // The Clerestory Turret: a stair in the open between the triforium's floor and the shrine's, over the nave's east stair. A
  // winding sheet hangs in its vault.
  chapel_1n(r, K) {
    K.air(1, 2, 38, 47).solid(1, 23, 22, 24); flight(K, 23, 47, 12, 1); K.solid(35, 36, 38, 37); flight(K, 35, 35, 13, -1);
    K.candles(48, 8); K.candles(23, 6);
    K.foe('shroud', 12, 26).foe('ossuarch', 12, 48);                 // the vault's dead keeper, under the lancets
  },
  // The Triforium: the walk over the shrine, the far wayring at its west end. Choristers, and a portrait that watches.
  chapel_1o(r, K) {
    K.air(1, 2, 78, 22); flight(K, 24, 22, 2, 1); K.solid(26, 21, 40, 22); flight(K, 42, 22, 2, -1);
    K.candles(23, 6, 48, 74); K.candles(21, 28);
    K.foe('chorister', 30, 14).foe('chorister', 66, 15).foe('rimehowl', 13, 23); K.sentry('portrait', 16, 17);
  },
  // The Bone Way: from the foot of the crypt stair to the gaol's grate, the parish stacked along it.
  chapel_ac(r, K) {
    beyond(r, { low: 1 }); K.air(1, 2, 78, 22).solid(36, 2, 48, 8); turn(K, 17, 1);
    K.candles(23, 5, 52, 75);
  },
};
// The Abbess's own ground keeps its old glass (her fight is src/bosses, another's work): one tribune gallery a side on its
// brackets, the apse wall above left to the light.
const APSE = (K) => K.skin('tooled_ashlar', 'tumbling_block_marble', 'lierne_star_vault', 2, 0.24).fog('#0c0a16').tone(0.7, undefined, true).wall('tooled_ashlar', 0, 0, K.W - 1, K.H - 1, 0.74).band('apse_glass', 1, K.W - 2, K.H - 2, { dim: 0.42 }).band('mosaic_apse', 1, K.W - 2, K.H - 18, { dim: 0.64 }).platKind('angel_brackets')
    .prop('extras/col_cluster', 5, K.H - 2).prop('extras/col_cluster', K.W - 5, K.H - 2, { flip: true }).prop('extras/candelabrum', 7, K.H - 2).prop('extras/candelabrum', K.W - 7, K.H - 2);

export function buildChapel(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, () => f(r, K)); }
  if (r.kind === 'boss') r.plateHand = { '0,1': [] };
  buildRoom(r); const K = kit(r);
  if (r.kind === 'boss') { if (!alternate) { for (let y = 2; y < r.h - 2; y++) for (let x = 1; x < r.w - 1; x++) if (r.g[y * r.w + x] === T.PLAT) r.g[y * r.w + x] = T.AIR; r.plat(1, 12, r.h - 9); r.plat(r.w - 13, r.w - 2, r.h - 9); r.ents = r.ents.filter((e) => e.type !== 'candle' || r.at(Math.floor(e.x / TILE), Math.round(e.y / TILE)) !== T.AIR); } return APSE(K); }
  r.noPlate = true; if (r.w === 40) lowVault(r, K, r.kind === 'secret' ? 5 : 4); beyond(r, { low: r.id === 'chapel_b1' ? 1 : 0 });
}
// The chapel's own changes to the castle's plan: three doors between rooms that stand wall to wall. The clerestory
// turret opens onto the bell tower's middle landing (the triforium is a second road to the Abbess); the crypt stair and
// the charnel shaft meet at their feet (down the stair, up the shelves); the kept chantry lets out onto the organ floor.
export function planChapel({ join }) {
  join('chapel_1n', 30, 0, 'chapel_1l', 31, 0);
  join('chapel_19', 25, 3, 'chapel_1c', 24, 3);
  join('chapel_1d', 26, 2, 'chapel_1b', 27, 2);
}
