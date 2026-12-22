// Bakes the Gallowswood alone (tools/art/woods*.mjs), merged into the existing assets/art.json, as tools/bake.mjs would
// bake it with everything else:  node tools/bake_woods.mjs [sky|tiles] [name filter]
import fs from 'node:fs';
import { SKIES, skyMeta } from './art/woods_sky.mjs';
const [what = '', filter = ''] = process.argv.slice(2), out = 'assets', sky = {}, atlases = {};
if (what !== 'tiles') for (const [k, f] of Object.entries(SKIES)) { if (filter && !k.includes(filter)) continue; const im = f(); if (im.w > 2048 || im.h > 2048) throw new Error(`${k} is ${im.w} x ${im.h}`); im.save(`${out}/sky/${k}.png`); sky[k] = { src: `sky/${k}.png`, w: im.w, h: im.h, ...skyMeta(k) }; }
if (what !== 'sky') { const { bakeWoods } = await import('./art/woods.mjs'); for (const [th, t] of Object.entries(bakeWoods())) { const n = 'tiles_' + th, b = t.atlas.build(); if (b.img.w > 2048 || b.img.h > 2048) throw new Error(`${n} is ${b.img.w} x ${b.img.h}`); b.img.save(`${out}/sprites/${n}.png`); atlases[n] = { src: `sprites/${n}.png`, frames: b.frames, ...t.meta }; console.log(n, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames'); } }
const f = out + '/art.json', data = JSON.parse(fs.readFileSync(f, 'utf8'));
// a sky of the wood that no painter makes any more is taken away, picture and all
if (what !== 'tiles' && !filter) for (const k of Object.keys(data.sky)) if (/^woods_/.test(k) && !SKIES[k]) { delete data.sky[k]; fs.rmSync(`${out}/sky/${k}.png`, { force: true }); console.log('dropped', k); }
Object.assign(data.sky, sky); Object.assign(data.atlases, atlases);
fs.writeFileSync(f + '.tmp', JSON.stringify(data)); fs.renameSync(f + '.tmp', f);
console.log(Object.keys(sky).length, 'skies,', Object.keys(atlases).length, 'atlases;', Math.round(Object.entries(data.sky).filter(([k]) => /^woods_/.test(k)).reduce((s, [, v]) => s + v.w * v.h * 4, 0) / 1048576), 'MB of sky decoded');
