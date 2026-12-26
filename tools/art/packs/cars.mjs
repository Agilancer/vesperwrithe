// The cars of the lifts he works by their lever (`lift` with `stops`: src/lever.js): a lazy pack of their own, asked for only by a room that has one.
// Painted by tools/art/gins/cars.mjs: a car in each stuff, three tiles wide and four, and the lever at its three stands.
//   node tools/art/packs/cars.mjs     bakes it alone, into assets/art.json as it stands, under its lock
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { Atlas } from '../px.mjs'; import * as C from '../gins/cars.mjs'; import { SKINS } from '../gins/_kit.mjs'; import { finishSheet } from '../foes/_relief.mjs';
export function bakePack() {
  const atlas = new Atlas(512), add = (n, f) => { const b = f.img.bounds(); atlas.add(n, f.img.crop(b.x, b.y, b.w, b.h), { ox: f.ox - b.x, oy: f.oy - b.y }); };
  for (const s of SKINS) for (const w of [3, 4]) add(`car_${s}_${w}`, C.car(s, w)); for (const k of [0, 1, 2]) add('lever_' + k, C.lever(k));
  return [{ name: 'cars', atlas, meta: {}, lazy: true }];
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const b = bakePack()[0].atlas.build(), f = 'assets/art.json', lock = 'assets/.art.lock', t0 = Date.now(); finishSheet(b.img, b.frames, {}); b.img.save('assets/packs/cars.png'); console.log('cars', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 60000) throw new Error('assets/.art.lock is held: bake again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60); } }
  try { const now = JSON.parse(fs.readFileSync(f, 'utf8')); now.atlases.cars = { src: 'packs/cars.png', frames: b.frames, lazy: true }; fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f); } finally { fs.rmdirSync(lock); }
}
