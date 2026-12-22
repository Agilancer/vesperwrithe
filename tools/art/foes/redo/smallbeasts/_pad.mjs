// Small beasts are set by shape, not by solids: at thirty pixels a tone is a decision. A figure is laid from back to front out of
// tubes, lathed forms and flat plates; every pixel is one step of one master ramp, chosen by the engine's one lamp; what stands in
// front throws a dark line on what is behind it. Everything is drawn anew for every pose (never a turned or a scaled bitmap).
// Space: x right, y down, the floor at y = 0, the beast faces +x.
import { Img, C, clamp, lerp, hash } from '../../../px.mjs';
import { LIGHT, OUTLINE } from '../../../rig.mjs';
export { Img, C, clamp, lerp, hash, LIGHT }; export const INK = OUTLINE, rad = Math.PI / 180;
export const crv = (P, t) => { const n = P.length - 1, i = clamp(Math.floor(t), 0, n - 1), k = t - i, g = (j) => P[clamp(j, 0, n)], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], f = (a, b, c, d) => 0.5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k); return Array.isArray(b) ? b.map((_, j) => f(a[j], b[j], c[j], d[j])) : f(a, b, c, d); };
export const lit = (nx, ny, nz) => nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2];
export const step = (v, cuts) => { let i = 0; while (i < cuts.length && v > cuts[i]) i++; return i; };
// a rigid part: drawn where it lies at rest (rest: its pivot there), carried to `now` and turned by deg (its fore end down)
export const part = (rest, now = rest, deg = 0) => { const c = Math.cos(deg * rad), s = Math.sin(deg * rad); const f = (x, y) => { const u = x - rest[0], v = y - rest[1]; return [now[0] + u * c - v * s, now[1] + u * s + v * c]; }; f.deg = deg; return f; };
export const bone2 = (a, b, l1, l2, side) => { let dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 0.01; const m = clamp(L, Math.abs(l1 - l2) + 0.05, l1 + l2 - 0.05), ux = dx / L, uy = dy / L, t = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(Math.max(0, l1 * l1 - t * t)); return [a[0] + ux * t - uy * h * side, a[1] + uy * t + ux * h * side]; };

export class Pad {
  constructor(W, H, OX, OY) { Object.assign(this, { W, H, OX, OY }); this.L = new Img(W, H); this.keep = new Set(); this.hand = new Set(); this.spare = new Set(); }
  k(x, y) { const X = Math.floor(x + this.OX), Y = Math.floor(y + this.OY); return X >= 0 && Y >= 0 && X < this.W && Y < this.H ? Y * this.W + X : -1; }
  // f(x, y) -> a colour or 0, at every pixel's middle in the box. o.line: the line it throws on what is behind it; o.on: only where something lies already
  lay([x0, y0, x1, y1], f, o = {}) {
    const { W, H, OX, OY, L } = this, B = new Map();
    for (let Y = Math.max(0, Math.floor(y0 + OY) - 1); Y <= Math.min(H - 1, Math.ceil(y1 + OY) + 1); Y++) for (let X = Math.max(0, Math.floor(x0 + OX) - 1); X <= Math.min(W - 1, Math.ceil(x1 + OX) + 1); X++) { const k = Y * W + X; if (o.on && !L.d[k]) continue; if (o.behind && L.d[k]) continue; const c = f(X + 0.5 - OX, Y + 0.5 - OY); if (c) B.set(k, c); }
    if (o.line) for (const k of B.keys()) for (const j of o.lee ? [k + W, k - 1] : [k + W, k - 1, k + 1, k - W]) if (!B.has(j) && L.d[j] && !this.keep.has(j)) L.d[j] = o.line;
    for (const [k, c] of B) { L.d[k] = c; this.hand.delete(k); if (o.keep) this.keep.add(k); else this.keep.delete(k); } return B;
  }
  // a limb, a tail, a cord: along P (points), as thick as R says (a number for each point, or a function of t 0..1). f({ t, s, v, d, x, y }) -> colour; s: across, + on the lamp's side
  tube(P, R, f, o = {}) {
    const n = P.length - 1, N = Math.max(8, n * 12), S = []; for (let i = 0; i <= N; i++) { const t = i / N, q = o.straight ? (() => { const j = Math.min(n - 1, Math.floor(t * n)), u = t * n - j; return [lerp(P[j][0], P[j + 1][0], u), lerp(P[j][1], P[j + 1][1], u)]; })() : crv(P, t * n); S.push([q[0], q[1], typeof R === 'function' ? R(t) : crv(R, t * (R.length - 1)), t]); }
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y, r] of S) { x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); y0 = Math.min(y0, y - r); y1 = Math.max(y1, y + r); }
    return this.lay([x0, y0, x1, y1], (x, y) => { let m = 1e9, b = 0; for (let i = 0; i <= N; i++) { const d = Math.hypot(x - S[i][0], y - S[i][1]) - S[i][2]; if (d < m) { m = d; b = i; } } if (m > 0) return 0;
      const A = S[Math.max(0, b - 1)], B = S[Math.min(N, b + 1)], l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; let nx = -(B[1] - A[1]) / l, ny = (B[0] - A[0]) / l; if (nx * LIGHT[0] + ny * LIGHT[1] < 0) { nx = -nx; ny = -ny; }
      const r = S[b][2], s = clamp(((x - S[b][0]) * nx + (y - S[b][1]) * ny) / r, -1, 1), z = Math.sqrt(Math.max(0, 1 - s * s)); return f({ t: S[b][3], s, v: lit(nx * s, ny * s, z), d: -m, x, y }); }, o);
  }
  // a flat piece: its corners in order. f({ x, y, d, n }) -> colour; d: how far in from the nearest edge, n: how much that edge faces the lamp
  poly(P, f, o = {}) {
    const n = P.length, xs = P.map((p) => p[0]), ys = P.map((p) => p[1]); let area = 0; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; } const w = area > 0 ? 1 : -1, l2 = Math.hypot(LIGHT[0], LIGHT[1]);
    const E = P.map((a, i) => { const b = P[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return { a, dx, dy, l, n: (dy * w * LIGHT[0] - dx * w * LIGHT[1]) / l / l2 }; });
    return this.lay([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], (x, y) => { let c = false; for (let i = 0, j = n - 1; i < n; j = i++) { const a = P[i], b = P[j]; if (a[1] > y !== b[1] > y && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) c = !c; } if (!c) return 0;
      let m = 1e9, q = 0; for (const e of E) { const t = clamp(((x - e.a[0]) * e.dx + (y - e.a[1]) * e.dy) / (e.l * e.l)), d = Math.hypot(x - e.a[0] - e.dx * t, y - e.a[1] - e.dy * t); if (d < m - 0.01) { m = d; q = e.n; } } return typeof f === 'function' ? f({ x, y, d: m, n: q }) : f; }, o);
  }
  // pixels set by hand: rows of letters, (x, y) its upper left; a space leaves what is there
  set(rows, pal, x, y, o = {}) { const X = Math.floor(x + this.OX), Y = Math.floor(y + this.OY); rows.forEach((r, j) => [...r].forEach((c, i) => { if (c === ' ' || pal[c] === undefined) return; const k = (Y + j) * this.W + X + i; if (Y + j < 0 || Y + j >= this.H || X + i < 0 || X + i >= this.W || (o.on && !this.L.d[k])) return; this.L.d[k] = pal[c]; this.keep.add(k); this.hand.add(k); if (o.spare) this.spare.add(k); })); }
  dot(x, y, c, o = {}) { const k = this.k(x, y); if (k >= 0 && (!o.on || this.L.d[k])) { this.L.d[k] = c; this.keep.add(k); } }
  clear(x, y) { const k = this.k(x, y); if (k >= 0) { this.L.d[k] = 0; this.keep.delete(k); } }
  // a hard line one pixel wide through points, no doubled corners
  line(P, c, o = {}) { let last = -1, was = -1; for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 2)); for (let j = 0; j <= n; j++) { const x = lerp(a[0], b[0], j / n), y = lerp(a[1], b[1], j / n), k = this.k(x, y); if (k < 0 || k === last) continue; const col = typeof c === 'function' ? c((i + j / n) / (P.length - 1), x, y) : c; if (!col || (o.on && !this.L.d[k])) continue; this.L.d[k] = col; this.keep.add(k); was = last; last = k; } } return was; }
  // a flame: rooted at (x, y), h high, w wide, its tip blown by lean. Four hard tongues one inside another
  flame(x, y, h, w, lean, R, o = {}) {
    const P = (k, q) => [[x + lean * 0.1 * q, y - 0.4], [x + lean * 0.05 - w * 0.12, y - h * 0.34 * k], [x + lean * 0.5 * k + w * 0.12, y - h * 0.68 * k], [x + lean * k, y - h * k]], W = (r) => (t) => Math.max(0.42, r * (t < 0.3 ? 0.62 + t * 1.27 : Math.pow(1 - (t - 0.3) / 0.7, 0.8)));
    this.tube(P(1, 1), W(w / 2), () => R[2], { ...o, keep: 1 }); if (w > 2.4) this.tube(P(0.7, 1), W(w * 0.34), () => R[3], { keep: 1 }); if (w > 3.4) this.tube(P(0.42, 1), W(w * 0.2), () => R[4], { keep: 1 });
  }
  // no pixel alone; then the outer line, one ink all round. strict: what was set by hand is held to it too, all but what was set to be spared (eyes, teeth)
  done(floor = true) {
    const { L, W, H, OY } = this; if (floor) for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0;
    for (let t = 0; t < 2; t++) { const S = L.d.slice(); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x, c0 = S[k]; if (!c0 || (this.strict ? this.spare : this.hand).has(k)) continue; const cn = new Map(); let same = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const c = S[k + j * W + i]; if (c === c0) same++; else if (c) cn.set(c, (cn.get(c) || 0) + 1); } if (same) continue; let b = 0, m = 0; for (const [c, q] of cn) if (q > m) { m = q; b = c; } if (b) L.d[k] = b; } }
    // a splinter one pixel long, standing out of an edge by itself, is taken off
    if (this.strict) { const S = L.d.slice(); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (S[k] && !this.keep.has(k) && !!S[k - 1] + !!S[k + 1] + !!S[k - W] + !!S[k + W] < 2) L.d[k] = 0; } }
    // a nick one pixel deep in an edge is filled, and so is a pinhole left between two outlines
    { const S = L.d.slice(); for (let y = 1; y < Math.min(H, OY) - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (S[k]) continue; const q = [S[k - 1], S[k + 1], S[k - W], S[k + W]].filter(Boolean); if (q.length >= 3) L.d[k] = q.find((c, i) => q.indexOf(c) !== i) ?? q[0]; } }
    L.outline(OUTLINE); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (!L.d[k] && L.d[k - 1] && L.d[k + 1] && L.d[k - W] && L.d[k + W]) L.d[k] = OUTLINE; }
    return { img: L, ox: this.OX, oy: OY };
  }
}
