// The Rookeries' extras kit: silvered board-and-batten over lath, flaking lime-wash, tarpaper, rope, lashed poles, tin, mud and puddles.
// Master ramps only (ENV, ZOMBIE: check.mjs). One light, upper right (the moon). Fire is never baked in (lights carry `flames`).
import { Img, Shape, render, outline, idx, hash, block, flame, chainV, chainS, E, Z, up, dn, cylTone, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, flame, chainV, chainS, E, Z, up, dn, cylTone, lerp };
export const ST = E.stone, DP = E.deep, IR = E.iron, WD = E.wood, BK = E.bark, EA = E.earth, FL = E.flame, MS = E.mist, WT = E.water, CL = E.cloud,
  GR = E.grass, LF = E.leaf, WX = E.wax, HL = E.hall;
export const LM = Z.fleshB;      // lime-wash: a lilac-grey plaster, 0 darkest .. 4 palest
export const MD = Z.dirt;        // lane mud and trodden earth
export const RB = Z.ragB;        // straw and sacking: a dull olive-tan (0..3)
export const RP = Z.rag;         // old hemp rope and rag: warm brown (1..4)
export const OL = DP[0];
export const done = (img, o) => outline(img, OL, o);
// silvered weathered board, dark to light: a bleached driftwood grey with a violet cast
export const SV = [BK[1], BK[3], BK[4], LM[1], LM[2], LM[3]];
export const D = (k, title, at, w, h, fn, extra = {}) => ({ k, title, at, layer: 'back', ...extra, paint: () => { const img = new Img(w, h); const r = fn(img); if (h >= 8 || (r !== undefined && r.img)) return r || img; const o = new Img(w, 8); o.blit(img, 0, 8 - h); return o; } });
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const lineC = (img, x0, y0, x1, y1, c, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); } };
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }

// ---- vertical board-and-batten, silvered: boards 8 wide (a dark joint on the left of each), grain in short runs, a lit right edge on each board,
// a batten 4 wide every 16 (one step lighter, lit on its right, shadowed on its left). o: seed, base 1..3, fresh (a warmer patch tone), batten (default true)
export function boards(img, x, y, w, h, o = {}) {
  const seed = o.seed ?? 1, base = o.base ?? 2, bat = o.batten ?? true, fresh = o.fresh ?? 0, bw = o.bw ?? 8;
  for (let i = 0; i < w; i++) {
    const bi = Math.floor((i + (o.off ?? 0)) / bw), lx = (i + (o.off ?? 0)) % bw, bt = hash(bi, seed, 1) < 0.35 ? -1 : hash(bi, seed, 1) > 0.75 ? 1 : 0;
    const onBat = bat && ((i + (o.off ?? 0) + 2) % 16) < 4, bl = ((i + (o.off ?? 0) + 2) % 16);
    for (let j = 0; j < h; j++) {
      let t = base + bt;
      if (lx === 0) t -= 2; else if (lx === bw - 1) t += 1;
      const g = hash(Math.floor((j + bi * 5) / 6), bi * 3 + lx, seed + 5); if (!onBat && g < 0.14 && lx > 0 && lx < bw - 1) t -= 1; else if (!onBat && g > 0.92 && lx < bw - 1) t += 1;
      if (onBat) { t = base + 1; if (bl === 0) t = base - 1; else if (bl === 3) t = base + 2; }
      if (j === 0 && o.top) t += 1;
      let c = idx(SV, t);
      if (fresh && hash(bi, Math.floor(j / 40), seed + 9) > 1 - fresh) c = idx(WD, Math.max(1, Math.min(4, t - 1)));
      img.px(x + i, y + j, c); } }
  return img; }
// horizontal lapped boards: each 8 high, lit lower lip (2 px), a dark shadow line under the lap
export function lapped(img, x, y, w, h, o = {}) {
  const seed = o.seed ?? 1, base = o.base ?? 2, bh = o.bh ?? 8;
  for (let j = 0; j < h; j++) { const bi = Math.floor(j / bh), ly = j % bh, bt = hash(bi, seed, 2) < 0.3 ? -1 : hash(bi, seed, 2) > 0.8 ? 1 : 0;
    for (let i = 0; i < w; i++) { let t = base + bt; if (ly === 0) t -= 1; else if (ly === bh - 1) t -= 2; else if (ly === bh - 2) t += 1; else if (ly === 1) t += 1;
      const g = hash(Math.floor((i + bi * 9) / 8), bi * 5 + ly, seed + 3); if (g < 0.13 && ly > 1 && ly < bh - 2) t -= 1;
      if (i === w - 1 && o.rim) t += 1;
      img.px(x + i, y + j, idx(SV, t)); } }
  return img; }
// a timber post or beam: lit on the right, dark on the left, grain checks. vert by default
export function timber(img, x, y, w, h, o = {}) {
  const vert = o.vert ?? h >= w, seed = o.seed ?? 1, R = o.R ?? SV, b = o.b ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b;
    if (vert) { if (i === 0) t -= 1; else if (i >= w - 1) t += 2; else if (i >= w - 2 && w > 4) t += 1; if (j === 0) t += 1; }
    else { if (j === 0) t += 2; else if (j === 1 && h > 4) t += 1; else if (j === h - 1) t -= 1; if (i === w - 1) t += 1; }
    img.px(x + i, y + j, idx(R, t)); }
  const n = Math.max(1, Math.round((vert ? h : w) / 14));
  for (let k = 0; k < n; k++) { const L = 3 + Math.floor(hash(k, seed, 3) * 5);
    if (vert && w > 4) { const gx = 1 + Math.floor(hash(k, seed, 1) * (w - 3)), gy = Math.floor(hash(k, seed, 2) * Math.max(1, h - L)); vl(img, x + gx, y + gy, L, idx(R, b - 2)); }
    else if (!vert && h > 4) { const gy = 1 + Math.floor(hash(k, seed, 2) * (h - 3)), gx = Math.floor(hash(k, seed, 1) * Math.max(1, w - L)); hl(img, x + gx, y + gy, L, idx(R, b - 2)); } }
  return img; }
// lime-wash plaster: a lilac-grey flat, in 3 close tones from soft patches, a lit right edge if o.rim
export function lime(img, x, y, w, h, o = {}) {
  const seed = o.seed ?? 1, base = o.base ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = hash(Math.floor((i + 3) / 7), Math.floor((j + (i >> 3)) / 6), seed); let t = base + (n < 0.18 ? -1 : n > 0.86 ? 1 : 0);
    if (o.rim && i === w - 1) t += 1; img.px(x + i, y + j, idx(LM, t)); }
  return img; }
// lath: bare split strips 2 thick every 4, seen in a spall; the gaps show the dark behind
export function lath(img, x, y, w, h, o = {}) {
  const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const ly = j % 4; let c;
    if (ly < 2) { c = ly === 0 ? WD[3] : WD[2]; if (hash(Math.floor((i + j * 3) / 7), j >> 2, seed) < 0.2) c = WD[1]; } else c = DP[0];
    img.px(x + i, y + j, c); }
  return img; }
export const nail = (img, x, y) => { img.px(x, y, IR[4]); img.px(x + 1, y, IR[2]); };
export const nails = (img, x, y, n, dx) => { for (let k = 0; k < n; k++) nail(img, x + k * dx, y); };
// hemp rope run, 2 thick, with twist ticks. horizontal or vertical
export function ropeH(img, x, y, w, sag = 0) { for (let i = 0; i < w; i++) { const yy = y + Math.round(sag * Math.sin(Math.PI * i / Math.max(1, w - 1))); img.px(x + i, yy, i % 3 === 0 ? RP[2] : RP[4]); img.px(x + i, yy + 1, i % 3 === 1 ? RP[3] : RP[1]); } }
export function ropeV(img, x, y, h) { for (let j = 0; j < h; j++) { img.px(x, y + j, j % 3 === 0 ? RP[2] : RP[4]); img.px(x + 1, y + j, j % 3 === 1 ? RP[3] : RP[1]); } }
// a lashing: n turns of rope round a pole of width w at (x, y), each turn a diagonal pair
export function lashing(img, x, y, w, n) { for (let k = 0; k < n; k++) { const yy = y + k * 2; for (let i = 0; i < w; i++) img.px(x + i, yy + (i > w / 2 ? 0 : 1), i % 2 ? RP[4] : RP[3]); for (let i = 0; i < w; i++) img.px(x + i, yy + 1 + (i > w / 2 ? 0 : 1), RP[1]); } }
// a strap-iron band across a post
export function band(img, x, y, w, h = 2) { rc(img, x, y, w, h, IR[2]); hl(img, x, y, w, IR[4]); hl(img, x, y + h - 1, w, IR[0]); img.px(x + w - 1, y, IR[5]); }
// moss in 2..4 px groups
export const moss = (img, x, y, w, h = 2) => { hl(img, x, y, w, GR[2]); hl(img, x + 1, y - 1, Math.max(1, w - 2), GR[3]); if (h > 1) hl(img, x, y + 1, Math.max(1, w - 1), LF[3]); };
