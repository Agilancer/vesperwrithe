// The Laboratory's surface kit: painting on a square torus of any size S (64..256). Everything wraps.
// Master ramps only; the light is the castle's, from the upper right. Soot runs DOWN from flues and joints, never as noise.
import { Img, hash, rng } from '../px.mjs';
import { ENV as E, HERO as HP, ZOMBIE as Z } from '../palette.mjs';
import { idx } from '../env.mjs';
export { Img, hash, rng, idx, E, HP, Z };
export const BZ = E.bronze, VG = E.verdigris, IR = E.iron, HL = E.hall, DP = E.deep, EA = E.earth, ST = E.stone, WD = E.wood, FL = E.flame, WX = E.wax;
export const CU = Z.rust, LD = Z.helm, SL = E.glassG, GN = E.grass, IC = E.ice, GV = E.glassV, GB = E.glass, GRD = E.glassR, MB = E.marble, BN = Z.bone, DT = Z.dirt, RG = Z.ragB, GM = Z.gambeson;
export const wrap = (a, n) => ((Math.round(a) % n) + n) % n;
export const mkI = (S, R, t) => { const im = new Img(S, S); if (R) im.d.fill(idx(R, t)); return im; };
export const P = (im, x, y, c) => { const w = im.w; im.d[wrap(y, w) * w + wrap(x, w)] = c; };
export const G = (im, x, y) => im.d[wrap(y, im.w) * im.w + wrap(x, im.w)];
export const rect = (im, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
// a bevelled block lit from the upper right: hi on the top row, e on the east column, lo on the bottom, wt on the west
export function box(im, x, y, w, h, R, b, o = {}) {
  const hi = o.hi ?? 1, lo = o.lo ?? 1, e = o.e ?? 1, wt = o.w ?? 0;
  rect(im, x, y, w, h, (i, j) => { let t = b; if (j === 0) t += hi; else if (j === h - 1) t -= lo; if (i === w - 1) t += e; else if (i === 0) t -= wt; if (o.t) t += o.t(i, j); return idx(R, t); });
}
export function line(im, x0, y0, x1, y1, c) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
  for (;;) { P(im, x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}
// a ball / disc lit from the upper right; f(l, d) -> colour, l in [-1,1] (light), d the radius fraction
export function disc(im, cx, cy, r, f) {
  for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r + 0.3) continue; const l = ((x + 0.5) * 0.6 - (y + 0.5) * 0.6) / (r + 0.3); P(im, cx + x, cy + y, f(l, d / (r + 0.3), x, y)); }
}
export function ring(im, cx, cy, r, c, o = {}) { // 1 px circle (on the torus), `a0..a1` a part of it (radians)
  const n = Math.ceil(r * 7), a0 = o.a0 ?? 0, a1 = o.a1 ?? Math.PI * 2;
  for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; P(im, cx + Math.cos(a) * r, cy + Math.sin(a) * r, typeof c === 'function' ? c(a) : c); }
}
// shift a painted pixel along its own ramp (stays on the palette)
const RAMPS = [...Object.values(E), ...Object.values(HP), ...Object.values(Z)].filter(Array.isArray), MAP = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!MAP.has(c)) MAP.set(c, [R, i]); });
export const lift = (im, x, y, d) => { const c = G(im, x, y), e = MAP.get(c); if (e) P(im, x, y, idx(e[0], e[1] + d)); };
export const tone = (c) => MAP.get(c);
// a smooth periodic field in about [-1, 1] over an S square torus (whole-number frequencies)
export function field(seed, S, n = 4, mf = 3) {
  const T = []; for (let k = 0; k < n; k++) { let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mf), fy = Math.round((hash(k, 2, seed) * 2 - 1) * mf); if (!fx && !fy) fx = 1; T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.3 * (Math.abs(fx) + Math.abs(fy)))]); }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos((6.2832 * (fx * x + fy * y)) / S + ph); return s / norm; };
}
// The texture repeats, so where it is cut is free: roll the picture so the seam falls where its neighbours already agree.
const dd = (a, b) => Math.abs((a & 255) - (b & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255));
export function settle(im) {
  const S = im.w, col = (x0, x1) => { let s = 0; for (let y = 0; y < S; y++) s += dd(im.d[y * S + wrap(x0, S)], im.d[y * S + wrap(x1, S)]); return s; };
  const row = (y0, y1) => { let s = 0; for (let x = 0; x < S; x++) s += dd(im.d[wrap(y0, S) * S + x], im.d[wrap(y1, S) * S + x]); return s; };
  let rx = 0, ry = 0, bx = col(S - 1, 0), by = row(S - 1, 0);
  for (let s = 1; s < S; s++) { const c = col(s - 1, s); if (c < bx * 0.7) { bx = c; rx = s; } const r = row(s - 1, s); if (r < by * 0.7) { by = r; ry = s; } }
  if (!rx && !ry) return im;
  const out = new Img(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) out.d[y * S + x] = im.d[wrap(y + ry, S) * S + wrap(x + rx, S)];
  return out;
}
// ---- masonry. A brick wall of courses `bh` high; each brick `bw` wide; bond 'run' (half-bond), 'flem' (stretcher, header, alternating),
// 'third' (a third-bond), 'stack'. pick(i, j, n) -> [R, base]; the arris is lit on the top and east faces, the joint sits dark.
export function bricks(im, o) {
  const S = im.w, bh = o.bh ?? 8, bw = o.bw ?? 16, rows = S / bh, rnd = o.seed ?? 1, jt = o.joint || [EA, 0];
  rect(im, 0, 0, S, S, idx(jt[0], jt[1]));
  for (let j = 0; j < rows; j++) {
    let x = o.bond === 'stack' ? 0 : o.bond === 'third' ? -((j % 3) * Math.round(bw / 3)) : (j % 2) * (bw >> 1), n = 0;
    while (x < S) {
      let w = bw; if (o.bond === 'flem') w = (n + j) % 2 ? Math.max(4, bw >> 1) - 1 : bw;
      const [R, b] = o.pick(n, j, hash(n, j, rnd)); const hh = hash(n * 3 + 1, j * 5 + 2, rnd);
      for (let jj = 1; jj < bh; jj++) for (let ii = 0; ii < w - 1; ii++) {
        let t = b; if (jj === 1) t += 1; else if (jj === bh - 1) t -= 1; if (ii === w - 2) t += 1; else if (ii === 0) t -= 0.4;
        if (o.grain && hash(x + ii, j * bh + jj, rnd + 5) < o.grain) t -= 1;
        P(im, x + ii, j * bh + jj, idx(R, t + (hh < 0.12 ? -1 : hh > 0.9 ? 1 : 0)));
      }
      x += w; n++;
    }
  }
}
// a drip / streak running DOWN from (x, y0): w wide, len long, coloured by R at base tone t (lit east edge), ending in a bead
export function drip(im, x, y0, len, w, R, t, o = {}) {
  for (let j = 0; j < len; j++) {
    const ww = o.taper ? Math.max(1, Math.round(w * (1 - (j / len) * 0.5))) : w, sway = o.sway ? Math.round(Math.sin(j * 0.2 + x) * o.sway) : 0;
    for (let i = 0; i < ww; i++) P(im, x + i + sway, y0 + j, idx(R, t + (i === ww - 1 && ww > 1 ? 1 : 0) - (j > len - 3 ? 1 : 0)));
  }
  if (o.bead !== false) { P(im, x, y0 + len, idx(R, t)); P(im, x + 1, y0 + len, idx(R, t + 1)); P(im, x, y0 + len + 1, idx(R, t - 1)); }
}
// soot darkening: a column that runs down from a source, widening and fading (lifts down along the ramp, in whole bands)
export function sootDown(im, x, y0, len, w, d = -1, hard = 2) {
  for (let j = 0; j < len; j++) { const f = j / len, ww = Math.round(w * (0.6 + f * 0.7)), amt = f < 0.55 ? d : f < 0.85 ? d / 2 : 0;
    if (!amt) continue; for (let i = -(ww >> 1); i <= (ww >> 1); i++) { const edge = Math.abs(i) === (ww >> 1) && ww > 3; lift(im, x + i, y0 + j, edge ? Math.round(amt / hard) : Math.round(amt)); } }
}
// an irregular blot: calls f(x, y, e) for every pixel inside an ellipse whose rim wobbles (e in 0..1 is the distance fraction)
export function blot(im, cx, cy, rx, ry, seed, f, wob = 0.18) {
  for (let y = -ry - 3; y <= ry + 3; y++) for (let x = -rx - 3; x <= rx + 3; x++) { const dx = x / rx, dy = y / ry, a = Math.atan2(dy, dx), e = Math.hypot(dx, dy) * (1 + wob * Math.sin(a * 3 + seed) + wob * 0.6 * Math.sin(a * 5 + seed * 2.3)); if (e < 1) f(cx + x, cy + y, e, x, y); }
}
