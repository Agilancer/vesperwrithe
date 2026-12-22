// The surveyor's stand and his chart (painter: tools/art/charts.mjs; src/charts.js says where the stands are): the lazy pack `charts`.
import { Atlas } from '../px.mjs';
import { chartFrames } from '../charts.mjs';
export function bakePack() { const atlas = new Atlas(128); for (const f of chartFrames()) atlas.add(f.name, f.img, { ox: f.ox, oy: f.oy }); return [{ name: 'charts', atlas, meta: {} }]; }
