// What goes with the Chain Duke and is not himself: the links and the barbed hook of his chain, the debtors' cages, the
// mantle once it is off him, and what the stones throw up. The chain and the cages are iron of the same casting as his
// harness: solids turned in space and lit afresh at every angle, never a turned picture.
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, rad, stage } from './_solid.mjs';
import { IRON, CUT_IRON, iron, plain, link } from './_duke.mjs';
const { ENV, PHOBOS, PHOBOS_B2 } = PAL, INK = OUTLINE, RED = PHOBOS.blood, GOLD = ENV.gold, FUR = PHOBOS_B2.fur, FL = ENV.flame, ST = ENV.stone, LK = [IRON[1], IRON[2], IRON[3], IRON[4], IRON[5], IRON[6]];
const { sin, cos, PI, round, hypot, atan2, abs, max, min } = Math;
// a thing built of solids, as one picture: groups [{ name, solids, mat }] about (OX, OY)
function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(1).seams(o.seam ?? 1.6), F = new Frame(W, H, OX, OY); Q.bake(F.img); if (o.after) o.after(F.img, Q); F.finish(); return F; }
const crumbs = (img, n) => { const { w, h, d } = img, seen = new Uint8Array(w * h); for (let k = 0; k < d.length; k++) { if (!d[k] || seen[k]) continue; const c = [k]; seen[k] = 1; for (let i = 0; i < c.length; i++) { const x = c[i] % w; for (const o of [x < w - 1 ? 1 : 0, x ? -1 : 0, w, -w]) { const j = c[i] + o; if (o && d[j] && !seen[j]) { seen[j] = 1; c.push(j); } } } if (c.length < n) for (const i of c) d[i] = 0; } return img; };

export function links(pk) { for (let i = 0; i < 16; i++) for (const face of [0, 1]) { const a = (i / 16) * PI, I = new Img(20, 20); link(I, 10, 10, [cos(a), sin(a)], !!face, LK, { l: face ? 5.2 : 4.6, r: 3.3 }); I.outline(INK); pk.put(`link${face}_${i}`, I, 10, 10, face ? 'link face' : 'link edge'); } }

// the hook: an eye, a thick shank, the bend drawn to a point and a barb filed back out of it
export function hooks(pk) {
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * PI * 2, u = [cos(a), sin(a), 0], n = [-sin(a), cos(a), 0], p = (s, t, z = 0) => [u[0] * s + n[0] * t, u[1] * s + n[1] * t, z], S = [], ring = [];
    for (let k = 0; k < 10; k++) { const t = (q) => p(-9 + cos((q / 10) * PI * 2) * 3.6, sin((q / 10) * PI * 2) * 3.6); ring.push(cone(t(k), t(k + 1), 1.5, 1.5, 0.4)); }
    const path = [[-6, 0, 2.3], [4, 0, 2.6]]; for (let k = 0; k <= 8; k++) { const q = (-90 + k * 27) * rad; path.push([5 + cos(q) * 7.4, 7.4 + sin(q) * 7.4, 2.7 - k * 0.2]); } path.push([-3.4, 5.4, 0.5]);
    for (let k = 0; k + 1 < path.length; k++) S.push(cone(p(path[k][0], path[k][1]), p(path[k + 1][0], path[k + 1][1]), path[k][2], path[k + 1][2], 0.8));
    S.push(cone(p(-0.6, 11, 0), p(4.4, 7.8, 0), 1.5, 0.5, 0.5));
    pk.put('hook' + i, cast(48, 48, 24, 24, [{ name: 'eye', solids: ring, mat: iron({ dv: 0.06, sp: 0.4 }) }, { name: 'hook', solids: S, mat: iron({ dv: 0.1, sp: 0.5 }) }]).img, 24, 24, 'hook');
  }
}

// a debtor's cage, hung by its ring (at the origin), leaning t degrees off plumb: eight bars from a crown to an iron pan,
// four hoops, a lock on its door
const hoopOf = (at, r, y, R, n = 14) => Array.from({ length: n }, (_, i) => { const q = (k) => at(cos((k / n) * PI * 2) * r, y, sin((k / n) * PI * 2) * r * 0.9); return cone(q(i), q(i + 1), R, R, 0.6); });
export function cageFrame(t) {
  const c = cos(t * rad), s = sin(t * rad), at = (x, y, z = 0) => [x * c - y * s, x * s + y * c, z], r = (y) => (y < 17 ? lerp(3, 15.5, sin(clamp((y - 6) / 11) * PI / 2)) : lerp(15.5, 14, (y - 17) / 40));
  const bars = [], back = []; for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2 + 0.35, z = sin(a), q = (y) => at(cos(a) * r(y), y, z * r(y) * 0.9), L = z < -0.05 ? back : bars; let y0 = 6; for (const y1 of [9, 13, 17, 36, 56]) { L.push(cone(q(y0), q(y1), 1.5, 1.5, 0.3)); y0 = y1; } }
  const fr = { F: [c, s, 0], U: [s, -c, 0], N: [0, 0, 1] };
  return cast(150, 150, 75, 75, [
    { name: 'back', solids: back, mat: iron({ dv: -0.3, sp: 0.1 }) }, { name: 'pan', solids: [ell(at(0, 56.5), [15.6, 3.2, 14], fr, 0)], mat: iron({ dv: -0.02 }) },
    { name: 'bars', solids: bars, mat: iron({ dv: 0.06, sp: 0.34 }) }, { name: 'h0', solids: hoopOf(at, 15.6, 17, 1.5), mat: iron({ dv: 0.08, sp: 0.3 }) }, { name: 'h1', solids: hoopOf(at, 14.9, 36, 1.4), mat: iron({ dv: 0.04, sp: 0.3 }) }, { name: 'h2', solids: hoopOf(at, 14.2, 55, 1.7), mat: iron({ dv: 0.08, sp: 0.3 }) },
    { name: 'crown', solids: [ell(at(0, 7), [4.4, 3.4, 4.4], fr, 0)], mat: iron({ dv: 0.05 }) }, { name: 'ring', solids: Array.from({ length: 10 }, (_, i) => { const q = (k) => at(cos((k / 10) * PI * 2) * 3.6, sin((k / 10) * PI * 2) * 3.6, 2); return cone(q(i), q(i + 1), 1.4, 1.4, 0.4); }), mat: iron({ dv: 0.1, sp: 0.4 }) },
    { name: 'lock', solids: [box(at(3.5, 37, 15), [3.6, 3.8, 1.8], fr, 0.8)], mat: plain(GOLD, [0.16, 0.36, 0.58, 0.8, 0.96]) },
  ], { after: (L) => { const q = at(3.5, 37), X = round(75 + q[0]), Y = round(75 + q[1]); L.rect(X - 1, Y - 1, 2, 3, INK); L.px(X - 3, Y - 3, GOLD[5]); L.px(X - 2, Y - 3, GOLD[5]); } });
}
// burst on the stones: the pan flat, its bars sprung outward, the crown rolled off beside it
function cageBroken() {
  const at = (x, y, z = 0) => [x, y, z], bars = [], back = []; for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2 + 0.2, x = cos(a), z = sin(a), h = 17 + hash(i, 4) * 15, o = 6 + hash(i, 9) * 13, L = z < 0 ? back : bars, m = [x * (15 + o * 0.3) - 5, -4 - h * 0.6, z * 13]; L.push(cone([x * 14 - 5, -4, z * 12], m, 1.6, 1.5, 0.3), cone(m, [x * (15 + o) - 5 + (hash(i, 2) - 0.5) * 6, -4 - h, z * 14], 1.5, 1.2, 0.3)); }
  const fr = frameOf([0, 0, 0], 0, 0), q0 = (k, r, cx, cy, tl) => [cx + cos((k / 12) * PI * 2) * r, cy + sin((k / 12) * PI * 2) * r * tl, sin((k / 12) * PI * 2) * 8], hoop = (r, cx, cy, tl) => Array.from({ length: 12 }, (_, i) => cone(q0(i, r, cx, cy, tl), q0(i + 1, r, cx, cy, tl), 1.5, 1.5, 0.5));
  return cast(110, 60, 52, 54, [{ name: 'back', solids: back, mat: iron({ dv: -0.28, sp: 0.1 }) }, { name: 'pan', solids: [ell(at(-5, -3), [17, 3, 14], fr, 0)], mat: iron({}) }, { name: 'bars', solids: bars, mat: iron({ dv: 0.05, sp: 0.34 }) }, { name: 'h1', solids: hoop(12, 25, -9, 0.62).map((c) => c), mat: iron({ dv: 0.06, sp: 0.3 }) }, { name: 'h2', solids: hoop(16, -6, -11, 0.34), mat: iron({ dv: 0.02, sp: 0.3 }) }], { after: (L) => { for (let x = 0; x < L.w; x++) for (let y = 54; y < L.h; y++) L.d[y * L.w + x] = 0; } });
}
export function cages(pk) { for (let i = 0; i < 9; i++) { const F = cageFrame(-60 + i * 15); pk.put('cage' + i, F.img, F.ox, F.oy, 'cage'); } [-75, -90, -120, -150, -180].forEach((t, i) => { const F = cageFrame(t); pk.put('cage' + (9 + i), F.img, F.ox, F.oy, 'cage'); }); const B = cageBroken(); pk.put('cage_broken', B.img, B.ox, B.oy, 'cage'); }

// ---------------------------------------------------------------- the mantle off him: folds from a collar to a hem, as it flies
// (three pictures) and as it lies
function cloth(W, H, OX, OY, tops, hems, o = {}) {
  const O = [], n = tops.length; for (let i = 0; i < n; i++) { const z = i & 1, a = tops[i], b = hems[i], m = [lerp(a[0], b[0], 0.5) + (o.sag || [0, 0])[0], lerp(a[1], b[1], 0.5) + (o.sag || [0, 0])[1], (a[2] + b[2]) / 2 + (z ? 3 : 0)]; const g = o.r ?? 1; O.push(cone(a, m, 5 * g, (z ? 7 : 5.6) * g, 6)); const e = cone(m, b, (z ? 7 : 5.6) * g, (z ? 7.6 : 5.6) * g, 6); e.hem = b; e.up = V.unit(V.sub(m, b)); O.push(e); }
  const fur = [], lo = []; for (let i = 0; i + 1 < n; i++) fur.push(cone(tops[i], tops[i + 1], 6.4, 6.4, 3)); for (let i = 0; i < n * 3; i++) { const t = (i + 0.3) / (n * 3) * (n - 1), k = min(n - 2, Math.floor(t)), p = V.add(V.mix(tops[k], tops[k + 1], t - k), [0, 0, 6]), d = V.unit(V.sub(hems[k], tops[k])), j = (hash(i, 3) - 0.5) * 9, up = i % 3 === 0 ? -9 - hash(i, 5) * 4 : 12 + hash(i, 5) * 5; lo.push(cone(V.add(p, [0, 0, 3]), V.add(V.add(p, d, up), [-d[1], d[0], 0.4], j), 3.8, 0.5, 0)); }
  const near = (q) => { let b = 1e9, w = null; for (const c of O) if (c.hem) { const e = V.dot(V.sub(q, c.hem), c.up), s = V.len(V.sub(V.sub(q, c.hem), V.mul(c.up, e))); if (s < b) { b = s; w = e; } } return w; };
  return cast(W, H, OX, OY, [{ name: 'mantle', solids: O, ao: 0.6, soft: 1, mat: (q, nn, v) => { const e = near(q) + (o.floor ? 6.4 : 4); if (e < 3.2) return { R: GOLD, v: v * 0.95, cuts: [0.2, 0.42, 0.68, 0.9, 1.2], fix: 1 }; if (e < 4.3) return { R: RED, v, i: 0, fix: 1 }; if (e < 6) return { R: GOLD, v: v * 0.9 - 0.1, cuts: [0.24, 0.5, 0.8, 1.2, 1.3], fix: 1 }; return { R: RED, v: v * 1.05, cuts: [0.16, 0.36, 0.6, 0.83, 0.97] }; } },
    { name: 'fur', solids: fur, mat: plain(FUR, [0.12, 0.3, 0.5, 0.68, 0.84, 0.95], -0.1), ao: 0.5 }, { name: 'locks', solids: lo, mat: plain(FUR, [0.12, 0.3, 0.5, 0.68, 0.84, 0.95], 0.06), eps: 0.5, selfSeam: 1.2, ao: 0.6 }], { after: (L) => { if (o.floor) for (let y = OY + 1; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0; } });
}
export function mantles(pk) {
  const N = 13, T = (f) => Array.from({ length: N }, (_, i) => f(i / (N - 1), i));
  const sets = [
    [T((t) => [lerp(-22, 26, t), -34 + sin(t * PI) * -8, sin(t * PI) * 10]), T((t, i) => [lerp(-60, 42, t), 38 - sin(t * PI) * 12 - sin(t * 9) * 4 + (i & 1) * 3, 0]), [-6, -4]],
    [T((t) => [lerp(-4, 34, t), lerp(-34, 6, t), sin(t * PI) * 10]), T((t, i) => [lerp(-60, 14, t) - sin(t * PI) * 10, lerp(-4, 50, t) - sin(t * 8) * 4 + (i & 1) * 3, 0]), [2, -10]],
    [T((t) => [lerp(-8, 34, t), lerp(24, 34, t), 4]), T((t, i) => [lerp(-58, 40, t), lerp(-22, -30, t) - sin(t * 7) * 6 + (i & 1) * 3, 0]), [-8, 6]],
  ];
  sets.forEach(([a, b, sag], k) => { const F = cloth(180, 150, 90, 75, a, b, { sag, r: 1.12 }); pk.put('mantle_fly' + k, crumbs(F.img, 10), F.ox, F.oy, 'mantle'); });
  // its hem on the stones and the rest still coming down over it
  { const F = cloth(180, 150, 90, 75, T((t) => [lerp(-20, 44, t), lerp(-40, -20, t) + sin(t * 9) * 3, 2]), T((t, i) => [lerp(-62, 40, t) - (i & 1) * 2, -6 - (i & 1) * 2, 8]), [-7, -10], { r: 1.12 }), D = F.img.d; for (let y = 76; y < 150; y++) for (let x = 0; x < 180; x++) D[y * 180 + x] = 0; pk.put('mantle_heap', crumbs(F.img, 10), F.ox, F.oy, 'mantle'); }
  // where it came down: flat on the stones, four long folds one behind another, the hem turned under at one end and the
  // wolf lying at the other
  const folds = [], RX = [0.14, 0.34, 0.6, 0.86, 1.05], fold = (n, pts, r, dv, hem) => { const O = []; for (let i = 0; i + 1 < pts.length; i++) O.push(cone(pts[i], pts[i + 1], r[i], r[i + 1], 1.5)); folds.push({ name: 'fold' + n, solids: O, ao: 0.6, mat: (q, nn, v) => { const e = hem ? hem(q) : 9; return e < 2 ? { R: GOLD, v: v * 0.9 - 0.04, cuts: [0.24, 0.5, 0.8, 1.1, 1.3], fix: 1 } : e < 3 ? { R: RED, v, i: 0, fix: 1 } : { R: RED, v: v * 0.9 - 0.15 + dv, cuts: RX }; } }); };
  // (the far ones first: they stand higher, each with its own rise and fall)
  fold(0, [[-34, -4, -10], [-18, -13, -9], [2, -8, -10], [20, -14.5, -9], [42, -8, -8]], [2.4, 3.2, 3.6, 3, 3.4], -0.06);
  fold(1, [[-56, -3, -3], [-38, -9.5, -2], [-14, -6, -3], [8, -11, -2], [34, -6.5, -2], [48, -6, 0]], [2.2, 3.4, 3.8, 3.4, 3.6, 3.4], 0);
  fold(2, [[-68, -2.4, 4], [-50, -5.6, 5], [-26, -3.4, 4], [-2, -7.2, 5], [22, -3.8, 5], [44, -5.4, 5]], [2, 3.2, 3.2, 3.8, 3.4, 3.2], 0.04, (q) => q[0] + 64);
  fold(3, [[-60, -1.6, 12], [-36, -2.6, 13], [-10, -2.2, 12], [14, -3.4, 12], [36, -2.6, 11]], [1.8, 2.8, 2.2, 3, 2.4], 0.05, (q) => -q[1] - 0.2 + (q[0] > -6 ? 9 : 0));
  const pelt = [], lock = []; for (let i = 0; i < 5; i++) pelt.push(cone([44 + i * 5, -5.4 + (i === 0 || i === 4 ? 1.4 : 0), 6], [49 + i * 5, -5.4 + (i > 2 ? 1.4 : 0), 6], 4.4, 4.4, 2));
  for (let i = 0; i < 22; i++) { const x = 42 + (i % 11) * 2.7, up = i > 10; lock.push(cone([x, up ? -7 : -4.4, 9], [x - 4 - hash(i, 2) * 3, up ? -10.6 - hash(i, 9) * 2 : -1.6, 11], 2.5, 0.5, 0)); }
  const L = cast(180, 40, 90, 32, [...folds,
    { name: 'pelt', solids: pelt, mat: plain(FUR, [0.12, 0.3, 0.5, 0.68, 0.84, 0.95], -0.12), ao: 0.5 }, { name: 'locks', solids: lock, mat: plain(FUR, [0.12, 0.3, 0.5, 0.68, 0.84, 0.95], 0.02), eps: 0.5, selfSeam: 1.2, ao: 0.6 }], { after: (L) => { for (let y = 33; y < 40; y++) for (let x = 0; x < 180; x++) L.d[y * 180 + x] = 0; } });
  pk.put('mantle_lie', crumbs(L.img, 10), L.ox, L.oy, 'mantle');
}

// ---------------------------------------------------------------- off the stones: sparks, dust; the burn of his eyes
export function bits(pk) {
  for (let k = 0; k < 3; k++) { const I = new Img(40, 26); [[-2.75, 13], [-2.2, 9], [-1.62, 15], [-1.1, 10], [-0.52, 14]].forEach(([a, l], j) => { const r0 = 3 + k * 4 + (j & 1) * 2, r1 = r0 + (l * [0.7, 0.55, 0.3][k]); for (let r = r0; r <= r1; r += 0.5) { const w = r < r0 + (r1 - r0) * 0.5 ? 1 : 2; I.rect(round(20 + cos(a) * r), round(23 + sin(a) * r * 0.9 + k * k * 0.8), w, w, FL[r > r1 - 2.4 ? 5 - k : 3 - (k > 1 ? 1 : 0)]); } }); pk.put('spark' + k, I, 20, 24, 'fx'); }
  // dust: five puffs of three hard tones, rolling out and thinning from beneath
  for (let k = 0; k < 4; k++) { const I = new Img(80, 44), P = [[0, 7, 9], [-9, 5, 7], [9, 5, 7], [-17, 3, 5], [17, 3, 5]]; for (const [x0, h, r0] of P) { const x = 40 + x0 * (1 + k * 0.34), y = 40 - h - k * 2.6, r = r0 * [0.8, 1, 0.92, 0.66][k], q = k > 1 ? (k - 1) * 0.34 : 0; for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) { const d = hypot(i, j * 1.2) / r; if (d > 1 || (q && hypot(i + r * 0.2, (j - r * q * 1.3) * 1.2) / r < q * 1.6)) continue; const v = (i * LIGHT[0] + j * LIGHT[1]) / r; I.px(round(x + i), round(y + j), ST[v > 0.42 ? 5 : v > -0.1 ? 4 : 3]); } } for (let y = 41; y < 44; y++) for (let x = 0; x < 80; x++) I.px(x, y, 0); pk.put('dust' + k, crumbs(I, 5), 40, 40, 'fx'); }
  // his eye in his rage (at the coal itself, facing east): a tongue of fire drawn back over the temple
  const E0 = [['....aa.......', '..aabba......', '...abbcba....', '....abccdcb..', '......bcdeed.', '........bcc..'], ['.a...........', '..aab........', '...abbcb.....', '..aabccddcb..', '.....bbcdeed.', '........bbc..']], G = { a: FL[1], b: FL[2], c: FL[3], d: FL[4], e: FL[5] };
  E0.forEach((R, k) => { const I = new Img(13, 6); R.forEach((r, y) => [...r].forEach((c, x) => { if (G[c]) I.px(x, y, typeof G[c] === 'number' ? G[c] : C(G[c])); })); pk.put('eyes' + k, I, 10, 4, 'fx'); });
}
void V; void max; void abs; void atan2; void CUT_IRON;
