// The epilogue's morning over Bellmourn: the market and the road by a rising sun (tools/art/town_dawn.mjs), the skies over them, and
// the view from the town wall (tools/art/packs/dawnvista.mjs). Nothing of the night's is written, only what is listed here:
//   assets/rooms/bellmourn_<market|gate>_dawn_<layer>_<n>.png (and _cloth), and their two lines of assets/whole.json: rooms painted
//       whole, so none of it is loaded until something asks needRoom('bellmourn_market_dawn') (src/assets.js)
//   assets/sky/dawn_*.png and their entries in art.json `sky`, lazy (src/town.js DAWN_SKY lays them)
//   assets/packs/dawnvista.png and its entry in art.json `atlases`, lazy
//   node tools/bake_dawn.mjs [rooms] [skies] [pack]     (all three if none is named). tools/bake.mjs runs it too.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
import { Img } from './art/px.mjs'; import { waved } from './art/cloth.mjs'; import { painterOf, dawnSkies, SCENES } from './art/town_dawn.mjs';
const STRIP = 1024;

export async function bakeDawn(data, out, what = ['rooms', 'skies', 'pack']) {
  if (what.includes('rooms')) { const file = `${out}/whole.json`, whole = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const k of Object.keys(SCENES)) { const id = SCENES[k].room + '_dawn', P = waved(await painterOf(k)), r = { w: P.back.w, h: P.back.h, layers: {}, lights: [], pools: [] }; for (const q of ['smoke', 'air']) if (P[q] && (!Array.isArray(P[q]) || P[q].length)) r[q] = P[q];
      for (const l of ['back', 'tiles', 'front']) { r.layers[l] = []; for (let x = 0; x < P[l].w; x += STRIP) { const im = P[l].crop(x, 0, Math.min(STRIP, P[l].w - x), P[l].h), f = `rooms/${id}_${l}_${x / STRIP}.png`; if (!im.bounds()) { fs.rmSync(`${out}/${f}`, { force: true }); r.layers[l].push(null); continue; } im.save(`${out}/${f}`); r.layers[l].push(f); } }
      if (P.cloth.length) { const cl = P.cloth, f = `rooms/${id}_cloth.png`, strip = new Img(cl.reduce((s, c) => s + 2 * (c.img.w + 1), 0), Math.max(...cl.map((c) => c.img.h))), list = []; let u = 0; const put = (im, at) => { for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) strip.d[y * strip.w + at + x] = im.d[y * im.w + x]; }; for (const c of cl) { put(c.img, u); put(c.under, u + c.img.w + 1); list.push([c.layer, c.x, c.y, c.img.w, c.img.h, u, u + c.img.w + 1]); u += 2 * (c.img.w + 1); } strip.save(`${out}/${f}`); r.cloth = { src: f, list }; }
      whole[id] = r; console.log('room', id, r.w, 'x', r.h, `(${P.cloth.length} flags)`); }
    fs.writeFileSync(file, '{\n' + Object.keys(whole).sort().map((id) => JSON.stringify(id) + ':' + JSON.stringify(whole[id])).join(',\n') + '\n}\n'); }
  if (what.includes('skies')) for (const [n, im] of Object.entries(await dawnSkies())) { im.save(`${out}/sky/${n}.png`); data.sky[n] = { src: `sky/${n}.png`, w: im.w, h: im.h, lazy: true }; console.log('sky', n, im.w, 'x', im.h); }
  if (what.includes('pack')) { const { bakePack } = await import('./art/packs/dawnvista.mjs'); for (const { name, atlas, meta } of bakePack()) { const b = atlas.build(); if (b.img.w > 2048 || b.img.h > 2048) throw new Error(`${name} is ${b.img.w} x ${b.img.h}`); b.img.save(`${out}/packs/${name}.png`); data.atlases[name] = { ...meta, src: `packs/${name}.png`, frames: b.frames, lazy: true }; console.log('pack', name, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames'); } }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets'), f = `${out}/art.json`, data = JSON.parse(fs.readFileSync(f, 'utf8')), what = process.argv.slice(2);
  await bakeDawn(data, out, what.length ? what : undefined); fs.writeFileSync(f, JSON.stringify(data));
}
