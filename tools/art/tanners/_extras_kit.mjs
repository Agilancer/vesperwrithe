// Tanners' Steps extras kit: decals, trims, columns and light fixtures, drawn with the showpiece kit's materials (mixed rubble, dressed
// kerb stone, Flemish setting brick, wet black oak, lead, copper, dull dyes, lime). Decals are flat stains laid on whatever wall or floor
// they meet: no outline, no backing. Lights return `flames` (the game lights the flame; nothing hot is baked).
export * from './_large_kit.mjs';
import { Img, outline, OL } from './_large_kit.mjs';
// an item: a w x h picture painted by fn(img) (which may return flame points); o.ol outlines it (props, trims, columns; not stains)
export const D = (k, title, at, w, h, fn, extra = {}) => ({ k, title, at, layer: 'back', ...extra, paint: () => { const img = new Img(w, h); const fl = fn(img); if (extra.ol) outline(img, OL); return fl && fl.length ? { img, flames: fl } : img; } });
// set a wall item's anchor from its cropped size so its lowest row sits `foot` px over the floor
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)] }; }
