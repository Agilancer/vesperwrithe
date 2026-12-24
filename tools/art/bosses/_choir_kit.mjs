// What goes with the Homunculus Choir and is not the vessel: its three legs, at sixty-four headings (thigh from the knee up, shin from the ankle up), their
// joints and their lion's paws; the notes, the staves they hang on, the blast; what it spits and spills; the pillars; and, for its end, the glass in pieces, the
// organ on the floor and the three themselves, out of it at last. Every angle is modelled; nothing here is a turned or scaled picture. Skipped by tools/bake_packs.mjs.
import { C, hash, Img, clamp, lerp } from '../px.mjs';
import { Frame } from '../rig.mjs';
import { V, cone, box, ell, stage, frameOf, rad } from './_solid.mjs';
import { rim, settle, noise } from './_figure.mjs';
import { STEP, KEEP, metal, stuff, BRASS, BRONZE, TIN, GOLD, IRON, RED, LQ, GLASS, FIRE, SKIN, LINEN, WOOD } from './_choir.mjs';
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
export const one = { thigh, shin, rose, paw };
