// Straker's rasteriser: solid forms with depth, brought down onto the pixel grid as hard clusters.
//
// Every part of him is a form in three dimensions (x ahead, y down, z towards the eye): limbs are rounded cones, the
// trunk and the coat are meshes, the head and the hands are hand-pixelled grids set at a depth. They are sampled S x S to
// a pixel into one depth buffer, and each pixel then takes the ONE master-ramp colour most of its samples landed on: no
// colour is ever mixed, so there is no anti-aliasing to clean away, only clusters. What one form hides of another is
// settled by depth, never by the order the parts are drawn in, so he can turn his shoulders in the middle of a swing.
import { Img, clamp, lerp } from '../px.mjs';

export const S = 4;                                   // samples along each side of a pixel
export class Vol {
  constructor(w, h, ox, oy) {
    this.w = w; this.h = h; this.ox = ox; this.oy = oy; this.W = w * S; this.H = h * S; const n = this.W * this.H;
    this.z = new Float32Array(n); this.c = new Uint32Array(n); this.g = new Uint8Array(n); this.m = new Uint32Array(n); this.clear();
  }
  clear() { this.z.fill(-1e9); this.c.fill(0); this.g.fill(0); this.m.fill(0); this.x0 = this.W; this.y0 = this.H; this.x1 = 0; this.y1 = 0; return this; }
  grow(x0, y0, x1, y1) { this.x0 = Math.min(this.x0, x0); this.y0 = Math.min(this.y0, y0); this.x1 = Math.max(this.x1, x1); this.y1 = Math.max(this.y1, y1); }
  put(i, z, c, g, m) { if (c && z > this.z[i]) { this.z[i] = z; this.c[i] = c; this.g[i] = g; this.m[i] = m || 0; } }
  // a rounded limb through 3D points with a radius at each. shade({ s, u, nx, ny, nz, q }) -> [colour, map word] or colour.
  // s: across it (-1..1, + on the side a quarter turn clockwise from its run), u: px along it, q: 0..1 along the whole
  tube(pts, rs, shade, g, o = {}) {
    const P = pts.map((p) => [(p[0] + this.ox) * S, (p[1] + this.oy) * S, p[2] * S]), R = rs.map((r) => r * S), segs = []; let acc = 0, bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
    P.forEach((p, i) => { bx0 = Math.min(bx0, p[0] - R[i]); by0 = Math.min(by0, p[1] - R[i]); bx1 = Math.max(bx1, p[0] + R[i]); by1 = Math.max(by1, p[1] + R[i]); });
    for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l2 = dx * dx + dy * dy || 1e-6, l = Math.sqrt(l2), L3 = Math.hypot(dx, dy, dz); segs.push({ a, b, dx, dy, dz, l, l2, L3, u: acc, r0: R[i], r1: R[i + 1], nx: -dy / l, ny: dx / l }); acc += L3; }
    const x0 = Math.max(0, Math.floor(bx0)), y0 = Math.max(0, Math.floor(by0)), x1 = Math.min(this.W - 1, Math.ceil(bx1)), y1 = Math.min(this.H - 1, Math.ceil(by1)), q = {}; if (x1 < x0 || y1 < y0) return; this.grow(x0, y0, x1, y1);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const px = x + 0.5, py = y + 0.5; let bz = -1e9, B = null, bt = 0, bs = 0, bm = 0, be = 0, bf = 0;
      for (let k = 0; k < segs.length; k++) { const G = segs[k]; let t = ((px - G.a[0]) * G.dx + (py - G.a[1]) * G.dy) / G.l2; if ((o.flat0 && k === 0 && t < 0) || (o.flat1 && k === segs.length - 1 && t > 1)) continue; t = clamp(t);
        const ex = px - G.a[0] - G.dx * t, ey = py - G.a[1] - G.dy * t, r = lerp(G.r0, G.r1, t), d2 = ex * ex + ey * ey; if (d2 > r * r) continue;
        const m = Math.sqrt(d2) / r, z = G.a[2] + G.dz * t + r * Math.sqrt(1 - m * m); if (z > bz) { bz = z; B = G; bt = t; bm = m; bs = ex * G.nx + ey * G.ny >= 0 ? m : -m; be = ex / r; bf = ey / r; } }
      if (!B) continue; const i = y * this.W + x; if (bz <= this.z[i]) continue;
      q.s = bs; q.u = (B.u + bt * B.L3) / S; q.q = (B.u + bt * B.L3) / acc; q.nx = be; q.ny = bf; q.nz = Math.sqrt(Math.max(0, 1 - bm * bm)); q.x = px / S - this.ox; q.y = py / S - this.oy;
      const c = shade(q); if (!c) continue; if (typeof c === 'number') this.put(i, bz, c, g, 0); else this.put(i, bz, c[0], g, c[1]);
    }
  }
  // a mesh of rows x cols points [x, y, z]; shade({ i, j, nx, ny, nz, back }) with i, j running smoothly over the grid.
  // skip(i, j): that cell is a hole (a vent). back: the inside of the cloth is towards the eye.
  mesh(V, shade, g, o = {}) {
    const n = V.length, m = V[0].length, P = V.map((r) => r.map((p) => [(p[0] + this.ox) * S, (p[1] + this.oy) * S, p[2] * S]));
    const N = P.map((r, i) => r.map((_, j) => { const a = P[Math.max(0, i - 1)][j], b = P[Math.min(n - 1, i + 1)][j], c = P[i][Math.max(0, j - 1)], d = P[i][Math.min(m - 1, j + 1)]; const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - c[0], vy = d[1] - c[1], vz = d[2] - c[2]; const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }));
    const q = {}, turn = o.flip ? -1 : 1;
    const tri = (i0, j0, i1, j1, i2, j2) => {
      const a = P[i0][j0], b = P[i1][j1], c = P[i2][j2], A = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (Math.abs(A) < 1e-6) return;
      const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))), x1 = Math.min(this.W - 1, Math.ceil(Math.max(a[0], b[0], c[0]))), y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))), y1 = Math.min(this.H - 1, Math.ceil(Math.max(a[1], b[1], c[1]))); if (x1 < x0 || y1 < y0) return; this.grow(x0, y0, x1, y1);
      const na = N[i0][j0], nb = N[i1][j1], nc = N[i2][j2];
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const px = x + 0.5, py = y + 0.5, w1 = ((px - a[0]) * (c[1] - a[1]) - (py - a[1]) * (c[0] - a[0])) / A, w2 = ((b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0])) / A, w0 = 1 - w1 - w2; if (w0 < -1e-4 || w1 < -1e-4 || w2 < -1e-4) continue;
        const z = a[2] * w0 + b[2] * w1 + c[2] * w2, k = y * this.W + x; if (z <= this.z[k]) continue;
        let nx = (na[0] * w0 + nb[0] * w1 + nc[0] * w2) * turn, ny = (na[1] * w0 + nb[1] * w1 + nc[1] * w2) * turn, nz = (na[2] * w0 + nb[2] * w1 + nc[2] * w2) * turn; const l = Math.hypot(nx, ny, nz) || 1; q.back = A * turn < 0; if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }   // what is seen faces the eye
        q.nx = nx / l; q.ny = ny / l; q.nz = nz / l; q.i = i0 * w0 + i1 * w1 + i2 * w2; q.j = j0 * w0 + j1 * w1 + j2 * w2; q.x = px / S - this.ox; q.y = py / S - this.oy;
        const col = shade(q); if (!col) continue; if (typeof col === 'number') this.put(k, z, col, g, 0); else this.put(k, z, col[0], g, col[1]);
      } };
    for (let i = 0; i + 1 < n; i++) for (let j = 0; j + 1 < m; j++) { if (o.skip && o.skip(i, j)) continue; tri(i, j, i, j + 1, i + 1, j); tri(i + 1, j, i, j + 1, i + 1, j + 1); }
  }
  // a flat form (x, y polygon) at depth z
  poly(pts, z, col, g, word = 0) {
    const P = pts.map((p) => [(p[0] + this.ox) * S, (p[1] + this.oy) * S]); let y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9; for (const p of P) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); }
    y0 = Math.max(0, Math.floor(y0)); y1 = Math.min(this.H - 1, Math.ceil(y1)); this.grow(Math.max(0, Math.floor(x0)), y0, Math.min(this.W - 1, Math.ceil(x1)), y1); const f = typeof col === 'function' ? col : null;
    for (let y = y0; y <= y1; y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q);
      for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.max(0, Math.ceil(xs[k] - 0.5)); x + 0.5 < xs[k + 1] && x < this.W; x++) { let c = col, w = word; if (f) { c = f((x + 0.5) / S - this.ox, yc / S - this.oy); if (Array.isArray(c)) { w = c[1]; c = c[0]; } } this.put(y * this.W + x, z * S, c, g, w); } }
  }
  // a hand-pixelled grid (its rows r0 up to r1) with its top left pixel at (x, y) from the feet, whole pixels, at depth z
  sprite(img, x, y, z, g, at = null, r0 = 0, r1 = 1e9) {
    x = Math.round(x) + this.ox; y = Math.round(y) + this.oy; this.grow(Math.max(0, x * S), Math.max(0, y * S), Math.min(this.W - 1, (x + img.w) * S), Math.min(this.H - 1, (y + img.h) * S));
    for (let j = r0; j < Math.min(r1, img.h); j++) for (let i = 0; i < img.w; i++) { const c = img.d[j * img.w + i]; if (!(c >>> 24)) continue; const X = x + i, Y = y + j + (at ? at(i, j) : 0); if (X < 0 || Y < 0 || X >= this.w || Y >= this.h) continue; for (let b = 0; b < S; b++) for (let a = 0; a < S; a++) this.put((Y * S + b) * this.W + X * S + a, z * S, c, g, 0); }
  }
  // the pixels: each takes the colour most of its samples hold, if they cover enough of it. -> { img, map, grp, dep }
  resolve(need = 0.5) {
    const img = new Img(this.w, this.h), n = this.w * this.h, map = new Uint32Array(n), grp = new Uint8Array(n), dep = new Float32Array(n).fill(-1e9), cs = new Uint32Array(S * S), cn = new Uint16Array(S * S), ci = new Int32Array(S * S), cz = new Float32Array(S * S);
    for (let y = Math.floor(this.y0 / S); y <= Math.min(this.h - 1, Math.floor(this.y1 / S)); y++) for (let x = Math.floor(this.x0 / S); x <= Math.min(this.w - 1, Math.floor(this.x1 / S)); x++) {
      let k = 0, tot = 0;
      for (let b = 0; b < S; b++) for (let a = 0; a < S; a++) { const i = (y * S + b) * this.W + x * S + a, c = this.c[i]; if (!c) continue; tot++; let e = 0; while (e < k && cs[e] !== c) e++; if (e === k) { cs[k] = c; cn[k] = 0; ci[k] = i; cz[k] = -1e9; k++; } cn[e]++; if (this.z[i] > cz[e]) { cz[e] = this.z[i]; ci[e] = i; } }
      if (tot < S * S * need) continue; let best = 0; for (let e = 1; e < k; e++) if (cn[e] > cn[best] || (cn[e] === cn[best] && cz[e] > cz[best])) best = e;
      const o = y * this.w + x; img.d[o] = cs[best]; map[o] = this.m[ci[best]]; grp[o] = this.g[ci[best]]; dep[o] = cz[best] / S;
    }
    return { img, map, grp, dep };
  }
}
// ---- a little of three dimensions
export const v3 = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const m3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const len3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
