// aqueduct: ledge kinds (see index.mjs, tools/art/plats.mjs). ROSTER, 40 (h = rows from the walking line down; the walking row is always quiet stone, oak, iron or wet timber):
//  A stone: arch_ledge | spillway_lip | pier_cap | mooring_ledge | mossy_corbel | keystone_bracket | weir_crest | lime_shelf | buttress_step | broken_haunch
import { partA } from './_plats_a.mjs';
import { IR } from './_plats_kit.mjs';
export const chain = IR;
export default () => [...partA()];
