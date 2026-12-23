// What the storm does over the Outer Ramparts (src/areas/ramparts.js), from the lists their painter bakes beside the picture
// (`air` of assets/art.json rooms[id]; src/cityair.js calls these):
//   gale    [x0, x1, y0, y1]   the wind over the wall: spray torn along it in long low streaks, a scrap of ash or a leaf now and then
//   beast   [y, every, side]   far out over the city the wyvern goes by, its wings beating, every so many ticks (side 1: from the west)
// Read off the simulation clock, nothing remembered; under 40 rectangles (90 while a gust drives the rain over in sheets), and none of it when the system asks for less motion (cityair).
import { G } from './state.js';
import { TILE, T } from './rooms.js';
const { sin, floor, round, min } = Math, frac = (v) => v - floor(v), hash = (a, b = 0) => frac(sin(a * 127.1 + b * 311.7) * 43758.5453);
const SPRAY = ['#93a3b8', '#5d6c88', '#43567a'], SCRAP = ['#50362c', '#2e3c58', '#7a4a26'];
const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
// a gust comes over in every six seconds or so: how hard it blows now, 0 to 1
const gust = (t) => { const u = frac(t / 380); return 0.35 + 0.65 * (u < 0.3 ? sin((u / 0.3) * Math.PI) : 0) * (0.6 + 0.4 * hash(floor(t / 380), 5)); };
export function gale(g, [x0, x1, y0, y1], t, cx, cy) { const r0 = G.room;
  // the rain in sheets, while it gusts: three curtains of it going over, long and thin and slanting with the wind
  { const k = gust(t); if (k > 0.6) for (let s = 0; s < 3; s++) { const S = G.ww + 260, u = (hash(s, 9) * S + t * (9 + s * 1.7)) % S; for (let i = 0; i < 9; i++) { const y = floor((hash(i, s) * 420 + t * 11) % (G.wh + 40)) - 20, x = round(G.ww + 120 - u + hash(i, s + 4) * 90 - y * 0.42), X = x + cx; if (X < x0 || X > x1 || y + cy < y0 - 40 || y + cy > y1) continue; if (r0.at && r0.at(floor(X / TILE), floor((y + cy) / TILE)) === T.SOLID) continue; g.globalAlpha = (k - 0.5) * 0.7; box(g, SPRAY[1], x, y, 1, 7); box(g, SPRAY[2], x - 3, y + 7, 1, 7); } } g.globalAlpha = 1; }
  const W = G.ww + 160, k = gust(t), n = k > 0.5 ? 14 : 8, r = G.room; for (let i = 0; i < n; i++) {
    const v = 5.4 + hash(i, 2) * 3, q = hash(i, 1) + (t * v) / W, m = floor(q), X = round(W - frac(q) * W) - 80, Y = round(y0 + hash(i, m) * (y1 - y0) + sin(t * 0.03 + i) * 4 - cy), wx = X + cx; if (wx < x0 || wx > x1 || Y < 0 || Y > G.wh || (r.at && r.at(floor(wx / TILE), floor((Y + cy) / TILE)) === T.SOLID)) continue;
    const L = 9 + floor(hash(m, i) * 14 * k); if (i % 5 === 4) { const f = (t + i * 7) & 7; box(g, SCRAP[i % 3], X, Y, f < 4 ? 4 : 2, f < 4 ? 1 : 2); box(g, SCRAP[i % 3], X + 1, Y + (f < 2 ? -1 : 1), 2, 1); continue; }
    g.globalAlpha = 0.22 + 0.3 * k; box(g, SPRAY[2], X + 4, Y + 1, L, 1); box(g, SPRAY[i % 2], X, Y, L - 3, 1); } g.globalAlpha = 1;
}
// the wyvern far off, by hand, four beats of its wings; facing west (# its body, o what the moon has of it)
const BEAST = [
  ['...................##...............', '..................###o..............', '.................####o..............', '................#####...............', '...............######...............', '....##........######................', '...####.....########................', '..o###################..............', '.....################################', '..............########......####....', '................###.................'],
  ['....................................', '................#######.............', '..............##########o...........', '.............####..#####............', '....##......###..######.............', '...####.....#########...............', '..o###################..............', '.....################################', '..............########......####....', '................###.................', '....................................'],
  ['....................................', '....................................', '....................................', '....##..............................', '...####.....########................', '..o###################..............', '.....################################', '..............#########.....####....', '...............#########............', '................###..####...........', '.................##....o............'],
  ['....................................', '....................................', '....##..............................', '...####.....########................', '..o###################..............', '.....################################', '..............#########.....####....', '..............########..............', '.............#######................', '.............#####..................', '.............##o....................'],
];
const INK = '#0b0a14', RIM = '#4f6094';
export function beast(g, [y, every = 1500, side = 0], t, cy) {
  const n = floor(t / every), u = (t % every) / 560; if (u > 1) return; const d = side ^ (n & 1) ? 1 : -1, W = G.ww + 100, X = round(d > 0 ? -60 + u * W : G.ww + 40 - u * W), Y = round(y - (cy - (G.rh - G.wh)) * 0.05 + sin(u * 5 + n) * 14), glide = frac(u * 3.2 + hash(n, 3)) > 0.62, F = BEAST[glide ? 1 : [0, 1, 2, 3, 2, 1][floor(t / 7) % 6]];
  for (let j = 0; j < F.length; j++) { const R = F[j]; let i = 0; while (i < R.length) { const c = R[i]; if (c === '.') { i++; continue; } let e = i; while (R[e] === c) e++; box(g, c === 'o' ? RIM : INK, d < 0 ? X + i : X + 36 - e, Y + j, e - i, 1); i = e; } }
}
