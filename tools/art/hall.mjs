// The Grand Entrance, painted: a two-storey gothic hall. A near arcade opens onto a deeper, colder nave
// (its own parallax layer); candle-warm stone in front, moon-blue stone and glass behind.
// Value plan: back wall on hall[0..2], architecture on [3..5], anything you can stand on carries [6..7] on top.
import { Img, clamp, lerp } from './px.mjs';
import { ENV as E } from './palette.mjs';
import { idx, recessWall, coursed, dressed, rubble, rubbleSite, stoneRect, heroStone, column, inArch, archD, archRing, archReveal, steps, stepTop, chain, banner, LightMap, shifter, damp, soot, candlePools } from './env.mjs';
import { solidPx } from './road.mjs';
import { T, TILE } from '../../src/rooms.js';

const Hh = E.hall, D = E.deep, I = E.iron, G = E.gold, GL = E.glass, GR = E.glassR, GA = E.glassG;
const WALL = { bh: 12, bw: 26, base: 1, seed: 3, gy: 0 };

// ---------------------------------------------------------------- stained glass
// One authored window: twin lancets under a quatrefoil, cut from plate tracery with a three-pixel mullion.
// The lights carry the house device: an amber bell on a ruby roundel, on a field of blue quarries.
// Blues do the work (three of them); ruby and amber are kept to the roundels, pearls and foot band.
const BELLG = ['....x....', '...xXx...', '..xxxXx..', '..xxxXx..', '..xxxXx..', '.xxxxXXx.', '.xxxxXXx.', 'xxxxxxxXx', '.........', '...xX....'];
export function lancet(img, cx, yb, o = {}) {
  const R = o.frame || Hh, fb = o.fbase ?? 4, dim = o.dim || 0, W = 57, H = o.h || 180, k = 1.0, hs = H - 46, C0 = cx + 0.5, qy = yb - H + 30, variant = o.variant || 0;
  const gl = (R2, i) => idx(R2, i - dim);
  const cls = (x, y) => { const dM = archD(x, y, C0, yb, W, H, k); if (dM > 0) return -1;
    if (archD(x, y, C0 - 15, yb, 27, hs, k) <= 0) return 1; if (archD(x, y, C0 + 15, yb, 27, hs, k) <= 0) return 2;
    if (dM <= -3) { const ax = Math.abs(x + 0.5 - C0), ay = Math.abs(y + 0.5 - qy); if (Math.hypot(ax - 6, ay) < 6.3 || Math.hypot(ax, ay - 6) < 6.3) return 3; }
    return 0; };
  const light = (x, y, cs) => { // glass of one lancet; cs = its centre line
    const dS = -archD(x, y, cs, yb, 27, hs, k), v = yb - y, dx = x + 0.5 - cs;
    if (dS < 2.5) return v % 8 === 3 && dS >= 0.8 && dS < 2 ? gl(GA, 2) : gl(GL, 1);      // border fillet with amber pearls
    if (dS < 3.5) return gl(GL, 0);
    if (v < 7) return v === 6 ? gl(GL, 0) : Math.floor(x / 2) % 4 === 0 ? gl(GA, 1) : gl(GR, v < 3 ? 1 : 2); // foot band
    if (v % 26 === 13) return I[0];                                                          // saddle bar
    const roundels = variant ? [[78, 8], [50, 6], [106, 6]] : [[66, 10], [104, 5]];
    for (const [ry, rr] of roundels) { const d = Math.hypot(dx, v + 0.5 - ry); if (d < rr + 1.4) {
      if (d > rr + 0.4) return gl(GL, 0); if (d > rr - 1.6) return gl(GL, 3);
      if (rr >= 8) { const gx = Math.round(dx - 0.5) + 4, gy = ry + 5 - v, ch = gy >= 0 && gy < 10 && gx >= 0 && gx < 9 ? BELLG[gy][gx] : '.'; if (ch !== '.') return gl(GA, ch === 'X' ? 3 : 2); return gl(GR, dx > 1 && v > ry ? 2 : 1); }
      return Math.abs(dx) + Math.abs(v + 0.5 - ry) < 2 ? gl(GA, 2) : gl(GR, 2); } }
    const lz = variant ? null : [30, 6]; if (lz) { const m = Math.abs(dx) + Math.abs(v + 0.5 - lz[0]); if (m < lz[1] + 1) return m >= lz[1] ? gl(GL, 0) : m < 1.6 ? gl(GA, 2) : gl(GR, m < 4 ? 2 : 1); }
    const a = x + y, b = x - y + 1024; if (a % 8 === 0 || b % 8 === 0) return gl(GL, 0);  // leaded quarries
    const row = Math.floor(a / 8) - Math.floor(b / 8), col = Math.floor(a / 8) + Math.floor(b / 8);
    return gl(GL, ((row % 4) + 4) % 4 === 0 && ((col % 3) + 3) % 3 === 0 ? 3 : ((row % 2) + 2) % 2 === 0 ? 2 : 1); };
  for (let y = yb - H - 7; y <= yb + 4; y++) for (let x = cx - 36; x <= cx + 37; x++) {
    const c = y < yb ? cls(x, y) : -1;
    if (c === 1) img.px(x, y, light(x, y, C0 - 15)); else if (c === 2) img.px(x, y, light(x, y, C0 + 15));
    else if (c === 3) { const ax = Math.abs(x + 0.5 - C0), ay = Math.abs(y + 0.5 - qy), r = Math.hypot(ax, ay); img.px(x, y, r < 2 ? gl(GA, 3) : r < 4 ? gl(GA, 2) : r < 5 ? gl(GL, 0) : Math.abs(ax - ay) < 0.8 ? gl(GL, 0) : ax > ay ? gl(GR, r > 9 ? 1 : 2) : gl(GL, r > 9 ? 2 : 3)); }
    else if (c === 0) { const lit = cls(x + 1, y) > 0, sh = cls(x - 1, y) > 0 || cls(x, y + 1) > 0; img.px(x, y, idx(R, fb + (lit ? 1 : sh ? -2 : -1))); }
    else { // the moulded frame and the sill
      if (y >= yb) { if (Math.abs(x + 0.5 - C0) < W / 2 + 7) img.px(x, y, idx(R, y === yb ? fb + 2 : y === yb + 1 ? fb + 1 : y === yb + 4 ? fb - 2 : fb)); continue; }
      const d = archD(x, y, C0, yb, W, H, k); if (d > 5) continue; img.px(x, y, idx(R, fb + (d <= 1 ? -2 : d <= 3 ? 1 : 0) + (x + 0.5 < C0 ? -1 : 0))); }
  }
}

// the deep nave seen through the arcade (tiles horizontally): rubble walls, two dim windows, shafts and a floor
export function hallFar(w = 384, h = 480) {
  const img = new Img(w, h);
  rubble(img, 0, 0, w, h, D, { cw: 13, ch: 9, base: 2, seed: 31, plain: true, shade: (x, y) => (y < 90 ? -1 : 0) + (y > 400 ? -1 : 0) });
  for (let x = 0; x < w; x++) for (const yy of [150, 392]) for (let j = 0; j < 4; j++) img.px(x, yy + j, idx(D, j === 0 ? 4 : j === 3 ? 0 : 2));
  for (const [cx, v] of [[96, 0], [288, 1]]) lancet(img, cx, 384, { frame: D, fbase: 3, dim: 1, h: 220, variant: v });
  for (const cx of [0, 192]) { column(img, cx, 60, 420, 16, D, { base: 3, drum: 52 }); column(img, cx + w, 60, 420, 16, D, { base: 3, drum: 52 });
    for (const s of [-1, 1]) for (let t = 0; t < 192; t++) { const a = (t / 192) * Math.PI / 2, x = cx + s * (96 - Math.cos(a) * 96), y = 60 - Math.sin(a) * 52; for (const dx of [0, w]) { img.px(x + dx, y, D[4]); img.px(x + dx, y + 1, D[3]); img.px(x + dx, y + 2, D[1]); } } }
  for (let x = 0; x < w; x++) for (let j = 0; j < 60; j++) { const y = 420 + j; img.px(x, y, idx(D, j === 0 ? 4 : j < 3 ? 3 : j < 22 ? ((x + 24) % 48 < 24 === (j < 12) ? 2 : 1) : 0)); }
  return img;
}

// ---------------------------------------------------------------- fittings
const vchain = (img, x, y0, y1) => { for (let y = y0; y < y1; y++) { const m = (y - y0) % 5; if (m < 3) { img.px(x, y, I[4]); img.px(x + 1, y, I[2]); } else img.px(x, y, I[3]); } };
// A chandelier ring you can stand on: a three-pixel bright rim, an iron band with gilt studs, and the candles set
// below the footing (two on outboard arms, the rest on an underslung hoop) so no flame sits where boots go.
function chandelier(img, x0, x1, y, topY) {
  const cx = Math.round((x0 + x1) / 2), w = x1 - x0, lights = [], hub = y - 36, W = E.wax;
  vchain(img, cx, topY, hub - 3); for (let j = 0; j < 4; j++) for (let i = -2 - (j === 1 || j === 2 ? 1 : 0); i <= 2 + (j === 1 || j === 2 ? 1 : 0); i++) img.px(cx + i, hub - 3 + j, j === 0 ? G[4] : idx(I, 3 + (i > 0 ? 1 : -1)));
  for (const sx of [x0 + 5, x1 - 6]) chain(img, cx, hub + 1, sx, y - 2, I, 0); vchain(img, cx, hub + 1, y);
  for (let x = x0; x < x1; x++) { const u = (x - x0) / w, e = u < 0.08 || u > 0.94 ? -1 : 0, st = (x - x0) % 8;
    img.px(x, y, idx(G, 5 + e)); img.px(x, y + 1, idx(G, 4 + e)); img.px(x, y + 2, idx(G, 3 + e - (st === 7 ? 1 : 0)));
    for (let j = 3; j < 7; j++) img.px(x, y + j, (st === 3 || st === 4) && (j === 4 || j === 5) ? idx(G, j === 4 ? 4 : 2) : idx(I, (u > 0.55 && u < 0.9 ? 3 : 2) - (j === 6 ? 1 : 0)));
    img.px(x, y + 7, I[1]); if (st >= 2 && st <= 5) img.px(x, y + 8, I[2]); if (st === 3 || st === 4) img.px(x, y + 9, I[3]); }
  const candle = (px, py) => { for (let j = 0; j < 6; j++) { img.px(px, py - j, W[2]); img.px(px + 1, py - j, W[1]); } img.px(px - 1, py, W[1]); for (let i = -2; i <= 3; i++) img.px(px + i, py + 1, idx(I, i > 0 ? 4 : 3)); img.px(px, py + 2, I[2]); img.px(px + 1, py + 2, I[1]); lights.push({ x: px + 1, y: py - 5 - 8, k: 'candle' }); };
  for (const s of [-1, 1]) { const ex = s < 0 ? x0 : x1 - 1; for (const [i, j] of [[1, 8], [2, 9], [3, 10], [4, 12], [5, 13], [6, 14], [4, 11]]) img.px(ex + s * i, y + j, I[s > 0 ? 4 : 2]); candle(ex + s * 6 - (s > 0 ? 0 : 1), y + 12); }
  const hx0 = x0 + 14, hx1 = x1 - 14, hy = y + 21; for (const sx of [hx0 + 1, hx1 - 2]) vchain(img, sx, y + 9, hy);
  for (let x = hx0; x < hx1; x++) { img.px(x, hy, I[4]); img.px(x, hy + 1, I[2]); img.px(x, hy + 2, (x - hx0) % 4 < 2 ? I[1] : 0); }
  const n = Math.max(2, Math.round((hx1 - hx0) / 18)); for (let i = 0; i < n; i++) candle(Math.round(hx0 + 5 + ((hx1 - hx0 - 12) * i) / (n - 1)), hy - 2);
  for (let j = 0; j < 7; j++) for (let i = -(3 - (j >> 1)); i <= 3 - (j >> 1); i++) img.px(cx + i, hy + 3 + j, idx(G, 3 - (j >> 2) + (i > 0 ? 1 : -1)));
  return lights;
}

// The Passing Bell: Velscour's great bronze bell, cracked from lip to waist, hung on its headstock in the hall.
const BPROF = [[0, 9], [2, 13], [5, 15], [12, 17], [24, 19], [34, 21], [42, 24], [48, 27], [53, 30], [56, 31], [58, 31]];
const BCRACK = [[58, 9], [57, 9], [56, 10], [55, 10], [54, 9], [53, 9], [52, 8], [51, 8], [50, 9], [49, 10], [48, 10], [47, 9], [46, 8], [45, 8], [44, 7], [43, 7], [42, 8], [41, 8], [40, 7], [39, 6], [38, 6], [37, 7], [36, 7], [35, 6], [34, 6], [33, 5], [32, 5], [31, 6], [30, 6], [29, 5], [28, 4], [27, 4], [26, 5], [44, 6], [43, 5], [42, 4], [41, 4], [40, 3]];
const BRUNE = ['x.x.xxx.x....xx..xx..x..x.x.xx.', 'x.x.x...x...x...x...x.x.x.x.x.x', 'x.x.xx..x....x..x...x.x.x.x.xx.', 'x.x.x...x.....x.x...x.x.x.x.x.x', '.x..xxx.xxx.xx...xx..x..xxx.x.x']; // VELSCOUR
function greatBell(img, cx, top, lm) {
  const B = E.bronze, Wd = E.wood, V = E.verdigris, y0 = top + 17;
  const hwAt = (r) => { let i = 0; while (i < BPROF.length - 2 && BPROF[i + 1][0] <= r) i++; const [ar, ah] = BPROF[i], [br, bh] = BPROF[i + 1]; return Math.round(lerp(ah, bh, clamp((r - ar) / (br - ar)))); };
  for (const sx of [cx - 26, cx + 25]) vchain(img, sx, 32, top);
  // headstock: one baulk of oak, strapped and pinned
  for (let j = 0; j < 12; j++) for (let i = -38; i < 38; i++) img.px(cx + i, top + j, idx(Wd, j === 0 ? 4 : j === 11 ? 0 : j === 10 ? 1 : (j === 4 && (i + 60) % 17 < 11) || (j === 7 && (i + 52) % 23 < 14) ? 2 : 3 - (j > 7 ? 1 : 0)));
  for (const sx of [-28, -27, -26, 25, 26, 27, -9, -8, 7, 8]) for (let j = -1; j < 13; j++) img.px(cx + sx, top + j, idx(I, j < 1 ? 5 : sx % 2 ? 3 : 2));
  for (const ex of [-41, 38]) for (let j = 3; j < 9; j++) for (let i = 0; i < 3; i++) img.px(cx + ex + i, top + j, idx(I, j === 3 ? 4 : 2));
  // the canons: bronze loops that take the straps
  for (const lx of [-7, -1, 5]) for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (!(i === 1 && j > 0 && j < 4)) img.px(cx + lx + i, top + 12 + j, B[i === 2 ? 4 : 2]);
  for (let r = 0; r <= 58; r++) { const hw = hwAt(r), y = y0 + r;
    for (let i = -hw; i < hw; i++) { const u = (i + 0.5) / hw; let t = u < -0.78 ? 1 : u < -0.4 ? 2 : u < 0.2 ? 3 : u < 0.58 ? 4 : u < 0.8 ? 5 : 3;
      if (r < 2) t += 1; if (r === 6 || r === 36 || r === 50) t += 1; if (r === 7 || r === 37 || r === 51) t -= 1; if (r === 8 || r === 38) t -= 1;
      if (r > 52 && u > -0.4 && u < 0.8) t += 1; if (r === 58) t -= 2;
      if (r >= 13 && r < 18) { const gx = i + 15; if (gx >= 0 && gx < 31 && BRUNE[r - 13][gx] === 'x') t -= 2; }
      img.px(cx + i, y, idx(B, t)); } }
  // the crack, with a bite out of the lip; the east edge of the break catches the light
  for (const [r, dx] of BCRACK) { img.px(cx + dx, y0 + r, B[0]); if (r > 46) img.px(cx + dx + 1, y0 + r, B[0]); if (r % 3 === 0) img.px(cx + dx + (r > 46 ? 2 : 1), y0 + r, B[6]); }
  for (const [r, a, b] of [[58, 7, 13], [57, 8, 12], [56, 9, 12], [55, 10, 11]]) for (let i = a; i <= b; i++) img.px(cx + i, y0 + r, i === b ? B[6] : B[0]);
  // verdigris running from the wires on the dark side
  for (const [r, dx, hs] of [[8, -13, [4, 8, 5, 2]], [38, -17, [3, 6, 10, 7, 3]], [52, -25, [2, 4, 3]], [38, 13, [2, 5, 3]]]) hs.forEach((hh, i) => { for (let j = 0; j < hh; j++) img.px(cx + dx + i, y0 + r + j, V[j === 0 ? 2 : j < hh - 1 ? 1 : 0]); });
  // clapper, and the rope with its woollen sally
  for (let j = 0; j < 3; j++) { img.px(cx - 3, y0 + 59 + j, I[3]); img.px(cx - 2, y0 + 59 + j, I[1]); } for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) if ((i > 0 && i < 4) || (j > 0 && j < 4)) img.px(cx - 5 + i, y0 + 62 + j, idx(I, i > 2 && j < 2 ? 5 : i < 1 || j > 3 ? 2 : 3));
  for (let i = 38; i < 48; i++) { img.px(cx + i, top + 1, I[4]); img.px(cx + i, top + 2, I[2]); }
  const rx = cx + 46; for (let y = top + 3; y < top + 128; y++) { const s = (y - top) % 4 < 2; img.px(rx, y, Wd[s ? 5 : 3]); img.px(rx + 1, y, Wd[s ? 3 : 2]); }
  for (let j = 0; j < 16; j++) for (let i = -1; i < 3; i++) img.px(rx + i, top + 100 + j, j === 0 || j === 15 ? G[3] : idx(E.carpet, (j % 4 < 2 ? 3 : 4) - (i === -1 ? 1 : 0) + (i === 1 ? 1 : 0)));
  for (const [i, j] of [[-1, 128], [0, 128], [1, 128], [2, 128], [0, 129], [1, 129], [-1, 130], [2, 131], [0, 131]]) img.px(rx + i, top + j, Wd[4]);
}

function baluster(img, x, y0, y1, R, b) { // one turned baluster, 5 px wide, between y0 and y1
  const hgt = y1 - y0; for (let j = 0; j < hgt; j++) { const v = j / hgt, hw = j < 2 || j >= hgt - 2 ? 2 : v > 0.3 && v < 0.72 ? 2 : v > 0.22 && v < 0.8 ? 1 : 0; for (let i = -hw; i <= hw; i++) img.px(x + i, y0 + j, idx(R, b + (i > 0 ? 1 : i < 0 ? -1 : 0) - (j === Math.round(hgt * 0.22) || j === Math.round(hgt * 0.8) ? 1 : 0))); }
}
function balustrade(img, x0, x1, yTop, yBot, R, b, pitch = 10) {
  for (let x = x0 + (pitch >> 1); x < x1 - 2; x += pitch) baluster(img, x, yTop + 4, yBot, R, b);
  for (let x = x0; x < x1; x++) for (let j = 0; j < 4; j++) img.px(x, yTop + j, idx(R, j === 0 ? b + 2 : j === 3 ? b - 2 : b));
}
// a recessed stone panel: shadow under its top and west edges, light on the sill and east edge
function panel(img, x, y, w, h, R, b) { if (h < 8 || w < 8) return; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, j === 0 || i === 0 ? b - 2 : j === h - 1 || i === w - 1 ? b + 1 : j === 1 || i === 1 ? b - 1 : b - 1 + (j > h - 4 ? 0 : 0))); }

export function paintHall(room) {
  const W = room.w * TILE, H = room.h * TILE, back = new Img(W, H), tiles = new Img(W, H), front = new Img(W, H), lights = [], lm = new LightMap(W, H);
  const FL = 27 * TILE, GAL = 18 * TILE, SX = 67 * TILE, X0 = 58 * TILE, NS = 18;
  // the stair is drawn as 8 px steps, so in its columns the art's solid follows the step profile, not the ramp
  const sp = (x, y) => (x >= X0 && x < SX && y >= 32 && y < FL ? y >= stepTop(x, X0, FL, NS) : solidPx(room, x, y));
  const PIERS = [48, 288, 528, 768, 1008], BAYS = [168, 408, 648, 888], AW = 168, AH = 236, AYB = FL - 34;

  // ============ back: the near wall, coursed and dark; rubble where the hall was never meant to be seen
  coursed(back, 0, 0, W, H, Hh, { ...WALL, shade: (x, y) => (y < 64 ? -1 : 0) });
  rubble(back, SX + 96, GAL + 16, W - SX - 96, FL - GAL - 16, Hh, { cw: 12, ch: 8, base: 1, seed: 8, shade: (x, y) => (y < GAL + 40 ? -1 : 0) });
  // hero stones, placed by hand: two or three to a screen
  for (const [k, x, y] of [['crack', 262, 180], ['bell', 30, 300], ['chipTR', 520, 330], ['patch', 760, 196], ['hollow', 1040, 120], ['arrow', 300, 110], ['crackB', 790, 300], ['ring', 26, 250], ['chipBL', 1016, 212], ['bell', 1360, 130], ['crack', 1500, 110], ['patch', 1250, 236], ['chipTR', 1690, 84], ['hollow', 1422, 226], ['arrow', 1100, 244], ['crackB', 1750, 190], ['ring', 548, 196], ['chipBL', 276, 256]]) heroStone(back, k, x, y, Hh, WALL);
  const wall0 = Img.from(back), UC = { cw: 12, ch: 8, seed: 8 };
  // ground floor arcade: four bays onto the nave. Voussoir rings, a two-order reveal, a balustrade in each opening.
  for (const cx of BAYS) {
    archRing(back, cx, AYB, AW, AH, 1.0, Hh, { t: 9, base: 3, len: 13, key: 5, quoin: 4, jh: 12 });
    archReveal(back, cx, AYB, AW, AH, 1.0, Hh, { ow: 4, orders: 2, base: 3 });
    for (let y = AYB - AH - 2; y < AYB; y++) for (let x = cx - AW / 2; x < cx + AW / 2; x++) if (archD(x, y, cx, AYB, AW, AH, 1.0) <= -8) back.px(x, y, 0);
    balustrade(back, cx - AW / 2 + 8, cx + AW / 2 - 8, AYB - 30, AYB, Hh, 3);
    for (let x = cx - AW / 2 - 13; x < cx + AW / 2 + 13; x++) for (let j = 0; j < 4; j++) back.px(x, AYB + j, idx(Hh, j === 0 ? 5 : j === 3 ? 1 : 3));
  }
  // wainscot: dressed panels along the foot of the wall
  for (let x = 0; x < SX; x++) for (let j = 0; j < 30; j++) { const y = FL - 30 + j; if (back.a(x, y)) back.px(x, y, idx(Hh, j === 0 ? 5 : j === 1 ? 3 : j === 29 ? 1 : 2)); }
  for (let x = 4; x < SX; x += 40) panel(back, x, FL - 25, 34, 20, Hh, 2);
  // string courses
  for (const yy of [150, 60]) for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) { if (yy === 150 && x > SX) continue; back.px(x, yy + j, idx(Hh, j === 0 ? 5 : j === 1 ? 4 : j === 5 ? 0 : j === 4 ? 1 : 3)); }
  // triforium: six blind arches to a bay, dark and flat so they sit behind everything
  for (const p of PIERS.slice(0, 4)) for (let i = 0; i < 6; i++) { const cx = p + 35 + i * 34, cy = 148; if (cx > SX - 20) continue;
    archRing(back, cx, cy, 20, 70, 1.0, Hh, { t: 3, base: 3, len: 8, key: 0, quoin: 0, jh: 14 });
    for (let y = 70; y < cy; y++) for (let x = cx - 10; x < cx + 10; x++) { const d = -archD(x, y, cx, cy, 20, 70, 1.0); if (d >= 0) back.px(x, y, idx(Hh, d < 2 && x + 0.5 < cx ? 1 : 0)); } }
  // vault ribs sweeping down to the pier heads
  const rib = (x0, x1) => { const half = (x1 - x0) / 2; for (const s of [0, 1]) for (let t = 0; t < half * 2; t++) { const a = (t / (half * 2)) * Math.PI / 2, x = s ? x1 - (half - Math.cos(a) * half) : x0 + (half - Math.cos(a) * half), y = 62 - Math.sin(a) * 30; if (y < 32) continue; back.px(x, y, Hh[5]); back.px(x, y + 1, Hh[3]); back.px(x, y + 2, Hh[1]); } };
  for (let i = 0; i < PIERS.length - 1; i++) rib(PIERS[i], PIERS[i + 1]); rib(-192, 48);
  const GCOL = [1080, 1220, 1430, 1630, 1770]; for (let i = 0; i < GCOL.length - 1; i++) rib(GCOL[i], GCOL[i + 1]);
  // piers between the bays, banners on two of them
  for (const cx of PIERS) column(back, cx, 66, FL, 22, Hh, { base: 4, drum: 46 });
  banner(back, 288 - 9, 196, 18, 92); banner(back, 768 - 9, 196, 18, 92);
  // the gallery level, east: the four great windows, shafts between them, the house banners
  [[1150, 0], [1290, 1], [1560, 1], [1700, 0]].forEach(([cx, v]) => lancet(back, cx, GAL - 28, { variant: v, h: 184 }));
  for (const cx of GCOL) column(back, cx, 66, GAL, 18, Hh, { base: 4, drum: 46 });
  banner(back, 1391 - 9, 100, 18, 104); banner(back, 1469 - 9, 100, 18, 104);
  for (let x = SX; x < W; x++) for (let j = 0; j < 22; j++) back.px(x, GAL - 22 + j, idx(Hh, j === 0 ? 5 : j === 1 ? 3 : j === 21 ? 1 : 2));
  for (let x = SX + 6; x < W - 12; x += 40) panel(back, x, GAL - 18, 34, 14, Hh, 2);
  // under the gallery: the low undercroft, barred niches, hanging chains
  for (const cx of [1240, 1400, 1560, 1700]) { const yb = FL - 14;
    archRing(back, cx, yb, 40, 84, 0.8, Hh, { t: 6, base: 3, len: 9, key: 4, quoin: 3, jh: 10 });
    for (let y = yb - 86; y < yb; y++) for (let x = cx - 20; x < cx + 20; x++) { const d = -archD(x, y, cx, yb, 40, 84, 0.8); if (d < 0) continue; const bar = (x - cx + 20) % 8, cross = (yb - y) % 28;
      back.px(x, y, d < 3 ? idx(Hh, x + 0.5 < cx ? 1 : 0) : bar === 3 ? I[4] : bar === 4 ? I[2] : cross === 9 ? I[3] : cross === 8 ? I[1] : D[d < 6 ? 1 : 0]); }
    for (let x = cx - 26; x < cx + 26; x++) for (let j = 0; j < 3; j++) back.px(x, yb + j, idx(Hh, j === 0 ? 5 : 3 - j)); }
  for (const [cx, len] of [[1320, 40], [1420, 28], [1640, 52]]) { vchain(back, cx, GAL + 16, GAL + 16 + len); for (const [i, j] of [[-1, 0], [2, 0], [-1, 1], [2, 1], [0, 2], [1, 2]]) back.px(cx + i, GAL + 16 + len + j, I[3]); }
  // the bell hangs in the second bay, where you see it as you come in
  greatBell(back, 408, 240, lm);
  // balcony balustrade and the stair's rail and newels (all behind the hero)
  balustrade(back, TILE + 2, 13 * TILE - 2, 14 * TILE - 24, 14 * TILE, Hh, 3, 8);
  for (let k = 1; k <= NS; k++) { const bx = X0 + 8 * k, by = FL - 8 * k; for (let y = by - 24; y < by; y++) { back.px(bx - 1, y, Hh[3]); back.px(bx, y, Hh[(by - y) % 9 === 4 ? 5 : 4]); } }
  for (let x = X0 - 8; x < SX + 6; x++) { const y = FL - 30 - clamp(x - X0, 0, SX - X0); for (let j = 0; j < 4; j++) back.px(x, y + j, idx(Hh, j === 0 ? 6 : j === 3 ? 2 : 4)); }
  for (const [nx, ny] of [[X0 - 12, FL], [SX + 4, GAL]]) { for (let j = 0; j < 36; j++) for (let i = 0; i < 8; i++) back.px(nx + i, ny - 36 + j, idx(Hh, 4 + (i > 5 ? 1 : i < 2 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === 5 || j === 30 ? 2 : 0)));
    for (let j = 0; j < 3; j++) for (let i = -1; i < 9; i++) back.px(nx + i, ny - 39 + j, idx(Hh, j === 0 ? 6 : 4)); for (let j = 0; j < 5; j++) for (let i = 1 + (j === 0 || j === 4 ? 1 : 0); i < 7 - (j === 0 || j === 4 ? 1 : 0); i++) back.px(nx + i, ny - 44 + j, idx(Hh, i > 4 ? 6 : 4)); }
  // chandeliers (their rings are the ledges)
  const plats = [], rings = [];
  for (let ty = 0; ty < room.h; ty++) { let s = -1; for (let tx = 0; tx <= room.w; tx++) { const p = tx < room.w && room.at(tx, ty) === T.PLAT; if (p && s < 0) s = tx; if (!p && s >= 0) { plats.push([s, tx, ty]); s = -1; } } }
  for (const [x0, x1, ty] of plats) {
    const px0 = x0 * TILE, px1 = x1 * TILE, y = ty * TILE;
    if (ty === 18) { for (let x = px0; x < px1; x++) for (let j = 0; j < 6; j++) tiles.px(x, y + j, (x - px0) % 6 < 2 ? I[j === 0 ? 5 : 3] : j === 0 || j === 5 ? I[j === 0 ? 4 : 1] : 0); continue; } // iron grate over the drop
    // West of the stair every stone ledge is built into something. On the arcade (row 23) it is the cap of a panelled die
    // in the balustrade; beside a pier it is a shelf on a stepped corbel off the shaft; the one out in the arch's open
    // air is the ringer's stage, planks on two bearers hung from the vault by chains like the chandeliers.
    const pier = px0 < SX ? PIERS.find((c) => c >= px0 - 2 && c <= px1 + 2) : undefined;
    if (px0 < SX && ty === 14 && pier === undefined) {
      // a deck of planks 7 px deep on two cross-bearers shown end on, each bearer in an iron stirrup whose strap runs up
      // into a chain from an eye in the vault
      const Wd = E.wood;
      for (const cx of [px0 + 8, px1 - 10]) { for (let yy = 32; yy < y - 14; yy++) { const m = (yy - 32) % 6; back.px(cx, yy, I[m < 4 ? 4 : 3]); back.px(cx + 1, yy, I[m < 4 ? 2 : 3]); if (m < 4) back.px(cx - 1, yy, I[m === 0 || m === 3 ? 3 : 1]); }
        for (let j = 0; j < 4; j++) for (let i = -2; i < 4; i++) back.px(cx + i, 30 + j, I[j === 0 ? 5 : i === -2 || i === 3 || j === 3 ? 1 : 3]); }   // the eye-bolt's plate under the vault
      for (let x = px0; x < px1; x++) for (let j = 0; j < 7; j++) tiles.px(x, y + j, Wd[j === 0 ? 5 : j === 1 ? 4 : j === 6 ? 0 : (x - px0) % 12 === 11 ? 1 : j === 5 ? 2 : (x * 7 + j * 3) % 23 < 3 ? 2 : 3]);
      for (const cx of [px0 + 4, px1 - 14]) { for (let j = 0; j < 8; j++) for (let i = 0; i < 10; i++) tiles.px(cx + i, y + 7 + j, j === 7 || i === 9 ? Wd[0] : j === 0 || i === 0 ? Wd[4] : (i === 4 || i === 5) && (j === 3 || j === 4) ? Wd[1] : (i + j) % 4 === 0 ? Wd[2] : Wd[3]);   // end grain, its heart dark
        for (let j = -14; j < 17; j++) for (let i = 0; i < 2; i++) { tiles.px(cx + 4 + i, y + j, I[i === 0 ? (j % 6 === 0 ? 5 : 4) : 2]); } for (let i = 2; i < 8; i++) { tiles.px(cx + i, y + 16, I[3]); tiles.px(cx + i, y + 15, I[i < 4 || i > 5 ? 0 : 3]); } for (let j = 10; j < 16; j++) { tiles.px(cx + 1, y + j, I[4]); tiles.px(cx + 8, y + j, I[2]); } }
      continue; }
    const slab = () => { for (let x = px0; x < px1; x++) for (let j = 0; j < 6; j++) tiles.px(x, y + j, idx(Hh, j === 0 ? 7 : j === 1 ? 6 : j === 5 ? 1 : 4 - ((x - px0) % 16 === 15 ? 1 : 0))); };
    if (px0 < SX && ty === 23) { slab(); const a = px0 + 3, b = px1 - 3, y0 = y + 6, y1 = AYB;
      for (let yy = y0; yy < y1; yy++) for (let x = a; x < b; x++) tiles.px(x, yy, idx(Hh, yy === y0 ? 1 : yy === y0 + 1 ? 2 : x === a ? 5 : x === b - 1 ? 2 : yy === y1 - 1 ? 2 : 4));
      const n = b - a > 60 ? 2 : 1, pw = Math.floor((b - a - 6 - (n - 1) * 4) / n); for (let k = 0; k < n; k++) panel(tiles, a + 3 + k * (pw + 4), y0 + 4, pw, y1 - y0 - 7, Hh, 3);
      continue; }
    if (pier !== undefined && (ty === 14 || ty < 12)) { slab(); const deep = ty < 12 ? 28 : 20;
      for (const s of [-1, 1]) { const face = pier + s * 11, L = Math.min(deep, s < 0 ? face - px0 - 3 : px1 - face - 3); if (L < 6) continue;   // the shaft's flank the shelf springs from
        for (let j = 0; j < L; j++) { const len = L - 4 * (j >> 2), top = j % 4 === 0; for (let i = 0; i < len; i++) tiles.px(face + s * i - (s < 0 ? 1 : 0), y + 6 + j, idx(Hh, i === len - 1 ? (s > 0 ? 2 : 5) : top ? (j === 0 ? 2 : 5) : j % 4 === 3 ? 2 : i >= len - 4 ? 4 : 3)); } }
      // the corbel's top course runs on round the shaft as a moulded band, so the shelf is seen to sit on the pier
      for (let x = Math.max(pier - 12, px0); x < Math.min(pier + 12, px1); x++) for (let j = 0; j < 5; j++) tiles.px(x, y + 6 + j, idx(Hh, j === 0 ? 2 : j === 1 ? 6 : j === 4 ? 2 : x - pier > 6 ? 3 : x - pier < -8 ? 5 : 4));
      // a long shelf's free end rests on a corbel of its own, off the wall
      for (const s of [-1, 1]) { const end = s < 0 ? px0 : px1; if (Math.abs(end - pier) < 60) continue; for (let j = 0; j < 12; j++) { const w = 10 - 2 * (j >> 2) * 2; for (let i = 0; i < w; i++) tiles.px(end - s * 3 - s * i - (s > 0 ? 1 : 0), y + 6 + j, idx(Hh, j % 4 === 0 ? (j === 0 ? 2 : 5) : j % 4 === 3 ? 2 : i === (s > 0 ? w - 1 : 0) ? 5 : 3)); } }
      continue; }
    if (px0 > SX || ty === 14 || ty >= 23 || ty < 12) { for (let x = px0; x < px1; x++) for (let j = 0; j < 6; j++) tiles.px(x, y + j, idx(Hh, j === 0 ? 7 : j === 1 ? 6 : j === 5 ? 1 : 4 - ((x - px0) % 16 === 15 ? 1 : 0))); for (const cx of [px0 + 3, px1 - 9]) for (let j = 0; j < 8; j++) for (let i = 0; i < 6 - (j >> 1); i++) tiles.px(cx + i + (cx === px0 + 3 ? 0 : j >> 1), y + 6 + j, idx(Hh, 3 - (j > 5 ? 1 : 0) + (i === 0 ? 1 : 0))); continue; }
    for (const l of chandelier(back, px0, px1, y, 32)) lights.push(l); rings.push([(px0 + px1) / 2, y, px1 - px0]);
  }

  // ============ tiles: dressed stone, lighter than any wall, sinking to ink below the floor line
  dressed(tiles, 0, 0, W, H, Hh, { bh: 16, bw: 32, base: 3, seed: 5, gy: 0, mask: sp, shade: (x, y) => (y < 32 ? -1 : 0) + (y > FL + 14 ? -1 : 0) + (y > FL + 30 ? -1 : 0) });
  for (const [k, x, y] of [['crack', 200, FL + 10], ['chipTR', 610, FL + 8], ['patch', 1300, FL + 24], ['bell', 1120, 360], ['crackB', 1560, GAL + 2], ['chipBL', 880, FL + 20]]) heroStone(tiles, k, x, y, Hh, { bh: 16, bw: 32, regular: true, gy: 0, base: 3 });
  // the great stair: red runner over every nosing, brass rods, a raking string, stepped panels in the flank
  steps(tiles, X0, FL, NS, Hh, { base: 4, carpet: true });
  for (let c = 0; c < 10; c++) { const xc = X0 + 24 * c, top = c < 6 ? FL - 24 * c + 23 : GAL + 26, bot = FL - 9; if (bot - top < 12) continue;
    if (bot - top > 64) { panel(tiles, xc + 3, top, 18, 30, Hh, 3); panel(tiles, xc + 3, top + 35, 18, bot - top - 35, Hh, 3); } else panel(tiles, xc + 3, top, 18, bot - top, Hh, 3); }
  for (let x = X0 + 8; x < 73 * TILE; x++) for (let j = 0; j < 5; j++) tiles.px(x, FL - 5 + j, idx(Hh, j === 0 ? 5 : j === 1 ? 4 : j === 4 ? 2 : 3));
  // floors: a lit flag edge; where the runner lies, pile highlight, body, gold border, shadow line
  const CP = E.carpet;
  const floorTop = (x, y, carpet) => { for (let j = 0; j < 6; j++) tiles.px(x, y + j, idx(Hh, j === 0 ? 7 : j === 1 ? 6 : j === 5 ? 2 : x % 32 === 31 ? 3 : 4));
    if (carpet) { tiles.px(x, y, CP[x % 7 === 3 ? 5 : 4]); tiles.px(x, y + 1, CP[3]); tiles.px(x, y + 2, CP[x % 11 === 5 ? 2 : 3]); tiles.px(x, y + 3, G[x % 4 === 3 ? 2 : x % 4 === 1 ? 4 : 3]); tiles.px(x, y + 4, CP[1]); tiles.px(x, y + 5, Hh[6]); tiles.px(x, y + 6, Hh[3]); } };
  const RUN = [[20, X0 + 4, FL], [SX + 4, 91 * TILE - 6, GAL], [97 * TILE + 6, W - 26, GAL]], onRun = (x, y) => RUN.some(([a, b, yy]) => yy === y && x >= a && x < b);
  for (let x = 0; x < W; x++) for (let y = 1; y < H; y++) if (sp(x, y) && !sp(x, y - 1) && room.at(x >> 4, (y - 1) >> 4) !== T.SOLID && room.at(x >> 4, y >> 4) === T.SOLID) floorTop(x, y, onRun(x, y));
  for (const [a, b, yy] of RUN) for (const [ex, s] of [[a, -1], [b - 1, 1]]) { if (ex === X0 + 3) continue; for (let i = 1; i <= 4; i++) { tiles.px(ex + s * i, yy, i % 2 ? G[4] : CP[3]); tiles.px(ex + s * i, yy + 1, i % 2 ? G[3] : 0 || Hh[6]); if (i % 2) tiles.px(ex + s * i, yy + 2, G[2]); } }
  // gallery slab: cornice and dentils on its underside; vault and balcony soffits
  for (let x = SX; x < W - TILE; x++) { if (x >= 91 * TILE && x < 97 * TILE) continue; const y = GAL + 15; if (sp(x, y) && !sp(x, y + 1)) { tiles.px(x, y, Hh[0]); tiles.px(x, y - 1, Hh[2]); tiles.px(x, y - 2, x % 6 < 3 ? Hh[4] : Hh[1]); tiles.px(x, y - 3, x % 6 < 3 ? Hh[5] : Hh[1]); tiles.px(x, y - 4, Hh[5]); } }
  for (let x = 0; x < W; x++) { const y = 31; if (sp(x, y) && !sp(x, y + 1)) { tiles.px(x, y, Hh[0]); tiles.px(x, y - 1, Hh[2]); tiles.px(x, y - 2, x % 8 < 4 ? Hh[3] : Hh[1]); } }
  const yb0 = 14 * TILE + 15; for (let x = TILE; x < 13 * TILE; x++) { tiles.px(x, yb0, Hh[0]); tiles.px(x, yb0 - 1, Hh[2]); tiles.px(x, yb0 - 2, x % 6 < 3 ? Hh[4] : Hh[1]); }

  // the way in from the gate passage: the doorway, the night's cold light on the threshold. Its leaf is not painted:
  // the game turns it on its hinge at x = 38 (src/doors.js)
  { const dT = 22 * TILE, N = E.sky;
    for (let y = dT; y < FL; y++) for (let x = 0; x < 38; x++) back.px(x, y, idx(E.stone, y > FL - 8 ? 2 : x < 10 ? 0 : 1));                    // the gate passage beyond: night-dark
    recessWall(back, 0, 38, dT, FL - 8, E.stone);                                                                                                // the passage's far wall
    for (let x = 0; x < 44; x++) for (let j = 0; j < 9; j++) back.px(x, dT - 9 + j, idx(Hh, j === 0 ? 6 : j === 8 ? 2 : x % 18 === 17 ? 3 : 5)); // the lintel
    for (let j = 0; j < 7; j++) for (let i = 0; i < 7 - j; i++) back.px(37 - i, dT + j, idx(Hh, i === 6 - j ? 2 : 4));                           // the haunch of its arch
    for (let y = dT; y < FL; y++) for (let i = 0; i < 5; i++) back.px(38 + i, y, idx(Hh, i === 0 ? 2 : i === 4 ? 6 : 4 - ((y - dT) % 14 === 13 ? 1 : 0))); // the hanging jamb
    lm.region(0, FL, 70, FL + 4, (x, y) => (x < 40 - (y - FL) * 6 ? 0 : 0)); for (let y = FL; y < FL + 5; y++) for (let x = 0; x < 64 - (y - FL) * 5; x++) lm.cool(x, y);   // the night's cold light across the threshold
  }
  // the gallery's east door, into the library: the same build as the great door (its leaf hangs at W - 38), and
  // candle-warm dark beyond instead of the night
  { const dT = 12 * TILE, Wd = E.wood;
    for (let y = dT; y < GAL; y++) for (let x = W - 38; x < W; x++) back.px(x, y, idx(Hh, y > GAL - 8 ? 2 : x > W - 10 ? 0 : 1));        // the passage beyond
    recessWall(back, W - 38, W, dT, GAL - 8, Hh);                                                                                     // the passage's far wall
    for (let x = W - 44; x < W; x++) for (let j = 0; j < 9; j++) back.px(x, dT - 9 + j, idx(Hh, j === 0 ? 6 : j === 8 ? 2 : x % 18 === 17 ? 3 : 5)); // the lintel
    for (let j = 0; j < 7; j++) for (let i = 0; i < 7 - j; i++) back.px(W - 38 + i, dT + j, idx(Hh, i === 6 - j ? 2 : 4));                  // the haunch of its arch
    for (let y = dT; y < GAL; y++) for (let i = 0; i < 5; i++) back.px(W - 43 + i, y, idx(Hh, i === 4 ? 2 : i === 0 ? 6 : 4 - ((y - dT) % 14 === 13 ? 1 : 0)));
  }
  // ============ front: door jambs the hero passes behind
  for (const [x0, y0d, h] of [[0, 22 * TILE, 5 * TILE], [W - 10, 22 * TILE, 5 * TILE], [W - 10, 12 * TILE, 6 * TILE]]) { dressed(front, x0, y0d - 12, 10, h + 12, Hh, { bh: 12, bw: 20, base: 4, seed: 2, gy: 0 }); for (let y = y0d - 12; y < y0d + h; y++) front.px(x0 === 0 ? 9 : x0, y, Hh[x0 === 0 ? 6 : 2]); }

  // ============ light, baked. Every flame lifts what stands round it up its own ramp in two hard, clean bands. A pool
  // follows what it falls on: it wraps the shafts (the flank that faces the flame takes more, the far flank less, and
  // the wall just behind a shaft is left in its shadow), keeps the relief of the panels, and lies on the floor as a
  // stepped lens. Soot above wall candles, damp under the string courses.
  const SHAFTS = [...PIERS.map((c) => [c, 11, FL]), ...GCOL.map((c) => [c, 9, GAL])];
  const form = (x, y, lx) => { if (y < 66) return null;
    for (const [c, hw, yb] of SHAFTS) { if (y >= yb || x < c - hw - 9 || x >= c + hw + 9) continue; const side = clamp((lx - c) / hw, -1, 1), u = (x + 0.5 - c) / hw;
      if (Math.abs(u) <= 1) return [x + 0.5, y + 0.5, 7 * u * side + 3 * Math.sqrt(1 - u * u) - 4 * Math.abs(side)];
      if (u * side < 0 && Math.abs(side) === 1) return [x + 0.5, y + 0.5, -99]; }                       // the shaft's shadow on the wall
    return null; };
  const LENS = [16, 16, 14, 12, 10, 6];
  // A pool is centred on the flame: pixel column e.x, row e.y - 33 (the middle of the flame sprite's hot core).
  const pool = (L, e) => { L.disc(e.x + 0.5, e.y - 32.5, [[15, 2], [34, 1]], 1, form); L.region(e.x - 16, e.y, e.x + 16, e.y + 5, (x, y) => (Math.abs(x - e.x) < LENS[y - e.y] ? 1 : 0)); };
  // a flame's inner band stays warm where it meets a moon pool
  const warmCore = (L, e) => { for (let y = e.y - 48; y < e.y - 16; y++) for (let x = e.x - 16; x <= e.x + 16; x++) if (x >= 0 && x < W && y >= 0 && y < H && Math.hypot(x - e.x, y - (e.y - 33)) <= 15) L.tint[y * W + x] = 0; };
  const candles = room.ents.filter((e) => e.type === 'candle'), braziers = room.ents.filter((e) => e.type === 'brazier');
  for (const e of [...candles, ...braziers]) soot(lm, e.x + 1, e.y - 46);   // soot stays on the wall when a candle is broken; its light does not
  for (const e of braziers) pool(lm, e);
  for (const [cx, y, w] of rings) lm.disc(cx, y + 7, [[w / 2 + 4, 2], [w / 2 + 18, 1]], 0.42, form); // one low pool to a chandelier
  [[70, 156, 0], [196, 156, 1], [330, 156, 3], [470, 156, 2], [596, 156, 4], [700, 156, 1], [846, 156, 0], [960, 156, 3], [120, 66, 2], [540, 66, 1], [900, 66, 4], [1190, 66, 3], [1340, 66, 0], [1500, 66, 1], [1660, 66, 2], [1250, GAL + 16, 1], [1450, GAL + 16, 3], [1600, GAL + 16, 0], [1730, GAL + 16, 4]].forEach(([x, y, k], i) => damp(lm, x, y, k, i % 2 === 1));
  // Moonlight through the great windows: ONE shape to a window. The twin lights leave the foot of the glass, rake west
  // down across the sill and the wainscot, and turn onto the floor, where they run faster (the floor lies away from the
  // wall). The mullion's shadow stays between them. Edge band: the stone only cools. Core: it cools and lifts a step.
  // The runner takes its own moonlit ramp, so the pool crosses stone and carpet without a break.
  for (const cx of [1150, 1290, 1560, 1700]) { const yb = GAL - 28;
    for (let y = yb; y < GAL + 7; y++) { const fl = y - GAL, shift = fl >= 0 ? 14 + fl * 2 : (y - yb) >> 1;
      for (const a0 of [cx - 27, cx + 4]) { const a = a0 - shift, b = a + 23 + (fl > 0 ? fl : 0); for (let x = a; x <= b; x++) { lm.cool(x, y); if (x >= a + 2 && x <= b - 2 && y > yb + 5 && y < GAL + 6) lm.add(x, y, 1); } } } }
  for (const e of braziers) warmCore(lm, e);
  const sh = shifter([Hh, E.carpet, G, I, E.bronze, E.wood, E.wax, E.verdigris]), tint = [{ from: Hh, to: E.pool }, { from: E.carpet, to: E.carpetPool }];
  const pools = candlePools({ back, tiles }, lm, candles, (L, e) => { pool(L, e); warmCore(L, e); }, sh, tint);
  return { back, tiles, front, lights, pools };
}
