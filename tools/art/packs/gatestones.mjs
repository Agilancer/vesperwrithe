// The Castle Gate's stones (src/gatestones.js; the room is approach_2, painted by tools/art/phobos/approach.mjs castleGate, which lays the band they
// are let into and an empty cup at every place): the pack `gatestones`, lazy.
//   cup         an iron collar with four claws and nothing in it. Origin: its middle. The room's painter lays eleven of them
//   lit_0..2    the same with a lord's soul in it, breathing
//   glow        the light of one on the stone about it, laid under it
//   wake_0..5   what goes out from one as it takes: four strokes, corner-ways. Origin: the stone's middle
//   bolt        the heavy bar after the seventh, down through the band and the gate's staple. Origin: the middle of its foot
//   staple, staple_f   the iron eye on the grid's top bar that the bolt goes through, and its near side alone. Origin: the end of the bar
//   eyes_0..1   the stone king's two eyes, open (all eleven are in). Origin: the middle between them
//   node tools/art/packs/gatestones.mjs   bakes it alone;   ... <out.png>   a look at them, and nothing baked
import fs from 'node:fs';
import { Atlas, Img, C } from '../px.mjs';
import { ENV as E } from '../palette.mjs';
import { finishSheet } from '../foes/_relief.mjs';
import { pathToFileURL } from 'node:url';

const I = E.iron, K0 = E.deep[0];
const map = (rows, key) => { const im = new Img(rows[0].length, rows.length); rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.' && key[c]) im.px(x, y, key[c]); })); return im; };
// the collar: lit from the upper left by the moon, its belly in the dark; the claws at the corners of it stand in over the hole
const IRON = { k: K0, 0: I[0], 1: I[1], 2: I[2], 3: I[3], 4: I[4], 5: I[5] };
const CUP = ['...kkkkk...', '..k54443k..', '.k5400043k.', 'k540000032k', 'k400000002k', 'k400000002k', 'k300000001k', 'k430000021k', '.k3300021k.', '..k22111k..', '...kkkkk...'];
const CLAWS = [[4, 1, 5], [5, 1, 5], [6, 1, 4], [5, 2, 4], [5, 3, 3], [2, 7, 3], [3, 7, 3], [2, 8, 2], [3, 8, 2], [8, 7, 2], [7, 7, 1], [8, 8, 1], [7, 8, 1]].map(([x, y, i]) => [x, y, I[i]]);   // (three of them: one over it, two under)
export const cup = () => { const im = map(CUP, IRON); for (const [x, y, c] of CLAWS) im.px(x, y, c); return im; };
// the soul in it: a round stone of gold light, whitest at its upper left, and the gold of it on the iron round about
const LIT = [
  ['...kkkkk...', '..k54443k..', '.k5dccdd3k.', 'k5dcbbccd2k', 'k4cbaabcd2k', 'k4cbabbcd2k', 'k3cbbbccd1k', 'k3dcccdde1k', '.k3eddde1k.', '..k22111k..', '...kkkkk...'],
  ['...kkkkk...', '..k54443k..', '.k5dccdd3k.', 'k5cbbbccd2k', 'k4cbaabbc2k', 'k4baaabbc2k', 'k3cbabbcd1k', 'k3ccbbcde1k', '.k3dccde1k.', '..k22111k..', '...kkkkk...'],
];
const GOLD = { a: C('#fffbe6'), b: C('#fff6c4'), c: C('#f7d868'), d: C('#d9a633'), e: C('#a8721c') };   // (the soul's own gold: src/soulorb.js)
export const lit = (n) => { const im = map(LIT[n === 2 ? 1 : 0], { ...IRON, ...GOLD, ...(n === 1 ? { c: GOLD.b, b: GOLD.a } : {}) }); for (const [x, y, c] of CLAWS) im.px(x, y, c); return im; };
// what goes out from it as it takes: four short strokes of light, corner-ways, going off and thinning (never a ring: that is a lord standing open; nor a star: that is a blow on its way)
function wake(n) {
  const im = new Img(41, 41), [r0, r1] = [[4, 8], [5, 11], [8, 13], [10, 15], [12, 15], [14, 15]][n], T = [GOLD.a, GOLD.b, GOLD.c, GOLD.d], c0 = T[Math.min(3, n >> 1)], c1 = T[Math.min(3, (n >> 1) + 1)];
  for (const [sx, sy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) for (let r = r0; r <= r1; r++) { const x = 20 + sx * r, y = 20 + sy * r; im.px(x, y, r > r1 - 2 ? c1 : c0); if (n < 4) im.px(x - sx, y, c1); }
  return im;
}
// the bolt: as thick as his arm, a square head with a ring through it, three straps, a point at its foot
const BW = 13, BH = 54;
function bolt() {
  const im = new Img(BW, BH), row = (y, x0, x1, T) => { for (let x = x0; x <= x1; x++) { const u = (x - x0) / Math.max(1, x1 - x0); im.px(x, y, I[T[Math.min(T.length - 1, Math.floor(u * T.length))]]); } };
  for (let y = 8; y < BH - 7; y++) row(y, 3, 9, [2, 4, 5, 4, 3, 2, 1]);
  for (let j = 0; j < 7; j++) row(BH - 7 + j, 3 + Math.ceil(j / 2), 9 - Math.ceil(j / 2), [2, 4, 3, 1]);
  for (let y = 0; y < 9; y++) row(y, 1, 11, y === 0 ? [5, 5, 5, 4] : y === 1 ? [4, 5, 4, 3] : y > 6 ? [1, 2, 1, 0] : [3, 4, 4, 3, 2, 1]);
  for (const y of [15, 28, 41]) for (let j = 0; j < 4; j++) row(y + j, 2, 10, [[4, 5, 5, 4, 3], [3, 4, 4, 3, 2], [2, 3, 3, 2, 1], [0, 1, 1, 0, 0]][j]);
  for (const y of [16, 29, 42]) { im.px(6, y, I[5]); im.px(7, y, I[5]); im.px(6, y + 1, I[1]); im.px(7, y + 1, I[1]); }
  for (const [y, L] of [[20, 5], [33, 4]]) for (let j = 0; j < L; j++) { im.px(7, y + j, E.bronze[2]); im.px(8, y + j, E.bronze[1]); }   // (rust, under the straps)
  im.outline(K0); return im;
}
// the staple on the end of the grid's top bar, that the bolt goes down through: the whole of it, and the near side of it alone (laid over the bolt). Origin: where it leaves the bar
const STAPLE = ['kkkkkkkkkkkkk.', '5545555444433k', '43kkkkkkkkk32k', '32k.......k21k', '43kkkkkkkkk32k', '3323322222211k', 'kkkkkkkkkkkkk.'];
const staple = (near) => map(STAPLE.map((r, y) => (near && y < 4 ? '.'.repeat(14) : y === 3 ? r.replace('.......', '0000000') : r)), IRON);
// what a lit stone throws on the band round it: the carved stone a step up its own ramp, warm; two side by side run into one
const glow = () => { const im = new Img(19, 19); for (let y = 2; y < 17; y++) for (let x = 0; x < 19; x++) { const d = Math.hypot(x - 9, (y - 9) * 1.1); if (d < 8.8) im.px(x, y, C(d < 7.2 ? '#3a262a' : '#231720')); } return im; };
// his eyes: the lids are the stone's own; what is behind them is lit
const LID = [['...ddccdd...', '.ddcbaabcdd.', 'edccbbbbccde', '..eeddddee..'], ['...dcbbcd...', '.dcbbaabbcd.', 'dccbbaabbccd', '..eddccdde..']], EYES = LID.map((L) => L.map((r) => r + '.'.repeat(19) + r));   // (31 px from the middle of one to the middle of the other)
const eyes = (n) => map(EYES[n], GOLD);

export function bakePack() {
  const a = new Atlas(256), add = (n, im, ox, oy) => a.add(n, im, { ox, oy });
  add('cup', cup(), 5, 5); for (const n of [0, 1, 2]) add('lit_' + n, lit(n), 5, 5); for (let n = 0; n < 6; n++) add('wake_' + n, wake(n), 20, 20);
  { const b = bolt(); add('bolt', b, b.w >> 1, b.h - 1); } add('staple', staple(0), 0, 4); add('staple_f', staple(1), 0, 4); add('glow', glow(), 9, 9); for (const n of [0, 1]) add('eyes_' + n, eyes(n), 21, 1);
  return [{ name: 'gatestones', atlas: a, meta: {}, lazy: true }];
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2]) { const im = new Img(290, 70); im.rect(0, 0, 290, 70, C('#2a2438')); let x = 4; for (const p of [cup(), lit(0), lit(1), lit(2), bolt(), staple(0), staple(1), glow(), eyes(0), eyes(1)]) { im.blit(p, x, 4); x += p.w + 4; } for (let n = 0; n < 4; n++) im.blit(wake(n + 1), 60 + n * 42, 26); im.save(process.argv[2]); process.exit(0); }
  const b = bakePack()[0].atlas.build(), f = 'assets/art.json', lock = 'assets/.art.lock', t0 = Date.now(); finishSheet(b.img, b.frames, {}); b.img.save('assets/packs/gatestones.png'); console.log('gatestones', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (;;) { try { fs.mkdirSync(lock); break; } catch (e) { if (e.code !== 'EEXIST') throw e; if (Date.now() - t0 > 60000) throw new Error('assets/.art.lock is held: bake again'); Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 60); } }
  try { const now = JSON.parse(fs.readFileSync(f, 'utf8')); now.atlases.gatestones = { src: 'packs/gatestones.png', frames: b.frames, lazy: true }; fs.writeFileSync(f + '.tmp', JSON.stringify(now)); fs.renameSync(f + '.tmp', f); } finally { fs.rmdirSync(lock); }
}
