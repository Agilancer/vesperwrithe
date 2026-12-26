// The beds of the Hanging Gardens, the lawns that swing under him (src/gins.js: `bed`): a tray of lead and stone on an iron frame, as deep as his knee,
// and what grows in it, one picture for each look and each width, with an eye at either end for its chain. What hangs off the underside of it trails after
// it as it goes: five pictures of it, from hard left to hard right. The pool is a pan of water with lilies on it. A lazy pack of its own, `gardenbeds`:
//   node tools/art/phobos/gardenbeds.mjs [--look <out.png>]     bakes it alone into assets/, under art.json's lock (or only shows it)
import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
import { Atlas, Img } from '../px.mjs'; import { Town, M, E, hash, quad, disc, rng, vnoise, clamp } from '../mason.mjs';
import { STU, LMG, YW, TRI, TRID, box } from './mansion.mjs';
import * as G from './gardenkit.mjs';
import { finishSheet } from '../foes/_relief.mjs';
const { abs, max, min, floor, round, sin, PI } = Math;
export const LOOKS = { nursery: [4], lawn: [3, 4, 5], rose: [3, 4, 5], lavender: [3, 4, 5], pool: [4, 5], clover: [4, 5] }, LEANS = 5;
const TOP = 34, H = 66, SIDE = 10;   // (its turf's row; how much of the picture is under and over it)
// the tray: x = SIDE is its left end, TOP the row he stands on
export function tray(look, w) {
  const W = w * 16, P = { back: new Img(W + SIDE * 2, H), W: W + SIDE * 2, H, FLY: H, lamps: [], lights: [] }, K = new Town(P, 0, 0, P.W, H), x0 = SIDE, x1 = SIDE + W, iron = { ...M.iron, b: 2.3, amp: 3.4 }, lead = { R: [E.stone[0], E.stone[1], E.stone[2], E.stone[3], E.stone[4], E.stone[5]], b: 2.4, amp: 3, tex: 'none' };
  // the body: stone sides, chamfered in under it, a band of iron along the foot
  K.slab([[x0, TOP + 5], [x1, TOP + 5], [x1 - 2, TOP + 15], [x1 - 9, TOP + 20], [x0 + 9, TOP + 20], [x0 + 2, TOP + 15]], look === 'pool' ? lead : { ...TRID, b: 3 }, { z: 4, bev: 2.4, h: 3.4, t: (x) => (look === 'pool' ? 0 : (x - x0) % 26 === 25 ? -1.4 : (hash(floor((x - x0) / 26), w) - 0.5) * 0.7) });
  K.slab(quad(x0 - 2, TOP + 3, W + 4, 5), TRI, { z: 8, bev: 1.6, h: 2.4 }); K.slab(quad(x0 + 6, TOP + 19, W - 12, 3), iron, { z: 7, bev: 1.2 }); for (const x of [x0 + 11, x1 - 15]) K.slab(quad(x, TOP + 2, 5, 20), iron, { z: 10, bev: 1.4, h: 2 });
  for (const x of [x0 + 5, x1 - 5]) { K.slab((a, b) => { const d = Math.hypot(a + 0.5 - x, b + 0.5 - TOP + 3); return d < 4.6 && d > 1.8; }, iron, { box: box(x, TOP - 3, 6), z: 14, bev: 1.4 }); K.slab(quad(x - 4, TOP + 1, 8, 4), iron, { z: 12, bev: 1.2 }); }
  K.after.push((I) => {
    if (look === 'pool') { for (let x = x0 + 1; x < x1 - 1; x++) for (let y = 0; y < 4; y++) { const q = sin(x / 5 + y * 1.7) + sin(x / 2.3 + 4); I.px(x, TOP + y, E.pool[y === 0 ? (q > 0.7 ? 7 : 5) : q > 0.9 ? 5 : 4 - (y > 2 ? 1 : 0)]); } const r = rng(w * 7); for (let x = x0 + 14; x < x1 - 22; x += 15 + floor(r() * 9)) { for (let i = 0; i < 9; i++) { I.px(x + i, TOP - 1, LMG[i < 3 ? 5 : 4]); if (i && i < 8) I.px(x + i, TOP, LMG[2]); } if (r() < 0.75) G.head(I, x + 3, TOP - 5, 'lily', r() < 0.5 ? 'white' : 'pink', floor(r() * 9)); } }
    else { for (let x = x0 - 1; x < x1 + 1; x++) { const q = vnoise(x / 3, w, 4); I.px(x, TOP, LMG[q > 0.35 ? 5 : 4]); I.px(x, TOP + 1, LMG[q > 0.6 ? 4 : 3]); I.px(x, TOP + 2, LMG[q > 0.5 ? 2 : 1]); if (q > 0.62) I.px(x, TOP + 3, LMG[2]); if (q > 0.8) I.px(x, TOP + 4, LMG[1]); }
      const kind = look === 'nursery' ? 'nursery' : look, h = { lawn: 11, nursery: 20, rose: 19, lavender: 20, clover: 11 }[look]; G.border(I, x0 + 10, x1 - 10, TOP, kind, h, { sd: w * 5 + look.length }); }
  });
  K.put('back', {}); return P.back;
}
// what hangs under it, leaning: k 0..4, 2 plumb. Each strand by its own length, all from the same roots
export function under(look, w, k) {
  const W = w * 16, I = new Img(W + 44, 40), r = rng(w * 31 + look.length), lean = (k - 2) * 0.42, n = round(W / 7), G0 = look === 'pool' ? G.WILLOW : G.IVY; for (let i = 0; i < n; i++) { const x = 22 + 5 + ((i + 0.2 + 0.6 * r()) / n) * (W - 12), L = round((12 + 22 * r()) * (0.75 + 0.25 * sin((i / n) * PI))), sd = floor(r() * 90), b = r(); if (hash(i, w, 5) < 0.18) continue; for (let j = 0; j < L; j++) { const X = round(x + lean * j * (0.55 + 0.45 * j / L) + (vnoise(j / 5, i, sd) - 0.5) * 2); I.px(X, j, G0[1]); if (j % 3 === 0) { const s = (j / 3 + sd) % 2 ? 1 : -1, t = 2 + (hash(j, sd) > 0.5 ? 1 : 0) - (j > L * 0.75 ? 1 : 0); for (const [a, c, q] of [[1, 0, 0], [2, 0, 1], [1, 1, -1], [2, 1, 0]]) I.px(X + s * a, j + c, G0[clamp(t + q, 0, 5)]); } } if ((look === 'rose' || look === 'clover') && b < 0.36) G.head(I, round(x + lean * L * 0.7) - 1, round(L * 0.7), 'rose', look === 'rose' ? 'crimson' : 'white', 2); }
  return I;
}
export function frames() { const out = []; for (const [look, ws] of Object.entries(LOOKS)) for (const w of ws) { out.push([`bed_${look}_${w}`, tray(look, w), { ox: SIDE, oy: TOP }]); for (let k = 0; k < LEANS; k++) out.push([`trail_${look}_${w}_${k}`, under(look, w, k), { ox: 22, oy: 0 }]); } return out; }
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const L = frames(), look = process.argv.indexOf('--look');
  if (look > 0) { const S = new Img(720, 1100); S.rect(0, 0, 720, 1100, 0xff30202a | 0); let x = 0, y = 0, k = 0; for (const [n, im, m] of L.filter(([n]) => n.startsWith('bed_'))) { S.blit(im, x, y); const nm = `trail_${n.slice(4)}_${k++ % 5}`, t = L.find(([q]) => q === nm); S.blit(t[1], x + SIDE - 22, y + TOP + 21); x += 120; if (x > 640) { x = 0; y += 96; } } S.crop(0, 0, 720, y + 100).save(process.argv[look + 1]); }
  else {
    const a = new Atlas(1024); for (const [n, im, m] of L) { const b = im.bounds(); a.add(n, im.crop(b.x, b.y, b.w, b.h), { ox: m.ox - b.x, oy: m.oy - b.y }); } const b = a.build(), f = 'assets/art.json', lock = 'assets/.art.lock', t0 = Date.now(); finishSheet(b.img, b.frames, {}); b.img.save('assets/packs/gardenbeds.png'); console.log('gardenbeds', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
    for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 60000) throw new Error('assets/.art.lock is held: bake again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60); } }
    try { const now = JSON.parse(fs.readFileSync(f, 'utf8')); now.atlases.gardenbeds = { src: 'packs/gardenbeds.png', frames: b.frames, lazy: true }; fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f); } finally { fs.rmdirSync(lock); }
  }
}
