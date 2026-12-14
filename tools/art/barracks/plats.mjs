// barracks: ledge kinds (roster in the part files; format in tools/art/plats.mjs). The walking row is quiet stone, deal, slate, brick or straw; never gold or red.
//  A wall-walks and roofs (10): bkp_coping_run | bkp_parapet_walk | bkp_flag_walk_drain | bkp_slate_ridge | bkp_gable_step | bkp_stack_cap | bkp_roof_terrace | bkp_tower_top | bkp_stable_ridge | bkp_gatehouse_leads
//  B galleries and sills (10): bkp_barrack_gallery | bkp_gallery_stair_landing | bkp_corbel_balcony | bkp_window_sill | bkp_stringer_landing | bkp_hay_loft_floor | bkp_eave_ledge | bkp_porch_roof | bkp_bell_frame_deck | bkp_officers_balcony
//  C yard furniture (10): bkp_trough_rim | bkp_wagon_bed | bkp_hay_bale_row | bkp_target_butt_top | bkp_mounting_block | bkp_stone_step_run | bkp_water_butt_lid | bkp_woodpile_top | bkp_drill_beam | bkp_well_curb
//  D hung on chains, rope or brackets (10): bkp_chain_swing_plank | bkp_hoist_platform | bkp_loft_trap_ladder_step | bkp_rope_bridge_gap | bkp_chain_gallery | bkp_beam_crane_board | bkp_water_tower_gantry | bkp_bracket_shelf | bkp_gate_beam_walk | bkp_scaffold_plank
import { I } from './_plats_kit.mjs';
const parts = [];
for (const [f, fn] of [['_plats_a.mjs', 'partA'], ['_plats_b.mjs', 'partB'], ['_plats_c.mjs', 'partC'], ['_plats_d.mjs', 'partD']]) { try { const m = await import('./' + f); parts.push(...m[fn]()); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; } }
export const ITEMS = parts;
export const chain = I;
export default () => parts;
