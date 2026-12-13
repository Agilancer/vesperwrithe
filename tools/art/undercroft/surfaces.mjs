// The Undercroft's surfaces: 30 seamless 64 x 64 textures (12 walls, 8 floors, 5 ceilings, 5 stairs). Parts live in _surfaces_*.mjs (roster at the top of _surfaces_a.mjs).
import { settle } from './_surfaces_kit.mjs';
import { WALLS_A } from './_surfaces_a.mjs';
import { WALLS_B } from './_surfaces_b.mjs';
import { FLOORS } from './_surfaces_c.mjs';
import { CEILINGS, STAIRS } from './_surfaces_d.mjs';
import { REDO_SETTLED as REDO } from './_surfaces_f.mjs';
import { WALLS_E, CEILING_E, STAIR_E } from './_surfaces_e.mjs';
const NEW = new Map(REDO.map((r) => [r.k, r]));
export const ITEMS = [...WALLS_A, ...WALLS_B, ...WALLS_E, ...FLOORS, ...CEILINGS, ...CEILING_E, ...STAIRS, ...STAIR_E].map((it) => NEW.get(it.k) || it).map((it) => (NEW.has(it.k) ? it : { ...it, paint: () => settle(it.paint()) }));
