// The Frozen Observatory, room by room: the top of a tower under a dome, gone to ice, read as the astronomers worked it.
// He comes in through the false wall from the Clockwork Tower into the refractor lancet, the font in the optics store
// beyond it, and up the cold stair (its wayring at the foot) to the armillary hall. Past the hall the hoist lodge, whose
// trap goes down to the Long Library's high gate (the Spire Leap's way up from the Library, the short way back down to
// it), and the corkscrew, the stair tower climbing four storeys past the midway font and two secrets to the wayring under
// the dome; out of it star time, its font, and the transit room on the brass meridian, the calm before the Starless Seer,
// whose dome stands open to the sky. Two loops come back down. West, from star time: the atlas library over the pier well
// (its stair down round the telescope's pier), the cistern whose cracked floor (the Grave Dive) drops into the frozen
// fall, the grotto at the fall's foot and the lens mill back to the corkscrew's foot. East, from the transit room's font:
// the dome track out on the roof, whose trap drops into the observing chair's rack (the watch room and a secret off it),
// the instrument gallery under it, and its traps into the armillary hall's gallery and down the cold stair to the
// lancet. A computing room off the cold stair drops into the optics store. The tower stands above the weather: a sea of
// cloud under the moon out of every light and shutter (src/castlesky.js clearSky). Rules: docs/WORLD_DIRECTIVE.md,
// docs/LEVEL_DESIGN.md. Every room but the Seer's is painted whole (tools/art/castle/observatory.mjs, its pieces icework.mjs
// and skywork.mjs); the Seer's dome keeps the old library (assets/observatory/, docs/OBSERVATORY_ART.md).
import { TILE, ROOMS, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, AREA, CastleRoom, occ, K as cell, cellsOf } from '../castle.js';
import { kit } from '../areakit.js';
import { clearSky } from '../castlesky.js';
import { stacksDeep } from '../nightsky.js';

// what is seen of the night out of a room's lights: the moon where the room wants her, the cloud under the sill
const night = (r, o = {}) => { r.wsky = clearSky({ up: 30, dx: (r.id.charCodeAt(r.id.length - 1) * 70) % 900, ...o }); };
// the room laid out by hand; its doorways read as doorways (src/rooms.js flightAt) while its stairs are planned, then cut
const open = (r, K, f) => {
  shellOf(r); r.noPlate = true;
  r.trialDoors = () => r.links.filter((l) => l.dir === 'W' || l.dir === 'E').map((l) => { const y = l.j * 25 + l.f, x = l.dir === 'W' ? 0 : r.w - 1; return { x: x * TILE, y: (y - 4) * TILE, w: TILE, h: 4 * TILE, trial: true }; });
  f(); delete r.trialDoors; cutLinks(r); if (!r.wsky) night(r);
};
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// Stairs laid by hand. A turn at a landing four deep on an end wall: the first flight climbs a steps from row F to the
// landing; the second springs from its wall end and climbs back over the first to row T. turnW: on the west wall;
// turnE: on the east wall. Each returns the column of the second flight's head.
const turnW = (K, F, T, a) => { const R = F - a, n = R - T; K.down(5, R, a).plat(1, 4, R).up(2, R - 1, n); return n + 1; };
const turnE = (K, F, T, a) => { const R = F - a, n = R - T; K.up(35 - a, F - 1, a).plat(35, 38, R).down(38 - n, T, n); return 38 - n; };
// a door's own corbel (the leaf at rest on it) on the west wall (or the east: e), on row y, w wide
const corbel = (K, y, e = false, w = 3) => K.plat(e ? 39 - w : 1, e ? 38 : w, y);
// the lip under a hatch six wide from x0, from beside the head c of the flight up to it (climbing toward d)
const lip = (K, x0, c, d) => { K.air(x0, 0, x0 + 5, 1); if (d > 0) K.plat(c + 1, Math.max(c + 1, x0 + 5), 2); else K.plat(Math.min(x0, c - 1), c - 1, 2); };
// a deck on row y from x0 to x1, run by run (a flight's head in it parts it)
const deck = (r, K, x0, x1, y) => { let a = null; for (let x = x0; x <= x1 + 1; x++) { const air = x <= x1 && r.at(x, y) === T.AIR; if (air && a === null) a = x; if (!air && a !== null) { K.plat(a, x - 1, y); a = null; } } };
// cracked ice over a floor trap six wide from x0 (laid after the ways are cut): solid until the Grave Dive breaks it
function cracked(r, x0) {
  const y0 = r.h - 2; for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x0 + 5; x++) { r.set(x, y, T.SOLID); r.bm[y * r.w + x] = 4; }
  r.crack = { x0, y0, x1: x0 + 5, y1: y0 + 1 };
}
const AFTER = {};   // what is laid in a room once its ways are cut

const ROOM = {
  // ARRIVE. The Refractor Lancet: through the false wall from the Clockwork Tower, the wing's east lancet, where the
  // frost came in through the glass and took the brass refractor trained on it into a block of ice; the observers'
  // bench raised at the west end, the optics store's door on it.
  observatory_7o(r, K) {
    K.air(1, 2, 38, 22);
    K.solid(1, 19, 8, 22).down(9, 19, 4, 22);   // the observers' bench, its steps down to the floor
    K.candles(19, 6); K.candles(23, 16, 24);
    K.foe('illusionist', 19, 23).foe('gazehead', 20, 8).foe('gazehead', 24, 5);   // midway between the doors; under the vault
    r.calm = [[1, 2, 15, 23], [23, 2, 38, 23]];   // the bench and the store's door; the false wall's door
  },
  // The Optics Store: the observatory's glass, its lenses in their presses and crates, the lens elevator's cage stopped
  // half way down; the font by the door from the lancet. Over it, a trap in the vault from the computing room: only
  // fallen through.
  observatory_7f(r, K) {
    K.air(1, 2, 38, 22);
    K.plat(5, 12, 19);   // the presses' caps
    K.plat(16, 21, 14);   // the lens elevator's cage on its sling
    K.candles(23, 7, 20); K.candles(19, 9);
    K.ent('save', 33, 23, { id: r.id }).ent('chest', 7, 19, { item: 'arms', id: r.id });
  },
  // The Cold Stair: the observatory's east stair, its bell tower: from the lancet's door over the stair's foot, the one
  // long flight up the shaft from its plinth to the bell deck (the armillary hall's door, the computing room's), the time
  // bell frozen in its frame over the deck; the instrument gallery's trap in the vault, only fallen through. At the foot,
  // the wayring.
  observatory_7e(r, K) {
    K.air(1, 2, 38, 72);
    K.solid(24, 69, 30, 72).down(31, 69, 4, 72);   // the plinth, its steps down to the lancet's door
    K.down(7, 48, 21);   // the long flight from the plinth up to the bell deck
    deck(r, K, 1, 38, 48);   // the bell deck, over the flight's head
    K.candles(73, 18); K.candles(48, 3);
    K.foe('illusionist', 19, 73).foe('illusionist', 20, 73);   // on the stair's foot, midway between the doors
    K.foe('gazehead', 28, 14).foe('gazehead', 34, 6).foe('gazehead', 22, 4).foe('witch', 20, 18).foe('witch', 32, 22).foe('witch', 26, 9).foe('witch', 36, 15);   // in the shaft over the bell, clear of the trap's fall
    r.calm = [[23, 52, 38, 73], [1, 52, 15, 73], [1, 27, 38, 48]];   // the lancet's door; the wayring's; the bell deck (the hall's door, the computers', under the gallery's trap)
  },
  // SET PIECE. The Armillary Hall: the great armillary on its dais, three circles on a fluted brass foot, the models of the
  // heavens along the wall; over the west end the gallery round the dome on its brackets, the instrument gallery's trap
  // over it, a purse on it: seen from the floor, reached only by coming down through that trap. The first time, the
  // Seer's host comes for the globe of the heavens: keep it.
  observatory_7d(r, K) {
    K.air(1, 2, 78, 47);
    K.solid(50, 45, 66, 47).up(47, 47, 3, 47).down(67, 45, 3, 47);   // the armillary's dais
    K.plat(1, 30, 16);   // the gallery round the dome
    K.candles(48, 14, 44, 74); K.candles(45, 53, 63);
    K.ent('chest', 4, 16, { item: 'gold', id: r.id, far: true });   // on the gallery: come down to from the instrument gallery
    K.foe('rimescholar', 30, 48).foe('astrologer', 40, 48).foe('gazehead', 40, 22);
    r.calm = [[54, 27, 78, 48], [1, 27, 18, 48], [1, 2, 30, 16]];   // the cold stair's door; the hoist lodge's; the gallery under the trap
    r.scen = { type: 'ward', title: 'THE CONJUNCTION', text: 'THE SEER\'S HOST WANTS THE GLOBE OF THE HEAVENS BROKEN. KEEP THEM OFF IT.', note: 'KEEP THE GLOBE', won: 'THE GLOBE IS KEPT', lost: 'THE GLOBE IS BROKEN',
      keep: { x: P(38, 48)[0], y: 48 * TILE, ref: 'large/lg_atlas', hp: 14 },
      waves: [[at('rimescholar', 18, 48), at('harpy', 56, 30)], [at('astrologer', 20, 48), at('rimescholar', 58, 45), at('harpy', 24, 30)], [at('rimescholar', 56, 45), at('harpy', 30, 28)]] };   // from both sides of the hall; the last the smallest
  },
  // The Hoist Lodge: where the observers' stores came up from the Long Library's high gate on the hoist, its sheave in
  // the vault over the trap (the Spire Leap's way up; dropped through, the short way back down to the Library); the
  // tally of ascents on the wall, the sledges, the stores' loft at the west end, a chest of arms on it.
  observatory_7b(r, K) {
    K.air(1, 2, 38, 22);
    K.plat(2, 11, 17);   // the stores' loft
    K.candles(23, 22); K.candles(17, 3);
    K.ent('chest', 9, 17, { item: 'arms', id: r.id });
    K.foe('illusionist', 6, 17).foe('gazehead', 18, 7).foe('gazehead', 22, 4);   // on the loft by the arms; under the sheave
    r.calm = [[1, 2, 15, 23], [23, 2, 38, 23]];   // the corkscrew's door; the trap and the hall's door
  },
  // SET PIECE, the main way up. The Corkscrew: the observatory's stair tower, four storeys from the lens mill's door at
  // its foot to the wayring's trap under the dome. The hoist lodge's door on the second floor's deck, the midway font
  // on a corbel over the turn above it, the gaol secret's door on the third floor's deck, and from the turn on the east
  // wall the long flight the whole height of the top storey, the leap secret's door on a corbel by its head.
  observatory_7c(r, K) {
    K.air(1, 2, 38, 97);
    turnE(K, 98, 73, 12);   // the foot to the second floor: east to the landing, back west up through the deck
    turnW(K, 73, 48, 12); corbel(K, 55);   // the second floor to the third: west to the landing, back east (the font's corbel over the turn)
    K.up(19, 47, 16).plat(35, 38, 32);   // the third floor up east to the turn on the east wall
    K.down(8, 2, 30); lip(K, 6, 8, -1); corbel(K, 9, false, 6);   // the long flight back west to the wayring's trap; the secret's corbel by its head
    deck(r, K, 1, 38, 73); deck(r, K, 1, 38, 48);
    K.candles(98, 8, 16); K.candles(73, 21); K.candles(48, 30);
    K.foe('icewraith', 30, 18);   // in the well of the stair, alone: the first
    K.foe('witch', 28, 62).foe('rimescholar', 30, 48).foe('astrologer', 10, 73);
    r.debut = 'icewraith';
    r.calm = [[20, 10, 38, 28], [28, 50, 38, 73], [1, 50, 8, 61], [1, 27, 16, 48], [33, 26, 38, 32], [1, 2, 16, 12], [1, 77, 14, 98]];   // the wraith; the hoist lodge's door; the font's corbel; the gaol secret's door; the turn; the trap and the leap secret's corbel; the lens mill's door
  },
  // Star Time: the regulators along the wall and the master dial, the clocks the observers set their sightings by,
  // stopped, in the hall under the setting floor. From the wayring's door, up the steps of the clock-setters' dais and
  // the long flight from it to the setting floor (the font's door at its east end); on the floor, up the steps of the
  // sighting plinth and back east from it to the transit room's trap. Over the hall's west end the atlas library's
  // balcony. A glacier knight on the dais, the first; under the vault over the balcony the ice wraiths again.
  observatory_7n(r, K) {
    K.air(1, 2, 38, 47);
    K.solid(1, 44, 4, 47).down(5, 44, 4, 47);   // the clock-setters' dais, its steps
    K.up(2, 43, 21);   // from the dais up east to the setting floor
    K.solid(23, 23, 38, 24).plat(18, 21, 23);   // the setting floor (a deck over the flight's head)
    K.solid(12, 19, 17, 23).down(18, 19, 4);   // the sighting plinth, its steps up from the floor
    K.up(13, 18, 17); lip(K, 26, 29, 1);   // from the plinth back east to the transit room's trap
    K.plat(1, 11, 23);   // the library's balcony
    K.candles(48, 12, 34); K.candles(23, 25); K.candles(23, 4);
    K.foe('glacialknight', 4, 44);   // on the clock-setters' dais, alone: the first
    K.foe('rimescholar', 12, 48).foe('rimescholar', 17, 48);   // the hall's west end
    K.foe('icewraith', 4, 6).foe('icewraith', 8, 9).foe('gazehead', 6, 3);   // the wraiths met again, under the vault over the balcony, a cyclops head with them
    r.debut = 'glacialknight';
    r.calm = [[1, 30, 16, 47], [22, 27, 38, 48], [1, 13, 7, 23], [22, 13, 38, 23], [20, 2, 36, 10]];   // the knight; the wayring's door; the library's; the font's; the trap
  },
  // The calm before the lord. The Transit Room: the meridian slit in the drum and, on the brass meridian line in the
  // floor, the twin-pier transit locked in ice, the noon bench, the transit bay; star time's trap in its floor, the font
  // off its east end, the Seer's door at its west end. Nothing lives here.
  observatory_7s(r, K) {
    K.air(1, 2, 78, 22);
    K.plat(52, 61, 19);   // the noon bench
    K.candles(23, 12, 30, 50, 72);
  },
  // The Dome Track: out on the roof, the walkway on the rails the dome turned on, round the drum under the open sky, the
  // observatory's cupolas on the ridge and Velscour across the gulf; from the font's door over the drum's curb to the
  // track's trap, which drops into the observing chair's rack (the short way back down the east side), and on to the
  // parapet's end. A tower falcon over the track, the first.
  observatory_walk(r, K) {
    r.outdoor = true; r.wsky = clearSky({ sea: 150, fx: 0.62, y: 74, peaks: 66 });
    K.air(1, 0, 118, 22);
    K.up(24, 22, 6, 22).solid(30, 17, 48, 22).down(49, 17, 6, 22);   // over the drum's curb
    K.plat(96, 104, 17);   // a length of the dome's track, broken off on its rollers
    K.ent('chest', 114, 23, { item: 'gold', id: r.id });
    K.foe('falcon', 92, 10);   // over the far track, alone: the first
    K.foe('harpy', 58, 8).foe('witch', 40, 8).foe('gazehead', 74, 12);
    r.debut = 'falcon';
    r.calm = [[1, 0, 20, 23], [56, 0, 72, 23], [80, 0, 104, 23]];   // the font's door; over the trap; the falcon's sky
  },
  // The Observing Chair's Rack: the shaft the great observing chair rode up and down on its toothed rail to follow the
  // telescope, under the dome's open shutter; fallen into from the dome track, its slung seats break the fall. At its foot
  // the chair itself, the watch room's door and the trap into the instrument gallery. A star wisp in the shaft, the first;
  // by the chair's rail the falcons again.
  observatory_7k(r, K) {
    K.air(1, 2, 38, 47);
    K.plat(20, 27, 16).plat(28, 34, 32);   // the slung seats
    K.candles(48, 4);
    K.foe('starwisp', 8, 30);   // in the shaft, alone: the first
    K.foe('falcon', 33, 27).foe('falcon', 37, 30).foe('gazehead', 30, 24);   // the falcons met again, on the chair's rail, a cyclops head by them
    K.foe('gazehead', 32, 40).foe('gazehead', 26, 30);   // in the shaft, out of sight of the trap and the door
    r.debut = 'starwisp';
    r.calm = [[1, 20, 16, 40], [16, 0, 32, 17], [1, 27, 9, 48], [10, 40, 24, 48]];   // under the track's trap; the watch room's door; the gallery's trap
  },
  // The Watch Room: where the observers warmed themselves between watches, the stove and the kettle on its brazier long
  // cold, the window seat; off its west end, behind a ledge only the Spire Leap or the Bat Wing reaches, a secret. The
  // first time, the frost comes in with the dark: kindle the watch fires. Under the vault the star wisps again.
  observatory_7q(r, K) {
    K.air(1, 2, 38, 22);
    K.plat(16, 24, 18);   // the window seat
    K.ent('brazier', 10, 23, { kindle: true }).ent('brazier', 20, 18, { kindle: true }).ent('brazier', 30, 23, { kindle: true });
    K.foe('illusionist', 19.5, 23).foe('starwisp', 17, 5).foe('starwisp', 22, 4);   // midway between the doors; the wisps met again, under the vault over the seat
    r.calm = [[1, 2, 14, 23], [23, 2, 38, 23]];   // the secret's door; the rack's
    r.scen = { type: 'kindle', title: 'THE WATCH FIRES', text: 'THE WATCH FIRES ARE COLD, AND THE DARK COMES IN WITH THE FROST. KINDLE EVERY BRAZIER.', note: 'KINDLE THE WATCH FIRES', won: 'THE WATCH FIRES BURN',
      pool: ['rimescholar', 'screecher', 'witch'], max: 3, every: 120 };
  },
  // The Instrument Gallery: the long room of the instrument presses, behind their frosted glass the sextants, dials and
  // globes, the stopped orrery in its bay; fallen into from the chair's rack, two traps in its floor: into the
  // armillary hall's gallery, and down the cold stair (the short way back to the lancet). A rime archer on the presses,
  // the first.
  observatory_7j(r, K) {
    K.air(1, 2, 118, 22);
    K.plat(30, 38, 19).plat(100, 110, 19);   // the presses' caps
    K.solid(64, 21, 78, 22).up(62, 22, 2, 22).down(79, 21, 2, 22);   // the orrery's plinth
    K.candles(23, 24, 50, 84); K.candles(19, 33);
    K.foe('frostarcher', 106, 19);   // on the presses, alone: the first
    K.foe('rimescholar', 5, 23).foe('astrologer', 22, 23).foe('rimescholar', 26, 23).foe('astrologer', 30, 23).foe('rimescholar', 33, 19).foe('astrologer', 37, 19)   // the west presses
      .foe('rimescholar', 75, 21).foe('astrologer', 83, 23);   // by the orrery
    r.debut = 'frostarcher';
    r.calm = [[44, 2, 70, 23], [6, 2, 22, 23], [86, 2, 118, 23]];   // under the rack's trap; the hall's trap; the cold stair's
  },
  // The Computing Room: the human computers' long desks in two tiers under the ephemerides pinned along the walls, the
  // last calculation left under the snow; the stair up to the upper desks over the record press. In its floor the old
  // stair well into the optics store, only fallen through. A stormcaller among the desks, the first; at the stair's foot
  // the rime archers again.
  observatory_7h(r, K) {
    K.air(1, 2, 78, 47);
    K.solid(60, 30, 78, 47); K.up(42, 47, 18);   // the record press, and the stair up to the upper desks on it
    K.plat(8, 18, 36);   // a desk's shelf
    K.candles(48, 20, 52); K.candles(30, 62, 76);
    K.ent('chest', 76, 30, { item: 'gold', id: r.id });
    K.foe('stormcaller', 70, 30);   // among the upper desks, alone: the first
    K.foe('frostarcher', 37, 48).foe('frostarcher', 40, 48).foe('augur', 34, 48);   // the archers met again, at the stair's foot, a crow augur with them
    K.foe('augur', 20, 48).foe('augur', 27, 48).foe('augur', 30, 48).foe('augur', 46, 48).foe('augur', 50, 48).foe('augur', 56, 48);   // along the lower desks
    r.debut = 'stormcaller';
    r.calm = [[58, 18, 78, 30], [1, 27, 18, 48], [22, 27, 36, 48]];   // the stormcaller's desks; the cold stair's door; the trap
  },
  // The Lens Mill: where the observatory ground its own glass, the laps and treadles frozen beside the cooling trough on
  // the grinding stage, the crates of harvest ice for the laps; between the corkscrew's foot and the grotto under the
  // fall. A rime wolf on the mill floor, the first.
  observatory_7g(r, K) {
    K.air(1, 2, 78, 22);
    K.solid(52, 19, 70, 22).up(48, 22, 4, 22).down(71, 19, 4, 22);   // the grinding stage
    K.candles(23, 8, 38); K.candles(19, 54, 68);
    K.foe('rimewolf', 36, 23);   // on the mill floor, alone: the first
    K.foe('rimescholar', 56, 19).foe('augur', 22, 23).foe('astrologer', 60, 19);
    r.debut = 'rimewolf';
    r.calm = [[26, 8, 48, 23], [1, 2, 20, 23], [62, 2, 78, 23]];   // the wolf's floor; the grotto's door; the corkscrew's
  },
  // The Ice Grotto: the lost room under the fall, where the cistern's water came through the vault and froze round the
  // ribs of the old room: the blocks the ice broke into, piled against the west wall (the rime wolves' den, met again),
  // and the stair of ice from the mill's door up across the room to the hole in the vault, the frozen pool at the fall's
  // foot over it. A crystal spider in the vault over the stair, the first.
  observatory_7p(r, K) {
    K.air(1, 2, 38, 22);
    K.solid(1, 15, 4, 22).down(5, 15, 8, 22);   // the ice blocks against the west wall, the steps down from them
    K.down(13, 2, 21); lip(K, 11, 13, -1);   // the stair of ice from the floor by the mill's door up west to the hole in the vault
    K.candles(23, 26);
    K.ent('chest', 28, 23, { item: 'gold', id: r.id });
    K.foe('crystalspider', 26, 2);   // in the vault over the stair, alone: the first
    K.foe('rimewolf', 2, 15).foe('rimewolf', 4, 15).foe('illusionist', 18, 23);   // the wolves met again, on the blocks; an illusionist on the floor
    r.debut = 'crystalspider';
    r.calm = [[22, 2, 38, 23], [6, 2, 20, 12]];   // the mill's door; under the hole
  },
  // SET PIECE. The Frozen Fall: where the cistern burst and its water fell four storeys down the old light well and froze
  // as it fell, the shafts of ice the height of it and the shelves of ice it threw off; fallen into through the
  // cistern's cracked floor, and from its foot only seen. At its foot the frozen pool, the pier well's door and the
  // grotto's hole in the ice. A purse on the high shelf, seen from the pool, reached only by the fall, the crystal spiders
  // hanging over it.
  observatory_7l(r, K) {
    K.air(1, 2, 38, 97);
    K.plat(1, 9, 30).plat(30, 38, 54).plat(1, 8, 76);   // the shelves the fall threw off
    K.candles(98, 6);
    K.ent('chest', 4, 30, { item: 'gold', id: r.id, far: true });   // on the high shelf: reached only by the fall
    K.foe('sleetsprite', 14, 60);   // in the fall, alone: the first
    K.foe('crystalspider', 3, 2).foe('crystalspider', 7, 2).foe('witch', 8, 25);   // the spiders met again, in the vault over the purse, a witch by them
    K.foe('witch', 30, 40).foe('gazehead', 30, 70).foe('gazehead', 30, 24).foe('gazehead', 31, 50).foe('gazehead', 7, 71).foe('gazehead', 4, 72);   // down the fall
    r.debut = 'sleetsprite';
    r.calm = [[4, 50, 26, 70], [1, 80, 38, 98], [20, 2, 36, 20]];   // the pool (the pier well's door, the grotto's hole); under the cracked floor
  },
  // The Cistern: the observatory's water tank under the roof, half drunk by the frost, the deep water still standing in
  // the tank behind its rim (the Tidebreath dives it for the chest on its floor); where the tank burst, the floor cracked
  // over the fall (the Grave Dive breaks it). A shardling on its rim, the first; over the tank the sleet sprites again.
  observatory_7r(r, K) {
    K.air(1, 2, 38, 22);
    K.solid(10, 16, 12, 22).down(13, 16, 7, 22);   // the tank's rim, its steps
    r.liquids.push({ kind: 'water', x0: 1, y0: 16, x1: 9, y1: 22 });
    K.candles(23, 24); K.candles(16, 14);
    K.ent('chest', 6, 23, { item: 'arms', id: r.id });   // on the tank's floor
    K.foe('shardling', 10, 16);   // on the tank's rim, alone: the first
    K.foe('icewraith', 6, 8).foe('sleetsprite', 3, 5).foe('sleetsprite', 8, 4);   // the sprites met again, over the tank, an ice wraith with them
    r.debut = 'shardling';
    r.calm = [[16, 2, 38, 23]];   // the library's door
    AFTER[r.id] = () => cracked(r, 26);
  },
  // The Well Stair: the observatory's old light well, its stair up the walls in three long flights, each the width of the
  // well, turning on its east wall and its west, from the frozen pool's door to the atlas library's trap; the water clock
  // frozen at its foot. A frost moth in the well, the first; at the foot the shardlings again.
  observatory_7i(r, K) {
    K.air(1, 2, 38, 72);
    K.up(10, 72, 25); deck(r, K, 30, 38, 48);   // from the pool's door up east to the landing on the east wall
    K.down(6, 23, 25).plat(1, 5, 23);   // back west the width of the well to the turn on the west wall
    K.up(2, 22, 21); lip(K, 19, 22, 1);   // back east to the library's trap
    K.candles(73, 6, 34); K.candles(48, 31); K.candles(23, 3);
    K.foe('frostmoth', 20, 36);   // in the well, alone: the first
    K.foe('shardling', 33, 73).foe('shardling', 36, 73).foe('rimescholar', 29, 73);   // the shardlings met again, under the first flight, a rime scholar with them
    K.foe('rimescholar', 24, 73).foe('rimescholar', 35, 48);   // by the water clock; on the landing
    r.debut = 'frostmoth';
    r.calm = [[10, 26, 30, 46], [1, 58, 16, 73], [14, 2, 28, 10], [29, 38, 38, 48], [1, 14, 8, 23]];   // the moth; the pool's door; the trap; the turns
  },
  // The Atlas Library: the star atlases in their presses, frozen into blocks, the great globe in its horizon ring on the
  // reading floor; from the pier well's trap the one long stair up the shelves to the reading floor, between the star
  // time door and the cistern's. The first time, a ward burns on the reading lights: put them out. A mad astronomer
  // among the atlas presses under it, the first; under the vault over the reading floor the frost moths again.
  observatory_7m(r, K) {
    K.air(1, 2, 38, 47);
    K.down(5, 23, 25); deck(r, K, 1, 38, 23);   // the long stair up the shelves to the reading floor
    K.candles(23, 10, 24); K.candles(48, 4, 20);
    K.foe('astronomer', 3, 48);   // by the atlas presses, alone: the first
    K.foe('illusionist', 38, 48).foe('illusionist', 19.5, 23);   // the presses' far end; the reading floor, midway between its doors
    K.foe('frostmoth', 17, 6).foe('frostmoth', 23, 8);   // the moths met again, under the vault over the reading floor
    r.debut = 'astronomer';
    r.calm = [[1, 13, 38, 23], [8, 27, 34, 48]];   // the reading floor (the cistern's door, star time's); the well's trap
    r.scen = { type: 'snuff', title: 'THE READING LIGHTS', text: 'A WARD BURNS ON THE LIBRARY\'S READING LIGHTS. PUT OUT EVERY ONE.', won: 'THE LIBRARY IS DARK',
      pool: ['folio', 'rimescholar'], points: [P(14, 23), P(28, 23), P(10, 48), P(22, 48)], max: 3, every: 110 };
  },
};
// The small rooms the plan fills itself (the gate and the passage, the fonts, the wayrings, the relic's cell, the
// secrets) are laid out by it. The Seer's dome is the lord's, and not remade with the rest: it keeps the old library.
const seer = (r, K) => {
  K.skin('ob_glaze', 'ob_crush', 'ob_slot', 2, 0.28).fog('#0d0b18').tone(0.7, ['#b9c4d6', '#8f98b5', '#6a7095', '#353558', '#24223f']).wall('ob_glaze', 0, 0, K.W - 1, K.H - 1, 0.72).band('par_shutter', 1, K.W - 2, 16, { dim: 0.42 }).platKind('obp_gallery_ice')
    .prop('bgobj/obb_equator', 12, K.H - 2, { dim: 0.16 }).prop('extras/ex_capital', 7, K.H - 2).prop('extras/ex_capital', K.W - 8, K.H - 2);
  r.plateHand = {}; for (let j = 0; j < r.ch; j++) for (let i = 0; i < r.cw; i++) r.plateHand[i + ',' + j] = [];
};

export function buildObservatory(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); open(r, K, () => f(r, K)); if (AFTER[r.id]) AFTER[r.id](); return; }
  buildRoom(r); if (r.kind === 'boss') return seer(r, kit(r));
  r.noPlate = true; if (r.id === 'observatory_7a') r.wsky = stacksDeep({ up: 30 }); else night(r);
}

// a room of the plan's own, set down with its own name (not the castle's running count, so no other room's name moves)
function room(id, x, y, cw, ch, kind, o = {}) {
  const Ar = AREA.observatory, r = new CastleRoom(id, Ar, x, y, cw, ch, kind);
  for (const [cx, cy] of cellsOf(r)) occ.set(cell(cx, cy), id);
  Object.assign(r, o); ROOMS[id] = r; Ar.rooms.push(r); return r;
}
// no way between a and b
function cut(a, b) { ROOMS[a].links = ROOMS[a].links.filter((l) => l.to !== b); ROOMS[b].links = ROOMS[b].links.filter((l) => l.to !== a); }
function O(s) { return 'observatory_' + s; }   // (declared, so the castle may lay the plan while this module is still loading)
// The Observatory's own changes to the castle's plan. The dome track (a room of its own on the roof east of the transit
// room's font: its trap into the chair's rack). The corkscrew's crown opens into the wayring under star time (the main
// way up). The cistern's cracked floor over the fall, and the fall's foot over the grotto (the grotto's stair climbs
// into it). The east side comes down by traps only fallen through: the chair's rack into the instrument gallery, the
// gallery into the armillary hall's gallery and down the cold stair, the computing room into the optics store. The
// lens mill keeps no way up into the pier well. Doors at height: the lancet's on the observers' bench, the midway font's and
// the leap secret's on corbels; the hatches over their stairs.
export function planObservatory({ relink, join }) {
  room(O('walk'), 38, -10, 3, 1, 'room');
  join(O('cy'), 37, -10, O('walk'), 38, -10);   // the font's door onto the dome track
  join(O('walk'), 39, -10, O('7k'), 39, -9, { hx: 22, drop: true });   // the track's trap into the chair's rack
  join(O('cv'), 36, -8, O('7c'), 36, -7, { hx: 6 });   // the wayring's trap: the corkscrew's crown
  join(O('7r'), 33, -9, O('7l'), 33, -8, { hx: 26, drop: true });   // the cistern's cracked floor
  join(O('7l'), 33, -5, O('7p'), 33, -4, { hx: 11 });   // the grotto's hole under the fall's pool
  cut(O('7k'), O('7j')); join(O('7k'), 39, -8, O('7j'), 39, -7, { hx: 14, drop: true });   // the rack's trap
  cut(O('7j'), O('7d')); join(O('7j'), 38, -7, O('7d'), 38, -6, { hx: 12, drop: true });   // into the hall's gallery
  cut(O('7j'), O('7e')); join(O('7j'), 40, -7, O('7e'), 40, -6, { hx: 10, drop: true });   // down the cold stair
  cut(O('7h'), O('7f')); join(O('7h'), 41, -5, O('7f'), 41, -4, { hx: 26, drop: true });   // the computing room's old stair well
  cut(O('7g'), O('7i'));
  relink(O('7o'), O('7f'), { fa: 19 });   // the lancet's door on the observers' bench
  relink(O('7c'), O('cw'), { fa: 5 });   // the midway font on its corbel over the turn
  relink(O('7c'), O('d1'), { fa: 9 });   // the leap secret's on its corbel by the long flight's head
  relink(O('7n'), O('7s'), { hx: 26 });
  relink(O('7m'), O('7i'), { hx: 19 });
}
