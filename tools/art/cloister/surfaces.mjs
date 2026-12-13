// cloister: the surfaces group (see index.mjs for the contract). Roster in the part files:
// A walls (marbles) | B walls (carved, worn, hung) | C floors | D ceilings and stairs
import { PART_A } from './_surfaces_a.mjs';
import { PART_B } from './_surfaces_b.mjs';
import { PART_C } from './_surfaces_c.mjs';
import { PART_D, STAIRS } from './_surfaces_d.mjs';
import { REPLACE, EXTRA } from './_surfaces_e.mjs';
const rk = new Set(REPLACE.map((i) => i.k));
export const ITEMS = [...[...PART_A, ...PART_B, ...PART_C, ...PART_D, ...STAIRS].filter((i) => !rk.has(i.k)), ...REPLACE, ...EXTRA];
