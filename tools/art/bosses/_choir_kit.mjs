// What goes with the Homunculus Choir and is not the vessel: its three legs, at sixty-four headings (thigh from the knee up, shin from the ankle up), their
// joints and their lion's paws; the notes, the staves they hang on, the blast; what it spits and spills; the organ pipes of its chorus and the boards they break; the pan of coals and what pours out of it; and, for its end, the glass in pieces, the
// organ on the floor and the three themselves, out of it at last. Every angle is modelled; nothing here is a turned or scaled picture. Skipped by tools/bake_packs.mjs.
import { C, hash, Img, clamp, lerp } from '../px.mjs';
import { Frame } from '../rig.mjs';
import { V, cone, box, ell, stage, frameOf, rad } from './_solid.mjs';
import { rim, settle, noise } from './_figure.mjs';
import { STEP, KEEP, metal, stuff, BRASS, BRONZE, TIN, GOLD, IRON, RED, LQ, GLASS, FIRE, SKIN, LINEN, WOOD, soloist, paint, P, OX, OY } from './_choir.mjs';
const { sin, cos, abs, PI, max, min, floor, hypot, round, sqrt, atan2 } = Math, TAU = 2 * PI, num = (c) => (typeof c === 'number' ? c : C(c));
export const NA = 64, THIGH = 58, SHIN = 66;
function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(o.tidy ?? 2).seams(o.seam ?? 1.4), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); F.finish(); settle(L, KEEP); return F; }
const put = (pk, name, F, row) => pk.put(name, F.img, F.ox, F.oy, row), into = (G) => (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });
const ringOf = (o, A, B, r, w, n = 12) => Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r * sin(g)); return cone(q(a), q(b), w, w, 0); });
// a far limb is the same limb two tones down: it stands behind the lamp-light of the glass
const dusk = (m) => (q, n, v) => { const o = m(q, n, v - 0.26); return o.fix ? { ...o, i: max(0, o.i - 1) } : o; };

// ---------------------------------------------------------------- the legs. Along the limb (D), across it to the eye's left (S) and toward the eye (Z)
function axes(k) { const a = (k / NA) * TAU, D = [sin(a), cos(a), 0], S = [cos(a), -sin(a), 0]; return { D, S, at: (l, s = 0, z = 0) => V.add(V.add([0, 0, z], D, l), S, s), fr: { F: D, U: S, N: [0, 0, 1] } }; }
// cast bronze in broad planes: the dark, the mid, the light, and one hard gleam down the shoulder of it; T: one short tendon standing out above the joint
const flesh = (ax, T) => (q, n, v) => { const l = V.dot(q, ax.D), s = V.dot(q, ax.S) - T[2]; if (l > T[0] && l < T[1] && n[2] > 0.4 && abs(s) < 1.5) return { R: BRONZE, v: 0, i: abs(s) < 0.6 ? 6 : 2, fix: 1 }; const g = max(0, V.dot(n, V.unit([-0.46, -0.5, 0.9]))) ** 26; return { R: BRONZE, v: v * 0.84 + 0.1 + g * 0.34 + (n[0] > 0.74 && n[2] < 0.6 ? 0.14 : 0), cuts: [0.05, 0.2, 0.4, 0.62, 0.86, 1.02] }; };
// what works it: a steel rod sliding in a blued barrel with a brass collar at each end, pinned to the limb at both
function piston(add, w, at, [l0, s0], [l1, s1], cut) { const m = (t) => at(lerp(l0, l1, t), lerp(s0, s1, t), 6.4), d = V.unit(V.sub(m(1), m(0))), e1 = V.unit(V.cross(d, [0, 0, 1])), e2 = V.cross(d, e1), fr = { F: d, U: e1, N: e2 };
  add('rod', [cone(m(0), m(cut + 0.1), 1.5, 1.5, 0)], w((q, n, v) => ({ R: TIN, v: v + 0.24, cuts: [0.1, 0.24, 0.4, 0.6, 0.84] })), { eps: 0.3 });
  add('barrel', [cone(m(cut), m(0.93), 2.7, 2.7, 0)], w((q, n, v) => ({ R: TIN, v: v * 0.9 + 0.02 + max(0, V.dot(n, V.unit([-0.5, -0.5, 0.8]))) ** 22 * 0.7, cuts: [0.1, 0.34, 0.6, 0.8, 0.98] })), { eps: 0.3 });
  add('collar', [...ringOf(m(cut), e1, e2, 2.1, 1.5, 10), ...ringOf(m(0.9), e1, e2, 2, 1.4, 10), ell(m(0), [3, 3, 2.4], fr, 0), ell(m(1), [3, 3, 2.4], fr, 0)], w(metal(BRASS, 0.1, 0.5)), { eps: 0.3 }); }
function thigh(k, far) {
  const G = [], add = into(G), ax = axes(k), { S, at, fr } = ax, w = far ? dusk : (m) => m;
  // the haunch: all its weight high up and behind, drawn in hard to the knee
  add('haunch', [ell(at(43, 1.4), [15, 11.8, 10.4], fr, 6), cone(at(4), at(30, 0.6), 4.8, 7, 6), cone(at(48), at(58), 8.4, 6.4, 5)], w(flesh(ax, [11, 25, -1.2])), { eps: 0.5, ao: 0.24 });
  add('ring', ringOf(at(9), S, [0, 0, 1], 4.6, 2.1), w(metal(GOLD, 0.06, 0.4)), { eps: 0.4 }); piston(add, w, at, [13, -7], [50, -9.4], 0.46);
  return cast(154, 154, 77, 77, G);
}
function shin(k, far) {
  const G = [], add = into(G), ax = axes(k), { S, at, fr } = ax, w = far ? dusk : (m) => m;
  add('calf', [cone(at(4), at(24, 0.4), 4.3, 5, 5), ell(at(43, 2.2), [16, 9.8, 9], fr, 7), cone(at(48, 0.6), at(64), 7.4, 5.2, 5)], w(flesh(ax, [13, 27, 1])), { eps: 0.5, ao: 0.24 });
  add('ring', [...ringOf(at(8), S, [0, 0, 1], 4.6, 2.6), ...ringOf(at(60), S, [0, 0, 1], 5.2, 2)], w(metal(GOLD, 0.06, 0.4)), { eps: 0.4 }); piston(add, w, at, [15, -7], [54, -8.4], 0.5);
  return cast(162, 162, 81, 81, G);
}
// the knee and the hip: a rose of brass with a garnet in it, on a stout pin
function rose(r, far, pet, stone) {
  const G = [], add = into(G), w = far ? dusk : (m) => m, fr = frameOf([0, 0, 0], 0, 0);
  add('boss', [ell([0, 0, 0], [r * 0.86, r * 0.86, 5], fr, 1), ...Array.from({ length: pet }, (_, i) => { const a = (i / pet) * TAU + 0.2; return ell([r * 0.72 * cos(a), r * 0.72 * sin(a), 1.6], [r * 0.34, r * 0.34, 3.6], fr, 1); })], w(metal(BRASS, 0, 0.46)), { eps: 0.4, ao: 0.4, selfSeam: 1.4 });
  add('ring', ringOf([0, 0, 5.4], [1, 0, 0], [0, 1, 0], r * 0.46, r * 0.15, 16), w(metal(GOLD, 0.08, 0.4)), { eps: 0.3 });
  add('stone', [ell([0, 0, 6.4], [r * 0.4, r * 0.4, 3.4], fr, 0)], w((q, n, v) => ({ R: stone, v: 0, i: q[0] < -r * 0.08 && q[1] < -r * 0.08 ? 4 : q[0] + q[1] > r * 0.22 ? 1 : 3, fix: 1 })), { eps: 0.3 }); return cast(40, 40, 20, 20, G);
}
// a paw: four toes and their claws. at: how far it is turned to the eye (deg); dn: how far the toes hang (deg); set: flat on the boards
function paw(yaw, dn, far, set) {
  const G = [], add = into(G), w = far ? dusk : (m) => m, B = frameOf([0, 0, 0], yaw, dn), at = B.at;
  const kp = set ? (x, y) => y < 9.7 : undefined, m = (dv) => w((q, n, v) => ({ R: BRONZE, v: v * 0.86 + dv + max(0, V.dot(n, V.unit([-0.46, -0.6, 0.8]))) ** 20 * 0.34, cuts: [0.05, 0.2, 0.4, 0.62, 0.86, 1.02] }));
  add('pad', [ell(at(1.5, -4.6), [11.4, 6.4, 11.4], B, 4), ell(at(-7, -6), [5, 4.4, 6.6], B, 4), cone(at(0, 2), at(1, -4), 5, 8, 4)], m(0.06), { eps: 0.4, ao: 0.4, keep: kp });
  for (let i = 0; i < 4; i++) { const z = (i - 1.5) * 6, f = 14 - abs(i - 1.5) * 2; add('toe' + i, [ell(at(f - 4.4, set ? -2.4 : -2, z), [5.4, 4.6, 3.3], B, 1.6), ell(at(f + 2, set ? -6 : -6.4, z * 1.1), [4.4, 3.6, 3.1], B, 1.6)], m(0.14), { eps: 0.4, ao: 0.46, keep: kp }); add('claw' + i, [cone(at(f + 5.4, set ? -5.6 : -7.4, z * 1.14), at(f + 9.6, set ? -9 : -13, z * 1.22), 1.9, 0.6, 0)], w((q, n, v) => ({ R: LINEN, v: v + 0.1, cuts: [0.12, 0.28, 0.46, 0.66, 0.88] })), { eps: 0.3, keep: kp }); }
  add('cuff', ringOf(at(0, 3.4), B.F, B.N, 5, 2.3, 14), w(metal(GOLD, 0.06, 0.4)), { eps: 0.4 }); return cast(64, 52, 26, 26, G);
}
export function legs(pk) {
  for (let k = 0; k < NA; k++) for (const [s, f] of [['', 0], ['F', 1]]) { put(pk, `thigh${s}_${k}`, thigh(k, f), 'leg'); put(pk, `shin${s}_${k}`, shin(k, f), 'leg'); }
  for (const [s, f] of [['', 0], ['F', 1]]) { put(pk, 'knee' + s, rose(9.4, f, 8, RED), 'joint'); put(pk, 'foot' + s, paw(24, 0, f, 1), 'paw'); put(pk, 'footUp' + s, paw(24, 34, f, 0), 'paw'); put(pk, 'footT' + s, paw(90, 0, f, 1), 'paw'); } put(pk, 'hip', rose(10.6, 0, 9, RED), 'joint');
}

// ---------------------------------------------------------------- the music. A low note is brass and heavy, to be jumped; a high one is glass and light, to be ducked
function crotchet(k, hi) {
  const G = [], add = into(G), a = [0, -13, 13, 0][k] * rad, R = hi ? GLASS : GOLD, up = [sin(a), -cos(a), 0], rt = [cos(a), sin(a), 0], at = (x, y, z = 0) => V.add(V.add([0, 0, z], rt, x), up, y), lit = k === 3, fr = { F: V.unit(V.add(rt, up, 0.42)), U: V.unit(V.add(up, rt, -0.42)), N: [0, 0, 1] };
  const m = (q, n, v) => { if (lit) return { R: hi ? GLASS : FIRE, v: 0, i: v > 0.42 ? (hi ? 5 : 4) : v > 0.2 ? (hi ? 4 : 3) : hi ? 3 : 2, fix: 1 }; return { R, v: v * 0.9 + 0.08 + max(0, V.dot(n, V.unit([-0.5, -0.6, 0.8]))) ** 14 * 0.4, cuts: [0.12, 0.28, 0.46, 0.66, 0.88] }; };
  const E = hi ? [6.4, 0] : [6.8, 0]; add('head', [ell(at(0, 0), hi ? [8.6, 6.6, 6] : [9.8, 7.6, 7], fr, 0)], m, { eps: 0.4 }); add('stem', [cone(at(E[0], 1), at(E[0], hi ? 24 : 22), 1.5, 1.5, 0)], m, { eps: 0.4 });
  add('flag', [cone(at(E[0], hi ? 23 : 21), at(E[0] + 6, hi ? 16 : 14), 2.6, 2, 1), cone(at(E[0] + 6, hi ? 16 : 14), at(E[0] + 6.4, hi ? 9 : 7), 1.9, 0.7, 1)], m, { eps: 0.4 });
  if (!hi) add('tail', [cone(at(E[0], 16), at(E[0] + 5.4, 10), 2.2, 1.4, 1)], m, { eps: 0.4 });
  return cast(52, 56, 24, 36, G, { tidy: 1 });
}
// the stave: five lines drawn out of the horn, down, and along the boards under it. From the horn's mouth (0, 0) to where the first note hangs; n: how many
export const HANG = { x: 40, dx: 28, low: 16, high: 50 };   // (from the vessel's middle: where the hindmost note hangs and how far apart they are; how far off the boards)
function stave(n, k, mx, drop) {   // mx: how far ahead of the vessel's middle the mouth is; drop: from the mouth down to the boards
  const x0 = HANG.x - 22 - mx, x1 = HANG.x + (n - 1) * HANG.dx + 22 - mx, W = 170, H = 176, ox = 100, oy = 14, img = new Img(W, H), mid = drop - 33, u1 = [0.3, 0.56, 0.8, 1][k], C1 = [[0, 0], [26, 34], [-70 + x0 * 0.2, mid - 66], [x0, mid - 8]], C2 = [[x0, mid - 8], [x0 + 14, mid + 14], [x0 + 34, mid + 5], [x1, mid]];
  const bz = (C, t) => { const s = 1 - t, w = [s * s * s, 3 * s * s * t, 3 * s * t * t, t * t * t]; return [0, 1].map((i) => C.reduce((a, c, j) => a + c[i] * w[j], 0)); }, at = (t) => (t < 0.5 ? bz(C1, t * 2) : bz(C2, t * 2 - 1));
  for (let i = 0; i < 5; i++) for (let s = 0; s <= 1400; s++) { const t = (s / 1400) * u1, q = at(t), b = at(min(1, t + 0.004)), a = at(max(0, t - 0.004)), l = hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, sp = lerp(1.4, 11.5, clamp((t - 0.05) / 0.72) ** 1.7) * (t > 0.96 && k === 3 ? 1 : 1), side = t < 0.5 ? 1 : 1, x = round(ox + q[0] + nx * (i - 2) * sp * side), y = round(oy + q[1] + ny * (i - 2) * sp * side); if (y > oy + drop - 2) continue; const c = t > u1 - 0.05 ? 5 : i & 1 ? 3 : 4; img.px(x, y, num(GOLD[c])); if (!(img.d[(y + 1) * W + x] >>> 24)) img.px(x, y + 1, num(GOLD[1])); }
  if (k === 3) { const X = round(ox + x1), Y = round(oy + mid); for (const dx of [0, 3, 4]) for (let y = -23; y <= 23; y++) img.px(X + dx - 1, Y + y, num(GOLD[dx ? 4 : 3])); } return [img, ox, oy];
}
// a front of sound: a thin arc, thick in the belly and nothing at its horns, its leading edge clean and its trailing edge torn; three tones from the front back.
// o: where from; ax how it is turned, sp half how wide it opens (radians); w how thick in the belly; gap: where it is broken
function front(img, ox, oy, r, ax, sp, w, T, seed, gap = 0) {
  for (let y = max(0, floor(oy - r - 2)); y < min(img.h, oy + r + 2); y++) for (let x = max(0, floor(ox - r - 2)); x < min(img.w, ox + r + 2); x++) { const dx = x + 0.5 - ox, dy = y + 0.5 - oy, d = r - hypot(dx, dy); if (d < 0 || d > w * 2.2) continue; let a = atan2(dy, dx) - ax; a = atan2(sin(a), cos(a)); const u = abs(a) / sp; if (u > 1) continue;
    const s = a * r + 3.2 * sin(a * r * 0.19 + seed) + 1.6 * sin(a * r * 0.47 + seed * 2), tooth = (((s / 13 + seed * 0.37) % 1) + 1) % 1, k = w * (1 - u * u) ** 0.7, th = k * (0.8 + 1.1 * tooth * (0.4 + 0.6 * hash(floor(s / 13 + seed * 0.37), seed, 3))); let e = 1; if (gap) { const j = floor(s / 21 + 40), f = s / 21 + 40 - j; if (hash(j, seed, 9) < gap) continue; e = sqrt(max(0, 1 - (f * 2 - 1) ** 2)); } if (gap && th * e < 1) continue; if (d > max(1, th * e)) continue; img.px(x, y, num(T[d < max(1, k * 0.42) ? 0 : d < k * 0.95 ? 1 : 2])); }
}
// fortissimo: what comes out of the horn when the whole breath goes at once, opening down and ahead; k: how far it has got
function fortissimo(k, drop) {   // drop: from the horn's mouth to the boards
  const W = 214, oy = 26, H = oy + drop, ox = 12, img = new Img(W, H), A = [LINEN[5], GOLD[4], FIRE[2]], B = [GOLD[5], GOLD[3], FIRE[1]], L = [[[34, 2.6, A], [52, 3.6, B], [68, 4.4, A]], [[60, 2.4, B], [84, 3.6, A], [108, 4.4, B], [126, 4, B], [146, 5.4, A]], [[92, 2.2, B], [116, 3.4, B], [138, 4.4, A], [158, 4, B], [180, 5.4, A]], [[132, 2, B], [160, 2.6, B], [186, 3, A]]][k];
  L.forEach(([r, w, T], j) => front(img, ox, oy, r, 0.45, [0.5, 0.58, 0.62, 0.62][k] - (j & 1) * 0.07, w, T, j * 3 + k * 7 + 1, k === 3 ? 0.42 : k === 2 ? 0.12 : 0)); return [img, ox, oy];
}
// the air going in: a wisp of dust drawn out thin, bending as it goes
function wisp(k) { const img = new Img(40, 18), n = [30, 24, 34][k]; for (let i = 0; i < n; i++) { const t = i / n, y = 9 + 5 * sin(t * PI * (k === 1 ? 1.6 : 1) + k) - 2, w = t < 0.2 || t > 0.86 ? 1 : 2; img.rect(4 + i, round(y), 1, w, num(t < 0.3 ? LINEN[3] : t < 0.7 ? LINEN[4] : LINEN[5])); } return [img, 20, 9]; }

// ---------------------------------------------------------------- what it spits and what it spills
function glob(k) { const a = (k / 16) * TAU, D = [sin(a), cos(a), 0], fr = frameOf([0, 0, 0], 0, 0), G = []; into(G)('g', [ell([0, 0, 0], [6.4, 6.4, 6], fr, 3), cone(V.mul(D, -3), V.mul(D, -13), 4.4, 1.6, 4), ell(V.mul(D, -17), [1.9, 1.9, 1.9], fr, 0)], (q, n, v) => ({ R: LQ, v: v * 0.8 + 0.3 + max(0, V.dot(n, V.unit([-0.5, -0.6, 0.7]))) ** 18 * 0.5, cuts: [0.1, 0.24, 0.42, 0.62, 0.8, 0.94] })); return cast(48, 48, 24, 24, G, { tidy: 1 }); }
const GOO = (dv = 0) => (q, n, v) => ({ R: LQ, v: v * 0.8 + 0.24 + dv + max(0, V.dot(n, V.unit([-0.5, -0.6, 0.7]))) ** 18 * 0.5, cuts: [0.1, 0.24, 0.42, 0.62, 0.8, 0.94] });
function puddle(i, b) { const w = 12 + i * 3, fr = frameOf([0, 0, 0], 0, 0), G = [], add = into(G); add('pool', [ell([0, 0, 0], [w, 3, 8], fr, 1)], GOO(-0.06), { eps: 0.3, keep: (x, y) => y < 0 }); for (let j = 0; j < 3 + i; j++) { const u = (j + 0.5) / (3 + i) - 0.5, s = 0.35 + 0.65 * hash(j, i, b ? 4 : 9), R = 1.6 + 3.2 * s; add('dome' + j, [ell([u * w * 1.6 + (b ? 1.5 : -1), -1.6 - R * 0.35, 3 - (j & 1) * 5], [R, R * 1.1, R], fr, 0)], GOO(0.1), { eps: 0.3, keep: (x, y) => y < 0 }); if (s > 0.7) add('drop' + j, [ell([u * w * 1.6 + 2, -9 - 4 * s, 2], [1.4, 1.9, 1.4], fr, 0)], GOO(0.2), { eps: 0.3 }); } return cast(w * 2 + 16, 24, w + 8, 21, G, { tidy: 1 }); }
// the pan of coals on its three chains, from the hook it hangs by. ang: how far it has swung (deg, back is plus); hot: 0 dead 1 alight 2 blazing; tip: its hind chain hauled up and it tipped
// on its lip; ph: the fire's flicker; lie: off its chains, on the boards

function pan(ang, hot, tip = 0, ph = 0, lie = 0) {
  const G = [], add = into(G), H = frameOf([0, 0, 0], 0, ang), hinge = H.at(11, -10), q0 = frameOf([0, 0, 0], 0, ang + tip), po = V.add(V.add(hinge, q0.F, -11), q0.U, -3), D = frameOf(po, 0, ang + tip), at = D.at;
  if (!lie) for (const g of [30, 150, 270]) { const e = at(13 * cos(g * rad), 3, 13 * sin(g * rad)), a = [6 * cos(g * rad), -2, 6 * sin(g * rad)]; add('chain' + g, [cone(a, e, 1.15, 1.15, 0)], (q, n, v) => ({ R: IRON, v: v + (floor((V.dot(V.sub(q, a), V.unit(V.sub(e, a))) + 90) / 2) & 1 ? 0.26 : -0.08), cuts: [0.12, 0.28, 0.46, 0.66, 0.88] }), { eps: 0.3 }); }
  add('pan', [ell(at(0, 0), [15, 8, 15], D, 0), ...ringOf(at(0, 3), D.F, D.N, 14.4, 1.7, 18), cone(at(0, -6.6), at(0, -10.5), 3.4, 1.3, 2)], (q, n, v) => { const u = D.inv(q)[1]; if (u > 0.4) return { R: GOLD, v: v * 0.86 + 0.1 + max(0, V.dot(n, V.unit([-0.5, -0.6, 0.7]))) ** 10 * 0.4, cuts: [0.12, 0.28, 0.5, 0.74, 0.94] }; if (u < -5.6) return { R: BRASS, v: v * 0.9 + 0.04, cuts: [0.1, 0.23, 0.38, 0.55, 0.73, 0.92] }; return { R: IRON, v: v * 0.8 + (n[0] > 0.7 ? 0.12 : 0), cuts: [0.14, 0.34, 0.6, 0.84, 1.1] }; }, { eps: 0.4, keep: (x, y, z) => D.inv([x, y, z])[1] < 4 });
  if (hot) add('glow', ringOf(at(0, 4), D.F, D.N, 12, 1.1, 18), (q, n, v) => ({ R: FIRE, v: 0, i: hot > 1 ? 3 : 2, fix: 1 }), { eps: 0.3, noShadow: true });
  const n = tip > 50 ? 5 : 11; add('coals', Array.from({ length: n }, (_, i) => { const a = i * 2.4, r = 2.6 * sqrt(i) * 1.25, sl = clamp(tip / 60) * 6; return ell(at(min(12, r * cos(a) + sl), 3.2 + (hash(i, 2, 2) - 0.3) * 2.4, r * sin(a)), [3.7, 3, 3.6], D, 1); }), (q, n2, v) => { const t = noise(q[0] * 0.3 + ph * 2.1, q[2] * 0.3 + ph * 1.3, 5) + v * 0.5; return hot === 0 ? { R: IRON, v, cuts: [0.12, 0.28, 0.46, 0.66, 0.88] } : { R: FIRE, v: 0, i: clamp(floor(t * (hot > 1 ? 4.8 : 3.4) - 0.3), 0, 4), fix: 1 }; }, { eps: 0.4, noShadow: true });
  // (blazing, small flames stand up off it)
  if (hot > 1 && tip < 30) for (let i = 0; i < 4; i++) { const u = (i - 1.5) * 6.4, h = 6 + 5 * hash(i, ph, 4); add('lick' + i, [cone(at(u, 4, 4), V.add(at(u + (ph ? 1.6 : -1.2), 4, 4), [0, -h, 0]), 2.8, 0.5, 0)], (q, n2) => ({ R: FIRE, v: 0, i: n2[2] > 0.7 ? 3 : 2, fix: 1 }), { eps: 0.3, noShadow: true }); }
  return cast(72, 72, 36, 30, G);
}
// the coals let go: a rope of fire off the lip of the pan (0, 0), thin where it leaves and thicker as it drops; and what it does to the boards
function pour(k) { const W = 30, H = 86, img = new Img(W, H), ox = 15; for (let y = 0; y < H; y++) { const t = y / H, w = lerp(3.4, 1.5, min(1, t * 1.5)) + 0.7 * sin(y * 0.34 - k * 2.09) * min(1, t * 4), dx = (1.2 + 1.6 * t) * sin(y * 0.12 - k * 2.09 + 1) * min(1, t * 3); for (let x = -9; x <= 9; x++) { const u = (x - dx) / w; if (abs(u) > 1) continue; img.px(ox + x, y, num(FIRE[abs(u + 0.1) < 0.42 ? 4 : abs(u) < 0.72 ? 3 : 2])); } }
  // (loose coals going down beside it, a big one, a middling and a crumb, each with its own tail)
  [[4, 4, 7], [3, 3, 5], [2, 2, 3]].forEach(([w, h, tl], i) => { const y = (i * 29 + k * 10 + 6) % 74, x = ox + [-10, 7, -7][i] + (i === 1 ? k - 1 : 1 - k); img.rect(x + (w >> 1) - 1, y - tl, w > 2 ? 2 : 1, tl, num(FIRE[2])); img.px(x + (w >> 1) - 1, y - tl - 1, num(FIRE[1])); img.rect(x, y, w, h, num(FIRE[1])); img.rect(x, y, w - 1, h > 2 ? 2 : 1, num(FIRE[3])); if (w > 2) { img.rect(x + 1, y + h - 1, w - 1, 1, num(IRON[1])); if (w > 3) img.px(x, y + h - 1, 0); } }); return [img, ox, 0]; }
function douse(k) { const W = 60, H = 30, img = new Img(W, H), ox = 30, oy = 29; for (let x = -26; x <= 26; x++) { const u = x / 26, h = (1 - abs(u) ** 1.6) * 5 + 2; let t = 0; for (let j = 0; j < 7; j++) { const c = (j - 3) * 7.4 + (k - 1) * 1.4, H2 = [9, 13, 17, 10, 18, 14, 8][(j + k * 2) % 7] * (1 - abs(c) / 44), ln = c > 0 ? 1 : -1, r = 4.2, q = (x - c) / r; for (let y = 0; y < H2; y++) { const w = r * (1 - y / H2) ** 0.8, cx = c + ln * y * 0.42; if (abs(x - cx) <= w) t = max(t, y + 1); } void q; } const top = max(h, t); for (let y = 0; y < top; y++) img.px(ox + x, oy - y, num(FIRE[y < h * 0.7 && abs(u) < 0.7 ? 4 : y < top * 0.5 ? 3 : y < top * 0.82 ? 2 : 1])); } return [img, ox, oy]; }
// the stamp's own trace: the way the paw has just come down, drawn behind it, so that every streak runs out of the paw itself: heel, outer toes and claws,
// widest and lightest where it leaves the bronze, one thin dark line at the tail (the ankle at 0, 0, its toes to the right; 3: broken up, the paw down)
function sweep(k) { const W = 56, H = 92, ox = 24, oy = 74, img = new Img(W, H), L = [30, 48, 62, 62][k]; [[-16, 0.62, 2], [-12, 0.86, 1], [9, 0.7, 2], [13, 1, 2], [18, 0.76, 1]].forEach(([x, f, w], i) => { const l = round(L * f); for (let y = 0; y < l; y++) { const t = y / l; if (k === 3 && (t < 0.34 || (y + i * 4) % 11 < 4)) continue; const X = ox + x + round((x < 0 ? 1.6 : -1.6) * t * t); img.rect(X, oy + [9, 13, 16, 12, 7][i] - y, t < 0.62 ? w : 1, 1, num(t < 0.56 ? GOLD[5] : t < 0.72 ? GOLD[4] : t < 0.86 ? GOLD[3] : GOLD[2])); } }); return [img, ox, oy]; }
// the chorus: a ring on the boards that closes on its middle; and an organ pipe made all of sound, up through it
function mark(k) { const W = 48, img = new Img(W, 14), cx = 24, cy = 8; for (let r = 0; r < 2; r++) { const R = r ? 20 - k * 6 : 21; if (R < 3) continue; for (let i = 0; i < 160; i++) { const a = (i / 160) * TAU, x = round(cx + R * cos(a)), y = round(cy + R * 0.24 * sin(a)); if (!r && (i % 20) > 15) continue; img.px(x, y, num(GLASS[r ? 5 : 3 + (k & 1)])); if (!r) img.px(x, y + 1, num(GLASS[1])); } } return [img, cx, cy + 2]; }
// (0 the pipe itself: tin, as in the crest over the glass, but the height of the room; it slides up through the floor and back down. 1 2 3: the boards it brings up with it)
function pipe(k) {
  const W = 66, H = 216, ox = 33, oy = 212, top = 200, fr = frameOf([0, 0, 0], 0, 0), G = [], add = into(G), S = (y) => [0, -y, 0], R0 = 12.4;
  if (!k) add('pipe', [cone(S(-6), S(18), 6.4, R0, 1), cone(S(18), S(top), R0, R0, 0)], (q, n, v) => { const y = -q[1], x = q[0], a = x / R0; if (y > top - 1.4 && n[1] < -0.2) return { R: TIN, v: 0, i: 0, fix: 1 };
    // its mouth: an arch cut in it, dark, with a lower lip of brass turned out to the light
    const my = y - 34, mw = 7.4 * sqrt(max(0, 1 - max(0, my / 17) ** 2)); if (my > 0 && my < 17 && abs(x + 0.5) < mw) return { R: TIN, v: 0, i: my < 3 ? 1 : 0, fix: 1 }; if (my <= 0 && my > -3 && abs(x) < 8.6) return { R: GOLD, v: 0, i: my > -1.2 ? 5 : a < 0.2 ? 3 : 2, fix: 1 }; if (my > -3 && my < 18.4 && abs(x + 0.5) < mw + 1.4) return { R: TIN, v: 0, i: x < 0 ? 2 : 5, fix: 1 };
    // the seam it was rolled up along; two dents in it
    if (y > 58 && abs(a - 0.36) < 0.05) return { R: TIN, v: 0, i: 1, fix: 1 }; for (const [dy, dx, r] of [[96, -3, 4.4], [152, 4, 3.6]]) { const e = hypot((x - dx) / 1.15, (y - dy) / 1.5); if (e < r) return { R: TIN, v: 0, i: e > r - 1.3 ? (x - dx - (y - dy) * 0.6 < 0 ? 2 : 5) : a < -0.2 ? 4 : 2, fix: 1 }; }
    return { R: TIN, v: 0, i: a < -0.86 ? 2 : a < -0.62 ? 3 : a < -0.3 ? 5 : a < 0.02 ? 4 : a < 0.44 ? 3 : a < 0.8 ? 2 : 3, fix: 1 }; }, { eps: 0.4, keep: (x, y) => -y < top && y < 0 });
  if (!k) for (const y of [20, 58, 124, 182, top - 4]) add('band' + y, ringOf(S(y), [1, 0, 0], [0, 0, 1], R0, y === top - 4 ? 2.4 : 1.7, 20), metal(BRASS, 0.06, 0.5), { eps: 0.3 });
  // the boards it came through, on end (1: starting; 2: up; 3: some fallen back)
  if (k) [[-15, -26, 13, 4], [-9, -8, 9, 9], [14, 24, 14, 3], [8, 9, 8, 9.4], [20, 48, 9, -2], [-22, -52, 9, 0]].forEach(([x, a, l, z], i) => { const D = [sin(a * rad), -cos(a * rad), 0], b = [x, 2, z], B2 = { F: D, U: [D[1], -D[0], 0], N: [0, 0, 1] }, a2 = 0, L2 = k === 1 ? l * 0.7 : k === 3 ? l * [0.7, 0.9, 0.6, 1, 0.5, 0.8][i] : l; void a2; add('plank' + i, [box(V.add(b, D, L2 - 4), [L2, 3.4, 1.3], B2, 0.5, 0)], (q, n, v) => { const h = V.dot(V.sub(q, b), D); return h > 2 * L2 - 6.5 ? { R: WOOD, v: 0, i: 5, fix: 1 } : { R: WOOD, v: v * 0.8 + 0.16, cuts: [0.14, 0.3, 0.52, 0.74, 0.95] }; }, { eps: 0.3, keep: (x2, y2) => y2 < 0 }); }); void fr;
  return cast(W, H, ox, oy, G);
}
// the note that stands over it while it speaks: short fronts off its top
const toot = (k) => { const img = new Img(48, 30); front(img, 24, 28, 14 + k * 7, -PI / 2, 0.9 - k * 0.12, 3.4 - k * 0.8, [LINEN[5], GOLD[4], FIRE[2]], k + 2, k * 0.2); if (k) front(img, 24, 28, 10 + k * 5, -PI / 2, 0.6, 1.6, [GOLD[5], GOLD[3], FIRE[1]], k + 5, 0.2); return [img, 24, 28]; };
// ---------------------------------------------------------------- the ringing of brass: at the blade, round the shin, and out from the vessel when it is drowned
const SND = [GLASS[3], GLASS[4], GLASS[5], LINEN[5]];
function arcs(W, H, L) { const img = new Img(W, H); for (const [cx, cy, rx, ry, a0, a1, w, c] of L) for (let i = 0; i <= 220; i++) { const a = lerp(a0, a1, i / 220), t = a1 - a0 > 6 ? 1 : min(1, 4 * min(i / 220, 1 - i / 220)), k = max(1, round(w * t)); img.rect(round(cx + rx * cos(a)), round(cy + ry * sin(a)), k, max(1, k - 1), num(c)); } return img; }
const hum = (k) => arcs(36, 20, [[18, 10, 8 + k * 2.4, 3 + k * 0.6, 0, TAU, 1 + (k > 0 ? 1 : 0), SND[k + 1]], ...(k ? [[18, 10, 13 + k * 1.4, 5 + k * 0.6, 0.3, 2.8, 1, SND[k]]] : [])]);
const ting = (k) => { const n = k ? 9 : 5, img = new Img(n * 2 + 3, n * 2 + 3), c = n + 1; for (let i = -n; i <= n; i++) { const col = num(SND[abs(i) < n * 0.4 ? 3 : abs(i) < n * 0.8 ? 2 : 1]); img.px(c + i, c, col); img.px(c, c + i, col); } if (k) for (const [x, y] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) img.rect(c + x, c + y, 1, 1, num(SND[2])); img.rect(c - 1, c - 1, 3, 3, num(SND[3])); return img; };
// the discord: a bell's worth of it, let go every way at once in broken fronts; the brass shivering inside them
const boom = (k) => { const img = new Img(210, 190), n = 6; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + k * 0.2 + 0.3; front(img, 105, 95, 52 + k * 19 + (i & 1) * 5, a, 0.42 - k * 0.05, [5, 4.4, 3][k], [SND[3], SND[2], SND[0]], i + k * 9, k * 0.14); front(img, 105, 95, 40 + k * 17 - (i & 1) * 4, a + 0.52, 0.26, 2.4 - k * 0.5, [SND[2], SND[1], SND[0]], i * 3 + k, k * 0.16); } return img; };
const puff = (k) => arcs(30, 40, [[4 + k * 5, 20, 6 + k * 3, 12 + k * 4, -1.2, 1.2, 3, SND[3]], [k * 5, 20, 5 + k * 3, 8 + k * 3, -1.1, 1.1, 2, SND[1]]]);

// ---------------------------------------------------------------- its end: the glass in pieces, the liquor let go, the organ coming down, and the three of them out of it
function shard(k, b) { const a = (k / 8) * TAU, l = b ? 6 : 9, img = new Img(24, 24), D = [cos(a), sin(a)], S = [-sin(a), cos(a)], w = b ? 3.4 : 3; for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) { const u = (x - 12) * D[0] + (y - 12) * D[1], v = (x - 12) * S[0] + (y - 12) * S[1], t = (u + l) / (2 * l); if (t < 0 || t > 1) continue; const h = w * (t < 0.3 ? t / 0.3 : (1 - t) / 0.7); if (abs(v) <= h + 0.3) img.px(x, y, num(GLASS[v * S[1] < -0.4 ? 5 : v * S[1] < 0.8 ? 4 : 2])); } img.outline(num(GLASS[0])); return img; }
function splash(k) { const fr = frameOf([0, 0, 0], 0, 0), G = [], add = into(G), up = (x, y) => y < 0, s = [30, 50, 66][k], n = [5, 6, 9][k]; add('pool', [ell([0, 0, 0], [s, 4, 16], fr, 2)], GOO(-0.06), { eps: 0.3, keep: up });
  const L = []; for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1, h = [30, 40, 12][k] * (0.62 + 0.38 * hash(i, 3)) * (k === 0 ? 1 - u * u * 0.6 : 1), x = u * [18, 44, 62][k], z = 6 * sin(i * 2.4), q = [u * [10, 30, 54][k], 3, z]; L.push(cone(q, [lerp(q[0], x, 0.5), -h * 0.6, z], [12, 11, 6][k], [7, 6, 3.4][k], 8), cone([lerp(q[0], x, 0.5), -h * 0.6, z], [x * 1.06, -h, z], [7, 6, 3.4][k], [3, 2.4, 1.6][k], 6), cone([x * 1.06, -h, z], [x * 1.06 + (u < 0 ? -1 : 1) * 5, -h + 1.4, z], [2.6, 2.3, 1.5][k], 1.3, 3), cone([x * 1.06 + (u < 0 ? -1 : 1) * 5, -h + 1.4, z], [x * 1.06 + (u < 0 ? -1 : 1) * 7, -h + 4.6, z], 1.4, 0.9, 1)); if (k) add('drop' + i, [ell([x * 1.12, -h - 6 - 5 * hash(i, 8), z], [2, 2.6, 2], fr, 0)], GOO(0.16), { eps: 0.3 }); } add('sheet', L, GOO(0.04), { eps: 0.4, keep: up }); return cast(168, 72, 84, 70, G, { tidy: 1 }); }
// the three of them, a set of poses each. hang: the glass has gone and they have not noticed; fall: each in his own way; flop: how each of them comes down; and then the same for all
const ALL = (k) => ({ hang: [{ h: 1, e: 1, m: 0.9 }, { h: 3, e: 1, m: 0.1, a: -16, hy: 20 }], fall: { B: [{ w: -34, h: 1, e: 1, m: 1 }, { w: -66, h: 1, e: 1, m: 1 }], T: [{ h: 1, e: 1, m: 1, a: 14, l: 6 }, { h: 1, e: 0, m: 1, a: 20, l: -8 }], S: [{ w: 74, h: 1, e: 1, m: 1 }, { w: 158, h: 1, e: 1, m: 1 }] }[k], flop: { B: [{ w: -88, h: 1, e: 3, m: 0.3 }], T: [{ q: 1, h: 1, e: 3, m: 0.5, a: -14 }], S: [{ w: 178, h: 3, e: 3, m: 0.4 }] }[k],
  sit: { B: [{ q: 1, h: 3, e: 3, m: 0.3, r: 12 }, { q: 1, h: 3, e: 3, m: 0.3, r: -6 }], T: [{ q: 1, h: 3, e: 3, m: 0.4, r: -20, a: -8 }, { q: 1, h: 3, e: 3, m: 0.4, r: -10, a: -8 }], S: [{ q: 1, h: 3, e: 3, m: 0.5, r: 24 }, { q: 1, h: 3, e: 3, m: 0.5, r: 8 }] }[k], up: [{ h: 3, e: 1, m: 0 }, { h: 3, e: 0, m: 0, y: 0 }], gape: [{ h: 3, e: 1, m: 0.5, a: 8, hy: 30 }], bow: [{ h: 4, a: -14, l: 16, e: 0 }, { h: 4, a: -34, l: 34, e: 0 }], joy: [{ h: 1, e: 1, m: 0.9 }, { h: 1, e: 0, m: 0.6 }], sing: [{ h: 0, e: 1, m: 0.2 }, { h: 0, e: 0, m: 0.9 }], go: [0, 0.25, 0.5, 0.75] });
function solo(k, o, st) { return cast(150, 150, 75, 104, soloist(k, o, st), { tidy: 1 }); }
// a thing that lands on whatever is lowest of it: hung in its atlas by the middle of its foot
const footed = (pk, n, img, row, lift = 0, x) => { const b = img.bounds(); pk.put(n, img, x ?? b.x + (b.w >> 1), b.y + b.h - lift, row); };
export function kit(pk) {
  legs(pk); const flat = (n, r, row = n) => { const [img, ox, oy] = Array.isArray(r) ? r : [r, r.w >> 1, r.h >> 1]; pk.put(n, img, ox, oy, row); };
  for (let k = 0; k < 4; k++) { put(pk, 'low_' + k, crotchet(k, 0), 'note'); put(pk, 'high_' + k, crotchet(k, 1), 'note'); flat('sweep_' + k, sweep(k), 'sweep'); flat('ff_' + k, fortissimo(k, mouthOf('blast', 'blast')[1] * -1 + 116 - 26), 'ff'); put(pk, k ? 'planks_' + k : 'pipe', pipe(k), 'pipe'); } const m = mouthOf(); for (const n of [2, 3, 4]) for (let k = 0; k < 4; k++) flat(`stave${n}_${k}`, stave(n, k, m[0], 116 - m[1]), 'stave');
  for (let k = 0; k < 16; k++) put(pk, 'glob_' + k, glob(k), 'glob'); for (let i = 0; i < 3; i++) { flat('wisp_' + i, wisp(i), 'wisp'); put(pk, 'pud_' + i, puddle(i, 0), 'pud'); put(pk, 'pud_' + i + 'b', puddle(i, 1), 'pud'); flat('pour_' + i, pour(i), 'pour'); flat('douse_' + i, douse(i), 'pour'); flat('toot_' + i, toot(i), 'ting'); flat('mark_' + i, mark(i), 'mark'); flat('hum_' + i, hum(i), 'hum'); flat('ring_' + i, boom(i), 'ring'); put(pk, 'splash_' + i, splash(i), 'splash'); }
  for (let k = 0; k < 2; k++) { flat('ting_' + k, ting(k), 'ting'); flat('puff_' + k, [puff(k), 2, 20], 'puff'); } for (let k = 0; k < 8; k++) { flat('shard_' + k, shard(k, 0), 'shard'); flat('sliver_' + k, shard(k, 1), 'shard'); }
  const body = (n, o) => pk.put(n, paint(P(o)).layers.body, OX, OY, 'wreck'); body('wreck', { part: 'wreck', ember: 0 }); 
  // the pan: twenty-five leans of it; and tipped
  for (let a = -30; a <= 30; a += 5) for (const h of [0, 1, 2]) for (let q = 0; q < (h ? 2 : 1); q++) put(pk, `pan${h}_${(a + 30) / 5}${q ? 'b' : ''}`, pan(a, h, 0, q), 'pan'); [16, 38, 62].forEach((t, i) => { for (let q = 0; q < 2; q++) put(pk, `tip_${i}${q ? 'b' : ''}`, pan(30, 2, t, q), 'pan'); }); footed(pk, 'panlie', pan(12, 0, 0, 0, 1).img, 'pan');
  // the organ off its neck: over it goes; on to its corner, the horn crushed flat along the boards; it jumps once, rocks back, and lies there with the wind going out of it
  [[4, 0.3, 50, 0, -40], [20, 0.5, 70, 34, 10], [38, 0.42, 88, 66, 44], [47, 0.2, 96, 92, 84], [16, 0.34, 58, 34, 8], [-9, 0.16, 20, -32, -18], [1, 0.02, 30, -14, -4]].forEach(([t, bw, a, b, c], i) => footed(pk, 'organ_' + i, paint(P({ part: 'organ', tilt: t, cr: 1, bw, horn: [a, b, c] })).layers.body, 'wreck', 1, round(OX + 62 * sin(t * rad))));
  for (const k of ['B', 'T', 'S']) for (const [n, L] of Object.entries(ALL(k))) L.forEach((o, i) => { const N = `${k}_${n}_${i}`; if (n === 'go') return put(pk, N, solo(k, { h: 3, e: 1, m: 0, a: o === 0.25 ? 3 : o === 0.75 ? -3 : 0, y: 0 }, o), 'solo'); const F = solo(k, o); if (/fall|flop|sit/.test(n)) footed(pk, N, F.img, 'solo', n === 'fall' ? 0 : 1); else put(pk, N, F, 'solo'); });
}
import { CLIPS } from './_choir_clips.mjs';
import { build } from './_choir.mjs';
export const mouthOf = (n = 'cue', key = 'out') => { const c = CLIPS[n], q = build(c.p[c.key[key]]).mk.mouth; return [round(q[0]), round(q[1])]; };
export const one = { thigh, shin, rose, paw, crotchet, stave, fortissimo, wisp, glob, puddle, pan, pour, douse, sweep, toot, mark, pipe, hum, ting, boom, puff, shard, splash, solo };
