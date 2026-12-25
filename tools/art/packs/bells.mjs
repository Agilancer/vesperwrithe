// The bells he strikes (`bell` in src/gins.js), a small lazy pack of their own: asked for only by a room that has one. Painted by tools/art/gins/bells.mjs.
//   node tools/art/packs/bells.mjs     bakes it alone, into assets/art.json as it stands, under its lock
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { Atlas } from '../px.mjs'; import { SKINS } from '../gins/_kit.mjs'; import * as B from '../gins/bells.mjs'; import { finishSheet } from '../foes/_relief.mjs';
export function bakePack() {
  const atlas = new Atlas(512), add = (n, f) => { const b = f.img.bounds(); atlas.add(n, f.img.crop(b.x, b.y, b.w, b.h), { ox: f.ox - b.x, oy: f.oy - b.y }); };
  for (const z of [0, 1]) { for (let k = -B.LEANS; k <= B.LEANS; k++) add(`bell_${z}_${k + B.LEANS}`, B.bell(z, k)); for (const s of SKINS) add(`bellstock_${s}_${z}`, B.stock(s, z)); }
  return [{ name: 'bells', atlas, meta: {}, lazy: true }];
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const b = bakePack()[0].atlas.build(), f = 'assets/art.json', lock = 'assets/.art.lock', t0 = Date.now(); finishSheet(b.img, b.frames, {}); b.img.save('assets/packs/bells.png'); console.log('bells', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 60000) throw new Error('assets/.art.lock is held: bake again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60); } }
  try { const now = JSON.parse(fs.readFileSync(f, 'utf8')); now.atlases.bells = { src: 'packs/bells.png', frames: b.frames, lazy: true }; fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f); } finally { fs.rmdirSync(lock); }
}
