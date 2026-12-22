// The kit softens a line inside a figure by mixing the ink with what lies beside it, which leaves colours that are on no
// master ramp, and the bake turns every such pixel to plain ink (clean() in _redo.mjs). ramped() lays each on the nearest
// colour the figure already wears instead, so what is baked is what was painted; on the outer edge it stays ink.
import * as palette from '../../../palette.mjs';
const MASTER = new Set(); (function add(o) { if (typeof o === 'number') MASTER.add(o); else if (o && typeof o === 'object') Object.values(o).forEach(add); })(palette);
const rgb = (c) => [c & 255, (c >> 8) & 255, (c >> 16) & 255];
export function ramped(kind) {
  const all = [...Object.values(kind.clips).flatMap((c) => c.frames), ...Object.values(kind.shots || {}).flat()].map((f) => (f.img.d ? f.img : f.img.img)), worn = new Set();
  for (const im of all) for (const c of im.d) if (c && MASTER.has(c)) worn.add(c);
  const W = [...worn].map((c) => [c, ...rgb(c)]), to = new Map(), near = (c) => { if (!to.has(c)) { const [r, g, b] = rgb(c); let m = 1e9, k = 0; for (const [w, x, y, z] of W) { const d = 0.3 * (x - r) ** 2 + 0.59 * (y - g) ** 2 + 0.11 * (z - b) ** 2; if (d < m) { m = d; k = w; } } to.set(c, k); } return to.get(c); };
  for (const im of all) { const was = im.d.slice(), at = (x, y) => (x < 0 || y < 0 || x >= im.w || y >= im.h ? 0 : was[y * im.w + x]);
    for (let y = 0, i = 0; y < im.h; y++) for (let x = 0; x < im.w; x++, i++) if (was[i] && !MASTER.has(was[i])) im.d[i] = at(x - 1, y) && at(x + 1, y) && at(x, y - 1) && at(x, y + 1) ? near(was[i]) : palette.INK; }
  return kind;
}
