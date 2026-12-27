// The salvage men's landing (aqueduct.mjs, aqueduct_2w; the fight in it is src/bosses/diver.js). The river took the lower town, and seven bells with it. Six of them are up, hung in the six small
// arches over the hall, each with its ticket; the seventh arch has a wheel in it and no bell. Under the wheel stand the shear legs the diver goes down from. The three men who let him down are at the
// windlass yet: they were told not to stop until he pulled the rope. His other suits are hung up to dry, one in each size, over a bench of helmets, and there is somebody in one of the helmets. The
// slate has them all down on it. What he goes down to is seen through the middle arch: roofs, and one steeple. K is a Town, in room px, f the floor a thing stands on. Nothing here bears the V.
import { E, F, A, hash, clamp, vnoise, lerp, quad } from '../mason.mjs';
import { SUIT, COP, RED, PINK, GOLD, num } from '../bosses/_diver.mjs';
import { V, stage, frameOf, ell, cone } from '../bosses/_solid.mjs';
import { Img } from '../px.mjs';
import { PHOBOS } from '../palette.mjs';
import { GREENED, BRONZE, bolt } from './waterwork.mjs';
import { IRO, WAL, WALP, WALD, mod } from './fabric.mjs';
// (what stands behind the fight is wet wood by moonlight, two steps under him and cooler: his canvas is the only warm brown on the floor)
const TIM = { ...WALD, R: [...E.bark], b: 2.6, amp: 1.6, rim: undefined }, TIMP = { ...WALP, R: [...E.bark], b: 3.1, amp: 1.6, rim: undefined };
const { sin, cos, abs, max, min, floor, round, sqrt, hypot, PI } = Math, INK = '#140d1f', st = { sq: 1, wob: 0, rough: 0 }, rd = { wob: 0, rough: 0 };
const ROPE = { R: [...PHOBOS.rope], b: 2.6, amp: 2.6, tex: 'none' }, BONE = { R: A.linen, b: 2.4, amp: 3, tex: 'none' }, flat = (a, b) => [a, b];
export const stamp = (K, x, y, rows, of, flip) => K.after.push((I) => rows.forEach((row, j) => { for (let a = 0; a < row.length; a++) if (of[row[a]]) I.px(round(x) + (flip ? row.length - 1 - a : a), round(y) + j, of[row[a]]); }));

// ---------------------------------------------------------------- the bells
// one, by its crown (x, y): w at the lip, h from crown to lip. Cast thick, gone green, weed still on it
export function bell(K, x, y, w, h, o = {}) {
  const z = o.z ?? 0, hw = w / 2, W = (v) => (v < 0.12 ? hw * 0.62 * sqrt(clamp(v / 0.12)) : v < 0.78 ? hw * lerp(0.62, 0.74, (v - 0.12) / 0.66) : hw * lerp(0.74, 1, ((v - 0.78) / 0.22) ** 0.8)), V = (b) => (b + 0.5 - y) / h;
  K.slab(quad(x - 3, y - 5, 6, 6), IRO, { z: z + 4, bev: 1.6 });
  K.field([x - hw, y, x + hw, y + h], (a, b) => abs(a + 0.5 - x) < W(V(b)), (a, b) => z + 9 * sqrt(max(0, 1 - ((a + 0.5 - x) / W(V(b))) ** 2)) + (V(b) > 0.84 ? 1.5 : 0), { ...GREENED, over: undefined, b: o.b ?? 2.6 }, { t: (a, b) => { const v = V(b); return (abs(v - 0.2) < 0.5 / h ? -1.6 : abs(v - 0.27) < 0.5 / h ? 1.2 : abs(v - 0.74) < 0.5 / h ? -1.4 : v > 0.94 ? 1 : 0) + (vnoise(a / 5, b / 9, o.seed ?? x) - 0.5) * 1.5; } });
  if (o.ticket !== 0) { const s = o.side ?? 1, X = round(x + s * (hw - 2)), Y = round(y + h); K.after.push((I) => { for (let j = 0; j < 4; j++) I.px(X, Y + j, ROPE.R[3]); for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { const e = !i || !j || i === 5 || j === 6; I.px(X - 2 + i, Y + 4 + j, e ? INK : j === 3 && i > 1 && i < 4 ? E.wood[1] : A.linen[2]); } }); }
}
// ---------------------------------------------------------------- what he goes down from
// two great timbers crossed under the vault and lashed, a third behind them, a rung or two up one of them; the wheel hung in the crutch of them. y the wheel's middle
export function shears(K, x, f, y, o = {}) {
  const w = o.w ?? 78, T = y - 34, z = 22; K.timber(x + 6, f, x - 1, T - 2, 9, { ...TIM, b: 1.7 }, { ...st, z: z - 12 });
  for (const s of [1, -1]) { K.timber(x + s * w, f, x - s * 10, T - 9, 11, s < 0 ? TIMP : TIM, { sq: 1, z: z + (s < 0 ? 4 : 0), wob: 0.6, rough: 0.04 }); K.slab([[x + s * w - 11, f], [x + s * w + 11, f], [x + s * w + 8, f - 9], [x + s * w - 8, f - 9]], IRO, { z: z + 8, bev: 2 }); bolt(K, x + s * w, f - 5, z + 12, 2, BRONZE); }
  const at = (b) => lerp(x - w, x + 7, (f - b) / (f - T)); for (let i = 0; i < 9; i++) { const b = f - 34 - i * 17; K.timber(at(b) - 9, b, at(b) + 9, b - 2, 3, TIM, { ...rd, z: z + 9 }); }
  K.timber(lerp(x - w, x + 7, 0.42), lerp(f, T, 0.42), lerp(x + w, x - 7, 0.42), lerp(f, T, 0.42), 6, TIM, { ...st, z: z + 1 });
  for (let i = 0; i < 5; i++) for (const q of [-1, 1]) K.timber(x - 9 - i * 0.3, T + 14 + i * 3 - q * 3, x + 9 + i * 0.3, T + 14 + i * 3 + q * 3, 2.8, ROPE, { ...rd, z: z + 11 + q });
  // the wheel in its cheeks: grooved, five spokes, the bright of his rope on the rim
  for (const q of [-1, 1]) K.timber(x + q * 3, T + 24, x + q * 3, y - 10, 2.6, ROPE, { ...rd, z: z + 8 }); K.field([x - 18, y - 18, x + 18, y + 18], (a, b) => { const d = hypot(a + 0.5 - x, b + 0.5 - y), t = mod(Math.atan2(b + 0.5 - y, a + 0.5 - x) + 0.3, PI / 2.5); return d < 17 && (d > 10.5 || d < 5 || abs(t - PI / 5) < 0.3); }, (a, b) => { const d = hypot(a + 0.5 - x, b + 0.5 - y); return z + 12 - (d > 13 && d < 15.4 ? 2.6 : 0) + (d < 5 ? 2 : 0); }, { ...BRONZE, over: undefined, b: 3.4 }, { t: (a, b) => { const d = hypot(a + 0.5 - x, b + 0.5 - y); return d > 13.4 && d < 15 ? -1.8 : d > 15 ? 0.8 : 0; } });
  K.slab([[x - 4, y - 21], [x + 4, y - 21], [x + 5, y + 2], [x, y + 8], [x - 5, y + 2]], TIMP, { z: z + 20, bev: 2, h: 3 }); bolt(K, x, y, z + 24, 2.8, IRO);
}
// a line hung between two places, laid of strands: it is seen against whatever it crosses
export const line = (K, x0, y0, x1, y1, sag, o = {}) => K.after.push((I) => { const n = round(max(abs(x1 - x0), abs(y1 - y0))), R = o.R || ROPE.R, P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push([round(lerp(x0, x1, u)), round(lerp(y0, y1, u) + sag * 4 * u * (1 - u)), i]); } for (const [x, y] of P) for (const [p, q] of [[-1, 0], [2, 0], [0, -1], [1, -1], [0, 1], [1, 1]]) I.px(x + p, y + q, INK); for (const [x, y, i] of P) { I.px(x, y, R[i % 5 < 2 ? 3 : 4]); I.px(x + 1, y, R[2]); } });

// ---------------------------------------------------------------- the men at the windlass
// a dead man, dressed: his bones, a striped jersey gone at the ribs and the elbows, breeches, a knitted cap. J: his joints, [ahead, up, toward the eye]; J.tilt, J.turn his head; d which way he faces
const Q5 = [0.2, 0.42, 0.64, 0.86];
function man(J, o = {}) {
  const dim = o.dim ?? 0.26, Pic = stage(112, 84, 56, 76), G = [], at = (p) => [p[0], -p[1], p[2] || 0], add = (name, solids, mat0, q = {}, mat = (a, b, c) => { const m = mat0(a, b, c); return m.fix ? m : { ...m, v: m.v - dim }; }) => G.push({ name, solids, mat, eps: 0.35, ao: 0.42, cast: 0.18, ...q }), bone = (dv = 0) => (q, n, v) => ({ R: A.linen, v: v - 0.08 + dv, cuts: Q5 }), cloth = (R, dv = 0) => (q, n, v) => ({ R, v: v - 0.12 + dv, cuts: Q5 });
  const hip = at(J.hip), sh = at(J.sh), up = V.unit(V.sub(sh, hip)), z = [0, 0, 1], fr = (() => { const F = V.unit(V.cross(z, up)); const f2 = F[0] < 0 ? V.mul(F, -1) : F; return { o: hip, F: f2, U: up, N: z }; })(), L = V.len(V.sub(sh, hip)), P = (f, u, r) => V.add(V.add(V.add(hip, fr.F, f), up, u), z, r), JER = o.jer || F.slate, BR = E.wood;
  // the jersey: hoops round it; where it has gone at the side, his ribs
  add('body', [ell(P(0, 2, 0), [7, 5.4, 7.4], fr, 4), ell(P(0.6, L * 0.62, 0), [7.4, L * 0.42, 8.2], fr, 5), cone(P(-0.4, L * 0.98, -6.6), P(-0.4, L * 0.98, 6.6), 3.6, 3.6, 4)], (q, n, v) => { const d = V.sub(q, hip), u = V.dot(d, up), a = V.dot(d, fr.F); const hole = q[2] > 2 && hypot((a + 0.6) / 3.8, (u - L * 0.56) / 5) < 1; if (hole) return mod(u, 3.2) < 1.9 ? { R: A.linen, v: v, cuts: Q5 } : { R: E.wood, i: 0, fix: 1, v }; return mod(u + 40.4, 6.4) < 2.6 ? { R: A.linen, v: v - 0.22, cuts: Q5 } : { R: JER, v: v - 0.14, cuts: Q5 }; }, { ao: 0.3 });
  for (const [id, s] of [['F', -1], ['N', 1]]) {
    const h = P(0, 0.5, s * 3.6), k = at(J['k' + id]), t = at(J['f' + id]); add('leg' + id, [cone(h, k, 5.2, 4, 3), cone(k, V.mix(k, t, 0.4), 4, 4.2, 2)], cloth(BR, s > 0 ? 0.08 : -0.08)); add('shin' + id, [cone(k, t, 1.5, 1.4, 0)], bone(s > 0 ? 0.02 : -0.16)); const ft = frameOf(t, 0, J.toe ? -60 : 0); add('shoe' + id, [ell(ft.at(3, 0.6, 0), [6, 2.8, 3], ft, 2), ell(ft.at(-0.6, 1.6, 0), [3, 3.4, 2.8], ft, 2)], cloth(E.iron, s > 0 ? 0.04 : -0.1));
    const S = P(0, L * 0.98, s * 7.4), e = at(J['e' + id]), w = at(J['h' + id]); add('arm' + id, [cone(S, e, 3.7, 3, 2)], (q, n, v) => { const u = V.len(V.sub(q, S)); return { R: mod(u + 1, 6.4) < 2.6 ? A.linen : JER, v: v - 0.12 + (s > 0 ? 0.04 : -0.14), cuts: Q5 }; }); const D = V.unit(V.sub(w, e)), n1 = V.unit([-D[1], D[0], 0]); add('fore' + id, [cone(e, w, 1.5, 1.1, 0), cone(V.add(e, n1, 1.6), V.add(w, n1, 1.2), 1, 1, 0)], bone(s > 0 ? 0.08 : -0.16)); add('hand' + id, [ell(w, [2, 2, 2.4], frameOf(w, 0, 0), 0), ...[-1, 0, 1].map((i) => cone(w, V.add(V.add(w, D, 3.6), [n1[0] * i * 1.7 + (J.grip ? 1 : 0), n1[1] * i * 1.7 + (J.grip ? 2 : 0), 0]), 0.95, 0.75, 0))], bone(s > 0 ? 0.12 : -0.16), { eps: 0.3 });
  }
  const c = at(J.head), H = frameOf(c, 26, J.tilt || 0), socket = (a, b, q) => { const p = H.inv(q); return hypot(p[0] - a, p[1] - b) ; }; add('neck', [cone(P(0, L, 0), c, 1.9, 1.9, 0)], bone(-0.1));
  add('skull', [ell(H.at(0, 1, 0), [6.2, 5.9, 5.4], H, 0), ell(H.at(3.4, -3, 0), [3.2, 3.2, 3.6], H, 3), ell(H.at(3.2, -6.4 - (J.jaw || 0), 0), [2.9, 1.6, 3], H, 0.4)], (q, n, v) => { const p = H.inv(q); if (p[0] > 1.5 && hypot(p[1] + 0.4, abs(p[2]) - 2.4) < 1.75) return { R: E.wood, i: 0, fix: 1, v }; if (p[0] > 5 && hypot(p[1] + 3, p[2]) < 0.9) return { R: E.wood, i: 0, fix: 1, v }; if (p[0] > 3.6 && p[1] < -4.4 && p[1] > -5.4 && !J.jaw) return { R: E.wood, i: 1, fix: 1, v }; return { R: A.linen, v: v - 0.02, cuts: Q5 }; }, { eps: 0.3 });
  if (!o.bald) add('cap', [ell(H.at(-0.9, 3.2 + (J.pull ? -1.4 : 0), 0), [7, 5.6, 6.3], H, 2), ell(H.at(-6.4, 6.4, 0), [2.2, 2.2, 2.2], H, 2)], (q, n, v) => { const p = H.inv(q); return { R: RED, v: v + (p[1] < (J.pull ? 1 : 2.4) ? -0.5 : -0.34), cuts: Q5 }; }, { keep: (x, y, zz) => { const p = H.inv([x, y, zz]); return p[1] > (J.pull ? -1.2 : 0.8) - p[0] * 0.06; } });
  const L2 = new Img(112, 84), Q = new Pic().cast(G).shade().tidy(2).seams(1.5); Q.bake(L2); L2.outline(num(INK)); return L2;
}
export const deadman = (K, x, f, J, o = {}) => { const I0 = man(J, o); K.after.push((I) => { const d = o.d ?? 1; for (let y = 0; y < I0.h; y++) for (let X = 0; X < I0.w; X++) { const c = I0.d[y * I0.w + X]; if (!c) continue; const a = d > 0 ? x - 56 + X : x + 55 - X, b = f - 76 + y; if (b < f && a >= 0 && b >= 0 && a < I.w && b < I.h) I.d[b * I.w + a] = c; } }); };
// the windlass: two cheeks, a barrel with his rope on it, a crank at each end; and them. One has gone to sleep on the handle, one has let his own go slack and is listening, one is sat at the pump with his cap down
export function crew(K, x, f) {
  const y = f - 33, w = 58, z = 10; for (const s of [-1, 1]) { K.slab([[x + s * w / 2 - 10, f], [x + s * w / 2 + 10, f], [x + s * w / 2 + 5, y - 13], [x + s * w / 2 - 5, y - 13]], TIM, { z: z + 8, bev: 2.4, h: 4, uv: (a, b) => [b, a] }); K.slab(quad(x + s * w / 2 - 14, f - 6, 28, 6), TIMP, { z: z + 12, bev: 1.8 }); }
  K.field([x - w / 2 + 4, y - 15, x + w / 2 - 4, y + 15], (a, b) => abs(b + 0.5 - y) < (abs(a + 0.5 - x) > w / 2 - 9 ? 15 : 12 - 1.4 * abs(sin((a - x) * 0.2))), (a, b) => z + 12 * sqrt(max(0, 1 - ((b + 0.5 - y) / 15) ** 2)), { ...ROPE, b: 1.5, amp: 2 }, { t: (a, b) => (abs(a + 0.5 - x) > w / 2 - 9 ? 0.6 : mod(a + (b - y) * 0.16, 4) < 1 ? -1.7 : 0.2) });
  for (const [s, ex, ey] of [[-1, -15, 11], [1, 12, 13]]) { const X = x + s * (w / 2 + 2); K.timber(X, y, X + ex, y - ey, 4, IRO, { ...rd, z: z + 22 }); K.timber(X + ex - 6, y - ey, X + ex + 6, y - ey, 4, TIMP, { ...rd, z: z + 26 }); bolt(K, X, y, z + 25, 3.4, BRONZE); }
  deadman(K, x - 66, f, { hip: [-6, 27], sh: [13, 42], head: [23, 45], tilt: 62, pull: 1, kF: [6, 16, -4], fF: [8, 2, -5], kN: [-6, 13, 5], fN: [-18, 2, 6], eF: [22, 40, -8], hF: [27, 45, -6], eN: [24, 34, 9], hN: [18, 46, 9], grip: 1 }, { jer: F.slate });
  deadman(K, x + 57, f, { hip: [-2, 29], sh: [-5, 50], head: [-4, 60], tilt: -34, jaw: 1.6, kF: [6, 16, -4], fF: [6, 2, -5], kN: [-4, 15, 5], fN: [-13, 2, 6], eF: [6, 40, -8], hF: [14, 47, -6], eN: [-1, 36, 9], hN: [9, 27, 10] }, { d: -1, jer: F.slate });
}
export function pump(K, x, f) {   // his air: a tub with two barrels in it and a beam across; a hose out of the top of it
  const z = 10; K.field([x - 17, f - 25, x + 17, f], (a, b) => abs(a + 0.5 - x) < 15.4 + 1.4 * sin((b - f + 25) / 25 * PI), (a) => z + 10 * sqrt(max(0, 1 - ((a + 0.5 - x) / 17.4) ** 2)), WAL, { t: (a, b) => (mod(a - x, 7) < 1 ? -1.2 : 0) + (abs(b - f + 20) < 1.5 || abs(b - f + 6) < 1.5 ? -1.6 : 0) });
  for (const [s, h] of [[-1, 14], [1, 22]]) { K.field([x + s * 8 - 5, f - 38, x + s * 8 + 5, f - 24], () => true, (a) => z + 4 + 5 * sqrt(max(0, 1 - ((a + 0.5 - x - s * 8) / 5.4) ** 2)), { ...BRONZE, over: undefined }, { t: (a, b) => (b < f - 35 ? 1 : 0) }); K.timber(x + s * 8, f - 37, x + s * 8, f - 37 - h * 0.5, 2.6, IRO, { ...rd, z: z + 6 }); }
  K.timber(x, f - 26, x, f - 48, 5, WAL, { ...st, z: z + 5 }); K.timber(x - 23, f - 41, x + 23, f - 52, 5, WALP, { ...st, z: z + 14 }); bolt(K, x, f - 46.5, z + 18, 2.6, IRO);
}
export const sitter = (K, x, f) => deadman(K, x, f, { hip: [-6, 7], sh: [-10, 28], head: [-6, 38], tilt: 26, pull: 1, kF: [9, 15, -6], fF: [18, 2, -7], kN: [9, 7, 5], fN: [25, 2, 7], toe: 1, eF: [-2, 18, -8], hF: [6, 14, -4], eN: [-6, 15, 10], hN: [5, 12, 9] }, { jer: F.slate });

// ---------------------------------------------------------------- his things
// a suit by its collar: arms hung out from it a little, boots at the end of it, nobody in it
export function suit(K, x, y, h, o = {}) {
  const s = h / 100, z = o.z ?? 2, mt = { R: SUIT, b: o.b ?? 1.8, amp: 2.6, tex: 'cloth' }, T = (a, b, c, d, w, k = 0) => K.timber(x + a * s, y + b * s, x + c * s, y + d * s, w * s, mt, { wob: 0.6, rough: 0.02, z: z + k }); for (const q of [-1, 1]) { T(q * 15, 13, q * 21, 38, 14, -1); T(q * 21, 36, q * 20, 58, 12, 0); K.timber(x + q * 20 * s, y + 55 * s, x + q * 20 * s, y + 60 * s, 13 * s, { R: COP, b: 2, amp: 2.4, tex: 'none' }, { ...rd, z: z + 3 }); T(q * 8, 52, q * 9, 78, 17, 1); T(q * 9, 76, q * 9, 93, 14, 1); K.slab(quad(x + q * 9 * s - 7 * s, y + 91 * s, 14 * s, 9 * s), { R: F.slate, b: 1.6, amp: 2.4, tex: 'none' }, { z: z + 5, bev: 2 }); }
  K.field([x - 19 * s, y + 5 * s, x + 19 * s, y + 60 * s], (a, b) => { const v = (b - y) / s, u = abs(a + 0.5 - x) / s; return v > 5 && v < 60 && u < (v < 14 ? 8 + (v - 5) * 1.2 : v < 40 ? 18.6 - (v - 14) * 0.1 : 16); }, (a) => z + 8 * sqrt(max(0, 1 - ((a + 0.5 - x) / (20 * s)) ** 2)), mt, { t: (a, b) => { const v = (b - y) / s, u = (a + 0.5 - x) / s; return (abs(u) < 0.8 ? -1.2 : 0) + (abs(v - 46) < 1.6 ? -1.5 : 0) + (vnoise(a / 5, b / 8, x) - 0.5) * 1.6 + (v > 50 && abs(u) < 1 ? -1 : 0); } });
  K.field([x - 11 * s, y + 1, x + 11 * s, y + 9 * s], (a, b) => hypot((a + 0.5 - x) / (10.6 * s), (b + 0.5 - y - 5 * s) / (4.4 * s)) < 1, () => z + 11, { R: COP, b: 2.6, amp: 3, tex: 'none' }, {}); K.after.push((I) => { for (let b = round(y + 2 * s); b < y + 8 * s; b++) for (let a = round(x - 8 * s); a < x + 8 * s; a++) if (hypot((a + 0.5 - x) / (7.4 * s), (b + 0.5 - y - 4.6 * s) / (2.6 * s)) < 1) I.px(a, b, INK); });
  K.after.push((I) => { for (let j = -6; j < 3; j++) { I.px(round(x), round(y) + j, E.iron[4]); I.px(round(x) + 1, round(y) + j, INK); } const X = round(x - 13 * s), Y = round(y + 24 * s); for (let j = 0; j < 8; j++) for (let i = 0; i < 7; i++) { const e = !i || !j || i === 6 || j === 7; I.px(X + i, Y + j, e ? SUIT[1] : (o.patch || F.teal)[2 + ((i + j) & 1)]); } });
}
// a helmet off its shoulders, w across the lip: the bell of it, the staple, the window looking out at the hall. o.eye: it is looked out of
export function helm(K, x, f, w = 34, o = {}) {
  const h = round(w * 0.86), y = f - h; bell(K, x, y, w, h, { ticket: 0, z: o.z ?? 16, b: 2.5, seed: x }); const r = w * 0.21, wy = y + h * 0.54, z = (o.z ?? 16) + 12; K.field([x - r - 1, wy - r - 1, x + r + 1, wy + r + 1], (a, b) => hypot(a + 0.5 - x, b + 0.5 - wy) < r, (a, b) => z - abs(hypot(a + 0.5 - x, b + 0.5 - wy) - r * 0.8), { ...BRONZE, over: undefined, b: 3.4 }, {});
  K.after.push((I) => { const q = r * 0.62; for (let b = floor(wy - q); b < wy + q; b++) for (let a = floor(x - q); a < x + q; a++) if (hypot(a + 0.5 - x, b + 0.5 - wy) < q) I.px(a, b, o.eye ? E.water[0] : E.water[1]); if (o.eye) { for (const [a, b, c] of [[-2, 0, GOLD[3]], [-1, -1, GOLD[4]], [0, -1, GOLD[4]], [1, 0, GOLD[3]], [-1, 0, INK], [0, 0, INK], [-1, 1, GOLD[2]], [0, 1, GOLD[2]], [-2, -2, PINK[2]], [-1, -2, PINK[3]], [0, -2, PINK[3]], [1, -2, PINK[2]]]) I.px(round(x) + a, round(wy) + b, c); } else { I.px(round(x) - 2, round(wy) - 2, E.water[4]); I.px(round(x) - 1, round(wy) - 2, E.water[3]); } });
}
// the rail and the bench: three suits, large, large and hardly any; five helmets; the boots under it
export function wardrobe(K, x0, x1, y, f) {
  for (const x of [x0 + 5, x1 - 5]) K.timber(x, f, x, y - 8, 6, WAL, { ...st, z: 0 }); K.timber(x0, y - 5, x1, y - 5, 4, IRO, { ...rd, z: 6 }); const w = x1 - x0; suit(K, x0 + w * 0.24, y, 104, { patch: F.teal }); suit(K, x0 + w * 0.57, y, 98, { patch: A.crimson, z: 1 }); suit(K, x0 + w * 0.84, y, 58, { patch: F.ochre, z: 2 });
  const T = f - 27; for (const x of [x0 + 16, x1 - 16]) K.timber(x, f, x, T + 3, 7, WAL, { ...st, z: 14 }); K.slab(quad(x0 - 2, T, w + 4, 6), WALP, { z: 22, bev: 1.6, h: 2.2, uv: flat }); helm(K, x0 + 22, T, 34); helm(K, x0 + 62, T, 36, { eye: 1 }); helm(K, x0 + 98, T, 28); helm(K, x0 + 126, T, 22);
  for (const [a, k] of [[34, 1], [52, 1], [78, 0.9], [95, 0.9], [112, 0.6], [122, 0.6]]) K.slab([[x0 + a - 7 * k, f], [x0 + a + 8 * k, f], [x0 + a + 7 * k, f - 7 * k], [x0 + a, f - 9 * k], [x0 + a, f - 15 * k], [x0 + a - 7 * k, f - 15 * k]], { R: F.slate, b: 1.4, amp: 2.4, tex: 'none' }, { z: 12, bev: 2 });
}
// letters in chalk, 3 px by 5
const FONT = { A: '.x.x.xxxxx.xx.x', B: 'xx.x.xxx.x.xxx.', D: 'xx.x.xx.xx.xxx.', E: 'xxxx..xx.x..xxx', I: 'xxx.x..x..x.xxx', L: 'x..x..x..x..xxx', M: 'x.xxxxxxxx.xx.x', N: 'x.xxxxxxxxxxx.x', O: '.x.x.xx.xx.x.x.', P: 'xx.x.xxx.x..x..', R: 'xx.x.xxx.x.xx.x', S: '.xxx...x...xxx.', U: 'x.xx.xx.xx.xxxx', V: 'x.xx.xx.xx.x.x.', W: 'x.xx.xxxxxxxx.x', 1: '.x.xx..x..x.xxx', 3: 'xx...x.x...xxx.', 6: '.xxx..xxxx.xxxx', 7: 'xxx..x..x.x..x.' };
export const chalk = (K, x, y, s, c = A.linen[4]) => K.after.push((I) => { let X = round(x); for (const ch of s) { const g = FONT[ch]; if (g) for (let i = 0; i < 15; i++) if (g[i] === 'x' && I.a(X + i % 3, round(y) + floor(i / 3))) I.px(X + i % 3, round(y) + floor(i / 3), c); X += ch === ' ' ? 3 : 4; } });
// the slate: who has gone down, and what has come up
export function slate(K, x, y) {
  const w = 48, h = 50, x0 = x - w / 2; K.slab(quad(x0 - 4, y - 4, w + 8, h + 8), WALP, { z: 10, bev: 2, h: 3 }); K.slab(quad(x0, y, w, h), { R: F.slate, b: 0.7, amp: 0.8, tex: 'none' }, { z: 15, bev: 0.6 }); K.after.push((I) => { for (let j = 0; j < 12; j++) { I.px(x - 1 - round(j * 0.9), y - 5 - 11 + j, ROPE.R[3]); I.px(x + round(j * 0.9), y - 5 - 11 + j, ROPE.R[2]); } for (let i = 0; i < 26; i++) { const a = x0 + 24 + (i * 7) % 20, b = y + 37 + (i * 5) % 9; if (hash(a, b) > 0.4) I.px(a, b, F.slate[2]); } }); bolt(K, x, y - 17, 6, 2, IRO);
  chalk(K, x0 + 4, y + 5, 'BELLS UP 6'); chalk(K, x0 + 4, y + 15, 'MEN DOWN 1'); chalk(K, x0 + 4, y + 25, 'MEN UP'); K.after.push((I) => { for (let i = 0; i < 12; i++) I.px(x0 + 30 + i, y + 30, A.linen[2]); for (let i = 0; i < 34; i++) if (i % 9 !== 8) I.px(x0 + 5 + i, y + 21 + (i % 13 === 0 ? 1 : 0), A.linen[1]); });
}

// ---------------------------------------------------------------- the lower town
// seen through the middle arch, by such moon as gets down there: black water, ridges, a chimney or two, one steeple with nothing hung in it. In: the arch; [x0, y0, x1, y1] its box; w the water's edge
export function lowerTown(K, In, [x0, y0, x1, y1], w) {
  const N = PHOBOS.frost, D0 = '#0a1026', S = [D0, E.water[0], E.water[1], E.water[2], E.water[3], E.water[4] ?? N[2]], cx = (x0 + x1) / 2, px = cx + 32, mx = x0 + (x1 - x0) * 0.3, my = y0 + 42;
  // the steeple, leaning a little: its shaft, the string under the belfry, the opening with the hook in it and nothing on the hook, the spire, and the cock on it turned about
  const steeple = (a, b) => { const H = w - b, u = a + 0.5 - px - H * 0.06; if (H < 0 || H > 84) return -1; if (H < 48) { if (abs(u) > (H > 43 || (H > 15 && H < 18) ? 13 : 11)) return -1; if (H > 19 && H < 40 && abs(u) < 6.5 && (H < 33.5 || hypot(u, H - 33.5) < 6.5)) return abs(u) < 0.8 && H > 33 ? 0 : -2; return u > 8.6 ? 1 : 0; } if (H < 76) { const e = 11.5 * (1 - (H - 48) / 28); return abs(u) < e ? (u > e - 2.2 ? 1 : 0) : -1; } return abs(u) < 0.8 || (H > 78 && H < 82 && u > -5 && u < 3) ? 0 : -1; };
  const ROOF = [[x0 + 30, 20, 0.7], [x0 + 64, 12, 0.55], [cx + 64, 24, 0.85], [cx + 8, 16, 0.6]], sky = (a, b) => { const d = hypot(a + 0.5 - mx, b + 0.5 - my); if (d < 9) return hypot(a - mx - 4, b - my + 2) < 8 ? N[N.length - 1] : N[3]; if (d < 15) return S[4]; const lo = clamp((b - w + 118) / 118) + (vnoise(a / 26, b / 5, 9) - 0.5) * 0.34; return lo > 0.86 ? S[5] : lo > 0.66 ? S[4] : d < 26 || lo > 0.36 ? S[3] : lo > 0.1 ? S[2] : S[1]; };
  K.glow(In, [x0, y0, x1, y1], (a, b) => {
    if (b < w) { const t = steeple(a, b); if (t >= 0) return S[t]; if (t === -2) return S[4]; for (const [X, h, k] of ROOF) { const e = b - (w - h + abs(a - X) * k); if (e > 0) return e < 1.4 ? S[3] : S[a > X ? 1 : 0]; } for (const [X, h] of [[x0 + 44, 28], [cx + 74, 34]]) if (abs(a - X) < 3 && w - b < h) return S[a > X ? 1 : 0]; return sky(a, b); }
    const q = b - w, l = vnoise(a / 11 + 5 * sin(b), b / 1.2, 3), m = abs(a - mx + 3 * sin(b * 0.7)) < 4 + q * 0.16; return q < 1 ? S[4] : m && l > 0.34 ? (l > 0.62 ? N[4] : N[3]) : abs(a - px - 2 * sin(b * 0.9)) < 11 - 0.12 * q ? (l > 0.7 ? S[2] : S[0]) : l > 0.76 ? S[3] : l > 0.55 ? S[2] : S[1];
  }, -30);
}

// ---------------------------------------------------------------- the floor (G: the masonry, once it is laid)
// a drain: a bronze frame let into the pavement, its bars, black under them
export const drain = (G, x, f, w = 44) => G.after.push((I) => { const B = E.verdigris, n = B.length - 1, x0 = x - w / 2; for (let b = 0; b < 12; b++) for (let a = 0; a < w; a++) { const e = a < 3 || a > w - 4, u = mod(a - 3, 7), bar = u > 3; let c = INK; if (a === 0 || a === w - 1 || b === 11) c = INK; else if (e) c = b === 0 ? B[n] : a === 1 || a === w - 3 ? B[n - 1] : B[1]; else if (b === 0) c = bar ? B[n] : INK; else if (b === 10) c = B[1]; else if (bar) c = u === 4 ? B[n - 1] : u === 5 ? B[max(0, n - 2)] : B[0]; else if (b > 6) c = (a * 5 + b * 3) % 11 < 4 ? E.water[3] : E.water[1]; I.px(x0 + a, f + b, c); } });
// how far there is rope for: a line chalked across the pavement and down the face of it, gone over a good many times
export const limit = (G, x, f) => G.after.push((I) => { const C = [A.linen[2], A.linen[3], A.linen[4]]; for (let b = 0; b < 20; b++) for (let a = -2; a <= 2; a++) if (I.a(x + a, f + b) && hash(x + a, b, 3) > (abs(a) === 2 ? 0.55 : 0.12)) I.px(x + a, f + b, C[a < 0 ? 2 : a > 1 ? 0 : 1]); });
