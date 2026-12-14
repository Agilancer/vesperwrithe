// chainmarket: ledge kinds (roster in the part files; format in tools/art/plats.mjs). The walking row is quiet limestone, oak, iron or brass; never gold or red.
// Nothing under a ledge ends in a spike; every underside is a blunt beam, a bracket or a flat course.
//  A limestone and arcade (11): cmp_arcade_coping | cmp_crowstep_ledge | cmp_corbel_course | cmp_lintel_dressed | cmp_sill_bars | cmp_well_kerb | cmp_fountain_rim | cmp_stair_landing | cmp_strong_parapet | cmp_chimney_cap | cmp_bell_gallery
//  B stalls, carts and stacks (19): cmp_counter_rule | cmp_stall_roof | cmp_awning_frame | cmp_gallows_beam | cmp_hoist_beam | cmp_scale_beam | cmp_cart_top | cmp_wagon_bed | cmp_weights_bench | cmp_padlock_crates | cmp_bale_stack | cmp_dock_edge | cmp_scaffold_plank | cmp_hatch_shelf | cmp_strongbox_top | cmp_signboard_top | cmp_bar_fence | cmp_counting_gallery | cmp_shutter_pent
//  C hung on chains or brackets (10): cmp_chain_awning_roll | cmp_chain_cargo_deck | cmp_chain_scale_pan | cmp_chain_sign_gallery | cmp_chain_bale_tray | cmp_chain_cage_floor | cmp_chain_trimmer_board | cmp_bracket_sign_beam | cmp_bracket_stall_hood | cmp_chain_ladder_gantry
import { IR } from './_plats_kit.mjs';
const parts = [];
for (const [f, fn] of [['_plats_a.mjs', 'partA'], ['_plats_b.mjs', 'partB'], ['_plats_c.mjs', 'partC'], ['_plats_d.mjs', 'partD']]) { try { const m = await import('./' + f); parts.push(...m[fn]()); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; } }
export const ITEMS = parts;
export const chain = IR;
export default () => parts;
