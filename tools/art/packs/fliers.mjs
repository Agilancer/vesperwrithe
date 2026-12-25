// What flies by over the city and bears one kick (`flier` in src/gins.js), a small lazy pack of their own: asked for only by a room that has one.
// Painted by tools/art/gins/fliers.mjs.
//   node tools/art/packs/fliers.mjs     bakes it alone, into assets/art.json as it stands, under its lock
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { Atlas } from '../px.mjs'; import { frames } from '../gins/fliers.mjs'; import { finishSheet } from '../foes/_relief.mjs';
export function bakePack() {
  const atlas = new Atlas(512); for (const [n, f] of frames()) { const b = f.img.bounds(), mid = n.startsWith('lantern') ? 33 : 20; atlas.add(n, f.img.crop(b.x, b.y, b.w, b.h), { ox: f.ox - b.x, oy: f.oy - b.y - mid }); }   // (from the feet it was modelled from to the middle of what he treads on)
  return [{ name: 'fliers', atlas, meta: {}, lazy: true }];
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const b = bakePack()[0].atlas.build(), f = 'assets/art.json', lock = 'assets/.art.lock', t0 = Date.now(); finishSheet(b.img, b.frames, {}); b.img.save('assets/packs/fliers.png'); console.log('fliers', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 60000) throw new Error('assets/.art.lock is held: bake again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60); } }
  try { const now = JSON.parse(fs.readFileSync(f, 'utf8')); now.atlases.fliers = { src: 'packs/fliers.png', frames: b.frames, lazy: true }; fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f); } finally { fs.rmdirSync(lock); }
}
