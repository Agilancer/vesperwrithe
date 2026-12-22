// node docs/enemy_handoff/scripts/bake_dead.mjs : bakes ONLY the risen dead's sheet (atlas `zombie`) the way tools/bake.mjs does, and lays it into
// assets/art.json under the packs' own lock, so that nobody else's work is touched
import fs from 'node:fs'; import { bakeZombies } from '../../../tools/art/zombie.mjs'; import { finishSheet } from '../../../tools/art/foes/_relief.mjs';
const z = bakeZombies(), b = z.atlas.build(); finishSheet(b.img, b.frames, z.meta); finishSheet(b.img, b.frames, z.techniques); b.img.save('assets/sprites/zombie.png');
const lock = 'assets/.art.lock', t0 = Date.now();
for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 60000) throw new Error('art.json is locked by another bake for a minute: try again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100); } }
try { const f = 'assets/art.json', d = JSON.parse(fs.readFileSync(f, 'utf8')), was = JSON.stringify(d.atlases.zombie); d.atlases.zombie = { src: 'sprites/zombie.png', frames: b.frames, kinds: z.meta, techniques: z.techniques }; const now = JSON.stringify(d.atlases.zombie); if (now !== was) { fs.writeFileSync(f + '.dead', JSON.stringify(d)); fs.renameSync(f + '.dead', f); } console.log('zombie sheet', b.img.w, b.img.h, now === was ? 'entry unchanged' : 'entry CHANGED'); }
finally { fs.rmSync(lock, { recursive: true, force: true }); }
