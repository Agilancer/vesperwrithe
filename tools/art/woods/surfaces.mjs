// woods: the surfaces group (36 = 16 walls, 8 floors, 6 ceilings, 6 stairs). The roster is at the top of _surfaces_a.mjs.
// Every picture is painted on a torus (seamless by construction); `settle` only rolls the cut to where the picture is calm .
import { settle } from './_surfaces_kit.mjs';
import { PART_A } from './_surfaces_a.mjs';
import { PART as B } from './_surfaces_b.mjs';
import { PART as C } from './_surfaces_c.mjs';
import { PART as D } from './_surfaces_d.mjs';
import { REPL } from './_surfaces_e.mjs';
const roll = (i) => ({ ...i, paint() { return settle(i.paint()); } });
export const ITEMS = [...PART_A, ...B, ...C, ...D].map((i) => REPL[i.k] || i).map(roll);
