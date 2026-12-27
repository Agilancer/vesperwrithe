// The five workmen of the Unquiet Wake, made again (the Glass Lung, the Gutspool, the Hive Sexton, the Toll Husk, the Brineclaw): dead men who went on with their work, each with the tool of it grown into him.
// Clay (../_clay.mjs) on the bones of figure() (../small/_dead.mjs). Where a face shows it is Straker's skull (../_visage.mjs), laid on after the clay is baked; hands and hats that pass before it are baked over that.
import { bakeTable, clay, STUFF, INK, G, cos, sin, S, TAU, lerp, clamp } from '../portent6/_parade.mjs';
import { visage, lying, eyes } from '../_visage.mjs'; import { poses } from '../_visages.mjs';
export * from '../portent6/_parade.mjs';
export { visage, lying, eyes };
// the looks a workman's head is asked for, and the two he has on the floor
export const looks = (V) => { const H = poses(V, { level: ['level'], blink: ['level', 'blink'], hard: ['level', 'strain'], up: ['up'], gape: ['up', 'wide'], cry: ['level', 'wide'], down: ['down'], bow: ['down', 'blink'], strain: ['down', 'strain'], out: ['up', 'blink'] }); for (const [n, d] of [['back', -1], ['prone', 1]]) { const h = lying(V('level', 'blink'), d); H[n] = { g: h.g, piv: h.piv }; } return H; };
// a head stamped with the middle of its neck at q (px from the feet, y down), an ink line round it where it lies on him
export const stamp = (st, h, q) => { const L = st.frame.img, ox = Math.round(st.frame.ox + q[0]) - h.piv[0], oy = Math.round(st.frame.oy + q[1]) - h.piv[1], g = h.g; for (let y = -1; y <= g.h; y++) for (let x = -1; x <= g.w; x++) if (!g.a(x, y) && (g.a(x - 1, y) || g.a(x + 1, y) || g.a(x, y - 1) || g.a(x, y + 1)) && L.a(ox + x, oy + y)) L.px(ox + x, oy + y, INK); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (g.a(x, y)) L.px(ox + x, oy + y, g.get(x, y)); };
// the same clay, k times as big: everything is said in a man's px and grown here (the forms, never the pixels)
const by = (v, k) => v.map((n) => n * k);
export const grown = (st, k) => { const c = clay(st); return { bake: () => c.bake(), body: (o) => c.body({ ...o, at: by(o.at || [0, 0, 0], k), mid: by(o.mid || [0, 0, 0], k), r: o.r * k, f: (x, y, z) => o.f(x / k, y / k, z / k) * k, tone: o.tone && ((t) => o.tone({ ...t, x: t.x / k, y: t.y / k, z: t.z / k })) }) }; };
// a loose sheet laid over what is already baked
export const over = (st, k, f) => { const c = grown(st, k); f(c); c.bake(); };
// px [[x, up, colour] ...] from the feet, over whatever is there
export const specks = (st, F) => (I) => { for (const [x, u, c] of F) { const [a, b] = st.P([x, -u]).map(Math.floor); I.px(a, b, c); } };
// the pictures of a thing let go: [ticks, pose] keys painted by f(c, p, st) round the middle of a small canvas
export const thing = (keys, f, { w = 60, h = 60, low = 28 } = {}) => bakeTable({ canvas: { w, h, ox: w >> 1, oy: h >> 1 }, low, back: -w }, (st, fr, p) => { let n = 0; const q = clay(st), c = { body: (o) => { n++; q.body(o); } }, r = f(c, p, st) || {}; if (n) q.bake(); return { body: [-8, -8, 16, 16], ...r }; }, { t: { keys: keys.map((p) => [1, p]) } }).clips.t.frames;
// the way of a thing gone round him on the level: a flat hoop about [x, up], rx wide and ry deep, from a0 to a1 (degrees; 0 before him, 90 on the near side, 180 behind), thin at its tail
export const orbit = (st, [x, u], rx, ry, a0, a1, w, C) => (I) => { const n = Math.ceil(rx * Math.abs(a1 - a0) * G * 1.3); for (let i = 0; i <= n; i++) { const t = i / n, a = lerp(a0, a1, t) * G, q = w * t; for (let j = -q; j <= q; j += 0.5) { const [p, v] = st.P([x + cos(a) * rx, -u + S(a) * ry + j]).map(Math.floor); if (!I.a(p, v)) I.px(p, v, C[Math.abs(j) < q * 0.4 ? 2 : Math.abs(j) < q * 0.75 ? 1 : 0]); } } };
void [STUFF, G, cos, sin, S, TAU, lerp, clamp];
