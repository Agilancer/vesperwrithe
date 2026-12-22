// The Bracken Ram, made again: an old hill ram who has stood so long in the wet of the Gallowswood that it has taken root in
// him. A barrel on four thin black legs, a fleece in hanging locks, moss along his spine and bracken grown up out of it, a dark face with
// a Roman nose and a gold eye, and the horn: one whole turn of it, ringed, the hardest and the palest thing on him.
import { Img, V, C, clamp, lerp, hash, rad, frameOf, axes, ik3, crv, scaled, skinAt, ell, cone, dist, Pic, rim, settle, ink, swipe, INK } from './_beast.mjs';
import { mix, pose, springs, clamp2 } from './_anim.mjs';
import * as PAL from '../../../palette.mjs';
const { FOES_GARRISON: GA, PHOBOS, ENV, FOES_BEASTS: BE, FOES_DEAD: DE } = PAL;
const WOOL = GA.burnish.slice(0, 6), FACE = GA.hide, TAN = GA.copper, HORN = PHOBOS.bone, HOOF = [DE.ebony[0], DE.ebony[1], DE.ebony[2], DE.ebony[3], DE.ebony[4], DE.ebony[5]], FERN = PHOBOS.forest, MOSS = [GA.moss[0], GA.moss[1], GA.moss[2], GA.moss[3], GA.moss[4]], RUST = ENV.bronze, GOLD = ENV.gold;
const W = 168, H = 118, OX = 72, OY = 100, CW = [0.06, 0.2, 0.36, 0.6, 0.86], CF = [0.1, 0.4, 0.7, 0.92, 1.1], CH = [0.02, 0.16, 0.38, 0.62, 0.87];
// b: the middle of the barrel [x, height]; pitch: + the forehand down; nk: the neck above level; hd: the face below level; feet [x, lift, slope of the pastern];
// fr: the lean of the fronds (their springs); wl: the sway of the fleece
export const IDLE = { b: [-8, 27.5], yaw: 18, pitch: 0, nk: 20, ny: 2, hd: 32, hy: 2, hr: 0, ear: 0, br: 0.3, fN: [6, 0, 0], fF: [15, 0, 0], bN: [-26, 0, 0], bF: [-15, 0, 0], fr: 0, wl: 0, jaw: 0 };
const L1 = 11, L2 = 10.5, B1 = 14, B2 = 13.5, HS = 1.14;
// the butt's held breath: up on his hind legs, the forefeet drawn in, the neck bowed so that the horns are between him and the man
export const REAR = { ...IDLE, b: [-13, 34], pitch: -40, nk: -12, ny: 4, hd: 62, hy: 4, br: 1.2, fN: [8, 21, -60], fF: [17, 25, -50], bN: [-21, 0, 0], bF: [-9, 0, 0], fr: 0.5, wl: 0.35, jaw: 0 };
export function solve(p) {
  const fr = frameOf([p.b[0], -p.b[1], 0], p.yaw, p.pitch), neck = frameOf(fr.at(13 - (p.nb || 0), 5), p.yaw + p.ny, p.pitch - p.nk), poll = neck.at(14, 1), hy = p.yaw + p.ny + p.hy, head = scaled(frameOf(poll, hy, p.hd, [0, 0, 0], p.hr), HS), hn = frameOf(poll, hy, p.hd - 32, [0, 0, 0], p.hr), cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad);
  const leg = (f, s, fore) => { const out = p.stiff > 0.5 && s > 0 ? 11 : 0;   // dead on his side, the near legs come out at the eye
    const top = V.add(fore ? fr.at(9.5, -3, 6 * s) : fr.at(-13, -1, 6 * s), [0, out ? 2 : 0, out]), an = [f[0] - 1.4, -(out ? 2.6 : 5.2) - f[1], 6 * s * cy + (f[0] - p.b[0]) * sy * 0.4 + out], k = out ? { mid: V.add(V.mix(top, an, fore ? 0.4 : 0.5), [fore ? 1.5 : 0, fore ? 1.4 : 1.6, 0]), end: an } : ik3(top, an, fore ? L1 : B1, fore ? L2 : B2, fore ? [1, 0, 0.2] : [-1, 0, -0.35]); return { top, knee: k.mid, fet: k.end, s, fore, tilt: f[2] }; };
  return { p, fr, neck, poll, head, hn, fN: leg(p.fN, 1, 1), fF: leg(p.fF, -1, 1), bN: leg(p.bN, 1, 0), bF: leg(p.bF, -1, 0) };
}
function trunk(S) { const { fr, neck, p } = S, b = p.br, O = [], E = (f, u, r, rs, k) => O.push(ell(fr.at(f, u, r), rs, fr, k)); E(-2, 0, 0, [19, 11.4 + b, 11 + b], 0); E(9, 0, 0, [11, 12.6, 10.6], 4); E(-14, 1.4, 0, [9.4, 10.6, 10], 4); E(7, 8, 0, [8, 6, 7], 4); O.push(cone(fr.at(10, 3), neck.at(8, -1), 11.4, 8.4, 5)); return O; }
function leg(l, S, far) {
  const O = [], k = far ? 1.04 : 1.14, d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.fet, l.knee)), c = (a, b, r, q, kk) => O.push(cone(a, b, r * k, q * k, kk));
  if (S.p.stiff > 0.5 && !far) { c(l.top, V.mix(l.top, l.knee, 0.7), 4.1, 3, 0); c(V.mix(l.top, l.knee, 0.7), l.knee, 3, 1.9, 1.4); }   // lying: nine across at the top, four at the hock
  else if (l.fore) { c(l.top, V.add(l.knee, d1, -2), 4.4, 2.6, 0); c(V.add(l.knee, d1, -1), V.add(l.knee, d2, 1), 2.7, 2.5, 1); }
  else { c(l.top, V.add(l.knee, d1, -5), 6.4, 4.2, 0); c(V.add(l.knee, d1, -5), V.add(l.knee, d1, -0.6), 4, 2.3, 1.4); c(V.add(l.knee, [-0.9, -0.6, 0]), V.add(l.knee, [-0.8, -0.4, 0]), 2, 2, 0.8); }
  c(V.add(l.knee, d2, 1), V.add(l.fet, d2, -1), 1.75, 1.75, 1); O.push(ell(l.fet, [2.5 * k, 2.2 * k, 2.4 * k], S.fr, 0.8)); return O;
}
// the head, along the face from the poll
function skull(h) { const O = [], E = (a, b, r, rs, k) => O.push(ell(h.at(a, b, r), V.mul(rs, HS), h, k)), T = (a, b, ra, rb, k) => O.push(cone(h.at(...a), h.at(...b), ra * HS, rb * HS, k)); E(3, -1, 0, [7, 6.4, 5.8], 0); T([7, 0.4, 0], [16.6, -2.4, 0], 4.8, 3.3, 3); E(12, 1.6, 0, [5.6, 2.8, 2.8], 2); E(18, -3, 0, [2.6, 2.9, 3], 1.4); for (const s of [1, -1]) { E(5, 2.6, 3.8 * s, [3.6, 1.8, 2.2], 1); E(6.4, -4.4, 3 * s, [5.6, 3.4, 2.4], 1.6); } T([4, -6, 0], [15.4, -5.6, 0], 2.6, 2, 1.2); return O; }
// the horn: out of the brow, back over the poll, down behind the cheek and forward again under the eye, a turn and a little more, standing off as it goes
const HN = 26, hornAt = (S, t, s) => { const a = (58 + t * 330) * rad, R = lerp(10.8, 6, t), c = [-0.4 + t * 2, -4 - t * 0.6], q = clamp(t / 0.3); return S.hn.at(c[0] + Math.cos(a) * R * 1.04, c[1] + Math.sin(a) * R, s * (3.8 + q * q * (3 - 2 * q) * 9 + t * 1.6)); }, hornW = (t) => (t < 0.12 ? 4.1 : lerp(4.3, 0.7, Math.pow(clamp((t - 0.12) / 0.88), 1.35)));
function horn(S, s) { const O = []; let L = 0; for (let i = 0; i < HN; i++) { const a = hornAt(S, i / HN, s), b = hornAt(S, (i + 1) / HN, s); O.push(cone(a, b, hornW(i / HN), hornW((i + 1) / HN), i ? 0.8 : 0, { L, T: i / HN })); L += V.len(V.sub(b, a)); } return O; }
export function draw(p) {
  const S = solve(p), h = S.head, G = [], add = (name, solids, o = {}) => G.push({ name, solids, eps: 0.5, ...o }), limb = (q) => { const d = V.unit(q.t === 1 ? q.d : [0, 1, 0]); return axes([0, 0, 0], V.unit(V.cross([0, 0, 1], d)), V.mul(d, -1), [0, 0, 1]); }, fc = (P, q) => (q.t === 1 ? limb(q) : S.fr);
  for (const [n, far] of [['bF', 1], ['fF', 1], ['bN', 0], ['fN', 0]]) add(n, leg(S[n], S, far), { R: FACE, cuts: CF, dv: far ? -0.14 : 0.06, facet: fc, hard: 0.4, mat: (P, n) => (n[0] > 0.42 ? { dv: 0.18 } : {}) });
  add('trunk', trunk(S), { R: WOOL, cuts: CW, facet: S.fr, hard: 0.3, eps: 1 });
  const HM = (P, n, v, q) => { const d = V.unit(q.d), t = clamp(V.dot(V.sub(P, q.a), q.d) / q.l2), L = q.L + t * Math.sqrt(q.l2), sp = lerp(4, 2.6, q.T), g = L < 1.5 || q.T > 0.84 ? 9 : L % sp; let i = 0; while (i < CH.length && v + (g === 9 || g > sp - 1.2 ? 0.05 : 0) > CH[i]) i++; return g < 1.05 ? { i: Math.max(1, i - 2), fix: 1 } : { i }; };
  add('hornF', horn(S, -1), { R: HORN, cuts: CH, dv: -0.26, mat: HM, ao: 0.3 });
  add('head', skull(h), { R: FACE, cuts: CF, facet: h, hard: 0.6, eps: 0.4, mat: (P, n, v) => { const [a, b, r] = h.inv(P); if (b > 1.8 && a > 7 && a < 17.2 && Math.abs(r) < 2 && v > 0.5) return { R: TAN, i: a > 15.6 ? 3 : v > 0.76 ? 5 : 4 }; return { dv: a > 13.4 ? 0.1 : -0.06 }; } });
  add('hornN', horn(S, 1), { R: HORN, cuts: CH, mat: HM, ao: 0.34, cast: 0.1, selfSeam: 1.6 });
  const Q = new Pic(W, H, OX, OY).cast(G).shade().broad(1, 1).tidy(2), hoofs = [['bF', 1], ['fF', 1], ['bN', 0], ['fN', 0]]; Q.seams(1.4); const L = Q.bake();
  for (const [n, far] of hoofs) hoof(L, Q, S[n], far); fleece(L, Q, S); if (p.stiff > 0.5) laid(L, Q, S); back(L, Q, S); face(L, Q, S);
  rim(L, DE.boneAsh[1], { floor: OY, max: 210, keep: Q.keep }); for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0; settle(L, Q.keep); ink(L); for (const m of p.smear || []) swipe(L, Q, m); return { F: { img: L, ox: OX - 5, oy: OY }, S, Q };
}
// the near legs of one who lies on his side, across his own belly: their line, and their hooves again
function laid(L, Q, S) {
  const id = ['bN', 'fN'].map((n) => Q.groups.findIndex((g) => g && g.name === n)), on = (k) => Q.g[k] > 0 && id.includes(Q.g[k]), T = []; for (let k = W; k < W * (H - 1); k++) if (L.d[k] && !on(k) && !(Q.g[k] > 0 && Q.groups[Q.g[k]].name === 'hornN') && (on(k - 1) || on(k + 1) || on(k - W))) T.push(k);
  for (const k of T) L.d[k] = WOOL[0];
  for (const n of ['fN', 'bN']) {   // the hoof lies on its side, toe out behind: four long and dark, the cleft along it, and the wool drawn up off it
    const [X, Y0] = Q.at(S[n].fet), Y = Math.min(Y0 + 1, OY - 2), set = (x, y, c) => { const k = (Y + y) * W + X + x; L.d[k] = c; Q.g[k] = c ? -1 : 0; Q.z[k] = S[n].fet[2] + 2; if (c) Q.keep.add(k); else Q.keep.delete(k); };
    for (let y = -4; y <= OY - 1 - Y; y++) for (let x = n === 'fN' ? -14 : -8; x <= (n === 'fN' ? 5 : 2); x++) { const k = (Y + y) * W + X + x, g = Q.g[k]; if (!(g > 0 && /^([bf]N|hornN)$/.test(Q.groups[g].name)) && (n === 'fN' ? y > -4 || (x > -7 && x < 4) : x < 0)) set(x, y, 0); }
    ['.ccc', 'cbbb', 'kkkb', '.bba'].forEach((r, y) => [...r].forEach((q, x) => { if (q !== '.') set(x - 4, y - 2, HOOF[q === 'k' ? 0 : q === 'c' ? 4 : q === 'b' ? 2 : 1]); }));
  }
}
// a cloven hoof, set by hand: the wall sloping to the toe, the cleft, the heel
function hoof(L, Q, l, far) {
  const a = (l.tilt || 0) * rad, c = Math.cos(a), s = Math.sin(a), keep = (Q.keep ??= new Set()), [X, Y] = Q.at(l.fet); const rows = ['.ccb..', 'cckbb.', 'cbkbba', 'bbkbaa'];   // two dark halves and the slit
  const put = (x, y, i) => { const px = X + Math.round(x * c - y * s), py = Y + Math.round(x * s + y * c), k = py * W + px; if (py >= H || px >= W || k < 0 || (Q.g[k] > 0 && Q.z[k] > l.fet[2] + 3)) return; L.d[k] = HOOF[clamp(i - (far ? 1 : 0), 0, 5)]; keep.add(k); Q.g[k] = -1; Q.z[k] = l.fet[2] + 2; };
  rows.forEach((r, y) => [...r].forEach((q, x) => { if (q !== '.') put(x - 2, y + 1.6, q === 'k' ? 0 : q === 'c' ? 3 : q === 'b' ? 2 : 1); }));
}
// one lock of wool: w wide, h deep, rounded or drawn to a point, lit along its top and its front, dark only under its lee. No line at its
// sides or its top: it opens into its neighbours
function tuft(L, Q, p, w, h, lean, R, base, o = {}) {
  const x0 = p[0] + OX, y0 = p[1] + OY - h * 0.35, z = p[2] + (o.up ?? 1.6), hw = w / 2, body = [], in_ = (x, y) => { const t = (y - y0) / h; if (t < 0 || t > 1) return 9; const e = o.point ? (t < 0.35 ? 0.9 : 1 - Math.pow((t - 0.35) / 0.68, 1.25)) : t < 0.5 ? 0.86 + t * 0.28 : Math.sqrt(Math.max(0, 1 - ((t - 0.5) / 0.54) ** 2)); return (x - x0 - lean * (y - y0)) / (hw * e || 0.01); };
  for (let Y = Math.floor(y0); Y <= y0 + h + 1; Y++) for (let X = Math.floor(x0 - w - 2 + Math.min(0, lean * h)); X <= x0 + w + 2 + Math.max(0, lean * h); X++) {
    if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const a = in_(X + 0.5, Y + 0.5); if (Math.abs(a) > 1) continue; const k = Y * W + X; if (Q.g[k] && (Q.z[k] >= z || (Q.g[k] > 0 && Q.groups[Q.g[k]].name === 'hornN'))) continue;
    const t = (Y + 0.5 - y0) / h, under = Math.abs(in_(X + 0.5, Y + 1.5)) > 1 || Math.abs(in_(X - 0.5, Y + 1)) > 1; body.push([k, under && t > 0.45 && a < 0.5 ? (o.soft ? -1 : -2) : t < 0.52 && a > -0.35 ? 1 : t > 0.8 || a < -0.72 ? -1 : 0]); }
  for (const [k, d] of body) { L.d[k] = R[clamp(base + d, o.lo ?? 1, R.length - 1)]; if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = z - 0.5; } }
}
// the fleece: rows of locks, each row over the roots of the one under it; big and loose at the neck and breast, hanging off the belly in points.
// Where the wet lies longest, on the back, some of them have gone to moss: three patches, no two alike
const MOSSY = new Set(['0:1', '0:2', '1:1', '1:2', '2:1', '0:4', '1:4', '0:6']);
function fleece(L, Q, S) {
  const { fr, neck, p } = S, tr = Q.groups.find((g) => g && g.name === 'trunk'), J = (i, k) => hash(i, k, 5) - 0.5, set = [];
  const put = (c, d, w, h, o = {}) => { const { s, n } = skinAt(tr, c, d); if (n[2] < -0.25) return; const l = n[0] * 0.4 - n[1] * 0.72 + n[2] * 0.5; set.push([s, w, h, clamp(-0.25 - p.wl * 0.9, -0.62, 0.5) + (o.lean || 0), o.R || WOOL, (l > 0.7 ? 4 : l > 0.3 ? 3 : 2) + (o.b || 0), o]); };
  const T = [4, 34, 60, 84, 108];
  for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) { const f = -21 + i * 5.9 + (j & 1) * 2.9 + J(i, j) * 1.6, t = T[j] + J(i, j + 11) * 9, m = MOSSY.has(j + ':' + i); if (f > 17) continue; put(fr.at(f * 0.88, 0), V.add(V.mul(fr.U, Math.cos(t * rad)), fr.N, Math.sin(t * rad)), 7.4 + J(i, j + 3) * 1.8, 8.2 + J(i, j + 5) * 2.4, { point: J(i, j + 8) > -0.1, lean: J(i, j + 9) * 0.5, soft: J(i, j + 13) > 0, ...(m ? { R: MOSS, b: -1, up: 2.4, lo: 0 } : {}) }); }
  // the neck and the breast
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const t = 8 + j * 34 + (i & 1) * 15; put(neck.at(9 - i * 5, 0), V.add(V.mul(neck.U, Math.cos(t * rad)), neck.N, Math.sin(t * rad)), 7.6 + J(i, j) * 1.6, 8.4 + J(i, j + 4) * 2.4, { point: (i + j) & 1, lean: J(i, j + 6) * 0.4, up: 2.6, soft: i & 1 }); }
  for (let i = 0; i < 4; i++) put(fr.at(16 - (i & 1) * 4, 4 - i * 4), V.add(fr.F, fr.N, i & 1 ? 0.9 : 0.3), 7, 9 + J(i, 31) * 3, { point: 1, up: 2.2 });
  // off the belly
  for (let i = 0; i < 8; i++) put(fr.at(-18 + i * 4.4, 0), V.add(V.mul(fr.U, -0.9), fr.N, 0.5), 5.2 + J(i, 22) * 1.4, 7 + (hash(i, 23, 5) * 4.6), { point: 1, lean: J(i, 24) * 0.4, b: -1, up: 3 });
  for (const [s, w, h, lean, R, b, o] of set.sort((a, b) => b[0][1] - a[0][1])) tuft(L, Q, s, w, h, lean, R, clamp(b, 1, 5), o);
  // the short tail, a tuft
  tuft(L, Q, fr.at(-23, 3.4), 5.4, 9, -0.5, WOOL, 3, { up: 0, point: 1 });
}
// what grows on him: moss down the spine, last year's bracken gone to rust in it, and this year's standing up out of both
function frond(L, Q, x, y, a, len, curl, R, z, o = {}) {
  const n = Math.round(len), P = []; let px = x, py = y, t = a; for (let i = 0; i <= n; i++) { P.push([px, py, t]); px += Math.cos(t); py += Math.sin(t); t += (curl / n) * (0.4 + (1.2 * i) / n); }
  const set = (X, Y, c) => { X = Math.floor(X); Y = Math.floor(Y); const k = Y * W + X; if (X < 0 || Y < 0 || X >= W || Y >= H || (Q.g[k] && Q.z[k] > z)) return; L.d[k] = c; Q.g[k] = -1; Q.z[k] = z; Q.keep.add(k); };
  // leaflets in pairs, bent to the tip, none touching the next at its end: none at the foot, the longest a third of the way up, none at the point
  for (const s of [1, -1]) for (let i = n - 1.5; i >= 2; i -= 2.7) { const [x, y, t] = P[Math.round(i)], f = i / n, l = (o.w || 5) * (f < 0.34 ? 0.35 + (f / 0.34) * 0.65 : Math.pow((1 - f) / 0.66, 0.8)), b = t + s * 1.12, up = Math.sin(b) * -0.62 + Math.cos(b) * 0.48, c = (up > 0.25 ? 4 : up > -0.35 ? 3 : 2) - (o.dark || 0); if (l < 1.4) continue;
    for (let q = 0.5; q < l; q += 0.5) { const e = b - s * q * 0.07, X = x + Math.cos(e) * q, Y = y + Math.sin(e) * q; set(X, Y, R[clamp(c + (q > l * 0.6 ? 1 : 0), 0, R.length - 1)]); if (q < l * 0.45) set(X - Math.cos(t), Y - Math.sin(t), R[clamp(c - 1, 0, R.length - 1)]); } }
  for (let i = 0; i <= n; i++) set(P[i][0], P[i][1], R[clamp((i > n * 0.7 ? 4 : 2) - (o.dark || 0), 0, 5)]);
}
function back(L, Q, S) {
  const { fr, p } = S, tr = Q.groups.find((g) => g && g.name === 'trunk'); Q.keep ??= new Set();
  const top = (f, t) => skinAt(tr, fr.at(f, 0), V.add(V.mul(fr.U, Math.cos(t * rad)), fr.N, Math.sin(t * rad))).s;
  // the fronds behind, the fronds before
  const roots = [[-10, 242, 19, 1.4, 0], [1, 288, 17, -1.3, 0]], fore = [[-11, 236, 16, 1.1, 2], [-15, 214, 18, 1.3, 1], [2, 268, 25, -2.3, 1]];
  const grow = ([f, a, l, c, k]) => { const [x, y] = (() => { const q = top(f, k ? 14 : -12); return [q[0] + OX, q[1] + OY + 2]; })(); frond(L, Q, x, y, (a - fr_lean(S)) * rad, l, -c - S.p.fr * 0.9, k === 2 ? RUST : FERN, k ? 40 : -30, { dark: k ? 0 : 1, w: k === 2 ? 4.4 : 5 }); };
  roots.forEach(grow);
  fore.forEach(grow);
}
const fr_lean = (S) => -S.p.pitch * 0.6 + S.p.fr * 30;
function face(L, Q, S) {
  const h = S.head, keep = (Q.keep ??= new Set()), px = (X, Y, c, z = 1e9) => { const k = Y * W + X; if (Q.g[k] > 0 && Q.groups[Q.g[k]] && Q.groups[Q.g[k]].name === 'hornN') return; L.d[k] = c; keep.add(k); if (!Q.g[k]) Q.g[k] = -1; };
  const run = (pts, c) => { for (let i = 0; i + 1 < pts.length; i++) for (let t = 0; t <= 12; t++) px(...Q.at(V.mix(pts[i], pts[i + 1], t / 12)), c); };
  run([h.at(19.8, -4.4, 2.2), h.at(17, -4.6, 3), h.at(14.8, -4.9, 3.3), h.at(13.6, -6, 3.4)], FACE[0]);   // the mouth, turned down at the back
  { const [X, Y] = Q.at(h.at(17.6, -1.2, 2.8)); px(X, Y, FACE[0]); px(X + 1, Y, FACE[0]); px(X, Y - 1, FACE[5]); px(X + 1, Y - 1, FACE[5]); }   // a nostril, its rim
  { const [X, Y] = Q.at(h.at(17.4, -6.4, 2)); if (Q.has(X - 1, Y) && Q.has(X, Y)) for (const [x, y, c] of [[-1, 0, TAN[3]], [0, 0, TAN[4]], [1, 0, TAN[4]], [-1, 1, TAN[2]], [0, 1, TAN[3]]]) if (Q.has(X + x, Y + y) && (!y || (Q.has(X - 1, Y + y) && Q.has(X, Y + y)))) px(X + x, Y + y, c); }   // a pale chin
  // the ear, hung out from under the curl
  { const e = S.hn.at(-3.4, -14.6, 11); Q.lock(L, e, -0.75, 0.66 - S.p.ear, 7.4, 3.8, [FACE[1], FACE[2], FACE[3], FACE[4], TAN[3], TAN[4]], 2, { up: 6, curl: -0.5, line: 0 }); }
  // the eye: gold, with a ram's own level slot in it
  const [ex, ey] = Q.at(h.at(10.4, 0.9, 4)); if (S.p.shut) { for (const [i, q, c] of [[-2, 0, 0], [-1, 1, 0], [0, 1, 0], [1, 1, 0], [2, 0, 0], [-1, 0, 4], [0, 0, 4], [1, 0, 3]]) px(ex + i, ey + q, FACE[c]); return; } for (const [i, q, c] of [[-1, 0, GOLD[4]], [0, 0, GOLD[5]], [1, 0, GOLD[4]], [-2, -1, FACE[0]], [-1, -1, FACE[0]], [0, -1, FACE[0]], [1, -1, FACE[0]], [2, 0, FACE[0]], [-2, 0, FACE[0]], [-1, 1, GOLD[3]], [0, 1, FACE[0]], [1, 1, GOLD[3]], [2, 1, FACE[0]], [-2, 1, FACE[0]], [0, 2, FACE[1]], [-1, 2, FACE[1]], [1, 2, FACE[1]], [-2, -2, FACE[4]], [-1, -2, FACE[4]], [0, -2, FACE[4]], [1, -2, FACE[4]]]) px(ex + i, ey + q, c);
}

// ---------------------------------------------------------------- how he moves
const I = IDLE, P = (o, b = I) => ({ ...b, ...o }), M2 = pose;
const SPR = { K: { f: [0.05, 0.13], w: [0.09, 0.26] },
  hang: (n, o, v) => { const d = n.pitch - o.pitch, up = clamp2(n.b[1] - o.b[1], -2, 2); return { f: [clamp2(v * 0.24, -0.9, 1), d * 0.012 + up * 0.03], w: [clamp2(v * 0.16, -0.7, 0.8), d * 0.008] }; },
  put: (p, s) => ({ ...p, fr: (p.fr || 0) + clamp2(s.f, -1.2, 1.4), wl: (p.wl || 0) + s.w }) };
// a sheep's walk, a foot at a time: near hind, near fore, far hind, far fore; three on the ground or two, never none
function walk(n = 8, d = 3, st = 3) {
  const K = []; for (let j = 0; j < n; j++) { const a = (j / n) * 2 * Math.PI, foot = (ph, x0) => { const q = (j - ph + n) % n; if (q < 5) return [x0 + (2 - q) * st, 0, q > 3 ? -14 : 0]; const t = (q - 4) / 4, u = t * t * (3 - 2 * t); return [x0 + mix(-2, 2, u) * st, Math.sin(t * Math.PI) * 4.6, mix(-46, 6, t)]; };
    K.push([d, P({ b: [-8 + Math.sin(2 * a) * 0.5, 27 + Math.cos(2 * a) * 0.9], pitch: Math.sin(2 * a + 0.6) * 2.2, nk: 15 + Math.sin(2 * a - 0.5) * 4, hd: 36 + Math.sin(2 * a - 1) * 3, yaw: 18 + Math.sin(a) * 3, bN: foot(0, -23), fN: foot(2, 9), bF: foot(4, -18), fF: foot(6, 14) }), st]); }
  return K;
}
const LOW = P({ b: [-14, 25], pitch: 15, nk: 8, ny: 2, hd: 54, br: 1, fN: [9, 0, 0], fF: [18, 0, 0], bN: [-30, 0, 0], bF: [-19, 0, 0], wl: 0.1 });
const GUARD = P({ b: [-16, 26], yaw: 22, pitch: -4, nk: 4, nb: 4, ny: 12, hd: 64, hy: 12, hr: 0, br: 1, fN: [-3, 0, 0], fF: [9, 0, 0], bN: [-34, 0, 0], bF: [-21, 0, 0] });
const LIE = P({ shut: 1, b: [-10, 11.6], yaw: 16, pitch: 3, nk: -7, ny: 2, hd: 22, hy: 2, hr: 8, br: -0.8, fN: [-14, 0, 62], fF: [25, 5, -70], bN: [-41, 0, 58], bF: [-35, 4, 50], stiff: 1, fr: 0.5 });
const CH0 = P({ b: [-3, 26], pitch: 7, nk: -8, hd: 74, br: 0.6 });
const CLIPS = {
  idle: { loop: 1, adv: 0, keys: () => [[9, P({})], [9, P({ b: [-8, 28], br: 0.9, nk: 18, hd: 33 })], [9, P({ b: [-8, 28.3], br: 1.3, nk: 17, hd: 35, wl: 0.05 })], [8, P({ b: [-8, 28.1], br: 1.1, nk: 19, hd: 31, hr: 3 })], [9, P({ b: [-8, 27.6], br: 0.6, nk: 23, hd: 28, hr: 5, wl: -0.04 })], [9, P({ b: [-8, 27.2], br: 0.1, nk: 22, hd: 30, hr: 2 })]] },
  march: { loop: 1, keys: () => walk() },
  butt: { keys: () => [[2, M2(I, REAR, 0.12)], [4, P({ b: [-11, 25.5], pitch: 3, nk: 4, hd: 48, br: 0.8 })], [4, P({ b: [-12, 30], pitch: -20, nk: 2, hd: 52, br: 1, fN: [9, 9, -40], fF: [18, 12, -34], bN: [-23, 0, 0], bF: [-11, 0, 0] })], [4, P({ b: [-12.6, 33.4], pitch: -36, fN: [8, 18, -58], fF: [17, 22, -48], fr: 0, wl: 0 }, REAR)],
    [6, P({ fr: 0, wl: 0 }, REAR)], [6, P({ b: [-13.6, 34.4], pitch: -43, nk: -14, hd: 65, fN: [7, 23, -70], fF: [15, 24, -58], fr: 0, wl: 0 }, REAR)], [5, P({ b: [-14.4, 34.2], pitch: -45, nk: -16, hd: 68, fN: [8, 21, -60], fF: [16, 26, -64], fr: 0, wl: 0 }, REAR)],
    [3, P({ b: [-9, 32], pitch: -22, nk: -16, hd: 76, br: 0.8, fN: [13, 12, -30], fF: [21, 14, -30], bN: [-22, 0, -8], bF: [-12, 0, -8] })],
    [2, P({ b: [-3, 27.5], pitch: 0, fN: [14, 4, -10], fF: [23, 5, -10], bN: [-24, 0, -20], bF: [-15, 0, -20] }, CH0), 14], [2, P({ b: [2, 26], pitch: 9, nk: -10, hd: 78, fN: [13, 0, 0], fF: [23, 0, 0], bN: [-26, 2, -50], bF: [-18, 3, -50] }, CH0), 20, { sm: 0.4 }], [3, P({ b: [3, 25.4], pitch: 12, nk: -12, hd: 80, fN: [11, 0, 0], fF: [21, 0, 0], bN: [-25, 4, -60], bF: [-17, 5, -60] }, CH0), 14], [4, P({ b: [1, 25], pitch: 11, nk: -8, hd: 74, fN: [11, 0, 0], fF: [21, 0, 0], bN: [-25, 0, 0], bF: [-15, 0, 0], hr: 4 }, CH0)],
    [5, P({ b: [-1, 25.6], pitch: 7, nk: 2, hd: 62, hr: -5, fN: [10, 0, 0], fF: [20, 0, 0], bN: [-24, 0, 0], bF: [-14, 0, 0] })], [5, P({ b: [-3, 26.6], pitch: 3, nk: 12, hd: 46, hr: 4, fN: [9, 0, 0], fF: [18, 0, 0], bN: [-25, 0, 0], bF: [-14, 0, 0] })], [5, P({ b: [-5, 27.4], pitch: -2, nk: 26, hd: 24, fN: [8, 0, 0], fF: [17, 0, 0], bN: [-25, 0, 0], bF: [-15, 2, -20] })], [6, P({ b: [-6.6, 27.8], nk: 24, hd: 26, fN: [7, 2, -20], fF: [16, 0, 0], bF: [-15, 0, 0] })], [5, P({ b: [-7.6, 27.6], nk: 21, hd: 30 })]],
    hit: { 9: [[12, -46, 34, 34]], 10: [[12, -44, 35, 34]], 11: [[12, -42, 33, 32]] }, cue: { 4: [30, -44, 4, 4, 17] } },
  toss: { keys: () => [[2, M2(I, LOW, 0.12)], [4, M2(I, LOW, 0.45)], [4, M2(I, LOW, 0.8)], [4, P({ b: [-13.4, 25.4], nk: 11 }, LOW)], [7, LOW], [7, P({ b: [-14.8, 24.4], pitch: 17, nk: 11, hd: 55, br: 1.6, bN: [-30, 0, 0] }, LOW)], [6, P({ b: [-15.6, 24], pitch: 18, nk: 14, hd: 56, br: 1.8, fN: [9, 2, -20] }, LOW)],
    [3, P({ b: [-9, 24.6], pitch: 17, nk: 2, hd: 57, fN: [15, 3, -14], fF: [21, 0, 0], bN: [-28, 0, -20], bF: [-18, 0, -20] }, LOW)], [2, P({ b: [-3, 25.4], pitch: 9, nk: -14, hd: 40, fN: [15, 0, 0], fF: [23, 2, -10], bN: [-27, 1, -40], bF: [-18, 2, -40] }), 14], [2, P({ b: [0, 28], pitch: -12, nk: 24, hd: 6, br: 1, fN: [14, 0, 0], fF: [23, 0, 0], bN: [-25, 0, -30], bF: [-16, 0, -30] }), 22, { sm: 0.1 }], [3, P({ b: [0, 30], pitch: -20, nk: 46, hd: -16, br: 1, fN: [12, 2, -20], fF: [21, 4, -20], bN: [-24, 0, -10], bF: [-14, 0, -10] }), 14, { sm: 0.2 }], [4, P({ b: [-1, 30], pitch: -18, nk: 52, hd: -24, br: 0.8, fN: [11, 3, -30], fF: [20, 5, -30], bN: [-23, 0, 0], bF: [-13, 0, 0] })],
    [5, P({ b: [-2, 28.4], pitch: -8, nk: 44, hd: -8, fN: [10, 0, 0], fF: [19, 0, 0], bN: [-23, 0, 0], bF: [-13, 0, 0] })], [5, P({ b: [-4, 26.6], pitch: 2, nk: 28, hd: 18, fN: [9, 0, 0], fF: [18, 0, 0], bN: [-24, 0, 0], bF: [-14, 0, 0] })], [5, P({ b: [-5.6, 26.8], pitch: 2, nk: 18, hd: 32, fN: [8, 2, -20], fF: [17, 0, 0], bN: [-25, 0, 0] })], [6, P({ b: [-7, 27.2], nk: 18, hd: 33, fN: [7, 0, 0], fF: [16, 2, -20] })], [5, P({ b: [-7.8, 27.4], nk: 19, hd: 32 })]],
    hit: { 9: [[12, -70, 36, 32]], 10: [[10, -76, 34, 34]], 11: [[8, -76, 34, 34]] }, cue: { 4: [30, -14, 4, 4, 20] } },
  dodge: { keys: () => [[3, P({ b: [-9, 23], pitch: 6, nk: 8, hd: 42 })], [3, P({ b: [-12, 25], pitch: -6, nk: 12, hd: 40, fN: [2, 3, -30], fF: [11, 5, -30], bN: [-28, 0, 0], bF: [-17, 0, 0] })], [3, P({ b: [-10, 32], pitch: -10, nk: 14, hd: 38, fN: [4, 12, -50], fF: [13, 14, -46], bN: [-24, 6, 20], bF: [-13, 7, 20] }), -8], [3, P({ b: [-9, 34], pitch: -2, nk: 16, hd: 36, fN: [6, 12, -40], fF: [15, 13, -36], bN: [-26, 10, 16], bF: [-15, 11, 16] }), -8], [3, P({ b: [-8, 31], pitch: 5, nk: 12, hd: 40, fN: [9, 6, -10], fF: [18, 7, -10], bN: [-28, 5, 10], bF: [-17, 6, 10] }), -8], [3, P({ b: [-8, 24], pitch: 4, nk: 4, hd: 46, fN: [9, 0, 0], fF: [18, 0, 0], bN: [-28, 0, 0], bF: [-17, 0, 0] })], [3, P({ b: [-8, 22.6], pitch: 2, nk: 6, hd: 44, fN: [8, 0, 0], fF: [17, 0, 0], bN: [-27, 0, 0], bF: [-16, 0, 0] })], [3, P({ b: [-8, 25.6], nk: 14, hd: 37 })]] },
  hurt: { keys: () => [[3, P({ b: [-12, 28], pitch: -9, nk: 42, hd: -4, hr: 14, br: 0, fN: [5, 2, -30], fF: [14, 0, 0] })], [3, P({ b: [-14, 25.6], pitch: -4, nk: 26, hd: 22, hr: 20, br: -0.4, fN: [3, 0, 0], fF: [12, 0, 0], bN: [-29, 0, 0], bF: [-18, 0, 0] })], [3, P({ b: [-12, 24.6], pitch: 5, nk: 4, hd: 44, hr: 8, fN: [4, 0, 0], fF: [13, 0, 0], bN: [-28, 0, 0], bF: [-17, 0, 0] })], [3, P({ b: [-9.6, 26.4], pitch: 1, nk: 14, hd: 37, hr: 2 })]] },
  death: { hold: 1, keys: () => [[4, P({ b: [-12, 28.4], pitch: -10, nk: 46, hd: -8, hr: 14, fN: [5, 3, -30], fF: [14, 0, 0] })], [4, P({ b: [-15, 26.6], pitch: -8, nk: 36, hd: 10, hr: 24, fN: [2, 0, 0], fF: [11, 0, 0], bN: [-30, 0, 0], bF: [-19, 0, 0] })], [4, P({ b: [-14, 25], pitch: 2, nk: 10, hd: 40, hr: 16, fN: [3, 0, 0], fF: [13, 0, 0], bN: [-29, 0, 0], bF: [-18, 0, 0] })], [4, P({ b: [-12, 24], pitch: 9, nk: -4, hd: 52, hr: 12, fN: [6, 0, 0], fF: [15, 0, 0], bN: [-28, 0, 0], bF: [-17, 0, 0] })],
    [4, P({ b: [-10, 21.4], pitch: 21, nk: 10, hd: 44, hr: 12, fN: [9, 0, 0], fF: [17, 0, 0], bN: [-26, 0, 0], bF: [-15, 0, 0] })], [4, P({ b: [-8.4, 18.6], pitch: 22, nk: 24, hd: 36, hr: 12, fN: [13, 0, 0], fF: [20, 0, 0], bN: [-24, 0, 0], bF: [-13, 0, 0] })], [4, P({ b: [-8, 14.6], pitch: 11, nk: 24, hd: 30, hr: 12, fN: [17, 0, -30], fF: [23, 0, -30], bN: [-33, 0, 20], bF: [-22, 0, 20] })], [4, P({ shut: 0, b: [-9, 11.6], pitch: 6, nk: 16, hd: 26, hr: 10, fN: [-7, 0, 50], fF: [25, 1, -56], bN: [-41, 0, 44], bF: [-32, 1, 44] }, LIE)], [4, P({ b: [-10, 10.6], pitch: 4, nk: -5, hd: 24, br: 0 }, LIE)], [4, P({ b: [-10, 12.2], nk: 5, hd: 17, br: 0.3, fr: 0.1 }, LIE)], [4, P({ b: [-10, 11.7], nk: -2, hd: 21, br: -0.3, fr: 0.4 }, LIE)], [22, LIE]] },
  // new: he tears at the ground three times, and stamps with both feet
  stamp: { keys: () => { const D = P({ b: [-9, 26.4], pitch: 6, nk: 18, hd: 52, br: 0.6 }), up = (o) => P({ b: [-8.4, 26.8], pitch: 4, nk: 22, hd: 47, fN: [12, 7, -30], br: 1, ...o }), dn = (o) => P({ b: [-9.6, 26], pitch: 8, nk: 16, hd: 54, fN: [0, 0, -20], br: 0.6, ...o });
    return [[4, M2(I, D, 0.6)], [6, up()], [4, dn(), 0, { paw: 1 }], [6, up({ b: [-8, 27], hd: 45, hr: 3 })], [4, dn({ b: [-9.8, 25.8] })], [6, up({ b: [-8.2, 27.2], fN: [13, 8, -36], hd: 44, br: 1.3 })], [4, dn({ b: [-10, 25.6], hr: -3 })],
      [6, P({ b: [-11, 30.4], pitch: -22, nk: 12, hd: 42, br: 1.4, fN: [11, 12, -50], fF: [20, 14, -46], bN: [-25, 0, 0], bF: [-13, 0, 0] })], [7, P({ b: [-11.4, 31.8], pitch: -28, nk: 14, hd: 42, br: 1.6, fN: [12, 17, -60], fF: [20, 19, -56], bN: [-24, 0, 0], bF: [-12, 0, 0] })],
      [3, P({ b: [-6, 24], pitch: 12, nk: 4, hd: 54, br: 0, fN: [12, 0, 0], fF: [18, 0, 0], bN: [-25, 1, -20], bF: [-14, 1, -20] })], [5, P({ b: [-6, 22.6], pitch: 13, nk: 6, hd: 54, br: -0.4, fN: [12, 0, 0], fF: [18, 0, 0], bN: [-25, 0, 0], bF: [-14, 0, 0] })], [10, P({ b: [-6.4, 23.8], pitch: 10, nk: 4, hd: 52, br: 0.2, fN: [12, 0, 0], fF: [18, 0, 0], bN: [-25, 0, 0], bF: [-14, 0, 0] })], [10, P({ b: [-6.6, 24.2], pitch: 9, nk: 4, hd: 50, br: 0.9, hr: 3, fN: [12, 0, 0], fF: [18, 0, 0], bN: [-25, 0, 0], bF: [-14, 0, 0] })], [7, P({ b: [-7, 26], pitch: 4, nk: 6, hd: 42, fN: [9, 2, -20], fF: [17, 0, 0] })], [6, P({ b: [-7.6, 27], pitch: 1, nk: 15, hd: 36, fN: [7, 0, 0], fF: [16, 0, 0] })]]; },
    hit: { 9: [[4, -14, 26, 14]] }, ev: { 2: 'paw', 4: 'paw', 6: 'paw', 9: 'stamp' }, cue: { 1: [16, -20, 4, 4, 32] } },
  // new: he does not stand like a post through a long rest: he shakes his horns, and shifts a forefoot under him
  fret: { keys: () => [[5, P({ b: [-8.4, 27], nk: 12, hd: 42, br: 0.4 })], [4, P({ b: [-9, 28], pitch: -2, nk: 32, hd: 20, hy: 20, ny: 8, hr: 8, br: 1 })], [4, P({ b: [-9.2, 28.2], pitch: -2, nk: 34, hd: 14, hy: 26, ny: 10, hr: 10, br: 1.2, fN: [7, 4, -30] })], [4, P({ b: [-8.8, 28], pitch: -1, nk: 28, hd: 26, hy: -8, ny: -4, hr: 4, br: 1, fN: [9, 5, -20] })], [4, P({ b: [-8.2, 27.6], nk: 27, hd: 24, hy: 20, ny: 6, hr: 8, br: 0.6, fN: [10, 1, -6] })], [5, P({ b: [-7.6, 27], pitch: 2, nk: 18, hd: 36, hy: 4, ny: 2, hr: -3, br: 0, fN: [9, 0, 0] })], [6, P({ b: [-7.6, 26.8], pitch: 1, nk: 14, hd: 39, hr: 1, br: 0.1, fN: [8, 1, -12] })], [6, P({ b: [-8, 27.3], nk: 18, hd: 34 })]] },
  // new: the horn turned to the man
  guardin: { keys: () => [[3, M2(I, GUARD, 0.5)], [3, P({ b: [-14, 26.6], nk: 8, hd: 58 }, GUARD)]] },
  guard: { loop: 1, keys: () => [[7, GUARD], [7, P({ b: [-16.4, 25.5], br: 1.5, hd: 66, nk: 2 }, GUARD)], [7, P({ b: [-16.6, 25.6], br: 1.3, hd: 65, nk: 2, hr: 3, wl: 0.05 }, GUARD)], [7, P({ b: [-16.2, 26.2], br: 0.8, hd: 63, nk: 5, hr: 2 }, GUARD)]] },
  guardhit: { keys: () => [[3, P({ b: [-17.2, 25], pitch: -6, nk: 8, nb: 7, hd: 72, hr: 6, br: 0.4, wl: -0.3 }, GUARD), -3], [5, P({ b: [-16.8, 25.6], nb: 5, hd: 67, hr: 3 }, GUARD)]] },
  guardout: { keys: () => [[4, M2(GUARD, I, 0.4)], [4, M2(GUARD, I, 0.8)]] },
  turn: { spring: { from: -1.4, start: { f: -0.8, w: -0.5 } }, keys: () => [[4, P({ b: [-4, 27], yaw: 68, ny: 8, fN: [2, 0, 0], fF: [8, 0, 0], bN: [-13, 0, 0], bF: [-5, 0, 0], nk: 16, hd: 34 })], [4, P({ b: [-6, 27.4], yaw: 42, ny: 4, fN: [4, 0, 0], fF: [12, 0, 0], bN: [-20, 0, 0], bF: [-10, 0, 0], nk: 18, hd: 33 })]] },
};
export function bodyOf(S, p) {
  const a = S.fr.at(-19, 0), b = S.fr.at(-16, 9), c = S.fr.at(8, 13), m = S.head.at(17, -2), e = V.add(S.hn.at(-2, 7), [0, 0, 0]), up = Math.min(p.fN[1], p.fF[1], p.bN[1], p.bF[1]), x0 = Math.min(a[0], b[0]) - 2, x1 = Math.max(m[0], e[0], S.fr.at(18, 0)[0]) + 2, y0 = Math.min(b[1], c[1], e[1]);
  return [x0 + 5, y0, x1 - x0, -up - y0].map(Math.round);
}
export function clipOf(name) {
  const c = CLIPS[name], src = c.keys(), P2 = springs(src, { loop: !!c.loop, ...SPR, ...(c.spring || {}) }), out = { frames: [], dur: src.map((k) => k[0]), loop: !!c.loop, adv: src.map((k) => k[2] || 0), body: [], ...(c.ev ? { ev: c.ev } : {}), ...(c.cue ? { cue: c.cue } : {}) };
  src.forEach(([, , , o], j) => { let p = P2[j]; if (o && o.sm !== undefined) { const T = [], U = []; for (let i = 0; i <= 10; i++) { const S = solve(M2(P2[j - 1], p, o.sm + (1 - o.sm) * (i / 10))), q = hornAt(S, 0.16, 1), u = hornAt(S, 0.26, 1); T.push(q); U.push(u); } p = { ...p, smear: [{ pts: T, w: 5, R: [FACE[4], HORN[2], HORN[3], HORN[4]] }] }; }
    const d = draw(p); out.frames.push(d.F); out.body.push(bodyOf(d.S, p)); });
  if (c.hit) out.strikes = c.hit; return out;
}
// what comes up when he stamps: the bracken's own roots, three to a clump, the new fronds still rolled at their tips
function root(k) {
  const Q = new Pic(56, 48, 28, 40), L = new Img(56, 48), g = [0.12, 0.62, 1, 0.96, 0.7, 0.34][k], bend = [0, 0.1, 0, 0.16, 0.5, 0.9][k]; Q.keep = new Set();
  const R = [FACE[1], FACE[3], FACE[4], FACE[5]];
  for (const [x, h, lean, w] of [[-6, 16, -8, 4.4], [6, 18, 9, 4.6], [0, 26, 2, 5.4]]) { const H2 = h * g, X = x * 0.6, e = lean * (0.5 + g * 0.5) + bend * 6 * Math.sign(lean); if (H2 < 3) continue; Q.spike(L, [[X, 1, x], [X + e * 0.15 + (x ? 0 : 2), -H2 * 0.4, x], [X + e * 0.75, -H2 * 0.8 + bend * 3, x], [X + e * 1.3, -H2 + bend * 8, x]], w * (0.6 + g * 0.4), R, { base: 2 }); }
  if (k > 0) for (const [x, y, c, d] of [[-9, 11, 3, -1], [9, 14, 3, 1], [3, 20, 4, 1]]) { const Y = -y * g + bend * 5, X = x * (0.5 + g * 0.5), ring = [[0, 0, c], [d, -1, c + 1], [d * 2, -1, c], [d * 3, 0, c - 1], [d * 3, 1, c - 1], [d * 2, 2, c - 2], [d, 1, c - 1]]; for (const [a, b, t] of ring) { const px = Math.round(X + a) + 28, py = Math.round(Y + b) + 40; if (py < 40) L.d[py * 56 + px] = FERN[clamp(t, 0, FERN.length - 1)]; } }
  // the ground thrown up about it
  for (const [x, y, w, i] of [[-13, 0, 5, 2], [-9, 2, 6, 3], [7, 1, 6, 3], [11, 0, 5, 2], [-3, 1, 7, 2]]) { const u = y + (k === 0 ? 2 : k < 3 ? 1 : 0); for (let b = 0; b <= u; b++) for (let a = b; a < w - b; a++) { const px = x + a + 28, py = 39 - b; L.d[py * 56 + px] = FACE[clamp(i - (b === u ? -1 : 0) - (a > w * 0.6 ? 1 : 0), 0, 4)]; } }
  if (k === 1) for (const [x, y] of [[-15, 9], [14, 12], [-10, 17]]) { L.d[(39 - y) * 56 + x + 28] = FACE[3]; L.d[(39 - y) * 56 + x + 29] = FACE[2]; L.d[(38 - y) * 56 + x + 28] = FACE[4]; }
  for (let y = 40; y < 48; y++) for (let x = 0; x < 56; x++) L.d[y * 56 + x] = 0; ink(L); for (let y = 40; y < 48; y++) for (let x = 0; x < 56; x++) L.d[y * 56 + x] = 0; return { img: L, ox: 28, oy: 40 };
}
export const shots = () => ({ root: [0, 1, 2, 3, 4, 5].map(root) });
export const NAMES = Object.keys(CLIPS);
export function bakeKind() { const clips = {}; for (const n of NAMES) clips[n] = clipOf(n); return { clips, shots: shots() }; }
