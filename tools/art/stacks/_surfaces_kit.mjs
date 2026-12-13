// The Long Library's surface kit: painting on a square torus of any size S (64, 128), books and shelving, boards, brass.
// Everything wraps. Master ramps only; the light is the castle's, from the upper right.
import { Img, hash, rng } from '../px.mjs';
import { ENV as E, HERO as HP, ZOMBIE as Z } from '../palette.mjs';
import { idx } from '../env.mjs';
export { Img, hash, rng, idx, E, HP, Z };
export const WD = E.wood, BZ = E.bronze, WX = E.wax, IR = E.iron, HL = E.hall, ST = E.stone, GR = E.grass, VG = E.verdigris, LE = HP.leather, GD = E.gold, CP = E.carpet, SK = E.sky, DP = E.deep, EA = E.earth, BK = E.bark, GL = E.glass, LN = HP.lining, RU = HP.rust, SC = HP.scarf, SL = HP.steel, CL = E.cloud;
export const wrap = (a, n) => ((Math.round(a) % n) + n) % n;
export const mkI = (S, R, t) => { const im = new Img(S, S); if (R) im.d.fill(idx(R, t)); return im; };
export const P = (im, x, y, c) => { const w = im.w; im.d[wrap(y, w) * w + wrap(x, w)] = c; };
export const G = (im, x, y) => im.d[wrap(y, im.w) * im.w + wrap(x, im.w)];
export const rect = (im, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
export const glyph = (im, x, y, rows, pal) => { rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) P(im, x + i, y + j, c); } }); };
// a bevelled block
export function box(im, x, y, w, h, R, b, o = {}) {
  const hi = o.hi ?? 1, lo = o.lo ?? 1, e = o.e ?? 0, wt = o.w ?? 0;
  rect(im, x, y, w, h, (i, j) => { let t = b; if (j === 0) t += hi; else if (j === h - 1) t -= lo; if (i === w - 1) t += e; else if (i === 0) t -= wt; if (o.t) t += o.t(i, j); return idx(R, t); });
}
export function line(im, x0, y0, x1, y1, c) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
  for (;;) { P(im, x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}
export function disc(im, cx, cy, r, R, b, o = {}) {
  for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r + 0.3) continue; const l = ((x + 0.5) * 0.5 - (y + 0.5) * 0.6) / (r + 0.3); P(im, cx + x, cy + y, idx(R, b + (d > r - 0.6 ? -1 : l > 0.5 ? 1 : 0) + (o.d || 0))); }
}
// ---- books
export const BOOKS = [
  { R: LE, b: 3 }, { R: LE, b: 2 }, { R: WD, b: 4 }, { R: WD, b: 3 }, { R: GR, b: 3 }, { R: GR, b: 2 }, { R: ST, b: 3 }, { R: ST, b: 4 },
  { R: LN, b: 1 }, { R: HL, b: 3 }, { R: BZ, b: 3 }, { R: WX, b: 1 }, { R: IR, b: 2 }, { R: VG, b: 1 }, { R: RU, b: 1 }, { R: HL, b: 2 },
];
// one standing book, foot at row yb, w wide, h tall; lean = px the top is shifted east (negative: west); deco: 'bands' | 'label' | 'cords' | 'plain' | 'both'
export function book(im, x, yb, w, h, c, lean = 0, deco = 'plain') {
  for (let j = 0; j < h; j++) {
    const off = lean ? Math.round((lean * j) / Math.max(1, h - 1)) : 0, y = yb - j;
    for (let i = 0; i < w; i++) {
      let t = c.b + (i === w - 1 ? 1 : i === 0 ? -1 : 0);
      if (j === h - 1) t += 1; else if (j === 0) t -= 1;
      if (deco === 'cords' || deco === 'both') { const k = (h - 1 - j); if (k > 1 && k < h - 2 && k % 4 === 2) t += 1; }
      let col = idx(c.R, t);
      if (deco === 'bands' || deco === 'both') { const k = h - 1 - j; if (k === 2 || k === 3 || (h > 16 && k === Math.floor(h / 2)) || j === 3 || j === 4) col = i === w - 1 ? BZ[5] : BZ[4]; if ((k === 3 || j === 4) && i < w - 1) col = BZ[3]; }
      if ((deco === 'label' || deco === 'both') && w >= 4 && h >= 14 && i >= 1 && i <= w - 2) { const k = h - 1 - j; if (k >= 6 && k <= 10) col = k === 6 ? WX[0] : k === 10 ? WX[2] : (k === 8 && w >= 5 ? WX[0] : WX[1]); }
      P(im, x + i + off, y, col);
    }
  }
}
// a lying stack of books seen from the fore-edge side: covers in leather, the pages cream
export function flatStack(im, rnd, x, yb, w, k, pal = BOOKS) {
  let y = yb;
  for (let n = 0; n < k; n++) {
    const c = pal[Math.floor(rnd() * pal.length)], hh = 3 + Math.floor(rnd() * 3), sh = Math.floor(rnd() * 3) - 1, ww = w - Math.floor(rnd() * 3), sp = rnd() < 0.5;
    for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) {
      const spineEnd = sp ? i < 2 : i >= ww - 2; let col;
      if (spineEnd) col = idx(c.R, c.b + (j === 0 ? 1 : j === hh - 1 ? -1 : 0)); else if (j === 0) col = idx(c.R, c.b + 1); else if (j === hh - 1) col = idx(c.R, c.b - 1); else col = WX[j === 1 ? 2 : 1];
      P(im, x + i + sh, y - j, col);
    }
    y -= hh;
  }
}
// A bookcase: rows of bays (h inner height) separated by planks; uprights between bays; books in series, leaning, gapped, stacked flat.
// o: rows [{h, ...}] sum(h + 4) = S; ups [x...] (4 wide); wr, hr (fractions of the bay), gap, lean, flat, series, pal, deco(weights), seed
export function bookcase(im, o) {
  const S = im.w, rnd = rng(o.seed ?? 1), pal = o.pal || BOOKS, ups = o.ups || [];
  let y0 = o.y0 ?? 0;
  o.rows.forEach((row, ri) => {
    const h = row.h, yb = y0 + h - 1, r = { ...o, ...row }, wr = r.wr || [3, 7], hr = r.hr || [0.55, 0.95];
    // back board and the plank below
    for (let y = y0; y < y0 + h; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(WD, y - y0 < 2 ? 0 : 1));
    const pt = [5, 4, 3, 1]; if (!row.noPlank) for (let j = 0; j < 4; j++) for (let x = 0; x < S; x++) P(im, x, y0 + h + j, idx(WD, pt[j] - ((x + (ri * 13)) % 40 === 0 ? 1 : 0)));
    const segs = ups.length ? ups.map((u, k) => [u + 4, (ups[(k + 1) % ups.length] + (k + 1 >= ups.length ? S : 0))]) : [[0, S]];
    for (const [sx, ex] of segs) {
      let x = sx, ser = 0, sc = pal[0], sh = 0, sw = 0, sd = 'plain';
      while (x < ex) {
        const rem = ex - x; if (rem < 3) { for (let i = 0; i < rem; i++) for (let j = 0; j < 3; j++) { /* sliver of back showing */ } break; }
        const q = rnd();
        if (q < (r.gap ?? 0.08) && rem > 7) { x += 2 + Math.floor(rnd() * (r.gapMax ?? 6)); ser = 0; continue; }
        if (q < (r.gap ?? 0.08) + (r.flat ?? 0) && rem >= 11 && h > 12) { const w = Math.min(rem, 9 + Math.floor(rnd() * 8)); flatStack(im, rnd, x, yb, w, 1 + Math.floor(rnd() * 3), pal); x += w; ser = 0; continue; }
        if (ser <= 0) { ser = rnd() < (r.series ?? 0.5) ? 2 + Math.floor(rnd() * 5) : 1; sc = pal[Math.floor(rnd() * pal.length)]; sh = Math.round(h * (hr[0] + rnd() * (hr[1] - hr[0]))); sw = wr[0] + Math.floor(rnd() * (wr[1] - wr[0] + 1)); const D = r.deco || ['plain', 'bands', 'label', 'cords', 'both']; sd = D[Math.floor(rnd() * D.length)]; }
        ser--;
        let w = Math.max(wr[0] - 1, sw + (rnd() < 0.3 ? (rnd() < 0.5 ? -1 : 1) : 0)), bh = Math.max(6, Math.min(h - 1, sh + (rnd() < 0.3 ? Math.floor(rnd() * 3) - 1 : 0)));
        if (ex - x - w < 3) w = ex - x;
        let lean = 0;
        if (w >= 4 && rnd() < (r.lean ?? 0.06) && rem > w + 8) { lean = (rnd() < 0.5 ? -1 : 1) * (2 + Math.floor(rnd() * 3)); if (lean < 0) x += -lean + 1; }
        book(im, x, yb, w, bh, sc, lean, sd); x += w;
        if (lean > 0) x += lean + Math.floor(rnd() * 2);
      }
    }
    for (const u of ups) for (let y = y0; y < y0 + h + 4; y++) for (let i = 0; i < 4; i++) P(im, u + i, y, idx(WD, [2, 3, 4, 5][i] - (i === 0 && y % 2 ? 0 : 0)));
    y0 += h + 4;
  });
}
export const sumRows = (hs) => hs.map((h) => ({ h }));
// The texture repeats, so where it is cut is free: roll the picture so the seam falls where its neighbours already agree.
const dd = (a, b) => Math.abs((a & 255) - (b & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255));
export function settle(im) {
  const S = im.w, col = (x0, x1) => { let s = 0; for (let y = 0; y < S; y++) s += dd(im.d[y * S + wrap(x0, S)], im.d[y * S + wrap(x1, S)]); return s; };
  const row = (y0, y1) => { let s = 0; for (let x = 0; x < S; x++) s += dd(im.d[wrap(y0, S) * S + x], im.d[wrap(y1, S) * S + x]); return s; };
  let rx = 0, ry = 0, bx = col(S - 1, 0), by = row(S - 1, 0);
  for (let s = 1; s < S; s++) { const c = col(s - 1, s); if (c < bx * 0.7) { bx = c; rx = s; } const r = row(s - 1, s); if (r < by * 0.7) { by = r; ry = s; } }
  if (!rx && !ry) return im;
  const out = new Img(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) out.d[y * S + x] = im.d[wrap(y + ry, S) * S + wrap(x + rx, S)];
  return out;
}
// shift a painted pixel along its own ramp (stays on the palette)
const RAMPS = [...Object.values(E), ...Object.values(HP), ...Object.values(Z)].filter(Array.isArray), MAP = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!MAP.has(c)) MAP.set(c, [R, i]); });
export const lift = (im, x, y, d) => { const c = G(im, x, y), e = MAP.get(c); if (e) P(im, x, y, idx(e[0], e[1] + d)); };
// a smooth periodic field in about [-1, 1] over an S square torus (whole-number frequencies)
export function field(seed, S, n = 4, mf = 3) {
  const T = []; for (let k = 0; k < n; k++) { let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mf), fy = Math.round((hash(k, 2, seed) * 2 - 1) * mf); if (!fx && !fy) fx = 1; T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.3 * (Math.abs(fx) + Math.abs(fy)))]); }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos((6.2832 * (fx * x + fy * y)) / S + ph); return s / norm; };
}
// 3 x 5 digits for plaques
export const DIG = ['xxx|x.x|x.x|x.x|xxx', '.x.|xx.|.x.|.x.|xxx', 'xxx|..x|xxx|x..|xxx', 'xxx|..x|xxx|..x|xxx', 'x.x|x.x|xxx|..x|..x', 'xxx|x..|xxx|..x|xxx', 'xxx|x..|xxx|x.x|xxx', 'xxx|..x|..x|.x.|.x.', 'xxx|x.x|xxx|x.x|xxx', 'xxx|x.x|xxx|..x|xxx'];
export const digit = (im, x, y, d, c) => glyph(im, x, y, DIG[d].replace(/x/g, 'x'), { x: c });
// an open scroll end / a vellum scroll seen end-on
export function scrollEnd(im, cx, cy, r, rib, o = {}) {
  for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r + 0.3) continue; const l = (x * 0.5 - y * 0.6); P(im, cx + x, cy + y, d > r - 0.6 ? (l > 0 ? o.R[1] : o.R[0]) : (l > 1 ? o.R[2] : o.R[1])); }
  P(im, cx, cy, o.R[0]); P(im, cx - 1, cy, o.R[0]); P(im, cx, cy - 1, o.R[0]); P(im, cx + 1, cy + 1, o.R[0]);
  if (rib) { P(im, cx + r, cy + 1, rib[3]); P(im, cx + r + 1, cy + 2, rib[2]); }
}
