// The Oubliette's ledge kinds (30), from the parts _plats_a ... _plats_c. Format: tools/art/plats.mjs.
import { E } from './_plats_kit.mjs';
import { HERO as HP } from '../palette.mjs';
// dull iron-brown links with a few pale glints
export const chain = [E.iron[1], E.iron[1], E.iron[2], HP.rust[0], E.iron[3], E.iron[4], E.iron[4]];
const parts = [];
for (const f of ['a', 'b', 'c']) { try { const m = await import(`./_plats_${f}.mjs`); parts.push(Object.values(m)[0]); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; } }
export default () => parts.flatMap((p) => p());
