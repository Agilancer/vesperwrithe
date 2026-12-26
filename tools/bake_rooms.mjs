// The rooms of the city and the castle that are painted whole (tools/art/rooms.mjs names each area's painter). Writes
// assets/rooms/<area>/<room>_<layer>_<n>.png and assets/whole.json: one line a room, so two branches merge without a fight.
//   node tools/bake_rooms.mjs [area | room id ...] [--jobs n] [--png <dir>: each room as one picture too] [--dry: pictures only, assets untouched]
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { fork } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '..', 'assets'), STRIP = 1024, argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv.splice(i, 2)[1]; }, flag = (k) => { const i = argv.indexOf('--' + k); if (i < 0) return false; argv.splice(i, 1); return true; };
const jobs = +opt('jobs', Math.max(1, Math.min(6, os.cpus().length >> 1))), png = opt('png', null), dry = flag('dry');
const { PAINTERS } = await import('./art/rooms.mjs'), { ROOMS } = await import('../src/rooms.js'); await import('../src/castle.js'); await import('../src/phobos.js');
const areaOf = (id) => (ROOMS[id] && ROOMS[id].area) || (PAINTERS[id] ? id : id.slice(0, id.lastIndexOf('_')));   // (the road, the hall and the library are each an area of one room)

// a layer that is mostly holes is kept as the 64 px cells that have anything in them, run by run ([x, y, w, h, u, v]: where
// it goes in the room, and where it lies in the picture): half the memory for what he stands on (src/world.js drawLayer)
const CELL = 64;
function cells(im, x0, Img) { const runs = [], has = (i, j) => { for (let y = j * CELL; y < Math.min(im.h, (j + 1) * CELL); y++) for (let x = i * CELL; x < Math.min(im.w, (i + 1) * CELL); x++) if (im.a(x, y)) return true; return false; }; let area = 0;
  for (let j = 0; j * CELL < im.h; j++) for (let i = 0; i * CELL < im.w; i++) { if (!has(i, j)) continue; let e = i; while ((e + 1) * CELL < im.w && has(e + 1, j)) e++; const w = Math.min(im.w, (e + 1) * CELL) - i * CELL, h = Math.min(im.h, (j + 1) * CELL) - j * CELL; runs.push([x0 + i * CELL, j * CELL, w, h]); area += w * h; i = e; }
  if (area > im.w * im.h * 0.8) return null; const s = shelve(runs.map((r) => ({ w: r[2], h: r[3] })), Math.max(512, ...runs.map((r) => r[2])), 0), img = new Img(s.w, s.h); runs.forEach((r, n) => { img.blit(im.crop(r[0] - x0, r[1], r[2], r[3]), ...s.at[n]); r.push(...s.at[n]); }); return { img, runs }; }
// pictures side by side on shelves W wide
function shelve(L, W, gap = 1) { const at = [], ord = L.map((_, i) => i).sort((a, b) => L[b].h - L[a].h || L[b].w - L[a].w); let S = [], H = 0, w = 0; for (const i of ord) { const p = L[i]; let s = S.find((q) => q.h >= p.h && q.x + p.w <= W); if (!s) { s = { x: 0, y: H, h: p.h }; S.push(s); H += p.h + gap; } at[i] = [s.x, s.y]; s.x += p.w + gap; w = Math.max(w, s.x - gap); } return { at, w, h: Math.max(1, H - gap) }; }

export async function paintWhole(id) {
  const { Img } = await import('./art/px.mjs'), { waved } = await import('./art/cloth.mjs'), m = await PAINTERS[areaOf(id)](), room = ROOMS[id]; if (m.prepare) await m.prepare(room); const P = waved(() => m.paint(room)), dir = `rooms/${areaOf(id)}`; if (!dry) fs.mkdirSync(`${out}/${dir}`, { recursive: true });
  const r = { w: P.back.w, h: P.back.h, layers: {}, lights: P.lights || [], pools: [] }; for (const k of ['smoke', 'air', 'hearths', 'live']) if (P[k] && (Array.isArray(P[k]) ? P[k].length : 1)) r[k] = P[k];
  for (const k of ['back', 'tiles', 'front']) { r.layers[k] = []; for (let x = 0; x < P[k].w; x += STRIP) { const w = Math.min(STRIP, P[k].w - x), im = P[k].crop(x, 0, w, P[k].h), f = `${dir}/${id}_${k}_${x / STRIP}.png`; if (!im.bounds()) { if (!dry) fs.rmSync(`${out}/${f}`, { force: true }); r.layers[k].push(null); continue; }
    const c = cells(im, x, Img); if (!dry) (c ? c.img : im).save(`${out}/${f}`); r.layers[k].push(c ? { src: f, runs: c.runs } : f); } }
  if (P.wet) { r.wet = {}; for (const k of ['back', 'tiles', 'front']) { r.wet[k] = []; for (let x = 0; x < P.wet[k].w; x += STRIP) { const w = Math.min(STRIP, P.wet[k].w - x), im = P.wet[k].crop(x, 0, w, P.wet[k].h), f = `${dir}/${id}_wet_${k}_${x / STRIP}.png`; if (!im.bounds()) { if (!dry) fs.rmSync(`${out}/${f}`, { force: true }); r.wet[k].push(null); continue; }
    const c = cells(im, x, Img); if (!dry) (c ? c.img : im).save(`${out}/${f}`); r.wet[k].push(c ? { src: f, runs: c.runs } : f); } } }   // (a room the tide goes in and out of: src/tide.js)
  { const f = `${dir}/${id}_pools.png`, L = (P.pools || []).flatMap((p) => ['back', 'tiles'].filter((k) => p[k]).map((k) => [p, k])); if (L.length) { const at = shelve(L.map(([p, k]) => p[k].img), 1024), im = new Img(at.w, at.h), by = new Map(); L.forEach(([p, k], i) => { const [u, v] = at.at[i], q = p[k]; im.blit(q.img, u, v); if (!by.has(p)) by.set(p, { at: p.at }); by.get(p)[k] = [u, v, q.img.w, q.img.h, q.x, q.y]; }); if (!dry) im.save(`${out}/${f}`); r.pools = [...by.values()]; r.poolSrc = f; } else if (!dry) fs.rmSync(`${out}/${f}`, { force: true }); }   // what each candle lights, laid over the room while it burns (src/enemies.js drawPools)
  const f = `${dir}/${id}_cloth.png`; if (P.cloth && P.cloth.length) { const cl = P.cloth, strip = new Img(cl.reduce((s, c) => s + 2 * (c.img.w + 1), 0), Math.max(...cl.map((c) => c.img.h))), list = []; let u = 0; const put = (im, at) => { for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) strip.d[y * strip.w + at + x] = im.d[y * im.w + x]; };
    for (const c of cl) { put(c.img, u); put(c.under, u + c.img.w + 1); list.push([c.layer, c.x, c.y, c.img.w, c.img.h, u, u + c.img.w + 1]); u += 2 * (c.img.w + 1); } if (!dry) strip.save(`${out}/${f}`); r.cloth = { src: f, list }; } else if (!dry) fs.rmSync(`${out}/${f}`, { force: true });
  if (png && P.wet) { fs.mkdirSync(png, { recursive: true }); const a = new Img(r.w, r.h); a.rect(0, 0, r.w, r.h, 0xff1a1018 | 0); for (const k of ['back', 'tiles', 'front']) { a.blit(P[k], 0, 0); a.blit(P.wet[k], 0, 0); } a.save(`${png}/${id}_wet.png`); }
  if (png) { fs.mkdirSync(png, { recursive: true }); const a = new Img(r.w, r.h); a.rect(0, 0, r.w, r.h, 0xff1a1018 | 0); for (const k of ['back', 'tiles', 'front']) a.blit(P[k], 0, 0); a.save(`${png}/${id}.png`); }
  return r;
}
if (process.send) process.on('message', async (id) => { try { const t = Date.now(), r = await paintWhole(id); process.send({ id, r, ms: Date.now() - t }); } catch (e) { process.send({ id, err: e.stack }); } });
else {
  const all = []; for (const a of Object.keys(PAINTERS)) { const m = await PAINTERS[a](); for (const r of Object.values(ROOMS)) if (areaOf(r.id) === a && m.has(r)) all.push(r.id); }
  const ids = argv.length ? all.filter((id) => argv.some((q) => id === q || areaOf(id) === q)) : all, file = `${out}/whole.json`, whole = JSON.parse(fs.readFileSync(file, 'utf8')); const done = new Set(), gone = []; let bad = 0;
  ids.sort((a, b) => ROOMS[b].w * ROOMS[b].h - ROOMS[a].w * ROOMS[a].h); const queue = ids.slice(), t0 = Date.now();
  await Promise.all(Array.from({ length: Math.min(jobs, ids.length) }, () => new Promise((end) => { const c = fork(fileURLToPath(import.meta.url), process.argv.slice(2), { stdio: 'inherit' }), next = () => { const id = queue.shift(); if (id) c.send(id); else { c.kill(); end(); } };
    c.on('message', (m) => { if (m.err) { bad++; console.log('FAILED', m.id, m.err); } else { whole[m.id] = m.r; done.add(m.id); console.log('room', m.id, m.r.w, 'x', m.r.h, (m.ms / 1000).toFixed(1) + ' s'); } next(); }); next(); })));
  if (!dry) { for (const id of Object.keys(whole)) if (!all.includes(id) && !id.endsWith('_dawn')) { for (const k of Object.values(whole[id].layers)) for (const f of k) if (f) fs.rmSync(`${out}/${f.src || f}`, { force: true }); if (whole[id].poolSrc) fs.rmSync(`${out}/${whole[id].poolSrc}`, { force: true }); if (whole[id].cloth) fs.rmSync(`${out}/${whole[id].cloth.src}`, { force: true }); gone.push(id); console.log('gone', id); }   // a room no painter paints any more
    const lock = file + '.lock'; for (let i = 0; ; i++) try { fs.mkdirSync(lock); break; } catch { if (i > 200) { console.log('assets/whole.json.lock is held: remove it if no other bake is running'); process.exit(1); } await new Promise((ok) => setTimeout(ok, 50)); }   // two bakes at once each keep the other's rooms
    const now = JSON.parse(fs.readFileSync(file, 'utf8')); for (const id of done) now[id] = whole[id]; for (const id of gone) delete now[id]; for (const id of Object.keys(whole)) delete whole[id]; Object.assign(whole, now);
    fs.writeFileSync(file + '.new', '{\n' + Object.keys(whole).sort().map((id) => JSON.stringify(id) + ':' + JSON.stringify(whole[id])).join(',\n') + '\n}\n'); fs.renameSync(file + '.new', file); fs.rmdirSync(lock); }
  console.log(`${ids.length} rooms in ${((Date.now() - t0) / 1000).toFixed(0)} s, ${bad} failed`); if (bad) process.exitCode = 1;
}
