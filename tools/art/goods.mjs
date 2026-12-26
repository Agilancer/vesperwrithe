// What is left standing about and climbed over: painted to whole tiles, so that what he sees is what he stands on. x0, x1, y, f are the px of the tiles it fills (its lid
// is flat, at y; it stands at f). The encounter book gives the room the tiles: `K.own(...)` for what is in the way, `K.plat(..., 'own')` for what he may pass before.
//   kist    a travelling chest, strapped, with a lock and a handle at each end
//   ashlar  squared stone brought up for the walls, stacked on bearers
import { M, hash, quad, disc, OAK } from './mason.mjs';
const { round, max, floor } = Math;
export function kist(K, x0, x1, y, f, o = {}) {
  const z = o.z ?? 24, w = x1 - x0, h = f - y, mt = o.mt || M.oak, st = o.strap || M.iron, lid = max(7, round(h * 0.24)), n = o.n ?? max(2, round(w / 26));
  K.slab(quad(x0 + 1, y + lid, w - 2, h - lid), mt, { z, bev: 2, h: 3, uv: (a, b) => [a, b] }); K.slab(quad(x0 + 1, y + lid, w - 2, 2), mt, { z: z + 0.5, bev: 0.8, t: -1.3 });   // (the shadow the lid throws)
  K.slab(quad(x0, y, w, lid), mt, { z: z + 3, bev: 2.2, h: 3, t: 0.5, uv: (a, b) => [a, b] });
  for (let i = 0; i < n; i++) { const x = round(x0 + 7 + ((w - 14) * i) / (n - 1)); K.slab(quad(x - 2, y, 5, h), st, { z: z + 5, bev: 1.2 }); for (const Y of [y + 3, y + lid + 4, f - 5]) K.slab(disc(x + 0.5, Y, 1.4), st, { box: [x - 2, Y - 3, x + 4, Y + 3], z: z + 7, bev: 0.8, t: 0.8 }); }
  K.slab(quad(x0, f - 3, w, 3), st, { z: z + 4, bev: 1, t: -0.4 }); const c = round((x0 + x1) / 2); if (!(n % 2)) { K.slab(quad(c - 4, y + lid - 3, 8, 9), st, { z: z + 7, bev: 1.4, h: 2, t: 0.6 }); K.slab(quad(c - 1, y + lid + 1, 2, 3), M.void || M.oakD, { z: z + 9, bev: 0.4, t: -3 }); }
}
export function ashlar(K, x0, x1, y, f, o = {}) {
  const z = o.z ?? 20, mt = o.mt, rows = max(1, round((f - y) / 16)), ch = (f - y) / rows;
  for (let j = 0; j < rows; j++) { let x = x0; const Y = round(y + j * ch), H = round(y + (j + 1) * ch) - Y; for (let i = 0; x < x1; i++) { let w = 26 + floor(hash(i, j + x0, 7) * 20); if (x1 - x - w < 18) w = x1 - x; K.slab(quad(x, Y + (j && i % 3 === 1 ? 2 : 0), w, H - (j && i % 3 === 1 ? 2 : 0)), mt, { z: z + hash(i, j, x0) * 2, bev: 1.4, h: 2.2, t: (hash(i, x0, j) - 0.5) * 0.9 }); x += w; } }
  if (o.bearers !== false) for (let x = x0 + 8; x < x1 - 4; x += max(20, (x1 - x0 - 16) / 2)) K.slab(quad(round(x), f - 4, 9, 4), M.oak, { z: z + 5, bev: 1.2 });
}
