// The Castle Approach's surface kit (SURF builder): painting on a square torus S (64 or 128), master ramps only, one light from the
// upper right. The road is cut into black COLUMNAR BASALT (cool, blue-violet) and held up by CYCLOPEAN polygonal walls (a warmer
// grey, so the two read apart); blood-red cloth, blackened iron, black thorn, frost in the cracks. Everything wraps both ways.
//
// Painting is done in TONES: every pixel holds a ramp and a float tone on it; light is added as tone, and the picture is resolved
// to the ramp's colours once at the end (`img()`), so a lift never leaves the palette and bands stay hard.
import { Img, hash } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { idx } from '../env.mjs';
export { Img, hash, idx, E, Z };

// ---- ramps (every colour on ENV / ZOMBIE; composite ramps run dark to light and shift hue toward plum in the shadows)
export const BAS = [E.deep[0], E.deep[1], E.deep[2], E.deep[3], E.deep[4], E.deep[5], E.stone[4], E.stone[5], E.stone[6]];   // basalt 0..8
export const CYC = [E.deep[0], E.bark[1], E.bark[2], Z.gambeson[0], E.limeH[0], Z.gambeson[1], E.limeH[1], E.limeH[2], E.limeH[3]];   // cyclopean warm grey 0..8
export const RED = [E.deep[0], E.carpet[0], E.carpet[1], E.blood[1], E.carpet[2], E.blood[2], E.carpet[3], E.carpet[4]];   // blood-red cloth and paint 0..7
export const IR = E.iron, RU = Z.rust, BK = E.bark, LF = E.leaf, WD = E.wood, GR = E.grass, EA = E.earth, ST = E.stone, DP = E.deep, WA = E.water;
export const TURF = [E.deep[0], E.leaf[1], E.grass[1], E.leaf[3], E.grass[2], Z.ragB[1], E.grass[3], Z.ragB[2], Z.ragB[3]];   // wind-burnt turf 0..8
export const THORN = [E.deep[0], E.bark[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4]];   // black thorn 0..5
export const RIME = [E.stone[4], E.stone[5], E.stone[6], E.stone[7]];   // frost 0..3
export const OAK = [E.deep[0], E.wood[0], E.wood[1], E.wood[2], E.wood[3], E.wood[4]];   // weathered oak 0..5
export const GRIT = [E.deep[0], E.deep[1], Z.hose[0], E.deep[3], Z.hose[1], E.stone[3], Z.hose[2], E.stone[4], Z.hose[3], E.stone[5]];   // scree grit 0..9

export const L = [0.7071, -0.7071];   // the light: from the upper right (y runs down)
export const wrap = (a, n) => ((Math.round(a) % n) + n) % n;
export const wd = (d, S) => { d %= S; if (d > S / 2) d -= S; if (d < -S / 2) d += S; return d; };   // the shortest way round the torus
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// ---- the tone buffer
export class Tx {
  constructor(S, R, v) { this.S = S; this.R = new Array(S * S).fill(R); this.v = new Float32Array(S * S).fill(v); }
  i(x, y) { return wrap(y, this.S) * this.S + wrap(x, this.S); }
  set(x, y, R, v) { const k = this.i(x, y); this.R[k] = R; this.v[k] = v; return this; }
  add(x, y, d) { this.v[this.i(x, y)] += d; return this; }
  t(x, y) { return this.v[this.i(x, y)]; }
  r(x, y) { return this.R[this.i(x, y)]; }
  rect(x, y, w, h, R, v) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, R, typeof v === 'function' ? v(i, j) : v); return this; }
  lift(x, y, w, h, d) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.add(x + i, y + j, typeof d === 'function' ? d(i, j) : d); return this; }
  img() { const S = this.S, im = new Img(S, S); for (let k = 0; k < S * S; k++) im.d[k] = idx(this.R[k], this.v[k]); return im; }
}

// a smooth periodic field in about [-1, 1] over an S torus (whole-number frequencies only, so it wraps)
export function field(seed, S, n = 5, mf = 3) {
  const T = []; for (let k = 0; k < n; k++) { let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mf), fy = Math.round((hash(k, 2, seed) * 2 - 1) * mf); if (!fx && !fy) fx = 1; T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.3 * (Math.abs(fx) + Math.abs(fy)))]); }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos((6.2832 * (fx * x + fy * y)) / S + ph); return s / norm; };
}
// three hard bands of a field: -1, 0, +1 (clusters, never single pixels: the field is smooth)
export const band3 = (f, lo = -0.3, hi = 0.3) => (f < lo ? -1 : f > hi ? 1 : 0);
// a list of values summing to exactly S from a pattern (the last trimmed or folded into its neighbour)
export function fit(S, pat, seed = 1, min = 5) {
  const out = []; let t = 0, k = 0;
  while (t < S) { let w = typeof pat === 'function' ? pat(k, hash(k, 3, seed)) : pat[k % pat.length]; k++; if (t + w > S) w = S - t; out.push(w); t += w; }
  if (out.length > 1 && out[out.length - 1] < min) { const l = out.pop(); out[out.length - 1] += l; }
  return out;
}

// ---- the power diagram on a torus: polygonal blocks with straight sides (cyclopean work, talus slabs).
// seeds [{ x, y, w }] (w grows a cell). M(dx, dy) -> [u, v] an optional linear metric (stretched, tilted cells).
// Returns per pixel: id (its cell), d (distance to the cell's nearest side, in metric units), nx/ny (that side's outward normal, pixel space), nb (the cell across it).
export function pvor(S, seeds, M) {
  const N = S * S, id = new Int16Array(N), nb = new Int16Array(N), d = new Float32Array(N), nx = new Float32Array(N), ny = new Float32Array(N), n = seeds.length;
  const U = new Float32Array(n), V = new Float32Array(n), PX = new Float32Array(n), PY = new Float32Array(n), PW = new Float32Array(n);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let bi = 0, bp = Infinity;
    for (let s = 0; s < n; s++) { const dx = wd(seeds[s].x - x - 0.5, S), dy = wd(seeds[s].y - y - 0.5, S); PX[s] = dx; PY[s] = dy; const m = M ? M(dx, dy) : [dx, dy]; U[s] = m[0]; V[s] = m[1]; PW[s] = m[0] * m[0] + m[1] * m[1] - (seeds[s].w || 0); if (PW[s] < bp) { bp = PW[s]; bi = s; } }
    let bd = Infinity, bj = bi;
    for (let s = 0; s < n; s++) { if (s === bi) continue; const du = U[s] - U[bi], dv = V[s] - V[bi], len = Math.hypot(du, dv); if (len < 1e-6) continue; const dist = (PW[s] - bp) / (2 * len); if (dist < bd) { bd = dist; bj = s; } }
    const k = y * S + x, ex = PX[bj] - PX[bi], ey = PY[bj] - PY[bi], el = Math.hypot(ex, ey) || 1;
    id[k] = bi; nb[k] = bj; d[k] = bd; nx[k] = ex / el; ny[k] = ey / el;
  }
  return { S, id, nb, d, nx, ny, seeds };
}
// jittered seeds on a grid of cw x ch cells, weights w(k) (bigger = bigger block)
export function seedGrid(S, cw, ch, seed, jit = 0.8, w = () => 0, rowShift = 0.5) {
  const out = []; let k = 0;
  for (let gy = 0; gy < S / ch; gy++) for (let gx = 0; gx < S / cw; gx++) { const ox = (gy % 2) * cw * rowShift; out.push({ x: wrap(gx * cw + ox + cw / 2 + (hash(gx, gy, seed) - 0.5) * cw * jit, S), y: wrap(gy * ch + ch / 2 + (hash(gx, gy, seed + 1) - 0.5) * ch * jit, S), w: w(k, hash(gx, gy, seed + 2)) }); k++; }
  return out;
}
// paint a power diagram as fitted blocks: joints `jw` wide in tone `jt`, each block's tone base(i), the arris toward the light lit and
// the one away from it shadowed (o.lit, o.shade, o.bev), an optional pillow (o.pillow) and a per-pixel extra o.f(x, y, i, d)
export function blocks(T, V, R, base, o = {}) {
  const S = V.S, jw = o.jw ?? 0.55, jt = o.jt ?? 0.6, lit = o.lit ?? 1.6, sh = o.shade ?? 1.1, bev = o.bev ?? 2.2;
  const cx = new Float32Array(V.seeds.length), cy = new Float32Array(V.seeds.length), cn = new Float32Array(V.seeds.length);
  if (o.pillow) { const ax = new Float32Array(cx.length), ay = new Float32Array(cx.length); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = V.id[y * S + x], s = V.seeds[i]; ax[i] += wd(x - s.x, S); ay[i] += wd(y - s.y, S); cn[i]++; } for (let i = 0; i < cx.length; i++) { cx[i] = V.seeds[i].x + (cn[i] ? ax[i] / cn[i] : 0); cy[i] = V.seeds[i].y + (cn[i] ? ay[i] / cn[i] : 0); } }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const k = y * S + x, i = V.id[k], dd = V.d[k], b = V.nx[k] * L[0] + V.ny[k] * L[1], jwk = typeof jw === 'function' ? jw(x, y, i, V.nb[k]) : jw;
    if (dd < jwk) { T.set(x, y, o.JR || R, typeof jt === 'function' ? jt(x, y, i) : jt); continue; }
    let t = base(i);
    if (dd < jwk + 1) t += b > 0.25 ? lit : b < -0.25 ? -sh : 0;
    else if (dd < jwk + bev) t += b > 0.4 ? lit * 0.45 : b < -0.4 ? -sh * 0.55 : 0;
    if (o.pillow) { const rx = wd(x - cx[i], S), ry = wd(y - cy[i], S), q = (rx * L[0] + ry * L[1]) / Math.sqrt(cn[i] / 3.14 + 1); t += q > 0.45 ? o.pillow : q < -0.5 ? -o.pillow : 0; }
    if (o.f) t += o.f(x, y, i, dd) || 0;
    T.set(x, y, R, t);
  }
}

// ---- columnar basalt: prisms side by side, each faceted (a dark west face, the front face, a lit east face and its arris), broken
// across at random heights into segments with cup joints; a segment may have fallen out (a recess, its floor lit, its roof dark).
// o: widths (sum S), seed, base [3 tones], drop (chance a segment is gone), segLen [min, max]
export function prisms(T, o) {
  const S = T.S, sd = o.seed ?? 1, R = o.R || BAS, ws = o.widths, base = o.base || [3.3, 3.8, 4.3], segs = [];
  let x0 = o.x0 ?? 0;
  ws.forEach((w, c) => {
    const b = base[Math.floor(hash(c, 1, sd) * base.length)], fl = Math.max(2, Math.round(w * 0.2)), fr = Math.max(2, Math.round(w * 0.24));
    // cross joints for this prism (sum S), each segment its own small offset
    const lens = fit(S, (k, q) => (o.segLen ? o.segLen[0] + Math.floor(q * (o.segLen[1] - o.segLen[0])) : 14 + Math.floor(q * 30)), sd * 31 + c * 7, 8);
    let y0 = Math.floor(hash(c, 2, sd) * S);
    lens.forEach((h, s) => {
      const off = (hash(c, s, sd + 3) - 0.5) * 0.7, gone = hash(c, s, sd + 4) < (o.drop ?? 0.08) && h > 10;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const x = x0 + i, y = y0 + j; let t;
        if (i === 0) { T.set(x, y, R, 0.7); continue; }                        // the joint between prisms
        if (j === 0) { T.set(x, y, R, 0.9); continue; }                        // the cross joint
        if (i <= fl) t = b - 1.1; else if (i >= w - fr) t = b + (i === w - fr ? 1.9 : 1.0); else t = b;
        if (i === w - fr && (y + c * 5) % 11 > 7) t = b + 1.0;                 // the arris broken where it is worn
        if (j === 1 && i > 1) t += 1.1;                                       // the lip under the joint above (lit from over it)
        if (j === h - 1 && i > 0) t -= 0.7;                                   // the foot of the segment, a shade under
        t += off;
        if (gone) { // the segment has fallen out: the hole's back is dark, its floor (the top of the segment below) lit, its roof in shadow,
          //            the right-hand neighbour throws its shadow into it, the left-hand neighbour's flank shows lit
          t = b - 1.6; if (j >= h - 3) t = b + 1.4 - (j === h - 1 ? 0.8 : 0); else if (j < 4) t = b - 2.2; if (i >= w - 3 && j < h - 3) t = b - 2.3; if (i === 1 && j >= 4 && j < h - 3) t = b + 0.6;
        }
        T.set(x, y, R, t);
      }
      segs.push({ x: x0, y: y0, w, h, gone, b });
      y0 += h;
    });
    x0 += w;
  });
  return segs;
}

// ---- weathering: always in 2..4 px clusters
// a wet stain running down from (x, y0): `w` wide, darker by d, its edge stepping in as it fades
export function stain(T, x, y0, len, w, d = -1, sd = 1) {
  for (let j = 0; j < len; j++) { const f = j / len, ww = Math.max(2, Math.round(w * (1 - f * 0.45))), sx = Math.round(Math.sin(j * 0.13 + sd) * 1.2), a = f < 0.5 ? d : f < 0.8 ? d * 0.6 : d * 0.3;
    for (let i = 0; i < ww; i++) T.add(x + sx + i - (ww >> 1), y0 + j, a); }
}
// frost rime: a pale crust lying on a lip, 2 rows, `w` long, its ends tapering (tone v on RIME)
export function rime(T, x, y, w, v = 1.4) { for (let i = 0; i < w; i++) { T.set(x + i, y, RIME, v + (i > w * 0.6 ? 0.6 : 0)); if (i > 0 && i < w - 1) T.set(x + i, y - 1, RIME, v - 0.6 + (i > w * 0.6 ? 0.5 : 0)); } }
// a chip knocked off a block's corner: a small stepped triangle darker, its lower lip lit
export function chip(T, x, y, w, h, d = -1.4) { for (let j = 0; j < h; j++) for (let i = 0; i < w - Math.round((j * w) / h); i++) T.add(x + i, y + j, d); for (let i = 0; i < w - 1; i++) T.add(x + i, y + h, 0.8); }
// a straight run of pixels set (Bresenham)
export function line(T, x0, y0, x1, y1, R, v) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy, k = 0;
  for (;;) { T.set(x0, y0, R, typeof v === 'function' ? v(k++, x0, y0) : v); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}

// ---- Velscour's mark, the two FLAME HORNS: two horns rising from one root, swept out and up, each tipped in a tongue of flame.
// Hand-pixelled at three sizes; 'X' is the device, 'h' its lit edge (upper right of each stroke).
export const HORNS = {
  s: ['X.....X', 'X.....X', 'XX...XX', '.X...X.', '.XX.XX.', '..XXX..', '...X...', '..XXX..'],
  m: ['.X.......X.', 'XX.......XX', 'X..X...X..X', 'XX.X...X.XX', '.XXX...XXX.', '.XXX...XXX.', '..XXX.XXX..', '...XXXXX...', '....XXX....', '.....X.....', '....XXX....'],
  l: ['..X.........X..', '.XX.........XX.', '.X..X.....X..X.', 'XX..X.....X..XX', 'X.XX.......XX.X', 'XX.X.......X.XX', '.XXX.......XXX.', '.XXXX.....XXXX.', '..XXX.....XXX..', '..XXXX...XXXX..', '...XXXX.XXXX...', '....XXXXXXX....', '.....XXXXX.....', '......XXX......', '.....XXXXX.....', '....XX...XX....'],
};
// stamp the mark centred on cx with its top at y: f(x, y, lit) returns [R, v] or sets the pixel itself
export function horns(T, cx, y, size, f) {
  const g = HORNS[size], w = g[0].length, x0 = cx - (w >> 1);
  g.forEach((row, j) => { for (let i = 0; i < w; i++) { if (row[i] !== 'X') continue; const lit = !(g[j - 1] && g[j - 1][i] === 'X') || !(row[i + 1] === 'X'); const r = f(x0 + i, y + j, lit, i, j); if (r) T.set(x0 + i, y + j, r[0], r[1]); } });
  return { x0, w, h: g.length };
}

// ---- cloth: a banner hung from a rod, folds as hard vertical bands (light, mid, dark), the mark painted on it following the folds.
// o: tail 'swallow' | 'point' | 'square', folds (count), phase, device size, border tone
export function banner(T, x, y, w, h, o = {}) {
  const tail = o.tail || 'swallow', nf = o.folds ?? 3, ph = o.phase ?? 0, b = o.base ?? 3.6, cx = x + (w >> 1), dev = o.device ?? 'm';
  const foldT = (i) => { const u = (i + 0.5) / w, s = Math.sin((u * nf + ph) * 6.2832); return s > 0.55 ? 1.1 : s > -0.1 ? 0.2 : s > -0.7 ? -0.8 : -1.6; };
  const foot = (i) => { const u = (i + 0.5) / w; if (tail === 'square') return h; if (tail === 'point') return h - Math.round(Math.abs(u - 0.5) * 2 * (h * 0.14)); const v = Math.abs(u - 0.5) * 2; return h - Math.round((1 - v) * h * 0.16); };
  for (let i = 0; i < w; i++) { const fh = foot(i), sway = 0; for (let j = 0; j < fh; j++) {
    let t = b + foldT(i); if (i === 0) t -= 0.6; if (i === w - 1) t += 0.5;
    const edge = i < 2 || i >= w - 2 || j >= fh - 2;
    if (o.border !== false && edge && j > 3) t = Math.min(t, b - 1.3) + (i >= w - 2 ? 0.6 : 0);
    if (j < 4) t = b + (j === 0 ? 1.4 : j === 3 ? -1.4 : 0.4) + (i === w - 1 ? 0.5 : 0);   // the sleeve round the rod
    T.set(x + i + sway, y + j, RED, t);
  } }
  if (dev) { const g = HORNS[dev], gw = g[0].length; horns(T, cx, y + (o.devY ?? 10), dev, (px, py, lit, i) => { const f = foldT(px - x); return [BAS, 0.8 + (f > 0.5 ? 1.2 : f > 0 ? 0.6 : 0) + (lit && f > 0 ? 0.6 : 0)]; }); }
  return { cx, foot };
}
// an iron rod with a knob at each end, on two wall brackets (an L of flat bar into the wall), lit on its top
export function rod(T, x, y, w) {
  for (let i = 0; i < w; i++) { T.set(x + i, y, IR, 3.4); T.set(x + i, y + 1, IR, 1.6); }
  for (const kx of [x - 2, x + w]) { T.rect(kx, y - 1, 2, 4, IR, (i, j) => 2.4 + (j === 0 ? 1 : 0) + (i === 1 ? 0.8 : 0) - (j === 3 ? 1 : 0)); }
  for (const bx of [x + 2, x + w - 4]) { T.rect(bx, y - 4, 2, 4, IR, (i, j) => 2 + (i === 1 ? 1 : 0)); T.rect(bx - 1, y - 5, 4, 2, IR, (i, j) => 1.6 + (j === 0 ? 1 : 0)); }
}
// an iron spike set in a coping: a square shaft rising `h` rows from (x, yb) to a leaf-shaped head; lean -1 / 0 / 1 bends it
export function spike(T, x, yb, h, lean = 0, broken = false) {
  const top = yb - h; for (let y = yb; y > top + (broken ? 0 : 4); y--) { const dx = lean && y < yb - h * 0.45 ? lean : 0; T.set(x + dx, y, IR, 2.2); T.set(x + dx + 1, y, IR, 3.6); }
  if (broken) { T.set(x, top, IR, 3.8); T.set(x + 1, top, IR, 2.6); return; }
  const hx = x + (lean || 0); const head = [[0, 1], [-1, 2], [-1, 2], [0, 1]];   // a leaf head: 4 rows, widest in the middle
  head.forEach(([a, w], k) => { const yy = top + k; for (let i = a; i < a + w + 1; i++) T.set(hx + i, yy, IR, i <= 0 ? 2.4 : 4.2); });
  T.set(hx, top - 1, IR, 4); T.set(hx + 1, top - 1, IR, 4.8);
}

// ---- hewn faces: each block of a power diagram split into k flat facets (a second, tiny diagram inside it); a facet turned toward
// the light is a band lighter, one turned away a band darker. Returns f(x, y, i) -> tone offset (hard steps, planar, never blotchy).
export function facets(V, k = 3, amp = 0.6, sd = 1, spread = 0.7) {
  const S = V.S, n = V.seeds.length, cnt = new Float32Array(n), sx = new Float32Array(n), sy = new Float32Array(n);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = V.id[y * S + x]; cnt[i]++; }
  const F = []; for (let i = 0; i < n; i++) { const r = Math.sqrt(cnt[i] / 3.14) * spread, list = [];
    for (let f = 0; f < k; f++) { const a = hash(i, f, sd) * 6.2832, rr = r * (0.25 + 0.75 * hash(i, f, sd + 1)), q = hash(i, f, sd + 2) * 2 - 1;
      list.push([V.seeds[i].x + Math.cos(a) * rr, V.seeds[i].y + Math.sin(a) * rr, q > 0.35 ? amp : q < -0.35 ? -amp : 0]); } F.push(list); }
  return (x, y, i) => { let b = Infinity, o = 0; for (const [fx, fy, t] of F[i]) { const d = wd(fx - x, S) ** 2 + wd(fy - y, S) ** 2; if (d < b) { b = d; o = t; } } return o; };
}
// seeds scattered with a minimum spacing (a dart throw on the torus), weights w(k, q)
export function scatter(S, n, minD, sd, w = () => 0) {
  const out = []; for (let k = 0, tries = 0; out.length < n && tries < n * 60; tries++, k++) { const x = hash(k, 1, sd) * S, y = hash(k, 2, sd) * S;
    if (out.every((p) => wd(p.x - x, S) ** 2 + wd(p.y - y, S) ** 2 >= minD * minD)) out.push({ x, y, w: w(out.length, hash(k, 3, sd)) }); }
  return out;
}
// roll a tone buffer by (dx, dy) on its torus (a wall's seam may fall anywhere; put it where neighbours agree)
export function roll(T, dx, dy) { const S = T.S, R = T.R.slice(), v = T.v.slice(); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = y * S + x, k2 = wrap(y + dy, S) * S + wrap(x + dx, S); T.R[k2] = R[k]; T.v[k2] = v[k]; } return T; }
// chunky chiselled facets for a rock face: each cell of a fine power diagram lit on the edges that face the moon, shaded on the others
export function chisel(V, lit = 0.8, sh = 0.7, jit = 0.3, sd = 1) { const S = V.S; return (x, y) => { const k = wrap(y, S) * S + wrap(x, S), b = V.nx[k] * L[0] + V.ny[k] * L[1], i = V.id[k]; let t = (hash(i, 7, sd) - 0.5) * 2 * jit; if (V.d[k] < 1.1) t += b > 0.2 ? lit : b < -0.2 ? -sh : 0; return t; }; }

// natural rock in beds: partings that wander (never ruled), each bed lit on its top lip; joints that step and stop short; the faces in
// two planes and broad weathered patches (no ashlar: nothing here is cut square)
export function rockBeds(T, S, y0, y1, sd, base = [2.8, 3.2, 3.6], R = BAS) {
  const F = field(sd, S, 4, 2), G = field(sd + 1, S, 5, 4), H = field(sd + 2, S, 3, 2), beds = fit(y1 - y0, (k, q) => 15 + Math.floor(q * 14), sd, 10), cum = [0];
  for (const h of beds) cum.push(cum[cum.length - 1] + h);
  const part = (k, x) => (k === 0 ? y0 : k === beds.length ? y1 : y0 + cum[k] + Math.round(F(x + k * 37, k * 11) * 3));
  for (let x = 0; x < S; x++) for (let k = 0; k < beds.length; k++) { const ya = part(k, x), yb = part(k + 1, x), bb = base[Math.floor(hash(k, 1, sd) * base.length)];
    for (let y = ya; y < yb; y++) { const j = y - ya; let t = bb + 0.4 * band3(G(x, y), -0.35, 0.4) + (H(x + k * 17, y) > 0.3 ? 0.4 : 0);
      if (j === 0 && k > 0) t = 0.9; else if (j === 1 && k > 0) t = bb + 1.2; else if (y === yb - 1) t -= 0.6;
      T.set(x, y, R, t); } }
  beds.forEach((h, k) => { let x = Math.floor(hash(k, 2, sd) * 30); while (x < S) { const reach = 0.4 + hash(x, k, sd + 3) * 0.6, ya = part(k, x) + 1, yb = Math.round(ya + (h - 1) * reach);
      for (let y = ya; y < yb; y++) { const xx = x + Math.round(G(x, y) * 1.6); T.set(xx, y, R, 0.9); T.add(xx + 1, y, 0.7); }
      x += 20 + Math.floor(hash(x, k, sd + 4) * 34); } });
}


// ---- joint nets: masonry and rock drawn from polylines (not cells). tnet measures, per pixel of the torus, the distance to the nearest
// line and the way to it (the stone edge's outward normal); label() numbers the stones between the joints.
export function tnet(S, lines, R = 4) {
  const N = S * S, d = new Float32Array(N).fill(99), nx = new Float32Array(N), ny = new Float32Array(N);
  for (const P of lines) for (let k = 0; k + 1 < P.length; k++) { const [ax, ay] = P[k], [bx, by] = P[k + 1], dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1e-9;
    for (let y = Math.floor(Math.min(ay, by) - R); y <= Math.ceil(Math.max(ay, by) + R); y++) for (let x = Math.floor(Math.min(ax, bx) - R); x <= Math.ceil(Math.max(ax, bx) + R); x++) {
      const px = x + 0.5, py = y + 0.5; let u = ((px - ax) * dx + (py - ay) * dy) / L2; u = u < 0 ? 0 : u > 1 ? 1 : u;
      const qx = ax + u * dx - px, qy = ay + u * dy - py, dd = Math.hypot(qx, qy), k2 = wrap(y, S) * S + wrap(x, S);
      if (dd < d[k2]) { d[k2] = dd; nx[k2] = dd ? qx / dd : 0; ny[k2] = dd ? qy / dd : 0; } } }
  return { S, d, nx, ny };
}
export function label(N, jw = 0.7) { const S = N.S, id = new Int32Array(S * S).fill(-1); let n = 0;
  for (let k0 = 0; k0 < S * S; k0++) { if (id[k0] >= 0 || N.d[k0] < jw) continue; const st = [k0]; id[k0] = n;
    while (st.length) { const k = st.pop(), x = k % S, y = (k / S) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k2 = wrap(y + dy, S) * S + wrap(x + dx, S); if (id[k2] < 0 && N.d[k2] >= jw) { id[k2] = n; st.push(k2); } } }
    n++; }
  return id; }
// coursed polygonal masonry on the torus: n wandering bed joints (kinked, never level for long) and slanting head joints that kink once,
// so every stone is a many-sided polygon but the courses still read. Returns the polylines.
export function polyNet(S, n, sd, o = {}) {
  const ch = S / n, beds = [], lines = [], kk = o.kinks ?? 4, wan = o.wander ?? 0.55, m = o.heads ?? 3;
  const bedY = (P, x) => { x = ((x % S) + S) % S; for (let k = 0; k + 1 < P.length; k++) if (x >= P[k][0] && x <= P[k + 1][0]) return P[k][1] + (P[k + 1][1] - P[k][1]) * (x - P[k][0]) / (P[k + 1][0] - P[k][0] || 1); return P[0][1]; };
  for (let c = 0; c < n; c++) { const pts = []; for (let i = 0; i <= kk; i++) { const x = i * S / kk + (i && i < kk ? (hash(c, i, sd) - 0.5) * (S / kk) * 0.5 : 0); pts.push([x, i === kk ? pts[0][1] : c * ch + (hash(c, i + 20, sd) - 0.5) * ch * wan]); }
    beds.push(pts); lines.push(pts); }
  for (let c = 0; c < n; c++) { const up = beds[c], dn = beds[(c + 1) % n], off = c + 1 === n ? S : 0, mh = Array.isArray(m) ? m[c % m.length] : m;
    for (let h = 0; h < mh; h++) { const x = (h + 0.15 + hash(c, h + 40, sd) * 0.7) * S / mh, lean = (hash(c, h + 60, sd) - 0.5) * ch * 0.8, y0 = bedY(up, x), y1 = bedY(dn, x + lean) + off;
      lines.push([[x, y0], [x + lean * 0.5 + (hash(c, h + 80, sd) - 0.5) * 5, y0 + (y1 - y0) * (0.35 + hash(c, h + 90, sd) * 0.3)], [x + lean, y1]]); } }
  return lines;
}
// paint the stones of a net: base(id) per stone, a lit bevel where its edge faces the moon, a dark one where it faces away, joints jt
export function netPaint(T, N, id, R, base, o = {}) { const S = N.S, jw = o.jw ?? 0.7;
  for (let k = 0; k < S * S; k++) { const x = k % S, y = (k / S) | 0; if (o.mask && !o.mask(x, y)) continue;
    if (id[k] < 0) { T.set(x, y, o.JR || R, typeof o.jt === 'function' ? o.jt(x, y) : o.jt ?? 0.8); continue; }
    const dl = N.nx[k] * L[0] + N.ny[k] * L[1]; let v = base(id[k], x, y);
    if (N.d[k] < (o.bev ?? 1.8)) v += dl > 0.3 ? (o.lit ?? 1.1) : dl < -0.3 ? -(o.shade ?? 0.8) : 0;
    if (o.f) v += o.f(x, y, id[k], N.d[k]); T.set(x, y, R, v); } }
// flat planes for the stones of a labelled net: each stone cut by one straight line near its middle (two for a big one), the side
// whose plane faces the moon a step lighter, the other a step darker: hard steps, never a gradient. f(x, y, id) -> tone offset
export function stoneFacets(id, S, sd, amp = 0.5) {
  let n = 0; for (let k = 0; k < S * S; k++) if (id[k] >= n) n = id[k] + 1;
  const rx = new Int32Array(n).fill(-1), ry = new Int32Array(n), sx = new Float32Array(n), sy = new Float32Array(n), c = new Float32Array(n);
  for (let k = 0; k < S * S; k++) { const i = id[k]; if (i < 0) continue; const x = k % S, y = (k / S) | 0; if (rx[i] < 0) { rx[i] = x; ry[i] = y; } sx[i] += wd(x - rx[i], S); sy[i] += wd(y - ry[i], S); c[i]++; }
  const F = []; for (let i = 0; i < n; i++) { const cx = rx[i] + sx[i] / (c[i] || 1), cy = ry[i] + sy[i] / (c[i] || 1), r = Math.sqrt(c[i] / 3.14), cuts = [];
    for (let q = 0; q < (c[i] > 900 ? 2 : 1); q++) { const a = hash(i, 1 + q, sd) * Math.PI * 2, nx = Math.cos(a), ny = Math.sin(a), lit = nx * L[0] + ny * L[1];
      cuts.push([nx, ny, (hash(i, 5 + q, sd) - 0.5) * r * 0.7, lit > 0.2 ? amp : lit < -0.2 ? -amp : amp * 0.5]); }
    F.push([cx, cy, cuts]); }
  return (x, y, i) => { if (i < 0 || !F[i]) return 0; const [cx, cy, cuts] = F[i], dx = wd(x - cx, S), dy = wd(y - cy, S); let t = 0; for (const [nx, ny, o, a] of cuts) if (dx * nx + dy * ny > o) t += a; return t; };
}
// composite a scratch buffer (cells left null are empty) onto T; f(R, v, x, y) may change each pixel ([R, v])
export function stamp(T, P, f) { const S = T.S; for (let k = 0; k < S * S; k++) { if (P.R[k] === null) continue; let r = [P.R[k], P.v[k]]; if (f) r = f(r[0], r[1], k % S, (k / S) | 0) || r; T.R[k] = r[0]; T.v[k] = r[1]; } }
