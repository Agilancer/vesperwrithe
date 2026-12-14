// lab: ledge kinds (see index.mjs, tools/art/plats.mjs). ROSTER, 40 (h = rows from the walking line down; the walking row is always quiet copper, iron, stone, slate or oak; glass and liquid sit below it):
//  A benches, shelves, hood: copper_bench | bench_bottle_rack | jar_shelf | iron_grating_walk | glass_slab_brackets | furnace_hood_lip | flue_ledge | pipe_run_collars | copper_gutter | crucible_rack
//  B workshop: stool_plank | apparatus_gantry | lead_sheet_shelf | brick_oven_shelf | bellows_plank | crate_stack | slate_bench | drying_rack | copper_flange_plate | clamp_rail
//  C stone and metal: obsidian_outcrop | crystal_pocket_ledge | corbel_verdigris | glass_end_catwalk | pipe_tray_ledge | cauldron_rim | copper_tank_lid | alembic_shoulder | tile_counter | mortar_block
//  D hung on bronze chains: scale_pan | chain_tray | pulley_platform | worm_coil_walk | stirrup_plank | vat_gangway | hung_jar_shelf | crucible_cradle | glass_slab_hung | carboy_basket
import { E } from './_plats_kit.mjs';
const parts = [];
for (const [f, fn] of [['_plats_a.mjs', 'partA'], ['_plats_b.mjs', 'partB'], ['_plats_c.mjs', 'partC'], ['_plats_d.mjs', 'partD']]) { try { const m = await import('./' + f); parts.push(...m[fn]()); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; } }
export const chain = E.bronze;
export default () => parts;
