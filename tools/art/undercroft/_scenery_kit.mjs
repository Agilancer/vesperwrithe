// Undercroft scenery and large kit: the Keep's shared small painters plus the cellar's own: casks, bottles, crocks, sacks,
// hams, cheeses, candles in holders, brick, rope. Light from the upper right; master ramps only.
import * as K from '../keep/_scenery_kit.mjs';
export * from '../keep/_scenery_kit.mjs';
import { Img, Shape, render, idx, hash, cylTone, E, Z, Wd, I, Ea, W, G, BR, GB, Rg, CP, HL, St, Lt, FL, DP, block, done } from '../keep/_scenery_kit.mjs';

export const GS = E.grass, PL = E.pool, MR = E.marble;
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));

// a barrel / cask standing: staves with seams, bulge, iron or ash hoops. y0..y1 rows, hwT end half-width, hwM belly half-width
export function cask(img, cx, y0, y1, hwT, hwM, o = {}) {
  const H = y1 - y0, R = o.R || Wd, b = o.b ?? 3, N = o.N ?? 7, seed = o.seed ?? 1;
  const hws = [];
  for (let j = 0; j < H; j++) { const v = (j + 0.5) / H, k = 1 - Math.pow(2 * v - 1, 2); hws.push(hwT + (hwM - hwT) * k); }
  for (let j = 0; j < H; j++) { const hw = hws[j], xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    const sv = (x) => Math.floor((Math.asin(clampN((x + 0.5 - cx) / hw, -1, 1)) + Math.PI / 2) / Math.PI * N - 0.001);
    for (let x = xa; x < xb; x++) { const u = (x + 0.5 - cx) / hw; let t = b + cylTone((u + 1) / 2) + (hash(sv(x), seed) > 0.62 ? 1 : 0) - (hash(sv(x), seed + 3) > 0.8 ? 1 : 0);
      if (x > xa && sv(x) !== sv(x - 1)) t -= 2; if (j === 0) t += 2; else if (j === 1) t += 1; if (j === H - 1) t -= 1;
      if (!o.noGrain && hash(sv(x), Math.floor((j + sv(x) * 5) / 7), seed + 9) > 0.86) t -= 1;
      img.px(x, y0 + j, idx(R, t)); } }
  for (const f of (o.hoops || [0.12, 0.3, 0.7, 0.88])) { const j0 = Math.round(y0 + f * H), hh = o.hh ?? 2;
    for (let q = 0; q < hh; q++) { const j = j0 + q - y0; if (j < 0 || j >= H) continue; const hw = hws[j], xa = Math.round(cx - hw), xb = Math.round(cx + hw);
      for (let x = xa; x < xb; x++) { const u = (x + 0.5 - cx) / hw; img.px(x, y0 + j, idx(o.HR || I, (o.hb ?? 3) + cylTone((u + 1) / 2) - (q === hh - 1 ? 1 : 0))); } } }
  return img;
}
// a hoop-bound barrel head seen as a flat disc face-on (for a cask lying on its side, ends toward us it is not used: side-on only)
// a barrel lying on its side (side-on): staves run horizontally; belly bulges up and down
export function caskH(img, x0, cy, len, rT, rM, o = {}) {
  const R = o.R || Wd, b = o.b ?? 3, N = o.N ?? 6, seed = o.seed ?? 2;
  for (let i = 0; i < len; i++) { const v = (i + 0.5) / len, r = rT + (rM - rT) * (1 - Math.pow(2 * v - 1, 2)), ya = Math.round(cy - r), yb = Math.round(cy + r);
    const sv = (y) => Math.floor((Math.asin(clampN((y + 0.5 - cy) / r, -1, 1)) + Math.PI / 2) / Math.PI * N - 0.001);
    for (let y = ya; y < yb; y++) { const u = (y + 0.5 - cy) / r; const v2 = (u + 1) / 2; let t = b + (v2 < 0.15 ? 2 : v2 < 0.4 ? 2 : v2 < 0.62 ? 1 : v2 < 0.86 ? 0 : -1) + (hash(sv(y), seed) > 0.6 ? 1 : 0);
      if (y > ya && sv(y) !== sv(y - 1)) t -= 2; if (i === 0) t -= 1; if (i === len - 1) t += 1; if (hash(Math.floor(i / 6), sv(y), seed + 4) > 0.88) t -= 1; img.px(x0 + i, y, idx(R, t)); } }
  for (const f of (o.hoops || [0.12, 0.3, 0.7, 0.88])) { const i0 = Math.round(x0 + f * len);
    for (let q = 0; q < 2; q++) { const i = i0 + q - x0; if (i < 0 || i >= len) continue; const v = (i + 0.5) / len, r = rT + (rM - rT) * (1 - Math.pow(2 * v - 1, 2));
      for (let y = Math.round(cy - r); y < Math.round(cy + r); y++) { const u = (y + 0.5 - cy) / r; img.px(x0 + i, y, idx(o.HR || I, 3 + (u < -0.5 ? 2 : u < 0 ? 1 : u < 0.5 ? 0 : -1) - (q === 1 ? 1 : 0))); } } }
  return img;
}
// a wine bottle standing: dark green glass, high shoulders, a punt shadow, foil or wax at the neck. h about 14 px for 30 cm
export function bottle(img, cx, yb, h = 14, o = {}) {
  const R = o.R || GS, bw = o.bw ?? 3, nh = Math.round(h * 0.38), sh = Math.round(h * 0.2), top = yb - h;
  for (let j = 0; j < h; j++) { const y = top + j; let hw; if (j < nh) hw = 1; else if (j < nh + sh) hw = 1 + (bw - 1) * (j - nh + 1) / sh; else hw = bw;
    const xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    for (let x = xa; x < xb; x++) { const u = (x + 0.5 - cx) / hw; let t = 2 + (u > 0.35 ? 2 : u > -0.2 ? 1 : u < -0.7 ? -1 : 0); if (j === h - 1) t -= 1; if (u > 0.35 && j > nh + 1 && j < h - 3 && (j - nh) % 5 !== 0) t = 4; img.px(x, y, idx(R, t)); } }
  const c = o.cap || 'wax'; const cc = c === 'wax' ? CP : c === 'foil' ? BR : W;
  for (let j = 0; j < 3; j++) for (let x = Math.round(cx - 1); x < Math.round(cx + 1); x++) img.px(x, top + j, idx(cc, c === 'foil' ? 4 : 2 + (x > cx - 1 ? 1 : 0)));
  if (o.label) for (let j = 0; j < 4; j++) for (let x = Math.round(cx - bw); x < Math.round(cx + bw); x++) img.px(x, yb - 7 + j, W[x > cx ? 2 : 1]);
  return img;
}
// a bottle lying on its side, neck to the right (dir 1) or left (-1)
export function bottleH(img, x, yc, len = 14, o = {}) {
  const R = o.R || GS, dir = o.dir ?? 1, bw = o.bw ?? 3, nl = Math.round(len * 0.36), sl = Math.round(len * 0.2);
  for (let i = 0; i < len; i++) { const k = dir > 0 ? len - 1 - i : i; let hw; if (k < nl) hw = 1; else if (k < nl + sl) hw = 1 + (bw - 1) * (k - nl + 1) / sl; else hw = bw;
    for (let y = Math.round(yc - hw); y < Math.round(yc + hw); y++) { const u = (y + 0.5 - yc) / hw; let t = 2 + (u < -0.4 ? 2 : u < 0.2 ? 1 : u > 0.65 ? -1 : 0); if (k === len - 1) t -= 1; img.px(x + i, y, idx(R, t)); } }
  const k0 = dir > 0 ? x + len - 3 : x; for (let i = 0; i < 3; i++) for (let y = Math.round(yc - 1); y < Math.round(yc + 1); y++) img.px(k0 + i, y, idx(CP, 2 + (y > yc - 1 ? 1 : 0)));
  return img;
}
// a stoneware crock / jar by lathe profile (rows from the top): salt glaze, a lip, a belly, a band
export function crock(img, cx, y0, h, hwB, o = {}) {
  const R = o.R || Ea, b = o.b ?? 4, sh = new Shape(img.w, img.h), lip = o.lip ?? 1;
  const P = [[0, hwB * 0.78 + lip], [1, hwB * 0.78 + lip], [2, hwB * 0.74], [Math.round(h * 0.2), hwB * 0.92], [Math.round(h * 0.55), hwB], [Math.round(h * 0.88), hwB * 0.9], [h - 1, hwB * 0.78], [h, hwB * 0.78]].map(([y, w]) => [y0 + y, w]);
  sh.turn(cx, P, 1); render(img, sh, { 1: { R, b, mode: 'cyl', hi: 2 } });
  if (o.band !== false) for (let x = Math.round(cx - hwB); x < Math.round(cx + hwB); x++) if (sh.get(x, y0 + Math.round(h * 0.34))) img.px(x, y0 + Math.round(h * 0.34), idx(R, b - 2));
  if (o.mouth) for (let x = Math.round(cx - hwB * 0.7); x < Math.round(cx + hwB * 0.7); x++) img.px(x, y0, o.mouth);
  return sh;
}
// a sack of grain standing, tied at the neck, lumpy folds; ramp Z.ragB by default
export function sack(img, cx, yb, w, h, o = {}) {
  const R = o.R || Z.ragB, b = o.b ?? 2, top = yb - h, neckH = Math.round(h * 0.22), hwB = w / 2;
  for (let j = 0; j < h; j++) { const v = j / h; let hw; if (j < neckH) hw = 2 + (j > neckH - 3 ? (j - neckH + 3) * 0.6 : 0) + (j === 0 ? 1 : 0); else hw = hwB * (0.62 + 0.38 * Math.sin(Math.min(1, (j - neckH + 2) / (h * 0.5)) * Math.PI / 2)); if (j > h - 3) hw -= (j - (h - 3)) * 0.5;
    const lean = o.lean ? (neckH - j) * o.lean * 0.1 : 0, xa = Math.round(cx + lean - hw), xb = Math.round(cx + lean + hw);
    for (let x = xa; x < xb; x++) { const u = (x + 0.5 - cx - lean) / hw; let t = b + (u > 0.45 ? 1 : u < -0.55 ? -1 : 0); if (j > neckH && hash(Math.floor((x + j * 0.6) / 3), Math.floor(j / 5), o.seed ?? 3) > 0.74) t += (u > 0 ? 1 : -1); if (j === neckH + 1) t -= 1; if (j === h - 1) t -= 1; if (j < 2) t += 1; img.px(x, top + j, idx(R, t)); } }
  for (let x = Math.round(cx - 2); x < Math.round(cx + 2); x++) img.px(x, top + neckH, idx(Lt, 3 + (x > cx ? 1 : 0)));
  return img;
}
// a hung ham in a muslin cover or bare: a tapering lobe from the hock to the round, string wound round, a bone knuckle
export function ham(img, cx, y, o = {}) {
  const h = o.h ?? 24, hwM = o.w ?? 6, sh = new Shape(img.w, img.h), R = o.R || Wd, b = o.b ?? 2, top = y + 5;
  const H = h - 5, P = [[0, 1.6], [Math.round(H * 0.12), 2.6], [Math.round(H * 0.3), hwM * 0.9], [Math.round(H * 0.5), hwM], [Math.round(H * 0.75), hwM * 0.92], [Math.round(H * 0.92), hwM * 0.6], [H, 0.8]].map(([yy, w]) => [top + yy, w]);
  sh.turn(cx, P, 1); render(img, sh, { 1: { R, b, mode: 'cyl', hi: 1 } });
  if (o.cloth) { for (let yy = Math.round(H * 0.22); yy < H; yy++) for (let x = Math.round(cx - hwM); x < Math.round(cx + hwM); x++) if (sh.get(x, top + yy)) { const u = (x - cx + hwM) / (hwM * 2), f = Math.sin((x + yy * 0.3) / 2.2); img.px(x, top + yy, idx(GB, 3 + (u > 0.65 ? 1 : u < 0.2 ? -1 : 0) + (f > 0.5 ? 1 : f < -0.6 ? -1 : 0))); }
    for (let yy = Math.round(H * 0.3); yy < H - 1; yy++) img.px(Math.round(cx) + 1, top + yy, GB[1]); }   // the stitched seam
  else for (let x = Math.round(cx - hwM * 0.5); x < Math.round(cx + hwM * 0.5); x++) if (sh.get(x, top + Math.round(H * 0.84))) img.px(x, top + Math.round(H * 0.84), idx(R, b - 1));
  for (const f of [0.2, 0.5]) { const yy = top + Math.round(H * f); for (let x = Math.round(cx - hwM - 1); x < Math.round(cx + hwM + 1); x++) if (sh.get(x, yy)) img.px(x, yy, idx(Lt, 3 + (x > cx ? 1 : 0))); }
  // the bone shank above the hock, a twine loop over it
  for (let j = 0; j < 5; j++) { img.px(Math.round(cx) - 1, y + j, Z.bone[2]); img.px(Math.round(cx), y + j, Z.bone[3]); }
  img.px(Math.round(cx) - 1, y, Z.bone[1]); img.px(Math.round(cx) - 2, y + 3, Lt[3]); img.px(Math.round(cx) + 1, y + 3, Lt[4]); img.px(Math.round(cx) - 2, y + 1, Lt[3]); img.px(Math.round(cx) + 1, y + 1, Lt[4]);
  return sh;
}
// a cheese wheel, side-on: a flat cylinder; rind tone b of ramp R; optional wedge cut out showing the paste
export function cheese(img, x, y, w, h, o = {}) {
  const R = o.R || BR, b = o.b ?? 4;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = (j + 0.5) / h; let t = b + (v < 0.2 ? 1 : v < 0.7 ? 0 : -1) + (i > w - 3 ? 0 : 0) + (i < 2 ? -1 : 0) + (i >= w - 2 ? 1 : 0); if (j === 0) t += 1; if (j === h - 1) t -= 1;
    const wedge = o.cut && i > w - o.cut && j > 0 && j < h - 1; img.px(x + i, y + j, wedge ? (j === 1 ? W[2] : W[1 + (j > h / 2 ? 0 : 1)]) : idx(R, t)); }
  if (o.holes) for (const [hx, hy] of o.holes) { img.px(x + hx, y + hy, W[0]); }
  return img;
}
// a candle standing in a holder: wax stub with a wick; returns the flame point [x, y]
export function candleAt(img, x, yb, h = 6, o = {}) {
  for (let j = 0; j < h; j++) { img.px(x, yb - 1 - j, W[1 + (o.old ? 0 : 0)]); img.px(x + 1, yb - 1 - j, W[2]); }
  if (o.drip) { img.px(x - 1, yb - 3, W[1]); img.px(x - 1, yb - 4, W[1]); img.px(x - 1, yb - 2, W[0]); }
  img.px(x, yb - h - 1, I[1]); img.px(x + 1, yb - h - 1, I[2]);
  return [x + 1, yb - h - 1];
}
// an iron dish (candle saucer) seen side-on with a ring handle
export function saucer(img, cx, y, hw = 5, R = I, b = 3) {
  for (let i = -hw; i < hw; i++) { const u = (i + 0.5) / hw; img.px(cx + i, y, idx(R, b + (u > 0 ? 2 : 0))); img.px(cx + i, y + 1, idx(R, b - 1 + (u > 0 ? 1 : 0))); }
  for (let i = -hw + 2; i < hw - 2; i++) img.px(cx + i, y + 2, idx(R, b - 1));
}
// a bit of coiled rope, side-on: loops banded
export function rope(img, x, y, w, h, R = Ea, b = 3) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.abs((i + 0.5) / w * 2 - 1), ye = Math.abs((j + 0.5) / h * 2 - 1); if (e * e + ye * ye > 1.02) continue; const band = (i + (j >> 1) * 2) % 4; img.px(x + i, y + j, idx(R, b + (band < 2 ? 1 : -1) + (i > w * 0.6 ? 1 : 0) - (j > h * 0.7 ? 1 : 0))); }
}
// brick courses: red-brown fired brick in 4 px courses (cellar brick), lit tops
export function brick(img, x, y, w, h, o = {}) {
  const R = o.R || E.hall, b = o.b ?? 3, ch = o.ch ?? 4, bw = o.bw ?? 8, seed = o.seed ?? 5;
  for (let c = 0, yy = 0; yy < h; c++, yy += ch) { const off = (c % 2) * (bw >> 1);
    for (let j = 0; j < Math.min(ch, h - yy); j++) for (let i = 0; i < w; i++) { const bi = Math.floor((i + off) / bw), pi = (i + off) - bi * bw; let t = b + (hash(bi, c, seed) > 0.7 ? 1 : hash(bi, c, seed + 1) < 0.25 ? -1 : 0);
      if (j === ch - 1 || pi === 0) t = b - 2; else if (j === 0) t += 1; else if (pi === bw - 1) t -= 1; img.px(x + i, y + yy + j, idx(R, t)); } }
  return img;
}
// planks (vertical boards) with seams and nails
export const boards = (img, x, y, w, h, o = {}) => K.oak(img, x, y, w, h, o.b ?? 3, { bs: o.bs ?? 5, seed: o.seed ?? 2, vert: o.vert !== false, R: o.R });
// iron hoop band across a rect (flat, front view)
export function band(img, x, y, w, h, R = I, b = 3) { block(img, x, y, w, h, R, b, { hi: 1 }); }
// a turned wooden leg
export const leg = (img, x, y, h, w = 3, b = 3) => K.postV(img, x, y, w, h, Wd, b);
// a bone-handled / wooden handle line with a tone
export const hand = (img, x0, y0, x1, y1, R = Wd, b = 3) => K.rod(img, x0, y0, x1, y1, R, b, 2);
// a tiny tankard or beaker: w x h, wood or pewter
export function mug(img, x, yb, w = 5, h = 6, R = E.iron, b = 4) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - h + j, idx(R, b + (i === w - 1 ? 1 : i === 0 ? -1 : 0) + (j === 0 ? 1 : 0) - (j === h - 1 ? 1 : 0))); for (let j = 1; j < h - 2; j++) { img.px(x + w, yb - h + j, idx(R, b - 1)); } img.px(x + w, yb - h + 1, idx(R, b)); img.px(x + w, yb - h + h - 3, idx(R, b - 1)); }
// straw: a heap of short strokes in the gold ramp's dull ends (never bright gold)
export function strawHeap(img, x0, x1, yb, h, seed = 3) {
  for (let x = x0; x < x1; x++) { const e = Math.abs((x - x0 + 0.5) / (x1 - x0) * 2 - 1), top = yb - Math.round(h * (1 - e * e) * (0.8 + 0.2 * hash(x >> 1, seed)));
    for (let y = top; y < yb; y++) { const k = (x * 3 + y * 5 + Math.floor(y / 3) * 7) % 7; img.px(x, y, idx(E.bronze, 3 + (k < 2 ? 2 : k < 4 ? 1 : 0) - (y > yb - 3 ? 1 : 0))); } }
}
export { Img, Shape, render, idx, hash, cylTone, done };
// a straight-sided staved vessel (bucket, churn, pail, tub): half-widths taper from hwTop to hwBot, staves with seams, hoops at fractions
export function staved(img, cx, y0, y1, hwTop, hwBot, o = {}) {
  const H = y1 - y0, R = o.R || Wd, b = o.b ?? 3, N = o.N ?? 6, seed = o.seed ?? 1;
  const hwAt = (j) => hwTop + (hwBot - hwTop) * (j + 0.5) / H;
  for (let j = 0; j < H; j++) { const hw = hwAt(j), xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    const sv = (x) => Math.floor((Math.asin(clampN((x + 0.5 - cx) / hw, -1, 1)) + Math.PI / 2) / Math.PI * N - 0.001);
    for (let x = xa; x < xb; x++) { const u = (x + 0.5 - cx) / hw; let t = b + cylTone((u + 1) / 2) + (hash(sv(x), seed) > 0.62 ? 1 : 0); if (x > xa && sv(x) !== sv(x - 1)) t -= 2; if (j === 0) t += 2; if (j === H - 1) t -= 1; img.px(x, y0 + j, idx(R, t)); } }
  for (const f of (o.hoops || [0.2, 0.8])) { const j0 = Math.round(y0 + f * H); for (let q = 0; q < (o.hh ?? 2); q++) { const j = j0 + q - y0; if (j < 0 || j >= H) continue; const hw = hwAt(j); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; img.px(x, y0 + j, idx(o.HR || I, 3 + cylTone((u + 1) / 2) - (q ? 1 : 0))); } } }
  return img;
}
// a split, flat dried fish hung by the tail: a forked tail, a flat body opened down the belly (ribs showing), a head with a thread hole
export function fish(img, cx, y, len = 28, R = BR, b = 3) {
  const hwAt = (j) => { const t = j / len; if (t < 0.12) return 3.4; if (t < 0.2) return 2; if (t < 0.55) return 2 + (t - 0.2) / 0.35 * 3.6; if (t < 0.82) return 5.6 - (t - 0.55) * 4; return 4.5 - (t - 0.82) * 12; };
  for (let j = 0; j < len; j++) { const t = j / len, hw = Math.max(1.5, hwAt(j));
    for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - cx + hw) / (hw * 2);
      if (t < 0.12 && Math.abs(x + 0.5 - cx) < 0.9 && j > 1 + Math.round(t * 6)) continue;   // the fork of the tail
      let tn = b + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0);
      if (t > 0.2 && t < 0.78 && Math.abs(x + 0.5 - cx) < hw * 0.32) tn = b - 2 + ((j % 3 === 0) ? 2 : 0);   // the opened belly and its rib stubs
      if (t >= 0.82) tn = b + (u > 0.6 ? 1 : 0) - (j > len - 3 ? 1 : 0);
      img.px(x, y + j, idx(R, tn)); } }
  img.px(Math.round(cx) - 1, y + Math.round(len * 0.9), R[0]); img.px(Math.round(cx), y + Math.round(len * 0.9), R[0]); img.px(Math.round(cx) + 1, y + Math.round(len * 0.9) - 1, R[1]);
}
