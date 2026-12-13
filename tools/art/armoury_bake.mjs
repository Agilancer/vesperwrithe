// Bakes the Armoury library (tools/art/armoury/) to assets/armoury/<group>/<key>.png and assets/armoury/manifest.json. Not wired into the game.
//   node tools/art/armoury_bake.mjs [outDir=assets/armoury]
// plats: <key>.png is the kind's frames in a row (l m a c r s l2 r2, each 16 x h); manifest gives h and whether it hangs on a chain.
import fs from 'node:fs';
import { Img } from './px.mjs';
import { GROUPS, load } from './armoury/index.mjs';
import { cutPlat } from './plats.mjs';
const out = process.argv[2] || 'assets/armoury', manifest = { note: 'The Armoury art library; see docs/ARMOURY_ART.md. Not wired into the game.', groups: {} };
fs.rmSync(out, { recursive: true, force: true });
for (const g of Object.keys(GROUPS)) { let items; try { items = await load(g); } catch (e) { console.log('skip', g, e.code || e.message); continue; }
  manifest.groups[g] = {};
  for (const it of items) { let img, meta = { title: it.title };
    if (g === 'plats') { const fr = cutPlat(it), names = ['l', 'm', 'a', 'c', 'r', 's', 'l2', 'r2']; img = new Img(16 * names.length, it.h); names.forEach((n, i) => img.blit(fr[n], i * 16, 0)); meta = { ...meta, h: it.h, frames: names, chain: !!it.chain }; }
    else { const r = it.paint(); img = r.img || r; meta = { ...meta, w: img.w, h: img.h };
      if (r.flames) meta.flames = r.flames; if (it.at) meta.at = it.at; if (it.layer) meta.layer = it.layer; if (it.kind) meta.kind = it.kind;
      if (g === 'bgobj' || g === 'scenery' || g === 'large') { const b = img.bounds(); if (b) { img = img.crop(b.x, b.y, b.w, b.h); meta.w = img.w; meta.h = img.h; meta.anchor = it.anchor || [r.img ? (it.ox ?? Math.floor(img.w / 2)) : Math.floor(img.w / 2), img.h]; } } }
    img.save(`${out}/${g}/${it.k}.png`); manifest.groups[g][it.k] = meta; }
  console.log(g, items.length); }
fs.writeFileSync(`${out}/manifest.json`, JSON.stringify(manifest, null, 1));
