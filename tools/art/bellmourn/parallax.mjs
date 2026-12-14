// Bellmourn's parallax strips: 24 opaque (dusk sky, a cold far town, a nearer layer of real houses) and 12 silhouettes; 512 px, wrap left-right.
import { A } from './_parallax_a.mjs';
import { B } from './_parallax_b.mjs';
import { C } from './_parallax_c.mjs';
import { D } from './_parallax_d.mjs';
export const ITEMS = [...A, ...B, ...C, ...D];
