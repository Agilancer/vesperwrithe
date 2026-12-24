// Quicksilver, remade: a heavy bright drop of living metal. It has no face: what it shows is the room, a pale sky over a dark line and the
// floor's light coming back up under it, and that is painted from how each point of it is turned.
import { clay, egg, ball, bar, join, STUFF, PAL, INK, bakeTable, S, TAU, lerp, clamp, frame3, turn3, go } from '../small/_small.mjs';
const Q = PAL.FOES_BEASTS.mercury;
export const K = { w: 12, h: 20, back: -90 };
const flat = (f) => (x, y, z) => Math.max(f(x, y, z), y - 0.2);
// the mirror: sky above, the dark line of the walls, the floor's light below
const mirror = (o = {}) => ({ nx, ny, nz, v, x, y }) => { const e = ny + nx * 0.2; if (v > 0.955) return { c: Q[6] }; const n = nz < 0.3 && e < 0.1 ? 5 : e < -0.78 ? 3 : e < -0.3 ? (nx < -0.1 ? 1 : 2) : e < -0.12 ? 3 : e < 0.06 ? 5 : e < 0.22 ? 4 : e < 0.46 ? 3 : 2; return { c: Q[clamp(n + (o.d || 0), 0, 6)] }; };
// p: x; lumps: [[x, y up, rx, ry] ...] run together, the first the body; k how softly; spikes [[x, y, x2, y2, r] ...]; beads [[x, y, r] ...]; hard: set, faceted; up: off the floor
// set hard: [which way a plane faces, how far out it is, its tone, how far the dark line jumps on it]
const FACETS = [[[0.56, -0.74, 0.36], 8, 5, 0], [[-0.3, -0.86, 0.42], 7.6, 3, 0], [[0.84, -0.2, 0.5], 8.6, 4, 1.8], [[0.12, -0.34, 0.93], 6.6, 2, -0.8], [[-0.62, -0.34, 0.7], 7.6, 4, 1.4], [[-0.94, -0.2, 0.28], 9.6, 1, -0.6], [[0.5, 0.3, 0.8], 7.6, 3, 1], [[-0.4, 0.36, 0.84], 7.6, 2, 0]];
export const paint = (st, f, p) => {
  const c = clay(st), X = p.x || 0, U = p.up || 0, F = p.lumps.map(([x, y, a, b]) => egg([x, -y, 0], [a, b, Math.min(a, 9)])), Z = (p.spikes || []).map(([x, y, x2, y2, r, x3, y3]) => (x3 === undefined ? bar([x, -y, 0], [x2, -y2, 0], r, 0.35) : join(0.6, bar([x, -y, 0], [x2, -y2, 0], r, r * 0.42), bar([x2, -y2, 0], [x3, -y3, 0], r * 0.42, 0.35)))), lip = p.lip && egg([p.lip[0], -0.5, 0], [p.lip[1], 1.9, 8]), all0 = join(p.k ?? 3, ...F, ...Z), all = lip ? join(1.4, all0, lip) : all0;
  const ext = [...p.lumps.map(([x, y, a, b]) => [x - a, x + a, y + b]), ...(p.spikes || []).map(([x, , x2, y2, , x3 = x2]) => [Math.min(x, x2, x3) - 2, Math.max(x, x2, x3) + 2, y2 + 1])], x0 = Math.min(...ext.map((e) => e[0])), x1 = Math.max(...ext.map((e) => e[1])), y1 = Math.max(...ext.map((e) => e[2])), m = [(x0 + x1) / 2, -y1 / 2, 0], r = Math.hypot(x1 - x0, y1) / 2 + 3;
  const facet = (x, y, z) => { let d = (Math.hypot(x / 12, (y + 5.6) / 9.6, z / 9.6) - 1) * 9.6; for (const [n, D] of FACETS) d = Math.max(d, n[0] * x + n[1] * (y + 6) + n[2] * z - D); return d * 0.9; };
  if (p.hard) c.body({ f: flat(facet), at: [X, -U, 0], turn: [20 + (p.tw || 0), p.lean || 0, 0], mid: [0, -6, 0], r: 16, R: Q, th: STUFF.metal, id: 1, ao: 0, tone: ({ x, y, z }) => { let b = -99, k = 0; FACETS.forEach(([n, D], i) => { const d = n[0] * x + n[1] * (y + 6) + n[2] * z - D; if (d > b) { b = d; k = i; } }); const F = FACETS[k], u = y + 5.6 + F[3] + x * 0.06 * (k & 1 ? 1 : -1); if (k === 0 && Math.abs(x - 3 + (y + 12) * 0.5) < 1.7 && Math.abs(y + 11.6) < 0.8) return { c: Q[6] }; return { c: Q[Math.abs(u) < 0.75 ? 0 : u > 0.7 && u < 1.9 ? 5 : u > 0 ? Math.max(1, F[2] - 1) : F[2]] }; } });
  else c.body({ f: U ? all : flat(all), at: [X, -U, 0], turn: [0, p.lean || 0, 0], mid: m, r, R: Q, th: STUFF.metal, id: 1, ao: 0, shade: 0, tone: mirror(p) });
  for (const [x, y, r2] of p.beads || []) c.body({ f: y > 2 ? join(0.5, ball([0, 0, 0], r2 * 0.94), bar([0, 0, 0], [(-x / Math.hypot(x, y - 6)) * r2 * 2.2, ((y - 6) / Math.hypot(x, y - 6)) * r2 * 2.2, 0], r2 * 0.7, 0.3)) : ball([0, 0, 0], r2), at: [X + x, -y - r2 * (y ? 0 : 0.8), 3], mid: [0, 0, 0], r: r2 * 2.6 + 0.6, R: Q, th: STUFF.metal, id: 5, ao: 0, tone: mirror() });
  const { box: b } = c.bake(); return { lies: p.lies, body: p.body || [Math.max(-14, b[0]), b[1], Math.min(28, b[2]), b[3]], keep: (q) => q === Q[6] };
};
const blob = (w, h, lead = 2, o = {}) => ({ lumps: [[0, 6 * h, 11.6 * w, 7.4 * h], [lead, 9.6 * h, 7 * w, 6.8 * h]], k: 5, lip: [0.6 + lead * 0.3, 11.6 * w], ...o });
const TABLE = {
  idle: { loop: true, keys: [[8, blob(1, 1)], [7, blob(1.06, 0.93, 2.6)], [8, blob(1.02, 0.98, 1)], [7, blob(0.95, 1.07, 0.6)]] },
  walk: { loop: true, keys: [[6, blob(1.08, 0.92, 4)], [6, blob(0.95, 1.06, 2)]] },
  // it draws back on itself, and shoots along the floor
  attack: { tell: [0, 'glint', 14, [0, -20, 8, 8]], sfx: { 0: 'squelch' }, keys: [[7, blob(1.04, 0.92, -4)], [9, { lumps: [[-2, 5.4, 12, 6.4], [-7, 11, 6.6, 7]], k: 5 }], [3, { lumps: [[2, 5, 14, 5.8], [-2, 6, 9, 6]], k: 5 }]] },
  rush: { loop: true, hit: { 0: [-8, -11, 24, 11], 1: [-8, -11, 24, 11] }, keys: [[3, { lumps: [[-3, 4, 18, 4.6], [9, 5.4, 9, 5.8]], k: 5 }], [3, { lumps: [[-4, 3.6, 19, 4.2], [10, 5, 8.6, 5.4], [-12, 5.4, 4, 3]], k: 5 }]] },
  skid: { sfx: { 0: 'squelch' }, keys: [[4, { lumps: [[2, 5, 12, 6], [8, 9, 6, 7]], k: 5 }], [6, blob(1.1, 0.88, -2)], [6, blob(0.96, 1.05, 1)]] },
  // it lets itself down into a pool, and the pool shivers; then it comes up ahead of itself in needles
  pool: { tell: [1, 'heavy', 28, [6, -8, 14, 8]], sfx: { 0: 'squelch', 2: 'tick', 4: 'tick' }, keys: [[6, blob(1.2, 0.7, 3)], ...[0, 1, 2, 3].map((i) => [7, { lumps: [[3, 1.6, 19 + (i & 1), 2.8], [8, 2.2, 6, 2.6 + (i & 1) * 0.6], [18, 1.6, 4, 2 + (1 - (i & 1)) * 0.5]], spikes: i < 1 ? [] : [[6, 1.4, 6.4, [0, 5.4, 8, 11][i], 2.7], [12.4, 1.4, 14, [0, 4.4, 6.6, 9][i], 2.5], [18, 1.2, 20.4, [0, 3.4, 5, 7][i], 2.2]], k: 2.4 }])] },
  spike: { sfx: { 0: 'clang' }, hit: { 1: [0, -33, 32, 33] }, keys: [[2, { lumps: [[3, 1.8, 18, 3.4], [10, 4, 7, 6]], spikes: [[6, 2, 11, 20, 3.4], [12, 2, 20, 14, 3], [3, 2, 3, 13, 2.6]], k: 3 }], [6, { lumps: [[3, 1.8, 18, 3.6], [9, 4, 7, 6]], spikes: [[6, 2, 14, 40, 4], [12, 2, 30, 27, 3.6], [2, 2, 1, 24, 3], [15, 1, 34, 11, 2.8]], k: 3 }],
    // at once they go soft: they sag, and their tips hang
    [5, { lumps: [[3, 1.8, 18, 3.6], [9, 4, 7, 6]], spikes: [[6, 2, 13, 30, 3.9, 18.4, 28], [12, 2, 25, 20, 3.5, 29.6, 16], [2, 2, 0.4, 17, 3, -3, 15], [15, 1, 28, 8.6, 2.8, 32, 5]], k: 3 }], [11, { lumps: [[3, 2, 18, 3.8], [9, 4.4, 8, 6]], spikes: [[6, 2, 12, 23, 3.9, 18, 18], [12, 2, 22, 14.6, 3.5, 26.6, 9], [2, 2, -0.4, 12, 3, -4, 8.6]], k: 3.4 }], [8, { lumps: [[4, 3, 16, 4.6], [9, 6, 7, 7]], spikes: [[6, 2, 11, 15, 3.8, 15, 11], [12, 2, 18, 9, 3.4, 21, 5.4]], k: 4 }], [7, blob(1.14, 0.84, 4)]] },
  // it sets hard, all planes and edges
  guard: { sfx: { 0: 'tick' }, keys: [[4, blob(0.94, 1.1, 0)], [14, { lumps: [[0, 6, 11, 8]], hard: 1 }], [14, { lumps: [[0, 6, 11, 8]], hard: 1, tw: 3 }], [5, blob(0.96, 1.05, 0)]] },
  jolt: { sfx: {}, keys: [[4, { x: -2, lumps: [[0, 6, 11, 8]], hard: 1, tw: 14, lean: -8 }], [6, { x: -1, lumps: [[0, 6, 11, 8]], hard: 1, tw: 8, lean: 3 }], [5, blob(0.96, 1.05, 0)]] },
  hurt: { keys: [[4, { x: -2, lumps: [[-2, 6, 11, 7], [-7, 12, 6, 6]], k: 5, beads: [[10, 14, 2.2], [14, 8, 1.6]] }], [7, blob(1.1, 0.86, 3)]] },
  idleB: { loop: true, keys: [[6, { lumps: [[0, 3.4, 4.8, 4.4]] }], [6, { lumps: [[0.6, 3, 5.4, 3.8]] }]] },
  jump: { keys: [[4, blob(1.14, 0.8)], [6, { up: 3, lumps: [[0, 9, 8.4, 11]] }], [6, { up: 2, lumps: [[0, 8, 10, 8.4]] }]] },
  land: { sfx: { 0: 'squelch' }, keys: [[4, blob(1.22, 0.7)], [6, blob(0.96, 1.06)]] },
  // it can hold itself together no longer: it runs out flat over the floor, and lies there shining
  death: { sfx: { 0: 'squelch', 2: 'squelch' }, keys: [[5, { lumps: [[-1, 8, 10, 10], [-3, 15, 5, 6]], k: 5, beads: [[11, 18, 2.4], [-12, 12, 1.8]] }], [6, { lumps: [[0, 4, 15, 6.4], [3, 6, 7, 5]], k: 4, beads: [[17, 8, 2.2], [-17, 3, 1.8]] }], [5, { lies: 1, lumps: [[0, 1.4, 20, 2.9], [5, 2, 7, 2.8]], k: 3, beads: [[23, 0, 2.2], [-22, 0, 1.6]] }], [40, { lies: 1, lumps: [[0, 0.9, 21.5, 2.2], [5, 1.2, 8, 2.2], [-10, 1, 6, 1.9]], k: 3, beads: [[25, 0, 2.2], [-25, 0, 1.7], [30, 0, 1.3]] }]] },
  hurtB: { keys: [[4, { lumps: [[-1, 4.6, 3.8, 5.2]] }], [6, { lumps: [[0, 2.6, 5.8, 3.2]] }]] },
  deathB: { keys: [[4, { lumps: [[0, 2, 6.4, 3]] }], [5, { lies: 1, lumps: [[0, 1, 7.4, 1.9]], beads: [[9, 0, 1.2]] }], [40, { lies: 1, lumps: [[0, 0.9, 7.8, 1.7]], beads: [[10, 0, 1.2]] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
