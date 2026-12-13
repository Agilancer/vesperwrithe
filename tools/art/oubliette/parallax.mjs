// The Oubliette's parallax strips (see index.mjs for the contract). 30 strips: 18 opaque back walls, 12 silhouettes (alpha).
import { A } from './_parallax_a.mjs';
import { B } from './_parallax_b.mjs';
import { C } from './_parallax_c.mjs';
import { D } from './_parallax_d.mjs';
export const ITEMS = [...A, ...B, ...C, ...D];
