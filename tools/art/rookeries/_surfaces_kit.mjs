// Rookeries surface kit: painting on a square torus S (64, 128 or 256), master ramps only (ENV, ZOMBIE, HERO: check.mjs knows no others),
// one light from the upper right. The slum is made of SILVERED BOARD (rain-bleached driftwood: bark and olive-grey rag and warm gambeson in one
// ladder), lime-wash gone dim, bare lath, tarpaper and tar, mossed shingle, tin, rope and withy, mud. Every wall is ONE family of close values;
// moss, rust, tar and stains are 2 to 4 px groups on a plain ground, never noise. Everything wraps both ways.
export * from '../lab/_surfaces_kit.mjs';
import { P, G, rect, idx, hash, lift, field, E, Z, HP, wrap, mkI, settle, line } from '../lab/_surfaces_kit.mjs';
// silvered board, dark to light: bark / olive rag / warm gambeson interleaved so neighbouring steps stay one grey-brown family
export const SIL = [E.bark[1], E.bark[2], E.bark[3], E.bark[4], Z.gambeson[1], Z.fleshB[2], Z.gambeson[2]];
// dimmed lime-wash
export const LIME = [E.bark[4], Z.gambeson[1], Z.gambeson[2], Z.gambeson[3]];
export const LATH = [E.wood[0], E.wood[1], E.wood[2], E.wood[3], E.wood[4]];
export const FRESH = [E.wood[1], E.wood[2], E.wood[3], E.wood[4], E.wood[5]];       // new boards: a step warmer
export const TAR = [E.bark[0], E.bark[1], E.bark[2], Z.hair[1], E.bark[3], Z.hair[2]];
export const FELT = [E.bark[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4], Z.gambeson[1]];
export const SHING = [E.bark[1], E.bark[2], E.bark[3], E.bark[4], Z.gambeson[1], Z.fleshB[2]];
export const BRK = [E.earth[1], E.earth[2], E.earth[3], E.earth[4], E.earth[5]];
export const MORT = [E.hall[1], E.hall[2], E.hall[3]];
export const MUD = [E.earth[0], E.earth[1], E.earth[2], Z.dirt[1], E.earth[3], Z.dirt[2], E.earth[4], Z.dirt[3]];
export const STN = [E.bark[2], E.bark[3], E.bark[4], Z.gambeson[1], Z.fleshB[2], Z.gambeson[2]];
export const ROPE = [Z.ragB[0], Z.ragB[1], Z.ragB[2], Z.ragB[3]];
export const WITHY = [Z.dirt[2], Z.rag[2], Z.dirt[3], Z.rag[3], Z.dirt[4], Z.rag[4]];
export const TIN = [E.iron[1], E.iron[2], E.iron[3], E.iron[4]];
export const RUST = [E.earth[3], Z.rust[0], Z.rust[1], E.wood[2]];
export const MOSS = [E.leaf[1], E.grass[1], E.leaf[3], E.grass[2], E.grass[3]];
export const DK = E.deep;
export const pick = (a, h) => a[Math.min(a.length - 1, Math.floor(h * a.length))];
export const L = (R, t) => idx(R, t);
// widths that fill exactly S: `pat` (array or fn(k, h)) repeated, the last trimmed or folded into its neighbour
export function fit(S, pat, seed = 1) {
  const out = []; let t = 0, k = 0;
  while (t < S) { let w = typeof pat === 'function' ? pat(k, hash(k, 3, seed)) : pat[k % pat.length]; k++; if (t + w > S) w = S - t; out.push(w); t += w; }
  if (out.length > 1 && out[out.length - 1] < 5) { const l = out.pop(); out[out.length - 1] += l; }
  return out;
}
// a 2..4 px group (moss, rust, tar, a stain) in a ramp, lit on its top-right
export function clump(im, x, y, R, t, seed = 1, big = 4) {
  const w = 2 + Math.floor(hash(x, y, seed) * (big - 1)), h = 2 + Math.floor(hash(y, x, seed + 3) * (big > 3 ? 2 : 1));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 && j === 0 && w > 2) || (i === w - 1 && j === h - 1 && w > 3)) continue; P(im, x + i, y + j, idx(R, t + (j === 0 ? 0.7 : 0) + (i === w - 1 ? 0.5 : 0) - (j === h - 1 && h > 2 ? 0.7 : 0))); }
}
// a board (a plank): vert = long side along y. Joint edge dark on the west / foot, lit on the east / top; grain in runs of 5..12 along the length;
// o.f(i, j) tone, o.knot [i, j], o.nails [[i, j]...] 2 x 1 heads, o.seed
export function plank(im, x, y, w, h, R, b, o = {}) {
  const vert = o.vert !== false, seed = o.seed ?? 1, A = vert ? w : h, Lg = vert ? h : w; // A across, Lg along
  for (let a = 0; a < A; a++) for (let l = 0; l < Lg; l++) {
    let t = b + (o.f ? o.f(a, l) : 0);
    if (a === 0 && A > 2) t -= o.joint ?? 1.6; else if (a === A - 1 && A > 2) t += 0.9; else if (a === 1 && A > 6) t += 0.2;
    if (!vert && a === 0) t = b + 0.9; else if (!vert && a === A - 1 && A > 2) t = b - (o.joint ?? 1.6); else if (!vert && a === A - 2 && A > 5) t = b - 0.7;
    const gh = hash(a, Math.floor(l / 7), seed + 11); if (A > 4 && a > 1 && a < A - 1 && gh < 0.16) t -= 0.7; else if (A > 4 && a > 1 && a < A - 1 && gh > 0.92) t += 0.6;
    if (vert) P(im, x + a, y + l, idx(R, t)); else P(im, x + l, y + a, idx(R, t));
  }
  if (o.knot) { const [ki, kj] = o.knot; for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const dark = (i === 1 && (j === 1 || j === 2)); const t = dark ? b - 2.2 : b - 0.9 + (i === 2 && j === 0 ? 1.4 : 0); if (vert) P(im, x + ki + i, y + kj + j, idx(R, t)); else P(im, x + kj + j, y + ki + i, idx(R, t)); } }
  if (o.nails) for (const [i, j] of o.nails) { if (vert) { P(im, x + i, y + j, idx(R, b - 2)); P(im, x + i + 1, y + j, idx(R, b + 1.4)); } else { P(im, x + j, y + i, idx(R, b - 2)); P(im, x + j + 1, y + i, idx(R, b + 1.4)); } }
}
// an iron nail head pair on a surface (2 x 1, lit right), or rust-dark
export function nail(im, x, y, R = TIN, t = 2.4) { P(im, x, y, idx(R, t - 1.4)); P(im, x + 1, y, idx(R, t + 1.2)); }
// rain streak: runs DOWN from (x, y0): `len` long, `w` wide, lowering whatever is there by d along its own ramp, broken in 2 runs
export function streak(im, x, y0, len, w, d = -1) { for (let j = 0; j < len; j++) { const k = j > len * 0.55 ? (j % 7 < 3 ? 0 : d) : d; if (!k) continue; for (let i = 0; i < w; i++) lift(im, x + i, y0 + j, i === w - 1 && w > 2 ? 0 : k); } }
// a rope wrap (a lashing) across a vertical pole of width w at row y: 3 wraps of 2 rows slanting one step
export function lash(im, x, y, w, wraps = 3) { for (let k = 0; k < wraps; k++) for (let i = 0; i < w; i++) { const dy = Math.floor(i / 3); P(im, x + i, y + k * 3 + dy, idx(ROPE, 3.6 + (i === w - 1 ? 0.8 : 0))); P(im, x + i, y + k * 3 + dy + 1, idx(ROPE, 2 + (i === 0 ? -0.6 : 0))); } }
// a ragged patch: calls f(x, y, e) for each pixel inside a blob of the smooth field (threshold), e = depth in 0..1 (edge near 0)
export function patch(S, seed, thr, n = 5, mf = 3) { const F = field(seed, S, n, mf); return (x, y) => F(x, y) - thr; }
// where render has fallen: n angular spalls, each a stack of 4 px lath rows whose left and right ends wander (plaster breaks along the lath); returns the mask
export function ragSpalls(S, seed, n, o = {}) {
  const M = new Uint8Array(S * S), wmin = o.wmin ?? 12, wmax = o.wmax ?? 34, rmin = o.rmin ?? 2, rmax = o.rmax ?? 5, ymax = o.ymax ?? S;
  for (let k = 0; k < n; k++) {
    const cx = Math.floor(hash(k, 1, seed) * S), y0 = Math.floor(hash(k, 2, seed) * ymax / 4) * 4, rows = rmin + Math.floor(hash(k, 3, seed) * (rmax - rmin + 1));
    let l = cx - Math.floor((wmin + hash(k, 4, seed) * (wmax - wmin)) / 2), r = l + wmin + Math.floor(hash(k, 5, seed) * (wmax - wmin));
    for (let j = 0; j < rows; j++) {
      for (let y = y0 + j * 4; y < y0 + j * 4 + 4; y++) for (let x = l; x < r; x++) M[wrap(y, S) * S + wrap(x, S)] = 1;
      l += Math.floor((hash(k, 10 + j, seed) - 0.5) * 14); r += Math.floor((hash(k, 30 + j, seed) - 0.5) * 14); if (r - l < 6) r = l + 6;
    }
  }
  return M;
}
// rectangular flakes: n rectangles aligned to the 4 px lath rows (and columns), sometimes with a stepped neighbour; where render has come off along the lath
export function rectSpalls(S, seed, n, o = {}) {
  const M = new Uint8Array(S * S), wmin = o.wmin ?? 12, wmax = o.wmax ?? 32, hmin = o.hmin ?? 12, hmax = o.hmax ?? 24, ymax = o.ymax ?? S;
  const box = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) M[wrap(y + j, S) * S + wrap(x + i, S)] = 1; };
  for (let k = 0; k < n; k++) {
    const w = 4 * Math.round((wmin + hash(k, 3, seed) * (wmax - wmin)) / 4), h = 4 * Math.round((hmin + hash(k, 4, seed) * (hmax - hmin)) / 4), x = 4 * Math.floor(hash(k, 1, seed) * S / 4), y = 4 * Math.floor(hash(k, 2, seed) * ymax / 4);
    box(x, y, w, h); if (hash(k, 5, seed) < 0.5) box(x + w, y + 4 * Math.floor(hash(k, 6, seed) * (h / 4)), 8 + 4 * Math.floor(hash(k, 7, seed) * 3), 8);
  }
  return M;
}
export const RB = [Z.boot[2], Z.rust[1], Z.boot[3], Z.rust[2]];   // red-brown brick, lighter and redder than the Cinder's plum
// a spall: M is a Uint8Array S*S (1 = plaster gone). fill(x, y) -> colour for the hole. The plaster edge facing up or right is lit, the edge facing
// down or left sits in shade, and the hole takes a 1 px cast shadow under a lit-side lip (light upper right).
export function spall(im, M, fill, R, lo = 1.1, hi = 1.0) {
  const S = im.w, m = (x, y) => M[wrap(y, S) * S + wrap(x, S)];
  const out = [];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    if (m(x, y)) { let c = fill(x, y); if (m(x - 1, y) === 0 || m(x, y - 1) === 0) c = shade(c, -1); out.push([x, y, c]); }
    else { const up = m(x, y - 1), rt = m(x + 1, y), dn = m(x, y + 1), lf = m(x - 1, y); if (up || rt) out.push([x, y, shade(G(im, x, y), hi)]); else if (dn || lf) out.push([x, y, shade(G(im, x, y), -lo)]); }
  }
  for (const [x, y, c] of out) P(im, x, y, c);
}
const MAPX = new Map(); for (const R of [SIL, LIME, LATH, FRESH, TAR, FELT, SHING, BRK, MORT, MUD, STN, ROPE, WITHY, TIN, MOSS, DK, E.wood, E.bark, E.earth, E.stone, E.iron, E.hall, E.grass, Z.ragB, Z.gambeson, Z.dirt]) R.forEach((c, i) => { if (!MAPX.has(c)) MAPX.set(c, [R, i]); });
// shift a colour one step along the ramp it lives in (stays on the palette)
export const shade = (c, d) => { const e = MAPX.get(c); return e ? idx(e[0], e[1] + d) : c; };
export { P, G, rect, idx, hash, lift, field, E, Z, HP, wrap, mkI, settle, line };
