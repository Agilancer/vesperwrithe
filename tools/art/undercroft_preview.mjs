// Contact sheets of the Undercroft's new art at 4x: platforms (every kind at 1, 2, 3, 5 tiles), props, and the backdrops.
//   node tools/art/undercroft_preview.mjs outDir
import { Img } from './px.mjs';
import { PLATS, CHAIN, cutPlat, layPlat, chainTile } from './plats.mjs';
import { MORE } from './deco/_undercroft_more.mjs';
const out = process.argv[2] || '/tmp/uc_prev', S = 4, BG = 0xff3e2525;
const kinds = PLATS.undercroft(), ch = chainTile(CHAIN.undercroft), runs = [1, 2, 3, 5];
for (const [name, set] of [['plats_a', kinds.slice(0, 5)], ['plats_b', kinds.slice(5)]]) {
  const sheet = new Img(16 * 11 + 70, set.reduce((s, k) => s + k.h + 14 + (k.chain ? 32 : 0), 10)); sheet.rect(0, 0, sheet.w, sheet.h, BG); let y = 10;
  for (const kd of set) { const fr = cutPlat(kd); if (kd.chain) y += 32; let x = 10; for (const n of runs) { sheet.blit(layPlat(fr, n), x, y); if (kd.chain) for (const cx of n === 1 ? [x + 2, x + 10] : [x + 2, x + n * 16 - 6]) { sheet.blit(ch, cx, y - 16); sheet.blit(ch, cx, y - 32); } x += n * 16 + 10; } y += kd.h + 14; }
  sheet.save(`${out}/${name}.png`, S);
}
const ims = MORE.map((p) => { const r = p.paint(); return { k: p.k, im: r.img || r, at: p.at }; });
for (const [name, set] of [['props_a', ims.slice(0, 5)], ['props_b', ims.slice(5)]]) {
  const Wd = set.reduce((s, i) => s + i.im.w + 14, 14), Ht = Math.max(...set.map((i) => i.im.h)) + 24, sheet = new Img(Wd, Ht); sheet.rect(0, 0, Wd, Ht, BG); let x = 14;
  for (const i of set) { sheet.blit(i.im, x, i.at === 'ceil' ? 8 : i.at === 'wall' ? Math.floor((Ht - i.im.h) / 2) : Ht - 10 - i.im.h); x += i.im.w + 14; }
  sheet.save(`${out}/${name}.png`, S);
}
console.log('props:', ims.map((i) => i.k).join(' '), '\nplats:', kinds.map((k) => k.k).join(' '));
