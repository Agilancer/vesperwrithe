// A whole area in one picture, its rooms stitched where they stand on the map:
//   node tools/areamap.mjs <area id | room,room,...> <out dir> [scale=0.25]
// (serve first: python tools/serve.py 8410). Writes <out dir>/<room>.png for every room (tools/overview.mjs, full size,
// marked) and <out dir>/_map.png, the stitched map with each room's id, kind and doorways. A room is drawn at its map
// cell (640 x 400 px a cell before scaling), so what stands over what, and what a way joins, can be read off it.
import { createRequire } from 'node:module';
import { existsSync, writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ROOMS } from '../src/rooms.js';
import '../src/castle.js'; import '../src/phobos.js'; import '../src/woods.js'; import '../src/town.js';
const [what, dir = '/tmp/areamap', scale = '0.25', fresh = '1'] = process.argv.slice(2), S = +scale;
const rooms = what.includes(',') || ROOMS[what] ? what.split(',').map((id) => ROOMS[id]) : Object.values(ROOMS).filter((r) => (r.area || r.theme) === what || (what === 'woods' && /^woods_/.test(r.id)) || (what === 'bellmourn' && /^bellmourn_/.test(r.id)));
if (!rooms.length || rooms.some((r) => !r)) { console.log('no such area or room'); process.exit(1); }
mkdirSync(dir, { recursive: true });
const run = (r) => new Promise((res) => execFile('node', [fileURLToPath(new URL('./overview.mjs', import.meta.url)), r.id, `${dir}/${r.id}.png`], { env: process.env }, (e, so) => res(so.trim())));
if (+fresh) for (let i = 0; i < rooms.length; i += 4) { const out = await Promise.all(rooms.slice(i, i + 4).map(run)); out.forEach((o, k) => { if (o !== 'no console errors') console.log(rooms[i + k].id, o); }); }
const cell = (r) => [r.mapX ?? 0, r.mapY ?? 0, r.cw || r.mapW || Math.max(1, Math.round(r.w / 40)), r.ch || r.mapH || Math.max(1, Math.round(r.h / 25))];
const x0 = Math.min(...rooms.map((r) => cell(r)[0])), y0 = Math.min(...rooms.map((r) => cell(r)[1])), x1 = Math.max(...rooms.map((r) => cell(r)[0] + cell(r)[2])), y1 = Math.max(...rooms.map((r) => cell(r)[1] + cell(r)[3]));
const req = createRequire(import.meta.url), PW = ['/opt/node-tools/node_modules/playwright', '/opt/npm-tools/node_modules/playwright'].find(existsSync) || 'playwright';
const { chromium } = req(PW), CHROME = ['/usr/bin/google-chrome', '/opt/pw-browsers/chromium'].find(existsSync);
const b = await chromium.launch({ ...(CHROME ? { executablePath: CHROME } : {}), args: ['--no-sandbox'] }), page = await b.newPage();
const items = rooms.map((r) => { const [mx, my, cw, ch] = cell(r); return { id: r.id, kind: r.kind || '', name: r.name || '', mx: mx - x0, my: my - y0, cw, ch, scen: r.scen ? r.scen.type : '', to: (r.doors || []).map((d) => d.to).filter((t) => !rooms.some((q) => q.id === t)), url: 'data:image/png;base64,' + readFileSync(`${dir}/${r.id}.png`).toString('base64') }; });
const url = await page.evaluate(async ([items, S, cols, rows]) => {
  const CWp = 640 * S, CHp = 400 * S, c = document.createElement('canvas'); c.width = cols * CWp; c.height = rows * CHp; const x = c.getContext('2d'); x.fillStyle = '#050408'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingEnabled = true;
  for (const it of items) { const im = new Image(); im.src = it.url; await im.decode(); const X = it.mx * CWp, Y = it.my * CHp, w = it.cw * CWp, h = it.ch * CHp; x.drawImage(im, X, Y, w, h); x.strokeStyle = '#ffffff55'; x.strokeRect(X + .5, Y + .5, w - 1, h - 1);
    const t = it.id + (it.kind && it.kind !== 'room' ? ' ' + it.kind : '') + (it.scen ? ' [' + it.scen + ']' : '') + (it.to.length ? ' > ' + it.to.join(',') : ''); x.font = 'bold 10px monospace'; x.fillStyle = '#000c'; x.fillRect(X + 2, Y + 2, x.measureText(t).width + 4, 12); x.fillStyle = '#ffe14a'; x.fillText(t, X + 4, Y + 11); }
  return c.toDataURL('image/png');
}, [items, S, x1 - x0, y1 - y0]);
writeFileSync(`${dir}/_map.png`, Buffer.from(url.split(',')[1], 'base64')); await b.close();
console.log(`${rooms.length} rooms, map ${x1 - x0} x ${y1 - y0} cells -> ${dir}/_map.png`);
