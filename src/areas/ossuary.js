// The Ossuary Catacombs, room by room: the castle's dead, under the Long Library. He comes into it by FALLING (the Grave Dive
// breaks the Library's cracked floor), so the wing is read from the top down: low galleries cut by pick into the tufa, a crossing
// of arcosolia that is its hub, the lucernarium (a light shaft with the stair folding down before it) to the deep, where the tufa
// gives way to the monks' walling of bone, and the bone chapel before the Colossus's pit. The dive is its verb: a rotten slab in a
// gallery's floor is broken through to what lies under it, and what lies under it is shown first; under two of them the old stair is
// still standing, and is his way back up. Every other way up is a stair that runs on through the vault into the next room's floor.
// Every room but the Colossus's is painted whole at the bake (tools/art/castle/ossuary.mjs, tools/bake_rooms.mjs): what is here is
// where he walks and what waits there. The dead claw up only where the floor is earth (the formae, the bone meal).
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, GATES } from '../castle.js';
import { kit } from '../areakit.js';
import { gravesDeep } from '../nightsky.js';
import { P, at, flight, lip, deck, doorsWhile, lowVault } from './stairkit.js';

// what is seen where the rock is cut through: the galleries going on, or the monks' vaults of bone
const beyond = (r, o) => { r.wsky = gravesDeep(o); };
const BONES = new Set(['ossuary_3n', 'ossuary_3o', 'ossuary_3q', 'ossuary_3t', 'ossuary_3u', 'ossuary_3v', 'ossuary_bm', 'ossuary_3z', 'ossuary_bq']);
const open = (r, f) => { shellOf(r); r.noPlate = true; doorsWhile(r, f); cutLinks(r); if (r.after) { r.after(); delete r.after; } if (!r.wsky) beyond(r, { deep: BONES.has(r.id) }); };
// A rotten slab: six tiles of floor the Grave Dive breaks for good (src/enemies.js plungeLand; one to a room). Laid once the room's
// ways are cut, so that the one over a hatch takes the place of its trap. o.stair: the head of the old stair under it, which is
// uncovered when it goes ([column, row, 'DOWN' | 'UP'] each)
const slab = (r, x0, y0, stair) => { r.after = () => { r.solid(x0, y0, x0 + 5, y0 + 1); for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x0 + 5; x++) r.bm[y * r.w + x] = 4; r.crack = { x0, y0, x1: x0 + 5, y1: y0 + 1, ...(stair ? { stair, lit: true } : {}) }; }; };

const ROOM = {
  // THE FALL. The gate from the Long Library: its cellar floor, cracked through over an older gallery. Broken, the slabs uncover the
  // head of the fossors' stair, which was paved over: he falls, and has his way back.
  ossuary_3h(r, K) {
    K.air(1, 2, 38, 22).air(1, 25, 38, 47).air(23, 24, 27, 24);
    flight(K, 29, 35, 11, -1); K.plat(30, 33, 36); flight(K, 18, 47, 12, 1); slab(r, 17, 23, [[17, 23, 'DOWN'], [18, 24, 'DOWN']]);
    K.candles(23, 6, 34); K.candles(48, 5, 34);
  },
  // ARRIVE. The Fossors' Landing: the first gallery past the fall, the diggers' tools where they left them, the head of the stair
  // down to the Crossing in its floor. Quiet: a place to look about him.
  ossuary_3i(r, K) {
    K.air(1, 6, 38, 22).air(16, 2, 23, 5);
    K.candles(23, 6, 22);
    // (nothing walks here: it is one screen with three ways in, and a Pitcher anywhere in it has him in reach from one of them)
  },
  // TEACH THE VERB. The Rotten Gallery: the vault has come down on it and the floor is going the same way. The slabs in the middle of
  // it are cracked through: a plunge breaks them, and he falls onto the tomb's canopy high in the Crossing below, which no stair
  // reaches. Two chattering skulls in the fall, kept well off both doors.
  ossuary_3k(r, K) {
    K.air(1, 6, 38, 22).air(9, 3, 26, 5); slab(r, 17, 23);
    K.candles(23, 14, 26);
    K.foe('chatterskull', 13, 23).foe('chatterskull', 27, 23); r.calm = [[1, 15, 11, 23], [29, 15, 38, 23]];   // two skulls he knows, well in from both doors: the room that teaches the plunge starts clean
  },
  // HUB (vertical). The Wayring Stair: four doors at three heights round a shelf of the living rock. A flight comes down from each of
  // the high doors (the Rotten Gallery's, the Aqueduct grate's) to meet on the shelf; the stair goes on down to the wayring's door on
  // its landing by the east wall, and by a stair cut in the rock to the Crossing's door at the foot. Corpse candles drift in its well.
  ossuary_3x(r, K) {
    K.air(1, 2, 38, 47);
    K.solid(1, 23, 9, 24).solid(30, 23, 38, 24);
    flight(K, 17, 30, 8, -1); flight(K, 22, 30, 8, 1); K.plat(18, 21, 31);
    flight(K, 30, 39, 9, -1); K.solid(31, 40, 38, 47).up(23, 47, 8, 47);
    K.candles(23, 6, 33); K.candles(48, 14); K.candles(40, 33);
    K.foe('corpsecandle', 19, 5).foe('corpsecandle', 21, 9).foe('duskbat', 14, 2).foe('duskbat', 25, 2); r.debut = 'corpsecandle';
    r.calm = [[1, 15, 10, 23], [29, 15, 38, 23], [1, 40, 10, 48], [31, 32, 38, 40]];
  },
  // HUB. The Crossing of Arcosolia: where the galleries meet, a great round hall cut in the rock about the tomb of the first of them,
  // on its bridge over the floor. Two galleries under the dome, the Long Gallery's door west and the Wayring Stair's east; a flight
  // from each to the tomb, and from the tomb one down to either side of the floor, the lucernarium's door west and the font's east.
  // The stair up to the Landing rises from the west gallery. The tomb's canopy is reached only from the hole over it.
  ossuary_3j(r, K) {
    K.air(1, 2, 78, 47).solid(1, 23, 16, 24).solid(63, 23, 78, 24).solid(30, 36, 49, 37).solid(54, 11, 65, 12);
    flight(K, 7, 22, 21, 1); lip(K, 28, 29);
    flight(K, 29, 35, 13, -1); flight(K, 50, 35, 13, 1); flight(K, 18, 47, 12, 1); flight(K, 61, 47, 12, -1);
    K.candles(23, 14, 67); K.candles(36, 32, 47); K.candles(48, 6, 28, 51, 73);
    K.ent('chest', 60, 11, { item: 'arms', id: r.id + ':shelf', far: true }).ent('chest', 40, 48, { item: 'gold', id: r.id });
    K.foe('bonelobber', 43, 36).foe('knitbones', 24, 48).foe('knitbones', 55, 48).foe('chatterskull', 34, 48).foe('chatterskull', 64, 48); r.debut = 'bonelobber';   // the first Pitcher, alone by the tomb: every door is two screens from its throw
    r.calm = [[52, 3, 67, 12], [1, 42, 14, 48], [64, 17, 78, 23], [66, 42, 78, 48], [30, 28, 49, 36]];   // the canopy he falls onto, the pockets of the doors, and the tomb (the Pitcher's alone)
  },
  // SET PIECE, the way down. The Lucernarium: the light shaft, three storeys of it, the moon a cold thread down its middle, and the
  // stair folding back and forth before it, a floor at every turn: the Crossing's door at the head of it, the walled-off gallery of
  // the high secret half way, and at its foot the doors of the deep. A Vertebral Wyrm coils in the light: the first, alone.
  ossuary_3l(r, K) {
    K.air(1, 2, 38, 72).solid(24, 23, 38, 24).solid(1, 35, 11, 36).solid(25, 48, 38, 49).solid(1, 60, 12, 61);
    flight(K, 27, 22, 21, -1); lip(K, 5, 6);
    flight(K, 12, 34, 12, 1); flight(K, 24, 47, 13, -1); flight(K, 13, 59, 12, 1); flight(K, 25, 72, 13, -1);
    K.candles(23, 34); K.candles(35, 4); K.candles(48, 30); K.candles(60, 5); K.candles(73, 13, 34);
    K.foe('boneserpent', 20, 40).foe('boneserpent', 22, 56).foe('duskbat', 14, 8).foe('duskbat', 30, 30).foe('duskbat', 8, 50).foe('chatterskull', 5, 35).foe('chatterskull', 32, 48).foe('chatterskull', 6, 60); r.debut = 'boneserpent'; r.calm = [[1, 62, 38, 73], [28, 15, 38, 23]];   // nothing on the foot of the shaft: both its ways in are there
  },
  // CORRIDOR, DEVELOP. The Long Gallery of Loculi: four bays of tombs, tier over tier, the lord's way west. The fossors lowered its
  // floor to cut a second storey, and left the old floor standing as a bench at either end: he comes in on the east bench (from the
  // Crossing) and goes down its flight; the secret's door is on the west one. Between them the upper storey is a cornice walk with
  // one flight of its own (a Pitcher holds it, a chest lies at its broken end). In the lower floor are the heads of three stairs, to
  // the lucernarium, the pit stair and the gaoler's turning, and off the cornice's broken end the rotten slab that drops into the
  // chapel loft. The first Pavise Bones stands alone at the foot of the east flight; further west one covers the Pitcher over it.
  ossuary_3m(r, K) {
    K.air(1, 2, 158, 22);
    K.solid(149, 12, 158, 22).up(138, 22, 11, 22).solid(1, 12, 14, 22).down(15, 12, 11, 22);
    K.solid(59, 12, 90, 12); flight(K, 101, 22, 11, -1); slab(r, 50, 23);
    K.candles(23, 29, 46, 66, 86, 118, 134); K.candles(12, 6, 72, 86, 153);
    K.ent('chest', 61, 12, { item: 'gold', id: r.id });
    K.foe('boneshield', 116, 23).foe('boneshield', 74, 23).foe('bonelobber', 70, 12).foe('bonelobber', 64, 23).foe('chatterskull', 44, 23).foe('chatterskull', 58, 23).foe('chatterskull', 98, 23).foe('chatterskull', 80, 12); r.debut = 'boneshield'; r.calm = [[1, 5, 14, 12]];
  },
  // REWARD (the dive's). The Pit Stair: down out of the Long Gallery to a landing on the west wall, and from it one long flight
  // clear across the charnel shaft to the chapel's door. The floor at its foot is slabs over the pit, and one of them is cracked
  // through: under it the old stair, the walled-off gallery with the fossors' chest, and below that the pit itself, earth and bone,
  // where the Barrow Crawlers come up (the first of them).
  ossuary_3o(r, K) {
    K.air(1, 2, 38, 47).solid(1, 23, 9, 24).air(1, 50, 38, 72).air(16, 49, 20, 49);
    flight(K, 9, 22, 21, 1); lip(K, 30, 31); flight(K, 34, 47, 25, -1);
    flight(K, 22, 60, 11, -1); K.solid(23, 61, 38, 62); flight(K, 11, 72, 12, 1); slab(r, 10, 48, [[10, 48, 'DOWN'], [11, 49, 'DOWN']]);
    K.candles(23, 4); K.candles(48, 6, 36); K.candles(61, 33);
    K.ent('chest', 36, 61, { item: 'arms', id: r.id, far: true }).ent('chest', 34, 73, { item: 'gold', id: r.id + ':pit', far: true });
    K.foe('spider', 24, 2).foe('spider', 20, 2).foe('spider', 28, 50).foe('spider', 34, 63).foe('spider', 30, 63).foe('bonecrawler', 18, 73).foe('bonecrawler', 24, 73).foe('bonecrawler', 29, 73).foe('bonecrawler', 6, 73); r.debut = 'bonecrawler';   // (the room's whole count is named: nothing is hung under the slab he falls through)
    r.calm = [[1, 50, 22, 60]];
  },
  // REST, SET PIECE. The Bone Chapel: the approach to the Colossus. Nothing walks in it. The loft (the Long Gallery's rotten slab
  // drops into it; the gaoler's turning is through its west door), the tribune with the pit stair's door, and under the tribune the
  // chapel itself: the altar wall of skulls and its great chandelier, the last font before the altar, the lord's door west, and by
  // it the head of the stair up out of the Bone Nave.
  ossuary_3t(r, K) {
    K.air(1, 2, 38, 72).solid(1, 23, 20, 24).solid(34, 36, 38, 37).solid(21, 48, 38, 49).solid(1, 60, 8, 61);
    flight(K, 33, 35, 13, -1); flight(K, 22, 47, 12, 1); flight(K, 9, 59, 12, 1); flight(K, 21, 72, 13, -1);
    K.candles(73, 26, 36); K.candles(48, 29); K.candles(23, 5); K.candles(60, 4);
    K.ent('save', 30, 73, { id: r.id });
  },
  // WRONG TURN THAT PAYS. The Gaoler's Turning: the catacomb's far corner. The door of black bars west gives onto the Oubliette (it
  // wants its key: late), the door east back into the chapel loft; from the middle of the floor one stair runs up to the Long Gallery
  // and another back over the gaol's old cells to the gallery where the fossors' strongbox was left. A Fettered Soul has come up
  // through the bars: the first, alone in the low west chamber.
  ossuary_3p(r, K) {
    K.air(1, 2, 78, 22).solid(1, 2, 10, 13).solid(11, 12, 36, 13);
    flight(K, 47, 22, 11, -1); flight(K, 51, 22, 21, 1); lip(K, 72, 73);
    K.candles(23, 14, 34, 64); K.candles(12, 20, 32);
    K.ent('chest', 14, 12, { item: 'arms', id: r.id });
    K.foe('fettered', 22, 16).foe('chatterskull', 42, 23).foe('chatterskull', 62, 23).foe('chatterskull', 26, 12); r.debut = 'fettered';
  },
  // TWIST. The Bone Rows: at the lucernarium's foot the tufa gives way. The doors stand on ledges of the old floor and the rows are
  // sunk between them, nine rows down a rock stair at either end: the dead laid like cordwood round a skull apse, the head of the
  // Well's stair before it, the first Ribcage Cur nosing at the east end. The first time he goes down among the rows, they stand up.
  ossuary_3n(r, K) {
    K.air(1, 2, 78, 22);
    K.solid(1, 14, 5, 22).down(6, 14, 9, 22).up(63, 22, 9, 22).solid(72, 14, 78, 22).plat(35, 42, 17).plat(50, 57, 17);
    K.candles(23, 18, 45, 60);
    K.foe('knitbones', 38, 23).foe('knitbones', 45, 23).foe('chatterskull', 41, 23).foe('bonehound', 56, 23); r.debut = 'bonehound';   // the first Ribcage Cur, at the far end of the rows from the rest
    r.scen = { type: 'ambush', title: 'THE ROWS STAND UP', text: 'THE WAYS ARE SEALED. PUT THE ROWS BACK TO REST.', zone: [18, 10, 60, 23],
      waves: [[at('knitbones', 20, 23), at('knitbones', 48, 23), at('chatterskull', 40, 23)], [at('bonehound', 18, 23), at('bonehound', 58, 23), at('bonelobber', 53, 17), at('knitbones', 36, 23, { elite: true })], [at('knitbones', 34, 23), at('bonelobber', 38, 17)]] };
  },
  // DEVELOP. The Ossuary Store: the stone bone-boxes, shelved on two floors. A gallery runs over the middle of it from a cubiculum
  // cut in the rock above the way in: the cubiculum is barred, and the chest in it is for who can pass as mist. One flight comes down
  // from the gallery by the font's door; under the gallery is the head of the stair to the Long Store. Burning Skulls drift along
  // the shelves: the first of them.
  ossuary_3s(r, K) {
    K.air(1, 2, 78, 22);
    K.solid(14, 2, 29, 13).air(16, 7, 27, 11).air(28, 7, 29, 11).solid(30, 12, 60, 13); flight(K, 71, 22, 11, -1);
    r.bars.push({ kind: 'grate', x0: 28, y0: 7, x1: 28, y1: 11, ...GATES.grate }); for (let y = 7; y <= 11; y++) r.bm[y * r.w + 28] = 1;
    K.candles(23, 10, 30, 62); K.candles(12, 36, 56);
    K.ent('chest', 19, 12, { item: 'arms', id: r.id, far: true });
    K.foe('emberskull', 40, 6).foe('emberskull', 52, 8).foe('knitbones', 60, 23).foe('knitbones', 26, 23).foe('knitbones', 40, 12); r.debut = 'emberskull';
    r.calm = [[66, 15, 78, 23], [1, 15, 16, 23]];
  },
  // SHAFT. The Well of Bones: where the monks let the bones down. The stair from the Bone Rows comes down by its west door onto the
  // bridge over its head; under the bridge a dog-leg goes down to the kerb, the Long Store east of its head, the Deep End west of its
  // foot and a wall of cold light east of it. A Bone Cantor sings on the landing: the first, alone.
  ossuary_3q(r, K) {
    K.air(1, 2, 38, 47).solid(1, 23, 22, 24).solid(29, 23, 38, 24).solid(1, 36, 15, 37);
    flight(K, 7, 22, 21, 1); lip(K, 28, 29); flight(K, 16, 35, 13, 1); deck(r, K, 23, 27, 23); flight(K, 27, 47, 12, -1);
    K.candles(23, 4, 34); K.candles(36, 4); K.candles(48, 12, 34);
    K.foe('bonecantor', 6, 36).foe('chatterskull', 20, 48).foe('chatterskull', 23, 48).foe('duskbat', 32, 2); r.debut = 'bonecantor'; r.calm = [[1, 42, 13, 48]];
  },
  // SET PIECE AT ITS END. The Long Store: four bays of stone ossuaries on two floors. He comes in high, on a bench of the rock, and
  // goes down its stair; an Ossuary Scorpion has the first bay to itself (the first of them). Then the fossors' timber loft over the
  // racks, Pavise Bones under it and a Pitcher on it; then the feet of two stairs, one back up to the store above and one on up into
  // the font; and in the last bays the boxes the skulls keep coming out of, to be broken. The strongbox is at the far end.
  ossuary_3w(r, K) {
    K.air(1, 2, 158, 22).solid(1, 15, 22, 22).down(23, 15, 8, 22);
    flight(K, 42, 22, 11, 1); K.plat(53, 82, 12);
    flight(K, 106, 22, 21, -1); lip(K, 84, 85); flight(K, 129, 22, 21, 1); lip(K, 150, 151);
    K.candles(23, 36, 58, 78, 120, 140); K.candles(15, 8); K.candles(12, 64);
    K.ent('chest', 155, 23, { item: 'arms', id: r.id }).ent('chest', 80, 12, { item: 'gold', id: r.id + ':shelf' });
    K.foe('scorpion', 38, 23).foe('boneshield', 66, 23).foe('bonelobber', 70, 12).foe('chatterskull', 90, 23).foe('boneshield', 118, 23); r.debut = 'scorpion';
    r.scen = { type: 'nests', title: 'THE BROKEN BOXES', text: 'THE SKULLS COME OUT OF THE BONE-BOXES. BREAK EVERY ONE.', note: 'BREAK THE BONE-BOXES', lastTitle: 'THE STORE\'S KEEPER', lastNote: 'PUT DOWN THE KEEPER', won: 'THE STORE IS STILL', zone: [50, 2, 157, 23],
      nests: [P(74, 23), P(114, 23), P(145, 23)], ref: 'large/lg_ossuary_stack', broke: 'scenery/sf_tufa_fall', hp: 4, pool: ['chatterskull'], brood: 2, every: 150, max: 5, last: at('boneshield', 122, 23) };
  },
  // TEACH (the dead). The Burial Crossing: a small crossing under the lucernarium's foot, its floor the formae: graves cut in the
  // earth. The first Barrow Crawlers come up out of them. The Bone Nave west, the Well's head east.
  ossuary_3r(r, K) {
    K.air(1, 2, 38, 22); flight(K, 30, 22, 21, -1); lip(K, 8, 9);
    K.candles(23, 5, 20);
    K.foe('bonecrawler', 13, 23).foe('bonecrawler', 17, 23); r.debut = 'bonecrawler'; r.calm = [[24, 15, 38, 23], [1, 15, 9, 23]];
  },
  // SET PIECE, TEST. The Bone Nave: the monks' great work, under the Colossus's pit, on three levels. The castle's arms laid in bone
  // at its west end and before them the Barrow Giant that keeps the nave (the only one). In its middle the floor is sunk to the
  // crypt's earth, where the dead claw up and the stair goes down to the Deep End; over the crypt the tribune is a bridge from the
  // one half of the nave to the other, and from the bridge the short way up to the font and the lord. East of it the nave runs on,
  // pier by pier, to the Burial Crossing's door.
  ossuary_3v(r, K) {
    K.air(1, 2, 158, 22);
    K.solid(1, 19, 40, 22).down(41, 19, 4, 22).up(95, 22, 4, 22).solid(99, 19, 158, 22);
    K.solid(49, 10, 90, 11); flight(K, 40, 18, 9, 1); flight(K, 99, 18, 9, -1); flight(K, 80, 9, 8, 1); lip(K, 88, 89);
    K.candles(19, 8, 34, 112, 142); K.candles(10, 56, 74); K.candles(23, 64, 82);
    K.ent('chest', 4, 19, { item: 'arms', id: r.id });
    K.foe('bonegiant', 24, 19).foe('bonecrawler', 66, 23).foe('bonecrawler', 74, 23).foe('bonecrawler', 86, 23).foe('knitbones', 108, 19).foe('knitbones', 124, 19).foe('knitbones', 66, 10); r.debut = 'bonegiant'; r.calm = [[138, 10, 158, 19]];
  },
  // TEST, the deepest gallery. The Deep End: the oldest rows, going down. From the Well's door the floor falls away west in three broad
  // steps of the rock, a stair cut in each, to the earth at the bottom, where the crawlers lie, the Nave's stair stands and the far
  // wayring's door is. A Cantor leads the dead of it in procession on the middle steps, the first time he comes: they stand for as
  // long as he sings.
  ossuary_3u(r, K) {
    K.air(1, 2, 158, 22); flight(K, 36, 22, 21, -1); lip(K, 14, 15);
    K.up(48, 22, 4, 22).solid(52, 19, 81, 22).up(82, 18, 4, 22).solid(86, 15, 113, 22).up(114, 14, 4, 22).solid(118, 11, 158, 22);
    K.candles(23, 10, 28, 44); K.candles(19, 58, 74); K.candles(15, 92, 106); K.candles(11, 126, 148);
    K.ent('chest', 60, 19, { item: 'gold', id: r.id });
    K.foe('bonecrawler', 20, 23).foe('bonecrawler', 40, 23).foe('bonecrawler', 45, 23).foe('knitbones', 72, 19).foe('knitbones', 96, 15).foe('bonecantor', 106, 15).foe('knitbones', 130, 11);
    r.scen = { type: 'hunt', title: 'THE CANTOR OF THE ROWS', text: 'THE DEAD STAND WHILE HE SINGS. CUT DOWN THE CANTOR.', note: 'CUT DOWN THE CANTOR', won: 'THE ROWS ARE SILENT', zone: [52, 2, 113, 19],
      mark: { kind: 'bonecantor' }, spots: [P(64, 19), P(102, 15)], guard: [{ kind: 'knitbones', dx: 48 }, { kind: 'knitbones', dx: -48 }], pool: ['knitbones', 'chatterskull', 'knitbones'], points: [P(56, 19), P(76, 19), P(90, 15), P(110, 15), P(124, 11), P(42, 23)], max: 3, every: 130 };
  },
};
// the Colossus's pit is his own, and dressed out of the wing's old library as it always was
const IVORY = ['#aa9670', '#7d6b4d', '#514333', '#321c30', '#201224'];
const Bo = (K, floor, ceil, fill = 'os_bone_ends') => K.skin(fill, floor, ceil, 2, 0.34).fog('#0a0710').tone(0.64, IVORY);
const kitOf = (r) => { const K = kit(r), wall = K.wall; K.wall = (k, x0 = 0, y0 = 0, x1 = r.w - 1, y1 = r.h - 1, dim, z) => { for (let x = x0; x <= x1; x += 5) wall(k, x, y0, Math.min(x1, x + 4), y1, dim, z); return K; }; return K; };
const LAIR = (K) => Bo(K, 'os_floor_bonemeal', 'os_ceil_bone_coffers').wall('os_bone_ends', 0, 0, K.W - 1, K.H - 1, 0.78).band('par_bone_rows', 1, K.W - 2, K.H - 2, { dim: 0.5 }).band('par_arms_wall', 1, K.W - 2, K.H - 15, { dim: 0.58 }).band('par_sil_chandeliers', 1, K.W - 2, K.H - 30, { dim: 0.5 }).platKind('osp_bone_balcony')
    .prop('extras/ex_bone_column', 4, K.H - 2).prop('extras/ex_bone_column', K.W - 4, K.H - 2).prop('sf_bone_lamp', 8, K.H - 2).prop('sf_bone_lamp', K.W - 8, K.H - 2);

export function buildOssuary(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, () => f(r, K)); }
  buildRoom(r);
  if (r.kind === 'boss') return void LAIR(kitOf(r));
  r.noPlate = true; beyond(r, { deep: BONES.has(r.id) });
  if (r.kind === 'save') lowVault(r, kit(r), 5); if (r.kind === 'warp' || r.kind === 'relic') lowVault(r, kit(r), 3);
}
// The Ossuary's own changes to the castle's plan. The hatches are moved to where its stairs want them, and nine doors are lifted off
// the floor of their cell (the benches of the Long Gallery, the ledges over the Bone Rows, the Long Store's bench, the Deep End's top
// step, the Nave's raised floor, the wayring's landing). Seven ways are new: the Rotten Gallery's slab drops onto the canopy in the
// Crossing, and the Long Gallery's into the chapel loft (ways only fallen through); the Crossing's west gallery opens on the Long
// Gallery's bench; the chapel loft on the gaoler's turning; the Burial Crossing on the Well's head; the chapel's own stair comes up
// out of the Bone Nave; and the Long Store's last stair climbs into the midway font over it.
export function planOssuary({ relink, join }) {
  relink('ossuary_3i', 'ossuary_3j', { hx: 24 }); relink('ossuary_3l', 'ossuary_3m', { hx: 5 }); relink('ossuary_3m', 'ossuary_3o', { hx: 26 }); relink('ossuary_3m', 'ossuary_3p', { hx: 28 });
  relink('ossuary_3l', 'ossuary_3r', { hx: 8 }); relink('ossuary_3n', 'ossuary_3q', { hx: 24 }); relink('ossuary_3s', 'ossuary_3w', { hx: 4 }); relink('ossuary_3v', 'ossuary_3u', { hx: 14 });
  relink('ossuary_3m', 'ossuary_br', { fa: 12 }); relink('ossuary_3n', 'ossuary_3l', { fa: 14 }); relink('ossuary_3n', 'ossuary_3s', { fa: 14 }); relink('ossuary_3w', 'ossuary_3q', { fa: 15 });
  relink('ossuary_3u', 'ossuary_3q', { fa: 11 }); relink('ossuary_3v', 'ossuary_3r', { fa: 19 }); relink('ossuary_3x', 'ossuary_bl', { fa: 15 });
  join('ossuary_3k', 39, 4, 'ossuary_3j', 39, 5, { hx: 17, drop: true });
  join('ossuary_3m', 35, 5, 'ossuary_3t', 35, 6, { hx: 10, drop: true });
  join('ossuary_3j', 38, 5, 'ossuary_3m', 37, 5, { fb: 12 });
  join('ossuary_3p', 34, 6, 'ossuary_3t', 35, 6);
  join('ossuary_3r', 37, 9, 'ossuary_3q', 38, 9);
  join('ossuary_3t', 35, 8, 'ossuary_3v', 35, 9, { hx: 4 });
  join('ossuary_bo', 42, 8, 'ossuary_3w', 42, 9, { hx: 26 });
}
