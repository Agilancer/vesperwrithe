// What hangs in the Gallery of Mirrors' fly tower (src/glassair.js runs it; painted in tools/art/castle/mirrorwork.mjs, `flat`): a stage's moon, stars, clouds, ship and sea.
import { Img, Atlas } from '../px.mjs';
import { flat } from '../castle/mirrorwork.mjs';
export function bakePack() { const A = new Atlas(512); for (const [k, w, h, ox, oy] of [['moon', 64, 64, 32, 32], ['cloud', 112, 50, 56, 32], ['wave', 240, 34, 120, 18], ['ship', 86, 72, 43, 62], ['star', 84, 40, 42, 20]]) { const I = new Img(w, h); flat(I, k, ox, oy); A.add(k, I, { ox, oy }); } return [{ name: 'glassair', atlas: A, meta: {}, lazy: true }]; }
