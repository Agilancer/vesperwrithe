// What goes with the Homunculus Choir and is not the vessel: its three legs, at sixty-four headings (thigh from the knee up, shin from the ankle up), their
// joints and their lion's paws; the notes, the staves they hang on, the blast; what it spits and spills; the pillars; and, for its end, the glass in pieces, the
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
function axes(k) { const a = (k / NA) * TAU, D = [sin(a), cos(a), 0], S0 = [cos(a), -sin(a), 0], S = S0[1] > 0 ? V.mul(S0, -1) : S0; return { D, S, at: (l, s = 0, z = 0) => V.add(V.add([0, 0, z], D, l), S, s), fr: { F: D, U: S, N: [0, 0, 1] } }; }
function thigh(k, far) {
  const G = [], add = into(G), { D, S, at, fr } = axes(k), w = far ? dusk : (m) => m;
  // the haunch: a great cast swell, a leaf chased down it; below it a turned shaft; a ring where they meet
  add('haunch', [ell(at(42), [17, 9.6, 9], fr, 4), cone(at(26), at(56), 5.4, 7.6, 4)], w((q, n, v) => { const l = V.dot(q, D), s = V.dot(q, S), u = (l - 26) / 26, m = metal(BRONZE, 0.1, 0.44)(q, n, v); if (u > 0.04 && u < 1.02 && n[2] > 0.3) { const vein = abs(s - 0.4) < 0.75, edge = 6.4 * sin(clamp(u, 0, 1) ** 0.8 * PI) ** 0.8, lobe = edge * 0.92; if (vein && u < 0.9) return { R: BRONZE, v: 0, i: 1, fix: 1 }; if (abs(abs(s) - lobe) < 0.75 && lobe > 2) return { R: BRONZE, v: 0, i: 1, fix: 1 }; if (abs(s) < lobe) return { ...m, v: m.v + 0.14 }; return { ...m, v: m.v - 0.12 }; } return m; }), { eps: 0.5, ao: 0.2 });
  add('shaft', [cone(at(4), at(28), 4.6, 5, 2)], w(metal(BRONZE, 0.02, 0.4)), { eps: 0.4 });
  add('ring', [...ringOf(at(25), S, [0, 0, 1], 4.4, 2.2), ...ringOf(at(12), S, [0, 0, 1], 4, 1.6)], w(metal(GOLD, 0.06, 0.4)), { eps: 0.4 });
  // and the rod that works it, along the front of the limb
  add('rod', [cone(at(8, 6.6, 4), at(34, 8.4, 4), 1.4, 1.4, 0)], w(metal(TIN, 0.08, 0.4)), { eps: 0.3 }); add('barrel', [cone(at(28, 8.2, 4), at(44, 9, 4), 2.6, 2.6, 1), ell(at(45, 9, 4), [2.4, 2.4, 2.4], fr, 0)], w(metal(IRON, 0.16, 0.4)), { eps: 0.3 });
  return cast(154, 154, 77, 77, G);
}
function shin(k, far) {
  const G = [], add = into(G), { D, S, at, fr } = axes(k), w = far ? dusk : (m) => m;
  add('calf', [cone(at(6), at(26), 4, 4.6, 3), ell(at(44), [17, 7.8, 7.4], fr, 6), cone(at(46), at(63), 6.6, 5, 4)], w((q, n, v) => { const l = V.dot(q, D), s = V.dot(q, S), m = metal(BRONZE, 0.08, 0.46)(q, n, v); if (l > 20 && l < 58 && n[2] > 0.25) { const f = abs(abs(s) - 2.6); if (f < 0.7) return { R: BRONZE, v: 0, i: 1, fix: 1 }; } return m; }), { eps: 0.5, ao: 0.2 });
  add('ring', [...ringOf(at(18), S, [0, 0, 1], 4, 1.9), ...ringOf(at(9), S, [0, 0, 1], 4.4, 2.6), ...ringOf(at(60), S, [0, 0, 1], 5, 1.9)], w(metal(GOLD, 0.06, 0.4)), { eps: 0.4 });
  add('rod', [cone(at(12, -5.4, 4), at(40, -8.4, 4), 1.3, 1.3, 0)], w(metal(TIN, 0.08, 0.4)), { eps: 0.3 }); add('barrel', [cone(at(38, -8.2, 4), at(54, -7.4, 4), 2.3, 2.3, 1)], w(metal(IRON, 0.16, 0.4)), { eps: 0.3 });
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
  add('pad', [ell(at(3, -4.4), [9.4, 5.6, 9.4], B, 4), cone(at(0, 2), at(1, -4), 4.8, 7, 3)], w(metal(BRONZE, 0.06, 0.42)), { eps: 0.4, ao: 0.4, keep: set ? (x, y) => y < 9.6 : undefined });
  for (let i = 0; i < 4; i++) { const z = (i - 1.5) * 5, f = 12 - abs(i - 1.5) * 1.6, kn = set ? -3.8 : -3; add('toe' + i, [ell(at(f - 3, kn, z), [5, 4.2, 2.9], B, 2), ell(at(f + 1.6, set ? -6 : -6.4, z * 1.12), [3.6, 3.4, 2.8], B, 2)], w(metal(BRONZE, 0.12, 0.42)), { eps: 0.4, ao: 0.4, keep: set ? (x, y) => y < 9.8 : undefined }); add('claw' + i, [cone(at(f + 4.4, set ? -6 : -7.4, z * 1.16), at(f + 8, set ? -9 : -12.4, z * 1.24), 1.7, 0.6, 0)], w((q, n, v) => ({ R: LINEN, v: v + 0.1, cuts: [0.12, 0.28, 0.46, 0.66, 0.88] })), { eps: 0.3, keep: set ? (x, y) => y < 9.8 : undefined }); }
  add('cuff', ringOf(at(0, 3.4), B.F, B.N, 5, 2.3, 14), w(metal(GOLD, 0.06, 0.4)), { eps: 0.4 }); return cast(56, 48, 24, 24, G);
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
// fortissimo: what comes out of the horn when the whole breath goes at once. Fronts of sound, one inside another, opening down and ahead; k: how far they have got
function fortissimo(k, drop) {   // drop: from the horn's mouth to the boards
  const W = 210, oy = 26, H = oy + drop, ox = 12, img = new Img(W, H), R0 = [[40, 62], [58, 86, 114, 140], [84, 114, 144, 172], [140, 176]][k], ax = 0.44, sp = [0.5, 0.56, 0.6, 0.62][k]; const T = [[FIRE[4], FIRE[3], FIRE[2]], [LINEN[5], GOLD[5], FIRE[3]], [GOLD[5], GOLD[4], FIRE[2]]].map((r) => r.map(num));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const dx = x - ox, dy = y - oy, r = hypot(dx, dy), a = atan2(dy, dx) - ax, u = abs(a) / sp; if (u > 1 || r < 8) continue; for (let j = 0; j < R0.length; j++) { const w = (k === 3 ? 7 : [14, 18, 17, 13][j]) * sqrt(1 - u * u), d = R0[j] - r - u * u * 12; if (d < 0 || d > w) continue; const br = noise(a * 9 + j * 3 + k, r * 0.05, 7); if (br > (k === 3 ? 0.45 : k ? 0.76 : 9)) continue; const t = d / w; img.px(x, y, T[j % 3][t < 0.34 ? 0 : t < 0.68 ? 1 : 2]); break; } }
  img.outline(num(RED[1])); return [img, ox, oy];
}
// the air going in: a wisp of dust drawn out thin, bending as it goes
function wisp(k) { const img = new Img(40, 18), n = [30, 24, 34][k]; for (let i = 0; i < n; i++) { const t = i / n, y = 9 + 5 * sin(t * PI * (k === 1 ? 1.6 : 1) + k) - 2, w = t < 0.2 || t > 0.86 ? 1 : 2; img.rect(4 + i, round(y), 1, w, num(t < 0.3 ? LINEN[3] : t < 0.7 ? LINEN[4] : LINEN[5])); } return [img, 20, 9]; }

// ---------------------------------------------------------------- what it spits and what it spills
function glob(k) { const a = (k / 16) * TAU, D = [sin(a), cos(a), 0], fr = frameOf([0, 0, 0], 0, 0), G = []; into(G)('g', [ell([0, 0, 0], [6.4, 6.4, 6], fr, 3), cone(V.mul(D, -3), V.mul(D, -13), 4.4, 1.6, 4), ell(V.mul(D, -17), [1.9, 1.9, 1.9], fr, 0)], (q, n, v) => ({ R: LQ, v: v * 0.8 + 0.3 + max(0, V.dot(n, V.unit([-0.5, -0.6, 0.7]))) ** 18 * 0.5, cuts: [0.1, 0.24, 0.42, 0.62, 0.8, 0.94] })); return cast(48, 48, 24, 24, G, { tidy: 1 }); }
const GOO = (dv = 0) => (q, n, v) => ({ R: LQ, v: v * 0.8 + 0.24 + dv + max(0, V.dot(n, V.unit([-0.5, -0.6, 0.7]))) ** 18 * 0.5, cuts: [0.1, 0.24, 0.42, 0.62, 0.8, 0.94] });
function puddle(i, b) { const w = 12 + i * 3, fr = frameOf([0, 0, 0], 0, 0), G = [], add = into(G); add('pool', [ell([0, 0, 0], [w, 3, 8], fr, 1)], GOO(-0.06), { eps: 0.3, keep: (x, y) => y < 0 }); for (let j = 0; j < 3 + i; j++) { const u = (j + 0.5) / (3 + i) - 0.5, s = 0.35 + 0.65 * hash(j, i, b ? 4 : 9), R = 1.6 + 3.2 * s; add('dome' + j, [ell([u * w * 1.6 + (b ? 1.5 : -1), -1.6 - R * 0.35, 3 - (j & 1) * 5], [R, R * 1.1, R], fr, 0)], GOO(0.1), { eps: 0.3, keep: (x, y) => y < 0 }); if (s > 0.7) add('drop' + j, [ell([u * w * 1.6 + 2, -9 - 4 * s, 2], [1.4, 1.9, 1.4], fr, 0)], GOO(0.2), { eps: 0.3 }); } return cast(w * 2 + 16, 24, w + 8, 21, G, { tidy: 1 }); }
function flare(k) { const W = 60, H = 62, img = new Img(W, H), ox = 30, oy = 61; for (let y = 0; y < 60; y++) { const t = y / 59, w = lerp(5, 13, t ** 0.8) + 2.4 * sin(y * 0.36 - k * 2.1) + (t > 0.86 ? (t - 0.86) * 90 : 0), dx = 1.8 * sin(y * 0.2 + k * 2.1); for (let x = -ceil(w); x <= w; x++) { const u = abs(x) / w; if (u > 1) continue; img.px(ox + round(x + dx), oy - 59 + y, num(FIRE[u < 0.34 ? 4 : u < 0.62 ? 3 : u < 0.86 ? 2 : 1])); } } return [img, ox, oy]; }
const ceil = Math.ceil;
// the chorus: a ring on the boards that closes on its middle; and an organ pipe made all of sound, up through it
function mark(k) { const W = 48, img = new Img(W, 14), cx = 24, cy = 8; for (let r = 0; r < 2; r++) { const R = r ? 20 - k * 6 : 21; if (R < 3) continue; for (let i = 0; i < 160; i++) { const a = (i / 160) * TAU, x = round(cx + R * cos(a)), y = round(cy + R * 0.24 * sin(a)); if (!r && (i % 20) > 15) continue; img.px(x, y, num(GLASS[r ? 5 : 3 + (k & 1)])); if (!r) img.px(x, y + 1, num(GLASS[1])); } } return [img, cx, cy + 2]; }
function pipe(k) {
  const W = 46, H = 214, ox = 23, oy = 211, top = [88, 200, 200, 118][k], fr = frameOf([0, 0, 0], 0, 0), G = [], add = into(G), S = (y) => [0, -y, 0], glow = (dv) => (q, n, v) => { const u = q[0] / 12, y = -q[1]; if (k === 3 && noise(q[0] * 0.16, q[1] * 0.11, 5) > 0.5) return { R: GLASS, v: 0, i: 1, fix: 1 }; const sh = k === 1 ? 0 : k === 2 ? 1 : 0; return { R: GLASS, v: 0, i: clamp((u < -0.78 ? 4 : u < -0.42 ? 5 : u < 0.06 ? 4 : u < 0.5 ? 3 : u < 0.82 ? 2 : 4) + dv + ((floor(y / 26 + sh * 0.5) & 1) && u > -0.42 && u < 0.5 ? -1 : 0), 1, 5), fix: 1 }; };
  add('pipe', [cone(S(24), S(top), 12, 12, 0), cone(S(2), S(24), 5, 12, 2)], (q, n, v) => { const y = -q[1], x = q[0]; if (y > top - 2 && n[1] < -0.3) return { R: GLASS, v: 0, i: 0, fix: 1 }; if (y > 34 && y < 50 && abs(x) < 8 - (y - 34) * 0.1 && k < 3) return { R: GLASS, v: 0, i: y < 38 ? 5 : 0, fix: 1 }; return glow(0)(q, n, v); }, { eps: 0.4, keep: (x, y) => -y < top }); for (const y of [26, 54, top - 6]) add('band' + y, ringOf(S(y), [1, 0, 0], [0, 0, 1], 12, 1.8, 14), (q, n, v) => ({ R: GOLD, v: v * 0.9 + 0.14, cuts: [0.12, 0.28, 0.46, 0.66, 0.88] }), { eps: 0.3 });
  return cast(W, H, ox, oy, G);
}
// ---------------------------------------------------------------- the ringing of brass: at the blade, round the shin, and out from the vessel when it is drowned
const SND = [GLASS[3], GLASS[4], GLASS[5], LINEN[5]];
function arcs(W, H, L) { const img = new Img(W, H); for (const [cx, cy, rx, ry, a0, a1, w, c] of L) for (let i = 0; i <= 220; i++) { const a = lerp(a0, a1, i / 220), t = a1 - a0 > 6 ? 1 : min(1, 4 * min(i / 220, 1 - i / 220)), k = max(1, round(w * t)); img.rect(round(cx + rx * cos(a)), round(cy + ry * sin(a)), k, max(1, k - 1), num(c)); } return img; }
const hum = (k) => arcs(36, 20, [[18, 10, 8 + k * 2.4, 3 + k * 0.6, 0, TAU, 1 + (k > 0 ? 1 : 0), SND[k + 1]], ...(k ? [[18, 10, 13 + k * 1.4, 5 + k * 0.6, 0.3, 2.8, 1, SND[k]]] : [])]);
const ting = (k) => { const n = k ? 9 : 5, img = new Img(n * 2 + 3, n * 2 + 3), c = n + 1; for (let i = -n; i <= n; i++) { const col = num(SND[abs(i) < n * 0.4 ? 3 : abs(i) < n * 0.8 ? 2 : 1]); img.px(c + i, c, col); img.px(c, c + i, col); } if (k) for (const [x, y] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) img.rect(c + x, c + y, 1, 1, num(SND[2])); img.rect(c - 1, c - 1, 3, 3, num(SND[3])); return img; };
const boom = (k) => arcs(190, 170, [...Array.from({ length: 7 }, (_, i) => [95, 85, 48 + k * 18, 44 + k * 16, (i / 7) * TAU + k * 0.24, (i / 7) * TAU + k * 0.24 + 0.78 - k * 0.12, 7 - k * 2, SND[3 - (k > 1 ? 1 : 0)]]), [95, 85, 40 + k * 18, 36 + k * 16, 0.5 + k, 3.4 + k, 3 - (k > 1 ? 1 : 0), SND[1]], [95, 85, 40 + k * 18, 36 + k * 16, 4 + k, 5.8 + k, 2, SND[1]]]);
const puff = (k) => arcs(30, 40, [[4 + k * 5, 20, 6 + k * 3, 12 + k * 4, -1.2, 1.2, 3, SND[3]], [k * 5, 20, 5 + k * 3, 8 + k * 3, -1.1, 1.1, 2, SND[1]]]);

// ---------------------------------------------------------------- its end: the glass in pieces, the liquor let go, the organ coming down, and the three of them out of it
function shard(k, b) { const a = (k / 8) * TAU, l = b ? 6 : 9, img = new Img(24, 24), D = [cos(a), sin(a)], S = [-sin(a), cos(a)], w = b ? 3.4 : 3; for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) { const u = (x - 12) * D[0] + (y - 12) * D[1], v = (x - 12) * S[0] + (y - 12) * S[1], t = (u + l) / (2 * l); if (t < 0 || t > 1) continue; const h = w * (t < 0.3 ? t / 0.3 : (1 - t) / 0.7); if (abs(v) <= h + 0.3) img.px(x, y, num(GLASS[v * S[1] < -0.4 ? 5 : v * S[1] < 0.8 ? 4 : 2])); } img.outline(num(GLASS[0])); return img; }
function splash(k) { const fr = frameOf([0, 0, 0], 0, 0), G = [], add = into(G), up = (x, y) => y < 0, s = [30, 50, 66][k], n = [5, 6, 9][k]; add('pool', [ell([0, 0, 0], [s, 4, 16], fr, 2)], GOO(-0.06), { eps: 0.3, keep: up });
  const L = []; for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1, h = [30, 40, 12][k] * (0.62 + 0.38 * hash(i, 3)) * (k === 0 ? 1 - u * u * 0.6 : 1), x = u * [18, 44, 62][k], z = 6 * sin(i * 2.4), q = [u * [10, 30, 54][k], 3, z]; L.push(cone(q, [lerp(q[0], x, 0.5), -h * 0.6, z], [12, 11, 6][k], [7, 6, 3.4][k], 8), cone([lerp(q[0], x, 0.5), -h * 0.6, z], [x * 1.06, -h, z], [7, 6, 3.4][k], [3, 2.4, 1.6][k], 6)); if (k) add('drop' + i, [ell([x * 1.12, -h - 6 - 5 * hash(i, 8), z], [2, 2.6, 2], fr, 0)], GOO(0.16), { eps: 0.3 }); } add('sheet', L, GOO(0.04), { eps: 0.4, keep: up }); return cast(168, 72, 84, 70, G, { tidy: 1 }); }
export const SOLO = { fall: [{ h: 1, e: 1, m: 1, a: 10 }], sit: [{ h: 3, e: 3, m: 0.4, r: 16 }], up: [{ h: 3, e: 1, m: 0 }, { h: 3, e: 0, m: 0, y: 0 }], gape: [{ h: 3, e: 1, m: 0.5, a: 8, hy: 30 }], bow: [{ h: 4, a: -14, l: 16, e: 0 }, { h: 4, a: -34, l: 34, e: 0 }], joy: [{ h: 1, e: 1, m: 0.9 }, { h: 1, e: 0, m: 0.6 }], sing: [{ h: 0, e: 1, m: 0.2 }, { h: 0, e: 0, m: 0.9 }], go: [0, 0.25, 0.5, 0.75] };
function solo(k, o, st) { return cast(76, 90, 36, 86, soloist(k, o, st), { tidy: 1 }); }
export function kit(pk) {
  legs(pk); const flat = (n, r, row = n) => { const [img, ox, oy] = Array.isArray(r) ? r : [r, r.w >> 1, r.h >> 1]; pk.put(n, img, ox, oy, row); };
  for (let k = 0; k < 4; k++) { put(pk, 'low_' + k, crotchet(k, 0), 'note'); put(pk, 'high_' + k, crotchet(k, 1), 'note'); flat('ff_' + k, fortissimo(k, mouthOf('blast', 'blast')[1] * -1 + 116 - 26), 'ff'); put(pk, 'pipe_' + k, pipe(k), 'pipe'); } const m = mouthOf(); for (const n of [2, 3, 4]) for (let k = 0; k < 4; k++) flat(`stave${n}_${k}`, stave(n, k, m[0], 116 - m[1]), 'stave');
  for (let k = 0; k < 16; k++) put(pk, 'glob_' + k, glob(k), 'glob'); for (let i = 0; i < 3; i++) { flat('wisp_' + i, wisp(i), 'wisp'); put(pk, 'pud_' + i, puddle(i, 0), 'pud'); put(pk, 'pud_' + i + 'b', puddle(i, 1), 'pud'); flat('flare_' + i, flare(i), 'flare'); flat('mark_' + i, mark(i), 'mark'); flat('hum_' + i, hum(i), 'hum'); flat('ring_' + i, boom(i), 'ring'); put(pk, 'splash_' + i, splash(i), 'splash'); }
  for (let k = 0; k < 2; k++) { flat('ting_' + k, ting(k), 'ting'); flat('puff_' + k, [puff(k), 2, 20], 'puff'); } for (let k = 0; k < 8; k++) { flat('shard_' + k, shard(k, 0), 'shard'); flat('sliver_' + k, shard(k, 1), 'shard'); }
  const body = (n, o) => pk.put(n, paint(P(o)).layers.body, OX, OY, 'wreck'); body('wreck', { part: 'wreck', ember: 0 }); [[4, 0.3, 50, 0, -40], [12, 0.1, 30, -40, -90], [-7, 0.5, 70, 30, 0], [-13, 0.04, 34, -26, -78]].forEach(([t, bw, a, b, c], i) => body('organ_' + i, { part: 'organ', tilt: t, cr: 1, bw, horn: [a, b, c] }));
  for (const k of ['B', 'T', 'S']) for (const [n, L] of Object.entries(SOLO)) L.forEach((o, i) => put(pk, `${k}_${n}_${i}`, n === 'go' ? solo(k, { h: 3, e: 1, m: 0, a: o === 0.25 ? 3 : o === 0.75 ? -3 : 0, y: 0 }, o) : solo(k, o), 'solo'));
}
import { CLIPS } from './_choir_clips.mjs';
import { build } from './_choir.mjs';
export const mouthOf = (n = 'cue', key = 'out') => { const c = CLIPS[n], q = build(c.p[c.key[key]]).mk.mouth; return [round(q[0]), round(q[1])]; };
export const one = { thigh, shin, rose, paw, crotchet, stave, fortissimo, wisp, glob, puddle, flare, mark, pipe, hum, ting, boom, puff, shard, splash, solo };
