// The wayfarers of the Black Procession who are not knights, remade, a sheet each: foe_rd_procession_26 (the Keelborn), foe_rd_procession_29 (the Moth Confessor), foe_rd_procession_34 (the Thornback Basilisk).
//   node tools/art/foes/redo/procession/_bake.mjs [kind ...]     bakes them, into assets/art.json as it stands, under its lock
// bakePack() is the form tools/art/packs/*.mjs have, for a full bake.
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { applyRedo } from '../../_redo.mjs'; import { finishSheet } from '../../_relief.mjs';
export const LINE = ['procession_26', 'procession_29', 'procession_34'];
export const bakePack = async (some) => { const want = !Array.isArray(some) && some && some.filter, kinds = Array.isArray(some) ? some : want ? LINE.filter((k) => ('foe_rd_' + k).includes(want) || 'procession_rd.mjs'.includes(want)) : LINE; if (!kinds.length) return []; const out = (await applyRedo({ atlas: { items: [] }, meta: { kinds: {} } }, 'procession', undefined, kinds)).filter((d) => kinds.includes(d.kind)).map(({ name, atlas, meta }) => ({ name, atlas, meta })); if (out.length < kinds.length) throw new Error('procession: one did not bake'); return out; };
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const f = 'assets/art.json', lock = 'assets/.art.lock', t0 = Date.now(), made = [];
  for (const { name, atlas, meta } of await bakePack(process.argv.length > 2 ? process.argv.slice(2) : LINE)) { const b = atlas.build(); if (b.img.w > 2048 || b.img.h > 2048) throw new Error(`${name} is ${b.img.w} x ${b.img.h}`); finishSheet(b.img, b.frames, meta.kinds); b.img.save(`assets/packs/${name}.png`); made.push([name, { ...meta, src: `packs/${name}.png`, frames: b.frames, lazy: true }]); console.log(name, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames'); }
  for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 90000) throw new Error('assets/.art.lock is held: bake again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60); } }
  try { const now = JSON.parse(fs.readFileSync(f, 'utf8')); for (const [k, v] of made) now.atlases[k] = v; fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f); } finally { fs.rmdirSync(lock); }
}
