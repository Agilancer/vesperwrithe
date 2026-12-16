// Review pictures the environmental directive asks for (docs/briefs/env-art-directive.md, VISUAL VALIDATION), beside sheet.mjs and mock.mjs.
//   node tools/art/arealib/review.mjs tile <area> <outDir> [key,key,...]
//     every surface (or the keys named) tiled 5 x 5 at 1x, its grayscale beside it, Straker at true size in front: seams, period, value
//   node tools/art/arealib/review.mjs compare <area> <group> <rev> <outDir> [key,key,...]
//     before (the PNG baked at git revision <rev>) and after (painted now) side by side at 2x on the same ground, Straker beside each,
//     the grayscale of both under them, packed into pages <outDir>/<area>_<group>_cmp_<n>.png. Surfaces are tiled to 192 x 128,
//     parallax strips laid twice (the join in the middle), ledges as a single, a run of two and a run of five.
//   node tools/art/arealib/review.mjs gray <in.png> <out.png>      the value structure of any picture
//   node tools/art/arealib/review.mjs used <area>                   the library's keys the area's rooms use (src/areas/<area>.js), by group
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { Img } from '../px.mjs';
import { readPng } from './png.mjs';
import { cutPlat } from '../plats.mjs';
import { hero, stand } from './scale.mjs';
import { text } from './font.mjs';

const BG = 0xff3e2525, LAB = 0xffd8c8b8, [mode, ...args] = process.argv.slice(2);
const lum = (c) => { const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255; return Math.round(0.299 * r + 0.587 * g + 0.114 * b); };
const gray = (im) => { const o = Img.from(im); o.recolor((c) => { const l = lum(c); return ((c >>> 24) << 24 | l << 16 | l << 8 | l) >>> 0; }); return o; };
const tiled = (im, w, h) => { const t = new Img(w, h); t.tile(im, 0, 0, w, h); return t; };
const paintOf = (it) => { const r = it.paint(); return r.img || r; };
const fromPng = (buf) => { const f = `${process.env.TMPDIR || '/tmp'}/.review_${process.pid}.png`; fs.writeFileSync(f, buf); try { return readPng(f); } finally { fs.unlinkSync(f); } };
// a ledge kind's frames laid as the game lays them: a single (s), a run of two (l r), a run of five (l m c a r)
const platRow = (fr) => { const o = new Img(16 * 8 + 16, fr.l.h); o.blit(fr.s, 0, 0); o.blit(fr.l, 24, 0); o.blit(fr.r, 40, 0); [fr.l, fr.m, fr.c, fr.a, fr.r].forEach((p, i) => o.blit(p, 64 + i * 16, 0)); return o; };
const keysOf = (s) => (s ? s.split(',') : null);

async function libItems(area, group) { const { load } = await import(`../${area}/index.mjs`); return load(group); }
function save(im, file) { im.save(file); console.log(file, `${im.w}x${im.h}`); }

if (mode === 'gray') { const [inp, out] = args; save(gray(fromPng(fs.readFileSync(inp))), out); }

else if (mode === 'tile') { const [area, outDir, ks] = args, want = keysOf(ks), H = await hero();
  const items = (await libItems(area, 'surfaces')).filter((it) => !want || want.includes(it.k));
  for (const it of items) { const im = paintOf(it), w = im.w * 5, h = im.h * 5, sheet = new Img(w * 2 + 18, h + 20); sheet.rect(0, 0, sheet.w, sheet.h, BG);
    const t = tiled(im, w, h); sheet.blit(t, 6, 14); sheet.blit(gray(t), w + 12, 14); stand(sheet, H, 6 + (w >> 1), 14 + h - 1);
    text(sheet, `${it.k} ${it.kind} ${im.w}x${im.h} x5`, 6, 3, LAB); save(sheet, `${outDir}/${area}_tile_${it.k}.png`); } }

else if (mode === 'compare') { const [area, group, rev, outDir, ks] = args, want = keysOf(ks), H = await hero(), S = 2;
  const items = (await libItems(area, group)).filter((it) => !want || want.includes(it.k));
  const view = (im, kd) => {
    if (group === 'surfaces') return tiled(im, 192, 128);
    if (group === 'parallax') { const o = new Img(im.w * 2, im.h); o.blit(im, 0, 0); o.blit(im, im.w, 0); return o; }
    if (group === 'plats') return platRow(cutPlat(kd));
    return im; };
  const before = (kd) => { try { const buf = execFileSync('git', ['show', `${rev}:assets/${area}/${group}/${kd.k}.png`], { maxBuffer: 1 << 28 }); const im = fromPng(buf);
      if (group !== 'plats') return view(im, kd);
      // the baked plat is its frames in a row (l m a c r s l2 r2): lay runs of 1, 2 and 5 from them as the game does
      const f = (i) => im.crop(i * 16, 0, 16, im.h); return platRow({ l: f(0), m: f(1), a: f(2), c: f(3), r: f(4), s: f(5) }); }
    catch { return null; } };
  // one cell per piece (before | after, grays under), packed onto pages no wider than 1600 px at 2x (1x for strips and large objects)
  const S2 = { parallax: 1, surfaces: 1, bgobj: 1, large: 1 }[group] ? 1 : S, cells = [];
  for (const it of items) { const a = before(it), b = view(group === 'plats' ? null : paintOf(it), it), pair = [a, b];
    const pw = Math.max(...pair.map((p) => (p ? p.w : 40))), ph = Math.max(...pair.map((p) => (p ? p.h : 40))), floor = Math.max(ph, 70);
    const cell = new Img((pw + 40) * 2 + 12, floor * 2 + 24); cell.rect(0, 0, cell.w, cell.h, BG);
    pair.forEach((p, i) => { const x = 6 + i * (pw + 46); text(cell, `${i ? 'AFTER' : 'BEFORE'} ${it.k}${p ? ` ${p.w}x${p.h}` : ' (none)'}`, x, 2, LAB);
      if (!p) return; const y = 12 + floor - p.h; cell.blit(p, x, y); stand(cell, H, x + p.w + 20, 12 + floor - 1); cell.blit(gray(p), x, 12 + floor + 6 + floor - p.h); });
    cells.push(cell); }
  const maxW = Math.floor(1600 / S2), maxH = Math.floor(1600 / S2); let page = [], x = 0, y = 0, rowH = 0, n = 0;
  const flush = () => { if (!page.length) return; const w = Math.max(...page.map((q) => q.x + q.c.w)), h = Math.max(...page.map((q) => q.y + q.c.h)), o = new Img(w, h); o.rect(0, 0, w, h, 0xff1a1420);
    for (const q of page) o.blit(q.c, q.x, q.y); save(o.scale(S2), `${outDir}/${area}_${group}_cmp_${n++}.png`); page = []; x = 0; y = 0; rowH = 0; };
  for (const c of cells) { if (x && x + c.w > maxW) { x = 0; y += rowH + 4; rowH = 0; } if (y && y + c.h > maxH) flush(); page.push({ c, x, y }); x += c.w + 4; rowH = Math.max(rowH, c.h); }
  flush(); }

else if (mode === 'used') { const [area] = args, src = fs.existsSync(`src/areas/${area}.js`) ? fs.readFileSync(`src/areas/${area}.js`, 'utf8') : '';
  const man = JSON.parse(fs.readFileSync(`assets/${area}/manifest.json`, 'utf8')).groups; let n = 0, all = 0;
  for (const [g, items] of Object.entries(man)) { const ks = Object.keys(items).filter((k) => new RegExp(`['"\`/]${k}['"\`]`).test(src)); n += ks.length; all += Object.keys(items).length; console.log(`${g} (${ks.length}): ${ks.join(' ')}`); }
  console.log(`${n} of ${all} pieces are used by src/areas/${area}.js`); }

else { console.log('modes: tile | compare | gray | used (see the header)'); process.exit(1); }
