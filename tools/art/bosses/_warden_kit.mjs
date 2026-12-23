// What goes with the Row Warden and is not himself: his graves (turned earth, an open pit, one that has fallen in), the hands
// in them, what he throws, the headboard he has painted for the man who is coming, his lantern whole, falling and broken, the crook
// it hung from, and his spade with nobody at it. Every angle is modelled again; nothing here is a turned or scaled picture.
// Each is drawn from the floor line (nought) at the middle of it. Skipped by tools/bake_packs.mjs.
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, ik3, stage, rad } from './_solid.mjs';
import { rim, settle, noise, hand } from './_figure.mjs';
import { STEP, plain, plate, lantern, pole, spade, bonehand, bellOf, IRON, WOOD, BONE, CLAY, SOUL, FIRE, HIDE, COAT } from './_warden.mjs';
const { sin, cos, abs, PI, max, min } = Math, CE = [0.12, 0.3, 0.5, 0.7, 0.9], CBN = [0.12, 0.26, 0.42, 0.62, 0.86], CW = [0.1, 0.24, 0.44, 0.66, 0.88], EARTH = PAL.ENV.earth, SOD = PAL.ENV.grass, INK = PAL.ARMS.ebony, KEEP = new Set([...SOUL.slice(2), ...FIRE.slice(2)].map((c) => (typeof c === 'number' ? c : C(c))));
function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(1).seams(o.seam ?? 1.2), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); if (o.rim) rim(L, STEP); if (o.floor !== undefined) clipBelow(L, OY + 1 + o.floor); if (o.ink !== false) F.finish(); settle(L, KEEP); return F; }
const put = (pk, name, F, row) => pk.put(name, F.img, F.ox, F.oy, row), I3 = frameOf([0, 0, 0], 0, 0);
// cold fire: a sheet of it, its edge torn by the air, in hard bands. w, h: half its width and its height; t: how far it has burnt out
function flames(w, h, k, t, x = 0, F = null, y0 = 0) {
  const G = F || new Frame(2 * Math.ceil(w) + 24, Math.ceil(h * 1.3) + 14, Math.ceil(w) + 12, Math.ceil(h * 1.3) + 10), I = G.img;
  for (let u = 0; u < h * 1.25; u++) for (let i = -Math.ceil(w) - 10; i <= w + 10; i++) { const q = u / h, s = i + 7 * q * sin(u * 0.09 + k * 1.9) + (noise(i * 0.1, u * 0.06 + k * 1.7, 3) - 0.5) * 16 * q, r = abs(s) / (w * (1 - 0.55 * q)), tongue = 0.62 + 0.5 * noise(i * 0.13 + 7, k * 0.8 + u * 0.018, 6), v = tongue * (1 - r * r) - q * 0.86 - t * 0.42 - (noise(i * 0.15, u * 0.1 + k * 2.3, 9) - 0.4) * (0.25 + t * 0.7); if (v < 0.03) continue; const n = v > 0.52 ? 5 : v > 0.38 ? 4 : v > 0.22 ? 3 : v > 0.1 ? 2 : 1, X = G.ox + i + x, Y = G.oy - u - y0; if (X >= 0 && Y >= 0 && X < I.w && Y < I.h) I.d[Y * I.w + X] = typeof SOUL[n] === 'number' ? SOUL[n] : C(SOUL[n]); }
  return G;
}
export const HALF = 48, DEEP = 34;   // (half the mouth of a grave; how far under the floor the ground is seen)

// ---------------------------------------------------------------- earth
const soil = (dv = 0, sd = 4) => (q, n, v) => ({ R: EARTH, v: v * 0.92 + dv + (noise(q[0] * 0.16, q[1] * 0.18 + q[2] * 0.1, sd) - 0.5) * 0.3, cuts: CE });
const clodAt = (x, y, z, r, i) => ell([x, y, z], [r * (0.9 + hash(i, 1) * 0.4), r * (0.66 + hash(i, 2) * 0.24), r], frameOf([0, 0, 0], hash(i, 3) * 90, hash(i, 4) * 60 - 30), 1.6);
// the cut face of a filled grave: turned earth, looser and lighter than the ground round it, and the low mound over it
const side = (y) => HALF - 3 - 5 * sin(y * 0.16 + 1) * 0.5 - y * 0.12;
function fill(o = {}) { const L = [], k = o.mound ?? 1; for (let i = 0; i < 66; i++) { const y = 3 + (i % 6) * 6.4 + hash(i, 7) * 4, w = side(y); L.push(clodAt((hash(i, 8) * 2 - 1) * w, y, -6 + hash(i, 9) * 9, 5 + hash(i, 10) * 3.4, i)); }
  const M = []; for (let i = 0; i < 22; i++) { const t = (i / 21) * 2 - 1, x = t * (HALF - 3) + (hash(i, 11) - 0.5) * 5, h = (1 - t * t) * 6 * k; M.push(clodAt(x, -h * 0.5 + 2, 4 + hash(i, 12) * 6, 4.6 + hash(i, 13) * 2.6, i + 80)); } return [{ name: 'fill', solids: L, mat: soil(o.dv ?? -0.12, 4), selfSeam: 1, keep: (x, y) => y > -2 && abs(x) < side(max(0, y)) }, { name: 'mound', solids: M, mat: soil((o.dv ?? -0.12) + 0.14, 6), selfSeam: 1 }]; }
const walls = (sd = 0) => { const L = []; for (let i = 0; i < 26; i++) { const s = i & 1 ? 1 : -1, y = 1 + (i >> 1) * 2.9; L.push(clodAt(s * (HALF - 3 + 2 * sin(y * 0.4 + s)), y + 3, 0, 4.4 + hash(i, 21 + sd) * 2, i + 40)); } return { name: 'walls', solids: L, mat: soil(-0.2, 5), selfSeam: 1, keep: (x) => abs(x) < HALF + 1 }; };
const heap = (x0, w, h, n, sd, z = -4) => { const L = []; for (let i = 0; i < n; i++) { const t = (hash(i, sd) * 2 - 1), u = hash(i, sd + 1) * (1 - abs(t)); L.push(clodAt(x0 + t * w, -u * h - 0.5, z + hash(i, sd + 2) * 8, 4 + hash(i, sd + 3) * 3.4, i + sd * 40)); } return { name: 'heap' + sd, solids: L, mat: soil(0.04, sd), selfSeam: 1 }; };
function graves(pk) {
  put(pk, 'plot', cast(140, 80, 70, 40, fill(), { floor: DEEP }), 'plot');
  // the same with the light coming up under it
  for (let k = 0; k < 4; k++) { const G = fill({ mound: 1.3 + 0.5 * (k & 1) });
    const J = []; for (let i = 0; i < 6; i++) J.push(clodAt((hash(i, k, 6) * 2 - 1) * 40, -10 - hash(i, k, 7) * 15, 12, 2.6 + hash(i, 4) * 1.6, i)); G.push({ name: 'hop', solids: J, mat: soil(0.1, 3) });
    const crack = { name: 'crack', solids: [0, 1, 2, 3, 4].flatMap((i) => { const x = (i - 2) * 17, a = [x, 2, 14], b = [x + 5 * sin(i * 3 + 1), 13, 14], c = [x - 3 * cos(i * 2), 22 + 4 * sin(i), 14]; return [cone(a, b, 1.7, 1.3, 0), cone(b, c, 1.3, 0.4, 0)]; }), mat: (q) => ({ R: SOUL, v: 0, i: q[1] < 9 ? 4 : q[1] < 16 ? 3 : 2, fix: 1 }), noShadow: true }; G.push(crack); const F = cast(140, 90, 70, 50, G, { floor: DEEP }), B = flames(38, 26, k + 2, 0.12), I = F.img, y0 = 4; for (let y = 0; y < B.img.h; y++) for (let x = 0; x < B.img.w; x++) { const c = B.img.d[y * B.img.w + x], X = x - B.ox + 70, Y = y - B.oy + 50 - y0, j = Y * I.w + X; if (c && X >= 0 && Y >= 0 && X < I.w && Y < I.h && !I.d[j]) I.d[j] = c; } put(pk, 'boil' + k, F, 'boil'); }
  // open: the dark of it, its sides, the spoil thrown out on both banks
  { const G = [{ name: 'dark', solids: [box([0, 20, -14], [HALF, 20, 2], I3, 0, 0)], mat: (q) => ({ R: INK, v: 0, i: q[1] < 7 ? 1 : 0, fix: 1 }), noShadow: true }, walls(), heap(-HALF - 13, 16, 11, 26, 31), heap(HALF + 13, 16, 13, 28, 34)]; put(pk, 'pit', cast(180, 90, 90, 50, G, { floor: DEEP }), 'pit'); }
  // the near edge of it: a bank a man walks along, before whoever is down there
  { const L = []; for (let i = 0; i < 30; i++) { const t = (i / 29) * 2 - 1; L.push(clodAt(t * (HALF - 2) + (hash(i, 51) - 0.5) * 3, 3 + 1.6 * sin(i * 1.7), 30 + hash(i, 52) * 4, 4.4 + hash(i, 53) * 1.8, i + 160)); } put(pk, 'lip', cast(140, 60, 70, 30, [{ name: 'l', solids: L, mat: soil(0.02, 6), selfSeam: 1 }], { floor: DEEP }), 'pit'); }
  // fallen in on him: what is before him
  for (let k = 0; k < 3; k++) { const n = [16, 26, 34][k], L = []; for (let i = 0; i < n; i++) { const t = hash(i, 61) * 2 - 1, u = hash(i, 62) * (1 - abs(t) * 0.7); L.push(clodAt(t * (HALF + 6), 3 - u * [6, 10, 13][k], 34 + hash(i, 63) * 8, 5 + hash(i, 64) * 3.6, i + 300)); } for (let i = 0; i < 34; i++) L.push(clodAt((hash(i, 65) * 2 - 1) * (HALF - 3), 8 + hash(i, 66) * 28, 32, 6 + hash(i, 67) * 3, i + 400)); put(pk, 'cave' + k, cast(180, 90, 90, 50, [{ name: 'c', solids: L, mat: soil(0, 8), selfSeam: 1.1, keep: (x, y) => y < 1 || abs(x) < HALF - 1 }], { floor: DEEP }), 'cave'); }
  // he is under there and on his way: the turf stood up and split over him, the light in the split; and the crack it leaves behind it
  for (let k = 0; k < 4; k++) { const L = [], T = [], K = []; for (let i = 0; i < 30; i++) { const t = (i / 29) * 2 - 1, h = (1 - Math.abs(t) ** 1.7) * (20 + 3 * sin(i * 2.3 + k * 1.6)); L.push(clodAt(t * 33 + (hash(i, k, 81) - 0.5) * 4, -h * 0.4 + 3, 2 + hash(i, 82) * 8, 5.6 + hash(i, k, 83) * 3, i + 900)); if (h > 5) L.push(clodAt(t * 28, -h * 0.86 + 2, hash(i, 85) * 8, 5 + hash(i, k, 88) * 2.4, i + 940)); }
    [[-23, 9, -36], [-9, 21, -15], [9, 21, 15], [23, 10, 36]].forEach(([x, h, a], i) => { const g = a + 8 * sin(k * 1.7 + i * 2); T.push(box([x, -h - 1.2 * sin(k * 1.6 + i), 10], [8.6, 2.4, 6], frameOf([0, 0, 0], 0, g), 1.4, 1)); }); for (const [x, h, d] of [[-15, 16, 1], [1, 22, -1], [17, 15, 1]]) K.push(cone([x, -h - 1, 15], [x + 3 * d, -h + 7, 16], 1.8, 1.2, 0), cone([x + 3 * d, -h + 7, 16], [x - 1, -1, 16], 1.2, 0.5, 0));
    const J = []; for (let i = 0; i < 6; i++) J.push(clodAt((hash(i, k, 86) * 2 - 1) * 30, -27 - hash(i, k, 87) * 10, 12, 2.4 + hash(i, 84) * 1.4, i + 960)); put(pk, 'hump' + k, cast(110, 70, 55, 50, [{ name: 'l', solids: L, mat: soil(0.14, 8), selfSeam: 1 }, { name: 't', solids: T, mat: plain(SOD, CE, 0.2) }, { name: 'j', solids: J, mat: soil(0.08, 3) }, { name: 'k', solids: K, mat: (q) => ({ R: SOUL, v: 0, i: q[1] < -9 ? 4 : 3, fix: 1 }), noShadow: true }], { floor: 6 }), 'hump'); }
  for (let k = 0; k < 2; k++) { const L = [], K = []; for (let i = 0; i < 9; i++) L.push(clodAt(-16 + i * 4 + hash(i, k, 91) * 2, 1.4 - hash(i, k, 92) * 2.6, 6 + (i & 1) * 6, 3 + hash(i, k, 93) * 1.8, i + 980)); K.push(cone([-15, 3, 16], [-4, 5 + k, 16], 1.3, 1.1, 0), cone([-4, 5 + k, 16], [5, 2.6, 16], 1.1, 1.2, 0), cone([5, 2.6, 16], [15, 5, 16], 1.2, 0.6, 0)); put(pk, 'rut' + k, cast(60, 34, 30, 18, [{ name: 'l', solids: L, mat: soil(0, 8), selfSeam: 1 }, { name: 'k', solids: K, mat: () => ({ R: SOUL, v: 0, i: 2, fix: 1 }), noShadow: true }], { floor: 9 }), 'hump'); }
  // a clod, over and over; earth going up in a column, and coming down
  for (let k = 0; k < 4; k++) { const a = k * 1.4, L = []; for (let i = 0; i < 7; i++) { const g = i * 0.9 + a, r = i ? 6.4 : 0; L.push(clodAt(cos(g) * r, sin(g) * r * 0.9, sin(i * 2) * 4, i ? 5.4 + hash(i, 5) * 2 : 9, i + 500)); } const G = [{ name: 'c', solids: L, mat: soil(0.06, 9 + k), selfSeam: 1.2 }]; G.push({ name: 'root', solids: [cone([cos(a) * 9, sin(a) * 9, 5], [cos(a + 0.5) * 17, sin(a + 0.5) * 17, 6], 1.1, 0.5, 0)], mat: plain(WOOD, CW, 0.1) }); put(pk, 'clod' + k, cast(60, 60, 30, 30, G, { rim: true }), 'clod'); }
  for (let k = 0; k < 5; k++) { const L = [], t = (k + 0.6) / 5; for (let i = 0; i < 30; i++) { const vx = (hash(i, 71) * 2 - 1) * 58, vy = 70 + hash(i, 72) * 150, x = vx * t, y = vy * t - 190 * t * t; if (y < -3) continue; const r = (6.4 - k * 0.8) * (0.6 + hash(i, 73) * 0.7); L.push(clodAt(x * (0.6 + t * 0.6), -y, 20 + hash(i, 74) * 14, max(2.2, r), i + 600)); } if (k < 2) for (let i = 0; i < 12; i++) L.push(clodAt((hash(i, 75) * 2 - 1) * 26, -i * (k ? 5 : 3), 18, 8 - i * 0.3, i + 700)); put(pk, 'spout' + k, cast(180, 170, 90, 140, [{ name: 's', solids: L, mat: soil(0.05, 7), selfSeam: 1 }], { floor: 0 }), 'spout'); }
  // dust off a tread: low, both ways, breaking up as it goes
  for (let k = 0; k < 4; k++) { const O = []; for (let i = 0; i < 9; i++) { const s = i & 1 ? 1 : -1, t = (i >> 1) / 4, x = s * (8 + t * [14, 26, 38, 46][k]), r = [5.4, 7, 6, 3.4][k] * (1 - t * 0.34) * (0.7 + hash(i, k, 3) * 0.5); if (k > 1 && hash(i, k, 7) < 0.2 * k) continue; O.push(ell([x, -r * (0.7 + [0, 0.2, 0.5, 1][k]) - hash(i, 5) * [2, 5, 8, 11][k], (hash(i, 9) - 0.5) * 12], [r * 1.3, r * 0.86, r], I3, 2)); } put(pk, 'dust' + k, cast(140, 50, 70, 40, [{ name: 'd', solids: O, mat: plain(PAL.PHOBOS.ash, [0.2, 0.44, 0.7, 0.9], -0.12) }], { floor: 0, ink: false }), 'dust'); }
}

// ---------------------------------------------------------------- the row: hands up out of a grave
const bone = (dv = 0) => (q, n, v) => ({ R: BONE, v: v * 0.94 + dv + (noise(q[0] * 0.3, q[1] * 0.2, 5) - 0.5) * 0.14, cuts: CBN });
// one arm: its foot in the earth at (x), so high, leaning, its hand open or shut
function deadArm(G, i, x, h, lean, c, z, dv, L = [26, 30], out = sin(i * 2.4) > 0 ? 1 : -1) {
  if (h < 5) return; const wr = [x + sin(lean) * h * 0.92, -h * cos(lean) + 0, z + 4], k = ik3([x, h < 34 ? 12 : 14, z], wr, L[0], L[1], [out, 0.1, 0.3]), d = V.unit(V.sub(k.end, k.mid)), b = V.unit(V.cross(d, [0, 0, 1])), f = { F: b, U: V.mul(d, -1), N: [0, 0, 1] }, N = V.unit([sin(i * 1.7) > 0 ? 0.7 : -0.7, 0.2, 0.7]);
  G.push({ name: 'up' + i, solids: [cone([x, 14, z], k.mid, 3, 2.6, 0), ell(k.mid, [3.8, 3.8, 3.6], f, 1)], mat: bone(dv), eps: 0.4 }, { name: 'fore' + i, solids: [cone(V.add(k.mid, b, 1.5), V.add(k.end, b, 1), 2, 1.7, 0), cone(V.add(k.mid, b, -1.7), V.add(k.end, b, -1.2), 1.7, 1.5, 0), ell(k.end, [3.4, 2.8, 3], f, 1)], mat: bone(dv), eps: 0.4, selfSeam: 0.8 }, { name: 'hand' + i, solids: hand(V.add(k.end, d, 1), d, V.unit(V.add(N, d, -V.dot(N, d))), c, 1.12, { thin: 0.72, long: 1.2, claw: 1 }), mat: bone(dv + 0.04), eps: 0.4, selfSeam: 1 });
}
function hands(pk) {
  const earth = () => { const L = []; for (let i = 0; i < 24; i++) { const t = (i / 23) * 2 - 1; L.push(clodAt(t * (HALF - 4), 3 - (1 - t * t) * 7, 12 + hash(i, 12) * 6, 4.6 + hash(i, 13) * 2.4, i + 80)); } for (let i = 0; i < 16; i++) L.push(clodAt(((i / 15) * 2 - 1) * (HALF - 9), 3.4, 16, 4.6, i + 120)); return { name: 'mound', solids: L, mat: soil(0.02, 6), selfSeam: 1 }; };
  const set = (H, w) => { const G = []; [[-30, 0.9, -0.24, -6], [-11, 1.14, 0.1, -10], [9, 1, 0.16, -2], [29, 0.86, 0.3, -7]].forEach(([x, k, l, z], i) => deadArm(G, i, x, H * k, l + 0.24 * sin(w + i * 1.9), 0.18 + 0.5 * (0.5 + 0.5 * sin(w * 1.3 + i * 2.2)), z, i === 1 ? -0.14 : 0)); G.push(earth()); return G; };
  [10, 26, 44, 54].forEach((h, i) => put(pk, 'row' + i, cast(150, 110, 75, 80, set(h, i * 0.8), { floor: 6 }), 'row')); for (let i = 0; i < 4; i++) put(pk, 'claw' + i, cast(150, 110, 75, 80, set([54, 57, 53, 56][i], 2.4 + i * 1.57), { floor: 6 }), 'claw');
  // the hands that take him: long arms over the edge from both sides, that hang on to his coat
  for (let k = 0; k < 3; k++) { const G = []; [[-40, 34, 0.5, 26], [-26, 62, 0.18, 32], [16, 45, -0.36, 36], [38, 56, -0.44, 28]].forEach(([x, h, l, z], i) => deadArm(G, i, x, h + 4 * sin(k * 2.1 + i), l + 0.06 * sin(k * 2.1 + i * 2), 0.85, z, i & 1 ? 0 : -0.1, [34, 36], x < 0 ? -1 : 1)); put(pk, 'take' + k, cast(150, 130, 75, 100, G, { floor: DEEP }), 'take'); }
  // and the last of him: his own arm, in what is left of the sleeve, with the dead man's bell off his belt in the fist of it. He rings it.
  // [how high the wrist is, how far over the arm leans, the bell's swing]
  [[16, 0, 0], [40, -0.06, 0.2], [54, -0.2, -0.75], [53, 0.2, 0.8], [55, -0.02, 0.1], [30, 0.1, 0.3]].forEach(([h, l, w], i) => { const G = [], x = 0, wr = [x + sin(l) * h, -h * cos(l), 14], e = ik3([x - 3, 26, 12], wr, 40, 42, [-0.7, 0.2, 0.3]), d = V.unit(V.sub(e.end, e.mid)), N = V.unit(V.add([0.4, 0.2, 1], d, -V.dot([0.4, 0.2, 1], d))), b = V.unit(V.cross(d, [0, 0, 1])), add = (name, solids, mat, x2 = {}) => G.push({ name, solids, mat, ...x2 }), cuff = V.add(e.end, d, -19);
    add('slv', [cone([x - 3, 26, 12], e.mid, 9, 7.6, 3), cone(e.mid, cuff, 7.6, 8.4, 3)], (q, n, v) => { const t = V.dot(V.sub(q, cuff), d); return { R: COAT, v: v + (noise(q[0] * 0.1, q[1] * 0.12, 6) - 0.5) * 0.22, cuts: [0.13, 0.31, 0.52, 0.73, 0.92], d: Math.abs(((t + 120) % 14) - 4) < 0.9 ? -1 : 0 }; }, { keep: (X, Y, Z) => V.dot(V.sub([X, Y, Z], cuff), d) < 4 - 4 * abs(sin(X * 0.7 + Y * 0.6)) });
    add('fore', [cone(V.add(cuff, b, 2), V.add(e.end, b, 1.4), 2.6, 2.2, 0), cone(V.add(cuff, b, -2), V.add(e.end, b, -1.4), 2.3, 2, 0)], bone(-0.04), { selfSeam: 0.8, eps: 0.4 }); add('h', bonehand(e.end, d, N, 1, 1.4), bone(0.04), { selfSeam: 1, eps: 0.3 });
    bellOf(add, V.add(V.add(e.end, d, 8), N, 5), V.unit([sin(w), cos(w), 0.1]), 1.15);
    const E = []; for (let q = 0; q < 9; q++) E.push(clodAt(x - 18 + q * 4.4, 2.4 - 4 * sin((q / 8) * PI) * (h > 20 ? 1 : 0.6), 22 + hash(q, 41) * 4, 4.4 + hash(q, 42) * 1.8, q + 60)); add('e', E, soil(0.04, 3), { selfSeam: 1 }); put(pk, 'ring' + i, cast(90, 110, 45, 90, G, { floor: 6, rim: true }), 'ring'); });
}

// ---------------------------------------------------------------- things
// the letters he has cut on the board: three wide and five high
const ROWS = { S: [7, 4, 7, 1, 7], T: [7, 2, 2, 2, 2], R: [6, 5, 6, 5, 5], A: [2, 5, 7, 5, 5], K: [5, 5, 6, 5, 5], E: [7, 4, 6, 4, 7] };
// (each cut a px deep: dark, with its lower edge catching the light)
function letters(I, s, x, y, hi, lo) { const c = (q) => (typeof q === 'number' ? q : C(q)); let cx = x; for (const ch of s) { for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (ROWS[ch][j] & (4 >> i)) { const k = (y + j) * I.w + cx + i; I.d[k] = c(lo); if (j === 4 || !(ROWS[ch][j + 1] & (4 >> i))) I.d[k + I.w] = c(hi); } cx += 4; } }
function board(pk) {
  // a headboard: one wide plank with a round head on a post, new wood, his own hand
  const W = [160, 120, 80, 100], w = 18, G = [], mat = (q, n, v) => { const g = noise(q[0] * 0.9, q[1] * 0.06, 7); return { R: WOOD, v: v * 0.5 + 0.34 + (g > 0.7 ? -0.12 : g < 0.24 ? 0.08 : 0), cuts: CW }; };
  G.push({ name: 'post', solids: [box([0, -10, 0], [3.4, 18, 2.4], I3, 0.6, 0)], mat }, { name: 'plank', solids: [box([0, -36, 2], [w, 14, 2.6], I3, 1.2, 1)], mat, keep: (x, y) => -y < 42 + 8 * Math.sqrt(max(0, 1 - (x / w) ** 2)) }, { name: 'edge', solids: [box([0, -22.6, 4], [w + 1, 1.8, 2], I3, 0.6, 0)], mat: plain(WOOD, CW, 0.12) }, { name: 'nails', solids: [ell([0, -27, 5], [1.5, 1.5, 1], I3), ell([-14, -27, 5], [1.5, 1.5, 1], I3), ell([14, -27, 5], [1.5, 1.5, 1], I3)], mat: plain(IRON, [0.1, 0.3, 0.5, 0.7, 0.8, 0.9], 0.2), eps: 0.4 }, heap(0, 14, 5, 12, 44, 4));
  const F = cast(...W, G, { floor: 0 }); letters(F.img, 'STRAKER', 80 - 14, 100 - 41, WOOD[4], WOOD[0]); put(pk, 'board', F, 'board');
  // knocked flat: seen along its face, it is only an edge
  put(pk, 'boardlie', cast(120, 50, 60, 40, [{ name: 'p', solids: [box([8, -3, 0], [15, 2.6, 15], frameOf([0, 0, 0], 0, -3), 0.8, 0), box([-14, -2.4, 0], [14, 2.2, 3], frameOf([0, 0, 0], 0, 5), 0.6, 0)], mat: plain(WOOD, CW, 0.02) }], { floor: 0 }), 'board');
}
function lamp(pk) {
  const run = (G) => (name, solids, mat, x = {}) => G.push({ name, solids, mat, ...x });
  // the Watch's plate, off his shoulder when he comes out of the rest of it: over and over, and lying
  [80, 20, -50, -120, 175].forEach((a, i) => { const G = [], d = [cos(a * rad), sin(a * rad), 0], lie = i === 4, S = { ch: { N: V.unit(lie ? [0, -0.75, 0.66] : [0.2, -0.2, 1]), U: V.unit([sin(a * rad), -cos(a * rad), 0]) }, aN: { top: V.add(V.mul(d, -14), [0, lie ? -5 : 0, -4]), el: V.add(V.mul(d, 40), [0, lie ? -5 : 0, -4]) } }; plate(S, run(G)); put(pk, 'plate' + i, cast(90, 80, 45, 40, G, lie ? { floor: 0 } : {}), 'crook'); });
  // broken, with the light going out of it; and out
  for (const [n, lit] of [['lantlit', 1], ['lantout', 2]]) { const G = []; lantern(run(G), [-22, -9.6, 0], V.unit([1, 0.02, 0]), lit); put(pk, n, cast(110, 60, 55, 46, G, { floor: 0 }), 'lant'); }
  // the light that was in it: a burst of cold fire, six pictures; and a tongue of it on its way to him
  [[26, 26, 0], [40, 66, 0], [48, 76, 0.1], [50, 66, 0.34], [48, 50, 0.62], [44, 36, 0.86]].forEach(([w, h, t], k) => put(pk, 'flare' + k, flames(w, h, k, t), 'flare'));
  for (let k = 0; k < 4; k++) { const g = k * 90 + 20, T = [ell([0, 0, 0], [5.4, 5.4, 4], I3, 0)]; for (let i = 0; i < 3; i++) { const a = (g + i * 120) * rad; T.push(cone([0, 0, 0], [cos(a) * 9, sin(a) * 9 - 3, 0], 3.4, 0.6, 2)); } put(pk, 'soul' + k, cast(40, 40, 20, 20, [{ name: 's', solids: T, mat: (q) => { const r = Math.hypot(q[0], q[1]); return { R: SOUL, v: 0, i: r < 2.4 ? 5 : r < 4.8 ? 4 : r < 7.4 ? 3 : 2, fix: 1 }; }, noShadow: true }], { ink: false }), 'soul'); }
  // the crook, let go of: from the slope of the blow to lying, about the middle of it
  [32, 18, 7, 0].forEach((a, i) => { const G = [], lie = i === 3, u = V.unit([cos(a * rad), sin(a * rad), 0]), o = V.add([0, lie ? -3 : 0, 0], u, -63); pole(run(G), o, u, {}, { L: 126, side: lie ? [0, 0, 1] : [0, -0.5, 0.86] }); put(pk, 'crook' + i, cast(220, 120, 110, 60, G, lie ? { floor: 0 } : {}), 'crook'); });
  // his spade, standing in the ground where he left it
  { const G = [], mk = {}, u = V.unit([cos(-88 * rad), -sin(-88 * rad), 0]), BN = [0, 0, 1]; spade(run(G), [0, -138, 0], u, BN, V.unit(V.cross(u, BN)), 107, mk); put(pk, 'stand', cast(90, 190, 45, 164, G, { floor: 0, rim: true }), 'stand'); }
  // sparks where a blow comes up against iron or a bank of earth: nothing of his (see the fight)
}
export function kit(pk) { graves(pk); hands(pk); board(pk); lamp(pk); void Img; void clamp; void min; void SOD; void CLAY; void HIDE; }
