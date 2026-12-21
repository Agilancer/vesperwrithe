// one-off: bake only the Gallowswood's tilesets (what tools/bake.mjs does for them), merged into assets/art.json
import fs from 'node:fs';
import { bakeWoods } from './art/woods.mjs';
const out = 'assets', file = `${out}/art.json`, raw = fs.readFileSync(file, 'utf8'), data = JSON.parse(raw);
if (JSON.stringify(data) !== raw) throw new Error('art.json does not round-trip');
for (const [th, t] of Object.entries(bakeWoods())) { const name = 'tiles_' + th, b = t.atlas.build(); if (!data.atlases[name]) throw new Error('new atlas ' + name);
  b.img.save(`${out}/sprites/${name}.png`); data.atlases[name] = { src: `sprites/${name}.png`, frames: b.frames, ...t.meta }; console.log(name, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames'); }
fs.writeFileSync(file, JSON.stringify(data));
