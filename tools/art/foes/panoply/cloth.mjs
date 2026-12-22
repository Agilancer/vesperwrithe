// Cloth, plumes and chains for the knights, worked out at the bake: threads of weighted nodes carried by the pose, clip
// by clip, root motion included, so they are late, overshoot and settle. There is no wind in a castle: at rest they hang.
// Nothing here is random: the same keys bake the same cloth to the pixel.
import { clamp, lerp } from '../../px.mjs';

// push a point out of a rounded limb
function clear(p, a, b, r) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l2 = dx * dx + dy * dy + dz * dz || 1e-6, t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy + (p[2] - a[2]) * dz) / l2), ex = p[0] - a[0] - dx * t, ey = p[1] - a[1] - dy * t, ez = p[2] - a[2] - dz * t, d = Math.hypot(ex, ey, ez);
  if (d >= r || d < 1e-4) return; const k = (r - d) / d; p[0] += ex * k; p[1] += ey * k; p[2] += ez * k;
}
// frames: [{ g (the solved body), d (its ticks), adv (the ground it covers as it is left), air }]
// c: { pins(g) -> [{ p, out, len }] one a thread, kn nodes a thread, flare (how much wider at the hem), stiff (0..1 how far
// it keeps its rest shape: a plume), rest(g, j, k) -> point (that shape), g gravity, damp, free (no sewing across), body
// (collide with the limbs), piles }
export function hang(frames, loop, c) {
  const kn = c.kn || 7, G = c.g ?? 0.6, damp = c.damp ?? 0.86, n = frames.length, total = frames.reduce((s, f) => s + Math.min(f.d, 40), 0), out = [];
  const pins = frames.map((f) => c.pins(f.g)), T = pins[0].length, stiff = c.stiff || 0;
  const start = (g, P) => P.map((b, j) => Array.from({ length: kn }, (_, k) => { const t = k / (kn - 1), p = c.rest ? c.rest(g, j, k) : [b.p[0] + (b.out ? b.out[0] * t * 2.5 : 0), b.p[1] + b.len * t, b.p[2] + (b.out ? b.out[2] * t * 2.5 : 0)]; return { p: p.slice(), q: p.slice() }; }));
  let N = start(frames[0].g, pins[0]);
  const gap = pins[0].map((b, j) => (j + 1 < T ? Math.hypot(pins[0][j + 1].p[0] - b.p[0], pins[0][j + 1].p[1] - b.p[1], pins[0][j + 1].p[2] - b.p[2]) : 0));
  const tick = (f0, f1, P0, P1, u, dx) => {
    for (let j = 0; j < T; j++) for (let k = 1; k < kn; k++) { const o = N[j][k], t = k / (kn - 1);
      // the root has moved on by dx: in his own frame the cloth is left behind by as much
      o.p[0] -= dx; o.q[0] -= dx; const v = [0, 1, 2].map((i) => clamp(o.p[i] - o.q[i], i === 1 && c.behind !== undefined ? -1.6 : -6, 6) * damp); o.q = o.p.slice(); o.p[0] += v[0]; o.p[1] += v[1] + G; o.p[2] += v[2] * 0.8;
      if (P1[j].out) { const w = 0.05 * (c.flare ?? 0.6) * (0.3 + t); o.p[0] += P1[j].out[0] * w; o.p[2] += P1[j].out[2] * w; }
      if (stiff) { const r0 = c.rest(f1.g, j, k), s = typeof stiff === 'function' ? stiff(t) : stiff; for (let i = 0; i < 3; i++) o.p[i] += (r0[i] - o.p[i]) * s; } }
    for (let it = 0; it < 8; it++) {
      for (let j = 0; j < T; j++) for (let i = 0; i < 3; i++) N[j][0].p[i] = lerp(P0[j].p[i], P1[j].p[i], u);
      for (let j = 0; j < T; j++) { const L = P1[j].len / (kn - 1);
        for (let k = 1; k < kn; k++) { const p = N[j][k - 1].p, q = N[j][k].p, d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) || 1e-4, e = (d - L) / d, w = k === 1 ? 0 : 0.35; for (let i = 0; i < 3; i++) { const m = (q[i] - p[i]) * e; p[i] += m * w; q[i] -= m * (1 - w); } }
        for (let k = 2; k < kn; k++) { const p = N[j][k - 2].p, q = N[j][k].p, d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) || 1e-4, want = L * (c.crease ?? 1.75); if (d < want) { const e = ((d - want) / d) * 0.35; for (let i = 0; i < 3; i++) { const m = (q[i] - p[i]) * e; if (k > 2) p[i] += m * 0.5; q[i] -= m * 0.5; } } } }
      if (!c.free) for (let j = 0; j + 1 < T; j++) for (let k = 1; k < kn; k++) { const p = N[j][k].p, q = N[j + 1][k].p, d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) || 1e-4, w = gap[j] * (1 + (k / (kn - 1)) * (c.flare ?? 0.6)), e = d > w * 1.2 ? (d - w * 1.2) / d : d < w * 0.7 ? (d - w * 0.7) / d : 0; if (e) for (let i = 0; i < 3; i++) { const m = (q[i] - p[i]) * e * 0.4; p[i] += m; q[i] -= m; } }
      if (c.body !== false) for (let j = 0; j < T; j++) for (let k = 1; k < kn; k++) { const o = N[j][k], was = o.p.slice(); for (const [a, b, r] of c.body === 'trunk' ? f1.g.trunkCaps : f1.g.caps) clear(o.p, a, b, r + 0.8); if (c.behind !== undefined) for (let i = 0; i < 3; i++) o.q[i] += (o.p[i] - was[i]) * 0.85; }
      // what hangs behind him stays behind him (behind: how far back of the spine; ahead: the same before him): the planes
      // of his back and of his hips, which it may lie against and never pass
      const bh = c.behind ?? c.ahead; if (bh !== undefined) { const sg = c.ahead !== undefined ? 1 : -1, g = f1.g, wall = [[g.at(9, sg * bh, 0), g.way(9, 1, 0)], [g.at(0, sg * bh * 0.86, 0, g.yawP), g.way(0, 1, 0, g.yawP)]]; for (let j = 0; j < T; j++) for (let k = 1; k < kn; k++) { const p = N[j][k].p, [o, w] = wall[p[1] < g.hip[1] - 4 * g.k ? 0 : 1], y = p[1] > g.hip[1] ? 0 : 1, wx = w[0], wy = y ? w[1] : 0, wz = w[2], l = Math.hypot(wx, wy, wz) || 1, e = ((p[0] - o[0]) * wx + (y ? (p[1] - o[1]) * wy : 0) + (p[2] - o[2]) * wz) / l * sg; if (e < 0) { const m = -e * sg / l; p[0] += wx * m; p[1] += wy * m; p[2] += wz * m; N[j][k].q[0] = lerp(N[j][k].q[0], p[0], 0.6); N[j][k].q[2] = lerp(N[j][k].q[2], p[2], 0.6); } } }
      if (!f1.air) for (let j = 0; j < T; j++) for (let k = 1; k < kn; k++) { const p = N[j][k].p, y = -1 - (c.pile || 0) * (0.5 + 0.5 * Math.sin(j * 1.2 + k)); if (p[1] > y) { p[1] = y; N[j][k].q[0] = lerp(N[j][k].q[0], p[0], 0.5); } }
    }
  };
  const run = (rec) => { for (let i = 0; i < n; i++) { const f = frames[i], pi = loop ? (i + n - 1) % n : Math.max(0, i - 1), pr = frames[pi], d = Math.min(f.d, 40), ease = Math.min(d, 3), adv = i || loop ? pr.adv || 0 : 0, mark = Math.max(ease, f.d > 40 ? 12 : Math.ceil(d * 0.6));
    for (let t = 1; t <= d; t++) { tick(pr, f, pins[pi], pins[i], clamp(t / ease), t <= ease ? adv / ease : 0); if (rec && t === mark) out[i] = N.map((th) => th.map((o) => o.p.map((v) => +v.toFixed(2)))); } } };
  if (loop) { for (let k = 0; k < Math.max(2, Math.ceil(140 / total)); k++) run(false); run(true); }
  else { for (let t = 0; t < 50; t++) tick(frames[0], frames[0], pins[0], pins[0], 1, 0); run(true); }
  return out;
}
// threads smoothed into a sheet of rows for Vol.mesh (Catmull-Rom both ways); su, sv: how finely
const cr = (a, b, c, d, t) => { const t2 = t * t, t3 = t2 * t; return [0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)); };
export function sheet(N, su = 3, sv = 3) {
  const pick = (A, i) => A[clamp(i, 0, A.length - 1)], m = N.length, kn = N[0].length, K = (kn - 1) * sv + 1, J = (m - 1) * su + 1;
  const cols = N.map((th) => Array.from({ length: K }, (_, k) => { const i = Math.min(kn - 2, Math.floor(k / sv)), t = k / sv - i; return cr(pick(th, i - 1), pick(th, i), pick(th, i + 1), pick(th, i + 2), t); }));
  return Array.from({ length: K }, (_, k) => Array.from({ length: J }, (_, j) => { const i = Math.min(m - 2, Math.floor(j / su)), t = j / su - i; return cr(pick(cols, i - 1)[k], pick(cols, i)[k], pick(cols, i + 1)[k], pick(cols, i + 2)[k], t); }));
}
export const strand = (th, sv = 3) => { const pick = (i) => th[clamp(i, 0, th.length - 1)], K = (th.length - 1) * sv + 1; return Array.from({ length: K }, (_, k) => { const i = Math.min(th.length - 2, Math.floor(k / sv)), t = k / sv - i; return cr(pick(i - 1), pick(i), pick(i + 1), pick(i + 2), t); }); };
