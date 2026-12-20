// The craft: the second pass over the castle's beasts, oozes and haunted things (20 December 2026). The first pass built
// them from ball() ellipses, tube() thick lines and plate() rectangles (_wild.mjs, _dead.mjs); these painters draw the
// same rigs as a pixel artist would, with Straker (64 px, hip 32, neck 48) as the bar:
//
//   * a contour first: each body is a closed outline through hand-placed control points in the creature's own space
//     (x forward, y down, the floor on y = 0), smoothed by a Catmull-Rom spline and rasterised at the size and angle
//     the pose asks; the pose moves the control points (squash, lean, lag), never a finished bitmap
//   * a modelled form from that outline: inflate() raises the silhouette into a height field (distance from the edge,
//     softened), so every outline gets a believable volume lit by the one light (rig.mjs LIGHT, up and to the front);
//     model() quantises it into hard bands of one master ramp, with the lit rim, the turning-away core and the contact
//     shade on the floor row, and lets the painter set any pixel's tone by its height, its normal or its place
//   * hand-pixelled details as indexed grids (eyes, teeth, sockets, flames, warts) stamped at points that ride the body
//     (stamp: rows of characters, '.' empty, a palette of ramp steps), and specular windows stamped where the form
//     turns most to the light, so the glint is a shape and not a speck
//   * despeckle() last (no orphan pixels), then the frame's selective outline (Frame.finish)
// Skipped by tools/bake_packs.mjs (the leading underscore).
import { Img, clamp, lerp, grid } from '../px.mjs';
import { LIGHT } from '../rig.mjs';
export { sculpt, inlay, trim, rim, despeckle, audit, crumble, joint, lathe } from '../bosses/_forge.mjs';

export const ON = 0xffffffff;
// the light in the picture plane (x forward, y down) and toward the viewer
const L3 = LIGHT, L2 = (() => { const l = Math.hypot(LIGHT[0], LIGHT[1]); return [LIGHT[0] / l, LIGHT[1] / l]; })();
export { L2 };

// ---------------------------------------------------------------- contours
// a smooth curve through control points: closed (an outline) or open (a spine); n samples a span
export function spline(pts, closed = true, n = 6) {
  const m = pts.length, at = (i) => (closed ? pts[((i % m) + m) % m] : pts[clamp(i, 0, m - 1)]), out = [];
  const spans = closed ? m : m - 1;
  for (let i = 0; i < spans; i++) {
    const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * t3),
        0.5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * t3)]);
    }
  }
  if (!closed) out.push(pts[m - 1]);
  return out;
}
// a closed outline in frame pixels, rasterised into a mask the size of the layer
export function shape(L, pts, smooth = true) { const m = new Img(L.w, L.h); m.poly(smooth ? spline(pts) : pts, ON); return m; }
// masks combined: a | b, a - b, a & b
export const union = (a, ...more) => { const m = Img.from(a); for (const b of more) for (let i = 0; i < m.d.length; i++) if (b.d[i] >>> 24) m.d[i] = ON; return m; };
export const minus = (a, b) => { const m = Img.from(a); for (let i = 0; i < m.d.length; i++) if (b.d[i] >>> 24) m.d[i] = 0; return m; };
export const meet = (a, b) => { const m = Img.from(a); for (let i = 0; i < m.d.length; i++) if (!(b.d[i] >>> 24)) m.d[i] = 0; return m; };
// a tapered limb or stalk along an open spine: [[x, y, half-width], ...] -> closed outline
export function taper(spine, n = 5) {
  const s = spline(spine.map((p) => [p[0], p[1]]), false, n), w = spline(spine.map((p, i) => [i, p[2]]), false, n).map((q) => q[1]), left = [], right = [];
  for (let i = 0; i < s.length; i++) {
    const a = s[Math.max(0, i - 1)], b = s[Math.min(s.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, hw = Math.max(0.35, w[i] ?? 1);
    left.push([s[i][0] + nx * hw, s[i][1] + ny * hw]); right.push([s[i][0] - nx * hw, s[i][1] - ny * hw]);
  }
  return [...left, ...right.reverse()];
}

// ---------------------------------------------------------------- the form from the silhouette
// distance from the mask's edge (chamfer 3-4, px) over the whole layer
export function depth(m) {
  const w = m.w, h = m.h, D = new Float32Array(w * h);
  for (let i = 0; i < D.length; i++) D[i] = m.d[i] >>> 24 ? 1e4 : 0;
  const I = (x, y) => y * w + x, get = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : D[I(x, y)]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = I(x, y); if (!D[i]) continue; D[i] = Math.min(D[i], get(x - 1, y) + 3, get(x, y - 1) + 3, get(x - 1, y - 1) + 4, get(x + 1, y - 1) + 4); }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = I(x, y); if (!D[i]) continue; D[i] = Math.min(D[i], get(x + 1, y) + 3, get(x, y + 1) + 3, get(x + 1, y + 1) + 4, get(x - 1, y + 1) + 4); }
  for (let i = 0; i < D.length; i++) D[i] /= 3;
  return D;
}
// inflate(m, o): the silhouette blown up like a skin over a frame (a membrane: the height solves Laplace's equation
// with a steady push, zero on the outline), its square root making every round outline a true dome and every long one
// a rounded loaf, with no ridge down its middle and no facets. o.floor: the row of the floor (y in layer pixels): a
// form standing on the floor is cut by it, not rounded under (the mask is mirrored below that row while it solves).
// o.depth: how tall the dome stands for its width (1 a half sphere; less flatter). Returns { d (px from the edge),
// h (height), n: [nx, ny, nz] }.
export function inflate(m, o = {}) {
  const w = m.w, D = depth(m), b = m.bounds(); const N = new Float32Array(m.w * m.h * 3), Hh = new Float32Array(m.w * m.h);
  const out = { D, H: Hh, N, w, h: m.h, d: (x, y) => (x < 0 || y < 0 || x >= m.w || y >= m.h ? 0 : D[y * m.w + x]), n: (x, y) => { const i = (y * m.w + x) * 3; return [N[i], N[i + 1], N[i + 2]]; }, hgt: (x, y) => (x < 0 || y < 0 || x >= m.w || y >= m.h ? 0 : Hh[y * m.w + x]) };
  if (!b) return out;
  const fl = o.floor, y0 = b.y - 1, y1 = fl !== undefined ? Math.max(b.y + b.h, 2 * fl - b.y + 2) : b.y + b.h, x0 = b.x - 1, x1 = b.x + b.w, gw = x1 - x0 + 1, gh = y1 - y0 + 1;
  const inside = new Uint8Array(gw * gh), U = new Float32Array(gw * gh);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
    const x = x0 + i, y = y0 + j, my = fl !== undefined && y > fl ? 2 * fl - y : y;   // below the floor: the mirror of what is above it
    inside[j * gw + i] = m.a(x, my) ? 1 : 0;
  }
  const it = o.iter ?? Math.min(400, 40 + Math.max(gw, gh) * 6), wv = 1.85;
  for (let k = 0; k < it; k++) for (let j = 1; j < gh - 1; j++) for (let i = 1; i < gw - 1; i++) {
    const q = j * gw + i; if (!inside[q]) continue;
    const v = (U[q - 1] + U[q + 1] + U[q - gw] + U[q + gw] + 1) / 4; U[q] += wv * (v - U[q]);
  }
  let mx = 0; for (let q = 0; q < U.length; q++) if (inside[q] && U[q] > mx) mx = U[q];
  const half = Math.max(1, Math.min(gw, gh) / 2), k0 = (o.depth ?? 1) * half / Math.sqrt(mx || 1);   // a circle of radius r stands r tall
  const H = (i, j) => (i < 0 || j < 0 || i >= gw || j >= gh || !inside[j * gw + i] ? 0 : Math.sqrt(Math.max(0, U[j * gw + i])) * k0);
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue; const i = x - x0, j = y - y0, idx = y * w + x;
    const gx = (H(i + 1, j) - H(i - 1, j)) / 2, gy = (H(i, j + 1) - H(i, j - 1)) / 2, l = Math.hypot(gx, gy, 1);
    N[idx * 3] = -gx / l; N[idx * 3 + 1] = -gy / l; N[idx * 3 + 2] = 1 / l; Hh[idx] = H(i, j);
  }
  return out;
}
// how lit a normal is: 0 dark .. 1 full on, with a little ambient
export const lit = (n, amb = 0.18) => clamp(amb + (1 - amb) * Math.max(0, n[0] * L3[0] + n[1] * L3[1] + n[2] * L3[2]));
// model(L, m, R, o): fill mask m with ramp R as a lit form. o:
//   r, soft, floor, rise   as inflate()
//   lo, hi                 the ramp steps the light spans (default the whole ramp, minus the top step: kept for glints)
//   gamma                  > 1 keeps more of the body in the mid tones
//   rimW, rim              a lit rim `rimW` px deep where the edge faces the light (+rim steps)
//   core                   a core shadow step where the form turns from the light (lit < core)
//   bounce                 a lighter band of reflected floor light just inside the lower edge (+1 step), `bounceW` deep
//   contact                rows over the floor row that sink a step (the form's weight on the flags)
//   fn(x, y, step, f)      -> a step (number) or { c } colour or null: change one pixel (f: { d, n, v })
// Returns { m, f, peak: [x, y] (the most lit pixel: where the specular goes) }.
export function model(L, m, R, o = {}) {
  const f = inflate(m, o), lo = o.lo ?? 0, hi = o.hi ?? R.length - 2, g = o.gamma ?? 1, rimW = o.rimW ?? 1.2, w = m.w, h = m.h;
  // the tone of every pixel as a continuous step, softened (o.blur passes) so the bands it is cut into run clean
  const S = new Float32Array(w * h), V = new Float32Array(w * h), inM = (x, y) => x >= 0 && y >= 0 && x < w && y < h && m.d[y * w + x] >>> 24;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!inM(x, y)) continue; const i = y * w + x, v0 = lit(f.n(x, y), o.amb ?? 0.18); V[i] = v0; let t = lerp(lo, hi, Math.pow(v0, g));
    if (o.ao && o.floor !== undefined) { const k = 1 - (o.floor - y) / o.ao[0]; if (k > 0) t -= o.ao[1] * k * (hi - lo); }   // the floor shades the lowest part of the form
    if (o.tone) t = o.tone(x, y, t, { d: f.d(x, y), n: f.n(x, y), v: v0, h: f.hgt(x, y) });
    S[i] = t;
  }
  for (let pass = 0; pass < (o.blur ?? 1); pass++) {
    const C = Float32Array.from(S);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!inM(x, y)) continue; let s = 0, n = 0; for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) if (inM(x + k, y + j)) { const q = (y + j) * w + x + k; s += C[q] * (j || k ? 1 : 2); n += j || k ? 1 : 2; } S[y * w + x] = s / n; }
  }
  let peak = null, best = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!inM(x, y)) continue; const i = y * w + x;
    const d = f.d(x, y), n = f.n(x, y), v0 = V[i], face = n[0] * L2[0] + n[1] * L2[1];
    let s = Math.round(S[i]);
    if (o.rim && d < rimW && face > 0.35) s += o.rim;
    if (o.core !== undefined && v0 < o.core && d > 1) s -= 1;
    if (o.bounce && d >= 0.9 && d < (o.bounceW ?? 2.2) && n[1] > 0.35 && face < 0) s += o.bounce;
    if (o.contact && o.floor !== undefined && y > o.floor - o.contact) s -= 1;
    let c = null;
    if (o.fn) { const q = o.fn(x, y, s, { d, n, v: v0 }); if (q && typeof q === 'object') c = q.c; else if (typeof q === 'number') s = q; }
    if (!c) c = R[clamp(Math.round(s), 0, R.length - 1)];
    if (c) L.px(x, y, c);
    if (v0 > best && d >= 1) { best = v0; peak = [x, y]; }
  }
  return { m, f, peak };
}

// ---------------------------------------------------------------- hand-pixelled details
// a grid of characters stamped with its anchor `at` ([col, row] in the grid) on the point q; '.' is empty. pal maps a
// character to a colour. flip mirrors it about its anchor column. only(x, y) can keep it to a mask.
const GRIDS = new Map();
export function stamp(L, rows, pal, q, at = [0, 0], o = {}) {
  const key = rows.join('|') + '#' + Object.entries(pal).map(([k, v]) => k + v).join(','); let im = GRIDS.get(key); if (!im) { im = grid(rows, pal); GRIDS.set(key, im); }
  const x0 = Math.round(q[0]) - (o.flip ? im.w - 1 - at[0] : at[0]), y0 = Math.round(q[1]) - at[1];
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) {
    const c = im.d[y * im.w + (o.flip ? im.w - 1 - x : x)]; if (!(c >>> 24)) continue;
    const X = x0 + x, Y = y0 + y; if (o.only && !o.only(X, Y)) continue; L.px(X, Y, c);
  }
  return im;
}
// lay a rounded run of pixels along a polyline (a crease, a lip, a seam): every point rounded, no gaps
export function trace(L, pts, c, o = {}) {
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]))));
    for (let k = 0; k <= n; k++) { const x = Math.round(lerp(a[0], b[0], k / n)), y = Math.round(lerp(a[1], b[1], k / n)); if (o.only && !o.only(x, y)) continue; L.px(x, y, typeof c === 'function' ? c(x, y, (i + k / n) / (pts.length - 1)) : c); }
  }
}
// rotate a point about c by deg (screen: + turns clockwise, y down)
export const turn = (q, c, deg) => { const a = (deg * Math.PI) / 180, s = Math.sin(a), k = Math.cos(a), dx = q[0] - c[0], dy = q[1] - c[1]; return [c[0] + dx * k - dy * s, c[1] + dx * s + dy * k]; };
// a frame of reference: origin o, rotated by deg; at(x, y) -> frame point
export const frameOf = (o, deg = 0, sx = 1, sy = 1) => (x, y) => turn([o[0] + x * sx, o[1] + y * sy], o, deg);
// the pixels of a layer inside a mask only (clip what was drawn)
export function clip(L, m) { for (let i = 0; i < L.d.length; i++) if (!(m.d[i] >>> 24)) L.d[i] = 0; return L; }
