// The Armoury's scenery: 50 normal-size props (a knee to a man high). Helper painters live in _scenery_*.mjs.
import { ITEMS as A } from './_scenery_a.mjs';
import { ITEMS as B } from './_scenery_b.mjs';
import { ITEMS as C } from './_scenery_c.mjs';
import { ITEMS as D } from './_scenery_d.mjs';
import { ITEMS as E_ } from './_scenery_e.mjs';
import { REPLACE } from './_scenery_f.mjs';
export const ITEMS = [...A, ...B, ...C, ...D, ...E_].filter((it) => !(it.k in REPLACE || ['hung_shield', 'chain_swag', 'shield_rows'].includes(it.k))).concat(Object.values(REPLACE));
