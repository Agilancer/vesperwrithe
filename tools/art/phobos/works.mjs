// The masonry of Phobos, for rooms painted whole: curtain walls, round and square towers, the winch room and the gate's own
// gear. Everything is a relief (tools/art/woods_works.mjs) lit by the moon and by the fires near it (town_light.mjs), as
// Bellmourn's houses are; what is the city's own is its stone: colder, laid in deeper courses, and always proud at the top.
// In every painter K is a Town (a piece of the room), and x, y are K's own px.
import { Town, M, ST, OAK, IR, GD, BZ, E, F, A, Img, hash, rng, clamp, vnoise, lerp, cloth, still } from '../town_light.mjs';
import { inPoly, rect as quad, disc, worn } from '../woods_works.mjs';
import { inRect, arch } from '../town_build.mjs';
import { ring, faraway } from '../town_street.mjs';
import { stand, turn, wheel } from '../town_goods.mjs';
import { drum } from '../town_yards.mjs';
import { relief } from '../heraldry.mjs';
import { TILE } from '../../../src/rooms.js';
export { Town, M, ST, OAK, IR, GD, BZ, E, F, A, Img, hash, rng, clamp, vnoise, lerp, cloth, still, inPoly, quad, disc, worn, inRect, arch, ring, faraway, stand, turn, wheel, drum, relief, TILE };
const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2 } = Math;
const FL = E.flame, WA = E.water;

// ---------------------------------------------------------------- its stuffs
export const C = {
  wall: { R: ST, b: 1.6, amp: 2.1, tex: 'stone' }, tower: { R: ST, b: 2.4, amp: 3, tex: 'stone' }, trim: { R: ST, b: 3, amp: 2.8, tex: 'cloth', rim: ST[6] },
  hoop: { R: ST, b: 3, amp: 2.8, tex: 'cloth' }, basket: { ...M.iron, b: 1.1, amp: 2 },
  near: { R: ST, b: 2.7, amp: 2.7, tex: 'stone' }, shade: { R: ST, b: 1.5, amp: 2, tex: 'stone' }, deep: { R: ST, b: 1.05, amp: 1.7, tex: 'stone' }, slate: { ...M.slate, b: 2.2, over: undefined },
};
// a room to paint: its three layers and its lamps. FLY is the row its people stand on
export const open = (room, floorRow, moon = 1) => { const W = room.w * TILE, H = room.h * TILE, L = () => new Img(W, H); return { room, W, H, FLY: floorRow, back: L(), tiles: L(), front: L(), lamps: [], lights: [], smoke: [], moon, city: true }; };

// ---------------------------------------------------------------- openings
// an arrow loop: a slit crossed by another, a round eye at its foot, in a dressed surround. o.lit: a plain slit with a light
// behind it (2: a low one), its reveal dark to the left and its sill caught by the light
export function loop(K, cx, y, h, z, o = {}) {
  const S = (a, b) => (b >= y && b < y + h && abs(a + 0.5 - cx) < 1.5) || ((!o.lit || o.lit === 3) && hypot(a + 0.5 - cx, b + 0.5 - y - h) < 2.6) || (o.cross !== false && (!o.lit || o.lit === 3) && abs(b + 0.5 - y - h * 0.4) < 1.5 && abs(a + 0.5 - cx) < 4.5), who = y + h * (o.lit === 2 ? 0.36 : 0.66);
  K.slab((a, b) => abs(a + 0.5 - cx) < 7.5 && b >= y - 4 && b < y + h + 6 && !S(a, b), C.trim, { box: [cx - 9, y - 5, cx + 9, y + h + 7], z: z + 1.2, bev: 1.6, h: 1.6, t: (a, b) => ((b - y + 40) % 11 === 0 ? -1.3 : 0) - 0.5 });
  // (the light is the dull gold of a lantern a long way in, the whole opening of it: no bulb, no halo, a lit sill)
  K.glow(S, [cx - 6, y - 1, cx + 6, y + h + 3], (a, b) => (!o.lit ? ST[0] : o.lit === 3 ? (b < y + h * 0.5 ? OAK[1] : b < y + h * 0.78 ? GD[0] : GD[1]) : !S(a - 1, b) || b < y + 2 ? OAK[1] : b < who ? GD[1] : GD[2]), z - 4);
  if (o.lit) K.after.push((I) => { for (let i = -2; i < 3; i++) I.px(round(cx) + i, round(y + h), GD[abs(i) > 1 ? 2 : 3]); });
}
// a tall lancet with its glass: a chamber in a tower, lit or not
export function lancet(K, cx, yb, w, h, z, o = {}) {
  const G = arch(cx, yb, w, h, 0.8); K.erase(G, [cx - w, yb - h - 1, cx + w, yb]);
  K.glow(G, [cx - w / 2 - 1, yb - h - 1, cx + w / 2 + 1, yb - 1], (a, b) => { const i = floor(a - cx + 40), j = b - yb + 200, lead = (i + j) % 6 === 0 || (i - j + 600) % 6 === 0 || abs(a + 0.5 - cx) < 0.6; return o.lit ? (lead ? FL[1] : FL[hash(floor((i + j) / 6), floor((i - j + 600) / 6), 4) > 0.55 ? 4 : 3]) : ST[lead ? 0 : 1]; }, z - 5);
  ring(K, cx, yb, w, h, 0.8, 0, 4, z + 1.6, 9, C.trim); K.slab(quad(cx - w / 2 - 6, yb, w + 12, 4), C.trim, { z: z + 5, bev: 1.4 });
}

// ---------------------------------------------------------------- heads of walls
// merlons under weathered copings, some with a slit through them, between x0 and x1; y the walk's coping
export function merlons(K, x0, x1, y, o = {}) {
  const w = o.w ?? 16, gap = o.gap ?? 11, h = o.h ?? 19, z = o.z ?? 10, n = max(1, round((x1 - x0 + gap) / (w + gap))), step = (x1 - x0 + gap) / n;
  for (let i = 0; i < n; i++) { const a = round(x0 + i * step), W = round(step - gap), gone = o.gone && hash(i, x0, 5) < o.gone, H = gone ? h * (0.35 + hash(i, 9) * 0.3) : h;
    K.stones(gone ? worn(inRect(a, y - H, W, H), i, 1.3) : inRect(a, y - H, W, H), [a, y - H, a + W, y], o.mat || C.tower, { ch: [9, 10], cl: [9, 15], z, seed: a + 3, roll: 0, gone: 0, tone: 0.6, calm: 0.6 });
    if (!gone) { K.slab([[a - 2, y - H], [a + 2, y - H - 4], [a + W - 2, y - H - 4], [a + W + 2, y - H]], C.trim, { z: z + 4, bev: 1.6, h: 2.2, t: hash(i, 7) - 0.5 }); if (o.slits !== false && W > 12 && i % 2) K.glow(inRect(a + (W >> 1) - 1, y - H + 5, 2, 9), [a, y - H, a + W, y], () => ST[0], z - 2); } }
}
// what a parapet is carried out on: a row of stepped corbels with small arches between them. (y the row they hang from)
export function corbels(K, x0, x1, y, o = {}) {
  const s = o.step ?? 15, d = o.d ?? 15, z = o.z ?? 6, n = max(1, round((x1 - x0) / s)), q = (x1 - x0) / n, w = o.cw ?? 6;
  K.stones((a, b) => { if (a < x0 || a >= x1 || b < y || b >= y + d * 0.62) return false; const u = ((a - x0) % q) - q / 2 + 0.5, r = (q - w) / 2; return abs(u) > r || b < y + d * 0.62 - sqrt(max(0, r * r - u * u)); }, [x0, y, x1, y + d], C.tower, { ch: [7, 8], cl: [9, 14], z: z + 2, seed: x0 + 5, roll: 0, gone: 0, tone: 0.5 });
  for (let i = 0; i <= n; i++) { const c = x0 + i * q; for (let j = 0; j < 3; j++) K.slab(inPoly(quad(c - w / 2 + 0.2, y + (j * d) / 3, w, d / 3)), C.trim, { box: [c - w, y, c + w, y + d], z: z + 5 - j * 1.6, bev: 1.5, h: 2, t: 0.2 - j * 0.4 }); }
}
// a parapet carried on its corbels: the wall over it stands proud of what is under. Hands back the row of its walk
export function parapet(K, x0, x1, y, o = {}) {
  const h = o.h ?? 16, z = o.z ?? 8; corbels(K, x0, x1, y, { z: z - 5, ...o.corbels });
  K.stones(inRect(x0 - 1, y - h, x1 - x0 + 2, h), [x0 - 1, y - h, x1 + 1, y], C.tower, { ch: [7, 8], cl: [12, 20], z, seed: x0 + 9, roll: 0, gone: 0, tone: 0.7, calm: 0.4 });
  K.slab(quad(x0 - 3, y - 2, x1 - x0 + 6, 3), C.trim, { z: z + 3, bev: 1.3 }); K.slab(quad(x0 - 2, y - h - 3, x1 - x0 + 4, 4), C.trim, { z: z + 4, bev: 1.5, t: (a) => ((a - x0 + 90) % 23 === 22 ? -1.5 : 0) });
  if (o.merlons !== false) merlons(K, x0, x1, y - h - 2, { z, ...o.merlons }); return y - h;
}
// a moulded band along a wall, thrown out from it, its own shadow under it
export function string(K, x0, x1, y, z = 6) { K.slab(quad(x0, y, x1 - x0, 3), C.trim, { z: z + 3, bev: 1.3, h: 2, t: (a) => ((a - x0 + 90) % 29 === 28 ? -1.4 : 0) }); K.slab(quad(x0 + 1, y + 3, x1 - x0 - 2, 3), C.trim, { z: z + 1, bev: 1.4, t: -0.7 }); }
// the quoins of a corner: long and short, from y1 up to y0. dir 1: the corner is on the right of them
export function quoins(K, x, y0, y1, dir, z = 5, o = {}) { const h = o.h ?? 13; for (let y = y1, k = 0; y > y0; k++) { const L = k % 2 ? 9 : 15, H = min(h, y - y0); K.slab(quad(dir > 0 ? x - L : x, y - H, L, H), o.mat || C.trim, { z, bev: 1.7, h: 2.2, t: (hash(k, x, 3) - 0.5) * 0.9 - 0.3 }); y -= h; } }
// rain and years: dark runs down a wall from the row y, and the wet dark of its foot
export function weather(K, inside, y, foot, o = {}) {
  const sd = o.seed ?? 7, wet = o.wet ?? 46;
  K.tint((x, b) => { if (!inside(x, b)) return 0; const n = vnoise(x / 3.1, 2, sd), L = (30 + vnoise(x / 9, 5, sd) * (o.run ?? 90)) * (n > 0.68 ? 1 : 0), d = foot - b, w = wet * (0.5 + vnoise(x / 23, 3, sd)); return (b > y && b - y < L ? -0.75 * (1 - (b - y) / L) - 0.15 : 0) - (d < w ? 0.35 + 0.9 * (1 - d / w) : 0); });
}

// ---------------------------------------------------------------- walls and towers
// a run of the city's wall: deep courses, most of them calm, a battered foot under its own moulding, the parapet out on corbels
export function curtain(K, x0, x1, top, foot, o = {}) {
  const w = x1 - x0, bat = o.batter ?? 66, sd = o.seed || 4;
  K.stones(inRect(x0, top, w, foot - top), [x0, top, x1, foot], C.wall, { ch: [11, 14], cl: [20, 36], z: 0, seed: sd, tone: 0.9, jit: 1.3, calm: 0.62, gone: 0 });
  for (let i = 0; i < 4; i++) { const h = bat / 4, y = foot - bat + i * h; K.stones(inRect(x0, y, w, h), [x0, y, x1, y + h], C.wall, { ch: [ceil(h), ceil(h)], cl: [24, 40], z: 3 + i * 2.6, seed: sd + i * 11 + 1, roll: 0, gone: 0, tone: 0.8, calm: 0.35 }); K.slab(quad(x0, y - 1.5, w, 3), C.trim, { z: 4.4 + i * 2.6, bev: 1.3, t: -0.9 }); }
  weather(K, (x, y) => x >= x0 && x < x1 && y > top, top + 14, foot, { seed: sd, wet: 40 });
  if (o.parapet !== false) parapet(K, x0, x1, top, { ...o.parapet });
}
// a drum of masonry between y0 and y1: courses of their own heights, stones of their own widths laid by the angle about it, so
// they close up toward its edges; its light comes round it in five steps, the brightest three quarters over to the moon
const STEPS = [[-0.8, 0.5], [-0.5, 0.45], [-0.12, 0.3], [0.3, 0.45], [0.8, 0.85], [2, 0.1]];
export function cylinder(K, cx, y0, y1, r, mt, o = {}) {
  const sd = o.seed ?? round(cx + r), n = o.n ?? max(4, round((PI * r) / 24)), [h0, h1] = Array.isArray(o.ch) ? o.ch : [(o.ch ?? 13) - 2.4, (o.ch ?? 13) + 2.6], z = o.z ?? 6, d = o.d ?? 0.62, R = rng(sd + 5), rows = []; let y = y1;
  while (y > y0) { let h = round(h0 + R() * (h1 - h0)); if (y - h - y0 < 5) h = ceil(y - y0); const cuts = [0]; let s = -R() * 0.9 / n; while (s < 1) { s += (0.68 + R() * 0.75) / n; if (s > 0) cuts.push(min(1, s)); } rows.push({ y: y - h, h, cuts, k: rows.length }); y -= h; }
  const at = (a, b) => { const q = rows.find((c) => b >= c.y) || rows[rows.length - 1], s = Math.asin(clamp((a + 0.5 - cx) / r, -1, 1)) / PI + 0.5; let i = 1; while (i < q.cuts.length - 1 && s > q.cuts[i]) i++; const l = q.cuts[i - 1], g = q.cuts[i], an = PI * r * max(0.16, cos((s - 0.5) * PI)); return [q, i, min((s - l) * an, (g - s) * an, b - q.y + 0.4, q.y + q.h - 0.6 - b)]; };
  K.field([cx - r, y0, cx + r, y1], (a, b) => abs(a + 0.5 - cx) < r && b >= y0 && b < y1, (a, b) => { const [q, i, e] = at(a, b); return z + r * d * sqrt(max(0, 1 - ((a + 0.5 - cx) / r) ** 2)) + (e < 0.7 ? -1.6 : min(1.5, e * 0.8)) + hash(i, q.k, sd) * 0.9; }, mt,
    { seed: sd, t: (a, b) => { const [q, i, e] = at(a, b), u = (a + 0.5 - cx) / r + (hash(i, q.k, sd + 2) - 0.5) * 0.16; return (e < 0.7 ? -1.35 : (hash(i, q.k, sd + 1) - 0.5) * 0.75) + STEPS.find(([k]) => u < k)[1]; } });
}
// a moulded hoop about it, bent as a ring is that one looks up at (its middle higher than its ends, more so the higher it is)
export function hoop(K, cx, y, h, r, z, o = {}) { const s = o.arc ?? clamp((K.P.FLY - 56 - K.oy - y) / 70, -1, 4), Y = (a) => y - round(s * sqrt(max(0, 1 - ((a + 0.5 - cx) / r) ** 2))) + (s > 0 ? round(s * 0.6) : 0);
  K.field([cx - r, y - 6, cx + r, y + h + 6], (a, b) => abs(a + 0.5 - cx) < r && b >= Y(a) && b < Y(a) + h, (a, b) => { const e = min(b - Y(a) + 0.5, Y(a) + h - b - 0.5); return z + r * (o.d ?? 0.62) * sqrt(max(0, 1 - ((a + 0.5 - cx) / r) ** 2)) + min(1.6, e); }, o.mat || C.hoop, { t: (a) => { const u = (a + 0.5 - cx) / r, g = (Math.asin(clamp(u, -1, 1)) / PI + 0.5) * (r / 9); return (o.t ?? 0) + STEPS.find(([k]) => u < k)[1] - 0.2 - (g % 1 < 0.05 ? 1.2 : 0); } }); }
// a round tower. o.head: 'crown' (merlons on corbels) | 'cone' (a slated roof over them); o.strings rows of moulding; o.loops
// [[dx, y, h, lit]]; o.flare how far its foot is battered
export function roundTower(K, cx, r, top, foot, o = {}) {
  const n = o.n ?? max(4, round((PI * r) / 24)), ch = o.ch ?? 13, mt = o.mat || C.tower, z = o.z ?? 6;
  cylinder(K, cx, top - 6, foot, r, mt, { n, ch, z });
  if (o.flare !== 0) { const fl = o.flare ?? 5, H = o.foot ?? 66; for (let i = 0; i < 4; i++) { const y = foot - H + (i * H) / 4, R = r + ((i + 1) * fl) / 4; cylinder(K, cx, y, y + H / 4 + (i === 3 ? 2 : 0), R, mt, { n, ch: H / 4, z: z + 1 + i, seed: i * 7 + round(cx) }); hoop(K, cx, y - 1, 3, R + 0.6, z + 2 + i, { t: -0.8 }); } }
  for (const y of o.strings || []) { hoop(K, cx, y, 3, r + 3, z + 3); hoop(K, cx, y + 3, 3, r + 1.4, z + 1, { t: -0.8 }); }
  const face = (dx) => z + r * 0.62 * sqrt(max(0, 1 - (dx / r) ** 2)) + 2.6;
  for (const [dx, y, h, lit] of o.loops || []) loop(K, cx + dx, y, h, face(dx), { lit, cross: o.cross });
  weather(K, (x, y) => abs(x + 0.5 - cx) < r + 6 && y > top, (o.strings || [top])[0] + 6, foot, { seed: round(cx), wet: 44, run: 60 });
  if (o.head) { const R = r + 6, hy = top - 2, m = max(5, round(r / 6)); for (let i = 0; i < m; i++) { const s = sin(((i + 0.5) / m - 0.5) * PI * 0.98), w = max(2.4, 6 * cos(((i + 0.5) / m - 0.5) * PI)); for (let j = 0; j < 3; j++) K.slab(quad(cx + s * (r + 3 - j) - w / 2, hy + j * 5, w, 5), C.trim, { z: face(s * r * 0.98) + 5 - j * 1.6, bev: 1.4, h: 2, t: s * 1.1 - 0.2 - j * 0.3 }); }
    if (o.head === 'cone') { K.stones(inRect(cx - r + 2, hy - 40, r * 2 - 4, 26), [cx - r + 2, hy - 40, cx + r - 2, hy - 14], C.deep, { ch: [7, 8], cl: [9, 14], z: z - 6, seed: 3, roll: 0, gone: 0 }); K.tint((a, b) => (b < hy - 14 && b > hy - 42 && abs(a + 0.5 - cx) < r - 2 ? -0.9 : 0)); }   // the room under the roof, dark behind its merlons
    cylinder(K, cx, hy - 17, hy + 1, R, mt, { n: n + 1, ch: 8.5, z: z + 3 }); hoop(K, cx, hy - 2, 3, R + 1.4, z + 4, { arc: 1.5 }); hoop(K, cx, hy - 20, 4, R + 1.6, z + 4, { arc: 1.5 });
    const k = max(4, round(R / 8)); for (let i = 0; i < k; i++) { const a0 = ((i + 0.12) / k - 0.5) * PI, a1 = ((i + 0.72) / k - 0.5) * PI, xa = cx + sin(a0) * R, xb = cx + sin(a1) * R, w = xb - xa; if (w < 2.5) continue; const zz = z + 4 + R * 0.62 * cos((a0 + a1) / 2), t = sin((a0 + a1) / 2) * 1.3 - 0.2; K.slab(quad(xa, hy - 34, w, 15), mt, { z: zz, bev: 1.4, h: 1.8, t }); K.slab(quad(xa - 1, hy - 37, w + 2, 4), C.trim, { z: zz + 2, bev: 1.4, t: t + 0.2 }); }
    if (o.head === 'cone') spire(K, cx, hy - 34 - (o.rise ?? 58), hy - 30, r - 1, { z: z - 4, ...o.roof }); }
}
// a slated spire with a wrought finial; its slates turn with it, brighter to the moon
export function spire(K, cx, y0, y1, r, o = {}) {
  const IN = (a, b) => { const v = (b + 0.5 - y0) / (y1 - y0); return v > 0 && v < 1 && abs(a + 0.5 - cx) < 1 + r * v ** 1.12; };
  K.rows(IN, [cx - r - 1, y0, cx + r + 1, y1], C.slate, { rh: 5, w: [4, 8], z: o.z ?? 20, seed: o.seed ?? round(cx) + 5, tone: 1.2, lost: 0.006, rag: 1.6 });
  K.tint((a, b) => { if (!IN(a, b)) return 0; const v = clamp((b + 0.5 - y0) / (y1 - y0)), u = (a + 0.5 - cx) / (r * v + 1); return u > 0.55 ? 1.1 : u > 0.2 ? 0.5 : u < -0.6 ? -1.5 : u < -0.25 ? -0.8 : 0; });
  K.timber(cx + 0.5, y0 - 15, cx + 0.5, y0 + 4, 2, M.iron, { z: 40, wob: 0, rough: 0 }); if (o.vane !== false) K.slab(disc(cx + 0.5, y0 - 4, 2.6), M.gilt, { box: [cx - 4, y0 - 8, cx + 5, y0], z: 42, bev: 1.4 }); if (o.vane !== false) K.after.push((I) => { for (const [i, j, c] of [[1, -13, 3], [2, -13, 4], [3, -13, 3], [4, -12, 3], [1, -12, 2], [2, -12, 3], [3, -12, 3], [-1, -12, 3], [-2, -13, 3], [-2, -11, 2], [1, -11, 1], [2, -11, 2], [5, -13, 4]]) I.px(round(cx) + i, round(y0) + j, IR[c]); });
}
// a square tower, broad side on: quoined corners, mouldings, a head carried out on corbels
export function squareTower(K, cx, r, top, foot, o = {}) {
  const x0 = cx - r, w = r * 2, sd = o.seed ?? round(cx), z = o.z ?? 14;
  K.stones(inRect(x0, top, w, foot - top), [x0, top, x0 + w, foot], C.tower, { ch: [11, 13], cl: [16, 28], z, seed: sd, tone: 0.9, jit: 1.1, calm: 0.6, gone: 0.004 });
  quoins(K, x0, top, foot, -1, z + 3); quoins(K, x0 + w, top, foot, 1, z + 3);
  for (let i = 0; i < 3; i++) { const h = 20, y = foot - 60 + i * h, q = 2 + i * 2; K.stones(inRect(x0 - q, y, w + q * 2, h), [x0 - q, y, x0 + w + q, y + h], C.tower, { ch: [h, h], cl: [22, 34], z: z + 4 + i * 2, seed: sd + i, roll: 0, gone: 0, tone: 0.7, calm: 0.3 }); K.slab(quad(x0 - q - 1, y - 1.5, w + q * 2 + 2, 3), C.trim, { z: z + 6 + i * 2, bev: 1.3, t: -0.6 }); }
  for (const y of o.strings || []) string(K, x0 - 3, x0 + w + 3, y, z + 3); for (const [dx, y, h, lit] of o.loops || []) loop(K, cx + dx, y, h, z + 1, { lit });
  weather(K, (x, y) => x >= x0 - 4 && x < x0 + w + 4 && y > top, top + 12, foot, { seed: sd, wet: 44 });
  if (o.head !== false) return parapet(K, x0 - 5, x0 + w + 5, top, { z: z + 7, h: 14, corbels: { step: 13 }, merlons: { w: 14, gap: 9, h: 16 }, ...o.head });
}

// ---------------------------------------------------------------- fires
// an iron basket of coals on a bracket from the wall. (x, y) the basket's rim; side 1: the wall is to its left. z the wall's face
export function cresset(K, x, y, side, z, o = {}) {
  const P = K.P; if (side) { K.timber(x - side * 15, y + 14, x, y + 13, 2.6, M.iron, { z: z + 6, wob: 0, rough: 0 }); K.timber(x - side * 15, y + 26, x - side * 3, y + 14, 2, M.iron, { z: z + 5, wob: 0, rough: 0 }); K.slab(quad(x - side * 15 - 2, y + 8, 4, 23), M.iron, { z: z + 4, bev: 1.4, t: 0.6 }); }
  else if (o.pole) { K.timber(x, y + 10, x, y + o.pole, 3.4, M.iron, { z: z + 6, wob: 0, rough: 0, t: 0.9 }); for (const s of [-1, 1]) K.timber(x + s * 8, y + o.pole + 1, x, y + o.pole - 12, 2.2, M.iron, { z: z + 7, wob: 0, rough: 0, t: 0.5 }); }
  else { K.slab(quad(x - 4, y + 10, 8, 22), M.iron, { z: z + 3, bev: 1.6, t: 0.6 }); K.timber(x, y + 29, x, y + 10, 3, M.iron, { z: z + 7, wob: 0, rough: 0, t: 0.8 }); for (const v of [14, 28]) K.slab(disc(x, y + v, 1.6), M.iron, { box: [x - 3, y + v - 3, x + 3, y + v + 3], z: z + 9, bev: 1.2, t: 0.8 }); }
  K.slab([[x - 9, y], [x + 9, y], [x + 5, y + 11], [x - 5, y + 11]], M.void, { z: z + 7, bev: 1 }); for (const u of [-8, -3, 3, 8]) K.timber(x + u, y, x + u * 0.6, y + 11, 1.8, C.basket, { z: z + 9, wob: 0, rough: 0 }); K.timber(x - 9, y + 1, x + 9, y + 1, 2.4, C.basket, { z: z + 11, wob: 0, rough: 0 }); K.timber(x - 6, y + 11, x + 6, y + 11, 2.4, C.basket, { z: z + 11, wob: 0, rough: 0 });
  K.after.push((I) => { for (let k = -7; k < 7; k++) for (let j = 0; j < 4 - (abs(k) >> 1 > 2 ? 1 : 0); j++) { const c = I.get(x + k, y + 3 + j), on = c === ST[0] || c === ST[1]; if (on || j === 0) I.px(x + k, y + (j ? 2 + j : -1), FL[hash(k >> 1, j, 3) > 0.5 ? 3 : 2]); } });
  P.lights.push({ x: K.ox + x, y: K.oy + y - 9, lamp: 2 }); P.lamps.push({ x: K.ox + x, y: K.oy + y - 7, z: z + 17, r: o.r ?? 120, k: o.k ?? 1.45, key: o.key ?? 1, rake: 1 });
}

// ---------------------------------------------------------------- floors and what is under them
// flagstones worn along the middle, and the coursed stone under them going down into the dark. K stands with its row 0 on the floor
export function flags(P, x0, x1, o = {}) {
  const w = x1 - x0, H = P.H - P.FLY, K = new Town(P, x0, P.FLY, w, H), sd = o.seed || 3;
  K.stones(inRect(0, 1, w, H), [0, 1, w, H], C.near, { ch: [12, 15], cl: [22, 38], z: -1, seed: sd, roll: 0, tone: 0.9, calm: 0.5, gone: 0, jit: 1.2 });
  for (let x = -6, i = 0; x < w; i++) { const L = 26 + floor(hash(i, sd, 2) * 20), sink = hash(i, sd, 4) < 0.18 ? 1 : 0; K.slab(quad(x, 0, L - 1, 9), C.trim, { z: 6 - sink, bev: 1.6, h: 2.2, t: (hash(i, sd, 6) - 0.5) * 0.8 }); x += L; }
  // the drains the street runs off into: a low arch, its bars, a little water standing in it
  for (const dx of o.drains || []) { const c = dx - x0, G = (a, b) => ((a + 0.5 - c) / 21) ** 2 + ((b + 0.5 - 46) / 25) ** 2 < 1 && b < 50, O = (a, b) => ((a + 0.5 - c) / 28) ** 2 + ((b + 0.5 - 46) / 32) ** 2 < 1 && b < 50; K.slab((a, b) => O(a, b) && !G(a, b), C.trim, { box: [c - 29, 13, c + 29, 50], z: 4, bev: 1.8, h: 2.4, t: (a, b) => { const q = (atan2(46 - b, a + 0.5 - c) / PI) * 11; return q % 1 < 0.13 ? -1.5 : (hash(floor(q), 2, dx) - 0.5) * 0.8; } }); K.glow(G, [c - 22, 20, c + 22, 50], (a, b) => (b > 42 ? WA[b === 43 ? 3 : (vnoise(a / 5, b, 3) > 0.6 ? 2 : 1)] : a > c + 14 ? ST[1] : ST[0]), -8); for (const u of [-14, -7, 0, 7, 14]) K.timber(c + u, 47 - 25 * sqrt(1 - (u / 21) ** 2), c + u, 50, 2.2, M.iron, { z: -3, wob: 0, rough: 0 }); K.timber(c - 20, 35, c + 20, 35, 2.2, M.iron, { z: -2, wob: 0, rough: 0 }); K.slab(quad(c - 29, 49, 58, 5), C.trim, { z: 5, bev: 1.6 }); }
  K.tint((x, y) => (y > 10 ? -(y - 10) / (o.fade ?? 30) : 0)); K.put('tiles', { line: false, tidy: true });
  for (let x = x0; x < x1; x++) { const n = hash(x >> 2, sd, 9); P.tiles.px(x, P.FLY, ST[n > 0.9 ? 5 : 6]); }
}
// still water seen from over it: what stands behind it hangs in it upside down, broken by the ripples, the moon and the
// fires drawn out in it. (x0, x1) its banks, y its face; it goes down to the picture's foot
export function water(P, x0, x1, y, o = {}) {
  const b = P.back, H = P.H, R = [WA[0], WA[1], WA[2], WA[3]], lum = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11, src = b.crop(x0, 0, x1 - x0, y);
  // what stands over a stroke, a long way down the wall for a little way down the water, taken as one tone
  const over = (x, w, j) => { let s = 0, n = 0; for (let i = 0; i < w; i += 4) for (const k of [0, 5, 10]) { const c = src.get(clamp(x + i, 0, src.w - 1), clamp(y - 4 - round(j * 3.2) - k, 0, y - 1)); if (c >>> 24) { s += lum(c); n++; } else { s += 70; n++; } } return s / max(1, n); };
  b.rect(x0, y, x1 - x0, H - y, R[1]); for (let j = 1, k = 0; j < H - y; k++) { const h = j < 6 ? 1 : 1 + floor(hash(k, 5, 71) * 2.4); let x = -floor(hash(k, 1, 72) * 40); while (x < x1 - x0) { const w = 16 + floor(hash(k, x, 73) * 46), l = over(x, w, j), t = clamp(round((l - 34) / 20 + (hash(x, k, 74) - 0.5) * 1.3 + 0.6) - (j > 26 ? 1 : 0), 0, 3), ins = hash(x, k, 75) < 0.5 ? 1 : 0; for (let i = 0; i < w; i++) for (let v = 0; v < h; v++) if (x + i >= 0 && x + i < x1 - x0 && y + j + v < H && !(v && (i < 3 + ins * 3 || i > w - 5))) b.px(x0 + x + i, y + j + v, R[t]); x += w; } j += h; }
  for (let x = x0; x < x1; x++) b.px(x, y, E.pool[vnoise(x / 9, 3, 76) > 0.4 ? 3 : 2]);
}
// a tree the fire has been through: a bole split along its grain, a few limbs left on it, a broken head, its roots in the ground
const CHARD = { R: [E.hall[0], E.hall[1], E.hall[2], E.hall[3], E.hall[4]], b: 1.7, amp: 2.2, tex: 'wood' };
export function snag(P, x, h, o = {}) {
  const sd = o.seed ?? 3, w0 = o.w ?? h * 0.085, W = 170, X = W / 2, r = rng(sd * 77 + 1); stand(P, x - X, P.FLY + (o.sink ?? 0), W, h + 16, (K, f) => {
    const n = 7, pts = []; let px = X, lean = (r() - 0.5) * 0.12; for (let i = 0; i <= n; i++) { pts.push([px, f + 3 - (h * i) / n, w0 * lerp(1.12, 0.42, i / n)]); px += (h / n) * lean + (r() - 0.5) * 6; lean += (r() - 0.5) * 0.09; }
    const on = (v) => { const q = clamp(v, 0, 0.999) * n, i = floor(q), a = pts[i], c = pts[i + 1], u = q - i; return [lerp(a[0], c[0], u), lerp(a[1], c[1], u), lerp(a[2], c[2], u)]; };
    K.field([0, pts[n][1], W, f + 3], (a, b) => { const v = (f + 3 - b) / h; if (v < 0 || v > 1) return false; const [c, , w] = on(v); return abs(a + 0.5 - c) < w * 0.42; }, () => 5, CHARD, { t: -0.6 });   // (the heart of it, behind the splits)
    // limbs first, behind and before the bole by turns: each forks once or twice and is broken off
    for (let i = 0, m = o.limbs ?? 6; i < m; i++) { const v = lerp(0.42, 0.95, (i + r() * 0.6) / m), [a, b, w] = on(v), s = i % 2 ? 1 : -1, L = (26 + r() * 34) * (1.15 - v * 0.5), g = 0.35 + r() * 0.75, ex = a + s * L * cos(g), ey = b - L * sin(g), z = i % 3 ? 3 : 12, mx = lerp(a, ex, 0.55), my = lerp(b, ey, 0.55) + 3; const T = (k) => max(1.9, w * k); K.timber(a - s, b + 1, mx, my, T(0.42), CHARD, { z: max(z, 8), t: 0.5, r1: 0.72, wob: 1.6, rough: 0.25 }); K.timber(mx - s, my + 1, ex, ey, T(0.3), CHARD, { z, r1: 0.6, wob: 1.8, rough: 0.25 }); K.timber(mx, my, mx + s * L * 0.3, my - L * 0.42, T(0.2), CHARD, { z, r1: 0.7, wob: 1 }); if (r() < 0.6) K.timber(lerp(mx, ex, 0.6), lerp(my, ey, 0.6), lerp(mx, ex, 0.6) + s * L * 0.26, lerp(my, ey, 0.6) + 5, T(0.16), CHARD, { z, r1: 0.7, wob: 0.8 }); }
    for (const [s, l] of [[-1, 1.5], [1, 1.35], [-0.4, 0.8], [0.55, 0.7]]) K.timber(X + s * w0 * 0.2, f - w0 * 0.95, X + s * w0 * l, f + 4, w0 * 0.5, CHARD, { z: 9 - abs(s) * 2, r1: 0.36, wob: 1.5, bow: s * 3, rough: 0.3 });
    for (let i = 0; i < n; i++) { const [a, b, w] = pts[i], [c, d, e] = pts[i + 1]; K.timber(a, b + 2, c, d - 1, w, CHARD, { z: 6, r1: e / w, wob: 1.2, rough: 0.22, seed: sd * 5 }); }
    { const [a, b, w] = pts[n]; for (const [u, l, t] of [[-0.3, 15, 0.5], [0.1, 24, 0.55], [0.36, 9, 0.4]]) K.timber(a + u * w, b + 4, a + u * w * 1.5, b - l, w * t, CHARD, { z: 6, r1: 0.12, wob: 0.8 }); }
    // split along the grain: long dark furrows that open and close, never a joint across it
    const fur = []; for (let i = 0; i < 11; i++) fur.push([(r() - 0.5) * 0.86, r() * 0.8, 0.1 + r() * 0.26, r() * 9]); K.tint((a, b) => { const v = (f + 3 - b) / h; if (v < 0 || v > 1) return 0; const [c, , w] = on(v), u = (a + 0.5 - c) / w; if (abs(u) > 0.6) return 0; for (const [q, v0, l, p] of fur) if (v > v0 && v < v0 + l && abs((u - q - sin(v * 21 + p) * 0.05) * w) < 0.75) return -1.6; return 0; });
    K.after.push((I) => { for (let i = 0; i < 3; i++) { const v = 0.04 + r() * 0.3, [a, b] = on(v), c = round(a + (r() - 0.5) * w0 * 0.5), d = round(b); if (I.a(c, d)) for (const [k, l, q] of [[0, 0, 2], [0, -1, 2], [1, -2, 1], [0, 1, 1], [0, -3, 1]]) I.px(c + k, d + l, FL[q]); }
      // nothing hangs loose, and the moon finds its edge in runs, never in dots
      for (let y = 1; y < I.h - 1; y++) for (let x = 1; x < I.w - 1; x++) if (I.a(x, y)) { let n = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if ((i || j) && I.a(x + i, y + j)) n++; if (!n) I.d[y * I.w + x] = 0; }
      for (let y = 1; y < I.h; y++) for (let x = I.w - 2; x > 0; x--) if (I.a(x, y)) { if (vnoise(y / 9, x / 40, sd + 60) > 0.5 && I.a(x - 1, y) && !I.a(x + 1, y)) I.px(x, y, E.hall[vnoise(y / 9, x / 40, sd + 60) > 0.66 ? 5 : 4]); break; } });
  }, o.layer || 'back', { moon: o.moon ?? 1 });
}
