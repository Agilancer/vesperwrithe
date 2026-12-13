// Checks a group:  node tools/art/armoury/check.mjs <group>
// parallax / surfaces: the seam (last column against the first, and for surfaces last row against the first) must be no rougher than the
// picture's own neighbouring columns; every group: sizes in range, colours all from the master ramps (tools/art/palette.mjs), keys unique.
import { ENV, ZOMBIE, HERO } from '../palette.mjs';
import { load } from './index.mjs';
const group = process.argv[2], items = await load(group);
const OK = new Set(); for (const T of [ENV, ZOMBIE, HERO]) for (const R of Object.values(T)) if (Array.isArray(R)) for (const c of R) OK.add(c);
const d = (a, b) => { const A = [a & 255, (a >> 8) & 255, (a >> 16) & 255], B = [b & 255, (b >> 8) & 255, (b >> 16) & 255]; return Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]) + Math.abs(A[2] - B[2]); };
const colDiff = (im, x0, x1) => { let s = 0; for (let y = 0; y < im.h; y++) s += d(im.get(x0, y), im.get(x1, y)); return s / im.h; };
const rowDiff = (im, y0, y1) => { let s = 0; for (let x = 0; x < im.w; x++) s += d(im.get(x, y0), im.get(x, y1)); return s / im.w; };
const RANGE = { parallax: [[512, 512], [160, 256]], surfaces: [[64, 64], [64, 64]], bgobj: [[100, 420], [100, 360]], scenery: [[8, 72], [8, 72]], large: [[60, 230], [60, 230]] };
let bad = 0; const seen = new Set();
for (const it of items) { const msgs = []; if (seen.has(it.k)) msgs.push('duplicate key'); seen.add(it.k);
  if (group === 'plats') { const f = it.run(3); if (f.w !== 48 || f.h !== it.h) msgs.push(`run(3) is ${f.w}x${f.h}, want 48x${it.h}`); for (let x = 0; x < f.w; x++) if (!(f.a(x, 0) >>> 0)) { msgs.push('hole in the walking line'); break; } check(f); }
  else { const r = it.paint(), im = r.img || r, [[w0, w1], [h0, h1]] = RANGE[group]; if (im.w < w0 || im.w > w1 || im.h < h0 || im.h > h1) msgs.push(`size ${im.w}x${im.h} out of range`);
    if (group === 'parallax' || group === 'surfaces') { let tot = 0; for (let x = 0; x + 1 < im.w; x++) tot += colDiff(im, x, x + 1); const avg = tot / (im.w - 1), seam = colDiff(im, im.w - 1, 0); if (seam > avg * 2.2 + 14) msgs.push(`left-right seam ${seam.toFixed(0)} vs interior ${avg.toFixed(0)}`);
      if (group === 'surfaces') { let t2 = 0; for (let y = 0; y + 1 < im.h; y++) t2 += rowDiff(im, y, y + 1); const a2 = t2 / (im.h - 1), s2 = rowDiff(im, im.h - 1, 0); if (s2 > a2 * 2.2 + 14) msgs.push(`top-bottom seam ${s2.toFixed(0)} vs interior ${a2.toFixed(0)}`); } }
    check(im); }
  function check(im) { let off = 0, n = 0; for (let i = 0; i < im.d.length; i++) { const c = im.d[i]; if (c >>> 24) { n++; if (!OK.has(c)) off++; } } if (n && off / n > 0.02) msgs.push(`${(100 * off / n).toFixed(1)}% of pixels are off the master ramps`); }
  if (msgs.length) { bad++; console.log(it.k.padEnd(18), msgs.join('; ')); } }
console.log(`${group}: ${items.length} items (want ${(await import('./index.mjs')).GROUPS[group]}), ${bad} with problems`);
