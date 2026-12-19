// bellmourn: ledge kinds (roster in the part files; format in tools/art/plats.mjs). The walking row is quiet oak, stone, slate, clay or canvas; stripes, signs and bronze hang BELOW it.
//  A roofs, galleries and signs: balcony_oak_apron | jetty_bressummer | slate_eave | pantile_eave | thatch_eave | shop_awning_frame | inn_sign_beam | sign_gallows_bracket | porch_hood | stable_roof_gutter
//  B carts, wells, stalls, yard stacks: cart_tarp_top | flat_cart_sacks | well_roof_shingle | well_kerb_top | stall_counter | cask_row | crate_stack | woodpile_ends | forge_hood_lip | beam_over_yard
//  C stone and wall-top: flowerbox_ledge | lintel_ledge | string_course | wallwalk_floor | merlon_top | gatehouse_beam | buttress_weathering | bell_corbel_cornice | belfry_floor | bell_frame_beam
//  D hung on iron chains (10): chain_market_awning | chain_cargo_deck | chain_basket_plank | chain_hay_hoist_deck | chain_scaffold_slung | chain_sign_board_deck | chain_painter_cradle | chain_sack_pallet | chain_ringers_loft | chain_barrow_plank
import { IR } from './_plats_kit.mjs';
const parts = [];
for (const [f, fn] of [['_plats_a.mjs', 'partA'], ['_plats_b.mjs', 'partB'], ['_plats_c.mjs', 'partC'], ['_plats_d.mjs', 'partD']]) { try { const m = await import('./' + f); parts.push(...m[fn]()); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; } }
export const ITEMS = parts;
export const chain = IR;
export { HANGERS as hangers } from './_plats_d.mjs';
export default () => parts;
