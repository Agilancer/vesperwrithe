// The Tumble Bramble: a wheel of old canes blown out of a hedge. Four of them, long and bowed, no two alike, thrown round into
// a loose tangle: each runs over the next and past it, and its end stands off as a thin whip. One is still green and has put
// out a shoot. Two more are jammed across the hollow behind, a few pale thorns stand out where they will, three red hips hang on
// two of the canes, and a scrap of dry gold is caught inside.
// It is built once as canes in space and turned: every key is drawn afresh, so the light stays where the light is. When it
// dies the canes come out of each other and fall, each its own length, into a heap: the same canes, thorns and hips.
import { clip } from '../_kit.mjs';
import { Z, canes, blade, stroke, mk, put, sin, cos, PI, RAD, R, lerp, clamp, hypot } from './_plants.mjs';
export const K = { w: 10, h: 20 };
const TAN = Z.root, OLD = Z.boar.slice(0, 5), GRN = Z.stem, HIP = Z.cap, GOLD = Z.spore, THN = [Z.root[1], Z.root[3], Z.quill[4], Z.quill[5]], DUST = [Z.quill[2], Z.quill[3], Z.quill[4]];
// a cane: [ramp, the way its middle lies from the hub (degrees), how far, half its length, half-width, bow, how far it is wound
// over, and where it comes to lie: x, y, degrees from level]. It runs from FOOT (caught under the one before) to 1 (its whip)
const CANE = [[TAN, 260, 7.2, 15.6, 1.9, 6.4, 2.4, -2, -2.4, 2], [GRN, 4, 5.4, 13.6, 1.8, 4.8, 2.4, 4, -6.4, 10], [TAN, 76, 7, 15.2, 1.9, 6.6, 2.4, -4, -5.2, -7], [TAN, 178, 5.2, 14.2, 1.8, 5.2, 2.4, 2, -8.2, 15]], FOOT = -0.8;
const DEEP = [[TAN, 310, 1, 9.4, 1.4, 1, 0.4, 5, -3, -5], [OLD, 58, 2, 9, 1.4, 1, 0.4, -5, -3.4, 8]];
const HIPS = [[0, -0.34], [0, -0.02], [3, 0.12]];   // [cane, how far along it]
const BERRY = mk([1, 1], `
  cee
  cdfe
  bcdd
  .bc.`, { b: HIP[1], c: HIP[2], d: HIP[3], e: HIP[4], f: Z.petal[6] });
// thorns: [cane, how far along it -1..1, length]: ten, uneven, three of them long
const THORN = [[0, -0.52, 5], [0, 0.12, 8], [0, 0.56, 3], [1, -0.34, 3], [1, 0.24, 5], [2, -0.46, 8], [2, 0.06, 3], [2, 0.5, 5], [3, -0.3, 5], [3, 0.3, 8]];
// and shut in a knot they all stand straight out: [degrees, length]
const URCHIN = [[4, 6.4], [30, 6.8], [58, 6], [86, 6.4], [112, 6.8], [140, 6.2], [168, 6.8], [196, 6.2], [222, 6.8], [248, 6.2], [275, 7], [302, 6.2], [331, 6.8]];
const ease = (t) => t * t * (3 - 2 * t);
// p: { spin degrees, sq 0 round .. 1 squat, sx sy (sizes given outright), r how tight, lean px (its top goes back), cx, cy,
//      thorn (how far they stand out), gape (how far the canes have sprung apart), knot 0..1 (drawn in, no hollow left),
//      fall 0..1, streak: [[radius, from, to], ...] }
export function paint(st, p) {
  const sq = p.sq || 0, r = p.r ?? 0.92, sx = p.sx ?? (1 + sq * 0.2) * r, sy = p.sy ?? (1 - sq * 0.36) * r, c = [p.cx || 0, -(p.cy ?? 13.4 - sq * 4.6)], lean = p.lean || 0, s = (p.spin || 0) * RAD, gape = p.gape || 0, kn = p.knot || 0;
  // a place on the wheel (x, y from its hub, unturned), in its own space
  const at = (x, y) => { const X = x * cos(s) - y * sin(s), Y = x * sin(s) + y * cos(s); return [c[0] + X * sx + (lean * Y) / 10, c[1] + Y * sy]; };
  const Q = (a, q) => st.P(at(cos(a * RAD) * q, sin(a * RAD) * q));
  // along cane h at t (-1..1): its place, and `out` px further from the hub. Falling, its middle and its lie go each their way
  const on = (h, t, out = 0, z = 0) => {
    const [, a, d0, l, , bow, , lx, ly, la] = h, k = [...CANE, ...DEEP].indexOf(h), a1 = a + gape * ((k * 37) % 19 - 9) * 1.6, d = (d0 + gape * 2.4) * (1 - kn * 0.56), n = [cos(a1 * RAD), sin(a1 * RAD)], u = [-n[1], n[0]], put2 = (v, o) => { const q = d + bow * (0.5 - v * v) + o + (l > 12 && v > 0.7 ? (v - 0.7) * 10 * (1 - kn) : 0), w = v * l * (1 - kn * 0.42); return at(n[0] * q + u[0] * w, n[1] * q + u[1] * w); };
    const f = ease(clamp((p.fall || 0) * 1.5 - (k % 4) * 0.14)); if (!f) { const w = st.P(put2(t, out)); return [w[0], w[1], z]; }
    const A = put2(-1, 0), B = put2(1, 0), M = put2(0, 0), D = put2(0, 1), g0 = Math.atan2(B[1] - A[1], B[0] - A[0]) / RAD; let g1 = la; while (g1 - g0 > 90) g1 -= 180; while (g1 - g0 < -90) g1 += 180;
    const g = lerp(g0, g1, f) * RAD, U = [cos(g), sin(g)]; let V = [-U[1], U[0]]; if (V[0] * (D[0] - M[0]) + V[1] * (D[1] - M[1]) < 0) V = [-V[0], -V[1]];
    const C = [lerp(M[0], lx, f), lerp(M[1], ly, f) - sin(f * PI) * 3], len = hypot(B[0] - A[0], B[1] - A[1]) / 2 * (1 - f) + l * 0.92 * f, b = bow * (1 - f * 0.6) * (0 - t * t) + out;
    if (f > 0.4 && V[1] > 0) V = [-V[0], -V[1]];   // what stood out under it is crushed; on top they stand
    const w = st.P([C[0] + U[0] * t * len + V[0] * b, Math.min(-0.6, C[1] + U[1] * t * len + V[1] * b)]); return [w[0], w[1], z];
  };
  // (the side of it that is up to the light is a step lighter, and its rings are cut in it)
  const cane = (h) => { const deep = DEEP.includes(h), f0 = deep ? -1 : FOOT, P = Array.from({ length: 17 }, (_, i) => { const t = lerp(f0, 1, i / 16); return on(h, t, 0, t * h[6]); }), o = st.P(c); return { R: h[0], w: (t) => h[4] * (deep ? 1 : t > 0.42 ? lerp(1, 0.28, Math.min(1, (t - 0.42) / 0.4)) : t < 0.1 ? 0.8 : 1), pts: P, mark: (q) => { const a = P[clamp(R(q), 0, 16)], lit = !deep && !p.fall && (a[0] - o[0]) * 0.6 - (a[1] - o[1]) * 0.8 > 5.4; return ((q > 4 && q < 5) || (q > 10.6 && q < 11.4) ? -1 : 0) + (lit ? 1 : 0); } }; };
  // the hollow, brown and not black, and what is lost in it
  if (!p.fall && !(gape > 0.8)) st.part((L) => { const m = Array.from({ length: 24 }, (_, i) => Q(i * 15, 6.4 - kn)); L.poly(m.map(([x, y]) => [R(x), R(y)]), Z.root[kn > 0.5 ? 2 : 1]); });
  st.part((L) => canes(L, DEEP.map(cane), { far: kn > 0.5 ? -9 : 9, lift: kn > 0.5 ? 0 : 1 }));
  if (kn < 0.5) st.part((L) => { const [x, y] = (p.fall > 0.3 ? st.P([lerp(1, -14, p.fall), -1.4]) : Q(222, 3.4)).map(R); L.rect(x, y, 3, 2, GOLD[4]); L.rect(x + 1, y - 1, 2, 1, GOLD[5]); L.px(x + 3, y + 1, GOLD[3]); L.px(x + 2, y, GOLD[5]); });
  if (p.streak) st.part((L) => { for (const [q, a0, a1] of p.streak) { const n = 14, P = Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n) * RAD, w = st.P([c[0] + cos(a) * q * (sx / 0.92) + (lean * sin(a) * q) / 10, c[1] + sin(a) * q * (sy / 0.92)]); return w; }); stroke(L, P, (t) => DUST[t < 0.35 ? 0 : t < 0.7 ? 1 : 2]); } });
  // a thorn: bark at its foot, a pale point (`tip` px of it cream)
  const thorn = (L, V, A, B, T, n, tip = 0) => { stroke(L, [V, B], THN[1]); stroke(L, [A, B], THN[1]); stroke(L, [A, B, T], (f) => THN[tip ? (f * n < n - tip ? 1 : 3) : f * n < n - 2.6 ? 1 : f * n < n - 1.4 ? 2 : 3]); };
  if (kn > 0.5) st.part((L) => { for (const [a, n] of URCHIN) { const l = 7 + n * (p.thorn ?? 1); thorn(L, Q(a - 9, 7), Q(a, 7), Q(a, 7 + n * 0.4), Q(a, l), n); } });
  else st.part((L) => { for (const [k, t, n] of THORN) { const h = CANE[k], w = h[4] - 0.4, l = n * (p.thorn ?? 1); thorn(L, on(h, t - 0.09, w), on(h, t, w), on(h, t + 0.03, w + l * 0.5), on(h, t + 0.09, w + l), l, n > 5 ? 5 : 3); } });
  // the shoot the green one has put out: a thin run and two small leaves
  st.part((L) => { const h = CANE[1], a = on(h, 0.36, 1), b = on(h, 0.5, 3.2), d = on(h, 0.56, 4.2); stroke(L, [a, b, d], GRN[4]); blade(L, [b, on(h, 0.68, 3.6), on(h, 0.82, 3)], 1.3, { R: Z.leaf, base: 4.8, rib: false, split: 0.8 }); blade(L, [d, on(h, 0.5, 5.6), on(h, 0.34, 6)], 1.2, { R: Z.leaf, base: 5.2, rib: false, split: 0.8 }); });
  st.part((L) => canes(L, CANE.map(cane), { far: -9 }));
  st.part((L) => { for (const [k, t] of HIPS) { if (p.fall && k === 3) { const q = st.P([lerp(4, 14, p.fall), -2]), w = on(CANE[3], t, 0.4), f = ease(clamp(p.fall * 1.4)); put(L, BERRY, [lerp(w[0], q[0], f), lerp(w[1], q[1], f)]); } else put(L, BERRY, on(CANE[k], t, 0.4)); } });
  if (p.dirt) st.part((L) => { for (const [x, y, b] of p.dirt) { const q = st.P([x, y]); L.rect(R(q[0]), R(q[1]), b ? 3 : 2, b ? 3 : 2, Z.root[2]); L.rect(R(q[0]) + 1, R(q[1]), b ? 2 : 1, 1, Z.root[4]); } });
  if (p.hit) st.hit(...p.hit);
  return st.done({ body: [c[0] - 10, c[1] - 10, 20, 20] });
}
const N = 14, roll = (st, f) => paint(st, { spin: (360 / N) * f.j });
// it sits down on its canes, all of it drawn back from him, and is let go like a spring
const COIL = [{ sq: 0.45, spin: 4 }, { sq: 0.9, spin: -14, lean: 3, cx: -1 }, { sq: 1, spin: -22, lean: 5, cx: -2, thorn: 1.15 }, { sq: 1.06, spin: -24, lean: 5, cx: -3, thorn: 1.15 }, { sq: 0.5, spin: -8, lean: 1, cx: 1 }];
// in the air: over and over, drawn out along its way
const hop = (st, f) => paint(st, { spin: f.j * 45 + 10, sx: 0.97, sy: 0.88 });
// it comes down on whichever side of it is under it: `land` and `land1` to `land3`, a quarter of a turn apart
const land = (v) => (st, f) => paint(st, [{ sq: 1, spin: 10 + 90 * v }, { sq: 0.5, spin: 22 + 90 * v }, { sq: -0.1, spin: 34 + 90 * v }][f.j]);
// THE SPIN: sunk in its own furrow, going round on the spot and getting nowhere, faster and faster, the earth coming up behind it
const TURN = [0, 10, 24, 42, 64, 92, 124, 160, 200, 242, 286, 330, 376, 422];
const wind = (st, f) => { const k = clamp(f.j / 5), u = (f.j * 1.7) % 5, fly = [0, 1, 2, 3, 4].map((i) => (u + i) % 5); return paint(st, { spin: TURN[f.j], cy: 13.4 - 3.4 * k, cx: -k * 2 + (f.j & 1 ? 0.6 : 0), lean: -3 * k, sx: 0.92 + 0.05 * k, sy: 0.92 - 0.08 * k, thorn: 1 - 0.3 * k, streak: f.j > 2 ? [[14.6, 200 + f.j * 47, 262 + f.j * 47], [14.6, 20 + f.j * 47, 76 + f.j * 47], ...(f.j > 7 ? [[16.4, 110 + f.j * 47, 150 + f.j * 47]] : [])] : null, dirt: f.j > 1 ? fly.map((t, i) => [-10 - t * (2.6 + (i % 3) * 0.9), -2.6 - t * (6.4 - (i % 3) * 1.1) + t * t * 1.25, i % 2 === 0]) : null }); };
// let go: low and flat along the floor
const dash = (st, f) => paint(st, { spin: 108 + f.j * 45, cy: 10.6, sx: 1.02, sy: 0.72, lean: -4, thorn: 0.7, streak: [[15, 150 + f.j * 67.5, 214 + f.j * 67.5], [15, 330 + f.j * 67.5, 394 + f.j * 67.5]], hit: [[-6, -9], [7, -9], 7] });
// it goes over on its side and rocks there like a dropped plate, slower and slower; and gets up
const TOP = [[0.62, 5, 10.4, 108], [0.3, -2, 5.6, 122], [0.46, -4, 7.6, 134], [0.3, 1, 5.6, 144], [0.4, 3, 6.8, 152], [0.3, -1, 5.6, 158], [0.36, -2, 6.2, 162], [0.3, 0, 5.6, 164], [0.42, 3, 7.2, 172], [0.7, 2, 11, 188]];
const topple = (st, f) => { const [sy, lean, cy, spin] = TOP[f.j]; return paint(st, { sy, sx: 1, lean, cy, spin, thorn: 0.9 }); };
// THE KNOT: every cane drawn in, no hollow left, every thorn straight out: a sea urchin. It quivers with the strain, and at the
// last quicker and wider: it is about to spring. (Forty-eight ticks of keys: as long as the guard is.) Then it springs loose
const KD = [3, 4, 6, 6, 6, 6, 7, 2, 2, 2, 2, 2], TW = [0, 0, 0, 1, 0, -1, 0, 2, -2, 2, -2, 2];
const knot = (st, f) => paint(st, f.j ? { knot: 1, r: 0.92 + (f.j & 1 ? 0.03 : 0), spin: [0, -12, -18, -16, -18, -20, -18, -14, -20, -14, -20, -14][f.j], cy: 12.6 + (f.j > 6 ? 0.8 : 0), cx: TW[f.j], thorn: f.j > 6 ? 1.12 : f.j === 1 ? 0.8 : 1 } : { sq: 0.3, r: 0.84, spin: 0, thorn: 1.1 });
const loose = (st, f) => { const j = f.j; return paint(st, [{ r: 1.04, spin: 20, gape: 1, cy: 15, thorn: 0.9 }, { sq: 0.7, spin: 6, gape: 0.8, thorn: 0.8, lean: 3 }, { sq: 0.5, spin: -8, gape: 0.7, thorn: 0.8, lean: -3 }, { sq: 0.66, spin: -2, gape: 0.7, thorn: 0.8, lean: -1 }, { sq: 0.54, spin: 8, gape: 0.6, thorn: 0.8, lean: 3 }, { sq: 0.4, spin: 2, gape: 0.3, thorn: 0.9 }][j]); };
const hurt = (st, f) => paint(st, [{ sx: 0.74, sy: 0.98, cx: -3, spin: -20, gape: 0.6, lean: -4, cy: 13.6 }, { sx: 1.02, sy: 0.82, cx: -2, spin: -34, gape: 0.4, cy: 12 }, { spin: -40, cx: 0 }][f.j]);
const fall = (st, f) => paint(st, { spin: f.j * 45, r: 0.98, gape: 0.5, thorn: 0.9 });
const FALL = [{ sq: 0.8, gape: 0.7 }, { sq: 0.5, gape: 1, fall: 0.16 }, { sq: 0.5, gape: 1, fall: 0.4 }, { sq: 0.5, gape: 1, fall: 0.66 }, { sq: 0.5, gape: 1, fall: 0.86 }, { sq: 0.5, gape: 1, fall: 1 }, { sq: 0.5, gape: 1, fall: 1 }];
const death = (st, f) => paint(st, FALL[f.j]);
export function bakeKind() {
  const c = (n, k, dur, fn, o) => clip(K, n, k, dur, fn, o);
  return { clips: {
    idle: c('idle', N, 4, roll, { loop: true }), attack: c('attack', 5, [4, 5, 6, 5, 3], (st, f) => paint(st, COIL[f.j])), hop: c('hop', 8, 3, hop, { loop: true }), land: c('land', 3, [3, 3, 3], land(0)), land1: c('land1', 3, [3, 3, 3], land(1)), land2: c('land2', 3, [3, 3, 3], land(2)), land3: c('land3', 3, [3, 3, 3], land(3)),
    wind: c('wind', 14, [3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2], wind), dash: c('dash', 8, 2, dash, { loop: true, live: [0, 1, 2, 3, 4, 5, 6, 7] }), topple: c('topple', 10, [4, 5, 6, 6, 6, 7, 7, 14, 5, 4], topple),
    knot: c('knot', 12, KD, knot), loose: c('loose', 6, [5, 8, 9, 8, 8, 6], loose),
    hurt: c('hurt', 3, [3, 3, 3], hurt), fall: c('fall', 8, 2, fall, { loop: true }), death: c('death', 7, [3, 4, 4, 5, 5, 5, 24], death),
  }, shots: {} };
}
