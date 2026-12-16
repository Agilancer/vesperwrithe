// node tools/check_town_palette.mjs [prefix ...]: every opaque pixel of the baked room strips (bellmourn_ by default), of
// their frames in the light atlas (sprites/pools.png: the lodge's candle pools) and of the town's sky must be a colour of
// the master palette (tools/art/palette.mjs; docs/ART_BIBLE.md rule 1). Prints the
// strays by file and exits 1 if there are any.
import fs from 'node:fs';
import * as PAL from './art/palette.mjs';
import { readPng } from './art/arealib/png.mjs';

const known = new Set();
const walk = (v) => { if (typeof v === 'number') known.add(v >>> 0); else if (v && typeof v === 'object') for (const k of Object.keys(v)) walk(v[k]); };
walk(PAL);
const prefixes = process.argv.slice(2).length ? process.argv.slice(2) : ['bellmourn_'];
const files = fs.readdirSync('assets/rooms').filter((f) => f.endsWith('.png') && prefixes.some((p) => f.startsWith(p))).map((f) => 'assets/rooms/' + f);
if (prefixes.includes('bellmourn_') && fs.existsSync('assets/sky/bm_roofs.png')) files.push('assets/sky/bm_roofs.png');
const pools = JSON.parse(fs.readFileSync('assets/art.json', 'utf8')).atlases.pools, poolImg = pools ? readPng('assets/' + pools.src) : null;
const frames = pools ? Object.entries(pools.frames).filter(([k]) => prefixes.some((p) => k.startsWith(p))) : [];
const crop = ([, r]) => { const o = { w: r.w, h: r.h, d: new Uint32Array(r.w * r.h) }; for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) o.d[y * r.w + x] = poolImg.d[(r.y + y) * poolImg.w + r.x + x]; return o; };
let bad = 0;
for (const f of [...files, ...frames]) {
  const im = typeof f === 'string' ? readPng(f) : crop(f), stray = new Map(); if (typeof f !== 'string') f.toString = () => `${pools.src}#${f[0]}`;
  for (const c of im.d) { if (!(c >>> 24)) continue; const o = (c | 0xff000000) >>> 0; if (!known.has(o)) stray.set(o, (stray.get(o) || 0) + 1); }
  if (stray.size) { bad += stray.size; const n = [...stray.values()].reduce((a, b) => a + b, 0); console.log(`${f}: ${n} px in ${stray.size} colours off the palette, e.g. ${[...stray.keys()].slice(0, 4).map((c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('')).join(' ')}`); }
}
console.log(bad ? `${bad} colours off the palette` : `${files.length} files and ${frames.length} light-atlas frames, every colour on the palette`);
process.exit(bad ? 1 : 0);
