// A contact sheet of the props in tools/art/deco/_<area id>_more.mjs (its `MORE` list) on a ground as dark as a back
// wall, three times life size:   node tools/prop_sheet.mjs <area id> back|front <out.png>
import { Img } from './art/px.mjs';
const [, , th, which, file] = process.argv;
const { MORE } = await import(`./art/deco/_${th}_more.mjs`);
const sel = MORE.filter((p) => (p.layer === 'front') === (which === 'front'));
const ims = sel.map((p) => { const r = p.paint(); return r.img || r; });
const W = ims.reduce((s, i) => s + i.w + 10, 10), H = Math.max(...ims.map((i) => i.h)) + 20, out = new Img(W, H);
out.rect(0, 0, W, H, 0xff3e2525);
let x = 10; for (const [k, i] of ims.entries()) { out.blit(i, x, sel[k].at === 'ceil' ? 6 : sel[k].at === 'wall' ? 14 : H - 10 - i.h); x += i.w + 10; }
out.save(file, 3); console.log(sel.map((p) => p.k).join(' '));
