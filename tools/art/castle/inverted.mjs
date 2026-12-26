// The Inverted Keep (src/areas/inverted.js), painted whole: every room of it is another room of the castle, the other way up. That room's own painter builds its walls, vaults, windows and
// furniture as it always does, as surfaces with a height; they are turned over before any light falls on them (turned, layTurned in tools/art/mason.mjs), and this lays the floors he walks on in
// front of them, the right way up. So whatever is done to a room of the castle is done to its reflection at the next bake (node tools/bake_rooms.mjs inverted).
// The light is the water's: every lamp of the castle's burns cold here, and its flames hang down. Where the castle has solid stone and he has a way through, the wall is made good (`mend`).
import fs from 'node:fs';
import { ROOMS, T } from '../../../src/rooms.js';
import { OTHER } from '../../../src/areas/inverted.js';
import { Mason, TURN, turned, layTurned, Img, TILE, C, E } from '../mason.mjs';
import { readPng } from '../arealib/png.mjs';
const { max, min, floor, round, abs, sin } = Math;
const COLD = ['#0d2148', '#1f4a8c', '#5aa0dc', '#a8dcf6', '#eefaff'];
// what a room wants of its own: bare: its great lamps are not painted, for they are alive in it (src/turnwork.js); moon, the light there is everywhere; key and k, the colour and strength of its lamps; pools: [x, y, r, k, key] more light where the castle has none
const OWN = {
  inverted_e: { bare: 1, moon: 0.62, pools: [[640, 520, 330, 1.1, 3], [180, 560, 240, 0.9, 3], [1100, 560, 240, 0.9, 3], [640, 180, 260, 1.2, 3]],
    build(B) { B.K.after.push((I) => { const a = JSON.parse(fs.readFileSync('assets/art.json', 'utf8')).atlases.boss_spire, f = a.frames.throne; I.blit(readPng('assets/' + a.src).crop(f.x, f.y, f.w, f.h), 640 - f.ox, 768 - f.oy); }); } },   // (the chair: the one thing in the place that stands the right way up, and it is his own, out of the lord's own atlas)
  inverted_5: { bare: 1 }, inverted_d: { bare: 1 },
  inverted_b: { moon: 0.44 }, inverted_c: { moon: 0.42, bare: 1 }, inverted_7: { moon: 0.46 }, inverted_f: { moon: 0.42 },
};
async function other(id) { const src = ROOMS[OTHER[id]], area = src.area || src.id; src.at(0, 0); const { PAINTERS } = await import('../rooms.mjs'); return [src, await PAINTERS[area]()]; }
const ready = {}; export const has = (r) => !!OTHER[r.id];
export const prepare = async (r) => { ready[r.id] ||= await other(r.id); };
export function paint(r) {
  const [src, m] = ready[r.id], o = OWN[r.id] || {}, A = (TURN.bare = o.bare, turned(m.paint, src)), { floorAt, rockAt, rock, body, ceilAt, timberAt, ...S } = A.S, B = new Mason(r, { ...S, moon: o.moon ?? 0.38 }), { K, P } = B, H = P.H;
  K.hung = []; if (A.K.opens) K.opens = []; if (A.P.oneK) P.oneK = A.P.oneK; layTurned(B, A, { key: o.key ?? 3, dim: o.k ?? 1.05 });
  // where the castle is solid and this is not: its wall, carried on
  const gone = (x, y) => { const i = x >> 4, j = src.h - 1 - floor((y + src.h * TILE - H) / TILE); return !B.sol(i, y >> 4) && (i >= src.w || (j >= 0 && j < src.h && src.g[j * src.w + i] === T.SOLID)); };
  { let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) if (gone(i * TILE, j * TILE)) { x0 = min(x0, i); y0 = min(y0, j); x1 = max(x1, i); y1 = max(y1, j); } if (x1 >= 0) K.stones((x, y) => gone(x, y), [x0 * TILE, y0 * TILE, (x1 + 1) * TILE, (y1 + 1) * TILE], S.wall || C.shade, { ch: S.ch || [12, 15], cl: S.cl || [20, 34], z: -2, seed: 7, tone: 0.7, calm: 0.6, gone: 0 }); }
  for (const [x, y, rr, k, key] of o.pools || []) P.lamps.push({ x, y, z: 60, r: rr, k, key, rake: 1 });
  if (o.build) o.build(B, A); B.masonry(); B.back();
  // the flames of its candles: they hang
  for (const l of A.P.lights || []) { if (l.x === undefined) continue; const x = round(l.x), y = H - 1 - round(l.y), big = l.lamp || l.big; if (y < 4 || y > H - 8 || B.sol(x >> 4, y >> 4)) continue; for (const [dx, dy, c] of big ? [[-1, 0, 2], [0, 0, 4], [1, 0, 2], [-1, 1, 3], [0, 1, 4], [1, 1, 3], [-1, 2, 2], [0, 2, 3], [1, 2, 2], [0, 3, 2], [0, 4, 1]] : [[0, 0, 4], [0, 1, 4], [-1, 1, 2], [1, 1, 2], [0, 2, 3], [0, 3, 2]]) P.back.px(x + dx, y + dy, COLD[c]); }
  return B.done({ lights: [], air: { motes: [[40, P.W - 40, 60, H - 60, round((P.W * H) / 60000)]] }, ...(o.done || {}) });
}
