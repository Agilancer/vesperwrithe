// The Barbican's extras kit: soot-dark dressed granite, black iron, pale-oak guard-post timber, cinders, red pennant cloth.
// Master ramps only. One light, upper right (the moon); fire is never baked in (lights carry `flames`).
import { Img, Shape, render, outline, idx, hash, block, flame, chainV, chainS, E, Z, up, dn, cylTone, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, flame, chainV, chainS, E, Z, up, dn, cylTone, lerp };
export const ST = E.stone, DP = E.deep, IR = E.iron, WD = E.wood, BK = E.bark, EA = E.earth, FL = E.flame, GD = E.gold, GL = E.glass,
  CP = E.carpet, SK = E.sky, WX = E.wax, MS = E.mist, GR = E.grass, LF = E.leaf, MN = E.moon;
export const OL = ST[0];
export const done = (img, o) => outline(img, OL, o);
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
// an item: a w x h picture painted by fn(img) (which may return { img, flames })
export const D = (k, title, at, w, h, fn, layer = 'back') => ({ k, title, at, layer, paint: () => { const img = new Img(w, h); const r = fn(img); return r || img; } });
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const lineC = (img, x0, y0, x1, y1, c, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); } };
// darken (d < 0) or lighten what is already drawn
export const tint = (img, x, y, d) => { if (img.a(x, y)) img.px(x, y, d < 0 ? dn(img.get(x, y), -d) : up(img.get(x, y), d)); };
// irregular blob: fn(x, y, d, u, v), d 0 at the heart to 1 at the ragged edge
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }
// a dressed stone block: lit top row, lit right edge, dark left and underside
export function blk(img, x, y, w, h, b = 3, hi = 2) { block(img, x, y, w, h, ST, b, { hi }); }
// ashlar in courses of ch, blocks bw..bw+8 long, a drafted margin round a rougher boss on the bigger blocks
export function ashlar(img, x, y, w, h, o = {}) { const ch = o.ch ?? 11, b = o.b ?? 3, seed = o.seed ?? 1, bw = o.bw ?? 18;
  for (let c = 0, yy = 0; yy < h; c++, yy += ch) { const hh = Math.min(ch, h - yy); let xx = -Math.floor(hash(c, seed) * bw);
    while (xx < w) { const ww = bw + Math.floor(hash(c + xx, seed, 4) * 9), r = hash(xx, c, seed), tone = b + (r > 0.75 ? 1 : r < 0.22 ? -1 : 0);
      for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const X = xx + i; if (X < 0 || X >= w) continue; let t = tone;
        if (j === hh - 1 || i === 0) t = b - 2; else if (j === 0) t = tone + 2; else if (i === ww - 1) t = tone + 1; else if (hh >= 10 && ww >= 14 && j >= 3 && j <= hh - 3 && i >= 3 && i <= ww - 3) { t = tone - 1; if (j === 3 || i === ww - 3) t = tone; if (j === hh - 3 || i === 3) t = tone - 2; }
        img.px(x + X, y + yy + j, idx(ST, t)); }
      xx += ww; } } return img; }
// soot: darken streaks (columns) running down from y0 over what is drawn
export function sootRun(img, x0, x1, y0, y1, seed, dens = 0.5) {
  for (let x = x0; x <= x1; x++) { if (hash(x >> 1, seed, 3) > dens) continue; const L = 6 + Math.floor(hash(x, seed, 4) * (y1 - y0 - 6)), d = hash(x >> 1, seed, 8) > 0.5 ? -2 : -1; for (let y = y0; y < Math.min(y1, y0 + L); y++) tint(img, x, y, y > y0 + L - 4 ? -1 : d); } }
// rust: ochre-brown groups over iron or stone
export function rustRun(img, x, y0, len, w, seed) { let ox = 0;
  for (let j = 0; j < len; j++) { if (j > 3 && hash(j >> 1, seed, 7) > 0.8) ox += hash(j, seed, 2) > 0.5 ? 1 : -1; for (let i = 0; i < w; i++) { const t = j < 4 ? 4 : j < len - 6 ? 3 : 2; img.px(x + ox + i, y0 + j, i === w - 1 && j < len - 5 ? EA[4] : EA[t > 3 ? 4 : 3]); } } }
// a rivet / bolt head: lit top-right, dark below-left
export const bolt = (img, x, y) => { img.px(x, y, IR[4]); img.px(x + 1, y, IR[5]); img.px(x, y + 1, IR[1]); img.px(x + 1, y + 1, IR[2]); };
// iron bar or band, lit on top and right
export function bar(img, x, y, w, h, b = 3) { block(img, x, y, w, h, IR, b, { hi: 2 }); }
// pale oak boards: vertical (or horizontal) planks with seams and grain runs
export function boards(img, x, y, w, h, o = {}) { const b = o.b ?? 3, seed = o.seed ?? 1, bw = o.bw ?? 6, vert = o.vert ?? true;
  if (vert) { for (let i = 0; i < w; i++) { const k = Math.floor(i / bw), r = i % bw, tone = b + (hash(k, seed, 2) > 0.7 ? 1 : hash(k, seed, 3) < 0.25 ? -1 : 0);
      for (let j = 0; j < h; j++) { let t = tone; if (r === 0) t = b - 2; else if (r === bw - 1) t = tone + 1; else if (hash(i, j >> 2, seed) > 0.86) t = tone - 1; img.px(x + i, y + j, idx(WD, t)); } } }
  else { for (let j = 0; j < h; j++) { const k = Math.floor(j / bw), r = j % bw, tone = b + (hash(k, seed, 2) > 0.7 ? 1 : hash(k, seed, 3) < 0.25 ? -1 : 0);
      for (let i = 0; i < w; i++) { let t = tone; if (r === 0) t = tone + 1; else if (r === bw - 1) t = b - 2; else if (hash(i >> 2, j, seed) > 0.86) t = tone - 1; img.px(x + i, y + j, idx(WD, t)); } } }
  return img; }
// a squared timber: lit top/right, dark left/bottom, grain streaks
export function oak(img, x, y, w, h, o = {}) { const b = o.b ?? 3, seed = o.seed ?? 1, vert = o.vert ?? h > w;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += 1; else if (j === h - 1) t -= 1; if (i === w - 1) t += vert ? 1 : 0; else if (i === 0) t -= vert ? 1 : 0; img.px(x + i, y + j, idx(WD, t)); }
  const n = Math.round(w * h / 24);
  for (let k = 0; k < n; k++) { const L = 3 + Math.floor(hash(k, seed, 3) * 6);
    if (vert) { const gx = 1 + Math.floor(hash(k, seed, 1) * Math.max(1, w - 2)), gy = Math.floor(hash(k, seed, 2) * Math.max(1, h - L)); for (let i = 0; i < L; i++) img.px(x + gx, y + gy + i, idx(WD, b - 1)); }
    else { const gy = 1 + Math.floor(hash(k, seed, 2) * Math.max(1, h - 2)), gx = Math.floor(hash(k, seed, 1) * Math.max(1, w - L)); for (let i = 0; i < L; i++) img.px(x + gx + i, y + gy, idx(WD, b - 1)); } }
  return img; }
export const peg = (img, x, y, b = 2) => { img.px(x, y, idx(WD, b + 2)); img.px(x + 1, y, idx(WD, b - 1)); img.px(x, y + 1, idx(WD, b - 1)); img.px(x + 1, y + 1, idx(WD, b - 2)); };
// chalk scratches (pale stone-moon tones)
export const CH = [ST[6], ST[7]];
