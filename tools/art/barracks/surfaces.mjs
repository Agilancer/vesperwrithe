// barracks: the surfaces group (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs). Roster in the part files:
// A walls (stone, lime-wash, deal, brick): bk_stone_flemish | bk_stone_english_band | bk_officers_chipped | bk_limewash_quoin | bk_stable_boarding | bk_bunk_pegwall | bk_mess_dado | bk_brick_stretcher
// B walls (more bonds): bk_brick_dressed | bk_rubble_through | bk_gate_rusticated | bk_guard_planks | bk_shutter_wall | bk_slate_hung | bk_shed_braced | bk_parapet_drain
// C floors: bk_gravel_chalk | bk_clay_parade | bk_stable_brick_straw | bk_mess_planks | bk_bunk_boards | bk_guard_slabs | bk_wallwalk_flags | bk_gate_ruts
// D ceilings and stairs: bk_ceil_joists | bk_ceil_kingpost | bk_ceil_stable | bk_ceil_rafters | bk_ceil_vault | bk_ceil_gate | bk_stair_stone | bk_stair_deal | bk_stair_tower | bk_stair_gallery | bk_stair_parade | bk_stair_walk
import { settle } from './_surfaces_kit.mjs';
const parts = [];
for (const [f, n] of [['_surfaces_a.mjs', 'PART_A'], ['_surfaces_b.mjs', 'PART_B'], ['_surfaces_c.mjs', 'PART_C'], ['_surfaces_d.mjs', 'PART_D']]) {
  try { const m = await import('./' + f); parts.push(...m[n]); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
}
// the painters build on a torus; settle() rolls the picture so the seam falls where its neighbours already agree
export const ITEMS = parts.map((i) => ({ ...i, paint() { return settle(i.paint()); } }));
