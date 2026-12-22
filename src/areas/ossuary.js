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
const TIMBER = ['#2a1a1c', '#7d5a3e', '#5a3d32', '#2a1a1c'];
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
  // his feet is the stair down to the Crossing; the gallery runs on east over the spoil bank. Quiet: a place to look
  // about him after the fall.
  ossuary_3i(r, K) {
    Tu(K, 'os_floor_cut_lifts', 'os_ceil_smoke'); K.air(1, 2, 38, 22).solid(1, 2, 12, 8).solid(13, 2, 17, 4).solid(34, 2, 38, 9);
    K.up(18, 22, 2, 22).solid(20, 21, 31, 22).down(32, 21, 2, 22); trap(r, 5);
    K.wall('os_tufa_pick').wall('os_loculi_tiers', 13, 5, 33, 20, 0.62).band('par_shored_gallery', 1, 12, 23, { dim: 0.5 });
    K.prop('large/lg_spoil_cart', 25, 21, { dim: 0.1 }).prop('sf_pick_basket', 15, 23).prop('sf_tile_stack', 35, 23).prop('sf_mortar_tub', 12, 23).prop('extras/ex_pilgrim_marks', 30, 13).prop('extras/ex_tufa_crumble', 17, 23).hang('sc_fossor_beam', 22, 2).hang('sc_spoil_bucket', 8, 9);
    lamps(K, 23, 14); arms(K, 21, 30);
    K.candles(23, 13, 34);
    // (nothing walks here: it is one screen with three ways in, and a Pitcher anywhere in it has him in reach from one of them)
  },
  // TEACH THE VERB. The Rotten Gallery: the vault has come down on it and the floor is going the same way. The slabs
  // in the middle of it are cracked through: a plunge breaks them, and he falls onto the sarcophagus shelf high in the
  // Crossing below (which no stair reaches). Two chattering skulls in the fall, kept well off both doors.
  ossuary_3k(r, K) {
    Tu(K, 'os_floor_fall', 'os_ceil_barrel'); K.air(1, 2, 38, 22).solid(1, 2, 5, 7).solid(28, 2, 38, 9).solid(12, 2, 14, 3).solid(23, 2, 27, 5);
    K.up(6, 22, 2, 22).solid(8, 21, 11, 22).down(12, 21, 2, 22); slab(r, 17, 23);
    K.wall('os_tufa_pick_b', 0, 0, 39, 24).wall('os_spoil_fall', 6, 10, 14, 22, 0.62).band('par_collapsed', 4, 35, 23, { dim: 0.5 });
    K.prop('sf_tufa_fall', 9, 21).prop('sx_tufa_fall', 26, 23).prop('sf_loculus_slabs', 31, 23).prop('sx_slab_broken', 14.5, 23).prop('extras/ex_timber_shore', 33, 23, { dim: 0.15 }).prop('extras/ex_root_crack', 20, 8).hang('sc_root_crack', 16, 2);
    arms(K, 23, 6);
    K.prop('sf_lamp_tree', 24.5, 23); K.candles(23, 15);   // a light either side of the slab
    K.foe('chatterskull', 14, 23).foe('chatterskull', 26, 23); r.calm = [[1, 15, 11, 23], [29, 15, 38, 23]];   // two skulls he knows, well in from both doors: the room that teaches the plunge starts clean
  },
  // HUB (vertical). The Wayring Stair: four doors at three heights round a shelf of the living rock. A flight comes
  // down from each of the high doors (the Rotten Gallery's, the Aqueduct grate's) to meet on the shelf; the stair goes
  // on down to the wayring's door on its landing by the east wall, and by a stair cut in the rock to the Crossing's
  // door at the foot. Corpse candles drift in its well: the first of them.
  ossuary_3x(r, K) {
    Tu(K, 'os_floor_channel', 'os_ceil_lucernarium'); K.air(1, 2, 38, 47);
    K.solid(1, 23, 9, 24).solid(30, 23, 38, 24);
    K.down(10, 23, 8).up(22, 30, 8).plat(18, 21, 31, TREAD);
    K.down(22, 31, 9).solid(31, 40, 38, 47).up(23, 47, 8, 47);
    K.wall('os_tufa_pick', 0, 0, 39, 49).wall('os_lamp_niches', 10, 2, 29, 20, 0.66).band('par_stair_gallery', 1, 30, 48, { dim: 0.5 });
    K.prop('extras/ex_tufa_pillar', 19.5, 48, { dim: 0.2 }).prop('sw_hand_rope', 14, 22).prop('sw_hand_rope', 27, 32).prop('sf_lamp_steps', 8, 48).prop('sf_oil_jar', 14, 48).prop('sf_amphora_rack', 33.5, 40).prop('extras/ex_soot_licks', 5, 14).prop('extras/ex_lime_seep', 36, 12)
      .hang('extras/ex_lucernarium_mouth', 20, 2).hang('sc_smoke_bell', 5, 2).hang('sc_smoke_bell', 34, 2);
    lamps(K, 48, 5); arms(K, 23, 4, 34); arms(K, 40, 33);
    K.candles(48, 18);
    K.foe('corpsecandle', 19, 5).foe('corpsecandle', 21, 9).foe('duskbat', 14, 2).foe('duskbat', 25, 2); r.debut = 'corpsecandle';   // bats he knows in the vault, well off the doors; the candles have the open well
  },
  // HUB, SET PIECE. The Crossing of Arcosolia: two storeys where four galleries meet, the three-tier front of painted
  // tombs on its podium in the middle. A gallery at either end, a flight from each down onto the podium, a flight from
  // the podium down to the floor: every way through the upper wing crosses it. West above, the Long Gallery (the lord's
  // way) and the winders up to the Landing; west below, the lucernarium; east, the Wayring Stair and the font. High
  // over the east gallery a sarcophagus shelf with a chest: seen from everywhere, reached only through the Rotten
  // Gallery's floor. The wing's first Pitcher keeps the podium and the offering chest on it, alone up there; Knitbones walk the floor.
  ossuary_3j(r, K) {
    Tu(K, 'os_floor_signinum', 'os_ceil_ribbed'); K.air(1, 2, 78, 47);
    K.solid(1, 23, 16, 24).solid(63, 23, 78, 24).solid(30, 36, 49, 47);
    K.down(17, 23, 13).up(50, 35, 13).up(18, 47, 12).down(50, 36, 12);
    vice(K, 5, 23);
    K.plat(55, 64, 11, 'osp_sarcophagus_row');
    K.par('par_deep_galleries', 0.4, 60, { dim: 0.35 });
    K.wall('os_tufa_pick', 0, 0, 26, 49).wall('os_tufa_pick', 53, 0, 79, 49).wall('os_tufa_pick', 27, 0, 52, 7).wall('os_arcosolium_run', 27, 30, 52, 49, 0.62).wall('os_loculi_tiers', 1, 25, 16, 44, 0.64).wall('os_loculi_tiers', 63, 25, 78, 44, 0.64)
      .band('par_crossing', 1, 26, 23, { dim: 0.5 }).band('par_crossing', 53, 78, 23, { dim: 0.5, dx: 200 }).band('par_sil_arches', 27, 52, 22, { dim: 0.35 });
    K.prop('bgobj/osb_arcosolium_chapel', 39.5, 36, { dim: 0.08 }).prop('extras/ex_fresco_pier', 28, 48).prop('extras/ex_fresco_pier', 51, 48).prop('extras/ex_tufa_pillar', 22, 48, { dim: 0.25 }).prop('extras/ex_tufa_pillar', 57, 48, { dim: 0.25 })
      .prop('sf_prie_dieu', 34, 36).prop('sf_votive_table', 45, 36).prop('sf_lamp_tree', 31, 36).prop('sf_lamp_tree', 48, 36).prop('sf_pilgrim_rest', 12, 48).prop('sf_situla_stand', 68, 48).prop('sf_bone_bench', 8, 48).prop('sf_step_ladder', 24, 48, { dim: 0.2 })
      .prop('sw_ex_votos', 14, 19).prop('sw_votive_cross', 74, 34).prop('extras/ex_tabula_ghost', 68, 14).prop('extras/ex_pilgrim_marks', 10, 40).prop('extras/ex_fresco_flake', 70, 40).prop('sx_plaster_flakes', 26, 48).prop('sx_lamp_sherds', 60, 48);
    for (const x of [24, 54]) K.hang('sc_dove_lamp', x, 2); K.hang('sc_bone_corona', 39.5, 8);
    lamps(K, 48, 5, 74); arms(K, 23, 13, 66);
    K.candles(48, 14, 66); K.candles(36, 33, 46); K.candles(23, 75);
    K.ent('chest', 60, 11, { item: 'arms', id: r.id + ':shelf', far: true }).ent('chest', 39, 36, { item: 'gold', id: r.id });   // the pilgrims' offering chest before the tombs: it parts the podium, so each dog-leg is a stair of its own, walked from its foot (src/rooms.js flightAt)
    K.foe('bonelobber', 44, 36).foe('knitbones', 24, 48).foe('knitbones', 56, 48).foe('chatterskull', 18, 48).foe('chatterskull', 60, 48); r.debut = 'bonelobber';   // the first Pitcher, alone on the podium: every door is two screens from its throw
    r.calm = [[52, 3, 67, 12], [1, 42, 14, 48], [64, 17, 78, 23], [63, 42, 78, 48], [30, 28, 49, 36]];   // the shelf he falls onto, the pockets of the doors, and the podium (the Pitcher's alone)
  },
  // SET PIECE, the way down. The Lucernarium: the light shaft, three storeys of it, the moon a cold thread down its
  // middle. The stair turns back five times round the light, no two flights the same length, a floor at each turn: the
  // winders' gallery (up to the Long Gallery), the shoring deck (a trap in it drops to the walled-off gallery of the
  // high secret), the mid floor, the low landing, and at its foot the doors of the deep. A Vertebral Wyrm coils in the
  // light: the first, alone.
  ossuary_3l(r, K) {
    Tu(K, 'os_floor_cut_lifts', 'os_ceil_lucernarium'); K.air(1, 2, 38, 72);
    K.solid(26, 23, 38, 24).up(22, 26, 4).solid(1, 27, 21, 28); vice(K, 5, 27);
    K.down(22, 27, 9).solid(31, 36, 33, 37).plat(34, 38, 36, 'osp_shoring_deck');
    K.up(19, 47, 12).solid(1, 48, 18, 49).solid(31, 48, 38, 49);
    K.down(19, 48, 13).solid(32, 61, 38, 62).up(20, 72, 12); trap(r, 8, 'osp_chain_lamp_gantry');
    K.par('par_sil_pillars', 0.5, 40, { dim: 0.3 }); r.noPlate = true;   // the shaft's back is open to the far pillars: the district plate's skyline (src/landmarks.js) would stand pale in its lowest storey
    K.wall('os_tufa_pick', 0, 0, 12, 74).wall('os_tufa_pick', 30, 0, 39, 74).wall('os_tufa_pick_b', 13, 0, 29, 12, 0.66).wall('os_loculi_tiers', 1, 30, 12, 46, 0.64).wall('os_loculi_tiers', 30, 50, 38, 60, 0.64).wall('os_tufa_pick', 13, 27, 29, 31, 0.66).wall('os_tufa_pick', 13, 48, 29, 56, 0.66)
      .band('par_sil_lucernarium', 5, 36, 27, { dim: 0.18 }).band('par_sil_lucernarium', 5, 36, 48, { dim: 0.24 }).band('par_sil_lucernarium', 5, 36, 73, { dim: 0.3 });
    K.prop('sw_hand_rope', 26, 31).prop('sw_hand_rope', 24, 42).prop('sw_hand_rope', 25, 54).prop('sw_hand_rope', 26, 67).prop('sf_drip_basin', 15, 27).prop('sf_pilgrim_rest', 5, 48).prop('sf_tufa_fall', 34, 73).prop('sf_block_rollers', 6, 73)
      .prop('extras/ex_lime_seep', 3, 12).prop('extras/ex_lime_seep', 36, 30).prop('extras/ex_salt_bloom', 8, 58).prop('extras/ex_pilgrim_marks', 34, 20).prop('extras/ex_root_crack', 37, 44, { flip: true }).hang('extras/ex_lucernarium_mouth', 20.5, 2);
    lamps(K, 27, 12); lamps(K, 48, 3, 35); lamps(K, 73, 3, 36); arms(K, 23, 32); arms(K, 61, 35);
    K.candles(48, 14); K.candles(73, 28);
    K.foe('boneserpent', 14, 40).foe('boneserpent', 24, 56).foe('duskbat', 10, 29).foe('duskbat', 8, 50).foe('duskbat', 14, 29).foe('chatterskull', 6, 48).foe('chatterskull', 17, 27).foe('chatterskull', 34, 36).foe('chatterskull', 10, 48); r.debut = 'boneserpent'; r.calm = [[1, 60, 38, 73]];   // nothing on the foot of the shaft: both its ways in are there   // bats under the floors, skulls on them: what he knows, kept off the doors
  },
  // CORRIDOR, DEVELOP. The Long Gallery of Loculi: four bays of tombs in two tiers, the lord's way west. The fossors
  // lowered its floor to cut a second tier, and left the old floor standing as a bench at either end: he comes in on the
  // east bench (from the Crossing) and goes down its flight; the secret's door is on the west one. Between them the
  // upper tier is a cornice walk with one flight of its own (a Pitcher holds it, a chest lies at its broken end). The
  // lower gallery has the ways down: traps to the lucernarium, the pit stair and the gaoler's turning, and under the
  // cornice's broken end the rotten slab that drops into the chapel loft. The first Pavise Bones stands alone at the
  // foot of the east flight; further west one covers the Pitcher over it.
  ossuary_3m(r, K) {
    Tu(K, 'os_floor_channel', 'os_ceil_barrel'); K.air(1, 2, 158, 22);
    K.solid(149, 12, 158, 22).up(138, 22, 11, 22);
    K.solid(1, 12, 14, 22).down(15, 12, 11, 22);
    K.plat(62, 100, 12, 'osp_loculus_lip').down(101, 12, 11);
    K.solid(40, 2, 44, 8).solid(112, 2, 118, 7);
    trap(r, 125); trap(r, 84); trap(r, 32); slab(r, 50, 23);
    K.wall('os_tufa_pick', 0, 0, 159, 24).wall('os_loculi_tiers', 15, 3, 148, 21, 0.62).wall('os_fresco_faded', 15, 9, 48, 21, 0.62);
    K.prop('large/lg_arcosolium', 68, 23, { dim: 0.08 }).prop('large/lg_arcosolium', 96, 23, { dim: 0.08, flip: true }).prop('large/lg_sarcophagus', 42, 23, { dim: 0.1 }).prop('bgobj/osb_pilgrim_shrine', 22, 23, { dim: 0.2 }).prop('bgobj/osb_fresco_apse', 133, 23, { dim: 0.25 })
      .prop('sf_step_ladder', 120, 23).prop('sf_tile_stack', 114, 23).prop('sf_votive_table', 153, 12).prop('sf_pilgrim_rest', 6, 12).prop('sf_loculus_slabs', 80, 23).prop('sf_amphora_broken', 108, 23).prop('sf_sarc_front', 60, 23).prop('sf_painter_trestle', 28, 23).prop('extras/ex_fresco_pier', 49, 23)
      .prop('extras/ex_open_loculus_a', 80, 8).prop('extras/ex_open_loculus_b', 92, 7).prop('extras/ex_tabula_ghost', 70, 7).prop('sw_closing_slab', 86, 10).prop('sw_fenestella', 76, 19).prop('extras/ex_pilgrim_marks', 108, 17).prop('extras/ex_fresco_flake', 36, 12)
      .prop('sx_tile_shards', 112, 23).prop('sx_plaster_flakes', 46, 23).prop('sx_slab_broken', 57, 23);
    for (const x of [30, 58, 106, 130]) K.hang('sc_smoke_bell', x, 2);
    lamps(K, 23, 46, 78, 110); arms(K, 12, 152, 10); arms(K, 23, 34, 60, 88, 126);
    K.candles(23, 40, 66, 106, 134); K.candles(12, 72, 96);
    K.ent('chest', 64, 12, { item: 'gold', id: r.id });
    K.foe('boneshield', 116, 23).foe('boneshield', 70, 23).foe('bonelobber', 68, 12).foe('bonelobber', 62, 23).foe('chatterskull', 44, 23).foe('chatterskull', 58, 23).foe('chatterskull', 104, 23).foe('chatterskull', 73, 12); r.debut = 'boneshield'; r.calm = [[1, 5, 14, 12]];
  },
  // REWARD (the dive's). The Pit Stair: one long flight down the side of the charnel shaft, from the winders under the
  // Long Gallery to a tomb's plinth by the chapel's door. The floor at its foot is slabs over the pit, and one of them is cracked through:
  // under it, in sight, the walled-off gallery with the fossors' chest, and below that the pit itself, earth and bone,
  // where the Barrow Crawlers come up (the first of them). Nothing else goes down there: the way back is the steps
  // under the broken slab.
  ossuary_3o(r, K) {
    Bo(K, 'os_floor_bonemeal', 'os_ceil_smoke', 'os_tufa_pick'); K.air(1, 2, 38, 72);
    K.solid(1, 23, 12, 24); vice(K, 4, 23);
    K.down(13, 23, 21).solid(30, 44, 38, 47).solid(1, 48, 38, 49); slab(r, 10, 48);   // the flight comes down onto the plinth of a tomb, four rows over the floor: the floor does not run on under it, so it is walked (flightAt: a bridge)
    K.solid(1, 58, 16, 59).up(5, 57, 7).plat(12, 13, 51, LIP).down(17, 58, 15);
    K.wall('os_tufa_pick', 0, 0, 39, 49).wall('os_skull_band', 0, 50, 39, 74, 0.66).wall('os_loculi_tiers', 13, 3, 38, 25, 0.64).wall('os_stone_ossuaries', 13, 26, 38, 44, 0.66)
      .band('par_sil_skull_piles', 1, 38, 73, { dim: 0.3 });
    K.prop('bgobj/osb_skull_pyramid', 30, 73, { dim: 0.12 }).prop('large/lg_skull_rack', 20, 73, { dim: 0.1 }).prop('sf_bone_bin', 36, 73).prop('sf_bone_load', 10, 73).prop('sx_bone_drift', 26, 73).prop('sf_ossuary_box', 36.5, 44).prop('sf_bone_bench', 24, 48).prop('extras/ex_skull_cornice', 34, 48, { dy: -2 })
      .prop('sf_sorting_bench', 6, 23).prop('extras/ex_salt_bloom', 30, 12).prop('extras/ex_soot_licks', 36, 40).prop('sx_bone_drift', 15, 58).hang('sc_incense_burner', 26, 2).hang('sc_spoil_bucket', 34, 50);
    lamps(K, 44, 34); lamps(K, 73, 37); arms(K, 23, 10); arms(K, 17, 30); arms(K, 48, 5); arms(K, 58, 15);
    K.candles(48, 20);
    K.ent('chest', 2, 58, { item: 'arms', id: r.id, far: true }).ent('chest', 4, 73, { item: 'gold', id: r.id + ':pit', far: true });
    K.foe('spider', 24, 2).foe('spider', 34, 2).foe('spider', 28, 50).foe('spider', 36, 50).foe('spider', 8, 60).foe('bonecrawler', 21, 73).foe('bonecrawler', 24, 73).foe('bonecrawler', 36, 73).foe('bonecrawler', 12, 73); r.debut = 'bonecrawler';   // (the room's whole count is named: nothing is hung under the slab he falls through)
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
    K.wall('os_bone_ends', 0, 0, 39, 74).wall('os_skull_band', 1, 25, 20, 46, 0.66).wall('os_vertebra_garland', 1, 2, 38, 9, 0.66)
      .band('par_bone_nave', 1, 38, 73, { dim: 0.5 });
    K.prop('bgobj/osb_bone_altar_wall', 28.5, 73, { dim: 0.06 }).prop('large/lg_bone_monstrance', 36.5, 73).prop('sf_prie_dieu', 24, 73).prop('sf_bone_chair', 6, 73).prop('sf_chasse_pillar', 33, 48).prop('sf_garland_stand', 28, 44).prop('sf_bell_frame', 4, 23)
      .prop('sf_register_lectern', 26, 48).prop('sf_bone_lamp', 31, 48).prop('sf_bone_lamp', 15, 23).prop('extras/ex_bone_newel', 22, 73).prop('extras/ex_bone_column', 20, 23, { dim: 0.2 }).prop('sw_bone_dial', 8, 14).prop('sw_bone_chalice', 3, 56).prop('extras/ex_skull_cornice', 6, 34).prop('extras/ex_skull_cornice', 14, 34).prop('sw_bone_dial', 10, 42).hang('sc_bone_corona', 12, 2);
    lamps(K, 73, 5); lamps(K, 60, 3); arms(K, 36, 36);
    K.candles(73, 34); K.candles(48, 29);
    K.ent('save', 30, 73, { id: r.id });
  },
  // WRONG TURN THAT PAYS. The Gaoler's Turning: the catacomb's far corner, two storeys of it. Below, the door of black
  // bars that gives onto the Oubliette (it wants its key: late) and the door back into the chapel loft; above, the
  // gallery of the gaol's old cells, where the Long Gallery's stair comes down and the fossors' strongbox was left. A
  // Fettered Soul has come up through the bars: the first, alone in the low west chamber.
  ossuary_3p(r, K) {
    Tu(K, 'os_floor_seep', 'os_ceil_smoke'); K.air(1, 2, 78, 22).solid(1, 2, 24, 8);
    K.solid(40, 12, 78, 13).up(29, 22, 11).up(66, 11, 10).plat(76, 77, 2, LIP);
    K.wall('os_tufa_pick', 0, 0, 79, 24).wall('os_lamp_niches', 40, 2, 78, 11, 0.64).band('par_lamp_corridor', 1, 78, 23, { dim: 0.5 });
    K.prop('sw_fenestella', 46, 9).prop('sw_fenestella', 56, 9).prop('sw_fenestella', 10, 18).prop('sf_ossuary_box', 60, 12).prop('sf_bone_bench', 45, 12).prop('sf_drip_basin', 20, 23).prop('extras/ex_lime_seep', 30, 2, { at: 'top' }).prop('extras/ex_salt_bloom', 16, 14)
      .prop('sw_linen_pegs', 50, 19).prop('sf_bone_bin', 62, 23).prop('sf_pilgrim_rest', 70, 23).prop('extras/ex_soot_licks', 72, 8).prop('sx_lamp_sherds', 14, 23).prop('extras/ex_drag_marks', 8, 23).hang('sc_smoke_bell', 34, 2);
    lamps(K, 23, 6, 46); arms(K, 12, 62); arms(K, 23, 26);
    K.candles(23, 24, 56); K.candles(12, 48);
    K.ent('chest', 52, 12, { item: 'arms', id: r.id });
    K.foe('fettered', 22, 14).foe('chatterskull', 50, 23).foe('chatterskull', 58, 23).foe('chatterskull', 44, 12); r.debut = 'fettered';
  },
  // TWIST. The Bone Rows: at the lucernarium's foot the tufa gives way. The doors stand on ledges of the old floor and
  // the rows are sunk between them, nine rows down a rock stair at either end: the dead laid like cordwood round a
  // skull apse, the Well's trap at the west stair's foot, the first Ribcage Cur nosing at the east one. The first time he goes down among the rows, they stand up.
  ossuary_3n(r, K) {
    Bo(K, 'os_floor_bonemeal', 'os_ceil_barrel', 'os_tufa_pick'); K.air(1, 2, 78, 22);
    K.solid(1, 14, 5, 22).down(6, 14, 9, 22).up(63, 22, 9, 22).solid(72, 14, 78, 22).solid(36, 2, 43, 8);
    K.plat(24, 30, 17, 'osp_skull_cornice').plat(50, 56, 17, 'osp_skull_cornice'); trap(r, 15);
    K.wall('os_tufa_pick', 0, 0, 39, 24).wall('os_bone_ends', 40, 0, 79, 24).wall('os_bone_ends_b', 36, 9, 43, 22, 0.66).band('par_bone_rows', 16, 62, 23, { dim: 0.5 });
    K.prop('bgobj/osb_skull_pyramid', 40, 23, { dim: 0.1 }).prop('sf_bone_load', 26, 23).prop('sf_sorting_bench', 58, 23).prop('sf_bone_bin', 22, 23).prop('sf_ossuary_box', 48, 23).prop('extras/ex_skull_cornice', 22, 9)
      .prop('sx_bone_drift', 34, 23).prop('sx_bone_drift', 54, 23).prop('sw_bone_dial', 66, 8).hang('sc_bone_corona', 20, 2).hang('sc_bone_corona', 52, 2);
    lamps(K, 23, 18, 60); arms(K, 14, 4, 75);
    K.candles(23, 32, 48);
    K.foe('knitbones', 38, 23).foe('knitbones', 45, 23).foe('chatterskull', 41, 23).foe('bonehound', 56, 23); r.debut = 'bonehound';   // the first Ribcage Cur, at the far end of the rows from the rest
    r.scen = { type: 'ambush', title: 'THE ROWS STAND UP', text: 'THE WAYS ARE SEALED. PUT THE ROWS BACK TO REST.', zone: [18, 10, 60, 23],
      waves: [[at('knitbones', 28, 23), at('knitbones', 48, 23), at('chatterskull', 40, 23)], [at('bonehound', 24, 23), at('bonehound', 58, 23), at('bonelobber', 53, 17), at('knitbones', 36, 23, { elite: true })], [at('knitbones', 30, 23), at('bonelobber', 27, 17)]] };
  },
  // DEVELOP. The Ossuary Store: the stone bone-boxes, shelved on two floors. A gallery runs over the middle of it from
  // a cubiculum cut in the rock above the way in: the cubiculum is barred, and the chest in it is for who can pass as
  // mist. One flight comes down from the gallery by the font's door; the trap under the gallery goes down to the Long
  // Store. Burning Skulls drift along the shelves: the first of them.
  ossuary_3s(r, K) {
    Tu(K, 'os_floor_signinum', 'os_ceil_ribbed'); K.air(1, 2, 78, 22);
    K.solid(14, 2, 29, 13).air(16, 7, 27, 11).air(28, 7, 29, 11).solid(30, 12, 60, 13).down(61, 12, 11); trap(r, 44);
    r.bars.push({ kind: 'grate', x0: 28, y0: 7, x1: 28, y1: 11, ...GATES.grate }); for (let y = 7; y <= 11; y++) r.bm[y * r.w + 28] = 1;
    K.wall('os_tufa_pick', 0, 0, 79, 24).wall('os_stone_ossuaries', 30, 2, 78, 22, 0.64).wall('os_arcosolium_run', 16, 7, 27, 11, 0.6);
    K.prop('large/lg_ossuary_stack', 40, 12, { dim: 0.08 }).prop('large/lg_ossuary_stack', 54, 23, { dim: 0.1 }).prop('sf_ossuary_box', 36, 23).prop('sf_step_ladder', 58, 23).prop('sf_tile_stack', 10, 23).prop('sf_lamp_steps', 24, 23).prop('sf_ossuary_box', 23, 12)
      .prop('extras/ex_tabula_ghost', 8, 12).prop('extras/ex_mortar_patch', 66, 8).prop('sx_tile_shards', 32, 23).hang('sc_smoke_bell', 8, 2).hang('sc_dove_lamp', 68, 2);
    lamps(K, 23, 6, 66); arms(K, 12, 34, 52);
    K.candles(23, 38, 60); K.candles(12, 48);
    K.ent('chest', 19, 12, { item: 'arms', id: r.id, far: true });
    K.foe('emberskull', 40, 6).foe('emberskull', 52, 8).foe('knitbones', 62, 23).foe('knitbones', 26, 23).foe('knitbones', 40, 12); r.debut = 'emberskull';
    r.calm = [[66, 15, 78, 23], [1, 15, 16, 23]];
  },
  // SHAFT. The Well of Bones: where the monks let the bones down. The winders come down from the Bone Rows onto its
  // head; a dog-leg under the floor turns down to the well's kerb, the Long Store east of its head, the Deep End west
  // of its foot and a wall of cold light east of it. A Bone Cantor sings on the landing: the first, alone.
  ossuary_3q(r, K) {
    Bo(K, 'os_floor_knuckles', 'os_ceil_barrel'); K.air(1, 2, 38, 47);
    K.solid(1, 23, 22, 24).solid(29, 23, 38, 24); vice(K, 15, 23);
    K.up(16, 35, 13).solid(1, 36, 15, 37).down(16, 36, 12);
    K.wall('os_bone_ends', 0, 0, 39, 49).wall('os_skull_band', 1, 26, 15, 34, 0.66).band('par_bone_rows', 1, 38, 48, { dim: 0.5 }).band('par_sil_skull_piles', 1, 38, 23, { dim: 0.3 });
    K.prop('bgobj/osb_bone_well', 32, 48, { dim: 0.06 }).prop('sf_bone_bin', 5, 36).prop('sf_bone_lamp', 12, 36).prop('sf_bone_load', 8, 48).prop('extras/ex_bone_newel', 28, 48).prop('sf_bone_bench', 33, 23).prop('sx_bone_drift', 22, 48).prop('sw_bone_chalice', 6, 20)
      .hang('sc_spoil_bucket', 26, 25).hang('sc_bone_corona', 30, 2);
    lamps(K, 48, 4); arms(K, 23, 4, 34);
    K.candles(48, 16);
    K.foe('bonecantor', 6, 36).foe('chatterskull', 23, 48).foe('chatterskull', 25, 48).foe('duskbat', 32, 2); r.debut = 'bonecantor'; r.calm = [[1, 42, 13, 48]];
  },
  // SET PIECE AT ITS END. The Long Store: four bays of stone ossuaries on two floors. He comes in high, on a bench of
  // the rock, and goes down its stair; an Ossuary Scorpion has the first bay to itself (the first of them). The east
  // half is the fossors' timber mezzanine over the racks: Pavise Bones under it, a Pitcher on it, and the boxes the
  // skulls keep coming out of on both floors, to be broken. The strongbox is at the far end of the floor; from the far
  // end of the mezzanine a flight climbs to the font over it.
  ossuary_3w(r, K) {
    Tu(K, 'os_floor_signinum', 'os_ceil_ribbed'); K.air(1, 2, 158, 22);
    K.solid(1, 15, 22, 22).down(23, 15, 8, 22); vice(K, 84, 23);
    K.up(95, 22, 11).plat(106, 157, 12, 'osp_shoring_deck').up(146, 11, 10).plat(156, 157, 2, LIP);
    K.solid(40, 2, 46, 9).plat(58, 64, 17, 'osp_ossuary_stack').plat(149, 154, 17, 'osp_ossuary_stack');   // (the east shelf: from the strongbox up through the deck to the font's flight, not back round by the stair)
    for (const x of [106.1, 120, 134, 148]) K.pole(x, 13, 23, TIMBER);
    K.wall('os_tufa_pick', 0, 0, 159, 24).wall('os_stone_ossuaries', 47, 3, 158, 21, 0.64).band('par_ossuary_store', 1, 22, 15, { dim: 0.5 });
    K.prop('bgobj/osb_ossuary_shelves', 70, 23, { dim: 0.25 }).prop('large/lg_sarcophagus', 134, 23, { dim: 0.1 }).prop('sf_step_ladder', 150, 23).prop('sf_block_rollers', 110, 23).prop('sf_tile_stack', 101, 23).prop('sf_mortar_tub', 36, 23).prop('sf_column_drum', 52, 23)
      .prop('sf_ossuary_box', 114, 12).prop('sf_lamp_steps', 122, 12).prop('sf_ossuary_box', 140, 12).prop('sf_tile_stack', 12, 15).prop('sf_lion_foot', 78, 23).prop('extras/ex_drag_marks', 124, 23).prop('sx_slab_broken', 76, 23).prop('extras/ex_tabula_ghost', 30, 10)
      .hang('sc_fossor_beam', 128, 2).hang('sc_smoke_bell', 34, 2).hang('sc_smoke_bell', 72, 2);
    lamps(K, 23, 36, 78); arms(K, 15, 10); arms(K, 23, 116, 140); arms(K, 12, 112, 138);
    K.candles(23, 50, 108, 138); K.candles(12, 124);
    K.ent('chest', 155, 23, { item: 'arms', id: r.id }).ent('chest', 61, 17, { item: 'gold', id: r.id + ':shelf' });
    K.foe('scorpion', 44, 23).foe('boneshield', 68, 23).foe('bonelobber', 114, 12).foe('chatterskull', 124, 23).foe('boneshield', 120, 23); r.debut = 'scorpion';
    r.scen = { type: 'nests', title: 'THE BROKEN BOXES', text: 'THE SKULLS COME OUT OF THE BONE-BOXES. BREAK EVERY ONE.', note: 'BREAK THE BONE-BOXES', lastTitle: 'THE STORE\'S KEEPER', lastNote: 'PUT DOWN THE KEEPER', won: 'THE STORE IS STILL', zone: [106, 2, 157, 23],
      nests: [P(116, 23), P(142, 23), P(130, 12)], ref: 'large/lg_ossuary_stack', broke: 'scenery/sf_tufa_fall', hp: 4, pool: ['chatterskull'], brood: 2, every: 150, max: 5, last: at('boneshield', 130, 23) };
  },
  // TEACH (the dead). The Burial Crossing: a small crossing under the lucernarium's foot, its floor the formae: graves
  // cut in the earth. The first Barrow Crawlers come up out of them. The Bone Nave west, the Well's head east.
  ossuary_3r(r, K) {
    Bo(K, 'os_floor_formae', 'os_ceil_smoke', 'os_tufa_pick'); K.air(1, 2, 38, 22).solid(28, 2, 38, 8); vice(K, 8, 23);
    K.wall('os_tufa_pick', 0, 0, 39, 24).wall('os_bone_ends_b', 22, 9, 38, 22, 0.66).band('par_sil_crypt', 1, 38, 23, { dim: 0.3 });
    K.prop('sf_loculus_slabs', 24, 23).prop('sf_pick_basket', 30, 23).prop('sw_votive_cross', 31, 18).prop('extras/ex_root_crack', 35, 16).prop('sx_slab_broken', 19, 23).hang('sc_root_crack', 22, 2);
    lamps(K, 23, 4, 34);
    K.candles(23, 21);
    K.foe('bonecrawler', 22, 23).foe('bonecrawler', 26, 23); r.debut = 'bonecrawler'; r.calm = [[27, 17, 38, 23], [1, 15, 19, 23]];
  },
  // SET PIECE, TEST. The Bone Nave: the monks' great work, under the Colossus's pit, on three levels. The castle's arms
  // laid in bone at its west end and before them the Barrow Giant that keeps the nave (the only one). The chapel's own
  // stair is its spine: a flight from the giant's floor up over the crypt bay to a tribune, and a second from the
  // tribune into the vault (the short way up to the font and the lord). Under the tribune the floor is sunk to the
  // crypt's earth, where the dead claw up and the trap goes down to the Deep End; east of it the nave runs on, pier by
  // pier, to the Burial Crossing's door.
  ossuary_3v(r, K) {
    Bo(K, 'os_floor_formae', 'os_ceil_bone_coffers'); K.air(1, 2, 158, 22);
    K.solid(1, 19, 40, 22).down(41, 19, 4, 22).up(73, 22, 4, 22).solid(77, 19, 158, 22);   // a rock stair at either end of the crypt: no four-row wall on the short way to the font
    K.up(40, 18, 9).solid(49, 10, 97, 11).up(88, 9, 8).plat(96, 97, 2, LIP).solid(98, 2, 101, 11);
    K.solid(1, 2, 6, 6).solid(150, 2, 158, 8); trap(r, 48, 'osp_bone_cornice');
    K.wall('os_bone_ends', 0, 0, 159, 24).wall('os_skull_band', 41, 12, 97, 22, 0.68).wall('os_vertebra_garland', 49, 2, 97, 9, 0.66, true).wall('os_bone_ends', 41, 2, 48, 9, 0.64, true)
      .band('par_arms_wall', 1, 39, 19, { dim: 0.5 }).band('par_bone_nave', 102, 158, 19, { dim: 0.5 }).band('par_sil_crypt', 41, 97, 23, { dim: 0.3 });
    K.prop('bgobj/osb_bone_arms', 16, 19, { dim: 0.08 }).prop('bgobj/osb_bone_bellcote', 136, 19, { dim: 0.15 }).prop('extras/ex_bone_column', 110, 19, { dim: 0.15 }).prop('extras/ex_bone_column', 124, 19, { dim: 0.15 }).prop('extras/ex_bone_column', 148, 19, { dim: 0.15 })
      .prop('sf_bone_chair', 32, 19).prop('sf_chasse_pillar', 9, 19).prop('sf_bone_bench', 116, 19).prop('sf_bone_cabinet', 144, 19).prop('extras/ex_bone_newel', 86, 10).prop('sf_bone_lamp', 52, 10).prop('sf_bone_lamp', 78, 10).prop('sf_prie_dieu', 66, 10)
      .prop('sx_bone_drift', 60, 23).prop('sx_bone_drift', 128, 19).prop('sw_bone_dial', 108, 10).prop('sf_ossuary_box', 58, 23).prop('extras/ex_root_crack', 70, 16)
      .hang('large/lg_bone_chandelier', 26, 2).hang('large/lg_bone_chandelier', 118, 2).hang('sc_bone_corona', 146, 9);
    lamps(K, 19, 8, 106); arms(K, 10, 58, 82); arms(K, 23, 56);
    K.candles(19, 36, 114, 142); K.candles(10, 62);
    K.ent('chest', 4, 19, { item: 'arms', id: r.id });
    K.foe('bonegiant', 24, 19).foe('bonecrawler', 63, 23).foe('bonecrawler', 69, 23).foe('knitbones', 105, 19).foe('knitbones', 124, 19).foe('knitbones', 70, 10); r.debut = 'bonegiant'; r.calm = [[138, 10, 158, 19]];
  },
  // TEST, the deepest gallery. The Deep End: the oldest rows, going down. From the Well's door the floor falls away
  // west in three broad steps of the rock, a stair cut in each, to the earth at the bottom, where the crawlers lie, the
  // Nave's winders stand and the far wayring's door is. A Cantor leads the dead of it in procession on the middle
  // steps, the first time he comes: they stand for as long as he sings.
  ossuary_3u(r, K) {
    Bo(K, 'os_floor_formae', 'os_ceil_smoke'); K.air(1, 2, 158, 22); vice(K, 8, 23);
    K.up(48, 22, 4, 22).solid(52, 19, 81, 22).up(82, 18, 4, 22).solid(86, 15, 113, 22).up(114, 14, 4, 22).solid(118, 11, 158, 22);
    K.solid(126, 2, 158, 4).solid(26, 2, 44, 9);
    K.par('par_deep_galleries', 0.5, 40, { dim: 0.3 });
    K.wall('os_bone_ends', 0, 0, 51, 24).wall('os_skull_band', 52, 0, 113, 24, 0.68).wall('os_bone_ends_b', 114, 0, 159, 24)
      .band('par_bone_rows', 1, 47, 23, { dim: 0.5 }).band('par_sil_skull_piles', 52, 81, 19, { dim: 0.3 }).band('par_bone_rows', 86, 113, 15, { dim: 0.5, dx: 240 });
    K.prop('bgobj/osb_skull_pyramid', 67, 19, { dim: 0.15 }).prop('bgobj/osb_lion_sarcophagus', 35, 23, { dim: 0.15 }).prop('large/lg_skull_rack', 22, 23, { dim: 0.1 }).prop('large/lg_bell_frame', 100, 15, { dim: 0.08 }).prop('sf_bone_lamp', 56, 19).prop('sf_bone_lamp', 90, 15).prop('sf_bone_lamp', 122, 11)
      .prop('sf_bone_load', 108, 15).prop('sf_bone_bin', 78, 19).prop('extras/ex_bone_column', 80, 19, { dim: 0.2 }).prop('sx_bone_drift', 44, 23).prop('sx_bone_drift', 146, 11).prop('sw_bone_dial', 20, 13).prop('sf_bone_bench', 136, 11)
      .hang('sc_bone_corona', 60, 2).hang('sc_bone_corona', 100, 2).hang('sc_root_crack', 20, 2);
    lamps(K, 23, 4, 46); arms(K, 19, 74); arms(K, 15, 94); arms(K, 11, 130, 152);
    K.candles(23, 30); K.candles(19, 62); K.candles(15, 104); K.candles(11, 140);
    K.ent('chest', 60, 19, { item: 'gold', id: r.id });
    K.foe('bonecrawler', 33, 23).foe('bonecrawler', 36, 23).foe('bonecrawler', 42, 23).foe('knitbones', 72, 19).foe('knitbones', 96, 15).foe('bonecantor', 106, 15).foe('knitbones', 130, 11);
    r.scen = { type: 'hunt', title: 'THE CANTOR OF THE ROWS', text: 'THE DEAD STAND WHILE HE SINGS. CUT DOWN THE CANTOR.', note: 'CUT DOWN THE CANTOR', won: 'THE ROWS ARE SILENT', zone: [52, 2, 113, 19],
      mark: { kind: 'bonecantor' }, spots: [P(64, 19), P(102, 15)], guard: [{ kind: 'knitbones', dx: 48 }, { kind: 'knitbones', dx: -48 }], pool: ['knitbones', 'chatterskull', 'knitbones'], points: [P(56, 19), P(76, 19), P(90, 15), P(110, 15), P(124, 11), P(40, 23)], max: 3, every: 130 };
  },
};
// the plan's own small rooms, and the gates and the pit, in the wing's two stones
const DRESS = {
  save: (K) => Tu(K, 'os_floor_signinum', 'os_ceil_stars').wall('os_fresco_faded', 0, 0, 39, 24, 0.62).band('par_pilgrim_chapel', 1, 38, 23, { dim: 0.45 }).prop('sf_prie_dieu', 8, 23).prop('sf_situla_stand', 28, 23).hang('sc_dove_lamp', 12, 2).hang('sc_dove_lamp', 27, 2),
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
// The Ossuary's own changes to the castle's plan. The hatches are moved to where the rooms want them, and nine doors
// are lifted off the floor of their cell (a door may stand at any height: the benches of the Long Gallery, the ledges
// over the Bone Rows, the Long Store's bench, the Deep End's top step, the Nave's raised floor, the wayring's landing).
// Seven ways are new: the Rotten Gallery's slab drops onto the Crossing's sarcophagus shelf, and the Long Gallery's
// into the chapel loft (ways only fallen through); the Crossing's west gallery opens on the Long Gallery's bench; the
// chapel loft on the gaoler's turning; the Burial Crossing on the Well's head; the chapel's own stair comes up out of
// the Bone Nave; and the Long Store's mezzanine climbs into the midway font over it.
export function planOssuary({ relink, join }) {
  relink('ossuary_3i', 'ossuary_3j', { hx: 5 }); relink('ossuary_3l', 'ossuary_3m', { hx: 5 }); relink('ossuary_3m', 'ossuary_3o', { hx: 4 }); relink('ossuary_3m', 'ossuary_3p', { hx: 32 });
  relink('ossuary_3l', 'ossuary_3r', { hx: 8 }); relink('ossuary_3n', 'ossuary_3q', { hx: 15 }); relink('ossuary_3s', 'ossuary_3w', { hx: 4 }); relink('ossuary_3v', 'ossuary_3u', { hx: 8 });
  relink('ossuary_3m', 'ossuary_br', { fa: 12 }); relink('ossuary_3n', 'ossuary_3l', { fa: 14 }); relink('ossuary_3n', 'ossuary_3s', { fa: 14 }); relink('ossuary_3w', 'ossuary_3q', { fa: 15 });
  relink('ossuary_3u', 'ossuary_3q', { fa: 11 }); relink('ossuary_3v', 'ossuary_3r', { fa: 19 }); relink('ossuary_3x', 'ossuary_bl', { fa: 15 });
  join('ossuary_3k', 39, 4, 'ossuary_3j', 39, 5, { hx: 17, drop: true });
  join('ossuary_3m', 35, 5, 'ossuary_3t', 35, 6, { hx: 10, drop: true });
  join('ossuary_3j', 38, 5, 'ossuary_3m', 37, 5, { fb: 12 });
  join('ossuary_3p', 34, 6, 'ossuary_3t', 35, 6);
  join('ossuary_3r', 37, 9, 'ossuary_3q', 38, 9);
  join('ossuary_3t', 35, 8, 'ossuary_3v', 35, 9, { hx: 12 });
  join('ossuary_bo', 42, 8, 'ossuary_3w', 42, 9, { hx: 32 });
}
