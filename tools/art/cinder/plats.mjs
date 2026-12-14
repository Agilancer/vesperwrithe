// cinder: ledge kinds (roster in the part files; format in tools/art/plats.mjs). The walking row is quiet brick, iron, oak or slag;
// never gold or red; undersides are blunt and square; nothing points down.
//  A wall tops and roofs (10): cip_brick_coping | cip_slag_ledge | cip_corbel_shelf | cip_furnace_hood | cip_eave_board | cip_lean_to_sheet | cip_sawtooth_run | cip_kiln_top | cip_shed_roof | cip_charred_beam
//  B water, wagons and timber (10): cip_trough_rim | cip_quench_tub | cip_wagon_bed | cip_rail_truck | cip_coal_heap | cip_clinker_tip | cip_ash_crest | cip_workbench | cip_bellows_board | cip_stump_row
//  C iron work and shelves (10): cip_ingot_mould_rack | cip_hopper_lip | cip_rib_walkway | cip_gantry_ribs | cip_stair_landing | cip_chute_hatch | cip_girder_deck | cip_lattice_stringer | cip_picket_top | cip_flue_pipe
//  D hung on iron chains (10): cip_chain_skip | cip_chain_hoist | cip_chain_cradle | cip_chain_slag_pan | cip_chain_quench_tray | cip_chain_sign_gallery | cip_chain_grating | cip_chain_lintel | cip_chain_flue_hood | cip_chain_ladder
import { IR } from './_plats_kit.mjs';
const parts = [];
for (const [f, fn] of [['_plats_a.mjs', 'partA'], ['_plats_b.mjs', 'partB'], ['_plats_c.mjs', 'partC'], ['_plats_d.mjs', 'partD']]) { try { const m = await import('./' + f); parts.push(...m[fn]()); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; } }
export const ITEMS = parts;
export const chain = IR;
export default () => parts;
