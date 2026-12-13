// The Cloister's large-piece kit: marble blocks with courses and veins, fluted shafts, capitals, arches, water.
export * from './_scenery_kit.mjs';
import { Img, E, M, BZ, hash, idx, block, veins, moss, GR, WT, done, dn, cylTone, Shape, render } from './_scenery_kit.mjs';
// a marble block: lit top and east face; optional courses (o.course rows high, staggered joints), veins and moss
export function mblock(img, x, y, w, h, b = 5, o = {}) {
  block(img, x, y, w, h, M, b, o);
  if (o.course) for (let k = 1, yy = y + o.course; yy < y + h - 1; yy += o.course, k++) { img.hline(x + 1, x + w - 2, yy, M[Math.max(1, b - 3)]); img.hline(x + 1, x + w - 2, yy - 1, M[Math.min(7, b + 1)]);
    const jw = o.jw || 26; for (let xx = x + ((k % 2) ? jw / 2 : 0) + jw; xx < x + w - 2; xx += jw) img.vline(Math.round(xx), yy - o.course + 1, yy - 1, M[Math.max(1, b - 3)]); }
  if (o.veins !== false) veins(img, x, y, w, h, (o.seed || 1) + x, Math.max(1, Math.round(w / 22)));
  if (o.moss) moss(img, x, y, w, h, (o.seed || 1) + 3, o.moss);
  return img;
}
// a fluted column shaft, banded across its width, flutes every 3 px
export function fluted(img, x, y, w, h, b = 5) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone((i + 0.5) / w); if ((i % 3) === 0 && w > 6) t -= 1; if (j === 0) t += 1; if (j === h - 1) t -= 1; img.px(x + i, y + j, idx(M, t)); } }
// a capital: abacus slab over a flared echinus, w wide, 8 tall
export function capital(img, cx, y, w, b = 5) { mblock(img, cx - (w >> 1), y, w, 3, b, { veins: false }); for (let j = 0; j < 5; j++) { const hw = w / 2 - 1 - (4 - j) * 0.6; for (let i = Math.round(-hw); i < Math.round(hw); i++) img.px(cx + i, y + 3 + j, idx(M, b + cylTone((i + hw) / (2 * hw)) - (j > 3 ? 1 : 0))); } }
// a round arch ring: centre (cx, cy), outer radius r, thickness t; only above the spring line cy
export function ringArch(img, cx, cy, r, t, b = 5) { for (let y = cy - r - 1; y <= cy; y++) for (let x = cx - r - 1; x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r || d < r - t) continue; const l = ((x + 0.5 - cx) - (y + 0.5 - cy)) / (d * 1.41 + 0.01); img.px(x, y, idx(M, b + (l > 0.6 ? 2 : l > 0.2 ? 1 : l > -0.3 ? 0 : -1) - (d < r - t + 1.2 ? 1 : 0))); } }
// falling water: thin vertical streams from (x0..x1) over y0..y1, gaps and glints
export function falls(img, x0, x1, y0, y1, step = 3, seed = 1) { for (let x = x0; x <= x1; x += step) for (let y = y0; y < y1; y++) { const h = hash(x, y >> 2, seed); if (h < 0.18) continue; img.px(x, y, h > 0.8 ? E.glass[5] : h > 0.45 ? E.glass[4] : WT[3]); } }
// a still water surface: a band y0..y1 across x0..x1 with level glints
export function pool(img, x0, x1, y0, y1, seed = 1) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = (y - y0) / Math.max(1, y1 - y0), h = hash(x >> 2, y, seed); img.px(x, y, v < 0.25 ? (h > 0.6 ? E.glass[4] : WT[3]) : v < 0.6 ? WT[2] : WT[1]); } for (let x = x0 + 3; x < x1 - 3; x += 9 + (x % 5)) img.hline(x, x + 2 + (x % 3), y0, E.glass[5]); }
