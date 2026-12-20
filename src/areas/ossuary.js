// The Ossuary Catacombs, room by room: the castle's dead, under the Long Library. He comes into it by FALLING (the Grave
// Dive breaks the Library's cracked floor), so the wing is read from the top down: high galleries cut by pick into the
// tufa, a crossing of arcosolia that is its hub, the lucernarium (a light shaft with the stair winding down it) to the
// deep, where the tufa gives way to the monks' walling of bone, and the bone chapel before the Colossus's pit. The dive
// is its verb: a rotten slab in a gallery's floor is broken through to what lies under it, and what lies under it is
// shown first. Its ways up are stairs cut in the rock, dog-legs round the light shaft, and under every vault hatch the
// fossors' winders (src/stairs.js makes a newel stair of them). Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
// Art: docs/OSSUARY_ART.md (assets/ossuary/). The dead claw up only where the floor is earth (the formae, the bone meal).
import { TILE, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, GATES } from '../castle.js';
import { kit } from '../areakit.js';

const TREAD = 'osp_tufa_shelf', LIP = 'osp_pilgrim_landing';
const TUFA = ['#a47a48', '#7d5a3e', '#5a3d32', '#3a262a', '#231720'], IVORY = ['#aa9670', '#7d6b4d', '#514333', '#321c30', '#201224'];
const CHAIN = ['#2a1a1c', '#7d5a3e', '#2a1a1c'];
// the two stones of the wing: the tufa of the upper galleries, the bone walling of the deep
const Tu = (K, floor = 'os_floor_channel', ceil = 'os_ceil_barrel', fill = 'os_tufa_pick') => K.skin(fill, floor, ceil, 2, 0.3).fog('#0c0810').tone(0.6, TUFA);
const Bo = (K, floor = 'os_floor_knuckles', ceil = 'os_ceil_bone_coffers', fill = 'os_bone_ends') => K.skin(fill, floor, ceil, 2, 0.34).fog('#0a0710').tone(0.64, IVORY);
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); if (r.after) { r.after(); delete r.after; } };
// kit(r), with the back wall laid in strips five tiles wide: this rock is cut by pick, or walled with the dead, never built
// (src/craft.js lays ashlar courses over any broader wall of a hand-built room)
const kitOf = (r) => { const K = kit(r), wall = K.wall; K.wall = (k, x0 = 0, y0 = 0, x1 = r.w - 1, y1 = r.h - 1, dim, z) => { for (let x = x0; x <= x1; x += 5) wall(k, x, y0, Math.min(x1, x + 4), y1, dim, z); return K; }; return K; };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'osp_shoring_deck') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
// A rotten slab: six tiles of floor the Grave Dive breaks for good (src/enemies.js plungeLand; one to a room). Laid once
// the room's ways are cut, so that the one over a hatch takes the place of its trap.
const slab = (r, x0, y0) => { r.after = () => { r.solid(x0, y0, x0 + 5, y0 + 1); for (let y = y0; y <= y0 + 1; y++) for (let x = x0; x <= x0 + 5; x++) r.bm[y * r.w + x] = 4; r.crack = { x0, y0, x1: x0 + 5, y1: y0 + 1 }; }; };
// the fossors' winders under a vault hatch (six wide from hx), from the floor of row `from`: src/stairs.js rebuilds them
// as a newel stair in the same well; the lip in the hatch's mouth is where it lands
function vice(K, hx, from) {
  let y = 6, right = true; const rows = []; while (y < from - 3) { rows.push([y, right]); y += 4; right = !right; }
  const low = rows[rows.length - 1][0]; if (from - low > 4) K.solid(hx + 1, low + 4, hx + 6, from - 1);
  for (const [q, rt] of rows) K.plat(rt ? hx + 4 : hx + 1, rt ? hx + 6 : hx + 3, q, TREAD);
  K.plat(hx, hx + 1, 2, LIP);
}
// a lamp in its niche, four rows over the floor of row f (its flame some 80 px up: no candle of the game's)
const lamps = (K, f, ...xs) => { for (const x of xs) K.prop('sw_bone_niche', x, f - 3); return K; };
const arms = (K, f, ...xs) => { for (const x of xs) K.prop('sw_lamp_arm', x, f - 3); return K; };

const ROOM = {
  // ARRIVE. The Fossors' Landing: the first gallery past the fall, the diggers' tools where they left them. The trap at
  // his feet is the stair down to the Crossing; the gallery runs on east. One Pitcher on the spoil bank at its far end:
  // the wing's first foe, alone, with the length of the room to read its throw.
  ossuary_3i(r, K) {
    Tu(K, 'os_floor_cut_lifts', 'os_ceil_smoke'); K.air(1, 2, 38, 22).solid(1, 2, 12, 8).solid(13, 2, 17, 4).solid(34, 2, 38, 9);
    K.up(18, 22, 2, 22).solid(20, 21, 31, 22).down(32, 21, 2, 22); trap(r, 5);
    K.wall('os_tufa_pick').wall('os_loculi_tiers', 13, 5, 33, 20, 0.62).band('par_shored_gallery', 1, 12, 23, { dim: 0.5 });
    K.prop('large/lg_spoil_cart', 25, 21, { dim: 0.1 }).prop('sf_pick_basket', 15, 23).prop('sf_tile_stack', 35, 23).prop('sf_mortar_tub', 12, 23).prop('extras/ex_pilgrim_marks', 30, 13).prop('extras/ex_tufa_crumble', 17, 23).hang('sc_fossor_beam', 22, 2).hang('sc_spoil_bucket', 8, 9);
    lamps(K, 23, 14); arms(K, 21, 30);
    K.candles(23, 13, 34);
    K.foe('bonelobber', 28, 21); r.debut = 'bonelobber';
  },
  // TEACH THE VERB. The Rotten Gallery: the vault has come down on it and the floor is going the same way. The slabs
  // in the middle of it are cracked through: a plunge breaks them, and he falls onto the sarcophagus shelf high in the
  // Crossing below (which no stair reaches). A Ribcage Cur noses in the fall at the far end: the first, alone.
  ossuary_3k(r, K) {
    Tu(K, 'os_floor_fall', 'os_ceil_barrel'); K.air(1, 2, 38, 22).solid(1, 2, 5, 7).solid(28, 2, 38, 9).solid(12, 2, 14, 3).solid(23, 2, 27, 5);
    K.up(6, 22, 2, 22).solid(8, 21, 11, 22).down(12, 21, 2, 22); slab(r, 17, 23);
    K.wall('os_tufa_pick_b', 0, 0, 39, 24).wall('os_spoil_fall', 6, 10, 14, 22, 0.62).band('par_collapsed', 4, 35, 23, { dim: 0.5 });
    K.prop('sf_tufa_fall', 9, 21).prop('sx_tufa_fall', 26, 23).prop('sf_loculus_slabs', 31, 23).prop('sx_slab_broken', 14.5, 23).prop('extras/ex_timber_shore', 33, 23, { dim: 0.15 }).prop('extras/ex_root_crack', 20, 8).hang('sc_root_crack', 16, 2);
    arms(K, 23, 6);
    K.candles(23, 25);
    K.foe('bonehound', 30, 23).foe('chatterskull', 9, 21); r.debut = 'bonehound';   // (a skull he knows on the fall by the door: the cur has the far end to itself)
  },
  // HUB (vertical). The Wayring Stair: four doors at two heights round a shelf of the living rock. A flight comes down
  // from each of the high doors (the Rotten Gallery's, the Aqueduct grate's) to meet on the shelf; the stair goes on
  // down by the east wall to the Crossing's door and the wayring's. Corpse candles drift in its well: the first, alone.
  ossuary_3x(r, K) {
    Tu(K, 'os_floor_channel', 'os_ceil_lucernarium'); K.air(1, 2, 38, 47);
    K.solid(1, 23, 9, 24).solid(30, 23, 38, 24);
    K.down(10, 23, 8).up(22, 30, 8).plat(18, 21, 31, TREAD);
    K.down(22, 31, 9).solid(31, 40, 38, 41).up(23, 47, 8);
    K.wall('os_tufa_pick', 0, 0, 39, 49).wall('os_lamp_niches', 10, 2, 29, 20, 0.66).band('par_stair_gallery', 1, 38, 48, { dim: 0.5 });
    K.prop('extras/ex_tufa_pillar', 19.5, 48, { dim: 0.2 }).prop('sw_hand_rope', 14, 22).prop('sw_hand_rope', 27, 36).prop('sf_lamp_steps', 8, 48).prop('sf_oil_jar', 14, 48).prop('sf_amphora_rack', 34, 40).prop('extras/ex_soot_licks', 5, 14).prop('extras/ex_lime_seep', 36, 12)
      .hang('extras/ex_lucernarium_mouth', 20, 2).hang('sc_smoke_bell', 5, 2).hang('sc_smoke_bell', 34, 2);
    lamps(K, 48, 5, 30); arms(K, 23, 4, 34);
    K.candles(48, 18); K.candles(40, 36);
    K.foe('corpsecandle', 28, 14).foe('corpsecandle', 12, 40).foe('duskbat', 20, 2).foe('duskbat', 34, 42).foe('duskbat', 6, 25).foe('duskbat', 33, 25); r.debut = 'corpsecandle';   // bats he knows under the landings; the candles have the open well
  },
  // HUB, SET PIECE. The Crossing of Arcosolia: two storeys where four galleries meet, the three-tier front of painted
  // tombs on its podium in the middle. A gallery at either end, a flight from each down onto the podium, a flight from
  // the podium down to the floor: every way through the upper wing crosses it. West above, the Long Gallery (the lord's
  // way) and the winders up to the Landing; west below, the lucernarium; east, the Wayring Stair and the font. High
  // over the east gallery a sarcophagus shelf with a chest: seen from everywhere, reached only through the Rotten
  // Gallery's floor. Knitbones keep the podium, a Pitcher the east gallery.
  ossuary_3j(r, K) {
    Tu(K, 'os_floor_signinum', 'os_ceil_ribbed'); K.air(1, 2, 78, 47);
    K.solid(1, 23, 16, 24).solid(63, 23, 78, 24).solid(30, 36, 49, 47);
    K.down(17, 23, 13).up(50, 35, 13).up(18, 47, 12).down(50, 36, 12);
    vice(K, 5, 23);
    K.plat(55, 64, 11, 'osp_sarcophagus_row');
    K.par('par_deep_galleries', 0.4, 60, { dim: 0.35 });
    K.wall('os_tufa_pick', 0, 0, 26, 49).wall('os_tufa_pick', 53, 0, 79, 49).wall('os_arcosolium_run', 27, 30, 52, 49, 0.62).wall('os_loculi_tiers', 1, 25, 16, 44, 0.64).wall('os_loculi_tiers', 63, 25, 78, 44, 0.64)
      .band('par_crossing', 1, 26, 23, { dim: 0.5 }).band('par_crossing', 53, 78, 23, { dim: 0.5, dx: 200 }).band('par_sil_arches', 27, 52, 22, { dim: 0.35 });
    K.prop('bgobj/osb_arcosolium_chapel', 39.5, 36, { dim: 0.08 }).prop('extras/ex_fresco_pier', 28, 48).prop('extras/ex_fresco_pier', 51, 48).prop('extras/ex_tufa_pillar', 22, 48, { dim: 0.25 }).prop('extras/ex_tufa_pillar', 57, 48, { dim: 0.25 })
      .prop('sf_prie_dieu', 34, 36).prop('sf_votive_table', 45, 36).prop('sf_lamp_tree', 31, 36).prop('sf_lamp_tree', 48, 36).prop('sf_pilgrim_rest', 12, 48).prop('sf_situla_stand', 68, 48).prop('sf_bone_bench', 8, 48).prop('sf_step_ladder', 24, 48, { dim: 0.2 })
      .prop('sw_ex_votos', 14, 19).prop('sw_votive_cross', 72, 19).prop('extras/ex_tabula_ghost', 68, 14).prop('extras/ex_pilgrim_marks', 10, 40).prop('extras/ex_fresco_flake', 70, 40).prop('sx_plaster_flakes', 26, 48).prop('sx_lamp_sherds', 60, 48);
    for (const x of [24, 54]) K.hang('sc_dove_lamp', x, 2); K.hang('sc_bone_corona', 39.5, 2);
    lamps(K, 48, 5, 74); arms(K, 23, 13, 66);
    K.candles(48, 14, 66); K.candles(36, 40); K.candles(23, 75);
    K.ent('chest', 60, 11, { item: 'arms', id: r.id + ':shelf', far: true });
    K.foe('knitbones', 36, 36).foe('knitbones', 44, 36).foe('bonelobber', 67, 23).foe('chatterskull', 24, 48).foe('chatterskull', 56, 48);
    r.calm = [[52, 3, 67, 12]];
  },
  // SET PIECE, the way down. The Lucernarium: the light shaft, three storeys of it, the moon a cold thread down its
  // middle. The stair turns back five times round the light, no two flights the same length, a floor at each turn: the
  // winders' gallery (up to the Long Gallery), the shoring deck (a trap in it drops to the walled-off gallery of the
  // high secret), the mid floor, the low landing, and at its foot the doors of the deep. A Vertebral Wyrm coils in the
  // light: the first, alone.
  ossuary_3l(r, K) {
    Tu(K, 'os_floor_cut_lifts', 'os_ceil_lucernarium'); K.air(1, 2, 38, 72);
    K.solid(26, 23, 38, 24).up(22, 26, 4).solid(1, 27, 21, 28); vice(K, 3, 27);
    K.down(22, 27, 9).solid(31, 36, 33, 37).plat(34, 38, 36, 'osp_shoring_deck');
    K.up(19, 47, 12).solid(1, 48, 18, 49).solid(31, 48, 38, 49);
    K.down(19, 48, 13).solid(32, 61, 38, 62).up(20, 72, 12); trap(r, 8, 'osp_chain_lamp_gantry');
    K.par('par_sil_pillars', 0.5, 40, { dim: 0.3 });
    K.wall('os_tufa_pick', 0, 0, 12, 74).wall('os_tufa_pick', 30, 0, 39, 74).wall('os_tufa_pick_b', 13, 0, 29, 12, 0.66).wall('os_loculi_tiers', 1, 30, 12, 46, 0.64).wall('os_loculi_tiers', 30, 50, 38, 60, 0.64)
      .band('par_sil_lucernarium', 5, 36, 27, { dim: 0.18 }).band('par_sil_lucernarium', 5, 36, 48, { dim: 0.24 }).band('par_sil_lucernarium', 5, 36, 73, { dim: 0.3 });
    K.prop('sw_hand_rope', 26, 31).prop('sw_hand_rope', 24, 42).prop('sw_hand_rope', 25, 54).prop('sw_hand_rope', 26, 67).prop('sf_drip_basin', 15, 27).prop('sf_pilgrim_rest', 5, 48).prop('sf_tufa_fall', 34, 73).prop('sf_block_rollers', 6, 73)
      .prop('extras/ex_lime_seep', 3, 12).prop('extras/ex_lime_seep', 36, 30).prop('extras/ex_salt_bloom', 8, 58).prop('extras/ex_pilgrim_marks', 34, 20).prop('extras/ex_root_crack', 37, 44, { flip: true }).hang('extras/ex_lucernarium_mouth', 20.5, 2);
    lamps(K, 27, 12); lamps(K, 48, 3, 35); lamps(K, 73, 3, 36); arms(K, 23, 32); arms(K, 61, 35);
    K.candles(48, 14); K.candles(73, 28);
    K.foe('boneserpent', 14, 40).foe('boneserpent', 26, 66).foe('duskbat', 10, 29).foe('duskbat', 8, 50).foe('duskbat', 35, 63).foe('chatterskull', 6, 48).foe('chatterskull', 16, 27).foe('chatterskull', 30, 73).foe('chatterskull', 4, 73); r.debut = 'boneserpent';   // bats under the floors, skulls on them: what he knows, kept off the doors
  },
  // CORRIDOR, DEVELOP. The Long Gallery of Loculi: four bays of sealed tombs, the lord's way west. Traps in its floor go
  // down to the lucernarium, the pit stair and the gaoler's turning; a rotten slab in the third bay drops straight into
  // the chapel loft (the short way to the Colossus, once he knows it). The first Pavise Bones holds the arcosolium bank
  // alone; further west one covers a Pitcher on the pilgrims' dais. A chest on the mensa over the third bay.
  ossuary_3m(r, K) {
    Tu(K, 'os_floor_channel', 'os_ceil_barrel'); K.air(1, 2, 158, 22);
    K.solid(132, 2, 158, 6).solid(114, 2, 118, 11).solid(60, 2, 66, 9).solid(1, 2, 16, 7).solid(44, 2, 47, 12);
    K.up(93, 22, 3, 22).solid(96, 20, 111, 22).down(112, 20, 3, 22);
    K.up(28, 22, 2, 22).solid(30, 21, 41, 22).down(42, 21, 2, 22);
    K.plat(70, 76, 17, 'osp_arcosolium_lid');
    trap(r, 123); trap(r, 84); trap(r, 20); slab(r, 50, 23);
    K.wall('os_tufa_pick', 0, 0, 159, 24).wall('os_loculi_tiers', 119, 7, 158, 20, 0.62).wall('os_fresco_faded', 48, 3, 59, 20, 0.62).wall('os_fresco_faded', 17, 8, 27, 20, 0.62)
      .band('par_loculi_gallery', 67, 113, 23, { dim: 0.5 }).band('par_fresco_gallery', 17, 43, 23, { dim: 0.5 });
    K.prop('large/lg_arcosolium', 104, 20, { dim: 0.08 }).prop('large/lg_sarcophagus', 36, 21, { dim: 0.1 }).prop('bgobj/osb_pilgrim_shrine', 8, 23, { dim: 0.15 }).prop('bgobj/osb_fresco_apse', 54, 23, { dim: 0.25 })
      .prop('sf_step_ladder', 136, 23).prop('sf_tile_stack', 142, 23).prop('sf_painter_trestle', 60, 23).prop('sf_votive_table', 14, 23).prop('sf_loculus_slabs', 80, 23).prop('sf_amphora_broken', 118, 23).prop('sf_sarc_front', 68, 23)
      .prop('extras/ex_open_loculus_a', 146, 15).prop('extras/ex_open_loculus_b', 88, 14).prop('extras/ex_tabula_ghost', 126, 12).prop('extras/ex_pilgrim_marks', 22, 15).prop('extras/ex_fresco_flake', 40, 12).prop('sw_closing_slab', 78, 12).prop('sw_fenestella', 100, 12)
      .prop('sx_tile_shards', 130, 23).prop('sx_plaster_flakes', 56, 23).prop('sx_slab_broken', 47, 23);
    for (const x of [124, 90, 26]) K.hang('sc_smoke_bell', x, x === 124 ? 7 : 2);
    lamps(K, 23, 150, 116, 78, 46, 4); arms(K, 23, 98, 110, 32);
    K.candles(23, 140, 92, 64, 10); K.candles(20, 100);
    K.ent('chest', 73, 17, { item: 'gold', id: r.id });
    K.foe('boneshield', 104, 20).foe('boneshield', 47, 23).foe('bonelobber', 34, 21).foe('chatterskull', 68, 23).foe('chatterskull', 12, 23).foe('chatterskull', 138, 23).foe('chatterskull', 144, 23).foe('bonelobber', 72, 23).foe('chatterskull', 62, 23); r.debut = 'boneshield';
  },
  // REWARD (the dive's). The Pit Stair: one long flight down the side of the charnel shaft, from the winders under the
  // Long Gallery to the chapel's door. The floor at its foot is slabs over the pit, and one of them is cracked through:
  // under it, in sight, the walled-off gallery with the fossors' chest, and below that the pit itself, earth and bone,
  // where the Barrow Crawlers come up (the first of them). Nothing else goes down there: the way back is the steps
  // under the broken slab.
  ossuary_3o(r, K) {
    Bo(K, 'os_floor_bonemeal', 'os_ceil_smoke', 'os_tufa_pick'); K.air(1, 2, 38, 72);
    K.solid(1, 23, 12, 24); vice(K, 4, 23);
    K.down(13, 23, 25).solid(1, 48, 38, 49); slab(r, 10, 48);
    K.solid(1, 58, 16, 59).up(5, 57, 7).plat(12, 13, 51, LIP).down(17, 58, 15);
    K.wall('os_tufa_pick', 0, 0, 39, 49).wall('os_skull_band', 0, 50, 39, 74, 0.66).wall('os_stone_ossuaries', 13, 26, 38, 44, 0.66)
      .band('par_sil_skull_piles', 1, 38, 73, { dim: 0.3 });
    K.prop('bgobj/osb_skull_pyramid', 30, 73, { dim: 0.12 }).prop('large/lg_skull_rack', 20, 73, { dim: 0.1 }).prop('sf_bone_bin', 36, 73).prop('sf_bone_load', 10, 73).prop('sx_bone_drift', 26, 73).prop('sf_ossuary_box', 30, 48).prop('sf_bone_bench', 24, 48)
      .prop('sf_sorting_bench', 6, 23).prop('extras/ex_salt_bloom', 30, 12).prop('extras/ex_soot_licks', 36, 40).prop('sx_bone_drift', 15, 58).hang('sc_incense_burner', 26, 2).hang('sc_spoil_bucket', 34, 50);
    lamps(K, 48, 34); lamps(K, 73, 37); arms(K, 23, 10); arms(K, 48, 5); arms(K, 58, 15);
    K.candles(48, 20);
    K.ent('chest', 2, 58, { item: 'arms', id: r.id, far: true }).ent('chest', 4, 73, { item: 'gold', id: r.id + ':pit', far: true });
    K.foe('spider', 24, 2).foe('spider', 34, 2).foe('spider', 28, 50).foe('spider', 36, 50).foe('spider', 8, 60).foe('bonecrawler', 24, 73).foe('bonecrawler', 30, 73).foe('bonecrawler', 36, 73).foe('bonecrawler', 12, 73); r.debut = 'bonecrawler';   // (the room's whole count is named: nothing is hung under the slab he falls through)
    r.calm = [[1, 50, 18, 58]];
  },
  // REST, SET PIECE. The Bone Chapel: the approach to the Colossus. Nothing walks in it. The loft (the Long Gallery's
  // rotten slab drops into it; the gaoler's turning is through its west door), the tribune with the pit stair's door,
  // and under the tribune the chapel itself: the altar wall of skulls and its great chandelier, the last font before
  // the altar, the lord's door west. A trap by the stair foot goes down to the Bone Nave.
  ossuary_3t(r, K) {
    Bo(K, 'os_floor_knuckles', 'os_ceil_bone_coffers'); K.air(1, 2, 38, 72);
    K.solid(1, 23, 20, 24).down(21, 23, 13).solid(34, 36, 38, 37).up(22, 47, 12).solid(21, 48, 38, 49);
    K.up(9, 59, 12).solid(1, 60, 8, 61).down(9, 60, 13); trap(r, 12, 'osp_bone_cornice');
    K.wall('os_bone_ends', 0, 0, 39, 74).wall('os_skull_band', 1, 25, 20, 46, 0.66).wall('os_vertebra_garland', 21, 3, 38, 20, 0.66)
      .band('par_bone_nave', 1, 38, 73, { dim: 0.5 }).band('par_sil_chandeliers', 1, 38, 23, { dim: 0.3 });
    K.prop('bgobj/osb_bone_altar_wall', 28.5, 73, { dim: 0.06 }).prop('large/lg_bone_monstrance', 36.5, 73).prop('sf_prie_dieu', 24, 73).prop('sf_bone_chair', 6, 73).prop('sf_chasse_pillar', 33, 48).prop('sf_garland_stand', 28, 44).prop('sf_bell_frame', 4, 23)
      .prop('sf_register_lectern', 26, 48).prop('sf_bone_lamp', 31, 48).prop('sf_bone_lamp', 15, 23).prop('extras/ex_bone_newel', 22, 73).prop('extras/ex_bone_column', 20, 23, { dim: 0.2 }).prop('sw_bone_dial', 8, 14).prop('sw_bone_chalice', 3, 56).prop('extras/ex_skull_cornice', 6, 34).prop('extras/ex_skull_cornice', 14, 34).prop('sw_bone_dial', 10, 42).hang('sc_bone_corona', 12, 2);
    lamps(K, 73, 5); lamps(K, 60, 3); arms(K, 36, 36);
    K.candles(73, 34); K.candles(48, 29);
    K.ent('save', 30, 73, { id: r.id });
  },
  // WRONG TURN THAT PAYS. The Gaoler's Turning: the catacomb's far corner, where a door of black bars gives onto the
  // Oubliette (it wants its key: late). The rock is left standing between its two chambers; a chest lies on a loculus
  // lip in the nearer one, and a Fettered Soul has come up through the bars: the first, alone.
  ossuary_3p(r, K) {
    Tu(K, 'os_floor_seep', 'os_ceil_smoke'); K.air(1, 2, 78, 22).solid(26, 2, 34, 13).solid(1, 2, 8, 9).solid(70, 2, 78, 8);
    vice(K, 60, 23); K.plat(40, 45, 17, 'osp_loculus_lip');
    K.wall('os_tufa_pick', 0, 0, 79, 24).wall('os_lamp_niches', 35, 3, 56, 20, 0.66).band('par_lamp_corridor', 1, 25, 23, { dim: 0.5 }).band('par_sil_grate', 35, 59, 23, { dim: 0.25 });
    K.prop('sw_fenestella', 12, 16).prop('sf_drip_basin', 20, 23).prop('extras/ex_lime_seep', 30, 13, { at: 'top' }).prop('extras/ex_salt_bloom', 22, 14).prop('sw_linen_pegs', 50, 18).prop('sf_bone_bin', 54, 23).prop('sf_pilgrim_rest', 36, 23)
      .prop('extras/ex_soot_licks', 74, 12).prop('sx_lamp_sherds', 16, 23).prop('extras/ex_drag_marks', 10, 23).hang('sc_smoke_bell', 46, 2);
    lamps(K, 23, 10, 72); arms(K, 23, 38);
    K.candles(23, 24, 48);
    K.ent('chest', 43, 17, { item: 'gold', id: r.id });
    K.foe('fettered', 16, 15).foe('chatterskull', 48, 23).foe('chatterskull', 40, 23); r.debut = 'fettered';
  },
  // TWIST. The Bone Rows: at the lucernarium's foot the tufa gives way: the east half of the gallery is walled with
  // the dead, laid like cordwood. The first time he walks between the rows, they stand up.
  ossuary_3n(r, K) {
    Bo(K, 'os_floor_bonemeal', 'os_ceil_barrel', 'os_tufa_pick'); K.air(1, 2, 78, 22).solid(36, 2, 43, 7).solid(1, 2, 6, 8).solid(72, 2, 78, 8);
    K.up(24, 22, 2, 22).solid(26, 21, 33, 22).down(34, 21, 2, 22); K.up(48, 22, 3, 22).solid(51, 20, 60, 22).down(61, 20, 3, 22); trap(r, 14);
    K.wall('os_tufa_pick', 0, 0, 39, 24).wall('os_bone_ends', 40, 0, 79, 24).wall('os_bone_ends_b', 36, 8, 43, 22, 0.66).band('par_ossuary_store', 1, 35, 23, { dim: 0.5 }).band('par_bone_rows', 44, 78, 23, { dim: 0.5 });
    K.prop('sf_bone_load', 30, 21).prop('sf_sorting_bench', 55, 20).prop('sf_bone_cabinet', 66, 23).prop('sf_bone_bin', 10, 23).prop('sf_ossuary_box', 22, 23).prop('extras/ex_bone_column', 40, 23, { dim: 0.2 }).prop('extras/ex_skull_cornice', 56, 8).prop('extras/ex_skull_cornice', 68, 8)
      .prop('sx_bone_drift', 44, 23).prop('sx_bone_drift', 64, 23).prop('sw_bone_dial', 50, 12).hang('sc_bone_corona', 56, 2).hang('sc_smoke_bell', 22, 2);
    lamps(K, 23, 8, 70); arms(K, 23, 20);
    K.candles(23, 38, 46);
    K.foe('knitbones', 30, 21).foe('knitbones', 56, 20).foe('chatterskull', 44, 23).foe('bonehound', 66, 23);
    r.scen = { type: 'ambush', title: 'THE ROWS STAND UP', text: 'THE WAYS ARE SEALED. PUT THE ROWS BACK TO REST.', zone: [22, 2, 60, 23],
      waves: [[at('knitbones', 28, 21), at('knitbones', 54, 20), at('chatterskull', 42, 23)], [at('bonehound', 16, 23), at('bonehound', 66, 23), at('bonelobber', 56, 20), at('chatterskull', 38, 23)], [at('knitbones', 30, 21, { elite: true }), at('bonelobber', 52, 20)]] };
  },
  // DEVELOP. The Ossuary Store: the stone bone-boxes, shelved. A cubiculum is cut in the rock over the middle of it,
  // barred: the chest in it is for who can pass as mist. Burning Skulls drift along the shelves: the first, alone.
  // The midway font is through its east door, the hatch down to the Long Store beside it.
  ossuary_3s(r, K) {
    Tu(K, 'os_floor_signinum', 'os_ceil_ribbed'); K.air(1, 2, 78, 22);
    K.solid(26, 2, 46, 16).air(30, 9, 44, 14).air(26, 10, 29, 14); K.up(11, 22, 3, 22).solid(14, 19, 23, 22); trap(r, 50);
    r.bars.push({ kind: 'grate', x0: 28, y0: 10, x1: 28, y1: 14, ...GATES.grate }); for (let y = 10; y <= 14; y++) r.bm[y * r.w + 28] = 1;
    K.wall('os_tufa_pick', 0, 0, 79, 24).wall('os_stone_ossuaries', 47, 3, 78, 20, 0.64).wall('os_arcosolium_run', 30, 9, 44, 14, 0.6).band('par_ossuary_store', 1, 25, 23, { dim: 0.5 });
    K.prop('large/lg_ossuary_stack', 19, 19, { dim: 0.08 }).prop('bgobj/osb_ossuary_shelves', 62, 23, { dim: 0.2 }).prop('sf_ossuary_box', 36, 23).prop('sf_step_ladder', 72, 23).prop('sf_tile_stack', 8, 23).prop('sf_ossuary_box', 34, 15).prop('sf_lamp_steps', 44, 23)
      .prop('extras/ex_tabula_ghost', 12, 12).prop('extras/ex_mortar_patch', 50, 12).prop('sx_tile_shards', 30, 23).hang('sc_smoke_bell', 8, 2).hang('sc_dove_lamp', 60, 2);
    lamps(K, 23, 5, 74); arms(K, 15, 42);
    K.candles(23, 28, 66);
    K.ent('chest', 40, 15, { item: 'arms', id: r.id, far: true });
    K.foe('emberskull', 56, 12).foe('emberskull', 34, 20).foe('knitbones', 64, 23).foe('knitbones', 70, 23); r.debut = 'emberskull';
  },
  // SHAFT. The Well of Bones: where the monks let the bones down. The winders come down from the Bone Rows onto its
  // head; a dog-leg under the floor turns down to the well's kerb, the Long Store east of its head, the Deep End west
  // of its foot and a wall of cold light east of it. A Bone Cantor sings on the landing: the first, alone.
  ossuary_3q(r, K) {
    Bo(K, 'os_floor_knuckles', 'os_ceil_barrel'); K.air(1, 2, 38, 47);
    K.solid(1, 23, 22, 24).solid(29, 23, 38, 24); vice(K, 14, 23);
    K.up(16, 35, 13).solid(1, 36, 15, 37).down(16, 36, 12);
    K.wall('os_bone_ends', 0, 0, 39, 49).wall('os_skull_band', 1, 26, 15, 34, 0.66).band('par_bone_rows', 1, 38, 48, { dim: 0.5 }).band('par_sil_skull_piles', 1, 38, 23, { dim: 0.3 });
    K.prop('bgobj/osb_bone_well', 32, 48, { dim: 0.06 }).prop('sf_bone_bin', 5, 36).prop('sf_bone_lamp', 12, 36).prop('sf_bone_load', 8, 48).prop('extras/ex_bone_newel', 28, 48).prop('sf_bone_bench', 33, 23).prop('sx_bone_drift', 22, 48).prop('sw_bone_chalice', 6, 20)
      .hang('sc_spoil_bucket', 26, 25).hang('sc_bone_corona', 30, 2);
    lamps(K, 48, 4); arms(K, 23, 4, 34);
    K.candles(48, 16);
    K.foe('bonecantor', 6, 36).foe('chatterskull', 12, 48).foe('duskbat', 32, 2); r.debut = 'bonecantor';
  },
  // CORRIDOR, SET PIECE AT ITS END. The Long Store: four bays of stone ossuaries, a dead end that pays. An Ossuary
  // Scorpion has the first bay to itself (the first of them); Pavise Bones and a Pitcher hold the shelf bank; and at the
  // far end the boxes the skulls keep coming out of, to be broken, with the fossors' strongbox behind them.
  ossuary_3w(r, K) {
    Tu(K, 'os_floor_signinum', 'os_ceil_ribbed'); K.air(1, 2, 158, 22);
    K.solid(40, 2, 46, 10).solid(104, 2, 110, 9).solid(150, 2, 158, 8); vice(K, 90, 23);
    K.up(56, 22, 3, 22).solid(59, 20, 72, 22).down(73, 20, 3, 22); K.plat(62, 69, 15, 'osp_ossuary_stack');
    K.up(138, 22, 2, 22).solid(140, 21, 158, 22);
    K.wall('os_tufa_pick', 0, 0, 159, 24).wall('os_stone_ossuaries', 47, 3, 103, 20, 0.64).band('par_ossuary_store', 111, 158, 23, { dim: 0.5 }).band('par_ossuary_store', 1, 39, 23, { dim: 0.5, dx: 180 });
    K.prop('large/lg_ossuary_stack', 66, 20, { dim: 0.1 }).prop('bgobj/osb_ossuary_shelves', 22, 23, { dim: 0.25 }).prop('large/lg_sarcophagus', 80, 23, { dim: 0.1 }).prop('sf_step_ladder', 50, 23).prop('sf_block_rollers', 100, 23).prop('sf_tile_stack', 114, 23)
      .prop('sf_mortar_tub', 34, 23).prop('sf_column_drum', 10, 23).prop('extras/ex_spolia_column', 46, 23, { dim: 0.2 }).prop('extras/ex_spolia_column', 104, 23, { dim: 0.2 }).prop('sf_lion_foot', 84, 23).prop('extras/ex_drag_marks', 120, 23).prop('sx_slab_broken', 76, 23)
      .hang('sc_fossor_beam', 126, 2).hang('sc_smoke_bell', 30, 2).hang('sc_smoke_bell', 80, 2);
    lamps(K, 23, 6, 54, 112); arms(K, 23, 76, 132); arms(K, 21, 152);
    K.candles(23, 16, 98, 118);
    K.ent('chest', 154, 21, { item: 'arms', id: r.id }).ent('chest', 65, 15, { item: 'gold', id: r.id + ':shelf' });
    K.foe('scorpion', 26, 23).foe('boneshield', 62, 20).foe('bonelobber', 68, 20).foe('chatterskull', 116, 23); r.debut = 'scorpion';
    r.scen = { type: 'nests', title: 'THE BROKEN BOXES', text: 'THE SKULLS COME OUT OF THE BONE-BOXES. BREAK EVERY ONE.', note: 'BREAK THE BONE-BOXES', lastTitle: 'THE STORE\'S KEEPER', lastNote: 'PUT DOWN THE KEEPER', won: 'THE STORE IS STILL', zone: [112, 2, 156, 23],
      nests: [P(118, 23), P(130, 23), P(146, 21)], ref: 'large/lg_ossuary_stack', broke: 'scenery/sf_tufa_fall', hp: 4, pool: ['chatterskull'], brood: 2, every: 150, max: 5, last: at('boneshield', 132, 23) };
  },
  // TEACH (the dead). The Burial Crossing: a small crossing under the lucernarium's foot, its floor the formae: graves
  // cut in the earth. The first Barrow Crawlers come up out of them. The Bone Nave west, the Well's head east.
  ossuary_3r(r, K) {
    Bo(K, 'os_floor_formae', 'os_ceil_smoke', 'os_tufa_pick'); K.air(1, 2, 38, 22).solid(28, 2, 38, 8); vice(K, 8, 23);
    K.wall('os_tufa_pick', 0, 0, 39, 24).wall('os_bone_ends_b', 22, 9, 38, 22, 0.66).band('par_sil_crypt', 1, 38, 23, { dim: 0.3 });
    K.prop('sf_loculus_slabs', 24, 23).prop('sf_pick_basket', 30, 23).prop('sw_votive_cross', 26, 17).prop('extras/ex_root_crack', 35, 16).prop('sx_slab_broken', 19, 23).hang('sc_root_crack', 22, 2);
    lamps(K, 23, 4, 34);
    K.candles(23, 21);
    K.foe('bonecrawler', 23, 23).foe('bonecrawler', 29, 23); r.debut = 'bonecrawler';
  },
  // SET PIECE, TEST. The Bone Nave: the monks' great work, four bays of it under the Colossus's pit. The castle's arms
  // laid in bone at its west end, and before them, on the dais, the Barrow Giant that keeps the nave (the only one).
  // One open flight climbs to the vault from the middle of it: the chapel's own stair, the short way up to the font and
  // the lord. A trap in the second bay goes down to the Deep End.
  ossuary_3v(r, K) {
    Bo(K, 'os_floor_knuckles', 'os_ceil_bone_coffers'); K.air(1, 2, 158, 22);
    K.solid(1, 2, 6, 6).solid(118, 2, 124, 9).solid(150, 2, 158, 8);
    K.up(75, 22, 21).plat(96, 97, 2, LIP);
    K.up(18, 22, 2, 22).solid(20, 21, 40, 22).down(41, 21, 2, 22); trap(r, 48, 'osp_bone_cornice');
    K.par('par_sil_chandeliers', 0.5, 70, { dim: 0.3 });
    K.wall('os_bone_ends', 0, 0, 44, 24).wall('os_skull_band', 45, 0, 72, 24, 0.68).wall('os_bone_ends', 100, 0, 159, 24).wall('os_vertebra_garland', 125, 3, 149, 20, 0.66)
      .band('par_arms_wall', 1, 44, 23, { dim: 0.5 }).band('par_bone_nave', 45, 72, 23, { dim: 0.5 }).band('par_bone_nave', 100, 158, 23, { dim: 0.5, dx: 120 });
    K.prop('bgobj/osb_bone_arms', 12, 23, { dim: 0.08 }).prop('bgobj/osb_bone_bellcote', 136, 23, { dim: 0.15 }).prop('extras/ex_bone_column', 46, 23, { dim: 0.15 }).prop('extras/ex_bone_column', 72, 23, { dim: 0.15 }).prop('extras/ex_bone_column', 100, 23, { dim: 0.15 }).prop('extras/ex_bone_column', 124, 23, { dim: 0.15 })
      .prop('sf_bone_chair', 34, 21).prop('sf_chasse_pillar', 24, 21).prop('sf_bone_bench', 58, 23).prop('sf_bone_bench', 112, 23).prop('sf_bone_cabinet', 146, 23).prop('extras/ex_bone_newel', 74, 23).prop('sx_bone_drift', 66, 23).prop('sx_bone_drift', 128, 23).prop('sw_bone_dial', 108, 13)
      .hang('large/lg_bone_chandelier', 30, 2).hang('large/lg_bone_chandelier', 60, 2).hang('large/lg_bone_chandelier', 112, 2).hang('sc_bone_corona', 140, 9);
    lamps(K, 23, 8, 68, 104, 152); arms(K, 21, 22);
    K.candles(23, 62, 114, 142);
    K.ent('chest', 8, 23, { item: 'arms', id: r.id });
    K.foe('bonegiant', 30, 21).foe('knitbones', 110, 23).foe('knitbones', 130, 23).foe('boneshield', 64, 23); r.debut = 'bonegiant';
  },
  // TEST, the deepest gallery. The Deep End: the oldest rows, earth underfoot again, the far wayring at its west end.
  // A Cantor leads the dead of it in procession, the first time he comes: they stand for as long as he sings.
  ossuary_3u(r, K) {
    Bo(K, 'os_floor_formae', 'os_ceil_smoke'); K.air(1, 2, 158, 22); vice(K, 8, 23);
    K.solid(30, 2, 36, 10).solid(120, 2, 126, 9).solid(150, 2, 158, 9);
    K.up(60, 22, 2, 22).solid(62, 21, 74, 22).down(75, 21, 2, 22); K.up(92, 22, 3, 22).solid(95, 20, 104, 22).down(105, 20, 3, 22);
    K.par('par_deep_galleries', 0.5, 40, { dim: 0.3 });
    K.wall('os_bone_ends', 0, 0, 36, 24).wall('os_bone_ends_b', 120, 0, 159, 24).wall('os_skull_band', 37, 15, 119, 24, 0.68)
      .band('par_bone_rows', 1, 36, 23, { dim: 0.5 }).band('par_sil_skull_piles', 37, 119, 23, { dim: 0.3 }).band('par_bone_rows', 127, 158, 23, { dim: 0.5, dx: 240 });
    K.prop('bgobj/osb_skull_pyramid', 84, 23, { dim: 0.15 }).prop('bgobj/osb_lion_sarcophagus', 136, 23, { dim: 0.15 }).prop('large/lg_skull_rack', 24, 23, { dim: 0.1 }).prop('large/lg_bell_frame', 68, 21, { dim: 0.08 }).prop('sf_bone_lamp', 46, 23).prop('sf_bone_lamp', 112, 23)
      .prop('sf_bone_load', 100, 20).prop('sf_bone_bin', 54, 23).prop('extras/ex_bone_column', 36, 23, { dim: 0.2 }).prop('extras/ex_bone_column', 120, 23, { dim: 0.2 }).prop('sx_bone_drift', 80, 23).prop('sx_bone_drift', 146, 23).prop('sw_bone_dial', 20, 13)
      .hang('sc_bone_corona', 50, 2).hang('sc_bone_corona', 110, 2).hang('sc_root_crack', 88, 2);
    lamps(K, 23, 28, 144); arms(K, 23, 40, 116);
    K.candles(23, 58, 90, 130);
    K.ent('chest', 102, 20, { item: 'gold', id: r.id });
    K.foe('bonecrawler', 44, 23).foe('bonecrawler', 82, 23).foe('bonecrawler', 114, 23).foe('knitbones', 98, 20).foe('bonecantor', 134, 23);
    r.scen = { type: 'hunt', title: 'THE CANTOR OF THE ROWS', text: 'THE DEAD STAND WHILE HE SINGS. CUT DOWN THE CANTOR.', note: 'CUT DOWN THE CANTOR', won: 'THE ROWS ARE SILENT', zone: [56, 2, 110, 23],
      mark: { kind: 'bonecantor' }, spots: [P(68, 21), P(97, 20)], guard: [{ kind: 'knitbones', dx: 48 }, { kind: 'knitbones', dx: -48 }], pool: ['knitbones', 'chatterskull', 'knitbones'], points: [P(46, 23), P(58, 23), P(84, 23), P(110, 23), P(118, 23)], max: 3, every: 130 };
  },
};
// the plan's own small rooms, and the gates and the pit, in the wing's two stones
const DRESS = {
  save: (K) => Tu(K, 'os_floor_signinum', 'os_ceil_stars').wall('os_fresco_faded', 0, 0, 39, 24, 0.62).band('par_pilgrim_chapel', 1, 38, 23, { dim: 0.45 }).prop('sf_prie_dieu', 8, 23).prop('sf_situla_stand', 31, 23).hang('sc_dove_lamp', 12, 2).hang('sc_dove_lamp', 27, 2),
  warp: (K) => Bo(K).wall('os_bone_ends').band('par_sil_crypt', 1, 38, 23, { dim: 0.3 }).prop('extras/ex_bone_column', 8, 23, { dim: 0.1 }).prop('extras/ex_bone_column', 31, 23, { dim: 0.1 }).hang('sc_bone_corona', 20, 2),
  relic: (K) => Bo(K, 'os_floor_knuckles', 'os_ceil_stars').wall('os_skull_band').band('par_arms_wall', 1, 38, 23, { dim: 0.45 }).prop('extras/ex_bone_column', 8, 23).prop('extras/ex_bone_column', 31, 23).prop('sf_bone_lamp', 12, 23).prop('sf_bone_lamp', 27, 23),
  secret: (K) => Tu(K, 'os_floor_fall', 'os_ceil_smoke').wall('os_spoil_fall', 0, 0, 39, 24, 0.68).band('par_shored_gallery', 1, 38, 23, { dim: 0.55 }).prop('sf_tufa_fall', 30, 23).prop('sx_shoring_offcuts', 10, 23).hang('sc_root_crack', 20, 2),
  vest: (K, r) => r.gate === 'grate'
    ? Tu(K, 'os_floor_seep', 'os_ceil_lucernarium').wall('os_tufa_pick', 0, 0, K.W - 1, K.H - 1).band('par_flooded', 1, K.W - 2, 23, { dim: 0.45 }).prop('sf_drip_basin', 10, 23).prop('extras/ex_lime_seep', 30, 10).prop('extras/ex_lime_seep', K.W - 26, 12).prop('extras/ex_salt_bloom', K.W - 12, 15).prop('sw_lamp_arm', 16, 20).prop('sw_lamp_arm', K.W - 16, 20)
    : Tu(K, 'os_floor_formae', 'os_ceil_ribbed').wall('os_tufa_pick', 0, 0, K.W - 1, K.H - 1).wall('os_loculi_tiers', 1, 27, 38, 44, 0.64).band('par_crossing', 1, K.W - 2, 23, { dim: 0.5 }).band('par_sil_pillars', 1, K.W - 2, 48, { dim: 0.3 })
      .prop('bgobj/osb_lion_sarcophagus', 30, 48, { dim: 0.13 }).prop('sf_bone_lamp', 5, 48).prop('sw_lamp_arm', 8, 20).prop('sw_lamp_arm', 31, 20).prop('extras/ex_pilgrim_marks', 12, 14).prop('extras/ex_root_crack', 26, 30).prop('sx_tufa_fall', 22, 48),
  boss: (K) => Bo(K, 'os_floor_bonemeal', 'os_ceil_bone_coffers').wall('os_bone_ends', 0, 0, K.W - 1, K.H - 1, 0.78).band('par_bone_rows', 1, K.W - 2, K.H - 2, { dim: 0.5 }).band('par_arms_wall', 1, K.W - 2, K.H - 15, { dim: 0.58 }).band('par_sil_chandeliers', 1, K.W - 2, K.H - 30, { dim: 0.5 }).platKind('osp_bone_balcony')
    .prop('extras/ex_bone_column', 4, K.H - 2).prop('extras/ex_bone_column', K.W - 4, K.H - 2).prop('sf_bone_lamp', 8, K.H - 2).prop('sf_bone_lamp', K.W - 8, K.H - 2),
};

export function buildOssuary(r) {
  const f = ROOM[r.id];
  if (f) { const K = kitOf(r); return open(r, K, () => f(r, K)); }
  buildRoom(r);   // the gates, the closets and the Colossus's pit are the castle's and his own: only dressed
  if (DRESS[r.kind]) DRESS[r.kind](kitOf(r), r);
}
// The Ossuary's own changes to the castle's plan. The hatches are moved to where the rooms want them; six ways are new:
// the Rotten Gallery's slab drops onto the Crossing's sarcophagus shelf, and the Long Gallery's into the chapel loft
// (ways only fallen through); the Crossing's west gallery opens on the Long Gallery; the chapel loft on the gaoler's
// turning; the Burial Crossing on the Well's head; and the chapel's own stair comes up out of the Bone Nave.
export function planOssuary({ relink, join }) {
  relink('ossuary_3i', 'ossuary_3j', { hx: 5 }); relink('ossuary_3l', 'ossuary_3m', { hx: 3 }); relink('ossuary_3m', 'ossuary_3o', { hx: 4 }); relink('ossuary_3m', 'ossuary_3p', { hx: 20 });
  relink('ossuary_3l', 'ossuary_3r', { hx: 8 }); relink('ossuary_3n', 'ossuary_3q', { hx: 14 }); relink('ossuary_3s', 'ossuary_3w', { hx: 10 }); relink('ossuary_3v', 'ossuary_3u', { hx: 8 });
  join('ossuary_3k', 39, 4, 'ossuary_3j', 39, 5, { hx: 17, drop: true });
  join('ossuary_3m', 35, 5, 'ossuary_3t', 35, 6, { hx: 10, drop: true });
  join('ossuary_3j', 38, 5, 'ossuary_3m', 37, 5);
  join('ossuary_3p', 34, 6, 'ossuary_3t', 35, 6);
  join('ossuary_3r', 37, 9, 'ossuary_3q', 38, 9);
  join('ossuary_3t', 35, 8, 'ossuary_3v', 35, 9, { hx: 12 });
}
