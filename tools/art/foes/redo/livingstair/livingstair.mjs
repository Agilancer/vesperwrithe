// The Living Stair (a new kind, number 6 of the owner's wish list): a flight that was not there last time. Nine oak steps and a wide bottom one, a rail, a brass ball on
// the newel, and a red runner held down with rods; no other stair in the castle has a runner. The bottom step is its mouth, the runner is its tongue, and the brass ball is
// an eye with the lid down. Its fight is src/foes/redo/livingstair.js.
//   the chain   nine steps from the foot (its head) to the top (its tail). f: how each runs, in degrees: 45 as a stair lies, 0 along the floor, 90 straight up behind it, below
//               0 down. A step is drawn in a stair's own space (x forward, y up, 10 up and 10 back) and carried round with its bit of the chain, so that lying down it is a saw
//   the head    the bottom step: h how far its nose is up, j how wide it is open, e how far the lid is up (0 shut .. 2), nw how the newel leans, look where the eye is turned
import { shape, tube, puff, finish, lay, R, INK, PAL, DUST, k, bakeClips } from '../thieves/_thieves.mjs';
const { ENV } = PAL, OAK = ENV.wood, RED = ENV.carpet, AU = ENV.gold, BONE = PAL.PHOBOS.bone, D = Math.PI / 180, { sin, cos, max, min, abs, round, PI } = Math;
export const K = { w: 40, h: 60, canvas: { w: 360, h: 200, ox: 130 } };
const S = 10, L0 = S * Math.SQRT2, N = 9, DEEP = 8, lerp = (a, b, t) => a + (b - a) * t;
const turn = (q, d) => { const s = sin(d * D), c = cos(d * D); return [q[0] * c + q[1] * s, -q[0] * s + q[1] * c]; };
const nor = (f) => [sin(f * D), cos(f * D)];
// where the chain lies: its joints, foot to top, in px from his place on the floor (y up)
export const chain = (p) => { const P = [[0, 0]]; for (let i = 0; i < N; i++) { const q = P[i], f = p.f[i]; P.push([q[0] - cos(f * D) * L0, q[1] + sin(f * D) * L0]); }
  const lo = p.y ?? -min(...P.map((q, i) => q[1] - nor(p.f[min(i, N - 1)])[1] * DEEP), ...P.map((q) => q[1])), dx = p.tx !== undefined ? p.tx - P[N][0] : p.x ?? 0; return P.map((q) => [q[0] + dx, q[1] + lo + (p.up || 0)]); };
const mapOf = (st, o, d) => { const X = st.frame.ox, Y = st.frame.oy; return (x, y) => { const q = turn([x, y], d); return [X + o[0] + q[0], Y - o[1] - q[1]]; }; };
// one step: the block, its tread with a lit nose, the runner over tread and riser, a rod in the corner
function step(L, m, i, bare) {
  shape(L, m, [[-0.4, -0.6], [-0.4, S], [-S - 1, S], [-S - 1, S - 2]], OAK, 2, { sharp: true, front: 1, planes: [[1, [[-3, 0], [-3, S - 3], [-S - 1, S - 3], [-S, S]]]] });
  shape(L, m, [[1.8, S - 2.4], [1.8, S + 0.4], [-S - 1, S + 0.4], [-S - 1, S - 2.4]], OAK, 3, { sharp: true, top: 2 });
  if (!bare) { shape(L, m, [[0, 0.4], [1.4, 0.4], [1.4, S - 2.2], [0, S - 2.2]], RED, 2, { sharp: true, top: 0, back: 0, under: 0 }); shape(L, m, [[2.6, S - 1.2], [2.6, S + 1.4], [-S + 0.6, S + 1.4], [-S + 0.6, S - 0.2], [0.6, S - 0.2]], RED, 3, { sharp: true, back: 0, under: -1 }); shape(L, m, [[-S + 0.2, S + 0.2], [-S + 2, S + 0.2], [-S + 2, S + 2], [-S + 0.2, S + 2]], AU, 3, { sharp: true, under: -1 }); }
}
// awake, what is left of a baluster is a stake, splintered at the end of it
function spine(L, m, len) { const c = m(-4.5, S - 1), t = m(-9.5, S + len); tube(L, c, t, [[0, 1.7, 1.7], [0.25, 1.9, 1.9], [0.45, 1.2, 1.2], [0.8, 0.9, 0.9], [1, 0.5, 0.5]], OAK, 3); const e = m(-10.4, S + len + 1.5), g = m(-8.4, S + len - 1); L.px(round(t[0]), round(t[1]), OAK[5]); L.px(round(e[0]), round(e[1]), OAK[5]); L.px(round(g[0]), round(g[1]), OAK[4]); }
// at rest: the balusters, and one rail from newel to newel; where a step is lifted (sh) its length of the rail goes up with it. a, b the two newels' necks, in the frame
function handrail(L, st, a, b, B, sh) { const n = B.length, at = (x) => lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])); for (const [x, y, u] of B) tube(L, [x, y - u], [x, at(x) - u], [[0, 1.2, 1.2], [0.3, 1.8, 1.8], [0.5, 1, 1], [1, 1.2, 1.2]], OAK, 2);
  const X = [a[0], ...B.slice(0, -1).map((q, i) => (q[0] + B[i + 1][0]) / 2), b[0]], U = B.map((q) => q[2]); if (!sh.some(Boolean)) { tube(L, a, b, [[0, 1.8, 1.8], [1, 1.8, 1.8]], OAK, 3); return; } for (let i = 0; i < n; i++) tube(L, [X[i], at(X[i]) - U[i]], [X[i + 1] - (U[i] !== U[i + 1] && i < n - 1 ? 1 : 0), at(X[i + 1]) - U[i]], [[0, 1.8, 1.8], [1, 1.8, 1.8]], OAK, 3); }
// what holds a stair up: two posts under the string and a brace to each
function posts(L, st, P) { const Y = st.frame.oy, X = st.frame.ox; for (const [i, w] of [[5, 13], [8, 17]]) { const x = round(X + P[i][0]) + 2, y = round(Y - P[i][1]) + 11; tube(L, [x, y - 3], [x, Y], [[0, 1.6, 1.6], [1, 1.6, 1.6]], OAK, 2, { cap0: 0, cap1: 0 }); tube(L, [x, y + w], [x + w - 3, y + 1], [[0, 1.1, 1.1], [1, 1.1, 1.1]], OAK, 2); L.rect(x - 3, Y - 2, 7, 2, OAK[1]); } }
// the brass ball: a lid of brass, and under it an amber eye
function ball(L, st, c, r, p) { const [cx, cy] = [round(c[0]), round(c[1])], e = p.e || 0, l = p.look || [1, 0];
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (x * x + y * y > r * r + 1.5) continue; const v = x * 0.5 - y * 0.8; L.px(cx + x, cy + y, AU[v > r * 0.62 ? 5 : v > r * 0.1 ? 4 : v > -r * 0.5 ? 3 : v > -r * 0.85 ? 2 : 1]); }
  if (!e) { L.rect(cx - r + 1, cy + 1, 2 * r - 1, 1, AU[1]); return; } const o = e > 1.5 ? r - 1 : 1; const lid = (x) => (e > 1.5 ? -r + 3 + (x > 0 ? 1 : 0) + (x > 2 ? 1 : 0) : -1); for (let y = -o; y <= o; y++) for (let x = -r + 1; x <= r - 1; x++) if (x * x + y * y <= (r - 1) * (r - 1) + 0.5 && y >= lid(x)) L.px(cx + x, cy + y, BONE[y === lid(x) ? 3 : 5]); const px = cx + round(l[0] * (r - 3)), py = cy + round(l[1] * max(0, o - 1)); for (let j = -min(1, o); j <= min(1, o); j++) for (let i = -1; i <= 1; i++) if (py + j - cy >= lid(px + i - cx)) L.px(px + i, py + j, i ? RED[4] : INK); }
function newel(L, st, m, len, a, p, eye) { const o = m(0, 0), q = turn([0, len], a), t = [o[0] + q[0], o[1] - q[1]]; tube(L, o, t, [[0, 2.6, 2.6], [0.16, 2.6, 2.6], [0.24, 1.6, 1.6], [0.5, 2.2, 2.2], [0.78, 1.5, 1.5], [0.86, 2.6, 2.6], [1, 2.6, 2.6]], OAK, 3); const g = turn([0, len + (eye ? 4 : 3)], a), b = [o[0] + g[0], o[1] - g[1]]; ball(L, st, b, eye ? 5 : 3, eye ? p : {}); return b; }
// its tongue: a line of points from the mouth, [x, y] in px; the runner's gold edge, and tassels at the end of it
function tongue(L, st, pts) { const X = st.frame.ox, Y = st.frame.oy, Q = pts.map(([x, y]) => [X + x, Y - y]); for (let i = 0; i + 1 < Q.length; i++) { tube(L, Q[i], Q[i + 1], [[0, 3, 3], [1, 3, 3]], RED, 3, { cap0: 1, cap1: 1 }); }
  for (let i = 0; i + 1 < Q.length; i++) { const [a, b] = [Q[i], Q[i + 1]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])); for (let j = 0; j <= n; j++) { const x = round(lerp(a[0], b[0], j / n)), y = round(lerp(a[1], b[1], j / n)); if (((x + i) >> 1) % 5 < 2) L.px(x, y, AU[4]); else L.px(x, y, RED[4]); } }
  const n = Q.length - 1, a = Q[n], d = [Q[n][0] - Q[n - 1][0], Q[n][1] - Q[n - 1][1]], l = Math.hypot(...d) || 1, u = [d[0] / l, d[1] / l]; for (const s of [-3, -1, 1, 3]) for (let j = 0; j < 6 - (abs(s) > 1 ? 1 : 0); j++) L.px(round(a[0] + u[0] * (1 + j) - u[1] * s), round(a[1] + u[1] * (1 + j) + u[0] * s), AU[j < 2 ? 4 : 3]); }
// the bottom step. Shut: a wide round-nosed step on its plinth. Open: teeth
function head(st, o, p) { const J = p.j || 0, h = p.h || 0, m = mapOf(st, o, h), hinge = [-9, 5], up = (x, y) => { const q = turn([x - hinge[0], y - hinge[1]], -J); return m(hinge[0] + q[0], hinge[1] + q[1]); }, dn = (x, y) => { const q = turn([x - hinge[0], y - hinge[1]], J * (p.jd ?? 0.25)); return m(hinge[0] + q[0], hinge[1] + q[1]); };
  if (J > 4) lay(st, (L) => { const a = up(13, 4), b = dn(13, 5), c = m(-9, 5), X = [up(-9, 4), a, b, c]; L.poly(X, RED[0]); L.poly([c, [lerp(c[0], a[0], 0.7), lerp(c[1], a[1], 0.7)], [lerp(c[0], b[0], 0.7), lerp(c[1], b[1], 0.7)]], RED[1]); });
  lay(st, (L) => { shape(L, dn, [[-11, 0], [14, 0], [15.4, 2], [14, 4.6], [-11, 4.6]], OAK, 2, { sharp: true, top: J > 4 ? 1 : 0, planes: [[1, [[-11, 0], [15, 0], [15, 1.6], [-11, 1.6]]]] }); if (J >= 25) for (const x of [3, 7.5, 12]) shape(L, dn, [[x - 1.6, 4.2], [x + 1.6, 4.2], [x + 0.4, 8.4], [x - 0.6, 8.4]], BONE, 4, { sharp: true }); });
  if (p.tg) lay(st, (L) => tongue(L, st, p.tg), { sep: INK });
  lay(st, (L) => { if (J > 4) for (const x of J < 25 ? [-1, 4, 9, 13.6] : [0, 4.5, 9, 13]) { const b = J < 25 ? 1.4 : 1.8, d = J < 25 ? 1.8 : 0.6; shape(L, up, [[x - b, 5.4], [x + b, 5.4], [x + 0.5, d], [x - 0.4, d]], BONE, 5, { sharp: true }); }
    shape(L, up, [[-11, 5], [13, 5], [13, S - 2], [-11, S - 2]], OAK, 2, { sharp: true, front: 1 }); shape(L, up, [[-11, S - 2.4], [15, S - 2.4], [16.4, S - 1], [15, S + 0.6], [-11, S + 0.6]], OAK, 3, { sharp: true, top: 2 });
    shape(L, up, [[13, 5.2], [14.6, 5.2], [14.6, S - 2], [13, S - 2]], RED, 2, { sharp: true, top: 0, back: 0, under: 0 }); shape(L, up, [[-10, S], [16.4, S], [17.4, S - 1], [16, S + 1.6], [-10, S + 1.6]], RED, 3, { sharp: true, back: 0 }); shape(L, up, [[-10, S + 0.4], [-8, S + 0.4], [-8, S + 2.2], [-10, S + 2.2]], AU, 3, { sharp: true }); }, { sep: INK });
  return up; }
export const paint = (st, f, p) => {
  const X = st.frame.ox, Y = st.frame.oy; let tip = [0, -30], ext = [0, 0, 0, 0];
  if (p.loose) {   // it has come apart: [x, up, turned] a step, and the runner over the heap
    p.loose.forEach(([x, y, a], i) => lay(st, (L) => { const m = mapOf(st, [x, y], a); if (i % 3 === 0) spine(L, m, 15); step(L, m, i, i > 5); shape(L, m, [[0, 0], [-S, S], [-S - 5, S - 5], [-5, -5]], OAK, 2, { sharp: true }); }, { sep: INK }));
    if (p.jaw) { const up = head(st, [p.jaw[0], p.jaw[1]], { h: p.jaw[2], j: p.jaw[3] ?? 20 }); void up; } if (p.post) lay(st, (L) => newel(L, st, mapOf(st, [p.post[0], p.post[1]], 0), 24, p.post[2], p, 0), { sep: INK });
    if (p.tg) lay(st, (L) => tongue(L, st, p.tg), { sep: INK }); if (p.ball) lay(st, (L) => ball(L, st, [X + p.ball[0], Y - p.ball[1]], 5, p), { sep: INK });
    ext = [-46, 24, 92, 24];
  } else {
    const P = chain(p), sh = p.sh || [];
    if (!p.ring) { lay(st, (L) => { newel(L, st, mapOf(st, [P[N][0] + (p.f[N - 1] > 20 ? 3 : 0), P[N][1]], 0), p.tn ?? 26, p.ta ?? p.f[N - 1] - 45, p, 0); });
      if (p.awake) lay(st, (L) => { for (let i = N - 1; i > 0; i -= 2) spine(L, mapOf(st, P[i], p.f[i] - 45), 17); });
      else { if (p.posts) lay(st, (L) => posts(L, st, P), { sep: INK }); lay(st, (L) => { const a = [X + P[0][0] - 6, Y - P[0][1] - 28], t = turn([0, (p.tn ?? 26) - 2], p.ta ?? 0), b = [X + P[N][0] + 3 + t[0], Y - P[N][1] - t[1]], B = []; for (let i = 1; i < N; i++) { const q = mapOf(st, P[i], p.f[i] - 45)(-4.5, S); B.push([q[0], q[1], sh[i] || 0]); } handrail(L, st, a, b, B, sh); }); } }
    // the string: what the steps are housed in, foot to top, a bit to a step
    lay(st, (L) => { for (let i = N - 1; i >= 0; i--) { const a = P[i], b = P[i + 1], na = nor(i ? (p.f[i] + p.f[i - 1]) / 2 : p.f[i] - (p.ring ? 20 : 0)), nb = nor(i < N - 1 ? (p.f[i] + p.f[i + 1]) / 2 : p.f[i] + (p.ring ? 20 : 0)), low = p.ring ? DEEP - 1 : DEEP + 1, q = (o, n, d) => [X + o[0] - n[0] * d, Y - o[1] + n[1] * d], id = (x, y) => [x, y];
      const g = (t, d) => { const u = q(a, na, d), v = q(b, nb, d); return [lerp(u[0], v[0], t), lerp(u[1], v[1], t)]; };
      shape(L, id, [g(0, -1.5), g(1, -1.5), g(1, DEEP), g(0, DEEP)], OAK, 3, { sharp: true, back: 0, front: 0, top: 0, under: -2, planes: [[4, [g(0, 0.4), g(1, 0.4), g(1, 1.8), g(0, 1.8)]], [2, [g(0, DEEP - 4.4), g(1, DEEP - 4.4), g(1, low), g(0, low)]], [1, [g(0, DEEP - 2.4), g(1, DEEP - 2.4), g(1, low), g(0, low)]]], lines: i % 3 === 1 ? [[2, [g(0.2, 3.2), g(0.8, 3.2)]]] : [] }); } });
    for (let i = N - 1; i > 0; i--) lay(st, (L) => { const q = nor(p.f[i]), u = sh[i] || 0; step(L, mapOf(st, [P[i][0] + q[0] * u, P[i][1] + q[1] * u], p.f[i] - 45), i); });
    const f0 = p.f[0], hy = p.ring ? 0 : min(DEEP, max(0, P[0][1])), h = p.h ?? 0, d = turn([0, -hy], h), o = [P[0][0] + d[0], P[0][1] + d[1]]; void f0;
    lay(st, (L) => step(L, mapOf(st, P[0], p.f[0] - 45), 0));
    const up = head(st, o, { ...p, h }), nm = up(-6, S); if (!p.ring) lay(st, (L) => { const b = newel(L, st, () => nm, p.nl ?? 24, (p.nw || 0) + (p.awake ? h * 0.5 : 0), p, 1); tip = [b[0] - X, b[1] - Y]; }, { sep: INK });
    else { const c = [P.reduce((s, q) => s + q[0], 0) / P.length, P.reduce((s, q) => s + q[1], 0) / P.length]; lay(st, (L) => { tube(L, nm, [X + c[0], Y - c[1]], [[0, 2.4, 2.4], [0.2, 1.5, 1.5], [1, 1.5, 1.5]], OAK, 3); ball(L, st, [X + c[0], Y - c[1]], 5, p); }, { sep: INK }); tip = [c[0], -c[1]]; }
    const A = [...P, o], x0 = min(...A.map((q) => q[0])), x1 = max(...A.map((q) => q[0])) + 12, y1 = max(...A.map((q) => q[1])) + 10; ext = [x0, y1, x1 - x0, y1 - max(0, min(...A.map((q) => q[1])) - 8)];
  }
  const own = (c) => AU.includes(c) || RED.includes(c) || BONE.includes(c);
  return finish(st, { foot: 0, bright: 999, back: -999, body: (p.box || [ext[0], -ext[1], ext[2], ext[3]]).map(R), keep: own, hold: (c) => OAK.includes(c), tip: tip.map(R), low: 0, air: p.dust || p.air ? (L) => { for (const [x, r] of p.dust || []) puff(L, [X + x, Y], r, DUST); if (p.air) p.air(L, X, Y); } : 0 });
};
// ---- how it lies
const all = (v) => Array(N).fill(v), mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)), HUMP = [0.1, 0.8, 1, 0.75, 0.05, -0.7, -1, -0.85, -0.15];
const wide = (f) => f.reduce((s, a) => s + cos(a * D) * L0, 0), worm = (a) => HUMP.map((v) => v * a), forWide = (w) => { let lo = 0, hi = 80; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (wide(worm(m)) > w) lo = m; else hi = m; } return worm(lo); };
const REST = { f: all(45), x: 45, y: 0, h: 0, posts: 1 }, UP = { awake: 1, posts: 0 };
const LOOM = [-52, -38, -14, 8, 16, 6, -10, -20, 0], TALL = [-96, -92, -88, -84, -80, -70, -52, -22, -2], LONG = [0, 4, 2, 0, 0, 0, 0, 0, 0];
const stand = (o) => ({ ...UP, f: LOOM, tx: -62, h: -6, e: 2, j: 12, nw: 8, ...o }), hoop = (a) => ({ awake: 1, ring: 1, e: 2, j: 12, f: all(0).map((_, i) => a + i * 40), h: a - 18, x: 0 });
const ring = (a, o) => { const q = hoop(a), P = chain({ ...q, y: 0 }), c = [P.reduce((s, v) => s + v[0], 0) / P.length, P.reduce((s, v) => s + v[1], 0) / P.length]; return { ...q, x: -c[0], y: 30 - c[1], look: [sin(a * D), 0], ...o }; };
const cup = (f, o) => { const q = { ...UP, e: 2, f, ...o }, P = chain({ ...q, x: 0 }); return { ...q, x: -(min(...P.map((v) => v[0])) + max(...P.map((v) => v[0]))) / 2 }; };
const lick = (n, a = 3, ph = 0, y = 5) => Array.from({ length: max(2, round(n / 9) + 1) }, (_, i) => [62 + (i * n) / (max(2, round(n / 9) + 1) - 1), y + (i ? max(-1.5, sin(i * 0.9 + ph) * a) : 1)]);
const LICK = { ...UP, f: [4, 26, 30, 14, -8, -20, -26, -16, 0], tx: -62, h: 4, e: 2, nw: -20 };
export const clips = {
  // as it lies in wait; and the lid, once in a long while
  rest: { loop: true, keys: [k(200, REST)] },
  peek: { keys: [k(8, { ...REST, e: 1 }), k(26, { ...REST, e: 1, look: [1, 0] }), k(20, { ...REST, e: 1, look: [-1, 0] }), k(8, REST)] },
  // somebody is on it: a shiver from the foot to the top, and then the whole of it kicks
  buck: { ev: { 4: 'kick' }, tell: [1, 'glint', 0], keys: [k(6, { ...REST, e: 1, ta: 12, sh: [0, 4, 2] }), k(6, { ...REST, e: 2, ta: -12, sh: [0, 1, 4, 6, 3] }), k(6, { ...REST, e: 2, j: 12, ta: 12, sh: [0, 0, 0, 2, 4, 6, 3] }), k(8, { ...REST, e: 2, j: 18, f: [45, 42, 40, 38, 36, 34, 32, 30, 28], ta: -16, posts: 0, sh: [0, 0, 0, 0, 0, 2, 4, 6, 4] }), k(5, { ...REST, ...UP, e: 2, j: 28, f: [48, 58, 68, 76, 84, 88, 90, 92, 94] }), k(7, { ...REST, ...UP, e: 2, j: 30, f: [44, 58, 72, 78, 74, 60, 44, 30, 20] }), k(7, stand({ f: mix(all(45), LOOM, 0.6), j: 18 }))] },
  wake: { tell: [1, 'glint', 0], keys: [k(7, { ...REST, e: 1, ta: 8, sh: [0, 3, 0, 3, 0, 3, 0, 3] }), k(7, { ...REST, e: 2, ta: -12, posts: 0, sh: [0, 0, 4, 0, 4, 0, 4, 0, 4] }), k(7, { ...REST, ...UP, e: 2, j: 14, f: [20, 34, 44, 42, 34, 22, 8, -6, -14], y: undefined }), k(7, stand({ j: 34, f: mix(LOOM, TALL, 0.25), h: -22 })), k(12, stand({ j: 38, h: -26 }))] },
  // and, let alone, it lies down again and is a stair once more: the wake, backwards
  lay: { keys: [k(7, stand({ j: 34, f: mix(LOOM, TALL, 0.25), h: -22 })), k(8, { ...REST, ...UP, e: 2, j: 14, f: [20, 34, 44, 42, 34, 22, 8, -6, -14], y: undefined }), k(6, { ...REST, e: 2, ta: 10, posts: 0, sh: [0, 0, 3, 0, 3, 0, 3, 0, 3] }), k(8, { ...REST, e: 1, ta: -6 })] },
  idle: { loop: true, keys: [k(14, stand()), k(12, stand({ f: mix(LOOM, all(0), 0.08), h: -3, nw: 11 })), k(14, stand({ f: mix(LOOM, all(0), 0.14), h: -1, j: 8, nw: 13 })), k(12, stand({ f: mix(LOOM, all(0), 0.08), h: -4, nw: 10 }))] },
  // an inchworm's way of going: the head out while the tail holds, the tail up while the head holds
  walk: { loop: true, adv: 1, sfx: { 0: 'creak', 4: 'knock' }, keys: Array.from({ length: 8 }, (_, j) => { const w = j < 4 ? lerp(84, 124, j / 4) : lerp(124, 84, (j - 4) / 4), f = forWide(w); return k(6, { ...UP, f, x: w / 2, e: 2, h: j < 4 ? -8 : 0, j: j < 4 ? 14 : 4, nw: j < 4 ? -8 : 12, up: 0 }); }) },
  turn: { keys: [k(5, { ...UP, f: forWide(76), x: 38, e: 2, nw: 20 }), k(6, { ...UP, f: [70, 74, 66, 40, 0, -40, -66, -74, -70], x: 26, e: 2, nw: 40, h: 20 })] },
  // the runner, along the boards: over it. What it takes hold of it brings home
  lash: { tell: [1, 'glint', 0], hit: { 3: [58, -15, 78, 15], 4: [58, -15, 106, 15] }, ev: { 3: 'lick' }, keys: [k(8, { ...LICK, j: 26, h: -10 }), k(18, { ...LICK, f: mix(LICK.f, forWide(96), 0.7), j: 44, h: -14, tg: [[52, 9], [60, 12], [66, 18], [63, 25], [56, 26]] }), k(3, { ...LICK, j: 40, tg: lick(40, 2) }), k(4, { ...LICK, j: 36, tg: lick(72, 2.4, 1) }), k(8, { ...LICK, j: 34, tg: lick(100, 3, 2) }), k(5, { ...LICK, j: 34, tg: lick(72, 4, 3) }), k(5, { ...LICK, j: 28, tg: lick(34, 3, 4) }), k(6, { ...LICK, j: 10 })] },
  reel: { loop: true, keys: [k(5, { ...LICK, j: 34, tg: lick(60, 3, 3) }), k(5, { ...LICK, j: 30, tg: lick(34, 3, 4) })] },
  bite: { tell: [0, 'glint', 0], hit: { 2: [40, -34, 44, 34] }, keys: [k(12, { ...LICK, j: 30, h: -10 }), k(18, { ...LICK, j: 50, h: -20 }), k(5, { ...LICK, j: 0, h: 6 }), k(10, { ...LICK, j: 6 })] },
  // up on its tail, the whole height of a storey, and over: out from under, or in behind it
  fall: { tell: [2, 'heavy', 0], hit: { 5: [-20, -46, 122, 46], 6: [-20, -26, 128, 26] }, ev: { 6: 'land' }, keys: [k(7, stand({ f: mix(LOOM, TALL, 0.4), h: -20 })), k(7, stand({ f: mix(LOOM, TALL, 0.8), h: -30, j: 24 })), k(24, stand({ f: TALL, h: -8, j: 34, nw: 20 })), k(6, stand({ f: TALL.map((v) => v - 5), h: -14, j: 40, nw: 26 })), k(4, stand({ f: [-52, -56, -60, -62, -62, -58, -46, -22, -2], h: 24, j: 40, nw: -20 })), k(3, stand({ f: [-14, -20, -24, -26, -26, -24, -18, -8, 0], h: 20, j: 34, nw: -30 })), k(8, stand({ f: LONG, h: 0, j: 6, e: 0, nw: -14, dust: [[-30, 5], [20, 6], [72, 8]] }))] },
  flat: { loop: true, keys: [k(12, stand({ f: LONG, h: 0, j: 16, e: 1, nw: -20, tg: lick(16, 0, 0, 3) })), k(12, stand({ f: [0, 6, 4, 0, -2, 0, 2, 0, -2], h: 0, j: 12, e: 1, nw: -8, tg: lick(18, 0, 0, 3) }))] },
  rise: { keys: [k(6, stand({ f: mix(LONG, LOOM, 0.4), h: -4, j: 20 })), k(6, stand({ f: mix(LONG, LOOM, 0.8) }))] },
  // it takes hold of its own top step, and comes along the floor as a hoop
  curl: { tell: [3, 'heavy', 0], keys: [k(6, cup([-54, -40, -16, 10, 34, 56, 72, 80, 78], { h: -16, j: 24 })), k(5, cup([-72, -48, -16, 18, 52, 84, 112, 134, 150], { h: -34, j: 34 })), k(6, ring(-90)), k(6, ring(-70)), k(6, ring(-90)), k(6, ring(-108)), k(5, ring(-90))] },
  wheel: { loop: true, hit: Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i, [-20, -44, 40, 44]])), keys: Array.from({ length: 8 }, (_, i) => k(5, ring(-90 + i * 45, { dust: i & 1 ? [[-26, 4]] : [[-32, 3]] }))) },
  dizzy: { loop: true, keys: [k(9, { ...UP, f: [10, 46, 54, 30, 0, -34, -52, -36, 0], x: 50, e: 2, look: [-1, -1], h: 4, j: 20, nw: 30, tg: lick(12, 0, 0, 3).map(([x, y]) => [x, y]) }), k(9, { ...UP, f: [10, 40, 58, 36, 0, -40, -52, -30, 0], x: 50, e: 2, look: [1, 1], h: 0, j: 20, nw: 0, tg: lick(12, 0, 0, 3) }), k(9, { ...UP, f: [10, 46, 54, 30, 0, -34, -52, -36, 0], x: 50, e: 2, look: [1, -1], h: 4, j: 20, nw: -26, tg: lick(12, 0, 0, 3) }), k(9, { ...UP, f: [10, 40, 58, 36, 0, -40, -52, -30, 0], x: 50, e: 2, look: [-1, 1], h: 0, j: 20, nw: 0, tg: lick(12, 0, 0, 3) })] },
  hurt: { keys: [k(5, stand({ f: [-20, -50, -60, -20, 40, 56, 20, -20, -10], j: 40, h: -36, e: 1, nw: 46, sh: [0, 3, 0, 4, 0, 3, 0, 4] })), k(9, stand({ f: mix(LOOM, all(0), 0.3), j: 24, h: -12, e: 1, nw: 26 }))] },
  // steps, a rail, a runner and a brass ball
  death: { ev: { 3: 'heap' }, keys: [k(8, stand({ f: TALL, j: 50, h: -40, e: 2, nw: 40, sh: [0, 4, 0, 5, 0, 4, 0, 5] })), k(7, { loose: [[-34, 34, 20], [-28, 58, 70], [-18, 78, -30], [-4, 92, 40], [28, 88, -60], [32, 66, 30], [16, 46, 80], [-6, 40, -20]], jaw: [4, 106, -30, 34], ball: [6, 134], e: 2 }), k(7, { loose: [[-44, 10, 50], [-34, 26, 120], [-24, 40, 0], [-6, 50, 80], [34, 46, -20], [42, 28, 60], [20, 20, 120], [-10, 12, 20]], jaw: [16, 66, 30, 30], ball: [30, 98], post: [58, 40, 60], e: 2, tg: [[-26, 52], [-12, 60], [4, 57], [18, 46]] }), k(8, { loose: [[-46, 2, 45], [-28, 4, 135], [-8, 2, 45], [14, 4, 200], [-20, 14, 60], [2, 16, 150], [0, 26, 80]], jaw: [40, 4, 28, 24], post: [70, 8, 84], ball: [54, 34], e: 1, tg: [[-40, 14], [-24, 25], [-12, 23], [0, 32], [14, 22], [24, 9]], dust: [[-50, 6], [60, 6]] }), k(60, { loose: [[-46, 2, 45], [-28, 4, 135], [-8, 2, 45], [14, 4, 200], [-20, 13, 60], [2, 14, 150], [0, 22, 80]], jaw: [40, 2, 34, 20], post: [66, 4, 90], ball: [92, 5], e: 0, tg: [[-42, 10], [-26, 22], [-14, 19], [-2, 29], [12, 20], [18, 8], [28, 3]] })] },
};
const LAST = clips.death.keys.length - 1; clips.death.keys[LAST].dur = 70;
clips.jump = { keys: [k(5, { ...clips.turn.keys[0].p }), k(8, { ...UP, f: LONG, x: 62, y: 14, e: 2, j: 10, h: -10 }), k(8, { ...UP, f: [10, 10, 10, 6, 0, 0, 0, 0, 0], x: 62, y: 10, e: 2, h: 8 })] }; clips.land = { keys: [k(4, { ...clips.turn.keys[0].p }), k(5, stand())] };
export const NAMES = Object.keys(clips);
const told = (T) => { for (const c of Object.values(T)) if (c.tell && !c.tell[3]) { const p = c.keys[c.tell[0]].p, P = chain(p); c.tell = [...c.tell.slice(0, 3), [round(P[0][0]) - 4, -round(P[0][1]) - 34, 1, 1]]; } return T; };
export const bakeKind = () => ({ clips: bakeClips(K, paint, told(clips)), shots: {} });
void [PI, OAK];
