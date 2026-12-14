// The Barracks Ward's extras kit: cool scrubbed barrack stone in stretcher-and-header bond, chipped lime-wash, scrubbed deal, beaten gravel, chalk.
// Master ramps only (check.mjs reads ENV, ZOMBIE, HERO). One light, upper right (the moon). Fire is never baked in (lights carry `flames`).
import { Img, Shape, render, outline, idx, hash, block, flame, chainV, chainS, E, Z, up, dn, cylTone, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, flame, chainV, chainS, E, Z, up, dn, cylTone, lerp };
export const ST = E.stone, DP = E.deep, IR = E.iron, WD = E.wood, BK = E.bark, EA = E.earth, FL = E.flame, MS = E.mist, WT = E.water, CL = E.cloud,
  GR = E.grass, LF = E.leaf, GL = E.glass, MN = E.moon;
export const LM = [Z.bone[0], Z.bone[1], Z.bone[2], MN[1]];   // scrubbed lime-wash, dimmed: 0 shade .. 3 lit (never lilac, never white)
export const CH = [MN[0], MN[1], MN[2]];                     // chalk: a step under white
export const MD = Z.dirt;                                    // mud and trodden earth (0 darkest .. 4)
export const RB = Z.ragB;                                    // straw: a dull olive-tan (0..3)
export const RP = Z.rag;                                     // old hemp
export const OL = DP[0];
export const done = (img, o) => outline(img, OL, o);
// an item: a w x h picture painted by fn(img) (may return { img, flames }); under 8 px tall it is set on the foot of an 8 px strip
export const D = (k, title, at, w, h, fn, extra = {}) => ({ k, title, at, layer: 'back', ...extra, paint: () => { const img = new Img(w, h); const r = fn(img); if (h >= 8 || (r !== undefined && r.img)) return r || img; const o = new Img(w, 8); o.blit(img, 0, 8 - h); return o; } });
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const lineC = (img, x0, y0, x1, y1, c, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); } };
// irregular blob: fn(x, y, d, u, v), d 0 at the heart to 1 at the ragged edge
export function blob(img, cx, cy0, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy0 - ry - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }

// ---- barrack stone in STRETCHER-AND-HEADER bond: each course alternates a long block (16) and a short header (8), the next course offset by a header,
// bevelled blocks (lit top and right, shaded left and foot), mortar a step darker. o: seed, ch course height (8), rim (lit right edge of the run)
export function sblocks(img, x, y, w, h, o = {}) {
  const seed = o.seed ?? 1, ch = o.ch ?? 8;
  for (let j = 0; j < h; j++) {
    const c = Math.floor(j / ch), jy = j % ch, pat = c % 2 ? [8, 16] : [16, 8], off = c % 2 ? 0 : 0;
    // walk the course
    for (let i = 0; i < w; i++) {
      let u = (i + (c % 2 ? 8 : 0)) % 24, bi = Math.floor((i + (c % 2 ? 8 : 0)) / 24) * 2, bx0 = 0, bw = 16;
      if (u < 16) { bx0 = 0; bw = 16; } else { bx0 = 16; bw = 8; bi++; }
      const lx = u - bx0, r = hash(bi, c, seed), base = r < 0.3 ? 3 : r < 0.8 ? 4 : 5;
      let col;
      if (jy === ch - 1 || lx === 0) col = ST[2];
      else if (jy === 0) col = ST[Math.min(6, base + 1)];
      else if (lx === bw - 1) col = ST[Math.min(6, base + 1)];
      else if (jy === ch - 2) col = ST[Math.max(2, base - 1)];
      else col = ST[base];
      if (o.rim && i === w - 1 && jy < ch - 1) col = ST[6];
      img.px(x + i, y + j, col); } }
  return img; }
// scrubbed lime-wash in three close tones from soft patches, a lit right edge if o.rim
export function lime(img, x, y, w, h, o = {}) {
  const seed = o.seed ?? 1, base = o.base ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = hash(Math.floor((i + 3) / 6), Math.floor((j + (i >> 3)) / 5), seed); let t = base + (n < 0.2 ? -1 : n > 0.85 ? 1 : 0);
    if (o.rim && i === w - 1) t += 1; img.px(x + i, y + j, LM[Math.max(0, Math.min(3, t))]); }
  return img; }
// scrubbed deal: a timber post or beam: lit on the right, dark on the left, short grain checks
const DEAL = [WD[1], WD[2], BK[3], WD[3], BK[4]];            // dark .. light, greying toward bark
export function timber(img, x, y, w, h, o = {}) {
  const vert = o.vert ?? h >= w, seed = o.seed ?? 1, b = o.b ?? 2, R = o.R ?? DEAL;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b;
    if (vert) { if (i === 0) t -= 1; else if (i >= w - 1) t += 2; else if (i >= w - 2 && w > 4) t += 1; if (j === 0) t += 1; }
    else { if (j === 0) t += 2; else if (j === 1 && h > 4) t += 1; else if (j === h - 1) t -= 1; if (i === w - 1) t += 1; }
    img.px(x + i, y + j, idx(R, Math.max(0, Math.min(R.length - 1, t)))); }
  const n = Math.max(1, Math.round((vert ? h : w) / 14));
  for (let k = 0; k < n; k++) { const L = 3 + Math.floor(hash(k, seed, 3) * 5);
    if (vert && w > 4) { const gx = 1 + Math.floor(hash(k, seed, 1) * (w - 3)), gy = Math.floor(hash(k, seed, 2) * Math.max(1, h - L)); vl(img, x + gx, y + gy, L, idx(R, Math.max(0, b - 2))); }
    else if (!vert && h > 4) { const gy = 1 + Math.floor(hash(k, seed, 2) * (h - 3)), gx = Math.floor(hash(k, seed, 1) * Math.max(1, w - L)); hl(img, x + gx, y + gy, L, idx(R, Math.max(0, b - 2))); } }
  return img; }
export const DL = DEAL;
// vertical scrubbed boards 8 wide with a dark joint on the left of each and a lit right edge
export function boards(img, x, y, w, h, o = {}) {
  const seed = o.seed ?? 1, base = o.base ?? 2, bw = o.bw ?? 8;
  for (let i = 0; i < w; i++) { const bi = Math.floor(i / bw), lx = i % bw, bt = hash(bi, seed, 1) < 0.3 ? -1 : hash(bi, seed, 1) > 0.75 ? 1 : 0;
    for (let j = 0; j < h; j++) { let t = base + bt; if (lx === 0) t -= 2; else if (lx === bw - 1) t += 1;
      const g = hash(Math.floor((j + bi * 5) / 6), bi * 3 + lx, seed + 5); if (g < 0.14 && lx > 0 && lx < bw - 1) t -= 1;
      img.px(x + i, y + j, idx(DEAL, Math.max(0, Math.min(4, t)))); } }
  return img; }
// iron nail heads in 2 px pairs; a strap-iron band across a post; an iron bolt group
export const nail = (img, x, y) => { img.px(x, y, IR[4]); img.px(x + 1, y, IR[2]); img.px(x, y + 1, IR[2]); img.px(x + 1, y + 1, IR[1]); };
export function band(img, x, y, w, h = 2) { rc(img, x, y, w, h, IR[2]); hl(img, x, y, w, IR[4]); hl(img, x, y + h - 1, w, IR[0]); img.px(x + w - 1, y, IR[5]); }
// moss in 2..4 px groups
export const moss = (img, x, y, w) => { hl(img, x, y, w, GR[2]); hl(img, x + 1, y - 1, Math.max(1, w - 2), GR[3]); hl(img, x, y + 1, Math.max(1, w - 1), LF[3]); };
// a fleck group of gravel: 2..4 px, a lit top
export const fleck = (img, x, y, w = 3, c = ST[3]) => { hl(img, x, y, w, c); hl(img, x, y + 1, Math.max(1, w - 1), EA[1]); };
