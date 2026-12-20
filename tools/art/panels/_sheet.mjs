// A district's landmark plate as the game shows it, for review:  node tools/art/panels/_sheet.mjs <district> <out dir> [old plate.png]
//   <district>_plate.png   every cell over the district's own back wall at the game's opacity, Straker beside each at
//                          true size, the bays cut at the floor as a room cuts them (and bayA's lights cut through where
//                          the district has a vista), at 1x
//   <district>_x3.png      the shrine at 3x, nearest neighbour
//   <district>_cmp.png     with an old plate given: old above, new below, same wall, same scale
import fs from 'node:fs';
import { Img, C, mix } from '../px.mjs';
import { readPng } from '../arealib/png.mjs';
import { hero, stand } from '../arealib/scale.mjs';
import { commissions } from '../../../src/districts.js';
import { CELLS, lancetCut } from './_atelier.mjs';

const [key, out = '.', old] = process.argv.slice(2), spec = commissions[key];
if (!spec) { console.log('no such district: ' + key); process.exit(1); }
const H = await hero();
const wallOf = () => { const cols = spec[7] || ['#211a30', '#231b31', '#20192d', '#241d34', '#302440'], w = new Img(1040, 330);
  for (let row = 0; row < 21; row++) for (let x = -((row * 27) % 59), n = 0; x < 1040; n++) { const a = (Math.imul((x + row * 32771) ^ 421, 2654435761) >>> 0), bw = 34 + (a % 31); w.rect(x, row * 16, bw - 1, 15, C(cols[a >>> 30])); w.rect(x + 1, row * 16, bw - 3, 1, C(cols[4])); x += bw; }
  for (let i = 0; i < w.d.length; i++) if (!(w.d[i] >>> 24)) w.d[i] = C('#100d1f');
  return w; };
function lay(plate) {
  const s = wallOf(), floor = 300, alpha = 0.85;
  const put = (name, dx, rows, top) => { const [x, y, w, h] = CELLS[name], hh = rows || h, y0 = top != null ? top : floor - hh;
    for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) { const c = plate.get(x + i, y + j); if (!(c >>> 24)) continue;
      if (name === 'bayA' && spec[9]) { const cut = lancetCut(i - 80); if (cut && j <= 240 && j > 240 - cut) { s.px(dx + i, y0 + j, C('#0c1024')); continue; } }
      s.px(dx + i, y0 + j, mix(s.get(dx + i, y0 + j), c, alpha)); } };
  put('pier', 4); put('shrine', 62); put('pier', 372); put('bayA', 444, 256); put('bayB', 612, 256); put('stdA', 776, 0, 12); put('stdB', 880, 0, 12);
  s.rect(0, floor, 1040, 30, C('#17121f')); s.rect(0, floor, 1040, 2, C('#6a5a66'));
  for (const x of [40, 420, 600, 770, 990]) stand(s, H, x, floor);
  return s;
}
const plate = readPng(`assets/landmarks/${key}.png`), sheet = lay(plate);
fs.mkdirSync(out, { recursive: true });
sheet.save(`${out}/${key}_plate.png`);
plate.crop(...CELLS.shrine).save(`${out}/${key}_x3.png`, 3);
if (old) { const o = lay(readPng(old)), c = new Img(1040, 664); c.blit(o, 0, 0); c.blit(sheet, 0, 334); c.save(`${out}/${key}_cmp.png`); }
console.log(`${key}: ${out}/${key}_plate.png ${out}/${key}_x3.png` + (old ? ` ${out}/${key}_cmp.png` : ''));
