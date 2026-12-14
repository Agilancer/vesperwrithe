// Cinder Quarter parallax: 36 strips of 512 (24 opaque depth layers of the furnace district and 12 silhouettes), wrapping left-right. Depth is value.
import { A } from './_parallax_a.mjs';
import { Bset } from './_parallax_b.mjs';
import { C } from './_parallax_c.mjs';
import { D } from './_parallax_d.mjs';
import { E } from './_parallax_e.mjs';
const over = new Map(E.map((it) => [it.k, it]));
export const ITEMS = [...A, ...Bset, ...C, ...D].map((it) => over.get(it.k) || it);
