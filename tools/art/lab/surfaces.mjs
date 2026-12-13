// lab: the surfaces group (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs). Roster in the part files:
// A walls (128): soot_brick_chalk | copper_plate_patina | lead_wiped_seams | obsidian_fissures | splash_tile_white | reagent_plaster_drips | oak_wainscot_straps | bottle_end_glass
// B walls: slag_clinker | sulphur_crust | salt_bloom_brick | pipe_collar_wall | mortar_relief_tiles | zodiac_copper_sheets (256) | honeycomb_tile | firebrick_glaze
// C floors: checker_burn_holes | chalk_circle_slate (256) | acid_etched_slate | copper_grating_drain | scorched_hearth_flags | glass_lens_floor | wet_lead_sheet | herringbone_stained_brick
// D ceilings: sooted_groin_vault | copper_rib_plate | glass_lantern_roof | hanging_pipe_ceiling | flue_beam_lattice | star_chart_vault; stairs: stair_diamond_iron | stair_sooted_pits | stair_copper_nosed | stair_ladder_loft | stair_grating_ramp | stair_drain_steps
import { settle } from './_surfaces_kit.mjs';
import { PART_A } from './_surfaces_a.mjs';
const parts = [PART_A];
for (const f of ['_surfaces_b.mjs', '_surfaces_c.mjs', '_surfaces_d.mjs']) { try { const m = await import('./' + f); parts.push(...Object.values(m)); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; } }
const roll = (i) => ({ ...i, paint() { return settle(i.paint()); } });
export const ITEMS = parts.flat().map(roll);
