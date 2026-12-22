// What the two apes share: masses cut in planes under the engine's one lamp, a limb's two bones with their muscle, the bladed
// hand, the ape's foot, the skull and jaw. Every shape is given corner by corner in its own bone's space and drawn anew for
// every pose, so a plane is always lit for where it is now. x forward, y down, the floor at y = 0.
import { Pad, C, INK, clamp, lerp, part, bone2, LIGHT } from './_pad.mjs'; import * as PAL from '../../../palette.mjs';
export { Pad, C, INK, clamp, lerp, part, bone2, PAL };
export const W = 260, H = 210, OX = 116, OY = 180, STEEL = PAL.FOES_GARRISON.steel, pad = (z = 1) => Object.assign(new Pad(W, H, OX, OY, z), { strict: true });
export const up = (f, A) => A.map(([x, h]) => f(x, -h)), dim = (R, n = 1) => R.map((_, i) => R[Math.max(0, i - n)]);
// a bone's own frame from a to b: s along it, t across it, + on the side given
export const bone = (a, b, side = 1) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], v = [-u[1] * side, u[0] * side], f = (s, t) => [a[0] + u[0] * s + v[0] * t, a[1] + u[1] * s + v[1] * t]; f.l = l; f.u = u; f.v = v; f.all = (P) => P.map((p) => f(...p)); return f; };
// a mass: flat on top, bevelled at the rim; each stretch of rim is one plane. o: i its flat's tone, b the bevel's width, open: rims (by number) that run
// on into the next mass, tooth [length, depth]: planes that meet in tufts, hi lo: tones it may not pass, line, lee
export function mass(D, P, R, o = {}) {
  const n = P.length, { i = 3, b = 4, open = [], tooth, hi = R.length - 1, lo = 1, rim = 1 } = o, l2 = Math.hypot(LIGHT[0], LIGHT[1]); let ar = 0; for (let k = 0; k < n; k++) { const p = P[k], q = P[(k + 1) % n]; ar += p[0] * q[1] - q[0] * p[1]; } const w = ar > 0 ? 1 : -1;
  const E = P.map((a, k) => { const c = P[(k + 1) % n], dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1; return { a, dx, dy, l, g: (dy * w * LIGHT[0] - dx * w * LIGHT[1]) / l / l2, open: open.includes(k) }; }), xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
  return D.lay([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], (x, y) => {
    let c = false; for (let k = 0, j = n - 1; k < n; j = k++) { const p = P[k], q = P[j]; if (p[1] > y !== q[1] > y && x < ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1]) + p[0]) c = !c; } if (!c) return 0;
    let m = 1e9, g = 0, t = 0, edge = 0; for (const e of E) { if (e.open) continue; const u = clamp(((x - e.a[0]) * e.dx + (y - e.a[1]) * e.dy) / (e.l * e.l)), d = Math.hypot(x - e.a[0] - e.dx * u, y - e.a[1] - e.dy * u); if (d < m - 0.01) { m = d; g = e.g; t = u * e.l; edge = e; } }
    let k = i; const d = tooth ? m + tooth[1] * ((((t / tooth[0]) % 1) + 1) % 1) - tooth[1] / 2 : m; if (d < b * (g > 0 ? 1 : 1.25)) k += g > 0.62 ? 1 : g > 0 ? 0 : g > -0.55 ? -1 : -2; if (rim && m < 1.05 / D.z) k += g > 0.62 ? 1 : g < -0.5 ? -1 : 0;
    return R[clamp(k, lo, hi)]; }, { line: INK, ...o });
}
// an edge from a to b that ends in n tufts, each lying along the way from a to b and standing out by `out` (to the left of that way)
export const shag = (a, b, n, out, k = 0.86) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = dy / l, ny = -dx / l, O = [a]; for (let i = 0; i < n; i++) { const e = out * (i % 2 ? 0.75 : 1), t = (i + k) / n, q = (i + 1) / n; O.push([a[0] + dx * (t + 0.12 / n) + nx * e, a[1] + dy * (t + 0.12 / n) + ny * e]); if (i < n - 1) O.push([a[0] + dx * (q - 0.12 / n), a[1] + dy * (q - 0.12 / n)]); } O.push(b); return O; };
// a plane of one tone laid on what is there
export const plane = (D, P, c, o = {}) => D.poly(P, c, { on: 1, ...o });
// a knife for a finger: from the knuckle a, along deg (0 forward, 90 up), l long, w wide at its broadest, bowed by `bow`; its edge is the side that takes the light
export function knife(D, a, deg, l, w, bow, R, o = {}) {
  const c = Math.cos(deg * Math.PI / 180), s = -Math.sin(deg * Math.PI / 180), q = (x, y) => [a[0] + c * x - s * y, a[1] + s * x + c * y], mid = (t) => -bow * Math.sin(t * Math.PI * 0.86), A = [], B = [];
  for (const [t, k] of [[0, 0.7], [0.12, 0.92], [0.4, 1], [0.66, 0.86], [0.84, 0.52]]) { A.push(q(t * l, mid(t) - (w * k) / 2)); B.unshift(q(t * l, mid(t) + (w * k) / 2)); }
  const sg = -s * LIGHT[0] + c * LIGHT[1] > 0 ? 1 : -1;   // which side takes the light
  return D.poly([...A, q(l, mid(1) + bow * 0.2), ...B], ({ x, y }) => { const dx = x - a[0], dy = y - a[1], u = (dx * c + dy * s) / l, v = (-dx * s + dy * c - mid(clamp(u))) * sg; if (o.hot && u > o.hot) return o.H[u > o.hot + 0.3 ? (v > 0 ? 5 : 4) : u > o.hot + 0.13 ? (v > 0 ? 4 : 3) : v > 0 ? 3 : 2]; return R[v > w * 0.16 ? (u > 0.12 && u < 0.8 ? 6 : 5) : v > -w * 0.22 ? 4 : 2]; }, { line: INK, keep: 1 });
}
// the hand: a heavy fist, a plate over the knuckles, four knives. q the wrist, deg the way the knives point. fan: how far they spread
export function hand(D, q, deg, o) {
  const { skin: K, plate: M, trim: T, far = 0, fan = 7, L = [24, 29, 28, 22], side = 1, k: z = 1 } = o, S = far ? dim(STEEL, 1) : STEEL, c = Math.cos(deg * Math.PI / 180), s = -Math.sin(deg * Math.PI / 180), f = (x, y) => [q[0] + (c * x - s * y * side) * z, q[1] + (s * x + c * y * side) * z];
  for (const k of [0, 3, 1, 2]) { const a = f(8, [-6, -2, 2, 5.8][k]); let g = deg - side * (k - 1.5) * fan; if (o.floor) { const low = Math.asin(clamp((-a[1] - 2.6 + k * 0.5) / L[k], -1, 1)) * 180 / Math.PI; g = Math.max(g, -low); } knife(D, a, g, L[k], 4.1 + (z - 1) * 2, 1.6 * side * (k < 2 ? 1 : 0.4), S, o); }
  mass(D, [[-4, -5], [1, -7.6], [7, -8], [9, -4], [9, 5], [6, 8], [0, 7.6], [-4, 5]].map((p) => f(...p)), K, { i: far ? 2 : 3, b: 3 });                       // the back of the fist
  if (!far) for (const y of [-3.6, 0, 3.6]) D.line([f(3.4, y), f(7, y)], K[1], { on: 1 });
  mass(D, [[6, -8.6], [9.4, -8], [11, -3], [11, 4.4], [9.4, 8.4], [6, 8.8], [7.4, 4], [7.4, -4]].map((p) => f(...p)), M, { i: far ? 2 : 3, b: 2 });               // the bar across the knuckles
  mass(D, [[-2, 5], [3, 4.4], [8, 6.6], [9.4, 9.4], [6, 10.6], [0, 9]].map((p) => f(...p)), K, { i: far ? 2 : 3, b: 2 });                                      // the thumb, folded under
  if (T) D.line([f(7, -6.4), f(7.2, 6.6)], T, { on: 1 });
}
// a foot, flat on the floor or lifted: a the ankle; toe: how far the fore part drops or lifts (deg). A long heel, a broad instep, three toes and the great toe set apart
export function foot(D, a, toe, K, far, nail) {
  const f = part([0, -8], a, toe), i = far ? 2 : 3;
  mass(D, up(f, [[-7.4, 0], [-8, 3.4], [-5, 7.6], [-4, 11], [4, 11], [8, 7], [13, 5], [13, 0]]), K, { i, b: 3 });
  for (const [x, w, h] of [[16.4, 4.6, 4.2], [12.6, 5, 5], [8.2, 5.4, 5.6]]) { mass(D, up(f, [[x - w + 1, 0], [x - w + 0.6, h - 1.4], [x - w + 2.4, h], [x + 0.6, h - 0.4], [x + 2, 1.8], [x + 2, 0]]), K, { i, b: 1.6, lo: far ? 0 : 1 }); if (nail) { const q = f(x + 0.4, -1.6); D.set([' n', 'nn'], { n: nail }, q[0] - 1, q[1] - 1); } }
}
// two bones to where the hand or the foot is put; what is out of reach is brought in
export const reach = (a, b, l1, l2, side) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), m = l1 + l2 - 0.3, e = d > m ? [a[0] + ((b[0] - a[0]) * m) / d, a[1] + ((b[1] - a[1]) * m) / d] : b; return { a, m: bone2(a, e, l1, l2, side), b: e }; };
// a chain along P: links pitch px apart, one flat to the eye, the next on its edge; R four tones and up, dark to light. every: the last link is broken open
export function chain(D, P, R, o = {}) {
  const Z = D.z, { pitch = 5 / Z, r = 3.7 / Z, broken } = o, S = []; let L = 0; const at = (d) => { let k = 0; for (; k < P.length - 2 && d > len[k]; k++) d -= len[k]; const t = d / len[k], a = P[k], b = P[k + 1]; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), Math.atan2(b[1] - a[1], b[0] - a[0])]; }, len = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1]) || 0.01); L = len.reduce((a, b) => a + b, 0);
  const n = Math.max(1, Math.round(L / pitch)); for (let i = 0; i <= n; i++) S.push([...at((L * i) / n * 0.999), i]);
  const link = ([x0, y0, th, i]) => { const c = Math.cos(th), s = Math.sin(th), flat = (i + (o.odd || 0)) % 2 === 0, a = flat ? r : r - 0.2 / Z, b = (flat ? 2.7 : 1.15) / Z, last = broken && i === n;
    D.lay([x0 - 5, y0 - 5, x0 + 5, y0 + 5], (x, y) => { const dx = x - x0, dy = y - y0, u = dx * c + dy * s, v = -dx * s + dy * c, q = Math.hypot(Math.max(0, Math.abs(u) - (a - b)), v) - b; if (q > 0) return 0; if (flat && q < -1.55 / Z) return o.hole ?? INK; if (last && u > 0.6 / Z && v < 0) return 0; const g = (dx * LIGHT[0] + dy * LIGHT[1]) * Z / 3; return R[flat ? (g > 0.45 ? 5 : g > -0.1 ? 4 : g > -0.5 ? 3 : 2) : v * (c > 0 ? 1 : -1) < 0.1 ? 4 : 2]; }, { line: INK, keep: 1 }); };
  for (const q of S) if ((q[3] + (o.odd || 0)) % 2 === 0) link(q); for (const q of S) if ((q[3] + (o.odd || 0)) % 2) link(q); return S[n];
}
// locks of hair laid like shingles: [x, y, deg, length, width, bow] each, from its root along deg (0 forward, 90 up), a lit half and a shaded half, a dark lip under it
export function locks(D, A, hi, lo, lip, o = {}) {
  for (const [x, y, deg, l, w, bow = 0] of A) { const c = Math.cos(deg * Math.PI / 180), s = -Math.sin(deg * Math.PI / 180), g = (t, v) => { const b = bow * t * t; return [x + c * t * l - s * (v + b), y + s * t * l + c * (v + b)]; }, sg = -s * 0.48 - c * 0.62 > 0 ? 1 : -1;
    const P = [g(-0.06, -w * 0.3), g(0.22, -w / 2), g(0.62, -w * 0.4), g(1, 0), g(0.62, w * 0.4), g(0.22, w / 2), g(-0.06, w * 0.3)]; if (lip) D.poly(P.map(([a, b]) => [a - 0.7, b + 1.1]), lip, { on: 1, ...o }); D.poly(P, ({ x: X, y: Y }) => { const u = clamp(((X - x) * c + (Y - y) * s) / l), v = -(X - x) * s + (Y - y) * c - bow * u * u; return v * sg > -w * 0.06 ? hi : lo; }, { on: 1, ...o }); }
}
// a fire of many tongues that burn as one: [x, y, deg, length, width, bend] each; the whole of it a dull red, then orange, then yellow, white-gold at the roots
export function fire(D, A, R, o = {}) {
  const T = (k, kw, c, m = 0) => { for (const [x, y, deg, l, w, bend] of A) { if (l * k < 3 || w * kw < 0.7) continue; const a = deg * Math.PI / 180, cx = Math.cos(a), cy = -Math.sin(a), g = (t, v) => [x + cx * t * l * k - cy * v, y + cy * t * l * k + cx * v]; D.tube([g(m, 0), g(0.3, bend * 0.55 * k), g(0.64, bend * 0.2 * k), g(1, -bend * k)], (t) => Math.max(0.4, w * kw * 0.5 * (t < 0.25 ? 0.8 + t * 0.8 : Math.pow(1 - (t - 0.25) / 0.75, 0.85))), () => c, { keep: 1, ...o, ...(c === R[1] ? { line: o.line ?? INK } : {}) }); } };
  T(1, 1, R[1]); T(0.8, 0.72, R[2]); T(0.58, 0.5, R[3]); T(0.36, 0.34, R[4]);
}
// a stone torn out of the vault: broken flat faces, the lit ones uppermost whichever way it has turned. q its middle, a its turn
export function boulder(D, q, a, R) { const f = part([0, 0], q, a), P = [[-10, -2], [-7, -8], [0, -10], [7, -7], [10, -1], [7, 6], [1, 9], [-8, 6]].map((p) => f(...p)); mass(D, P, R, { i: 4, b: 3, hi: 7 }); D.poly([[-6, -5], [0, -8], [6, -5], [1, -1], [-5, 0]].map((p) => f(...p)), R[5], { on: 1 }); D.line([f(-5, 0), f(1, -1), f(3, 6)], R[2], { on: 1 }); D.line([f(1, -1), f(6, -5)], R[3], { on: 1 }); }
// what both apes' joints give the clips, in pixels: where the chain or the fire holds, what it lies on, the tips of the knives, the shoulders
export const px = (Z, p) => [p[0] * Z, p[1] * Z], tipOf = (q, deg, l) => [q[0] + Math.cos(deg * Math.PI / 180) * l, q[1] - Math.sin(deg * Math.PI / 180) * l];
