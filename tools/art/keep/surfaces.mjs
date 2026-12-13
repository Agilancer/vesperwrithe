// The Keep's surfaces: 30 seamless 64 x 64 textures (10 wall, 8 floor, 5 ceiling, 7 stair). Parts live in _surfaces_*.mjs.
import { settle } from './_surfaces_kit.mjs';
import { WALLS } from './_surfaces_a.mjs';
export const ITEMS = [...WALLS].map((it) => ({ ...it, paint: () => settle(it.paint()) }));
