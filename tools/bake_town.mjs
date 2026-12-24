// One or two of Bellmourn's rooms baked alone, as tools/bake.mjs bakes them all (it takes minutes; this takes seconds). For the rooms
// out of doors: the inn's upstairs keeps its candles' pools in an atlas that only the whole bake writes.
//   node tools/bake_town.mjs bellmourn_market bellmourn_inn
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { Img } from './art/px.mjs'; import { waved } from './art/cloth.mjs'; import { paintTown } from './art/bellmourn.mjs';
import { ROOMS } from '../src/rooms.js'; import { TOWN_ROOMS } from '../src/town.js';
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets'), STRIP = 1024, f0 = `${out}/art.json`, data = JSON.parse(fs.readFileSync(f0, 'utf8'));
for (const id of process.argv.slice(2)) {
  if (!TOWN_ROOMS.includes(id) || ROOMS[id].ents.some((e) => e.type === 'candle')) throw new Error(`${id}: not a room of Bellmourn's this can bake`);
  const P = waved(() => paintTown(ROOMS[id])), r = { w: P.back.w, h: P.back.h, layers: {}, lights: P.lights || [], pools: [], ...(P.smoke ? { smoke: P.smoke } : {}), ...(P.air ? { air: P.air } : {}) };
  for (const k of ['back', 'tiles', 'front']) { r.layers[k] = []; for (let x = 0; x < P[k].w; x += STRIP) { const im = P[k].crop(x, 0, Math.min(STRIP, P[k].w - x), P[k].h), f = `rooms/${id}_${k}_${x / STRIP}.png`; if (!im.bounds()) { fs.rmSync(`${out}/${f}`, { force: true }); r.layers[k].push(null); continue; } im.save(`${out}/${f}`); r.layers[k].push(f); } }
  const cl = P.cloth || [], f = `rooms/${id}_cloth.png`; fs.rmSync(`${out}/${f}`, { force: true });
  if (cl.length) { const strip = new Img(cl.reduce((s, c) => s + 2 * (c.img.w + 1), 0), Math.max(...cl.map((c) => c.img.h))), list = []; let u = 0; const put = (im, at) => { for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) strip.d[y * strip.w + at + x] = im.d[y * im.w + x]; };
    for (const c of cl) { put(c.img, u); put(c.under, u + c.img.w + 1); list.push([c.layer, c.x, c.y, c.img.w, c.img.h, u, u + c.img.w + 1]); u += 2 * (c.img.w + 1); } strip.save(`${out}/${f}`); r.cloth = { src: f, list }; }
  data.rooms[id] = r; console.log('room', id, r.w, 'x', r.h, cl.length ? `(${cl.length} flags in the wind)` : '');
}
fs.writeFileSync(f0, JSON.stringify(data));
