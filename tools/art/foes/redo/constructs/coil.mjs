// The Spark Coil, remade: a laboratory coil that walks. A brass ring for a head, a drum wound with copper, a neck of white porcelain, an iron
// box for a belly, and four jointed iron legs with brass at the knees. The drum slides down into the neck when it draws itself in; the current is
// drawn as it leaps, always from the ring.
import { clay, ball, bar, lathe3, ring, join, cut, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, R, frame3, limb, at3, go, stride } from '../small/_small.mjs';
const { ENV, FOES_GARRISON: G, PHOBOS: P } = PAL, IR = ENV.iron, CO = G.copper, BR = G.brass, PO = ENV.marble, SP = P.spark;
export const K = { w: 11, h: 58, back: -90 };
const belly = lathe3([[-5.4, 4.6], [-4.6, 6.8], [-1, 7.9], [2.6, 7.6], [4.6, 5.6]]);
const drum = lathe3([[-9.4, 5.6], [9.4, 5.6]]), flange = (y) => lathe3([[y - 1, 6.4], [y - 0.4, 6.9], [y + 0.4, 6.9], [y + 1, 6.4]]);
const crown = join(0.5, ring([0, 0, 0], 5.8, 2.3), lathe3([[-0.7, 5], [0.9, 5]]));
// a leap of the current from a to b, crooked the same way each time for the same seed: a white heart and a blue edge
const zig = (L, a, b, seed, w = 1) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = Math.max(2, Math.round(d / 6)), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], q = []; for (let i = 0; i <= n; i++) { const k = i === 0 || i === n ? 0 : (((seed * 7 + i * 13 + ((i * seed) % 5)) % 9) - 4) * 0.85; q.push([lerp(a[0], b[0], i / n) - u[1] * k, lerp(a[1], b[1], i / n) + u[0] * k]); }
  for (const pass of [0, 1]) for (let i = 0; i < n; i++) { const [x0, y0] = q[i], [x1, y1] = q[i + 1], m = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))); for (let j = 0; j <= m; j++) { const x = R(lerp(x0, x1, j / m)), y = R(lerp(y0, y1, j / m)); if (pass) { L.px(x, y, SP[4]); if (w > 1) L.px(x + 1, y, SP[3]); } else { L.px(x + (w > 1 ? 2 : 1), y, SP[1]); L.px(x - 1, y, SP[w > 1 ? 2 : 1]); } } } };
// p: x; h the belly's height; tel 0..1 how far the drum is drawn down; nod, side: its lean; cap [nod, lift] of the ring; f: four feet [[x, up] ...] near front, near back, far front, far back; loose: feet hung from the belly; fk flicks off the ring; dn arcs down the drum; bo: leaps [[x, y, seed, w] ...] from the ring
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 26, h = p.h ?? 20, Y = at3(yaw, p.x || 0), T = frame3([p.x || 0, -h, 0], [yaw, p.nod || 0, p.side || 0]), tel = p.tel || 0, up = lerp(-24, -14.6, tel), cap = p.cap || [0, 0];
  const FT = p.f || [[12, 0], [-11, 0], [10, 0], [-9, 0]];
  FT.forEach(([fx, fy, fz], i) => { const s = i < 2 ? 1 : -1, d = i % 2 ? -1 : 1, A = T.p([d * 5, 2.6, s * 3.6]), B = p.loose ? T.p([fx, fy, fz ?? s * 5]) : Y([fx, -1 - fy, s * 6]), far = s < 0;
    const q = limb(c, A, B, [8.6, 13.4], go(T.M, [d * (p.kb ?? 0.8), -1, s * 0.5]), [2.1, 1.75, 1.35], { R: IR, d: far ? -1 : 1, lo: 1, th: STUFF.metal, id: far ? 1 + i : 11 + i, k: 0.3, grow: 3, more: (j) => { const w = go(T.M, [1, 0, 0]); return p.loose ? [ball(j.B, 1.9)] : [bar([j.B[0] - 1.6, j.B[1] + 0.2, j.B[2]], [j.B[0] + 2, j.B[1] + 0.2, j.B[2]], 1.35, 1.2)]; } });
    const u = q.B.map((v, k) => v - q.J[k]), l = Math.hypot(...u) || 1; c.body({ f: bar(q.J, q.J.map((v, k) => v + (u[k] / l) * 2), 2.35, 2.2), at: [0, 0, 0], mid: q.J, r: 5, R: BR, d: far ? -2 : -1, th: STUFF.metal, id: far ? 5 + i : 15 + i }); });
  const bl = c.body({ f: belly, at: T.at, M: T.M, mid: [0, 0, 0], r: 10, R: IR, d: 1, lo: 1, th: STUFF.metal, id: 20, ramps: [BR], tone: ({ y }) => (Math.abs(y - 0.8) < 0.75 ? { R: BR, d: 0 } : Math.abs(y - 2) < 0.4 ? -2 : 0) }); c.dot(bl, [5.6, 3.2, 5], [[0, 0, SP[tel > 0.3 || p.bo ? 4 : 2]]], 3);
  // the porcelain neck, a rib to every span of it
  c.body({ f: lathe3([[-15, 3.6], [-13.4, 4.6], [-12, 3.6], [-10.6, 4.8], [-9, 3.7], [-7.4, 5.2], [-5.4, 4.2]]), at: T.at, M: T.M, mid: [0, -10, 0], r: 7.6, R: PO, d: 1, lo: 3, th: STUFF.wet, id: 21 });
  const D = T.on([0, 0, 0], [0, up - 0.4, 0]); D.at[1] = Math.round(D.at[1]);   // the winding sits on whole rows, or it swims
  c.body({ f: drum, at: D.at, M: D.M, mid: [0, 0, 0], r: 11.4, R: CO, d: 0, lo: 1, th: STUFF.metal, id: 22, tone: ({ y }) => (((y + 40.5) % 3) < 1 ? -1 : 0) });
  for (const y of [-9.8, 9.6]) c.body({ f: flange(0), at: D.p([0, y, 0]), M: D.M, mid: [0, 0, 0], r: 7.4, R: BR, th: STUFF.metal, id: y < 0 ? 23 : 24, d: 0 });
  c.body({ f: bar([0, -10, 0], [0, -13, 0], 2.6, 2.2), at: D.at, M: D.M, mid: [0, -11.6, 0], r: 4.4, R: BR, d: -3, th: STUFF.metal, id: 25 });
  const C = D.on([0, (cap[0] || 0), -24], [0, -14.6 - (cap[1] || 0), 0]); c.body({ f: crown, at: C.at, M: C.M, mid: [0, 0, 0], r: 9, R: BR, d: 0, lo: 1, th: STUFF.metal, id: 26, tone: ({ x, y, z }) => (Math.hypot(x, z) < 3.7 && y < 0 ? { c: BR[0] } : 0) });
  const { box } = c.bake(), O = (q) => [q[0] + st.frame.ox, q[1] + st.frame.oy], rim = (dx, dy = 0) => O(C.p([0, 0, 0]).map((v, i) => v + [dx, dy, 0][i]));
  if (p.fk || p.dn || p.bo) st.part((L) => {
    if (p.fk) { const n = p.fk, s = n & 1 ? 1 : -1; { const a = rim(s * 7, -1), b = rim(s * (9 + (n % 2)), -5 - (n % 3)), e = rim(s * (13 + (n % 3)), -4 + (n % 2) * 2 - (n % 3)); zig(L, a, b, n, 1); zig(L, b, e, n + 2, 1); } if (n > 4) zig(L, rim(-s * 7, 0), rim(-s * 12, -4 + (n % 5)), n + 3, 1); }
    for (let i = 0; i < (p.dn || 0); i++) { const s = i & 1 ? -1 : 1, n = f.j * 3 + i * 2 + 1; zig(L, rim(s * 7.6, 1), rim(s * (7 + (n % 3)), 14 + ((n * 5) % 9)), n, 1); }
    for (const [x, y, n, w] of p.bo || []) { const a = rim(Math.sign(x) * 7, 0), b = O([x, y, 0]), m = [lerp(a[0], b[0], 0.62) + Math.sign(x) * 5, lerp(a[1], b[1], 0.34)]; zig(L, a, m, n, w); zig(L, m, b, n + 2, w); }
  });
  return { lies: p.lies, body: p.body || (p.lies ? box : [(p.x || 0) - 9, box[1], 19, -box[1]]), keep: (q) => SP.includes(q) };
};
const gait = (i) => [0, 0.5, 0.5, 0].map((o, k) => { const [d, u] = stride(i / 8 + o, 4, 4.2); return [[12, -11, 10, -9][k] + d, -u]; });
const wide = (k) => [[12 + k, 0], [-11 - k, 0], [10 + k, 0], [-9 - k, 0]], tuck = (k = 0) => [[9 + k, 0], [-8 - k, 0], [7 + k, 0], [-6 - k, 0]];
const TABLE = {
  idle: { loop: true, keys: [[8, { fk: 1 }], [8, { h: 19.6 }], [8, { fk: 2, h: 19.4 }], [8, { h: 19.7 }]] },
  walk: { loop: true, sfx: { 0: 'tick', 4: 'tick' }, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, { f: gait(i), h: 20 + Math.abs(S(i * TAU / 8)) * 0.8, side: S(i * TAU / 8) * 2.4, nod: 2, fk: i % 4 === 1 ? i + 1 : 0 }]) },
  // the current climbs the drum, and leaps from the ring to the floor before it, and runs
  attack: { tell: [1, 'glint', 14, [4, -62, 8, 8]], ev: { 4: 'zap' }, pt: { 4: [30, 0] }, sfx: { 1: 'hiss' }, keys: [[6, { h: 19, dn: 1 }], [6, { h: 18.4, dn: 2, nod: -3, f: wide(1) }], [6, { h: 17.8, dn: 3, nod: -5, f: wide(2) }], [6, { h: 17.4, dn: 4, nod: -7, f: wide(2) }], [4, { h: 20, nod: 8, cap: [10, 1], bo: [[30, 0, 3, 2]], f: wide(1) }], [4, { h: 20, nod: 6, cap: [6, 1], bo: [[31, 0, 6, 1]], f: wide(1) }], [16, { h: 19.4, nod: 1 }]] },
  // it draws itself down, the drum into the neck and the belly to the floor, and hums; then it stands up straight and the current comes down all round it like the ribs of an umbrella
  surge: { tell: [1, 'heavy', 40, [-8, -48, 16, 10]], sfx: { 0: 'clang', 1: 'hiss', 6: 'slam' }, keys: [[6, { h: 15, tel: 0.5, f: wide(4) }], ...[0, 1, 2, 3, 4].map((i) => [8, { h: 11 + (i & 1) * 0.6, tel: 1, f: wide(7), dn: i, fk: i > 1 ? 5 + i : 0, side: i > 2 ? (i & 1 ? 2 : -2) : 0 }]), ...[0, 1, 2].map((i) => [i ? 5 : 4, { h: 22 - i * 0.6, tel: 0, cap: [0, 2], f: [wide(4), wide(2), tuck(2)][i], bo: [[42 + i, 0, 1 + i * 3, 2], [-42 - i, 0, 2 + i * 3, 2], [30 - i * 2, -2, 4 + i, 1], [-30 + i * 2, -2, 5 + i, 1]] }]), [5, { h: 20, f: tuck(2), fk: 3 }]] },
  spent: { sfx: { 0: 'hiss' }, keys: [[8, { h: 17, tel: 0.3, nod: 8, cap: [14, 0], f: wide(3) }], [26, { h: 15.6, tel: 0.44, nod: 12, cap: [20, 0], f: wide(5) }], [8, { h: 17, tel: 0.2, nod: 5, cap: [8, 0], f: wide(2) }]] },
  // shut: belly on the floor, legs folded up about it, the drum down in its neck and the ring down on the drum
  guard: { sfx: { 0: 'clang' }, keys: [[4, { h: 13, tel: 0.7, f: tuck(2) }], [13, { h: 6.4, tel: 1.36, cap: [0, -2.4], kb: 1.9, f: tuck(3) }], [13, { h: 6.4, tel: 1.36, cap: [0, -2.4], kb: 1.9, f: tuck(3), fk: 2 }], [5, { h: 14, tel: 0.4, f: tuck(2) }]] },
  jolt: { sfx: {}, keys: [[4, { x: -2, h: 6.8, tel: 1.36, cap: [-6, -2.4], side: 0, nod: -8, kb: 1.9, f: tuck(3), fk: 7 }], [5, { x: -1, h: 6.4, tel: 1.3, nod: 4, kb: 1.9, f: tuck(3) }], [5, { h: 14, tel: 0.4, f: tuck(2) }]] },
  hurt: { keys: [[4, { x: -2, h: 19, nod: -16, cap: [-14, 1], f: [[14, 3], [-11, 0], [12, 2], [-9, 0]], fk: 6 }], [8, { h: 18.4, nod: 7, cap: [8, 0], f: wide(1) }]] },
  jump: { keys: [[4, { h: 13, tel: 0.4, f: wide(3) }], [6, { h: 24, f: [[8, 0], [-8, 0], [7, 0], [-7, 0]] }], [6, { h: 21, f: [[13, 3], [-12, 3], [11, 3], [-10, 3]] }]] },
  land: { keys: [[4, { h: 13.6, tel: 0.44, f: wide(4) }], [5, { h: 18, tel: 0.1, f: wide(1) }]] },
  // everything it holds goes off at once; its legs go, it topples stiff as a post and lies there, legs drawn up
  death: { sfx: { 0: 'slam', 3: 'slam' }, keys: [[4, { h: 20, nod: -6, dn: 4, fk: 9, bo: [[20, -30, 2, 2], [-22, -34, 5, 2]] }], [6, { h: 17, nod: -20, cap: [-16, 1], dn: 2, f: [[13, 4], [-12, 0], [11, 3], [-10, 0]] }], [6, { h: 12, nod: -52, x: -3, cap: [-10, 1.4], loose: 1, f: [[11, 10], [-9, 12], [9, 10], [-8, 12]] }], [4, { lies: 1, h: 8, nod: -89, x: 6, cap: [-8, 1.6], loose: 1, f: [[10, 13], [2, 15], [8, 12], [-2, 14]] }], [40, { lies: 1, h: 7.8, nod: -90, x: 6, cap: [14, 2], loose: 1, f: [[11, 8], [3, 12], [9, 7], [1, 10]] }]] },
};
const at0 = (n, j) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: n, j }); return [st.frame.img, ...st.P([0, -40]).map(R)]; };
// what runs along the floor: a knot of it, on two or three quick feet
const spark = (i) => { const [L, x, y] = at0('spark', i), n = i * 5 + 1; zig(L, [x - 7, y], [x - 2, y - 8 - (i & 1) * 3], n, 1); zig(L, [x - 2, y - 8 - (i & 1) * 3], [x + 4, y - 3], n + 1, 1); zig(L, [x + 4, y - 3], [x + 8, y - 11 + (i & 1) * 4], n + 2, 1); zig(L, [x + 2, y - 5], [x + 7, y], n + 3, 1); L.outline(INK); return { img: L, ox: x, oy: y }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { spark: [0, 1, 2, 3].map(spark) } });
