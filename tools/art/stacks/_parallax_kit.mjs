// The Long Library's strip kit: the cloister's wrapping canvas and light map, plus what only a library is built from.
// Books are real size (a folio is 11 px, a spine 3 to 6 px wide, a shelf every 16 px): standing runs of one set, laid-flat piles,
// leaners resting on a neighbour, gaps. Oak cases with uprights, boards, a cornice and a plinth; ladders (a rung every 16 px) and
// brass rails; banker's lamps and hung lamps whose chain reaches a beam. Master ramps only; one light, upper right.
import * as K from '../cloister/_parallax_kit.mjs';
import { fbm } from '../px.mjs';
export { fbm };
export * from '../cloister/_parallax_kit.mjs';
const { Tx, W, at, hash, cl, E, HP, lit, pool, shade } = K;
const Wd = E.wood, Bz = E.bronze, Ir = E.iron, Dp = E.deep, Gd = E.gold, Wx = E.wax, Lt = HP.leather, Hl = E.hall, Gs = E.grass;
export { Wd, Bz, Ir, Dp, Gd, Wx, Lt, Hl, Gs };
export const mod = (x) => ((Math.floor(x) % W) + W) % W;

// muted spine colours: [ramp, tone]
export const BK = [[E.carpet, 1.5], [E.carpet, 2.1], [E.grass, 2.3], [E.grass, 2.9], [E.glass, 1.5], [E.sky, 4.2], [E.earth, 3.3], [E.earth, 4.4], [E.hall, 2.6], [E.hall, 3.4],
  [E.bronze, 3], [E.bronze, 4], [Lt, 2.2], [Lt, 3.1], [Wd, 3], [Ir, 2.6], [Dp, 3.8], [E.verdigris, 1.5], [E.pool, 2.4], [E.stone, 3.4]];
export const BKfar = BK.map(([R, b]) => [R, b - 0.6]);

// one volume standing on yb: w wide, h tall; lean = px of lean per row (top displaced to the right when positive)
export function book(T, x, yb, w, h, set, sd = 1, lean = 0) {
  const [R, b] = set, hv = hash(x, h, sd), band = hv < 0.5 ? 1 : hv < 0.75 ? 2 : 0, lab = hv > 0.8 && w >= 4 && h >= 9;
  for (let j = 0; j < h; j++) { const off = Math.round(lean * (h - 1 - j));
    for (let i = 0; i < w; i++) { let t = b + (i === 0 ? -1 : i === w - 1 ? 0.9 : 0) + (j === 0 ? 0.8 : 0);
      let c = at(R, t);
      if (w >= 4 && h >= 8 && i > 0) { if (band === 1 && (j === 2 || j === h - 3)) c = at(Gd, 1.2 + (i === w - 1 ? 0.5 : 0)); else if (band === 2 && (j === 3 || j === h - 4)) c = at(R, t + 1.3); }
      if (lab && i > 0 && i < w - 1 && j >= 4 && j <= 6) c = at(Wx, i === 1 ? 0.2 : 0.7);
      T.px(x + off + i, yb - h + j, c); } } }
// a laid-flat pile: n books of unlike width, each 2 or 3 tall, set a little crooked
function flatPile(T, x, yb, w, n, sd, far) { let y = yb;
  for (let k = 0; k < n; k++) { const bw = Math.max(5, w - Math.floor(hash(k, 3, sd) * 4)), bh = 2 + (hash(k, 4, sd) > 0.5 ? 1 : 0), ox = Math.floor((w - bw) / 2) + Math.round((hash(k, 5, sd) - 0.5) * 2), set = BK[Math.floor(hash(k, 6, sd) * BK.length)];
    for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) { const edge = j === bh - 1 ? 0 : j === 0 ? 0.9 : 0.2; T.px(x + ox + i, y - bh + j, at(set[0], set[1] + edge - (far ? 0.6 : 0) + (i === 0 ? -0.6 : 0))); }
    for (let j = 0; j < bh; j++) T.px(x + ox + bw, y - bh + j, at(Wx, 0.2));    // the page block's edge
    y -= bh; } }
// a row of books standing on the board at yb, from x0 to x1, at most hmax tall
export function shelfRow(T, x0, x1, yb, hmax, sd = 1, o = {}) {
  let x = x0, k = 0; const far = o.far, gapP = o.gap ?? 0.15;
  while (x < x1 - 2 && k < 200) { k++;
    const hv = hash(k + (x >> 3), yb, sd);
    if (hv < gapP && x > x0 + 6) { const g = hash(k, 9, sd);
      if (g < 0.5) { const w = 8 + Math.floor(hash(k, 8, sd) * 4); if (x + w < x1) { flatPile(T, x, yb, w, 2 + Math.floor(hash(k, 7, sd) * 3), sd + k, far); x += w + 1; continue; } }
      else if (g < 0.85) { const gw = 4 + Math.floor(hash(k, 8, sd) * 7); x += gw;      // empty board, the books at its right hand lean back onto their neighbours
        const nl = 1 + Math.floor(hash(k, 7, sd) * 2); for (let q = 0; q < nl && x < x1 - 8; q++) { const w = 3 + Math.floor(hash(k, 20 + q, sd) * 3), h = Math.round(hmax * (0.78 + hash(k, 21 + q, sd) * 0.22)), set = BK[Math.floor(hash(k, 22 + q, sd) * BK.length)];
          book(T, x, yb, w, h, far ? [set[0], set[1] - 0.6] : set, sd, 0.3); x += w + 1; } x += 2; continue; }
      else { /* a bookend of brass */ T.rect(x, yb - 6, 1, 6, at(Bz, 3)); T.rect(x + 1, yb - 1, 4, 1, at(Bz, 2)); x += 6; continue; } }
    const set = BK[Math.floor(hash(k, 1, sd) * BK.length)], hh = Math.round(hmax * (0.62 + hash(k, 2, sd) * 0.38)), n = 1 + Math.floor(hash(k, 3, sd) * 6), tall = hash(k, 11, sd) < 0.12 ? 2 : 0;
    for (let q = 0; q < n && x < x1 - 2; q++) { let w = [3, 4, 4, 5, 5, 6][Math.floor(hash(k, 30 + q, sd) * 6)]; if (x + w > x1) w = x1 - x; if (w < 2) break;
      const h = Math.min(hmax, Math.max(5, hh + Math.floor((hash(k, 40 + q, sd) - 0.5) * 3) + (q === 0 ? tall : 0))); book(T, x, yb, w, h, far ? [set[0], set[1] - 0.6] : set, sd, 0); x += w; } } }

// an oak bookcase from (x0, y0) to (x1, y1): uprights, a cornice, a plinth, a board every `pitch`, books on every board
export function bookcase(T, x0, y0, x1, y1, o = {}) {
  const M = o.mat || Wd, pitch = o.pitch ?? 16, up = o.up ?? 3, sd = o.seed ?? 1, top = o.top ?? 4, pl = o.plinth ?? 5, b = o.b ?? 3, far = o.near ? false : true, dim = o.dim ?? 0, gap = o.gap;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(M, 0.9 - dim));
  const boards = []; for (let yb = y1 - pl - 2; yb > y0 + top + pitch - 4; yb -= pitch) boards.push(yb);
  for (const yb of boards) {
    for (let x = x0 + up; x < x1 - up; x++) { T.px(x, yb, at(M, b + 0.8 - dim)); T.px(x, yb + 1, at(M, b - 1.4 - dim)); }
    for (let x = x0 + up; x < x1 - up; x++) T.px(x, yb + 2, at(M, 0.2 - dim));                    // the board's shadow on the back
    shelfRow(T, x0 + up, x1 - up, yb, pitch - 4, sd + yb, { far, gap }); }
  const topRow = boards[boards.length - 1] - pitch;                                                  // the top bay is empty above the last board: a shadowed gap
  for (let x = x0 + up; x < x1 - up; x++) { T.px(x, topRow + 0, at(M, 0.4)); }
  for (let y = y0; y < y1; y++) { for (let i = 0; i < up; i++) { T.px(x0 + i, y, at(M, b + (i === 0 ? -1.4 : i === up - 1 ? 0 : -0.5) - dim)); T.px(x1 - 1 - i, y, at(M, b + (i === 0 ? 1.2 : i === up - 1 ? 0.2 : 0.6) - dim)); } }
  for (let j = 0; j < top; j++) for (let x = x0 - 1; x < x1 + 1; x++) T.px(x, y0 + j, at(M, [b + 1.6, b + 0.6, b - 0.5, b - 1.4][Math.min(j, 3)] - dim));
  for (let j = 0; j < pl; j++) for (let x = x0; x < x1; x++) T.px(x, y1 - pl + j, at(M, [b + 1, b - 0.2, b - 0.6, b - 1, b - 1.6][Math.min(j, 4)] - dim)); }

// a ladder of oak: rails 2 wide, a rung every 16, leaning so the top is dx right of the foot. brass hooks at the top. rungs run between the rails.
export function ladder(T, xf, yb, ht, dx = 0, o = {}) { const gw = o.w ?? 12, R = Wd, b = o.b ?? 3.4;
  const xAt = (y) => xf + Math.round(dx * (yb - y) / ht);
  for (let y = yb - ht; y <= yb; y++) { const x = xAt(y); for (const s of [0, gw]) { T.px(x + s - 1, y, at(Dp, 0.8)); T.px(x + s + 2, y, at(Dp, 0.8)); T.px(x + s, y, at(R, b - 0.8)); T.px(x + s + 1, y, at(R, b + 1)); } }
  for (let y = yb - 6; y > yb - ht + 4; y -= 16) { const x = xAt(y); for (let i = 2; i < gw; i++) { T.px(x + i, y, at(R, b + 1.2)); T.px(x + i, y + 1, at(R, b - 1.2)); } }
  if (o.hooks !== false) for (const s of [0, gw]) { const x = xAt(yb - ht) + s; T.rect(x - 1, yb - ht - 2, 4, 2, at(Bz, 3)); T.px(x + 2, yb - ht - 2, at(Bz, 4.4)); }
  if (o.wheels) for (const s of [0, gw]) { T.rect(xf + s, yb, 2, 2, at(Bz, 2.6)); } }
// a brass rail (rod) with brackets every p px, hung just off the face of a case
export function rail(T, x0, x1, y, p = 64) { for (let x = x0; x < x1; x++) { T.px(x, y, at(Bz, 4.6)); T.px(x, y + 1, at(Bz, 2.2)); }
  for (let x = x0 + (p >> 1); x < x1; x += p) { T.rect(x, y + 2, 2, 5, at(Bz, 3)); T.px(x, y + 7, at(Bz, 1.6)); T.px(x + 1, y + 7, at(Bz, 2.4)); } }
// a banker's lamp: brass foot and stem, a green glass half-shade (a rim of lit glass), standing on y
export function lampG(T, cx, y, o = {}) { const s = o.s ?? 1, f = at(Bz, 3), L = at(Bz, 4.6);
  T.rect(cx - 3, y - 2, 7, 2, f); T.px(cx + 3, y - 2, L); T.px(cx - 3, y - 1, at(Bz, 1.8));
  for (let j = 0; j < 8 * s; j++) { T.px(cx, y - 3 - j, at(Bz, 2.4)); T.px(cx + 1, y - 3 - j, L); }
  const ty = y - 11 * s; for (let j = 0; j < 5; j++) { const hw = [3, 5, 6, 6, 7][j]; for (let i = -hw; i <= hw; i++) T.px(cx + i, ty + j, at(Gs, 2.2 + (i > hw * 0.3 ? 1.6 : i < -hw * 0.4 ? -0.8 : 0.2) + (j === 0 ? 0.8 : 0) - (j === 4 ? 0.7 : 0))); }
  for (let i = -6; i <= 6; i++) T.px(cx + i, ty + 5, at(Gs, 0.8)); T.px(cx + 1, ty + 6, at(E.flame, 1.4)); T.px(cx, ty + 6, at(E.flame, 1)); }
// a hung lamp: a chain from the beam at y0 to a brass cap, a green glass globe lit from within (never brighter than a candle's tone 3)
export function hangLamp(T, cx, y0, y1, o = {}) { const r = o.r ?? 6;
  for (let y = y0; y < y1; y++) { T.px(cx, y, at(Ir, (y & 1) ? 3 : 2)); if (!(y & 1)) T.px(cx + 1, y, at(Ir, 1.6)); }
  T.rect(cx - 2, y1, 5, 2, at(Bz, 3.2)); T.rect(cx - 1, y1 - 1, 3, 1, at(Bz, 4.4));
  T.ellipse(cx, y1 + 2 + r, r * 0.9, r, (x, y, u, v) => at(o.glass || Gs, 3.2 + (u * 0.4 - v * 0.6 > 0.3 ? 1.2 : u * 0.4 - v * 0.6 < -0.4 ? -1.2 : 0)));
  T.rect(cx - 1, y1 + 2 + r * 2 - 1, 3, 2, at(Bz, 2.6)); T.px(cx, y1 + 2 + r, at(E.flame, 3)); T.px(cx, y1 + 3 + r, at(E.flame, 2)); }
// an oak beam across the whole strip (wraps): lit top, dark soffit
export function girder(T, y, th = 8, b = 3) { for (let j = 0; j < th; j++) for (let x = 0; x < W; x++) T.px(x, y + j, at(Wd, j === 0 ? b + 1.4 : j === th - 1 ? b - 2 : j > th * 0.65 ? b - 1 : b + (((x >> 5) + j) % 7 === 0 ? -0.5 : 0))); }
// a fill with a function
export const fillBox = (T, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = fn(x, y); if (c) T.px(x, y, c); } };
// a skirting and floor edge across the bottom: dark oak skirting with a lit top, a board floor seen end-on below
export function skirting(T, y, h = 8, b = 2.6) { for (let j = 0; j < h; j++) for (let x = 0; x < W; x++) T.px(x, y + j, at(Wd, j === 0 ? b + 1.6 : j === 1 ? b + 0.6 : j < h - 2 ? b - 0.4 + (((x >> 4) + (j >> 2)) % 3 === 0 ? -0.4 : 0) : b - 1.6)); }
// a wall of boards above the case (dark oak panelling) as a calm field
export function panels(T, x0, y0, x1, y1, b = 1.6, p = 24) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = mod(x) % p, r = (y - y0); let t = b; if (q === 0) t = b - 0.6; else if (q === p - 1) t = b + 0.3; else if (r === 0) t = b + 0.8; if ((q === 3 || q === p - 4) && r > 3 && y < y1 - 3) t = b - 0.6;
  T.px(x, y, at(Wd, t)); } }
export { Tx, W, at, hash, cl, E, HP, lit, pool, shade };

// the whole strip a tone dimmer, the top a tone dimmer again (a far wall sits in the dark of the vault)
export function dusk(T, d = 1, top = 0, from = 0, to = 70) { T.map(0, 0, W, T.h, (c, x, y) => lit(c, -d - (top && y < to && ((x + y) & 1) === 0 ? top : 0))); }

// a terrestrial globe of radius r: a sea of dark blue, land of bronze, a graticule every 30 degrees, lit from the upper right.
export function globe(T, cx, cy, r, o = {}) { const sd = o.seed || 1, sea = o.sea || E.glass, land = o.land || Bz, sb = o.sb ?? 1.6, lb = o.lb ?? 3, tilt = o.tilt ?? 0.4;
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy) / r, d2 = u * u + v * v; if (d2 > 1) continue;
    const nz = Math.sqrt(1 - d2), v2 = v * Math.cos(tilt) - nz * Math.sin(tilt), nz2 = v * Math.sin(tilt) + nz * Math.cos(tilt), lon = Math.atan2(u, nz2), lat = Math.asin(Math.max(-1, Math.min(1, -v2)));
    const n = K.hash(Math.floor((lon + 3.2) * 6 * (r / 20)), Math.floor((lat + 1.6) * 6 * (r / 20)), sd), q = Math.sin(lon * 2.1 + sd) * Math.cos(lat * 2.6 + sd * 2) + Math.sin(lon * 4.3 - sd) * 0.4 + Math.cos(lat * 5.1 + lon) * 0.25;
    const isLand = q > 0.45 + (Math.abs(lat) > 1.1 ? 0.5 : 0), s = u * 0.5 - v * 0.6 + nz * 0.6; let t = (isLand ? lb : sb) + (s > 0.78 ? 1.4 : s > 0.45 ? 0.5 : s < 0.0 ? -1.2 : s < 0.2 ? -0.5 : 0);
    const gl = (Math.abs(((lon * 180 / Math.PI + 360) % 30) - 15) > 14.2 * 0.995 ? 1 : 0), gt = (Math.abs(((lat * 180 / Math.PI + 360) % 30) - 15) > 14.2 ? 1 : 0); if ((gl || gt) && r > 14 && nz > 0.25) t -= 1.1;
    if (d2 > 0.86) t -= 0.8;
    T.px(x, y, at(isLand ? land : sea, t)); } }
// turned leg of a stand, top y0 to foot y1, centre cx, thickest w
export function turned(T, cx, y0, y1, w, b = 3) { const L = y1 - y0; for (let j = 0; j < L; j++) { const t = j / L, f = 0.55 + 0.45 * Math.abs(Math.sin(t * Math.PI * 3.2 + 0.4)) * (t > 0.85 ? 0.7 : 1), hw = Math.max(1, Math.round(w / 2 * f)); for (let i = -hw; i <= hw; i++) T.px(cx + i, y0 + j, at(Wd, b + (i > hw * 0.3 ? 1.2 : i < -hw * 0.4 ? -1 : 0.1) + ((j % 9) === 0 ? -0.6 : 0))); } }

// a pile of laid-flat books: cover boards, a wax page block, a spine at the left; each a little off true
export function pile(T, cx, yb, w, n, sd, o = {}) { let y = yb, off = 0;
  for (let k = 0; k < n; k++) { const bw = Math.max(10, w - Math.floor(hash(k, 1, sd) * w * 0.4)), bh = 3 + Math.floor(hash(k, 2, sd) * 3), set = BK[Math.floor(hash(k, 3, sd) * BK.length)];
    off = cl(off + Math.round((hash(k, 4, sd) - 0.5) * 6), -4, 4); const x0 = cx - (bw >> 1) + off, far = o.far ? -0.5 : 0;
    for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) { const cover = j === 0 || j === bh - 1, sp = i < 2;
      T.px(x0 + i, y - bh + j, cover || sp ? at(set[0], set[1] + far + (j === 0 ? 0.9 : j === bh - 1 ? -0.9 : 0) + (sp ? -0.6 : 0)) : at(Wx, i === bw - 1 ? 0.2 : 0.7 + (j === 1 ? 0.2 : 0))); }
    if (hash(k, 5, sd) > 0.7) T.rect(x0 + bw - 5, y - bh + 1, 1, bh - 2, at(E.carpet, 2.2));
    y -= bh; } return y; }
// a tied bundle of papers (red tape twice round), w x h
export function bundle(T, x, yb, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, yb - h + j, at(Wx, j === 0 ? 1.1 : i === 0 ? 0.1 : i === w - 1 ? 0.4 : 0.6 + (j % 3 === 2 ? -0.3 : 0))); for (const bx of [x + Math.floor(w * 0.3), x + Math.floor(w * 0.7)]) { T.rect(bx, yb - h, 2, h, at(E.carpet, 2.2)); T.px(bx, yb - h, at(E.carpet, 3)); } }
// cast-iron column with a capital of leaf rings and a moulded foot
export function ironCol(T, cx, y0, y1, w = 6) { K.shaft(T, cx, y0, y1, w, Ir, 3.4, { cap: 6, base: 6 }); for (let y = y0 + 12; y < y1 - 10; y += 24) T.rect(cx - (w >> 1) - 1, y, w + 2, 2, at(Ir, 3.4)); }

// tiny tools as letter sprites (for pegs and benches): palette p maps a letter to a colour
export function spr(T, x, y, rows, p) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = p[r[i]]; if (c) T.px(x + i, y + j, c); } }); }
// a sheet of printed paper hung over a cord: w x h, ink lines of unequal length
export function sheet(T, x, y, w, h, sd) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Wx, j === 0 ? 1.2 : i === 0 ? 0.3 : i === w - 1 ? 1.1 : 0.8));
  for (let r = 3; r < h - 2; r += 2) { const L = 3 + Math.floor(hash(r, 1, sd) * (w - 6)); for (let i = 0; i < L; i++) T.px(x + 2 + i, y + r, at(Dp, 1.4)); }
  T.rect(x + (w >> 1) - 1, y - 2, 2, 5, at(Wd, 3)); }

// ---- silhouettes: far shapes in the dark ramp with alpha above; flat tones, then a lit rim on every edge facing up or right
export const SB = 2.3;
export const sRect = (T, x, y, w, h, b = SB) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Dp, b + (i === 0 ? -0.5 : i === w - 1 ? 0.3 : 0) + (j === h - 1 ? -0.3 : 0))); };
export const sPoly = (T, pts, b = SB) => T.poly(pts, (x, y) => at(Dp, b));
export const sDisc = (T, cx, cy, r, b = SB) => T.ellipse(cx, cy, r, r, (x, y, u, v) => at(Dp, b + (u * 0.5 - v * 0.6 > 0.35 ? 0.6 : u * 0.5 - v * 0.6 < -0.4 ? -0.5 : 0)));
export const sLine = (T, x0, y0, x1, y1, th = 1, b = SB + 0.4) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5) + 1; for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n); for (let a = 0; a < th; a++) for (let c = 0; c < th; c++) T.px(x + a, y + c, at(Dp, b)); } };
// a row of dark spines on a board: heights vary, tones alternate, so a case reads as books and not a slab
export function sBooks(T, x0, x1, yb, hmax, sd = 1, b = 1.6) { let x = x0; let k = 0; while (x < x1) { const w = 3 + Math.floor(hash(k, 1, sd) * 3), h = Math.round(hmax * (0.6 + hash(k, 2, sd) * 0.4)); for (let j = 0; j < h; j++) for (let i = 0; i < w && x + i < x1; i++) T.px(x + i, yb - h + j, at(Dp, b + (hash(k >> 1, 3, sd) > 0.5 ? 0.7 : 0) + (i === 0 ? -0.4 : 0))); x += w; k++; } }
// a far bookcase silhouette: cap, boards, dark books, lit rim afterwards
export function sCase(T, x0, y0, x1, yb, sd, pitch = 16) { sRect(T, x0, y0, x1 - x0, yb - y0, 2); for (let yy = yb - 2; yy > y0 + 8; yy -= pitch) { sBooks(T, x0 + 2, x1 - 2, yy, pitch - 4, sd + yy, 1.7); for (let x = x0; x < x1; x++) T.px(x, yy, at(Dp, 3.2)); }
  for (let j = 0; j < 3; j++) for (let x = x0 - 1; x < x1 + 1; x++) T.px(x, y0 + j, at(Dp, 3 - j * 0.6)); }
export function sFinish(T, d = 1, up = 1) { if (up) T.map(0, 0, W, T.h, (c) => lit(c, up)); K.rimLight(T, d); }
