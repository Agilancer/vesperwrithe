// The Cloister's surfaces, round three: 128 x 128 tiles (seamless both ways). Separate stones, each slab with its own veins that run on over the joints,
// one hero inlay on plain flags, broken bonds and varied weathering. REPLACE overrides earlier keys; REMOVE drops keys.
import { Img, hash, idx, E, Z, HP, MB, ST, HL, WD, GR, LF, VG, BZ, EA, SK } from './_surfaces_kit.mjs';
export let N = 128;
export const REMOVE = ['labyrinth_inlay'];
const GUT = Z.gut, SKIN = HP.skin;
const M = (v) => ((Math.round(v) % N) + N) % N;
const P = (im, x, y, c) => { im.d[M(y) * N + M(x)] = c; };
const G = (im, x, y) => im.d[M(y) * N + M(x)];
const canvas = (R, t) => { const im = new Img(N, N); im.d.fill(idx(R, t)); return im; };
const rect = (im, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
const sd = (a) => { a = ((a % N) + N) % N; return a > N / 2 ? a - N : a; };
function field(seed, o = {}) {
  const n = o.n ?? 4, mf = o.maxf ?? 5, T = [];
  for (let k = 0; k < n; k++) { let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mf), fy = Math.round((hash(k, 2, seed) * 2 - 1) * mf);
    if (o.dir !== undefined) { const L = Math.max(1, Math.round(hash(k, 6, seed) * mf + 0.5)), sg = hash(k, 7, seed) < 0.5 ? 1 : -1; fx = Math.round(Math.cos(o.dir + Math.PI / 2) * L * sg); fy = Math.round(Math.sin(o.dir + Math.PI / 2) * L * sg); }
    if (!fx && !fy) fx = 1; T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.3 * (Math.abs(fx) + Math.abs(fy)))]); }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos((6.2832 * (fx * x + fy * y)) / N + ph); return s / norm; };
}
// big slabs; vein(x, y, id) -> colour | null; list returned
function slabs(rows, o) {
  const im = canvas(o.R, o.joint), list = []; let y0 = 0;
  rows.forEach(([h, ws, off]) => { let x0 = off; for (const w of ws) { list.push([x0, y0, w, h, list.length]); x0 += w; } y0 += h; });
  for (const [x, y, w, h, id] of list) for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const v = o.vein ? o.vein(x + i, y + j, id, i, j) : null; P(im, x + i, y + j, v != null ? v : idx(o.R, o.base(id) + (j === 0 ? 1 : 0) + (i === w - 2 ? 1 : 0) - (j === h - 2 ? 1 : 0))); }
  return { im, list };
}
// a wandering vein, thin, crossing whatever is under it
function vein(im, x, y, a, len, seed, T, o = {}) {
  let ang = a; for (let k = 0; k < len; k++) {
    x += Math.cos(ang); y += Math.sin(ang); if (k % 3 === 0) ang += (hash(k, seed, 1) - 0.5) * (o.wob ?? 0.7);
    const px = Math.round(x), py = Math.round(y); P(im, px, py, T[0]); if (T[1] !== undefined && k % 5 !== 4) P(im, px, py + 1, T[1]); if (o.thick && T[2] !== undefined) P(im, px + 1, py, T[2]);
    if (!o.noFork && k > 8 && k < len - 10 && hash(k, seed, 2) < 0.007) vein(im, x, y, ang + (hash(k, seed, 3) < 0.5 ? 0.8 : -0.8), Math.round(len * 0.35), seed + k, T, { ...o, noFork: true });
  }
}
const scatter = (im, n, seed, T, o = {}) => { for (let k = 0; k < n; k++) vein(im, hash(k, seed, 11) * N, hash(k, seed, 12) * N, (o.dir ?? -0.5) + (hash(k, seed, 13) - 0.5) * (o.spread ?? 0.9), (o.lmin ?? 30) + hash(k, seed, 14) * (o.lmax ?? 60), seed * 7 + k, T, o); };
const leaf = (im, x, y, R, b, f) => { (f ? ['.xx', 'xxx', 'xx.'] : ['xx.', 'xxx', '.xx']).forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === 'x') P(im, x + i, y + j, idx(R, b + (j === 0 && i === (f ? 2 : 1) ? 1 : j === 2 ? -1 : 0))); }); };
const leaf4 = (im, x, y, R, b) => { ['.xxx', 'xxxx', '.xx.'].forEach((r, j) => { for (let i = 0; i < 4; i++) if (r[i] === 'x') P(im, x + i, y + j, idx(R, b + (j === 0 && i === 3 ? 2 : j === 0 ? 1 : j === 2 ? -1 : 0))); }); };
// ivy climbing a path of points
function ivy(im, pts, from, to, seed, sideOff = 3) {
  for (let k = from; k < to && k < pts.length; k++) { const [x, y] = pts[k]; P(im, x + sideOff, y, LF[2]); P(im, x + sideOff, y + 1, LF[1]);
    if (k % (3 + Math.floor(hash(k, seed, 1) * 4)) === 0) { const f = hash(k, seed, 2) < 0.5 ? 1 : 0; (hash(k, seed, 3) < 0.4 ? leaf4 : leaf)(im, x + (f ? sideOff + 1 : sideOff - 4), y - 1 + Math.floor(hash(k, seed, 4) * 3), hash(k, seed, 5) < 0.4 ? GR : LF, hash(k, seed, 6) < 0.4 ? 2 : 3, f); } }
}
function crackPath(x0, y0, ang, len, seed) { const pts = []; let x = x0, y = y0, a = ang; for (let k = 0; k < len; k++) { x += Math.cos(a); y += Math.sin(a); if (k % 4 === 0) a += (hash(k, seed, 1) - 0.5) * 0.9; pts.push([Math.round(x), Math.round(y)]); } return pts; }


// a ribbon vein that thins at both ends, a lighter halo round it; drawn in its own layer (it ignores the joints)
function ribbon(im, x, y, ang, len, seed, T, wmax = 2.4, drift = 0.05) {
  let a = ang; for (let k = 0; k < len; k++) {
    x += Math.cos(a); y += Math.sin(a); a += (hash(k >> 3, seed, 1) - 0.5) * drift * 2; const w = wmax * Math.pow(Math.sin((Math.PI * (k + 2)) / (len + 4)), 0.7), nx = -Math.sin(a), ny = Math.cos(a);
    for (let d = -Math.ceil(w) - 2; d <= Math.ceil(w) + 2; d += 0.5) { const ad = Math.abs(d), c = ad <= w * 0.4 ? T[0] : ad <= w ? T[1] : ad <= w + Math.min(1.6, w * 0.7 + 0.4) ? T[2] : null; if (c != null && (c === T[0] || c === T[1] || G(im, x + nx * d, y + ny * d) !== T[0])) P(im, x + nx * d, y + ny * d, c); }
    if (k > len * 0.25 && k < len * 0.7 && hash(k, seed, 2) < 0.004 && !ribbon.busy) { ribbon.busy = 1; ribbon(im, x, y, a + (hash(k, seed, 3) < 0.5 ? 0.45 : -0.45), Math.round(len * 0.4), seed + k, T, wmax * 0.45, drift); ribbon.busy = 0; }
  }
}
const ribs = (im, n, seed, T, o = {}) => { for (let k = 0; k < n; k++) ribbon(im, hash(k, seed, 1) * N, hash(k, seed, 2) * N, (o.dir ?? -0.5) + (hash(k, seed, 3) - 0.5) * (o.spread ?? 0.4), (o.lmin ?? 90) + hash(k, seed, 4) * (o.lmax ?? 70), seed * 5 + k, T, o.w ?? 2.4, o.drift ?? 0.05); };
const BIG = [[44, [70, 58], 0], [40, [50, 78], 20], [44, [64, 64], 10]];
const dd = (a, b) => Math.abs((a & 255) - (b & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255));
function calm(im, keepY) {
  const col = (a, b) => { let s = 0; for (let y = 0; y < N; y++) s += dd(im.d[y * N + M(a)], im.d[y * N + M(b)]); return s / N; };
  const row = (a, b) => { let s = 0; for (let x = 0; x < N; x++) s += dd(im.d[M(a) * N + x], im.d[M(b) * N + x]); return s / N; };
  let tx = 0, ty = 0; for (let i = 0; i < N - 1; i++) { tx += col(i, i + 1); ty += row(i, i + 1); }
  let rx = 0, ry = 0;
  if (col(N - 1, 0) > (tx / (N - 1)) * 1.4 + 6) { let b = 1e9; for (let s = 0; s < N; s++) { const c = col(s - 1, s); if (c < b) { b = c; rx = s; } } }
  if (!keepY && row(N - 1, 0) > (ty / (N - 1)) * 1.4 + 6) { let b = 1e9; for (let s = 0; s < N; s++) { const c = row(s - 1, s); if (c < b) { b = c; ry = s; } } }
  if (!rx && !ry) return im; const out = new Img(N, N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) out.d[y * N + x] = im.d[M(y + ry) * N + M(x + rx)]; return out;
}
export const REPLACE = [

  { k: 'carrara_ashlar', title: 'Carrara slabs, long ribbon veins through the joints', kind: 'wall', paint() {
    const { im } = slabs(BIG, { R: MB, joint: 3, base: (id) => 6 + (id % 3 === 1 ? -1 : 0) });
    ribs(im, 4, 3, [MB[3], MB[4], MB[5]], { dir: -0.5, spread: 0.12, w: 1.8, lmin: 110, lmax: 60, drift: 0.025 }); ribs(im, 3, 4, [MB[4], MB[5], MB[5]], { dir: -0.45, spread: 0.2, w: 0.9, lmin: 80, drift: 0.03 });
    return im;
  } },
  { k: 'giallo_slabs', title: 'Siena yellow slabs, brown ribbon veins through the joints', kind: 'wall', paint() {
    const { im } = slabs([[44, [74, 54], 12], [40, [46, 82], 0], [44, [60, 68], 36]], { R: HL, joint: 1, base: (id) => 6 + (id % 2 ? 0 : 1) });
    ribs(im, 4, 5, [HL[4], HL[5], HL[6]], { dir: 0.75, spread: 0.12, w: 1.8, lmin: 110, lmax: 60, drift: 0.025 }); ribs(im, 3, 6, [HL[5], HL[6], HL[6]], { dir: 0.7, spread: 0.2, w: 0.9, lmin: 80, drift: 0.03 });
    return im;
  } },
  { k: 'rose_strata', title: 'Rose-beige marble slabs, wide soft diagonal bands', kind: 'wall', paint() {
    const B = field(14, { n: 2, maxf: 2, dir: 0.7 }), W = field(15, { n: 2, maxf: 1 });
    const { im } = slabs(BIG, { R: SKIN, joint: 1, base: () => 3,
      vein: (x, y) => { const f = B(x, y) + 0.25 * W(x, y); return f > 0.3 ? SKIN[4] : f > -0.25 ? SKIN[3] : GUT[3]; } });
    ribs(im, 3, 9, [GUT[2], GUT[3], GUT[3]], { dir: -0.5, spread: 0.2, w: 0.5, lmin: 90, drift: 0.03 });
    ribs(im, 2, 10, [SKIN[4], SKIN[4], SKIN[4]], { dir: -0.6, spread: 0.2, w: 0.5, lmin: 80, drift: 0.03 });
    return im;
  } },
  { k: 'serpentine_net', title: 'Serpentine slabs, pale mottled veins on dark green', kind: 'wall', paint() {
    const M1 = field(84, { n: 5, maxf: 7 });
    const { im } = slabs([[48, [84, 44], 0], [40, [60, 68], 30], [40, [50, 78], 70]], { R: GR, joint: 0, base: (id) => 1 + (id % 2 ? 0 : 1) });
    ribs(im, 5, 8, [GR[4], GR[3], GR[2]], { dir: 0.3, spread: 0.15, w: 1.6, lmin: 100, drift: 0.03 });
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (G(im, x, y) === GR[4] && M1(x, y) > 0.2) P(im, x, y, GR[3]);
    ribs(im, 3, 9, [GR[0], GR[1], GR[1]], { dir: 0.25, spread: 0.2, w: 1.2, lmin: 90, drift: 0.03 });
    return im;
  } },
  { k: 'compass_rose_inlay', title: 'One great compass rose of many marbles on plain flags', kind: 'floor', size: 256, paint() {
    const S = N / 128, im = canvas(MB, 6);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const fx = Math.floor(((x + 32) % N) / 64), fy = Math.floor(((y + 32) % N) / 64); if ((fx * 3 + fy * 5) % 4 === 1) P(im, x, y, MB[5]); else if ((fx + fy * 7) % 5 === 2) P(im, x, y, MB[7]); }
    ribs(im, 5, 21, [MB[4], MB[5], MB[5]], { dir: 0.3, spread: 1.2, w: 1.2, lmin: 60 });
    for (let k = 0; k < N; k++) for (const j of [32, 96, 160, 224]) { P(im, k, j, MB[3]); P(im, j, k, MB[3]); P(im, k, j + 1, MB[7]); P(im, j + 1, k, MB[7]); }
    const MARB = [[MB, 7, 4], [HL, 6, 3], [GUT, 3, 1], [GR, 4, 1], [HL, 7, 4], [BZ, 5, 3], [ST, 6, 3]];
    const mask = new Int16Array(N * N), cx = N / 2;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const dx = (x - cx + 0.5) / S, dy = (y - cx + 0.5) / S, r = Math.hypot(dx, dy); let th = Math.atan2(dy, dx); if (th < 0) th += 6.2832; let id = 0;
      if (r > 56) continue;
      if (r > 52) id = 100 + Math.floor(th / (6.2832 / 24)); else if (r > 50) id = 200; else if (r > 46) id = 300 + Math.floor((th + 0.13) / (6.2832 / 24)); else if (r > 45) id = 1;
      else if (r > 17) { id = 2; for (const [nsp, L, wid, base] of [[16, 34, 0.55, 40], [8, 42, 0.85, 20], [4, 44, 1.05, 0]]) { const step = 6.2832 / nsp, k = Math.round(th / step), off = th - k * step; if (r < L && Math.abs(off) * r < wid * 3.4 * (1 - r / L) + 0.35) { id = 1000 + (base + ((k % nsp) + nsp) % nsp) * 2 + (off > 0 ? 1 : 0); break; } } }
      else if (r > 15.5) id = 400; else { const k = Math.round(th / 0.7854), off = th - k * 0.7854; id = r < 4.5 ? 500 : (r < 14 && Math.abs(off) * r < 3.4 * (1 - r / 15) + 0.4) ? 600 + (((k % 8) + 8) % 8) * 2 + (off > 0 ? 1 : 0) : 3; }
      mask[y * N + x] = id;
    }
    const col = (id, x, y) => { const lit = (x - cx) * 0.4 - (y - cx) * 0.5 > 0;
      if (id >= 1000) { const s = (id - 1000) >> 1, side = (id - 1000) & 1, m = MARB[(s * 3 + (s >> 3)) % MARB.length]; return idx(m[0], side ? m[1] : m[2]); }
      if (id >= 600) { const s = (id - 600) >> 1, side = (id - 600) & 1, m = MARB[(s + 2) % MARB.length]; return idx(m[0], side ? m[1] : m[2]); }
      if (id >= 500) return BZ[4]; if (id === 400) return BZ[3];
      if (id > 300) { const m = MARB[(id - 300) % 3 === 0 ? 2 : (id - 300) % 3 === 1 ? 3 : 4]; return idx(m[0], lit ? m[1] : m[1] - 1); }
      if (id === 200) return BZ[4]; if (id >= 100) { const m = MARB[(id - 100) % 2 ? 1 : 0]; return idx(m[0], (id - 100) % 2 ? 2 : 7); }
      if (id === 2) return MB[5]; if (id === 3) return MB[6]; return MB[1]; };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const id = mask[y * N + x]; if (id) P(im, x, y, col(id, x, y)); }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const id = mask[y * N + x]; if (!id) continue; const r = mask[y * N + M(x + 1)], d = mask[M(y + 1) * N + x]; if ((r !== id && r) || (d !== id && d) || !r || !d) P(im, x, y, MB[1]); }
    return im;
  } },
  { k: 'bell_medallion_floor', title: 'A bronze bell in a laurel ring, once on plain flags', kind: 'floor', size: 256, paint() {
    const S = N / 128, im = canvas(MB, 6), cx = N / 2;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const yy = (y + 32) % N, row = Math.floor(yy / 64), xo = (x + (row % 2) * 32) % 64; if (yy % 64 === 0) P(im, x, y, MB[3]); else if (yy % 64 === 1) P(im, x, y, MB[7]); else if (xo === 0) P(im, x, y, MB[3]); else if (xo === 1) P(im, x, y, MB[7]); else if ((row * 3 + Math.floor((x + (row % 2) * 32) / 64)) % 4 === 1) P(im, x, y, MB[5]); }
    ribs(im, 4, 33, [MB[4], MB[5], MB[5]], { dir: -0.4, spread: 1.2, w: 1.2, lmin: 60 });
    const hw = (y) => y < 26 ? 3 + (y - 18) * 0.25 : y < 52 ? 5 + 14 * Math.sin(((y - 26) / 26) * 1.5708) : y < 90 ? 19 + 18 * Math.pow((y - 52) / 38, 2.1) : 37;
    const inBell = (x, y) => { const X = (x + 0.5 - cx) / S, Y = (y + 0.5 - cx) / S + 64; return Y >= 18 && Y < 98 && Math.abs(X) < hw(Y); };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const X = (x + 0.5 - cx) / S, Y = (y + 0.5 - cx) / S + 64, r = Math.hypot(X, Y - 64);
      if (r < 58 && r > 54) P(im, x, y, r > 56.5 ? MB[1] : MB[2]); else if (r <= 54) P(im, x, y, MB[(r > 50 && r < 53) ? 4 : (r > 53 ? 3 : 7)]);
      if (inBell(x, y)) { const w = hw(Y), u = (X + w) / (2 * w); let c; if (Y >= 90) c = idx(MB, [1, 2, 3, 2][Math.min(3, Math.floor(u * 4))] + (Y < 91 ? 3 : 0)); else { const t = u < 0.12 ? 2 : u < 0.3 ? 3 : u < 0.55 ? 4 : u < 0.78 ? 5 : 6; c = idx(BZ, t); if ([58, 70, 80].some((yb) => Math.abs(Y - yb) < 0.55)) c = BZ[1]; } P(im, x, y, c); }
      else if (Y >= 18 && Y < 98 && (inBell(x - 1, y) || inBell(x + 1, y))) P(im, x, y, MB[1]);
      if (Math.abs(Y - 98) < 0.6 && Math.abs(X) < 37) P(im, x, y, BZ[5]);
      const d2 = Math.hypot(X, Y - 106); if (d2 < 5.5) P(im, x, y, idx(MB, d2 > 4 ? 3 : X > 0 ? 7 : 6)); else if (d2 < 6.5 && Y > 100) P(im, x, y, MB[1]);
      const d3 = Math.hypot(X, Y - 11); if (d3 < 8 && d3 > 5 && Y < 17) P(im, x, y, idx(BZ, d3 > 6.5 ? 5 : 3));
    }
    for (let k = 0; k < 80; k++) { const th = (k / 80) * 6.2832, r = 51.5 * S; leaf4(im, Math.round(cx + Math.cos(th) * r - 2), Math.round(cx + Math.sin(th) * r - 1), GR, k % 3 ? 3 : 2); }
    return im;
  } },
  { k: 'cracked_ivied_marble', title: 'Marble slabs split by two faults, ivy from the sill and the crack', kind: 'wall', paint() {
    const { im } = slabs([[44, [72, 56], 14], [40, [56, 72], 0], [44, [80, 48], 36]], { R: MB, joint: 2, base: (id) => 6 - (id % 3 === 0 ? 1 : 0) });
    scatter(im, 7, 12, [MB[4]], { dir: -0.7, spread: 1.0, lmin: 20, lmax: 40, noFork: true });
    const c1 = crackPath(30, 0, 1.25, 150, 3), c2 = crackPath(98, 40, 1.9, 110, 7);
    for (const c of [c1, c2]) c.forEach(([x, y], k) => { P(im, x, y, MB[0]); P(im, x + 1, y, MB[0]); P(im, x, y + 1, MB[1]); if (k % 3) P(im, x - 1, y, MB[7]); P(im, x + 2, y + 1, MB[2]); });
    ivy(im, c1, 70, 140, 4, 3); ivy(im, c2, 10, 55, 9, -4);
    // a free sprig hanging from a sill at a joint
    for (let j = 0; j < 26; j++) { P(im, 64 + (j % 7 < 3 ? 0 : 1), 84 + j, LF[2]); if (j % 6 === 2) leaf(im, 65 + (j % 12 < 6 ? 1 : -3), 84 + j, GR, 2, j % 2); }
    return im;
  } },
  { k: 'mossy_weeps', title: 'Damp marble slabs, weeping streaks and moss of every length', kind: 'wall', paint() {
    const { im, list } = slabs([[44, [56, 72], 20], [40, [88, 40], 0], [44, [48, 80], 50]], { R: MB, joint: 1, base: (id) => 4 + (id % 2 ? 0 : -1) });
    scatter(im, 8, 15, [MB[2]], { dir: -0.4, spread: 1.4, lmin: 20, lmax: 45, noFork: true });
    const shiftT = (x, y, d) => { const c = G(im, x, y); for (const R of [MB, GR]) { const i = R.indexOf(c); if (i >= 0) { P(im, x, y, idx(R, i + d)); return; } } };
    for (let k = 0; k < 16; k++) { const sl = list[k % list.length], x = sl[0] + 3 + Math.floor(hash(k, 1, 31) * (sl[2] - 8)), y = sl[1] + sl[3] - 1, L = 6 + Math.floor(hash(k, 2, 31) * 34), w = 1 + Math.floor(hash(k, 3, 31) * 3);
      for (let j = 0; j < L; j++) for (let i = 0; i < (j > L - 3 ? 1 : w); i++) shiftT(x + i + (j > L * 0.5 && hash(k, 4, 31) < 0.5 ? 1 : 0), y + j, -1); }
    for (let k = 0; k < 8; k++) { const sl = list[(k * 3 + 1) % list.length], L = 6 + Math.floor(hash(k, 5, 31) * 18), x = sl[0] + 2 + Math.floor(hash(k, 6, 31) * Math.max(1, sl[2] - L - 4)), y = sl[1] + 1;
      for (let i = 0; i < L; i++) { const hh = 1 + (Math.sin(i * 0.8 + k) > 0.3 ? 1 : 0) + (i % 5 < 2 ? 1 : 0); for (let j = 0; j < hh; j++) P(im, x + i, y + j, idx(GR, 2 + (j === 0 ? 1 : 0))); if (hash(i, k, 7) < 0.1) for (let j = 0; j < 5 + k % 6; j++) P(im, x + i, y + 3 + j, GR[1]); } }
    return im;
  } },
  { k: 'cracked_mosaic', title: 'Mosaic roundel in 4 px tesserae, offset rows, a fault through it', kind: 'floor', paint() {
    const im = canvas(MB, 3);
    const cell = (cx, cy, R, t, bed) => { const ox = (cy & 1) * 2; rect(im, cx * 4 + ox, cy * 4, 3, 3, (i, j) => (bed ? idx(EA, 3 + ((i + j) % 2)) : idx(R, t + (j === 0 ? 1 : 0) - (j === 2 ? 1 : 0)))); };
    const C = 15.5, lost = new Set(); let fx = 8; for (let cy = 0; cy < 32; cy++) { if (cy % 3 === 1) fx += hash(cy, 4, 5) < 0.5 ? -1 : 1; fx = ((fx % 32) + 32) % 32; if (cy > 3 && cy < 26) lost.add(fx + ',' + cy); if (hash(cy, 7, 5) < 0.3) lost.add(((fx + 1) % 32) + ',' + cy); }
    for (const [a, b] of [[20, 9], [21, 9], [6, 24], [7, 24], [7, 25], [26, 21]]) lost.add(a + ',' + b);
    for (let cy = 0; cy < 32; cy++) for (let cx = 0; cx < 32; cx++) {
      const dx = cx + ((cy & 1) ? 0.5 : 0) - C, dy = cy - C, d = Math.hypot(dx, dy), th = Math.atan2(dy, dx); let R = MB, t = 6;
      if (d < 2) { R = BZ; t = 4; } else if (d < 5) { const sp = Math.abs(Math.cos(th * 4)) > 0.6; R = sp ? BZ : MB; t = sp ? 3 : 7; } else if (d < 6.5) { t = 1; } else if (d < 9) { t = (Math.floor((th + 3.1416) / 0.5236) % 2) ? 7 : 4; } else if (d < 10.5) { R = BZ; t = 3; } else if (d < 12) { t = 1; } else if (d < 13) { t = 7; }
      else if (d < 14.2 || Math.min(cx, cy, 31 - cx, 31 - cy) < 1) { t = 5; } else if (Math.min(cx, cy, 31 - cx, 31 - cy) === 2 && (cx + cy) % 3 === 0) { R = BZ; t = 3; }
      cell(cx, cy, R, t, lost.has(cx + ',' + cy));
    }
    return im;
  } },
  { k: 'ruined_rafters', title: 'Broken roof timbers against the night, tiles clinging in patches', kind: 'ceiling', paint() {
    const im = canvas(SK, 3), S = field(33, { n: 4, maxf: 4 });
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const s = S(x, y); P(im, x, y, SK[3 + (s > 0.2 ? 1 : 0) + (s > 0.5 ? 1 : 0)]); }
    const beam = (x0, w, y0, y1, seed) => { for (let y = y0; y < y1; y++) { const jag = y > y1 - 7 ? Math.floor(hash(y, seed, 1) * 3) : 0; for (let i = 0; i < w - jag; i++) P(im, x0 + i + (y > y1 - 7 ? Math.floor(hash(y, seed, 2) * 2) : 0), y, idx(WD, i === 0 ? 1 : i === w - 1 ? 2 : i === w - 2 ? 4 : 3 - ((y + x0) % 23 < 2 ? 1 : 0))); } };
    beam(12, 9, 0, 128, 1); beam(47, 7, 0, 70, 2); beam(47, 7, 94, 128, 3); beam(88, 10, 0, 40, 4); beam(86, 8, 62, 128, 5);
    const purlin = (x0, x1, y, h) => { for (let x = x0; x < x1; x++) for (let j = 0; j < h; j++) P(im, x, y + j - (x - x0 > (x1 - x0) * 0.6 ? Math.floor((x - x0 - (x1 - x0) * 0.6) / 14) : 0), idx(WD, j === 0 ? 4 : j === h - 1 ? 1 : 3)); };
    purlin(0, 128, 28, 4); purlin(0, 70, 80, 5); purlin(96, 128, 108, 4);
    for (const [x, y, w, h, sd] of [[20, 32, 26, 26, 1], [54, 30, 30, 14, 2], [98, 4, 22, 20, 3], [100, 84, 24, 18, 4], [14, 88, 28, 24, 5], [58, 84, 8, 10, 6]]) for (let j = 0; j < h; j++) { const e = Math.floor(hash(j >> 1, sd, 3) * 6); for (let i = e; i < w - Math.floor(hash(j >> 1, sd, 4) * 6) - (j > h - 5 ? Math.floor(hash(i, sd, 5) * 8) : 0); i++) { const roll = (i % 6) >= 4; P(im, x + i, y + j, idx(HL, (roll ? 5 : 3) - (j % 6 > 3 ? 1 : 0) + (i % 6 === 5 ? 1 : 0))); } }
    for (const [x, y, L] of [[22, 29, 14], [100, 104, 12], [56, 31, 9]]) for (let j = 0; j < L; j++) { P(im, x, y + j, LF[3]); P(im, x + 1, y + j, LF[2]); if (j % 4 === 2) leaf(im, x + 2, y + j, GR, 2, 1); }
    return im;
  } },
  { k: 'memorial_tablets', title: 'Marble wall with memorial tablets of every size', kind: 'wall', paint() {
    const im = canvas(MB, 5);
    for (let r = 0; r < 16; r++) { const off = [0, 11, 5, 14, 3, 9, 13, 6][r % 8] * 2; for (let x = 0; x < N; x++) for (let j = 0; j < 8; j++) { const lx = (x + off) % 32; P(im, x, r * 8 + j, idx(MB, j === 7 ? 3 : lx === 31 ? 3 : j === 0 ? 6 : lx === 30 ? 6 : 5 - (hash(Math.floor((x + off) / 32), r, 4) < 0.2 ? 1 : 0))); } }
    const tab = (x, y, w, h, kind, k) => {
      rect(im, x, y, w, h, (i, j) => idx(MB, i === 0 || j === 0 ? 7 : i === w - 1 || j === h - 1 ? 4 : 6)); rect(im, x + 1, y + 1, w - 2, h - 2, (i, j) => idx(MB, 5 + (i === 0 || j === 0 ? -1 : 0)));
      const lines = Math.max(1, Math.floor((h - 7) / 3)); for (let l = 0; l < lines; l++) { const lw = Math.max(2, w - 8 - Math.floor(hash(k, l, 3) * 7)); rect(im, x + 3 + ((w - 6 - lw) >> 1), y + 6 + l * 3, lw, 1, MB[3]); }
      if (kind === 0 && h > 10) { rect(im, x + (w >> 1) - 1, y + 2, 2, 4, MB[3]); rect(im, x + (w >> 1) - 2, y + 3, 4, 1, MB[3]); } else if (kind === 1) rect(im, x + (w >> 1) - 2, y + 2, 4, 2, BZ[3]);
    };
    for (const [x, y, w, h, kd] of [[6, 6, 12, 8, 1], [22, 4, 16, 26, 0], [44, 10, 30, 14, 2], [82, 5, 20, 30, 0], [108, 12, 14, 10, 1], [4, 40, 24, 12, 2], [34, 38, 10, 10, 1], [50, 34, 18, 22, 0], [78, 46, 28, 16, 2], [112, 40, 12, 28, 0], [8, 62, 14, 20, 0], [28, 66, 30, 10, 2], [64, 70, 12, 14, 1], [88, 74, 20, 26, 0], [10, 92, 26, 14, 2], [42, 84, 16, 30, 0], [64, 92, 16, 12, 1], [112, 78, 12, 12, 1], [104, 108, 18, 14, 2], [66, 110, 24, 10, 2], [14, 112, 22, 9, 1]]) tab(x, y, w, h, kd, x * 3 + y);
    return im;
  } },
  { k: 'stair_travertine_cracked', title: 'Cracked travertine steps, each tread weathered differently', kind: 'stair', paint() {
    const im = new Img(N, N), F = field(55, { n: 3, maxf: 6, dir: 0 });
    for (let n = 0; n < 8; n++) { const y0 = n * 16;
      for (let j = 0; j < 16; j++) for (let x = 0; x < N; x++) { let c; if (j < 6) c = idx(HL, (j === 0 ? 4 : j === 1 ? 6 : j < 4 ? 7 : 6) - (Math.abs(F(x, j * 2 + n * 9)) < 0.05 && j > 1 ? 1 : 0)); else if (j === 6) c = HL[3]; else if (j === 15) c = HL[4]; else c = idx(HL, 5 - (j > 11 ? 1 : 0) - ((x * 3 + j * 5 + n * 9) % 19 === 0 ? 1 : 0) - (Math.abs(F(x * 0.5, j * 2 + n * 11)) < 0.05 ? 1 : 0)); P(im, x, y0 + j, c); }
      const nc = [1, 2, 0, 2, 1, 3, 0, 1][n]; for (let c = 0; c < nc; c++) { const cx = Math.floor(hash(n, c, 41) * 120) + 4, len = 6 + Math.floor(hash(n, c, 42) * 9), sl = hash(n, c, 43) < 0.5 ? 1 : -1; for (let k = 0; k < len; k++) { const x = cx + (sl > 0 ? k >> 2 : -(k >> 2)) + (k % 5 === 3 ? 1 : 0); P(im, x, y0 + 3 + k, HL[1]); P(im, x + 1, y0 + 3 + k, HL[3]); } }
      const ns = [0, 1, 0, 2, 0, 1, 1, 0][n]; for (let s = 0; s < ns; s++) { const sx = 10 + Math.floor(hash(n, s, 51) * 108), L = 3 + Math.floor(hash(n, s, 52) * 3); for (let k = 0; k < L; k++) P(im, sx, y0 + 5 - k, LF[3]); leaf(im, sx - 3, y0 + 5 - L, GR, 3, 0); leaf(im, sx + 1, y0 + 6 - L, GR, 3, 1); }
    }
    return im;
  } },
];
for (const it of REPLACE) { const p = it.paint; it.paint = () => { N = it.size || 128; const r = calm(p.call(it), it.kind === 'stair' || !!it.size); N = 128; return r; }; }
