// Rookeries surfaces: 36 = 16 walls, 8 floors, 6 ceilings, 6 stairs (roster in the part files; brief docs/briefs/art-rookeries.md).
//  A walls 1 (part A): rk_board_batten | rk_weatherboard | rk_limewash_lath | rk_lattice_render | rk_tar_lap | rk_tin_patched | rk_shack_lashed | rk_patch_boards
//  B walls 2 (part B): rk_damp_boards | rk_brick_breast | rk_nogging | rk_rubble_sill | rk_shutter_row | rk_felt_batten | rk_hurdle | rk_scaffold_wall
//  C floors (part C): rk_lane_mud | rk_plank_deck | rk_felt_roof | rk_earth_straw | rk_worn_boards | rk_shingle_walk | rk_flags_dirt | rk_rag_rug
//  D ceilings and stairs (part D): rk_ceil_lath | rk_ceil_rafters | rk_ceil_soffit | rk_ceil_truss | rk_ceil_hooks | rk_ceil_shingle | rk_stair_outside | rk_stair_worn | rk_stair_ladder | rk_stair_rubble | rk_stair_shingle | rk_stair_rope
const parts = [];
for (const [f, n] of [['_surfaces_a.mjs', 'PART_A'], ['_surfaces_b.mjs', 'PART_B'], ['_surfaces_c.mjs', 'PART_C'], ['_surfaces_d.mjs', 'PART_D']]) {
  try { const m = await import('./' + f); parts.push(...m[n]); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
}
import { settle } from './_surfaces_kit.mjs';
// the painters build on a torus; settle() rolls the picture so the seam falls where its neighbours already agree
export const ITEMS = parts.map((i) => ({ ...i, paint() { return settle(i.paint()); } }));
