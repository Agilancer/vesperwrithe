// The moving parts of the castle's great machines (tools/art/gins/machines.mjs; src/machines.js): a lazy pack of their own, asked for only by the rooms that have one.
//   node tools/art/packs/machines.mjs [<out.png>]     bakes it alone, into assets/art.json as it stands, under its lock; with a name: one sheet to look at, x2, and nothing baked
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { Atlas, Img } from '../px.mjs'; import * as M from '../gins/machines.mjs'; import { finishSheet } from '../foes/_relief.mjs';
export function bakePack() {
  const A = {}, put = (P, n, f) => { const b = f.img.bounds(); (A[P] ||= new Atlas(640)).add(n, f.img.crop(b.x, b.y, b.w, b.h), { ox: f.ox - b.x, oy: f.oy - b.y }); }, tips = [];
  for (let i = 0; i < M.ANGLES; i++) { put('oakbeam', 'beam_' + i, M.beam(i)); tips.push(M.tipOf(i)); } put('oakbeam', 'platen', M.platen()); put('oakbeam', 'platen_w', M.platen(1)); put('oakbeam', 'stone', M.stone());   // (by itself: thirty-one of them are the bulk of it, and one room has it)
  put('machines', 'post', M.post()); put('machines', 'strut', M.strut()); for (const k in M.WORLDS) put('machines', 'world_' + k, M.world(k)); put('machines', 'tup_0', M.tup(0)); put('machines', 'tup_1', M.tup(1)); put('machines', 'board', M.board());
  return [{ name: 'machines', atlas: A.machines, meta: {}, lazy: true }, { name: 'oakbeam', atlas: A.oakbeam, meta: { tips }, lazy: true }];
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) for (const { name, atlas, meta } of bakePack()) {
  const b = atlas.build(), f = 'assets/art.json', lock = 'assets/.art.lock', t0 = Date.now(); finishSheet(b.img, b.frames, {}); console.log(name, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  if (process.argv[2]) { const o = new Img(b.img.w, b.img.h); o.rect(0, 0, b.img.w, b.img.h, '#5a5470'); o.blit(b.img, 0, 0); o.scale(2).save(process.argv[2].replace('.png', '_' + name + '.png')); continue; }
  b.img.save(`assets/packs/${name}.png`);
  for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 60000) throw new Error('assets/.art.lock is held: bake again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60); } }
  try { const now = JSON.parse(fs.readFileSync(f, 'utf8')); now.atlases[name] = { src: `packs/${name}.png`, frames: b.frames, lazy: true, ...meta }; fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f); } finally { fs.rmdirSync(lock); }
}
