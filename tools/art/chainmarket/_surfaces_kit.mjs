// Chainmarket surface kit: painting on a square torus S (64, 128 or 256), master ramps only, one light from the upper right.
// The stone here is WARM-GREY LIMESTONE: LS is a ramp of ten master colours that alternate warm (gambeson) and greyed-lilac (bone, ash)
// steps, so neighbouring blocks and courses read warm grey, never plaster pink and never the Barbican's soot-blue.
export * from '../lab/_surfaces_kit.mjs';
import { P, G, rect, idx, hash, field, wrap, mkI, E, Z, HP } from '../lab/_surfaces_kit.mjs';
export const LS = [E.stone[1], E.stone[2], Z.gambeson[0], Z.bone[0], Z.gambeson[1], Z.bone[1], Z.gambeson[2], Z.fleshB[3], Z.gambeson[3], Z.bone[2]];
export const OAK = E.wood, BRK = E.bark, IRN = E.iron, BRZ = E.bronze, VRD = E.verdigris, DPR = E.deep, ERT = E.earth, CNV = E.sky, WXR = E.wax, GRS = E.grass;
export const L = (t) => idx(LS, t);
export const pick = (a, h) => a[Math.min(a.length - 1, Math.floor(h * a.length))];
// widths (or heights) that fill exactly S: pattern repeated, last one trimmed or folded into its neighbour
export function fit(S, pat, seed = 1) {
  const out = []; let t = 0, k = 0;
  while (t < S) { let w = typeof pat === 'function' ? pat(k, hash(k, 3, seed)) : pat[k % pat.length]; k++; if (t + w > S) w = S - t; out.push(w); t += w; }
  if (out.length > 1 && out[out.length - 1] < 6) { const l = out.pop(); out[out.length - 1] += l; }
  return out;
}
// A dressed limestone block: west column and foot row are the joint; lit on the top row and east column; o.draft draws a chisel margin
// (a darker 1 px line inset), o.cut chips the top-right arris, o.f(i, j) shifts the tone, o.R/o.J ramp and joint tone.
export function blk(im, x, y, w, h, b, o = {}) {
  const R = o.R || LS, J = o.J ?? 1.4;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let t;
    if (i === 0 || j === h - 1) t = J;
    else {
      t = b;
      if (j === 1) t += 1; else if (i === w - 1) t += 1; else if (i === 1 && w > 12) t -= 0.0;
      if (o.draft && w > 12 && h > 8) { const d = o.draft + 1; // a chisel margin: a 1 px line inset, shadowed west and south, lit north and east
        const inX = i >= d && i <= w - 1 - d, inY = j >= d && j <= h - 1 - d;
        if (inY && i === d) t = b - 1; else if (inY && i === w - 1 - d) t = b + 1; else if (inX && j === h - 1 - d) t = b - 1; else if (inX && j === d) t = b + 1; }
      if (o.cut && (w - 1 - i) + j < o.cut) t = J + 0.4;
      if (o.f) t += o.f(i, j);
    }
    P(im, x + i, y + j, idx(R, t));
  }
}
// lay courses: rows [{ h, w: [], off }] from y0; paint(r, n, x, w, y, h) -> [b, opts]
export function lay(im, y0, rows, paint) {
  let y = y0;
  rows.forEach((row, r) => { let x = row.off || 0; row.w.forEach((w, n) => { const [b, o] = paint(r, n, x, w, y, row.h); blk(im, x, y, w, row.h, b, o || {}); x += w; }); y += row.h; });
  return y;
}
export const courseRows = (S, hs, pat, off, seed = 1) => { const hh = fit(S, hs, seed); return hh.map((h, r) => ({ h, w: fit(S, typeof pat === 'function' ? (k, q) => pat(k, q, r) : pat, seed + r * 17), off: typeof off === 'function' ? off(r) : off })); };
// a brass (bronze) plate with two pin heads, lit upper right: w x h at x, y
export function plaque(im, x, y, w, h, b = 4) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0 || i === w - 1) t += 1; if (i === 0 || j === h - 1) t -= 1.6; else if (j === 1 || i === 1) t -= 0.4; P(im, x + i, y + j, idx(BRZ, t)); }
  for (const [px, py] of [[x + 2, y + 2], [x + w - 4, y + 2], [x + 2, y + h - 4], [x + w - 4, y + h - 4]]) for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) P(im, px + i, py + j, idx(BRZ, i === 1 && j === 0 ? b + 1.8 : i === 0 && j === 1 ? b - 2 : b + 0.4));
  for (let i = 4; i < w - 4; i++) P(im, x + i, y + (h >> 1), idx(BRZ, b - 1.2));
}
// a 3 x 3 nail-stud, lit upper right (bronze)
export function stud(im, x, y, R = BRZ, b = 4.4) { P(im, x, y, idx(R, b - 1)); P(im, x + 1, y, idx(R, b + 1)); P(im, x + 2, y, idx(R, b + 1)); P(im, x, y + 1, idx(R, b - 1)); P(im, x + 1, y + 1, idx(R, b)); P(im, x + 2, y + 1, idx(R, b + 0.8)); P(im, x + 1, y + 2, idx(R, b - 1.6)); P(im, x + 2, y + 2, idx(R, b - 1)); }
// a bevelled strip of any ramp: horizontal (len along x) or vertical
export function strip(im, x, y, len, t, vert, R, b, o = {}) {
  for (let u = 0; u < t; u++) { const f = t === 1 ? 0.5 : u / (t - 1); const tt = vert ? (f < 0.3 ? b - 1 : f > 0.7 ? b + 1 : b) : (f < 0.3 ? b + 1 : f > 0.7 ? b - 1 : b);
    for (let k = 0; k < len; k++) P(im, vert ? x + u : x + k, vert ? y + k : y + u, idx(R, tt + (o.f ? o.f(k, u) : 0))); }
}
// an iron eye plate with a ring hanging (a chain eye): plate 5x5, ring 6 wide 8 tall under it
export function eyeRing(im, x, y) {
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) P(im, x + i, y + j, idx(IRN, (i === 0 || j === 4) ? 1.2 : (i === 4 || j === 0) ? 4.2 : 3));
  P(im, x + 2, y + 2, IRN[0]);
  const ring = ['.1111.', '1....1', '1....1', '1....1', '.1111.']; // a ring seen side-on: oval with a dark hole, lit right side
  ring.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '1') P(im, x - 0 + i, y + 5 + j, idx(IRN, i >= 4 ? 4.6 : i === 0 ? 2.2 : j === 0 ? 4 : 2.6)); });
  for (let j = 0; j < 3; j++) { P(im, x + 1 + 1, y + 6 + j, idx(DPR, 0.4)); P(im, x + 3, y + 6 + j, idx(DPR, 0.4)); }
}
const LSMAP = new Map(LS.map((c, i) => [c, i]));
// shift a painted limestone pixel along LS (stays on the palette); other colours are left alone
export const dim = (im, x, y, d) => { const i = LSMAP.get(G(im, x, y)); if (i !== undefined) P(im, x, y, idx(LS, i + d)); };
export const cl = (seed, S, n = 6, mf = 4) => field(seed, S, n, mf);
export { P, G, rect, idx, hash, field, wrap, mkI, E, Z, HP };
