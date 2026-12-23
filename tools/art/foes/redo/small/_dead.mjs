// The body the walking dead and the drifting dead remade here share, in clay: a man's bones, stooped, every joint worked out where it stands.
// Lengths in px from the feet (x ahead, y down, z to the eye). A kind gives its build B and its stuffs, a pose p, and dresses what figure() hands back.
//   p: x; hy the hip's height; hx; yaw, lean, side, tw of the hips; bend, tc of the chest on them; hd [turn, nod, tilt] the head;
//      ln, lf the near and far foot [x, up, toe down, z]; hn, hf the near and far hand [x, y, z] from between the shoulders;
//      wn, wf [bend, roll] of the wrists; cn, cf how far the fingers are closed 0..1; en, ef which way the elbows are thrown
import { clay, egg, ball, bar, join, cut, S, TAU, clamp, lerp, frame3, limb, joint, at3, turn3, go, mul } from './_small.mjs';
export * from './_small.mjs';
const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((q) => q / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// a frame looking along d, its back turned up
export const along = (d, side = [0, 0, 1]) => { const x = unit(d), y = unit(cross(side, x)), z = cross(x, y); return [0, 1, 2].map((i) => [x[i], y[i], z[i]]); };
// cloth hung from a waist, ragged at the hem: y down 0..L. r0 r1 its width above and below; L; tr how far its foot trails back; w, rip the ripple; rag, n the tatters; pl the pleats; k how deep against how broad; up what stands above the waist
export const rag = (o) => { const L = o.L, cx = (y) => -(o.tr || 0) * Math.pow(clamp(y / L), o.tp ?? 1.6) + S(y * 0.3 + (o.w || 0)) * (o.rip ?? 0.5) * clamp(y / L), hem = (a) => L - (o.rag || 0) * Math.abs((((a * (o.n || 5)) / TAU + 40) % 1) * 2 - 1) - (o.rag ? 0.2 * o.rag * (1 + S(a * 2 + 1)) : 0); return (x, y, z) => { const u = x - cx(y), a = Math.atan2(z, u), t = clamp(y / L), R = lerp(o.r0, o.r1, Math.pow(t, o.p ?? 0.8)) + S(a * (o.pl || 7) + (o.pw || 0)) * (o.dp ?? 0.5) * t; return Math.max(Math.hypot(u, z / (o.k || 1)) - R, y - hem(a), -y - (o.up || 0)) * 0.6; }; };
// a hand of three fingers and a thumb along +x, the palm down; q how far they are closed; g how big
export const hand = (q, g = 1, nail = 0) => join(0.5, egg([1.5 * g, 0, 0], [2.1 * g, 1.3 * g, 1.9 * g]), ...[-1, 0, 1].flatMap((i) => { const K = [3.7 * g - q * 0.6, -0.5 * g + q * 0.5, i * 1.75 * g], T = [K[0] + (2.6 * g + nail) * Math.cos(0.5 + q * 2), K[1] + (2.6 * g + nail) * Math.sin(0.5 + q * 2), i * (1.9 - q * 0.5) * g]; return [bar([2 * g, -0.2, i * 1.2 * g], K, 0.8 * g, 0.75 * g), bar(K, T, 0.72 * g, 0.42 * g)]; }), bar([0.8 * g, 0.4, 1.4 * g], [2.9 * g, 1.9 * g, 2.1 * g], 0.8 * g, 0.5 * g));
export function figure(c, p, B) {
  const yaw = p.yaw ?? B.yaw ?? 30, Y = at3(yaw, p.x || 0, 0), MY = turn3([yaw]), T = frame3(Y([p.hx || 0, -(p.hy ?? B.hip), 0]), [yaw + (p.tw || 0), p.lean ?? B.lean ?? 8, p.side || 0]),
    C = T.on([p.tc || 0, p.bend ?? B.bend ?? 14, p.sc || 0], [0, -B.waist, 0]), hd = p.hd || [0, 0, 0], H = C.on([(hd[0] || 0) + (B.ht || 0), (hd[1] || 0) - (B.look ?? 18), hd[2] || 0], [B.nx ?? 2, -B.neck, 0]), SM = C.p([0.4, -B.sh, 0]), out = { yaw, Y, MY, T, C, H, SM, legs: [], arms: [] };
  const far = B.far ?? -1, dim = (s) => (s < 0 ? far : 0), one = (s, a, b) => (s > 0 ? a : b);
  if (B.legs) for (const s of [-1, 1]) {
    const L = one(s, p.ln, p.lf) || [s * 3, 0], A = Y([L[0], -(L[1] || 0) - 2.2, L[3] ?? s * (B.st ?? 3)]), P = T.p([0, 0.6, s * B.hw]), toe = L[2] || 0, fy = yaw + s * 6 - (s > 0 ? 6 : 0);
    const q = limb(c, P, A, B.legs.len, go(MY, [1, 0.1, s * 0.16]), B.legs.r, { R: B.R, th: B.th, d: dim(s), id: one(s, 24, 4), tone: B.legs.tone, ramps: B.ramps, k: 0.5, grow: 1, more: (j) => [ball(j.J.map((v, i) => v + go(MY, [0.5, 0, 0])[i]), B.legs.r[1] + 0.35)] });
    c.body({ f: join(0.6, egg([1.7, 1.1, 0], [3.5, 1.25, 1.75]), ball([-1, 0.6, 0], 1.6), bar([4, 1.4, -0.8], [5, 1.6, -0.9], 0.75), bar([4, 1.4, 0.7], [5.3, 1.6, 0.8], 0.8)), at: q.B, M: turn3([fy, toe]), mid: [1.6, 0.8, 0], r: 5.4, R: B.R, th: B.th, d: dim(s), id: one(s, 24, 4), tone: B.foot, ramps: B.ramps }); out.legs.push(q);
  }
  // hips, belly and breast
  if (B.torso) { const t = B.torso; c.body({ f: join(1.6, egg([0, 0.4, 0], t.hip), egg([t.bx ?? 0.6, -B.waist * 0.55, 0], t.belly)), at: T.at, M: T.M, mid: [0, -2, 0], r: Math.max(...t.hip, ...t.belly) + 5, R: t.R || B.R, th: B.th, id: 10, tone: t.low, ramps: B.ramps });
    c.body({ f: join(1.8, egg([0.2, -B.sh * 0.56, 0], t.chest), egg([0.2, -B.sh * 0.1, 0], [t.belly[0] * 0.96, 4, t.belly[2] * 0.96]), bar([0.2, -B.sh + 0.4, -B.sw * 0.7], [0.2, -B.sh + 0.4, B.sw * 0.7], 2.3)), at: C.at, M: C.M, mid: [0, -B.sh * 0.55, 0], r: B.sh * 0.6 + 6.5, R: t.R || B.R, th: B.th, id: 10, tone: t.high, ramps: B.ramps }); }
  if (B.nk !== 0) c.body({ f: bar(C.p([0.6, -B.sh, 0]), H.p([-0.8, -1.4, 0]), B.nk ?? 2.2, 2), at: [0, 0, 0], mid: C.p([1, -B.sh - 2, 0]), r: 7, R: B.R, th: B.th, d: -1, id: 11, ramps: B.ramps });
  for (const s of [-1, 1]) {
    const v = one(s, p.hn, p.hf) || [7, 8], P = C.p([0.2, -B.sh + 0.6, s * B.sw]), A = SM.map((q, i) => q + go(MY, [v[0], v[1], v[2] ?? s * 4])[i]), b = one(s, p.en, p.ef) || [-0.4, 0.8, s * 0.6], a = B.arms, id = one(s, 30, 6);
    const at = (t) => { const seg = (U, V) => { const d = V.map((n, i) => n - U[i]), l = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1, k = clamp(((t.x - U[0]) * d[0] + (t.y - U[1]) * d[1] + (t.z - U[2]) * d[2]) / l); return [k, Math.hypot(t.x - U[0] - d[0] * k, t.y - U[1] - d[1] * k, t.z - U[2] - d[2] * k)]; }, u = seg(P, q.J), v = seg(q.J, q.B); return u[1] < v[1] ? u[0] : 1 + v[0]; };   // u: 0 the shoulder, 1 the elbow, 2 the wrist
    const q = limb(c, P, A, a.len, go(MY, b), a.r, { R: a.R || B.R, th: B.th, d: dim(s), id, tone: a.tone && ((t) => a.tone({ ...t, u: at(t) }, s)), ramps: B.ramps, k: 0.6, grow: (a.grow || 0) + 1, more: a.more && ((j) => a.more(j, s, P)) }), w = one(s, p.wn, p.wf) || [0, 0], M = mul(along(q.B.map((n, i) => n - q.J[i]), go(MY, [0, 0, 1])), turn3([0, w[0], w[1] || 0])), g = a.hand || 1;
    if (one(s, p.nhn, p.nhf) !== 1) c.body({ f: hand(one(s, p.cn, p.cf) ?? 0.35, g, a.nail || 0), at: q.B, M, mid: [3 * g, 0.4, 0], r: 5.4 * g + (a.nail || 0), R: a.H || B.R, th: B.th, d: dim(s) + (a.hd || 0), id: id + 1, lo: 1, ramps: B.ramps }); q.M = M; q.A = P; out.arms.push(q);
  }
  return out;   // legs and arms: the far one first, then the near
}
// the walk of the dead: one foot carried, the other dragged. i of n; R half a stride; up how high the good foot is lifted
export const drag = (i, n, R, up) => { const t = i / n, f = (t, lift) => { t = ((t % 1) + 1) % 1; if (t < 0.5) { const u = t / 0.5; return [R - 2 * R * u, 0, u > 0.8 ? 14 : 0]; } const u = (t - 0.5) / 0.5, v = u * u * (3 - 2 * u); return [-R + 2 * R * v, S(u * Math.PI) * lift, lift > 1 ? 24 * (1 - u) : 6]; }; return { ln: f(t, up), lf: f(t + 0.5, up * 0.3), bob: Math.cos(t * TAU * 2) * 0.7, sw: S(t * TAU) }; };
