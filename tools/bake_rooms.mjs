// The rooms of the city and the castle that are painted whole (tools/art/rooms.mjs names each area's painter). Writes
// assets/rooms/<area>/<room>_<layer>_<n>.png and assets/whole.json: one line a room, so two branches merge without a fight.
//   node tools/bake_rooms.mjs [area | room id ...] [--jobs n] [--png <dir>: each room as one picture too] [--dry: pictures only, assets untouched]
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fork } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '..', 'assets'), STRIP = 1024, argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv.splice(i, 2)[1]; }, flag = (k) => { const i = argv.indexOf('--' + k); if (i < 0) return false; argv.splice(i, 1); return true; };
const jobs = +opt('jobs', Math.max(1, Math.min(6, os.cpus().length >> 1))), png = opt('png', null), dry = flag('dry');
const { PAINTERS } = await import('./art/rooms.mjs'), { ROOMS } = await import('../src/rooms.js'); await import('../src/castle.js'); await import('../src/phobos.js');
const areaOf = (id) => id.slice(0, id.lastIndexOf('_'));

export async function paintWhole(id) {
  const { Img } = await import('./art/px.mjs'), { waved } = await import('./art/cloth.mjs'), m = await PAINTERS[areaOf(id)](), room = ROOMS[id], P = waved(() => m.paint(room)), dir = `rooms/${areaOf(id)}`; if (!dry) fs.mkdirSync(`${out}/${dir}`, { recursive: true });
  const r = { w: P.back.w, h: P.back.h, layers: {}, lights: P.lights || [], pools: [] }; for (const k of ['smoke', 'air', 'hearths', 'live']) if (P[k] && (Array.isArray(P[k]) ? P[k].length : 1)) r[k] = P[k];
  for (const k of ['back', 'tiles', 'front']) { r.layers[k] = []; for (let x = 0; x < P[k].w; x += STRIP) { const w = Math.min(STRIP, P[k].w - x), im = P[k].crop(x, 0, w, P[k].h), f = `${dir}/${id}_${k}_${x / STRIP}.png`; if (!im.bounds()) { if (!dry) fs.rmSync(`${out}/${f}`, { force: true }); r.layers[k].push(null); continue; } if (!dry) im.save(`${out}/${f}`); r.layers[k].push(f); } }
  const f = `${dir}/${id}_cloth.png`; if (P.cloth && P.cloth.length) { const cl = P.cloth, strip = new Img(cl.reduce((s, c) => s + 2 * (c.img.w + 1), 0), Math.max(...cl.map((c) => c.img.h))), list = []; let u = 0; const put = (im, at) => { for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) strip.d[y * strip.w + at + x] = im.d[y * im.w + x]; };
    for (const c of cl) { put(c.img, u); put(c.under, u + c.img.w + 1); list.push([c.layer, c.x, c.y, c.img.w, c.img.h, u, u + c.img.w + 1]); u += 2 * (c.img.w + 1); } if (!dry) strip.save(`${out}/${f}`); r.cloth = { src: f, list }; } else if (!dry) fs.rmSync(`${out}/${f}`, { force: true });
  if (png) { fs.mkdirSync(png, { recursive: true }); const a = new Img(r.w, r.h); a.rect(0, 0, r.w, r.h, 0xff1a1018 | 0); for (const k of ['back', 'tiles', 'front']) a.blit(P[k], 0, 0); a.save(`${png}/${id}.png`); }
  return r;
}
if (process.send) process.on('message', async (id) => { try { const t = Date.now(), r = await paintWhole(id); process.send({ id, r, ms: Date.now() - t }); } catch (e) { process.send({ id, err: e.stack }); } });
else {
  const all = []; for (const a of Object.keys(PAINTERS)) { const m = await PAINTERS[a](); for (const r of Object.values(ROOMS)) if (r.area === a && m.has(r)) all.push(r.id); }
  const ids = argv.length ? all.filter((id) => argv.some((q) => id === q || areaOf(id) === q)) : all, file = `${out}/whole.json`, whole = JSON.parse(fs.readFileSync(file, 'utf8')); let bad = 0;
  ids.sort((a, b) => ROOMS[b].cw * ROOMS[b].ch - ROOMS[a].cw * ROOMS[a].ch); const queue = ids.slice(), t0 = Date.now();
  await Promise.all(Array.from({ length: Math.min(jobs, ids.length) }, () => new Promise((end) => { const c = fork(fileURLToPath(import.meta.url), process.argv.slice(2), { stdio: 'inherit' }), next = () => { const id = queue.shift(); if (id) c.send(id); else { c.kill(); end(); } };
    c.on('message', (m) => { if (m.err) { bad++; console.log('FAILED', m.id, m.err); } else { whole[m.id] = m.r; console.log('room', m.id, m.r.w, 'x', m.r.h, (m.ms / 1000).toFixed(1) + ' s'); } next(); }); next(); })));
  if (!dry) { for (const id of Object.keys(whole)) if (!all.includes(id)) { for (const k of Object.values(whole[id].layers)) for (const f of k) if (f) fs.rmSync(`${out}/${f}`, { force: true }); if (whole[id].cloth) fs.rmSync(`${out}/${whole[id].cloth.src}`, { force: true }); delete whole[id]; console.log('gone', id); }   // a room no painter paints any more
    fs.writeFileSync(file, '{\n' + Object.keys(whole).sort().map((id) => JSON.stringify(id) + ':' + JSON.stringify(whole[id])).join(',\n') + '\n}\n'); }
  console.log(`${ids.length} rooms in ${((Date.now() - t0) / 1000).toFixed(0)} s, ${bad} failed`); if (bad) process.exitCode = 1;
}
