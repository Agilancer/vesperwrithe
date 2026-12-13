// cloister: ledge kinds (see index.mjs, tools/art/plats.mjs), cut from the parts _plats_a ...
import { partA } from './_plats_a.mjs';
import { partB } from './_plats_b.mjs';
import { partC } from './_plats_c.mjs';
import { E } from './_plats_kit.mjs';
export const chain = E.bronze;
const parts = [partA, partB, partC];
export default () => parts.flatMap((p) => p());
