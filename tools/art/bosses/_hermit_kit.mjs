// What goes with the Slough Hermit and is not itself: the tide bell where it has stood since the wharf was new, the barge coming
// to pieces and what is left of it, planks, spray, its lamp put out, and the small one that comes for the lamp at the end.
// Every angle is modelled again; nothing here is a turned or scaled picture. Each is drawn from the floor line (nought) at the
// middle of it. Skipped by tools/bake_packs.mjs.
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, stage, rad } from './_solid.mjs';
import { rim, settle, noise } from './_figure.mjs';
import { build, P, STEP, KEEP, plain, shell, pale, CC, CRAB, PALE, TIP, HULL, BLUE, VERD, IRON, KELP, ROPE, EYE, FIRE, DARK, BZ, TAR, SOFT } from './_hermit.mjs';
import { lantern } from './_warden.mjs';
import { Town, disc, vnoise } from '../phobos/works.mjs';
import * as W from '../phobos/shipwork.mjs';
import { WHEEL } from '../phobos/hermitslip.mjs';
import { M } from '../phobos/works.mjs';
const { sin, cos, abs, PI, max, min, round, ceil, floor, sqrt } = Math, POOL = PAL.ENV.pool, CH = [0.1, 0.24, 0.4, 0.57, 0.75, 0.92], CI = [0.16, 0.36, 0.58, 0.78, 0.93], I3 = frameOf([0, 0, 0], 0, 0), num = (c) => (typeof c === 'number' ? c : C(c)) | 0;
// one step down every ramp: a thing that stands back in the shade of the staging
const DOWN = new Map(); for (const R of [CRAB, PALE, HULL, BLUE, VERD, IRON, KELP, ROPE, BZ]) R.forEach((c, i) => { if (i) DOWN.set(num(c), num(R[i - 1])); });
const dim = (L) => { for (let i = 0; i < L.d.length; i++) { const c = DOWN.get(L.d[i] | 0); if (c !== undefined) L.d[i] = c; } };
function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(o.tidy ?? 1).seams(o.seam ?? 1.2), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); if (o.rim) rim(L, STEP); for (let k = 0; k < (o.dim || 0); k++) dim(L); if (o.floor !== undefined) clipBelow(L, OY + 1 + o.floor); if (o.ink !== false) F.finish(); settle(L, KEEP); return F; }
const put = (pk, name, F, row) => pk.put(name, F.img, F.ox, F.oy, row), run = (G) => (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });
// a board: long, sawn, its ends broken; c: its middle, a: its lean, y: its turn to the eye
const board = (G, i, c, L, a, y = 0, w = 5, R = HULL, dv = 0, th = 1.8) => { const f = frameOf(c, y, -a), S = [box(c, [L / 2, w, th], { F: f.F, U: f.U, N: f.N }, 0.8, 0)], e = (s, u, l) => cone(V.add(V.add(c, f.F, s * (L / 2 - 2)), f.U, u), V.add(V.add(c, f.F, s * (L / 2 + l)), f.U, u), 2, 0.7, 0); S.push(e(1, -w * 0.5, 5), e(1, w * 0.45, 2), e(-1, w * 0.4, 6), e(-1, -w * 0.4, 3));
  G.push({ name: 'board' + i, solids: S, mat: (q, n, v) => { const d = V.sub(q, c), x = V.dot(d, f.F), u = V.dot(d, f.U); return { R, v: v * 0.94 + dv + (noise(x * 0.05, u * 0.5, 5 + i) - 0.5) * 0.24, cuts: CH, d: abs(abs(x) - L / 2 + 6) < 1.1 && abs(abs(u) - 2) < 0.9 ? -2 : 0 }; }, eps: 0.5 }); };

// ---------------------------------------------------------------- the bell in its place, on two baulks under the staging
function bellIn(pk) {
  const { G } = build(P({ only: 'bell', house: 2, hb: [0, 15, 0, 90], chain: 0 })); for (const [i, z] of [[0, -26], [1, 26]]) G.push({ name: 'baulk' + i, solids: [box([0, -7, z], [70, 7, 9], I3, 1.4, 0)], mat: (q, n, v) => ({ R: HULL, v: v * 0.9 + (noise(q[0] * 0.05, q[1] * 0.5 + q[2] * 0.4, 3) - 0.5) * 0.3 - 0.04, cuts: CH }), keep: (x) => abs(x) < 66 + 4 * hash(i, 3) });
  put(pk, 'bellrest', cast(170, 170, 85, 150, G, { dim: 2, seam: 1.6, tidy: 2, floor: 0 }), 'bell');
  { const L = []; for (const [i, z] of [[0, -26], [1, 26]]) L.push({ name: 'baulk' + i, solids: [box([0, -7, z], [70, 7, 9], I3, 1.4, 0)], mat: (q, n, v) => ({ R: HULL, v: v * 0.9 + (noise(q[0] * 0.05, q[1] * 0.5 + q[2] * 0.4, 3) - 0.5) * 0.3 - 0.04, cuts: CH }), keep: (x) => abs(x) < 66 + 4 * hash(i, 3) }); put(pk, 'baulks', cast(170, 40, 85, 30, L, { dim: 1, floor: 0 }), 'bell'); }
  // a chain a link's pair at a time (14 px), and the end of it with nothing on it
  const link = (y, i) => [-1, 1].map((s) => cone(i % 2 ? [0, y, s * 2.4] : [s * 2.8, y, 0], i % 2 ? [0, y + 8, s * 2.4] : [s * 2.8, y + 8, 0], 1.6, 1.6, 1)); put(pk, 'chain', cast(20, 26, 10, 6, [{ name: 'c', solids: [...link(0, 0), ...link(7, 1)], mat: plain(IRON, CI, 0.04), eps: 0.4, selfSeam: 1 }], { dim: 1 }), 'bell'); put(pk, 'chainend', cast(24, 34, 12, 6, [{ name: 'c', solids: [...link(0, 0), ...link(7, 1), cone([-2.8, 15, 0], [1, 23, 0], 1.6, 1.2, 0)], mat: plain(IRON, CI, 0.04), eps: 0.4, selfSeam: 1 }], { dim: 1 }), 'bell');
}
// ---------------------------------------------------------------- the sluice's wheel, an eighth of a turn in twelve pictures, and the water that turns it
// (in the east arch of the room, tools/art/phobos/hermitslip.mjs; lit by the lamp that hangs there)
function sluice(pk) {
  const R = WHEEL.R, h = R + 15, n = 12; for (let i = 0; i < n; i++) { const P = { lamps: [{ x: h - 140, y: h - 48, z: 40, r: 176, k: 1.05, rake: 1, free: 1 }], lights: [], moon: 0.3, FLY: 4000 }, K = new Town(P, 0, 0, h * 2, h * 2); K.P = P; W.sluiceWheel(K, h, h, R, { z: -12, n: 24, s: 8, a: (i / n) * (PI / 4) }); K.slab(disc(h, h, 17), W.COPPER, { box: [h - 19, h - 19, h + 19, h + 19], z: 6, bev: 4, h: 6 }); K.slab(disc(h, h, 7), M.iron, { box: [h - 9, h - 9, h + 9, h + 9], z: 11, bev: 2.6, h: 4 });
    pk.put('wheel' + i, K.shine(), h, h, 'wheel'); }
  // the water: over the launder's lip on to the paddles, off them in a veil on the side that goes down, and white where it meets the race
  const Q = PAL.FOES_ELEMENTS_RAW.water.map(num), w = 96, H = 244, per = 48; for (let i = 0; i < 6; i++) { const I = new Img(w, H), sh = i * 8, md = (a) => ((a % per) + per) % per, lp = (x, y, s, sd) => { const q = md(y), u = q / per; return lerp(vnoise(x, q / s, sd), vnoise(x, (q - per) / s, sd), u); },   // (a noise that closes on itself every `per` px down)
      v = (x, y) => { const c = floor(x / 3.4 + vnoise(x / 5, 1, 9) * 2), o = hash(c, 77) * per; return lp(x / 2.2, y - sh + o, 15, 31) * 0.62 + lp(x / 1.3, y - sh * 2 + o * 1.7, 11, 37) * 0.38; }, dot = (x, y, k) => { x = round(x); y = round(y); if (x >= 0 && y >= 0 && x < w && y < H) I.px(x, y, Q[max(0, min(Q.length - 1, k))]); };
    for (let y = 0; y < 30; y++) { const u = y / 30, x = 22 - 9 * sqrt(u) * 1.6, t = 9 + 3 * u; for (let a = -t / 2; a < t / 2; a++) dot(x + a, y, v(a + 9, y) > 0.6 ? 3 : v(a + 9, y) > 0.4 ? 2 : 1); }
    for (let x = 20; x < 80; x++) { const e = abs(x - 57) / 23, y0 = 26 + max(0, x - 20) ** 1.55 * 0.18, top = y0 + 22 * vnoise(x / 3, 2, 5); for (let y = top; y < H - 8; y++) { const k = v(x, y) + 0.06 - 0.26 * e * e - 0.12 * clamp(1 - (y - top) / 50); if (x < 40 && y > y0 + 40 - (x - 20)) break; if (k > 0.42) dot(x, y, k > 0.7 ? 3 : k > 0.57 ? 2 : k > 0.48 ? 1 : 0); } }
    for (let x = 26; x < 90; x++) { const e = 1 - abs(x - 57) / 32, t = round(e * 8 * (0.5 + 0.8 * hash(floor(x / 3), i, 9))); for (let j = 0; j < t; j++) dot(x, H - 5 - j, j > t - 2 ? 2 : hash(x >> 1, j >> 1, i) > 0.45 ? 4 : 3); } pk.put('fall' + i, I, 32, 0, 'fall'); }
}
// ---------------------------------------------------------------- the barge coming to pieces
// she parts across the middle: the after end goes over backward, the fore end falls in on itself. o: which of the two; a: how far over
function part(o, a, y, x = 0) {
  const p = P({ only: 'barge', house: 1, lit: 0, hb: [x, y, 0, 180 - a, 32], hr: o ? 4 : 9 }), { S, G } = build(p), h = S.h, cut = -88, J = (q) => { const [f, u, r] = h.inv(q); return [f + 9 * sin(u * 0.21) + 6 * sin(r * 0.17 + 1), u]; };
  for (const g of G.splice(0).filter((q) => q.name !== 'within')) { G.push(g); const k = g.keep, m = g.mat; g.keep = (X, Y, Z) => { const f = J([X, Y, Z])[0]; return (o ? f < cut : f >= cut) && (!k || k(X, Y, Z)); }; g.mat = (q, n, v) => m(q, n, v); } return G;
}
function wreck(pk) {
  // (the after end drops by the stern, and once it has met the boards its lowest corner stays on them)
  [[-6, 66], [-18, 60], [-32, 52], [-44, 40]].forEach(([a, y], i) => { const F = cast(420, 380, 310, 270, part(1, a, y + 14), { rim: 1, seam: 1.6, tidy: 2 }); let low = 0; for (let q = 0; q < F.img.d.length; q++) if (F.img.d[q]) low = floor(q / F.img.w); if (i || low > F.oy) F.oy = low; put(pk, 'aft' + i, F, 'aft'); });
  [[8, 58], [-4, 48], [-12, 38]].forEach(([a, y], i) => put(pk, 'fore' + i, cast(400, 300, 260, 250, part(0, a, y), { rim: 1, seam: 1.6, tidy: 2, floor: 0 }), 'aft'));
  // what is left on the boards: planks every way, two ribs, her rudder, the roof of the cuddy lying on it. It is behind everything that is still alive
  const G = [], add = run(G); for (let i = 0; i < 24; i++) { const t = hash(i, 3) * 2 - 1, u = hash(i, 4) * (1 - abs(t)); board(G, i, [t * 84, -5 - u * 27, -26 + hash(i, 5) * 40], 46 + hash(i, 6) * 40, (hash(i, 7) - 0.5) * (30 + 40 * u), (hash(i, 8) - 0.5) * 70, 5, i % 7 === 3 ? BLUE : i % 5 === 2 ? VERD : HULL, -0.04); }
  for (const [x, l, k] of [[-46, 48, -1], [22, 40, 1], [58, 30, 1]]) { let q = [x, 0, -8]; const O = []; for (let i = 0; i < 5; i++) { const g = (84 - i * 11) * rad, e = V.add(q, [k * cos(g) * l / 5, -sin(g) * l / 5, 0]); O.push(cone(q, e, 4.6 - i * 0.4, 4.2 - i * 0.4, 1)); q = e; } add('rib' + x, O, (q2, n, v) => ({ R: HULL, v: v * 0.9, cuts: CH })); }
  { const c = [-6, -30, 14], f = frameOf(c, 34, 14), k = 1; void k; add('roof', [box(c, [30, 2.8, 26], f, 1, 0), ell(c, [29, 7, 25], f, 3)], (q, n, v) => { const d = V.dot(V.sub(q, c), f.F); return { R: BLUE, v: v + (hash(floor((d + 200) / 11), 2) - 0.5) * 0.16 - 0.04, cuts: CC, d: ((d + 200) % 11) < 1.1 ? -1 : 0 }; }); }
  add('rudder', [box([72, -22, 8], [10, 30, 3.4], frameOf([0, 0, 0], 20, 34), 1, 0)], (q, n, v) => (q[1] < -28 && hash(floor(q[0] / 9), floor(q[1] / 10)) > 0.2 ? { R: VERD, v, cuts: CC } : { R: HULL, v: v * 0.9, cuts: CH })); const RO = []; let q = [-96, -3, 20]; for (let i = 0; i < 22; i++) { const e = V.add(q, [7, 2.4 * sin(i * 0.9), 0]); e[1] = min(-2, e[1]); RO.push(cone(q, e, 2, 2, 0)); q = e; } add('rope', RO, plain(ROPE, CC, 0.06), { eps: 0.5 }); const KE = []; for (const [x, y, n] of [[-62, -22, 4], [-20, -34, 3], [44, -24, 5]]) for (let i = 0; i < n; i++) { const l = 5 + hash(i, x) * 9; KE.push(ell([x + i * 4.4, y + l * 0.8 + i, 28], [2.8, l, 1.6], frameOf([0, 0, 0], 0, (hash(i, 2) - 0.5) * 30), 1)); } add('weed', KE, plain(KELP, CC, 0), { eps: 0.5 });
  put(pk, 'heap', cast(290, 110, 145, 90, G, { dim: 1, seam: 1.4, tidy: 2, floor: 0 }), 'heap');
  // a plank, over and over (six pictures round), and a short one
  for (let k = 0; k < 6; k++) { const A = []; board(A, 1, [0, 0, 0], 54, k * 30 + 8, 18, 5); put(pk, 'plank' + k, cast(96, 96, 48, 48, A, {}), 'plank'); const B = []; board(B, 2, [0, 0, 0], 26, k * 30 + 20, -14, 4.4, k % 2 ? BLUE : HULL); put(pk, 'stave' + k, cast(64, 64, 32, 32, B, {}), 'plank'); }
}
// ---------------------------------------------------------------- water: up through the boards where something heavy has come down
function water(pk) {
  const Q = PAL.FOES_ELEMENTS_RAW.water.map(num), top = Q.length - 1, pic = (w, h, ox, oy, fn) => { const I = new Img(w, h), dot = (x, y, k) => { x = round(x + ox); y = round(y + oy); if (x >= 0 && y >= 0 && x < w && y < h) I.px(x, y, Q[max(0, min(top, k))]); }; fn(dot); return [I, ox, oy]; };
  // it goes up in tongues, broad where they leave the boards and drawn out to a point, each thrown its own way and its own
  // height and bending over as it slows; then they part from the root up, and what is left is drops coming down again
  const JET = [[-20, -78, 118, 5], [-15, -46, 206, 6], [-7, -20, 150, 5], [-1, 6, 268, 7], [6, 26, 172, 5], [11, 62, 224, 6], [18, 92, 132, 5], [22, 118, 84, 4], [-23, -112, 76, 4]], way = ([x, vx, vy], t) => [x + vx * t, vy * t - 330 * t * t];
  for (let k = 0; k < 5; k++) pk.put('spout' + k, ...pic(190, 140, 95, 126, (put) => { const dot = (x, y, c) => { if (y < 0) put(x, y, c); };   // (nothing of it below the boards)
    const t1 = [0.12, 0.25, 0.37, 0.5, 0.63][k], from = [0, 0, 0.42, 0.72, 0.9][k];
    if (k < 3) { const w = [24, 32, 30][k], h = [10, 9, 4][k]; for (let x = -w; x <= w; x++) { const T = h * sqrt(max(0, 1 - (x / w) ** 2)) * (0.45 + 0.9 * vnoise((x + 90) / 4.5, k, 55)); for (let y = 0; y < T; y++) dot(x, -y, y > T - 1.6 ? top : vnoise((x + 90) / 5, y / 3 + k * 2, 57) > 0.55 ? 3 : 2); } }   // (the boil at the foot of it)
    for (const [i, j] of JET.entries()) {
      const n = 40, R = j[3] * [1, 0.86, 0.6, 0.4, 0.3][k]; for (let q = 0; q <= n; q++) { const u = q / n; if (u < from) continue; if (k === 2 && vnoise(u * 7, i, 58) < 0.36) continue; const [x, y] = way(j, t1 * u); if (y < 0) continue; const r = R * (1 - u) ** 0.7 * (k < 2 ? 1 : sin((u - from) / (1 - from) * PI) + 0.25); if (r < 0.5) continue; for (let b = -Math.ceil(r); b <= r; b++) for (let c = -Math.ceil(r); c <= r; c++) if (c * c + b * b <= r * r + 0.3) { const g = (c - b) / r; dot(round(x) + c, -round(y) + b, g > 0.75 || u > 0.8 ? top : g > -0.4 ? 3 : 2); } }
      const [hx, hy] = way(j, t1 * (k < 2 ? 1.14 : 1.05)); if (hy > 2) { const s = j[3] > 5 && k < 4 ? 1 : 0; for (let b = -1; b <= 1 + s; b++) for (let c = 0; c <= s; c++) dot(round(hx) + c, -round(hy) + b, b < 0 ? top : 3); }   // (the drop that has got away from the point of it)
    }
    if (k) for (let i = 0; i < 12; i++) { const j = [(hash(i, 81) - 0.5) * 30, (hash(i, 82) - 0.5) * 210, 90 + hash(i, 83) * 150], [x, y] = way(j, t1 * 0.95); if (y > 2) { const r = hash(i, 84) > 0.6 ? 1 : 0; for (let b = -1 - r; b <= 0; b++) for (let c = 0; c <= r; c++) dot(round(x) + c, -round(y) + b, b < -r ? top : 3); } }
  }), 'water');
  // and what runs off along the boards: a low lip of foam going out both ways
  for (let k = 0; k < 4; k++) pk.put('wash' + k, ...pic(190, 44, 95, 34, (dot) => { const R = [22, 44, 66, 82][k], h = [8, 9, 6, 4][k], tail = [22, 30, 30, 24][k]; for (let x = -R; x <= R; x++) { const e = R - abs(x), T = h * clamp(e < 6 ? e / 6 : 1 - (e - 6) / tail) * (0.6 + 0.7 * vnoise((x + 200) / 5, k, 61)); for (let y = 0; y < T; y++) if (vnoise((x + 200) / 2, y / 2.4 + k * 3, 63) > 0.24 + 0.08 * k) dot(x, -y, y > T - 2 ? top : y > T * 0.4 ? 3 : 2); } }), 'water');
}
// ---------------------------------------------------------------- the lamp, and the small one
// shell: 0 nothing on its back, 1 the lamp dark, 2 the lamp lit; t: where it is in its walk; o: up on its toes, looking
const CC2 = [0.1, 0.26, 0.46, 0.66, 0.86];
function mite(t, has, o = {}) {
  const G = [], add = run(G), y = -12 - (o.up || 0) - 0.8 * abs(sin(t * 2 * PI)), a = 7, sh = (dv) => (q, n, v) => ({ R: CRAB, v: v * 0.92 + dv + 0.08, cuts: CC2 });
  // four legs, two before and two behind, set wide; it goes on two while two come forward
  for (const [i, x0, kx, fx, z] of [[0, 4, 13, 17, 6], [1, -3, -10, -13, 6], [2, 5, 17, 22, -6], [3, -2, -6, -8, -6]]) { const g = t * 2 * PI + (i === 0 || i === 3 ? 0 : PI), l = max(0, sin(g)) * 4.4, d = 3.2 * cos(g); add('l' + i, [cone([x0 + a - 4, y + 1, z * 0.6], [kx + a - 4 + d * 0.5, y - 2.4 - l * 0.4, z], 2.5, 2.2, 0), cone([kx + a - 4 + d * 0.5, y - 2.4 - l * 0.4, z], [fx + a - 4 + d, -l, z * 1.2], 2.1, 0.9, 0)], (q, n, v) => (q[1] > -4 - l ? { R: TIP, v: v + 0.1, cuts: CC2 } : sh(z < 0 ? -0.24 : 0)(q, n, v)), { eps: 0.4 }); }
  add('b', [ell([a, y - 1, 0], [10.4, 6.6, 7.4], I3, 1), ell([a + 7, y - 0.6, 0], [6, 5, 6], I3, 3)], sh(0.02)); if (!has) add('t', [ell([a - 10, y - 3, 0], [6.4, 5.4, 5], I3, 2), ell([a - 16, y - 1, 0], [5, 4.6, 4], I3, 3), ell([a - 18.6, y + 4, 0], [3.4, 3.6, 3], I3, 3)], (q, n, v) => ({ R: SOFT, v: v + 0.06, cuts: CC2 }));
  const cy = y + 2 - (o.up ? 10 : 0) + sin(t * 2 * PI) * 0.8, cx = a + 19; add('c', [cone([a + 8, y + 2, 6], [cx - 6, cy + 1, 9], 2.8, 3, 1), ell([cx, cy, 9], [7.4, 6, 4.6], I3, 1), cone([cx + 4, cy - 3, 9], [cx + 12, cy - 2.6, 9], 3, 1, 1), cone([cx + 4, cy + 3, 9], [cx + 11, cy + 3.2, 9], 2.5, 1, 0)], (q, n, v) => (q[0] > cx + 7.6 ? { R: TIP, v: v + 0.1, cuts: CC2 } : sh(0.1)(q, n, v)), { eps: 0.4 });
  for (const z of [-3, 3]) { add('s' + z, [cone([a + 7, y - 5, z], [a + 9 + z * 1.2, y - 12, z], 1.4, 1.3, 0)], (q, n, v) => ({ R: PALE, v: v + 0.1, cuts: [0.2, 0.4, 0.6, 0.8] }), { eps: 0.3 }); add('e' + z, [ell([a + 9.4 + z * 1.4, y - 14.4, z], [2.9, 3.4, 2.9], I3, 0)], (q, n, v) => ({ R: EYE, v, i: n[0] + n[1] < -0.6 ? 5 : n[1] < 0.2 ? 3 : 1, fix: 1 }), { eps: 0.3, noShadow: true }); }
  if (has) lantern(add, [a - 13, y - 34, -2], V.unit([0.12, 1, 0]), has === 2 ? 0 : 2, 0.8); return G;
}
function lampkit(pk) {
  const G0 = []; lantern(run(G0), [-20, -8.2, 0], V.unit([1, 0.02, 0]), 2, 0.86); put(pk, 'lamplie', cast(80, 40, 40, 30, G0, { floor: 0 }), 'mite'); for (let k = 0; k < 4; k++) { const G = [], g = (k * 45 + 20) * rad, d = [sin(g), cos(g), 0]; lantern(run(G), V.mul(d, -28 * 0.86), d, k < 1 ? 0 : 2, 0.86); put(pk, 'lampfall' + k, cast(80, 80, 40, 40, G, {}), 'mite'); }
  for (let k = 0; k < 4; k++) { put(pk, 'mite' + k, cast(90, 60, 40, 48, mite(k / 4, 0), { floor: 0, seam: 1 }), 'mite'); put(pk, 'mitelit' + k, cast(90, 90, 40, 78, mite(k / 4, 2), { floor: 0, seam: 1 }), 'mite'); } put(pk, 'mitelook', cast(90, 70, 40, 58, mite(0.1, 0, { up: 5 }), { floor: 0, seam: 1 }), 'mite'); put(pk, 'miteon', cast(90, 90, 40, 78, mite(0.1, 1), { floor: 0, seam: 1 }), 'mite'); put(pk, 'miteup', cast(90, 90, 40, 78, mite(0.1, 2, { up: 5 }), { floor: 0, seam: 1 }), 'mite');
}
export function kit(pk) { bellIn(pk); sluice(pk); wreck(pk); water(pk); lampkit(pk); }
void Img; void clamp; void lerp; void ceil; void round; void sqrt; void DARK; void TAR; void shell; void pale;
