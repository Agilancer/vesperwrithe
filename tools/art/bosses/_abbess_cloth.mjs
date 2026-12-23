// What hangs on the Hollow Abbess, worked out a tick at a time from what she does (made for _abbess_clips.mjs). Skipped by tools/bake_packs.mjs.
// She is nothing but cloth, so none of it is keyed. The skirt is three rings below the waist, each on a spring from the ring over it, with the air
// to push through: it lags when she sets off, comes on when she stops, winds when she turns, flies out when she spins, streams when she goes up
// and blows out when she comes down. The veil is a chain of five down her back; the stole, the sleeves, the beads, the
// bell in the crook and the bell in the hood are weights on springs. There is no wind in here: standing still, all of it hangs plumb.
//   drape(c, { v, vy, floor })   c: a clip { d, p, key, loop }; v: the ground she covers a tick, ahead (a number, or a function of the tick);
//   vy: how fast she goes down (up: below 0); floor: how far under her hem's rest the floor is
import { solve, REST, VEIL, LEV, SKIRT, HOVER } from './_abbess.mjs';
const { max, min, abs, hypot } = Math, lim = (x, m) => max(-m, min(m, x)), r1 = (x) => +x.toFixed(1), r2 = (x) => +x.toFixed(2);
const fn = (x) => (typeof x === 'function' ? x : () => x || 0);
export function drape(c, o = {}) {
  const V = fn(o.v), VY = fn(o.vy), FL = o.floor ?? HOVER, n = c.p.length;
  // what each picture's bones say: waist, how she is turned, shoulders, head, wrists, crook
  const X = c.p.map((p) => { const S = solve({ ...p, ck: REST }), w = S.pel.at(0, 5), s = S.ch.at(-12, 30 * p.tk), h = S.hd.at(0, 10), k = S.on(84); return [w[0], w[1], w[2], p.yaw, s[0], s[1], s[2], h[0], h[1], S.aN.wr[0], S.aN.wr[1], S.aF.wr[0], S.aF.wr[1], k[0], k[1], p.len]; });
  const L0 = (j, len) => LEV[j] * (SKIRT * len + 5), R = [1, 2, 3].map((j) => ({ x: X[0][0], y: X[0][1] + L0(j, X[0][15]), z: X[0][2], vx: 0, vy: 0, vz: 0, a: X[0][3], w: 0, r: 1, vr: 0 }));
  const B = Array.from({ length: VEIL }, () => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 })), q0 = () => ({ x: 0, v: 0 }), st = q0(), sn = q0(), sf = q0(), b1 = q0(), b2 = q0(), cb = q0(), bl = q0(), step = (q, to, k, d) => { q.v += (to - q.x) * k - q.v * d; q.x += q.v; };
  const KX = [0.14, 0.1, 0.075], CX = [0.3, 0.22, 0.17], KV = [0.2, 0.16, 0.13, 0.11, 0.09]; let Lq = X[0], T = 0;
  for (let round = 0; round < (c.loop ? 6 : 1); round++) { if (round) { Lq = X[0]; T = 0; } for (let i = 0; i < n; i++) { const N = X[(i + 1) % n], end = !c.loop && i === n - 1, D = c.d[i];
    for (let k = 0; k < D; k++, T++) { const t = end ? 0 : k / D, q = X[i].map((a, j) => a + (N[j] - a) * t), dv = q.map((a, j) => a - Lq[j]), v = V(T), vy = VY(T); Lq = q;
      // the rings: x, z and turn follow the ring over them; the air pushes back along v; coming down they lift and open
      let px = q[0], pz = q[2], pa = q[3]; R.forEach((g, j) => { const a = q[1] + L0(j + 1, q[15]), slack = 0.72 + 0.1 * j;
        g.vx += (px - g.x) * KX[j] - (g.vx - dv[0] * 0.2 + v * 0.42) * CX[j]; g.x += lim(g.vx, 9); g.vz += (pz - g.z) * KX[j] - g.vz * CX[j]; g.z += lim(g.vz, 9);
        const lift = lim(vy, 12) * (j + 1) * 1.7; g.vy += (a - lift - g.y) * 0.13 - g.vy * 0.4; g.y = min(a + 1, g.y + g.vy); const fl = FL - 1.5; const over = max(0, g.y - fl); if (over) { g.y = fl; g.vy = min(0, g.vy); }
        g.w += (pa - g.a) * (0.11 - j * 0.02) - g.w * (0.2 + j * 0.02); g.a += lim(g.w, 60); if (abs(g.a - pa) > 42) { g.a = pa + lim(g.a - pa, 42); g.w = lim(g.w, 46); }   // (cloth winds only so far on itself, and then it comes too)
         const sp = min(0.5, (abs(g.w) / 26) ** 2 * 0.5), up = max(0, a - g.y); const want = 1 + sp * slack + min(0.55, up * 0.013) - max(0, min(0.3, -vy * 0.075)) * (0.6 + 0.2 * j) - min(0.1, abs(v) * 0.02); g.vr += (want - g.r) * 0.16 - g.vr * 0.34; g.r += g.vr;
        px = g.x; pz = g.z; pa = g.a; });
      // the veil
      let ox = 0, oy = 0, oz = 0; B.forEach((g, j) => { g.vx += (ox - g.x) * KV[j] - (g.vx + dv[4] * 0.62 + v * 0.8) * (0.2 - j * 0.01); g.x += lim(g.vx, 12); g.vz += (oz - g.z) * KV[j] - (g.vz + dv[6] * 0.6) * 0.2; g.z += lim(g.vz, 9); const to = oy - lim(vy + dv[5] * 0.4, 10) * 2.2 - min(9, hypot(g.x - ox, g.z - oz) * 0.35); g.vy += (to - g.y) * 0.13 - g.vy * 0.34; g.y += g.vy; ox = g.x; oy = g.y; oz = g.z; });
      const w = dv[0] + v; step(st, lim(-w * 3.4, 22), 0.07, 0.15); step(sn, lim((dv[9] + v * 0.7) * 3.2, 34), 0.09, 0.17); step(sf, lim((dv[11] + v * 0.7) * 3.2, 34), 0.09, 0.17); step(b1, lim(-w * 7 + (dv[3] || 0) * 0.6, 40), 0.07, 0.1); step(b2, b1.x * 0.6 - w * 3, 0.05, 0.07);
      step(cb, lim(-(dv[13] + v) * 7, 62), 0.09, 0.07); step(bl, lim(-(dv[7] + v) * 9, 46), 0.055, 0.045);
      if (k === 0) { const F = c.p[i], rings = R.map((g, j) => [r1(g.x - q[0]), r1(g.z - q[2]), r1(g.a - q[3]), r2(g.r), r1(g.y - q[1] - L0(j + 1, q[15]))]); c.p[i] = { ...F, ck: { r: rings, v: B.map((g) => [r1(g.x), r1(g.y), r1(g.z)]), st: [0, 0, r1(st.x)].map((x, j) => (j === 2 ? x : 0)).reverse(), sl: [r1(sn.x), r1(sf.x)], bd: [r1(b1.x), r1(b2.x)], cb: r1(cb.x), bl: r1((F.ring ?? 0) + bl.x), ph: 0 } }; } } } }
  return c;
}
