// What goes with the Wardwright and is not himself: the stones his wards are kept in, the fire that comes up out of whatever he has
// drawn, the spark where his points meet; and his hood, the two halves of his face, the Duke's chain and lock, and his compasses, as
// they come down and as they lie. Every angle is modelled again; nothing here is a turned or scaled picture. Skipped by tools/bake_packs.mjs.
import { Img, C, clamp, hash } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, stage, rad } from './_solid.mjs';
import { rim, settle, noise } from './_figure.mjs';
import { STEP, FIRE, ROBE, PLUM, PORC, IRON, LEG, NECK, GLOBE, compasses, mask, ringOf, plain, brass, KEEP } from './_wright.mjs';
import { vnoise } from '../phobos/works.mjs';
const { sin, cos, abs, PI, max, min, round, ceil, floor, hypot } = Math, num = (c) => (typeof c === 'number' ? c : C(c)) | 0, MAR = PAL.PHOBOS_B2.marble || PAL.ENV.stone;
const CM = [0.12, 0.28, 0.46, 0.66, 0.85], CI = [0.15, 0.36, 0.57, 0.76, 0.89, 0.975], CV = [0.13, 0.28, 0.46, 0.66, 0.87], CP = [0.08, 0.2, 0.36, 0.56, 0.8];
function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(o.tidy ?? 1).seams(o.seam ?? 1.2), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); if (o.rim) rim(L, STEP); if (o.floor !== undefined) clipBelow(L, OY + 1 + o.floor); F.finish(); settle(L, KEEP); return F; }
const put = (pk, name, F, row) => pk.put(name, F.img, F.ox, F.oy, row), run = (G) => (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });

// ---------------------------------------------------------------- a ward-stone: a long six-sided stone, pointed at both ends, a girdle of brass, the same letter cut in every face of it. a: how far it is turned; tl: laid over
const GLY = ['.X.', 'XXX', 'X.X', '.X.', '.X.', 'XXX', '.X.'];
function stone(k, a, tl = 0, lit = 1) {
  const W = 60, H = 60, I = new Img(W, H), t = tl * rad, R = 11, B = PAL.FOES_GARRISON_RAW.brass.map(num), M = MAR.map(num), FR = FIRE[k].map(num), vx = Array.from({ length: 6 }, (_, i) => (a + i * 60) * rad), oy = tl ? 46 : 30, cy = tl ? -11 : 0, Z = new Int32Array(W * H);
  const see = (x, y) => { const X = x + 0.5 - 30, Y = y + 0.5 - oy - cy, u = -(Y * cos(t) - X * sin(t)), w = X * cos(t) + Y * sin(t), h = abs(u), r = h < 12.5 ? 1 : 1 - (h - 12.5) / 13; if (r <= 0) return 0; const band = h > 9 && h < 12.8, q = w / (r * (band ? R + 1.4 : R)); if (abs(q) > 1) return 0;
    for (let i = 0; i < 6; i++) { const p = vx[i], n = vx[i] + PI / 3, x0 = cos(p), x1 = cos(n), m = (p + n) / 2; if (sin(m) <= 0.01) continue; const lo = min(x0, x1), hi = max(x0, x1); if (q < lo || q > hi) continue; const up = h > 12.5 ? Math.sign(u) * 0.6 : 0, nx = cos(m), nz = sin(m), ny = up, l = hypot(1, up), sx = (nx * cos(t) + ny * -sin(t)) / l, sy = (ny * cos(t) + nx * sin(t)) / l, v = clamp(0.46 + 0.34 * sx + 0.36 * sy + 0.22 * nz), e = min(q - lo, hi - q) * R * r;
      if (band) return B[clamp(round(1 + v * 4.6 + (h > 12 && u > 0 ? 1 : 0) - (e < 0.7 ? 1 : 0)), 1, B.length - 1)]; const c = (q - (lo + hi) / 2) * R / max(0.3, (hi - lo) / 2 / 0.5), g = floor(c / 1.9 + 1.5), b = floor((7 - u) / 2); if (h < 8 && hi - lo > 0.5 && g >= 0 && g < 3 && b >= 0 && b < 7 && GLY[b][g] === 'X') return lit ? FR[b === 0 || b === 6 ? 4 : 5] : M[1]; return M[clamp(round((v * (lit ? 1 : 0.86)) * (M.length - 1) + (e < 0.8 && q > 0 === (q - lo < hi - q) ? 1 : 0)), 1, M.length - 1)]; } return 0; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) Z[y * W + x] = tl && y > oy ? 0 : see(x, y); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = y * W + x; if (Z[q]) I.d[q] = Z[q]; else if (!(tl && y > oy) && ((x && Z[q - 1]) || (x < W - 1 && Z[q + 1]) || (y && Z[q - W]) || (y < H - 1 && Z[q + W]))) I.d[q] = num(PLUM[0]); }
  return { img: I, ox: 30, oy };
}
// ---------------------------------------------------------------- the fire. It has been ruled, so it stands up straight: blades of it, cut to points, their edges sharp
function blades(k, w, h, t, sd) {
  const R = FIRE[k].map(num), W = w * 2 + 8, H = h + 6, I = new Img(W, H), ox = W >> 1, oy = H - 3, gro = [0.45, 0.94, 1, 0.9, 0.66, 0.34][t], n = max(3, round(w / 5)), B = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * 2 - 1, q = hash(i, sd, 3), r = hash(i, sd, t + 11); B.push([u * w * 0.86 + (q - 0.5) * 3, (3 + 3.2 * q) * (t > 3 ? 0.7 : 1), h * gro * (0.42 + 0.58 * (1 - abs(u) ** 1.6)) * (0.62 + 0.38 * r), (hash(i, sd, 5) - 0.5) * 3]); } B.sort((a, b) => b[2] - a[2]);
  const Z = new Int8Array(W * H).fill(-1); for (const [cx, bw, bh, ln] of B) for (let y = 0; y <= bh; y++) { const v = y / bh, half = bw * (v < 0.16 ? 0.72 + v * 1.75 : (1 - (v - 0.16) / 0.84) ** 0.8), c = cx + ln * v; for (let x = floor(c - half); x <= c + half; x++) { const d = abs(x + 0.5 - c) / max(0.6, half), tn = (d < 0.34 ? 6 : d < 0.62 ? 5 : d < 0.86 ? 4 : 3) - (v > 0.55 ? 1 : 0) - (v > 0.82 ? 1 : 0) - (t > 3 ? 1 : 0), X = x + ox, Y = oy - y; if (X >= 0 && X < W && Y >= 0) { const q = Y * W + X; if (tn > Z[q]) Z[q] = tn; } } }
  for (let q = 0; q < Z.length; q++) if (Z[q] >= 0) I.d[q] = R[clamp(Z[q], 2, R.length - 1)]; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = y * W + x; if (Z[q] >= 0) continue; if ((x && Z[q - 1] > 2) || (x < W - 1 && Z[q + 1] > 2) || (y < H - 1 && Z[q + W] > 2)) I.d[q] = R[1]; } return [I, ox, oy];
}
// where his two points come together on nothing (or on a man): a spark cut square
function nip(k, t) { const I = new Img(66, 66), R = FIRE[k].map(num), r = [9, 22, 28, 30][t], w = [5, 3.4, 2, 1][t], p = (x, y, c) => I.px(33 + x, 33 + y, R[c]); for (const [dx, dy, l] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1.1], [0, -1, 1.1], [0.7, 0.7, 0.56], [-0.7, 0.7, 0.56], [0.7, -0.7, 0.56], [-0.7, -0.7, 0.56]]) for (let s = t > 1 ? r * l * 0.4 : 0; s < r * l; s += 0.5) { const h = w * (1 - s / (r * l)); for (let q = -ceil(h); q <= h; q++) p(round(dx * s - dy * q), round(dy * s + dx * q), abs(q) < h * 0.5 ? 6 : 4); } return [I, 33, 33]; }

// ---------------------------------------------------------------- what comes off him
const at0 = (a, y = 0, yaw = 20) => frameOf([0, y, 0], yaw, 0, [0, 0, 0], a);
function half(s, a, lie) { const G = [], add = run(G), f = lie ? frameOf([0, -5, 0], 40 * s, 78) : at0(a, 0, 30), F = {}; mask(add, f, 1, { two: 0, look: 0, crack: 1, ang: 0, jaw: 0 }, F); const cut = (x, y, z) => { const d = V.sub([x, y, z], f.o), u = V.dot(d, f.U), r = V.dot(d, f.N); return s * (r - 1.4 * sin(u * 0.9) - 0.8 * sin(u * 2.3)) > 0; }; for (const g of G) { const k = g.keep; g.keep = k ? (x, y, z) => k(x, y, z) && cut(x, y, z) : cut; } return cast(50, 50, 25, lie ? 40 : 25, G, lie ? { floor: 0 } : {}); }
function hood(a, lie) { const G = [], add = run(G), w = (q, n, v) => ({ R: ROBE, v: v + 0.04 + (noise(q[0] * 0.07, q[1] * 0.06, 13) - 0.5) * 0.1, cuts: CV }), r = a * rad, P = (x, y, z = 0) => (lie ? [x, y, z] : [x * cos(r) - y * sin(r), x * sin(r) + y * cos(r), z]);
  if (lie) { add('heap', [ell([-4, -5, 0], [22, 7, 14], frameOf([0, 0, 0], 0, 0), 0), ell([8, -7, 4], [13, 7, 10], frameOf([0, 0, 0], 0, 14), 5), cone([-16, -7, 2], [-34, -3, 6], 6, 1.6, 5), cone([12, -4, 8], [27, -2, 10], 5, 2, 4)], w, { selfSeam: 3 }); add('in', [ell([14, -7, 11], [7, 4, 4], frameOf([0, 0, 0], 0, 10), 0)], () => ({ R: PLUM, v: 0, i: 1, fix: 1 }), { noShadow: true }); add('hem', ringOf([14, -7, 12], [0.98, -0.18, 0], [0, 0.6, 0.8], 8.6, 1.4, 14, 5), brass(0), { eps: 0.4 }); return cast(90, 40, 46, 32, G, { floor: 0 }); }
  add('cloth', [ell(P(0, 0), [15, 14, 12], frameOf([0, 0, 0], 0, 0), 0), cone(P(-8, -6), P(-30, -13), 9, 1.6, 7), cone(P(-2, 9, 5), P(-17, 22, 4), 8, 3.4, 6), cone(P(6, 9, -4), P(2, 26, -4), 8, 3, 6)], w, { selfSeam: 3 }); const u = V.unit([...P(0.5, 0.86).slice(0, 2), 0]); add('dark', [ell(P(9, 3, 7), [8, 10, 7], frameOf([0, 0, 0], 0, 0), 0)], () => ({ R: PLUM, v: 0, i: 1, fix: 1 }), { noShadow: true }); add('hem', ringOf(P(10, 3, 10), u, V.unit([-u[1] * 0.7, u[0] * 0.7, 0.7]), 12, 1.5, 16, 9), brass(0), { eps: 0.4 }); return cast(90, 84, 46, 44, G); }
function lock(a, lie) { const G = [], add = run(G), I3 = frameOf([0, 0, 0], 12, 0), pts = []; for (let i = 0; i < 14; i++) { if (lie) pts.push([-20 + i * 3.1 + 3 * sin(i * 2.1), -1.8 - (i % 3 ? 0 : 1.4), 6 + 5 * cos(i * 1.7)]); else { const g = (i / 13) * 2 - 1, r = a * rad, x = g * 19, y = -14 * (1 - abs(g) ** 1.4) - 6 * sin(g * 3 + a * 0.02); pts.push([x * cos(r) - y * sin(r), x * sin(r) + y * cos(r), 3 * sin(i)]); } }
  const L = []; for (let i = 0; i < 13; i++) { const p = pts[i], q = pts[i + 1], d = V.unit(V.sub(q, p)), o = V.mix(p, q); if (i % 2) L.push(ell(o, [3.6, 1.6, 1.4], { F: d, U: [-d[1], d[0], 0], N: [0, 0, 1] }, 0)); else L.push(...ringOf(o, d, V.unit([-d[1], d[0], 0.3]), 3.2, 1.1, 8, 2.3)); } add('links', L, plain(IRON, CI, 0.08, 0.3), { eps: 0.35, selfSeam: 1 });
  const c = lie ? [8, -6, 10] : V.add(pts[6], [0, 6, 4]), f = lie ? frameOf(c, 14, 6) : frameOf(c, 10, a * 0.7); add('shackle', ringOf(f.at(0, 7), f.F, f.U, 3.8, 1.4, 10, 4.4), plain(IRON, CI, 0.12, 0.3), { eps: 0.4 }); add('lock', [box(f.at(0, 0), [6.4, 6.2, 3], f, 1.4, 0)], (q, n, v) => { const [x, u, z] = f.inv(q); return z > 1 && hypot(u - 0.6, x) < 1.5 ? { R: IRON, v: 0, i: 0, fix: 1 } : { ...brass(0.06)(q, n, v), d: abs(u) > 5 || abs(x) > 5.4 ? -1 : 0 }; }, { eps: 0.5 }); void I3;
  return cast(64, 60, 32, lie ? 50 : 32, G, lie ? { floor: 0 } : {}); }
// his compasses going over: they shut as they go. (0, 0) is where they stood
function down(sa, op, y) { const G = [], add = run(G), a = sa * rad, u = [cos(a), -sin(a), 0], BN = [0, 0, 1], BE = V.unit(V.cross(u, BN)), legd = (k) => V.unit(V.add(V.mul(u, -cos(op * rad)), BE, k * sin(op * rad))), O = V.add([0, -y, 0], u, LEG); compasses(add, O, u, BE, BN, legd, op, 0, FIRE.r, {}); return cast(290, 270, 26, 262, G, { floor: 0, rim: 1 }); }

export function kit(pk) {
  for (const k of ['c', 'r']) { for (let i = 0; i < 4; i++) put(pk, 'ws_' + k + i, stone(k, i * 15), 'ws_' + k); for (let t = 0; t < 6; t++) for (const [n, w, h] of [['fs_', 13, 40], ['fl_', 17, 92]]) pk.put(n + k + t, ...blades(k, w, h, t, 7), n + k); for (let t = 0; t < 4; t++) pk.put('nip_' + k + t, ...nip(k, t), 'nip_' + k); }
  put(pk, 'wdead0', stone('c', 20, 74, 0)); put(pk, 'wdead1', stone('c', 44, -80, 0));
  for (let i = 0; i < 4; i++) { put(pk, 'maskL' + i, half(1, i * 90), 'maskL'); put(pk, 'maskR' + i, half(-1, i * -90), 'maskR'); put(pk, 'hood' + i, hood(i * -40), 'hood'); put(pk, 'lock' + i, lock(i * 80), 'lock'); }
  put(pk, 'maskL_lie', half(1, 0, 1)); put(pk, 'maskR_lie', half(-1, 0, 1)); put(pk, 'hood_lie', hood(0, 1)); put(pk, 'lock_lie', lock(0, 1));
  [[70, 4, 0], [54, 3, 1], [34, 2, 1], [14, 1.4, 2], [2.4, 1.4, 5]].forEach(([a, op, y], i) => put(pk, 'div' + i, down(a, op, y), 'div'));
}
void PORC; void CM; void CP; void NECK; void GLOBE; void vnoise; void min;
