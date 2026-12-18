// The review pictures the environmental art directive asks for that the sheets do not give.
//   node tools/art/arealib/review.mjs tile5 <area> <outDir>          every surface tiled 5 x 5 at 1x, colour beside its greyscale,
//                                                                   Straker standing on the colour block (seams, period, stripes)
//   node tools/art/arealib/review.mjs pan <area> <outDir>            every opaque strip as a far layer (p 0.5) over a silhouette
//                                                                   strip (p 0.16) at three camera positions (wrap, depth, layering)
//   node tools/art/arealib/review.mjs value <area> [group|all]       each piece's luma (Rec. 601) mean and p90 against the yardsticks:
//                                                                   Straker 57 / 97; a prop or ledge body 80 / 130; a back wall 65 / 110
//   node tools/art/arealib/review.mjs gray <in.png> [out.png]        any picture in greyscale (silhouette and value review)
//   node tools/art/arealib/review.mjs pack <area> <outDir>           all of a critic round's pictures and checks in one folder
import fs from 'node:fs';
import { Img } from '../px.mjs';
import { readPng } from './png.mjs';
import { hero, stand } from './scale.mjs';
import { text } from './font.mjs';
import { ENV } from '../palette.mjs';

const [mode, a1, a2, a3] = process.argv.slice(2);
const BG = 0xff3e2525, LAB = 0xffd8c8b8, INK = 0xff140d1f;
const luma = (c) => 0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255);
const grey = (im) => { const o = new Img(im.w, im.h); for (let i = 0; i < im.d.length; i++) { const c = im.d[i]; if (!(c >>> 24)) continue; const l = Math.round(luma(c)); o.d[i] = ((c >>> 24) << 24 | l << 16 | l << 8 | l) >>> 0; } return o; };
const paintOf = (it) => { const r = it.paint(); return r.img || r; };
const stats = (im) => { const v = []; for (const c of im.d) if (c >>> 24) v.push(luma(c)); if (!v.length) return [0, 0]; v.sort((x, y) => x - y); return [v.reduce((s, x) => s + x, 0) / v.length, v[Math.floor(v.length * 0.9)]]; };
const lib = async (area, g) => (await import(`../${area}/index.mjs`)).load(g);

if (mode === 'gray') { const im = readPng(a1); grey(im).save(a2 || a1.replace(/\.png$/, '_gray.png')); }

else if (mode === 'tile5') {
  const area = a1, out = a2 || '/tmp/arealib', items = await lib(area, 'surfaces'), H = await hero();
  const cells = items.map((it) => { const im = paintOf(it), b = new Img(im.w * 5, im.h * 5); b.tile(im, 0, 0, b.w, b.h); return { it, im: b }; });
  for (let p = 0, page = 0; p < cells.length; page++) {
    const set = []; let hgt = 6; while (p < cells.length && set.length < 4) { const c = cells[p]; if (set.length && hgt + c.im.h + 22 > 1400) break; set.push(c); hgt += c.im.h + 22; p++; }
    const W = Math.max(...set.map((c) => c.im.w * 2 + 18)), sheet = new Img(W, hgt); sheet.rect(0, 0, W, hgt, BG); let y = 6;
    for (const c of set) { text(sheet, `${c.it.k} ${c.it.kind} ${c.im.w / 5}px x5`, 6, y, LAB); y += 10; sheet.blit(c.im, 6, y); sheet.blit(grey(c.im), 12 + c.im.w, y);
      stand(sheet, H, 6 + c.im.w - 40, y + c.im.h - 1); y += c.im.h + 12; }
    sheet.save(`${out}/${area}_tile5_${page}.png`); console.log(`${area}_tile5_${page}.png: ${set.map((c) => c.it.k).join(' ')}`);
  }
}

else if (mode === 'pan') {
  const area = a1, out = a2 || '/tmp/arealib', items = await lib(area, 'parallax'), H = await hero();
  const strips = items.map((it) => ({ it, im: paintOf(it) })), opaque = strips.filter((s) => s.im.a(0, s.im.h - 1) && s.im.a(10, 3)), sil = strips.filter((s) => !opaque.includes(s));
  const dim = (im, t) => { const o = Img.from ? Img.from(im) : im.crop(0, 0, im.w, im.h); return o.recolor((c) => { const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255, R = INK & 255, G = (INK >> 8) & 255, B = (INK >> 16) & 255; return ((c >>> 24) << 24 | Math.round(b + (B - b) * t) << 16 | Math.round(g + (G - g) * t) << 8 | Math.round(r + (R - r) * t)) >>> 0; }); };
  const lay = (v, im, gx, p, footY) => { const w = im.w; let x = Math.round(-gx * p); x = ((x % w) + w) % w - w; for (; x < v.w; x += w) v.blit(im, x, footY - im.h); };
  const CAM = [0, 700, 1500], VW = 640, VH = 360, FLOOR = 296, rows = [];
  // opaque strips pan alone at p 0.5 (they are back-wall bands or the near layer); each silhouette at p 0.16 over the next
  // silhouette at p 0.06 (held a step darker), over the sky: the depth stack of open air
  const jobs = [...opaque.map((o) => ({ near: o, far: null, p: 0.5 })), ...sil.map((s, i) => ({ near: s, far: sil.length > 1 ? sil[(i + 1) % sil.length] : null, p: 0.16 }))];
  for (const jb of jobs) {
    const row = new Img(CAM.length * (VW + 8), VH + 12); row.rect(0, 0, row.w, row.h, BG);
    text(row, `${jb.near.it.k} (p ${jb.p})${jb.far ? ` over ${jb.far.it.k} (p 0.06)` : ''}; camera x ${CAM.join(', ')}`, 4, 1, LAB);
    const far = jb.far ? dim(jb.far.im, 0.45) : null, near = dim(jb.near.im, jb.p === 0.5 ? 0.22 : 0.3);
    CAM.forEach((gx, j) => { const v = new Img(VW, VH); v.rect(0, 0, VW, VH, ENV.deep[0]); if (far) lay(v, far, gx, 0.06, FLOOR - 40); lay(v, near, gx, jb.p, FLOOR); v.rect(0, FLOOR, VW, VH - FLOOR, ENV.stone[1]); v.hline(0, VW - 1, FLOOR, ENV.stone[3]); stand(v, H, 320, FLOOR); row.blit(v, j * (VW + 8), 11); });
    rows.push(row);
  }
  for (let p = 0; p * 3 < rows.length; p++) { const set = rows.slice(p * 3, p * 3 + 3), sheet = new Img(set[0].w, set.reduce((s, r) => s + r.h, 0)); let y = 0; for (const r of set) { sheet.blit(r, 0, y); y += r.h; }
    sheet.save(`${out}/${area}_pan_${p}.png`); console.log(`${area}_pan_${p}.png`); }
  if (!opaque.length) console.log('no opaque strips');
}

else if (mode === 'value') {
  const area = a1, which = a2 && a2 !== 'all' ? [a2] : ['surfaces', 'parallax', 'plats', 'bgobj', 'scenery', 'large', 'extras'], { cutPlat } = await import('../plats.mjs');
  for (const g of which) { let items; try { items = await lib(area, g); } catch (e) { continue; } let over = 0;
    for (const it of items) { let im, lim;
      if (g === 'plats') { im = it.run(5); lim = [80, 130]; }
      else { im = paintOf(it); lim = g === 'surfaces' ? (it.kind === 'wall' || it.kind === 'ceiling' ? [65, 110] : [80, 130]) : g === 'parallax' || g === 'bgobj' ? [65, 110] : [80, 130]; }
      const [m, p] = stats(im), bad = m > lim[0] || p > lim[1]; if (bad) over++;
      console.log(`${g.padEnd(9)} ${it.k.padEnd(28)} mean ${m.toFixed(0).padStart(3)}  p90 ${p.toFixed(0).padStart(3)}  ${bad ? `OVER (${lim.join('/')})` : ''}`); }
    console.log(`${g}: ${items.length} pieces, ${over} over the yardstick`); }
}

else if (mode === 'pack') {
  // everything a critic round needs, in one folder: the sheets at the run's zooms, the 5 x 5 tiles, the pans, the seeded and
  // composed mock rooms, the cross-area sheets, and the checks' text (check.txt, islands.txt, value.txt)
  const { spawnSync } = await import('node:child_process'), area = a1, out = a2 || `/tmp/arealib/${area}`, here = new URL('.', import.meta.url).pathname;
  fs.mkdirSync(out, { recursive: true });
  const run = (file, args, env = {}) => { const r = spawnSync('node', [here + file, ...args], { env: { ...process.env, ...env }, encoding: 'utf8', maxBuffer: 1 << 26 }); return (r.stdout || '') + (r.stderr || ''); };
  for (const [g, env] of [['parallax', {}], ['surfaces', {}], ['plats', {}], ['bgobj', { ZOOM: '2', TAG: '_2x' }], ['scenery', { ZOOM: '3' }], ['large', {}], ['extras', { ZOOM: '3' }]]) run('sheet.mjs', [area, g, out], env);
  run('review.mjs', ['tile5', area, out]); run('review.mjs', ['pan', area, out]);
  run('mock.mjs', [area, out, '1,2,3,4', '2']);
  const { SCENES = [] } = await import(`../${area}/scenes.mjs`).catch(() => ({})); if (SCENES.length) run('mock.mjs', [area, out, 'scenes', '2']);
  run('cross.mjs', [area, 'surfaces', out]); run('cross.mjs', [area, 'parallax', out]);
  fs.writeFileSync(`${out}/check.txt`, run('check.mjs', [area, 'all'])); fs.writeFileSync(`${out}/islands.txt`, run('islands.mjs', [area])); fs.writeFileSync(`${out}/value.txt`, run('review.mjs', ['value', area, 'all']));
  console.log(fs.readdirSync(out).length, 'files in', out);
}

else console.log('modes: tile5 <area> <out> | pan <area> <out> | value <area> [group] | gray <in.png> [out.png] | pack <area> <out>');
