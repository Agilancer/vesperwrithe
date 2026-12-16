// The Oubliette's top-up kit (the 22 extras and the second set of large showpieces, `_large_c.mjs`). It builds on the area's own prop
// kit (`_scenery_kit.mjs`, read-only) and adds: an item maker, incised scratches, rough-hewn rock with pick marks, a round kerb
// course seen side-on, spur gears and gin wheels face-on, flat-bar lattices, and soft stains for decals.
// Master ramps only (ENV, ZOMBIE, HERO). One light from the UPPER RIGHT: tops +2, east faces +1, west faces and feet -1. Hard bands.
// The rooms are DARK: every piece is painted at its true value with a lit upper edge and a few pale accents (a rim of iron, bone,
// a wet glint) so that it reads inside the 46 px pool of sight.
import { Img, Shape, render, idx, hash, block, lerp, clamp, E, Z, HP, I, St, DP, Wd, Mo, Bn, Ru, Rg, Ea, MS, WA, Dt, BR, box, ringI, rod, over, done } from './_scenery_kit.mjs';
export * from './_scenery_kit.mjs';

// the hall ramp (warm plum-brown: the cell brick), the lead of pipes and cames (a dull grey from the iron ramp), lime-wash
export const HL = E.hall, LEAD = [I[1], I[2], I[3], I[4], I[5]], LIME = [St[4], St[5], St[6], Bn[3]];
// rough rock tones: the night stone climbing into the lit stone
export const ROCK = [DP[1], DP[2], DP[3], St[1], St[2], St[3], St[4], St[5]];

// ---- an item: a w x h picture painted by fn(img) (which may return an Img or { img, flames })
export const D = (k, title, at, w, h, fn, extra = {}) => ({ k, title, at, layer: 'back', ...extra, paint: () => { const img = new Img(w, h); const r = fn(img); return r || img; } });
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const glyph = (img, x, y, rows, pal) => { rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) img.px(x + i, y + j, c); } }); };
// a Bresenham walk calling f(x, y, i, n)
export function walk(x0, y0, x1, y1, f) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, n = Math.max(dx, -dy); let e = dx + dy, i = 0;
  for (;;) { f(x0, y0, i++, n); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } }
export const line = (img, x0, y0, x1, y1, c) => walk(x0, y0, x1, y1, (x, y) => img.px(x, y, c));

// ---- an incised scratch: a pale groove floor (fresh stone) with its shadow on the upper-right lip (light from the upper right).
// strokes = [[x0, y0, x1, y1], ...]; o.c groove colour, o.s shadow colour. Shadows are laid first so that grooves win where they cross.
export function incise(img, strokes, o = {}) { const c = o.c ?? St[5], s = o.s ?? DP[1];
  for (const [x0, y0, x1, y1] of strokes) { const vert = Math.abs(y1 - y0) >= Math.abs(x1 - x0); walk(x0, y0, x1, y1, (x, y) => { if (vert) img.px(x + 1, y, s); else img.px(x, y - 1, s); }); }
  for (const [x0, y0, x1, y1] of strokes) walk(x0, y0, x1, y1, (x, y) => img.px(x, y, c)); }

// ---- irregular soft shape: fn(x, y, d, u, v) with d 0 at the heart to 1 at the ragged rim (clusters, never single pixels: rag
// works on the angle, so the rim breaks in runs)
export function blob(img, cx, cy, rx, ry, seed, fn, rag = 0.3) {
  for (let y = Math.floor(cy - ry - 2); y <= Math.ceil(cy + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, a = Math.atan2(v, u), n = hash(Math.round(a * 2.2), seed, 3) * 0.6 + hash(Math.round(a * 5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1 && img.in(x, y)) fn(x, y, r, u, v); } }

// ---- rough-hewn rock: a mass of rock dressed with the pick. Facets in 5 to 9 px cells each lit by its own tilt (a facet facing up-right
// is lighter), dark arrises between them, and rows of short diagonal pick strokes (2 to 3 px, down-left) in bands. `inside(x, y)`
// limits the paint to a silhouette (default the rectangle). o: b base tone on ROCK, seed, cell size
export function hewn(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, b = o.b ?? 3, cs = o.cs ?? 7, inside = o.inside || (() => true), R = o.R || ROCK;
  const sx = o.sx ?? 0, sy = o.sy ?? 0;   // a skew turns the facet cells off the square (living rock rather than coursed blocks)
  const cell0 = (i, j) => { const gx = Math.floor((i + hash(Math.floor(j / cs), seed, 5) * cs) / cs), gy = Math.floor((j + hash(gx, seed, 6) * cs * 0.7) / cs); return [gx, gy]; };
  const cell = (i, j) => cell0(i + Math.round(j * sx), j + Math.round(i * sy));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inside(x + i, y + j)) continue; const [gx, gy] = cell(i, j), [ax] = cell(i - 1, j), [, by] = cell(i, j - 1), [cx2] = cell(i + 1, j), [, dy2] = cell(i, j + 1);
    const tilt = hash(gx, gy, seed + 11); let t = b + (tilt > 0.72 ? 1 : tilt < 0.28 ? -1 : 0);
    if (by !== gy) t += 1; else if (ax !== gx) t -= 1; if (dy2 !== gy) t -= 1; else if (cx2 !== gx) t += 0;
    img.px(x + i, y + j, idx(R, t)); }
  // pick marks: short strokes down-left in staggered rows, the stroke dark, its lower-left lip lit
  for (let j = 3; j < h - 2; j += 5) for (let i = 2 + ((j / 5) % 2) * 3; i < w - 2; i += 6) { if (hash(i, j, seed + 3) > (o.picks ?? 0.55)) continue; const px0 = x + i + Math.floor(hash(i, j, seed) * 3), py0 = y + j;
    for (let k = 0; k < 3; k++) { if (!inside(px0 - k, py0 + k) || !img.a(px0 - k, py0 + k)) continue; img.px(px0 - k, py0 + k, idx(R, b - 2)); if (inside(px0 - k - 1, py0 + k) && img.a(px0 - k - 1, py0 + k)) img.px(px0 - k - 1, py0 + k, idx(R, b + 1)); } }
  return img; }

// ---- a course of a ROUND kerb seen side-on: blocks whose joints crowd toward the edges (they wrap round), shaded across the width
// like a drum, the top row lit, the foot dark. cx centre, r half-width; off turns the joints (half a block on alternate courses)
export function drumCourse(img, cx, y, r, h, o = {}) { const R = o.R || St, b = o.b ?? 3, n = o.n ?? 7, off = o.off ?? 0, seed = o.seed ?? 1;
  const joints = []; for (let k = -n; k <= n; k++) { const a = (k + off) * Math.PI / n; if (Math.abs(a) < Math.PI / 2 - 0.08) joints.push(Math.round(cx + Math.sin(a) * r)); }
  for (let j = 0; j < h; j++) for (let x = Math.round(cx - r); x < Math.round(cx + r); x++) { const u = (x + 0.5 - (cx - r)) / (2 * r), k = joints.filter((q) => q <= x).length; let t = b + (u < 0.08 ? -2 : u < 0.22 ? -1 : u < 0.55 ? 0 : u < 0.86 ? 1 : 0) + (hash(k, seed, 4) > 0.7 ? 1 : hash(k, seed, 4) < 0.2 ? -1 : 0);
    if (j === 0) t += 2; else if (j === 1) t += 1; if (j === h - 1) t = b - 2; if (joints.includes(x) && j > 0) t = b - 2; img.px(x, y + j, idx(R, t)); }
  return joints; }

// ---- a spur gear face-on: rim with n teeth, `sp` spokes (0: a solid web with lightening holes), a hub on its axle; lit upper right
export function gear(img, cx, cy, r, n, o = {}) { const sh = new Shape(img.w, img.h), rim = o.rim ?? Math.max(2, Math.round(r * 0.22)), sp = o.sp ?? 4;
  sh.ring(cx, cy, r - rim, r, 1);
  for (let k = 0; k < n; k++) { const a = (k + (o.ph ?? 0)) / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), tw = Math.max(0.9, Math.PI * r / n * 0.45);
    sh.poly([[cx + c * (r - 0.5) - s * tw, cy + s * (r - 0.5) + c * tw], [cx + c * (r - 0.5) + s * tw, cy + s * (r - 0.5) - c * tw], [cx + c * (r + 1.8) + s * tw * 0.6, cy + s * (r + 1.8) - c * tw * 0.6], [cx + c * (r + 1.8) - s * tw * 0.6, cy + s * (r + 1.8) + c * tw * 0.6]], 1); }
  if (sp) for (let k = 0; k < sp; k++) { const a = k / sp * Math.PI * 2 + (o.sa ?? 0.4); sh.line(cx + Math.cos(a) * 2, cy + Math.sin(a) * 2, cx + Math.cos(a) * (r - rim), cy + Math.sin(a) * (r - rim), 2, o.sw ?? 2); }
  else sh.ring(cx, cy, 0, r - rim + 0.2, 2);
  sh.ell(cx, cy, o.hub ?? 2.6, o.hub ?? 2.6, 3);
  render(img, sh, { 1: { R: o.R || I, b: o.b ?? 3, mode: 'box', hi: 1 }, 2: { R: o.R || I, b: (o.b ?? 3) - 1, mode: 'box', hi: 1 }, 3: { R: o.R || I, b: (o.b ?? 3), mode: 'ball' } });
  img.px(Math.round(cx), Math.round(cy), I[0]); }

// ---- a gin wheel face-on (an open sheave): a grooved rim, four spokes, a hub; the strap of its fork runs from the hanger eye at
// (cx, top) down over the wheel to the pin at the hub. Lit upper right.
export function ginWheel(img, cx, cy, r, top) { const sh = new Shape(img.w, img.h);
  sh.ring(cx, cy, r - 2, r, 1); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.78; sh.line(cx + Math.cos(a) * 1.5, cy + Math.sin(a) * 1.5, cx + Math.cos(a) * (r - 1.6), cy + Math.sin(a) * (r - 1.6), 2, 1); }
  render(img, sh, { 1: { R: I, b: 3, mode: 'box', hi: 1 }, 2: { R: I, b: 2, mode: 'flat' } });
  for (let a = -2.6; a < -0.4; a += 0.05) over(img, Math.round(cx + Math.cos(a) * (r - 1)), Math.round(cy + Math.sin(a) * (r - 1)), I[1]);       // the groove
  const f = new Shape(img.w, img.h); f.rect(cx - 1, top + 3, 3, cy - top - 2, 1); f.ring(cx + 0.5, top + 1.5, 0.8, 2.6, 2); render(img, f, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: I, b: 3, mode: 'box', hi: 1 } });
  img.px(cx, cy, I[5]); img.px(cx + 1, cy + 1, I[0]); }

// ---- flat iron bar between two points, w wide, lit on its upper-right side (rasterised at its own angle)
export function flatBar(img, x0, y0, x1, y1, w = 2, b = 3, R = I) { rod(img, x0, y0, x1, y1, R, b, w); }
// a rivet head on iron that is already painted: lit pixel, shadow pixel
export const rv = (img, x, y) => { over(img, x, y, I[5]); over(img, x + 1, y + 1, I[1]); };

// ---- water: a falling thread (2 wide, banded, a glint on the lit side every few rows) and a splash on a level surface
export function thread(img, x, y0, y1) { for (let y = y0; y < y1; y++) { img.px(x, y, (y >> 1) % 3 === 0 ? MS[1] : WA[3]); img.px(x + 1, y, (y >> 1) % 3 === 1 ? MS[2] : MS[1]); } }
export function splash(img, x, y) { hl(img, x - 2, y, 6, MS[1]); hl(img, x - 1, y - 1, 4, MS[2]); img.px(x - 3, y - 1, WA[3]); img.px(x + 4, y - 1, WA[3]); }

// ---- a lit plinth slab: top two rows lit, a chamfer line, the foot dark (stone, wet)
export function slab(img, x, y, w, h, b = 3, R = St) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t = b + 3; else if (j === 1) t = b + 1; else if (j === h - 1) t = b - 2; else if (i === w - 1) t = b + 1; else if (i === 0) t = b - 1; img.px(x + i, y + j, idx(R, t)); } }

// ---- a contact shadow along the floor line under a thing already painted (only over painted pixels)
export const foot = (img, x0, x1, y) => { for (let x = x0; x <= x1; x++) over(img, x, y, DP[1]); };
// ---- a loose rock or rubble stone on the floor: a ragged dome with a flat foot at yb, faceted: lit crown, lit east, dark west and foot
export function rock(img, cx, yb, rw, rh, seed = 1) {
  blob(img, cx, yb, rw, rh, seed, (x, y, d, u, v) => { if (y >= yb) return; const f = hash(Math.floor((x - cx) / 3), Math.floor((y - yb) / 3), seed + 7);
    let t = 3 + (f > 0.7 ? 1 : f < 0.25 ? -1 : 0); if (v < -0.55) t += 2; else if (v < -0.2 && u > -0.2) t += 1; if (u > 0.55) t += 1; else if (u < -0.55) t -= 1; if (y === yb - 1) t -= 1; img.px(x, y, idx(ROCK, t)); }, 0.35); }
// ---- a separately outlined layer (iron on a stain, a ring on a wall): painted by fn(img), outlined, returned for blitting
export function layer(w, h, fn) { const im = new Img(w, h); fn(im); return done(im); }
// ---- a pixel glyph scratched into the wall: groove pixels ('#') pale, a shadow on the upper right of each where the groove is not
export function inciseGlyph(img, x, y, rows, o = {}) { const c = o.c ?? St[5], s = o.s ?? DP[1], g = (i, j) => (rows[j] || '')[i] === '#';
  rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (g(i, j)) { if (!g(i + 1, j - 1)) img.px(x + i + 1, y + j - 1, s); } });
  rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (g(i, j)) img.px(x + i, y + j, c); }); }
// ---- dull rust on iron already painted: the dark rust tone, the orange only as one lit pixel on clusters 3 wide or more (bright
// orange specks in a dark room read as embers)
export function rustD(img, pts) { for (const [x, y, w = 2, h = 2] of pts) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (img.a(x + i, y + j)) img.px(x + i, y + j, w > 2 && i === w - 1 && j === 0 ? Ru[1] : (i + j) % 3 === 2 ? Dt[1] : Ru[0]); }
