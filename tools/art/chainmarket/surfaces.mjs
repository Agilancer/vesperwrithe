// Chainmarket surfaces: 36 = 16 walls, 8 floors, 6 ceilings, 6 stairs (roster in the part files, brief docs/briefs/art-chainmarket.md).
// A  walls: cm_arcade_pinned | cm_drafted_marked | cm_plinth_damp | cm_shutter_barred | cm_barred_slits | cm_grille_changer | cm_oak_panelled | cm_pigeonhole_ledger
const parts = [];
for (const [f, n] of [['_surfaces_a.mjs', 'PART_A'], ['_surfaces_b.mjs', 'PART_B'], ['_surfaces_c.mjs', 'PART_C'], ['_surfaces_d.mjs', 'PART_D'], ['_surfaces_e.mjs', 'PART_E']]) {
  try { const m = await import('./' + f); parts.push(...m[n]); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
}
import { settle } from './_surfaces_kit.mjs';
// the painters build on a torus; settle() rolls the picture so the seam falls where its neighbours already agree
export const ITEMS = parts.map((i) => ({ ...i, paint() { return settle(i.paint()); } }));
