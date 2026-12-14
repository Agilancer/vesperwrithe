// bellmourn: the surfaces group (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs). Roster in the part files:
// A timber walls: tf_brace_panels (256) | nog_herringbone | peeling_render | weatherboard_whitewash
// B stone and brick walls: ashlar_town_wall | fieldstone_cottage | flint_chequer | forge_english_brick | cathedral_blind_arcade
// C roofs and boards: slate_fishtail | clay_pantile | thatch_combed | plank_shutter_straps | board_batten_stable | lead_came_panes | shop_dado_green
// D floors: cartrut_cobbles (256) | market_earth_straw | flag_doorstep_path | smithy_flags_ash | inn_plank_boots | herringbone_brick_yard | gravel_weed_edge | nave_tiles_aisle
// E ceilings: oak_joist_plaster | thatch_underside | stable_rafters | cathedral_rib_vault | loft_plank_underside | canopy_boarding;
//   stairs: stair_dipped_stone | stair_oak_post | stair_ladder_loft | stair_stone_handrail | stair_cathedral_worn | stair_cobble_ramp
import { settle } from './_surfaces_kit.mjs';
const parts = [];
for (const [f, n] of [['_surfaces_a.mjs', 'PART_A'], ['_surfaces_b.mjs', 'PART_B'], ['_surfaces_c.mjs', 'PART_C'], ['_surfaces_d.mjs', 'PART_D'], ['_surfaces_e.mjs', 'PART_E'], ['_surfaces_f.mjs', 'PART_F']]) {
  try { const m = await import('./' + f); parts.push(...m[n]); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
}
const roll = (i) => ({ ...i, paint() { return settle(i.paint()); } });
export const ITEMS = parts.map(roll);
