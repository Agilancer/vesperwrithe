// What goes with the Forge Tyrant and is not himself: the breath of his furnace, the iron he works and the blade it becomes, the molten iron round a sunk
// hammer and the splash of it, his own sledge once he has dropped it, the fangs of his grate when they burst, sparks, and the draught he draws. Every angle
// is painted for itself; nothing here is a turned or scaled picture. Skipped by tools/bake_packs.mjs.
import { Img, C, clamp, hash } from '../px.mjs';
import { Frame, clipBelow } from '../rig.mjs';
import { V, frameOf, cone, stage, rad } from './_solid.mjs';
import { rim, settle, noise, stepUp } from './_figure.mjs';
import { FIRE, HEAT, IRON, BELL, WOOD, GLOVE, SOOT, KEEP, sledge } from './_tyrant.mjs';
const { sin, cos, abs, PI, max, min, round, ceil, hypot } = Math, num = (c) => (typeof c === 'number' ? c : C(c)) | 0, INK = num('#140d1f'), F5 = FIRE.map(num), H5 = HEAT.map(num), STEP = stepUp([IRON, BELL, WOOD, GLOVE]);
const T5 = [H5[1], F5[0], F5[1], F5[2], F5[3], F5[4]];   // how hot, from a dying edge to white
function cast(W, H, OX, OY, groups, o = {}) { const Pic = stage(W, H, OX, OY), Q = new Pic().cast(groups).shade().tidy(1).seams(1.2), F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); if (o.floor !== undefined) clipBelow(L, OY + 1 + o.floor); F.finish(); settle(L, KEEP); return F; }
const put = (pk, name, F, row) => pk.put(name, F.img, F.ox, F.oy, row), run = (G) => (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });

// ---------------------------------------------------------------- licks: a body of fire or of running iron is made of them, laid one over another from the back. A lick
// is a bent stroke, fat behind its head and drawn out to a point, shaded in from its own edge. L: [[x, y, r] ...] its spine; h: how hot it is at the heart (0 .. 5)
function lick(I, ox, oy, L, h, o = {}) {
  const S = []; for (let i = 0; i < L.length - 1; i++) { const a = L[i], b = L[i + 1], n = ceil(hypot(b[0] - a[0], b[1] - a[1])) + 1; for (let k = 0; k < n; k++) { const t = k / n; S.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); } } S.push(L[L.length - 1]);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y, r] of S) { x0 = min(x0, x - r); x1 = max(x1, x + r); y0 = min(y0, y - r); y1 = max(y1, y + r); }
  for (let y = max(0, Math.floor(y0 + oy) - 1); y <= min(I.h - 1, y1 + oy + 1); y++) for (let x = max(0, Math.floor(x0 + ox) - 1); x <= min(I.w - 1, x1 + ox + 1); x++) { let d = 0, D = -9; const X = x + 0.5 - ox, Y = y + 0.5 - oy; for (const [a, b, r] of S) { const q = r - hypot(X - a, Y - b); if (q > D) { D = q; d = r; } } if (D <= 0 || Y > (o.floor ?? 1e9)) continue;
    const e = o.edge ?? 1; I.d[y * I.w + x] = D < e ? T5[max(0, min(o.rim ?? 2, h - 2))] : D < e + 1.6 + d * 0.12 ? T5[max(1, h - 2)] : D < e + 2.8 + d * 0.42 ? T5[max(1, h - 1)] : T5[max(1, h)]; }
}
// a dark edge about the whole of it, so that it stands off any wall
function edged(I, c = H5[0]) { const { w, h, d } = I, O = d.slice(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = y * w + x; if (O[k]) continue; if ((x && O[k - 1]) || (x < w - 1 && O[k + 1]) || (y && O[k - w]) || (y < h - 1 && O[k + w])) d[k] = c; } return I; }

// ---------------------------------------------------------------- his breath: out of the firebox, down onto the floor and along it. (0, 0) is between his boots
// Rolls of it, one behind another, each turning over as it goes: read off a field that is drawn out along its way and sheared forward, in six flat heats, and cleaned
// till every patch of a heat is a shape
const MO = [38, -76], REACH = 196, mid = (x) => { const t = clamp((x - MO[0]) / 62); return MO[1] + 44 * t * t * (3 - 2 * t); }, girth = (x) => 10 + 27 * clamp((x - MO[0]) / 74) ** 0.7;
function heats(W, H, at, floor) {
  let G = new Int8Array(W * H).fill(-1); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) G[y * W + x] = y >= floor ? -1 : at(x, y);
  for (let n = 0; n < 3; n++) { const O = G.slice(); for (let y = 1; y < floor; y++) for (let x = 1; x < W - 1; x++) { const c = {}; let b = O[y * W + x], m = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const yy = min(floor - 1, y + j), v = O[yy * W + x + i]; c[v] = (c[v] || 0) + 1; if (c[v] > m) { m = c[v]; b = v; } } if ((c[O[y * W + x]] || 0) < 4) G[y * W + x] = b; } }
  // no patch of fewer than nine pixels: it takes the heat of what is about it
  const seen = new Uint8Array(W * H); for (let i = 0; i < G.length; i++) { if (seen[i]) continue; const P = [i], v = G[i]; let o = v; seen[i] = 1; for (let n = 0; n < P.length; n++) { const j = P[n], x = j % W; for (const q of [x && j - 1, x < W - 1 && j + 1, j >= W && j - W, j < G.length - W && j + W]) { if (q === false || q === 0) continue; if (G[q] !== v) { o = G[q]; continue; } if (!seen[q]) { seen[q] = 1; P.push(q); } } } if (P.length < 9) for (const j of P) G[j] = o; }
  return G;
}
function jet(k) {
  const W = 300, H = 130, ox = 20, oy = 122, far = [96, 158, REACH, REACH + 3, REACH - 3, REACH - 2, REACH - 14][k], near = [0, 0, 0, 0, 0, 84, 128][k], low = [0.1, 0, 0, 0, 0, 0.18, 0.42][k], ph = k * 0.62, I = new Img(W, H);
  // the edge of it, over and under: tongues that rise slowly and end sharp, leaning the way it goes (each of its own length)
  const tongue = (q, sd) => { const i = Math.floor(q), u = q - i, h = 0.45 + 0.75 * hash(i & 63, sd, 77); return u < 0.8 ? h * (u / 0.8) ** 1.7 : h * (1 - (u - 0.8) / 0.2); };
  const G = heats(W, H, (px, py) => { const x = px - ox, y = py - oy; if (x < MO[0] - 3 || x > far + 40) return -1; const d = (y - mid(x)) / girth(x), a = abs(d), up = d < 0, thr = clamp((x - MO[0] - 12) / 40), wide = clamp((far + 40 - x) / 74) ** 0.55;
    const lean = up ? 20 * a * a : 13 * a * a, tg = tongue((x - lean) / 27 - ph * 1.35 + (up ? 0 : 0.4), up ? 1 : 2), side = (0.84 + (up ? 0.66 : 0.3) * tg * thr) * (0.16 + 0.84 * wide) * (1 - low * 0.8), n = a / side; if (n > 1) return -1;
    const roll = noise(x * 0.017 - ph * 1.5, d * 1.9 + 3 - x * 0.006, 71), curl = noise(x * 0.04 - ph * 2.6, d * 3.6 + x * 0.018, 72), root = near ? clamp((near + 30 - x) / 46) : 0;
    const v = (1 - n * n) * 1.02 + (roll - 0.5) * 0.9 * thr + (curl - 0.5) * 0.7 * thr - (1 - wide) * 0.55 - clamp((x - MO[0]) / 170) * 0.12 - low * 1.7; if (root && n > 1 - root * 1.25) return -1;
    return v < 0.1 ? 0 : v < 0.3 ? 1 : v < 0.52 ? 2 : v < 0.78 ? 3 : v < 1.04 ? 4 : 5; }, oy);
  for (let i = 0; i < G.length; i++) if (G[i] >= 0) I.d[i] = T5[G[i]];
  return { img: edged(I), ox, oy };
}
// ---------------------------------------------------------------- the iron on the floor: a billet, longer, longer again and flatter; the third stroke is a blade
function bar(k) { const [l, h, tip] = [[13, 9, 0], [17, 7, 3], [22, 5, 9]][k], I = new Img(64, 24), ox = 32, oy = 20; for (let y = 0; y < h; y++) for (let x = -l; x <= l; x++) { const e = min(l - abs(x), 99), cut = x > l - tip ? (x - l + tip) * h / max(1, tip) / 2 : 0; if (y < cut || y > h - 1 - cut * 0.3) continue; const u = y / h; I.px(ox + x, oy - h + y, u < 0.22 ? F5[4] : u < 0.55 ? F5[3] : e < 2 ? F5[3] : u < 0.8 ? F5[2] : F5[1]); } return { img: edged(I, INK), ox, oy }; }
// the blade: a rough sword as it leaves the hammer, point first. a: how steep it climbs; hot: 3 white, 2 red, 1 dull, 0 cold iron; stuck: its point is in the stone
function blade(a, hot, stuck, k = 0) {
  const I = new Img(140, 140), o = 70, c = cos(a * rad), s = sin(a * rad), R = hot > 2 ? F5 : hot > 1 ? [H5[1], H5[2], H5[2], H5[3] ?? F5[1], F5[1]] : hot > 0 ? [H5[0], H5[1], H5[1], H5[2], H5[2]] : [1, 2, 3, 4, 5].map((i) => num(IRON[i]));
  for (let y = 0; y < 140; y++) for (let x = 0; x < 140; x++) { const X = x + 0.5 - o, Y = -(y + 0.5 - o), t = X * c + Y * s, n = -X * s + Y * c, w = t > 34 || t < -34 ? 0 : t < -20 ? 2.1 : t < -17.6 ? 6.6 : t > 17 ? 5 * (34 - t) / 17 : 5; if (stuck && t > 21) continue; if (abs(n) > w) continue; const e = w - abs(n); I.d[y * 140 + x] = t < -17.6 ? R[hot > 2 ? 1 : 0] : abs(n) < 0.9 && t < 18 ? R[4] : n > 0 ? R[e < 1 ? 4 : 3] : R[e < 1 ? 1 : 2]; }
  edged(I, INK); if (hot > 2 && !stuck) { const J = new Img(140, 140); for (let i = 0; i < 3; i++) { const l = 16 + 10 * hash(i, k, 3), n = [-2.6, 0.4, 3][i], t0 = -25; lick(J, o, o, [[t0 * c - n * s, -(t0 * s + n * c), 2.8], [(t0 - l * 0.6) * c - n * s, -((t0 - l * 0.6) * s + n * c + 1.6 * sin(k * 2 + i * 2)), 1.8], [(t0 - l) * c - n * s, -((t0 - l) * s + n * c), 0.8]], 3); } edged(J); for (let i = 0; i < I.d.length; i++) if (!I.d[i]) I.d[i] = J.d[i]; }
  return { img: I, ox: o, oy: o };
}
// ---------------------------------------------------------------- the pit: iron heaped round the head that is in it; and what goes up when it is torn out
function well(k) { const I = new Img(110, 34), ox = 55, oy = 24, ph = k * PI / 2; for (const [x, w, h, d] of [[-20, 15, 7, 0.4], [19, 16, 8, 2.1], [-5, 14, 4, 3.6], [6, 13, 5, 5]]) { const b = 1 + 0.28 * sin(ph + d); lick(I, ox, oy, [[x - w, 3, 1.6], [x - w * 0.4, 1 - h * 0.35 * b, 3.4], [x + 1, 0 - h * 0.6 * b, 4.6], [x + w * 0.5, 1 - h * 0.3 * b, 3.2], [x + w, 3, 1.4]], 4, { floor: 5, rim: 1 }); } return { img: edged(I, INK), ox, oy }; }
function splash(k) { const W = 250, H = 150, I = new Img(W, H), ox = 125, oy = 140, T = [0.26, 0.7, 1, 0.98, 0.7, 0.34][k], f = [0, 0, 0, 0.1, 0.32, 0.58][k];
  // one body of it, webbed between its spires: seven thrown out from the middle, no two alike, each bent over at the end by its own weight
  const S = [[-76, 22, 8, 1], [-50, 48, 9, 1], [-31, 38, 7, 0], [-11, 66, 10, 1], [15, 50, 8, 0], [41, 60, 9, 1], [72, 31, 9, 1]].map(([x, h, r, m]) => { const Q = [], X0 = x * 0.5, q = 1 - f; for (let i = 0; i <= 70; i++) { const t = i / 70; Q.push([X0 + (x * (0.7 + 0.4 * (T + f)) - X0) * t ** 1.25, -h * T * (1.3 * t - 0.3 * t ** (3 + 3 * f)), max(0.8, (r * 1.2 * (1 - t) ** 0.8 + (t > 0.86 && m ? 3.4 : 0.6)) * q)]); } return Q; });
  const G = heats(W, H, (px, py) => { const x = px + 0.5 - ox, y = py + 0.5 - oy; let s = 0, dp = 0; for (const Q of S) { let d = 1e9, r = 1; for (const [a, b, c] of Q) { const e = hypot(x - a, y - b) - c; if (e < d) { d = e; r = c; } } s += Math.exp(-d / 3.2); dp = max(dp, -d / max(3, r)); } const base = 4 + 11 * (1 - f) * (1 - clamp(abs(x) / (62 + 26 * T)) ** 2), e = -y - base + (noise(x * 0.06, k * 0.7, 81) - 0.5) * 7; if (abs(x) < 66 + 26 * T) s += Math.exp(-e / 3.4) * (k > 4 ? 0.4 : 1); const D = 3.2 * Math.log(s + 1e-9); if (D < 0) return -1;
    const v = clamp(D / 9) * 0.75 + clamp(dp) * 0.3 + clamp(1 + y / 60) * 0.35 - f * 0.5 + (noise(x * 0.07, y * 0.035 - k * 0.6, 82) - 0.5) * 0.36; return D < 1.3 ? (k > 3 ? 0 : 1) : v < 0.3 ? 1 : v < 0.55 ? 2 : v < 0.86 ? 3 : v < 1.14 ? 4 : 5; }, oy);
  for (let i = 0; i < G.length; i++) if (G[i] >= 0) I.d[i] = T5[G[i]];
  if (k > 0) for (let i = 0; i < 9; i++) { const x = (i - 4) * 23 * (0.6 + 0.09 * k) + 9 * hash(i, 1, 2), h = (30 + 46 * hash(i, 2, 4)) * [0, 0.72, 1, 1.02, 0.84, 0.5][k], r = 2.6 + 1.6 * hash(i, 3, 6); lick(I, ox, oy, [[x - Math.sign(x) * 2, -h + (k < 3 ? 9 : -8), 0.8], [x, -h, r]], k > 4 ? 2 : 3, { rim: 1 }); }
  return { img: edged(I, INK), ox, oy }; }
// ---------------------------------------------------------------- his sledge, let go: over, over, down on its side; and as it lies cold
function dropped(a, how, lie) { const G = [], d = lie ? V.unit([-0.9, -0.062, 0.42]) : [cos(a * rad), sin(a * rad), 0], N = lie ? V.unit([0.062, -1, 0.02]) : V.unit([0.2 * sin(a * rad), -0.2 * cos(a * rad), 1]), E = V.unit(V.cross(N, d)); sledge(run(G), lie ? [40, -6.7, 0] : [0, 0, 0], d, E, N, {}, how); return cast(300, 300, 150, lie ? 240 : 150, G, lie ? { floor: 0 } : {}); }
// ---------------------------------------------------------------- a fang out of his grate, red; and lying
function fang(i, a, lie) { const G = [], c = cos(a * rad), s = sin(a * rad), l = [9, 7, 6][i], z = lie ? 3 : 0; run(G)('f', [cone([-l * c, z - l * s, 0], [l * c, z + l * s, 0], 3.6, 1, 0)], (q, n, v) => { const t = q[0] * c + (q[1] - z) * s; return lie ? { R: IRON, v: v * 0.8 + (noise(t * 0.2, 1, i) - 0.5) * 0.2, cuts: [0.15, 0.36, 0.57, 0.76, 0.89, 0.975] } : { R: FIRE, v: 0, i: t < -l * 0.4 ? 3 : t < l * 0.3 ? 2 : 1, fix: 1 }; }, { eps: 0.4 }); return cast(40, 40, 20, lie ? 30 : 20, G, lie ? { floor: 0 } : {}); }
// ---------------------------------------------------------------- sparks off the iron: a sheaf of them, up and out from where the hammer fell
function sheaf(i) { const I = new Img(150, 84), ox = 75, oy = 76, HOT = [[5, 5, 4, 3], [5, 4, 3, 2], [3, 2, 2, 1]][i];
  // each spark a drop of iron on an arc of its own: a fat bright head two or three pixels thick, drawn out behind to one
  for (let k = 0; k < 17; k++) { const f = ((k + 0.5) / 17) * 2 - 1, m = hash(k, 5, 7), sp = 0.62 + 0.38 * hash(k, 3, 7), v = (f * 64 + (hash(k, 1, 7) - 0.5) * 18) * sp, u = (34 + 78 * (1 - f * f * 0.8) * (0.5 + 0.5 * hash(k, 2, 7))) * sp, t1 = [0.42, 0.86, 1.14][i] * (0.86 + 0.28 * m), t0 = max(0.05, t1 - [0.36, 0.26, 0.12][i]); if (i === 2 && m < 0.34) continue;
    for (let j = 0; j <= 60; j++) { const q = j / 60, t = t0 + (t1 - t0) * q, x = v * t, y = -u * t + 62 * t * t; if (y > -1) continue; const c = T5[HOT[q > 0.72 ? 0 : q > 0.45 ? 1 : q > 0.2 ? 2 : 3] - (k % 4 === 1 ? 1 : 0)], w = q > 0.66 ? (i < 2 && m > 0.4 ? 3 : 2) : q > 0.3 ? 2 : 1; for (let d = 0; d < w; d++) for (let e = 0; e < (w > 1 ? 2 : 1); e++) I.px(ox + round(x) + e, oy + round(y) - d, c); } }
  // and the white star where it met, uneven, hugging the floor
  if (i === 0) for (const [x, y, r] of [[-26, -3, 1], [-15, -10, 0.9], [-4, -17, 0.9], [9, -13, 0.9], [18, -7, 1], [30, -2, 1]]) lick(I, ox, oy, [[0, -3, 5], [x * 0.5, y * 0.6, 3], [x, y, r]], 5, { edge: 0.7, rim: 3, floor: 0 });
  return { img: edged(I), ox, oy }; }
// ---------------------------------------------------------------- the draught: a streak of dust, bellied and hooked at the end it is going to; it is drawn in the room's own dusk
function wisp(k) { const I = new Img(80, 24), l = [30, 22, 26][k], P = [num(SOOT[2] ?? IRON[2]), num(IRON[3]), num(IRON[5])]; for (let i = 0; i <= l * 2; i++) { const t = i / (l * 2), x = -l + i, y = [3 * sin(t * 3), -4 * sin(t * 2.6), 2.4 * sin(t * 5)][k], w = 1.5 * sin(PI * t) ** 0.6; for (let q = -ceil(w); q <= w; q++) I.px(40 + round(x), 12 + round(y) + q, P[q < 0 ? 2 : q > 0 ? 0 : 1]); } return { img: I, ox: 40, oy: 12 }; }

// what the sledge leaves in the floor as he hauls it home: a furrow, hot from end to end and then not. k: 0 the far half of it, 1 all of it, 2 dying, 3 a dark scratch
function gouge(k) { const I = new Img(190, 14), ox = 95, oy = 9, x0 = k === 0 ? 8 : -84; for (let x = x0; x <= 84; x++) { const a = noise(x * 0.11, 3, 71), t = (x + 84) / 168, w = 1 + (a > 0.4) + (a > 0.72 && k < 3), y = round((noise(x * 0.05, 9, 72) - 0.5) * 3); if (k > 1 && noise(x * 0.16, 5, 73) < [0, 0, 0.3, 0.52][k]) continue; const h = [4.4, 4.2 - (1 - t) * 0.4, 2.4, 0.6][k]; for (let j = 0; j < w; j++) I.px(ox + x, oy + y + j, k === 3 ? num(IRON[j ? 0 : 1]) : T5[clamp(round(h - j * 1.2 - (abs(x) > 74 ? 1.4 : 0)), 0, 5)]); I.px(ox + x, oy + y - 1, INK); I.px(ox + x, oy + y + w, INK); if (k < 2 && a > 0.66 && x % 9 < 2) I.px(ox + x, oy + y - 2, T5[3]); } return { img: I, ox, oy }; }
// where the head of the sledge will come down next: the lip of the floor already hot, a face's width of it, and the heat run down the cracks of the stone
function brand(k) { const I = new Img(64, 22), ox = 32, oy = 5; for (const [x0, l, s] of [[-19, 6, -1], [-11, 11, 1], [-1, 14, -1], [9, 9, 1], [17, 12, 1]]) { let x = x0; for (let j = 0; j < l; j++) { if (j % 4 === 2) x += s * (j % 8 === 2 ? 1 : -1); const h = 3 - ((j + k) * 3) / l; I.px(ox + x, oy + j, T5[clamp(round(h), 0, 4)]); if (j < l * 0.5) I.px(ox + x + s, oy + j, T5[clamp(round(h) - 1, 0, 4)]); } }
  for (let x = -23; x <= 23; x++) { const e = 23 - abs(x), q = noise(x * 0.17 + k * 3.3, 2, 75); I.px(ox + x, oy - 1, T5[e < 3 ? 2 : q > 0.55 ? 5 : 4]); I.px(ox + x, oy, T5[e < 3 ? 1 : q > 0.4 ? 3 : 2]); if (e > 5 && q > 0.62) I.px(ox + x, oy - 2, T5[3]); } return { img: I, ox, oy }; }
// smoke out of a dead flue: a stem of it, and puffs that come off the head of the stem, open out as they go up and are eaten through from below
function smoke(k) { const I = new Img(64, 84), ox = 30, oy = 78, P = [IRON[3], IRON[4], IRON[5]].map(num);
  const R = [[[0, -2, 2], [1, -5, 2.4], [-1, -9, 2]], [[0, -4, 2], [2, -9, 3], [-1, -14, 3.8], [3, -18, 2.8]], [[1, -12, 2], [-2, -18, 3.6], [3, -23, 4.8], [-2, -28, 4.2]], [[2, -24, 2.2], [-3, -31, 4.6], [4, -35, 5.6], [0, -41, 4.4], [8, -40, 3]], [[-4, -42, 3], [4, -47, 5], [-1, -53, 4], [10, -51, 3.4]], [[-3, -56, 2.4], [6, -61, 3], [12, -57, 1.8]]][k];
  const W = 64, on = new Uint8Array(W * 84); for (let y = 0; y < 84; y++) for (let x = 0; x < W; x++) { const X = x - ox, Y = y - oy; for (const [cx, cy, q] of R) { const d = hypot(X - cx, (Y - cy) * 1.15); if (d < q && !(k > 2 && Y > cy + q * 0.1 && noise(x * 0.34, y * 0.3 + k, 76) > 0.56)) on[y * W + x] = 1; } }
  const at = (x, y) => x >= 0 && y >= 0 && x < W && y < 84 && on[y * W + x]; for (let y = 0; y < 84; y++) for (let x = 0; x < W; x++) { if (!at(x, y)) continue; const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => at(x + a, y + b)).length; if (!n) continue; I.px(x, y, P[!at(x, y - 1) || !at(x + 1, y - 1) ? 2 : !at(x, y - 3) || !at(x + 2, y - 2) ? 1 : 0]); } return { img: I, ox, oy }; }

export const RISE = [0, 14, 28, 42, 56, 70];   // the ways a blade is painted, in degrees up
export function kit(pk) {
  for (let i = 0; i < 7; i++) { const q = jet(i); pk.put('jet_' + i, q.img, q.ox, q.oy, 'jet'); } for (let i = 0; i < 3; i++) { const q = bar(i); pk.put('bar_' + i, q.img, q.ox, q.oy, 'bar'); }
  RISE.forEach((a, i) => { for (let k = 0; k < 2; k++) { const q = blade(a, 3, 0, k); pk.put('blade_' + i + k, q.img, q.ox, q.oy, 'blade'); } for (let h = 3; h >= 0; h--) { const q = blade(a, h, 1); pk.put('stuck_' + i + h, q.img, q.ox, q.oy, 'stuck'); } });
  for (let i = 0; i < 4; i++) { const q = well(i); pk.put('well_' + i, q.img, q.ox, q.oy, 'well'); } for (let i = 0; i < 6; i++) { const q = splash(i); pk.put('splash_' + i, q.img, q.ox, q.oy, 'splash'); } for (let i = 0; i < 3; i++) { let q = sheaf(i); pk.put('spray_' + i, q.img, q.ox, q.oy, 'spray'); q = wisp(i); pk.put('wisp_' + i, q.img, q.ox, q.oy, 'wisp'); }
  for (let i = 0; i < 4; i++) { const q = gouge(i); pk.put('gouge_' + i, q.img, q.ox, q.oy, 'gouge'); } for (let i = 0; i < 3; i++) { const q = brand(i); pk.put('brand_' + i, q.img, q.ox, q.oy, 'brand'); } for (let i = 0; i < 6; i++) { const q = smoke(i); pk.put('smoke_' + i, q.img, q.ox, q.oy, 'smoke'); }
  [206, 193, 183].forEach((a, i) => put(pk, 'drop_' + i, dropped(a, 2), 'drop')); put(pk, 'drop_hot', dropped(0, 2, 1), 'lie'); put(pk, 'drop_cold', dropped(0, 1, 1), 'lie');
  for (let i = 0; i < 3; i++) { for (let a = 0; a < 4; a++) put(pk, 'fang_' + i + a, fang(i, a * 45 + 10), 'fang'); put(pk, 'fang_lie' + i, fang(i, [4, 176, 8][i], 1), 'fang'); }
}
void clamp; void frameOf;
