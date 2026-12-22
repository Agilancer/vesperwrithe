// What the Jester and the Clockwork Footman share beyond the Household's body (_body.mjs): the bones of a pose, a
// quarter turn of a hand-pixelled grid (whole pixels, nothing resampled), and springs: stiff things that whip about (a
// cap's horns, a plume) run tick by tick between the keys, so they lag what carries them, droop when he is on his back
// and settle after. World space, soles on y = 0, facing right.
import { dir, add, Img } from '../_kit.mjs';

// the bones of a pose, before anything is drawn: { hip, lean, turn, near | nearW | nearT, far | farW | farT }, tl: the trunk
export function bones(p, tl) {
  const O = [Math.round(p.hip[0]), Math.round(p.hip[1])], a = Math.round((180 - p.lean) / 2) * 2, u = dir(a), n = [-u[1], u[0]], tw = p.turn || 0;
  const at = (s, t = 0) => [O[0] + u[0] * s + n[0] * t, O[1] + u[1] * s + n[1] * t], SN = at(tl - 3, -1.6 + tw), SF = at(tl - 2.4, 2.6 - tw);
  const TN = p.nearW || (p.nearT ? at(...p.nearT) : add(SN, p.near)), TF = p.farW || (p.farT ? at(...p.farT) : add(SF, p.far));
  return { O, a, at, SN, SF, TN, TF, N: at(tl, 0.4), hN: add(p.hip, [-0.6 - tw * 0.4, 0.6]), hF: add(p.hip, [1.4 + tw * 0.4, 0.6]) };
}
export const turned = (g, q) => { let s = g; for (let k = 0; k < (q & 3); k++) { const o = new Img(s.h, s.w); for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) o.d[x * o.w + (s.h - 1 - y)] = s.d[y * s.w + x]; s = o; } return s; };   // q quarter turns clockwise
// a head rolled a little on its neck: its rows slid one px over each other, the crown the way it nods
export const rolled = (g, k) => { const o = new Img(g.w + 2, g.h), a = Math.round(g.h * 0.34), b = Math.round(g.h * 0.76); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) o.d[y * o.w + x + 1 + (y < a ? k : y >= b ? -k : 0)] = g.d[y * g.w + x]; return o; };

const RAD = Math.PI / 180;
// roots: per key { p: [x, y], a: degrees what carries it is thrown back }; dur: ticks a key (a number or a list).
// o: { rest: [angle of each segment, rig degrees, level], k stiffness, g weight, c drag, l (px: how hard a jolt turns it),
// loop, start (the root a one-shot begins from), wind(j, i), limp(j): how much of its stiffness is left (1 to 0) } -> per key the angle of each segment
export function whip(roots, dur, o) {
  const m = o.rest.length, D = (j) => (Array.isArray(dur) ? dur[j] : dur), n = roots.length, K = o.k ?? 0.14, G = o.g ?? 0.3, c = o.c ?? 0.26, L = o.l ?? 9, S0 = o.start || roots[0], out = [];
  const th = o.rest.map((r) => (r + S0.a) * RAD), v = o.rest.map(() => 0); let q = S0.p, tilt = S0.a, ov = [0, 0];
  const tick = (p, a, j) => { const kj = K * (o.limp ? o.limp(j) : 1);
    const vel = [p[0] - q[0], p[1] - q[1]], ac = [vel[0] - ov[0], vel[1] - ov[1]]; ov = vel; q = p; tilt = a; let pull = 0;
    for (let i = 0; i < m; i++) {
      const w = 0.35 + (0.9 * i) / m, s = Math.sin(th[i]), co = Math.cos(th[i]), rest = (o.rest[i] + tilt) * RAD + pull * (o.limp ? 0.82 * Math.min(1, 0.4 + kj / K) : 0.82);
      const f = kj * (rest - th[i]) * (1.5 - i / m) + (w * (-G * s - ac[0] * co + ac[1] * s)) / L + (o.wind ? o.wind(j, i) : 0);
      v[i] = (v[i] + Math.max(-0.5, Math.min(0.5, f))) * (1 - c); th[i] += Math.max(-0.45, Math.min(0.45, v[i])); pull = th[i] - (o.rest[i] + tilt) * RAD;
    }
  };
  for (let t = 0; t < 60; t++) tick(S0.p, S0.a, 0);
  const lerp = (a, b, t) => a + (b - a) * t;
  const run = (j, r0, keep) => { const d = D(j), mv = Math.min(3, d), r1 = roots[j], rd = Math.max(1, Math.round(d * 0.6)); for (let t = 1; t <= d; t++) { const u = Math.min(1, t / mv); tick([lerp(r0.p[0], r1.p[0], u), lerp(r0.p[1], r1.p[1], u)], lerp(r0.a, r1.a, u), j); if (keep && t === rd) out[j] = th.map((x) => x / RAD); } };
  if (o.loop) for (let r = 0; r < 5; r++) for (let j = 0; j < n; j++) run(j, roots[(j + n - 1) % n], r === 4); else for (let j = 0; j < n; j++) run(j, j ? roots[j - 1] : S0, true);
  return out;
}
// a whipped thing may bend only so far: its first segment within `root` degrees of where it leaves what carries it (rest +
// tilt), each next one at most `max` further round the way it curls and `back` the other way; so it never balls up
export const unballed = (angs, rest0, way, { root = 40, max = 22, back = 10 } = {}) => { const o = []; for (const [i, a] of angs.entries()) { const d = i ? (a - angs[i - 1]) * way : 0; o.push(i ? o[i - 1] + way * Math.max(-back, Math.min(max, d)) : rest0 + Math.max(-root, Math.min(root, a - rest0))); } return o; };
// single pixels standing proud of a form in the colours Rp are taken off it (the staircase of a ribbon's joints)
export function smoothed(L, Rp) { const g = Img.from(L); for (let y = 1; y < L.h - 1; y++) for (let x = 1; x < L.w - 1; x++) { if (!g.a(x, y) || !Rp.includes(g.get(x, y))) continue; const n = (g.a(x - 1, y) ? 1 : 0) + (g.a(x + 1, y) ? 1 : 0) + (g.a(x, y - 1) ? 1 : 0) + (g.a(x, y + 1) ? 1 : 0); if (n < 2) L.d[y * L.w + x] = 0; } }
// speed drawn as light, not as a thing: broken lines a px or two thick laid on the finished frame, behind it, with no ink
// round them. runs: [[points (world), colour, thickness], ...]
export function streaks(st, runs) { const im = st.frame.img, put = (x, y, c) => { if (!im.a(x, y)) fresh.push([x, y, c]); }, fresh = []; for (const [pts, col, w = 1] of runs) { const q = pts.map(st.P); for (let i = 0; i + 1 < q.length; i++) { const n = Math.ceil(Math.max(Math.abs(q[i + 1][0] - q[i][0]), Math.abs(q[i + 1][1] - q[i][1]))) || 1; for (let k = 0; k <= n; k++) { const x = Math.round(q[i][0] + ((q[i + 1][0] - q[i][0]) * k) / n), y = Math.round(q[i][1] + ((q[i + 1][1] - q[i][1]) * k) / n); put(x, y, col); if (w > 1) put(x + 1, y, col); } } } for (const [x, y, c] of fresh) im.px(x, y, c); }
// the last stretch of a swung path, from px behind its end to px behind its end, moved off it by d
export function stretch(path, from, to, d = 0) { const o = []; let s = 0; for (let i = path.length - 1; i > 0; i--) { const a = path[i], b = path[i - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6, u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; for (let t = 0; t < l; t += 0.5) { const q = s + t; if (q >= from && q <= to) o.push([a[0] + u[0] * t - u[1] * d, a[1] + u[1] * t + u[0] * d]); } s += l; } return o.filter((_, i) => i % 7 === 0 || i === o.length - 1); }
// the points of a whipped thing from its root
export const strand = (root, angs, l) => { const q = [root]; for (const a of angs) q.push(add(q[q.length - 1], dir(a), l)); return q; };
