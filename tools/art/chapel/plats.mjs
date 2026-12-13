// chapel: ledge kinds (see index.mjs, tools/art/plats.mjs). Roster at the top of _plats_a.mjs (40 kinds, 10 hung on black iron chains).
import { partA } from './_plats_a.mjs';
import { partB } from './_plats_b.mjs';
import { partC } from './_plats_c.mjs';
import { partD } from './_plats_d.mjs';
import { E } from './_plats_kit.mjs';
import { FIX } from './_plats_fix.mjs';
export const chain = E.iron;   // the hung kinds hang on black iron chains
const parts = [partA, partB, partC, partD];
export default () => parts.flatMap((p) => p()).map((k) => FIX[k.k] || k);
