// cloister: the surfaces group (see index.mjs for the contract). Roster in the part files:
// A walls (marbles) | B walls (carved, worn, hung) | C floors | D ceilings and stairs
import { PART_A } from './_surfaces_a.mjs';
import { PART_B } from './_surfaces_b.mjs';
import { PART_C } from './_surfaces_c.mjs';
import { PART_D, STAIRS } from './_surfaces_d.mjs';
import { REPLACE, EXTRA } from './_surfaces_e.mjs';
import { REPLACE as R3, REMOVE as RM3 } from './_surfaces_f.mjs';
const rk = new Set([...REPLACE, ...R3].map((i) => i.k).concat(RM3));
export const ITEMS = [...[...PART_A, ...PART_B, ...PART_C, ...PART_D, ...STAIRS].filter((i) => !rk.has(i.k)), ...REPLACE, ...EXTRA].filter((i) => !R3.some((r) => r.k === i.k) && !RM3.includes(i.k)).concat(R3);
