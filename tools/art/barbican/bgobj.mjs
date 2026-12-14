// The Barbican's 30 large background objects: gate-works facades (gatehouse, towers, guardhouses, tollbooth, winch house, barracks, stair, bridge pier ...), flat side-on,
// foot at bottom centre, light upper right. Painters live in _bgobj_a/b/c.mjs over the shared _bgobj_kit.mjs.
import { A } from './_bgobj_a.mjs';
import { B } from './_bgobj_b.mjs';
import { C } from './_bgobj_c.mjs';
export const ITEMS = [...A, ...B, ...C];
