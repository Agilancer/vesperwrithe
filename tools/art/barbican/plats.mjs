// barbican: ledge kinds (roster in the part files; format in tools/art/plats.mjs). The walking row is quiet stone, oak or iron; never gold or red.
//  A stone and wall-top (14): bbp_walk_gutter | bbp_walk_corbels | bbp_merlon_loop | bbp_crenel_sill | bbp_coping_round | bbp_tower_floor | bbp_lead_roofwalk | bbp_stair_landing | bbp_buttress_weathering | bbp_slot_lintel | bbp_embrasure_sill | bbp_well_kerb | bbp_rubble_top | bbp_corbel_brackets
//  B timber and yard stacks (17, with bbp_gallery_board): bbp_hoarding_gallery | bbp_tollbooth_roof | bbp_guardpost_roof | bbp_winch_beam | bbp_capstan_deck | bbp_axle_beam | bbp_scaffold_plank | bbp_ladder_head | bbp_timber_landing | bbp_crate_stack | bbp_cart_bed | bbp_barrel_row | bbp_sandbag_wall | bbp_kennel_roof | bbp_rack_top | bbp_lamp_arm
//  C hung on iron chains or brackets (10): bbp_chain_cradle | bbp_chain_sally_stage | bbp_chain_hoist_deck | bbp_chain_trimmer_board | bbp_chain_dropbar_floor | bbp_chain_sentry_perch | bbp_chain_powder_pallet | bbp_chain_banner_plank | bbp_chain_bell_board | bbp_chain_vat_plank
import { IR } from './_plats_kit.mjs';
const parts = [];
for (const [f, fn] of [['_plats_a.mjs', 'partA'], ['_plats_b.mjs', 'partB'], ['_plats_c.mjs', 'partC']]) { try { const m = await import('./' + f); parts.push(...m[fn]()); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; } }
export const ITEMS = parts;
export const chain = IR;
export default () => parts;
