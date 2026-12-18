// The Gallery of Mirrors' surface kit (SURF builder). Every surface is painted on a canvas that keeps, per pixel, WHICH ramp it is
// made of and a TONE along it (a float), so shading, wear and reflections move a pixel up and down its own ramp and never leave the
// master palette (ENV / ZOMBIE / HERO only). The canvas wraps (a torus) for surfaces; the ledge kit uses it unwrapped.
// The wing is SILVER, BLACK and GLASS: mirror glass dark and cool (never bright), silver leaf grey with its hollows tarnished
// grey-black, black lacquer glossy, crape matte. One light: the moon, upper right, through tall windows (tops and east faces up,
// feet and west faces down, contact shadows under and west of what projects). A mirror shows a DIM, COOLER ghost of the room
// opposite (darker bands, shifted a pixel where two plates meet), never the hero, never a bright copy. Outline ink ENV.deep[0].
import { Img, hash, rng } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as H } from '../palette.mjs';
export { Img, hash, rng, E, Z, H };

// ---- ramps (every step a master colour; lumas in the comments)
export const DP = E.deep;                                                                   // 10 17 27 39 55 75
export const MIR = [DP[0], DP[1], E.mist[0], E.mist[1], E.mist[2]];                         // 10 17 34 55 88   neutral cool glass
export const BLU = [DP[0], E.glass[0], E.glass[1], E.glass[2], E.glass[3]];                 // 10 18 36 64 104  blue glass, glass edges
export const SV = [H.iron[0], H.iron[1], H.steel[0], H.iron[2], H.steel[1], H.steel[2], H.steel[3]]; // 15 33 45 60 88 147 207 silver
export const TN = [DP[0], Z.helm[0], H.iron[1], Z.helm[1], H.iron[2], Z.helm[2]];          // 10 27 33 50 60 83   tarnish, grey-black
export const LQ = [DP[0], DP[1], DP[2], DP[3], DP[4], DP[5]];                               // 10 17 27 39 55 75   black lacquer
export const VV = [E.glassV[0], E.glassV[1], E.glassV[2], E.glassV[3]];                     // 15 29 50 76        violet-black velvet
export const CRP = [DP[0], Z.hair[0], DP[1], Z.hair[1], DP[3], Z.hair[2], DP[4]];           // 10 14 17 31 39 53 55 black crape
export const SKY = E.sky;                                                                   // 4..97              smoked glass
export const STN = E.stone, WD = E.wood, MN = E.moon, MB = E.marble, PL = E.pool, LIME = E.limeH, IRN = E.iron, BRZ = E.bronze;
export const FOX = [Z.helm[0], Z.helm[1], Z.helm[2], Z.helm[3]];                            // 27 50 83 122       mercury foxing
export const ANT = [DP[0], Z.hair[1], Z.helm[0], Z.helm[1], E.marble[2], E.marble[3]];       // 10 31 27 50 61 88  antique mercury glass, grey
export const SHEEN = [E.mist[2], E.moon[0], H.steel[3], E.moon[2]];                         // 88 148 207 232     glints on glass
export const BARK = E.bark, DIRT = Z.dirt, RUST = Z.rust;
export const CLD = E.cloud;                                                                 // 17 29 45 67 99 147  grey-blue plate glass
export const HIR = H.iron;                                                                  // 15 33 60 107 161    grey steel glass

// ---- the canvas: a ramp and a tone per pixel
const REG = [];
export const rid = (R) => { let i = REG.indexOf(R); if (i < 0) i = REG.push(R) - 1; return i; };
export const idx = (R, t) => R[Math.max(0, Math.min(R.length - 1, Math.round(t)))];
export class Cv {
  constructor(w, h = w, wrap = true) { this.w = w; this.h = h; this.wrap = wrap; this.r = new Uint8Array(w * h).fill(255); this.t = new Float32Array(w * h); this.g = new Uint8Array(w * h); }
  ix(x, y) { x = Math.round(x); y = Math.round(y); if (this.wrap) { x = ((x % this.w) + this.w) % this.w; y = ((y % this.h) + this.h) % this.h; } else if (x < 0 || y < 0 || x >= this.w || y >= this.h) return -1; return y * this.w + x; }
  set(x, y, R, t) { const i = this.ix(x, y); if (i >= 0) { this.r[i] = rid(R); this.t[i] = t; } return this; }
  add(x, y, d) { const i = this.ix(x, y); if (i >= 0 && this.r[i] !== 255) this.t[i] += d; return this; }
  has(x, y) { const i = this.ix(x, y); return i >= 0 && this.r[i] !== 255; }
  ramp(x, y) { const i = this.ix(x, y); return i < 0 || this.r[i] === 255 ? null : REG[this.r[i]]; }
  tone(x, y) { const i = this.ix(x, y); return i < 0 ? 0 : this.t[i]; }
  tag(x, y) { const i = this.ix(x, y); return i < 0 ? 0 : this.g[i]; }
  setTag(x, y, v) { const i = this.ix(x, y); if (i >= 0) this.g[i] = v; return this; }
  clear(x, y) { const i = this.ix(x, y); if (i >= 0) this.r[i] = 255; return this; }
  fill(R, t) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) this.set(x, y, R, typeof t === 'function' ? t(x, y) : t); return this; }
  // a rect; R a ramp or fn(i, j, x, y) -> [R, t]; t a number or fn(i, j, x, y)
  rect(x, y, w, h, R, t) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (typeof R === 'function') { const v = R(i, j, x + i, y + j); if (v) this.set(x + i, y + j, v[0], v[1]); } else this.set(x + i, y + j, R, typeof t === 'function' ? t(i, j, x + i, y + j) : t); } return this; }
  shift(x, y, w, h, d) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.add(x + i, y + j, typeof d === 'function' ? d(i, j, x + i, y + j) : d); return this; }
  each(f) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) f(x, y); return this; }
  toImg() { const im = new Img(this.w, this.h); for (let i = 0; i < this.r.length; i++) if (this.r[i] !== 255) im.d[i] = idx(REG[this.r[i]], this.t[i]); return im; }
}

// ---- fields and shapes on the torus
// a smooth field in about [-1, 1], periodic in W x H; mx, my the largest whole frequencies across and down
export function field(seed, W, H = W, n = 4, mx = 3, my = mx) {
  const T = []; for (let k = 0; k < n; k++) { let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mx), fy = Math.round((hash(k, 2, seed) * 2 - 1) * my); if (!fx && !fy) fy = 1; T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.3 * (Math.abs(fx) + Math.abs(fy)))]); }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos(6.2832 * (fx * x / W + fy * y / H) + ph); return s / norm; };
}
// an irregular blot: f(x, y, e) for each pixel inside an ellipse whose rim wobbles (e 0..1 from the centre)
export function blot(cx, cy, rx, ry, seed, f, wob = 0.2) {
  for (let y = -Math.ceil(ry) - 3; y <= Math.ceil(ry) + 3; y++) for (let x = -Math.ceil(rx) - 3; x <= Math.ceil(rx) + 3; x++) {
    const dx = x / rx, dy = y / ry, a = Math.atan2(dy, dx), e = Math.hypot(dx, dy) * (1 + wob * Math.sin(a * 3 + seed) + wob * 0.6 * Math.sin(a * 5 + seed * 2.3)); if (e < 1) f(cx + x, cy + y, e, x, y); }
}
// a line of pixels (Bresenham), f(x, y, k, n)
export function line(x0, y0, x1, y1, f) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, n = Math.max(dx, -dy); let e = dx + dy, k = 0;
  for (;;) { f(x0, y0, k++, n); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}
// a polygon (pixel centres), f(x, y, edge) with edge = { up, dn, lf, rt } true where that neighbour is outside
export function poly(pts, f) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.floor(Math.min(...xs)), x1 = Math.ceil(Math.max(...xs)), y0 = Math.floor(Math.min(...ys)), y1 = Math.ceil(Math.max(...ys));
  const inn = (px, py) => { let c = false; for (let k = 0, l = pts.length - 1; k < pts.length; l = k++) { const [xa, ya] = pts[k], [xb, yb] = pts[l]; if ((ya > py) !== (yb > py) && px < ((xb - xa) * (py - ya)) / (yb - ya) + xa) c = !c; } return c; };
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!inn(x + 0.5, y + 0.5)) continue; f(x, y, { up: !inn(x + 0.5, y - 0.5), dn: !inn(x + 0.5, y + 1.5), lf: !inn(x - 0.5, y + 0.5), rt: !inn(x + 1.5, y + 0.5) }); }
}
// clusters of 2..4 px (never a single pixel): CL[k] offsets
export const CL = [[[0, 0], [1, 0]], [[0, 0], [0, 1]], [[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1]], [[0, 0], [1, 0], [2, 0]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [0, 1], [1, 1]]];
export const clus = (x, y, k, f) => { for (const [i, j] of CL[k % CL.length]) f(x + i, y + j); };
// n clusters scattered in a box, each f(x, y, q) with q a per-cluster random 0..1; o.mask(x, y) where they may fall
export function scatter(x0, y0, w, h, n, seed, f, o = {}) {
  const r = rng(seed * 977 + 13);
  for (let k = 0; k < n; k++) { const x = x0 + Math.floor(r() * w), y = y0 + Math.floor(r() * h), kind = Math.floor(r() * (o.kinds ?? CL.length)), q = r();
    if (o.mask && !o.mask(x, y)) continue; clus(x, y, kind, (px, py) => f(px, py, q)); }
}

// ---- mirror glass
// a sheen glint: a thin '/' streak (the moon caught on the glass), len px up and to the right from (x, y); its middle a step brighter.
// o.w 2 doubles it into a band; o.R / o.t the ramp and the peak tone (SHEEN 2 by default); o.ok(x, y) where it may fall
export function glint(cv, x, y, len, o = {}) {
  const R = o.R ?? SHEEN, pk = o.t ?? 2;
  for (let k = 0; k < len; k++) { const u = k / Math.max(1, len - 1), t = pk - (u < 0.25 || u > 0.8 ? 1 : 0) - (len > 6 && (u < 0.1 || u > 0.92) ? 1 : 0), px = x + k, py = y - Math.round(k * (o.slope ?? 1));
    if (o.ok && !o.ok(px, py)) continue; cv.set(px, py, R, t); if ((o.w ?? 1) > 1 && u > 0.15 && u < 0.85 && (!o.ok || o.ok(px + 1, py))) cv.set(px + 1, py, R, t - 1); }
}
// foxing: a bloom of mercury gone grey, clusters thickest at its heart, a dark spot or two in the middle; f.ok(x, y) where glass is
export function fox(cv, cx, cy, r, seed, o = {}) {
  const R = o.R ?? FOX, base = o.t ?? 1, ok = o.ok ?? (() => true), rr = rng(seed * 31 + 7), n = Math.round(r * r * (o.dens ?? 1.3));
  for (let k = 0; k < n; k++) { const a = rr() * 6.2832, d = Math.pow(rr(), 0.8) * r, x = Math.round(cx + Math.cos(a) * d), y = Math.round(cy + Math.sin(a) * d * (o.sq ?? 0.8)), core = d < r * 0.4;
    clus(x, y, Math.floor(rr() * 6), (px, py) => { if (ok(px, py)) cv.set(px, py, R, base + (core && rr() < 0.5 ? 1 : 0)); }); }
  if (o.spot !== false) clus(Math.round(cx), Math.round(cy), 7, (px, py) => { if (ok(px, py)) cv.set(px, py, DP, 1); });
}
// a crack in glass from (x, y) along angle a for len px: a dark line, its lip on the light side a step up; wanders by w
export function crack(cv, x, y, a, len, seed, o = {}) {
  const r = rng(seed * 53 + 1); let px = x, py = y, ang = a; const ok = o.ok ?? (() => true), pts = [];
  for (let k = 0; k < len; k++) { const X = Math.round(px), Y = Math.round(py); if (!ok(X, Y)) break; pts.push([X, Y]); ang += (r() - 0.5) * (o.w ?? 0.35); px += Math.cos(ang); py += Math.sin(ang); }
  const lx = Math.abs(Math.sin(a)) > 0.5 ? 1 : 0, ly = lx ? 0 : -1, on = new Set(pts.map(([X, Y]) => X + ',' + Y));   // the lit side: east of a steep crack, over a flat one
  if (o.pale) {                                                                                     // in silvered glass a crack shows PALE (its broken edges catch the light), a shadow on its far side
    pts.forEach(([X, Y], k) => cv.set(X, Y, o.pale[0], o.pale[1] - (k > pts.length * 0.7 ? 0.8 : 0)));
    for (const [X, Y] of pts) if (ok(X - lx, Y - ly) && !on.has((X - lx) + ',' + (Y - ly))) cv.add(X - lx, Y - ly, -1);
    return pts; }
  for (const [X, Y] of pts) cv.set(X, Y, o.R ?? DP, o.t ?? 0);
  if (o.lip !== false) for (const [X, Y] of pts) if (ok(X + lx, Y + ly) && !on.has((X + lx) + ',' + (Y + ly))) cv.add(X + lx, Y + ly, o.lip ?? 1);
  return pts;
}
// a bevel round a box: tops and east edges lit by hi, feet and west edges sunk by lo (w px deep)
export function bevel(cv, x, y, w, h, hi = 1, lo = -1, d = 1) {
  for (let k = 0; k < d; k++) { for (let i = k; i < w - k; i++) { cv.add(x + i, y + k, hi); cv.add(x + i, y + h - 1 - k, lo); } for (let j = k + 1; j < h - 1 - k; j++) { cv.add(x + w - 1 - k, y + j, hi * 0.6); cv.add(x + k, y + j, lo * 0.6); } }
}
// a recess (a sunk panel, a niche) x, y, w, h: shadow along its top and east inside edges (what overhangs it), its west reveal
// and sill lit (they face the light)
export function recess(cv, x, y, w, h, d = 1, s = 2) {
  for (let i = 0; i < w; i++) for (let k = 0; k < s; k++) cv.add(x + i, y + k, -d * (k ? 0.5 : 1));
  for (let j = 0; j < h; j++) for (let k = 0; k < s; k++) cv.add(x + w - 1 - k, y + j, -d * (k ? 0.5 : 1));
  for (let j = s; j < h; j++) cv.add(x, y + j, d * 0.6);
  for (let i = 0; i < w - s; i++) cv.add(x + i, y + h - 1, d * 0.6);
}
// mean and p90 luma of a canvas (what review.mjs value measures)
export function lum(cv) { const v = []; const im = cv instanceof Img ? cv : cv.toImg(); for (const c of im.d) if (c >>> 24) v.push(0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255)); v.sort((a, b) => a - b); return [v.reduce((s, x) => s + x, 0) / v.length, v[Math.floor(v.length * 0.9)]]; }

// a star crack where something struck the glass at (cx, cy): n rays out to about r, ring cracks between them at two radii (a spider's
// web, never a clean wheel: rings skip, rays wander), every shard between them tilted a step lighter or darker than its neighbours,
// shards at the heart gone to the black backing (o.holes), the heart crushed pale. o.ok(x, y) where the glass is (a plate's edge
// stops it); o.R the glass ramp; o.shift: how much the shards differ
export function star(cv, cx, cy, r, seed, o = {}) {
  const ok = o.ok ?? (() => true), R = o.R ?? MIR, rr = rng(seed * 97 + 3), n = o.n ?? 6 + Math.floor(rr() * 4), a0 = rr() * 6.2832;
  const rays = []; for (let k = 0; k < n; k++) rays.push({ a: a0 + (k + (rr() - 0.5) * 0.55) * 6.2832 / n, len: r * (0.55 + rr() * 0.6) });
  rays.sort((p, q) => p.a - q.a);
  const r1 = r * (0.3 + rr() * 0.1), r2 = r * (0.62 + rr() * 0.12), sect = (a) => { let s = 0; for (let k = 0; k < n; k++) if (((a - rays[k].a) % 6.2832 + 6.2832) % 6.2832 < ((rays[(k + 1) % n].a - rays[k].a) % 6.2832 + 6.2832) % 6.2832) s = k; return s; };
  const holes = new Set(); for (let k = 0; k < n; k++) if (rr() < (o.holes ?? 0.3)) holes.add(k);
  for (let y = Math.floor(cy - r * 1.2); y <= cy + r * 1.2; y++) for (let x = Math.floor(cx - r * 1.2); x <= cx + r * 1.2; x++) { if (!ok(x, y)) continue;
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), s = sect(Math.atan2(dy, dx)), reach = Math.min(rays[s].len, rays[(s + 1) % n].len);
    if (d > reach) continue; const ring = d < r1 ? 0 : d < r2 ? 1 : 2;
    if (ring === 0 && holes.has(s) && d > 1.5 && d < r1 - 0.5) { cv.set(x, y, DP, 0); continue; }
    cv.add(x, y, Math.round((hash(s, ring, seed) - 0.5) * 2.6 * (o.shift ?? 1)) * 0.5); }
  const pale = o.pale ?? [R, R.length - 2], pts = []; for (const ray of rays) pts.push(crack(cv, Math.round(cx + Math.cos(ray.a) * 1.5), Math.round(cy + Math.sin(ray.a) * 1.5), ray.a, Math.round(ray.len), seed + pts.length * 7, { ok, w: 0.25, pale }));
  rays.forEach((ray, k) => { if (rr() < 0.35) { const p = pts[k], st = Math.abs(Math.cos(ray.a)) > 0.5; for (const [X, Y] of p.slice(2, Math.round(p.length * 0.8))) if (ok(X + (st ? 0 : 1), Y + (st ? 1 : 0))) cv.set(X + (st ? 0 : 1), Y + (st ? 1 : 0), DP, 0); } });   // a shard sprung: a pixel of dark beside the line
  for (const rad of [r1, r2]) for (let k = 0; k < n; k++) { if (rr() < 0.3) continue; const A = rays[k], B = rays[(k + 1) % n]; if (A.len < rad || B.len < rad) continue;
    line(cx + Math.cos(A.a) * rad, cy + Math.sin(A.a) * rad, cx + Math.cos(B.a) * rad, cy + Math.sin(B.a) * rad, (X, Y) => { if (ok(X, Y)) { cv.set(X, Y, pale[0], pale[1] - 0.6); if (ok(X, Y + 1)) cv.add(X, Y + 1, -1); } }); }
  clus(Math.round(cx) - 1, Math.round(cy) - 1, 7, (X, Y) => { if (ok(X, Y)) cv.set(X, Y, R, R.length - 1); });                    // the crushed heart, pale
  if (ok(Math.round(cx) + 1, Math.round(cy))) cv.set(Math.round(cx) + 1, Math.round(cy), DP, 0);
}
// the castle's back wall in 8 px courses (seen where the finish is gone): blocks 12..30 long breaking joint course to course, each
// its own tone, the top row of a block lit a little, joints dark; f(x, y) masks where it shows; R the stone, b its tone
export function courses(cv, f, seed, R = STN, b = 1.8, o = {}) {
  const S = cv.h, W = cv.w;
  for (let c = 0; c < S / 8; c++) { const y0 = c * 8 + (o.y0 ?? 0); let x = Math.floor(hash(c, 1, seed) * 20);
    const starts = []; while (x < W + 40) { starts.push(x); x += 12 + Math.floor(hash(c, x, seed + 2) * 19); }
    for (let k = 0; k + 1 < starts.length; k++) { const xa = starts[k], xb = starts[k + 1], tb = b + (hash(c, xa, seed + 5) - 0.5) * 0.9;
      for (let yy = 0; yy < 8; yy++) for (let xx = xa; xx < xb; xx++) { const X = xx % W, Y = y0 + yy; if (!f(X, Y)) continue;
        const joint = yy === 7 || xx === xb - 1; cv.set(X, Y, R, joint ? b - 1.4 : tb + (yy === 0 ? 0.6 : 0) + (xx === xb - 2 ? 0.3 : 0)); } } }
}
