// The Ossuary Catacombs' showpiece kit (the LARGE builder's helpers for lg_ and ex_ pieces; the other builders keep their own kits).
// The look (docs/briefs/art-ossuary.md): galleries cut by pick in soft golden-brown TUFA, tiers of loculi and arcosolia, and deeper in the
// monks' architecture of BONE: long-bone ends stacked in courses, skulls laid as a course between them, vertebrae strung as garlands.
// Materials, each its own ramp, dark to light (the body sits mid-ramp; the top value only on lit arrises and crowns):
//   TF  tufa: dirt / fleshC / lampstone, golden-brown, porous, pick-tooled in diagonal bands, soft rounded arrises
//   BN  bone: plum hollows (hall), a grey-plum body (bone 0), lilac lit faces (bone 1), ivory crowns only (bone 2..3). Held down: a body's
//       mean stays at 80 or under and its p90 at 130 or under (Straker: 57 and 97)
//   DS  dressed stone (sarcophagi, ossuaries): a warm grey peperino, violet in its shadows, buff on its lit faces (gambeson / fleshB)
//   PL  plaster and fresco ground: lime and cream in their two lowest steps; red ochre (firestone), yellow ochre (ragB), green earth (verdigris)
//   CY  clay (lamps, tiles): boot / rust;  WD oak;  I iron;  BZ bronze (the castle's bell);  soot deep
// One light from the UPPER RIGHT: tops +2, right faces +1, left faces and feet -1, hard bands. Outline ink Z.dirt[0], selective.
// Texture in 2..4 px clusters placed with intent, never single-pixel noise. Master ramps only (ENV, ZOMBIE, HERO).
import { Img, Shape, render, outline, idx, hash, cylTone, chainV, chainS, E, Z, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, chainV, chainS, E, Z, lerp };

export const TF = [Z.dirt[0], Z.fleshC[0], E.lampstone[2], Z.fleshC[1], E.lampstone[3], Z.fleshC[2], E.lampstone[4], Z.fleshC[3], Z.fleshC[4]];   // 16 27 44 55 68 89 97 130 172
export const BN = [E.deep[0], E.hall[1], E.hall[2], E.hall[3], Z.bone[0], Z.bone[1], Z.bone[2], Z.bone[3]];                                 // 10 24 37 54 71 128 188 232
export const DS = [E.deep[0], E.hall[1], E.hall[2], Z.gambeson[0], Z.bone[0], Z.gambeson[1], Z.gambeson[2], Z.gambeson[3]];                // 10 24 37 46 71 84 131 176
export const PL = [Z.dirt[1], E.limeH[0], E.creamH[0], E.limeH[1], E.creamH[1], E.limeH[2]];                                                // 31 62 69 106 109 153
export const CY = [Z.boot[0], Z.boot[1], Z.boot[2], Z.boot[3], Z.boot[4], Z.rust[3]];                                                         // 19 33 51 77 108 124
export const FR = E.firestone, OC = Z.ragB, VG = E.verdigris, LF = E.leaf, DP = E.deep, WD = E.wood, BK = E.bark, I = E.iron, BZ = E.bronze, FL = E.flame,
  DT = Z.dirt, RU = Z.rust, CP = E.carpetPool, MO = E.moon, HL = E.hall, ST = E.stone;
export const OL = Z.dirt[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------------------------------------------------------------- items
// a piece: fn(img) paints (keep 1 px free round it for the outline; the foot is the last opaque row) and may return flame points
export function mk(w, h, fn, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (o.after) o.after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const lg = (k, title, at, paint, extra = {}) => ({ k, title, at, ...extra, paint });

// ---------------------------------------------------------------- pixels
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const on = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const clr = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, 0); };
// a lit block: top +hi, east +rt, foot -lo, west -lf
export function box(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1 && w > 1) t += o.rt ?? 1; if (j === h - 1 && h > 1) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= o.lf ?? 1; img.px(x + i, y + j, idx(R, t)); } return img; }
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export function shape(img, fn, parts, dx = 0, dy = 0) { const sh = new Shape(img.w, img.h); fn(sh); render(img, sh, parts, dx, dy); return sh; }
// step every painted pixel in a rect along its own ramp (d < 0 darker): a hard band of shade, never noise
const RAMPS = [TF, BN, DS, PL, CY, FR, OC, VG, LF, DP, WD, BK, I, BZ, DT, RU, CP, HL, ST, Z.bone, Z.fleshC, E.lampstone, Z.gambeson, E.limeH, E.creamH, Z.boot], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export function shade(img, x, y, w, h, d = -1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; const e = LOOK.get(img.get(X, Y)); if (e) img.px(X, Y, idx(e[0], e[1] + d)); } }
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };
// an image of its own for a part that must sit behind or in front of others
export const layer = (w, h) => new Img(w, h);

// ---------------------------------------------------------------- tufa
// a face of pick-cut tufa over a rect: golden-brown, porous. The pick strokes come in FLURRIES (one stance's work: 2..4 parallel gouges 4..6 px
// long slanting down to the right, 2 px apart), each gouge dark in its cut with a lit lower lip; the flurries sit in level BANDS o.band tall,
// some bands a step darker (another day's cut); vesicles (2 px pits) here and there; the arrises ROUNDED (o.round, the corners eaten back)
// and lit along the top and the right. o.b the body tone (4..5)
export function tufa(img, x, y, w, h, o = {}) { const b = o.b ?? 5, seed = o.seed ?? 3, band = o.band ?? 10, rd = o.round ?? 2, top = o.top !== false, R = o.R || TF, off = o.off ?? 0;
  const inR = (i, j) => { if (rd <= 0) return true; const cx = i < rd ? rd - i : i >= w - rd ? i - (w - rd - 1) : 0, cyy = j < rd && top ? rd - j : j >= h - rd && o.roundFoot ? j - (h - rd - 1) : 0; return cx * cx + cyy * cyy <= rd * rd + 0.5; };
  const bandT = (j) => { const bnd = Math.floor((j + off) / band); return H(bnd, seed, 7) > 0.66 ? -1 : 0; };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inR(i, j)) continue; let t = b + bandT(j);
      if (j === 0 && top) t = b + 2; else if (j === 1 && top) t = b + 1; if (i === w - 1 && j > 0) t += 1; else if (i === w - 2 && j > 1) t += (o.wide ? 1 : 0); if (i === 0) t -= 1; if (j === h - 1 && o.foot !== false) t -= 1;
      img.px(x + i, y + j, idx(R, t)); }
  if (o.strokes === false) return img;
  for (let bj = -1; bj * band < h + band; bj++) { const y0 = bj * band - (off % band); let i = Math.floor(H(bj + 9, seed, 1) * 8) - 2;
    while (i < w) { const n = 2 + Math.floor(H(i, bj, seed + 3) * 3), L = 4 + Math.floor(H(i, bj, seed + 2) * 3), sy = y0 + 1 + Math.floor(H(i, bj, seed + 4) * Math.max(1, band - L / 2 - 2)), slope = H(bj, seed, 8) > 0.5 ? 0.5 : 0.7, tb = b + bandT(Math.max(0, sy - y));
      if (H(i, bj, seed + 5) > 0.2) for (let q = 0; q < n; q++) for (let k = 0; k < L; k++) { const X = x + i + q * 2 + k, Y = y + sy + Math.round(k * slope); if (Y <= y + 1 || Y >= y + h - 1 || X <= x || X >= x + w - 1 || !img.a(X, Y)) continue;
        img.px(X, Y, idx(R, tb - 2)); if (img.a(X, Y + 1) && Y + 1 < y + h - 1 && k > 0) img.px(X, Y + 1, idx(R, tb + 1)); }
      i += n * 2 + L + 3 + Math.floor(H(i, bj, seed + 6) * 7); } }
  const n = Math.round(w * h / (o.pits ?? 110));
  for (let k = 0; k < n; k++) { const X = x + 2 + Math.floor(H(k, seed, 11) * (w - 4)), Y = y + 3 + Math.floor(H(k, seed, 12) * (h - 5)); if (!img.a(X, Y) || !img.a(X + 1, Y + 1)) continue; img.px(X, Y, idx(R, b - 3)); img.px(X + 1, Y, idx(R, b - 2)); img.px(X, Y + 1, idx(R, b + 1)); }
  return img; }
// a rough tufa lump (fallen spoil, rubble): an irregular lit blob with a dark foot; returns nothing
export function lump(img, cx, yb, w, h, o = {}) { const seed = o.seed ?? 1, R = o.R || TF, b = o.b ?? 5;
  for (let j = 0; j < h; j++) { const v = j / h, hw = (w / 2) * Math.min(1, 0.55 + v * 0.9) * (0.88 + H(j >> 1, seed, 2) * 0.2); for (let i = Math.round(-hw); i < Math.round(hw); i++) { const u = (i + hw) / (2 * hw); let t = b + (j === 0 ? 2 : j === 1 ? 1 : 0) + (u > 0.68 && j < h - 1 ? 1 : 0) - (u < 0.2 ? 1 : 0) - (j === h - 1 ? 1 : 0); if (j > 1 && H(i >> 1, j >> 1, seed + 3) > 0.86) t -= 2; img.px(cx + i, yb - h + j, idx(R, t)); } } }
// a heap of tufa spoil and crumbs on the foot line yb, profile prof(u); lumps in cells of cs px, lit tops, dark joints; returns the crest heights
export function spoil(img, x, yb, w, h, o = {}) { const cs = o.cs ?? 5, seed = o.seed ?? 2, prof = o.prof || ((u) => Math.pow(Math.sin(u * Math.PI), 0.7)), R = o.R || TF, b = o.b ?? 4, tops = [];
  const cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / cs); let d1 = 9, d2 = 9, bx0 = 0, by0 = 0, bh = 0;
    for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const ccx = gx + a, ccy = gy + c, ox = (ccx + H(ccx, ccy, seed)) * cs, oy = (ccy + H(ccx, ccy, seed + 1)) * cs, d = Math.hypot(px - ox, (py - oy) * 1.3) / cs; if (d < d1) { d2 = d1; d1 = d; bx0 = ox; by0 = oy; bh = H(ccx, ccy, seed + 2); } else if (d < d2) d2 = d; }
    return { d1, d2, bx0, by0, bh }; };
  for (let i = 0; i < w; i++) { const t = Math.max(1, Math.round(h * prof((i + 0.5) / w))); tops.push(t);
    for (let j = 0; j < t; j++) { const X = x + i, Y = yb - t + j, c = cell(X + 200, Y + 200), lx = (X + 200 - c.bx0) / cs, ly = (Y + 200 - c.by0) / cs; let tn = b + (c.bh < 0.3 ? -1 : c.bh > 0.8 ? 1 : 0);
      const lit = lx * 0.6 - ly * 0.8; if (lit > 0.35) tn += 1; else if (lit < -0.4) tn -= 1; if (c.d2 - c.d1 < 0.16) tn = b - 2; if (j === 0) tn += 1; if (j > t - 2) tn -= 1;
      img.px(X, Y, idx(R, tn)); } }
  return tops; }

// ---------------------------------------------------------------- bone
// one knuckle end of a long bone seen end-on, set in a course (hand-pixelled): 0 a femur head, a ball (5 x 5); 1 two condyles (7 x 4);
// 2 a small end (4 x 3); 3 a broken shaft with its dark marrow hole (5 x 4); 4 a humerus head (6 x 5). Lit top right (bone 1, an ivory
// pair on the crown of a large one), a grey-plum body, a plum shade on the lower left. (x, y) its top left; returns its width.
//   k socket dark, h plum hollow, s shade, o body, x lit, * ivory crown
export const KNOB = [
  ['.sox.', 'soxx*', 'sooxx', 'ssoox', '.sss.'],
  ['.sx.sx.', 'soxsoxx', 'ssoosox', '.ss.ss.'],
  ['.ox.', 'soxx', '.ss.'],
  ['.sox.', 'skkox', 'sskox', '.sss.'],
  ['.ssox.', 'sooxx*', 'soooxx', 'ssooox', '.ssss.'],
];
const BT = { k: 1, h: 2, s: 3, o: 4, x: 5, '*': 6 };
// paint a grid of the bone letters at (x, y); d shifts every tone (-1 a step into shade); dim takes the ivory crowns off; flip mirrors it
export function boneGrid(img, g, x, y, o = {}) { const d = o.d ?? 0, R = o.R || BN; g.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = o.flip ? row[row.length - 1 - i] : row[i]; if (ch === '.' || ch === ' ') continue; let t = BT[ch]; if (o.dim && t === 6) t = 5; if (ch !== 'k' && ch !== 'h') t += d; img.px(x + i, y + j, idx(R, t)); } }); return g[0].length; }
export function knob(img, x, y, kind = 0, o = {}) { return boneGrid(img, KNOB[kind % KNOB.length], x, y, o); }
// courses of bone ends filling a rect: each course o.ch tall (5), the knobs packed with plum gaps, the courses staggered, a dark bed joint
// under each course. o.d shifts the tones; o.lit(x, y) -> -1..1 darkens or lightens by place (a lamp, a corner)
export function boneCourses(img, x, y, w, h, o = {}) { const ch = o.ch ?? 6, seed = o.seed ?? 5, gap = BN[o.gap ?? 2];
  rc(img, x, y, w, h, gap);
  for (let r = 0, yy = 0; yy < h; r++, yy += ch) { let xx = -Math.floor(H(r, seed, 3) * 5) - (r % 2) * 3;
    while (xx < w) { const k = H(xx + 50, r, seed), kind = k < 0.38 ? 0 : k < 0.66 ? 1 : k < 0.8 ? 4 : k < 0.92 ? 2 : 3, g = KNOB[kind], kw = g[0].length, kh = g.length;
      const tmp = new Img(kw, kh), lt = o.lit ? o.lit(x + xx + kw / 2, y + yy) : 0; boneGrid(tmp, g, 0, 0, { d: (o.d ?? 0) + lt, dim: (o.crown ?? 0.55) < H(xx, r, seed + 9) || lt < 0, flip: H(xx, r, seed + 11) > 0.6 && kind === 1 });
      const dy = Math.max(0, ch - 1 - kh) > 0 ? Math.floor(H(xx, r, seed + 4) * (ch - kh)) : 0;
      for (let j = 0; j < kh; j++) for (let i = 0; i < kw; i++) { const X = x + xx + i, Y = y + yy + dy + j; if (X < x || X >= x + w || Y < y || Y >= y + h || !tmp.a(i, j)) continue; img.px(X, Y, tmp.get(i, j)); }
      xx += kw + (H(xx + 60, r, seed + 2) > 0.65 ? 1 : 0) - (H(xx + 61, r, seed + 2) > 0.8 ? 1 : 0); }
    for (let i = 0; i < w; i++) if (yy + ch - 1 < h && img.get(x + i, y + yy + ch - 1) === gap) img.px(x + i, y + yy + ch - 1, BN[1]); }
  return img; }
// a skull seen from the front (hand-pixelled), jawless as the monks stacked them: a cranium lit on its upper right, the brow over two big dark
// orbits, the nasal hollow, the cheekbones, the upper teeth. Variants: 0 a large one (10 x 9), 1 a middling one (9 x 8), 2 a large one turned
// to its left (our right), 3 the same turned the other way, 4 a small one (8 x 8). The sockets are always dark: never a lit eye.
// o.d shifts the tones, o.dim takes the ivory off. Returns { w, h }.
export const SKULLS = [
  ['...soooxx.', '.sooooxxxx', 'soooooxx*x', 'sooooooxxx', 'skkkoskkkx', 'shkkoshkko', '.soohkoxx.', '..sxsxsx..', '..h.h.h...'],
  ['..sooxxx.', '.sooooxx*', 'sooooooxx', 'skkkokkkx', 'shkkshkko', '.sohkhox.', '..xsxsx..', '..h.h.h..'],
  ['...ssoxxx.', '.sooooxxxx', 'soooooxx*x', 'sooooooxxx', 'sskkoskkkx', 'sshkoshkkx', '.sooohkox.', '..ssxsxsx.', '...h.h.h..'],
  ['..sooxxx..', '.sooooxxx.', 'soooooox*x', 'soooooooxx', 'skkksokkox', 'shkkshkoox', '.sohkooox.', '.sxsxsoo..', '..h.h.h...'],
  ['..soxx..', '.sooxxx*', 'soooooxx', 'skkoskkx', 'shkshkko', '.sohkox.', '..xsxs..', '..h.h...'],
];
export function skull(img, x, y, o = {}) { const v = o.v ?? 0, g = SKULLS[v % SKULLS.length]; boneGrid(img, g, x, y, { d: o.d ?? 0, dim: o.dim, R: o.R });
  return { w: g[0].length, h: g.length }; }
// a course of skulls side by side across w (each 8..10 wide, touching or a pixel apart) on a plum bed 9 tall at (x, y); the gaps between dark.
// o.edgeTurn turns the skulls near each end toward it (a band seen round a curve); o.paint(img, sx, sy, k, sw) may decorate one.
export function skullCourse(img, x, y, w, o = {}) { const seed = o.seed ?? 7, hh = o.h ?? 9; let xx = o.x0 ?? -Math.floor(H(seed, 1, 2) * 4), k = 0;
  if (o.bed !== false) rc(img, x, y, w, hh, BN[o.gap ?? 2]);
  while (xx < w - 3) { const u = (xx + 5) / w; let v = H(k, seed, 3) > 0.55 ? 0 : H(k, seed, 4) > 0.5 ? 1 : H(k, seed, 6) > 0.5 ? 4 : 2;
    if (o.edgeTurn) v = u < 0.2 ? 3 : u > 0.8 ? 2 : v === 2 ? 0 : v;
    const g = SKULLS[v], sw = g[0].length, sh = g.length, dy = hh - sh, t = new Img(sw, sh), lt = o.lit ? o.lit(x + xx + sw / 2) : 0;
    skull(t, 0, 0, { v, d: (o.d ?? 0) + lt, dim: o.dim || H(k, seed, 9) > (o.crown ?? 0.6) || lt < 0 });
    for (let j = 0; j < sh; j++) for (let i = 0; i < sw; i++) { const X = x + xx + i, Y = y + dy + j; if (X < x || X >= x + w || !t.a(i, j)) continue; img.px(X, Y, t.get(i, j)); }
    if (o.paint) o.paint(img, x + xx, y + dy, k, sw);
    xx += sw + (H(k, seed, 10) > 0.6 ? 1 : 0); k++; }
  return img; }
// IVORY SKULLS (the rack's, the arcosolium's, the cornice's): true size (9 px wide, 9 tall: the brief's skull is 8..10) and IVORY, not BN's grey: each has two round sockets
// with a lit bridge between them, a nasal notch under it, cheekbones catching the light under the outer corners of the sockets, and a row
// of upper teeth (jawless, as the monks stacked them). Hand-pixelled in five turns so no two neighbours match: 0 full face, 1 bowed (chin
// down: more crown, the teeth half hidden), 2 turned to our right, 3 turned to our left (the far socket foreshortened to one pixel), 4 an old
// one with a broken crown. The light stays upper right whichever way a skull looks.
//   k socket (darkest), h plum hollow, s shade, o body, x lit, * ivory crown, t tooth, g gap between teeth
export const RSK = [
  ['..soxx*..', '.sooox**.', 'sooooooxx', 'sooooooxx', 'sokkxkkxx', 'sohkohkxx', '.sxokoxx.', '..sohox..', '..tgtgt..'],
  ['..sooxx..', '.soooox*.', 'soooooox*', 'sooooooxx', 'sooooooxx', 'sokkxkkxx', '.shkohkx.', '..sxkox..', '...tgt...'],
  ['..sooxx..', '.soooox*.', 'soooooox*', 'soooooxxx', 'sookkxkxx', 'soohkohxx', '.soxokxx.', '..ssohox.', '...tgtgt.'],
  ['..soox*..', '.sooooxx.', 'soooooox*', 'sooooooxx', 'skxkkooxx', 'shohkooxx', '.skooxox.', '.shoxo...', '.tgtgt...'],
  ['..sxkh...', '.soxhkox.', 'soooxsox*', 'sooooooxx', 'sokkxkkxx', 'sohkohkxx', '.sxokoxx.', '..sohos..', '..tgsgt..'],
];
// ivory: the plum-black socket, a plum hollow, two shades of old brown, the tan body, ivory light, a pale ivory glint (old ones a step down)
export const IV = [DT[0], E.hall[2], Z.fleshC[1], Z.fleshC[2], Z.fleshC[3], Z.gambeson[3], Z.gambeson[4]];
const RT = { k: 0, h: 1, s: 3, o: 4, x: 5, '*': 6, t: 5, g: 1 };
// paint skull v at (x, y) (its top-left); d -1 an old darker skull (the glint gone); paint: 'wreath' (green earth round the brow, a madder rose at
// the temple), 'band' (an ochre band across the brow), 'name' (worn dark strokes across the brow), 'cross' (a small cross on the crown) or none
export function ivorySkull(img, x, y, v, d = 0, paint = '', seed = 1) { const g = RSK[v % RSK.length];
  g.forEach((row, j) => { for (let i = 0; i < 9; i++) { const ch = row[i]; if (ch === '.') continue; let t = RT[ch]; if (ch !== 'k' && ch !== 'h' && ch !== 'g') t = Math.max(2, t + d); if (d < 0 && ch === '*') t = 5 + d; img.px(x + i, y + j, IV[t]); } });
  const brow = v === 1 ? 4 : 3, on2 = (i, j, c) => { const ch = g[j] && g[j][i]; if (ch && ch !== '.' && ch !== 'k' && ch !== 'h') img.px(x + i, y + j, c); };
  if (paint === 'wreath') { for (let i = 0; i < 9; i++) on2(i, brow - 1, (i + seed) % 3 === 0 ? VG[0] : VG[i > 4 ? 2 : 1]); on2(1, brow - 1, FR[4]); on2(2, brow - 1, FR[5]); on2(1, brow - 2, FR[3]); }
  if (paint === 'band') for (let i = 0; i < 9; i++) on2(i, brow - 1, i > 5 ? OC[3] : i < 2 ? OC[1] : OC[2]);
  if (paint === 'name') for (let i = 1; i < 8; i++) if ((i + seed) % 4 !== 1) on2(i, brow - 1, i > 5 ? CY[2] : CY[1]);
  if (paint === 'cross') { for (let j = 0; j < 3; j++) on2(4, j, CY[1]); on2(3, 1, CY[1]); on2(5, 1, CY[2]); } }
// a long bone drawn between two points: a shaft o.w px (3, a little waisted to 2 in its middle third), swelling at each end into a knuckle
// (a femur head at the start, two condyles at the end, 5 px), its upper side lit. Rasterised at its own angle (never a turned bitmap).
export function longBone(img, x0, y0, x1, y1, o = {}) { const b = o.b ?? 4, sw = o.w ?? 3, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux, R = o.R || BN;
  const sg = ny > 0.05 || (Math.abs(ny) <= 0.05 && nx < 0) ? -1 : 1;                                               // the side of the shaft facing up / the light
  const minX = Math.floor(Math.min(x0, x1) - 4), maxX = Math.ceil(Math.max(x0, x1) + 4), minY = Math.floor(Math.min(y0, y1) - 4), maxY = Math.ceil(Math.max(y0, y1) + 4), ends = o.ends !== false;
  for (let Y = minY; Y <= maxY; Y++) for (let X = minX; X <= maxX; X++) { const px = X + 0.5 - x0, py = Y + 0.5 - y0, a = px * ux + py * uy, c = (px * nx + py * ny) * sg; if (a < -2.2 || a > L + 2.2) continue;
    const t = a / L, waist = t > 0.3 && t < 0.7 ? 0.5 : 0; let half = sw / 2 - waist;
    if (ends) { const e0 = Math.max(0, 1 - Math.abs(a - 1) / 3.2), e1 = Math.max(0, 1 - Math.abs(a - L + 1) / 3.2); half = Math.max(half, 1.2 + 1.4 * e0, 1.3 + 1.5 * e1); if (a > L - 1.5 && Math.abs(c) < 0.6) half = 0; }   // the notch between the condyles
    if (a < 0 || a > L) { if (!ends) continue; const ea = a < 0 ? -a : a - L; half = Math.sqrt(Math.max(0, 2.2 * 2.2 - (ea * 1.4) ** 2)) * (a > L ? 1.05 : 0.9); }
    if (c < -half || c >= half) continue; const u = (c + half) / (2 * half); let tn = b + (u > 0.7 ? 1 : u < 0.3 ? -1 : 0);
    if (ends && u > 0.6 && (a < 1.8 || a > L - 1.8) && (o.crown ?? true)) tn = b + 2; img.px(X, Y, idx(R, tn)); }
  return img; }
// a curved bone (an arm of a chandelier, a rib): a smooth stroke through pts (Catmull-Rom), o.w 2..3 thick, the side facing the light
// a step up, the other a step down; o.knuckles adds a small knuckle at each inner point
export function boneCurve(img, pts, o = {}) { const b = o.b ?? 4, w = o.w ?? 2, R = o.R || BN, samples = [];
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < 24; s++) { const t = s / 24, t2 = t * t, t3 = t2 * t, f = (a, b2, c, d) => 0.5 * (2 * b2 + (-a + c) * t + (2 * a - 5 * b2 + 4 * c - d) * t2 + (-a + 3 * b2 - 3 * c + d) * t3); samples.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  samples.push(pts[pts.length - 1]);
  const done = new Map();
  for (let k = 0; k < samples.length; k++) { const a = samples[Math.max(0, k - 1)], c = samples[Math.min(samples.length - 1, k + 1)], dx = c[0] - a[0], dy = c[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    const sg = ny * -0.8 + nx * 0.6 > 0 ? 1 : -1;                                                                    // +normal faces the light?
    for (let q = 0; q < w; q++) { const off = q - (w - 1) / 2, X = Math.round(samples[k][0] + nx * off), Y = Math.round(samples[k][1] + ny * off), side = off * sg, key = X + ',' + Y, t = b + (side > 0.2 ? 1 : side < -0.2 ? -1 : 0);
      if (!done.has(key) || t > done.get(key)) { done.set(key, t); img.px(X, Y, idx(R, t)); } } }
  if (o.knuckles) for (let i = 1; i + 1 < pts.length; i++) boneGrid(img, ['.sx.', 'soxx', '.ss.'], Math.round(pts[i][0]) - 2, Math.round(pts[i][1]) - 1, { d: b - 4 });
  // o.joints: the stroke made of short bones end to end, a joint every o.joints px along it: the shaft swells a pixel each side into the
  // knuckle (lit on the light side), a dark seam across it, the head beyond the seam lit
  if (o.joints) { let acc = 0, next = o.joints, total = 0; for (let k = 1; k < samples.length; k++) total += Math.hypot(samples[k][0] - samples[k - 1][0], samples[k][1] - samples[k - 1][1]);
    for (let k = 1; k < samples.length - 1; k++) { acc += Math.hypot(samples[k][0] - samples[k - 1][0], samples[k][1] - samples[k - 1][1]); if (acc < next || acc > total - 3) continue; next += o.joints;
      const a = samples[k - 1], c = samples[k + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, ux = (c[0] - a[0]) / L, uy = (c[1] - a[1]) / L, nx = -uy, ny = ux, sg = ny * -0.8 + nx * 0.6 > 0 ? 1 : -1;
      for (let q = -(w + 1) / 2; q <= (w + 1) / 2 + 0.01; q += 1) { const X = Math.round(samples[k][0] + nx * q), Y = Math.round(samples[k][1] + ny * q), side = q * sg, edge = Math.abs(q) >= w / 2;
        img.px(X, Y, edge ? idx(R, b + (side > 0 ? 1 : -1)) : R[1]);
        const X2 = Math.round(samples[k][0] + nx * q + ux * 1.4), Y2 = Math.round(samples[k][1] + ny * q + uy * 1.4); if (!edge && side > -0.6) img.px(X2, Y2, idx(R, b + 2)); } } }
  return img; }
// a vertebra seen from the front: a round body with its two transverse wings and the spine's point under it, 7 x 4; o.s 1 a small one 5 x 3
export const VERT = [['.sxox.', 'soxxxx', '.soox.', '..s...'], ['.sox.', 'sooxx', '.ss..']];
export function vertebra(img, cx, y, o = {}) { const g = VERT[o.s ?? 0]; boneGrid(img, g, cx - (g[0].length >> 1), y, { d: o.d ?? 0, R: o.R }); return g.length; }
// a string of vertebrae (a garland) along a sagging curve from (x0, y0) to (x1, y1), sag px at the middle; the beads alternate large and small,
// threaded close so they touch
export function garland(img, x0, y0, x1, y1, sag, o = {}) { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / (o.pitch ?? 4.5)));
  for (let k = 0; k <= n; k++) { const t = k / n, X = Math.round(lerp(x0, x1, t)), Y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); vertebra(img, X, Y - 1, { d: o.d ?? 0, s: k % 2 }); } }

// ---------------------------------------------------------------- dressed stone
// a face of dressed peperino: box-lit (top +hi, the right arris +1, the left and the foot -1), claw-tooled in short level strokes,
// the arrises nicked here and there
export function stone(img, x, y, w, h, o = {}) { const R = o.R || DS, b = o.b ?? 5, seed = o.seed ?? 4;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 1; else if (i === w - 1 && w > 2) t += 1; if (j === h - 1 && h > 2) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (o.tool !== false) for (let j = 2; j < h - 2; j += 2) for (let i = 2; i < w - 4; i++) if (H(Math.floor((x + i) / 3), y + j, seed) > 0.9) { img.px(x + i, y + j, idx(R, b - 1)); img.px(x + i + 1, y + j, idx(R, b - 1)); i += 5; }
  if (o.nicks !== false) for (let i = 2; i < w - 3; i += 4) if (H(x + i, y, seed + 3) > 0.84) { img.px(x + i, y, idx(R, b - 1)); img.px(x + i + 1, y, idx(R, b - 1)); img.px(x + i + 1, y + 1, idx(R, b - 2)); }
  return img; }
// a moulding run (a horizontal profile laid along w): prof is a list of row tones relative to b (e.g. [2, 0, -2, 1, 0, -1] a cyma), lit at the right end
export function moulding(img, x, y, w, prof, R = DS, b = 5) { prof.forEach((t, j) => { for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, b + t + (i === w - 1 ? 1 : i === 0 ? -1 : 0))); }); }

// ---------------------------------------------------------------- timber and iron
// a squared timber standing: right face lit, left arris dark, grain in runs of 3..7 px along it
export function post(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (i === 0 && w > 1) t -= 1; else if (i === w - 1 && w > 2) t += 1; else if (i === w - 2 && w > 4) t += 1; if (j === 0 && o.top !== false) t += 1; if (j === h - 1 && o.foot) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (w >= 3) for (let i = 1; i < w - 1; i++) { let j = 1 + Math.floor(H(i, seed, 3) * 6); while (j < h - 1) { const len = 3 + Math.floor(H(i, j, seed) * 5); if (H(j, i, seed + 1) > 0.5) for (let k = 0; k < len && j + k < h - 1; k++) img.px(x + i, y + j + k, idx(R, b - 1 + (i >= w - 2 ? 1 : 0))); j += len + 4 + Math.floor(H(i, j, seed + 2) * 9); } }
  if (o.checks) for (let k = 0; k < o.checks; k++) { const cx = x + 1 + Math.floor(H(k, seed, 7) * (w - 2)), cyy = y + 3 + Math.floor(H(k, seed, 8) * (h - 12)); for (let j = 0; j < 5 + (k % 3); j++) img.px(cx, cyy + j, idx(R, b - 2)); }
  return img; }
// a squared timber lying: top lit, foot dark, ends +-1, grain in runs of 4..9 px along it
export function beam(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += h > 2 ? (o.hi ?? 2) : 1; else if (j === h - 1 && h > 2) t -= 1; if (i === w - 1 && j > 0) t += 1; else if (i === 0 && j > 0) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (h >= 3) for (let j = 1; j < h - 1; j++) { let i = 1 + Math.floor(H(j, seed, 5) * 6); while (i < w - 1) { const len = 4 + Math.floor(H(i, j, seed) * 6); if (H(j, i, seed + 3) > 0.45) for (let k = 0; k < len && i + k < w - 1; k++) img.px(x + i + k, y + j, idx(R, b - 1)); i += len + 4 + Math.floor(H(i, j, seed + 4) * 9); } }
  return img; }
// a squared timber laid between two points at any angle (a brace, a strut, a cart shaft), t thick; its upper face lit, grain along it in runs
export function strut(img, x0, y0, x1, y1, t, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux, seed = o.seed ?? 3;
  const sgn = ny > 0 ? -1 : 1;                                                                                       // the normal that points up (toward the light)
  const minX = Math.floor(Math.min(x0, x1) - t - 1), maxX = Math.ceil(Math.max(x0, x1) + t + 1), minY = Math.floor(Math.min(y0, y1) - t - 1), maxY = Math.ceil(Math.max(y0, y1) + t + 1);
  for (let Y = minY; Y <= maxY; Y++) for (let X = minX; X <= maxX; X++) { const px = X + 0.5 - x0, py = Y + 0.5 - y0, a = px * ux + py * uy, c = (px * nx + py * ny) * sgn; if (a < 0 || a > L || c < -t / 2 || c >= t / 2) continue;
    const lane = Math.floor(c + t / 2); let tn = b; if (lane === t - 1) tn += o.hi ?? 2; else if (lane === 0) tn -= 1; if (a < 1 || a > L - 1) tn -= 1;
    if (lane > 0 && lane < t - 1 && H(Math.floor(a / 6), lane, seed) > 0.62) tn -= 1; img.px(X, Y, idx(R, tn)); } }
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const tn = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, tn)); } return img; }
export function rivet(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); }
// a ring standing face-on, radius r (a 1 px bar), lit upper right
export function ring(img, cx, cyy, r, R = I, b = 3) { const n = Math.ceil(r * 8); for (let a = 0; a < n; a++) { const t = a / n * Math.PI * 2, x = Math.round(cx + Math.cos(t) * r), y = Math.round(cyy + Math.sin(t) * r), l = Math.cos(t) * 0.6 - Math.sin(t) * 0.8; img.px(x, y, idx(R, b + (l > 0.4 ? 2 : l > -0.2 ? 1 : -1))); } }
// rust bleeding down from an iron fixing over what is painted below it
export function rust(img, x, y, len) { for (let j = 0; j < len; j++) on(img, x + (j > len * 0.6 ? 1 : 0), y + j, j < 2 ? RU[2] : j < len * 0.6 ? RU[1] : RU[0]); }
// a straight run of chain from (x, y0) down to y1 (the brush's links)
export const chain = (img, x, y0, y1) => chainV(img, x, y0, y1, I);

// ---------------------------------------------------------------- clay oil lamp
// a Roman clay lamp seen from the side: a low round body (a flat discus on top with its filling hole), a nozzle reaching out on the `dir` side
// with the wick at its tip, a ring handle at the back; 9 x 4 (o.s 1: 11 x 5). (x, yb): the left end and the foot row. Lit: a small baked tongue
// on the wick and the flame point returned (the game lays its own live flame there); unlit: a soot-black wick hole and null.
export function lamp(img, x, yb, o = {}) { const dir = o.dir ?? 1, big = o.s ? 1 : 0, W = 9 + big * 2, R = CY, b = o.b ?? 3, lit = o.lit !== false;
  const rows = big ? ['...ooxXx...', '..oxxxxxXxx', '.sooxxxxxXX', 'sooooooxxx.', '.sssoooo...'] : ['..oxXx...', '.oxxxxxXx', 'soooxxxXX', '.sssooo..'];
  const g = dir > 0 ? rows : rows.map((r) => [...r].reverse().join(''));
  g.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; const t = ch === 's' ? b - 1 : ch === 'o' ? b : ch === 'x' ? b + 1 : b + 2; img.px(x + i, yb - g.length + 1 + j, idx(R, t)); } });
  // the handle ring at the back and the filling hole on the discus
  const hx = dir > 0 ? x - 1 : x + W, hy = yb - g.length + 2; img.px(hx, hy, idx(R, b)); img.px(hx, hy + 1, idx(R, b - 1)); img.px(dir > 0 ? hx - 1 : hx + 1, hy, idx(R, b - 1));
  const fx = x + Math.floor(W / 2) - 1 + (dir > 0 ? -1 : 1); img.px(fx, yb - g.length + 1, CY[0]);
  const wx = dir > 0 ? x + W - 1 : x, wy = yb - g.length + 1 + (big ? 1 : 1);
  if (!lit) { img.px(wx, wy, DP[0]); return null; }
  img.px(wx, wy - 1, FL[1]); img.px(wx, wy - 2, FL[3]); img.px(wx + (dir > 0 ? 0 : 0), wy - 3, FL[2]); img.px(wx - dir, wy - 1, FL[2]);
  return [wx, wy - 2]; }
// a small iron dish (a drip pan) w wide at (cx, y), its rim lit
export function pan(img, cx, y, w = 7) { const x0 = cx - (w >> 1); hl(img, x0, y, w, I[4]); img.px(x0 + w - 1, y, I[5]); hl(img, x0 + 1, y + 1, w - 2, I[2]); hl(img, x0 + 2, y + 2, w - 4, I[1]); }

// ---------------------------------------------------------------- bronze
// a bell side-on: a turned profile (crown, waist, a flared sound-bow and lip) in bronze, banded across its width (cylTone), moulding wires
// as lit lines at the shoulder and the sound-bow, a dark mouth under the lip with the clapper's ball. cx centre, y the top of the crown,
// w the lip's width, h its height (crown to lip). Returns the y of the lip.
export function bell(img, cx, y, w, h, o = {}) { const R = o.R || BZ, b = o.b ?? 3, hw = w / 2;
  const prof = [[0, 0.34], [0.06, 0.44], [0.16, 0.5], [0.45, 0.52], [0.66, 0.6], [0.8, 0.74], [0.9, 0.92], [1, 1]];
  const hwAt = (v) => { for (let k = 0; k + 1 < prof.length; k++) { const [a, p] = prof[k], [c, q] = prof[k + 1]; if (v <= c) return hw * lerp(p, q, (v - a) / (c - a)); } return hw; };
  for (let j = 0; j < h; j++) { const v = j / (h - 1), r = hwAt(v), x0 = Math.round(cx - r), x1 = Math.round(cx + r);
    for (let X = x0; X < x1; X++) { const u = (X + 0.5 - x0) / (x1 - x0); let t = b + cylTone(u) + (j === 0 ? 1 : 0); if (j >= h - 2) t = j === h - 1 ? b - 1 : b + (u > 0.6 ? 1 : 0); img.px(X, y + j, idx(R, t)); } }
  // moulding wires: two lit lines at the shoulder, two at the sound-bow
  for (const v of [0.2, 0.25, 0.8, 0.86]) { const j = Math.round(v * (h - 1)), r = hwAt(v), x0 = Math.round(cx - r), x1 = Math.round(cx + r); for (let X = x0 + 1; X < x1 - 1; X++) { const u = (X + 0.5 - x0) / (x1 - x0); img.px(X, y + j, idx(R, b + 1 + (u > 0.58 && u < 0.86 ? 1 : 0) - (u < 0.2 ? 1 : 0))); } }
  // the mouth: the dark inside under the lip, the clapper's ball hanging in it
  const lip = y + h; for (let X = Math.round(cx - hw + 2); X < Math.round(cx + hw - 2); X++) img.px(X, lip, DP[0]);
  if (o.clapper !== false) { img.px(Math.round(cx) - 1, lip, I[2]); img.px(Math.round(cx), lip, I[3]); img.px(Math.round(cx) - 1, lip + 1, I[1]); img.px(Math.round(cx), lip + 1, I[2]); }
  return lip; }

// ---------------------------------------------------------------- weave and cloth
// wicker: rows of willow withies woven over and under upright stakes; each over-run a 2..3 px lit cluster, each under a dark notch, the rows
// offset; stakes every `pitch` px. R the withy ramp (wood or bark), b its body
export function wicker(img, x, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, p = o.pitch ?? 4;
  for (let j = 0; j < h; j++) { const row = j >> 1, top = j % 2 === 0; for (let i = 0; i < w; i++) { const ph = (i + (row % 2) * (p >> 1)) % p, under = ph === 0; let t = under ? b - 2 : b + (top ? 1 : 0) + (ph === p - 1 ? -1 : 0); if (i === w - 1) t += 1; if (i === 0) t -= 1; img.px(x + i, y + j, idx(R, t)); } } }
// a cloth hanging w x h at (x, y) in vertical folds of three tones (pitch p), a hem; R / b its ramp
export function drape(img, x, y, w, h, R, b, o = {}) { const p = o.p ?? 6, seed = o.seed ?? 3;
  for (let i = 0; i < w; i++) { const k = Math.floor(i / p), ph = (i + Math.floor(H(k, 1, seed) * 2)) % p;
    for (let j = 0; j < h; j++) { let t = b; if (ph === 0 || ph === p - 1) t -= 1; else if (ph === 1 || ph === 2) t += 1; if (j === 0) t = b + 1; if (i === w - 1) t += 1; if (i === 0) t -= 1; if (j === h - 1) t -= 1; img.px(x + i, y + j, idx(R, t)); } } }

// ---------------------------------------------------------------- cracks and stains
// a crack wandering from (x, y) along a general direction (dx, dy) for n steps: a dark line with a lit lower lip, branching once
export function crack(img, x, y, n, dx = 0, dy = 1, o = {}) { let X = x, Y = y; const seed = o.seed ?? 3, dark = o.c || DT[0];
  for (let k = 0; k < n; k++) { if (!img.a(Math.round(X), Math.round(Y))) break; img.px(Math.round(X), Math.round(Y), dark);
    if (o.lip !== false) { const lx = Math.round(X + (Math.abs(dy) > Math.abs(dx) ? 1 : 0)), ly = Math.round(Y + (Math.abs(dy) > Math.abs(dx) ? 0 : 1)); if (img.a(lx, ly) && img.get(lx, ly) !== dark) img.px(lx, ly, step(img.get(lx, ly), 1)); }
    X += dx + (H(k, seed, 1) - 0.5) * 1.4; Y += dy + (H(k, seed, 2) - 0.5) * 1.4 * (Math.abs(dx) > Math.abs(dy) ? 1 : 0.3); } return [Math.round(X), Math.round(Y)]; }
// soot from a flame: a tall tongue of the deep ramp rising from (cx, yb), widening then thinning, darkest at the root
export function soot(img, cx, yb, h, w, o = {}) { for (let j = 0; j < h; j++) { const v = j / h, hw = w * Math.sin(Math.min(1, v * 1.6 + 0.15) * Math.PI * 0.62) * (1 - v * 0.55); for (let i = Math.round(-hw); i <= Math.round(hw); i++) { const X = cx + i + Math.round(Math.sin(v * 3 + (o.seed ?? 1)) * 1.2 * v), Y = yb - j, e = Math.abs(i) / Math.max(1, hw); if (o.over && !img.a(X, Y)) continue; img.px(X, Y, e > 0.75 || v > 0.75 ? DP[2] : v > 0.45 ? DP[1] : DP[0]); } } }
