// The last card of the credits (src/ending.js): the pack `family`, lazy. Pictures and how they are made: tools/art/family.mjs.
//   dusk, day    the three of them before the sun is up and after it; the one is drawn over the other through an ordered grid
//   blink_*      somebody's eyes shut, laid over `day`
//   frame        the gilt frame round it (its origin is the picture's own corner)
import { Atlas } from '../px.mjs';
import { pictures, W, HH, EDGE } from '../family.mjs';
export function bakePack() { const atlas = new Atlas(512); for (const [n, p] of Object.entries(pictures())) atlas.add(n, p.img, { ox: p.ox || 0, oy: p.oy || 0 }); return [{ name: 'family', atlas, meta: { size: [W, HH, EDGE] } }]; }
