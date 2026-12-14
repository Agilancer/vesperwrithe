// The Alchemist's Laboratory, room by room: copper, glass, firebrick and what was left cooking. Its ways up are its own
// plant: loft ladders in the flues, pulley platforms on their chains, brick ovens to climb, catwalks of copper grating
// with a well in them. Rules: docs/LEVEL_DESIGN.md. Art: docs/LAB_ART.md.
import { TILE, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const RUNG = 'clamp_rail', LIP = 'copper_flange_plate', COPPER = ['#c08a5a', '#8a5a3a', '#5c3a2e', '#2a1c20', '#16101a'], RAIL = ['#16101a', '#8a5a3a', '#5c3a2e', '#16101a'];
const A = (K, floor = 'scorched_hearth_flags', ceil = 'sooted_groin_vault', fill = 'salt_bloom_brick') => K.skin(fill, floor, ceil, 2, 0.26).fog('#0d0a10').tone(0.74, COPPER);
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'iron_grating_walk') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
// a loft ladder: two rails and its rungs, from the floor under row `from` up through rows `to`..; rungs four rows apart
function ladder(K, x0, to, from) {
  K.pole(x0 + 1.75, to, from, RAIL).pole(x0 + 5, to, from, RAIL);
  for (let y = from - 4; y >= to; y -= 4) K.plat(x0 + 2, x0 + 4, y, RUNG);
}
// the ladder under a vault hatch (six wide from hx): rungs to row 6, the hatch's lip beside the top one
function hatch(K, hx, from) { ladder(K, hx, 6, from - (((from - 6) % 4) || 4) + 4); K.plat(hx, hx + 1, 2, LIP); }

const ROOM = {
  // The Wash-house: basins and aprons behind the false wall. Something small is in the sink: the first gremlin, alone.
  lab_2c(r, K) {
    A(K, 'wet_lead_sheet', 'hanging_pipe_ceiling'); K.air(1, 2, 38, 22).solid(1, 2, 8, 8);
    K.wall('splash_tile_white', 0, 0, 39, 24, 0.78).band('bench_row', 1, 38, 23, { dim: 0.45 });
    K.prop('basin_stand', 8, 23).prop('water_butt', 12, 23).prop('apron_gloves', 20, 17).prop('tap_basin', 28, 17).prop('mop_bucket', 34, 23).prop('green_puddle', 22, 23).hang('pipe_drip', 30, 2);
    K.candles(23, 5, 35);
    K.foe('gremlin', 26, 23);
  },
  // The Still Hall: three screens round the great still, grates down to the stores and the font, the flue's ladder at the
  // east end. Acid jellies drift over the benches.
  lab_2d(r, K) {
    A(K); K.air(1, 2, 118, 22).solid(70, 20, 84, 22).up(67, 22, 3, 22).down(85, 20, 3, 22); hatch(K, 97, 23); trap(r, 17); trap(r, 57);
    K.wall('soot_brick_chalk', 0, 0, 119, 24).band('still_hall', 1, 118, 23, { dim: 0.45 });
    K.prop('large/great_still', 77, 20).prop('large/retort_gantry', 28, 23, { dim: 0.1 }).prop('large/distilling_arcade', 46, 23, { dim: 0.15 }).prop('work_trestle', 10, 23).prop('flask_tub', 36, 23).prop('ring_stand', 64, 23).prop('crock_row', 112, 23)
      .prop('chalk_board', 14, 17).prop('gauge_wall', 66, 16).prop('glass_shards', 90, 23).prop('extras/acid_splash', 40, 23);
    for (const x of [14, 40, 76, 110]) K.hang('lamp_chain', x, 2);
    K.candles(23, 6, 30, 64, 92, 114);
    K.foe('acidjelly', 34, 14).foe('acidjelly', 80, 13).foe('gremlin', 77, 20);
  },
  // The Reagent Store: shelves of jars under the still hall. An alchemist at his bench, alone, throwing what he mixes.
  lab_2e(r, K) {
    A(K, 'acid_etched_slate', 'flue_beam_lattice'); K.air(1, 2, 38, 22).solid(28, 2, 38, 8); hatch(K, 17, 23);
    K.wall('oak_wainscot_straps', 0, 0, 39, 24).band('bottle_bays', 1, 38, 23, { dim: 0.45 });
    K.prop('large/desk_lectern', 30, 23).prop('straw_jars', 6, 23).prop('acid_cask', 10, 23).prop('vial_shelf', 12, 17).prop('powder_heap', 24, 23).hang('herb_string', 8, 2);
    K.candles(23, 4, 36);
    K.foe('alchemist', 29, 23);
  },
  // The Flue: the laboratory's hub, three storeys of chimney with one loft ladder up the middle of it and a copper
  // catwalk either side at every floor. Imps ride its draught.
  lab_2f(r, K) {
    A(K, 'copper_grating_drain', 'flue_beam_lattice'); K.air(1, 2, 38, 72);
    for (const f of [23, 48]) K.solid(1, f, 14, f).solid(25, f, 38, f);
    ladder(K, 16, 6, 74); K.plat(17, 18, 2, LIP); trap(r, 17);
    K.wall('soot_brick_chalk', 0, 0, 39, 74).band('flue_stacks', 1, 38, 73, { dim: 0.45 }).band('pipe_forest', 1, 14, 48, { dim: 0.5 }).band('pipe_forest', 25, 38, 48, { dim: 0.5, dx: 80 }).band('gauge_wall', 1, 14, 23, { dim: 0.5 }).band('gauge_wall', 25, 38, 23, { dim: 0.5, dx: 120 });
    K.prop('coke_basket', 6, 73).prop('coal_scuttle', 32, 73).prop('pipe_riser', 36, 73).prop('valve_wheel', 30, 42).prop('valve_wheel', 8, 17).prop('extras/soot_streak', 30, 60).prop('extras/soot_streak', 8, 36).prop('slag_bucket', 4, 48).prop('tongs_rack', 34, 23);
    K.candles(73, 8, 34); K.candles(48, 30); K.candles(23, 6);
    K.foe('imp', 30, 62).foe('imp', 8, 36);
  },
  // The Great Work: two storeys round the athanor. A copper gallery to the west door, two flights down past the
  // furnace's landing. The first time he stands in it, the work goes on without its master.
  lab_2g(r, K) {
    A(K, 'chalk_circle_slate', 'star_chart_vault'); K.air(1, 2, 78, 47).solid(1, 23, 30, 23);
    K.down(31, 23, 13).solid(44, 36, 54, 37).down(55, 36, 12); trap(r, 57);
    K.wall('soot_brick_chalk', 0, 0, 79, 49).band('furnace_row', 1, 78, 48, { dim: 0.45 }).band('diagram_wall', 1, 30, 23, { dim: 0.5 });
    K.prop('large/athanor_tower', 20, 48).prop('bgobj/great_scale', 49, 36, { dim: 0.25 }).prop('large/crystal_plinth', 8, 48).prop('bgobj/sigil_brazier', 72, 48, { dim: 0.15 }).prop('hourglass_stand', 6, 23).prop('diagram_drum', 12, 23).prop('work_chair', 24, 23)
      .prop('crucible_trio', 34, 48).prop('bone_mortar', 40, 48).prop('extras/chalk_arc', 30, 48).prop('extras/rune_arc', 60, 40);
    for (const x of [14, 40, 66]) K.hang('globe_lantern', x, 2);
    K.candles(48, 12, 30, 44, 76); K.candles(23, 8, 26); K.candles(36, 46);
    K.foe('alchemist', 16, 23).foe('retortimp', 34, 48).foe('acidjelly', 60, 14);
    r.scen = { type: 'vigil', title: 'THE GREAT WORK', text: 'THE DOORS ARE SEALED. OUTLAST WHAT THE FURNACE BRINGS UP.', time: 2100, pool: ['retortimp', 'acidjelly', 'gremlin', 'retortimp'], points: [P(8, 48), P(36, 48), P(70, 48), P(50, 30), P(16, 23), P(60, 14)], max: 5, every: 75 };
  },
  // The Vat Hall: four screens of brewing vats to climb over, the pulley shaft's ladder, the grate down to the Aqueduct.
  // The first time through, the vats boil over.
  lab_2h(r, K) {
    A(K, 'burnt_flags_runnel', 'hanging_pipe_ceiling'); K.air(1, 2, 158, 22);
    for (const x of [24, 78, 122]) K.solid(x, 19, x + 8, 22).solid(x - 3, 21, x - 1, 22).solid(x + 9, 21, x + 11, 22);
    hatch(K, 57, 23); trap(r, 97);
    K.plat(40, 45, 16, 'vat_gangway').plat(110, 115, 16, 'vat_gangway');
    K.wall('copper_plate_patina', 0, 0, 159, 24, 0.78).band('vat_hall', 1, 158, 23, { dim: 0.45 });
    K.prop('large/vat_paddle', 46, 23, { dim: 0.1 }).prop('large/steam_boiler', 142, 23, { dim: 0.1 }).prop('large/cauldron_crane', 100, 23, { dim: 0.1 }).prop('mop_bucket', 10, 23).prop('water_butt', 68, 23).prop('salt_sack', 150, 23)
      .prop('stool_round', 28, 19).prop('cauldron_small', 82, 19).prop('flask_tub', 126, 19).prop('green_puddle', 36, 23).prop('green_puddle', 92, 23).prop('extras/foam_stain', 116, 23).prop('valve_wheel', 16, 17).prop('valve_wheel', 136, 17);
    for (const x of [14, 50, 90, 130]) K.hang('lamp_chain', x, 2);
    K.candles(23, 6, 36, 70, 108, 154);
    K.ent('chest', 113, 16, { item: 'gold', id: r.id });
    K.foe('slime', 28, 19).foe('bubbler', 82, 19).foe('bubbler', 126, 19).foe('gremlin', 148, 23);
    r.scen = { type: 'ambush', title: 'THE VATS BOIL OVER', text: 'THE DOORS ARE SEALED. SLAY WHAT CLIMBS OUT OF THE BREW.', waves: [[at('slime', 28, 19), at('slime', 82, 19), at('slime', 126, 19)], [at('bubbler', 28, 19), at('acidjelly', 60, 12), at('bubbler', 126, 19), at('acidjelly', 104, 12)], [at('tar', 82, 19, { elite: true }), at('gremlin', 20, 23), at('gremlin', 140, 23)]] };
  },
  // The Drains: under the great work, in by one ladder and out by the other. Quicksilver runs loose along its gutter.
  lab_2i(r, K) {
    A(K, 'copper_grating_drain', 'hanging_pipe_ceiling', 'slag_clinker'); K.air(1, 2, 118, 22).solid(34, 2, 86, 11); hatch(K, 97, 23); hatch(K, 17, 23);
    K.wall('lead_wiped_seams', 0, 0, 119, 24, 0.78).band('pipe_forest', 1, 118, 23, { dim: 0.48 });
    K.prop('pipe_riser', 40, 23).prop('pipe_riser', 80, 23).prop('lead_pigs', 50, 23).prop('slag_bucket', 66, 23).prop('green_puddle', 58, 23).prop('extras/green_seep', 46, 20).prop('extras/verdigris_drip', 72, 19).prop('extras/rust_bloom', 60, 18);
    K.candles(23, 30, 90);
    K.foe('quicksilver', 46, 23).foe('quicksilver', 72, 23);
  },
  // The Pulley Shaft: three platforms hung on their chains between the vat hall and the flue's foot. An imp, and a drop.
  lab_2j(r, K) {
    A(K, 'copper_grating_drain', 'flue_beam_lattice'); K.air(1, 2, 38, 47).solid(1, 23, 16, 23);
    K.plat(20, 25, 41, 'pulley_platform').plat(28, 33, 35, 'pulley_platform').plat(20, 25, 29, 'pulley_platform'); trap(r, 17);
    K.wall('soot_brick_chalk', 0, 0, 39, 49).band('sil_cranes', 1, 38, 48, { dim: 0.3 }).band('bellows_gallery', 1, 38, 48, { dim: 0.5 });
    K.prop('bottle_crate', 6, 48).prop('salt_sack', 10, 48).prop('firebrick_pile', 34, 48).prop('apron_post', 8, 23).prop('valve_wheel', 34, 42);
    K.candles(48, 30); K.candles(23, 6);
    K.foe('imp', 12, 34);
  },
  // The Crystal Closet: a dead end over the drains where the geodes are kept. Something bright is kept with them.
  lab_2k(r, K) {
    A(K, 'glass_lens_floor', 'copper_rib_plate', 'slag_clinker'); K.air(1, 2, 78, 22).solid(67, 18, 78, 22); trap(r, 57);
    K.plat(63, 66, 20, 'crystal_pocket_ledge');
    K.wall('obsidian_fissures', 0, 0, 79, 24, 0.8).band('crystal_vault', 1, 78, 23, { dim: 0.42 });
    K.prop('bgobj/geode_cluster', 34, 23, { dim: 0.1 }).prop('large/crystal_plinth', 10, 23).prop('shard_mound', 24, 23).prop('extras/crystal_bloom', 46, 16).hang('crystal_druse', 30, 2).hang('crystal_druse', 66, 2);
    K.candles(23, 20, 48);
    K.ent('chest', 73, 18, { item: 'arms', id: r.id });
    K.foe('quicksilver', 40, 23);
  },
  // The Glasshouse Lobby: between the pulley shaft and the dark room, the loft ladder up to the boiler stair. A coil of
  // living wire, alone.
  lab_2l(r, K) {
    A(K, 'acid_etched_slate', 'glass_lantern_roof'); K.air(1, 2, 38, 22); hatch(K, 17, 23);
    K.wall('glass_brick_came', 0, 0, 39, 24, 0.8).band('glassblower_arcade', 1, 38, 23, { dim: 0.45 });
    K.prop('glass_heap', 8, 23).prop('work_trestle', 30, 23).prop('flask_rack', 30, 17).prop('retort_cradle', 12, 23);
    K.candles(23, 5, 35);
    K.foe('coil', 28, 23);
  },
  // The Glassblowers' Shop: a dead end, the furnaces still lit. A ward is on its burners.
  lab_2m(r, K) {
    A(K, 'diamond_hearth_burn', 'flue_beam_lattice'); K.air(1, 2, 118, 22).solid(1, 19, 10, 22).solid(11, 21, 14, 22).solid(54, 20, 66, 22).up(51, 22, 3, 22).down(67, 20, 3, 22);
    K.wall('firebrick_glaze', 0, 0, 119, 24, 0.8).band('glassblower_arcade', 1, 118, 23, { dim: 0.45 });
    K.prop('large/glassblower_furnace', 60, 20).prop('bgobj/glass_furnace', 28, 23, { dim: 0.15 }).prop('bgobj/glass_furnace', 92, 23, { dim: 0.15 }).prop('glass_heap', 44, 23).prop('tongs_rack', 74, 23).prop('sand_bath', 80, 23).prop('coke_basket', 108, 23).prop('glass_shards', 70, 23);
    K.candles(23, 18, 40, 48, 72, 84, 104); K.candles(20, 56);
    K.ent('chest', 5, 19, { item: 'arms', id: r.id });
    K.foe('retortimp', 60, 20).foe('imp', 30, 13).foe('imp', 92, 13);
    r.scen = { type: 'snuff', title: 'THE BURNERS', text: 'A WARD BURNS ON THE GLASSBLOWERS\' FLAMES. PUT OUT EVERY ONE.', pool: ['imp', 'retortimp'], points: [P(28, 23), P(60, 12), P(92, 23), P(110, 23)], max: 4, every: 100 };
  },
  // The Dark Room: a closet of lenses beyond the glasshouse lobby, a veiled door at its far end.
  lab_2n(r, K) {
    A(K, 'glass_lens_floor', 'copper_rib_plate'); K.air(1, 2, 38, 22);
    K.wall('obsidian_fissures', 0, 0, 39, 24, 0.82).band('observation_windows', 1, 38, 23, { dim: 0.5 });
    K.prop('bronze_mirror', 12, 18).prop('hourglass_stand', 8, 23).prop('specimen_case', 28, 23).hang('globe_lantern', 20, 2);
    K.candles(23, 6);
    K.foe('acidjelly', 24, 14);
  },
  // The Coal Cellar: the font's anteroom, coal and coke for the furnaces. Quiet.
  lab_2o(r, K) {
    A(K, 'scorched_hearth_flags', 'sooted_groin_vault', 'slag_clinker'); K.air(1, 2, 38, 22); hatch(K, 17, 23);
    K.wall('soot_brick_chalk').band('sil_chimneys', 1, 38, 23, { dim: 0.3 });
    K.prop('coal_heap', 8, 23).prop('coke_basket', 12, 23).prop('coal_scuttle', 30, 23).prop('firebrick_pile', 34, 23).prop('extras/soot_hand', 10, 17);
    K.candles(23, 6);
  },
  // The Herb Loft: under the roof, drying racks and a ladder down the middle of it. A homunculus got out of its jar.
  lab_2p(r, K) {
    A(K, 'acid_etched_slate', 'flue_beam_lattice'); K.air(1, 2, 38, 47).solid(1, 23, 14, 23).solid(25, 23, 38, 23);
    ladder(K, 16, 25, 49); trap(r, 17);
    K.wall('oak_wainscot_straps', 0, 0, 39, 49).band('herb_loft', 1, 38, 23, { dim: 0.45 }).band('drawer_wall', 1, 38, 48, { dim: 0.5 });
    K.prop('salt_sack', 6, 48).prop('straw_jars', 32, 48).prop('diagram_drum', 34, 23).prop('work_chair', 6, 23).hang('herb_string', 8, 2).hang('herb_string', 30, 2).hang('fish_string', 32, 25);
    K.candles(48, 30); K.candles(23, 10, 30);
    K.foe('homunculus', 30, 23);
  },
  // The Condenser: the long way round between the herb loft and the flue's top, four flights down its worm.
  lab_2q(r, K) {
    A(K, 'wet_lead_sheet', 'copper_rib_plate'); K.air(1, 2, 38, 72).solid(1, 23, 14, 23);
    K.down(15, 23, 13).solid(28, 36, 38, 37).up(16, 47, 12).solid(1, 48, 15, 49).down(16, 48, 13).solid(29, 61, 38, 62).up(17, 72, 12);
    K.wall('copper_plate_patina', 0, 0, 39, 74, 0.8).band('sil_worm_coils', 1, 38, 73, { dim: 0.3 }).band('retort_racks', 1, 38, 73, { dim: 0.5 }).band('copper_wall', 1, 15, 48, { dim: 0.5 }).band('alembic_wall', 28, 38, 36, { dim: 0.5 });
    K.prop('bgobj/coil_jar', 8, 73, { dim: 0.15 }).prop('still_small', 6, 48).prop('demijohn', 34, 36).prop('water_butt', 34, 61).prop('pipe_elbow', 30, 28).prop('pipe_elbow', 8, 42);
    K.candles(73, 32); K.candles(48, 4); K.candles(23, 6);
    K.foe('acidjelly', 24, 30).foe('bubbler', 8, 48).foe('gremlin', 34, 61);
  },
  // The Boiler Stair: brick ovens stepped up to the homunculi's door. A clay golem stands at the top of them.
  lab_2r(r, K) {
    A(K, 'scorched_hearth_flags', 'sooted_groin_vault', 'firebrick_glaze'); K.air(1, 2, 38, 47).solid(16, 23, 38, 24);
    K.solid(32, 45, 38, 47).solid(25, 41, 31, 47).plat(17, 22, 37, 'iron_grating_walk').plat(8, 13, 33, 'iron_grating_walk').plat(2, 6, 29, 'iron_grating_walk').plat(8, 13, 25, 'iron_grating_walk'); trap(r, 17);
    K.wall('soot_brick_chalk', 0, 0, 39, 49).band('furnace_row', 1, 38, 48, { dim: 0.5 }).band('sil_athanors', 1, 38, 23, { dim: 0.3 });
    K.prop('brazier_coals', 35, 45).prop('crucible_trio', 28, 41).prop('tongs_rack', 20, 23).prop('firebrick_pile', 6, 48).prop('coal_heap', 12, 48).prop('bellows_hung', 6, 40);
    K.candles(48, 4); K.candles(23, 36);
    K.foe('claygolem', 30, 23);
  },
  // The Specimen Gallery: the way to the choir. Quiet: jars in rows, a catwalk with a well in it, the last font, and
  // below, the cracked floor down to the Armoury.
  lab_2s(r, K) {
    A(K, 'copper_grating_drain', 'glass_lantern_roof'); K.air(1, 2, 78, 47).solid(1, 23, 34, 23).solid(40, 23, 78, 23);
    K.down(35, 23, 13).solid(48, 36, 60, 37).down(61, 36, 12);
    K.wall('splash_tile_white', 0, 0, 79, 49, 0.82).band('specimen_cellar', 1, 78, 48, { dim: 0.45 }).band('croc_vault', 1, 78, 23, { dim: 0.5 });
    K.prop('large/homunculus_tank', 54, 36).prop('bgobj/specimen_tank', 14, 48, { dim: 0.15 }).prop('bgobj/specimen_tank', 28, 48, { dim: 0.15 }).prop('bgobj/dissecting_table', 20, 23, { dim: 0.25 }).prop('specimen_case', 46, 23).prop('work_chair', 70, 48).prop('extras/violet_stain', 36, 48);
    for (const x of [16, 58]) K.hang('extras/chandelier_flasks', x, 2);
    K.candles(48, 8, 40, 74); K.candles(23, 8, 50, 74);
    K.ent('save', 62, 23, { id: r.id });
  },
  // The Observatory Stair: a short gallery under the roof glass, the far wayring west, a ladder to the spirit gate.
  lab_2t(r, K) {
    A(K, 'acid_etched_slate', 'glass_lantern_roof'); K.air(1, 2, 78, 22).solid(1, 2, 12, 9).up(26, 22, 2, 22).solid(28, 21, 40, 22).down(41, 21, 2, 22); hatch(K, 57, 23);
    K.wall('zodiac_copper_sheets', 0, 0, 79, 24, 0.8).band('study_wall', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/astrolabe_tripod', 34, 21, { dim: 0.1 }).prop('work_trestle', 10, 23).prop('hourglass_stand', 70, 23).prop('poster_diagram', 20, 17).prop('scorched_book', 46, 23);
    K.candles(23, 6, 48, 74);
    K.foe('imp', 20, 14).foe('imp', 48, 13);
  },
};
const DRESS = {
  save: (K) => A(K, 'chalk_circle_slate', 'star_chart_vault').wall('oak_wainscot_straps').band('study_wall', 1, 38, 23, { dim: 0.45 }),
  warp: (K) => A(K, 'glass_lens_floor', 'copper_rib_plate').wall('obsidian_fissures', 0, 0, 39, 24, 0.82).band('crystal_vault', 1, 38, 23, { dim: 0.5 }),
  relic: (K) => A(K, 'chalk_circle_slate', 'star_chart_vault').wall('zodiac_copper_sheets', 0, 0, 39, 24, 0.8).band('alembic_wall', 1, 38, 23, { dim: 0.45 }).prop('extras/col_copper', 8, 23).prop('extras/col_copper', 31, 23),
  secret: (K) => A(K, 'burnt_flags_runnel', 'hanging_pipe_ceiling', 'slag_clinker').wall('sulphur_crust', 0, 0, 39, 24, 0.82).band('sil_flasks', 1, 38, 23, { dim: 0.3 }).prop('extras/web_corner', 3, 6).prop('acid_cask', 30, 23),
  vest: (K) => A(K, 'acid_etched_slate').wall('oak_wainscot_straps', 0, 0, K.W - 1, K.H - 1).band('drawer_wall', 1, K.W - 2, 23, { dim: 0.48 }),
  boss: (K) => A(K, 'chalk_circle_slate', 'star_chart_vault').wall('soot_brick_chalk', 0, 0, K.W - 1, K.H - 1, 0.8).band('still_hall', 1, K.W - 2, K.H - 2, { dim: 0.48 }).platKind('vat_gangway')
    .prop('extras/pillar_alembic', 4, K.H - 2).prop('extras/pillar_alembic', K.W - 4, K.H - 2).prop('brazier_coals', 8, K.H - 2).prop('brazier_coals', K.W - 8, K.H - 2),
};

export function buildLab(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  buildRoom(r);
  // the Choir's own ground: one gangway hung on its chains a side
  if (r.kind === 'boss') { for (let y = 2; y < r.h - 2; y++) for (let x = 1; x < r.w - 1; x++) if (r.g[y * r.w + x] === T.PLAT) r.g[y * r.w + x] = T.AIR; r.plat(8, 18, r.h - 8); r.plat(r.w - 19, r.w - 9, r.h - 8); r.ents = r.ents.filter((e) => e.type !== 'candle' || r.at(Math.floor(e.x / TILE), Math.round(e.y / TILE)) !== T.AIR); }
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
