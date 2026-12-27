// The Rimehowl, made again (27 December 2026): the wolf of the frozen Requiem, steel-blue, with the winter in his coat: hackles of rime, icicles for a
// beard, ice at his fingers' ends, a blue stone on his breast. He is cold, he is always cold, and he stands like it, with his shoulders up round his
// ears. The wolf is _pack.mjs's, on the Gorehide's bones.
import { pack, V, C, clamp, lerp, hash, rad, skinAt, cone, mix, INK } from './_pack.mjs';
import { Img, ink, crv } from './_beast.mjs';
import * as PAL from '../../../palette.mjs';
const { FOES_BEASTS: BE, FOES_GARRISON: FG, ENV } = PAL;
const FR = FG.frost, COAT = FG.steel.slice(0, 6), LEATHER = [FG.nightblue[0], FG.nightblue[1], FG.nightblue[2], FG.nightblue[3], FG.nightblue[4], FG.nightblue[4]], ICE = [FR[2], FR[3], FR[4], FR[5]], GEM = [FG.oath[0], FG.oath[1], FG.oath[2], FG.oath[3], FG.oath[4]];
const IDLE = { b: [-13.4, 37.6], yaw: 29, cy: 8, pp: 7, cp: 31, nk: 6, ny: -6, hd: 15, hy: -8, hr: 0, jaw: 12, ear: 0.2, br: 0.3,
  fN: [-22, 0, 56], fF: [12.4, 0, 47], aN: [17, -27, 11], aF: [22, -25, -6], hN: [38, 1.3, 0.5], hF: [30, 1.3, 0.5], tl: [-34, -46, 40], wind: 0 };

const put = (L, Q, P, rows, z = 5) => { const [X, Y] = Q.at(P); rows.forEach((r, y) => r.forEach(([x, c]) => { const k = (Y + y) * Q.W + X + x; if (Q.g[k] && Q.z[k] > P[2] + z) return; L.d[k] = c; (Q.keep ??= new Set()).add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = P[2]; } })); };
function stone(L, Q, S) { const P = S.neck.at(-1, -13.4, 5), [z, a, b, c, d] = GEM;   // the blue stone, on a thong
  put(L, Q, [P[0], P[1] - 1, P[2]], [[[-3, INK], [-2, INK], [-1, INK], [0, INK], [1, INK], [2, INK], [3, INK]], [[-3, INK], [-2, b], [-1, c], [0, d], [1, c], [2, b], [3, INK]], [[-3, INK], [-2, a], [-1, d], [0, c], [1, b], [2, a], [3, INK]], [[-2, INK], [-1, c], [0, b], [1, a], [2, INK]], [[-2, INK], [-1, b], [0, b], [1, a], [2, INK]], [[-1, INK], [0, a], [1, INK]], [[0, INK]]], 7); }
// the beard: icicles off the chin and along the jaw; bd how long; past 2 it goes down to the floor and stands there
function beard(L, Q, S) {
  const { p, jaw: j } = S, bd = p.bd ?? 1, stuck = bd > 2; const one = (a, r, l, w, z = 0) => { const P = j.at(a, -8.2, r), q = [P[0], stuck && l > 6 ? -1 : P[1] + l * bd, P[2] + z]; Q.spike(L, [V.add(P, [0, -1.5, 0]), [P[0], (P[1] + q[1]) / 2, q[2]], q], w, ICE, { base: 2, up: 5 }); };
  if (!stuck) { one(8, 3.4, 5, 3.2); one(11.6, 3.2, 8.4, 3.6); one(20.6, 1.6, 5.6, 3); one(15.6, 3, stuck ? 9 : 11.4, 4.2); one(18, 2.6, 7.6, 3.2, 1); }
  if (stuck) {
    const { W, OX, OY } = Q, px = new Set(), put1 = (x, y, c) => { const X = Math.floor(x + OX), Y = Math.floor(y + OY); if (Y >= OY || Y < 0) return; const k = Y * W + X; L.d[k] = c; Q.g[k] = -1; Q.z[k] = 40; (Q.keep ??= new Set()).add(k); px.add(k); };
    for (const [a, w] of [[8.4, 4], [14.6, 5], [20.4, 4]]) { const P = j.at(a, -8.6, 2.4), n = Math.round(-P[1]) + 1; for (let y = 0; y < n; y++) { const v = y / n, e = Math.abs(v - 0.52) < 0.28 ? 0 : 1, x = Math.round(P[0]) - (w >> 1), c = (i) => (i >= w + e - 1 ? FR[5] : i >= w - 2 ? FR[4] : FR[3]); for (let i = -e; i < w + e; i++) put1(x + i, -n + y + 1, y % 9 === 4 && i < w - 1 ? FR[4] : c(i)); } }
    const M = j.at(14.6, -8, 2)[0]; for (let y = 0; y < 5; y++) for (let x = -14 + y * 2; x <= 14 - y * 2; x++) put1(M + x, -1 - y, x > 5 - y ? FR[5] : x > -6 + y ? FR[4] : FR[3]);
    for (const k of [...px]) for (const q of [k - 1, k + 1, k - W, k + W]) if (!px.has(q) && q < OY * W) { L.d[q] = INK; Q.keep.add(q); if (!Q.g[q]) { Q.g[q] = -1; Q.z[q] = 40; } }
    return; }
  if (false) { const P = j.at(16, -8, 2), n = Math.round(-P[1]); for (let i = 0; i < 5; i++) { const x = P[0] + [-7, 7, -3, 4, 0][i], h = [5, 6, 9, 10, 13][i]; Q.spike(L, [[x, -0.5, P[2] + 2 + i], [x + (x - P[0]) * -0.12, -h, P[2] + 2 + i]], [5, 5, 6, 6, 7][i], ICE, { base: 2, up: 6 }); } }
}
// what he breathes: it goes down to the flags and runs along them as a hedge of ice, every blade of it rooted in the floor and leaning the way it is
// going, tallest in front; and then it drops, and leaves its stumps standing
function frost(L, Q, S) {
  const { W, OX, OY } = Q, m = S.head.at(22, -6, 0), fr = S.p.fr, fk = S.p.fk || 0, x0 = m[0] + 4, X = lerp(x0 + 22, 128, fr), was = L.d.slice(), mine = new Set();
  const set = (x, y, c) => { const i = Math.floor(x + OX), j = Math.floor(y + OY); if (i < 1 || j < 0 || i >= W - 1 || j >= OY) return; const k = j * W + i; if (was[k]) return; L.d[k] = c; mine.add(k); };
  const out = (px) => { const add = []; for (const k of px) for (const q of [k - 1, k + 1, k - W, k + W]) if (!px.has(q) && q < OY * W && !was[q]) add.push(q); for (const q of add) { L.d[q] = INK; mine.add(q); } };
  if (fk < 0.4) { const px = new Set(); for (let i = 0; i <= 26; i++) { const u = i / 26, x = lerp(m[0] - 1, x0 + 15, u), y = lerp(m[1] - 1, -7, Math.pow(u, 0.8)), r = 2 + u * 5; for (let v = -Math.ceil(r); v <= Math.ceil(r); v++) if (Math.abs(v) <= r) { const q = v / r, k = Math.floor(y + v + OY) * W + Math.floor(x + OX); set(x, y + v, q < -0.45 + 0.3 * Math.sin(i * 1.1) ? FR[5] : q < 0.3 + 0.3 * Math.sin(i * 0.9 + 2) ? FR[4] : FR[3]); if (!was[k]) px.add(k); } } out(px); }
  const n = Math.max(2, Math.round((X - x0) / 9.5)), B = []; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(x0 + 2, X - 7, u), back = X - x, tall = (back < 24 ? 25 - back * 0.16 : 13 + hash(i, 3, 5) * 6) * (1 - fk) + fk * (5 + hash(i, 2, 9) * 3); B.push([x, tall * (0.92 + hash(i, 6, 1) * 0.12), 6 - fk * 2, tall * (0.54 - fk * 0.3)]); }
  for (let i = 0; i < n - 1; i++) { const [x, h, w, ln] = B[i]; B.push([x + 4.6, h * 0.55, 4.6 - fk * 1.6, ln * 0.7, 1]); }   // the small ones before the great
  for (const [x, h, w, ln] of B) { const px = new Set(), H2 = Math.round(h); for (let y = 0; y < H2; y++) { const q = 1 - y / H2, c = x + ln * Math.pow(y / H2, 1.25), l = c - w * q, r = c + w * q, ridge = c + w * q * 0.1; for (let a = Math.round(l); a <= Math.round(r); a++) { const j = -1 - y; set(a, j, a > ridge ? (a > ridge + 1.6 && y < H2 * 0.3 ? FR[4] : FR[5]) : a > ridge - 2 ? FR[3] : y < H2 * 0.45 ? FR[2] : FR[3]); const k = Math.floor(j + OY) * W + Math.floor(a + OX); if (!was[k]) px.add(k); } } out(px); }
  for (let k = OY * W; k < W * Q.H; k++) L.d[k] = 0;
}
// what he takes in first: the cold off the flags, along the floor to him and up into his mouth
function wisps(L, Q, S) {
  const { W, OX, OY } = Q, m = S.head.at(24, -6.4, 0), t = S.p.suck, was = L.d.slice(), set = (x, y, c) => { const X = Math.floor(x + OX), Y = Math.floor(y + OY), k = Y * W + X; if (X > 0 && X < W - 1 && Y >= 0 && Y < OY && !was[k]) L.d[k] = c; };
  const at = ([a, b, c, d], u) => { const q = 1 - u; return [0, 1].map((i) => q * q * q * a[i] + 3 * q * q * u * b[i] + 3 * q * u * u * c[i] + u * u * u * d[i]); };
  for (const [n, [far, lie, bow]] of [[92, -3, 0], [74, -10, 6], [58, -20, 10]].entries()) { const C4 = [[m[0] + far, lie], [m[0] + far * 0.55, lie + 1], [m[0] + 14 + bow, lie], [m[0], m[1]]]; let l = 0, q = at(C4, 0);
    const P = []; for (let i = 1; i <= 400; i++) { const r = at(C4, i / 400); l += Math.hypot(r[0] - q[0], r[1] - q[1]); q = r; P.push([r, l]); } const end = l;
    for (const [[x, y], d] of P) { const left = end - d, run = (left + t * 5 + n * 6) % 15; if (run > 10.4 && left > 8) continue; if (d < 12 - t * 2) continue; const c = left < 6 ? FR[5] : left < end * 0.45 ? FR[3] : FR[2]; set(x, y, c); if (left < end * 0.62) set(x, y + 1, left < 6 ? FR[4] : FR[2]); } }
  // chips of ice off the flags, going the same way
  for (const [x, y] of [[[70, 50, 30], -5], [[52, 32, 16], -15], [[88, 72, 52], -11], [[36, 20, 8], -26]].map(([a, b]) => [m[0] + a[t - 1], b - (3 - 1) * (t > 2 ? 3 : 0)])) { for (const [a, b, c] of [[0, 0, 4], [1, 0, 5], [0, 1, 3], [1, 1, 3], [2, 0, 4], [1, -1, 4]]) set(x + a, y + b, FR[c]); for (const [a, b] of [[-1, 0], [-1, 1], [0, 2], [1, 2], [2, 1], [3, 0], [2, -1], [1, -2], [0, -1]]) set(x + a, y + b, INK); }
}
// a dart of ice, at one of sixteen angles: a hard long splinter, lit down one side, three flakes of rime behind it
function dart(a) {
  const L = new Img(34, 34), c = Math.cos(a), s = Math.sin(a), lx = 0.5, ly = -0.86, sd = (-s * lx + c * ly) > 0 ? 1 : -1;
  for (let y = 0; y < 34; y++) for (let x = 0; x < 34; x++) { const dx = x + 0.5 - 17, dy = y + 0.5 - 17, u = dx * c + dy * s, v = (-dx * s + dy * c) * sd, w = u > 0 ? 3.1 * (1 - u / 11.5) : 3.1 * (1 + u / 9); if (u > 11 || u < -9 || Math.abs(v) > w) continue; L.d[y * 34 + x] = v > w * 0.25 ? FR[5] : v > -w * 0.4 ? FR[4] : FR[3]; }
  for (const [u, v] of [[-11, 1.6], [-13.4, -1.4]]) for (const [i, j] of [[0, 0], [1, 0], [0, 1]]) { const x = Math.floor(17 + u * c - v * s) + i, y = Math.floor(17 + u * s + v * c) + j; L.d[y * 34 + x] = i || j ? FR[3] : FR[5]; }
  ink(L); return { img: L, ox: 17, oy: 17 };
}
// rolled up in the snow, as the sledge dogs lie: a ball of him, his tail round over his nose, and every splinter on his back on end. (Laid by hand: no
// skeleton of mine rolls up so small.)  ball: { h: how high he is with breath, sp: how far the ice stands, eye: 0 shut 1 a slit 2 open, dx }
function ball(p, W, H, OX, OY) {
  const { h = 0, sp = 1, eye = 1, dx = 0 } = p.ball, L = new Img(W, H), cx = -2 + dx, ry = 23 + h, cy = -ry + 2, rx = 29 - h * 0.4;
  const lay = (px) => { for (const k of px.keys()) for (const q of [k - 1, k + 1, k - W, k + W]) if (!px.has(q) && L.d[q]) L.d[q] = INK; for (const [k, c] of px) L.d[k] = c; }, key = (x, y) => (Math.floor(y + OY)) * W + Math.floor(x + OX);
  const spike = (x, y, a, l, w) => { const px = new Map(), c = Math.cos(a), s = Math.sin(a), side = (-s * 0.6 - c * 0.8) > 0 ? 1 : -1; for (let Y = -l - 4; Y <= l + 4; Y++) for (let X = -l - 4; X <= l + 4; X++) { const u = (X * c + Y * s) / l, v = (-X * s + Y * c) * side, r = (w / 2) * (1 - Math.max(0, u)); if (u < -0.12 || u > 1 || Math.abs(v) > r + 0.25 || y + Y > -1) continue; px.set(key(x + X, y + Y), u < 0.12 ? FR[2] : v > r * 0.12 ? FR[5] : v > -r * 0.45 ? FR[4] : FR[3]); } lay(px); };
  const on = (d, k = 1) => [cx + Math.cos(d * rad) * rx * k, cy + Math.sin(d * rad) * ry * k];
  for (const [d, l, w] of [[188, 9, 8], [207, 12, 9], [226, 11, 9], [245, 14, 10], [264, 12, 9], [283, 14, 10], [303, 10, 9], [321, 9, 8]]) { const [x, y] = on(d, 0.9); spike(x, y, (d - 9) * rad, Math.round((l + 2.5) * sp), w); }
  { const px = new Map(); for (let y = Math.floor(cy - ry); y < 0; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v > 1) continue; const a = Math.atan2(v, u), n = Math.sqrt(1 - u * u - v * v), fur = Math.abs(((a * 3.4 + Math.hypot(u, v) * 2.2) % 1 + 1) % 1 - 0.5) * 0.3, t = 0.3 + 0.62 * (u * 0.46 - v * 0.62 + n * 0.62) - fur; px.set(key(x, y), COAT[t > 0.86 ? 4 : t > 0.58 ? 3 : t > 0.3 ? 2 : 1]); } lay(px); }
  for (const [k, row] of [[0.66, [[200, 11, 9], [224, 12, 10], [250, 13, 10], [276, 12, 10], [301, 10, 9]]], [0.34, [[196, 10, 9], [236, 12, 10], [280, 11, 9]]]]) for (const [d, l, w] of row) { const [x, y] = on(d, k); spike(x, y, (d - 14) * rad, Math.round((l + 1) * (0.7 + sp * 0.3)), w); }
  // the head, chin on the floor: the brow and the root of the muzzle, the ear laid back over it
  { const px = new Map(), X = cx + 14, Y = -21 - h * 0.6; for (let y = -13; y <= 13; y++) for (let x = -13; x <= 17; x++) { const a = (x / 12) ** 2 + (y / 11) ** 2, b = ((x - 8) / 10) ** 2 + ((y - 6) / 6.4) ** 2; if (Math.min(a, b) > 1 || Y + y > -1) continue; const t = (x * 0.5 - y * 0.9) / 13; px.set(key(X + x, Y + y), COAT[t > 0.42 ? 5 : t > 0.02 ? 4 : t > -0.5 ? 3 : 2]); } lay(px);
    const e = new Map(); for (let i = 0; i <= 15; i++) { const u = i / 15, r = 4.6 * Math.sin(Math.min(1, 0.35 + u) * Math.PI * 0.98) + 0.3, x = X - 3 - u * 14, y = Y - 8 - u * 5 + u * u * 3; for (let b = -Math.ceil(r); b <= Math.ceil(r); b++) if (Math.abs(b) <= r) e.set(key(x, y + b), b < -r * 0.2 ? COAT[4] : b < r * 0.5 ? COAT[3] : COAT[1]); } lay(e);
    const E = (x, y, c) => { L.d[key(X + x, Y + y)] = c; }; if (eye === 2) for (const [x, y, c] of [[4, -4, INK], [5, -4, INK], [6, -4, INK], [7, -4, INK], [3, -3, INK], [4, -3, GEM[3]], [5, -3, GEM[4]], [6, -3, FR[5]], [7, -3, GEM[2]], [8, -3, INK], [4, -2, GEM[2]], [5, -2, GEM[4]], [6, -2, GEM[3]], [7, -2, INK]]) E(x, y, c); else for (const [x, y, c] of [[3, -4, INK], [4, -3, INK], [5, -3, INK], [6, -3, INK], [7, -3, INK], [8, -4, INK], ...(eye ? [[5, -2, GEM[4]], [6, -2, FR[5]], [7, -2, GEM[3]], [4, -2, INK], [8, -2, INK]] : [])]) E(x, y, c); }
  // and the tail, round from behind and up over the nose, frosted to the end of it
  { const px = new Map(), G = [[cx - 31, -13], [cx - 24, -6], [cx - 6, -5.6], [cx + 14, -6.2], [cx + 27, -10], [cx + 32, -18]], n = 150; for (let i = 0; i <= n; i++) { const u = i / n, q = crv(G, u * (G.length - 1)), q2 = crv(G, Math.min(1, u + 0.02) * (G.length - 1)), q1 = crv(G, Math.max(0, u - 0.02) * (G.length - 1)), dl = Math.hypot(q2[0] - q1[0], q2[1] - q1[1]) || 1, nx = (q2[1] - q1[1]) / dl, ny = -(q2[0] - q1[0]) / dl, saw = (u * 7.4) % 1, r = u < 0.72 ? 3.6 + 2.4 * Math.sin(u / 0.72 * Math.PI * 0.5) : 6 * Math.pow(1 - (u - 0.72) / 0.29, 0.8);
      for (let b = -r; b <= r + 2.6 * (1 - saw); b += 0.5) { const x = q[0] + nx * b, y = q[1] + ny * b; if (y > -0.6) continue; const v = b / r, tip = u > 0.7 + 0.07 * v + 0.05 * Math.abs(((u * 40) % 2) - 1), sh = v > 0.42 + 0.3 * saw ? 4 : v > -0.4 + 0.3 * saw ? 3 : 2; px.set(key(x, y), tip ? FR[clamp(sh + 1, 2, 5)] : COAT[sh]); } } lay(px); }
  for (const [x, y, w] of p.ball.chips || []) for (let j = 0; j < w; j++) for (let i = 0; i <= w - j; i++) L.d[key(cx + x + i, y - j)] = i > (w - j) / 2 ? FR[5] : FR[4];
  ink(L); return L;
}
const K = {
  ball,
  COAT, MANE: [FR[1], FR[2], FR[3], FR[4], FR[4], FR[5]], BIB: [FR[0], FR[1], FR[2], FR[3], FR[4], FR[5]], CLAW: [FR[2], FR[3], FR[4], FR[5]], CLAWF: [FR[1], FR[2], FR[3], FR[4]], EYE: [GEM[2], GEM[4], GEM[4]], HIDE: LEATHER, IRON: FG.steel.slice(1),
  CUT: [0.02, 0.23, 0.48, 0.8, 1.03], m: 0.9, girth: 0.98, limb: 0.97, head: 1.14, hair: 0.96, stand: 1.1, ears: 0.96, brush: 1.1, rim: FG.steel[3], smear: [GEM[1], GEM[1], GEM[2], GEM[3]], idle: IDLE,
  cuff(add, a, far) { const d = V.unit(V.sub(a.wri, a.elb)), p0 = V.mix(a.elb, a.wri, 0.6), p1 = V.mix(a.elb, a.wri, 0.96), len = V.len(V.sub(p1, p0)); add('guard' + far, [cone(p0, p1, 6.2, 5.3, 0)], { R: LEATHER, cuts: [0.04, 0.24, 0.46, 0.74, 1], dv: far ? -0.1 : 0.06, eps: 0.4, ao: 0.3, keep: (P) => { const t = V.dot(V.sub(P, p0), d); return t > -0.4 && t < len + 0.4; }, mat: (P) => { const t = V.dot(V.sub(P, p0), d); return Math.abs(t - len * 0.5) < 0.9 ? { R: FR, v: 0.7, cuts: [0, 0.1, 0.2, 0.5, 0.9] } : { dv: t < 1.5 || t > len - 1.5 ? 0.18 : 0 }; } }); },
  gear(L, Q, S, A) { const tr = Q.groups.find((q) => q && q.name === 'trunk'), { pel, che, neck } = S; A.band(L, Q, tr, pel.at(0.2, 7), pel.F, pel.N, -150, 150, 3.8, LEATHER);
    // the rime on his shoulder: a few hard splinters of it, standing out of the hair
    for (const [f, u, r, dx, dy, l, w] of [[-3, 17, 9, -0.5, -0.85, 11, 5], [-8, 13, 9, -0.8, -0.6, 10, 5], [-11, 7, 9, -0.95, -0.3, 9, 4.4], [2, 18, 8, -0.2, -1, 8, 4]]) { const { s, n } = skinAt(tr, che.at(-2, 4, 0), V.sub(che.at(f, u, r), che.at(-2, 4, 0))); if (n[2] < -0.3) continue; const hk = 1 + (S.p.hack || 0) * 0.4; Q.spike(L, [V.add(s, [-dx, -dy, 0], 2), V.add(s, [dx, dy, 0], l * hk)], w, ICE, { base: 2, up: 6 }); } },
  after(L, Q, S) { stone(L, Q, S); beard(L, Q, S); },
  gait: { pp: 1, cp: 4, nk: -5 }, fx: (L, Q, S, A) => { if (S.p.fr) frost(L, Q, S); if (S.p.suck) wisps(L, Q, S); }, shots: () => ({ dart: Array.from({ length: 16 }, (_, i) => dart(i * Math.PI / 8)) }),
  clips: ({ P, I, mix2, off }) => {
    const IN = P({ b: [-20, 37], yaw: 30, cy: 4, pp: -10, cp: 0, nk: 26, hd: 34, jaw: 26, ear: 1, br: 3.4, fN: [-27, 0, 56], fF: [9, 0, 50], aN: [-27, -13, 13, -0.9, -0.3, 0.5], aF: [-22, -18, -12, -0.9, -0.3], hN: [130, 1.7, 0.3], hF: [120, 1.7, 0.3], tl: [-34, -44, 20], hack: 1 });
    const OUT = P({ b: [-16, 26], yaw: 24, cy: 0, pp: 34, cp: 66, nk: -8, hd: 24, jaw: 34, ear: 0.9, br: 0.2, fN: [-34, 0, 56], fF: [0, 0, 42], gN: [18, 0, 3], gF: [28, 0, -3], hN: [6, 1.5, 0.16], hF: [4, 1.5, 0.16], tl: [-10, -20, -30] });
    const STUCK = P({ bd: 3, b: [-21, 30], yaw: 26, cy: 2, pp: 26, cp: 58, nk: -14, hd: 18, jaw: 5, ear: 0.9, br: 0.6, fN: [-32, 0, 52], fF: [0, 0, 40], gN: [10, 0, 4], gF: [22, 0, -4], hN: [4, 1.3, 0.2], hF: [4, 1.3, 0.2], tl: [-20, -20, -30] });
    const BOX = [-29, -50, 60, 50];
    const CHILL = P({ b: [-15, 36.6], cp: 27, nk: 24, hd: -8, jaw: 6, br: 2.4, ear: 0.7, aN: [2, -27, 14, -0.8, 0.3], aF: [14, -28, -8], hN: [66, 1.6, 0.4], hF: [50, 1.6, 0.4], tl: [-36, -44, 10] });
    return {
      // he breathes quick and shallow, his shoulders up, and every so often a shudder goes through him
      idle: { loop: 1, keys: () => [[6, I], [6, off({ b: [0.2, 0.7], br: 0.9, cp: -1.2, nk: 1, aN: [0.8, 1.6, 0], aF: [-0.6, 1.4, 0], tl: [2, 8, -30] })], [7, off({ b: [0.3, 1], br: 1.5, cp: -2, nk: 2, hd: -1, jaw: 3, aN: [1.2, 2.2, 0], aF: [-1, 2, 0], hN: [-5, 0.1, 0], hF: [5, 0.1, 0], tl: [4, 14, -54] })], [6, off({ b: [0.1, 0.3], br: 0.5, cp: 0.4, nk: 0.4, jaw: 5, aN: [0.6, 0.6, 0], aF: [-0.4, 0.4, 0], tl: [3, 8, -60] })], [6, off({ b: [-0.2, -0.5], br: 0, cp: 1.6, nk: -1.6, hd: 1.4, jaw: 2, aN: [0.6, -0.8, 0], aF: [-0.6, -1.2, 0], hN: [4, -0.1, 0.1], tl: [0, 0, -34] })], [7, off({ b: [-0.2, -0.7], br: -0.4, cp: 2, nk: -2.4, hd: 2, aN: [0.4, -1.4, 0], aF: [-0.6, -1.6, 0], hN: [5, -0.1, 0.1], hF: [-3, -0.1, 0.1], tl: [-2, -6, -10] })]] },
      // two darts of ice off his breath, as he always had them
      volley: { keys: () => [[6, mix2(I, CHILL, 0.55)], [7, CHILL], [18, P({ b: [-16, 36], nk: 30, hd: -14, br: 3, cp: 23, jaw: 18, tl: [-40, -40, 0] }, CHILL)], [6, P({ b: [-8, 35], cp: 38, pp: 14, nk: 8, hd: 4, jaw: 38, ear: 1, br: 0, fN: [-24, 0, 70], fF: [15, 0, 46], aN: [-6, -26, 14, -0.9, 0.2], aF: [8, -26, -8], hN: [90, 1.6, 0.3], hF: [70, 1.6, 0.3], tl: [-14, -10, -10] })], [7, P({ b: [-10, 35], cp: 37, nk: 6, hd: 9, jaw: 24, aN: [4, -28, 13], aF: [16, -23, -7], hN: [60, 1.4, 0.4], hF: [40, 1.4, 0.4] })], [9, mix2(P({ b: [-12, 36] }), I, 0.4)]] },
      // new: a breath as long as he is, and then all of it along the floor
      inhale: { keys: () => [[5, mix2(I, IN, 0.55)], [7, P({ br: 2, cp: 4, nk: 22, suck: 1 }, IN)], [8, P({ suck: 2 }, IN)], [11, P({ b: [-21.6, 36.4], br: 5, cp: -6, nk: 32, hd: 30, jaw: 30, aN: [-29, -8, 13, -0.9, -0.3, 0.5], aF: [-25, -13, -12, -0.9, -0.3], tl: [-40, -50, 0], suck: 3 }, IN)]] },
      breath: { keys: () => [[4, P({ fr: 0.24 }, OUT)], [4, P({ fr: 0.5, b: [-15.6, 25.6] }, OUT)], [4, P({ fr: 0.78, jaw: 36 }, OUT)], [6, P({ fr: 1, b: [-15.6, 25.6], jaw: 36 }, OUT)], [5, P({ fr: 1, fk: 0.45, jaw: 26 }, OUT)], [5, P({ fr: 1, fk: 0.8, jaw: 12, bd: 1.6 }, OUT)]], hit: { 0: [26, -20, 32, 20], 1: [26, -24, 58, 24], 2: [30, -26, 80, 26], 3: [40, -26, 90, 26] } },
      // and what comes of it: his beard has frozen to the flags. He puts his back into it
      spent: { loop: 1, keys: () => [[9, STUCK], [6, P({ b: [-24, 32], cp: 54, nk: -8, hd: 14, fN: [-36, 0, 60], jaw: 2, ear: 1 }, STUCK)], [6, P({ b: [-26, 32.6], cp: 52, nk: -5, hd: 12, hr: 6, fN: [-37, 0, 62], jaw: 2, ear: 1, br: 1.2, tl: [-34, -10, 10] }, STUCK)], [6, P({ b: [-25, 32.2], cp: 53, nk: -6, hd: 12, hr: -6, fN: [-36, 0, 60], jaw: 2, ear: 1, br: 1.4, tl: [-30, -14, 16] }, STUCK)], [9, P({ b: [-20, 29], cp: 60, nk: -15, hd: 19, br: 0, jaw: 8, ear: 0.7 }, STUCK)]] },
      // it goes, and he with it
      snap: { keys: () => [[4, P({ bd: 0.5, b: [-28, 28], pp: -20, cp: -20, nk: 34, hd: -20, jaw: 26, ear: 1, br: 1, fN: [-10, 9, 20], fF: [6, 14, 10], aN: [18, 6, 14, -0.4, 0.9], aF: [26, 14, -8], hN: [-30, 1.7, 0.3], hF: [-40, 1.6, 0.3], tl: [-8, 10, 10] }), -3], [9, P({ bd: 0.5, shut: 1, flat: 1, b: [-20, 17], yaw: 38, cy: 2, pp: -8, cp: 6, nk: 8, hd: 26, hr: 8, jaw: 14, ear: 1, fN: [-2, 0, 12], fF: [16, 0, 14], aN: [10, -32, 12, -0.9, 0.1, 0.5], aF: [14, -30, -5], hN: [76, 0.9, 0.5], hF: [70, 0.9, 0.5], tl: [6, -14, -14] })], [6, P({ bd: 0.7, b: [-18, 28], cp: 36, pp: 14, nk: 2, hd: 20, jaw: 8, fN: [-24, 0, 44], fF: [6, 0, 42] })]] },
      // sat down hard, and seeing two of everything
      daze: { loop: 1, keys: () => { const D = P({ bd: 0.7, shut: 1, flat: 1, b: [-20, 17], yaw: 38, cy: 2, pp: -8, cp: 6, nk: 8, hd: 26, hr: 14, jaw: 16, ear: 1, fN: [-2, 0, 12], fF: [16, 0, 14], aN: [10, -32, 12, -0.9, 0.1, 0.5], aF: [14, -30, -5], hN: [76, 0.9, 0.5], hF: [70, 0.9, 0.5], tl: [6, -14, -14] }); return [[9, D], [8, P({ hr: 4, cp: 10, hd: 36, b: [-20.4, 16.6] }, D)], [9, P({ hr: -14, cp: 3, hd: 28, hy: -6, br: 1 }, D)], [8, P({ hr: -4, cp: -3, hd: 12, nk: 16, br: 1.4, jaw: 26 }, D)]]; } },
      // the guard: tail over his nose, the rime on end, and he will wait for the weather to pass
      curlin: { keys: () => [[4, P({ b: [-18, 26], cp: 60, pp: 26, nk: -14, hd: 24, jaw: 4, ear: 0.7, fN: [-24, 0, 36], fF: [2, 0, 34], gN: [12, 0], gF: [22, 0], hN: [4, 1.2, 0.2], hF: [4, 1.2, 0.2], tl: [10, 20, 20] })], [5, P({ ball: { h: -3, sp: 0.6 }, box: BOX })]] },
      curl: { loop: 1, keys: () => [[10, P({ ball: {}, box: BOX })], [9, P({ ball: { h: 1, sp: 1.06, eye: 0 }, box: BOX })], [10, P({ ball: { h: 2, sp: 1.1, eye: 0 }, box: BOX })], [9, P({ ball: { h: 1, sp: 1.04 }, box: BOX })]] },
      curlhit: { keys: () => [[4, P({ ball: { h: -3, sp: 1.3, eye: 2, dx: -3, chips: [[36, -40, 4], [27, -56, 3], [44, -24, 3]] }, box: BOX }), 0], [8, P({ ball: { h: 0, sp: 1.2, eye: 2, dx: -1, chips: [[42, -36, 3], [32, -60, 2]] }, box: BOX })]] },
    };
  },
};
const W = pack(K);
export const { solve, draw, clipOf, NAMES, bakeKind } = W; export { IDLE };
