// Barracks Ward surface kit: painting on a square torus S (64, 128 or 256), master ramps only (ENV, ZOMBIE, HERO), one light from the upper right.
// The ward is SCRUBBED: cool slate-grey stone (no soot), dimmed lime-wash, pale deal boarding, brick, beaten gravel. Every wall is ONE family of
// three close values; chips, marks and nails are 2 to 4 px groups, never noise. Tones are whole steps of the ramp (a half step would speckle).
export * from '../lab/_surfaces_kit.mjs';
import { P, G, rect, idx, hash, lift, field, E, Z, wrap, mkI, line } from '../lab/_surfaces_kit.mjs';
// cool slate-grey stone, dark -> light: joint, shadow, face, face, worn face, rim, moon
export const SLATE = [E.stone[1], E.iron[2], E.iron[3], E.marble[3], E.marble[4], E.marble[5], E.marble[6]];
// dimmed lime-wash (never lilac, never white): shadow, grey, body, body, lit
export const LIME = [E.bark[4], Z.bone[1], Z.bone[2], E.marble[7], Z.bone[3]];   // pale scrubbed wash: grey shade, warm pale body, cold lit step
// scrubbed pale deal: seam, grey, board, board, scrubbed pale, lit
export const DEAL = [E.bark[3], E.bark[4], Z.gambeson[1], Z.gambeson[2], Z.gambeson[3], Z.bone[2]];   // pale scrubbed deal (mess, gallery)
export const GREYD = [E.bark[1], E.bark[2], E.bark[3], E.bark[4], Z.gambeson[1], Z.gambeson[2]];   // silvered grey deal (stables)
export const WARM = [E.wood[0], E.wood[1], E.wood[2], E.wood[3], E.wood[4], Z.rag[4]];   // red-brown deal (bunk walls, outside stairs)
export const HONEY = [E.wood[1], E.wood[2], E.wood[3], E.wood[4], Z.rag[4], E.wood[5]];   // honey deal (bunk floors)
export const OLDDEAL = [E.bark[1], E.bark[2], E.bark[3], E.bark[4], E.wood[2], E.wood[3]];
export const BRICK = [E.bark[4], Z.ragB[3], Z.gambeson[2], Z.gambeson[3], E.wax[1], E.wax[1]];   // pale yellow stock brick, lime mortar
export const MORT = [E.stone[1], E.stone[2], E.marble[3]];
export const GRV = [E.earth[0], E.earth[1], E.earth[2], E.earth[3], E.earth[4], E.earth[5]];
export const CLAY = [E.earth[1], E.earth[2], E.earth[3], E.earth[4], E.earth[5]];
export const SLT = [E.iron[1], E.iron[2], E.iron[3], E.iron[4], E.iron[5]];
export const IR = E.iron, DP = E.deep, STR = [Z.ragB[2], Z.ragB[3], Z.gambeson[3], E.wax[1]];   // straw
export const CHALK = [Z.bone[1], Z.bone[2], Z.bone[3]];
export const BUFF = [E.bark[3], E.bark[4], Z.gambeson[1], Z.gambeson[2], Z.gambeson[3]];
// deal boards: tone 3 or, one board in three, the scrubbed-pale 4 (a darker step reads pink)
export const dt = (h, b = 3) => (h > 0.64 ? b + 1 : b);
export const pick = (a, h) => a[Math.min(a.length - 1, Math.floor(h * a.length))];
export const rnd = hash;
// widths summing to exactly S: `pat` repeated; a short remainder is folded into the last block
export function fit(S, pat, seed = 1) {
  const out = []; let t = 0, k = 0;
  while (t < S) { let w = typeof pat === 'function' ? pat(k, hash(k, 3, seed)) : pat[k % pat.length]; k++; if (t + w > S) w = S - t; out.push(w); t += w; }
  if (out.length > 1 && out[out.length - 1] < 6) { const l = out.pop(); out[out.length - 1] += l; }
  return out;
}
// A block w x h: joint on its west column and foot row (dark), a lit top row and east column, a shaded lower face row.
// R ramp, b whole base step; o.m mortar step, o.rim lift of the lit edges (1), o.low (1), o.f(i, j) step delta, o.cut chip size
export function blk(im, x, y, w, h, R, b, o = {}) {
  const m = o.m ?? 0, rim = o.rim ?? 1, low = o.low ?? 1, e = o.e ?? 1, MC = o.M ? idx(o.M, o.mt ?? 1) : idx(R, m), jw = o.jw ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let c;
    if (i < jw || j >= h - jw) c = MC;
    else { let t = b; if (j === 1 && h > 4) t += rim; else if (j === h - 2 && h > 5) t -= low; if (i === w - 1 && w > 4) t += e; if (o.f) t += o.f(i, j); c = idx(R, t); }
    if (o.cut && w > 6 && h > 5) { const k = o.cut; if (o.cutR && i >= w - 1 - k && j < k - (w - 1 - i) + 1 && j > 0) c = MC; if (!o.cutR && i < k + 1 && i > 0 && j < k - i + 1 && j > 0) c = MC; }
    P(im, x + i, y + j, c);
  }
}
// lay courses: rows [{ h, w: [], off }] downward from y0; paint(r, n, x, w, y, h) -> [R, base, opts]
export function lay(im, y0, rows, paint) {
  let y = y0;
  rows.forEach((row, r) => { let x = -(row.off || 0); row.w.forEach((w, n) => { const [R, b, o] = paint(r, n, x, w, y, row.h); blk(im, x, y, w, row.h, R, b, o || {}); x += w; }); y += row.h; });
  return y;
}
export const courses = (S, n, h, pat, off, seed = 1) => Array.from({ length: n }, (_, r) => ({ h, w: fit(S, typeof pat === 'function' ? (k, q) => pat(k, q, r) : pat, seed + r * 17), off: off(r) }));
// a whole-step tone choice for a block: b - 1, b or b + 1 by hash (weights a, c in 0..1 for the low and high)
export const bt = (h, b, lo = 0.2, hi = 0.85) => (h < lo ? b - 1 : h > hi ? b + 1 : b);
// a chip: a 2..4 px dark notch (never a single pixel), lit upper lip
export function chip(im, x, y, w, h, R, t) { for (let j = 0; j < h; j++) for (let i = 0; i < w - j; i++) P(im, x + i, y + j, idx(R, t)); }
// a patch w x h of whole-step lift d, rounded corners
export function patch(im, x, y, w, h, d) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 || i === w - 1) && (j === 0 || j === h - 1) && w > 2 && h > 2) continue; lift(im, x + i, y + j, d); } }
// a nail head 2 x 1 (lit right)
export function nail(im, x, y, R = IR, b = 4) { P(im, x, y, idx(R, b - 1)); P(im, x + 1, y, idx(R, b + 1)); }
// a plank of deal: vert (long side along y). seam dark on the west / foot, lit east / top, a few long grain runs; o.knot [i, j]
export function plank(im, x, y, w, h, R, b, o = {}) {
  const vert = o.vert !== false, seed = o.seed ?? 1, A = vert ? w : h, Lg = vert ? h : w, sm = o.seam ?? 2;
  for (let a = 0; a < A; a++) for (let l = 0; l < Lg; l++) {
    let t = b;
    if (vert) { if (a === 0) t = b - sm; else if (a === A - 1) t = b + 1; } else { if (a === 0) t = b + 1; else if (a === A - 1) t = b - sm; }
    if (a > 0 && a < A - 1 && A > 4) { const g = hash(a, Math.floor((l + (o.sh || 0)) / 9), seed + 11); if (g < 0.13) t -= 1; }
    if (o.f) t += o.f(a, l);
    if (vert) P(im, x + a, y + l, idx(R, t)); else P(im, x + l, y + a, idx(R, t));
  }
  if (o.knot) { const [ki, kj] = o.knot, kx = vert ? x + ki : x + kj, ky = vert ? y + kj : y + ki; for (const [dx, dy, d] of [[0, 0, -2], [1, 0, -2], [0, 1, -1], [1, 1, -2], [-1, 0, -1], [2, 1, -1]]) P(im, kx + dx, ky + dy, idx(R, b + d)); }
}
// a diagonal run of thickness t from (x0, y0) to (x1, y1) painted by f(k) -> colour (stepped pixels, not a rotated bitmap)
export function diag(im, x0, y0, x1, y1, t, f) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); for (let k = 0; k < t; k++) P(im, x + k, y, f(k, t, i)); } }
export { P, G, rect, idx, hash, lift, field, E, Z, wrap, mkI, line };
// rectangles of an irregular chip: a main rect and a stepped second one (never a clean oval)
export function scatter(S, n, seed, yc, span, wmin, wmax, hmax = 4) {
  const out = [];
  for (let k = 0; k < n; k++) {
    const x = Math.floor(hash(k, 1, seed) * S), y = Math.floor(yc + (hash(k, 2, seed) - 0.5) * span), w = wmin + Math.floor(hash(k, 3, seed) * (wmax - wmin + 1)), h = 2 + Math.floor(hash(k, 4, seed) * (hmax - 1));
    out.push([x, y, w, h], [x + Math.floor(w * 0.35), y + Math.floor(h * 0.6), Math.max(2, Math.floor(w * 0.6)), h]);
  }
  return out;
}
// lime-wash laid over what is painted: mask(x, y) true where washed (rects: chips knocked out). The body is one step with a few brush-drag strokes a step
// lighter; the wash edge is lit where bare stone lies above or east and shaded where it lies below, so a chip reads as a chip.
// Rain streaks (2 px wide) run down from the list o.st = [[x, y, len]]; o.crack = [[x, y, n]] stepped hairlines.
export function wash(im, S, mask, rects, o = {}) {
  const M = new Uint8Array(S * S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) M[y * S + x] = mask ? (mask(x, y) ? 1 : 0) : 1;
  for (const [x, y, w, h] of rects || []) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) M[wrap(y + j, S) * S + wrap(x + i, S)] = 0;
  const m = (x, y) => M[wrap(y, S) * S + wrap(x, S)], b = o.b ?? 2, lit = new Set(), under = o.ghost ? Uint32Array.from(im.d) : null, jc = idx(SLATE, 0);
  for (let k = 0; k < (o.strokes ?? 14); k++) { const x = Math.floor(hash(k, 5, o.seed ?? 1) * S), y = Math.floor(hash(k, 6, o.seed ?? 1) * S), w = 8 + Math.floor(hash(k, 7, o.seed ?? 1) * 8); for (let j = 0; j < 2; j++) for (let i = 0; i < w - j * 3; i++) lit.add(wrap(y + j, S) * S + wrap(x + i + j * 2, S)); }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (m(x, y)) {
    let t = b + (lit.has(y * S + x) ? 1 : 0);
    if (!m(x, y - 1)) t += 1; else if (!m(x, y + 1)) t -= 1; else if (!m(x + 1, y)) t += 1; else if (!m(x - 1, y) && t > 1) t -= 1;
    if (under && under[y * S + x] === jc) t -= 1;
    P(im, x, y, idx(LIME, t));
  }
  for (const [x, y, len] of o.st || []) for (let j = 0; j < len; j++) for (let i = 0; i < 2; i++) if (m(x + i, y + j)) lift(im, x + i, y + j, -1);
  return M;
}
