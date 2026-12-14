// aqueduct: ledge kinds (see index.mjs, tools/art/plats.mjs). ROSTER, 40 (h = rows from the walking line down; the walking row is always quiet stone, oak, iron or wet timber):
//  A stone: sluice_sill | spillway_lip | pier_cap | mooring_ledge | mossy_corbel | keystone_bracket | weir_crest | lime_shelf | buttress_step | broken_haunch
//  B oak and timber: lock_beam | plank_walk | boom_log | trestle_bridge | punt_hull | barrel_row | crate_sacks | net_crossbar | tide_gauge_top | lantern_beam
//  C iron and works (two more of stone and wicker): truss_grating | rusted_girder | sluice_head | pipe_run | pump_top | cistern_rim | paddle_boards | windlass_deck | trap_lid | tiered_cornice
//  D hung on iron chains: chain_planks | hung_grating | reed_raft | hung_slab | boat_thwart | hung_sluice_board | stave_panel | boiler_plate | lashed_poles | hung_pallet
import { partA } from './_plats_a.mjs';
import { partB } from './_plats_b.mjs';
import { partC } from './_plats_c.mjs';
import { partD } from './_plats_d.mjs';
import { IR } from './_plats_kit.mjs';
export const chain = IR;
export default () => [...partA(), ...partB(), ...partC(), ...partD()];
