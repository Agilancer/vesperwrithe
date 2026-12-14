// cinder: the surfaces group (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs). Roster in the part files:
// A fired and cast walls: ci_clinker_signature | ci_clinker_english | ci_slag_blocks | ci_charred_planks | ci_ribbed_plate | ci_sheet_iron | ci_arch_springers | ci_chimney_breast
// B more walls: ci_halfbrick_slits | ci_soot_fans | ci_tarred_boards | ci_firebrick_lining | ci_spalled_render | ci_strapped_shed | ci_rubble_quoins | ci_quench_wet
// C floors: ci_ash_drift | ci_coke_breeze | ci_coaldust_flags | ci_clinker_bed | ci_iron_floor_plates | ci_scorched_planks | ci_brick_on_edge | ci_slag_setts
// D ceilings: ci_ceil_charred_beams | ci_ceil_brick_barrel | ci_ceil_iron_purlins | ci_ceil_hoist_joists | ci_ceil_sawtooth | ci_ceil_flue_ribs
// E stairs: ci_stair_brick_nosing | ci_stair_ribbed_plate | ci_stair_coalshed | ci_stair_slag | ci_stair_flue_rail | ci_stair_iron_ladder
import { settle } from './_surfaces_kit.mjs';
const parts = [];
for (const [f, n] of [['_surfaces_a.mjs', 'PART_A'], ['_surfaces_b.mjs', 'PART_B'], ['_surfaces_c.mjs', 'PART_C'], ['_surfaces_d.mjs', 'PART_D'], ['_surfaces_e.mjs', 'PART_E']]) {
  try { const m = await import('./' + f); parts.push(...m[n]); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
}
// the painters build on a torus; settle() rolls the picture so the seam falls where its neighbours already agree
export const ITEMS = parts.map((i) => ({ ...i, paint() { return settle(i.paint()); } }));
