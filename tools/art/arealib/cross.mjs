// The critics' cross-area sheet: one area's textures (painted live) above every OTHER baked area's, so a near-copy shows.
//   node tools/art/arealib/cross.mjs <area> <surfaces|parallax> <outDir>
// surfaces: one 64 x 64 tile each (the area's own first, framed); parallax: the bottom-left 192 x 96 of each strip.
// Pages are cut at about 1600 px tall: <area>_cross_<group>_<n>.png.
import fs from 'node:fs';
import { Img } from '../px.mjs';
import { readPng } from './png.mjs';
import { text } from './font.mjs';

const [area, group = 'surfaces', outDir = '/tmp/arealib'] = process.argv.slice(2);
const root = new URL('../../../assets/', import.meta.url);
const [cw, ch] = group === 'parallax' ? [192, 96] : [64, 64];
const BG = 0xff3e2525, LAB = 0xffd8c8b8, MINE = 0xff6ad0e0, W = 1500, pad = 8, lab = 10;
const crop = (im) => { const t = new Img(cw, ch); const x = 0, y = Math.max(0, im.h - ch); for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) t.px(i, j, im.get((x + i) % im.w, (y + j) % im.h)); return t; };
const cells = [];
const { load } = await import(`../${area}/index.mjs`);
for (const it of await load(group)) { const r = it.paint(); cells.push({ who: area, k: it.k, im: crop(r.img || r), mine: true }); }
for (const a of fs.readdirSync(root).sort()) {
  if (a === area) continue;
  const mf = new URL(`${a}/manifest.json`, root);
  if (!fs.existsSync(mf)) continue;
  const g = (JSON.parse(fs.readFileSync(mf, 'utf8')).groups || {})[group];
  if (!g) continue;
  for (const k of Object.keys(g)) { const f = new URL(`${a}/${group}/${k}.png`, root); if (fs.existsSync(f)) cells.push({ who: a, k, im: crop(readPng(f.pathname)) }); }
}
const per = Math.floor((W - pad) / (cw + pad)), rowH = ch + lab + pad, rowsPer = Math.max(1, Math.floor(1600 / rowH));
let page = 0;
for (let s = 0; s < cells.length; s += per * rowsPer, page++) {
  const set = cells.slice(s, s + per * rowsPer), rows = Math.ceil(set.length / per), sheet = new Img(W, rows * rowH + pad);
  sheet.rect(0, 0, W, sheet.h, BG);
  set.forEach((c, i) => { const x = pad + (i % per) * (cw + pad), y = pad + ((i / per) | 0) * rowH;
    if (c.mine) sheet.rect(x - 2, y + lab - 2, cw + 4, ch + 4, MINE);
    sheet.blit(c.im, x, y + lab); text(sheet, `${c.who.slice(0, 5)} ${c.k}`.slice(0, Math.floor(cw / 4)), x, y + 1, c.mine ? MINE : LAB); });
  sheet.save(`${outDir}/${area}_cross_${group}_${page}.png`);
}
console.log(`${cells.length} ${group} (${cells.filter((c) => c.mine).length} ${area}) on ${page} page(s) in ${outDir}`);
