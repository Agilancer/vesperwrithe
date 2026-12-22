// The knights' rasteriser: Straker's (tools/art/straker/raster.mjs), with the flat things a knight carries added to it.
// Everything is a form with depth (x ahead, y down, z towards the eye), sampled S x S to a pixel into one depth buffer,
// each pixel then taking the ONE master-ramp colour most of its samples landed on. What hides what is settled by depth.
import { Vol, S } from '../../straker/raster.mjs';
import { clamp } from '../../px.mjs';
import { LIGHT } from '../../rig.mjs';

export { S };
// ---- three dimensions
export const V3 = {
  add: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mix: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len: (a) => Math.hypot(a[0], a[1], a[2]),
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  unit: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
};
const { add, sub, dot, len, cross, unit } = V3;
export const lum = (n) => n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2];
export const eyed = (n) => (n[2] < 0 ? [-n[0], -n[1], -n[2]] : n);            // what is seen faces the eye
export const step = (v, cuts) => { let i = 0; while (i < cuts.length && v > cuts[i]) i++; return i; };
const inside = (pts, a, b) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (yi > b !== yj > b && a < ((xj - xi) * (b - yi)) / (yj - yi) + xi) c = !c; } return c; };

export class Forge extends Vol {
  // a flat thing (a blade, an axe head, a board seen square) lying in its own plane: the point (a, b) of it is
  // o + U a + W b. shade(a, b, n) -> colour (n: its face, turned to the eye). Seen edge on it keeps `edge` of its breadth.
  panel(o, U, W, pts, shade, g, opt = {}) {
    const n0 = unit(cross(U, W)), n = eyed(n0); let w = W; const wl = Math.hypot(W[0], W[1]), ul = Math.hypot(U[0], U[1]) || 1e-6, e = opt.edge ?? 0.3;
    let det = U[0] * w[1] - U[1] * w[0]; if (Math.abs(det) < e * ul) { const s = det < 0 ? -1 : 1, px = [-U[1] / ul, U[0] / ul]; w = [px[0] * e * s, px[1] * e * s, W[2]]; det = U[0] * w[1] - U[1] * w[0]; }
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [a, b] of pts) { const x = o[0] + U[0] * a + w[0] * b, y = o[1] + U[1] * a + w[1] * b; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    x0 = Math.max(0, Math.floor((x0 + this.ox) * S)); x1 = Math.min(this.W - 1, Math.ceil((x1 + this.ox) * S)); y0 = Math.max(0, Math.floor((y0 + this.oy) * S)); y1 = Math.min(this.H - 1, Math.ceil((y1 + this.oy) * S)); if (x1 < x0 || y1 < y0) return;
    this.grow(x0, y0, x1, y1);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const px = (x + 0.5) / S - this.ox - o[0], py = (y + 0.5) / S - this.oy - o[1], a = (px * w[1] - py * w[0]) / det, b = (U[0] * py - U[1] * px) / det;
      if (!inside(pts, a, b)) continue; const c = shade(a, b, n); if (!c) continue;
      this.put(y * this.W + x, (o[2] + U[2] * a + W[2] * b + (opt.lift || 0)) * S, c, g, 0);
    }
  }
  // a ball (a flail's head, a pommel, a rivet too big for a pixel)
  ball(c, r, shade, g) { this.tube([c, [c[0] + 0.01, c[1], c[2]]], [r, r], shade, g); }
}
// two bones in space: from S to T, the joint standing out towards `pole`
export function ik3(s, t, l1, l2, pole) {
  const d = sub(t, s), L0 = len(d) || 1e-6, n = [d[0] / L0, d[1] / L0, d[2] / L0], L = clamp(L0, Math.abs(l1 - l2) + 0.05, l1 + l2 - 0.05);
  const a = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), k = dot(pole, n); let q = sub(pole, [n[0] * k, n[1] * k, n[2] * k]); if (len(q) < 1e-3) q = [0, 1, 0]; q = unit(q);
  return { mid: add(add(s, n, a), q, h), end: add(s, n, L) };
}
