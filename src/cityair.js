// What moves in the air of the city's painted rooms, from the lists their painters bake beside the picture (tools/art/phobos;
// `air` and `smoke` of assets/art.json rooms[id]). Nothing here is felt by the game:
//   smoke   [x, y]            a fire basket's or a chimney's smoke, behind the walls that stand before it
//   fires   [x, y, big]       sparks off a fire; a big one throws them high, and shows in the water under it
//   moths   [x, y]            about a lamp
//   crows   [x, y, face]      a perch: the crow on it goes up when he comes near
//   ash, embers  [x0, x1]     where the open sky lets the burning quarter's ash down, and where sparks come off the ground
//   water   [x0, x1, y, d, out]  a water's face: it glints under the moon and the fires, and small ripples run on it, no lower than d px
//                             under y; out: water seen beyond the room, so it glints behind what is painted before it
//   mist    [x0, x1, y, a]    low mist, lying along y ([..., 1]: the thick air of a grave, a few broad dim banks of it, hardly moving)
//   (moths  [x, y, 1]: the brown ones of a place under the ground)
//   drips   [x, y0, y1]       water that gathers at y0, lets go, and breaks on what is under it at y1
//   pours   [x, y0, y1, w]    iron falling white from a spout at y0 into a channel at y1: it runs, and throws sparks where it lands
//   melt    [x0, x1, y]       iron lying in a channel: slow bright streaks along it, a skin that breaks, a spit now and then
//   steam   [x, y, w]         off a quenching trough, w across
//   falls   [x, y0, y1, w, dye]  water, or a dyer's waste (madder, woad, weld) or an alchemist's (liquor), falling from a spout at y0 to what it breaks in at y1
//   doves   [x, y, n, w]      n pigeons feeding on a floor or a roof at y, over w px: they go up all at once when he walks in on them
//   feathers [x0, x1, y]      where birds roost over him: feathers coming down, down to a floor at y
//   rain    [x0, x1, out, lean, heavy]  thin rain (lean: px the wind carries it for each it falls; 0.16; heavy: half as much again), down to the first floor, stair or board under the open sky, where it breaks (out: seen through
//                             the arches of a room that has a roof, so it falls behind the walls and nothing of it lands)
//   wisps   [x, y]            corpse-lights over old graves: they draw off from him, and go out if he comes up with one
//   aurora  1: the northern lights' green comes and goes in those beams (src/starair.js drawShafts)
//   beams   [x, y0, y1, w, n]  the moon coming in at a window of n lights, w across, x its middle: it falls slantwise from y0 to the
//                             floor at y1, and the dust shows as it drifts through ([..., s, ink]: how far it leans for each px it falls, 0.62 to the
//                             left; under 0 to the right; and its colour)
//   behind  as falls, but behind the masonry he walks on, not before it
//   under   as behind, but gone behind what turns there too
//   turns   [x, y, name, cols, n, every]  a wheel that turns behind it: a sheet of the lazy sky pictures (its room's sky lists it in `also`)
//   caustics  [x, y, w, h, k]  bare wall over a water that throws its light up on it (src/deepwater.js)
//   gale, beast   the storm over the outer wall (src/stormair.js)
//   wells, orrery, held, arcs, motes, glints   what the mages' wards do (src/wardair.js)
//   masque  [x, y, w, h]      a tall glass on a ballroom's wall, x its middle and y its foot: couples go by in it, waltzing, who are
//                             not in the room
//   works   what goes in the Clockwork Tower (src/clockair.js)
//   foundry  what goes in the Foundry (src/foundryair.js)
//   beasts, bars   the Menagerie's (src/beastair.js);  flora   the Conservatory's (src/leafair.js);  arms   the Armoury's (src/armsair.js)
//   glass, twink, view, flats   the Gallery of Mirrors' glasses, cut glass, camera and stage (src/glassair.js)
//   horses  [x, y]            a stable's horses, looking out over their half doors (src/townair.js)
// All of it is read off the simulation clock (only the birds and the corpse-lights remember anything). It is drawn behind everyone,
// under 200 rectangles a frame, and not at all when the system asks for less motion.
import { drawShafts } from './starair.js';
import { G } from './state.js';
import { gale, beast } from './stormair.js';
import { TILE, T } from './rooms.js';
import { tile } from './world.js';
import { ART, need, needSky, draw } from './assets.js';
import { box, halo, crow, wisp, FLAME, ASH, MOON } from './woodair.js';
import { smokes, chimneys, moths, fogs, puff, horses } from './townair.js';
import { wardAir } from './wardair.js';
import { caustics } from './deepwater.js';
// the air of a grave: broad low banks of it lying on the floor, two dim plums, each a few long steps deep
const DAMP = ['#3a2c3c', '#5e4c56'], BANK = [[-9, 0.34, 0.12, 3, 1], [-6, 0.62, -0.05, 3, 1], [-3, 0.94, 0.03, 3, 0], [0, 0.72, 0.06, 2, 0]];
function damp(g, [x0, x1, y], t, cx, cy) { const W = x1 - x0, n = max(2, round(W / 190)), p = W / n; for (let i = 0; i < n; i++) { const w = min(p * 1.1, 130 + 50 * sin(i * 2.3)), X = x0 + (i + 0.5) * p + 16 * sin(t * 0.0021 + i * 1.9); if (X + w < cx || X - w > cx + G.ww) continue; g.globalAlpha = 0.34 + 0.08 * sin(t * 0.006 + i * 2.1); for (const [dy, k, o, h, c] of BANK) { const a = max(x0, round(X + o * w - (w * k) / 2)), b = min(x1, round(X + o * w + (w * k) / 2)); if (b > a) box(g, DAMP[c], a - round(cx), round(y - cy) + dy, b - a, h); } } g.globalAlpha = 1; }

const PIGEON = [['#0a0c16', '#202a40', '#2e3c58', '#43567a'], ['#2e2632', '#8c7e78', '#bcae9c', '#e6dcc4'], ['#141a2a', '#2e3c58', '#43567a', '#bcae9c']];
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const { sin, cos, max, min, floor, round } = Math, frac = (v) => v - floor(v), hash = (a, b) => frac(sin(a * 127.1 + b * 311.7) * 43758.5453), clamp = (v, a, b) => max(a, min(b, v));
const DEEP = ['#234474', '#3d6cc0', '#74a8e8'];
const airOf = () => { const r = G.room; return r && !r.town && !motion?.matches && G.art?.air && need('townair') ? G.art.air : null; };
// (the horses stand in their stalls for everyone: they only hold still when the system asks for less motion)
const stalls = (g, cx, cy) => { const r = G.room; if (r && !r.town && G.art?.air?.horses && need('townair')) horses(g, G.art.air.horses, cx, cy); };
let birds = { room: null, L: [], D: [], W: [] };

// sparks off a fire at (x, y): each its own pace, throw and bend; they cool as they climb
function sparks(g, x0, y0, big, n, t) {
  for (let i = 0, N = big ? 7 : 2; i < N; i++) { const L = 62 + ((i * 29 + n * 13) % 47), m = floor(t / L + i * 0.37), u = frac(t / L + i * 0.37), k = hash(i + n * 7, m); if (!big && k < 0.4) continue;
    const x = round(x0 + (k - 0.5) * 9 + sin(u * 7 + k * 9) * 4 + u * u * (big ? 20 : 5)), y = round(y0 - 6 - u * (big ? 26 + k * 48 : 10 + k * 12)), h = clamp(4 - floor(u * 4.6), 0, 4); box(g, FLAME[h], x, y, i % 3 ? 1 : 2, 2); box(g, FLAME[max(0, h - 1)], x + (i & 1 ? 1 : -1), y + 1, 1, 1); }
}
// ash coming down: it slides from side to side and never lands where he walks (it is far too light to see lie)
function ash(g, [x0, x1, foot = 1e9], t, cx, cy) {
  const W = G.ww + 60, H = G.wh + 20; for (let i = 0; i < 14; i++) { const v = 0.22 + (i % 5) * 0.035, x = round(((((hash(i, 3) * 2048 + t * 0.14 + sin(t * 0.02 + i * 2) * 14 - cx) % W) + W) % W) - 30), y = round(((((hash(i, 8) * 2048 + t * v - cy) % H) + H) % H) - 10), X = x + cx;
    if (X < x0 || X > x1 || y + cy >= foot || tile(X, y + cy) === T.SOLID) continue; const s = i & 1; g.globalAlpha = 0.85; box(g, ASH[3 + s], x - s, y, 3, 1); box(g, ASH[2], x + 1 - s * 2, y + 1, 2, 1); } g.globalAlpha = 1;
}
function embers(g, [x0, x1, y0], t, cx, cy) {
  for (let x = x0 + 30, i = 0; x < x1; x += 74 + floor(hash(i, 2) * 40), i++) { const L = 260 + (i * 37) % 120, m = floor(t / L + hash(i, 5)), u = frac(t / L + hash(i, 5)), X = round(x + hash(i, m) * 50 + sin(u * 9 + i) * 9 + u * 26 - cx), Y = round(y0 - 3 - u * (90 + hash(m, i) * 90) - cy); if (X < -6 || X > G.ww + 6) continue;
    const h = clamp(3 - floor(u * 4) - ((((t + i * 9) >> 3) % 5) === 0 ? 1 : 0), 0, 3); if (h > 1) halo(g, FLAME[1], X, Y, 4, 0.18); box(g, FLAME[h], X, Y, 2, 2); if (h) box(g, FLAME[h - 1], X + (sin(u * 9 + i) > 0 ? -1 : 1), Y + 2, 2, 1); }
}
// light broken on the water: a short bright run close in under what shines over it, then loose strokes further and further
// apart, no two of a length, each lying where its own swell has carried it, some split, some gone dark for a while
function glitter(g, x, y, R, w, n, t, x0, x1, sd, deep = 99) {
  for (let j = 0, d = 1; j < n; j++) { const q = hash(j, sd), s = t * (0.016 + q * 0.014) + q * 40, on = sin(s) + 0.75 - j * 0.07; if (j) d += 1 + floor(hash(sd, j) * 2.4 + j * 0.32); if (d >= deep) return; if (on < 0) continue;
    const bw = max(2, w * (j < 2 ? 1 - j * 0.2 : 0.28 + hash(j, sd + 5) * 0.62) * min(1, 0.45 + on)), bx = x - bw / 2 + (hash(j, sd + 9) - 0.5) * j * 1.9 + sin(s * 1.7) * (1 + j * 0.3), c = R[min(R.length - 1, floor((j * R.length) / n))], put = (p, l) => { const a = round(max(x0, p)), b = round(min(x1, p + l)); if (b > a) box(g, c, a, y + d, b - a, 1); };
    if (j > 1 && q > 0.55 && bw > 6) { put(bx, bw * 0.4); put(bx + bw * 0.4 + 2 + q * 2, bw * 0.45); } else put(bx, bw); }
}
function water(g, [x0, x1, y, deep = 99], fires, t, cx, cy) {
  const a = x0 - cx, b = x1 - cx, Y = y - cy; if (b < 0 || a > G.ww || Y > G.wh) return; g.globalAlpha = 0.8;
  for (const [fx, , big] of fires) if (big && fx > x0 - 8 && fx < x1 + 8) glitter(g, fx - cx, Y, [FLAME[2], FLAME[1], FLAME[1], FLAME[0]], 12, 9, t + fx, a, b, fx % 97, deep);
  if (G.moonSX != null && G.moonSX > a - 10 && G.moonSX < b + 10) glitter(g, G.moonSX, Y, [MOON[2], MOON[1], MOON[0], DEEP[1]], 19, 11, t, a, b, 3, deep);
  for (let i = 0, n = max(1, round((x1 - x0) / 60)); i < n; i++) { const L = 210 + (i * 41) % 90, m = floor(t / L + i * 0.31), u = frac(t / L + i * 0.31), w = 5 + hash(i, m) * 12, x = clamp(a + hash(m, i + 4) * (x1 - x0) + u * 9, a, b - w), q = sin(u * 3.14); if (q < 0.25) continue; box(g, DEEP[q > 0.75 ? 1 : 0], round(x), Y + 1 + floor(hash(i, m + 2) * min(9, deep - 1)), round(w * q), 1); }
  g.globalAlpha = 1;
}
// (a drop breaks on the first thing under it, a stair or a ledge, whatever the painter said)
const lands = new WeakMap(), landing = (q) => { let y = lands.get(q); if (y === undefined) { const [x, y0, y1] = q; y = y1; for (let v = y0 + 6; v < y1; v++) { const k = tile(x, v); if (!k) continue; const a = x % TILE, b = v % TILE; if (k === T.UP ? b < TILE - 1 - a : k === T.DOWN ? b < a : false) continue; y = v; break; } lands.set(q, y); } return y; };
function drip(g, q, n, t, cx, cy) {
  const [x0, y0] = q, y1 = landing(q), X = x0 - cx, Y = y0 - cy, B = y1 - cy; if (X < -8 || X > G.ww + 8 || B < -8 || Y > G.wh) return; const L = 150 + (n * 47) % 110, u = (t + n * 61) % L, F0 = L * 0.45, d = u - F0, y = Y + d * d * 0.09;
  if (d < 0) { const h = 1 + floor((u / F0) * 2.9); box(g, DEEP[1], X, Y, 2, h); if (h > 1) box(g, DEEP[2], X, Y + h - 1, 1, 1); }
  else if (y < B - 2) { box(g, DEEP[1], X, round(y) - 3, 1, 3); box(g, DEEP[2], X, round(y), 1, 2); }
  else { const s = d - Math.sqrt((B - 2 - Y) / 0.09); if (s > 13) return; const r = 1 + floor(s / 3), h = round(3 * sin(min(1, s / 11) * 3.14)); for (const q of [-1, 1]) box(g, DEEP[s < 7 ? 2 : 1], X + q * r * 2, B - 1 - h, 1, 1); if (s < 9) box(g, DEEP[1], X - r, B - 1, r * 2 + 1, 1); }
}
function pour(g, [x0, y0, y1, w], n, t, cx, cy) {
  const X = round(x0 - cx), Y = y0 - cy, B = y1 - cy; if (X < -40 || X > G.ww + 40 || B < -20 || Y > G.wh) return; halo(g, FLAME[2], X, B - 2, 22 + round(sin(t * 0.21 + n) * 2), 0.2); halo(g, FLAME[3], X, B - 2, 10, 0.24);
  for (let i = 0, H = y1 - y0; i < 7; i++) { const v = ((t * (2.6 + (i % 3) * 0.35) + i * H * 0.143 + i * i * 5) % H), l = 5 + (i * 5) % 9, a = round(max(0, v - l)), k = ((i * 7) % max(2, w - 1)) - (w >> 1); box(g, FLAME[i % 3 ? 4 : 2], X + k, round(Y + a), 1, round(v - a)); }   // (the stream itself is painted: this is what runs down it)
  for (let i = 0; i < 9; i++) { const L = 22 + (i * 5) % 15, m = floor((t + i * 7) / L), u = ((t + i * 7) % L) / L, s = i & 1 ? 1 : -1, k = hash(i + n * 5, m), d = u * L, x = round(X + s * (3 + d * (0.35 + k * 0.95))), y = round(B - d * (1.5 + k * 1.6) + d * d * 0.085); if (y > B + 1) continue; const c = u < 0.3 ? 4 : u < 0.55 ? 3 : u < 0.8 ? 2 : 1; box(g, FLAME[c], x, y, 2, 1); box(g, FLAME[max(0, c - 1)], x - s, y + 1, 1, 1); }
}
function melt(g, [x0, x1, y], n, t, cx, cy) {
  const a = x0 - cx, b = x1 - cx, Y = y - cy, W = x1 - x0; if (b < 0 || a > G.ww || Y < -30 || Y > G.wh + 4) return;
  for (let i = 0, N = min(14, max(3, round(W / 34))); i < N; i++) { const L = 300 + (i * 67) % 160, u = frac(t / L + i * 0.37), x = a + 2 + frac(hash(i, n + 2) + u * 0.12) * (W - 26), l = round((8 + hash(i, 5) * 14) * sin(u * 3.14)); if (l > 3) box(g, FLAME[i % 3 === 0 ? 4 : i % 3 === 1 ? 3 : 1], round(x), round(Y + 1 + ((i * 3) % 6)), l, 1); }
  for (let i = 0; i < 2; i++) { const L = 130 + i * 53, m = floor(t / L + i * 0.5), d = t % L, k = hash(m, i + n), X = round(a + 8 + k * (W - 16)); if (d < 16) { const y1 = round(Y - 1 - 5 * sin((d / 16) * 3.14)); box(g, FLAME[4], X, y1, 2, 2); box(g, FLAME[2], X, y1 + 2, 2, 1); } }
}
function steam(g, [x0, y0, w], n, t, cx, cy) {
  const X = x0 - cx, Y = y0 - cy; if (X < -w || X > G.ww + w || Y < -8 || Y > G.wh + 60) return;
  for (let i = 0, N = 2 + round(w / 16); i < N; i++) { const L = 170 + (i * 41) % 80, q = t / L + hash(i, n + 3), m = floor(q), u = frac(q), k = hash(m, i + n * 3); g.globalAlpha = u < 0.2 ? 0.3 : u < 0.6 ? 0.36 : u < 0.8 ? 0.22 : 0.11; puff(g, round(2 + u * (4 + k * 5)), ((m % 3) + 3) % 3, round(X + (k - 0.5) * w + sin(u * 5 + k * 9) * 5), round(Y + 2 - u * (26 + k * 34))); } g.globalAlpha = 1;
}
// the dancers in the glass: they go across it turning, a slow three to the bar, and nobody stands before it
function masque(g, [x0, y0, w, h], n, t, cx, cy) {   // (tools/art/waltz.mjs: three couples, each at the eight points of a turn)
  const X = x0 - cx, Y = y0 - cy; if (X < -w || X > G.ww + w || Y < 0 || Y > G.wh + h) return; g.save(); g.beginPath(); g.rect(round(X - w / 2 + 2), round(Y - h * 0.7), w - 4, round(h * 0.7) - 3); g.clip();
  for (const i of [1, 0]) { const L = 460 + i * 170 + n * 23, q = t / L + hash(i, n + 1), m = floor(q), u = q - m, k = hash(m, i + n * 5); if (k > 0.8) continue; const d = k > 0.4 ? 1 : -1, turn = floor(t / 9 + i * 3 + n) & 7;
    draw(g, 'townair', `waltz_${floor(hash(m, n + i + 3) * 3)}_${d > 0 ? turn : 7 - turn}`, round(X + d * (u - 0.5) * (w + 84)), round(Y - 5 - i * 7 - (turn & 1))); }
  g.restore();
}
// a pigeon: standing, pecking, its wings up, its wings down (runs of [x, y, length, shade], facing right)
const POSE = [['.....bb......', '....cbbb.....', '....ccbba....', 'aaccddcb.....', 'aaacdddcc....', '....cccc.....', '.....a.a.....'], ['.............', '...bbbb......', 'aaccddcb.....', 'aaacdddcb....', '....ccccbb...', '....a.a.bbb..', '.........ba..'], ['.....dd......', '....cddd.....', '.....ccd.....', 'aabccccbb....', 'aaabbccbba...', '....bbb......', '.............'], ['.............', 'aabbbbbbb....', 'aaabccccbba..', '....bccc.....', '.....cdd.....', '......dd.....', '.............']].map((P) => P.flatMap((s, y) => [...s.matchAll(/([a-d])\1*/g)].map((m) => [m.index - 6, y - 7, m[0].length, 'abcd'.indexOf(m[1])])));
// (each is one small picture, made the first time it is wanted: twenty-four of 14 x 7, and that is all there can be)
const BIRD = new Map(), pigeon = (g, pose, k, x, y, d) => { const q = pose * 6 + (k % 3) * 2 + (d > 0 ? 1 : 0); let c = BIRD.get(q);
  if (!c) { c = document.createElement('canvas'); c.width = 14; c.height = 7; const o = c.getContext('2d'); for (const [a, b, l, s] of POSE[pose]) box(o, PIGEON[k % 3][s], 7 + (d > 0 ? a : -a - l), 7 + b, l, 1); BIRD.set(q, c); } g.drawImage(c, x - 7, y - 7); };
function doves(g, f, t, cx, cy) {
  const p = G.player, away = Math.abs(p.x - f.x), X = f.x - cx, Y = f.y - cy, seen = X > -f.w / 2 - 14 && X < G.ww + f.w / 2 + 14 && Y > -20 && Y < G.wh + 20;
  if (f.t < 0 && away < f.w / 2 + 46 && p.y > f.y - 70 && p.y < f.y + 20 && t >= (G.graceT || 0)) { f.t = t; f.go = f.x > p.x ? 1 : -1; }
  if (f.t >= 0 && !seen && away > 260) f.t = -1;   // (they come down again behind his back)
  if (!seen && f.t < 0) return;
  for (let i = 0; i < f.n; i++) { const k = hash(i, f.x), q = hash(i + 3, f.x), L = 150 + floor(k * 90), m = floor(t / L + k), u = frac(t / L + k), at = (j) => (hash(j, i + f.x) - 0.5) * 16, st = clamp(u * 5, 0, 1), x0 = f.x + ((i + 0.5) / f.n - 0.5) * f.w + at(m - 1) + (at(m) - at(m - 1)) * st, d = at(m) > at(m - 1) ? 1 : -1;
    if (f.t < 0) { pigeon(g, u > 0.32 && u < 0.86 && ((t + i * 17) >> 3) % 5 < 3 ? 1 : 0, i + (f.x & 1), round(x0 - cx), Y - (st < 1 && ((t >> 2) & 1) ? 1 : 0), d); continue; }
    const a = t - f.t - floor(q * 13), s = i % 4 === 3 ? -f.go : f.go; if (a < 0) { pigeon(g, 0, i + (f.x & 1), round(x0 - cx), Y, d); continue; } const x = round(x0 + s * (a * (0.7 + k * 0.7) + a * a * 0.006) - cx), y = round(Y - a * (1.1 + q * 0.6) - a * a * 0.006 + 2 * sin(a * 0.4 + i)); if (y > -10 && a < 260 && tile(x + cx, y + cy) !== T.SOLID) pigeon(g, a >> 2 & 1 ? 3 : 2, i + (f.x & 1), x, y, s); }
}
// a feather coming down: it slides out to one side, stalls, tips over and slides back
function feathers(g, [x0, x1, foot = 1e9], t, cx, cy) {
  const W = G.ww + 60, H = G.wh + 20; for (let i = 0; i < 7; i++) { const a = t * (0.021 + (i % 3) * 0.003) + i * 2.1, v = 0.24 + (i % 4) * 0.04, X = round(((((hash(i, 13) * 2048 + sin(a) * 17 - cx) % W) + W) % W) - 30), Y = round(((((hash(i, 18) * 2048 + t * v - Math.abs(cos(a)) * 5 - cy) % H) + H) % H) - 10), wx = X + cx;
    if (wx < x0 || wx > x1 || Y + cy >= foot - 3 || tile(wx, Y + cy) === T.SOLID) continue; const s = cos(a) > 0 ? 1 : -1, P = PIGEON[i % 3 === 1 ? 0 : 1], flat = Math.abs(cos(a)) < 0.35; box(g, P[3], X - 2, Y, flat ? 5 : 3, 1); if (!flat) box(g, P[2], X + (s > 0 ? 1 : -4), Y + 1, 2, 1); box(g, P[1], X + (s > 0 ? -3 : 2), Y + (flat ? 0 : -1), 1, 1); }
}
// rain: near drops that break where they land, and fainter ones farther off that do not. What each column of the room gets wet
// at is looked up once
const wet = { room: null, y: null }, RAIN = ['#5d6c88', '#43567a', '#2e3c58', '#93a3b8'];
function rain(g, [x0, x1, out, lean = 0.16, heavy], t, cx, cy) {
  const r = G.room; if (wet.room !== r) { wet.room = r; wet.y = new Int16Array(r.w); for (let i = 0; i < r.w; i++) { let j = 2; while (j < r.h && !tile(i * TILE + 8, j * TILE + 8)) j++; wet.y[i] = j * TILE; } }
  const W = G.ww + 70, H = G.wh + 60; for (let i = 0; i < (heavy ? 78 : 48); i++) { const far = i > (heavy ? 43 : 27), v = far ? 5.2 : 7 + (i % 4) * 0.6, q = (hash(i, 5) * H + t * v) / H, m = floor(q), y = frac(q) * H - 12, X = round(hash(i, m) * (W + H * (lean - 0.16)) - y * lean), wx = X + cx; if (wx < x0 || wx > x1) continue;
    const Y = round(y), foot = out ? 1e9 : wet.y[clamp(floor(wx / TILE), 0, r.w - 1)] - cy, d = Y - foot; if (far) { if (d < -30) { g.globalAlpha = 0.55; if (lean > 0.3) { box(g, RAIN[2], X + 1, Y, 1, 3); box(g, RAIN[2], X, Y + 3, 1, 3); } else box(g, RAIN[2], X, Y, 1, 5); } continue; }
    if (d < 0) { g.globalAlpha = 0.6; box(g, RAIN[1], X + (lean > 0.3 ? 2 : 1), Y - 5, 1, 5); g.globalAlpha = 0.8; box(g, RAIN[0], X, Y, 1, min(5, -d)); if (heavy) { g.globalAlpha = 0.45; box(g, RAIN[1], X + (lean > 0.3 ? 4 : 2), Y - 9, 1, 4); } } else if (d < v * 5) { const k = floor(d / v); g.globalAlpha = k > 3 ? 0.4 : 0.75; if (k < 1) box(g, RAIN[3], X - 1, foot - 2, 3, 1); else { box(g, RAIN[0], X - 1 - k, foot - 1 - min(k, 5 - k), 2, 1); box(g, RAIN[0], X + k, foot - 1 - min(k, 5 - k), 2, 1); } } } g.globalAlpha = 1;
}
// a fall: out over its lip, drawing in as it drops and coming apart low down, each in its own place; what it throws up where it lands. A broad one hangs
// painted in the room (its last word 1: sheet in tools/art/phobos/dyeworks.mjs), and only what moves in it is laid here
const FALL = { spring: ['#1e3c6a', '#2e6c94', '#5296b4', '#cceeee'], deep: ['#122a52', '#1e3c6a', '#2e6c94', '#5296b4'], liquor: ['#17482e', '#2a6a34', '#4c923c', '#8cbc4c'], water: ['#152850', '#234474', '#3d6cc0', '#74a8e8'], madder: ['#5c2220', '#8e3e26', '#c26a3a', '#eea468'], woad: ['#141a52', '#1e2e88', '#2c4cb6', '#94b8f2'], weld: ['#52280c', '#7e4414', '#cc8e34', '#ecbe62'], lime: ['#544248', '#74625e', '#988676', '#e2dccc'], slate: ['#1c224e', '#38467c', '#4f6094', '#b9c4d6'] };
// a sheet of falling water that runs on into itself: streaks as long as it falls fast, ragged at its sides; torn: come apart, so what is behind shows
// through it. A few small pictures, painted when they are first met, no more than a dozen kept, and none once he has left the room
const SHEETS = new Map(); let sheetsOf = null;
// (let go when the room changes, and when the browser has dropped what was painted: enterRoom and repaintAll in src/world.js)
export const dropSheets = () => { SHEETS.clear(); sheetsOf = null; };
function sheetOf(k, w, n, torn) { if (sheetsOf !== G.room) { SHEETS.clear(); sheetsOf = G.room; } const id = `${k} ${w} ${n % 3} ${torn}`; let s = SHEETS.get(id); if (s) return s; if (SHEETS.size > 15) SHEETS.delete(SHEETS.keys().next().value);
  const H = 144, W = w + (w > 12 ? 10 : 4), c = document.createElement('canvas'), g = c.getContext('2d'), R = FALL[k] || FALL.water, ease = (v) => v * v * (3 - 2 * v), sd = (n % 3) * 31 + torn * 7; c.width = W; c.height = H;
  const at = (x, y, sx, m, q) => { const a = x / sx, b = (y / H) * m, i = floor(a), j = floor(b), u = ease(a - i), v = ease(b - j), h = (p, l) => hash(p + q * 13 + sd, (l % m) + 5); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = (x + 0.5 - W / 2) / (w / 2), e = torn ? 0.86 + 0.5 * at(u < 0 ? 1 : 40, y, 9, 11, 2) : 0.8 + 0.26 * at(u < 0 ? 1 : 40, y, 9, 13, 3); if (Math.abs(u) > e || (torn && at(x, y, 2.6, 7, 4) > (w > 12 ? 0.57 : 0.74))) continue;
    const v = at(x, y, 1.7, 5, 5) * 0.62 + at(x, y, 4.4, 9, 6) * 0.38 + (0.5 - Math.abs(u)) * 0.08; g.fillStyle = R[v < 0.36 ? 0 : v < 0.6 ? 1 : v < 0.77 ? 2 : 3]; g.fillRect(x, y, 1, 1); }
  s = [c, W, H]; SHEETS.set(id, s); return s; }
function fall(g, [x0, y0, y1, w, k, laid], n, t, cx, cy) {
  const X = round(x0 - w / 2 - cx), Y = y0 - cy, h = y1 - y0, R = FALL[k] || FALL.water; if (X < -30 || X > G.ww + 30 || Y > G.wh || Y + h < -10) return;
  if (laid === 1) { for (let i = 0, N = min(22, max(4, floor((h * w) / 420))); i < N; i++) { const v = 2.4 + hash(i, n) * 1.2, L = 9 + floor(hash(n, i) * 16), y = round((hash(i, 7) * h + t * v) % (h + L)) - L, a = max(3, y), b = min(h, y + L), q = i % 4; if (b > a) box(g, R[q === 0 ? 3 : q === 3 ? 0 : 2], X + 2 + floor(hash(i, n + 3) * (w - 4)), Y + a, q === 3 ? 2 : 1, b - a); }
    for (let i = 0; i < 6; i++) { const e = i & 1, v = 2.8 + hash(i, n, 5), y = round((hash(i, 8) * h + t * v) % h), d = round((y / h) * (1 + 3 * hash(i, n, 6))); if (y > h * 0.3) box(g, R[1 + e], e ? X + w + d - 2 : X - d, Y + y, e ? 1 : 2, min(5, h - y)); } }
  // free water: a sheet painted once and let run (sheetOf), whole at its head and torn lower down, each strip of it giving out
  // at a height of its own. laid 2: out between the bars of a drain, over its rim
  else { const bars = laid === 2, [A, W, H] = sheetOf(k, w, n, 0), [B] = sheetOf(k, w, n, 1), o = floor(t * 2.4), x = round(X + w / 2 - W / 2), top = bars ? 7 : 0;
    const strip = (img, a, b, sx, sw) => { for (let y = a; y < b;) { const v = (((y - o) % H) + H) % H, L = min(b - y, H - v); g.drawImage(img, sx, v, sw, L, x + sx, round(Y) + y, sw, L); y += L; } };
    if (bars) for (const d of [-8, 0, 8]) { box(g, R[0], round(x0 - cx) + d - 3, Y + 1, 6, 7); box(g, R[1], round(x0 - cx) + d - 3 + (d < 0 ? 1 : 0), Y + 1, 5, 1); }
    strip(B, top, round(h) - 1, 0, W); for (let c = 0; c < W; c += 3) strip(A, top, round(h * (0.34 + 0.3 * hash(c, n) + 0.05 * sin(t * 0.09 + c))), c, min(3, W - c));
    box(g, R[2], X + 1, Y + top, w - 2, 1); box(g, R[3], X + 2 + (w >> 3), Y + top - (bars ? 0 : 1), max(2, (w >> 1) - 2), 1); }
  const s = (t >> 2) % 3; if (laid !== 1) { const M = w > 12 ? 5 : 3, sp = w / 2 + (w > 12 ? 7 : 4); for (let i = 0; i < M; i++) { const k = hash(i, (t >> 2) + i * 3 + n), u = ((i + 0.5) / M) * 2 - 1 + (k - 0.5) * 0.2, x = round(X + w / 2 + u * sp), W = 5 + floor(k * 4), H = 1 + round((1 - u * u) * (1.4 + w * 0.09) * (0.6 + k * 0.6)); box(g, R[2], x - (W >> 1), Y + h - 1, W, 2); if (H > 1) box(g, R[2], x - (W >> 1) + 1, Y + h - H, W - 2, H); box(g, R[3], x - (W >> 1) + 2, Y + h - H - 1, max(1, W - 4), 1 + (k > 0.6 ? 1 : 0)); }
    for (let i = 0; i < 2; i++) { const p = frac(t / 40 + i / 2), d = round(w * 0.5 + 3 + p * 15), c = R[p < 0.5 ? 2 : 1], L = 5 - floor(p * 3); box(g, c, round(X + w / 2 - d), Y + h - 1, L, 1); box(g, c, round(X + w / 2 + d - L), Y + h - 1, L, 1); } }
  const wet = laid === 1; for (let i = 0, N = wet ? (w > 90 ? 18 : 9) : 4; i < N; i++) { const u = frac(t / 26 + i * 0.27 + n * 0.4), d = wet ? (hash(i, n, 9) - 0.5) * w * 1.1 + (i & 1 ? 1 : -1) * u * 7 : (i & 1 ? 1 : -1) * (2 + u * (5 + i * 2)); box(g, R[3 - (u > 0.6 ? 1 : 0)], round(X + w / 2 + d), round(Y + h - (wet ? 5 : 2) - sin(u * 3.14) * (5 + (i % 5))), wet && u < 0.4 ? 2 : 1, 2); }
}
// behind the walls and the ground (src/main.js render)
// what lies behind the room's own walls
export function drawCitySky(g, cx, cy) { const A = airOf(); if (A && (A.rain || A.water || A.beast)) { g.save(); for (const b of A.beast || []) beast(g, b, G.tick, cy); for (const s of A.rain || []) if (s[2]) rain(g, s, G.tick, cx, cy); for (const w of A.water || []) if (w[4]) water(g, w, [], G.tick, cx, cy); g.restore(); } }
// what turns behind a wall: a sheet of pictures `cols` across, `n` in all, one every `every` ticks
function turns(g, [x, y, name, cols, n, every], cx, cy) { const s = ART.sky[name]; if (!s) { needSky(name); return; } const w = s.w / cols, h = s.h / (n / cols), X = round(x - w / 2 - cx), Y = round(y - h / 2 - cy); if (X > G.ww || X + w < 0 || Y > G.wh || Y + h < 0) return; const k = motion?.matches ? 0 : floor(G.tick / every) % n; g.drawImage(s.img, (k % cols) * w, floor(k / cols) * h, w, h, X, Y, w, h); }
// (asked for less motion, what falls hangs still: a river god is never left dry)
const held = () => (motion?.matches && G.room && !G.room.town && G.art?.air ? G.art.air : null), pourAll = (g, L, t, cx, cy) => (L || []).forEach((f, n) => { if (t || f[5] !== 1) fall(g, f, n, t, cx, cy); });
export function drawCityFar(g, cx, cy) { const A = airOf(), H = A || held(), t = A ? G.tick : 0; if (H) pourAll(g, H.under, t, cx, cy); for (const q of G.art?.air?.turns || []) turns(g, q, cx, cy); if (H) pourAll(g, H.behind, t, cx, cy); if (A && G.art.smoke) { g.save(); chimneys(g, smokes(G.art), cx, cy); g.restore(); } }
// over them, behind everyone
// moonlight from a window: each light's own shaft, in three steps, painted once for all the windows of a room that are alike
const shafts = new Map();   // (three sizes of window at most are kept)
function shaftPic(w, h, n, s = 0.62, ink = '#8db8f0') { const k = w + ',' + h + ',' + n + ',' + s + ink; if (shafts.has(k)) return shafts.get(k); const old = shafts.size > 2 ? shafts.keys().next().value : null, c = shafts.get(old) || document.createElement('canvas'), off = round(h * Math.abs(s)), p = w / n, q = s < 0 ? 0 : off; c.width = w + off; c.height = h; const g = c.getContext('2d'); g.fillStyle = ink;
  for (let y = 0; y < h; y++) { const u = y / h; g.globalAlpha = u < 0.16 ? 0.05 : u < 0.4 ? 0.09 : u < 0.8 ? 0.12 : 0.09; for (let i = 0; i < n; i++) g.fillRect(round(q - y * s + (i + 0.5) * p - p * 0.36), y, round(p * 0.72), 1); } shafts.delete(old); shafts.set(k, c); return c; }
function beams(g, [x, y0, y1, w, n, s = 0.62, ink], m, t, cx, cy) { const h = y1 - y0, off = round(h * Math.abs(s)), X = round(x - w / 2 - (s < 0 ? 0 : off) - cx), Y = round(y0 - cy); if (X > G.ww || X + w + off < 0 || Y > G.wh || Y + h < 0) return; g.drawImage(shaftPic(w, h, n, s, ink), X, Y);
  for (let i = 0; i < 7; i++) { const L = 520 + ((i * 83 + m * 31) % 240), u = frac(t / L + hash(i, m)), k = floor(t / L + hash(i, m)), b = i % n, py = u * h, px = (s < 0 ? 0 : off) - py * s + (b + 0.5) * (w / n) + (hash(i, k) - 0.5) * (w / n) * 0.6 + sin(t * 0.013 + i * 2.1) * 4; g.globalAlpha = 0.75 * min(1, u * 6, (1 - u) * 6); box(g, i & 1 ? (ink ? '#ffe2b0' : '#c2e2ff') : ink || '#74a8e8', X + round(px), Y + round(py), 2, 1); box(g, ink || '#74a8e8', X + round(px) + (i & 1), Y + round(py) + 1, 1, 1); } g.globalAlpha = 1; }
export function drawCityAir(g, cx, cy) {
  stalls(g, cx, cy);
  const A = airOf(); if (!A) { birds.room = null; const H = held(); if (H) pourAll(g, H.falls, 0, cx, cy); return; } const t = G.tick; if (birds.room !== G.room) birds = { room: G.room, L: (A.crows || []).map(([x, y, d]) => ({ x, y, d: d || 1, t: -1 })), D: (A.doves || []).map(([x, y, n, w]) => ({ x, y, n, w, t: -1 })), W: (A.wisps || []).map(([x, y], i) => ({ x, y, i, off: 0, on: 1 })) };
  caustics(g, A.caustics, cx, cy); g.save(); for (const w of A.water || []) if (!w[4]) water(g, w, A.fires || [], t, cx, cy);
  for (const m of A.mist || []) { if (m[4]) { damp(g, m, t, cx, cy); continue; } g.save(); g.beginPath(); g.rect(m[0] - cx, 0, m[1] - m[0], G.wh); g.clip(); const w = m[1] - m[0], e = w >= 330 ? 152 : min(80, w / 4); fogs(g, [[m[0] + e, m[1] - e, m[2], m[3]]], cx, cy); g.restore(); }   // (mist keeps to its water, and is gone before its banks)
  (A.beams || []).forEach((q, n) => beams(g, q, n, t, cx, cy)); if (A.aurora && A.beams) drawShafts(g, A.beams, t, cx, cy, A.aurora > 1 ? A.aurora : 0); (A.drips || []).forEach((q, n) => drip(g, q, n, t, cx, cy)); (A.melt || []).forEach((q, n) => melt(g, q, n, t, cx, cy)); (A.pours || []).forEach((q, n) => pour(g, q, n, t, cx, cy)); (A.steam || []).forEach((q, n) => steam(g, q, n, t, cx, cy)); (A.masque || []).forEach((q, n) => masque(g, q, n, t, cx, cy)); (A.falls || []).forEach((q, n) => fall(g, q, n, t, cx, cy));
  (A.fires || []).forEach(([x, y, big], n) => { const X = x - cx, Y = y - cy; if (X > -40 && X < G.ww + 40 && Y > -10 && Y < G.wh + 90) sparks(g, X, Y, big, n, t); });
  if (A.moths) moths(g, A.moths, cx, cy); for (const s of A.embers || []) embers(g, s, t, cx, cy); for (const s of A.ash || []) ash(g, s, t, cx, cy);
  for (const s of A.feathers || []) feathers(g, s, t, cx, cy); for (const s of A.rain || []) if (!s[2]) rain(g, s, t, cx, cy); for (const s of A.gale || []) gale(g, s, t, cx, cy); for (const w of birds.W) wisp(g, w, t, cx, cy); for (const c of birds.L) crow(g, c, t, cx, cy); for (const f of birds.D) doves(g, f, t, cx, cy); wardAir(g, A, t, cx, cy); g.restore();
}
