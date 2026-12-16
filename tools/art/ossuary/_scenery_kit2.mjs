// The Ossuary Catacombs: kit for the WALL, CEILING and FRONT-layer scenery (parts _scenery_w / _x / _y / _z). Read-only for everyone else.
// The look (docs/briefs/art-ossuary.md): galleries cut by pick in soft golden-brown TUFA, loculi sealed with tiles and lettered slabs, the dead
// rebuilt by the monks into architecture of bone, pilgrims' offerings, faded frescoes of vines and doves; warm oil-lamp light in niches and the
// cold shaft-light from above, nothing else. One light, upper right: tops +2, east +1, west and feet -1. Outline ink Z.dirt[0], selective
// (deco/_brush outline). Never single-pixel noise: pick marks, flakes, stains and letters run in 2..6 px clusters.
// THE BONE IS HELD DOWN (the brightness yardstick: a body mean of 80 or less, p90 130 or less): bone is old and brown, its body BO[3], lit BO[4],
// the ivory (BO[5]) only on lit top and east edges; the darkest bone steps are the sockets and the gaps.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp };
export const OL = Z.dirt[0];
// tufa (golden-brown, soft), aged bone, lamp clay, terracotta tile, marble, plaster, bronze, iron, timber, linen, soot, flame, moon
export const TF = [Z.dirt[0], Z.dirt[1], E.lampstone[2], E.lampstone[3], E.lampstone[4], E.lampstone[5], E.lampstone[6]];
export const BO = [Z.dirt[0], Z.dirt[1], Z.fleshC[1], Z.fleshC[2], Z.fleshC[3], Z.bone[2]];
export const CY = Z.boot, TC = Z.rust, FS = E.firestone;
export const MB = [E.bark[2], E.bark[3], E.limeH[0], E.limeH[1], E.limeH[2], E.limeH[3]];
export const PL = [Z.dirt[1], Z.ragB[1], E.creamH[0], E.creamH[1], E.creamH[2], E.creamH[3]];
export const BZ = E.bronze, VG = E.verdigris, I = E.iron, WD = E.wood, BK = E.bark, DP = E.deep, FL = E.flame, MO = E.moon, HL = E.hall, LS = E.lampstone;
export const DT = Z.dirt, FC = Z.fleshC, RB = Z.ragB, RG = Z.rag, RU = Z.rust, BN = Z.bone, SR = Z.shroud, CR = E.creamH, LM = E.limeH, ST = E.stone, GR = E.grass, LF = E.leaf, EA = E.earth;
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const LX = 0.6, LY = -0.8;                       // the light, upper right (screen y down)
const L3 = (() => { const v = [0.5, -0.66, 0.56], l = Math.hypot(...v); return v.map((c) => c / l); })();

// a prop: fn(img) paints (leave 1 px free round it for the outline) and may return flame points; after(img) paints over the outline
export function mk(w, h, fn, after, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (after) after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, at, paint, extra = {}) => ({ k, title, at, paint, ...extra });
// a wall item whose lowest edge sits `foot` px over the floor (the default mount is 48): the baker crops, so the anchor carries the lift
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)], foot }; }
export const front = (k, title, paint) => item(k, title, 'floor', paint, { layer: 'front' });
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
const RAMPS = [BO, TF, CY, TC, FS, MB, PL, BZ, VG, I, WD, BK, DP, DT, FC, RB, RG, RU, BN, SR, CR, LM, ST, HL, LS, GR, LF, EA, MO, FL], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
// step one colour d tones along its own ramp
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };
// a darker (d > 0) or lighter (d < 0) band over painted pixels in a rect, each pixel stepped along its own ramp
export function shade(img, x, y, w, h, d = 1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; img.px(X, Y, step(img.get(X, Y), -d)); } }

// ---------------------------------------------------------------- blocks, bars, bolts, iron
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += o.rt ?? 1; if (j === h - 1 && h > 1) t -= 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
export function bolt(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); }
export function nail(img, x, y, R = I) { img.px(x, y, R[3]); img.px(x + 1, y, R[5]); img.px(x, y + 1, R[1]); img.px(x + 1, y + 1, R[3]); }
export function rustRun(img, x, y, len, w = 2) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) { const X = x + i + (j > len * 0.6 ? 1 : 0), Y = y + j; if (img.a(X, Y)) over(img, X, Y, j > len - 3 ? RU[0] : i === 0 ? RU[0] : RU[1]); } }
export function ring(img, cx, cy, r0, r1, R = I, b = 3, o = {}) { const rm = (r0 + r1) / 2, hw = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d > r1) continue;
    if (o.skip && o.skip(x, y)) continue; const across = (d - rm) / hw, nx = (dx / d) * across, ny = (dy / d) * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55;
    img.px(x, y, idx(R, b + (l > 0.75 ? 2 : l > 0.35 ? 1 : l > -0.1 ? 0 : -1))); }
  return img; }
export function link(img, cx, cy, face, s = 6, b = 3, R = I) { if (face) { const W = Math.max(4, Math.round(s * 0.66)), x0 = Math.round(cx - W / 2), y0 = Math.round(cy - s / 2);
    for (let j = 0; j < s; j++) for (let i = 0; i < W; i++) { const ed = j === 0 || j === s - 1 || i === 0 || i === W - 1; if (!ed) continue; if ((i === 0 || i === W - 1) && (j === 0 || j === s - 1)) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 || i === W - 1 ? 1 : i === 0 || j === s - 1 ? -1 : 0))); } }
  else { const y0 = Math.round(cy - (s - 1) / 2); for (let j = 0; j < s - 1; j++) { img.px(Math.round(cx), y0 + j, idx(R, b + 1)); img.px(Math.round(cx) - 1, y0 + j, idx(R, b - 1)); } img.px(Math.round(cx), y0, idx(R, b + 2)); } }
// a hanging chain from (x, y0) down to y1, links alternately face and edge; returns the y of the last link's foot
export function chain(img, x, y0, y1, o = {}) { const s = o.s ?? 6, sp = o.sp ?? s - 2; let k = 0, last = y0; for (let y = y0 + s / 2; y <= y1 - s / 2 + 0.01; y += sp, k++) { link(img, x, y, (k + (o.ph ?? 0)) % 2 === 0, s, o.b ?? 3, o.R || I); last = y + s / 2; } return last; }
// a slanting chain between two points: small links at their angle (face, edge, face ...)
export function chainS(img, x0, y0, x1, y1, o = {}) { const R = o.R || I, b = o.b ?? 3, L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 2.5));
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t)); if (i % 2) { img.px(x, y, idx(R, b + 1)); } else { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 1)); img.px(x, y + 1, idx(R, b - 1)); } } }
// a ceiling eye: a small plate on the top row, a forged eye under it (x centre); returns the y under the eye
export function ceilEye(img, x, w = 9, R = I) { block(img, x - (w >> 1), 0, w, 3, R, 2, { hi: 1 }); bolt(img, x - (w >> 1) + 1, 0, R, 3); bolt(img, x + (w >> 1) - 2, 0, R, 3);
  for (let j = 3; j < 5; j++) { img.px(x, j, R[4]); img.px(x - 1, j, R[2]); } ring(img, x, 7, 1.4, 3.2, R, 3); return 10; }
// a forged hook from (x, y): shank down, a curl opening to the right (o.left: to the left), lit back
export function hook(img, x, y, len = 5, o = {}) { const R = o.R || I, b = o.b ?? 3, f = o.left ? -1 : 1;
  for (let j = 0; j < len; j++) { img.px(x, y + j, idx(R, b - 1)); img.px(x + 1, y + j, idx(R, b + 1)); }
  const pts = [[0, len], [0, len + 2], [1, len + 3], [2, len + 4], [3, len + 4], [4, len + 3], [5, len + 2], [5, len + 1]];
  pts.forEach(([dx, dy], i) => { const X = x + (f > 0 ? dx : 1 - dx), Y = y + dy; img.px(X, Y, idx(R, b + (i < 2 ? -1 : i < 5 ? 0 : 1))); img.px(X + (i < 2 ? f : 0), Y + (i < 2 ? 0 : i < 5 ? -1 : 0), idx(R, b + (i > 4 ? 2 : 1))); }); }

// ---------------------------------------------------------------- rope, line, rods
export function path(pts, step = 0.25) { const out = []; let s = 0, px = null, py = null;
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / step));
    for (let k = 0; k <= n; k++) { if (i > 0 && k === 0) continue; const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); if (px !== null) s += Math.hypot(x - px, y - py); px = x; py = y; out.push([x, y, s]); } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out[i].push((b[0] - a[0]) / L, (b[1] - a[1]) / L); }
  return out; }
// laid rope (or a smooth rod: lay 99) along pts, w px thick, the up-right side lit
export function rope(img, pts, o = {}) { const w = o.w ?? 2, R = o.R || RG, b = o.b ?? 2, per = o.lay ?? 3, P = path(pts);
  for (const [x, y, s, tx, ty] of P) { if (o.from !== undefined && s < o.from) continue; if (o.to !== undefined && s > o.to) continue; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, side = w === 1 ? 0 : (k === w - 1 ? 1 : k === 0 ? -1 : 0), notch = ((Math.floor(s + k * 1.0) % per) + per) % per === per - 1;
      let t = b + side; if (notch && w > 1) t = b - 1 + (side > 0 ? 0 : side < 0 ? -1 : 0); img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, t)); } }
  return P; }
export function twine(img, pts, R = RG, b = 2) { const P = path(pts, 0.3); for (const [x, y, s] of P) img.px(Math.round(x), Math.round(y), idx(R, b + (Math.floor(s / 2) % 2 ? 0 : 1))); return P; }
export function pole(img, x0, y0, x1, y1, w, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, tx = dx / L, ty = dy / L; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
  const n = Math.ceil(L * 3); for (let s = 0; s <= n; s++) { const px = x0 + dx * s / n, py = y0 + dy * s / n, al = L * s / n;
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, u = (k + 0.5) / w; let t = b + (w >= 3 ? cylTone(u) : (k === w - 1 ? 1 : 0)); if (o.grain && H(Math.floor(al / 5), k, o.seed ?? 2) > 0.8 && k > 0 && k < w - 1) t -= 1; img.px(Math.round(px + nx * off), Math.round(py + ny * off), idx(R, t)); } }
  return img; }
// a board: horizontal (default) or vertical (o.vert). Grain runs ALONG the board in 3..8 px dashes, a lit top (or east) edge, a dark foot (or west)
export function board(img, x, y, w, h, R, b, o = {}) { const vert = !!o.vert, seed = o.seed ?? 1, L = vert ? h : w, A = vert ? w : h;
  for (let a = 0; a < A; a++) for (let s = 0; s < L; s++) { const X = vert ? x + a : x + s, Y = vert ? y + s : y + a; let t = b;
    const edgeLit = vert ? a === A - 1 : a === 0, edgeDark = vert ? a === 0 : a === A - 1;
    if (edgeLit && A > 1) t += vert ? 1 : (o.hi ?? 1); else if (edgeDark && A > 2) t -= 1;
    else { const seg = Math.floor((s + H(a, 7, seed) * 9) / (4 + Math.floor(H(a, 3, seed) * 4))), g = H(seg, a, seed + 11); if (g > 0.8) t -= 1; else if (g < 0.1) t += 1; }
    if (!vert && s === 0 && o.ends !== false) t -= 1;
    img.px(X, Y, idx(R, t)); }
  return img; }

// ---------------------------------------------------------------- the solid-shape shader
// Paint every pixel where sdf(x, y) <= 0 (x, y at pixel centres) as a rounded solid lit by the one light: its outward normal from the field's
// gradient, its rim-ness e from its depth (0 deep inside, 1 on the edge; `hw` the depth at which it is flat). Hard bands: the rim facing the light
// +1 (+2, the crown, only where the rim faces it squarely: o.crown the threshold), the rim facing away -1 (when o.low and the form is thick), the
// rest the body. o.tone(x, y, t, l, e) may adjust the band; o.only(x, y) may veto a pixel. Returns the count painted.
export function solid(img, sdf, R, b, o = {}) { const [x0, y0, x1, y1] = o.box || [0, 0, img.w - 1, img.h - 1], hw = o.hw ?? 2, crown = o.crown ?? 0.9, low = o.low ?? hw >= 1.5; let n = 0;
  for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(img.h - 1, Math.ceil(y1)); y++) for (let x = Math.max(0, Math.floor(x0)); x <= Math.min(img.w - 1, Math.ceil(x1)); x++) { const X = x + 0.5, Y = y + 0.5, d = sdf(X, Y); if (d > 0) continue; if (o.only && !o.only(x, y)) continue;
    const gx = sdf(X + 0.5, Y) - sdf(X - 0.5, Y), gy = sdf(X, Y + 0.5) - sdf(X, Y - 0.5), gl = Math.hypot(gx, gy) || 1, e = 1 - clamp(-d / hw, 0, 1), l = (gx / gl) * LX + (gy / gl) * LY;
    let t = b; if (e > 0.34 && l > 0.42) t += 1; if (e > 0.55 && l > crown) t += 1; if (low && e > 0.5 && l < -0.45) t -= 1; if (o.plateau && e <= 0.34) t += o.plateau;
    if (o.tone) t = o.tone(x, y, t, l, e) ?? t; img.px(x, y, idx(R, t)); n++; }
  return n; }
// distance helpers for sdf shapes
export const segD = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, t = clamp(((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy || 1), 0, 1); return Math.hypot(px - ax - vx * t, py - ay - vy * t); };
export const circD = (px, py, cx, cy, r) => Math.hypot(px - cx, py - cy) - r;
export const ellD = (px, py, cx, cy, rx, ry) => { const u = (px - cx) / rx, v = (py - cy) / ry, k = Math.hypot(u, v); return (k - 1) * Math.min(rx, ry); };
export const smin = (a, b, k = 1) => { const h = clamp(0.5 + 0.5 * (b - a) / k, 0, 1); return lerp(b, a, h) - k * h * (1 - h); };

// ---------------------------------------------------------------- bone (held down: body BO[3], lit BO[4], ivory BO[5] on lit rims only)
// a long bone between (x0, y0) and (x1, y1), drawn as the real one: a waisted shaft w px thick; kind 'femur' (default): at (x0, y0) the round head
// on its neck set off to one side (o.side +1 / -1) with the trochanter's knuckle on the other, at (x1, y1) the two condyles; 'tibia': a broad flat
// plateau at the near end, a small knob and the ankle spur at the far; 'arm': a smaller head and a narrower pulley end. o.b the body tone.
export function longBone(img, x0, y0, x1, y1, o = {}) { const L = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux, w = o.w ?? 2, r = o.r ?? w * 0.9 + 0.5, sd = o.side ?? 1, kind = o.kind || 'femur';
  const P = (a, c) => [x0 + ux * a + nx * c, y0 + uy * a + ny * c], Q = (a, c) => [x1 - ux * a + nx * c, y1 - uy * a + ny * c], lobes = [];
  if (kind === 'femur') { lobes.push([...P(0.9, sd * r * 0.55), r * 0.82], [...P(1.4, -sd * r * 0.5), r * 0.55], [...Q(0.7, r * 0.55), r * 0.66], [...Q(0.7, -r * 0.55), r * 0.66]); }
  else if (kind === 'tibia') { lobes.push([...P(0.7, r * 0.62), r * 0.7], [...P(0.7, -r * 0.62), r * 0.7], [...Q(0.5, 0), r * 0.55], [...Q(0.3, -sd * r * 0.55), r * 0.4]); }
  else { lobes.push([...P(0.7, sd * r * 0.35), r * 0.72], [...Q(0.6, r * 0.45), r * 0.5], [...Q(0.6, -r * 0.45), r * 0.5]); }
  const sdf = (X, Y) => { const t = clamp(((X - x0) * ux + (Y - y0) * uy) / L, 0, 1), waist = (w / 2) * (1 - 0.16 * Math.sin(Math.PI * t)); let d = segD(X, Y, x0 + ux, y0 + uy, x1 - ux, y1 - uy) - waist;
    for (const [cx, cy, rr] of lobes) d = Math.min(d, circD(X, Y, cx, cy, rr)); return d; };
  const pad = r + 2; solid(img, sdf, o.R || BO, o.b ?? 3, { box: [Math.min(x0, x1) - pad, Math.min(y0, y1) - pad, Math.max(x0, x1) + pad, Math.max(y0, y1) + pad], hw: o.hw ?? w / 2 + 0.45, crown: o.crown ?? 0.92, only: o.only, tone: o.tone, low: o.low }); }
// the knuckle end of a long bone seen end-on (as the monks stacked them): a round head r px with a dark ring where it meets its neighbours
export function knob(img, cx, cy, r, o = {}) { solid(img, (X, Y) => circD(X, Y, cx, cy, r), o.R || BO, o.b ?? 3, { box: [cx - r - 1, cy - r - 1, cx + r + 1, cy + r + 1], hw: r * 0.9, crown: o.crown ?? 0.78, only: o.only });
  if (o.pit !== false && r >= 2.2) { const X = Math.round(cx - 0.2), Y = Math.round(cy + 0.3); over(img, X, Y, idx(o.R || BO, (o.b ?? 3) - 1)); } }
// a vertebra seen from the front: the round body, the arch over the dark canal, the transverse processes as wings, the spine on top; s 0 small
// (5 x 4), 1 large (7 x 6)
const VERT = [['..s..', 'wbkbw', '.bbB.', '.bbb.'], ['...s...', '..asa..', 'wwakaww', '.w.bBw.', '..bbB..', '..bbb..']];
export function vertebra(img, x, y, s = 0, o = {}) { const R = o.R || BO, b = o.b ?? 3; VERT[s].forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue;
  const east = i >= row.length / 2, t = ch === 'k' ? 0 : ch === 's' ? b + 1 : ch === 'a' ? b + (east ? 1 : 0) : ch === 'w' ? b + (east ? 0 : -1) : ch === 'B' ? b + 1 : b - (j === row.length - 1 ? 1 : 0); img.px(x + i, y + j, idx(R, t)); } }); }
// a string of vertebrae seen from the side along pts (threaded on a wire as the monks hung them): each a short body 3 px across the line and 2 along,
// a dark joint between, its spine a 2 px spur out to the side o.side (+1 the line's left, -1 its right), raking back. o.b the body tone.
export function spine(img, pts, o = {}) { const P = path(pts, 0.3), R = o.R || BO, b = o.b ?? 3, per = o.per ?? 3, sd = o.side ?? 1;
  for (const [x, y, s, tx, ty] of P) { let nx = -ty * sd, ny = tx * sd; const k = ((s % per) + per) % per, joint = k > per - 1;
    for (let j = -1; j <= 1; j++) { const X = Math.round(x + nx * j), Y = Math.round(y + ny * j), lit = nx * j * LX + ny * j * LY; img.px(X, Y, idx(R, joint ? 1 : b + (lit > 0.4 ? 1 : lit < -0.4 ? -1 : 0))); }
    if (k >= 0.9 && k < 1.2) { for (let q = 2; q <= 3; q++) { const X = Math.round(x + nx * q - tx * (q - 1)), Y = Math.round(y + ny * q - ty * (q - 1)); img.px(X, Y, idx(R, b + (q === 2 ? 0 : -1))); } } } }
// a finger or toe bone, 1 x 3 or 2 x 3 (standing) / 3 x 1 (lying)
export function phalanx(img, x, y, lie = false, o = {}) { const R = o.R || BO, b = o.b ?? 3; if (lie) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b - 1)); img.px(x + 2, y, idx(R, b + 1)); } else { img.px(x, y, idx(R, b + 1)); img.px(x, y + 1, idx(R, b - 1)); img.px(x, y + 2, idx(R, b)); } }
// a skull from the front, as a BUILDING UNIT in bone-work only (never loose, never lit eyes): 9 x 10, the sockets and nose the darkest step
const SKULL = ['..xxxxx..', '.xxxxxxL.', 'xxxxxxxLL', 'xxxxxxxxL', 'xkkkxkkkL', 'xkkkxkkkx', '.xxxkxxL.', '..xkkkx..', '..xxxxx..', '..t.t.t..'];
export function skull(img, x, y, o = {}) { const R = o.R || BO, b = o.b ?? 3; SKULL.forEach((row, j) => { for (let i = 0; i < 9; i++) { const ch = row[i]; if (ch === '.') continue;
  let t = ch === 'k' ? 0 : ch === 'L' ? b + 1 : ch === 't' ? b - 1 : b; if (ch === 'x' && i === 0) t = b - 1; if (ch === 'x' && j >= 8) t = b - 1; if (ch === 'x' && j === 0 && i > 4) t = b + 1; if (ch === 'L' && j === 1 && o.crown !== false) t = b + 2; img.px(x + i, y + j, idx(R, t)); } }); }

// ---------------------------------------------------------------- lamps and flame
// a clay oil lamp (lucerna) side-on, about 10 x 4: a low round body with its discus dished to a filling hole, a nozzle out to the east (o.west: to
// the west) whose tip carries the wick, a knob handle at the back; (x, y) the west end of its foot row. Returns the flame point (the wick).
// o.R its clay, o.b its body tone, o.cold: a dead wick, no flame
export function lucerna(img, x, y, o = {}) { const R = o.R || CY, b = o.b ?? 3, f = o.west ? -1 : 1, bw = o.bw ?? 5, W = bw + 5, X = (i) => (f > 0 ? x + i : x + W - 1 - i), put = (i, j, t) => img.px(X(i), y + j, idx(R, t));
  for (let i = 2; i < 2 + bw; i++) { const u = (i - 2 + 0.5) / bw; put(i, -2, b + (u > 0.6 ? 1 : u < 0.25 ? -1 : 0)); put(i, -1, b - (u < 0.3 ? 1 : 0) - (i === 2 || i === bw + 1 ? 1 : 0)); if (i > 2 && i < bw + 1) put(i, -3, u > 0.55 ? b + 2 : b + 1); if (i > 2 && i < bw + 1) put(i, 0, b - 2); }
  put(3 + (bw >> 1) - 1, -3, b - 2);                                                     // the filling hole
  put(bw + 2, -2, b + 1); put(bw + 3, -2, b + 1); put(bw + 4, -2, b + 1); put(bw + 2, -1, b - 1); put(bw + 3, -1, b - 1); put(bw + 4, -3, b);   // the nozzle, its tip up
  put(1, -3, b - 1); put(1, -2, b - 1); put(0, -3, b - 2);                                // the handle knob
  const wick = [X(bw + 4), y - 4]; if (!o.cold) flameStub(img, wick[0], wick[1]); else img.px(wick[0], wick[1], DP[1]);
  return wick; }
// the little flame painted on its wick (the game lays its own live flame over the point): 3 rows, hard bands
export function flameStub(img, x, y) { img.px(x, y, FL[3]); img.px(x, y - 1, FL[4]); img.px(x - 1, y, FL[2]); img.px(x, y + 1, FL[2]); img.px(x, y - 2, FL[3]); }

// ---------------------------------------------------------------- tufa, soot, plaster
// pick-tooled tufa over a mask: a body tone with diagonal pick strokes (2..4 px, falling to the right) in bands, a rounded lit arris on top and east
export function tufa(img, test, R = TF, b = 3, o = {}) { const seed = o.seed ?? 1, [x0, y0, x1, y1] = o.box || [0, 0, img.w - 1, img.h - 1];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!test(x, y)) continue; const up = test(x, y - 1), dn = test(x, y + 1), rt = test(x + 1, y), lf = test(x - 1, y); let t = b;
    if (!up) t += o.hi ?? 2; else if (!test(x, y - 2) && o.round !== false) t += 1; else if (!rt) t += 1; else if (!dn) t -= 1; else if (!lf) t -= 1;
    else { const band = Math.floor((y + H(x >> 3, 5, seed) * 3) / 4), k = Math.floor((x + y * 0.8 + band * 2) / 3); if (H(k, band, seed) > 0.78 && (x + y) % 3 !== 0) t -= 1; else if (H(k, band, seed + 7) > 0.9) t += 1; }
    img.px(x, y, idx(R, t)); } }
// a soot lick: tongues of soot rising from (cx, y) up h px, w wide at the root, over painted pixels (o.free: also over the air)
export function soot(img, cx, y, w, h, o = {}) { const seed = o.seed ?? 3;
  for (let j = 0; j < h; j++) { const v = j / h, hw = (w / 2) * (1 - v * 0.75) + Math.sin(j * 0.7 + seed) * 0.6;
    for (let i = Math.round(-hw); i <= Math.round(hw); i++) { const X = Math.round(cx + i + Math.sin(j / 3 + seed) * v * 1.5), Y = y - j, k = Math.abs(i) / Math.max(1, hw); if (k > 0.85 && H(X >> 1, Y >> 1, seed) > 0.4) continue; if (v > 0.6 && H(X >> 1, Y >> 1, seed + 3) > 1.2 - v) continue;
      const c = k < 0.4 && v < 0.5 ? DP[0] : DP[1]; if (o.free) img.px(X, Y, c); else if (img.a(X, Y)) img.px(X, Y, step(img.get(X, Y), -(k < 0.45 && v < 0.55 ? 3 : 2)) ); } } }
