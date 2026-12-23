// Velscour, the Larger Still: the third of his five forms (docs/VELSCOUR.md). A mountain of him on what is left of his
// throne: six arms, a second mouth across the belly with black glass for teeth, his armour burst and grown into the fat;
// and two small feet that do not reach the floor. He sits and faces out; what he does he does with his arms, on either hand.
// Painted in PARTS that the module puts together: { part: 'body' } the trunk, belly and throne (gape 0..1, breath, choke),
// { part: 'head' } (turn -1..1, mood, jaw), { part: 'arm', s: 0..2, h: [x, height, z] ... } one arm of the right-hand three
// (the module turns it over for the left). tools/art/bosses/spire.mjs bakes it. Skipped by tools/bake_packs.mjs.
// Space: x right, y down, z toward the eye, the dais on y = 0, his middle on x = 0.
import { clamp } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, stage } from './_solid.mjs';
import { crack, noise, settle, stepUp, rim, smear } from './_figure.mjs';
import { face, swathe, great, stuff, glint, glassy, SKIN, CLOAK, VIO, HORN, GOLD, FL, RED, FLESH, GLASS } from './_velscour.mjs';
const { sin, cos, abs, sqrt, max, min, PI } = Math;
export const W = 660, H = 470, OX = 330, OY = 440;
const Pic = stage(W, H, OX, OY), IRN = PAL.BOSSES_4.sable, I = { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, STONE = PAL.ENV.stone;
export const BASE = { part: 'body', gape: 0, breath: 0, choke: 0, hurt: 0, turn: 0, mood: 'hard', jaw: 6, hot: 0, hd: 0, drop: 0, s: 0, h: [170, 40, 60], e: [1, 0.6, 0.3], c: 1, d: [0.2, -1, 0.1], n: null, cup: 0 };
export const P = (o) => ({ ...BASE, ...o });
// the fat of him: pale, violet in the folds, veins under it, stretched where it has grown too fast
export const fat = (o = {}) => (q, n, v) => { const b = noise(q[0] * 0.03 + 9, q[1] * 0.03, 41), [d] = o.stretch ? crack(q[0] * 0.55 + sin(q[1] * 0.05) * 6, q[1] * 0.16, 9, 43) : [9], vein = abs(noise(q[0] * 0.035 + 3, q[1] * 0.035 + q[2] * 0.02, 44) - 0.5) < 0.011; const s = o.line ? o.line(q, n) : 0; return { R: SKIN, v: v * 0.9 + (b - 0.5) * 0.16 + glint(n, 12) * 0.22 + (o.dv || 0) - 0.03, cuts: [0.14, 0.32, 0.52, 0.72, 0.95], d: s || (d < 0.5 && b > 0.54 && v > 0.46 ? 1 : 0) || (vein ? -1 : 0), fix: !!(s || vein) }; };
const plate = (dv = 0) => stuff(IRN, { sp: 0.62, w: 9, k: 0.88, dv }), gold = (dv = 0) => stuff(GOLD, { sp: 0.3, w: 16, dv });
export const SH = [[82, -124, 4], [102, -94, 30], [108, -62, 50]];

function body(p, add) {
  const b = p.breath, g = p.gape, BX = 124 + b * 2, BY = 70 + b * 3, BZ = 96 + b * 3, by = -66 - b, my = -60, surf = (x, y) => BZ * sqrt(max(0, 1 - (x / BX) ** 2 - ((y - by) / BY) ** 2));
  // the throne: he has sat on it
  const wreck = []; for (const [x, w, h, z, t] of [[-104, 30, 20, 34, -0.3], [-62, 34, 13, 78, 0.2], [96, 34, 22, 30, 0.35], [58, 30, 12, 80, -0.15], [0, 60, 14, 40, 0], [-134, 18, 34, 0, -0.55], [136, 16, 40, -6, 0.5]]) wreck.push(box([x, -h * 0.5, z], [w, h * 0.55, 20], { F: [cos(t), sin(t), 0], U: [sin(t), -cos(t), 0], N: [0, 0, 1] }, 1.5, 1.5));
  add('wreck', wreck, (q, n, v) => { const [d] = crack(q[0], q[1] + q[2] * 0.4, 17, 12); return { R: STONE, v: v * 0.62 + (d < 0.7 ? -0.12 : 0), d: d < 0.5 ? -1 : 0 }; }, { keep: (x, y) => y < 0.4 });
  add('finials', [[-146, -46, -4, -20, -34], [150, -56, -10, 22, -36], [-112, -26, 52, -18, -22], [118, -24, 48, 16, -26]].flatMap(([x, y, z, dx, dy]) => [cone([x, y, z], [x + dx, y + dy, z], 5, 0.5, 0), ell([x, y, z], [6.4, 5, 6], I, 0)]), gold(-0.04));
  // the cloak he has outgrown: it hangs off the back of him to either side
  const cl = []; for (let i = -9; i <= 9; i++) { const x0 = i * 9.4, x1 = i * 17.4, d = abs(i); cl.push(cone([x0, -146 + d * 1.6, -20 - d], [x1, -76 + (d % 2) * 5, -26], 9, 10, 6), cone([x1, -76 + (d % 2) * 5, -26], [x1 * 1.06, -10 - ((i * 7 + 70) % 5) * 5, -24], 10, 6, 5)); } add('cape', cl, stuff(CLOAK, { sp: 0.14, dv: -0.1 }), { eps: 1, selfSeam: 6, keep: (x, y) => y < 0.4 });
  add('collar', [-1, 1].flatMap((s) => [0, 1, 2, 3].map((i) => cone([s * (30 + i * 11), -136, -6 - i * 2], [s * (48 + i * 15), -196 + i * 17, -20], 8, 1.6, 6))), stuff(CLOAK, { dv: -0.04, sp: 0.1 }), { eps: 0.8 });
  // belly, breasts, flanks: the folds are where they meet
  const hole = g > 0.03 ? [ell([0, my, BZ * 0.92], [70 + g * 6, 3 + g * 31, 64], I, 0)] : [];
  const roll = (y, rx, ry, rz, z) => ell([0, y, z], [rx, ry, rz], I, 5);
  add('belly', [ell([0, by, 0], [BX, BY, BZ], I, 0), ell([-66, -36, 34], [62, 38, 52], I, 9), ell([66, -36, 34], [62, 38, 52], I, 9)], fat({ stretch: 1 }), { holes: hole, eps: 1.1, ao: 0.6, keep: (x, y) => y < 0.4 });
  add('chest', [ell([-36, -112 - b, 50], [46, 25, 38], I, 0), ell([36, -112 - b, 50], [46, 25, 38], I, 4), ell([0, -120 - b, 20], [94, 27, 44], I, 6), roll(-132 - b, 62, 19, 36, 26)], fat({ stretch: 1, line: (q) => { for (const s of [-1, 1]) if (Math.hypot((q[0] - s * 44) * 1.1, q[1] + 105) < 3.6) return -1; return 0; } }), { eps: 1, ao: 0.6 });
  add('flanks', [-1, 1].flatMap((s) => [ell([s * 98, -92, 18], [34, 26, 40], I, 6), ell([s * 108, -60, 32], [32, 25, 42], I, 6)]), fat({ dv: -0.03 }), { eps: 1, ao: 0.6 });
  for (const s of [-1, 1]) for (const [i, a] of SH.entries()) add('stump' + s + i, [ell([a[0] * s, a[1], a[2]], [27 - i, 26 - i, 26], I, 0)], fat({ dv: -0.02 }), { eps: 1 });
  // what is left of the plate: a gorget burst, a tasset, the belt, all grown in
  add('shell', [ell([-52, -124 - b, 74], [21, 17, 12], I, 0), cone([-68, -118, 76], [-34, -112, 88], 5, 3, 3)], (q, n, v) => (abs(Math.hypot((q[0] + 52) / 21, (q[1] + 124 + b) / 17) - 0.86) < 0.1 ? gold()(q, n, v) : plate(0.03)(q, n, v)), { eps: 0.6 }); add('shell2', [ell([100, -84, 60], [17, 20, 13], I, 0)], plate(0), { eps: 0.6 });
  const bl = []; for (let i = -10; i <= 10; i++) { const x = i * 11.4; if (abs(i) < 2) continue; const y = -20 + abs(i) * -0.9; bl.push(ell([x, y, surf(x, y) - 1 + 34 * (1 - abs(x) / 130) * 0.3], [7, 5.4, 4], I, 2)); } add('belt', bl, gold(-0.02), { eps: 0.6 });
  add('gem', [ell([4, -99 - b, 91], [7, 9.5, 5], I, 0)], (q, n, v) => ({ R: FL, v: v * 0.7 + 0.2 + glint(n, 9) * 0.6, cuts: [0.12, 0.28, 0.46, 0.64, 0.9] }), { eps: 0.5 }); add('gemset', Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 2 * PI, c = ((i + 1) / 9) * 2 * PI, q = (t) => [4 + cos(t) * 9.4, -99 - b + sin(t) * 12, 90]; return cone(q(a), q(c), 2, 2, 0.5); }), gold(), { eps: 0.4 });
  // the second mouth: lips, teeth of black glass and of tusk, and what is behind them
  const gx = 72 + g * 6, gy = 2.4 + g * 31, lipn = 26, L = []; for (let i = 0; i < lipn; i++) { const q = (t) => { const x = cos(t) * gx, y = my + sin(t) * gy - (1 - g) * 7 * (1 - (x / gx) ** 2) * -1; return [x, y, min(surf(x, y) + 1, BZ) + 1]; }, a = (i / lipn) * 2 * PI, c = ((i + 1) / lipn) * 2 * PI, w = 4.6 - g * 0.8; L.push(cone(q(a), q(c), w, w, 2)); }
  add('lips', L, (q, n, v) => ({ R: FLESH, v: v * 0.86 + glint(n, 10) * 0.4 - 0.12, cuts: [0.14, 0.3, 0.48, 0.68, 0.92] }), { eps: 0.6 });
  if (g > 0.03) add('gullet', [ell([0, my, 18], [86, 10 + g * 40, 44], I, 0)], (q, n, v) => { const d = Math.hypot(q[0] / 70, (q[1] - my) / (6 + g * 34)), w = noise(q[0] * 0.07, q[1] * 0.07 + b, 51), t = 1.02 - d + (w - 0.5) * 0.5; void n; return p.choke ? { R: RED, v, i: t > 0.7 ? 1 : 0, fix: 1 } : { R: VIO, v, i: t > 0.8 ? 4 : t > 0.58 ? 3 : t > 0.36 ? 2 : t > 0.12 ? 1 : 0, fix: 1 }; }, { eps: 0.5 });
  const T = [], TG = []; for (let i = 0; i < 15; i++) { const t = (i - 7) / 7.6, x = t * gx, up = sqrt(max(0, 1 - t * t)) * gy, l = (9 + ((i * 5) % 4) * 3) * (0.55 + g * 0.75), z = min(surf(x, my), BZ) - 3; const y0 = my - up - 1, y1 = my + up + 1; if (g > 0.03 || i % 2) { (i % 3 ? T : TG).push(cone([x, y0, z], [x * 0.98, y0 + l, z + 3], 3.8, 0.4, 0)); (i % 3 === 1 ? TG : T).push(cone([x + 4, y1, z], [x + 4, y1 - l * 0.86, z + 3], 3.6, 0.4, 0)); } }
  add('teeth', T, stuff(PAL.ARMS.ivory, { dv: -0.08, sp: 0.2 }), { eps: 0.4 }); add('glassteeth', TG, glassy({ size: 6, lit: 0.24, dv: 0.05 }), { eps: 0.4 });
  if (p.choke) add('stuckglass', [[-22, -26, 0.4], [6, -34, -0.12], [30, -22, -0.5]].map(([x, l, t]) => cone([x, my + 8, 62], [x + t * -60, my + l, 128], 9, 0.6, 0)), glassy({ size: 9, lit: 0.2, dv: 0.06 }), { eps: 0.5 });
  // and the feet, which do not reach
  for (const s of [-1, 1]) { const k = [s * 91, -28, 104], a = [s * (95 + p.hurt * 3), -14, 110], f = [s * (104 + p.hurt * 4), -8 - p.hurt * 4, 119]; add('ham' + s, [cone([s * 62, -26, 52], k, 22, 14, 0)], fat({ dv: 0.02 }), { eps: 0.9 }); add('boot' + s, [cone(k, a, 11, 6.4, 0), cone(a, f, 6.6, 5, 2), cone(a, [s * 89, -8, 108], 5, 4.6, 2)], plate(0.05), { eps: 0.6 }); add('bootrim' + s, Array.from({ length: 8 }, (_, i) => { const q = (t) => [k[0] + cos(t) * 11.6, -25 + sin(t) * 2.4, k[2] + 2 + sin(t) * 9]; return cone(q((i / 8) * 2 * PI), q(((i + 1) / 8) * 2 * PI), 2, 2, 0.4); }), gold(), { eps: 0.4 }); }
}
function head(p, add) {
  const y = p.drop, o = [p.turn * 9, -168 + y, 66], fr = frameOf(o, 90 - p.turn * 46, p.hd - 4, [0, 0, 0], p.roll || 0);
  // chins: three of them
  add('chins', [ell([p.turn * 10, -128 + y * 0.8, 58], [32, 12, 29], I, 0), ell([p.turn * 7, -118 + y * 0.6, 58], [42, 12, 32], I, 3), ell([p.turn * 4, -108 + y * 0.3, 54], [52, 13, 34], I, 3), cone([p.turn * 6, -150 + y, 40], [0, -118, 34], 26, 34, 6)], fat({ dv: 0.05 }), { eps: 0.8, ao: 0.6, keep: (x, y) => y < -100 - 5 * sqrt(max(0, 1 - (x / 56) ** 2)) * -1 });
  return face(add, fr, 2.9, { mood: p.mood, jaw: p.jaw, fang: 1.6, horn: 1, hair: 0.9, hot: p.hot, crown: 0.6, tip: 2, veins: 1, dv: 0.09, blow: p.blow || 0 });
}
const UP = 98, FO = 104;
// an arm of his from the shoulder to the cuff, whatever its size: the cap of the shoulder, the biceps on the side it bends to
// and the slack of the underarm on the other, a hard elbow, a forearm that swells below it and runs in to the wrist. A: the
// shoulder; el, wr; w: half the thickness of the upper arm; dv: how dark. Used for the last of him too
export function brawn(add, A, el, wr, w, o = {}) {
  const d1 = V.unit(V.sub(el, A)), d2 = V.unit(V.sub(wr, el)), L1 = V.len(V.sub(el, A)), L2 = V.len(V.sub(wr, el)), s0 = V.sub(d2, V.mul(d1, V.dot(d1, d2))), s = V.len(s0) > 0.05 ? V.unit(s0) : [0, -1, 0], z = V.unit(V.cross(d1, s)), F1 = { F: d1, U: s, N: z }, s2a = V.sub(V.mul(d1, -1), V.mul(d2, -V.dot(d1, d2))), s2 = V.len(s2a) > 0.05 ? V.unit(s2a) : [0, -1, 0], F2 = { F: d2, U: s2, N: V.unit(V.cross(d2, s2)) }, at = (t, u, v = 0) => V.add(V.add(V.add(A, d1, L1 * t), s, w * u), z, w * v), be = (t, u) => V.add(V.add(el, d2, L2 * t), s2, w * u), dv = o.dv || 0, m = (e = 0) => fat({ stretch: 1, dv: dv + e });
  add('upper' + (o.n || ''), [cone(at(0.1, 0), at(0.96, 0), w * 0.8, w * 0.6, 2), ell(at(0.54, 0.4), [L1 * 0.27, w * 0.62, w * 0.72], F1, w * 0.2), ell(at(0.5, -0.5), [L1 * 0.3, w * 0.54, w * 0.66], F1, w * 0.24), ell(at(0.1, 0.04), [w * 1.12, w * 1.08, w * 1.02], F1, w * 0.3), cone(at(0.16, 0.16), at(0.4, 0.06), w * 0.8, w * 0.34, w * 0.36)], (q, n, v) => { const u = V.dot(V.sub(q, A), d1) / L1, r = V.dot(V.sub(q, A), s) / w; return { ...m()(q, n, v), ...(abs(u - 0.36 - abs(r) * 0.12) < 0.012 && r > -0.7 ? { d: -1, fix: true } : {}) }; }, { eps: 1, ao: 0.66 });   // (the line where the shoulder's cap comes down on the arm)
  add('fore' + (o.n || ''), [cone(el, V.add(wr, d2, -4), w * 0.6, w * 0.46, 2), ell(be(0.26, 0.2), [L2 * 0.26, w * 0.58, w * 0.66], F2, w * 0.24), ell(be(0.3, -0.22), [L2 * 0.24, w * 0.5, w * 0.6], F2, w * 0.24)], m(0.02), { eps: 1, ao: 0.66 });
  add('elbow' + (o.n || ''), [ell(el, [w * 0.62, w * 0.62, w * 0.62], F2, 0), cone(el, V.add(V.add(el, d1, w * 0.62), d2, -w * 0.66), w * 0.42, w * 0.05, w * 0.2)], m(0.04), { eps: 1, ao: 0.6 });
  return { d1, d2 };
}
function arm(p, add) {
  const A = SH[p.s], k = 1 - p.s * 0.06, t = ik3(A, [p.h[0], -p.h[1], p.h[2]], UP * k, FO * k, [p.e[0], -p.e[1], p.e[2]]), el = t.mid, wr = t.end, d1 = V.unit(V.sub(el, A)), d2 = V.unit(V.sub(wr, el)), D = V.unit([p.d[0], -p.d[1], p.d[2]]);
  const dv = p.s === 0 ? -0.13 : 0; brawn(add, A, el, wr, 25 * k, { dv });   // (the high pair are behind the rest, and a step darker)
  const r = V.unit(V.cross(d2, [0, 0, 1])), r2 = V.cross(d2, r), ring = (o, w, a, m, nm) => add(nm, Array.from({ length: 14 }, (_, i) => { const q = (u) => V.add(V.add(V.add(el, d2, o), r, cos(u) * w), r2, sin(u) * w); return cone(q((i / 14) * 2 * PI), q(((i + 1) / 14) * 2 * PI), a, a, 0.5); }), m, { eps: 0.4 }); ring(FO * k - 20, 13.4 * k, 4, gold(), 'cuff'); ring(FO * k - 29, 14.6 * k, 3.4, plate(0.04), 'cuff2');
  const N = p.n ? V.unit([p.n[0], -p.n[1], p.n[2]]) : V.unit(V.sub([0, 0, -1], V.mul(D, V.dot([0, 0, -1], D)))), hk = 3.9 * k, [HO, NO] = great(V.add(wr, D, -3), D, N, p.c, hk, { fat: 1.16, long: 0.86, fan: 0.13, nail: 2.6 });
  add('hand', HO, fat({ dv: 0.02 + dv * 0.6 }), { eps: 0.9, selfSeam: 4, ao: 0.62 }); add('nails', NO, stuff(PAL.BOSSES_4.blackPlate, { sp: 0.5, dv: 0.05 }), { eps: 0.5 });
  if (p.cup) { const c = V.add(V.add(wr, D, 50), N, 9); add('cup', [cone(V.add(c, [0, -9, 0]), V.add(c, [0, 0, 0]), 7, 4, 0), cone(c, V.add(c, [0, 9, 0]), 1.6, 1.6, 1), ell(V.add(c, [0, 10, 0]), [5, 1.6, 5], I, 0.5)], gold(0.04), { eps: 0.4 }); }
  return { wr, el, tip: V.add(wr, D, 34) };
}
const STEP = stepUp([SKIN, FLESH, IRN, CLOAK, GOLD, HORN, RED, STONE]);
export function paint(p) {
  const G = [], add = (name, solids, mat, x = {}) => { if (solids.length) G.push({ name, solids, mat, ...x }); }; let at = {}; const r2 = (v) => v.slice(0, 2).map(Math.round);
  if (p.part === 'body') body(p, add); else if (p.part === 'head') { const F = head(p, add); at = { mouth: r2(F.mouth), eye: r2(F.eyes[0]), top: r2(F.top) }; } else { const a = arm(p, add); at = { hand: r2(a.tip), wr: r2(a.wr) }; }
  const pic = new Pic().cast(G); pic.shade().tidy(3).seams(3); const f = new Frame(W, H, OX, OY); pic.bake(f.img); settle(f.img, new Set()); if (p.part !== 'arm' || !p.over) clipBelow(f.img, OY + 1); rim(f.img, STEP); if (p.swathe) swathe(f.img, p.swathe, p.swatheR || 24, OX, OY); if (p.smear) for (const [a, b, r] of p.fan || [[0, 0, 1]]) smear(f.img, p.smear.map(([x, y], i) => [x + a, y + b * i / (p.smear.length - 1)]), [VIO[1], VIO[3], VIO[5]], OX, OY, (p.smearR || 12) * r); f.finish(); return { layers: { [p.part]: f.img }, at };
}
void clamp; void GLASS;
