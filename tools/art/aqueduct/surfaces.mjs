// aqueduct: the surfaces group (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs).
import { settle } from './_surfaces_kit.mjs';
import { PART_A } from './_surfaces_a.mjs';
import { PART_B } from './_surfaces_b.mjs';
import { PART_C } from './_surfaces_c.mjs';
import { CEIL, STAIRS } from './_surfaces_d.mjs';
const roll = (i) => ({ ...i, paint() { return i.noRoll ? i.paint() : settle(i.paint()); } });
export const ITEMS = [...PART_A, ...PART_B, ...PART_C, ...CEIL, ...STAIRS].map(roll);
