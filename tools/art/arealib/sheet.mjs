// Contact sheets of an area's art library, every piece with Straker beside it at true size (the same zoom as the piece).
//   node tools/art/arealib/sheet.mjs <area> <group> <outDir> [first [count]]
//   groups: parallax | surfaces | plats | bgobj | scenery | large
// parallax : each strip laid twice side by side (the join is in the middle), Straker standing on its bottom edge twice
// surfaces : a 4 x 3 block of the tile (256 x 192) with Straker standing in front of it; stairs get a staircase of 16 px treads
// plats    : runs of 1, 2, 3 and 5 tiles; Straker stands on the 3 and 5 (the top row is the walking line)
// bgobj    : the object on a floor line with Straker beside it, a ruler (a tick every tile, a long one every 64 px = one Straker)
// scenery / large: floor pieces stand on the line; wall pieces hang at the default mount (3 rows up); ceiling pieces hang
//   as low as the engine lets them (the clear air under a hung prop is six rows: 96 px); 'front' pieces are marked F.
// A label in the corner gives the piece's number, key and its height in Strakers (1.00 = 64 px).
import { Img, C } from '../px.mjs';
import { readPng } from './png.mjs';
import { hero, stand, ruler, HERO_H } from './scale.mjs';
import { text, textW } from './font.mjs';
import { cutPlat, layPlat, chainTile } from '../plats.mjs';

const [area, group, outDir = '/tmp/arealib', first = '0', count = ''] = process.argv.slice(2);
const { load } = await import(`../${area}/index.mjs`);
const items = await load(group), H = await hero(), BG = 0xff3e2525, FLOOR = 0xff241418, LAB = 0xffd8c8b8, DIM = 0xff8a7a9a;
const n = count ? +count : { parallax: 4, surfaces: 6, plats: 6, bgobj: 4, scenery: 12, large: 6, extras: 12 }[group], a = +first;
const paintOf = (it) => { const r = it.paint(); return r.img || r; };
const ratio = (h) => (h / HERO_H).toFixed(2);
const label = (img, i, it, h, x, y) => text(img, `${i} ${it.k} ${ratio(h)}`, x, y, LAB);
function shelf(cells, maxW, pad = 12) { let x = pad, y = pad, rowH = 0; const pos = []; for (const c of cells) { if (x + c.w + pad > maxW) { x = pad; y += rowH + pad; rowH = 0; } pos.push([x, y]); x += c.w + pad; rowH = Math.max(rowH, c.h); } return { pos, H: y + rowH + pad }; }

for (let p = 0; p * n < items.length; p++) { if (p * n < a) continue; const set = items.slice(p * n, p * n + n), base = p * n; let sheet;
  if (group === 'parallax') { const ims = set.map(paintOf); sheet = new Img(1024, ims.reduce((s, i) => s + i.h + 22, 6)); sheet.rect(0, 0, sheet.w, sheet.h, BG); let y = 6;
    ims.forEach((im, i) => { label(sheet, base + i, set[i], im.h, 4, y); y += 8; sheet.blit(im, 0, y); sheet.blit(im, 512, y); stand(sheet, H, 90, y + im.h - 1); stand(sheet, H, 730, y + im.h - 1, { flip: true }); y += im.h + 14; }); }
  else if (group === 'surfaces') { const S = 2, cw = 256 * S + 12, ch = 192 * S + 22; sheet = new Img(cw * 2, Math.ceil(set.length / 2) * ch + 6); sheet.rect(0, 0, sheet.w, sheet.h, BG);
    set.forEach((it, i) => { const im = paintOf(it), t = new Img(256, 192), ox = (i % 2) * cw + 6, oy = ((i / 2) | 0) * ch + 6;
      if (it.kind === 'stair') { for (let k = 0; k < 8; k++) { for (let y = 0; y < 192; y += im.h) for (let x = 0; x < 16; x += im.w) { /* tread tiles below */ } }
        for (let x = 0; x < 256; x += im.w) for (let y = 0; y < 192; y += im.h) t.blit(im, x, y); }
      else for (let x = 0; x < 256; x += im.w) for (let y = 0; y < 192; y += im.h) t.blit(im, x, y);
      sheet.blit(t.scale(S), ox, oy + 10); text(sheet, `${base + i} ${it.k} ${it.kind}`, ox, oy, LAB);
      const hs = new Img(256, 192); stand(hs, H, 128, 190); sheet.blit(hs.scale(S), ox, oy + 10); }); }
  else if (group === 'plats') { const ch = chainTile((await import(`../${area}/plats.mjs`).catch(() => ({}))).chain), runs = [1, 2, 3, 5], S = 2; const rows = set.map((kd) => ({ kd, h: kd.h + (kd.chain ? 40 : 0) + HERO_H + 22 })); sheet = new Img(560, rows.reduce((s, r) => s + r.h * S, 6)); sheet.rect(0, 0, sheet.w, sheet.h, BG); let y = 4;
    rows.forEach(({ kd, h }, i) => { const row = new Img(280, h), top = HERO_H + 12 + (kd.chain ? 40 : 0), fr = cutPlat(kd); let x = 6; row.rect(0, 0, 280, h, BG);
      for (const r of runs) { row.blit(layPlat(fr, r), x, top); if (kd.chain) for (const cx of r === 1 ? [x + 2, x + 10] : [x + 2, x + r * 16 - 6]) for (let k = 1; k <= 3; k++) row.blit(ch, cx, top - 16 * k);
        if (r >= 3) stand(row, H, x + (r === 3 ? 24 : 56), top); x += r * 16 + 8; }
      sheet.blit(row.scale(S), 0, y); text(sheet, `${base + i} ${kd.k} H${kd.h}`, 4, y + 2, LAB); y += h * S; }); }
  else { const S = +process.env.ZOOM || (group === 'scenery' || group === 'extras' ? 3 : group === 'large' ? 2 : 1), maxW = group === 'bgobj' ? 1500 : 1500, cells = [];
    for (const [i, it] of set.entries()) { const r = it.paint(), im = r.img || r, b = im.bounds() || { x: 0, y: 0, w: im.w, h: im.h }, c = im.crop(b.x, b.y, b.w, b.h), at = it.at || 'floor', front = it.layer === 'front';
      const ax = Math.floor(c.w / 2), lift = at === 'wall' ? 48 : 0, ceilGap = at === 'ceil' ? 96 : 0;
      const up = Math.max(c.h + lift, HERO_H) + 6, down = at === 'ceil' ? 0 : 0;       // rows over the floor line
      const w = (c.w + H.img.w + 30) * S, ht = ((at === 'ceil' ? c.h + ceilGap : up) + 14) * S + 10;
      const cell = new Img(Math.max(w, textW(`${base + i} ${it.k} 0.00 F`) + 4), ht); cell.rect(0, 0, cell.w, cell.h, 0xff2c1c20);
      const floorY = ht - 4 * S; const small = new Img(cell.w / S, ht / S); small.rect(0, 0, small.w, small.h, 0xff2c1c20); const fy = Math.floor(floorY / S), x0 = 6;
      small.rect(0, fy, small.w, small.h - fy, FLOOR);
      if (at === 'ceil') { small.rect(0, 0, small.w, 3, FLOOR); small.blit(c, x0, 3); stand(small, H, x0 + c.w + 14 + H.ox, 3 + c.h + ceilGap + (0)); const gy = 3 + c.h + ceilGap; small.rect(0, gy, small.w, small.h - gy, FLOOR); }
      else { small.blit(c, x0, fy - lift - c.h); stand(small, H, x0 + c.w + 14 + H.ox, fy); }
      ruler(small, 1, fy, Math.min(fy, 128));
      cell.blit(S > 1 ? small.scale(S) : small, 0, 0); if (front) cell.rect(cell.w - 8, 0, 8, 8, 0xffd04a4a);
      text(cell, `${base + i} ${it.k} ${ratio(c.h)}${front ? ' F' : ''}`, 3, 3, LAB); cells.push(cell); }
    const { pos, H: SH } = shelf(cells, maxW); sheet = new Img(maxW, SH); sheet.rect(0, 0, maxW, SH, BG); cells.forEach((cl, i) => sheet.blit(cl, pos[i][0], pos[i][1])); }
  sheet.save(`${outDir}/${area}_${group}${process.env.TAG || ''}_${p}.png`); console.log(`${area}_${group}_${p}.png:`, set.map((s, i) => `${base + i}:${s.k}`).join(' ')); }
