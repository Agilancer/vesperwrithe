// barbican: the surfaces group (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs). Roster in the part files:
// A dressed-stone walls: bb_ashlar_rack | bb_ashlar_flemish | bb_ashlar_bracket_soot | bb_granite_chipped | bb_slate_rubble | bb_passage_scraped
// B corbels, slits, iron and grid: bb_machicolation_course | bb_arrowslit_wall | bb_iron_banded | bb_portcullis_grid | bb_gate_plate | bb_guardpost_planks
// C timber, wash and brick: bb_tarred_hoarding | bb_whitewash_peeling | bb_brick_tallies | bb_winch_timber
// D floors: bb_gate_flags_ruts | bb_toll_cinders | bb_wallwalk_flags_gutter | bb_carriageway_setts | bb_guardroom_boots | bb_iron_grate_walk | bb_earth_straw | bb_winch_slate_trough
// E ceilings: bb_passage_vault_slot | bb_barrel_vault_ashlar | bb_guard_joists | bb_portcullis_roof_slots | bb_machicolation_underside | bb_beams_chain_eyes
// F stairs: bb_stair_tower_worn | bb_stair_walk_rail | bb_stair_winch_timber | bb_stair_rope_rail | bb_stair_newel_post | bb_stair_cart_ramp
import { settle } from './_surfaces_kit.mjs';
import { PART_G } from './_surfaces_g.mjs';
const parts = [];
for (const [f, n] of [['_surfaces_a.mjs', 'PART_A'], ['_surfaces_b.mjs', 'PART_B'], ['_surfaces_c.mjs', 'PART_C'], ['_surfaces_d.mjs', 'PART_D'], ['_surfaces_e.mjs', 'PART_E'], ['_surfaces_f.mjs', 'PART_F']]) {
  try { const m = await import('./' + f); parts.push(...m[n]); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
}
// round two: the critic's replacements swap in by key (or `replaces`)
for (const g of PART_G) { const i = parts.findIndex((p) => p.k === (g.replaces || g.k)); if (i < 0) throw new Error('no slot for ' + g.k); parts[i] = g; }
// the painters build on a torus; settle() rolls the picture so the seam falls where its neighbours already agree
export const ITEMS = parts.map((i) => ({ ...i, paint() { return settle(i.paint()); } }));
