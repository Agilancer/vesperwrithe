// cloister: ledge kinds (see index.mjs, tools/art/plats.mjs), cut from the parts _plats_a ...
import { partA } from './_plats_a.mjs';
import { E } from './_plats_kit.mjs';
export const chain = E.bronze;
const parts = [partA];
export default () => parts.flatMap((p) => p());
