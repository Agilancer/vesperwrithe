// What the five fliers of the first Portents share (Char Kestrel, Ink Ray, Wisdom Fly, Pin Priest, Rosary Finch): their bodies are clay (../_clay.mjs), and their
// wings are laid in flat hard-edged pieces, feather by feather and rib by rib, each worked out in the round and set down on the pixel grid. A wing has joints: the
// arm goes first and the hand comes after it, so it bends as it beats, and a feather bows against the air.
//   const W = hinge(T, root, side, [{ len, lift, sw, hang }, ...])   the bones: each its length, its lift over level, how far swept back, how far its hem hangs (degrees)
//   const L = sheet(st);  quill(L, W[1], { at: [u, v], a, len, w, flex, curl }, ink);  L.under() | L.over()
//   ink(t, side) -> a colour: t 0..1 along the feather, side -1 its leading half, 1 its trailing half
import { Img, S, clamp, lerp } from '../small/_dead.mjs';
import { go, mul, turn3, stage, INK } from '../small/_dead.mjs';
export * from '../small/_dead.mjs';
const G = Math.PI / 180, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
// the ramps a wing is painted from, so that a line where one thing passes before another goes down the ramp of the thing behind
const down = new Map(); export const learn = (...R) => { for (const r of R) r.forEach((c, i) => { if (!down.has(c)) down.set(c, [r, i]); }); };
export const darker = (c, n = 2) => { const q = down.get(c); return q ? q[0][Math.max(0, q[1] - n)] : c; };
// a frame of its own for each bone of a wing: u out along it, v back to the hem, n off its upper face
export function hinge(T, root, s, bones, M = T.M) {
  let o = T.p(root); return bones.map((b) => {
    const a = b.lift * G, w = (b.sw || 0) * G, t = (b.hang || 0) * G, u0 = [0, -S(a), s * Math.cos(a)], v0 = [-1, 0, 0], u1 = u0.map((q, i) => q * Math.cos(w) + v0[i] * S(w)), v1 = v0.map((q, i) => q * Math.cos(w) - u0[i] * S(w)), n1 = cross(u1, v1), g = s < 0 ? 1 : -1;
    const v2 = v1.map((q, i) => q * Math.cos(t) + n1[i] * g * S(t)), n2 = cross(u1, v2).map((q) => q * s), f = { o, u: go(M, u1), v: go(M, v2), n: go(M, n2), len: b.len, s }; o = add(o, f.u, b.len); f.end = o; return f;
  });
}
export const on = (f, u, v, n = 0) => [0, 1, 2].map((i) => f.o[i] + f.u[i] * u + f.v[i] * v + f.n[i] * n);
// a picture of its own the size of the frame; everything on it is in px from the feet (x ahead, y down, and z is let go)
export function sheet(st) {
  const F = st.frame, img = new Img(F.w, F.h), P = (q) => [F.ox + q[0], F.oy + q[1]];
  const L = {
    img, P, poly(pts, c) { img.poly(pts.map(P), c); return L; },
    // a line one px wide through points; r: how many px across
    line(pts, c, r = 1) { for (let i = 1; i < pts.length; i++) { const a = P(pts[i - 1]).map(Math.floor), b = P(pts[i]).map(Math.floor); for (let k = 0; k < r; k++) img.line(a[0], a[1] + k, b[0], b[1] + k, typeof c === 'function' ? c(i / (pts.length - 1)) : c); } return L; },
    dot(q, c) { const [x, y] = P(q).map(Math.floor); img.px(x, y, c); return L; },
    under() { seam(img, F.img, false); F.under((Q) => Q.blit(img, 0, 0)); return L; },
    // laid over what is there: whatever it passes before goes down its ramp along the edge of it
    over(n = 2) { seam(F.img, img, true, n); st.part((Q) => Q.blit(img, 0, 0), {}); return L; },
  };
  return L;
}
// the pixels of A that B does not cover and that touch it go n steps down their ramp
export function seam(A, B, front, n = 2) { const a = A, b = B, hit = []; for (let y = 1; y < a.h - 1; y++) for (let x = 1; x < a.w - 1; x++) { const k = y * a.w + x; if (!a.d[k] || b.d[k]) continue; if (b.d[k + 1] || b.d[k - 1] || b.d[k + a.w] || b.d[k - a.w]) hit.push(k); } for (const k of hit) a.d[k] = darker(a.d[k], n); void front; }
// one feather. at [u, v] its root on the bone, a its way in the wing's plane (0 out along the bone, 90 back to the hem), len, w its half width; flex: how far its tip is blown off the plane; curl: in it
export function quill(L, f, { at, a, len, w, flex = 0, curl = 0, tip = 0.62, n = 9, sq = 0.35 }, ink) {
  const c = Math.cos(a * G), s = S(a * G), mid = (t) => on(f, at[0] + c * len * t - s * curl * t * t, at[1] + s * len * t + c * curl * t * t, flex * t * t), wide = (t) => w * Math.min(1, 0.62 + t * 1.3) * (t > tip ? Math.sqrt(Math.max(0, 1 - ((t - tip) / (1 - tip)) ** 2)) * (1 - sq) + sq * (1 - (t - tip) / (1 - tip)) : 1), side = (t, k) => add(add(mid(t), f.u, -s * wide(t) * k), f.v, c * wide(t) * k);
  for (const k of [1, -1]) for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, col = ink((t0 + t1) / 2, k); if (col) L.poly([mid(t0), side(t0, k), side(t1, k), mid(t1)], col); }
}
// a feathered wing on two bones W = [arm, hand]. B: { sec: how many on the arm, pri: how many on the hand, len(i, n) and so on } ; open 0..1 how far the hand is spread; row(kind, i, n) -> ink
export function feathers(L, W, B, { open = 1, flex = 0, row, co = 0 }) {   // co: seen nearly edge on: every other feather, twice as broad, so they stay feathers and do not run to a weave
  const [A, H] = W, far = A.s < 0, sp = lerp(0.42, 1, open);
  const pri = [], st = co ? 2 : 1, wd = co ? 1.7 : 1; for (let i = 0; i < B.pri; i += st) { const k = i / (B.pri - 1); pri.push({ at: [lerp(H.len * 0.42, 0.5, k) * sp, lerp(0, 2, k)], a: lerp(lerp(B.lead ?? -4, B.trail ?? 74, Math.pow(k, 1.08)), 92, 1 - sp) - (1 - sp) * 8, len: B.hand[Math.min(B.hand.length - 1, i)], w: (B.w ?? 2.2) * wd, flex: flex * (1 - k * 0.7), curl: B.curl ?? 1.4, ink: row('pri', i, B.pri, far) }); }
  const sec = []; for (let i = 0; i < B.sec; i += st) { const k = i / (B.sec - 1 || 1); sec.push({ at: [lerp(A.len + 0.6, 1.4, k), 1.4], a: lerp(82, 108, k), len: lerp(B.arm[0], B.arm[1], k), w: (B.w2 ?? 2.3) * wd, flex: flex * 0.4, ink: row('sec', i, B.sec, far) }); }
  for (const q of pri) quill(L, H, q, q.ink); for (const q of sec) quill(L, A, q, q.ink);
  // the coverts: two rows on the arm, one over the roots of the hand; each lies on the shadow it throws
  const cov = (f, n0, u0, u1, a0, a1, len, w, kind) => { const n = co ? Math.max(2, Math.ceil(n0 / 2)) : n0, l = []; for (let i = 0; i < n; i++) { const k = i / (n - 1); l.push({ at: [lerp(u1, u0, k), 0.8], a: lerp(a1, a0, k), len: Array.isArray(len) ? lerp(len[1], len[0], k) : len, w: w * wd, tip: 0.5, n: 5, sq: 0.1, ink: row(kind, i, n, far) }); } const sh = row('shade', 0, 1, far); for (const q of l) quill(L, f, { ...q, len: q.len + 1.3 }, () => sh); for (const q of l) quill(L, f, q, q.ink); };
  cov(H, B.hc ?? 4, 0.4, H.len * 0.36 * sp, 70, lerp(60, 8, open), [B.gc, B.gc * 1.1], 2.2, 'gc'); cov(A, B.ac ?? 5, 1.4, A.len + 0.4, 104, 80, B.gc, 2.3, 'gc'); cov(A, B.ac ?? 5, 1, A.len, 104, 84, B.gc * 0.5, 2.2, 'lc');
}
// the bone along the front of it: broad at the shoulder, running out along the hand
export function edge(L, W, r, R, to = 0.55) { const [A, H] = W, P = [[on(A, -1, 0), r[0]], [on(A, A.len * 0.5, 0), r[1]], [A.end, r[1]], [on(H, H.len * to * 0.5, 0), r[2]], [on(H, H.len * to, 0.2), r[2] * 0.6]]; for (const [k, c] of [[1, R[0]], [0, R[1]]]) for (let i = 1; i < P.length; i++) { const [a, ra] = P[i - 1], [b, rb] = P[i], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, up = ny > 0 ? -1 : 1, e = k ? 1 : 0; L.poly([[a[0] + nx * ra * up, a[1] + ny * ra * up], [b[0] + nx * rb * up, b[1] + ny * rb * up], [b[0] - nx * rb * up * (e ? 1 : -0.1), b[1] - ny * rb * up * (e ? 1 : -0.1)], [a[0] - nx * ra * up * (e ? 1 : -0.1), a[1] - ny * ra * up * (e ? 1 : -0.1)]], c); } }
void mul; void turn3; void clamp;
// a line of links or a cord that hangs from A, n pieces of d px each, every one turned by its own angle (degrees, 90 straight down): it keeps its length in every key
export const cord = (A, n, d, ang) => { const P = [A]; for (let i = 0; i < n; i++) { const a = (typeof ang === 'function' ? ang(i / (n - 1 || 1), i) : ang) * G, q = P[P.length - 1]; P.push([q[0] + Math.cos(a) * d, q[1] + S(a) * d, q[2]]); } return P; };
// ... and one that hangs between two points A and B at a length of its own
export function swag(A, B, len, n = 12, sway = 0) { const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy), sag = Math.sqrt(Math.max(0, len * len - l * l)) * 0.62; return Array.from({ length: n + 1 }, (_, i) => { const t = i / n, k = 4 * t * (1 - t); return [lerp(A[0], B[0], t) + sway * k, lerp(A[1], B[1], t) + sag * k, 0]; }); }
// evenly along a line of points, every d px: [x, y]
export function stepped(P, d) { const o = [P[0]]; let left = d; for (let i = 1; i < P.length; i++) { let [x, y] = P[i - 1]; const [X, Y] = P[i]; let l = Math.hypot(X - x, Y - y); while (l >= left) { x += ((X - x) / l) * left; y += ((Y - y) / l) * left; o.push([x, y]); l -= left; left = d; } left -= l; } return o; }
// a tapering tentacle or tail through points, r0 px across at the root and r1 at the end: lit above, dark below
export function lash(L, P, r0, r1, [hi, mid, lo]) { const n = P.length - 1, side = P.map((q, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, r = lerp(r0, r1, i / n) / 2; let nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; if (ny > 0 || (Math.abs(ny) < 0.05 && nx < 0)) { nx = -nx; ny = -ny; } return [nx * r, ny * r]; }); for (const [u, v, c] of [[1, -1, mid], [-0.3, -1, lo], [1, 0.35, hi]]) for (let i = 1; i <= n; i++) { const a = P[i - 1], b = P[i], p = side[i - 1], q = side[i]; L.poly([[a[0] + p[0] * u, a[1] + p[1] * u], [b[0] + q[0] * u, b[1] + q[1] * u], [b[0] + q[0] * v, b[1] + q[1] * v], [a[0] + p[0] * v, a[1] + p[1] * v]], c); } L.line(P, mid); }
// a fly's wing: a long clear leaf on a bone, its front rib and three veins, each cell between them its own tone. f a bone from hinge(); w its half width; flex its bow
export function pane(L, f, { len, w, flex = 0, far, R, rib = [1, 6], vein, front }) {
  const n = 12, q = (t, k) => on(f, len * t, (k * 0.5 + 0.34) * w * 1.1 * Math.min(1, 0.3 + t * 1.5) * (t > 0.7 ? Math.sqrt(Math.max(0.04, 1 - ((t - 0.7) / 0.3) ** 2)) : 1), flex * t * t), d = far ? 1 : 0, hi = Math.min(R.length - 1, rib[1] ?? 6);
  const cell = (k0, k1, c) => { for (let i = 0; i < n; i++) L.poly([q(i / n, k0), q((i + 1) / n, k0), q((i + 1) / n, k1), q(i / n, k1)], typeof c === 'function' ? c((i + 0.5) / n) : c); };
  cell(-1, -0.45, (t) => R[(t > 0.62 ? 5 : 4) - d]); cell(-0.45, 0.1, (t) => R[(t > 0.4 && t < 0.72 ? 4 : 3) - d]); cell(0.1, 0.6, (t) => R[(t > 0.72 ? 4 : 3) - d]); cell(0.6, 1, () => R[2 - (d ? 1 : 0)]);
  L.line([q(0.04, -0.45), q(0.5, -0.4), q(0.94, -0.1)], vein ?? R[1]); L.line([q(0.3, 0.02), q(0.62, 0.62)], vein ?? R[1]);
  L.line([q(0, -0.9), q(0.35, -1), q(0.72, -1), q(0.92, -0.8)], front ?? R[Math.max(0, hi - 1 - d)] ?? R[5 - d]);
}
// a fin or a skin on many bones: one sheet that rolls from its root to its point, stretched on ribs that run back from its front edge to a hem cut in scallops. F the bones from hinge();
// chord(t) how deep it is t of the way out, sweep(t) how far back its front edge has gone; ribs: [where it leaves the front edge, where it meets the hem] each 0..1; ink(t, k, panel 0..1, over) -> a colour (k 0 front 1 hem; over: its upper side is seen); rib(t, far) -> a colour
export function fin(L, F, { chord, sweep, ribs, ink, rib, scallop = 0.2, n = 30, bow = 0 }) {
  const len = F.reduce((a, f) => a + f.len, 0), at = (t, v) => { let u = t * len, i = 0; while (i < F.length - 1 && u > F[i].len) { u -= F[i].len; i++; } const f = F[i], g = u < f.len / 2 ? F[Math.max(0, i - 1)] : F[Math.min(F.length - 1, i + 1)], m = Math.abs(u / f.len - 0.5) , w = [0, 1, 2].map((q) => lerp(f.v[q], g.v[q], m)), nn = [0, 1, 2].map((q) => lerp(f.n[q], g.n[q], m)); return [0, 1, 2].map((q) => f.o[q] + f.u[q] * u + w[q] * v + nn[q] * bow * (v / 10) ** 2); };
  const H = ribs.map((r) => r[1]), hem = (t) => { let a = -1, b = 9; for (const h of H) { if (h <= t && h > a) a = h; if (h >= t && h < b) b = h; } if (a < 0 || b > 1) return [1, 0.5]; const k = b === a ? 0 : (t - a) / (b - a); return [1 - scallop * S(k * Math.PI) ** 0.7, k]; }, q = (t, k) => at(t, sweep(t) + chord(t) * k);
  const m = 6; for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, [h0] = hem(t0), [h1] = hem(t1), pan = hem((t0 + t1) / 2)[1]; for (let j = 0; j < m; j++) { const P = [q(t0, (j / m) * h0), q(t1, (j / m) * h1), q(t1, ((j + 1) / m) * h1), q(t0, ((j + 1) / m) * h0)], ar = (P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0]); L.poly(P, ink((t0 + t1) / 2, (j + 0.5) / m, pan, ar * F[0].s < 0)); } }
  for (const [a, b] of ribs) { const R = Array.from({ length: 9 }, (_, i) => { const k = i / 8; return q(lerp(a, b, k ** 0.8), k); }); for (let i = 1; i < 9; i++) L.line([R[i - 1], R[i]], rib((i - 0.5) / 8)); }
  return { q, hem: H.map((h) => q(h, 1)), tip: q(1, 0) };
}
// a thing that is thrown, painted at nine angles, straight up (0) by way of level (4) to straight down (8), n frames of each: angle k frame i is k * n + i. draw(L, q, i): q(u, v) a point u px along its flight, v to its right
export const aimed = (name, n, draw, r = 12) => Array.from({ length: 9 * n }, (_, j) => { const a = (Math.floor(j / n) - 4) * 22.5 * G, s = stage({ w: r, h: r, n: 9 * n }, { name, j }), L = sheet(s), ca = Math.cos(a), sa = S(a); draw(L, (u, v) => [u * ca - v * sa, u * sa + v * ca - 10], j % n); L.img.outline(INK); const o = s.P([0, -10]).map(Math.round); return { img: L.img, ox: o[0], oy: o[1] }; });
export const round = (L, q, u, v, r, c) => { const [x, y] = q(u, v), X = Math.round(x), Y = Math.round(y); for (let b = -r - 1; b <= r + 1; b++) for (let a = -r - 1; a <= r + 1; a++) if (a * a + b * b <= r * r + r * 0.6) L.dot([X + a, Y + b], c); };
// where the end of a limb has been: a line of light round C to the point Q, deg degrees long, broad behind it and thin at its far end; R three tones
export const trace = (L, C, Q, deg, R, w = 1, off = 2) => { const n = 14, r = Math.hypot(Q[0] - C[0], Q[1] - C[1]) + off, a1 = Math.atan2(Q[1] - C[1], Q[0] - C[0]), d = (deg * Math.PI) / 180, p = (t, k) => [C[0] + Math.cos(a1 + d * (1 - t)) * (r + k), C[1] + S(a1 + d * (1 - t)) * (r + k)]; for (let i = 0; i < n; i++) { const t = i / n, k = 0.35 + t * w * 0.7; L.poly([p(t, -k), p((i + 1) / n, -k), p((i + 1) / n, k), p(t, k)], R[t > 0.7 ? 2 : t > 0.4 ? 1 : 0]); } };
