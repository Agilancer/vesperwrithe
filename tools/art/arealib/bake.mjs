// Bakes an area's art library (tools/art/<area>/) to assets/<area>/<group>/<key>.png and assets/<area>/manifest.json.
//   node tools/art/arealib/bake.mjs <area> [outDir=assets/<area>]
// Not wired into the game: each manifest entry says how to use the piece (anchor, layer, at, kind, chain, flames, size in Strakers).
// plats: <key>.png is the kind's frames in a row (l m a c r s l2 r2, each 16 x h); the manifest gives h and whether it hangs on a chain.
import fs from 'node:fs';
import { Img } from '../px.mjs';
import { cutPlat } from '../plats.mjs';
import { HERO_H } from './scale.mjs';
const area = process.argv[2], out = process.argv[3] || `assets/${area}`, { GROUPS, load } = await import(`../${area}/index.mjs`);
const manifest = { note: `The ${area} art library; see docs/${area.toUpperCase()}_ART.md. Not wired into the game. Straker is ${HERO_H} px tall: 'strakers' is a piece's height in him.`, groups: {} };
fs.rmSync(out, { recursive: true, force: true });
for (const g of Object.keys(GROUPS)) { const items = await load(g); manifest.groups[g] = {};
  for (const it of items) { let img, meta = { title: it.title };
    if (g === 'plats') { const fr = cutPlat(it), names = ['l', 'm', 'a', 'c', 'r', 's', 'l2', 'r2']; img = new Img(16 * names.length, it.h); names.forEach((n, i) => img.blit(fr[n], i * 16, 0)); meta = { ...meta, h: it.h, frames: names, chain: !!it.chain }; }
    else { const r = it.paint(); img = r.img || r; meta = { ...meta, w: img.w, h: img.h };
      if (r.flames) meta.flames = r.flames; if (it.at) meta.at = it.at; if (it.layer) meta.layer = it.layer; if (it.kind) meta.kind = it.kind; if (it.cut) meta.cut = it.cut;
      if (g === 'bgobj' || g === 'scenery' || g === 'large' || g === 'extras') { const b = img.bounds(); if (b) { img = img.crop(b.x, b.y, b.w, b.h); meta.w = img.w; meta.h = img.h; meta.anchor = it.anchor || [r.img ? (it.ox ?? Math.floor(img.w / 2)) : Math.floor(img.w / 2), img.h]; if (meta.flames) meta.flames = meta.flames.map(([x, y]) => [x - b.x, y - b.y]); meta.strakers = +(img.h / HERO_H).toFixed(2); } } }
    img.save(`${out}/${g}/${it.k}.png`); manifest.groups[g][it.k] = meta; }
  console.log(g, items.length); }
fs.writeFileSync(`${out}/manifest.json`, JSON.stringify(manifest, null, 1));
// the index of the areas that have a library (assets/libraries.json): the room editor offers these and asks for no other
// manifest (a missing one would be a 404 in the page)
if (out === `assets/${area}`) { const libs = fs.readdirSync('assets').filter((d) => fs.existsSync(`assets/${d}/manifest.json`)).sort(); fs.writeFileSync('assets/libraries.json', JSON.stringify(libs) + '\n'); }
