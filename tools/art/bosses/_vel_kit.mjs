// What goes with Velscour and is not himself: the violet flames out of his cloak, the two great orbs, the column of night he
// comes and goes by, the bats, the black glass he raises, the furnace breath, the fire he changes in, the words he shouts, and
// the throne. Fire is hard clusters, hottest in the middle of the head; glass and gold are solids (_solid.mjs). Nothing here
// is a turned or scaled picture. Skipped by tools/bake_packs.mjs (the leading underscore).
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, OUTLINE, LIGHT } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, stage, dist } from './_solid.mjs';
import { crack, noise } from './_figure.mjs';
import { goblet, stuff, glow, glassy, turned, VIO, GLASS, GOLD, FL, RED, HORN, CLOAK } from './_velscour.mjs';
import { raster } from '../../../src/font.js';

const { sin, cos, PI, round, abs, hypot, max, min, floor, ceil, sqrt, atan2 } = Math, TAU = PI * 2, F3 = { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, INK = typeof OUTLINE === 'number' ? OUTLINE : C(OUTLINE);
const SMOKE = PAL.BOSSES_4.sable, STONE = PAL.PHOBOS.ash, ASH = PAL.PHOBOS.black, WHITE = VIO[5];
const cast = (W, H, OX, OY, groups, o = {}) => { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(o.tidy ?? 1).seams(o.seam ?? 1.6), F = new Frame(W, H, OX, OY); Q.bake(F.img); if (o.floor) for (let y = OY + 1; y < H; y++) for (let x = 0; x < W; x++) F.img.d[y * W + x] = 0; F.finish(); return F; };
// a field of heat laid as steps of a ramp: fn(x, y) -> 0 cold .. 1 white; the picture's ink goes round it
const heat = (W, H, OX, OY, R, fn, o = {}) => { const I = new Img(W, H), n = R.length; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const h = fn(x - OX, y - OY); if (h <= 0.02) continue; I.px(x, y, R[min(n - 1, floor(clamp(h, 0, 0.999) * n))]); } if (o.tidy !== 0) lone(I); if (o.ink !== 0) I.outline(o.ink || INK); return I; };
// a pixel of a tone none of its neighbours have goes over to theirs
function lone(I) { const { w: W, h: H } = I; for (let t = 0; t < 3; t++) { const S = I.d.slice(); for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x, c = S[k]; let same = 0, m = new Map(); for (const d of [1, -1, W, -W]) { const q = S[k + d]; if (q === c) same++; m.set(q, (m.get(q) || 0) + 1); } if (same) continue; let b = c, v = 0; for (const [q, n] of m) if (n > v) { v = n; b = q; } I.d[k] = b; } } }

// ---------------------------------------------------------------- fire that flies: a head, and what streams back off it
// a: the way it goes (degrees, down positive); r its head, l its tail
function comet(R, a, r, l, k, o = {}) {
  const S = ceil((r + l) * 2 + 8), c = S >> 1, ux = cos(a * PI / 180), uy = sin(a * PI / 180);
  return [heat(S, S, c, c, R, (x, y) => { const f = x * ux + y * uy, s = -x * uy + y * ux;
    if (f > 0) { const d = hypot(f * 1.05, s) / r; return d > 1 ? 0 : 0.28 + (1 - d) * 1.05; }
    const t = -f / l; if (t > 1) return 0; const w = r * (1 - t) ** 0.8 * (1 + 0.3 * sin(t * 11 - k * TAU / 4 + (s > 0 ? 1.2 : 0)) * t), sw = sin(t * 6 - k * TAU / 4) * r * 0.34 * t, d = abs(s - sw) / max(0.6, w); if (d > 1) return 0;
    const cut = noise(f * 0.24 + k * 2.3, s * 0.36, 7) * t; if (cut > 0.42) return 0; return (1 - d) * (1.02 - t * 0.9) + 0.2 * (1 - t) + 0.05; }, o), c];
}
function flames(pk) {
  // the three out of the cloak: up, level, down; four pictures each
  for (const [n, a] of [['u', -13], ['m', 0], ['d', 13]]) for (let k = 0; k < 4; k++) { const [I, c] = comet(VIO, a, 9, 25, k); pk.put('flame_' + n + k, I, c, c, 'flame'); }
  // the great orb: a black sun with the fire turning round it
  for (let k = 0; k < 6; k++) { const I = heat(72, 72, 36, 36, VIO, (x, y) => { const d = hypot(x, y), a = atan2(y, x), e = 17 + 4.2 * sin(a * 3 - k * TAU / 6) + 2.4 * sin(a * 7 + k * TAU / 3 + 1) + (noise(a * 3 + 9, k * 1.7, 4) - 0.5) * 6; if (d > e + 3) return 0; if (d < 10.5) return 0.001 + 0.03; return clamp((e + 3 - d) / (e - 7)) * 1.05 + 0.08; });
    for (let y = -11; y <= 11; y++) for (let x = -11; x <= 11; x++) { const d = hypot(x, y); if (d > 10.8) continue; const l = (-x * 0.3 - y * 0.8) / 11 + (k % 2 ? 0.02 : 0); I.px(36 + x, 36 + y, d > 9.4 ? VIO[1] : l > 0.45 && d > 5.4 ? GLASS[5] : l > 0.1 && d > 7 ? GLASS[3] : hypot(x * 1.5, y) < 3.6 ? (hypot(x * 1.5, y) < 1.8 ? FL[3] : VIO[3]) : GLASS[1]); }
    pk.put('orb' + k, I, 36, 36, 'orb'); }
  // it bursts: five pictures
  for (let k = 0; k < 5; k++) { const t = (k + 0.6) / 5, I = heat(104, 104, 52, 52, VIO, (x, y) => { const d = hypot(x, y), a = atan2(y, x), e = 16 + 30 * sqrt(t) + 6 * sin(a * 5 + 1) * t + (noise(a * 2.4 + 20, k, 3) - 0.5) * 12 * t, i = e * (t < 0.3 ? 0 : (t - 0.3) * 1.4); if (d > e || d < i) return 0; if (noise(x * 0.12 + 40, y * 0.12 + k, 5) < t * 0.62) return 0; return (1 - (d - i) / max(1, e - i)) * (1.25 - t) + 0.12; }); pk.put('burst' + k, I, 52, 52, 'burst'); }
  // a lick of it standing on the floor where it struck
  for (let k = 0; k < 4; k++) { const I = heat(34, 40, 17, 36, VIO, tongues([[-6, 3.4, 13, 1], [6, 3.6, 16, 3.1], [0, 5, 27, 0.3]], k)); pk.put('lick' + k, I, 17, 36, 'lick'); }
  // what the raging one spits before he breathes: real fire, a tongue or two
  for (let k = 0; k < 4; k++) { const I = heat(24, 26, 12, 23, FL, tongues([[-3, 2.6, 9, 1.4], [2, 3.8, 17, 0.3]], k)); pk.put('spit' + k, I, 12, 23, 'lick'); }
}
// standing fire: [x, half width, height, phase] a tongue
const tongues = (T, k, o = {}) => (x, y) => { if (y > 0) return 0; let h = 0; for (const [cx, w, H, s, top = 1] of T) { const g = H * (1 + 0.12 * sin(k / 4 * TAU + s * 2)), t = -y / g; if (t > 1) continue; const sway = sin(t * 4.4 - k / 4 * TAU + s) * g * 0.09 * t, r = w * min(1, 0.6 + t * 2.4) * (1 - t) ** 0.74 * (1 + 0.14 * sin(t * 10 - k / 4 * TAU + s)), d = abs(x - cx - sway) / max(0.5, r); if (d > 1) continue; h = max(h, min(top, (1 - d) * 0.86 + (1 - t) * 0.42 - (t < 0.06 ? 0.2 : 0))); } return h; };

// ---------------------------------------------------------------- the column of night: opens as a seam, stands, closes
function night(pk) {
  const W = 92, H = 214, ox = 46, oy = 208, wd = [3, 11, 22, 30, 31, 29];
  for (let k = 0; k < 6; k++) { const I = new Img(W, H), w = wd[k];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const X = x - ox, Y = oy - y; if (Y < -3) continue; const foot = Y < 12 ? 1 + (12 - Y) * 0.03 : 1, topk = Y > 168 ? 1 - ((Y - 168) / 40) ** 1.6 : 1; if (topk <= 0) continue;
      const e = w * foot * topk * (1 + 0.13 * sin(Y * 0.09 - k * TAU / 3 + (X > 0 ? 2 : 0)) + 0.1 * (noise(Y * 0.07 + (X > 0 ? 9 : 0), k * 1.3, 8) - 0.5) * 2), d = abs(X) / max(0.5, e); if (d > 1) continue;
      const roll = noise(X * 0.09 + sin(Y * 0.03 + k) * 0.8, Y * 0.045 - k * 0.5, 12); const fold = sin((X / max(1, e)) * 7.5 + sin(Y * 0.035 - k * 1.05) * 1.6 + Y * 0.012); let c = d > 0.92 ? VIO[2] : d > 0.8 ? VIO[1] : fold > 0.93 ? VIO[1] : fold > 0.62 ? CLOAK[1] : fold < -0.72 ? GLASS[0] : roll > 0.66 ? SMOKE[1] : d > 0.62 ? VIO[0] : roll > 0.36 ? CLOAK[0] : GLASS[0]; if (k < 2) c = d > 0.6 ? VIO[2] : d > 0.3 ? VIO[3] : WHITE; I.px(x, y, c); }
    lone(I); I.outline(INK); pk.put('night' + k, I, ox, oy, 'night'); }
}

// ---------------------------------------------------------------- bats, by the cloakful
function bats(pk) {
  // body and head a few px, the wings four beats; [elbow, tip, trailing] heights of one wing
  const B = [[-7, -9, -1], [-3, -1, 4], [3, 8, 7], [-1, -3, 4]];
  B.forEach(([e, t, r], k) => { const I = new Img(40, 30), cx = 20, cy = 15; for (const s of [1, -1]) { const P = [[2, 0], [8, e], [17, t]], Q = [[2, 4], [6, r * 0.5 + 3], [11, r + 1], [17, t]]; for (let x = 2; x <= 17; x++) { const at = (L) => { for (let i = 0; i + 1 < L.length; i++) if (x <= L[i + 1][0]) return lerp(L[i][1], L[i + 1][1], (x - L[i][0]) / (L[i + 1][0] - L[i][0])); return L.at(-1)[1]; }, a = round(at(P)), b = max(a, round(at(Q))); for (let y = a; y <= b; y++) I.px(cx + s * x, cy + y, y === a ? SMOKE[3] : (x === 8 || x === 12) ? SMOKE[1] : y > b - 1 ? VIO[0] : CLOAK[2]); } }
    for (let y = -3; y <= 5; y++) for (let x = -2; x <= 2; x++) if (hypot(x / 2.5, (y - 1) / 4.4) <= 1) I.px(cx + x, cy + y, y < 0 && x < 1 ? SMOKE[4] : SMOKE[2]); I.px(cx - 2, cy - 4, SMOKE[3]); I.px(cx + 2, cy - 4, SMOKE[3]); I.px(cx - 1, cy - 1, FL[3]); I.px(cx + 1, cy - 1, FL[3]); I.outline(INK); pk.put('bat' + k, I, cx, cy, 'bat'); });
}

// ---------------------------------------------------------------- the black glass. A stand of crystals, each a long six-sided
// shard cut to a point, its planes hard, the violet deep in the thick of it
const shard = (x, z, h, w, lean, turn) => { const top = [x + sin(lean) * h, -cos(lean) * h, z], d = V.unit(V.sub(top, [x, 0, z])), e = V.unit(V.cross(d, [0.1, 0.05, 1])), n = V.cross(d, e); return { base: [x, 4, z], top, d, e, n, w, h, turn }; };
const inShard = (S) => (x, y, z) => { const q = V.sub([x, y, z], S.base), a = V.dot(q, S.d), t = a / (S.h + 4); let r = 0; const u = V.dot(q, S.e), v = V.dot(q, S.n); for (let i = 0; i < 6; i++) { const g = S.turn + i * TAU / 6; r = max(r, u * cos(g) + v * sin(g)); } const w = t < 0.66 ? S.w * (0.86 + 0.14 * t / 0.66) : S.w * (1 - (t - 0.66) / 0.34); return r - w; };
function glassStand(W, H, L, o = {}) {
  const OX = W >> 1, OY = H - 6; const G = L.map((l, i) => { const S = shard(...l), f = inShard(S), hull = cone(S.base, S.top, S.w * 1.3, S.w * 1.3, 0), face6 = [0, 1, 2, 3, 4, 5].map((j) => { const g = S.turn + j * TAU / 6, N = V.add(V.mul(S.e, cos(g)), S.n, sin(g)); return V.dot(N, V.unit(LIGHT)); }), order = [...face6].sort((a, b) => b - a), step = face6.map((q) => [6, 4, 2, 1, 1, 1][order.indexOf(q)]); return { name: 'g' + i, solids: [hull], bump: (x, y, z) => f(x, y, z) - dist(hull, x, y, z), eps: 0.3, ao: 0.4, seam: 1,
    mat: (q, n, v) => { const p = V.sub(q, S.base), u = V.dot(p, S.e), w = V.dot(p, S.n), a = V.dot(p, S.d) / (S.h + 4); let b = 0, m = -9, m2 = -9; for (let j = 0; j < 6; j++) { const g = S.turn + j * TAU / 6, r = u * cos(g) + w * sin(g); if (r > m) { m2 = m; m = r; b = j; } else if (r > m2) m2 = r; }
      const lit = a > 0.66 ? min(6, step[b] + 1) : step[b], edge = m - m2 < 0.9; if (o.hot) { const k = clamp(1.1 - abs(a - 0.4) * 0.9 + (edge ? 0.2 : 0)); return { R: VIO, v, i: max(1, min(5, round(k * 3 + (step[b] > 3 ? 1.4 : step[b] > 1 ? 0.4 : 0)))), fix: 1 }; }
      if (edge) return { R: GLASS, v, i: step[b] > 3 ? 6 : 4, fix: 1 }; const deep = noise(u * 0.3 + i * 3, a * 5, 6) + (0.5 - abs(a - 0.35)) * 0.7; if (deep > 0.8 && step[b] < 5) return { R: VIO, v, i: deep > 0.98 ? 3 : deep > 0.88 ? 2 : 1, fix: 1 }; return { R: GLASS, v, i: lit, fix: 1 }; } }; });
  const F = cast(W, H, OX, OY, G, { floor: 1, tidy: 1, seam: 1 }); return F;
}
const STANDS = {
  a: [[-9, -4, 34, 6, -0.32, 0.2], [8, -2, 40, 6.4, 0.24, 0.5], [0, 5, 54, 7.4, -0.05, 0.1], [-15, 6, 20, 4.6, -0.6, 0.4], [15, 7, 22, 4.6, 0.62, 0.7]],
  b: [[-11, -4, 40, 6.4, -0.2, 0.6], [6, 4, 48, 7.2, 0.12, 0.2], [14, -2, 28, 5.2, 0.5, 0.1], [-4, 9, 26, 5.4, -0.42, 0.4]],
  c: [[0, 0, 44, 7, 0.08, 0.3], [-11, 5, 30, 5.6, -0.36, 0.1], [11, 6, 26, 5.2, 0.44, 0.6]],
};
const TALL = [[-13, -8, 58, 8, -0.2, 0.3], [15, -7, 66, 8.4, 0.2, 0.1], [1, 4, 100, 10.5, 0.02, 0.5], [-20, 7, 32, 6.4, -0.52, 0.6], [21, 8, 36, 6.6, 0.54, 0.2], [-7, 14, 24, 6, -0.3, 0.1]];
const grown = (L, k) => L.map((l) => [l[0], l[1], l[2] * k, l[3] * (0.6 + 0.4 * k), l[4], l[5]]);
function glasses(pk) {
  for (const [n, L] of Object.entries(STANDS)) { for (const [i, k] of [[0, 0.32], [1, 0.72]]) { const F = glassStand(84, 74, grown(L, k), { hot: i === 0 }); pk.put(`gl_${n}_up${i}`, F.img, F.ox, F.oy, 'glass'); } const F = glassStand(84, 74, L), H = glassStand(84, 74, L, { hot: 1 }); pk.put(`gl_${n}`, F.img, F.ox, F.oy, 'glass'); pk.put(`gl_${n}_hot`, H.img, H.ox, H.oy, 'glass'); }
  for (const [i, k] of [[0, 0.26], [1, 0.66]]) { const F = glassStand(108, 126, grown(TALL, k), { hot: i === 0 }); pk.put('gl_t_up' + i, F.img, F.ox, F.oy, 'tall'); } const F = glassStand(108, 126, TALL), H = glassStand(108, 126, TALL, { hot: 1 }); pk.put('gl_t', F.img, F.ox, F.oy, 'tall'); pk.put('gl_t_hot', H.img, H.ox, H.oy, 'tall');
  // what it leaves standing when it is broken
  const S = glassStand(96, 34, [[-13, -4, 15, 7, -0.3, 0.3], [13, -2, 18, 7, 0.3, 0.1], [0, 4, 12, 8, 0.1, 0.5], [-24, 6, 8, 5, -0.7, 0.2], [24, 6, 9, 5, 0.7, 0.2]]); pk.put('gl_stump', S.img, S.ox, S.oy, 'tall');
  // the splinters: eight, each at an angle of its own, and four of them again edge on
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.2, l = 5 + hash(i, 2) * 5, u = [cos(a), sin(a)], I = new Img(28, 28); for (let y = -13; y <= 13; y++) for (let x = -13; x <= 13; x++) { const f = x * u[0] + y * u[1], s = -x * u[1] + y * u[0]; if (abs(f) > l || abs(s) > (f > 0 ? (1 - f / l) : (1 + f / l * 0.6)) * 3.4) continue; I.px(14 + x, 14 + y, s < -0.6 ? GLASS[6] : s < 0.8 ? GLASS[3] : i & 1 ? VIO[1] : GLASS[1]); } I.outline(INK); pk.put('chip' + i, I, 14, 14, 'chip'); }
}

// ---------------------------------------------------------------- the furnace: breath that comes along the floor, and the fire he changes in
// a billow: lobes that roll out of one another about a hot heart that leads. It is born white and round; it grows and reddens from the
// outside in; and it comes apart into rags that curl the way they were going, never into rings, stars or beads
function billow(W, R, k, n, r0, r1, seed) {
  const t = k / (n - 1), c = W >> 1, r = lerp(r0, r1, t ** 0.75), N = 9, L = [[0, 0, r * 0.8]]; for (let i = 0; i < N; i++) { const a = i / N * TAU + seed + k * 0.2 + (hash(i, seed) - 0.5) * 0.6, big = r * (0.3 + 0.2 * hash(i + 9, seed)), q = r * (0.98 - 0.2 * hash(i + 3, seed)) - big * 0.55; L.push([cos(a) * q * 1.08, sin(a) * q * 0.94, big]); }
  const hx = r * 0.2, hy = r * 0.08;
  return heat(W, W, c, c, R, (x, y) => {
    let b = 0; for (const l of L) { const d = 1 - hypot(x - l[0], y - l[1]) / l[2]; if (d > 0) b += (d * l[2] / r) ** 2; } if (b <= 0) return 0; b = sqrt(b);
    const w = noise(x * 0.07 + 3, y * 0.09 + k * 0.5, seed + 2) - 0.5, roll = noise(x * 0.1 + w * 3 + seed, y * 0.16 + w * 2 - k * 0.35, 21), heart = 1 - hypot(x - hx, y - hy) / (r * 1.25);
    if (t > 0.5 && roll + heart * 0.28 + b * 0.24 < (t - 0.5) * 1.5) return 0;
    return max(0.05, lerp(0.82, 0.2, t ** 0.9) + min(1, b * 1.7) * lerp(0.5, 0.36, t) - 0.28 + heart * lerp(0.34, 0.2, t) + (roll - 0.5) * lerp(0.2, 0.62, t));
  });
}
function breath(pk) {
  for (let k = 0; k < 8; k++) pk.put('puff' + k, billow(80, FL, k, 8, 8, 25, 1.7), 40, 40, 'puff');
  // the same in his own violet, for the last of him
  for (let k = 0; k < 6; k++) pk.put('vpuff' + k, billow(68, VIO, k, 6, 7, 21, 4.3), 34, 34, 'puff');
  // the pillar of fire he goes up in: a loop of six, broad at the foot, torn at the head
  // three sizes of it, each its own fire
  for (const [nm, H, w, z] of [['pyre', 226, 1, 0], ['pyrb', 158, 0.78, 37], ['pyrc', 98, 0.56, 71]]) for (let k = 0; k < 6; k++) { const W = 2 * ceil(75 * w), I = heat(W, H + 10, W / 2, H + 6, VIO, (x0, y) => { if (y > 0) return 0; const x = x0 / w, h = -y * 226 / H, t = h / 226; if (t > 1) return 0; const s = x > 0 ? 1 : -1, e = (40 + 18 * (1 - t) ** 3) * (1 - t ** 5) * (1 + 0.16 * sin(h * 0.055 - k * TAU / 6 + z + (s > 0 ? 1.9 : 0)) + 0.2 * (noise(h * 0.05 - k * 0.9 + z, s * 4, 4) - 0.5)), d = abs(x) / max(1, e); if (d > 1) return 0; const strand = noise(x * 0.085 + z + sin(h * 0.03 - k * TAU / 6 + z) * 0.9, h * 0.028 - k * 0.75, 15); if (t > 0.6 && strand < (t - 0.6) * 1.35) return 0; return (1 - d) * 0.62 + strand * 0.62 - 0.12 + (1 - t) * 0.16; }); pk.put(nm + k, I, W / 2, H + 6, 'pyre'); }
}

// ---------------------------------------------------------------- the floor and the air about him
function floors(pk) {
  // where a fist came down: the marble starred, three sizes of ruin
  [[34, 3], [48, 5], [64, 7]].forEach(([w, n], k) => { const I = new Img(w * 2 + 6, 20), cx = w + 3, cy = 6; const seg = (x0, y0, x1, y1, c) => { const m = max(abs(x1 - x0), abs(y1 - y0), 1); for (let i = 0; i <= m; i++) I.px(cx + round(lerp(x0, x1, i / m)), cy + round(lerp(y0, y1, i / m)), c); };
    for (let i = 0; i < n * 2; i++) { const s = i & 1 ? 1 : -1, l = w * (0.42 + 0.58 * hash(i, 5 + k)), y1 = -2 + hash(i, 7) * 11, m = 0.45 + hash(i, 9) * 0.2, my = y1 * m + (hash(i, 11) - 0.5) * 4; for (const [dy, c] of [[1, STONE[3]], [0, ASH[0]]]) { seg(0, dy, s * l * m, my + dy, c); seg(s * l * m, my + dy, s * l, y1 + dy, c); } }
    for (let y = -3; y <= 3; y++) for (let x = -12 - k * 3; x <= 12 + k * 3; x++) if (hypot(x / (12 + k * 3), y / 3.4) < 1 - hash(x, y) * 0.2) I.px(cx + x, cy + y, y < -1 ? ASH[0] : ASH[1]); pk.put('ruin' + k, I, cx, cy, 'floor'); });
  // dust off the marble: five, low and rolling, one way (the other is its mirror)
  for (let k = 0; k < 5; k++) { const t = k / 4, I = heat(60, 34, 14, 30, [...STONE.slice(1, 5)], (x, y) => { if (y > 0) return 0; let h = 0; for (let i = 0; i < 5; i++) { const cx = 4 + i * 7 * (0.7 + t * 0.8), r = (8.5 - i * 1.1) * (1 - t * 0.45) * (i === 4 && t < 0.3 ? 0.4 : 1), cy = -r * 0.5 - t * (3 + i * 1.5); const d = hypot(x - cx, (y - cy) * 1.1) / max(1, r); if (d < 1) h = max(h, (1 - d) * 0.5 + (cy - y) / r * 0.3 + 0.35); } if (t > 0.4 && noise(x * 0.2 + 3, y * 0.24 + k, 6) < (t - 0.3) * 0.85) return 0; return h; }, { ink: INK }); pk.put('dust' + k, I, 14, 30, 'floor'); }
  // his cup, out of his hand and empty: eight ways up as it goes over (the size it is in his hand); the eighth lies on its side
  for (let i = 0; i < 8; i++) { const a = i * PI / 4, F = cast(64, 64, 32, 32, goblet([0, 0, 0], [sin(a), -cos(a), 0.28], 0)); pk.put('cup' + i, F.img, F.ox, F.oy, 'chip'); }
  // a piece of his own battlements, fallen on its side before the dais: the man himself stands on it (its top is 32 up)
  { const L = [], b = (x, y, z, s, deg, n) => L.push({ name: 'b' + n, solids: [box([x, y, z], s, frameOf([0, 0, 0], deg, 0), 2)], mat: (q, m, v) => { const [d] = crack(q[0] * 0.8 + n * 9, q[1] + q[2] * 0.5, 17, 5 + n); return { ...stuff(STONE, { dv: 0.02 + n * 0.02 })(q, m, v), d: d < 0.7 ? -1 : 0 }; }, eps: 0.6 }); b(0, -16, 0, [30, 16, 16], 12, 0); b(-31, -8, 9, [11, 8, 9], 34, 1); b(33, -6, 12, [9, 6, 8], -22, 2); b(17, -5, 20, [7, 5, 6], 50, 3); const F = cast(110, 60, 55, 50, L, { floor: 1 }); pk.put('block', F.img, F.ox, F.oy, 'floor'); }
  // lumps of his floor: six
  for (let i = 0; i < 6; i++) { const fr = frameOf([0, 0, 0], 20 + i * 50, 15 + i * 37, [0, 0, 0], i * 41), s = 4 + hash(i, 3) * 4, F = cast(26, 26, 13, 13, [{ name: 'r', solids: [box([0, 0, 0], [s, s * 0.7, s * 0.8], fr, 0.6)], mat: stuff(STONE, { dv: -0.04 }), eps: 0.5 }]); pk.put('lump' + i, F.img, F.ox, F.oy, 'floor'); }
  // the shadow he keeps under him, four sizes: ruled, no blend
  [60, 110, 190, 300].forEach((w, k) => { const h = 5 + k * 1, I = new Img(w, h * 2 + 1); for (let y = -h; y <= h; y++) { const l = round(sqrt(max(0, 1 - (y / (h + 0.4)) ** 2)) * (w / 2 - 1)); for (let x = -l; x <= l; x++) if (abs(x) < l - 6 || ((x + y) & 1)) I.px((w >> 1) + x, h + y, ASH[0]); } pk.put('shade' + k, I, w >> 1, h, 'floor'); });
  // a tear of black glass, falling; three lengths of its shine
  for (let k = 0; k < 3; k++) { const I = new Img(17, 30); for (let y = -13; y <= 9; y++) { const t = (y + 13) / 22, r = t < 0.7 ? 5.4 * (t / 0.7) ** 1.3 : 5.4 * sqrt(max(0, 1 - ((t - 0.7) / 0.3) ** 2)); for (let x = -ceil(r); x <= ceil(r); x++) { if (abs(x) > r) continue; const s = x / max(1, r); I.px(8 + x, 16 + y, s < -0.4 && t > 0.3 + k * 0.1 ? GLASS[6] : s < 0.1 ? GLASS[4] : s > 0.6 ? VIO[1] : hypot(x - 1, (y - 2) * 0.7) < 1.5 ? WHITE : hypot(x - 1, (y - 2) * 0.7) < 3 ? VIO[3 + (k & 1)] : GLASS[2]); } } I.outline(INK); pk.put('tear' + k, I, 8, 16, 'tear'); }
}
// the words the last of him shouts: the blackletter in fire with its ink round it, a lick of flame off the top of every stroke
function words(pk) {
  for (const [n, s] of [['me', 'ME!'], ['mine', 'MINE!'], ['more', 'MORE!'], ['bow', 'BOW!']]) for (let k = 0; k < 3; k++) { const B = raster(s, 'display'), w = B[0].length, h = B.length, P = 5, I = new Img(w + P * 2, h + P * 2 + 5); let y0 = h, y1 = 0; B.forEach((r, j) => r.forEach((on) => { if (on) { y0 = min(y0, j); y1 = max(y1, j); } }));
    const on = (x, y) => y >= 0 && y < h && x >= 0 && x < w && B[y][x]; for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) { if (!on(x, y)) continue; const t = (y - y0) / max(1, y1 - y0); I.px(P + x, P + 5 + y, t < 0.3 ? FL[4] : t < 0.62 ? FL[3] : FL[2]); if (!on(x, y - 1)) { const L = round(noise(x * 0.5 + k * 5, y * 0.3, 3) * 6 - 1.6); for (let q = 1; q <= L; q++) if (I.get(P + x, P + 5 + y - q) === 0) I.px(P + x, P + 5 + y - q, q > L - 1 ? FL[1] : FL[2]); } }
    I.outline(INK); pk.put('w_' + n + k, I, (w >> 1) + P, (h >> 1) + P + 5, 'words'); }
}

// ---------------------------------------------------------------- the throne: black glass and gold, far too big for him. Seen from the front
function throne(pk) {
  const add = [], G = (name, solids, mat, ex = {}) => add.push({ name, solids, mat, eps: 0.6, ao: 0.6, ...ex }), T3 = frameOf([0, 0, 0], 0, 0), S = (x) => [1, -1].map(x).flat(), gold = stuff(GOLD, { sp: 0.3, w: 20 }), black = stuff(HORN, { sp: 0.24, w: 18 });
  const pane = (q, n, v) => { const x = abs(q[0]), y = -q[1], dia = abs(((x * 0.8 + y * 0.5) % 15) - 7.5), dib = abs(((x * 0.8 - y * 0.5 + 300) % 15) - 7.5); if (min(dia, dib) < 0.55) return { R: RED, v, i: 0, fix: 1 }; if (dia > 6.6 && dib > 6.6) return { R: GOLD, v, i: 3, fix: 1 }; return stuff(RED, { k: 0.86, dv: -0.05 })(q, n, v); };
  // the step, the seat, the arms
  G('step', [box([0, -5, 18], [58, 6, 30], T3, 1)], stuff(HORN, { dv: -0.06 })); G('stepg', [box([0, -11, 19], [59, 1.6, 31], T3, 0.6)], gold);
  G('base', [box([0, -28, 6], [42, 18, 24], T3, 1.5)], (q, n, v) => { const x = abs(q[0]); return x < 30 && abs(q[1] + 28) < 12 && n[2] > 0.7 ? (min(abs(x - 28), abs(abs(q[1] + 28) - 11)) < 1 ? { R: GOLD, v, i: 2, fix: 1 } : { R: HORN, v, i: 1, fix: 1 }) : black(q, n, v); });
  G('seat', [ell([0, -50, 14], [35, 8, 20], F3, 4), box([0, -46, 14], [35, 5, 20], T3, 2, 4)], stuff(RED, { sp: 0.1 }));
  G('back', [box([0, -100, -14], [36, 62, 5], T3, 1)], pane);
  G('posts', S((s) => [cone([40 * s, -30, -12], [40 * s, -150, -12], 7, 5.4), ell([40 * s, -92, -12], [8.4, 4, 8.4], F3)]), black); G('caps', S((s) => [ell([40 * s, -156, -12], [7, 7.4, 7], F3), cone([40 * s, -160, -12], [40 * s, -177, -12], 3.4, 0.4), ...[-60, -118, -146].map((y) => ell([40 * s, y, -12], [7.6, 2.4, 7.6], F3))]), gold);
  // the top rail: horns of glass and his points of gold, the stone in the middle
  G('rail', [box([0, -160, -12], [38, 6, 6], T3, 1.5), ell([0, -166, -10], [16, 13, 6], F3, 4)], black); G('points', [-30, -20, -10, 0, 10, 20, 30].map((x) => cone([x, -168 - (x ? 0 : 10), -10], [x * 1.12, -190 - (30 - abs(x)) * 0.62, -10], 3.2, 0.4)), gold);
  G('horns', S((s) => { const P = [[44, -150, -14], [60, -166, -14], [70, -188, -12], [68, -210, -8], [58, -224, -4]]; return P.slice(1).map((p, i) => cone([P[i][0] * s, P[i][1], P[i][2]], [p[0] * s, p[1], p[2]], 7 - i * 1.6, 5.4 - i * 1.6, 1)); }), glassy({ size: 13, lit: 0.12 }));
  G('stone', [ell([0, -166, -2], [6.6, 7.4, 4], F3)], glow(FL, (q) => (hypot(q[0] + 2, q[1] + 168) < 2.4 ? 4 : hypot(q[0], q[1] + 166) < 5 ? 3 : 2))); G('stoneg', [ell([0, -166, -5], [9.4, 10.4, 3], F3)], gold);
  // the arms, a fist of horn at the end of each
  G('arms', S((s) => [box([42 * s, -62, 10], [7, 5, 28], T3, 2), box([42 * s, -44, 30], [6, 16, 6], T3, 2)]), black); G('armg', S((s) => [box([42 * s, -68, 10], [8, 1.6, 29], T3, 0.6)]), gold); G('fists', S((s) => [ell([42 * s, -66, 40], [8, 7, 7], F3), ...[-4, 0, 4].map((x) => ell([(42 + x) * s, -63, 46], [2.4, 4.4, 2.4], F3, 1))]), glassy({ size: 7, lit: 0.1 }));
  const F = cast(190, 246, 95, 238, add, { floor: 1, tidy: 2, seam: 1.6 }); pk.put('throne', F.img, F.ox, F.oy, 'throne');
  // its ruin: the step and what is left of the seat, the back gone
  const low = add.filter((g) => /step|base|seat|posts|arms|armg/.test(g.name)).map((g) => ({ ...g, keep: (x, y, z) => y > -42 - noise(x * 0.12 + 3, z * 0.1, 5) * 34 })), R = cast(190, 110, 95, 102, low, { floor: 1, tidy: 2 }); pk.put('throne_ruin', R.img, R.ox, R.oy, 'throne');
  // and what flies off it: the stone's crest, a horn, a post, a slab of the back, an arm
  const bit = (n, names, box0, turn) => { const [x0, y0, x1, y1] = box0, rag = (t, s) => (noise(t * 0.16, s, 7) - 0.3) * 15, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, q = turned(add.filter((g) => names.includes(g.name)).map((g) => ({ ...g, keep: (x, y) => x >= x0 + max(0, rag(y, 1)) && x <= x1 - max(0, rag(y, 5)) && y >= y0 + max(0, rag(x, 9)) && y <= y1 - max(0, rag(x, 13)) })), turn, [cx, cy]), r = ceil(hypot(x1 - x0, y1 - y0) / 2) + 5, B = cast(r * 2, r * 2, round(r - cx), round(r - cy), q, { tidy: 1 }); pk.put(n, B.img, r, r - 4, 'throne'); };
  bit('tb0', ['rail', 'points', 'stone', 'stoneg'], [-20, -212, 20, -152], 34); bit('tb1', ['horns', 'caps'], [34, -228, 78, -148], 71); bit('tb2', ['posts', 'caps'], [30, -146, 50, -96], 78); bit('tb3', ['back'], [-34, -148, -2, -104], -52); bit('tb4', ['back'], [2, -120, 32, -70], 66); bit('tb5', ['arms', 'armg', 'fists'], [32, -78, 54, -40], -28);
}

export function kit(pk) { flames(pk); night(pk); bats(pk); glasses(pk); breath(pk); floors(pk); words(pk); throne(pk); }
void sin; void crack; void WHITE;
