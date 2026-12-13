// cloister: the surfaces group (see index.mjs for the contract). Roster in the part files:
// A walls (marbles) | B walls (carved, worn, hung) | C floors | D ceilings and stairs
import { PART_A } from './_surfaces_a.mjs';
import { PART_B } from './_surfaces_b.mjs';
export const ITEMS = [...PART_A, ...PART_B];
