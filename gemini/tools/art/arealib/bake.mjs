// Bakes an area's art library (tools/art/<area>/) to assets/<area>/<group>/<key>.png and assets/<area>/manifest.json.
//   node tools/art/arealib/bake.mjs <area> [outDir=assets/<area>]
// Not wired into the game: each manifest entry says how to use the piece (anchor, layer, at, kind, chain, flames, size in Strakers).
// plats: <key>.png is the kind's frames in a row (l m a c r s l2 r2, each 16 x h); the manifest gives h, `chain` (it hangs from above: the
//   room draws its hangers up from the fittings at each end) and, where the library says, `hang` (what it hangs on: chain, rod, rope ...).
//   A library whose plats.mjs exports `hangers` ({ kind: () => Img 4 x 16 that stacks }) gets hangers/<kind>.png and manifest.hangers.
import fs from 'node:fs';
import { Img } from '../px.mjs';
import { cutPlat } from '../plats.mjs';
import { HERO_H } from './scale.mjs';
const area = process.argv[2], out = process.argv[3] || `assets/${area}`, { GROUPS, load } = await import(`../${area}/index.mjs`);
const manifest = { note: `The ${area} art library; see docs/${area.toUpperCase()}_ART.md. Not wired into the game. Straker is ${HERO_H} px tall: 'strakers' is a piece's height in him.`, groups: {} };
fs.rmSync(out, { recursive: true, force: true });
for (const g of Object.keys(GROUPS)) { const items = await load(g); manifest.groups[g] = {};
  for (const it of items) { let img, meta = { title: it.title };
    if (g === 'plats') { const fr = cutPlat(it), names = ['l', 'm', 'a', 'c', 'r', 's', 'l2', 'r2']; img = new Img(16 * names.length, it.h); names.forEach((n, i) => img.blit(fr[n], i * 16, 0)); meta = { ...meta, h: it.h, frames: names, chain: !!it.chain }; if (it.chain && it.hang) meta.hang = it.hang; }
    else { const r = it.paint(); img = r.img || r; meta = { ...meta, w: img.w, h: img.h };
      if (r.flames) meta.flames = r.flames; if (it.at) meta.at = it.at; if (it.layer) meta.layer = it.layer; if (it.kind) meta.kind = it.kind; if (it.cut) meta.cut = it.cut;
      if (g === 'bgobj' || g === 'scenery' || g === 'large' || g === 'extras') { const b = img.bounds(); if (b) { img = img.crop(b.x, b.y, b.w, b.h); meta.w = img.w; meta.h = img.h; meta.anchor = it.anchor || [r.img ? (it.ox ?? Math.floor(img.w / 2)) : Math.floor(img.w / 2), img.h]; if (meta.flames) meta.flames = meta.flames.map(([x, y]) => [x - b.x, y - b.y]); meta.strakers = +(img.h / HERO_H).toFixed(2); } } }
    img.save(`${out}/${g}/${it.k}.png`); manifest.groups[g][it.k] = meta; }
  console.log(g, items.length); }
const pm = await import(`../${area}/plats.mjs`).catch(() => ({}));
if (pm.hangers) { manifest.hangers = {}; for (const [k, fn] of Object.entries(pm.hangers)) { const im = fn(); im.save(`${out}/hangers/${k}.png`); manifest.hangers[k] = { w: im.w, h: im.h }; } console.log('hangers', Object.keys(pm.hangers).length); }
fs.writeFileSync(`${out}/manifest.json`, JSON.stringify(manifest, null, 1));
