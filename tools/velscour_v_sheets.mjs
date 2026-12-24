// The example pictures of docs/VELSCOUR_V_HANDOFF.md, painted from the module itself, so they are always what the code does:
//   node tools/velscour_v_sheets.mjs [out dir]        (docs/velscour_v)
// 2_every_size: the old V over the new one, on his three liveries. 3_carriers: each thing that bears it, old on the left, new on
// the right, and the line that paints the new one is in the document in the same order. 4_parts: the 47 px one, a colour a part.
import { mkdirSync } from 'node:fs'; import { join } from 'node:path';
import { Img } from './art/px.mjs'; import { ENV } from './art/palette.mjs';
import * as H from './art/heraldry.mjs'; import { HORNED_SIZES, hornedGrid, horned, hornedBanner } from './art/heraldry_horned.mjs';

const out = process.argv[2] || join(import.meta.dirname, '../docs/velscour_v'); mkdirSync(out, { recursive: true });
const C = ENV.carpet, I = ENV.iron, S = ENV.stone, G = ENV.gold, W = S[1];
{ // every size
  const A = new Img(440, 236); A.rect(0, 0, A.w, A.h, W); let x = 6;
  for (const s of HORNED_SIZES) { const q = hornedGrid(s), old = H.veeGrid(s, { crown: s > 11 }), w = Math.max(q.w, old.w) + 8, foot = (y, h) => y + 74 - 4 - h;
    A.rect(x, 6, w, 74, C[1]); H.vee(A, x + w / 2, foot(6, old.h), s, G.slice(1, 7), { crown: s > 11 });
    A.rect(x, 82, w, 74, C[1]); horned(A, x + w / 2, foot(82, q.h), s);
    A.rect(x, 158, w, 74, I[0]); horned(A, x + w / 2, foot(158, q.h), s, { livery: 'black' }); x += w + 4; }
  for (const s of HORNED_SIZES) { const q = hornedGrid(s), w = q.w + 8; A.rect(x, 82, w, 74, I[0]); horned(A, x + w / 2, 82 + 70 - q.h, s, { livery: 'war' }); A.rect(x, 158, w, 74, S[4]); H.relief(A, x + w / 2, 158 + 70 - q.h, s, S, 4, { horned: true }); x += w + 4; }
  A.crop(0, 0, Math.min(A.w, x + 2), A.h).save(join(out, '2_every_size.png'), 4); }
{ // every carrier: [width of its place, old, new]
  const P = { horned: true, plain: true }, L = [
    [80, (I2, x) => H.banner(I2, { cx: x, top: 10, w: 44, len: 108 }), (I2, x) => hornedBanner(I2, { cx: x, top: 10, w: 44, len: 108 })],
    [80, (I2, x) => H.banner(I2, { cx: x, top: 10, w: 44, len: 108, livery: 'gold' }), (I2, x) => hornedBanner(I2, { cx: x, top: 10, w: 44, len: 108, livery: 'black', seed: 6 })],
    [80, (I2, x) => H.banner(I2, { cx: x, top: 10, w: 44, len: 108, livery: 'war', rag: 6 }), (I2, x) => hornedBanner(I2, { cx: x, top: 10, w: 44, len: 108, livery: 'war', seed: 9 })],
    [56, (I2, x) => H.shield(I2, x, 10, { w: 44 }), (I2, x) => H.shield(I2, x, 10, { w: 44, ...P })],
    [44, (I2, x) => H.shield(I2, x, 10, { w: 33, livery: 'gold' }), (I2, x) => H.shield(I2, x, 10, { w: 33, livery: 'gold', ...P })],
    [44, (I2, x) => H.shield(I2, x, 10, { w: 33, mono: S }), (I2, x) => H.shield(I2, x, 10, { w: 33, mono: S, ...P })],
    [44, (I2, x) => H.seal(I2, x, 28, 17, { R: ENV.bronze || I }), (I2, x) => H.seal(I2, x, 28, 17, { R: ENV.bronze || I, ...P })],
    [36, (I2, x) => H.tabard(I2, x, 10, { w: 26 }), (I2, x) => H.tabard(I2, x, 10, { w: 26, ...P })]];
  const A = new Img(518, 234); A.rect(0, 0, A.w, A.h, S[3]); let x = 6, y = 0;   // (the three banners over the five that are shields, seals and coats)
  L.forEach(([w, a, b], k) => { if (k === 3) { x = 6; y = 146; } const t = new Img(w * 2 + 4, k < 3 ? 138 : 82); t.rect(0, 0, t.w, t.h, S[2]); a(t, w >> 1); b(t, w + (w >> 1) + 4); A.blit(t, x, y + 4); x += t.w + 6; });
  A.save(join(out, '3_carriers_old_and_new.png'), 4); }
{ // its parts
  const g = hornedGrid(47), K = { '#': S[6], '+': ENV.marble?.[7] || S[7], '-': S[4], d: C[5], D: C[4], o: G[4] }, A = new Img(g.w + 8, g.h + 8); A.rect(0, 0, A.w, A.h, W);
  g.rows.forEach((r, y) => [...r].forEach((c, i) => { if (c !== '.') A.px(i + 4, y + 4, K[c] ?? S[6]); })); A.save(join(out, '4_parts.png'), 10); console.log([...new Set(g.rows.join(''))].join(' ')); }
console.log(`the V's examples: ${out}`);
