// The Cinder Quarter's common folk (Burnt Walker, Ash-risen, Pitch-thrower): what they share. They stand on the city's thieves' bones
// and tools (../thieves/_thieves.mjs, theirs, not edited here) and add what the fire has done:
//   char(L, K, S, core, o)   a burnt form: the mask K in plates about the seeds S (frame px), its cracks lit from the core
//                            and dying outward, the moon's grey on the plates' faces and the fire's own light on those turned to it
//   limb(L, a, b, prof)      a limb's mask;  along(a, b, list) seeds down a limb [[px down it, px across], ...]
//   tongue(L, q, i)          one hand-drawn tongue of flame, its foot at q
import { PAL, LIGHT, INK, Img, R, clamp, lerp, add, sub, dir, len, at, down, tube, shape, frameAt, mk, grid } from '../thieves/_thieves.mjs';
export * from '../thieves/_thieves.mjs';
const { ENV, PHOBOS: PH, FOES_DEAD: FD } = PAL;
export const FLAME = ENV.flame, FIRE = ENV.firestone, RED = PH.blood, RUST = PH.ember;
// charcoal: black in the joints, a cold grey bloom where the moon finds it
export const COAL = [PH.char[0], PH.char[1], PH.ash[1], PH.ash[2], PH.ash[3], PH.ash[4], PH.ash[5]];
// ash: the pale crust of a man
export const ASH = [PH.ash[0], PAL.FOLK.skinP[0], PAL.FOLK.skinP[1], PAL.FOLK.skinP[2], PAL.FOLK.skinP[3], PAL.FOLK.skinP[4], PAL.ZOMBIE.fleshB[4]];

export const limbMask = (L, a, b, prof, c0 = 1.6, c1 = 1.6) => { const K = new Img(L.w, L.h); tube(K, a, b, prof, [0xffffffff], 0, { cap0: c0, cap1: c1 }); return K; };
export const along = (a, b, list) => { const d = sub(b, a), n = len(d) || 1, u = [d[0] / n, d[1] / n], w = [u[1], -u[0]]; return list.map(([p, t]) => [a[0] + u[0] * p + w[0] * t, a[1] + u[1] * p + w[1] * t]); };
// core: { q: frame px, r: how far its light goes, k: how hard it burns (1) }; o: { far: steps into shadow, bias, bev, heat: a floor
// under the cracks' heat, cut: half the width of a crack (0.55), warm: how much of the fire's light it takes (1) }
export function char(L, K, S, core, o = {}) {
  const b = K.bounds(); if (!b) return; const bev = o.bev ?? 3.2, far = o.far || 0, cut = o.cut ?? 0.56, W = L.w, id = (x, y) => y * W + x, D = new Map();
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { if (!K.a(x, y)) continue; let d = 6; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (!K.a(x + i, y + j)) d = Math.min(d, Math.hypot(i, j)); D.set(id(x, y), d); }
  const G = (x, y) => D.get(id(x, y)) ?? 0, face = (x, y) => { let gx = 0, gy = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const v = G(x + i, y + j); gx -= i * v; gy -= j * v; } const l = Math.hypot(gx, gy) || 1, k = 1 - clamp((G(x, y) - 0.5) / bev), s = Math.sqrt(k); return [(gx / l) * s, (gy / l) * s, Math.sqrt(Math.max(0, 1 - k))]; };
  const moon = (n) => n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2];
  const tone = new Map(); S.forEach((s, i) => { let best = null, bd = 1e9; for (const k of D.keys()) { const x = k % W, y = (k / W) | 0, d = Math.hypot(x + 0.5 - s[0], y + 0.5 - s[1]); if (d < bd) { bd = d; best = [x, y]; } } tone.set(i, best ? moon(face(...best)) : 0); });
  for (const k of D.keys()) {
    const x = k % W, y = (k / W) | 0, X = x + 0.5, Y = y + 0.5; let i0 = -1, d0 = 1e9, i1 = -1, d1 = 1e9;
    S.forEach((s, i) => { const d = Math.hypot(X - s[0], Y - s[1]) * (s[2] || 1); if (d < d0) { d1 = d0; i1 = i0; d0 = d; i0 = i; } else if (d < d1) { d1 = d; i1 = i; } });
    const dc = Math.hypot(X - core.q[0], Y - core.q[1]), h = clamp((1 - dc / core.r) * (core.k ?? 1)), n = face(x, y), sp = i1 < 0 ? 9 : Math.hypot(S[i0][0] - S[i1][0], S[i0][1] - S[i1][1]), e = i1 < 0 ? 9 : (d1 * d1 - d0 * d0) / (2 * sp);
    const heat = Math.max(h, o.heat || 0), seam = e < cut;
    if (seam) { L.px(x, y, heat > 0.8 ? FLAME[4] : heat > 0.6 ? FLAME[3] : heat > 0.36 ? FLAME[2] : heat > 0.18 ? FLAME[1] : heat > 0.04 ? FLAME[0] : COAL[Math.max(0, 1 - far)]); continue; }
    // the fire's light: on what is turned to it, and round every hot seam
    const to = [(core.q[0] - X) / (dc || 1), (core.q[1] - Y) / (dc || 1)], f = (clamp(n[0] * to[0] + n[1] * to[1]) * 1.15 + n[2] * 0.12) * h * (o.warm ?? 1) + (e < cut + 1 && heat > 0.5 ? 0.12 : 0);
    if (f > 0.2) { L.px(x, y, FIRE[f > 0.62 ? 6 : f > 0.46 ? 5 : f > 0.32 ? 4 : 3]); continue; }
    const m = moon(n) * 0.5 + tone.get(i0) * 0.5 + (o.bias || 0), up = i1 >= 0 && S[i1][1] < S[i0][1] - 1 && e < cut + 1 ? 1 : 0; L.px(x, y, at(COAL, (m < 0.12 ? 1 : m < 0.42 ? 2 : m < 0.66 ? 3 : m < 0.86 ? 4 : 5) + up - far));
  }
}
const TG = { 0: FLAME[0], 1: FLAME[1], 2: FLAME[2], 3: FLAME[3], 4: FLAME[4], 5: FLAME[5] };
// piv: its foot
export const TONGUES = [
  mk(`
    ...1.....
    ..11.....
    ..12.....
    .122...1.
    .1221.11.
    112321121
    123332221
    123443321
    .1244432.
    .1344431.
    ..23432..`, TG, [4, 10]),
  mk(`
    .....1...
    ....11...
    ....21...
    .1.121...
    .1.1221..
    .1123221.
    .1233321.
    12344332.
    12344431.
    .134443..
    ..2343...`, TG, [4, 10]),
  mk(`
    ..1....
    ..11...
    .121.1.
    .122.1.
    1123211
    1234321
    1344331
    .24432.
    ..343..`, TG, [3, 8]),
  mk(`
    ...1.
    ..11.
    .121.
    .1221
    12321
    13431
    .343.`, TG, [2, 6]),
];
export const tongue = (L, q, i, flip) => { const g = TONGUES[i]; L.blit(g.img, R(q[0]) - (flip ? g.img.w - 1 - g.piv[0] : g.piv[0]), R(q[1]) - g.piv[1], { flip }); };
// a line of stuff still alight: embers along pts (frame px), hottest in the middle of each length
export const smoulder = (L, pts, o = {}) => { let u = 0; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))); for (let j = 0; j < n; j++, u++) { const x = Math.floor(lerp(a[0], b[0], j / n)), y = Math.floor(lerp(a[1], b[1], j / n)), w = (u + (o.at || 0)) % (o.n || 7); L.px(x, y, FLAME[w < 1 ? 1 : w < 3 ? 2 : w < 5 ? 3 : 1]); } } };

// one long crack down a burnt limb: pts frame px, laid only on what is there; hottest nearest the core, out where its light gives out
export const crack = (L, pts, core, o = {}) => { for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))); for (let j = 0; j < n; j++) { const x = Math.floor(lerp(a[0], b[0], j / n)), y = Math.floor(lerp(a[1], b[1], j / n)); if (!L.a(x, y)) continue; const h = Math.max(o.heat || 0, (1 - Math.hypot(x - core.q[0], y - core.q[1]) / core.r) * (core.k ?? 1)); L.px(x, y, h > 0.62 ? FLAME[3] : h > 0.4 ? FLAME[2] : h > 0.2 ? FLAME[1] : h > 0.03 ? FLAME[0] : COAL[1]); } } };
// the light of a fire that is not his own on whatever of him is turned to it: q frame px, r its reach. The edge, and one px within it
export function firelight(st, q, r, k = 1) {
  const I = st.frame.img, src = Img.from(I), b = src.bounds(); if (!b) return; const A = (x, y) => src.a(x, y);
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { if (!A(x, y)) continue; const d = [q[0] - x, q[1] - y], l = Math.hypot(...d); if (l > r || l < 3) continue; const sx = Math.abs(d[0]) > l * 0.38 ? Math.sign(d[0]) : 0, sy = Math.abs(d[1]) > l * 0.38 ? Math.sign(d[1]) : 0, one = !A(x + sx, y + sy), two = !one && !A(x + 2 * sx, y + 2 * sy); if (!one && !two) continue; const c = src.get(x, y); if (FLAME.includes(c) || FIRE.slice(4).includes(c)) continue; const v = (1 - l / r) * k - (two ? 0.3 : 0); if (v < 0.12) continue; I.px(x, y, FIRE[v > 0.6 ? 6 : v > 0.38 ? 5 : v > 0.22 ? 4 : 3]); }
}
