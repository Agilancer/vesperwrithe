// THE BONE COLOSSUS, piece by piece: the keeper the Ossuary's bones built themselves. Its skull; its rib cage under the great bone chandelier it wears
// for a collar; its arms, each a sheaf of dead men's thigh bones lashed round one long one; its hands, whose knuckles are skulls; the pall down its back;
// its heap. Each is modelled in three dimensions and looked at along every way it is ever drawn. The game strings them together (src/bosses/ossuary.js);
// nothing is a turned picture. Skipped by tools/bake_packs.mjs (the leading underscore); baked by ossuary.mjs.
//
// It faces the eye. Space: x right, y down, z toward the eye. It is not mirrored: either arm is painted as the one lamp finds it.
import { C, Img, clamp, lerp } from '../px.mjs';
import { Frame, LIGHT } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';

const { sin, cos, abs, max, min, PI, hypot, floor, atan2, round, sqrt, ceil } = Math, TAU = PI * 2;
const E = PAL.ENV, B2 = PAL.BOSSES_2;
export const BONE = B2.ossein, WISP = B2.wisp, IRON = E.iron, RED = E.carpet, GOLD = E.gold, WAX = (Object.values(PAL).find((g) => g && g.ivory && g.ivory.length === 5) || {}).ivory, EARTH = E.earth;
const RAMPS = [BONE, WISP, IRON, RED, GOLD, WAX]; export const STEP = stepUp(RAMPS), num = (c) => (typeof c === 'number' ? c : C(c)), INK = num('#140d1f');
export const KEEP = new Set([...WISP].map(num));
export const CUT = { 4: [0.2, 0.46, 0.76], 5: [0.16, 0.36, 0.6, 0.86], 6: [0.12, 0.28, 0.46, 0.66, 0.9], 7: [0.1, 0.22, 0.37, 0.54, 0.73, 0.94], 8: [0.07, 0.17, 0.29, 0.43, 0.59, 0.76, 0.93] };
const HV = V.unit([0.4, -0.52, 1.1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
const h1 = (i, s = 0) => { let n = Math.imul((i | 0) + 17, 374761393) ^ Math.imul((s | 0) + 5, 668265263); n = Math.imul(n ^ (n >>> 13), 1103515245); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
// bone: pale and hard where the lamp finds it, plum in the hollows; dv lifts or drops it
export const bone = (dv = 0, sp = 0.24) => (q, n, v) => ({ R: BONE, v: v * 0.94 + dv + glint(n, 16) * sp, cuts: CUT[8] });
const iron = (dv = 0) => (q, n, v) => ({ R: IRON, v: v * 0.92 + dv + 0.04 + glint(n, 18) * 0.4, cuts: CUT[IRON.length] });
const dusk = (m, d = 0.24) => (q, n, v) => { const o = m(q, n, v - d); return o.fix ? { ...o, i: max(0, o.i - 1) } : o; };
export function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(o.tidy ?? 2).seams(o.seam ?? 1.8), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); if (!o.dull) rim(L, STEP); F.finish(); settle(L, KEEP); F.pic = Q; return F; }
export const into = (G) => (name, solids, mat, x = {}) => { if (solids.length) G.push({ name, solids, mat, eps: 0.5, ao: 0.4, cast: 0.1, ...x }); };
export const tube = (Q, R, k = 3) => Q.slice(1).map((q, i) => cone(Q[i], q, R[i], R[i + 1], k));
const spline = (P, n) => Array.from({ length: n + 1 }, (_, i) => { const f = (i / n) * (P.length - 1), j = min(P.length - 2, floor(f)), u = f - j, a = P[max(0, j - 1)], b = P[j], c = P[j + 1], d = P[min(P.length - 1, j + 2)]; return [0, 1, 2].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * u + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * u * u + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * u * u * u)); });

// ---------------------------------------------------------------- a man's skull, as big as a man's is (Straker's head is 13 px). fr: its own frame, facing along F. m: what is done to its light
export function skullet(add, id, fr, k = 1, m = (a) => a, dv = 0.06) {
  const { at, inv } = fr; add('sk' + id, [ell(at(-1.2 * k, 1.8 * k), [7 * k, 6.2 * k, 6 * k], fr, 2), ell(at(3 * k, -3 * k), [4.2 * k, 5 * k, 4.2 * k], fr, 3), ell(at(3.4 * k, -6.4 * k), [3.4 * k, 2.4 * k, 3.4 * k], fr, 1)], m((q, n, v) => { const p = inv(q), f = p[0] / k, u = p[1] / k, r = p[2] / k;
    if (f > 1.6) { if (hypot((abs(r) - 2.7) / 2, (u - 0.1) / 2.1) < 1) return { R: BONE, v: 0, i: 0, fix: 1 }; if (abs(r) < 1 && u < -1.7 && u > -3.8) return { R: BONE, v: 0, i: 1, fix: 1 }; if (u < -5 && u > -8.4) return { R: BONE, v: 0, i: u > -5.8 ? 1 : (((r + 20) % 2) < 0.8 ? 2 : 5), fix: 1 }; }
    return { R: BONE, v: v * 0.92 + dv + glint(n, 10) * 0.22, cuts: CUT[8] }; }), { eps: 0.4, ao: 0.34, cast: 0.05 });
  return [at(4.6 * k, 0.1 * k, 2.7 * k), at(4.6 * k, 0.1 * k, -2.7 * k)];
}
// a thigh bone from a to b, r thick: two knuckles at one end, a ball and its shoulder at the other. s: which way its shoulder looks
export function femur(a, b, r, s = 1) {
  const d = V.unit(V.sub(b, a)), e = V.unit(V.cross(d, [0.1, 0.05, 1])), A = V.add(a, d, r * 0.9), B = V.add(b, d, -r * 1.1);
  return [cone(A, B, r * 0.72, r * 0.68, 1.4), ell(V.add(A, e, r * 0.62), [r * 0.95, r * 0.95, r * 0.95], ID, 1), ell(V.add(A, e, -r * 0.62), [r * 0.95, r * 0.95, r * 0.95], ID, 1), ell(V.add(B, e, s * r * 0.75), [r, r, r], ID, 1.2), ell(V.add(V.add(B, d, -r * 0.7), e, -s * r * 0.55), [r * 0.7, r * 0.7, r * 0.7], ID, 1.2)];
}
const ID = frameOf([0, 0, 0], 0, 0);

// ---------------------------------------------------------------- the skull. look -3..3: how far it is turned; s: { jaw 0..1, pitch, roll }
export const SW = 190, SH = 214, SOX = 95, SOY = 138;   // (its origin: the joint it sits on)
export function skull(look = 0, s = {}) {
  const { jaw = 0, pitch = 10, roll = 0, yaw = 90 - look * 17, spin = 0 } = s, h0 = frameOf([0, 0, 0], yaw, pitch, [0, 0, 0], roll);
  // (bowled: turned about the line from the eye)
  const T = (v) => { const c = cos(spin * rad), n = sin(spin * rad); return [v[0] * c - v[1] * n, v[0] * n + v[1] * c, v[2]]; }, h = spin ? { o: [0, 0, 0], F: T(h0.F), U: T(h0.U), N: T(h0.N) } : h0, M = spin ? [-2, 19, 0] : [0, 0, 0];
  const at = (f, u, r = 0) => V.add(V.add(V.mul(h.F, f - M[0]), h.U, u - M[1]), h.N, r), inv = (p) => [V.dot(p, h.F) + M[0], V.dot(p, h.U) + M[1], V.dot(p, h.N)]; h.at = at; h.inv = inv;
  const G = [], add = into(G), seam = (p) => { const w = 9 + 3.4 * sin(p[1] * 0.42) + 2 * sin(p[1] * 1.1); return abs(p[2] - w + (p[0] - 20) * 0.32); };
  // a hundred years on a shelf: chips and pits, a stain that has run down from the seams, and the hole somebody let the light in by
  const hole = (p) => hypot(p[2] + 20, (p[1] - 65) * 1.1) - 5.6 - 0.9 * sin(atan2(p[1] - 65, p[2] + 20) * 3 + 1) - 0.5 * sin(p[1] * 1.7 + p[2]);
  const plate = (dv = 0, free = 0) => (q, n, v) => { const p = inv(q), up = p[1] > 45; let d = 0;
    if (up && p[2] < -8 && p[0] > 0 && !free) { const e = hole(p); if (e < 0) return { R: BONE, v: 0, i: e > -1.6 && n[1] > -0.3 ? 2 : 0, fix: 1 }; if (e < 1.2 && p[1] < 62) d += 0.1; }
    if (up && !free && seam(p) < 0.8 && p[0] > -30) return { R: BONE, v: 0, i: 1, fix: 1 }; if (up && !free && seam(p) < 2) d += 0.09;
    const w = noise(p[0] * 0.055 + 3, p[2] * 0.055 + p[1] * 0.03, 21), pit = noise(p[0] * 0.19 + p[1] * 0.12, p[2] * 0.21 + 7, 4); if (w > 0.56) d -= 0.09 + (w - 0.56) * 0.3; if (pit > 0.79) d -= 0.16;
    return { R: BONE, v: v * 0.96 - 0.05 + dv + d + glint(n, 22) * 0.24, cuts: CUT[8] }; };
  // the brain's case, the long face, and the heavy ridge of its brow drawn down to the middle, so that it scowls; the cheekbones go out from the face and back to the ear with the hollow under them left open
  const holes = [1, -1].flatMap((z) => [ell(at(49, 25.5, 18 * z), [17, 10.4, 12], h), ell(at(46, 22, 24 * z), [15, 8, 9], h), ell(at(55, 3, 3.6 * z), [16, 10, 4.4], h), ell(at(17, 32, 51 * z), [16, 16, 10.5], h)]);
  const void_ = (m) => (q, n, v) => { const p = inv(q); for (const z of [-1, 1]) if ((hypot((p[1] - 25.5) / 11, (p[2] - 18 * z) / 12.4) < 1 || hypot((p[1] - 22) / 8.4, (p[2] - 24 * z) / 9.4) < 1) && p[0] < 41.5) return { R: BONE, v: 0, i: p[0] < 37 ? 0 : 1, fix: 1 }; if (abs(p[2]) < 8.6 && p[1] < 14 && p[1] > -7 && p[0] < 46 && p[0] > 32 && V.dot(n, h.F) < 0.95) return { R: BONE, v: 0, i: 0, fix: 1 }; return m(q, n, v); };
  // (the end of the brow that turns away from the eye is drawn in to the skull: seen end on it would stand off it like a ball)
  const wing = (z) => { const o = spin ? 0 : max(0, min(1, -z * h.N[2] * 1.9)), f = 1 - o * 0.3; return [...tube(spline([at(47, 31, 3 * z), at(50 - o, 36.5, 13 * z), at(45 - o * 5, 41 - o, (27 - o * 4) * z), at(31 - o * 3, 38 - o * 2, (39 - o * 9) * z), at(20, 27, (42 - o * 8) * z)], 7), [5, 6.4, 6.6 * f, 6 * f, 5 * f, 4, 3, 2.4], 6 + o * 5), ...tube(spline([at(42, 2, 13 * z), at(39, 7, 26 * z), at(28, 12, 38 * z), at(19, 20, 41 * z)], 5), [6, 7, 6.6, 5.4, 4.4, 3.6], 7)]; };
  add('case', [ell(at(-6, 46, 0), [49, 38, 41], h, 10), ell(at(24, 47, 0), [24, 24, 35], h, 10), cone(at(26, 22), at(32, 2), 27, 20, 10), cone(at(34, 6), at(38, -10), 17, 13, 7), ...wing(1), ...wing(-1), cone(at(47, 32), at(56, 15), 5.2, 2, 4)], void_(plate(0.02)), { holes, eps: 0.7, ao: 0.46 });
  for (const z of [1, -1]) add('arch' + z, tube(spline([at(31, 10, 38 * z), at(18, 13, 43 * z), at(3, 17, 41 * z), at(-13, 24, 32 * z)], 6), [5.4, 4.7, 3.7, 3, 2.7, 2.8, 3.6], 2), plate(0.03, 1), { eps: 0.5 });
  // the teeth of its upper jaw, set in the arch: one is gone, one is iron
  const arch = (a, R = 21) => [30 + 21 * cos(a), R * sin(a)], TA = [-1.16, -0.86, -0.58, -0.33, -0.11, 0.11, 0.33, 0.58, 0.86, 1.16];
  // (the bone they are rooted in comes down out of the face in one piece, ridged over every root)
  add('gum', [...TA.slice(1).map((a, i) => { const p = arch(TA[i], 20), q = arch(a, 20); return cone(at(p[0] - 3.4, -5, p[1]), at(q[0] - 3.4, -5, q[1]), 6.4, 6.4, 5); }), ...[0, 1, 2, 6, 7, 8].map((i) => { const p = arch(TA[i], 19), q = arch(TA[i + 1], 19); return cone(at(p[0] - 9, 2, p[1] * 0.95), at(q[0] - 9, 2, q[1] * 0.95), 7.4, 7.4, 6); }),
    ...TA.map((a) => { const p = arch(a, 20.4); return cone(at(p[0] - 5, abs(a) > 0.5 ? 5 : -4, p[1] * 0.92), at(p[0] + 0.2, -10, p[1]), 2.4, 3.9, 2); })], (q, n, v) => { const p = inv(q); return abs(p[2]) < 9 && p[1] < 13 && p[1] > -6.4 && p[0] < 47 && hypot(p[2] / 8.6, (p[1] - 3) / 10) < 1 ? { R: BONE, v: 0, i: 0, fix: 1 } : plate(-0.02, 1)(q, n, v); }, { holes: [holes[2], holes[6]], eps: 0.5 });
  const gap = (a, m) => { const c = arch(a), t = [-sin(a), cos(a)]; return (q, n, v) => { const p = inv(q), o = (p[0] - c[0]) * t[0] + (p[2] - c[1]) * t[1]; return o > 1.9 ? { R: BONE, v: 0, i: 1, fix: 1 } : m(q, n, v); }; };   // (the dark between a tooth and the next)
  TA.forEach((a, i) => { if (i === 7) return; const p = arch(a), l = [7, 8, 10, 9, 9, 9, 9, 0, 8, 7][i]; add('tooth' + i, [cone(at(p[0] + 0.6, -10, p[1]), at(p[0] + 0.6, -10 - l, p[1] * 0.98), 3.5, 2.7, 0)], gap(a, i === 3 ? iron(0.1) : bone(0.12, 0.3)), { eps: 0.4, ao: 0.2, cast: 0.02 }); });
  // the lower jaw: hung at the ear, a long square chin, a cleft in it
  const J = jaw * 26 * rad, hx = -4, hu = 12, D = (f, u, r) => { const a = f - hx, b = u - hu; return at(hx + a * cos(J) + b * sin(J), hu - a * sin(J) + b * cos(J), r); };
  for (const z of [1, -1]) add('ramus' + z, [cone(D(-4, 11, 37 * z), D(-7, -20, 34 * z), 4, 5.6, 2), cone(D(4, 4, 37 * z), D(6, -18, 34 * z), 2.6, 5, 4), cone(D(-8, -23, 34 * z), D(2, -26, 32 * z), 5.4, 5.6, 2), cone(D(0, -25, 33 * z), D(28, -32, 22 * z), 5.8, 6.4, 3), cone(D(28, -32, 22 * z), D(46, -36, 7 * z), 6.4, 7.4, 5)], plate(-0.01, 1), { eps: 0.6 });
  add('chin', [ell(D(46, -39, 5), [6.5, 9, 7], h, 3), ell(D(46, -39, -5), [6.5, 9, 7], h, 3), cone(D(42, -31, 9), D(42, -31, -9), 6, 6, 3)], plate(0.13, 1), { eps: 0.6, cast: 0 });
  TA.forEach((a, i) => { if (i === 2 || i === 9) return; const p = arch(a, 19), l = [7, 9, 0, 9, 8, 9, 10, 8, 9, 0][i]; add('low' + i, [cone(D(p[0] - 1.5, -27, p[1]), D(p[0] - 0.6, -27 + l, p[1]), 3.2, 2.2, 0)], bone(0.06, 0.3), { eps: 0.4, ao: 0.2, cast: 0.02 }); });
  // the dark of its mouth, or the fire in it
  add('maw', [ell(at(20 - jaw * 5, -13 - jaw * 9), [15 - jaw * 2, 10 + jaw * 13, 21], h, 2)], (q, n, v) => { const p = inv(q), y = ((p[1] + 13 + jaw * 9) / (10 + jaw * 13) + 1) * 0.5, f0 = 20 - jaw * 5, m = s.fire === 2 ? -1 : 1; if (!s.fire) return { R: BONE, v: 0, i: 0, fix: 1 };
    // (tongues of it standing up out of its throat, no two of a height, pale at the root; between them the dark)
    let i = p[0] < f0 + 2 ? 0 : y < 0.34 ? 1 : 0; for (const [c, w, l, k] of [[-14, 4.4, 0.52, 0], [-5, 5.6, 0.74, 1.7], [5, 4.6, 0.46, 3.1], [13, 4, 0.62, 4.4]]) { const t = (y - 0.16) / (l - 0.16); if (t >= 1 || p[0] < f0 - 2) continue; const d = abs(p[2] * m - c - 5 * sin(max(0, t) * 3 + k) * max(0, t)) / (w * (1 - max(0, t)) ** 0.8); if (d < 1) i = max(i, d < 0.52 && t < 0.42 ? 4 : d < 0.8 && t < 0.72 ? 3 : 2); }
    return { R: i ? WISP : BONE, v: 0, i, fix: 1 }; }, { noShadow: 1, ao: 0, cast: 0 });
  // the crack across its crown, and the three iron cramps some mason closed it with
  for (const [f, w] of [[43, 0], [37, 1], [26, 2]]) { const u = [57, 66, 75][w], r = 9 - (f - 20) * 0.32; add('cramp' + w, [cone(at(f, u, r - 7), at(f, u + 1.5, r + 7), 1.9, 1.9, 0), cone(at(f, u - 4, r - 7.5), at(f, u + 0.5, r - 7), 1.7, 1.9, 0), cone(at(f, u - 4, r + 7.5), at(f, u + 0.5, r + 7), 1.7, 1.9, 0)], iron(0.12), { eps: 0.4 }); }
  const F = cast(SW, SH, SOX, SOY, G, { seam: 2.4 }); if (!spin) for (let x = SOX - 40; x < SOX + 40; x++) { let y = SH - 1; while (y > SOY && !F.img.d[y * SW + x]) y--; if (y > SOY + 26) for (const d of [1, 2]) if (y + d < SH) F.img.d[(y + d) * SW + x] = INK; }   // (its chin's own dark on the collar under it)
  const eye = (z) => { const p = at(40, 24, 18.5 * z), f = V.dot(V.unit(V.add(h.F, h.N, 0.7 * z)), [0, 0, 1]); return f > 0.22 ? [round(p[0]), round(p[1])] : null; }, m = D(44, -12, 0);
  return { F, at: { eyeR: eye(-1), eyeL: eye(1), mouth: [round(m[0]), round(m[1])] } };
}

// ---------------------------------------------------------------- the rib cage, and the chandelier it wears. Its origin: the foot of the cage, on the spine.
// layer 0 what is behind (the spine, the back of the ribs, the shoulder blades, the back of the ring), 1 what is before. tw -2..2: turned and leaning that way; br: 0 or 1, the ribs drawn out;
// pitch: bowed forward; lost: how many pairs have given way, from the foot; ring 0: the collar gone
export const CW = 280, CHH = 330, COX = 140, COY = 236, RINGN = 12;
export const cageFrame = (tw = 0, pitch = 9) => { const h = frameOf([0, 0, 0], 90 - tw * 12, pitch, [0, 0, 0], 0), a = tw * 4.5 * rad, T = (v) => [v[0] * cos(a) - v[1] * sin(a), v[0] * sin(a) + v[1] * cos(a), v[2]]; return { F: T(h.F), U: T(h.U), N: T(h.N), at(f, u, r = 0) { return V.add(V.add(V.mul(this.F, f), this.U, u), this.N, r); } }; };
const RW = [40, 58, 71, 80, 85, 86, 81, 71], RD = [26, 33, 39, 43, 44, 43, 40, 35];
export function cage(layer, tw = 0, { br = 0, pitch = 9, lost = 0, ring = 1 } = {}) {
  const h = cageFrame(tw, pitch), at = h.at.bind(h), G = [], add = into(G), back = layer === 0, B = (dv) => (back ? dusk(bone(dv), 0.27) : bone(dv)), sw = 1 + br * 0.05;
  const old = (dv = 0, s = 0) => { const m = B(dv); return (q, n, v) => { const o = m(q, n, v), w = noise(q[0] * 0.12 + s, q[1] * 0.12, 9); return { ...o, v: o.v - (w > 0.62 ? 0.12 : 0) }; }; };
  const rib = (i, z) => { const u0 = 138 - i * 17 + br * 1.5, w = RW[i] * sw, d = RD[i] * sw, end = i < 6 ? 0.965 : i === 6 ? 0.8 : 0.68, P = []; for (let k = 0; k <= 12; k++) { const t = (k / 12) * end, a = t * PI, dip = -9 * sin(a) - 38 * t ** 1.5 + (t > 0.7 && i < 6 ? (t - 0.7) ** 1.3 * 190 : 0) - (i > 5 && t > 0.5 ? (t - 0.5) * 60 : 0); P.push([-cos(a) * d + 2, u0 + 6 + dip, (sin(a) * w + 5 * (1 - t)) * z, t]); } return P; };
  for (let i = 7; i >= 0; i--) { if (i > 7 - lost * 2.4 && lost) continue; for (const z of [1, -1]) { if (lost && i > 5 - lost && z > 0) continue; const P = rib(i, z), Q = P.filter((p) => (back ? p[3] <= 0.52 : p[3] >= 0.46)); if (Q.length < 2) continue; const a = Q.map((p) => at(p[0], p[1] + 1.7, p[2])), b = Q.map((p) => at(p[0], p[1] - 1.7, p[2])), th = (k) => (i > 5 && !back && k > Q.length - 4 ? [3.2, 2.2, 0.8][k - Q.length + 3] : !back && Q[k][3] > 0.8 ? 2.9 : 3.6 - (i === 0 ? 0.4 : 0));
    add('rib' + i + z, [...tube(a, Q.map((_, k) => th(k)), 1), ...tube(b, Q.map((_, k) => th(k) * 0.96), 1)].map((c) => ({ ...c, k: 3 })), old(0.03, i * 3 + z), { ao: 0.36, cast: 0.12 }); } }
  if (back) {
    // the spine, a bone at a time, with the spurs that stand out of either side of it; the shoulder blades
    for (let j = 0; j < 11; j++) { const u = 4 + j * 15.5, f = -26 + (j > 8 ? (j - 8) * 9 : 0); if (u > 172) continue; add('vert' + j, [ell(at(f, u), [9, 7, 11], h, 2), cone(at(f - 2, u, 8), at(f - 6, u + 2, 19), 4, 2, 2), cone(at(f - 2, u, -8), at(f - 6, u + 2, -19), 4, 2, 2)], j > 8 ? bone(-0.06) : old(0.06, j)); }
    for (const z of [1, -1]) if (!(lost > 2 || (lost === 2 && z < 0))) add('blade' + z, [cone(at(-34, 134, 58 * z), at(-32, 74, 68 * z), 10, 4, 6), cone(at(-34, 138, 44 * z), at(-24, 146, 104 * z), 7, 9, 6), cone(at(-33, 126, 94 * z), at(-32, 80, 70 * z), 7, 4, 6)], old(0.02, z), { eps: 0.7 });
  } else {
    // the breastbone, and the collarbones out to the shoulders
    if (lost < 3) add('breast', [cone(at(30, 128), at(36, 112), 9, 8, 4), cone(at(36, 109), at(42, 90), 7, 8.4, 3), cone(at(42, 88), at(42, 70), 8, 6.4, 3), cone(at(42, 68), at(40, 57), 4.6, 1.8, 3)], old(0.08), { eps: 0.6 });
    for (const z of [1, -1]) { if (lost > 2 || (lost === 2 && z > 0)) continue; add('collar' + z, tube(spline([at(32, 131, 8 * z), at(31, 140, 40 * z), at(18, 147, 76 * z), at(2, 149, 110 * z)], 8), [7.4, 6.6, 6, 5.8, 6, 6.6, 7.4, 8.4, 9], 3), old(0.08, 5 * z), { eps: 0.6 }); }
  }
  const pts = ring ? hoop(add, h, [6, 160], layer, 88) : { flame: [], eyes: [] };
  const F = cast(CW, CHH, COX, COY, G, { seam: 2 }), P = (q) => [round(q[0]), round(q[1])], see = (q) => F.pic.seen(q, 5) && P(q);
  return { F, at: { flame: pts.flame.map(P), eyes: pts.eyes.map(see).filter(Boolean), ...(layer ? { neck: P(at(6, 176)), shL: P(at(0, 149, 116)), shR: P(at(0, 149, -116)), core: P(at(16, 20)), back: P(at(-24, 162)) } : {}) } };
}
// the chandelier of the pit, worn for a collar: a hoop of thigh bones, a skull at every joint of it with a candle stood in its crown, small bones hung under. layer: 0 the far half, 1 the near
export function hoop(add, h, [f0, u0], layer, R = 82, tilt = 17) {
  const at = h.at.bind(h), A = h.N, D = V.add(V.mul(h.F, cos(tilt * rad)), h.U, -sin(tilt * rad)), O = at(f0, u0), flame = [], eyes = [], near = (a) => (layer === 0 ? sin(a) < 0.02 : sin(a) >= 0.02), p = (a, r = R) => V.add(V.add(O, A, cos(a) * r), D, sin(a) * r * 0.94), m = layer ? (x) => x : (x) => dusk(x, 0.2);
  for (let i = 0; i < RINGN; i++) { const a = ((i + 0.5) / RINGN) * TAU, b = ((i + 1.5) / RINGN) * TAU, c = (a + b) / 2; if (near(c)) { add('bar' + i, [...femur(p(a, R - 1), p(b, R - 1), 4.6, i & 1 ? 1 : -1)], m(bone(0.04)), { ao: 0.3 }); add('bar_' + i, femur(V.add(p(a, R - 3), h.U, -7), V.add(p(b, R - 3), h.U, -7), 3.4, i & 1 ? -1 : 1), m(bone(-0.05)), { ao: 0.3 }); }
    if (!near(a)) continue; const q = p(a), out = V.unit(V.add(V.add(V.mul(A, cos(a)), D, sin(a)), [0, 0, 1], layer ? 0.5 : 0)), fr = facing(V.add(q, h.U, 1), out);
    eyes.push(...skullet(add, 'r' + i, fr, 1.22, m)); const l = [13, 8, 16, 11, 7, 14, 10, 15, 8, 12, 9, 14][i], t = V.add(q, h.U, 8), e = V.add(t, [0, -1, 0], l);
    add('wax' + i, [cone(t, e, 3.7, 3.1, 1), cone(V.add(e, [2.6, 0, 1]), V.add(e, [3, l * 0.6, 1.4]), 1.5, 1.7, 1), cone(V.add(e, [-2.4, 0, 1.6]), V.add(e, [-2.8, l * 0.36, 2]), 1.3, 1.6, 1)], m((w, n, v) => ({ R: WAX, v: v * 0.86 + 0.1, cuts: CUT[5] })), { eps: 0.35, ao: 0.2, cast: 0.05 }); flame.push(V.add(e, [0, -1.5, 0]));
    if (layer) add('drop' + i, femur(V.add(q, h.U, -9), V.add(V.add(q, h.U, -9), [0, 1, 0], 15 + (i % 3) * 5), 2.8, 1), m(bone(-0.02)), { eps: 0.4 }); }
  return { flame, eyes };
}
// a frame at o that looks along d, upright as may be; tip: leant over to one side
export function facing(o, d, tip = 0) { const F = V.unit(d); let N = V.unit(V.cross(F, [0, -1, 0])); if (!isFinite(N[0])) N = [-1, 0, 0]; let U = V.cross(N, F); if (U[1] > 0) { U = V.mul(U, -1); N = V.mul(N, -1); } if (tip) { const c = cos(tip * rad), n = sin(tip * rad), U2 = V.add(V.mul(U, c), N, n); N = V.add(V.mul(N, c), U, -n); U = U2; } return { o, F, U, N, at: (f, u, r = 0) => V.add(V.add(V.add(o, F, f), U, u), N, r), inv: (p) => { const e = V.sub(p, o); return [V.dot(e, F), V.dot(e, U), V.dot(e, N)]; } }; }

// ---------------------------------------------------------------- an arm: three lengths to each of its two bones, each a sheaf of thigh bones lashed about a longer one. deg: the way it points, 0 down, 90 to the right, 180 up
export const HUM = 198, FORE = 186, LS = 132, LO = 66;
export function limb(which, part, deg) {
  const a = deg * rad, F = [sin(a), cos(a), 0], X = [cos(a), -sin(a), 0], at = (f, x, z = 0) => V.add(V.add(V.mul(F, f), X, x), [0, 0, 1], z), G = [], add = into(G), L = (which ? FORE : HUM) / 3, seed = which * 40 + part * 13;
  const sheaf = (cx, R, n, r, l) => { for (let i = 0; i < n; i++) { const g = -0.12 * PI + (i / (n - 1)) * 1.24 * PI, x = cx + cos(g) * R, z = sin(g) * R, o = (h1(i, seed) - 0.5) * 20, q = l * (0.86 + 0.24 * h1(i, seed + 3)) / 2, w = (h1(i, seed + 6) - 0.5) * 3, dv = (h1(i, seed + 9) - 0.5) * 0.15;
    add('f' + cx + i, femur(at(o - q, x - w, z), at(o + q, x + w, z), r * (0.9 + 0.2 * h1(i, seed + 12)), i & 1 ? 1 : -1), bone(dv - (z < 1 ? 0.12 : 0), 0.2), { ao: 0.36, cast: 0.14 }); } };
  const wrapped = (f, R, cx = 0, stuff_ = iron(-0.12), w = 3.2, turns = 1) => { for (let j = 0; j < turns; j++) { const S = []; for (let k = 0; k <= 9; k++) { const g = -0.16 * PI + (k / 9) * 1.32 * PI; S.push(at(f + j * (w * 1.7) + (turns > 1 ? (k - 4.5) * 0.4 : 0), cx + cos(g) * R, sin(g) * R)); } add('band' + f + j + cx, tube(S, S.map(() => w), 1), stuff_, { eps: 0.4, ao: 0.24, cast: 0.14 }); } };
  const rag = (q, n, v) => ({ R: RED, v: min(0.6, v * 0.62 + 0.02 - (noise(q[0] * 0.3, q[1] * 0.3, 5) > 0.6 ? 0.14 : 0)), cuts: CUT[6] });
  if (which === 0) {
    add('core', [cone(at(-L / 2 - 6, 0), at(L / 2 + 6, 0), part ? 11 : 15, part === 2 ? 15 : 11, 2)], bone(-0.16), { eps: 0.8 });
    if (part === 0) add('ball', [ell(at(-L / 2 + 1, 0), [19, 19, 17], ID, 4), ell(at(-L / 2 + 12, -10, 4), [10, 10, 9], ID, 4)], bone(0.02), { eps: 0.8 });
    if (part === 2) add('knuckle', [ell(at(L / 2 - 5, -12, 3), [12.5, 12.5, 13], ID, 5), ell(at(L / 2 - 5, 12, 3), [11.5, 11.5, 13], ID, 5), cone(at(L / 2 - 26, 0), at(L / 2 - 6, 0), 11, 15, 6)], bone(0.03), { eps: 0.8 });
    sheaf(0, [14, 13.4, 13][part], 7, 5.2, [46, 62, 46][part]); if (part === 0) wrapped(6, 17.4); if (part === 1) wrapped(0, 16.8, 0, rag, 2.6, 4); if (part === 2) wrapped(-12, 16.4);
  } else {
    // the two bones of the forearm, a gap of dark between them
    for (const s of [1, -1]) { const x0 = [12.5, 11, 9.5][part] * s, x1 = [11, 9.5, 10][part] * s; add('bone' + s, [cone(at(-L / 2 - 6, x0), at(L / 2 + 6, x1), part === 0 && s < 0 ? 8.4 : 6.4, part === 2 && s > 0 ? 8.6 : 6, 2)], bone(-0.08), { eps: 0.7 }); sheaf((x0 + x1) / 2, 7.4, 4, 4.3, [44, 60, 42][part]); }
    if (part === 0) add('point', [cone(at(-L / 2 - 8, -11, -2), at(-L / 2 + 12, -9, 2), 9.6, 7, 3)], bone(0.02), { eps: 0.8 });
    if (part === 0) wrapped(4, 10.6, 11, iron(-0.12), 2.8), wrapped(4, 10.6, -11, iron(-0.14), 2.8); if (part === 1) wrapped(-10, 19, 0, rag, 2.6, 5); if (part === 2) wrapped(2, 18.4, 0, iron(-0.12), 3);
  }
  return cast(LS, LS, LO, LO, G, { seam: 1.6 });
}

// ---------------------------------------------------------------- a hand. side -1 the one at the left of the picture, 1 the right; c: how far it is shut, 0 open .. 1 a fist; deg: the way it points; turn: how far its back is rolled from the eye;
// wide: how far its fingers are spread. The origin is its wrist. Its knuckles are four men's skulls, and the last joint of every finger is ground to a point
export const HS = 250, HO = 125;
export function hand(side, c, deg, { turn = 0, wide = 0.5, tip = 0 } = {}) {
  const a = deg * rad, F = [sin(a), cos(a), 0], X0 = [cos(a) * side, -sin(a) * side, 0], t = turn * rad, N0 = V.cross(X0, F)[2] > 0 ? V.cross(X0, F) : V.mul(V.cross(X0, F), -1), X = V.add(V.mul(X0, cos(t)), N0, sin(t)), N = V.add(V.mul(N0, cos(t)), X0, -sin(t)), k0 = tip * rad, F2 = V.add(V.mul(F, cos(k0)), N, sin(k0)), N2 = V.add(V.mul(N, cos(k0)), F, -sin(k0));
  // X: toward its little finger; N: out of its back
  const at = (f, x, n = 0) => V.add(V.add(V.mul(F2, f), X, x), N2, n), G = [], add = into(G), eyes = [], ph = (id, p, q, r, last, dv = 0) => { const d = V.unit(V.sub(q, p)); add(id, last ? [cone(p, V.mix(p, q, 0.35), r * 1.16, r, 2), cone(V.mix(p, q, 0.35), q, r, 0.7, 1)] : [cone(V.add(p, d, r * 0.4), V.add(q, d, -r * 0.4), r * 0.84, r * 0.78, 2), ell(V.add(p, d, r * 0.3), [r * 1.16, r * 1.16, r * 1.16], ID, 3), ell(V.add(q, d, -r * 0.3), [r * 1.08, r * 1.08, r * 1.08], ID, 3)], bone(dv + (last ? 0.06 : 0)), { ao: 0.34, cast: 0.12, eps: 0.5 }); };
  add('wrist', [ell(at(1, -6, 0), [8, 7, 8], ID, 2), ell(at(2, 7, 0), [8, 8, 8], ID, 2), ell(at(11, -10, 1), [7, 7, 7], ID, 2), ell(at(12, 1, 2), [7, 7, 7], ID, 2), ell(at(11, 11, 1), [7, 7, 7], ID, 2)], bone(-0.06), { eps: 0.6 });
  const bend = (dir, m) => V.add(V.mul(dir, cos(m)), N2, -sin(m));
  for (let i = 0; i < 4; i++) { const s = i - 1.5, x0 = s * 7.4, x1 = s * (12.4 + wide * 3), l = [44, 47, 45, 40][i], b = at(15, x0, 1), kn = at(l, x1, 3 - abs(s)), sp = s * (3 + wide * 13) * (1 - c * 0.8) * rad, dir = V.add(V.mul(F2, cos(sp)), X, sin(sp)), L = [[30, 21, 19], [34, 24, 21], [32, 23, 20], [25, 18, 17]][i];
    ph('meta' + i, b, kn, 5.6, 0, -0.05);
    const a1 = (4 + 84 * c + (i & 1) * 3) * rad, a2 = a1 + (10 + 88 * c) * rad, a3 = a2 + (8 + 58 * c) * rad, p1 = V.add(kn, bend(dir, a1), L[0]), p2 = V.add(p1, bend(dir, a2), L[1]), p3 = V.add(p2, bend(dir, a3), L[2]);
    const lift = c < 0.5 ? 0.13 : 0.04; ph('p' + i, kn, p1, 5.7, 0, lift * 0.6); ph('q' + i, p1, p2, 5, 0, lift); ph('r' + i, p2, p3, 4.6, 1, lift);   // (what hangs from the knuckles is lifted out of its own shade)
    eyes.push(...skullet(add, 'k' + i, facing(V.add(V.add(kn, N2, 5), F2, 2), V.add(V.add(V.mul(N2, 0.9), F2, 0.5), [0, 0, 1], 0.5)), 1.2)); }
  const tb = at(12, -13, 0), t1 = V.add(tb, V.unit(V.add(V.add(V.mul(F2, 0.55 + c * 0.25), X, -0.8 - wide * 0.3 + c * 0.5), N2, -0.25 - c * 0.2)), 30), t2 = V.add(t1, V.unit(V.add(V.add(V.mul(F2, 0.9 - c * 0.3), X, -0.3 + c * 1.1), N2, -0.4 - c * 0.35)), 23), t3 = V.add(t2, V.unit(V.add(V.add(V.mul(F2, 0.9 - c * 0.5), X, 0.1 + c * 0.9), N2, -0.5 - c * 0.3)), 19);
  ph('t0', tb, t1, 6.4, 0, -0.03); ph('t1', t1, t2, 5.8, 0); ph('t2', t2, t3, 5, 1);
  const Pn = cast(HS, HS, HO, HO, G, { seam: 1.8 }); return { F: Pn, at: { eyes: eyes.filter((q) => Pn.pic.seen(q, 5)).map((q) => [round(q[0]), round(q[1])]) } };
}
// the joints: a shoulder under a heap of skulls, an elbow, a wrist
export function joint(which, side) {
  const G = [], add = into(G), eyes = [], S = (i, x, y, z, k, yaw = 0, tip = 0) => eyes.push(...skullet(add, i, facing([x * side, y, z], [sin(yaw * rad) * side, 0.12, cos(yaw * rad)], tip * side), k));
  if (which === 0) { add('ball', [ell([0, 0, 0], [20, 19, 16], ID, 5), cone([-20 * side, -6, -4], [12 * side, -14, 2], 9, 10, 6)], bone(-0.08), { eps: 0.8 }); S('a', -13, -12, 15, 1.5, -20, 8); S('b', 5, -17, 14, 1.6, 14, -6); S('c', 20, -8, 10, 1.45, 42, -14); S('d', -5, 4, 19, 1.55, -8, -10); S('e', 13, 6, 16, 1.5, 30, 12); S('f', -4, -29, 6, 1.35, 0, 4); S('g', 12, 20, 11, 1.35, 20, -4); }
  if (which === 1) { add('ball', [ell([0, 0, 0], [16, 15, 14], ID, 5)], bone(-0.04), { eps: 0.8 }); S('a', -7, -5, 12, 1.4, -14, 10); S('b', 8, 4, 12, 1.4, 18, -12); }
  const F = cast(130, 130, 65, 65, G, { seam: 1.8 }); return { F, at: { eyes: eyes.filter((q) => F.pic.seen(q, 5)).map((q) => [round(q[0]), round(q[1])]) } };
}

// ---------------------------------------------------------------- the lantern in its ribs: three skulls bound mouth to mouth with iron, and the cold fire they were lit with. k 0..3 the fire's turn; b: 0 low, 1 burning, 2 drawn up
export function heart(k, b = 1) {
  const G = [], add = into(G), eyes = []; for (const [i, x, y, z, yaw, tip, kk] of [['a', -13, 0, 2, -40, 8, 1.62], ['b', 13, 0, 2, 40, -8, 1.62], ['c', 0, 13, 9, 0, 0, 1.78]]) eyes.push(...skullet(add, i, facing([x, y, z], [sin(yaw * rad), -0.06, cos(yaw * rad)], tip), kk, (a) => a, -0.04).map((q) => [...q, kk]));
  // the iron that binds them: a cap over their crowns, three straps out of it, a ring beneath
  add('cap', [cone([0, -17, 0], [0, -26, 0], 9, 3, 2)], iron(-0.02), { eps: 0.4 }); for (const x of [-1, 0, 1]) add('strap' + x, tube([[x * 5, -19, 5], [x * 15 + 0.5, -11, 11 - abs(x) * 4], [x * 25, 2, 5 - abs(x) * 5], [x * 21, 19, 6]].slice(0, x ? 4 : 2), [1.8, 1.7, 1.6, 1.6], 0), iron(0.06), { eps: 0.3 });
  add('hook', tube([[0, -28, 0], [0, -46, 0], [0, -64, 0]], [1.4, 1.4, 1.4], 0), iron(0.02), { eps: 0.3 });
  const F0 = cast(110, 150, 55, 90, G, { seam: 1.6 }), B = F0.img, W = B.w, F = new Frame(110, 150, 55, 90), L = F.img;
  // the fire stands behind them in tongues, and looks out of their sockets
  const tongue = (x0, y0, h, w, p) => { for (let y = 0; y < h; y++) { const t = y / h, r = w * sin(min(1, t * 1.05 + 0.3) * PI * 0.86) * (1 - t * 0.35), cx = x0 + sin(t * 3 + p + k * TAU / 4) * 3.4 * t; for (let x = -ceil(r); x <= ceil(r); x++) { const e = abs(x) / (r + 0.01), X = round(55 + cx + x), Y = round(90 + y0 - y), i = Y * W + X; if (e > 1 || Y < 0 || X < 0 || X >= W) continue; const o = WISP.indexOf(L.d[i]); L.d[i] = num(WISP[e < 0.36 && t < 0.62 ? 4 : e < 0.7 && t < 0.85 ? 3 : 2]); void o; } } };
  const H = [0.5, 1, 1.5][b]; tongue(-19, -2, (24 + [0, 5, 2, 7][k]) * H, 5, 0); tongue(19, -1, (26 + [5, 0, 7, 2][k]) * H, 5.4, 2); tongue(-7, -14, (25 + [6, 2, 0, 4][k]) * H, 5, 1); tongue(8, -16, (27 + [2, 6, 3, 0][k]) * H, 6, 4);
  for (let i = 0; i < B.d.length; i++) { const c = B.d[i]; if (!c) continue; const x = i % W - 55, y = floor(i / W) - 90; const q = c === num(BONE[0]) && eyes.reduce((m, e) => min(m, hypot(x - e[0], y - e[1]) / e[3]), 9), nose = c === num(BONE[1]) && y > -8 && y < 24 && abs(x) < 22; L.d[i] = q !== false && q < 2.6 ? num(WISP[q < [0.7, 1.5, 2.1][b] ? 4 : 3]) : nose && b > 1 ? num(WISP[2]) : c; }
  settle(L, KEEP); return F;
}
// ---------------------------------------------------------------- the pall: the red cloth its first dead was buried under, hung down its back from the hoop, torn at the foot. s -4..4: how it swings
export const PW = 330, PH = 290, POX = 165, POY = 12;
export function pall(s = 0) {
  const L = new Img(PW, PH), Lm = 268, slit = (u, a, w, d) => d * max(0, 1 - abs(u - a) / w) ** 0.7, hem = (u) => 1 - 0.13 * noise(u * 5 + 40, 3, 5) - 0.12 * noise(u * 17, 8, 9) - slit(u, 0.4, 0.05, 0.26) - slit(u, -0.62, 0.05, 0.3) - slit(u, -0.17, 0.03, 0.18) - slit(u, 0.78, 0.06, 0.2);
  for (let Y = 0; Y < PH; Y++) for (let X = 0; X < PW; X++) { const x = X + 0.5 - POX, y = Y + 0.5 - POY, v0 = y / Lm; if (v0 < 0 || v0 > 1.02) continue; const w = 78 + 34 * v0 ** 0.8 + abs(s) * 3 * v0, sh = s * (15 * v0 ** 1.6 + 2.4 * sin(v0 * 5 + 0.6) * v0), u = (x - sh) / w; if (abs(u) > 1) continue; const v = v0 - 0.05 * abs(sin(u * PI * 2.5)); if (v < 0 || v > hem(u)) continue;
    // gathered at the hoop, falling in folds that open toward the foot, no two of a width: old wool, heavy, its red gone to the colour of a scab where the light does not reach
    const uu = u + 0.07 * sin(u * 7 + 1) + 0.035 * sin(v * 3 + u * 5), ph = uu * PI * (4.1 - v * 0.5) + s * 0.26 * v + 0.5, sl = sin(ph + 0.5 * sin(ph)), cr = cos(ph), amp = 0.55 + 0.45 * min(1, v * 1.8);
    let q = 0.3 + sl * 0.24 * amp - max(0, -cr) * 0.2 * amp + max(0, sin(ph * 2 + 1.2)) * 0.06 * v - (v < 0.09 ? 0.12 : 0) - abs(u) ** 6 * 0.1 - v * 0.05;
    if (noise(u * 14, v * 11, 13) > 0.66) q -= 0.08; if (noise(u * 7 + 3, v * 9, 31) > 0.86 && v > 0.42) continue;
    const g = abs(v - 0.86) < 0.012 || abs(v - 0.825) < 0.004; if (g && noise(u * 9, 2, 3) > 0.34) { L.d[Y * PW + X] = num(GOLD[q > 0.42 ? 2 : q > 0.2 ? 1 : 0]); continue; }
    L.d[Y * PW + X] = num(RED[q > 0.5 ? 3 : q > 0.3 ? 2 : q > 0.1 ? 1 : 0]); }
  settle(L, new Set()); const F = new Frame(PW, PH, POX, POY); F.img.d.set(L.d); F.finish(); settle(F.img); return F;
}
// old wool going down and gone down. n: 0..2 it has slipped its hoop and folds up on itself, its foot spreading over the bones; 3 landing, still full of air; 4 settled: slumped over what is under it, in
// uneven humps, swags hung between them, its hem pooled, a torn corner dragged out down the heap
export function shroud(n) {
  const W = 320, H = 260, OX = 160, OY = 224, L = new Img(W, H), g = (x, c, w) => Math.exp(-(((x - c) / w) ** 2)), tall = n < 3;
  const P = [[[-58, 200, 26], [54, 188, 28]], [[-62, 152, 30], [50, 134, 32]], [[-64, 108, 34], [34, 88, 40], [92, 52, 24]], [[-50, 86, 44], [10, 70, 40], [74, 40, 34]], [[-44, 64, 40], [2, 46, 34], [70, 30, 40]]][n], x0 = [-96, -104, -112, -120, -128][n], x1 = [92, 100, 116, 128, 136][n], low = [150, 100, 58, 52, 34][n], amp = tall ? 1 : 1.35;
  // (between two humps the edge hangs in a bight; past them it falls away)
  const top = (x) => { const e = min(1, (x - x0) / 30, (x1 - x) / 26); if (e <= 0) return 1e9; let m = 0; for (const [i, [c, h, w]] of P.entries()) { m = max(m, h * g(x, c, w)); const q = P[i + 1]; if (q && x > c && x < q[0]) { const t = (x - c) / (q[0] - c), y = h + (q[1] - h) * t - (min(h, q[1]) - low) * (4 * t * (1 - t)) ** 0.6; m = max(m, y); } } const o = x < P[0][0] ? P[0] : x > P.at(-1)[0] ? P.at(-1) : null; if (o) m = max(m, o[1] * max(0, 1 - (abs(x - o[0]) / (abs((o === P[0] ? x0 : x1) - o[0]) + 1)) ** (tall ? 2.6 : 1.5))); return -m * (tall ? 1 : e ** 0.3) - (4 * noise(x * 0.09 + n, 2, 5) + 3 * noise(x * 0.3, 1, 6)); };
  const foot = (x) => { const u = (x - (x0 + x1) / 2) / ((x1 - x0) / 2); return 8 + 6 * u * u - 11 * noise(x * 0.045 + 4, 1, 31) - 6 * noise(x * 0.19, 3, 32) + (tall ? 0 : 22 * max(0, 1 - abs(x - x0 - 22) / 18) + 11 * max(0, 1 - abs(x - 60) / 11)); }, crease = (f) => sin(f + 0.55 * sin(f)), pit = (f) => max(0, -cos(f + 0.4)) ** 1.6;
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) { let x = X + 0.5 - OX; const y = Y + 0.5 - OY, bk = 20 - n * 4; if (tall) x -= (2 + n * 2.4) * sin(y / bk + 1) * min(1, max(0, -y / 60 + 0.4)); const a = top(x), b = foot(x); if (y < a || y > b) continue; const t = (y - a) / max(1, b - a), s = (top(x + 4) - top(x - 4)) / 8, wr = 5 * noise(x * 0.05, y * 0.04, 21) - 2.5;
    // folds run out from each hump, close together where they start and opening as they fall; swags hang between
    let q = 0, ws = 0; for (const [i, [c, h, w]] of P.entries()) { const k = g(x, c, w * 1.5) + 0.02, f = atan2(x - c, max(4, y + h + (tall ? 34 : 14))) * (tall ? 13 : 8.4) + i * 2.1 + wr * 0.5; ws += k; q += k * amp * (0.25 * crease(f) - 0.2 * pit(f)); }
    const e0 = y - a, sw = e0 * (tall ? 0.16 : 0.34) + wr * 0.5, k0 = 0.6 * Math.exp(-e0 / (tall ? 46 : 30)); q = (q + k0 * (0.24 * crease(sw - 1.2) - 0.16 * pit(sw - 1.2))) / (ws + k0) + 0.35 + max(-0.15, min(0.15, s * 0.16));
    if (tall) { const f = y / bk + 0.03 * x; q += (0.05 + n * 0.05) * sin(f) - (0.04 + n * 0.04) * pit(f); }   // (it buckles as it goes down)
    const pool = b - y; if (pool < 17) { const f = x * 0.15 + pool * 0.42 + wr; q += 0.17 * crease(f) - 0.12 * pit(f) - (pool > 13 ? 0.14 : 0); }
    if (e0 < 2.5) q += 0.17; else if (e0 < 6) q -= 0.07; q -= t * 0.08; if (noise(x * 0.12, y * 0.14, 7) > 0.7) q -= 0.07; if (t > 0.3 && noise(x * 0.11 + 2, y * 0.055, 14) > 0.86) continue;
    if (abs(pool - 6) < 1 && noise(x * 0.12, 2, 3) > 0.42) { L.d[Y * W + X] = num(GOLD[q > 0.42 ? 2 : q > 0.2 ? 1 : 0]); continue; } L.d[Y * W + X] = num(RED[q > 0.56 ? 3 : q > 0.34 ? 2 : q > 0.14 ? 1 : 0]); }
  settle(L, new Set()); const F = new Frame(W, H, OX, OY); F.img.d.set(L.d); F.finish(); settle(F.img); return F;
}
// what falls off it whole when its chest gives way: a collarbone (w 0) or a shoulder blade (1), at 8 ways; a rib (2) or the breastbone (3), at 16
export function slab(w, k) {
  const a = k * 22.5 * rad, X = [cos(a), sin(a), 0], Y = [-sin(a), cos(a), 0], at = (x, y, z = 0) => V.add(V.add(V.mul(X, x), Y, y), [0, 0, 1], z), G = [], add = into(G);
  if (!w) add('c', tube(spline([at(-48, 5), at(-20, -3, 4), at(14, -4, 5), at(48, 6)], 7), [8.6, 6, 4.8, 4.4, 4.4, 4.8, 6, 8], 2).concat([ell(at(-50, 1), [7, 6, 6], ID, 2), ell(at(51, 2, 2), [7.4, 7, 6], ID, 2)]), (q, n, v) => { const o = bone(0.03)(q, n, v); return { ...o, v: o.v - (noise(V.dot(q, X) * 0.12 + 5, V.dot(q, Y) * 0.2, 9) > 0.6 ? 0.13 : 0) }; }, { eps: 0.6 });
  else if (w === 2) add('r', tube(Array.from({ length: 15 }, (_, j) => { const t = j / 14, u = (-168 + 146 * t) * rad; return at(cos(u) * 54 + 2, sin(u) * 40 + 20, 5 * sin(t * PI)); }), Array.from({ length: 15 }, (_, j) => 4.3 - j * 0.1), 8), (q, n, v) => { const o = bone(0.02)(q, n, v); return { ...o, v: o.v - (noise(V.dot(q, X) * 0.12 + 2, V.dot(q, Y) * 0.2, 9) > 0.6 ? 0.13 : 0) }; }, { eps: 0.6 });
  else if (w === 3) add('s', [-1, 1].flatMap((z) => [cone(at(-34, 8 * z), at(-20, 4 * z, 1), 7, 6, 3), cone(at(-16, 4 * z, 1), at(3, 5.4 * z, 2), 5.4, 6, 2), cone(at(8, 5.4 * z, 2), at(24, 3.6 * z, 1), 5.8, 5, 2), ...[-17, -4, 6, 16].map((u) => ell(at(u, 10.4 * z, 1), [3, 3.4, 3], ID, 1))]).concat([cone(at(-30, 0, 2), at(-20, 0, 3), 8, 6, 4), cone(at(-16, 0, 3), at(4, 0, 4), 5, 6.4, 4), cone(at(7, 0, 4), at(24, 0, 2), 6, 5, 4), cone(at(27, 0, 1), at(38, 0), 4.4, 2, 2)]), bone(0.03), { eps: 0.6, holes: [ell(at(-44, 0, 2), [7, 5, 12], ID, 1)] });
  else { add('b', [cone(at(-30, -18), at(26, 2), 6, 5, 7), cone(at(-30, 16), at(26, 2), 5, 5, 7), cone(at(-32, -18), at(-30, 16), 6, 5, 7), ell(at(-10, 0, -2), [22, 14, 4], ID, 6), ...tube([at(-32, -8, 3), at(-10, -8, 5), at(16, -8, 5)], [3, 3.4, 4.4], 3)], bone(-0.02), { eps: 0.7 }); }
  return cast(124, 124, 62, 62, G); }
// ---------------------------------------------------------------- its back below the ribs: five bones of the spine from its hips up; its hips, sunk in the heap
export function loin(i, tw = 0) { const h = cageFrame(tw, 4), G = [], add = into(G), at = h.at.bind(h), k = [1.3, 1.22, 1.14, 1.06, 1][i] ?? 1; add('v', [ell(at(0, 2), [11 * k, 9, 14 * k], h, 2), ell(at(0, -5), [11 * k, 5, 17 * k], h, 2)], bone(0.02)); for (const z of [1, -1]) add('w' + z, [cone(at(-2, 1, 10 * k * z), at(-5, 4, 27 * k * z), 4.4, 1.8, 2)], bone(-0.04)); return cast(100, 50, 50, 25, G); }
export function hips() { const h = cageFrame(0, 14), G = [], add = into(G), at = h.at.bind(h);
  add('sacrum', [cone(at(4, 26), at(0, 12), 15, 13, 5), cone(at(0, 12), at(-4, -12), 13, 7, 5)], bone(-0.04), { eps: 0.7, holes: [-1, 1].flatMap((z) => [16, 6, -3].map((u, i) => ell(at(18, u, (7.5 - i * 1.3) * z), [8, 1.7, 2], h))) });
  for (const z of [1, -1]) {   // each side one fan of bone, broad above and drawn in to the socket below, lipped along its crest, bitten out in front
    const f = (q) => q.map(([a, u, r]) => at(a, u, r * z)), C = f(spline([[4, 24, 16], [-1, 33, 27], [-3, 38, 43], [1, 34, 60], [8, 22, 72]], 10));
    add('wing' + z, [...tube(f([[1, 21, 18], [-3, 22, 36], [-1, 22, 52], [6, 16, 66]]), [12, 15, 15, 9], 9), ...tube(f([[-1, 12, 34], [4, -4, 42], [8, -18, 46]]), [17, 13, 12], 8)], (q, n, v) => { const r = abs(V.dot(q, h.N)), u = V.dot(q, h.U), k = min(1, max(0, 1.9 * (1 - hypot((r - 46) / 25, (u - 19 + (r - 46) * 0.16) / 15)))), o = bone(-0.06)(q, n, v); return { ...o, v: min(o.v, 0.74) - 0.4 * k - (noise(r * 0.12 + 9, u * 0.1, 7) > 0.62 ? 0.09 : 0) }; }, { eps: 0.8 });
    add('crest' + z, tube(C, C.map((_, i) => 3 + 1.4 * sin((i / 10) * PI)), 4), bone(0.12, 0.34), { eps: 0.8 }); add('spur' + z, tube(f([[8, 22, 72], [11, 12, 68], [11, 6, 60]]), [3.6, 4.6, 3], 5), bone(0), { eps: 0.8 });
    add('socket' + z, [ell(at(14, -17, 52 * z), [9, 11, 11], h)], bone(-0.12), { eps: 0.7, holes: [ell(at(24, -17, 56 * z), [9, 7, 7], h)] }); }
  return cast(190, 110, 95, 60, G); }
// ---------------------------------------------------------------- its heap: the pit's dead, a mound of them, higher at the middle. wide: spilled across the floor
export const EW = [430, 520], EH = 132, EOY = 112;
export function heap(wide = 0) {
  const W = EW[wide], G = [], add = into(G), hw = W / 2 - 22, H = wide ? 74 : 84, top = (x) => H * max(0, 1 - (abs(x) / hw) ** 2.1) ** 0.8, eyes = [];
  add('earth', Array.from({ length: 27 }, (_, i) => { const x = -hw + 8 + (i / 26) * (hw * 2 - 16), t = top(x); return cone([x, -t + 14, -26], [x, 4, -14], 9, 12, 6); }), (q, n, v) => ({ R: EARTH, v: v * 0.3, cuts: CUT[EARTH.length] || CUT[6] }), { eps: 1, noShadow: 1 });
  const N = wide ? 190 : 165; for (let i = 0; i < N; i++) { const r = (k) => h1(i, k + wide * 9), row = r(0), x = (r(1) * 2 - 1) * (hw - 6), t = top(x), y = -t * (1 - row * 0.92) + 3 - 4 * r(2), z = -20 + row * 44 + r(3) * 8, dv = -0.17 - row * 0.1; if (t < 7) { if (r(9) > 0.5) continue; }
    if (r(4) < 0.27) eyes.push(...skullet(add, 'h' + i, facing([x, min(-7, y), z + 5], [(r(5) - 0.5) * 2.2, (r(6) - 0.35) * 0.8, 1], (r(7) - 0.5) * 90), 1.05 + r(8) * 0.25, (a) => a, dv));
    else { const g = (r(5) - 0.5) * 2.4 + (x > 0 ? 0.35 : -0.35), l = 13 + r(6) * 11, d = [cos(g) * l, sin(g) * l, (r(7) - 0.4) * 14]; const a = V.add([x, y, z], d, -1), b = V.add([x, y, z], d); a[1] = min(a[1], -3); b[1] = min(b[1], -3); add('h' + i, femur(a, b, 3 + r(8) * 1.6, r(2) > 0.5 ? 1 : -1), bone(dv, 0.16)); } }
  const F = cast(W, EH, W >> 1, EOY, G, { seam: 1.6 }), L = F.img; for (let y = EOY + 1; y < EH; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0; return { F, at: { eyes: eyes.filter((q) => F.pic.seen(q, 5)).map((q) => [round(q[0]), round(q[1])]) } };
}

// ---------------------------------------------------------------- what is small and loose
const FL = E.flame || E.gold, tongueAt = (L, x0, y0, h, w, lean, p, R, hot = 1) => { for (let y = 0; y < h; y++) { const t = y / h, r = w * sin(min(1, t * 1.05 + 0.3) * PI * 0.86) * (1 - t * 0.35), cx = x0 + lean * t * t + sin(t * 3.2 + p) * w * 0.4 * t; for (let x = -ceil(r); x <= ceil(r); x++) { const e = abs(x) / (r + 0.01), X = round(cx + x), Y = round(y0 - y); if (e > 1 || X < 0 || Y < 0 || X >= L.w || Y >= L.h) continue; L.d[Y * L.w + X] = num(R[min(R.length - 1, (e < 0.4 && t < 0.55 ? 3 : e < 0.72 && t < 0.82 ? 2 : 1) + hot)]); } } };
// the fire in a socket. n: 0 a last ember, 1 burning, 2 flared (it licks out over the brow); k: its turn. A candle's flame, and one of the pit's lamps
export function eye(n, k, s = 1) { const F = new Frame(48, 56, 24, 40), L = F.img, el = (rx, ry, c) => { for (let y = -ceil(ry); y <= ry; y++) for (let x = -ceil(rx); x <= rx; x++) if ((x / rx) ** 2 + ((y + x * s * 0.2) / ry) ** 2 <= 1) L.d[(40 + y) * 48 + 24 + x] = num(c); };
  if (n === 0) { el(2.5, 1.5, WISP[k & 1 ? 2 : 3]); return F; } if (n === 1) { tongueAt(L, 24 + 2 * s, 40, 9 + [0, 3, 1, 4][k], 2.6, 2 * s, k * 1.6, WISP); el(5.6, 3.8, WISP[2]); el(4.4, 2.8, WISP[3]); el(2.4, 1.6, WISP[4]); return F; }
  tongueAt(L, 24 + 1 * s, 42, 23 + [0, 6, 2, 9][k], 7.6, 8 * s, k * 1.6, WISP); tongueAt(L, 24 - 5 * s, 39, 11 + [3, 0, 5, 2][k], 3.4, 4 * s, k * 1.6 + 2, WISP); el(9.4, 6, WISP[2]); el(7.6, 4.6, WISP[3]); el(4.8, 3, WISP[4]); return F; }
export function candle(k) { const F = new Frame(12, 18, 6, 16); tongueAt(F.img, 6, 15, 8 + [0, 2, 1, 3][k], 2.3, [0, 1, 0, -1][k], k * 1.6, FL, FL.length > 4 ? 1 : 0); return F; }
// a splinter of bone, cold fire at its broken end; h: of 16 ways
export function shard(h) { const a = h * 22.5 * rad, F = [sin(a), cos(a), 0], X = [cos(a), -sin(a), 0], at = (f, x, z = 0) => V.add(V.add(V.mul(F, f), X, x), [0, 0, 1], z), G = [], add = into(G); add('fire', [cone(at(-6, 0, -3), at(-17, sin(h) * 2, -3), 3.6, 0.6, 1)], (q) => { const f = V.dot(q, F); return { R: WISP, v: 0, i: f > -9 ? 4 : f > -13 ? 3 : 2, fix: 1 }; }, { noShadow: 1, ao: 0 }); add('b', [cone(at(-6, 0), at(4, 0.6), 2.8, 2.4, 1), cone(at(4, 0.6), at(14, 0), 2.4, 0.4, 0), cone(at(-5, 1), at(-9, 2.4), 1.8, 0.5, 0)], bone(0.12, 0.3), { ao: 0.2 }); return cast(44, 44, 22, 22, G); }
export function bit(h) { const G = [], add = into(G); if (h > 5) skullet(add, 'a', facing([0, 0, 0], [h === 6 ? 0.7 : -0.6, 0.3, 1], h === 6 ? 35 : -60), 1.2); else { const a = h * 30 * rad, l = [11, 9, 12, 8, 11, 10][h]; add('f', femur([-cos(a) * l, -sin(a) * l, 0], [cos(a) * l, sin(a) * l, 2], 2.9, h & 1 ? 1 : -1), bone(0)); } return cast(40, 40, 20, 20, G); }
// what is strung from its arms: skulls no bigger than a man's, on a cord with small bones between. tip -2..2
export function bead(t) { const G = [], add = into(G); skullet(add, 'a', facing([0, 1, 0], [t * 0.16, 0.05, 1], t * 13), 1.08); return cast(28, 32, 14, 14, G); }
export function link(h) { const a = h * 22.5 * rad, G = [], add = into(G); add('f', femur([-sin(a) * 7, -cos(a) * 7, 0], [sin(a) * 7, cos(a) * 7, 0], 1.9), bone(-0.06)); return cast(24, 24, 12, 12, G); }
// one of the pit's dead coming up out of the earth: k 0 the earth cracked, 1 heaved up, 2 the hands out, 3 up to the ribs, 4 clawing, 5 going down again. v: two of them
export function dead(v, k) {
  const G = [], add = into(G), up = [-60, -46, -26, 0, 0, -30][k], s = v ? -1 : 1, clod = (q, n, w) => ({ R: EARTH, v: w * 0.8 + 0.12 - (noise(q[0] * 0.3, q[1] * 0.3, 3) > 0.6 ? 0.14 : 0), cuts: CUT[EARTH.length] || CUT[6] });
  const N = [5, 9, 11, 11, 11, 9][k], hw = [11, 14, 17, 18, 18, 16][k]; for (let i = 0; i < N; i++) { const t = (i + 0.5) / N * 2 - 1, h = [2, 6, 7, 6, 6, 5][k] * (1 - t * t * 0.7) * (0.6 + 0.6 * h1(i, v)); add('c' + i, [ell([t * hw, 1 - h * 0.5, 6 + (i % 3) * 3], [3.4 + 2 * h1(i, 3), max(1.4, h * 0.8), 3.4], frameOf([0, 0, 0], h1(i, 5) * 90, 20))], clod, { eps: 0.3 }); }
  if (k > 1) { const Y = (y) => -y - up; if (k !== 2) skullet(add, 'h', facing([1.5 * s, Y(33), 4], [0.45 * s, -0.12, 1], -10 * s), 1.05); add('spine', [cone([0, Y(26), 0], [-1 * s, Y(2), 0], 2, 2.2, 1)], bone(-0.1)); for (let i = 0; i < 4; i++) for (const z of [1, -1]) add('r' + i + z, tube([[0, Y(23 - i * 4.4), 0], [7 * z, Y(23 - i * 4.6), 2], [6.6 * z, Y(20 - i * 4.8), 6], [1.4 * z, Y(19 - i * 4.6), 7]], [1.1, 1.3, 1.2, 1], 1), bone(-0.02), { eps: 0.3 });
    const arm = (z, ex, ey, hx, hy, open) => { const S_ = [8 * z, Y(26), 2], e_ = [ex, Y(ey), 5], w = [hx, Y(hy), 8]; add('u' + z, femur(S_, e_, 1.9), bone(0.02), { eps: 0.3 }); add('f' + z, [cone(e_, w, 1.7, 1.4, 1)], bone(0.04), { eps: 0.3 }); const d = V.unit(V.sub(w, e_)), x = V.unit(V.cross(d, [0, 0, 1])); for (let i = 0; i < 4; i++) { const m = V.add(V.add(w, d, 4.4), x, (i - 1.5) * 2.4), t = V.add(V.add(m, d, open ? 5 : 2.6), x, (i - 1.5) * (open ? 1.5 : 0.4) + (open ? 0 : 2 * z)); add('g' + z + i, [cone(w, m, 1.2, 1, 0), cone(m, V.add(t, [0, 0, 1], 3), 1, 0.7, 0)], bone(0.1), { eps: 0.25 }); } };
    if (k === 3 || k === 2) { arm(s, 13 * s, 35, 8 * s, 45, 1); arm(-s, -13 * s, 30, -11 * s, 41, 1); } else if (k === 4) { arm(s, 15 * s, 31, 11 * s, 40, 0); arm(-s, -12 * s, 34, -5 * s, 46, 1); } else { arm(s, 14 * s, 33, 13 * s, 44, 0); arm(-s, -14 * s, 28, -15 * s, 38, 0); } }
  const F = cast(64, 80, 32, 68, G, { seam: 1.4 }), L = F.img; for (let y = 70; y < 80; y++) for (let x = 0; x < 64; x++) L.d[y * 64 + x] = 0; return F;
}
// what a blow leaves in the air: a fist's fall in streaks over it (d 0..2), the fingers' drag along the stone (g 0..1, dir), and the dust that is beaten up (b 0..6)
const TAN = B2.ossein, flat = (W, H, OX, OY, fn) => { const F = new Frame(W, H, OX, OY), L = F.img; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = fn(x - OX + 0.5, y - OY + 0.5); if (c) L.d[y * W + x] = num(c); } return F; };
const streak = (P, len, along, across) => { let c = 0; for (const [a, o, l, w] of P) { const t = (along - o) / l; if (t < 0 || t > 1) continue; const r = w * min(1, t * 7 + 0.25) * (1 - t) ** 0.8, e = abs(across - a); if (e < max(0.5, r)) c = TAN[t < 0.3 && e < r * 0.6 ? 7 : t < 0.66 ? 6 : 4]; } void len; return c; };
export const fall = (d) => flat(84, 180, 42, 176, (x, y) => streak([[[-27, 6, 74, 2], [-19, 0, 122, 2.8], [2, 4, 148, 3.4], [16, 0, 96, 2.4], [28, 10, 62, 1.8]], [[-27, 4, 96, 2.2], [-18, 0, 158, 3.2], [-4, 8, 108, 2.2], [9, 2, 170, 3.4], [27, 6, 118, 2.4]], [[-22, 46, 66, 1.8], [4, 60, 92, 2.4], [20, 38, 54, 1.6]]][d], 0, -y, x));
export const drag = (g, dir) => flat(200, 40, 100, 36, (X, y) => streak(g ? [[-27, 20, 60, 1.8], [-16, 12, 92, 2.2], [-6, 16, 112, 2.4]] : [[-28, 6, 84, 2], [-19, 0, 118, 2.6], [-10, 4, 96, 2.2], [-3, 0, 130, 2.8]], 0, 60 - X * dir, y));
// (two low banks of it, rolling away to either side, thinning as they go)
export const dust = (b) => { const t = b / 6, P = [];
  for (let i = 0; i < 8; i++) { const s = i & 1 ? 1 : -1, k = i >> 1, out = 1 - (1 - t) ** 2.2, R = [13, 10, 11.5, 8][k] * (0.9 + 0.25 * h1(i, 3)) * [0.72, 1, 1.02, 0.92, 0.74, 0.52, 0.32][b]; P.push([s * (12 + k * 9 + (10 + k * 23 + 6 * h1(i, 5)) * out), -R * 0.55 - (3 + 12 * h1(i, 7)) * sin(min(1, t * 1.1 + 0.08) * PI * 0.62) * (k === 3 ? 0.4 : 1), R, i]); }
  // each puff is three or four round heads of its own, lit on the crown and dark beneath: never one bank with a flat foot
  const puff = (x, y, [X, Y, R, i]) => { let best = 0, up = 0; for (let n = 0; n < 4; n++) { const a = -PI * (0.08 + 0.28 * n) + h1(i, n + 20) * 0.5, r = R * (0.52 + 0.2 * h1(i, n + 30)), hx = X + Math.cos(a) * R * 0.62, hy = Y + sin(a) * R * 0.42, d = 1 - hypot(x - hx, (y - hy) * 1.18) / r; if (d > best) { best = d; up = (hy - y) / r + (x - hx) / r * 0.35; } } return best > 0 ? [best, up] : 0; };
  return flat(260, 60, 130, 52, (x, y) => { let c = 0; for (const p of P) { const q = puff(x, y, p); if (!q || y > 1 - 2.4 * abs(sin(x * 0.21 + p[3]))) continue; c = BONE[q[1] > 0.12 ? 4 : q[1] > -0.62 ? 3 : 2]; } return c; }); };
// the collar when it has come down: lying on the heap about the fallen skull, its candles out
export function hoopDown(l) { const G = [], add = into(G), q = hoop(add, cageFrame(0, 0), [0, 0], l, 88, 24); return { F: cast(250, 130, 125, 65, G, { seam: 2 }), at: { flame: q.flame.map((v) => [round(v[0]), round(v[1])]) } }; }

// ---------------------------------------------------------------- what the bake asks for, by name
export function paint(p) { let q; q = { skull: () => skull(p.look, p), cage: () => cage(p.l, p.tw, p), limb: () => limb(p.w, p.p, p.a), hand: () => hand(p.s, p.c, p.a, p), joint: () => joint(p.w, p.s), heart: () => heart(p.i, p.b), pall: () => pall(p.s), loin: () => loin(p.i, p.tw), hips: () => hips(), shroud: () => shroud(p.i), slab: () => slab(p.w, p.i), heap: () => heap(p.w), eye: () => eye(p.n, p.i, p.s), candle: () => candle(p.i), shard: () => shard(p.i), bit: () => bit(p.i), bead: () => bead(p.i), link: () => link(p.i), dead: () => dead(p.v, p.i), fall: () => fall(p.i), drag: () => drag(p.i, p.d), dust: () => dust(p.i), hoopd: () => hoopDown(p.l) }[p.k](); const F = q.F || q; return { layers: { body: F.img }, at: q.at || {} }; }
