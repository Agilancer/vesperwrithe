// The Armoury's extras kit (decals, trims, columns, light fixtures): riveted steel, oak with grain along its length, stone in
// 8 px courses, forge soot, rust and chalk. Master ramps only (ENV, ZOMBIE, HERO). One light from the upper right: tops +2,
// east faces +1, west faces and feet -1, in hard bands. Decals carry no outline (a stain has no edge line); built things take
// the Armoury's selective outline in stone-black (St[0]), as its scenery does. Fire is never baked in: lights give `flames`.
import { Img, Shape, render, outline, idx, hash, E, Z, HP, bellG, chainV, cylTone, block, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, E, Z, HP, bellG, chainV, cylTone, block, lerp };
export const ST = E.stone, IR = E.iron, WD = E.wood, CP = E.carpet, GD = E.gold, DP = E.deep, HL = E.hall, EA = E.earth, BK = E.bark, BR = E.bronze,
  FS = E.firestone, LS = E.lampstone, LM = E.limeH, WA = E.water, FL = E.flame;
export const SL = HP.steel, RU = Z.rust, DT = Z.dirt, AS = Z.fleshB, RG = Z.ragB, HM = Z.helm, LT = HP.leather, GB = Z.gambeson, RA = Z.rag;
export const OL = ST[0];
export const done = (img, o) => outline(img, OL, o);
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
// an item: a w x h picture painted by fn(img) (which may return { img, flames }). A decal under 8 px tall is set on the foot of an
// 8 px strip (check.mjs measures the painted size; the baker crops back to the decal, whose foot stays its lowest row).
export const D = (k, title, at, w, h, fn, extra = {}) => ({ k, title, at, layer: 'back', ...extra, paint: () => {
  const img = new Img(w, h), r = fn(img); if (r && r.img) return r; const out = r || img; if (out.h >= 8) return out; const o = new Img(w, 8); o.blit(out, 0, 8 - out.h); return o; } });
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const lineC = (img, x0, y0, x1, y1, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) img.px(Math.round(x0 + (x1 - x0) * s / n), Math.round(y0 + (y1 - y0) * s / n), c); };
// a character grid: rows of letters, pal maps a letter to a colour ('.' and ' ' are empty)
export const grid = (img, rows, pal, x, y) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) img.px(x + i, y + j, c); } });
// an irregular blob: fn(x, y, d, u, v) for every pixel inside, d 0 at the heart to 1 at the ragged edge; ryUp stretches it upward
export function blob(img, cx, cy0, rx, ry, seed, fn, o = {}) { const rag = o.rag ?? 0.3, ryUp = o.ryUp ?? ry, lobes = o.lobes ?? 2.2;
  for (let y = Math.floor(cy0 - ryUp - 2); y <= Math.ceil(cy0 + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy0) / (y + 0.5 < cy0 ? ryUp : ry), a = Math.atan2(v, u), n = hash(Math.round(a * lobes), seed, 3) * 0.6 + hash(Math.round(a * lobes * 2.3), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }

// ---- iron work
// a domed rivet head, 2 x 2: lit at the upper right, dark at the lower left (on a plate of tone 2..3)
export function rivet(img, x, y, R = IR) { img.px(x, y, R[3]); img.px(x + 1, y, R[5]); img.px(x, y + 1, R[1]); img.px(x + 1, y + 1, R[2]); }
// a small rivet: one lit pixel and its shadow to the lower left (the Armoury's own)
export function stud(img, x, y, R = IR) { img.px(x, y, R[R.length - 1]); img.px(x - 1, y + 1, R[1]); }
// a flat plate: lit top edge, lit east edge, a dark seam at the foot and the west; rivets on a pitch along the edges (o.rv: 'tb' | 'lr' | 'all')
export function plate(img, x, y, w, h, R, b, o = {}) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (j === h - 1) t -= o.lo ?? 2; else if (i === w - 1) t += 1; else if (i === 0) t -= 1; if (o.tone) t += o.tone(i, j) || 0; img.px(x + i, y + j, idx(R, t)); }
  const p = o.pitch ?? 8, m = o.inset ?? 2, rvs = o.rv ?? '';
  if (rvs.includes('t') || rvs === 'all') for (let i = m + (o.off ?? 0); i <= w - m - 2; i += p) stud(img, x + i + 1, y + m, R);
  if (rvs.includes('b') || rvs === 'all') for (let i = m + (o.off ?? 0); i <= w - m - 2; i += p) stud(img, x + i + 1, y + h - m - 2, R);
  if (rvs.includes('l') || rvs === 'all') for (let j = m + 2; j <= h - m - 3; j += p) stud(img, x + m + 1, y + j, R);
  if (rvs.includes('r') || rvs === 'all') for (let j = m + 2; j <= h - m - 3; j += p) stud(img, x + w - m - 1, y + j, R);
  return img; }
// a forged bar with a twist along it: every third pixel catches the light on a diagonal (horizontal, 2 rows; or vertical, 2 columns)
export function twistH(img, x, y, len, R = IR) { for (let i = 0; i < len; i++) { const k = (i % 3); img.px(x + i, y, R[k === 0 ? 5 : k === 1 ? 3 : 2]); img.px(x + i, y + 1, R[k === 2 ? 3 : k === 0 ? 1 : 2]); } }
export function twistV(img, x, y, len, R = IR) { for (let j = 0; j < len; j++) { const k = (j % 3); img.px(x, y + j, R[k === 1 ? 3 : k === 0 ? 2 : 1]); img.px(x + 1, y + j, R[k === 0 ? 5 : k === 2 ? 3 : 4]); } }
// a forged C-scroll: a flat bar curled into a spiral of radius r (side-on), lit on its upper right arc; dir 1 curls clockwise
export function scroll(img, cx, cyy, r, R = IR, turns = 1.25, a0 = 0, dir = 1) { const n = Math.ceil(r * 2 * Math.PI * turns * 1.6);
  for (let s = 0; s <= n; s++) { const t = s / n, a = a0 + dir * t * turns * Math.PI * 2, rr = r * (1 - 0.62 * t), x = Math.round(cx + Math.cos(a) * rr), y = Math.round(cyy + Math.sin(a) * rr);
    const lit = Math.cos(a) > 0.2 && Math.sin(a) < 0.3; img.px(x, y, R[lit ? 4 : Math.sin(a) > 0.4 ? 1 : 3]); } }

// ---- oak
// a beam with its grain along x: lit top row, a shaded foot, cluster streaks of grain (runs of 5 or more) and the odd drying check
export function oakH(img, x, y, w, h, o = {}) { const b = o.b ?? 3, seed = o.seed ?? 1, R = o.R || WD;
  for (let j = 0; j < h; j++) { const rowT = b + (j === 0 ? 2 : j === 1 && h > 5 ? 1 : j === h - 1 ? -1 : 0), off = Math.floor(hash(j, seed, 3) * 11);
    for (let i = 0; i < w; i++) { let t = rowT; const seg = Math.floor((i + off) / 6), g = hash(seg, j, seed);
      if (j > 0 && j < h - 1) { if (g < 0.2) t -= 1; else if (g > 0.88) t += 1; }
      if (o.lit !== false && i === w - 1 && j > 0) t += 1; if (o.dark !== false && i === 0 && j > 0) t -= 1;
      img.px(x + i, y + j, idx(R, t)); } }
  for (let k = 0; k < (o.checks ?? 0); k++) { const L = 5 + Math.floor(hash(k, seed, 7) * 7), cx = x + 2 + Math.floor(hash(k, seed, 5) * Math.max(1, w - L - 4)), cyy = y + 2 + Math.floor(hash(k, seed, 6) * Math.max(1, h - 4));
    for (let i = 0; i < L; i++) { img.px(cx + i, cyy, R[0]); if (i > 0 && i < L - 1) img.px(cx + i, cyy + 1, idx(R, b + 1)); } }
  return img; }
// a post with its grain up the length: banded across its width (a squared post: west face dark, a lit arris, east face light)
export function oakV(img, x, y, w, h, o = {}) { const b = o.b ?? 3, seed = o.seed ?? 1, R = o.R || WD, cham = o.cham ?? 1;
  for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, colT = b + (i < cham ? -1 : u > 0.72 ? 1 : 0) + (cham && i === w - 1 - cham ? 1 : 0), off = Math.floor(hash(i, seed, 3) * 13);
    for (let j = 0; j < h; j++) { let t = colT; const seg = Math.floor((j + off) / 7), g = hash(i, seg, seed);
      if (i > 0 && i < w - 1) { if (g < 0.18) t -= 1; else if (g > 0.9) t += 1; }
      img.px(x + i, y + j, idx(R, t)); } }
  for (let k = 0; k < (o.checks ?? 0); k++) { const L = 6 + Math.floor(hash(k, seed, 7) * 9), cxx = x + 2 + Math.floor(hash(k, seed, 5) * Math.max(1, w - 4)), cyy = y + 2 + Math.floor(hash(k, seed, 6) * Math.max(1, h - L - 4));
    for (let j = 0; j < L; j++) { img.px(cxx, cyy + j, R[0]); if (j > 0 && j < L - 1) img.px(cxx + 1, cyy + j, idx(R, b + 1)); } }
  return img; }

// ---- stone in the castle's 8 px courses
// joints: (course) => [x positions of the vertical joints inside the width]. Lit top row and east edge of every block, a dark
// bed joint at its foot, tooling as 2 x 2 clusters, the odd chipped arris.
export function courses(img, x, y, w, h, o = {}) { const R = o.R || ST, b = o.b ?? 4, ch = o.ch ?? 8, seed = o.seed ?? 1, joints = o.joints || ((c) => (c % 2 ? [Math.round(w * 0.6)] : []));
  for (let c = 0; c * ch < h; c++) { const js = [0, ...joints(c), w], hh = Math.min(ch, h - c * ch);
    for (let k = 0; k + 1 < js.length; k++) { const x0 = js[k], x1 = js[k + 1], tone = b + (hash(c, k, seed) > 0.7 ? 1 : hash(c, k, seed) < 0.2 ? -1 : 0);
      for (let j = 0; j < hh; j++) for (let i = x0; i < x1; i++) { let t = tone; if (j === hh - 1) t = b - 2; else if (i === x0 && k > 0) t = b - 2; else if (j === 0) t = tone + 1; else if (i === x1 - 1) t = tone + 1; else if (i === x0) t = tone - 1;
        if (o.tone) t += o.tone(x + i, y + c * ch + j) || 0; img.px(x + i, y + c * ch + j, idx(R, t)); }
      if (x1 - x0 > 7 && hh > 5) { const tx = x0 + 2 + Math.floor(hash(c, k, seed + 4) * (x1 - x0 - 6)), ty = c * ch + 2 + Math.floor(hash(k, c, seed + 6) * (hh - 5)); img.px(x + tx, y + ty, idx(R, tone - 1)); img.px(x + tx + 1, y + ty, idx(R, tone - 1)); img.px(x + tx + 1, y + ty + 1, idx(R, tone)); } } }
  return img; }

// ---- fire fixtures
// a wrapped pitch head (rag bound round a shaft, cord bands, pitch dripping out of the foot), (cx, y) = middle of its top
export function pitchHead(img, cx, y, h = 11) { const WDT = [5, 7, 8, 8, 8, 8, 7, 7, 6, 5, 4, 4, 3];
  for (let j = 0; j < h; j++) { const wd = WDT[Math.min(j, WDT.length - 1)], x0 = cx - (wd >> 1);
    for (let i = 0; i < wd; i++) { const u = (i + 0.5) / wd, wrap = (j + (i >> 1)) % 4 === 1, side = u < 0.25 ? -1 : u > 0.7 ? 1 : 0;
      let c = wrap ? idx(RG, 2 + side) : idx(BK, 2 + side); if (j < 2) c = idx(BK, u > 0.6 ? 2 : 1); img.px(x0 + i, y + j, c); } }
  img.px(cx + 2, y + 3, BK[4]); img.px(cx + 2, y + 4, BK[4]); img.px(cx + 3, y + 6, BK[4]);   // the gloss of wet pitch on the lit side
  img.px(cx - 3, y + h, BK[1]); img.px(cx - 3, y + h + 1, BK[1]); img.px(cx + 1, y + h, BK[2]); }   // pitch dripping out of the foot
