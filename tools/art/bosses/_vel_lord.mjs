// Velscour, the Dark Lord: the first of his five forms, himself as he would like to be (docs/VELSCOUR.md). Twice a man's
// height, gaunt in black plate edged with gold, clawed hands too long for him, the collar of two points; and the cloak,
// violet outside and blood red within, which hangs shut round him like a bell of night or stands out as two wings.
// tools/art/bosses/spire.mjs bakes it. Skipped by tools/bake_packs.mjs.
// Space: x right, y down, z toward the eye, feet on y = 0, facing +x. A part's own space is [f, u, r].
import { Img, clamp, lerp } from '../px.mjs';
import { Frame, OUTLINE, clipBelow } from '../rig.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import * as PAL from '../palette.mjs';
import { hand, noise, settle, stepUp, rim, smear } from './_figure.mjs';
import { face, stuff, glint, glow, curl, SKIN, ARM, CLOAK, VIO, HAIR, HORN, GOLD, FL, RED, GLASS } from './_velscour.mjs';
const { sin, cos, abs, hypot, max, min, PI } = Math;
export const W = 420, H = 330, OX = 200, OY = 306;
const Pic = stage(W, H, OX, OY), LIN = RED;

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw to the eye, lean, bend, twist; hy, hd, hr the head's; mood, jaw; fN, fF feet [x, lift, toe]; hN, hF hands
// [x, height, z], cN, cF how far shut; dN, dF the way each points [x, up, z]; cloak: 'shut' round him or 'wing';
// sh: how far shut (1 to the chin), hem: how wide its foot, drag: its foot dragged back; wN, wF: a wing's wrist [x, height]
// and tips [[x, height] ...] from the top down, from his own shoulder; red: the lining shows; orb: something gathers in the far hand
export const BASE = { hip: [0, 81], yaw: 34, lean: 3, bend: 4, twist: 4, hy: -10, hd: 2, hr: 0, mood: 'calm', jaw: 0, fN: [-9, 0, 0], fF: [11, 0, 0], hN: [16, 74, 26], hF: [26, 82, -22], cN: 0.5, cF: 0.5, dN: null, dF: null, eN: [-1, -0.2, 0.6], eF: [-0.6, -0.3, -1], cloak: 'shut', sh: 0.55, hem: 1, drag: 0, sway: 0, blow: 0, wN: null, wF: null, breath: 0, swell: 0, legs: 1 };
export const P = (o) => ({ ...BASE, ...o });
const UP = 35, FO = 34, TH = 41, SH = 37, ANK = 7;
function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean * 0.6), ch = frameOf(pel.at(0, 15, 0), p.yaw + p.twist, p.lean + p.bend), hd = frameOf(ch.at(5, 58, 0), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd, [0, 0, 0], p.hr);
  const cy = cos(p.yaw * rad), sy = sin(p.yaw * rad), knee = [cy, -0.05, sy * 0.7], leg = (r, f) => { const top = pel.at(0, -2, r), k = ik3(top, [f[0] - 2, -f[1] - ANK, r * cy * 1.2], TH, SH, knee); return { top, knee: k.mid, ank: k.end, toe: f[2] || 0 }; };
  const arm = (s, h, e) => { const top = ch.at(0, 39, 21 * s), k = ik3(top, [h[0], -h[1], h[2]], UP, FO, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)) }; };
  return { p, pel, ch, hd, lN: leg(9, p.fN), lF: leg(-9, p.fF), aN: arm(1, p.hN, p.eN), aF: arm(-1, p.hF, p.eF) };
}
const IRN = PAL.BOSSES_4.sable;   // his plate: black, a cold light on it
const plate = (o = {}) => stuff(IRN, { sp: 0.62, w: 9, k: 0.86, dv: -0.02 + (o.dv || 0), line: o.line });
const gold = (dv = 0) => stuff(GOLD, { sp: 0.3, w: 16, dv });

function body(S, add) {
  const { p, pel, ch, lN, lF, aN, aF } = S, b = p.breath, w = 1 + p.swell * 0.35;
  if (p.legs) for (const [n, l, far] of [['F', lF, 1], ['N', lN, 0]]) { const k = far ? 0.95 : 1, dv = far ? -0.12 : 0, dt = V.unit(V.sub(l.knee, l.top)), dn = V.unit(V.sub(l.ank, l.knee)), fw = V.unit([pel.F[0], 0, pel.F[2]]);
    if (p.cloak !== 'shut') add('thigh' + n, [cone(l.top, V.add(l.knee, dt, -4), 9 * k, 6 * k, 0)], plate({ dv })); add('knee' + n, [ell(V.add(l.knee, fw, 1.4), [5.6, 6.4, 5.8], pel, 0), cone(V.add(l.knee, fw, 4), V.add(V.add(l.knee, fw, 8), [0, -1, 0], 9), 2.6, 0.3, 1.5)], gold(dv));
    add('shin' + n, [cone(V.add(l.knee, dn, 3), V.add(l.ank, dn, -2), 6.2 * k, 3.6 * k, 0), cone(V.add(V.add(l.knee, dn, 4), fw, 2), V.add(V.add(l.ank, dn, -6), fw, 1.6), 4, 2.4, 2)], plate({ dv: dv + 0.05, line: (q) => { const t = V.dot(V.sub(q, l.knee), dn); return abs(t - 9) < 0.6 ? -2 : 0; } }));
    const a = -l.toe * rad, ft = (f, u, r = 0) => { const c = cos(a), s = sin(a), g = f * c - u * s, h = f * s + u * c; return [l.ank[0] + fw[0] * g - fw[2] * r, l.ank[1] - h, l.ank[2] + fw[2] * g + fw[0] * r]; };
    add('foot' + n, [cone(l.ank, ft(-4, -4.4), 4.2, 3.6, 2), ...[-3.4, 0, 3.4].map((r) => cone(ft(1, -3, r * 0.5), ft(15 - abs(r) * 0.6, -5.6, r * 1.5), 3.4, 1, 1.6)), cone(ft(-3, -4), ft(-9, -5.4), 2.4, 0.7, 1)], plate({ dv: dv - 0.02 }), { keep: (x, y) => y < 0.3 }); }
  // the trunk: a corselet drawn in hard at the waist, a keel down it, gold along its edges, the ribs of it like a cage
  const line = (q) => { const [f, u, r] = ch.inv(q); if (f > 0 && u < 26 && u > 4) { const t = ((u + abs(r) * 0.5 + 60) % 6.4); if (t < 1.1) return -2; if (t < 2.2) return 1; } return 0; };
  add('trunk', [ell(ch.at(0, 33), [(13 + b) * w, 16, (p.cloak === 'shut' ? 15 : 19 + b) * w], ch, 0), ell(ch.at(1, 12), [9.4 * w, 15, 12 * w], ch, 7), cone(ch.at(12.4 + b, 42), ch.at(9, 8), 2, 1.6, 3), cone(ch.at(-3, 46, -17 * w), ch.at(-3, 46, 17 * w), 6, 6, 5)], plate({ line }));
  if (p.cloak !== 'shut') add('faulds', [ell(pel.at(0, 6), [12, 9, 14.5], pel, 0), cone(pel.at(9, 2, 0), pel.at(11, -16, 0), 5.4, 1.2, 3)], (q, n, v) => { const [, u] = pel.inv(q); return (u + 40) % 5.4 < 1 ? gold(-0.05)(q, n, v) : plate()(q, n, v); });
  if (p.cloak !== 'shut') { const O = []; for (let i = 0; i < 5; i++) { const r = (i - 2) * 4.4, a = pel.at(11 - abs(r) * 0.2, 9, r), L = 52 - abs(i - 2) * 6, b = [a[0] + p.drag * -0.5 + (pel.o[0] * 0.1), a[1] + L * 0.55, a[2] + 1], c = [a[0] + p.drag * -1 - 1, min(-3, a[1] + L), a[2] + 1]; O.push(cone(a, b, 2.9, 3.4, 2.4), cone(b, c, 3.4, 2.2, 2.4)); }
    add('tabard', O, (q, n, v) => { const r = pel.inv(q)[2], d = -q[1]; return abs(abs(r) - 8.4) < 1.1 || (d < pel.o[1] * -1 - 34 && ((d + abs(r) * 0.9) % 60) < 1.6) ? gold(-0.02)(q, n, v) : stuff(CLOAK, { dv: 0.02, sp: 0.1 })(q, n, v); }, { eps: 0.5, selfSeam: 3 }); }
  if (p.cloak !== 'shut') for (const s of [-1, 1]) add('tasset' + s, [ell(pel.at(3, 0, 11 * s), [7, 11, 4.6], pel, 0), cone(pel.at(4, -6, 12 * s), pel.at(6, -17, 13 * s), 4, 1, 2)], (q, n, v) => { const [, u] = pel.inv(q); return (u + 60) % 6 < 1.1 ? gold(-0.05)(q, n, v) : plate({ dv: s < 0 ? -0.08 : 0 })(q, n, v); });
  if (p.cloak !== 'shut') add('belt', [ell(pel.at(0, 12), [11.6, 3.2, 14], pel, 0)], gold(0.02));
  // the great ruby at his breast: there is no healer's knot there now
  add('gem', [ell(ch.at(14 + b, 36), [2.6, 4.4, 3.4], ch, 0)], (q, n, v) => ({ R: p.dim ? RED : FL, v: v * 0.7 + 0.2 + glint(n, 9) * 0.6, cuts: [0.12, 0.28, 0.46, 0.64, 0.9] }), { eps: 0.4 }); add('gemset', [0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 2 * PI, c = ((i + 1) / 6) * 2 * PI; return cone(ch.at(13.4 + b, 36 + sin(a) * 5.6, cos(a) * 4.8), ch.at(13.4 + b, 36 + sin(c) * 5.6, cos(c) * 4.8), 1.1, 1.1, 0.5); }), gold(), { eps: 0.4 });
  if (p.cloak === 'shut') { collar(S, add); return; }   // (his arms are inside it)
  // pauldrons: three lames, the top one drawn out into a hook
  for (const s of [-1, 1]) { const a = s > 0 ? aN : aF, t = ch.at(-1, 42, 22 * s * w), dv = s < 0 ? -0.1 : 0; add('paul' + s, [ell(t, [11, 9.6, 9.6], ch, 0), ell(V.add(t, V.unit(V.sub(a.el, a.top)), 8), [9.4, 7.6, 8.4], ch, 1), cone(ch.at(-2, 47, 24 * s * w), ch.at(-10, 67, 35 * s * w), 5.4, 0.4, 3)], (q, n, v) => { const e = V.dot(V.sub(q, t), V.unit(V.sub(a.el, a.top))); return abs(e - 4.6) < 0.9 ? gold(dv)(q, n, v) : plate({ dv: dv + 0.04 })(q, n, v); }); }
  for (const [n, a, far, c, D0] of [['F', aF, 1, p.cF, p.dF], ['N', aN, 0, p.cN, p.dN]]) { const dv = far ? -0.1 : 0, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d;
    add('upper' + n, [cone(V.add(a.top, d1, 5), V.add(a.el, d1, -3), 6, 4.4, 0)], plate({ dv: dv - 0.03 })); add('fore' + n, [cone(a.el, V.add(a.wr, d2, -3), 5.6, 3.8, 0), cone(a.el, V.add(V.add(a.el, d1, 4), d2, -11), 3.6, 0.4, 2)], (q, n2, v) => { const t = V.dot(V.sub(q, a.el), d2); return t > FO - 9 && t < FO - 6.4 ? gold(dv)(q, n2, v) : plate({ dv: dv + 0.04 })(q, n2, v); });
    add('cop' + n, [ell(a.el, [6.4, 6.4, 6.6], ch, 0), cone(a.el, V.add(V.add(a.el, d1, 5), d2, -9), 4.6, 0.5, 1)], gold(dv));   // (a cop over the joint: the arm is one arm)
    const D = D0 ? V.unit([D0[0], -D0[1], D0[2]]) : d2, side = V.unit(V.add(V.cross(D, [0, 0, 1]), D, 0.01)), N = V.unit(V.add(V.mul(side, far ? -1 : 1), [0, 0, far ? 0.7 : -0.7])), Nn = V.unit(V.add(N, D, -V.dot(N, D)));
    const HN = hand(V.add(a.wr, D, -3), D, Nn, c, 1.24, { long: 1.7, thin: 0.9, claw: 1 }); add('hand' + n, HN, stuff(SKIN, { dv: dv + 0.04, sp: 0.1 }), { eps: 0.45, selfSeam: 1.1, ao: 0.6 }); }
  add('neck', [cone(ch.at(0, 46), S.hd.at(-3, -4), 5.4, 5, 0)], stuff(SKIN, { dv: -0.1 }));
  collar(S, add);
}
function collar(S, add) { const { ch } = S;
  // the collar: two tall points before the jaw, a wall of it behind the head
  const cl = []; for (let i = -7; i <= 7; i++) { const a = PI + (i / 7) * 2.35, h = 20 - abs(i) * 0.4 + (abs(i) > 5 ? 9 : 0), r0 = [cos(a) * 10 + 1, 45, sin(a) * 12.5], r1 = [cos(a) * 15 - 1, 45 + h, sin(a) * 18]; cl.push(cone(ch.at(...r0), ch.at(...r1), 2.6, 1.2, 2.6)); }
  add('collar', cl, (q, n, v) => { const [f, u, r] = ch.inv(q), inside = V.dot(n, V.unit(V.sub(ch.at(0, u, 0), q))) > 0.1; void f; void r; return inside ? { R: LIN, v: v * 0.9 + 0.05, cuts: [0.14, 0.34, 0.6, 0.86] } : stuff(CLOAK, { dv: 0.02 })(q, n, v); }, { eps: 0.6 });
}
// ---------------------------------------------------------------- the cloak shut: a bell of it from the shoulders to the floor, in deep folds
function bell(S, add) {
  const { p, ch, pel } = S, top = ch.at(-1, 47, 0), foot = [pel.o[0] * 0.85 + top[0] * 0.15 - p.drag, -6, 0], mid = (t) => { const c = V.mix(top, foot, t), l = ch.at(0, 47 - t * 60, 0); return V.mix(l, c, clamp(t * 1.8)); };
  const A = [0.02, 0.2, 0.42, 0.66, 0.98].map(mid), R = [15, 19, 17.5, 20, 28 * p.hem], O = [cone(ch.at(-2, 46, -13), ch.at(-2, 46, 13), 11, 11, 10), cone(ch.at(4, 38, -10), ch.at(4, 38, 10), 12, 12, 12)]; for (let i = 0; i < 4; i++) O.push(cone(A[i], A[i + 1], R[i], R[i + 1], 16));
  // where a point lies: how far down the cloak, and round it from the opening in front
  const ax = (y) => { const t = clamp((y - top[1]) / (foot[1] - top[1])); return [mid(t), t]; }, yw = p.yaw * rad, ang = (q) => { const [c] = ax(q[1]), x = q[0] - c[0], z = q[2] - c[2]; return Math.atan2(-x * sin(yw) + z * cos(yw), x * cos(yw) + z * sin(yw)); };
  const fold = (q) => { const t = ax(q[1])[1], a = ang(q) + p.sway * 0.05 * t; return sin(a * 9 + sin(t * 3 + a * 2) * 0.7) * (0.35 + 3.1 * t * t + 0.8 * t) + sin(a * 4 + 1.3) * 1.6 * t; };
  const hem = (q) => 2 + (1 + sin(ang(q) * 9)) * 2.2 + noise(ang(q) * 5 + 20, 1, 6) * 7, slit = (q) => { const a = abs(ang(q)); return a < 0.05 + (1 - p.sh) * 1.2 + 0.1 * ax(q[1])[1]; };
  add('cloak', O, (q, n, v) => { const d = -q[1] - hem(q); if (slit(q)) return { R: LIN, v: v * 0.9, cuts: [0.24, 0.46, 0.7, 0.92] }; if (d < 2.2 || (abs(ang(q)) < 0.17 + 0.12 * ax(q[1])[1] && abs(ang(q)) > 0.1)) return { R: GOLD, v: v * 0.8, cuts: [0.2, 0.36, 0.54, 0.72, 0.9] };
    const f = sin(ang(q) * 9 + sin(ax(q[1])[1] * 3 + ang(q) * 2) * 0.7) * (0.04 + 0.14 * ax(q[1])[1]); return stuff(CLOAK, { sp: 0.2, w: 7, k: 1.05, dv: -0.03 - f })(q, n, v); }, { bump: (x, y, z) => fold([x, y, z]), keep: (x, y, z) => y < 0.4 && -y > hem([x, y, z]) - 1.6, ao: 0.6, eps: 1.1, selfSeam: 6 });
}
// ---------------------------------------------------------------- the cloak as wings: long bones, the cloth stretched between them
function wing(S, add, far, plots) {
  const { p, ch } = S, w = far ? p.wF : p.wN; if (!w) return; const root = ch.at(-8, 44, far ? -14 : 14), z = far ? -34 : -30, X = root[0], Y = root[1], at = ([x, h]) => [X + x, Y - h], wr = at(w.w), T = w.t.map(at), dv = far ? -0.05 : 0;
  add('arm' + (far ? 'F' : 'N') + 'w', [cone([X, Y, z + 3], [wr[0], wr[1], z + 3], 5.4, 3.4, 0), ell([wr[0], wr[1], z + 3], [4.4, 4.4, 4.4], ch, 1), cone([wr[0], wr[1], z + 3], [wr[0] + (wr[0] - X) * 0.12, wr[1] - 15, z + 3], 2.6, 0.3, 1.5)], stuff(HORN, { sp: 0.3, dv: 0.04 + dv }));
  add('bones' + (far ? 'F' : 'N'), T.map((t) => { const m = [(wr[0] + t[0]) / 2 + (t[1] - wr[1]) * 0.06, (wr[1] + t[1]) / 2 - 3]; return [cone([wr[0], wr[1], z + 2], [m[0], m[1], z + 2], 2.3, 1.7, 0), cone([m[0], m[1], z + 2], [t[0], t[1], z + 2], 1.7, 0.4, 0)]; }).flat(), stuff(HORN, { dv: 0.02 + dv }), { eps: 0.4 });
  // the cloth: scalloped between the tips, and from the last tip in to his heel; lit on the crown of each billow, dark by the bones
  const foot = [X + (w.hem ?? (far ? 4 : -4)), Y + (w.low ?? 80)], E = [...T, foot], pts = [[X, Y], wr]; const sc = (a, b, n) => { for (let i = 1; i <= n; i++) { const t = i / n, pull = 4 * t * (1 - t) * 0.17, x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t); pts.push([x + (wr[0] - x) * pull, y + (wr[1] - y) * pull]); } }; pts.push(T[0]); for (let i = 0; i + 1 < E.length; i++) sc(E[i], E[i + 1], 7);
  const bones = [[wr, [X, Y]], ...T.map((t) => [wr, t]), [[X, Y], foot]], seg = (x, y, [a, b]) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)); return [hypot(x - a[0] - dx * t, y - a[1] - dy * t), (x - a[0]) * dy - (y - a[1]) * dx]; };
  const R = p.red ? LIN : CLOAK, edge = (x, y) => { let d = 1e9; for (let i = 2; i + 1 < pts.length; i++) d = min(d, seg(x, y, [pts[i], pts[i + 1]])[0]); return d; };
  plots.push(['cloth' + (far ? 'F' : 'N'), pts, z, (x, y) => { if (edge(x, y) < 1.7) return [GOLD, far ? 2 : 3]; let d1 = 1e9, d2 = 1e9, s = 1; for (const b of bones) { const [d, k] = seg(x, y, b); if (d < d1) { d2 = d1; d1 = d; s = Math.sign(k); } else if (d < d2) d2 = d; } const m = d1 / (d1 + d2 + 0.01), out = hypot(x - wr[0], y - wr[1]), wv = noise(x * 0.045, y * 0.045, 4) * 0.3 + (s > 0 ? 0.12 : 0), v = 0.12 + m * 0.95 + wv - out * 0.0012 + dv; const n = R.length; return [R, clamp(Math.floor(v * (n - 0.6)), 0, n - 1 - (far ? 1 : 0))]; }]);
}
const STEP = stepUp([SKIN, IRN, CLOAK, GOLD, HORN, RED]);
export function paint(p) {
  const S = solve(p), G = [], plots = [], add = (name, solids, mat, x = {}) => { if (solids.length) G.push({ name, solids, mat, ...x }); };
  const F = face(add, S.hd, 1.36, { mood: p.mood, jaw: p.jaw, fang: 0.7, horn: 1, hair: 1.02, blow: p.blow, hot: p.hot, dv: 0.03 });
  body(S, add); if (p.cloak === 'shut') bell(S, add); else { wing(S, add, 1, plots); wing(S, add, 0, plots); }
  const pic = new Pic().cast(G); pic.shade().tidy(2).seams(2); for (const q of plots) pic.plot(...q);
  const f = new Frame(W, H, OX, OY); pic.bake(f.img); settle(f.img, new Set()); clipBelow(f.img, OY + 1); rim(f.img, STEP);
  if (p.smear) smear(f.img, p.smear, [VIO[1], VIO[3], VIO[5]], OX, OY, p.smearR || 6);
  f.finish(); const hf = V.add(S.aF.wr, S.aF.d, 12), hn = V.add(S.aN.wr, S.aN.d, 12);
  return { layers: { body: f.img }, at: { mouth: F.mouth.slice(0, 2).map(Math.round), top: F.top.slice(0, 2).map(Math.round), eye: F.eyes[0].slice(0, 2).map(Math.round), hF: hf.slice(0, 2).map(Math.round), hN: hn.slice(0, 2).map(Math.round), gem: S.ch.at(16, 36).slice(0, 2).map(Math.round) } };
}
void Img; void glow; void curl; void box; void HAIR; void GLASS; void max; void OUTLINE;
