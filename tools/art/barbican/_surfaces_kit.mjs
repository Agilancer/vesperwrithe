// Barbican surface kit: painting on a square torus S (64, 128 or 256), master ramps only, one light from the upper right.
// The gate-works are soot-dark dressed stone, black iron and pale guard-post oak; everything here wraps both ways.
export * from '../lab/_surfaces_kit.mjs';
import { P, G, rect, idx, hash, lift, field, E, wrap } from '../lab/_surfaces_kit.mjs';
export const SN = E.stone, DP = E.deep, IR = E.iron, WD = E.wood, BK = E.bark, EA = E.earth, SK = E.sky, WX = E.wax;

// a row of block widths that adds up to exactly S: `pat` repeated, the last one trimmed (or folded into its neighbour when tiny)
export function fit(S, pat, seed = 1) {
  const out = []; let t = 0, k = 0;
  while (t < S) { let w = typeof pat === 'function' ? pat(k, hash(k, 3, seed)) : pat[k % pat.length]; k++; if (t + w > S) w = S - t; out.push(w); t += w; }
  if (out.length > 1 && out[out.length - 1] < 6) { const l = out.pop(); out[out.length - 1] += l; }
  return out;
}
// A dressed block of w x h whose west column and foot row are the joint (dark), lit on its top row and east column,
// optionally with a drafted margin (a chiselled flat band round a slightly raised face).
// o: m mortar tone (0), draft px, cut (a chipped corner size), f(i, j) tone delta, face tone offset
export function dressed(im, x, y, w, h, R, b, o = {}) {
  const m = o.m ?? 0, d = o.draft || 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let t;
    if (i === 0 || j === h - 1) t = m + (j === h - 1 && i > 0 ? 0.3 : 0);
    else {
      const fi = i - 1, fj = j, fw = w - 1, fh = h - 1;
      t = b + (o.f ? o.f(i, j) : 0);
      if (fj === 0) t += 1; else if (fj === fh - 1 && fh > 4) t -= 0.8;
      if (fi === fw - 1) t += 0.8; else if (fi === 0) t -= 0.5;
      if (d && fw > d * 3 && fh > d * 3) {
        const edge = fi < d || fj < d || fi >= fw - d || fj >= fh - d;
        if (edge) t += (fj < d || fi >= fw - d) && !(fj >= fh - d || fi < d) ? 0.2 : -0.6; else t += (o.face ?? 0.5);
      }
      if (o.cut && w > 8 && h > 6) { const c = o.cut; // a chipped arris: a small triangle gone from the top-right or the top-left corner
        if (o.cutR && fi >= fw - c && fj < c - (fw - 1 - fi)) t = m + 0.4;
        if (o.cutL && fi < c && fj < c - fi) t = m + 0.4; }
    }
    P(im, x + i, y + j, idx(R, t));
  }
}
// lay courses: rows is [{ h, w: widths[], off }]; paint(r, n, x, w, y, h) gives [R, base, opts]; rows run down from y0
export function lay(im, y0, rows, paint) {
  let y = y0;
  rows.forEach((row, r) => {
    let x = -(row.off || 0);
    row.w.forEach((w, n) => { const [R, b, o] = paint(r, n, x, w, y, row.h); dressed(im, x, y, w, row.h, R, b, o || {}); x += w; });
    y += row.h;
  });
  return y;
}
// n courses of height h whose blocks follow `pat`; offset of course r is off(r)
export const courses = (S, n, h, pat, off, seed = 1) => Array.from({ length: n }, (_, r) => ({ h, w: fit(S, typeof pat === 'function' ? (k, q) => pat(k, q, r) : pat, seed + r * 17), off: off(r) }));
// darken (d < 0) or lift a w x h patch along the pixels' own ramps
export function tint(im, x, y, w, h, d) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) lift(im, x + i, y + j, d); }
// soot running DOWN from (x, y0): a column that widens and fades; w wide at the top, len long, strength d (negative)
export function soot(im, x, y0, len, w, d = -1.4) {
  for (let j = 0; j < len; j++) { const f = j / len, ww = Math.max(2, Math.round(w * (0.9 + f * 0.5))), amt = f < 0.45 ? d : f < 0.75 ? d * 0.6 : d * 0.3;
    for (let i = -(ww >> 1); i < ww - (ww >> 1); i++) lift(im, x + i, y0 + j, amt); }
}
// a rivet / nail head, 2 x 2: lit upper right
export function rivet(im, x, y, R = IR, b = 4) { P(im, x, y, idx(R, b + 0.6)); P(im, x + 1, y, idx(R, b + 1)); P(im, x, y + 1, idx(R, b - 1)); P(im, x + 1, y + 1, idx(R, b - 0.4)); }
// a chip: a dark 2-3 px notch (never a single pixel)
export function chip(im, x, y, w, h, R, t) { for (let j = 0; j < h; j++) for (let i = 0; i < w - j; i++) P(im, x + i, y + j, idx(R, t)); }
// rust: a short run of earth/wood streaks down from (x, y0)
export function rust(im, x, y0, len, w = 2) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) P(im, x + i, y0 + j, idx(EA, 3 + (i === w - 1 ? 0.8 : 0) - (j > len - 2 ? 1 : 0))); }
// a round bar running along x (horiz) or y: thick t, lit side towards the upper right, dark foot
export function bar(im, x, y, len, t, vert = false, R = IR, b = 3, o = {}) {
  for (let u = 0; u < t; u++) { const f = t === 1 ? 0.5 : u / (t - 1); const tone = vert ? (f < 0.25 ? b - 1.2 : f < 0.6 ? b : f < 0.9 ? b + 1.2 : b + 0.4) : (f < 0.3 ? b + 1.4 : f < 0.65 ? b + 0.2 : f < 0.9 ? b - 1 : b - 1.8);
    for (let k = 0; k < len; k++) P(im, vert ? x + u : x + k, vert ? y + k : y + u, idx(R, tone + (o.f ? o.f(k, u) : 0))); }
}
// a weathered plank / board of oak: grain runs the length; vert true for upright boards; the lit side/top and a dark seam
export function board(im, x, y, w, h, R, b, o = {}) {
  const vert = !!o.vert, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const along = vert ? j : i, across = vert ? i : j, W = vert ? w : h, L = vert ? h : w;
    const g = hash(Math.floor((along + (o.sh || 0)) / (10 + (across % 3) * 4)), (across >> 1) + x * 3 + y * 7, seed);
    let t = b + (g < 0.2 ? -0.7 : g > 0.9 ? 0.5 : 0);
    if (across === 0) t += vert ? -1.3 : 1; else if (across === W - 1) t += vert ? 1 : -1.3;
    if (o.seam !== false && along === L - 1 && !vert) t = b - 2; if (vert && j === h - 1 && o.seam !== false) t = b - 2;
    if (o.f) t += o.f(i, j);
    P(im, x + i, y + j, idx(R, t));
  }
}
// a single smooth 'tone cloud' over the torus used to vary block faces: returns f(x, y) in about -1..1
export const cloud = (seed, S, n = 6, mf = 4) => field(seed, S, n, mf);
export { P, G, rect, idx, hash, lift, field, E, wrap };
