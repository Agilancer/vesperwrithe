// Cinder Quarter surface kit: painting on a square torus S (64, 128 or 256), master ramps only, one light from the upper right.
// The quarter is soot-black clinker brick, cast slag, charred timber, ribbed iron and ash. Every wall is ONE family of three close
// values; mortar is the ash-grey; heat never shows on a surface (dull ember only in slits); everything wraps both ways.
export * from '../lab/_surfaces_kit.mjs';
import { P, G, rect, idx, hash, lift, field, E, wrap, mkI, settle } from '../lab/_surfaces_kit.mjs';
export const DP = E.deep, EA = E.earth, BK = E.bark, IR = E.iron, WD = E.wood, HL = E.hall, WA = E.water, MI = E.mist, ST = E.stone;
// NOTE: check.mjs only knows ENV, ZOMBIE and HERO ramps (2% allowance), so the ash-grey mortar is the stone ramp's low end and the
// vitrified glaze is the deep ramp's violet; no PHOBOS / ARMS ramp is used here.
export const CH = E.earth, AS = E.stone.slice(1), OB = E.deep.slice(2), EB = E.bark, EM = E.earth;
export { P, G, rect, idx, hash, lift, field, E, wrap, mkI, settle };

// a list of values whose sum is exactly S: `pat` (array or fn(k, h)) repeated, the last one trimmed or folded into its neighbour
export function fit(S, pat, seed = 1) {
  const out = []; let t = 0, k = 0;
  while (t < S) { let w = typeof pat === 'function' ? pat(k, hash(k, 3, seed)) : pat[k % pat.length]; k++; if (t + w > S) w = S - t; out.push(w); t += w; }
  if (out.length > 1 && out[out.length - 1] < 5) { const l = out.pop(); out[out.length - 1] += l; }
  return out;
}
// A block of w x h: the west column and the foot row are mortar (MR at tone m), the face is `t`, lit on its top row and east column.
// o: lit (top/east lift, default 0.8), foot (extra dark foot row), cut (a chipped top corner)
export function blk(im, x, y, w, h, R, t, MR, m, o = {}) {
  const lit = o.lit ?? 1.1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let c;
    if (i === 0 || j === h - 1) c = idx(MR, m + (j === h - 1 && i > 0 ? -0.2 : 0));
    else { let v = t; if (j === 0) v += lit; else if (j === h - 2 && h > 5) v -= 0.5; if (i === w - 1) v += lit * 0.7; if (o.f) v += o.f(i, j); c = idx(R, v); }
    P(im, x + i, y + j, c);
  }
}
// a vitrified blister / glaze run: a 3 x 2 .. 4 x 3 dull violet-black group, lit upper right, never a single pixel
export function blister(im, x, y, w = 3, h = 2, b = 2) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if ((i === 0 && j === 0) || (i === w - 1 && j === h - 1 && w > 3)) continue; P(im, x + i, y + j, idx(OB, b + (j === 0 && i > 0 ? 1 : 0) + (i === w - 1 ? 0.5 : 0) - (j === h - 1 ? 0.6 : 0))); }
}
// courses of bricks. o: R, tones[3] (the family's three close values), MR/m (mortar), rows (heights array or number), bw(k, q, r) widths pattern,
// off(r) offsets, seed, blister (probability per brick), lit, f(i, j, x, y) extra tone, hdr(r) true for a header course
export function brickWall(im, o) {
  const S = im.w, rh = typeof o.rows === 'number' ? Array(S / o.rows).fill(o.rows) : o.rows, MR = o.MR || AS, m = o.m ?? 1.2, sd = o.seed ?? 1;
  let y = 0;
  rh.forEach((h, r) => {
    const w = fit(S, typeof o.bw === 'function' ? (k, q) => o.bw(k, q, r) : o.bw, sd + r * 13); let x = -(o.off ? o.off(r) : (r % 2) * (w[0] >> 1));
    w.forEach((ww, n) => {
      const q = hash(n, r, sd), tone = o.tones[q < 0.34 ? 0 : q < 0.7 ? 1 : 2], bx = x;
      blk(im, x, y, ww, h, o.R, tone + (o.shade ? o.shade(x, y) : 0), MR, m, { lit: o.lit, f: o.f ? (i, j) => o.f(i, j, bx + i, y + j) : null });
      if (o.blister && hash(n, r, sd + 7) < o.blister && ww > 8 && h > 5) blister(im, x + 3 + Math.floor(hash(n, r, sd + 8) * (ww - 9)), y + 1 + (h > 7 ? Math.floor(hash(n, r, sd + 9) * 3) : 1), 3 + (q > 0.8 ? 1 : 0), 2 + (h > 7 && q > 0.5 ? 1 : 0), 2);
      x += ww;
    });
    y += h;
  });
}
// soot running DOWN from (x, y0): a column that widens and fades, w wide at the top
export function soot(im, x, y0, len, w, d = -1.2) {
  for (let j = 0; j < len; j++) { const f = j / len, ww = Math.max(2, Math.round(w * (0.9 + f * 0.6))), amt = f < 0.45 ? d : f < 0.75 ? d * 0.6 : d * 0.3;
    for (let i = -(ww >> 1); i < ww - (ww >> 1); i++) lift(im, x + i, y0 + j, amt); }
}
// a soot fan: a cone rising from (x, y) (a window head or flue mouth), hw half-width at the top, three stepped bands
export function fan(im, x, y, h, hw, d = -1.2) {
  for (let j = 0; j < h; j++) { const f = j / h, w = Math.round(hw * (1 - f) * 0.35 + hw * (1 - f) * 0.65 * (f < 0.5 ? 1 : 1));
    const a = Math.max(2, Math.round(hw * (0.45 + 0.55 * f))); for (let i = -a; i <= a; i++) { const q = Math.abs(i) / a; lift(im, x + i, y - j, q < 0.45 ? d * (1 - f * 0.5) : q < 0.8 ? d * 0.6 * (1 - f * 0.5) : d * 0.3 * (1 - f * 0.5)); } }
}
// an iron plate or bar: lit top row and east column, dark west and foot
export function plate(im, x, y, w, h, b = 3, R = IR) { rect(im, x, y, w, h, (i, j) => idx(R, b + (j === 0 ? 1.2 : 0) + (i === w - 1 ? 0.8 : 0) - (i === 0 ? 0.8 : 0) - (j === h - 1 ? 1.2 : 0))); }
// a rivet / bolt head 2 x 2, lit upper right
export function bolt(im, x, y, R = IR, b = 4) { P(im, x, y, idx(R, b + 0.6)); P(im, x + 1, y, idx(R, b + 1.2)); P(im, x, y + 1, idx(R, b - 1)); P(im, x + 1, y + 1, idx(R, b - 0.4)); }
// rust run down from (x, y0), 2 wide, earth and wood tones
export function rust(im, x, y0, len, w = 2) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) P(im, x + i, y0 + j, idx(EA, 3.4 + (i === w - 1 ? 0.8 : 0) - (j > len - 3 ? 1.2 : 0))); }
// a chip: a dark 3 x 2 notch
export function chip(im, x, y, w, h, R, t) { for (let j = 0; j < h; j++) for (let i = 0; i < w - j; i++) P(im, x + i, y + j, idx(R, t)); }
// a charred board seen face-on: vertical, w wide, from y0 over h rows; split checks (dark runs) and a lit east edge
export function charBoard(im, x, y, w, h, R, b, o = {}) {
  const sd = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let t = b + (i === 0 ? -1.1 : i === w - 1 ? 0.8 : 0) + (o.f ? o.f(i, j) : 0);
    if (i === 0 && !o.noseam) t = b - 1.6;
    P(im, x + i, y + j, idx(R, t));
  }
  // split checks: 1 px wide, 5..11 long, dark; and a paler char scale beside it
  const nc = o.checks ?? 2;
  for (let c = 0; c < nc; c++) { const cx = x + 1 + Math.floor(hash(c, x, sd) * Math.max(1, w - 3)), cy = y + Math.floor(hash(c, y + x, sd + 1) * (h - 10)), len = 5 + Math.floor(hash(c, 4, sd) * 7);
    for (let k = 0; k < len; k++) { P(im, cx + (k > len * 0.6 ? 1 : 0), cy + k, idx(R, b - 2)); if (k % 3 !== 2) P(im, cx + 1 + (k > len * 0.6 ? 1 : 0), cy + k, idx(R, b + 0.8)); } }
}
// a smooth value field cloud for tone drift (use thresholded in steps only)
export const cloud = (seed, S, n = 6, mf = 4) => field(seed, S, n, mf);

// a scorched patch: a ragged-edged rectangle darkened by d, with a dull ember glint (2 x 1, hall ramp) near its heart when ember is set
export function scorch(im, x, y, w, h, d = -1.6, ember = false) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = (i < 2 || i >= w - 2) && (j < 2 || j >= h - 2); const r = hash(i >> 1, j >> 1, x + y) < 0.25 && (i < 3 || j < 2 || i > w - 4 || j > h - 3); if (!e && !r) lift(im, x + i, y + j, d); }
  if (ember) { P(im, x + (w >> 1), y + (h >> 1), idx(E.hall, 4)); P(im, x + (w >> 1) + 1, y + (h >> 1), idx(E.hall, 3)); }
}
