// What the five four-footed Portents share (Briar Hart, Fen Lynx, Pall Steed, Salt Bison, Shiver Hare): bones first. A chest slung between the shoulder blades, a loin, hindquarters that turn about it, a neck
// and a head set by the angle they stand at on the screen, and legs that are asked where their FEET are: a foot that is put down stays where it is put, whatever the body over it does.
//   const q = quad(c, p, D)   p the pose, D the build -> { T, B, N, H, J, Y, MY, legs } (chest, hindquarters, neck, head, jaw)
// Everything is told as if it faced right; yaw over 90 turns its back on him, and q.sd (its body) and q.sh (its head) say which side is the near one then: 1 or -1
// p: x; h the chest's middle over the floor; nod (+ its breast down); hb the hindquarters' own nod (+ its rump down); ar the loin arched up; yaw; rl rolled; z
//    nk [turn, degrees the neck stands over level, how far put out, roll]; hd [turn, degrees the nose is under level, roll]; jw 0..1
//    f(i, s) -> [x, y, cannon, z, toe] a foot: i 0 fore 1 hind; s 1 near -1 far; y under 0 is lifted; cannon: how steep the bone over the fetlock stands (90 upright); toe: how far the toe hangs
import { wake, arcs } from '../portent5/_waders.mjs';
import { PAL, egg, ball, bar, rope, join, slab, S, TAU, clamp, lerp, frame3, limb, at3, turn3, go, mul, stride, STUFF } from '../small/_small.mjs';
export * from '../small/_small.mjs';
export { hair, rnd } from '../small/_dog.mjs';
const { HERO } = PAL;
export const G = Math.PI / 180, C1 = Math.cos;
// the same clay with all that is put on it grown k times about the point P (a whole beast about its feet, a head about the end of its neck)
export const grown = (c, k, P0 = [0, 0, 0]) => ({ ...c, body: (o) => c.body({ ...o, k: (o.k || 1) * k, at: [0, 1, 2].map((i) => P0[i] + ((o.at[i] || 0) - P0[i]) * k) }) });
// how far along a bone a point is (0..1 and over), and how far off it
const along = (q, a, b) => { let n = 0, l = 0; for (let k = 0; k < 3; k++) { n += (q[k] - a[k]) * (b[k] - a[k]); l += (b[k] - a[k]) ** 2; } return n / l; };
const off = (q, a, b) => { const t = clamp(along(q, a, b)); return Math.hypot(...[0, 1, 2].map((k) => q[k] - lerp(a[k], b[k], t))); };
export const quad = (c, p, D) => {
  const yaw = p.yaw ?? D.yaw ?? 18, sg = (a) => (C1(a * G) < 0 ? -1 : 1), sd = sg(yaw), Y = at3(yaw, p.x || 0), MY = turn3([yaw]), T = frame3(Y([D.cx, -(p.h ?? D.h), p.z || 0]), [yaw + (p.tw || 0), (p.nod || 0) * sd, p.rl || 0]);
  const B0 = T.p([-D.back, -(D.up || 0) - (p.ar || 0), 0]), B = frame3(B0, [yaw + (p.tw || 0) + (p.bw || 0), ((p.nod || 0) + (p.hb || 0)) * sd, p.rl || 0]), nk = p.nk || D.nk, hd = p.hd || D.hd, L = D.neck + (nk[2] || 0);
  const N = frame3(T.p(D.nb), [yaw + nk[0], -nk[1] * sg(yaw + nk[0]), nk[3] || 0]), H = frame3(N.p([L, 0, 0]), [yaw + hd[0], hd[1] * sg(yaw + hd[0]), hd[2] || 0]), J = H.on([0, (p.jw || 0) * (D.gape || 30), 0], D.jaw), legs = [];
  const leg = (i, s) => {
    const v = p.f(i, s), far = s * sd < 0, z = s * (v[3] ?? (i ? D.hz : D.fz)), a = (v[2] ?? (i ? D.ha ?? 74 : D.fa ?? 88)) * G, toe = v[4] ?? (v[1] < 0 ? 34 : 0), up = Math.min(p.sunk || 0, v[1] || 0);
    const FT = Y([v[0], up - D.sole, z]), HF = frame3(FT, [yaw + s * (D.out ?? 4), toe * sd]), GG = HF.p(D.pas), l = i ? D.meta : D.past, U = go(MY, [-C1(a) * l, -S(a) * l, 0], GG), A = i ? B.p([D.hip[0], D.hip[1], s * D.hip[2]]) : T.p([D.sho[0], D.sho[1], s * D.sho[2]]), r0 = i ? D.hr : D.fr, r = far && p.lies ? r0.map((v) => v * 0.74) : r0, id = (far ? 1 : 20) + i;
    const o = { R: D.R, th: D.th, d: far ? p.fd ?? D.fd ?? -2 : 0, lo: far ? 0 : 1, cap: far ? D.fcap : i ? D.cap : undefined, id, ramps: D.ramps }; let J0;
    const q = limb(c, A, U, i ? D.hind : D.fore, go(MY, i ? [1, -0.1, s * 0.16] : [-1, 0.1, s * 0.1]), [r[0], r[1], r[2]], { ...o, grow: l + 8, k: 0.9, more: (j) => { J0 = j; return [bar(j.B, GG, r[2] * (i ? 1.02 : 1.08), r[3]), ball(j.B, r[2] * (D.knob ?? 1.16)), ball(GG, r[3] * 1.18), bar(GG, FT, r[3], r[3] * 0.94), ...(i ? [bar(A, A.map((n, k) => lerp(n, j.J[k], 0.6)), r[0], r[0] * 0.66)] : [bar(A, A.map((n, k) => lerp(n, j.J[k], 0.6)), r[0], r[0] * 0.7)])]; },
      tone: (t) => { const d = [t.x - q1(J0.B, 0), t.y - J0.B[1], t.z - J0.B[2]], ax = GG.map((n, k) => n - J0.B[k]), u = (d[0] * ax[0] + d[1] * ax[1] + d[2] * ax[2]) / (ax[0] ** 2 + ax[1] ** 2 + ax[2] ** 2); return D.leg ? D.leg({ ...t, u, far, s, i, up: FT[1] - t.y, A, p, sh: along([t.x, t.y, t.z], J0.J, J0.B), th: off([t.x, t.y, t.z], A, J0.J) < off([t.x, t.y, t.z], J0.J, J0.B) }) : 0; } });
    D.foot(c, { HF, FT, GG, far, s, i, id, o });
    legs.push({ i, s, J: q.J, hock: U, foot: FT, A });
  };
  const q0 = { T, B, N, H, J, p, L, MY, Y, yaw, legs, sd, sh: sg(yaw + hd[0]) }; if (D.tail) D.tail(c, q0);
  leg(1, -1); leg(0, -1); if (D.behind) D.behind(c, q0); D.trunk(c, q0); D.head(c, q0); leg(1, 1); leg(0, 1); if (D.over) D.over(c, q0);
  return q0;
};
const q1 = (v, i) => v[i];
// a hoof: a wedge, broad at the ground, its toe ahead; cloven when it has a line down the middle
export const hoof = (R, k = 1, { cloven = 0, d = 0, th = STUFF.wet } = {}) => (c, { HF, far, id }) => c.body({ at: HF.at, M: HF.M, k, f: slab([[-2.4, -1.7], [0.9, -2.4], [3.1, 1.7], [-1.9, 1.7]], 1.75, 0.8), mid: [0, 0, 0], r: 4.4, R, th, d: (far ? -1 : 0) + d, lo: far ? 0 : 1, id: id + 40, ao: 0, tone: ({ x, y }) => (cloven && x > 0.6 && Math.abs(x - 1.5 - y * 0.3) < 0.36 ? -2 : y < -1.2 ? -1 : 0) });
// a paw: a pad with three toes to it and claws
export const paw = (R, r, claw, { th = STUFF.matte, ramps } = {}) => (c, { HF, far, id, o }) => {
  c.body({ at: HF.at, M: HF.M, f: join(0.4, egg([-0.4, 0, 0], [r * 1.25, r, r * 1.1]), ...[-1, 0, 1].map((e) => egg([r * 1.2 - Math.abs(e) * 0.5, r * 0.22, e * r * 0.82], [r * 0.95, r * 0.72, r * 0.56]))), mid: [r * 0.4, 0, 0], r: r * 2.6, R, d: far ? o?.d ?? -2 : 0, lo: far ? 0 : 1, th, id, ramps });
  if (claw) c.body({ at: HF.at, M: HF.M, f: join(0, ...[-1, 0, 1].map((e) => bar([r * 2 - Math.abs(e) * 0.5, r * 0.4, e * r * 0.9], [r * 2.9 - Math.abs(e) * 0.5, r * 0.8, e * r * 0.95], 0.62, 0.3))), mid: [r * 2.3, r * 0.6, 0], r: r * 1.8, R: claw, d: far ? -1 : 0, lo: far ? 0 : 1, id: id + 40, ao: 0 });
};
// a point of one piece told in another's space
export const into = (F, q) => { const d = q.map((v, i) => v - F.at[i]), M = F.M; return [0, 1, 2].map((j) => M[0][j] * d[0] + M[1][j] * d[1] + M[2][j] * d[2]); };
// feet one by one: [near fore, far fore, near hind, far hind]
export const four = (v) => (i, s) => v[(i ? 2 : 0) + (s < 0 ? 1 : 0)];
// where a point of the beast is in a pose, in px from its feet: fn(q) -> [x, y, z]
const MUTE = { body() {}, dot() {} };
export const spot = (p, D, SZ, fn) => { const v = fn(quad(MUTE, p, D)); return [v[0] * SZ, v[1] * SZ]; };
const between = (a, b, t) => { const o = { ...b }; for (const k of Object.keys(b)) if (typeof b[k] === 'number' && typeof a[k] === 'number') o[k] = lerp(a[k], b[k], t); else if (Array.isArray(b[k]) && Array.isArray(a[k]) && ['nk', 'hd'].includes(k)) o[k] = b[k].map((v, i) => lerp(a[k][i] || 0, v || 0, t)); if (a.f && b.f) o.f = (i, s) => { const u = a.f(i, s), v = b.f(i, s); return [0, 1, 2, 3, 4].map((n) => (v[n] === undefined || u[n] === undefined ? v[n] : lerp(u[n], v[n], t))); }; return o; };
// the way a point of it went from the key before to this one, laid behind it without ink. p.tr [the pose before, fn(q) -> the point, how broad it begins, how broad it ends, from where on the way (0 all of it), bowed how many px forward, 1 laid over what is there too]
export const trail = (st, p, D, SZ) => p.tr && ((L) => { const [a, fn, w0, w1, t0 = 0, bow = 0, over = 0] = p.tr, C = HERO.smear, n = 14, Q = Array.from({ length: n + 1 }, (_, i) => { const q = spot(between(a, p, t0 + (1 - t0) * (i / n)), D, SZ, fn); q[0] += S((i / n) * Math.PI) * bow; return q; }), xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]);
  for (let y = Math.floor(Math.min(...ys)) - 4; y <= Math.max(...ys) + 4; y++) for (let x = Math.floor(Math.min(...xs)) - 4; x <= Math.max(...xs) + 4; x++) { let m = 1e9, t = 0; for (let i = 0; i < n; i++) { const A = Q[i], B = Q[i + 1], u = clamp(((x - A[0]) * (B[0] - A[0]) + (y - A[1]) * (B[1] - A[1])) / ((B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2 || 1)), d = Math.hypot(x - lerp(A[0], B[0], u), y - lerp(A[1], B[1], u)); if (d < m) { m = d; t = (i + u) / n; } }
    const w = lerp(w0, w1, t) / 2; if (m > w + 0.2) continue; const [u, v] = st.P([x, y]).map(Math.round); if (over || !L.a(u, v)) L.px(u, v, C[t < 0.34 ? 1 : m < w * 0.45 ? 3 : t < 0.62 ? 1 : 2]); } });
// what is laid over a key with no ink round it: p.wk wakes, p.sm swept arcs, p.ln the tracks of claws [x0, y0, x1, y1] (thin at the tail), p.fl [[x, up, k] ...] small things let go (F[k] is a cluster [[dx, dy, tone] ...] of the ramp R)
export const extras = (st, p, F, R, more) => { const A = [...(Array.isArray(more) ? more : [more]), p.wk && wake(st, p.wk, HERO.smear), p.ln && ((L) => { for (const [x0, y0, x1, y1] of p.ln) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)), A = st.P([x0, y0]).map(Math.round); for (let i = 0; i <= n; i++) { const u = A[0] + Math.round(((x1 - x0) * i) / n), v = A[1] + Math.round(((y1 - y0) * i) / n); if (!L.a(u, v)) L.px(u, v, HERO.smear[i < n * 0.3 ? 1 : i < n * 0.6 ? 2 : 3]); } } }), p.sm && arcs(st, p.sm.map(([x, y, ...r]) => [[x, y], ...r]), HERO.smear), p.fl && ((L) => { for (const [x, up, k] of p.fl) { const [u, v] = st.P([x, -up]).map(Math.round); for (const [a, e, t] of F[k % F.length]) if (!L.a(u + a, v + e)) L.px(u + a, v + e, R[t]); } })].filter(Boolean); return A.length ? (L) => A.forEach((f) => f(L)) : undefined; };
// feet: standing; and through a walk, four beats: near hind, near fore, far hind, far fore. R half a stride, lift how high. slip: px a tick the body goes at so that no foot slides
export const feet = (a, b, sp = [4, 5], y = 0) => (i, s) => [(i ? b : a) + (s < 0 ? (i ? sp[1] : sp[0]) : 0), y];
export const walk4 = (t, R, lift, a, b, { duty = 0.64, fa = 88, ha = 74, sp = [0, 0] } = {}) => (i, s) => { const u = t + [[-0.25, 0], [0.25, 0.5]][s > 0 ? 0 : 1][i], q = stride(u, R, lift, duty), k = q[0] / R; return [(i ? b : a) + (s < 0 ? (i ? sp[1] : sp[0]) : 0) + q[0], q[1], (i ? ha : fa) + (q[1] < 0 ? (i ? -16 : -26) * Math.min(1, -q[1] / lift) : k * (i ? 12 : 14)), undefined, q[1] < 0 ? 30 * Math.min(1, -q[1] / lift) - (k > 0.6 ? 26 : 0) : k < -0.8 ? 10 : 0]; };
export const slip = (R, n, dur, duty = 0.64, yaw = 18) => (2 * R * C1(yaw * G)) / (duty * n * dur);
void [rope, clamp, TAU, mul];
