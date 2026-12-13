// Small painters for the Keep's scenery part B: a curved tube (horn, bone), a tapered straight tube (clarion, shaft), an iron hook and a key.
// Rasterised at the angle needed, lit from the upper right, tones from a master ramp.
import { idx, hash } from '../deco/_brush.mjs';

// shade across a tube: u in -1..1 from the lit (upper-right) side's opposite to the lit side
function shadeAt(nx, ny, u, b, grain, gx, gy) { const lit = (nx * 0.6 - ny * 0.75) * u; let t = b + (lit > 0.5 ? 1 : lit < -0.5 ? -1 : 0); if (grain && hash(gx, gy, 41) < 0.12 * grain) t -= 1; return t; }
// a tube along a quadratic curve p0 -> p1 (control) -> p2, width w0 at the start to w1 at the end
export function tube(img, p0, p1, p2, w0, w1, R, b, grain = 1) {
  const pts = []; const N = 64;
  for (let i = 0; i <= N; i++) { const t = i / N, x = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], y = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]; pts.push([x, y, t]); }
  for (let i = 0; i < N; i++) { const [x, y, t] = pts[i], [x2, y2] = pts[i + 1], dx = x2 - x, dy = y2 - y, L = Math.hypot(dx, dy) || 1; let nx = -dy / L, ny = dx / L; if (nx - ny < 0) { nx = -nx; ny = -ny; }
    const hw = (w0 + (w1 - w0) * t) / 2; for (let s = -hw; s <= hw; s += 0.5) img.px(Math.round(x + nx * s), Math.round(y + ny * s), idx(R, shadeAt(nx, ny, hw ? s / hw : 0, b, grain, Math.round(x), Math.round(y)))); }
  return pts;
}
// a straight tube from (x0, y0) to (x1, y1), width fn(t) (t 0..1)
export function tubeL(img, x0, y0, x1, y1, wf, R, b) {
  const L = Math.hypot(x1 - x0, y1 - y0) || 1, ux = (x1 - x0) / L, uy = (y1 - y0) / L; let nx = -uy, ny = ux; if (nx - ny < 0) { nx = -nx; ny = -ny; }
  for (let s = 0; s <= L; s += 0.5) { const t = s / L, hw = wf(t) / 2, cx = x0 + ux * s, cy = y0 + uy * s; for (let o = -hw; o <= hw; o += 0.5) img.px(Math.round(cx + nx * o), Math.round(cy + ny * o), idx(R, shadeAt(nx, ny, hw ? o / hw : 0, b, 0, 0, 0))); }
}
// an iron S-hook hung from a point
export function hookI(img, x, y, R) {
  img.px(x, y, R[4]); img.px(x + 1, y, R[3]); img.px(x, y + 1, R[3]); img.px(x + 1, y + 1, R[2]);
  for (let j = 2; j < 6; j++) img.px(x, y + j, R[j === 5 ? 2 : 3]);
  img.px(x - 1, y + 6, R[2]); img.px(x - 1, y + 7, R[3]); img.px(x, y + 7, R[3]); img.px(x + 1, y + 6, R[2]);
}
// a key hanging by its bow: bow at (x, y), shaft down len px, a two-tooth bit at the foot
export function key(img, x, y, len, R, b = 4, bit = 2) {
  img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b - 1));   // the bow
  for (let j = 2; j < len; j++) { img.px(x, y + j, idx(R, b)); img.px(x + 1, y + j, idx(R, b + 1)); }
  for (let k = 0; k < bit; k++) { img.px(x + 2, y + len - 1 - k * 2, idx(R, b)); img.px(x + 3, y + len - 1 - k * 2, idx(R, b - 1)); }
}
