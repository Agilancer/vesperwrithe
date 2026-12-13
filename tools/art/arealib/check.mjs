// Checks one group of an area library:  node tools/art/arealib/check.mjs <area> <group|all> [--ratios]
// Hard failures: a size out of range, a left-right seam (parallax, surfaces) or top-bottom seam (surfaces) rougher than the
// picture's own neighbouring columns, more than 2% of pixels off the master ramps, duplicate keys, a hole in a ledge's walking line.
// Scale flags (marked "SCALE", judged against Straker, 64 px tall; see tools/art/arealib/scale.mjs), all of which want a reason or a fix:
//   scenery  floor: 12..80 (polearm stands to 110) px tall | wall: no side over 72 | ceil: no taller than 100 | front layer: no taller than 40 (it is drawn over him)
//   large    floor: 64..224 | a piece under one Straker high is not a set piece | wall: top (default mount 48 px up) under 320
//   plats    h (walking line to lowest part) at most 48, so the air a run needs under it stays at three tiles or less
//   bgobj    tall..360; surfaces: 64 x 64 and an 8 px course of masonry is the castle's norm (see the surfaces sheet)
// --ratios prints every piece's height in Strakers (1.00 = 64 px).
import { ENV, ZOMBIE, HERO } from '../palette.mjs';
import { HERO_H } from './scale.mjs';
const [area, which = 'all', flag] = process.argv.slice(2), idx = await import(`../${area}/index.mjs`), GROUPS = idx.GROUPS;
const OK = new Set(); for (const T of [ENV, ZOMBIE, HERO]) for (const R of Object.values(T)) if (Array.isArray(R)) for (const c of R) OK.add(c);
const d = (a, b) => { const A = [a & 255, (a >> 8) & 255, (a >> 16) & 255], B = [b & 255, (b >> 8) & 255, (b >> 16) & 255]; return Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]) + Math.abs(A[2] - B[2]); };
const colDiff = (im, x0, x1) => { let s = 0; for (let y = 0; y < im.h; y++) s += d(im.get(x0, y), im.get(x1, y)); return s / im.h; };
const rowDiff = (im, y0, y1) => { let s = 0; for (let x = 0; x < im.w; x++) s += d(im.get(x, y0), im.get(x, y1)); return s / im.w; };
const RANGE = { parallax: [[512, 512], [160, 256]], surfaces: [[64, 128], [64, 128]], bgobj: [[100, 420], [100, 360]], scenery: [[8, 72], [8, 110]], extras: [[8, 96], [8, 130]], large: [[60, 230], [60, 230]] };
let total = 0;
for (const group of which === 'all' ? Object.keys(GROUPS) : [which]) {
  const items = await idx.load(group); let bad = 0, flags = 0; const seen = new Set(), ratios = [];
  for (const it of items) { const msgs = [], warn = []; if (seen.has(it.k)) msgs.push('duplicate key'); seen.add(it.k);
    if (group === 'plats') { const f = it.run(3); if (f.w !== 48 || f.h !== it.h) msgs.push(`run(3) is ${f.w}x${f.h}, want 48x${it.h}`); for (let x = 0; x < f.w; x++) if (!(f.a(x, 0) >>> 0)) { msgs.push('hole in the walking line'); break; } check(f); if (it.h > 48) warn.push(`SCALE h ${it.h} wants more than three tiles of air under it`); ratios.push(`${it.k} ${(it.h / HERO_H).toFixed(2)}`); }
    else { const r = it.paint(), im = r.img || r, [[w0, w1], [h0, h1]] = RANGE[group]; if (im.w < w0 || im.w > w1 || im.h < h0 || im.h > h1) msgs.push(`size ${im.w}x${im.h} out of range`);
      const b = im.bounds() || { w: im.w, h: im.h }, at = it.at || 'floor', front = it.layer === 'front'; ratios.push(`${it.k} ${(b.h / HERO_H).toFixed(2)}`);
      if (group === 'scenery') { if (at === 'floor' && !front && (b.h < 12 || b.h > 110)) warn.push(`SCALE floor piece ${b.h} px tall (12..110)`); if (at === 'wall' && (b.w > 72 || b.h > 72)) warn.push(`SCALE wall piece ${b.w}x${b.h} (sides at most 72)`); if (at === 'ceil' && b.h > 100) warn.push(`SCALE hung piece ${b.h} px tall (at most 100)`); if (front && b.h > 40) warn.push(`SCALE front-layer piece ${b.h} px tall (drawn over Straker: at most 40)`); }
      if (group === 'large') { if (at === 'floor' && (b.h < 64 || b.h > 224)) warn.push(`SCALE floor set piece ${b.h} px tall (64..224)`); if (at === 'wall' && b.h + 48 > 320) warn.push(`SCALE wall piece ${b.h} px tall tops out over 320 px`); if (front && b.h > 40) warn.push(`SCALE front-layer piece ${b.h} px tall`); }
      if (group === 'parallax' || group === 'surfaces') { let tot = 0; for (let x = 0; x + 1 < im.w; x++) tot += colDiff(im, x, x + 1); const avg = tot / (im.w - 1), seam = colDiff(im, im.w - 1, 0); if (seam > avg * 2.2 + 14) msgs.push(`left-right seam ${seam.toFixed(0)} vs interior ${avg.toFixed(0)}`);
        if (group === 'surfaces') { let t2 = 0; for (let y = 0; y + 1 < im.h; y++) t2 += rowDiff(im, y, y + 1); const a2 = t2 / (im.h - 1), s2 = rowDiff(im, im.h - 1, 0); if (s2 > a2 * 2.2 + 14) msgs.push(`top-bottom seam ${s2.toFixed(0)} vs interior ${a2.toFixed(0)}`); } }
      check(im); }
    function check(im) { let off = 0, n = 0; for (let i = 0; i < im.d.length; i++) { const c = im.d[i]; if (c >>> 24) { n++; if (!OK.has(c)) off++; } } if (n && off / n > 0.02) msgs.push(`${(100 * off / n).toFixed(1)}% of pixels are off the master ramps`); }
    if (msgs.length) { bad++; console.log(it.k.padEnd(20), msgs.join('; ')); } if (warn.length) { flags++; console.log(it.k.padEnd(20), warn.join('; ')); } }
  console.log(`${group}: ${items.length} items (want ${GROUPS[group]}${items.length > GROUPS[group] ? ' at least' : ''}), ${bad} with problems, ${flags} scale flags`); if (flag === '--ratios') console.log(ratios.join(' | ')); total += bad + (items.length >= GROUPS[group] ? 0 : 1);
}
process.exit(total ? 1 : 0);
