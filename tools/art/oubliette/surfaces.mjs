// The Oubliette's surfaces: 30 seamless 64 x 64 textures (10 wall, 8 floor, 5 ceiling, 7 stair). Parts live in _surfaces_*.mjs.
import { settle } from './_surfaces_kit.mjs';
import { WALLS } from './_surfaces_a.mjs';
let FLOORS = [], CEILINGS = [], STAIRS = [];
try { ({ FLOORS } = await import('./_surfaces_b.mjs')); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
try { ({ CEILINGS } = await import('./_surfaces_c.mjs')); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
try { ({ STAIRS } = await import('./_surfaces_d.mjs')); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
export const ITEMS = [...WALLS, ...FLOORS, ...CEILINGS, ...STAIRS].map((it) => ({ ...it, paint: () => settle(it.paint()) }));
