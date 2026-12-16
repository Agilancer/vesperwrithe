// The Bone Yards' showpiece kit (the LARGE builder's helpers for lg_ and ex_ pieces; the other builders keep their own kits).
// The look (docs/briefs/art-boneyards.md): an OPEN-AIR burial ground of EARTH, FLINT, YEW, ASH and LIME under the moon. Knapped flint shows a
// dark glassy split face (deep / stone 0..3) rippled round its bulb, a 2..3 px conchoidal gleam (stone 5..6) and a broken white cortex rind
// (bone 1..3) where the nodule's skin curls round the edge; it sits proud of a lime mortar (limeH 1..2). Freestone dressings are limeH 2..3,
// the top step only on a lit arris. Grave clay and topsoil are dirt / earth; turf grass 1..3; slate iron / stone; oak wood; silvered old oak
// gambeson; pyre ash bone-pale with a violet cast (fleshB); black cloth bark; the Watch's oxblood is wine-dark madder (carpetPool 1..3, never the blood-red carpet ramp) and only on cloth. One light, the
// MOON, upper right: tops +2, right faces +1, left faces and feet -1, hard bands. Outline ink ENV.earth[0], selective. Texture in 2..4 px
// clusters placed with intent (where rain runs, where spades cut, where hands wear), never single-pixel noise. Master ramps only.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, lerp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, lerp };

// LM, the freestone: limeH set one step down (its top value only on lit arrises), so dressed stone stays under Straker's brightness
export const LIME = E.limeH;
export const DP = E.deep, ST = E.stone, EA = E.earth, GR = E.grass, LF = E.leaf, BK = E.bark, WD = E.wood, I = E.iron, LM = [E.bark[3], E.limeH[0], E.limeH[1], E.limeH[2], E.limeH[3]],
  CRM = E.creamH, HL = E.hall, LS = E.lampstone, FS = E.firestone, BZ = E.bronze, CP = E.carpetPool.slice(1), FL = E.flame, MS = E.mist, WT = E.water, GD = E.gold;
// LD, freestone in the trims and dressings that face him at eye level: limeH two steps down, its top values on arrises only
export const LD = [E.bark[2], E.bark[3], E.limeH[0], E.limeH[1], E.limeH[2]];
export const BN = Z.bone, DT = Z.dirt, AS = Z.fleshB, RU = Z.rust, GB = Z.gambeson, RB = Z.ragB, SH = Z.shroud;
export const OL = EA[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------------------------------------------------------------- items
// a piece: fn(img) paints (keep 1 px free at the left, right and top for the outline; the foot is the last row) and may return flame points
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const lg = (k, title, at, paint, extra = {}) => ({ k, title, at, ...extra, paint });

// ---------------------------------------------------------------- pixels
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const on = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const clr = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, 0); };
// a lit block: top +hi, east +1, foot -1, west -1
export function box(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1 && w > 1) t += o.rt ?? 1; if (j === h - 1 && h > 1) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= o.lf ?? 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a shape drawn by fn(sh) and rendered with part styles
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const ft = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
export function shape(img, fn, parts, dx = 0, dy = 0) { const sh = new Shape(img.w, img.h); fn(sh); render(img, sh, parts, dx, dy); return sh; }
// step every painted pixel in a rect along its own ramp (d < 0 darker): a hard band of shade, never noise
const RAMPS = [DP, ST, EA, GR, LF, BK, WD, I, LM, CRM, HL, LS, FS, BZ, CP, MS, BN, DT, AS, RU, GB, RB, SH], LOOK = new Map(); for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export function shade(img, x, y, w, h, d = -1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; const e = LOOK.get(img.get(X, Y)); if (e) img.px(X, Y, idx(e[0], e[1] + d)); } }
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };

// ---------------------------------------------------------------- timber
// a squared timber standing: right face lit, left arris dark, grain in runs of 3..7 px along it
export function post(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (i === 0 && w > 1) t -= 1; else if (i === w - 1 && w > 2) t += 1; if (j === 0 && o.top !== false) t += 1; if (j === h - 1 && o.foot) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (w >= 3) for (let i = 1; i < w - 1; i++) { let j = 1 + Math.floor(H(i, seed, 3) * 6); while (j < h - 1) { const len = 3 + Math.floor(H(i, j, seed) * 5); if (H(j, i, seed + 1) > 0.5) for (let k = 0; k < len && j + k < h - 1; k++) img.px(x + i, y + j + k, idx(R, b - 1)); j += len + 4 + Math.floor(H(i, j, seed + 2) * 9); } }
  return img; }
// a squared timber lying: top lit, foot dark, ends +-1, grain in runs of 4..9 px along it
export function beam(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += h > 2 ? (o.hi ?? 2) : 1; else if (j === h - 1 && h > 2) t -= 1; if (i === w - 1 && j > 0 && o.end !== false) t += 1; else if (i === 0 && j > 0 && o.end !== false) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (h >= 3) for (let j = 1; j < h - 1; j++) { let i = 1 + Math.floor(H(j, seed, 5) * 6); while (i < w - 1) { const len = 4 + Math.floor(H(i, j, seed) * 6); if (H(j, i, seed + 3) > 0.45) for (let k = 0; k < len && i + k < w - 1; k++) img.px(x + i + k, y + j, idx(R, b - 1)); i += len + 4 + Math.floor(H(i, j, seed + 4) * 9); } }
  return img; }
// a round pole between two points, w thick (1..4), lit on its upper right
export function pole(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, flat = Math.abs(x1 - x0) > Math.abs(y1 - y0);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n);
    for (let i = 0; i < w; i++) { const u = w === 1 ? 0.6 : i / (w - 1), t = b + (flat ? (u < 0.34 ? 1 : u > 0.75 ? -1 : 0) : (u > 0.66 ? 1 : u < 0.3 ? -1 : 0)); img.px(flat ? x : x + i, flat ? y + i : y, idx(R, t)); } } return img; }
// a cord: 1 px, twisted (two tones every 2 px), optional sag
export function cord(img, x0, y0, x1, y1, R, b = 2, sag = 0) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); img.px(x, y, idx(R, b + ((Math.floor(i / 3)) % 2))); } return img; }
// a rope 2 px thick, lay shown as alternate lit diagonals
export function rope(img, x0, y0, x1, y1, R = RB, b = 2) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)), vert = Math.abs(y1 - y0) > Math.abs(x1 - x0);
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t)), k = Math.floor(i / 2.5) % 2; if (vert) { img.px(x, y, idx(R, b + (k ? 1 : -1))); img.px(x + 1, y, idx(R, b + (k ? 0 : 1))); } else { img.px(x, y, idx(R, b + (k ? 1 : 0))); img.px(x, y + 1, idx(R, b - (k ? 1 : 0) - 1)); } } return img; }

// ---------------------------------------------------------------- iron
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
export function rivet(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); }
// a round ring standing face-on, radius r (iron bar 1 px), lit upper right
export function ring(img, cx, cy, r, R = I, b = 3) { const n = Math.ceil(r * 8); for (let a = 0; a < n; a++) { const t = a / n * Math.PI * 2, x = Math.round(cx + Math.cos(t) * r), y = Math.round(cy + Math.sin(t) * r), l = Math.cos(t) * 0.6 - Math.sin(t) * 0.8; img.px(x, y, idx(R, b + (l > 0.4 ? 2 : l > -0.2 ? 1 : -1))); } }
// a padlock hanging from a hasp staple at (cx, y): shackle arc, a box body 6 x 7 with a keyhole
export function padlock(img, cx, y, R = I) { for (const [i, j, t] of [[-2, 1, 3], [-2, 2, 2], [-1, 0, 4], [0, 0, 4], [1, 0, 5], [2, 1, 4], [2, 2, 3]]) img.px(cx + i, y + j, R[t]);
  box(img, cx - 3, y + 3, 7, 7, R, 2, { hi: 2 }); img.px(cx, y + 5, DP[0]); img.px(cx, y + 6, DP[0]); img.px(cx + 1, y + 7, R[1]); for (let j = 4; j < 9; j++) img.px(cx + 3, y + j, R[4]); }
// rust bleeding from an iron fixing down what is painted below it (runs of 2..5)
export function rust(img, x, y, len, o = {}) { for (let j = 0; j < len; j++) { const X = x + (j > len * 0.6 ? (o.drift ?? 1) : 0), c = j < 2 ? RU[2] : j < len * 0.6 ? RU[1] : RU[0]; on(img, X, y + j, c); if (o.w2 && j < len - 2) on(img, X + 1, y + j, j < 3 ? RU[1] : RU[0]); } }

// ---------------------------------------------------------------- flint and freestone
// one flint nodule. knap: the split face, a dark glassy plane (deep / stone) with its upper right facet a step lighter, one or two ripple
// arcs round the bulb of percussion at the lower left, a 2..3 px conchoidal gleam up right, a broken white cortex rind only along the lit
// upper right edge (bone 1, its brightest point bone 2) and a shadowed lower left edge; whole: a knobbly grey-white cortex with a glassy bite.
// o.tone shifts the face (-1 blacker for flushwork), o.rind 0..1 how much of the lit edge keeps its rind
export function nodule(img, cx, cy, rx, ry, o = {}) { const seed = o.seed ?? 1, knap = o.knap !== false, s1 = H(seed, 1, 9) * 6.28, s2 = H(seed, 2, 9) * 6.28, tone = o.tone ?? 0, rindAmt = o.rind ?? 0.6;
  const NV = 5 + Math.floor(H(seed, 7, 2) * 3), RV = Array.from({ length: NV }, (_, k) => 0.82 + H(seed, k, 11) * 0.3), a0 = H(seed, 8, 3) * 6.28;
  const r = (a) => { const f = (((a - a0) / (Math.PI * 2)) % 1 + 1) % 1 * NV, k = Math.floor(f), t = f - k; return RV[k % NV] * (1 - t) + RV[(k + 1) % NV] * t + 0.02 * Math.sin(3 * a + s1 + s2); }, edgeW = 1.05 / Math.min(rx, ry);
  const bxp = cx - rx * 0.55, byp = cy + ry * 0.5, ripW = 2.2 + H(seed, 5, 1) * 1.2;
  for (let y = Math.floor(cy - ry * 1.25); y <= Math.ceil(cy + ry * 1.25); y++) for (let x = Math.floor(cx - rx * 1.25); x <= Math.ceil(cx + rx * 1.25); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = Math.hypot(u, v), a = Math.atan2(v, u), R0 = r(a); if (d > R0) continue;
    const e = d / R0, lit = u * 0.6 - v * 0.8; let c;
    if (knap) { const edge = e > 1 - edgeW;
      if (edge && lit > 0.2 && H(Math.floor((a + 3.2) * 1.3), seed, 4) < rindAmt) c = BN[lit > 0.75 && rx > 3 ? 2 : 1];
      else if (edge && lit < -0.25) c = DP[1];
      else { const rd = Math.hypot(x + 0.5 - bxp, (y + 0.5 - byp) * 1.3), rip = (rd / ripW) % 1, ring = Math.floor(rd / ripW); let t = 2 + tone + (lit > 0.3 ? 1 : 0);
        if (rip < 0.38 && ring >= 1 && ring <= 2 && e < 0.86) t -= 1; c = t <= 1 ? DP[cl(t + 1, 1, 3)] : ST[cl(t, 2, 4)]; } }
    else { const kn = H(Math.floor(x / 2), Math.floor(y / 2), seed + 3); let t = 1 + (lit > 0.35 ? 1 : lit < -0.35 ? -1 : 0) - (kn > 0.86 && e < 0.8 ? 1 : 0); c = BN[cl(t, 0, 2)]; }
    img.px(x, y, c); }
  if (knap && rx >= 2.6 && ry >= 2.2) { const gx = Math.round(cx + rx * 0.15), gy = Math.round(cy - ry * 0.25); img.px(gx, gy, ST[5]); img.px(gx + 1, gy, ST[6]); if (rx >= 3.6) img.px(gx + 1, gy + 1, ST[5]); }
  if (!knap && rx >= 3) { const bx0 = Math.round(cx - rx * 0.1), by0 = Math.round(cy); for (const [p, q, c] of [[0, 0, ST[2]], [1, 0, ST[3]], [0, 1, DP[2]], [1, 1, ST[2]]]) img.px(bx0 + p, by0 + q, c); } }
// coursed knapped flint in lime mortar over a rect: nodules 5..9 wide nearly touching in rough courses (o.ch 6..8), a 1 px pale joint web,
// a shadow line under each nodule. o.gallet presses small flint chips into the wider joints; o.tone -1 for the black flint of flushwork;
// o.whole how many nodules show their white cortex instead of a split face; o.mortar the joint tone (limeH 0..2)
export function flintWall(img, x, y, w, h, o = {}) { const ch = o.ch ?? 7, seed = o.seed ?? 3, mb = o.mortar ?? 1, nw0 = o.nw ?? 5, nwr = o.nwr ?? 5;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, LIME[mb]);
  const tmp = new Img(w + 20, h + 20);
  for (let r = 0, yy = 0; yy < h + ch; r++, yy += ch) { let xx = -Math.floor(H(r, seed, 2) * 7) - 2;
    while (xx < w + 6) { const nw = nw0 + Math.floor(H(xx + 40, r, seed) * nwr), nh = ch - (H(r, xx + 40, seed + 1) > 0.65 ? 1 : 0), gap = H(xx + 40, r, seed + 5) > 0.75 ? 2 : 1;
      const ccx = xx + nw / 2, ccy = yy + (ch - 1) / 2 + (H(xx + 40, r, seed + 2) > 0.6 ? 0.5 : 0) - (H(xx + 41, r, seed + 2) > 0.8 ? 0.5 : 0), k = H(xx + 40, r, seed + 3), tn = H(r, xx + 40, seed + 4);
      nodule(tmp, ccx + 10, ccy + 10, nw / 2 + 0.2, nh / 2 + 0.1, { seed: xx * 7 + r * 13 + seed, knap: k > (o.whole ?? 0.05), tone: (o.tone ?? 0) + (tn < 0.3 ? -1 : 0), rind: o.rind ?? 0.55 });
      if (o.gallet && gap === 2) { const gx = Math.round(ccx + nw / 2) + 11, gy = yy + 10 + 1 + Math.floor(H(xx, r, seed + 6) * (ch - 4)); tmp.px(gx, gy, ST[3]); tmp.px(gx, gy + 1, DP[2]); tmp.px(gx + 1, gy + 1, ST[2]); }
      xx += nw + gap; } }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (tmp.a(i + 10, j + 10)) img.px(x + i, y + j, tmp.get(i + 10, j + 10)); else if (tmp.a(i + 10, j + 9) && !tmp.a(i + 9, j + 10)) img.px(x + i, y + j, LIME[cl(mb - 1, 0, 4)]); else if (tmp.a(i + 10, j + 9)) img.px(x + i, y + j, LIME[cl(mb - 1, 0, 4)]); }
  return img; }
// a dressed freestone block: box-lit, tooled in 2..3 px strokes, the arrises chipped
export function ashlar(img, x, y, w, h, o = {}) { const R = o.R || LM, b = o.b ?? 2, seed = o.seed ?? 4;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 1; else if (i === w - 1 && w > 2) t += 1; if (j === h - 1 && h > 2) t -= 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (o.lit !== false && w > 3) { for (let i = Math.floor(w * 0.45); i < w - 1; i++) img.px(x + i, y, idx(R, b + 2)); }
  if (o.tool !== false) for (let j = 2; j < h - 2; j += 2) for (let i = 2; i < w - 4; i++) { if (H(Math.floor((x + i + j) / 3), y + j, seed) > 0.9) { img.px(x + i, y + j, idx(R, b - 1)); img.px(x + i + 1, y + j, idx(R, b - 1)); i += 5; } }
  return img; }
// freestone quoins up a corner: alternating long and short blocks (lw / sw wide), course ch, face side 'l' or 'r' (where the long one reaches)
export function quoins(img, x, y, h, o = {}) { const ch = o.ch ?? 8, lw = o.lw ?? 12, sw = o.sw ?? 7, side = o.side ?? 'l', seed = o.seed ?? 6;
  for (let k = 0, yy = y; yy < y + h; k++, yy += ch) { const ww = k % 2 ? sw : lw, hh = Math.min(ch, y + h - yy), xx = side === 'l' ? x : x - ww;
    ashlar(img, xx, yy, ww, hh, { b: o.b ?? 2, seed: seed + k, R: o.R }); for (let i = 0; i < ww; i++) img.px(xx + i, yy + hh - 1, LM[0]); } }
// a lime-washed band of mortar weathering: lime runs from a joint downward (only over what is painted)
export function limeRun(img, x, y, len, c = LM[2]) { for (let j = 0; j < len; j++) { const X = x + (j > len * 0.66 ? 1 : 0); if (j < len - 1 || H(x, y, 3) > 0.4) on(img, X, y + j, c); } }
// incised lettering, illegible: rows of letter strokes in 1..3 px clusters with word gaps; the cut is dark, its lower lip a step lighter
export function letters(img, x, y, w, lines, R, b, o = {}) { const seed = o.seed ?? 5, lh = o.lh ?? 3, center = o.center !== false;
  for (let l = 0; l < lines.length; l++) { const n = Math.min(w, lines[l]), x0 = center ? x + Math.floor((w - n) / 2) : x, yy = y + l * lh;
    let i = 0; while (i < n) { const word = 3 + Math.floor(H(l, i, seed) * 5); for (let k = 0; k < word && i < n; k++, i++) { const g = H(i, l, seed + 1); if (g < 0.2) continue; img.px(x0 + i, yy, idx(R, b - 2)); if (o.lip !== false && g > 0.5 && o.lh !== 2) img.px(x0 + i, yy + 1, idx(R, b + 1)); } i += 2; } }
  return img; }
// a slate slab face: iron-blue grey, split into laminae (faint level lines), lit top
export function slate(img, x, y, w, h, o = {}) { const b = o.b ?? 2, seed = o.seed ?? 8;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += 2; else if (i === w - 1) t += 1; else if (i === 0) t -= 1; if (j === h - 1) t -= 1; if (j > 1 && j < h - 1 && H(Math.floor((x + i) / 7), y + j, seed) > 0.93) t -= 1; img.px(x + i, y + j, idx(I, t)); } return img; }

// ---------------------------------------------------------------- earth
// a heap of earth clods (Voronoi cells cs across) on the foot line yb: prof(u) -> 0..1. Returns the crest height per column.
export function heap(img, x, yb, w, h, R, b, o = {}) { const cs = o.cs ?? 5, seed = o.seed ?? 1, prof = o.prof || ((u) => Math.pow(Math.sin(u * Math.PI), 0.75));
  const cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / cs); let d1 = 9, d2 = 9, bxx = 0, byy = 0, bh = 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const ccx = gx + a, ccy = gy + c, ox = (ccx + H(ccx, ccy, seed)) * cs, oy = (ccy + H(ccx, ccy, seed + 1)) * cs, d = Math.hypot(px - ox, py - oy) / cs; if (d < d1) { d2 = d1; d1 = d; bxx = ox; byy = oy; bh = H(ccx, ccy, seed + 2); } else if (d < d2) d2 = d; } return { d1, d2, bxx, byy, bh }; };
  const tops = [];
  for (let i = 0; i < w; i++) { const t = Math.round(h * prof((i + 0.5) / w)); tops.push(t); for (let j = 0; j < t; j++) { const X = x + i, Y = yb - t + j, c = cell(i + 100, Y + 100), lx = (i + 100 - c.bxx) / cs, ly = (Y + 100 - c.byy) / cs; let tn = b + (c.bh < 0.28 ? -1 : c.bh > 0.74 ? 1 : 0);
      const lit = lx * 0.6 - ly * 0.8; if (lit > 0.4) tn += 1; else if (lit < -0.45) tn -= 1; if (c.d2 - c.d1 < 0.2) tn -= 1; if (j === 0 && !o.softTop) tn += 1; if (o.face && o.face(i, j, t)) tn += o.faceT ?? 0;
      img.px(X, Y, idx(R, tn)); } }
  return tops; }
// a heap of thrown earth on the foot line yb, profile prof(u) -> 0..1: bands by depth (o.layers: [[depth px, R, b], ...] from the crest down,
// the last one to the foot), lit by the slope (the flank facing the moon a step up, the other a step down), clods with lit tops and shadowed feet
// scattered over it (o.clods per 100 px), no cell edges (it is cohesive clay, not rubble). Returns the crest height per column.
export function earthHeap(img, x, yb, w, h, prof, o = {}) { const seed = o.seed ?? 5, layers = o.layers || [[99, DT, 3]], tops = [];
  for (let i = 0; i < w; i++) tops.push(Math.max(1, Math.round(h * prof((i + 0.5) / w))));
  const layerAt = (i, depth) => { let acc = 0; for (const L of layers) { acc += L[0] + Math.round((H(i >> 3, acc, seed) - 0.5) * 3); if (depth < acc) return L; } return layers[layers.length - 1]; };
  const foot = o.foot, footH = (i) => foot ? foot[0] + Math.round((H(i >> 2, 9, seed) - 0.5) * 3 + Math.sin((i + seed) * 0.21) * 1.5) : -1;
  for (let i = 0; i < w; i++) { const t = tops[i], sl = (tops[Math.min(w - 1, i + 2)] - tops[Math.max(0, i - 2)]) / 4, lit = sl < -0.25 ? 1 : sl > 0.45 ? -1 : 0;
    for (let j = 0; j < t; j++) { const depth = j, L = (t - j) <= footH(i) ? foot : layerAt(i, depth), q = H((x + i) >> 2, (yb - t + j) >> 1, seed + 7); let tn = L[2] + (j < 3 ? lit : (lit > 0 && j < 9 ? 1 : 0)) + (j === 0 ? 1 : 0) - (j > t - 3 ? 1 : 0) + (q > 0.9 ? -1 : 0);
      img.px(x + i, yb - t + j, idx(L[1], tn)); } }
  const n = Math.round(w / 100 * (o.clods ?? 14));
  for (let k = 0; k < n; k++) { const i = 3 + Math.floor(H(k, 1, seed) * (w - 8)), t = tops[i]; if (t < 6) continue; const cw = 3 + Math.floor(H(k, 2, seed) * 3), chh = 2 + (cw > 4 ? 1 : 0), j = 1 + Math.floor(Math.pow(H(k, 3, seed), 1.6) * (t - chh - 2)), L = (t - j) <= footH(i) ? foot : layerAt(i, j), X = x + i, Y = yb - t + j;
    for (let q = 0; q < chh; q++) for (let p = 0; p < cw; p++) { if ((p === 0 || p === cw - 1) && (q === 0 || q === chh - 1) && cw > 3) continue; img.px(X + p, Y + q, idx(L[1], L[2] + (q === 0 ? 1 : 0) + (p === cw - 1 ? 1 : 0) - (q === chh - 1 && q > 0 ? 0 : 0))); }
    for (let p = 0; p < cw; p++) if (Y + chh < yb && img.a(X + p, Y + chh)) img.px(X + p, Y + chh, idx(L[1], L[2] - 1)); }
  return tops; }
// a cut turf sod seen side-on: grass blade crust on top, a root mat, clay under; w x h at (x, y)
export function sod(img, x, y, w, h, o = {}) { const seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c; if (j === 0) c = GR[i > w * 0.5 ? 4 : 3]; else if (j === 1) c = GR[i === 0 ? 1 : 2]; else if (j === 2 && h > 3) c = DT[(i + seed) % 4 === 0 ? 3 : 2]; else c = DT[cl(2 + (i === w - 1 ? 1 : 0) - (i === 0 ? 1 : 0) - (j === h - 1 ? 1 : 0), 0, 4)]; img.px(x + i, y + j, c); }
  for (let i = 1; i < w - 1; i += 3 + Math.floor(H(i, seed, 2) * 3)) if (H(i, seed, 4) > 0.4) { img.px(x + i, y - 1, GR[i > w * 0.5 ? 4 : 3]); if (H(i, seed, 5) > 0.6) img.px(x + i + 1, y - 1, GR[3]); } }
// a turf strip along the ground: the foot of a wall or a grave edge (2 rows of grass, tufts in clusters)
export function turf(img, x, yb, w, o = {}) { const seed = o.seed ?? 9; for (let i = 0; i < w; i++) { const X = x + i, lit = H(X >> 1, 1, seed) > 0.45; img.px(X, yb, GR[1]); img.px(X, yb - 1, GR[lit ? 3 : 2]);
    if (H(X >> 1, 2, seed) > 0.55) { img.px(X, yb - 2, GR[lit ? 3 : 2]); if (H(X, 3, seed) > 0.7) img.px(X, yb - 3, GR[lit ? 4 : 3]); } } }

// ---------------------------------------------------------------- the Watch's lantern (one design: a tall iron lantern with horn panes, a pierced cone cap, a ring on top,
// a drip pan under it). cx centre, y the top of its ring; 12 wide, 23 tall. lit: the horn panes glow a dim amber and the flame point is returned; unlit: dark horn.
export function watchLantern(img, cx, y, o = {}) { const lit = o.lit !== false, x0 = cx - 6;
  ring(img, cx, y + 2, 2, I, 3);                                                     // the carrying ring
  for (let j = 0; j < 5; j++) { const hw = 1 + j; for (let i = -hw; i < hw; i++) img.px(cx + i, y + 5 + j, I[cl(2 + (i >= 0 ? 1 : 0) + (j === 4 ? -1 : 0) + ((i + j) % 3 === 0 && j > 1 && j < 4 ? -2 : 0), 0, 5)]); }   // pierced cone cap
  hl(img, x0, y + 10, 12, I[4]); hl(img, x0, y + 11, 12, I[1]);                    // cap rim
  for (let j = 12; j < 22; j++) for (let i = 0; i < 12; i++) { const X = x0 + i, frame = i === 0 || i === 11 || i === 5 || i === 6; let c;
    if (frame) c = I[i === 11 ? 4 : i === 6 ? 3 : i === 0 ? 1 : 2];
    else if (lit) { const core = Math.abs(i - 5.5) < 3 && j > 14 && j < 20; c = core ? LS[6] : LS[(i > 6 ? 5 : 4) - (j > 19 ? 1 : 0)]; }
    else c = j < 15 ? DP[1] : (i > 6 ? HL[2] : HL[1]);
    img.px(X, y + j, c); }
  hl(img, x0 + 1, y + 16, 10, I[2]);                                                 // the mid band of the frame
  hl(img, x0 - 1, y + 22, 14, I[3]); hl(img, x0, y + 23, 12, I[1]); rc(img, cx - 1, y + 24, 2, 1, I[2]);   // drip pan and knob
  if (lit) { rc(img, cx - 1, y + 17, 2, 3, FL[3]); img.px(cx, y + 16, FL[4]); }
  return [cx, y + 18]; }

// ---------------------------------------------------------------- a hand-bell side-on: a turned handle, a crown, a flared bronze bell, the clapper's ball under the lip.
// cx centre, y its top; about 11 x 16
export function handBell(img, cx, y, o = {}) { const R = o.R || BZ;
  shape(img, (s) => { s.rect(cx - 1, y, 3, 6, 1); s.rect(cx - 2, y + 5, 5, 1, 2); s.turn(cx + 0.5, [[y + 6, 2.5], [y + 8, 3.5], [y + 12, 4], [y + 14, 5.5], [y + 15, 6]], 3); }, { 1: cy(WD, 3), 2: bx(R, 3, { hi: 1 }), 3: cy(R, 3, { hi: 1 }) });
  hl(img, cx - 5, y + 13, 11, R[2]); img.px(cx, y + 16, I[3]); img.px(cx + 1, y + 16, I[2]); }

// ---------------------------------------------------------------- a spoked wheel side-on: an iron tyre, felloes (joints marked), turned spokes and a nave with its hub cap.
// (cx, cy) the axle, r the outer radius, n spokes
export function wheel(img, cx, cy, r, o = {}) { const n = o.n ?? 12, R = o.R || WD, b = o.b ?? 3, nave = o.nave ?? Math.max(4, Math.round(r * 0.22)), fel = o.fel ?? 4, lit = (x, y) => (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8;
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + (o.rot ?? 0.13); for (let s = nave - 1; s < r - fel; s += 0.4) { const x = cx + Math.cos(a) * s, y = cy + Math.sin(a) * s; img.px(Math.floor(x), Math.floor(y), idx(R, b - 1)); img.px(Math.floor(x + Math.sin(a) * 0.9), Math.floor(y - Math.cos(a) * 0.9), idx(R, b + (Math.cos(a) > 0 ? 1 : 0))); } }
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const l = lit(x, y), a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx);
    if (d >= r - 2) img.px(x, y, I[cl(2 + (l > r * 0.45 ? 2 : l > 0 ? 1 : l < -r * 0.5 ? -1 : 0) + (d >= r - 1 ? 0 : -1), 0, 5)]);
    else if (d >= r - fel) { const seg = ((a + Math.PI) / (Math.PI * 2) * (n / 2)) % 1; img.px(x, y, seg < 0.04 ? idx(R, b - 2) : idx(R, b + (l > r * 0.35 ? 1 : l < -r * 0.35 ? -1 : 0) + (d < r - fel + 1 ? -1 : 0))); } }
  for (let y = Math.floor(cy - nave); y <= Math.ceil(cy + nave); y++) for (let x = Math.floor(cx - nave); x <= Math.ceil(cx + nave); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > nave) continue; const l = lit(x, y); img.px(x, y, d < nave * 0.45 ? I[l > 0 ? 4 : 2] : d > nave - 1.2 ? I[l > 0 ? 3 : 1] : idx(R, b + (l > 0 ? 1 : -1))); } }

// ---------------------------------------------------------------- cloth: a hanging cloth w x h at (x, y) in vertical folds of three tones (pitch p), a hem row,
// R/b the ramp; folds swing so they are never a stamp
export function drape(img, x, y, w, h, R, b, o = {}) { const p = o.p ?? 6, seed = o.seed ?? 3;
  for (let i = 0; i < w; i++) { const k = Math.floor((i + Math.floor(H(Math.floor(i / p), 0, seed) * 2)) / p), ph = (i + Math.floor(H(k, 1, seed) * 2)) % p, depth = 1 + Math.floor(H(k, 2, seed) * 3);
    for (let j = 0; j < h; j++) { let t = b; if (ph === 0) t -= 1; else if (ph === p - 1) t -= 1; else if (ph === 1 || ph === 2) t += 1; if (ph === 1 && j > depth) t += o.sheen ?? 0; if (j < depth && ph !== 0) t = b; if (i === w - 1) t += 1; if (i === 0) t -= 1; if (j === h - 1) t -= 1; img.px(x + i, y + j, idx(R, t)); } } }
