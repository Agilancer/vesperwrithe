// Height-field carving for the chapel's surfaces: shapes are stacked into a height map on a torus, softened, and lit from the
// upper right, so a figure reads as rounded relief (head, hands, folds) rather than as an outline. Master ramps only.
import { idx } from './_surfaces_kit.mjs';

export class HF {
  constructor(S, T = S) { this.W = S; this.Hh = T; this.h = new Float32Array(S * T); this.m = new Uint8Array(S * T); this.ink = new Uint8Array(S * T); }
  i(x, y) { const W = this.W, T = this.Hh; return (((y % T) + T) % T) * W + (((x % W) + W) % W); }
  // set the height to `lv` wherever fn(x, y) holds (painter's order); mark: id for the silhouette mask (1 = figure)
  set(fn, lv, mark = 1, add = false) { for (let y = 0; y < this.Hh; y++) for (let x = 0; x < this.W; x++) if (fn(x + 0.5, y + 0.5)) { const k = y * this.W + x; this.h[k] = add ? this.h[k] + lv : lv; if (mark >= 0) this.m[k] = mark; } return this; }
  stroke(fn, v = 1) { for (let y = 0; y < this.Hh; y++) for (let x = 0; x < this.W; x++) if (fn(x + 0.5, y + 0.5)) this.ink[y * this.W + x] = v; return this; }
  soften(n = 1) { const W = this.W, T = this.Hh; for (let p = 0; p < n; p++) { const o = new Float32Array(this.h); for (let y = 0; y < T; y++) for (let x = 0; x < W; x++) { let s = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) s += this.h[this.i(x + i, y + j)] * (i === 0 && j === 0 ? 2 : 1); o[y * W + x] = s / 10; } this.h = o; } return this; }
  // tone offset per pixel from the slope (light upper right)
  shade(k = 1.1) { const W = this.W, T = this.Hh, o = new Float32Array(W * T); for (let y = 0; y < T; y++) for (let x = 0; x < W; x++) { const gx = this.h[this.i(x + 1, y)] - this.h[this.i(x - 1, y)], gy = this.h[this.i(x, y + 1)] - this.h[this.i(x, y - 1)]; o[y * W + x] = (-gx + gy) * k; } return o; }
}
export const clampT = (v, a, b) => (v < a ? a : v > b ? b : v);
// shape helpers (return predicates)
export const ell = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
export const box = (x0, y0, x1, y1) => (x, y) => x >= x0 && x < x1 && y >= y0 && y < y1;
export const rbox = (x0, y0, x1, y1, r) => (x, y) => { if (x < x0 || x >= x1 || y < y0 || y >= y1) return false; const dx = Math.max(x0 + r - x, 0, x - (x1 - r)), dy = Math.max(y0 + r - y, 0, y - (y1 - r)); return dx * dx + dy * dy <= r * r; };
export const poly = (pts) => (x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
export const seg = (x0, y0, x1, y1, w) => (x, y) => { const dx = x1 - x0, dy = y1 - y0, t = clampT(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(x - (x0 + t * dx), y - (y0 + t * dy)) <= w / 2; };
export const arc = (cx, cy, r, a0, a1, w) => (x, y) => { const d = Math.hypot(x - cx, y - cy); if (Math.abs(d - r) > w / 2) return false; let a = Math.atan2(y - cy, x - cx) - a0; a = ((a % 6.2832) + 6.2832) % 6.2832; return a <= a1 - a0; };
export const any = (...f) => (x, y) => f.some((g) => g(x, y));
export const not = (f) => (x, y) => !f(x, y);
export const both = (a, b) => (x, y) => a(x, y) && b(x, y);

// tiny carved capitals (3 x 5), for inscriptions: rows of '#' and '.'
export const GLYPHS = ['#.#|###|#.#|#.#|#.#', '##.|#.#|##.|#.#|##.', '.##|#..|#..|#..|.##', '##.|#.#|#.#|#.#|##.', '###|#..|##.|#..|###', '.##|#..|#.#|#.#|.##', '#.#|#.#|###|#.#|#.#', '###|.#.|.#.|.#.|###', '#.#|#.#|##.|#.#|#.#', '#..|#..|#..|#..|###', '#.#|###|###|#.#|#.#', '.#.|#.#|#.#|#.#|.#.', '##.|#.#|##.|#..|#..', '.##|#..|.#.|..#|##.', '###|.#.|.#.|.#.|.#.', '#.#|#.#|#.#|#.#|###', '#.#|#.#|#.#|.#.|.#.', '#.#|#.#|###|###|#.#'];
export function glyphMask(text, x0, y0, step = 4) { const pts = new Set(); let x = x0; for (let n = 0; n < text.length; n++) { const g = GLYPHS[(text.charCodeAt(n) * 7 + n * 3) % GLYPHS.length].split('|'); if (text[n] === ' ') { x += 3; continue; } g.forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === '#') pts.add((x + i) + ',' + (y0 + j)); }); x += step; } return pts; }
