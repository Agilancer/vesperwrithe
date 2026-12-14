// The Alchemist's Laboratory strip kit: the cloister's wrapping canvas and light map (every ramp knows its neighbours), plus what only a
// laboratory is built from: small sooted brick in 6 px courses, copper pipe and plate, glass vessels with a thin neck and one meniscus band,
// crystals, chalk diagrams, gauges, furnace mouths. Master ramps only; one light, upper right; furnace glow is a per-source pool, never a wash.
import * as K from '../cloister/_parallax_kit.mjs';
export * from '../cloister/_parallax_kit.mjs';
const { Tx, W, at, hash, cl, E, lit, pool, flame, shade } = K;
export const Cu = E.bronze, Vd = E.verdigris, Ir = E.iron, Dp = E.deep, Ea = E.earth, Hl = E.hall, Fl = E.flame, Wd = E.wood, GB = E.glass, GA = E.glassG, GR = E.glassR,
  GVi = E.glassV, Ic = E.ice, Gn = E.grass, Lf = E.leaf, Wx = E.wax, Gd = E.gold, St = E.stone, Sk = E.sky;
export const mod = (x) => ((Math.floor(x) % W) + W) % W;
export const hv = (a, b = 0, s = 0) => hash(a, b, s);

// ---- walls --------------------------------------------------------------------------------------------------------------------------------
// sooted brick, 6 px courses of bricks 13 px long in running bond: one flat tone per brick, a lit top edge, a dark bed and a dark left joint
export function sootBrick(T, x0, y0, x1, y1, base = 2.4, o = {}) { const bw = o.bw || 13, bh = o.bh || 6, sd = o.seed || 1, R = o.R || Ea, burnt = o.burnt ?? 0.14;
  for (let y = y0; y < y1; y++) { const r = Math.floor((y - y0) / bh), ry = (y - y0) % bh, off = (r & 1) ? (bw >> 1) : 0;
    for (let x = x0; x < x1; x++) { const q = x - x0 + off, bx = Math.floor(q / bw), lx = q % bw, h = hash(bx, r, sd); let t = base + (h < burnt ? -1.2 : h > 0.86 ? 0.9 : h > 0.6 ? 0.35 : 0);
      if (o.pred && !o.pred(x, y)) continue;
      if (ry === bh - 1) t = base - 2.2; else if (lx === 0) t = base - 1.8; else if (ry === 0) t += 0.9; else if (lx === bw - 1) t += 0.25;
      if (o.pred) { if (!o.pred(x + 1, y)) t += 0.9; else if (!o.pred(x - 1, y)) t -= 1; if (!o.pred(x, y - 1)) t += 0.8; }
      T.px(x, y, at(R, t)); } } }
// a fan of soot rising from a source (a flue mouth, a pipe joint): straight edges, two bands, never dither
export function sootFan(T, cx, yb, h, w0, w1, d = 1) { for (let j = 0; j < h; j++) { const hw = Math.round(w0 + (w1 - w0) * j / h), y = yb - j;
  T.map(cx - hw, y, cx + hw + 1, y + 1, (c, x) => lit(c, -(Math.abs(x - cx) <= hw * 0.55 ? d + 1 : d))); } }
// a streak running down from a joint: width w, length h, one band, a tone darker (or o.up lighter)
export function streak(T, x, y0, h, w, d = 1) { T.map(x, y0, x + w, y0 + h, (c) => lit(c, -d)); }
// vertical copper plates riveted on, a seam of verdigris between
export function plates(T, x0, y0, x1, y1, pw, ph, base = 3, o = {}) { const sd = o.seed || 1;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const px = Math.floor((x - x0) / pw), py = Math.floor((y - y0 + (px & 1) * (ph >> 1)) / ph), lx = (x - x0) % pw, ly = (y - y0 + (px & 1) * (ph >> 1)) % ph, h = hash(px, py, sd);
    let t = base + (h < 0.2 ? -0.7 : h > 0.8 ? 0.6 : 0);
    if (lx === 0 || ly === 0) { t = 1.5; T.px(x, y, at(Vd, (lx === 0 && ly === 0) ? 1 : (hash(px * 3 + (ly === 0 ? 1 : 0), py, sd + 5) > 0.5 ? 2 : 1))); continue; }
    if (lx === 1) t += 0.9; else if (lx === pw - 1) t -= 0.7; if (ly === 1) t += 0.8;
    T.px(x, y, at(Cu, t)); } }
// a rivet row along y (round heads, lit upper right)
export function rivets(T, x0, x1, y, p = 8, R = Cu, b = 3.4) { for (let x = x0; x < x1; x += p) { T.px(x, y, at(R, b - 1.4)); T.px(x + 1, y, at(R, b)); T.px(x, y - 1, at(R, b + 0.4)); T.px(x + 1, y - 1, at(R, b + 1.8)); } }
// a stone / slate plinth or skirting across the foot of a wall; nose = a brass nosing on the top edge
export function skirt(T, y, h = 10, o = {}) { const R = o.R || Ea, b = o.b ?? 2.6; for (let j = 0; j < h; j++) for (let x = 0; x < W; x++) { let t = j === 0 ? b + 1.8 : j === 1 ? b + 0.6 : j === h - 1 ? b - 1.6 : b - 0.6 + (((x >> 5) + (j >> 2)) % 3 === 0 ? -0.5 : 0); if (j > 1 && (x % 48 === 0 || (j === (h >> 1) && x % 96 === 0))) t -= 1; T.px(x, y + j, at(R, t)); }
  if (o.nose) for (let x = 0; x < W; x++) { T.px(x, y, at(Cu, 4.6)); T.px(x, y + 1, at(Cu, 2.4)); } }
// a beam of iron across the whole strip (wraps), plate-like with a row of bolts
export function girderI(T, y, th = 8, b = 2.6) { for (let j = 0; j < th; j++) for (let x = 0; x < W; x++) T.px(x, y + j, at(Ir, j === 0 ? b + 1.6 : j === th - 1 ? b - 1.6 : j === 1 ? b + 0.6 : b - (j > th * 0.6 ? 0.8 : 0))); rivets(T, 6, W, y + (th >> 1) + 1, 16, Ir, 3.4); }

// ---- metal -----------------------------------------------------------------------------------------------------------------------------
// a vertical pipe of diameter th (lit on the right, a specular line), a horizontal one, a flanged collar, a bolted elbow
export function vpipe(T, cx, y0, y1, th, R = Cu, b = 3.4) { const x0 = Math.round(cx - th / 2);
  for (let y = y0; y < y1; y++) for (let i = 0; i < th; i++) { const u = (i + 0.5) / th; T.px(x0 + i, y, at(R, b + (u < 0.14 ? -1.6 : u < 0.34 ? -0.7 : u < 0.56 ? 0.1 : u < 0.7 ? 0.9 : u < 0.8 ? 1.9 : u < 0.92 ? 0.8 : -0.4))); } }
export function hpipe(T, x0, x1, cy, th, R = Cu, b = 3.4) { const y0 = Math.round(cy - th / 2);
  for (let j = 0; j < th; j++) { const u = (j + 0.5) / th, t = b + (u < 0.14 ? 0.5 : u < 0.3 ? 1.9 : u < 0.5 ? 0.8 : u < 0.74 ? -0.2 : u < 0.9 ? -0.9 : -1.6); for (let x = x0; x < x1; x++) T.px(x, y0 + j, at(R, t)); } }
export function collar(T, cx, cy, th, vert = true, R = Cu, b = 3.2) { const w = th + 4, h = 3;
  if (vert) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(Math.round(cx - w / 2) + i, cy - 1 + j, at(R, b + (j === 0 ? 1.4 : j === 2 ? -1.4 : 0) + (i > w * 0.65 ? 0.6 : i < 2 ? -0.8 : 0))); T.px(Math.round(cx - w / 2) + 1, cy, at(R, b - 1.8)); T.px(Math.round(cx + w / 2) - 2, cy, at(R, b + 2)); }
  else { for (let j = 0; j < w; j++) for (let i = 0; i < h; i++) T.px(cx - 1 + i, Math.round(cy - w / 2) + j, at(R, b + (i === 0 ? -1 : i === 2 ? 0.5 : 0.8) + (j < 2 ? 0.8 : j > w - 3 ? -1 : 0))); } }
export function elbowRound(T, cx, cy, th, R = Cu, b = 3.4) { T.ellipse(cx, cy, th / 2 + 1, th / 2 + 1, (x, y, u, v) => at(R, b + (u * 0.55 - v * 0.65 > 0.45 ? 1.6 : u * 0.55 - v * 0.65 > 0 ? 0.5 : u * 0.55 - v * 0.65 < -0.5 ? -1.4 : -0.5))); }
// a smooth thick tube along a polyline, lit from the upper right (a disc stamped along the path)
export function tube(T, pts, th, R = Cu, b = 3.4, o = {}) { const r = th / 2, ba = o.bands !== false;
  for (let k = 0; k + 1 < pts.length; k++) { const [x0, y0] = pts[k], [x1, y1] = pts[k + 1], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1;
    for (let q = 0; q <= n; q++) { const cx = x0 + (x1 - x0) * q / n, cy = y0 + (y1 - y0) * q / n;
      T.ellipse(cx, cy, r, r, (x, y, u, v) => { const s = u * 0.55 - v * 0.65; return at(R, b + (s > 0.55 ? 1.9 : s > 0.22 ? 0.9 : s < -0.55 ? -1.5 : s < -0.2 ? -0.7 : 0.1)); }); } } }
// a round dial (face-on on a wall): bronze rim, pale face, tick marks, a needle at angle a (radians, 0 = right)
export function gauge(T, cx, cy, r, a = -0.8, o = {}) { T.ellipse(cx, cy, r, r, (x, y, u, v) => at(Cu, 3.2 + (u * 0.5 - v * 0.6 > 0.3 ? 1.6 : u * 0.5 - v * 0.6 < -0.4 ? -1.4 : 0)));
  const fr = r - 2; T.ellipse(cx, cy, fr, fr, (x, y, u, v) => at(Wx, 1.2 + (u * 0.5 - v * 0.6 > 0.4 ? 0.6 : 0)));
  if (fr >= 4) { for (let k = 0; k < 9; k++) { const t = -2.4 + k * 0.6, x = Math.round(cx + Math.cos(t) * (fr - 1)), y = Math.round(cy + Math.sin(t) * (fr - 1)); T.px(x, y, at(Dp, 1.4)); }
    const nx = Math.round(cx + Math.cos(a) * (fr - 2)), ny = Math.round(cy + Math.sin(a) * (fr - 2)); T.line(cx, cy, nx, ny, o.needle || at(Dp, 1)); T.px(cx, cy, at(Cu, 4)); } }
// a gate valve on a vertical pipe: bonnet, stem, and a hand-wheel seen edge-on as a bar
export function valve(T, cx, cy, o = {}) { T.rect(cx - 4, cy - 2, 9, 7, at(Cu, 3)); T.rect(cx + 2, cy - 2, 3, 7, at(Cu, 4.2)); T.rect(cx - 4, cy - 2, 2, 7, at(Cu, 1.8)); T.rect(cx - 2, cy - 5, 5, 3, at(Cu, 2.6)); T.px(cx + 1, cy - 5, at(Cu, 4.4));
  for (let j = 0; j < 6; j++) T.px(cx, cy - 6 - j, at(Ir, 3)); T.rect(cx - 4, cy - 13, 9, 2, at(Ir, 3.4)); T.px(cx + 3, cy - 13, at(Ir, 5)); T.rect(cx - 5, cy - 13, 1, 3, at(Ir, 2)); T.rect(cx + 4, cy - 13, 1, 3, at(Ir, 4)); }
// a verdigris stain from a joint down the pipe/plate
export function verd(T, x, y0, h, w = 2) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = T.get(x + i, y0 + j); if (c >>> 24) T.px(x + i, y0 + j, at(Vd, j < h * 0.35 ? 2 : j < h * 0.75 ? 1 : 0)); } }

// ---- glass -----------------------------------------------------------------------------------------------------------------------------
// profiles: half-widths per row, top to bottom
export const Pf = {
  round: (r) => { const a = []; for (let j = 0; j < Math.round(2 * r) + 1; j++) { const d = j - r; a.push(Math.round(Math.sqrt(Math.max(0, r * r - d * d)))); } return a; },
  // a flask: a thin neck of half-width n, nl rows, a lipped top, then a round bulb of radius r
  flask: (r, n, nl, lip = 1) => { const a = []; for (let j = 0; j < nl; j++) a.push(j === 0 ? n + lip : n); for (const w of Pf.round(r)) a.push(Math.max(n, w)); return a; },
  // a bottle: straight body w half-width, h rows, shoulder 3 rows, neck n for nl rows
  bottle: (w, h, n, nl, lip = 1) => { const a = []; for (let j = 0; j < nl; j++) a.push(j === 0 ? n + lip : n); const sh = Math.min(4, w - n); for (let j = 0; j < sh; j++) a.push(Math.round(n + (w - n) * Math.sin((j + 1) / sh * Math.PI / 2))); for (let j = 0; j < h - sh; j++) a.push(j >= h - sh - 1 ? w - 1 : w); return a; },
  // a squat jar / carboy: body w half-width, h rows, flat shoulder then a wide mouth m
  jar: (w, h, m, ml = 2) => { const a = []; for (let j = 0; j < ml; j++) a.push(j === 0 ? m + 1 : m); for (let j = 0; j < 2; j++) a.push(Math.round(m + (w - m) * (j + 1) / 3)); for (let j = 0; j < h; j++) a.push(j > h - 3 ? w - 1 : w); return a; },
  cyl: (w, h) => { const a = []; for (let j = 0; j < h; j++) a.push(j === 0 || j === h - 1 ? w - 1 : w); return a; },
  // a conical flask (Erlenmeyer): neck n, a cone widening to w
  cone: (w, h, n, nl) => { const a = []; for (let j = 0; j < nl; j++) a.push(j === 0 ? n + 1 : n); for (let j = 0; j < h; j++) a.push(Math.round(n + (w - n) * Math.min(1, (j + 1) / (h * 0.92)))); return a; },
};
// glass with a liquid: R glass ramp (the empty glass), LR the liquor ramp; fill = rows of liquor from the bottom; one meniscus band
export function vessel(T, cx, y0, prof, o = {}) { const R = o.R || GB, b = o.b ?? 3, LR = o.LR || Gn, lb = o.lb ?? 3, n = prof.length, fill = o.fill ?? 0, top = n - fill;
  for (let j = 0; j < n; j++) { const hw = prof[j]; if (hw < 0) continue; for (let i = -hw; i <= hw; i++) { const y = y0 + j, edge = Math.abs(i) === hw && hw > 0;
    let c; const wet = fill > 0 && j >= top;
    if (edge) c = at(R, i > 0 ? b + 0.2 : b - 1.8);
    else if (j === n - 1 || (j === n - 2 && hw > 2)) c = wet ? at(LR, lb - 1.8) : at(R, b - 2);
    else if (wet) { c = at(LR, lb + (i < -hw * 0.35 ? -1.1 : i > hw * 0.4 ? 0.9 : 0) + (j === top ? 1.5 : 0)); if (hw >= 4 && i === Math.round(hw * 0.5) && j > top + 1 && j < n - 3) c = at(LR, lb + 2); }
    else { c = at(R, b - 2 + (i > hw * 0.45 ? 0.9 : 0)); if (hw >= 3 && i === Math.round(hw * 0.55) && j > 1 && j < n - 3) c = at(R, b + 0.4); }
    T.px(cx + i, y, c); } } }
// a cork / stopper on a neck whose half-width is nw, top at y
export function cork(T, cx, y, nw, h = 3) { for (let j = 0; j < h; j++) for (let i = -nw; i <= nw; i++) T.px(cx + i, y + j, at(Wd, 3.2 + (i > nw * 0.3 ? 1 : i < -nw * 0.4 ? -1 : 0) + (j === 0 ? 0.6 : 0))); }
// a standing bottle of a named kind on y (kinds: wine, sq, flask, tall, jar, cone, empty variants by LR = null)
// glass colours of the empty vessel: bottle green, amber, cold blue, a teal
export const GLS = [[Gn, 2.7], [Gn, 2.7], [GA, 2], [GB, 3], [Gn, 2.7], [GA, 2], [Ic, 2.6]];
export const gl = (i) => GLS[Math.floor(i) % GLS.length];
export const LIQ = [[Gn, 3], [Gn, 2.4], [GA, 2.3], [GB, 2.6], [Ic, 3], [GA, 2.8], [Gn, 3.4], [GB, 2.2], [GVi, 2.6], [GR, 2.2], [Ic, 2.4], [Gn, 2.8]];
export function bottle(T, cx, yb, kind, liq, fill, o = {}) { const [LR, lb] = liq || LIQ[0]; let prof, nw = 1, nl = 0;
  if (kind === 'wine') { prof = Pf.bottle(4, 20, 1, 7); nw = 1; } else if (kind === 'sq') { prof = Pf.cyl(5, 18); } else if (kind === 'flask') { prof = Pf.flask(7, 2, 8); nw = 2; }
  else if (kind === 'tall') { prof = Pf.bottle(3, 24, 1, 8); } else if (kind === 'jar') { prof = Pf.jar(6, 14, 4); nw = 4; } else if (kind === 'cone') { prof = Pf.cone(7, 14, 1, 5); } else if (kind === 'sm') { prof = Pf.bottle(3, 11, 1, 4); }
  else if (kind === 'big') { prof = Pf.jar(9, 22, 4); nw = 4; } else prof = Pf.cyl(4, 12);
  const n = prof.length; const [gR, gb] = o.R ? [o.R, 3] : gl(hash(cx, yb, 9) * 7); vessel(T, cx, yb - n, prof, { R: gR, b: gb, LR, lb, fill: Math.round(fill * (n - (nl))) });
  if (o.cork !== false && (kind === 'wine' || kind === 'tall' || kind === 'flask' || kind === 'sm')) cork(T, cx, yb - n - 1, Math.max(1, prof[0] - 1), 2);
  if (kind === 'jar' || kind === 'big') T.rect(cx - prof[0], yb - n - 1, prof[0] * 2 + 1, 2, at(Cu, 3 + (o.lid ?? 0))); return n; }

// ---- stone, crystal, chalk -------------------------------------------------------------------------------------------------------------
// a hexagonal crystal rising from yb (down: hanging from yb), w wide, h tall, leaning lean px at the tip; faces lit from the right
export function crystal(T, cx, yb, w, h, R, b, o = {}) { const dir = o.down ? -1 : 1, lean = o.lean || 0, tip = Math.max(3, Math.round(w * 0.9)), bodyH = h - tip, sp = Math.round(w * 0.45);
  for (let j = 0; j < h; j++) { const y = yb - dir * j, k = j / h, off = Math.round(lean * k), a = j < bodyH ? 0 : Math.round((j - bodyH) / tip * (w / 2 - 0.5)); const x0 = cx - Math.floor(w / 2) + off + a, x1 = cx + Math.ceil(w / 2) - 1 + off - a;
    for (let x = x0; x <= x1; x++) { const lx = x - x0; let t = b + (lx < sp - (a ? 0 : 0) ? -1.2 : 0.9); if (lx === sp || lx === sp - 1) t = b + (lx === sp ? 2.2 : 1.2); if (x === x0) t -= 0.8; if (j >= bodyH && lx >= sp) t += 0.3; T.px(x, y, at(R, t)); } }
  T.px(cx + Math.round(lean), yb - dir * (h - 1), at(R, b + 2.4)); }
// a facet-face ore chunk: an irregular polygon with banded tones (cool rock): fn(T, pts, R, b)
export function rockPoly(T, pts, R, b, o = {}) { T.poly(pts, (x, y) => { let t = b; const s = o.s || 0; t += ((x * 0.55 - y * 0.65 + s) % 24 > 18 ? 0.8 : 0); return at(R, t); });
  // lit edges: top and right edges get one tone more
  for (let k = 0; k < pts.length; k++) { const [x0, y0] = pts[k], [x1, y1] = pts[(k + 1) % pts.length], up = (y1 - y0) * (x1 - x0) < 0 || y1 === y0 && x1 > x0; if (y1 <= y0 && x1 >= x0 - 1 || (x1 > x0 && y1 < y0 + 1)) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (let q = 0; q <= n; q++) { const x = Math.round(x0 + (x1 - x0) * q / n), y = Math.round(y0 + (y1 - y0) * q / n); const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, o.rim ?? 1)); } } } }
// chalk (a dusty wax tone) strokes: circle, polygon, line, an arc
const CH = (t = 1) => at(Wx, t);
export function chalkCircle(T, cx, cy, r, o = {}) { const n = Math.ceil(r * 7), t = o.t ?? 0.9, gap = o.gap ?? 0.12, sd = o.seed || 1; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; if (hash(Math.floor(i / 9), 3, sd) < gap) continue; T.px(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), CH(t)); } }
export function chalkPoly(T, cx, cy, r, n, rot = -Math.PI / 2, o = {}) { const t = o.t ?? 0.8, step = o.step || 1; for (let k = 0; k < n; k++) { const a0 = rot + k * 2 * Math.PI * step / n, a1 = rot + (k + 1) * 2 * Math.PI * step / n; T.line(Math.round(cx + Math.cos(a0) * r), Math.round(cy + Math.sin(a0) * r), Math.round(cx + Math.cos(a1) * r), Math.round(cy + Math.sin(a1) * r), CH(t)); } }
export function chalkLine(T, x0, y0, x1, y1, t = 0.8) { T.line(x0, y0, x1, y1, CH(t)); }
// a tiny glyph (not a letter): a few strokes in a 5 x 5 cell chosen by seed
export function glyph(T, x, y, sd, c) { const k = Math.floor(hash(sd, 7, 3) * 8); const S = [['.#...', '#####', '.#...', '.#...', '.#...'], ['..#..', '.#.#.', '#...#', '.#.#.', '..#..'], ['#####', '#...#', '#.#.#', '#...#', '#####'], ['#...#', '.#.#.', '..#..', '.#.#.', '#...#'], ['..#..', '..#..', '#####', '..#..', '..#..'], ['.###.', '#...#', '#...#', '.###.', '..#..'], ['#.#.#', '#.#.#', '#####', '..#..', '..#..'], ['####.', '...#.', '..#..', '.#...', '.####']][k];
  S.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] === '#') T.px(x + i, y + j, c); }); }

// ---- flames and light -------------------------------------------------------------------------------------------------------------------
export { flame, pool };
// the mouth of a furnace: an arched hole of w x h filled with banked fire (a glow, never a wash); the fire sits in the lower half
export function fireMouth(T, x0, y0, w, h, o = {}) { const cx = x0 + w / 2, rr = w / 2;
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const u = (x + 0.5 - cx) / rr, up = y0 + rr - y; if (up > 0 && Math.hypot(u * rr, up) >= rr) continue; const t = (y - y0) / h;
    let c = at(Fl, 0.2 + t * (o.heat ?? 2.4) + (Math.abs(u) < 0.5 ? 0.6 : 0) - (y < y0 + rr ? 0.7 : 0)); if (y >= y0 + h - 3) c = at(Ea, 1.2); T.px(x, y, c); }
  // coals: two bands of bright along the bed
  for (let i = 1; i < w - 1; i += 3) T.px(x0 + i + (i >> 2 & 1), y0 + h - 5 + ((i >> 1) & 1), at(Fl, 3.4)); }

// ---- silhouettes: far shapes in the dark ramp with alpha above; flat tones then a lit rim on every edge facing up or right ----------------------
export const SB = 2.6;
export const sRect = (T, x, y, w, h, b = SB) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Dp, b + (w >= W ? 0 : i === 0 ? -0.5 : i === w - 1 ? 0.3 : 0) + (j === h - 1 ? -0.3 : 0))); };
export const sPoly = (T, pts, b = SB) => T.poly(pts, (x, y) => at(Dp, b));
export const sDisc = (T, cx, cy, r, b = SB) => T.ellipse(cx, cy, r, r, (x, y, u, v) => at(Dp, b + (u * 0.5 - v * 0.6 > 0.35 ? 0.6 : u * 0.5 - v * 0.6 < -0.4 ? -0.5 : 0)));
export const sEll = (T, cx, cy, rx, ry, b = SB) => T.ellipse(cx, cy, rx, ry, (x, y, u, v) => at(Dp, b + (u * 0.5 - v * 0.6 > 0.35 ? 0.6 : u * 0.5 - v * 0.6 < -0.4 ? -0.5 : 0)));
export const sLine = (T, x0, y0, x1, y1, th = 1, b = SB + 0.4) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5) + 1; for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n); for (let a = 0; a < th; a++) for (let c = 0; c < th; c++) T.px(x + a, y + c, at(Dp, b)); } };
// a far tube along points, thickness th (dark tone, lit rim comes from sFinish)
export function sTube(T, pts, th, b = SB + 0.3) { for (let k = 0; k + 1 < pts.length; k++) { const [x0, y0] = pts[k], [x1, y1] = pts[k + 1], n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let q = 0; q <= n; q++) T.ellipse(x0 + (x1 - x0) * q / n, y0 + (y1 - y0) * q / n, th / 2, th / 2, at(Dp, b)); } }
export function sFinish(T, d = 1, up = 1) { if (up) T.map(0, 0, W, T.h, (c) => lit(c, up)); K.rimLight(T, d); }
// a warm window or fire-eye in a far shape (never more than 2 x 3)
export const sGlow = (T, x, y, w = 2, h = 3, t = 1.1) => T.rect(x, y, w, h, at(Fl, t));
export { Tx, W, at, hash, cl, E, lit, shade, K };

// ---- solid forms ------------------------------------------------------------------------------------------------------------------------
// a ball / bulge lit from the upper right
export function bulge(T, cx, cy, rx, ry, R = Cu, b = 3.4) { T.ellipse(cx, cy, rx, ry, (x, y, u, v) => { const s = u * 0.55 - v * 0.65; return at(R, b + (s > 0.6 ? 2 : s > 0.3 ? 1 : s < -0.6 ? -1.7 : s < -0.25 ? -0.8 : 0.1) + (u * u + v * v > 0.82 ? -0.4 : 0)); }); }
// a dome: the upper half of an ellipse whose base is on yb
export function dome(T, cx, yb, rx, ry, R = Cu, b = 3.4) { T.ellipse(cx, yb, rx, ry, (x, y, u, v) => (y >= yb ? null : (() => { const s = u * 0.55 - v * 0.65; return at(R, b + (s > 0.6 ? 2 : s > 0.3 ? 1 : s < -0.6 ? -1.7 : s < -0.25 ? -0.8 : 0.1)); })())); }
// a vertical cylinder x0..x0+w, y0..y0+h, with hoops at the listed offsets from the top (rivets on a hoop), a lit upper rim
export function cyl(T, x0, y0, w, h, R = Cu, b = 3.4, o = {}) { for (let y = y0; y < y0 + h; y++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; let t = b + (u < 0.12 ? -1.6 : u < 0.3 ? -0.8 : u < 0.5 ? 0 : u < 0.66 ? 0.8 : u < 0.78 ? 1.8 : u < 0.92 ? 0.8 : -0.5); if (y === y0) t += 1; else if (y === y0 + h - 1) t -= 1.4; T.px(x0 + i, y, at(R, t)); }
  for (const hy of o.hoops || []) { for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) T.px(x0 + i, y0 + hy + j, at(o.HR || Ir, (o.hb ?? 3.2) + (j === 0 ? 1.2 : j === 2 ? -1.4 : 0) + (i > w * 0.65 ? 0.7 : i < 2 ? -0.8 : 0))); if (o.rv !== false) rivets(T, x0 + 3, x0 + w - 2, y0 + hy + 1, 7, o.HR || Ir, 3.8); } }
// a staved wooden tub (oak, brass hoops): x0..x0+w, y0..y0+h, hoops at offsets
export function tub(T, x0, y0, w, h, hoops, o = {}) { const sd = o.seed || 1; for (let y = y0; y < y0 + h; y++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, stave = Math.floor(i / 6); let t = 3 + (u < 0.14 ? -1.4 : u < 0.4 ? -0.4 : u < 0.62 ? 0.4 : u < 0.8 ? 1.1 : u < 0.93 ? 0.4 : -0.6) + (hash(stave, 1, sd) > 0.7 ? -0.5 : 0); if (i % 6 === 0 && i > 0) t = 1.4; if (y === y0) t += 1.2; T.px(x0 + i, y, at(Wd, t)); }
  for (const hy of hoops) for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) T.px(x0 + i, y0 + hy + j, at(Cu, 3.2 + (j === 0 ? 1.4 : j === 2 ? -1.4 : 0) + (i > w * 0.65 ? 0.8 : i < 2 ? -0.8 : 0))); }
// a stone slab with a lit top, dark foot (a shelf, a bench top), x0..x1, th thick
export function slab(T, x0, x1, y, th = 3, R = St, b = 3.4) { for (let j = 0; j < th; j++) for (let x = x0; x < x1; x++) T.px(x, y + j, at(R, j === 0 ? b + 1.4 : j === th - 1 ? b - 1.6 : b - 0.2 + (x === x1 - 1 ? 0.5 : 0))); }
// an iron corbel / bracket under a shelf at x (a triangle that reaches the wall)
export function corbel(T, x, y, h = 8, R = Ir) { for (let j = 0; j < h; j++) { T.px(x, y + j, at(R, 3.6 - j * 0.1)); T.px(x + 1, y + j, at(R, 2.2)); const wdt = Math.max(0, h - j - 3); for (let i = 0; i < wdt; i++) T.px(x + 2 + i, y + j, at(R, 1.8)); } T.px(x, y, at(R, 4.6)); }
// a hung flame lamp: reagent glass chimney lamp (a glass tube with a flame), brass cap, hung from y0 by a chain
export function lampGlass(T, cx, y0, y1, o = {}) { const g = o.R || Gn; K.chainV(T, cx, y0, y1, Ir, 3); T.rect(cx - 3, y1, 7, 2, at(Cu, 3.2)); T.px(cx + 2, y1, at(Cu, 4.6));
  for (let j = 0; j < 9; j++) for (let i = -3; i <= 3; i++) { const e = Math.abs(i) === 3 || j === 8; T.px(cx + i, y1 + 2 + j, e ? at(g, i > 0 ? 3.4 : 1.4) : at(g, 2.3 + (i > 1 ? 0.8 : 0))); }
  T.rect(cx - 1, y1 + 5, 2, 4, at(Fl, 2.4)); T.px(cx, y1 + 4, at(Fl, 1.4)); T.px(cx, y1 + 6, at(Fl, 3.8)); T.rect(cx - 2, y1 + 11, 5, 2, at(Cu, 2.4)); }

// a faceted rock wall (obsidian): jittered cells on the torus, one flat tone per facet, lit top and right edges, dark joints; a few joints carry a thin green glint
export function facets(T, y0, y1, o = {}) { const cw = o.cw || 64, ch = o.ch || 48, sd = o.seed || 1, R = o.R || Dp, nx = W / cw, ny = Math.ceil((y1 - y0) / ch) + 1, seeds = [];
  for (let j = -1; j <= ny; j++) for (let i = 0; i < nx; i++) seeds.push([i * cw + 8 + hash(i, j, sd) * (cw - 16), y0 + j * ch + 6 + hash(i, j, sd + 1) * (ch - 12), ((i % nx) + nx) % nx, j]);
  const idAt = (x, y) => { let best = 1e9, id = 0; const xm = ((x % W) + W) % W; for (let k = 0; k < seeds.length; k++) { const s = seeds[k]; let dx = Math.abs(xm - s[0]); if (dx > W / 2) dx = W - dx; const dy = y - s[1]; if (Math.abs(dy) > ch * 1.2) continue; const d = dx * dx + dy * dy * 1.3; if (d < best) { best = d; id = k; } } return id; };
  const ids = new Int16Array(W * (y1 - y0)); for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) ids[(y - y0) * W + x] = idAt(x, y);
  const A = (x, y) => (y < y0 || y >= y1 ? -1 : ids[(y - y0) * W + (((x % W) + W) % W)]);
  for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const id = A(x, y), s = seeds[id], h = hash(s[2], s[3] + 9, sd + 2); let t = (o.b ?? 1.2) + (h < 0.25 ? -0.8 : h < 0.55 ? 0 : h < 0.8 ? 0.7 : 1.4) + ((((x - s[0] + W / 2) % W + W) % W - W / 2) * 0.012);
    const l = A(x - 1, y), u = A(x, y - 1), r = A(x + 1, y), d = A(x, y + 1);
    if (l !== id && l !== -1) { const g = hash(Math.min(id, l), Math.max(id, l), sd + 3) < 0.2 && y > y0 + 6 && y < y1 - 8; T.px(x, y, g ? at(Gn, 3.6) : at(R, 0)); continue; }
    if (u !== id && u !== -1) t += 0.8; if (r !== id && r !== -1) t += 0.8; if (d !== id && d !== -1) t -= 0.7; T.px(x, y, at(R, t)); } }

// ---- plants (for herb and conservatory pieces) ------------------------------------------------------------------------------------------
// a leaf: a pointed polygon from (x, y) of length len, width wid, pointing at angle a (radians, 0 = right); tone from how it faces the light
export function leaf(T, x, y, len, wid, a, R = Gn, b = 2.6) { const ca = Math.cos(a), sa = Math.sin(a), px = [[0, 0], [len * 0.35, -wid / 2], [len * 0.75, -wid * 0.35], [len, 0], [len * 0.75, wid * 0.35], [len * 0.35, wid / 2]].map(([u, v]) => [x + u * ca - v * sa, y + u * sa + v * ca]);
  const s = ca * 0.55 - sa * 0.65; T.poly(px, at(R, b + (s > 0.3 ? 0.8 : s < -0.3 ? -0.7 : 0))); T.line(Math.round(x), Math.round(y), Math.round(x + len * 0.85 * ca), Math.round(y + len * 0.85 * sa), at(R, b - 1.2)); }
// a fern: n fronds arching out of a crown at (cx, yb), each a curve with leaflets
export function fern(T, cx, yb, n, len, R = Gn, b = 2.6) { for (let k = 0; k < n; k++) { const dir = (k / (n - 1)) * 2 - 1, a0 = -Math.PI / 2 + dir * 1.15, L = len * (0.75 + hv(k, 1, 5) * 0.3); let px = cx, py = yb;
  for (let q = 1; q <= L; q++) { const a = a0 + dir * q / L * 0.9, nx = cx + Math.cos(a0) * q * 0.9 + dir * q * q / L * 0.5, ny = yb + Math.sin(a0) * q * 0.9 + q * q / L * 0.35; T.px(Math.round(nx), Math.round(ny), at(R, b + (dir > 0 ? 0.6 : -0.3))); if (q % 3 === 0 && q < L - 2) { const lw = Math.max(1, Math.round((1 - q / L) * 4 + 1)); T.line(Math.round(nx), Math.round(ny), Math.round(nx - lw), Math.round(ny + lw * 0.7), at(R, b - 0.4)); T.line(Math.round(nx), Math.round(ny), Math.round(nx + lw), Math.round(ny + lw * 0.7), at(R, b + 0.4)); } px = nx; py = ny; } } }
// a terracotta pot (hall stone, lit right), w wide at the rim, h tall
export function pot(T, cx, yb, w, h) { for (let j = 0; j < h; j++) { const hw = Math.round(w / 2 - (j / h) * w * 0.18); for (let i = -hw; i <= hw; i++) T.px(cx + i, yb - h + j + 1, at(Hl, 4 + (i > hw * 0.3 ? 0.9 : i < -hw * 0.4 ? -1 : 0) + (j < 2 ? 0.6 : 0) - (j === h - 1 ? 0.8 : 0))); } T.rect(cx - Math.round(w / 2) - 1, yb - h + 1, w + 3, 2, at(Hl, 5)); T.rect(cx - Math.round(w / 2), yb - h + 3, w + 1, 1, at(Hl, 2.4)); }
