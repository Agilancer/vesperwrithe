// What hangs on the folk of Bellmourn: robes, coat skirts, aprons, tabards. After the cloth of Lord Straker's coat
// (tools/art/straker/cloth.mjs), but any piece of cloth on any build of body: a piece says how far round him it goes, where
// it is sewn on, how long it hangs and how it is thrown.
//
// A piece: { n (threads), kn (nodes on each), a0, a1 (degrees round him: 0 the middle of his back, + his right, the near
// side, 180 his front, 255 his far side) or ring (all the way round), u (up the spine from the hip), rf, rs (half depth and
// half width there), f0 (set forward), drop(a) -> px, fl (flare), off (how far it stands off his legs), vent (the thread
// after which it is slit) and sew (how many nodes down it is sewn shut), chest (sewn to the shoulders: it turns with them,
// and falls clear of the back), keep (every thread stays this far out from the middle of
// him on its own side: however he leaps about, his cloak never comes through him) }.
// Frames give g (a solved body, body.mjs), d (ticks), cw (degrees the cloth trails behind him as he goes), fl, kick.
// There is no wind in Bellmourn: a pose with no cw hangs plumb, and stirs only as the body under it moves.
// Nothing here is random: the same keys bake the same cloth to the pixel.
import { clamp, lerp } from '../px.mjs';

const rad = Math.PI / 180;
export const angOf = (C, j) => (C.ring ? -180 + (j / C.n) * 360 : lerp(C.a0, C.a1, j / (C.n - 1)));
const wrap = (a) => ((a + 540) % 360) - 180;
export const seat = (g, C) => Array.from({ length: C.n }, (_, j) => { const a = angOf(C, j) * rad, f = -Math.cos(a), r = Math.sin(a); const y = C.chest ? g.yaw : g.yawP; return { p: g.at(C.u, f * C.rf + (C.f0 || 0), r * C.rs, y), out: g.dir(0, f, r, y) }; });
function clear(p, a, b, r) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l2 = dx * dx + dy * dy + dz * dz || 1e-6, t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy + (p[2] - a[2]) * dz) / l2), ex = p[0] - a[0] - dx * t, ey = p[1] - a[1] - dy * t, ez = p[2] - a[2] - dz * t, d = Math.hypot(ex, ey, ez);
  if (d >= r || d < 1e-4) return; const k = (r - d) / d; p[0] += ex * k; p[1] += ey * k; p[2] += ez * k;
}
export function hang(frames, loop, C) {
  const n = frames.length, TH = C.n, KN = C.kn || 7, pull = C.pull ?? 0.5, damp = C.damp ?? 0.86, rip = C.rip ?? 1, off = C.off ?? 0.8, sew = C.sew ?? 99, total = frames.reduce((s, f) => s + Math.min(f.d, 40), 0);
  const seg = Array.from({ length: TH }, (_, j) => C.drop(wrap(angOf(C, j))) / (KN - 1)), arc = ((C.ring ? 360 / TH : (C.a1 - C.a0) / (TH - 1)) * rad) * ((C.rf + C.rs) / 2);
  const span = (k) => arc * (1 + (k / (KN - 1)) * (C.fl ?? 0.9)), side = (j) => { const w = wrap(angOf(C, j)); return w / 180; };
  const lag = (j, cw) => { if (C.ring || C.a0 > 60) return 1; const f = side(j); return cw >= 0 ? (f > 0 ? 1 - 0.34 * f : 1 - 0.05 * -f) : 0.72 + 0.28 * Math.abs(f); };
  const cwOf = (f) => (f.cw || 0) * (C.wind ?? 1), flOf = (f) => (f.fl ?? 0) + (C.open || 0);
  const S0 = seat(frames[0].g, C), N = S0.map((b, j) => Array.from({ length: KN }, (_, k) => { const d = k * seg[j], t = k / (KN - 1), a = -cwOf(frames[0]) * lag(j, 1) * rad * (0.6 + 0.4 * t), p = [b.p[0] + Math.sin(a) * d + b.out[0] * t * 2.4, b.p[1] + Math.cos(a) * d * 0.98, b.p[2] + b.out[2] * t * 2.4]; return { p, q: p.slice() }; }));
  const nb = TH - (C.ring ? 0 : 1), out = []; let tick = 0;
  const step = (g0, g1, u, cw, fl, kick) => {
    const A = seat(g0, C), B = seat(g1, C), ph = (tick / (loop ? total : 52)) * Math.PI * 2 * (C.freq ?? 1);
    for (let j = 0; j < TH; j++) { const air = Math.min(1, Math.abs(cw) / 8), a = -cw * lag(j, cw) * rad, gx = Math.sin(a) * pull, gy = Math.cos(a) * pull;
      for (let k = 1; k < KN; k++) { const c = N[j][k], t = k / (KN - 1), vx = clamp(c.p[0] - c.q[0], -5, 5) * damp, vy = clamp(c.p[1] - c.q[1], -5, 5) * damp, vz = clamp(c.p[2] - c.q[2], -4, 4) * damp, w = Math.sin(ph - t * 3.2 + j * 0.42) * rip * air * 0.05 * (0.25 + t), o = B[j].out;
        c.q[0] = c.p[0]; c.q[1] = c.p[1]; c.q[2] = c.p[2];
        c.p[0] += vx + gx + o[0] * fl * 0.06 * (0.4 + t) + w * Math.cos(a) + (kick ? kick[0] * t : 0); c.p[1] += vy + gy + w * Math.sin(-a) + (kick ? kick[1] * t : 0); c.p[2] += vz + o[2] * fl * 0.06 * (0.4 + t) + w * 0.5 * Math.sign(side(j) || 1); } }
    const limbs = C.chest ? [...g1.limbs, ...g1.back] : g1.limbs;
    for (let it = 0; it < 7; it++) {
      for (let j = 0; j < TH; j++) for (let c = 0; c < 3; c++) N[j][0].p[c] = lerp(A[j].p[c], B[j].p[c], u);
      for (let j = 0; j < TH; j++) { const L = seg[j];
        for (let k = 1; k < KN; k++) { const p = N[j][k - 1].p, q = N[j][k].p, d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) || 1e-4, e = (d - L) / d, w = k === 1 ? 0 : 0.35; for (let c = 0; c < 3; c++) { const m = (q[c] - p[c]) * e; p[c] += m * w; q[c] -= m * (1 - w); } }
        for (let k = 2; k < KN; k++) { const p = N[j][k - 2].p, q = N[j][k].p, d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) || 1e-4, want = L * (C.stiff ?? 1.8); if (d < want) { const e = ((d - want) / d) * 0.35; for (let c = 0; c < 3; c++) { const m = (q[c] - p[c]) * e; if (k > 2) p[c] += m * 0.5; q[c] -= m * 0.5; } } } }
      for (let j = 0; j < nb; j++) { const J = (j + 1) % TH; for (let k = 1; k < KN; k++) { if (C.vent === j && k > sew) continue; const p = N[j][k].p, q = N[J][k].p, d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) || 1e-4, w = span(k), e = d > w * 1.25 ? (d - w * 1.25) / d : d < w * 0.62 ? (d - w * 0.62) / d : 0; if (!e) continue; for (let c = 0; c < 3; c++) { const m = (q[c] - p[c]) * e * 0.4; p[c] += m; q[c] -= m; } } }
      for (let j = 0; j < TH; j++) for (let k = 1; k < KN; k++) { const p = N[j][k].p; if (C.keep !== undefined) { const o = B[j].out, h = Math.hypot(o[0], o[2]) || 1, e = C.keep - ((p[0] - lerp(g1.neck[0], g1.hip[0], k / (KN - 1))) * o[0] + p[2] * o[2]) / h; if (e > 0) { p[0] += (o[0] / h) * e; p[2] += (o[2] / h) * e; N[j][k].q[0] = p[0]; N[j][k].q[2] = p[2]; } } for (const [a1, b1, r1] of limbs) clear(p, a1, b1, r1 + off); if (g1.seat && p[0] < g1.seat[1] && p[1] > -g1.seat[0]) p[1] = -g1.seat[0]; if (p[1] > -(C.floor ?? 1.4)) { p[1] = -(C.floor ?? 1.4); N[j][k].q[0] = lerp(N[j][k].q[0], p[0], 0.4); } }
    }
    tick++;
  };
  const run = (rec) => { for (let i = 0; i < n; i++) { const f = frames[i], pr = loop ? frames[(i + n - 1) % n] : frames[Math.max(0, i - 1)], d = Math.min(f.d, 40), ease = Math.min(d, 4), mark = f.d > 40 ? 9 : Math.max(1, Math.ceil(d / 2));
    for (let t = 1; t <= d; t++) { const u = clamp(t / ease); step(pr.g, f.g, u, lerp(cwOf(pr), cwOf(f), u), lerp(flOf(pr), flOf(f), u), t === 1 ? f.kick : null); if (rec && t === mark) out[i] = N.map((th) => th.map((c) => c.p.slice())); } } };
  if (loop) { for (let k = 0; k < Math.max(2, Math.ceil(170 / total)); k++) run(false); tick %= total; run(true); }
  else { for (let t = 0; t < 60; t++) step(frames[0].g, frames[0].g, 1, cwOf(frames[0]), flOf(frames[0]), null); run(true); }
  return out;
}

// the threads smoothed into a sheet and laid into the picture. paint({ a (degrees round him), t (0 at the waist, 1 at the
// hem), end (px up from the hem), jj (which thread), edge (threads in from a cut edge), v (light), back }) -> colour
const cr = (a, b, c, d, t) => { const t2 = t * t, t3 = t2 * t; return a.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3)); };
export function drawCloth(V, N, C, paint, group, lum, o = {}) {
  const SU = 3, TH = N.length, KN = N[0].length, K = (KN - 1) * SU + 1, bias = o.bias || 0;
  const parts = C.ring ? [[0, TH, true]] : C.vent !== undefined ? [[0, C.vent, false], [C.vent + 1, TH - 1, false], ...(C.sew ? [[C.vent, C.vent + 1, false, C.sew]] : [])] : [[0, TH - 1, false]];
  for (const [j0, j1, ring, sew] of parts) {
    const m = ring ? TH + 1 : j1 - j0 + 1, J = (m - 1) * SU + 1, KM = sew ? Math.min(K, sew * SU + 1) : K, th = (i) => (ring ? N[(i + TH) % TH] : N[clamp(j0 + i, j0, j1)]);
    const cols = Array.from({ length: m + 2 }, (_, q) => { const T = th(q - 1), pick = (i) => T[clamp(i, 0, KN - 1)]; return Array.from({ length: K }, (_, k) => { const i = Math.min(KN - 2, Math.floor(k / SU)); return cr(pick(i - 1), pick(i), pick(i + 1), pick(i + 2), k / SU - i); }); });
    const rows = []; for (let k = 0; k < KM; k++) rows.push(Array.from({ length: J }, (_, j) => { const i = Math.min(m - 2, Math.floor(j / SU)), t = j / SU - i, p = cr(cols[i][k], cols[i + 1][k], cols[i + 2][k], cols[Math.min(m + 1, i + 3)][k], t); p[2] += bias; return p; }));
    V.mesh(rows, (q) => { const jj = j0 + q.j / SU, a = ring ? -180 + (jj / TH) * 360 : lerp(C.a0, C.a1, jj / (TH - 1)), t = q.i / (K - 1);
      return paint({ a: wrap(a), t, end: (1 - t) * C.drop(wrap(a)), jj, edge: ring || sew ? 9 : Math.min(q.j, J - 1 - q.j) / SU, near: Math.sin(a * rad) > 0, v: lum(q), back: q.back }); }, group, o);
  }
}
