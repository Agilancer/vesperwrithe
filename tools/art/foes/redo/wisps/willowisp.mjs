// The Will-o'-Wisp: a cold green marsh flame standing on nothing. A round bulb of fire, one long tongue that climbs off its
// back and curls over, two licks beside it, a spark that has come away; and in the bright of it a dark heart, with two pale
// eyes in the dark. The licks are springs run between the keys (whip): they rise by themselves, lag what carries them and
// stream out behind it. Every tone is a flame of its own inside the last one (ecto, dark to pale), hard-edged; no haze is
// painted: the light it throws is the engine's.
import { clip, stage, PAL, INK, dir, R } from '../_kit.mjs';
import { whip } from '../servants/_springs.mjs';
export const K = { w: 6, h: 14 };
const E = [...PAL.FOES_DEAD.ecto, PAL.FOES_DEAD.soul[5]], { hypot, min, max, sin, cos, PI, floor, ceil, sqrt } = Math, S = (t) => sin(t * 2 * PI);
const HP = { k: E[0], d: E[1], g: E[2], m: E[3], l: E[4], p: E[5], w: E[6], '.': 0 };
const mk = (piv, s) => { const r = s.split('\n').map((q) => q.trim()).filter(Boolean); return { r, piv }; };
// the heart: a small hollow burnt in the bright of it, lopsided, the fire eating it away from below on the near side; and in it
// two slits that slant down to the middle, the near one the longer. They are the flame's own pale green, and go white only
// when it swells and when it streaks
export const HEART = {
  open: mk([4, 3], `
    ..dkkd..
    dkkkkkkd
    kpkkkkpk
    kkppkpkk
    .dkkkkkd
    ...dkkd.`),
  half: mk([4, 3], `
    ..dkkd..
    dkkkkkkd
    kkkkkkkk
    kkmmkmmk
    .dkkkkkd
    ...dkkd.`),
  shut: mk([4, 3], `
    ........
    ..dkkkd.
    dkkkkkkd
    kkkkkkkk
    .dkkkkd.
    ........`),
  tiny: mk([2, 2], `
    .dkd.
    kpkpk
    dkkkd`),
  // drawn long, staring at the ground: the same slits
  long: mk([4, 6], `
    ...dkd..
    ..dkkkd.
    .dkkkkkd
    dkkkkkkk
    kpkkkkpk
    kkppkpkk
    .dkkkkkd
    ..dkkkd.
    ....dd..`),
  // blown bare: its eyes no longer level
  dizzy: mk([4, 3], `
    ..dkkd..
    dkkkkkkd
    kppkkkkk
    kkkkkppk
    .dkkkkkd
    ...dkkd.`),
  // dead: a black seed, its eyes shut
  seed: mk([4, 4], `
    ..dkkkd.
    .kkkkkkd
    kddkkddk
    dkkkkkkd
    ..dkkkd.`),
  glare: mk([5, 4], `
    ...dkkkd..
    .dkkkkkkd.
    dkkkkkkkkd
    kwwkkkkkwk
    kkwwkkkwwk
    dkkwkkwwkd
    .dkkkkkkkd
    ...dkkkkd.
    .....dd...`),
};
const smin = (a, b, k) => { const h = max(0, min(1, 0.5 + (0.5 * (b - a)) / k)); return b + (a - b) * h - k * h * (1 - h); };
// one flame: c its bulb (frame px), r its half-width, T: [{ p: [points], w: [half-width at each] }] the tongues that grow out of it
const LAYER = [[2, 0, 1, 0, 0], [3, 1.6, 0.9, 0.4, 0.8], [4, 3, 0.74, 0.8, 1.6], [5, 4.6, 0.5, 1.1, 2.2]];
export function flame(L, c, r, T, o = {}) {
  const tall = o.tall ?? 1.06, all = [c, ...T.flatMap((t) => t.p)], g = r + 4, x0 = floor(min(...all.map((q) => q[0])) - g), x1 = ceil(max(...all.map((q) => q[0])) + g), y0 = floor(min(...all.map((q) => q[1])) - g), y1 = ceil(max(...all.map((q) => q[1])) + g);
  for (const [tone, cut, reach, sx, sy] of o.layers || LAYER) {
    const TT = T.map((t) => { const n = (t.p.length - 1) * (tone === 2 ? 1 : reach * (t.reach ?? 1)); return { ...t, n }; });
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const px = x + 0.5 - sx, py = y + 0.5 - sy, dx = px - c[0], dy = (py - c[1]) / tall; let d = hypot(dx, dy) - (r - cut);
      for (const t of TT) {
        let b = 99; for (let i = 0; i < t.p.length - 1 && i < t.n; i++) {
          const a = t.p[i], q = t.p[i + 1], f1 = min(1, t.n - i), ux = (q[0] - a[0]) * f1, uy = (q[1] - a[1]) * f1, l2 = ux * ux + uy * uy || 1, u = max(0, min(1, ((px - a[0]) * ux + (py - a[1]) * uy) / l2)), s = (i + u * f1) / t.n, k = s * (t.w.length - 1), j = min(t.w.length - 2, floor(k)), w = t.w[j] + (t.w[j + 1] - t.w[j]) * (k - j);
          b = min(b, hypot(px - a[0] - ux * u, py - a[1] - uy * u) - max(0.35, w - cut * (t.thin ?? 0.42)));
        }
        d = smin(d, b, tone === 2 ? 2.6 : 1.8);
      }
      if (d < 0) L.px(x, y, E[tone]);
    }
  }
}
export const stampRows = (L, g, q) => g.r.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.' && HP[ch]) L.px(R(q[0]) - g.piv[0] + i, R(q[1]) - g.piv[1] + j, HP[ch]); }));
// a tongue's points: from a root by the bulb, each segment l px long
const grow = (root, angs, l, taper = 0.94) => { const q = [root]; let n = l; for (const a of angs) { const u = dir(a), z = q[q.length - 1]; q.push([z[0] + u[0] * n, z[1] + u[1] * n]); n *= taper; } return q; };
// ---- the springs of a clip: each tongue run through all its keys
const REST = { main: [156, 170, 188, 214, 246, 280], back: [214, 204, 186], front: [148, 164, 190] };
export function springs(roots, dur, o = {}) {
  const w = (ph, k) => (j, i) => sin((j / roots.length) * 2 * PI * (o.beats || 1) + ph - i * 1.1) * k * (o.wind ?? 1), out = {}, rest = { ...REST, ...o.rest };
  let n = 0; for (const [name, r] of Object.entries(rest)) { out[name] = whip(roots, dur, { rest: r, k: o.k ?? 0.1, g: -0.12, c: 0.24, l: o.l ?? 7, loop: o.loop, start: o.start, wind: w(n * 1.9, 0.045 + n * 0.012) }); n++; }
  return out;
}
// its bud: three petals of the flame lapped over one another, one from each side and one in front, their tips crossed over the
// top. Each lies on the last with a dark seam behind it and a lit edge along it; low in the front seam there is a line of light
const PETAL = [
  { q: [[-0.6, 8.8], [-4, 5], [-4.8, 0.4], [-2.2, -5.4], [1.8, -10], [5.4, -13.4]], w: [1.4, 3.6, 3.7, 2.8, 1.5, 0.4], t: 2 },
  { q: [[0.8, 8.8], [4.2, 5.2], [5, 1], [2.8, -4.4], [-1, -8.6], [-4.4, -11]], w: [1.4, 3.6, 3.7, 2.8, 1.5, 0.4], t: 2 },
  { q: [[0, 9.2], [-0.6, 5.6], [-1, 1.4], [-0.2, -3.6], [1.2, -8], [0.4, -12]], w: [1.2, 3.3, 3.5, 2.6, 1.4, 0.4], t: 3 }];
function budOf(L, c, b) {
  for (const [n, { q, w, t }] of PETAL.entries()) {
    const g = 1 + (b.br || 0) * 0.1, Q = q.map(([x, y], i) => [c[0] + x * g + (i === 5 ? (b.sway || 0) * (n ? 1 : -1) : 0), c[1] + y]), M = new Map(), d = (x, y) => { let m = 99; for (let i = 0; i < 5; i++) { const a = Q[i], z = Q[i + 1], ux = z[0] - a[0], uy = z[1] - a[1], u = max(0, min(1, ((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy))); m = min(m, hypot(x - a[0] - ux * u, y - a[1] - uy * u) - (w[i] + (w[i + 1] - w[i]) * u) * (1 + (b.br || 0) * 0.06)); } return m; };
    const lit = n === 1 ? 1 : -1;   // which side of it the light of the next one's seam falls on
    for (let y = floor(c[1] - 16); y <= c[1] + 13; y++) for (let x = floor(c[0] - 12); x <= c[0] + 12; x++) { const e = d(x + 0.5, y + 0.5); if (e >= 0) continue; const side = d(x + 0.5 + lit, y + 0.5) >= -0.9, under = d(x + 0.5 - lit * 1.4, y + 1.6) >= -0.6; M.set(x + ',' + y, [x, y, e > (y - c[1] < -6 ? -0.4 : -1) ? 0 : side ? 3 : under ? 1 : 2]); }
    for (const [x, y, k] of M.values()) { const h = (y - c[1] > [5, 4, 2][n] ? 1 : y - c[1] < -6 ? (n < 2 ? 1 : 0) : 0); L.px(x, y, k === 0 ? E[1] : E[max(1, min(5, t + h + (k === 3 ? 2 : k === 2 ? 0 : -1)))]); }
  }
  const x = R(c[0]) + 2, y = R(c[1]) + 1; for (let i = 0; i < 6; i++) { const X = x + (i > 3 ? -1 : 0); L.px(X, y + i, i === 0 || i === 5 ? E[5] : E[6]); if (b.slit > 1) { L.px(X - 1, y + i, E[5]); L.px(X + 1, y + i, i === 0 || i === 5 ? E[4] : E[6]); } }
}
// the last of it on the ground, guttering out: it burns flat
const LAST = [mk([8, 6], `
    ....g...........
    ...gm...........
    ...gmmg.....g...
    .ggmllmmgggmmgg.
    ggmlllldkkkkdlmg
    gmmlppllllllpllm`), mk([7, 5], `
    .....g........
    .....mm.......
    ....gmlm......
    .gggmlldkdmgg.
    ggmmllpplllmmg`), mk([6, 3], `
    ...dddd.....
    .ddggmggdd..
    ddggmllpmggd`)];
const DIM = [[1, 0, 1, 0, 0], [2, 1.4, 0.9, 0.4, 0.7], [3, 2.8, 0.7, 0.8, 1.4], [4, 4.6, 0.46, 1.1, 2]];
// p: { c [x, y] the bulb, r, sp the tongues' angles, len (how long the licks stand), heart, hx, hy, fleck [[x, y, size]],
//      roots { main, back, front } where they leave the bulb, w { ... } how thick, bud 0 | 1 (shut), sq (the bud pressed), layers, tall }
export function draw(L, P, p) {
  const c = P(p.c), r = p.r ?? 8.2, len = p.len ?? 1, ln = p.ln || [1, 1, 1], q = r / 8.6, A = (x, y) => [c[0] + x * q, c[1] + y * q], sp = p.sp, at0 = p.roots || {}, W = p.w || {};
  if (p.bud) budOf(L, [c[0], c[1] - 0.4], p.bud);
  else if (p.last !== undefined) stampRows(L, LAST[p.last], [c[0], c[1]]);
  else {
    const T = [
      { p: grow(A(...(at0.main || [-1.5, -3])), sp.main, 4.3 * len * q * ln[0]), w: W.main || [5.6 * q, 4.6 * q, 3.4 * q, 2.6 * min(1, q + 0.2), 2 * min(1, q + 0.2), 1.3, 0.5], thin: 0.5 },
      { p: grow(A(...(at0.back || [-5, 0])), sp.back, 3.9 * len * q * ln[1]), w: W.back || [3.6 * q, 2.6 * q, 1.5, 0.4], thin: 0.5, reach: 0.8 },
      { p: grow(A(...(at0.front || [4.4, -2])), sp.front, 3.7 * len * q * ln[2]), w: W.front || [3.8 * q, 2.7 * q, 1.5, 0.4], thin: 0.5, reach: 0.85 },
      ...(p.more || []).map((m) => ({ p: grow(A(...m.at), m.angs, m.l * len * q), w: m.w, thin: 0.5, reach: m.reach ?? 0.8 })),
    ];
    flame(L, c, r, T, { layers: p.layers, tall: p.tall });
    if (p.heart !== null) stampRows(L, HEART[p.heart || 'open'], [c[0] + (p.hx ?? 1), c[1] + (p.hy ?? 1)]);
  }
  for (const [x, y, k = 1] of p.fleck || []) { const a = [c[0] + x, c[1] + y], X = R(a[0]), Y = R(a[1]); if (k === 1) { L.rect(X, Y, 2, 2, E[4]); L.px(X, Y - 1, E[4]); } else if (k === 2) { L.rect(X, Y, 2, 3, E[4]); L.px(X + 1, Y - 1, E[4]); L.rect(X, Y + 1, 2, 1, E[5]); L.px(X, Y + 3, E[3]); } else L.rect(X, Y, 2, 1, E[3]); }
}
// fire on the ground stands on it flat: nothing of it, and no ink, below the floor's line
const floored = (F) => { for (let y = max(0, F.oy); y < F.img.h; y++) for (let x = 0; x < F.img.w; x++) F.img.d[y * F.img.w + x] = 0; };
export function paint(st, f, p) { st.part((L) => draw(L, st.P, p)); const d = done(st, p.body || [-9, -25, 18, 23]); if (p.floor) floored(st.frame); return d; }
// the outline is the flame's own deepest green, ink only where it turns under
export function done(st, body) {
  const F = st.frame; F.finish({ color: E[0] });
  return { F, boxes: st.boxes, tip: [0, -10], body, anch: undefined, fl: undefined };
}
export const rootsOf = (keys) => keys.map((k) => ({ p: k.c, a: k.lean || 0 }));
const N = 8, FL = (j, n, at = [-9, -12]) => { const t = ((j + 0.5) / n + 0.3) % 1; return t < 0.8 ? [[at[0] - S(t * 0.5) * 3, at[1] - t * 9, t < 0.35 ? 2 : t < 0.6 ? 1 : 3]] : []; };
// a clip: its keys { d, c, ... }, the springs of its tongues run through them
const cl = (keys, o = {}, more = {}) => { const s = springs(rootsOf(keys), keys.map((k) => k.d), o); return { ...more, loop: o.loop, keys: keys.map((k, j) => ({ dur: k.d, p: { ...k, sp: { ...pick(s, j), ...k.spo } } })) }; };
const loopN = (n, d, fn) => Array.from({ length: n }, (_, j) => ({ d, c: [0, -11], ...fn(j / n, j) }));
// streaking the way `a` (rig degrees: 90 straight on, 0 down): everything of it streams out behind
export const ANG = [118, 90, 66, 42, 14];
const comet = (a) => { const u = dir(a), b = [-u[0], -u[1]], m = [-b[1], b[0]], at = (s, t) => [b[0] * s + m[0] * t, b[1] * s + m[1] * t], z = a + 180;
  return cl(loopN(4, 3, (t, j) => ({ c: [0, -11 + (j & 1 ? 0.6 : 0)], r: 7.8, len: 1.12, heart: 'glare', hx: u[0] * 1.6 + 0.4, hy: 1.6 + u[1] * 1.4, roots: { main: at(3, 0), back: at(2.4, 4.6), front: at(2.4, -4.6) }, w: { main: [6, 5.4, 4.4, 3.4, 2.4, 1.5, 0.5], back: [3.2, 2.6, 1.5, 0.4], front: [3.2, 2.6, 1.5, 0.4] }, fleck: [[b[0] * (24 + 3 * j) + m[0] * (j & 1 ? 3 : -4), b[1] * (24 + 3 * j) + m[1] * (j & 1 ? 3 : -4), j % 3 + 1]] })),
    { loop: true, rest: { main: [z, z + 4, z - 4, z + 3, z - 3, z], back: [z + 14, z + 4, z - 4], front: [z - 14, z - 4, z + 4] }, k: 0.2, wind: 1.7 }); };
export function table() {
  const D = (a) => a, drift = { main: [184, 200, 220, 240, 256, 268], back: [240, 230, 214], front: [172, 190, 210] }, up = { main: [180, 181, 179, 181, 179, 180], back: [184, 180, 178], front: [176, 180, 182] };
  const out = {
    idle: cl(loopN(N, 6, (t, j) => ({ c: [0, -11 + S(t) * 1.4], heart: j === 6 ? 'half' : 'open', fleck: FL(j, N) })), { loop: true }),
    move: cl(loopN(N, 4, (t, j) => ({ c: [0, -11 + S(t) * 1.2], fleck: FL(j, N, [-14, -8]), hx: 1.6 })), { loop: true, rest: drift, wind: 1.2 }),
    // it swells and draws back, its licks on end, and glares
    attack: cl([{ d: 6, c: [0, -11] }, { d: 6, c: [-1.6, -12], r: 9 }, { d: 6, c: [-3, -13], r: 10 }, { d: 6, c: [-3.4, -13.6], r: 10.4 }, { d: 4, c: [-3, -13], r: 10 }].map((k, j) => ({ ...k, len: j ? 0.92 : 1, heart: j ? 'glare' : 'open', hy: j ? 2 : 1, more: j > 1 ? [{ at: [-8, 3], angs: [236 + (j & 1) * 6, 218], l: 3.6, w: [3, 1.8, 0.4] }, { at: [8, 2], angs: [124 - (j & 1) * 6, 146], l: 3.4, w: [3, 1.8, 0.4] }] : [] })), { rest: { main: [176, 182, 194, 214, 240, 262], back: [226, 214, 200], front: [140, 152, 168] }, wind: 1.6, beats: 2 }),
    // it gutters: sucked in upon its heart until only an ember of it is left
    out: cl([{ d: 3, c: [0.6, -11], r: 7.4, len: 1, heart: 'shut', hx: 1.6, spo: { main: [222, 226, 230, 236, 230, 238], back: [244, 236, 228], front: [206, 214, 222] }, roots: { main: [-2.4, -2.4], back: [-4.4, 1.6], front: [1.4, -4] } }, { d: 3, c: [0, -10.4], r: 5.4, len: 0.8, heart: 'tiny', hx: 0.6, hy: 0.6 }, { d: 3, c: [0, -10], r: 3.6, len: 0.9, heart: null }, { d: 3, c: [0, -9.6], r: 2.2, len: 0.8, heart: null, fleck: [[-3, -8, 3], [3, -10, 3]] }], { rest: up }),
    // ... and where that ember was seen, it comes up again: the eyes first, then the fire
    back: cl([{ d: 3, r: 2.6, heart: null, len: 0.8 }, { d: 3, r: 3.6, heart: null, len: 0.8 }, { d: 3, r: 4.8, heart: 'tiny', hx: 0.6, hy: 0.4, len: 0.7 }, { d: 3, r: 5.8, heart: 'tiny', hx: 0.6, hy: 0.4, len: 0.8 }, { d: 3, r: 7, heart: 'half', len: 1 }, { d: 3, r: 8.8, heart: 'open', len: 1.2 }, { d: 3, r: 8.6, heart: 'open', len: 1.1 }, { d: 3, r: 8.2, heart: 'open' }].map((k) => ({ c: [0, -11], ...k })), { rest: { main: [170, 178, 190, 208, 232, 256] } }),
    // struck: blown flat away from him, its eyes shut on it
    hurt: cl([{ d: 3, c: [-2, -11], r: 7.8, heart: 'shut', lean: 34 }, { d: 4, c: [-3.4, -10.6], r: 7.6, heart: 'shut', lean: 22, fleck: [[-15, -4, 1], [-12, 4, 3]] }, { d: 5, c: [-1.4, -11], heart: 'half', lean: 8, fleck: [[-19, -7, 3]] }], { rest: { main: [214, 236, 252, 262, 268, 272], back: [258, 262, 256], front: [214, 240, 258] }, k: 0.2 }),
    // the candle: it draws itself up thin and tall, and holds there staring at the ground; then it stoops and pours itself out
    candle: cl([{ d: 5, r: 7.4, len: 1.2, heart: 'open' }, { d: 4, c: [0, -12], r: 6.2, tall: 1.3, len: 1.9, heart: 'long', hy: 2 }, ...[0, 1, 2, 3].map((i) => ({ d: 7, c: [i & 1 ? 0.6 : 0, -13], r: 5.8, tall: 1.5, len: 2.35 + (i & 1) * 0.1, heart: 'long', hy: 2, fleck: [[i & 1 ? 5 : -6, -26 - i * 4, 1 + (i & 1)]] })), { d: 4, c: [1, -10], r: 7.6, tall: 0.9, len: 1.1, heart: 'half', hy: 1 }, { d: 5, c: [3, -7], r: 8, tall: 0.66, len: 0.9, heart: 'shut', hx: 2, hy: -0.4, more: [{ at: [6, 2], angs: [86, 78, 70], l: 4, w: [3.6, 2.6, 1.6, 0.4] }] }, { d: 6, c: [2, -7.6], r: 7.4, tall: 0.74, len: 0.8, heart: 'shut', hx: 1.4, hy: -0.2 }].map((k) => ({ c: [0, -11], ...k, ...(k.heart === 'long' ? { w: { main: [5, 4.4, 3.6, 2.8, 2, 1.2, 0.4], back: [2.4, 1.8, 1, 0.3], front: [2.4, 1.8, 1, 0.3] }, roots: { main: [0, -4], back: [-3, 1], front: [3, 1] } } : {}) })), { rest: up, k: 0.2, wind: 0.6 }, { ev: { 7: 'light' } }),
    // what is left in it while the row burns
    dim: cl(loopN(6, 6, (t, j) => ({ c: [0, -9 + S(t) * 0.8], r: 6.8, len: 0.8, heart: j === 2 ? 'half' : 'shut', layers: DIM, hy: 0.4 })), { loop: true, wind: 0.8 }),
    // the bud: the licks go over the top of it and shut; and so it stays until its own time is up
    bud: cl([{ d: 3, r: 8, len: 0.8, heart: 'half' }, { d: 3, r: 7.6, len: 0.7, heart: 'shut', tall: 1.2 }, ...[0, 1, 0, 1, 0].map((b, i) => ({ d: 6, bud: { br: b, sway: i % 3 === 1 ? 0.8 : 0 } })), { d: 4, bud: { br: 0, slit: 2 } }, { d: 4, r: 7.4, len: 0.9, heart: 'half' }].map((k) => ({ c: [0, -11], ...k })), { rest: { main: [182, 178, 176, 184, 186, 180], back: [172, 146, 140], front: [190, 214, 222] }, k: 0.3 }),
    budhit: cl([{ d: 3, c: [-2, -11], bud: { br: 1, sway: -0.8 }, fleck: [[9, -7, 1], [10, 3, 3]] }, { d: 4, c: [-1, -11], bud: { br: 0, sway: 0.8 }, fleck: [[13, -11, 3]] }], {}),
    // burst open: the fire knocked off the heart, hanging loose on both sides of it
    daze: cl(loopN(6, 8, (t, j) => ({ c: [S(t) * 1.6, -9.6 + S(t * 2) * 0.6], r: 7, len: 0.86, heart: 'dizzy', layers: DIM, hy: 0 })), { loop: true, rest: { main: [226, 246, 250, 236, 214, 196], back: [262, 276, 262], front: [98, 86, 104] }, wind: 1.4 }),
    // out: the black seed of it falls with the last of its fire over it, and lies there while that burns down
    fall: cl(loopN(4, 3, (t, j) => ({ c: [0, -6], r: 5.6, len: 1.1, heart: 'seed', hx: 0, hy: 2, layers: DIM })), { loop: true, rest: up, wind: 2 }),
    death: cl([{ d: 3, r: 8.4, tall: 0.6, len: 0.9, layers: null }, { d: 4, r: 8, tall: 0.55, len: 1 }, { d: 4, r: 7.4, tall: 0.55, len: 0.9 }, { d: 5, r: 7, tall: 0.55, len: 0.75 }, { d: 5, r: 6.6, tall: 0.5, len: 0.7 }, { d: 6, last: 0 }, { d: 6, last: 1 }, { d: 17, last: 2 }].map((k, j) => ({ floor: 1, c: k.last !== undefined ? [0, 0] : [0, -3.4], heart: 'seed', hx: 0, hy: 0.4, layers: DIM, ...k, ...(k.layers === null ? { layers: undefined } : {}), more: [{ at: [-7, 1], angs: [262, 244], l: 5 - j * 0.35, w: [2.6, 1.6, 0.4] }, { at: [7, 1], angs: [98, 116], l: 5 - j * 0.35, w: [2.6, 1.6, 0.4] }], fleck: j < 5 ? [[-6 - j, -12 - j * 5, j < 3 ? 1 : 3], [5 + j, -9 - j * 6, j < 2 ? 2 : 3]] : [] })), { rest: { main: [178, 184, 192, 204, 220, 236], back: [214, 200, 190], front: [150, 160, 172] } }),
  };
  ANG.forEach((a, i) => { out['dash' + i] = comet(a); });
  return out;
}
export const pick = (sp, j) => Object.fromEntries(Object.entries(sp).map(([n, l]) => [n, l[j]]));
// ---- what it leaves in the room: painted on their own ground line (0, 0)
const shot = (fn) => { const st = stage({ w: 6, h: 14, n: 7 }, { name: 's', j: 0 }); st.part((L) => fn(L, st.P)); st.frame.finish({ color: E[0] }); return { img: st.frame.img, ox: st.frame.ox, oy: st.frame.oy }; };
// a flame of the row: it stands up out of the ground, burns, and sinks (its live keys: what is painted is what burns)
// each stands on the ground on a flat foot, hottest along it, in tongues of three heights; the first and the last are a low lick
const ROW = [null, [12, 7, 4], [16, 7.4, 10], [18, 10, 7], [16.6, 7, 11], [17.4, 10.6, 7.4], [13, 6, 8.6], null];
const LICK = [mk([5, 4], `
    ...m......
    ..gmm...g.
    .gmlmmggmg
    mllppllmlm`), mk([5, 4], `
    ......g...
    .g...mm...
    gmmggmlmg.
    mllmmlplmg`)];
const flares = () => { const k = ROW.map(() => ({ d: 3, c: [0, -1] })), s = springs(rootsOf(k), 3, { rest: { main: [172, 178, 188, 200, 214, 232], back: [200, 188, 174], front: [158, 172, 190] }, wind: 2, beats: 2 });
  return ROW.map((h, j) => { const f = shot((L, P) => { if (!h) return stampRows(L, LICK[j ? 1 : 0], P([0, 0])); const c = P(k[j].c), g = pick(s, j), at = (x, y) => [c[0] + x, c[1] + y];
    flame(L, c, 5.2, [{ p: grow(at(-0.8 + (j & 1) * 0.8, -0.6), g.main, h[0] / 5.2), w: [3.4, 3.2, 2.6, 2, 1.3, 0.8, 0.3], thin: 0.5 }, { p: grow(at(-4, 0), g.back, h[1] / 2.9), w: [2, 1.8, 1.1, 0.3], thin: 0.4, reach: 0.8 }, { p: grow(at(4.2, 0), g.front, h[2] / 2.9), w: [2, 1.8, 1.1, 0.3], thin: 0.4, reach: 0.8 }], { tall: 0.5 }); }); floored(f); return f; }); };
const small = (rows, piv) => rows.map((t) => shot((L, P) => stampRows(L, mk(piv, t), P([0, 0]))));
export function bakeKind() {
  const out = {}; for (const [name, c] of Object.entries(table())) out[name] = clip(K, name, c.keys.length, c.keys.map((k) => k.dur), (st, f) => paint(st, f, c.keys[f.j].p), c);
  const shots = { flare: flares(),
    // the ember that shows where it will come back (its middle where the wisp's will be)
    ember: small([`
      ..m...
      .mlm..
      .mpl..
      mlwpm.
      mpwwm.
      .mllm.`, `
      ...m..
      ..mlm.
      ..lpm.
      .mpwlm
      .mwwpm
      ..mlm.`, `
      ..m...
      ..lm..
      .mlpm.
      .mpwlm
      .mwwpm
      ..mllm`, `
      .m....
      .mlm..
      .mplm.
      mlwpm.
      mpwwm.
      .mllm.`], [2, 14]),
    // the spark on the ground before a flame of the row stands up there
    spark: small([`
      ...m...
      ..mlm..
      .mlplm.
      mmlplmm`, `
      ....m..
      ..mlm..
      .mlpwm.
      mmlpllm`, `
      ..m....
      ..mlm..
      .mwplm.
      mllplmm`], [3, 4]) };
  return { clips: out, shots };
}
