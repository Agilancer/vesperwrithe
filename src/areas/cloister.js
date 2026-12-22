// The Marble Cloister, room by room. The castle's plan (src/castle.js) fixes where each room is and what it joins; this
// lays out what is in it. Every room has one purpose, its own shape inside its cells, its own set piece, and foes that
// stand in places chosen for the ground they hold. Art: the cloister library (docs/CLOISTER_ART.md), src/areakit.js.
import { T, TILE } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, CW, CH, FL } from '../castle.js';
import { kit } from '../areakit.js';

// the night over the garth, far to near: the moon, the campanile and its roofs, the cypress rows
const night = (K, o = {}) => { K.par(o.far || 'campanile_sky', 0.06, o.farY ?? 96, { dim: 0.1 }).par(o.mid || 'cypress_yews', 0.16, o.midY ?? 56, { ground: '#0d0b18' }); return K; };
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
// a vice: the spiral stair of a turret seen in section, its winders the way up to a hatch in the vault (six wide from hx).
// From `from` (the row he stands on under it) up to the lip in the hatch; a one-row step first where the count needs it.
const turret = (K, hx, from) => K.wall('stair_spiral_white', hx + 1, 2, hx + 6, from - 1, 0.5, 1).wall('fluted_drums', hx, 2, hx, from - 1, 0.15, 1).wall('fluted_drums', hx + 7, 2, hx + 7, from - 1, 0.15, 1).wall('fluted_drums', hx + 3, 8, hx + 4, from - 1, 0.34, 1);
function vice(K, hx, from, kind = 'acanthus_corbels') {
  turret(K, hx, from);
  let y = 6, right = true; const rows = []; while (y < from - 3) { rows.push([y, right]); y += 4; right = !right; }
  const low = rows[rows.length - 1][0]; if (from - low > 4) K.solid(hx + 1, low + 4, hx + 6, from - 1);
  for (const [q, rt] of rows) K.plat(rt ? hx + 4 : hx + 1, rt ? hx + 6 : hx + 3, q, kind);
  K.plat(hx, hx + 1, 2, 'ringed_threshold');
}
const MARBLE = ['#302c47', '#5b5b69', '#96919a', '#5b5b69', '#353442'];   // a marble post (K.pole)
const trap = (r, x0, kind = 'cistern_cover') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };


const ROOM = {
  // The Cloister Walk: the way in from the hall's gallery. A vaulted walk whose middle bays have fallen in, open to the
  // moon. One squire holds the rubble: the area's first foe, met alone, with room to read him.
  cloister_0(r, K) {
    K.skin('mossy_weeps', 'stair_bronze_nosing', 'ribbed_vault_bay', 1);
    K.air(1, 4, 44, 22).air(45, 0, 75, 22).air(76, 4, 118, 22);
    K.solid(45, 0, 46, 5).solid(74, 0, 75, 3);                       // the broken ends of the vault
    K.up(47, 22, 2, 22).solid(49, 21, 57, 22).down(58, 21, 2, 22);   // the mound of the fall
    K.plat(61, 64, 19, 'fallen_shaft').plat(66, 69, 16, 'springer_fan').plat(71, 73, 12, 'ballflower_course'); trap(r, 63, 'fallen_shaft');   // where the vault came down it broke the floor: a way only fallen through, onto the beams over the tomb below
    night(K);
    K.wall('carrara_ashlar', 0, 0, 44, 24).wall('carrara_ashlar', 76, 0, 119, 24).wall('rubble_ashlar_ruin', 45, 17, 75, 24, 0.62)
      .wall('carrara_ashlar', 45, 9, 46, 24).wall('carrara_ashlar', 47, 15, 47, 24).wall('carrara_ashlar', 74, 7, 75, 24).wall('carrara_ashlar', 73, 13, 73, 24);
    K.band('twin_bays', 1, 44, 23).band('twin_bays', 76, 118, 23, { dx: 96 }).band('ruined_range', 45, 75, 23, { dim: 0.4 });
    for (const x of [10, 32, 88, 108]) K.hang('hang_lantern', x, 4);
    K.prop('garden_bench', 18, 23).prop('urn_pedestal', 38, 23).prop('column_drums', 53, 21).prop('extras/col_broken_ivy', 42, 23).prop('shard_heap', 59.5, 23)
      .prop('holy_stoup', 84, 23).prop('monk_statue', 98, 23).prop('lily_vase', 113, 23).prop('ivy_runner', 70, 23).prop('extras/ivy_hang', 46.5, 9, { at: 'top' }).prop('extras/ivy_hang', 74, 7, { at: 'top' }).prop('extras/springer', 47.5, 15).prop('extras/chip_corner', 73, 13).prop('shard_heap', 70, 23);
    K.candles(23, 6, 26, 80, 104);
    K.ent('chest', 72, 12, { item: 'gold', id: r.id });
    K.foe('squire', 53, 21);
  },
  // The Fountain House: the cloister's hub. The lavatorium fountain under its vault, a terrace to the east with the
  // vice up to the chapter house, a cistern trap down to the stair foot. A stone cherub drifts over the water, alone.
  cloister_1(r, K) {
    K.skin('mossy_weeps', 'wet_slabs', 'star_lozenge_vault');
    K.air(1, 2, 78, 22).solid(1, 2, 10, 7).solid(44, 2, 49, 6);
    K.up(44, 22, 6, 22).solid(50, 17, 78, 22);
    vice(K, 57, 17); trap(r, 17);
    r.plateHand = { '0,0': [], '1,0': [['standard', 53, 2.6], ['standard', 70, 2.6, 832]] };   // no pier behind the fountain; the west standard hangs clear of the low vault
    K.wall('mossy_weeps', 0, 0, 79, 24, 0.62).band('wall_fountains', 1, 49, 23).band('blind_trefoil', 50, 78, 17, { dim: 0.44 });
    K.prop('large/tiered_fountain', 31, 23).prop('extras/col_acanthus', 12, 23).prop('extras/col_acanthus', 42, 23, { flip: true })
      .prop('lemon_tub', 7, 23).prop('garden_pump', 39, 23).prop('bucket_tipped', 25, 23).prop('extras/puddle', 34.5, 23)
      .prop('amphora_stand', 53, 17).prop('stone_chair', 70, 17).prop('chess_table', 74, 17).prop('extras/lamp_garden', 66, 17);
    for (const x of [20, 31, 42]) K.hang('globe_lamp', x, 2);
    K.candles(23, 14, 27, 37); K.candles(17, 52, 77);
    K.foe('cherub', 30, 13);
  },
  // The Tomb Walk: the low road back to the hall's sealed door. Two low passages and, between them, a burial vault with a
  // knight's tomb on its dais. A ward burns on its candles the first time through; a bowman holds the far passage.
  cloister_2(r, K) {
    K.skin('mossy_weeps', 'herringbone_brick', null, 2, 0.4);
    K.air(1, 12, 40, 22).air(41, 2, 84, 22).air(85, 12, 118, 22).air(85, 6, 94, 10);
    K.up(50, 22, 2, 22).solid(52, 21, 68, 22).down(69, 21, 2, 22);
    K.plat(42, 46, 18, 'plinth_bell').plat(42, 45, 14, 'acanthus_corbels').plat(48, 51, 10, 'plinth_bell').plat(56, 59, 9, 'acanthus_corbels').plat(63, 68, 9, 'censer_beam').plat(72, 75, 10, 'acanthus_corbels').plat(79, 83, 10, 'plinth_bell');
    K.wall('belgian_black', 0, 0, 119, 24, 0.62).band('columbarium', 1, 40, 23, { dim: 0.4 }).band('apse_arcade', 41, 84, 23, { dim: 0.4 }).band('columbarium', 85, 118, 23, { dim: 0.4, dx: 200 });
    r.plateHand = { '1,0': [] };   // (a pier stood capped under the censer over the tomb)
    r.stairKeep = [[53, 14, 67, 23]];   // the stair up the burial vault keeps off the knight's tomb
    K.prop('large/knight_sarcophagus', 60, 21).prop('pricket_stand', 47, 23).prop('votive_slab', 74, 23).prop('prie_dieu', 78, 23).prop('monk_statue', 20, 23).prop('monk_statue', 100, 23, { flip: true })
      .prop('extras/col_banded', 41, 23).prop('extras/col_banded', 84, 23).prop('extras/web_corner', 86, 8).prop('extras/sconce_candle', 25, 19).prop('extras/sconce_candle', 106, 19);
    K.hang('censer', 60, 2);
    K.candles(23, 10, 34, 44, 76, 92, 112); K.candles(21, 55, 65);
    K.ent('chest', 90, 11, { item: 'arms', id: r.id });
    K.foe('knitbones', 28, 23).foe('knitbones', 96, 23).foe('bonearcher', 54, 21);
    r.scen = { type: 'snuff', pool: ['chatterskull', 'knitbones'], points: [P(45, 23), P(76, 23), P(100, 23), P(22, 23)], max: 3, every: 110 };
  },
  // The Stair Foot: he drops in from the fountain house onto a gallery of saints; an open stair comes down to the floor,
  // where the well shaft's trap is. Under the gallery runs the way to the tomb walk.
  cloister_3(r, K) {
    K.skin('mossy_weeps', 'stair_bronze_nosing', 'ribbed_vault_bay', 1);
    K.air(1, 2, 78, 22).solid(1, 10, 30, 11).down(31, 10, 13).solid(66, 2, 78, 12);
    turret(K, 17, 10); K.plat(21, 23, 6, 'acanthus_corbels').plat(17, 18, 2, 'ringed_threshold'); trap(r, 57);   // (the statues' niches stop at a pilaster each side of the turret's flight)
    K.wall('carrara_ashlar', 0, 0, 79, 24, 0.72).wall('mossy_weeps', 1, 12, 30, 24, 0.74).band('niche_statues', 1, 16, 10, { dim: 0.4 }).band('niche_statues', 27, 30, 10, { dim: 0.4 }).band('lily_frieze', 31, 78, 23, { dim: 0.46 });
    K.prop('extras/newel', 31, 10).prop('extras/newel', 44.5, 23).prop('extras/col_cluster', 30, 23).prop('extras/col_cluster', 14, 23).prop('large/niche_statue', 72, 23)
      .prop('garden_bench', 50, 23).prop('sleeping_hound', 8, 10).prop('urn_pedestal', 12, 10).prop('extras/torch_pitch', 6, 19).prop('extras/torch_pitch', 22, 19).prop('extras/skirting', 54, 23);
    K.hang('hang_lantern', 40, 2).hang('hang_lantern', 53, 2);
    K.candles(23, 48, 64); K.candles(10, 4);
    K.foe('squire', 24, 23).foe('squire', 46, 23);
  },
  // The Well Shaft: two storeys round the cloister's well. He lands on the upper floor (the font to the west, the bell
  // stair to the east); a stairwell decked flush over the masons' stair goes down to their ledge, and a flight on to
  // the well-head and the wayring (it was three scaffold planks hopped like a ladder).
  cloister_4(r, K) {
    K.skin('mossy_weeps', 'flags_grass', 'ribbed_vault_bay');
    K.air(1, 2, 38, 47).solid(1, 23, 15, 24).solid(29, 23, 38, 24).plat(16, 28, 23);   // the stairwell, decked flush: walked over, dropped through
    K.solid(1, 36, 11, 37).down(12, 36, 12).up(9, 35, 13);   // the flight from the well-head to the masons' ledge, and the masons' stair up from it under the deck
    K.down(27, 14, 9).plat(23, 26, 14).plat(21, 24, 10, 'beam_ends_lilies').plat(19, 22, 6, 'acanthus_corbels').plat(17, 18, 2, 'ringed_threshold');
    r.stairLands = [[23, 26, 14]];   // the landing the bell stair's long flight comes up to, carried by the stair painter
    K.wall('mossy_weeps', 0, 0, 39, 49, 0.62).band('ivy_arcade', 1, 38, 23, { dim: 0.44 }).band('romanesque_walk', 1, 38, 48, { dim: 0.44 });
    K.prop('large/windlass_well', 30, 48).prop('cistern', 35, 48).prop('barrow', 20, 48).prop('pruning_ladder', 2.5, 36).prop('lawn_roller', 6, 36)
      .prop('rose_standard', 4, 23).prop('extras/lantern_hook', 3.5, 18).prop('extras/lantern_hook', 30, 44);
    K.candles(23, 14, 33); K.candles(48, 4, 24);
    r.plateHand = { '0,0': [['window', 9, 23], ['standard', 32.5, 1.875, 832]], '0,1': [] };   // the font on the upper floor to the west (the stairs cross the lower storey's bays)
    K.foe('flitter', 8, 16).foe('flitter', 18, 40); K.sentry('grotesque', 5, 36);
  },
  // The Gardener's Store: a low potting shed that opens into the foot of a vice. The first tumble-bramble, on flat ground.
  cloister_5(r, K) {
    K.skin('mossy_weeps', 'herringbone_brick');
    K.air(1, 13, 13, 22).air(14, 2, 38, 22).solid(30, 2, 38, 9);
    vice(K, 17, 23);
    K.wall('mossy_weeps', 0, 0, 39, 24, 0.72).wall('fresco_plaster', 25, 10, 38, 17, 0.62);
    K.prop('wall_shelf', 6, 19).prop('gardener_pegs', 10, 18).prop('pot_stack', 5, 23).prop('tool_lean', 10.5, 23).prop('compost_bin', 26.5, 23).prop('key_board', 2.75, 16)
      .prop('spilled_pot', 8, 23).prop('extras/lantern_hook', 28, 17);
    r.plateHand = { '0,0': [['window', 33.25, 23]] };   // the font, between the stair and the east door (the stair stands in its bay)
    K.candles(23, 25, 36);
    K.prop('lily_vase', 14.5, 23);   // (it stood on a potting bench the stair pass took for a rung: the vase was left in the air)
    K.foe('bramble', 27, 23);
  },
  // The Bell Stair: the cloister's spine. Five open flights switch back up three storeys of the campanile, bats crossing
  // the flights; the mason's tower opens off the second landing, the leads off the top.
  cloister_6(r, K) {
    K.skin('mossy_weeps', 'stair_bronze_nosing', 'ribbed_vault_bay', 1);
    K.air(1, 2, 38, 72);
    K.solid(1, 61, 12, 62).down(13, 61, 12).up(3, 60, 13).solid(16, 48, 38, 49);
    K.up(18, 47, 12).solid(30, 36, 38, 37).down(25, 23, 13).solid(1, 23, 24, 24);
    K.up(3, 22, 13).solid(16, 10, 24, 11).plat(19, 22, 6, 'acanthus_corbels').plat(17, 18, 2, 'ringed_threshold'); trap(r, 17);
    K.wall('carrara_ashlar', 0, 0, 39, 74, 0.72).band('bell_gable', 1, 38, 23, { dim: 0.42 }).band('traceried_lights', 1, 38, 48, { dim: 0.4 }).band('sundial_wall', 1, 38, 73, { dim: 0.44 });
    K.prop('bgobj/great_urn', 34, 73, { dim: 0.1 }).prop('extras/newel', 25, 73).prop('extras/newel', 2, 61).prop('extras/newel', 17, 48).prop('extras/newel', 37, 36).prop('extras/newel', 2, 23)
      .prop('bell_pull', 34, 41).prop('extras/torch_pitch', 6, 68).prop('extras/torch_pitch', 28, 33).prop('extras/torch_pitch', 6, 18);
    K.hang('hung_handbell', 30, 2).hang('hung_handbell', 34, 2).hang('wind_chimes', 10, 25);
    K.candles(73, 31); K.candles(48, 30); K.candles(23, 12);
    K.foe('flitter', 26, 58).foe('flitter', 10, 40).foe('flitter', 28, 16).foe('bonearcher', 34, 36); K.sentry('gargoyle', 8, 23);
  },
  // The Great Garth: the open court. A terrace with the fountain under the old yew, a belvedere over the east walk, the
  // Slide's cell beyond its east door. The first time he crosses it the gates shut, and the last thing to come is the yew.
  cloister_7(r, K) {
    r.stairHand = -1;   // the east turret's stair climbs the other way from the aviary's next door
    r.plateHand = { '0,0': [] };   // no pier out under the sky past the walk's last bay
    K.skin('mossy_weeps', 'flags_grass', 'ribbed_vault_bay');
    K.air(1, 6, 29, 22).air(30, 0, 119, 22).air(120, 2, 158, 22);
    K.up(47, 22, 3, 22).solid(50, 20, 90, 22).down(91, 20, 3, 22);
    K.plat(74, 78, 16, 'wisteria_trunk').plat(82, 86, 12, 'wisteria_trunk').plat(73, 77, 9, 'wisteria_trunk');   // the yew's boughs
    K.up(112, 22, 8).solid(120, 15, 134, 16); vice(K, 137, 23); trap(r, 97);
    night(K, { far: 'cupola_domes' }); K.par('terrace_balusters', 0.45, 20, { dim: 0.42, ground: '#0d0b18' });
    K.wall('carrara_ashlar', 0, 0, 29, 24).wall('carrara_ashlar', 120, 0, 159, 24).band('romanesque_walk', 1, 29, 23).band('ivy_arcade', 120, 158, 23, { dim: 0.4 });
    K.prop('bgobj/ancient_yew', 80, 20, { dim: 0.12 }).prop('large/tiered_fountain', 62, 20).prop('bgobj/cypress_grove', 104, 23, { dim: 0.2 }).prop('rose_arch', 44, 23).prop('garden_bench', 36, 23)
      .prop('sleeping_hound', 86, 20).prop('extras/col_cluster', 122, 23).prop('extras/col_cluster', 133, 23).prop('extras/balustrade_post', 121, 15).prop('obelisk', 108, 23)
      .prop('mushroom_ring', 40, 23).prop('violets', 94, 23).prop('clover_patch', 110, 23).prop('extras/lamp_garden', 52, 20).prop('extras/lamp_garden', 89, 20, { flip: true }).prop('heron_statue', 154, 23);
    K.candles(23, 8, 22, 126, 150);
    K.ent('chest', 75, 9, { item: 'gold', id: r.id });
    K.foe('squire', 68, 20).foe('crow', 110, 23).foe('bramble', 40, 23).foe('bonearcher', 128, 15);
    r.scen = { type: 'ambush', title: 'THE WALKING YEW', text: 'THE GARTH SHUTS ITS GATES. SLAY WHAT COMES, AND FELL WHAT GUARDS IT.', note: 'CLEAR THE GARTH',
      waves: [[{ kind: 'squire', x: 56 * 16, y: 20 * 16 }, { kind: 'squire', x: 86 * 16, y: 20 * 16 }, { kind: 'crow', x: 70 * 16, y: 12 * 16 }],
        [{ kind: 'bramble', x: 40 * 16, y: 23 * 16 }, { kind: 'bonearcher', x: 106 * 16, y: 23 * 16 }, { kind: 'cherub', x: 70 * 16, y: 11 * 16 }],
        [{ kind: 'treant', x: 96 * 16, y: 23 * 16, elite: true }]] };
  },
  // The Mason's Tower: a turret under repair, climbed by the masons' stair with bats across the flights: up from the
  // well's floor to their scaffold deck along the west wall and back over it to the upper turret's floor; the upper
  // turret's scaffold decks are laid over with a stair to the hatch (src/stairs.js).
  cloister_8(r, K) {
    r.plateHand = { '0,0': [['standard', 32.5, 1.875, 832]] };   // (the west standard hung half behind the turret's wall)
    K.skin('mossy_weeps', 'wet_slabs');
    K.air(1, 2, 38, 47).solid(24, 23, 38, 24).solid(1, 2, 6, 14).solid(33, 26, 38, 40);
    const S = 'mason_scaffold';
    K.down(15, 35, 13).plat(1, 14, 35, S).up(12, 34, 12);   // the masons' stair and its deck
    K.plat(13, 18, 20, 'faggot_walk').plat(8, 12, 17, S).plat(15, 20, 14, 'faggot_walk').plat(13, 18, 10, S).plat(19, 22, 6, 'acanthus_corbels').plat(17, 18, 2, 'ringed_threshold');
    K.wall('mossy_weeps', 0, 0, 39, 49, 0.62).wall('cracked_ivied_marble', 7, 2, 32, 22, 0.78).band('ruined_range', 1, 38, 48, { dim: 0.4 });
    K.prop('lawn_roller', 30, 48).prop('column_drums', 9, 48).prop('barrow', 22, 48).prop('tool_lean', 35, 23).prop('extras/col_broken_ivy', 34, 48).prop('shard_heap', 16, 48).prop('bucket_tipped', 26, 23)
      .prop('extras/torch_pitch', 4, 44).prop('extras/torch_pitch', 36, 19).prop('extras/crack_star', 20, 30).prop('extras/crack_hair', 28, 12);
    K.candles(48, 5, 35); K.candles(23, 30);
    K.foe('flitter', 10, 38).foe('flitter', 12, 40).foe('flitter', 14, 38).foe('squire', 12, 35);   // one roost under the masons' deck, a man at its stair head: not the Bell Stair's bats across the flights again
  },
  // The Pergola: a gravel walk under wisteria, planters to either hand with thorn lashes rooted in them.
  cloister_9(r, K) {
    r.stairHand = 1;   // the vice climbs the other way from the Long Gallery's next door
    r.plateHand = { '0,0': [], '1,0': [] };   // open air: no wall for a wall fountain to stand on, no vault for a pier to carry
    K.skin('mossy_weeps', 'gravel_moss', 'wisteria_pergola');
    K.air(1, 2, 78, 22).solid(30, 21, 37, 22).solid(46, 19, 54, 22).up(44, 22, 2, 22).down(55, 19, 4, 22).solid(64, 21, 70, 22);
    vice(K, 17, 23);
    K.plat(34, 38, 18, 'swing_seat').plat(58, 62, 16, 'chained_planter');   // a high line off the bee-skep's dais, each a step of three
    night(K, { mid: 'obelisk_topiary' }); K.par('pergola_lawn', 0.5, 22, { dim: 0.4, ground: '#0d0b18' });
    K.prop('large/pergola_bench', 10, 23, { dim: 0.1 }).prop('wisteria_post', 28, 23).prop('wisteria_post', 42, 23).prop('wisteria_post', 60, 23).prop('wisteria_post', 74, 23)
      .prop('rose_arch', 5, 23).prop('bee_skep', 50, 19).prop('watering_can', 33, 21).prop('cypress_tub', 67, 21).prop('petal_drift', 40, 23).prop('petal_drift', 58, 23).prop('leaf_litter', 72, 23);
    for (const x of [26, 40, 50, 66, 76]) K.hang('wisteria_raceme', x, 2);
    K.candles(23, 12, 40, 60, 75);
    K.foe('bramble', 40, 23).foe('crow', 62, 16); K.sentry('thornvine', 34, 21).sentry('thornvine', 67, 21);
  },
  // The Long Gallery: the longest room of the cloister, statues in their niches the whole way, the road to the chapel.
  // Marble busts roll its length; a balcony in the middle holds a bowman and a chest.
  cloister_a(r, K) {
    K.skin('mossy_weeps', 'petals_hex_flags', 'ribbed_vault_bay');
    K.air(1, 2, 198, 22);
    for (const x of [78, 118, 158]) K.solid(x, 2, x + 3, 8);
    K.solid(1, 2, 8, 6).solid(190, 2, 198, 9);
    K.up(86, 22, 8).solid(94, 15, 112, 16).down(113, 15, 8);
    K.up(20, 22, 2, 22).solid(22, 21, 34, 22).down(35, 21, 2, 22).up(142, 22, 2, 22).solid(144, 21, 160, 22).down(161, 21, 2, 22);   // two low daises: the busts roll off them
    vice(K, 57, 23); trap(r, 17);
    const C = 'acanthus_corbels'; K.plat(65, 71, 13, C).plat(76, 84, 13, C).plat(88, 91, 13, C).plat(116, 124, 13, C).plat(130, 137, 13, C).plat(143, 149, 13, C).plat(154, 162, 13, C);   // the cornice walk: off the vice's winders to the balcony, and on under the piers to the far chest
    K.wall('carrara_ashlar', 0, 0, 199, 24, 0.72).band('niche_statues', 1, 198, 23, { dim: 0.4 });
    r.plateHand = { '4,0': [['window', 170, 23]] };   // the east bay keeps its wall fountain; its pier was sliced by the low vault at the east door
    for (const x of [48, 70, 128, 140, 186]) K.prop(x % 3 ? 'extras/col_acanthus' : 'extras/col_spiral', x, 23);
    K.prop('extras/balustrade_post', 95, 15).prop('extras/balustrade_post', 111, 15, { flip: true }).prop('stone_lectern', 28, 21).prop('garden_bench', 152, 21).prop('urn_pedestal', 164, 23)
      .prop('marble_hand', 178, 23).prop('extras/col_cluster', 96, 23).prop('extras/col_cluster', 110, 23).prop('bgobj/weeping_muse', 103, 23, { dim: 0.14 }).prop('shard_heap', 180, 23);
    for (const x of [14, 40, 74, 100, 136, 166]) K.hang('globe_lamp', x, 2);
    K.candles(23, 10, 40, 76, 124, 136, 176, 194); K.candles(15, 98, 108);
    K.ent('chest', 103, 15, { item: 'arms', id: r.id }).ent('chest', 160, 13, { item: 'gold', id: r.id + ':walk' });
    K.foe('rollingbust', 30, 21).foe('rollingbust', 156, 21).foe('bonearcher', 104, 15).foe('cherub', 134, 8).foe('cherub', 70, 8);
  },
  // The Leads: out on the roofs under the whole sky. Two pitched roofs to cross, gargoyles on the ridges.
  cloister_b(r, K) {
    r.plateHand = { '0,0': [], '1,0': [] };   // the roofs lie under the whole sky: no piers
    K.skin('mossy_weeps', 'wet_slabs');
    K.air(1, 0, 78, 22);
    K.up(24, 22, 4, 22).solid(28, 19, 30, 22).up(31, 18, 4, 22).solid(35, 15, 40, 22).down(41, 15, 4, 22).solid(45, 19, 47, 22).down(48, 19, 4, 22);   // the pitched roof, a landing on each flank
    K.solid(66, 19, 72, 22).solid(64, 21, 65, 22).solid(73, 21, 74, 22).plat(73, 78, 15, 'hopper_downspout');   // a kerb each side of the dovecote's base (it stood four rows sheer across the way east)
    trap(r, 17); trap(r, 57);
    K.par('cupola_domes', 0.06, 70, { dim: 0.1 }).par('parapet_statues', 0.2, 28, { ground: '#0d0b18' }).par('chapel_buttress', 0.5, 2, { dim: 0.45 });
    K.wall('rubble_ashlar_ruin', 64, 12, 79, 24, 0.62);
    K.prop('bgobj/bell_gable', 37.5, 15, { dim: 0.1 }).prop('bgobj/dovecote', 69, 19, { dim: 0.1 }).prop('extras/balustrade_post', 5, 23).prop('extras/balustrade_post', 26, 23, { flip: true }).prop('cistern', 44, 23)
      .prop('extras/feathers', 54, 23).prop('extras/droppings', 12, 23).prop('extras/puddle', 22, 23).prop('extras/lamp_garden', 62, 23);
    K.candles(23, 6, 50);
    K.ent('chest', 75, 15, { item: 'gold', id: r.id });
    K.foe('crow', 29, 19).foe('crow', 46, 19); K.sentry('gargoyle', 37, 15);
  },
  // The Sunken Garden: the lowest court, a hump-backed bridge over the lily water, the vice up to the garth, the well
  // down to the Undercroft. A quiet place between the two.
  cloister_c(r, K) {
    K.skin('mossy_weeps', 'gravel_moss', 'wisteria_pergola');
    K.air(1, 2, 158, 22).solid(1, 2, 20, 8).solid(120, 2, 158, 6);
    K.up(28, 22, 4, 22).solid(32, 19, 46, 22).down(47, 19, 4, 22);
    K.solid(74, 21, 82, 22).solid(124, 20, 130, 22).up(122, 22, 2, 22).down(131, 20, 3, 22);
    vice(K, 97, 23); trap(r, 57, 'well_ring_curb');
    K.solid(136, 7, 139, 20);   // the grotto's screen, hung from its vault: a low way under it that only a slide passes (its lower half used to float)
    r.plateHand = { '1,0': [], '3,0': [['standard', 148.5, 7]] };   // no pier free in the garden; the grotto's standard hangs from its vault, not inside it
    K.plat(84, 88, 17, 'fern_rock').plat(110, 114, 18, 'stepping_stones');
    K.pole(84.5, 17, 23, MARBLE).pole(87.5, 17, 23, MARBLE).pole(110.5, 18, 23, MARBLE).pole(113.5, 18, 23, MARBLE);   // each slab stands on its posts
    night(K, { mid: 'willow_row', midY: 40 }); K.par('terrace_steps', 0.4, 20, { dim: 0.2, ground: '#0d0b18' });
    K.wall('mossy_weeps', 0, 0, 20, 24, 0.62).wall('ivy_curtain', 120, 0, 159, 24, 0.74);
    K.prop('extras/ivy_hang', 122, 7, { at: 'top' });   // ivy over the grotto's mouth
    K.prop('bgobj/garden_bridge', 39, 23, { dim: 0.08 }).prop('bgobj/lily_pool', 39, 23, { dim: 0.2 }).prop('bgobj/weeping_willow', 70, 23, { dim: 0.15 }).prop('bgobj/grotto_nymph', 12, 23, { dim: 0.1 })
      .prop('bgobj/buried_head', 149, 23, { dim: 0.1 }).prop('heron_statue', 26, 23).prop('lily_vase', 78, 21).prop('garden_bench', 90, 23).prop('olive_tub', 127, 20).prop('snowdrops', 52, 23)
      .prop('violets', 66, 23).prop('mushroom_ring', 116, 23).prop('ivy_runner', 143, 23).prop('extras/lamp_garden', 54, 23).prop('extras/lamp_garden', 118, 23);
    K.candles(23, 22, 64, 92, 133, 156);
    K.ent('chest', 153, 23, { item: 'arms', id: r.id, far: true });
    K.foe('rednotary', 21, 23);
    K.foe('bramble', 69, 23).foe('bramble', 108, 23).foe('crow', 86, 17).foe('squire', 39, 19); K.sentry('thornvine', 78, 21);
  },
  // The Chapter House: the great hall of the cloister, two storeys under a rose window. Stone tiers of seats climb the
  // west wall, a gallery the east. The chapter bell tolls a vigil the first time he stands in it.
  cloister_d(r, K) {
    K.skin('mossy_weeps', 'stair_bronze_nosing', 'star_lozenge_vault', 1);
    K.air(1, 2, 78, 47);
    K.solid(1, 36, 5, 47).solid(6, 39, 10, 47).solid(11, 42, 15, 47).solid(16, 45, 20, 47);   // four tiers of three rows (they were three of four: three jumps at his limit)
    K.plat(54, 57, 33, 'acanthus_corbels').plat(55, 58, 30, 'acanthus_corbels').plat(56, 59, 27, 'acanthus_corbels');   // the reader's gallery is no dead end: a way on up to the east gallery
    K.up(46, 47, 12).solid(58, 36, 78, 37).solid(1, 24, 8, 25).plat(10, 14, 32, 'acanthus_corbels').plat(10, 14, 28, 'acanthus_corbels');
    K.plat(16, 20, 24, 'bronze_lily_plate').plat(25, 29, 22, 'bronze_lily_plate').plat(34, 38, 20, 'bronze_lily_plate').plat(43, 47, 20, 'bronze_lily_plate').plat(51, 55, 22, 'bronze_lily_plate').solid(60, 23, 78, 24);
    trap(r, 57);
    r.plateHand = { '0,1': [], '1,1': [['standard', 39, 27.6]] };   // (its wall fountain stood half behind the tiers of seats; the standard hangs clear of the gallery's new flight)
    K.wall('carrara_ashlar', 0, 0, 79, 49, 0.72).wall('serpentine_net', 1, 38, 78, 49, 0.62).band('chapter_front', 21, 57, 48, { dim: 0.4 }).band('traceried_lights', 1, 78, 24, { dim: 0.4 });
    K.prop('bgobj/rose_window', 40, 22, { dim: 0.05 }).prop('bgobj/reader_pulpit', 66, 36, { dim: 0.1 }).prop('stone_lectern', 34, 48).prop('brazier', 26, 48).prop('brazier', 43, 48, { flip: true })
      .prop('stone_chair', 8, 39).prop('stone_chair', 13, 42, { flip: true }).prop('prie_dieu', 18, 45).prop('prie_dieu', 70, 48).prop('monks_desk', 74, 36).prop('extras/balustrade_post', 59, 36)
      .prop('extras/col_acanthus', 22, 48).prop('extras/col_acanthus', 56, 48, { flip: true }).prop('lily_vase', 64, 23).prop('shield_relief', 9, 18);
    for (const x of [30, 50]) K.hang('censer', x, 2);
    K.candles(48, 30, 46, 66); K.candles(24, 6); K.candles(23, 74); K.candles(36, 62);
    K.ent('chest', 3, 24, { item: 'arms', id: r.id });
    K.foe('squire', 38, 48).foe('squire', 13, 42).foe('bonearcher', 70, 36).foe('cherub', 42, 30).foe('cherub', 44, 12);
    r.scen = { type: 'vigil', title: 'THE CHAPTER BELL', text: 'THE DOORS ARE SEALED. STAY ALIVE UNTIL THE LAST STROKE.', time: 2100, pool: ['flitter', 'squire', 'cherub', 'flitter'], points: [P(6, 36), P(30, 48), P(70, 36), P(40, 16), P(70, 48), P(5, 24)], max: 4, every: 80 };
  },
  // The Campanile: the bell tower proper. Two open flights to the bell chamber's floor, then the timber frames of the
  // bells themselves up to the wayring and the vault.
  cloister_e(r, K) {
    K.skin('mossy_weeps', 'stair_bronze_nosing', 'ruined_rafters', 1);
    K.air(1, 2, 38, 72);
    K.solid(27, 61, 38, 62).up(15, 72, 12).down(24, 48, 13).solid(1, 48, 23, 49).solid(30, 48, 38, 49);   // (the lunettes break at a column each side of the first flight)
    const B = 'beam_ends_lilies';
    K.down(24, 36, 12).plat(20, 23, 36).down(8, 23, 13).solid(1, 23, 7, 24);   // the turret stair over a landing on its way, the upper flight
    r.stairLands = [[20, 23, 36]];   // the landing the two flights run on over, carried by the stair painter
    K.up(5, 22, 13).plat(18, 27, 10, B).pole(21.4, 10, 36).pole(23.2, 10, 36).down(18, 2, 8).plat(16, 17, 2, 'ringed_threshold'); trap(r, 17);   // a flight back over the stair to the ringers' gallery on the bell frame (the frame's posts stand on the landing), and a return to the hatch (it was five frames climbed like a ladder)
    K.solid(27, 6, 27, 9); r.stairPiers = [[27, 6, 9]];   // the gallery's open end over the shaft is closed by a newel pier as tall as he is (he turns there onto the return)
    K.wall('carrara_ashlar', 0, 0, 39, 74, 0.72).band('bell_gable', 1, 38, 48, { dim: 0.4 }).band('lunette_frescoes', 1, 14, 73, { dim: 0.44, dx: 424 }).band('lunette_frescoes', 27, 38, 73, { dim: 0.44, dx: 120 }).band('bell_gable', 1, 38, 23, { dim: 0.4, dx: 250 });
    K.prop('extras/newel', 15, 73).prop('extras/newel', 36, 48).prop('extras/newel', 20.5, 36).prop('bell_pull', 34, 66)
      .prop('extras/torch_pitch', 11.5, 68).prop('extras/torch_pitch', 34, 42).prop('extras/web_corner', 2, 4).prop('extras/feathers', 34, 48).prop('swallow_nest', 30, 2, { at: 'top' });
    K.hang('hung_handbell', 28, 2).hang('hung_handbell', 33, 2);
    K.candles(73, 6, 33); K.candles(48, 33, 5); K.candles(23, 5);
    K.foe('flitter', 12, 62).foe('flitter', 30, 28).foe('bellhead', 14, 40).foe('squire', 19, 48);
    const bell = (x, y, ref = 'scenery/bell_pull', top = false) => ({ x: x * TILE + 8, y: y * TILE, ref, top }), sq = (x, y) => ({ kind: 'squire', x: x * TILE + 8, y: y * TILE }), fl = (x, y) => ({ kind: 'flitter', x: x * TILE + 8, y: y * TILE });
    r.scen = { type: 'toll', title: 'THE SILENT BELLS', text: 'THE BELLS HAVE STOPPED, AND THE NIGHT COMES IN. RING EVERY ONE BEFORE THE HOUR.', note: 'RING THE BELLS', won: 'THE BELLS ARE RINGING', lateTitle: 'THE HOUR IS STRUCK',
      bells: [bell(9, 73), bell(20, 48), bell(22, 36), bell(21, 10, 'armoury:large/gallows_bell')], time: 1800,   // the foot, the west floor, the flight's landing, and the great bell on its gallows on the ringers' gallery at the top (a clean run is 1111 ticks)
      pool: ['flitter', 'squire', 'flitter'], points: [P(30, 73), P(12, 73), P(6, 48), P(34, 48), P(4, 23), P(36, 61)], max: 3, every: 120, late: [sq(30, 73), sq(34, 48), fl(12, 62), fl(24, 30), { kind: 'bellhead', x: 6 * TILE + 8, y: 48 * TILE }] };   // the hour struck: the hardest of the room, its bellhead with them
  },
  // The Warden's Stair: the way up to him. Nothing lives here: a broken stair past the mourning statues, the font to the
  // east of the landing, and far below, for one who comes back able, the spirit gate.
  cloister_f(r, K) {
    K.skin('mossy_weeps', 'stair_bronze_nosing', 'ribbed_vault_bay', 1);
    K.air(1, 2, 38, 72);
    K.solid(1, 48, 14, 49).solid(24, 48, 38, 49).up(6, 47, 12).plat(18, 20, 36).up(20, 35, 13).solid(33, 23, 38, 24);   // one straight stair over a landing (it was two flights and a hop between them)
    r.stairLands = [[18, 20, 36]];
    K.down(14, 60, 13).plat(9, 13, 60, 'acanthus_corbels').up(12, 59, 12); trap(r, 28);   // the short way home from the Warden: down onto the Long Gallery's balcony
    K.pole(9.2, 60, 73, MARBLE).pole(13.2, 60, 73, MARBLE);
    r.plateHand = { '0,2': [] };   // (its wall fountain stood behind the obelisk)
    K.wall('carrara_ashlar', 0, 0, 39, 74, 0.72).wall('belgian_black', 1, 50, 38, 74, 0.62).band('blind_trefoil', 1, 38, 48, { dim: 0.42 }).band('lily_frieze', 1, 38, 23, { dim: 0.44 }).band('columbarium', 1, 38, 73, { dim: 0.42 });
    K.prop('bgobj/mourning_monument', 29.5, 48, { dim: 0.1 }).prop('bgobj/weeping_muse', 5, 73, { dim: 0.1 }).prop('bgobj/memorial_obelisk', 30.5, 73, { dim: 0.2 }).prop('monk_statue', 36, 23).prop('brazier', 34.5, 23)   // the monuments stand where no flight runs across them
      .prop('extras/newel', 6, 48).prop('extras/newel', 27, 73).prop('votive_slab', 12, 48).prop('pricket_stand', 30, 48).prop('extras/sconce_candle', 4, 40).prop('extras/sconce_candle', 36, 16).prop('extras/crack_star', 20, 40);
    K.hang('censer', 20, 2).hang('censer', 10, 50);
    K.candles(48, 4, 36); K.candles(73, 6, 34);
  },
  // The Aviary: a small court round the bronze birdcage, and the crows that have the run of it now.
  cloister_g(r, K) {
    r.stairKeep = [[16, 10, 23, 24]];   // the stair up keeps off the bronze aviary
    K.skin('mossy_weeps', 'flags_grass');
    K.air(1, 0, 38, 22).solid(1, 0, 4, 15).solid(35, 0, 38, 14);
    K.plat(4, 7, 19, 'acanthus_corbels').plat(5, 9, 15, 'acanthus_corbels').plat(5, 9, 11, 'acanthus_corbels').plat(31, 35, 19, 'acanthus_corbels').plat(30, 34, 15, 'acanthus_corbels'); trap(r, 17);
    night(K, { far: 'cupola_domes', mid: 'clipped_hedges', midY: 30 }); K.par('iron_railings', 0.55, 20, { dim: 0.4, ground: '#0d0b18' });
    K.prop('large/bronze_aviary', 20, 23).prop('bgobj/dovecote', 31, 23, { dim: 0.18 }).prop('extras/feathers', 10, 23).prop('extras/feathers', 26, 23).prop('extras/droppings', 22, 23).prop('putto_plinth', 14, 23).prop('herb_box', 34, 23);
    K.candles(23, 12, 28);
    K.ent('chest', 7, 11, { item: 'gold', id: r.id });
    K.foe('crow', 28, 15).foe('crow', 20, 12);
  },
};
// the small rooms the castle's plan fills itself (the font, the wayring, a relic's cell, a secret, the Warden's arena): its own
// layout, in the cloister's stone
// the closets of a kind are not one room three times: each takes its dressing by its own id
const nth = (r) => [...r.id].reduce((v, c) => v + c.charCodeAt(0), 0) % 3;
const PAIR = [['lily_vase', 'lily_vase'], ['urn_pedestal', 'pricket_stand'], ['holy_stoup', 'monk_statue']], WARP = [['extras/col_banded', 'extras/col_banded'], ['pricket_stand', 'stone_lectern'], ['urn_pedestal', 'extras/col_spiral']],
  HID = [['extras/col_broken_ivy', 'marble_hand'], ['column_drums', 'shard_heap'], ['spilled_pot', 'extras/col_broken_ivy']];
const DRESS = {
  save: (K, r) => K.skin('mossy_weeps', 'stair_bronze_nosing', 'star_lozenge_vault', 1).wall('serpentine_net', 0, 0, 39, 24, 0.62).band('apse_arcade', 1, 38, 23, { dim: 0.44 }).prop(PAIR[nth(r)][0], 6, 23).prop(PAIR[nth(r)][1], 33, 23, { flip: true }),
  warp: (K, r) => K.skin('mossy_weeps', 'basketweave_inlay', 'star_lozenge_vault', 1, 0.4).wall('belgian_black', 0, 0, 39, 24, 0.62).band('quatrefoil_screen', 1, 38, 23, { dim: 0.4 }).prop(WARP[nth(r)][0], 6, 23).prop(WARP[nth(r)][1], 33, 23, { flip: true }),
  relic: (K, r) => r.id === 'cloister_ad' ? K.skin('mossy_weeps', 'basketweave_inlay', 'star_lozenge_vault', 1).wall('serpentine_net', 0, 0, 39, 24, 0.62).band('blind_trefoil', 1, 38, 23, { dim: 0.42 }).prop('large/niche_statue', 20, 23, { dim: 0.3 }).prop('extras/col_banded', 12, 23).prop('extras/col_banded', 27, 23).prop('pricket_stand', 15, 23).prop('pricket_stand', 24, 23).hang('censer', 20, 2)
    : K.skin('mossy_weeps', 'stair_bronze_nosing', 'ribbed_vault_bay', 1).wall('giallo_slabs', 0, 0, 39, 24, 0.62).band('lunette_frescoes', 1, 38, 23, { dim: 0.4 }).prop('extras/col_spiral', 8, 23).prop('extras/col_spiral', 31, 23),
  secret: (K, r) => K.skin('rubble_ashlar_ruin', 'cracked_mosaic').wall('cracked_ivied_marble', 0, 0, 39, 24, 0.78).prop('extras/web_corner', 3, 6).prop(HID[nth(r)][1], 30, 23).prop(HID[nth(r)][0], r.at(9, 17) ? 14 : 9, 23),   // (clear of a block that hangs over col 9 in one of them)
  boss: (K) => K.skin('mossy_weeps', 'stair_bronze_nosing', 'ribbed_vault_bay', 1).wall('belgian_black', 0, 0, K.W - 1, K.H - 1, 0.7).band('apse_arcade', 1, K.W - 2, K.H - 2, { dim: 0.46 }).platKind('acanthus_corbels')
    .prop('bgobj/rose_window', K.W / 2, 13, { dim: 0.3 }).prop('extras/col_acanthus', 5, K.H - 2).prop('extras/col_acanthus', K.W - 5, K.H - 2, { flip: true })
    .prop('extras/col_banded', 23, K.H - 2).prop('extras/col_banded', K.W - 31, K.H - 2).prop('extras/brazier_coals', 16.5, K.H - 2).prop('extras/brazier_coals', K.W - 7.5, K.H - 2)   // (clear of the plate's wall fountain, its pier and the great fountain).hang('censer', 30, 2).hang('censer', K.W - 30, 2),
};

export function buildCloister(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  buildRoom(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
// The cloister's own changes to the castle's plan: two ways only ever fallen through. The Walk's fallen vault broke its
// floor over the Tomb Walk; the foot of the Warden's Stair drops onto the Long Gallery's balcony (the short way home).
export function planCloister({ join }) {
  join('cloister_0', 11, 0, 'cloister_2', 11, 1, { hx: 23, drop: true });
  join('cloister_f', 19, -1, 'cloister_a', 19, 0, { hx: 28, drop: true });
}
