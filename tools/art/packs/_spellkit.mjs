// Shared painting kit for the spell effects (tools/art/packs/spells.mjs). Everything is placed on the pixel grid in the
// master ramps; nothing is turned, scaled, blended or see-through. What it holds:
//   Heat      a float field: strokes with a swelling width (brush), licks of flame, blobs, rings; banded into a ramp hard
//   strip     a ribbon laid along a path, coloured by how far along and how far across it is (wind, halos, smears, rings)
//   puff      one lump of smoke or cloud, lit from the upper left, that dies by a hole eating it from its dark side: the
//             last of it is the lit crescent. burnPuff: a lump of a fireball, lit from the fire's own heart
//   crystal   a prism of ice: a lit face, a ridge, a dark face, a cut tip, a pale thread inside
//   liquid    drops that run together (metaballs) with a shaded side and a wet glint: blood
//   zig, fork, wire   lightning: a jagged path, its forks, and the hard-edged stroke of it
//   star, ray   points of light with concave sides and beams with straight edges: holy light
//   facets, block, slabs   stone lit from the upper left
//   steps, erode   how a mark leaves the floor: in clusters, never a checker
import { Img, clamp, lerp, hash, rad, fbm, vnoise } from '../px.mjs';
import { ENV as E, HERO as H, ZOMBIE as Z, GORE, INK } from '../palette.mjs';
import { SPELLS } from '../../../src/spells.js';
export { E, H, Z, GORE, INK, Img, clamp, lerp, hash, rad, fbm, vnoise, SPELLS };

// ---------------------------------------------------------------- ramps (all master colours), dark -> light
export const R = {
  fire: E.flame,                                                             // red, orange, yellow, pale, white
  coal: [E.carpet[0], E.carpet[1], E.flame[0], E.flame[1], E.flame[2], E.flame[3]],
  ball: [E.carpet[0], E.carpet[1], E.flame[0], E.flame[1], E.flame[2], E.flame[3], E.flame[4], E.flame[5]],   // a fireball's lumps
  char: [E.sky[0], INK, E.earth[1], E.earth[2]],
  smoke: [E.sky[1], E.stone[2], E.stone[3], E.stone[4], E.stone[5]],
  soot: [E.earth[1], E.earth[2], E.earth[3], E.earth[4], E.earth[5]],         // smoke with the fire's warmth still in it
  ice: E.ice,                                                                 // sea-blue cores to moon-teal faces
  frost: [E.ice[3], E.ice[4], E.ice[5], E.ice[6], H.steel[4]],
  storm: [E.glass[1], E.glass[2], H.smear[0], H.smear[1], H.smear[2], H.smear[3]],
  sky: [E.sky[1], E.sky[2], E.cloud[1], E.cloud[2], E.cloud[3], E.cloud[4], E.cloud[5]],
  holy: [E.gold[1], E.gold[2], E.gold[3], E.gold[4], E.gold[5], E.moon[3]],
  moon: [E.cloud[4], E.moon[0], E.moon[1], E.moon[2], E.moon[3]],
  dark: [E.sky[0], INK, E.glassV[0], E.glassV[1], E.glassV[2], E.glassV[3], E.glassV[4]],
  blood: GORE.blood,
  wind: [E.verdigris[0], H.verdigris[0], H.verdigris[1], H.verdigris[2], E.ice[6], E.moon[3]],
  stone: E.hall,
  dirt: Z.dirt,
  dust: [Z.dirt[1], Z.dirt[2], Z.dirt[3], Z.dirt[4], Z.gambeson[2], Z.gambeson[3]],
};
export const L = [-0.6, -0.8];                                                     // the one light: upper left
export const TAU = Math.PI * 2;
const fn = (v) => (typeof v === 'function' ? v : () => v);
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// a smooth path through points (Catmull-Rom), as a function of 0..1
export const curve = (pts) => (u) => {
  const n = pts.length - 1, f = clamp(u) * n, i = Math.min(n - 1, Math.floor(f)), t = f - i, p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)];
  const c = (k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t);
  return [c(0), c(1)];
};
const lengthOf = (P) => { let l = 0, a = P(0); for (let i = 1; i <= 24; i++) { const b = P(i / 24); l += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b; } return l; };
// a looping noise: frame t of 0..1 cross-fades two scrolls so the last frame runs into the first
export const loopN = (x, y, t, sx, sy, s, oct = 3) => lerp(fbm(x + sx * t, y + sy * t, s, oct), fbm(x + sx * (t - 1), y + sy * (t - 1), s, oct), t);

// ---------------------------------------------------------------- heat fields
// A float field painted by stamping shapes (max), then banded through a ramp: v <= the first cut is empty.
export class Heat {
  constructor(w, h) { this.w = w; this.h = h; this.v = new Float32Array(w * h); }
  get(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.v[y * this.w + x] : 0; }
  each(f, x0 = 0, y0 = 0, x1 = this.w - 1, y1 = this.h - 1) {
    for (let y = Math.max(0, y0 | 0); y <= Math.min(this.h - 1, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x <= Math.min(this.w - 1, x1 | 0); x++) { const i = y * this.w + x, r = f(x + 0.5, y + 0.5, this.v[i]); if (r !== undefined) this.v[i] = r; }
    return this;
  }
  stamp(f, x0, y0, x1, y1) { return this.each((x, y, o) => { const v = f(x, y); return v > o ? v : o; }, Math.floor(x0), Math.floor(y0), Math.ceil(x1), Math.ceil(y1)); }
  blob(cx, cy, rx, ry, peak = 1, pw = 1) { return this.stamp((x, y) => { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); return d >= 1 ? 0 : peak * Math.pow(1 - d, pw); }, cx - rx, cy - ry, cx + rx, cy + ry); }
  // a stroke along a path (points or a function of 0..1): half width w(u), heat peak(u). o.p: how flat its middle is
  // (1 a cone, 2 a round back); o.off: the hot line pushed off the middle (-1..1, to the left of the way it runs)
  brush(path, w, peak = 1, o = {}) {
    const P = typeof path === 'function' ? path : curve(path), W = fn(w), K = fn(peak), n = Math.max(3, Math.ceil(lengthOf(P) * 1.7)), p = o.p ?? 1.6, off = o.off || 0;
    for (let i = 0; i <= n; i++) {
      const u = i / n, r = W(u), k = K(u); if (r < 0.25 || k <= 0) continue; const [x, y] = P(u); let hx = x, hy = y;
      if (off) { const a = P(Math.max(0, u - 0.02)), b = P(Math.min(1, u + 0.02)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; hx += ((b[1] - a[1]) / l) * off * r; hy -= ((b[0] - a[0]) / l) * off * r; }
      this.stamp((px, py) => { const d = Math.hypot(px - x, py - y) / r; if (d >= 1) return 0; if (!off) return k * (1 - Math.pow(d, p)); const e = Math.hypot(px - hx, py - hy) / (r * (1 + Math.abs(off))); return k * Math.min(1 - Math.pow(d, 4), Math.max(0.02, 1 - e)); }, x - r, y - r, x + r, y + r);
    }
    return this;
  }
  capsule(ax, ay, bx, by, ra, rb, peak = 1, p = 1) { return this.brush((u) => [lerp(ax, bx, u), lerp(ay, by, u)], (u) => lerp(ra, rb, u), peak, { p }); }
  ring(cx, cy, rx, ry, th, peak = 1, keep = null) {
    return this.stamp((x, y) => { const a = Math.atan2((y - cy) / ry, (x - cx) / rx), d = Math.hypot((x - cx) / rx, (y - cy) / ry), k = (Math.abs(d - 1) * Math.min(rx, ry)) / th; if (k >= 1 || (keep && !keep(a))) return 0; return peak * (1 - k); }, cx - rx - th * 2, cy - ry - th * 2, cx + rx + th * 2, cy + ry + th * 2);
  }
  // a lick of flame rooted at (x, y), leaning toward `ang` degrees (-90 is up): half width w at its belly, `len` long,
  // its point whipping as it goes; t (0..1) loops, s its own seed. o: curl (how far the point bends over), peak, whip
  lick(x, y, ang, w, len, t, s, o = {}) {
    const a = rad(ang), ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, curl = o.curl ?? 0, whip = o.whip ?? 0.7, pk = o.peak ?? 1;
    const P = (u) => { const side = Math.sin((u * 1.15 - t) * TAU + s * 2.4) * w * whip * u + curl * w * 2.2 * u * u; return [x + ux * len * u + nx * side, y + uy * len * u + ny * side]; };
    return this.brush(P, (u) => w * (u < 0.24 ? 0.62 + 0.38 * Math.sin((u / 0.24) * Math.PI / 2) : Math.pow(1 - (u - 0.24) / 0.76, 0.85)), (u) => pk * (1.12 - 0.62 * u), { p: o.p ?? 1.5 });
  }
  mul(f) { return this.each((x, y, o) => o * f(x, y)); }
  sub(f) { return this.each((x, y, o) => (o > 0 ? o - f(x, y) : o)); }
  // holes that open and run together as `amt` climbs from 0 to 1, in clumps `s` px across, stretched down by sy
  eat(amt, seed, s = 6, sy = 1) { return this.sub((x, y) => { const n = fbm(x / s, y / (s * sy), seed, 2); return n < 0.22 + amt * 0.5 ? 9 : amt * 0.35; }); }
  img(ramp, cuts = null) {
    const n = ramp.length, cs = cuts || ramp.map((_, i) => 0.04 + (i * 0.92) / n), img = new Img(this.w, this.h);
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { const v = this.v[y * this.w + x]; let k = -1; for (let i = 0; i < n; i++) if (v > cs[i]) k = i; if (k >= 0) img.px(x, y, ramp[k]); }
    return img;
  }
  // as a solid under the one light: its slopes toward the upper left are the bright ones. k: how steep it stands
  solid(ramp, k = 14, amb = 0.38, cutoff = 0.02) {
    const img = new Img(this.w, this.h), top = ramp.length - 1;
    return img.fill(0, 0, this.w - 1, this.h - 1, (x, y) => {
      const v = this.get(x, y); if (v <= cutoff) return 0;
      const gx = (this.get(x + 1, y) - this.get(x - 1, y)) * k, gy = (this.get(x, y + 1) - this.get(x, y - 1)) * k, s = (gx * 0.6 + gy * 0.75 + 0.45) / Math.hypot(gx, gy, 1);
      return ramp[clamp(Math.floor((s * 0.62 + amb) * (top + 1)), 0, top)];
    });
  }
}
export const heat = (w, h) => new Heat(w, h);
export const FIRE_CUTS = [0.05, 0.2, 0.38, 0.58, 0.8, 0.97];
export const fireImg = (hf, cuts = FIRE_CUTS) => clean(hf.img(R.fire, cuts));

// ---------------------------------------------------------------- finishing passes
// No single-pixel noise: a pixel with no neighbour of its own colour takes the colour most of its neighbours have, and
// a clump under `min` pixels standing alone is dropped (min 0: none are).
export function clean(img, min = 3) {
  const w = img.w, h = img.h;
  for (let pass = 0; pass < 2; pass++) { const src = Img.from(img);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const c = src.get(x, y); if (!(c >>> 24)) continue; let same = 0; const tally = new Map();
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const o = src.get(x + i, y + j); if (!(o >>> 24)) continue; if (o === c) same++; else tally.set(o, (tally.get(o) || 0) + 1); }
      if (same || !tally.size) continue; let best = 0, bc = 0; for (const [k, v] of tally) if (v > best) { best = v; bc = k; } img.px(x, y, bc);
    } }
  if (min > 1) dropSmall(img, min);
  return img;
}
export function dropSmall(img, min) {
  const w = img.w, h = img.h, seen = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) { if (seen[i] || !(img.d[i] >>> 24)) continue; const st = [i], all = [i]; seen[i] = 1;
    while (st.length) { const k = st.pop(), x = k % w, y = (k / w) | 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (!seen[j] && img.d[j] >>> 24) { seen[j] = 1; st.push(j); all.push(j); } } }
    if (all.length < min) for (const k of all) img.d[k] = 0; }
  return img;
}
// a selective outline: `dark` outside, but on the lit (upper left) side the outline takes `lit` (a tinted dark)
export function outline(img, dark = INK, lit = null) {
  const src = Img.from(img), A = (x, y) => src.a(x, y);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) {
    if (A(x, y)) continue; const r = A(x + 1, y), d = A(x, y + 1), l = A(x - 1, y), u = A(x, y - 1); if (!(r || d || l || u)) continue;
    img.px(x, y, lit && (r || d) && !(l || u) ? lit : dark);
  }
  return img;
}
export const pad = (w, h) => new Img(w, h);
// a bright edge along a lit outline: pixels inside the shape whose upper-left neighbour is empty
export function rim(img, col, test = null) {
  const src = Img.from(img);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (src.a(x, y) && (!src.a(x - 1, y) || !src.a(x, y - 1)) && (!test || test(x, y))) img.px(x, y, col);
  return img;
}
// holes of 3 px and more eaten out of a picture, `amt` 0..1; s: how big the clumps are
export function erode(img, amt, seed, s = 5, sy = 1, bias = null) { const o = Img.from(img); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (o.a(x, y) && fbm(x / s, y / (s * sy), seed, 2) < 0.2 + amt * 0.62 + (bias ? bias(x, y) : 0)) o.px(x, y, 0); return dropSmall(o, 4); }
// a mark on the floor leaving it: whole, then broken into clumps, then the last of them (`dim` maps each colour a step down)
export function steps(img, seed = 7, dim = null) { const d = (i) => { const o = Img.from(i); if (dim) o.recolor((c) => dim.get(c) ?? c); return o; }; return [img, erode(img, 0.42, seed, 3.4, 0.5), erode(d(img), 0.62, seed, 3.4, 0.5)]; }

// ---------------------------------------------------------------- strips: a ribbon along a path
// path(u) -> [x, y]; w(u): half width; col(u, s, x, y): the colour at `u` along and `s` (-1..1) across (s < 0 is the left
// of the way it runs), or 0. keep(u): leave out what is false.
export function strip(img, path, w, col, o = {}) {
  const P = typeof path === 'function' ? path : curve(path), W = fn(w), n = Math.ceil(lengthOf(P) * (o.fine || 2)), e = 1 / Math.max(8, n);
  for (let i = 0; i <= n; i++) {
    const u = i / n; if (o.keep && !o.keep(u)) continue; const r = W(u); if (r <= 0.2) continue;
    const [x, y] = P(u), a = P(Math.max(0, u - e)), b = P(Math.min(1, u + e)), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l, m = Math.max(1, Math.ceil(r * 2.6));
    for (let k = 0; k <= m; k++) { const s = (k / m) * 2 - 1, X = Math.floor(x + nx * -s * r), Y = Math.floor(y + ny * -s * r), c = col(u, s, X, Y); if (c) img.px(X, Y, c); }
  }
  return img;
}
// an ellipse as a path for a strip (it starts at a0 degrees and goes `span` round, clockwise on the screen)
export const oval = (cx, cy, rx, ry, a0 = 0, span = 360) => (u) => { const a = rad(a0 + span * u); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };

// ---------------------------------------------------------------- lumps of smoke, cloud, dust and fire
// one lump at (cx, cy), radius r, lit from the upper left; ramp dark -> light (4 or 5 tones). die 0..1: a hole opens on
// its dark side and eats it until only the lit crescent is left. o.sq: how flat it is; o.seed: its own outline
export function puff(img, cx, cy, r, ramp, o = {}) {
  const sq = o.sq ?? 0.9, sd = o.seed ?? 1, die = o.die || 0, n = ramp.length, wob = o.wob ?? 0.16, hx = cx + r * 0.42, hy = cy + r * 0.5 * sq, hr = die * r * 1.62;
  return img.fill(Math.floor(cx - r * 1.3), Math.floor(cy - r * 1.3), Math.ceil(cx + r * 1.3), Math.ceil(cy + r * 1.3), (x, y) => {
    const dx = x + 0.5 - cx, dy = (y + 0.5 - cy) / sq, a = Math.atan2(dy, dx), R0 = r * (1 + wob * Math.sin(a * 3 + sd * 1.7) * 0.5 + wob * Math.sin(a * 5 + sd * 4.1) * 0.5), d = Math.hypot(dx, dy) / R0; if (d > 1) return 0;
    if (die && Math.hypot(x + 0.5 - hx, (y + 0.5 - hy) / sq) < hr * (0.86 + 0.28 * vnoise(x / 3.2, y / 3.2, sd + 9))) return 0;
    const lit = (-dx * 0.52 - dy * 0.68) / R0 + Math.sqrt(1 - d * d) * 0.5 + (o.top || 0) + (o.fall ? o.fall(x, y) : 0);   // a ball: its shade runs round it, not across it
    return ramp[lit > 0.84 ? n - 1 : lit > 0.52 ? n - 2 : lit > 0.02 ? Math.max(0, n - 3) : d > 0.93 ? 0 : Math.max(0, n - 4)];
  });
}
// a lump of a fireball: its own heart hot, its far side dark, the side toward (fx, fy) (the fire's middle) the bright one.
// hot 0..1.4: how much fire is still in it; ramp dark -> light
export function burnPuff(img, cx, cy, r, hot, fx, fy, o = {}) {
  const ramp = o.ramp || R.ball, n = ramp.length, sd = o.seed ?? 1, sq = o.sq ?? 0.92, fl = Math.hypot(fx - cx, fy - cy) || 1, tx = (fx - cx) / fl, ty = (fy - cy) / fl, far = clamp(fl / (r * 1.2)), die = o.die || 0;
  return img.fill(Math.floor(cx - r * 1.3), Math.floor(cy - r * 1.3), Math.ceil(cx + r * 1.3), Math.ceil(cy + r * 1.3), (x, y) => {
    const dx = x + 0.5 - cx, dy = (y + 0.5 - cy) / sq, a = Math.atan2(dy, dx), R0 = r * (1 + 0.09 * Math.sin(a * 3 + sd * 1.7) + 0.08 * Math.sin(a * 5 + sd * 4.1)), d = Math.hypot(dx, dy) / R0; if (d > 1) return 0;
    if (die && fbm(x / 6, y / 6, sd + 3, 2) < 0.16 + die * 0.55) return 0;
    const v = hot * (0.98 - 0.42 * d * d) + ((dx * tx + dy * ty) / R0) * 0.3 * far - (d > 0.84 ? 0.16 : 0);
    return ramp[clamp(Math.floor(v * n), 0, n - 1)];
  });
}

// ---------------------------------------------------------------- ice
// a crystal from base a to point b, half width w: the face toward the light bright, a ridge down it, the far face dark, the
// tip cut in a paler step, a thread of light inside. o.lo: leave the darkest `lo` tones out; o.sh: where the shoulder is
export function crystal(img, ax, ay, bx, by, w, o = {}) {
  const ramp = o.ramp || R.ice, dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = -uy, ny = ux, sh = o.sh ?? 0.62, side = nx * L[0] + ny * L[1] > 0 ? 1 : -1, m = Math.ceil(w + 2), foot = o.foot ?? 0.6, top = ramp.length - 1, lo = o.lo ?? 1;
  return img.fill(Math.floor(Math.min(ax, bx) - m), Math.floor(Math.min(ay, by) - m), Math.ceil(Math.max(ax, bx) + m), Math.ceil(Math.max(ay, by) + m), (x, y) => {
    const px = x + 0.5 - ax, py = y + 0.5 - ay, u = (px * ux + py * uy) / l, v = (px * nx + py * ny) * side; if (u < 0 || u > 1) return 0;
    const h = w * (u < sh ? lerp(foot, 1, u / sh) : (1 - u) / (1 - sh)); if (Math.abs(v) > Math.max(0.45, h)) return 0;
    const s = v / Math.max(0.6, h), tip = u > sh + Math.abs(s) * 0.12 ? 1 : 0; let k;
    if (w < 1.6) k = s > 0 ? top : top - 2; else if (s > 0.72) k = top; else if (s > 0.12) k = top - 1; else if (s > -0.08) k = top; else if (s > -0.6) k = top - 3; else k = top - 4;
    if (!o.plain && w >= 3 && s > 0.12 && s < 0.72 && ((u * l + s * w * 0.9) % 13) < 2) k = top;                          // light caught inside
    if (!o.plain && w >= 3 && s < -0.08 && ((u * l - s * w * 1.4) % 15) < 2) k = top - 2;
    return ramp[clamp(k + (tip && s < 0.72 && w >= 2 ? 1 : 0) + (o.up || 0), lo, top)];
  });
}
// a splinter of ice tumbling: one of eight ways it can lie (k), about (cx, cy), `r` its half length
export function splinter(img, cx, cy, r, k, o = {}) { const a = rad(k * 22.5 + (o.a || 0)), c = Math.cos(a), s = Math.sin(a), w = r * (o.w ?? 0.42); return facets(img, [[cx - c * r, cy - s * r], [cx - s * w * 1.1, cy + c * w * 1.1], [cx + c * r * 0.9, cy + s * r * 0.9], [cx + s * w, cy - c * w]], [cx + L[0] * w * 0.3, cy + L[1] * w * 0.3], o.ramp || [E.ice[2], E.ice[3], E.ice[4], E.ice[5], E.ice[6]]); }

// ---------------------------------------------------------------- solids: faceted polygons lit from the upper left
export function facets(img, pts, apex, ramp, o = {}) {
  const n = pts.length, k = ramp.length; img.poly(pts, ramp[k >> 1]);
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n], ex = b[0] - a[0], ey = b[1] - a[1], l = Math.hypot(ex, ey) || 1; let nx = ey / l, ny = -ex / l; const mx = (a[0] + b[0]) / 2 - apex[0], my = (a[1] + b[1]) / 2 - apex[1]; if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny; }
    const lit = nx * L[0] + ny * L[1], idx = clamp(Math.round(((lit + 1) / 2) * (k - 1) * (o.gain || 1) + (o.bias || 0)), 0, k - 1); img.poly([apex, a, b], ramp[idx]);
  }
  return img;
}
// a jagged rock outline about (cx, cy): n corners, radius r, roughness j, turned by `turn` degrees
export const rockPts = (cx, cy, r, n, j, seed, turn = 0, sy = 1) => Array.from({ length: n }, (_, i) => { const a = rad(turn) + (i / n) * TAU, rr = r * (1 - j + j * 2 * hash(i, seed, 11)); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * sy]; });

// ---------------------------------------------------------------- blood: drops that run together
// balls: [x, y, r] or [x, y, r, stretch, angle]; strands are given as many small balls. Shaded round, a wet glint on each
// ball bigger than `gl`. ramp dark -> light (GORE.blood by default)
export function liquid(img, balls, o = {}) {
  const ramp = o.ramp || R.blood, w = img.w, h = img.h, f = new Float32Array(w * h), th = o.th ?? 1;
  for (const [bx, by, r, st = 1, an = 0] of balls) { const c = Math.cos(an), s = Math.sin(an), m = r * 3.2 * st; for (let y = Math.max(0, Math.floor(by - m)); y <= Math.min(h - 1, Math.ceil(by + m)); y++) for (let x = Math.max(0, Math.floor(bx - m)); x <= Math.min(w - 1, Math.ceil(bx + m)); x++) { const dx = x + 0.5 - bx, dy = y + 0.5 - by, u = (dx * c + dy * s) / st, v = -dx * s + dy * c, d2 = (u * u + v * v) / (r * r); f[y * w + x] += 1 / Math.max(0.04, d2 * d2); } }
  const H0 = (x, y) => { if (x < 0 || y < 0 || x >= w || y >= h) return 0; const v = f[y * w + x]; return v < th ? 0 : Math.sqrt(1 - Math.pow(th / v, 0.5)) + 0.25; };
  img.fill(0, 0, w - 1, h - 1, (x, y) => {
    const v = H0(x, y); if (!v) return 0; const gx = H0(x + 1, y) - H0(x - 1, y), gy = H0(x, y + 1) - H0(x, y - 1), s = gx * 0.62 + gy * 0.78;
    return ramp[s > 0.3 ? 3 : s > -0.12 ? 2 : s > -0.7 ? 2 - (v < 0.9 ? 1 : 0) : 1];
  });
  if (o.gl !== 0) for (const [bx, by, r] of balls) if (r >= (o.gl ?? 2.4)) { const g = Math.max(1, Math.round(r * 0.26)), X = Math.floor(bx - r * 0.42), Y = Math.floor(by - r * 0.46); if (!img.a(X, Y)) continue; img.rect(X, Y, g + 1, g, ramp[4]); if (r > 5) { img.rect(X, Y, Math.max(1, g - 1), Math.max(1, g - 1), E.moon[3]); img.rect(X - 1, Y + g + 1, 1, Math.max(1, g), ramp[4]); } }
  return img;
}
export const strand = (ax, ay, bx, by, ra, rb, n, sag = 0) => Array.from({ length: n }, (_, i) => { const u = (i + 0.5) / n; return [lerp(ax, bx, u), lerp(ay, by, u) + Math.sin(u * Math.PI) * sag, lerp(ra, rb, u)]; });
// a drop flying toward angle a (radians): a round head and a tail behind it
export const drop = (x, y, r, a, len) => [[x, y, r], ...Array.from({ length: Math.max(2, Math.round(len / 1.6)) }, (_, i, ) => { const u = (i + 1) / Math.max(2, Math.round(len / 1.6)); return [x - Math.cos(a) * len * u, y - Math.sin(a) * len * u, r * (1 - u * 0.8)]; })];

// ---------------------------------------------------------------- lightning
export function zig(ax, ay, bx, by, n, amp, seed) {
  const pts = [[ax, ay]], nx = -(by - ay), ny = bx - ax, l = Math.hypot(nx, ny) || 1;
  for (let i = 1; i < n; i++) { const t = i / n + (hash(i, seed, 6) - 0.5) * 0.5 / n, o = (hash(i, seed, 5) * 0.7 + 0.3) * (i & 1 ? 1 : -1) * (hash(i, seed, 8) > 0.2 ? 1 : -0.4) * amp; pts.push([lerp(ax, bx, t) + (nx / l) * o, lerp(ay, by, t) + (ny / l) * o]); }
  pts.push([bx, by]); return pts;
}
// the stroke of a bolt along its corners: `w` its core's width at the root and `w1` at the point; three hard tones: a deep
// edge, a pale flank on the lit side, a white core. cols: [edge, flank, core]
export const BOLT = { storm: [H.smear[0], H.smear[1], H.smear[3]], deep: [E.glass[2], H.smear[0], H.smear[2]], faint: [E.glass[1], E.glass[2], H.smear[0]], holy: [E.gold[2], E.gold[4], E.moon[3]] };
export function wire(img, pts, w = 2, w1 = w, cols = BOLT.storm, edge = 1) {
  const n = pts.length - 1, T = []; let L0 = 0; for (let i = 0; i < n; i++) L0 += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  let at = 0; for (let i = 0; i < n; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], l = Math.hypot(x1 - x0, y1 - y0), m = Math.max(1, Math.ceil(l)); for (let k = 0; k <= m; k++) T.push([x0 + ((x1 - x0) * k) / m, y0 + ((y1 - y0) * k) / m, lerp(w, w1, (at + (l * k) / m) / (L0 || 1)) + (k < 2 && i ? 0.5 : 0)]); at += l; }
  const dab = (x, y, r, c) => { const s = Math.max(1, Math.round(r)), o = (s - 1) / 2; img.rect(Math.round(x - o), Math.round(y - o), s, s, c); };
  if (edge) for (const [x, y, r] of T) dab(x, y, r + edge * 2, cols[0]); for (const [x, y, r] of T) dab(x + 0.6, y + 0.6, r + 1, cols[1]); for (const [x, y, r] of T) if (r >= 0.8) dab(x, y, r, cols[2]);
  return img;
}
// a bolt with forks that leave it at its corners, each shorter and thinner
export function fork(img, ax, ay, bx, by, o = {}) {
  const len = Math.hypot(bx - ax, by - ay), n = o.n || Math.max(3, Math.round(len / 9)), sd = o.seed || 1, pts = zig(ax, ay, bx, by, n, o.amp ?? Math.min(9, len * 0.16), sd), a0 = Math.atan2(by - ay, bx - ax);
  if ((o.forks ?? 2) > 0) for (let k = 0; k < (o.forks ?? 2); k++) { const i = 1 + Math.floor(hash(k, sd, 31) * (n - 1)), sg = hash(k, sd, 32) > 0.5 ? 1 : -1, a = a0 + sg * (0.5 + 0.6 * hash(k, sd, 33)), l = len * (o.fl ?? 0.34) * (0.6 + 0.7 * hash(k, sd, 34)); fork(img, pts[i][0], pts[i][1], pts[i][0] + Math.cos(a) * l, pts[i][1] + Math.sin(a) * l, { w: (o.w ?? 2) - 1, w1: 0.6, seed: sd * 7 + k + 3, forks: (o.w ?? 2) > 2 ? 1 : 0, cols: o.fcols || o.cols, edge: o.edge }); }
  return wire(img, pts, o.w ?? 2, o.w1 ?? 1, o.cols || BOLT.storm, o.edge ?? 1);
}

// ---------------------------------------------------------------- light
// a point of light with n concave rays; radii r (the long rays) and r2 (every other), turned by `deg`; bands of the ramp
// from its edge in. sharp: how hollow its sides are (0.5 thin rays, 1 a plain diamond)
export function star(img, cx, cy, r, r2, n, deg, ramp, o = {}) {
  const p = o.sharp ?? 0.55, k = ramp.length, M = Math.max(r, r2) + 1, seg = TAU / n;
  return img.fill(Math.floor(cx - M), Math.floor(cy - M), Math.ceil(cx + M), Math.ceil(cy + M), (x, y) => {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); let a = (Math.atan2(dy, dx) - rad(deg)) / seg; a = ((a % n) + n) % n; const i = Math.round(a) % n, f = Math.abs(a - Math.round(a)) * seg, rr = i & 1 ? r2 : r;
    const px = Math.cos(f) * d / rr, py = Math.sin(f) * d / (rr * (o.wide ?? 0.62)), v = 1 - (Math.pow(px, p) + Math.pow(py, p)); if (v <= 0) return 0; return ramp[clamp(Math.floor(v * k * (o.gain ?? 1.7)), 0, k - 1)];
  });
}
// a beam from (x, y) toward `deg`: half widths w0 -> w1 over `len`, hard edged; cols from its edge to its heart
export function ray(img, x, y, deg, r0, r1, w0, w1, cols) { const c = Math.cos(rad(deg)), s = Math.sin(rad(deg)), n = cols.length; for (let k = 0; k < n; k++) { const f = 1 - k / n, l = lerp(r0, r1, 1 - k * 0.12), a = [x + c * r0, y + s * r0], b = [x + c * l, y + s * l]; img.poly([[a[0] - s * w0 * f, a[1] + c * w0 * f], [a[0] + s * w0 * f, a[1] - c * w0 * f], [b[0] + s * w1 * f, b[1] - c * w1 * f], [b[0] - s * w1 * f, b[1] + c * w1 * f]], cols[k]); } return img; }

export const seedOf = (id) => [...id].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) & 0xffff, 7);
// add a frame and the two that follow it (part + 'G', part + 'H'): the same thing cooler and breaking up, painted by the
// painter itself from k = 1 (whole), 0.62 and 0.34
export function withEcho(add, part, paint, ox, oy) { add(part, paint(1, 0), ox, oy); add(part + 'G', paint(0.62, 1), ox, oy); add(part + 'H', paint(0.34, 2), ox, oy); }
// what a solid thing leaves in the air behind it: streaks along the way it flies (never a checker of its shape)
export function streaks(w, h, n, x0, x1, cy, spread, cols, seed, vert = false) {
  const img = new Img(w, h); for (let k = 0; k < n; k++) { const v = cy + ((k + 0.5) / n - 0.5) * 2 * spread, a = lerp(x0, x1, hash(k, seed, 1) * 0.55), b = lerp(a, x1, 0.4 + 0.5 * hash(k, seed, 2)), th = k % 3 === 1 ? 2 : 1, c = cols[k % cols.length]; for (let q = Math.round(a); q <= Math.round(b); q++) for (let j = 0; j < th; j++) { const V = Math.round(v) + j; if (vert) img.px(V, q, c); else img.px(q, V, c); } }
  return img;
}
