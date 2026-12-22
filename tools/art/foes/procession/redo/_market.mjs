// Rounded forms for the Chainmarket's two (p05, p06): limbs, balls and bellies shaded from their own roundness in
// hard bands (a normal against the engine's one light), where the forge's bevel would leave a thin limb speckled.
import { LIGHT, joint, angOf, lathe, clamp, lerp, floor, ceil, hypot, Img } from './_stage.mjs';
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
