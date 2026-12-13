// Contact sheets of a group:  node tools/art/armoury/sheet.mjs <group> <outDir> [first [count]]
// parallax: each strip laid twice side by side (the join is in the middle) | surfaces: tiled 3 x 2 at 2x | plats: runs of 1, 2, 3, 5 at 3x
// bgobj / large / scenery: on a dark ground, shelf-packed (3x for scenery, 2x for large, 1x for bgobj). Prints the keys in order.
import { Img } from '../px.mjs';
import { load } from './index.mjs';
import { cutPlat, layPlat, chainTile } from '../plats.mjs';
const [group, outDir = '/tmp/armoury', first = '0', count = ''] = process.argv.slice(2);
const items = await load(group), BG = 0xff3e2525, a = +first, n = count ? +count : { parallax: 4, surfaces: 8, plats: 6, bgobj: 6, scenery: 14, large: 8 }[group];
const pageN = Math.ceil(items.length / n);
const paintOf = (it) => { const r = it.paint(); return r.img || r; };
function shelf(ims, S, maxW, pad = 10) { let x = pad, y = pad, rowH = 0; const pos = []; for (const im of ims) { const w = im.w * S, h = im.h * S; if (x + w + pad > maxW) { x = pad; y += rowH + pad; rowH = 0; } pos.push([x, y]); x += w + pad; rowH = Math.max(rowH, h); } return { pos, H: y + rowH + pad }; }
for (let p = 0; p * n < items.length; p++) { if (p * n < a) continue; const set = items.slice(p * n, p * n + n); let sheet;
  if (group === 'parallax') { const ims = set.map(paintOf); sheet = new Img(1024, ims.reduce((s, i) => s + i.h + 8, 8)); sheet.rect(0, 0, sheet.w, sheet.h, BG); let y = 8; for (const im of ims) { sheet.blit(im, 0, y); sheet.blit(im, 512, y); y += im.h + 8; } sheet.save(`${outDir}/${group}_${p}.png`); }
  else if (group === 'surfaces') { const ims = set.map(paintOf), cell = 64 * 3 * 2 + 12; sheet = new Img(cell * 4, Math.ceil(set.length / 4) * (64 * 2 * 2 + 12)); sheet.rect(0, 0, sheet.w, sheet.h, BG);
    ims.forEach((im, i) => { const t = new Img(192, 128); for (let y = 0; y < 128; y += im.h) for (let x = 0; x < 192; x += im.w) t.blit(im, x, y); sheet.blit(t.scale(2), (i % 4) * cell + 6, ((i / 4) | 0) * (260) + 6); }); sheet.save(`${outDir}/${group}_${p}.png`); }
  else if (group === 'plats') { const ch = chainTile(), runs = [1, 2, 3, 5], S = 3; const H = set.reduce((s, k) => s + k.h + 14 + (k.chain ? 32 : 0), 10); sheet = new Img(16 * 11 + 70, H); sheet.rect(0, 0, sheet.w, sheet.h, BG); let y = 10;
    for (const kd of set) { const fr = cutPlat(kd); if (kd.chain) y += 32; let x = 10; for (const r of runs) { sheet.blit(layPlat(fr, r), x, y); if (kd.chain) for (const cx of r === 1 ? [x + 2, x + 10] : [x + 2, x + r * 16 - 6]) { sheet.blit(ch, cx, y - 16); sheet.blit(ch, cx, y - 32); } x += r * 16 + 10; } y += kd.h + 14; } sheet.save(`${outDir}/${group}_${p}.png`, S); }
  else { const S = group === 'scenery' ? 3 : group === 'large' ? 2 : 1, ims = set.map(paintOf), maxW = group === 'bgobj' ? 1300 : 1400, { pos, H } = shelf(ims, S, maxW); sheet = new Img(maxW, H); sheet.rect(0, 0, maxW, H, BG);
    ims.forEach((im, i) => sheet.blit(S > 1 ? im.scale(S) : im, pos[i][0], pos[i][1])); sheet.save(`${outDir}/${group}_${p}.png`); }
  console.log(`${group}_${p}.png:`, set.map((s) => s.k).join(' ')); }
