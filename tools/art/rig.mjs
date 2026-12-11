// Pixel rig: characters are posed as skeletons and rasterised straight onto the pixel grid, part by part,
// with banded ramp shading from one fixed light, separation lines between overlapping parts and a
// selective outer outline. Nothing is rotated or scaled as a bitmap, so every frame stays crisp.
import { Img, C, clamp, lerp, pick, hash } from './px.mjs';

export const LIGHT = (() => { const v = [0.48, -0.62, 0.62], l = Math.hypot(...v); return v.map((c) => c / l); })();
export const OUTLINE = C('#140d1f');

export const dir = (deg) => { const a = (deg * Math.PI) / 180; return [Math.sin(a), Math.cos(a)]; }; // 0 = down, + = forward (x+)
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
export const vlerp = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const len = (v) => Math.hypot(v[0], v[1]);
export const ang = (a, b) => (Math.atan2(b[0] - a[0], b[1] - a[1]) * 180) / Math.PI; // matches dir()

// two-bone IK: returns the middle joint. side = +1 bends towards x+, -1 towards x-
export function ik2(root, target, l1, l2, side = 1) {
  let dx = target[0] - root[0], dy = target[1] - root[1], d = Math.hypot(dx, dy);
  const dmax = l1 + l2 - 0.01, dmin = Math.abs(l1 - l2) + 0.01;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; } else if (d < dmin) { const k = dmin / (d || 1); dx = (dx || 0.01) * k; dy *= k; d = dmin; }
  const a = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), base = Math.atan2(dy, dx);
  const j1 = [root[0] + l1 * Math.cos(base + a), root[1] + l1 * Math.sin(base + a)], j2 = [root[0] + l1 * Math.cos(base - a), root[1] + l1 * Math.sin(base - a)];
  const mid = (side > 0 ? j1[0] > j2[0] : j1[0] < j2[0]) ? j1 : j2;
  return { mid, end: [root[0] + dx, root[1] + dy] };
}

// ---- shaders: (s, u, x, y, nx, ny) -> colour.  s in [-1,1] across the strip, u = distance along it in px
export const cyl = (R, o = {}) => (s, u, x, y, nx, ny) => {
  const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.92);
  let v = (nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2];
  v = (v + 0.34) / 1.3 + (o.bias || 0);
  return pick(R, v, x, y, o.dither || 0);
};
// cloth: cylinder light plus soft folds running along the strip
export const cloth = (R, o = {}) => (s, u, x, y, nx, ny) => {
  const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9);
  let v = ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3;
  v += Math.sin(s * (o.folds || 2.2) * Math.PI + (o.phase || 0) + u * (o.twist || 0.1)) * (o.depth || 0.2) + (o.bias || 0);
  return pick(R, v, x, y, o.dither || 0);
};
export const flat = (c) => () => c;

// ribbon: polyline with per-node widths, round caps unless o.flat. shade as above.
export function ribbon(L, pts, widths, shade, o = {}) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; const wm = Math.max(...widths) / 2 + 1;
  for (const p of pts) { x0 = Math.min(x0, p[0] - wm); y0 = Math.min(y0, p[1] - wm); x1 = Math.max(x1, p[0] + wm); y1 = Math.max(y1, p[1] + wm); }
  const segs = []; let acc = 0;
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 0.001; segs.push({ a, dx, dy, l, l2: l * l, w0: widths[i], w1: widths[i + 1], u0: acc, nx: -dy / l, ny: dx / l }); acc += l; }
  for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
    const px = x + 0.5, py = y + 0.5; let best = null, bm = Infinity;
    for (let i = 0; i < segs.length; i++) {
      const g = segs[i]; let t = ((px - g.a[0]) * g.dx + (py - g.a[1]) * g.dy) / g.l2;
      const first = i === 0, last = i === segs.length - 1;
      if (o.flat && ((first && t < 0) || (last && t > 1))) continue;
      t = clamp(t); const qx = g.a[0] + g.dx * t, qy = g.a[1] + g.dy * t, ex = px - qx, ey = py - qy, d = Math.hypot(ex, ey), r = lerp(g.w0, g.w1, t) / 2;
      if (d > r) continue; const m = d / r; if (m < bm) { bm = m; const side = ex * g.nx + ey * g.ny >= 0 ? 1 : -1; best = [side * m, g.u0 + t * g.l, g.nx, g.ny]; }
    }
    if (best) { const c = shade(best[0], best[1], x, y, best[2], best[3]); if (c) L.px(x, y, c); }
  }
}
export const limb = (L, a, b, w0, w1, shade, o) => ribbon(L, [a, b], [w0, w1], shade, o);

// A frame under construction. Coordinates are world space: x right, y down, feet on y = 0.
export class Frame {
  constructor(w = 160, h = 128, ox = 64, oy = 112) { this.w = w; this.h = h; this.ox = ox; this.oy = oy; this.img = new Img(w, h); this.anchors = {}; }
  layer() { return new Img(this.w, this.h); }
  P(p) { return [p[0] + this.ox, p[1] + this.oy]; }
  // draw one body part on its own layer, then lay it over what is already there with a separation line
  part(draw, o = {}) {
    const L = this.layer(); draw(L, (p) => this.P(p));
    const sep = o.sep;
    if (sep) {
      const w = this.w, h = this.h, A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? L.d[y * w + x] >>> 24 : 0);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        if (A(x, y) || !(this.img.d[y * w + x] >>> 24)) continue;
        // by default only on the shadow side (below / behind) so lines stay light where the light falls
        const hit = o.sepAll ? A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1) : A(x + 1, y) || A(x, y - 1);
        if (hit) this.img.d[y * w + x] = sep;
      }
    }
    this.img.blit(L, 0, 0);
    return this;
  }
  under(draw) { const L = this.layer(); draw(L, (p) => this.P(p)); this.img.blit(L, 0, 0, { under: true }); return this; }
  // outer outline; pixels on the lit edge (top / front) take a tinted dark of what they border instead of flat ink
  finish(o = {}) {
    const src = Img.from(this.img), w = this.w, h = this.h;
    this.img.outline(o.color ?? OUTLINE);
    if (o.selout !== false) {
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        if (src.a(x, y) || !this.img.a(x, y)) continue;
        // an outline pixel: lit if the body lies below or to the left of it
        const below = src.get(x, y + 1), left = src.get(x - 1, y);
        const nb = below >>> 24 ? below : left >>> 24 && !src.a(x + 1, y) ? left : 0;
        if (nb && !src.a(x, y - 1)) { const r = nb & 255, g = (nb >> 8) & 255, b = (nb >> 16) & 255; if (r + g + b > 150) this.img.d[y * w + x] = (0xff000000 | (((b * 0.34 + 14) | 0) << 16) | (((g * 0.26 + 6) | 0) << 8) | ((r * 0.3 + 10) | 0)) >>> 0; }
      }
    }
    return this;
  }
}

// pose interpolation: numbers lerp, arrays lerp element-wise, anything else snaps at t >= .5
export function blend(a, b, t) {
  if (typeof a === 'number' && typeof b === 'number') return lerp(a, b, t);
  if (Array.isArray(a) && Array.isArray(b)) return a.map((v, i) => blend(v, b[i] ?? v, t));
  if (a && b && typeof a === 'object' && typeof b === 'object') { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = k in a && k in b ? blend(a[k], b[k], t) : k in a ? a[k] : b[k]; return o; }
  return t < 0.5 ? a : b;
}
export const ease = { lin: (t) => t, in: (t) => t * t, out: (t) => 1 - (1 - t) * (1 - t), io: (t) => t * t * (3 - 2 * t), back: (t) => { const s = 1.6; return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2); } };
// sample a keyed track [{t, pose, e}] at time t (t in the same units as the keys)
export function track(keys, t) {
  if (t <= keys[0].t) return keys[0].pose; const last = keys[keys.length - 1]; if (t >= last.t) return last.pose;
  for (let i = 0; i + 1 < keys.length; i++) { const a = keys[i], b = keys[i + 1]; if (t >= a.t && t <= b.t) return blend(a.pose, b.pose, (ease[b.e || 'io'])((t - a.t) / (b.t - a.t))); }
  return last.pose;
}
export const jitter = (seed, i, amp) => (hash(seed, i) - 0.5) * 2 * amp;

// ---- additions for the revision (nothing above changes) ----
// two-bone IK that bends to a chosen side of the root -> target line. bend = +1 puts the joint on the side reached by
// turning the direction of travel a quarter turn clockwise on screen (y down): elbows of a hanging arm go back,
// of a reaching arm go down. bend = -1 is the other side: knees go forward, and up when the body lies down.
export function ikp(root, target, l1, l2, bend = 1) {
  let dx = target[0] - root[0], dy = target[1] - root[1], d = Math.hypot(dx, dy);
  const dmax = l1 + l2 - 0.01, dmin = Math.abs(l1 - l2) + 0.01;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; } else if (d < dmin) { const k = dmin / (d || 1); dx = (dx || 0.01) * k; dy *= k; d = dmin; }
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), ux = dx / d, uy = dy / d;
  return { mid: [root[0] + ux * a - uy * h * bend, root[1] + uy * a + ux * h * bend], end: [root[0] + dx, root[1] + dy] };
}
// flat tone with a one-step lit edge and a one-step shadow edge: R[i] in the middle, R[i + 1] along the side of the
// strip that faces the light, R[i - 1] along the other. hi / lo are how far across (0..1) the edges start.
export const band = (R, i, o = {}) => (s, u, x, y, nx, ny) => {
  const k = nx * LIGHT[0] + ny * LIGHT[1], q = Math.abs(k) < 0.12 ? 0 : s * Math.sign(k);
  return R[clamp(i + (q > (o.hi ?? 0.5) ? (o.up ?? 1) : q < -(o.lo ?? 0.5) ? -(o.down ?? 1) : 0), 0, R.length - 1)];
};
// erase everything below a row (the floor) before the outline goes on, so nothing can sink into the ground
export const clipBelow = (img, row) => { for (let y = Math.max(0, row); y < img.h; y++) for (let x = 0; x < img.w; x++) img.d[y * img.w + x] = 0; return img; };
