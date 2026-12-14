// The Royal Chapel, room by room: a great church built into the castle. The narthex and its raven step, the font, the
// aisles, a nave of two storeys with a rood loft, crypt stairs under it, the ringers' stair and the bell tower over it,
// the leads under the sky. Blue and red live only in its glass. Rules: docs/LEVEL_DESIGN.md. Art: docs/CHAPEL_ART.md.
import { TILE } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const TREAD = 'angel_brackets', LIP = 'lily_cable_fillet';
const C = (K, floor = 'brass_strip_flags', ceil = 'lierne_star_vault', fill = 'tooled_ashlar') => K.skin(fill, floor, ceil, 2, 0.24).fog('#0c0a16').tone(0.7);
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'lily_grille') => { r.pl[x0 + ',' + (r.h - 2)] = kind === 'lily_grille' ? 'iron_lily_gangway' : kind; };
// the chapel's vice: a newel stair in section under a hatch, its winders angel brackets turning about the newel
function vice(K, hx, from) {
  K.wall('stair_bell_tower', hx + 1, 2, hx + 6, from - 1, 0.68, 1).wall('lily_limestone', hx, 2, hx, from - 1, 0.4, 1).wall('lily_limestone', hx + 7, 2, hx + 7, from - 1, 0.4, 1).wall('lily_limestone', hx + 3, 8, hx + 4, from - 1, 0.5, 1);
  let y = 6, right = true; const rows = []; while (y < from - 3) { rows.push([y, right]); y += 4; right = !right; }
  const low = rows[rows.length - 1][0]; if (from - low > 4) K.solid(hx + 1, low + 4, hx + 6, from - 1);
  for (const [q, rt] of rows) K.plat(rt ? hx + 4 : hx + 1, rt ? hx + 6 : hx + 3, q, TREAD);
  K.plat(hx, hx + 1, 2, LIP);
}

const ROOM = {
  // The Narthex: the chapel's porch, under the Jesse window. The chancel wall stands a man and a half high across it:
  // the Raven Step clears it. Beyond, the first penitent, alone.
  chapel_15(r, K) {
    C(K); K.air(1, 2, 78, 22).solid(38, 17, 41, 22).solid(1, 2, 6, 7).solid(72, 2, 78, 7);
    K.wall('tooled_ashlar', 0, 0, 79, 24).band('nave_elevation', 1, 37, 23, { dim: 0.42 }).band('chantry_bays', 42, 78, 23, { dim: 0.45 });
    K.prop('bgobj/jesse_window', 20, 21, { dim: 0.1 }).prop('extras/col_cluster', 8, 23).prop('extras/col_cluster', 32, 23).prop('ewer_stand', 12, 23).prop('prayer_board', 28, 18)
      .prop('lily_urn', 36, 23).prop('lily_urn', 43.5, 23).prop('nave_pew', 52, 23).prop('nave_pew', 58, 23).prop('monk_saint', 70, 23).prop('extras/candelabrum', 47, 23).prop('extras/glass_blue', 24, 23).prop('extras/glass_red', 16, 23)
      .hang('sanctuary_lamp', 20, 2).hang('oil_cup_chain', 60, 2);
    K.candles(23, 6, 30, 50, 74); K.candles(17, 39.5);
    K.foe('flagellant', 62, 23);
  },
  // The Font: the baptistery, the font under its crane, the vice up to the ringers' stair. A walking candelabrum, alone.
  chapel_16(r, K) {
    C(K, 'encaustic_lily_roundel', 'blue_star_vault'); K.air(1, 2, 38, 22).solid(28, 2, 38, 8); vice(K, 17, 23);
    K.wall('lily_limestone', 0, 0, 39, 24).band('oculi_wall', 1, 38, 23, { dim: 0.45 });
    K.prop('large/font_crane', 31, 23).prop('ewer_stand', 8, 23).prop('piscina', 12, 18).prop('extras/votive_stand', 5, 23).prop('extras/wax_pool', 10, 23).prop('aumbry', 36, 18);
    K.candles(23, 14, 36);
    K.foe('candelabrum', 27, 23);
  },
  // The South Aisle: pews either side of a raised chancel step, the grates down to the crypt stair and the chantry.
  chapel_17(r, K) {
    C(K); K.air(1, 2, 78, 22).up(30, 22, 2, 22).solid(32, 21, 50, 22).down(51, 21, 2, 22).solid(36, 2, 46, 7); trap(r, 17); trap(r, 57);
    K.wall('tooled_ashlar', 0, 0, 79, 24).band('saints_clerestory', 1, 78, 23, { dim: 0.42 });
    K.prop('nave_pew', 6, 23).prop('nave_pew', 11, 23).prop('nave_pew', 66, 23).prop('nave_pew', 71, 23).prop('communion_rail', 34, 21).prop('communion_rail', 48, 21, { flip: true }).prop('large/sedilia_canopies', 41, 21, { dim: 0.1 })
      .prop('processional_cross', 28, 23).prop('extras/col_fluted', 26, 23).prop('extras/col_fluted', 54, 23).prop('spilled_hymnals', 64, 23).prop('extras/hymn_page', 14, 23).hang('glass_lantern', 12, 2).hang('glass_lantern', 68, 2);
    K.candles(23, 4, 28, 54, 76); K.candles(21, 38, 44);
    K.foe('flagellant', 41, 21).foe('candelabrum', 68, 23);
  },
  // The Ringers' Stair: the chapel's hub. Two flights round the ringing chamber, a gangway between its upper floors, the
  // vice on up to the leads; the wayring and a font open off it.
  chapel_18(r, K) {
    C(K, 'brass_strip_flags', 'bell_loft_joists'); K.air(1, 2, 38, 47);
    K.up(13, 47, 12).solid(25, 36, 38, 37).down(13, 23, 13).solid(1, 23, 12, 24).solid(27, 23, 38, 24).plat(17, 22, 23, 'iron_lily_gangway'); vice(K, 17, 22); trap(r, 17);
    K.wall('tooled_ashlar', 0, 0, 39, 49).band('bell_loft', 1, 38, 23, { dim: 0.42 }).band('stair_turret', 1, 38, 48, { dim: 0.42 });
    K.prop('handbell_frame', 32, 36).prop('bell_pull', 36, 30).prop('rope_cleat', 30, 31).prop('prayer_board', 6, 18).prop('pitch_torch', 3, 43).prop('pitch_torch', 36, 43).prop('pitch_torch', 3, 18)
      .prop('parish_chest', 34, 48).prop('sacristan_ladder', 8, 48).hang('bell_ropes', 32, 2);
    K.candles(48, 6, 30); K.candles(23, 32);
    K.foe('gorgon', 28, 30).foe('flitter', 8, 14);
  },
  // The Crypt Stair: under the south aisle, four flights down through the salt-bloomed stone to the gaol's grate. A bone
  // pillar keeps the middle floor; skulls chatter on the landings.
  chapel_19(r, K) {
    C(K, 'wax_splashed_flags', 'leaking_vault', 'salt_bloom_stone'); K.air(1, 2, 38, 72);
    K.solid(1, 23, 24, 24); vice(K, 17, 23);
    K.down(25, 23, 13).solid(34, 36, 38, 37).up(22, 47, 12).solid(1, 48, 23, 49).down(24, 48, 13).solid(35, 61, 38, 62).up(23, 72, 12); trap(r, 17);
    K.wall('salt_bloom_stone', 0, 0, 39, 74).band('crypt_arches', 1, 38, 73, { dim: 0.45 }).band('tomb_recesses', 1, 23, 48, { dim: 0.45 }).band('candle_stands', 1, 24, 23, { dim: 0.45 });
    K.prop('chest_tomb', 6, 48).prop('grave_cross', 12, 48).prop('mourner_statue', 4, 73).prop('hand_bier', 30, 73).prop('extras/salt_bloom', 30, 56).prop('extras/damp_stain', 8, 62).prop('extras/web_a', 2, 27)
      .prop('pitch_torch', 3, 43).prop('pitch_torch', 36, 68).prop('pitch_torch', 3, 68).prop('extras/moss_joint', 20, 73);
    K.candles(23, 6); K.candles(48, 18); K.candles(73, 10, 36);
    K.ent('chest', 6, 73, { item: 'gold', id: r.id });
    K.foe('chatterskull', 16, 48).foe('chatterskull', 30, 73).foe('shroud', 30, 50); K.sentry('bonepillar', 4, 48);
  },
  // The Song School: desks and copes, and the first of the choir that never left: one chorister, alone.
  chapel_1a(r, K) {
    C(K, 'tumbling_block_marble', 'fan_vault_cones'); K.air(1, 2, 38, 22).solid(1, 2, 8, 8); trap(r, 17);
    K.wall('lily_limestone', 0, 0, 39, 24).band('sacristy_presses', 1, 38, 23, { dim: 0.42 });
    K.prop('choir_desk', 8, 23).prop('choir_desk', 12, 23).prop('music_stand', 26, 23).prop('cope_stand', 32, 23).prop('saints_diptych', 28, 18).prop('spilled_hymnals', 30, 23).hang('pendant_boss', 22, 2);
    K.candles(23, 5, 35);
    K.foe('chorister', 28, 16);
  },
  // The Organ Stair: three flights down beside the great organ to the nave's west door. An eagle lectern walks its floor.
  chapel_1b(r, K) {
    C(K, 'brass_strip_flags', 'angel_roof_panels'); K.air(1, 2, 38, 47);
    K.solid(1, 10, 22, 11); vice(K, 17, 10);
    K.down(23, 10, 13).solid(20, 23, 38, 24).up(8, 34, 12).solid(1, 35, 12, 36).down(13, 35, 13);
    K.wall('tooled_ashlar', 0, 0, 39, 49).band('organ_loft', 1, 38, 48, { dim: 0.45 }).band('lily_diaper', 20, 38, 23, { dim: 0.5 });
    K.prop('bgobj/organ_case', 28, 48, { dim: 0.14 }).prop('organ_bellows', 6, 48).prop('pipe_rack', 34, 23).prop('music_stand', 28, 23).prop('pitch_torch', 3, 30).prop('pitch_torch', 36, 18).prop('oak_steps', 4, 35);
    K.candles(48, 10); K.candles(23, 24);
    K.foe('lectern', 30, 48);
  },
  // The Charnel Stair: the crypt's own shaft, four flights between its west doors. Shades drift in the well of it.
  chapel_1c(r, K) {
    C(K, 'wax_splashed_flags', 'leaking_vault', 'salt_bloom_stone'); K.air(1, 2, 38, 72);
    K.down(24, 60, 13).solid(1, 60, 23, 61).up(2, 59, 13).solid(15, 47, 38, 48).down(24, 34, 13).solid(1, 34, 23, 35).up(2, 33, 11).solid(13, 23, 38, 24).solid(1, 23, 7, 23);
    K.wall('salt_bloom_stone', 0, 0, 39, 74).band('tomb_recesses', 1, 38, 73, { dim: 0.45 }).band('crypt_arches', 15, 38, 47, { dim: 0.48 }).band('tomb_recesses', 13, 38, 23, { dim: 0.48, dx: 120 });
    K.prop('chest_tomb', 30, 73).prop('grave_cross', 8, 73).prop('mourner_statue', 32, 47).prop('broken_saint', 6, 60).prop('veiled_cross', 34, 18).prop('pitch_torch', 36, 68).prop('pitch_torch', 3, 55).prop('pitch_torch', 36, 30).prop('extras/web_b', 36, 5);
    K.candles(73, 16); K.candles(47, 22); K.candles(23, 24);
    K.foe('shade', 20, 54).foe('shade', 28, 28).foe('chatterskull', 30, 47);
  },
  // The Ossuary Chantry: a dead end under the aisle with a chantry altar and something worth taking from it. It is kept.
  chapel_1d(r, K) {
    C(K, 'effigy_slabs', 'blue_star_vault'); K.air(1, 2, 38, 47);
    K.solid(1, 23, 25, 24); vice(K, 17, 23); K.down(26, 23, 12).solid(34, 35, 38, 36).up(21, 47, 13);
    K.wall('lily_limestone', 0, 0, 39, 49).band('reredos_tiers', 1, 38, 48, { dim: 0.45 }).band('chantry_bays', 1, 25, 23, { dim: 0.48 });
    K.prop('large/chantry_altar', 10, 48).prop('kneeling_angel', 18, 48).prop('relic_cabinet', 30, 43).prop('extras/votive_stand', 24, 48).prop('lily_urn', 4, 23).prop('pitch_torch', 36, 30);
    K.candles(48, 4, 30); K.candles(23, 10);
    K.ent('chest', 34, 48, { item: 'arms', id: r.id });
    K.foe('flagellant', 26, 48);
    r.scen = { type: 'ambush', title: 'THE CHANTRY IS KEPT', text: 'THE WAY UP IS SHUT. SLAY ITS KEEPERS.', waves: [[at('flagellant', 8, 48), at('flagellant', 30, 48)], [at('cultist', 6, 48), at('chorister', 20, 40), at('flagellant', 32, 48)]] };
  },
  // The Nave: the great hall of the chapel, two storeys and three screens long. A gallery over each aisle door, flights
  // down from both to the rood loft across the middle, and from its ends to the floor before the high altar. The first
  // time he stands in it the dead come to their mass.
  chapel_1e(r, K) {
    C(K, 'brass_strip_flags', 'lierne_star_vault'); K.air(1, 2, 118, 47);
    K.solid(1, 23, 30, 24).solid(90, 23, 118, 24); vice(K, 17, 23); vice(K, 97, 23);
    K.down(31, 23, 13).up(77, 35, 13).solid(40, 36, 80, 37).up(28, 47, 12).down(81, 36, 12);
    K.wall('tooled_ashlar', 0, 0, 119, 49).band('nave_elevation', 1, 118, 48, { dim: 0.4 }).band('saints_clerestory', 1, 30, 23, { dim: 0.45 }).band('saints_clerestory', 90, 118, 23, { dim: 0.45, dx: 60 });
    K.prop('large/high_altar', 60, 48).prop('bgobj/rood_beam', 60, 36, { dim: 0.2 }).prop('large/rood_screen', 60, 36, { dim: 0.1 }).prop('large/pulpit_stair', 100, 48, { dim: 0.1 }).prop('large/royal_pew', 16, 48, { dim: 0.1 })
      .prop('nave_pew', 6, 48).prop('nave_pew', 26, 48).prop('nave_pew', 92, 48).prop('nave_pew', 110, 48).prop('extras/col_cluster', 38, 48).prop('extras/col_cluster', 82, 48).prop('seven_branch', 50, 48).prop('seven_branch', 70, 48, { flip: true })
      .prop('paschal_stand', 44, 36).prop('paschal_stand', 76, 36).prop('lily_urn', 4, 23).prop('lily_urn', 115, 23).prop('communion_rail', 54, 48).prop('communion_rail', 66, 48, { flip: true });
    for (const x of [10, 34, 60, 86, 110]) K.hang('oil_cup_chain', x, 2);
    K.candles(48, 12, 34, 86, 106); K.candles(23, 8, 26, 94, 112); K.candles(36, 52, 68);
    K.foe('flagellant', 22, 48).foe('flagellant', 96, 48).foe('cultist', 60, 36).foe('chorister', 40, 14).foe('chorister', 80, 14).foe('candelabrum', 58, 48);
    r.scen = { type: 'vigil', title: 'THE MASS OF THE DEAD', text: 'THE DOORS ARE SEALED. STAND UNTIL THE LAST BELL.', time: 2100, pool: ['chorister', 'flagellant', 'shade', 'chorister'], points: [P(10, 48), P(60, 30), P(108, 48), P(40, 14), P(80, 14), P(60, 48)], max: 5, every: 75 };
  },
  // The Sacristy: vestment presses and plate, the vice to the leads. The first cultist, reading aloud, alone.
  chapel_1f(r, K) {
    C(K, 'tumbling_block_marble', 'fan_vault_cones'); K.air(1, 2, 38, 22).solid(1, 2, 9, 7); vice(K, 17, 23);
    K.wall('lily_limestone', 0, 0, 39, 24).band('sacristy_presses', 1, 38, 23, { dim: 0.42, dx: 130 });
    K.prop('vestment_press', 8, 23).prop('credence_table', 30, 23).prop('chandler_rack', 35, 23).prop('relic_cabinet', 12, 18).prop('extras/wax_drip', 30, 17).hang('pyx_canopy', 30, 2);
    K.candles(23, 4, 27);
    K.foe('cultist', 29, 23);
  },
  // The Tower Foot: the base of the bell tower, a font to the east. A pillar of bones stands watch over the vice.
  chapel_1g(r, K) {
    C(K, 'brass_strip_flags', 'bell_loft_joists'); K.air(1, 2, 38, 22).solid(30, 2, 38, 9); vice(K, 17, 23);
    K.wall('tooled_ashlar', 0, 0, 39, 24).band('stair_turret', 1, 38, 23, { dim: 0.42 });
    K.prop('bell_cast', 8, 23).prop('bell_hoist', 30, 23).prop('fallen_clapper', 12, 23).prop('rope_cleat', 6, 18).prop('bell_clock', 35, 23);
    K.candles(23, 4, 33);
    K.sentry('bonepillar', 27, 23);
  },
  // The North Porch: over the nave's west vice. Penitent and chorister together, the first pair.
  chapel_1h(r, K) {
    C(K); K.air(1, 2, 38, 22).solid(1, 2, 7, 8).solid(32, 2, 38, 8); trap(r, 17);
    K.wall('tooled_ashlar', 0, 0, 39, 24).band('hatchment_wall', 1, 38, 23, { dim: 0.42 });
    K.prop('stone_sedile', 8, 23).prop('extras/col_spiral', 13, 23).prop('extras/col_spiral', 27, 23).prop('lily_wreath', 30, 18).hang('hung_cross', 30, 2);
    K.candles(23, 5, 35);
    K.foe('flagellant', 29, 23).foe('chorister', 10, 15);
  },
  // The Leads: the chapel roofs under the whole sky, two pitched roofs between the pinnacles. Stone things perch here,
  // and wake the first time he walks among them.
  chapel_1i(r, K) {
    K.skin('tooled_ashlar', 'glass_strewn_flags', null, 2, 0.24).tone(0.7); K.air(1, 0, 158, 22);
    K.up(22, 22, 5, 22).solid(27, 18, 32, 22).down(33, 18, 5, 22).up(112, 22, 6, 22).solid(118, 17, 124, 22).down(125, 17, 6, 22).solid(1, 19, 8, 22).up(74, 22, 2, 22).solid(76, 21, 84, 22).down(85, 21, 2, 22);
    K.plat(140, 144, 19, 'raven_cornice').plat(146, 150, 15, 'raven_cornice'); trap(r, 57, 'leaded_roof_walk'); trap(r, 97, 'leaded_roof_walk');
    K.par('pinnacle_forest', 0.06, 96, { dim: 0.1 }).par('twin_belfries', 0.14, 60, { dim: 0.1, ground: '#0d0b18' }).par('gargoyle_parapet', 0.5, 20, { dim: 0.3, ground: '#0d0b18' });
    K.wall('tooled_ashlar', 138, 8, 159, 24);
    K.prop('bgobj/high_cross', 30, 18, { dim: 0.15 }).prop('bgobj/lantern_of_dead', 121, 17, { dim: 0.15 }).prop('raven_perch', 4, 19).prop('yard_lantern', 66, 23).prop('yard_lantern', 104, 23).prop('extras/feather', 50, 23).prop('extras/raven_drop', 90, 23)
      .prop('fire_buckets', 136, 23).prop('extras/rail_post', 10, 23).prop('extras/rail_post', 20, 23);
    K.candles(23, 14, 44, 70, 134);
    K.ent('chest', 5, 19, { item: 'gold', id: r.id }).ent('chest', 148, 15, { item: 'arms', id: r.id });
    K.foe('cherub', 46, 14).foe('flitter', 100, 12); K.sentry('gargoyle', 80, 21).sentry('grotesque', 29, 18);
    r.scen = { type: 'ambush', title: 'THE LEADS WAKE', text: 'THE ROOF HATCHES SLAM. BREAK WHAT STIRS ON THE PARAPETS.', waves: [[at('cherub', 40, 12), at('cherub', 100, 12), at('flitter', 70, 10)], [at('gargoyle', 121, 14, { elite: true }), at('flitter', 60, 12), at('flitter', 90, 12)]] };
  },
  // The Lady Chapel: a saint's shrine and the vice to the triforium. Candelabrum and lectern, the furniture that walks.
  chapel_1j(r, K) {
    C(K, 'encaustic_lily_roundel', 'blue_star_vault'); K.air(1, 2, 38, 22).solid(1, 2, 8, 7); vice(K, 17, 23);
    K.wall('lily_limestone', 0, 0, 39, 24).band('apse_glass', 1, 38, 23, { dim: 0.4 });
    K.prop('large/saint_shrine', 30, 23).prop('kneeling_angel', 8, 23).prop('extras/votive_stand', 12, 23).prop('extras/petals_drift', 26, 23).hang('sanctuary_lamp', 30, 2);
    K.candles(23, 5, 36);
    K.foe('candelabrum', 10, 23).foe('lectern', 27, 23);
  },
  // The Abbess's Crypt: the end of the charnel stair, her tomb under a low vault. A ward burns on its tapers.
  chapel_1k(r, K) {
    C(K, 'effigy_slabs', 'leaking_vault', 'salt_bloom_stone'); K.air(1, 28, 38, 47).air(10, 18, 30, 27).plat(4, 8, 44, 'tomb_chest_weepers').plat(4, 8, 40, 'tomb_chest_weepers').solid(1, 36, 3, 47);
    K.wall('salt_bloom_stone', 0, 0, 39, 49).band('tomb_recesses', 1, 38, 48, { dim: 0.45 });
    K.prop('large/abbess_tomb', 20, 48).prop('bgobj/canopied_tomb', 20, 48, { dim: 0.25 }).prop('mourner_statue', 32, 48).prop('grave_cross', 12, 48).prop('tenebrae_hearse', 28, 48).prop('extras/web_a', 12, 20).prop('extras/salt_bloom', 34, 40);
    K.candles(48, 8, 14, 26, 31, 36);
    K.ent('chest', 2, 36, { item: 'arms', id: r.id });
    K.foe('chatterskull', 12, 48).foe('shade', 20, 34);
    r.scen = { type: 'snuff', title: 'TENEBRAE', text: 'A WARD BURNS ON THE CRYPT TAPERS. PUT OUT EVERY ONE.', pool: ['chatterskull', 'shade'], points: [P(6, 48), P(34, 48), P(20, 30)], max: 3, every: 110 };
  },
  // The Bell Tower: four flights up three storeys past the frames, a beam hung on chains to the east door at the top.
  // Gorgon heads cross the flights; a bell-head tolls among the bells.
  chapel_1l(r, K) {
    C(K, 'brass_strip_flags', 'bell_loft_joists'); K.air(1, 2, 38, 72);
    K.up(13, 72, 12).solid(25, 61, 38, 62).down(12, 48, 13).solid(1, 48, 11, 49).up(12, 47, 12).solid(24, 36, 38, 37).down(11, 23, 13).solid(1, 23, 10, 24).solid(26, 23, 38, 24).plat(15, 21, 23, 'bell_beam_hung'); trap(r, 17);
    K.wall('tooled_ashlar', 0, 0, 39, 74).wall('bell_louvres', 14, 4, 26, 16, 0.6).band('bell_loft', 1, 38, 48, { dim: 0.45 }).band('stair_turret', 1, 38, 73, { dim: 0.45 }).band('bell_loft', 24, 38, 36, { dim: 0.48, dx: 200 });
    K.prop('large/bell_frame', 31, 61, { dim: 0.1 }).prop('bgobj/great_bell', 30, 36, { dim: 0.18 }).prop('bell_cast', 6, 73).prop('bell_hoist', 34, 73).prop('bell_pull', 5, 43).prop('pitch_torch', 3, 68).prop('pitch_torch', 36, 56).prop('pitch_torch', 3, 30).prop('pitch_torch', 36, 18)
      .hang('bell_ropes', 8, 2).hang('raven_cage', 32, 2);
    K.candles(73, 10); K.candles(61, 36); K.candles(48, 5); K.candles(23, 34);
    K.foe('gorgon', 30, 66).foe('gorgon', 8, 54).foe('gorgon', 30, 42).foe('bellhead', 20, 30);
  },
  // The Abbess's Walk: the way to her. Quiet: a gangway over the stair-well to her door, the last font beside it; below,
  // the sealed way on to the Long Library.
  chapel_1m(r, K) {
    C(K, 'tumbling_block_marble', 'fan_vault_cones'); K.air(1, 2, 38, 47);
    K.solid(1, 23, 11, 24).solid(25, 23, 38, 24).plat(16, 20, 23, 'iron_lily_gangway').down(12, 23, 13).solid(24, 36, 38, 37).up(12, 47, 12);
    K.wall('lily_limestone', 0, 0, 39, 49).band('doom_wall', 1, 38, 23, { dim: 0.45 }).band('hatchment_wall', 1, 38, 48, { dim: 0.48 });
    K.prop('bgobj/weeping_angel', 6, 23, { dim: 0.12 }).prop('lily_urn', 36, 23).prop('veiled_cross', 28, 18).prop('mourner_statue', 4, 48).prop('funeral_bier', 30, 48).prop('pitch_torch', 3, 43).prop('extras/petals_drift', 32, 23);
    K.candles(23, 28, 36); K.candles(48, 8, 34);
    K.ent('save', 31, 23, { id: r.id });
  },
  // The Clerestory Stair: two flights between the triforium and the lady chapel, over the nave's east vice. A winding
  // sheet hangs in its vault.
  chapel_1n(r, K) {
    C(K, 'brass_strip_flags', 'angel_roof_panels'); K.air(1, 2, 38, 47);
    K.solid(1, 23, 13, 24).down(14, 23, 13).solid(26, 36, 38, 37).up(14, 47, 12); trap(r, 17);
    K.wall('tooled_ashlar', 0, 0, 39, 49).band('raven_clerestory', 1, 38, 48, { dim: 0.45 }).band('oculi_wall', 1, 38, 23, { dim: 0.48 });
    K.prop('monk_saint', 34, 36).prop('stone_sedile', 6, 23).prop('saint_niche', 32, 18).prop('pitch_torch', 36, 43).prop('pitch_torch', 3, 43).prop('extras/web_c', 36, 4);
    K.candles(48, 30); K.candles(23, 10);
    K.foe('shroud', 28, 2).foe('flagellant', 30, 48);
  },
  // The Triforium: the gallery walk over the lady chapel, the far wayring at its west end. Choristers, and a portrait
  // that watches.
  chapel_1o(r, K) {
    C(K, 'tumbling_block_marble', 'fan_vault_cones'); K.air(1, 2, 78, 22).solid(34, 2, 44, 8).up(24, 22, 2, 22).solid(26, 21, 40, 22).down(41, 21, 2, 22); trap(r, 57);
    K.wall('tooled_ashlar', 0, 0, 79, 24).band('raven_clerestory', 1, 78, 23, { dim: 0.42 });
    K.prop('stone_sedile', 33, 21).prop('extras/col_banded', 22, 23).prop('extras/col_banded', 46, 23).prop('hatchment', 12, 18).prop('achievements', 68, 17).prop('broken_saint', 70, 23).prop('glass_shards', 50, 23).hang('pennant_swag', 12, 2).hang('pennant_swag', 68, 2);
    K.candles(23, 6, 48, 74); K.candles(21, 28);
    K.foe('chorister', 30, 14).foe('chorister', 66, 15); K.sentry('portrait', 16, 17);
  },
};
// the plan's own small rooms, in the chapel's stone and glass
const DRESS = {
  save: (K) => C(K, 'encaustic_lily_roundel', 'blue_star_vault').wall('lily_limestone', 0, 0, 39, 24).band('candle_stands', 1, 38, 23, { dim: 0.45 }),
  warp: (K) => C(K, 'tumbling_block_marble', 'blue_star_vault').wall('tooled_ashlar', 0, 0, 39, 24).band('crypt_arches', 1, 38, 23, { dim: 0.5 }),
  relic: (K) => C(K, 'encaustic_lily_roundel', 'lierne_star_vault').wall('lily_limestone', 0, 0, 39, 24).band('reredos_tiers', 1, 38, 23, { dim: 0.42 }).prop('extras/col_spiral', 8, 23).prop('extras/col_spiral', 31, 23),
  secret: (K) => C(K, 'glass_strewn_flags', 'leaking_vault', 'salt_bloom_stone').wall('salt_bloom_stone', 0, 0, 39, 24).band('tomb_recesses', 1, 38, 23, { dim: 0.5 }).prop('extras/web_a', 3, 6).prop('broken_saint', 30, 23),
  vest: (K) => C(K, 'wax_splashed_flags', 'leaking_vault', 'salt_bloom_stone').wall('salt_bloom_stone', 0, 0, K.W - 1, K.H - 1).band('crypt_arches', 1, K.W - 2, 23, { dim: 0.5 }),
  boss: (K) => C(K, 'brass_strip_flags', 'lierne_star_vault').wall('tooled_ashlar', 0, 0, K.W - 1, K.H - 1, 0.74).band('apse_glass', 1, K.W - 2, K.H - 2, { dim: 0.42 }).band('mosaic_apse', 1, K.W - 2, K.H - 18, { dim: 0.5 }).platKind('angel_brackets')
    .prop('extras/col_cluster', 4, K.H - 2).prop('extras/col_cluster', K.W - 4, K.H - 2, { flip: true }).prop('extras/candelabrum', 7, K.H - 2).prop('extras/candelabrum', K.W - 7, K.H - 2),
};

export function buildChapel(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  buildRoom(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r));
}
