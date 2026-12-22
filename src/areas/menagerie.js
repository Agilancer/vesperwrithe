// The Menagerie, room by room: the lord's beast houses, between the Armoury and the castle's high places. He comes in
// over the ring chasm by the Briar Grapple, into the gate hall where the wagons were unloaded, and it is read as the
// keepers worked it: the ring under the big top (the hub: its tiers, its trapeze, the artistes' pocket under the box
// gallery), the kennel runs and the feed store under it, the mews, the crane yard and the cage row (the Mirrors' trap
// is in its floor), the serpent house, the slaughter yard, the bear pit seen from the keepers' gallery, the feed hoist
// up to the round beast house where the Chimera's gate stands, the bear keepers' lodge, the aviary (its hall, its dome,
// the flight cage), the keepers' stair and the bell tower. Its ways up are timber stairs that turn back at landings and
// the tiers of the ring; the ways down are traps. Two short ways back to the gate: the kennels' smooth well (only the
// Wall Kick climbs it, from the kennel runs into the gate hall) and the lion pits' gantry, a rotten span from the
// keepers' stair to the lodge that only a runner at the Wolf's full stride crosses before it goes. Rules:
// docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/MENAGERIE_ART.md, MENAGERIE_CATALOG.md (assets/menagerie/).
import { TILE, ROOMS } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, AREA, CastleRoom, occ, K as cell, cellsOf } from '../castle.js';
import { kit } from '../areakit.js';
import { stairKit } from '../stairs.js';

const GRIT = ['#b07e66', '#8a5a55', '#683f48', '#321c30', '#201224'];   // the stairs' treads and strings: the beast houses' red grit
const OAK = ['#b3824a', '#8a5a30', '#653c22', '#45271a', '#2b1814'];    // a timber room's flights
const POST = ['#2b1814', '#8a5a30', '#653c22', '#2b1814'], LIP = 'mnp_keeper_gallery', INK = '#0c0a10';
const M = (K, floor = 'mn_floor_straw_flags', ceil = 'mn_ceil_kennel_vault', fill = 'mn_wall_claw_grit', tones = GRIT) => K.skin(fill, floor, ceil, 2, 0.28).fog('#0c0a10').tone(0.7, tones);
// the room laid out by hand; its doorways read as doorways (src/rooms.js flightAt) while its stairs are planned, then cut
const open = (r, K, f) => {
  shellOf(r);
  r.trialDoors = () => r.links.filter((l) => l.dir === 'W' || l.dir === 'E').map((l) => { const y = l.j * 25 + l.f, x = l.dir === 'W' ? 0 : r.w - 1; return { x: x * TILE, y: (y - 4) * TILE, w: TILE, h: 4 * TILE, trial: true }; });
  f(); delete r.trialDoors; cutLinks(r);
};
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'mnp_stockade_walk') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
// A stair (src/stairs.js plans it: flights that turn back at landings) from the floor of row f up to row `to`, inside
// columns lo..hi, its last flight landing where ok(column, direction) says. Returns its head { c, d, y }.
const KITS = new WeakMap(), sk = (r) => { let s = KITS.get(r); if (!s) KITS.set(r, (s = stairKit(r))); return s; };
function stair(r, f, to, lo, hi, ok, o = {}) {
  const S = sk(r), q = S.plan(f, f - to, lo, hi, ok, { flights: [2, 3, 1, 4], nmin: 4, nmax: 12, ...o });
  if (!q) { (r.unstaired = r.unstaired || []).push(`${f}->${to} in ${lo}..${hi}`); return null; }
  return S.build(q, { post: (x, y0, y1) => (r.poles = r.poles || []).push({ x: x * TILE + 6, y0: y0 * TILE + 6, y1: y1 * TILE, c: POST }) });
}
// up to a hatch six wide from x0 in the vault: a stair from the floor of row f to the hatch's lip at row 2
function hatchUp(r, K, x0, f, lo, hi, o) {
  K.air(x0, 0, x0 + 5, 1);
  const e = stair(r, f, 2, lo, hi, (c) => c >= x0 + 1 && c <= x0 + 4, o);
  if (e) K.plat(Math.max(x0, Math.min(e.c, e.c + e.d)), Math.min(x0 + 5, Math.max(e.c, e.c + e.d)), 2, LIP);
  return e;
}
// a smooth well six wide from x0 under a hatch in the vault, its walls of caged grit down to row y: nothing to stand on
// in it, so only the Wall Kick climbs it (he jumps into its mouth from the floor under it and kicks from wall to wall)
// What hangs, hangs from something: a rod or rope at each end of the ledge a..b on row y, up to whatever is over it (the
// vault, or the ledge above); a post at each end of it down to the floor of row f.
const ROD = ['#0d0b18', '#4c4f76', '#353558', '#0d0b18'];
const hung = (r, K, a, b, y, c = ROD) => { for (const x of a === b ? [a] : [a, b]) { let t = y - 1; while (t > 1 && r.at(x, t) === 0) t--; K.pole(x + 0.2, t + 1, y, c); } return K; };
const posted = (K, a, b, y, f) => K.pole(a + 0.2, y + 1, f, POST).pole(b + 0.2, y + 1, f, POST);
const well = (K, x0, y) => K.solid(x0 - 2, 2, x0 - 1, y).solid(x0 + 6, 2, x0 + 7, y).wall('mn_wall_cage_row', x0, 0, x0 + 5, y, 0.62);

const ROOM = {
  // ARRIVE. The Gate Hall: where the beast wagons came in over the ring chasm and were unloaded at the wagon stage (a
  // hop up from the floor, a flight up its west end); from the stage the stair turns back twice up to the keepers'
  // stair's trap. In the floor by the west wall, the kennels' trap (the smooth well under it is the short way back up
  // from the kennel runs, for the Wall Kick). Nothing waits here: the chasm was enough.
  menagerie_54(r, K) {
    M(K, 'mn_floor_straw_flags', 'mn_ceil_hoist_beams', 'mn_wall_stockade', OAK); K.air(1, 2, 38, 22).air(19, 0, 24, 1);
    K.solid(22, 19, 30, 22).up(18, 22, 4);   // the wagon stage and its flight
    K.down(14, 11, 8).up(14, 10, 9).plat(23, 24, 2, LIP);   // from the stage back west, then east up to the trap's lip
    trap(r, 10);
    K.wall('mn_wall_stockade', 0, 0, 39, 24, 0.7).band('par_wagon_shed', 1, 38, 23, { dim: 0.45 });
    K.prop('sw_name_board', 6, 17).prop('sf_tether_post', 4, 23).prop('sf_beast_crate', 25, 19).prop('sf_hutch_cage', 28.5, 19).prop('extras/ex_keeper_lantern', 36, 14).prop('sx_straw_tufts', 34, 23)
      .prop('extras/ex_paw_prints', 8, 23).prop('extras/ex_wagon_border', 26, 23, { dim: 0.2 });
    K.candles(23, 3, 35); K.candles(19, 23);
  },
  // SET PIECE, the hub. The Ring under the Big Top: the box gallery along the west (the gate hall's door opens on it),
  // the tiers going down from it to the sanded ring, the stand on the east side up to the tamers' promenade, the trapeze
  // high over the ring with its stand and a purse left on it (the Briar Grapple swings out to it from the promenade).
  // Under the box gallery, the artistes' pocket: the kennel runs' door and a stair up through the gallery's boards. In the
  // ring's floor, the slaughter yard's trap. The leopard keeps the ring, the first of them, with the ring's boars and wolves.
  menagerie_55(r, K) {
    M(K, 'mn_floor_ring_sand', 'mn_ceil_bigtop', 'mn_wall_bigtop', OAK); K.air(1, 2, 118, 47);
    K.plat(1, 30, 23, 'mnp_keeper_gallery').down(31, 23, 25, 47);   // the box gallery, and the tiers down to the ring (built solid)
    stair(r, 48, 23, 2, 29, (c) => c >= 6 && c <= 26, { well: true, keep: [[1, 40, 6, 47]], flights: [2, 3], footOk: (x, d) => d > 0 && x >= 20, tries: 500 });   // the artistes' stair, up through the gallery
    K.up(90, 47, 25).plat(115, 118, 23, 'mnp_tier_bench');   // the east stand up to the promenade
    K.plat(64, 70, 14, 'mnp_trapeze_stand'); hung(r, K, 64, 70, 14, POST);   // the trapeze stand, high over the ring, on its falls from the king pole's rigging
    for (const [x, y] of [[106, 12], [90, 10], [76, 10]]) r.rings.push({ x: x * TILE + 8, y: y * TILE });
    for (const x of [8, 16, 24]) K.pole(x + 0.2, 24, 48, POST);
    trap(r, 62, 'mnp_tier_bench');
    K.wall('mn_wall_bigtop', 0, 0, 119, 49, 0.7).wall('mn_wall_ring_tiers', 1, 25, 30, 48, 0.62).band('par_ring_tiers', 31, 118, 47, { dim: 0.42 }).band('par_band_gallery', 1, 30, 22, { dim: 0.45 });
    K.prop('bgobj/mnb_big_top', 80, 48, { dim: 0.28 }).prop('large/lg_tamer_pedestal', 74, 48).prop('large/lg_trapeze_rig', 102, 48, { dim: 0.15 }).prop('sf_ring_drum', 60, 48).prop('sf_show_ball', 84, 48)
      .prop('sf_caparison', 12, 48).prop('sf_ring_roller', 28, 48).prop('sf_tamer_chair', 4, 23).prop('extras/ex_ring_cresset', 57, 48).prop('extras/ex_kerb_end', 112, 48).prop('sx_sawdust', 70, 48)
      .prop('sw_hoop_pegs', 20, 44).prop('sw_tamer_bill', 10, 17);
    K.hang('sc_canvas_swag', 60, 2).hang('sc_fire_hoop', 84, 2).hang('sc_ring_lantern', 98, 2).hang('sc_trapeze', 40, 2);
    K.candles(23, 6, 26); K.candles(48, 64, 110); K.candles(23, 117);
    K.ent('chest', 116, 23, { item: 'gold', id: r.id }).ent('chest', 67, 14, { item: 'arms', id: r.id, far: true, glint: true });
    K.foe('cat', 110, 48);   // on the ring's sand, alone: the first
    K.foe('boar', 94, 48).foe('hound', 96, 48).foe('wolf', 101, 48);   // the boar and its hound at the stand's foot, the wolf out on the sand
    r.debut = 'cat';
    r.calm = [[1, 2, 30, 23], [1, 25, 22, 48], [55, 25, 86, 48]];   // the gallery the gate hall opens on; the kennels' door; the slaughter yard's trap
  },
  // The Kennel Runs: three screens of runs under a low vault, the hounds' benches, the bolt-hole at the west end (a run
  // three rows high under its lintel: he slides into it, after the purse a whelp dragged there). At the east end the
  // smooth well up to the gate hall's trap (fallen down, kicked up: the Wall Kick's short way back to the gate); in the
  // middle of the floor the feed store's trap. The first time, the bitches whelp in their pens: break every pen. Their
  // keeper among the hounds, a lizard with javelins, the first of them.
  menagerie_5c(r, K) {
    M(K, 'mn_floor_straw_flags', 'mn_ceil_kennel_vault', 'mn_wall_kennel_bays'); K.air(1, 2, 118, 22);
    K.solid(1, 2, 44, 9).solid(1, 10, 12, 19);   // the low kennel vault; the bolt-hole's lintel
    well(K, 90, 15);
    trap(r, 70, 'mnp_kennel_roof');
    K.wall('mn_wall_kennel_bays', 0, 0, 119, 24, 0.7).band('par_kennel_runs', 13, 118, 23, { dim: 0.45 });
    K.prop('bgobj/mnb_kennel_range', 30, 23, { dim: 0.25 }).prop('sf_tether_post', 50, 23).prop('sf_chain_stake', 62, 23).prop('sf_water_yoke', 78, 23).prop('sf_groom_bench', 108, 23).prop('extras/ex_claw_rake', 74, 18)
      .prop('extras/ex_dung_heap', 104, 23).prop('sx_gnawed_bone', 46, 23).prop('extras/ex_tether_ring', 64, 16).prop('sx_chewed_tether', 6, 23);
    K.hang('sc_cage_tackle', 110, 2);
    K.candles(23, 16, 52, 84, 114);
    K.ent('chest', 4, 23, { item: 'gold', id: r.id, far: true });   // in the bolt-hole: slid into
    K.foe('hound', 29, 23).foe('hound', 31, 23).foe('hound', 37, 23).foe('rat', 41, 23).foe('rat', 42, 23);
    K.foe('lizjavelin', 22, 23);   // the keeper of the runs, a lizard with javelins, the first of them
    r.debut = 'lizjavelin';
    r.calm = [[48, 2, 118, 23]];   // the feed store's trap, the well's foot and the door from the ring
    r.scen = { type: 'nests', title: 'THE WHELPING PENS', text: 'THE BITCHES WHELP IN THE PENS. BREAK EVERY PEN, AND MEET THE KENNEL WOLF.', note: 'BREAK THE PENS', lastTitle: 'THE KENNEL WOLF', lastNote: 'SLAY THE KENNEL WOLF', won: 'THE KENNELS ARE QUIET',
      nests: [P(16, 23), P(28, 23), P(40, 23)], ref: 'scenery/sf_hutch_cage', broke: 'scenery/sx_bent_bars', hp: 4, pool: ['hound'], brood: 1, every: 160, max: 4, last: at('wolf', 28, 23) };
  },
  // The Feed Store: the hayloft along the west with the storekeeper's purse, one flight down from its end; the bins,
  // the chaff cutter and the weighing frame; the stair up to the kennels' trap; in the floor at the east end, the mews'
  // trap. Rats in the hay, and the quillhog at the bins, the first of them.
  menagerie_5d(r, K) {
    M(K, 'mn_floor_sawdust', 'mn_ceil_hayloft', 'mn_wall_tack', OAK); K.air(1, 2, 78, 22);
    K.plat(1, 22, 14, 'mnp_hayloft_edge').down(23, 14, 9);   // the hayloft and its flight
    K.air(70, 0, 75, 1).up(63, 22, 15).plat(78, 78, 8, 'mnp_chain_feed_cradle').down(72, 2, 6).plat(70, 71, 2, LIP);   // the sack stair: east up the end wall, back west to the kennels' trap
    trap(r, 50, 'mnp_feed_platform');
    K.wall('mn_wall_tack', 0, 0, 79, 24, 0.7).band('par_hayloft', 1, 78, 23, { dim: 0.45 });
    K.prop('large/lg_hay_rack', 12, 14).prop('sf_hay_trusses', 4, 23).prop('sf_seed_sack', 10, 23).prop('sf_bran_barrow', 18, 23).prop('sf_chaff_cutter', 40, 23).prop('sf_sawdust_bin', 60, 23).prop('sf_feed_tubs', 46, 23)
      .prop('sw_feed_slate', 34, 18).prop('extras/ex_straw_drift', 28, 23).prop('sx_feed_scoop', 60, 23);
    K.hang('sc_hay_net', 40, 2);
    K.candles(23, 30, 58); K.candles(14, 20);
    K.ent('chest', 6, 14, { item: 'gold', id: r.id });
    K.foe('quillhog', 34, 23);   // at the bins, alone: the first
    K.foe('rat', 8, 23).foe('rat', 14, 23).foe('tick', 18, 23);
    r.debut = 'quillhog';
    r.calm = [[44, 2, 78, 23]];   // the mews' trap, and the foot of the stair from the kennels
  },
  // The Mews: the hawks' blocks round the great cage; a stair turning round the cage, west up to a corbel on the end
  // wall and back east over the cage to the feed store's trap (the floor under its first flight ends at the step under
  // the cell's door, so it is walked up, never under). West, on the step, the high cell's door behind its gate.
  menagerie_59(r, K) {
    M(K, 'mn_floor_midden', 'mn_ceil_kennel_vault', 'mn_wall_aviary_net'); K.air(1, 2, 38, 22).air(10, 0, 15, 1);
    K.solid(1, 19, 4, 22);   // the step
    K.down(3, 13, 10).plat(1, 2, 13, LIP).up(3, 12, 11).plat(14, 15, 2, LIP);   // round the cage: west to the corbel, back east to the trap
    K.wall('mn_wall_aviary_net', 0, 0, 39, 24, 0.7).band('par_aviary_hall', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/mnb_birdcage_tower', 8, 23, { dim: 0.3 }).prop('sf_nest_boxes', 30, 23).prop('sw_perch_bracket', 24, 16).prop('sf_bird_bath', 20, 23).prop('extras/ex_feathers', 16, 23)
      .prop('sf_fish_pail', 34, 23);
    K.hang('sc_bird_cage', 26, 2);
    K.candles(23, 18, 32);
    K.foe('crow', 19, 23).foe('tick', 21, 23);   // at the bath
    r.calm = [[22, 2, 38, 23]];   // the crane yard's door
  },
  // The Crane Yard: the feeding crane over the yard, where the carcasses were swung down to the cages; one long flight
  // up the crane's frame from the floor to the serpent house's trap (the floor under it ends at the loading dock's
  // face, so it is walked up, never under). East, up on the dock, the cage row's door. An ape under the crane, the first
  // of them.
  menagerie_58(r, K) {
    M(K, 'mn_floor_pit_gravel', 'mn_ceil_hoist_beams', 'mn_wall_stockade', OAK); K.air(1, 2, 38, 22).air(27, 0, 32, 1);
    K.solid(34, 19, 38, 22);   // the loading dock
    K.up(10, 22, 21).plat(31, 32, 2, LIP).plat(1, 7, 9, 'mnp_perch_beam'); hung(r, K, 7, 7, 9);   // up the crane's frame to the trap; the feeding beam out of the west wall, its end on a rod from the hoist beams
    K.wall('mn_wall_stockade', 0, 0, 39, 24, 0.7).band('par_cage_row', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/mnb_feeding_crane', 22, 23, { dim: 0.28 }).prop('sf_fish_pail', 28, 23).prop('sf_beast_crate', 5, 23).prop('extras/ex_dung_heap', 18, 23);
    K.candles(23, 7, 31);
    K.foe('ape', 4, 9);   // up on the feeding beam, the first of them
    r.debut = 'ape';
    r.calm = [[1, 2, 9, 23], [26, 2, 38, 23]];   // the mews' door; the dock and the foot of the trap's column
  },
  // The Cage Row: the barred cages of the small beasts along the back wall, the cage roofs over them; in the floor the
  // trap down to the Gallery of Mirrors; east, behind its gate, the gaol, where the cockatrice is kept.
  menagerie_5i(r, K) {
    M(K, 'mn_floor_straw_flags', 'mn_ceil_kennel_vault', 'mn_wall_cage_row'); K.air(1, 2, 38, 22);
    trap(r, 17, 'mnp_cage_roof');
    K.wall('mn_wall_cage_row', 0, 0, 39, 24, 0.7).band('par_cage_row', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/mnb_cage_block', 28, 23, { dim: 0.25 }).prop('sf_hutch_cage', 6, 23).prop('sf_snake_basket', 34, 23).prop('sx_bent_bars', 26, 23).prop('extras/ex_cage_post', 13, 23);
    K.hang('sc_bird_cage', 30, 2);
    K.candles(23, 10, 30);
    r.calm = [[1, 2, 38, 23]];   // three ways in on one floor: the cage row is kept quiet (its cockatrice is in the gaol)
  },
  // The Serpent House: the warm bench under the lamps where the basking things lay, the glass-fronted houses behind
  // it; in the floor at the west end, the crane yard's trap. A monitor on the bench, the first of them; scorpions in
  // the sand.
  menagerie_57(r, K) {
    M(K, 'mn_floor_midden', 'mn_ceil_kennel_vault', 'mn_wall_fresco'); K.air(1, 2, 78, 22);
    K.up(42, 22, 3, 22).solid(45, 20, 58, 22).down(59, 20, 3, 22);   // the warm bench
    trap(r, 27, 'mnp_pedestal_top');
    K.wall('mn_wall_fresco', 0, 0, 79, 24, 0.7).band('par_serpent_house', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/mnb_serpent_house', 52, 20, { dim: 0.25 }).prop('sf_snake_basket', 48, 20).prop('sf_salt_lick', 56, 20).prop('sw_fresco_beast', 62, 17).prop('extras/ex_fresco_border', 62, 19).prop('sf_seed_sack', 72, 23);
    K.hang('sc_ring_lantern', 52, 2);
    K.candles(23, 14, 66, 74);
    K.foe('monitor', 52, 20);   // on the warm bench, alone: the first
    K.foe('scorpion', 8, 23).foe('rat', 5, 23).foe('scorpion', 62, 23);
    r.debut = 'monitor';
    r.calm = [[14, 2, 40, 23], [64, 2, 79, 23]];   // the crane yard's trap; the slaughter yard's door
  },
  // The Slaughter Yard: the killing floor raised at the west end (the serpent house's door is in its end wall, a long
  // jump up from the yard), the hook rail, the dung cart; one flight up the yard's back wall from the floor to the ring's
  // trap (the floor under it ends at the killing floor's face, so it is walked up, never under: from its head the
  // killing floor is a drop away). East, the bear pit's coping. Boars and hounds at the offal.
  menagerie_56(r, K) {
    M(K, 'mn_floor_slurry_gutter', 'mn_ceil_hoist_beams', 'mn_wall_claw_grit'); K.air(1, 2, 78, 22).air(22, 0, 27, 1);
    K.solid(1, 19, 19, 22);   // the killing floor
    K.down(24, 2, 21).plat(22, 23, 2, LIP);   // one flight up the back wall to the ring's trap
    K.wall('mn_wall_claw_grit', 0, 0, 79, 24, 0.7).band('par_wagon_shed', 1, 78, 23, { dim: 0.45 });
    K.prop('large/lg_weighing_frame', 60, 23).prop('sf_dung_cart', 52, 23).prop('sf_feed_tubs', 12, 19).prop('extras/ex_dung_heap', 70, 23).prop('extras/ex_claw_gouge', 52, 15).prop('sx_gnawed_bone', 34, 23)
      .prop('sf_hoof_box', 74, 23);
    K.hang('sc_cage_tackle', 56, 2).hang('sc_cage_tackle', 66, 2);
    K.candles(19, 8); K.candles(23, 40, 76);
    K.foe('hound', 38, 23).foe('hound', 40, 23).foe('boar', 47, 23).foe('boar', 49, 23).foe('rat', 30, 23);   // the hounds at the flight's foot, the boars at the cart
    r.calm = [[1, 2, 19, 19], [20, 2, 28, 23], [50, 2, 79, 23]];   // the serpent house's door; under the ring's trap; the bear pit's door
  },
  // SET PIECE, two tiers. The Bear Pit, seen from the keepers' gallery: he comes in on the broad west coping, over the
  // pit's wall; one flight climbs from the coping's lip over the pit and comes up through the gallery that crosses the
  // pit on its posts (the aviary's door at its far end). From the gallery's west end, one long flight on up to the feed
  // hoist's trap. Down in the pit (a double jump deep) the bear, the first of them, and the den's gate at the pit's far
  // end. The first time, the wolves are let in on the gallery: hold it until the bell.
  menagerie_5b(r, K) {
    M(K, 'mn_floor_pit_gravel', 'mn_ceil_hoist_beams', 'mn_wall_bearpit'); K.air(1, 2, 78, 47).air(12, 0, 17, 1);
    K.solid(1, 40, 41, 47).up(38, 39, 17).plat(34, 78, 23, 'mnp_keeper_gallery');   // the coping, its flight over the pit (its head in the gallery's boards), the gallery
    K.down(14, 2, 21).plat(12, 13, 2, LIP);   // from the gallery's end up to the hoist's trap
    for (const x of [50, 62, 74]) K.pole(x + 0.2, 24, 48, POST);
    K.wall('mn_wall_bearpit', 0, 0, 79, 49, 0.7).wall('mn_wall_stockade', 1, 2, 78, 22, 0.66).band('par_bear_pits', 42, 78, 47, { dim: 0.42 }).band('par_keepers_gallery', 1, 78, 22, { dim: 0.45 }).band('par_kennel_runs', 1, 37, 39, { dim: 0.5 });
    K.prop('bgobj/mnb_bear_pit', 60, 48, { dim: 0.25 }).prop('sf_gnawed_beam', 56, 48).prop('extras/ex_pit_coping_end', 41, 40).prop('sx_gnawed_bone', 70, 48).prop('sf_scratch_post', 46, 48)
      .prop('extras/ex_claw_rake', 66, 45).prop('sw_lead_board', 8, 34).prop('sf_tether_post', 74, 23).prop('extras/ex_keeper_lantern', 60, 16).prop('sf_feed_tubs', 20, 40).prop('sf_hoof_box', 28, 40);
    K.hang('sc_hay_net', 66, 2);
    K.candles(40, 4, 30); K.candles(23, 46, 76); K.candles(48, 72);
    K.foe('bear', 58, 48);   // in the pit, alone: the first
    K.foe('wolf', 54, 23).foe('hound', 58, 23).foe('hound', 18, 40);
    r.debut = 'bear';
    r.calm = [[1, 25, 12, 40], [34, 2, 46, 23], [60, 2, 79, 23]];   // the coping by the slaughter yard's door; the gallery's end, under the hoist's trap; the aviary's door
    r.scen = { type: 'vigil', title: 'THE WOLVES ARE LET IN', text: 'THE KEEPERS LET THE WOLVES IN ON THE GALLERY. HOLD IT UNTIL THE BELL.', time: 1500, zone: [44, 2, 62, 23],
      pool: ['wolf', 'hound', 'boar'], points: [P(36, 23), P(66, 23), P(74, 23)], max: 3, every: 90 };
  },
  // The Feed Hoist: the shaft the fodder went up by, from the bear pit's gallery to the round beast house. Its floor at
  // the foot (the trap up from the gallery's flight), the loading deck half way (the wayring's door) and the hoist's
  // trap in the vault; a stair up the east wall to each, turning on the wall's corbels. Moths in the shaft.
  menagerie_5e(r, K) {
    M(K, 'mn_floor_sawdust', 'mn_ceil_hoist_beams', 'mn_wall_stockade', OAK); K.air(1, 2, 38, 47).air(25, 0, 30, 1);
    K.up(26, 47, 12).plat(38, 38, 36, 'mnp_chain_feed_cradle').down(25, 23, 13);   // floor to the deck: east onto a corbel, back west up through the deck
    K.plat(1, 38, 23, 'mnp_chain_lift');   // the loading deck (its boards run on over the flight's head)
    K.up(28, 22, 10).plat(38, 38, 13, 'mnp_chain_feed_cradle').down(27, 2, 11).plat(25, 26, 2, LIP);   // deck to the trap: east onto a corbel, back west to the trap's lip
    trap(r, 12, 'mnp_feed_platform');
    K.wall('mn_wall_stockade', 0, 0, 39, 49, 0.7).band('par_hayloft', 1, 38, 47, { dim: 0.42 }).band('par_wagon_shed', 1, 38, 22, { dim: 0.45 });
    K.prop('sf_bran_barrow', 4, 48).prop('sf_seed_sack', 20, 48).prop('sf_hay_trusses', 6, 23).prop('extras/ex_keeper_lantern', 36, 30).prop('sw_hay_hatch', 14, 17);
    K.hang('sc_cage_tackle', 12, 2);
    K.candles(48, 2); K.candles(23, 18);
    K.foe('moth', 14, 34).foe('moth', 16, 14).foe('crow', 24, 48);
    r.calm = [[2, 30, 20, 48], [1, 2, 38, 23]];   // the trap he comes up through; the upper floor, between the warp's door and the hatch
  },
  // The calm before the lord. The Round Beast House: the box gallery on the west where the Chimera's gate stands, the
  // Ramparts' trap over it (a stair from the gallery's end turns back on itself up to it); under the gallery, the pocket
  // where the feed hoist comes up and the bear keepers' lodge opens, its stair up the pier and back through the
  // gallery's boards. The pier parts the pocket from the house: the gallery's end drops onto it, a stair goes down its
  // face to the house's floor, the beasts' great cage and the font's door. Nothing lives here.
  menagerie_5g(r, K) {
    M(K, 'mn_floor_ring_kerb', 'mn_ceil_aviary_dome', 'mn_wall_fresco'); K.air(1, 2, 118, 47);
    K.solid(30, 27, 33, 47);   // the pier
    K.up(18, 47, 12).down(17, 23, 13).plat(1, 27, 23, 'mnp_keeper_gallery');   // pocket to gallery: east against the pier, back west up through the boards
    K.up(24, 22, 8).down(19, 2, 13).plat(17, 18, 2, LIP);   // gallery to the Ramparts' trap: east off its end, back west
    K.down(34, 41, 7).up(34, 40, 7).down(34, 27, 7);   // down the pier's face to the floor
    trap(r, 25, 'mnp_feed_platform');
    for (const x of [8, 24]) K.pole(x + 0.2, 24, 48, POST);
    K.wall('mn_wall_fresco', 0, 0, 119, 49, 0.7).wall('mn_wall_ring_tiers', 1, 25, 33, 48, 0.62).band('par_elephant_house', 41, 118, 47, { dim: 0.42 }).band('par_fresco_hall', 1, 27, 22, { dim: 0.45 });
    K.prop('bgobj/mnb_cage_block', 92, 48, { dim: 0.25 }).prop('large/lg_tamer_pedestal', 64, 48).prop('sw_chimera_shield', 6, 16).prop('extras/ex_fresco_border', 14, 14).prop('extras/ex_ring_cresset', 50, 48)
      .prop('extras/ex_ring_cresset', 112, 48).prop('sf_kerb_post', 104, 48).prop('extras/ex_grit_pier', 31.5, 27);
    K.hang('sc_ring_lantern', 76, 2).hang('sc_ring_lantern', 104, 2);
    K.candles(23, 10); K.candles(48, 4, 46, 112);
    r.calm = [[1, 2, 118, 48]];
  },
  // Vargan's den: the Menagerie's treasure den, where the Moonfang's crownless lord is kept on his chain. One bare floor
  // wall to wall, kept clear for him and his pack (he climbs the side walls, and they come out of the dark onto it), the
  // keepers' purse against the back wall. West, the lion pits' gantry; east, the beast house's pocket. Nothing else is
  // kept in it: no garrison (`src/bosses/alpha.js`: his field is this floor, he stands at x 12).
  menagerie_5k(r, K) {
    M(K, 'mn_floor_straw_flags', 'mn_ceil_hayloft', 'mn_wall_tack', OAK); K.air(1, 2, 38, 22);
    K.wall('mn_wall_tack', 0, 0, 39, 24, 0.7).wall('mn_wall_claw_grit', 4, 12, 35, 22, 0.76).band('par_tack_room', 1, 38, 23, { dim: 0.45 });
    K.prop('large/lg_muzzle_rack', 22, 23, { dim: 0.2 }).prop('sw_ibex_horns', 30, 15).prop('extras/ex_claw_gouge', 10, 14).prop('extras/ex_claw_gouge', 27, 11).prop('sx_gnawed_bone', 16, 23)
      .prop('sx_gnawed_bone', 29, 23);
    K.candles(23, 7, 33);
    K.ent('chest', 32, 23, { item: 'gold', id: r.id });
    r.noGarrison = true;
  },
  // goes down past the dens' roofs out of the room's foot: he is set back on the abutment he left, hurt.
  menagerie_pit(r, K) {
    K.skin('mn_wall_bearpit', 'mn_floor_pit_gravel', null, 2, 0.24).fog(INK).tone(0.7, GRIT, true); K.air(1, 0, 78, 13).air(18, 14, 61, 24);
    K.par('par_sil_cage_towers', 0.16, 16, { ground: INK }).par('par_sil_gantry_cranes', 0.45, 20, { dim: 0.42, ground: INK });
    K.wall('mn_wall_bearpit', 1, 14, 17, 24, 0.7).wall('mn_wall_bearpit', 62, 14, 78, 24, 0.7);
    // the pits under the span: their far wall falls away into the dark, the cage roofs of the dens a long way down
    K.wall('mn_wall_bearpit', 18, 15, 61, 17, 0.9).wall('mn_wall_bearpit', 18, 18, 61, 20, 0.95).wall('mn_wall_bearpit', 18, 21, 61, 24, 0.985)
;
    K.prop('bgobj/mnb_cage_block', 29, 37.5, { dim: 0.55 }).prop('bgobj/mnb_cage_block', 51, 37.5, { dim: 0.6 });
    K.solid(18, 14, 61, 14); for (let x = 18; x <= 61; x++) r.bm[14 * r.w + x] = 3;
    r.bridge = { x0: 18 * TILE, x1: 62 * TILE, y: 14 * TILE };
    K.prop('extras/ex_pit_coping_end', 17, 14).prop('extras/ex_pit_coping_end', 62, 14).prop('sf_lamp_post', 10, 14).prop('sf_lamp_post', 70, 14).prop('sf_chain_stake', 14, 14).prop('extras/ex_king_pole', 4, 14)
      .prop('extras/ex_king_pole', 75, 14);
    K.ent('sign', 7, 14, { text: 'THE LION PITS. THE GANTRY IS ROTTEN: IT HOLDS NO MAN FOR LONG. ONLY A RUNNER AT FULL STRIDE IS OVER BEFORE IT GOES.' });
    r.noGarrison = true;
  },
  // The Keepers' Stair: two storeys. The trap up from the gate hall in the lower floor, the font's door by it, the stair
  // up through the deck; on the deck the bell tower's door, and the flight up to the keepers' tower and the lion pits'
  // gantry. A lizardman on the deck, the first of them.
  menagerie_5a(r, K) {
    M(K, 'mn_floor_straw_flags', 'mn_ceil_kennel_vault', 'mn_wall_stockade', OAK); K.air(1, 2, 38, 47);
    K.plat(1, 38, 23, 'mnp_stockade_walk').solid(30, 14, 38, 22).up(21, 22, 9);   // the deck, the keepers' tower and its flight
    stair(r, 48, 23, 2, 37, (c) => c >= 3 && c <= 17, { well: true, keep: [[18, 40, 25, 47], [33, 40, 38, 47]], flights: [2, 3], footOk: (x, d) => d < 0 && x <= 12, tries: 500 });
    trap(r, 19);
    K.wall('mn_wall_stockade', 0, 0, 39, 49, 0.7).band('par_keepers_gallery', 1, 38, 47, { dim: 0.42 }).band('par_tack_room', 1, 29, 22, { dim: 0.45 });
    K.prop('large/lg_muzzle_rack', 34, 14).prop('sw_lead_board', 8, 42).prop('sf_tether_post', 4, 48).prop('extras/ex_keeper_lantern', 36, 40).prop('sx_straw_tufts', 14, 48).prop('sw_hay_hatch', 12, 17);
    K.candles(48, 18); K.candles(23, 4); K.candles(14, 37);
    K.foe('lizardman', 18, 23);   // on the deck, alone: the first
    K.foe('tick', 8, 48).foe('crow', 14, 36);
    r.debut = 'lizardman';
    r.calm = [[14, 30, 38, 48], [30, 2, 38, 14]];   // the trap he comes up through and the font's door; the gantry's door
  },
  // The Bell Tower: three storeys round the keepers' bell, a deck at each door (the font's at the head, the keepers'
  // stair's in the middle, the wayring's at the foot), two flights up to each, turning on the walls' beams. The harpy in the bell loft, the first
  // of them.
  menagerie_5f(r, K) {
    M(K, 'mn_floor_straw_flags', 'mn_ceil_hoist_beams', 'mn_wall_stockade', OAK); K.air(1, 2, 38, 72);
    K.up(26, 72, 12).plat(38, 38, 61, 'mnp_perch_beam').down(25, 48, 13);   // the foot to the middle deck: east up the wall, back west through the boards
    K.down(2, 36, 12).plat(1, 1, 36, 'mnp_perch_beam').up(2, 35, 13);   // the middle deck to the bell loft: west up the wall, back east through the boards
    K.plat(1, 38, 48, 'mnp_stockade_walk').plat(1, 38, 23, 'mnp_stockade_walk');   // the decks (their boards run on over the flights' heads)
    K.wall('mn_wall_stockade', 0, 0, 39, 74, 0.7).band('par_sil_cage_towers', 1, 38, 72, { dim: 0.42 }).band('par_keepers_gallery', 1, 38, 47, { dim: 0.45 }).band('par_hayloft', 1, 38, 22, { dim: 0.48 });
    K.prop('large/lg_bell_post', 30, 73).prop('sf_hay_trusses', 8, 73).prop('sw_bell_pull', 34, 43).prop('extras/ex_keeper_lantern', 4, 40).prop('extras/ex_keeper_lantern', 36, 16);
    K.hang('sc_bird_cage', 22, 2);
    K.candles(73, 16); K.candles(48, 30); K.candles(23, 12);
    K.foe('harpy', 22, 10);   // in the bell loft, alone: the first
    K.foe('crow', 20, 60).foe('moth', 14, 36);
    r.debut = 'harpy';
  },
  // The Aviary Hall: the great domed cage behind its netting, the bird baths and nest boxes; the stair up to the dome's
  // trap. West the bear pit's gallery, east the flight cage. Nothing kept in it: its wyvernling has flown up into the dome.
  menagerie_5h(r, K) {
    M(K, 'mn_floor_midden', 'mn_ceil_aviary_dome', 'mn_wall_aviary_net'); K.air(1, 2, 38, 22);
    hatchUp(r, K, 17, 23, 6, 34, { flights: [2, 3] });
    K.wall('mn_wall_aviary_net', 0, 0, 39, 24, 0.7).band('par_aviary_hall', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/mnb_aviary_dome', 20, 23, { dim: 0.28 }).prop('sf_bird_bath', 10, 23).prop('sf_nest_boxes', 30, 23).prop('extras/ex_feathers', 26, 23);
    K.candles(23, 4, 36);
  },
  // The Aviary Dome: under the netted dome, the perches and the swinging cages, a perch beam over the floor with the
  // bird-keeper's purse; the trap down to the hall. A wyvernling loose under the dome, the first of them, far from the
  // trap and the door. The first time, a ward burns on the keepers' lamps: put them out.
  menagerie_5l(r, K) {
    M(K, 'mn_floor_midden', 'mn_ceil_aviary_dome', 'mn_wall_aviary_net'); K.air(1, 2, 78, 22);
    K.plat(20, 27, 17, 'mnp_perch_beam'); posted(K, 20, 27, 17, 23);   // the keeper's perch on its two posts
    trap(r, 57, 'mnp_perch_beam');
    K.par('par_sil_aviary_domes', 0.16, 16, { dim: 0.2 });
    K.wall('mn_wall_aviary_net', 0, 0, 79, 24, 0.66).band('par_aviary_hall', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/mnb_birdcage_tower', 40, 23, { dim: 0.25 }).prop('sf_bird_bath', 46, 23).prop('extras/ex_feathers', 34, 23).prop('sx_feathers', 66, 23).prop('sw_perch_bracket', 10, 14).prop('sw_perch_bracket', 70, 14);
    K.hang('sc_bird_cage', 12, 2).hang('sc_bird_cage', 52, 2).hang('sc_bird_cage', 66, 2);
    K.candles(23, 6, 32, 48, 72); K.candles(17, 22);
    K.ent('chest', 25, 17, { item: 'gold', id: r.id });
    K.foe('wyvernling', 30, 10);
    r.debut = 'wyvernling';
    K.foe('moth', 8, 12).foe('moth', 14, 6).foe('crow', 6, 23).foe('crow', 40, 23).foe('moth', 18, 10);
    r.calm = [[50, 2, 70, 23]];   // the trap up from the hall
    r.scen = { type: 'snuff', title: "THE KEEPERS' LAMPS", text: "A WARD BURNS ON THE KEEPERS' LAMPS. PUT OUT EVERY ONE.", zone: [24, 2, 50, 23],
      pool: ['moth', 'crow', 'moth'], points: [P(8, 23), P(36, 12), P(44, 23), P(72, 23)], max: 3, every: 110 };
  },
  // The Flight Cage: two storeys of netting, the stair from the hall's door up to the dome's; high over it a birdcage
  // gallery on its chains with a purse (the grapple's: from the stair's head, ring to ring).
  menagerie_5j(r, K) {
    M(K, 'mn_floor_midden', 'mn_ceil_aviary_dome', 'mn_wall_aviary_net'); K.air(1, 2, 38, 47);
    K.up(26, 47, 12).plat(38, 38, 36, 'mnp_perch_beam').down(25, 23, 13).plat(1, 24, 23, 'mnp_chain_birdcage_gallery');   // east up the end wall, back west to the gallery at the dome's door
    K.plat(30, 36, 11, 'mnp_chain_cage_floor'); hung(r, K, 30, 36, 11); hung(r, K, 12, 24, 23);   // the birdcage on its rods from the dome's ring beam; the gallery's, at its middle and its end
    for (const [x, y] of [[18, 13], [26, 10]]) r.rings.push({ x: x * TILE + 8, y: y * TILE });
    K.wall('mn_wall_aviary_net', 0, 0, 39, 49, 0.66).band('par_aviary_hall', 1, 38, 47, { dim: 0.42 }).band('par_sil_aviary_domes', 7, 38, 22, { dim: 0.45 });
    K.prop('sf_nest_boxes', 8, 48).prop('sf_bird_bath', 16, 48).prop('extras/ex_feathers', 12, 48).prop('sw_perch_bracket', 4, 18);
    K.candles(48, 4); K.candles(23, 3);
    K.ent('chest', 33, 11, { item: 'gold', id: r.id, far: true, glint: true });
    K.foe('wasp', 26, 30).foe('moth', 30, 36).foe('crow', 30, 48);
    r.debut = 'wasp';
    r.calm = [[1, 25, 24, 48]];   // the hall's door
  },
};
// The small rooms the plan fills itself (the gate's vestibule, a font, a wayring, the relic's cell, a secret, the
// Chimera's ring): their own layout, in the menagerie's grit and timber.
const DRESS = {
  vest: (K) => M(K, 'mn_floor_straw_flags', 'mn_ceil_hoist_beams', 'mn_wall_stockade', OAK).wall('mn_wall_stockade', 0, 0, K.W - 1, K.H - 1, 0.7).band('par_cage_row', 1, K.W - 2, 23, { dim: 0.45 })
    .prop('bgobj/mnb_chimera_gate', 64, 23, { dim: 0.3 }).prop('extras/ex_stockade_post', 8, 23).prop('extras/ex_stockade_post', 27, 23).prop('sf_tether_post', 54, 23),
  save: (K, r) => M(K, 'mn_floor_ring_kerb', 'mn_ceil_aviary_dome', 'mn_wall_fresco').wall('mn_wall_fresco', 0, 0, 39, 24, 0.7).band('par_fresco_hall', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_ring_cresset', 9, 23).prop('extras/ex_ring_cresset', 30, 23).prop(...({ menagerie_c5: ['sf_water_yoke', 34, 23], menagerie_c6: ['sf_hay_trusses', 5, 23] }[r.id] || ['sf_kerb_post', 35, 23])),   // each font's own: the gate's water, the tower's hay, the beast house's kerb
  warp: (K) => M(K, 'mn_floor_pit_grate', 'mn_ceil_kennel_vault', 'mn_wall_cage_row').wall('mn_wall_cage_row', 0, 0, 39, 24, 0.7).band('par_cage_row', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_cage_post', 9, 23).prop('extras/ex_cage_post', 30, 23),
  relic: (K) => M(K, 'mn_floor_ring_sand', 'mn_ceil_bigtop', 'mn_wall_trophy_studs').wall('mn_wall_trophy_studs', 0, 0, 39, 24, 0.7).band('par_keepers_gallery', 1, 38, 23, { dim: 0.42 })
    .prop('extras/ex_king_pole', 9, 23).prop('extras/ex_king_pole', 30, 23).hang('sc_ring_lantern', 20, 2),
  secret: (K, r) => {
    M(K, 'mn_floor_midden', 'mn_ceil_kennel_vault', 'mn_wall_claw_grit').wall('mn_wall_claw_grit', 0, 0, 39, 24, 0.78);
    if (r.id === 'menagerie_c8') {   // the cage row's gaol: the cockatrice kept in it, the first of them, its cage door torn off
      K.band('par_cage_row', 13, 38, 23, { dim: 0.55 }).prop('large/lg_broken_door', 19, 23).prop('sx_bent_bars', 26, 23).prop('extras/ex_claw_rake', 24, 17).prop('sf_chain_stake', 35, 23).hang('sc_cage_tackle', 28, 2);
      K.foe('cockatrice', 30, 23); r.debut = 'cockatrice';
    } else if (r.id === 'menagerie_c9') {   // the bear's den behind the pit: its scratching post, what it gnawed
      K.band('par_bear_pits', 13, 38, 23, { dim: 0.55 }).prop('sf_scratch_post', 18, 23).prop('sx_gnawed_bone', 24, 23).prop('sf_gnawed_beam', 29, 23).prop('extras/ex_claw_gouge', 22, 15).prop('extras/ex_claw_rake', 36, 17).prop('sf_beast_crate', 5, 23);
    } else {   // the mews' high cell: the hawk kept apart, its block on two posts
      K.band('par_aviary_hall', 1, 38, 23, { dim: 0.55 }).prop('sf_nest_boxes', 8, 23).prop('sw_perch_bracket', 30, 14).prop('extras/ex_feathers', 19, 23).prop('sf_fish_pail', 27, 23).hang('sc_bird_cage', 12, 2);
      for (let y = 3; y < r.h - 3; y++) for (let x = 2; x < r.w - 2; x++) if (r.at(x, y) === 2 && r.at(x - 1, y) !== 2) { let b = x; while (r.at(b + 1, y) === 2) b++; posted(K, x, b, y, 23); x = b; }
    }
  },
  boss: (K, r) => { M(K, 'mn_floor_ring_sand', 'mn_ceil_bigtop', 'mn_wall_bigtop').wall('mn_wall_bigtop', 0, 0, K.W - 1, K.H - 1, 0.72).band('par_ring_tiers', 1, K.W - 2, K.H - 2, { dim: 0.46 }).platKind('mnp_tier_bench')
      .prop('extras/ex_ring_cresset', 7, K.H - 2).prop('extras/ex_ring_cresset', K.W - 8, K.H - 2).hang('sc_ring_lantern', 26, 2).hang('sc_ring_lantern', K.W - 26, 2);
    // the flyers' stands hang on their falls from the big top's rigging, or from the stand over them (not the one before the lord's own seat)
    for (let y = 3; y < r.h - 3; y++) for (let x = 2; x < r.w - 2; x++) if (r.at(x, y) === 2 && r.at(x - 1, y) !== 2) { let b = x; while (r.at(b + 1, y) === 2) b++; if (b < r.w / 2 - 6 || x > r.w / 2 + 5) hung(r, K, x, b, y, POST); x = b; }
  },
};

export function buildMenagerie(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  buildRoom(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}

// a room of the plan's own, set down with its own name (not the castle's running count, so no other room's name moves)
function room(id, x, y, cw, kind) {
  const Ar = AREA.menagerie, r = new CastleRoom(id, Ar, x, y, cw, 1, kind);
  for (const [cx, cy] of cellsOf(r)) occ.set(cell(cx, cy), id);
  ROOMS[id] = r; Ar.rooms.push(r); return r;
}
// no way between a and b
const cut = (a, b) => { ROOMS[a].links = ROOMS[a].links.filter((l) => l.to !== b); ROOMS[b].links = ROOMS[b].links.filter((l) => l.to !== a); };
// The Menagerie's own changes to the castle's plan. The lion pits' gantry (a room of its own between the keepers' stair
// and the bear keepers' lodge, its doors high on the gantry's abutments): the Wolf's short way back from the lord's door
// to the gate. The gate hall's trap down into the kennel runs (fallen through; the Wall Kick climbs the well back up).
// The feed store's trap down into the mews (the lower loop: ring, kennels, feed store, mews, crane yard, serpent house,
// slaughter yard, ring). The bear pit's west door on its coping, and no hatch from it to the aviary's dome (the aviary
// is its own loop: hall, dome, flight cage). The hatches over their stairs.
export function planMenagerie({ relink, join }) {
  room('menagerie_pit', 66, -2, 2, 'room');
  join('menagerie_5a', 65, -2, 'menagerie_pit', 66, -2, { fa: 14, fb: 14 });
  join('menagerie_pit', 67, -2, 'menagerie_5k', 68, -2, { fa: 14 });   // the den's door on its floor
  join('menagerie_54', 65, 0, 'menagerie_5c', 65, 1, { hx: 10, drop: true });
  join('menagerie_5d', 64, 2, 'menagerie_59', 64, 3, { hx: 10 });
  relink('menagerie_5c', 'menagerie_5d', { hx: 30 });
  cut('menagerie_5b', 'menagerie_5l');
  relink('menagerie_54', 'menagerie_5a', { hx: 19 });
  relink('menagerie_55', 'menagerie_56', { hx: 22 });
  relink('menagerie_56', 'menagerie_5b', { fb: 15 });
  relink('menagerie_57', 'menagerie_56', { fb: 19 });   // the serpent house's door into the slaughter yard's killing floor
  relink('menagerie_57', 'menagerie_58', { hx: 27 });   // the trap over the crane's frame
  relink('menagerie_58', 'menagerie_5i', { fa: 19 });   // the cage row's door up on the loading dock
  relink('menagerie_59', 'menagerie_ca', { fa: 19 });   // the high cell's door up on the mews' step
  relink('menagerie_5b', 'menagerie_5e', { hx: 12 });
  relink('menagerie_5e', 'menagerie_5g', { hx: 25 });
}
