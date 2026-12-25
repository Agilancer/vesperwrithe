// The river barges that have slipped their lines (`lift` with raft and hull in src/gins.js): the Wharf's own lighters, painted by the room's painter
// (lighter, tilt in tools/art/phobos/wharf.mjs), each with her load. A small lazy pack of their own. Origin: her deck's left end, at the row he stands on.
//   node tools/art/packs/barges.mjs     bakes it alone, into assets/art.json as it stands, under its lock
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { Atlas, Img } from '../px.mjs'; import { Town } from '../mason.mjs'; import { cask } from '../town_goods.mjs'; import { lighter, tilt } from '../phobos/wharf.mjs'; import { finishSheet } from '../foes/_relief.mjs'; import { INK } from '../gins/_kit.mjs';
export const HULLS = { tilt: 9, casks: 8 }, SIDE = 12, TOP = 64, H = 122;
// the canvas's two ends, rounded down over the load and made fast to the deck (the painter's own ends stand up square)
function tuck(I, x0, x1) { for (const [e, s] of [[x0, 1], [x1 - 1, -1]]) { let top = 0; while (top < TOP && !I.a(e + s * 7, top)) top++; for (let i = 0; i < 7; i++) { const x = e + s * i, cut = top + 1 + [9, 6, 4, 3, 2, 1, 0][i]; for (let y = 0; y < TOP; y++) if (y < cut) I.px(x, y, 0); else if (!I.a(x, y)) I.px(x, y, I.get(e + s * 7, y)); if (i === 0) for (let y = cut; y < TOP; y++) I.px(x, y, INK); else I.px(x, cut, INK); } } }
export function barge(load) {
  const W = HULLS[load] * 16, P = { back: new Img(W + SIDE * 2, H), W: W + SIDE * 2, H, FLY: H, lamps: [], lights: [], moon: 1 }, K = new Town(P, 0, 0, P.W, H); K.sd = load.length;
  lighter(K, SIDE, SIDE + W, TOP, { fend: load === 'tilt' ? [0.16, 0.52, 0.86] : [0.14, 0.86] });
  if (load === 'tilt') tilt(K, SIDE + 26, SIDE + 106, TOP, 28); else for (const [x, y] of [[SIDE + 52, TOP], [SIDE + 76, TOP], [SIDE + 64, TOP - 27]]) cask(K, x, y, 22, 28, { z: 5 });
  K.put('back', {}); const I = P.back; if (load === 'tilt') tuck(I, SIDE + 26, SIDE + 106); return I;
}
export function bakePack() { const atlas = new Atlas(512); for (const n of Object.keys(HULLS)) { const I = barge(n), b = I.bounds(); atlas.add(`${n}_${HULLS[n]}`, I.crop(b.x, b.y, b.w, b.h), { ox: SIDE - b.x, oy: TOP - b.y }); } return [{ name: 'barges', atlas, meta: {}, lazy: true }]; }
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const b = bakePack()[0].atlas.build(), f = 'assets/art.json', lock = 'assets/.art.lock', t0 = Date.now(); finishSheet(b.img, b.frames, {}); b.img.save('assets/packs/barges.png'); console.log('barges', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 60000) throw new Error('assets/.art.lock is held: bake again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60); } }
  try { const now = JSON.parse(fs.readFileSync(f, 'utf8')); now.atlases.barges = { src: 'packs/barges.png', frames: b.frames, lazy: true }; fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f); } finally { fs.rmdirSync(lock); }
}
