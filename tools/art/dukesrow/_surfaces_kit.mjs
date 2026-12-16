// Dukes' Row surface kit: painting on a square torus S (64, 128 or 256), master ramps only (ENV / ZOMBIE / HERO), one light from
// the upper right (tops +, east faces +, west faces and feet -), hard bands, texture in 2..4 px clusters placed with a cause.
// The rich quarter is GILDED, CLIPPED, PAINTED or POLISHED and a little neglected: honey stucco and stone (lampstone, creamH, limeH),
// dull gilt (ENV.gold 1..3, a 4 glint at most), wrought iron, plum velvet (carpetPool, glassV 0..2), the livery grey (stone 3..6),
// clipped yew and box (leaf, grass), pear and lime wood (bark, wood), warm garden brick (firestone 2..4, fleshC), pebbles (stone, bone).
// Everything wraps both ways (P() writes modulo S). Floors keep row 0 as the lit walking crust and let the last row continue the
// section into the tile below; ceilings keep their soffit on the last rows.
import { P, G, rect, line, disc, ring, lift, tone, field, settle, mkI, wrap, idx, hash, E, Z, HP, Img } from '../lab/_surfaces_kit.mjs';
export { P, G, rect, line, disc, ring, lift, tone, field, settle, mkI, wrap, idx, hash, E, Z, HP, Img };

export const LS = E.lampstone, CR = E.creamH, LM = E.limeH, AU = E.gold, IR = E.iron, CP = E.carpetPool, GV = E.glassV, ST = E.stone,
  LF = E.leaf, GR = E.grass, BK = E.bark, WD = E.wood, FS = E.firestone, FC = Z.fleshC, BN = Z.bone, GG = E.glassG, HL = E.hall,
  DP = E.deep, EA = E.earth, SK = E.sky, CL = E.cloud, MO = E.moon, VG = E.verdigris, BZ = E.bronze, DT = Z.dirt, HM = Z.helm,
  WX = E.wax, GM = Z.gambeson, PO = E.pool, MI = E.mist, RU = Z.rust;
export const T = (im, x, y, R, t) => P(im, x, y, idx(R, t));
export const h3 = (a, b, s) => hash(a, b, s);
// a character grid on the torus: '.' leaves the pixel; pal maps a letter to a colour
export const glyph = (im, x, y, rows, pal) => rows.split('|').forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) P(im, x + i, y + j, c); } });
// a list of lengths summing to exactly S
export function fit(S, pat, seed = 1) {
  const out = []; let t = 0, k = 0;
  while (t < S) { let w = typeof pat === 'function' ? pat(k, hash(k, 3, seed)) : pat[k % pat.length]; k++; if (t + w > S) w = S - t; out.push(w); t += w; }
  if (out.length > 1 && out[out.length - 1] < 6) { const l = out.pop(); out[out.length - 1] += l; }
  return out;
}
// a band-limited periodic noise on the S torus: waves whose wave number lies in [k0, k1] (cycles per S), about [-1, 1]
export function bandNoise(S, seed, k0, k1, n = 14) {
  const W = []; let tries = 0;
  while (W.length < n && tries < 4000) { tries++; const fx = Math.round((hash(tries, 1, seed) * 2 - 1) * k1), fy = Math.round((hash(tries, 2, seed) * 2 - 1) * k1), m = Math.hypot(fx, fy);
    if (m < k0 || m > k1 || W.some((w) => w[0] === fx && w[1] === fy)) continue; W.push([fx, fy, hash(tries, 3, seed) * 6.2832]); }
  const nn = Math.sqrt(W.length / 2);
  return (x, y) => { let s = 0; for (const [fx, fy, ph] of W) s += Math.cos((6.2832 * (fx * x + fy * y)) / S + ph); return s / nn / 1.4; };
}
// ---------------------------------------------------------------- masks on the torus (Uint8Array S*S)
export const mask = (S) => new Uint8Array(S * S);
export const mi = (S, x, y) => wrap(y, S) * S + wrap(x, S);
// flip the small islands of value v (4-connected, area < minA) to the other value, inside `inR(x, y)` only
export function despeckle(M, S, v, minA, inR = () => true) {
  const seen = new Uint8Array(S * S);
  for (let i = 0; i < S * S; i++) { if (seen[i] || M[i] !== v) continue; const x0 = i % S, y0 = (i / S) | 0; if (!inR(x0, y0)) continue;
    const st = [i], comp = []; seen[i] = 1;
    while (st.length) { const j = st.pop(); comp.push(j); const x = j % S, y = (j / S) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = mi(S, x + dx, y + dy); if (!seen[k] && M[k] === v && inR(k % S, (k / S) | 0)) { seen[k] = 1; st.push(k); } } }
    if (comp.length < minA) for (const j of comp) M[j] = v ? 0 : 1; }
}
// ---------------------------------------------------------------- stone
// emboss a raised/sunk mask (1 = raised face, 0 = sunk ground) inside a region: raised lit on top and east, a cast shadow in the
// channel under and west of a raised edge (the light is upper right)
export function emboss(im, M, S, inR, R, b, o = {}) {
  const sunk = o.sunk ?? -1.1, lit = o.lit ?? 1, shade = o.shade ?? -1.9;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (!inR(x, y)) continue; const m = M[mi(S, x, y)], up = M[mi(S, x, y - 1)], dn = M[mi(S, x, y + 1)], le = M[mi(S, x - 1, y)], ri = M[mi(S, x + 1, y)];
    let t;
    if (m) { t = b; if (!up) t += lit; else if (!ri) t += lit * 0.6; if (!dn) t -= 0.9; else if (!le) t -= 0.5; }
    else { t = b + sunk; if (up || ri) t = b + shade; if (dn && !up && !ri) t = b + sunk + 0.4; }
    if (o.f) t += o.f(x, y, m);
    T(im, x, y, R, t); }
}
// a crack in render or stone: a 1 px dark track that wanders down from (x, y), a lit spall on its east lip here and there, one fork
export function crack(im, x, y, len, seed, R, t, o = {}) {
  let cx = x, cy = y; const dir = o.dir ?? 0.25;
  for (let i = 0; i < len; i++) {
    T(im, cx, cy, R, t - 1.8); if (h3(i, 1, seed) < 0.18) T(im, cx + 1, cy, R, t + 0.8);
    if (o.fork && i === (len >> 1)) crack(im, cx, cy, len >> 2, seed + 7, R, t, { dir: -dir * 2 });
    const r = h3(i, 2, seed); if (r < 0.42 + dir) cy++; if (r > 0.3 - dir * 0.3) cx += h3(i, 3, seed) < 0.5 + dir ? 1 : -1; else cy++;
  }
}
// a streak running DOWN from a ledge (water off a coping): w wide, darkening the face it runs over in whole steps, ragged foot
export function streak(im, x, y, len, w, d, seed) {
  for (let i = 0; i < w; i++) { const L = Math.round(len * (0.55 + 0.45 * h3(i, 1, seed))); for (let j = 0; j < L; j++) lift(im, x + i, y + j, j > L - 3 ? Math.round(d / 2) : d); }
}
// moss in a joint or a hollow: a cluster of 3..6 px, two greens, lit upper right
export function moss(im, x, y, w, seed) {
  for (let i = 0; i < w; i++) { const hh = 1 + (h3(i, 1, seed) < 0.55 ? 1 : 0) + (i > 0 && i < w - 1 && h3(i, 2, seed) < 0.3 ? 1 : 0);
    for (let j = 0; j < hh; j++) T(im, x + i, y - j, j === hh - 1 ? GR : LF, j === hh - 1 ? (i >= w - 2 ? 3 : 2) : 3); }
}
// ---------------------------------------------------------------- gilt
// a bead-and-reel run along a row, 2 px tall: beads 2 wide lit upper right, the reel a dark pip between; dull gilt (gold 1..3)
export function beadRow(im, x0, x1, y, o = {}) {
  const pitch = o.pitch ?? 4, R = o.R || AU, b = o.b ?? 2;
  for (let x = x0; x < x1; x++) { const u = ((x - x0) % pitch + pitch) % pitch;
    if (u === 0) { T(im, x, y, R, b - 1.4); T(im, x, y + 1, R, b - 1.6); }
    else if (u === pitch - 1) { T(im, x, y, R, b + 0.6); T(im, x, y + 1, R, b - 0.6); }
    else { T(im, x, y, R, b + (u === pitch - 2 ? 0.4 : 0)); T(im, x, y + 1, R, b - 1); } }
}
// a gilt fillet: a 1 px gilt line with a dark quirk under it (a fillet on a moulding)
export function fillet(im, x0, x1, y, o = {}) { const R = o.R || AU, b = o.b ?? 2; for (let x = x0; x < x1; x++) { T(im, x, y, R, b + ((x + (o.ph ?? 0)) % 11 === 0 && o.glint ? 1 : 0)); if (o.quirk !== false) T(im, x, y + 1, o.QR || HL, o.qt ?? 1); } }
// a horizontal moulding: rows of [R, tone] from top to bottom, across x0..x1 (an optional f(x, j) adds to the tone)
export function mould(im, x0, x1, y, rows, f) { rows.forEach(([R, t], j) => { for (let x = x0; x < x1; x++) T(im, x, y + j, R, t + (f ? f(x, j) : 0)); }); }
// the same, upright: columns of [R, tone] from west to east, rows y0..y1-1
export function mouldV(im, x, y0, y1, cols, f) { cols.forEach(([R, t], i) => { for (let y = y0; y < y1; y++) T(im, x + i, y, R, t + (f ? f(i, y) : 0)); }); }
// ---------------------------------------------------------------- foliage
// clipped foliage: a dense field of small sprays (2..4 px) over a dark ground, lit by `light(x, y)` (-1..1, the clipped surface's own
// relief), quantised in hard steps. R0 the dark ramp, R1 the lit ramp. inR limits it to a region.
const SPRAY = ['ab|cb', '.ab|cb.', 'ab.|.cb', 'a.|bc', '.a|cb', 'aab|.cb'];
export function foliage(im, S, inR, light, seed, o = {}) {
  const R0 = o.R0 || LF, R1 = o.R1 || GR, pitch = o.pitch ?? 3, base = o.base ?? 1.4;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (inR(x, y)) T(im, x, y, R0, base - 0.6);
  for (let gy = 0; gy < S; gy += pitch) for (let gx = 0; gx < S; gx += pitch) {
    const x = gx + Math.floor(h3(gx, gy, seed) * pitch), y = gy + Math.floor(h3(gy, gx, seed + 1) * pitch); if (!inR(wrap(x, S), wrap(y, S))) continue;
    const l = light(x, y), s = SPRAY[Math.floor(h3(x, y, seed + 2) * SPRAY.length)], v = l + (h3(x, y, seed + 3) - 0.5) * 0.5;
    const lit = v > 0.55, mid = v > -0.05, dk = v < -0.6;
    const a = lit ? idx(R1, o.hi ?? 3) : mid ? idx(R0, 3) : idx(R0, dk ? 1 : 2), b2 = lit ? idx(R1, (o.hi ?? 3) - 1) : mid ? idx(R1, 1) : idx(R0, dk ? 2 : 2), c = idx(R0, dk ? 0 : 1);
    glyph(im, x, y, s, { a, b: b2, c });
  }
}
// a lit pip of a leaf (3 x 2) and its dark underside: for jasmine, lime and pear leaves set along a stem
export function leaf3(im, x, y, R0, R1, b, flip = 0) { glyph(im, x, y, flip ? 'ba.|.cd' : '.ab|dc.', { a: idx(R1, b + 1), b: idx(R1, b), c: idx(R0, b - 1), d: idx(R0, b - 1.6) }); }
// ---------------------------------------------------------------- iron
// an upright round iron bar w wide (2 or 3), rows y0..y1-1: dark west, lit east
export function barV(im, x, y0, y1, w = 2, R = IR, b = 2) { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) T(im, x + i, y, R, b + (w === 2 ? (i ? 1.4 : -0.6) : (i === 0 ? -0.8 : i === w - 1 ? 1.6 : 0.4))); }
// a horizontal iron bar h tall, x0..x1-1: lit top, dark foot
export function barH(im, x0, x1, y, h = 2, R = IR, b = 2) { for (let x = x0; x < x1; x++) for (let j = 0; j < h; j++) T(im, x, y + j, R, b + (j === 0 ? 1.2 : j === h - 1 ? -0.8 : 0.3)); }
// a cylinder tone across an upright w wide
export const cyl = (i, w) => { const u = (i + 0.5) / w; return u < 0.14 ? -1.5 : u < 0.32 ? -0.7 : u < 0.6 ? 0 : u < 0.84 ? 0.8 : 0.3; };
// a smooth rounded pebble (rx, ry), three bands lit from the upper right, a moon pip on the shoulder when `wet`
export function pebble(im, cx, cy, rx, ry, R, b, o = {}) {
  for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) {
    const u = (x + 0.5) / (rx + 0.5), v = (y + 0.5) / (ry + 0.5), d = u * u + v * v; if (d > 1) continue;
    const l = u * 0.6 - v * 0.8; let t = b + (l > 0.45 ? 1 : l > -0.1 ? 0 : l > -0.6 ? -1 : -1.6); if (d > 0.75 && v > 0.25) t -= 0.5;
    T(im, cx + x, cy + y, R, t);
  }
}
// roll a finished torus picture by (dx, dy)
export function roll(im, dx, dy) { const S = im.w, o = new Img(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) o.d[y * S + x] = im.d[wrap(y - dy, S) * S + wrap(x - dx, S)]; return o; }
// the floor's last row: the next tile's section continues; this blends nothing, it only keeps the wrap honest (see the parts)
// a fractal (several octaves of band noise) on the S torus: organic edges for weathering zones, about [-1, 1]
export function fbm(S, seed, k0 = 2, oct = 4, gain = 0.5) {
  const fs = []; let k = k0, a = 1, tot = 0; for (let o = 0; o < oct; o++) { fs.push([bandNoise(S, seed + o * 31, k, k * 1.6, 10), a]); tot += a; k *= 2; a *= gain; }
  return (x, y) => { let s = 0; for (const [f, w] of fs) s += f(x, y) * w; return s / tot; };
}
// an anisotropic periodic noise: waves with |fx| in [kx0, kx1] and |fy| <= ky (upright streaks when ky is small), about [-1, 1]
export function streakNoise(S, seed, kx0, kx1, ky, n = 12) {
  const W = []; let tries = 0;
  while (W.length < n && tries < 4000) { tries++; const fx = Math.round(kx0 + hash(tries, 1, seed) * (kx1 - kx0)) * (hash(tries, 4, seed) < 0.5 ? -1 : 1), fy = Math.round((hash(tries, 2, seed) * 2 - 1) * ky);
    if (W.some((w) => w[0] === fx && w[1] === fy)) continue; W.push([fx, fy, hash(tries, 3, seed) * 6.2832]); }
  const nn = Math.sqrt(W.length / 2);
  return (x, y) => { let s = 0; for (const [fx, fy, ph] of W) s += Math.cos((6.2832 * (fx * x + fy * y)) / S + ph); return s / nn / 1.4; };
}
// a clipped evergreen face: small leaf clumps (rx x ry) packed on a jittered grid, each lit on its upper right and dark at its lower
// left, the clump's tone lifted by `light(x, y)` (-1..1: the shear passes, the face's own undulation); o.c = { hi, lit, mid, lo, dk }
export function clipped(im, S, inR, light, seed, o = {}) {
  const pw = o.pw ?? 6, ph = o.ph ?? 4, rx0 = o.rx ?? 3, ry0 = o.ry ?? 2, c = o.c || { hi: GR[4], lit: GR[3], mid: LF[3], lo: GR[1], dk: LF[1] }, L = [];
  for (let gy = 0; gy < S; gy += ph) for (let gx = 0; gx < S; gx += pw) { const x = gx + Math.floor(hash(gx, gy, seed) * pw) + ((gy / ph) % 2) * (pw >> 1), y = gy + Math.floor(hash(gy, gx, seed + 1) * ph);
    L.push([x, y, rx0 + (hash(x, y, seed + 2) < 0.4 ? 1 : 0), ry0 + (hash(x, y, seed + 3) < 0.3 ? 1 : 0)]); }
  L.sort((a, b) => a[1] - b[1]);
  for (const [cx, cy, rx, ry] of L) { const lc = light(cx, cy);
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) { const u = (x + 0.5) / (rx + 0.5), v = (y + 0.5) / (ry + 0.5), d = u * u + v * v; if (d > 1) continue;
      if (!inR(wrap(cx + x, S), wrap(cy + y, S))) continue;
      const l = u * 0.45 - v * 0.9 + lc * (o.k ?? 1); let col;
      if (d > 0.62 && (v > 0.2 || u < -0.5)) col = c.dk; else if (l > 0.8) col = c.hi; else if (l > 0.1) col = c.lit; else if (l > -0.55) col = c.mid; else col = c.lo;
      P(im, cx + x, cy + y, col); } }
}
// shear passes of a clipped face: bands of 16..26 rows; returns f(y) in [0, 1) = how far down its band a row is
export function passes(S, seed, lo = 16, span = 11) { const bands = fit(S, (k, q) => lo + Math.floor(q * span), seed), at = []; let y = 0; bands.forEach((h) => { for (let j = 0; j < h; j++) at[y + j] = j / h; y += h; }); return (yy) => at[wrap(yy, S)]; }
// a scallop shell face-on, hinge down at (cx, cy): a half disc of radius r ribbed from the hinge, a scalloped rim; dull gilt (rococo)
export function shell(im, cx, cy, r, ribs = 5, R = AU) {
  for (let y = -r - 1; y <= 0; y++) for (let x = -r - 1; x <= r + 1; x++) { const px = x + 0.5, py = -(y + 0.5) + 0.5, th = Math.atan2(py, px), d = Math.hypot(px, py); if (th < -0.05) continue;
    const u = Math.max(0, Math.min(0.999, th / Math.PI)), k = Math.floor(u * ribs), f = u * ribs - k, rim = r + (Math.abs(f - 0.5) < 0.3 ? 0.5 : -0.3); if (d > rim) continue;
    const groove = (f < 0.14 || f > 0.86) && d > 1.6, west = px < -0.5; let t = west ? 2 : 3; if (groove) t = 1; if (d > rim - 1 && !groove) t = west ? 1.6 : 3.4; if (d < 1.6) t = 1.4;
    T(im, cx + x, cy + y, R, t); } }
// a C-scroll: a 2 px band bent through about 300 degrees and tightening into an eye at (cx, cy); dir +1 opens east
export function cscroll(im, cx, cy, r, dir, R = AU) {
  for (let i = 0; i <= 80; i++) { const t = i / 80, th = (dir > 0 ? Math.PI * 0.85 : Math.PI * 0.15) + dir * -t * Math.PI * 1.75, rr = r * (1 - 0.55 * t), x = cx + Math.cos(th) * rr, y = cy - Math.sin(th) * rr, lit = Math.cos(th) * 0.6 + Math.sin(th) * 0.8;
    T(im, Math.round(x), Math.round(y), R, lit > 0.2 ? 3 : 2); if (t < 0.6) { const ix = cx + Math.cos(th) * (rr - 1), iy = cy - Math.sin(th) * (rr - 1); T(im, Math.round(ix), Math.round(iy), R, lit > 0.2 ? 2 : 1); } }
  T(im, cx, cy, R, 3); }
// a finished picture taken down toward the night: every colour moved down its own ramp to the step whose brightness is nearest k times
// its own (never up), so the bands and their order are kept
const lumaOf = (c) => 0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255);
export function darken(im, k) {
  const memo = new Map();
  for (let i = 0; i < im.d.length; i++) { const c = im.d[i]; let o = memo.get(c);
    if (o === undefined) { const e = tone(c); o = c; if (e) { const [R, j0] = e, L = lumaOf(c) * k; let best = j0, bd = 1e9; for (let j = 0; j <= j0; j++) { const d = Math.abs(lumaOf(R[j]) - L); if (d < bd) { bd = d; best = j; } } o = R[best]; } memo.set(c, o); }
    im.d[i] = o; }
  return im;
}
// recolour a finished picture: pairs of [[R, i], [R2, j]] move every pixel of R[i] to R2[j]
export function recolour(im, pairs) { const m = new Map(pairs.map(([[R, i], [Q, j]]) => [R[i], Q[j]])); for (let k = 0; k < im.d.length; k++) { const o = m.get(im.d[k]); if (o !== undefined) im.d[k] = o; } return im; }
