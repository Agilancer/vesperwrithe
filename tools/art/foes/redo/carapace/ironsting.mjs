// The Ironsting, remade: the laboratory's great scorpion, in teal plate edged with brass, with two pincers like the doors of a strong-room, and on the
// end of its tail a flask: the venom they drew off for years, given back to it in glass. The venom lies level in it whichever way the tail goes.
//   pogo    it winds its tail up under itself like a bedspring and goes for him on it, twice; the third time it comes down on its back
//   guard   both pincers stood up shut before its face, like a gate
import { clay, egg, ball, bar, rope, join, joint, slab, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, stride, at3, turn3, go, frame3 } from '../small/_small.mjs';
import { swoosh } from '../small/_dead.mjs';
import { thing } from '../wake/_work.mjs';
const { FOES_GARRISON: FG, FOES_BEASTS: FB, ENV: E } = PAL, TL = FG.teal, NV = FG.black.slice(0, 6), BR = FG.brass, HX = FG.hex, IV = FB.tusk, AM = E.gold, RM = [TL, NV, BR, HX, IV, AM];
export const K = { k: 1, w: 43, h: 54, back: -170, canvas: { w: 460, h: 280, ox: 220, oy: 236 } };
const { cos, hypot, abs } = Math, G = Math.PI / 180, add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), sub = (a, b) => a.map((v, i) => v - b[i]), dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const LS = [21, 21, 20, 18, 16, 13], RS = [11, 10.4, 9.6, 8.6, 7.6, 6.6], REST = [43, 17, -25, -56];
// p: x; h how high its body rides; yaw nod lean; tl the way each of the six rings of the tail points, then the flask (degrees: 180 behind it, 90 up, 0 ahead); bk how the sting hooks from there; tz the tail swung aside
//    cl [near, far] a pincer: the wrist [x, up], tilt, open 0..1, how far out to the side;  f(i, s) a foot [x, up, side, o: 1 in the body's own space]
//    sp the tail wound up under it: how tall the spring is;  vn how full the flask is; gl the light in it; ey 0 shut 1 2 wide; jw the jaws; cut a smear; only 'clasp' | 'pierce'
export const paint = (st, fr, p) => {
  const c0 = clay(st), c = { ...c0, body: (o) => c0.body({ ramps: RM, lo: 1, ...o }) }, yaw = p.yaw ?? 24, X = p.x || 0, h = p.h ?? 28, Y = at3(yaw, X), MY = turn3([yaw]), T = frame3([X, -h, 0], [yaw, p.nod || 0, p.lean ?? 5]), only = p.only, vn = p.vn ?? 0.62, gl = p.gl || 0;
  const leg = (i, s) => {
    const far = s < 0, A = T.p([[8, 0, -9, -18][i], 5, s * 12]), v = (p.f && p.f(i, s)) || [REST[i], 0], F = v[3] ? T.p([v[0], -v[1], s * (v[2] ?? 24)]) : Y([v[0], -(v[1] || 0) - 1, s * (v[2] ?? 25)]), n = v[3] ? go(T.M, [[0.5, 0.2, -0.2, -0.5][i], -0.3, s]) : go(MY, [[-0.14, -0.06, -0.2, -0.4][i], -1, s * 0.34]), q = joint(A, F, 36, 50, n), J = q.J, B = q.B, id = (far ? 1 : 30) + i * 3, d = far ? -2 : 0, lo = far ? 0 : 1, m = (P, Q) => P.map((w, k) => (w + Q[k]) / 2), u = sub(B, J), L = hypot(...u);
    c.body({ f: bar(A, J, 4, 3), at: [0, 0, 0], mid: m(A, J), r: 23, R: TL, d, lo, th: STUFF.metal, id, tone: ({ x, y, z }) => { const t = dot3(sub([x, y, z], A), sub(J, A)) / 1296; return t > 0.7 && t < 0.78 ? { R: BR, d: far ? -2 : 0 } : t < 0.2 ? -1 : far ? 0 : 1; } });
    c.body({ f: bar(J, B, 2.9, 0.8), at: [0, 0, 0], mid: m(J, B), r: 29, R: NV, d: far ? -1 : 1, lo, th: STUFF.wet, id: id + 1, tone: ({ x, y, z }) => { const t = dot3(sub([x, y, z], J), u) / (L * L); return t > 0.82 ? { R: IV, d: far ? -1 : 0 } : t > 0.42 && t < 0.5 ? { R: BR, d: far ? -2 : -1 } : t < 0.42 ? { R: TL, d: far ? -2 : -1 } : 0; } });
    c.body({ f: ball(J, 3.7), at: [0, 0, 0], mid: J, r: 4.7, R: BR, d: far ? -2 : 0, lo, th: STUFF.metal, id: id + 2 });
  };
  const claw = (s, over = false) => {
    const far = s < 0, v = (p.cl || CL)[far ? 1 : 0], W = Y([v[0], -v[1], s * (v[4] ?? 13)]), A = T.p([24, 4, s * 12]), q = joint(A, W, 21, 21, go(MY, v[6] || (far ? [-0.2, -1, -0.5] : [0.1, 0.5, 1]))), id = far ? 14 : 60, d = far ? -1 : 0, lo = far ? 0 : 1, m = (P, Q) => P.map((w, k) => (w + Q[k]) / 2);
    if (!over) { 
      // the shoulder: a cup, and under it two plates lapped one over the other, each with its brass edge, narrowing to the elbow
      const D = sub(q.J, A).map((w) => w / 21), g = (t) => add(A, D, t * 21); c.body({ f: bar(g(0.44), g(1), 5.6, 4), at: [0, 0, 0], mid: g(0.72), r: 13, R: TL, d, lo, th: STUFF.metal, id });
      c.body({ f: bar(g(0.1), g(0.6), 6.6, 6.4), at: [0, 0, 0], mid: g(0.36), r: 14, R: TL, d, lo, th: STUFF.metal, id: id + 8, tone: ({ x, y, z }) => { const t = dot3(sub([x, y, z], A), D) / 21; return t > 0.66 ? { R: BR, d } : t > 0.58 ? { R: BR, d: far ? -1 : 0 } : t > 0.5 ? -2 : 0; } });
      c.body({ f: ball(add(A, D, -1), 8.6), at: [0, 0, 0], mid: add(A, D, -1), r: 10, R: TL, d, lo, th: STUFF.metal, id: id + 9, tone: ({ x, y, z }) => { const t = dot3(sub([x, y, z], A), D); return t > 4.4 ? { R: BR, d: far ? -1 : 0 } : t > 3 ? -2 : 0; } }); c.body({ f: bar(q.J, q.B, 6.4, 5.4), at: [0, 0, 0], mid: m(q.J, q.B), r: 19, R: TL, d, lo, th: STUFF.metal, id: id + 1, tone: ({ x, y, z }) => { const t = dot3(sub([x, y, z], q.J), sub(q.B, q.J)) / 441; return t > 0.7 && t < 0.82 ? { R: BR, d } : 0; } }); c.body({ f: ball(q.J, 5), at: [0, 0, 0], mid: q.J, r: 6.2, R: BR, d: far ? -2 : -1, lo, th: STUFF.metal, id: id + 2 }); }
    const Q = frame3(q.B, [yaw * (v[5] ?? 0.6), v[2] || 0, 0]), op = (v[3] ?? 0.3) * 42, U = Q.on([0, -op, 0], [21, -6, 0]), cone = (P, M, a, b, r, k) => c.body({ f: bar(a, b, r, 0.3), at: P, M, mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], r: 4.6, R: IV, d: far ? -1 : 0, lo: 1, th: STUFF.wet, id: id + k });
    // teeth, then the two fingers, then the boss: a round door with a rim, and a green glass set in it
    cone(Q.at, Q.M, [28, 6, 0], [28.4, 0.4, 0], 2.2, 3); cone(Q.at, Q.M, [34, 6, 0], [34, 1.6, 0], 1.9, 3); cone(U.at, U.M, [8, -2, 0], [8.6, 4.2, 0], 2.2, 4); cone(U.at, U.M, [14.4, -2, 0], [14.6, 3, 0], 1.9, 4);
    const horn = (x, y, a) => (x > a ? { R: BR, d: (y < 3 ? 1 : 0) + (far ? -1 : 0) } : x > a - 1.6 ? { R: BR, d: far ? -3 : -2 } : 0);
    c.body({ f: rope([[14, 7, 0], [25, 11, 0], [36, 9.4, 0], [45, 1.6, 0]], [8, 6.2, 4.2, 0.6]), at: Q.at, M: Q.M, mid: [29, 7, 0], r: 24, R: TL, d: far ? -1 : 0, lo, th: STUFF.metal, id: id + 5, tone: ({ x, y }) => horn(x, y - 6, 33) });
    c.body({ f: rope([[-3, 0, 0], [6, -5.4, 0], [16, -5.4, 0], [26, 3.4, 0]], [6.6, 5.6, 4, 0.6]), at: U.at, M: U.M, mid: [11, -2, 0], r: 22, R: TL, d, lo, th: STUFF.metal, id: id + 6, tone: ({ x, y }) => horn(x, y + 6, 13.4) });
    c.body({ f: egg([11, 1, 0], [14.4, 13.4, 9]), at: Q.at, M: Q.M, mid: [11, 1, 0], r: 15.4, R: TL, d, lo, th: STUFF.metal, id: id + 7, tone: ({ x, y, nz }) => { const r = hypot(x - 11, y - 1); return nz < 0.05 ? -1 : p.gr && r < 3.6 ? { R: HX, d: 2 } : r < 5 ? { R: BR, d: r < 2 ? 1 : y > 1 ? 0 : -2, lo: 1 } : r < 6 ? -2 : r > 9.6 && r < 11.3 ? { R: BR, d: 0 } : r >= 11.3 && r < 12.3 ? -2 : 0; } });
  };
  // one ring of the tail: soft and dark where it bends, a brass lip, teal plate on the back of it with a thorn, and dark iron within with a vein of green
  const link = (A, d, L, r, id, o = {}) => {
    const n = o.out || (() => { const m = hypot(d[0], d[1]) || 1; return [d[1] / m, -d[0] / m, 0]; })(), B = add(A, d, L), M = add(A, d, L / 2), far = o.far || 0;
    if (o.thorn !== 0) c.body({ f: rope([add(add(A, d, L * 0.62), n, r * 0.7), add(add(A, d, L * 0.42), n, r * 1.62)], [3, 0.4]), at: [0, 0, 0], mid: add(add(A, d, L * 0.5), n, r * 1.1), r: r * 0.7 + 4, R: BR, d: far - 0, lo: 1, th: STUFF.metal, id: id + 1 });
    c.body({ f: join(1, bar(add(A, d, 0.8), add(A, d, L * 0.3), r * 0.7, r * 0.96), bar(add(A, d, L * 0.3), add(A, d, L * 0.82), r * 0.98, r), bar(add(A, d, L * 0.82), B, r, r * 0.72)), at: [0, 0, 0], mid: M, r: L / 2 + r + 1, R: TL, d: far, lo: 1, th: STUFF.metal, id,
      tone: (v) => { const q = sub([v.x, v.y, v.z], A), t = dot3(q, d) / L, w = dot3(q, n) / r; if (t < 0.12) return { R: NV, d: -2 }; if (t > 0.12 && t < 0.24) return { R: BR, d: -1 }; if (t > 0.86) return { R: BR, d: 0 }; if (w < -0.34) return w > -0.6 && t > 0.36 && t < 0.72 ? { R: HX, d: gl > 0.4 ? 1 : -1 } : { R: NV, d: 1 }; if (w < -0.2) return { R: BR, d: 0 }; return t > 0.74 ? 1 : 0; } });
    return B;
  };
  const flask = (q, a, z = 0, far = 0) => {
    const D = (g) => go(MY, [cos(g * G) * cos(z * G), -S(g * G) * cos(z * G), S(z * G)]), d = D(a), m = add(q, d, 9.4), g2 = a + (p.bk ?? -34), e0 = add(m, d, 8), e1 = add(e0, D(a + (p.bk ?? -34) * 0.4), 8), e2 = add(e1, D(g2), 12), lev = m[1] + 9.6 - vn * 19;
    c.body({ f: rope([e0, e1, e2], [4.6, 3.2, 0.4]), at: [0, 0, 0], mid: e1, r: 15, R: IV, d: far, lo: 1, th: STUFF.wet, id: 100 });
    c.body({ f: egg(m, [10.4, 10.4, 10.4]), at: [0, 0, 0], mid: m, r: 11.4, R: HX, d: 0, lo: 1, th: STUFF.wet, id: 101, tone: (v) => { const w = sub([v.x, v.y, v.z], m), t = dot3(w, d) / 10.4, k = [w[0] - d[0] * t * 10.4, w[1] - d[1] * t * 10.4, w[2] - d[2] * t * 10.4], u = cos(a * G), s = -S(a * G), side = k[0] * -s + k[1] * u;
      if (t < -0.62) return { R: BR, d: 0 }; if (t < -0.5) return { R: BR, d: -3 }; if (t > 0.66) return { R: BR, d: 0 }; if (t > 0.54) return { R: BR, d: -3 }; if (abs(side) > 6.4) return { R: BR, d: abs(side) < 7.4 ? -3 : 0 };
      if (v.x > m[0] + 0.6 && v.x < m[0] + 3.4 && v.y < m[1] - 2.4 && v.y > m[1] - 5.6) return { c: HX[5] }; return v.y < lev ? { R: NV, d: v.y > lev - 1.2 ? 2 : 0 } : v.y < lev + 1.6 ? { c: HX[gl > 0.4 ? 5 : 4] } : gl > 0.4 ? 1 : 0; } });
    if (gl > 0.7) c.body({ f: ball(e2, 2.2), at: [0, 0, 0], mid: e2, r: 3, R: HX, d: 2, lo: 3, id: 102, ghost: true });
    return e2;
  };
  let tip = null;
  const tail = () => {
    if (p.sp !== undefined) {   // wound under it: two turns and a half, and the flask laid behind on the floor
      const n = 13, R0 = 13.4, y0 = -8, top = p.sp, P = (i) => Y([-2 + cos(i / n * TAU * 2.35 + 2.5) * R0 + (p.sx || 0) * (1 - i / n), y0 - (top - 6) * (i / n) - (p.sy || 0), S(i / n * TAU * 2.35 + 2.5) * R0]), Q = Array.from({ length: n + 1 }, (_, i) => P(i)), o = Array.from({ length: n }, (_, i) => i).sort((a, b) => Q[a][2] - Q[b][2]);
      const a = p.fa ?? 176, q = add(Q[0], go(MY, [cos(a * G), -S(a * G), 0]), 5); tip = flask(q, a, 0, 0);
      for (const i of o) { const dd = sub(Q[i + 1], Q[i]), L = hypot(...dd), d = dd.map((v) => v / L), back = Q[i][2] < -2; link(Q[i], d, L, lerp(6.2, 8.6, i / n), 70 + i * 2, { thorn: 0, far: back ? -2 : 0, out: [0, -1, 0] }); }
      return;
    }
    const a = p.tl || ARCH, sw = p.tz || 0; let q = T.p([-37, -2, 0]);
    for (let i = 0; i < 6; i++) { const z = sw * (i / 5), d = go(MY, [cos(a[i] * G) * cos(z * G), -S(a[i] * G) * cos(z * G), S(z * G)]); q = link(q, d, LS[i], RS[i], 70 + i * 2, { far: p.tf || 0 }); }
    tip = flask(q, a[6], sw);
  };
  if (only) { claw(1, true); if (only === 'pierce') { const a = p.tl; let q = T.p([-37, -2, 0]); for (let i = 0; i < 6; i++) q = add(q, go(MY, [cos(a[i] * G), -S(a[i] * G), 0]), LS[i]); flask(q, a[6]); } c.bake(); return { body: [0, -40, 40, 40] }; }
  const under = p.lean > 100 || p.lean < -100;
  if (!under) for (const i of [3, 0, 2, 1]) leg(i, -1); claw(-1); if (p.tb) tail();
  // the hind body: plate over plate, each with its brass lip; three fins down the back of it
  if (!under || 1) for (const [x, y, l] of [[-28, -9, 10], [-15, -11.6, 13], [-1, -12, 14]]) c.body({ f: rope([[x, y + 3, 0], [x - l * 0.55, y - l * 0.62, 0], [x - l * 1.05, y - l * 0.8, 0]], [4.4, 2.4, 0.4]), at: T.at, M: T.M, mid: [x - l * 0.4, y - 2, 0], r: l * 0.7 + 5, R: BR, d: 0, lo: 1, th: STUFF.metal, id: 41 });
  c.body({ f: join(3, egg([-8, 0, 0], [22, 13.6, 17]), egg([-29, -0.4, 0], [13, 10.6, 12])), at: T.at, M: T.M, mid: [-14, 0, 0], r: 31, R: TL, d: 0, lo: 1, th: STUFF.metal, id: 42, tone: ({ x, y, z }) => { const q = (x + abs(z) * 0.24 + 90) % 8.8; if (y > 5.4) return { R: BR, d: q < 1.6 ? -3 : -1 }; if (y > 3.4) return { R: NV, d: 0 }; return q < 1.4 ? { R: BR, d: 0 } : q < 2.8 ? -2 : q > 4.4 && q < 5.8 && y > -4 && y < -0.6 ? { R: HX, d: -1 } : q > 6.8 ? 1 : 0; } });
  // the head shield, its two brow horns, the brass visor with four lamps in it, and the jaws
  for (const s of [-1, 1]) c.body({ f: rope([[24, -8, s * 9], [17, -14.4, s * 13], [8, -17, s * 14.4]], [4, 2.6, 0.4]), at: T.at, M: T.M, mid: [16, -13, s * 12], r: 13, R: BR, d: s < 0 ? -1 : 0, lo: 1, th: STUFF.metal, id: 43 });
  c.body({ f: join(2, egg([19, -0.6, 0], [16, 13.4, 16]), egg([31, 0, 0], [11, 10.4, 12.4])), at: T.at, M: T.M, mid: [23, 0, 0], r: 21, R: TL, d: 0, lo: 1, th: STUFF.metal, id: 44, tone: ({ x, y, z }) => (y > 7 ? { R: NV, d: 0 } : y > 5.6 ? { R: BR, d: 0 } : x < 8 + abs(z) * 0.1 ? { R: BR, d: 0 } : x < 9.6 + abs(z) * 0.1 ? -2 : abs(z) < 1.2 && y < -6 ? { R: BR, d: 0 } : 0) });
  const jw = p.jw || 0; for (const s of [-1, 1]) c.body({ f: rope([[36, 6.4, s * 4.4], [42 + jw * 2, 8.6, s * 6], [43, 14.4 - jw, s * 2.6]], [3.2, 2.6, 0.5]), at: T.at, M: T.M, mid: [40, 9.6, s * 4], r: 8, R: IV, d: s < 0 ? -1 : 0, lo: 1, th: STUFF.wet, id: 45 + (s > 0) });
  c.body({ f: egg([31.8, -4.4, 0], [11.6, 6.2, 13.4]), at: T.at, M: T.M, mid: [31.8, -4.4, 0], r: 14, R: BR, d: 0, lo: 1, th: STUFF.metal, id: 47, tone: ({ y }) => (y < -8 ? 0 : { R: NV, d: -3, lo: 0 }) });
  { const ey = p.ey ?? 1; for (const [a, k] of [[-30, 0], [10, 1], [54, 2]]) { const r = ey > 1 ? 2.6 : 2.1, P0 = [31.8 + S(a * G) * 11, -4.4, cos(a * G) * 12.8]; c.body({ f: ball(P0, r), at: T.at, M: T.M, mid: P0, r: r + 1, R: ey > 0 ? AM : BR, d: 0, lo: 1, id: 90 + k, tone: ({ x, y, nz }) => (ey <= 0 ? (abs(y - P0[1]) < 0.7 ? { c: INK } : { R: BR, d: -1 }) : { c: AM[nz > 0.8 ? 5 : y > P0[1] + 0.9 ? 3 : 4] }) }); } }
  if (!p.tb) tail();
  if (!under) for (const i of [3, 0, 2, 1]) leg(i, 1); else { for (const i of [3, 0, 2, 1]) leg(i, -1); for (const i of [3, 0, 2, 1]) leg(i, 1); }
  claw(1);
  if (p.cut) swoosh(c, [X + p.cut[0], -p.cut[1], 40], p.cut[2], p.cut[3], p.cut[4], p.cut[5] || 7, p.cut[6] ? [BR[6], BR[5], BR[4]] : [HX[5], HX[4], HX[3]], true);
  if (p.pool) c.body({ f: egg([0, 0, 0], [17 * p.pool, 1.7, 5]), at: [X + 52 + 8 * p.pool, -1.2, 30], mid: [0, 0, 0], r: 19, R: HX, d: 0, lo: 2, th: STUFF.wet, id: 110 });
  c.bake(); if (process.env.TIP && tip) console.log('tip', process.env.TIP, tip.map(Math.round).join(' '));
  return { lies: p.lies, body: p.body || [X - 43, -Math.min(66, h + 22), 86, Math.min(66, h + 22)], keep: (k) => k === AM[5] || k === AM[4] || k === HX[5] };
};
const ARCH = [148, 116, 90, 60, 26, -10, -64], CL = [[41, 15, 2, 0.32, 17], [47, 34, -12, 0.36]];
const tl = (d = 0) => ARCH.map((a, i) => a + d * (0.3 + i * 0.16)), sp = (dx = 0, k = 1, up = 0) => (i) => [REST[i] * k + dx, up], gait = (t) => (i, s) => { const q = stride(t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5, 6.6, 7, 0.55); return [REST[i] + q[0], -q[1]]; };
const O = (i, s, k = 0) => [[24, 9, -7, -24][i] + k * [9, -8, 8, -9][i], [-44, -51, -50, -42][i] + k * [7, 8, 8, 7][i], 21, 1];
const M = (o, b) => ({ ...b, ...o });
const GATE = { h: 25, x: -3, nod: 5, ey: 1, tl: [172, 150, 118, 78, 32, -18, -66], cl: [[31, 17, -84, 0, 11, 0.9], [37, 19, -80, 0, -5, 0.9]], f: sp(-1, 1.12) }, CROSS = { cl: [[31, 17, -84, 0, 11, 0.9], [37, 19, -80, 0, -5, 0.9]] };
const HELD = { x: 6, h: 32, nod: 5, f: sp(-5), cl: [[45, 25, 0, 0.05, 15], [47, 30, 2, 0.1, -12]], ey: 2, gr: 1 }, OVER = [72, 44, 20, 2, -14, -30, -50];
// up on its spring: feet off the floor, held out for balance; and on its back, all eight of them going
const perch = (sp0, o = {}) => ({ h: sp0 + 17, sp: sp0, nod: -4, ey: 2, cl: [[38, sp0 + 24, -34, 0.6, 24], [42, sp0 + 34, -44, 0.7, -16]], f: (i, s) => [[27, 13, -8, -24][i], [-15, -19, -19, -15][i], 27, 1], jw: 1, ...o });
const over = (k, o = {}) => ({ h: 18, lean: 143, nod: 2, yaw: 20, ey: 2, jw: 1, tl: [176, 168, 160, 190, 206, 188, 174], bk: 16, tf: 0, tb: 1, cl: [[44, 7 + k * 3, 10, 0.5 + k * 0.4, 24], [46, 22 - k * 5, -24, 0.9 - k * 0.4, -14]], f: (i, s) => O(i, s, k * ((i + (s > 0 ? 1 : 0)) % 2 ? 1 : -1)), body: [-46, -46, 92, 46], ...o });
export const TABLE = casts({
  // it stands, and the flask goes a little one way and a little the other
  idle: { loop: true, keys: [[11, {}], [10, { h: 29, tl: tl(3), cl: [[41, 15.6, 0, 0.5, 17], [47, 35, -14, 0.24]] }], [11, { h: 29.6, tl: tl(5), cl: [[41, 16, -1, 0.24, 17], [47, 35.6, -14, 0.5]] }], [10, { h: 29, tl: tl(2), cl: [[41, 15.6, 1, 0.3, 17], [47, 34.6, -13, 0.4]] }]] },
  walk: { loop: true, speed: 1, keys: Array.from({ length: 8 }, (_, i) => [3, { h: 28 + (i % 4 === 1 ? 1 : i % 4 === 3 ? -0.6 : 0), nod: S((i / 8) * TAU) * 1.4, tl: tl(1 + S((i / 8) * TAU + 0.6) * 5), cl: [[41 + S((i / 8) * TAU) * 1.6, 15.6, 0, 0.36, 17], [47 - S((i / 8) * TAU) * 1.6, 34, -12, 0.36]], f: gait(i / 8) }]) },
  // both doors opened wide and drawn back, then shut on him: whoever is between them is kept
  attack: { tell: [1, 'glint', 16, [30, -66, 10, 10]], sfx: { 0: 'hiss', 3: 'swingHeavy', 4: 'clang' }, hit: { 4: [44, -42, 53, 32] }, keys: [[6, { h: 29, x: -3, nod: -4, cl: [[29, 13, 0, 0.6, 26], [38, 40, -28, 0.8]] }], [6, { h: 30, x: -7, nod: -10, ey: 2, jw: 1, tl: tl(-6), cl: [[4, 15, 6, 0.95, 30], [34, 50, -42, 1.1, -18]], f: sp(4) }], [16, { h: 29.6, x: -8, nod: -12, ey: 2, jw: 1.2, tl: tl(-8), cl: [[1, 15, 6, 1.05, 31], [33, 51, -44, 1.2, -18]], f: sp(5) }], [3, { h: 31, x: 2, nod: 3, ey: 2, tl: tl(8), cl: [[43, 24, -4, 0.8, 22], [45, 31, -12, 0.8, -15]], f: sp(-1) }], [5, M({ cl: [[48, 25, 0, 0, 15], [50, 30, 2, 0.02, -12]], tl: tl(12), cut: [40, 26, 44, -34, 26, 6, 1] }, HELD)], [8, { x: 2, cl: [[43, 19, 2, 0.1, 16], [48, 31, -8, 0.14]] }]] },
  // got him. The tail goes back, and thinks about it; and then comes over the top of everything
  sting: { tell: [1, 'glint', 22, [-38, -112, 12, 12]], sfx: { 0: 'grind', 3: 'swing' }, hit: { 5: [62, -46, 21, 22] }, keys: [[8, M({ tl: tl(-6) }, HELD)], [8, M({ tl: [136, 122, 106, 86, 54, 14, -40], gl: 1 }, HELD)], [12, M({ tl: [130, 122, 110, 94, 66, 26, -30], gl: 1 }, HELD)], [2, M({ tl: [112, 84, 58, 34, 14, -4, -40], gl: 1 }, HELD)], [2, M({ tl: [98, 62, 36, 14, 0, -14, -44], gl: 1, cut: [4, 34, 74, -96, -34, 6] }, HELD)], [6, M({ tl: OVER, bk: -30, gl: 1 }, HELD)], [6, M({ tl: OVER.map((a) => a + 4), bk: -30, vn: 0.34 }, HELD)], [7, { x: 3, tl: tl(-14), vn: 0.36, cl: [[42, 18, 0, 0.6, 18], [47, 33, -14, 0.6]] }]] },
  // the tail levelled over its own head like a gun; it shuts one eye to it
  shoot: { tell: [2, 'glint', 22, [52, -100, 12, 12]], sfx: { 0: 'hiss', 4: 'swing' }, keys: [[6, { tl: [140, 106, 76, 46, 18, -4, -24] }], [6, { x: 2, tl: [122, 86, 54, 26, 6, -6, -8], bk: -6, gl: 1 }], [8, { x: 2, h: 29, nod: -4, ey: 2, tl: [116, 80, 48, 22, 4, -4, 0], bk: 0, gl: 1, cl: [[38, 14, 6, 0.1, 20], [42, 26, 2, 0.1]] }], [14, { x: 0, h: 28, nod: -5, ey: 2, tl: [122, 88, 54, 26, 6, -4, 1], bk: 0, gl: 1, cl: [[37, 13.6, 6, 0, 20], [41, 25, 2, 0]] }], [3, { x: 5, h: 31, nod: 2, ey: 2, tl: [108, 70, 40, 16, 2, -4, 0], bk: 0, vn: 0.4, gl: 1, cast: ['venom', 70, 92], cl: [[41, 15, 4, 0.3, 20], [45, 28, 0, 0.3]] }], [5, { x: -1, h: 31, tl: [130, 96, 64, 38, 20, 14, 20], bk: 0, vn: 0.4 }], [7, { tl: tl(6), vn: 0.46 }]] },
  recover: { keys: [[6, { x: 1, h: 30, ey: 2, cl: [[39, 17, 6, 0.8, 20], [44, 32, -4, 0.8]], tl: tl(9), vn: 0.5 }], [10, { h: 31, tl: tl(4), vn: 0.56 }]] },
  // new: the tail goes down under it instead of up, and lifts it off the floor; it tries the spring, twice
  coil: { tell: [2, 'heavy', 30, [44, -96, 12, 12]], sfx: { 0: 'grind', 2: 'grind', 4: 'knock' }, keys: [[7, { h: 26, nod: -8, ey: 2, tl: [214, 250, 300, 350, 10, 0, -20], tb: 1, bk: 10, cl: [[33, 20, -20, 0.5, 22], [38, 34, -34, 0.6]], f: sp(0, 1.1) }], [6, perch(28)], [8, perch(43, { nod: -8 })], [7, perch(33, { nod: -2 })], [8, perch(44, { nod: -8 })], [6, perch(24, { nod: 3, sx: -2, cl: [[36, 34, 8, 0.4, 25], [41, 44, -8, 0.5, -16]] })]] },
  hop: { keys: [[6, perch(54, { nod: -12, cl: [[36, 60, -66, 0.8, 24], [38, 72, -80, 0.8, -16]], f: (i) => [[22, 9, -8, -20][i], [-20, -26, -26, -20][i], 22, 1] })], [6, perch(44, { nod: 0 })], [6, perch(48, { nod: 9, cl: [[42, 78, -50, 1.1, 27], [44, 86, -60, 1.1, -18]], f: (i, s) => [[34, 16, -10, -30][i], [2, 4, 4, 2][i], 30, 1] })]], hit: { 2: [-36, -62, 57, 62] }, dmg: 0.8 },
  squash: { sfx: { 0: 'knock' }, keys: [[4, perch(17, { nod: 4, ey: 2, cl: [[38, 20, 16, 0.3, 27], [44, 30, 8, 0.3, -18]], f: (i) => [[34, 15, -12, -34][i], [-20, -27, -27, -20][i], 28, 1] })], [6, perch(24, { nod: 0 })]] },
  // and the third time it is not under it any more
  topple: { sfx: { 0: 'grind', 2: 'thud' }, keys: [[5, perch(38, { nod: -26, lean: -30, sx: 14, ey: 2 })], [5, { h: 34, lean: 100, nod: -14, yaw: 24, ey: 2, jw: 1, tb: 1, tl: [208, 196, 178, 160, 140, 120, 100], cl: [[36, 44, -60, 1, 22], [30, 58, -80, 1, -14]], f: (i, s) => O(i, s, 0) }], [6, over(0, { h: 14, tl: [166, 172, 160, 192, 204, 188, 174], cl: [[44, 4, 14, 1, 26], [48, 10, -4, 1, -16]] })]] },
  spent: { loop: true, sfx: { 0: 'knock' }, keys: [[6, over(1)], [6, over(0.3, { yaw: 23 })], [6, over(-1, { ey: 0 })], [6, over(-0.3, { yaw: 17 })]] },
  right: { sfx: { 0: 'grind', 2: 'thud' }, keys: [[6, over(0, { nod: -14, h: 24, tl: [186, 178, 158, 184, 200, 184, 172], cl: [[40, 20, -30, 0.4, 22], [40, 40, -50, 0.4, -14]] })], [6, { h: 38, lean: 72, nod: -8, ey: 2, tl: [196, 176, 150, 120, 96, 74, 40], cl: [[36, 40, -50, 0.6, 22], [38, 50, -64, 0.6]], f: (i, s) => O(i, s, 0) }], [6, { h: 26, nod: 4, f: sp(0, 1.14), tl: tl(-14), cl: [[41, 11, 8, 0.6, 20], [46, 24, 0, 0.6]] }], [6, {}]] },
  // new: shut
  guard: { sfx: { 0: 'grind', 1: 'clang' }, keys: [[4, { h: 28, x: -1, tl: [160, 136, 106, 72, 34, -8, -60], cl: [[36, 17, -46, 0.3, 14, 0.8], [41, 24, -50, 0.3, -8, 0.8]] }], [16, GATE], [14, M({ h: 24.4, ey: 0 }, GATE)], [16, M({ h: 25.4 }, GATE)], [5, { h: 29, tl: tl(-8), cl: [[37, 16, -34, 0.5, 15], [43, 26, -38, 0.5]] }]] },
  jolt: { sfx: {}, keys: [[4, M({ x: -9, h: 23.6, nod: -4, ey: 0, f: sp(6, 1.12), cl: [[23, 18, -92, 0, 11, 0.9], [29, 20, -90, 0, -5, 0.9]], tl: [176, 158, 130, 92, 48, 0, -50] }, GATE)], [5, M({ x: -7, h: 24, f: sp(4, 1.12), cl: [[26, 17.4, -86, 0, 11, 0.9], [32, 19.4, -83, 0, -5, 0.9]] }, GATE)], [5, M({ x: -3 }, GATE)]] },
  // struck: up on its hind legs, both doors flung open, the tail straight up like a cat's
  hurt: { sfx: { 0: 'squelch' }, keys: [[4, { x: -8, h: 38, nod: -20, ey: -1, jw: 1.4, tl: [124, 104, 92, 86, 84, 88, 96], bk: 10, vn: 0.6, cl: [[26, 40, -50, 1.3, 26], [22, 66, -90, 1.3, -18]], f: (i, s) => (i < 1 ? [REST[i] + 4, 22] : i < 2 ? [REST[i], 9] : [REST[i] + 7, 0]) }], [5, { x: -5, h: 33, nod: -9, ey: -1, tl: tl(16), cl: [[33, 26, -20, 1, 22], [36, 46, -48, 1, -16]], f: (i) => [REST[i] + 5, i ? 0 : 7] }], [5, { x: -2, h: 30, tl: tl(-6), f: sp(2) }]] },
  jump: { keys: [[4, { h: 24, f: sp(0, 1.12), tl: tl(-10) }], [6, { h: 40, nod: -14, tl: tl(14), cl: [[40, 34, -10, 0.5, 20], [45, 52, -24, 0.5]], f: (i) => [REST[i] * 0.8, [16, 10, 6, 3][i]] }], [6, { h: 40, nod: 6, tl: tl(-8), cl: [[42, 28, 4, 0.6, 21], [47, 44, -8, 0.6]], f: (i) => [REST[i], [3, 7, 9, 12][i]] }]] },
  land: { sfx: { 0: 'thud' }, keys: [[5, { h: 23, f: sp(0, 1.14), tl: tl(-16) }], [6, { h: 29 }]] },
  // it stands up on nothing; its legs go one side after the other; and the tail, which nobody has told, comes down last, forward over its head, and the flask runs out
  death: { sfx: { 0: 'squelch', 2: 'thud', 4: 'grind', 5: 'glass' }, keys: [[6, { x: -7, h: 37, nod: -18, ey: 2, jw: 1.4, tl: [128, 110, 98, 90, 86, 84, 80], bk: 6, cl: [[27, 38, -46, 1.2, 26], [24, 62, -84, 1.2, -18]], f: (i) => (i < 1 ? [REST[i] + 3, 20] : i < 2 ? [REST[i], 8] : [REST[i] + 6, 0]) }], [5, { x: -2, h: 27, nod: 5, lean: 12, ey: -1, jw: 1, tl: [136, 114, 94, 78, 66, 58, 50], bk: 0, cl: [[37, 14, 6, 0.8, 24], [42, 24, 4, 0.8]], f: sp(0, 1.14) }], [6, { x: 0, h: 15, nod: 3, lean: 17, ey: 0, jw: 1, lies: 1, tl: [120, 104, 92, 84, 78, 72, 66], bk: 0, cl: [[42, 9, 8, 0.7, 28], [47, 13, 4, 0.7]], f: (i) => [REST[i] * 1.3, 0, 32] }], [9, { x: 0, h: 14, nod: 3, lean: 18, ey: 0, jw: 1, lies: 1, tl: [104, 94, 88, 86, 84, 80, 74], bk: 0, cl: [[42, 8.6, 8, 0.6, 28], [47, 12, 4, 0.6]], f: (i) => [REST[i] * 1.32, 0, 32] }], [5, { x: 0, h: 14, nod: 3, lean: 18, ey: 0, jw: 1, lies: 1, tl: [92, 66, 44, 26, 8, -14, -40], bk: -20, cl: [[42, 8.6, 8, 0.6, 28], [47, 12, 4, 0.6]], f: (i) => [REST[i] * 1.32, 0, 32] }], [5, { x: 0, h: 13.6, nod: 3, lean: 18, ey: 0, jw: 1, lies: 1, vn: 0.4, tl: [84, 40, 14, -8, -26, -34, -22], bk: 10, cl: [[42, 8.4, 8, 0.6, 28], [47, 12, 4, 0.6]], tz: 24, f: (i) => [REST[i] * 1.33, 0, 32], pool: 0.4 }], [40, { x: 0, h: 13.6, nod: 3, lean: 18, ey: 0, jw: 1, lies: 1, vn: 0.02, tl: [80, 36, 10, -12, -30, -36, -16], bk: 14, cl: [[42, 8.4, 8, 0.5, 28], [47, 12, 4, 0.6]], tz: 24, f: (i) => [REST[i] * 1.33, 0, 32], pool: 1 }]] },
});
// what is laid over the man while it has him: the near pincer, as `sting` holds it; and with the sting in him
const lap = (only) => bakeTable({ ...K, low: 0 }, paint, { t: { keys: [[1, M({ only, tl: OVER, bk: -30, gl: 1 }, HELD)]] } }).clips.t.frames;
const drop = (a) => thing([{}], (c) => { const u = [cos(a), S(a), 0], g = (k) => u.map((v) => v * k); c.body({ f: rope([g(-9), g(-3), g(3)], [0.5, 2.6, 4]), at: [0, 0, 0], mid: g(-3), r: 12, R: HX, d: 0, lo: 2, th: STUFF.wet, id: 1, ramps: RM }); c.body({ f: egg([0, 0, 0], [1.6, 1.2, 1.6]), at: [g(3)[0] + 0.8, g(3)[1] - 1, 4], mid: [0, 0, 0], r: 2.4, R: HX, d: 3, lo: 5, id: 1, ramps: RM }); }, { w: 34, h: 34, low: 17 })[0];
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: only ? {} : { clasp: lap('clasp'), pierce: lap('pierce'), venom: Array.from({ length: 16 }, (_, i) => drop((i * TAU) / 16)) } });
