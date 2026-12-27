// The five workmen of the Unquiet Wake, made again (the Glass Lung, the Gutspool, the Hive Sexton, the Toll Husk, the Brineclaw): dead men who went on with their work, each with the tool of it grown into him.
// Clay (../_clay.mjs) on the bones of figure() (../small/_dead.mjs). Where a face shows it is Straker's skull (../_visage.mjs), laid on after the clay is baked; hands and hats that pass before it are baked over that.
import { bakeTable, clay, STUFF, INK, G, cos, sin, S, TAU, lerp, clamp } from '../portent6/_parade.mjs';
import { figure, crescent } from '../small/_dead.mjs'; import { join, egg, ball, bar } from '../_clay.mjs';
import { visage, lying, eyes } from '../_visage.mjs'; import { poses } from '../_visages.mjs';
export * from '../portent6/_parade.mjs';
export { visage, lying, eyes };
// the looks a workman's head is asked for, and the two he has on the floor
export const looks = (V) => { const H = poses(V, { level: ['level'], blink: ['level', 'blink'], hard: ['level', 'strain'], up: ['up'], gape: ['up', 'wide'], cry: ['level', 'wide'], down: ['down'], bow: ['down', 'blink'], strain: ['down', 'strain'], out: ['up', 'blink'] }); for (const [n, d] of [['back', -1], ['prone', 1]]) { const h = lying(V('level', 'blink'), d); H[n] = { g: h.g, piv: h.piv }; } return H; };
// a head stamped with the middle of its neck at q (px from the feet, y down), an ink line round it where it lies on him
export const stamp = (st, h, q) => { const L = st.frame.img, ox = Math.round(st.frame.ox + q[0]) - h.piv[0], oy = Math.round(st.frame.oy + q[1]) - h.piv[1], g = h.g; for (let y = -1; y <= g.h; y++) for (let x = -1; x <= g.w; x++) if (!g.a(x, y) && (g.a(x - 1, y) || g.a(x + 1, y) || g.a(x, y - 1) || g.a(x, y + 1)) && L.a(ox + x, oy + y)) L.px(ox + x, oy + y, INK); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (g.a(x, y)) L.px(ox + x, oy + y, g.get(x, y)); };
// the same clay, k times as big: everything is said in a man's px and grown here (the forms, never the pixels)
const by = (v, k) => v.map((n) => n * k);
export const grown = (st, k) => { const c = clay(st); return { bake: () => c.bake(), dot: (b, p, px, slack = 1.6, on = null) => c.dot(b, by(p, k), px, slack, on), body: (o) => c.body({ ...o, at: by(o.at || [0, 0, 0], k), mid: by(o.mid || [0, 0, 0], k), r: o.r * k, f: (x, y, z) => o.f(x / k, y / k, z / k) * k, tone: o.tone && ((t) => o.tone({ ...t, x: t.x / k, y: t.y / k, z: t.z / k })) }) }; };
// a loose sheet laid over what is already baked
export const over = (st, k, f) => { const c = grown(st, k); f(c); c.bake(); };
// px [[x, up, colour] ...] from the feet, over whatever is there
export const specks = (st, F) => (I) => { for (const [x, u, c] of F) { const [a, b] = st.P([x, -u]).map(Math.floor); I.px(a, b, c); } };
// the pictures of a thing let go: [ticks, pose] keys painted by f(c, p, st) round the middle of a small canvas
export const thing = (keys, f, { w = 60, h = 60, low = 28 } = {}) => bakeTable({ canvas: { w, h, ox: w >> 1, oy: h >> 1 }, low, back: -w }, (st, fr, p) => { let n = 0; const q = clay(st), c = { body: (o) => { n++; q.body(o); } }, r = f(c, p, st) || {}; if (n) q.bake(); return { body: [-8, -8, 16, 16], ...r }; }, { t: { keys: keys.map((p) => [1, p]) } }).clips.t.frames;
// the way of a thing gone round him on the level: a flat hoop about [x, up], rx wide and ry deep, from a0 to a1 (degrees; 0 before him, 90 on the near side, 180 behind), thin at its tail
export const orbit = (st, [x, u], rx, ry, a0, a1, w, C) => (I) => { const n = Math.ceil(rx * Math.abs(a1 - a0) * G * 1.3); for (let i = 0; i <= n; i++) { const t = i / n, a = lerp(a0, a1, t) * G, q = w * t; for (let j = -q; j <= q; j += 0.5) { const [p, v] = st.P([x + cos(a) * rx, -u + S(a) * ry + j]).map(Math.floor); if (!I.a(p, v)) I.px(p, v, C[Math.abs(j) < q * 0.4 ? 2 : Math.abs(j) < q * 0.75 ? 1 : 0]); } } };
// where a hand of the pose p must go, in figure()'s own terms, for its wrist to come to W (clay's own space: x ahead, y down, z to the eye)
const DUMB = { body: () => {}, dot: () => {} };
export const still = (p, B) => figure(DUMB, p, B);
export const reach = (F, W) => { const d = W.map((n, i) => n - F.SM[i]), a = F.yaw * G; return [d[0] * cos(a) + d[2] * sin(a), d[1], d[2] * cos(a) - d[0] * sin(a)]; };
// how far down his shin a point of a leg is: 0 at the knee, 1 at the ankle, less than 0 on the thigh; whichever way the leg lies
export const shin = (F, { x, y, z }) => { let u = 0, m = 1e9; for (const l of F.legs) { const d = l.B.map((n, i) => n - l.J[i]), q = [x - l.J[0], y - l.J[1], z - l.J[2]], v = (q[0] * d[0] + q[1] * d[1] + q[2] * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1), k = clamp(v), e = Math.hypot(q[0] - d[0] * k, q[1] - d[1] * k, q[2] - d[2] * k); if (e < m) { m = e; u = v; } } return u; };
// the bones B with a leg that knows it: f(u, t) says what stuff the leg is at u (shin), once the figure's own F is there
export const legged = (B, f) => { const o = { F: null }; return [{ ...B, legs: { ...B.legs, tone: (t) => (o.F ? f(shin(o.F, t), t) : 0) } }, o]; };
// a fist shut on an edge, seen from its back: four knuckles, a thumb across, g its size; s 1 the thumb to the right
export const fist = (c, at, g, s, o) => { const b = { at, mid: [0, 0, 0], r: 6.4 * g, lo: 1, ...o }; c.body({ ...b, f: join(0.3, egg([0, -1.6 * g, 0], [4.4 * g, 2.7 * g, 2.4 * g]), ...[-1.5, -0.5, 0.5, 1.5].map((i) => bar([i * 2.05 * g, -0.6 * g, 1.4 * g], [i * 2.05 * g, 2.2 * g, 1.2 * g], 1.15 * g, 1 * g))), tone: ({ x, y }) => (y > 0.4 * g && Math.abs(Math.abs(Math.abs(x / g) - 1.03) - 1.02) < 0.4 ? -2 : y < 0.4 * g && y > -0.9 * g && Math.abs(Math.abs(Math.abs(x / g) - 1.03) - 1.02) > 0.4 ? 1 : 0) }); c.body({ ...b, f: bar([s * 3.8 * g, -2 * g, 2 * g], [s * 1.6 * g, 0.4 * g, 3.2 * g], 1.25 * g, 0.95 * g), id: (o.id || 80) + 0.5 }); };
void [STUFF, G, cos, sin, S, TAU, lerp, clamp, ball];
// the way a blow came, behind the thing that struck it: an arc about P (px, y down) that ends AT the tip T, so many degrees long (its sign the way it went round), w wide there
export const trail = (st, P, T, span, w, cols) => { const a = Math.atan2(T[1] - P[1], T[0] - P[0]) / G; return crescent(st, P, Math.hypot(T[0] - P[0], T[1] - P[1]), a - span, a, w, cols); };
