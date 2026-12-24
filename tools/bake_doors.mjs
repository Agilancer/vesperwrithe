// Bakes the doors alone (tools/art/door.mjs) into assets/sprites/door.png and their entry in assets/art.json: one leaf and one
// doorway for every kind and size any doorway of any room asks for (src/doorkinds.js). tools/bake.mjs does the same with the rest.
//   node tools/bake_doors.mjs
import fs from 'node:fs';
import { bakeDoors } from './art/door.mjs';
import { ROOMS } from '../src/rooms.js';
import { KINDS, GEN, leafOf, leafKey } from '../src/doorkinds.js';
export async function doorsWanted() {
  for (const f of ['castle', 'woods', 'phobos', 'town']) await import(`../src/${f}.js`); const want = new Map();   // generated rooms are built here, to be asked
  for (const r of Object.values(ROOMS)) { if (r.gen && r.at) r.at(0, 0); for (const d of r.doors) { const l = leafOf(r, d); if (l) want.set(leafKey(l) + (l.frame || ''), l); } }
  for (const k of Object.keys(KINDS)) if (k !== 'gate') want.set(`${k}_${GEN.D}x${GEN.H}${k}`, { kind: k, D: GEN.D, H: GEN.H, frame: k });   // every kind at the common size, used yet or not
  return [...want.keys()].sort().map((k) => want.get(k));   // (in one order, whichever rooms were opened first: tools/bake.mjs bakes the same file)
}
if (process.argv[1] && process.argv[1].endsWith('bake_doors.mjs')) {
  const f = 'assets/art.json', { atlas, meta } = bakeDoors(await doorsWanted()), b = atlas.build(), data = JSON.parse(fs.readFileSync(f, 'utf8')); if (b.img.w > 2048 || b.img.h > 2048) throw new Error('the door atlas is over 2048 px');
  b.img.save('assets/sprites/door.png'); data.atlases.door = { src: 'sprites/door.png', frames: b.frames, ...meta }; fs.writeFileSync(f, JSON.stringify(data)); console.log('door', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames,', JSON.stringify(meta.models).length, 'letters of models');
}
