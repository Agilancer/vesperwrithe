// The tide's plain figures, for the game (src/tide.js) and for Node (src/areas/sunken.js, src/gindefs.js, tools/check_tide.mjs): one height for the whole quarter, in rows of the map.
export const HIGH = 14 * 25 + 9, EBB = 15 * 25 + 14, SEA = 'sunk';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// the row its face stands on in a room, `u` of the way out (0 high, 1 gone out). Over a room's head it is a row above it; under its foot, just under it (and there is none)
export const lineOf = (r, u = 0) => clamp(HIGH + (EBB - HIGH) * u - r.mapY * 25, -1, r.h);
export const seaOf = (r) => (r.liquids || []).find((l) => l.look === SEA) || null;
export const tidal = (r) => lineOf(r, 0) !== lineOf(r, 1);
// the water of a room, and the air caught in it: bells, in tiles, [x0, y0, x1, y1] (both ends in it)
export function flood(r, bells = []) { const l = { kind: 'water', look: SEA, x0: 0, x1: r.w - 1, y0: lineOf(r, 0), y1: r.h - 1, bells: bells.map(([a, b, c, d]) => [a * 16, b * 16, (c + 1) * 16, (d + 1) * 16]) }; r.liquids.push(l); return l; }
// what floats lies on it, its deck four px clear of the water, between the row it is held down under and the floor (row g.y1) it is aground on: there it stands on its own bottom, that much over the floor (DRAFT, in rows: tools/art/packs/tideworks.mjs)
export const DRAFT = { door: 1.5, punt: 1.25, stall: 1.5, swan: 1.5, gondola: 1.25 };
export const floatOf = (g, line) => clamp(line - 0.25, g.y0, g.y1 - (DRAFT[g.look] || 0));
