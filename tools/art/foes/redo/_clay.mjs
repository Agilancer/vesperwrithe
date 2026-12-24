// Clay: a creature modelled as solid forms and lit by the game's one light, for the remade kinds (_kit.mjs). A form is a distance
// (how far a point is from its skin): balls, eggs, bars, slabs, lathed profiles, run together (join), carved (cut), mirrored. It is
// turned any way one likes and the light stays where it is: a bust that rolls, a bell that swings, a skull that spins are one
// model each, never a turned bitmap. Every pixel takes the ONE ramp colour most of its samples fell on, so there is nothing
// blended: hard clusters, as from the brush. Eyes, teeth and the like are set in after, pixel by pixel (dots).
//   const c = clay(st); c.body({ f, at, turn, r, R, ... }); c.bake();
// Space: x ahead (it faces right), y DOWN, z toward the eye; px. turn: [yaw, nod, lean] degrees: yaw + turns the face to the eye,
// nod + dips it, lean + leans the crown to the eye.
import { Img, clamp, lerp, INK } from '../procession/redo/_stage.mjs';
import { LIGHT } from '../../rig.mjs';
const SS = 3, rad = Math.PI / 180, H = Math.hypot;
export { LIGHT, INK, clamp, lerp };

// ---- turning
export const mul = (a, b) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => a[i][0] * b[0][j] + a[i][1] * b[1][j] + a[i][2] * b[2][j]));
const ry = (a) => { const c = Math.cos(a * rad), s = Math.sin(a * rad); return [[c, 0, -s], [0, 1, 0], [s, 0, c]]; };
const rz = (a) => { const c = Math.cos(a * rad), s = Math.sin(a * rad); return [[c, -s, 0], [s, c, 0], [0, 0, 1]]; };
const rx = (a) => { const c = Math.cos(a * rad), s = Math.sin(a * rad); return [[1, 0, 0], [0, c, s], [0, -s, c]]; };
export const turn3 = ([yaw = 0, nod = 0, lean = 0] = []) => mul(rz(nod), mul(rx(-lean), ry(yaw)));
export const go = (M, p, t = [0, 0, 0]) => [0, 1, 2].map((i) => M[i][0] * p[0] + M[i][1] * p[1] + M[i][2] * p[2] + t[i]);
const back = (M, x, y, z) => [M[0][0] * x + M[1][0] * y + M[2][0] * z, M[0][1] * x + M[1][1] * y + M[2][1] * z, M[0][2] * x + M[1][2] * y + M[2][2] * z];

// ---- forms
export const ball = ([a, b, c], r) => (x, y, z) => H(x - a, y - b, z - c) - r;
export const egg = ([a, b, c], [p, q, s], t) => { const f = (x, y, z) => { const k0 = H(x / p, y / q, z / s), k1 = H(x / (p * p), y / (q * q), z / (s * s)); return k1 < 1e-6 ? -Math.min(p, q, s) : (k0 * (k0 - 1)) / k1; }; if (!t) return (x, y, z) => f(x - a, y - b, z - c); const M = turn3(t); return (x, y, z) => { const v = back(M, x - a, y - b, z - c); return f(v[0], v[1], v[2]); }; };
export const bar = (a, b, r0, r1 = r0) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1e-6; return (x, y, z) => { const t = clamp(((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / l); return H(x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t) - r0 - (r1 - r0) * t; }; };
export const rope = (pts, r) => join(0.4, ...pts.slice(1).map((p, i) => bar(pts[i], p, Array.isArray(r) ? r[i] : r, Array.isArray(r) ? r[i + 1] : r)));
export const box = ([a, b, c], [p, q, s], e = 0.4, t) => { const f = (x, y, z) => { const u = Math.abs(x) - p + e, v = Math.abs(y) - q + e, w = Math.abs(z) - s + e; return H(Math.max(u, 0), Math.max(v, 0), Math.max(w, 0)) + Math.min(Math.max(u, v, w), 0) - e; }; if (!t) return (x, y, z) => f(x - a, y - b, z - c); const M = turn3(t); return (x, y, z) => { const v = back(M, x - a, y - b, z - c); return f(v[0], v[1], v[2]); }; };
export const ring = ([a, b, c], r, w, t) => { const M = turn3(t); return (x, y, z) => { const v = back(M, x - a, y - b, z - c); return H(H(v[0], v[2]) - r, v[1]) - w; }; };   // lying flat unless turned
function edge(P, x, y) { let d = 1e9, s = 1; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const A = P[i], B = P[j], ex = B[0] - A[0], ey = B[1] - A[1], wx = x - A[0], wy = y - A[1], t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-6)), bx = wx - ex * t, by = wy - ey * t; d = Math.min(d, bx * bx + by * by); const c1 = y >= A[1], c2 = y < B[1], c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } return s * Math.sqrt(d); }
export const slab = (P, h, e = 0.4, z0 = 0) => (x, y, z) => { const d = edge(P, x, y) + e, w = Math.abs(z - z0) - h + e; return Math.min(Math.max(d, w), 0) + H(Math.max(d, 0), Math.max(w, 0)) - e; };   // an outline cut from a board 2h thick
export const lathe3 = (prof, k = 1) => { const P = [[0, prof[0][0]], ...prof.map(([y, r]) => [r, y]), [0, prof[prof.length - 1][0]]]; return (x, y, z) => edge(P, H(x, z / k), y) * Math.min(1, k); };   // a profile [[y, r] ...] turned about the upright
export const join = (k, ...F) => (x, y, z) => { let d = F[0](x, y, z); for (let i = 1; i < F.length; i++) { const e = F[i](x, y, z); if (k > 0) { const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * 0.25; } else d = Math.min(d, e); } return d; };
export const cut = (k, f, ...G) => (x, y, z) => { let d = f(x, y, z); for (const g of G) { const e = -g(x, y, z); if (k > 0) { const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.max(d, e) + h * h * k * 0.25; } else d = Math.max(d, e); } return d; };
export const both = (k, f, g) => cut(k, f, (x, y, z) => -g(x, y, z));
export const pair = (f) => (x, y, z) => f(x, y, Math.abs(z));                        // the same on the far side
export const set = (f, at = [0, 0, 0], t) => { if (!t) return (x, y, z) => f(x - at[0], y - at[1], z - at[2]); const M = turn3(t); return (x, y, z) => { const v = back(M, x - at[0], y - at[1], z - at[2]); return f(v[0], v[1], v[2]); }; };
export const bump = (f, g) => (x, y, z) => f(x, y, z) - g(x, y, z);

// ---- light on a stuff: where along the light each tone of a six-tone ramp begins
export const STUFF = { matte: [0.09, 0.26, 0.46, 0.7, 0.9], bone: [0.07, 0.2, 0.38, 0.6, 0.84], metal: [0.1, 0.3, 0.52, 0.72, 0.86], stone: [0.08, 0.24, 0.44, 0.66, 0.88], wet: [0.1, 0.3, 0.55, 0.8, 0.93], skin: [0.08, 0.24, 0.42, 0.64, 0.9] };
const step = (v, th) => { let i = 0; while (i < th.length && v > th[i]) i++; return i; };

export function clay(st) {
  const F = st.frame, W = F.w, HH = F.h, L = [], dots = [];
  const api = {
    // f: the form; at: where its origin stands, from the feet; turn; k: its size; mid, r: a ball that holds it all; R: its ramp; th: a stuff
    // tone({ x, y, z, v, nx, ny, nz }) -> undefined | n (tones up or down) | { R, d, th } another stuff | { c } a colour as it is
    // lo, cap: the lowest and the highest step of its ramp it may take
    // ghost: casts no shade; id: forms of one id have no line between them
    body(o) { const b = { mid: [0, 0, 0], k: 1, th: STUFF.matte, id: L.length + 1, ...o, M: o.M || turn3(o.turn), at: [o.at[0], o.at[1], o.at[2] || 0] }; b.o = go(b.M, b.mid.map((v) => v * b.k), b.at); b.rr = o.r * b.k; L.push(b); b.P = (p) => go(b.M, p.map((v) => v * b.k), b.at); return b; },
    // a pixel (or a few) set in at a place on a body, if it is seen there: px [[dx, dy, colour] ...]
    // on: the ids it may lie on, asked pixel by pixel (an eye half behind an arm)
    dot(b, p, px, slack = 1.6, on = null) { dots.push([b.P(p), typeof px === 'number' ? [[0, 0, px]] : px, slack, on]); },
    bake(o = {}) {
      const x0 = Math.max(1, Math.floor(Math.min(...L.map((b) => b.o[0] - b.rr)) + F.ox) - 1), x1 = Math.min(W - 2, Math.ceil(Math.max(...L.map((b) => b.o[0] + b.rr)) + F.ox) + 1), y0 = Math.max(1, Math.floor(Math.min(...L.map((b) => b.o[1] - b.rr)) + F.oy) - 1), y1 = Math.min(HH - 2, Math.ceil(Math.max(...L.map((b) => b.o[1] + b.rr)) + F.oy) + 1);
      const w = x1 - x0 + 1, h = y1 - y0 + 1, img = new Img(w, h), dep = new Float32Array(w * h).fill(-1e9), id = new Int16Array(w * h), at = (b, x, y, z) => { const q = back(b.M, x - b.at[0], y - b.at[1], z - b.at[2]), k = b.k; return b.f(q[0] / k, q[1] / k, q[2] / k) * k; };
      const world = (x, y, z) => { let d = 1e9; for (const b of L) { if (b.ghost) continue; const e = H(x - b.o[0], y - b.o[1], z - b.o[2]) - b.rr; if (e > d || e > 5) { d = Math.min(d, Math.max(e, 4)); continue; } d = Math.min(d, at(b, x, y, z)); } return d; };
      const cs = [], cn = [], cb = [], cz = [];
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        let n = 0, tot = 0;
        for (let s = 0; s < SS * SS; s++) {
          const x = x0 + i - F.ox + ((s % SS) + 0.5) / SS, y = y0 + j - F.oy + (Math.floor(s / SS) + 0.5) / SS; let bz = -1e9, B = null;
          for (const b of L) { const d2 = b.rr * b.rr - (x - b.o[0]) ** 2 - (y - b.o[1]) ** 2; if (d2 <= 0) continue; const e = Math.sqrt(d2); let z = b.o[2] + e; const z1 = Math.max(b.o[2] - e, bz); for (let k = 0; k < 60 && z > z1; k++) { const d = at(b, x, y, z); if (d < 0.04) { bz = z; B = b; break; } z -= Math.max(0.05, d * 0.92); } }
          if (!B) continue; const E = 0.25, gx = at(B, x + E, y, bz) - at(B, x - E, y, bz), gy = at(B, x, y + E, bz) - at(B, x, y - E, bz), gz = at(B, x, y, bz + E) - at(B, x, y, bz - E), l = H(gx, gy, gz) || 1, nx = gx / l, ny = gy / l, nz = gz / l;
          let ao = 1; if (B.ao !== 0) for (const [q, k] of [[1, 0.34], [2.4, 0.2]]) ao -= k * clamp((q - world(x + nx * q, y + ny * q, bz + nz * q)) / q); 
          let sh = 1; if (B.shade !== 0) { let t = 1.2; for (let k = 0; k < 9 && t < 16; k++) { const d = world(x + nx * 0.5 + LIGHT[0] * t, y + ny * 0.5 + LIGHT[1] * t, bz + nz * 0.5 + LIGHT[2] * t); if (d < 0.1) { sh = 0; break; } sh = Math.min(sh, (3 * d) / t); t += Math.max(0.7, d); } }
          const v = clamp((nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]) * 0.78 + 0.22) * clamp(ao, 0.2, 1) * (0.62 + 0.38 * sh), p = back(B.M, x - B.at[0], y - B.at[1], bz - B.at[2]).map((q) => q / B.k); let R0 = B.R, th = B.th, d = B.d || 0, c = 0;
          if (B.tone) { const t = B.tone({ x: p[0], y: p[1], z: p[2], v, ao, nx, ny, nz }); if (typeof t === 'number') d += t; else if (t) { if (t.c) c = t.c; else { R0 = t.R || R0; th = t.th || th; d += t.d || 0; } } }
          if (!c) { const n6 = step(v, th) * ((R0.length - 1) / 5); c = R0[clamp(Math.round(n6) + d, B.lo ?? 0, Math.min(B.cap ?? 99, R0.length - 1))]; }
          tot++; let e = 0; while (e < n && (cs[e] !== c || cb[e] !== B.id)) e++; if (e === n) { cs[n] = c; cn[n] = 0; cb[n] = B.id; cz[n] = -1e9; n++; } cn[e]++; if (bz > cz[e]) cz[e] = bz;
        }
        if (tot < SS * SS * 0.5) continue; let b = 0; for (let e = 1; e < n; e++) if (cn[e] > cn[b] || (cn[e] === cn[b] && cz[e] > cz[b])) b = e; const k = j * w + i; img.d[k] = cs[b]; id[k] = cb[b]; dep[k] = cz[b];
      }
      // a line where one form passes before another: the one behind goes down its own ramp
      const ramp = new Map(); const learn = (R) => R && R.forEach((c, i) => { if (!ramp.has(c)) ramp.set(c, [R, i]); }); for (const b of L) { learn(b.R); (b.ramps || []).forEach(learn); }
      const src = img.d.slice(); for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { const k = j * w + i; if (!src[k]) continue; let n = 0; for (const e of [1, -1, w, -w]) if (src[k + e] && ((id[k + e] !== id[k] && dep[k + e] - dep[k] > 0.8) || dep[k + e] - dep[k] > (o.gap ?? 3.4))) n = Math.max(n, e === 1 || e === -w ? 3 : 2); const t = n && ramp.get(src[k]); if (t) img.d[k] = t[0][Math.max(0, t[1] - n)]; }
      for (const [p, px, slack, on] of dots) { const X = Math.floor(p[0] + F.ox) - x0, Y = Math.floor(p[1] + F.oy) - y0; if (on) { for (const [a, b, c] of px) { const k = (Y + b) * w + X + a; if (X + a >= 0 && X + a < w && Y + b >= 0 && Y + b < h && on.includes(id[k]) && dep[k] <= p[2] + slack) img.px(X + a, Y + b, c); } continue; } if (X < 0 || Y < 0 || X >= w || Y >= h || dep[Y * w + X] > p[2] + slack) continue; for (const [a, b, c] of px) if (img.a(X + a, Y + b)) img.px(X + a, Y + b, c); }
      st.part((Q) => Q.blit(img, x0, y0), o.part || {}); const q = img.bounds() || { x: 0, y: 0, w: 1, h: 1 }; return { img, x0, y0, dep, id, box: [x0 + q.x - F.ox, y0 + q.y - F.oy, q.w, Math.min(q.h, F.oy - y0 - q.y)] };
    },
  };
  return api;
}
