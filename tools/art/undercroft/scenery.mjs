// undercroft scenery: 80 hand-scale props (40 floor, 20 wall, 10 hung, 10 low front pieces), split in part files.
// Roster in each _scenery_*.mjs header. Flames: { img, flames: [[x,y]] }.
import { ITEMS as A } from './_scenery_a.mjs';
import { ITEMS as B } from './_scenery_b.mjs';
import { ITEMS as C } from './_scenery_c.mjs';
import { ITEMS as D } from './_scenery_d.mjs';
import { ITEMS as E5 } from './_scenery_e.mjs';
export const ITEMS = [...A, ...B, ...C, ...D, ...E5];
