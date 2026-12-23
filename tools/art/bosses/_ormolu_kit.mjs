// What goes with Duke Ormolu and is not himself: his hounds (clipped out of box, on their plinths, and off them), his wig when one of them
// has it, a blade of the shears as it flies, falls and lies, his chair, his cup, his money, and the cloud he sneezes. Every angle is modelled
// again; nothing here is a turned or scaled picture. Skipped by tools/bake_packs.mjs.
import { Img, C, clamp, hash } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ell, cone, box, stage, rad, ik3 } from './_solid.mjs';
import { rim, settle, noise, stepUp } from './_figure.mjs';
import { STEP, KEEP, BLADE, half, gilt, plain, periwig, chair, ringOf } from './_ormolu.mjs';
import { vnoise } from '../phobos/works.mjs';
const { sin, cos, abs, PI, max, min, round, ceil, floor, hypot } = Math, num = (c) => (typeof c === 'number' ? c : C(c)) | 0, G = PAL.PHOBOS_B2.hedge, LF = PAL.FOES_GARRISON_RAW.moss, WIG = PAL.ARMS.ivory, RED = PAL.PHOBOS.blood, GOLD = PAL.ENV.gold;
const CG = [0.16, 0.3, 0.46, 0.64, 0.84], KEEPS = new Set([...KEEP, num(PAL.HERO.gold[4])]), UP = stepUp([G]); void LF; void box; void plain;
function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(o.tidy ?? 1).seams(o.seam ?? 1.2), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); if (o.rim) rim(L, o.rim === 2 ? UP : STEP); if (o.floor !== undefined) clipBelow(L, OY + 1 + o.floor); F.finish(); settle(L, KEEPS); return F; }
const put = (pk, name, F, row) => pk.put(name, F.img, F.ox, F.oy, row), run = (L) => (name, solids, mat, x = {}) => solids.length && L.push({ name, solids, mat, ...x });

// ---------------------------------------------------------------- a hound of clipped box
// c: the chest [x, height]; h: the haunch; nk hd: which way the neck and the head point (90 up); feet: near fore, far fore, near hind, far hind [x, lift];
// tl: the tail; jaw; ear; al: 1 when there is something in it
const leaf = (sd, dv = 0) => (q, n, v) => { const x = q[0] * 0.8 + q[2] * 0.5, y = q[1] * 0.8 + q[2] * 0.3, i = floor(x / 2.6 + (floor(y / 2.2) % 2) * 0.5), j = floor(y / 2.2), h = hash(i, j, sd); return { R: G, v: v * 0.98 + dv + 0.12 + (h - 0.5) * 0.2, cuts: CG, d: h < 0.16 ? -1 : h > 0.9 ? 1 : 0 }; };
const SITS = { c: [9, 27], h: [-10, 13], nk: 74, hd: 6, feet: [[15, 0], [12, 0], [-2, 0], [-4, 0]], tl: 150, jaw: 0, ear: 0, al: 0, sit: 1 };
// his wig, as small as a hound's head makes it: five rolls of it laid one on another, each dark underneath, and three behind for the fall
// a: a place on it (before, up, to the side)
function rolls(add, a, k = 1) {
  const T = [], roll = (f, u, w, R, r = 0) => T.push(cone(a((f - w) * k, u * k, r * k), a((f + w) * k, u * k, r * k), R * k, R * 0.94 * k, 0));
  [[-2.4, 1, 9], [-2, 7, 9.4], [-2.6, 13, 8.4], [-3, 19, 7], [-3.6, 25, 5], [-4, 30.4, 2]].forEach(([f, u, w], i) => roll(f, u, w, [4.6, 4.7, 4.5, 4.2, 3.9, 3.4][i]));
  [[-12, -4.4, 4.4], [-13, -10, 3.8], [-13.6, -15.4, 3]].forEach(([f, u, w], i) => roll(f, u, w, 4.2 - i * 0.3, 3));
  const U = V.unit(V.sub(a(0, 9), a(0, 0))); add('peri', T, (q, n, v) => { const y = V.dot(n, U); return { R: WIG, v: v * 0.6 + 0.3, cuts: [0.16, 0.36, 0.58, 0.82], d: y < -0.55 ? -2 : y < -0.1 ? -1 : y > 0.62 ? 1 : 0 }; }, { eps: 0.5, selfSeam: 1, ao: 1 });
}
function hound(p, o = {}) {
  p = { ...SITS, ...p }; const L = [], add = run(L), at = (a, l) => [cos(a * rad) * l, -sin(a * rad) * l, 0], Cc = [p.c[0], -p.c[1], 0], Hh = [p.h[0], -p.h[1], 0], ax = V.unit(V.sub(Cc, Hh)), fr = { F: ax, U: [ax[1], -ax[0], 0], N: [0, 0, 1] }; if (fr.U[1] > 0) fr.U = V.mul(fr.U, -1);
  const T = [ell(Cc, [12, 10.6, 9], fr, 0), cone(Cc, Hh, 8.4, 7.4, 4), ell(Hh, [10.4, p.sit ? 10.4 : 9, 8.6], fr, 4)]; add('body', T, leaf(1), { selfSeam: 2 });
  const N0 = V.add(Cc, at(p.nk, 7)), N1 = V.add(Cc, at(p.nk, 19)); add('neck', [cone(N0, N1, 7, 5.4, 0)], leaf(2, 0.02));
  const hf = frameOf(N1, 12, -p.hd), a = (f, u, r = 0) => hf.at(f, u, r), jw = p.jaw; add('head', [ell(a(1, 2), [7, 6, 6], hf, 0), cone(a(4, 1), a(15, -1), 4.4, 2.9, 2)], leaf(3, 0.05)); add('jaw', [cone(a(3, -3), a(12.6 - jw * 0.1, -4 - jw * 0.36), 2.4, 1.8, 0)], leaf(4, -0.04));
  add('nose', [ell(a(17.4, 0), [2, 1.8, 2], hf, 0)], () => ({ R: G, v: 0, i: 0, fix: 1 }), { noShadow: true }); add('eye', [ell(a(5.4, 4.4, 4.6), [1.7, 1.5, 1.2], hf, 0)], () => (p.al ? { R: PAL.HERO.gold, v: 0, i: 4, fix: 1 } : { R: G, v: 0, i: 1, fix: 1 }), { eps: 0.3, noShadow: true });
  for (const s of [-1, 1]) add('ear' + s, [cone(a(-1, 6, s * 4), V.add(a(-4 - p.ear * 0.5, 5, s * 6), at(p.ear > 0 ? 150 : -100, 8)), 2.6, 1.7, 0)], leaf(5, s < 0 ? 0 : 0.3), { eps: 0.4, noShadow: true });
  if (!p.sit || 1) p.feet.forEach(([x, y], i) => { const far = i % 2 === 1, fore = i < 2, z = far ? -6 : 6, top = fore ? V.add(Cc, [2, 4, z]) : V.add(Hh, [0, 2, z]), an = [x, -y - 2.2, z], l = fore ? 12 : 13, k = ik3(top, an, l, l, fore ? [-1, 0.2, 0] : [1, -0.1, 0]), dv = far ? -0.14 : 0; add('leg' + i, [...(fore ? [] : [ell(V.add(top, [1, 1, 0]), [8, 8.4, 4.6], fr, 0)]), cone(top, k.mid, fore ? 4.6 : 5.4, 3.4, 1), cone(k.mid, k.end, 3.2, 2.5, 1), ell(V.add(k.end, [2.4, 0, 0]), [4.4, 2.2, 2.8], frameOf([0, 0, 0], 0, 0), 1)], leaf(6 + i, dv), { selfSeam: 1.6 }); });
  { const b = V.add(Hh, V.mul(ax, -8)), m = V.add(b, at(p.tl, 9)), e = V.add(m, at(p.tl - 40, 7)); add('tail', [cone(b, m, 3, 2.4, 1), cone(m, e, 2.4, 1.6, 1), ell(V.add(e, at(p.tl - 50, 2)), [3.4, 3.4, 3.4], fr, 1)], leaf(12)); }
  { const o0 = V.add(Cc, at(p.nk, 13)), d = V.unit(at(p.nk, 1)); add('collar', ringOf(o0, V.unit([-d[1], d[0], 0.12]), [0, 0, 1], 6.8, 1.6, 14), gilt(0.1), { eps: 0.4 }); }
  if (p.wig) { const w = frameOf(N1, 12, -p.hd * 0.4); rolls(add, (f, u, r = 0) => w.at(f - 1, u + 8, r)); }
  if (p.bears === 'wig') { const m = a(15, -5), g = (p.hang ?? 24) * rad; rolls(add, (f, u, r = 0) => V.add(m, [sin(g) * (u - 9) + cos(g) * f + 3, 7 - cos(g) * (u - 9) + sin(g) * f, r * 0.9]), 0.96); }
  if (p.bears === 'blade') { const m = a(13, -4), d = V.unit([-0.95, -0.05, -0.32]); half(add, 'B', V.add(V.add(m, [0, 2, 2]), d, 26), d, [0, 1, 0], V.unit(V.cross(d, [0, 1, 0]))); }
  const [W, H, X, Y] = o.size || [130, 100, 60, 90]; return cast(W, H, X, Y, L, { floor: o.floor ?? 0, rim: 2, tidy: 2 });
}
// going flat out: gathered, stretched, and nothing on the ground in between
const RUN = [{ c: [12, 25], h: [-13, 24], feet: [[20, 0], [24, 5], [-10, 7], [-4, 9]], tl: 160 }, { c: [11, 23], h: [-11, 27], feet: [[8, 0], [14, 0], [4, 8], [9, 6]], tl: 140 }, { c: [12, 27], h: [-10, 25], feet: [[0, 7], [4, 4], [10, 2], [15, 0]], tl: 130 }, { c: [14, 30], h: [-11, 23], feet: [[14, 10], [20, 12], [2, 0], [7, 0]], tl: 150 }, { c: [16, 31], h: [-13, 26], feet: [[30, 14], [34, 17], [-20, 2], [-14, 0]], tl: 170 }, { c: [15, 28], h: [-14, 27], feet: [[34, 8], [36, 12], [-32, 8], [-27, 10]], tl: 175 }];
const runs = (i, o = {}) => ({ ...RUN[i], sit: 0, nk: 40 - (i % 3) * 4, hd: -4 + (i % 3) * 4, jaw: 14, ear: 6, al: 1, ...o });

// ---------------------------------------------------------------- a blade by itself: spun flat, coming down, stuck, stood in the lawn
function spin(g) { const L = [], a = g * rad, d = [cos(a), -0.02, sin(a)], c = V.mul(d, -44); half(run(L), 'S', c, d, [0, 1, 0], V.unit(V.cross(d, [0, 1, 0]))); return cast(260, 60, 130, 30, L, {}); }
function lone(a) { const L = [], g = a * rad, d = [cos(g), -sin(g), 0]; half(run(L), 'S', V.mul(d, -44), d, V.unit(V.cross(d, [0, 0, 1])), [0, 0, 1]); return cast(300, 260, 150, 130, L, {}); }

// come down point first and stood in the lawn, a hand of it in the ground (the picture ends at the grass)
function planted(a) { const L = [], g = a * rad, d = V.unit([cos(g), -sin(g), 0]); half(run(L), 'S', V.mul(d, -88), d, V.unit(V.cross(d, [0, 0, 1])), [0, 0, 1]); return cast(200, 221, 100, 220, L, {}); }

// ---------------------------------------------------------------- the rest of what is his
const loose = (W, H, X, Y, fn, o = { floor: 0 }) => { const L = []; fn(run(L)); return cast(W, H, X, Y, L, o); };
function coin(a) { const I = new Img(11, 11), R = GOLD.map(num), w = abs(cos(a * rad)) * 4.2; for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const k = hypot(x / max(0.9, w), y / 4.2); if (k <= 1) I.px(5 + x, 5 + y, R[k > 0.74 ? 2 : x + y < -1 ? 5 : x + y > 3 ? 3 : 4]); else if (hypot(x / (max(0.9, w) + 1), y / 5.2) <= 1) I.px(5 + x, 5 + y, R[0]); } return [I, 5, 5]; }
// money lying in the grass: a few of them, lapped; t: which of them the light is on
function ducats(t) { const I = new Img(30, 14), R = GOLD.map(num), L = [[7, 9], [21, 10], [14, 8], [16, 5], [11, 5]]; L.forEach(([x, y], i) => { for (let b = -3; b <= 3; b++) for (let a = -6; a <= 6; a++) { const k = hypot(a / 5.4, b / 2.3); if (k <= 1) I.px(x + a, y + b, R[t === i ? 5 : k > 0.72 ? (b > 0 ? 1 : 3) : b < 0 ? 5 : 4]); else if (hypot(a / 6.4, b / 3.3) <= 1) I.px(x + a, y + b, R[0]); } }); if (t < 5) for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, -2]]) I.px(L[t][0] + 3 + a, L[t][1] - 2 + b, num('#fff6c4')); return [I, 15, 13]; }
// what comes out of him when he sneezes: a jet of snuff at the nose of him that opens into one billowing body: great heads of it, each with
// its own small ones breaking out along the crown, lit there and no more; it rolls out along the ground, comes apart and is gone. t: how far gone
function cloud(t) {
  const W = 184, H = 154, I = new Img(W, H), R = PAL.FOES_BEASTS_RAW.scorp.map(num), oy = 142, my = -115, reach = [44, 92, 118, 127, 134, 140][t], big = [0.62, 1, 1.12, 1.02, 0.84, 0.56][t], h = (i, j) => hash(i, j, 47), HD = [[0.2, 0.3, 1], [0.5, 0.34, 1], [0.9, 0.42, 1], [0.06, 0.62, 1], [0.36, 0.64, 1.1], [0.68, 0.68, 1], [0.98, 0.74, 0.9], [0.02, 0.92, 0.9], [0.24, 0.96, 1.1], [0.47, 0.92, 0.8], [0.6, 0.86, 1.1], [0.78, 1, 0.7], [0.9, 0.96, 0.9], [0.66, 1.04, 0.6]];
  const px = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < oy) I.d[y * W + x] = R[c]; }, heads = [];
  HD.forEach(([a, d, m], i) => { if (t === 0 && i % 2) return; if (t > 2 && d < [0, 0, 0, 0.4, 0.66, 0.8][t]) return; if (t > 3 && h(i, 8) < 0.3) return; const g = (a * 0.98 + 0.08 * (h(i, 3) - 0.5)) * 1.03, up = max(0, t - 2) * (2 + 5 * h(i, 9)), r = (9 + 9 * d + 5 * h(i, 5)) * big * m; let x = 6 + cos(g) * reach * d * 0.92, y = oy + my + sin(g) * reach * d * 1.08 - up; if (y > oy - r * 0.55) { x += (y - oy + r * 0.55) * 0.6; y = oy - r * 0.55; } heads.push([x, y, r, i]); });
  // the jet, streaked
  if (t < 3) for (let x = 0; x < [40, 52, 30][t]; x++) { const c = my + x * 0.5, w = 1.6 + x * [0.26, 0.24, 0.12][t]; for (let y = ceil(c - w); y <= c + w; y++) { const e = (y - c) / w, q = vnoise(x * 0.07 - t * 2, e * 3, 17); if (q < 0.2 + x * 0.004) continue; px(x + 6, y + oy, e > 0.6 ? 2 : q > 0.62 && e < 0.4 ? 5 : e < 0 ? 4 : 3); } }
  const puff = (x, y, r, i, top) => { for (let b = -ceil(r * 1.2); b <= r * 1.2; b++) for (let a = -ceil(r * 1.2); a <= r * 1.2; a++) { const g = Math.atan2(b, a), e = r * (0.94 + 0.14 * vnoise(cos(g) * 1.9 + i * 3, sin(g) * 1.9 + 5, 9)), u = hypot(a, b) / e; if (u > 1) continue; const X = round(x + a), Y = round(y + b), l = hypot(a + e * 0.3, b - e * 0.52) / e, dk = hypot(a - e * 0.34, b + e * 0.42) / e; if (t > 2 && vnoise(X * 0.15, Y * 0.17, 13) < (t - 2) * 0.15 + u * 0.08) continue; px(X, Y, l > 1.42 && r > 6 ? 6 : l > 1.2 ? 5 : l > 0.9 ? 4 : !top && dk > 1.24 ? 2 : 3); } };
  heads.sort((p, q) => p[1] - q[1]); for (const [x, y, r, i] of heads) { puff(x, y, r, i, 0); const n = 3 + floor(h(i, 11) * 3) + (r > 17 ? 2 : 0); for (let j = 0; j < n; j++) { const g = (-160 + (230 * (j + 0.1 + 0.8 * h(i, 20 + j))) / n) * rad, q = r * (0.26 + 0.34 * h(i, 30 + j)), o = r * (0.6 + 0.34 * h(i, 40 + j)); puff(x + cos(g) * o, y + sin(g) * o, q, i * 7 + j, 1); } }
  // flecks of it flung out before
  if (t < 4) for (let i = 0; i < 9; i++) { const a = 0.04 + h(i, 21) * 0.92, r = reach * (1.04 + 0.2 * h(i, 22)), x = round(6 + cos(a) * r), y = round(oy + my + sin(a) * r * 1.12); if (y > oy - 3) continue; for (const [p, q] of [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]].slice(0, 3 + (i % 3))) px(x + p, y + q, 4); }
  tidy(I, t > 2 ? 12 : 3); return [I, 6, oy];
}
// what is too small to be a puff of anything goes
function tidy(I, n) { const { w, h, d } = I, S = new Uint8Array(w * h); for (let k = 0; k < w * h; k++) { if (!d[k] || S[k]) continue; const Q = [k]; S[k] = 1; for (let i = 0; i < Q.length; i++) { const q = Q[i], x = q % w; for (const [a, b] of [[1, 0], [-1, 0], [0, w], [0, -w]]) { const m = q + a + b; if (m < 0 || m >= w * h || (a && ((x + a) < 0 || x + a >= w)) || S[m] || !d[m]) continue; S[m] = 1; Q.push(m); } } if (Q.length < n) for (const q of Q) d[q] = 0; } }
// the box grows again on its plinth: a ball, a ball with ideas, a hound
function shoot(k) { return loose(80, 70, 40, 62, (add) => add('b', k ? [ell([-4, -13, 0], [13, 13, 10], frameOf([0, 0, 0], 0, 0), 0), ell([8, -24, 0], [9, 10, 8], frameOf([0, 0, 0], 0, 0), 4), ell([13, -34, 0], [6, 6, 5], frameOf([0, 0, 0], 0, 0), 3)] : [ell([0, -9, 0], [12, 10, 10], frameOf([0, 0, 0], 0, 0), 0)], leaf(3)), { floor: 0, rim: 2, tidy: 2 }); }

void clamp; const DOWN = new Map(); for (const [R, n] of [[WIG, 1], [GOLD, 1], [PAL.FOES_GARRISON_RAW.brass, 1], [PAL.FOES_GARRISON_RAW.steel, 1], [RED, 1], [PAL.ARMS.ebony, 0]]) R.forEach((c, i) => DOWN.set(num(c), num(R[max(0, i - n)])));
const dim = (F) => { const d = F.img.d; for (let i = 0; i < d.length; i++) if (d[i] && DOWN.has(d[i] | 0)) d[i] = DOWN.get(d[i] | 0); return F; };
const BIG = { size: [220, 110, 90, 98] };
export function kit(pk) {
  put(pk, 'sit', hound({})); put(pk, 'sitw', hound({ wig: 1, al: 1 })); put(pk, 'stir0', hound({ c: [9, 28], nk: 82, hd: 2, al: 1, ear: 5 }), 'stir'); put(pk, 'stir1', hound({ c: [10, 26], nk: 66, hd: 10, al: 1, ear: -2, tl: 130 }), 'stir'); put(pk, 'crouch', hound({ c: [12, 17], h: [-11, 16], nk: 40, hd: 0, feet: [[22, 0], [18, 0], [-2, 0], [-6, 0]], sit: 0, al: 1, ear: 8, tl: 175 }));
  for (let i = 0; i < 6; i++) { put(pk, 'run' + i, hound(runs(i)), 'run'); put(pk, 'runw' + i, hound(runs(i, { bears: 'wig', jaw: 8, nk: 52, hd: 12 }), BIG), 'runw'); put(pk, 'runb' + i, hound(runs(i, { bears: 'blade', jaw: 10, nk: 36, hd: 2 }), { size: [300, 110, 130, 98] }), 'runb'); }
  [[0, 0], [-4, 1], [-9, 3]].forEach(([x, y], i) => put(pk, 'tug' + i, hound({ c: [9 + x * 0.6, 21 - y], h: [-12 + x, 13 - y * 0.6], nk: 32 + i * 3, hd: 14 + i * 5, feet: [[19, 1], [15, 0], [-8, 0], [-12, 0]], sit: 0, al: 1, ear: 8, jaw: 7, tl: 150 + i * 14 }), 'tug'));
  put(pk, 'leap', hound(runs(4, { nk: 46, hd: 14, jaw: 18 }))); put(pk, 'fall', hound(runs(0, { c: [14, 26], h: [-10, 32], feet: [[26, 12], [30, 14], [-22, 18], [-16, 20]], nk: 30, hd: -14 }), {}));
  put(pk, 'stand', hound({ c: [13, 28], h: [-13, 26], nk: 58, hd: 6, feet: [[15, 0], [11, 0], [-13, 0], [-17, 0]], sit: 0, al: 1, tl: 120 })); put(pk, 'standw', hound({ c: [13, 28], h: [-13, 26], nk: 50, hd: 14, feet: [[15, 0], [11, 0], [-13, 0], [-17, 0]], sit: 0, al: 1, bears: 'wig', tl: 100 }, BIG)); put(pk, 'bow', hound({ c: [14, 20], h: [-12, 26], nk: 14, hd: -20, feet: [[24, 0], [20, 0], [-13, 0], [-17, 0]], sit: 0, al: 1, tl: 110 }));
  put(pk, 'lie0', hound({ c: [12, 12], h: [-12, 12], nk: 40, hd: 0, feet: [[27, 0], [23, 0], [-1, 0], [-6, 0]], sit: 1, al: 1, tl: 185 }), 'lie'); put(pk, 'lie1', hound({ c: [12, 11], h: [-12, 11], nk: 8, hd: -10, feet: [[27, 0], [23, 0], [-1, 0], [-6, 0]], sit: 1, al: 0, tl: 190 }), 'lie');
  put(pk, 'bush', loose(90, 50, 45, 44, (add) => add('b', [ell([-10, -10, 0], [16, 12, 11], frameOf([0, 0, 0], 0, 0), 0), ell([9, -9, 0], [15, 10, 10], frameOf([0, 0, 0], 0, 0), 5), ell([22, -5, 2], [9, 6, 7], frameOf([0, 0, 0], 0, 0), 4)], leaf(9)), { floor: 0, rim: 2, tidy: 2 })); put(pk, 'shoot0', shoot(0), 'shoot'); put(pk, 'shoot1', shoot(1), 'shoot');
  for (let i = 0; i < 8; i++) put(pk, 'spin' + i, spin(i * 45), 'spin'); put(pk, 'stuck', loose(200, 60, 188, 30, (add) => { const d = V.unit([1, 0.05, 0]); half(add, 'S', V.mul(d, -100), d, [0, 1, 0], [0, 0, 1]); }, {})); put(pk, 'stood', loose(60, 210, 30, 200, (add) => { for (const k of [1, -1]) { const a = (-90 + k * 0.8) * rad, d = [cos(a), -sin(a), 0]; half(add, k > 0 ? 'P' : 'M', [0, -124, k * 2.2], d, [k, 0, 0], [0, 0, 1], k > 0 ? 0 : -0.08); } })); [100, 60, 20, -20, -56].forEach((a, i) => put(pk, 'drop' + i, lone(a), 'drop')); [-76, -64].forEach((a, i) => put(pk, 'in' + i, dim(planted(a))));
  { const F = loose(150, 230, 75, 220, (add) => chair(add, 0)); put(pk, 'chair', F); } for (let i = 0; i < 4; i++) pk.put('coin' + i, ...coin(i * 45), 'coin'); for (let i = 0; i < 6; i++) pk.put('ducats' + i, ...ducats(i), 'ducats');
  for (let i = 0; i < 6; i++) pk.put('choo' + i, ...cloud(i), 'choo'); put(pk, 'wigk', dim(loose(110, 100, 52, 92, (add) => periwig(add, (f, u, r = 0) => [f * 0.74 + u * 0.12 + 4, -15 - u * 0.68, r * 0.74], (f, u, r = 0) => [f * 1.05 + 4, -3 - (50 - u) * 0.12, r * 0.6], 0.72, 0, 'p'))));
  put(pk, 'pouch', dim(loose(50, 30, 25, 25, (add) => add('p', [ell([0, -6, 0], [11, 7, 9], frameOf([0, 0, 0], 0, 0), 0), cone([8, -6, 2], [15, -4, 4], 4, 6, 3)], (q, n, v) => ({ R: RED, v: v + 0.02, cuts: [0.14, 0.3, 0.5, 0.72, 0.9], d: abs(q[0] - 10) < 1.3 ? 1 : 0 }))))); [0, 60, 120].forEach((a, i) => put(pk, 'cup' + i, loose(28, 28, 14, 14, (add) => { const f = frameOf([0, 0, 0], 0, 0, [0, 0, 0], 0), g = a * rad, u = [sin(g), -cos(g), 0]; void f; add('c', [cone(V.mul(u, -4), V.mul(u, 4), 5, 6.2, 0)], (q, n, v) => { const t = V.dot(q, u); return t > 3 || (t < -2 && t > -3.4) ? gilt(0.2)(q, n, v) : { R: PAL.FOES_DEAD_RAW.porcelain, v: v * 0.9 + 0.2, cuts: [0.08, 0.2, 0.36, 0.56, 0.8] }; }); }, {}), 'cup'));
}
void noise; void min; void round; void ceil; void PI; void sin;
