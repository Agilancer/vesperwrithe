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
// lancet. A computing room off the cold stair drops into the optics store. Rules: docs/WORLD_DIRECTIVE.md,
// docs/LEVEL_DESIGN.md. Art: docs/OBSERVATORY_ART.md, docs/OBSERVATORY_CATALOG.md.
import { TILE, ROOMS, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, AREA, CastleRoom, occ, K as cell, cellsOf } from '../castle.js';
import { kit } from '../areakit.js';

const STONE = ['#b9c4d6', '#8f98b5', '#6a7095', '#353558', '#24223f'];   // the stairs' treads and strings: the tower's pale ashlar
const ICE = ['#cceeee', '#8cc4d2', '#5296b4', '#1c4874', '#122a52'];     // a flight sheathed in ice (the cold stair, the pier well)
const OAK = ['#b3824a', '#8a5a30', '#653c22', '#45271a', '#2b1814'];     // a timber room's flights (the library, the computers)
const BRASS = ['#3b2010', '#a8721c', '#d9a633', '#a8721c', '#6e4312', '#3b2010'];   // a brass rail (the gold ramp)
const LIP = 'obp_landing', INK = '#0d0b18';
const F = (K, floor = 'ob_slate', ceil = 'ob_vault', fill = 'ob_glaze', tones = STONE) => K.skin(fill, floor, ceil, 2, 0.28).fog(INK).tone(0.7, tones);
// the room laid out by hand; its doorways read as doorways (src/rooms.js flightAt) while its stairs are planned, then cut
const open = (r, K, f) => {
  shellOf(r);
  r.trialDoors = () => r.links.filter((l) => l.dir === 'W' || l.dir === 'E').map((l) => { const y = l.j * 25 + l.f, x = l.dir === 'W' ? 0 : r.w - 1; return { x: x * TILE, y: (y - 4) * TILE, w: TILE, h: 4 * TILE, trial: true }; });
  f(); delete r.trialDoors; cutLinks(r);
};
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// Stairs laid by hand. A turn at a landing four deep on an end wall: the first flight climbs a steps from row F to the
// landing; the second springs from its wall end and climbs back over the first to row T. turnW: on the west wall;
// turnE: on the east wall. Each returns the column of the second flight's head.
const turnW = (K, F, T, a) => { const R = F - a, n = R - T; K.down(5, R, a).plat(1, 4, R, LIP).up(2, R - 1, n); return n + 1; };
const turnE = (K, F, T, a) => { const R = F - a, n = R - T; K.up(35 - a, F - 1, a).plat(35, 38, R, LIP).down(38 - n, T, n); return 38 - n; };
// a door's own corbel (the leaf at rest on it) on the west wall (or the east: e), on row y, w wide
const corbel = (K, y, e = false, w = 3) => K.plat(e ? 39 - w : 1, e ? 38 : w, y, LIP);
// the lip under a hatch six wide from x0, from beside the head c of the flight up to it (climbing toward d)
const lip = (K, x0, c, d) => { K.air(x0, 0, x0 + 5, 1); if (d > 0) K.plat(c + 1, Math.max(c + 1, x0 + 5), 2, LIP); else K.plat(Math.min(x0, c - 1), c - 1, 2, LIP); };
// a deck on row y from x0 to x1, run by run (a flight's head in it parts it)
const deck = (r, K, x0, x1, y, kind) => { let a = null; for (let x = x0; x <= x1 + 1; x++) { const air = x <= x1 && r.at(x, y) === T.AIR; if (air && a === null) a = x; if (!air && a !== null) { K.plat(a, x - 1, y, kind); a = null; } } };
// cracked ice over a floor trap six wide from x0 (laid after the ways are cut): solid until the Grave Dive breaks it
function cracked(r, x0) {
  const y0 = r.h - 2; for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x0 + 5; x++) { r.set(x, y, T.SOLID); r.bm[y * r.w + x] = 4; }
  r.crack = { x0, y0, x1: x0 + 5, y1: y0 + 1 };
}
const AFTER = {};   // what is laid in a room once its ways are cut
const none = (r) => { r.plateHand = {}; for (let j = 0; j < r.ch; j++) for (let i = 0; i < r.cw; i++) r.plateHand[i + ',' + j] = []; };   // the district's plate stays off: the wing's own library dresses its walls

const ROOM = {
  // ARRIVE. The Refractor Lancet: through the false wall from the Clockwork Tower, the wing's east lancet, where the
  // frost came in through the glass and took the brass refractor trained on it into a block of ice; the observers'
  // bench raised at the west end, the optics store's door on it.
  observatory_7o(r, K) {
    F(K, 'ob_slate', 'ob_vault', 'ob_glaze'); K.air(1, 2, 38, 22);
    K.solid(1, 19, 8, 22).down(9, 19, 4, 22);   // the observers' bench, its steps down to the floor
    K.wall('ob_glaze', 0, 0, 39, 24, 0.7).wall('ob_slit', 27, 3, 34, 18, 0.4).band('par_presses', 13, 26, 23, { dim: 0.45 });
    K.prop('bgobj/obb_prison', 30.5, 23, { dim: 0.12 }).prop('sf_finder', 7, 19).prop('sw_quarter', 4.5, 15).prop('sf_earth', 18, 23).prop('sx_folio', 14, 23)
      .prop('sw_bracket', 22, 16).prop('extras/ex_fern', 25, 8).prop('sx_drift', 31, 23);
    K.candles(19, 6); K.candles(23, 16, 24);
    K.foe('illusionist', 19, 23).foe('gazehead', 20, 8).foe('gazehead', 24, 5);   // midway between the doors; under the vault
    r.calm = [[1, 2, 15, 23], [23, 2, 38, 23]];   // the bench and the store's door; the false wall's door
    none(r);
  },
  // The Optics Store: the observatory's glass, its lenses in their presses and crates, the lens elevator's cage stopped
  // half way down; the font by the door from the lancet. Over it, a trap in the vault from the computing room: only
  // fallen through.
  observatory_7f(r, K) {
    F(K, 'ob_split_deck', 'ob_ice_oak', 'ob_oak', OAK); K.air(1, 2, 38, 22);
    K.plat(5, 12, 19, 'obp_box');   // the presses' caps
    K.plat(16, 21, 14, 'obp_lift');   // the lens elevator's cage on its sling
    K.wall('ob_oak', 0, 0, 39, 24, 0.7).wall('ob_vitrine', 4, 7, 13, 18, 0.4);
    K.prop('sf_lenses', 13, 23).prop('sf_case', 22, 23).prop('sw_boxes', 33, 15).prop('sf_tongs', 24.5, 23).prop('sx_lens', 18, 23).prop('extras/ex_beads', 15, 8);
    K.candles(23, 7, 20); K.candles(19, 9);
    K.ent('save', 33, 23, { id: r.id }).ent('chest', 7, 19, { item: 'arms', id: r.id });
    none(r);
  },
  // The Cold Stair: the observatory's east stair, its bell tower: from the lancet's door over the stair's foot, the one
  // long flight up the shaft from its plinth to the bell deck (the armillary hall's door, the computing room's), the time
  // bell frozen in its frame over the deck; the instrument gallery's trap in the vault, only fallen through. At the foot,
  // the wayring.
  observatory_7e(r, K) {
    F(K, 'ob_powder', 'ob_vault', 'ob_glaze', ICE); K.air(1, 2, 38, 72);
    K.solid(24, 69, 30, 72).down(31, 69, 4, 72);   // the plinth, its steps down to the lancet's door
    K.down(7, 48, 21);   // the long flight from the plinth up to the bell deck
    deck(r, K, 1, 38, 48, 'obp_gallery_ice');   // the bell deck, over the flight's head
    K.wall('ob_glaze', 0, 0, 39, 74, 0.7).wall('ob_slit', 22, 5, 29, 24, 0.4).band('par_corridor', 1, 23, 73, { dim: 0.44 });
    K.prop('bgobj/obb_matins', 30, 48, { dim: 0.18 }).prop('sw_pull', 36, 42).prop('extras/ex_runs', 12, 30).prop('extras/ex_fault', 28, 12).prop('extras/ex_runs', 20, 60)
      .prop('sw_bracket', 4, 66).prop('sf_bank', 8, 73).prop('extras/ex_crust', 34, 62);
    K.candles(73, 18); K.candles(48, 3);
    K.foe('illusionist', 19, 73).foe('illusionist', 20, 73);   // on the stair's foot, midway between the doors
    K.foe('gazehead', 28, 14).foe('gazehead', 34, 6).foe('gazehead', 22, 4).foe('witch', 20, 18).foe('witch', 32, 22).foe('witch', 26, 9).foe('witch', 36, 15);   // in the shaft over the bell, clear of the trap's fall
    r.calm = [[23, 52, 38, 73], [1, 52, 15, 73], [1, 27, 38, 48]];   // the lancet's door; the wayring's; the bell deck (the hall's door, the computers', under the gallery's trap)
    none(r);
  },
  // SET PIECE. The Armillary Hall: the great armillary on its dais, three circles on a fluted brass foot, the models of the
  // heavens along the wall; over the west end the gallery round the dome on its brackets, the instrument gallery's trap
  // over it, a purse on it: seen from the floor, reached only by coming down through that trap. The first time, the
  // Seer's host comes for the globe of the heavens: keep it.
  observatory_7d(r, K) {
    F(K, 'ob_zodiac', 'ob_heavens', 'ob_glaze'); K.air(1, 2, 78, 47);
    K.solid(50, 45, 66, 47).up(47, 47, 3, 47).down(67, 45, 3, 47);   // the armillary's dais
    K.plat(1, 30, 16, 'obp_gallery');   // the gallery round the dome
    K.wall('ob_glaze', 0, 0, 79, 49, 0.7).wall('ob_bear', 1, 2, 78, 15, 0.45).band('par_rings', 1, 44, 48, { dim: 0.42 });
    K.prop('bgobj/obb_armillary', 58, 45, { dim: 0.12 }).prop('sf_survey', 72, 48).prop('sw_plan', 10, 41).prop('sx_hasp', 30, 48)
      .hang('sc_ecliptic', 40, 2).prop('sf_upset', 75, 48);
    K.candles(48, 14, 44, 74); K.candles(45, 53, 63);
    K.ent('chest', 4, 16, { item: 'gold', id: r.id, far: true });   // on the gallery: come down to from the instrument gallery
    K.foe('rimescholar', 30, 48).foe('astrologer', 40, 48).foe('gazehead', 40, 22);
    r.calm = [[54, 27, 78, 48], [1, 27, 18, 48], [1, 2, 30, 16]];   // the cold stair's door; the hoist lodge's; the gallery under the trap
    r.scen = { type: 'ward', title: 'THE CONJUNCTION', text: 'THE SEER\'S HOST WANTS THE GLOBE OF THE HEAVENS BROKEN. KEEP THEM OFF IT.', note: 'KEEP THE GLOBE', won: 'THE GLOBE IS KEPT', lost: 'THE GLOBE IS BROKEN',
      keep: { x: P(38, 48)[0], y: 48 * TILE, ref: 'large/lg_atlas', hp: 14 },
      waves: [[at('rimescholar', 18, 48), at('harpy', 56, 30)], [at('astrologer', 20, 48), at('rimescholar', 58, 45), at('harpy', 24, 30)], [at('rimescholar', 56, 45), at('harpy', 30, 28)]] };   // from both sides of the hall; the last the smallest
    none(r);
  },
  // The Hoist Lodge: where the observers' stores came up from the Long Library's high gate on the hoist, its sheave in
  // the vault over the trap (the Spire Leap's way up; dropped through, the short way back down to the Library); the
  // tally of ascents on the wall, the sledges, the stores' loft at the west end, a chest of arms on it.
  observatory_7b(r, K) {
    F(K, 'ob_split_deck', 'ob_ice_oak', 'ob_oak', OAK); K.air(1, 2, 38, 22);
    K.plat(2, 11, 17, 'obp_baulk');   // the stores' loft
    K.wall('ob_oak', 0, 0, 39, 24, 0.7).wall('ob_glaze', 26, 2, 38, 22, 0.66);
    K.hang('sc_block', 33.5, 2).prop('sw_log', 25, 16).prop('sf_sledge', 19, 23).prop('sf_trunk', 6, 17).prop('sf_coil', 14, 23).prop('sf_hod', 10, 17).prop('sx_drift', 29, 23).prop('extras/ex_scour', 36, 12);
    K.candles(23, 22); K.candles(17, 3);
    K.ent('chest', 9, 17, { item: 'arms', id: r.id });
    K.foe('illusionist', 6, 17).foe('gazehead', 18, 7).foe('gazehead', 22, 4);   // on the loft by the arms; under the sheave
    r.calm = [[1, 2, 15, 23], [23, 2, 38, 23]];   // the corkscrew's door; the trap and the hall's door
    none(r);
  },
  // SET PIECE, the main way up. The Corkscrew: the observatory's stair tower, four storeys from the lens mill's door at
  // its foot to the wayring's trap under the dome. The hoist lodge's door on the second floor's deck, the midway font
  // on a corbel over the turn above it, the gaol secret's door on the third floor's deck, and from the turn on the east
  // wall the long flight the whole height of the top storey, the leap secret's door on a corbel by its head.
  observatory_7c(r, K) {
    F(K, 'ob_powder', 'ob_vault', 'ob_glaze'); K.air(1, 2, 38, 97);
    turnE(K, 98, 73, 12);   // the foot to the second floor: east to the landing, back west up through the deck
    turnW(K, 73, 48, 12); corbel(K, 55);   // the second floor to the third: west to the landing, back east (the font's corbel over the turn)
    K.up(19, 47, 16).plat(35, 38, 32, LIP);   // the third floor up east to the turn on the east wall
    K.down(8, 2, 30); lip(K, 6, 8, -1); corbel(K, 9, false, 6);   // the long flight back west to the wayring's trap; the secret's corbel by its head
    deck(r, K, 1, 38, 73, 'obp_gallery'); deck(r, K, 1, 38, 48, 'obp_gallery');
    K.wall('ob_glaze', 0, 0, 39, 99, 0.7).wall('ob_slit', 24, 5, 31, 20, 0.4).band('par_corridor', 1, 22, 98, { dim: 0.44 }).wall('ob_pack', 26, 50, 38, 72, 0.5);
    K.prop('sw_bracket', 12, 92).prop('extras/ex_runs', 32, 80).prop('sw_bracket', 30, 66).prop('extras/ex_fern', 26, 40).prop('sw_bracket', 6, 40).prop('extras/ex_thaw', 20, 14)
      .prop('sw_east', 30, 22).prop('extras/ex_crust', 14, 58).prop('sf_wick', 33, 73).prop('sf_wick', 36, 32);
    K.candles(98, 8, 16); K.candles(73, 21); K.candles(48, 30);
    K.foe('icewraith', 30, 18);   // in the well of the stair, alone: the first
    K.foe('witch', 28, 62).foe('rimescholar', 30, 48).foe('astrologer', 10, 73);
    r.debut = 'icewraith';
    r.calm = [[20, 10, 38, 28], [28, 50, 38, 73], [1, 50, 8, 61], [1, 27, 16, 48], [33, 26, 38, 32], [1, 2, 16, 12], [1, 77, 14, 98]];   // the wraith; the hoist lodge's door; the font's corbel; the gaol secret's door; the turn; the trap and the leap secret's corbel; the lens mill's door
    none(r);
  },
  // Star Time: the regulators along the wall and the master dial, the clocks the observers set their sightings by,
  // stopped, in the hall under the setting floor. From the wayring's door, up the steps of the clock-setters' dais and
  // the long flight from it to the setting floor (the font's door at its east end); on the floor, up the steps of the
  // sighting plinth and back east from it to the transit room's trap. Over the hall's west end the atlas library's
  // balcony. A glacier knight on the dais, the first; under the vault over the balcony the ice wraiths again.
  observatory_7n(r, K) {
    F(K, 'ob_slate', 'ob_vault', 'ob_bear'); K.air(1, 2, 38, 47);
    K.solid(1, 44, 4, 47).down(5, 44, 4, 47);   // the clock-setters' dais, its steps
    K.up(2, 43, 21);   // from the dais up east to the setting floor
    K.solid(23, 23, 38, 24).plat(18, 21, 23, 'obp_rule');   // the setting floor (a deck over the flight's head)
    K.solid(12, 19, 17, 23).down(18, 19, 4);   // the sighting plinth, its steps up from the floor
    K.up(13, 18, 17); lip(K, 26, 29, 1);   // from the plinth back east to the transit room's trap
    K.plat(1, 11, 23, 'obp_rule');   // the library's balcony
    K.wall('ob_bear', 0, 0, 39, 49, 0.7).band('par_regulators', 9, 38, 48, { dim: 0.44 }).wall('ob_glaze', 23, 2, 38, 22, 0.66);
    K.prop('bgobj/obb_astronomical', 30, 48, { dim: 0.16 }).prop('large/lg_regulator', 30, 23).prop('sw_east', 24, 40).prop('sw_pull', 5, 17).prop('extras/ex_flake', 22, 8).prop('sx_hasp', 14, 48)
      .prop('sf_noon', 15, 19).prop('sw_sight', 34, 15);
    K.candles(48, 12, 34); K.candles(23, 25); K.candles(23, 4);
    K.foe('glacialknight', 4, 44);   // on the clock-setters' dais, alone: the first
    K.foe('rimescholar', 12, 48).foe('rimescholar', 17, 48);   // the hall's west end
    K.foe('icewraith', 4, 6).foe('icewraith', 8, 9).foe('gazehead', 6, 3);   // the wraiths met again, under the vault over the balcony, a cyclops head with them
    r.debut = 'glacialknight';
    r.calm = [[1, 30, 16, 47], [22, 27, 38, 48], [1, 13, 7, 23], [22, 13, 38, 23], [20, 2, 36, 10]];   // the knight; the wayring's door; the library's; the font's; the trap
    none(r);
  },
  // The calm before the lord. The Transit Room: the meridian slit in the drum and, on the brass meridian line in the
  // floor, the twin-pier transit locked in ice, the noon bench, the transit bay; star time's trap in its floor, the font
  // off its east end, the Seer's door at its west end. Nothing lives here.
  observatory_7s(r, K) {
    F(K, 'ob_meridian', 'ob_vault', 'ob_glaze'); K.air(1, 2, 78, 22);
    K.plat(52, 61, 19, 'obp_rule');   // the noon bench
    K.wall('ob_glaze', 0, 0, 79, 24, 0.7).wall('ob_slit', 14, 3, 21, 15, 0.55).wall('ob_arc', 64, 6, 71, 13, 0.55);
    K.prop('large/lg_transit', 17.5, 23).prop('bgobj/obb_passage', 44, 23, { dim: 0.16 }).prop('sf_noon', 56, 19).prop('sf_plumb', 66, 23).prop('sw_sight', 10, 14).prop('sx_thread', 36, 23)
      .prop('extras/ex_division', 70, 18);
    K.candles(23, 12, 30, 50, 72);
    none(r);
  },
  // The Dome Track: out on the roof, the walkway on the rails the dome turned on, round the drum under the open sky, the
  // observatory's cupolas on the ridge and Velscour across the gulf; from the font's door over the drum's curb to the
  // track's trap, which drops into the observing chair's rack (the short way back down the east side), and on to the
  // parapet's end. A tower falcon over the track, the first.
  observatory_walk(r, K) {
    K.skin('ob_pack', 'ob_teeth', null, 2, 0.26).tone(0.7, STONE, true); r.outdoor = true;
    K.par('par_sil_squall', 0.06, 23, { ground: INK }).par('par_sil_castle', 0.16, 23, { dim: 0.3, ground: INK }).par('par_sil_dome', 0.4, 23, { dim: 0.42, ground: INK });
    K.air(1, 0, 118, 22);
    K.up(24, 22, 6, 22).solid(30, 17, 48, 22).down(49, 17, 6, 22);   // over the drum's curb
    K.plat(96, 104, 17, 'obp_runner');   // a length of the dome's track, broken off on its rollers
    K.band('par_sil_teeth', 1, 118, 23, { dim: 0.3 });
    K.prop('sf_wind', 36, 17).prop('sf_sundial', 84, 23).prop('sx_drift', 12, 23).prop('sx_drift', 110, 23).prop('sf_coil', 76, 23);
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
    F(K, 'ob_slate', 'ob_vault', 'ob_oak', OAK); K.air(1, 2, 38, 47);
    K.plat(20, 27, 16, 'obp_sling').plat(28, 34, 32, 'obp_sling');   // the slung seats
    K.pole(35, 2, 47, BRASS).pole(37, 2, 47, BRASS);   // the chair's toothed rail
    K.wall('ob_oak', 0, 0, 39, 49, 0.7).band('par_shutter', 1, 38, 23, { dim: 0.45 });
    K.prop('large/lg_chair', 31, 48).prop('sw_mantle', 6, 42).prop('sf_foot', 22, 48).prop('extras/ex_rib', 12, 2).prop('sx_flakes', 26, 48);
    K.candles(48, 4);
    K.foe('starwisp', 8, 30);   // in the shaft, alone: the first
    K.foe('falcon', 33, 27).foe('falcon', 37, 30).foe('gazehead', 30, 24);   // the falcons met again, on the chair's rail, a cyclops head by them
    K.foe('gazehead', 32, 40).foe('gazehead', 26, 30);   // in the shaft, out of sight of the trap and the door
    r.debut = 'starwisp';
    r.calm = [[1, 20, 16, 40], [16, 0, 32, 17], [1, 27, 9, 48], [10, 40, 24, 48]];   // under the track's trap; the watch room's door; the gallery's trap
    none(r);
  },
  // The Watch Room: where the observers warmed themselves between watches, the stove and the kettle on its brazier long
  // cold, the window seat; off its west end, behind a ledge only the Spire Leap or the Bat Wing reaches, a secret. The
  // first time, the frost comes in with the dark: kindle the watch fires. Under the vault the star wisps again.
  observatory_7q(r, K) {
    F(K, 'ob_split_deck', 'ob_ice_oak', 'ob_oak', OAK); K.air(1, 2, 38, 22);
    K.plat(16, 24, 18, 'obp_seat');   // the window seat
    K.wall('ob_oak', 0, 0, 39, 24, 0.7).wall('ob_bloom', 15, 5, 25, 14, 0.6);
    K.prop('sf_stove', 6, 23).prop('sf_kettle', 28, 23).prop('sf_ash', 13, 23).prop('sf_chair', 32, 23).prop('sw_mantle', 34, 15).prop('sf_upset', 22, 23);
    K.ent('brazier', 10, 23, { kindle: true }).ent('brazier', 20, 18, { kindle: true }).ent('brazier', 30, 23, { kindle: true });
    K.foe('illusionist', 19.5, 23).foe('starwisp', 17, 5).foe('starwisp', 22, 4);   // midway between the doors; the wisps met again, under the vault over the seat
    r.calm = [[1, 2, 14, 23], [23, 2, 38, 23]];   // the secret's door; the rack's
    r.scen = { type: 'kindle', title: 'THE WATCH FIRES', text: 'THE WATCH FIRES ARE COLD, AND THE DARK COMES IN WITH THE FROST. KINDLE EVERY BRAZIER.', note: 'KINDLE THE WATCH FIRES', won: 'THE WATCH FIRES BURN',
      pool: ['rimescholar', 'screecher', 'witch'], max: 3, every: 120 };
    none(r);
  },
  // The Instrument Gallery: the long room of the instrument presses, behind their frosted glass the sextants, dials and
  // globes, the stopped orrery in its bay; fallen into from the chair's rack, two traps in its floor: into the
  // armillary hall's gallery, and down the cold stair (the short way back to the lancet). A rime archer on the presses,
  // the first.
  observatory_7j(r, K) {
    F(K, 'ob_slate', 'ob_vault', 'ob_vitrine'); K.air(1, 2, 118, 22);
    K.plat(30, 38, 19, 'obp_box').plat(100, 110, 19, 'obp_box');   // the presses' caps
    K.solid(64, 21, 78, 22).up(62, 22, 2, 22).down(79, 21, 2, 22);   // the orrery's plinth
    K.wall('ob_vitrine', 0, 0, 119, 24, 0.7).band('par_presses', 22, 46, 23, { dim: 0.44 }).band('par_presses', 96, 116, 23, { dim: 0.44 });
    K.prop('bgobj/obb_orrery', 71, 21, { dim: 0.16 }).prop('large/lg_sextant', 12, 23).prop('large/lg_atlas', 88, 23).prop('sf_case', 52, 23).prop('sw_quarter', 58, 14)
      .prop('sw_sight', 26, 15).prop('sx_lens', 46, 23).prop('extras/ex_beads', 104, 9);
    K.candles(23, 24, 50, 84); K.candles(19, 33);
    K.foe('frostarcher', 106, 19);   // on the presses, alone: the first
    K.foe('rimescholar', 5, 23).foe('astrologer', 22, 23).foe('rimescholar', 26, 23).foe('astrologer', 30, 23).foe('rimescholar', 33, 19).foe('astrologer', 37, 19)   // the west presses
      .foe('rimescholar', 75, 21).foe('astrologer', 83, 23);   // by the orrery
    r.debut = 'frostarcher';
    r.calm = [[44, 2, 70, 23], [6, 2, 22, 23], [86, 2, 118, 23]];   // under the rack's trap; the hall's trap; the cold stair's
    none(r);
  },
  // The Computing Room: the human computers' long desks in two tiers under the ephemerides pinned along the walls, the
  // last calculation left under the snow; the stair up to the upper desks over the record press. In its floor the old
  // stair well into the optics store, only fallen through. A stormcaller among the desks, the first; at the stair's foot
  // the rime archers again.
  observatory_7h(r, K) {
    F(K, 'ob_split_deck', 'ob_ice_oak', 'ob_papers', OAK); K.air(1, 2, 78, 47);
    K.solid(60, 30, 78, 47); K.up(42, 47, 18);   // the record press, and the stair up to the upper desks on it
    K.plat(8, 18, 36, 'obp_rule');   // a desk's shelf
    K.wall('ob_papers', 0, 0, 79, 49, 0.7).band('par_computers', 1, 40, 48, { dim: 0.44 }).band('par_maps', 60, 78, 30, { dim: 0.44 });
    K.prop('large/lg_desk', 70, 30).prop('large/lg_desk', 14, 48).prop('sf_chair', 8, 48).prop('sf_ink', 66, 30).prop('sw_sum', 30, 40).prop('sx_folio', 50, 48).prop('sw_plan', 40, 22)
      .prop('extras/ex_dust', 34, 48);
    K.candles(48, 20, 52); K.candles(30, 62, 76);
    K.ent('chest', 76, 30, { item: 'gold', id: r.id });
    K.foe('stormcaller', 70, 30);   // among the upper desks, alone: the first
    K.foe('frostarcher', 37, 48).foe('frostarcher', 40, 48).foe('augur', 34, 48);   // the archers met again, at the stair's foot, a crow augur with them
    K.foe('augur', 20, 48).foe('augur', 27, 48).foe('augur', 30, 48).foe('augur', 46, 48).foe('augur', 50, 48).foe('augur', 56, 48);   // along the lower desks
    r.debut = 'stormcaller';
    r.calm = [[58, 18, 78, 30], [1, 27, 18, 48], [22, 27, 36, 48]];   // the stormcaller's desks; the cold stair's door; the trap
    none(r);
  },
  // The Lens Mill: where the observatory ground its own glass, the laps and treadles frozen beside the cooling trough on
  // the grinding stage, the crates of harvest ice for the laps; between the corkscrew's foot and the grotto under the
  // fall. A rime wolf on the mill floor, the first.
  observatory_7g(r, K) {
    F(K, 'ob_slate', 'ob_vault', 'ob_glaze'); K.air(1, 2, 78, 22);
    K.solid(52, 19, 70, 22).up(48, 22, 4, 22).down(71, 19, 4, 22);   // the grinding stage
    K.wall('ob_glaze', 0, 0, 79, 24, 0.7).band('par_polish', 46, 76, 23, { dim: 0.44 }).wall('ob_wedge', 1, 10, 20, 22, 0.62);
    K.prop('large/lg_lathe', 61, 19).prop('sf_quarry', 24, 23).prop('sf_pail', 29, 23).prop('sf_tools', 12, 23).prop('sf_lenses', 34, 23).prop('extras/ex_spill', 58, 19).prop('sw_boxes', 40, 14);
    K.candles(23, 8, 38); K.candles(19, 54, 68);
    K.foe('rimewolf', 36, 23);   // on the mill floor, alone: the first
    K.foe('rimescholar', 56, 19).foe('augur', 22, 23).foe('astrologer', 60, 19);
    r.debut = 'rimewolf';
    r.calm = [[26, 8, 48, 23], [1, 2, 20, 23], [62, 2, 78, 23]];   // the wolf's floor; the grotto's door; the corkscrew's
    none(r);
  },
  // The Ice Grotto: the lost room under the fall, where the cistern's water came through the vault and froze round the
  // ribs of the old room: the blocks the ice broke into, piled against the west wall (the rime wolves' den, met again),
  // and the stair of ice from the mill's door up across the room to the hole in the vault, the frozen pool at the fall's
  // foot over it. A crystal spider in the vault over the stair, the first.
  observatory_7p(r, K) {
    F(K, 'ob_crush', 'ob_vault', 'ob_pack', ICE); K.air(1, 2, 38, 22);
    K.solid(1, 15, 4, 22).down(5, 15, 8, 22);   // the ice blocks against the west wall, the steps down from them
    K.down(13, 2, 21); lip(K, 11, 13, -1);   // the stair of ice from the floor by the mill's door up west to the hole in the vault
    K.wall('ob_pack', 0, 0, 39, 24, 0.7).band('par_grotto', 14, 38, 23, { dim: 0.42 });
    K.prop('sf_needle', 21, 23).prop('sx_cake', 25, 23).prop('extras/ex_thaw', 28, 10).prop('sf_urn', 17, 23).prop('extras/ex_fern', 8, 6);
    K.candles(23, 26);
    K.ent('chest', 28, 23, { item: 'gold', id: r.id });
    K.foe('crystalspider', 26, 2);   // in the vault over the stair, alone: the first
    K.foe('rimewolf', 2, 15).foe('rimewolf', 4, 15).foe('illusionist', 18, 23);   // the wolves met again, on the blocks; an illusionist on the floor
    r.debut = 'crystalspider';
    r.calm = [[22, 2, 38, 23], [6, 2, 20, 12]];   // the mill's door; under the hole
    none(r);
  },
  // SET PIECE. The Frozen Fall: where the cistern burst and its water fell four storeys down the old light well and froze
  // as it fell, the shafts of ice the height of it and the shelves of ice it threw off; fallen into through the
  // cistern's cracked floor, and from its foot only seen. At its foot the frozen pool, the pier well's door and the
  // grotto's hole in the ice. A purse on the high shelf, seen from the pool, reached only by the fall, the crystal spiders
  // hanging over it.
  observatory_7l(r, K) {
    F(K, 'ob_bubbles', 'ob_vault', 'ob_cataract', ICE); K.air(1, 2, 38, 97);
    K.plat(1, 9, 30, 'obp_shelf').plat(30, 38, 54, 'obp_shelf').plat(1, 8, 76, 'obp_shelf');   // the shelves the fall threw off
    K.wall('ob_glaze', 0, 0, 39, 99, 0.7).wall('ob_cataract', 22, 18, 33, 97, 0.3);
    K.prop('bgobj/obb_burst', 28, 20, { dim: 0.12 }).prop('sf_needle', 10, 98).prop('sf_needle', 33, 98).prop('sx_cake', 26, 98).prop('extras/ex_fault', 6, 60).prop('extras/ex_runs', 34, 40)
      .prop('extras/ex_fern', 4, 22)
      .prop('extras/ex_splinter', 35, 54).prop('extras/ex_splinter', 5, 76).prop('extras/ex_sheath', 20, 98).prop('extras/ex_splinter', 30, 98);
    K.candles(98, 6);
    K.ent('chest', 4, 30, { item: 'gold', id: r.id, far: true });   // on the high shelf: reached only by the fall
    K.foe('sleetsprite', 14, 60);   // in the fall, alone: the first
    K.foe('crystalspider', 3, 2).foe('crystalspider', 7, 2).foe('witch', 8, 25);   // the spiders met again, in the vault over the purse, a witch by them
    K.foe('witch', 30, 40).foe('gazehead', 30, 70).foe('gazehead', 30, 24).foe('gazehead', 31, 50).foe('gazehead', 7, 71).foe('gazehead', 4, 72);   // down the fall
    r.debut = 'sleetsprite';
    r.calm = [[4, 50, 26, 70], [1, 80, 38, 98], [20, 2, 36, 20]];   // the pool (the pier well's door, the grotto's hole); under the cracked floor
    none(r);
  },
  // The Cistern: the observatory's water tank under the roof, half drunk by the frost, the deep water still standing in
  // the tank behind its rim (the Tidebreath dives it for the chest on its floor); where the tank burst, the floor cracked
  // over the fall (the Grave Dive breaks it). A shardling on its rim, the first; over the tank the sleet sprites again.
  observatory_7r(r, K) {
    F(K, 'ob_slate', 'ob_vault', 'ob_wedge'); K.air(1, 2, 38, 22);
    K.solid(10, 16, 12, 22).down(13, 16, 7, 22);   // the tank's rim, its steps
    r.liquids.push({ kind: 'water', x0: 1, y0: 16, x1: 9, y1: 22 });
    K.wall('ob_wedge', 0, 0, 39, 24, 0.7).band('par_cistern', 1, 38, 15, { dim: 0.42 });
    K.prop('extras/ex_fault', 28, 12).prop('sx_cake', 34, 23).prop('extras/ex_thaw', 18, 8).prop('sf_butt', 32, 23);
    K.candles(23, 24); K.candles(16, 14);
    K.ent('chest', 6, 23, { item: 'arms', id: r.id });   // on the tank's floor
    K.foe('shardling', 10, 16);   // on the tank's rim, alone: the first
    K.foe('icewraith', 6, 8).foe('sleetsprite', 3, 5).foe('sleetsprite', 8, 4);   // the sprites met again, over the tank, an ice wraith with them
    r.debut = 'shardling';
    r.calm = [[16, 2, 38, 23]];   // the library's door
    AFTER[r.id] = () => cracked(r, 26);
    none(r);
  },
  // The Well Stair: the observatory's old light well, its stair up the walls in three long flights, each the width of the
  // well, turning on its east wall and its west, from the frozen pool's door to the atlas library's trap; the water clock
  // frozen at its foot. A frost moth in the well, the first; at the foot the shardlings again.
  observatory_7i(r, K) {
    F(K, 'ob_powder', 'ob_vault', 'ob_glaze', ICE); K.air(1, 2, 38, 72);
    K.up(10, 72, 25); deck(r, K, 30, 38, 48, 'obp_gallery_ice');   // from the pool's door up east to the landing on the east wall
    K.down(6, 23, 25).plat(1, 5, 23, LIP);   // back west the width of the well to the turn on the west wall
    K.up(2, 22, 21); lip(K, 19, 22, 1);   // back east to the library's trap
    K.wall('ob_glaze', 0, 0, 39, 74, 0.7).wall('ob_bloom', 8, 4, 30, 18, 0.42).band('par_corridor', 12, 38, 73, { dim: 0.44 });
    K.prop('large/lg_clepsydra', 24, 73).prop('extras/ex_sheath', 4, 73).prop('extras/ex_sheath', 36, 48).prop('extras/ex_fault', 8, 58).prop('sw_bracket', 34, 38).prop('extras/ex_runs', 30, 14)
      .prop('extras/ex_crust', 14, 44).prop('sx_cake', 32, 73);
    K.candles(73, 6, 34); K.candles(48, 31); K.candles(23, 3);
    K.foe('frostmoth', 20, 36);   // in the well, alone: the first
    K.foe('shardling', 33, 73).foe('shardling', 36, 73).foe('rimescholar', 29, 73);   // the shardlings met again, under the first flight, a rime scholar with them
    K.foe('rimescholar', 24, 73).foe('rimescholar', 35, 48);   // by the water clock; on the landing
    r.debut = 'frostmoth';
    r.calm = [[10, 26, 30, 46], [1, 58, 16, 73], [14, 2, 28, 10], [29, 38, 38, 48], [1, 14, 8, 23]];   // the moth; the pool's door; the trap; the turns
    none(r);
  },
  // The Atlas Library: the star atlases in their presses, frozen into blocks, the great globe in its horizon ring on the
  // reading floor; from the pier well's trap the one long stair up the shelves to the reading floor, between the star
  // time door and the cistern's. The first time, a ward burns on the reading lights: put them out. A mad astronomer
  // among the atlas presses under it, the first; under the vault over the reading floor the frost moths again.
  observatory_7m(r, K) {
    F(K, 'ob_split_deck', 'ob_ice_oak', 'ob_oak', OAK); K.air(1, 2, 38, 47);
    K.down(5, 23, 25); deck(r, K, 1, 38, 23, 'obp_folio');   // the long stair up the shelves to the reading floor
    K.wall('ob_oak', 0, 0, 39, 49, 0.7).band('par_atlases', 1, 38, 48, { dim: 0.45 }).band('par_maps', 26, 38, 22, { dim: 0.45 });
    K.prop('bgobj/obb_sphere', 16, 23, { dim: 0.14 }).prop('sf_atlas', 30, 23).prop('sf_rolls', 9, 48).prop('sw_plan', 34, 40).prop('sx_folio', 24, 48).prop('sf_ink', 26, 23);
    K.candles(23, 10, 24); K.candles(48, 4, 20);
    K.foe('astronomer', 3, 48);   // by the atlas presses, alone: the first
    K.foe('illusionist', 38, 48).foe('illusionist', 19.5, 23);   // the presses' far end; the reading floor, midway between its doors
    K.foe('frostmoth', 17, 6).foe('frostmoth', 23, 8);   // the moths met again, under the vault over the reading floor
    r.debut = 'astronomer';
    r.calm = [[1, 13, 38, 23], [8, 27, 34, 48]];   // the reading floor (the cistern's door, star time's); the well's trap
    r.scen = { type: 'snuff', title: 'THE READING LIGHTS', text: 'A WARD BURNS ON THE LIBRARY\'S READING LIGHTS. PUT OUT EVERY ONE.', won: 'THE LIBRARY IS DARK',
      pool: ['folio', 'rimescholar'], points: [P(14, 23), P(28, 23), P(10, 48), P(22, 48)], max: 3, every: 110 };
    none(r);
  },
};
// The small rooms the plan fills itself (the gate and the passage, the fonts, the wayrings, the relic's cell, the
// secrets, the Seer's dome): their own layout, dressed in the wing's stone, ice and brass.
const DRESS = {
  vest: (K, r) => {
    F(K, 'ob_slate', 'ob_vault', 'ob_glaze').wall('ob_glaze', 0, 0, K.W - 1, K.H - 1, 0.7);
    if (r.pass) K.band('par_corridor', 1, 36, 23, { dim: 0.45 }).prop('extras/ex_fault', 35, 17).prop('extras/ex_fern', 33, 8).prop('sx_drift', 30, 23).prop('sw_bracket', 12, 16);   // the false wall to the Clockwork Tower, rime on its joints
    else K.band('par_corridor', 1, K.W - 2, 15, { dim: 0.45 }).prop('sf_sledge', 20, 15).prop('sw_log', 46, 9).prop('sx_drift', 70, 15);   // the high gate's landing over the Library
    none(r);
  },
  save: (K, r) => { F(K, 'ob_slate', 'ob_eye', 'ob_bloom').wall('ob_bloom', 0, 0, 39, 24, 0.7).prop('extras/ex_capital', 9, 23).prop('extras/ex_capital', 30, 23); none(r); },
  warp: (K, r) => { F(K, 'ob_meridian', 'ob_heavens', 'ob_bear').wall('ob_bear', 0, 0, 39, 24, 0.7).prop('extras/ex_iron', 9, 23).prop('extras/ex_iron', 30, 23); none(r); },
  relic: (K, r) => { F(K, 'ob_zodiac', 'ob_heavens', 'ob_bear').wall('ob_bear', 0, 0, 39, 24, 0.7).prop('extras/ex_splinter', 9, 23).prop('extras/ex_splinter', 30, 23).hang('sc_mars', 20, 2); none(r); },
  secret: (K, r) => { F(K, 'ob_crush', 'ob_vault', 'ob_pack').wall('ob_pack', 0, 0, 39, 24, 0.78).prop('extras/ex_thaw', 20, 12).prop(r.side === 'W' ? 'sf_split' : 'sf_butt', r.side === 'W' ? 30 : 9, 23); none(r); },
  boss: (K, r) => {
    F(K, 'ob_crush', 'ob_slot', 'ob_glaze').wall('ob_glaze', 0, 0, K.W - 1, K.H - 1, 0.72).band('par_shutter', 1, K.W - 2, 16, { dim: 0.42 }).platKind('obp_gallery_ice')
      .prop('bgobj/obb_equator', 12, K.H - 2, { dim: 0.16 }).prop('extras/ex_capital', 7, K.H - 2).prop('extras/ex_capital', K.W - 8, K.H - 2);
    none(r);
  },
};

export function buildObservatory(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); open(r, K, () => f(r, K)); if (AFTER[r.id]) AFTER[r.id](); return; }
  buildRoom(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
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
