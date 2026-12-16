// The Bone Yards: kit for the wall, ceiling and front-layer scenery (parts _scenery_w / _x / _y / _z). Read-only for everyone else.
// The look (docs/briefs/art-boneyards.md): open-air burial ground of KNAPPED FLINT, freestone and lime, yew, turf and grave clay, weathered oak,
// black iron, pyre ash; the Lantern Watch's madder (CQ = carpetPool 1..3, never ENV.carpet: it reads as blood) only on cloth. One light, the moon, upper right: tops +2, east +1, west and feet -1. Outline
// ink E.earth[0], selective (deco/_brush outline). Never single-pixel noise: grain, wear, lichen, needles and letters run in 2..6 px clusters.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp };
export const OL = E.earth[0];
// flint and slate, freestone and lime, earth and turf, yew, timber, iron, cloth, fire
export const ST = E.stone, DP = E.deep, LM = E.limeH, CR = E.creamH, EA = E.earth, GR = E.grass, LF = E.leaf, WD = E.wood, BK = E.bark, I = E.iron,
  CP = E.carpet, BZ = E.bronze, FL = E.flame, LS = E.lampstone, CL = E.cloud, MO = E.moon, VG = E.verdigris, HL = E.hall;
export const BN = Z.bone, DT = Z.dirt, RU = Z.rust, FB = Z.fleshB, RG = Z.rag, RB = Z.ragB, HR = Z.hair, SR = Z.shroud, RT = Z.rot, TB = Z.tabard;
// freestone in moonlight: one step under the limeH ramp so a pale monument never outshines Straker (the top value only on arrises)
// madder and wine for cloth (never ENV.carpet, which reads as blood)
export const CQ = E.carpetPool;
export const FS = [E.bark[2], E.limeH[0], E.limeH[1], E.limeH[2], E.limeH[3]];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const LX = 0.6, LY = -0.8;                       // the light, upper right (screen y down)

// a prop: fn(img) paints (leave 1 px free round it for the outline) and may return flame points; after(img) paints over the outline
export function mk(w, h, fn, after, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (after) after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, at, paint, extra = {}) => ({ k, title, at, paint, ...extra });
// a wall item whose lowest edge sits `foot` px over the floor (the default mount is 48): the baker crops, so the anchor carries the lift
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)], foot }; }
export const front = (k, title, paint) => item(k, title, 'floor', paint, { layer: 'front' });
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
const RAMPS = [FS, LM, BN, ST, DP, I, WD, RB, RG, BK, GR, LF, DT, EA, RU, BZ, FB, CP, CR, HR, LS, CL, SR, VG, HL, TB, RT], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
// step one colour d tones along its own ramp
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };
// a darker (or lighter, d < 0) band over painted pixels in a rect, each pixel stepped along its own ramp
export function shade(img, x, y, w, h, d = 1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; img.px(X, Y, step(img.get(X, Y), -d)); } }

// ---------------------------------------------------------------- blocks, bars, bolts
// a lit block (top +hi, east +1, foot -1, west -1)
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += o.rt ?? 1; if (j === h - 1 && h > 1) t -= 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a flat bar: lit on top (horizontal) or east (vertical)
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
// a nail or bolt head, 2 x 2, lit upper right
export function bolt(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); }
// rust: a run 2 wide down a face from (x, y), over painted pixels only
export function rustRun(img, x, y, len, w = 2) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) { const X = x + i + (j > len * 0.6 ? 1 : 0), Y = y + j; if (img.a(X, Y)) over(img, X, Y, j > len - 3 ? RU[1] : i === 0 ? RU[1] : RU[2]); } }
export function rustSpot(img, x, y, big = false) { over(img, x, y, RU[1]); over(img, x + 1, y, RU[2]); over(img, x, y + 1, RU[0]); over(img, x + 1, y + 1, RU[1]); if (big) { over(img, x + 2, y + 1, RU[1]); over(img, x + 1, y + 2, RU[0]); } }
// a round-bar ring seen face-on (hanging flat on the wall), shaded as a torus under the light
export function ring(img, cx, cy, r0, r1, R = I, b = 3, o = {}) { const rm = (r0 + r1) / 2, hw = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d > r1) continue;
    if (o.skip && o.skip(x, y)) continue; const across = (d - rm) / hw, nx = (dx / d) * across, ny = (dy / d) * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55;
    img.px(x, y, idx(R, b + (l > 0.75 ? 2 : l > 0.35 ? 1 : l > -0.1 ? 0 : -1))); }
  return img; }
// one chain link: face-on (an oval ring) or edge-on (a bar), lit on the right
export function link(img, cx, cy, face, s = 6, b = 3, R = I) { if (face) { const W = Math.max(4, Math.round(s * 0.66)), x0 = Math.round(cx - W / 2), y0 = Math.round(cy - s / 2);
    for (let j = 0; j < s; j++) for (let i = 0; i < W; i++) { const ed = j === 0 || j === s - 1 || i === 0 || i === W - 1; if (!ed) continue; if ((i === 0 || i === W - 1) && (j === 0 || j === s - 1)) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 || i === W - 1 ? 1 : i === 0 || j === s - 1 ? -1 : 0))); } }
  else { const y0 = Math.round(cy - (s - 1) / 2); for (let j = 0; j < s - 1; j++) { img.px(Math.round(cx), y0 + j, idx(R, b + 1)); img.px(Math.round(cx) - 1, y0 + j, idx(R, b - 1)); } img.px(Math.round(cx), y0, idx(R, b + 2)); } }
// a hanging chain from (x, y0) down to y1, links alternately face and edge; returns the y of the last link's foot
export function chain(img, x, y0, y1, o = {}) { const s = o.s ?? 6, sp = o.sp ?? s - 2; let k = 0, last = y0; for (let y = y0 + s / 2; y <= y1 - s / 2 + 0.01; y += sp, k++) { link(img, x, y, (k + (o.ph ?? 0)) % 2 === 0, s, o.b ?? 3, o.R || I); last = y + s / 2; } return last; }
// a ceiling eye: a small bolted plate on the top row and a forged eye under it (x centre); returns the y under the eye
export function ceilEye(img, x, w = 9, R = I) { block(img, x - (w >> 1), 0, w, 3, R, 2, { hi: 1 }); bolt(img, x - (w >> 1) + 1, 0, R, 3); bolt(img, x + (w >> 1) - 2, 0, R, 3);
  for (let j = 3; j < 5; j++) { img.px(x, j, R[4]); img.px(x - 1, j, R[2]); } ring(img, x, 7, 1.4, 3.2, R, 3); return 10; }
// a forged hook from (x, y): shank down, a curl opening to the right (o.left: to the left), lit back
export function hook(img, x, y, len = 5, o = {}) { const R = o.R || I, b = o.b ?? 3, f = o.left ? -1 : 1;
  for (let j = 0; j < len; j++) { img.px(x, y + j, idx(R, b - 1)); img.px(x + 1, y + j, idx(R, b + 1)); }
  const pts = [[0, len], [0, len + 2], [1, len + 3], [2, len + 4], [3, len + 4], [4, len + 3], [5, len + 2], [5, len + 1]];
  pts.forEach(([dx, dy], i) => { const X = x + (f > 0 ? dx : 1 - dx), Y = y + dy; img.px(X, Y, idx(R, b + (i < 2 ? -1 : i < 5 ? 0 : 1))); img.px(X + (i < 2 ? f : 0), Y + (i < 2 ? 0 : i < 5 ? -1 : 0), idx(R, b + (i > 4 ? 2 : 1))); });
  img.px(x + (f > 0 ? 5 : -4), y + len, idx(R, b + 2)); }
// a wrought nail driven into a joint: a square head 2 x 2 and its shadow under it
export function nail(img, x, y, R = I) { img.px(x, y, R[3]); img.px(x + 1, y, R[5]); img.px(x, y + 1, R[1]); img.px(x + 1, y + 1, R[3]); }

// ---------------------------------------------------------------- rope, line, path
// a Catmull-Rom path through pts, sampled every ~0.25 px: [[x, y, s(arc length), tx, ty]]
export function path(pts, step = 0.25) { const out = []; let s = 0, px = null, py = null;
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / step));
    for (let k = 0; k <= n; k++) { if (i > 0 && k === 0) continue; const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); if (px !== null) s += Math.hypot(x - px, y - py); px = x; py = y; out.push([x, y, s]); } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out[i].push((b[0] - a[0]) / L, (b[1] - a[1]) / L); }
  return out; }
// laid rope along pts, w px thick: strands as diagonal dark notches every `lay` px, the up-right side lit (lay: 99 for a smooth bar or stem)
export function rope(img, pts, o = {}) { const w = o.w ?? 2, R = o.R || RG, b = o.b ?? 2, per = o.lay ?? 3, P = path(pts);
  for (const [x, y, s, tx, ty] of P) { if (o.from !== undefined && s < o.from) continue; if (o.to !== undefined && s > o.to) continue; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, side = w === 1 ? 0 : (k === w - 1 ? 1 : k === 0 ? -1 : 0), notch = ((Math.floor(s + k * 1.0) % per) + per) % per === per - 1;
      let t = b + side; if (notch && w > 1) t = b - 1 + (side > 0 ? 0 : side < 0 ? -1 : 0); img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, t)); } }
  return P; }
// a thin line or twine (1 px), two tones alternating in 2 px runs
export function twine(img, pts, R = RG, b = 2) { const P = path(pts, 0.3); for (const [x, y, s] of P) img.px(Math.round(x), Math.round(y), idx(R, b + (Math.floor(s / 2) % 2 ? 0 : 1))); return P; }
// a round pole or haft between two points (rasterised at its angle), w thick, banded across its width, lit side up-right
export function pole(img, x0, y0, x1, y1, w, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, tx = dx / L, ty = dy / L; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
  const n = Math.ceil(L * 3); for (let s = 0; s <= n; s++) { const px = x0 + dx * s / n, py = y0 + dy * s / n, al = L * s / n;
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, u = (k + 0.5) / w; let t = b + (w >= 3 ? cylTone(u) : (k === w - 1 ? 1 : 0)); if (o.grain && H(Math.floor(al / 5), k, o.seed ?? 2) > 0.8 && k > 0 && k < w - 1) t -= 1; img.px(Math.round(px + nx * off), Math.round(py + ny * off), idx(R, t)); } }
  return img; }

// ---------------------------------------------------------------- timber
// a board: horizontal (default) or vertical (o.vert). Grain runs ALONG the board in 3..8 px dashes, a lit top (or east) edge, a dark foot (or west)
export function board(img, x, y, w, h, R, b, o = {}) { const vert = !!o.vert, seed = o.seed ?? 1, L = vert ? h : w, A = vert ? w : h;
  for (let a = 0; a < A; a++) for (let s = 0; s < L; s++) { const X = vert ? x + a : x + s, Y = vert ? y + s : y + a; let t = b;
    const edgeLit = vert ? a === A - 1 : a === 0, edgeDark = vert ? a === 0 : a === A - 1;
    if (edgeLit && A > 1) t += vert ? 1 : (o.hi ?? 1); else if (edgeDark && A > 2) t -= 1;
    else { const seg = Math.floor((s + H(a, 7, seed) * 9) / (4 + Math.floor(H(a, 3, seed) * 4))), g = H(seg, a, seed + 11); if (g > 0.8) t -= 1; else if (g < 0.1) t += 1; }
    if (!vert && s === 0 && o.ends !== false) t -= 1;
    img.px(X, Y, idx(R, t)); }
  return img; }

// ---------------------------------------------------------------- stone
// dressed freestone (limeH) in a rect: lit top and east arris, tooled face in 2 px vertical drafts, a dark foot; o.R another stone ramp
export function freestone(img, x, y, w, h, o = {}) { const R = o.R || LM, b = o.b ?? 2, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0 && o.top !== false) t += 1; else if (i === w - 1 && o.east !== false) t += 1; if (j === h - 1 && h > 2) t -= 1; else if (i === 0 && w > 3) t -= 1;
    else if (o.tool !== false && j > 0 && j < h - 1 && i > 0 && i < w - 1 && H(i >> 1, j >> 2, seed) > 0.86) t -= 1;
    img.px(x + i, y + j, idx(R, t)); }
  return img; }
// a knapped flint nodule set or lying: an irregular round (rx, ry) with a white cortex rind round its back, a dark glassy split face and a
// small curved conchoidal gleam (2..3 px) toward the light; o.whole: an unsplit nodule (all cortex, knobbly)
export function flint(img, cx, cy, rx, ry, seed = 1, o = {}) { const k = 7, rad = []; for (let i = 0; i < k; i++) rad.push(0.82 + H(i, 3, seed) * 0.3);
  const R = (a) => { const f = ((a + Math.PI) / (2 * Math.PI)) * k, i = Math.floor(f) % k, t = f - Math.floor(f); return lerp(rad[i], rad[(i + 1) % k], t); };
  const face = o.face ?? 0.72;                    // how much of the nodule the split face fills
  for (let y = Math.floor(cy - ry - 1); y <= Math.ceil(cy + ry + 1); y++) for (let x = Math.floor(cx - rx - 1); x <= Math.ceil(cx + rx + 1); x++) {
    const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, a = Math.atan2(dy, dx), d = Math.hypot(dx, dy) / R(a); if (d > 1) continue;
    const lit = dx * LX + dy * LY; let c;
    if (o.whole) { c = idx(BN, 1 + (lit > 0.35 ? 1 : lit < -0.3 ? -1 : 0) + (H(x >> 1, y >> 1, seed) > 0.8 ? -1 : 0)); if (d > 0.86 && lit < 0) c = BN[0]; }
    else if (d > face + (lit > 0 ? 0.08 : -0.04)) c = d > 0.9 && lit < 0.1 ? BN[1] : lit > 0.2 ? BN[3] : BN[2];   // the rind
    else { const g = (dx + 0.25) * 1.3 + (dy - 0.1); c = g > 0.55 ? ST[2] : g > -0.1 ? DP[2] : g > -0.7 ? DP[1] : DP[0]; if (dy > 0.45 && g < 0.3) c = DP[1]; }
    img.px(x, y, c); }
  if (!o.whole && rx >= 2.5) { const gx = Math.round(cx + rx * 0.22), gy = Math.round(cy - ry * 0.3); img.px(gx, gy, ST[5]); img.px(gx + 1, gy, ST[6]); if (rx >= 3.5) img.px(gx + 1, gy + 1, ST[4]); if (rx >= 4.5) img.px(gx - 1, gy + 1, ST[4]); }
  return img; }
// an inscription: rows of 3 x 4 capitals (illegible at this size), word gaps, the last row shorter; o.ink the cut colour, o.lip a lit lower lip
const GLY = ['111|101|101|101', '110|111|101|110', '111|100|100|111', '101|101|111|101', '111|010|010|010', '100|100|100|111', '111|110|100|111', '101|111|101|101', '010|010|010|010', '111|101|101|111', '110|101|110|101', '011|100|011|110', '101|101|101|111', '111|101|111|100'].map((g) => g.split('|'));
export function letters(img, x, y, w, rows, o = {}) { const ink = o.ink ?? LM[0], lip = o.lip, seed = o.seed ?? 1, gh = o.gh ?? 4, lead = o.lead ?? gh + 2, worn = o.worn ?? 0;
  for (let r = 0; r < rows; r++) { const ww = r === rows - 1 && rows > 1 ? Math.round(w * (0.45 + H(r, 1, seed) * 0.3)) : w, x0 = x + (o.centre ? Math.floor((w - ww) / 2) : 0); let cx = x0, wl = 0;
    const big = o.head && r === 0;
    while (cx + 3 <= x0 + ww) { if (wl > 2 + Math.floor(H(cx, r, seed) * 4)) { cx += 2; wl = 0; continue; }
      const g = GLY[Math.floor(H(cx, r * 7, seed) * GLY.length)];
      for (let j = 0; j < gh; j++) { const row = g[Math.min(3, Math.floor(j * 4 / gh))]; for (let i = 0; i < 3; i++) if (row[i] === '1') { if (worn && H((cx + i) >> 1, (y + r * lead + j) >> 1, seed + 5) < worn) continue; img.px(cx + i, y + r * lead + j, ink); if (lip !== undefined && j === gh - 1) img.px(cx + i, y + r * lead + j + 1, lip); } }
      cx += big ? 5 : 4; wl++; } } }

// ---------------------------------------------------------------- growth: yew, turf, creeper
// a flat yew spray along pts: a twig with two-ranked needles to either side, dark glossy above, paler beneath, tapering to the tip; w half-width
export function yew(img, pts, o = {}) { const P = path(pts, 0.35), L = P[P.length - 1][2], hw0 = o.w ?? 3, seed = o.seed ?? 1, dry = o.dry ?? 0;
  for (const [x, y, s, tx, ty] of P) { let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }   // n points to the lit side
    const taper = s > L - 4 ? (L - s) / 4 : s < 1.5 ? 0.6 : 1, hw = Math.max(0.6, hw0 * taper);
    for (let k = -Math.ceil(hw); k <= Math.ceil(hw); k++) { if (Math.abs(k) > hw + 0.3) continue; const X = Math.round(x + nx * k + tx * Math.abs(k) * 0.55), Y = Math.round(y + ny * k + ty * Math.abs(k) * 0.55);
      const comb = (Math.floor(s * 1.0 + Math.abs(k) * 0.9) % 3) === 0, edge = Math.abs(k) >= hw - 0.4;
      let c; if (k === 0) c = o.twig ?? RU[1]; else if (k > 0) c = comb ? LF[3] : edge ? GR[3] : GR[2]; else c = comb ? LF[1] : edge ? LF[2] : LF[3];
      if (dry && H(Math.floor(s / 3), k > 0 ? 1 : 2, seed) < dry) c = k > 0 ? RG[3] : RG[2];
      img.px(X, Y, c); } }
  return P; }
// a turf tussock: n blades fanning from a base at (x, yb) w wide, h tall, the lit blades to the east; returns nothing
export function tuft(img, x, yb, w, h, seed = 1, o = {}) { const n = o.n ?? Math.max(4, Math.round(w * 0.9)), dead = o.dead ?? 0.15;
  for (let k = 0; k < n; k++) { const bx = x + (k + 0.5) * w / n + (H(k, 1, seed) - 0.5) * 1.5, lean = (bx - (x + w / 2)) / (w / 2) * 0.55 + (H(k, 2, seed) - 0.5) * 0.7 + (o.lean ?? 0), len = h * (0.55 + H(k, 3, seed) * 0.45);
    const isDead = H(k, 4, seed) < dead, R = isDead ? RB : GR, b = isDead ? 2 : (lean > 0.1 ? 3 : 2);
    for (let j = 0; j < len; j++) { const t = j / len, X = Math.round(bx + lean * j + lean * t * t * 3), Y = Math.round(yb - j); img.px(X, Y, idx(R, b + (t > 0.7 ? 1 : t < 0.25 ? -1 : 0))); if (j < len * 0.4) img.px(X + 1, Y, idx(R, b - 1)); } } }
// a lump of grave clay (or turf-topped) lying on its foot yb: an irregular low round, lit top-right, stones in it; o.turf: a grass skin on top
export function clod(img, cx, yb, rx, ry, seed = 1, o = {}) { const R = o.R || DT, b = o.b ?? 2, k = 6, rad = []; for (let i = 0; i < k; i++) rad.push(0.8 + H(i, 9, seed) * 0.32);
  const Rf = (a) => { const f = ((a + Math.PI) / (2 * Math.PI)) * k, i = Math.floor(f) % k, t = f - Math.floor(f); return lerp(rad[i], rad[(i + 1) % k], t); }, cy = yb - ry + 0.5;
  for (let y = Math.floor(cy - ry - 1); y <= yb; y++) for (let x = Math.floor(cx - rx - 1); x <= Math.ceil(cx + rx + 1); x++) { const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, a = Math.atan2(dy, dx), d = Math.hypot(dx, dy) / Rf(a); if (d > 1 && y < yb) continue; if (d > 1.25) continue;
    const lit = dx * LX + dy * LY; let t = b + (lit > 0.45 && d > 0.45 ? 2 : lit > 0.05 ? 1 : lit < -0.45 ? -1 : 0); if (y === yb) t = b - 1; if (H(x >> 1, y >> 1, seed + 3) > 0.84 && d < 0.8) t -= 1;
    img.px(x, y, idx(R, t)); }
  if (o.turf) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { let top = -1; for (let y = 0; y <= yb; y++) if (img.a(x, y) && img.get(x, y) !== 0) { top = y; break; } if (top < 0) continue; img.px(x, top, GR[(x & 3) === 1 ? 2 : 3]); if (H(x, 2, seed) > 0.45) img.px(x, top - 1, GR[2]); } }

// ---------------------------------------------------------------- cloth
// hanging cloth over a mask: tone from vertical folds of period `per` (three tones, hard bands), lit east of each crest, darkening to the hem
export function folds(x, y, per = 6, ph = 0) { const f = Math.sin(((x + ph) / per) * Math.PI * 2 + Math.sin(y / 9) * 0.6); return f > 0.55 ? 1 : f > -0.35 ? 0 : -1; }
