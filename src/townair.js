// What moves in Bellmourn's air (src/town.js), room by room; nothing here is felt by the game:
//   everywhere     the chimneys' smoke, moths about the street lamps, leaves off the limes, a bat or two over the roofs
//   the market     what comes off the stalls: petals, a philtre's vapour, a glint on the gems, candle motes at the cards
//   the smithy     embers up from the forge
//   the cathedral  bats about the belfry, sawdust under the masons, a mist among the graves
//   the inn        its horse, looking out over the half door: he flicks an ear, chews, dozes, blows; he looks round for Lord
//                  Straker, puts his head down to him, and throws it up at a drawn blade
//   the gate       mist in the ditch, and the road's first fireflies
//   the lodge      dust in the two bars of moonlight
// The pictures are one small lazy atlas (tools/art/packs/townair.mjs). All of it is read off the simulation clock but the
// leaves (one small pool). Nothing is drawn when the system asks for less motion, except the horse, who then stands still.
import { G } from './state.js';
import { TILE } from './rooms.js';
import { ART, draw, need } from './assets.js';
import { box, halo, firefly, poseOf, POSE, FLAME, CREAM, MOON } from './woodair.js';

const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const { sin, cos, abs, max, min, floor, round, PI, sign } = Math, frac = (v) => v - floor(v), hash = (a, b) => frac(sin(a * 127.1 + b * 311.7) * 43758.5453), clamp = (v, a, b) => max(a, min(b, v));
const A = 'townair', FLOOR = () => G.rh - 2 * TILE;
const LIME = [['#b8aa5c', '#6c6630'], ['#7c8a3a', '#425424'], ['#dcb67c', '#986c46']], PETAL = [['#e27ab2', '#8c2a66'], ['#f8b4d4', '#bd4a8c'], ['#d9a633', '#a8721c']], VAPOUR = ['#1c5a52', '#2a7a6a', '#46a08a'], VIOLET = ['#562054', '#7c3a6e', '#a8608c'];

// ---------------------------------------------------------------- the horse (his poll stands at (40, 22) of his picture)
const HORSE = { room: 'bellmourn_inn', x: 345, y: 287 }, UP = ['l3', 'l2', 'l1', 'h0', 'h1', 'h2', 'h3', 'h4'], REST = 3;
// a habit is a run of pictures [frame, ticks] at the height he is holding his head
const HABIT = {
  l0: [[['h0e', 5], ['h0E', 9], ['h0e', 5], ['h0', 10], ['h0e', 4], ['h0E', 6], ['h0e', 4]], [['h0f', 12], ['h0', 6], ['h0f', 8]], [['h0w', 4], ['h0W', 7], ['h0w', 4]], [...Array(6)].flatMap(() => [['h0c', 10], ['h0', 6], ['h0C', 10], ['h0', 6]]), [['h0s', 10], ['h0', 5], ['h0s', 14], ['h0b', 16]], [['h0w', 20], ['l1w', 50], ['l1W', 150], ['l1w', 16], ['h0w', 10], ['h0', 6], ['h0e', 5], ['h0E', 5], ['h0e', 5]]],
  l2: [[['h2e', 14], ['h2', 8], ['h2e', 7]], [['h2f', 16]], [['h2W', 7]], [['h2s', 10], ['h2', 6], ['h2s', 12]]], l3: [[['l3s', 9], ['l3', 7], ['l3s', 9], ['l3', 7], ['l3s', 12]], [['l3W', 9]], [['l3c', 8], ['l3', 6], ['l3c', 8], ['l3', 6], ['l3c', 8]]] };
function horse(hs, X) {
  if (hs.t === G.tick) return hs.pic || 'h0'; const n = min(4, max(1, G.tick - hs.t)); hs.t = G.tick; if (motion?.matches) return (hs.pic = 'h0');
  const p = G.player, dx = p.x - X - 27, near = abs(dx) < 62 && p.onGround, far = abs(dx) > 190; if (abs(dx) < 110 && p.atk && hs.toss < 0) { hs.toss = 0; hs.act = null; }
  if (hs.toss >= 0) { hs.toss += n; const T = hs.toss; if (T > 150) hs.toss = -1; else return (hs.pic = ['h1', 'h2', 'h3', 'h4', 'h4', 'h3', 'h2', 'h1', 'h2', 'h3', 'h4', 'h3', 'h2'][floor(T / 4)] || (T < 78 ? (floor(T / 6) & 1 ? 'h2s' : 'h2') : 'h2f')); }
  if (hs.act) { hs.at += n; let q = hs.at; for (const [f, d] of hs.act) { if (q < d) return (hs.pic = f); q -= d; } hs.act = null; hs.next = G.tick + 50 + floor(hash(G.tick + X, 3) * (far ? 190 : 110)); }
  const want = far ? REST : near ? 0 : 5; if (hs.l !== want) { if (G.tick % 4 === 0) hs.l += sign(want - hs.l); return (hs.pic = UP[hs.l]); }
  if (G.tick >= hs.next) { const L = HABIT[want === REST ? 'l0' : want ? 'l2' : 'l3']; hs.act = L[floor(hash(G.tick + X, 7) * L.length)]; hs.at = 0; hs.blow = hs.act.some(([f]) => /s$/.test(f)) ? G.tick : hs.blow; }
  return (hs.pic = UP[hs.l]); }
// his breath on the cold: a small cloud blown from the nostril, that slows, swells, lifts and is gone
function breath(g, x, y, u, i, hard) { const d = (1 - (1 - u) ** 2) * (hard ? 26 : 15), r = 1.6 + u * (hard ? 5 : 3.6), a = (hard ? 0.5 : 0.4) * min(1, u * 9) * (1 - u); for (const [k, w, c, p] of [[0, 1, 0, 0.55], [0.55, 0.7, 0, 0.55], [-0.4, 0.6, 1, 0.75]]) halo(g, MOON[c], round(x - d - k * r * 1.5), round(y + d * 0.34 - u * u * 7 + (k < 0 ? -r * 0.45 : k * r * 0.5) + (i & 1)), max(1, round(r * w)), a * p); }
const stalled = (n = 0) => ({ l: REST, t: 0, act: null, at: 0, next: 120 + n * 47, toss: -1, seen: 0 }), hs = stalled();
function drawHorse(g, cx, cy) { horseAt(g, hs, HORSE.x, HORSE.y, cx, cy); }
const HERD = { room: null, L: [] };
// the horses of a stable (src/cityair.js): each with its own mind; list [x, y] the left end of a stall's half door, 40 px over it
export function horses(g, list, cx, cy) { if (HERD.room !== G.room) { HERD.room = G.room; HERD.L = list.map((_, n) => stalled(n)); } list.forEach(([x, y], n) => horseAt(g, HERD.L[n], x, y, cx, cy)); }
function horseAt(g, hs, X, Y0, cx, cy) { const x = X - cx, y = Y0 - cy; if (x > G.ww || x < -72 || y > G.wh || y < -64) return; const k = horse(hs, X); draw(g, A, 'horse_' + k, x, y); if (motion?.matches) return; const N = ART.atlases[A].nose?.[k]; if (!N) return;
  const hard = /s$|h4/.test(k); for (let i = 0; i < 2; i++) { const L = hard ? 34 : 128, u = frac(G.tick / L + i * 0.5), on = hard || u < 0.42; if (on) breath(g, x + N[0], y + N[1], hard ? u : u / 0.42, i, hard); } }

// ---------------------------------------------------------------- the smoke, the bats
const plumes = new WeakMap();
export function smokes(art) { let L = plumes.get(art); if (!L) { L = (art.smoke || []).map(([x, y], i) => ({ x, y, n: i, T: 19 + ((i * 7) % 11), life: 330 + ((i * 53) % 140), h: 74 + ((i * 29) % 44), lean: 0.7 + ((i * 5) % 7) * 0.1, ph: i * 2.3 })); plumes.set(art, L); } return L; }
// a house fire's smoke: loose puffs out of the pot, no two of a size, some missing; they swell, drift apart on a slow bend and
// thin out as they climb. Every chimney has its own pace, height and bend
export function chimneys(g, L, cx, cy) { const F = ART.atlases[A].frames, t = G.tick; for (const P of L) { const X0 = P.x - cx, Y0 = P.y - cy; if (X0 < -90 || X0 > G.ww + 50 || Y0 < -20 || Y0 - P.h > G.wh) continue; const b0 = floor(t / P.T), f = t / P.T - b0; g.globalAlpha = 0.6; draw(g, A, 'smlo2_' + ((b0 % 3) + 3) % 3, round(X0 + (f > 0.5 ? 1 : 0)), round(Y0));   // (always a little of it standing in the pot)
  for (let k = floor(P.life / P.T); k >= 0; k--) { const id = b0 - k, u = ((k + f) * P.T) / P.life; if (u >= 1 || (hash(id, P.n) < 0.24 && u > 0.06)) continue; const j = P.h * u ** 0.86, v = hash(id, P.n + 9), r = 2 + u * (5 + 6.5 * v), x = X0 + P.lean * (j * 0.14 + j * j * 0.0042) + 7 * u * sin(j * 0.05 + P.ph + t * 0.007) + (v - 0.5) * r * 1.1, y = Y0 - j + (hash(id, P.n + 4) - 0.5) * r * 0.7;
    g.globalAlpha = u < 0.3 ? 0.62 : u < 0.55 ? 0.5 : u < 0.78 ? 0.36 : 0.2; const q = round(r), k2 = `sm${u < 0.35 || q < 4 ? 'lo' : 'hi'}${min(12, max(2, q))}_${((id % 3) + 3) % 3}`, w = u > 0.7 && id % 2 ? 'smw' + (r > 8 ? 18 : 12) : k2; if (F[w]) draw(g, A, w, round(x), round(y)); } } g.globalAlpha = 1; }
// one puff of it by itself (src/cityair.js: a trough's steam)
export const puff = (g, r, v, x, y) => draw(g, A, `smhi${min(12, max(2, r))}_${v}`, x, y);
function bat(g, x, y, i) { draw(g, A, ['bat0', 'bat1', 'bat2', 'bat1'][(floor(G.tick / 4) + i) & 3], round(x), round(y)); }
function bats(g, cx, cy) { const t = G.tick;
  if (G.roomId === 'bellmourn_cathedral') { g.save(); g.beginPath(); g.rect(-cx, 0, 164, G.wh); g.rect(474 - cx, 0, G.ww, G.wh); g.rect(164 - cx, 0, 310, max(0, 60 - cy)); g.clip();   // (round the tower: what goes behind it is gone till it comes out)
    for (let i = 0; i < 9; i++) { const w = 0.008 + (i % 3) * 0.0022, a = t * w * (i & 1 ? 1 : -1) + i * 1.7; bat(g, 320 + cos(a) * (215 + 45 * sin(i * 2.1)) + 16 * sin(t * 0.041 + i) - cx, 130 + i * 16 + sin(a * 2) * 34 + 7 * sin(t * 0.09 + i * 2) - cy, i); } g.restore(); return; }
  for (let i = 0; i < 2; i++) { const L = 1500 + i * 420, m = floor(t / L + i * 0.4), u = frac(t / L + i * 0.4) * 3.2; if (u > 1) continue; const d = hash(m, i) < 0.5 ? 1 : -1, x = (d > 0 ? u : 1 - u) * (G.ww + 60) - 30 + 14 * sin(t * 0.05), y = 30 + hash(m, i + 5) * 60 + 16 * sin(t * 0.06 + i) + 5 * sin(t * 0.17); bat(g, x, y, i); } }
const inTown = () => { const r = G.room; return r && r.town && need(A) ? r : null; };
export function drawTownFar(g, cx, cy) { const r = inTown(); if (!r) return; const still = motion?.matches; if (!still && !r.inside) { chimneys(g, smokes(G.art), cx, cy); if (!r.passing) bats(g, cx, cy); }   // (no bats in the one morning there is: src/dawn.js)
  if (G.roomId === HORSE.room) drawHorse(g, cx, cy); }

// ---------------------------------------------------------------- nearer: over the ground he walks, behind everyone on it
const pool = { room: null, P: [], t: 0 };
let s = 0x51f3a7; const rnd = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; };
function leafStep(p) { p.t++; if (p.rest) return; p.ph += p.w; const vx = 0.14 + cos(p.ph) * 0.9, vy = p.v * (0.3 + 1.5 * cos(p.ph) ** 2); p.x += vx; p.y += vy; if (p.y >= FLOOR() - 1) { p.y = FLOOR(); p.rest = 1; p.life = min(p.life, p.t + 500); } }
function leaves(g, trees, cx, cy) { const n = min(4, G.tick - pool.t); for (let i = 0; i < n; i++) pool.P.forEach(leafStep); if (n > 0) { pool.P = pool.P.filter((p) => p.t < p.life); const up = pool.P.filter((p) => !p.rest).length; if (trees.length && up < 5 && pool.P.length < 16 && rnd() < 0.035 * n) { const [x0, x1, y0, y1] = trees[floor(rnd() * trees.length)]; pool.P.push({ x: x0 + rnd() * (x1 - x0), y: y0 + rnd() * (y1 - y0), v: 0.36 + rnd() * 0.2, w: 0.035 + rnd() * 0.02, ph: rnd() * 6, t: 0, life: 2400, c: LIME[floor(rnd() * 3)] }); }
    const p = G.player; if (p.onGround && abs(p.vx) > 1.4) for (const q of pool.P) if (q.rest && abs(q.x - p.x) < 9 && abs(q.y - p.y) < 6) { q.rest = 0; q.y -= 9 + rnd() * 6; q.x += sign(p.vx) * 4; q.ph = 0; q.v = 0.5; } }   // (he walks through them and they go up about his boots)
  for (const p of pool.P) { const x = round(p.x - cx), y = round(p.y - cy); if (x < -8 || x > G.ww + 8) continue; g.globalAlpha = min(1, p.t / 12, (p.life - p.t) / 50); for (const [X, Y, w, h, c] of POSE[p.rest ? 'flat' : poseOf(p)]) box(g, p.c[c], x + X, y + Y - (p.rest ? 2 : 0), w, h); } g.globalAlpha = 1; }
const DUN = ['#3e3038', '#84685c', '#aa8c70'];
export function moths(g, L, cx, cy) { const t = G.tick; L.forEach(([lx, ly, dun], n) => { const x0 = lx - cx, y0 = ly - cy; if (x0 < -30 || x0 > G.ww + 30) return; for (let i = 0; i < (dun ? 2 : 3); i++) { const a = t * (0.05 + i * 0.013) + i * 2.6 + n * 1.3, x = round(x0 + cos(a) * (10 + 5 * sin(t * 0.021 + i + n))), y = round(y0 + sin(a * 1.7) * 9 - 2);
  if (dun) { if ((t >> 2) + i & 1) { box(g, DUN[2], x - 4, y - 2, 2, 1); box(g, DUN[2], x + 3, y - 2, 2, 1); box(g, DUN[1], x - 4, y - 1, 4, 1); box(g, DUN[1], x + 1, y - 1, 4, 1); box(g, DUN[1], x - 2, y, 2, 1); box(g, DUN[1], x + 1, y, 2, 1); } else { box(g, DUN[2], x - 2, y - 3, 1, 2); box(g, DUN[2], x + 2, y - 3, 1, 2); box(g, DUN[1], x - 1, y - 2, 1, 2); box(g, DUN[1], x + 1, y - 2, 1, 2); } box(g, DUN[0], x, y - 1, 1, 3); continue; }
  if ((t >> 2) + i & 1) { box(g, CREAM[2], x - 2, y - 1, 2, 1); box(g, CREAM[2], x + 1, y - 1, 2, 1); box(g, CREAM[0], x, y, 1, 2); } else { box(g, CREAM[1], x - 1, y - 2, 1, 2); box(g, CREAM[1], x + 1, y - 2, 1, 2); box(g, CREAM[0], x, y, 1, 2); } } }); }
// what comes off a stall, over its counter at world (x, y)
const STALL = {
  petals: (g, x, y, t) => { for (let i = 0; i < 4; i++) { const L = 260 + i * 37, u = frac(t / L + i * 0.27), m = floor(t / L + i * 0.27), a = u * 14 + i, X = round(x + (hash(i, m) - 0.5) * 54 + sin(a) * 6 + u * 12), Y = round(y - 26 + u * 62), c = PETAL[(i + m) % 3]; g.globalAlpha = min(1, u * 8, (1 - u) * 5); if (cos(a) > 0) { box(g, c[0], X, Y, 2, 1); box(g, c[1], X + 1, Y + 1, 2, 1); } else { box(g, c[0], X, Y, 1, 2); box(g, c[1], X + 1, Y + 1, 1, 1); } } g.globalAlpha = 1; },
  vapour: (g, x, y, t) => { for (const [dx, R, k] of [[-14, VAPOUR, 0], [12, VIOLET, 3]]) for (let i = 0; i < 6; i++) { const u = frac(t / 150 + i / 6 + k * 0.1), X = round(x + dx + sin(u * 7 + i + k) * (1 + u * 5)), Y = round(y - 4 - u * 40), r = 1 + floor(u * 3); g.globalAlpha = 0.6 * (1 - u); box(g, R[u < 0.3 ? 2 : u < 0.65 ? 1 : 0], X - r, Y, r * 2 + 1, r + 1); box(g, R[u < 0.5 ? 1 : 0], X - r + 1, Y - 1, r * 2 - 1, 1); } g.globalAlpha = 1; },
  glints: (g, x, y, t) => { for (let i = 0; i < 5; i++) { const L = 150 + i * 41, u = frac(t / L + i * 0.31) * L, m = floor(t / L + i * 0.31); if (u > 18) continue; const X = round(x - 26 + hash(i, m) * 52), Y = round(y - 3 - hash(m, i) * 8), k = u < 6 || u > 12 ? 1 : 2; box(g, MOON[2], X - k, Y, k * 2 + 1, 1); box(g, MOON[2], X, Y - k, 1, k * 2 + 1); } },
  charm: (g, x, y, t) => { for (let i = 0; i < 5; i++) { const a = t * 0.017 + i * 1.257, X = round(x + cos(a) * 24), Y = round(y - 20 + sin(a * 2) * 6), k = sin(t * 0.06 + i * 2); if (k > -0.2) { halo(g, '#7c6cb4', X, Y, 4, 0.16); box(g, '#c2e2ff', X, Y - 1, 1, 3); box(g, '#c2e2ff', X - 1, Y, 3, 1); } } },
  motes: (g, x, y, t) => { for (let i = 0; i < 5; i++) { const u = frac(t / (200 + i * 23) + i * 0.21), X = round(x - 20 + i * 10 + sin(u * 9 + i) * 4), Y = round(y - 6 - u * 34), h = clamp(3 - floor(u * 4), 0, 3); g.globalAlpha = min(1, (1 - u) * 3); box(g, FLAME[h], X, Y, 2, 1); box(g, FLAME[max(0, h - 1)], X + 1, Y + 1, 1, 1); } g.globalAlpha = 1; } };
const STALLS = [[71, 'charm'], [87, 'vapour'], [106, 'glints'], [122, 'glints'], [136, 'motes']];
export const fogs = (g, L, cx, cy) => { const t = G.tick; L.forEach(([x0, x1, y, a], n) => { for (let i = 0; i < 4; i++) { const W = x1 - x0 + 160, x = (((i * W) / 4 + t * (0.07 + (i % 2) * 0.05) + n * 60) % W) - 80, e = min(1, (x + 80) / 90, (W - 80 - x) / 90); if (e <= 0) continue; const X = x0 + x - cx; if (X < -80 || X > G.ww + 80) continue; g.globalAlpha = a * e * (0.75 + 0.25 * sin(t * 0.012 + i * 2)); draw(g, A, 'fog' + (i % 3), round(X), round(y - cy + 2 * sin(t * 0.009 + i))); } }); g.globalAlpha = 1; };
// dust in a bar of light: it hangs, turns over and catches it for a moment
const BARS = [[198, 220, 150, 192], [224, 246, 150, 192], [511, 527, 236, 366], [531, 547, 236, 366], [551, 567, 236, 366]];
function dust(g, cx, cy) { const t = G.tick; BARS.forEach(([a, b, y0, y1], n) => { const N = n < 2 ? 4 : 7; for (let i = 0; i < N; i++) { const u = frac(hash(i, n) + t * 0.00033 * (1 + (i % 3))), v = frac(hash(n, i + 9) + t * 0.00021 + 0.04 * sin(t * 0.007 + i)), Y = y0 + 8 + v * (y1 - y0 - 10), X = a + 2 + u * (b - a - 4) - (Y - y0) * 0.5, k = sin(t * 0.03 + i * 2.4 + n); if (k < -0.25) continue; g.globalAlpha = (k > 0.5 ? 0.85 : 0.45) * min(1, v * 6, (1 - v) * 6); const px = round(X - cx), py = round(Y - cy); box(g, MOON[k > 0.5 ? 2 : 1], px, py, 2, 1); box(g, MOON[0], px + (i & 1), py + 1, 2, 1); } }); g.globalAlpha = 1; }
const FLY = [...Array(4)].map((_, i) => ({ i: i + 3, x: 330 + i * 84, y: 318 - (i % 2) * 34 }));
export function drawTownAir(g, cx, cy) {
  const r = inTown(); if (!r || motion?.matches) { pool.room = null; return; } if (pool.room !== r) { pool.room = r; pool.P = []; pool.t = G.tick; } const air = G.art.air || {}, t = G.tick, f = FLOOR(), id = G.roomId.slice(10);
  if (id === 'lodge') { dust(g, cx, cy); return; }
  if (id === 'market') for (const [tx, k] of STALLS) { const x = tx * TILE - cx; if (x > -70 && x < G.ww + 70) STALL[k](g, x, f - 40 - cy, t); }
  if (id === 'market') { const x = 1847 - cx; if (x > -80 && x < G.ww + 80) STALL.petals(g, x, f - 96 - cy, t); }
  if (id === 'cathedral') fogs(g, [[10, 170, f - 1, 0.4]], cx, cy);
  if (id === 'gate') { fogs(g, [[150, 640, f - 1, 0.42], [330, 640, f - 14, 0.26]], cx, cy); for (const q of FLY) firefly(g, q, t, cx, cy); }
  moths(g, air.moths || [], cx, cy); leaves(g, air.leaves || [], cx, cy); pool.t = t;
}
