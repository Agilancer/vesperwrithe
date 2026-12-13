// The Armoury's surfaces: 30 seamless 64 x 64 textures (10 wall, 8 floor, 5 ceiling, 7 stair). Parts live in _surfaces_*.mjs.
import { settle } from './_surfaces_kit.mjs';
import { WALLS } from './_surfaces_a.mjs';
import { FLOORS } from './_surfaces_b.mjs';
import { CEILINGS } from './_surfaces_c.mjs';
import { STAIRS } from './_surfaces_d.mjs';
export const ITEMS = [...WALLS, ...FLOORS, ...CEILINGS, ...STAIRS].map((it) => ({ ...it, paint: () => settle(it.paint()) }));
