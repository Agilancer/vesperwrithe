// The Armoury's ledge kinds (30), cut from the parts _plats_a ... _plats_d. Format: tools/art/plats.mjs.
import { partA } from './_plats_a.mjs';
import { partB } from './_plats_b.mjs';
import { partC } from './_plats_c.mjs';
import { partD } from './_plats_d.mjs';
import { E } from './_plats_kit.mjs';
export const chain = [E.iron[1], E.iron[2], E.iron[3], E.iron[3], E.iron[4], E.iron[5], E.iron[5]];
const parts = [partA, partB, partC, partD];
export default () => parts.flatMap((p) => p());
