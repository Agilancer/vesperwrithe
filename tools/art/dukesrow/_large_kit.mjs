// Dukes' Row showpiece kit (large and extras): honey stucco and stone, vermiculated rustication, dull gilt on the livery's grey, wrought
// iron, plum velvet, CLIPPED evergreens (yew, box, bay) and the wood of the garden. Everything is gilded, clipped, painted or polished, and
// a little neglected now (moss in the gilt, an unclipped sprig, the red bole showing where the gilt is worn).
// ONE light: the moon, upper right (tops +2, east faces +1, west faces and feet -1). Outline ink ENV.hall[0], selective.
// Master ramps only (ENV, ZOMBIE, HERO). Gilt is dull (gold 1..3), one glint (gold 4) at most per piece. Fire is never baked as a glow: a flame's
// hot core is returned in `flames`.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp } from '../deco/_brush.mjs';
import { fbm } from '../px.mjs';
import { LIGHT } from '../rig.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, fbm, LIGHT };

// ---------------------------------------------------------------- ramps
export const LS = E.lampstone, CR = E.creamH, LM = E.limeH, GD = E.gold, IR = E.iron, ST = E.stone, PL = E.carpetPool, GV = E.glassV,
  LF = E.leaf, GR = E.grass, BK = E.bark, WD = E.wood, FS = E.firestone, HL = E.hall, DP = E.deep, BZ = E.bronze, VG = E.verdigris,
  GG = E.glassG, FL = E.flame, WX = E.wax, MS = E.mist, EA = E.earth, CL = E.cloud, MO = E.moon, SK = E.sky, GL = E.glass;
export const FC = Z.fleshC, BN = Z.bone, DT = Z.dirt, RU = Z.rust, RB = Z.ragB, SH = Z.shroud, RG = Z.rag;
export const OL = HL[0];
// GILT: dull leaf on a red bole. 0 the deep crevice .. 3 the lit edge; GLINT is the one bright cluster a piece may have; BOLE shows where it is worn
export const GILT = [GD[0], GD[1], GD[2], GD[3]], GLINT = GD[4], BOLE = [FS[2], FS[3], FS[4]];
// LIV: the livery's grey paint (stone ramp, 2 the shade .. 6 the lit edge)
export const LIV = ST;
// YEW: clipped yew, blue-black green; BOX: clipped box, a brighter yellow-green; BAY: glossy bay leaves
export const YEW = [LF[0], LF[1], LF[2], LF[3], GR[3], GR[4]];
export const BOX = [LF[1], GR[1], GR[2], GR[3], GR[4], GR[4]];
export const BAY = [LF[0], LF[2], GR[2], GR[3], GR[4], GR[5]];
// LEAD: cast garden lead (a cool grey that whitens where it weathers)
export const LEAD = [ST[1], ST[2], ST[3], ST[4], ST[5], ST[6]];
// PAINTED GREEN of the treillage (verdigris paint, dull)
export const TRG = [LF[1], VG[0], VG[1], VG[2], GR[4]];

export const H = (x, y, s = 0) => hash(x, y, s), cl = (v, a, b) => Math.max(a, Math.min(b, v));

// a prop: fn(img) paints and may return a list of flame points; then the honey stone is settled a step (painted at the stucco's tones,
// set a step under Straker: see settle below), then the selective outline in the area's ink
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); settle(img, [[LS, LS, 1]]); outline(img, OL, o); return Array.isArray(r) ? { img, flames: r } : img; }
export const lg = (k, title, at, paint, extra = {}) => ({ k, title, at, ...extra, paint });
// Settle a piece's pale materials under Straker's brightness (a body's mean at most 80, its p90 at most 130): every colour of a ramp moved
// n steps down it (the shading kept, the whole a step deeper), or from one ramp onto another. maps: [[fromRamp, toRamp, n]] (n steps down;
// with toRamp a different ramp, index k goes to toRamp[k + n] clamped). Run before the outline.
export function settle(img, maps) { const m = new Map();
  for (const [A, B, n] of maps) A.forEach((c, k) => { const t = B === A ? Math.max(0, k - n) : Math.max(0, Math.min(B.length - 1, k + n)); if (!m.has(c >>> 0)) m.set(c >>> 0, B[t]); });
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = img.get(x, y) >>> 0; if ((c >>> 24) && m.has(c)) img.px(x, y, m.get(c)); } return img; }

// ---------------------------------------------------------------- strokes
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const line = (img, x0, y0, x1, y1, c, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); } };
// a lit block: top +2 (o.hi), east +1, foot -1, west -1
export function blk(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0 && o.top !== false) t += o.hi ?? 2; else if (i === w - 1 && o.east !== false) t += 1; if (j === h - 1 && h > 2 && o.foot !== false) t -= 1; else if (i === 0 && w > 2 && o.west !== false) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }

// ---------------------------------------------------------------- turned and moulded profiles
// A solid of revolution (o.flat: a square-planned block, seen square) about the centre line cx. prof: [[y, halfWidth], ...] top down, linear
// between (o.smooth eases between points). Shaded across the width (banded cylinder, or flat with lit east and dark west arrises) and down
// the profile: where it widens downward the surface faces up and takes the moon (+1, +2), where it narrows it faces down (-1, -2).
export function lathe(img, cx, prof, R, b, o = {}) { const y0 = prof[0][0], y1 = prof[prof.length - 1][0];
  const hwAt = (y) => { if (y < y0 || y > y1) return -1; for (let k = 0; k + 1 < prof.length; k++) { const [ya, ha] = prof[k], [yb, hb] = prof[k + 1]; if (y >= ya && y <= yb) { if (yb === ya) return Math.max(ha, hb); let t = (y - ya) / (yb - ya); if (o.smooth) t = t * t * (3 - 2 * t); return lerp(ha, hb, t); } } return -1; };
  const rows = []; for (let y = y0; y <= y1; y++) { let hw = hwAt(y + 0.5); if (y === y1) hw = hwAt(y1); rows.push(hw); }
  for (let y = y0; y <= y1; y++) { const hw = rows[y - y0]; if (hw <= 0) continue; const up = rows[y - y0 - 1] ?? -1, dn = rows[y - y0 + 1] ?? -1, sl = (dn < 0 ? hw : dn) - (up < 0 ? 0 : up);
    let v = 0; if (up < 0 || up < hw - 0.6) v = 2; else if (sl > 0.9) v = 2; else if (sl > 0.25) v = 1; else if (sl < -0.9) v = -2; else if (sl < -0.25) v = -1;
    if (dn >= 0 && dn < hw - 0.6 && v < 1) v = -1;
    const xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    for (let x = xa; x < xb; x++) { const u = (x - xa + 0.5) / Math.max(1, xb - xa); let t = b + v;
      if (o.flat) { if (x === xb - 1 && xb - xa > 2) t += 1; else if (x === xa && xb - xa > 2) t -= 1; } else t += cylTone(u);
      if (o.tone) t += o.tone(x, y, u, v) || 0; img.px(x, y, idx(R, t)); } }
  return hwAt; }
// a horizontal moulding run w wide at (x, y), one row per letter of `rows` (top down):
//  T a top that takes the moon (+2), t a rounded top (+1), F a flat face (0), f a face a step in shade (-1), d an underside (-2), k a deep
//  shadow line (-3), G gilt fillet (gilt 2, lit end 3), g gilt in shade (gilt 1), B a bead (alternate bead and reel in gilt)
export function mould(img, x, y, w, rows, R, b, o = {}) { for (let j = 0; j < rows.length; j++) { const ch = rows[j];
    for (let i = 0; i < w; i++) { const east = i === w - 1 && o.east !== false, west = i === 0 && o.west !== false; let c;
      if (ch === 'G') c = GILT[east ? 3 : west ? 1 : 2]; else if (ch === 'g') c = GILT[east ? 2 : 1];
      else if (ch === 'B') { const p = (i + (o.ph || 0)) % 5; c = p < 3 ? GILT[p === 2 ? 3 : 2] : p === 3 ? GILT[1] : GILT[0]; }
      else { const t = { T: 2, t: 1, F: 0, f: -1, d: -2, k: -3 }[ch] ?? 0; c = idx(R, b + t + (east && t > -2 ? 1 : 0) - (west && t < 2 ? 1 : 0)); }
      img.px(x + i, y + j, c); } } }

// ---------------------------------------------------------------- stone
// VERMICULATION: the block's face carved into worm tracks. A labyrinth (the zero set of a few cosines of one wavelength in random directions,
// warped): sunk channels about 2 px wide between raised worms; each channel's lower lip takes the moon (its floor faces up), the worm over
// it is shaded; a plain drafted margin (m px) round the face. Lone pixels are cleaned away (no single-pixel noise).
export function vermic(img, x, y, w, h, R, b, seed = 1, o = {}) { const m = o.m ?? 2, lam = o.lam ?? 3.2, N = 5, k = (2 * Math.PI) / lam, th = o.th ?? 0, dp = o.deep ?? 1;
  const ws = []; for (let q = 0; q < N; q++) ws.push([Math.cos(H(q, seed, 1) * Math.PI), Math.sin(H(q, seed, 1) * Math.PI), H(q, seed, 2) * 6.28]);
  const f = (i, j) => { const wx = i + 1.6 * Math.sin(j * 0.45 + seed), wy = j + 1.6 * Math.sin(i * 0.4 + seed * 2); let v = 0; for (const [a, c, p] of ws) v += Math.cos(k * (wx * a + wy * c) + p); return v / N; };
  const iw = w - 2 * m, ih = h - 2 * m, ch = new Uint8Array(Math.max(0, iw * ih));
  for (let j = 0; j < ih; j++) for (let i = 0; i < iw; i++) ch[j * iw + i] = f(i, j) < th ? 1 : 0;
  for (let pass = 0; pass < 2; pass++) for (let j = 0; j < ih; j++) for (let i = 0; i < iw; i++) { const g = (a, c) => (a < 0 || c < 0 || a >= iw || c >= ih ? -1 : ch[c * iw + a]); const v = ch[j * iw + i]; let n = 0; for (const [a, c] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) if (g(a, c) === v) n++; if (n === 0) ch[j * iw + i] = 1 - v; }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; const fi = i - m, fj = j - m, inF = fi >= 0 && fj >= 0 && fi < iw && fj < ih;
    if (!inF) { t = b + 1; if (j === 0) t = b + 2; else if (i === w - 1) t = b + 2; if (j === h - 1) t = b - 1; else if (i === 0) t = b - 1; }
    else { const c = ch[fj * iw + fi], above = fj > 0 ? ch[(fj - 1) * iw + fi] : 0, below = fj + 1 < ih ? ch[(fj + 1) * iw + fi] : 0;
      if (c) t = above ? b - dp : b - dp - (o.lipShade ? 1 : 0); else if (above) t = b + 1; else if (below) t = b; else t = b + 0; if (!c && fi === iw - 1) t += 1; }
    if (inF && (fi === 0 || fj === 0)) t = Math.min(t, b - 1);          // the sunk face's edge in shade under the margin
    img.px(x + i, y + j, idx(R, t)); } }
// a run of rusticated blocks (long and short in turn), each a drafted, vermiculated face; deep V joints between
export function rustic(img, x, y, w, h, R, b, o = {}) { const ch = o.ch ?? 12, seed = o.seed ?? 1;
  for (let c = 0; c * ch < h; c++) { const hh = Math.min(ch, h - c * ch), long = (c + (o.ph || 0)) % 2 === 0, inset = long ? 0 : (o.inset ?? 3);
    vermic(img, x + inset, y + c * ch, w - inset * 2, hh - 1, R, b + (H(c, seed, 5) > 0.6 ? 1 : 0) - (H(c, seed, 6) < 0.2 ? 1 : 0), seed * 7 + c, { m: 2 });
    hl(img, x + inset, y + c * ch + hh - 1, w - inset * 2, idx(R, b - 3)); } }
// honey ashlar (dressed, no draft) w x h in courses ch, joints a step under, a few chips in 2 px groups
export function ashlar(img, x, y, w, h, R, b, o = {}) { const ch = o.ch ?? 8, bw = o.bw ?? 18, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) { const c = Math.floor(j / ch), jy = j % ch, off = (c % 2) * Math.floor(bw / 2);
    for (let i = 0; i < w; i++) { const u = i + off + 64, jx = u % bw, blk0 = Math.floor(u / bw); let t = b + (H(blk0, c, seed) > 0.66 ? 1 : H(blk0, c, seed) < 0.2 ? -1 : 0);
      if (jy === ch - 1 || jx === 0) t = b - 2; else if (jy === 0) t += 1; else if (jx === bw - 1) t += 1;
      if (i === w - 1 && o.east !== false) t = Math.max(t, b + 1); img.px(x + i, y + j, idx(R, t)); } } }
// a scatter of weather on stone: damp in 2..3 px clusters (darker), chips (a dark pit with a lit lower lip); positions by hand where given
export function chips(img, pts, R, b) { for (const [x, y, w = 2] of pts) { hl(img, x, y, w, idx(R, b - 2)); hl(img, x, y + 1, w, idx(R, b + 1)); } }
export function mossAt(img, x, y, w, o = {}) { for (let i = 0; i < w; i++) { const hgt = 1 + (H(i >> 1, x, 3) > 0.5 ? 1 : 0); for (let j = 0; j < hgt; j++) over(img, x + i, y - j, j === hgt - 1 && i % 3 !== 0 ? GR[3] : GR[2]); } }

// ---------------------------------------------------------------- gilt ornament
// a stroke of gilt (or any ramp) through points, w px thick, rendered as a lit bead: tops and east edges take the light
export function giltStroke(img, pts, w = 2, R = GILT, b = 2, o = {}) { const sh = new Shape(img.w, img.h); sh.curve(pts, 1, w, o.n ?? 30);
  render(img, sh, { 1: { R, b, mode: 'box', hi: 1, rt: 1, lo: 1, lf: 1 } }); return sh; }
// a spiral (a scroll's curl) of `turns` from radius r0 at angle a0 inward to r0 * k, turning dir (+1 clockwise on screen)
export function spiral(cx, cy, r0, a0, turns = 1, dir = 1, k = 0.25, n = 24) { const p = []; for (let i = 0; i <= n; i++) { const t = i / n, a = a0 + dir * t * turns * 2 * Math.PI, r = r0 * (1 - (1 - k) * t); p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; }
// curl the end of a polyline: a spiral of `turns` continuing the way the line was turning (or `sense`), radius cr, tightening to k * cr
export function curlEnd(pts, cr = 2.5, turns = 0.9, k = 0.3, sense = 0) { const n = pts.length - 1, [ax, ay] = pts[n - 2] || pts[0], [bx, by] = pts[n - 1], [qx, qy] = pts[n];
  const d1x = bx - ax, d1y = by - ay, d2x = qx - bx, d2y = qy - by, L = Math.hypot(d2x, d2y) || 1, cr0 = d1x * d2y - d1y * d2x, s = sense || Math.sign(cr0) || 1;
  const cx = qx + s * (-d2y / L) * cr, cy = qy + s * (d2x / L) * cr; return [...pts, ...spiral(cx, cy, cr, Math.atan2(qy - cy, qx - cx), turns, s, k, 14).slice(1)]; }
// a C-scroll from p0 to p1 bulging by `bulge` px to one side, both ends curled into the hollow of the C
export function cscroll(p0, p1, bulge, cr = 2.5, n = 16) { const [x0, y0] = p0, [x1, y1] = p1, L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
  let mid = []; for (let i = 0; i <= n; i++) { const t = i / n, b = 4 * bulge * t * (1 - t); mid.push([lerp(x0, x1, t) + nx * b, lerp(y0, y1, t) + ny * b]); }
  mid = curlEnd(mid, cr); mid = curlEnd(mid.reverse(), cr).reverse(); return mid; }
// a C-scroll: an arc from angle a0 to a1 round (cx, cy), radius r, ending in a curl of radius rc at its end
export function scrollPts(cx, cy, r, a0, a1, curl = 0.45, n = 14) { const p = []; for (let i = 0; i <= n; i++) { const t = i / n, a = lerp(a0, a1, t), rr = r * (1 - curl * Math.max(0, (t - 0.55) / 0.45) ** 1.3); p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; }

// ---------------------------------------------------------------- clipped evergreens
// A clipped yew (box, bay) in a part map: parts are painted in order, each its own mass. Every pixel takes a normal from a rounded height
// field over its distance to the part's edge (radius rad: the clipped arris), the normal is SNAPPED to a few facet directions (the planes the
// shears leave), lit by the moon and banded; then the leaf: 3 x 2 clusters, the lit tips on the upper right of each, gaps in the shade. Where
// two facets meet on the lit side a crisp arris row (the shear line) is drawn. o.sprigs: [[x, y, dx, dy, len]] unclipped shoots (neglect).
export function topiary(img, sh, parts, R = YEW, o = {}) { const W = sh.w, Hh = sh.h, seed = o.seed ?? 1;
  const tone = new Int8Array(W * Hh).fill(-9), fac = new Int16Array(W * Hh).fill(-1);
  for (const [pid, P] of Object.entries(parts)) { const p = +pid, rad = P.rad ?? 4, dist = new Float32Array(W * Hh).fill(0);
    const inP = (x, y) => x >= 0 && y >= 0 && x < W && y < Hh && sh.m[y * W + x] === p;
    for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) if (inP(x, y)) { const a = Math.min(inP(x - 1, y) ? dist[y * W + x - 1] + 1 : 1, inP(x, y - 1) ? dist[(y - 1) * W + x] + 1 : 1, inP(x - 1, y - 1) ? dist[(y - 1) * W + x - 1] + 1.41 : 1.41, inP(x + 1, y - 1) ? dist[(y - 1) * W + x + 1] + 1.41 : 1.41); dist[y * W + x] = a; }
    for (let y = Hh - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) if (inP(x, y)) { const i = y * W + x; dist[i] = Math.min(dist[i], inP(x + 1, y) ? dist[i + 1] + 1 : 1, inP(x, y + 1) ? dist[i + W] + 1 : 1, inP(x + 1, y + 1) ? dist[i + W + 1] + 1.41 : 1.41, inP(x - 1, y + 1) ? dist[i + W - 1] + 1.41 : 1.41); }
    const ht = (x, y) => { if (!inP(x, y)) return 0; const d = Math.min(dist[y * W + x], rad); return Math.sqrt(Math.max(0, rad * rad - (rad - d) * (rad - d))); };
    for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { if (!inP(x, y)) continue;
      let nx = (ht(x - 1, y) - ht(x + 1, y)) / 2, ny = (ht(x, y - 1) - ht(x, y + 1)) / 2, nz = 1; const L = Math.hypot(nx, ny, nz); nx /= L; ny /= L; nz /= L;
      const tilt = Math.acos(Math.min(1, nz)), tq = tilt < 0.35 ? 0 : tilt < 0.9 ? 0.6 : 1.2, NA = P.facets ?? 8, a = Math.atan2(ny, nx), aq = Math.round(a / (2 * Math.PI / NA)) * (2 * Math.PI / NA);
      const qx = Math.sin(tq) * Math.cos(aq), qy = Math.sin(tq) * Math.sin(aq), qz = Math.cos(tq), l = qx * LIGHT[0] + qy * LIGHT[1] + qz * LIGHT[2] + (P.lift ?? 0);
      let t = l > 0.88 ? 5 : l > 0.72 ? 4 : l > 0.5 ? 3 : l > 0.2 ? 2 : l > -0.15 ? 1 : 0; if (P.cap !== undefined) t = Math.min(t, P.cap);
      tone[y * W + x] = t; fac[y * W + x] = p * 64 + (tq === 0 ? 0 : Math.round(aq / (2 * Math.PI / NA)) + 8 + (tq > 1 ? 16 : 0)); } }
  // leaf: irregular sprays of 2..3 px (row offsets by hash, so they never line up in dashes); lit tips on the light side, gaps in the shade
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const i = y * W + x; let t = tone[i]; if (t < -1) continue;
    const row = Math.floor(y / 2), off = Math.floor(H(row, seed, 9) * 4), cw = 3, cx = Math.floor((x + off) / cw), lx = (x + off) % cw, ly = y % 2, r = H(cx, row, seed);
    if (t >= 3 && r > (o.tips ?? 0.7) && ly === 0 && lx >= 1) t += 1;
    else if (t <= 3 && r < (t <= 1 ? 0.22 : 0.12) && ly === 1 && lx <= 1) t -= 1;
    const up = y > 0 ? fac[i - W] : -1, rt = x + 1 < W ? fac[i + 1] : -1;
    if (o.arris !== false && tone[i] >= 3 && ((up >= 0 && up !== fac[i] && tone[i - W] < tone[i]) || (rt >= 0 && rt !== fac[i] && tone[i + 1] < tone[i]))) t = Math.max(t, tone[i] + 1);
    img.px(x, y, idx(R, cl(t, 0, R.length - 1))); }
  // a few 2 px tufts of new growth on the lit top since the last clipping
  if (o.tufts !== false) for (let y = 1; y < Hh; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (tone[i] < 0 || tone[i - W] >= -1) continue;
    if (H(x >> 1, y, seed + 3) > (o.tuftP ?? 0.9) && tone[i] >= 3 && x % 2 === 0) { img.px(x, y - 1, idx(R, tone[i])); img.px(x + 1, y - 1, idx(R, tone[i] + 1)); } }
  for (const [x0, y0, dx, dy, len] of o.sprigs || []) for (let s = 0; s < len; s++) { const x = Math.round(x0 + dx * s), y = Math.round(y0 + dy * s); img.px(x, y, R[s === len - 1 ? 5 : 3]); if (s % 2 === 1 && s < len - 1) img.px(x + (Math.abs(dy) > Math.abs(dx) ? 1 : 0), y + (Math.abs(dx) >= Math.abs(dy) ? -1 : 0), R[4]); }
  return tone; }
// a few freshly cut stubs on a clipped face: the pale cut wood of the shoots (2 px, a step of bark and the lit leaf)
export function cuts(img, pts) { for (const [x, y] of pts) { img.px(x, y, GR[4]); img.px(x + 1, y, BK[4]); } }

// ---------------------------------------------------------------- the Versailles box (caisse)
// Panels held in a frame of square corner posts; the posts run down into feet and up into finials; iron corner plates and the hooks that
// let a side panel swing for the roots. Seen square: two posts, one panel between. (cx, yb): centre and floor line. o: w, h (the panel box,
// without feet and finials), post (post width), panel 'field' (a fielded panel, painted) | 'boards' (vertical oak boards), R / b (panel paint),
// PR / pb (posts), fin 'ball' | 'acorn' | 'pine', FR (finial ramp), feet (px). Returns { top, x0, x1 } (the soil line and inner edges).
export function caisse(img, cx, yb, o = {}) { const w = o.w ?? 30, h = o.h ?? 26, pw = o.post ?? 5, feet = o.feet ?? 3, R = o.R ?? LIV, b = o.b ?? 3, PR = o.PR ?? IR, pb = o.pb ?? 2;
  const x0 = Math.round(cx - w / 2), x1 = x0 + w, top = yb - feet - h;
  // the panel between the posts
  if (o.panel === 'boards') { for (let i = x0 + pw; i < x1 - pw; i++) { const bd = Math.floor((i - x0 - pw) / 4), e = (i - x0 - pw) % 4; for (let j = top + 2; j < yb - feet - 1; j++) { let t = b + (e === 3 ? 1 : e === 0 ? -1 : 0) + (H(bd, Math.floor((j + bd * 5) / 6), 7) < 0.18 && e > 0 && e < 3 ? -1 : 0); img.px(i, j, idx(R, t)); } } }
  else { rc(img, x0 + pw, top + 2, w - 2 * pw, h - 3, idx(R, b));
    const fx = x0 + pw + 3, fw = w - 2 * pw - 6, fy = top + 5, fh = h - 9;                                   // the raised field and its bevel
    for (let j = 0; j < fh; j++) for (let i = 0; i < fw; i++) { const bev = Math.min(i, j, fw - 1 - i, fh - 1 - j); let t = b; if (bev < 2) { t = j <= 1 && i >= j && i < fw - j ? b + 2 : i >= fw - 2 && j >= fw - 1 - i ? b + 1 : j >= fh - 2 ? b - 1 : i <= 1 ? b - 1 : b; } img.px(fx + i, fy + j, idx(R, t)); }
    if (o.gilt) { for (let i = fx + 2; i < fx + fw - 2; i++) { img.px(i, fy + 2, GILT[2]); img.px(i, fy + fh - 3, GILT[1]); } for (let j = fy + 2; j < fy + fh - 2; j++) { img.px(fx + 2, j, GILT[1]); img.px(fx + fw - 3, j, GILT[2]); } } }
  // top rail and bottom rail
  mould(img, x0 + pw, top, w - 2 * pw, 'TF', R, b); mould(img, x0 + pw, yb - feet - 1, w - 2 * pw, 'd', R, b);
  // the posts, feet and finials
  for (const [px0, east] of [[x0, false], [x1 - pw, true]]) { for (let j = top - 1; j < yb; j++) for (let i = 0; i < pw; i++) { let t = pb + (i === pw - 1 ? 1 : i === 0 ? -1 : 0) + (east ? 0 : -0); if (j === top - 1) t = pb + 2; if (j >= yb - feet) t = pb - (i === pw - 1 ? 0 : 1); img.px(px0 + i, j, idx(PR, t)); }
    hl(img, px0, yb - feet, pw, idx(PR, pb - 2));
    const fcx = px0 + pw / 2, FR = o.FR ?? GILT, fb = o.fb ?? 1;
    if (o.fin === 'acorn') lathe(img, fcx, [[top - 8, 1.6], [top - 6, 2.6], [top - 4, 2.6], [top - 3, 1.4], [top - 2, 2.8], [top - 1, 2.6]], FR, fb);
    else if (o.fin === 'pine') lathe(img, fcx, [[top - 9, 0.6], [top - 7, 2], [top - 4, 2.8], [top - 3, 1.2], [top - 2, 2.6], [top - 1, 2.4]], FR, fb, { tone: (x, y) => ((x + y) % 3 === 0 ? -1 : 0) });
    else lathe(img, fcx, [[top - 7, 1.2], [top - 6, 2.4], [top - 4, 2.9], [top - 3, 2.4], [top - 2, 1.2], [top - 1, 2.6]], FR, fb, { smooth: true });
    // iron corner plates (the frame's straps)
    if (o.straps !== false) for (const sy of [top + 2, yb - feet - 5]) { for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) img.px(east ? px0 - 3 + i : px0 + pw + i, sy + j, IR[j === 0 ? 4 : i === (east ? 0 : 2) ? 1 : 2]); img.px(east ? px0 - 2 : px0 + pw + 1, sy + 2, IR[5]); } }
  // the swing hook on the east panel edge
  if (o.hook !== false) { img.px(x1 - pw - 1, top + Math.round(h / 2), IR[4]); img.px(x1 - pw - 2, top + Math.round(h / 2) + 1, IR[2]); img.px(x1 - pw - 2, top + Math.round(h / 2), IR[3]); }
  // soil just showing over the rim
  for (let i = x0 + pw; i < x1 - pw; i++) img.px(i, top - 1, DT[i % 5 === 0 ? 2 : 1]);
  return { top: top - 1, x0, x1 }; }

// ---------------------------------------------------------------- the coach lamp
// A carriage lamp seen side-on: a hipped crown with a chimney and a gilt finial, a glazed lantern body tapering to a cup and a drip-spike knob,
// a silvered reflector behind the flame, the glass dark (cold) or lit (warm, dim). (cx, yb) the foot of the cup; returns the flame point or null.
export function coachLamp(img, cx, yb, o = {}) { const lit = o.lit !== false, w = o.w ?? 12, h = o.h ?? 14, FR = o.FR ?? GILT;
  const gy0 = yb - 4 - h, gx0 = Math.round(cx - w / 2);
  // the cup under the body and its knob
  lathe(img, cx, [[yb - 4, w / 2 - 1], [yb - 3, w / 2 - 2], [yb - 2, 2.4], [yb - 1, 1.4], [yb, 1.8]], FR, 1);
  // the glass: four panes seen two at a time (a corner stile in the middle); lit glass in glassG 1..2, a reflector disc behind the flame
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = gx0 + i, y = gy0 + j, edge = i === 0 || i === w - 1, stile = i === Math.floor(w / 2); let c;
    if (edge) c = IR[i === w - 1 ? 3 : 1]; else if (stile) c = IR[2];
    else if (lit) { const d = Math.hypot(i - w / 2 + 0.5, j - h * 0.58); c = d < 2.2 ? GG[2] : d < 4.2 ? GG[1] : (j + i) % 7 === 0 && i > w / 2 ? GG[1] : GG[0]; if (i > w / 2 + 1 && j > 1 && j < 4) c = MO[0]; }
    else { c = (i > w / 2 && j < h - 3 && j > 1 && (i - j) % 6 === 0) ? DP[4] : DP[j < 2 ? 1 : 2]; if (i > w / 2 + 1 && j > 1 && j < 4) c = ST[4]; }
    img.px(x, y, c); }
  if (!lit && o.crack) line(img, gx0 + 2, gy0 + 3, gx0 + 5, gy0 + 9, ST[5]);
  hl(img, gx0, gy0 + h - 1, w, IR[1]); hl(img, gx0, gy0, w, IR[3]);
  // the crown: a hipped roof band in gilt-edged iron and a chimney with a little cap
  for (let j = 0; j < 5; j++) { const hw = w / 2 + 1 - j; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - (cx - hw)) / (2 * hw); img.px(x, gy0 - 1 - j, j === 0 ? FR[u > 0.6 ? 3 : 2] : IR[cl(2 + (u > 0.66 ? 2 : u > 0.4 ? 1 : 0) - (u < 0.2 ? 1 : 0), 0, 5)]); } }
  rc(img, Math.round(cx) - 2, gy0 - 9, 4, 3, IR[2]); hl(img, Math.round(cx) - 2, gy0 - 9, 4, IR[4]); img.px(Math.round(cx) + 1, gy0 - 8, IR[3]);
  hl(img, Math.round(cx) - 3, gy0 - 10, 6, FR[2]); img.px(Math.round(cx) + 2, gy0 - 10, FR[3]);
  img.px(Math.round(cx) - 1, gy0 - 11, FR[2]); img.px(Math.round(cx), gy0 - 11, FR[3]); img.px(Math.round(cx), gy0 - 12, FR[2]);
  return lit ? [Math.round(cx) - 1, gy0 + Math.round(h * 0.58)] : null; }

// ---------------------------------------------------------------- wood
// a squared timber w x h with grain in runs along its length (vert = upright), lit top +2, east +1
export function timber(img, x, y, w, h, R = WD, b = 2, o = {}) { const vert = o.vert ?? h > w, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const al = vert ? j : i, ac = vert ? i : j; let t = b;
    const g = H(ac, Math.floor((al + H(ac, 7, seed) * 9) / 6), seed); if (g < 0.2) t -= 1;
    if (vert) { if (i === w - 1 && w > 2) t = b + 1; else if (i === 0 && w > 2) t = b - 1; if (j === 0 && o.top !== false) t = b + 2; }
    else { if (j === 0 && o.top !== false) t = b + 2; else if (j === h - 1 && h > 2) t = b - 1; if (i === w - 1 && o.east !== false) t += 1; }
    img.px(x + i, y + j, idx(R, t)); } return img; }
// a round rod between two points (a pole, a handle), w thick, shaded across (upper side lit)
export function rod(img, x0, y0, x1, y1, w, R, b, o = {}) { const L = Math.hypot(x1 - x0, y1 - y0) || 1, dx = (x1 - x0) / L, dy = (y1 - y0) / L, nx = dy, ny = -dx, up = ny < 0 || (ny === 0 && nx > 0) ? 1 : -1;
  for (let y = Math.floor(Math.min(y0, y1) - w); y <= Math.ceil(Math.max(y0, y1) + w); y++) for (let x = Math.floor(Math.min(x0, x1) - w); x <= Math.ceil(Math.max(x0, x1) + w); x++) {
    const px = x + 0.5 - x0, py = y + 0.5 - y0, al = px * dx + py * dy, ac = (px * nx + py * ny) * up; if (al < -0.2 || al > L + 0.2 || Math.abs(ac) > w / 2) continue;
    const v = (ac + w / 2) / w; let t = b + (v > 0.7 ? 1 : v < 0.3 ? -1 : 0); if (o.tone) t += o.tone(al, v) || 0; img.px(x, y, idx(R, t)); } }

// ---------------------------------------------------------------- planting and carving
// a trailing runner through pts: a 1 px stem (shade) with leaf pairs every 2..3 px, alternating sides; leaves 2 px with a lit upper pixel and a
// shade pixel under, smaller toward the tip; o.R leaf ramp [shade, body, lit], o.fl flower points along it (index into the sampled stem)
export function trail(img, pts, o = {}) { const R = o.R ?? [LF[3], GR[3], GR[4]], seed = o.seed ?? 1, sh = new Shape(img.w, img.h); sh.curve(pts, 1, 1, 50);
  const st = []; for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (sh.get(x, y)) st.push([x, y]);
  st.sort((a, b) => a[1] - b[1] || a[0] - b[0]); for (const [x, y] of st) img.px(x, y, o.stem ?? GR[2]);
  const n = st.length; for (let k = 1; k < n; k += 3) { const [x, y] = st[k], side = (k / 3) % 2 < 1 ? -1 : 1, big = k < n * 0.7; const lx = x + side;
    img.px(lx, y, R[1]); img.px(lx + side, y, R[2]); if (big) { img.px(lx, y - 1, R[2]); img.px(lx + side, y + 1, R[0]); } else img.px(lx, y + 1, R[0]); }
  for (const k of o.fl || []) { const [x, y] = st[Math.min(n - 1, k)]; img.px(x + 1, y, SH[3]); img.px(x + 2, y, SH[2]); img.px(x + 1, y + 1, SH[1]); }
  return st; }
// smooth bossage: courses of drafted, cushioned blocks with deep V joints (lit lower lip of each joint, dark upper)
export function bossage(img, x, y, w, h, R, b, o = {}) { const ch = o.ch ?? 10, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) { const c = Math.floor(j / ch), jy = j % ch, last = Math.min(ch, h - c * ch) - 1, long = (c + (o.ph || 0)) % 2 === 0, bw = o.bw ?? w, off = long ? 0 : Math.floor(bw / 2);
    for (let i = 0; i < w; i++) { const u = (i + off) % bw, jx = u, lastx = bw - 1; let t = b + (H(Math.floor((i + off) / bw), c, seed) > 0.62 ? 1 : 0);
      if (jy === 0) t = b - 2; else if (jy === 1) t = b + 2; else if (jy === last) t = b - 3; else if (jy === last - 1) t = b - 1;
      if (o.bw && (jx === 0)) t = b - 3; else if (o.bw && jx === 1 && jy > 0 && jy < last) t = Math.min(t, b - 1); else if (o.bw && jx === lastx && jy > 1 && jy < last) t = b + 1;
      if (i === w - 1 && jy > 1 && jy < last - 1) t = b + 1; else if (i === 0 && jy > 1 && jy < last) t = b - 1;
      img.px(x + i, y + j, idx(R, t)); } } }
// a scallop shell (gilt or stone), seen face on: a fan of ribs from a hinge, two ears; w wide, h tall, foot centre (cx, yb)
export function shell(img, cx, yb, w, h, R = GILT, b = 1) { const n = 7, sh = new Shape(img.w, img.h);
  for (let y = yb - h; y < yb; y++) for (let x = Math.floor(cx - w / 2); x <= cx + w / 2; x++) { const u = (x + 0.5 - cx) / (w / 2), v = (yb - y - 0.5) / h; if (v < 0) continue; const r = Math.hypot(u * 1.0, v); if (r > 1 || v < 0.16 - Math.abs(u) * 0.05) continue;
    const a = Math.atan2(v, u), k = Math.floor((a / Math.PI) * n), f = ((a / Math.PI) * n) % 1; let t = b + (f > 0.65 ? -1 : f < 0.3 ? 1 : 0) + (u > 0.2 ? 1 : 0) + (r > 0.85 ? 1 : 0); if (r > 0.88 && f > 0.4 && f < 0.6) continue; img.px(x, y, idx(R, t)); }
  for (const s of [-1, 1]) { rc(img, Math.round(cx + s * 2.5) - 1, yb - 2, 3, 2, idx(R, b + (s > 0 ? 1 : 0))); } }
// loose clippings heaped in a mound (x0..x1 at the base yb, peak height h): short sprigs in every direction, layered from the back (dark)
// to the front (lit), each a 1 px twig with leaf pairs and a pale cut end; a ragged top, never a clipped crest
export function clippings(img, x0, x1, yb, h, R = YEW, seed = 1, n = 70) { const w = x1 - x0;
  for (let k = 0; k < n; k++) { const t = H(k, seed, 1), u = H(k, seed, 2), x = x0 + t * w, top = yb - h * Math.sin(Math.PI * Math.min(1, Math.max(0, (x - x0) / w))) * (0.75 + 0.25 * H(k, seed, 9)), y = lerp(yb, top, Math.sqrt(u));
    const a = H(k, seed, 3) * Math.PI * 2, len = 3 + Math.floor(H(k, seed, 4) * 4), layer = k / n, b = 1 + Math.round(layer * 2 + (y < top + 3 ? 1 : 0));
    for (let s = 0; s < len; s++) { const px = Math.round(x + Math.cos(a) * s), py = Math.round(y + Math.sin(a) * s * 0.7); if (py > yb) continue; img.px(px, py, idx(R, b + (Math.cos(a) > 0.3 && s % 2 ? 1 : 0)));
      if (s % 2 === 1) { img.px(px + (Math.abs(Math.sin(a)) > 0.5 ? 1 : 0), py + (Math.abs(Math.sin(a)) > 0.5 ? 0 : -1), idx(R, b + 1)); } }
    if (H(k, seed, 5) > 0.82) { const ex = Math.round(x + Math.cos(a) * (len - 1)), ey = Math.round(y + Math.sin(a) * (len - 1) * 0.7); if (ey <= yb) img.px(ex, ey, RB[3]); } } }
