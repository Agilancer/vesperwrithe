// one lord's own sheets, laid into art.json just as tools/bake_packs.mjs lays them: node shots/bakelord.mjs <area> [0|1]
import fs from 'node:fs'; const [area, only, filter = ''] = process.argv.slice(2), out = [];
const save = (name, atlas, meta) => { const b = atlas.build(); if (b.img.w > 2048 || b.img.h > 2048) throw new Error(name + ' too big'); b.img.save(`assets/packs/${name}.png`); console.log(name, b.img.w, 'x', b.img.h, Object.keys(b.frames).length); out.push([name, { ...meta, src: `packs/${name}.png`, frames: b.frames, lazy: true }]); };
if (only !== '1') { const r = await (await import(`../tools/art/bosses/${area}.mjs`)).bake(); save('boss_' + area, r.atlas, r.meta); }
if (only !== '0') for (const p of await (await import(`../tools/art/packs/${area}.mjs`)).bakePack({ filter })) save(p.name, p.atlas, p.meta);
const f = 'assets/art.json', d = JSON.parse(fs.readFileSync(f, 'utf8')); for (const [k, v] of out) d.atlases[k] = v; fs.writeFileSync(f + '.tmp', JSON.stringify(d)); fs.renameSync(f + '.tmp', f);
