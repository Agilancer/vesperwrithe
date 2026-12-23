// The Foundry, room by room: the castle's bell foundry, read as the founders worked it. The aqueduct's water comes in at
// the race head (where he comes in from the Drowned Aqueduct, the font beside it) and falls into the blowing house (the
// hub: the great wheel in its pit, the line-shaft gallery over the bellows floor). From there the charging stair climbs
// the furnace stack by its charging platforms to the furnace house (its two tiers: the charging stage, the furnace
// floor) and on down to the runner floor, the wayring and the great casting hall, three storeys under the travelling
// crane, where the casting pit is crossed on the crane's ladles; its trap comes down into the founders' hall, the calm
// before the Forge Tyrant. Over the stair, the core ovens (the Armoury's passage comes down at their west end, in the
// sand store), the scrap store and the bell tower going up, to the pattern shop in two tiers, whose pouring hole drops
// into the casting hall. Under the hub, the loam mill (a font off it) and the moulding pits sunk under its floor; east of
// it the molten runner, still flowing in its culvert under the cooling pit, and beyond it the test house. Three short
// ways back toward the Armoury's side: the sand store's smooth flue (fallen down to the race head, only the Wall Kick
// climbs it), the runner floor's cracked pit cover (the Grave Dive breaks it: the stair under it comes up from the
// cooling pit, by the loam mill's font and the hub), and the molten runner (only the Ember Ward wades it: from the
// founders' hall by the test house back to the loam mill). Its ways up are stairs that turn back at landings; the ways
// down are traps. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/FOUNDRY_ART.md, FOUNDRY_CATALOG.md.
import { TILE, ROOMS, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, AREA, CastleRoom, occ, K as cell, cellsOf } from '../castle.js';
import { kit } from '../areakit.js';
import { stormSky } from '../castlesky.js';

const BRICK = ['#7d6b4d', '#7d5a3e', '#5a3d32', '#3a262a', '#231720'];   // the stairs' treads and strings: toasted firebrick
const OAK = ['#b3824a', '#8a5a30', '#653c22', '#45271a', '#2b1814'];      // a timber room's flights (the crane's oak, the frames)
const POST = ['#2b1814', '#8a5a30', '#653c22', '#2b1814'], LIP = 'fop_vent_ledge', INK = '#0c0a10';
const F = (K, floor = 'fo_floor_glazed_brick', ceil = 'fo_ceil_trusses', fill = 'fo_firebrick_vault', tones = BRICK) => K.skin(fill, floor, ceil, 2, 0.28).fog(INK).tone(0.7, tones);
// the room laid out by hand; its doorways read as doorways (src/rooms.js flightAt) while its stairs are planned, then cut
const open = (r, K, f) => {
  shellOf(r);
  r.trialDoors = () => r.links.filter((l) => l.dir === 'W' || l.dir === 'E').map((l) => { const y = l.j * 25 + l.f, x = l.dir === 'W' ? 0 : r.w - 1; return { x: x * TILE, y: (y - 4) * TILE, w: TILE, h: 4 * TILE, trial: true }; });
  f(); delete r.trialDoors; cutLinks(r);
};
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// Stairs laid by hand. A switchback on an end wall: the first flight climbs to a corbel on the wall, the second turns
// back over it to row T (a hatch's lip, or a deck it comes up through). wallW: on the west wall (corbel in column 1);
// wallE: on the east wall (corbel in column ex). zigW / zigE: free-standing, the first flight a solid plinth of `a`
// steps climbing west / east, the second turning back over it. Each returns the column of the last flight's head.
const wallW = (K, F, T, a) => { const n = F - a - T; K.down(2, F - a, a).plat(1, 1, F - a, LIP).up(2, F - a - 1, n); return n + 1; };
const wallE = (K, ex, F, T, a) => { const n = F - a - T; K.up(ex - a, F - 1, a).plat(ex, ex, F - a, LIP).down(ex - n, T, n); return ex - n; };
const zigW = (K, x1, F, T, a = 4) => { const n = F - a - T; K.down(x1, F - a, a, F - 1).up(x1, F - a - 1, n); return x1 + n - 1; };
const zigE = (K, x1, F, T, a = 4) => { const n = F - a - T; K.up(x1, F - 1, a, F - 1).down(x1 + a - n, T, n); return x1 + a - n; };
// the lip under a hatch six wide from x0, from beside the head c of the flight up to it (climbing toward d)
const lip = (K, x0, c, d) => { K.air(x0, 0, x0 + 5, 1); if (d > 0) K.plat(c + 1, Math.max(c + 1, x0 + 5), 2, LIP); else K.plat(Math.min(x0, c - 1), c - 1, 2, LIP); };
// a deck of boards on row y from x0 to x1, run by run (a flight's head in it parts it)
const deck = (r, K, x0, x1, y, kind) => { let a = null; for (let x = x0; x <= x1 + 1; x++) { const air = x <= x1 && r.at(x, y) === T.AIR; if (air && a === null) a = x; if (!air && a !== null) { K.plat(a, x - 1, y, kind); a = null; } } };
// a cracked cover over a floor trap six wide from x0 (laid after the ways are cut): solid until the Grave Dive breaks it
function cracked(r, x0) {
  const y0 = r.h - 2; for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x0 + 5; x++) { r.set(x, y, T.SOLID); r.bm[y * r.w + x] = 4; }
  r.crack = { x0, y0, x1: x0 + 5, y1: y0 + 1 };
}
const AFTER = {};   // what is laid in a room once its ways are cut

const ROOM = {
  // ARRIVE. The Race Head: the aqueduct's water comes in under the sluice and falls through the grating in the floor
  // to the wheel in the blowing house (the hub's trap). In the west of the vault, the mouth of the sand store's flue: a
  // smooth firebrick shaft (fallen down from the sand store, kicked up: the Wall Kick's way to the Armoury's passage).
  // East, the font. Nothing waits here.
  foundry_69(r, K) {
    F(K, 'fo_floor_spatter', 'fo_ceil_trusses', 'fo_firebrick_vault'); K.air(1, 2, 38, 22);
    K.solid(8, 2, 9, 15).solid(16, 2, 17, 15).wall('fo_firebrick_vault', 10, 0, 15, 15, 0.62);   // the flue's mouth
    K.wall('fo_firebrick_glaze', 0, 0, 39, 24, 0.7).band('par_far_hall', 1, 38, 23, { dim: 0.45 });
    K.prop('aqueduct:large/waterwheel_race', 29, 23, { dim: 0.15 }).prop('sf_pump', 7, 23).prop('extras/ex_trough_damp', 24, 23).prop('sw_fire_buckets', 34, 17).prop('extras/ex_soot_fan', 12.5, 17)
      .prop('extras/ex_pitch_torch', 36, 16);
    K.candles(23, 6, 33);
    r.calm = [[1, 2, 38, 23]];
  },
  // The Sand Store's Flue: a smooth shaft of sooted firebrick from the sand store's floor down to the race head, its
  // soot door at the foot. Nothing to stand on in it: fallen down, kicked up.
  foundry_vent(r, K) {
    K.skin('fo_firebrick_vault', 'fo_floor_charcoal', null, 2, 0.24).fog(INK).tone(0.7, BRICK, true); K.air(10, 0, 15, 24);
    K.wall('fo_firebrick_vault', 10, 0, 15, 24, 0.62).prop('extras/ex_soot_fan', 12.5, 14).prop('extras/ex_soot_fan', 12.5, 6).prop('extras/ex_brick_crack', 11, 20);
    r.noGarrison = true;
  },
  // The Sand Store, at the foot of the Armoury's passage (its trap in the vault): the bins of new sand, loam and burnt
  // sand along the walls, the riddles; in the floor at the west end the soot door of the flue down to the race head.
  foundry_6l(r, K) {
    F(K, 'fo_floor_loam_earth', 'fo_ceil_trusses', 'fo_rammed_sand', OAK); K.air(1, 2, 38, 22);
    lip(K, 17, zigW(K, 4, 23, 2), 1);   // up to the passage's trap: a brick bench west, the flight back east
    K.wall('fo_rammed_sand', 0, 0, 39, 24, 0.7).band('par_sand_store', 1, 38, 23, { dim: 0.45 });
    K.prop('sf_sand_heap', 5, 23).prop('sf_dung_bin', 30, 23).prop('sf_hair_truck', 25, 23).prop('sw_riddles', 4, 16).prop('extras/ex_sand_spill', 22, 23).prop('extras/ex_pitch_torch', 34, 15);
    K.candles(23, 7, 31);
    r.calm = [[1, 2, 38, 23]];   // three ways in on one floor (the passage's trap, the flue, the ovens' door): kept quiet
  },
  // The Core Ovens: three screens of long firebrick ovens under the vent lantern, where the bells' loam cores were dried
  // on their bogies; the drying stages over them. The trap up from the charging stair in the middle of the floor, the
  // sand store west, the bell tower east. The first time, the ovens are fired with the doors shut: get out.
  foundry_6i(r, K) {
    F(K, 'fo_floor_crane_rail', 'fo_ceil_vent_lantern', 'fo_vent_louvres'); K.air(1, 2, 118, 22);
    K.plat(14, 40, 17, 'fop_drying_stage').plat(80, 104, 17, 'fop_drying_stage');   // the drying stages, a double jump up
    K.wall('fo_vent_louvres', 0, 0, 119, 24, 0.7).band('par_core_ovens', 1, 118, 23, { dim: 0.45 });
    K.prop('bgobj/fob_core_oven', 27, 23, { dim: 0.22 }).prop('bgobj/fob_core_oven', 92, 23, { dim: 0.22 }).prop('sf_core_begun', 48, 23).prop('sf_straw_spindle', 70, 23).prop('sf_billets', 110, 23)
      .prop('sx_charcoal', 66, 23).prop('sw_vent_grate', 60, 14).prop('extras/ex_soot_fan', 27, 12).prop('extras/ex_soot_fan', 92, 12);
    K.hang('sc_core_shelf', 52, 2).hang('sc_core_shelf', 74, 2);
    K.candles(23, 8, 44, 76, 114); K.candles(17, 30, 96);
    K.ent('chest', 100, 17, { item: 'gold', id: r.id });
    K.foe('furnace', 32, 23).foe('imp', 36, 12).foe('cultist', 88, 23).foe('imp', 90, 12);
    r.calm = [[1, 2, 24, 23], [42, 2, 78, 23], [96, 2, 118, 23]];   // the sand store's door; the trap up from the stair; the tower's door
    r.scen = { type: 'flight', title: 'THE OVENS ARE FIRED', text: 'THE CORE OVENS ARE FIRED WITH THE DOORS SHUT. GET OUT BEFORE THE HEAT TAKES THE AIR.', note: 'GET OUT OF THE OVENS', won: 'OUT OF THE HEAT',
      lateTitle: 'THE HEAT HAS COME', lateNote: 'PUT DOWN WHAT CAME WITH IT',
      goals: [{ x: P(115, 23)[0], y: 23 * TILE, w: 64 }, { x: P(4, 23)[0], y: 23 * TILE, w: 64 }], time: 1100,   // either end of the ovens: from the trap, some 55 tiles each way
      pool: ['imp', 'gremlin', 'retortimp'], points: [P(20, 23), P(36, 17), P(84, 17), P(100, 23)], max: 3, every: 110,
      late: [at('furnace', 30, 23), at('cultist', 92, 23)] };
  },
  // SET PIECE, the hub. The Blowing House: the great wheel turning in its pit at the west end (the race falls to it
  // through the race head's grating, and its tail race lies deep in the sump: a purse lost in it, for Tidebreath), the
  // line-shaft gallery the length of the house over the bellows floor, the loam mill off the shaft. From the gallery,
  // a stair up to the race head and one up to the charging stair; one down to the bellows floor, where the loam mill's
  // trap is. A gear spider on the bellows floor, the first of them.
  foundry_6a(r, K) {
    F(K, 'fo_floor_glazed_brick', 'fo_ceil_crane_beams', 'fo_firebrick_vault'); K.air(1, 2, 118, 47);
    wallE(K, 118, 48, 23, 12);   // the bellows floor up to the gallery: east onto a corbel, back west up through its boards
    lip(K, 17, wallW(K, 23, 2, 2), 1);   // the gallery up to the race head's grating: two steps west onto a corbel, back east
    lip(K, 105, wallE(K, 118, 23, 2, 10), -1);   // the gallery up to the charging stair's trap
    deck(r, K, 1, 118, 23, 'fop_lathe_gantry');   // the line-shaft gallery
    K.solid(27, 44, 28, 47); r.liquids.push({ kind: 'water', x0: 1, y0: 44, x1: 26, y1: 47 });   // the wheel pit's kerb and its sump
    K.wall('fo_firebrick_glaze', 0, 0, 119, 49, 0.7).wall('fo_loam_pit', 1, 25, 28, 47, 0.62).band('par_tuning_shed', 1, 118, 22, { dim: 0.45 }).band('par_loam_mill', 29, 118, 47, { dim: 0.42 });
    K.prop('aqueduct:bgobj/waterwheel', 14, 48, { dim: 0.18 }).prop('bgobj/fob_loam_mill', 92, 48, { dim: 0.25 }).prop('large/lg_crucible_furnace', 110, 48).prop('sw_bellows', 72, 42).prop('sw_bellows', 80, 42)
      .prop('sf_firebrick_crib', 36, 48).prop('sf_billets', 50, 48).prop('sx_charcoal', 70, 48).prop('sw_wall_jib', 116, 40).prop('sf_tongs_tree', 60, 23).prop('sw_hand_ladles', 46, 17).prop('extras/ex_bar_scorch', 104, 48);
    K.hang('sc_tackle', 44, 2).hang('sc_spreader', 76, 2).hang('sc_smoke_hood', 110, 25);
    K.candles(23, 30, 58, 84); K.candles(48, 34, 78, 100);
    K.ent('chest', 5, 48, { item: 'gold', id: r.id });   // in the sump, under the wheel
    K.foe('gearspider', 84, 48);   // on the bellows floor, alone: the first
    K.foe('gremlin', 36, 23).foe('gremlin', 38, 23).foe('axeknight', 41, 23).foe('axeknight', 43, 23);   // the gallery's three knots
    K.foe('axeknight', 60, 23).foe('cultist', 63, 23).foe('cultist', 65, 23).foe('gremlin', 67, 23);
    K.foe('axeknight', 81, 23).foe('gremlin', 84, 23).foe('gremlin', 86, 23).foe('axeknight', 88, 23).foe('cultist', 90, 23);
    K.foe('gremlin', 32, 48);
    r.debut = 'gearspider';
    r.calm = [[1, 2, 118, 23], [36, 30, 80, 48], [100, 30, 118, 48]];   // under the race head's grating; under the charging stair's trap; the loam mill's trap; the stair's foot
  },
  // The Charging Stair: the shaft round the furnace stack, its charging platforms corbelled out of the brick at each
  // door: the furnace house's at the foot (the trap up from the hub beside it), the scrap store's and a bricked-up
  // charging door's at the deck, the core ovens' trap at the head. Nothing waits on the stair.
  foundry_6b(r, K) {
    F(K, 'fo_floor_charcoal', 'fo_ceil_smoke_hood', 'fo_firebrick_vault'); K.air(1, 2, 38, 47);
    K.solid(1, 36, 6, 47).down(7, 36, 12).up(5, 35, 13);   // the floor up to the deck: the long charging flight west up to the pier at the stack's foot, a short one back east up through its boards
    K.solid(1, 12, 7, 23);   // the charging bay: the brickwork under the bricked-up charging door, a jump off the flight
    lip(K, 17, zigW(K, 8, 23, 2, 7), 1);   // the deck up to the core ovens' trap: a bench of seven up the bay's flank, the flight back east
    deck(r, K, 1, 38, 23, 'fop_charging_platform');
    K.wall('fo_firebrick_vault', 0, 0, 39, 49, 0.7).band('par_charging_stage', 1, 38, 47, { dim: 0.42 }).band('par_sil_stack', 1, 38, 22, { dim: 0.48 });
    K.prop('bgobj/fob_great_stack', 20, 48, { dim: 0.3 }).prop('sf_pig_crib', 14, 48).prop('sf_tin_barrow', 30, 23).prop('extras/ex_glaze_runs', 30, 38).prop('extras/ex_tie_rod', 26, 12);
    K.candles(48, 31); K.candles(23, 34);
    r.calm = [[1, 2, 38, 48]];
  },
  // SET PIECE, two tiers. The Furnace House: the reverberatory furnace on the furnace floor, its doors on their chains,
  // charged from the stage along the west (the charging stair's door opens on it); a stair down from the stage to the
  // floor, the runner floor's trap at the tap-hole end. The first time, the melt is in: keep the crucible furnace lit.
  foundry_6d(r, K) {
    F(K, 'fo_floor_glazed_brick', 'fo_ceil_smoke_hood', 'fo_furnace_bank'); K.air(1, 2, 78, 47);
    wallW(K, 48, 23, 12);   // the furnace floor up to the stage: west onto a corbel, back east up through its boards
    deck(r, K, 1, 36, 23, 'fop_charging_platform');   // the charging stage
    K.wall('fo_furnace_bank', 0, 0, 79, 49, 0.7).band('par_furnace_bank', 1, 78, 47, { dim: 0.42 }).band('par_charging_stage', 1, 78, 22, { dim: 0.46 });
    K.prop('bgobj/fob_reverb_furnace', 54, 48, { dim: 0.2 }).prop('extras/ex_fire_doors', 54, 48).prop('sf_skimmer_tub', 40, 48).prop('sf_tongs_tree', 66, 48).prop('sf_billets', 12, 23).prop('sf_pig_crib', 26, 23)
      .prop('extras/ex_bronze_spatter', 64, 48).prop('extras/ex_furnace_buttress', 76, 48).prop('sw_crusie', 4, 40);
    K.hang('sc_smoke_hood', 54, 25);
    K.candles(23, 33); K.candles(48, 8, 47);
    K.foe('furnace', 38, 48).foe('cultist', 24, 23).foe('cultist', 30, 48);
    r.calm = [[1, 2, 14, 23], [42, 30, 78, 48]];   // the charging stair's door; the runner floor's trap
    r.scen = { type: 'ward', title: 'THE MELT', text: 'THE BRONZE IS IN THE FURNACE. KEEP THE FIRE-RAISERS OFF THE CRUCIBLE FURNACE UNTIL THE MELT IS DONE.', note: 'KEEP THE CRUCIBLE FURNACE', won: 'THE MELT IS RUN', lost: 'THE CRUCIBLE IS COLD',
      keep: { x: P(36, 48)[0], y: 48 * TILE, w: 84, h: 92, hp: 14, light: 60 },
      waves: [[at('cultist', 70, 48), at('cultist', 6, 48)], [at('axeknight', 72, 48), at('cultist', 8, 48), at('furnace', 66, 48)], [at('furnace', 70, 48), at('cultist', 10, 48)]] };   // from both ends of the floor; the last the smallest
  },
  // The Runner Floor: the channels the metal ran in from the tap hole to the moulds, the pig beds; the trap from the
  // furnace house over the stair at the east end, the wayring's door. At the west end the old runner pit, its cover
  // cracked: the Grave Dive breaks it (the cooling pit's stair under it: the short way back to the loam mill and the hub).
  foundry_6g(r, K) {
    F(K, 'fo_floor_ingot_bed', 'fo_ceil_crane_beams', 'fo_bronze_panels'); K.air(1, 2, 78, 22);
    lip(K, 70, zigW(K, 57, 23, 2), 1);   // up to the furnace house's trap: a plinth west, the flight back east
    K.wall('fo_bronze_panels', 0, 0, 79, 24, 0.7).band('par_casting_floor', 1, 78, 23, { dim: 0.45 });
    K.prop('sx_runners', 24, 23).prop('sx_runners', 34, 23).prop('sf_pig_crib', 19, 23).prop('extras/ex_bronze_spatter', 29, 23).prop('extras/ex_kerb_end', 8, 23).prop('extras/ex_kerb_end', 16, 23)
      .prop('sf_mortars', 46, 23).prop('sw_sling_hook', 40, 16).prop('extras/ex_chalk_drawing', 14, 14);
    K.hang('sc_crane_ball', 34, 2);
    K.candles(23, 4, 52);
    K.foe('flailknight', 47, 23).foe('gearspider', 51, 23).foe('gearspider', 54, 23);
    r.calm = [[1, 2, 43, 23], [56, 2, 78, 23]];   // the cracked cover (the stair comes up through it); the trap's stair and the wayring's door
    AFTER[r.id] = () => cracked(r, 9);
  },
  // SET PIECE, three storeys. The Great Casting Hall: the travelling crane on its runways, a ladle hung from it; under it
  // the casting pit full of the melt between its kerbs, crossed on the ladles hung over it; the wayring's door at the west
  // end of the floor, the founders' hall's trap at the east. A stair up the east end to the runway (the door behind its
  // gate is a secret's); from it the crane's hooks swing out over the pit to the west runway, where the pattern shop's
  // pouring hole comes down and a purse was left. An ember bat in the crane's bridge, the first of them.
  foundry_hall(r, K) {
    F(K, 'fo_floor_pit_sand', 'fo_ceil_crane_beams', 'fo_firebrick_vault', OAK); K.air(1, 2, 78, 72);
    K.solid(20, 70, 21, 72).solid(42, 70, 43, 72).air(22, 73, 41, 74); r.liquids.push({ kind: 'lava', x0: 22, y0: 74, x1: 41, y1: 74 });   // the casting pit sunk in the floor between its kerbs, the melt in it
    K.plat(25, 27, 67, 'fop_ladle_bail').plat(31, 33, 67, 'fop_ladle_bail').plat(37, 39, 67, 'fop_ladle_bail');   // the ladles over the pit: kerb, three hops, kerb
    wallE(K, 78, 73, 48, 12);   // the floor up to the east runway: east onto a corbel, back west up through its rail
    deck(r, K, 56, 78, 48, 'fop_crane_runway'); K.plat(1, 14, 48, 'fop_crane_runway');   // the runways
    for (const x of [48, 36, 24]) r.rings.push({ x: x * TILE + 8, y: 40 * TILE });   // the crane's hooks
    K.wall('fo_crane_timber', 0, 0, 79, 74, 0.7).wall('fo_firebrick_glaze', 1, 50, 78, 72, 0.66).band('par_casting_floor', 1, 78, 72, { dim: 0.42 }).band('par_far_hall', 1, 78, 47, { dim: 0.46 });
    K.prop('bgobj/fob_casting_pit', 34, 73, { dim: 0.22 }).prop('bgobj/fob_travelling_crane', 35, 48, { dim: 0.28 }).prop('large/lg_pouring_basin', 34, 74).prop('sf_skimmer_tub', 12, 73).prop('sf_rope_reel', 54, 73)
      .prop('sf_bell_sledge', 72, 73).prop('extras/ex_kerb_end', 21, 73).prop('extras/ex_kerb_end', 47, 73).prop('extras/ex_rail_stop', 74, 48).prop('extras/ex_rail_stop', 2, 48).prop('sw_signal_bell', 6, 40).prop('sf_handbell_bench', 8, 48);
    K.hang('large/lg_crucible_ladle', 62, 2).hang('sc_crane_ladle', 18, 2).hang('sc_tackle', 70, 2);
    K.candles(73, 4, 16, 52, 70); K.candles(48, 60, 74);
    K.ent('chest', 6, 48, { item: 'arms', id: r.id, far: true, glint: true });   // on the west runway: by the hooks, or fallen to from the pouring hole
    K.foe('lanternbat', 38, 30);   // in the crane's bridge, alone: the first
    K.foe('axeknight', 72, 73).foe('alchemist', 59, 48).foe('furnace', 66, 73);
    r.debut = 'lanternbat';
    r.calm = [[1, 56, 46, 73], [42, 56, 64, 73], [1, 2, 20, 48], [70, 40, 78, 48]];   // the wayring's door; the trap up from the founders' hall; the pouring hole's runway; the secret's door
  },
  // The calm before the lord. The Founders' Hall: the founders' gallery along the west (the test house's door) and the
  // grand stair, one flight from its end down to the founders' dais, where the font stands under the bell-founder's arch;
  // the dais's own steps down to the Forge Tyrant's door. Over the stairwell, the casting hall's trap comes down by a
  // landing stair to a gallery in the middle; the east gallery (the Mirrors' passage) looks down a well onto the dais.
  // Nothing lives here.
  foundry_6k(r, K) {
    F(K, 'fo_floor_spatter', 'fo_ceil_bellframe', 'fo_bronze_panels', OAK); K.air(1, 2, 78, 47);
    K.solid(52, 44, 64, 47).down(65, 44, 4, 47);   // the founders' dais, and its steps down east to the Tyrant's door
    K.down(32, 23, 21);   // the grand stair: from the west gallery's end down to the dais, the font at its foot
    K.up(44, 22, 10).plat(54, 59, 13, LIP).down(49, 2, 11);   // the middle gallery up to a landing, back west to the trap
    lip(K, 48, 49, -1);
    K.plat(1, 31, 23, 'fop_bellframe_beam').plat(37, 44, 23, 'fop_bellframe_beam').plat(54, 78, 23, 'fop_bellframe_beam');   // the galleries
    K.wall('fo_bronze_panels', 0, 0, 79, 49, 0.7).band('par_inscription_shop', 1, 78, 47, { dim: 0.42 }).band('par_test_frame', 1, 78, 22, { dim: 0.46 });
    K.prop('bgobj/fob_founders_arch', 58, 44, { dim: 0.18 }).prop('sf_drying_devil', 23, 48).prop('sf_wax_bench', 40, 48).prop('sf_drafting_desk', 72, 48).prop('extras/ex_bronze_column', 53, 44).prop('extras/ex_bronze_column', 63, 44)
      .prop('large/lg_clapper_rack', 21, 23).prop('sf_alloy_scale', 10, 23).prop('sw_calipers', 66, 17).prop('extras/ex_chalk_drawing', 20, 40);
    K.candles(48, 20, 44, 74); K.candles(44, 55, 61); K.candles(23, 22, 40);
    K.ent('save', 58, 44, { id: r.id });
  },
  // The Test House: the great bell hung dead in its oak test frame on the striking stage, the signal bells on the walls.
  // West, the runner's east bank; east, the founders' gallery. The first time, the bells are silent and the foundry's
  // guard is coming: ring every bell before the hour.
  foundry_6j(r, K) {
    F(K, 'fo_floor_loam_earth', 'fo_ceil_bellframe', 'fo_bellframe_oak', OAK); K.air(1, 2, 38, 22);
    K.up(11, 22, 3, 22).solid(14, 20, 25, 22).down(26, 20, 3, 22);   // the striking stage
    K.wall('fo_bellframe_oak', 0, 0, 39, 24, 0.7).band('par_test_frame', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/fob_test_frame', 20, 20, { dim: 0.2 }).prop('sf_clapper_chocks', 32, 23).prop('extras/ex_frame_plate', 10, 12).prop('sw_call_rope', 30, 17);
    K.candles(23, 7, 33);
    K.foe('coil', 19, 20).foe('flailknight', 23, 20);   // on the striking stage, from either door well off
    r.calm = [[1, 2, 9, 23], [30, 2, 38, 23]];   // the runner's bank; the founders' hall's door
    const bell = (x, y, w, h) => ({ x, y: y * TILE, w, h });   // (as the room's painter hangs them)
    r.scen = { type: 'toll', title: 'THE TRIAL', text: 'THE TEST BELLS ARE SILENT, AND THE FOUNDRY\'S GUARD IS COMING. RING EVERY BELL BEFORE THE HOUR.', note: 'RING THE TEST BELLS', won: 'THE TRIAL IS RUNG', lateTitle: 'THE HOUR IS STRUCK',
      bells: [bell(320, 20, 124, 152), bell(108, 23, 46, 92), bell(532, 23, 46, 92)], time: 1500,
      pool: ['axeknight', 'gremlin', 'axeknight'], points: [P(9, 23), P(30, 23)], max: 3, every: 130, late: [at('axeknight', 8, 23), at('flailknight', 32, 23)] };
  },
  // The Cooling Pit and the Molten Runner: the runner still carries the furnaces' melt east under the casting floor, in
  // its trough under a low brick culvert (too low to leap, too long to jump: only the Ember Ward wades it). West of it the
  // pit's kerb, the stair up through the runner floor's cracked cover, and under the kerb's boards the cooling pit, a new
  // bell buried to its shoulder in it, a lizard on guard over it, the first of them. East of it, the runner's east bank to
  // the test house, a purse on a vent sill high over it.
  foundry_6h(r, K) {
    F(K, 'fo_floor_pit_cover', 'fo_ceil_smoke_hood', 'fo_firebrick_vault'); K.air(1, 2, 78, 22).air(1, 23, 29, 47);
    K.solid(30, 2, 51, 17);   // the culvert
    K.air(31, 23, 50, 25); r.liquids.push({ kind: 'lava', x0: 31, y0: 23, x1: 50, y1: 25 });   // the runner in its trough
    wallW(K, 48, 23, 12);   // down into the cooling pit: under the boards, west onto a corbel and back
    K.down(6, 19, 4, 22).up(6, 18, 8).plat(14, 19, 11, LIP).down(11, 2, 9);   // up through the runner floor's cracked cover: a brick
    lip(K, 9, 11, -1);                                                         // bench west, a flight east to a landing, the last back west
    deck(r, K, 1, 29, 23, 'fop_pit_kerb');   // the kerb's boards over the cooling pit
    K.plat(60, 65, 10, LIP);   // the vent sill over the east bank
    K.wall('fo_firebrick_vault', 0, 0, 79, 49, 0.7).wall('fo_loam_pit', 1, 24, 29, 47, 0.62).band('par_far_hall', 52, 78, 23, { dim: 0.45 }).band('par_scrap_yard', 1, 29, 47, { dim: 0.42 });
    K.prop('bgobj/fob_cooling_pit', 15, 48, { dim: 0.2 }).prop('extras/ex_kerb_end', 30, 23).prop('extras/ex_glaze_runs', 40, 17).prop('extras/ex_soot_fan', 34, 17).prop('extras/ex_soot_fan', 46, 17)
      .prop('large/lg_cracked_bell', 66, 23).prop('sw_vent_grate', 62, 9).prop('sf_cope_sherds', 56, 23).prop('extras/ex_render_fall', 8, 34);
    K.candles(23, 26, 54); K.candles(48, 26);
    K.ent('chest', 26, 48, { item: 'gold', id: r.id }).ent('chest', 63, 10, { item: 'arms', id: r.id + 'b', far: true, glint: true });   // in the cooling pit; on the sill, for the Spire Leap
    K.ent('sign', 27, 23, { text: 'THE RUNNER FROM THE FURNACES. THE MELT STILL RUNS IN IT UNDER THE CASTING FLOOR: NO MAN WADES IT AND LIVES.' });
    K.foe('lizardman', 16, 48);   // in the cooling pit, alone: the first
    K.foe('salamander', 54, 23).foe('firenewt', 56, 23).foe('firenewt', 58, 23);
    r.debut = 'lizardman';
    r.calm = [[1, 2, 29, 23], [60, 2, 78, 23]];   // the loam mill's door and the stair up through the cover; the test house's door
  },
  // The Loam Mill: the pan mill turned off the line shaft, the loam heaped and the trough; the trap from the hub's
  // bellows floor over the stair at the west end, the font's door; in the floor, the moulding pits' trap; east, the
  // cooling pit. A salamander at the mill, the first of them.
  foundry_6c(r, K) {
    F(K, 'fo_floor_loam_earth', 'fo_ceil_trusses', 'fo_loam_pit'); K.air(1, 2, 78, 22);
    lip(K, 15, zigE(K, 30, 23, 2), -1);   // up to the hub's trap: a plinth east, the flight back west
    K.wall('fo_loam_pit', 0, 0, 79, 24, 0.7).band('par_loam_mill', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/fob_loam_mill', 46, 23, { dim: 0.22 }).prop('sf_loam_trough', 66, 23).prop('sf_dung_bin', 72, 23).prop('sf_hair_truck', 32, 23).prop('extras/ex_loam_splash', 70, 15).prop('extras/ex_sand_spill', 54, 23)
      .prop('sw_strickle', 36, 16);
    K.candles(23, 10, 52, 74);
    K.foe('salamander', 35, 23);   // at the mill, alone: the first
    K.foe('firenewt', 28, 23).foe('claygolem', 38, 23);
    r.debut = 'salamander';
    r.calm = [[1, 2, 24, 23], [40, 2, 78, 23]];   // the font's door and the hub's trap; the pits' trap and the cooling pit's door
  },
  // The Moulding Pits: three pits sunk in the moulding floor, each with a mould rammed in it; the trap from the loam
  // mill over the stair at the east end. At the west end, a cracked slab over an old pit (the Grave Dive breaks it) and
  // what was left in it. A tortoise in the middle pit, the first of them; newts in the others.
  foundry_6e(r, K) {
    F(K, 'fo_floor_pit_sand', 'fo_ceil_pattern_loft', 'fo_rammed_sand'); K.air(1, 2, 118, 16);
    K.air(20, 17, 31, 22).air(45, 17, 56, 22).air(70, 17, 81, 22);   // the pits
    K.air(6, 18, 12, 22); r.crack = { x0: 6, y0: 17, x1: 12, y1: 17 }; for (let x = 6; x <= 12; x++) r.bm[17 * r.w + x] = 4;   // the old pit under its cracked slab
    lip(K, 107, wallE(K, 118, 17, 2, 6), -1);   // up to the loam mill's trap: east onto a corbel, back west
    K.wall('fo_rammed_sand', 0, 0, 119, 24, 0.7).band('par_casting_floor', 1, 118, 16, { dim: 0.45 });
    K.prop('large/lg_pouring_basin', 25.5, 23).prop('large/lg_strickle_core', 50.5, 23).prop('large/lg_moulding_bench', 75.5, 23).prop('sf_rammer_rack', 38, 17).prop('sf_sand_heap', 62, 17).prop('sx_wedges', 88, 17)
      .prop('sf_cope_sherds', 14, 17).prop('extras/ex_kerb_end', 19, 17).prop('extras/ex_kerb_end', 32, 17).prop('extras/ex_kerb_end', 44, 17).prop('extras/ex_kerb_end', 57, 17).prop('extras/ex_kerb_end', 69, 17).prop('extras/ex_kerb_end', 82, 17);
    K.hang('sc_core_shelf', 40, 2).hang('sc_tackle', 64, 2);
    K.candles(17, 36, 60, 110);
    K.ent('chest', 9, 23, { item: 'arms', id: r.id, far: true });   // under the cracked slab
    K.ent('chest', 101, 17, { item: 'gold', id: r.id + 'b' });
    K.foe('embertortoise', 50, 23);   // in the middle pit, alone: the first
    K.foe('firenewt', 74, 23).foe('firenewt', 78, 23).foe('firenewt', 26, 23);
    r.debut = 'embertortoise';
    r.calm = [[98, 2, 118, 17]];   // the trap from the loam mill
  },
  // The Scrap Store: the heap of broken bells waiting for the melt, the bell breaker over it, a plank across its crown.
  // West, the charging stair's deck; east, the bell tower's foot.
  foundry_6f(r, K) {
    F(K, 'fo_floor_spatter', 'fo_ceil_trusses', 'fo_firebrick_glaze'); K.air(1, 2, 38, 22);
    K.up(9, 22, 3, 22).solid(12, 20, 27, 22).down(28, 20, 3, 22).plat(15, 24, 16, 'fop_scrap_crown');   // the heap, and the plank on its crown
    K.wall('fo_firebrick_glaze', 0, 0, 39, 24, 0.7).wall('fo_scrap_bronze', 8, 8, 31, 19, 0.5).band('par_scrap_yard', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/fob_scrap_heap', 20, 20, { dim: 0.25 }).prop('sf_broken_bell', 6, 23).prop('sf_bell_scrap', 33, 23).prop('sx_firebrick', 16, 20).prop('extras/ex_bar_scorch', 36, 23);
    K.candles(23, 4, 35);
    K.ent('chest', 20, 16, { item: 'gold', id: r.id });
    K.foe('claygolem', 20, 20).foe('cultist', 23, 16);   // slow, on the heap's crown: the store is short and seen whole from both doors
    r.calm = [[1, 2, 15, 23], [25, 2, 38, 23]];   // the doors: the store is seen whole from either
  },
  // The Bell Tower Going Up: the tower's stone stage and oak frame rising in the yard, the scaffold lashed to its face in
  // lifts: the foot (the scrap store's door), the stair up through the first lift's boards to the core ovens' door and
  // the pattern shop's. An ember shaman on the foot, the first of them.
  foundry_6m(r, K) {
    F(K, 'fo_floor_loam_earth', 'fo_ceil_bellframe', 'fo_bellframe_oak', OAK); K.air(1, 2, 38, 47);
    wallE(K, 38, 48, 23, 12);   // the foot up to the first lift: east onto a corbel, back west up through its boards
    deck(r, K, 1, 38, 23, 'fop_bellframe_beam');   // the first lift
    K.wall('fo_bellframe_oak', 0, 0, 39, 49, 0.7).band('par_belfry_works', 1, 38, 47, { dim: 0.42 }).band('par_sil_bell_gallows', 1, 38, 22, { dim: 0.46 });
    K.prop('bgobj/fob_tower_frame', 24, 48, { dim: 0.2 }).prop('sf_rope_reel', 32, 48).prop('sf_bell_wheel', 6, 48).prop('sw_wall_jib', 36, 14).prop('extras/ex_frame_plate', 20, 10);
    K.hang('sc_test_bell', 28, 2);
    K.candles(48, 12); K.candles(23, 8, 30);
    K.foe('drakeshaman', 21, 48);   // at the tower's foot, alone: the first
    K.foe('imp', 20, 6);   // up in the bell frame, asleep till he climbs
    K.ent('chest', 12, 23, { item: 'gold', id: r.id });   // on the first lift, by the core ovens' door
    r.debut = 'drakeshaman';
    r.calm = [[1, 2, 38, 48]];   // three doors in a tower a screen wide: the shaman and the imp alone
  },
  // SET PIECE, two tiers. The Pattern Shop: the loft the length of the shop (the bell tower's door, the font's), where
  // the patterns and strickles are kept; under it the shop floor, the great wooden bell pattern by its doors, the
  // moulders' benches, and in the floor the pouring hole down into the casting hall. The gaol's door behind its gate.
  // A saw cart on the shop floor, the first of them.
  foundry_6n(r, K) {
    F(K, 'fo_floor_loam_earth', 'fo_ceil_pattern_loft', 'fo_pattern_racks', OAK); K.air(1, 2, 118, 47);
    zigW(K, 2, 48, 23, 10);   // the shop floor up to the loft: a bench of ten against the west wall, the flight back east up through its boards
    deck(r, K, 1, 118, 23, 'fop_loft_gallery');
    K.plat(30, 36, 35, 'fop_pattern_board');   // a pattern board on its chains under the loft
    K.wall('fo_pattern_racks', 0, 0, 119, 49, 0.7).band('par_pattern_shop', 1, 118, 47, { dim: 0.42 }).band('par_inscription_shop', 1, 118, 22, { dim: 0.46 });
    K.prop('bgobj/fob_pattern_shop', 38, 48, { dim: 0.2 }).prop('large/lg_moulding_bench', 64, 48).prop('sf_bell_pattern', 24, 48).prop('sf_drafting_desk', 100, 48).prop('sf_wax_bench', 86, 23).prop('sw_strickle', 60, 16)
      .prop('sw_moulder_tools', 70, 42).prop('sf_straw_spindle', 30, 23).prop('extras/ex_chalk_drawing', 110, 40).prop('extras/ex_sand_spill', 50, 48);
    K.hang('sc_core_shelf', 20, 2).hang('sc_spreader', 100, 2);
    K.candles(48, 16, 58, 110); K.candles(23, 14, 64, 104);
    K.ent('chest', 33, 35, { item: 'gold', id: r.id });
    K.foe('sawcart', 30, 48);   // on the shop floor, alone: the first
    K.foe('gremlin', 44, 23).foe('retortimp', 52, 23).foe('coil', 92, 48);
    r.debut = 'sawcart';
    r.calm = [[1, 2, 24, 23], [84, 2, 118, 23], [90, 30, 118, 48]];   // the tower's door; the font's door; the gaol's
  },
};
// The small rooms the plan fills itself (the gates' halls, the fonts, the wayrings, the relic's cell, the secrets, the
// Forge Tyrant's arena): their own layout, in the foundry's firebrick and bronze.
const DRESS = {
  vest: (K) => F(K, 'fo_floor_glazed_brick', 'fo_ceil_trusses', 'fo_firebrick_glaze').wall('fo_firebrick_glaze', 0, 0, K.W - 1, K.H - 1, 0.7).band('par_far_hall', 1, K.W - 2, 23, { dim: 0.45 })
    .hang('sc_crane_ball', 24, 2).hang('sc_tackle', K.W - 24, 2).prop('extras/ex_pitch_torch', 12, 12).prop('extras/ex_pitch_torch', K.W - 12, 12),
  save: (K) => F(K, 'fo_floor_spatter', 'fo_ceil_bellframe', 'fo_bronze_panels').wall('fo_bronze_panels', 0, 0, 39, 24, 0.7).band('par_inscription_shop', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_bronze_column', 9, 23).prop('extras/ex_bronze_column', 30, 23),
  warp: (K) => F(K, 'fo_floor_crane_rail', 'fo_ceil_crane_beams', 'fo_crane_timber').wall('fo_crane_timber', 0, 0, 39, 24, 0.7).band('par_casting_floor', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_iron_column', 9, 23).prop('extras/ex_iron_column', 30, 23),
  relic: (K) => F(K, 'fo_floor_glazed_brick', 'fo_ceil_smoke_hood', 'fo_furnace_bank').wall('fo_furnace_bank', 0, 0, 39, 24, 0.7).band('par_furnace_bank', 1, 38, 23, { dim: 0.42 })
    .prop('extras/ex_firebrick_pier', 9, 23).prop('extras/ex_firebrick_pier', 30, 23).hang('sc_crane_ladle', 20, 2),
  secret: (K, r) => F(K, 'fo_floor_charcoal', 'fo_ceil_smoke_hood', 'fo_firebrick_vault').wall('fo_firebrick_vault', 0, 0, 39, 24, 0.78).prop('sf_broken_bell', 20, 23).prop('extras/ex_brick_crack', 6, 10)
    .prop(r.side === 'W' ? 'sf_mortars' : 'sf_pig_crib', r.side === 'W' ? 30 : 9, 23),
  boss: (K) => F(K, 'fo_floor_spatter', 'fo_ceil_smoke_hood', 'fo_furnace_bank').wall('fo_furnace_bank', 0, 0, K.W - 1, K.H - 1, 0.72).band('par_furnace_bank', 1, K.W - 2, K.H - 2, { dim: 0.46 }).platKind('fop_furnace_bank_top')
    .prop('extras/ex_furnace_buttress', 7, K.H - 2).prop('extras/ex_furnace_buttress', K.W - 8, K.H - 2).hang('sc_smoke_hood', 26, 2).hang('sc_smoke_hood', K.W - 26, 2),
};

export function buildFoundry(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); open(r, K, () => f(r, K)); if (AFTER[r.id]) AFTER[r.id](); }
  else { buildRoom(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r), r); }
  if (r.kind === 'boss') return;
  // every room but the Tyrant's is painted whole (tools/art/castle/foundry.mjs): no landmark plate stands in it, its water is deep and its melt is bronze
  if (r.id === 'foundry_6i' || r.id === 'foundry_cm') r.wsky = stormSky({ up: 120, near: false });   // (what is seen between the louvres)
  if (r.id === 'foundry_6m') r.wsky = stormSky({ up: 220, near: false, moon: { fx: 0.86, y: 138 } });   // the tower is not roofed yet
  r.noPlate = true; for (const l of r.liquids || []) l.look = l.kind === 'lava' ? 'melt' : 'deep';
}

// a room of the plan's own, set down with its own name (not the castle's running count, so no other room's name moves)
function room(id, x, y, cw, ch, kind, o = {}) {
  const Ar = AREA.foundry, r = new CastleRoom(id, Ar, x, y, cw, ch, kind);
  for (const [cx, cy] of cellsOf(r)) occ.set(cell(cx, cy), id);
  Object.assign(r, o); ROOMS[id] = r; Ar.rooms.push(r); return r;
}
// no way between a and b
const cut = (a, b) => { ROOMS[a].links = ROOMS[a].links.filter((l) => l.to !== b); ROOMS[b].links = ROOMS[b].links.filter((l) => l.to !== a); };
// The Foundry's own changes to the castle's plan. The Great Casting Hall (three storeys east of the wayring): its door
// from the wayring (the runner floor's wayring becomes the way through), the pattern shop's pouring hole into its top
// (fallen through), its trap down into the founders' hall. The sand store's flue (a shaft of its own between the sand
// store and the race head: fallen down, kicked up). The runner floor's cracked cover over the cooling pit's stair. The
// core ovens' door into the bell tower's first lift (the north loop: charging stair, scrap store, bell tower, ovens). No
// door from the hub to the runner floor: it is reached over the furnaces. Two more secrets: the charging stair's
// bricked-up charging door (the Spirit's), and the casting hall's runway door (a ledge for the Spire Leap).
export function planFoundry({ relink, join }) {
  room('foundry_hall', 59, 6, 2, 3, 'room');
  room('foundry_vent', 53, 5, 1, 1, 'room');
  room('foundry_s1', 54, 5, 1, 1, 'secret', { side: 'E', gate: 'spirit', prize: 'arms' });
  room('foundry_s2', 61, 7, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'mana' });
  join('foundry_ch', 58, 8, 'foundry_hall', 59, 8);
  join('foundry_6n', 59, 5, 'foundry_hall', 59, 6, { hx: 8, drop: true });   // the pouring hole
  join('foundry_hall', 60, 8, 'foundry_6k', 60, 9, { hx: 8 });
  join('foundry_hall', 60, 7, 'foundry_s2', 61, 7);
  join('foundry_6b', 55, 5, 'foundry_s1', 54, 5);
  join('foundry_6l', 53, 4, 'foundry_vent', 53, 5, { hx: 10, drop: true });
  join('foundry_vent', 53, 5, 'foundry_69', 53, 6, { hx: 10, drop: true });
  join('foundry_6i', 56, 4, 'foundry_6m', 57, 4);
  join('foundry_6g', 56, 8, 'foundry_6h', 56, 9, { hx: 9 });   // the cracked cover
  cut('foundry_6a', 'foundry_6g');
  relink('foundry_6d', 'foundry_6g', { hx: 30 });   // the trap at the tap-hole end of the furnace floor
  relink('foundry_6a', 'foundry_6b', { hx: 25 });   // the hatches over their stairs
  relink('foundry_6a', 'foundry_6c', { hx: 15 });
  relink('foundry_6c', 'foundry_6e', { hx: 27 });
  relink('foundry_6b', 'foundry_s1', { fa: 12 });   // the bricked-up charging door, high in the stair
}
