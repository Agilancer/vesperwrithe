// The two winged posts of a room that can be crossed off the floor (src/feats.js): a turned brass post on a stone foot, a gilt spearhead between two small wings; dull, and lit.
//   node tools/art/packs/posts.mjs [<out.png>]     bakes the pack by itself (assets/packs/posts.png); with a name: a sheet to look at, x4, and nothing baked
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { Atlas, Img } from '../px.mjs'; import { make, after, rod, MT, E, quad } from '../gins/_kit.mjs'; import { finishSheet } from '../foes/_relief.mjs';
const INK = '#140d1f';
const WING = ['........ooo', '......ooaao', '....ooaabbo', '..ooaabbbo.', '.oaabbbooo.', 'oabbbooaabo', 'obbooaabbo.', 'occoabbboo.', '.ooabbooabo', '..obbooabo.', '..occoabo..', '...oo.oo...'];
const HEAD = ['....o....', '...oao...', '...oao...', '..oabco..', '..oabco..', '.oaabcco.', '.oaabcco.', '.oaabcco.', '..oabco..', '...obo...', '..oabco..', '..ooooo..'];
export const post = (lit) => make(34, 40, 17, 38, (K) => { const x = 17, f = 38;
  K.slab(quad(x - 8, f - 4, 16, 4), MT.stoneD, { z: 4, bev: 1.4 }); K.slab(quad(x - 6, f - 7, 12, 3), MT.stoneD, { z: 3, bev: 1.2 });
  rod(K, x, f - 20, x, f - 7, 2, MT.brass, 4, {}); K.slab(quad(x - 3.5, f - 9, 7, 2), MT.brass, { z: 7, bev: 0.8 }); K.slab(quad(x - 3.5, f - 21, 7, 2), MT.brass, { z: 7, bev: 0.8 });
  // the wings: three feathers a side, laid by hand
  after(K, (I) => { const [a, b, c, o] = lit ? [E.gold[5] || E.gold[4], E.gold[4], E.gold[2], INK] : [E.gold[3], E.gold[2], E.gold[1], INK], P = { a, b, c, o };
    for (const s of [0, 1]) WING.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (P[r[i]]) I.px(s ? x + 4 + i : x - 4 - i, f - 36 + j, P[r[i]]); });
HEAD.forEach((r, j) => { for (let i = 0; i < 9; i++) if (P[r[8 - i]]) I.px(x - 4 + i, f - 33 + j, P[r[8 - i]]); });
    for (const d of [-4, -3, 3, 4]) I.px(x + d, f - 29, b); for (const d of [-1, 0, 1]) I.px(x + d, f - 22, c); });
}, { sd: 7 });
export function bakePack() { const A = new Atlas(256); for (const [n, f] of [['post_0', post(0)], ['post_1', post(1)]]) { const b = f.img.bounds(); A.add(n, f.img.crop(b.x, b.y, b.w, b.h), { ox: f.ox - b.x, oy: f.oy - b.y }); } return [{ name: 'posts', atlas: A, meta: {}, lazy: true }]; }
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) for (const { name, atlas } of bakePack()) {
  const b = atlas.build(), f = 'assets/art.json', lock = 'assets/.art.lock', t0 = Date.now(); finishSheet(b.img, b.frames, {}); console.log(name, b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  if (process.argv[2]) { const o = new Img(b.img.w, b.img.h); o.rect(0, 0, b.img.w, b.img.h, '#5a5470'); o.blit(b.img, 0, 0); o.scale(4).save(process.argv[2]); continue; }
  b.img.save(`assets/packs/${name}.png`);
  for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 60000) throw new Error('assets/.art.lock is held: bake again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60); } }
  try { const now = JSON.parse(fs.readFileSync(f, 'utf8')); now.atlases[name] = { src: `packs/${name}.png`, frames: b.frames, lazy: true }; fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f); } finally { fs.rmdirSync(lock); }
}
