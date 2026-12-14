// The Chainmarket's extras kit: warm-grey dressed limestone (hall and stone courses alternated), iron, brass, counting-house oak, dull canvas.
// Master ramps only. One light, upper right (the moon); fire is never baked in (lights carry `flames`).
import { Img, Shape, render, outline, idx, hash, block, flame, chainV, chainS, E, Z, up, dn, cylTone, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, flame, chainV, chainS, E, Z, up, dn, cylTone, lerp };
export const ST = E.stone, HL = E.hall, DP = E.deep, IR = E.iron, WD = E.wood, BK = E.bark, EA = E.earth, FL = E.flame, GD = E.gold, BZ = E.bronze,
  VD = E.verdigris, CP = E.carpet, SK = E.sky, WX = E.wax, MS = E.mist, GR = E.grass, LF = E.leaf, MN = E.moon, CL = E.cloud, WT = E.water;
export const OL = ST[0];
export const done = (img, o) => outline(img, OL, o);
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
// an item: a w x h picture painted by fn(img) (which may return { img, flames })
// (a picture under the 8 px minimum is painted on its own and set on the foot of an 8 px strip)
export const D = (k, title, at, w, h, fn, layer = 'back') => ({ k, title, at, layer, paint: () => { const img = new Img(w, h); const r = fn(img); if (h >= 8 || r !== undefined && r.img) return r || img; const o = new Img(w, 8); o.blit(img, 0, 8 - h); return o; } });
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const lineC = (img, x0, y0, x1, y1, c, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); } };
export const tint = (img, x, y, d) => { if (img.a(x, y)) img.px(x, y, d < 0 ? dn(img.get(x, y), -d) : up(img.get(x, y), d)); };
// irregular blob: fn(x, y, d, u, v), d 0 at the heart to 1 at the ragged edge
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }

// ---- warm-grey limestone: a block of the stone ramp (cool) or the hall ramp (warm); courses alternate so the wall reads warm grey
export const LT = (alt, t) => alt ? HL[Math.max(0, Math.min(7, t))] : ST[Math.max(0, Math.min(7, t))];
// dressed block: lit top row and right edge (the moon), dark joint left and below; o.alt picks the ramp, o.b the base tone
export function lm(img, x, y, w, h, o = {}) { const alt = !!o.alt, b = o.b ?? (alt ? 5 : 5), hi = o.hi ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b;
    if (j === 0) t = b + hi; else if (i === w - 1) t = b + 1; if (j === h - 1) t = b - 2; else if (i === 0) t = b - 2;
    img.px(x + i, y + j, LT(alt, t)); }
  if (o.rim && w > 2) { for (let i = 1; i < w - 1; i++) img.px(x + i, y, CL[5]); if (h > 2) for (let j = 1; j < h - 1; j++) img.px(x + w - 1, y + j, CL[4]); }
  return img; }
// courses of ch px, blocks bw..bw+8 long, courses alternating warm / cool; every third block carries a brass-pinned plaque if o.pins
export function ashlar(img, x, y, w, h, o = {}) { const ch = o.ch ?? 11, seed = o.seed ?? 1, bw = o.bw ?? 22;
  for (let c = 0, yy = 0; yy < h; c++, yy += ch) { const hh = Math.min(ch, h - yy); let xx = -Math.floor(hash(c, seed) * bw);
    while (xx < w) { const ww = bw + Math.floor(hash(c + xx, seed, 4) * 9), r = hash(xx, c, seed);
      const alt = (c + (r > 0.8 ? 1 : 0)) % 2 === 1, b = 5 + (r < 0.2 ? -1 : 0);
      const x0 = Math.max(0, xx), x1 = Math.min(w, xx + ww);
      if (x1 > x0) { lm(img, x + x0, y + yy, x1 - x0, hh, { alt, b });
        if (xx < 0) for (let j = 0; j < hh; j++) img.px(x, y + yy + j, LT(alt, b)); }
      xx += ww; } } return img; }
// brass pins in a plaque (two 2x2 studs in dull bronze)
export const stud = (img, x, y) => { img.px(x, y, BZ[5]); img.px(x + 1, y, BZ[6]); img.px(x, y + 1, BZ[2]); img.px(x + 1, y + 1, BZ[3]); };
export const bolt = (img, x, y) => { img.px(x, y, IR[4]); img.px(x + 1, y, IR[5]); img.px(x, y + 1, IR[1]); img.px(x + 1, y + 1, IR[2]); };
export function bar(img, x, y, w, h, b = 3) { block(img, x, y, w, h, IR, b, { hi: 2 }); }
// a squared timber: lit top/right, dark left/bottom, grain streaks
export function oak(img, x, y, w, h, o = {}) { const b = o.b ?? 3, seed = o.seed ?? 1, vert = o.vert ?? h > w, R = o.R || WD;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += 1; else if (j === h - 1) t -= 1; if (i === w - 1) t += vert ? 1 : 0; else if (i === 0) t -= vert ? 1 : 0; img.px(x + i, y + j, idx(R, t)); }
  const n = Math.round(w * h / 24);
  for (let k = 0; k < n; k++) { const L = 3 + Math.floor(hash(k, seed, 3) * 6);
    if (vert) { const gx = 1 + Math.floor(hash(k, seed, 1) * Math.max(1, w - 2)), gy = Math.floor(hash(k, seed, 2) * Math.max(1, h - L)); for (let i = 0; i < L; i++) img.px(x + gx, y + gy + i, idx(R, b - 1)); }
    else { const gy = 1 + Math.floor(hash(k, seed, 2) * Math.max(1, h - 2)), gx = Math.floor(hash(k, seed, 1) * Math.max(1, w - L)); for (let i = 0; i < L; i++) img.px(x + gx + i, y + gy, idx(R, b - 1)); } }
  return img; }
export const peg = (img, x, y, b = 2) => { img.px(x, y, idx(WD, b + 2)); img.px(x + 1, y, idx(WD, b - 1)); img.px(x, y + 1, idx(WD, b - 1)); img.px(x + 1, y + 1, idx(WD, b - 2)); };
// rust: ochre-brown run, 2 to 3 wide
export function rustRun(img, x, y0, len, w, seed) { let ox = 0;
  for (let j = 0; j < len; j++) { if (j > 3 && hash(j >> 1, seed, 7) > 0.8) ox += hash(j, seed, 2) > 0.5 ? 1 : -1;
    for (let i = 0; i < w; i++) { const f = j / len; img.px(x + ox + i, y0 + j, f < 0.5 ? (i === w - 1 ? EA[5] : EA[4]) : f < 0.85 ? EA[3] : EA[2]); } } }
// damp / mildew green along the lower edge of what is drawn
export function dampFoot(img, x0, x1, rows, seed) {
  for (let x = x0; x <= x1; x++) { const n = rows + (hash(x >> 1, seed, 5) > 0.5 ? 1 : 0); let y = img.h - 1; while (y > 0 && !img.a(x, y)) y--;
    for (let j = 0; j < n; j++) over(img, x, y - j, j === 0 ? GR[2] : GR[1]); } }
// a padlock on a hasp: body 6 wide x 6 tall, shackle 4 wide, dull bronze body, iron shackle
export function padlock(img, x, y) { hl(img, x + 1, y, 4, IR[4]); vl(img, x + 1, y + 1, 2, IR[3]); vl(img, x + 4, y + 1, 2, IR[4]);
  rc(img, x, y + 3, 6, 5, BZ[3]); hl(img, x, y + 3, 6, BZ[5]); vl(img, x + 5, y + 4, 4, BZ[4]); hl(img, x, y + 7, 6, BZ[1]); img.px(x + 2, y + 5, IR[0]); img.px(x + 2, y + 6, IR[0]); }
// chalk
export const CH = [ST[6], ST[7]];
// a chain laid link by link along a polyline of [x, y] points: links 6 long on a 4.5 px pitch, face-on (a ring) and edge-on (a bar) alternating
export function linkChain(img, pts, R = IR) { let acc = 0, k = 0, sx = pts[0][0], sy = pts[0][1];
  const link = (x, y) => { if (k % 2 === 0) { hl(img, x - 2, y - 2, 4, R[4]); hl(img, x - 2, y + 1, 4, R[1]); vl(img, x - 3, y - 1, 2, R[2]); vl(img, x + 2, y - 1, 2, R[3]); img.px(x + 2, y - 2, R[5]); }
    else { hl(img, x - 2, y - 1, 5, R[5]); hl(img, x - 2, y, 5, R[2]); img.px(x + 3, y - 1, R[3]); img.px(x - 3, y, R[1]); } k++; };
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], L = Math.hypot(x1 - x0, y1 - y0);
    for (let s = 0; s < L; s += 0.5) { acc += 0.5; if (acc >= 4.5) { acc = 0; link(Math.round(x0 + (x1 - x0) * s / L), Math.round(y0 + (y1 - y0) * s / L)); } } } }
// a hung iron ring, 8 across: lit right, dark left
export function ring(img, cx, cy, r = 4, R = IR) { for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2, x = Math.round(cx + Math.cos(t) * r), y = Math.round(cy + Math.sin(t) * r); img.px(x, y, Math.cos(t) > 0.3 && Math.sin(t) < 0.4 ? R[5] : Math.cos(t) < -0.3 ? R[2] : R[3]); } }
