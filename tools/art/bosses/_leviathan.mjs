// THE SLUICE LEVIATHAN, piece by piece: its head with the iron gate for a jaw, the plated rings of its body, the sails of its crest, its two great
// fins and its fluke, each modelled in three dimensions and looked at along every heading it is ever drawn at. The game strings them on a chain
// (src/bosses/aqueduct.js); nothing is a turned picture. Skipped by tools/bake_packs.mjs (the leading underscore); baked by aqueduct.mjs.
//
// A heading is an angle: 0 straight down, 90 level, 180 straight up, the beast facing right (the game mirrors it for the other half of the circle).
// A piece's own space: [f, u, r] forward along its way, up out of its back, out to the eye.
import { C, clamp, lerp } from '../px.mjs';
import { Frame } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim } from './_figure.mjs';

const { sin, cos, abs, max, min, PI, hypot, floor, atan2, round, sqrt } = Math, TAU = PI * 2;
const E = PAL.ENV, B2 = PAL.BOSSES_2, FE = PAL.FOES_ELEMENTS;
export const HIDE = B2.hide, BELLY = B2.belly, BLIND = B2.blind, IRON = E.iron, RUST = PAL.ENV.rust || ['#2e1612', '#5a2c18', '#8a4a22', '#b86c2c', '#dc9a48'], WEB = FE.fin, BARN = FE.barn, GOLD = E.gold, WATER = FE.water;
const RAMPS = [HIDE, BELLY, BLIND, IRON, RUST, WEB, BARN, GOLD];
export const STEP = stepUp(RAMPS), num = (c) => (typeof c === 'number' ? c : C(c));
export const KEEP = new Set([...BLIND.slice(2), WEB[0]].map(num));
export const CUT = { 5: [0.16, 0.36, 0.6, 0.86], 6: [0.12, 0.28, 0.46, 0.66, 0.9], 7: [0.1, 0.22, 0.37, 0.54, 0.73, 0.94], 8: [0.08, 0.2, 0.33, 0.47, 0.62, 0.78, 0.94] };
const HV = V.unit([0.4, -0.52, 1.1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
export const stuff = (R, dv = 0, sp = 0, k = 14) => (q, n, v) => ({ R, v: v + dv + (sp ? glint(n, k) * sp : 0), cuts: CUT[R.length] });
export const iron = (dv = 0, rusty = 0.35, sd = 3) => (q, n, v) => { const w = noise(q[0] * 0.11 + q[2] * 0.05, q[1] * 0.09, sd); if (w > 0.86 - rusty * 0.72) return { R: RUST, v: v * 0.8 + dv - 0.02, cuts: CUT[5] }; return { R: IRON, v: v * 0.92 + dv + 0.04 + glint(n, 18) * 0.42, cuts: CUT[6] }; };
const dusk = (m, d = 0.24) => (q, n, v) => { const o = m(q, n, v - d); return o.fix ? { ...o, i: max(0, o.i - 1) } : o; };
export function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(o.tidy ?? 2).seams(o.seam ?? 1.6), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); F.finish(); settle(L, KEEP); F.pic = Q; return F; }
export const into = (G) => (name, solids, mat, x = {}) => { if (solids.length) G.push({ name, solids, mat, ...x }); };
export const tube = (Q, R, k = 3) => Q.slice(1).map((q, i) => cone(Q[i], q, R[i], R[i + 1], k));
export const ringOf = (o, A, B, r, w, n = 14) => Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, q = (g) => V.add(V.add(o, A, r * cos(g)), B, r * sin(g)); return cone(q(a), q(b), w, w, 0); });
export const frameAt = (deg, yaw = 0, roll = 0) => frameOf([0, 0, 0], yaw, 90 - deg, [0, 0, 0], roll);

// ---------------------------------------------------------------- the head. s: { jaw: how far the gate has dropped (deg), eye: 0 shut 1 half 2 open 3 lit, ear: how wide the fins at the cheek stand (0..1), brow: how hard it scowls (0..1),
// gill: how far the gills stand open (0..1), torn: the gate gone, tongue: lolling (0..1), slew: the gate hung askew (deg) }
export const HW = 236, HH = 236, HO = 118, YAW = 20;
export function head(deg, s = {}) {
  const { jaw = 0, eye = 2, ear = 0.4, brow = 0.5, gill = 0.2, torn = 0, tongue = 0, slew = 0 } = s;
  const h = frameAt(deg, YAW, 4), at = h.at, G = [], add = into(G), inv = h.inv;
  // the hide of the skull: near black along the crown, green down the cheek, going pale at the lip
  const skin = (dv = 0) => (q, n, v) => { const p = inv(q), up = V.dot(n, h.U); if (p[1] < -9.5 + p[0] * 0.02 && p[0] > -10) return { R: BELLY, v: v * 0.8 + dv - 0.02, cuts: CUT[6] };
    const plate = abs(((p[0] + 60 + abs(p[2]) * 0.7) % 15) - 7.5) > 6.6 && up > 0.25 && p[0] < 50; return { R: HIDE, v: v * 0.94 + dv - max(0, up) * 0.06 + glint(n, 20) * 0.34 - (plate ? 0.2 : 0), cuts: CUT[7] }; };
  // the hood: the skull's own plates standing back over the first ring of the neck
  const HZ = [[-142, -44, 0], [-44, 4, 1], [4, 47, 2], [47, 90, 3], [90, 133, 3], [133, 176, 2], [176, 218, 1]], zoneH = (p) => { let a = atan2(p[1], p[2]) / rad; if (a < -142) a += 360; for (const z of HZ) if (a >= z[0] && a < z[1]) return [z[2], (a - z[0]) / (z[1] - z[0])]; return [0, 0.5]; };
  const hem = (p) => { const [z, t] = zoneH(p), k = 1 - abs(t * 2 - 1); return [-44, -46, -48, -50][z] - [0, 7, 8, 11][z] * k ** 0.8; };
  add('hood', [cone(at(-72, 1), at(-30, 0.5), 29.5, 24.5, 8), ell(at(-24, 0), [22, 23, 24], h, 9)], (q, n, v) => { const p = inv(q), [z, t] = zoneH(p), e = p[0] - hem(p), sd = min(t, 1 - t) * 20; if (!z) return { R: BELLY, v: v * 0.84 + 0.06 - (((p[0] + 90) % 8) < 1.4 ? 0.18 : 0), cuts: CUT[6] };
    return { R: HIDE, v: v * 0.9 + [0, 0.06, 0, -0.07][z] + glint(n, 16) * 0.26 + (e < 2 ? 0.2 : 0) - (sd < 1 && e > 2 ? 0.24 : 0), cuts: CUT[7] }; }, { keep: (x, y, z) => { const p = inv([x, y, z]); return p[0] > hem(p); }, through: 1, eps: 0.9, ao: 0.3, cast: 0.06 });
  // the skull: a long pike's snout under a heavy crown, and the muscle that works the gate
  add('skull', [ell(at(-12, 8), [30, 18, 21], h, 9), cone(at(6, 5), at(48, 0), 16.5, 11.5, 9), ell(at(58, 0.5), [15, 9, 13.5], h, 7), ell(at(64, 7, 6), [6, 4.4, 4], h, 3), ell(at(64, 7, -6), [6, 4.4, 4], h, 3), cone(at(30, 13), at(58, 9), 4.4, 3.2, 5)], skin(), { eps: 0.9, ao: 0.44,
    holes: [ell(at(66, 9.2, 8.4), [2.6, 1.8, 2.4], h), ell(at(10.5, 9, 18), [7.4, 6, 7], h)] });
  add('cheek', [ell(at(-16, -4, 17), [17, 15, 9], h, 5), ell(at(-16, -4, -17), [17, 15, 9], h, 5)], skin(0.03), { eps: 0.9 });
  // the brow: a ridge of bone over the eye that runs back into a horn
  const by = 17.5 - brow * 3; for (const z of [1, -1]) { const w = z > 0 ? (m) => m : dusk;
    add('brow' + z, tube([at(26, by - 5.5, 12 * z), at(14, by, 17 * z), at(-4, by + 4, 19 * z), at(-20, 24, 19 * z)], [2.6, 5, 5.6, 5.4], 3), w((q, n, v) => ({ R: HIDE, v: v + 0.12 + glint(n, 10) * 0.2, cuts: CUT[7] })), { eps: 0.6 });
    add('horn' + z, tube([at(-18, 24, 19 * z), at(-36, 33, 21 * z), at(-54, 38, 20 * z), at(-72, 38, 17 * z), at(-86, 34, 14 * z)], [5.6, 4.9, 3.9, 2.6, 0.7], 2), w((q, n, v) => { const p = inv(q), g = ((-p[0] * 0.9 + p[1] * 0.3 + 300) % 9) < 1.7; return { R: BARN, v: v * 0.9 + 0.1 - (g ? 0.3 : 0) - (p[0] > -26 ? 0.14 : 0), cuts: CUT[5] }; }), { eps: 0.5 });
  }
  // the eye: blind, and lit from behind like a lamp in fog
  add('ball', [ell(at(10.5, 8.6, 13.4), [6.4, 5.6, 5], h, 0)], (q, n, v) => { const p = inv(q), d = hypot(p[0] - 11.6, p[1] - 9.4), lid = eye === 0 ? 99 : eye === 1 ? 8.4 : 13.4, i = p[1] > lid ? -1 : eye === 0 ? -1 : d < 2 ? 4 : d < 3.7 ? 3 : d < 5 ? 2 : 1; return i < 0 ? { R: HIDE, v: 0, i: abs(p[1] - 8.4) < 0.8 && eye === 0 ? 0 : 3, fix: 1 } : { R: BLIND, v: 0, i: max(0, i - (eye === 1 ? 1 : 0)), fix: 1 }; }, { eps: 0.4 });
  // the gills: three flaps behind the cheek, red under each
  for (let i = 2; i >= 0; i--) { const x = -30 - i * 7.5, o = gill * (4 + i); add('gill' + i, tube([at(x + 6, 15, 21), at(x - 1 - o * 0.3, 3, 26.5 + o * 0.6), at(x + 2, -12, 23)], [2.4, 4.4, 2.6], 3), skin(0.08), { eps: 0.6 });
    add('red' + i, tube([at(x + 1, 13, 21), at(x - 5 - o * 0.5, 2, 25), at(x - 3, -11, 21.6)], [1.4, 2.6 + o * 0.3, 1.4], 2), (q, n, v) => ({ R: WEB, v: v * 0.7 + 0.12, cuts: CUT[6] }), { eps: 0.5 }); }
  // the fins at the cheek: four rays and the skin between them
  for (const z of [1, -1]) { const e = clamp(ear, 0, 1.3), g = 13 + ear * 13; fan(add, 'ear' + z, at(-22, 7, 22 * z), V.unit(V.add(h.F, h.N, -0.24 * z * (0.3 + e))), V.mul(V.unit(V.add(h.U, h.N, 0.35 * z * e)), 0.56 + e * 0.44), [[96 + 26 * (1 - e), 25], [96 + 26 * (1 - e) + g, 35], [96 + 26 * (1 - e) + g * 2, 41], [96 + 26 * (1 - e) + g * 3, 36], [96 + 26 * (1 - e) + g * 4, 24]], 2.2, z < 0, 0.26, { hem: 2.8 }); }
  // the roof of the mouth and the teeth it was born with
  const lip = (f) => -9.5 + f * 0.02, wide = (f) => (f > 48 ? 11.5 * sqrt(max(0, 1 - ((f - 52) / 21) ** 2)) + 0.6 : 11 + (48 - f) * 0.09);
  add('gum', [cone(at(-4, -10.5), at(58, -8.6), 11, 9, 3)], (q, n, v) => ({ R: WEB, v: v * 0.62 + 0.04, cuts: CUT[6] }), { eps: 0.8 });
  const fang = (z) => [66, 57, 48, 39, 30, 21, 12].map((f, i) => { const l = [8, 13, 8, 10, 7, 9, 6][i]; return cone(at(f, lip(f) + 1, wide(f) * z), at(f - 2.4, lip(f) - l, (wide(f) - 0.6) * z), 2.3, 0.4, 0); });
  add('fang-', fang(-1), dusk(stuff(BARN, 0.2)), { eps: 0.35 }); add('fang', fang(1), stuff(BARN, 0.26), { eps: 0.35 });
  if (!torn) gate(add, h, jaw, slew, tongue); else stumps(add, h, tongue);
  const F = cast(HW, HH, HO, HO, G), P = (f, u, r = 0) => { const q = at(f, u, r); return [round(q[0]), round(q[1])]; }, j = gateFrame(h, jaw, slew), J = (f, u, r = 0) => { const q = j.at(f, u, r); return [round(q[0]), round(q[1])]; };
  return { F, at: { mouth: P(66, -12), neck: P(-46, 1), eye: P(11, 9, 18), lugA: J(80, -32, 0), nose: P(72, 0) } };
}
// the gate: the leaf of an iron sluice torn off its frame, hung where its lower jaw was. Its floor and two sides are flat bars riveted across each other, its lip a row of spikes, its rack runs down the middle of it underneath
const HINGE = [-12, -11, 0];
const gateFrame = (h, jaw, slew = 0) => { const o = h.at(...HINGE), a = jaw * rad, F = V.add(V.mul(h.F, cos(a)), h.U, -sin(a)), U = V.add(V.mul(h.U, cos(a)), h.F, sin(a)), sl = slew * rad, U2 = V.add(V.mul(U, cos(sl)), h.N, sin(sl)), N2 = V.add(V.mul(h.N, cos(sl)), U, -sin(sl)); return { o, F, U: U2, N: N2, at: (f, u = 0, r = 0) => V.add(V.add(V.add(o, F, f + 12), U2, u + 11), N2, r), inv: (p) => { const d = V.sub(p, o); return [V.dot(d, F) - 12, V.dot(d, U2) - 11, V.dot(d, N2)]; } }; };
function gate(add, h, jaw, slew, tongue, loose = 0) {
  const j = gateFrame(h, jaw, slew), { at } = j, L0 = -4, L1 = 74, T = -12, B = -32, M = (L0 + L1) / 2, HL = (L1 - L0) / 2, frame = iron(0.2, 0.06, 9), bar = iron(0.06, 0.2, 5), pit = (q, n, v) => ({ R: IRON, v: 0, i: 0, fix: 1 });
  for (const z of [-1, 1]) { const m = z > 0 ? (a) => a : dusk;
    // what is seen between the bars: the dark of the trough
    add('side' + z, [box(at(M, (T + B) / 2, 13.6 * z), [HL, (T - B) / 2 - 1, 1], j, 0)], pit, { eps: 0.4 });
    add('bar' + z, [9, 22, 35, 48, 61].map((f) => box(at(f, (T + B) / 2, 17.6 * z), [1.7, (T - B) / 2 - 2, 1.6], j, 0.3)), m(bar), { eps: 0.4, ao: 0.1, cast: 0 });
    add('rail' + z, [box(at(M, T - 0.6, 18 * z), [HL + 2, 2.3, 2.4], j, 0.5), box(at(M, B + 1.4, 18 * z), [HL + 2, 2.6, 2.4], j, 0.5), box(at(L0 + 1, (T + B) / 2, 18 * z), [2.6, (T - B) / 2, 2.4], j, 0.4), box(at(L1 - 1, (T + B) / 2, 18 * z), [2.6, (T - B) / 2, 2.4], j, 0.4)], m(frame), { eps: 0.4, ao: 0.1, cast: 0.05 });
    add('rivet' + z, [L0 + 1, L1 - 1].flatMap((f) => [T - 0.6, B + 1.4].map((u) => ell(at(f, u, 20.6 * z), [1.5, 1.5, 1.1], j, 0))), m((q, n, v) => ({ R: IRON, v: 0, i: 5, fix: 1 })), { eps: 0.3 });
    add('spike' + z, [15.5, 28.5, 41.5, 54.5, 67].map((f, i) => cone(at(f, T, 17.4 * z), at(f + 1.2, T + [8, 10, 8, 11, 9][i], 17 * z), 2.9, 0.5, 0)), m(iron(0.22, 0, 2)), { eps: 0.35 }); }
  add('floor', [box(at(M, B + 1, 0), [HL, 1.6, 17], j, 0.4)], bar, { eps: 0.4 });
  add('front', [box(at(L1, (T + B) / 2, 0), [2.4, (T - B) / 2 + 1.6, 18.6], j, 0.5)], frame, { eps: 0.4, ao: 0.1, cast: 0 }); add('spikef', [-15, 15].map((r) => cone(at(L1, T, r), at(L1 + 1.4, T + 9, r), 2.9, 0.5, 0)), iron(0.22, 0, 2), { eps: 0.35 });
  // the eye in its lip that its lifting chain hung from
  add('lug', ringOf(at(L1 + 4.6, B + 0.6, 0), j.F, j.U, 3.2, 1.4, 10), iron(0.2, 0, 1), { eps: 0.3 });
  // the pin it swings on
  for (const z of [-1, 1]) { const m = z > 0 ? (a) => a : dusk; add('arm' + z, [cone(at(-12, -11, 21 * z), at(8, -18, 19.4 * z), 5.2, 4, 0)], m(bar), { eps: 0.4 }); add('pin' + z, [ell(at(-12, -11, 25 * z), [6.2, 6.2, 3], j, 0)], m(iron(0.12, 0.2, 4)), { eps: 0.35 }); add('nut' + z, [ell(at(-12, -11, 28 * z), [2.6, 2.6, 2], j, 0)], m((q, n, v) => ({ R: GOLD, v: v + 0.02, cuts: CUT[6] })), { eps: 0.3 }); }
  if (loose) return;
  // the tongue, on the gate's floor
const t = tongue ? [at(2, B + 6), at(24, B + 9), at(38, B + 13, 8), at(48, T + 5, 17), at(53, T + 1, 23), at(55, B + 1, 25), at(54, B - 13, 24)] : [at(2, B + 6), at(24, B + 7 + jaw * 0.06), at(44, B + 7 + jaw * 0.14), at(58, B + 6), at(66, B + 5)]; add('tongue', tube(t, tongue ? [7, 7, 6, 5, 5, 4.6, 2.4] : [7, 7, 6, 4.4, 2], 4), flesh, { eps: 0.6 });
}
const flesh = (q, n, v) => ({ R: WEB, v: min(0.62, v * 0.62 + (n[1] < -0.55 && n[2] < 0.75 ? 0.2 : 0.02)), cuts: CUT[6] });   // (the tongue: gum, with a wet edge along the top)
// what is left when it is gone: the torn hinge, and its own poor stump of a jaw
function stumps(add, h, tongue) { const { at } = h;
  add('jawbone', [cone(at(-10, -14, 0), at(16, -19, 0), 12, 7, 5), ell(at(20, -20), [9, 5, 8], h, 5)], (q, n, v) => ({ R: WEB, v: v * 0.8 + 0.02, cuts: CUT[6] }), { eps: 0.7 });
  for (const z of [-1, 1]) { const m = z > 0 ? (a) => a : dusk; add('pin' + z, [ell(at(-12, -11, 24 * z), [6, 6, 3], h, 0)], m(iron(0.06, 0.5, 4)), { eps: 0.35 }); add('shard' + z, [cone(at(-12, -11, 23 * z), at(0, -21, 22 * z), 4.6, 1, 0)], m(iron(0.1, 0.4, 4)), { eps: 0.35 }); }
  const t = [at(-2, -13), at(20, -14), at(40, -20 - tongue * 5), at(56, -30 - tongue * 14), at(62, -40 - tongue * 20)]; add('tongue', tube(t, [7, 7, 6, 4.4, 1.6], 4), flesh, { eps: 0.6 });
}

// ---------------------------------------------------------------- the rings of its body. Each is one hoop of plates, its hind edge standing over the ring behind it
// i: which ring (0 at the skull); deg: its heading; roll: 0 its side to the eye, 1 turned halfway to show its back, 2 its back
export const NS = 22;
export const RAD = Array.from({ length: NS }, (_, i) => { const t = i / (NS - 1); return 26.5 * (t < 0.24 ? 0.94 + t * 0.4 : 1.036 * (1 - ((t - 0.24) / 0.76) ** 1.45 * 0.74)); });
export const GAP = RAD.map((r) => 9 + r * 0.32);
export const SHAPES = [0, 2, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21], shapeOf = (i) => { let b = 0; SHAPES.forEach((q, k) => { if (abs(q - i) < abs(SHAPES[b] - i) && q !== 2) b = k; }); return i === 2 ? 1 : b; };   // the rings painted, and which of them each ring of the chain is (2: the one with the shackle)
export function ring(i, deg, roll = 0, o = {}) {
  const r = RAD[i], g = GAP[i], S = Math.ceil(r * 2 + g * 2.8) + 14, H2 = S >> 1, lean = [-13, 34, 90][roll], h = frameAt(deg, 0, lean), { at, inv } = h, G = [], add = into(G), dark = o.dark || 0;
  const fb = -g * 0.62, ff = g * 1.5, r2 = RAD[min(NS - 1, i + 1)];
  // the plates round the hoop: the pair along its back, one high and one low down each flank, the straps of its belly; an angle of 90 is the ridge
  const Z = [[-142, -40, 0], [-40, 3, 1], [3, 46, 2], [46, 90, 3], [90, 134, 3], [134, 177, 2], [177, 218, 1]];
  const zone = (p) => { let a = atan2(p[1], p[2]) / rad; if (a < -142) a += 360; for (const z of Z) if (a >= z[0] && a < z[1]) return [z, (a - z[0]) / (z[1] - z[0])]; return [Z[0], 0.5]; };
  const jag = [0, 1, 2, 3, 4, 5, 6].map((k) => { const q = sin((i * 7.3 + k * 3.1) * 12.9898) * 43758.5453; return [0, 0.34, 0.5, 0.4, 0.4, 0.5, 0.34][k] + (q - floor(q)) * 0.12; }), edge = (p) => { const [z, t] = zone(p), k = 1 - (t * 2 - 1) ** 2; return z[2] === 0 ? fb + g * 0.1 : fb - g * jag[Z.indexOf(z)] * k ** 0.7; };   // (the plates of a hoop are staggered, and those of a row are alike, near enough: scales, not rubble)
  const keep = (x, y, z) => { const p = inv([x, y, z]); return p[0] > edge(p) && p[0] < ff + 2; }, side = (p) => { const [z, t] = zone(p); return min(t, 1 - t) * (z[1] - z[0]) * rad * r; };
  // each plate is a shallow boss with a groove either side of it; the belly is laid in straps, two to a hoop
  const bump = (x, y, z) => { const p = inv([x, y, z]), Zp = zone(p)[0][2]; if (Zp === 0) { const e = (p[0] - fb - g * 0.1 + g * 4) % (g * 0.5); return e < 1.6 ? 1.1 - e * 0.5 : 0; } const s = side(p); return s < 3 ? (3 - s) * 0.42 : 0; };
  // its roundness is read across the whole of it, whichever way it lies: lit where the light finds it, a band of shadow down the side away from it a third of its width, a cold edge past that; and each plate is
  // brightest at its hem and goes dark where it runs in under the one before it
  const LX = 0.5, LY = -0.78, tubeV = (n) => { const d = n[0] * LX + n[1] * LY + n[2] * 0.36; return d > 0.62 ? 0.13 : d > 0.2 ? 0.02 : d > -0.62 ? -0.17 : -0.04; };
  // a barrel, not a box: fullest a little behind its middle, drawn in at the hem, and drawn in hard where it runs forward under the one before it, or its corner would stand out of every bend
  const rh = lerp(r, r2, 0.5); add('ring', [cone(at(fb - g, 0), at(-g * 0.1, 0), rh - 0.6, r + 1.2, 0), cone(at(-g * 0.1, 0), at(g * 0.5, 0), r + 1.2, r - 0.6, 0), cone(at(g * 0.5, 0), at(ff + 6, 0), r - 0.6, r * 0.62, 0)], (q, n, v0) => { const p = inv(q), [z] = zone(p), e = p[0] - edge(p), s = side(p), lipd = e < 1.8, v = v0 + tubeV(n) - clamp((p[0] + g * 0.34) / (g * 0.6)) * 0.2;
    if (n[2] < -0.05) return { R: WEB, v: 0, i: p[0] - edge(p) < 4 ? 1 : 0, fix: 1 };   // (under the hem: the raw skin the plates slide over)
    if (z[2] === 0) return { R: BELLY, v: max(0.17, v * 0.84 + 0.1 - (s < 1 ? 0.1 : 0) - dark) - ((p[0] - fb - g * 0.1 + g * 4) % (g * 0.5) < 1.2 ? 0.14 : 0), cuts: CUT[6] };
    // the line down each flank it feels the water with: a dash of cold light to a ring
    if (z[2] === 1) { const [, t] = zone(p), df = p[0] - edge(p) - g * 0.18, da = (t - 0.56) * 43 * rad * r; if (df > 0 && df < g * 0.5 && abs(da) < (r > 14 ? 1.1 : 0.7)) return { R: BLIND, v: 0, i: df > g * 0.3 ? 2 : 1, fix: 1 }; }
    const mott = noise(p[0] * 0.13 + i * 3, atan2(p[1], p[2]) * r * 0.1, 7) > 0.66 ? -0.1 : 0;
    return { R: HIDE, v: max(s < 0.9 ? 0.05 : 0.13, v * 0.9 + [0, 0.05, -0.03, -0.1][z[2]] + mott + glint(n, 16) * 0.26 + (lipd ? 0.17 : 0) - (s < 0.9 && !lipd ? 0.15 : 0) - dark), cuts: CUT[7] }; }, { keep, through: 1, bump, eps: 0.8, ao: 0.1, cast: 0 });
  // the ridge down its back: a hooked scute
  const kr = r * 0.13 + 1; add('keel', tube([at(ff * 0.2, r - 1.6), at(-g * 0.1, r + kr * 0.4), at(fb - g * 0.34, r + kr * 1.6)], [kr, kr * 1.05, 0.7], 1), (q, n, v) => ({ R: HIDE, v: v + 0.08 + glint(n, 12) * 0.2, cuts: CUT[7] }), { eps: 0.5, ao: 0.16, cast: 0 });
  // the shackle the last keepers got on it before it took them: a riveted iron hoop, and the eye its chain hangs from
  if (i === 2) { const clip = (x, y, z) => { const p = inv([x, y, z]); return p[0] > -g * 0.72 && p[0] < -g * 0.08; }; add('hoop', [cone(at(-g, 0), at(g * 0.4, 0), r + 3.4, r + 2.8, 0)], (q, n, v) => { const p = inv(q), e = min(p[0] + g * 0.72, -g * 0.08 - p[0]); const o = iron(0.02, 0.4, 6)(q, n, v); return { ...o, v: o.v + (e < 1.8 ? 0.16 : e < 2.8 ? -0.16 : 0) }; }, { keep: clip, through: 1, eps: 0.6, ao: 0.1, cast: 0 });
    add('stud', [-62, -24, 14, 52, 90, 128, 166].map((a) => ell(at(-g * 0.4, sin(a * rad) * (r + 3.2), cos(a * rad) * (r + 3.2)), [2.3, 2.3, 2.3], h, 0)), (q, n, v) => ({ R: IRON, v: v + 0.3, cuts: CUT[6] }), { eps: 0.4, cast: 0.1 }); }
  // full ink is for the edge of the beast. Along a hem, which only ever lies on the ring behind it, the line is its own darkest colour, so that the eye runs down the whole of it and not from box to box
  const F = cast(S, S, H2, H2, G), L = F.img, INKN = C('#140d1f'), a2 = deg * rad, ax = sin(a2), ay = cos(a2); if (i < NS - 1) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (L.d[y * S + x] !== INKN) continue; const dx = x - H2, dy = y - H2, f = dx * ax + dy * ay, u = -dx * ay + dy * ax; if (f < fb && abs(u) < r - 3) { const p = inv([dx, dy, Math.sqrt(max(0, r * r - u * u))]), z = zone(p)[0]; L.d[y * S + x] = num(z[2] === 0 ? BELLY[0] : HIDE[0]); } }
  return F;
}
// ---------------------------------------------------------------- the crest: a row of sails, each a swept ray with a ragged skin behind it. i: the ring it stands on; up: 0 laid back, 1 half, 2 raised
export const SAILS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 15, 17, 19];
const tall = (i) => [33, 51, 40, 55, 50, 44, 42, 32, 35, 38, 0, 25, 0, 30, 0, 19, 0, 22, 0, 12][i];
export function sail(i, deg, roll = 0, up = 1) {
  const l = tall(i), S = 2 * Math.ceil(RAD[i] + l + 10), H2 = S >> 1, h = frameAt(deg, 0, [-13, 34][roll]), { at, inv } = h, G = [], add = into(G), a = [164, 143, 118][up] * rad, base = RAD[i] - 2, w = GAP[i] * 2 + l * 0.16, cv = [0.1, 0.34, 0.5][up];
  const P = (t) => { let f = 0, u = 0; const n = 10; for (let k = 0; k < n; k++) { const an = a + cv * (k / n) * t; f += cos(an) * l * t / n; u += sin(an) * l * t / n; } return [f + 3, base + u]; }, Q = (t, r = 0) => { const p = P(t); return at(p[0], p[1], r); };
  // the skin: from the ray back to a hem that dips between it and the next
  const mem = [], N = 20, LN = [], foot = [3 - w, base]; for (let k = 0; k <= N; k++) { const t = k / N, e = P(t), dip = sin(min(1, t * 1.12) * PI) * 0.24 + 0.2 * abs(sin(t * 4 * PI)) ** 0.8 * (1 - t * 0.5), hx = lerp(foot[0], P(1)[0], t), hy = lerp(foot[1], P(1)[1], t), c = [lerp(hx, e[0], dip), lerp(hy, e[1], dip)]; mem.push(cone(at(e[0], e[1]), at(c[0], c[1]), 1.2, 1, 1)); LN.push([e, c, t]); }
  add('web', mem, (q, n, v) => { const p = inv(q); let bd = 1e9, bu = 0, bl = 1, bt = 0; for (const [e, c, t] of LN) { const dx = c[0] - e[0], dy = c[1] - e[1], L2 = dx * dx + dy * dy || 1, u = clamp(((p[0] - e[0]) * dx + (p[1] - e[1]) * dy) / L2), d = hypot(p[0] - e[0] - dx * u, p[1] - e[1] - dy * u); if (d < bd) { bd = d; bu = u; bl = sqrt(L2); bt = t; } }
    if ((1 - bu) * bl < 1.9 && bt > 0.1) return { R: WEB, v: 0.78 + v * 0.14, cuts: CUT[6] }; const k = clamp((p[1] - base) / (l * sin(a) + 1)); return { R: WEB, v: 0.08 + v * 0.18 + k * 0.4 - (bu < 0.16 ? 0.1 : 0), cuts: CUT[6] }; }, { eps: 0.5, ao: 0.1, cast: 0 });
  if (l > 20) add('rib', [0.25, 0.5, 0.75].map((t) => { const [e, c] = LN[round(t * N)]; return cone(at(e[0], e[1]), at(lerp(e[0], c[0], 1.1), lerp(e[1], c[1], 1.1)), 1.3 + l / 90, 0.4, 0); }), (q, n, v) => ({ R: HIDE, v: v + 0.12, cuts: CUT[7] }), { eps: 0.4, ao: 0.1, cast: 0 });
  const R = 1.2 + l / 26; add('ray', tube([0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => Q(t)), [R, R * 0.92, R * 0.8, R * 0.64, R * 0.46, 0.5], 1), (q, n, v) => { const p = inv(q), tip = (p[1] - base) / (l * sin(a)) > 0.62; return { R: tip ? BARN : HIDE, v: v + 0.16, cuts: CUT[tip ? 5 : 7] }; }, { eps: 0.4, ao: 0.1, cast: 0 });
  return cast(S, S, H2, H2, G);
}
// ---------------------------------------------------------------- a fan: rays from a root with the skin hung between them, ragged at the hem. R: [angle (deg), length] of each ray in the plane A B; w: the thickness of a ray at its root
function fan(add, id, o, A, B, R, w, far, dip = 0.24, x = {}) {
  const m = far ? dusk : (a) => a, tip = R.map(([a, l]) => V.add(V.add(o, A, cos(a * rad) * l), B, sin(a * rad) * l)), mem = [], AA = V.dot(A, A), BB = V.dot(B, B), hem = x.hem ?? 3.2;
  const reach = (l0, l1, t, k) => lerp(l0, l1, t) * (1 - sin(t * PI) ** 0.8 * dip - (k % 3 === 1 ? 0.03 : 0));
  for (let i = 0; i < R.length - 1; i++) { const n = Math.ceil(V.len(V.sub(tip[i], tip[i + 1])) / 3.2) + 2; for (let k = 0; k <= n; k++) { const t = k / n, a = lerp(R[i][0], R[i + 1][0], t) * rad, l = reach(R[i][1], R[i + 1][1], t, k); mem.push(cone(o, V.add(V.add(o, A, cos(a) * l), B, sin(a) * l), 1.2, 1, 1)); } }
  add('web' + id, mem, m((q, n, v) => { const d = V.sub(q, o), dx = V.dot(d, A) / AA, dy = V.dot(d, B) / BB, l = hypot(dx, dy), an = atan2(dy, dx) / rad; let bi = 0, bt = 0, bd = 1e9; for (let i = 0; i < R.length - 1; i++) { const a0 = R[i][0], a1 = R[i + 1][0], g = ((an - a0 + 540) % 360) - 180, t = clamp(g / (a1 - a0)), e = abs(g - t * (a1 - a0)); if (e < bd) { bd = e; bi = i; bt = t; } }
    const H = reach(R[bi][1], R[bi + 1][1], bt, 0), k = clamp(l / H), side = min(bt, 1 - bt) * abs(R[bi + 1][0] - R[bi][0]) * rad * l, mid = abs(bt - 0.5) * abs(R[bi + 1][0] - R[bi][0]) * rad * l;
    if (H - l < hem && k > 0.4) return { R: WEB, v: 0.78 + v * 0.14, cuts: CUT[6] };
    return { R: WEB, v: 0.06 + v * 0.16 + k ** 1.6 * 0.42 - (side < 2.2 ? 0.14 : 0) + (mid < 1 && k > 0.45 ? 0.1 : 0), cuts: CUT[6] }; }), { eps: 0.5, ao: 0.12, cast: 0 });
  add('ray' + id, R.map((_, i) => tube([o, V.mix(o, tip[i], 0.55), V.mix(o, tip[i], 1.1)], [w * (1 - i * 0.07), w * 0.62, 0.4], 0)).flat(), m((q, n, v) => { const d = V.sub(q, o), l = hypot(V.dot(d, A) / AA, V.dot(d, B) / BB) / max(...R.map((r) => r[1])); return { R: l > 0.8 ? BARN : HIDE, v: v + 0.2, cuts: CUT[l > 0.8 ? 5 : 7] }; }), { eps: 0.4, ao: 0.14, cast: 0 });
}
// its two great fins: a short thick arm and a wing of five rays. beat: 0 folded along its side, 1 half open, 2 thrown up, 3 swept down
export const FS = 190, FO = 95;
export function pec(deg, beat = 0, far = 0) {
  const h = frameAt(deg, 0, 0), { at } = h, G = [], add = into(G), z = far ? -1 : 1, m = far ? dusk : (a) => a, el = [[-9, -8], [-7, -4], [-5, 9], [-4, -13]][beat], o = at(el[0], el[1], 12 * z);
  add('arm', [cone(at(7, -2, 2 * z), o, 9, 6.4, 5), cone(o, at(el[0] - 6, el[1] + [-4, 0, 7, -7][beat], 14 * z), 6.4, 4.6, 4)], m((q, n, v) => ({ R: HIDE, v: v + 0.02 + glint(n, 12) * 0.2, cuts: CUT[7] })), { eps: 0.6, ao: 0.3 });
  const R = [[[196, 78], [203, 70], [211, 58], [221, 44], [232, 30]], [[172, 82], [190, 76], [208, 66], [226, 52], [244, 36]], [[112, 86], [132, 82], [152, 72], [173, 58], [196, 40]], [[246, 84], [229, 80], [211, 70], [193, 56], [176, 40]]][beat];
  fan(add, '', at(el[0] - 3, el[1] + [-2, 0, 4, -4][beat], 14 * z), h.F, V.unit(V.add(h.U, h.N, 0.2 * z)), R, 3.6, far); return cast(FS, FS, FO, FO, G);
}
// its fluke. open: 0 trailing, 1 spread, 2 flung wide to strike, 3 the same laid flat
export function fluke(deg, open = 0) {
  const h = frameAt(deg, 0, 0), { at } = h, G = [], add = into(G), s = [13, 25, 36, 36][open], l = [56, 60, 62, 62][open];   // (3: flung wide and turned flat, as it lands)
  add('root', [cone(at(12, 0), at(-10, 0), 7.6, 5, 4)], (q, n, v) => ({ R: HIDE, v: v + 0.03 + glint(n, 12) * 0.2, cuts: CUT[7] }), { eps: 0.6 });
  fan(add, '', at(-4, 0, 0), V.mul(h.F, -1), open === 3 ? V.add(V.mul(h.U, 0.34), h.N, -0.94) : h.U, [[s * 2.1, l * 0.94], [s * 1.18, l * 1.06], [s * 0.38, l * 0.9], [-s * 0.38, l * 0.88], [-s * 1.18, l * 1.02], [-s * 2.1, l * 0.86]], 3.4, 0, 0.2); return cast(190, 190, 95, 95, G);
}
// a keeper's harpoon, broken off in its back: the shaft, its iron collar, the rag of rope left on it. i: the ring it stands in
export function harpoon(i, deg, roll = 0) {
  const r = RAD[i], h = frameAt(deg, 0, [-13, 34][roll]), { at } = h, G = [], add = into(G), a = at(0, r * 0.62, r * 0.6), d = V.unit(V.sub(at(-0.86, 1.1, 0.42), at(0, 0, 0))), q = (t) => V.add(a, d, t), W = E.wood || BARN;
  add('shaft', [cone(q(-2), q(30), 2, 1.8, 0), cone(q(29), q(35), 1.6, 0.4, 0)], (p, n, v) => ({ R: W, v: v + 0.16, cuts: CUT[W.length] || CUT[6] }), { eps: 0.4 }); add('collar', [cone(q(3), q(8), 3, 2.6, 0)], iron(0.14, 0.4, 2), { eps: 0.4 });
  add('rope', [...ringOf(q(15), V.unit(V.cross(d, [0, 0, 1])), V.unit(V.cross(d, V.cross(d, [0, 0, 1]))), 2, 1.5, 8), cone(q(15), V.add(q(12), [0, 1, 0], 9), 1.5, 1.2, 0), cone(V.add(q(12), [0, 1, 0], 9), V.add(q(9), [0, 1, 0], 15), 1.2, 0.5, 0)], stuff(BARN, 0.04), { eps: 0.4 }); return cast(130, 130, 65, 65, G);
}
// the gate by itself, as it falls: a [turn (deg)]
export function leaf(turn) { const G = [], h = frameAt(90 + turn, 26, 10), o = h.at(-34, 20, 0), k = { ...h, at: (f, u = 0, r = 0) => V.add(h.at(f, u, r), V.sub(o, [0, 0, 0]), 1) }; gate(into(G), k, 0, 0, 0, 1); return cast(170, 170, 85, 85, G); }
// ---------------------------------------------------------------- what the bake asks for, by name
export const HEADS = { shut0: { jaw: 0, ear: 0.25, brow: 0.45 }, shut1: { jaw: 5, ear: 0.4, brow: 0.45, gill: 0.7 }, open1: { jaw: 14, ear: 0.55, brow: 0.7, gill: 0.4 }, open2: { jaw: 28, ear: 0.8, brow: 0.9, gill: 0.6 }, open3: { jaw: 42, ear: 1, brow: 1, eye: 3, gill: 1 }, bite: { jaw: 0, ear: 0, brow: 1.2, eye: 1 }, daze0: { jaw: 22, ear: 0, brow: 0, eye: 1, gill: 0.2, tongue: 1, slew: 7 }, daze1: { jaw: 28, ear: 0.15, brow: 0, eye: 0, gill: 1, tongue: 0.8, slew: 7 }, doze: { jaw: 3, ear: 0.05, brow: 0, eye: 0, gill: 0.3 }, hurt: { jaw: 18, ear: 0, brow: 0.2, eye: 0, gill: 0.6 }, hark0: { jaw: 0, ear: 1.15, brow: 0.1, eye: 1, gill: 0.1 }, hark1: { jaw: 0, ear: 1.25, brow: 0.1, eye: 0, gill: 1 }, torn0: { torn: 1, ear: 0.9, brow: 0.2, tongue: 0.2, gill: 0.8 }, torn1: { torn: 1, ear: 0.2, brow: 0, eye: 1, tongue: 0.8, gill: 0.3 }, torn2: { torn: 1, ear: 0, brow: 0, eye: 0, tongue: 1 } };
export function paint(p) { let F, at = {}; if (p.k === 'head') { const q = head(p.a, HEADS[p.s]); F = q.F; at = q.at; } else F = { ring: () => ring(p.i, p.a, p.r), sail: () => sail(p.i, p.a, p.r, p.u), pec: () => pec(p.a, p.b, p.far), fluke: () => fluke(p.a, p.o), harp: () => harpoon(p.i, p.a, p.r), leaf: () => leaf(p.a) }[p.k](); return { layers: { body: F.img }, at }; }
