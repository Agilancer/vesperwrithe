import {alternate} from '../bosses/selection.js';
// The Long Library, room by room: the castle's stacks, and the people who kept them. The castle's plan (src/castle.js) fixes
// where each room is and what it joins; this lays out what is in it. He comes in from the chapel past the clerk's wicket into
// the Catalogue Hall; under it run the long stacks, the bindery, the reading court with the librarian's own door, the globe
// room and the index; from it the Iron Spiral goes up to the map room, the celestial stacks and the stars, and the Great
// Reading Room opens east to the iron tiers, the sitters' passage and the Archivist. Every way up is a stair that runs on
// through the ceiling into the next room's floor. Every room but the Archivist's is painted whole at the bake
// (tools/art/castle/stacks.mjs, tools/bake_rooms.mjs): what is here is where he walks and what waits there. Rules:
// docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. The librarian's own room (src/rooms.js `library`) opens off the Reading Court.
import { T, TILE } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { stacksDeep } from '../nightsky.js';
import { P, at, flight, turn, deck, doorsWhile, lowVault } from './stairkit.js';

// the rest of the stacks beyond a room, seen through its arches: gallery over gallery of books, a lamp burning here and there
const beyond = (r, o) => { r.wsky = stacksDeep(o); };
const open = (r, f) => { shellOf(r); r.noPlate = true; doorsWhile(r, f); cutLinks(r); if (!r.wsky) beyond(r, {}); };

const ROOM = {
  // The Wicket: where the stacks begin, the clerk's counter and the stair down to the long stacks. Something black comes out
  // from under the counter: the first inkblot, alone.
  stacks_1s(r, K) {
    K.air(1, 2, 38, 22);
    K.candles(23, 8, 34);
    K.foe('inkblot', 29, 23);
  },
  // The Catalogue Hall: two storeys of card drawers under one vault. A gallery at either end and an iron walk between them;
  // a stair folds down from the west gallery to the floor. The first font of the stacks is on that gallery.
  stacks_1t(r, K) {
    K.air(1, 2, 78, 47).solid(1, 23, 24, 24).solid(50, 23, 78, 24); flight(K, 37, 35, 13, -1); K.solid(34, 36, 43, 37); flight(K, 55, 47, 12, -1); deck(r, K, 26, 49, 23); turn(K, 57, 1);
    K.candles(48, 6, 22, 40, 74); K.candles(23, 16, 53, 74);
    K.ent('save', 8, 23, { id: r.id });
    K.foe('folio', 40, 14).foe('hellcoil', 18, 48);   // a Hellcoil come up from the chapel crypt lairs among the card banks, under the walk
  },
  // The Long Stacks: three screens of ranked cases, the floor stepping up over the vaults of the bindery, the night lamps
  // burning down their length. A ward is on the lamps the first time he walks it.
  stacks_1u(r, K) {
    K.air(1, 2, 118, 22); flight(K, 30, 22, 2, 1); K.solid(32, 21, 46, 22); flight(K, 48, 22, 2, -1); flight(K, 58, 22, 4, 1); K.solid(62, 19, 76, 22); flight(K, 80, 22, 4, -1); turn(K, 97, 1);
    K.candles(23, 8, 27, 54, 86, 116); K.candles(21, 39); K.candles(19, 70);
    K.ent('chest', 65, 19, { item: 'gold', id: r.id });
    K.foe('inkblot', 26, 23).foe('inkblot', 88, 23).foe('folio', 56, 12).foe('folio', 81, 11);
    r.scen = { type: 'snuff', title: 'THE NIGHT LAMPS', text: 'A WARD BURNS ON THE READING CANDLES. PUT OUT EVERY ONE.', pool: ['folio', 'inkblot', 'folio'], points: [P(20, 23), P(56, 12), P(84, 23), P(108, 23)], max: 4, every: 100 };
  },
  // The Bindery: presses and sewing frames, hides and glue; the stair back up to the long stacks. A scribe at his desk, alone.
  stacks_1v(r, K) {
    K.air(1, 2, 78, 22); flight(K, 45, 22, 2, 1); K.solid(47, 21, 60, 22); flight(K, 62, 22, 2, -1); turn(K, 17, 1);
    K.candles(23, 5, 40, 72);
    K.foe('scribe', 55, 21).foe('gorehide', 30, 23);   // and what got in among the hides: a gorehide between the presses
  },
  // The Porter's Lodge: a small room between the hall, the reading court and the globe room. A candle-page keeps it.
  stacks_1w(r, K) {
    K.air(1, 2, 38, 22); turn(K, 17, 1);
    K.candles(23, 6, 34);
    K.foe('candlepage', 10, 23);
  },
  // The Iron Spiral: the stacks' hub, one stair two storeys tall. The wayring west of its landing, the map room east of
  // its foot; a lamplighter's ghost drifts up and down it.
  stacks_1x(r, K) {
    K.air(1, 2, 38, 47).solid(1, 23, 19, 24).solid(32, 23, 38, 24); flight(K, 30, 47, 12, -1); K.solid(14, 36, 18, 37); flight(K, 19, 35, 13, 1); deck(r, K, 20, 31, 23); turn(K, 17, -1);
    K.candles(48, 6, 34); K.candles(23, 7);
    K.ent('chest', 33, 23, { item: 'gold', id: r.id });
    K.foe('lanternghost', 32, 34);
  },
  // The Map Room: the great map table, sheets on every wall, the stair up to the celestial stacks. A phantom scribe, alone.
  stacks_1y(r, K) {
    K.air(1, 2, 38, 22); turn(K, 17, 1);
    K.candles(23, 5, 36);
    K.foe('inkshade', 29, 14).foe('rimehowl', 11, 23);   // a rimehowl in from the cold court, by the atlas stand
  },
  // The Globe Room: the giant globe on its stand under painted stars, and a wardrobe that is not one.
  stacks_1z(r, K) {
    K.air(1, 2, 38, 22);
    K.candles(23, 7, 32);
    K.foe('armoire', 28, 23).foe('duskrend', 12, 23);   // a duskrend under the painted stars, by the telescope
  },
  // The Reading Court: two storeys outside the librarian's door, a gallery round it and one long stair down past a landing.
  // Quiet: a place to come back to.
  stacks_20(r, K) {
    K.air(1, 2, 78, 47).solid(1, 23, 30, 24).solid(60, 23, 78, 24); flight(K, 43, 35, 13, -1); K.solid(40, 36, 52, 37); flight(K, 64, 47, 12, -1); deck(r, K, 32, 59, 23);
    K.candles(48, 5, 34, 74); K.candles(23, 14, 72);
  },
  // SET PIECE. The Great Reading Room: three screens, two storeys. A gallery at either end, a stair down from each to one broad
  // landing over the tables, and one from that to the floor. The first time he stands in it, every book in it wakes.
  stacks_21(r, K) {
    K.air(1, 2, 118, 47).solid(1, 23, 34, 24).solid(80, 23, 118, 24); flight(K, 47, 35, 13, -1); K.solid(44, 36, 70, 37); flight(K, 67, 35, 13, 1); flight(K, 82, 47, 12, -1);
    K.candles(48, 6, 34, 60, 114); K.candles(23, 12, 28, 90, 108); K.candles(36, 52, 62);
    K.foe('folio', 44, 9).foe('folio', 76, 9).foe('scribe', 104, 23).foe('inkblot', 30, 48);
    r.scen = { type: 'vigil', title: 'THE READING ROOM WAKES', text: 'THE DOORS ARE SEALED. STAND UNTIL THE BOOKS ARE STILL.', time: 2100, pool: ['folio', 'folio', 'inkshade', 'inkblot', 'folio'], points: [P(12, 48), P(60, 14), P(106, 48), P(40, 28), P(82, 14), P(60, 48)], max: 5, every: 70 };
  },
  // The Index: three screens of card cabinets with their drawers out, and the stair up through the Reading Room's floor. It is
  // laid as an ambush.
  stacks_22(r, K) {
    K.air(1, 2, 118, 22); flight(K, 20, 22, 2, 1); K.solid(22, 21, 36, 22); flight(K, 38, 22, 2, -1); flight(K, 84, 22, 3, 1); K.solid(87, 20, 100, 22); flight(K, 103, 22, 3, -1); turn(K, 57, 1);
    K.candles(23, 8, 44, 74, 114); K.candles(21, 29);
    K.ent('chest', 49, 12, { item: 'arms', id: r.id });
    K.foe('candlepage', 28, 21).foe('inkblot', 74, 23).foe('folio', 100, 11);
    r.scen = { type: 'ambush', title: 'THE INDEX', text: 'THE DOORS ARE SEALED. EVERY DRAWER HOLDS ONE.', waves: [[at('folio', 20, 12), at('folio', 66, 10), at('folio', 100, 12)], [at('candlepage', 12, 23), at('scribe', 92, 20), at('candlepage', 110, 23)], [at('armoire', 30, 21, { elite: true }), at('folio', 80, 12)]] };
  },
  // SET PIECE. The Celestial Stacks: under the painted heavens, two storeys and three screens. A gallery at either end, the iron
  // walk of the great orrery between them and its stair folding down round the machine; the Reading Glass lies beyond the
  // east gallery, and it is watched.
  stacks_23(r, K) {
    K.air(1, 2, 118, 47).solid(1, 23, 34, 24).solid(80, 23, 118, 24); flight(K, 67, 35, 13, 1); K.solid(56, 36, 70, 37); flight(K, 44, 47, 12, 1); deck(r, K, 35, 79, 23); turn(K, 17, -1);
    K.candles(48, 8, 36, 84, 110); K.candles(23, 30, 86, 108);
    K.foe('inkshade', 60, 14).foe('folio', 30, 34).foe('scribe', 96, 23);
    r.scen = { type: 'sigils', title: 'THE WARDENS OF THE GLASS', text: 'THE STAR LAMPS WARD THE ASTROLOGER. BREAK THEM, THEN CUT HER DOWN.', note: 'BREAK THE STAR LAMPS', killNote: 'CUT HER DOWN', won: 'THE GLASS IS UNWATCHED',
      mark: { kind: 'astrologer' }, spots: [P(98, 23)], stones: [P(62, 36), P(28, 48), P(92, 48)], ref: 'scenery/floor_lantern', hp: 3, guard: [at('folio', 60, 14)], pool: ['folio', 'folio', 'inkshade'], points: [P(50, 14), P(72, 14), P(30, 34), P(100, 38)], max: 2, every: 170 };
  },
  // The Clock Landing: a small landing over the Iron Spiral, every clock of the house sent here to be mended. One of the case
  // clocks is not keeping time.
  stacks_24(r, K) {
    K.air(1, 2, 38, 22);
    K.candles(23, 6, 34);
    K.foe('caseclock', 27, 23);
  },
  // The Archivist's Stair: the way to him. Quiet: a walk over the stair-well to his door, the last font beside it; below, the
  // sealed way on to the Laboratory.
  stacks_25(r, K) {
    K.air(1, 2, 38, 47).solid(1, 23, 11, 24).solid(25, 23, 38, 24); flight(K, 24, 35, 13, -1); K.solid(22, 36, 38, 37); flight(K, 10, 47, 12, 1); deck(r, K, 12, 24, 23);
    K.candles(23, 27, 36); K.candles(48, 6, 34);
    K.ent('save', 31, 23, { id: r.id }).ent('chest', 28, 36, { item: 'gold', id: r.id });
  },
  // The Iron Tiers: three storeys of the iron stacks, a stair folding up between them. Books fly loose between the tiers; a
  // font at the top, and the way over to the stars.
  stacks_26(r, K) {
    K.air(1, 2, 38, 72).solid(1, 23, 24, 24).solid(33, 23, 38, 24); flight(K, 37, 35, 13, -1); K.solid(34, 36, 38, 37); flight(K, 22, 47, 12, 1); K.solid(1, 48, 23, 49); flight(K, 36, 60, 13, -1); K.solid(35, 61, 38, 62); flight(K, 23, 72, 12, 1); deck(r, K, 26, 32, 23);
    K.candles(73, 6, 34); K.candles(48, 14); K.candles(23, 8);
    K.ent('chest', 3, 48, { item: 'gold', id: r.id });
    K.foe('folio', 28, 66).foe('folio', 16, 40).foe('lanternghost', 14, 60);
  },
  // The Sitters' Passage: a short hall of portraits, one of whom is watching, and a chair that walks.
  stacks_27(r, K) {
    K.air(1, 2, 38, 22);
    K.candles(23, 6, 34);
    K.foe('chair', 26, 23); K.sentry('portrait', 14, 15);
    K.foe('twinregent', 18, 23);   // a regent of the sitters' line still stands under their portraits, mid-hall, clear of both doors
  },
};
// The Archivist's own ground keeps its old shelves (his fight is src/bosses, another's work)
const SHELVES = (K) => K.skin('spines_octavos', 'compass_inlay', 'celestial_vault', 2, 0.3).fog('#0e0a12').tone(0.72, ['#a98a62', '#8a6a4a', '#5c423e', '#30222a', '#1c1420']).wall('silk_bays_pilasters', 0, 0, K.W - 1, K.H - 1, 0.76).band('gallery_tiers', 1, K.W - 2, K.H - 2, { dim: 0.45 }).band('bay_ranks', 1, K.W - 2, K.H - 18, { dim: 0.55 }).band('clerestory', 1, K.W - 2, K.H - 32, { dim: 0.6 }).platKind('hung_shelf')
    .prop('bgobj/archivist_throne', K.W / 2, K.H - 2, { dim: 0.2 }).prop('extras/pier_oak', 4, K.H - 2).prop('extras/pier_oak', K.W - 4, K.H - 2).prop('lamp_standard', 8, K.H - 2).prop('lamp_standard', K.W - 8, K.H - 2, { flip: true });

export function buildStacks(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, () => f(r, K)); }
  buildRoom(r); const K = kit(r);
  // two hung shelves at two heights, the middle of his hall open
  if (r.kind === 'boss') { if (!alternate) { for (let y = 2; y < r.h - 2; y++) for (let x = 1; x < r.w - 1; x++) if (r.g[y * r.w + x] === T.PLAT) r.g[y * r.w + x] = T.AIR; r.plat(8, 16, r.h - 9); r.plat(r.w - 20, r.w - 11, r.h - 7); r.ents = r.ents.filter((e) => e.type !== 'candle' || r.at(Math.floor(e.x / TILE), Math.round(e.y / TILE)) !== T.AIR); } return SHELVES(K); }
  r.noPlate = true; if (r.w === 40) lowVault(r, K, r.kind === 'secret' ? 5 : 4); beyond(r, {});
}
// The Long Library's own changes to the castle's plan: the Iron Tiers lead on from their top deck into the Celestial
// Stacks (a second loop that passes the hub by), the Index climbs its hung drawers into the Reading Room over it, and
// the Iron Spiral's balcony opens on the Celestial Stacks' lower floor.
export function planStacks({ join }) {
  join('stacks_23', 40, -2, 'stacks_26', 41, -2);
  join('stacks_22', 40, 2, 'stacks_21', 40, 1, { hx: 17 });
  join('stacks_1x', 37, -2, 'stacks_23', 38, -2);
}
