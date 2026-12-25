// The Vault Drip, remade: a gob of the cellar's green gel that lives on the ceiling. It hangs from three roots with its face at the bottom of it, two
// sleepy pale eyes and a slack mouth, and the lamplight comes through it. Let go, it is a drop with a tail; on the floor, a dollop with its tip fallen over.
import { INK, stage, clay, egg, ball, bar, rope, join, STUFF, PAL, bakeTable, casts, S, TAU, lerp, clamp, frame3 } from '../small/_small.mjs';
const { FOES_BEASTS: F } = PAL, G = F.slime, EY = F.eye || F.quill, V = -14;   // V: where the vault is above its feet when it hangs
export const K = { w: 9, h: 14, back: -90, canvas: { w: 130, h: 150, ox: 65 }, low: 40 };
// lit gel, as the cellar slime's: dark down its far side, the lamp on the near, a hooked glint on the shoulder (g: its middle and its spread), and
// low down on the lit side the light that has come through it
const gel = (dull, g) => ({ x, y, nx, ny, nz, v }) => { if (dull) return { c: G[clamp((v > 0.74 ? 4 : v > 0.42 ? 3 : 2) - (Math.abs(S(x * 0.7 + y * 0.5)) < 0.2 ? 1 : 0), 1, 5)] };
  if (g) { const d = Math.hypot((x - g[0]) / g[2], (y - g[1]) / g[3]), a = Math.atan2(y - g[1], x - g[0]) * 57.3; if (d > 0.52 && d < 0.8 && a > -172 && a < -96) return { c: G[a > -150 ? 7 : 6] }; }
  const k = nx * 0.72 - ny * 0.42 + nz * 0.4; if (nx > 0.5 && ny < -0.35) return { c: G[6] }; if (ny > 0.55 && nx < 0.5) return { c: G[2] }; return { c: G[k > 0.62 ? 5 : k > 0.3 ? 4 : k > -0.2 ? 3 : 2] }; };
const Z = 1.22;
// hanging: L how far its bottom is under the vault; sw swung aside; rt how wide its roots run; r the drop's size; bd [[x, up from its feet, r] ...] beads on it; flat: drawn up against the stone
// standing: h, w; tp [x, up] where its tip has fallen; fx how far its front has run ahead; up off the floor; tail: falling, a drop
// eye 1 open 0.5 half 0 shut 2 wide; mo mouth 0..1
export const paint = (st, f, p) => {
  st.frame.oy = 98; const c = clay(st), X = p.x || 0, eye = p.eye ?? 1; let E = null;
  if (p.L !== undefined) {
    const L = p.L * (p.flat ? 1.1 : Z), r = (p.r ?? 6.8) * Z, sw = (p.sw || 0) * Z, rt = p.rt ?? 1, by = V + L - r, B = [X + sw, by, 0], ceil = (g) => (x, y, z) => Math.max(g(x, y, z), V + 0.2 - y), nk = clamp(5.4 - (L - 14) * 0.2, 1.7, 5.4);
    const wide = 15 * rt, roots = [[-0.78, 2.4, 2.2], [-0.52, 5.6, 2.3], [-0.2, 3.2, 2.6], [0.34, 3.6, 2.4], [0.6, 5, 2], [0.84, 2.6, 1.8]].map(([u, d, q]) => egg([X + u * wide, V + 0.2, 0], [q * 1.2, d, 4]));   // lobes of it, none like the next
    const body = p.flat ? join(1.6, egg([X, V, 0], [16, 5.4, 8]), egg([X - 8, V + 1, 1], [5, 5.6, 6]), egg([X + 1, V + 1.4, 1], [6.4, 6.4, 7]), egg([X + 9.4, V + 1, 1], [4.4, 4.8, 6])) : join(1.8, egg([X, V - 0.4, 0], [wide, 2.2, 6]), egg([X, V, 0], [6.6, 3.8, 6]), rope([[X, V, 0], [X + sw * 0.35, lerp(V, by, 0.5), 0], [X + sw * 0.86, by - r * 0.6, 0]], [nk + 1.8, nk, nk]), egg(B, [r * 1.06, r, r]));
    c.body({ f: ceil(join(0.7, body, ...roots)), at: [0, 0, 0], mid: [X + sw / 2, V + L / 2, 0], r: Math.max(L / 2, wide) + 5 + Math.abs(sw), R: G, id: 1, tone: gel(p.dull, p.flat ? null : [B[0], B[1], r, r]) });
    E = p.flat ? [X + 2, V + 2.4, 7.4, 3.4] : [B[0] + 1.6, B[1] + 0.6, r - 0.6, r * 0.42];
  } else {
    const h = (p.h ?? 12) * (p.lies ? 1 : Z + 0.04), w = (p.w ?? 11) * (p.lies ? 1.1 : Z - 0.08), fx = (p.fx || 0) * Z, up = p.up || 0, tp = p.tp || [-4, 2.4], floor = (g) => (up ? g : (x, y, z) => Math.max(g(x, y, z), y - 0.4));
    const body = p.tail ? join(1.6, egg([X, -up - 7.8, 0], [7.8, 8, 7.4]), rope([[X, -up - 13, 0], [X + (p.tail[0] || 0) * 0.4, -up - 20, 0], [X + (p.tail[0] || 0), -up - 14 - p.tail[1], 0]], [5.4, 2.8, 0.7]))
      : join(1.1, egg([X + fx * 0.25, -up - h * 0.36, 0], [w * 0.92 + Math.abs(fx) * 0.4, h * 0.44, w * 0.74]), egg([X - fx * 0.1, -up - h * 0.56, 0], [w * 0.74, h * 0.44, w * 0.62]), ...(p.lies ? [] : [rope([[X - fx * 0.2, -up - h * 0.84, 0], [X + tp[0] * 0.35 - fx * 0.2, -up - h * 0.98 - tp[1] * 0.8, 0], [X + tp[0] * 0.9 - fx * 0.2, -up - h * 0.98 - tp[1], 0], [X + tp[0] * 1.2 - fx * 0.2, -up - h * 0.94 - tp[1] * 0.3, 0]], [3.6, 2.3, 1.6, 0.9])]), ...(up ? [] : [[-1, 1.9], [-0.4, 2.2], [0.44, 2.4], [1.04, 1.8]].map(([u, q]) => egg([X + fx * 0.3 + u * (w * 0.92 + Math.abs(fx) * 0.4), -0.9, 3], [q * 1.3, q * 0.8, q]))));
    c.body({ f: floor(body), at: [0, 0, 0], mid: [X, -up - h * 0.5, 0], r: Math.max(h, w) + 9, R: G, id: 1, tone: gel(p.dull, p.lies ? null : p.tail ? [X, -up - 7, 7.6, 8] : [X - fx * 0.1, -up - h * 0.52, w * 0.86, h * 0.56]) });
    E = p.tail ? [X + 2, -up - 7.4, 6.8, 3.6] : p.lies ? [X + w * 0.3, -h * 0.42 - 0.8, w * 0.42, 3.4] : [X + fx * 0.3 + w * 0.26, -up - h * 0.52, w * 0.5, 3.6];
  }
  // the face
  if (E) { const [ex, ey, z, gap] = E, b = { P: (q) => q }, EL = EY[3], DK = G[0], one = (dx) => (p.dull ? (eye <= 0 ? [[-1, 0, DK], [0, 0, DK], [1, 0, DK]] : [[-1, 0, DK], [0, 0, EL], [1, 0, DK]]) : eye <= 0 ? [[-1, -1, DK], [0, 0, DK], [1, 0, DK], [2, -1, DK]] : eye < 1 ? [[-1, -1, DK], [0, -1, DK], [1, -1, DK], [2, -1, DK], [0, 0, EL], [1, 0, DK]] : eye > 1 ? [[-1, -2, DK], [0, -2, DK], [1, -2, DK], [2, -1, DK], [-2, -1, DK], [-1, -1, EL], [0, -1, EL], [1, -1, EL], [-2, 0, EY[2]], [-1, 0, EL], [0, 0, DK], [1, 0, DK], [-1, 1, EY[2]], [0, 1, DK], [1, 1, DK], [2, 0, G[1]], [0, 2, G[1]]] : [[-1, -1, DK], [0, -1, DK], [1, -1, DK], [2, -1, DK], [-1, 0, EL], [0, 0, EL], [1, 0, DK], [0, 1, EL], [1, 1, DK]]).map((q) => [q[0] + dx, q[1], q[2]]);
    c.dot(b, [ex - gap, ey, z], one(0), 30, [1]); c.dot(b, [ex + gap, ey, z], one(0), 30, [1]);
    const mo = (p.mo || 0) * 1.2, M = []; for (let x = -1 - (mo > 0.5 ? 1 : 0); x <= 1 + (mo > 0.5 ? 1 : 0); x++) for (let y = 0; y <= Math.round(mo * 2.4); y++) if (!(mo > 0.7 && y === Math.round(mo * 2.4) && Math.abs(x) > 1)) M.push([x, y, G[y && mo > 0.4 ? 0 : 1]]); if (!p.nomouth) c.dot(b, [ex + 0.4, ey + 4, z], M, 30, [1]); }
  // the beads on it, and what flies off it
  for (const [i, [x, u, r, l = 0]] of (p.bd || []).entries()) c.body({ f: l ? join(0.6, ball([0, 0, 0], r), bar([0, 0, 0], [0, -l, 0], r * 0.7, 0.4)) : ball([0, 0, 0], r), at: [X + x, -u, 8], mid: [0, -l / 2, 0], r: r + l / 2 + 1, R: G, id: 5 + i, tone: gel() });
  const { img, x0, y0, box: q0 } = c.bake(), b0 = img.bounds(), wd = p.L !== undefined ? Math.min(b0.w, 26 + Math.abs(p.sw || 0)) : 0, q = p.L !== undefined ? [Math.round(X + (p.sw || 0) * 0.6 - wd / 2), y0 + b0.y - st.frame.oy, Math.round(wd), b0.h - 1] : q0; void x0; return { lies: p.lies, body: p.body || q, keep: (v) => v === EY[EY.length - 1] || v === G[7] };
};
const roof = (o = {}) => ({ L: 13, ...o }), hop = (t) => { const k = S(t * TAU), g = Math.cos(t * TAU); return { h: 11 + k * 2, w: 11 - k * 1.4, fx: g * 5, tp: [-4 - g * 2.6, 2.6] }; };
const TABLE = {
  // on the vault (these are its clips while `suf` is H)
  idleH: { loop: true, keys: [0, 1, 2, 3].map((i) => [[16, 8, 10, 8][i], roof({ L: 13 + [0, 0.7, 1.4, 0.7][i], sw: [0, 0.4, 0, -0.4][i], eye: i === 3 ? 0.5 : 1, bd: i === 2 ? [[0, -4.6, 1.2, 2.4]] : [] })]) },
  walkH: { loop: true, speed: 0.55, sfx: {}, keys: [0, 1, 2, 3].map((i) => [7, roof({ L: 13.4 + (i & 1), sw: [1.6, 0.4, -1.4, 0.2][i], rt: 1 + [0.24, 0.1, 0, 0.1][i] })]) },
  // a bead gathers under its chin: it is let go
  beadH: { tell: [0, 'glint', 22, [0, 14, 6, 6]], sfx: { 0: 'squelch' }, ev: { 3: 'drop' }, pt: { 3: [0, 8] }, keys: [[7, roof({ L: 16, r: 6.2, eye: 0.5, bd: [[0, -7.4, 1.6, 3]] })], [7, roof({ L: 18, r: 6, sw: -0.6, eye: 0.5, bd: [[-0.6, -11.4, 2.2, 4]] })], [8, roof({ L: 19, r: 5.8, sw: 0.6, mo: 0.6, eye: 1, bd: [[0.6, -15, 2.8, 5]] })], [5, roof({ L: 14, r: 6.4, eye: 2 })], [6, roof({ L: 12.6 })]] },
  // all of it draws out over him on a thinning string, its eyes wide; and lets go
  swellH: { tell: [0, 'heavy', 0, [0, 22, 10, 10]], sfx: { 0: 'squelch', 2: 'creak' }, keys: [[7, roof({ L: 19, r: 7, eye: 1, rt: 0.9 })], [6, roof({ L: 24, r: 7.2, sw: -1.4, eye: 2, mo: 0.5, rt: 0.8 })], [6, roof({ L: 28, r: 7.4, sw: 1.4, eye: 2, mo: 0.8, rt: 0.7 })], [7, roof({ L: 31, r: 7.4, sw: -0.6, eye: 2, mo: 1, rt: 0.6 })]] },
  // new: it spreads along the vault, three beads swelling under it, a stride apart; and all three come down together
  rainH: { tell: [1, 'heavy', 34, [0, -2, 12, 10]], sfx: { 0: 'squelch', 2: 'squelch' }, ev: { 5: 'rain' }, pt: { 5: [0, -2] }, keys: [[6, roof({ L: 11, rt: 1.3, r: 6 })], ...[0, 1, 2, 3].map((i) => [9, { L: 9.4 + (i & 1) * 0.6 - i * 0.4, rt: [1.7, 2.2, 2.6, 2.7][i], r: 6 + (i & 1) * 0.3, sw: (i & 1) * 1.2 - 0.6, eye: 2, mo: 0.3 + i * 0.2, bd: [-1, 0, 1].map((s) => [s * [23, 30, 35, 36][i], s ? 10 - i * 2.6 : 0.6 - i * 0.6, 1.7 + i * 0.5, [3, 4, 5.4, 7][i]]) }]), [5, { L: 8, rt: 2.5, r: 5.6, eye: 0 }], [5, { L: 10, rt: 1.8, r: 5.8, eye: 0 }], [8, roof({ L: 13.6, eye: 0.5 })]] },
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
// what stays on the vault when it has let go: the skin of it, its neck torn through, drawing up
const skin = (i) => { const [s, c, o] = at0('skin', i, 3, 30, 20), n = [11, 6, 2.6][i], w = [12, 13, 11][i]; c.body({ f: ((g) => (x, y, z) => Math.max(g(x, y, z), 0.2 - y))(join(0.9, egg([0, -0.4, 0], [w, 2.2, 6]), rope([[0, 0, 0], [i ? -0.6 : 0.8, n, 0]], [3.4, 0.9]), ...[[-0.7, 2.6, 2.2], [-0.4, 4.4 - i, 2.3], [0.44, 4 - i, 2.2], [0.8, 2.4, 1.8]].map(([u, d, q]) => egg([u * w, 0.2, 0], [q * 1.2, d, 4])))), at: [0, -40, 0], mid: [0, 4, 0], r: 16, R: G, id: 1, tone: gel() }); c.bake(); return done(s, o); };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { skin: [0, 1, 2].map(skin), bead: [0, 1].map(bead), plash: [0, 1, 2, 3].map(plash) } });
void [TAU, STUFF, frame3];
