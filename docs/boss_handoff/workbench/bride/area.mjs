import { clips } from '../../tools/art/bosses/_bride_clips.mjs'; import { paintClips, pieces, Tight } from '../../tools/art/bosses/_figure.mjs';
const C = clips(), url = new URL('../../tools/art/bosses/_bride.mjs', import.meta.url).href;
for (const h of ['one', 'two']) { const R = await paintClips(url, C[h]), seen = new Set(); let A = 0; const by = []; for (const k in R) { let a = 0; for (const r of R[k]) { const I = r.layers.body; if (seen.has(I)) continue; seen.add(I); a += pieces(I, 5, 500).reduce((s, b) => s + (b.w + 1) * (b.h + 1), 0); } A += a; by.push([k, R[k].length, Math.round(a / 1000)]); } console.log(h, seen.size, (A / 4194304).toFixed(2), 'of a sheet;', by.sort((a, b) => b[2] - a[2]).slice(0, 14).map((q) => q.join(':')).join(' ')); }
process.exit(0);
