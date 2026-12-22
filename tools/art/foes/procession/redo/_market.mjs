// Rounded forms for the Chainmarket's two (p05, p06): limbs, balls and bellies shaded from their own roundness in
// hard bands (a normal against the engine's one light), where the forge's bevel would leave a thin limb speckled.
import { min, max, LIGHT, joint, angOf, lathe, clamp, lerp, floor, ceil, hypot, Img } from './_stage.mjs';
import { rampOf } from '../../../bosses/_forge.mjs';
const [LX, LY, LZ] = LIGHT, AT = { 4: [-0.12, 0.34, 0.86], 5: [-0.34, 0.12, 0.52, 0.9], 6: [-0.4, -0.05, 0.28, 0.6, 0.92], 7: [-0.45, -0.18, 0.1, 0.36, 0.64, 0.93] };
// which step of a ramp a light of v (-1..1) falls on
export const band = (Rp, v) => { const a = AT[Rp.length] || AT[5]; let i = 0; while (i < a.length && v >= a[i]) i++; return Rp[Math.min(i, Rp.length - 1)]; };
export const light = (nx, ny) => { const q = nx * nx + ny * ny, k = q > 1 ? 1 / Math.sqrt(q) : 1; return (nx * LX + ny * LY) * k + Math.sqrt(Math.max(0, 1 - q)) * LZ; };
const width = (prof, s) => { if (s <= prof[0][0]) return prof[0][1]; for (let i = 0; i + 1 < prof.length; i++) if (s <= prof[i + 1][0]) return lerp(prof[i][1], prof[i + 1][1], (s - prof[i][0]) / (prof[i + 1][0] - prof[i][0] || 1)); return prof[prof.length - 1][1]; };
// a round limb along joint J, prof [[s, half width], ...]; lift shifts its light; fn(s, k, v) -> v | { c } for seams and straps
export function tube(L, J, prof, Rp, o = {}) {
  const m = new L.constructor(L.w, L.h); m.poly(J.pts(lathe(prof)), 0xffffffff); const b = m.bounds(); if (!b) return m; const s0 = prof[0][0], s1 = prof[prof.length - 1][0], cap = o.cap ?? 0.35;
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue; const [s, t] = J.st(x, y), k = clamp(t / (width(prof, s) || 1), -1, 1), e = ((s - s0) / (s1 - s0 || 1)) * 2 - 1, a = Math.sign(e) * Math.max(0, Math.abs(e) - 0.6) * 2.5 * cap;
    let v = light(J.n[0] * k * 0.96 + J.u[0] * a, J.n[1] * k * 0.96 + J.u[1] * a) + (o.lift || 0), c = null; if (o.fn) { const r = o.fn(s, k, v, x, y); if (r && typeof r === 'object') c = r.c; else v = r; } L.px(x, y, c ?? band(Rp, v)); }
  return m;
}
// the same from a to b (frame px), swelling to `w1` a third of the way along
export const limb = (L, a, b, w0, w1, w2, Rp, o = {}) => { const J = joint(a, angOf(a, b), o.q ?? 3), n = hypot(b[0] - a[0], b[1] - a[1]), c = o.over ?? 1; return { J, n, m: tube(L, J, [[-c, w0 * 0.74], [n * 0.12, w0], [n * (o.at ?? 0.36), w1], [n * 0.74, lerp(w1, w2, 0.7)], [n, w2], [n + c, w2 * 0.8]], Rp, o) }; };
export function ball(L, cx, cy, rx, ry, Rp, o = {}) {
  for (let y = floor(cy - ry); y <= ceil(cy + ry); y++) for (let x = floor(cx - rx); x <= ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry, d = u * u + w * w; if (d > 1) continue; let v = light(u * 0.94, w * 0.94) + (o.lift || 0), c = null; if (o.fn) { const r = o.fn(u, w, v, Math.sqrt(d)); if (r && typeof r === 'object') c = r.c; else v = r; } L.px(x, y, c ?? band(Rp, v)); }
}
// lay a part over the figure and let it throw a hard shadow on what it lies over: every pixel under it, moved (dx, dy), goes a step or two down its own ramp
export function over(st, draw, { sep, dx = -2, dy = 3, by = 1, keep } = {}) {
  let mark = null;
  let m = null; st.part((L) => { draw(L); m = Img.from(L); }, {}); const src = st.frame.img;
  // (the part is on the frame already: only what it does not cover is darkened)
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { if (!m.a(x, y)) continue; for (let i = 1; i <= Math.max(Math.abs(dx), Math.abs(dy)); i++) { const k = i / Math.max(Math.abs(dx), Math.abs(dy)), X = x + Math.round(dx * k), Y = y + Math.round(dy * k); if (!m.in(X, Y) || m.a(X, Y) || !src.a(X, Y) || seen(X, Y)) continue; const c = src.get(X, Y); if (keep && keep(c)) continue; const r = rampOf(c); if (r) src.px(X, Y, r.R[Math.max(0, r.i - by)]); } }
  if (sep) for (let y = 1; y < m.h; y++) for (let x = 0; x < m.w - 1; x++) if (!m.a(x, y) && src.a(x, y) && (m.a(x + 1, y) || m.a(x, y - 1))) src.px(x, y, sep);
  function seen(X, Y) { const i = Y * m.w + X; mark ??= new Uint8Array(m.w * m.h); if (mark[i]) return true; mark[i] = 1; return false; }
  return st;
}
// the arc the point has cut, laid on the finished picture so no ink goes round it: two pixels of its two palest tones falling to one, only
// where there is nothing, and never within `gap` pixels of what is drawn (the outline's own pixel among them)
export function wake(img, pts, [low, high], w = 2, gap = 3) {
  const src = Img.from(img), q = []; let k = 0; for (let i = 0; i + 1 < pts.length; i++) { const n = Math.max(1, Math.ceil(hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) * 2)); for (let t = 0; t < n; t++) { const x = Math.round(lerp(pts[i][0], pts[i + 1][0], t / n)), y = Math.round(lerp(pts[i][1], pts[i + 1][1], t / n)), l = q[q.length - 1], m = q[q.length - 2]; if (l && l[0] === x && l[1] === y) continue; if (m && Math.abs(m[0] - x) <= 1 && Math.abs(m[1] - y) <= 1) q.pop(); q.push([x, y]); } }
  for (let i = 1; i + 1 < pts.length; i++) k += (pts[i][0] - pts[i - 1][0]) * (pts[i + 1][1] - pts[i][1]) - (pts[i][1] - pts[i - 1][1]) * (pts[i + 1][0] - pts[i][0]);
  const free = (x, y) => { for (let b = -gap; b <= gap; b++) for (let a = -gap; a <= gap; a++) if (src.in(x + a, y + b) && src.a(x + a, y + b)) return false; return img.in(x, y); };
  let run = []; const lay = () => { if (run.length >= 8) for (const [x, y, c] of run) img.px(x, y, c); run = []; };
  q.forEach(([x, y], i) => { if (!free(x, y)) return lay(); const t = i / q.length, a = q[Math.max(0, i - 3)], b = q[Math.min(q.length - 1, i + 3)], dx = b[0] - a[0], dy = b[1] - a[1], s = k > 0 ? 1 : -1; run.push([x, y, t > 0.4 && w > 1 ? high : low]);
    if (w > 1 && t > 0.4) { const X = Math.abs(dx) > Math.abs(dy) ? x : x - s * Math.sign(dy), Y = Math.abs(dx) > Math.abs(dy) ? y + s * Math.sign(dx) : y; if (free(X, Y)) run.push([X, Y, low]); } }); lay();
}
// smoke as one mass: lobes [x, y, rx, ry] from c (frame px, y up is minus) run into one another, holes [x, y, rx, ry] torn in it, its edge ragged;
// three tones of Rp (dark, body, light) in big shapes, lit from the upper right
export function cloud(L, c, lobes, Rp, { holes = [], seed = 0, rag = 1, S = 1.5 } = {}) {
  // (its edge: small puffs set round the upper side of every lobe)
  const all = lobes.map((l) => [...l, 1]); if (rag) lobes.forEach(([a, b, rx, ry], i) => { if (min(rx, ry) < 4.5) return; for (let n = 0; n < 6; n++) { const t = (-15 + n * 42 + ((seed * 37 + i * 53 + n * 29) % 23)) * Math.PI / 180, r = min(rx, ry) * (0.3 + 0.13 * ((seed + i + n * 2) % 3)); all.push([a + Math.cos(t) * (rx - r * 0.45), b - Math.sin(t) * (ry - r * 0.45), r, r, 1]); } });
  const x0 = min(...all.map((l) => l[0] - l[2])) - 2, x1 = max(...all.map((l) => l[0] + l[2])) + 2, y0 = min(...all.map((l) => l[1] - l[3])) - 2, y1 = max(...all.map((l) => l[1] + l[3])) + 2, T = new Map();
  const H = (x, y) => { let e = 0; for (const [a, b, rx, ry] of all) { const d = Math.hypot((x - a) / rx, (y - b) / ry), q = min(rx, ry); e += Math.exp((d < 1 ? q * Math.sqrt(1 - d * d) : -(d - 1) * q * 3) / S); } let h = S * Math.log(e || 1e-9); for (const [a, b, rx, ry] of holes) h = min(h, (Math.hypot((x - a) / rx, (y - b) / ry) - 1) * min(rx, ry) * 1.6); return h; };
  for (let j = floor(y0); j <= y1; j++) for (let i = floor(x0); i <= x1; i++) { const h = H(i, j); if (h < 0.7) continue; const e = 1.2, gx = (H(i + e, j) - H(i - e, j)) / (2 * e), gy = (H(i, j + e) - H(i, j - e)) / (2 * e), n = Math.hypot(gx, gy, 1), v = (-gx * 0.6 + gy * 0.68 + 0.42) / n; T.set(j * 1000 + i, v > 0.71 ? 2 : v < 0.14 ? 0 : 1); }
  for (let n = 0; n < 2; n++) { const O = new Map(T); for (const [k, t] of O) { const q = [0, 0, 0]; for (const d of [-1001, -1000, -999, -1, 1, 999, 1000, 1001]) { const o = O.get(k + d); if (o !== undefined) q[o]++; } for (let o = 0; o < 3; o++) if (o !== t && q[o] >= 5) T.set(k, o); } }
  for (const [k, t] of T) { const j = Math.round(k / 1000), i = k - j * 1000; L.px(Math.round(c[0]) + i, Math.round(c[1]) + j, Rp[t]); }
}
