// A quick look at a kind being remade from scratch (tools/art/foes/redo/<family>/<kind>.mjs): nothing is baked.
//   node tools/art/foes/redo/_look.mjs <family> <kind> <out.png> [clip,clip,...] [scale=4]
// Every key of the chosen clips in rows on a night ground, Straker at the left of each row at the same scale.
// OLD=1 shows the kind as it is baked now (assets/), to beat. CW / CH widen the cells.
import fs from 'node:fs';
import { Img, C } from '../../px.mjs';
import { readPng } from '../../arealib/png.mjs';
const [family, kind, out, list, sc = '4'] = process.argv.slice(2), S = +sc, root = new URL('../../../../', import.meta.url);
const A = JSON.parse(fs.readFileSync(new URL('assets/art.json', root), 'utf8')).atlases, heroSheet = readPng(new URL('assets/' + A.hero.src, root)), hf = A.hero.frames.idle_0, hero = heroSheet.crop(hf.x, hf.y, hf.w, hf.h);
let clips;
if (process.env.OLD) { const at = A['foe_' + family], sh = readPng(new URL('assets/' + at.src, root)); clips = Object.fromEntries(Object.entries(at.kinds[kind]).filter(([, c]) => c && c.frames).map(([n, c]) => [n, { frames: c.frames.map((k) => { const f = at.frames[k]; return { img: sh.crop(f.x, f.y, f.w, f.h), ox: f.ox, oy: f.oy }; }) }])); }
else clips = (await (await import(new URL(`./${family}/${kind}.mjs`, import.meta.url))).bakeKind()).clips;
const names = list && list !== 'all' ? list.split(',') : Object.keys(clips), CW = +(process.env.CW || 110), CH = +(process.env.CH || 120), GY = CH - 12;
const rows = names.map((n) => clips[n].frames), cols = Math.max(...rows.map((r) => r.length)) + 1, img = new Img(cols * CW, rows.length * CH);
rows.forEach((fr, r) => { img.rect(0, r * CH, cols * CW, CH, C(r & 1 ? '#1a1836' : '#14122a')); img.rect(0, r * CH + GY, cols * CW, CH - GY, C('#2e2a4c')); img.rect(0, r * CH + GY, cols * CW, 1, C('#4c4f76'));
  img.blit(hero, 30 - hf.ox, r * CH + GY - hf.oy);
  fr.forEach((f, j) => { const im = f.img.d ? f.img : f.img.img; img.blit(im, (j + 1) * CW + (CW >> 1) - f.ox, r * CH + GY - f.oy); }); });
img.save(out, S); console.log('wrote', out, img.w * S, 'x', img.h * S, names.join(' '));
