// Barbican prop kit: soot-dark ashlar, black iron, pale-oak plank, cinder earth, red pennant cloth. One light, upper right:
// tops +2, east faces +1, west faces and feet -1; round things banded across their width. Master ramps only, no lone-pixel noise.
import { Img, Shape, render, outline, chainV, chainS, cord, planks, block, idx, hash, cylTone, flame, E, up, dn } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, chainV, chainS, cord, planks, block, idx, hash, cylTone, flame, E, up, dn };
export const ST = E.stone, DP = E.deep, I = E.iron, WD = E.wood, BK = E.bark, EA = E.earth, CP = E.carpet, SK = E.sky, FL = E.flame, GO = E.gold, WX = E.wax, MS = E.mist, HL = E.hall;
export const OL = ST[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const done = (img, o) => outline(img, OL, o);
// a prop: paint fn(img) -> optional flame list; wraps into { img, flames } when it returns an array
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); done(img, o); return Array.isArray(r) ? { img, flames: r } : img; }
export const item = (k, title, at, paint, layer) => ({ k, title, at, paint, ...(layer ? { layer } : {}) });

// lit box: top +hi, east +1, west -1, foot -1
export const box = (img, x, y, w, h, R, b, o = {}) => block(img, x, y, w, h, R, b, o);
// upright cylinder banded across its width (barrel staves, drums, posts, kegs)
export function cylV(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone((i + 0.5) / w); if (j === 0) t += 1; if (j === h - 1) t -= 1; if (o.grain && H(i, (j + (o.seed ?? 0)) >> 3, 4) > 0.84) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// horizontal cylinder (beam, log, pipe): banded across its height
export function cylH(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, t = b + (v < 0.18 ? 2 : v < 0.45 ? 1 : v < 0.75 ? 0 : v < 0.92 ? -1 : -2); for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, t + (o.grain && H(i >> 3, j, 5) > 0.88 ? -1 : 0))); } return img; }
// a thin iron strap/bar, vertical or horizontal, lit on top/right
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
export const line = (img, x0, y0, x1, y1, c) => img.line(x0, y0, x1, y1, c);
// dressed ashlar: courses ch tall, blocks bw..bw+10 wide, lit top arris, dark joints, soot streak columns optional; tone b
export function ash(img, x, y, w, h, o = {}) { const ch = o.ch ?? 10, b = o.b ?? 3, seed = o.seed ?? 1, R = o.R || ST;
  for (let r = 0, yy = y; yy < y + h; r++, yy += ch) { const rh = Math.min(ch, y + h - yy); let xx = x - Math.floor(H(r, seed, 1) * (o.bw ?? 14));
    while (xx < x + w) { const bw = (o.bw ?? 14) + Math.floor(H(xx, r, seed) * 10), base = b + (H(xx, r, seed + 3) > 0.7 ? 1 : H(xx, r, seed + 3) < 0.2 ? -1 : 0);
      for (let j = 0; j < rh; j++) for (let i = 0; i < bw; i++) { const X = xx + i, Y = yy + j; if (X < x || X >= x + w) continue; let t = base; if (j === 0) t += 1; if (i === bw - 1) t -= 2; else if (i === 0) t -= 1; if (j === rh - 1) t -= 2; if (j > 1 && i > 1 && j < rh - 2 && H(X >> 1, Y >> 1, seed + 5) > 0.93) t -= 1; img.px(X, Y, idx(R, t)); }
      xx += bw; } }
  if (o.soot) for (const sx of o.soot) for (let j = 0; j < (o.sootLen ?? 14); j++) for (let i = 0; i < 3 - (j > 8 ? 1 : 0); i++) { const X = sx + i, Y = y + j; if (img.a(X, Y)) img.px(X, Y, idx(R, Math.min(2, b - 1 - (j < 8 ? 1 : 0)))); }
  return img; }
// vertical oak boards: widths bw, grain along the board, dark joints, nail dots in pairs on request
export function boards(img, x, y, w, h, o = {}) { const bw = o.bw ?? 6, b = o.b ?? 3, R = o.R || WD, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = Math.floor(i / bw), p = i % bw; let t = b + (H(k, 3, seed) > 0.55 ? 0 : 1) - 1; if (p === 0) t -= 2; else if (p === bw - 1) t += 1; if (H(k, Math.floor((j + H(k, 9, seed) * 9) / 9), seed + 2) > 0.82) t -= 1; if (j === 0) t += 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// horizontal planks, bh tall
export function planksH(img, x, y, w, h, o = {}) { const bh = o.bh ?? 5, b = o.b ?? 3, R = o.R || WD, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = Math.floor(j / bh), p = j % bh; let t = b + (H(k, 5, seed) > 0.5 ? 0 : 1) - 1; if (p === bh - 1) t -= 2; else if (p === 0) t += 1; if (H(Math.floor((i + H(k, 3, seed) * 13) / 12), k, seed + 4) > 0.84) t -= 1; if (i === w - 1) t += 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a spoked wheel seen side-on: rim ring of thickness rt, hub, n spokes
export function wheel(img, cx, cy, r, o = {}) { const rt = o.rt ?? 3, n = o.n ?? 8, R = o.R || WD, b = o.b ?? 3, hub = o.hub ?? Math.max(3, Math.round(r / 4));
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r || d < r - rt) continue; const l = (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8; img.px(x, y, idx(R, b + (l > r * 0.5 ? 1 : l < -r * 0.5 ? -1 : 0) + (d > r - 1 ? 0 : 0))); }
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + (o.rot ?? 0.2), x1 = cx + Math.cos(a) * (r - rt), y1 = cy + Math.sin(a) * (r - rt); const up_ = Math.sin(a) < 0 && Math.cos(a) > -0.3; img.line(cx, cy, x1, y1, idx(R, b - 1 + (up_ ? 1 : 0))); }
  for (let y = Math.floor(cy - hub); y <= Math.ceil(cy + hub); y++) for (let x = Math.floor(cx - hub); x <= Math.ceil(cx + hub); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > hub) continue; const l = (x - cx) * 0.6 - (y - cy) * 0.8; img.px(x, y, idx(o.hubR || I, 3 + (l > hub * 0.4 ? 1 : l < -hub * 0.4 ? -1 : 0))); }
  if (o.tyre) for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r || d < r - 1.2) continue; const l = (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8; img.px(x, y, idx(I, 2 + (l > r * 0.4 ? 2 : l < -r * 0.4 ? -1 : 0))); }
  return img; }
// a stave barrel: bulged, banded, with iron hoops
export function barrel(img, cx, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, hoops = o.hoops || [2, Math.round(h * 0.3), Math.round(h * 0.66), h - 4];
  for (let j = 0; j < h; j++) { const t = (j + 0.5) / h, hw = (w / 2) * (0.9 + 0.1 * Math.sin(t * Math.PI)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = b + cylTone(u); if ((x - x0) % 5 === 0 && x > x0) tn -= 1; if (j === 0) tn += 1; if (j === h - 1) tn -= 1; img.px(x, y + j, idx(R, tn)); } }
  for (const hy of hoops) for (let j = 0; j < 2; j++) { const t = (hy + j + 0.5) / h, hw = (w / 2) * (0.9 + 0.1 * Math.sin(t * Math.PI)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, y + hy + j, idx(I, 2 + (j === 0 ? 1 : 0) + (u > 0.62 ? 1 : u < 0.2 ? -1 : 0))); } }
  return img; }
// a crate of boards with a diagonal brace
export function crate(img, x, y, w, h, o = {}) { const b = o.b ?? 3; planksH(img, x, y, w, h, { bh: o.bh ?? 6, b, seed: o.seed ?? 2 });
  for (let j = 0; j < h; j++) for (let i = 0; i < 3; i++) { img.px(x + i, y + j, idx(WD, b + (i === 2 ? 0 : -1) - (j === h - 1 ? 1 : 0))); img.px(x + w - 1 - i, y + j, idx(WD, b + (i === 0 ? 1 : 0) - (j === h - 1 ? 1 : 0))); }
  for (let i = 3; i < w - 3; i++) img.px(x + i, y, idx(WD, b + 2));
  const L = Math.min(w - 8, h - 4); for (let k = 0; k < L; k++) { img.px(x + 4 + Math.round(k * (w - 8) / L), y + h - 3 - Math.round(k * (h - 5) / L), idx(WD, b - 1)); img.px(x + 5 + Math.round(k * (w - 8) / L), y + h - 3 - Math.round(k * (h - 5) / L), idx(WD, b + 1)); }
  return img; }
// a sack: a slumped lump, tied neck, folds
export function sack(img, cx, yb, w, h, R = WX, b = 0, seed = 1) { const sh = new Shape(w + 4, h + 2); const ox = cx - (w + 4) / 2, oy = yb - h - 1;
  const pts = [[2, h + 1], [0, h * 0.62], [w * 0.22, h * 0.28], [w * 0.36, h * 0.22], [w * 0.38, 2], [w * 0.62 + 4, 2], [w * 0.64 + 4, h * 0.22], [w * 0.78 + 4, h * 0.3], [w + 4, h * 0.62], [w + 2, h + 1]]; sh.poly(pts, 1);
  const m = (x, y) => sh.get(x, y) === 1;
  for (let y = 0; y < h + 2; y++) for (let x = 0; x < w + 4; x++) { if (!m(x, y)) continue; let u = 0; while (u < 4 && m(x, y - 1 - u)) u++; let r = 0; while (r < 3 && m(x + 1 + r, y)) r++; let l = 0; while (l < 3 && m(x - 1 - l, y)) l++; let d = 0; while (d < 3 && m(x, y + 1 + d)) d++;
    let t = b + 1 + (u < 1 ? 1 : 0) + (r < 1 ? 1 : 0) - (l < 1 ? 1 : 0) - (d < 1 ? 1 : 0); if (((x + (y >> 2)) % 7 === 3) && u > 2 && y > h * 0.4) t -= 1; img.px(Math.round(ox + x), Math.round(oy + y), idx(R, t)); }
  const ny = Math.round(oy + h * 0.25); for (let x = Math.round(cx - w * 0.14); x < Math.round(cx + w * 0.16); x++) img.px(x, ny, E.bark[3]);
  return img; }
// cloth with vertical folds in three tones: x, y, w, h, ramp, base; a swallow tail (v cut) at the foot when o.tail
export function cloth(img, x, y, w, h, R, b, o = {}) { const per = o.per ?? 6;
  for (let i = 0; i < w; i++) { const fx = (i + (o.ph ?? 0)) % per, t = b + (fx < 2 ? 1 : fx < 4 ? 0 : -1) + (i === w - 1 ? 0 : 0); const cut = o.tail ? Math.round(Math.abs(i - (w - 1) / 2) / ((w - 1) / 2) * o.tail) : 0; const hh = o.tail ? h - o.tail + cut : h;
    for (let j = 0; j < hh; j++) img.px(x + i, y + j, idx(R, t + (j === 0 ? 1 : 0) + (j > hh - 3 && !o.tail ? -1 : 0) + (o.wave ? ((j + i) >> 3) % 2 * 0 : 0))); }
  return img; }
// a lantern: iron cap and frame, lit glass (gold), foot; returns the flame point
export function lantern(img, cx, y, w = 8, h = 14) { const x0 = cx - (w >> 1), x1 = x0 + w - 1, gy0 = y + 4, gy1 = y + h - 4;
  for (let j = 0; j < 3; j++) for (let x = x0 + (2 - j); x <= x1 - (2 - j); x++) img.px(x, y + j, I[j === 0 ? 4 : x > cx ? 4 : 3]);
  for (let x = x0; x <= x1; x++) img.px(x, y + 3, I[x > cx ? 4 : 2]);
  for (let j = gy0; j <= gy1; j++) for (let x = x0; x <= x1; x++) { if (x === x0 || x === x1) { img.px(x, j, I[x === x1 ? 4 : 2]); continue; } const d = Math.abs(x - cx) * 0.9 + Math.abs(j - (gy0 + gy1) / 2) * 0.55; img.px(x, j, GO[d < 1.3 ? 4 : d < 2.6 ? 3 : d < 3.6 ? 2 : 1]); }
  for (let x = x0; x <= x1; x++) { img.px(x, gy1 + 1, I[x > cx ? 4 : 2]); img.px(x, gy1 + 2, I[1]); }
  return [cx, Math.round((gy0 + gy1) / 2)]; }
// a wrapped pitch torch head (dark, bound with iron bands) on a shaft: top y, head height hh, centre cx; flame point returned
export function torchHead(img, cx, y, hh = 10, w = 7) { for (let j = 0; j < hh; j++) { const t = j / hh, hw = (w / 2) * (0.7 + 0.5 * Math.sin(Math.min(1, t * 1.3) * Math.PI * 0.5 + 0.2)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, y + j, idx(BK, 2 + cylTone(u) + (j === 0 ? 1 : 0) - (j % 4 === 3 ? 1 : 0))); } }
  for (const j of [2, hh - 3]) for (let x = cx - (w >> 1); x <= cx + (w >> 1); x++) img.px(x, y + j, I[x > cx ? 4 : 2]);
  return [cx, y - 1]; }
// still flame for the baked picture
export const fire = (img, cx, yb, h) => { flame(img, cx, yb, h, FL); if (h > 10) flame(img, cx - Math.round(h * 0.28), yb, Math.round(h * 0.55), FL); };
// iron brazier basket: bowl (slatted band rim), coals dull; cx, top y, width w, depth d
export function basket(img, cx, y, w, d, o = {}) { const x0 = Math.round(cx - w / 2);
  for (let j = 0; j < d; j++) { const t = j / (d - 1), hw = (w / 2) * (1 - 0.42 * t * t), a = Math.round(cx - hw), c = Math.round(cx + hw); for (let x = a; x < c; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let tn = 3 + cylTone(u); if (j === 0) tn += 1; if (j === d - 1) tn -= 1; if (j > 1 && j < d - 2 && (x - a) % 4 === 0) tn -= 2; img.px(x, y + j, idx(I, tn)); } }
  for (let x = x0 - 1; x < x0 + w + 1; x++) { img.px(x, y - 1, I[x > cx ? 5 : 3]); } return img; }
// chain hanging: x, y0..y1
export const chainDown = (img, x, y0, y1) => chainV(img, x, y0, y1, I);
// soot over what is drawn: a streak 3 wide from (x, y) downwards length len, drawn as darker of the picture's own tone
export function soot(img, x, y, len, w = 3) { for (let j = 0; j < len; j++) { const ww = Math.max(1, w - (j > len * 0.6 ? 1 : 0) - (j > len * 0.85 ? 1 : 0)); for (let i = 0; i < ww; i++) { const X = x + i - (ww >> 1); if (img.a(X, y + j)) img.px(X, y + j, ST[1 + (j > len * 0.4 ? 0 : 1)]); } } return img; }
// rust streak on iron: short runs of earth
export function rust(img, x, y, len) { for (let j = 0; j < len; j++) { const X = x + (j > len * 0.55 ? 1 : 0); if (img.a(X, y + j)) { img.px(X, y + j, EA[j % 5 === 4 ? 3 : 4]); if (j % 3 !== 2 && img.a(X + 1, y + j)) img.px(X + 1, y + j, EA[3]); } } return img; }
// rows sprite: '.' empty, chars index a palette object
export function rows(img, x, y, rs, pal) { rs.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined && r[i] !== '.') img.px(x + i, y + j, c); } }); return img; }
// a filled lit polygon with a colour fn
export function poly(img, pts, fn) { img.poly(pts, fn); return img; }
// a cinder-and-earth foot (a few dark rows) under a floor prop
export function ground(img, x0, x1, yb) { for (let x = x0; x < x1; x++) { img.px(x, yb - 1, EA[1 + ((x >> 2) % 2)]); } return img; }
// a rod from (x0,y0) to (x1,y1), w wide, lit on its right side
export function rod(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1; for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let i = 0; i < w; i++) img.px(x + i, y, idx(R, b + (w > 1 ? (i === w - 1 ? 1 : i === 0 ? -1 : 0) : 0))); } return img; }
// a mound of dull coals in a basket mouth: cx, rim y (coals sit on it), width w; 2-4 px groups only
export function coals(img, cx, y, w, seed = 1) { const hw = w / 2; for (let x = Math.round(cx - hw + 1); x < Math.round(cx + hw - 1); x++) { const t = 1 - Math.abs(x + 0.5 - cx) / hw, h = Math.max(1, Math.round(3 * Math.sqrt(t))); for (let j = 0; j < h; j++) { const g = H(x >> 1, j, seed); img.px(x, y - 1 - j, FL[j === h - 1 ? 0 : g > 0.6 ? 2 : 1]); } } return img; }
// an iron fire basket: open-topped cage of ribs (flared at the mouth, narrowing to a bottom ring), dark between the ribs, a bed of dull embers
// heaped over the rim; cx, rim y, mouth width w, depth d. The game adds the live flame (20 to 32 tall) at the returned point.
export function fireBasket(img, cx, y, w, d, o = {}) { const ribs = o.ribs ?? Math.max(5, Math.round(w / 5)), bw = Math.round(w * 0.5);
  const half = (t) => (w / 2) * (1 - (1 - bw / w) * t);
  for (let j = 0; j < d; j++) { const t = j / (d - 1), hw = half(t); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) img.px(x, y + j, j > d - 4 ? FL[0] : DP[1]); }
  for (let k = 0; k < ribs; k++) { const u = k / (ribs - 1); for (let j = 0; j < d; j++) { const t = j / (d - 1), x = Math.round(cx - half(t) + 1 + u * (2 * half(t) - 3)); img.px(x, y + j, I[u > 0.6 ? 4 : u < 0.25 ? 2 : 3]); img.px(x + 1, y + j, I[u > 0.6 ? 5 : 3]); } }
  for (const j of [0, Math.round(d * 0.5)]) { const hw = half(j / (d - 1)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw) + 1; x++) { img.px(x, y + j, I[x > cx ? 5 : 3]); } }
  const bwid = Math.round(half(1)); for (let x = cx - bwid; x <= cx + bwid; x++) { img.px(x, y + d, I[x > cx ? 4 : 2]); img.px(x, y + d + 1, I[1]); }
  coals(img, cx, y, w - 2, o.seed ?? 1); for (let x = Math.round(cx - w / 2 + 2); x < cx + w / 2 - 2; x += 5) img.px(x, y - 4 + ((x >> 2) % 2), FL[2]);
  return [cx, y - 3]; }
