// The Undercroft's surfaces: 30 seamless 64 x 64 textures (12 walls, 8 floors, 5 ceilings, 5 stairs). Parts live in _surfaces_*.mjs (roster at the top of _surfaces_a.mjs).
import { settle } from './_surfaces_kit.mjs';
import { WALLS_A } from './_surfaces_a.mjs';
import { WALLS_B } from './_surfaces_b.mjs';
import { FLOORS } from './_surfaces_c.mjs';
import { CEILINGS, STAIRS } from './_surfaces_d.mjs';
export const ITEMS = [...WALLS_A, ...WALLS_B, ...FLOORS, ...CEILINGS, ...STAIRS].map((it) => ({ ...it, paint: () => settle(it.paint()) }));
