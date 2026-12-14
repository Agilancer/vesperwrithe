// woods: ledge kinds (see index.mjs, tools/art/plats.mjs). The roster of all 40 is at the top of _plats_a.mjs.
import { E } from './_plats_kit.mjs';
import { partA } from './_plats_a.mjs';
let parts = [partA];
for (const m of ['_plats_b.mjs', '_plats_c.mjs', '_plats_d.mjs']) { try { const x = await import('./' + m); parts.push(Object.values(x)[0]); } catch (e) { if (!/Cannot find module|ERR_MODULE_NOT_FOUND/.test(String(e))) throw e; } }
export const chain = E.wood;      // the ropes the hung kinds hang on
export default () => parts.flatMap((p) => p());
