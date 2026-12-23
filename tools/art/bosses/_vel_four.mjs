// Velscour, All Four of Him: the fourth of his five forms (docs/VELSCOUR.md). The mountain has split, and what comes out of
// it is his head, four times, each as tall as two men, on necks like towers; each has a temper of its own and none of them
// can bear the others. Painted in PARTS: { part: 'head', who: 0 calm | 1 cross | 2 raging | 3 hurt, mood, jaw, turn }, the
// wheels a neck is strung of { part: 'neck', r, lit }, and the heap they grow out of { part: 'heap', breath }. A neck is laid by
// the module as a string of wheels, near over far. tools/art/bosses/spire.mjs bakes it. Skipped by tools/bake_packs.mjs.
// Space: x right, y down, z toward the eye; a head's middle on (0, 0); the heap's foot on y = 0.
import { clamp } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, stage } from './_solid.mjs';
import { crack, noise, settle, stepUp, rim } from './_figure.mjs';
import { face, stuff, glint, glassy, curl, SKIN, CLOAK, VIO, HORN, GOLD, FL, RED, FLESH } from './_velscour.mjs';
import { fat } from './_vel_mount.mjs';
const { sin, cos, abs, max, min, PI, hypot } = Math;
export const W = 520, H = 420, OX = 260, OY = 250;
const Pic = stage(W, H, OX, OY), IRN = PAL.BOSSES_4.sable, I = { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, STONE = PAL.ENV.stone, COLD = PAL.HERO.smear, K = 5;
export const BASE = { part: 'head', who: 0, mood: 'calm', jaw: 0, turn: 0.72, hd: 0, roll: 0, hot: 0, weep: 0, r: 30, lit: 0, breath: 0, split: 1, glass: 0, look: 0, blow: 0 };
export const P = (o) => ({ ...BASE, ...o });
// what each has: the calm one the crown, and both horns; the cross one a horn broken short and a heavy brow; the raging
// one two pairs, and fire; the one who is hurt his hair in his eyes, and black glass for tears
// (and a face each: the calm one's is the face he has always had; the cross one's nose has been broken and his brow is a shelf;
// the raging one's eyes start, his nose is snub and his chin comes at you; all of the hurt one's hangs)
const OWN = [{}, { nose: [13.8, 0.8, 13.9, -4.6, 1.3], ridge: 1.55, lidk: 0.62, chin: [8.6, -12.2, 1.35] }, { nose: [11.4, -1.4, 14.2, -2.2, 1.35], ridge: 0.9, lidk: 1.45, chin: [11, -11.6, 0.86], skin: FLESH }, { nose: [12, -1.6, 14.6, -6, 0.95], ridge: 0.8, lidk: 1.1, chin: [7.8, -12.6, 0.8] }];
function head(p, add) {
  const w = p.who, fr = frameOf([0, 0, 0], 90 - p.turn * 74, p.hd, [0, 0, 0], p.roll), at = (f, u, r) => fr.at(f * K, u * K, r * K), dv = [0.06, 0.03, 0.02, 0.05][w];
  const F = face(add, fr, K, { mood: p.mood, jaw: p.jaw, fang: [1.2, 1.7, 2.6, 1][w], horn: w === 0 ? 0.8 : 0, hair: [1, 0.8, 1.25, 1.35][w], crown: w === 0 ? 0.62 : 0, tip: 2, veins: 1, hot: p.hot, weep: p.weep, dv, blow: p.blow + [0, 0, 26, 0][w], ears: 1, eyes: [FL, FL, FL, PAL.BOSSES_1.soul][w], ...OWN[w] });
  const ringed = (h) => { const own = (q) => { let b = 1e9, t = 0; for (const c of h) { const v = V.sub(q, c.a), u = clamp(V.dot(v, c.d) / c.l2), d = hypot(v[0] - c.d[0] * u, v[1] - c.d[1] * u, v[2] - c.d[2] * u); if (d < b) { b = d; t = c.t0 + u / h.length; } } return t; }; return stuff(HORN, { sp: 0.3, w: 14, k: 1.05, dv: 0.02, line: (q) => { const t = own(q) * (h.rings || 16), u = t - Math.floor(t); return u < 0.16 ? -2 : u < 0.3 ? 1 : 0; } }); };
  const horn = (nm, pts, n, rings, stub) => { const h = curl((x, y, z) => at(x, y, z), pts.map(([f, u, r, w2]) => [f, u, r, w2]), n, K); h.rings = rings; add(nm, h, ringed(h), { eps: 0.9 }); if (stub) { const e = pts[pts.length - 1], q = at(e[0], e[1], e[2]); const m = pts[pts.length - 2], b = at(m[0], m[1], m[2]), dx = q[0] - b[0], dy = q[1] - b[1], l = hypot(dx, dy) || 1, d = [dx / l, dy / l, 0], o = [-d[1], d[0], 0]; add(nm + 'b', [0, 1, 2, 3].map((i) => { const f = V.add(q, V.mul(o, (i - 1.5) * 8.5)); return cone(V.add(f, V.mul(d, 7)), V.add(V.add(f, V.mul(d, [20, 32, 23, 28][i])), V.mul(o, (i - 1.5) * 2)), 7.5, 0.8, 2); }), stuff(PAL.ARMS.ivory, { dv: -0.12 }), { eps: 0.6 }); } };
  if (w === 1) { for (const s of [1, -1]) horn('ram' + s, s > 0 ? [[-4, 9, 6, 3.6], [-11, 13, 9 * s, 3.8], [-15, 20, 10, 3.6]] : [[-4, 9, -6, 3.6], [-12, 13, -9, 3.7], [-18, 6, -13, 3.3], [-14, -4, -15, 2.6], [-4, -6, -15, 1.7], [3, -1, -14.6, 0.4]], s > 0 ? 6 : 16, s > 0 ? 6 : 16, s > 0); }
  if (w === 2) for (const s of [1, -1]) { horn('up' + s, [[-3, 10, 5.6 * s, 3.4], [-8, 18, 9 * s, 3.2], [-7, 27, 12 * s, 2.4], [0, 34, 13 * s, 0.4]], 12, 13); horn('low' + s, [[-5, 6, 7.6 * s, 2.7], [-11, 5, 12 * s, 2.6], [-10, -3, 15.6 * s, 2], [-2, -8, 15.6 * s, 0.3]], 10, 11); }
  if (w === 3) for (const s of [1, -1]) horn('droop' + s, [[-5, 8, 6 * s, 3.2], [-12, 9, 10 * s, 3.1], [-17, 1, 12 * s, 2.6], [-17, -9, 12 * s, 1.8], [-12, -15, 11.4 * s, 0.4]], 14, 14);
  // the skull under the skin of the raging one; and the necks' upper ends, which the wheels run into
  if (w === 2) add('flames', [[1, 2, 6], [-1, -3, 10], [-3, 1, 13], [-5, -2, 11], [-7, 3, 9], [-9, 0, 7], [-4, 4, 8]].flatMap(([f, r, l], i) => { const s = (i % 2 ? 1 : -1) * 1.5, b = p.blow * 0.12; return [cone(at(f, 11, r), at(f - 1.6 - s - b, 11 + l * 0.52, r), 7.5, 5.4, 3), cone(at(f - 1.6 - s - b, 11 + l * 0.52, r), at(f - 2.6 + s - b * 2.2, 12.6 + l, r), 5.4, 0.5, 2)]; }), (q, n, v) => { const [f, u, r] = V.mul(fr.inv(q), 1 / K), e = u + abs(((f * 0.5 + r * 0.2 + 40) % 2) - 1) * 3; void n; return { R: FL, v, i: e > 20 ? 1 : e > 17 ? 2 : e > 14.4 ? 3 : 4, fix: 1 }; }, { eps: 0.6, selfSeam: 4 });
  if (w === 3 || w === 1) { const S = []; for (let i = 0; i < 5; i++) { const r = (i - 2) * 2.7; S.push(cone(at(4, 12, r * 0.8), at(8.4, 6.6 - (i % 2) * 1.6, r), 6, 5, 3), cone(at(8.4, 6.6 - (i % 2) * 1.6, r), at(10 + (w === 3 ? 0.4 : -0.6), (w === 3 ? -1 - (i % 3) * 2.6 : 5), r * 1.06), 5, 0.6, 2)); } if (w === 3) add('fringe', S, stuff(PAL.PHOBOS.black, { sp: 0.5, w: 9, dv: 0.03 }), { eps: 0.8, selfSeam: 3 }); else add('pate', [ell(at(-2.6, 8, 0), [10 * K, 6.6 * K, 8.8 * K], fr, 0)], stuff(PAL.PHOBOS.black, { sp: 0.5, w: 9, dv: 0.04, line: (q) => (noise(q[0] * 0.05, q[1] * 0.02 + q[2] * 0.2, 9) > 0.66 ? -1 : 0) }), { keep: (x, y, z) => { const [f, u] = fr.inv([x, y, z]); return u / K > 7 + clamp(f / K, 0, 9) * 0.32; } }); }
  if (p.glass) add('shards', [[-6, 9, 3, -30, -50], [3, -2, 9, 40, -20], [-2, 13, -2, 6, -58]].slice(0, p.glass).map(([f, u, r, dx, dy]) => cone(at(f, u, r), V.add(at(f, u, r), [dx, dy, 26]), 11, 0.7, 0)), glassy({ size: 10, lit: 0.22, dv: 0.06 }), { eps: 0.6 });
  add('root', [cone(at(-3, -3, 0), at(-8.4, -9.6, 0), 6.2 * K, 5 * K, 6)], fat({ dv: -0.14, stretch: 1 }), { eps: 1 });   // (the nape: the wheels run into it)
  return { ...F, nape: at(-7.6, -8, 0) };
}
// a wheel of neck: a roll of fat with a ridge of glass or a stud of his old plate on the far side of it
function neck(p, add) { const r = p.r; add('roll', [ell([0, 0, 0], [r, r * 0.62, r], I, 0), ell([0, r * 0.22, 0], [r * 0.93, r * 0.6, r * 0.93], I, 3)], (q, n, v) => { if (p.hot) { const u = q[1] + sin(q[0] * 0.19 + p.r) * 2.6, h = noise(q[0] * 0.06 + p.r, 3, 7), d = abs(((u + 60) % 13) - 6.5); if (d < 2.4 * h + 0.3 && h > 0.3) return { R: FL, v, i: d < 0.7 ? 4 : d < 1.5 ? 2 : 1, fix: 1 }; } return fat({ dv: [-0.02, -0.16][p.lit], stretch: 1 })(q, n, v); }, { eps: 1 }); }   // (hot: what is coming up it shows through the skin)
function heap(p, add) {
  const b = p.breath, sp = p.split; const wreck = []; for (let i = -7; i <= 7; i++) wreck.push(box([i * 30, -3 - ((i * 13 + 91) % 4) * 3, 84 - abs(i) * 6], [22, 6 + ((i * 7 + 70) % 3) * 4 + abs(i), 20], { F: [cos(sin(i * 2.3) * 0.5), sin(sin(i * 2.3) * 0.5), 0], U: [sin(sin(i * 2.3) * 0.5), -cos(sin(i * 2.3) * 0.5), 0], N: [0, 0, 1] }, 1.5, 1.5)); add('wreck', wreck, (q, n, v) => { const [d] = crack(q[0], q[1] + q[2] * 0.4, 17, 12); void n; return { R: STONE, v: v * 0.58 + (d < 0.7 ? -0.12 : 0), d: d < 0.5 ? -1 : 0 }; }, { keep: (x, y) => y < 0.4 });
  const M = []; for (const [x, y, z, rx, ry, rz] of [[0, -58, 0, 126, 72 + b * 2, 74], [-100, -44, 6, 84, 54 + b, 66], [100, -44, 6, 84, 54 + b, 66], [-172, -20, 0, 58, 34, 52], [172, -20, 0, 58, 34, 52], [-84, -20, 60, 62, 28, 42], [92, -20, 60, 60, 28, 42]]) M.push(ell([x, y, z], [rx, ry, rz], I, 12)); add('mass', M, fat({ stretch: 1 }), { eps: 1.1, ao: 0.6, keep: (x, y) => y < 0.4 });
  // where the necks come up: collars of torn skin with gold still in them
  for (const [i, [x, y, r]] of [[-140, -72, 42], [-52, -112, 46], [48, -114, 46], [136, -74, 42]].entries()) { const T = []; for (let j = 0; j < 14; j++) { const a = (j / 14) * 2 * PI, c = ((j + 1) / 14) * 2 * PI, q = (t, d = 0, u = 0) => [x + cos(t) * (r + d), y + sin(t) * (r * 0.32) - u - b, sin(t) * r * 0.8 + 6]; T.push(cone(q(a), q(c), 8.5, 8.5, 3)); if (j % 2) T.push(cone(q(a), q(a, 10, 17 + (j % 3) * 5), 7.5, 0.8, 3)); } add('collar' + i, T, fat({ dv: 0.02 }), { eps: 0.9 }); add('hole' + i, [ell([x, y - b, 0], [r - 2, r * 0.3, r * 0.7], I, 0)], () => ({ R: RED, v: 0, i: 0, fix: 1 }), { eps: 0.5 }); }
  // ribs of him through it, with what burns inside; the belly's old mouth, slack; the boots
  add('ribs', [-1, 1].flatMap((s) => [0, 1, 2, 3].map((i) => { const x = s * (12 + i * 24), h = 98 - i * 12; return [cone([x, -h, 80 - i * 5], [x + s * 13, -h * 0.56, 102 - i * 7], 6.4, 6.6, 1), cone([x + s * 13, -h * 0.56, 102 - i * 7], [x + s * 3, -h * 0.16, 108 - i * 7], 6.6, 1, 1)]; }).flat()), stuff(PAL.ARMS.ivory, { dv: -0.1, sp: 0.16 }), { eps: 0.6 }); add('fire', [ell([0, -48, 66], [94, 44, 26], I, 0)], (q, n, v) => { const d = hypot(q[0] / 96, (q[1] + 48) / 46) + (noise(q[0] * 0.06, q[1] * 0.06 + b, 61) - 0.5) * 0.7; void n; return { R: VIO, v, i: d < 0.34 ? 4 : d < 0.52 ? 3 : d < 0.72 ? 2 : d < 0.9 ? 1 : 0, fix: 1 }; }, { eps: 0.5 });
  add('glass', [[-178, 34, -0.3], [-104, 46, -0.5], [-72, 30, 0.1], [100, 44, 0.4], [176, 38, 0.35], [76, 26, -0.2]].map(([x, l, t]) => cone([x, -20, 48], [x + t * l, -30 - l, 52], 10, 0.6, 0)), glassy({ size: 10, lit: 0.2, dv: 0.05 }), { eps: 0.6 });
  for (const s of [-1, 1]) add('boot' + s, [cone([s * 118, -28, 66], [s * 126, -14, 78], 11, 6.4, 0), cone([s * 126, -14, 78], [s * 136, -10, 86], 6.6, 5, 2), cone([s * 126, -14, 78], [s * 119, -8, 76], 5, 4.4, 2)], stuff(IRN, { sp: 0.62, w: 9, dv: 0.04 }), { eps: 0.6 });
  const cl = []; for (let i = 0; i < 9; i++) { const x = -196 + i * 9; cl.push(cone([x, -30 + (i % 3) * 3, 30], [x - 6, -3, 44], 7, 6, 4)); } add('cloakrag', cl, stuff(CLOAK, { dv: -0.04 }), { eps: 0.8, selfSeam: 4, keep: (x, y) => y < 0.4 }); void sp; void GOLD; void COLD; void FLESH; void glint;
}
const STEP = stepUp([SKIN, FLESH, IRN, CLOAK, GOLD, HORN, RED, STONE]);
// (dim: a step down every ramp, for the ones whose turn it is not)
const DOWN = stepUp([SKIN, FLESH, GOLD, HORN, FL, PAL.PHOBOS.black, PAL.ARMS.ivory, PAL.BOSSES_1.soul].map((r) => [...r].reverse()));
export function paint(p) {
  const G = [], add = (name, solids, mat, x = {}) => { if (solids.length) G.push({ name, solids, mat, ...x }); }, r2 = (v) => v.slice(0, 2).map(Math.round); let at = {};
  if (p.part === 'head') { const F = head(p, add); at = { mouth: r2(F.mouth), eye: r2(F.eyes[0]), eye2: r2(F.eyes[1]), top: r2(F.top), nape: r2(F.nape) }; } else if (p.part === 'neck') neck(p, add); else heap(p, add);
  const pic = new Pic().cast(G); pic.shade().tidy(3).seams(3); const f = new Frame(W, H, OX, OY); pic.bake(f.img); settle(f.img, new Set()); if (p.part === 'heap') clipBelow(f.img, OY + 1); rim(f.img, STEP); if (p.dim) for (let k = 0; k < f.img.d.length; k++) { const c = DOWN.get(f.img.d[k]); if (c !== undefined) f.img.d[k] = c; } f.finish(); return { layers: { [p.part]: f.img }, at };
}
void max; void min;
