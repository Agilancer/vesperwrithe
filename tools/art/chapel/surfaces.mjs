// chapel: the surfaces group (see index.mjs). 36 surfaces designed from the chapel's own world: glass, carved limestone, brass, oak, oxblood cloth.
// Most are 128 x 128 tori (one organised design each, no 32 or 64 px stamp); stairs are 64 x 64 (four 16 px rises). Part files:
// A (walls, glass and carved stone)  lancet_glass_row  rose_window_wall  lily_limestone  interlaced_arcade
// B (walls, plaster / oak / brass)   saints_plaster  choir_screen_tracery  brass_effigies  tooled_ashlar
// C (walls)  painted_false_joints  reredos_niches  bell_louvres  salt_bloom_stone  oxblood_hanging  raven_corbel_table  broken_glass_window  oak_bell_wainscot
// D (floors) encaustic_lily_roundel  brass_strip_flags  effigy_slabs  tumbling_block_marble  cosmati_roundel  glass_strewn_flags  lily_grille_flags  wax_splashed_flags
// E (ceilings) blue_star_vault  angel_roof_panels  fan_vault_cones  leaking_vault  bell_loft_joists  lierne_star_vault
// F (stairs) stair_nave_brass  stair_bell_tower  stair_crypt_salt  stair_chancel_runner  stair_choir_oak  stair_lily_risers
import { PART_A } from './_surfaces_a.mjs';
import { PART_B } from './_surfaces_b.mjs';
import { PART_C } from './_surfaces_c.mjs';
import { PART_D } from './_surfaces_d.mjs';
import { PART_E } from './_surfaces_e.mjs';
import { PART_F } from './_surfaces_f.mjs';
import { PART_G } from './_surfaces_g.mjs';
import { rolled } from './_surfaces_kit.mjs';
// G is the critics' first-round rebuild: each of its pieces replaces the first draft of the same key (the drafts stay in A..F).
// Walls, floors and ceilings are rolled to their calmest seam (a joint or a rail may not sit on the wrap); stairs keep their rows.
const REDO = new Map(PART_G.map((it) => [it.k, it]));
const all = [...PART_A, ...PART_B, ...PART_C, ...PART_D, ...PART_E].map((it) => REDO.get(it.k) || it);
export const ITEMS = [...rolled(all), ...PART_F.map((it) => REDO.get(it.k) || it)];
