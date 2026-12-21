import {alternate} from '../bosses/selection.js';
// The Royal Chapel, room by room: a great church built into the castle. The narthex and its raven step, the font, the
// aisles, a nave of two storeys with a rood loft, crypt stairs under it, the ringers' stair and the bell tower over it,
// the leads under the sky. Blue and red live only in its glass. Rules: docs/LEVEL_DESIGN.md. Art: docs/CHAPEL_ART.md.
import { TILE, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const TREAD = 'angel_brackets', LIP = 'lily_cable_fillet', CHAIN = ['#3a4560', '#141828'];
const C = (K, floor = 'tumbling_block_marble', ceil = 'lierne_star_vault', fill = 'tooled_ashlar') => K.skin(fill, floor, ceil, 2, 0.24).fog('#0c0a16').tone(0.7, undefined, true);   // no gold on the walking row: grey marble, plain stone treads
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// Where the landmark plate's pieces hang in a room (src/plates.js plateHand): a standard hangs from its row, a bell
// ('window' the small one, 'rose' the great one) is a bay 16 rows tall whose chain starts at its top, so it is given the
// row 16 under the vault it hangs from. A cell named here gets these and nothing else (no pier through the furniture).
const S = (x, row = 2, torn) => ['standard', x, row, torn ? 832 : 736], BELL = (x, vault = 2, great) => [great ? 'rose' : 'window', x, vault + 16];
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
    r.plateHand = { '0,0': [S(9), S(31)], '1,0': [S(64, 2, 1)] };   // the standards flank the Jesse window; no bell over the pews (the bells are the tower's)
    C(K); K.air(1, 2, 78, 22).solid(38, 17, 41, 22).solid(1, 2, 6, 7).solid(72, 2, 78, 7);
    K.wall('tooled_ashlar', 0, 0, 79, 24).band('nave_elevation', 1, 37, 23, { dim: 0.42 }).band('chantry_bays', 42, 78, 23, { dim: 0.45 });
    K.prop('bgobj/jesse_window', 20, 21, { dim: 0.1 }).prop('extras/col_cluster', 8, 23).prop('extras/col_cluster', 32, 23).prop('ewer_stand', 12, 23).prop('prayer_board', 28, 18)
      .prop('lily_urn', 36, 23).prop('lily_urn', 43.5, 23).prop('nave_pew', 52, 23).prop('nave_pew', 58, 23).prop('monk_saint', 70, 23).prop('extras/candelabrum', 47, 23).prop('extras/glass_blue', 24, 23).prop('extras/glass_red', 16, 23)
      .hang('sanctuary_lamp', 20, 2).hang('oil_cup_chain', 52, 2);
    K.candles(23, 6, 30, 50, 74); K.candles(17, 39.5);
    K.foe('tollhusk', 50, 23);
    K.foe('hellcoil', 19, 23); K.foe('flagellant', 62, 23);
  },
  // The Font: the baptistery, the font under its crane, the vice up to the ringers' stair. A walking candelabrum, alone.
  chapel_16(r, K) {
    r.plateHand = { '0,0': [S(9, 2, 1)] };   // one standard on the west wall: no pier behind the font's crane
    C(K, 'lily_grille_flags', 'blue_star_vault'); K.air(1, 2, 38, 22).solid(28, 2, 38, 8); vice(K, 17, 23);
    K.wall('lily_limestone', 0, 0, 39, 24).band('oculi_wall', 1, 38, 23, { dim: 0.45 });
    K.prop('large/font_crane', 31, 23).prop('ewer_stand', 8, 23).prop('extras/votive_stand', 5, 23).prop('extras/wax_pool', 10, 23).prop('lily_wreath', 12, 18);
    K.candles(23, 14, 36);
    K.foe('waxvicar', 10, 23);
    K.foe('candelabrum', 27, 23);
  },
  // The South Aisle: pews either side of a raised chancel step, the grates down to the crypt stair and the chantry.
  chapel_17(r, K) {
    r.plateHand = { '0,0': [S(22, 2, 1)], '1,0': [S(57)] };   // the standards clear of the lanterns; no bell in the aisle
    C(K); K.air(1, 2, 78, 22).up(30, 22, 2, 22).solid(32, 21, 50, 22).down(51, 21, 2, 22); trap(r, 17); trap(r, 57);
    K.wall('tooled_ashlar', 0, 0, 79, 24).band('saints_clerestory', 1, 78, 23, { dim: 0.42 });
    K.prop('nave_pew', 6, 23).prop('nave_pew', 11, 23).prop('nave_pew', 66, 23).prop('nave_pew', 71, 23).prop('communion_rail', 34, 21).prop('communion_rail', 48, 21, { flip: true }).prop('large/sedilia_canopies', 41, 21, { dim: 0.1 })
      .prop('processional_cross', 28, 23).prop('extras/col_fluted', 26, 23).prop('extras/col_fluted', 54, 23).prop('spilled_hymnals', 64, 23).prop('extras/hymn_page', 14, 23).hang('glass_lantern', 12, 2).hang('glass_lantern', 74, 2);
    K.candles(23, 4, 28, 54, 76); K.candles(21, 38, 44);
    K.foe('flagellant', 41, 21).foe('candelabrum', 48, 21);
  },
  // The Ringers' Stair: the chapel's hub. Two flights round the ringing chamber, a gangway between its upper floors, the
  // vice on up to the leads; the wayring and a font open off it.
  chapel_18(r, K) {
    r.plateHand = { '0,0': [], '0,1': [S(6, 26)] };   // the standard on the clear wall by the foot of the stair, off the handbell frame
    r.stairKeep = [[30, 31, 34, 37]];   // the stair up keeps off the handbell frame
    C(K, 'tumbling_block_marble', 'bell_loft_joists'); K.air(1, 2, 38, 47);
    K.up(13, 47, 12).solid(25, 36, 38, 37).down(16, 23, 13).solid(1, 23, 15, 24).solid(27, 23, 38, 24).plat(17, 26, 23, 'iron_lily_gangway'); vice(K, 17, 22); trap(r, 17);   // the upper flight starts four tiles along the loft floor from the head of the lower one
    K.wall('tooled_ashlar', 0, 0, 39, 49).band('bell_loft', 1, 38, 23, { dim: 0.42 }).band('pew_ends', 1, 38, 48, { dim: 0.34 });   // (the hatchments are the North Porch's wall alone)
    K.prop('handbell_frame', 32, 36).prop('bell_pull', 36, 30).prop('rope_cleat', 30, 31).prop('prayer_board', 6, 18).prop('pitch_torch', 3, 43).prop('pitch_torch', 36, 43).prop('pitch_torch', 3, 18)
      .prop('parish_chest', 34, 48).prop('sacristan_ladder', 8, 48).hang('bell_ropes', 32, 2);
    K.candles(48, 6, 30); K.candles(23, 32);
    K.foe('flitter', 14, 14);
  },
  // The Crypt Stair: under the south aisle, four flights down through the salt-bloomed stone to the gaol's grate. A bone
  // pillar keeps the middle floor; skulls chatter on the landings.
  chapel_19(r, K) {
    r.plateHand = { '0,1': [], '0,2': [] };
    C(K, 'wax_splashed_flags', 'leaking_vault', 'salt_bloom_stone'); K.air(1, 2, 38, 72);
    K.solid(1, 23, 24, 24); vice(K, 17, 23);
    K.down(25, 23, 13).solid(34, 36, 38, 37).up(22, 47, 12).solid(1, 48, 23, 49).down(24, 48, 13).solid(35, 61, 38, 62).up(23, 72, 12); trap(r, 17);
    K.wall('salt_bloom_stone', 0, 0, 39, 74).band('crypt_arches', 1, 38, 73, { dim: 0.45 }).band('tomb_recesses', 1, 23, 48, { dim: 0.45 }).band('candle_stands', 1, 24, 23, { dim: 0.45 }).band('vault_springing', 25, 38, 21, { dim: 0.5 });
    K.prop('chest_tomb', 12, 48).prop('grave_cross', 20, 48).prop('mourner_statue', 5, 73).prop('hand_bier', 30, 73).prop('extras/salt_bloom', 30, 56).prop('extras/damp_stain', 8, 62).prop('extras/web_a', 2, 27)
      .prop('pitch_torch', 3, 43).prop('pitch_torch', 36, 68).prop('pitch_torch', 3, 68).prop('extras/moss_joint', 20, 73);
    K.candles(23, 6); K.candles(48, 18); K.candles(73, 10, 36);
    K.ent('chest', 3, 48, { item: 'gold', id: r.id });
    K.foe('chatterskull', 16, 48).foe('chatterskull', 35, 73).foe('shroud', 12, 50); K.sentry('bonepillar', 7, 48);
  },
  // The Song School: desks and copes, and the first of the choir that never left: one chorister, alone.
  chapel_1a(r, K) {
    r.plateHand = { '0,0': [S(13), S(33, 2, 1)] };   // no bell among the copes and desks
    C(K, 'tumbling_block_marble', 'fan_vault_cones'); K.air(1, 2, 38, 22).solid(1, 2, 8, 8); trap(r, 17);
    K.up(26, 22, 6).plat(32, 38, 16, 'loft_deck_angels');   // the singers' loft over the east door, and the chorister on it
    K.wall('lily_limestone', 0, 0, 39, 24).band('sacristy_presses', 1, 38, 23, { dim: 0.42 });
    K.prop('choir_desk', 8, 23).prop('choir_desk', 12, 23).prop('music_stand', 22, 23).prop('cope_stand', 34, 23).prop('saints_diptych', 14, 18).prop('music_stand', 35, 16).prop('spilled_hymnals', 20, 23).hang('pendant_boss', 22, 2);
    K.candles(23, 5, 35);
    K.foe('chorister', 34, 10);
  },
  // The Organ Stair: three flights down beside the great organ to the nave's west door. An eagle lectern walks its floor.
  chapel_1b(r, K) {
    C(K, 'tumbling_block_marble', 'angel_roof_panels'); K.air(1, 2, 38, 47);
    K.solid(1, 10, 22, 11); vice(K, 17, 10);
    K.down(23, 10, 13).solid(20, 23, 38, 24).up(8, 34, 12).solid(1, 35, 9, 36);
    K.up(8, 47, 6).plat(14, 17, 42).down(10, 35, 7); r.stairLands = [[14, 17, 42]];   // the lowest stair turns short of the organ case
    K.wall('tooled_ashlar', 0, 0, 39, 49).band('organ_loft', 1, 38, 48, { dim: 0.45 }).band('lily_diaper', 20, 38, 23, { dim: 0.5 });
    K.prop('bgobj/organ_case', 28, 48, { dim: 0.14 }).prop('organ_bellows', 6, 48).prop('pipe_rack', 34, 23).prop('music_stand', 28, 23).prop('pitch_torch', 3, 30).prop('pitch_torch', 36, 18).prop('oak_steps', 4, 35);
    K.candles(48, 3); K.candles(23, 24);
    K.ent('chest', 3, 10, { item: 'gold', id: r.id });   // the dead end west of the vice pays
    K.foe('lectern', 18, 48);
  },
  // The Charnel Shaft: the crypt's own well, and no stair in it: ossuary shelves standing out of either wall, each a
  // drop below the last, and one flight at the bottom to the abbess's door. Shades drift in the well of it.
  chapel_1c(r, K) {
    r.plateHand = { '0,1': [], '0,2': [] };   // no pier up through a shelf
    C(K, 'wax_splashed_flags', 'leaking_vault', 'salt_bloom_stone'); K.air(1, 2, 38, 72);
    K.solid(20, 23, 38, 24).solid(1, 23, 7, 23);
    for (const y of [29, 41, 53]) K.solid(1, y, 16, y + 1);   // west shelves
    for (const y of [35, 47, 59]) K.solid(20, y, 38, y + 1);  // east shelves: six rows between one and the next, a three-tile well between their ends
    // Two tomb canopies interrupt the long series of Raven jumps.
    // Leave the upper and lower crossings open for the full arc.
    K.plat(17, 19, 50, 'angel_brackets').plat(17, 19, 38, 'hood_mould_ledge');
    K.prop('lily_urn', 5, 53).prop('lily_urn', 23, 35);
    K.up(6, 72, 14);
    K.wall('salt_bloom_stone', 0, 0, 39, 74).band('tomb_recesses', 1, 38, 73, { dim: 0.45 }).band('candle_stands', 20, 38, 23, { dim: 0.48 });
    for (const y of [35, 47, 59]) K.band('crypt_arches', 20, 38, y, { dim: 0.5, dx: y * 3 });
    for (const y of [41, 53]) K.band('tomb_recesses', 1, 16, y, { dim: 0.5, dx: y * 5 });
    K.prop('chest_tomb', 30, 73).prop('grave_cross', 34, 73).prop('mourner_statue', 32, 35).prop('broken_saint', 6, 41).prop('veiled_cross', 34, 18).prop('hand_bier', 30, 47).prop('pitch_torch', 36, 68).prop('pitch_torch', 3, 36).prop('pitch_torch', 36, 30).prop('extras/web_b', 36, 5).prop('extras/salt_bloom', 10, 50);
    K.candles(73, 32); K.candles(41, 3); K.candles(23, 24); K.candles(47, 36); K.candles(59, 34);
    K.foe('ossuarch', 29, 47);
    K.foe('shade', 9, 38).foe('shade', 30, 56).foe('chatterskull', 12, 53);
  },
  // The Ossuary Chantry: a dead end under the aisle with a chantry altar and something worth taking from it. It is kept.
  chapel_1d(r, K) {
    r.plateHand = { '0,0': [S(32, 2, 1)], '0,1': [] };   // nothing across the chantry altar
    C(K, 'effigy_slabs', 'blue_star_vault'); K.air(1, 2, 38, 47);
    K.solid(1, 23, 25, 24); vice(K, 17, 23); K.down(26, 23, 12).solid(34, 35, 38, 36).up(21, 47, 13);   // (the reredos breaks at a post each side of the flight up to the relic cabinet; the chantries stop at the vice)
    K.wall('lily_limestone', 0, 0, 39, 49).band('reredos_tiers', 1, 20, 48, { dim: 0.45, dx: 8 }).band('reredos_tiers', 34, 38, 48, { dim: 0.45, dx: 4 }).band('chantry_bays', 1, 16, 23, { dim: 0.48 });
    K.prop('large/chantry_altar', 10, 48).prop('kneeling_angel', 18, 48).prop('relic_cabinet', 30, 43).prop('extras/votive_stand', 24, 48).prop('lily_urn', 4, 23).prop('pitch_torch', 36, 30);
    K.candles(48, 4, 30); K.candles(23, 10);
    K.ent('chest', 34, 48, { item: 'arms', id: r.id });
    K.foe('flagellant', 12, 48);
    r.scen = { type: 'ambush', title: 'THE CHANTRY IS KEPT', text: 'THE WAY UP IS SHUT. SLAY ITS KEEPERS.', waves: [[at('flagellant', 8, 48), at('flagellant', 30, 48)], [at('cultist', 6, 48), at('flagellant', 20, 48), at('flagellant', 32, 48)]] };
  },
  // The Nave: the great hall of the chapel, two storeys and three screens long. A gallery over each aisle door, flights
  // down from both to the rood loft across the middle, and from its ends to the floor before the high altar. The first
  // time he stands in it the dead come to their mass.
  chapel_1e(r, K) {
    r.plateHand = { '2,1': [] };   // no bells over the pulpit: the bells are the tower's
    C(K, 'tumbling_block_marble', 'lierne_star_vault'); K.air(1, 2, 118, 47);
    K.solid(1, 23, 30, 24).solid(90, 23, 118, 24); vice(K, 17, 23); vice(K, 97, 23);   // (the saints' lights stop at a shaft short of each vice's flights)
    K.down(31, 23, 13).up(77, 35, 13).solid(40, 36, 80, 37).up(28, 47, 12).down(81, 36, 12);
    K.wall('tooled_ashlar', 0, 0, 119, 49).band('nave_elevation', 1, 118, 48, { dim: 0.4 }).band('saints_clerestory', 1, 16, 23, { dim: 0.45 }).band('saints_clerestory', 103, 118, 23, { dim: 0.45, dx: 256 }).band('apse_glass', 31, 46, 22, { dim: 0.5 }).band('apse_glass', 74, 89, 22, { dim: 0.5, dx: 100 });
    K.prop('bgobj/west_rose', 60, 23, { dim: 0.22 }).prop('large/high_altar', 60, 48).prop('bgobj/rood_beam', 60, 36, { dim: 0.2 }).prop('large/rood_screen', 60, 36, { dim: 0.1 }).prop('large/pulpit_stair', 100, 48, { dim: 0.1 }).prop('large/royal_pew', 16, 48, { dim: 0.1 })
      .prop('nave_pew', 6, 48).prop('nave_pew', 26, 48).prop('nave_pew', 92, 48).prop('nave_pew', 110, 48).prop('extras/col_cluster', 38, 48).prop('extras/col_cluster', 82, 48).prop('seven_branch', 50, 48).prop('seven_branch', 70, 48, { flip: true })
      .prop('paschal_stand', 44, 36).prop('paschal_stand', 76, 36).prop('lily_urn', 4, 23).prop('lily_urn', 115, 23).prop('communion_rail', 54, 48).prop('communion_rail', 66, 48, { flip: true });
    for (const x of [10, 34, 60, 86, 110]) K.hang('oil_cup_chain', x, 2);
    K.candles(48, 12, 34, 86, 106); K.candles(23, 8, 26, 94, 112); K.candles(36, 52, 68);
    K.foe('cultist', 60, 36).foe('chorister', 40, 14).foe('chorister', 80, 14).foe('candelabrum', 58, 48);
    r.scen = { type: 'vigil', title: 'THE MASS OF THE DEAD', text: 'THE DOORS ARE SEALED. STAND UNTIL THE LAST BELL.', time: 2100, pool: ['chorister', 'flagellant', 'shade', 'chorister'], points: [P(10, 48), P(60, 30), P(108, 48), P(40, 14), P(80, 14), P(60, 48)], max: 5, every: 75 };
  },
  // The Sacristy: vestment presses and plate, the vice to the leads. The first cultist, reading aloud, alone.
  chapel_1f(r, K) {
    r.plateHand = { '0,0': [S(13)] };
    C(K, 'tumbling_block_marble', 'fan_vault_cones'); K.air(1, 2, 38, 22).solid(1, 2, 9, 7); vice(K, 17, 23);
    K.wall('lily_limestone', 0, 0, 39, 24).band('sacristy_presses', 1, 38, 23, { dim: 0.42, dx: 130 });
    K.prop('vestment_press', 8, 23).prop('credence_table', 30, 23).prop('chandler_rack', 35, 23).prop('relic_cabinet', 12, 18).prop('extras/wax_drip', 30, 17).hang('pyx_canopy', 30, 2);
    K.candles(23, 4, 27);
    K.foe('cultist', 29, 23);
  },
  // The Tower Foot: the base of the bell tower, a font to the east. A pillar of bones stands watch over the vice.
  chapel_1g(r, K) {
    r.stairKeep = [[6, 16, 10, 22]];   // the stair up keeps off the bell on its casting bed
    C(K, 'tumbling_block_marble', 'bell_loft_joists'); K.air(1, 2, 38, 22).solid(30, 2, 38, 9).solid(28, 21, 30, 22).solid(7, 21, 9, 22).solid(34, 21, 35, 22); vice(K, 17, 23);   // the pillar's plinth, and a block of cover before each door
    K.wall('tooled_ashlar', 0, 0, 39, 24).band('bell_loft', 1, 38, 23, { dim: 0.45 });
    K.prop('bell_cast', 8, 21).prop('fallen_clapper', 12, 23).prop('rope_cleat', 6, 17).prop('bell_clock', 35.5, 23);
    K.candles(23, 4, 32);
    K.sentry('bonepillar', 29, 21);
  },
  // The North Porch: over the nave's west vice. Penitent and chorister together, the first pair.
  chapel_1h(r, K) {
    r.plateHand = { '0,0': [] };   // the hatchments are this wall's heraldry
    C(K); K.air(1, 2, 38, 22).solid(1, 2, 7, 8).solid(32, 2, 38, 8); trap(r, 17);
    K.wall('tooled_ashlar', 0, 0, 39, 24).band('hatchment_wall', 1, 38, 23, { dim: 0.42 });
    K.prop('stone_sedile', 8, 23).prop('extras/col_spiral', 13, 23).prop('extras/col_spiral', 27, 23).hang('hung_cross', 30, 2);
    K.candles(23, 5, 35);
    K.foe('flagellant', 12, 23).foe('chorister', 28, 15);
  },
  // The Leads: the chapel roofs under the whole sky, two pitched roofs between the pinnacles. Stone things perch here,
  // and wake the first time he walks among them.
  chapel_1i(r, K) {
    K.skin('tooled_ashlar', 'tumbling_block_marble', null, 2, 0.24).tone(0.7, undefined, true); K.air(1, 0, 158, 22);
    K.up(22, 22, 5, 22).solid(27, 18, 32, 22).down(33, 18, 5, 22).up(112, 22, 6, 22).solid(118, 17, 124, 22).down(125, 17, 6, 22).solid(1, 19, 8, 22).up(64, 22, 4, 22).solid(68, 19, 77, 22).solid(84, 19, 93, 22).down(94, 19, 4, 22);   // the middle roof a flat parapet walk, a flying buttress to hop between its halves
    K.plat(78, 83, 19, 'open_arcade_gallery').plat(140, 144, 19, 'raven_cornice').plat(146, 150, 15, 'raven_cornice'); trap(r, 57, 'leaded_roof_walk'); trap(r, 97, 'leaded_roof_walk');
    K.par('pinnacle_forest', 0.06, 96, { dim: 0.1 }).par('twin_belfries', 0.14, 60, { dim: 0.1, ground: '#0d0b18' }).par('gargoyle_parapet', 0.5, 20, { dim: 0.3, ground: '#0d0b18' });
    K.wall('tooled_ashlar', 138, 8, 159, 24);
    K.prop('bgobj/high_cross', 30, 18, { dim: 0.15 }).prop('bgobj/lantern_of_dead', 121, 17, { dim: 0.15 }).prop('raven_perch', 4, 19).prop('yard_lantern', 61, 23).prop('yard_lantern', 104, 23).prop('extras/feather', 50, 23).prop('extras/raven_drop', 90, 23)
      .prop('fire_buckets', 136, 23).prop('extras/rail_post', 10, 23).prop('extras/rail_post', 20, 23);
    K.candles(23, 14, 44, 70, 134);
    K.ent('chest', 5, 19, { item: 'gold', id: r.id }).ent('chest', 148, 15, { item: 'arms', id: r.id });
    K.sentry('gargoyle', 88, 19).sentry('grotesque', 29, 18);
    r.scen = { type: 'ambush', title: 'THE LEADS WAKE', text: 'THE ROOF HATCHES SLAM. BREAK WHAT STIRS ON THE PARAPETS.', waves: [[at('cherub', 40, 12), at('cherub', 100, 12), at('flitter', 70, 10)], [at('gargoyle', 121, 14, { elite: true }), at('flitter', 60, 12), at('flitter', 90, 12)]] };
  },
  // The Lady Chapel: a saint's shrine and the vice to the triforium. Candelabrum and lectern, the furniture that walks.
  chapel_1j(r, K) {
    r.plateHand = { '0,0': [S(12, 2, 1)] };   // no pier behind the shrine
    r.stairKeep = [[24, 11, 36, 24]];   // the stair up keeps off the saint's shrine
    C(K, 'lily_grille_flags', 'blue_star_vault'); K.air(1, 2, 38, 22).solid(1, 2, 8, 7); vice(K, 17, 23);
    K.wall('lily_limestone', 0, 0, 39, 24).band('apse_glass', 1, 38, 23, { dim: 0.4 });
    K.prop('large/saint_shrine', 30, 23).prop('kneeling_angel', 8, 23).prop('extras/votive_stand', 12, 23).prop('extras/petals_drift', 26, 23).hang('sanctuary_lamp', 30, 2);
    K.candles(23, 5, 36);
    K.foe('candelabrum', 14, 23).foe('lectern', 27, 23);
  },
  // The Abbess's Crypt: the end of the charnel stair, her tomb under a low vault. A ward burns on its tapers.
  chapel_1k(r, K) {
    r.plateHand = { '0,0': [], '0,1': [] };   // no bells before her tomb
    C(K, 'effigy_slabs', 'leaking_vault', 'salt_bloom_stone'); K.air(1, 28, 38, 47).air(10, 18, 30, 27).plat(4, 8, 42, 'tomb_chest_weepers').solid(1, 36, 3, 47);
    K.wall('salt_bloom_stone', 0, 0, 39, 49).band('tomb_recesses', 1, 38, 48, { dim: 0.45 });
    K.prop('large/abbess_tomb', 20, 48).prop('bgobj/canopied_tomb', 20, 48, { dim: 0.25 }).prop('mourner_statue', 32, 48).prop('grave_cross', 12, 48).prop('tenebrae_hearse', 28, 48).prop('extras/web_a', 12, 20).prop('extras/salt_bloom', 34, 40).hang('hung_cross', 20, 18).hang('sanctuary_lamp', 14, 18).hang('sanctuary_lamp', 26, 18);
    K.candles(48, 8, 14, 26, 31, 36);
    K.ent('chest', 2, 36, { item: 'arms', id: r.id });
    K.foe('chatterskull', 12, 48).foe('shade', 20, 34);
    r.scen = { type: 'snuff', title: 'TENEBRAE', text: 'A WARD BURNS ON THE CRYPT TAPERS. PUT OUT EVERY ONE.', pool: ['chatterskull', 'shade'], points: [P(6, 48), P(34, 48), P(20, 30)], max: 3, every: 110 };
  },
  // The Bell Tower: four flights up three storeys past the frames, a beam hung on chains to the east door at the top.
  // Gorgon heads cross the flights; a bell-head tolls among the bells.
  chapel_1l(r, K) {
    r.plateHand = { '0,1': [S(7.5, 27)], '0,2': [S(9, 52.5)] };   // a standard on the clear wall of each storey, none behind a bell frame
    C(K, 'tumbling_block_marble', 'bell_loft_joists'); K.air(1, 2, 38, 72);
    K.up(10, 72, 12).solid(22, 61, 38, 62).down(12, 48, 13).solid(1, 48, 11, 49).up(9, 47, 12).solid(21, 36, 38, 37).down(11, 23, 13).solid(1, 23, 10, 24).solid(26, 23, 38, 24).plat(17, 21, 23, 'bell_beam_hung').pole(17.1, 2, 23, CHAIN).pole(21.4, 2, 23, CHAIN); trap(r, 17);   // the beam hangs on two chains from the bell loft's joists   // each flight starts three tiles along the floor from the head of the one under it, so no two run through each other
    K.wall('tooled_ashlar', 0, 0, 39, 74).wall('bell_louvres', 14, 4, 26, 16, 0.6).band('bell_loft', 26, 38, 23, { dim: 0.48, dx: 90 }).band('bell_loft', 1, 38, 48, { dim: 0.45 }).band('vault_springing', 1, 38, 73, { dim: 0.45 }).band('bell_loft', 24, 38, 36, { dim: 0.48, dx: 200 });
    K.prop('large/bell_frame', 31, 61, { dim: 0.1 }).prop('bgobj/great_bell', 31, 36, { dim: 0.18 }).prop('bell_cast', 6, 73).prop('bell_hoist', 34, 73).prop('bell_pull', 5, 43).prop('pitch_torch', 3, 68).prop('pitch_torch', 36, 56).prop('pitch_torch', 3, 30).prop('pitch_torch', 36, 18)
      .hang('bell_ropes', 8, 2).hang('raven_cage', 32, 2);
    K.candles(73, 10); K.candles(61, 36); K.candles(48, 5); K.candles(23, 34);
    K.foe('gorgon', 30, 66).foe('gorgon', 8, 54).foe('gorgon', 30, 42).foe('bellhead', 20, 30);
  },
  // The Abbess's Walk: the way to her. Quiet: a gangway over the stair-well to her door, the last font beside it; below,
  // the sealed way on to the Long Library.
  chapel_1m(r, K) {
    r.plateHand = { '0,0': [], '0,1': [] };   // the doom wall and the angel stand alone
    C(K, 'tumbling_block_marble', 'fan_vault_cones'); K.air(1, 2, 38, 47);
    K.solid(1, 23, 11, 24).solid(25, 23, 38, 24).plat(13, 24, 23, 'iron_lily_gangway').down(12, 23, 13).solid(22, 36, 38, 37).up(10, 47, 12);   // the gangway runs unbroken to her door: the quiet walk has no hops, the stair is taken by DOWN + jump   // the lower flight comes up three tiles short of the upper one's foot
    K.wall('lily_limestone', 0, 0, 39, 49).band('doom_wall', 1, 38, 23, { dim: 0.45 }).band('choir_stalls', 1, 38, 48, { dim: 0.48 });
    K.prop('bgobj/weeping_angel', 6, 23, { dim: 0.12 }).prop('lily_urn', 35, 23).prop('veiled_cross', 28, 18).prop('mourner_statue', 4, 48).prop('funeral_bier', 30, 48).prop('pitch_torch', 3, 43).prop('extras/petals_drift', 32, 23);
    K.candles(23, 28, 36); K.candles(48, 8, 34);
    K.ent('save', 31, 23, { id: r.id });
  },
  // The Clerestory Turret: a newel stair in the open between the triforium's floor and the lady chapel's, over the
  // nave's east vice. A winding sheet hangs in its vault.
  chapel_1n(r, K) {
    r.plateHand = { '0,1': [S(13, 26, 1)] };
    C(K, 'tumbling_block_marble', 'angel_roof_panels'); K.air(1, 2, 38, 47);
    K.solid(1, 23, 24, 24); trap(r, 17);
    K.wall('stair_bell_tower', 27, 25, 32, 47, 0.68, 1).wall('lily_limestone', 26, 25, 26, 47, 0.4, 1).wall('lily_limestone', 33, 25, 33, 47, 0.4, 1).wall('lily_limestone', 29, 25, 30, 47, 0.5, 1);
    for (const [y, rt] of [[44, 1], [40, 0], [36, 1], [32, 0], [28, 1]]) K.plat(rt ? 30 : 27, rt ? 32 : 29, y, TREAD);
    K.wall('tooled_ashlar', 0, 0, 39, 49).band('raven_clerestory', 1, 38, 48, { dim: 0.45 }).band('oculi_wall', 1, 38, 23, { dim: 0.48 });
    K.prop('monk_saint', 35, 48).prop('stone_sedile', 6, 23).prop('saint_niche', 12, 18).prop('pitch_torch', 36, 43).prop('pitch_torch', 3, 43).prop('extras/web_c', 36, 4);
    K.candles(48, 8); K.candles(23, 10);
    K.foe('shroud', 12, 26).foe('ossuarch', 12, 48);   // the vault's dead keeper, under the lancets
  },
  // The Triforium: the gallery walk over the lady chapel, the far wayring at its west end. Choristers, and a portrait
  // that watches.
  chapel_1o(r, K) {
    r.plateHand = { '0,0': [] };   // no bell before the portrait that watches; the east half keeps its piers, which break the run of lancets
    C(K, 'tumbling_block_marble', 'fan_vault_cones'); K.air(1, 2, 78, 22).up(24, 22, 2, 22).solid(26, 21, 40, 22).down(41, 21, 2, 22); trap(r, 57);
    K.wall('tooled_ashlar', 0, 0, 79, 24).band('raven_clerestory', 1, 78, 23, { dim: 0.42 });
    K.prop('stone_sedile', 33, 21).prop('extras/col_banded', 22, 23).prop('extras/col_banded', 46, 23).prop('hatchment', 12, 18).prop('achievements', 68, 17).prop('broken_saint', 70, 23).prop('glass_shards', 50, 23).hang('pennant_swag', 12, 2).hang('pennant_swag', 68, 2);
    K.candles(23, 6, 48, 74); K.candles(21, 28);
    K.foe('chorister', 30, 14).foe('chorister', 66, 15); K.sentry('portrait', 16, 17);
    K.foe('rimehowl', 13, 23);
  },
};
// the plan's own small rooms, in the chapel's stone and glass
const DRESS = {
  save: (K) => C(K, 'lily_grille_flags', 'blue_star_vault').wall('lily_limestone', 0, 0, 39, 24).band('candle_stands', 1, 38, 23, { dim: 0.45 }),
  warp: (K) => C(K, 'tumbling_block_marble', 'blue_star_vault').wall('tooled_ashlar', 0, 0, 39, 24).band('crypt_arches', 1, 38, 23, { dim: 0.5 }),
  relic: (K) => C(K, 'lily_grille_flags', 'lierne_star_vault').wall('lily_limestone', 0, 0, 39, 24).band('reredos_tiers', 1, 38, 23, { dim: 0.42 }).prop('extras/col_spiral', 8, 23).prop('extras/col_spiral', 31, 23),
  secret: (K) => C(K, 'wax_splashed_flags', 'leaking_vault', 'salt_bloom_stone').wall('salt_bloom_stone', 0, 0, 39, 24).band('tomb_recesses', 1, 38, 23, { dim: 0.5 }).prop('extras/web_a', 3, 6).prop('broken_saint', 30, 23),
  vest: (K) => C(K, 'wax_splashed_flags', 'leaking_vault', 'salt_bloom_stone').wall('salt_bloom_stone', 0, 0, K.W - 1, K.H - 1).band('crypt_arches', 1, K.W - 2, 23, { dim: 0.5 }),
  boss: (K) => C(K, 'tumbling_block_marble', 'lierne_star_vault').wall('tooled_ashlar', 0, 0, K.W - 1, K.H - 1, 0.74).band('apse_glass', 1, K.W - 2, K.H - 2, { dim: 0.42 }).band('mosaic_apse', 1, K.W - 2, K.H - 18, { dim: 0.64 }).platKind('angel_brackets')
    .prop('extras/col_cluster', 5, K.H - 2).prop('extras/col_cluster', K.W - 5, K.H - 2, { flip: true }).prop('extras/candelabrum', 7, K.H - 2).prop('extras/candelabrum', K.W - 7, K.H - 2),
};

export function buildChapel(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  // the plan's own rooms: the hung bells are kept for the tower (the Tower Foot, the Ringers' Stair, the Bell Tower): a
  // font or a wayring keeps one standard, the bone vaults and the relic's reredos stand alone, and no bell hangs over
  // the Abbess's west tribune
  const HAND = { chapel_1q: { '0,0': [] }, chapel_aw: { '0,0': [S(20)] }, chapel_ay: { '0,0': [S(20, 2, 1)] }, chapel_b0: { '0,0': [] }, chapel_b1: { '0,0': [] }, chapel_b2: { '0,0': [] }, chapel_ac: { '1,0': [] }, chapel_1p: { '0,1': [] } };
  if (HAND[r.id]) r.plateHand = HAND[r.id];
  buildRoom(r);
  const clear = (x0, x1) => { for (let y = 2; y < r.h - 2; y++) for (let x = x0; x <= x1; x++) if (r.g[y * r.w + x] === T.PLAT) r.g[y * r.w + x] = T.AIR; };
  // the Abbess's own ground: one tribune gallery a side on its brackets, the apse wall above left to the glass
  if (!alternate && r.kind === 'boss') { clear(1, r.w - 2); r.plat(1, 12, r.h - 9); r.plat(r.w - 13, r.w - 2, r.h - 9); r.ents = r.ents.filter((e) => e.type !== 'candle' || r.at(Math.floor(e.x / TILE), Math.round(e.y / TILE)) !== T.AIR); }   // and no candle left standing on a shelf that is gone
  const K = kit(r); if (r.id === 'chapel_ac') { clear(10, 30); vice(K, 17, 23); }   // the gaol passage's hatch gets the chapel's newel stair, not a ladder of planks
  if (DRESS[r.kind]) DRESS[r.kind](K);
}
// The chapel's own changes to the castle's plan: three doors between rooms that stand wall to wall. The clerestory
// turret opens onto the bell tower's middle landing (the triforium is a second road to the Abbess); the crypt stair and
// the charnel shaft meet at their feet (down the stair, up the shelves); the kept chantry lets out onto the organ floor.
export function planChapel({ join }) {
  join('chapel_1n', 30, 0, 'chapel_1l', 31, 0);
  join('chapel_19', 25, 3, 'chapel_1c', 24, 3);
  join('chapel_1d', 26, 2, 'chapel_1b', 27, 2);
}
