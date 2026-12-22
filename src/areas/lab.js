import {alternate} from '../bosses/selection.js';
// The Alchemist's Laboratory, room by room: copper, glass, firebrick and what was left cooking. Its ways up are its own
// plant: loft ladders in the flues, pulley platforms on their chains, brick ovens to climb, catwalks of copper grating
// with a well in them. Rules: docs/LEVEL_DESIGN.md. Art: docs/LAB_ART.md.
import { TILE, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const RUNG = 'clamp_rail', LIP = 'copper_flange_plate', COPPER = ['#c08a5a', '#8a5a3a', '#5c3a2e', '#2a1c20', '#16101a'], RAIL = ['#16101a', '#8a5a3a', '#c08a5a', '#8a5a3a', '#5c3a2e', '#16101a'], CHAIN = ['#5c3a2e', '#16101a'];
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
// a platform hung on its two chains from row `top`
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
// the way up to a vault hatch over a bank of brick ovens stepped away from it (d: 1 east, -1 west), a shelf, one rung
function ovens(K, hx, d) {
  const a = d > 0 ? hx + 7 : hx - 2, X = (i, j) => (d > 0 ? [a + i, a + j] : [a - j, a - i]);
  [[0, 20], [4, 17], [8, 14]].forEach(([i, top]) => { const [x0, x1] = X(i, 14); K.solid(x0, top, x1, 22); });
  const [s0, s1] = X(2, 6); hung(K, s0, s1, 10, 'flue_ledge'); hung(K, hx + 2, hx + 4, 6, RUNG); K.plat(hx, hx + 1, 2, LIP);
}
// (rungs only: the stair pass builds them into a flight, and the ladder's two rails were left standing in mid-air beside it)
function hatch(K, hx, from) { for (let y = from - (((from - 6) % 4) || 4); y >= 6; y -= 4) K.plat(hx + 2, hx + 4, y, RUNG); K.plat(hx, hx + 1, 2, LIP); }

const ROOM = {
  // The Wash-house: basins and aprons behind the false wall. Something small is in the sink: the first gremlin, alone.
  lab_2c(r, K) {
    A(K, 'wet_lead_sheet', 'hanging_pipe_ceiling'); K.air(1, 2, 38, 22).solid(1, 2, 8, 8).solid(14, 20, 25, 22).solid(12, 22, 13, 22).solid(26, 22, 27, 22);
    K.wall('splash_tile_white', 0, 0, 39, 24, 0.36).band('bench_row', 1, 38, 23, { dim: 0.45 });
    K.prop('basin_stand', 17, 20).prop('water_butt', 8, 23).prop('apron_gloves', 30, 17).prop('tap_basin', 20, 14).prop('mop_bucket', 34, 23).prop('green_puddle', 30, 23).hang('pipe_drip', 30, 2);
    K.candles(23, 5, 35);
    K.foe('gremlin', 22, 20);
  },
  // The Still Hall: three screens round the great still, grates down to the stores and the font, the flue's ladder at the
  // east end. Acid jellies drift over the benches.
  lab_2d(r, K) {
    A(K); K.air(1, 2, 118, 22).solid(70, 20, 84, 22).up(67, 22, 3, 22).down(85, 20, 3, 22); ovens(K, 97, 1); trap(r, 17); trap(r, 57);
    K.wall('soot_brick_chalk', 0, 0, 119, 24).band('still_hall', 1, 118, 23, { dim: 0.45 });
    K.prop('large/great_still', 77, 20).prop('large/retort_gantry', 28, 23, { dim: 0.1 }).prop('large/distilling_arcade', 46, 23, { dim: 0.15 }).prop('work_trestle', 10, 23).prop('flask_tub', 36, 23).prop('ring_stand', 64, 23).prop('crucible_trio', 114, 14)
      .prop('chalk_board', 14, 17).prop('gauge_wall', 66, 16).prop('glass_shards', 90, 23).prop('extras/acid_splash', 40, 23);
    for (const x of [14, 40, 76, 110]) K.hang('lamp_chain', x, 2);
    K.candles(23, 6, 30, 64, 92);
    K.foe('ironsting', 40, 23); K.foe('acidjelly', 50, 14);
  },
  // The Reagent Store: shelves of jars under the still hall. An alchemist at his bench, alone, throwing what he mixes.
  lab_2e(r, K) {
    A(K, 'acid_etched_slate', 'flue_beam_lattice'); K.air(1, 2, 38, 22).solid(28, 2, 38, 8); hatch(K, 17, 23);
    K.wall('oak_wainscot_straps', 0, 0, 39, 24).band('bottle_bays', 1, 38, 23, { dim: 0.45 });
    K.plat(1, 11, 15, 'bench_bottle_rack').ent('chest', 5, 15, { item: 'gold', id: r.id });   // one shelf, a hop off the loft stair (three ledges here were built into a second flight that tangled with the first)
    K.prop('large/desk_lectern', 30, 23).prop('straw_jars', 6, 23).prop('acid_cask', 10, 23).prop('vial_shelf', 32, 15).prop('powder_heap', 24, 23).hang('herb_string', 8, 2);
    K.candles(23, 4, 36);
    K.foe('alchemist', 29, 23);
  },
  // The Flue: the laboratory's hub, three storeys of chimney with one loft ladder up the middle of it and a copper
  // catwalk either side at every floor. Imps ride its draught.
  lab_2f(r, K) {
    A(K, 'copper_grating_drain', 'flue_beam_lattice'); K.air(1, 2, 38, 72);
    r.plateHand = { '0,2': [['window', 27, 73]] };   // the bottom storey's bay stands east of the ovens (it was walled into them)
    // the bottom storey: the furnace's ovens, stepped up the west wall to a well in the floor above
    [[15, 69], [13, 66], [11, 63], [9, 60], [7, 57], [4, 54]].forEach(([x1, top]) => K.solid(1, top, x1, 72)); K.pole(5.3, 52, 57, RAIL).pole(7.4, 52, 57, RAIL).plat(5, 7, 51, 'flue_ledge')   /* threes all the way up (it was four four-row jumps running) */.solid(1, 48, 2, 48).solid(9, 48, 38, 48);
    // the middle storey: a dog-leg up the flue, its landing against nothing but the stair painter's posts, and the floor
    // above trimmed back from its head (it was one open flight of twenty-four steps with nowhere to stand)
    K.down(24, 36, 12).plat(20, 23, 36).up(21, 35, 13).solid(1, 23, 28, 23).solid(34, 23, 38, 23);
    r.stairLands = [[20, 23, 36]];
    // the top storey: the loft ladder to the roof hatch
    hatch(K, 17, 23); trap(r, 17);
    K.wall('soot_brick_chalk', 0, 0, 39, 74).band('flue_stacks', 1, 38, 73, { dim: 0.45 }).band('pipe_forest', 1, 38, 48, { dim: 0.5 }).band('gauge_wall', 1, 38, 23, { dim: 0.5 });
    K.prop('coke_basket', 19, 73).prop('coal_scuttle', 32, 73).prop('pipe_riser', 35, 73).prop('brazier_coals', 14, 69).prop('crucible_trio', 2, 54).prop('valve_wheel', 14, 42).prop('valve_wheel', 8, 17).prop('extras/soot_streak', 30, 60).prop('slag_bucket', 12, 48).prop('tongs_rack', 14, 23).prop('work_trestle', 8, 23);
    K.hang('lamp_chain', 30, 2).hang('lamp_chain', 30, 49).hang('lamp_chain', 8, 24);
    K.candles(73, 34); K.candles(48, 30); K.candles(23, 4, 36);
    K.foe('imp', 28, 62);
  },
  // The Great Work: two storeys round the athanor. A copper gallery to the west door, two flights down past the
  // furnace's landing. The first time he stands in it, the work goes on without its master.
  lab_2g(r, K) {
    A(K, 'chalk_circle_slate', 'star_chart_vault'); K.air(1, 2, 78, 47).solid(1, 23, 30, 23);
    K.down(31, 23, 13).solid(43, 36, 54, 37).down(55, 36, 12); trap(r, 57);
    K.pole(43.6, 38, 48, RAIL).pole(54.2, 38, 48, RAIL); r.plateHand = { '1,1': [] };   // the landing stands on two posts (it hung in the air, across a wall pier)   // the landing runs under the upper flight's foot
    hung(K, 36, 42, 21, 'apparatus_gantry'); hung(K, 48, 54, 19, 'apparatus_gantry'); hung(K, 60, 66, 21, 'apparatus_gantry'); K.solid(72, 23, 78, 23);   // the high road over the work: three gantries on their chains from the gallery to the herb loft's balcony
    K.wall('soot_brick_chalk', 0, 0, 79, 49).band('furnace_row', 1, 78, 48, { dim: 0.45 }).band('diagram_wall', 1, 32, 23, { dim: 0.5 });
    K.prop('large/athanor_tower', 20, 48).prop('bgobj/great_scale', 49, 36, { dim: 0.25 }).prop('large/crystal_plinth', 11, 48).prop('bgobj/sigil_brazier', 72, 48, { dim: 0.15 }).prop('hourglass_stand', 6, 23).prop('diagram_drum', 12, 23).prop('work_chair', 24, 23)
      .prop('crucible_trio', 34, 48).prop('bone_mortar', 40, 48).prop('extras/chalk_arc', 30, 48).prop('extras/rune_arc', 64, 48);
    for (const x of [14, 40, 66]) K.hang('globe_lantern', x, 2);
    K.candles(48, 12, 30, 44, 76); K.candles(23, 8, 26); K.candles(36, 46);
    K.foe('alchemist', 16, 23).foe('gremlin', 34, 48).foe('acidjelly', 60, 14);
    r.scen = { type: 'vigil', title: 'THE GREAT WORK', text: 'THE DOORS ARE SEALED. OUTLAST WHAT THE FURNACE BRINGS UP.', time: 2100, pool: ['gremlin', 'acidjelly', 'imp', 'gremlin'], points: [P(14, 48), P(36, 48), P(62, 48), P(50, 30), P(16, 23), P(60, 14)], max: 5, every: 75 };
  },
  // The Vat Hall: four screens of brewing vats to climb over, the pulley shaft's ladder, the grate down to the Aqueduct.
  // The first time through, the vats boil over.
  lab_2h(r, K) {
    A(K, 'burnt_flags_runnel', 'hanging_pipe_ceiling'); K.air(1, 2, 158, 22);
    // three vats, no two alike: a low one with a step either side, the tall one that is the way to the hatch, a wide shallow one
    K.solid(16, 19, 24, 22).solid(13, 21, 15, 22).solid(25, 21, 27, 22);   // (clear of the wall piers at 5 and 31)
    K.solid(64, 14, 72, 22).solid(61, 17, 63, 22).solid(58, 20, 60, 22).solid(73, 17, 75, 22).solid(76, 20, 78, 22); hung(K, 57, 62, 10, 'vat_gangway'); hung(K, 59, 60, 6, RUNG); K.plat(57, 58, 2, LIP);
    K.solid(112, 21, 128, 22); trap(r, 97);
    // the high road: off the tall vat's head along a gangway, a jump over the standard's bay, and the long catwalk to the chest over the wide vat
    hung(K, 77, 87, 14, 'vat_gangway'); hung(K, 94, 121, 17, 'vat_gangway'); K.pole(103.2, 2, 17, CHAIN).pole(112.2, 2, 17, CHAIN);
    K.wall('copper_plate_patina', 0, 0, 159, 24, 0.78).band('vat_hall', 1, 158, 23, { dim: 0.45 });
    K.prop('large/vat_paddle', 51, 23, { dim: 0.1 }).prop('large/steam_boiler', 142, 23, { dim: 0.1 }).prop('large/cauldron_crane', 39, 23, { dim: 0.1 }).prop('acid_cask', 92, 23).prop('crock_row', 107, 23).prop('mop_bucket', 10, 23).prop('water_butt', 84, 23).prop('salt_sack', 150, 23)
      .prop('stool_round', 20, 19).prop('cauldron_small', 68, 14).prop('flask_tub', 124, 21).prop('green_puddle', 31, 23).prop('green_puddle', 100, 23).prop('extras/foam_stain', 132, 23).prop('valve_wheel', 11, 16).prop('valve_wheel', 130, 17);
    for (const x of [14, 43, 84, 130]) K.hang('lamp_chain', x, 2);   // (off the standards' heads)
    K.candles(23, 6, 40, 86, 108, 154);
    K.ent('chest', 118, 17, { item: 'gold', id: r.id });
    K.foe('slime', 42, 23).foe('slime', 88, 23).foe('gremlin', 134, 23);
    r.scen = { type: 'ambush', title: 'THE VATS BOIL OVER', text: 'THE DOORS ARE SEALED. SLAY WHAT CLIMBS OUT OF THE BREW.', waves: [[at('slime', 38, 23), at('slime', 84, 23), at('slime', 108, 23)], [at('slime', 30, 23), at('acidjelly', 50, 12), at('slime', 132, 23), at('acidjelly', 104, 12)], [at('tar', 84, 23, { elite: true }), at('gremlin', 40, 23), at('gremlin', 132, 23)]] };
  },
  // The Drains: under the great work, in by one ladder and out by the other. Quicksilver runs loose along its gutter.
  lab_2i(r, K) {
    A(K, 'copper_grating_drain', 'hanging_pipe_ceiling', 'slag_clinker'); K.air(1, 2, 118, 22).solid(34, 2, 83, 11); ovens(K, 97, 1); hatch(K, 17, 23);   // (the low vault stops short of the pier at 85)
    // the pipe banks he must cross, the middle one high under the low vault
    K.solid(38, 21, 43, 22).solid(56, 19, 62, 22).solid(53, 21, 55, 22).solid(63, 21, 65, 22).solid(76, 21, 81, 22);
    K.wall('lead_wiped_seams', 0, 0, 119, 24, 0.78).band('pipe_forest', 1, 118, 23, { dim: 0.48 });
    K.prop('pipe_riser', 30, 23).prop('pipe_riser', 90, 23).prop('lead_pigs', 48, 23).prop('slag_bucket', 70, 23).prop('green_puddle', 68, 23).prop('extras/green_seep', 46, 20).prop('extras/verdigris_drip', 72, 19).prop('extras/rust_bloom', 59, 16).prop('valve_wheel', 59, 19);
    K.candles(23, 28, 92);
    K.ent('chest', 6, 23, { item: 'gold', id: r.id });
    K.foe('glasslung', 30, 23);
    K.foe('ironmaw', 47, 23);
    K.foe('quicksilver', 70, 23).foe('quicksilver', 88, 23);
  },
  // The Pulley Shaft: three platforms hung on their chains between the vat hall and the flue's foot. An imp, and a drop.
  lab_2j(r, K) {
    A(K, 'copper_grating_drain', 'flue_beam_lattice'); K.air(1, 2, 38, 47).solid(1, 23, 16, 23);
    r.calm = [[17, 26, 30, 46]];   // the pans are the way up: nothing stands on one
    hung(K, 18, 28, 6, 'apparatus_gantry');   // (the gantry the pans hang from hangs from the vault itself) hung(K, 25, 29, 45, 'pulley_platform', 7); hung(K, 18, 23, 41, 'scale_pan', 7); hung(K, 25, 29, 38, 'chain_tray', 7); hung(K, 18, 23, 34, 'pulley_platform', 7); hung(K, 25, 29, 30, 'scale_pan', 7); hung(K, 18, 23, 27, 'chain_tray', 7); trap(r, 17);   // six pans, three and four rows apart: a single jump each
    K.wall('soot_brick_chalk', 0, 0, 39, 49).band('sil_cranes', 1, 38, 48, { dim: 0.3 }).band('bellows_gallery', 1, 38, 48, { dim: 0.5 });
    K.prop('bottle_crate', 6, 48).prop('salt_sack', 10, 48).prop('firebrick_pile', 34, 48).prop('apron_post', 8, 23).prop('valve_wheel', 14, 42);
    K.candles(48, 30); K.candles(23, 6);
    K.foe('imp', 30, 16);
  },
  // The Crystal Closet: over the drains, where the geodes are kept; a door at its east end to the foot of the Great Work. Something bright is kept with them.
  lab_2k(r, K) {
    A(K, 'glass_lens_floor', 'copper_rib_plate', 'slag_clinker'); K.air(1, 2, 78, 22).solid(67, 18, 71, 22).solid(72, 21, 73, 22).solid(26, 21, 33, 22).solid(40, 19, 48, 22).solid(37, 21, 39, 22).solid(49, 21, 51, 22); trap(r, 57);
    K.plat(63, 66, 20, 'crystal_pocket_ledge');
    K.wall('obsidian_fissures', 0, 0, 79, 24, 0.8).band('crystal_vault', 1, 78, 23, { dim: 0.42 });
    K.prop('bgobj/geode_cluster', 44, 19, { dim: 0.1 }).prop('large/crystal_plinth', 10, 23).prop('shard_mound', 24, 23).prop('extras/crystal_bloom', 46, 16).hang('crystal_druse', 30, 2).hang('crystal_druse', 66, 2);
    K.candles(23, 20, 54);
    K.ent('chest', 69, 18, { item: 'arms', id: r.id });   // on its dais; past it, the door through to the foot of the Great Work
    K.foe('quicksilver', 54, 23);
    K.foe('ironmaw', 19, 23);   // the closet's keeper has the open floor by the plinth; the quicksilver pools by the drain
  },
  // The Glasshouse Lobby: between the pulley shaft and the dark room, the loft ladder up to the boiler stair. A coil of
  // living wire, alone.
  lab_2l(r, K) {
    A(K, 'acid_etched_slate', 'glass_lantern_roof'); K.air(1, 2, 38, 22); hatch(K, 17, 23);
    K.wall('glass_brick_came', 0, 0, 39, 24, 0.8).band('glassblower_arcade', 1, 38, 23, { dim: 0.45 });
    K.prop('glass_heap', 8, 23).prop('work_trestle', 30, 23).prop('flask_rack', 12, 17).prop('retort_cradle', 12, 23);
    K.candles(23, 5, 35);
    K.foe('coil', 28, 23);
  },
  // The Glassblowers' Shop: a dead end, the furnaces still lit. A ward is on its burners.
  lab_2m(r, K) {
    A(K, 'diamond_hearth_burn', 'flue_beam_lattice'); K.air(1, 2, 118, 22).solid(1, 19, 10, 22).solid(11, 21, 14, 22).solid(54, 20, 66, 22).up(51, 22, 3, 22).down(67, 20, 3, 22);
    K.wall('firebrick_glaze', 0, 0, 119, 24, 0.8).band('glassblower_arcade', 1, 118, 23, { dim: 0.45 });
    K.prop('large/glassblower_furnace', 60, 20).prop('bgobj/glass_furnace', 28, 23, { dim: 0.15 }).prop('bgobj/crucible_forge', 90, 23, { dim: 0.15 }).prop('glass_heap', 44, 23).prop('tongs_rack', 74, 23).prop('sand_bath', 106, 23).prop('coke_basket', 112, 23).prop('funnel_rack', 80, 23).prop('glass_shards', 70, 23);
    K.candles(23, 18, 40, 48, 72, 84, 104); K.candles(20, 56);
    K.ent('chest', 5, 19, { item: 'arms', id: r.id });
    K.foe('retortimp', 60, 20).foe('imp', 30, 13).foe('imp', 98, 10);
    r.scen = { type: 'snuff', title: 'THE BURNERS', text: 'A WARD BURNS ON THE GLASSBLOWERS\' FLAMES. PUT OUT EVERY ONE.', pool: ['imp', 'retortimp'], points: [P(28, 23), P(60, 12), P(92, 23), P(110, 23)], max: 4, every: 100 };
  },
  // The Dark Room: a closet of lenses beyond the glasshouse lobby, a veiled door at its far end.
  lab_2n(r, K) {
    A(K, 'glass_lens_floor', 'copper_rib_plate'); K.air(1, 2, 38, 22).solid(13, 21, 27, 22).solid(16, 19, 24, 22);
    K.wall('obsidian_fissures', 0, 0, 39, 24, 0.82).band('retort_racks', 1, 38, 23, { dim: 0.5 });
    K.prop('bronze_mirror', 20, 14).prop('hourglass_stand', 8, 23).prop('specimen_case', 32, 23).hang('globe_lantern', 20, 2);
    K.candles(23, 6);
    K.foe('retortimp', 20, 19);
  },
  // The Coal Cellar: the font's anteroom, coal and coke for the furnaces. Quiet.
  lab_2o(r, K) {
    A(K, 'scorched_hearth_flags', 'sooted_groin_vault', 'slag_clinker'); K.air(1, 2, 38, 22).solid(26, 21, 34, 22).solid(28, 19, 32, 22); hatch(K, 17, 23);
    K.wall('soot_brick_chalk').band('furnace_row', 1, 38, 23, { dim: 0.5 });
    K.prop('coal_heap', 8, 23).prop('coke_basket', 12, 23).prop('coal_scuttle', 30, 19).prop('firebrick_pile', 35, 23).prop('extras/soot_hand', 10, 17);
    K.candles(23, 6);
    K.foe('bubbler', 30, 19);
  },
  // The Herb Loft: under the roof, drying racks and a ladder down the middle of it. A homunculus got out of its jar.
  lab_2p(r, K) {
    A(K, 'acid_etched_slate', 'flue_beam_lattice'); K.air(1, 2, 38, 47).solid(1, 23, 14, 23).solid(25, 23, 38, 23);
    for (let y = 45; y >= 25; y -= 4) K.plat(18, 20, y, RUNG); trap(r, 17);   // (rungs only: the stair pass builds the flight; the ladder's rails were left standing beside it)
    K.wall('oak_wainscot_straps', 0, 0, 39, 49).band('herb_loft', 1, 38, 23, { dim: 0.45 }).band('drawer_wall', 1, 38, 48, { dim: 0.5 });
    K.prop('salt_sack', 6, 48).prop('straw_jars', 32, 48).prop('diagram_drum', 34, 23).prop('work_chair', 6, 23).hang('herb_string', 15, 2).hang('herb_string', 25, 2).hang('fish_string', 32, 24);
    K.candles(48, 30); K.candles(23, 10, 30);
    // Step off the long ladder at the sample bench, then back onto
    // the rails above the draught cupboard.
    K.plat(22, 30, 37, 'jar_shelf').plat(25, 30, 30, 'glass_slab_brackets')
      .pole(22.3, 38, 48, RAIL).pole(25.3, 31, 37, RAIL).pole(29.8, 30, 48, RAIL).ent('chest', 25, 37, { item: 'gold', id: r.id }).prop('bottle_crate', 28, 37).prop('salt_sack', 29, 30);
    K.foe('homunculus', 27, 23);
  },
  // The Condenser: the long way round between the herb loft and the flue's top, four flights down its worm.
  lab_2q(r, K) {
    A(K, 'wet_lead_sheet', 'copper_rib_plate'); K.air(1, 2, 38, 72).solid(1, 23, 14, 23);
    K.down(15, 23, 13).solid(25, 36, 38, 37).up(13, 47, 12).solid(1, 48, 15, 49).down(16, 48, 13).solid(26, 61, 38, 62).up(14, 72, 12);   // each flight starts three tiles along the floor from the head of the one under it
    K.wall('copper_plate_patina', 0, 0, 39, 74, 0.8).band('sil_worm_coils', 1, 38, 73, { dim: 0.3 }).band('retort_racks', 1, 38, 73, { dim: 0.5 }).band('copper_wall', 1, 15, 48, { dim: 0.5 }).band('alembic_wall', 28, 38, 36, { dim: 0.5 }).band('observation_windows', 1, 38, 23, { dim: 0.5 });
    K.prop('bgobj/coil_jar', 8, 73, { dim: 0.15 }).prop('still_small', 6, 48).prop('demijohn', 27, 36).prop('water_butt', 34, 61).prop('pipe_elbow', 37, 30).prop('pipe_elbow', 8, 42);
    K.hang('lamp_chain', 8, 2).hang('flask_cradle', 22, 2).hang('lamp_chain', 32, 2).hang('pipe_drip', 27, 2);
    K.candles(73, 32); K.candles(48, 4); K.candles(23, 6);
    K.ent('chest', 37, 36, { item: 'gold', id: r.id });
    K.foe('acidjelly', 10, 40).foe('bubbler', 25, 73);
  },
  // The Boiler Stair: brick ovens stepped up to the homunculi's door. A clay golem stands at the top of them.
  lab_2r(r, K) {
    A(K); K.air(1, 2, 38, 47).solid(16, 23, 38, 24);
    r.plateHand = { '0,1': [['window', 27, 48]] };   // the lower bay stands east of the ovens (it was walled into them)
    r.calm = [[4, 24, 16, 32]];   // nothing stands on the two shelves of the only climb
    // the ovens are the stair: five stepped up to the west wall, then two shelves on their posts back to the floor above
    [[15, 45], [12, 42], [9, 39], [6, 36], [3, 33]].forEach(([x1, top]) => K.solid(1, top, x1, 47));
    K.pole(5.3, 30, 36, RAIL).pole(8.3, 30, 39, RAIL).plat(5, 9, 29, 'flue_ledge').pole(11.3, 27, 42, RAIL).pole(14.3, 27, 45, RAIL).plat(11, 15, 26, 'flue_ledge'); trap(r, 17);
    K.wall('soot_brick_chalk', 0, 0, 39, 49).band('furnace_row', 1, 38, 48, { dim: 0.5 }).band('bellows_gallery', 1, 38, 23, { dim: 0.5 });
    K.ent('chest', 2, 33, { item: 'gold', id: r.id });   // at the head of the ovens, where the climb turns back
    K.prop('brazier_coals', 14, 45).prop('crucible_trio', 17, 48).prop('tongs_rack', 34, 23).prop('firebrick_pile', 35, 48).prop('coal_heap', 20, 48);
    K.candles(48, 36); K.candles(23, 36);
    K.foe('claygolem', 28, 23);
  },
  // The Specimen Gallery: the way to the choir. Quiet: jars in rows, a catwalk with a well in it, the last font, and
  // below, the cracked floor down to the Armoury.
  lab_2s(r, K) {
    A(K, 'copper_grating_drain', 'glass_lantern_roof'); K.air(1, 2, 78, 47).solid(1, 23, 30, 23).solid(46, 23, 78, 23).plat(31, 35, 23, 'glass_end_catwalk').plat(41, 45, 23, 'glass_end_catwalk');
    // the specimen tanks, stacked: the stair between the cracked floor below and the well in the catwalk
    [[60, 63, 44], [56, 59, 41], [52, 55, 38], [48, 51, 35], [44, 47, 32], [40, 43, 29], [36, 39, 26]].forEach(([x0, x1, top]) => K.solid(x0, top, x1, 47));
    K.wall('lead_wiped_seams', 0, 0, 79, 49, 0.78).band('specimen_cellar', 1, 78, 48, { dim: 0.45 }).band('croc_vault', 1, 78, 23, { dim: 0.5 });
    K.prop('large/homunculus_tank', 70, 48).prop('bgobj/specimen_tank', 13, 48, { dim: 0.15 }).prop('bgobj/curio_cabinet', 22, 48, { dim: 0.15 }).prop('bgobj/dissecting_table', 16, 23, { dim: 0.25 }).prop('specimen_case', 52, 23).prop('extras/violet_stain', 32, 48);
    for (const x of [16, 62]) K.hang('extras/chandelier_flasks', x, 2);
    K.candles(48, 8, 74); K.candles(23, 8, 50, 74);
    K.ent('save', 66, 23, { id: r.id }).ent('chest', 6, 48, { item: 'gold', id: r.id });
  },
  // The Observatory Stair: a short gallery under the roof glass, the far wayring west, a ladder to the spirit gate.
  lab_2t(r, K) {
    A(K, 'acid_etched_slate', 'glass_lantern_roof'); K.air(1, 2, 78, 22).solid(1, 2, 5, 9); ovens(K, 57, -1); K.solid(35, 20, 40, 22).solid(38, 17, 40, 22);
    K.wall('zodiac_copper_sheets', 0, 0, 79, 24, 0.8).band('study_wall', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/astrolabe_tripod', 44, 14, { dim: 0.1 }).prop('work_trestle', 10, 23).prop('hourglass_stand', 70, 23).prop('scorched_book', 30, 23);
    K.candles(23, 6, 34, 74);
    K.foe('hellcoil', 18, 23).foe('imp', 68, 13);   // a Hellcoil got out of the specimen tanks: it has the gallery floor, its brood the air over it
  },
};
const DRESS = {
  save: (K) => A(K, 'chalk_circle_slate', 'star_chart_vault').wall('oak_wainscot_straps').band('study_wall', 1, 38, 23, { dim: 0.45 }),
  warp: (K) => A(K, 'glass_lens_floor', 'copper_rib_plate').wall('obsidian_fissures', 0, 0, 39, 24, 0.82).band('crystal_vault', 1, 38, 23, { dim: 0.5 }),
  relic: (K) => A(K, 'chalk_circle_slate', 'star_chart_vault').wall('zodiac_copper_sheets', 0, 0, 39, 24, 0.8).band('alembic_wall', 1, 38, 23, { dim: 0.45 }).prop('extras/col_copper', 8, 23).prop('extras/col_copper', 31, 23),
  secret: (K) => A(K, 'burnt_flags_runnel', 'hanging_pipe_ceiling', 'slag_clinker').wall('sulphur_crust', 0, 0, 39, 24, 0.82).band('sil_flasks', 1, 38, 23, { dim: 0.3 }).prop('extras/web_corner', 3, 6).prop('acid_cask', 30, 23),
  vest: (K) => A(K, 'acid_etched_slate').wall('oak_wainscot_straps', 0, 0, K.W - 1, K.H - 1).band('drawer_wall', 1, K.W - 2, 23, { dim: 0.48 }),
  boss: (K) => A(K, 'chalk_circle_slate', 'star_chart_vault').wall('soot_brick_chalk', 0, 0, K.W - 1, K.H - 1, 0.8).band('still_hall', 1, K.W - 2, K.H - 2, { dim: 0.48 }).platKind('scale_pan')
    .prop('extras/pillar_alembic', 5, K.H - 2).prop('extras/pillar_alembic', K.W - 5, K.H - 2).prop('brazier_coals', 8, K.H - 2).prop('brazier_coals', K.W - 8, K.H - 2),
};

export function buildLab(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  buildRoom(r);
  // the Choir's own ground: three scale pans hung on their chains, the middle one high
  if (!alternate && r.kind === 'boss') { for (let y = 2; y < r.h - 2; y++) for (let x = 1; x < r.w - 1; x++) if (r.g[y * r.w + x] === T.PLAT) r.g[y * r.w + x] = T.AIR; r.plat(20, 28, r.h - 6); r.plat(r.w - 29, r.w - 21, r.h - 6); r.plat(33, r.w - 34, r.h - 10); r.ents = r.ents.filter((e) => e.type !== 'candle' || r.at(Math.floor(e.x / TILE), Math.round(e.y / TILE)) !== T.AIR); }
  if (DRESS[r.kind]) {
    const K = kit(r); DRESS[r.kind](K, r);
    if (!alternate && r.kind === 'boss') {
      for (const [x, y] of [[20, 6], [28.3, 6], [r.w - 29, 6], [r.w - 20.7, 6], [33, 10], [r.w - 33.7, 10]]) K.pole(x, 2, r.h - y, CHAIN);
    }
    if (alternate && r.kind === 'boss') for (let y = 3; y < r.h - 2; y++) {
      for (let x = 1; x < r.w - 1; x++) if (r.at(x,y) === T.PLAT) {
        if (r.at(x-1,y) !== T.PLAT) K.pole(x, 2, y, CHAIN);
        if (r.at(x+1,y) !== T.PLAT) K.pole(x+0.3, 2, y, CHAIN);
      }
    }
  }
}
// The Laboratory's own change to the castle's plan: the Herb Loft's lower floor opens on a balcony high over the Great Work.
// (The Drains stay shut at their east end: the furnace's ovens stand on both sides of that wall.)
export function planLab({ join }) {
  join('lab_2p', 48, -2, 'lab_2g', 47, -2);
  join('lab_2k', 45, -1, 'lab_2g', 46, -1);   // the Crystal Closet opens on the foot of the Great Work: the Drains' spur is a loop
}
