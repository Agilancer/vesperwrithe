// Thistledown: a thistle head adrift on the air. A green bud plated in pointed bracts with one eye in it, a brush of purple
// florets standing out of its crown, its down spread all round it like the ribs of a parasol, each pale and feathered at
// the end, and the snapped stem with a last leaf swinging under it, always a moment late. Without its down it is a bald bud.
import { clip, Img } from '../_kit.mjs';
import { Z, INK, blade, stroke, mk, put, tone, sin, cos, PI, RAD, R, lerp, clamp, sqrt, floor, ceil, abs, sign, LIGHT, spline } from './_plants.mjs';
export const K = { w: 9, h: 26 };
const V = Z.violet, G = Z.stem, S = Z.silk, T = Z.tusk, LF = Z.leaf, GB = [...Z.stem, Z.leaf[6], Z.leaf[7]], RT = Z.root;
const EP = { k: V[0], v: V[2], w: V[4], u: V[5], o: Z.iris[3], p: Z.iris[4], q: Z.ember[5], y: Z.ember[5] };
const EYE = {
  open: mk([4, 3], `
    ..wwuw...
    .wkkkkuw.
    wkoqyokku
    vkopkpokv
    .vkookkv.
    ..vvvvv..`, EP),
  wide: mk([5, 4], `
    ...wuuw...
    ..wkkkkuw.
    .wkoqyokku
    wkopqqkpok
    vkopqkkpov
    vkkoppokkv
    .vvkkkkvv.
    ...vvvv...`, EP),
  low: mk([4, 3], `
    ..wwuw...
    .wwwwwuw.
    wwkkkkkwu
    vkkoqyokv
    .vkpkpkv.
    ..vvvvv..`, EP),
  half: mk([4, 3], `
    ..wwuw...
    .wwwwwuw.
    wwwwwwwwu
    vkkoppokv
    .vkkkkkv.
    ..vvvvv..`, EP),
  shut: mk([4, 3], `
    ..wwuw...
    .wwwwwuw.
    vwwwwwwwv
    kvvwwwvvk
    .kkkkkkk.
    ...vvv...`, EP),
};
// one of its ribs of down: a stalk, and an end that widens and is cut in a V, its two points palest. far: the ones behind
function down(L, a, b, k, o = {}) {
  const C = spline([a, k, b], 6), n = C.length - 1, e = C[n], q = C[R(n * 0.52)], dx = e[0] - q[0], dy = e[1] - q[1], l = Math.hypot(dx, dy) || 1, u = [dx / l, dy / l], m = [-u[1], u[0]], w = o.w ?? 2, c = o.far ? [S[0], T[1], T[1]] : [S[1], S[2], T[3]];
  stroke(L, C.slice(0, R(n * 0.62)), o.far ? S[0] : S[1]);
  const M = new Map(); for (let f = 0; f <= 1.02; f += 0.03) for (let r = -1; r <= 1; r += 0.1) { const x = R(q[0] + u[0] * l * f + m[0] * r * w * f ** 0.8), y = R(q[1] + u[1] * l * f + m[1] * r * w * f ** 0.8); if (f > 1 - 0.5 * (1 - abs(r))) continue; M.set(x * 4096 + y, [x, y, f > 0.6 ? 2 : f > 0.24 ? 1 : 0]); }
  for (const [x, y, t] of M.values()) L.px(x, y, c[t]);
}
const RIB = [[-4, 0.94], [34, 1], [72, 1.08], [110, 1.1], [148, 1.08], [184, 1.02], [222, 0.94], [316, 0.9]], FARR = [[15, 0.8], [53, 0.92], [129, 0.96], [166, 0.9], [203, 0.82], [340, 0.76]];
// p: { r bud radius, len (how far the down stands), back (degrees it is swept), stiff 0..1, eye, look [x, y], brush (floret length),
//      sway (the stem's end, px), stem, dx, dy, ph, rot (degrees all of it is turned back), wide (how far round the down goes: 1 all
//      round, 0.4 drawn up over it), hang (it hangs limp), bald, silk 0..1 (shut in its own down) }
export function paint(st, p) {
  const c = st.P([p.dx || 0, -16 + (p.dy || 0)]).map(R), r = p.r ?? 6.4, len = p.len ?? 15, stiff = p.stiff || 0, ph = p.ph || 0, rot = p.rot || 0;
  const pol = (a, d) => [c[0] + cos(a * RAD) * d, c[1] - sin(a * RAD) * d];
  const turn = (a) => { const d = ((a - 90 + 540) % 360) - 180; return 90 + rot + (p.hang ? sign(d || 1) * (118 + abs(d) * 0.3) : d * (p.wide ?? 1)); };
  const rib = (L, [a0, k], i, far) => { const a = turn(a0), w = sin(ph + i * 1.3) * (1 - stiff) * 0.8, up = cos(a * RAD) < 0 ? -1 : 1, b = a + (p.back || 0) * (0.4 + 0.6 * sin(a * RAD) ** 2), e = pol(b + w * 3, len * k + w), m = pol(p.hang ? lerp(a, 90, 0.4) : a - (p.back || 0) * 0.2 + (1 - stiff) * up * -5, len * k * 0.55); down(L, pol(a, r * 0.8), e, m, { far, w: p.fan ?? 2 }); };
  const shut = p.silk || 0, hair = !p.bald && shut < 1;
  if (hair) st.part((L) => FARR.forEach((q, i) => rib(L, q, i + 3, true)));
  // the snapped stem, and the leaf on it
  const sa = -90 + rot, s0 = pol(sa - 8, r - 1), m1 = pol(sa, r + 3), m2 = pol(sa, r + (p.stem ?? 6)), s1 = [m1[0] + (p.sway || 0) * 0.4 - 1, m1[1]], s2 = [m2[0] + (p.sway || 0) - 1, m2[1]];
  st.part((L) => { blade(L, [s1, [s1[0] - 4 + (p.sway || 0) * 0.5, s1[1] + 0.6], [s1[0] - 7 + (p.sway || 0), s1[1] + (p.lie ? 1 : 4)]], 1.8, { R: LF, base: 3.4, rib: false, split: 0.9, wave: [0.8, 2] }); stroke(L, [s0, s1, s2], (t) => G[t < 0.5 ? 4 : 3]); stroke(L, [[s0[0] + 1, s0[1]], [s1[0] + 1, s1[1]], [s2[0] + 1, s2[1]]], G[1]); });
  // the brush of florets: three ranks, the back one darkest
  const br = p.brush ?? 7, sq = p.press ?? 1, rank = (L, list, l, cs) => list.forEach((a0, i) => { const a = 90 + rot + (a0 - 90) * sq, w = sin(ph + i) * (1 - stiff) * 1.6, b = a + (p.back || 0) * 0.5 + w; blade(L, [pol(a, r * 0.5), pol((a + b) / 2, r + l * 0.4), pol(b, r + l + ((i * 7) % 3) - 1)], 1.35, { R: V, base: cs, rib: false, split: 0.7, at: 0.5, foot: 0.7 }); });
  if (shut < 1) { st.part((L) => rank(L, [28, 52, 76, 100, 124, 148, 170], br, 2.2)); st.part((L) => rank(L, [40, 64, 90, 114, 138, 160], br * 0.86, 3.4)); st.part((L) => rank(L, [52, 80, 104, 130, 150], br * 0.5, 4.6)); }
  else st.part((L) => [-1, 0, 1].forEach((k) => blade(L, [[c[0] + k + (p.sway || 0), c[1] - 12], [c[0] + k * 2.4 + (p.sway || 0), c[1] - 16], [c[0] + k * 4 + (p.sway || 0) * 1.3, c[1] - 19 + abs(k) * 2]], 1.3, { R: V, base: 3.4, rib: false, split: 0.8 })));
  if (p.spike) st.part((L) => [200, 232, 262, 296, 326, 352].forEach((a, i) => blade(L, [pol(a, r * 0.7), pol(a, r + p.spike * 0.5), pol(a, r + p.spike)], 1.3, { R: V, base: 3 + (i & 1), rib: false, split: 0.8, foot: 0.8 })));
  if (hair) st.part((L) => RIB.forEach((q, i) => rib(L, q, i, false)));
  // the bud: rows of bracts lapped upward over a round
  st.part((L) => {
    const lit = (x, y) => { const u = (x - c[0]) / r, v = (y - c[1]) / r, z = sqrt(Math.max(0, 1 - u * u - v * v)); return (u * LIGHT[0] + v * LIGHT[1] + z * LIGHT[2] + 0.55) / 1.5; };
    for (let y = floor(c[1] - r); y <= c[1] + r; y++) for (let x = floor(c[0] - r); x <= c[0] + r; x++) { const u = (x - c[0]) / (r + 0.3), v = (y - c[1]) / (r * 0.96 + 0.3); if (u * u + v * v > 1) continue; L.px(x, y, tone(GB, floor(lit(x, y) * 5.6))); }
    const inn = (x, y) => ((x - c[0]) / (r + 0.3)) ** 2 + ((y - c[1]) / (r + 0.3)) ** 2 <= 1;
    const g = r / 6.4; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const X = R(c[0] - 1 + (i + (j & 1 ? 0.5 : 0)) * 5 * g), Y = R(c[1] + 1 + j * 3.2 * g); if (!inn(X, Y)) continue; const k = floor(lit(X, Y) * 5.6);
      for (const [dx, dy, t] of [[0, -2, 2], [-1, -1, 1], [0, -1, 1], [1, -1, 1], [-1, 0, 0], [0, 0, 0], [1, 0, 0], [-1, -2, -2], [1, -2, -2], [-2, -1, -2], [2, -1, -2]]) if (inn(X + dx, Y + dy)) L.px(X + dx, Y + dy, tone(GB, k + t)); }
  }, { sep: G[0] });
  const lk = p.look || [0, 0]; if (shut < 1) st.part((L) => put(L, EYE[p.eye || 'open'], [c[0] + 1.6 + lk[0], c[1] + 0.4 + lk[1]]));
  // shut: the down folded up round it, a tall bud of silk in pleats, its feathered ends gathered at the top
  if (shut) st.part((L) => {
    const H = 20 * (0.6 + 0.4 * shut), y0 = c[1] + r - 2, half = (h) => { const t = h / H; return t < 0.36 ? lerp(4.6, 8, sin((t / 0.36) * PI * 0.5)) : t < 0.8 ? lerp(8, 2.3, ((t - 0.36) / 0.44) ** 1.2) : lerp(2.3, 4.4, (t - 0.8) / 0.2); };
    for (let h = 0; h <= H; h++) { const w = half(h), cx = c[0] + (p.sway || 0) * (h / H) ** 2; for (let x = ceil(cx - w); x <= cx + w; x++) { const u = (x - cx) / (w + 0.3), rag = h > H - 3 && ((x + 40) % 3 === 0 || h > H - 1 && (x + 40) % 3 === 1); if (rag) continue; const v = u * 0.75 + (h < 4 ? -0.5 : 0) + 0.1, pl = abs(((u * 2.4 + 9.5) % 1) - 0.5) > 0.36; let k = v > 0.3 ? 3 : v > -0.35 ? 2 : 1; if (pl) k -= 1; L.px(x, R(y0 - h), h > H * 0.8 ? T[clamp(k + 1, 1, 3)] : S[clamp(k, 0, 3)]); } }
    // (the green cup of the bud under it, and the violet that shows where it is gathered)
    for (const [x, y] of [[-3, 1], [0, 2], [3, 1]]) blade(L, [[c[0] + x * 0.7, y0 + 2], [c[0] + x * 1.3, y0], [c[0] + x * 1.6, y0 - 4 + y]], 1.7, { R: GB, base: 4, rib: false, split: 0.9 });
  }, { sep: S[0] });
  if (p.slit) st.part((L) => { const [x, y] = [c[0] + 3, c[1] - 1]; L.rect(x - 2, y - 1, 5, 3, V[1]); L.rect(x - 1, y - 2, 3, 5, V[1]); L.rect(x - 1, y - 1, 3, 3, EP.p); L.rect(x, y - 1, 2, 2, EP.q); L.rect(x + 1, y, 1, 2, V[0]); });
  return st.done({ body: [(p.dx || 0) - 9, -26 + (p.dy || 0), 18, 20], keep: (q) => q === EP.y || q === EP.p || q === EP.k });
}
const drift = (bald) => (st, f) => paint(st, { ph: f.a, bald, dy: R(1.4 * sin(f.a)) - (bald ? 1 : 0), back: 6 + 5 * sin(f.a - 1.2), len: 14.2 + 0.8 * sin(f.a - 0.6), sway: 1.6 * sin(f.a - 1.9), eye: bald ? (f.j > 5 ? 'shut' : 'half') : f.j === 6 ? 'half' : 'open' });
// it draws in, then swells: the eye starts out of it, florets and down stand straight out, stiff and trembling; and it bursts
const BIG = { r: 8.8, len: 18.8, stiff: 1, eye: 'wide', spike: 6.4, brush: 9.4, fan: 2.6 };
const SWELL = [{ r: 6, len: 11, eye: 'open', back: 18, sway: -1 }, { r: 7.4, len: 15.6, stiff: 0.6, eye: 'wide', spike: 4, dy: -2 }, { r: 8.4, len: 18, stiff: 1, eye: 'wide', spike: 6, brush: 9, fan: 2.6, dy: -5 }, { ...BIG, dx: 1, dy: -6 }, { ...BIG, dx: -1, dy: -6 }, { r: 7.6, bald: true, brush: 10, stiff: 1, spike: 7, eye: 'wide', dy: -4 }, { r: 6.2, bald: true, brush: 6, back: 16, eye: 'half', sway: 2, dy: -1 }];
// THE SOWING: it hauls itself up, all its down drawn together over it, its eye on what is below; shakes, and lets three go
const UP = { wide: 0.42, len: 19, stiff: 1, press: 0.6, eye: 'low', look: [0, 1], brush: 8, stem: 8 };
const sow = (st, f) => paint(st, [{ dy: 0, len: 12, wide: 0.8, eye: 'low', sway: -1 }, { ...UP, dy: -1, wide: 0.55, len: 17 }, { ...UP, dy: -2 }, { ...UP, dy: -2, rot: 9, sway: 2 }, { ...UP, dy: -2, rot: -9, sway: -2 }, { ...UP, dy: -2, rot: 9, sway: 2 }, { bald: true, dy: -1, eye: 'wide', brush: 9, stiff: 1 }, { bald: true, dy: 0, eye: 'low', sway: -1 }, { bald: true, dy: -1, eye: 'half', sway: 1 }][f.j]);
const grow = (st, f) => paint(st, { ph: f.j, len: [8, 11, 14.6, 14.2][f.j], dy: [2, 1, -1, 0][f.j], eye: ['shut', 'half', 'wide', 'open'][f.j], fan: [1.2, 1.6, 2, 2][f.j], back: 6 });
// THE GUARD: shut up in its own down, nothing to strike but silk; near the end an eye looks out between two pleats
const shut = (st, f) => paint(st, [{ wide: 0.5, len: 16, eye: 'half', press: 0.6 }, { silk: 0.6, sway: 1 }, { silk: 1, sway: 1 }, { silk: 1, sway: -1, dy: 1 }, { silk: 1, sway: 1 }, { silk: 1, sway: 0, slit: 1, dy: 1 }][f.j]);
const waft = (st, f) => paint(st, [{ silk: 1, sway: -4, dx: 2 }, { silk: 1, sway: 3, dx: 0 }, { silk: 1, sway: 1 }][f.j]);
const daze = (st, f) => paint(st, { hang: 1, len: [15, 13, 12.4, 13, 12.4, 13][f.j], eye: ['wide', 'half', 'shut', 'half', 'shut', 'half'][f.j], dy: [0, 1, 2, 1, 2, 1][f.j], sway: [0, -2, 0, 2, 0, -1][f.j], ph: f.j, back: [0, 4, 0, -4, 0, 4][f.j], brush: 6 });
const hurt = (bald) => (st, f) => paint(st, { bald, ...[{ dx: -3, rot: 34, back: 26, len: 15, eye: 'shut', sway: 4, r: 6 }, { dx: -2, rot: 18, back: 10, len: 12.6, eye: 'shut', sway: 2 }, { dx: 0, rot: 4, len: 14, eye: 'half', sway: -2 }][f.j] });
// dead: it sinks under its own down as any seed does, eye shut; settles, and tips over on its side in the grass
const fall = (bald) => (st, f) => paint(st, { bald, wide: 0.5, len: 17, eye: 'shut', rot: [16, 21, 16, 12][f.j], back: 8, sway: [1, 3, 1, -1][f.j], ph: f.j * 1.5, dy: bald ? -1 : 0 });
const LIE = [{ dy: 7, wide: 0.7, len: 15, rot: 16 }, { dy: 8, wide: 0.9, len: 15, rot: 28, dx: -1 }, { dy: 9, wide: 0.95, len: 14.6, rot: 40, dx: -2 }, { dy: 9, wide: 0.9, len: 14.4, rot: 58, dx: -3 }, { dy: 9, wide: 0.9, len: 14, rot: 66, dx: -3 }, { dy: 9, wide: 0.9, len: 13.6, rot: 62, dx: -3 }, { dy: 9, wide: 0.9, len: 13.6, rot: 62, dx: -3 }];
const death = (bald) => (st, f) => paint(st, { bald, eye: 'shut', stiff: 0.6, lie: 1, ph: 1, ...LIE[f.j] });
// ---- what it lets fly. A barb: a pale quill with a tuft of violet at its tail, sixteen headings
const lined = (im, x, y) => { im.outline(INK); return { img: im, ox: x, oy: y }; };
const barb = (i) => { const a = (i / 16) * 2 * PI, u = [cos(a), sin(a)], im = new Img(17, 17), at = (d, s = 0) => [8 + u[0] * d - u[1] * s, 8 + u[1] * d + u[0] * s]; stroke(im, [at(-4), at(-6.4, 1.6)], V[5]); stroke(im, [at(-4), at(-6.4, -1.6)], V[4]); stroke(im, [at(-4, 0.8), at(1, 0.6)], T[1]); stroke(im, [at(-4), at(5.6)], (t) => (t < 0.24 ? V[4] : t < 0.6 ? T[2] : T[3])); return lined(im, 8, 8); };
// a seed under its own bit of down, swinging as it comes
const seed = (i) => { const s = [-1.6, 0, 1.6, 0][i], im = new Img(17, 19), c = [8 + s, 8], q = [8 - s * 0.8, 14]; stroke(im, [c, q], S[1]);
  for (let k = -2; k <= 2; k++) { const a = (-90 + k * 33 + s * 5) * RAD, e = [c[0] + cos(a) * 5.6, c[1] + sin(a) * 5.2]; stroke(im, [c, e], S[k & 1 ? 1 : 2]); im.rect(R(e[0]) - (k < 0 ? 1 : 0), R(e[1]), 2, 2, T[k & 1 ? 2 : 3]); }
  im.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, RT[3]); im.rect(R(q[0]), R(q[1]) - 1, 2, 2, RT[5]); im.px(R(q[0]), R(q[1]) + 2, RT[3]); return lined(im, 8, 11); };
export function bakeKind() {
  const c = (n, k, dur, fn, o) => clip(K, n, k, dur, fn, o);
  return { clips: {
    idle: c('idle', 8, 6, drift(false), { loop: true }), bald: c('bald', 8, 6, drift(true), { loop: true }), grow: c('grow', 4, [5, 5, 5, 5], grow),
    attack: c('attack', 7, [6, 6, 6, 6, 7, 4, 6], (st, f) => paint(st, SWELL[f.j]), { ev: { 5: 'burst' } }), sow: c('sow', 9, [5, 5, 6, 5, 5, 5, 5, 7, 8], sow, { ev: { 6: 'sow' } }),
    guard: c('guard', 6, [3, 3, 10, 12, 12, 8], shut), waft: c('waft', 3, [3, 4, 5], waft), daze: c('daze', 6, [4, 9, 9, 9, 9, 6], daze),
    hurt: c('hurt', 3, [3, 4, 4], hurt(false)), hurtB: c('hurtB', 3, [3, 4, 4], hurt(true)), fall: c('fall', 4, 5, fall(false), { loop: true }), fallB: c('fallB', 4, 5, fall(true), { loop: true }),
    death: c('death', 7, [4, 4, 5, 5, 5, 6, 24], death(false)), deathB: c('deathB', 7, [4, 4, 5, 5, 5, 6, 24], death(true)),
  }, shots: { barb: Array.from({ length: 16 }, (_, i) => barb(i)), seed: [0, 1, 2, 3].map(seed) } };
}
