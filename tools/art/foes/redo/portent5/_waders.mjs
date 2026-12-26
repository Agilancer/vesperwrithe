// What the five birds on foot of the Portents share (Choir Dodo, Fleam Heron, Gallows Ibis, Key Strider, Velvet Fan): a barrel on two legs whose hocks bend backward, a neck that is a true
// curve between breast and skull, and a wing laid along the side feather by feather. Bodies are clay (../_clay.mjs); feathers are flat hard-edged pieces (../portent1/_sails.mjs).
//   const q = stand(st, p, B)      the clay, and the frames everything is hung on: q.T the body's, q.Y the floor's
//   leg(q, side, [x, up, toes], id, B.leg)     neck(q, {...}) -> { H, at }     laid(L, q, side, rows, ink)
import { S, TAU, lerp, clamp, clay, bar, ball, join, rope, STUFF, frame3, turn3, go, limb, at3, stride, mul, crescent } from '../small/_dead.mjs';
import { quill } from '../portent1/_sails.mjs';
export * from '../portent1/_sails.mjs';
const G = Math.PI / 180;
// p: x; h the body's middle over the floor; yaw; pt its pitch (breast down over 0); rl its roll; air: its feet hang from the body and not from the floor; lies
export const stand = (st, p, { yaw = 24, pt = -8 } = {}) => { const y = p.yaw ?? yaw, Y = at3(y, p.x || 0), MY = turn3([y]); return { st, c: clay(st), p, yaw: y, Y, MY, T: frame3(Y([0, -p.h, 0]), [y, p.pt ?? pt, p.rl || 0]) }; };
// one leg: v [x, up, toes down] of the foot; o { hip [x, y, z], split how far one hip stands before the other, w how far apart they stand, l [thigh, shank], r three radii, R, down: the ramp of the thigh's feathers and dn how far they reach, k how big the foot, claw a ramp, th, band(t 0..1 down the shank) -> a tone }
export const leg = (q, s, v, id, o) => {
  const { c, T, Y, MY, yaw, p } = q, far = s < 0, A = T.p([o.hip[0] + s * (o.split ?? 4.6), o.hip[1], s * o.hip[2]]), k = o.k || 1, free = p.air || p.lies, sole = 1.5 * k, w = o.w ?? o.hip[2], B = free ? go(MY, [v[0], v[1], s * w], T.at) : Y([v[0], -sole - (v[1] || 0), s * w]);
  const tm = turn3([yaw + s * (o.out ?? 5), v[2] || 0]), e = (r, b) => { const z = go(tm, r); return b.map((n, i) => n + z[i]); }, L = o.l[0], RM = o.ramps, J0 = [];
  const j = limb(c, A, B, o.l, go(MY, v[3] || [-1, 0.1, s * 0.1]), o.r, { R: o.R, lo: far ? 0 : 1, d: far ? o.fd ?? -2 : o.lit ?? 0, cap: far ? o.fc ?? 4 : undefined, th: o.th || STUFF.wet, id, grow: 4 + (o.gr || 0), ramps: RM, k: o.soft ?? 0.7, more: (i) => { J0.push(i.J, i.B); return [ball(i.J, o.r[1] + (o.knob ?? 0.5))]; },
    tone: (t) => { const d = Math.hypot(t.x - A[0], t.y - A[1], t.z - A[2]), [J, E] = J0, a = E.map((n, i) => n - J[i]), u = ((t.x - J[0]) * a[0] + (t.y - J[1]) * a[1] + (t.z - J[2]) * a[2]) / (a[0] ** 2 + a[1] ** 2 + a[2] ** 2); if (o.down && u < 0.2 && d < L * (o.dn ?? 0.7)) return { R: o.down, d: (far ? -2 : -1) + (o.dd || 0) + (((d + 40) % 2.6) < 0.8 ? -1 : 0), th: STUFF.matte }; const h = J.map((n, i) => n - A[i]), v9 = clamp(((t.x - A[0]) * h[0] + (t.y - A[1]) * h[1] + (t.z - A[2]) * h[2]) / (h[0] ** 2 + h[1] ** 2 + h[2] ** 2)), w9 = clamp(u), D = (O, m, n) => Math.hypot(t.x - O[0] - m[0] * n, t.y - O[1] - m[1] * n, t.z - O[2] - m[2] * n); return o.band && D(J, a, w9) < D(A, h, v9) ? o.band(w9, far) : 0; } });
  const F = j.B, G3 = [-1, 0, 1].map((z) => [e([(3.6 - Math.abs(z) * 0.6) * k, 0.7 * k, z * 1.7 * k], F), e([(6 - Math.abs(z) * 1.1) * k, 1 * k, z * 2.7 * k], F)]); if (!free && !(v[1] > 0)) for (const g of G3.flat()) g[1] = Math.min(g[1], -0.8);
  c.body({ f: join(0.3, ball(F, o.r[2] + 0.5), ...G3.flatMap(([a, b]) => [bar(F, a, 1.15 * k, 0.95 * k), bar(a, b, 0.95 * k, 0.6 * k)]), bar(F, e([-2.8 * k, 0.7, 0], F).map((n, i) => (i === 1 && !free ? Math.min(n, -0.8) : n)), 0.95 * k, 0.5 * k)), at: [0, 0, 0], mid: F, r: 9 * k, R: o.R, lo: far ? 0 : 1, d: far ? o.fd ?? -2 : o.lit ?? 0, cap: far ? o.fc ?? 4 : undefined, th: o.th || STUFF.wet, id, ramps: RM });
  if (o.claw) c.body({ f: join(0, ...G3.map(([, m]) => bar(m, e([1.7 * k, 0.7, 0], m).map((n, i) => (i === 1 && !free ? Math.min(n, -0.4) : n)), 0.75 * k, 0.3))), at: [0, 0, 0], mid: e([5 * k, 1, 0], F), r: 6 * k, R: o.claw, lo: 1, d: far ? -2 : 0, id: id + 41, ramps: RM });
  return j;
};
// the neck: from [x, y] on the body to the skull's back at [x, up] over the floor, leaving the breast at a degrees over level and coming into the skull at b; la, lb how hard it is thrown out at either end; r its radii from the root up.
// tone({ k 0..1 up the neck, d px up it, v -1 its throat 1 its nape, ... })
export const neck = (q, { from, to, a = 20, b = 40, la = 12, lb = 9, r = [4, 3, 2.4, 2.2], R, id = 13, ramps, tone, d = 0, th = STUFF.matte, lo = 1, soft = 1.2, n = 9 }) => {
  const { c, T, Y } = q, N0 = T.p([from[0], from[1], 0]), HP = Y([to[0], -to[1], 0]), P1 = [N0[0] + Math.cos(a * G) * la, N0[1] - S(a * G) * la, 0], P2 = [HP[0] - Math.cos(b * G) * lb, HP[1] + S(b * G) * lb, 0], at = (t) => { const u = 1 - t; return [0, 1].map((i) => u * u * u * N0[i] + 3 * u * u * t * P1[i] + 3 * u * t * t * P2[i] + t * t * t * HP[i]); };
  const P = Array.from({ length: n }, (_, i) => { const t = i / (n - 1), v = at(t); return [v[0], v[1], lerp(N0[2], HP[2], t)]; }), rr = P.map((_, i) => { const t = (i / (n - 1)) * (r.length - 1), k = Math.min(r.length - 2, Math.floor(t)); return lerp(r[k], r[k + 1], t - k); }), C = P.reduce((m, v) => m.map((w, i) => w + v[i] / n), [0, 0, 0]), R0 = Math.max(...P.map((v, i) => Math.hypot(v[0] - C[0], v[1] - C[1], v[2] - C[2]) + rr[i])) + 2, D = [0]; for (let i = 1; i < n; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  c.body({ f: rope(P, rr), at: [0, 0, 0], mid: C, r: R0, R, d, lo, th, id, ramps, tone: tone && ((t) => { let m = 1e9, k = 0, v = 0; for (let i = 0; i < n - 1; i++) { const dx = P[i + 1][0] - P[i][0], dy = P[i + 1][1] - P[i][1], l = dx * dx + dy * dy || 1, u = clamp(((t.x - P[i][0]) * dx + (t.y - P[i][1]) * dy) / l), ex = t.x - P[i][0] - dx * u, ey = t.y - P[i][1] - dy * u, e = Math.hypot(ex, ey); if (e < m) { m = e; k = i + u; v = -(dx * ey - dy * ex) / (Math.sqrt(l) * lerp(rr[i], rr[i + 1], u)); } } const i = Math.min(n - 2, Math.floor(k)); return tone({ ...t, k: k / (n - 1), d: lerp(D[i], D[i + 1], k - i), v }); }) });
  void soft; return { HP, P, N0, len: D[n - 1], rr };
};
// a wing laid to the side: rows of feathers from the longest and lowest to the smallest over them. root [x, y, z] of the body at the shoulder; tilt turns it (over 0 its end goes up)
// rows: [{ F: [[u, v, degrees, len, half width] ...], tip, sq, kind }] u back along the body, v down it; sp how far its feathers are spread over that; ink(kind, i, n, far) -> (t, side) -> a colour, and ink('shade') -> a colour
export const laid = (L, q, s, { root, tilt = 0, yaw = 0, sp = 0, rows }, ink) => {
  const Q = q.T.on([yaw * s, -tilt, 0], [root[0], root[1], s * root[2]]), f = { o: Q.at, u: go(Q.M, [-1, 0, 0]), v: go(Q.M, [0, 1, 0]), n: go(Q.M, [0, 0, s]), s }, far = s < 0;
  for (const r of rows) { const F = r.F.map(([u, v, a, len, w]) => ({ at: [u, v], a: a + sp * (a - 6), len, w, tip: r.tip ?? 0.6, curl: r.curl || 0, n: 8, sq: r.sq ?? 0.2 })); const sh = ink('shade', 0, 1, far); for (const g of F) quill(L, f, { ...g, len: g.len + 1.2, w: g.w + 0.5 }, () => sh); F.forEach((g, i) => quill(L, f, g, ink(r.kind, i, F.length, far))); }
  return f;
};
// a bird's walk, i of n: the skull holds its place in the air while the body comes up under it, twice to a round, and then goes ahead at once. R half a stride, up how high a foot goes
export const pace = (i, n, R, up, at = 0) => { const t = i / n, a = stride(t, R, up, 0.52), b = stride(t + 0.5, R, up, 0.52), u = (t * 2) % 1, k = u < 0.75 ? lerp(1, -1, u / 0.75) : lerp(-1, 1, (u - 0.75) / 0.25); return { fn: [at + a[0], -a[1], a[2]], ff: [at + b[0], -b[1], b[2]], k, rise: S(u * Math.PI), t: t * TAU }; };
// what a thrust leaves in the air, laid in after with no ink round it and only where nothing is painted: one wedge over the neck, a px thick at its tail and three behind the head, from x0 to x1, its foot at up over the floor
export const wake = (st, V, C) => (L) => { for (const [x0, x1, up] of V) for (let x = Math.round(x0); x <= x1; x++) { const t = (x - x0) / (x1 - x0), n = t < 0.36 ? 1 : t < 0.74 ? 2 : 3, [u, v] = st.P([x, -up]).map(Math.floor); for (let k = 0; k < n; k++) if (!L.a(u, v - k)) L.px(u, v - k, C[n === 1 ? 1 : k === n - 1 ? 3 : 2]); } };
// a swung thing's way through the air, without ink: about q (px from the feet), r its outer edge, from a0 to a1 (degrees, y down) where it now is
export const arcs = (st, V, C) => (L) => { for (const [q, r, a0, a1, w = 3] of V) crescent(st, q, r, a0, a1, w, [C[3], C[2], C[1]])(L); };
// where a foot has to be put so that it stands at a px whatever the body does
export const pin = (x, a) => (a - x) / 0.927;
void mul;
