// aqueduct: the surfaces group (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs).
import { settle } from './_surfaces_kit.mjs';
import { PART_A } from './_surfaces_a.mjs';
import { PART_B } from './_surfaces_b.mjs';
const roll = (i) => ({ ...i, paint() { return settle(i.paint()); } });
export const ITEMS = [...PART_A, ...PART_B].map(roll);
