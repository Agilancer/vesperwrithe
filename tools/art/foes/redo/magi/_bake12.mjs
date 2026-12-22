// The Necromancer's and the Ember Cultist's own packs, a sheet each: foe_rd_necromancer, foe_rd_cultist (their fellows are left as they stand).
//   node tools/art/foes/redo/magi/_bake12.mjs [kind ...]     bakes them, into assets/art.json as it stands, under its lock
// bakePack() is the form tools/art/packs/*.mjs have, for a full bake.
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { applyRedo } from '../../_redo.mjs'; import { finishSheet } from '../../_relief.mjs';
export const PAIR = ['necromancer', 'cultist'];
export const bakePack = async (some) => { const kinds = Array.isArray(some) ? some : PAIR, out = [...(await applyRedo({ atlas: { items: [] }, meta: { kinds: {} } }, 'magi')), ...(await applyRedo({ atlas: { items: [] }, meta: { kinds: {} } }, 'casters'))].filter((d) => kinds.includes(d.kind)).map(({ name, atlas, meta }) => ({ name, atlas, meta })); if (out.length < kinds.length) throw new Error('one of the two did not bake'); return out; };
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const f = 'assets/art.json', lock = 'assets/.art.lock', t0 = Date.now(), made = [];
  for (const { name, atlas, meta } of await bakePack(process.argv.length > 2 ? process.argv.slice(2) : PAIR)) { const b = atlas.build(); if (b.img.w > 2048 || b.img.h > 2048) throw new Error(`${name} is ${b.img.w} x ${b.img.h}`); finishSheet(b.img, b.frames, meta.kinds); b.img.save(`assets/packs/${name}.png`); made.push([name, { ...meta, src: `packs/${name}.png`, frames: b.frames, lazy: true }]); console.log(name, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames'); }
  for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 90000) throw new Error('assets/.art.lock is held: bake again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60); } }
  try { const now = JSON.parse(fs.readFileSync(f, 'utf8')); for (const [k, v] of made) now.atlases[k] = v; fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f); } finally { fs.rmdirSync(lock); }
}
