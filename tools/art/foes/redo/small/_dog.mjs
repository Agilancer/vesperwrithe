// Two dogs of the same build in clay: the gaunt hound and the grave-hound. Bones first: a deep chest slung between the shoulder blades, a loin
// that arches or lets down, thighs, hocks carried high, wrists and paws; then the hair, laid in locks that run the way hair runs.
//   const q = dog(c, p, D)   p the pose, D the build -> { T, B, N, H, J, Y, MY, legs } (chest, hindquarters, neck, head, jaw)
// p: x; h the chest's middle off the floor; nod (+ head down); hb the hindquarters' own nod about the loin; ar the loin arched up; yaw; rl rolled
//   sunk: how deep a foot may stand in the earth (a kind that claws up out of it);  nk [turn, how far the neck is raised in degrees, how far put out]; hd [turn, nod, roll]; jw 0..1; er the ears laid back 0..1; tl [slope, curl, sway]
//   f(i, s) -> [x, y, heel, z] of a foot: i 0 fore, 1 hind; s 1 near, -1 far; heel: how steep the long foot stands (90 upright)
import { egg, ball, bar, rope, join, slab, S, clamp, lerp, frame3, limb, at3, turn3, go, mul } from './_small.mjs';
export const rnd = (i, j) => { const v = S(i * 12.9898 + j * 78.233) * 43758.5453; return v - Math.floor(v); };
// hair: u runs along it, v across it; locks of about `l` by `w`, some lit, some in shade, each dark at its tip
export const hair = (u, v, l = 5, w = 1.5, many = 0.3) => { const j = Math.floor(v / w + 200), o = rnd(j, 3) * l, i = Math.floor((u + o) / l + 200), k = rnd(i, j), t = (u + o) / l + 200 - i; return k > 1 - many ? (t > 0.8 ? 0 : 1) : k < many ? (t < 0.75 ? -1 : 0) : 0; };
export const dog = (c, p, D) => {
  const yaw = p.yaw ?? 14, Y = at3(yaw, p.x || 0), MY = turn3([yaw]), h = p.h ?? D.h, T = frame3(Y([D.cx, -h, p.z || 0]), [yaw + (p.tw || 0), p.nod || 0, p.rl || 0]), nk = p.nk || [0, 30, 0], hd = p.hd || [0, 0, 0], tl = p.tl || D.tl;
  const B = T.on([-(p.tb || 0), p.hb || 0, 0], [-(D.back ?? 7.4), -1.6 - (p.ar || 0), 0]), nb = [5.6, -3, 0], N = T.on([nk[0], -nk[1], 0], nb), L = D.neck + (nk[2] || 0), H = N.on([hd[0], nk[1] + hd[1] - (p.nod || 0) * (p.rl ? 0 : 1), hd[2] || 0], [L, 0, 0]), J = H.on([0, (p.jw || 0) * 34, 0], D.jaw.map((v) => v * (D.hk || 1))), legs = [];
  const { R, th } = D, far = { R, d: -2, lo: 0, th }, near = { R, lo: 1, th };
  const leg = (i, s) => {
    const v = p.f(i, s), o = s < 0 ? far : near, id = (s < 0 ? 1 : 20) + i, a = ((v[2] ?? (i ? 64 : 78)) * Math.PI) / 180, z = s * (v[3] ?? (i ? D.hz : D.fz)), ball0 = Y([v[0], Math.min(p.sunk || 0, v[1]) - D.paw, z]);
    const len = i ? D.meta : D.past, up = go(MY, [-Math.cos(a) * len, -S(a) * len, 0], ball0), A = i ? B.p([-9.4, 0.6, s * 3.2]) : T.p([2.6, 1.6, s * (D.sw ?? 3.8)]), g = go(MY, [2.2, 0.3, 0], ball0);
    const q = limb(c, A, up, i ? D.hind : D.fore, go(MY, i ? [1, -0.12, s * 0.2] : v[4] || [-1, 0.1, s * 0.12]), i ? D.hr : D.fr, { ...o, id, grow: 8, k: 0.9, size: 1, tone: (e) => (D.leg ? D.leg(e, i, s) : 0), more: (j) => [bar(j.B, ball0, i ? D.hr[2] : D.fr[2], i ? 1.5 : 1.5), bar(ball0, g, D.paw * 1.02, D.paw * 0.86), ...(i ? [bar(A, [lerp(A[0], j.J[0], 0.62) - 1.4 * Math.cos(yaw / 57.3), lerp(A[1], j.J[1], 0.62), lerp(A[2], j.J[2], 0.62)], D.hr[0], D.hr[0] * 0.62)] : [])] });
    if (D.claw) c.body({ f: join(0, ...(D.clawn ? [-1, 0, 1] : [-0.8, 0.6]).map((e) => bar(go(MY, [3.4, 0.6, e * D.paw * 0.8], ball0), go(MY, [5, 1.1, e * D.paw * 0.8], ball0), 0.62, 0.3))), at: [0, 0, 0], mid: go(MY, [4, 0.8, 0], ball0), r: 4, R: D.claw, d: s < 0 ? -1 : 0, id: id + 40, ao: 0 });
    legs.push({ i, s, J: q.J, hock: up, ball: ball0 });
  };
  leg(1, -1); leg(0, -1);
  // the tail
  { const n = D.tail.n ?? 7, P = [B.p([-15, -2.6, 0])]; let a = (180 - tl[0]) / 57.3; for (let i = 1; i <= n; i++) { const q = p.rl ? go(MY, [Math.cos(a) * D.tail.l, p.lies ? 2.4 : 0.7, (tl[2] || 0)], P[i - 1]) : go(MY, [Math.cos(a) * D.tail.l, -S(a) * D.tail.l, (tl[2] || 0) * S(i * 0.7)], P[i - 1]); a += (tl[1] || 0) / 57.3; const r = D.tail.r(i / n); q[1] = Math.min(q[1], (p.sunk || 0) - r - 0.1); P.push(q); }
    c.body({ f: rope(P, P.map((_, i) => D.tail.r(i / n))), at: [0, 0, 0], mid: P[n >> 1], r: n * D.tail.l * 0.62 + 4, R: D.tail.R || R, lo: 0, d: 0, th, id: 5, tone: D.tail.tone ? (q) => { const [ex, ey] = [q.x - P[0][0], q.y - P[0][1]]; return D.tail.tone(Math.hypot(ex, ey), q); } : undefined }); if (D.tail.tip) D.tail.tip(c, P); }
  // the trunk, one hide from throat to croup
  const inB = (q) => T.p ? q : q, b = (q) => { const w = B.p(q), d = w.map((v, i) => v - T.at[i]), M = T.M; return [M[0] * d[0] + M[3] * d[1] + M[6] * d[2], M[1] * d[0] + M[4] * d[1] + M[7] * d[2], M[2] * d[0] + M[5] * d[1] + M[8] * d[2]]; };
  D.trunk(c, { T, B, N, L, b, p, inB });
  D.head(c, { T, B, N, H, J, p, L, MY });
  leg(1, 1); leg(0, 1);
  return { T, B, N, H, J, Y, MY, L, legs, yaw };
};
// feet through a trot (pairs across) and a bound (hind pair, then fore pair)
import { stride } from './_small.mjs';
export const trot = (t, R = 6, lift = 4, X = [10, -13], duty = 0.52) => (i, s) => { const u = t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5, q = stride(u, R, lift, duty); return [X[i] + q[0], q[1], (i ? 64 : 80) - (q[1] < 0 ? 0 : (q[0] / R) * -14) - q[2] * 0.5]; };
export { clamp, lerp, S };
