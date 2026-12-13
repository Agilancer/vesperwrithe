// The Long Library's ledge kit: the Keep's plats kit (mk, slab, fillR, gl, rc ...) plus books, oak and brass.
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, gl, rc, idx, hash, E, Z, HP } from '../keep/_plats_kit.mjs';
import { rng } from '../px.mjs';
import { BOOKS } from './_surfaces_kit.mjs';
export { BOOKS, rng };
export const WD = E.wood, BZ = E.bronze, WX = E.wax, IR = E.iron, HL = E.hall, ST = E.stone, GR = E.grass, VG = E.verdigris, LE = HP.leather, CP = E.carpet, GL = E.glass, DP = E.deep, SK = E.sky;
export const TW = [5, 4, 4, 3, 1];                         // the oak walking slab: pale on the walking row, a lit arris, then a shaded foot
export const oak = (img, n, o = {}) => slab(img, n, o.rows || TW, o.R || WD, (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1 : 0));
// brass chain eyes where the chains meet the ledge
export const eyes = (img, W, y = 1) => { for (const x of [2, W - 6]) { rc(img, x, y, 4, 3, BZ[3]); img.px(x + 1, y, BZ[4]); img.px(x + 2, y, BZ[4]); img.px(x + 1, y + 1, BZ[0]); img.px(x + 2, y + 1, BZ[0]); img.px(x, y + 2, BZ[1]); img.px(x + 3, y + 2, BZ[2]); } };
// one standing book on an Img (foot at row yb)
export function bk(img, x, yb, w, h, c, lean = 0, deco = 'plain') {
  for (let j = 0; j < h; j++) { const off = lean ? Math.round((lean * j) / Math.max(1, h - 1)) : 0, y = yb - j, k = h - 1 - j;
    for (let i = 0; i < w; i++) { let t = c.b + (i === w - 1 ? 1 : i === 0 ? -1 : 0); if (j === h - 1) t += 1; else if (j === 0) t -= 1; let col = idx(c.R, t);
      if ((deco === 'bands' || deco === 'both') && (k === 2 || k === 3 || j === 3 || j === 4)) col = i === w - 1 ? BZ[5] : BZ[3];
      if ((deco === 'label' || deco === 'both') && w >= 4 && h >= 11 && i >= 1 && i <= w - 2 && k >= 4 && k <= 8) col = k === 4 ? WX[0] : k === 8 ? WX[2] : WX[1];
      img.px(x + i + off, y, col); } }
}
// fill one 16 px tile with standing books exactly (widths sum to 16): series of one colour, a gap or a leaner now and then
export function tileBooks(img, x0, yb, hmax, seed, o = {}) {
  const r = rng(seed * 977 + 13), lo = o.hmin ?? Math.round(hmax * 0.6); let x = 0, sc = BOOKS[0], sh = hmax, left = 0;
  while (x < 16) { const rem = 16 - x; let w = (o.wr?.[0] ?? 3) + Math.floor(r() * ((o.wr?.[1] ?? 6) - (o.wr?.[0] ?? 3) + 1)); if (rem - w < 3) w = rem;
    if (left <= 0) { left = 1 + Math.floor(r() * 3); sc = BOOKS[Math.floor(r() * BOOKS.length)]; sh = lo + Math.floor(r() * (hmax - lo + 1)); }
    left--; const D = ['plain', 'bands', 'label', 'both']; bk(img, x0 + x, yb, w, Math.min(sh + (r() < 0.3 ? -1 : 0), hmax), sc, 0, D[Math.floor(r() * 4)]); x += w; }
}
// a stack of lying books, fore-edges to us
export function flatI(img, r, x, yb, w, k) {
  let y = yb; for (let n = 0; n < k; n++) { const c = BOOKS[Math.floor(r() * BOOKS.length)], hh = 3 + Math.floor(r() * 3), sh = Math.floor(r() * 3) - 1, ww = w - Math.floor(r() * 3), sp = r() < 0.5;
    for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const se = sp ? i < 2 : i >= ww - 2; img.px(x + i + sh, y - j, se ? idx(c.R, c.b + (j === 0 ? 1 : j === hh - 1 ? -1 : 0)) : j === 0 ? idx(c.R, c.b + 1) : j === hh - 1 ? idx(c.R, c.b - 1) : WX[j === 1 ? 2 : 1]); }
    y -= hh; }
}
export const brassStud = (img, x, y) => { img.px(x, y, BZ[5]); img.px(x + 1, y, BZ[4]); img.px(x, y + 1, BZ[2]); img.px(x + 1, y + 1, BZ[3]); };
export const pull = (img, cx, y) => { rc(img, cx - 2, y, 5, 2, (i, j) => (j === 0 ? BZ[5] : i === 0 || i === 4 ? BZ[3] : BZ[1])); img.px(cx, y + 2, BZ[2]); };
export const plate = (img, x, y, w, h) => rc(img, x, y, w, h, (i, j) => (j === 0 || j === h - 1 ? BZ[5 - (j ? 2 : 0)] : i === 0 ? BZ[3] : i === w - 1 ? BZ[5] : WX[1]));
export { mk, slab, fillR, gl, rc, idx, hash, E, Z, HP };
