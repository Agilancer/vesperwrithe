// Velscour, Entirely: the last of his five forms (docs/VELSCOUR.md). There is no end of him. He has grown through his own
// hall and his own castle: his face fills the room from the dais to the lamps, his crown is a ring of towers with lights in
// their windows, his shoulders are hills with more towers on them and dozens of small faces, all his and all talking; and at
// the very top, in a pulpit in the crown, is the man himself, no bigger than he ever was, conducting (that one is the
// velscour_man pack's). Painted in PARTS: { part: 'back' } the mass of him, 'face' (mood, jaw), 'crown', 'horns', 'arm'
// (h: the wrist, a right-hand one), 'mini' (a small face: who, mood, jaw). tools/art/bosses/spire.mjs bakes it.
// Skipped by tools/bake_packs.mjs. Space: x right, y down, z toward the eye; the dais on y = 0, his middle on x = 0.
import { clamp } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, stage } from './_solid.mjs';
import { crack, noise, settle, stepUp, rim, smear } from './_figure.mjs';
import { face, great, stuff, glint, glassy, curl, SKIN, CLOAK, VIO, HORN, GOLD, FL, RED, FLESH } from './_velscour.mjs';
import { fat } from './_vel_mount.mjs';
const { sin, cos, abs, max, min, PI, hypot, floor } = Math;
export const W = 900, H = 640, OX = 450, OY = 600, K = 9;
const Pic = stage(W, H, OX, OY), IRN = PAL.BOSSES_4.sable, I = { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, STONE = PAL.ENV.stone, SLATE = PAL.BOSSES_4.blackPlate;
export const BASE = { part: 'face', mood: 'hard', jaw: 0, hot: 0, weep: 0, crack: 0, h: [250, 60, 120], e: [1, 0.6, 0.2], c: 1, d: [0, -1, 0.1], n: null, who: 0, turn: 0, k: 1.8, lit: 1 };
export const P = (o) => ({ ...BASE, ...o });
const HEAD = [0, -116, 40], tilt = (a) => ({ F: [cos(a), sin(a), 0], U: [sin(a), -cos(a), 0], N: [0, 0, 1] });
// ---------------------------------------------------------------- his masonry: towers with courses, battlements, lit windows, slate caps
const wall = (o = {}) => (q, n, v) => { const row = floor((q[1] + 900) / 6), u = q[0] * (n[2] > 0.3 ? 1 : 0.4) + q[2] * 0.5 + (row % 2) * 5, j = ((u % 11) + 11) % 11, c = ((q[1] + 900) % 6) < 0.9 || j < 0.9, h = noise(floor(u / 11) * 3.7 + row * 1.9, row * 2.3, 71); void n; return { R: STONE, v: v * 0.7 + (h - 0.5) * 0.12 + (o.dv || 0), cuts: [0.1, 0.24, 0.4, 0.58, 0.78, 0.96], d: c ? -1 : 0, fix: c }; };
function tower(add, nm, x, y, z, w, h, o = {}) {   // foot at x, y; o.lean; o.cap how tall its slate; o.win rows of windows
  const lx = (o.lean || 0) * h, T = [x + lx, y - h, z], cap = o.cap ?? w * 2.4, S = [cone([x, y, z], V.add(T, [0, 8, 0]), w, w * 0.9, 1), cone([T[0], T[1] + 9, z], [T[0], T[1] + 1, z], w * 0.92, w * 1.18, 1), cone([T[0], T[1] + 1, z], [T[0], T[1] - 6, z], w * 1.18, w * 1.18, 0)]; add(nm, S, wall({ dv: o.dv }), { eps: 0.7, keep: (qx, qy) => qy > T[1] - 5 });
  if (cap) { add(nm + 'cap', [cone([T[0], T[1] - 6, z], [T[0] + lx * 0.12, T[1] - cap, z], w * 1.4, 0.6, 0)], (q, n, v) => ({ R: SLATE, v: v * 0.86 + glint(n, 12) * 0.3 + (o.dv || 0), cuts: [0.14, 0.3, 0.5, 0.72, 0.95], d: ((q[1] + 900 + abs(q[0] - T[0]) * 0.3) % 5) < 1 ? -1 : 0 }), { eps: 0.6, keep: (qx, qy) => qy < T[1] - 4 }); add(nm + 'fin', [cone([T[0] + lx * 0.12, T[1] - cap + 4, z], [T[0] + lx * 0.13, T[1] - cap - 9, z], 1.5, 0.3, 0), ell([T[0] + lx * 0.12, T[1] - cap, z], [2.2, 2.2, 2.2], I, 0)], stuff(GOLD, { sp: 0.3 }), { eps: 0.4 }); }
  else add(nm + 'mer', Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * 2 * PI + 0.3; return box([T[0] + cos(a) * w * 1.1, T[1] - 8, z + sin(a) * w * 1.16], [2.6, 5, 2.6], I, 0.6, 0.5); }), wall({ dv: (o.dv || 0) + 0.06 }), { eps: 0.5 });
  const W2 = []; for (let i = 0; i < (o.win ?? 2); i++) { const t = 0.86 - i * 0.24, wx = x + lx * t + ((i % 2) ? -1 : 1) * w * 0.26, wy = y - h * t; W2.push(box([wx, wy, z + w * 0.92], [1.7, 3.6, 3], I, 0.4, 1)); } if (W2.length) add(nm + 'win', W2, (q, n, v) => ({ R: FL, v, i: 3 + (((q[1] | 0) + 900) % 7 < 2 ? 1 : 0), fix: 1 }), { eps: 0.4, noShadow: true });
}
function back(p, add) {
  void p; const M = []; for (const [x, y, z, rx, ry, rz] of [[0, -110, -70, 210, 190, 90], [-190, -120, -50, 118, 116, 80], [190, -120, -50, 118, 116, 80], [-300, -50, -40, 90, 84, 66], [300, -50, -40, 90, 84, 66], [-380, -14, -30, 60, 44, 50], [380, -14, -30, 60, 44, 50], [0, -260, -100, 130, 96, 70], [-120, -30, -20, 130, 60, 60], [120, -30, -20, 130, 60, 60]]) M.push(ell([x, y, z], [rx, ry, rz], I, 18)); add('mass', M, (q, n, v) => fat({ stretch: 1, dv: -0.17 })(q, n, v), { eps: 1.3, ao: 0.7, keep: (x, y) => y < 34 });
  // folds of him, and plates of what he wore, and black glass come up through it
  add('folds', [[-150, -196, -14, 86, 20], [-236, -150, 2, 74, 18], [-290, -96, 8, 70, 18], [150, -196, -14, 86, 20], [236, -150, 2, 74, 18], [290, -96, 8, 70, 18], [-196, -84, 30, 96, 22], [196, -84, 30, 96, 22], [-250, -34, 26, 100, 22], [250, -34, 26, 100, 22]].map(([x, y, z, rx, ry]) => ell([x, y, z], [rx, ry, 26], { F: [cos(0.42 * Math.sign(x)), sin(0.42 * Math.sign(x)), 0], U: [sin(0.42 * Math.sign(x)), -cos(0.42 * Math.sign(x)), 0], N: [0, 0, 1] }, 3)), fat({ stretch: 1, dv: -0.12 }), { eps: 1.1, ao: 0.62, keep: (x, y) => y < 34 });
  for (const s of [-1, 1]) add('paul' + s, [ell([s * 188, -214, -6], [54, 34, 40], I, 0), ell([s * 206, -188, 6], [56, 26, 40], I, 1), cone([s * 206, -226, -6], [s * 266, -300, -20], 16, 1, 6)], (q, n, v) => { const r = hypot((q[0] - s * 188) / 54, (q[1] + 214) / 34); return abs(r - 0.92) < 0.06 || abs(hypot((q[0] - s * 206) / 56, (q[1] + 188) / 26) - 0.93) < 0.07 ? stuff(GOLD, { sp: 0.3, dv: -0.1 })(q, n, v) : stuff(IRN, { sp: 0.62, w: 9, k: 0.8, dv: -0.06 })(q, n, v); }, { eps: 0.9 });
  const TW = [[-92, -300, -70, 15, 62, -0.12, 40, 2], [92, -300, -70, 15, 70, 0.12, 40, 2], [-140, -250, -40, 19, 96, -0.16, 52, 3], [140, -250, -40, 19, 84, 0.16, 50, 3], [-250, -196, -30, 17, 82, -0.26, 44, 3], [250, -196, -30, 17, 96, 0.26, 46, 3], [-318, -118, -20, 15, 62, -0.34, 38, 2], [318, -118, -20, 15, 74, 0.34, 40, 2], [-216, -230, -56, 24, 44, -0.2, 0, 2], [216, -230, -56, 24, 44, 0.2, 0, 2], [-376, -46, -10, 13, 50, -0.4, 32, 2], [376, -46, -10, 13, 42, 0.4, 30, 1], [-56, -330, -90, 20, 40, -0.05, 0, 1], [56, -330, -90, 20, 40, 0.05, 0, 1]];
  TW.forEach(([x, y, z, w, h, lean, cap, win], i) => tower(add, 't' + i, x, y + 14, z, w, h, { lean, cap, win, dv: -0.1 })); for (const [i, [x, y, a]] of [[-172, -268, -20], [172, -268, 16], [-284, -170, -18], [286, -170, 20]].entries()) add('spr' + i, [cone([x, y + 20, -10], [x + a, y - 40, -14], 9, 0.7, 0), cone([x + 12, y + 22, -8], [x + 12 + a * 0.3, y - 12, -12], 7, 0.7, 1)], glassy({ size: 10, lit: 0.22, dv: 0 }), { eps: 0.6 });
  // rubble of his dais along the foot of him
  const R = []; for (let i = -12; i <= 12; i++) R.push(box([i * 32, 20 - ((i * 13 + 169) % 5) * 4, 40 - abs(i) * 2], [22, 13 + ((i * 7 + 84) % 3) * 5, 18], tilt(sin(i * 2.3) * 0.5), 1.5, 1.5)); add('rubble', R, (q, n, v) => { const [d] = crack(q[0], q[1] + q[2] * 0.4, 19, 12); void n; return { R: STONE, v: v * 0.6 + (d < 0.7 ? -0.12 : 0), d: d < 0.5 ? -1 : 0 }; }, { keep: (x, y) => y < 34 });
}
function visage(p, add, only) {
  const fr = frameOf(HEAD, 90, 0), at = (f, u, r) => fr.at(f * K, u * K, r * K); const F = face(only ? (n, s, m, x) => (only(n) ? add(n, s, m, x) : 0) : (n, s, m, x) => (/horn/.test(n) ? 0 : add(n, s, m, x)), fr, K, { mood: p.mood, jaw: p.jaw, fang: 2.2, horn: only ? 1.05 : 0, hair: only ? 0 : 1.1, crown: 0, veins: 1.2, hot: p.hot, weep: p.weep, dv: 0.09, ears: 0 });
  if (!only) { add('scalp', [ell(at(-3, 7, 0), [9 * K, 7.4 * K, 9.4 * K], fr, 0)], stuff(PAL.PHOBOS.black, { sp: 0.5, w: 9, dv: 0.03, line: (q) => (noise(q[0] * 0.11, q[1] * 0.02, 9) > 0.62 ? -1 : 0) }), { eps: 1 });
    // boils that are faces, coming; seams where it has split and glass shows through
    if (p.crack) add('split', [[4.6, 8, 1.6, 3.4, 4.2, 5], [3, -3, 7, 1.4, -7, 6.4], [6.4, 5, -4.6, 5, 9, -2.6]].slice(0, p.crack).map(([a, b, c, d, e, f]) => cone(at(a + 2.6, b, c), at(d + 2.6, e, f), 5, 3, 2)), (q, n, v) => ({ R: VIO, v, i: noise(q[0] * 0.2, q[1] * 0.2, 5) > 0.5 ? 5 : 3, fix: 1 }), { eps: 0.6 }); }
  return F;
}
// the crown: a ring of towers on a curtain wall, the stone of it over his brow, and a pulpit in the middle for a very small man
function crown(add) {
  const y = HEAD[1] - 9.6 * K, z0 = 40, rx = 92, rz = 78, q = (a, d = 0, u = 0) => [cos(a) * (rx + d), y - u + sin(a) * 9, z0 + sin(a) * (rz + d)], C = []; for (let i = 0; i < 26; i++) for (const u of [0, 9, 18]) C.push(cone(q((i / 26) * 2 * PI, 0, u), q(((i + 1) / 26) * 2 * PI, 0, u), 7, 7, 3)); add('curtain', C, wall({ dv: 0.02 }), { eps: 0.9 });
  add('band', Array.from({ length: 26 }, (_, i) => cone(q((i / 26) * 2 * PI, 2, -5), q(((i + 1) / 26) * 2 * PI, 2, -5), 6, 6, 2)), (s, n, v) => ({ ...stuff(GOLD, { sp: 0.34, w: 14 })(s, n, v), d: ((s[0] + 900) % 14) < 1.4 ? -1 : 0 }), { eps: 0.7 }); add('bander', Array.from({ length: 26 }, (_, i) => cone(q((i / 26) * 2 * PI, 0, 27), q(((i + 1) / 26) * 2 * PI, 0, 27), 3, 3, 1)), stuff(GOLD, { sp: 0.34 }), { eps: 0.6 });
  [[8, 13, 74, 54, 3], [40, 10, 40, 34, 2], [68, 12, 62, 46, 2], [112, 12, 62, 46, 2], [140, 10, 40, 34, 2], [172, 13, 74, 54, 3], [215, 11, 60, 40, 2], [250, 12, 84, 48, 2], [290, 12, 84, 48, 2], [325, 11, 60, 40, 2]].forEach(([d, w, h, cap, win], i) => { const a = d * PI / 180, o = q(a, 0, 6); tower(add, 'c' + i, o[0], o[1], o[2], w, h, { lean: cos(a) * 0.1, cap, win, dv: a > PI ? -0.12 : 0.03 }); });
  add('stone', [ell([0, y - 3, z0 + rz + 12], [11, 15, 6], I, 0)], (s, n, v) => ({ R: FL, v: v * 0.7 + 0.2 + glint(n, 9) * 0.6, cuts: [0.12, 0.28, 0.46, 0.64, 0.9] }), { eps: 0.6 }); add('stoneset', Array.from({ length: 12 }, (_, i) => { const g = (t) => [cos(t) * 14, y - 3 + sin(t) * 18, z0 + rz + 11]; return cone(g((i / 12) * 2 * PI), g(((i + 1) / 12) * 2 * PI), 2.8, 2.8, 0.6); }), stuff(GOLD, { sp: 0.3 }), { eps: 0.5 });
  // the pulpit, on a corbel, its rail at his chest
  const pz = z0 + rz + 8, py = y - 26; add('corbel', [cone([0, py + 8, pz], [0, py - 6, pz], 7, 21, 2)], wall({ dv: 0.1 }), { eps: 0.7 }); add('rail', Array.from({ length: 14 }, (_, i) => { const a = -0.25 + (i / 14) * (PI + 0.5), b = -0.25 + ((i + 1) / 14) * (PI + 0.5), g = (t, u) => [cos(t) * 21, py - 6 - u, pz + sin(t) * 13]; return [cone(g(a, 11), g(b, 11), 2, 2, 0.5), cone(g(a, 0), g(a, 11), 1.4, 1.4, 0.5)]; }).flat(), stuff(GOLD, { sp: 0.34 }), { eps: 0.5 });
  return { stand: [0, py - 6] };
}
const SHO = [196, -168, 10], UP = 168, FO = 172;
function arm(p, add) {
  const t = ik3(SHO, [p.h[0], -p.h[1], p.h[2]], UP, FO, [p.e[0], -p.e[1], p.e[2]]), el = t.mid, wr = t.end, d1 = V.unit(V.sub(el, SHO)), d2 = V.unit(V.sub(wr, el)), D = V.unit([p.d[0], -p.d[1], p.d[2]]);
  add('upper', [ell(SHO, [44, 42, 40], I, 0), cone(V.add(SHO, d1, 10), V.add(el, d1, -12), 38, 27, 8), ell(V.add(V.add(SHO, d1, UP * 0.52), [0, 12, 0]), [36, 30, 30], I, 14)], fat({ stretch: 1, dv: -0.03 }), { eps: 1.2, ao: 0.6 });
  add('fore', [cone(el, V.add(wr, d2, -6), 31, 21, 0), ell(V.add(el, d2, 42), [33, 31, 31], I, 12), cone(el, V.add(V.add(el, d1, 12), d2, -34), 15, 1.4, 8)], fat({ stretch: 1 }), { eps: 1.2, ao: 0.6 });
  // a tower has been taken for a cuff
  const r = V.unit(V.cross(d2, [0, 0, 1])), r2 = V.cross(d2, r), ring = (o, w, a, m, nm) => add(nm, Array.from({ length: 18 }, (_, i) => { const g = (u) => V.add(V.add(V.add(el, d2, o), r, cos(u) * w), r2, sin(u) * w); return cone(g((i / 18) * 2 * PI), g(((i + 1) / 18) * 2 * PI), a, a, 0.6); }), m, { eps: 0.6 }); ring(FO - 34, 23, 6.6, stuff(GOLD, { sp: 0.34 }), 'cuff'); ring(FO - 48, 25, 6, stuff(IRN, { sp: 0.62, w: 9, dv: 0.02 }), 'cuff2'); for (const u of [0.4, 1.2, 2, 2.8]) { const b = V.add(V.add(V.add(el, d2, FO - 58), r, cos(u) * 25), r2, sin(u) * 25); add('tur' + u, [cone(b, V.add(b, d2, -26), 6, 5, 0), cone(V.add(b, d2, -26), V.add(b, d2, -44), 7.4, 0.5, 0)], wall({ dv: 0.04 }), { eps: 0.6 }); }
  const N = p.n ? V.unit([p.n[0], -p.n[1], p.n[2]]) : V.unit(V.sub([0, 0, -1], V.mul(D, V.dot([0, 0, -1], D)))), [HO, NO] = great(V.add(wr, D, -5), D, N, p.c, 6.6, { fat: 1.12, long: 0.95, fan: 0.14, nail: 3.4 }); add('hand', HO, fat({ dv: 0.03 }), { eps: 1.2, selfSeam: 6, ao: 0.62 }); add('nails', NO, stuff(HORN, { sp: 0.5, dv: 0.05 }), { eps: 0.7 });
  return { tip: V.add(wr, D, 58), wr };
}
const STEP = stepUp([SKIN, FLESH, IRN, CLOAK, GOLD, HORN, RED, STONE, SLATE]);
export function paint(p) {
  const G = [], add = (name, solids, mat, x = {}) => { if (solids.length) G.push({ name, solids, mat, ...x }); }, r2 = (v) => v.slice(0, 2).map(Math.round); let at = {};
  if (p.part === 'back') back(p, add); else if (p.part === 'crown') { const c = crown(add); at = { stand: r2(c.stand) }; } else if (p.part === 'horns') visage(p, add, (n) => /horn/.test(n)); else if (p.part === 'arm') { const a = arm(p, add); at = { hand: r2(a.tip), wr: r2(a.wr) }; }
  else if (p.part === 'mini') { face(add, frameOf([0, 0, 0], 90 - p.turn * 50, 0), p.k, { mood: p.mood, jaw: p.jaw, fang: 0.5, horn: 0, crown: 0, hair: 0, ears: 0, dv: -0.03 }); add('bed', [ell([0, 4, -12], [17, 21, 14], I, 6)], fat({ dv: -0.12 }), { eps: 0.9 }); } else { const F = visage(p, add); at = { mouth: r2(F.mouth), eye: r2(F.eyes[0]), eye2: r2(F.eyes[1]) }; }
  const pic = new Pic().cast(G); pic.shade().tidy(p.part === 'mini' ? 2 : 4).seams(3); const f = new Frame(W, H, OX, OY); pic.bake(f.img); settle(f.img, new Set()); clipBelow(f.img, OY + 34); rim(f.img, STEP); if (p.smear) for (const [a, b, r] of p.fan || [[0, 0, 1]]) smear(f.img, p.smear.map(([x, y], i) => [x + a, y + b * i / (p.smear.length - 1)]), [VIO[1], VIO[3], VIO[5]], OX, OY, (p.smearR || 20) * r); f.finish(); return { layers: { [p.part]: f.img }, at };
}
void curl; void clamp; void max; void min;
