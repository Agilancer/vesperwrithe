// Contact sheets of what every piece of his harness looks like on him, drawn from the baked hero and the cloth map
// with the game's own repainter (src/coat.js), no browser:
//   node tools/outfit_sheets.mjs <out dir> [coats|boots|scarves|sets|all] [phase | <checkout of the old revision>]
// coats_*.png: every body armour in tier order, standing, running and falling; boots_*.png: every pair, the legs large.
// The list printed beside them says which cell is which. `phase` sets the tick the living looks are caught at.
// A slot with sheets of its own (tools/outfit/<coats|boots|scarves|sets>.mjs, `export async function sheets(out, old)`:
// old against new over real rooms, at 1x and 4x; see tools/outfit/_lib.mjs) has those made in place of the plain ones.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Img, C } from './art/px.mjs';
import { readPng } from './art/arealib/png.mjs';
import { ALL_ARMOUR, ALL_BOOTS } from '../src/gear.js';
import { setPalette, coatLookOf, bootLookOf, dress } from '../src/coat.js';

const [out = '/tmp/out/outfit', what = 'all', tick = '40'] = process.argv.slice(2);
const HERE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), art = JSON.parse(fs.readFileSync(`${HERE}/assets/art.json`));
setPalette(art.palette); fs.mkdirSync(out, { recursive: true });
const hero = readPng(`${HERE}/assets/sprites/hero.png`), cloth = readPng(`${HERE}/assets/${art.atlases.hero.cloth}`), FR = art.atlases.hero.frames;
export function frameAs(name, CL, BL, t = +tick || 40) {
  const f = FR[name], im = hero.crop(f.x, f.y, f.w, f.h), mp = cloth.crop(f.x, f.y, f.w, f.h);
  dress(new Uint8Array(im.d.buffer), new Uint8Array(mp.d.buffer), f.w, f.h, false, CL, BL, CL && CL.phase ? CL.phase(t) : -1, BL && BL.phase ? BL.phase(t) : -1);
  return { img: im, ox: f.ox, oy: f.oy };
}
const DIG = { 0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['##.', '..#', '.#.', '..#', '##.'], 4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '##.', '..#', '##.'], 6: ['.##', '#..', '###', '#.#', '###'], 7: ['###', '..#', '.#.', '.#.', '.#.'], 8: ['###', '#.#', '###', '#.#', '###'], 9: ['###', '#.#', '###', '..#', '##.'] };
const num = (img, n, x, y, col) => [...String(n)].forEach((ch, k) => DIG[ch].forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') img.px(x + k * 4 + i, y + j, col); })));
function sheet(file, ids, cellW, cellH, cols, draw, sc) {
  const img = new Img(cols * cellW, Math.ceil(ids.length / cols) * cellH), b0 = C('#2b2840'), b1 = C('#34314c'), fl = C('#4a4666');
  ids.forEach((id, n) => { const cx = (n % cols) * cellW, cy = Math.floor(n / cols) * cellH; img.rect(cx, cy, cellW, cellH, (n + Math.floor(n / cols)) & 1 ? b0 : b1); img.rect(cx, cy + cellH - 6, cellW, 6, fl); draw(img, id, cx, cy + cellH - 6); num(img, n + 1, cx + 2, cy + 2, C('#e8e0f0')); });
  img.save(file, sc); console.log(file);
}
const put = (img, s, x, y) => img.blit(s.img, x - s.ox, y - s.oy);
const own = async (slot) => { const f = `${HERE}/tools/outfit/${slot}.mjs`; if (!fs.existsSync(f)) return false; const m = await import(pathToFileURL(f).href); await m.sheets(out, /^\d+$/.test(tick) ? null : tick); return true; };
if (process.argv[1].endsWith('outfit_sheets.mjs')) {
  const done = {}; for (const slot of ['coats', 'boots', 'scarves', 'sets']) if (what === slot || what === 'all') done[slot] = await own(slot);
  const coats = Object.keys(ALL_ARMOUR).sort((a, b) => (coatLookOf(a).tier - coatLookOf(b).tier)), boots = Object.keys(ALL_BOOTS).filter((id) => bootLookOf(id)).sort((a, b) => bootLookOf(a).tier - bootLookOf(b).tier);
  if ((what === 'coats' || what === 'all') && !done.coats) { for (let k = 0; k < coats.length; k += 22) sheet(`${out}/coats_${k / 22}.png`, coats.slice(k, k + 22), 150, 84, 6 > 0 ? 6 : 6, (img, id, x, y) => { const L = coatLookOf(id); put(img, frameAs('idle_0', L, null), x + 24, y); put(img, frameAs('run_3', L, null), x + 70, y); put(img, frameAs('fall_1', L, null), x + 122, y - 4); }, 3);
    coats.forEach((id, n) => { const L = coatLookOf(id), p = ALL_ARMOUR[id].parts; console.log(String(n + 1).padStart(2), id.padEnd(11), ('t' + L.tier).padEnd(4), ALL_ARMOUR[id].name.padEnd(26), p ? Object.values(p).join(' ') : '(old)', L.fx ? (L.fx.full ? '** ' : '* ') + L.fx.theme : ''); }); }
  if ((what === 'boots' || what === 'all') && !done.boots) { for (let k = 0; k < boots.length; k += 32) sheet(`${out}/boots_${k / 32}.png`, boots.slice(k, k + 32), 84, 44, 8, (img, id, x, y) => { const L = bootLookOf(id), cut = (s) => ({ img: s.img.crop(0, s.oy - 30, s.img.w, 34), ox: s.ox, oy: 30 }); put(img, cut(frameAs('idle_0', null, L)), x + 18, y); put(img, cut(frameAs('run_3', null, L)), x + 54, y); }, 5);
    boots.forEach((id, n) => { const L = bootLookOf(id), p = ALL_BOOTS[id].parts; console.log(String(n + 1).padStart(2), id.padEnd(11), ('t' + L.tier).padEnd(4), ALL_BOOTS[id].name.padEnd(26), p ? Object.values(p).join(' ') : '(old)', L.fx ? (L.fx.full ? '** ' : '* ') + L.fx.theme : ''); }); }
}
