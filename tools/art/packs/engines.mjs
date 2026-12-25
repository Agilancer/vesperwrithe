// The great ballistas he can man (`engine` in src/gins.js, src/engines.js): a lazy pack of their own, asked for only by a room that has one.
// Painted by tools/art/gins/engines.mjs: the trestle, the crank (four steps of a turn), the stock at every aim drawn, half wound and loosed, the bolt in the air.
//   node tools/art/packs/engines.mjs     bakes it alone, into assets/art.json as it stands, under its lock
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { Atlas } from '../px.mjs'; import * as E from '../gins/engines.mjs'; import { finishSheet } from '../foes/_relief.mjs';
export function bakePack() {
  const atlas = new Atlas(1024), add = (n, f) => { const b = f.img.bounds(); atlas.add(n, f.img.crop(b.x, b.y, b.w, b.h), { ox: f.ox - b.x, oy: f.oy - b.y }); };
  add('stand', E.stand()); for (let k = 0; k < 4; k++) add('crank_' + k, E.crank(k)); E.AIMS.forEach((a, i) => { for (const s of E.STATES) add(`stock_${i}_${s}`, E.stock(a, s)); add('bolt_' + i, E.flying(a)); }); add('stopped', E.stopped()); add('fallen', E.fallen());
  return [{ name: 'engines', atlas, meta: {}, lazy: true }];
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const b = bakePack()[0].atlas.build(), f = 'assets/art.json', lock = 'assets/.art.lock', t0 = Date.now(); finishSheet(b.img, b.frames, {}); b.img.save('assets/packs/engines.png'); console.log('engines', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 60000) throw new Error('assets/.art.lock is held: bake again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60); } }
  try { const now = JSON.parse(fs.readFileSync(f, 'utf8')); now.atlases.engines = { src: 'packs/engines.png', frames: b.frames, lazy: true }; fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f); } finally { fs.rmdirSync(lock); }
}
