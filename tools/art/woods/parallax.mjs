// The Gallowswood's parallax strips: 24 opaque depth layers (far ridges, oakwood, colonnades, mist, river, canopy) and 12 silhouettes;
// 512 px, wrapping left-right. Depth is value, not blur: see _parallax_kit.mjs.
import { A } from './_parallax_a.mjs';
import { B } from './_parallax_b.mjs';
import { C } from './_parallax_c.mjs';
import { D } from './_parallax_d.mjs';
export const ITEMS = [...A, ...B, ...C, ...D];
