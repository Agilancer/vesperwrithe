// The Inverted Keep (src/areas/inverted.js), painted whole: every room of it is another room of the castle, the other way up. That room's own painter builds its walls, vaults, windows and
// furniture as it always does, as surfaces with a height; they are turned over before any light falls on them (turned, layTurned in tools/art/mason.mjs), and this lays the floors he walks on in
// front of them, the right way up. So whatever is done to a room of the castle is done to its reflection at the next bake (node tools/bake_rooms.mjs inverted).
// The light is the water's: every lamp of the castle's burns cold here, and its flames hang down. Where the castle has solid stone and he has a way through, the wall is made good (`mend`).
import fs from 'node:fs';
import { ROOMS, T } from '../../../src/rooms.js';
import { OTHER } from '../../../src/areas/inverted.js';
import { Mason, TURN, chain, turned, layTurned, Img, TILE, C, E } from '../mason.mjs';
import { readPng } from '../arealib/png.mjs';
import { C as hex } from '../px.mjs';
const { max, min, floor, round, abs, sin } = Math;
const COLD = ['#16215a', '#24408c', '#74a8e8', '#c2e2ff', '#e8f8ff'].map(hex), cold = (L) => new Map(L.map(([c, i]) => [hex(c), COLD[i]])), WARM = cold([['#ffc23c', 3], ['#fff3a8', 4], ['#d9a633', 2]]), WELL = new Map([...WARM, ...cold([['#e4c690', 4], ['#a8721c', 2]])]);   // (WELL: the cistern's lanterns have two yellows of their own)
const LOWER = new Map(); for (const R of Object.values(E)) if (Array.isArray(R)) R.forEach((c, i) => { if (i && !LOWER.has(c)) LOWER.set(c, R[i - 1]); });
// what a room wants of its own: bare: its great lamps are not painted, for they are alive in it (src/turnwork.js); moon, the light there is everywhere; key and k, the colour and strength of its lamps; pools: [x, y, r, k, key] more light where the castle has none
const OWN = {
  inverted_e: { bare: 1, moon: 0.62, pools: [[640, 520, 330, 1.1, 3], [180, 560, 240, 0.9, 3], [1100, 560, 240, 0.9, 3], [640, 180, 260, 1.2, 3]],
    build(B) { B.K.after.push((I) => { const a = JSON.parse(fs.readFileSync('assets/art.json', 'utf8')).atlases.boss_spire, f = a.frames.throne; I.blit(readPng('assets/' + a.src).crop(f.x, f.y, f.w, f.h), 640 - f.ox, 768 - f.oy); }); } },   // (the chair: the one thing in the place that stands the right way up, and it is his own, out of the lord's own atlas)
  inverted_3: { build(B) { for (const [x, y0, y1] of [[759, 34, 270], [810, 34, 270], [905, 224, 414], [1074, 224, 414]]) chain(B.K, x, y0, y1, { big: 1 }); } },   // (what its two little floors hang by)
  inverted_5: { bare: 1 }, inverted_d: { bare: 1 }, inverted_6: { dull: [[498, 640], [677, 801], [840, 1081], [1120, 1244], [1281, 1422]].map(([a, b]) => [a, 440, b, 474, 2]) }, inverted_8: { dull: [[296, 620, 398, 640, 2]] },
  inverted_b: { moon: 0.44 }, inverted_c: { moon: 0.42, bare: 1 }, inverted_7: { moon: 0.46 }, inverted_f: { moon: 0.42 },
};
async function other(id) { const src = ROOMS[OTHER[id]], area = src.area || src.id; src.at(0, 0); const { PAINTERS } = await import('../rooms.mjs'); return [src, await PAINTERS[area]()]; }
const ready = {}; export const has = (r) => !!OTHER[r.id];
export const prepare = async (r) => { ready[r.id] ||= await other(r.id); };
export function paint(r) {
  const [src, m] = ready[r.id], o = OWN[r.id] || {}, A = (TURN.bare = o.bare, turned(m.paint, src)), { floorAt, rockAt, rock, body, ceilAt, timberAt, ...S } = A.S, B = new Mason(r, { ...S, moon: o.moon ?? 0.38 }), { K, P } = B, H = P.H;
  // where the castle is solid and this is not: its wall, carried on
  const gone = (x, y) => { const i = x >> 4, j = src.h - 1 - floor((y + src.h * TILE - H) / TILE); return !B.sol(i, y >> 4) && (i >= src.w || (j >= 0 && j < src.h && src.g[j * src.w + i] === T.SOLID)); };
  K.hung = []; if (A.K.opens) K.opens = []; if (A.P.oneK) P.oneK = A.P.oneK; layTurned(B, A, { key: o.key ?? 3, dim: o.k ?? 1.05, skip: gone });
  { let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) if (gone(i * TILE, j * TILE)) { x0 = min(x0, i); y0 = min(y0, j); x1 = max(x1, i); y1 = max(y1, j); } if (x1 >= 0) K.stones((x, y) => gone(x, y), [x0 * TILE, y0 * TILE, (x1 + 1) * TILE, (y1 + 1) * TILE], S.wall || C.shade, { ch: S.ch || [12, 15], cl: S.cl || [20, 34], z: -2, seed: 7, tone: 0.7, calm: 0.6, gone: 0 }); }
  for (const [x, y, rr, k, key] of o.pools || []) P.lamps.push({ x, y, z: 60, r: rr, k, key, rake: 1 });
  if (o.build) o.build(B, A); B.masonry(); B.back();
  // what its painter had set on the wall (statues, portraits, hangings), the other way up with the rest: not over a stair of this room, nor on the wall that is made good
  { const L = A.late, onStair = new Uint8Array(P.W * H); for (const q of B.flights) for (let i = 0; i < q.n * TILE; i++) { const x = q.d > 0 ? q.x * TILE + i : (q.x + 1) * TILE - 1 - i, y = (q.y + 1) * TILE - i; for (let v = max(0, y - 44); v < min(H, y + 40); v++) if (x >= 0 && x < P.W) onStair[v * P.W + x] = 1; }
    // (thing by thing: what a stair of this room would cut across is left out whole)
    const seen = new Uint8Array(L.w * L.h), on = (x, y) => x >= 0 && y >= 0 && x < L.w && y < L.h && L.get(x, y) >>> 24; for (let y0 = 0; y0 < L.h; y0++) for (let x0 = 0; x0 < L.w; x0++) { if (seen[y0 * L.w + x0] || !on(x0, y0)) continue; const Q = [[x0, y0]]; seen[y0 * L.w + x0] = 1; let cut = 0;
      for (let k = 0; k < Q.length; k++) { const [x, y] = Q[k], v = H - 1 - y; if (v >= 0 && x < P.W && onStair[v * P.W + x]) cut = 1; for (let b = -2; b < 3; b++) for (let a = -2; a < 3; a++) if (on(x + a, y + b) && !seen[(y + b) * L.w + x + a]) { seen[(y + b) * L.w + x + a] = 1; Q.push([x + a, y + b]); } }
      if (!cut) for (const [x, y] of Q) { const v = H - 1 - y; if (v >= 0 && x < P.W && !gone(x, v)) P.back.px(x, v, L.get(x, y)); } } }
  // the flames of its candles: they hang, and the panes of its lanterns burn as cold
  for (const l of A.P.lights || []) { if (l.x === undefined) continue; const x = round(l.x), y = H - 1 - round(l.y), big = l.lamp || l.big; if (y < 4 || y > H - 8 || gone(x, y) || B.sol(x >> 4, y >> 4)) continue; if (big) for (let v = y - 12; v <= y + 12; v++) for (let u = x - 9; u <= x + 9; u++) { const c = (r.id === 'inverted_1' ? WELL : WARM).get(P.back.get(u, v)); if (c) P.back.px(u, v, c); }
    for (const [dx, dy, c] of big ? [[-1, 0, 2], [0, 0, 4], [1, 0, 2], [-1, 1, 3], [0, 1, 4], [1, 1, 3], [-1, 2, 2], [0, 2, 3], [1, 2, 2], [0, 3, 2], [0, 4, 1]] : [[0, -1, 4], [0, 0, 4], [-1, 0, 2], [1, 0, 2], [0, 1, 3], [0, 2, 2]]) P.back.px(x + dx, y + dy, COLD[c]); }
  // a course of the wall that would pass for a ledge is put into the dark: `dull`, [x0, y0, x1, y1, how many steps down its own ramp]
  for (const [x0, y0, x1, y1, n] of o.dull || []) for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { let c = P.back.get(x, y); for (let k = 0; k < n; k++) c = LOWER.get(c) ?? c; P.back.px(x, y, c); }
  return B.done({ lights: [], air: { motes: [[40, P.W - 40, 60, H - 60, round((P.W * H) / 60000)]] }, ...(o.done || {}) });
}
