// The Foundry: kit for the WALL, CEILING and FRONT-layer scenery (parts _scenery_w / _x / _y / _z; the FLOOR builder's kit is _scenery_kit.mjs).
// Read-only for everyone else.
// The look (docs/briefs/art-foundry.md): the castle's BELL FOUNDRY. Pale buff firebrick glazed by heat, loam and dark moulding sand, bronze (dark in
// its cast skin, verdigris on old work, bright only on a band a tuner has turned), black iron, oak, hemp; molten metal only in a ladle, a runner or a
// furnace mouth (flagged `flames`), so these pieces are cold; the room is dim, moonlight from the high vents at the upper right.
// One light, upper right: tops +2, east faces +1, west faces and feet -1. Outline ink E.bronze[0], selective (deco/_brush outline): on the lit
// sides the line takes the darkest step of the ramp it borders. Never single-pixel noise: grain, chips, crust and wear in 2..6 px clusters.
// THE BRIGHTNESS YARDSTICK: a piece's mean at 80 or under, p90 at 130 or under; the top step of a ramp only on lit top and east edges.
import { Img, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
export { Img, idx, hash, cylTone, E, Z, HP, lerp, clamp };
export const OL = E.bronze[0];
// firebrick (pale buff, its shadows toward plum), fired loam, moulding sand, bronze, verdigris, iron, oak, hemp, straw, leather, soot, flame,
// clay wash (the grey refractory coat of ladles), tin, copper, chalk, horn (lantern panes)
export const FB = [E.bronze[1], Z.gambeson[0], E.lampstone[3], Z.gambeson[1], E.creamH[1], Z.gambeson[2], E.creamH[2]];
export const LO = [Z.dirt[0], Z.dirt[1], Z.dirt[2], Z.dirt[3], Z.dirt[4], E.creamH[1]];
export const SA = [E.earth[0], E.earth[1], E.earth[2], E.earth[3], E.earth[4], E.earth[5], Z.dirt[4]];
export const BZ = E.bronze, VG = E.verdigris, I = E.iron, WD = E.wood, DP = E.deep, FL = E.flame, BK = E.bark;
export const HM = Z.ragB, RG = Z.rag, LT = Z.boot, LS = E.lampstone, CR = E.creamH, DT = Z.dirt, EA = E.earth, RU = Z.rust, FS = E.firestone;
export const ST = [Z.ragB[1], Z.ragB[2], E.lampstone[4], E.lampstone[5], E.lampstone[6]];
export const CW = [E.marble[1], E.marble[2], E.marble[3], E.marble[4], E.marble[5]];
export const TN = [E.marble[2], E.marble[3], E.marble[4], E.marble[5], E.marble[6]];
export const CU = [Z.rust[0], Z.rust[1], Z.rust[2], Z.rust[3], Z.rust[4]];
export const CK = [E.limeH[0], E.limeH[1], E.limeH[2], E.limeH[3]];
export const HN = [E.bronze[2], E.lampstone[3], E.lampstone[4], E.lampstone[5], E.glassG[1]];
export const CP = E.carpetPool, SN = E.stone, MO = E.moon;
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const LX = 0.6, LY = -0.8;                       // the light, upper right (screen y down)

// a prop: fn(img) paints (leave 1 px free round it for the outline) and may return flame points; after(img) paints over the outline
export function mk(w, h, fn, after, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (after) after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, at, paint, extra = {}) => ({ k, title, at, paint, ...extra });
export const front = (k, title, paint) => item(k, title, 'floor', paint, { layer: 'front' });
// a wall item whose lowest edge sits `foot` px over the floor (the default mount is 48): the baker crops, so the anchor carries the lift
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)], foot }; }
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
const RAMPS = [BZ, I, WD, FB, LO, SA, VG, HM, RG, LT, ST, CW, TN, CU, CK, HN, DP, BK, LS, CR, DT, EA, RU, FS, CP, SN, FL], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
// step one colour d tones along its own ramp (d > 0 lighter)
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };
// darken (d > 0) or lighten (d < 0) painted pixels in a rect, each along its own ramp
export function shade(img, x, y, w, h, d = 1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; img.px(X, Y, step(img.get(X, Y), -d)); } }
// a cluster of 2..4 px (a chip, a crust, a stain) over painted pixels: the pixels given relative to (x, y), each stepped d along its ramp
export function clump(img, x, y, cells, d = -1) { for (const [i, j] of cells) { const X = x + i, Y = y + j; if (img.a(X, Y)) img.px(X, Y, step(img.get(X, Y), d)); } }

// ---------------------------------------------------------------- blocks, bars, bolts, iron
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += o.rt ?? 1; if (j === h - 1 && h > 1) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
// a forged bolt head 2 x 2 (lit on its upper right)
export function bolt(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); }
// a square nut on a bolt end, 3 x 3, the bolt's end a lit pixel in its middle
export function nut(img, x, y, R = I, b = 3) { for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(x + i, y + j, idx(R, b + (j === 0 ? 1 : i === 2 ? 1 : j === 2 ? -1 : 0))); img.px(x + 1, y + 1, idx(R, b + 2)); }
export function nail(img, x, y, R = I) { img.px(x, y, R[3]); img.px(x + 1, y, R[4]); img.px(x, y + 1, R[1]); img.px(x + 1, y + 1, R[2]); }
export function rustRun(img, x, y, len, w = 2) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) { const X = x + i + (j > len * 0.6 ? 1 : 0), Y = y + j; if (img.a(X, Y)) over(img, X, Y, j > len - 3 ? RU[0] : i === 0 ? RU[0] : RU[1]); } }
// a round section (a ring, a hoop, the wire of a riddle's rim) between radii r0 and r1, shaded as a torus lit from the upper right
export function ring(img, cx, cy, r0, r1, R = I, b = 3, o = {}) { const rm = (r0 + r1) / 2, hw = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d > r1) continue;
    if (o.skip && o.skip(x, y)) continue; const across = (d - rm) / hw, nx = (dx / d) * across, ny = (dy / d) * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55;
    img.px(x, y, idx(R, b + (l > 0.75 ? 2 : l > 0.35 ? 1 : l > -0.1 ? 0 : -1))); }
  return img; }
// one chain link: face (an open oval s tall) or edge (a 2 px bar)
export function link(img, cx, cy, face, s = 6, b = 3, R = I) { if (face) { const W = Math.max(4, Math.round(s * 0.66)), x0 = Math.round(cx - W / 2), y0 = Math.round(cy - s / 2);
    for (let j = 0; j < s; j++) for (let i = 0; i < W; i++) { const ed = j === 0 || j === s - 1 || i === 0 || i === W - 1; if (!ed) continue; if ((i === 0 || i === W - 1) && (j === 0 || j === s - 1)) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 || i === W - 1 ? 1 : i === 0 || j === s - 1 ? -1 : 0))); } }
  else { const y0 = Math.round(cy - (s - 1) / 2); for (let j = 0; j < s - 1; j++) { img.px(Math.round(cx), y0 + j, idx(R, b + 1)); img.px(Math.round(cx) - 1, y0 + j, idx(R, b - 1)); } img.px(Math.round(cx), y0, idx(R, b + 2)); } }
// a hanging chain from (x, y0) down to y1, links alternately face and edge; returns the y of the last link's foot
export function chain(img, x, y0, y1, o = {}) { const s = o.s ?? 6, sp = o.sp ?? s - 2; let k = 0, last = y0; for (let y = y0 + s / 2; y <= y1 - s / 2 + 0.01; y += sp, k++) { link(img, x, y, (k + (o.ph ?? 0)) % 2 === 0, s, o.b ?? 3, o.R || I); last = y + s / 2; } return last; }
// a chain along a curve (pts, through the Catmull-Rom path): links of s px laid along it at their angle, face and edge in turn. A face link is an
// open oval across the line; an edge link a 2 px bar along it. Returns the path.
export function chainPath(img, pts, o = {}) { const s = o.s ?? 5, R = o.R || I, b = o.b ?? 3, P = path(pts, 0.2), L = P.length ? P[P.length - 1][2] : 0, n = Math.max(1, Math.round(L / (s - 1.6)));
  for (let k = 0; k < n; k++) { const sm = (k + 0.5) * L / n; let q = P[0]; for (const p of P) { if (p[2] >= sm) { q = p; break; } } const [x, y, , tx, ty] = q, nx = -ty, ny = tx, face = (k + (o.ph ?? 0)) % 2 === 0;
    if (face) { const a = (s - 1) / 2, w = Math.max(1.4, s * 0.34); for (let th = 0; th < Math.PI * 2; th += 0.12) { const u = Math.cos(th) * a, v = Math.sin(th) * w, X = Math.round(x + tx * u + nx * v), Y = Math.round(y + ty * u + ny * v), lit = (tx * Math.cos(th) * 0 + nx * Math.sin(th)) * LX + (ny * Math.sin(th)) * LY; img.px(X, Y, idx(R, b + (lit > 0.25 ? 1 : lit < -0.25 ? -1 : 0) + (Math.sin(th) < -0.6 && ny < 0 ? 1 : 0))); } }
    else { for (let u = -(s - 1) / 2 + 0.5; u <= (s - 1) / 2 - 0.5; u += 0.4) { const X = Math.round(x + tx * u), Y = Math.round(y + ty * u); img.px(X, Y, idx(R, b + 1)); const X2 = Math.round(x + tx * u - nx * 0.9 * Math.sign(nx * LX + ny * LY || 1)), Y2 = Math.round(y + ty * u - ny * 0.9 * Math.sign(nx * LX + ny * LY || 1)); if (!(X2 === X && Y2 === Y)) img.px(X2, Y2, idx(R, b - 1)); } } }
  return P; }
// a ceiling plate with a forged eye under it (x centre); returns the y under the eye
export function ceilEye(img, x, w = 9, R = I) { block(img, x - (w >> 1), 0, w, 3, R, 2, { hi: 1 }); bolt(img, x - (w >> 1) + 1, 0, R, 3); bolt(img, x + (w >> 1) - 2, 0, R, 3);
  for (let j = 3; j < 5; j++) { img.px(x, j, R[4]); img.px(x - 1, j, R[2]); } ring(img, x, 7, 1.4, 3.2, R, 3); return 10; }
// a forged hook from (x, y): shank down, a curl opening to the right (o.left: to the left), lit back
export function hook(img, x, y, len = 5, o = {}) { const R = o.R || I, b = o.b ?? 3, f = o.left ? -1 : 1;
  for (let j = 0; j < len; j++) { img.px(x, y + j, idx(R, b - 1)); img.px(x + 1, y + j, idx(R, b + 1)); }
  const pts = [[0, len], [0, len + 2], [1, len + 3], [2, len + 4], [3, len + 4], [4, len + 3], [5, len + 2], [5, len + 1]];
  pts.forEach(([dx, dy], i) => { const X = x + (f > 0 ? dx : 1 - dx), Y = y + dy; img.px(X, Y, idx(R, b + (i < 2 ? -1 : i < 5 ? 0 : 1))); img.px(X + (i < 2 ? f : 0), Y + (i < 2 ? 0 : i < 5 ? -1 : 0), idx(R, b + (i > 4 ? 2 : 1))); }); }

// ---------------------------------------------------------------- rope, line, rods
export function path(pts, stepLen = 0.25) { const out = []; let s = 0, px = null, py = null;
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / stepLen));
    for (let k = 0; k <= n; k++) { if (i > 0 && k === 0) continue; const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); if (px !== null) s += Math.hypot(x - px, y - py); px = x; py = y; out.push([x, y, s]); } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out[i].push((b[0] - a[0]) / L, (b[1] - a[1]) / L); }
  return out; }
// laid rope (or a smooth rod: lay 99) along pts, w px thick, the up-right side lit; the lay is a dark notch every `lay` px, slanting across the rope
export function rope(img, pts, o = {}) { const w = o.w ?? 2, R = o.R || HM, b = o.b ?? 2, per = o.lay ?? 3, P = path(pts);
  for (const [x, y, s, tx, ty] of P) { if (o.from !== undefined && s < o.from) continue; if (o.to !== undefined && s > o.to) continue; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, side = w === 1 ? 0 : (k === w - 1 ? 1 : k === 0 ? -1 : 0), notch = ((Math.floor(s + k * 1.0) % per) + per) % per === per - 1;
      let t = b + side; if (notch && w > 1) t = b - 1 + (side > 0 ? 0 : side < 0 ? -1 : 0); if (o.tone) t = o.tone(s, k, t) ?? t; img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, t)); } }
  return P; }
export function twine(img, pts, R = HM, b = 2) { const P = path(pts, 0.3); for (const [x, y, s] of P) img.px(Math.round(x), Math.round(y), idx(R, b + (Math.floor(s / 2) % 2 ? 0 : 1))); return P; }
// a straight round bar (a rod, a handle, a shank) from (x0, y0) to (x1, y1), w px thick, banded across its width, lit toward the upper right
export function pole(img, x0, y0, x1, y1, w, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, tx = dx / L, ty = dy / L; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
  const n = Math.ceil(L * 3); for (let s = 0; s <= n; s++) { const px = x0 + dx * s / n, py = y0 + dy * s / n, al = L * s / n;
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, u = (k + 0.5) / w; let t = b + (w >= 3 ? (u > 0.66 ? 1 : u < 0.34 ? -1 : 0) : (k === w - 1 ? 1 : 0)); if (o.grain && H(Math.floor(al / 5), k, o.seed ?? 2) > 0.8 && k > 0 && k < w - 1) t -= 1; if (o.tone) t = o.tone(al, k, t) ?? t; img.px(Math.round(px + nx * off), Math.round(py + ny * off), idx(R, t)); } }
  return img; }
// a board: horizontal (default) or vertical (o.vert). Grain runs ALONG the board in 3..8 px dashes, a lit top (or east) edge, a dark foot (or west)
export function board(img, x, y, w, h, R, b, o = {}) { const vert = !!o.vert, seed = o.seed ?? 1, L = vert ? h : w, A = vert ? w : h;
  for (let a = 0; a < A; a++) for (let s = 0; s < L; s++) { const X = vert ? x + a : x + s, Y = vert ? y + s : y + a; if (o.only && !o.only(X, Y)) continue; let t = b;
    const edgeLit = vert ? a === A - 1 : a === 0, edgeDark = vert ? a === 0 : a === A - 1;
    if (edgeLit && A > 1) t += vert ? 1 : (o.hi ?? 1); else if (edgeDark && A > 2) t -= 1;
    else { const seg = Math.floor((s + H(a, 7, seed) * 9) / (4 + Math.floor(H(a, 3, seed) * 4))), g = H(seg, a, seed + 11); if (g > 0.8) t -= 1; else if (g < 0.1) t += 1; }
    if (!vert && s === 0 && o.ends !== false) t -= 1;
    img.px(X, Y, idx(R, t)); }
  return img; }

// ---------------------------------------------------------------- the solid-shape shader
// Paint every pixel where sdf(x, y) <= 0 as a rounded solid lit by the one light: its outward normal from the field's gradient, its rim-ness e from
// its depth (0 deep inside, 1 on the edge; `hw` the depth at which it is flat). Hard bands: the rim facing the light +1 (+2, the crown, only where it
// faces it squarely: o.crown the threshold), the rim facing away -1 (when o.low and the form is thick), the rest the body. o.tone(x, y, t, l, e)
// may adjust the band; o.only(x, y) may veto a pixel. Returns the count painted.
export function solid(img, sdf, R, b, o = {}) { const [x0, y0, x1, y1] = o.box || [0, 0, img.w - 1, img.h - 1], hw = o.hw ?? 2, crown = o.crown ?? 0.9, low = o.low ?? hw >= 1.5; let n = 0;
  for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(img.h - 1, Math.ceil(y1)); y++) for (let x = Math.max(0, Math.floor(x0)); x <= Math.min(img.w - 1, Math.ceil(x1)); x++) { const X = x + 0.5, Y = y + 0.5, d = sdf(X, Y); if (d > 0) continue; if (o.only && !o.only(x, y)) continue;
    const gx = sdf(X + 0.5, Y) - sdf(X - 0.5, Y), gy = sdf(X, Y + 0.5) - sdf(X, Y - 0.5), gl = Math.hypot(gx, gy) || 1, e = 1 - clamp(-d / hw, 0, 1), l = (gx / gl) * LX + (gy / gl) * LY;
    let t = b; if (e > 0.34 && l > 0.42) t += 1; if (e > 0.55 && l > crown) t += 1; if (low && e > 0.5 && l < -0.45) t -= 1; if (o.plateau && e <= 0.34) t += o.plateau;
    if (o.tone) t = o.tone(x, y, t, l, e) ?? t; img.px(x, y, idx(R, t)); n++; }
  return n; }
export const segD = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, t = clamp(((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy || 1), 0, 1); return Math.hypot(px - ax - vx * t, py - ay - vy * t); };
export const circD = (px, py, cx, cy, r) => Math.hypot(px - cx, py - cy) - r;
export const ellD = (px, py, cx, cy, rx, ry) => { const u = (px - cx) / rx, v = (py - cy) / ry, k = Math.hypot(u, v); return (k - 1) * Math.min(rx, ry); };
export const boxD = (px, py, x0, y0, x1, y1) => { const dx = Math.max(x0 - px, px - x1), dy = Math.max(y0 - py, py - y1); return dx > 0 && dy > 0 ? Math.hypot(dx, dy) : Math.max(dx, dy); };
// a convex polygon's signed distance (pts clockwise or not)
export const polyD = (px, py, pts) => { let d = Infinity, inside = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [ax, ay] = pts[j], [bx, by] = pts[i]; d = Math.min(d, segD(px, py, ax, ay, bx, by)); if ((ay > py) !== (by > py) && px < ((bx - ax) * (py - ay)) / (by - ay) + ax) inside = !inside; } return inside ? -d : d; };
export const smin = (a, b, k = 1) => { const h = clamp(0.5 + 0.5 * (b - a) / k, 0, 1); return lerp(b, a, h) - k * h * (1 - h); };

// ---------------------------------------------------------------- turned things and the bell
// a turned (round) body about x = cx: prof [[y, half-width], ...] interpolated row by row, banded across its width (lit on the east third, dark on the
// west fifth); o.tone(x, y, t, u, hw) may adjust the band
export function turned(img, cx, prof, R, b, o = {}) { for (let i = 0; i + 1 < prof.length; i++) { const [ya, wa] = prof[i], [yb, wb] = prof[i + 1];
  for (let y = ya; y < yb || (i + 2 === prof.length && y === yb); y++) { const hw = wa + (wb - wa) * (y - ya) / Math.max(1, yb - ya);
    for (let x = Math.floor(cx - hw + 0.001); x < Math.ceil(cx + hw - 0.001); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = b + (u > 0.9 ? 0 : u > 0.62 ? 1 : u < 0.22 ? -1 : 0); if (u > 0.7 && u < 0.84 && (o.hi ?? true)) t += 1; if (o.tone) t = o.tone(x, y, t, u, hw) ?? t; img.px(x, y, idx(R, t)); } } } }
// The bell, side-on, mouth down: a crown with its canons (the loops it hangs by), the shoulder, a long waist, the flare to the sound bow and the lip.
// (cx, y0) is the middle of the crown's top; h the height from crown to lip; W the half-width of the mouth. Raised fillets (a lit row over a dark one)
// at the shoulder, round the inscription band (worn strokes, never letters) and over the sound bow. o.R/o.b its ramp and body; o.turned: the band the
// tuner has cut inside the lip shows as bright bronze on the outside lip too (a new bell); o.verd: verdigris in the crevices (an old one);
// o.canons: false for a plain crown. Returns { lip, hwAt } (the lip's y; the half-width at a row).
export function bell(img, cx, y0, h, W, o = {}) { const R = o.R || BZ, b = o.b ?? 3, P = [[0, 0.44], [0.03, 0.5], [0.08, 0.53], [0.3, 0.55], [0.5, 0.58], [0.62, 0.62], [0.72, 0.69], [0.8, 0.79], [0.87, 0.9], [0.93, 0.98], [0.97, 1.0], [1.0, 0.97]];
  const hwAt = (y) => { const t = (y + 0.5 - y0) / h; for (let i = 0; i + 1 < P.length; i++) if (t <= P[i + 1][0]) { const [ta, wa] = P[i], [tb, wb] = P[i + 1]; return W * (wa + (wb - wa) * (t - ta) / (tb - ta)); } return W * P[P.length - 1][1]; };
  const lip = y0 + h - 1, fil = (o.fillets || [0.1, 0.2, 0.34, 0.76]).map((t) => Math.round(y0 + t * h));
  for (let y = y0; y <= lip; y++) { const hw = hwAt(y), slope = hwAt(y + 1) - hwAt(y - 1), t0 = (y + 0.5 - y0) / h;
    for (let x = Math.floor(cx - hw + 0.001); x < Math.ceil(cx + hw - 0.001); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = b + (u > 0.9 ? 0 : u > 0.6 ? 1 : u < 0.2 ? -1 : 0); if (u > 0.68 && u < 0.82) t += 1;
      if (y === y0) t += 1;                                          // the crown's flat top catches the light
      if (slope > 1.1 && u < 0.6) t -= 1;                            // the flare faces down and out: in shadow but for its lit east
      if (y === lip) t = b - 1 + (u > 0.6 ? 1 : 0);
      if (fil.includes(y)) t += 1; else if (fil.includes(y - 1)) t -= 1;
      if (o.turned && y >= lip - 2 && y < lip && u > 0.14) t = Math.max(t, b + 2) + (u > 0.55 ? 1 : 0);
      img.px(x, y, idx(R, t)); } }
  // the inscription band between the second and third fillets: worn strokes in 2..3 px clusters, never letters
  const yb0 = fil[1] + 2, yb1 = fil[2] - 2; if (o.band !== false && yb1 >= yb0) { for (let y = yb0; y <= yb1; y++) { const hw = hwAt(y); for (let x = Math.ceil(cx - hw + 2); x < cx + hw - 2; x++) { const k = Math.floor((x - cx + 40) / 3); if (H(k, 3, o.seed ?? 5) > 0.45 && (x + (k % 2)) % 3 !== 0 && H(k, y, (o.seed ?? 5) + 1) > 0.25) img.px(x, y, idx(R, b - 1 + ((x - cx) / hw > 0.4 ? 1 : 0))); } } }
  // the canons: a central loop and the two flanking ones, side-on, on the crown
  if (o.canons !== false) { const ch = Math.max(3, Math.round(h * 0.13)), cw = Math.max(2, Math.round(W * 0.16));
    for (const [dx, s] of [[-W * 0.28, 0.8], [W * 0.28, 0.8], [0, 1]]) { const hh = Math.round(ch * s), x0 = Math.round(cx + dx - cw / 2 - (dx === 0 ? 0.5 : 0)), ww = dx === 0 ? cw + 1 : cw;
      for (let j = 1; j <= hh; j++) for (let i = 0; i < ww; i++) { const edge = i === 0 || i === ww - 1 || j === hh; if (!edge && ww > 2 && j < hh - 0) { if (dx === 0) img.px(x0 + i, y0 - j, DP[0]); continue; } img.px(x0 + i, y0 - j, idx(R, b + (j === hh ? 1 : i === ww - 1 ? 1 : i === 0 ? -1 : 0))); } } }
  if (o.verd) { for (const f of fil) for (let x = Math.ceil(cx - hwAt(f + 1)); x < cx - hwAt(f + 1) * 0.2; x++) if (H(x >> 1, f, o.seed ?? 5) > 0.55) over(img, x, f + 1, VG[x < cx - hwAt(f + 1) * 0.6 ? 0 : 1]); }
  return { lip, hwAt }; }
// the clapper's ball (and the end of its flight) showing under the lip at (cx, y)
export function clapper(img, cx, y, r = 2, R = I) { solid(img, (X, Y) => Math.min(circD(X, Y, cx + 0.5, y + r + 0.5, r), segD(X, Y, cx + 0.5, y - 2, cx + 0.5, y + r) - 0.8), R, 3, { box: [cx - r - 1, y - 3, cx + r + 2, y + 2 * r + 2], hw: r * 0.8, crown: 0.8 }); }

// ---------------------------------------------------------------- lamps and flame
// the little flame painted on its wick (the game lays its own live flame over the point): hard bands, 3 rows
export function flameStub(img, x, y) { img.px(x, y + 1, FL[2]); img.px(x, y, FL[3]); img.px(x, y - 1, FL[4]); img.px(x + 1, y, FL[2]); img.px(x - 1, y + 1, FL[1]); }
// a soot lick rising from (cx, y) up h px, w wide at its root, over painted pixels only (it darkens what is there)
export function soot(img, cx, y, w, h, o = {}) { const seed = o.seed ?? 3;
  for (let j = 0; j < h; j++) { const v = j / h, hw = (w / 2) * (1 - v * 0.7) + Math.sin(j * 0.7 + seed) * 0.5;
    for (let i = Math.round(-hw); i <= Math.round(hw); i++) { const X = Math.round(cx + i + Math.sin(j / 3 + seed) * v * 1.2), Y = y - j, k = Math.abs(i) / Math.max(1, hw); if (k > 0.85 && H(X >> 1, Y >> 1, seed) > 0.4) continue; if (v > 0.55 && H(X >> 1, Y >> 1, seed + 3) > 1.15 - v) continue;
      if (img.a(X, Y)) img.px(X, Y, step(img.get(X, Y), -(k < 0.45 && v < 0.5 ? 2 : 1))); } } }

// ---------------------------------------------------------------- loose stuff on the floor (front layer)
// a heap of grains (sand, loam, crumbs) over the floor line yb from x0 to x1: its crest a smooth hump of height hgt (o.peaks: extra humps [x, h, w]),
// banded in strata (damp and dark at the foot, dry and paler at the crest), lit on its upper-right slopes; the top edge broken in 2 px steps
export function heap(img, x0, x1, yb, hgt, R, b, o = {}) { const seed = o.seed ?? 1, mid = (x0 + x1) / 2, half = (x1 - x0) / 2, prof = [];
  for (let x = x0; x <= x1; x++) { const u = (x + 0.5 - mid) / half; let hh = Math.max(0, hgt * (1 - u * u) * (1 - 0.18 * u)); for (const [px, ph, pw] of o.peaks || []) hh = Math.max(hh, ph * Math.max(0, 1 - ((x + 0.5 - px) / pw) ** 2)); hh += (H(x >> 1, 1, seed) - 0.5) * (o.rough ?? 0.8); prof.push(Math.max(0, Math.round(hh))); }
  for (let x = x0; x <= x1; x++) { const top = prof[x - x0], l = prof[Math.max(0, x - x0 - 1)], r = prof[Math.min(prof.length - 1, x - x0 + 1)], slope = l - r;
    for (let j = 0; j < top; j++) { const Y = yb - j, depth = top - 1 - j, strata = Math.floor((j + H(x >> 2, 2, seed) * 2) / 3); let t = b + (strata % 2 ? 0 : -0) + (j < 2 ? -1 : 0);
      if (depth === 0) t += slope > 0 ? 2 : slope < 0 ? 0 : 1; else if (depth === 1 && slope > 0) t += 1;
      if (depth > 1 && H(Math.floor((x + j) / 3), Math.floor(j / 2), seed + 5) > 0.84) t -= 1;
      if (o.tone) t = o.tone(x, Y, t, depth) ?? t; img.px(x, Y, idx(R, t)); } }
  return prof; }
