// The Barrow Centipede, remade: a chain of horn-red plates, each lapping the next, with an ochre blade of a leg to either side of every one, a
// flat amber head with two sickles for a bite, and a forked tail. The chain is laid along a line; every plate is turned to lie on it.
import { clay, egg, rope, join, lathe3, STUFF, PAL, bakeTable, S, TAU, lerp, clamp, turn3 } from '../small/_small.mjs';
const { FOES_BEASTS: B } = PAL, PL = B.centi, LG = B.scorp;
export const K = { w: 12, h: 16, back: -90 };
const N = 11, GAP = 5.2;
// p: the line it lies on, from the head back: path(s) -> [x, up, z] for s px behind the head; ph the legs' phase, st their reach; jw 0..1; hd the head's own nod; roll; dead
const along = (path, s) => { const a = path(s), b = path(s + 0.8), d = a.map((v, i) => v - b[i]), l = Math.hypot(...d) || 1; return [a, d.map((v) => v / l)]; };
// a plate: narrow where it slips under the one before it, flared at its hind edge
const hull = lathe3([[-3.2, 1.9], [-1.4, 2.5], [0.4, 3.7], [1.8, 4.5], [2.9, 4.6], [3.1, 3.6]]), plate = (x, y, z) => hull(y * 1.04, -x, z * 0.94);
export const paint = (st, f, p) => {
  const c = clay(st), path = p.path, jw = p.jw || 0, yaw = p.yaw ?? 10;
  for (let i = N - 1; i >= 0; i--) {
    const [q, u] = along(path, i * GAP), at = [q[0], -q[1], q[2] || 0], nod = (Math.atan2(-u[1], u[0]) * 180) / Math.PI, F = turn3([yaw, nod, p.roll || 0]), k = i > N - 5 ? lerp(0.98, 0.72, (i - (N - 5)) / 3) : 1;
    if (i === N - 1) { c.body({ f: join(0.3, egg([1.4, 0, 0], [3, 1.9, 2.4]), ...[-1, 1].map((s) => rope([[-1, 0, s * 1], [-4.4, -0.4 - s * 0.7, s * 2.2], [-8.6, 0.6 - s * 1.5, s * 1.4]], [1.1, 0.9, 0.4]))), at, M: F, mid: [-3, 0, 0], r: 8, R: LG, d: 0, lo: 1, th: STUFF.wet, id: 2 }); continue; }
    if (i > 0) for (const s of [-1, 1]) { const w = (p.ph || 0) + i * 0.9 + (s > 0 ? 0 : Math.PI), lift = p.dead ? 0 : Math.max(0, S(w)) * 2 * (p.st ?? 1), swing = p.dead ? (i & 1 ? 1.6 : -1.6) : Math.cos(w) * 2.4 * (p.st ?? 1); c.body({ f: rope([[0, 1.4, s * 2.8], [swing * 0.4 + 0.4, 3 - lift * 0.4, s * 4.6], p.slack ? [swing * 0.4 - 3.4, 3.4, s * 6.6] : [swing - 2, 6.4 - lift, s * 4.8]], [1, 0.9, 0.5]), at, M: F, k, mid: [0, 3.6, s * 4], r: 5, R: LG, d: p.curl ? (p.curl > 1 ? -2 : -4) : s < 0 ? -3 : -1, lo: s < 0 || p.curl ? 0 : 2, th: STUFF.wet, id: s < 0 ? 1 : 40 + (i % 2), tone: ({ y }) => (y > 5.2 && s > 0 && !p.curl ? 2 : 0) }); }
    if (i > 0) c.body({ f: plate, at, M: F, k, mid: [0, 0, 0], r: 5.4, R: PL, d: 0, lo: 1, th: STUFF.wet, id: 10 + i, ramps: [LG], tone: ({ x, y }) => (x > 1.1 ? -3 : y > 1.9 ? -3 : x < -1.6 && y < -1.8 ? { R: LG, d: 0 } : x < -1.3 && y < 1 ? 0 : -1) });
    else {   // the head: a flat shield, sickles, feelers
      const H = turn3([yaw, nod + (p.hd || 0), p.roll || 0]);
      for (const s of [-1, 1]) { const o = 1 + jw * 2.6; c.body({ f: rope([[5, 0.8, s * 2.2], [8, 1.2 + jw * s * 0.9, s * (2 + o)], [10.8, 1.8 + jw * s * 1.6, s * (0.6 + jw * 1.8)]], [1.35, 1.1, 0.4]), at, M: H, mid: [8, 1, s * 2.4], r: 5.6, R: LG, d: s < 0 ? -1 : 1, lo: 1, th: STUFF.wet, id: s < 0 ? 5 : 50 });
        c.body({ f: rope([[5, -1.6, s * 1.4], [8.6, -4.8 - (p.fl || 0) - s, s * 2.6], [12.6, -5.4 - (p.fl || 0) * 1.6 - s * 1.6, s * 4]], [0.75, 0.6, 0.45]), at, M: H, mid: [9, -3, s * 2.6], r: 7, R: PL, d: s < 0 ? 0 : 1, lo: 2, th: STUFF.wet, id: s < 0 ? 6 : 51 }); }
      const h = c.body({ f: join(0.8, egg([1.4, -0.2, 0], [4.9, 3.2, 4.2]), egg([5, 0.4, 0], [2.4, 2, 2.9])), at, M: H, mid: [2.4, 0, 0], r: 7, R: LG, d: 0, lo: 1, th: STUFF.wet, id: 30, ramps: [PL], tone: ({ x, y }) => (x < -1.4 ? { R: PL, d: 0 } : y > 1.4 ? -1 : 0) });
      c.dot(h, [4.4, -1, 2.8], p.dead ? [[0, 0, LG[0]], [-1, 0, LG[0]]] : [[0, 0, LG[6]], [-1, 0, LG[0]], [0, 1, LG[0]], [-1, 1, LG[0]], [0, -1, LG[1]], [1, 0, LG[0]]], 3); }
  }
  const { box } = c.bake(); return { lies: p.lies, body: p.body || [box[0], Math.min(box[1], -16), box[2], Math.max(16, box[3])], keep: (q) => q === LG[6] };
};
// the lines it lies on. LOW: how high a plate rides over the floor on its legs
const LOW = 6.2, HX = 20, flat = (a = 0, w = 0, x = HX) => (s) => [x - s, LOW + S(s * 0.24 + w) * a, 0];
// a smooth line through a few points, walked by its own length
const line = (...pts) => { const P = [], g = (i) => pts[clamp(i, 0, pts.length - 1)]; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 8; k++) { const t = k / 8, [a, b, d, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; P.push([0, 1].map((n) => 0.5 * (2 * b[n] + (d[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * d[n] - e[n]) * t * t + (3 * b[n] - a[n] - 3 * d[n] + e[n]) * t * t * t))); } P.push(pts[pts.length - 1]); const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return (s) => { let i = 1; while (i < P.length - 1 && L[i] < s) i++; const k = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [lerp(P[i - 1][0], P[i][0], k), Math.max(p0, lerp(P[i - 1][1], P[i][1], k)), 0]; }; }, p0 = LOW - 0.6;
// up off the floor on its hind plates: the head at (hx, hy), the bend of the neck at top
const over = (hx, hy, top) => { const m = clamp((top - LOW) / 24); return line([hx, hy], [hx - 5, lerp(hy, top, 0.8)], [hx - 10, top], [hx - lerp(18, 14.6, m), lerp(top - 1, top - 6, m)], [hx - lerp(26, 17, m), lerp(LOW + 2, LOW + 8, m)], [hx - lerp(33, 23, m), LOW], [hx - 40, LOW], [hx - 90, LOW]); };
// wound on itself, its back outward: from the radius at the head to the radius at the tail, about (cx, cy), the head standing at ph
const wound = (r0, r1, cx, up, ph) => { const f = spiral(r0, r1, cx, 0, ph); let lo = 0; for (let s = 5; s < 53; s += 1.3) lo = Math.min(lo, f(s)[1]); return (s) => { const q = f(s); return [q[0], q[1] - lo + 4.8 + up, q[2]]; }; };
// rolled: ten plates round a long low loop, the head shut in behind them, the tail tucked under
const rolled = (cx, up, ph, a = 12, b = 4.7) => { const P = [], n = 90; let l = 0, q = null; for (let i = 0; i <= n; i++) { const t = ph + (i / n) * TAU * 1.1, v = [cx + Math.cos(t) * a, b + 4.7 + up + S(t) * b]; if (q) l += Math.hypot(v[0] - q[0], v[1] - q[1]); q = v; P.push([l, ...v]); } return (s) => { if (s < 4) return [cx + 2 - s, b + 4.7 + up, -6]; const d = s - 5.2; let i = 1; while (i < n && P[i][0] < d) i++; const k = (d - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return [lerp(P[i - 1][1], P[i][1], k), lerp(P[i - 1][2], P[i][2], k), s > 48 ? -4 : 0]; }; };
const spiral = (r0, r1, cx, cy, ph) => (s) => { const L = (N - 1) * GAP, r = lerp(r0, r1, s / L), a = ph + (L / (r1 - r0)) * Math.log(r / r0); return [cx + Math.cos(a) * r, cy + S(a) * r, (r1 - r0 > 0 ? 1 : -1) * (s / L) * -3]; };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [9, { path: flat(0.4, i * TAU / 4), ph: i * TAU / 4, st: 0.35, fl: S(i * TAU / 4) }]) },
  walk: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [4, { path: flat(0.7, -i * TAU / 6), ph: -i * TAU / 6, st: 1.2, fl: S(i * TAU / 6) * 1.4 }]) },
  // it turns by folding back along itself
  turn: { keys: [[4, { path: line([-6, LOW], [4, LOW + 3], [6, LOW + 9], [-4, LOW + 10], [-16, LOW + 1], [-50, LOW]), ph: 1 }], [4, { path: line([10, LOW], [2, LOW + 6], [-8, LOW + 8], [-14, LOW + 2], [-8, LOW], [40, LOW]), ph: 2 }], [4, { path: flat(1.2, 1, 14), ph: 3 }]] },
  // up on its hind plates, swaying, jaws wide; and down
  attack: { tell: [2, 'glint', 16, [2, -46, 10, 8]], hit: { 6: [8, -22, 30, 22], 7: [14, -16, 26, 16] }, sfx: { 0: 'tick', 6: 'swing' }, keys: [[8, { path: over(20, 14, 18), ph: 0, st: 0.4 }], [8, { path: over(15, 23, 28), ph: 0.6, st: 0.4, jw: 0.3, fl: 1 }], [6, { path: over(12, 27, 33), ph: 1, st: 0.4, jw: 0.8, fl: 2 }], [5, { path: over(10, 29, 34), jw: 1, fl: 2, ph: 1.6, st: 0.4 }], [5, { path: over(11, 28, 34), jw: 1, fl: 2, ph: 2.2, st: 0.4 }], [3, { path: over(19, 28, 31), jw: 1, ph: 2.4 }], [3, { path: over(29, 13, 22), jw: 1, ph: 2.6 }], [4, { path: over(31, 6.4, 14), jw: 0.1, ph: 2.8 }], [12, { path: over(30, 6, 11), jw: 0, ph: 3 }], [6, { path: flat(0.6, 1, 25), ph: 4, st: 0.6 }]] },
  // wound up tight as a watch spring, its head low and still at the outside of it, the coil drawing in; then it is let go
  wind: { tell: [2, 'heavy', 30, [10, -28, 12, 10]], sfx: { 0: 'tick', 2: 'creak', 4: 'creak' }, keys: [[5, { path: over(8, 20, 22), ph: 0, st: 0.4 }], [6, { path: wound(14.6, 7, -4, 0, 0.9), ph: 0.5, st: 0.3, jw: 0.2 }], ...[0, 1, 2, 3].map((i) => [8, { path: wound(12.8 - i * 0.7, 5.2 - i * 0.2, -4 - i * 0.6, (i & 1) * 0.5, 0.72 - i * 0.05), curl: 1, ph: 1 + i, st: 0.2, jw: 0.4 + i * 0.2, fl: -1 }]), [3, { path: line([26, 7], [16, 6.6], [4, 7], [-5, 11], [-9, 19], [-16, 21], [-20, 14], [-15, 9]), jw: 1, ph: 5, st: 0.3, fl: -2 }]] },
  shoot: { loop: true, hit: { 0: [0, -13, 30, 13], 1: [0, -13, 30, 13] }, keys: [[3, { path: (s) => [26 - s * 1.16, 6.4 + S(s * 0.1) * 0.8, 0], jw: 1, ph: 0, st: 0.3, fl: -2 }], [3, { path: (s) => [26 - s * 1.14, 6.4 + S(s * 0.12 + 1) * 1, 0], jw: 0.9, ph: 2, st: 0.3, fl: -2 }]] },
  // it has run its length and lies slack, its plates apart
  slack: { sfx: { 0: 'thud' }, keys: [[5, { path: flat(2.4, 0, 22), jw: 0.6, ph: 1 }], [26, { path: (s) => [21 - s, 4.4 + S(s * 0.26 + 0.6) * 0.5 + (s > 40 ? (s - 40) * 0.1 : 0), 0], hd: 8, slack: 1, jw: 0.5, ph: 1.4, fl: -4.4 }], [7, { path: flat(0.6, 3), ph: 2, st: 0.5 }]] },
  // round itself, the head in the middle and the plates outward
  guard: { sfx: { 0: 'tick' }, keys: [[4, { path: wound(8, 14, -2, 0, 0.4), curl: 1, ph: 0, st: 0.4 }], [14, { path: rolled(-2, 0, 0.5), curl: 2, ph: 0.5, st: 0.2 }], [14, { path: rolled(-2, 0, 0.5, 12.2, 4.4), curl: 2, ph: 1, st: 0.2 }], [4, { path: over(14, 14, 17), ph: 2 }]] },
  jolt: { sfx: {}, keys: [[4, { path: rolled(-6, 0.6, 0.3, 11.2, 6), curl: 2, ph: 0, st: 0.6 }], [5, { path: rolled(-4, 0, 0.5), curl: 2, ph: 1, st: 0.2 }], [5, { path: over(14, 14, 17), ph: 2 }]] },
  hurt: { keys: [[4, { path: over(12, 22, 21), hd: -50, jw: 1, fl: 3, ph: 0, st: 1.4 }], [7, { path: flat(1.4, 2, 17), jw: 0.4, ph: 2 }]] },
  jump: { keys: [[4, { path: flat(1.6, 0, 16), ph: 0 }], [6, { path: (s) => [20 - s * 0.96, 12 - s * 0.16, 0], ph: 1, jw: 0.4 }], [6, { path: (s) => [20 - s * 0.96, 5 + s * 0.12, 0], ph: 2 }]] },
  land: { keys: [[4, { path: flat(2, 1, 22), ph: 0 }], [5, { path: flat(0.8, 2), ph: 1 }]] },
  // it throws itself up, comes down on its back, and curls there with every leg in the air
  death: { sfx: { 3: 'thud' }, keys: [[4, { path: over(8, 28, 29), hd: -40, jw: 1, fl: 3, ph: 0, st: 1.6 }], [6, { path: over(0, 27, 32), hd: -20, jw: 1, fl: 2, ph: 1.4, st: 1.6 }], [4, { path: over(-2, 16, 30), hd: 24, jw: 0.8, fl: 0, ph: 2.6, st: 1.3, roll: 70, dead: 1 }], [5, { lies: 1, path: (s) => [20 - s, 4 + S(s * 0.24) * 1.6, 0], roll: 180, dead: 1, jw: 0.8 }], [40, { lies: 1, path: line([18, 4], [8, 3.6], [-4, 4], [-14, 4.4], [-22, 7], [-24, 13], [-18, 16], [-12, 14]), roll: 180, dead: 1, jw: 0.5 }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
