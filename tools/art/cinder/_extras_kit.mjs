// The Cinder Quarter's extras kit: soot-black clinker brick, cast slag blocks, charred timber, ribbed cast iron, ash.
// Master ramps only (check.mjs reads ENV, ZOMBIE, HERO). One light, upper right (the moon, smoke-dimmed). Fire is never baked in (lights carry `flames`).
import { Img, Shape, render, outline, idx, hash, block, flame, chainV, chainS, E, Z, up, dn, cylTone, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, block, flame, chainV, chainS, E, Z, up, dn, cylTone, lerp };
export const ST = E.stone, DP = E.deep, IR = E.iron, WD = E.wood, BK = E.bark, EA = E.earth, FL = E.flame, CP = E.carpet, MS = E.mist, WT = E.water, CL = E.cloud,
  HL = E.hall, WX = E.wax;
export const AS = Z.fleshB;      // ash grey with a violet cast: drifts, mortar, dust (0 darkest .. 4 palest)
export const DT = Z.dirt;        // coal dust / trodden earth
export const GL = [DP[0], DP[3], DP[4], ST[4]];      // vitrified glaze: dull violet-black sheen, never bright
export const OL = DP[0];
export const done = (img, o) => outline(img, OL, o);
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
// an item: a w x h picture painted by fn(img) (which may return { img, flames }); under 8 px tall it is set on the foot of an 8 px strip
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

// ---- clinker brick: three close values laid in even courses (brick 14 + a joint, course 7), ash-grey mortar, a lit top row per brick,
// and now and then a vitrified blister (a 3 x 2 glaze group). o: L pitch, ch course, seed, base 1..2, alt (offset half a brick every other course)
export function bricks(img, x, y, w, h, o = {}) {
  const L = o.L ?? 15, ch = o.ch ?? 7, seed = o.seed ?? 1, base = o.base ?? 1, half = Math.floor(L / 2), blister = o.blister ?? 0.1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const c = Math.floor(j / ch), jy = j % ch, off = (c % 2) * half + Math.floor(hash(c, seed, 11) * 3), u = i + off + L * 4, bx0 = Math.floor(u / L), jx = u % L;
    const r = hash(bx0, c, seed), t = r < 0.34 ? base : r < 0.72 ? base + 1 : base + 2;
    let col;
    if (jy === ch - 1 || jx === 0) col = AS[0];
    else if (jy === 0) col = idx(EA, Math.min(5, t + 1));
    else col = idx(EA, t);
    img.px(x + i, y + j, col); }
  // blisters
  for (let c = 0; c * ch < h; c++) for (let b = 0; b * L < w + L; b++) { if (hash(b, c, seed + 40) > blister) continue;
    const bxp = b * L - ((c % 2) * half) + 3 + Math.floor(hash(b, c, 3) * (L - 9)), byp = c * ch + 2;
    if (bxp >= 0 && bxp + 3 <= w && byp + 2 <= h) { hl(img, x + bxp, y + byp, 3, GL[1]); hl(img, x + bxp, y + byp + 1, 2, GL[2]); } }
  return img; }
// the lit right face and top of a masonry run, smoke-dimmed
export const rimR = (img, x, y0, h, c = ST[4]) => vl(img, x, y0, h, c);
export const rimT = (img, x, y, w, c = CL[3]) => hl(img, x, y, w, c);
// cast slag block course: blocks w x h with a glazed face (violet-black sheen), lit top, dark joints
export function slag(img, x, y, w, h, o = {}) {
  const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = IR[2];
    if (j === 0) c = IR[3]; else if (j === h - 1) c = IR[0]; else if (i === 0) c = IR[1]; else if (i === w - 1) c = IR[3];
    img.px(x + i, y + j, c); }
  // glaze runs: a 4 x 2 dull violet sheen near the upper right and a 2 x 2 under it
  if (w >= 9 && h >= 6) { const gx = x + w - 6 - Math.floor(hash(seed, w, 5) * 2); hl(img, gx, y + 2, 4, GL[2]); hl(img, gx + 1, y + 3, 3, GL[1]); hl(img, x + 2, y + h - 3, 3, GL[1]); }
  return img; }
// a row of slag blocks across a width, joints staggered
export function slagCourse(img, x, y, w, h, bw, seed = 1) { let xx = x - Math.floor(hash(seed, y, 2) * bw * 0.6);
  while (xx < x + w) { const ww = bw + Math.floor(hash(xx, y, seed) * 4), x0 = Math.max(x, xx), x1 = Math.min(x + w, xx + ww); if (x1 - x0 >= 3) slag(img, x0, y, x1 - x0, h, { seed: xx + seed }); xx += ww; } }
export const bolt = (img, x, y) => { hl(img, x, y, 2, IR[4]); hl(img, x, y + 1, 2, IR[1]); img.px(x + 1, y, IR[5]); };
export function bar(img, x, y, w, h, b = 3) { block(img, x, y, w, h, IR, b, { hi: 1 }); }
// rust: dull ochre-brown run, in 2 to 3 wide groups
export function rustRun(img, x, y0, len, w, seed) { let ox = 0;
  for (let j = 0; j < len; j++) { if (j > 3 && hash(j >> 1, seed, 7) > 0.8) ox += hash(j, seed, 2) > 0.5 ? 1 : -1;
    for (let i = 0; i < w; i++) { const f = j / len; img.px(x + ox + i, y0 + j, f < 0.5 ? (i === w - 1 ? WD[3] : WD[2]) : f < 0.85 ? WD[2] : EA[3]); } } }
// charred timber: ebony-black with a dull lit edge and split checks along the grain. o: vert, seed
export function char(img, x, y, w, h, o = {}) { const vert = o.vert ?? h > w, seed = o.seed ?? 1, b = o.b ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (vert) { if (i === w - 1) t += 1; else if (i === 0) t -= 1; if (j === 0) t += 1; } else { if (j === 0) t += 1; else if (j === h - 1) t -= 1; if (i === w - 1) t += 1; }
    img.px(x + i, y + j, idx(BK, t)); }
  const n = Math.max(2, Math.round(w * h / 40));
  for (let k = 0; k < n; k++) { const L = 4 + Math.floor(hash(k, seed, 3) * 7);
    if (vert) { const gx = 1 + Math.floor(hash(k, seed, 1) * Math.max(1, w - 3)), gy = Math.floor(hash(k, seed, 2) * Math.max(1, h - L)); for (let i = 0; i < L; i++) img.px(x + gx, y + gy + i, DP[0]); if (w > 5) for (let i = 1; i < L - 1; i++) img.px(x + gx + 1, y + gy + i, BK[4]); }
    else { const gy = 1 + Math.floor(hash(k, seed, 2) * Math.max(1, h - 3)), gx = Math.floor(hash(k, seed, 1) * Math.max(1, w - L)); for (let i = 0; i < L; i++) img.px(x + gx + i, y + gy, DP[0]); if (h > 5) for (let i = 1; i < L - 1; i++) img.px(x + gx + i, y + gy + 1, BK[4]); } }
  return img; }
// cast-iron ribbed plate: vertical ribs 3 wide every `pitch`, lit on the right, dark in the flute
export function ribbed(img, x, y, w, h, pitch = 12, off = 0) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const m = (i + off) % pitch; let c = IR[2];
    if (m === 0) c = IR[1]; else if (m === 1) c = IR[3]; else if (m === 2) c = IR[4]; else if (m === 3) c = IR[1];
    if (j === 0) c = IR[4]; img.px(x + i, y + j, c); } }
// a hanging iron ring, 8 across
export function ring(img, cx, cy0, r = 4, R = IR) { for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2, x = Math.round(cx + Math.cos(t) * r), y = Math.round(cy0 + Math.sin(t) * r); img.px(x, y, Math.cos(t) > 0.3 && Math.sin(t) < 0.4 ? R[5] : Math.cos(t) < -0.3 ? R[2] : R[3]); } }
// chalk
export const CH = [ST[5], ST[6]];
