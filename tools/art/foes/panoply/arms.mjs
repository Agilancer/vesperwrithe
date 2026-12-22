// What the knights carry, wrought piece by piece in the weapon's own space: h the fist, U the way it points, W the way its
// edge lies (rolled by the pose's wr). Lengths are in a man's pixels; c.k grows them.
import { V3, lum, eyed, step, metal, matte, nq, clamp, lerp, PAL } from './body.mjs';
const { add, mix, unit, cross } = V3, rad = Math.PI / 180;
export const edgeOf = (U, wr = 0) => { const W0 = unit([-U[1], U[0], 0]), N = cross(U, W0), a = wr * rad; return [0, 1, 2].map((i) => W0[i] * Math.cos(a) + N[i] * Math.sin(a)); };
const K = (c, pts) => pts.map(([a, b]) => [a * c.k, b * c.k]);
// a haft from s0 to s1 along it. o: ramp, wrap [[a, b, ramp]...] (bindings), cap (ramp of its iron ends)
export function haft(c, h, U, s0, s1, r, o = {}) {
  const R = o.ramp || PAL.ENV.wood, a = add(h, U, s0 * c.k), b = add(h, U, s1 * c.k), L = s1 - s0;
  c.tube([a, b], [r, r], (q) => { const s = s0 + q.q * L; for (const [x, y, P] of o.wrap || []) if (s >= x && s <= y) return P[clamp(step(lum(nq(q)), [0.1, 0.6]) + 1 + (Math.floor((s - x) * 0.9) % 2 ? 1 : 0), 0, P.length - 1)]; if (o.cap && (s < s0 + 1.6 || (o.cap2 && s > s1 - 1.6))) return o.cap[clamp(step(lum(nq(q)), [0.1, 0.6]) + 2, 0, o.cap.length - 1)]; return R[clamp(step(lum(nq(q)), [0.15, 0.62, 0.9]) + (o.base ?? 1), 0, R.length - 1)]; }, o.g || 'weapon', { flat0: true, flat1: true });
}
// a facet of a blade: the tone its slope to the light gives it, sharper than round plate
export const facet = (M, n, W, s, d = 0) => { const m = unit(add(eyed(n), W, s * 0.75)); return M[clamp(step(lum(m), [-0.1, 0.2, 0.46, 0.68, 0.84, 0.95]) + d, 0, M.length - 1)]; };
// a straight blade s0..s1, w wide at the root (half), o: M, tip (length of the point), fuller (half breadth or 0), full (how far it runs), taper, edge
export function blade(c, h, U, W, s0, s1, w, o = {}) {
  const M = o.M || c.M, tp = o.tip ?? w * 3, taper = o.taper ?? 0.2, hw = (a) => { const t = (a - s0) / (s1 - s0), b = w * (1 - taper * t); return a > s1 - tp ? b * Math.pow(Math.max(0, (s1 - a) / tp), o.point ?? 0.9) : b; };
  const nk = o.notch ?? 3, seed = Math.round(s1 * 7), bite = (a, sd) => { if (!nk || a > s1 - tp - 1) return 0; for (let i = 0; i < nk; i++) { const at = s0 + 6 + ((i * 37 + seed * (sd > 0 ? 3 : 5)) % 97) / 97 * (s1 - s0 - tp - 9); if (Math.abs(a - at) < 0.85) return (0.85 - Math.abs(a - at)) * 1.3; } return 0; };
  const N = 14, pts = [], bk = []; for (let i = 0; i <= N; i++) { const a = lerp(s0, s1, i / N); pts.push([a, hw(a) + 0.02]); bk.unshift([a, -hw(a) - 0.02]); }
  c.V.panel(h, U, W, K(c, [...pts, ...bk]), (a0, b0, n) => { const a = a0 / c.k, b = b0 / c.k, H = hw(a) - bite(a, b), e = H - Math.abs(b); if (e < 0) return 0; if (o.blood !== null) { const t = (a - s0) / (s1 - s0), R = o.blood || PAL.GORE.blood, w = Math.sin(a * 0.9 + 1) * 0.5 + Math.sin(a * 0.37) * 0.7; if (t > 0.42 && w > 0.42 + (0.8 - t) * 0.7 && e > 0.5) return R[Math.min(R.length - 1, w > 0.85 ? 2 : 1)]; } if (o.paint) { const x = o.paint(a, b, H, n); if (x) return x; } if (o.fuller && Math.abs(b) < o.fuller && a < s0 + (s1 - s0) * (o.full ?? 0.62)) return M[o.fc ?? 2]; if (e < (o.ew ?? 0.75)) return facet(M, n, W, b > 0 ? 1 : -1, 2); return facet(M, n, W, b > 0 ? 1 : -1, 0); }, c.G(o.g || 'weapon'), { lift: o.lift || 0, edge: o.edge ?? 0.32 });
}
// a crossguard, a grip, a wheel pommel
export function hilt(c, h, U, W, o = {}) {
  const T = o.T || c.T || PAL.ENV.gold, k = c.k, gl = o.grip ?? 4, gw = o.guard ?? 4.6, r = o.r ?? 1.1, at = o.at ?? 2.6, sweep = o.sweep || 0;
  haft(c, h, U, -gl, at, 0.95, { ramp: o.leather || PAL.HERO.leather, base: 1, g: o.g });
  const a = add(h, U, at * k); for (const s of [1, -1]) c.tube([a, add(add(a, W, s * gw * 0.6 * k), U, sweep * 0.35 * k), add(add(a, W, s * gw * k), U, sweep * k)], [r, r * 0.85, r * 1.05], (q) => T[clamp(step(lum(nq(q)), [0.05, 0.5, 0.86]) + 1, 0, T.length - 1)], o.g || 'weapon');
  c.V.ball(add(h, U, -(gl + 1.1) * k), (o.pom ?? 1.7) * k, (q) => T[clamp(step(lum(nq(q)), [0.05, 0.45, 0.85]) + 1, 0, T.length - 1)], c.G(o.g || 'weapon'));
}
// an axe head on the haft at s: o: up / dn (its horns along the haft), out (how far the edge stands), cut (the crescent's
// curve), M, flip (edge the other way), T (inlay)
export function axe(c, h, U, W, s, o = {}) {
  const M = o.M || c.M, S = o.flip ? -1 : 1, up = o.up ?? 6, dn = o.dn ?? 8, out = o.out ?? 10, root = o.root ?? 2.6, cv = o.cut ?? 2.4;
  const Wf = [W[0] * S, W[1] * S, W[2] * S], edge = (a) => { const t = a > 0 ? a / up : a / dn; return out - cv * t * t; }, prof = [];
  for (let i = 0; i <= 14; i++) { const a = lerp(up, -dn, i / 14); prof.push([a, edge(a)]); }
  const pts = [[root, 0.2], [root * 0.8, out * 0.34], [up * 0.62, out * 0.62], ...prof, [-dn * 0.62, out * 0.56], [-root * 0.9, out * 0.3], [-root, 0.2]];
  c.V.panel(add(h, U, s * c.k), U, Wf, K(c, pts), (a0, b0, n) => { const a = a0 / c.k, b = b0 / c.k, e = edge(a) - b; if (o.paint) { const x = o.paint(a, b, e, n); if (x) return x; } if (o.blood !== null) { const R = o.blood || PAL.GORE.blood, w = Math.sin(a * 0.8 + 2) + Math.sin(a * 1.9) * 0.4; if (e > 0.7 && e < 2.6 + w * 1.6 && a < up * 0.3) return R[Math.min(R.length - 1, e < 1.8 ? 2 : 1)]; } if (e < 0.9) return facet(M, n, Wf, 1, 3); if (e < 2.6) return facet(M, n, Wf, 1, 1); if (e < 3.3) return M[1]; const t = a > 0 ? 1 : -1; if (o.T && Math.abs(b - out * 0.4) < 0.6 && Math.abs(a) < root) return o.T[3]; return facet(M, n, U, t, -1); }, c.G(o.g || 'weapon'), { lift: o.lift ?? 0.6 });
}
export function spike(c, o0, D, W, l, w, o = {}) { const M = o.M || c.M; c.V.panel(o0, D, W, K(c, [[0, -w], [l * 0.35, -w * 0.8], [l, 0], [l * 0.35, w * 0.8], [0, w]]), (a, b, n) => facet(M, n, W, b > 0 ? 1 : -1, 1), c.G(o.g || 'weapon'), { lift: o.lift ?? 0.4 }); }
