// Has he the breath for it? node tools/check_tide.mjs [-v] : walks, leaps, sinks and is lifted through the whole Drowned Quarter (src/areas/sunken.js) at both tides, from the trap he comes
// in by, a tile at a time, always with the most breath he could have there, and turns the tide wherever he comes to a wheel with any left. It fails a way or a thing he cannot come to, and one
// he comes to with less than a fifth of his breath. -v: every way and thing, and what he has left at each tide. No browser. His figures in the water: src/player.js, src/tide.js.
import { ROOMS, built, T } from './_rooms.mjs';
import { lineOf, seaOf } from '../src/tidelaw.js';
const { floor, round, abs, max, min, sign, hypot } = Math, BREATH = 840, LEAST = BREATH * 0.2, AREA = 'sunken', TILE = 16, P = 16, verbose = process.argv.includes('-v');
const WALK = 8, WADE = 11;   // ticks to a tile, dry and in it
const rooms = Object.values(ROOMS).filter((r) => r.area === AREA).map(built), by = Object.fromEntries(rooms.map((r) => [r.id, r]));
const field = (r, u) => {   // a room at a tide: what is stone, what is floor, where there is air
  const W = r.w, H = r.h, over = new Map(), run = (a, b, y) => { for (let x = floor(a); x < b; x++) if (y >= 0 && y < H && r.at(x, y) === T.AIR) over.set(y * W + x, T.PLAT); }, line = lineOf(r, u), sea = seaOf(r), G = r.gins || [], up = [], bells = [...((sea && sea.bells) || [])];
  for (const g of G) {
    if (g.k === 'punt') run(g.x, g.x + (g.w || 4), round(min(max(line, g.y0), g.y1))); if (g.k === 'wheel') run(g.x - g.r, g.x + g.r, round(g.y)); if (g.k === 'scale') { run(g.x, g.x + g.w, g.y + (g.drop || 0)); run(g.x2, g.x2 + g.w, g.y2 - (g.drop || 0)); }
    if (g.k === 'dbell') { if (g.ride) run(g.x0 - 2, g.x1 + 2, round(g.y - 4.5)); bells.push([(g.x0 - 2) * P, (g.y - 4.4) * P, (g.x1 + 2) * P, g.y * P]); } if (g.k === 'weir' && ((g.on || 'hi') === 'lo') === !!u) for (let y = g.y0; y <= g.y1; y++) over.set(y * W + g.x, T.SOLID); if (g.k === 'stream' && g.vy < 0) up.push(g);
    if (g.k === 'swing') { const s = (g.len * Math.sin((g.arc * Math.PI) / 180)); run(g.x - s - g.w / 2, g.x + s + g.w / 2, round(g.y + g.len)); }
  }
  const at = (x, y) => { if (y >= H || y < 0) return T.AIR; if (x < 0 || x >= W) return T.SOLID; const o = over.get(y * W + x); return o === undefined ? r.at(x, y) : o; }, pass = (x, y) => at(x, y) !== T.SOLID;
  const wet = (x, y) => y >= line && y < H && !bells.some((b) => x * P + 8 >= b[0] && x * P + 8 < b[2] && y * P + 8 >= b[1] && y * P + 8 < b[3]);
  const under = (px, py) => py > line * P && !bells.some((b) => px >= b[0] && px < b[2] && py >= b[1] && py < b[3]), air = (x, y) => !under(x * P + 8, y * P - 46) || !under(x * P + 8, y * P - 66) && line * P < y * P - 46 && bells.length > 0 && bells.some((b) => x * P + 8 >= b[0] && x * P + 8 < b[2] && y * P - 66 >= b[1] && y * P - 66 < b[3]);
  const floorT = (x, y) => { const t = at(x, y); return t === T.SOLID || t === T.PLAT || t === T.UP || t === T.DOWN; }, stand = (x, y) => x >= 0 && x < W && y >= 1 && y <= H - 1 && floorT(x, y) && pass(x, y - 1) && pass(x, y - 2) && pass(x, y - 3) && (y < 4 || pass(x, y - 4));
  return { r, W, H, at, pass, wet, air, stand, up, line };
};
const F = {}; for (const r of rooms) F[r.id] = [field(r, 0), field(r, 1)];
const ways = (r) => r.links.map((l) => ({ l, r, y: l.j * 25 + l.f, x: l.dir === 'W' ? 1 : l.dir === 'E' ? r.w - 2 : l.i * 40 + l.hx + 2, key: l.dir === 'W' ? `v${r.mapX},${r.mapY + l.j}` : l.dir === 'E' ? `v${r.mapX + r.cw},${r.mapY + l.j}` : l.dir === 'N' ? `h${r.mapX + l.i},${r.mapY}` : `h${r.mapX + l.i},${r.mapY + r.ch}` }));
const DOORS = {}; for (const r of rooms) for (const w of ways(r)) (DOORS[w.key] ||= []).push(w);
// the search: best[tide][room] holds the most breath he can have standing at each tile; the fullest first
const best = [{}, {}]; for (const u of [0, 1]) for (const r of rooms) best[u][r.id] = new Float32Array(r.w * (r.h + 1)).fill(-1);
const Q = Array.from({ length: BREATH + 1 }, () => []); let top = 0; const turned = new Set();
const put = (u, id, x, y, b) => { const f = F[id][u]; if (x < 0 || x >= f.W || y < 1 || y >= f.H || b < 0) return; if (f.air(x, y)) b = BREATH; b = floor(b); const B = best[u][id], k = y * f.W + x; if (B[k] >= b) return; B[k] = b; Q[b].push([u, id, x, y]); top = max(top, b); };
const drop = (f, x, y) => { for (let yy = max(1, y); yy < f.H; yy++) { if (!f.pass(x, yy) && !f.stand(x, yy)) return -1; if (f.stand(x, yy)) return yy; } return -2; };   // (-2: out through the foot of the room)
const free = (f, x0, x1, y0, y1) => { for (let y = max(0, y0); y <= y1; y++) for (let x = min(x0, x1); x <= max(x0, x1); x++) if (!f.pass(x, y)) return false; return true; };
const inlet = rooms.find((r) => r.hub), first = ways(inlet).find((w) => w.l.dir === 'N'); const enter = (w, u, b) => { const f = F[w.r.id][u]; if (w.l.dir === 'N') { const y = drop(f, w.x, 2); if (y > 0) put(u, w.r.id, w.x, y, b); } else if (w.l.dir === 'S') { for (let x = w.x - 2; x <= w.x + 3; x++) for (let y = f.H - 2; y > f.H - 5; y--) if (f.stand(x, y)) { put(u, w.r.id, x, y, b); return; } for (const x of [w.x - 3, w.x + 4]) if (f.stand(x, f.H - 2)) put(u, w.r.id, x, f.H - 2, b - 20); } else for (const x of [w.x, w.x + (w.l.dir === 'W' ? 1 : -1), w.x + (w.l.dir === 'W' ? 2 : -2)]) if (f.stand(x, w.y)) { put(u, w.r.id, x, w.y, b); break; } };
enter(first, 0, BREATH); const got = {};   // way or thing -> the best he comes to it with at each tide
const note = (k, u, b) => { const g = (got[k] ||= [-1, -1]); g[u] = max(g[u], b); };
while (top >= 0) {
  const q = Q[top].pop(); if (!q) { top--; continue; } const [u, id, x, y] = q, f = F[id][u], b = best[u][id][y * f.W + x]; if (b !== top) continue; const r = f.r, wet = f.wet(x, y - 1), t = wet ? WADE : WALK, go = (a, c, cost) => put(u, id, a, c, b - (f.wet(a, c - 1) || wet ? cost : 0));
  for (const d of [-1, 1]) { const nx = x + d; if (nx < 0 || nx >= f.W) continue; if (f.stand(nx, y)) go(nx, y, t); if (f.stand(nx, y - 1)) go(nx, y - 1, t); if (f.pass(nx, y - 1) && f.pass(nx, y - 2) && f.pass(nx, y - 3) && f.pass(nx, y)) { const c = drop(f, nx, y + (f.at(nx, y) === T.PLAT ? 1 : 0)); if (c > 0) go(nx, c, t + (c - y) * 7); } }
  if (f.at(x, y) === T.PLAT) { const c = drop(f, x, y + 1); if (c > 0) go(x, c, 10 + (c - y) * 7); }
  const U = wet ? 6 : 4, X = wet ? 8 : 6; for (let ty = y - U; ty <= y + 6; ty++) for (let tx = x - X; tx <= x + X; tx++) { if ((tx === x && ty === y) || !f.stand(tx, ty)) continue; const cost = max(abs(tx - x) * t, ty < y ? (y - ty) * 9 + 14 : 20 + (ty - y) * 7) + 8; if (ty < y ? free(f, x, x, ty - 4, y - 1) && free(f, x, tx, ty - 4, ty - 1) : free(f, x, tx, y - 4, y - 1) && free(f, tx, tx, y - 4, ty - 1)) go(tx, ty, cost); }
  // lifted: into a rising race and off it at any floor it passes, or out through the hatch over it
  for (const g of f.up) if (x >= g.x0 - 5 && x <= g.x1 + 5 && y >= g.y0 && y <= g.y1 + 2 && free(f, x, min(max(x, g.x0), g.x1), y - 3, y - 1)) { const ux = min(max(x, g.x0), g.x1); for (let ty = y; ty >= max(1, g.y0, f.line - 3); ty--) { if (!f.pass(ux, ty) || !free(f, ux, ux, max(0, ty - 3), y - 1)) break; for (let tx = ux - 6; tx <= ux + 6; tx++) if (f.stand(tx, ty) && free(f, ux, tx, ty - 3, ty - 1)) go(tx, ty, (y - ty) * 9 + abs(tx - ux) * 11 + 10); } }
  for (const w of ways(r)) { const l = w.l; let out = l.dir === 'W' ? y === w.y && x <= 2 : l.dir === 'E' ? y === w.y && x >= f.W - 3 : l.dir === 'S' ? abs(x - w.x - 0.5) <= 4 && y >= f.H - 2 : abs(x - w.x - 0.5) <= 3 && y <= 4 && free(f, x, x, 0, y - 1); if (!out && l.dir === 'N') out = f.up.some((g) => g.y0 <= 1 && abs(x - (g.x0 + g.x1) / 2) <= 6 && y <= g.y1 + 2);
    if (!out) continue; const c = l.dir === 'N' && y > 4 ? b - y * 9 : b; if (c < 0) continue; note(`${id} ${l.dir}${l.dir === 'W' || l.dir === 'E' ? l.j : l.i} to ${l.to}`, u, c); for (const o of DOORS[w.key]) if (o.r !== r) enter(o, u, c); }
  for (const e of r.ents || []) if (['relic', 'vessel', 'chest', 'save', 'warp', 'sign'].includes(e.type) && abs(e.x / TILE - x - 0.5) <= 2 && abs(e.y / TILE - y) <= 1) note(`${id} ${e.type} at ${floor(e.x / TILE)},${round(e.y / TILE)}`, u, b);
  for (const g of r.gins || []) if (g.k === 'sluice' && abs(g.x - x) <= 1 && g.y === y) { turned.add(id + u); put(1 - u, id, x, y, b - 170); }
}
let bad = 0; const say = (s) => { bad++; console.log(s); }, all = new Set(); for (const r of rooms) { for (const w of ways(r)) all.add(`${r.id} ${w.l.dir}${w.l.dir === 'W' || w.l.dir === 'E' ? w.l.j : w.l.i} to ${w.l.to}`); for (const e of r.ents || []) if (['relic', 'vessel', 'chest', 'save', 'warp', 'sign'].includes(e.type) && r.kind !== 'secret') all.add(`${r.id} ${e.type} at ${floor(e.x / TILE)},${round(e.y / TILE)}`); }
for (const k of all) { const g = got[k] || [-1, -1]; if (verbose) console.log(k.padEnd(36), 'high', g[0] < 0 ? ' no' : String(round((g[0] / BREATH) * 100)).padStart(3) + '%', ' out', g[1] < 0 ? ' no' : String(round((g[1] / BREATH) * 100)).padStart(3) + '%'); if (max(...g) < 0) say(`${k}: he cannot come to it`); else if (max(...g) < LEAST) say(`${k}: he comes to it with ${round((max(...g) / BREATH) * 100)}% of a breath`); }
for (const r of rooms) for (const g of r.gins || []) if (g.k === 'sluice' && !(turned.has(r.id + 0) && turned.has(r.id + 1))) say(`${r.id} wheel at ${g.x},${g.y}: he cannot turn it ${turned.has(r.id + 0) ? 'back' : 'at all with the tide in'}`);
// whoever comes in anywhere, at whatever tide, must be able to get air before his breath is gone: a door he comes to with some left is no trap
console.log(`${rooms.length} rooms at two tides, ${all.size} ways and things; ${bad} fault(s)`); process.exit(bad ? 1 : 0);
