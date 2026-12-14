// Rookeries ledges (40; 10 hung on chains from eye plates): roster in the part files; format in tools/art/plats.mjs. The walking row is quiet board, tarpaper, shingle, tin, brick or stone;
// never gold or red. Nothing under a ledge ends in a spike: undersides are blunt boards, beams, brackets and rope tails.
//  A roofs and rooftop walks (10): rkp_tarpaper_ridge | rkp_shingle_ridge | rkp_tin_run | rkp_gutter_lip | rkp_chimney_base | rkp_parapet_coping | rkp_roof_terrace | rkp_stilt_walk | rkp_corbel_balcony | rkp_colonnade_gallery
//  B sheds, lofts, tanks and sills (10): rkp_eave_ledge | rkp_hood_ledge | rkp_lean_to_roof | rkp_shack_tin | rkp_loft_landing | rkp_cistern_lid | rkp_cistern_stand | rkp_keg_row | rkp_handrail_top | rkp_shutter_sill
//  C poles, beams, yards (10): rkp_pipe_run | rkp_laundry_pole | rkp_scaffold_plank | rkp_beam_ends | rkp_stoop_roof | rkp_rubbish_crest | rkp_outside_landing | rkp_withy_fence | rkp_rubble_cap | rkp_crate_stack
//  D hung on chains from eye plates (10): rkp_rope_bridge | rkp_rope_bridge_net | rkp_swing_plank | rkp_hoist_board | rkp_loft_crates | rkp_washing_deck | rkp_basket_tray | rkp_sign_shelf | rkp_rope_ladder_step | rkp_pulley_lift
import { RP } from './_plats_kit.mjs';
const parts = [];
for (const [f, fn] of [['_plats_a.mjs', 'partA'], ['_plats_b.mjs', 'partB'], ['_plats_c.mjs', 'partC'], ['_plats_d.mjs', 'partD']]) { try { const m = await import('./' + f); parts.push(...m[fn]()); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; } }
export const ITEMS = parts;
export const chain = [RP[0], RP[1], RP[2], RP[3], RP[3], RP[4]];   // hemp-grey chain links where the hung ledges' ropes run in
export default () => parts;
