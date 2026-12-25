// The Bloat, remade: a porcupine fish that has got the way of the air. Let alone it is a plump little thing, big-eyed, two small fins going; put out, it is all ball and spines.
// b how full it is 0..1; sp how far its spines stand 0..1; the eyes go small as the rest of it grows.
import { stage, egg, bar, rope, ball, join, slab, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3 } from '../small/_small.mjs';
const C0 = Math.cos, { FOES_ELEMENTS: FE, HERO } = PAL, CB = FE.scaleB, BL = FE.belly, FN = FE.fin, SP = FE.barn, SH = FE.shell, K0 = INK, SM = HERO.smear;
export const K = { w: 6, h: 14, back: -60, low: 50 };
const RM = [CB, BL, FN, SP, SH], W0 = SP[SP.length - 1], DISC = []; for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const d = Math.hypot(x, y); if (d <= 3.2) DISC.push([x, y, d > 2.6 ? SH[1] : (x === 1 || x === 0) && (y === 0 || y === -1) ? K0 : W0]); }
// where its spines sit: round the ball in rings, a turn between each
const PINS = []; for (const a of [28, 56, 84, 112, 140, 168, 196, 224, 252, 280, 308, 334]) { const u = a / 57.3; PINS.push([C0(u), -S(u), 0.12]); } for (const [a, z] of [[70, 0.72], [130, 0.68], [190, 0.72], [250, 0.7], [310, 0.72], [160, 0.9]]) { const u = a / 57.3, k = Math.sqrt(1 - z * z); PINS.push([C0(u) * k, -S(u) * k, z]); }
// at rest there are eight of them to be seen, laid back
const LAID = [52, 76, 100, 124, 148, 246, 282].map((a) => [Math.cos(a / 57.3), -Math.sin(a / 57.3), 0.1]);
// p: h its middle over the floor; pt nose down over 0; roll; b; sp; ey 0 shut 1 2 wide; mo mouth 0..1; f the fins' phase; tl the tail's sway; dent; lies
export const paint = (st, f, p) => {
  const c = clay(st), b = p.b || 0, rx = lerp(8, 13.6, b), ry = lerp(7.2, 13, b) * (p.sq || 1), rz = lerp(6.8, 13, b), T = frame3([p.x || 0, -(p.h ?? 11), 0], [p.yw ?? 26, p.pt || 0, p.roll || 0]), sp = p.sp ?? 0.12, dull = p.lies && !p.live;
  const body = join(2.4 - b, egg([0, 0, 0], [rx, ry, rz]), egg([rx * 0.56, 0.8, 0], [lerp(5, 6, b), lerp(5, 7, b), lerp(5, 7, b)]));
  // the tail: a stalk and a fan of it
  if (!p.tuck) { const w = (p.tl ?? 0), q = T.on([w * 26, 0, 0], [-rx + 0.8, 0, 0]); c.body({ f: bar([1, 0, 0], [-3.4, 0, 0], lerp(2.6, 3, b), 1.5), at: q.at, M: q.M, mid: [-1, 0, 0], r: 6, R: CB, d: -1, lo: 0, cap: 3, id: 1, ramps: RM });
    const P = [[-2.6, -1.2], [-6, -4.6], [-9.4, -5], [-8, -1.8], [-8.6, 0.4], [-8, 2.2], [-9, 5.2], [-5.6, 4.4], [-2.6, 1.4]]; c.body({ f: slab(P, 0.7, 0.3), at: q.at, M: q.M, mid: [-6, 0, 0], r: 6.6, R: FN, d: 1, lo: 1, cap: 4, id: 2, ramps: RM, tone: ({ x, y }) => (Math.abs(((y / (-x - 1)) * 6 + 60) % 2.4 - 1.2) < 0.4 ? -1 : x < -7.4 ? 1 : 0) }); }
  // fins above and below, far back
  if (!p.tuck) for (const s of [-1, 1]) { const q = T.p([-rx * 0.62, s * ry * 0.76, 0]), P = [[0, 0], [-1.8, s * 4.4], [-5, s * 5], [-5.4, s * 2.4], [-4, 0]]; c.body({ f: slab(P, 0.7, 0.3), at: q, M: T.M, mid: [-2.6, s * 2.4, 0], r: 4.6, R: FN, d: s < 0 ? 1 : 0, lo: 1, cap: 4, id: 3 + s, ramps: RM }); }
  const hide = c.body({ f: body, at: T.at, M: T.M, mid: [rx * 0.2, 0, 0], r: Math.max(rx, ry, rz) + 4, R: CB, d: 0, lo: 2, th: b > 0.5 ? [0.04, 0.1, 0.24, 0.5, 0.86] : STUFF.wet, id: 6, ramps: RM, tone: ({ x, y, z }) => {
    const u = x / rx, v = y / ry; if (v > 0.36 + S(u * 5) * 0.05) return { R: BL, d: v > 0.62 ? 0 : 1 };   // pale below
    const w = Math.abs(((u * 2.1 + S(v * 3) * 0.12 + 10.36) % 1) - 0.5); return u < 0.42 && v < 0.12 - Math.abs(u) * 0.2 && w < 0.15 ? { R: SH, d: 0 } : v < 0.36 && v > 0.27 ? -1 : 0; void z; } });
  // the beak: two plates of one tooth each, and the lip round it
  const mo = p.mo || 0; { const nx = rx * 0.56 + lerp(4.6, 6.1, b), q = T.p([nx, 1, 0]); c.body({ f: egg([0, 0, 0], [1.6, 1.6 + mo * 1.6, 2]), at: q, M: T.M, mid: [0, 0, 0], r: 4.6, R: FN, d: 0, lo: 1, cap: 3, id: 8, ramps: RM }); c.dot(hide, [nx + 1.4, 1, 0.6], mo > 0.3 ? [[0, 0, K0], [-1, 0, K0], [0, -1, SP[5] || SP[4]], [0, 1, SP[4]], [-1, 1, K0]] : [[0, 0, K0], [-1, 0, K0], [0, -1, SP[4]]], 6, [8, 6]); }
  // the eyes: a ring, and a wet black round in it, and it starts out of its head when it is full
  for (const s of b > 0.4 ? [1] : [-1, 1]) { const q = T.p([rx * 0.5 + 1.2, -ry * 0.36, s * rz * 0.72]); const er = lerp(2.7, 4, clamp(b)); c.body({ f: ball([0, 0, 0], er), at: q, M: T.M, mid: [0, 0, 0], r: er + 0.6, R: CB, d: -1, lo: 2, cap: 3, th: STUFF.wet, id: 10 + s, ramps: RM });
    if (s > 0) { const e = p.ey ?? 1, W = SP[SP.length - 1]; c.dot(hide, [rx * 0.5 + 1.6, -ry * 0.36, rz * 0.72 + er - 0.2], b > 0.5 && e ? DISC : e === 0 ? [[-2, 0, SH[1]], [-1, 0, SH[1]], [0, 0, SH[1]], [1, 0, SH[1]]] : [[-2, -1, W], [-2, 0, W], [-1, 1, W], [0, 1, W], [1, -1, W], [-1, -1, e > 1 ? W : K0], [0, -1, e > 1 ? W : K0], [-1, -2, W], [0, -2, W], [-1, 0, K0], [0, 0, K0], [1, 0, W], ...(e > 1 ? [] : [[-1, -1, SM[4] || W]])], 7, [11, 6]); } }
  // one small fin a side, going like a wing
  { const a = S((p.f || 0) * 1.0) * 40 + (p.fa || 0), q = T.p([-rx * 0.06, ry * 0.12, rz * 0.94]), G = T.on([0, a, 0]); const P = [[0.8, -1.2], [-2.6, -3.4], [-6, -3.2], [-6.8, -0.6], [-5.6, 1.8], [-2, 1.8]]; c.body({ f: slab(P, 0.7, 0.3), at: q, M: G.M, mid: [-3, -0.6, 0], r: 4.6, R: FN, d: 1, lo: 1, cap: 5, id: 14, ramps: RM, tone: ({ x, y }) => (Math.abs(((y + 20) % 2) - 1) < 0.36 && x < -1.4 ? -1 : 0) }); }
  // the spines
  if (sp < 0.3 && !p.lies) for (const [i, n] of LAID.entries()) { const q = [n[0] * rx, n[1] * ry, n[2] * rz], l = [n[0] * 1.6 - 2, n[1] * 3, 0]; c.body({ f: bar([0, 0, 0], l, 1.05, 0.45), at: T.p(q), M: T.M, mid: l.map((v) => v / 2), r: 4, R: SP, d: 1, lo: 3, th: STUFF.bone, id: 60 + i, ramps: RM, ghost: true, ao: 0 }); }
  else if (sp >= 0.3) for (const [i, n] of PINS.entries()) { const q = [n[0] * rx, n[1] * ry, n[2] * rz], w = T.p(q), d0 = T.p([0, 0, 0]), dz = w[2] - d0[2]; if (dz < -rz * 0.5 || (n[0] > 0.8 && Math.abs(n[1]) < 0.42) || (n[0] > 0.1 && n[1] < 0.2 && n[1] > -0.8 && n[2] > 0.35)) continue; const L9 = lerp(1.2, 5.4, sp) * (n[0] < -0.8 ? 0.6 : 1), k = 1 - sp, lay = [n[0] * sp - 0.7 * k, n[1] * (0.4 + sp), n[2] * (0.4 + sp)], m = Math.hypot(...lay) || 1;
    c.body({ f: bar([0, 0, 0], lay.map((v) => (v / m) * L9), 1.05, 0.34), at: w, M: T.M, mid: lay.map((v) => (v / m) * L9 * 0.5), r: L9 * 0.5 + 1.4, R: SP, d: 2, lo: 3, th: STUFF.bone, id: 30 + i, ramps: RM, ghost: true, ao: 0 }); }
  void rope; void clamp;
  const { box: q } = c.bake(); return { after: p.lines && ((L) => { const ox = Math.round(st.frame.ox), oy = Math.round(st.frame.oy); for (const [x, u, n] of p.lines) for (let i = 0; i < n; i++) if (oy - u < oy && !L.a(ox + x + i, oy - u)) L.px(ox + x + i, oy - u, SM[i > n * 0.6 ? 3 : i > n * 0.3 ? 2 : 1]); }), lies: p.lies, body: p.body || [Math.round((p.x || 0) - rx - 0.5), Math.max(q[1], Math.round(-(p.h ?? 11) - ry - 1)), Math.round(rx * 2 + 5), Math.round(ry * 2 + 2)], keep: (k) => k === K0 || k === SP[SP.length - 1] }; void dull;
};
const swim = (i, n, o = {}) => ({ h: 11 + S((i / n) * TAU) * 0.8, f: (i / n) * TAU * 2, tl: S((i / n) * TAU) * 0.8, pt: S((i / n) * TAU + 1) * 3, ...o });
const FULL = (o = {}) => ({ b: 1, sp: 1, h: 16, ey: 2, fa: -20, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [7, swim(i, 4)]) }, walk: { loop: true, keys: [0, 1, 2, 3].map((i) => [5, swim(i, 4, { pt: 6 + S(i) * 2 })]) },
  // a gulp; and another; and it is as round as it will go, and shivers
  inflate: { tell: [2, 'glint', 30, [0, -32, 0, 0]], sfx: { 0: 'hiss', 2: 'creak' }, keys: [[5, { h: 11, pt: -12, mo: 1, f: 1, sp: 0.1 }], [5, { h: 12, b: 0.3, sp: 0.4, pt: -8, mo: 1, f: 2 }], [5, { h: 13.6, b: 0.6, sp: 0.7, pt: -4, mo: 0.6, f: 3 }], ...[0, 1, 2, 3].map((i) => [6, FULL({ b: 0.92 + (i & 1) * 0.08, h: 15.6 + (i & 1) * 0.4, f: i * 1.6, x: i & 1 ? 0.6 : -0.6 })])] },
  burst: { sfx: { 0: 'shot' }, ev: { 0: 'spines' }, pt: { 0: [0, -16] }, keys: [[5, { b: 1.1, sp: 0.5, h: 16.4, ey: 2, mo: 1, f: 0 }], [6, { b: 0.96, sp: 0.1, h: 16, ey: 0, mo: 0.6, f: 2 }]] },
  deflate: { sfx: { 0: 'hiss' }, keys: [0, 1, 2, 3, 4].map((i) => [7, { b: 0.7 - i * 0.16, sp: 0.1, h: 15 - i, ey: 0, mo: 1 - i * 0.2, pt: [14, -12, 12, -8, 4][i], f: i * 2.4, tl: i & 1 ? 1 : -1, roll: [8, -10, 8, -6, 0][i] }]) },
  // new: it fills itself to the skin and lets the air go out from under it: it comes down like a ball, and like a ball it goes on
  swell: { tell: [1, 'heavy', 36, [0, -34, 0, 0]], sfx: { 0: 'hiss', 2: 'creak', 4: 'creak' }, keys: [[5, { h: 12, b: 0.4, sp: 0.4, mo: 1, pt: -20, ey: 2 }], ...[0, 1, 2, 3, 4].map((i) => [7, FULL({ b: 0.84 + i * 0.04, sp: 0.2, sleek: 1, ey: 0, h: 17 + i * 0.6, pt: -52 - i * 3, x: i & 1 ? 0.8 : -0.8, fa: 74, mo: 0 })])] },
  bowl: { loop: true, sfx: {}, hit: { 0: [-15, -31, 30, 30], 1: [-15, -31, 30, 30], 2: [-15, -31, 30, 30], 3: [-15, -31, 30, 30] }, keys: [0, 1, 2, 3].map((i) => [3, FULL({ h: 17, ey: 0, yw: 20, pt: i * 90, fa: 30, tuck: 1 })]) },
  squash: { sfx: { 0: 'thud' }, keys: [[3, FULL({ h: 12.4, sq: 0.8, ey: 0, yw: 20 })]] },
  // all out of it: it lies on its side and pants
  spent: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [8, { lies: 1, live: 1, h: 9.6, b: [0.02, 0.1, 0.16, 0.08][i], sp: 0.1, roll: -26, pt: 4, ey: 0, mo: [0, 0.6, 1, 0.5][i], f: i, tl: i & 1 ? 0.4 : 0 }]) },
  guard: { sfx: { 0: 'hiss' }, keys: [[3, { h: 11, b: 0.24, sp: 0.6, ey: 0, pt: 10 }], ...[0, 1].map((i) => [13, { h: 11.6, b: 0.4 + i * 0.05, sp: 1, ey: 0, pt: 26, f: i * 2, fa: 40 }]), [4, { h: 11, b: 0.2, sp: 0.4 }]] },
  jolt: { sfx: { 0: 'tick' }, keys: [[4, { x: -4, h: 12, b: 0.5, sp: 1, ey: 0, pt: 60, fa: 40 }], [5, { x: -2, h: 12, b: 0.4, sp: 0.9, ey: 0, pt: 20 }], [3, { h: 11, b: 0.2, sp: 0.4 }]] },
  hurt: { sfx: { 0: 'squelch' }, keys: [[4, { x: -3, h: 12, b: 0.34, sq: 0.8, sp: 0.2, pt: -10, mo: 1, ey: 0, tl: 0.9, fa: -40 }], [6, { x: -1, h: 11, sp: 0.2, pt: 12, tl: -0.8, f: 2 }]] },
  // it goes up once more, for nothing; and is let down, and is very small
  death: { sfx: { 0: 'hiss', 1: 'squeal', 3: 'squelch' }, keys: [[5, { h: 14, b: 0.8, sp: 0.8, pt: -20, ey: 2, mo: 1 }], [5, { h: 12, b: 0.4, sp: 0.2, pt: 30, roll: 30, ey: 0, mo: 1, tl: 1.4 }], [6, { lies: 1, h: 9, b: 0.06, sp: 0.1, roll: -40, pt: 6, ey: 0, mo: 1, tl: -0.6 }], [38, { lies: 1, h: 7.8, b: -0.08, sp: 0.1, roll: -56, pt: 3, ey: 0, mo: 0.6, tl: 0 }]] },
};
const at0 = (n, j) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: n, j }); return { L: st.frame.img, o: st.P([0, -40]).map(Math.round) }; };
const spine = (i) => { const { L, o } = at0('spine', i), a = (i / 16) * TAU, u = [C0(a), S(a)]; for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) { const t = x * u[0] + y * u[1], v = -x * u[1] + y * u[0], out = t > 6 || t < -6, lo = t > -5.5 && t < -3 ? 1.05 : 0.55, hi = t > -5.5 && t < 2 ? 1.05 : 0.55; if (!out && v > -lo && v <= hi) L.px(o[0] + x, o[1] + y, SP[t > 1 ? SP.length - 1 : 4]); } L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { spine: Array.from({ length: 16 }, (_, i) => spine(i)) } });
