// The Vault Drip, remade: a gob of the cellar's green gel that lives on the ceiling. It hangs from three roots with its face at the bottom of it, two
// sleepy pale eyes and a slack mouth, and the lamplight comes through it. Let go, it is a drop with a tail; on the floor, a dollop with its tip fallen over.
import { INK, stage, clay, egg, ball, bar, rope, join, STUFF, PAL, bakeTable, casts, S, TAU, lerp, clamp, frame3 } from '../small/_small.mjs';
const { FOES_BEASTS: F } = PAL, G = F.slime, EY = F.eye || F.quill, V = -14;   // V: where the vault is above its feet when it hangs
export const K = { w: 9, h: 14, back: -90, canvas: { w: 130, h: 150, ox: 65, oy: 96 }, low: 30 };
// lit gel: a clean bright edge to the lamp, a dark middle, and the light it has let through come out on the under side
const gel = (dull) => ({ x, y, nx, ny, nz, v }) => { if (dull) return { c: G[clamp((v > 0.7 ? 4 : v > 0.36 ? 3 : 2) - (Math.abs(S(x * 0.7 + y * 0.5)) < 0.18 ? 1 : 0), 1, 5)] }; const s = nx * 0.42 - ny * 0.78 + nz * 0.46; if (s > 0.955) return { c: G[7] }; if (s > 0.87) return { c: G[6] }; if (nz < 0.4 && ny < 0.15) return { c: G[5] }; if (ny > 0.3 && nx < 0.3 && nz > 0.3) return { c: G[5] }; return { c: G[v > 0.7 ? 5 : v > 0.36 ? 4 : 3] }; };
// hanging: L how far its bottom is under the vault; sw swung aside; rt how wide its roots run; r the drop's size; bd [[x, up from its feet, r] ...] beads on it; flat: drawn up against the stone
// standing: h, w; tp [x, up] where its tip has fallen; fx how far its front has run ahead; up off the floor; tail: falling, a drop
// eye 1 open 0.5 half 0 shut 2 wide; mo mouth 0..1
export const paint = (st, f, p) => {
  const c = clay(st), tone = gel(p.dull), X = p.x || 0, eye = p.eye ?? 1; let E = null;
  if (p.L !== undefined) {
    const L = p.L, r = p.r ?? 6.8, sw = p.sw || 0, rt = p.rt ?? 1, by = V + L - r, B = [X + sw, by, 0], ceil = (g) => (x, y, z) => Math.max(g(x, y, z), V + 0.2 - y), nk = clamp(5.4 - (L - 14) * 0.2, 1.7, 5.4);
    const roots = [[-10 * rt, 2.2], [-4, 3], [4.6, 2.8], [10.6 * rt, 2]].map(([x, q]) => egg([X + x, V + 0.6, 0], [q * 1.7, q, 5]));
    const body = p.flat ? join(3, egg([X, V + 0.4, 0], [14.6, 4.6, 8]), egg([X - 5, V + 1.6, 1], [6, 4, 6]), egg([X + 5.6, V + 1.4, 1], [5.4, 3.8, 6])) : join(2.6, egg([X, V + 0.4, 0], [9 * rt, 2.4, 6]), rope([[X, V, 0], [X + sw * 0.35, lerp(V, by, 0.5), 0], [X + sw * 0.86, by - r * 0.72, 0]], [nk + 1.4, nk, nk * 0.9]), ball(B, r));
    c.body({ f: ceil(join(1.6, body, ...roots)), at: [0, 0, 0], mid: [X + sw / 2, V + L / 2, 0], r: Math.max(L / 2, 13) + 5 + Math.abs(sw), R: G, id: 1, tone });
    E = p.flat ? [X + 2, V + 2.4, 7.4, 3.4] : [B[0] + 1.6, B[1] + 0.6, r - 0.6, r * 0.46];
  } else {
    const h = p.h ?? 12, w = p.w ?? 11, fx = p.fx || 0, up = p.up || 0, tp = p.tp || [-4, 2.4], floor = (g) => (up ? g : (x, y, z) => Math.max(g(x, y, z), y - 0.4));
    const body = p.tail ? join(1.6, egg([X, -up - 6.8, 0], [6.6, 7, 6.4]), rope([[X, -up - 11, 0], [X + (p.tail[0] || 0) * 0.4, -up - 17, 0], [X + (p.tail[0] || 0), -up - 11 - p.tail[1], 0]], [4.6, 2.4, 0.6]))
      : join(2.6, egg([X + fx * 0.3, -up - h * 0.3, 0], [w + Math.abs(fx) * 0.5, h * 0.42, w * 0.72]), egg([X - fx * 0.12, -up - h * 0.56, 0], [w * 0.7, h * 0.46, w * 0.6]), ...(p.lies ? [] : [rope([[X - fx * 0.2 - 0.6, -up - h * 0.86, 0], [X + tp[0] * 0.5 - fx * 0.2, -up - h - tp[1], 0], [X + tp[0] - fx * 0.2, -up - h - tp[1] * 0.4, 0]], [3.4, 2, 0.9])]), ...(up ? [] : [[-0.94, 2], [-0.3, 2.4], [0.5, 2.2], [1, 2.2]].map(([u, q]) => egg([X + fx * 0.3 + u * (w + Math.abs(fx) * 0.4), -0.6, 3], [q * 1.5, q * 0.66, q]))));
    c.body({ f: floor(body), at: [0, 0, 0], mid: [X, -up - h * 0.5, 0], r: Math.max(h, w) + 8, R: G, id: 1, tone });
    E = p.tail ? [X + 1.8, -up - 6.4, 5.8, 3] : p.lies ? [X + w * 0.3, -h * 0.42 - 0.8, w * 0.42, 3.4] : [X + fx * 0.3 + w * 0.26, -up - h * 0.52, w * 0.5, 3.2];
  }
  // the face
  if (E) { const [ex, ey, z, gap] = E, b = { P: (q) => q }, one = (dx) => (eye <= 0 ? [[-1, 0, G[1]], [0, 0, G[1]], [1, 0, G[1]]] : eye < 1 ? [[-1, -1, G[1]], [0, -1, G[1]], [1, -1, G[1]], [0, 0, EY[EY.length - 1]], [1, 0, INK]] : [[0, -1, EY[EY.length - 1]], [0, 0, EY[EY.length - 1]], [1, -1, eye > 1 ? EY[EY.length - 1] : INK], [1, 0, INK], ...(eye > 1 ? [[0, 1, EY[EY.length - 2]], [1, 1, EY[EY.length - 2]], [-1, 0, EY[EY.length - 2]]] : [])]).map((q) => [q[0] + dx, q[1], q[2]]);
    c.dot(b, [ex - gap, ey, z], one(0), 30, [1]); c.dot(b, [ex + gap, ey, z], one(0), 30, [1]);
    const mo = p.mo || 0, M = []; for (let x = -1 - (mo > 0.5 ? 1 : 0); x <= 1 + (mo > 0.5 ? 1 : 0); x++) for (let y = 0; y <= Math.round(mo * 2.4); y++) if (!(mo > 0.7 && y === Math.round(mo * 2.4) && Math.abs(x) > 1)) M.push([x, y, G[y && mo > 0.4 ? 0 : 1]]); if (!p.nomouth) c.dot(b, [ex + 0.4, ey + 3, z], M, 30, [1]); }
  // the beads on it, and what flies off it
  for (const [i, [x, u, r, l = 0]] of (p.bd || []).entries()) c.body({ f: l ? join(0.6, ball([0, 0, 0], r), bar([0, 0, 0], [0, -l, 0], r * 0.7, 0.4)) : ball([0, 0, 0], r), at: [X + x, -u, 8], mid: [0, -l / 2, 0], r: r + l / 2 + 1, R: G, id: 5 + i, tone: gel() });
  const { box: q } = c.bake(); return { lies: p.lies, body: p.body || q, keep: (v) => v === EY[EY.length - 1] || v === G[7] };
};
const roof = (o = {}) => ({ L: 13, ...o }), hop = (t) => { const k = S(t * TAU), g = Math.cos(t * TAU); return { h: 11 + k * 2, w: 11 - k * 1.4, fx: g * 5, tp: [-4 - g * 2.6, 2.6] }; };
const TABLE = {
  // on the vault (these are its clips while `suf` is H)
  idleH: { loop: true, keys: [0, 1, 2, 3].map((i) => [[16, 8, 10, 8][i], roof({ L: 13 + [0, 0.7, 1.4, 0.7][i], sw: [0, 0.4, 0, -0.4][i], eye: i === 3 ? 0.5 : 1, bd: i === 2 ? [[0, -2.6, 1.1, 2]] : [] })]) },
  walkH: { loop: true, speed: 0.55, sfx: {}, keys: [0, 1, 2, 3].map((i) => [7, roof({ L: 13.4 + (i & 1), sw: [1.6, 0.4, -1.4, 0.2][i], rt: 1 + [0.24, 0.1, 0, 0.1][i] })]) },
  // a bead gathers under its chin: it is let go
  bead: { tell: [0, 'glint', 22, [0, 8, 6, 6]], sfx: { 0: 'squelch' }, ev: { 3: 'drop' }, pt: { 3: [0, 8] }, keys: [[7, roof({ L: 16, r: 6.2, eye: 0.5, bd: [[0, -3, 1.4, 2]] })], [7, roof({ L: 18, r: 6, sw: -0.6, eye: 0.5, bd: [[-0.6, -6, 2, 3]] })], [8, roof({ L: 19, r: 5.8, sw: 0.6, mo: 0.6, eye: 1, bd: [[0.6, -8.4, 2.6, 4]] })], [5, roof({ L: 14, r: 6.4, eye: 2 })], [6, roof({ L: 12.6 })]] },
  // all of it draws out over him on a thinning string, its eyes wide; and lets go
  swell: { tell: [0, 'heavy', 0, [0, 14, 10, 10]], sfx: { 0: 'squelch', 2: 'creak' }, keys: [[7, roof({ L: 19, r: 7, eye: 1, rt: 0.9 })], [6, roof({ L: 24, r: 7.2, sw: -1.4, eye: 2, mo: 0.5, rt: 0.8 })], [6, roof({ L: 28, r: 7.4, sw: 1.4, eye: 2, mo: 0.8, rt: 0.7 })], [7, roof({ L: 31, r: 7.4, sw: -0.6, eye: 2, mo: 1, rt: 0.6 })]] },
  // new: it spreads along the vault, three beads swelling under it, a stride apart; and all three come down together
  rain: { tell: [1, 'heavy', 34, [0, -2, 12, 10]], sfx: { 0: 'squelch', 2: 'squelch' }, ev: { 5: 'rain' }, pt: { 5: [0, 4] }, keys: [[6, roof({ L: 11, rt: 1.3, r: 6 })], ...[0, 1, 2, 3].map((i) => [9, { L: 10.4 + (i & 1) * 0.6, rt: 1.9 + i * 0.16, r: 6 + (i & 1) * 0.3, sw: (i & 1) * 1.2 - 0.6, eye: 2, mo: 0.3 + i * 0.2, bd: [-1, 0, 1].map((s) => [s * (15 + i), s ? 9 - i * 1.6 : 1 - i * 1.4, 1.5 + i * 0.5, 3 + i * 0.6]) }]), [5, { L: 9, rt: 1.8, r: 5.6, eye: 0 }], [8, roof({ L: 13.6, eye: 0.5 })]] },
  guardH: { sfx: { 0: 'squelch' }, keys: [[4, roof({ L: 9, r: 5.6, eye: 0.5 })], ...[0, 1].map((i) => [15, { L: 6, flat: 1, dull: 1, eye: i ? 0 : 0.5, nomouth: 1 }]), [4, roof({ L: 10, r: 6 })]] },
  joltH: { sfx: { 0: 'knock' }, keys: [[4, { L: 6, flat: 1, dull: 1, x: -2, eye: 0, nomouth: 1, bd: [[8, 2, 1.2], [-7, 0, 1]] }], [5, { L: 6, flat: 1, dull: 1, x: -1, eye: 0, nomouth: 1 }], [3, roof({ L: 10, r: 6 })]] },
  hurtH: { sfx: { 0: 'squelch' }, keys: [[4, roof({ L: 19, r: 6.2, sw: -6, eye: 0, mo: 1, bd: [[8, 2, 1.3], [5, -6, 1]] })], [7, roof({ L: 15, sw: 2.6, eye: 0.5, mo: 0.4 })]] },
  // coming down, and what comes of it
  drop: { loop: true, hit: { 0: [-8, -18, 16, 20], 1: [-8, -18, 16, 20] }, keys: [0, 1].map((i) => [4, { tail: [i ? 1.6 : -1.2, 15 - i], eye: 2, mo: 1, bd: [[i ? -3 : 2, 30, 1.2], [i ? 2 : -1, 34 + i, 0.8]] }]) },
  splat: { sfx: { 0: 'squelch' }, keys: [[4, { lies: 1, h: 5, w: 18, eye: 0, nomouth: 1, bd: [[-19, 7, 1.4], [20, 9, 1.4], [12, 14, 1.1]] }], [8, { lies: 1, h: 6, w: 16, eye: 0, nomouth: 1 }], [10, { h: 7.6, w: 14, tp: [3, 1], eye: 0, mo: 0.3 }], [8, { h: 9, w: 12.6, tp: [-3, 2], eye: 0.5 }], [6, { h: 13.4, w: 9.6, tp: [-2, 3], eye: 1 }]] },
  // on the floor
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [[12, 8, 12, 8][i], { h: 12 + [0, -0.6, -1.2, -0.6][i], w: 11 + [0, 0.4, 0.8, 0.4][i], tp: [-4 - i % 2, 2.4], eye: i === 3 ? 0.5 : 1 }]) },
  walk: { loop: true, speed: 0.6, sfx: { 2: 'squelch' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [6, hop(i / 6)]) },
  gather: { tell: [1, 'glint', 0, [2, -18, 8, 8]], sfx: { 0: 'squelch' }, keys: [[6, { h: 9, w: 12.6, tp: [-5, 2] }], [9, { h: 7, w: 14, x: -1, tp: [-6, 1.6], eye: 2 }], [9, { h: 6.2, w: 14.8, x: -2, tp: [-7, 1.4], eye: 2, mo: 0.4 }]] },
  leap: { loop: true, hit: { 0: [-9, -20, 18, 20] }, keys: [[40, { up: 1, h: 15, w: 8, tp: [-5, -3], eye: 2, mo: 0.8, bd: [[-8, 2, 1.1]] }]] },
  fall: { loop: true, hit: { 0: [-9, -20, 18, 20] }, keys: [[40, { up: 1, h: 13, w: 8.6, tp: [-4, 5], eye: 2, mo: 1 }]] },
  stuck: { sfx: { 0: 'squelch' }, keys: [[4, { lies: 1, h: 6, w: 16, eye: 0, nomouth: 1, bd: [[-17, 6, 1.2], [18, 7, 1.2]] }], [12, { h: 8, w: 13.6, tp: [3, 1.4], eye: 0, mo: 0.3 }], [12, { h: 10, w: 12, tp: [-3, 2], eye: 0.5 }]] },
  jump: { keys: [[5, { h: 8, w: 13, tp: [-5, 2] }], [7, { up: 1, h: 15, w: 8, tp: [-5, -3] }], [7, { up: 1, h: 13, w: 8.6, tp: [-4, 5] }]] },
  land: { sfx: { 0: 'squelch' }, keys: [[4, { h: 7, w: 14, tp: [3, 1.4], eye: 0.5 }], [5, { h: 10.6, w: 11.6 }]] },
  guard: { sfx: { 0: 'squelch' }, keys: [[4, { h: 9, w: 12, tp: [-3, 1.4], eye: 0.5 }], ...[0, 1].map((i) => [15, { h: 8.6 - i * 0.3, w: 11, tp: [0, 0.4], dull: 1, eye: i ? 0 : 0.5, nomouth: 1 }]), [4, { h: 10, w: 11.6 }]] },
  jolt: { sfx: { 0: 'knock' }, keys: [[4, { x: -4, h: 9.4, w: 10.4, tp: [-3, 0.6], dull: 1, eye: 0, nomouth: 1, bd: [[10, 12, 1.2]] }], [5, { x: -3, h: 8.6, w: 11, tp: [0, 0.4], dull: 1, eye: 0, nomouth: 1 }], [3, { h: 10.6, w: 11.4 }]] },
  hurt: { sfx: { 0: 'squelch' }, keys: [[4, { x: -3, h: 14, w: 10, fx: -4, tp: [-8, 1], eye: 0, mo: 1, bd: [[9, 13, 1.3], [12, 7, 1]] }], [7, { x: -1, h: 9.6, w: 12.4, tp: [4, 1.8], eye: 0.5, mo: 0.4 }]] },
  // it lets go of itself: a drop with nothing holding it, a long low splash, and two eyes shut in a puddle
  death: { sfx: { 0: 'squelch', 3: 'squelch' }, keys: [[5, { h: 15, w: 9, fx: -3, tp: [-7, 2], eye: 0, mo: 1, bd: [[10, 14, 1.3]] }], [5, { h: 16, w: 8.4, tp: [-3, 5], eye: 0, mo: 0.8 }], [5, { h: 12, w: 10, tp: [3, 3], eye: 0, mo: 0.6 }], [5, { lies: 1, h: 4.6, w: 19, eye: 0, nomouth: 1, bd: [[-19, 8, 1.5], [20, 10, 1.4], [6, 13, 1.1]] }], [7, { lies: 1, h: 4, w: 20, eye: 0, nomouth: 1, bd: [[-24, 1, 1.2], [25, 1, 1.3]] }], [40, { lies: 1, h: 3.4, w: 21, eye: 0, nomouth: 1, bd: [[-25, 0.8, 1.1], [26, 0.8, 1.2]] }]] },
};
const at0 = (n, i, N) => { const s = stage({ w: 12, h: 14, n: N }, { name: n, j: i }), o = s.P([0, -40]).map(Math.round); return [s, clay(s), o]; };
const done = (s, o) => { const L = s.frame.img; L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
const bead = (i) => { const [s, c, o] = at0('bead', i, 2); c.body({ f: join(0.8, ball([0, 0, 0], 2.9), bar([0, 0, 0], [i ? 0.6 : -0.6, -6.4, 0], 2, 0.4)), at: [0, -40, 0], mid: [0, -2, 0], r: 8, R: G, id: 1, tone: gel() }); c.bake(); return done(s, o); };
const plash = (i) => { const [s, c, o] = at0('plash', i, 4); const k = [5, 8, 9, 8][i], u = [3, 5, 4, 1][i]; if (i < 3) c.body({ f: egg([0, 1, 0], [k, 1.4, 3]), at: [0, -40, 0], mid: [0, 0, 0], r: 11, R: G, id: 1, tone: gel() }); for (const [q, m] of [[-1, 1], [-0.4, 1.5], [0.45, 1.3], [1, 0.9]]) c.body({ f: ball([0, 0, 0], [1.4, 1.3, 1.1, 0.9][i]), at: [q * k, -40 - u * m, 4], mid: [0, 0, 0], r: 3, R: G, id: 2 + q * 10, tone: gel() }); c.bake(); return done(s, o); };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { bead: [0, 1].map(bead), plash: [0, 1, 2, 3].map(plash) } });
void [TAU, STUFF, frame3];
