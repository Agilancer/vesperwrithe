// What every area's ledge painter (tools/art/plats/<area id>.mjs, see ../plats.mjs) shares: the brushes, the part
// makers, the walking slab and the outline that leaves the walking line clean.
export * from '../deco/_brush.mjs';
import { outline, idx } from '../deco/_brush.mjs';

export const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
// the walking slab: `rows` of colour from the top, the west end a step darker, the east a step lighter under the top row
export function slab(img, n, rows, R, mark) { const W = n * 16; rows.forEach((t, y) => { for (let x = 0; x < W; x++) { let v = t; if (y > 0 && x === 0) v -= 1; if (y > 0 && y < rows.length - 1 && x === W - 1) v += 1; if (mark) v += mark(x, y) || 0; img.px(x, y, idx(R, v)); } }); }
export const fin = (img, OL) => outline(img, OL, { only: (x, y) => y >= 1 });   // the walking line stays clean: nothing is drawn over it
