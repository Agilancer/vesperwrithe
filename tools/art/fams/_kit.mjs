// The familiars' workshop: small creatures sculpted part by part on whole pixels.
//   every part is resolved at the pose it is in (nothing is ever turned or scaled as a bitmap), shaded in hard bands of a
//   master ramp from one light (the moon, upper left), and laid over what is behind it with a separation line on its
//   shadow side only; heads and small things are character grids. An ink line goes round the finished figure.
//   A frame is W x H; a flyer's origin is O, a walker's feet stand at G.
import { Img, grid, lerp, rad, bayer } from '../px.mjs';
import { INK } from '../palette.mjs';

export const W = 72, H = 72, OX = 36, OY = 36, GY = 60;
export const cel = () => new Img(W, H);
export const part = (fn) => { const i = cel(); fn(i); return i; };
const L = (() => { const v = [-0.5, -0.7, 0.51], n = Math.hypot(...v); return v.map((q) => q / n); })();
// bands for ramps of three to seven tones: where the light crosses each, the next tone begins
const BANDS = { 1: [], 2: [0.3], 3: [0.02, 0.62], 4: [-0.22, 0.28, 0.78], 5: [-0.36, 0.06, 0.46, 0.84], 6: [-0.46, -0.1, 0.24, 0.56, 0.88], 7: [-0.5, -0.2, 0.1, 0.38, 0.66, 0.9] };
export const tone = (R, v, b = 0) => { const T = BANDS[R.length] || BANDS[7]; let i = 0; while (i < T.length && v + b > T[i]) i++; return R[i]; };
export const lit = (nx, ny) => { const q = nx * nx + ny * ny, z = Math.sqrt(Math.max(0, 1 - q)); return nx * L[0] + ny * L[1] + z * L[2]; };

// an ellipsoid, its long axis turned by `a` degrees
export function blob(img, cx, cy, rx, ry, R, o = {}) {
  const a = rad(o.a || 0), c = Math.cos(a), s = Math.sin(a), m = Math.max(rx, ry) + 1;
  for (let y = Math.floor(cy - m); y <= cy + m; y++) for (let x = Math.floor(cx - m); x <= cx + m; x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = (dx * c + dy * s) / rx, v = (-dx * s + dy * c) / ry; if (u * u + v * v > 1) continue;
    const l = lit(u * c - v * s, u * s + v * c), t = o.fn ? o.fn(x, y, l, u, v) : tone(R, l, o.b || 0); if (t) img.px(x, y, t);
  } return img;
}
// a limb: a chain of nodes [x, y, radius]
export function limb(img, N, R, o = {}) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y, r] of N) { x0 = Math.min(x0, x - r); y0 = Math.min(y0, y - r); x1 = Math.max(x1, x + r); y1 = Math.max(y1, y + r); }
  for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
    const px = x + 0.5, py = y + 0.5; let best = 1e9, bx = 0, by = 0, br = 1, at = 0;
    for (let i = 0; i < Math.max(1, N.length - 1); i++) { const A = N[i], B = N[i + 1] || A, dx = B[0] - A[0], dy = B[1] - A[1], q = dx * dx + dy * dy, t = q ? Math.max(0, Math.min(1, ((px - A[0]) * dx + (py - A[1]) * dy) / q)) : 0, cx = A[0] + dx * t, cy = A[1] + dy * t, r = lerp(A[2], B[2], t), d = Math.hypot(px - cx, py - cy) - r; if (d < best) { best = d; bx = cx; by = cy; br = r; at = i + t; } }
    if (best > 0) continue; const l = lit((px - bx) / Math.max(br, 0.9), (py - by) / Math.max(br, 0.9)), c = o.fn ? o.fn(x, y, l, at) : tone(R, l, o.b || 0); if (c) img.px(x, y, c);
  } return img;
}
export const ln = (img, P, c) => { for (let i = 0; i + 1 < P.length; i++) img.line(Math.floor(P[i][0]), Math.floor(P[i][1]), Math.floor(P[i + 1][0]), Math.floor(P[i + 1][1]), c); return img; };
// letters onto colours: pal('abcd', ramp, from) or pal('x', colour), any number of them
export const pal = (...a) => { const o = {}; for (let i = 0; i < a.length; i += 2) { const s = a[i], v = a[i + 1]; if (Array.isArray(v)) { let from = 0; if (Array.isArray(v[0])) from = v[1]; const R = Array.isArray(v[0]) ? v[0] : v; [...s].forEach((ch, k) => { o[ch] = R[from + k]; }); } else o[s] = v; } return o; };
export const R = (s) => s.trim().split(/\s+/);
export const stamp = (img, rows, p, x, y, o) => img.blit(grid(typeof rows === 'string' ? R(rows) : rows, p), x, y, o);
// lay one part over what is there: where it covers something its lower right side is lined in `sep`
export function lay(dst, src, sep = null, all = false) {
  if (sep) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!(dst.a(x, y)) || src.a(x, y)) continue; if (src.a(x - 1, y) || src.a(x, y - 1) || (all && (src.a(x + 1, y) || src.a(x, y + 1)))) dst.px(x, y, sep); }
  return dst.blit(src, 0, 0);
}
// the moon's rim on a dark thing: pixels open to the upper left, thick enough to keep their own tone under it. m maps a tone to its rim
export function moonrim(img, pick, o = {}) {
  const s = Img.from(img), on = (x, y) => s.a(x, y) > 0, run = (x, y, ax, ay) => { let n = 1; for (const d of [1, -1]) for (let k = 1; k < 5 && on(x + ax * k * d, y + ay * k * d); k++) n++; return n; };
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!on(x, y)) continue; const up = !on(x, y - 1), side = !on(x - 1, y); if (!up && !side) continue; if (Math.min(run(x, y, 1, 0), run(x, y, 0, 1)) < (o.min || 3)) continue; const c = pick(s.get(x, y), up, side, x, y); if (c) img.px(x, y, c); }
  return img;
}
// a wing of skin on long fingers. S shoulder, E elbow, K wrist, tips the finger ends from the leading one back, root where
// it meets the flank. skin: [shade, skin, lit skin]; bone: [dark, bone, lit bone]. Each panel hangs from the finger above
// it: a shade under that finger, the skin, and its lit slack toward the hem
export function skinWing(img, w) {
  const { S, E, K, tips, root, skin, bone, sag = 0.26, claw, sagIn = 0.3 } = w, P = [S, E, K, tips[0]], all = [...tips, root];
  for (let i = 0; i + 1 < all.length; i++) { const a = all[i], b = all[i + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], last = i + 2 === all.length, c = last ? E : K, g = last ? sagIn : sag; P.push([m[0] + (c[0] - m[0]) * g, m[1] + (c[1] - m[1]) * g], b); }
  const D = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t); };
  img.poly(P, skin[1]); const s = Img.from(img), on = (x, y) => s.a(x, y) > 0;
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!on(x, y)) continue; const p = [x + 0.5, y + 0.5];
    if (Math.min(D(p, S, E), D(p, E, K)) < 2.3) img.px(x, y, skin[0]); else if (!on(x, y + 1) || !on(x, y + 2)) img.px(x, y, skin[2]); }
  tips.forEach((t, i) => { if (i) { ln(img, [K, t], bone[1]); } });
  ln(img, [K, tips[0]], bone[2]);
  limb(img, [[S[0], S[1], 1.1], [E[0], E[1], 0.95], [K[0], K[1], 0.95]], bone); if (claw) ln(img, [K, [K[0] + claw[0], K[1] + claw[1]]], bone[2]);
  return img;
}
// one feather from (bx, by) along angle `a`: its side toward `lead` (+1 or -1 across the shaft) in the light tone, the other
// in the dark; `tip` darkens its last part, `bars` lays dark bars across it
export function feather(img, bx, by, a, l, wd, hi, lo, lead, o = {}) {
  const u = [Math.cos(rad(a)), Math.sin(rad(a))], n = [-u[1] * lead, u[0] * lead];
  return limb(img, [[bx, by, wd * 0.8], [bx + u[0] * l * 0.6, by + u[1] * l * 0.6, wd], [bx + u[0] * l, by + u[1] * l, wd * (o.pt ?? 0.55)]], [hi], { fn: (x, y) => { const dx = x + 0.5 - bx, dy = y + 0.5 - by, d = dx * u[0] + dy * u[1], c = dx * n[0] + dy * n[1];
    if (c < -wd * (o.split ?? 0.35)) return lo; if (o.tip && d > l * 0.78) return lo; if (o.bars && d > l * 0.3 && Math.floor(d / 2.2) % 2) return o.bars; return hi; } });
}
// a wing of feathers: secondaries hung along the arm S to K, primaries fanned from K (a0 the leading feather's angle, a1 the
// last's), a row of short coverts laid like tiles over their roots, and the arm itself along the leading edge.
// F: [shadow, feather, lit feather, covert, lit covert, arm]
export function featherWing(img, w) {
  const { S, K, a0, a1, l0, l1, n = 5, m = 4, sl = [6, 5], sa = [a1, a1], F, sep, wide = 1.5, arm = 1.2, bars, cl = 0.48 } = w;
  const lead = Math.sign(((((a0 - a1) % 360) + 540) % 360) - 180) || 1, along = (t) => [lerp(S[0], K[0], t), lerp(S[1], K[1], t)], T = (i, q) => (q > 1 ? i / (q - 1) : 0);
  const wing = part((q) => {
    for (let i = 0; i < m; i++) { const t = T(i, m); feather(q, ...along(t * 0.92), lerp(sa[0], sa[1], t), lerp(sl[0], sl[1], t), wide * 1.1, F[1], F[0], lead, { bars }); }
    for (let i = n - 1; i >= 0; i--) { const t = T(i, n); feather(q, K[0], K[1], lerp(a0, a1, t), lerp(l0, l1, t), wide * lerp(0.85, 1.05, t), i ? F[1] : F[2], F[0], lead, { bars, pt: 0.45 }); }
    for (let i = 0; i < 3; i++) { const t = T(i, 3); feather(q, ...along(t * 0.8), lerp(sa[0], sa[1], t), sl[0] * cl, wide, F[3], F[2], lead); }
    feather(q, K[0], K[1], (a0 + a1 * 2) / 3, l1 * 0.42, wide * 1.05, F[3], F[2], lead); feather(q, K[0], K[1], (a0 * 2 + a1) / 3, l0 * 0.36, wide, F[3], F[2], lead);
    limb(q, [[S[0], S[1], arm * 1.3], [...along(0.5), arm], [K[0], K[1], arm * 0.9]], [F[3], F[4], F[5]], { b: 0.1 });
  });
  return lay(img, wing, sep);
}
export const mir = (p, k = 1) => [2 * OX - p[0] === p[0] ? p[0] : OX - (p[0] - OX) * k, p[1]];
export const at = (dx, dy) => [OX + dx, OY + dy];
// fade a picture out by ordered dither from row y0 (whole) to y1 (gone)
export const fadeDown = (img, y0, y1) => { for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (img.a(x, y) && y > y0 && (y - y0) / (y1 - y0) > bayer(x, y)) img.px(x, y, 0); return img; };
export const ink = (img) => img.outline(INK);
// an icon: draw in a 16 x 16 cell (14 x 14 inside the line), then the line
export const icon = (fn) => { const i = new Img(16, 16); fn(i); return i.outline(INK); };
// a window on a finished cel, for a portrait that wants the same head: (x, y) its upper left corner
export const portrait = (img, x, y) => img.crop(x, y, 16, 16);
export { Img, INK, lerp, rad };
