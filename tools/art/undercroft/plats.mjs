// The Undercroft's ledge kinds (40, 10 hung on chains), cut from the parts _plats_a ... _plats_e. Format: tools/art/plats.mjs. Roster at the top of _plats_a.mjs.
import { partA } from './_plats_a.mjs';
import { partB } from './_plats_b.mjs';
import { partC } from './_plats_c.mjs';
import { partD } from './_plats_d.mjs';
import { partE } from './_plats_e.mjs';
import { partF } from './_plats_f.mjs';
import { E } from './_plats_kit.mjs';
export const chain = [E.iron[1], E.iron[2], E.iron[3], E.iron[3], E.iron[4], E.iron[5], E.iron[5]];
const parts = [partA, partB, partC, partD, partE];
export default () => { const redo = new Map(partF().map((k) => [k.k, k])); return parts.flatMap((p) => p()).map((k) => redo.get(k.k) || k); };
