// woods: the surfaces group (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs). Roster at the top of _surfaces_a.mjs.
import { settle } from './_surfaces_kit.mjs';
import { PART_A } from './_surfaces_a.mjs';
let more = [];
for (const m of ['_surfaces_b.mjs', '_surfaces_c.mjs', '_surfaces_d.mjs']) { try { const x = await import('./' + m); more = more.concat(x.PART || []); } catch (e) { if (!/Cannot find module|ERR_MODULE_NOT_FOUND/.test(String(e))) throw e; } }
const roll = (i) => ({ ...i, paint() { return settle(i.paint()); } });
export const ITEMS = [...PART_A, ...more].map(roll);
