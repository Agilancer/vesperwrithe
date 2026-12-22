// A quick look at one company of the Procession while it is being painted: nothing is baked or written but the picture.
//   node tools/art/foes/procession/_look.mjs <n> <out.png> [clip,clip,...] [scale=3]
// Every key of the chosen clips (all of them without a list) in rows on a night ground, Straker at the left of each
// row at the same scale, the body box (green), the blow's slices (red) and the muzzle (cyan) drawn when BOXES=1.
import fs from 'node:fs';
import { Img, C } from '../../px.mjs';
import { readPng } from '../../arealib/png.mjs';
import { movement } from './timing.mjs';
import { cast, company } from '../../../../src/foes/procession_cast.js';

// only this company's own module is read (never the whole roster: another painter's half-written file must not stop this look)
const [n, out, list, sc = '3'] = process.argv.slice(2), S = +sc;
const artUrl = new URL('../../../../src/foes/procession_arts/p' + String(n).padStart(2, '0') + '.js', import.meta.url);
const k = company(cast.find((r) => r[0] === +n), fs.existsSync(artUrl) && !process.env.OLD ? (await import(artUrl.href)).default : undefined);
const own = new URL('./redo/p' + String(n).padStart(2, '0') + '.mjs', import.meta.url);
const fam = (m) => (m >= 39 ? 'finale' : (m - 1) % 20 >= 16 ? 'lords' : [1, 2, 4, 7, 8, 10, 16, 24, 32, 34].includes(m) ? 'beasts' : m < 23 ? 'court' : 'outcasts');
const mod = await import(fs.existsSync(own) && !process.env.OLD ? own.href : './' + fam(k.n) + '.mjs');
const clips = movement(k, process.env.OLD ? undefined : mod.plan), names = list && list !== 'all' ? list.split(',') : Object.keys(clips);
const art = JSON.parse(fs.readFileSync(new URL('../../../../assets/art.json', import.meta.url), 'utf8')).atlases.hero;
const heroSheet = readPng(new URL('../../../../assets/' + art.src, import.meta.url)), hf = art.frames.idle_0, hero = heroSheet.crop(hf.x, hf.y, hf.w, hf.h);
const CW = +(process.env.CW || (k.elite ? 300 : 170)), CH = +(process.env.CH || (k.elite ? 230 : 150)), GY = CH - 14;
const rows = names.map((nm) => clips[nm].frames), cols = Math.max(...rows.map((r) => r.length)) + 1;
const img = new Img(cols * CW, rows.length * CH), bg = [C('#14122a'), C('#1a1836')], floor = C('#2e2a4c'), lip = C('#4c4f76');
rows.forEach((fr, r) => {
  img.rect(0, r * CH, cols * CW, CH, bg[r & 1]); img.rect(0, r * CH + GY, cols * CW, CH - GY, floor); img.rect(0, r * CH + GY, cols * CW, 1, lip);
  img.blit(hero, 40 - hf.ox, r * CH + GY - hf.oy);
  fr.forEach((f, j) => {
    const d = mod.draw(k, f, fr[j - 1]), x = (j + 1) * CW + (CW >> 1) - 20, y = r * CH + GY;
    img.blit(d.F.img, x - d.F.ox, y - d.F.oy);
    if (process.env.BOXES) {
      const box = ([bx, by, bw, bh], c) => { for (let i = 0; i < bw; i++) { img.px(x + bx + i, y + by, c); img.px(x + bx + i, y + by + bh - 1, c); } for (let i = 0; i < bh; i++) { img.px(x + bx, y + by + i, c); img.px(x + bx + bw - 1, y + by + i, c); } };
      box(d.body, C('#3ad06a')); for (const b of d.boxes) box(b, C('#ff4a4a')); img.rect(x + d.tip[0] - 1, y + d.tip[1] - 1, 3, 3, C('#4ae0ff'));
      for (const p of Object.values(d.anch || {})) img.rect(x + p[0] - 1, y + p[1] - 1, 2, 2, C('#ffd84a')); for (const p of d.fl || []) img.px(x + p[0], y + p[1], C('#ff9a2a'));
    }
  });
});
img.save(out, S);
console.log('wrote', out, img.w * S, 'x', img.h * S, names.join(' '));
