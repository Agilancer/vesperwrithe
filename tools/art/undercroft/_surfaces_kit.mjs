// The Undercroft's surface kit (a copy of the Keep's, with the cellar's ramps and a few more brushes added at the foot): painting on a 64 x 64 torus (everything wraps), masonry laid in 8 px courses, bevelled boxes, grain.
// Master ramps only; the light is the castle's, from the upper right: a lit top arris, a lit east edge, a shaded foot and west.
import { Img, hash } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
import { idx } from '../env.mjs';
export { Img, hash, idx, E, Z, HP };
export const HL = E.hall, ST = E.stone, DP = E.deep, WD = E.wood, IR = E.iron, CP = E.carpet, GD = E.gold, MB = E.marble, EA = E.earth;
export const FB = Z.fleshB, FC = Z.fleshC, GM = Z.gambeson, DT = Z.dirt, BL = E.blood, PO = E.pool, SH = Z.shroud;
export const BZ = E.bronze, GR = E.grass, LF = E.leaf, SK = E.sky, BN = Z.bone, SL = HP.steel, LE = HP.leather, RU = HP.rust, FL = E.flame, WX = E.wax, BK = E.bark, GL = E.glass, GG = E.glassG, GRd = E.glassR, VG = E.verdigris, RG = Z.ragB;

export const M = (v) => ((Math.round(v) % 64) + 64) % 64;
export const P = (im, x, y, c) => { im.d[M(y) * 64 + M(x)] = c; };
export const Gt = (im, x, y) => im.d[M(y) * 64 + M(x)];
export const rect = (im, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
export const canvas = (R, t) => { const im = new Img(64, 64); im.d.fill(idx(R, t)); return im; };
export const rampOf = (c) => { for (const R of RAMPS) { const i = R.indexOf(c); if (i >= 0) return [R, i]; } return null; };
const RAMPS = [Z.fleshB, Z.fleshC, Z.gambeson, Z.dirt, Z.shroud, E.blood, HL, ST, DP, WD, IR, CP, GD, MB, EA, BZ, GR, LF, SK, BN, SL, LE, RU, FL, WX, BK, GL, GG, GRd, VG, RG];
// shift a painted pixel along its own ramp (stays on the palette)
export const shift = (im, x, y, d) => { const c = Gt(im, x, y), e = rampOf(c); if (e) P(im, x, y, idx(e[0], e[1] + d)); };
// toroidal signed distance
export const sd = (a, p = 64) => { a = ((a % p) + p) % p; return a > p / 2 ? a - p : a; };
export const td = (a, b) => Math.abs(sd(a - b));

// a bevelled block: lit top row (hi), lit east column (e), shaded foot (lo) and west (w)
export function box(im, x, y, w, h, R, b, o = {}) {
  const hi = o.hi ?? 1, lo = o.lo ?? 1, e = o.e ?? 0, wt = o.w ?? 0;
  rect(im, x, y, w, h, (i, j) => { let t = b; if (j === 0) t += hi; else if (j === h - 1) t -= lo; if (i === w - 1) t += e; else if (i === 0) t -= wt; if (o.t) t += o.t(i, j); return idx(R, t); });
}
// straight grain streaks (a cluster, not a speckle), v = running down
export function streaks(im, x, y, w, h, R, b, seed, n, o = {}) {
  const v = o.v ?? false, len = o.len ?? [4, 10], dt = o.dt ?? [-1, 1];
  for (let k = 0; k < n; k++) {
    const L = len[0] + Math.floor(hash(k, 1, seed) * (len[1] - len[0] + 1)), lx = Math.floor(hash(k, 2, seed) * w), ly = Math.floor(hash(k, 3, seed) * h), t = b + (hash(k, 4, seed) < 0.5 ? dt[0] : dt[1]);
    for (let s = 0; s < L; s++) { const xx = v ? lx : lx + s, yy = v ? ly + s : ly; if (xx < w && yy < h) P(im, x + xx, y + yy, idx(R, t)); }
  }
}
// a blob of tone, rows like 'xxx|xxxx|.xx'
export function blob(im, x, y, rows, c) { rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'x') P(im, x + i, y + j, c); }); }
export const glyph = (im, x, y, rows, pal) => { rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) P(im, x + i, y + j, c); } }); };
// a 2 x 2 rivet / nail head, lit at the top right, a dark foot
export function rv(im, x, y, R = IR, o = {}) {
  P(im, x, y, R[o.lo ?? 3]); P(im, x + 1, y, R[o.hi ?? 4]); P(im, x, y + 1, R[1]); P(im, x + 1, y + 1, R[2]);
  if (o.shadow !== false) { P(im, x, y + 2, R[0]); P(im, x - 1, y + 1, R[0]); }
}
// a round boss of radius r, lit from the upper right
export function dome(im, cx, cy, r, R, b, o = {}) {
  for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) {
    const d = Math.hypot(x + 0.5, y + 0.5); if (d > r + 0.3) continue;
    const nz = Math.sqrt(Math.max(0, 1 - (d / (r + 0.3)) ** 2)), l = ((x + 0.5) * 0.5 - (y + 0.5) * 0.6) / (r + 0.3) + nz * 0.62;
    P(im, cx + x, cy + y, idx(R, b + (d > r - 0.5 ? -1 : l > 0.85 ? 2 : l > 0.55 ? 1 : l > 0.2 ? 0 : -1) + (o.d || 0)));
  }
}
// a polygon (cx, cy form), filled with c or fn(x, y)
export function poly(im, pts, c) {
  let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = [];
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
    xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) P(im, x, y, typeof c === 'function' ? c(x, y) : c); }
}
export function line(im, x0, y0, x1, y1, c) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
  for (;;) { P(im, x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}

// Masonry in courses. rows = [[h, [widths...], offset], ...]; each block is (w - 1) x (h - 1) of face with a one pixel joint to the east and the south.
// o: R ramp, base tone, joint tone, top / east / foot / west (the bevel), vary(bx, by) -> tone shift, seed, chip (share of blocks with a bitten corner),
// pit (share with a pitted cluster), face(i, j, w, h, bx, by) -> tone shift inside a block.
export function masonry(rows, R, o = {}) {
  const im = canvas(R, o.joint ?? (o.base ?? 3) - 2), seed = o.seed ?? 1, base = o.base ?? 3; let y0 = 0;
  const blocks = [];
  for (const [h, ws, off] of rows) { let x0 = off || 0; for (const w of ws) { blocks.push([x0, y0, w, h]); x0 += w; } y0 += h; }
  for (const [x, y, w, h] of blocks) {
    const hv = hash(x, y, seed), v = o.vary ? o.vary(x, y, hv) : (hv < 0.16 ? -1 : hv > 0.86 ? 1 : 0);
    for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) {
      let t = base + v; if (j === 0) t += o.top ?? 1; else if (j === h - 2) t -= o.foot ?? 1; if (i === w - 2) t += o.east ?? 1; else if (i === 0) t -= o.west ?? 0;
      if (o.face) t += o.face(i, j, w - 1, h - 1, x, y);
      P(im, x + i, y + j, idx(R, t));
    }
    const c = hash(x, y, seed + 3);
    if (o.chip && c < o.chip) { const right = hash(x, y, seed + 4) < 0.5, cx = right ? x + w - 5 : x, bt = (o.top ?? 1), n = 2 + Math.floor(hash(x, y, seed + 5) * 2);
      for (let j = 0; j < n; j++) for (let i = 0; i < n - j + 1; i++) P(im, right ? cx + 3 - i + 1 : cx + i, y + j, idx(R, (o.joint ?? base - 2) + (j === n - 1 ? 1 : 0))); }
    if (o.pit && hash(x, y, seed + 6) < o.pit) { const px = x + 3 + Math.floor(hash(x, y, seed + 7) * Math.max(1, w - 9)), py = y + 2 + Math.floor(hash(x, y, seed + 8) * Math.max(1, h - 5)); P(im, px, py, idx(R, base + v - 2)); P(im, px + 1, py, idx(R, base + v - 2)); P(im, px + 1, py + 1, idx(R, base + v + 1)); P(im, px + 2, py + 1, idx(R, base + v + 1)); }
  }
  return { im, blocks };
}
// widths that sum to 64 from a rotating plan; each course has its own, so no joint stacks on the one beneath
export const planRow = (ws, off = 0, h = 8) => [h, ws, off];

// The texture repeats, so where it is cut is free: if the cut falls on a joint or a cornice, roll the picture to the calmest seam.
const dd = (a, b) => Math.abs((a & 255) - (b & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255));
export function settle(im) {
  const col = (x0, x1) => { let s = 0; for (let y = 0; y < 64; y++) s += dd(im.d[y * 64 + M(x0)], im.d[y * 64 + M(x1)]); return s / 64; };
  const row = (y0, y1) => { let s = 0; for (let x = 0; x < 64; x++) s += dd(im.d[M(y0) * 64 + x], im.d[M(y1) * 64 + x]); return s / 64; };
  let tx = 0, ty = 0; for (let x = 0; x < 63; x++) tx += col(x, x + 1); for (let y = 0; y < 63; y++) ty += row(y, y + 1);
  let rx = 0, ry = 0;
  if (col(63, 0) > (tx / 63) * 1.6 + 8) { let b = 1e9; for (let s = 0; s < 64; s++) { const c = col(s - 1, s); if (c < b) { b = c; rx = s; } } }
  if (row(63, 0) > (ty / 63) * 1.6 + 8) { let b = 1e9; for (let s = 0; s < 64; s++) { const c = row(s - 1, s); if (c < b) { b = c; ry = s; } } }
  if (!rx && !ry) return im;
  const out = new Img(64, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) out.d[y * 64 + x] = im.d[M(y + ry) * 64 + M(x + rx)];
  return out;
}

// A plan of n courses h high, stones lo..hi wide, each course summing to 64; no joint within `gap` of a joint in the course beneath
// (the plan wraps: the last course sits under the first). Deterministic by seed.
export function coursePlan(n, h, lo, hi, seed, gap = 6) {
  const joints = (ws, off) => { const s = []; let x = off; for (const w of ws) { s.push(((x % 64) + 64) % 64); x += w; } return s; };
  const near = (a, b) => a.some((p) => b.some((q) => { const d = Math.abs(p - q); return Math.min(d, 64 - d) < gap; }));
  const rows = []; let prev = null;
  for (let k = 0; k < n; k++) { let best = null;
    for (let t = 0; t < 400; t++) { const ws = []; let s = 0, j = 0; while (s < 64) { const left = 64 - s; let w = lo + Math.floor(hash(k, t * 31 + j, seed) * (hi - lo + 1)); if (w > left) w = left; if (left - w > 0 && left - w < lo) w = left; ws.push(w); s += w; j++; }
      if (ws.some((w) => w < lo * 0.6)) continue; const off = Math.floor(hash(k, t * 17 + 5, seed + 1) * 64), jn = joints(ws, off);
      if (prev && near(jn, prev)) continue; if (k === n - 1 && near(jn, joints(rows[0][1], rows[0][2]))) continue; best = [ws, off]; break; }
    if (!best) { const ws = [lo + 8, 64 - lo - 8]; best = [ws, Math.floor(hash(k, 0, seed) * 64)]; }
    rows.push([h, best[0], best[1]]); prev = joints(best[0], best[1]); }
  return rows;
}

// weathering clusters inside blocks: a patch shifts the stone one step along its own ramp (never a speckle: every shape is 2+ px thick)
const CLS = ['.xxx.|xxxxx|.xxx.', 'xxxx|.xxxx|..xx', 'xx|xx|xx', '.xxxxx.|xxxxxxx|..xxx..', 'xxx.|xxxx|.xxx', 'xxxxxx|.xxxx.', 'x.|xx|xx|.x'].map((s) => s.split('|'));
export function wear(im, blocks, o = {}) {
  const share = o.share ?? 0.5, seed = o.seed ?? 5, dark = o.dark ?? 0.65;
  for (const [x, y, w, h] of blocks) {
    if (hash(x, y, seed) >= share || w < 10 || h < 6) continue;
    const cl = CLS[Math.floor(hash(x, y, seed + 1) * CLS.length)], cw = cl[0].length, ch = cl.length;
    const px = x + 1 + Math.floor(hash(x, y, seed + 2) * Math.max(1, w - cw - 3)), py = y + 1 + Math.floor(hash(x, y, seed + 3) * Math.max(1, h - ch - 2)), s = hash(x, y, seed + 4) < dark ? -1 : 1;
    cl.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'x') shift(im, px + i, py + j, s); });
  }
}
// vertical runs of damp / soot: a stripe d wide from (x, y) down len, one step darker (a cluster, wavering by whole pixels)
export function drip(im, x, y, len, d = 2, s = -1, wob = 0) { for (let j = 0; j < len; j++) { const k = wob && j > len * 0.4 && j % 5 === 4 ? 1 : 0; for (let i = 0; i < d; i++) shift(im, x + i + k, y + j, s); } }

// Shade a mask of inlay / paint into bevelled metal: lit on its top and east edges, shaded on its foot and west. mask(x, y) -> bool on the torus.
export function inlay(im, mask, R, o = {}) {
  const hi = o.hi ?? 3, mid = o.mid ?? 2, lo = o.lo ?? 1;
  const m = new Uint8Array(64 * 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) m[y * 64 + x] = mask(x, y) ? 1 : 0;
  const g = (x, y) => m[M(y) * 64 + M(x)];
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { if (!g(x, y)) continue; P(im, x, y, R[!g(x, y - 1) || !g(x + 1, y) ? hi : !g(x, y + 1) || !g(x - 1, y) ? lo : mid]); }
}
// a wandering 1 px vein from (x, y), n steps: heading drifts by whole pixels, straight runs of 2 to 5
export function vein(im, x, y, n, seed, c, hd = 0) {
  const dirs = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]; let cx = x, cy = y, k = 0;
  while (k < n) { const run = 2 + Math.floor(hash(k, seed, 3) * 4), [dx, dy] = dirs[((hd % 8) + 8) % 8]; for (let r = 0; r < run && k < n; r++, k++) { cx += dx; cy += dy; P(im, cx, cy, typeof c === 'function' ? c(k) : c); } hd += hash(k, seed, 4) < 0.5 ? -1 : hash(k, seed, 5) < 0.5 ? 0 : 1; }
}

// a clump of straw or rushes: n parallel strands of length L lying along angle a, two px apart across, each a clean straight run
export function clump(im, x, y, a, n, L, cols, seed = 1) {
  const dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  for (let k = 0; k < n; k++) { const off = (k - (n - 1) / 2) * 2.2 + (hash(k, seed, 2) - 0.5), l = L - 1 + Math.floor(hash(k, seed, 3) * 4), sh = (hash(k, seed, 4) - 0.5) * 5, aa = a + (hash(k, seed, 5) - 0.5) * 0.22;
    const sx = x + nx * off + dx * sh, sy = y + ny * off + dy * sh, ex = sx + Math.cos(aa) * l, ey = sy + Math.sin(aa) * l;
    line(im, sx, sy, ex, ey, cols[k % cols.length]); }
}

// ---- the Undercroft's additions
// the tile wraps: value noise on a torus (cell px between lattice points; 64 must be a multiple of cell)
export function pn(x, y, seed, cell = 8) {
  const n = 64 / cell, gx = x / cell, gy = y / cell, x0 = Math.floor(gx), y0 = Math.floor(gy), s = (t) => t * t * (3 - 2 * t), fx = s(gx - x0), fy = s(gy - y0);
  const h = (i, j) => hash(((i % n) + n) % n, ((j % n) + n) % n, seed), a = h(x0, y0), b = h(x0 + 1, y0), c = h(x0, y0 + 1), d = h(x0 + 1, y0 + 1);
  return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
}
// course plan with a height per course: hs = [16, 8, ...], every course sums to 64, no joint within `gap` of the course beneath (it wraps)
export function planH(hs, lo, hi, seed, gap = 5) {
  const joints = (ws, off) => { const s = []; let x = off; for (const w of ws) { s.push(((x % 64) + 64) % 64); x += w; } return s; };
  const near = (a, b) => a.some((p) => b.some((q) => { const d = Math.abs(p - q); return Math.min(d, 64 - d) < gap; }));
  const rows = []; let prev = null;
  for (let k = 0; k < hs.length; k++) { let best = null;
    for (let t = 0; t < 600 && !best; t++) { const ws = []; let s = 0, j = 0; while (s < 64) { const left = 64 - s; let w = lo + Math.floor(hash(k, t * 31 + j, seed) * (hi - lo + 1)); if (w > left) w = left; if (left - w > 0 && left - w < lo) w = left; ws.push(w); s += w; j++; }
      const off = Math.floor(hash(k, t * 17 + 5, seed + 1) * 64), jn = joints(ws, off);
      if (prev && near(jn, prev)) continue; if (k === hs.length - 1 && near(jn, joints(rows[0][1], rows[0][2]))) continue; best = [ws, off]; }
    if (!best) best = [[32, 32], Math.floor(hash(k, 0, seed) * 64)];
    rows.push([hs[k], best[0], best[1]]); prev = joints(best[0], best[1]); }
  return rows;
}
// a ball / bulge lit from the upper right: tone b plus 0..3 by the facing; for each pixel inside the ellipse fn(x, y, level) may veto by returning a colour
export function ball(im, cx, cy, rx, ry, R, b, o = {}) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = u * u + v * v; if (d > 1) continue;
    const nz = Math.sqrt(1 - d), l = u * 0.5 - v * 0.6 + nz * 0.55; let t = b + (l > 0.95 ? 2 : l > 0.62 ? 1 : l > 0.25 ? 0 : l > -0.1 ? -1 : -2) + (o.d || 0);
    if (d > 0.82 && (u * 0.5 - v * 0.6) < 0) t -= 1;
    P(im, x, y, o.fn ? (o.fn(x, y, t, u, v) ?? idx(R, t)) : idx(R, t));
  }
}
// a thick stroke: a line of width w (round ends)
export function stroke(im, x0, y0, x1, y1, w, c) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, y = y0 + ((y1 - y0) * i) / n; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) P(im, x - (w - 1) / 2 + k, y - (w - 1) / 2 + j, typeof c === 'function' ? c(i, j, k) : c); }
}
export const R2 = (v) => Math.round(v);
