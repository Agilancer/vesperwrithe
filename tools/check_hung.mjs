// every rod, chain or pole in every room: does its head meet something (a floor, a ledge, the ceiling, another rod, the room's top)?
import { ROOMS, T } from '../src/rooms.js';
import '../src/castle.js';
import '../src/phobos.js';
const TILE = 16; let bad = 0, n = 0; const only = process.argv[2]; const per = {};
for (const id of Object.keys(ROOMS)) { if (only && !id.startsWith(only)) continue; const r = ROOMS[id]; try { if (r.lazy && !r.built) r.build(); } catch (e) { console.log(id, 'ERR', e.message); continue; }
  if (!r.poles) continue;
  for (const p of r.poles) { n++; const tx = Math.floor(p.x / TILE), ty = Math.round(p.y0 / TILE);
    const solid = (x, y) => { if (y < 0) return true; const t = r.at ? r.at(x, y) : r.g[y * r.w + x]; return t !== T.AIR; };
    const held = p.y0 <= 0 || [ty - 1, ty].some((y) => [tx - 1, tx, tx + 1].some((x) => solid(x, y)));
    const by = r.poles.some((q) => q !== p && Math.abs(q.x - p.x) < 3 && Math.abs(q.y1 - p.y0) < 6);
    const prop = (r.kitProps || r.furn || r.own || []).some((f) => f.x != null && Math.abs(f.x + (f.w || 0) / 2 - p.x) < (f.w || 32) / 2 + 6 && p.y0 >= f.y - 4 && p.y0 <= f.y + (f.h || 32) + 4);
    const fy = Math.round(p.y1 / TILE), stands = [tx - 1, tx, tx + 1].some((x) => { const t = r.at ? r.at(x, fy) : r.g[fy * r.w + x]; return t === T.SOLID; });   // a post stood on a floor
    if (!held && !by && !prop && !stands) { bad++; per[id] = (per[id] || []).concat(`x${(p.x / TILE).toFixed(1)} rows ${p.y0 / TILE}-${p.y1 / TILE}`); } } }
for (const [id, l] of Object.entries(per)) console.log(id + ': ' + l.join('; '));
console.log(n + ' rods, ' + bad + ' hang from nothing, in ' + Object.keys(per).length + ' rooms');
