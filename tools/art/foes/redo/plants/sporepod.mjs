// The Puffball: a fat cream-and-gold ball sat in a green cup of leaves, scaled with pale warts that thin out down its sides,
// and at its crown the puckered hole its spores go out by. The warts are set on the ball once, as places on a round: when it
// swells they part and ride with the skin, and so do the four dark dots gathered on its shoulder.
import { clip, Img } from '../_kit.mjs';
import { Z, dust, mk, put, blade, stroke, tone, sin, cos, PI, RAD, R, floor, ceil, sqrt, hypot, clamp, lerp, LIGHT, INK } from './_plants.mjs';
const abs = Math.abs, sign2 = (v) => (v > 1 ? 1 : v < -1 ? -1 : 0.3);
export const K = { w: 9, h: 20 };
const P = Z.spore, W = Z.gill, LF = Z.leaf, G = Z.stem, RT = Z.root, S = Z.silk;
// warts: [round it (degrees, 0 toward us, + to the right), up from its waist (degrees), size]
const WART = [[-58, 34, 3], [-14, 46, 2], [44, 40, 3], [12, 16, 3], [-40, -2, 2], [66, 8, 2], [36, -4, 1], [-10, -8, 1], [-66, -4, 1], [16, -16, 1]];
// all that is left of it: the slack skin over the leaves, in two folds, its hole fallen open
const HP = { k: INK, d: RT[2], r: RT[4], q: RT[6], a: P[1], b: P[2], c: P[3], e: P[4], f: P[5], w: S[3] }, HUSK = [mk([9, 8], `
  ......dqqqqd......
  ....erqkkkkqqe....
  ...cedkkkkkkqfe...
  ..bceerkkkkrffee..
  .bcewearrrraeffee.
  .bcccaeeccefaeewe.
  abbcaceeeefeeaeecb
  .aabbacccbccbabbb.`, HP), mk([9, 6], `
  ......dqqqqd......
  ...eerkkkkkkqfe...
  .bceerkkkkkkrffee.
  bcewearrrrrraeffee
  abccacecceefeaewcb
  .aabbabccbccbaabb.`, HP)];
const DOT = [[-42, 27, 1], [-27, 33, 0], [-29, 18, 1], [-14, 24, 0]];
// p: { rx, ry the ball, cy its middle, tilt (its crown goes over, px), open 0 pursed .. 1 gaping, glow, cup 0 spread .. 1 strained upright, dx,
//      shut 0..1 (its leaves closed over it), flat (they lie on the ground), slack (the skin has no air in it),
//      spout 0..1 (its hole is a neck out of the front edge, turned on him), husk (nothing left but the skin, over the leaves) }
export function paint(st, p) {
  const rx = p.rx, ry = p.ry, C = st.P([p.dx || 0, -(p.cy ?? ry + 1)]).map(R), g = st.P([p.dx || 0, 0]), tl = p.tilt || 0, B = p.cup || 0;
  const leaf = (L, side, reach, h, w, base, curl) => { const a = [g[0] + side * 1.5, g[1] - 1], m = [g[0] + side * reach * 0.8, g[1] - h * 0.34], e = [g[0] + side * (reach + curl), g[1] - h]; blade(L, [a, m, e], w, { R: LF, base, split: 0.9, rib: 1.5, at: 0.45, wave: [0.5, 2] }); };
  const F = p.flat || 0, shut = p.shut || 0;
  if (F) st.part((L) => { for (const [s0, b] of [[-1, 2], [1, 2.6]]) blade(L, [[g[0], g[1] - 1.6], [g[0] + s0 * 9, g[1] - 4.4], [g[0] + s0 * 17, g[1] - 2]], 2.4, { R: LF, base: b, split: 0.9, rib: 1.5, at: 0.45, wave: [0.6, 2] }); });
  else st.part((L) => { leaf(L, -1, rx + 0.6, 4 + B * 2, 2.4, 2.4, 3.4 - B); leaf(L, 1, rx + 0.6, 4 + B * 2, 2.4, 1.6, 3.4 - B); leaf(L, -1, rx * 0.8, 11 + B * 4, 2.6, 1.6, 1.4 - B); leaf(L, 1, rx * 0.8, 11 + B * 4, 2.6, 1.2, 1.4 - B); });
  if (p.spout > 0.6) st.part((L) => blade(L, [[g[0] - 5, g[1] - 2], [g[0] - 12, g[1] - 8], [g[0] - 13.6, g[1] - 14.6]], 2.6, { R: LF, base: 3.4, split: 0.9, rib: 1.5, at: 0.45 }), { sep: LF[0] });
  // the ball, a little fuller below its middle, its crown drawn up to the hole
  const top = C[1] - ry, X = (y) => C[0] + tl * clamp((C[1] - y) / ry, -1, 1.2), half = (y) => { const v = (y - C[1]) / ry; return v < 0 ? rx * sqrt(Math.max(0, 1 - v * v)) ** 1.08 : rx * sqrt(Math.max(0, 1 - v * v * 0.92)); };
  const lit = (x, y) => { const u = (x - X(y)) / rx, v = (y - C[1]) / ry, z = sqrt(Math.max(0, 1 - Math.min(1, u * u + v * v))); return (u * LIGHT[0] + v * LIGHT[1] + z * LIGHT[2] + 0.42) / 1.42; };
  const spot = ([a, b]) => { const u = sin(a * RAD) * cos(b * RAD), v = -sin(b * RAD); return [X(C[1] + v * ry) + u * rx, C[1] + v * ry]; };
  if (!p.husk) st.part((L) => {
    const idx = (x, y) => { const v = lit(x, y); return v > 0.82 ? 6 : v > 0.66 ? 5 : v > 0.46 ? 4 : v > 0.28 ? 3 : v > 0.12 ? 2 : 1; };
    for (let y = floor(top); y <= C[1] + ry; y++) { const h = half(y), c = X(y); for (let x = ceil(c - h); x <= c + h; x++) L.px(x, y, P[idx(x, y)]); }
    for (const w of WART) { const [x, y] = spot(w).map(R), k = idx(x, y), hi = k > 3 ? S[3] : k > 2 ? W[4] : W[3], lo = k > 3 ? W[2] : W[1]; const n = w[2], up = n > 2 ? [[-1, 0], [0, 0], [1, 0], [0, -1], [1, -1]] : n > 1 ? [[0, 0], [1, 0], [1, -1]] : [], dn = n > 2 ? [[-2, 0], [-2, 1], [-1, 1], [0, 1], [1, 1]] : n > 1 ? [[-1, 0], [-1, 1], [0, 1], [1, 1]] : [[0, 0], [1, 0]]; for (const [i, j] of dn) L.px(x + i, y + j, lo); for (const [i, j] of up) L.px(x + i, y + j, hi); }
    for (const [a, b, big] of DOT) { const [x, y] = spot([a, b]).map(R), k = idx(x, y); L.rect(x, y, 2, big ? 2 : 1, k > 3 ? RT[2] : RT[1]); }
    if (p.slack) for (const [a0, b0, a1, b1] of [[-60, 24, -20, -8], [-16, 40, 8, 0], [52, 30, 24, -6]]) { const A = spot([a0, b0]), B = spot([a1, b1]); stroke(L, [A, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 1], B], P[1]); stroke(L, [[A[0] + 1, A[1]], [(A[0] + B[0]) / 2 + 1, (A[1] + B[1]) / 2 + 1], [B[0] + 1, B[1]]], P[4]); }
  }, { sep: P[0] });
  // the hole turned on him: a short neck of the same skin, up and out of the front edge, a pale lip, and the coals of it inside
  if (p.spout) st.part((L) => {
    const k = p.spout, a = [C[0] + rx * 0.3, C[1] - ry * 0.2], e = [g[0] + 8.4 + k * 2.4, g[1] - 9 - k * 5.4], u = [Math.SQRT1_2, -Math.SQRT1_2], D = hypot(e[0] - a[0], e[1] - a[1]);
    for (let y = floor(e[1] - 6); y <= a[1] + 5; y++) for (let x = floor(a[0] - 5); x <= e[0] + 6; x++) { const dx = x + 0.5 - a[0], dy = y + 0.5 - a[1], t = dx * u[0] + dy * u[1], w = dx * u[1] * -1 + dy * u[0], h = lerp(5.4, 3.5, clamp(t / D)); if (t < -2 || t > D || abs(w) > h) continue; const v = w / h; L.px(x, y, P[v < -0.55 ? 4 : v < 0.3 ? 5 : v < 0.7 ? 4 : 3]); }
    const oval = (m, n, col) => { for (let y = floor(e[1] - 6); y <= e[1] + 6; y++) for (let x = floor(e[0] - 6); x <= e[0] + 6; x++) { const dx = x + 0.5 - e[0], dy = y + 0.5 - e[1], t = dx * u[0] + dy * u[1], w = dx * u[0] - dy * u[1] * 1; if ((t / n) ** 2 + ((dx + dy) * Math.SQRT1_2 / m) ** 2 <= 1) L.px(x, y, col); } };
    oval(4.6, 3.2, RT[5]); oval(3.6, 2.3, INK); L.rect(R(e[0]) - 1, R(e[1]) - 1, 3, 2, Z.ember[3]); L.rect(R(e[0]), R(e[1]) - 1, 2, 1, Z.ember[5]);
  }, { sep: P[2] });
  // the hole at its crown: a puckered collar, the far lip, the dark, the near lip
  if (!p.spout && !p.husk) st.part((L) => {
    const c = [X(top), top + 0.2], o = p.open ?? 0.4, a = 3.6 + o * 0.6, b = 1.7 + o * 0.4; for (let y = 0; y < 3; y++) for (let x = R(-a - y * 0.4); x <= a + y * 0.4; x++) L.px(R(c[0] + x), R(c[1] + y), tone(RT, 3.4 + (x / a) * 1.8 - (y > 1 ? 1 : 0)));
    for (let y = floor(c[1] - b - 1); y <= c[1] + b + 1.6; y++) for (let x = floor(c[0] - a - 1); x <= c[0] + a + 1; x++) { const u = (x + 0.5 - c[0] - 0.5) / a, v = (y - c[1]) / (y > c[1] ? b + 1 : b), d = u * u + v * v; if (d > 1) continue; const i = (u * LIGHT[0] + v * LIGHT[1] * 0.8 + 0.7) / 1.4; L.px(x, y, tone(RT, 2.2 + i * 4.8)); }
    const hx = 1.4 + o * 1.4, hy = Math.min(b - 0.9, 0.5 + o * 0.7); for (let y = floor(c[1] - hy); y <= c[1] + hy; y++) for (let x = floor(c[0] - hx); x <= c[0] + hx; x++) { const d = ((x - c[0]) / (hx + 0.3)) ** 2 + ((y - c[1]) / (hy + 0.3)) ** 2; if (d > 1) continue; L.px(x, y, !p.glow && y > c[1] + hy * 0.4 ? RT[1] : INK); }
    if (p.glow) { L.rect(R(c[0]) - 1, R(c[1]), 3, 2, Z.ember[3]); L.rect(R(c[0]) - 1, R(c[1]), 2, 1, Z.ember[5]); }
    for (const k of [-0.62, 0, 0.62]) L.px(R(c[0] + k * a), R(c[1] + b * (1 - k * k * 0.5) + 0.6), RT[2]);
  }, { sep: P[2] });
  // the near leaves of the cup, over it: the middle one first, and the two sides lapped across its foot
  const near = (L, s, b) => (F ? blade(L, [[g[0] - s * 3, g[1] - 1.4], [g[0] + s * 6, g[1] - 3], [g[0] + s * 14, g[1] - 1]], 2.6, { R: LF, base: b, split: 0.9, rib: 1.5, at: 0.42 }) : blade(L, [[g[0] - s * 3.4, g[1] - 0.8], [g[0] + s * rx * 0.5, g[1] - 2 - B * 1.6], [g[0] + s * (rx + 1.2 - B * 0.4), g[1] - 6 - B * 5], [g[0] + s * (rx + 2.6 - B * 2), g[1] - 8.2 - B * 5.4]], 2.9, { R: LF, base: b, split: 0.9, rib: 1.5, at: 0.42 }));
  if (shut) {   // shut: five leaves lapped over it to a point, the two in front last
    // (each a broad pointed leaf, dark on one side of its rib and light on the other; the tall ones first, then a short rank)
    const H = lerp(12, 2 * ry + 7, shut), tp = p.tip || 0, leafy = ([x0, x1, h, hw, k]) => st.part((L) => { const n = R(h * H); for (let j = 0; j <= n; j++) { const t = j / n, w = hw * (t < 0.42 ? 0.62 + 0.38 * sin((t / 0.42) * PI / 2) : (1 - ((t - 0.42) / 0.58) ** 1.7)), c = g[0] + lerp(x0, x1, t) + (t > 0.7 ? sign2(x1 + tp) * (t - 0.7) * 9 : 0) + tp * t; for (let x = ceil(c - w); x <= c + w; x++) { const u = (x - c) / (w + 0.4), d = t < 0.14 ? 1 : 0; L.px(x, R(g[1] - j), LF[clamp((abs(u) < 0.16 && t < 0.86 ? k + 3 : u > 0 ? k + 2 : k + 1) - d, 1, LF.length - 1)]); } } }, { sep: LF[0] });
    for (const q of [[-5, -5.6 * (1.6 - 0.6 * shut), 0.92, 6, 1], [5, 5.6 * (1.6 - 0.6 * shut), 0.92, 6, 2], [0, 0.6, 1.04, 7, 3], [-6.4, -8.4, 0.5, 4.8, 2], [6.4, 8.4, 0.5, 4.8, 3], [0, -0.4, 0.44, 5, 3]]) leafy(q);
  } else {
    st.part((L) => blade(L, F ? [[g[0] + 1, g[1] - 2.6], [g[0] + 1, g[1] - 1.4], [g[0] + 2, g[1] - 0.6]] : [[g[0], g[1]], [g[0] + 0.4, g[1] - 3 - B], [g[0] - 0.4, g[1] - 7 - B * 2.4]], 3.4, { R: LF, base: 3.4, split: 0.9, rib: 1.6, at: 0.36, foot: 0.7 }));
    st.part((L) => near(L, 1, 4.4)); st.part((L) => near(L, -1, 3.6));
  }
  if (p.husk) st.part((L) => put(L, HUSK[p.husk - 1], [g[0] + 0.5, g[1] - 2]), { sep: LF[0] });
  return st.done({ body: [(p.dx || 0) - 9, -20, 18, 20], keep: (c) => c === Z.ember[3] || c === Z.ember[5] });
}
const breathe = (st, f) => { const b = sin(f.a); return paint(st, { rx: 9.2 + 0.4 * b, ry: 7.6 + 0.5 * b, cy: 9.4 + 0.4 * b, tilt: 0.6 * sin(f.a - 1), open: 0.4 + 0.15 * sin(f.a - 1.4) }); };
const SWELL = [{ rx: 10.8, ry: 7, cy: 9, open: 0.1 }, { rx: 11.4, ry: 10.8, cy: 12.4, open: 0.1, cup: 0.5 }, { rx: 13, ry: 13, cy: 14.4, open: 0.7, cup: 0.8, glow: 1 }, { rx: 14, ry: 13.6, cy: 15, open: 0.9, cup: 1, glow: 1, tilt: -1 }, { rx: 14, ry: 13.6, cy: 15, open: 0.9, cup: 1, glow: 1, tilt: 1 }];
const EMPTY = { rx: 10.4, ry: 4, cy: 5.6, open: 1.2, slack: 1 };
const burst = (st, f) => paint(st, [...SWELL, { rx: 11.4, ry: 8.4, cy: 9.6, open: 1.8, cup: 0.4 }, { ...EMPTY, ry: 5.4, cy: 6.8 }, EMPTY][f.j]);
const grow = (st, f) => paint(st, [EMPTY, { ...EMPTY, rx: 10, ry: 4.8, cy: 6.4, open: 0.9 }, { rx: 9.6, ry: 5.8, cy: 7.4, open: 0.6, slack: 1 }, { rx: 9.4, ry: 6.8, cy: 8.4, open: 0.4 }, { rx: 9.6, ry: 8.2, cy: 9.8, open: 0.2 }][f.j]);
// THE COUGH: it squats flat, its back down and the hole of it stood up in front like the spout of a jug, turned on him, a coal
// in it; and holds its breath; then the whole of it goes into one puff
const TIP = { rx: 12, ry: 4.6, cy: 5.6, spout: 1 };
const cough = (st, f) => paint(st, [{ rx: 9.4, ry: 8.6, cy: 10, tilt: -2, open: 0.8 }, { rx: 11, ry: 5.8, cy: 7, spout: 0.4 }, TIP, { ...TIP, rx: 12.4, ry: 4.4, cy: 5.4, spout: 1.08, dx: -1 }, { ...TIP, rx: 12.4, ry: 4.4, cy: 5.4, spout: 1.14, dx: 0 }, { rx: 8.8, ry: 7.6, cy: 8.8, tilt: 2, spout: 1.5 }, { rx: 9.8, ry: 6.4, cy: 8, spout: 0.5 }, { rx: 9.4, ry: 7.4, cy: 9.2, tilt: 1, open: 0.6 }][f.j]);
// THE CUP: its leaves shut over it, a green bud that only shivers; then they drop flat, tired out, and it sits there bare
const cup = (st, f) => paint(st, [{ rx: 9, ry: 7, cy: 8.6, cup: 0.9 }, { rx: 8.4, ry: 6.6, cy: 8, shut: 0.5 }, { rx: 8.4, ry: 6.6, cy: 8, shut: 1 }, { rx: 8.6, ry: 6.6, cy: 8, shut: 1, tip: 1 }, { rx: 8.4, ry: 6.8, cy: 8, shut: 1 }, { rx: 8.6, ry: 6.6, cy: 8, shut: 1, tip: -1 }][f.j]);
const flop = (st, f) => paint(st, [{ rx: 8.6, ry: 9, cy: 10.4, flat: 1, open: 1 }, { rx: 10.2, ry: 6.4, cy: 7.8, flat: 1, open: 0.8 }, { rx: 9.4, ry: 7.4, cy: 8.8, flat: 1, tilt: -2, open: 0.6 }, { rx: 9.8, ry: 7, cy: 8.4, flat: 1, tilt: 2, open: 0.7 }, { rx: 9.4, ry: 7.4, cy: 9, open: 0.4, cup: 0.2 }][f.j]);
const hurt = (st, f) => paint(st, [{ rx: 7.8, ry: 9, cy: 10.4, tilt: -5, dx: -2, open: 1.4 }, { rx: 10.6, ry: 6.4, cy: 8, tilt: 2, open: 0.9 }, { rx: 9.2, ry: 7.8, cy: 9.6, open: 0.5 }][f.j]);
// dead: the air goes out of it, and it lies in its own leaves, a slack skin with its hole gaping
const death = (st, f) => paint(st, [{ rx: 8, ry: 9.4, cy: 10.8, tilt: -4, open: 1.6 }, { rx: 11.4, ry: 6.2, cy: 7.6, open: 1.8, cup: 0.2 }, { rx: 11.2, ry: 5, cy: 6.2, open: 1.6, slack: 1, flat: 1 }, { flat: 1, husk: 1, rx: 11, ry: 4 }, { flat: 1, husk: 2, rx: 11, ry: 3 }, { flat: 1, husk: 2, rx: 11, ry: 3 }, { flat: 1, husk: 2, rx: 11, ry: 3 }][f.j]);
// ---- its breath: dust, in the three middle golds. The cloud opens, hangs with the room showing through it, and comes apart into
// crumbs that sink. The puff is a round head with the crumbs it sheds strung out behind it
const PD = [P[2], P[3], P[4]], CL = [[-15, 4, 7], [14, 5, 7.4], [-9, -4, 7.4], [9, -5, 7.8], [0, -8, 7], [-1, 4, 9.4], [-18, -1, 4.4], [18, -1, 4.8]];
const HOLE = [[-11, 5, 6], [8, -5, 6], [3, 9, 6], [-3, -7, 4.4], [17, 5, 5.4], [-17, -3, 5]], LEFT = [[], [], [], [], [], [6], [1, 3, 6, 7], [0, 1, 3, 4, 6, 7]];
const cloud = (i) => {
  const im = new Img(74, 58), k = [0.5, 0.82, 1, 1, 0.98, 0.9, 0.78, 0.62][i], sp = [0.45, 0.8, 1, 1.02, 1.05, 1.08, 1.1, 1.12][i], cx = 37, cy = 28, sink = i > 4 ? (i - 4) * 1.6 : 0;
  const lobes = CL.map(([x, y, r], j) => [cx + x * sp, cy + y * sp + sin(i * 0.8 + j * 1.9) * 1.2 + sink, r * k * (1 + 0.1 * sin(i * 0.9 + j * 2.1)), i > 5 ? 0.7 : 1]).filter((_, j) => !LEFT[i].includes(j));
  const gaps = i < 1 ? [] : i < 2 ? [[cx - 9, cy + 2, 3.7], [cx + 6, cy - 4, 3.9]] : HOLE.slice(0, 4 + (i > 3 ? 1 : 0) + (i > 4 ? 1 : 0)).map(([x, y, r], j) => [cx + x * sp + sin(i + j) * 0.8, cy + y * sp + sink, r * (0.7 + i * 0.12)]);
  const n = [0, 14, 13, 15, 17, 20, 20, 15][i], crumbs = Array.from({ length: n }, (_, j) => { const a = j * 2.399 + 0.5, q = (i > 4 ? 0.45 + 0.75 * ((j * 7) % 10) / 10 : 1.04 + 0.05 * ((j * 7) % 4)) + (i - 2) * 0.035, y = sin(a); return [cx - 1 + cos(a) * 23.5 * sp * q, cy - 1 + y * 15 * sp * q + sink * 1.5, i > 5 ? j % 3 : [1, 2, 0, 3, 1, 2][j % 6], y < -0.3 ? 2 : y < 0.45 ? 1 : 0]; });
  dust(im, lobes, PD, { gaps, crumbs, top: 4, mid: 14 }); return { img: im, ox: cx, oy: cy - 1 };
};
const puff = (i) => {   // it flies to the right: its tail is on the left
  const im = new Img(32, 20), w = [0, 0.5, 0, -0.5][i], cx = 20, cy = 9; dust(im, [[cx, cy, 5.2], [cx - 2.4, cy + 1.6 + w, 4], [cx + 1.8, cy - 1 - w, 4.4]], PD, { top: 3, mid: 8 }); im.outline(RT[1]);
  dust(im, [], PD, { crumbs: [[-10, -3, 2, 2], [-9, 2, 1, 1], [-13, 0, 2, 1], [-15, -4, 0, 2], [-16, 3, 1, 0], [-19, -1, 0, 1]].map(([x, y, n, t], j) => [cx + x - ((i + j) % 4) * 0.7, cy + y + sin(i * 1.6 + j) * 0.8, n, t]) }); return { img: im, ox: cx, oy: cy };
};
const poof = (i) => { const im = new Img(44, 36), cx = 22, cy = 17, q = [0.5, 0.9, 1.25][i]; dust(im, i > 1 ? [[cx - 3, cy - 1, 4, 0.7], [cx + 5, cy + 2, 3, 0.7]] : [[cx - 3, cy + 1, 6 - i], [cx + 4, cy - 2, 6 - i], [cx + 2, cy + 4, 5 - i]], PD, { gaps: i ? [[cx, cy, 4 + i], [cx + 5, cy + 2, 3]] : [], top: 3, mid: 8, crumbs: Array.from({ length: [7, 13, 13][i] }, (_, j) => { const a = j * 2.399, y = sin(a); return [cx - 1 + cos(a) * (13 + (j % 3)) * q, cy - 1 + y * (10 + (j % 3)) * q + i * i, i > 1 ? j % 3 : [1, 2, 0][j % 3], y < -0.2 ? 2 : y < 0.5 ? 1 : 0]; }) }); return { img: im, ox: cx, oy: cy }; };
export function bakeKind() {
  const c = (n, k, dur, fn, o) => clip(K, n, k, dur, fn, o);
  return { clips: {
    idle: c('idle', 8, 7, breathe, { loop: true }), attack: c('attack', 8, [6, 7, 7, 7, 8, 4, 5, 6], burst, { ev: { 5: 'burst' } }), grow: c('grow', 5, [30, 30, 25, 15, 10], grow),
    cough: c('cough', 8, [5, 5, 7, 6, 6, 4, 6, 8], cough, { ev: { 5: 'cough' } }), cup: c('cup', 6, [3, 4, 9, 9, 9, 9], cup), flop: c('flop', 5, [4, 7, 12, 14, 8], flop),
    hurt: c('hurt', 3, [3, 4, 4], hurt), death: c('death', 7, [3, 4, 5, 5, 5, 6, 24], death),
  }, shots: { cloud: Array.from({ length: 8 }, (_, i) => cloud(i)), puff: [0, 1, 2, 3].map(puff), poof: [0, 1, 2].map(poof) } };
}
